// "Snow EATS sound" (SnowShort). Bean Stories short, timed to words.ts. TOTAL 660 frames (22.0 s); the mix is exactly MIX_SAMPLES = 1056000 samples at 48 kHz.
//
// THE PICTURE IDEA: SNOW IS A GIANT, POLITE NOISE EATER. The fresh cover of the village is one enormous, broad, flat, friendly creature that quietly swallows every noise. NOISES are visible: broad square blocks with faces
//   (HEY!, HONK!, DING!, BOOM!). RUNNING JOKE: the MARMOT, the town crier, is never heard. Inside the snow: a crystal hotel full of AIR, where noises get lost and fall asleep. It melts, freezes, the holes slam shut, and everything bounces back.
// ONE TABLE: SHOTS / CUTS / BEAT, snowAt, marAt, blocksAt, airsAt, shutAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/snow/cues.mjs [out.json]`.
// PLACES (metres along x): see PL. SAFETY + gates: projects/snow-short/SNOW_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 660;
export const MIX_SAMPLES = 1056000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm evening sky */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["SNOW", false]], 118], [[["EATS SOUND", true]], 106]];
export const HOOK_OUT = 108, HOOK_TOP = 0.124, HOOK_X = 0.5, HOOK_BACK = 652;
export const HOOK_PULSE = [21];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 660 frames = 60 beats of 11 frames; beat k starts at sample k * 17600 */
export const BEATS = 60, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  callHook: 657, plop1: 20, honk: 33, honkIn: 44, ding: 38, dingIn: 51, try3: 60, drop3: 69, silent: WF.silent, flake: 75,
  peek: 86, eyes: WF.snow, roof: 107, gulp: 117, burp: 124,
  dive: 147, inside: 165, air: 171, holes: WF.holes, lights: 196,
  land9: 225, pumps: [227, 233] as const, crouch9: 236, jump9: 241, fall: 246, cushion: 267, turn1: 274, lost: WF.lost, small: 298, sleep: 315, dorm: 318, out: WF.out,
  sun: 346, melts: WF.melts, night: 384, freeze: WF.freezes, stiff: 398, slam0: 419, slam: WF.slam, slamEnd: 440, shut: 447,
  morning: 461, slide: 463, slideStop: 479, tink: [485, 492, 497] as const, calls: [499, 506, 511] as const, hits: [518, 520, 523, 526, 530, 533] as const, capOff: 521, capOn: 538,
  tuck: 546, tucked: 561, wiggle: 570, swell: 583, swollen: 599, full: WF.full2, nods: [611, 622] as const,
  slip: 633, joy: 637, eaten: 646, bubble: 634, bubbleOff: 652, home: 650, endF: TOTAL,
} as const;

export type Look = "blue" | "hush" | "inn" | "amber" | "dim" | "melt" | "night" | "frost" | "morn" | "dusk";
export type Place = "sq" | "wide" | "roofs" | "cut" | "hall" | "grid" | "shaft" | "dorm" | "melt" | "gate" | "ice" | "bounce" | "tuck" | "full";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 29, "blue", "sq"),         // THE HOOK: the crier calls with all he has ... plop
  S(2, 29, 57, "blue", "wide"),      // the whole world: HONK! and DING! go the same way
  S(3, 57, 82, "hush", "sq"),        // SILENT: the loudest thing is one square flake
  S(4, 82, 104, "blue", "sq"),       // Because snow ... two square eyes open
  S(5, 104, 131, "blue", "roofs"),   // EATS sound: BOOM! thunders over the roofs, gulp
  S(6, 131, 165, "blue", "cut"),     // fresh snow cut open: down through the cover
  S(7, 165, 192, "inn", "hall"),     // mostly AIR: the hotel, 90 % air
  S(8, 192, 221, "inn", "grid"),     // tiny HOLES
  S(9, 221, 246, "blue", "roofs"),   // a loud noise on the diving board
  S(10, 246, 274, "inn", "shaft"),   // dives in, floor after floor
  S(11, 274, 304, "inn", "grid"),    // LOST: OUT that way, OUT the other way
  S(12, 304, 340, "amber", "dorm"),  // never comes OUT: the dormitory of the noises
  S(13, 340, 369, "melt", "melt"),   // but then the sun
  S(14, 369, 410, "melt", "melt"),   // melts ... and FREEZES
  S(15, 410, 444, "frost", "grid"),  // the holes SLAM
  S(16, 444, 461, "frost", "gate"),  // shut
  S(17, 461, 498, "morn", "ice"),    // an icy WALL
  S(18, 498, 516, "morn", "bounce"), // every noise ...
  S(19, 516, 542, "morn", "bounce"), // ... BACK
  S(20, 542, 581, "dusk", "tuck"),   // so winter isn't quiet: the noises get tucked in
  S(21, 581, 630, "dusk", "full"),   // it just has its mouth FULL
  S(22, 630, TOTAL, "blue", "sq"),   // THE LAST LAUGH: one tiny HEY! ... gone; he fills his chest again = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81): the dark front of the rail stands there in every shot */
export const CAP = 0.784;
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CAP]);
export const CAP_X: [number, number, number][] = [];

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
/** piecewise LINEAR keys */
export const l1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); } return K[K.length - 1][1]; };
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** the same as a swing that starts from rest */
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** true in the hook (the film cuts straight back to frame 0: no run-up) */
export const C0 = 0, hookSide = (_f: number) => false;
export const clockOf = (f: number) => f;
/** hook clock -> film frame */
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f */
export const cutAt = (f: number, _id?: number): [number, number] => { if (hookSide(f)) return [C0, SHOTS[0].b]; const s = shotAt(f); return [s.a, s.b]; };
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
/** a thing that pops up at f0 (0 .. 1.2 .. 1) */
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 0.5, 0], [f0 + d * 0.5, 1.18], [f0 + d * 0.8, 0.95], [f0 + d, 1]]));
/** cheap repeatable steps */
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** a plain jump arc from f0 (n frames, h high) with a crouch before and a squash after: [height, squash] */
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };

