/** Records the broadcast canvas and mixed audio, writing chunks to disk as they arrive. */
import { db, storageInfo } from '../core/store';
import { audio } from '../audio/audio';
import { mic } from './mic';
import { makeSeekable } from './webm';
import type { ShowConfig } from '../core/settings';
export interface Episode { id: string; show: string; host: string; title: string; season: number; episode: number; theme: string; date: number; duration: number; mime: string; size: number; status: 'recording' | 'done' | 'recovered'; paintingId?: string; thumb?: Blob; favorite: boolean; w: number; h: number; fps: number; mic: boolean; narration?: string; dedication?: string; kind: 'episode' | 'timelapse'; seekable?: boolean; heartbeat: number; viewers?: number; }
const VIDEO = ['video/mp4;codecs=avc1.42E01F,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
const AUDIO = ['audio/mp4;codecs=mp4a.40.2', 'audio/webm;codecs=opus', 'audio/webm', 'audio/mp4'];
const ok = (m: string) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m);
export const recordingSupported = () => typeof MediaRecorder !== 'undefined' && 'captureStream' in HTMLCanvasElement.prototype && VIDEO.some(ok);
export function videoFormats(): { mime: string; label: string }[] { const o: { mime: string; label: string }[] = []; const mp4 = VIDEO.find((m) => m.startsWith('video/mp4;codecs=avc1') && ok(m)), webm = VIDEO.find((m) => m.startsWith('video/webm') && ok(m)); if (mp4) o.push({ mime: mp4, label: 'MP4' }); if (webm) o.push({ mime: webm, label: 'WebM' }); if (!o.length && ok('video/mp4')) o.push({ mime: 'video/mp4', label: 'MP4' }); return o; }
export const extOf = (mime: string) => (mime.includes('mp4') ? (mime.startsWith('audio') ? 'm4a' : 'mp4') : 'webm');
export const bitrateOf = (s: Pick<ShowConfig, 'quality' | 'bitrate'>) => Math.round((s.quality === '1080p' ? 9e6 : 5e6) * { small: 0.5, good: 1, best: 1.7 }[s.bitrate]);
export const dims = (s: Pick<ShowConfig, 'quality' | 'aspect'>): [number, number] => { const p = s.quality === '1080p' ? 1080 : 720; return s.aspect === '16:9' ? [(p / 9) * 16, p] : s.aspect === '4:3' ? [(p / 3) * 4, p] : s.aspect === '1:1' ? [p, p] : [p, (p / 9) * 16]; };
export type RecState = 'idle' | 'recording' | 'paused' | 'saving';

