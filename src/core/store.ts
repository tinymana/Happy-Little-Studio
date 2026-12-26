/** IndexedDB storage. Everything the player makes stays on their device. */
const NAME = 'happy-little-studio', VER = 1;
export type StoreName = 'kv' | 'paintings' | 'paintdata' | 'episodes' | 'chunks';
let dbp: Promise<IDBDatabase> | null = null;
export function open(): Promise<IDBDatabase> {
  return (dbp ??= new Promise((res, rej) => {
    const r = indexedDB.open(NAME, VER);
    r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('kv'); d.createObjectStore('paintings', { keyPath: 'id' }); d.createObjectStore('paintdata', { keyPath: 'id' }); d.createObjectStore('episodes', { keyPath: 'id' }); const c = d.createObjectStore('chunks', { keyPath: ['ep', 'track', 'seq'] }); c.createIndex('ep', 'ep'); };
    r.onsuccess = () => { r.result.onversionchange = () => r.result.close(); res(r.result); };
    r.onerror = () => { dbp = null; rej(r.error); };
  }));
}
const req = <T>(r: IDBRequest<T>) => new Promise<T>((a, b) => { r.onsuccess = () => a(r.result); r.onerror = () => b(r.error); });
async function tx<T>(s: StoreName, mode: IDBTransactionMode, f: (o: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const d = await open(), t = d.transaction(s, mode), r = f(t.objectStore(s));
  if (mode === 'readonly') return req(r);
  return new Promise<T>((a, b) => { t.oncomplete = () => a(r.result); t.onerror = () => b(t.error); t.onabort = () => b(t.error ?? new Error('Storage write was aborted')); });
}
export const db = {
  get: <T>(s: StoreName, k: IDBValidKey) => tx<T | undefined>(s, 'readonly', (o) => o.get(k)),
  put: (s: StoreName, v: unknown, k?: IDBValidKey) => tx(s, 'readwrite', (o) => (k === undefined ? o.put(v) : o.put(v, k))),
  del: (s: StoreName, k: IDBValidKey | IDBKeyRange) => tx(s, 'readwrite', (o) => o.delete(k)),
  all: <T>(s: StoreName) => tx<T[]>(s, 'readonly', (o) => o.getAll()),
  chunks: async (ep: string, track: string) => (await tx<{ data: Blob | ArrayBuffer }[]>('chunks', 'readonly', (o) => o.getAll(IDBKeyRange.bound([ep, track, -1], [ep, track, 1e12])))).map((c) => c.data),
  delChunks: (ep: string) => tx('chunks', 'readwrite', (o) => o.delete(IDBKeyRange.bound([ep, '', -1], [ep, '\uffff', 1e12]))),
};
export async function storageInfo(): Promise<{ used: number; quota: number; free: number; persisted: boolean }> {
  try { const e = await navigator.storage.estimate(); const used = e.usage ?? 0, quota = e.quota ?? 0; return { used, quota, free: Math.max(0, quota - used), persisted: (await navigator.storage.persisted?.()) ?? false }; } catch { return { used: 0, quota: 0, free: 0, persisted: false }; }
}
export const askPersist = () => navigator.storage?.persist?.().catch(() => false);

type Reply = { id: number; blob?: Blob; buf?: ArrayBuffer; error?: string };
let worker: Worker | null | undefined, nid = 0; const waiting = new Map<number, { ok: (r: Reply) => void; no: (e: Error) => void }>();
function zipWorker(): Worker | null {
  if (worker !== undefined) return worker; if (typeof Worker === 'undefined' || typeof CompressionStream === 'undefined') return (worker = null);
  try { worker = new Worker(new URL('./zip.worker.ts', import.meta.url), { type: 'module' }); worker.onmessage = (e: MessageEvent<Reply>) => { const q = waiting.get(e.data.id); waiting.delete(e.data.id); if (e.data.error) q?.no(new Error(e.data.error)); else q?.ok(e.data); }; worker.onerror = () => { waiting.forEach((q) => q.no(new Error('worker'))); waiting.clear(); worker = null; }; } catch { worker = null; }
  return worker;
}
const run = (m: object, t: Transferable[] = []) => new Promise<Reply>((ok, no) => { const id = ++nid; waiting.set(id, { ok, no }); zipWorker()!.postMessage({ id, ...m }, t); });
export async function gzip(parts: (Uint8Array | string)[]): Promise<Blob> {
  const raw = () => new Blob(parts as BlobPart[], { type: 'application/octet-stream' }); if (typeof CompressionStream === 'undefined') return raw();
  if (zipWorker()) try { const enc = new TextEncoder(); return (await run({ op: 'zip', parts: parts.map((p) => (typeof p === 'string' ? enc.encode(p) : p)) })).blob!; } catch { /* fall through to this thread */ }
  return new Response(raw().stream().pipeThrough(new CompressionStream('gzip'))).blob().then((x) => new Blob([x], { type: 'application/gzip' }));
}
export async function gunzip(b: Blob): Promise<Uint8Array> {
  if (b.type !== 'application/gzip') return new Uint8Array(await b.arrayBuffer()); if (zipWorker()) try { return new Uint8Array((await run({ op: 'unzip', blob: b })).buf!); } catch { /* fall through */ }
  return new Uint8Array(await new Response(b.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
}
/** [count][len...] then the arrays themselves, 4-byte aligned. */
export async function packArrays(a: Uint8Array[]): Promise<Blob> { const h = new Uint32Array(1 + a.length); h[0] = a.length; a.forEach((x, i) => (h[i + 1] = x.byteLength)); return gzip([new Uint8Array(h.buffer), ...a]); }
export async function unpackArrays(b: Blob): Promise<Uint8Array[]> { const d = await gunzip(b), n = new DataView(d.buffer).getUint32(0, true), o: Uint8Array[] = []; let p = 4 + n * 4; for (let i = 0; i < n; i++) { const l = new DataView(d.buffer).getUint32(4 + i * 4, true); o.push(d.slice(p, p + l)); p += l; } return o; }
