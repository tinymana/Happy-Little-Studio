/** Physical description of every tool. The shaders contain no per-brush special effects beyond footprint shape. */
export type ToolId = 'two' | 'one' | 'fan' | 'knife' | 'liner' | 'filbert' | 'blender' | 'sponge';
export interface ToolDef {
  id: ToolId; name: string; key: string; blurb: string; shape: number;
  /** half width / half thickness of the footprint in canvas units (64 units = 1 inch) */
  u: number; v: number;
  /** does the wide side turn to face the stroke? */ follow: boolean;
  kd: number; kp: number;           // deposit / pickup over one full pass
  smear: number; diffuse: number;   // dragging and softening of paint already on the canvas
  bristles: number; bristleVar: number;
  tooth: number; loadHelp: number; thresh: number; soft: number;
  maxH: number;                     // how thick this tool can build paint
  lam: number;                      // reservoir coupling: small = holds a lot
  cap: number;                      // paint held per unit of bristle
  tap: number;                      // bristle flick length when tapped, relative to v
  spacing: number; stabil: number;
  minSize: number; maxSize: number;
  /** how much fresh paint hides what it lands on, bristle streaking, levelling */ cover: number; streak: number; level: number;
  sound: 'bristle' | 'knife' | 'soft' | 'sponge' | 'fine';
}
export const TOOLS: Record<ToolId, ToolDef> = {
  two: { id: 'two', name: 'Two-Inch Landscape Brush', key: '2 inch', blurb: 'Skies, water, big foliage. Criss-cross to blend.', shape: 0,
    u: 74, v: 20, follow: true, kd: 0.62, kp: 0.5, smear: 0.55, diffuse: 0.10, bristles: 46, bristleVar: 0.95, tooth: 0.55, loadHelp: 0.35, thresh: 0.3, soft: 0.55,
    maxH: 0.95, lam: 0.075, cap: 2.2, tap: 0.55, spacing: 0.34, stabil: 0, minSize: 0.35, maxSize: 2.2, cover: 0.25, streak: 0.6, level: 0.1, sound: 'bristle' },
  one: { id: 'one', name: 'One-Inch Landscape Brush', key: '1 inch', blurb: 'Bushes, reflections, controlled blending.', shape: 0,
    u: 36, v: 14, follow: true, kd: 0.68, kp: 0.45, smear: 0.5, diffuse: 0.06, bristles: 30, bristleVar: 1.05, tooth: 0.6, loadHelp: 0.35, thresh: 0.32, soft: 0.5,
    maxH: 1.05, lam: 0.07, cap: 2.2, tap: 0.6, spacing: 0.34, stabil: 0, minSize: 0.35, maxSize: 2.2, cover: 0.6, streak: 0.65, level: 0.08, sound: 'bristle' },
  fan: { id: 'fan', name: 'Fan Brush', key: 'Fan', blurb: 'Tap for evergreens and leaves, flick for grass and falls.', shape: 1,
    u: 44, v: 17, follow: false, kd: 0.8, kp: 0.3, smear: 0.3, diffuse: 0, bristles: 34, bristleVar: 1.75, tooth: 0.55, loadHelp: 0.4, thresh: 0.52, soft: 0.38,
    maxH: 1.35, lam: 0.05, cap: 2.4, tap: 0.85, spacing: 0.3, stabil: 0, minSize: 0.2, maxSize: 2.2, cover: 1.6, streak: 0.7, level: 0.03, sound: 'bristle' },
  knife: { id: 'knife', name: 'Palette Knife', key: 'Knife', blurb: 'Mountains, snow, rocks, cabins. Light touch breaks the paint; press hard to scrape.', shape: 2,
    u: 50, v: 4.5, follow: true, kd: 0.92, kp: 0.62, smear: 0.22, diffuse: 0, bristles: 9, bristleVar: 0.55, tooth: 1.9, loadHelp: 0.25, thresh: 0.78, soft: 0.2,
    maxH: 2.1, lam: 0.018, cap: 3.4, tap: 0, spacing: 0.7, stabil: 0.15, minSize: 0.2, maxSize: 2.2, cover: 3.6, streak: 0.4, level: 0.05, sound: 'knife' },
  liner: { id: 'liner', name: 'Liner Brush', key: 'Liner', blurb: 'Branches, fences, signatures. Loves thinned paint.', shape: 3,
    u: 2.7, v: 2.7, follow: true, kd: 0.93, kp: 0.12, smear: 0.05, diffuse: 0, bristles: 3, bristleVar: 0.25, tooth: 0.3, loadHelp: 0.4, thresh: 0.06, soft: 0.35,
    maxH: 1.0, lam: 0.0035, cap: 2.4, tap: 0, spacing: 1.0, stabil: 0.45, minSize: 0.4, maxSize: 3.5, cover: 3.0, streak: 0.1, level: 0, sound: 'fine' },
  filbert: { id: 'filbert', name: 'Filbert Brush', key: 'Filbert', blurb: 'Petals, trunks and soft rounded shapes.', shape: 4,
    u: 15, v: 10, follow: true, kd: 0.86, kp: 0.3, smear: 0.32, diffuse: 0.02, bristles: 15, bristleVar: 0.6, tooth: 0.42, loadHelp: 0.4, thresh: 0.18, soft: 0.45,
    maxH: 1.15, lam: 0.022, cap: 2.4, tap: 0.35, spacing: 0.36, stabil: 0.1, minSize: 0.3, maxSize: 3, cover: 1.5, streak: 0.55, level: 0.05, sound: 'fine' },
  blender: { id: 'blender', name: 'Soft Blending Brush', key: 'Blender', blurb: 'Whisper-light. Fog, haze and soft reflections.', shape: 5,
    u: 58, v: 26, follow: false, kd: 0.2, kp: 0.2, smear: 0.72, diffuse: 0.55, bristles: 70, bristleVar: 0.3, tooth: 0.12, loadHelp: 0.2, thresh: 0.02, soft: 0.9,
    maxH: 0.7, lam: 0.16, cap: 1.0, tap: 0, spacing: 0.24, stabil: 0, minSize: 0.3, maxSize: 2.4, cover: 0, streak: 0.2, level: 0.25, sound: 'soft' },
  sponge: { id: 'sponge', name: 'Natural Sponge', key: 'Sponge', blurb: 'Dab for leaves, rocks and cloudy texture.', shape: 6,
    u: 36, v: 32, follow: false, kd: 0.66, kp: 0.2, smear: 0.12, diffuse: 0, bristles: 14, bristleVar: 1.5, tooth: 0.5, loadHelp: 0.35, thresh: 0.52, soft: 0.3,
    maxH: 1.2, lam: 0.05, cap: 2.2, tap: 0.06, spacing: 0.4, stabil: 0, minSize: 0.3, maxSize: 2.4, cover: 1.5, streak: 0.5, level: 0.02, sound: 'sponge' },
};
export const TOOL_ORDER: ToolId[] = ['two', 'one', 'fan', 'knife', 'filbert', 'liner', 'blender', 'sponge'];

/** Player-adjustable settings, one set per tool. Neutral is 1 (or 0 for angle). */
export interface ToolSettings { size: number; pressure: number; load: number; thinner: number; stiffness: number; blend: number; wetness: number; angle: number; follow: boolean; }
export const defaultSettings = (t: ToolId): ToolSettings => ({
  size: 1, pressure: t === 'knife' ? 0.22 : 0.5, load: 0.8, thinner: t === 'liner' ? 0.6 : 0, stiffness: 0.5, blend: 0.5, wetness: 0.5, angle: 0, follow: TOOLS[t].follow,
});
