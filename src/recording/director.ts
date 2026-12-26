/** The automatic television director: decides which camera is live. No rendering here, so it is easy to test. */
import type { ToolId } from '../paint/tools';
export type Shot = 1 | 2 | 3 | 4 | 5 | 6;
export const SHOT_NAMES: Record<Shot, string> = { 1: 'Main canvas', 2: 'Detail', 3: 'Palette', 4: 'Studio', 5: 'Host', 6: 'Masterpiece' };
export type Activity = { kind: 'stroke'; tool: ToolId; size: number } | { kind: 'palette' } | { kind: 'clean' } | { kind: 'sign' } | { kind: 'talk' } | { kind: 'finish' } | { kind: 'idle' };
const MIN: Record<Shot, number> = { 1: 7, 2: 7, 3: 4, 4: 5, 5: 6, 6: 6 };
const MAX: Record<Shot, number> = { 1: 48, 2: 26, 3: 14, 4: 7, 5: 10, 6: 999 };
export class Director {
  shot: Shot = 1; since = 0; auto = true; private want: { s: Shot; at: number; w: number } | null = null; private lastWide = 0; private lastHost = 0; private fine = 0; private broad = 0; cuts = 0; private lastStroke = -99; private hold = 0; locked = false; onCut?: (s: Shot, why: string) => void; now = 0;
  constructor(public opts: { host: boolean; } = { host: true }) {}
  reset(now: number) { this.now = now; this.shot = 1; this.since = now; this.want = null; this.lastWide = now; this.lastHost = now; this.fine = this.broad = 0; this.locked = false; this.cuts = 0; }
  /** Player pressed a camera key: honour it at once and leave it alone for a while. */
  manual(s: Shot, now: number) { this.now = now; this.cut(s, 'manual'); this.hold = now + 20; }
  private cut(s: Shot, why: string) { if (s === this.shot) return; this.shot = s; this.since = this.now; this.want = null; this.cuts++; if (s === 4) this.lastWide = this.now; if (s === 5) this.lastHost = this.now; this.onCut?.(s, why); }
  private ask(s: Shot, weight: number) { if (!this.want || weight >= this.want.w) this.want = { s, at: this.now, w: weight }; }
  notify(a: Activity, now: number) {
    this.now = now; if (this.locked) return;
    switch (a.kind) {
      case 'finish': this.locked = true; this.cut(6, 'finish'); return;
      case 'sign': if (this.auto) { this.want = { s: 2, at: now, w: 5 }; } break;
      case 'palette': this.ask(3, 3); break;
      case 'clean': if (now - this.lastWide > 25) this.ask(4, 2); break;
      case 'stroke': { this.lastStroke = now; const fine = a.tool === 'liner' || a.tool === 'filbert' || (a.tool === 'knife' && a.size < 0.7) || (a.tool === 'fan' && a.size < 0.6); if (fine) { this.fine += 1; this.broad = Math.max(0, this.broad - 1); } else { this.broad += 1; this.fine = Math.max(0, this.fine - 1); }
        if (this.shot === 3 || this.shot === 4 || this.shot === 5) this.ask(this.fine > 3 ? 2 : 1, 4); else if (this.fine >= 5 && this.shot !== 2) this.ask(2, 1); else if (this.broad >= 3 && this.shot === 2) this.ask(1, 1); break; }
      case 'talk': if (this.opts.host && now - this.lastStroke > 5 && now - this.lastHost > 40) this.ask(5, 2); break;
      case 'idle': break;
    }
  }
  tick(now: number) {
    this.now = now; if (this.locked || !this.auto || now < this.hold) return; const held = now - this.since;
    if (this.want && now - this.want.at > 12) this.want = null; if (this.want && this.want.s === this.shot) this.want = null;
    if (this.want && held >= MIN[this.shot] * (this.want.w >= 4 ? 0.6 : 1)) { this.cut(this.want.s, 'activity'); return; }
    if (held > MAX[this.shot]) { if (this.shot === 1) { if (now - this.lastWide > 90) this.cut(4, 'variety'); else if (now - this.lastStroke < 6) this.cut(2, 'variety'); else if (this.opts.host && now - this.lastHost > 70) this.cut(5, 'variety'); } else this.cut(1, 'return'); }
  }
}
