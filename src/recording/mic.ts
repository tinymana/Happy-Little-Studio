/** Microphone and webcam. Nothing here runs until the player asks, and nothing leaves the device. */
import { audio } from '../audio/audio';
import { settings, saveSettings } from '../core/settings';
export type MediaState = 'off' | 'asking' | 'on' | 'denied' | 'missing' | 'unsupported';
class Mic {
  stream?: MediaStream; state: MediaState = 'off'; private src?: MediaStreamAudioSourceNode; private an?: AnalyserNode; private buf = new Float32Array(1024); error = ''; peak = 0;
  get supported() { return !!navigator.mediaDevices?.getUserMedia; }
  async start(): Promise<boolean> {
    if (!this.supported) { this.state = 'unsupported'; this.error = 'This browser cannot reach a microphone here. Recording will be silent.'; return false; }
    this.stop(); this.state = 'asking'; await audio.start();
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: { deviceId: settings.micDevice ? { ideal: settings.micDevice } : undefined, noiseSuppression: settings.noise, echoCancellation: settings.echo, autoGainControl: false } });
      const c = audio.ctx!; this.src = c.createMediaStreamSource(this.stream); this.an = c.createAnalyser(); this.an.fftSize = 1024; this.src.connect(audio.micIn); audio.micIn.connect(this.an);
      const tr = this.stream.getAudioTracks()[0]; tr.onended = () => { this.state = 'missing'; this.error = 'The microphone was unplugged. The picture is still recording.'; }; this.state = 'on'; this.error = ''; return true;
    } catch (e) { const n = (e as DOMException).name; this.state = n === 'NotFoundError' || n === 'OverconstrainedError' ? 'missing' : 'denied'; this.error = this.state === 'missing' ? 'No microphone was found. You can still record a silent episode.' : 'Microphone permission is off. You can still record a silent episode, or allow the microphone in your browser settings.'; return false; }
  }
  stop() { this.stream?.getTracks().forEach((t) => t.stop()); this.src?.disconnect(); if (this.an) try { audio.micIn.disconnect(this.an); } catch { /* already gone */ } this.stream = undefined; this.src = undefined; this.an = undefined; if (this.state === 'on') this.state = 'off'; }
  /** 0..1, roughly loudness */
  level(): number { if (!this.an || this.state !== 'on') return 0; this.an.getFloatTimeDomainData(this.buf); let s = 0; for (const v of this.buf) s += v * v; const db = 20 * Math.log10(Math.sqrt(s / this.buf.length) + 1e-6), l = Math.min(1, Math.max(0, (db + 55) / 50)); this.peak = Math.max(l, this.peak * 0.97); return l; }
  setMuted(m: boolean) { settings.micOn = !m; saveSettings(); }
  async devices(kind: 'audioinput' | 'videoinput') { try { return (await navigator.mediaDevices.enumerateDevices()).filter((d) => d.kind === kind); } catch { return []; } }
}
export const mic = new Mic();
class Cam {
  stream?: MediaStream; video?: HTMLVideoElement; error = '';
  async start(): Promise<boolean> { try { this.stop(); this.stream = await navigator.mediaDevices.getUserMedia({ video: { deviceId: settings.camDevice ? { ideal: settings.camDevice } : undefined, width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } }); const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.srcObject = this.stream; await v.play(); this.video = v; this.error = ''; return true; } catch { this.error = 'The camera is not available. Your avatar will host instead.'; return false; } }
  stop() { this.stream?.getTracks().forEach((t) => t.stop()); this.stream = undefined; this.video = undefined; }
  get on() { return !!this.video && this.video.readyState >= 2; }
}
export const cam = new Cam();
