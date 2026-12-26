/** A scripted hand. It paints reference pictures with exactly the same brushes the player has. */
import type { PaintWorld } from '../paint/world';
import { defaultSettings, TOOLS, type ToolId, type ToolSettings } from '../paint/tools';
import { mixOf, pigment, type Mix } from '../paint/pigments';
import { rng, type Rng } from '../core/util';
export type Recipe = string | Record<string, number>;
export const toMix = (r: Recipe): Mix => (typeof r === 'string' ? pigment(r).mix : mixOf(r));
export class Hand {
  tool: ToolId = 'two'; set: ToolSettings = defaultSettings('two'); r: Rng;
  constructor(public w: PaintWorld, seed = 1) { this.r = rng(seed); }
  use(t: ToolId, s: Partial<ToolSettings> = {}) { this.tool = t; this.set = { ...defaultSettings(t), ...s }; return this; }
  clean() { this.w.rinse(0); return this; }
  load(c: Recipe, amount = 0.8, region: [number, number] = [0, 1], keep = 0) {
    let m = toMix(c); if (this.set.thinner > 0) m = { k: m.k, s: m.s, fluid: Math.min(1, m.fluid + this.set.thinner * 0.7) };
    this.w.load(m, 'mix', this.tool, amount * TOOLS[this.tool].cap, region[0] <= 0 && region[1] >= 1 ? keep : 1, region); return this;
  }
  /** pts: [x,y,pressure?] in canvas units */
  stroke(pts: number[][], speed = 900) {
    this.w.strokeStart(0, this.tool, this.set); let px = pts[0][0], py = pts[0][1];
    const put = (x: number, y: number, p: number, dt: number) => this.w.strokePoint({ dt, x, y, p });
    put(px, py, pts[0][2] ?? 0.5, 0);
    for (let i = 1; i < pts.length; i++) { const [x, y, p = 0.5] = pts[i], p0 = pts[i - 1][2] ?? 0.5, d = Math.hypot(x - px, y - py), n = Math.max(1, Math.round(d / 14)); for (let j = 1; j <= n; j++) { const s = j / n; put(px + (x - px) * s, py + (y - py) * s, p0 + (p - p0) * s, (d / n / speed) * 1000); } px = x; py = y; }
    this.w.strokeEnd(); return this;
  }
  tap(x: number, y: number, p = 0.5) { this.w.strokeStart(0, this.tool, this.set); this.w.strokePoint({ dt: 0, x, y, p }); this.w.strokeEnd(); return this; }
  rnd(a: number, b: number) { return a + (b - a) * this.r(); }
}
