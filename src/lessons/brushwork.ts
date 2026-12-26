/**
 * Landscape techniques as real brushwork. Each method is something a player can do by hand:
 * criss-cross a sky, lay a ridge with the knife, tap in an evergreen with the fan brush.
 */
import { Hand, type Recipe } from './hand';
import { lerp, clamp } from '../core/util';
import type { PaintWorld } from '../paint/world';
import { pigment } from '../paint/pigments';

export type Ridge = (x: number) => number;
const mixr = (a: Record<string, number>, b: Record<string, number>, t: number) => { const o: Record<string, number> = {}; for (const k in a) o[k] = (o[k] ?? 0) + a[k] * (1 - t); for (const k in b) o[k] = (o[k] ?? 0) + b[k] * t; return o; };
export const DARK_TREE = { black: 1.4, prussian: 1, sap: 1.4, vandyke: 0.6 };
export const MTN = { black: 1.6, prussian: 1, vandyke: 0.7, alizarin: 0.9 };

export class Painter extends Hand {
  constructor(w: PaintWorld, seed: number) { super(w, seed); }
  get W() { return this.w.w; } get H() { return this.w.h; }
  coat(kind: 'liquidWhite' | 'liquidBlack' | 'liquidClear', amount = 0.3) { return { mix: pigment(kind).mix, amount, name: pigment(kind).name }; }

