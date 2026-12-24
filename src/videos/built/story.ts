// "Built" (YOU BUILT IT SO YOU LOVE IT). The IKEA effect without its name. Bean Stories short, timed to words.ts.
// TOTAL 852 frames (28.4 s); the mix is exactly MIX_SAMPLES = 1363200 samples at 48 kHz.
//
// THE PICTURE IDEA: THE WORLD CHAIR CHAMPIONSHIP. A gigantic sunny amphitheatre, golden thrones as big as houses ... and BEAN with the worst chair ever built. In a savannah folded from paper the ugliest animals in the world sell for 5 cents;
// the people who folded them pay 23. In the brain MINI hands out the golden frame.   RUNNING JOKE: the judge, a deadpan KOALA: 0.0.   LAST LAUGH: one leaf lands on the chair ... it falls apart ... BEAN is even prouder ... 0.1 ... the blocks stack themselves: frame 0.
// ONE TABLE: SHOTS / CUTS, chairAt (every block of the chair at every frame), leafAt, scoreAt, foldAt / beastsAt, priceAt, prizeAt, sunAt, HOPS, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/built/cues.mjs [out.json]`.
// PLACES (metres; the lens looks along - z unless a camera is yawed): A (0) = the arena, P (400) = the paper savannah, G (800) = the award gala in the brain.
// THE LOOP: frames below zero continue the last ten frames of the film: the blocks fly from the pile (f - 852).   SAFETY + gates: projects/built-short/BUILT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 852;
export const MIX_SAMPLES = 1363200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES = ["YOU BUILT IT", "SO YOU", "*LOVE IT*"];
export const HOOK_OUT = 73, HOOK_TOP = 0.122, HOOK_BOTTOM = 0.285, HOOK_SIZE = 104, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [28];
export const CAP_OFF: [number, number] = [0, 73];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 73, 0.79], [73, 100, 0.808], [100, 146, 0.79], [146, 188, 0.808], [188, 689, 0.79], [689, 710, 0.808], [710, TOTAL + 1, 0.79]];
/** THE LOOP grid: 852 frames = 64 beats = 16 bars of 4/4 at 135.21 BPM; beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (21300, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  lastSlam: 7, wide: WF.terrible, gasp: 27, crooked: WF.crooked, slide: 54, wobbly: WF.wobbly, tok1: 81, tok2: 87, tok3: 93, you: WF.you, built: WF.built, love: WF.love, zero2: 173, blinkK1: 181,
  weird: WF.now, sun0: 191, sun1: 207, study: WF.in, popup: 229, sheets: 246, folded: WF.folded, fold0: 263, ugly: WF.ugly, strangers: WF.strangers, pay: WF.pay, five: WF.five, cents: WF.cents, droop: 423,
  but: WF.but2, made: WF.made, twenty: WF.twentythree, price23: 487, because: WF.because, roll0: 541, rollStop: 558, brain: WF.your, thinks: WF.thinks, frameGo: 605, master: WF.masterpiece, frameLand: 614, tears: 622,
  notBad: WF.so2, your: WF.your2, koala: 710, blinkK2: 720, end: WF.has, bubble: WF.happened, tell: WF.tell, leaf0: 774, labelsOff: 791,
  laugh: 797, leafLand: 802, creak: 803, fall: 805, fallen: 816, look: 817, proud: 819, koala2: 828, blinkK3: 830, flip01: 832, restack: 843, endF: TOTAL,
} as const;

export type Look = "noon" | "low" | "sunset" | "paper" | "gala" | "galaHot";
export type Place = "arena" | "paper" | "gala";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const SH = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  SH(1, 0, 25, "noon", "arena"),       // THE HOOK: the last blocks slam together, BEAN beams
  SH(2, 25, 46, "noon", "arena"),      // TERRIBLE! the tiny chair in front of the giant thrones
  SH(3, 46, 73, "noon", "arena"),      // crooked: the back slides
  SH(4, 73, 100, "noon", "arena"),     // wobbly: the snooty rivals follow it
  SH(5, 100, 146, "noon", "arena"),    // YOU built it!
  SH(6, 146, 188, "noon", "arena"),    // LOVE ... and the koala: 0.0
  SH(7, 188, 227, "noon", "arena"),    // the weird part: the sun drops under the rim
  SH(8, 227, 261, "paper", "paper"),   // one study: a savannah of paper unfolds
  SH(9, 261, 321, "paper", "paper"),   // the sheets fold themselves
  SH(10, 321, 360, "paper", "paper"),  // UGLY!
  SH(11, 360, 405, "paper", "paper"),  // the cool strangers
  SH(12, 405, 441, "paper", "paper"),  // 5 cents
  SH(13, 441, 484, "paper", "paper"),  // the makers
  SH(14, 484, 525, "paper", "paper"),  // 23
  SH(15, 525, 577, "gala", "gala"),    // the award gala
  SH(16, 577, 611, "gala", "gala"),    // your brain thinks ...
  SH(17, 611, 644, "galaHot", "gala"), // MASTERPIECE!
  SH(18, 644, 689, "sunset", "arena"), // so it's not a bad chair
  SH(19, 689, 710, "sunset", "arena"), // YOUR: the rivals melt
  SH(20, 710, 731, "sunset", "arena"), // only the koala does not
  SH(21, 731, 797, "sunset", "arena"), // HAPPENED TO YOU?
  SH(22, 797, 828, "sunset", "arena"), // the leaf ... the chair falls apart ... he is even prouder
  SH(23, 828, 843, "sunset", "arena"), // 0.1
  SH(24, 843, TOTAL, "noon", "arena"), // the blocks stack themselves
];
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[7, "noon", "low", BEAT.sun0, BEAT.sun1], [23, "sunset", "noon", BEAT.flip01, 842]];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s && f >= 0 ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];

// ---------------- helpers ----------------
/** eased piecewise keys [frame, ...values] */
export function keys(f: number, K: number[][]): number[] {
  if (f <= K[0][0]) return K[0].slice(1);
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1];
    if (f < B[0]) { const u = smooth((f - A[0]) / (B[0] - A[0])); return A.slice(1).map((v, j) => v + (B[j + 1] - v) * u); }
  }
  return K[K.length - 1].slice(1);
}
export const k1 = (f: number, K: number[][]) => keys(f, K)[0];
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** true in the hook and on its run-up below frame 0 */
export const hookSide = (f: number) => f < SHOTS[0].b;
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f */
export const cutAt = (f: number, _id?: number): [number, number] => { if (hookSide(f)) return [-60, SHOTS[0].b]; let a = 0, b: number = TOTAL; for (const c of CUTS) { if (c <= f) a = c; else { b = c; break; } } return [a, b]; };
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** a move from 0 to 1 that winds up (an), whips over (d frames) and overshoots (ov), then settles */
export const whip = (f: number, f0: number, d: number, an = 0.12, ov = 0.1) => { const u = (f - f0) / d; return u <= 0 ? 0 : u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.6) * Math.cos((f - f0 - d) * 0.85); };
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const ARENA: V3 = [0, 0, 0], PAPER: V3 = [400, 0, 0], GALA: V3 = [800, 0, 0];
/** THE STAGE WALL in front of BEAN: his trousers never show; its top + front are the calm strip under the words */
export const RAIL = { z0: 0.36, z1: 0.98, top: 0.86 };
/** THE STAGE behind him: a wide stone platform */
export const STAGE = { top: 0.86, z0: -0.2, z1: -7 };
export const BEAN_P: V3 = [-0.28, 0, 0.04];
export type Box = { o: V3; a: number };
/** a point of a turned box: u = to its right, v = toward the lens (m) */
export const inBox = (b: Box, u: number, y: number, v: number): V3 => { const a = (b.a * Math.PI) / 180; return [b.o[0] + Math.cos(a) * u + Math.sin(a) * v, b.o[1] + y, b.o[2] - Math.sin(a) * u + Math.cos(a) * v]; };
/** the rivals' box (right), the judge's box (left): their fronts look at the stage */
export const RIVAL: Box = { o: [2.62, 0, -2.12], a: -60 }, JUDGE: Box = { o: [-2.55, 0, -2.45], a: 48 };
export const BOXW = { top: 1.86, z: 0.34, row2: 0.62 };
/** the paper counter: its top hides every hip; the low front step carries the animals */
export const COUNTER = { x: 1.9, z0: 0.3, z1: 0.5, top: 0.99, step: 0.5, z2: 1.05 };
/** the gala: MINI's foot-light wall, the show stage behind him */
export const MINI_P: V3 = [0.36, 0, 0.04], GCHAIR: V3 = [-0.42, 0.86, -1.0];

