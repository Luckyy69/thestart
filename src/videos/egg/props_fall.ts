// OWNER: agent b (props). THE FALL (700-721), art-directed: every piece has a CHOSEN landing place, so nothing ever crosses a face, lands on a person or enters the watermark corner.
//   3 GIANTS (2.1 m) on the crest, BIG letters (1.1-1.35 m) beside the cast + on the crest, MIDDLE ones (0.7-0.85 m) around them, two on the outer crest; nothing low in front of the cast. A piece that leaves the stack GROWS to its size on the way (it comes toward us). All the other letters are thrown back over the crest and are gone behind the hill.
// THE one source of the fall: pieces (c, r, s = height in m, sq = squash per frame) + bounces, read by props_the (picture), fx (dust) and out/egg/cues.mjs (sound).
import { Ch, GLYPH_W, wordLay } from "./glyphs";
import { V3, BEAT, HILL, KN_Y, FPS, LETTERS, COPIES, itemAt, hash2, at, smooth, jolt, Bounce } from "./story";
import { groundAt } from "./sets_layout";
export type FallKey = { c: V3; r: V3; s: number; sq: number };
export type FallPiece = { id: string; ch: Ch; h: number; col: string; giant: boolean; tr: FallKey[] };
export const FALL_LEN = 26, HX0 = HILL[0] + 0.155;
/** [letter, x from the lens axis, z, height, first landing frame, resting lean rz, whole turns in the air, turn ry] */
type Aim = [Ch, number, number, number, number, number, number, number];
const GIANT: Record<string, Aim> = { theT: ["T", -2.15, -5.5, 2.1, 709, 0.42, 0, 0.3], theH: ["H", 0.12, -6.6, 2.1, 708, -0.2, 0, -0.12], theE: ["E", 2.2, -5.2, 2.1, 710, -0.46, 0, -0.3] };
const AIMS: Aim[] = [
  // the outer crest, both sides (never low in front of the cast)
  ["H", -2.95, -5.4, 0.8, 709, 0.24, 1, 0.25], ["E", 2.95, -5.6, 0.8, 710, -0.24, -1, -0.25],
  // big: beside the cast + on the crest
  ["E", -2.75, -3.5, 1.3, 708, 0.26, 1, 0.3], ["T", 1.75, -1.8, 1.35, 709, -0.3, -1, -0.3], ["H", -1.0, -5.9, 1.15, 710, -0.34, 1, 0.2], ["T", 1.2, -6.1, 1.15, 711, 0.3, -1, -0.2],
  // middle
  ["T", -2.25, -3.6, 0.85, 711, -0.38, 1, 0.3], ["E", 2.4, -3.5, 0.85, 712, 0.34, -1, -0.3], ["E", -3.3, -4.4, 0.85, 711, 0.4, 1, 0.3], ["H", 3.25, -4.2, 0.85, 712, -0.35, -1, -0.3], ["H", -3.2, -6.8, 0.8, 713, -0.3, 1, 0.2], ["T", 3.3, -6.6, 0.8, 712, 0.35, -1, -0.2], ["T", -0.1, -4.9, 0.7, 712, 0.4, 1, 0.1], ["E", 0.85, -4.6, 0.7, 713, -0.3, -1, -0.1], ["H", -1.05, -4.5, 0.7, 714, 0.32, 1, 0.2],
  // small, late
  ["H", -1.62, -0.75, 0.6, 713, -0.36, 1, 0.3], ["E", 1.85, -0.6, 0.6, 715, 0.36, -1, -0.3], ["T", 2.5, -2.7, 0.55, 714, -0.42, -1, -0.2], ["H", -2.5, -2.9, 0.55, 715, 0.4, 1, 0.2], ["T", -2.0, -7.2, 0.6, 714, 0.35, 1, 0], ["E", 2.3, -7.3, 0.6, 715, -0.4, -1, 0], ["H", 1.5, -4.9, 0.5, 716, 0.3, -1, 0], ["E", -1.75, -5.0, 0.5, 716, -0.35, 1, 0],
];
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
    const back = near ? sd * (z > 0 ? 0.5 : 0.7) : -sd * 0.3 * h, D: [number, number][] = giant ? [[8, 0.6], [4, 0.1]] : near ? [[7, 0.16], [4, 0.05]] : [[6, 0.2 + 0.16 * h], [4, 0.06]];
    const px = [X + back, X + back * 0.3, X], pz = [Z - 0.35 * h * (near ? 0 : 1), Z - 0.08, Z], spin = 6.283 * turns, rz0 = [rzE + spin * 0.0 - 0.45 * sd, rzE + 0.16 * sd, rzE], cy = (i: number) => groundAt(px[i], pz[i]) + half(ch, h, rz0[i]), marks = [land, land + D[0][0], land + D[0][0] + D[1][0]], mass = giant ? 0.24 : 0.3;
    for (let i = 0; i <= FALL_LEN; i++) { const f = F0 + i; let c: V3, r: V3, s = h, sq = 0;
      if (f < land) { const t = i / FPS, T = n1 / FPS, u = i / n1, v0 = giant ? 2.4 : near ? 3 : land > 712 ? 6.5 + 3 * hash2(seed, 2) : 3 + 2.5 * hash2(seed, 2), ux = near ? 1 - (1 - u) ** 2.4 : u, dy = cy(0) - R.n[1], g = (2 * (v0 * T - dy)) / (T * T); s = R.h + (h - R.h) * smooth(u * 1.15);
        c = [R.n[0] + (px[0] - R.n[0]) * ux, R.n[1] + v0 * t - 0.5 * g * t * t, R.n[2] + (pz[0] - R.n[2]) * (near ? u ** 1.8 : u)]; r = [(giant ? 0.35 : 0.6) * Math.sin(u * Math.PI) * (hash2(seed, 4) > 0.5 ? 1 : -1), ryE * u + 0.6 * Math.sin(u * Math.PI) * -sd, (rz0[0] + spin) * u]; sq = 0.14 * smooth((u - 0.4) / 0.5); if (i === n1 - 1) bounces.push({ f: land, p: [px[0], cy(0) - half(ch, h, rz0[0]), pz[0]], h, v: Math.min(12, Math.abs(v0 - g * T)), ch }); }
      else { let k = f < marks[1] ? 0 : f < marks[2] ? 1 : 2; const rest = k === 2, u = rest ? 1 : (f - marks[k]) / D[k][0], b = Math.min(2, k + 1), hop = rest ? 0 : D[k][1] * 4 * u * (1 - u);
        if (rest) k = 1; const m = (a: number[]) => a[k] + (a[b] - a[k]) * u; r = [0, ryE, m(rz0)]; for (const [j, q] of marks.entries()) sq += jolt(f, q, mass * [1, 0.55, 0.25][j], 2.2) * (f >= q ? 1 : 0); sq = Math.max(-0.34, Math.min(0.12, sq));
        c = [m(px), groundAt(m(px), m(pz)) + half(ch, h, m(rz0)) * (1 + sq) + hop, m(pz)]; }
      tr.push({ c, r, s, sq }); }
    bounces.push({ f: marks[1], p: [px[1], groundAt(px[1], pz[1]), pz[1]], h, v: Math.sqrt(2 * 34 * D[0][1]) , ch }); pieces.push({ id: R.id, ch, h, col: R.col, giant, tr });
  };
  for (const q of LETTERS) if (GIANT[q.id]) { const S = itemAt(q, F0 - 0.01); throwIt({ id: q.id, ch: q.ch as Ch, h: q.h, col: q.col, n: at(S.p, 0, q.h / 2, 0) }, GIANT[q.id], true); }
  // each chosen place takes the free letter of its kind that already hangs nearest to it
  for (const A of AIMS) { let best = -1, bd = 1e9; small.forEach((R, i) => { if (R.ch !== A[0]) return; const d = Math.abs(R.n[0] - HX0 - A[1] * 0.75) + 0.12 * Math.abs(R.n[1] - 13) + (Math.sign(R.n[0] - HX0) !== Math.sign(A[1]) ? 1 : 0); if (d < bd) { bd = d; best = i; } }); throwIt(small.splice(best, 1)[0], A, false); }
  // the rest: thrown up + back over the crest, out of sight behind it (hidden long before they would land)
  small.forEach((R, k) => { const h = (j: number) => hash2(k * 1.7 + 3, j), sd = Math.sign(R.n[0] - HX0) || 1, n = 10 + Math.floor(5 * h(1)), x1 = R.n[0] + sd * (0.4 + 2.2 * h(2)), z1 = HILL[2] - 11 - 3 * h(3), y1 = HILL[1] + KN_Y - 0.6, T = n / FPS, v0 = 4 + 6 * h(4), g = (2 * (v0 * T - (y1 - R.n[1]))) / (T * T), tr: FallKey[] = [];
    for (let i = 0; i <= FALL_LEN; i++) { const u = Math.min(1, i / n), t = Math.min(T, i / FPS); tr.push({ c: [R.n[0] + (x1 - R.n[0]) * u, R.n[1] + v0 * t - 0.5 * g * t * t, R.n[2] + (z1 - R.n[2]) * u], r: [0.5 * Math.sin(u * 3), 0.6 * Math.sin(u * 3 + h(5)), -sd * (2 + 3 * h(6)) * u], s: i > n ? 0 : R.h, sq: 0 }); }
    pieces.push({ id: R.id, ch: R.ch, h: R.h, col: R.col, giant: false, tr }); });
  bounces.sort((a, b) => a.f - b.f); FALL = { pieces, bounces }; return FALL;
};
