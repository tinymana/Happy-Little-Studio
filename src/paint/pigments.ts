/**
 * Pigments are stored as Kubelka-Munk absorption (K, per RGB band) and scattering (S).
 * Mixing is a volume-weighted sum of K and S, which is why blue + yellow makes green here
 * instead of the grey you get from averaging RGB.
 */
export interface Mix { k: [number, number, number]; s: number; /** 0 = stiff tube paint, 1 = very thin */ fluid: number; }
export interface Pigment { id: string; name: string; mix: Mix; kind: 'paint' | 'medium' | 'custom'; hex: string; label?: string; }

export const srgbToLin = (c: number) => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
export const linToSrgb = (c: number) => (c <= 0.0031308 ? c * 12.92 : 1.055 * Math.pow(c, 1 / 2.4) - 0.055);
const ks = (r: number) => ((1 - r) * (1 - r)) / (2 * r);

/** Build a pigment from its masstone (thick, unmixed colour) and how strongly it scatters light. */
export function fromMasstone(r: number, g: number, b: number, s: number, fluid = 0.25): Mix {
  const f = (c: number) => ks(Math.min(0.97, Math.max(0.0015, srgbToLin(c / 255)))) * s;
  return { k: [f(r), f(g), f(b)], s, fluid };
}
/** Colour of an infinitely thick film. */
export function mixToRgb(m: Mix): [number, number, number] {
  return m.k.map((k) => {
    const q = k / Math.max(1e-5, m.s);
    const R = 1 + q - Math.sqrt(q * q + 2 * q);
    return Math.round(255 * linToSrgb(Math.min(1, Math.max(0, R))));
  }) as [number, number, number];
}
export const rgbHex = (c: readonly number[]) => '#' + c.map((v) => v.toString(16).padStart(2, '0')).join('');
export function blendMixes(parts: { mix: Mix; w: number }[]): Mix {
  let W = 0, s = 0, fluid = 0; const k: [number, number, number] = [0, 0, 0];
  for (const p of parts) {
    W += p.w; s += p.mix.s * p.w; fluid += p.mix.fluid * p.w;
    for (let i = 0; i < 3; i++) k[i] += p.mix.k[i] * p.w;
  }
  W ||= 1;
  return { k: [k[0] / W, k[1] / W, k[2] / W], s: s / W, fluid: fluid / W };
}

const P = (id: string, name: string, r: number, g: number, b: number, s: number): Pigment => {
  const mix = fromMasstone(r, g, b, s);
  return { id, name, mix, kind: 'paint', hex: rgbHex(mixToRgb(mix)) };
};
export const PIGMENTS: Pigment[] = [
  P('white', 'Titanium White', 250, 248, 242, 1.0),
  P('black', 'Midnight Black', 22, 21, 26, 0.16),
  P('prussian', 'Prussian Blue', 14, 34, 66, 0.10),
  P('phthaloB', 'Phthalo Blue', 12, 42, 112, 0.10),
  P('phthaloG', 'Phthalo Green', 6, 62, 52, 0.09),
  P('sap', 'Sap Green', 48, 66, 18, 0.13),
  P('alizarin', 'Alizarin Crimson', 108, 14, 34, 0.12),
  P('red', 'Bright Red', 206, 30, 24, 0.42),
  P('cadYellow', 'Cadmium Yellow', 252, 200, 16, 0.55),
  P('ochre', 'Yellow Ochre', 196, 140, 48, 0.42),
  P('indian', 'Indian Yellow', 232, 142, 14, 0.24),
  P('sienna', 'Dark Sienna', 92, 42, 22, 0.18),
  P('vandyke', 'Van Dyke Brown', 48, 32, 24, 0.17),
  P('umber', 'Burnt Umber', 78, 48, 30, 0.19),
];
const white = PIGMENTS[0].mix, black = PIGMENTS[1].mix;
const thin = (m: Mix, body: number, fluid: number): Mix => ({ k: m.k.map((v) => v * body) as Mix['k'], s: m.s * body, fluid });
export const MEDIUMS: Pigment[] = [
  { id: 'liquidWhite', name: 'Liquid White', kind: 'medium', hex: '#f8f6f0', mix: thin(white, 0.75, 0.9), label: 'Slick white base for blending skies' },
  { id: 'liquidBlack', name: 'Liquid Black', kind: 'medium', hex: '#1d1c22', mix: thin(black, 0.75, 0.9), label: 'Dark slick base for night scenes' },
  { id: 'liquidClear', name: 'Liquid Clear', kind: 'medium', hex: '#e9dfc2', mix: { k: [0.0004, 0.0005, 0.0012], s: 0.012, fluid: 0.95 }, label: 'Slick but colourless base' },
  { id: 'thinner', name: 'Paint Thinner', kind: 'medium', hex: '#dfe8e6', mix: { k: [0, 0, 0], s: 0.002, fluid: 1 }, label: 'Thins paint for fine lines' },
];
export const ALL_PIGMENTS = [...PIGMENTS, ...MEDIUMS];
export const pigment = (id: string): Pigment => ALL_PIGMENTS.find((p) => p.id === id) ?? PIGMENTS[0];
/** Recipe helper: mixOf({white: 6, phthaloB: 1}) */
export const mixOf = (r: Record<string, number>): Mix => blendMixes(Object.entries(r).map(([id, w]) => ({ mix: pigment(id).mix, w })));
