/** One canvas, one palette, one brush, and the history that ties them together. Used live, in replays and by the lesson painter. */
import { PaintEngine, type Reservoir, Surface } from './engine';
import { type Rect, type Tex, clip, emptyRect, isEmpty } from './gl';
import type { Op } from './ops';
import { quant } from './ops';
import type { Mix } from './pigments';
import { StrokeRunner, type Pt } from './stroke';
import type { ToolId, ToolSettings } from './tools';

export interface CanvasFormat { id: string; name: string; w: number; h: number; }
/** Units: 64 per inch of canvas. */
export const FORMATS: CanvasFormat[] = [
  { id: 'land', name: '24 × 18 Landscape', w: 1536, h: 1152 },
  { id: 'wide', name: '28 × 16 Widescreen', w: 1792, h: 1024 },
  { id: 'port', name: '18 × 24 Portrait', w: 1152, h: 1536 },
  { id: 'square', name: '20 × 20 Square', w: 1280, h: 1280 },
  { id: 'small', name: '16 × 12 Study', w: 1024, h: 768 },
];
export const GROUNDS: { id: string; name: string; rgb: [number, number, number]; hex: string }[] = [
  { id: 'white', name: 'White gesso', rgb: [0.87, 0.86, 0.83], hex: '#f0efec' },
  { id: 'black', name: 'Black gesso', rgb: [0.012, 0.012, 0.014], hex: '#1c1c1e' },
  { id: 'grey', name: 'Grey gesso', rgb: [0.2, 0.2, 0.2], hex: '#7c7c7c' },
  { id: 'linen', name: 'Raw linen', rgb: [0.46, 0.36, 0.23], hex: '#b5a283' },
];
export const PAL_W = 840, PAL_H = 560;

interface UndoRec { r: Rect; a: Tex; b: Tex; dry?: Tex; bytes: number; }
export interface Snapshot { canvas: Uint8Array[]; palette: Uint8Array[]; brush: Uint8Array[]; }

export class PaintWorld {
  canvas: Surface; palette: Surface; brush: Reservoir; ops: Op[] = []; runner?: StrokeRunner; private live?: Extract<Op, { k: 'stroke' }>;
  private base0: Tex; private base1: Tex; private baseDry: Tex; private undoS: UndoRec[] = []; private redoS: UndoRec[] = []; private bytes = 0;
  private dryDirty = false; private clock = 0; private cStart = 0; private running = false; strokes = 0;
  onOp?: (o: Op) => void;
  constructor(public eng: PaintEngine, public w: number, public h: number, public unit: number, private undoBudget = 160e6, private undoMax = 60) {
    const c = eng.core; eng.begin(); this.canvas = eng.surface(Math.round(w * unit), Math.round(h * unit), unit, 1); this.palette = eng.surface(PAL_W, PAL_H, 1, 0.12); this.brush = eng.reservoir();
    this.base0 = c.tex(this.canvas.w, this.canvas.h, 'rgba16f'); this.base1 = c.tex(this.canvas.w, this.canvas.h, 'rg16f'); this.baseDry = c.tex(this.canvas.w, this.canvas.h, 'rgba16f');
    eng.prime(this.canvas, GROUNDS[0].rgb); eng.prime(this.palette, [0.34, 0.2, 0.095]); this.syncBase();
  }
  // ---- clock: counts only while the player is at the easel
  resumeClock() { if (!this.running) { this.running = true; this.cStart = performance.now(); } }
  pauseClock() { if (this.running) { this.clock += performance.now() - this.cStart; this.running = false; } }
  get time() { return Math.round(this.clock + (this.running ? performance.now() - this.cStart : 0)); }
  set time(ms: number) { this.clock = ms; if (this.running) this.cStart = performance.now(); }
  private log(o: Op) { this.ops.push(o); this.onOp?.(o); }

