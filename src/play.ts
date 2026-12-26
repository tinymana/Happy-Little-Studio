/** Game entry point: boots storage, graphics and the title screen, and routes between rooms. */
import './ui/styles.css';
import { app } from './app/ctx';
import { Stage } from './app/stage';
import { Session, type PaintingMeta } from './app/session';
import { Broadcast } from './app/broadcast';
import { loadSettings, saveSettings, settings } from './core/settings';
import { audio } from './audio/audio';
import { h, btn, sheet, toast, closeAll, field, seg, fld, blobUrl } from './ui/dom';
import { paintUI } from './ui/paint';
import { newPainting, studioPanel, titleScreen } from './ui/menus';
import { applyLook } from './ui/settings';
import { replayRoom, tv, paintings } from './ui/library';
import { careerEntry, desk, report } from './ui/career';
import { walkGallery } from './gallery/walk';
import { FORMATS } from './paint/world';
import { ambienceFor } from './studio/catalog';
import { airWeek, migrate, type EpisodeFacts } from './career/career';
import { recoverInterrupted } from './recording/recorder';
import { LESSONS, lessonById, lessonColors } from './lessons/lessons';
import { pigment } from './paint/pigments';
import { db } from './core/store';
import type { Op } from './paint/ops';
import { mic } from './recording/mic';

const asset = (p: string) => new URL('../assets/' + p, document.baseURI).href;
const img = (src: string) => new Promise<HTMLImageElement>((r) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => r(i); i.onerror = () => r(i); i.src = src; });
const ui = document.getElementById('ui')!, stageEl = document.getElementById('stage')!; let titleEl: HTMLElement | null = null, painting = false, signing = false, recorded = false, dispOp: (() => void) | null = null;

const leaveTitle = () => { titleEl?.remove(); titleEl = null; };
const leavePaint = () => { if (!painting) return; painting = false; paintUI.unmount(); dispOp?.(); dispOp = null; app.session.world?.pauseClock(); };
async function begin() { leaveTitle(); app.stage.attach(app.session); painting = true; signing = false; recorded = false; paintUI.mount(); app.session.world.resumeClock(); app.ambience(); dispOp = app.session.bus.on('op', (o: Op) => { if (signing && o.k === 'stroke' && o.surf === 0) { if (!app.session.meta.signed) { app.session.meta.signed = true; app.session.world.mark('sign'); app.live.notify({ kind: 'sign' }); } } }); }

