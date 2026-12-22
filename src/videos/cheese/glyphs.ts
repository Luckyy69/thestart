// OWNER: lead. OUR OWN LETTER SHAPES (C, H, E, S: chunky, blocky, chamfered) + the six NONSENSE shapes they turn into: no font file. Unit box: height 1 (y 0..1, up), width GLYPH_W.
// biteOutline() takes real bites out of an outline (the goat's work): stage 0 = whole, 1..3 = one more bite each, 4 = eaten (not drawn).
export type Ch = "C" | "H" | "E" | "S" | "N0" | "N1" | "N2" | "N3" | "N4" | "N5";
export type Q2 = [number, number];
export const GLYPH_W: Record<Ch, number> = { C: 0.78, H: 0.84, E: 0.76, S: 0.78, N0: 0.85, N1: 0.85, N2: 0.9, N3: 0.9, N4: 0.9, N5: 0.9 };
export const GAP = 0.09;
/** the centre x of every letter of a word (word centred on 0) + the word's full width, in letter heights */
export const wordLay = (w: string): { xs: number[]; w: number } => {
  const cs = [...w] as Ch[], W = cs.reduce((a, c) => a + GLYPH_W[c], 0) + GAP * (cs.length - 1); let x = -W / 2;
  return { xs: cs.map((c) => { const m = x + GLYPH_W[c] / 2; x += GLYPH_W[c] + GAP; return m; }), w: W };
};
/** THE FACE on the letter's own strokes (cave letters only): the two eyes, the mouth, the eye radius */
export const FACE_AT: Record<Ch, { e: [Q2, Q2]; m: Q2; r: number }> = {
  C: { e: [[0.27, 0.865], [0.51, 0.865]], m: [0.17, 0.5], r: 0.085 }, H: { e: [[0.145, 0.8], [0.695, 0.8]], m: [0.42, 0.505], r: 0.09 },
  E: { e: [[0.27, 0.88], [0.51, 0.88]], m: [0.36, 0.5], r: 0.085 }, S: { e: [[0.26, 0.875], [0.5, 0.875]], m: [0.39, 0.5], r: 0.085 },
  ...(Object.fromEntries(["N0", "N1", "N2", "N3", "N4", "N5"].map((k) => [k, { e: [[0.3, 0.6], [0.55, 0.6]], m: [0.42, 0.4], r: 0.07 }])) as Record<"N0" | "N1" | "N2" | "N3" | "N4" | "N5", { e: [Q2, Q2]; m: Q2; r: number }>),
};
/** the design outlines, counter-clockwise */
const RAW: Record<Ch, Q2[]> = {
  C: [[0.14, 0], [0.78, 0], [0.78, 0.29], [0.33, 0.29], [0.33, 0.71], [0.78, 0.71], [0.78, 1], [0.14, 1], [0, 0.86], [0, 0.14]],
  H: [[0, 0], [0.3, 0], [0.3, 0.37], [0.54, 0.37], [0.54, 0], [0.84, 0], [0.84, 1], [0.54, 1], [0.54, 0.64], [0.3, 0.64], [0.3, 1], [0, 1]],
  E: [[0, 0], [0.76, 0], [0.76, 0.25], [0.32, 0.25], [0.32, 0.385], [0.7, 0.385], [0.7, 0.615], [0.32, 0.615], [0.32, 0.75], [0.76, 0.75], [0.76, 1], [0, 1]],
  S: [[0, 0], [0.66, 0], [0.78, 0.12], [0.78, 0.5], [0.66, 0.61], [0.32, 0.61], [0.32, 0.75], [0.76, 0.75], [0.76, 1], [0.12, 1], [0, 0.88], [0, 0.5], [0.12, 0.385], [0.46, 0.385], [0.46, 0.25], [0, 0.25]],
  N0: [[0.05, 0], [0.55, 0], [0.62, 0.28], [0.85, 0.22], [0.78, 0.92], [0.42, 0.8], [0.3, 1], [0, 0.62], [0.2, 0.4]],
  N1: [[0, 0], [0.85, 0.06], [0.8, 0.34], [0.6, 0.36], [0.56, 0.72], [0.38, 0.74], [0.34, 0.96], [0, 0.88]],
  N2: [[0.12, 0], [0.62, 0.05], [0.9, 0.3], [0.62, 0.46], [0.88, 0.8], [0.45, 1], [0, 0.74], [0.3, 0.48], [0.02, 0.22]],
  N3: [[0.08, 0], [0.42, 0.08], [0.82, 0], [0.9, 0.42], [0.62, 0.52], [0.78, 0.94], [0.36, 0.8], [0, 0.98], [0.14, 0.5]],
  N4: [[0, 0.12], [0.36, 0], [0.9, 0.14], [0.72, 0.46], [0.9, 0.84], [0.54, 0.68], [0.14, 0.98], [0.2, 0.52]],
  N5: [[0, 0], [0.9, 0.04], [0.8, 0.4], [0.5, 0.32], [0.44, 0.6], [0.8, 0.66], [0.66, 1], [0.06, 0.9], [0.18, 0.46]],
};
/** a polygon inset by b on every side */
const inset = (P: Q2[], b: number): Q2[] => P.map((B, i) => {
  const n = P.length, A = P[(i + n - 1) % n], C = P[(i + 1) % n], N = (p: Q2, q: Q2): Q2 => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1e-6; return [-(q[1] - p[1]) / l, (q[0] - p[0]) / l]; };
  const a = N(A, B), c = N(B, C), k = b / Math.max(0.35, 1 + a[0] * c[0] + a[1] * c[1]); return [B[0] + (a[0] + c[0]) * k, B[1] + (a[1] + c[1]) * k];
});
/** the CORE outline (inset by b: the extrusion's round bevel b grows it back), every corner rounded (radius r) */
export const outline = (c: Ch, b = 0.055, r = 0.05): Q2[] => {
  const P = inset(RAW[c], b), n = P.length, out: Q2[] = [];
  for (let i = 0; i < n; i++) {
    const A = P[(i + n - 1) % n], B = P[i], C = P[(i + 1) % n], la = Math.hypot(A[0] - B[0], A[1] - B[1]) || 1e-6, lc = Math.hypot(C[0] - B[0], C[1] - B[1]) || 1e-6, k = Math.min(r, la * 0.45, lc * 0.45);
    const p: Q2 = [B[0] + ((A[0] - B[0]) / la) * k, B[1] + ((A[1] - B[1]) / la) * k], q: Q2 = [B[0] + ((C[0] - B[0]) / lc) * k, B[1] + ((C[1] - B[1]) / lc) * k];
    for (let j = 0; j <= 5; j++) { const u = j / 5, v = 1 - u; out.push([v * v * p[0] + 2 * u * v * B[0] + u * u * q[0], v * v * p[1] + 2 * u * v * B[1] + u * u * q[1]]); }
  }
  return out;
};
/** the goat's bites per letter: circles [x, y, r] in the unit box, in the order they are taken (stage 1, 2, 3) */
export const BITE_AT: Record<Ch, [number, number, number][]> = {
  // (only at stroke ENDS and corners: a bite never cuts a stroke in two, never leaves a spire, a ball or a neck)
  C: [[0.84, 0.95, 0.24], [0.84, 0.05, 0.25], [0.64, 0.93, 0.22]], H: [[0.84, 1.0, 0.27], [0.02, 1.02, 0.27], [0.86, 0.0, 0.24]],
  E: [[0.82, 0.95, 0.25], [0.78, 0.5, 0.24], [0.8, 0.05, 0.22]], S: [[0.82, 0.95, 0.25], [0.0, 0.05, 0.24], [0.6, 0.93, 0.2]],
  N0: [[0.88, 0.92, 0.2], [0.86, 0.3, 0.12], [0.2, 0.0, 0.12]], N1: [[0.88, 0.2, 0.15], [0.6, 0.74, 0.13], [0.36, 1.0, 0.13]], N2: [[0.98, 0.72, 0.17], [0.0, 0.12, 0.15], [0.98, 0.12, 0.14]],
  N3: [[0.8, 0.94, 0.2], [0.95, 0.15, 0.17], [0.03, 0.95, 0.12]], N4: [[0.98, 0.9, 0.17], [-0.03, 0.06, 0.13], [0.98, 0.08, 0.13]], N5: [[0.9, 0.95, 0.18], [0.95, 0.1, 0.18], [0.05, 0.02, 0.12]],
};
/** take one round bite out of a closed outline (every run of points inside the circle is replaced by the circle's arc through the letter) */
const bite = (P0: Q2[], cx: number, cy: number, r: number): Q2[] => {
  const D: Q2[] = []; for (let i = 0; i < P0.length; i++) { const A = P0[i], B = P0[(i + 1) % P0.length], n = Math.max(1, Math.ceil(Math.hypot(B[0] - A[0], B[1] - A[1]) / 0.02)); for (let k = 0; k < n; k++) D.push([A[0] + ((B[0] - A[0]) * k) / n, A[1] + ((B[1] - A[1]) * k) / n]); }
  const inn = (p: Q2) => Math.hypot(p[0] - cx, p[1] - cy) < r, s = D.findIndex((p, i) => !inn(p) && inn(D[(i + 1) % D.length])); if (s < 0) return P0;
  const poly = (x: number, y: number) => { let c = false; for (let i = 0, j = D.length - 1; i < D.length; j = i++) if (D[i][1] > y !== D[j][1] > y && x < ((D[j][0] - D[i][0]) * (y - D[i][1])) / (D[j][1] - D[i][1]) + D[i][0]) c = !c; return c; };
  const out: Q2[] = []; let i = 0; const N = D.length;
  while (i < N) { const p = D[(s + i) % N]; if (!inn(p)) { out.push(p); i++; continue; } let j = i; while (j < N && inn(D[(s + j) % N])) j++;
    const A = D[(s + i - 1 + N) % N], B = D[(s + j) % N], a0 = Math.atan2(A[1] - cy, A[0] - cx); let d = Math.atan2(B[1] - cy, B[0] - cx) - a0; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
    const mid = a0 + d / 2; if (!poly(cx + Math.cos(mid) * r, cy + Math.sin(mid) * r)) d += d > 0 ? -2 * Math.PI : 2 * Math.PI;
    for (let k = 1; k < 10; k++) { const a = a0 + (d * k) / 10, q = r * (1 - 0.07 * Math.abs(Math.sin(k * 0.94))); out.push([cx + Math.cos(a) * q, cy + Math.sin(a) * q]); } i = j; }
  return out;
};
export const biteOutline = (c: Ch, stage: number, b = 0.055, r = 0.05): Q2[] => { let P = outline(c, b, r); for (const [x, y, q] of BITE_AT[c].slice(0, stage)) P = bite(P, x, y, q + b); return P; };
/** the cheese DENTS on a letter's front (square-ish, uneven, never round, never in a row): [x, y, w, h, rot] */
export const DENTS: Record<Ch, [number, number, number, number, number][]> = {
  C: [[0.17, 0.62, 0.13, 0.1, 0.2], [0.5, 0.86, 0.1, 0.12, -0.2], [0.2, 0.22, 0.1, 0.09, 0.4], [0.58, 0.13, 0.14, 0.1, 0.1]], H: [[0.15, 0.78, 0.12, 0.1, 0.15], [0.44, 0.5, 0.13, 0.11, -0.2], [0.68, 0.2, 0.11, 0.13, 0.25], [0.7, 0.86, 0.09, 0.08, 0.1], [0.13, 0.18, 0.08, 0.09, -0.3]],
  E: [[0.15, 0.72, 0.12, 0.11, 0.2], [0.55, 0.5, 0.11, 0.09, -0.15], [0.55, 0.9, 0.1, 0.09, 0.3], [0.2, 0.15, 0.13, 0.1, -0.1]], S: [[0.17, 0.7, 0.1, 0.12, 0.2], [0.55, 0.87, 0.11, 0.09, -0.2], [0.6, 0.38, 0.13, 0.11, 0.3], [0.28, 0.12, 0.12, 0.09, 0.05]],
  N0: [], N1: [], N2: [], N3: [], N4: [], N5: [],
};
