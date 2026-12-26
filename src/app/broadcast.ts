/** Runs a live show: countdown, titles, director, recorder and credits. */
import type { Stage } from './stage';
import { Compositor, CREDIT_SEC, FINALE_SEC, TITLE_SEC } from '../recording/compositor';
import { Director, type Activity, type Shot } from '../recording/director';
import { dims, EpisodeRecorder, type Episode } from '../recording/recorder';
import { settings } from '../core/settings';
import { audio } from '../audio/audio';
import { cam, mic } from '../recording/mic';
import { Emitter, uid } from '../core/util';
import type { Session } from './session';
import { toBlob } from './session';
import { db } from '../core/store';
export type LiveState = 'off' | 'countdown' | 'live' | 'paused' | 'finale' | 'saving';
export class Broadcast {
  state: LiveState = 'off'; comp?: Compositor; rec = new EpisodeRecorder(); director = new Director(); bus = new Emitter<{ state: LiveState; count: number; shot: Shot; done: Episode; error: string }>(); private acc = 0; private t = 0; private session?: Session; art?: HTMLImageElement; logo?: HTMLImageElement; private cancel = false; private sid = 0;
  constructor(private stage: Stage) { this.director.onCut = (s) => { this.bus.emit('shot', s); if (s === 3 || s === 1) audio.relay(); }; this.rec.onError = (m) => { this.bus.emit('error', m); if (this.state === 'live') void this.end(true); }; document.addEventListener('visibilitychange', () => { if (document.hidden && this.state === 'live') { this.pause(); this.bus.emit('error', 'Recording paused while you were away.'); } }); }
  private set(s: LiveState) { this.state = s; this.bus.emit('state', s); }
  get active() { return this.state !== 'off'; }
  get elapsed() { return this.rec.elapsed / 1000; }
  makeComp(title: string, dedication = '') { const [w, h] = dims(settings.show); const c = new Compositor({ ...settings.show }, w, h, { shot: (ctx, s, W, H) => { if (s === 5 && settings.show.webcam !== 'off' && cam.on) { c.drawHost(cam.video!); return; } this.stage.shot(ctx, s, W, H, 1 / settings.show.fps); }, art: this.art, logo: this.logo, painting: () => this.finalArt ?? null }); c.title = title; c.dedication = dedication; return c; }
  private finalArt: HTMLCanvasElement | null = null;
  async start(session: Session, mime: string, opts: { theme: string; dedication?: string }) {
    if (this.active) return; this.session = session; this.finalArt = null; const s = settings.show, title = session.meta.name, [w, h] = dims(s); this.comp = this.makeComp(title, opts.dedication ? `For ${opts.dedication}` : ''); this.stage.minBack = { w, h }; this.stage.resize(); this.stage.studio.crtSource = this.comp.canvas; this.cancel = false; const id = ++this.sid; this.set('countdown'); await audio.start(); await document.fonts?.ready;
    this.comp.setPhase('black'); for (let i = 5; i > 0; i--) { this.bus.emit('count', i); audio.beep(i === 1); await new Promise((r) => setTimeout(r, 1000)); if (this.cancel || id !== this.sid) { this.teardown(); return; } } this.bus.emit('count', 0);
    const ep: Episode = { id: uid('e'), show: s.show, host: s.host, title, season: s.season, episode: s.episode, theme: opts.theme, date: Date.now(), duration: 0, mime, size: 0, status: 'recording', paintingId: session.meta.id, favorite: false, w, h, fps: s.fps, mic: mic.state === 'on' && settings.micOn, dedication: opts.dedication, kind: 'episode', heartbeat: Date.now() };
    try { await this.rec.start(this.comp.canvas, ep, s, mime); } catch (e) { this.bus.emit('error', 'Recording could not start: ' + (e as Error).message); this.teardown(); return; }
    session.meta.episode = ep.id; session.world.mark('rec-start', ep.id); this.t = 0; this.director.auto = s.autoDirector; this.director.opts.host = true; this.director.reset(TITLE_SEC); this.comp.setPhase('titles'); audio.theme('open'); this.stage.studio.setOnAir(true); audio.relay(); this.set('live');
  }
  /** Rehearse without recording: the same compositor, drawn on demand. */
  notify(a: Activity) { if (this.state === 'live') this.director.notify(a, this.t); }
  shot(s: Shot) { if (this.state === 'live') this.director.manual(s, this.t); }
  tick(dt: number) {
    const c = this.comp; if (!c || (this.state !== 'live' && this.state !== 'finale')) return; this.acc += dt; const step = 1 / settings.show.fps; if (this.acc < step * 0.9) return; const d = Math.min(this.acc, 0.25); this.acc = 0; this.t += d; if (mic.level() > 0.45) this.director.notify({ kind: 'talk' }, this.t); if (c.phase === 'show') this.director.tick(this.t); if (this.state === 'finale') this.stage.studio.masterT += d; c.frame(d, this.director.shot);
  }
  pause() { if (this.state !== 'live') return; this.rec.pause(); this.session?.world.mark('rec-pause', this.rec.ep?.id); this.stage.studio.setOnAir(false); this.set('paused'); }
  resume() { if (this.state !== 'paused') return; this.rec.resume(); this.session?.world.mark('rec-resume', this.rec.ep?.id); this.stage.studio.setOnAir(true); this.set('live'); }
  abortCountdown() { this.cancel = true; }
  /** Finish the show: masterpiece reveal, credits, save. quick skips the ending when something went wrong. */
  async end(quick = false): Promise<Episode | null> {
    if (this.state === 'paused') this.resume(); if (this.state !== 'live' || !this.session || !this.comp) return null; const s = this.session; s.world.strokeEnd(); s.world.mark('rec-stop', this.rec.ep?.id); this.finalArt = s.thumbCanvas(1280);
    if (!quick) { this.set('finale'); const st = this.stage.studio; st.brushOn = false; this.stage.lifted = 1; st.setFramed(true); st.masterT = 0; this.director.notify({ kind: 'finish' }, this.t); this.comp.setPhase('finale'); audio.theme('close'); await new Promise((r) => setTimeout(r, FINALE_SEC * 1000)); this.comp.setPhase('credits'); await new Promise((r) => setTimeout(r, CREDIT_SEC * 1000 + 200)); }
    this.set('saving'); this.stage.studio.setOnAir(false); const ep = await this.rec.stop(); ep.thumb = await toBlob(s.thumbCanvas(640)).catch(() => undefined); await db.put('episodes', ep).catch(() => {}); this.teardown(); this.bus.emit('done', ep); return ep;
  }
  private teardown() { this.stage.minBack = null; this.stage.resize(); this.stage.studio.setOnAir(false); this.stage.studio.crtSource = undefined; this.stage.studio.setFramed(false); cam.stop(); this.comp = undefined; this.set('off'); }
}
export { TITLE_SEC };
