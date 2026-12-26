/** Everything that can happen to a painting, as data. The replay system runs on these. */
import type { Mix } from './pigments';
import type { ToolId, ToolSettings } from './tools';
export type Op =
  | { k: 'prep'; t: number; ground: [number, number, number]; coat?: { mix: Mix; amount: number; name: string }; name: string }
  | { k: 'stroke'; t: number; surf: 0 | 1; tool: ToolId; set: ToolSettings; seed: number; /** flat [dt,x,y,p,a]* , a = 9 when unknown */ pts: number[] }
  | { k: 'load'; t: number; mix: Mix; amount: number; keep: number; region: [number, number]; seed: number; name: string; tool: ToolId }
  | { k: 'rinse'; t: number; keep: number }
  | { k: 'squeeze'; t: number; x: number; y: number; r: number; mix: Mix; amount: number; seed: number; name: string }
  | { k: 'wipePalette'; t: number }
  | { k: 'dry'; t: number }
  | { k: 'undo'; t: number }
  | { k: 'redo'; t: number }
  | { k: 'mark'; t: number; what: 'rec-start' | 'rec-pause' | 'rec-resume' | 'rec-stop' | 'sign'; ref?: string };

export const isUndoable = (o: Op) => (o.k === 'stroke' && o.surf === 0) || o.k === 'dry' || o.k === 'prep';

/**
 * For each op index, the lowest op index that a later undo/redo reaches back to.
 * A checkpoint taken after op i is only usable if nothing later reaches behind it.
 */
export function checkpointUsable(ops: Op[], after: number): boolean {
  const done: number[] = [], undone: number[] = []; let ok = true;
  ops.forEach((o, i) => {
    if (isUndoable(o)) { done.push(i); undone.length = 0; }
    else if (o.k === 'undo') { const x = done.pop(); if (x !== undefined) { undone.push(x); if (i >= after && x < after) ok = false; } }
    else if (o.k === 'redo') { const x = undone.pop(); if (x !== undefined) { done.push(x); if (i >= after && x < after) ok = false; } }
  });
  return ok;
}
export const quant = (v: number, s: number) => Math.round(v * s) / s;