Object.assign(app, {
  career: null, plan: {},
  title() { leavePaint(); closeAll(); app.stage.setMode('idle'); app.plan = {}; app.planned = undefined; mic.stop(); void (async () => { const id = await db.get<string>('kv', 'last').catch(() => undefined); const p = id ? await db.get<PaintingMeta>('paintings', id) : undefined; leaveTitle(); titleEl = titleScreen(p?.status === 'wip' ? p : null); ui.prepend(titleEl); app.ambience(); })(); },
  setupPainting: newPainting,
  careerDesk() { desk(() => app.title()); },
  async start(o) {
    leavePaint(); app.stage.setMode('idle'); app.stage.world = undefined; const f = FORMATS.find((x) => x.id === o.format) ?? FORMATS[0], l = o.lesson ? lessonById(o.lesson) : undefined; app.plan = { letter: o.letter, dedicate: o.dedicate, suggest: o.suggest ?? (l ? lessonColors(l) : undefined), tag: o.tag }; app.session.onPaintUse = undefined;
    if (o.mode === 'career' && app.career) { const c = app.career; if (c.canvases > 0) c.canvases--; else toast('No canvases left, so the station lent you one.'); app.session.onPaintUse = (n) => { c.paint = Math.max(0, c.paint - n * 0.4); return true; }; void app.saveCareer(); }
    app.session.create({ format: f, ground: o.ground ?? 'white', coat: o.coat ?? null, name: o.name ?? 'Untitled', mode: o.mode, lesson: o.lesson, theme: o.theme ?? l?.title, tag: o.tag, daily: o.daily }); if (o.mode === 'show' && settings.show.episode === 0) settings.show.episode = 1; await begin(); if (o.mode === 'relax') { audio.setMusic(false); toast('Just the canvas. Tap the eye to bring your tools back.', 4500); } if (o.mode === 'show') toast('Tap Record when you are ready to go on air.', 4000); else if (!settings.tutorialDone && !o.lesson) firstTime();
  },
  async openPainting(id) { leavePaint(); app.stage.setMode('idle'); app.stage.world = undefined; if (!(await app.session.open(id))) { toast('This painting could not be opened. Its data may have been cleared.'); app.title(); return; } const m = app.session.meta; if (m.status === 'done') { m.status = 'wip'; } app.plan = {}; await begin(); },
  async saveCareer() { if (app.career) await db.put('kv', JSON.parse(JSON.stringify(app.career)), 'career').catch(() => toast('Your career could not be saved. Storage may be full.')); },
  async refreshStudio() { const kind = settings.studio.slots.art ?? 'mine'; let pics: (HTMLImageElement | ImageBitmap)[] = []; if (kind !== 'none') { if (kind === 'mine') pics = (await Promise.all((await paintings().catch(() => [])).filter((p) => p.thumb && !p.hidden && p.status === 'done').slice(0, 5).map((p) => img(blobUrl(p.thumb))))); if (pics.length < 5) { const ids = ['mountain-sunrise', 'autumn-reflections', 'midnight-ocean', 'snowy-cabin', 'summer-meadow']; pics.push(...(await Promise.all(ids.slice(0, 5 - pics.length).map((i) => img(asset(`lessons/${i}-6.webp`)))))); } } await app.stage.studio.setChoice(settings.studio, pics.filter((p) => (p as HTMLImageElement).naturalWidth !== 0)); if (app.stage.world) app.stage.studio.setWorld(app.stage.world); },
  ambience() { audio.setAmbience(ambienceFor(settings.studio)); const m = app.session?.meta?.mode; audio.setMusic(!(painting && m === 'relax')); },
  async replay(id) { leavePaint(); leaveTitle(); closeAll(); app.stage.setMode('easel'); await replayRoom(id, () => { app.stage.world = undefined; app.title(); }); },
  playEpisode(e) { tv([e], 0); },
  customize(back) { leaveTitle(); app.stage.world = undefined; const lab = app.session.world ?? null; if (lab) app.stage.show(lab); else { app.session.create({ format: FORMATS[0], ground: 'white', coat: 'liquidWhite', name: 'Studio', mode: 'free' }); app.stage.show(app.session.world); } app.stage.look = { yaw: 0.12, pitch: -0.06 }; app.stage.setMode('custom'); app.ambience(); studioPanel(() => { app.stage.setMode('idle'); back(); }); },
  walk(back) { leaveTitle(); void paintings().then((a) => walkGallery(a.filter((p) => !p.hidden && p.thumb), (p) => void app.openPainting(p.id), () => { app.title(); back(); })); },
  async finishPainting() {
    const s = app.session, m = s.meta; if (app.live.active) { toast('End the show first. The recording desk is under ON AIR.'); return; } s.world.strokeEnd(); s.world.pauseClock(); let name = m.name; const pic = s.thumbCanvas(900); pic.style.cssText = 'width:100%;display:block;margin-bottom:12px'; let done = false;
    const sh = sheet('Is it finished?', [pic, field('Title', name, (v) => (name = v), { maxlength: 60 }), m.signed ? null : h('p', null, 'You have not signed it yet.'), fld('Frame', seg('Frame', [['gold', 'Gold'], ['walnut', 'Walnut'], ['white', 'White'], ['black', 'Black'], ['none', 'None']], m.frame, (v) => (m.frame = v)))], { onClose: () => { if (!done) s.world.resumeClock(); }, actions: [m.signed ? null! : btn('Sign it', () => { sh.close(); signNow(); }), btn('Keep painting', () => sh.close()), btn(m.mode === 'career' ? 'Air the episode' : 'Hang it in my gallery', async () => { done = true; m.name = name.trim() || 'Untitled'; m.status = 'done'; s.dirty = true; sh.close(); toast(m.mode === 'career' ? 'Rolling tape…' : 'Hanging it up…', 1800); await s.save(); audio.chime(); await wrap(); }, 'main')] });
  },
} satisfies Partial<typeof app>);

function signNow() { signing = true; const s = app.session, st = app.stage; paintUI.pick('liner'); s.set.size = 1; s.set.thinner = 0.6; const p = pigment('red'); s.loadColor(p.mix, p.name); const f = st.fitRect(), k = 3.2; st.fit(false); st.zoomAt(k, f.x + f.w, f.y + f.h); app.live.notify({ kind: 'sign' }); toast('Sign your name in the corner. It’s yours.', 4500); }
async function wrap() {
  const s = app.session, m = s.meta, mode = m.mode; await app.refreshStudio(); if (mode === 'career' && app.career) { const c = app.career, l = LESSONS.find((x) => x.id === m.lesson), want = l ? lessonColors(l).map((i) => pigment(i).name) : []; const f: EpisodeFacts = { title: m.name, finished: true, signed: m.signed, strokes: m.strokes, minutes: m.ms / 60000, tools: Object.keys(m.tools).length, themeTag: app.plan.tag ?? m.tag, themeColorsUsed: want.filter((n) => m.colors.includes(n)).length, themeColorsTotal: want.length, letterId: app.plan.letter, dedicated: app.plan.dedicate, recorded: recorded || !!m.episode, narrated: !!m.episode && narrated }; const r = airWeek(c, f); await app.saveCareer(); settings.show.season = c.season; settings.show.episode = c.epInSeason; saveSettings(); leavePaint(); app.stage.setMode('idle'); report(r, m.name, () => app.careerDesk()); return; }
  const pick = sheet('Hung on the wall', [h('p', null, `“${m.name}” is in your gallery. ${m.strokes} strokes, and every one of them saved.`), h('div', { class: 'row' }, btn('Watch it appear', () => { pick.close(); void app.replay(m.id); }), btn('Save as PNG', () => void paintUI.export('png')), btn('Walk the gallery', () => { pick.close(); leavePaint(); app.walk(() => app.title()); }), btn('Main menu', () => { pick.close(); app.title(); }, 'main'))], { cls: 'small' });
}
let narrated = false;
function firstTime() { const s = sheet('Welcome to the easel', [h('p', null, 'Touch your brush to a pile of paint, drag it into the middle, and stir in another color until you like it. Then paint. Everything stays wet, so colors keep blending on the canvas too.'), h('p', null, 'Use two fingers to zoom and move. Two-finger tap undoes. Tap a brush twice for its settings.'), h('p', null, 'A dirty brush makes muddy piles, so tap Clean between colors. Prefer ready-made paint? Tap Quick. There is no wrong way to do this.')], { cls: 'small', onClose: () => { settings.tutorialDone = true; saveSettings(); }, actions: [btn('Let’s paint', () => s.close(), 'main')] }); }

