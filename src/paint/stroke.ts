/** Turns pointer samples into dabs. Pure function of its inputs, so a recorded stroke replays identically. */
import type { Dab, PaintEngine, Reservoir, Surface } from './engine';
import { TOOLS, type ToolId, type ToolSettings } from './tools';
import { clamp, lerp, smooth } from '../core/util';

export interface Pt { /** ms since previous point */ dt: number; x: number; y: number; p: number; /** pen azimuth in radians, or NaN */ a?: number; }
interface Node { x: number; y: number; p: number; sp: number; a?: number }

export class StrokeRunner {
  private q: Dab[] = []; private last?: Node; private prev?: Node; private pos?: { x: number; y: number }; private ang: number; private dist = 0; private carry = 0; private sx = 0; private sy = 0; private moved = 0; private first?: Node; private speed = 0;
  private dir = { x: 0, y: 1 }; done = false; angle = 0;
  constructor(private eng: PaintEngine, private surf: Surface, private res: Reservoir, public tool: ToolId, public set: ToolSettings, public seed: number, private palette = false) { this.ang = set.angle; this.angle = this.ang; }

  add(pt: Pt) {
    const t = TOOLS[this.tool], n: Node = { x: pt.x, y: pt.y, p: pt.p, sp: 0, a: pt.a };
    if (!this.last) { this.sx = n.x; this.sy = n.y; this.last = n; this.first = n; this.pos = { x: n.x, y: n.y }; if (!this.set.follow || this.palette) this.press(n, t.tap > 0 && !this.palette ? 0.55 : 0.8); return; }
    if (t.stabil) { this.sx = lerp(n.x, this.sx, t.stabil); this.sy = lerp(n.y, this.sy, t.stabil); n.x = this.sx; n.y = this.sy; }
    const d = Math.hypot(n.x - this.last.x, n.y - this.last.y); if (d < 0.4) return;
    this.moved = Math.max(this.moved, Math.hypot(n.x - this.first!.x, n.y - this.first!.y));
    this.speed = lerp(this.speed, (d / Math.max(4, pt.dt)) * 1000, 0.4); n.sp = this.speed;
    if (this.prev) { const a = this.last, m0 = mid(this.prev, a), m1 = mid(a, n); this.curve(m0, a, m1); } else this.line(this.last, mid(this.last, n));
    this.prev = this.last; this.last = n;
  }
  end() {
    if (this.done) return; this.done = true; const t = TOOLS[this.tool];
    if (this.prev && this.last) this.line(mid(this.prev, this.last), this.last);
    if (this.moved < 6 && this.first && this.palette) { const f = this.first; for (let i = 1; i <= 7; i++) { const a = i * 1.7; this.emit(f.x + Math.cos(a) * 5, f.y + Math.sin(a) * 5, Math.max(f.p, 0.5), 0, 5, { ang: this.set.angle, dirx: -Math.sin(a), diry: Math.cos(a) }); } }
    if (this.moved < 6 && this.first && !this.palette) { if (t.tap > 0) this.flick(this.first); else if (this.dist === 0) this.press(this.first, 0.9); }
  }
  private curve(a: Node, c: Node, b: Node) {
    const len = Math.hypot(c.x - a.x, c.y - a.y) + Math.hypot(b.x - c.x, b.y - c.y), k = clamp(Math.ceil(len / 6), 1, 24); let o = a;
    for (let i = 1; i <= k; i++) { const s = i / k, w0 = (1 - s) ** 2, w1 = 2 * s * (1 - s), w2 = s * s; const n: Node = { x: a.x * w0 + c.x * w1 + b.x * w2, y: a.y * w0 + c.y * w1 + b.y * w2, p: lerp(a.p, b.p, s), sp: lerp(a.sp, b.sp, s), a: b.a }; this.line(o, n); o = n; }
  }
  private line(a: Node, b: Node) {
    const t = TOOLS[this.tool], len = Math.hypot(b.x - a.x, b.y - a.y); if (len < 1e-3) return;
    const dx = (b.x - a.x) / len, dy = (b.y - a.y) / len; const turn = clamp(len / 14, 0.05, 1);
    this.dir.x = lerp(this.dir.x, dx, turn); this.dir.y = lerp(this.dir.y, dy, turn); const dl = Math.hypot(this.dir.x, this.dir.y) || 1; this.dir.x /= dl; this.dir.y /= dl;
    if (b.a !== undefined && !Number.isNaN(b.a)) this.ang = b.a + this.set.angle;
    else if (this.set.follow) {
      const want = Math.atan2(this.dir.y, this.dir.x) + Math.PI / 2 + this.set.angle; let df = want - this.ang; df -= Math.PI * Math.round(df / Math.PI);
      this.ang += this.dist < 2 && this.moved < 24 ? df : df * clamp(len / (TOOLS[this.tool].u * 0.35), 0.02, 0.6);
    } else this.ang = this.set.angle;
    const step = Math.max(0.9, this.half().v * t.spacing * (t.shape === 2 ? 1.2 : 1)); let at = step - this.carry;
    while (at <= len) { const s = at / len; this.emit(lerp(a.x, b.x, s), lerp(a.y, b.y, s), lerp(a.p, b.p, s), lerp(a.sp, b.sp, s), step); at += step; }
    this.carry = len - (at - step);
  }
  /** On the palette you work with the tip of the brush, so big brushes can still pick one pile. */
  private half() { const t = TOOLS[this.tool], k = this.palette ? Math.max(0.35, Math.min(this.set.size, 34 / t.u, t.shape === 3 ? 3 : 9)) * (t.shape === 3 ? 1.8 : 1) : this.set.size; return { u: t.u * k, v: t.v * (this.tool === 'knife' ? Math.sqrt(k) : k) }; }
  private emit(x: number, y: number, p: number, sp: number, step: number, override?: { ang: number; dirx: number; diry: number; press?: number; sparse?: number }) {
    const t = TOOLS[this.tool], s = this.set, un = this.surf.unit, h = this.half(); this.dist += step;
    const fast = smooth(500, 3200, sp); let press = clamp(p * 2 * lerp(0.25, 1.0, s.pressure) * (0.75 / 0.625) - fast * 0.16, 0.02, 1.2);
    if (override?.press) press *= override.press;
    let { u, v } = h; if (t.shape === 3) { const taper = smooth(0, 14, this.dist); const w = lerp(0.55, 1, taper) * (0.55 + 0.9 * press); u *= w; v *= w; }
    const ang = override?.ang ?? this.ang, dx = override?.dirx ?? this.dir.x, dy = override?.diry ?? this.dir.y, c = Math.cos(ang), q = Math.sin(ang);
    const along = 2 * (Math.abs(dx * c + dy * q) * u + Math.abs(-dx * q + dy * c) * v), n = Math.max(1, along / step), per = (k: number) => 1 - Math.pow(1 - clamp(k, 0, 0.985), 1 / n);
    const bl = lerp(0.35, 1.65, s.blend), st = lerp(0.6, 1.4, s.stiffness); let kp = t.kp * bl * lerp(0.85, 1.15, s.stiffness), kd = t.kd * (1 - fast * 0.3) * lerp(0.8, 1.2, s.wetness), smear = t.smear * bl * step;
    let boost = 0, thresh = t.thresh + (override?.sparse ?? 0), soft = t.soft;
    if (this.tool === 'knife') { // leaning on the blade scrapes instead of depositing
      const lean = smooth(0.72, 1.0, press); kp = lerp(kp * 0.12, 0.96, lean); kd *= 1 - lean * 0.75; smear *= 1 + lean; thresh -= lean * 0.35; }
    if (this.palette) { boost = this.tool === 'knife' ? 0.6 : 1; kd *= this.tool === 'knife' ? 0.8 : 0.45; kp *= 0.38; smear *= 1.25; thresh -= 0.5; }
    const old = this.pos!; const d: Dab = { x0: old.x * un, y0: old.y * un, x1: x * un, y1: y * un, dirx: dx, diry: dy, step: step * un, angle: ang, u: u * un, v: v * un, press, kd: per(kd), kp: per(kp), smear: smear * un, diffuse: per(t.diffuse * bl),
      thresh, soft, bristleVar: t.bristleVar * st, cap: t.cap * lerp(0.5, 1.15, s.load), loadBoost: boost, seed: this.seed };
    if (Math.hypot(x - old.x, y - old.y) > step * 4) { d.x0 = d.x1; d.y0 = d.y1; }
    this.pos = { x, y }; this.angle = ang; this.q.push(d);
  }
  private press(n: Node, k: number) { const v = this.half().v; this.emit(n.x, n.y, n.p, 0, v * 1.2, { ang: this.set.angle, dirx: 0, diry: 1, press: k }); }
  /** A tap: bristles land, splay and flick along their length. */
  private flick(n: Node) {
    const t = TOOLS[this.tool], a = this.set.angle, dx = -Math.sin(a), dy = Math.cos(a), L = this.half().v * t.tap, k = 4; this.pos = { x: n.x, y: n.y };
    for (let i = 1; i <= k; i++) { const s = i / k; this.emit(n.x + dx * L * s, n.y + dy * L * s, n.p, 0, L / k, { ang: a, dirx: dx, diry: dy, press: lerp(1.15, 0.72, s), sparse: t.shape === 0 ? 0.3 : 0 }); }
  }
  get pending() { return this.q.length; }
  /** Run up to `max` dabs. */
  flush(max = Infinity): number { const t = TOOLS[this.tool]; let n = 0; while (this.q.length && n < max) { this.eng.dab(this.surf, this.res, t, this.q.shift()!); n++; } return n; }
  get position() { return this.pos; } get currentSpeed() { return this.speed; }
}
const mid = (a: Node, b: Node): Node => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, p: (a.p + b.p) / 2, sp: (a.sp + b.sp) / 2, a: b.a });
