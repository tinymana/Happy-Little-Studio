/** Owns the GL canvas: draws the studio, the easel view and the palette, and turns pointers into brushwork. */
import { createContext, type Tex } from '../paint/gl';
import { PaintEngine } from '../paint/engine';
import { Studio } from '../studio/scene';
import type { PaintWorld } from '../paint/world';
import { PAL_H, PAL_W } from '../paint/world';
import { settings } from '../core/settings';
import { audio } from '../audio/audio';
import { clamp, Emitter, lerp } from '../core/util';
import type { Session } from './session';
import { mic } from '../recording/mic';
import { TOOLS } from '../paint/tools';
import type { Shot } from '../recording/director';
export type StageMode = 'idle' | 'room' | 'easel' | 'bucket' | 'title' | 'custom';
interface R { x: number; y: number; w: number; h: number; }
export class Stage {
  eng!: PaintEngine; studio!: Studio; error = ''; mode: StageMode = 'idle'; session?: Session; world?: PaintWorld; W = 1; H = 1; dpr = 1; back = { w: 1, h: 1 }; view: R = { x: 0, y: 0, w: 1, h: 1 }; inset = { t: 0, r: 0, b: 0, l: 0 }; pal: R | null = null; private backdrop: Tex | null = null; private bdKey = ''; private bdT = 0; look = { yaw: 0.12, pitch: -0.06 }; bus = new Emitter<{ frame: number; stroke: 'start' | 'move' | 'end'; pan: void; tap2: void; tap3: void; pick: string; bucket: { x: number; y: number; dx: number; dy: number; down: boolean } }>();
  minBack: { w: number; h: number } | null = null; private last = 0; fps = 60; private pts = new Map<number, { x: number; y: number; type: string; t0: number; x0: number; y0: number; moved: number }>(); private drawing: { id: number; surf: 0 | 1; t: number; p: number; x: number; y: number; hist: { x: number; y: number; p: number } } | null = null; private gesture: { d: number; cx: number; cy: number; v: R; n: number; t: number; moved: boolean } | null = null; private pan: { x: number; y: number; id: number } | null = null; space = false; private penSeen = false; private anim: { from: R; to: R; t: number; d: number } | null = null; frozen = false; hover: { x: number; y: number; surf: 0 | 1 } | null = null; private fly: { t: number; d: number; to: StageMode } | null = null; mixT = 0; paused = false; extra?: (dt: number) => void; /** runs before the player's view is drawn, so television frames never leak into it */ broadcast?: (dt: number) => void; replayWorld?: PaintWorld; aimStroke = 0; lifted = 1;
  constructor(public canvas: HTMLCanvasElement, public host: HTMLElement) {}
  init(): boolean {
    const c = createContext(this.canvas); if ('error' in c) { this.error = c.error; return false; }
    try { this.eng = new PaintEngine(c.gl); this.studio = new Studio(this.canvas, c.gl); } catch (e) { this.error = 'The paint engine could not start on this graphics chip. ' + (e as Error).message.slice(0, 160); return false; }
    this.canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.frozen = true; this.error = 'lost'; }); this.canvas.addEventListener('webglcontextrestored', () => location.reload());
    new ResizeObserver(() => this.resize()).observe(this.host); this.resize(); this.input(); requestAnimationFrame((t) => { this.last = t; this.loop(t); }); return true;
  }
  resize() { this.W = this.host.clientWidth || 1; this.H = this.host.clientHeight || 1; const q = settings.quality === 'light' ? 1.5 : 2; this.dpr = Math.min(window.devicePixelRatio || 1, q); const w = Math.max(Math.round(this.W * this.dpr), this.minBack?.w ?? 1), h = Math.max(Math.round(this.H * this.dpr), this.minBack?.h ?? 1); if (this.back.w !== w || this.back.h !== h) { this.back = { w, h }; this.canvas.width = w; this.canvas.height = h; this.studio.renderer.setSize(w, h, false); } this.canvas.style.width = w / this.dpr + 'px'; this.canvas.style.height = h / this.dpr + 'px'; this.bdKey = ''; if (this.world) this.fit(false); }
  setMode(m: StageMode) { this.mode = m; this.bdKey = ''; if (m === 'bucket') this.studio.brushClean = 1; else this.studio.brushClean = 0; }
  attach(s: Session) { this.session = s; this.show(s.world); this.studio.setFramed(false); this.fit(false); }
  show(w: PaintWorld) { this.world = w; this.studio.setWorld(w); this.bdKey = ''; }
  fitRect(): R { const w = this.world!, i = this.inset, aw = Math.max(60, this.W - i.l - i.r), ah = Math.max(60, this.H - i.t - i.b), s = Math.min(aw / w.w, ah / w.h) * 0.965; return { w: w.w * s, h: w.h * s, x: i.l + (aw - w.w * s) / 2, y: i.t + (ah - w.h * s) / 2 }; }
  fit(animate = true) { if (!this.world) return; const to = this.fitRect(); if (animate && !settings.reducedMotion) this.anim = { from: { ...this.view }, to, t: 0, d: 0.35 }; else { this.view = to; this.anim = null; } this.bdKey = ''; }
  get zoom() { return this.world ? this.view.w / this.fitRect().w : 1; }
  zoomAt(k: number, cx: number, cy: number) { if (!this.world) return; this.anim = null; const v = this.view, f = this.fitRect(), nw = clamp(v.w * k, f.w * 0.6, this.world.w * 5), s = nw / v.w; this.view = { w: nw, h: v.h * s, x: cx - (cx - v.x) * s, y: cy - (cy - v.y) * s }; this.clampView(); }
  private clampView() { const v = this.view, m = 70; v.x = clamp(v.x, m - v.w, this.W - m); v.y = clamp(v.y, m - v.h, this.H - m); this.bdKey = ''; this.bus.emit('pan', undefined); }

  private loop = (now: number) => {
    requestAnimationFrame(this.loop); if (this.frozen) return; const dt = Math.min(0.1, (now - this.last) / 1000); this.last = now; if (dt > 0) this.fps = lerp(this.fps, 1 / dt, 0.05); if (document.hidden) return;
    if (this.anim) { const a = this.anim; a.t += dt / a.d; const k = a.t >= 1 ? 1 : 1 - Math.pow(1 - a.t, 3); for (const q of ['x', 'y', 'w', 'h'] as const) this.view[q] = lerp(a.from[q], a.to[q], k); this.bdKey = ''; if (a.t >= 1) this.anim = null; }
    this.extra?.(dt); const w = this.world; if (w) { w.tick(48); this.eng.begin(); this.eng.refresh(w.canvas); this.eng.refresh(w.palette); }
    if (this.broadcast) this.broadcast(dt);
    if (this.mode !== 'idle') { this.studio.update(dt, { mic: mic.level(), painting: !!this.drawing }); this.draw(dt); } this.bus.emit('frame', dt);
  };
  /** Broadcast: render one TV camera and copy it into a 2D canvas before the player's view is drawn. */
  shot(ctx: CanvasRenderingContext2D, s: Shot, w: number, h: number, dt: number) { const c = this.studio.shotCam(s, w / h, dt); if (this.world) { this.eng.begin(); this.eng.mips(this.world.canvas); this.eng.mips(this.world.palette); } this.studio.brushOn = this.lifted < 1; this.studio.showHost(s >= 4 && s !== 6); this.studio.render(c, 0, this.back.h - h, w, h); ctx.drawImage(this.canvas, 0, 0, w, h, 0, 0, w, h); }
  private draw(dt: number) {
    const { W, H, dpr } = this, pw = Math.round(W * dpr), ph = Math.round(H * dpr), sy = this.back.h - ph, st = this.studio; const gl = this.eng.gl;
    st.showHost(this.mode === 'custom');
    if (this.mode === 'easel' && this.world && !this.fly) {
      const v = this.view, covers = v.x <= 0 && v.y <= 0 && v.x + v.w >= W && v.y + v.h >= H; this.bdT += dt; const key = [v.x | 0, v.y | 0, v.w | 0, W, H, st.choiceKey.length, st.onAir].join(); const live = this.bdT > (this.drawing ? 1e9 : 0.12) && !!st.room?.sky;
      if (!covers) { if (key !== this.bdKey || live || !this.backdrop) { this.bdT = 0; st.brushOn = false; this.eng.begin(); this.eng.mips(this.world.canvas); this.eng.mips(this.world.palette); st.render(st.easelCam(W, H, v), 0, sy, pw, ph); this.eng.begin(); this.backdrop = this.eng.grabScreen(this.backdrop, pw, ph, sy); this.bdKey = key; } else { this.eng.begin(); this.eng.blit(this.backdrop, { x0: 0, y0: sy, x1: pw, y1: sy + ph }, [this.back.w, this.back.h]); } } else { this.eng.begin(); gl.bindFramebuffer(gl.FRAMEBUFFER, null); }
      const q = (r: R) => ({ x0: r.x * dpr, x1: (r.x + r.w) * dpr, y0: this.back.h - (r.y + r.h) * dpr, y1: this.back.h - r.y * dpr }); this.eng.begin(); this.eng.view(this.world.canvas, q(v), [this.back.w, this.back.h]); if (this.pal) this.eng.view(this.world.palette, q(this.pal), [this.back.w, this.back.h], 1);
    } else { if (this.world) { this.eng.begin(); this.eng.mips(this.world.canvas); this.eng.mips(this.world.palette); } const asp = W / H; const cam = this.mode === 'title' ? st.titleCam(asp) : this.mode === 'bucket' ? st.bucketCam(asp) : st.roomCam(asp, this.look.yaw, this.look.pitch); st.brushOn = this.mode === 'bucket'; const half = this.mode === 'custom' && H > W; st.render(half ? st.roomCam(W / (H * 0.5), this.look.yaw, this.look.pitch - 0.04) : cam, 0, half ? sy + Math.round(ph * 0.5) : sy, pw, half ? Math.round(ph * 0.5) : ph); }
  }

  // ---- pointers
  private local(e: PointerEvent | WheelEvent) { const r = this.host.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }
  hit(x: number, y: number): 0 | 1 | -1 { if (this.pal && x > this.pal.x && x < this.pal.x + this.pal.w && y > this.pal.y && y < this.pal.y + this.pal.h) { const p = this.pal, nx = Math.abs(((x - p.x) / p.w - 0.5) * 2), ny = Math.abs(((y - p.y) / p.h - 0.5) * 2); return nx ** 2.7 + ny ** 2.7 < 1 ? 1 : -1; } return 0; }
  toUnits(s: 0 | 1, x: number, y: number): [number, number] { if (s === 1) { const p = this.pal!; return [((x - p.x) / p.w) * PAL_W, ((y - p.y) / p.h) * PAL_H]; } const v = this.view; return [((x - v.x) / v.w) * this.world!.w, ((y - v.y) / v.h) * this.world!.h]; }
  private press(e: PointerEvent, speed: number): number { if (e.pointerType === 'pen' && e.pressure > 0) return clamp(e.pressure * 1.05, 0.03, 1); const has = e.pointerType === 'touch' && e.pressure > 0 && e.pressure !== 0.5 && e.pressure !== 1; if (has) return clamp(e.pressure, 0.15, 1); return settings.mousePressure ? clamp(0.6 - speed * 0.00013, 0.3, 0.6) : 0.5; }
  private azimuth(e: PointerEvent): number | undefined { if (!settings.pencilAngle || e.pointerType !== 'pen') return undefined; const a = (e as PointerEvent & { azimuthAngle?: number }).azimuthAngle; if (a !== undefined && (e as PointerEvent & { altitudeAngle?: number }).altitudeAngle! < 1.45) return a + Math.PI / 2; if (e.tiltX || e.tiltY) return Math.atan2(Math.tan((e.tiltY * Math.PI) / 180), Math.tan((e.tiltX * Math.PI) / 180)) + Math.PI / 2; return undefined; }
  private input() {
    const el = this.canvas; el.style.touchAction = 'none'; el.addEventListener('contextmenu', (e) => e.preventDefault()); el.addEventListener('pointerdown', (e) => this.down(e)); el.addEventListener('pointermove', (e) => this.move(e)); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture'] as const) el.addEventListener(n, (e) => this.up(e, n === 'pointercancel')); el.addEventListener('pointerleave', () => { this.hover = null; });
    el.addEventListener('wheel', (e) => { e.preventDefault(); if (this.mode !== 'easel') return; const p = this.local(e); if (e.shiftKey) { const s = this.session?.set, t = this.session && TOOLS[this.session.tool]; if (s && t) { s.size = clamp(s.size * (1 - (e.deltaY || e.deltaX) * 0.0012), t.minSize, t.maxSize); this.session!.bus.emit('tool', this.session!.tool); } } else if (e.ctrlKey || Math.abs(e.deltaY) >= Math.abs(e.deltaX)) this.zoomAt(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0015)), p.x, p.y); else { this.view.x -= e.deltaX; this.clampView(); } }, { passive: false });
  }
  private down(e: PointerEvent) {
    void audio.start(); const p = this.local(e); if (e.pointerType === 'pen') this.penSeen = true; try { this.canvas.setPointerCapture(e.pointerId); } catch { /* synthetic events */ } this.pts.set(e.pointerId, { x: p.x, y: p.y, type: e.pointerType, t0: performance.now(), x0: p.x, y0: p.y, moved: 0 });
    if (this.mode === 'bucket') { this.bus.emit('bucket', { x: p.x / this.W, y: p.y / this.H, dx: 0, dy: 0, down: true }); return; } if (this.mode !== 'easel' || !this.world || this.paused) return;
    const touches = [...this.pts.values()].filter((q) => q.type === 'touch').length; const palm = e.pointerType === 'touch' && ((settings.palmReject && this.penSeen && this.drawing) || settings.penOnly || (settings.palmReject && this.penSeen && (e.width > 50 || e.height > 50)));
    if (touches >= 2 && e.pointerType === 'touch') { if (this.drawing && performance.now() - (this.pts.get(this.drawing.id)?.t0 ?? 0) < 260) { this.world.strokeCancel(); this.finishDraw(true); } else if (this.drawing) return; this.startGesture(touches); return; }
    if (e.button === 2 || e.button === 1 || this.space || (palm && !this.drawing)) { this.pan = { x: p.x, y: p.y, id: e.pointerId }; return; } if (palm || this.drawing || e.button !== 0) return; const s = this.hit(p.x, p.y); if (s === -1 || !this.session || this.world !== this.session.world) return;
    this.world.strokeStart(s, this.session.tool, this.session.set); const [ux, uy] = this.toUnits(s, p.x, p.y); const pr = this.press(e, 0); this.drawing = { id: e.pointerId, surf: s, t: e.timeStamp, p: pr, x: ux, y: uy, hist: { x: ux, y: uy, p: pr } }; this.world.strokePoint({ dt: 0, x: ux, y: uy, p: pr, a: this.azimuth(e) }); this.lifted = 0; this.track(s, ux, uy); if (TOOLS[this.session.tool].tap) audio.tap(this.session.tool, pr); this.bus.emit('stroke', 'start');
  }
  private track(s: 0 | 1, ux: number, uy: number) { const w = this.world!; this.studio.brushAt(s, clamp(s ? ux / PAL_W : ux / w.w), clamp(s ? uy / PAL_H : uy / w.h), this.session?.set.angle ?? 0, this.lifted); if (s === 1) this.mixT = performance.now(); }
  private move(e: PointerEvent) {
    const p = this.local(e), q = this.pts.get(e.pointerId); if (e.pointerType !== 'touch') this.hover = { ...p, surf: this.hit(p.x, p.y) === 1 ? 1 : 0 }; if (!q) return; const dx = p.x - q.x, dy = p.y - q.y; q.moved += Math.hypot(dx, dy); q.x = p.x; q.y = p.y;
    if (this.mode === 'bucket') { this.bus.emit('bucket', { x: p.x / this.W, y: p.y / this.H, dx, dy, down: true }); return; } if (this.mode === 'room' || this.mode === 'custom') { this.look.yaw = clamp(this.look.yaw - dx * 0.0032, -1.35, 1.35); this.look.pitch = clamp(this.look.pitch + dy * 0.0032, -0.6, 0.5); return; } if (this.mode !== 'easel') return;
    if (this.gesture) { this.moveGesture(); return; } if (this.pan?.id === e.pointerId) { this.view.x += dx; this.view.y += dy; this.anim = null; this.clampView(); return; } const d = this.drawing; if (!d || d.id !== e.pointerId || !this.world || !this.session) return;
    const evs = e.getCoalescedEvents?.() ?? []; for (const c of evs.length ? evs : [e]) { const l = this.local(c), [ux, uy] = this.toUnits(d.surf, l.x, l.y), dt = Math.max(1, c.timeStamp - d.t), dist = Math.hypot(ux - d.x, uy - d.y); if (dist < 0.35) continue; const sp = (dist / dt) * 1000, pr = lerp(d.p, this.press(c, sp), 0.35); d.p = pr; this.world.strokePoint({ dt, x: ux, y: uy, p: pr, a: this.azimuth(c) }); d.t = c.timeStamp; d.x = ux; d.y = uy; }
    this.track(d.surf, d.x, d.y); const r = this.world.runner; audio.brush(this.session.tool, r?.currentSpeed ?? 0, d.p, this.session.brushFill, d.surf ? 0.4 : (d.x / this.world.w) * 2 - 1); this.bus.emit('stroke', 'move');
  }
  private finishDraw(cancel = false) { if (!this.drawing) return; const d = this.drawing; this.drawing = null; if (!cancel) this.world?.strokeEnd(); audio.brushStop(); this.lifted = 0.5; if (this.world) this.track(d.surf, d.x, d.y); setTimeout(() => { if (!this.drawing) this.lifted = 1; }, 900); this.bus.emit('stroke', 'end'); }
  private up(e: PointerEvent, cancel = false) {
    const q = this.pts.get(e.pointerId); if (!q) return; this.pts.delete(e.pointerId); if (this.mode === 'bucket') { this.bus.emit('bucket', { x: q.x / this.W, y: q.y / this.H, dx: 0, dy: 0, down: false }); return; }
    if ((this.mode === 'room') && q.moved < 8 && !cancel) { const h = this.studio.pick((q.x / this.W) * 2 - 1, 1 - (q.y / this.H) * 2); if (h) this.bus.emit('pick', h); return; } if (this.pan?.id === e.pointerId) this.pan = null; if (this.gesture) { const g = this.gesture; if ([...this.pts.values()].filter((x) => x.type === 'touch').length === 0) { if (!g.moved && performance.now() - g.t < 300) this.bus.emit(g.n >= 3 ? 'tap3' : 'tap2', undefined); this.gesture = null; } return; } if (this.drawing?.id === e.pointerId) this.finishDraw();
  }
  private startGesture(n: number) { const t = [...this.pts.values()].filter((q) => q.type === 'touch').slice(0, 2), cx = (t[0].x + t[1].x) / 2, cy = (t[0].y + t[1].y) / 2; const old = this.gesture; this.anim = null; this.gesture = { d: Math.hypot(t[0].x - t[1].x, t[0].y - t[1].y) || 1, cx, cy, v: { ...this.view }, n: Math.max(n, old?.n ?? 0), t: old?.t ?? performance.now(), moved: old?.moved ?? false }; }
  private moveGesture() { const g = this.gesture!, t = [...this.pts.values()].filter((q) => q.type === 'touch').slice(0, 2); if (t.length < 2 || !this.world) return; const cx = (t[0].x + t[1].x) / 2, cy = (t[0].y + t[1].y) / 2, d = Math.hypot(t[0].x - t[1].x, t[0].y - t[1].y); if (!g.moved && Math.abs(d - g.d) < 9 && Math.hypot(cx - g.cx, cy - g.cy) < 9) return; g.moved = true; const f = this.fitRect(), w = clamp((g.v.w * d) / g.d, f.w * 0.6, this.world.w * 5), s = w / g.v.w; this.view = { w, h: g.v.h * s, x: cx - (g.cx - g.v.x) * s, y: cy - (g.cy - g.v.y) * s }; this.clampView(); }
  get isDrawing() { return !!this.drawing; }
}