async function boot() {
  document.addEventListener('gesturestart', (e) => e.preventDefault()); await loadSettings(); applyLook(); const loader = document.getElementById('boot'); [app.art, app.logo] = await Promise.all([img(asset('branding/title-art.webp')), img(asset('branding/logo.webp'))]); await Promise.race([Promise.all([document.fonts.load('400 20px Caprasimo'), document.fonts.load('600 20px Cabin'), document.fonts.load('700 20px Cabin')]), new Promise((r) => setTimeout(r, 2500))]);
  const st = (app.stage = new Stage(stageEl.querySelector('canvas')!, stageEl)); if (!st.init()) { loader?.remove(); ui.append(h('div', { class: 'sheet' }, h('div', { class: 'page', style: { width: 'min(460px,100%)' } }, h('div', { class: 'body' }, h('h2', null, 'The easel will not open here'), h('p', { style: { 'margin-top': '12px' } }, st.error), h('p', null, 'Your saved paintings are safe. Opening the game in another browser or on a newer device should work.'), h('a', { href: '../', class: 'btn' }, 'Back to the website'))))); return; }
  app.session = new Session(st.eng); app.live = new Broadcast(st); app.live.art = app.art; app.live.logo = app.logo; app.live.bus.on('done', (e) => { recorded = true; narrated = e.mic; settings.show.episode++; saveSettings(); const s = sheet('That’s a wrap', [h('p', null, `“${e.title}” is saved in your episode archive.`)], { cls: 'small', actions: [btn('Keep painting', () => s.close()), btn('Watch the episode', () => { s.close(); tv([e], 0); }), btn('Finish the painting', () => { s.close(); void app.finishPainting(); }, 'main')] }); });
  st.broadcast = (dt) => { if (app.live.active) app.live.tick(dt); }; await app.refreshStudio(); app.career = migrate(await db.get<Partial<import('./career/career').Career>>('kv', 'career').catch(() => undefined)); loader?.remove(); app.title();
  const flush = () => { if (painting && app.session.dirty && !app.session.world.runner) void app.session.save(); }; document.addEventListener('visibilitychange', () => { if (document.hidden) { app.session.world?.pauseClock(); flush(); } else if (painting && !document.querySelector('.sheet')) app.session.world?.resumeClock(); }); addEventListener('pagehide', flush); addEventListener('beforeunload', (e) => { if (app.live.active) e.preventDefault(); });
  const rec = await recoverInterrupted().catch(() => []); if (rec.length) { const s = sheet('We saved your episode', [h('p', null, `Recording stopped unexpectedly last time. ${rec.map((e) => `“${e.title}”`).join(' and ')} ${rec.length > 1 ? 'are' : 'is'} safe in the episode archive, up to the last couple of seconds.`)], { cls: 'small', actions: [btn('Watch it', () => { s.close(); tv(rec, 0); }), btn('Good', () => s.close(), 'main')] }); }
  setInterval(() => { if (app.stage.error === 'lost' && !document.querySelector('.lost')) ui.append(h('div', { class: 'sheet lost' }, h('div', { class: 'page', style: { width: 'min(420px,100%)' } }, h('div', { class: 'body' }, h('h2', null, 'The graphics chip took a nap'), h('p', { style: { 'margin-top': '10px' } }, 'Your last autosave is safe.'), btn('Reopen the studio', () => location.reload(), 'main'))))); }, 1500);
}
void careerEntry; (window as unknown as { hls: unknown }).hls = { app, audio, settings, db, paintUI, signNow }; void boot().catch((e) => { console.error(e); const l = document.getElementById('boot'); if (l) l.textContent = 'Something went wrong while opening the studio. Reload to try again.'; });
