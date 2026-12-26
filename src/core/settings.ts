import { db } from './store';
import { Emitter } from './util';
export type BusName = 'mic' | 'painting' | 'environment' | 'music' | 'ui' | 'broadcast';
export type Action = 'undo' | 'redo' | 'brushes' | 'knife' | 'palette' | 'clean' | 'record' | 'fit' | 'hide' | 'dry' | 'sizeUp' | 'sizeDown' | 'pause';
export interface ShowConfig {
  show: string; host: string; season: number; episode: number; intro: 'brush' | 'sunrise' | 'tape' | 'card'; graphics: 'wood' | 'forest' | 'sunset' | 'minimal'; credits: string; filter: 'none' | 'broadcast' | 'kodak' | 'vhs' | 'mono';
  quality: '720p' | '1080p'; fps: 24 | 30; aspect: '16:9' | '4:3' | '9:16' | '1:1'; bitrate: 'small' | 'good' | 'best'; lowerThirds: boolean; bug: boolean; autoDirector: boolean; webcam: 'off' | 'host' | 'pip'; narrationTrack: boolean;
}
export interface AvatarConfig { skin: string; hair: 'curly' | 'short' | 'long' | 'bun' | 'bald' | 'cap'; hairColor: string; beard: 'none' | 'short' | 'full' | 'moustache'; shirt: string; glasses: boolean; }
export interface Settings {
  vol: Record<BusName, number>; micDevice: string; camDevice: string; noise: boolean; echo: boolean; micOn: boolean; asmr: boolean; quality: 'auto' | 'light' | 'standard' | 'high'; easyColors: boolean; pencilAngle: boolean; palmReject: boolean; mousePressure: boolean; penOnly: boolean;
  keys: Record<Action, string>; show: ShowConfig; avatar: AvatarConfig; reducedMotion: boolean; bigText: boolean; leftHanded: boolean; cursor: 'brush' | 'outline'; customMixes: { name: string; mix: { k: [number, number, number]; s: number; fluid: number }; hex: string }[]; studio: StudioChoice; tutorialDone: boolean; audience: boolean; camerasMotion: boolean;
}
export type Slot = 'easel' | 'floor' | 'wall' | 'window' | 'furniture' | 'lighting' | 'camera' | 'microphone' | 'plants' | 'clock' | 'rug' | 'decor' | 'art' | 'sign';
export interface StudioChoice { env: string; slots: Partial<Record<Slot, string>>; time: 'auto' | 'morning' | 'day' | 'sunset' | 'night'; weather: 'auto' | 'clear' | 'rain' | 'snow' | 'storm' | 'fog'; }
export const DEFAULT_KEYS: Record<Action, string> = { undo: 'ctrl+z', redo: 'ctrl+shift+z', brushes: 'b', knife: 'k', palette: 'p', clean: 'c', record: 'r', fit: 'f', hide: 'h', dry: 'd', sizeUp: ']', sizeDown: '[', pause: 'escape' };
export const DEFAULTS: Settings = {
  vol: { mic: 1, painting: 0.7, environment: 0.45, music: 0.3, ui: 0.5, broadcast: 1 }, micDevice: '', camDevice: '', noise: true, echo: true, micOn: true, asmr: false, quality: 'auto', easyColors: false, pencilAngle: false, palmReject: true, mousePressure: true, penOnly: false, keys: { ...DEFAULT_KEYS },
  show: { show: 'Happy Little Studio', host: '', season: 1, episode: 1, intro: 'brush', graphics: 'wood', credits: 'Painted and presented by {host}\nFilmed at Happy Little Studio\nThank you for painting with us', filter: 'broadcast', quality: '720p', fps: 30, aspect: '16:9', bitrate: 'good', lowerThirds: true, bug: true, autoDirector: true, webcam: 'off', narrationTrack: true },
  avatar: { skin: '#c98d64', hair: 'short', hairColor: '#3a2418', beard: 'none', shirt: '#2f6f73', glasses: false }, reducedMotion: false, bigText: false, leftHanded: false, cursor: 'brush', customMixes: [], studio: { env: 'classic', slots: {}, time: 'auto', weather: 'auto' }, tutorialDone: false, audience: false, camerasMotion: true,
};
export const settings: Settings = structuredClone(DEFAULTS);
export const settingsBus = new Emitter<{ change: Settings }>();
function merge(a: any, b: any) { for (const k in b) if (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k] && typeof a[k] === 'object') merge(a[k], b[k]); else if (b[k] !== undefined) a[k] = b[k]; }
export async function loadSettings() { try { const s = await db.get<Settings>('kv', 'settings'); if (s) merge(settings, s); } catch { /* private mode: run on defaults */ } if (matchMedia('(prefers-reduced-motion: reduce)').matches) settings.reducedMotion = true; }
let to = 0;
export function saveSettings() { settingsBus.emit('change', settings); clearTimeout(to); to = window.setTimeout(() => db.put('kv', JSON.parse(JSON.stringify(settings)), 'settings').catch(() => {}), 250); }
