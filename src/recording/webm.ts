/**
 * MediaRecorder writes WebM files with no duration and no seek index. This walks the finished file,
 * finds every cluster, and returns a copy with a Duration and Cues so any player can scrub it.
 * Only headers are read into memory; the media itself stays on disk as Blob slices.
 */
const ID = { EBML: 0x1a45dfa3, Segment: 0x18538067, SeekHead: 0x114d9b74, Info: 0x1549a966, Tracks: 0x1654ae6b, Cluster: 0x1f43b675, Cues: 0x1c53bb6b, Timecode: 0xe7, SimpleBlock: 0xa3, BlockGroup: 0xa0, Duration: 0x4489, Scale: 0x2ad7b1, Tags: 0x1254c367, Void: 0xec };
const UNKNOWN = -1;
function vint(d: Uint8Array, p: number, keep: boolean): [number, number] { const b = d[p]; if (!b) return [NaN, 0]; const n = Math.clz32(b) - 23; let v = keep ? b : b & ((1 << (8 - n)) - 1), all = !keep && v === (1 << (8 - n)) - 1; for (let i = 1; i < n; i++) { v = v * 256 + d[p + i]; if (d[p + i] !== 255) all = false; } return [all ? UNKNOWN : v, n]; }
const idBytes = (id: number) => { const o: number[] = []; while (id) { o.unshift(id & 255); id = Math.floor(id / 256); } return o; };
const size8 = (n: number) => [0x01, ...be(n, 7)];
const be = (n: number, w: number) => { const o = new Array(w).fill(0); for (let i = w - 1; i >= 0; i--) { o[i] = n % 256; n = Math.floor(n / 256); } return o; };
const el = (id: number, body: ArrayLike<number>) => [...idBytes(id), ...size8(body.length), ...Array.from(body)];
const uint = (id: number, n: number) => [...idBytes(id), 0x88, ...be(n, 8)];
const f64 = (id: number, v: number) => { const b = new Uint8Array(8); new DataView(b.buffer).setFloat64(0, v); return [...idBytes(id), 0x88, ...b]; };

export interface WebmIndex { clusters: { pos: number; time: number; body: number; sized: boolean }[]; info?: Uint8Array; tracks?: Uint8Array; ebml?: Uint8Array; firstCluster: number; lastTime: number; scale: number; end: number; }
export async function scanWebm(blob: Blob): Promise<WebmIndex> {
  let win = new Uint8Array(0), base = 0; const W = 1 << 20;
  const need = async (p: number, n: number) => { if (p < base || p + n > base + win.length) { base = p; win = new Uint8Array(await blob.slice(p, p + Math.max(W, n)).arrayBuffer()); } return p - base; };
  const out: WebmIndex = { clusters: [], firstCluster: 0, lastTime: 0, scale: 1e6, end: blob.size }; let p = 0, ct = 0, inCluster = false;
  while (p < blob.size - 4) {
    const o = await need(p, 16); const [id, il] = vint(win, o, true); if (!il || Number.isNaN(id)) break; const [sz, sl] = vint(win, o + il, false); if (!sl) break; const body = p + il + sl;
    if (id === ID.Segment) { p = body; continue; }
    if (id === ID.Cluster) { if (!out.clusters.length) out.firstCluster = p; out.clusters.push({ pos: p, time: 0, body, sized: sz !== UNKNOWN }); inCluster = true; p = body; continue; }
    if (sz === UNKNOWN || body + sz > blob.size) { out.end = p; break; }
    if (inCluster && id === ID.Timecode) { const q = await need(body, sz); ct = 0; for (let i = 0; i < sz; i++) ct = ct * 256 + win[q + i]; out.clusters[out.clusters.length - 1].time = ct; }
    else if (inCluster && id === ID.SimpleBlock) { const q = await need(body, 4), [, tl] = vint(win, q, false); const rel = ((win[q + tl] << 8) | win[q + tl + 1]) << 16 >> 16; out.lastTime = Math.max(out.lastTime, ct + rel); }
    else if (id === ID.EBML || id === ID.Info || id === ID.Tracks) { const q = await need(p, il + sl + sz), raw = win.slice(q, q + il + sl + sz); if (id === ID.EBML) out.ebml = raw; else if (id === ID.Info) out.info = raw.slice(il + sl); else out.tracks = raw; }
    p = body + sz;
  }
  return out;
}
export async function makeSeekable(blob: Blob): Promise<Blob> {
  const x = await scanWebm(blob); if (!x.ebml || !x.info || !x.tracks || !x.clusters.length) return blob;
  const info: number[] = []; let p = 0; const d = x.info; while (p < d.length) { const [id, il] = vint(d, p, true), [sz, sl] = vint(d, p + il, false); if (!il || !sl) break; if (id !== ID.Duration && id !== ID.Void) info.push(...d.subarray(p, p + il + sl + sz)); p += il + sl + sz; }
  info.push(...f64(ID.Duration, x.lastTime + 33)); const infoEl = el(ID.Info, info), tracks = Array.from(x.tracks);
  const seekLen = 11 /* id+size */ + 0; const mkSeek = (a: number, b: number, c: number) => el(ID.SeekHead, [[ID.Info, a], [ID.Tracks, b], [ID.Cues, c]].flatMap(([id, pos]) => el(0x4dbb, [...el(0x53ab, idBytes(id)), ...uint(0x53ac, pos)])));
  void seekLen; const sh = mkSeek(0, 0, 0).length, head = sh + infoEl.length + tracks.length, delta = head - x.firstCluster, media: Blob[] = []; x.clusters.forEach((c, i) => { const end = x.clusters[i + 1]?.pos ?? x.end; if (c.sized || c.body - c.pos !== 12) media.push(blob.slice(c.pos, end)); else media.push(new Blob([new Uint8Array([...idBytes(ID.Cluster), ...size8(end - c.body)])]), blob.slice(c.body, end)); }); const cuePos = head + (x.end - x.firstCluster);
  const cues = el(ID.Cues, x.clusters.flatMap((c) => el(0xbb, [...uint(0xb3, c.time), ...el(0xb7, [...uint(0xf7, 1), ...uint(0xf1, c.pos + delta)])])));
  const total = cuePos + cues.length; const pre = new Uint8Array([...x.ebml, ...idBytes(ID.Segment), ...size8(total), ...mkSeek(sh, sh + infoEl.length, cuePos), ...infoEl, ...tracks]);
  return new Blob([pre, ...media, new Uint8Array(cues)], { type: blob.type || 'video/webm' });
}