// ================================================================ THE CHAIR ================================================================
/** the eight blocks [w, h, d] (m, before CH.s) */
export const BLOCKS: { s: V3; c: string; c2: string }[] = [
  { s: [0.18, 0.3, 0.18], c: "#e8283c", c2: "#ff7a5a" },    // 0 front left leg
  { s: [0.18, 0.21, 0.18], c: "#ffc21e", c2: "#fff0a0" },   // 1 front right leg: too short
  { s: [0.18, 0.3, 0.18], c: "#8a3cf0", c2: "#c89cff" },    // 2 back left leg
  { s: [0.3, 0.17, 0.2], c: "#12bcc8", c2: "#9af4ee" },     // 3 back right leg: mounted lying down
  { s: [0.64, 0.12, 0.54], c: "#12b6c4", c2: "#7af0ea" },   // 4 the seat
  { s: [0.54, 0.36, 0.13], c: "#ee2c40", c2: "#ff8a62" },   // 5 the back
  { s: [0.66, 0.15, 0.15], c: "#ffc41e", c2: "#fff2a8" },   // 6 the top board
  { s: [0.13, 0.22, 0.38], c: "#8a3cf0", c2: "#cda4ff" },   // 7 the one arm rest: on its side
];
export type Bk = { p: V3; r: V3; k: number };
/** the assembled chair (its foot centre = 0): place + turn of every block */
const HOME: { p: V3; r: V3 }[] = [
  { p: [-0.21, 0.15, 0.16], r: [0, 0.08, 0.03] }, { p: [0.22, 0.215, 0.16], r: [0, -0.12, -0.05] }, { p: [-0.22, 0.15, -0.16], r: [0, 0, -0.02] }, { p: [0.18, 0.2, -0.16], r: [0, 0.1, 0.04] },
  { p: [0, 0.365, 0], r: [0, 0.05, 0.075] }, { p: [-0.05, 0.605, -0.2], r: [-0.05, 0.04, -0.13] }, { p: [0.05, 0.86, -0.2], r: [0, -0.06, 0.15] }, { p: [0.3, 0.54, 0.02], r: [0.06, 0.14, -0.2] },
];
/** the pile it falls into */
const PILE: { p: V3; r: V3 }[] = [
  { p: [-0.36, 0.09, 0.24], r: [0, 0.5, 1.571] }, { p: [0.38, 0.09, 0.25], r: [0, -0.6, 1.571] }, { p: [-0.34, 0.09, -0.2], r: [1.571, -0.4, 0] }, { p: [0.36, 0.085, -0.22], r: [0, 0.9, 0] },
  { p: [0.0, 0.1, 0.03], r: [0, 0.35, 0.05] }, { p: [-0.05, 0.27, -0.08], r: [-1.42, 0.3, 0.02] }, { p: [0.0, 0.42, 0.0], r: [0, -0.22, 0.12] }, { p: [0.14, 0.24, 0.24], r: [0, 0.4, 1.45] },
];
/** the restack: every block's landing (0 = frame 0 of the film); the last one at BEAT.lastSlam */
export const STACK_LAND = [-4.5, -3.2, -4, -2.4, 0, 3, BEAT.lastSlam, 5], STACK_ORDER = [0, 2, 1, 3, 4, 5, 7, 6];
const FLY = 6.2;
export const CH = { s: 1.05, p: [0.44, STAGE.top, -0.92] as V3, yaw: 0.36 };
/** the whole chair's sway (rad, + = it tips to the right): it wobbles all the time like a living thing */
export const wobbleAt = (f: number): number => {
  if (f >= 797) { const c = smooth((f - 797) / 3); return f < BEAT.leafLand ? 0.03 * cycSin(f, 1) * (1 - c) + 0.004 * c : f < BEAT.fall ? 0.05 * Math.sin((f - BEAT.leafLand) * 2.2) : 0; }
  if (f < 25) return f < 7 ? 0.02 * Math.sin(f * 1.2) : ring(f, 7, 0.085, 5, 0.8) + 0.02 * cycSin(f, 1);
  if (f >= 73 && f < 100) { const K = [[73, 0], [77, -0.06], [81, 0.15], [87, -0.13], [93, 0.15], [100, -0.12]]; return k1(f, K); }
  const p = shotAt(f).place; if (p === "gala") return f < BEAT.rollStop ? 0.07 * Math.sin(f * 0.8) : ring(f, BEAT.rollStop, 0.13, 5, 0.7) + 0.03 * cycSin(f, 1);
  return 0.038 * cycSin(f, 1) + 0.014 * cycSin(f, 2, 0.3) + ring(f, BEAT.gasp, 0.06, 5, 0.8);
};
/** how far the back has slid off (0 .. 1): from "crooked" on it stays like that */
export const slideAt = (f: number) => (f < 46 ? 0 : f < 73 ? whip(f, BEAT.slide, 7, 0.1, 0.25) : f < 797 || f < BEAT.fall ? 1 : 0);
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** where block i is (chair space, before CH.s) at frame f */
export const chairAt = (f: number): Bk[] => {
  const g = f >= BEAT.restack - 1 ? f - TOTAL : f, w = wobbleAt(g), sl = slideAt(g);
  return BLOCKS.map((_, i) => {
    const H = HOME[i], P = PILE[i], sway = (b: { p: V3; r: V3 }, a0: number): Bk => { const a = a0 * (1 + 0.55 * b.p[1]), piv = a0 > 0 ? 0.24 : -0.27, x = b.p[0] - piv, y = b.p[1], c = Math.cos(-a), s = Math.sin(-a); return { p: [piv + x * c - y * s, x * s + y * c, b.p[2]], r: [b.r[0], b.r[1], b.r[2] - a], k: 0 }; };
    const h: { p: V3; r: V3 } = { p: [...H.p], r: [...H.r] };
    if (i === 5) { h.p[0] += 0.13 * sl; h.p[1] -= 0.012 * sl; h.r[2] -= 0.1 * sl; } if (i === 6) { h.p[0] += 0.2 * sl; h.p[1] -= 0.045 * sl; h.r[2] -= 0.42 * sl; }
    if (i === 1) { h.p[1] += 0.012 * Math.sin(g * 0.8); h.r[2] += 0.05 * Math.sin(g * 0.5); }
    if (g < 0 || (f < 25 && f >= 0)) {      // THE BLOCKS STACK THEMSELVES
      const L = STACK_LAND[i], u = (g - (L - FLY)) / FLY; if (u >= 1) { const q = sway(h, w), e = g - L; q.p[1] += Math.max(0, 0.02 * Math.sin(Math.min(e, 3) * 1.047)); q.k = e < 5 ? -0.2 * Math.exp(-e / 1.6) * Math.cos(e * 1.1) : 0; return q; }
      const v = clamp01(u), e = smooth(v), top = i < 4 ? 0.34 : 0.62, p = lerp3(P.p, H.p, e), jig = u < 0 ? smooth((g + 10) / 2) : 0; p[1] += top * 4 * v * (1 - v) * (0.6 + 0.4 * v) + (u < 0 ? 0.07 * jig * Math.abs(Math.sin((g + 10) * 0.9 + i * 1.7)) : 0); p[0] += (P.p[0] > 0 ? 0.1 : -0.1) * Math.sin(Math.PI * v);
      const r = lerp3(P.r, H.r, e); r[2] += (i % 2 ? -1 : 1) * 1.2 * Math.sin(Math.PI * v) * (1 - v) + (u < 0 ? 0.12 * jig * Math.sin(g * 1.3 + i) : 0); return { p, r, k: 0.12 * Math.sin(Math.PI * v) };
    }
    if (f >= BEAT.fall && f < TOTAL) {      // IT FALLS APART
      const s0 = [1.5, 0.6, 2.2, 1.2, 0.4, 0, 0, 0.8][i], n = [6, 6, 7, 6, 5, 7, 8.5, 7][i], u = clamp01((f - BEAT.fall - s0) / n), q = sway(h, 0.03), p = lerp3(q.p, P.p, u); p[1] = q.p[1] + (P.p[1] - q.p[1]) * u * u + (i > 4 ? 0.12 : 0.05) * 4 * u * (1 - u); const e = f - BEAT.fall - s0 - n; if (e > 0 && e < 4) p[1] += (i > 4 ? 0.05 : 0.025) * Math.sin((e / 4) * Math.PI);
      return { p, r: lerp3(q.r, P.r, u * (2 - u) * 0.9 + 0.1 * u), k: e > 0 ? -0.14 * Math.exp(-e / 1.8) * Math.cos(e) : 0 };
    }
    return sway(h, w);
  });
};
/** the leaf: a small flat square one. It falls in big lazy swings and lands on the seat (world, m) */
export const leafAt = (f: number): { p: V3; r: V3 } | null => {
  if (f < BEAT.leaf0 || f >= 843) return null; const L = BEAT.leafLand, seat: V3 = [CH.p[0] - 0.02, CH.p[1] + 0.455 * CH.s, CH.p[2] + 0.1];
  if (f <= L) { const u = (f - BEAT.leaf0) / (L - BEAT.leaf0), v = 1 - u, s = Math.sin(v * 9.4); return { p: [seat[0] + 0.3 * s * Math.min(1, v * 2.4), seat[1] + 0.05 + 2.0 * v + 0.05 * Math.abs(s) * v, seat[2] + 0.1 * v], r: [-0.95 + 0.55 * v, 0.25 + 0.5 * Math.cos(v * 9.4) * Math.min(1, v * 3), 0.12 + 0.62 * Math.cos(v * 9.4) * Math.min(1, v * 3)] }; }
  const d = clamp01((f - BEAT.fall) / 6), hop = f >= BEAT.fall ? 0.16 * 4 * clamp01((f - BEAT.fall) / 11) * (1 - clamp01((f - BEAT.fall) / 11)) : 0; return { p: [seat[0] + 0.1 * d, seat[1] + 0.05 - 0.012 * (f - L < 2 ? 1 : 0) + hop + (-0.455 * CH.s + 0.575) * d, seat[2] + 0.02 * d], r: [-0.95, 0.25 - 0.5 * d, 0.12 + 0.2 * d] };
};
/** THE SCORE [the number, the flap 0 .. 1 (1 = shown), the number before it] */
export const scoreAt = (f: number): { s: string; k: number; was: string } => { const at0 = f >= 700 && f < 843 ? BEAT.flip01 : BEAT.zero2; if (f >= BEAT.flip01 && f < 843) return { s: "0.1", k: clamp01((f - at0) / 3), was: "0.0" }; return f >= at0 && f < 188 ? { s: "0.0", k: clamp01((f - at0) / 4), was: "0.0" } : { s: "0.0", k: 1, was: "0.0" }; };
/** the koala: lids 0 .. 1 (he is always half asleep), look, a slow breath */
export const koalaAt = (f: number): { lid: number; look: [number, number]; sq: number; tilt: number } => {
  const b = Math.max(lidEnv(f, BEAT.blinkK1, 2, 2, 3), lidEnv(f, BEAT.blinkK2, 3, 3, 3), lidEnv(f, BEAT.blinkK3, 1.5, 0.5, 1.5)), side = f < 188 ? [k1(f, [[150, 0.8], [163, 0.8], [168, 0.8], [176, 0.8], [179, 0]]), 0.2] : f < 800 ? [k1(f, [[712, -0.7], [715, -0.7], [719, 0]]), 0.1] : [0, 0.12];
  return { lid: 0.46 + 0.54 * b, look: side as [number, number], sq: 0.008 * cycSin(f, 0.5) + (f >= 700 ? ring(f, BEAT.flip01, -0.02, 3, 0.9) : ring(f, BEAT.zero2, -0.02, 3, 0.9)), tilt: 0 };
};
/** the sun's disc over the rim 0 (high, noon) .. 1 (it has dropped under the rim) */
export const sunAt = (f: number) => (f < 188 || f >= 843 ? 0 : f < 227 ? smooth((f - BEAT.sun0) / (BEAT.sun1 - BEAT.sun0)) : f >= BEAT.koala2 ? 1 - smooth((f - BEAT.flip01) / 8) : 1);

