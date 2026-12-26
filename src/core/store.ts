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

export async function gzip(parts: (Uint8Array | string)[]): Promise<Blob> {
  const b = new Blob(parts as BlobPart[]); if (typeof CompressionStream === 'undefined') return new Blob([b], { type: 'application/octet-stream' });
  return new Response(b.stream().pipeThrough(new CompressionStream('gzip'))).blob().then((x) => new Blob([x], { type: 'application/gzip' }));
}
export async function gunzip(b: Blob): Promise<Uint8Array> {
  const s = b.type === 'application/gzip' ? b.stream().pipeThrough(new DecompressionStream('gzip')) : b.stream(); return new Uint8Array(await new Response(s).arrayBuffer());
}
/** [count][len...] then the arrays themselves, 4-byte aligned. */
export async function packArrays(a: Uint8Array[]): Promise<Blob> { const h = new Uint32Array(1 + a.length); h[0] = a.length; a.forEach((x, i) => (h[i + 1] = x.byteLength)); return gzip([new Uint8Array(h.buffer), ...a]); }
export async function unpackArrays(b: Blob): Promise<Uint8Array[]> { const d = await gunzip(b), n = new DataView(d.buffer).getUint32(0, true), o: Uint8Array[] = []; let p = 4 + n * 4; for (let i = 0; i < n; i++) { const l = new DataView(d.buffer).getUint32(4 + i * 4, true); o.push(d.slice(p, p + l)); p += l; } return o; }
