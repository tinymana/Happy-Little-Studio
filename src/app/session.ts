/** One painting being worked on: tools, colours, autosave, statistics and checkpoints. */
import type { PaintEngine } from '../paint/engine';
import { halfToFloat } from '../paint/engine';
import { FORMATS, GROUNDS, PaintWorld, PAL_H, PAL_W, type CanvasFormat } from '../paint/world';
import type { Op } from '../paint/ops';
import { blendMixes, mixToRgb, MEDIUMS, pigment, PIGMENTS, rgbHex, type Mix } from '../paint/pigments';
import { defaultSettings, TOOLS, type ToolId, type ToolSettings } from '../paint/tools';
import { db, gunzip, gzip, packArrays, unpackArrays } from '../core/store';
import { splitSnapshot, type Checkpoint } from '../replay/player';
import { settings } from '../core/settings';
import { clamp, Emitter, uid } from '../core/util';

export type Mode = 'free' | 'show' | 'career' | 'lesson' | 'daily' | 'relax';
export interface PaintingMeta { id: string; name: string; created: number; updated: number; w: number; h: number; unit: number; ms: number; strokes: number; colors: string[]; tools: Partial<Record<ToolId, number>>; status: 'wip' | 'done'; signed: boolean; frame: string; thumb?: Blob; mode: Mode; lesson?: string; theme?: string; tag?: string; episode?: string; sold?: { price: number; to: string; week: number }; hidden?: boolean; daily?: string; }
export interface PaintData { id: string; snap: Blob; ops: Blob; cps: Checkpoint[]; }
export interface NewPainting { format: CanvasFormat; ground: string; coat: string | null; name: string; mode: Mode; lesson?: string; theme?: string; tag?: string; daily?: string; }
export type Region = 'all' | 'left' | 'right';
export const WELLS = PIGMENTS.map((p, i) => { const a = Math.PI * (0.9 + (i / (PIGMENTS.length - 1)) * 1.2); return { id: p.id, x: PAL_W / 2 + Math.cos(a) * PAL_W * 0.41, y: PAL_H / 2 + Math.sin(a) * PAL_H * 0.375 }; });
export const bytesToCanvas = (d: Uint8Array, w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(d.buffer as ArrayBuffer, d.byteOffset, d.byteLength), w, h), 0, 0); return c; };
export const toBlob = (c: HTMLCanvasElement, t = 'image/jpeg', q = 0.88) => new Promise<Blob>((r, j) => c.toBlob((b) => (b ? r(b) : j(new Error('Could not encode the picture'))), t, q));

