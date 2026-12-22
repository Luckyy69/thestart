// OWNER: lead. OUR OWN SNOW LETTER SHAPES for CUTE / AGGRESSION (no font file): every letter = fat round strokes (centre lines), so props_letters.ts can roll them as soft snow.
// Unit box: cap height 1 (y 0..1, up), width GW, the stroke radius GR is already inside the box.
export type Q2 = [number, number];
export type Ch = "C" | "U" | "T" | "E" | "A" | "G" | "R" | "S" | "I" | "O" | "N";
export const GR = 0.125;
export const GW: Record<Ch, number> = { C: 0.8, U: 0.78, T: 0.8, E: 0.68, A: 0.9, G: 0.84, R: 0.78, S: 0.74, I: 0.27, O: 0.88, N: 0.84 };
export const GAP = 0.085;
const L = GR, H = 1 - GR, arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 22): Q2[] => Array.from({ length: n + 1 }, (_, i): Q2 => { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
const bowl = (w: number, a0: number, a1: number) => arc(w / 2, 0.5, w / 2 - L, 0.5 - L, a0, a1, 30);
/** the centre lines (each a polyline; corners are round because the stroke is) */
export const STROKES: Record<Ch, Q2[][]> = {
  C: [bowl(0.82, 48, 312)], O: [bowl(0.88, 0, 360)],
  U: [[[L, H], [L, 0.42], ...arc(0.39, 0.42, 0.39 - L, 0.42 - L, 180, 360), [0.78 - L, H]]],
  T: [[[L, H], [0.8 - L, H]], [[0.4, H], [0.4, L]]],
  E: [[[0.68 - L, H], [L, H], [L, L], [0.68 - L, L]], [[L, 0.5], [0.58 - L, 0.5]]],
  A: [[[L, L], [0.45, H], [0.9 - L, L]], [[0.27, 0.36], [0.63, 0.36]]],
  G: [[...bowl(0.84, 48, 335), [0.84 - L, 0.46], [0.5, 0.46]]],
  R: [[[L, L], [L, H], [0.42, H], ...arc(0.42, 0.68, 0.36 - L, 0.32 - L, 90, -90, 14), [L, 0.485]], [[0.4, 0.47], [0.78 - L, L]]],
  S: [[...arc(0.37, 0.69, 0.37 - L, 0.31 - L, 32, 250, 18), ...arc(0.37, 0.31, 0.37 - L, 0.31 - L, 70, -148, 18)]],
  I: [[[0.135, H], [0.135, L]]], N: [[[L, L], [L, H], [0.84 - L, L], [0.84 - L, H]]],
};
/** the centre x of every letter (word centred on 0) + the word's width, in cap heights */
export const wordLay = (w: string): { xs: number[]; w: number } => {
  const cs = [...w] as Ch[], W = cs.reduce((a, c) => a + GW[c], 0) + GAP * (cs.length - 1); let x = -W / 2;
  return { xs: cs.map((c) => { const m = x + GW[c] / 2; x += GW[c] + GAP; return m; }), w: W };
};
