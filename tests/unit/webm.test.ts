import { expect, it } from 'vitest';
import { makeSeekable, scanWebm } from '../../src/recording/webm';
// a tiny live-mode WebM: unknown segment and cluster sizes, no duration, no cues
const el = (id: number[], body: number[]) => [...id, 0x80 | body.length, ...body], UNK = [0x01, 255, 255, 255, 255, 255, 255, 255];
const block = (rel: number) => el([0xa3], [0x81, rel >> 8, rel & 255, 0x80, 1, 2, 3]);
const live = new Uint8Array([...el([0x1a, 0x45, 0xdf, 0xa3], [0x42, 0x86, 0x81, 1]), 0x18, 0x53, 0x80, 0x67, ...UNK, ...el([0x15, 0x49, 0xa9, 0x66], [0x2a, 0xd7, 0xb1, 0x83, 0x0f, 0x42, 0x40]), ...el([0x16, 0x54, 0xae, 0x6b], [0xae, 0x83, 0xd7, 0x81, 1]), 0x1f, 0x43, 0xb6, 0x75, ...UNK, ...el([0xe7], [0]), ...block(0), ...block(500), 0x1f, 0x43, 0xb6, 0x75, ...UNK, ...el([0xe7], [0x03, 0xe8]), ...block(0), ...block(700)]);
it('adds duration, cues and exact cluster sizes', async () => {
  const s = await scanWebm(new Blob([live])); expect(s.clusters.map((c) => c.time)).toEqual([0, 1000]); expect(s.lastTime).toBe(1700);
  const out = await makeSeekable(new Blob([live])), u = new Uint8Array(await out.arrayBuffer()), r = await scanWebm(out); expect(r.clusters.map((c) => c.time)).toEqual([0, 1000]); expect(r.clusters.every((c) => c.sized)).toBe(true);
  const at = (h: number[]) => { outer: for (let i = 0; i < u.length; i++) { for (let j = 0; j < h.length; j++) if (u[i + j] !== h[j]) continue outer; return i; } return -1; }; const d = at([0x44, 0x89, 0x88]); expect(new DataView(u.buffer).getFloat64(d + 3)).toBe(1733);
  // every cue points exactly at a cluster
  const segBody = at([0x18, 0x53, 0x80, 0x67]) + 12; let p = at([0x1c, 0x53, 0xbb, 0x6b]), n = 0; for (; p <= u.length - 10; p++) if (u[p] === 0xf1 && u[p + 1] === 0x88) { let v = 0; for (let i = 0; i < 8; i++) v = v * 256 + u[p + 2 + i]; expect([...u.slice(segBody + v, segBody + v + 4)]).toEqual([0x1f, 0x43, 0xb6, 0x75]); n++; } expect(n).toBe(2);
});
it('a file cut off mid-block keeps everything before the cut', async () => { const cut = new Blob([live.slice(0, live.length - 5)]); const s = await scanWebm(await makeSeekable(cut)); expect(s.clusters.length).toBe(2); });
