/** The oil paint engine: surfaces, bristle reservoirs and the passes that exchange paint between them. */
import { GLCore, Tex, type GL, type Program, type Rect, clip, emptyRect, grow, isEmpty } from './gl';
import * as S from './shaders';
import type { Mix } from './pigments';
import type { ToolDef } from './tools';
import { rng } from '../core/util';

export class Surface {
  s0: Tex; s1: Tex; dry: Tex; display: Tex; dispDirty: Rect; strokeDirty = emptyRect(); version = 0; mipsDirty = true;
  constructor(public core: GLCore, public w: number, public h: number, public unit: number, public tooth: number) {
    this.s0 = core.tex(w, h, 'rgba16f'); this.s1 = core.tex(w, h, 'rg16f'); this.dry = core.tex(w, h, 'rgba16f'); this.display = core.tex(w, h, 'rgba8', { mips: true });
    this.dispDirty = { x0: 0, y0: 0, x1: w, y1: h };
  }
  get full(): Rect { return { x0: 0, y0: 0, x1: this.w, y1: this.h }; }
  touch(r: Rect) { grow(this.dispDirty, r); grow(this.strokeDirty, r); this.version++; }
  dispose() { this.core.free(this.s0, this.s1, this.dry, this.display); }
}

export const RES_W = 96, RES_H = 32;
export class Reservoir {
  a: [Tex, Tex]; b: [Tex, Tex]; flip = false;
  constructor(public core: GLCore) {
    const m = (): [Tex, Tex] => [core.tex(RES_W, RES_H, 'rgba16f'), core.tex(RES_W, RES_H, 'rg16f')];
    this.a = m(); this.b = m();
  }
  get cur() { return this.flip ? this.b : this.a; }
  get next() { return this.flip ? this.a : this.b; }
  swap() { this.flip = !this.flip; }
  dispose() { this.core.free(...this.a, ...this.b); }
}

export interface Dab {
  x0: number; y0: number; x1: number; y1: number; dirx: number; diry: number; step: number;
  angle: number; u: number; v: number; press: number; kd: number; kp: number; smear: number; diffuse: number;
  thresh: number; soft: number; bristleVar: number; cap: number; loadBoost: number; seed: number;
}

export class PaintEngine {
  core: GLCore; tooth: Tex; private scratch0?: Tex; private scratch1?: Tex; private sw = 0; private sh = 0;
  private pDab: Program; private pBrush: Program; private pFill: Program; private pCoat: Program; private pDisp: Program; private pBake: Program; private pFlat: Program; private pCopy: Program; private pPack: Program; private pUnpack: Program; private pView: Program; private pRes: Program;
  dabs = 0;
  constructor(public gl: GL) {
    this.core = new GLCore(gl); const c = this.core; c.begin();
    this.pDab = c.program(S.FS_DAB); this.pBrush = c.program(S.FS_BRUSH); this.pFill = c.program(S.FS_FILL); this.pCoat = c.program(S.FS_COAT);
    this.pDisp = c.program(S.FS_DISPLAY); this.pBake = c.program(S.FS_BAKE); this.pFlat = c.program(S.FS_FLAT); this.pCopy = c.program(S.FS_COPY);
    this.pPack = c.program(S.FS_PACK); this.pUnpack = c.program(S.FS_UNPACK); this.pView = c.program(S.FS_VIEW); this.pRes = c.program(S.FS_RESVIEW);
    this.tooth = c.tex(256, 256, 'rgba8', { repeat: true, mips: true, data: makeTooth() });
  }
  surface(w: number, h: number, unit: number, tooth = 1) { return new Surface(this.core, w, h, unit, tooth); }
  reservoir() { const r = new Reservoir(this.core); this.clearReservoir(r); return r; }
  private ensureScratch(w: number, h: number) {
    if (this.sw >= w && this.sh >= h) return; this.core.free(this.scratch0, this.scratch1);
    this.sw = Math.max(this.sw, w); this.sh = Math.max(this.sh, h);
    this.scratch0 = this.core.tex(this.sw, this.sh, 'rgba16f'); this.scratch1 = this.core.tex(this.sw, this.sh, 'rg16f');
  }
  begin() { this.core.begin(); }

