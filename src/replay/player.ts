/** Rebuilds a painting stroke by stroke from its op log. */
import type { PaintEngine } from '../paint/engine';
import { PaintWorld, ptAt, type Snapshot } from '../paint/world';
import { checkpointUsable, type Op } from '../paint/ops';
import type { StrokeRunner } from '../paint/stroke';
import { unpackArrays } from '../core/store';
import { buildTimeline, type TimedOp } from './timeline';
export interface Checkpoint { /** ops applied before this picture */ i: number; t: number; blob: Blob; }
export interface ReplayDoc { w: number; h: number; unit: number; ops: Op[]; cps: Checkpoint[]; }
export const splitSnapshot = (a: Uint8Array[]): Snapshot => ({ canvas: a.slice(0, 5), palette: a.slice(5, 8), brush: a.slice(8) });
export const SPEEDS = [0.25, 0.5, 1, 2, 5, 10, 25, 50, 100];

export class ReplayPlayer {
  world: PaintWorld; time = 0; speed = 1; playing = false; private items: TimedOp[] = []; duration = 0; private idx = 0; private cur?: { it: TimedOp; r: StrokeRunner; p: number; at: number }; private busy = false; focus = { x: 0, y: 0 }; lastTool = 'two'; onEnd?: () => void; seeking = false; private seekTo = -1;
  constructor(eng: PaintEngine, public doc: ReplayDoc, public squeeze: boolean) { this.world = new PaintWorld(eng, doc.w, doc.h, doc.unit, 60e6, 60); this.retime(squeeze); this.focus = { x: doc.w / 2, y: doc.h / 2 }; }
  retime(sq: boolean) { this.squeeze = sq; const t = buildTimeline(this.doc.ops, sq); this.items = t.items; this.duration = t.duration; }
  /** The painting-clock time that corresponds to the current playback position. */
  get realTime() { if (!this.squeeze) return this.time; const it = this.items[Math.min(this.idx, this.items.length - 1)]; return it ? it.real + Math.max(0, this.time - it.start) : 0; }
  get opIndex() { return this.idx; }
  play() { if (this.time >= this.duration - 10) void this.seek(0).then(() => (this.playing = true)); else this.playing = true; }
  pause() { this.playing = false; }
  toggle() { this.playing ? this.pause() : this.play(); }
  /** Advance by wall-clock ms. Stops early if the GPU budget runs out, so high speeds slow down rather than drift. */
  tick(dt: number, budget = 700) {
    if (!this.playing || this.busy) return; const target = Math.min(this.duration, this.time + Math.min(dt, 100) * this.speed), d0 = this.world.eng.dabs;
    while (this.world.eng.dabs - d0 < budget) {
      if (this.cur) { if (!this.feed(target)) { this.time = target; break; } continue; }
      const it = this.items[this.idx]; if (!it) { this.time = target; break; } if (it.start > target) { this.time = target; break; } this.begin(it);
    }
    if (this.cur || this.items[this.idx]) this.time = Math.max(this.time, this.cur ? Math.min(target, this.cur.at) : Math.min(target, this.items[this.idx].start));
    if (this.time >= this.duration - 1) { this.playing = false; this.time = this.duration; this.onEnd?.(); }
  }
  private begin(it: TimedOp) { const o = it.op; if (o.k === 'stroke') { this.lastTool = o.tool; this.cur = { it, r: this.world.makeRunner(o), p: 0, at: it.start }; } else { this.world.apply(o); this.idx++; } }
  /** returns true when the stroke finished */
  private feed(target: number): boolean {
    const c = this.cur!, o = c.it.op as Extract<Op, { k: 'stroke' }>; this.world.eng.begin(); while (c.p < o.pts.length) { const at = c.at + o.pts[c.p]; if (at > target) { c.r.flush(); return false; } c.at = at; const pt = ptAt(o.pts, c.p); c.r.add(pt); if (o.surf === 0) { this.focus.x = pt.x; this.focus.y = pt.y; } c.p += 5; }
    this.world.finishRunner(o, c.r); this.cur = undefined; this.idx++; return true;
  }
  async seek(t: number) {
    this.seekTo = Math.max(0, Math.min(this.duration, t)); if (this.busy) return; this.busy = true; this.seeking = true;
    try {
      while (this.seekTo >= 0) {
        const T = this.seekTo; this.seekTo = -1; this.cur = undefined; let from = this.idx, back = T < this.time || (this.items[this.idx - 1]?.end ?? 0) > T;
        const best = this.doc.cps.filter((c) => (this.items[c.i - 1]?.end ?? 0) <= T && checkpointUsable(this.doc.ops, c.i)).sort((a, b) => b.i - a.i)[0];
        if (back || (best && best.i > this.idx + 20)) { if (best) { this.world.restore(splitSnapshot(await unpackArrays(best.blob))); from = best.i; } else { this.world.clearHistory(); this.world.eng.begin(); this.world.apply({ k: 'wipePalette', t: 0 }); this.world.apply({ k: 'rinse', t: 0, keep: 0 }); from = 0; } this.idx = from; back = false; }
        let n = this.world.eng.dabs; while (this.idx < this.items.length && this.items[this.idx].end <= T) { this.world.apply(this.items[this.idx].op); this.idx++; if (this.world.eng.dabs - n > 1500) { n = this.world.eng.dabs; await new Promise((r) => setTimeout(r)); if (this.seekTo >= 0) break; } }
        this.time = T;
      }
    } finally { this.busy = false; this.seeking = false; }
  }
  /** Ops up to now, for branching a new painting from this moment. */
  opsSoFar(): Op[] { return this.doc.ops.slice(0, this.idx); }
  dispose() { this.playing = false; this.world.dispose(); }
}
