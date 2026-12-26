/** Plain names for whatever is on the brush, so a mix is something you can talk about on air. */
export function colorName(hex: string): string {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn, s = d ? d / (1 - Math.abs(2 * l - 1) + 1e-6) : 0;
  if (l > 0.93) return s > 0.35 && d > 0.05 ? 'Warm white' : 'White'; if (l < 0.09) return 'Near black';
  if (d < (l > 0.7 ? 0.035 : 0.07) || s < 0.1) return l > 0.75 ? 'Pale grey' : l > 0.4 ? 'Grey' : 'Charcoal';
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h = (h * 60 + 360) % 360;
  if ((h < 48 || h > 345) && l < 0.42 && s < 0.72) return l < 0.17 ? 'Dark brown' : h < 18 || h > 345 ? 'Russet' : 'Brown'; if (h >= 48 && h < 78 && l < 0.4) return l < 0.2 ? 'Dark olive' : 'Olive';
  const base = h < 12 || h >= 346 ? (l > 0.62 ? 'pink' : 'red') : h < 38 ? (l > 0.72 ? 'peach' : 'orange') : h < 48 ? 'gold' : h < 68 ? 'yellow' : h < 95 ? 'yellow-green' : h < 155 ? 'green' : h < 188 ? 'teal' : h < 208 ? 'sky blue' : h < 250 ? 'blue' : h < 290 ? 'violet' : l > 0.6 ? 'pink' : 'magenta';
  const pre = l > 0.8 ? 'Pale' : l > 0.64 ? 'Light' : l < 0.2 ? 'Very dark' : l < 0.34 ? 'Deep' : s < 0.35 ? 'Muted' : ''; const t = pre ? pre + ' ' + base : base; return t[0].toUpperCase() + t.slice(1);
}