export class EpisodeRecorder {
  state: RecState = 'idle'; ep?: Episode; private rec?: MediaRecorder; private nar?: MediaRecorder; private seq = 0; private nseq = 0; private t0 = 0; private acc = 0; private writes: Promise<unknown>[] = []; private failed = ''; onError?: (m: string) => void; bytes = 0;
  get elapsed() { return this.acc + (this.state === 'recording' ? performance.now() - this.t0 : 0); }
  async start(canvas: HTMLCanvasElement, ep: Episode, cfg: ShowConfig, mime: string, withAudio = true) {
    if (this.state !== 'idle') throw new Error('Already recording'); const stream = (canvas as HTMLCanvasElement & { captureStream(f: number): MediaStream }).captureStream(cfg.fps);
    if (withAudio) { await audio.start(); audio.dest?.stream.getAudioTracks().forEach((t) => stream.addTrack(t)); }
    this.ep = ep; ep.mime = mime.split(';')[0]; this.seq = this.nseq = 0; this.acc = 0; this.failed = ''; this.bytes = 0; this.writes = []; await db.put('episodes', ep);
    const r = (this.rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: bitrateOf(cfg), audioBitsPerSecond: 160_000 })); r.ondataavailable = (e) => { if (e.data.size) this.store('video', this.seq++, e.data); }; r.onerror = () => this.fail('The recorder stopped unexpectedly. Everything up to that moment is saved.');
    const am = AUDIO.find(ok); if (cfg.narrationTrack && withAudio && mic.stream && am) { this.nar = new MediaRecorder(mic.stream, { mimeType: am }); ep.narration = am.split(';')[0]; this.nar.ondataavailable = (e) => { if (e.data.size) this.store('narration', this.nseq++, e.data); }; this.nar.start(4000); } else this.nar = undefined;
    r.start(2000); this.t0 = performance.now(); this.state = 'recording';
  }
  private store(track: string, seq: number, data: Blob) { this.bytes += data.size; const ep = this.ep!; ep.size = this.bytes; ep.duration = this.elapsed / 1000; ep.heartbeat = Date.now(); const p = db.put('chunks', { ep: ep.id, track, seq, data }).then(() => { if (seq % 5 === 0) return db.put('episodes', ep); }).catch(() => this.fail('Your device ran out of storage space. The episode is saved up to this point.')); this.writes.push(p); if (this.writes.length > 40) this.writes.splice(0, 20); }
  private fail(m: string) { if (this.failed) return; this.failed = m; this.onError?.(m); }
  pause() { if (this.state !== 'recording') return; this.acc = this.elapsed; this.state = 'paused'; this.rec?.pause(); if (this.nar?.state === 'recording') this.nar.pause(); }
  resume() { if (this.state !== 'paused') return; this.rec?.resume(); if (this.nar?.state === 'paused') this.nar.resume(); this.t0 = performance.now(); this.state = 'recording'; }
  async stop(): Promise<Episode> {
    const ep = this.ep!; ep.duration = this.elapsed / 1000; this.acc = this.elapsed; this.state = 'saving'; const end = (r?: MediaRecorder) => new Promise<void>((res) => { if (!r || r.state === 'inactive') return res(); r.onstop = () => res(); r.stop(); });
    await Promise.all([end(this.rec), end(this.nar)]); await Promise.all(this.writes); await finalize(ep); this.rec = this.nar = undefined; this.state = 'idle'; return ep;
  }
}
/** Turn chunks into one seekable file. Used after a normal stop and after a crash. */
export async function finalize(ep: Episode, recovered = false) {
  const parts = await db.chunks(ep.id, 'video'); if (!parts.length) { await db.del('episodes', ep.id); return; }
  let blob = new Blob(parts, { type: ep.mime }); if (ep.mime.includes('webm')) try { blob = await makeSeekable(blob); ep.seekable = true; } catch { /* the raw file still plays */ }
  try { await db.put('chunks', { ep: ep.id, track: 'final', seq: 0, data: blob }); await db.del('chunks', IDBKeyRange.bound([ep.id, 'video', -1], [ep.id, 'video', 1e12])); } catch { /* not enough room for a second copy: keep the pieces */ }
  ep.size = blob.size; ep.status = recovered ? 'recovered' : 'done'; await db.put('episodes', ep);
}
export async function episodeBlob(ep: Episode): Promise<Blob | null> { const f = await db.chunks(ep.id, 'final'); if (f.length) return new Blob(f, { type: ep.mime }); const p = await db.chunks(ep.id, 'video'); if (!p.length) return null; const b = new Blob(p, { type: ep.mime }); return ep.mime.includes('webm') ? makeSeekable(b).catch(() => b) : b; }
export async function narrationBlob(ep: Episode): Promise<Blob | null> { if (!ep.narration) return null; const p = await db.chunks(ep.id, 'narration'); if (!p.length) return null; const b = new Blob(p, { type: ep.narration }); return ep.narration.includes('webm') ? makeSeekable(b).catch(() => b) : b; }
export async function deleteEpisode(id: string) { await db.delChunks(id); await db.del('episodes', id); }
/** Episodes left half-finished by a refresh, crash or flat battery. */
export async function recoverInterrupted(): Promise<Episode[]> { const all = await db.all<Episode>('episodes'), out: Episode[] = []; for (const e of all) if (e.status === 'recording' && Date.now() - e.heartbeat > 12_000) { await finalize(e, true); if (e.size) out.push(e); } return out; }
export async function estimate(cfg: ShowConfig) { const s = await storageInfo(), rate = (bitrateOf(cfg) + 160_000) / 8; return { ...s, perMinute: rate * 60, minutes: s.quota ? s.free / (rate * 60) : Infinity }; }