// ================================================================ THE PAPER WORLD ================================================================
/** the savannah stands up like a pop-up book: d = the delay of this piece (0 .. 1) */
export const popAt = (f: number, d: number) => (f >= 261 ? 1 : f < 227 ? 0 : whip(f, BEAT.popup - 6 + 11 * d, 9, 0.02, 0.16));
export type Beast = "frog" | "bird" | "ele";
/** fold: 0 a flat square sheet .. 1 a packet; open: 0 the packet .. 1 the finished animal (overshoots); droop 0..1; pride 0..1 (grows); look, lid, happy, tilt, sq, hop, fall = m above its place (the gliding sheet), sway */
export type BeastSt = { w: Beast; p: V3; s: number; fold: number; open: number; droop: number; pride: number; look: [number, number]; lid: number; happy: number; tilt: number; sq: number; hop: number; fall: number; sway: number };
/** where the animals sit (z on the low step) */
export const BZ = 0.76;
const BX: [Beast, number, number][] = [["bird", -0.47, 0.34], ["frog", 0.0, 0.37], ["ele", 0.48, 0.36]];
export const beastsAt = (id: number, f: number): BeastSt[] => {
  const s = SHOTS[id - 1]; if (s.place !== "paper" || id === 11) return [];
  return BX.map(([w, x, z], i) => {
    const o: BeastSt = { w, p: at(PAPER, x, COUNTER.step + 0.012, BZ), s: z, fold: 1, open: 1, droop: 0, pride: 0, look: [0, 0], lid: 0, happy: 0, tilt: 0, sq: 0, hop: 0, fall: 0, sway: 0 }, d = [2, 0, 4][i];
    if (id === 8) { const L = BEAT.sheets + d; o.fold = 0; o.open = 0; if (i === 1) { o.sq = -0.96 * (1 - whip(f, L - 9, 9, 0, 0.14)); return o; } const u = clamp01((f - 232 - d) / (L - 232 - d)), sd = i ? 1 : -1; o.p[0] += sd * 1.25 * Math.pow(1 - u, 1.6); o.fall = 0.1 * Math.abs(Math.sin(u * 9.42)) * (1 - 0.6 * u); o.tilt = sd * 0.22 * Math.sin(u * 9.42) * (1 - u); o.sq = ring(f, L, -0.1, 3, 0.9); return o; }   // (the green sheet stands up from the step, the other two slide in from the sides: nothing crosses a face)
    if (id === 9) { const F0 = BEAT.fold0 + 1.5 * d; o.fold = clamp01((f - F0) / 34); o.open = 0; const q = hopA(f, 300 + 2 * d, 0.07, 7, 3, 0.16), q2 = hopA(f, 311 + d, 0.05, 6, 2, 0.13); o.hop = q.y + q2.y; o.sq = q.sq + q2.sq + ring(f, F0 + 34, -0.12, 3, 0.9); o.tilt = f > F0 + 34 ? 0.05 * Math.sin((f - F0) * 0.7) : 0; return o; }
    if (id === 10) { const U = BEAT.ugly + [3, 0, 5][i], g = f - U, j = f < U ? smooth((f - 322) / 8) : 0; o.open = Math.max(0, whip(f, U - 1, 5, 0, 0.3)); o.hop = f < U ? 0.02 * j * Math.abs(Math.sin(f * 0.9 + i)) : 0.1 * Math.max(0, Math.sin(Math.PI * clamp01(g / 7))); o.tilt = 0.06 * j * Math.sin(f * 1.1 + i * 2) + (g > 7 ? 0.05 * Math.sin((f - U) * 0.35 + i) : 0); o.sq = -0.12 * win(f, U - 4, U + 1, 3, 1) + ring(f, U + 7, -0.1, 3, 0.9); o.happy = g > 9 && i !== 0 ? 1 : 0; o.look = [k1(f, [[U + 4, 0], [U + 7, [0.7, 0, -0.7][i]], [U + 14, 0]]), 0]; return o; }
    if (id === 12) { const g = smooth((f - BEAT.droop - 1.5 * i) / 6), up = 1 - smooth((f - 424 - i) / 5); o.look = [[0.3, 0, -0.3][i] * up, -0.85 * up + 0.5 * (1 - up)]; o.droop = g; o.sq = 0.02 * cycSin(f, 1, 0.3 * i) * (1 - g) - 0.1 * g + ring(f, 420, 0.05, 3, 0.9); o.lid = 0.38 * g; o.tilt = [-0.1, 0.05, 0.1][i] * g; return o; }
    if (id === 13) { const up = smooth((f - 456 - 3 * i) / 6); o.droop = 1 - 0.8 * up; o.sq = -0.09 * (1 - up); o.lid = 0.38 * (1 - up); o.look = [0, 0.5 - 1.3 * up]; o.tilt = [-0.1, 0.05, 0.1][i] * (1 - up) + 0.05 * Math.sin((f - 460) * 0.4 + i) * up; return o; }
    const U = BEAT.price23 + 2 + 2 * i, k = whip(f, U, 7, 0.12, 0.18); o.pride = Math.max(-0.1, k); o.droop = 0.2 * (1 - clamp01(k)); o.happy = f > U + 6 ? 1 : 0; o.look = [0, -0.8 * (1 - smooth((f - U) / 5))]; const P = 11 + i, u = ((f - U - 8) % P) / P; if (f > U + 8) { o.hop = 0.34 * u * (1 - u); o.sq = 0.09 * Math.cos(u * 2 * Math.PI + Math.PI) + 0.02; } o.tilt = 0.09 * Math.sin((f - U) * 0.45 + i) * clamp01(k); return o;
  });
};
/** THE PRICE BOARD: which number, the flap 0 .. 1 */
export const priceAt = (f: number): { s: string; k: number; was: string } => (f < BEAT.cents ? { s: "?", k: 1, was: "?" } : f < BEAT.price23 - 2 ? { s: "5\u00a2", k: clamp01((f - BEAT.cents) / 4), was: "?" } : { s: "23\u00a2", k: clamp01((f - BEAT.price23 + 2) / 4), was: "5\u00a2" });

