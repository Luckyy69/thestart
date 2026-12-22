// OWNER: lead. OUR OWN LETTER SHAPES (E, G, T, H): no font file. ONE source for the 3D letters (outline -> extruded, props_letter.ts), the chalk words on the writing wall
// (centre-line strokes, props_wall.ts) and the round squiggles they melt into. Unit box: height 1 (y 0..1, up), width GLYPH_W.
export type Ch = "E" | "G" | "T" | "H";
export type Q2 = [number, number];
export const GLYPH_W: Record<Ch, number> = { E: 0.78, G: 0.9, T: 0.84, H: 0.84 };
export const GAP = 0.1;
/** the centre x of every letter of a word (word centred on 0) + the word's full width, in letter heights */
export const wordLay = (w: string): { xs: number[]; w: number } => {
  const cs = [...w] as Ch[], W = cs.reduce((a, c) => a + GLYPH_W[c], 0) + GAP * (cs.length - 1); let x = -W / 2;
  return { xs: cs.map((c) => { const m = x + GLYPH_W[c] / 2; x += GLYPH_W[c] + GAP; return m; }), w: W };
};

/** THE FACE on the letter's own strokes (unit box): the two eyes, the mouth, the eye radius (E: eyes on the top bar, mouth on the middle bar; G: eyes on the bowl's crown, mouth on its bar;
 *  T: eyes on the bar, mouth on the stem; H: eyes on the posts, mouth on the bridge) */
export const FACE_AT: Record<Ch, { e: [Q2, Q2]; m: Q2; r: number }> = {
  E: { e: [[0.27, 0.88], [0.51, 0.88]], m: [0.38, 0.5], r: 0.088 }, G: { e: [[0.32, 0.872], [0.56, 0.872]], m: [0.69, 0.452], r: 0.088 },
  T: { e: [[0.29, 0.862], [0.55, 0.862]], m: [0.42, 0.62], r: 0.092 }, H: { e: [[0.145, 0.8], [0.695, 0.8]], m: [0.42, 0.505], r: 0.092 },
};

