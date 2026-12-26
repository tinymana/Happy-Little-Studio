import { describe, expect, it } from 'vitest';
import { mixOf, mixToRgb, pigment } from '../../src/paint/pigments';
import { checkpointUsable, type Op } from '../../src/paint/ops';
import { buildTimeline, mediaTime } from '../../src/replay/timeline';
import { Director } from '../../src/recording/director';
import { airWeek, engagement, LEVELS, migrate, negotiate, newCareer, offers, type EpisodeFacts } from '../../src/career/career';
import { dailyFor } from '../../src/career/daily';
import { LESSONS } from '../../src/lessons/lessons';
import { TOOLS, defaultSettings } from '../../src/paint/tools';
import { rng } from '../../src/core/util';
import { ENVS, SLOTS } from '../../src/studio/catalog';

describe('pigments', () => {
  it('blue and yellow make green, not grey', () => { const [r, g, b] = mixToRgb(mixOf({ phthaloB: 1, cadYellow: 3 })); expect(g).toBeGreaterThan(r * 1.4); expect(g).toBeGreaterThan(b * 1.4); });
  it('white lightens blue but keeps it blue', () => { const a = mixToRgb(pigment('phthaloB').mix), c = mixToRgb(mixOf({ white: 9, phthaloB: 0.5 })); expect(c[2]).toBeGreaterThan(a[2] + 80); expect(c[2]).toBeGreaterThan(c[0] + 25); });
  it('has every pigment and medium in the brief', () => { for (const id of ['white', 'black', 'prussian', 'phthaloB', 'phthaloG', 'sap', 'alizarin', 'red', 'cadYellow', 'ochre', 'indian', 'sienna', 'vandyke', 'umber', 'liquidWhite', 'liquidBlack', 'liquidClear', 'thinner']) expect(pigment(id).id).toBe(id); });
});
const stroke = (t: number, len = 100): Op => ({ k: 'stroke', t, surf: 0, tool: 'two', set: defaultSettings('two'), seed: 0.5, pts: [0, 1, 1, 0.5, 9, len, 50, 50, 0.5, 9] });
describe('replay', () => {
  it('rejects a checkpoint that a later undo reaches behind', () => { const ops: Op[] = [stroke(0), stroke(200), { k: 'undo', t: 400 }, { k: 'undo', t: 500 }]; expect(checkpointUsable(ops, 1)).toBe(false); expect(checkpointUsable(ops.slice(0, 3), 1)).toBe(true); expect(checkpointUsable(ops, 4)).toBe(true); });
  it('redo behind a checkpoint is caught too', () => { const ops: Op[] = [stroke(0), { k: 'undo', t: 200 }, { k: 'redo', t: 300 }]; expect(checkpointUsable(ops, 2)).toBe(false); });
  it('keeps real timing, or squeezes pauses', () => { const ops = [stroke(0), stroke(60_000)]; expect(buildTimeline(ops, false).items[1].start).toBe(60_000); expect(buildTimeline(ops, true).items[1].start).toBe(800); });
  it('lines narration up across a recording pause', () => { const m = (what: any, t: number): Op => ({ k: 'mark', what, t, ref: 'e' }); const ops = [m('rec-start', 1000), m('rec-pause', 5000), m('rec-resume', 9000)]; expect(mediaTime(ops, 'e', 3000)).toBe(2); expect(mediaTime(ops, 'e', 7000)).toBe(4); expect(mediaTime(ops, 'e', 10_000)).toBe(5); expect(mediaTime(ops, 'other', 3000)).toBeNull(); });
});
describe('director', () => {
  const run = (d: Director, from: number, to: number, f: (t: number) => void) => { for (let t = from; t < to; t += 0.1) { f(t); d.tick(t); } };
  it('cuts to the palette when mixing and back when painting', () => { const d = new Director(); d.reset(0); run(d, 0, 9, (t) => { if (t > 7.5) d.notify({ kind: 'palette' }, t); }); expect(d.shot).toBe(3); run(d, 9, 15, (t) => d.notify({ kind: 'stroke', tool: 'two', size: 1 }, t)); expect(d.shot).toBe(1); });
  it('never cuts faster than the minimum shot length', () => { const d = new Director(); d.reset(0); const cuts: number[] = []; let now = 0; d.onCut = () => cuts.push(now); const r = rng(4); run(d, 0, 300, (t) => { now = t; if (r() < 0.3) d.notify([{ kind: 'palette' }, { kind: 'clean' }, { kind: 'stroke', tool: 'liner', size: 1 }, { kind: 'stroke', tool: 'two', size: 1 }, { kind: 'talk' }][Math.floor(r() * 5)] as any, t); }); for (let i = 1; i < cuts.length; i++) expect(cuts[i] - cuts[i - 1]).toBeGreaterThan(2); expect(cuts.length).toBeLessThan(75); });
  it('goes to the detail camera for liner work and signing', () => { const d = new Director(); d.reset(0); run(d, 0, 12, (t) => d.notify({ kind: 'stroke', tool: 'liner', size: 1 }, t)); expect(d.shot).toBe(2); });
  it('finishing locks the masterpiece shot', () => { const d = new Director(); d.reset(0); d.notify({ kind: 'finish' }, 1); expect(d.shot).toBe(6); d.notify({ kind: 'palette' }, 2); d.tick(60); expect(d.shot).toBe(6); });
  it('a manual choice is respected', () => { const d = new Director(); d.reset(0); d.manual(4, 1); run(d, 1, 18, (t) => d.notify({ kind: 'stroke', tool: 'two', size: 1 }, t)); expect(d.shot).toBe(4); });
});
const facts = (o: Partial<EpisodeFacts> = {}): EpisodeFacts => ({ title: 'T', finished: true, signed: true, strokes: 120, minutes: 9, tools: 4, themeColorsUsed: 3, themeColorsTotal: 5, themeTag: 'mountain', recorded: true, narrated: true, ...o });
describe('career', () => {
  it('starts exactly as designed', () => { const c = newCareer('Ian', 'Show', 1); expect(c.money).toBe(500); expect(c.regular).toBe(25); expect(c.level).toBe(1); expect(LEVELS).toHaveLength(7); });
  it('never punishes a tiny, unfinished painting', () => { const c = newCareer('Ian', 'Show', 2), before = c.regular; for (let i = 0; i < 12; i++) { const r = airWeek(c, facts({ finished: false, signed: false, strokes: 2, minutes: 0.2, tools: 1, themeTag: undefined, recorded: false, narrated: false })); expect(r.engagement).toBeGreaterThanOrEqual(35); expect(r.gained).toBeGreaterThan(0); expect(c.money).toBeGreaterThanOrEqual(0); } expect(c.regular).toBeGreaterThan(before); });
  it('is explainable: parts add up to the total', () => { const c = newCareer('Ian', 'Show', 3), e = engagement(c, facts()); expect(e.parts.reduce((s, p) => s + p.got, 0)).toBe(e.total); for (const p of e.parts) expect(p.got).toBeLessThanOrEqual(p.of); });
  it('a steady player can become a legend', () => { const c = newCareer('Ian', 'Show', 4); let w = 0; while (c.level < 7 && w < 400) { while (c.offers.length && c.contracts.length < 1 + Math.floor(c.level / 3)) { const o = c.offers[0]; c.contracts.push(o); c.offers.shift(); } airWeek(c, facts()); w++; } expect(c.level).toBe(7); expect(w).toBeGreaterThan(30); });
  it('taking weeks off is survivable', () => { const c = newCareer('Ian', 'Show', 5); for (let i = 0; i < 50; i++) airWeek(c, null); expect(c.money).toBeGreaterThanOrEqual(0); expect(c.regular).toBeGreaterThanOrEqual(25); });
  it('fulfilled requests are remembered in a later letter', () => { const c = newCareer('Ian', 'Show', 6); let seen = false; for (let i = 0; i < 40 && !seen; i++) { const l = c.inbox.find((x) => x.kind === 'request' && !x.done); airWeek(c, facts({ letterId: l?.id })); seen = c.inbox.some((x) => x.kind === 'callback'); } expect(seen).toBe(true); });
  it('negotiation is one try and a no keeps the offer', () => { const c = newCareer('Ian', 'Show', 7); c.contracts = []; offers(c, rng(1)); const o = c.offers[0], pay = o.pay; expect(negotiate(c, o.id, 0.35, 0.999)).toBe(false); expect(o.pay).toBe(pay); expect(negotiate(c, o.id, 0.1, 0)).toBe(false); expect(c.offers).toContain(o); });
  it('survives a save and reload', () => { const c = newCareer('Ian', 'Show', 8); airWeek(c, facts()); const b = migrate(JSON.parse(JSON.stringify(c)))!; expect(b).toEqual(c); airWeek(b, facts()); airWeek(c, facts()); expect(b.regular).toBe(c.regular); });
});
describe('content', () => {
  it('daily canvas is the same for everyone on a date and changes daily', () => { expect(dailyFor('2026-12-26')).toEqual(dailyFor('2026-12-26')); expect(new Set(Array.from({ length: 28 }, (_, i) => dailyFor('2026-02-' + i).title)).size).toBeGreaterThan(20); });
  it('has at least 30 complete lessons', () => { expect(LESSONS.length).toBeGreaterThanOrEqual(30); expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length); for (const l of LESSONS) { expect(l.steps.length).toBeGreaterThanOrEqual(5); for (const s of l.steps) { expect(TOOLS[s.tool]).toBeTruthy(); for (const k of Object.keys(s.mix.r)) expect(pigment(k).id).toBe(k); expect(s.how.length).toBeGreaterThan(30); } } });
  it('has nine studios and choices for every slot', () => { expect(ENVS).toHaveLength(9); expect(Object.keys(SLOTS)).toHaveLength(14); for (const s of Object.values(SLOTS)) expect(s.items.length).toBeGreaterThanOrEqual(3); });
});