  clearReservoir(r: Reservoir) {
    for (const p of [r.a, r.b]) this.core.draw(this.pFlat, p, { x0: 0, y0: 0, x1: RES_W, y1: RES_H }, { uC: [0, 0, 0, 0] });
  }
  /** keep: how much old paint stays. region: 0..1 across the width of the brush. */
  fill(r: Reservoir, mix: Mix | null, amount: number, keep: number, region: [number, number] = [0, 1], seed = 0) {
    this.core.draw(this.pFill, r.next, { x0: 0, y0: 0, x1: RES_W, y1: RES_H }, {
      uB0: r.cur[0], uB1: r.cur[1], uTooth: this.tooth, uK: mix ? [...mix.k, mix.s] : [0, 0, 0, 0], uH: [mix ? amount : 0, mix ? mix.fluid : 0], uReg: region, uKeep: keep, uSeed: seed });
    r.swap();
  }

  dab(s: Surface, r: Reservoir, t: ToolDef, d: Dab) {
    const c = this.core; this.ensureScratch(s.w, s.h); this.dabs++;
    const ext = Math.hypot(d.u, d.v) + 2, box = clip({ x0: Math.min(d.x0, d.x1) - ext, y0: Math.min(d.y0, d.y1) - ext, x1: Math.max(d.x0, d.x1) + ext, y1: Math.max(d.y0, d.y1) + ext }, s.w, s.h);
    if (isEmpty(box)) return;
    const m = Math.ceil(d.smear + 6 * s.unit + 3), cb = clip({ x0: box.x0 - m, y0: box.y0 - m, x1: box.x1 + m, y1: box.y1 + m }, s.w, s.h);
    c.copy(s.s0, this.scratch0!, cb); c.copy(s.s1, this.scratch1!, cb);
    const u = {
      uS0: this.scratch0!, uS1: this.scratch1!, uB0: r.cur[0], uB1: r.cur[1], uTooth: this.tooth,
      uTexel: [1 / this.sw, 1 / this.sh], uSize: [s.w, s.h], uP0: [d.x0, d.y0], uP1: [d.x1, d.y1], uRot: [Math.cos(d.angle), Math.sin(d.angle)],
      uHalf: [d.u, d.v], uDir: [d.dirx, d.diry], uScale: s.unit, uSeed: d.seed, uShape: t.shape, uPress: d.press, uKd: d.kd, uKp: d.kp, uSmear: d.smear, uDiff: d.diffuse,
      uBrN: t.bristles, uBrVar: d.bristleVar, uTooth1: t.tooth, uLoadHelp: t.loadHelp, uThresh: d.thresh, uSoft: d.soft, uMaxH: t.maxH, uCap: d.cap, uLam: t.lam, uSurfTooth: s.tooth, uCover: s.tooth > 0.5 ? t.cover : 0, uStreak: t.streak, uLevel: t.level,
    };
    c.draw(this.pBrush, r.next, { x0: 0, y0: 0, x1: RES_W, y1: RES_H }, { ...u, uBTexel: [1 / RES_W, 1 / RES_H], uLoadBoost: d.loadBoost });
    c.draw(this.pDab, [s.s0, s.s1], box, u);
    r.swap(); s.touch(box);
  }
  /** blob radius 0 means the whole surface. */
  coat(s: Surface, mix: Mix | null, amount: number, blob?: { x: number; y: number; r: number }, seed = 0, keep = 1) {
    this.ensureScratch(s.w, s.h); const c = this.core;
    const box = blob ? clip({ x0: blob.x - blob.r * 1.1, y0: blob.y - blob.r * 1.1, x1: blob.x + blob.r * 1.1, y1: blob.y + blob.r * 1.1 }, s.w, s.h) : s.full;
    if (isEmpty(box)) return;
    c.copy(s.s0, this.scratch0!, box); c.copy(s.s1, this.scratch1!, box);
    c.draw(this.pCoat, [s.s0, s.s1], box, { uS0: this.scratch0!, uS1: this.scratch1!, uTooth: this.tooth, uTexel: [1 / this.sw, 1 / this.sh], uK: mix ? [...mix.k, mix.s] : [0, 0, 0, 0], uH: [mix ? amount : 0, mix ? mix.fluid : 0], uBlob: blob ? [blob.x, blob.y, blob.r] : [0, 0, 0], uKeep: keep, uSeed: seed, uScale: s.unit });
    s.touch(box);
  }
  /** Fresh ground. rgb is linear reflectance. */
  prime(s: Surface, rgb: [number, number, number]) {
    this.core.draw(this.pFlat, [s.s0, s.s1], s.full, { uC: [0, 0, 0, 0] }); this.core.draw(this.pFlat, [s.dry], s.full, { uC: [...rgb, 0] }); s.touch(s.full);
  }
  wipe(s: Surface, box: Rect = s.full) {
    const gl = this.gl; gl.enable(gl.SCISSOR_TEST); gl.scissor(box.x0, box.y0, box.x1 - box.x0, box.y1 - box.y0);
    this.core.draw(this.pFlat, [s.s0, s.s1], s.full, { uC: [0, 0, 0, 0] }); gl.disable(gl.SCISSOR_TEST); s.touch(box);
  }
  bake(s: Surface) {
    const c = this.core, tmp = c.tex(s.w, s.h, 'rgba16f');
    c.draw(this.pBake, [tmp], s.full, { uS0: s.s0, uS1: s.s1, uDry: s.dry, uTexel: [1 / s.w, 1 / s.h] });
    c.copy(tmp, s.dry, s.full); c.free(tmp); this.core.draw(this.pFlat, [s.s0, s.s1], s.full, { uC: [0, 0, 0, 0] }); s.touch(s.full);
  }
  /** Re-light whatever changed since last time. Returns true if anything was drawn. */
  refresh(s: Surface): boolean {
    if (isEmpty(s.dispDirty)) return false;
    const m = 3 * s.unit + 1, d = s.dispDirty, box = clip({ x0: d.x0 - m, y0: d.y0 - m, x1: d.x1 + m, y1: d.y1 + m }, s.w, s.h);
    this.core.draw(this.pDisp, [s.display], box, { uS0: s.s0, uS1: s.s1, uDry: s.dry, uTooth: this.tooth, uTexel: [1 / s.w, 1 / s.h], uScale: s.unit, uWeave: 0.27 * s.tooth, uRelief: s.tooth > 0.5 ? 0.85 : 0.5, uGloss: 0.28, uWood: s.tooth > 0.5 ? 0 : 1 });
    s.dispDirty = emptyRect(); s.mipsDirty = true; return true;
  }
  mips(s: Surface) { if (!s.mipsDirty) return; const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, s.display.t); gl.generateMipmap(gl.TEXTURE_2D); s.mipsDirty = false; }
  /** Draw a surface to the screen. rect is in framebuffer pixels with y measured from the bottom. */
  view(s: Surface, rect: Rect, size: [number, number], kind = 0, alpha = 1) {
    const gl = this.gl; this.mips(s); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    // surface row 0 is the top of the painting
    this.core.draw(this.pView, null, { x0: rect.x0, y0: rect.y1, x1: rect.x1, y1: rect.y0 }, { uT: s.display, uKind: kind, uAlpha: alpha, uAspect: s.w / s.h }, size);
    gl.disable(gl.BLEND);
  }

  /** Small picture of what is on the bristles: RGB + fill level in alpha. */
  async brushPreview(r: Reservoir, cap: number): Promise<Uint8Array> { this.previewTex ??= this.core.tex(24, 6, 'rgba8'); this.begin(); this.core.draw(this.pRes, [this.previewTex], { x0: 0, y0: 0, x1: 24, y1: 6 }, { uB0: r.cur[0], uB1: r.cur[1], uCap: cap }); return this.core.readAsync(this.previewTex); }
  private previewTex?: Tex;
  /** Downscaled copy of the lit painting. */
  thumb(s: Surface, w: number): { d: Uint8Array; w: number; h: number } { const h = Math.round((w * s.h) / s.w); this.begin(); this.refresh(s); this.mips(s); const t = this.core.tex(w, h, 'rgba8'); this.core.draw(this.pCopy, [t], { x0: 0, y0: 0, x1: w, y1: h }, { uT: s.display }); const d = this.core.readRGBA(t); this.core.free(t); return { d, w, h }; }
  /** Keep the current screen as a texture so a still studio does not need re-rendering. */
  grabScreen(t: Tex | null, w: number, h: number, sy: number): Tex { const gl = this.gl; if (!t || t.w !== w || t.h !== h) { this.core.free(t); t = this.core.tex(w, h, 'rgb8'); } gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t.t); gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, sy, w, h); return t; }
  blit(t: Tex, rect: Rect, size: [number, number]) { this.core.draw(this.pCopy, null, rect, { uT: t }, size); }

  // ---- saving -------------------------------------------------------------
  /** Exact half-float contents as bytes: [s0.xy, s0.zw, s1.xy, dry.xy, dry.zw] */
  async pack(s: Surface, includeDry = true): Promise<Uint8Array[]> {
    const c = this.core, out: Tex[] = [];
    for (const t of includeDry ? [s.s0, s.s1, s.dry] : [s.s0, s.s1]) {
      const a = c.tex(s.w, s.h, 'rgba8', { linear: false }), b = c.tex(s.w, s.h, 'rgba8', { linear: false });
      this.begin(); c.draw(this.pPack, [a, b], s.full, { uT: t }); out.push(a); if (t === s.s1) c.free(b); else out.push(b);
    }
    const r: Uint8Array[] = []; const jobs = out.map((t) => c.readAsync(t)); for (const j of jobs) r.push(await j);
    c.free(...out); return r;
  }
  unpack(s: Surface, d: Uint8Array[]) {
    const c = this.core, up = (b: Uint8Array) => c.tex(s.w, s.h, 'rg16f', { linear: false, data: new Uint16Array(b.buffer, b.byteOffset, b.byteLength / 2) });
    this.begin(); const t = d.map(up); c.draw(this.pUnpack, [s.s0], s.full, { uT: t[0], uT2: t[1] }); c.copy(t[2], s.s1, s.full);
    if (d.length > 3) c.draw(this.pUnpack, [s.dry], s.full, { uT: t[3], uT2: t[4] });
    c.free(...t); s.touch(s.full);
  }
  async packReservoir(r: Reservoir): Promise<Uint8Array[]> {
    const c = this.core, out: Tex[] = [];
    for (const t of r.cur) { const a = c.tex(RES_W, RES_H, 'rgba8', { linear: false }), b = c.tex(RES_W, RES_H, 'rgba8', { linear: false }); this.begin(); c.draw(this.pPack, [a, b], { x0: 0, y0: 0, x1: RES_W, y1: RES_H }, { uT: t }); out.push(a, b); }
    const jobs = out.map((t) => c.readAsync(t)), d: Uint8Array[] = []; for (const j of jobs) d.push(await j); c.free(...out); return d;
  }
  unpackReservoir(r: Reservoir, d: Uint8Array[]) {
    const c = this.core, up = (b: Uint8Array) => c.tex(RES_W, RES_H, 'rg16f', { linear: false, data: new Uint16Array(b.buffer, b.byteOffset, b.byteLength / 2) });
    this.begin(); const t = d.map(up); const f = { x0: 0, y0: 0, x1: RES_W, y1: RES_H };
    c.draw(this.pUnpack, [r.cur[0]], f, { uT: t[0], uT2: t[1] }); c.copy(t[2], r.cur[1], f); c.free(...t);
  }
  /** Lit painting as straight RGBA, top row first. */
  pixels(s: Surface): Uint8Array { this.begin(); this.refresh(s); return this.core.readRGBA(s.display); }
}

