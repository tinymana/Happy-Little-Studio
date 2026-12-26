/** Every sound in the studio is synthesised here, so there are no audio files to license or download. */
import { settings, settingsBus, type BusName } from '../core/settings';
import { clamp, lerp, rng } from '../core/util';
import type { ToolId } from '../paint/tools';
import { TOOLS } from '../paint/tools';

export interface Ambience { rain: number; wind: number; birds: number; fire: number; ocean: number; thunder: number; crickets: number; room: number; }
const QUIET: Ambience = { rain: 0, wind: 0, birds: 0, fire: 0, ocean: 0, thunder: 0, crickets: 0, room: 0.4 };

class AudioEngine {
  ctx?: AudioContext; bus = {} as Record<BusName, GainNode>; private speakers!: GainNode; dest?: MediaStreamAudioDestinationNode; private white!: AudioBuffer; private brown!: AudioBuffer;
  private brushG!: GainNode; private brushF!: BiquadFilterNode; private brushF2!: BiquadFilterNode; private brushPan!: StereoPannerNode; private grit!: GainNode; private gritF!: BiquadFilterNode; private loops: Record<string, GainNode> = {}; private amb: Ambience = { ...QUIET }; private timer = 0; private musicOn = false; private nextBar = 0; private bar = 0; private r = rng(77); micIn!: GainNode; private swirlG!: GainNode; private swirlF!: BiquadFilterNode;
  /** Call from a tap or click. */
  async start() {
    if (this.ctx) { if (this.ctx.state !== 'running') await this.ctx.resume().catch(() => {}); return; }
    const c = (this.ctx = new AudioContext({ latencyHint: 'interactive' })); this.white = this.noise(2, 0); this.brown = this.noise(4, 1);
    this.speakers = c.createGain(); const lim = c.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 6; this.speakers.connect(lim).connect(c.destination);
    for (const b of ['mic', 'painting', 'environment', 'music', 'ui', 'broadcast'] as BusName[]) this.bus[b] = c.createGain();
    for (const b of ['painting', 'environment', 'music'] as const) { this.bus[b].connect(this.speakers); this.bus[b].connect(this.bus.broadcast); } this.bus.ui.connect(this.speakers); this.bus.mic.connect(this.bus.broadcast);
    const bl = c.createDynamicsCompressor(); bl.threshold.value = -10; bl.ratio.value = 4; this.bus.broadcast.connect(bl); this.dest = c.createMediaStreamDestination(); bl.connect(this.dest); this.micIn = this.bus.mic;
    this.applyVolumes(); settingsBus.on('change', () => this.applyVolumes());
    // brush voice: two bands of noise steered by the stroke
    const src = this.loop(this.white); this.brushF = this.filter('bandpass', 1800, 0.8); this.brushF2 = this.filter('highpass', 300, 0.3); this.brushG = c.createGain(); this.brushG.gain.value = 0; this.brushPan = c.createStereoPanner(); src.connect(this.brushF).connect(this.brushF2).connect(this.brushG).connect(this.brushPan).connect(this.bus.painting);
    const g2 = this.loop(this.white, 0.31); this.gritF = this.filter('bandpass', 420, 2.2); this.grit = c.createGain(); this.grit.gain.value = 0; g2.connect(this.gritF).connect(this.grit).connect(this.brushPan);
    const sw = this.loop(this.brown); this.swirlF = this.filter('bandpass', 500, 1.4); this.swirlG = c.createGain(); this.swirlG.gain.value = 0; sw.connect(this.swirlF).connect(this.swirlG).connect(this.bus.painting);
    this.buildAmbience(); this.timer = window.setInterval(() => this.tick(), 250); this.setAmbience(this.amb); await c.resume().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (!document.hidden) c.resume().catch(() => {}); });
  }
  private applyVolumes() { if (!this.ctx) return; const v = settings.vol, t = this.ctx.currentTime, a = settings.asmr; const m: Record<BusName, number> = { ...v, painting: v.painting * (a ? 2.1 : 1), environment: v.environment * (a ? 0.45 : 1), music: v.music * (a ? 0.0 : 1) }; for (const b in m) this.bus[b as BusName].gain.setTargetAtTime(b === 'mic' && !settings.micOn ? 0 : m[b as BusName] ** 1.5, t, 0.05); }
  private noise(sec: number, kind: 0 | 1) { const c = this.ctx!, n = Math.floor(sec * c.sampleRate), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0); let l = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (kind) { l = (l + 0.02 * w) / 1.02; d[i] = l * 3.5; } else d[i] = w; } if (kind) for (let i = 0; i < 2000; i++) { const t = i / 2000; d[i] = d[i] * t + d[n - 2000 + i] * (1 - t); } return b; }
  private loop(b: AudioBuffer, rate = 1) { const s = this.ctx!.createBufferSource(); s.buffer = b; s.loop = true; s.playbackRate.value = rate; s.start(); return s; }
  private filter(t: BiquadFilterType, f: number, q: number) { const x = this.ctx!.createBiquadFilter(); x.type = t; x.frequency.value = f; x.Q.value = q; return x; }

  /** Called every frame while a stroke is moving. speed in canvas units per second, load 0..1 */
  brush(tool: ToolId, speed: number, pressure: number, load: number, pan = 0) {
    if (!this.ctx) return; const t = this.ctx.currentTime, k = TOOLS[tool].sound, s = clamp(speed / 1800), dry = 1 - clamp(load), g = Math.pow(s, 0.6) * (0.35 + pressure * 0.8);
    const cfg = { bristle: [1500, 2600, 0.13, 0.05], knife: [3200, 3800, 0.075, 0.12], soft: [900, 900, 0.05, 0.0], sponge: [700, 700, 0.12, 0.03], fine: [2600, 2400, 0.05, 0.01] }[k];
    this.brushF.frequency.setTargetAtTime(cfg[0] + cfg[1] * s + dry * 900, t, 0.03); this.brushF.Q.setTargetAtTime(k === 'knife' ? 2.4 : 0.7, t, 0.05);
    this.brushG.gain.setTargetAtTime(g * cfg[2] * (0.7 + dry * 0.7), t, 0.025); this.gritF.frequency.setTargetAtTime(k === 'knife' ? 900 + 1500 * s : 260 + 500 * s, t, 0.03); this.grit.gain.setTargetAtTime(g * cfg[3] * (0.5 + dry), t, 0.02);
    this.brushPan.pan.setTargetAtTime(settings.asmr ? clamp(pan, -1, 1) * 0.8 : clamp(pan, -1, 1) * 0.25, t, 0.05);
  }
  brushStop() { if (!this.ctx) return; const t = this.ctx.currentTime; this.brushG.gain.setTargetAtTime(0, t, 0.04); this.grit.gain.setTargetAtTime(0, t, 0.03); }
  private burst(o: { f: number; q?: number; g: number; d: number; type?: BiquadFilterType; to?: number; a?: number; bus?: BusName; when?: number; buf?: AudioBuffer }) { if (!this.ctx) return; const c = this.ctx, t = (o.when ?? c.currentTime) + 0.001, s = c.createBufferSource(); s.buffer = o.buf ?? this.white; const f = this.filter(o.type ?? 'bandpass', o.f, o.q ?? 1), g = c.createGain(); if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + o.d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.g, t + (o.a ?? 0.004)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.d); s.connect(f).connect(g).connect(this.bus[o.bus ?? 'painting']); s.start(t, Math.random()); s.stop(t + o.d + 0.05); }
  private tone(o: { f: number; g: number; d: number; to?: number; type?: OscillatorType; bus?: BusName; when?: number; a?: number; pan?: number }) { if (!this.ctx) return; const c = this.ctx, t = (o.when ?? c.currentTime) + 0.001, s = c.createOscillator(), g = c.createGain(); s.type = o.type ?? 'sine'; s.frequency.setValueAtTime(o.f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + o.d); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(o.g, t + (o.a ?? 0.005)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.d); let n: AudioNode = s.connect(g); if (o.pan !== undefined) { const p = c.createStereoPanner(); p.pan.value = o.pan; n = n.connect(p); } n.connect(this.bus[o.bus ?? 'ui']); s.start(t); s.stop(t + o.d + 0.05); }
  tap(tool: ToolId, p = 0.5) { const k = TOOLS[tool].sound; if (k === 'knife') this.burst({ f: 3600, q: 3, g: 0.06, d: 0.05 }); else this.burst({ f: k === 'fine' ? 2000 : 700, q: 0.8, g: 0.16 * (0.5 + p), d: 0.075, to: 300 }); }
  squeeze() { this.burst({ f: 320, to: 900, q: 5, g: 0.22, d: 0.34, a: 0.08 }); this.burst({ f: 700, to: 240, q: 3, g: 0.12, d: 0.4, a: 0.15 }); this.tone({ f: 150, to: 240, g: 0.05, d: 0.1, bus: 'painting' }); }
  cap() { this.burst({ f: 2600, q: 4, g: 0.08, d: 0.03 }); }
  dip() { this.burst({ f: 500, to: 1500, q: 1.5, g: 0.2, d: 0.28, a: 0.02 }); for (let i = 0; i < 4; i++) this.tone({ f: 500 + Math.random() * 700, to: 1200 + Math.random() * 900, g: 0.04, d: 0.07, when: this.now + 0.05 + Math.random() * 0.25, bus: 'painting' }); }
  swirl(speed: number) { if (!this.ctx) return; const s = clamp(speed), t = this.ctx.currentTime; this.swirlG.gain.setTargetAtTime(s * 0.8, t, 0.06); this.swirlF.frequency.setTargetAtTime(350 + s * 900, t, 0.06); if (Math.random() < s * 0.12) this.tone({ f: 400 + Math.random() * 600, to: 1300, g: 0.025, d: 0.06, bus: 'painting' }); }
  beat(p = 1) { this.tone({ f: 210, to: 120, g: 0.25 * p, d: 0.08, type: 'triangle', bus: 'painting' }); this.burst({ f: 1400, q: 0.8, g: 0.2 * p, d: 0.05 }); for (let i = 0; i < 6; i++) this.burst({ f: 3000 + Math.random() * 3000, q: 6, g: 0.03 * p, d: 0.03, when: this.now + 0.03 + Math.random() * 0.16 }); }
  towel() { this.burst({ f: 1500, q: 0.6, g: 0.12, d: 0.22, a: 0.05 }); }
  easel() { this.tone({ f: 190, to: 150, g: 0.05, d: 0.18, type: 'sawtooth', bus: 'painting' }); this.burst({ f: 500, q: 4, g: 0.08, d: 0.14 }); }
  click() { this.burst({ f: 1900, q: 2, g: 0.12, d: 0.025, bus: 'ui' }); this.tone({ f: 320, to: 240, g: 0.05, d: 0.04, bus: 'ui' }); }
  page() { this.burst({ f: 2400, to: 900, q: 0.7, g: 0.08, d: 0.16, a: 0.04, bus: 'ui' }); }
  chime(up = true) { [0, 4, 7].forEach((n, i) => this.tone({ f: 523.25 * 2 ** ((up ? n : 7 - n) / 12), g: 0.09, d: 0.7, when: this.now + i * 0.09 })); }
  coin() { this.tone({ f: 988, g: 0.07, d: 0.1 }); this.tone({ f: 1319, g: 0.08, d: 0.45, when: this.now + 0.08 }); }
  beep(last = false) { this.tone({ f: last ? 1320 : 880, g: 0.12, d: last ? 0.5 : 0.12, bus: 'ui' }); }
  relay() { this.burst({ f: 1200, q: 1.5, g: 0.2, d: 0.03, bus: 'ui' }); this.tone({ f: 120, g: 0.08, d: 0.12, bus: 'ui' }); }
  /** Broadcast stings: these go to air with the titles. */
  theme(kind: 'open' | 'close' | 'ident') { if (!this.ctx) return; const seq = kind === 'open' ? [0, 4, 7, 11, 12, 16, 14, 11, 12] : kind === 'close' ? [12, 11, 7, 9, 7, 4, 5, 2, 0] : [0, 7, 12]; const t0 = this.now + 0.1, base = 293.66; seq.forEach((n, i) => { const w = t0 + i * (kind === 'ident' ? 0.22 : 0.42); this.key(base * 2 ** (n / 12), w, 0.12, 2); if (i % 2 === 0) this.key((base / 2) * 2 ** ((n % 12) / 12), w, 0.09, 2.6); }); }
  get now() { return this.ctx?.currentTime ?? 0; }

  // ---- ambience
  private buildAmbience() {
    const mk = (n: string, src: AudioNode, ...chain: AudioNode[]) => { const g = this.ctx!.createGain(); g.gain.value = 0; let x: AudioNode = src; for (const f of chain) x = x.connect(f); x.connect(g).connect(this.bus.environment); this.loops[n] = g; return g; };
    const lfo = (target: AudioParam, f: number, depth: number) => { const o = this.ctx!.createOscillator(), g = this.ctx!.createGain(); o.frequency.value = f; g.gain.value = depth; o.connect(g).connect(target); o.start(); };
    mk('rain', this.loop(this.white, 0.7), this.filter('highpass', 900, 0.3), this.filter('lowpass', 6500, 0.3)); const wf = this.filter('bandpass', 380, 0.9); lfo(wf.frequency, 0.07, 190); lfo(wf.frequency, 0.19, 80); mk('wind', this.loop(this.brown, 1.3), wf);
    const of = this.filter('lowpass', 700, 0.4), og = this.ctx!.createGain(); og.gain.value = 0.55; lfo(og.gain, 0.09, 0.42); lfo(of.frequency, 0.09, 420); mk('ocean', this.loop(this.white, 0.5), of, og); mk('fire', this.loop(this.brown, 0.8), this.filter('lowpass', 420, 0.6)); mk('room', this.loop(this.brown, 0.5), this.filter('lowpass', 180, 0.5));
    const hum = this.ctx!.createOscillator(); hum.frequency.value = 120; const hg = this.ctx!.createGain(); hg.gain.value = 0.012; hum.connect(hg).connect(this.loops.room); hum.start();
  }
  setAmbience(a: Partial<Ambience>) { this.amb = { ...QUIET, ...a }; if (!this.ctx) return; const t = this.ctx.currentTime, L: Record<string, number> = { rain: 0.16, wind: 0.5, ocean: 0.55, fire: 0.35, room: 0.35 }; for (const k in L) this.loops[k].gain.setTargetAtTime(this.amb[k as keyof Ambience] * L[k], t, 1.2); }
  private tick() {
    if (!this.ctx || this.ctx.state !== 'running') return; const a = this.amb, R = Math.random, t = this.now;
    if (R() < a.birds * 0.12) { const f = 2200 + R() * 2200, n = 2 + Math.floor(R() * 5), p = R() * 1.6 - 0.8; for (let i = 0; i < n; i++) this.tone({ f: f * (0.9 + R() * 0.25), to: f * (0.8 + R() * 0.6), g: 0.028 * a.birds, d: 0.07 + R() * 0.09, when: t + i * (0.09 + R() * 0.06), bus: 'environment', pan: p }); }
    if (a.fire && R() < a.fire * 0.75) for (let i = 0; i < 3; i++) this.burst({ f: 900 + R() * 2600, q: 3, g: 0.05 + R() * 0.12 * a.fire, d: 0.02 + R() * 0.03, when: t + R() * 0.25, bus: 'environment' });
    if (a.rain) for (let i = 0; i < 3; i++) if (R() < a.rain * 0.7) this.burst({ f: 2000 + R() * 3500, q: 8, g: 0.03 * a.rain, d: 0.03, when: t + R() * 0.25, bus: 'environment' });
    if (R() < a.crickets * 0.3) { const p = R() * 1.4 - 0.7; for (let i = 0; i < 4; i++) this.tone({ f: 4300, g: 0.012 * a.crickets, d: 0.03, when: t + i * 0.05, bus: 'environment', pan: p }); }
    if (R() < a.thunder * 0.008) this.thunder(); if (this.musicOn) this.music();
  }
  thunder(delay = 0) { const t = this.now + delay; this.burst({ f: 200, to: 45, type: 'lowpass', q: 0.4, g: 0.9, d: 3.6, a: 0.2, when: t, bus: 'environment', buf: this.brown }); this.burst({ f: 110, to: 40, type: 'lowpass', g: 0.6, d: 4.5, a: 1, when: t + 0.7, bus: 'environment', buf: this.brown }); }

  // ---- original music: a slow electric piano that never quite repeats
  setMusic(on: boolean) { this.musicOn = on; if (on && this.ctx) this.nextBar = Math.max(this.nextBar, this.now + 0.4); }
  private key(f: number, when: number, g: number, d: number, bus: BusName = 'music') { if (!this.ctx) return; const c = this.ctx, o = c.createOscillator(), m = c.createOscillator(), mg = c.createGain(), v = c.createGain(); o.frequency.value = f; m.frequency.value = f * 2.001; mg.gain.setValueAtTime(f * 0.9, when); mg.gain.exponentialRampToValueAtTime(f * 0.04, when + d * 0.5); m.connect(mg).connect(o.frequency); v.gain.setValueAtTime(0.0001, when); v.gain.linearRampToValueAtTime(g, when + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, when + d); o.connect(v).connect(this.bus[bus]); o.start(when); m.start(when); o.stop(when + d + 0.05); m.stop(when + d + 0.05); }
  private music() {
    if (this.nextBar > this.now + 0.6) return; if (this.nextBar < this.now) this.nextBar = this.now + 0.1; const P = [[0, 4, 7, 11], [9, 12, 16, 19], [5, 9, 12, 16], [7, 11, 14, 17], [4, 7, 11, 14], [9, 12, 16, 19], [2, 5, 9, 12], [7, 10, 14, 17]]; const ch = P[this.bar % P.length], B = 3.4, t = this.nextBar, base = 146.83;
    ch.forEach((n, i) => this.key(base * 2 ** (n / 12), t + i * 0.05 + this.r() * 0.02, 0.055, 4.2)); this.key((base / 2) * 2 ** ((ch[0] % 12) / 12), t, 0.09, 4); const sc = [0, 2, 4, 7, 9, 12, 14, 16]; for (let i = 0; i < 4; i++) if (this.r() < 0.55) this.key(base * 2 * 2 ** (sc[Math.floor(this.r() * sc.length)] / 12), t + (i + (this.r() < 0.3 ? 0.5 : 0)) * (B / 4), 0.04, 2.4); this.bar++; this.nextBar += B;
  }
}
export const audio = new AudioEngine();