/** the CORE outline, inset by b on every side (the extrusion's round bevel b grows it back to the design outline), counter-clockwise */
const core = (c: Ch, b: number): Q2[] => {
  if (c === "E") {
    const w = 0.78, m = 0.72, s = 0.31, t = 0.23, g = 0.155, a0 = t + g, a1 = a0 + t;
    return [[b, b], [w - b, b], [w - b, t - b], [s - b, t - b], [s - b, a0 + b], [m - b, a0 + b], [m - b, a1 - b], [s - b, a1 - b], [s - b, 1 - t + b], [w - b, 1 - t + b], [w - b, 1 - b], [b, 1 - b]];
  }
  if (c === "T") { const w = 0.84, x0 = 0.265, x1 = 0.575, t = 0.27; return [[x0 + b, b], [x1 - b, b], [x1 - b, 1 - t + b], [w - b, 1 - t + b], [w - b, 1 - b], [b, 1 - b], [b, 1 - t + b], [x0 + b, 1 - t + b]]; }
  if (c === "H") { const w = 0.84, s = 0.29, y0 = 0.38, y1 = 0.63; return [[b, b], [s - b, b], [s - b, y0 + b], [w - s + b, y0 + b], [w - s + b, b], [w - b, b], [w - b, 1 - b], [w - s + b, 1 - b], [w - s + b, y1 - b], [s - b, y1 - b], [s - b, 1 - b], [b, 1 - b]]; }
  // G: a fat round bowl, a clear opening on the upper right, a solid bar
  const cx = 0.45, cy = 0.5, R = (an: number, rx: number, ry: number): Q2 => { const C = Math.cos(an), S = Math.sin(an), e = 2 / 2.35; return [cx + rx * Math.sign(C) * Math.abs(C) ** e, cy + ry * Math.sign(S) * Math.abs(S) ** e]; };
  const D = Math.PI / 180, out: Q2[] = [], ox = 0.45 - b, oy = 0.5 - b, ix = 0.165 + b, iy = 0.255 + b;
  for (let i = 0; i <= 44; i++) out.push(R((40 + (296 * i) / 44) * D, ox, oy));
  out.push([0.9 - b, 0.555 - b], [0.47 + b, 0.555 - b], [0.47 + b, 0.35 + b]);
  for (let i = 0; i <= 30; i++) { const q = R((306 - (258 * i) / 30) * D, ix, iy); if (i === 0) q[1] = Math.min(q[1], 0.35 + b); out.push(q); }
  return out;
};
/** the core outline with every corner rounded (radius r) */
export const outline = (c: Ch, b = 0.055, r = 0.05): Q2[] => {
  const P = core(c, b), n = P.length, out: Q2[] = [];
  for (let i = 0; i < n; i++) {
    const A = P[(i + n - 1) % n], B = P[i], C = P[(i + 1) % n], la = Math.hypot(A[0] - B[0], A[1] - B[1]) || 1e-6, lc = Math.hypot(C[0] - B[0], C[1] - B[1]) || 1e-6, k = Math.min(r, la * 0.45, lc * 0.45);
    const dot = ((A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1])) / (la * lc); if (dot < -0.9) { out.push(B); continue; }
    const p: Q2 = [B[0] + ((A[0] - B[0]) / la) * k, B[1] + ((A[1] - B[1]) / la) * k], q: Q2 = [B[0] + ((C[0] - B[0]) / lc) * k, B[1] + ((C[1] - B[1]) / lc) * k];
    for (let j = 0; j <= 5; j++) { const u = j / 5, v = 1 - u; out.push([v * v * p[0] + 2 * u * v * B[0] + u * u * q[0], v * v * p[1] + 2 * u * v * B[1] + u * u * q[1]]); }
  }
  return out;
};
/** the CHALK strokes (centre lines, unit box, y up), each resampled to N points so it can melt */
export const STROKE_N = 22;
const RAW: Record<Ch, Q2[][]> = {
  E: [[[0.12, 0.06], [0.12, 0.94]], [[0.12, 0.94], [0.68, 0.94]], [[0.12, 0.5], [0.6, 0.5]], [[0.12, 0.06], [0.68, 0.06]]],
  T: [[[0.06, 0.94], [0.78, 0.94]], [[0.42, 0.94], [0.42, 0.06]]],
  H: [[[0.12, 0.06], [0.12, 0.94]], [[0.72, 0.06], [0.72, 0.94]], [[0.12, 0.5], [0.72, 0.5]]],
  G: [[...Array.from({ length: 30 }, (_, i): Q2 => { const a = ((42 + (300 * i) / 29) * Math.PI) / 180; return [0.45 + 0.37 * Math.cos(a), 0.5 + 0.44 * Math.sin(a)]; }), [0.82, 0.46]], [[0.82, 0.46], [0.5, 0.46]]],
};
const resample = (P: Q2[], n: number): Q2[] => {
  const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const T = L[L.length - 1], out: Q2[] = [];
  for (let k = 0; k < n; k++) { const s = (T * k) / (n - 1); let i = 1; while (i < P.length - 1 && L[i] < s) i++; const u = (s - L[i - 1]) / Math.max(1e-6, L[i] - L[i - 1]); out.push([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u]); }
  return out;
};
export const STROKES = Object.fromEntries((Object.keys(RAW) as Ch[]).map((c) => [c, RAW[c].map((s) => resample(s, STROKE_N))])) as Record<Ch, Q2[][]>;
/** the stroke's melted form: a small round curl (meaningless), seeded */
export const squiggle = (c: Ch, i: number, seed: number): Q2[] => {
  const h = (k: number) => { const x = Math.sin(seed * 12.9 + i * 78.2 + k * 37.7 + c.charCodeAt(0)) * 43758.5; return x - Math.floor(x); }, cx = 0.22 + 0.45 * h(1), cy = 0.25 + 0.5 * h(2), r = 0.17 + 0.13 * h(3), a0 = 6.28 * h(4), n = 1.1 + 0.7 * h(5), d = h(6) > 0.5 ? 1 : -1;
  return Array.from({ length: STROKE_N }, (_, k): Q2 => { const u = k / (STROKE_N - 1), a = a0 + d * u * n * 6.283, q = r * (0.45 + 0.75 * u); return [cx + q * Math.cos(a) + 0.12 * (u - 0.5), cy + q * Math.sin(a) * 0.95]; });
};