export class Session {
  world!: PaintWorld; meta!: PaintingMeta; tool: ToolId = 'two'; sets = Object.fromEntries(Object.keys(TOOLS).map((t) => [t, defaultSettings(t as ToolId)])) as Record<ToolId, ToolSettings>; region: Region = 'all'; cps: Checkpoint[] = []; private cpAt = 0; private cpBusy = false; dirty = false; private saving?: Promise<void>; private lastSave = 0; private lastEdit = 0; bus = new Emitter<{ op: Op; saved: PaintingMeta; tool: ToolId; load: number; error: string }>(); brushFill = 0; brushHex = '#cbb28a'; bucketDirt = 0; bucketHex = '#b9cfcc'; limited = false; squeezed = new Set<string>(); onPaintUse?: (n: number) => boolean;
  constructor(public eng: PaintEngine) {}
  get set() { return this.sets[this.tool]; }
  static unitFor(): number { const q = settings.quality; if (q === 'light') return 0.6667; if (q === 'standard') return 1; if (q === 'high') return 1.5; const mob = matchMedia('(pointer: coarse)').matches, small = Math.min(screen.width, screen.height) < 500, mem = (navigator as { deviceMemory?: number }).deviceMemory ?? 8; return mem <= 3 ? 0.6667 : mob && small ? 0.8333 : 1; }
  private bind() { this.world.onOp = (o) => { this.dirty = true; this.lastEdit = performance.now(); if (o.k === 'stroke' && o.surf === 0) { this.meta.strokes++; this.meta.tools[o.tool] = (this.meta.tools[o.tool] ?? 0) + 1; } if (o.k === 'load' || o.k === 'squeeze') if (!this.meta.colors.includes(o.name)) this.meta.colors.push(o.name); this.bus.emit('op', o); }; }
  create(n: NewPainting) {
    this.dispose(); const u = Session.unitFor(); this.world = new PaintWorld(this.eng, n.format.w, n.format.h, u, u > 1 ? 380e6 : u < 1 ? 90e6 : 200e6);
    this.meta = { id: uid('p'), name: n.name || 'Untitled', created: Date.now(), updated: Date.now(), w: n.format.w, h: n.format.h, unit: u, ms: 0, strokes: 0, colors: [], tools: {}, status: 'wip', signed: false, frame: 'gold', mode: n.mode, lesson: n.lesson, theme: n.theme, tag: n.tag, daily: n.daily }; this.bind(); this.cps = [];
    const g = GROUNDS.find((x) => x.id === n.ground) ?? GROUNDS[0], c = n.coat ? pigment(n.coat) : null; this.world.prep(g.rgb, g.name, c ? { mix: c.mix, amount: c.id === 'liquidClear' ? 0.22 : 0.32, name: c.name } : undefined); this.world.clearHistory(); this.setOut(); this.lastSave = performance.now(); this.meta.colors = []; this.dirty = false;
  }
  /** Fresh paint around the rim of the palette. */
  setOut(ids = PIGMENTS.map((p) => p.id)) { for (const id of ids) this.squeeze(id, true); }
  squeeze(id: string, quiet = false) { const w = WELLS.find((x) => x.id === id), p = pigment(id); const i = MEDIUMS.findIndex((m) => m.id === id), x = w?.x ?? PAL_W * (0.36 + i * 0.09), y = w?.y ?? PAL_H * 0.5; this.world.squeeze(x, y, id === 'white' ? 44 : 34, p.mix, p.name, p.kind === 'medium' ? 2 : 5.5); if (!quiet) this.squeezed.add(id); }
  async open(id: string): Promise<boolean> {
    const m = await db.get<PaintingMeta>('paintings', id), d = await db.get<PaintData>('paintdata', id); if (!m || !d) return false; const ops = JSON.parse(new TextDecoder().decode(await gunzip(d.ops))) as Op[], snap = splitSnapshot(await unpackArrays(d.snap)); this.load({ ...m }, ops, d.cps, snap); return true;
  }
  private load(m: PaintingMeta, ops: Op[], cps: Checkpoint[], snap: ReturnType<typeof splitSnapshot>) { this.dispose(); this.world = new PaintWorld(this.eng, m.w, m.h, m.unit, m.unit > 1 ? 380e6 : m.unit < 1 ? 90e6 : 200e6); this.world.restore(snap); this.world.ops = ops; this.world.time = m.ms; this.meta = m; this.cps = cps; this.bind(); this.dirty = false; this.lastSave = performance.now(); this.cpAt = ops.length; }
  /** A new painting that starts from a moment in an old one. */
  async branch(from: PaintingMeta, world: PaintWorld, ops: Op[], cps: Checkpoint[], ms: number) { const s = await world.snapshot(); const m: PaintingMeta = { ...from, id: uid('p'), name: `${from.name} (branch)`, created: Date.now(), updated: Date.now(), ms, strokes: ops.filter((o) => o.k === 'stroke' && o.surf === 0).length, status: 'wip', signed: false, sold: undefined, episode: undefined, thumb: undefined }; this.load(m, structuredClone(ops), cps.filter((c) => c.i <= ops.length), s); this.dirty = true; await this.save(); }