  // ---- live actions (each one logs an op)
  prep(ground: [number, number, number], name: string, coat?: { mix: Mix; amount: number; name: string }) { const o: Op = { k: 'prep', t: this.time, ground, coat, name }; this.log(o); this.apply(o); }
  load(mix: Mix, name: string, tool: ToolId, amount: number, keep: number, region: [number, number] = [0, 1]) { const o: Op = { k: 'load', t: this.time, mix, amount, keep, region, seed: quant(Math.random(), 1e4), name, tool }; this.log(o); this.apply(o); }
  rinse(keep: number) { const last = this.ops[this.ops.length - 1]; const o: Op = { k: 'rinse', t: this.time, keep }; if (last?.k === 'rinse' && o.t - last.t < 300) { last.keep *= keep; } else this.log(o); this.apply(o); }
  squeeze(x: number, y: number, r: number, mix: Mix, name: string, amount = 5.5) { const o: Op = { k: 'squeeze', t: this.time, x: quant(x, 10), y: quant(y, 10), r, mix, amount, seed: quant(Math.random(), 1e4), name }; this.log(o); this.apply(o); }
  wipePalette() { const o: Op = { k: 'wipePalette', t: this.time }; this.log(o); this.apply(o); }
  dryAll() { const o: Op = { k: 'dry', t: this.time }; this.log(o); this.apply(o); }
  mark(what: Extract<Op, { k: 'mark' }>['what'], ref?: string) { this.log({ k: 'mark', t: this.time, what, ref }); }
  undo(): boolean { if (this.runner || !this.undoS.length) return false; this.log({ k: 'undo', t: this.time }); this.step(this.undoS, this.redoS); return true; }
  redo(): boolean { if (this.runner || !this.redoS.length) return false; this.log({ k: 'redo', t: this.time }); this.step(this.redoS, this.undoS); return true; }
  get canUndo() { return this.undoS.length > 0; } get canRedo() { return this.redoS.length > 0; }

  strokeStart(surf: 0 | 1, tool: ToolId, set: ToolSettings) {
    this.strokeEnd(); const seed = quant(Math.random(), 1e4);
    this.live = { k: 'stroke', t: this.time, surf, tool, set: { ...set }, seed, pts: [] }; this.runner = this.makeRunner(this.live);
  }
  strokePoint(p: Pt) {
    if (!this.live || !this.runner) return; const q: Pt = { dt: Math.round(p.dt), x: quant(p.x, 10), y: quant(p.y, 10), p: quant(p.p, 200), a: p.a === undefined ? undefined : quant(p.a, 100) };
    this.live.pts.push(q.dt, q.x, q.y, q.p, q.a ?? 9); this.runner.add(q);
  }
  strokeEnd() {
    if (!this.live || !this.runner) return; this.eng.begin(); this.runner.end(); this.runner.flush();
    const o = this.live; this.live = undefined; this.runner = undefined; if (!o.pts.length) return; this.log(o); this.finish(o);
  }
  strokeCancel() { // a second finger landed: this was a pan, not a stroke
    if (!this.live) return; const surf = this.live.surf; this.live = undefined; this.runner = undefined;
    if (surf === 0 && !isEmpty(this.canvas.strokeDirty)) { const c = this.eng.core, r = clip(this.canvas.strokeDirty, this.canvas.w, this.canvas.h); this.eng.begin(); c.copy(this.base0, this.canvas.s0, r); c.copy(this.base1, this.canvas.s1, r); this.canvas.touch(r); this.canvas.strokeDirty = emptyRect(); }
  }
  /** Run queued dabs; called once per frame. */
  tick(max = 40) { if (this.runner?.pending) { this.eng.begin(); this.runner.flush(max); } }

  makeRunner(o: Extract<Op, { k: 'stroke' }>) { return new StrokeRunner(this.eng, o.surf ? this.palette : this.canvas, this.brush, o.tool, o.set, o.seed, o.surf === 1); }
  private finish(o: Extract<Op, { k: 'stroke' }>) { if (o.surf === 0) { this.strokes++; this.commit(); } else this.palette.strokeDirty = emptyRect(); }

  /** Apply an op without logging it. Strokes run to completion. */
  apply(o: Op) {
    const e = this.eng; e.begin();
    switch (o.k) {
      case 'prep': e.prime(this.canvas, o.ground); if (o.coat) e.coat(this.canvas, o.coat.mix, o.coat.amount, undefined, 0.37); this.dryDirty = true; this.commit(); break;
      case 'stroke': { const r = this.makeRunner(o); for (let i = 0; i < o.pts.length; i += 5) r.add(ptAt(o.pts, i)); r.end(); r.flush(); this.finish(o); break; }
      case 'load': e.fill(this.brush, o.mix, o.amount, o.keep, o.region, o.seed); break;
      case 'rinse': e.fill(this.brush, null, 0, o.keep); break;
      case 'squeeze': e.coat(this.palette, o.mix, o.amount, { x: o.x, y: o.y, r: o.r }, o.seed, 1); this.palette.strokeDirty = emptyRect(); break;
      case 'wipePalette': e.wipe(this.palette); this.palette.strokeDirty = emptyRect(); break;
      case 'dry': e.bake(this.canvas); this.dryDirty = true; this.commit(); break;
      case 'undo': this.step(this.undoS, this.redoS); break;
      case 'redo': this.step(this.redoS, this.undoS); break;
      case 'mark': break;
    }
  }
  finishRunner(o: Extract<Op, { k: 'stroke' }>, r: StrokeRunner) { this.eng.begin(); r.end(); r.flush(); this.finish(o); }

