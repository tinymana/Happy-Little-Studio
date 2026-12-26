/** Maps recorded op times onto playback time, optionally squeezing out long pauses. Pure, so it can be tested. */
import type { Op } from '../paint/ops';
export interface TimedOp { op: Op; start: number; end: number; real: number; }
export function strokeLength(o: Op): number { if (o.k !== 'stroke') return 0; let s = 0; for (let i = 0; i < o.pts.length; i += 5) s += o.pts[i]; return s; }
export function buildTimeline(ops: Op[], squeeze: boolean, maxGap = 700): { items: TimedOp[]; duration: number } {
  const items: TimedOp[] = []; let cur = 0, lastReal = 0;
  for (const op of ops) { const len = strokeLength(op), gap = Math.max(0, op.t - lastReal), start = squeeze ? cur + Math.min(gap, maxGap) : Math.max(cur, op.t); items.push({ op, start, end: start + len, real: op.t }); cur = start + len; lastReal = Math.max(lastReal, op.t + len); }
  return { items, duration: cur + 500 };
}
/** Convert replay time (painting clock) to media time in the episode recorded alongside it. */
export function mediaTime(ops: Op[], ep: string, t: number): number | null {
  let on: number | null = null, acc = 0, seen = false;
  for (const o of ops) { if (o.k !== 'mark' || o.ref !== ep || o.t > t) continue; if (o.what === 'rec-start') { on = o.t; acc = 0; seen = true; } else if (o.what === 'rec-pause' && on !== null) { acc += o.t - on; on = null; } else if (o.what === 'rec-resume') on = o.t; else if (o.what === 'rec-stop' && on !== null) { acc += o.t - on; on = null; } }
  if (!seen) return null; return (acc + (on !== null ? t - on : 0)) / 1000;
}
