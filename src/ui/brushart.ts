import type { ToolId } from '../paint/tools';
/** Drawn brushes for the tool tray. The bristles take the colour that is really on the brush. */
export function brushSvg(t: ToolId): string {
  const wood = '<linearGradient id="w" x1="0" x2="1"><stop offset="0" stop-color="#c98343"/><stop offset=".5" stop-color="#a5622b"/><stop offset="1" stop-color="#6e3d18"/></linearGradient>', met = '<linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#8f8c88"/><stop offset=".4" stop-color="#efece6"/><stop offset="1" stop-color="#77746f"/></linearGradient>';
  const hair = (d: string) => `<path d="${d}" fill="#d8bd8c"/><path class="pt" d="${d}" fill="var(--paint,#d8bd8c)" style="opacity:var(--fill,0)"/>`;
  const B: Record<ToolId, string> = {
    two: `<path d="M20 4h8l3 22H17Z" fill="url(#w)"/><path d="M7 26h34v9H7Z" fill="url(#m)"/>${hair('M7 35h34l1 21-3-2-3 3-4-3-4 3-4-2-4 3-4-3-4 2-4-3-2 2Z')}`,
    one: `<path d="M21 4h6l2 22H19Z" fill="url(#w)"/><path d="M14 26h20v9H14Z" fill="url(#m)"/>${hair('M14 35h20l1 20-3-2-3 3-4-2-4 2-4-3-4 2Z')}`,
    fan: `<path d="M22 3h4l1 26h-6Z" fill="url(#w)"/><path d="M20 28h8l1 9H19Z" fill="url(#m)"/>${hair('M19 37h10l14 13-4 1-1 4-5-1-2 4-4-3-3 4-3-4-4 3-2-4-5 1-1-4-4-1Z')}`,
    knife: `<path d="M20 3h8l1 20c0 4-10 4-10 0Z" fill="url(#w)"/><path d="M23 24h2v8h-2Z" fill="#8f8c88"/><path d="M16 32h17c1 12-3 21-9 27-6-6-9-15-8-27Z" fill="url(#m)"/><path class="pt" d="M17 44c4 3 11 3 15-1-1 6-4 12-8 16-4-4-6-9-7-15Z" fill="var(--paint,#ccc)" style="opacity:var(--fill,0)"/>`,
    liner: `<path d="M23 2h3l1 33h-5Z" fill="url(#w)"/><path d="M22 34h5l-1 9h-3Z" fill="url(#m)"/>${hair('M23 43h3l-1 17-1-1Z')}`,
    filbert: `<path d="M22 3h5l1 28h-7Z" fill="url(#w)"/><path d="M19 30h11v9H19Z" fill="url(#m)"/>${hair('M19 39h11c2 9 0 17-5.500 19C19 56 17 48 19 39Z')}`,
    blender: `<path d="M21 4h7l2 20H19Z" fill="url(#w)"/><path d="M13 24h23v8H13Z" fill="url(#m)"/>${hair('M13 32h23c5 9 5 18 2 24-8 3-19 3-27 0-3-6-3-15 2-24Z')}`,
    sponge: `${hair('M8 26c4-9 13-11 20-9 8 0 13 6 13 14 2 8-3 16-11 17-9 3-19 1-22-6-4-5-3-11 0-16Z')}<g fill="rgba(80,45,10,.4)"><circle cx="17" cy="27" r="2.600"/><circle cx="26" cy="23" r="1.800"/><circle cx="32" cy="31" r="2.800"/><circle cx="21" cy="37" r="3"/><circle cx="29" cy="41" r="1.700"/><circle cx="14" cy="35" r="1.600"/></g>`,
  };
  return `<svg viewBox="0 0 48 62" aria-hidden="true"><defs>${wood}${met}</defs>${B[t]}</svg>`;
}
/** The coral-to-teal stroke from the logo, used as the one loud mark in the interface. */
export const RIBBON = `<svg class="ribbon" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="rb" x1="0" x2="1"><stop offset="0" stop-color="#e8654c"/><stop offset=".32" stop-color="#f2a21b"/><stop offset=".58" stop-color="#f0c04a"/><stop offset=".8" stop-color="#2c9a9c"/><stop offset="1" stop-color="#1f7f8c"/></linearGradient></defs><path fill="url(#rb)" d="M4 34c18-16 60-20 110-21 90-3 160-9 270 2l12 5-20 3 18 6-24 4 14 8-40 3c-70 8-130 1-200 6-50 4-92 8-128 2l22-5-30-3 18-5Z"/></svg>`;