  // ---- undo storage: only the rectangle that changed
  private commit() {
    const c = this.eng.core, s = this.canvas; this.eng.begin(); const r = clip(s.strokeDirty, s.w, s.h); s.strokeDirty = emptyRect(); if (isEmpty(r)) { this.dryDirty = false; return; }
    this.redoS.forEach((u) => this.drop(u)); this.redoS = [];
    this.undoS.push(this.grab(r, this.base0, this.base1, this.dryDirty ? this.baseDry : undefined));
    c.copy(s.s0, this.base0, r); c.copy(s.s1, this.base1, r); if (this.dryDirty) c.copy(s.dry, this.baseDry, r); this.dryDirty = false;
    while (this.undoS.length > this.undoMax || (this.bytes > this.undoBudget && this.undoS.length > 1)) this.drop(this.undoS.shift()!);
  }
  private grab(r: Rect, t0: Tex, t1: Tex, d?: Tex): UndoRec {
    const c = this.eng.core, w = r.x1 - r.x0, h = r.y1 - r.y0, a = c.tex(w, h, 'rgba16f'), b = c.tex(w, h, 'rg16f'); c.copy(t0, a, r, 0, 0); c.copy(t1, b, r, 0, 0); let dry: Tex | undefined; if (d) { dry = c.tex(w, h, 'rgba16f'); c.copy(d, dry, r, 0, 0); }
    const bytes = w * h * (d ? 20 : 12); this.bytes += bytes; return { r, a, b, dry, bytes };
  }
  private drop(u: UndoRec) { this.bytes -= u.bytes; this.eng.core.free(u.a, u.b, u.dry); }
  private step(from: UndoRec[], to: UndoRec[]) {
    const u = from.pop(); if (!u) return; const c = this.eng.core, s = this.canvas; this.eng.begin(); to.push(this.grab(u.r, s.s0, s.s1, u.dry ? s.dry : undefined));
    const f: Rect = { x0: 0, y0: 0, x1: u.a.w, y1: u.a.h }; for (const t of [s.s0, this.base0]) c.copy(u.a, t, f, u.r.x0, u.r.y0); for (const t of [s.s1, this.base1]) c.copy(u.b, t, f, u.r.x0, u.r.y0); if (u.dry) for (const t of [s.dry, this.baseDry]) c.copy(u.dry, t, f, u.r.x0, u.r.y0);
    this.drop(u); s.touch(u.r); s.strokeDirty = emptyRect();
  }
  private syncBase() { const c = this.eng.core, s = this.canvas; c.copy(s.s0, this.base0, s.full); c.copy(s.s1, this.base1, s.full); c.copy(s.dry, this.baseDry, s.full); s.strokeDirty = emptyRect(); }
  clearHistory() { [...this.undoS, ...this.redoS].forEach((u) => this.drop(u)); this.undoS = []; this.redoS = []; }

  async snapshot(): Promise<Snapshot> { const [canvas, palette, brush] = await Promise.all([this.eng.pack(this.canvas), this.eng.pack(this.palette, false), this.eng.packReservoir(this.brush)]); return { canvas, palette, brush }; }
  restore(s: Snapshot) { this.eng.unpack(this.canvas, s.canvas); if (s.palette.length) this.eng.unpack(this.palette, s.palette); if (s.brush.length) this.eng.unpackReservoir(this.brush, s.brush); this.clearHistory(); this.eng.begin(); this.syncBase(); }
  dispose() { this.clearHistory(); this.canvas.dispose(); this.palette.dispose(); this.brush.dispose(); this.eng.core.free(this.base0, this.base1, this.baseDry); }
}
export const ptAt = (p: number[], i: number): Pt => ({ dt: p[i], x: p[i + 1], y: p[i + 2], p: p[i + 3], a: p[i + 4] === 9 ? undefined : p[i + 4] });