/** the price board stands up like a pop-up picture in its two shots (12, 14); else it lies folded behind the counter */
export const boardAt = (f: number) => (f >= 405 && f < 441 ? whip(f, 403, 7, 0, 0.12) : f >= 484 && f < 525 ? whip(f, 481, 6, 0, 0.14) : 0);

// ================================================================ THE GALA ================================================================
/** the rolling platform with the chair: x (m from its place) */
export const rollAt = (f: number) => (f >= BEAT.rollStop ? 0.03 * ring(f, BEAT.rollStop, 1, 4, 0.8) : f < BEAT.roll0 ? -2.4 : -2.4 * Math.pow(1 - (f - BEAT.roll0) / (BEAT.rollStop - BEAT.roll0), 1.7));
/** the golden frame: m above its place, its rock */
export const prizeAt = (f: number): { y: number; rot: number; sq: number } => { const L = BEAT.frameLand; if (f < BEAT.frameGo) return { y: 3.4, rot: 0, sq: 0 }; if (f < L) { const u = (f - BEAT.frameGo) / (L - BEAT.frameGo); return { y: 2.6 * (1 - u * u), rot: 0.05 * (1 - u), sq: 0.03 }; } return { y: 0.05 * Math.abs(ring(f, L, 1, 3, 1)), rot: ring(f, L, 0.018, 4, 1), sq: ring(f, L, -0.06, 2.4, 1) }; };
/** how brightly the prize glows */
export const gloryAt = (f: number) => (f < BEAT.frameLand || f >= 644 ? 0 : smooth((f - BEAT.frameLand) / 4) * (0.92 + 0.08 * Math.sin((f - 614) * 0.3)));

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "mini" | "r0" | "r1" | "r2" | "c0" | "c1" | "c2" | "c3" | "c4" | "c5" | "c6" | "c7" | "str0" | "str1" | "mk0" | "mk1";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "mini", "r0", "r1", "r2", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "str0", "str1", "mk0", "mk1"], ALL: Who[] = FOLKS;
/** the spectators (one card each) */
export const isSol = (w: Who) => w[0] === "c" || w[0] === "r";
export const SIZE: Record<Who, number> = { bean: 1.15, mini: 1.12, r0: 1.3, r1: 1.34, r2: 1.27, c0: 1.16, c1: 1.18, c2: 1.14, c3: 1.17, c4: 1.12, c5: 1.14, c6: 1.1, c7: 1.13, str0: 1.12, str1: 1.08, mk0: 1.1, mk1: 1.06 };
/** the boxes' seats: u (m to the right), row */
const RSEAT: Partial<Record<Who, [number, number]>> = { r0: [-0.68, 0], r1: [0, 0], r2: [0.68, 0], c4: [-1.1, 1], c5: [-0.37, 1], c6: [0.37, 1], c7: [1.1, 1] }, JSEAT: Partial<Record<Who, [number, number]>> = { c0: [-1.62, 0], c1: [-1.12, 0], c2: [1.12, 0], c3: [1.62, 0] };
export const inShot = (id: number): Who[] => {
  const s = SHOTS[id - 1]; if (s.place === "gala") return ["mini"]; if (s.place === "paper") return id === 8 || id === 9 || id === 10 || id === 13 || id === 14 ? ["mk0", "mk1"] : id === 11 || id === 12 ? ["str0", "str1"] : [];
  if (id === 4 || id === 19) return ["r0", "r1", "r2"]; if (id === 6) return ["bean"]; if (id === 20 || id === 23) return ["c1", "c2"]; if (id === 3) return []; return ["bean"];
};
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const S = hookSide(f) ? SHOTS[0] : shotAt(f), id = S.id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bean") return BEAN_P; if (w === "mini") return at(GALA, ...MINI_P); if (w === "str0" || w === "mk0") return at(PAPER, -0.4, 0, 0); if (w === "str1" || w === "mk1") return at(PAPER, 0.4, 0, 0);
  const R = RSEAT[w], J = JSEAT[w]; if (R) return inBox(RIVAL, R[0], BOXW.top - 0.98 + BOXW.row2 * R[1] - (R[1] ? 0.02 : 0), -0.02 - 0.75 * R[1]); if (J) return inBox(JUDGE, J[0], BOXW.top - 0.95, -0.02); return undefined;
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.you, h: 0.09, n: 8, an: 4, sq: 0.15 }, { w: "bean", f: BEAT.built + 2, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "bean", f: BEAT.love, h: 0.08, n: 8, an: 4, sq: 0.15 },
  { w: "mk0", f: 238, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "mk1", f: 241, h: 0.05, n: 7, an: 3, sq: 0.07 }, { w: "mk0", f: 487, h: 0.05, n: 8, an: 3, sq: 0.08 }, { w: "mk1", f: 489, h: 0.06, n: 8, an: 3, sq: 0.08 }, { w: "mk0", f: 505, h: 0.04, n: 8, an: 3, sq: 0.07 }, { w: "mk1", f: 508, h: 0.06, n: 8, an: 3, sq: 0.07 },
  { w: "mini", f: 535, h: 0.06, n: 8, an: 4, sq: 0.13 }, { w: "mini", f: 583, h: 0.05, n: 7, an: 3, sq: 0.12 }, { w: "mini", f: BEAT.frameLand, h: 0.09, n: 9, an: 0, sq: 0.16 }, { w: "bean", f: 744, h: 0.05, n: 7, an: 3, sq: 0.11 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0.5, id: "seatland", in: [1] }, { f: 3, kick: 0.5, id: "backland", in: [1] }, { f: 5, kick: 0.3, id: "armland", in: [1] }, { f: BEAT.lastSlam, kick: 1.1, id: "LASTSLAM", in: [1] },
  { f: BEAT.wide, kick: 0, id: "TERRIBLE", in: [2] }, { f: BEAT.gasp, kick: 0, id: "gasp", in: [2] }, { f: BEAT.slide + 7, kick: 0.5, id: "backslides", in: [3] }, { f: BEAT.tok1, kick: 0.5, id: "tok", in: [4] }, { f: BEAT.tok2, kick: 0.5, id: "tok", in: [4] }, { f: BEAT.tok3, kick: 0.5, id: "tok", in: [4] },
  { f: BEAT.you + 8, kick: 0.4, id: "YOU", in: [5] }, { f: BEAT.love, kick: 0.3, id: "LOVE", in: [6] }, { f: BEAT.zero2, kick: 0, id: "scoreflip00", in: [6] }, { f: BEAT.blinkK1, kick: 0, id: "koalablink", in: [6] }, { f: BEAT.sun0, kick: 0, id: "sundrops", in: [7] },
  { f: BEAT.popup, kick: 0.2, id: "popup", in: [8] }, { f: BEAT.sheets, kick: 0.3, id: "sheetland", in: [8] }, { f: BEAT.sheets + 2, kick: 0.2, id: "sheetland", in: [8] }, { f: BEAT.sheets + 4, kick: 0.2, id: "sheetland", in: [8] }, { f: BEAT.fold0, kick: 0, id: "foldstart", in: [9] }, { f: BEAT.fold0 + 34, kick: 0.2, id: "packet", in: [9] },
  { f: BEAT.ugly, kick: 1.1, id: "UGLY", in: [10] }, { f: BEAT.ugly + 3, kick: 0.4, id: "uglybird", in: [10] }, { f: BEAT.ugly + 5, kick: 0.4, id: "uglyele", in: [10] }, { f: BEAT.cents + 3, kick: 0.6, id: "FIVECENTS", in: [12] }, { f: BEAT.droop, kick: 0, id: "droop", in: [12] },
  { f: BEAT.price23 + 2, kick: 1.2, id: "TWENTYTHREE", in: [14] }, { f: BEAT.roll0, kick: 0, id: "rollin", in: [15] }, { f: BEAT.rollStop, kick: 0.5, id: "rollstop", in: [15] }, { f: BEAT.frameLand, kick: 1.6, id: "MASTERPIECE", in: [17] },
  { f: BEAT.your, kick: 0.3, id: "CROWDMELTS", in: [19] }, { f: BEAT.blinkK2, kick: 0, id: "koalablink", in: [20] }, { f: BEAT.bubble, kick: 0.2, id: "happened", in: [21] }, { f: BEAT.tell, kick: 0, id: "tell", in: [21] },
  { f: BEAT.leafLand, kick: 0, id: "leaflands", in: [22] }, { f: BEAT.fall, kick: 0.5, id: "CRASH", in: [22] }, { f: BEAT.fall + 6, kick: 0.9, id: "blocksland", in: [22] }, { f: BEAT.proud, kick: 0, id: "proud", in: [22] }, { f: BEAT.blinkK3, kick: 0, id: "koalablink", in: [23] }, { f: BEAT.flip01 + 3, kick: 0.4, id: "SCORE01", in: [23] },
  { f: 844, kick: 0, id: "restack", in: [24] }, { f: 848, kick: 0.3, id: "legland", in: [24] }, { f: 850, kick: 0.3, id: "legland", in: [24] },
];