/** a smooth curve through keys [frame, x, y, z, size] (no stop at the keys) */
export const crv = (f: number, K: number[][]): number[] => {
  if (f <= K[0][0]) return K[0].slice(1); const n = K.length; if (f >= K[n - 1][0]) return K[n - 1].slice(1); let i = 0; while (f >= K[i + 1][0]) i++;
  const A = K[i], B = K[i + 1], P = K[Math.max(0, i - 1)], Q = K[Math.min(n - 1, i + 2)], d = B[0] - A[0], u = (f - A[0]) / d;
  return A.slice(1).map((v, j) => { const b = B[j + 1], m0 = i ? ((b - P[j + 1]) / (B[0] - P[0])) * d : b - v, m1 = i < n - 2 ? ((Q[j + 1] - v) / (Q[0] - A[0])) * d : b - v, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * b + (u3 - u2) * m1; });
};
/** bounces: arcs between the hits [frame, x, y, z], h = height of the arc after each hit */
export const arcs = (f: number, K: number[][], h: number[]): V3 => { const n = K.length; if (f <= K[0][0]) return [K[0][1], K[0][2], K[0][3]]; if (f >= K[n - 1][0]) return [K[n - 1][1], K[n - 1][2], K[n - 1][3]]; let i = 0; while (f >= K[i + 1][0]) i++; const A = K[i], B = K[i + 1], u = (f - A[0]) / (B[0] - A[0]); return [A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u + 4 * h[i] * u * (1 - u), A[3] + (B[3] - A[3]) * u]; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
const PN: Place[] = ["sq", "wide", "roofs", "cut", "hall", "grid", "shaft", "dorm", "melt", "gate", "ice", "bounce", "tuck", "full"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 30, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z: number) => at(PL[p], x, y, z);
/** the crystal wall: pitch of the square passages, half opening; rows from the floor up */
export const GR = { p: 0.46, h: 0.19, y0: 0.35, cols: 4, r0: -2, r1: 7 };
export const cellAt = (i: number, j: number): [number, number] => [i * GR.p, GR.y0 + j * GR.p];
/** the dormitory cells */
export const DO = { p: 0.72, h: 0.31, y0: 0.62 };
/** the shaft: where the floors are now (they come up from below; the cushion arrives with the last one) */
export const SHAFT_V = 0.095, shaftY = (f: number) => (f < BEAT.cushion ? -SHAFT_V * (BEAT.cushion - f) : 0);
/** the seed of the hour: g runs through frame 0 (the last frames of the film are the first call) */
const loopG = (f: number) => (f > 600 ? f - TOTAL : f);

// ================================================================ THE NOISES ================================================================
export type Kind = "hey" | "honk" | "ding" | "boom" | "lost";
export type NMouth = "o" | "grin" | "flat" | "wobble" | "bliss" | "smile";
/** p = its middle, s = its width (m); vol 1 = loud .. 0 = worn out and pale */
export type Noise = { k: Kind; p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; brow: number; mouth: NMouth; vol: number; happy: number; key: string };
const N0 = (key: string, k: Kind, p: V3, s: number, o: Partial<Noise> = {}): Noise => ({ key, k, p, s, sq: 0, roll: 0, look: [0, 0], lid: 0, brow: 0, mouth: "o", vol: 1, happy: 0, ...o });
/** one flight: keys [frame, x, y, z, size] */
const fly = (out: Noise[], f: number, pl: Place, key: string, k: Kind, K: number[][], o: Partial<Noise> = {}, spin = 0.05) => { if (f < K[0][0] || f >= K[K.length - 1][0]) return; const v = crv(f, K), v1 = crv(f + 0.5, K), dy = (v1[1] - v[1]) * 2; if (v[3] < 0.03) return; out.push(N0(key, k, at0(pl, v[0], v[1], v[2]), v[3], { sq: Math.max(-0.12, Math.min(0.2, Math.abs(dy) * 1.1 - 0.03)), roll: spin * Math.sin((f - K[0][0]) * 0.35), look: [0, dy < -0.03 ? 0.75 : dy > 0.03 ? -0.6 : 0], ...o })); };
export const blocksAt = (f: number): Noise[] => {
  const id = shotAt(f).id, out: Noise[] = [], g = loopG(f);
  if (id === 1 || (id === 22 && g > -9)) { // THE HOOK: out of his mouth, up in front of the sky, and down into the snow
    const K = [[-6, 0.06, 1.16, 0.06, 0.02], [-3, 0.07, 1.4, 0.1, 0.22], [0, 0.11, 1.63, 0.1, 0.33], [5, 0.09, 1.65, 0.1, 0.34], [10, 0.06, 1.61, 0.12, 0.32], [15, 0.03, 1.32, 0.2, 0.27], [19, 0.0, 0.93, 0.26, 0.25], [24, 0.0, 0.5, 0.26, 0.24], [25, 0, 0.45, 0.26, 0.24]];
    if (g >= -6 && g < 25) { const v = crv(g, K), dy = (crv(g + 0.5, K)[1] - v[1]) * 2; if (v[3] > 0.03) out.push(N0("hey", "hey", at0("sq", v[0], v[1], v[2]), v[3], { sq: Math.max(-0.1, Math.min(0.17, Math.abs(dy) * 1.2 - 0.04)), roll: -0.1 + 0.02 * g, look: g < 9 ? [T(g, [[-3, 0], [2, 0], [4, -0.7], [8, -0.7]]), -0.1] : [0, 0.8], mouth: g < 8 ? "grin" : "o", brow: g < 8 ? 0.4 : 1.4, happy: 0 })); }
  }
  if (id === 2) {
    fly(out, f, "wide", "honk2", "honk", [[32, 0.42, 0.62, -0.86, 0.05], [35, 0.3, 0.95, -0.8, 0.34], [38, 0.18, 1.24, -0.7, 0.42], [41, 0.1, 1.1, -0.6, 0.42], [44, 0.06, 0.66, -0.56, 0.42], [48, 0.05, 0.12, -0.56, 0.4]], { mouth: "grin" });
    fly(out, f, "wide", "ding2", "ding", [[37, 0.22, 1.42, -2.3, 0.12], [41, 0.42, 1.62, -1.6, 0.4], [45, 0.34, 1.46, -0.9, 0.42], [48, 0.18, 1.06, -0.58, 0.38], [51, 0.1, 0.62, -0.56, 0.36], [55, 0.08, 0.1, -0.56, 0.34]], { mouth: "o" });
  }
  if (id === 3) fly(out, f, "sq", "hey3", "hey", [[59, 0.06, 1.12, 0.06, 0.03], [62, 0.05, 1.32, 0.16, 0.24], [64, 0.02, 1.38, 0.2, 0.25], [66, 0.0, 1.28, 0.24, 0.25], [69, 0, 0.92, 0.26, 0.24], [73, 0, 0.45, 0.26, 0.23]], { mouth: "o", brow: 1.3 });
  if (id === 5) { const K = [[103, 1.72, 1.72, -0.62, 0.98], [107, 0.92, 1.48, -0.62, 0.98], [111, 0.3, 1.86, -0.6, 0.99], [114, 0.03, 1.55, -0.57, 0.98], [117, 0, 0.92, -0.56, 0.96], [121, 0, 0.1, -0.56, 0.94]]; if (f < 121) { const v = crv(f, K); out.push(N0("boom", "boom", at0("roofs", v[0], v[1], v[2]), v[3], { sq: ring(f, 107, -0.12, 3, 0.9) + (f > 113 ? 0.08 : 0), roll: T(f, [[104, 0.12], [107, 0], [111, -0.1], [115, 0]]), look: [f < 112 ? -0.6 : 0, f < 112 ? 0.1 : 0.75], mouth: f < 113 ? "grin" : "o", brow: f < 113 ? -0.6 : 1.3 })); } }
  if (id === 9) { // the loudest guest on the diving board
    const P = BEAT.pumps, y0 = 1.245, h = f < BEAT.land9 ? 0.55 * (1 - ((f - 219) / 6) ** 2) : f < BEAT.jump9 ? 0 : 0.62 * (1 - ((f - 246) / 5.4) ** 2), cr = smooth((f - BEAT.crouch9) / 4) * (f < BEAT.jump9 ? 1 : 0), pm = P.reduce((a, p) => a + (f >= p ? 0.17 * Math.exp(-(f - p) / 2.6) * Math.cos((f - p) * 0.9) : 0), 0);
    out.push(N0("honk9", "honk", at0("roofs", 0.34, y0 + Math.max(0, h) - 0.03 * cr, -0.55), 0.68 * (1 + 0.35 * Math.max(0, pm)), { sq: (f < 225 ? 0.1 : ring(f, 225, -0.17, 3, 0.9)) + pm - 0.2 * cr + (f >= 241 ? 0.16 * Math.exp(-(f - 241) / 4) : 0), roll: f > 240 ? -0.05 * (f - 240) : 0.02 * Math.sin(f * 0.6), look: f < 226 ? [0, 0.6] : f < 236 ? [T(f, [[229, 0], [231, -0.8], [234, -0.8], [236, 0]]), 0] : [0, 0.75], mouth: P.some((p) => f >= p && f < p + 4) ? "o" : "grin", lid: f > 228 && f < 236 ? 0.32 : 0, brow: -0.5 })); }
  if (id === 10) { const l = f - BEAT.cushion; out.push(N0("honk10", "honk", at0("shaft", l < 0 ? 0.03 * Math.sin(f * 0.5) : 0, 1.16 + (l < 0 ? 0.05 * Math.sin(f * 0.33) : 0.02 * ring(f, BEAT.cushion, 1, 4, 0.9)), 0.1), 0.62, { sq: l < 0 ? 0.08 + 0.03 * Math.sin(f * 0.9) : ring(f, BEAT.cushion, -0.24, 4, 0.85), roll: l < 0 ? 0.17 * Math.sin((f - 246) * 0.36 + 0.4) : 0, look: l < 0 ? [T(f, [[246, 0], [250, 0], [252, 0.85], [256, 0.85], [258, -0.85], [263, -0.85], [265, 0]]), 0.5] : [T(f, [[267, 0], [270, 0], [272, 0.8]]), 0], mouth: l < 0 ? "o" : "wobble", brow: 1.2, vol: 0.92 })); }
  if (id === 11) { // round every corner, smaller and quieter
    const [, y3] = cellAt(0, 3), [, y2] = cellAt(0, 2), [, y1] = cellAt(0, 1), hopY = (k: number) => 0.02 * Math.abs(Math.sin(f * k));
    if (f < 283) out.push(N0("lost", "lost", at0("grid", k1(f, [[274, -0.5], [277, -0.4], [282, 0.72]]), y3 - 0.03 + hopY(0.7), -0.34), 0.42, { look: [0.8, 0], mouth: "wobble", brow: 1, vol: 0.8, roll: 0.06 * Math.sin(f * 0.9) }));
    else if (f < 296) out.push(N0("lost", "lost", at0("grid", f < 288 ? 0.5 - 0.5 * smooth((f - 283) / 4) : -0.62 * smooth((f - 292.5) / 3.5), y2 - 0.035 + hopY(0.7) * (f < 287 || f > 292 ? 1 : 0), -0.34), 0.36, { look: [T(f, [[283, -0.8], [286, -0.8], [287.5, 0.85], [289.5, 0.85], [291, -0.85], [296, -0.85]]), 0], mouth: "wobble", brow: 1.6, vol: 0.55, sq: ring(f, 287, 0.07, 3, 0.9) }));
    else out.push(N0("lost", "lost", at0("grid", -0.62 + 0.62 * smooth((f - 296) / 4.5), y1 - 0.05 + hopY(0.8) * (f < 300 ? 1 : 0), -0.34), 0.29, { look: f < 301 ? [0.7, 0] : [0, 0], mouth: "flat", brow: 1.2, vol: 0.32, lid: 0.35 * smooth((f - 298) / 4), sq: -0.07 * smooth((f - 300) / 3) })); }
  if (id === 12) { // the dormitory
    const L: [number, number, Kind][] = [[-1, 0, "ding"], [0, 0, "hey"], [1, 0, "boom"], [-1, 1, "hey"], [0, 1, "honk"], [1, 1, "ding"], [-1, 2, "boom"], [0, 2, "ding"], [1, 2, "hey"], [0, 3, "hey"], [1, 3, "ding"]];
    for (const [i, j, k] of L) { const me = i === 0 && j === 1, br = 0.035 * Math.sin((f - 304) * 0.24 + i * 1.7 + j * 2.3), x = i * DO.p, y = DO.y0 + j * DO.p; if (!me && f < BEAT.dorm - 1) continue; const l = me ? T(f, [[304, 0.35], [307, 0.6], [309, 0.3], [BEAT.sleep, 1]]) : 1, op = me ? lidEnv(f, 331, 2, 2, 2) : 0, sz = me ? T(f, [[304, 0.4], [330, 0.38]]) : 0.38; out.push(N0(`dorm${i}${j}`, k, at0("dorm", x, y - 0.115 + 0.43 * sz * (1 + br), -0.2), sz, { sq: br, roll: me ? 0.05 * Math.sin((f - 304) * 0.3) * (1 - smooth((f - 312) / 5)) : 0, lid: Math.max(0, l - 0.55 * op), look: [0, 0], mouth: me && f < 312 ? "wobble" : "bliss", vol: 0.42, brow: 0.2 })); } }
  if (id === 17) { const [a, b, c] = BEAT.tink; if (f >= 477) { const p = arcs(f, [[477, 0.02, 2.4, 0.34], [a, 0.02, 1.05, 0.34], [b, 0.02, 1.05, 0.34], [c, 0.02, 1.05, 0.34], [502, 0.02, 1.05, 0.34]], [0.35, 0.42, 0.17, 0.05]); out.push(N0("tink", "ding", at0("ice", ...p), 0.24, { sq: [a, b, c].reduce((q, e) => q + ring(f, e, -0.2, 2.4, 1), 0) + 0.04, look: [0, f < a ? 0.7 : 0], mouth: f < a ? "smile" : "o", brow: f < a ? 0 : 1.4, roll: 0.08 * Math.sin(f * 0.6) })); } }
  if (id === 18) { const z = -0.46, [c1, c2, c3] = BEAT.calls, Q: [string, Kind, number, number[][], number[]][] = [["b1", "hey", 0.34, [[c1, 0.02, 0.62, z], [503, -0.06, 1.0, z], [508, 0.42, 1.92, z], [513, -0.02, 1.0, z], [518, -0.2, 2.2, z]], [0.05, 0.1, 0.3, 0.1]], ["b2", "honk", 0.36, [[502, -0.1, 2.7, z], [507, 0.36, 1.02, z], [512, 0.98, 1.95, z], [518, 0.6, 1.0, z]], [0, 0.2, 0.3]], ["b3", "hey", 0.34, [[c2, 0.03, 0.62, z], [509, 0.88, 1.0, z], [514, 0.5, 2.0, z], [519, 0.2, 1.0, z]], [0.06, 0.1, 0.3]], ["b4", "ding", 0.36, [[508, 0.95, 2.6, z], [512, 0.12, 1.98, z], [517, 0.5, 1.0, z]], [0, 0.18]], ["b5", "hey", 0.33, [[c3, 0.02, 0.62, z], [514, 0.2, 1.0, z], [519, 0.75, 2.0, z]], [0.05, 0.1]]];
    for (const [key, k, s, K, h] of Q) { if (f < K[0][0]) continue; const p = arcs(f, K, h), gr = key === "b2" || key === "b4" ? 1 : smooth((f - K[0][0] + 0.6) / 2); if (gr < 0.12) continue; out.push(N0(key, k, at0("bounce", ...p), s * gr, { sq: K.reduce((a, e) => a + (e[0] > K[0][0] ? ring(f, e[0], -0.2, 2.4, 1) : 0), 0) + 0.05, roll: 0.22 * Math.sin(f * 0.4 + s * 40), mouth: "o", brow: 1, look: [0, 0] })); } }
  if (id === 19) { const Z = -0.12, H = BEAT.hits, Q: [Kind, number, number, number, number, number][] = [["honk", 0.78, 0.58, 0.37, H[0], 1], ["hey", 0.78, 0.902, 0.36, H[1], 1], ["ding", 0.79, 1.22, 0.35, H[2], 1], ["boom", 0.19, 1.51, 0.5, H[3], 1], ["hey", 0.78, 1.53, 0.34, H[4], 1], ["ding", 0.2, 1.88, 0.33, H[5], 1]];
    Q.forEach(([k, x, y, s, b, sd], i) => { const n = 7, u = (f - b + n) / n; if (u <= 0 && b - n >= 516) return; const e = clamp01(u), top = i === 3 || i === 5, bob = top ? marAt(f)!.hop + 0.5 * marAt(f)!.sq : 0, x0 = x + 0.05; out.push(N0("pile" + i, k, at0("bounce", x0 + (x - x0) * e, y + bob + (1 - e) * (i === 5 ? 1.3 : top ? 1.6 : 2.2) * (1 - e * 0.35), top ? -0.02 : Z - 0.02 * i), s, { sq: u < 1 ? 0.12 : ring(f, b, -0.2, 3, 0.9), roll: u < 1 ? 0.25 * sd * (1 - e) : [0.05, -0.07, -0.06, 0.03, 0.08, 0.05][i] + ring(f, b, 0.04, 4, 0.8), look: u < 1 ? [0, 0.7] : [T(f, [[b + 4, 0], [b + 6, -0.7 * sd], [b + 12, -0.7 * sd]]), 0], mouth: u < 1 ? "o" : "grin", brow: u < 1 ? 1.2 : 0, happy: f > 536 && i % 2 ? 1 : 0 })); }); }
  if (id === 20) { const L: [Kind, number, number, number, number][] = [["honk", -0.61, 0.45, 0.37, 0.05], ["hey", -0.2, 0.44, 0.36, -0.06], ["ding", 0.2, 0.45, 0.37, 0.05], ["boom", 0.62, 0.45, 0.37, -0.04], ["hey", 0.22, 0.815, 0.36, 0.05], ["honk", 0.63, 0.815, 0.36, -0.05]], e = tuckX(f);
    L.forEach(([k, x, y, s, r], i) => { if (e > x + 0.42) return; const w = f - 542, nr = smooth((e - x + 0.75) / 0.4); out.push(N0("tk" + i, k, at0("tuck", x, y, 0.1 + 0.012 * i), s, { roll: r + 0.03 * Math.sin(w * 0.5 + i), sq: 0.03 * Math.sin(w * 0.62 + i * 1.3), look: [-0.7 * nr + (1 - nr) * Math.sin(w * 0.3 + i * 2) * 0.6, -0.1], lid: 0.8 * smooth((e - x + 0.5) / 0.35), mouth: nr > 0.5 ? "bliss" : i % 2 ? "grin" : "o", vol: 1 - 0.4 * nr })); }); }
  if (id === 22) fly(out, f, "sq", "tiny", "hey", [[631, 0.0, 0.76, 0.27, 0.1], [634, 0.0, 1.0, 0.27, 0.17], [637, -0.012, 1.12, 0.27, 0.175], [640, -0.012, 1.13, 0.27, 0.175], [643, -0.012, 1.1, 0.27, 0.175], [646, 0.0, 0.86, 0.27, 0.19], [650, 0.0, 0.5, 0.27, 0.17]], { mouth: f < 643 ? "grin" : "o", look: [f < 643 ? 0.7 : 0, f < 643 ? 0 : 0.8], happy: f > 636 && f < 641 ? 1 : 0, vol: 0.9 });
  return out;
};
/** the edge of the fresh cover sliding over the pile (TUCK) */
export const tuckX = (f: number) => -1.5 + 2.9 * smooth((f - BEAT.tuck) / (BEAT.tucked - BEAT.tuck));

// ================================================================ THE SNOW ================================================================
/** p = its foot, w = half of the painted width, h = height of the cover; pal = the hour; ice / melt 0..1; rip = waves [x, height, age]; bul = square corners under the cover [x, height, left slope, right slope]; bul2 = the same on its front [x, y, size, turn, colour] */
export type Snow = { p: V3; w: number; h: number; ey: number; ex: number; es: number; my: number; mk: number; look: [number, number]; lid: number; lid2: number; brow: number; worry: number; mouth: "smile" | "tight" | "flat" | "gulp" | "wobble" | "bliss" | "full"; blush: number; pal: "blue" | "melt" | "night" | "morn" | "dusk"; ice: number; frost: number; melt: number; rip: [number, number, number][]; bul: [number, number, number, number][]; bul2: [number, number, number, number, string][]; edge: number; face: boolean; tilt: number };
const Y0 = (p: V3, o: Partial<Snow> = {}): Snow => ({ p, w: 1.1, h: 0.93, ey: 0.69, ex: 0.27, es: 1, my: 0.53, mk: 1, look: [0, 0], lid: 0, lid2: 0, brow: 0, worry: 0, mouth: "smile", blush: 1, pal: "blue", ice: 0, frost: 9, melt: 0, rip: [], bul: [], bul2: [], edge: 9, face: true, tilt: 0, ...o });
const wave = (f: number, x: number, f0: number, a: number): [number, number, number][] => (f >= f0 && f < f0 + 22 ? [[x, a, f - f0]] : []);
/** the corners that show in the last picture: uneven, square, never two alike */
export const CORNERS: [number, number, number, number][] = [[-1.12, 0.13, 0.62, 1.5], [-0.42, 0.2, 1.35, 0.55], [0.3, 0.11, 0.5, 1.1], [0.78, 0.19, 0.6, 1.5], [1.3, 0.12, 1.2, 0.7]];
export const snowAt = (f: number): Snow | null => {
  const id = shotAt(f).id, g = loopG(f);
  if (id === 1) return Y0(at0("sq", 0, 0, 0.3), { face: false, rip: wave(f, 0, BEAT.plop1, 0.06) });
  if (id === 2) return Y0(at0("wide", 0.2, 0, -0.5), { w: 1.7, h: 0.55, face: false, rip: [...wave(f, -0.15, BEAT.honkIn, 0.07), ...wave(f, -0.1, BEAT.dingIn, 0.06)] });
  if (id === 3) return Y0(at0("sq", 0, 0, 0.3), { face: false, rip: wave(f, 0, BEAT.drop3, 0.05) });
  if (id === 4) { const o = Y0(at0("sq", 0, 0, 0.3), { w: 1.2 }), u = stepOf(f, 90, 92.5); o.lid2 = f < BEAT.peek ? 1 : f < 90 ? T(f, [[86, 1], [87.5, 0.45], [90, 0.45]]) : 0.45 * (1 - u); o.lid = 1 - u; const bl = lidEnv(f, 98, 1, 0.5, 1); o.lid = Math.max(o.lid, bl); o.lid2 = Math.max(o.lid2, bl); o.h += 0.05 * u + ring(f, 91, 0.04, 4, 0.8); o.es = 1 + 0.12 * u + ring(f, 92, 0.12, 4, 0.9); o.look = [T(f, [[86, 0], [94, 0], [96, -0.75], [101, -0.75], [103, 0.75]]), T(f, [[94, 0], [96, -0.45]])]; o.brow = u + ring(f, 92, 0.5, 4, 0.9); o.mk = 1 + 0.35 * stepOf(f, 94, 98); o.rip = wave(f, 0, 91, 0.05); return o; }
  if (id === 5) { const o = Y0(at0("roofs", 0, 0, -0.5), { w: 1.75, h: 1.0, ey: 0.74, ex: 0.3, es: 1.18, my: 0.45, mk: 1.3 }), a = f - BEAT.gulp; o.look = [T(f, [[104, 0.75], [108, 0.7], [112, 0]]), f < 114 ? -0.8 : 0]; o.brow = f < 114 ? 1.3 : 0.3; o.mouth = a < -1 ? "smile" : a < 7 ? "gulp" : "bliss"; o.lid = o.lid2 = a < 0 ? 0 : T(f, [[117, 0], [118.5, 1], [122, 1], [124, 0], [127, 0], [128.5, 1], [131, 1]]); o.h += a < 0 ? -0.05 * stepOf(f, 112, 116) : ring(f, BEAT.gulp, 0.1, 5, 0.62); o.rip = wave(f, 0, BEAT.gulp, 0.13); const b = win(f, 117, 128, 2, 6); if (b > 0.02) o.bul = [[0.05, 0.2 * b, 0.5, 0.75]]; o.blush = 1 + 0.6 * stepOf(f, 121, 125); return o; }
  if (id === 9) { const o = Y0(at0("roofs", 0.36, 0, -0.5), { w: 1.7, h: 0.97, ey: 0.7, ex: 0.27, es: 1.12, my: 0.45, mk: 1.2 }), pr = (f < BEAT.land9 ? 0 : f < BEAT.jump9 ? 1 : Math.exp(-(f - BEAT.jump9) / 2)); o.look = [0.05, -0.8]; o.brow = 0.9; o.lid = o.lid2 = Math.max(...BEAT.pumps.map((p) => lidEnv(f, p + 1, 1, 1.5, 1.5)), 0.05); o.mouth = "smile"; o.bul = [[-0.02, -0.05 * pr, 2.4, 2.4]]; o.rip = [...wave(f, -0.02, BEAT.land9, 0.05), ...wave(f, -0.02, BEAT.jump9, 0.05)]; return o; }
  if (id === 13) { const o = Y0(at0("melt", 0, 0, 0.3), { w: 1.25, pal: "melt", h: 0.95, ey: 0.7, my: 0.47, mk: 1.15 }), m = stepOf(f, 350, 368); o.melt = m; o.look = [T(f, [[340, 0], [345, 0], [348, 0.8], [358, 0.8], [361, 0]]), T(f, [[345, 0], [348, -0.8], [358, -0.8], [361, 0.1]])]; o.lid = o.lid2 = Math.max(T(f, [[340, 1], [342, 0], [350, 0], [352, 0.35]]), lidEnv(f, 360, 1, 1, 1.5)); o.brow = 1; o.worry = stepOf(f, 356, 362); o.mouth = f < 350 ? "smile" : f < 360 ? "flat" : "wobble"; o.h -= 0.05 * m; o.rip = wave(f, 0.5, 350, 0.03); return o; }
  if (id === 14) { const c = f - 390, z = stepOf(f, 388, 397), o = Y0(at0("melt", 0, 0, 0.3), { w: 0.95, pal: f < 386 ? "melt" : "night", h: 0.95, ey: 0.745, ex: 0.24, es: 0.84, my: 0.595, mk: 0.95 }), dr = T(f, [[369, 0.2], [377, 1], [384, 1], [390, 0.4], [396, 0]]); o.melt = T(f, [[369, 1], [388, 1], [396, 0]]); o.h -= 0.05 * dr - 0.03 * z; o.frost = f < 388 ? -9 : -1.1 + 2.3 * z; o.ice = z; o.lid = o.lid2 = f < 388 ? 0.4 * dr : T(f, [[388, 0.3], [390, 0]]); o.look = f < 384 ? [0.35 * Math.sin((f - 369) * 0.25), 0.2] : [T(f, [[384, 0], [387, -0.9], [391, -0.9], [394, 0], [402, 0], [404, 0.85], [410, 0.85]]), 0]; o.es *= 1 + 0.18 * z + ring(f, 396, 0.07, 4, 0.9); o.worry = 1 - 0.6 * z; o.brow = 0.3 + 1.2 * z; o.mouth = f < 389 ? "wobble" : "flat"; o.mk *= 1 - 0.25 * z; o.tilt = c > 0 && c < 9 ? 0.012 * Math.sin(c * 2) : 0; return o; }
  if (id === 17) { const o = Y0(at0("ice", 0, 0, 0.3), { w: 1.25, pal: "morn", h: 0.93, ey: 0.71, my: 0.545, mk: 0.95, ice: 1, mouth: "flat" }); o.look = [T(f, [[461, 0], [465, 0.2], [479, 0.85], [482, 0.85], [484, 0], [498, 0]]), f > 482 ? -0.7 : -0.2]; o.brow = 1 + 0.5 * win(f, 484, 498, 2, 2); o.es = 1.05; return o; }
  if (id === 18) return Y0(at0("bounce", 0.1, 0, -0.5), { w: 1.7, pal: "morn", h: 0.86, ey: 0.6, es: 1.0, ex: 0.26, my: 0.37, ice: 1, mouth: "wobble", look: [0.4 * Math.sin(f * 0.6), -0.7], brow: 1.4, p: at0("bounce", -0.06, 0, -0.5), face: false });
  if (id === 20) { const e = tuckX(f), q = smooth((f - 556) / 7), w = win(f, BEAT.wiggle, 581, 2, 4); return Y0(at0("tuck", 0, 0, 0.3), { w: 1.25, pal: "dusk", h: 0.93, ey: 0.67, lid: 1, lid2: 1 - 0.75 * win(f, 572, 581.9, 2, 0.5), look: [0.1, -0.7], brow: 0.8 * w, mouth: "smile", mk: 1.1, blush: 1.4, edge: e, rip: wave(f, 1.0, BEAT.tucked, 0.04), bul: [[-0.62, 0.05 * q, 0.5, 0.8], [-0.2, 0.09 * q, 1.0, 0.5], [0.22, (0.07 + 0.05 * w * Math.abs(Math.sin((f - 570) * 0.6))) * q, 0.5, 1.0], [0.66, 0.1 * q, 0.7, 0.9]] }); }
  if (id === 21) { const u = smooth((f - BEAT.swell) / (BEAT.swollen - BEAT.swell)), nd = BEAT.nods.reduce((a, n) => a + win(f, n - 3, n + 7, 3, 5), 0), o = Y0(at0("full", 0, 0, -0.6), { w: 1.85, pal: "dusk", h: 0.98 + 1.06 * u + ring(f, BEAT.swollen, 0.035, 5, 0.7) - 0.075 * nd, ex: 0.34, es: 1.6, mk: 2.6, mouth: "full" }); o.ey = o.h - 0.42 - 0.03 * nd; o.my = o.h - 0.83 - 0.03 * nd; o.lid = o.lid2 = Math.max(T(f, [[596, 1], [599, 0]]), ...BEAT.nods.map((n) => lidEnv(f, n + 2, 2, 2, 2))); o.look = [T(f, [[599, 0], [602, 0], [604, -0.7], [607, -0.7], [609, 0.7], [610, 0]]), T(f, [[602, 0], [604, 0.7], [609, 0.7], [611, 0.2]])]; o.brow = 0.8; const k = smooth((f - 590) / 10); o.bul = CORNERS.map(([x, a, l, r], i): [number, number, number, number] => [x, a * k * (1 + 0.16 * Math.sin((f - 590) * 0.42 + i * 1.9)) + (i === 3 ? 0.09 * win(f, 615, 626, 2, 5) : 0), l, r]); o.bul2 = [[0.98, o.h - 0.6, 0.5, -0.14, "#ff5a4a"], [0.06, o.h - 1.36, 0.44, 0.1, "#2ab8b0"], [-0.44, 0.34, 0.34, -0.12, "#ffb52e"], [1.5, o.h - 1.0, 0.4, 0.16, "#a864f0"]].map(([x, y, s, r, c]) => [x as number, y as number, (s as number) * (0.4 + 0.6 * k), r as number, c as string]); o.blush = 1.4; return o; }
  if (id === 22) { const d = 1 - smooth((f - 648) / 7), o = Y0(at0("sq", 0, 0, 0.3), { w: 1.2, mk: 1.15 }), a = f - BEAT.eaten; o.look = [0, T(f, [[630, 0.1], [633, -0.75], [643, -0.75], [646, 0]])]; o.lid = o.lid2 = f < 646 ? lidEnv(f, 632, 0.8, 0.4, 0.8) : T(f, [[646, 0], [647.5, 1]]); o.brow = f < 646 ? 1.2 * stepOf(f, 632, 634) : 0.2; o.mouth = a < -1 ? "flat" : a < 4 ? "gulp" : "smile"; if (f < 633) o.mk = 1.5; { const q = 0.34 * smooth((f - 647) / 8); o.ey -= q; o.my -= q; if (f > 655) o.face = false; } o.bul = [[-0.5, 0.1 * d, 0.5, 0.9], [0.62, 0.12 * d, 0.9, 0.5], [0, 0.07 * win(f, 642, 647, 2, 2), 0.6, 0.6]]; o.rip = [...wave(f, 0, 632, 0.03), ...wave(f, 0, BEAT.eaten, 0.05).map(([x, h, t]): [number, number, number] => [x, h * (1 - smooth((f - 653) / 6)), t])]; void g; return o; }
  return null;
};

// ================================================================ THE MARMOT ================================================================
/** the town crier: feet = p, s = scale (he is .62 m broad and .68 m high with his hat at 1) */
export type Mar = { p: V3; s: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: "o" | "grin" | "flat" | "wobble" | "bliss" | "smile"; mk: number; hatY: number; hatR: number; arm: number; happy: number; eyeK: number; pupil: number; turn: number };
const M0 = (p: V3, s: number, o: Partial<Mar> = {}): Mar => ({ p, s, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0, brow: 0, worry: 0, mouth: "smile", mk: 1, hatY: 0, hatR: 0, arm: 0, happy: 0, eyeK: 0, pupil: 1, turn: 0, ...o });
/** THE CALL with the whole body: he fills up (d frames), then lets go at f0 */
const call = (o: Mar, g: number, f0: number, d = 7, k = 1) => { const a = g - f0; if (a < -d || a > 13) return; if (a < 0) { const u = smooth((a + d) / (d * 0.8)); o.sq -= 0.17 * u * k; o.brow = 1; o.mouth = "flat"; o.mk = 0.7; o.lid = 0.55 * u; o.arm = 0.4 * u; o.roll += 0.05 * u; } else { const e = Math.exp(-a / 5); o.sq += 0.24 * k * Math.exp(-a / 6) * Math.cos(a * 0.42); o.hop += 0.07 * k * Math.sin(clamp01(a / 7) * Math.PI); o.mouth = "o"; o.mk = 1 + 0.75 * e; o.lid = a < 6 ? 1 : 0; o.hatY += 0.11 * k * Math.sin(clamp01(a / 9) * Math.PI); o.hatR += 0.2 * k * e * Math.sin(a * 0.7); o.arm = e; o.roll -= 0.09 * k * e; } };
export const marAt = (f: number): Mar | null => {
  const id = shotAt(f).id, g = loopG(f), hk = (): Mar => M0(at0("sq", 0.405, 0.83, 0), 0.8);
  if (id === 1 || (id === 22 && f >= 649)) { const o = hk(); call(o, g, -3); if (g > 9) { o.mouth = g < 20 ? "grin" : g < 24 ? "o" : "wobble"; o.mk = g < 20 ? 1.1 : 0.7; o.look = [T(g, [[9, -0.6], [14, -0.8], [20, -0.8], [26, -0.55]]), T(g, [[9, -0.7], [13, -0.4], [19, 0.75], [29, 0.75]])]; o.brow = 1 + 0.6 * stepOf(g, 20, 22); o.worry = stepOf(g, 21, 24); o.sq += ring(g, 21, -0.07, 4, 0.9) + 0.015 * Math.sin(g * 0.5); o.pupil = 1 - 0.3 * stepOf(g, 20, 22); o.roll += 0.05 * stepOf(g, 20, 24); } else if (g > 3) { o.look = [-0.5, -0.6]; } return o; }
  if (id === 3) { const o = hk(); call(o, f, 59, 3, 0.8); if (f > 66) { o.lid = 0; o.mouth = f < 71 ? "o" : "flat"; o.mk = f < 71 ? 0.8 : 0.8; o.look = [T(f, [[66, -0.6], [71, -0.6], [73, 0.75], [76, 0.75], [78, -0.85]]), T(f, [[66, 0.7], [71, 0.7], [73, 0], [78, -0.5]])]; o.brow = 1.3; o.worry = 0.8; o.pupil = 0.72; o.eyeK = 0.5; o.sq = -0.05 * stepOf(f, 66, 70); } return o; }
  if (id === 4) { const o = hk(), a = f - BEAT.eyes; o.look = [T(f, [[82, -0.5], [90, -0.5], [93, -0.3]]), T(f, [[82, 0], [85, 0.8]])]; o.brow = 0.8 + stepOf(f, 90, 92); o.worry = stepOf(f, 84, 88); o.mouth = a < 0 ? "wobble" : "o"; o.mk = a < 0 ? 0.8 : 1; o.pupil = a < 0 ? 0.85 : 0.6; o.eyeK = 0.9 * stepOf(f, 90, 92); if (a >= 0) { o.hop = 0.16 * Math.sin(clamp01(a / 9) * Math.PI); o.hatY = 0.17 * Math.sin(clamp01(a / 11) * Math.PI); o.sq = 0.16 * Math.exp(-a / 5) * Math.cos(a * 0.7) + ring(f, 101, -0.1, 3, 0.9); o.arm = Math.exp(-a / 6); } return o; }
  if (id === 5) { const o = M0(at0("roofs", 0.8, 0, 0.1), 1.08), a = f - BEAT.gulp; o.look = a < 0 ? [T(f, [[104, 0.2], [108, 0.2], [112, -0.8]]), -0.8] : [-0.85, T(f, [[117, 0], [124, 0], [126, 0.05]])]; o.brow = 1.5; o.worry = 1; o.mouth = "o"; o.mk = a < 0 ? 0.7 : a < 8 ? 1.1 : 0.6; o.eyeK = 0.7; o.pupil = 0.65; o.sq = a < 0 ? -0.13 * stepOf(f, 104, 108) : ring(f, 117, 0.16, 5, 0.75); o.hop = a >= 0 ? 0.1 * Math.sin(clamp01(a / 8) * Math.PI) : 0; o.hatY = a >= 0 ? 0.13 * Math.sin(clamp01(a / 10) * Math.PI) : 0; o.arm = a >= 0 ? Math.exp(-a / 6) : 0.4; return o; }
  if (id === 6) { const o = M0(at0("cut", -0.36, -0.02, -0.75), 0.86); o.look = [0.2, T(f, [[131, 0], [134, 0.8]])]; o.sq = -0.06 * stepOf(f, 133, 138); o.mouth = "o"; o.mk = 0.6; o.brow = 1.2; o.roll = 0.06 * stepOf(f, 133, 139); return o; }
  if (id === 13) { const o = M0(at0("melt", 0.47, 0.84, 0), 0.9), w = stepOf(f, 347, 352); o.lid = w * (1 - stepOf(f, 361, 363)); o.happy = f > 351 && f < 361 ? 1 : 0; o.mouth = f < 361 ? (w > 0.5 ? "bliss" : "smile") : "o"; o.mk = f < 361 ? 1.1 : 0.7; o.roll = 0.05 * Math.sin((f - 347) * 0.3) * w; o.look = [f < 347 ? 0.5 : T(f, [[361, 0], [363, -0.5]]), f < 347 ? -0.6 : 0.7]; o.brow = 0.5 + stepOf(f, 361, 363); o.sq = 0.03 * w * Math.sin((f - 347) * 0.3); o.pupil = f < 361 ? 1 : 0.75; return o; }
  if (id === 14) { const z = stepOf(f, 389, 395), o = M0(at0("melt", 0.38, 0.86, 0), 0.76), j = z * 0.022 * Math.sin(f * 2.1); o.look = [T(f, [[369, -0.5], [384, -0.5], [388, -0.8]]), T(f, [[369, 0.8], [383, 0.8], [387, -0.2], [398, 0.7]])]; o.mouth = "wobble"; o.brow = 1.2; o.worry = 1; o.roll = j; o.sq = -0.08 * z + 0.02 * Math.sin(f * 0.3) * (1 - z); o.pupil = 1 - 0.3 * z; o.arm = 0.3 * z; o.hatY = 0.012 * z * Math.abs(Math.sin(f * 1.05)); return o; }
  if (id === 17) { const u = (f - BEAT.slide) / (BEAT.slideStop - BEAT.slide), e = 1 - Math.pow(1 - clamp01(u), 2), o = M0(at0("ice", 0.2 + 0.23 * e, 0.88, 0), 0.84), st = f - BEAT.slideStop, t = BEAT.tink[0]; o.roll = st < 0 ? -0.1 * smooth(u * 5) + 0.03 * Math.sin(f * 0.8) : ring(f, BEAT.slideStop, 0.13, 4, 0.8); o.mouth = f < t ? (st < 0 ? "o" : "flat") : "o"; o.mk = 0.8; o.eyeK = 0.5; o.brow = 1.4; o.pupil = 0.75; o.look = f < 480 ? [st < 0 ? 0.8 : 0, 0] : [-0.75, T(f, [[480, -0.8], [t, 0.4], [488, -0.6], [t + 7, 0.4], [496, 0]])]; o.arm = st < 0 ? 0.7 : 0.7 * Math.exp(-st / 5); o.sq = ring(f, BEAT.slideStop, 0.08, 4, 0.9) + ring(f, t, 0.05, 3, 0.9); o.hatY = st >= 0 ? 0.05 * Math.sin(clamp01(st / 7) * Math.PI) : 0; return o; }
  if (id === 18) { const o = M0(at0("bounce", 0.5, 0, 0.12), 1.12); for (const c of BEAT.calls) if (f >= c - 3 && f < c + 5) call(o, f, c, 3, 0.9); if (f > 513) { o.look = [-0.3, -0.85]; o.lid = 0; o.brow = 1.5; } return o; }
  if (id === 19) { const o = M0(at0("bounce", 0.18, 0.42, 0.02), 0.93), h = BEAT.hits[3]; o.look = f < h ? [T(f, [[516, 0.7], [519, -0.8], [522, 0.7], [525, 0]]), -0.7] : [T(f, [[h, 0], [532, 0], [534, -0.8]]), f < 532 ? 0 : -0.1]; o.mouth = f < h ? "o" : "flat"; o.mk = f < h ? 0.9 : 1.1; o.brow = 1.5; o.worry = 1; o.eyeK = 0.6; o.pupil = f < h ? 0.65 : 0.8; o.sq = BEAT.hits.reduce((a, b, i) => a + ring(f, b, i === 3 ? -0.22 : -0.04, 4, 0.8), 0) - (f >= h ? 0.07 : 0); o.lid = f > h + 3 ? 0.4 : 0; o.arm = 0.3; return o; }
  if (id === 20) { const o = M0(at0("tuck", 0.46, 0.98, 0), 0.78), q = stepOf(f, 562, 566); o.look = [T(f, [[542, -0.5], [548, -0.9], [558, 0.1], [563, -0.2], [571, -0.4], [574, -0.4], [576, -0.9]]), T(f, [[542, 0.8], [571, 0.8], [575, 0.85], [577, 0]])]; o.mouth = f < 562 ? "o" : f < 571 ? "smile" : "o"; o.mk = 0.7; o.brow = 0.8 + 0.7 * stepOf(f, 570, 572); o.pupil = f > 571 ? 0.7 : 1; o.sq = 0.02 * Math.sin(f * 0.35) - 0.05 * q * (1 - stepOf(f, 570, 572)) + ring(f, 572, 0.06, 4, 0.9); o.hop = 0.03 * Math.sin(clamp01((f - 571) / 6) * Math.PI); o.roll = 0.04 * Math.sin((f - 542) * 0.2); return o; }
  if (id === 21) { const o = M0(at0("full", 0.85, 0, 0.1), 1.08), k = stepOf(f, 585, 596); o.look = [-0.45, -0.9 * k]; o.mouth = "o"; o.mk = 0.5 + 0.6 * k; o.brow = 0.6 + k; o.eyeK = 0.8 * k; o.pupil = 1 - 0.35 * k; o.roll = 0.1 * k; o.sq = -0.05 * k + ring(f, 607, 0.1, 5, 0.8) + 0.012 * Math.sin(f * 0.4); o.hatR = 0.12 * k; o.hop = 0.05 * Math.sin(clamp01((f - 607) / 7) * Math.PI); for (const n of BEAT.nods) { const w = win(f, n + 3, n + 12, 4, 5); o.sq -= 0.07 * w; } if (f > 624) o.look = [-0.85, 0]; return o; }
  if (id === 22) { const o = hk(), j = f - BEAT.joy; o.look = [-0.7, T(f, [[630, 0.7], [634, 0.2], [644, 0.1], [647, 0.8]])]; if (f < BEAT.joy) { o.mouth = "o"; o.mk = 0.6; o.brow = 1.5 * stepOf(f, 632, 634); o.eyeK = 0.6 * stepOf(f, 632, 635); } else if (f < BEAT.eaten) { o.mouth = "grin"; o.mk = 1.5; o.happy = 1; o.hop = 0.12 * Math.abs(Math.sin((j / 4.6) * Math.PI)); o.sq = 0.1 * Math.cos((j / 2.3) * Math.PI); o.hatY = 0.07 * Math.abs(Math.sin((j / 4.6) * Math.PI + 0.5)); o.arm = 1; o.roll = 0.08 * Math.sin((j / 4.6) * Math.PI); o.brow = 1.4; } else { o.mouth = "flat"; o.mk = 0.9; o.brow = 0; o.worry = 1; o.lid = 0.45; o.sq = -0.16 * smooth((f - 646) / 2.5); } return o; }
  return null;
};

// ================================================================ THE GUESTS OF THE HOTEL: AIR ================================================================
export type Air = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: NMouth; happy: number; brow: number; cap: number; key: string; tag: boolean };
const A0 = (key: string, p: V3, s: number, o: Partial<Air> = {}): Air => ({ key, p, s, sq: 0, roll: 0, look: [0, 0], lid: 0, mouth: "smile", happy: 0, brow: 0, cap: 0, tag: false, ...o });
/** when lamp (i, j) of the wall goes on */
export const lampOn = (i: number, j: number) => BEAT.lights + 1.2 * Math.hypot(i, (j - 2) * 1.0) * 1.6;
/** THE SHUTTERS: 0 open .. 1 shut, with a small bounce; one square after the other from below left to above right, the middle row all at once on SLAM */
export const shutF = (i: number, j: number): number => (j === 2 ? BEAT.slam + 1.1 * (i + 2) : BEAT.slam0 + 1.35 * ((i + 2) + 5 * [0, 0, 9, 1, 2, 3][Math.max(0, Math.min(5, j))]) * (j > 2 ? 0.8 : 0.9) + (j > 2 ? 8 : 0));
export const shutAt = (f: number, i: number, j: number): number => { if (shotAt(f).id !== 15) return 0; const b = Math.min(BEAT.slamEnd, shutF(i, j)), u = (f - b + 3) / 3; return u <= 0 ? 0 : u < 1 ? u * u : 1 - 0.07 * Math.abs(Math.sin((f - b) * 0.9)) * Math.exp(-(f - b) / 2); };
export const airsAt = (f: number): Air[] => {
  const id = shotAt(f).id, out: Air[] = [];
  const fl = (k: number) => 0.03 * Math.sin(f * 0.19 + k);
  if (id === 6) for (const [i, x, y] of [[0, -0.46, -0.72], [1, 0.46, -0.72], [2, -0.46, -1.18], [3, 0.92, -1.18]] as number[][]) out.push(A0("c" + i, at0("cut", x, y + 0.4 * fl(i), -0.42), 0.3, { look: [x < 0 ? 0.6 : -0.6, -0.5], lid: lidEnv(f, 137 + i * 4, 1, 1, 1) }));
  if (id === 7) { const l = f - 165; out.push(A0("host", at0("hall", 0, 0.72 + fl(0) + 0.05 * Math.sin(clamp01(l / 8) * Math.PI), 0.1), 0.74, { tag: true, sq: ring(f, 172, 0.09, 5, 0.8) + 0.02 * Math.sin(f * 0.3), roll: 0.05 * Math.sin((f - 165) * 0.22), look: [T(f, [[165, 0], [174, 0], [177, 0], [183, 0.7], [187, -0.7], [190, 0]]), T(f, [[165, 0], [168, -0.7], [175, -0.7], [178, 0]])], happy: f > 178 && f < 184 ? 1 : 0, mouth: "grin", brow: 0.8, cap: 1 }));
    for (const [i, x, y, z, s] of [[1, -0.66, 1.16, -0.7, 0.34], [2, 0.68, 1.2, -0.7, 0.34], [3, -0.64, 0.6, -0.7, 0.3], [4, 0.66, 0.66, -0.7, 0.3]] as number[][]) out.push(A0("h" + i, at0("hall", x, y + fl(i * 1.3), z), s, { roll: 0.08 * Math.sin(f * 0.13 + i), look: [x < 0 ? 0.6 : -0.6, 0], lid: lidEnv(f, 170 + i * 3, 1, 1, 1.5), happy: i % 3 === 0 ? 1 : 0 })); }
  if (id === 8 || id === 15) for (let j = 0; j <= 6; j++) for (let i = -2; i <= 2; i++) { const [x, y] = cellAt(i, j), h = hash2(i + 9, j + 3); if (h < (id === 8 ? 0.34 : 0.45) || (j >= 5 && i <= 0)) continue; if (id === 8) { const on = lampOn(i, j) + 1, u = clamp01((f - on) / 4); if (u <= 0) continue; out.push(A0(`g${i}${j}`, at0("grid", x, y - 0.03 - 0.28 * (1 - smooth(u)) + 0.5 * fl(i + j * 2), -0.3), 0.33, { sq: u < 1 ? 0.1 : ring(f, on + 4, -0.1, 3, 0.9), look: [T(f, [[205, 0], [208, h > 0.7 ? 0.7 : -0.7], [214, h > 0.7 ? 0.7 : -0.7], [216, 0]]), 0], happy: h > 0.8 && f > 208 ? 1 : 0, lid: lidEnv(f, 206 + 10 * h, 1, 1, 1.5), roll: 0.06 * Math.sin(f * 0.2 + i + j) })); }
      else { const b = Math.min(BEAT.slamEnd, shutF(i, j)), u = smooth((f - b + 9) / 5); if (f >= b) continue; out.push(A0(`g${i}${j}`, at0("grid", x - 0.05 * u, y - 0.03 - 0.02 * u, -0.3 - 0.05 * u), 0.33 * (1 - 0.16 * u), { look: [f < 418 ? 0.75 * Math.sin((f - 410) * 0.5 + i) : 0.85, 0], mouth: f < 414 ? "flat" : "o", brow: 1.4, sq: -0.1 * u + 0.02 * Math.sin(f * 1.3 + i), roll: 0.02 * Math.sin(f * 1.7 + j) })); } }
  if (id === 10) { const S0 = shaftY(f); for (let j = -1; j < 11; j++) for (const sd of [-1, 1]) { if ((j + (sd > 0 ? 1 : 0)) % 2 === 0) continue; const y = 0.35 + j * 0.62 + S0; if (y < -0.4 || y > 3.4) continue; out.push(A0(`s${j}${sd}`, at0("shaft", sd * 0.64, y + 0.02 - (sd < 0 ? 0.36 * smooth((y - 1.72) / 0.3) : 0), -0.3), 0.33, { look: [-0.75 * sd, Math.max(-0.8, Math.min(0.8, (y - 1.1) * 1.2))], brow: 1.2, mouth: "o", happy: 0 })); } }
  if (id === 11) for (const [i, j] of [[0, 4], [1, 4], [1, 1]]) { const [x, y] = cellAt(i, j), b = blocksAt(f)[0], l = b ? Math.max(-0.85, Math.min(0.85, (b.p[0] - PL.grid[0] - x) * 2)) : 0; out.push(A0(`l${i}${j}`, at0("grid", x, y - 0.03 + 0.4 * fl(i + j), -0.3), 0.33, { look: [l, j > 2 ? 0.7 : -0.6], brow: 1, mouth: f > 286 ? "o" : "smile", lid: lidEnv(f, 281 + 3 * i + j, 1, 1, 1.5), roll: 0.05 * Math.sin(f * 0.2 + i) })); }
  if (id === 16) { const a = f - BEAT.shut; out.push(A0("host", at0("gate", -0.43, 0.76 + (a >= 0 ? 0.13 * Math.sin(clamp01(a / 9) * Math.PI) : 0), 0.35), 0.6, { tag: true, cap: 1, sq: a < 0 ? -0.08 : 0.09 * Math.exp(-a / 5) * Math.cos(a * 0.8), look: [f < 451 ? 0.85 : T(f, [[451, 0.85], [453, 0]]), f < 451 ? -0.3 : 0], mouth: a < 7 ? "o" : "wobble", brow: 1.6, roll: a >= 0 ? -0.12 * Math.exp(-a / 6) : 0.03 })); }
  return out;
};
/** THE LAST SHUTTER (GATE): 0 open .. 1 shut */
export const gateAt = (f: number): number => { const u = (f - 442) / (BEAT.shut - 442); return u >= 1 ? 1 - 0.045 * Math.abs(Math.sin((f - BEAT.shut) * 0.75)) * Math.exp(-(f - BEAT.shut) / 2.5) : clamp01(u * u); };
/** the board "90 % AIR" comes down (1 = away above) */
export const boardAt = (f: number): number => (f < BEAT.air ? 1 - clamp01((f - 164.5) / 6.5) ** 2 : 0.1 * Math.abs(Math.sin((f - BEAT.air) * 0.55)) * Math.exp(-(f - BEAT.air) / 4));
/** the bell of the bell house and the old car */
export const bellAt = (f: number): number => (shotAt(f).id === 2 ? (f < 36 ? 0.1 * Math.sin((f - 29) * 0.4) : 0.42 * Math.exp(-(f - 36) / 16) * Math.sin((f - 36) * 0.52 + 0.3)) : 0);
export const carAt = (f: number): { p: V3; sq: number; lid: number; look: [number, number]; mouth: "grin" | "o" | "flat" | "smile" } | null => (shotAt(f).id !== 2 ? null : { p: at0("wide", 0.68, 0.3, -1.0), sq: f < BEAT.honk ? -0.1 * smooth((f - 29) / 3) : ring(f, BEAT.honk, 0.13, 4, 0.9), lid: f < BEAT.honk ? 0.5 : f < BEAT.honk + 5 ? 1 : lidEnv(f, 50, 1, 1, 1), look: [-0.6, f < 46 ? -0.3 : 0.6], mouth: f < BEAT.honk ? "flat" : f < BEAT.honk + 6 ? "o" : f < 45 ? "grin" : "flat" });
/** one big square flake lands on his cap: in this silence it is the loudest thing: [height above the cap, there] */
export const flakeAt = (f: number): number | null => (shotAt(f).id !== 3 || f < 62 ? null : f < BEAT.flake ? 0.78 * (1 - (f - 62) / (BEAT.flake - 62)) : 0);
/** the houses on the back of the big one ride up with it */
export const rideAt = (f: number): number => { const s = shotAt(f).id === 21 ? snowAt(f) : null; return s ? s.h : 0; };
/** how far the sun has come over the ridge (MELT) 0..1; the night there 0..1 */
export const sunAt = (f: number): number => smooth((f - 340) / 16);
export const nightAt = (f: number): number => (shotAt(f).id === 14 ? smooth((f - 383) / 7) : 0);

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([7, 8, 10, 11, 12, 15, 16].includes(id) ? [] : ["bean"]);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  switch (id) { case 2: return at0("wide", -0.47, 0, 0); case 5: return at0("roofs", -0.82, 0, 0); case 6: return at0("cut", 0.46, -0.55, -0.75); case 9: return at0("roofs", -0.5, 0, 0); case 13: return at0("melt", -0.46, 0, 0); case 14: return at0("melt", -0.35, 0, 0); case 17: return at0("ice", -0.46, 0, 0); case 18: return at0("bounce", -0.66, 0, 0); case 19: return at0("bounce", -0.55, 0, 0); case 20: return at0("tuck", -0.47, 0, 0); case 21: return at0("full", -0.94, 0, 0); default: return at0("sq", -0.4, 0, 0); }
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => { const out: { p: V3; w: number; h: number }[] = [], c = marAt(f); if (c) out.push({ p: at(c.p, 0, c.hop, -0.05), w: 0.3 * c.s, h: 0.6 * c.s }); return out; };

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0.5, id: "HEY", in: [1] }, { f: BEAT.plop1, kick: 0.5, id: "plop1", in: [1] }, { f: BEAT.honk, kick: 0.5, id: "HONK", in: [2] }, { f: BEAT.ding, kick: 0.3, id: "DING", in: [2] }, { f: BEAT.honkIn, kick: 0.4, id: "plop2", in: [2] }, { f: BEAT.dingIn, kick: 0.4, id: "plop3", in: [2] },
  { f: BEAT.try3, kick: 0.2, id: "smallhey", in: [3] }, { f: BEAT.drop3, kick: 0.2, id: "plop4", in: [3] }, { f: BEAT.flake, kick: 0.3, id: "FLAKE", in: [3] }, { f: BEAT.peek, kick: 0, id: "peek", in: [4] }, { f: BEAT.eyes, kick: 0.9, id: "EYESOPEN", in: [4] },
  { f: BEAT.roof, kick: 1.0, id: "ROOFHIT", in: [5] }, { f: BEAT.gulp, kick: 1.7, id: "GULP", in: [5] }, { f: BEAT.burp, kick: 0, id: "contented", in: [5] }, { f: BEAT.dive, kick: 0, id: "dive", in: [6] }, { f: BEAT.air, kick: 0.6, id: "BOARD90", in: [7] }, { f: BEAT.lights, kick: 0, id: "lampswave", in: [8] }, { f: BEAT.holes, kick: 0.3, id: "HOLES", in: [8] },
  { f: BEAT.land9, kick: 0.8, id: "land9", in: [9] }, ...BEAT.pumps.map((f, i) => ({ f, kick: 0.6, id: "honkpump" + (i + 1), in: [9] })), { f: BEAT.jump9, kick: 0.4, id: "JUMP9", in: [9] }, { f: BEAT.fall, kick: 0, id: "falling", in: [10] }, { f: BEAT.cushion, kick: 0.9, id: "CUSHION", in: [10] },
  { f: BEAT.lost, kick: 0, id: "LOST", in: [11] }, { f: BEAT.small, kick: 0, id: "tinyhonk", in: [11] }, { f: BEAT.sleep, kick: 0, id: "asleep", in: [12] }, { f: BEAT.dorm, kick: 0, id: "dormitory", in: [12] },
  { f: BEAT.sun, kick: 0, id: "sunrises", in: [13] }, { f: BEAT.melts, kick: 0, id: "MELTS", in: [14] }, { f: BEAT.night, kick: 0, id: "nightfalls", in: [14] }, { f: BEAT.freeze, kick: 0.5, id: "FREEZES", in: [14] }, { f: BEAT.stiff, kick: 0.4, id: "stiff", in: [14] },
  { f: BEAT.slam0, kick: 0.15, id: "firstshutter", in: [15] }, { f: BEAT.slam + 2, kick: 1.0, id: "SLAM", in: [15] }, { f: BEAT.slamEnd, kick: 0.4, id: "lastshutters", in: [15] }, { f: BEAT.shut, kick: 1.1, id: "GATESHUT", in: [16] },
  { f: BEAT.slideStop, kick: 0.3, id: "slidestop", in: [17] }, ...BEAT.tink.map((f, i) => ({ f, kick: [0.5, 0.25, 0.1][i], id: "tink" + (i + 1), in: [17] })), ...BEAT.calls.map((f, i) => ({ f, kick: 0.4, id: "call" + (i + 1), in: [18] })), ...BEAT.hits.map((f, i) => ({ f, kick: i === 3 ? 1.4 : 0.4, id: i === 3 ? "BACK" : "pile" + (i + 1), in: [19] })), { f: BEAT.capOff, kick: 0, id: "capflies", in: [19] }, { f: BEAT.capOn, kick: 0.2, id: "caplands", in: [19] },
  { f: BEAT.tuck, kick: 0, id: "coverslides", in: [20] }, { f: BEAT.tucked, kick: 0.2, id: "TUCKED", in: [20] }, { f: BEAT.wiggle, kick: 0, id: "wiggle", in: [20] }, { f: BEAT.swell, kick: 0, id: "swells", in: [21] }, { f: BEAT.swollen, kick: 0.5, id: "eyesopenbig", in: [21] }, { f: BEAT.full, kick: 0.7, id: "FULL", in: [21] }, ...BEAT.nods.map((f, i) => ({ f, kick: 0, id: "nod" + (i + 1), in: [21] })),
  { f: BEAT.slip, kick: 0, id: "tinyhey", in: [22] }, { f: BEAT.joy, kick: 0, id: "JOY", in: [22] }, { f: BEAT.eaten, kick: 0.3, id: "eatenagain", in: [22] }, { f: BEAT.callHook, kick: 0, id: "nextcall", in: [22] },
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); if (s.id === 12) return ["amber", "dim", smooth((f - 318) / 9)]; if (s.id === 14) return ["melt", "night", nightAt(f)]; return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; /** his hair stands up in broad flat planes 0..1 */ zap: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const T = k1;
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** THE HOOK as he lives it (g < 0 = the last frames of the film): blown sideways by the call, his flaps fly up like little wings; then he follows the block down */
const near = (o: Pose, g: number) => {
  const a = g + 3, b = a < 0 ? 0 : Math.exp(-a / 8), up = smooth((a + 0.5) / 2); o.turn = 0.3; o.lean = -0.008 - 0.04 * b * up; o.tilt = -0.02 - 0.1 * b * up; o.ear = 1.05 * up * Math.exp(-Math.max(0, a - 5) / 5) * (1 + 0.14 * Math.sin(a * 1.6)); o.hatY = 0.075 * Math.sin(clamp01(a / 10) * Math.PI) * up; o.hatR = -0.1 * b * up; o.sq = 0.05 * b * up * Math.cos(a * 0.7) + ring(g, 21, -0.05, 4, 0.9);
  o.mouth = g < 10 ? "o" : g < 21 ? "crook" : "purse"; o.mk = g < 10 ? 0.75 : 0.8; o.eyeK = 0.75 * up * (1 - 0.6 * smooth((g - 10) / 5)); o.pupil = 1 - 0.38 * up * (1 - smooth((g - 9) / 4)); o.brow = 6 + 7 * up * (1 - 0.5 * smooth((g - 10) / 6)); o.worry = 5 * up; o.blush = 1.3; o.shrug = 0.035 * b * up;
  o.look = [T(g, [[-7, 0.6], [-3, 0.8], [2, 0.75], [10, 0.6], [19, 0.75], [24, 0.7], [27, 0.7]]), T(g, [[-7, 0.1], [-2, 0], [3, -0.5], [11, -0.4], [19, 0.8], [29, 0.8]])]; lids(o, lidEnv(g, 24, 1.2, 1, 1.4)); };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273);
  if (id === 1) { near(o, f); return o; }
  if (id === 2) { // left, right, and gone
    const a = ring(f, BEAT.honk, 1, 4, 0.8), b = ring(f, BEAT.ding + 1, 1, 4, 0.8); o.turn = T(f, [[29, 0.35], [40, 0.35], [44, 0.2]]); o.look = [T(f, [[29, 0.6], [36, 0.8], [44, 0.55], [47, 0.85], [51, 0.8]]), T(f, [[29, 0], [36, -0.5], [44, 0.8], [46, -0.6], [51, 0.75]])]; o.mouth = "o"; o.mk = 0.6; o.brow = 11; o.eyeK = 0.5; o.pupil = 0.8; o.ear = 0.7 * Math.exp(-Math.max(0, f - BEAT.honk) / 5) * stepOf(f, 32, 34); jmp(o, f, BEAT.honk + 1, 8, 0.075); o.lean = -0.05 * a - 0.04 * b; o.hatY = 0.05 * Math.sin(clamp01((f - 34) / 9) * Math.PI); o.tilt = 0.05 * stepOf(f, 46, 51); o.worry = 5; o.aL = [0.05 * Math.max(0, a), 0.03 * Math.max(0, a)]; return o; }
  if (id === 3) { // listening so hard that it hurts
    const s = stepOf(f, 64, 67), l = f - BEAT.flake; o.turn = 0.2; o.ear = 0.5 * Math.exp(-Math.max(0, f - 59) / 3); o.look = [T(f, [[57, 0.7], [70, 0.6], [73, -0.75], [75, 0], [79, 0], [81, 0.7]]), T(f, [[57, 0], [69, 0.8], [73, 0], [75, -0.9], [81, 0]])]; o.eyeK = 0.35 + 0.5 * s; o.pupil = 1 - 0.4 * s; o.mouth = f < 64 ? "o" : l < 0 ? "flat" : "purse"; o.mk = 0.6; o.brow = 9 + 4 * s; o.shrug = 0.045 * s; o.sq = -0.03 * s + (l >= 0 ? ring(f, BEAT.flake, -0.12, 4, 0.75) : 0); o.tilt = 0.08 * s + (l >= 0 ? ring(f, BEAT.flake, 0.05, 4, 0.8) : 0); o.worry = 6; lids(o, l >= 0 && l < 4 ? 1 : 0); return o; }
  if (id === 4) { const a = f - BEAT.eyes; o.turn = 0.2; o.look = [T(f, [[82, 0.4], [85, 0.6]]), T(f, [[82, 0.2], [85, 0.85]])]; o.mouth = a < 0 ? "wobble" : "o"; o.mk = 0.9; o.brow = 6 + 8 * stepOf(f, 89, 92); o.worry = 7; o.eyeK = 1.0 * stepOf(f, 90, 92); o.pupil = 1 - 0.5 * stepOf(f, 90, 92); if (a >= 0) { jmp(o, f, BEAT.eyes, 9, 0.045); o.hatY = 0.025 * Math.sin(clamp01(a / 11) * Math.PI); o.ear = 1.05 * Math.exp(-Math.max(0, a - 3) / 5); o.lean = -0.06 * Math.exp(-a / 8); o.shrug = 0.05 * Math.exp(-a / 8); } else o.bend = 0.05 * stepOf(f, 83, 88); return o; }
  if (id === 5) { const a = f - BEAT.gulp; o.turn = 0.32; o.look = a < 0 ? [0.8, -0.6] : [0.85, T(f, [[117, 0.2], [125, 0.2]])]; o.mouth = "o"; o.mk = a < 0 ? 0.7 : 1; o.brow = 13; o.eyeK = 0.8; o.pupil = 0.62; o.worry = 7; if (a < 0) { o.sq = -0.1 * stepOf(f, 104, 108); o.lean = -0.04 * stepOf(f, 104, 110); o.ear = 0.4 + 0.2 * Math.sin(f * 1.2); } else { jmp(o, f, BEAT.gulp, 9, 0.11); o.hatY = 0.12 * Math.sin(clamp01(a / 11) * Math.PI); o.ear = 1.0 * Math.exp(-Math.max(0, a - 4) / 5); o.lean = -0.07 * Math.exp(-a / 7); o.aR = [0.1 * Math.exp(-a / 6), 0.06 * Math.exp(-a / 6)]; o.aL = [0.08 * Math.exp(-a / 6), 0.05 * Math.exp(-a / 6)]; } if (f > 124) { o.mouth = "purse"; o.mk = 0.7; } return o; }
  if (id === 6) { o.turn = -0.2; o.bend = -0.03; o.look = [-0.4, T(f, [[131, 0], [134, 0.85]])]; o.tilt = -0.05 - 0.05 * stepOf(f, 133, 139); o.mouth = "smile"; o.mk = 0.5; o.brow = 9; o.eyeK = 0.4; return o; }
  if (id === 9) { const P = BEAT.pumps.reduce((a, q) => a + (f >= q ? Math.exp(-(f - q) / 3.4) * stepOf(f, q - 1, q + 1) : 0), 0); o.turn = 0.35; o.look = [0.85, T(f, [[221, -0.6], [225, 0], [240, 0], [243, -0.75]])]; o.lean = -0.075 * Math.min(1, P); o.tilt = -0.09 * Math.min(1, P); o.ear = Math.min(1.1, 1.05 * P); o.hatY = 0.05 * Math.min(1, P); lids(o, P > 0.45 && f < 236 ? 1 : 0); o.mouth = f < 226 ? "o" : f < 238 ? "wobble" : "o"; o.mk = 0.8; o.brow = 9; o.worry = 7; o.shrug = 0.05 * Math.min(1, P); o.sq = ring(f, 225, -0.05, 4, 0.9); o.eyeK = 0.4; return o; }
  if (id === 13) { const w = stepOf(f, 347, 352), n = stepOf(f, 361, 363); o.turn = T(f, [[340, 0.2], [361, 0.2], [364, 0.1]]); lids(o, w * (1 - n)); o.happy = f > 351 && f < 361 ? 1 : 0; o.mouth = f < 361 ? "smile" : "o"; o.mk = f < 361 ? 1 : 0.6; o.look = [f < 350 ? 0.7 : 0.4, f < 350 ? -0.6 : 0.85]; o.tilt = 0.07 * w * (1 - n) + 0.03 * Math.sin((f - 347) * 0.3) * w; o.brow = 7 + 5 * n; o.blush = 1.2 + 0.4 * w; o.sq = 0.025 * w * Math.sin((f - 347) * 0.3); o.pupil = 1 - 0.25 * n; o.eyeK = 0.4 * n; o.lean = 0.02 * Math.sin((f - 347) * 0.3) * w; return o; }
  if (id === 14) { const z = stepOf(f, 389, 395), j = z * Math.sin(f * 2.1); o.turn = 0.15; o.look = [T(f, [[369, 0.5], [383, 0.5], [386, -0.5], [391, 0], [398, 0.4]]), T(f, [[369, 0.85], [382, 0.85], [386, -0.7], [391, -0.2], [398, 0.8]])]; o.mouth = "wobble"; o.mk = 0.9; o.brow = 8; o.worry = 8; o.shrug = 0.06 * z; o.sq = -0.045 * z; o.tilt = 0.025 * j; o.lean = 0.008 * j; o.ear = 0.12 * z * Math.abs(j); o.blush = 1.1; o.eyeK = 0.3; o.pupil = 1 - 0.3 * z; return o; }
  if (id === 17) { const t = BEAT.tink[0]; o.turn = 0.3; o.look = f < 480 ? [T(f, [[461, 0.2], [465, 0.45], [479, 0.85]]), 0.25] : [0.7, T(f, [[480, -0.8], [t, 0.7], [488, -0.3], [t + 7, 0.7], [497, 0.5]])]; o.mouth = f < 466 ? "smile" : f < t ? "crook" : "o"; o.mk = 0.8; o.brow = 8 + 5 * stepOf(f, t, t + 2); o.eyeK = 0.3 + 0.5 * stepOf(f, t, t + 2); o.pupil = 1 - 0.3 * stepOf(f, t, t + 2); o.tilt = 0.06 * stepOf(f, 464, 478) + ring(f, t, -0.05, 4, 0.9); o.sq = ring(f, t, 0.05, 4, 0.9); lids(o, f < 480 ? 0.35 * stepOf(f, 466, 470) : 0); return o; }
  if (id === 18) { const d = stepOf(f, 503, 506); o.turn = 0.3; o.look = [T(f, [[498, 0.8], [503, 0.6], [506, 0.2], [509, 0.8], [513, 0.3]]), -0.8]; o.mouth = "o"; o.mk = 0.8; o.brow = 13; o.worry = 7; o.eyeK = 0.8; o.pupil = 0.65; o.sq = -0.12 * d + 0.03 * Math.sin(f * 1.1); o.lean = -0.05 * d; o.ear = 0.5 + 0.35 * Math.sin(f * 0.9); o.shrug = 0.05 * d; o.lR = [-0.03 * d, 0]; return o; }
  if (id === 19) { const a = f - BEAT.capOff, h = BEAT.hits[3]; o.turn = 0.25; if (a >= 0) { const u = clamp01(a / (BEAT.capOn - BEAT.capOff)); o.hatY = 0.3 * Math.sin(u * Math.PI); o.hatR = 0.35 * Math.sin(u * Math.PI * 2); o.hatX = 0.03 * Math.sin(u * Math.PI); o.ear = 0.8 * Math.sin(u * Math.PI); } o.look = f < 534 ? [0.4, T(f, [[516, -0.6], [521, -0.95], [533, -0.95]])] : [T(f, [[534, 0.4], [536, 0.85]]), 0]; o.mouth = "o"; o.mk = 0.85; o.brow = 13; o.eyeK = 0.8; o.pupil = 0.65; o.worry = 7; o.sq = BEAT.hits.reduce((q, b, i) => q + ring(f, b, i === 3 ? -0.08 : -0.025, 4, 0.8), 0) + ring(f, BEAT.capOn, -0.07, 3, 0.9); o.lean = -0.05 * stepOf(f, 517, 521); o.shrug = 0.04; if (f > 538) { o.mouth = "purse"; } return o; }
  if (id === 20) { const q = stepOf(f, 562, 566), w = stepOf(f, 570, 572); o.turn = T(f, [[542, 0.1], [548, -0.15], [558, 0.25], [575, 0.25], [577, 0.4]]); o.look = [T(f, [[542, 0.4], [548, -0.7], [558, 0.7], [563, 0.3], [571, 0.5], [574, 0.5], [576, 0.9]]), T(f, [[542, 0.8], [574, 0.85], [576, 0]])]; o.mouth = f < 562 ? "o" : f < 570 ? "smile" : "purse"; o.mk = 0.7; o.brow = 8 + 5 * w; o.eyeK = 0.3 + 0.4 * w; o.pupil = 1 - 0.3 * w; o.tilt = 0.05 * q * (1 - w) + 0.02 * Math.sin((f - 542) * 0.2); o.sq = -0.04 * q * (1 - w) + ring(f, 572, 0.05, 4, 0.9); o.shrug = 0.03 * q; o.blush = 1.2; lids(o, Math.max(lidEnv(f, 555, 1, 1, 1.5), 0.3 * q * (1 - w))); return o; }
  if (id === 21) { const k = stepOf(f, 585, 596), a = f - BEAT.full; o.turn = 0.3; o.pitch = -0.4 * k; o.look = [0.6, -0.9 * k]; o.mouth = "o"; o.mk = 0.5 + 0.5 * k; o.brow = 7 + 6 * k; o.eyeK = 0.4 + 0.5 * k; o.pupil = 1 - 0.35 * k; o.worry = 6; o.lean = -0.045 * k; o.tilt = -0.06 * k; if (a >= 0) { jmp(o, f, BEAT.full, 8, 0.05); o.hatY = 0.06 * Math.sin(clamp01(a / 9) * Math.PI); o.ear = 0.6 * Math.exp(-a / 5); } for (const n of BEAT.nods) { const w = win(f, n + 3, n + 12, 4, 5); o.sq -= 0.045 * w; o.bend += 0.05 * w; } if (f > 616) { o.mouth = "smile"; o.mk = 0.6; } if (f > 624) o.look = [0.85, 0]; o.sq += 0.01 * Math.sin(f * 0.35); return o; }
  if (id === 22) { const j = f - BEAT.joy; if (f >= 650) { near(o, f - TOTAL); const k = smooth((f - 650) / 4); if (k < 1) o.look = [0.6 * k + 0.7 * (1 - k), 0.1 * k + 0.7 * (1 - k)]; o.mouth = f < 656 ? "purse" : "o"; return o; } o.turn = 0.28; o.look = [0.75, T(f, [[630, 0.7], [634, 0.25], [644, 0.2], [647, 0.75]])]; o.mouth = f < 637 ? "o" : f < 646 ? "grin" : "purse"; o.mk = 0.8; o.brow = 11; o.eyeK = 0.5 * (1 - smooth((f - 646) / 4)); o.pupil = 0.85; o.sq = ring(f, 633, 0.04, 4, 0.9) + (j > 0 && f < 646 ? 0.025 * Math.sin(j * 0.7) : 0) - 0.03 * smooth((f - 646) / 2) * (1 - smooth((f - 649) / 3)); o.tilt = 0.05 * stepOf(f, 636, 639); lids(o, lidEnv(f, 647.5, 1, 1, 1)); return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.195];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const SQ_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  emer: "#0f9a68", emerDk: "#0a5a54", saff: "#ff9a2a", saffDk: "#d2601c", navy: "#26398f", navyDk: "#161f56", mag: "#e0307e", magDk: "#9a1a62", cream: "#ffeccb", creamDk: "#e0b488", shoe: "#33244c", shoeDk: "#1c1230", coral: "#ff6f52", coralDk: "#c43a40",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level); sx = the subject's place across the picture (- .5 .. .5) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"]; sx?: number } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), sx = (o.sx ?? 0) * w;
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d - Math.cos(a) * sx, p[1] + cy, p[2] + Math.cos(a) * d + Math.sin(a) * sx];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const C = (x: number, y = 0, z = 0): V3 => [x, y, z];
/** a full figure with his feet at .728 (just above the rail) */
const FULL = (f: number, p: V3, w: number, yaw = 0, o: { sx?: number; ease?: CK["ease"]; cy?: number; fy?: number } = {}) => FR(f, p, w, o.fy ?? 0.722, 40, yaw, { hy: 0, cy: o.cy ?? 1.0, sx: o.sx, ease: o.ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw): CK[] => [FR(a, o, w0, fy, 40, yaw, r), FR(b, o, w1, fy, 40, yaw1, { ...r, ease: "push" })];
/** the camera of the hook = the end of the film; the camera of the reveal (lower: the snow has a face) */
const CAM1 = (f: number, w: number, ease?: CK["ease"]) => FR(f, at(PL.sq, -0.03, 0, 0), w, 0.468, 40, 0, { hy: 1.3, cy: 1.2, ease });
const CAMF = (f: number, w: number, ease?: CK["ease"]) => FR(f, PL.sq, w, 0.405, 40, 0, { hy: 1.3, cy: 1.05, ease });
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.53), CAM1(29, 1.46, "push")],
  2: [FULL(29, PL.wide, 2.32, 0, { cy: 1.3 }), FULL(57, PL.wide, 2.24, 0, { cy: 1.3, ease: "push" })],
  3: [FR(57, at(PL.sq, 0.03, 0, 0), 1.46, 0.455, 40, 12, { hy: 1.3, cy: 1.0 }), FR(82, at(PL.sq, 0.03, 0, 0), 1.4, 0.455, 40, 9, { hy: 1.3, cy: 1.0, ease: "push" })],
  4: [CAMF(82, 1.52), CAMF(90, 1.5, "lin"), CAMF(93, 1.62, "hit"), CAMF(104, 1.58, "lin")],
  5: [FULL(104, PL.roofs, 2.48, 0, { cy: 1.5 }), FULL(116, PL.roofs, 2.48, 0, { cy: 1.5, ease: "lin" }), FULL(120, PL.roofs, 2.54, 0, { cy: 1.5, ease: "hit" }), FULL(131, PL.roofs, 2.46, 0, { cy: 1.5, ease: "push" })],
  6: [FR(131, PL.cut, 1.95, 0.44, 40, 0, { hy: 0, cy: 0.1 }), FR(147, PL.cut, 1.84, 0.44, 40, 0, { hy: 0, cy: 0.1, ease: "push" }), FR(165, PL.cut, 0.34, 0.45, 40, 0, { hy: -0.72, cy: -0.72, ease: "dive" })],
  7: Q2(165, 192, PL.hall, 1.98, 1.84, 0.5, 0, { hy: 1.05, cy: 1.2 }),
  8: [FR(192, PL.grid, 1.0, 0.45, 40, 0, { hy: 1.27, cy: 1.27 }), FR(196, PL.grid, 1.06, 0.45, 40, 0, { hy: 1.27, cy: 1.27, ease: "in" }), FR(208, PL.grid, 2.14, 0.45, 40, 0, { hy: 1.27, cy: 1.27, ease: "hit" }), FR(221, PL.grid, 2.2, 0.45, 40, 0, { hy: 1.27, cy: 1.27, ease: "lin" })],
  9: Q2(221, 246, at(PL.roofs, -0.03, 0, 0), 1.84, 1.76, 0.415, -11, { hy: 1.3, cy: 1.2 }, -8),
  10: Q2(246, 274, PL.shaft, 1.8, 1.68, 0.46, 0, { hy: 1.16, cy: 1.3 }),
  11: Q2(274, 304, PL.grid, 1.46, 1.38, 0.47, 0, { hy: 1.3, cy: 1.4 }),
  12: [FR(304, PL.dorm, 1.16, 0.45, 40, 0, { hy: 1.34, cy: 1.4 }), FR(317, PL.dorm, 1.1, 0.45, 40, 0, { hy: 1.34, cy: 1.4, ease: "push" }), FR(329, PL.dorm, 2.12, 0.45, 40, 0, { hy: 1.4, cy: 1.4, ease: "in" }), FR(340, PL.dorm, 2.16, 0.45, 40, 0, { hy: 1.4, cy: 1.4, ease: "lin" })],
  13: Q2(340, 369, PL.melt, 1.72, 1.62, 0.405, 0, { hy: 1.3, cy: 1.15 }),
  14: [FR(369, PL.melt, 1.44, 0.385, 40, -6, { hy: 1.3, cy: 1.0 }), FR(410, PL.melt, 1.36, 0.385, 40, 5, { hy: 1.3, cy: 1.0, ease: "push" })],
  15: [FR(410, PL.grid, 2.0, 0.45, 40, -9, { hy: 1.27, cy: 1.27 }), FR(444, PL.grid, 1.9, 0.45, 40, -5, { hy: 1.27, cy: 1.27, ease: "push" })],
  16: [FR(444, PL.gate, 1.86, 0.46, 40, 0, { hy: 1.2, cy: 1.2 }), FR(461, PL.gate, 1.76, 0.46, 40, 0, { hy: 1.2, cy: 1.2, ease: "push" })],
  17: Q2(461, 498, PL.ice, 1.64, 1.54, 0.405, 7, { hy: 1.3, cy: 1.25 }, 2),
  18: [FULL(498, PL.bounce, 2.36, -6, { cy: 0.9 }), FULL(516, PL.bounce, 2.28, -3, { cy: 0.9, ease: "lin" })],
  19: [FR(516, at(PL.bounce, 0.025, 0, 0), 2.07, 0.415, 40, 0, { hy: 1.25, cy: 1.05 }), FR(525, at(PL.bounce, 0.025, 0, 0), 2.05, 0.415, 40, 0, { hy: 1.25, cy: 1.05, ease: "lin" }), FR(528, at(PL.bounce, 0.025, 0, 0), 2.1, 0.415, 40, 0, { hy: 1.25, cy: 1.05, ease: "hit" }), FR(542, at(PL.bounce, 0.025, 0, 0), 2.05, 0.415, 40, 0, { hy: 1.25, cy: 1.05, ease: "push" })],
  20: Q2(542, 581, PL.tuck, 1.8, 1.7, 0.39, 0, { hy: 1.3, cy: 1.3 }),
  21: [FULL(581, PL.full, 2.66, 0, { cy: 1.05 }), FULL(586, PL.full, 2.68, 0, { cy: 1.05, ease: "in" }), FULL(601, PL.full, 2.74, 0, { cy: 1.05, ease: "in" }), FULL(630, PL.full, 2.66, 0, { cy: 1.05, ease: "push" })],
  22: [CAMF(630, 1.56), CAMF(644, 1.52, "lin"), CAM1(658, 1.532, "in"), CAM1(TOTAL, 1.53, "lin")],
};
const mix3 = mix;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
export const rollAt = (_f: number): number => 0;
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 1.2, 0), grade: 0.55 });
