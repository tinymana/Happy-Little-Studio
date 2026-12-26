/** Paint lab: a bare page the test and lesson tools drive from the outside. */
import { createContext } from '../src/paint/gl';
import { PaintEngine } from '../src/paint/engine';
import { PaintWorld, GROUNDS } from '../src/paint/world';
import { mixOf, pigment } from '../src/paint/pigments';
import { TOOLS, defaultSettings, type ToolId } from '../src/paint/tools';
import { Hand } from '../src/lessons/hand';
import { Painter } from '../src/lessons/brushwork';
import { LESSONS } from '../src/lessons/lessons';
const cv = document.getElementById('c') as HTMLCanvasElement; cv.width = 64; cv.height = 64;
const ctx = createContext(cv); if ('error' in ctx) throw new Error(ctx.error);
const eng = new PaintEngine(ctx.gl);
const png = (w: PaintWorld, pal = false, type = 'image/jpeg', q = 0.9, scale = 1) => {
  const s = pal ? w.palette : w.canvas, d = eng.pixels(s), c = document.createElement('canvas'); c.width = s.w; c.height = s.h;
  c.getContext('2d')!.putImageData(new ImageData(new Uint8ClampedArray(d.buffer as ArrayBuffer), s.w, s.h), 0, 0);
  if (scale === 1) return c.toDataURL(type, q);
  const o = document.createElement('canvas'); o.width = Math.round(s.w * scale); o.height = Math.round(s.h * scale); const x = o.getContext('2d')!; x.imageSmoothingQuality = 'high'; x.drawImage(c, 0, 0, o.width, o.height); return o.toDataURL(type, q);
};
Object.assign(window, { eng, PaintWorld, GROUNDS, mixOf, pigment, TOOLS, defaultSettings, Hand, Painter, LESSONS, png, ready: true });
export type { ToolId };