  /** Criss-cross a band of sky from one colour to the next, then level it with long strokes. */
  sky(y0: number, y1: number, cols: Record<string, number>[], load = 0.45, level = true, x0 = 0, x1 = this.W) {
    const rows = Math.max(3, Math.round((y1 - y0) / 42)), n = Math.ceil((x1 - x0) / 170);
    this.use('two');
    for (let i = 0; i < rows; i++) {
      const t = i / (rows - 1), y = lerp(y0, y1, t), f = t * (cols.length - 1), a = Math.min(cols.length - 1, Math.floor(f)), b = Math.min(cols.length - 1, a + 1), c = mixr(cols[a], cols[b], f - a);
      for (let q = 0; q <= n; q++) { if (q % 3 === 0) this.load(c, load); const x = x0 + (q + this.rnd(-0.3, 0.3)) * ((x1 - x0) / n), s = this.rnd(50, 85); this.stroke([[x - s, y - 26], [x + s, y + 30]], 1100); this.stroke([[x + s, y - 26], [x - s, y + 30]], 1100); }
    }
    if (level) { this.clean(); for (let i = 0; i < rows * 1.6; i++) { const y = lerp(y0, y1, i / (rows * 1.6 - 1)); this.stroke(i % 2 ? [[x1 + 30, y, 0.4], [(x0 + x1) / 2, y + this.rnd(-8, 8), 0.4], [x0 - 30, y, 0.4]] : [[x0 - 30, y, 0.4], [(x0 + x1) / 2, y + this.rnd(-8, 8), 0.4], [x1 + 30, y, 0.4]], 1500); } }
    return this;
  }
  glow(x: number, y: number, r: number, c: Recipe, core?: Recipe) {
    for (const [R, amt, n] of [[1.25, 0.14, 26], [0.85, 0.24, 24], [0.5, 0.4, 18], [0.26, 0.6, 10]] as const) { this.use('blender', { size: clamp((r * R) / 90, 0.4, 1.5), blend: 0.7 }); for (let i = 0; i < n; i++) { if (i % 3 === 0) this.load(c, amt); const a = this.rnd(0, 6.28), q = r * R * this.rnd(0.3, 0.8), t = this.rnd(0.5, 1); this.stroke([[x + Math.cos(a) * q, y + Math.sin(a) * q * 0.8, 0.4], [x + Math.cos(a + t) * q, y + Math.sin(a + t) * q * 0.8, 0.4]], 700); } }
    this.clean(); this.use('blender', { size: 1.1 }); for (let i = 0; i < 26; i++) { const a = i * 0.7; this.stroke([[x + Math.cos(a) * r * 0.7, y + Math.sin(a) * r * 0.55, 0.35], [x + Math.cos(a + 0.5) * r * 1.35, y + Math.sin(a + 0.5) * r, 0.2]], 800); }
    if (core) this.disc(x, y, r * 0.15, core); return this;
  }
  disc(x: number, y: number, r: number, c: Recipe) { this.use('filbert', { size: Math.max(0.3, r / 26) }).load(c, 1); for (let q = r * 0.75; q > 0; q -= 7) { const p: number[][] = []; for (let a = 0; a <= 6.6; a += 0.35) p.push([x + Math.cos(a) * q * 0.8, y + Math.sin(a) * q * 0.8]); this.stroke(p, 500); } return this; }
  /** Fan-brush cloud: little circular pushes, brightest on top, then the base is blended away. */
  cloud(x: number, y: number, w: number, h: number, c: Recipe, shade?: Recipe) {
    if (shade) { this.use('one', { size: 0.9 }).load(shade, 0.5); for (let i = 0; i < w / 26; i++) { const px = x + this.rnd(-0.45, 0.45) * w; this.stroke([[px - 20, y + this.rnd(0, h * 0.4)], [px + 24, y + this.rnd(0, h * 0.4)]], 600); } this.clean(); }
    this.use('fan', { size: clamp(h / 95, 0.4, 1.2) }); const n = Math.round(w / 7);
    for (let i = 0; i < n; i++) { if (i % 9 === 0) this.load(c, 0.9); const u = this.rnd(-1, 1), top = Math.sqrt(1 - u * u) * (0.55 + 0.45 * Math.sin(u * 5 + x)) * h; const px = x + u * w * 0.5, py = y - this.rnd(0.15, 1) * top, s = h * 0.13; this.stroke([[px - s, py + s * 0.6, 0.5], [px, py - s * 0.7, 0.55], [px + s, py + s * 0.2, 0.45], [px + s * 0.2, py + s, 0.35]], 420); }
    this.use('blender', { size: clamp(h / 110, 0.35, 1) }); this.clean(); for (let i = 0; i < w / 15; i++) { const px = x + this.rnd(-0.5, 0.5) * w, py = y + this.rnd(-0.05, 0.18) * h; this.stroke([[px - 14, py - 6, 0.4], [px + 4, py + 10, 0.4], [px + 18, py - 4, 0.3]], 500); }
    this.stroke([[x - w * 0.55, y + h * 0.12, 0.35], [x + w * 0.55, y + h * 0.12, 0.3]], 1200); return this;
  }
  ridge(peaks: [number, number][], rough = 14): Ridge {
    const p = peaks, k = [this.rnd(0, 6), this.rnd(0, 6), this.rnd(0, 6)];
    return (x) => { let i = 0; while (i < p.length - 2 && x > p[i + 1][0]) i++; const [ax, ay] = p[i], [bx, by] = p[i + 1], t = clamp((x - ax) / (bx - ax)); return lerp(ay, by, t) + (Math.sin(x * 0.041 + k[0]) * 0.6 + Math.sin(x * 0.097 + k[1]) * 0.4 + Math.sin(x * 0.21 + k[2]) * 0.25) * rough * (1 - Math.pow(Math.abs(t - 0.5) * 2, 6)); };
  }
  /** Lay the blade along the slope and pull straight down. */
  mountain(r: Ridge, x0: number, x1: number, base: number, dark: Recipe, snow?: { lit: Recipe; shade: Recipe; from?: 'left' | 'right'; depth?: number; peaks: number[] }) {
    const step = 24; this.use('knife', { follow: false, pressure: 0.62, size: 0.62 });
    for (let x = x0, i = 0; x < x1; x += step, i++) { const s = Math.atan2(r(x + 14) - r(x - 14), 28); this.set.angle = s; if (i % 2 === 0) this.load(dark, 1); const y = r(x) + 3; this.stroke([[x, y], [x + this.rnd(-6, 6), Math.min(base, y + 90)], [x + this.rnd(-10, 10), Math.max(y + 20, base)]], 650); }
    this.use('two', { size: 0.8 }); this.clean(); for (let x = x0; x < x1; x += 62) { const y = Math.max(r(x) + 100, base - 150); if (y < base) this.stroke([[x, y, 0.45], [x - 8, base + 6, 0.45]], 800); }
    if (snow) {
      const lit = snow.from ?? 'right', D = snow.depth ?? 1;
      for (const px of snow.peaks) for (const side of [-1, 1]) {
        const isLit = (side === 1) === (lit === 'right'); this.use('knife', { follow: false, size: 0.5, pressure: isLit ? 0.40 : 0.36 });
        const reach = snow.peaks.reduce((m, q) => (Math.sign(q - px) === side ? Math.min(m, Math.abs(q - px) * 0.62) : m), side > 0 ? (x1 - px) * 0.75 : (px - x0) * 0.75);
        for (let row = 0; row < 3; row++) for (let d = 4; d < reach * (1 - row * 0.22); d += 24) { const x = px + side * d, s = Math.atan2(r(x + 16) - r(x - 16), 32), y = r(x) + 4 + row * this.rnd(34, 62) * D; if (y > base - 70) continue; this.set.angle = s + side * 0.12 * row; this.load(isLit ? snow.lit : snow.shade, 1); const L = this.rnd(38, 90) * D * (1 - row * 0.15); this.stroke([[x, y], [x + side * L * 0.45, y + L * 0.7], [x + side * L * 0.4 + this.rnd(-12, 12), y + L * 1.15]], 380); }
      }
    } return this;
  }
  mist(y: number, x0 = 0, x1 = this.W, c: Recipe = 'white', amt = 0.28, h = 40) {
    this.use('blender', { size: 1, blend: 0.6 }); for (let x = x0; x < x1; x += 46) { if (((x - x0) / 46) % 5 === 0) this.load(c, amt); this.stroke([[x, y + this.rnd(-h, h) * 0.5, 0.45], [x + 40, y + this.rnd(-h, h) * 0.5, 0.45]], 700); }
    this.clean(); for (let i = 0; i < 3; i++) this.stroke([[x0 - 20, y + (i - 1) * h * 0.4, 0.4], [x1 + 20, y + (i - 1) * h * 0.4, 0.4]], 1300); return this;
  }
  hills(r: Ridge, x0: number, x1: number, base: number, c: Recipe, hi?: Recipe) {
    this.use('two', { size: 0.62, follow: false }); for (let x = x0, i = 0; x < x1; x += 36, i++) { if (i % 4 === 0) this.load(c, 0.8); const s = Math.atan2(r(x + 20) - r(x - 20), 40); this.set.angle = s; this.stroke([[x, r(x) + 11], [x + 10, Math.min(base, r(x) + 70)], [x + 12, Math.max(base, r(x) + 20)]], 800); }
    if (hi) { this.use('one', { follow: false, size: 0.8 }); for (let k = 0; k < 4; k++) for (let x = x0 + this.rnd(0, 30), i = 0; x < x1; x += this.rnd(26, 60), i++) { if (i % 5 === 0) this.load(hi, 0.7); const y = r(x) + 8 + k * this.rnd(16, 40); if (y > base) continue; this.set.angle = Math.atan2(r(x + 20) - r(x - 20), 40) + this.rnd(-0.15, 0.15); this.tap(x, y, 0.42); } }
    return this;
  }
  /** Distant tree line: the edge of the one-inch brush, tapped upright. */
  farTrees(r: Ridge, x0: number, x1: number, h: number, c: Recipe, size = 1) {
    const step = clamp(h * 0.11, 7, 17) * size; this.use('filbert', { follow: true, pressure: 0.55 });
    for (let x = x0, i = 0; x < x1; x += step * this.rnd(0.7, 1.3), i++) { if (i % 7 === 0) this.load(c, 0.8); const grp = 0.62 + 0.38 * Math.sin(x * 0.019 + size * 9) * Math.sin(x * 0.0071 + 2), k = this.rnd(0.5, 1) * grp, y = r(x), H = h * k; this.set.size = clamp((H * 0.17) / 15, 0.3, 1.5);
      this.stroke([[x, y - H, 0.06], [x + this.rnd(-1, 1), y - H * 0.6, 0.3], [x, y + 3, 0.62]], 900); if (H > 46) { this.use('fan', { follow: false, size: clamp(H / 210, 0.2, 0.55), pressure: 0.5 }); for (let q = 0.3; q < 1; q += 0.16) this.tap(x + this.rnd(-2, 2), y - H * (1 - q), 0.4); this.use('filbert', { follow: true, pressure: 0.55 }); } }
    this.use('one', { size: 0.6 }); this.load(c, 0.7); for (let x = x0; x < x1; x += 60) this.stroke([[x - 10, r(x) + 2, 0.4], [x + 66, r(x + 60) + 2, 0.4]], 900); return this;
  }
  /** Fan-brush evergreen, top to bottom, branches widening and drooping, then light on one side. */
  evergreen(x: number, base: number, h: number, c: Recipe = DARK_TREE, hi?: Recipe, snow?: Recipe) {
    const lean = this.rnd(-0.015, 0.015) * h; this.use('liner', { size: clamp(h / 240, 0.6, 2.2) }).load(c === DARK_TREE ? { vandyke: 1, black: 0.6 } : c, 1); this.stroke([[x + lean, base - h * 1.0, 0.25], [x, base, 0.6]], 700);
    const rows = Math.round(clamp(h / 15, 12, 34)); this.use('fan', { follow: false });
    for (let i = 0; i < rows; i++) {
      const t = i / (rows - 1), y = base - h * (1 - t * 0.97), half = h * (0.008 + 0.215 * Math.pow(t, 1.08)) * this.rnd(0.6, 1.16), cx = x + lean * (1 - t); this.set.size = clamp(half / 52, 0.2, 1.05); if (i % 2 === 0) this.load(c, 1);
      const fw = 44 * this.set.size, n = Math.max(1, Math.ceil(half / (fw * 0.95)));
      for (const sd of [-1, 1]) for (let q = 0; q < n; q++) { const o = (q + 0.42) * (half / n); this.set.angle = sd * this.rnd(0.12, 0.42); this.tap(cx + sd * o, y + o * 0.24 + this.rnd(-3, 3), 0.52); }
    }
    const lay = (col: Recipe, side: number, dens: number) => { for (let i = 2; i < rows; i++) { if (this.r() > dens) continue; const t = i / (rows - 1), y = base - h * (1 - t * 0.97) - 3, half = h * (0.008 + 0.19 * Math.pow(t, 1.08)); this.set.size = clamp(half / 80, 0.18, 0.7); this.load(col, 0.5); const o = half * this.rnd(0.15, 0.95) * (this.r() < 0.78 ? side : -side); this.set.angle = Math.sign(o) * this.rnd(0.1, 0.4); this.tap(x + o, y + Math.abs(o) * 0.24, 0.42); } };
    if (hi) { this.clean(); lay(hi, 1, 0.8); lay(hi, 1, 0.5); } if (snow) { this.clean(); lay(snow, 1, 0.95); lay(snow, 1, 0.7); lay(snow, -1, 0.4); }
    return this;
  }
  trunk(x: number, y0: number, y1: number, w: number, c: Recipe = { vandyke: 2, black: 1 }, hi?: Recipe, bend = 0) {
    this.use('filbert', { size: clamp(w / 24, 0.3, 3), follow: true }).load(c, 1); const m = (y0 + y1) / 2; this.stroke([[x + bend, y0, 0.35], [x + bend * 0.3 + this.rnd(-4, 4), m, 0.5], [x, y1, 0.62]], 600); this.load(c, 1); this.stroke([[x, y1, 0.6], [x + bend * 0.3, m, 0.5]], 600);
    if (hi) { this.use('knife', { size: clamp(w / 150, 0.18, 0.7), follow: false, angle: 0.05, pressure: 0.4 }); for (let y = y0 + 4; y < y1 - w; y += w * this.rnd(0.9, 1.7)) { const t = (y - y0) / (y1 - y0); this.load(hi, 0.9); this.set.angle = this.rnd(-0.15, 0.2); const px = lerp(x + bend, x, t) + w * this.rnd(0.12, 0.3); this.stroke([[px, y], [px + this.rnd(-2, 2), y + w * this.rnd(0.7, 1.5)]], 340); } }
    return this;
  }
  branch(x: number, y: number, a: number, L: number, c: Recipe = { vandyke: 2, black: 1, thinner: 0.7 }, d = 0) {
    this.use('liner', { size: clamp(L / 70, 0.45, 2.2) }).load(c, 1); const ex = x + Math.cos(a) * L, ey = y + Math.sin(a) * L; this.stroke([[x, y, 0.55], [lerp(x, ex, 0.5) + this.rnd(-6, 6), lerp(y, ey, 0.5) + this.rnd(-6, 6), 0.42], [ex, ey, 0.25]], 500);
    if (d < 3) for (let i = 0; i < 2; i++) this.branch(lerp(x, ex, this.rnd(0.45, 0.98)), lerp(y, ey, 0.8), a + this.rnd(0.25, 0.75) * (i ? 1 : -1), L * this.rnd(0.5, 0.72), c, d + 1); return this;
  }
  /** Bushy foliage: corner taps of the one-inch brush, dark first, light on top and to one side. */
  foliage(x: number, y: number, w: number, h: number, dark: Recipe, lights: Recipe[], brush: 'one' | 'fan' | 'sponge' = 'one', dens = 1) {
    this.use(brush, { follow: false, size: clamp(Math.min(w, h) / 95, 0.3, 1.0) }); const s = this.set.size, area = (w * h) / (900 * s * s);
    for (let i = 0; i < area * 1.5 * dens; i++) { if (i % 6 === 0) this.load(dark, 0.9); const a = this.rnd(0, 6.28), q = Math.sqrt(this.r()); this.set.angle = this.rnd(-0.7, 0.7); this.tap(x + Math.cos(a) * q * w * 0.5, y + Math.sin(a) * q * h * 0.5, 0.52); }
    lights.forEach((c, k) => { this.clean(); this.set.size = s * (0.8 - k * 0.14); const n = area * (1.15 - k * 0.3) * dens; for (let i = 0; i < n; i++) { if (i % 4 === 0) this.load(c, 0.65); const a = this.rnd(0, 6.28), q = Math.sqrt(this.r()); const px = Math.cos(a) * q * 0.5, py = Math.sin(a) * q * 0.5; if (px * 0.5 - py < -0.18 + k * 0.1) continue; this.set.angle = this.rnd(-0.8, 0.8) + px; this.tap(x + px * w * 0.96, y + py * h * 0.96 - 4, 0.4); } }); return this;
  }
  tree(x: number, base: number, h: number, w: number, dark: Recipe, lights: Recipe[], bark?: Recipe) {
    this.trunk(x, base - h * 0.66, base, clamp(h * 0.05, 6, 34), { vandyke: 2, black: 1 }, bark); for (const a of [-2.2, -1.9, -1.2, -0.9]) this.branch(x, base - h * this.rnd(0.36, 0.55), a, h * 0.24, { vandyke: 2, black: 1, thinner: 0.7 }, 1);
    const blobs = 7; for (let i = 0; i < blobs; i++) { const a = (i / blobs) * 6.28; this.foliage(x + Math.cos(a) * w * 0.27 + this.rnd(-12, 12), base - h * 0.72 + Math.sin(a) * h * 0.17, w * 0.5, h * 0.3, dark, lights, 'one', 0.8); } return this;
  }
  /** Flat water: long level strokes pulling colour in from both sides. */
  water(y0: number, y1: number, cols: Record<string, number>[], load = 0.45, x0 = 0, x1 = this.W) {
    this.use('two', { size: 0.8 }); const n = Math.ceil((y1 - y0) / 26); for (let i = 0; i < n; i++) { const t = i / (n - 1), f = t * (cols.length - 1), a = Math.min(cols.length - 1, Math.floor(f)), c = mixr(cols[a], cols[Math.min(cols.length - 1, a + 1)], f - a), y = lerp(y0 + 8, y1, t); this.load(c, load); this.stroke([[x0 - 20, y], [lerp(x0, x1, 0.5), y]], 1300); this.load(c, load); this.stroke([[x1 + 20, y], [lerp(x0, x1, 0.45), y]], 1300); }
    this.clean(); for (let y = y0 + 10; y < y1; y += 34) this.stroke([[x0 - 20, y, 0.35], [x1 + 20, y, 0.35]], 1600); return this;
  }
  /** Pull straight down, then brush lightly across. */
  reflect(x0: number, x1: number, y: number, len: number | ((x: number) => number), c: Recipe, load = 0.5) {
    this.use('one', { follow: false, size: 0.9 }); for (let x = x0, i = 0; x < x1; x += 28, i++) { if (i % 3 === 0) this.load(c, load); const L = typeof len === 'number' ? len * this.rnd(0.6, 1.1) : len(x); this.stroke([[x, y + 6, 0.5], [x, y + L, 0.32]], 800); }
    this.use('two', { size: 0.7, follow: true }); this.clean(); const L = typeof len === 'number' ? len : 160; for (let d = 14; d < L * 1.1; d += 38) this.stroke([[x0 - 40, y + d, 0.3], [x1 + 40, y + d, 0.3]], 1300); return this;
  }
  /** Cut in water lines with the edge of the knife or a liner. */
  ripples(x0: number, x1: number, y0: number, y1: number, n: number, c: Recipe = 'white', size = 1) {
    this.use('liner', { size }); for (let i = 0; i < n; i++) { if (i % 3 === 0) this.load(c, 0.9); const t = this.r(), y = lerp(y0, y1, t * t * 0.5 + t * 0.5), L = this.rnd(20, 110) * (0.5 + t), x = this.rnd(x0, x1); this.stroke([[x, y, 0.25], [x + L * 0.5, y + this.rnd(-1.5, 1.5), 0.45], [x + L, y, 0.2]], 700); } return this;
  }
  shore(pts: [number, number][], c: Recipe = 'white') { this.use('liner', { size: 1.2 }).load(c, 1); for (let i = 0; i < pts.length - 1; i++) { this.load(c, 0.9); this.stroke([[pts[i][0], pts[i][1], 0.35], [pts[i + 1][0], pts[i + 1][1], 0.35]], 700); } return this; }
  rock(x: number, y: number, w: number, h: number, dark: Recipe = { vandyke: 2, black: 1, prussian: 0.3 }, hi: Recipe = { white: 5, sienna: 1, prussian: 0.35 }) {
    this.use('filbert', { size: clamp(h / 34, 0.4, 2.6) }).load(dark, 1); for (let i = 0; i < 5; i++) { const t = i / 4; this.load(dark, 1); this.stroke([[x - w * 0.5 + i * 3, y + h * 0.42 - t * 4], [x - w * 0.24, y - h * lerp(0.1, 0.42, t)], [x + w * 0.2, y - h * lerp(0.0, 0.32, t)], [x + w * 0.5 - i * 3, y + h * 0.42]], 700); }
    this.use('knife', { size: clamp(w / 190, 0.2, 0.8), follow: false, pressure: 0.42 }); for (let i = 0; i < clamp(w / 13, 4, 14); i++) { this.load(hi, 1); const u = this.rnd(-0.32, 0.36); this.set.angle = u * 0.9 + this.rnd(-0.15, 0.15); const px = x + u * w, py = y - h * 0.38 * (1 - Math.abs(u) * 1.3); this.stroke([[px, py], [px + w * 0.05 * Math.sign(u + 0.1), py + h * this.rnd(0.15, 0.4)]], 340); } return this;
  }
  grass(x0: number, x1: number, y0: number, y1: number, cols: Recipe[], dens = 1, slope = 0) {
    this.use('fan', { follow: false }); const n = ((x1 - x0) * (y1 - y0)) / 1500 * dens; for (let i = 0; i < n; i++) { const t = Math.sqrt(i / n), y = lerp(y0, y1, t), x = this.rnd(x0, x1); if (i % 5 === 0) this.load(cols[Math.floor(this.rnd(0, cols.length))], 0.8); this.set.size = lerp(0.35, 0.9, t); this.set.angle = slope + this.rnd(-0.18, 0.18); const L = lerp(8, 34, t); this.stroke([[x, y + L * 0.3, 0.5], [x + this.rnd(-4, 4), y - L, 0.3]], 500); } return this;
  }
  blades(x0: number, x1: number, y0: number, y1: number, n: number, c: Recipe, L = 60) { this.use('liner', { size: 0.8 }); for (let i = 0; i < n; i++) { if (i % 3 === 0) this.load(c, 1); const x = this.rnd(x0, x1), y = this.rnd(y0, y1), b = this.rnd(-0.4, 0.4) * L; this.stroke([[x, y, 0.5], [x + b * 0.3, y - L * 0.6, 0.4], [x + b, y - L * this.rnd(0.8, 1.2), 0.15]], 700); } return this; }
  flowers(x0: number, x1: number, y0: number, y1: number, n: number, cols: Recipe[], size = 0.35) { this.use('filbert', { follow: false }); for (let i = 0; i < n; i++) { if (i % 3 === 0) this.load(cols[Math.floor(this.rnd(0, cols.length))], 1); const y = lerp(y0, y1, this.r()), t = (y - y0) / Math.max(1, y1 - y0); this.set.size = size * lerp(0.6, 1.25, t); this.set.angle = this.rnd(0, 3); this.tap(this.rnd(x0, x1), y, 0.5); } return this; }
  /** Solid shape by filling between two edges with the knife or filbert. */
  slab(p: [number, number][], c: Recipe, dir: 'v' | 'h' = 'v', press = 0.74, broken = false) { // p: tl,tr,br,bl
    const [tl, tr, br, bl] = p, wTop = Math.hypot(tr[0] - tl[0], tr[1] - tl[1]), hL = Math.hypot(bl[0] - tl[0], bl[1] - tl[1]); const span = dir === 'v' ? wTop : hL, blade = clamp(span / 2.3, 5, 34); this.use('knife', { follow: false, size: blade / 50, pressure: broken ? 0.42 : press - 0.02 }); const n = Math.max(1, Math.ceil(span / (blade * (broken ? 1.5 : 0.8))));
    const L = (a: [number, number], b: [number, number], t: number): [number, number] => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
    for (let pass = 0; pass < (broken ? 1 : 2); pass++) for (let i = 0; i < n; i++) { const e = blade / span, t = n === 1 ? 0.5 : lerp(e * 0.96, 1 - e * 0.96, i / (n - 1)); this.load(c, 1); if (dir === 'v') { const a = L(tl, tr, t), b = L(bl, br, t); this.set.angle = Math.atan2(tr[1] - tl[1], tr[0] - tl[0]); this.stroke([a, b], 600); } else { const a = L(tl, bl, t), b = L(tr, br, t); this.set.angle = Math.atan2(bl[1] - tl[1], bl[0] - tl[0]); this.stroke([a, b], 600); } }
    return this;
  }
  line(pts: number[][], c: Recipe, size = 1) { this.use('liner', { size }).load(c, 1); return this.stroke(pts, 600) as this; }
  /** A small cabin seen from the corner, knife only. s = width of the front wall. */
  cabin(x: number, y: number, s: number, o: { wall?: Recipe; wallHi?: Recipe; roof?: Recipe; light?: boolean; smoke?: Recipe; door?: Recipe; barn?: boolean } = {}) {
    const wall = o.wall ?? { vandyke: 2, sienna: 1 }, wh = s * (o.barn ? 0.72 : 0.56), side = s * 1.15, gx = x + s * 0.5, gy = y - wh - s * (o.barn ? 0.5 : 0.46), dk: Recipe = { black: 1, vandyke: 2 };
    this.slab([[x, y - wh], [x + s, y - wh], [x + s, y], [x, y]], wall); // front
    this.use('knife', { follow: false, size: s / 130, pressure: 0.7 }); for (let t = 0; t < 1; t += 0.12) { this.load(wall, 1); const w = (1 - t) * s * 0.5, yy = lerp(y - wh, gy, t); this.set.size = Math.max(0.16, w / 52); this.set.angle = 0; this.stroke([[gx, yy], [gx, yy - s * 0.075]], 400); }
    this.slab([[x + s, y - wh], [x + s + side, y - wh * 0.94], [x + s + side, y - s * 0.03], [x + s, y]], o.barn ? wall : dk); // side
    if (o.wallHi) for (let i = 0; i < 6; i++) { const yy = lerp(y - wh * 0.92, y - 4, i / 5); this.use('knife', { size: s / 210, pressure: 0.40, follow: false, angle: Math.PI / 2 * 0 }).load(o.wallHi, 0.9); this.set.angle = 1.5; this.stroke([[x + 4, yy], [x + s - 4, yy]], 500); }
    const roof = o.roof ?? 'white', ov = s * 0.1; this.slab([[gx, gy - ov * 0.4], [gx + side + s * 0.02, gy + s * 0.05], [x + s + side + ov, y - wh * 0.94 + ov * 1.1], [x + s + ov * 0.7, y - wh + ov * 1.2]], roof, 'v', 0.7);
    this.line([[gx, gy - ov * 0.3, 0.7], [x - ov, y - wh + ov * 1.1, 0.7]], roof, clamp(s / 45, 1, 3.4)); this.line([[gx, gy - ov * 0.3, 0.7], [x + s + ov * 0.7, y - wh + ov * 1.2, 0.7]], dk, clamp(s / 90, 0.7, 2));
    const dw = s * (o.barn ? 0.36 : 0.2), dh = wh * (o.barn ? 0.78 : 0.7); this.slab([[gx - dw / 2, y - dh], [gx + dw / 2, y - dh], [gx + dw / 2, y - 1], [gx - dw / 2, y - 1]], o.door ?? { black: 2, vandyke: 1 });
    if (o.barn) { const W: Recipe = { white: 6, ochre: 0.3 }; const lz = clamp(s / 90, 0.6, 1.6); this.line([[gx - dw / 2, y], [gx - dw / 2, y - dh], [gx + dw / 2, y - dh], [gx + dw / 2, y]], W, lz); this.line([[gx - dw / 2, y - 2], [gx + dw / 2, y - dh]], W, lz); this.line([[gx + dw / 2, y - 2], [gx - dw / 2, y - dh]], W, lz); }
    if (o.light) for (const [wx, ww] of [[x + s * 0.17, s * 0.15], [x + s * 0.83, s * 0.15], [x + s + side * 0.35, s * 0.2], [x + s + side * 0.7, s * 0.2]] as const) { const yy = y - wh * 0.56; this.slab([[wx - ww / 2, yy - ww * 0.6], [wx + ww / 2, yy - ww * 0.6], [wx + ww / 2, yy + ww * 0.6], [wx - ww / 2, yy + ww * 0.6]], { cadYellow: 3, indian: 2, white: 2 }); this.line([[wx, yy - ww * 0.6], [wx, yy + ww * 0.6]], dk, 0.6); this.line([[wx - ww / 2, yy], [wx + ww / 2, yy]], dk, 0.6); }
    if (o.smoke) { const cx = gx + side * 0.6, cy = gy + s * 0.08; this.slab([[cx - s * 0.07, cy - s * 0.24], [cx + s * 0.07, cy - s * 0.24], [cx + s * 0.07, cy + s * 0.06], [cx - s * 0.07, cy + s * 0.05]], { sienna: 2, vandyke: 1, white: 1 }); this.use('filbert', { size: 0.7 }).load(o.smoke, 0.35); this.stroke([[cx, cy - s * 0.3, 0.3], [cx + 12, cy - s * 0.7, 0.4], [cx - 6, cy - s * 1.2, 0.45], [cx + 24, cy - s * 1.8, 0.35]], 500); this.use('blender', { size: 0.4 }); this.clean(); this.stroke([[cx, cy - s * 0.4], [cx + 14, cy - s], [cx + 20, cy - s * 1.9]], 500); }
    return this;
  }
  fence(x0: number, y0: number, x1: number, y1: number, n: number, h: number, c: Recipe = { vandyke: 2, black: 1 }, hi: Recipe = { white: 3, ochre: 1 }) {
    const p = (t: number): [number, number, number] => [lerp(x0, x1, t), lerp(y0, y1, t) + Math.sin(t * 9) * 3, h * lerp(1, 0.55, t)];
    for (let i = 0; i < n; i++) { const [x, y, q] = p(i / (n - 1)); this.trunk(x, y - q, y, q * 0.16, c); this.line([[x + q * 0.05, y - q], [x + q * 0.05, y - 4]], hi, 0.6); }
    for (const f of [0.8, 0.45]) for (let i = 0; i < n - 1; i++) { const a = p(i / (n - 1)), b = p((i + 1) / (n - 1)); this.line([[a[0], a[1] - a[2] * f], [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - a[2] * f + 5], [b[0], b[1] - b[2] * f]], c, 1.1); } return this;
  }
  /** Smooth a hand-plotted lane so it bends instead of kinking. */
  lane(p: [number, number, number][], n = 26): [number, number, number][] { const o: [number, number, number][] = [], at = (i: number) => p[clamp(i, 0, p.length - 1)]; for (let k = 0; k <= n; k++) { const f = (k / n) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(f)), t = f - i; o.push([0, 1, 2].map((j) => { const [a, b, c, d] = [at(i - 1)[j], at(i)[j], at(i + 1)[j], at(i + 2)[j]]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); }) as [number, number, number]); } return o; }
  path(raw: [number, number, number][], c: Recipe, hi: Recipe) { const pts = this.lane(raw, 14); for (let i = 0; i < pts.length - 1; i++) for (let t = 0; t < 1; t += 0.34) { const x = lerp(pts[i][0], pts[i + 1][0], t), y = lerp(pts[i][1], pts[i + 1][1], t), w = lerp(pts[i][2], pts[i + 1][2], t); this.use('one', { follow: false, angle: Math.PI / 2, size: clamp(0.24 + w / 420, 0.24, 0.8) }).load(c, 0.8); this.stroke([[x - w / 2, y], [x + w / 2, y + this.rnd(-3, 3)]], 700); if (this.r() < 0.55) { this.load(hi, 0.45); this.set.size *= 0.6; const o = this.rnd(-0.3, 0.1) * w; this.stroke([[x + o, y + 3, 0.35], [x + o + w * this.rnd(0.2, 0.5), y + 3 + this.rnd(-2, 2), 0.3]], 600); } } return this; }
  stars(n: number, y1: number, c: Recipe = 'white') { this.use('liner'); for (let i = 0; i < n; i++) { if (i % 6 === 0) this.load(c, 1); this.set.size = this.rnd(0.5, 1.15); this.tap(this.rnd(10, this.W - 10), this.rnd(8, y1) * this.rnd(0.4, 1), this.rnd(0.4, 0.7)); } return this; }
  snowGround(r: Ridge, base: number, shade: Recipe = { white: 9, prussian: 0.45, alizarin: 0.15 }) {
    this.use('two', { size: 0.7, follow: false }); for (let k = 0; ; k++) { const off = 14 + k * 34; let any = false; for (let x = -10, i = 0; x < this.W + 40; x += 92, i++) { const y = r(x) + off; if (y > base + 20) continue; any = true; if (i % 2 === 0) this.load(this.r() < 0.34 ? shade : 'white', 0.75); const s = Math.atan2(r(x + 60) - r(x - 60), 120); this.set.angle = s + Math.PI / 2; this.stroke([[x - 60, r(x - 60) + off, 0.5], [x + 70, r(x + 70) + off, 0.45]], 900); } if (!any) break; } return this;
  }
}