/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook" | "goo";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m); worry (px); eyeK 0..1 (the eyes GROW), pupil;
 *  goo 0..1 = MELTED (huge wet eyes, soft cheeks); tear 0..1 = a small round drop at each eye; hs = the head swells (1 = normal) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; goo: number; tear: number; hs: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, goo: 0, tear: 0, hs: 1, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;
const arms = (o: Pose, out: number, up: number) => { o.aR = [out, up]; o.aL = [out, up]; };
/** THE MELTED FACE, d frames after the melt (< 0 = not yet). dir = the side the loved thing is on */
export const melt = (o: Pose, d: number, dir: number, k = 1) => {
  if (d < 0) return; const e = whip(d, -0.6, 5, 0, 0.24) * k, g = smooth(d / 4) * k, w = Math.sin(d * 0.3);
  o.goo = Math.max(0, Math.min(1.15, e)); o.hs = 1 + 0.1 * e; o.brow = 6 + 11 * g; o.worry = 13 * g; o.bL = o.bR = 0; o.blush = 0.8 + 0.8 * g; o.cheek = 0.5 * g; o.lidL = o.lidR = 0; o.pupil = 1; o.eyeK = g; o.mouth = "goo"; o.mk = 1; o.look = [dir * 0.6 * g, 0.2 * g]; o.turn = dir * 0.2 * g; o.tilt = dir * (0.1 + 0.08 * w) * g; o.lean = dir * (0.03 + 0.03 * w) * g; o.sq += ring(d, 0, -0.12, 3.6, 0.7) + 0.02 * Math.sin(d * 0.6) * smooth((d - 6) / 4); o.shrug = 0.035 * g; arms(o, 0.03 * g, 0.04 * g); o.happy = 0;
};
/** proud as a new father: the chest out, chin up, the biggest grin */
const proud = (o: Pose, f: number, k = 1) => { o.mouth = "grin"; o.mk = 1; o.happy = 1; o.brow = 12 * k; o.sq += 0.045 * k; o.shrug = 0.03 * k; o.pitch = -0.25 * k; o.blush = 1.3; o.cheek = 0.3 * k; o.hs = 1 + 0.06 * k; o.tilt = 0.05 * Math.sin(f * 0.24) * k; o.lean = 0.025 * Math.sin(f * 0.24 - 0.5) * k; arms(o, 0.03 * k, 0.02 * k); };
const bean = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = hookSide(f) ? 1 : shotAt(f).id;
  if (id === 24 || id === 1) {      // the last frames and the hook are ONE movement
    const g = id === 24 ? f - TOTAL : f, L = BEAT.lastSlam; if (g < L) { const a = smooth((g + 9) / 4); o.mouth = "grin"; o.mk = 0.9; o.eyeK = 0.55; o.blush = 1.2; o.brow = 11; o.look = [0.8, T(g, [[-9, 0.45], [-4, -0.2], [0, 0.2], [4, -0.4], [7, 0.1]])]; o.turn = 0.24; o.tilt = 0.05 * a; o.shrug = 0.04 * a; o.sq = 0.02 * Math.sin(g * 0.9) - 0.05 * win(g, 3, 8, 3, 1); o.lean = 0.035; for (const q of [-4, 0, 3]) o.sq += ring(g, q, -0.035, 2.4, 1); arms(o, 0.03, 0.03 + 0.02 * Math.sin(g * 0.9)); o.hs = 1.03; return o; }
    const e = smooth((g - L) / 3); o.hop = 0.07 * Math.max(0, Math.sin(Math.PI * clamp01((g - L) / 8))); o.sq = ring(g, L + 8, -0.11, 3, 0.85); proud(o, g, e); o.turn = T(g, [[7, 0.24], [12, 0.04]]); return o;
  }
  if (id === 2) { proud(o, f); o.happy = f < 32 ? 1 : 0; o.look = [T(f, [[33, 0], [36, 0.8]]), 0.1]; o.turn = T(f, [[33, 0], [38, 0.25]]); o.mouth = "grin"; o.eyeK = 0.3; return o; }
  if (id === 5) {
    const Y = BEAT.you; if (f < Y) { o.mouth = "smile"; o.mk = 1; o.brow = 8; o.eyeK = 0.3; o.look = [T(f, [[100, 0.85], [104, 0]]), 0.05]; o.turn = T(f, [[100, 0.25], [105, 0]]); o.shrug = 0.05 * smooth((f - 101) / 4); return o; }
    if (f < BEAT.built) { const g = f - Y; proud(o, f, smooth((g + 1) / 2)); o.happy = f > Y + 7 ? 1 : 0; o.eyeK = 0.5; o.mouth = "grin"; return o; }
    melt(o, f - BEAT.built, 1); o.look = [T(f, [[119, 0.75], [131, 0.75], [135, 0.1]]), 0.12]; o.turn = T(f, [[119, 0.24], [131, 0.24], [136, 0.04]]); o.pitch = 0.05; return o;
  }
  if (id === 6) {
    const L = BEAT.love; if (f < L) { melt(o, 30 + f - 146, -0.3); o.look = [T(f, [[146, 0], [150, 0]]), 0.05]; o.turn = 0; o.shrug += 0.03 * smooth((f - 154) / 5); return o; }
    if (f < 175) { melt(o, 60 + f - L, 0.2); proud(o, f, 1); o.happy = f > L + 1 && f < 173 ? 1 : 0; o.goo = 0; o.eyeK = 0.5; return o; }
    o.mouth = "grin"; o.mk = 0.95; o.blush = 1.3; o.brow = T(f, [[175, 12], [180, 9]]); o.eyeK = 0.35; o.look = [T(f, [[175, 0], [178, 0.9]]), T(f, [[175, 0], [178, -0.45]])]; o.turn = T(f, [[175, 0], [180, 0.28]]); o.tilt = 0.04; o.happy = f > 184 ? 1 : 0; return o;
  }
  if (id === 7) {
    const S0 = BEAT.sun0, S1 = BEAT.sun1; o.mouth = f < S0 + 4 ? "smile" : f < 206 ? "o" : "half"; o.mk = f < 206 ? 0.5 : 1; o.look = [T(f, [[S0, 0], [S0 + 4, 0.75], [S1 - 3, 0.75], [S1 + 1, 0]]), T(f, [[S0, 0], [S0 + 4, -0.8], [S1 - 3, 0.1], [S1 + 1, 0.03]])]; o.turn = T(f, [[S0 + 1, 0], [S0 + 6, 0.28], [S1 - 3, 0.28], [S1 + 3, -0.04]]); o.brow = T(f, [[S0, 4], [S0 + 5, 13], [S1, 6]]); o.eyeK = 0.35 * win(f, S0, S1 + 2, 4, 4); o.bL = 13 * smooth((f - S1) / 4); o.lidL = o.lidR = 0.14 * smooth((f - S1) / 4); o.tilt = T(f, [[S1, 0], [S1 + 7, 0.1]]); o.lean = 0.03 * smooth((f - S1) / 8); o.sq = 0.02 * smooth((f - S1) / 6) - 0.03 * win(f, S1 - 4, S1 + 2, 3, 3); return o;
  }
  if (id === 18) { const N = WF.not, B = WF.bad; o.blush = 1.1; o.mouth = f < N ? "smile" : f < B + 10 ? "wobble" : "goo"; o.mk = 0.9; o.eyeK = 0.45; o.brow = 9; o.worry = 8 * win(f, N, 684, 4, 6); o.look = [T(f, [[644, 0.85], [650, 0.85], [654, 0], [674, 0], [678, 0.85]]), T(f, [[644, 0.15], [654, 0.02], [674, 0.02], [678, 0.2]])]; const n = win(f, N, B + 14, 3, 5); o.turn = T(f, [[644, 0.26], [650, 0.26], [654, 0], [674, 0], [679, 0.24]]) + 0.2 * n * Math.sin((f - N) * 0.62); o.tilt = 0.03 * Math.sin((f - 644) * 0.2); o.shrug = 0.03 * n; o.goo = 0.5 * smooth((f - 676) / 5); o.hs = 1 + 0.05 * smooth((f - 676) / 5); return o; }
  if (id === 21) { o.mouth = "grin"; o.mk = 0.85; o.blush = 1.1; o.brow = T(f, [[731, 5], [740, 12], [752, 6], [768, 10], [780, 6]]); o.tilt = T(f, [[731, 0], [741, -0.09], [754, 0.06], [768, 0.05], [776, -0.05]]); o.turn = 0.1 * Math.sin((f - 731) * 0.12); o.look = [0, 0.02]; o.eyeK = 0.15; o.sq = 0.012 * cycSin(f, 1); const q = smooth((f - 782) / 4); if (f > 780) { o.look = [0.85 * q, T(f, [[782, 0], [786, -0.75], [796, -0.55]])]; o.turn = 0.26 * q; o.tilt *= 1 - q; o.mouth = f < 787 ? "smile" : "o"; o.mk = f < 787 ? 0.8 : 0.35; o.eyeK = 0.15 + 0.35 * q; } return o; }
  if (id === 22) {
    const L = BEAT.leafLand, F0 = BEAT.fall, P = BEAT.proud; o.blush = 0.9; o.look = [0.85, T(f, [[797, -0.5], [L, 0.35]])]; o.turn = 0.26; o.brow = 9; o.eyeK = 0.5; o.mouth = "o"; o.mk = 0.35;
    if (f >= L && f < F0) { o.shrug = 0.05 * smooth((f - L) / 2); o.pupil = 0.85; return o; }
    if (f >= F0 && f < P) { o.shrug = 0.07; o.eyeK = 0.95; o.pupil = 0.62; o.brow = 15; o.mouth = "flat"; o.mk = 0.6; o.sq = ring(f, F0 + 1, -0.07, 2.2, 0.9); o.look = [0.85, 0.5]; return o; }
    if (f >= P) { melt(o, f - P, 0.5); const z = smooth((f - P) / 3); o.look = [0.6, 0.35]; o.turn = 0.22; o.tilt = 0.12 * z; o.mouth = "grin"; o.mk = 1; if (f > P + 3) { o.happy = 1; o.goo = 0; } o.hop = 0.05 * Math.max(0, Math.sin(Math.PI * clamp01((f - P) / 7))); } return o;
  }
  return o;
};
const mini = (f: number): Pose => {
  const p = placeOf("mini", f); if (!p) return OFF; const o = P0(p); o.blush = 1;
  if (f < 577) { const R = BEAT.roll0; if (f < R) { const w = Math.sin((f - 525) * 0.36); o.mouth = "grin"; o.mk = 1; o.happy = f < 533 ? 1 : 0; o.brow = 11; o.tilt = 0.08 * w; o.lean = 0.05 * w; o.sq = 0.03; o.eyeK = 0.3; o.shrug = 0.03; o.look = [0, 0]; arms(o, 0.04, 0.05); return o; }
    const S = BEAT.rollStop; o.look = [-0.85, 0.15]; o.turn = -0.28 * smooth((f - R) / 4); o.eyeK = 0.35 + 0.3 * smooth((f - S) / 4); o.brow = 12; o.mouth = f < S ? "o" : "wobble"; o.mk = f < S ? 0.5 : 0.8; o.worry = 9 * smooth((f - S - 2) / 5); o.lean = -0.04 * smooth((f - R) / 6); o.shrug = 0.05 * smooth((f - S) / 4); o.blush = 1.4; return o; }
  if (f < 611) { melt(o, f - 579, -1); o.look = [T(f, [[579, 0], [583, 0], [586, -0.7], [604, -0.7], [607, -0.4]]), T(f, [[600, 0.1], [606, -0.85]])]; o.mouth = f > 604 ? "o" : "goo"; o.mk = f > 604 ? 0.6 : 1; return o; }
  const L = BEAT.frameLand; if (f < L) { melt(o, 40, -1); o.look = [-0.6, -0.85]; o.mouth = "o"; o.mk = 0.7; o.shrug = 0.06; return o; }
  melt(o, f - L + 4, -1); o.tear = smooth((f - BEAT.tears + 3) / 5); o.mouth = f < BEAT.tears ? "wobble" : "goo"; o.worry = 15; o.look = [T(f, [[614, -0.75], [624, -0.75], [629, -0.1]]), 0.1]; o.turn = T(f, [[614, -0.24], [624, -0.24], [630, -0.06]]); o.shrug = 0.05 + 0.02 * Math.sin((f - 620) * 0.8); return o;
};
/** the two cool strangers */
const stranger = (w: "str0" | "str1", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), sd = w === "str0" ? 1 : -1, d = w === "str0" ? 0 : 3; o.blush = 0.35; o.lidL = o.lidR = 0.34; o.wide = 0.9; o.mouth = "flat"; o.mk = 0.8; o.brow = 2;
  if (f < 405) { o.look = [T(f, [[360, 0.2 * sd], [372 + d, 0.2 * sd], [376 + d, 0.8 * sd], [386 + d, 0.8 * sd], [390 + d, 0]]), T(f, [[360, 0.9], [372 + d, 0.9], [376 + d, 0], [405, 0]])]; o.pitch = T(f, [[360, 0.55], [372 + d, 0.55], [377 + d, 0]]); o.turn = 0.26 * o.look[0]; o.lean = sd * T(f, [[360, 0.05], [372 + d, 0.05], [378 + d, 0]]); o.bL = w === "str0" ? 12 * smooth((f - 364) / 4) : 0; o.bR = w === "str1" ? 12 * smooth((f - 367) / 4) : 0; o.mouth = f < 372 ? "flat" : f < 390 + d ? "crook" : "purse"; o.shrug = 0.06 * win(f, 392 + d, 404, 3, 4); o.tilt = sd * 0.06 * win(f, 390 + d, 408, 4, 5); return o; }
  const C = BEAT.cents; o.look = [T(f, [[405, 0], [409, 0.3 * sd], [C + 4, 0.3 * sd], [C + 8, 0]]), T(f, [[405, 0], [409, -0.85], [C + 4, -0.85], [C + 8, 0]])]; o.pitch = 0.35 * o.look[1]; o.mouth = f < C + 6 ? "purse" : "crook"; o.sq = f > C ? ring(f, C + 7 + d, -0.04, 3, 0.9) : 0; o.pitch += 0.4 * win(f, C + 8 + d, C + 15 + d, 3, 3); o.lidL = o.lidR = 0.36 + 0.3 * win(f, C + 8 + d, C + 16 + d, 3, 4); return o;
};
/** the two makers */
const maker = (w: "mk0" | "mk1", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), sd = w === "mk0" ? 1 : -1, d = w === "mk0" ? 0 : 3, id = shotAt(f).id; o.blush = 1;
  if (id === 8) { o.look = [T(f, [[227, -0.6 * sd], [233, -0.8 * sd], [243 + d, -0.5 * sd], [248 + d, 0.2 * sd]]), T(f, [[227, -0.7], [236, -0.5], [241, 0.6], [250, 0.85]])]; o.pitch = 0.4 * o.look[1]; o.turn = 0.28 * o.look[0]; o.mouth = "o"; o.mk = 0.6; o.eyeK = 0.5; o.brow = 12; return o; }
  if (id === 9) { const c = Math.sin((f - 261) * 0.42 + d); o.look = [0.25 * sd, 0.9]; o.pitch = 0.45; o.brow = 2; o.mouth = f < 296 ? "purse" : "grin"; o.mk = 0.85; o.cheek = 0.2; o.lean = 0.035 * c; o.tilt = -0.05 * c; o.sq = 0.02 * Math.sin((f - 261) * 0.84 + d); arms(o, 0.035, 0.035 + 0.025 * c); if (f > 299) { const z = smooth((f - 299 - d) / 4); o.pitch = 0.45 * (1 - z); o.look = [0.6 * sd * z, 0.9 * (1 - z)]; o.brow = 2 + 9 * z; o.turn = 0.22 * sd * z; o.sq += 0.04 * z; if (f > 311) o.happy = 1; } return o; }
  if (id === 10) { const U = BEAT.ugly + 1 + d, z = smooth((f - U) / 3), q = smooth((f - U - 11) / 4); o.mouth = f < U ? "grin" : f < U + 11 ? "o" : "wobble"; o.mk = 0.8; o.look = [0, f < U ? 0.8 : 0.75 * (1 - q) + 0.7 * sd * 0]; if (f > U + 11) o.look = [0.7 * sd * q, 0.15]; o.turn = 0.2 * sd * q; o.eyeK = 0.2 + 0.7 * z * (1 - 0.5 * q); o.brow = 6 + 9 * z; o.pitch = 0.3 * (1 - z); o.sq = 0.03 * Math.sin(f * 0.7 + d) * (1 - z) + 0.05 * win(f, U, U + 9, 2, 4); o.shrug = 0.06 * z; o.lean = -0.03 * sd * z; return o; }
  if (id === 13) { const M = 449 + d; o.mouth = "o"; o.mk = 0.5; o.brow = 12; o.eyeK = 0.4; o.look = [0, 0.6]; melt(o, f - M, sd * 0.5); if (f >= M) { o.look = [0.35 * sd, T(f, [[449, 0.7], [466, 0.7], [472, 0]])]; o.pitch = 0.2; } return o; }
  const C = BEAT.price23; if (f < C) { melt(o, 40, sd * 0.4); o.look = [0, -0.7]; o.mouth = "o"; o.mk = 0.7; return o; } proud(o, f + 5 * d); o.happy = f > C + 4 && (f < 510 + d || f > 516 + d) ? 1 : 0; o.eyeK = 0.5; if (!o.happy) o.look = [0, 0.6]; return o;
};
/** the snooty rivals and the crowd: they sneer, they gasp, they follow the wobble ... they melt */
const guest = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const id = shotAt(f).id, n = FOLKS.indexOf(w), h = (q: number) => hash2(n + 3, q), o = P0(p), riv = w[0] === "r"; o.lean = 0.012 * cycSin(f, 0.5, h(1)); o.tilt = 0.02 * cycSin(f, 0.5, h(2)); o.blush = 0.6;
  if (id === 4) { const q = wobbleAt(f - 1) / 0.15, g = smooth((f - BEAT.tok1 + 2 - 3 * h(3)) / 3); o.look = [0.85 * q, 0.75]; o.turn = 0.3 * q; o.lean = 0.06 * q; o.tilt = 0.08 * q; o.pitch = 0.2; o.mouth = riv ? (f < BEAT.tok1 ? "frown" : f < 95 ? "o" : "wobble") : "o"; o.mk = 0.35 + 0.4 * g; o.eyeK = 0.15 + 0.6 * g; o.brow = 3 + 10 * g; o.lidL = o.lidR = riv ? 0.35 * (1 - g) : 0; o.shrug = 0.05 * g; return o; }
  if (id === 19) { const M = BEAT.your + 4 * h(4); if (f < M) { o.lidL = o.lidR = riv ? 0.3 : 0.12; o.mouth = riv ? "frown" : "flat"; o.mk = 0.7; o.look = [0, 0.7]; o.pitch = 0.2; o.brow = 2; return o; } melt(o, f - M, w === "r1" ? 0 : h(5) > 0.5 ? 0.5 : -0.5); o.look = [0.2 * (h(6) - 0.5), 0.5]; o.tilt = 0.12 * Math.sin((f - M) * 0.3 + n); o.happy = h(7) > 0.72 && f > M + 7 ? 1 : 0; if (o.happy) o.goo = 0; return o; }
  if (id === 20) { melt(o, 20 + f - 710 + 4 * h(4), h(5) > 0.5 ? 0.5 : -0.5); o.look = [w === "c0" || w === "c1" ? 0.4 : -0.4, 0.4]; o.hop = 0.035 * Math.abs(Math.sin(f * 0.3 + n)); if (h(7) > 0.6) { o.happy = 1; o.goo = 0; o.mouth = "grin"; } return o; }
  if (id === 23) { const z = smooth((f - BEAT.flip01 - 2 - h(4)) / 2); o.look = [w === "c0" || w === "c1" ? 0.5 : -0.5, -0.3]; o.eyeK = 0.4 + 0.5 * z; o.brow = 8 + 8 * z; o.mouth = "o"; o.mk = 0.4 + 0.5 * z; o.hop = 0.05 * Math.max(0, Math.sin(Math.PI * clamp01((f - BEAT.flip01 - 2) / 6))); return o; }
  // beside the judge while BEAN loves his chair
  o.look = [w === "c1" ? -0.5 : -0.7, 0.55]; o.turn = -0.2; o.mouth = h(5) > 0.5 ? "crook" : "flat"; o.mk = 0.7; o.bL = 9; o.lidL = o.lidR = 0.2; return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [20, 41, 103, 142, 152, 182, 214, 223, 657, 672, 736, 749, 763, 777], mini: [531, 551, 570, 590, 600, 634, 641], str0: [380, 412], str1: [369, 413], mk0: [232, 285, 474, 480], mk1: [234, 281, 467, 481] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? bean(f) : who === "mini" ? mini(f) : who === "str0" || who === "str1" ? stranger(who, f) : who === "mk0" || who === "mk1" ? maker(who, f) : guest(who, f); if (!o.on) return o;
  if (!hookSide(f)) for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f), q = f >= a && f < b ? hopA(f, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? [692 + 2 * (FOLKS.indexOf(who) % 2), 714 + 4 * (FOLKS.indexOf(who) % 4)]) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  if (!(f >= BEAT.leafLand && f < BEAT.proud)) o.sq += 0.006 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.215, 0.058], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [734, 795], TELL_WIN: [number, number] = [766, 795];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 1, BEAT.labelsOff, 4), bob: f > 773 && f < 795 ? Math.abs(Math.sin(((f - 773) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const BT_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", gold: "#ffc23a", goldDk: "#c87a1e", goldHi: "#fff0a0",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};
/** confetti + paper scraps */
export const CONF = ["#ff4f86", "#ff8a3a", "#ffd23c", "#5fd86a", "#2fd0d8", "#5a8cff", "#b06aff", "#ffffff"];

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; the king's head = 0.506 m: 1.8 = 28 %, 1.33 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const KY = HEAD_Y * SIZE.bean, A = (x: number, z = 0): V3 => at(ARENA, x, 0, z), P = (x: number, z = 0): V3 => at(PAPER, x, 0, z), G = (x: number, z = 0): V3 => at(GALA, x, 0, z);
const HOOK: CK[] = [FR(-60, A(0.03), 1.42, 0.56, 40, 0, { hy: KY, cy: 1.66 }), FR(60, A(0.03), 1.42, 0.56, 40, 0, { hy: KY, cy: 1.66, ease: "lin" })];
const JD: V3 = inBox(JUDGE, 0, 0, 0), RV: V3 = inBox(RIVAL, 0, 0, 0); void RV;
export const CAMS: Record<number, CK[]> = {
  1: HOOK,
  2: [FR(25, A(0.42), 3.3, 0.66, 40, 0, { hy: KY, cy: 1.35 }), FR(46, A(0.42), 3.12, 0.66, 40, 0, { hy: KY, cy: 1.35, ease: "push" })],
  3: [FR(46, [CH.p[0], 0, CH.p[2]], 1.5, 0.52, 40, 10, { hy: 1.4, cy: 1.5 }), FR(73, [CH.p[0], 0, CH.p[2]], 1.36, 0.52, 40, 4, { hy: 1.4, cy: 1.5, ease: "push" })],
  4: [FR(73, [CH.p[0], 0, CH.p[2]], 1.62, 0.54, 40, -60, { hy: 1.4, cy: 1.35 }), FR(100, [CH.p[0], 0, CH.p[2]], 1.56, 0.54, 40, -60, { hy: 1.4, cy: 1.35, ease: "push" })],
  5: [FR(100, A(-0.02), 1.38, 0.47, 40, -4, { hy: KY, cy: 1.5 }), FR(146, A(-0.04), 1.27, 0.47, 40, -2, { hy: KY, cy: 1.5, ease: "push" })],
  6: [FR(146, A(-0.13, -0.25), 1.52, 0.54, 40, 58, { hy: KY, cy: 0.96 }), FR(188, A(-0.13, -0.25), 1.46, 0.54, 40, 58, { hy: KY, cy: 0.96, ease: "push" })],
  7: [FR(188, A(0.1), 1.84, 0.5, 40, 0, { hy: KY, cy: 1.62 }), FR(227, A(0.1), 1.74, 0.5, 40, 0, { hy: KY, cy: 1.62, ease: "push" })],
  8: [FR(227, P(0), 1.86, 0.44, 40, 0, { cy: 1.5 }), FR(261, P(0), 1.74, 0.44, 40, 0, { cy: 1.5, ease: "push" })],
  9: [FR(261, P(0), 1.72, 0.4, 40, 4, { cy: 1.5 }), FR(321, P(0), 1.62, 0.4, 40, 0, { cy: 1.5, ease: "push" })],
  10: [FR(321, P(0, BZ), 1.42, 0.65, 40, 0, { hy: 0.72, cy: 1.2 }), FR(336, P(0, BZ), 1.42, 0.65, 40, 0, { hy: 0.72, cy: 1.2, ease: "push" }), FR(360, P(0, BZ), 1.5, 0.65, 40, 0, { hy: 0.72, cy: 1.2, ease: "hit" })],
  11: [FR(360, P(0), 1.54, 0.5, 40, -5, { cy: 1.4 }), FR(405, P(0), 1.45, 0.5, 40, 0, { cy: 1.4, ease: "push" })],
  12: [FR(405, P(0), 1.84, 0.44, 40, 0, { cy: 1.45 }), FR(441, P(0), 1.76, 0.44, 40, 0, { cy: 1.45, ease: "push" })],
  13: [FR(441, P(0), 1.66, 0.39, 40, 4, { cy: 1.5 }), FR(484, P(0), 1.58, 0.39, 40, 1, { cy: 1.5, ease: "push" })],
  14: [FR(484, P(0), 1.84, 0.44, 40, 0, { cy: 1.45 }), FR(525, P(0), 1.76, 0.44, 40, 0, { cy: 1.45, ease: "push" })],
  15: [FR(525, G(0), 1.84, 0.54, 40, 0, { hy: KY, cy: 1.6 }), FR(577, G(0), 1.72, 0.54, 40, 0, { hy: KY, cy: 1.6, ease: "push" })],
  16: [FR(577, G(0.02), 1.46, 0.5, 40, 3, { hy: KY, cy: 1.5 }), FR(611, G(0.03), 1.38, 0.5, 40, 3, { hy: KY, cy: 1.5, ease: "push" })],
  17: [FR(611, G(-0.06), 1.84, 0.54, 40, 0, { hy: KY, cy: 1.6 }), FR(644, G(-0.05), 1.76, 0.54, 40, 0, { hy: KY, cy: 1.6, ease: "push" })],
  18: [FR(644, A(0.03), 1.56, 0.5, 40, 0, { hy: KY, cy: 2.05 }), FR(689, A(0.03), 1.46, 0.5, 40, 0, { hy: KY, cy: 2.05, ease: "push" })],
  19: [FR(689, [CH.p[0], 0, CH.p[2]], 1.62, 0.54, 40, -60, { hy: 1.4, cy: 1.35 }), FR(710, [CH.p[0], 0, CH.p[2]], 1.56, 0.54, 40, -60, { hy: 1.4, cy: 1.35, ease: "push" })],
  20: [FR(710, JD, 3.1, 0.54, 40, 48, { hy: 2.5, cy: 2.3 }), FR(731, JD, 3.0, 0.54, 40, 48, { hy: 2.5, cy: 2.3, ease: "push" })],
  21: [FR(731, A(0.1), 1.8, 0.55, 40, 0, { hy: KY, cy: 2.05 }), FR(797, A(0.1), 1.72, 0.55, 40, 0, { hy: KY, cy: 2.05, ease: "push" })],
  22: [FR(797, A(0.03), 1.52, 0.57, 40, 0, { hy: KY, cy: 2.05 }), FR(828, A(0.03), 1.42, 0.57, 40, 0, { hy: KY, cy: 2.05, ease: "push" })],
  23: [FR(828, JD, 1.9, 0.5, 40, 48, { hy: 2.55, cy: 2.3 }), FR(843, JD, 1.84, 0.5, 40, 48, { hy: 2.55, cy: 2.3, ease: "push" })],
  24: [{ ...HOOK[0], f: 843 }, { ...HOOK[1], f: 852 }],
};
const mix3 = mix;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => camKey(CAMS[id], f);
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)), [a, b] = id === 1 ? [-60, SHOTS[0].b] : [SHOTS[id - 1].a, SHOTS[id - 1].b]; let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.kick && e.in.includes(id) && d >= 0 && d < 10 && e.f >= a && e.f < b) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1]; if (id === 20 || id === 23) return { cInf: 0.0008, focus: at(JD, 0, 2.4, 0) }; if (id === 4 || id === 19) return { cInf: 0.0003, focus: inBox(RIVAL, 0, 2.4, 0.5) }; if (id === 3) return { cInf: 0.001, focus: at(CH.p, 0, 0.4, 0) }; if (id === 6) return { cInf: 0.0003, focus: [BEAN_P[0], 1.4, BEAN_P[2]] };
  if (id === 10) return { cInf: 0.0012, focus: at(PAPER, 0, 0.7, BZ) }; const O = s.place === "gala" ? GALA : s.place === "paper" ? PAPER : ARENA; return { cInf: id === 2 ? 0.0002 : 0.0007, focus: at(O, 0, 1.4, 0) };
};