  // ---- brushes and colour
  pick(t: ToolId) { if (t === this.tool) return; this.world.strokeEnd(); this.tool = t; this.world.rinse(0); this.brushFill = 0; this.bus.emit('tool', t); }
  loadColor(mix: Mix, name: string) { const s = this.set, t = TOOLS[this.tool]; if (this.onPaintUse && !this.onPaintUse(0.35)) return; let m = mix; if (s.thinner > 0) m = { k: mix.k.map((k) => k * (1 - s.thinner * 0.35)) as Mix['k'], s: mix.s * (1 - s.thinner * 0.35), fluid: Math.min(1, mix.fluid + s.thinner * 0.7) }; m = { ...m, fluid: clamp(m.fluid + (s.wetness - 0.5) * 0.6) }; this.world.load(m, name, this.tool, s.load * t.cap, 0, this.region === 'left' ? [0, 0.5] : this.region === 'right' ? [0.5, 1] : [0, 1]); }
  rinse(keep: number) { this.world.rinse(keep); this.bucketDirt = Math.min(1, this.bucketDirt + (1 - keep) * this.brushFill * 0.08); }
  async brushMix(): Promise<{ mix: Mix; hex: string; amount: number } | null> { const d = (await this.eng.packReservoir(this.world.brush)).map((b) => new Uint16Array(b.buffer, b.byteOffset, b.byteLength / 2)); let k0 = 0, k1 = 0, k2 = 0, s = 0, h = 0, f = 0; for (let i = 0; i < d[0].length; i += 2) { k0 += halfToFloat(d[0][i]); k1 += halfToFloat(d[0][i + 1]); k2 += halfToFloat(d[1][i]); s += halfToFloat(d[1][i + 1]); h += halfToFloat(d[2][i]); f += halfToFloat(d[2][i + 1]); } const n = d[0].length / 2; if (h / n < 0.04) return null; const mix: Mix = { k: [k0 / h, k1 / h, k2 / h], s: s / h, fluid: f / h }; return { mix, hex: rgbHex(mixToRgb(mix)), amount: h / n }; }
  async readBrush() { const d = await this.eng.brushPreview(this.world.brush, TOOLS[this.tool].cap); let a = 0, r = 0, g = 0, b = 0, w = 0; for (let i = 0; i < d.length; i += 4) { const q = d[i + 3]; a += q; r += d[i] * q; g += d[i + 1] * q; b += d[i + 2] * q; w += q; } this.brushFill = a / (d.length / 4) / 255; if (w > 0) this.brushHex = rgbHex([r / w, g / w, b / w].map(Math.round)); return d; }

  // ---- saving
  tick(now: number) { if (!this.world || this.world.runner) return; if (this.dirty && now - this.lastSave > 22_000 && now - this.lastEdit > 1800) void this.save(); if (this.world.ops.length - this.cpAt > 60 && now - this.lastEdit > 700 && !this.cpBusy && !this.saving) void this.checkpoint(); }
  private async checkpoint() { this.cpBusy = true; try { const w = this.world, i = w.ops.length, t = w.time, s = await w.snapshot(); this.cpAt = i; if (w !== this.world) return; this.cps.push({ i, t, blob: await packArrays([...s.canvas, ...s.palette, ...s.brush]) }); if (this.cps.length > 14) this.cps = this.cps.filter((_, k) => k % 2 === 1 || k > 11); } finally { this.cpBusy = false; } }
  thumbCanvas(w = 640) { const t = this.eng.thumb(this.world.canvas, w); return bytesToCanvas(t.d, t.w, t.h); }
  save(): Promise<void> {
    if (this.saving) return this.saving.then(() => (this.dirty ? this.save() : undefined)); const w = this.world, m = this.meta; if (!w || !m) return Promise.resolve();
    return (this.saving = (async () => { try { w.strokeEnd(); this.dirty = false; m.updated = Date.now(); m.ms = w.time; const th = this.thumbCanvas(), s = await w.snapshot(), ops = JSON.stringify(w.ops); m.thumb = await toBlob(th); const data: PaintData = { id: m.id, snap: await packArrays([...s.canvas, ...s.palette, ...s.brush]), ops: await gzip([ops]), cps: this.cps }; await db.put('paintdata', data); await db.put('paintings', m); await db.put('kv', m.id, 'last'); this.lastSave = performance.now(); this.bus.emit('saved', m); } catch (e) { this.dirty = true; this.lastSave = performance.now(); this.bus.emit('error', (e as Error)?.name === 'QuotaExceededError' ? 'Your device is out of storage. Export or delete something to keep saving.' : 'This painting could not be saved just now. It will try again.'); } finally { this.saving = undefined; } })());
  }
  fullCanvas() { const d = this.eng.pixels(this.world.canvas); return bytesToCanvas(d, this.world.canvas.w, this.world.canvas.h); }
  dispose() { this.world?.dispose(); (this.world as unknown) = undefined; }
}
export const formatOf = (m: { w: number; h: number }) => FORMATS.find((f) => f.w === m.w && f.h === m.h) ?? { id: 'x', name: `${m.w / 64} × ${m.h / 64}`, w: m.w, h: m.h };
export { blendMixes };
