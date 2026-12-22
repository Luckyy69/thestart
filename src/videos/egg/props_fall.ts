// OWNER: agent b (props). THE FALL (700-721), art-directed: every piece has a CHOSEN landing place, so nothing ever crosses a face, lands on a person or enters the watermark corner.
//   3 GIANTS (2.1 m) slump on the crest, 3 smaller letters come down IN FRONT of them, low on the slope, all the others shoot up into the sky and vanish behind the hill. Everything has
//   its own depth lane: no letter ever passes through another; all of it lies still from ~716 on (the last thump, then silence).
// THE one source of the fall: pieces (c, r, s = height in m, sq = squash per frame) + bounces, read by props_the (picture), fx (dust) and out/egg/cues.mjs (sound).
import { Ch, GLYPH_W, wordLay } from "./glyphs";
import { V3, BEAT, HILL, KN_Y, FPS, LETTERS, COPIES, itemAt, hash2, at, smooth, jolt, Bounce } from "./story";
import { groundAt } from "./sets_layout";
export type FallKey = { c: V3; r: V3; s: number; sq: number };
export type FallPiece = { id: string; ch: Ch; h: number; col: string; giant: boolean; tr: FallKey[] };
export const FALL_LEN = 26, HX0 = HILL[0] + 0.155;
/** [letter, x from the lens axis, z, height, first landing frame, resting lean rz, whole turns in the air, turn ry] */
type Aim = [Ch, number, number, number, number, number, number, number];
const GIANT: Record<string, Aim> = { theT: ["T", -2.08, -5.6, 2.1, 707, 0.3, 0, 0.12], theH: ["H", 0.08, -6.7, 2.1, 706, -0.1, 0, -0.05], theE: ["E", 2.22, -5.6, 2.1, 708, -0.32, 0, -0.12] };
/** THE DEPTH LANES: the giants keep z -5.2 .. -7.1 for themselves; every other piece shoots FORWARD first and comes down in front of them (z > -4.6), low on the slope, or outside them */
const AIMS: Aim[] = [
  ["E", -2.4, -4.5, 0.75, 711, 0.26, 1, 0.2],
  ["T", -0.67, -4.4, 0.62, 712, 0.24, 1, 0.1], ["H", 0.84, -4.4, 0.62, 712, -0.2, -1, 0],   // (they hang high over the giants and drop past them in two frames)
];
/** how high (m over the crest) the fountain may reach at x: free sky on the right, a clear corner on the left */
const SKY = (x: number) => (x < -0.6 ? 5.0 : x < 0.6 ? 5.6 : 6.8);
let FALL: { pieces: FallPiece[]; bounces: Bounce[] } | null = null;
const F0 = BEAT.fall + 3, TL = wordLay("THE");
/** half the height a piece takes up when it stands turned by rz */
const half = (ch: Ch, h: number, rz: number) => 0.5 * h * (Math.abs(Math.cos(rz)) + GLYPH_W[ch] * Math.abs(Math.sin(rz))) * 0.95;
export const fallNow = () => {
  if (FALL) return FALL; const pieces: FallPiece[] = [], bounces: Bounce[] = [];
  type Raw = { id: string; ch: Ch; h: number; col: string; n: V3 }; const small: Raw[] = [];
  for (const q of COPIES) { const S = itemAt(q, F0 - 0.01); (["T", "H", "E"] as Ch[]).forEach((ch, i) => small.push({ id: q.id + ch, ch, h: q.h, col: q.col, n: at(S.p, TL.xs[i] * q.h, q.h / 2, 0) })); }
  const throwIt = (R: Raw, A: Aim, giant: boolean) => {
    const [ch, x, z, h, land, rzE, turns, ryE] = A, X = HX0 + x, Z = HILL[2] + z, sd = Math.sign(x) || 1, seed = x * 3.1 + z * 1.7, tr: FallKey[] = [], n1 = land - F0, near = z > -2.2;
    // the hop chain: first landing -> two smaller and smaller hops -> the resting place (it comes from the stack's side of its place; the near ones roll in from OUTSIDE the frame)
    const back = near ? sd * (z > 0 ? 0.5 : 0.7) : -sd * 0.3 * h, D: [number, number][] = giant ? [[5, 0.26], [3, 0.05]] : land > 710 ? [[3, 0.1], [2, 0.03]] : [[4, 0.12 + 0.1 * h], [2, 0.03]];
    const px = [X + back, X + back * 0.3, X], pz = [Z - 0.35 * h * (near ? 0 : 1), Z - 0.08, Z], spin = 6.283 * turns, rz0 = [rzE + spin * 0.0 - 0.45 * sd, rzE + 0.16 * sd, rzE], cy = (i: number) => groundAt(px[i], pz[i]) + half(ch, h, rz0[i]), marks = [land, land + D[0][0], land + D[0][0] + D[1][0]], mass = giant ? 0.24 : 0.3;
    for (let i = 0; i <= FALL_LEN; i++) { const f = F0 + i; let c: V3, r: V3, s = h, sq = 0;
      if (f < land) { const t = i / FPS, T = n1 / FPS, u = i / n1, v0 = giant ? 3.4 : x < -2 ? 10 : x < 0 ? 12 : 15, ux = near ? 1 - (1 - u) ** 2.4 : u, dy = cy(0) - R.n[1], g = (2 * (v0 * T - dy)) / (T * T); s = R.h + (h - R.h) * smooth(giant ? 1 : u * 1.15);
        c = [R.n[0] + (px[0] - R.n[0]) * ux, R.n[1] + v0 * t - 0.5 * g * t * t, R.n[2] + (pz[0] - R.n[2]) * (giant ? u : 1 - (1 - u) ** 2.8)]; r = [(giant ? 0.35 : 0.6) * Math.sin(u * Math.PI) * (hash2(seed, 4) > 0.5 ? 1 : -1), ryE * u + 0.6 * Math.sin(u * Math.PI) * -sd, (rz0[0] + spin) * u]; sq = 0.14 * smooth((u - 0.4) / 0.5); if (i === n1 - 1) bounces.push({ f: land, p: [px[0], cy(0) - half(ch, h, rz0[0]), pz[0]], h, v: giant ? 10 : Math.min(12, Math.abs(v0 - g * T)), ch }); }
      else { let k = f < marks[1] ? 0 : f < marks[2] ? 1 : 2; const rest = k === 2, u = rest ? 1 : (f - marks[k]) / D[k][0], b = Math.min(2, k + 1), hop = rest ? 0 : D[k][1] * 4 * u * (1 - u);
        if (rest) k = 1; const m = (a: number[]) => a[k] + (a[b] - a[k]) * u; r = [0, ryE, m(rz0)]; for (const [j, q] of marks.entries()) sq += jolt(f, q, mass * [1, 0.55, 0.25][j], 2.2) * (f >= q ? 1 : 0); sq = Math.max(-0.34, Math.min(0.12, sq));
        c = [m(px), groundAt(m(px), m(pz)) + half(ch, h, m(rz0)) * (1 + sq) + hop, m(pz)]; }
      tr.push({ c, r, s, sq }); }
    bounces.push({ f: marks[1], p: [px[1], groundAt(px[1], pz[1]), pz[1]], h, v: Math.sqrt(2 * 34 * D[0][1]) , ch }); pieces.push({ id: R.id, ch, h, col: R.col, giant, tr });
  };
  for (const q of LETTERS) if (GIANT[q.id]) { const S = itemAt(q, F0 - 0.01); throwIt({ id: q.id, ch: q.ch as Ch, h: q.h, col: q.col, n: at(S.p, 0, q.h / 2, 0) }, GIANT[q.id], true); }
  // each chosen place takes the free letter of its kind that already hangs nearest to it
  for (const A of AIMS) { let best = -1, bd = 1e9; small.forEach((R, i) => { if (R.ch !== A[0]) return; const d = Math.abs(R.n[0] - HX0 - A[1] * 0.75) + 0.12 * Math.abs(R.n[1] - 13) + (Math.sign(R.n[0] - HX0) !== Math.sign(A[1]) ? 1 : 0); if (d < bd) { bd = d; best = i; } }); throwIt(small.splice(best, 1)[0], A, false); }
  // the rest: THE FOUNTAIN: thrown high up into the sky (the bigger ones highest) + back over the crest, gone behind the hill by 715 (clear of the watermark corner + the moon)
  //   (every letter tries a few throws and takes the one that keeps clear of all the letters thrown before it)
  const all: FallKey[][] = pieces.map((p) => p.tr);
  small.forEach((R, k) => {
    const rx = R.n[0] - HX0, big = k % 7 === 0, H = big ? 0.8 : 0.46, y1 = HILL[1] + KN_Y - 1.4; let best: FallKey[] = [], bad = 1e9;
    for (let q = 0; q < 90 && bad > 0; q++) {
      const h = (j: number) => hash2(k * 1.7 + 3 + q * 0.61, j + q), n = 11 + Math.floor(4 * h(1)), x1 = R.n[0] + rx * (0.3 + 0.9 * h(2)) + 4.4 * (h(7) - 0.55), z1 = HILL[2] - 9.6 - 6 * h(3), T = n / FPS, top = HILL[1] + KN_Y + SKY(rx) - (big ? 1.2 : 3) * h(4), up = Math.max(0.3, top - R.n[1]), g = ((Math.sqrt(2 * up) + Math.sqrt(2 * (up + R.n[1] - y1))) / T) ** 2, v0 = Math.sqrt(2 * g * up), tr: FallKey[] = [];
      for (let i = 0; i <= FALL_LEN; i++) { const u = Math.min(1, i / n), t = Math.min(T, i / FPS); tr.push({ c: [R.n[0] + (x1 - R.n[0]) * u, R.n[1] + v0 * t - 0.5 * g * t * t, R.n[2] + (z1 - R.n[2]) * u], r: [0.3 * Math.sin(u * 3), 0.4 * Math.sin(u * 3 + h(5)), -Math.sign(rx || 1) * (1.2 + 2 * h(6)) * u], s: i >= n ? 0 : R.h + (H - R.h) * smooth((u - 0.15) * 2), sq: 0 }); }
      let e = 0; for (const o of all) for (let i = 1; i < n; i++) { const A = o[i], B = tr[i]; if (A.s < 0.1) continue; const m = 0.5 * (A.s + B.s) - Math.hypot(A.c[0] - B.c[0], A.c[1] - B.c[1], A.c[2] - B.c[2]); if (m > 0) e += m; }
      if (e < bad) { bad = e; best = tr; }
    }
    all.push(best); pieces.push({ id: R.id, ch: R.ch, h: H, col: R.col, giant: false, tr: best }); });
  bounces.sort((a, b) => a.f - b.f); FALL = { pieces, bounces }; return FALL;
};