export function halfToFloat(h: number): number {
  const s = h & 0x8000 ? -1 : 1, e = (h >> 10) & 31, f = h & 1023;
  return e === 0 ? s * f * 2 ** -24 : e === 31 ? (f ? NaN : s * Infinity) : s * 2 ** (e - 15) * (1 + f / 1024);
}

/** R: canvas weave. G: medium grain. B: white noise for bristles. A: broad noise. */
function makeTooth(): Uint8Array {
  const N = 256, r = rng(19830117), out = new Uint8Array(N * N * 4), white = new Float32Array(N * N).map(() => r());
  const vn = (cell: number, seed: number) => {
    const g = N / cell, q = rng(seed), v = new Float32Array(g * g).map(() => q()), o = new Float32Array(N * N);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const fx = x / cell, fy = y / cell, x0 = fx | 0, y0 = fy | 0, x1 = (x0 + 1) % g, y1 = (y0 + 1) % g; let a = fx - x0, b = fy - y0; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b);
      o[y * N + x] = (v[y0 * g + x0] * (1 - a) + v[y0 * g + x1] * a) * (1 - b) + (v[y1 * g + x0] * (1 - a) + v[y1 * g + x1] * a) * b;
    } return o;
  };
  const n32 = vn(32, 3), n16 = vn(16, 5), n8 = vn(8, 7), n4 = vn(4, 11), n64 = vn(64, 13);
  const T = 4; // thread pitch in px
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const i = y * N + x, cx = Math.floor(x / T), cy = Math.floor(y / T), over = (cx + cy) & 1;
    const u = ((x % T) + 0.5) / T, v = ((y % T) + 0.5) / T;
    const thread = over ? Math.sin(Math.PI * v) * (0.55 + 0.45 * Math.sin(Math.PI * u)) : Math.sin(Math.PI * u) * (0.55 + 0.45 * Math.sin(Math.PI * v));
    const w = thread * 0.62 + n4[i] * 0.2 + n8[i] * 0.12 + white[i] * 0.06;
    out[i * 4] = Math.min(255, w * 255); out[i * 4 + 1] = Math.min(255, Math.max(0, ((n16[i] * 0.45 + n8[i] * 0.35 + n4[i] * 0.2 - 0.5) * 1.7 + 0.5) * 255));
    out[i * 4 + 2] = white[i] * 255; out[i * 4 + 3] = (n64[i] * 0.6 + n32[i] * 0.4) * 255;
  }
  return out;
}
