// "Your water is older than the SUN" (WaterShort). Bean Stories short, timed to words.ts. TOTAL 600 frames (20.0 s); the mix is exactly MIX_SAMPLES = 960000 samples at 48 kHz.
//
// THE PICTURE IDEA: THE OLDEST CUSTOMER. In BEAN's glass lives a very old water drop: a square, soft-cornered blue block with square glasses and a flat white moustache, dignified and tired of life. It treats the SUN like a baby.
//   Then its photo album at full speed, a new hat at every stop: space ice (knit cap), the birth of the sun (squinting), the rock bus (driver's cap), the crash (helmet), cloud (flying cap), ocean (captain), snowman (top hat), dinosaur lake (straw hat), OOPS (shower cap).
//   TWIST: the water is second-hand and BEAN is only number 5 in a very old queue. LAST LAUGH: the dinosaur looks in at the window and wants a second serving = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, oldAt (the drop), sunAt, blksAt, rocksAt, earthAt, beastsAt, labelsAt, glassAt, hedge / lake levels, EVENTS, poseAt (people), CAMS. Picture and sound both read it: `node out/water/cues.mjs [out.json]`.
// PLACES: every place has its own origin (PL); y = 0 is the GROUND LINE of the picture: the top edge of THE RAIL (screen .735: table, dust sheet, bank, platform ...), which carries the words. Everything is written in SUBJECT-PLANE metres (z = 0) and
//   drawn at depth z along the lens ray (wr_cards.ts far()).
// SAFETY + gates: projects/water-short/WATER_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 600;
export const MIX_SAMPLES = 960000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm sky in the window */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["OLDER THAN", false]], 108], [[["THE SUN", true]], 122]];
export const HOOK_OUT = 85, HOOK_TOP = 0.121, HOOK_X = 0.5, HOOK_BACK = 594;
export const HOOK_PULSE = [67];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 600 frames = 40 beats of 15 frames (120 bpm); beat k starts at sample k * 24000 */
export const BEATS = 40, LOOP_N = 28;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  opens: 4, strict: 9, hopA: 13, grows: WF.glass, looksUp: 34,
  sunSmiles: 48, drops: 61, bonnet: WF.sun, lip: 75,
  snore: [92, 106, 120] as const, bump: WF.floating, stamp: WF.space,
  flick: [WF.sun2, WF.was2, WF.even] as const, born: WF.born, squint: 178,
  ride: WF.then, bumps5: [205, 217] as const, close5: WF.space2, over5: WF.rocks,
  sees: 252, dodge: [255, 264] as const, hit: WF.earth, pops: 279,
  cloud: 290, sneeze: WF.cloud + 8, ocean: 322, waveUp: WF.ocean, fishL: 331, fishR: 338, snow: 346, mid9: 349, head9: WF.snowman, snowHat: 364,
  dino: 377, hello: 384, bow: 394, sip: [WF.drank, 409, WF.it4] as const, gone: 417, rise: 416,
  behind: 423, shifty: [430, 440] as const, stepsIn: 447, out: WF.out, oops: WF.out + 2,
  stare: 477, shake: WF.water2, used: WF.fresh,
  line: 520, pull0: 525, pull1: 545, next: WF.line, allLook: 545,
  bubble: 566, land14: 568, glasses: 573, sunOff: [566, 573] as const, dinoUp: [574, 579] as const, dinoDown: [588, 592] as const, sunOn: [592, 599] as const, bubbleOff: 592, endF: TOTAL,
} as const;

export type Look = "gold" | "rose" | "space";
export type Place = "room" | "win" | "space" | "born" | "ride" | "earth" | "cloud" | "sea" | "snow" | "lake" | "hedge" | "tab" | "line";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 43, "gold", "room"),        // THE HOOK: the old drop opens its eyes and looks at him strictly
  S(2, 43, 86, "gold", "win"),        // older than the SUN: the sun gets a baby bonnet
  S(3, 86, 142, "space", "space"),    // ICE floating in space, snoring
  S(4, 142, 193, "space", "born"),    // before our sun was BORN: the baby sun switches on, everybody squints
  S(5, 193, 222, "space", "ride"),    // it rode in: the rock bus
  S(6, 222, 249, "space", "ride"),    // on space ROCKS: the driver, the grumpy bus, somebody overtakes
  S(7, 249, 290, "space", "earth"),   // crashed into EARTH
  S(8, 290, 322, "gold", "cloud"),    // a CLOUD (it sneezes little drops)
  S(9, 322, 346, "gold", "sea"),      // an OCEAN
  S(10, 346, 377, "space", "snow"),   // a SNOWMAN
  S(11, 377, 423, "gold", "lake"),    // a DINOSAUR drank it
  S(12, 423, 477, "rose", "hedge"),   // and it came back OUT: OOPS
  S(13, 477, 520, "rose", "tab"),     // not FRESH: BEAN stares, the drop shakes itself
  S(14, 520, 563, "gold", "line"),    // just next in LINE: back along the queue
  S(15, 563, TOTAL, "gold", "room"),  // THE LAST LAUGH: the dinosaur wants a second serving = frame 0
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

// ---------------- THE PLACES ----------------
export const HEAD_Y = 1.3;
const PN: Place[] = ["room", "win", "space", "born", "ride", "earth", "cloud", "sea", "snow", "lake", "hedge", "tab", "line"];
export const PL = Object.fromEntries(PN.map((p, i) => [p, [i * 40, 0, 0]])) as unknown as Record<Place, V3>;
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z = 0) => at(PL[p], x, y, z);
/** the room's clock runs through frame 0 (-37 .. 42) */
const gR = (f: number) => (f >= 563 ? f - TOTAL : f);
const T = k1;
const wob = (f: number, w: number, ph = 0) => Math.sin(f * w + ph);
/** a short nervous shiver */
const shv = (f: number, a: number, b: number, k: number, w = 2.1) => k * Math.sin(f * w) * win(f, a, b, 2, 4);

// ================================================================ THE OLD DROP ================================================================
export type Skin = "water" | "ice" | "cloud" | "sea" | "snow";
export type Hat = "none" | "knit" | "driver" | "helmet" | "flyer" | "captain" | "top" | "straw" | "shower";
export type Mouth = "smile" | "grin" | "o" | "flat" | "wobble" | "tight" | "frown";
/** p = its middle, z = depth, s = width (m); wx / hy = the block's proportions (1 = 1 broad, .94 high), fk = the size of the face; gy / gr = the glasses slipped down / tilted; mo = the moustache puffed up; feet 0..1 */
export type Old = { key: string; p: V3; z: number; s: number; wx: number; hy: number; fk: number; fy: number; sq: number; roll: number; skin: Skin; look: [number, number]; lid: number; lidR: number; brow: number; strict: number; mouth: Mouth; gy: number; gr: number; mo: number; hat: Hat; hatY: number; hatR: number; blush: number; feet: number; step: number; nose: number; scarf: number; dim: number; pupil: number; happy: number };
const O0 = (key: string, p: V3, s: number, o: Partial<Old> = {}): Old => ({ key, p, z: 0, s, wx: 1, hy: 1, fk: 1, fy: 0, sq: 0, roll: 0, skin: "water", look: [0, 0], lid: 0.3, lidR: 0.3, brow: 0, strict: 0, mouth: "flat", gy: 0, gr: 0, mo: 0, hat: "none", hatY: 0, hatR: 0, blush: 0.5, feet: 0, step: 0, nose: 0, scarf: 0, dim: 0, pupil: 1, happy: 0, ...o });
const lidO = (o: Old, k: number) => { o.lid = Math.max(o.lid, k); o.lidR = Math.max(o.lidR, k); };
/** the hook and the last laugh as the drop lives them (g -37 .. 43) */
const inGlass = (g: number): Old => {
  const j = clamp01((g + 38) / 6), y = 0.232 + (g < BEAT.land14 - TOTAL ? 0.62 * (1 - j * j) : 0), o = O0("old", at0("room", 0.31, y), 0.42);
  o.sq = ring(g, BEAT.land14 - TOTAL, -0.16, 3, 0.9) + T(g, [[-28, 0], [-25, 0.05], [-20, -0.05], [-10, -0.03], [0, -0.02], [6, 0], [BEAT.grows - 3, -0.03], [BEAT.grows + 3, 0.085], [36, 0.07], [43, 0.07]]) + 0.008 * wob(g, 0.3);
  o.gr = g < -20 ? T(g, [[-37, -0.16], [-29, -0.16], [-26, 0.05], [-24, 0]]) : 0; o.gy = g < -20 ? T(g, [[-37, 0.02], [-32, 0.05], [-28, 0.05], [-25, -0.01], [-23, 0]]) : 0;
  o.look = [T(g, [[-37, 0], [-24, 0], [-21, 0], [-18, 0], [-14, -0.8], [28, -0.85], [33, -0.3], [36, 0], [43, 0]]), T(g, [[-37, 0.4], [-25, 0], [-22, -0.95], [-17, -0.95], [-14, 0.05], [28, 0.0], [34, -0.95], [43, -0.95]])];
  o.lid = Math.max(T(g, [[-37, 0.1], [-30, 0.42], [-12, 0.5], [-8, 0.95], [1, 0.95], [BEAT.opens + 1, 0.26], [43, 0.2]]), lidEnv(g, 21, 1, 1, 1.5)); o.lidR = Math.max(T(g, [[-37, 0.1], [-30, 0.42], [-12, 0.5], [-8, 0.95], [-6, 0.95], [-3, 0.36], [BEAT.opens, 0.26], [43, 0.2]]), lidEnv(g, 21, 1, 1, 1.5));
  o.strict = T(g, [[-37, 0], [-13, 0.1], [-2, 0.7], [BEAT.strict, 1], [28, 1], [34, 0.2]]); o.brow = T(g, [[-22, 0], [-20, 1.2], [-15, 0], [28, 0], [34, 1]]); o.mouth = g < -31 ? "o" : g < -22 ? "frown" : "flat"; o.mo = ring(g, BEAT.strict, 0.25, 4, 0.8) + ring(g, -26, 0.3, 4, 0.8); o.roll = T(g, [[0, 0], [8, -0.05], [28, -0.05], [34, 0]]); return o;
};
/** the lake's surface falls in steps while he drinks (m) */
export const lakeAt = (f: number) => 0.56 - 0.08 * BEAT.sip.reduce((q, a) => q + smooth((f - a) / 3), 0) + 0.006 * Math.sin(f * 0.35);
export const BANK = 0.27, HEDGE_H = 0.56, HEDGE_X = 0.3;
export const oldAt = (f: number): Old[] => {
  const id = shotAt(f).id;
  if (id === 1 || id === 15) return [inGlass(gR(f))];
  if (id === 2) { const o = O0("old", at0("win", -0.3, 0.232), 0.42); o.sq = 0.02 * wob(f, 0.25) + ring(f, BEAT.bonnet + 4, 0.05, 4, 0.8) + 0.05 * win(f, 50, 62, 4, 4); o.look = [T(f, [[43, 0.75], [70, 0.75], [77, 0], [86, 0]]), T(f, [[43, -0.9], [70, -0.9], [77, 0], [86, 0]])]; o.lid = o.lidR = 0.24; lidO(o, lidEnv(f, 55, 1, 1, 1.5)); lidO(o, T(f, [[74, 0], [78, 0.45], [86, 0.45]])); o.brow = T(f, [[43, 0.2], [52, 1.2], [66, 0.6], [76, 0]]); o.strict = T(f, [[43, 0.1], [57, 0.6], [68, 0]]); o.mouth = f > 70 ? "smile" : "flat"; o.roll = T(f, [[43, 0.02], [56, 0.08], [66, 0.05], [76, -0.03]]) ; o.mo = ring(f, 72, 0.35, 4, 0.8); return [o]; }
  if (id === 3) { const a = f - 86, sn = Math.sin((f - 85) * 2 * Math.PI / 14), wk = smooth((f - 109) / 3) * (1 - smooth((f - 134) / 4)), o = O0("old", at0("space", 0.01 + 0.0016 * a + swing(f, BEAT.bump, 0.05, 9, 0.35), 0.75 + 0.03 * wob(a, 0.12)), 0.48, { skin: "ice", hat: "knit" }); o.sq = 0.045 * sn * (1 - wk); o.roll = 0.07 * wob(a, 0.1, 0.6) + swing(f, BEAT.bump, -0.16, 8, 0.4); o.lid = 1 - 0.62 * wk; o.lidR = 1 - 0.75 * smooth((f - 110) / 3) * (1 - smooth((f - 133) / 4)); if (wk < 0.05) o.lid = o.lidR = 1; o.look = [T(f, [[109, 0.9], [118, 0.9], [122, 0]]), T(f, [[109, -0.3], [122, 0]])]; o.strict = 0.9 * wk; o.mouth = wk > 0.3 ? "flat" : sn > 0.2 ? "o" : "flat"; o.mo = 0.3 * Math.max(0, sn) * (1 - wk); o.gy = 0.03 * (1 - wk); return [o]; }
  if (id === 4) { const o = O0("old", at0("born", 0, 0.24 + 0.012 * wob(f, 0.2)), 0.46, { skin: "ice", hat: "knit" }), on = f >= BEAT.born; o.dim = litAt(f) > 0.5 ? 0 : 0.34 * (1 - litAt(f)); o.look = [0, -0.95]; o.lid = o.lidR = 0.2; o.brow = T(f, [[142, 0.3], [156, 1.3], [175, 1.3], [178, -0.2]]); o.mouth = f < 157 ? "flat" : on && f > 184 ? "flat" : "o"; if (on) { lidO(o, T(f, [[175, 0.1], [177, 0.8], [181, 0.84], [184, 0.66], [193, 0.6]])); o.strict = smooth((f - 176) / 3); } lidO(o, lidEnv(f, 150, 1, 1, 1.5)); o.sq = ring(f, BEAT.born, -0.1, 4, 0.8) + 0.012 * wob(f, 0.24); o.roll = 0.02 * wob(f, 0.13); o.gy = on ? ring(f, BEAT.born, 0.04, 5, 0.8) : 0; o.hatY = on ? 0.09 * Math.sin(clamp01((f - BEAT.born) / 9) * Math.PI) : 0; return [o]; }
  if (id === 5) { const [, y] = busAt(f), b = 0.05 * Math.abs(Math.sin((f - 193) * 0.52)), o = O0("old", at0("ride", -0.42 + busAt(f)[0], y + 0.56 + b), 0.45, { hat: "driver", skin: "ice" }); o.roll = busAt(f)[2] + 0.04 * wob(f, 0.52); o.sq = -0.05 * Math.cos((f - 193) * 1.04); o.hatY = 0.6 * b; o.look = [0.75, 0.1]; o.lid = o.lidR = 0.3; o.strict = 0.5; o.gr = 0.05 * wob(f, 0.8); lidO(o, lidEnv(f, 210, 1, 1, 1.5)); return [o]; }
  if (id === 6) { const b = 0.022 * Math.abs(Math.sin((f - 193) * 0.52)), o = O0("old", at0("ride", -0.22, 0.8 + b), 0.46, { hat: "driver", skin: "ice" }); o.roll = -0.05 + 0.035 * wob(f, 0.52); o.sq = -0.03 * Math.cos((f - 193) * 1.04); o.hatY = 0.7 * b; o.look = [T(f, [[222, 0.2], [229, 0.2], [233, 0.95], [243, 0.95], [246, 0]]), T(f, [[222, 0], [232, 0.05], [240, 0.05]])]; o.lid = o.lidR = 0.28; o.strict = T(f, [[222, 0.3], [232, 0.3], [236, 1], [249, 1]]); o.brow = T(f, [[230, 0], [233, 0.8], [238, 0]]); o.mouth = f > 233 ? "frown" : "flat"; lidO(o, lidEnv(f, 227, 1, 1, 1.5)); o.mo = ring(f, 236, 0.35, 4, 0.8); return [o]; }
  if (id === 7) { if (f < BEAT.hit + 2) { const [x, y, s, r] = fallAt(f); return [O0("old", at0("earth", x, y + 0.44 * s), 0.52 * s, { hat: "helmet", skin: "ice", z: 0.02, roll: r, look: [0, 0.95], lid: 0, lidR: 0, brow: 1.5, mouth: "o", hatY: 0.05 })]; }
    const a = f - BEAT.pops, u = clamp01(a / 7), o = O0("old", at0("earth", 0.02, 1.36 + (a < 7 ? 0.52 * u * (1 - u) * 4 * 0.5 - 0.35 * (1 - u) : 0)), 0.42 * smooth((f - BEAT.hit - 1) / 3), { hat: "helmet", z: -0.06 }); if (f < BEAT.pops - 1) return []; o.sq = ring(f, BEAT.pops + 7, -0.14, 3, 0.9); o.roll = swing(f, BEAT.pops, 0.12, 6, 0.6); o.gr = 0.22; o.hatR = -0.12; o.look = [0.8 * wob(f, 0.7), 0.5 * wob(f, 0.7, 1.6)]; o.lid = 0.1; o.lidR = 0.35; o.mouth = "wobble"; o.feet = 1; return [o]; }
  if (id === 8) { const sn = f - BEAT.sneeze, pre = smooth((f - BEAT.sneeze + 9) / 8) * (sn < 0 ? 1 : 0), o = O0("old", at0("cloud", 0.02 * wob(f, 0.14), 0.82 + 0.02 * wob(f, 0.2)), 0.62, { skin: "cloud", hat: "flyer", wx: 1.62, hy: 0.98, fy: 0.02 }); o.sq = 0.012 * wob(f, 0.3) + 0.12 * pre + ring(f, BEAT.sneeze, -0.2, 4, 0.75); o.look = [T(f, [[290, 0], [300, 0]]), T(f, [[290, 0], [304, -0.7]])]; o.lid = o.lidR = T(f, [[290, 0.3], [303, 0.3], [310, 0.75], [312, 1], [315, 1], [317, 0.3]]); lidO(o, lidEnv(f, 296, 1, 1, 1.5)); o.brow = 1.4 * pre; o.mouth = f < 303 ? "smile" : sn < 0 ? "wobble" : sn < 3 ? "o" : "flat"; o.mo = 0.3 * pre * wob(f, 1.9) + ring(f, BEAT.sneeze, 0.7, 4, 0.8); o.gy = ring(f, BEAT.sneeze, 0.06, 5, 0.6); o.hatY = 0.12 * Math.sin(clamp01(sn / 9) * Math.PI) * (sn > 0 ? 1 : 0); return [o]; }
  if (id === 9) { const o = O0("old", at0("sea", 0.05 * wob(f, 0.22), 0.6 + 0.05 * wob(f, 0.34) + ring(f, BEAT.waveUp, 0.05, 6, 0.4)), 0.66, { skin: "sea", hat: "captain", wx: 1.16, hy: 1.04, z: -0.2 }); o.roll = 0.09 * wob(f, 0.22, 0.8); o.look = [T(f, [[322, 0], [330, 0], [333, -0.85], [337, -0.85], [340, 0.85]]), 0.1]; o.lid = o.lidR = 0.26; o.brow = 0.4; o.mouth = "smile"; o.hatY = 0.02; o.mo = 0.15 * wob(f, 0.5); lidO(o, lidEnv(f, 327, 1, 1, 1.5)); return [o]; }
  if (id === 10) { const d = 1.0 * (1 - clamp01((f - 346) / (BEAT.head9 - 346)) ** 2), o = O0("old", at0("snow", 0.02, 1.07 + (f < BEAT.head9 ? d : 0)), 0.66, { skin: "snow", hat: "top", wx: 1, hy: 0.86, nose: 1, scarf: 1, z: 0.02 }); o.sq = ring(f, BEAT.head9, -0.14, 3.4, 0.85) + ring(f, BEAT.snowHat, -0.09, 4, 0.8); o.hatY = f < BEAT.head9 ? 0.16 : 0.2 * Math.max(0, 1 - ((f - BEAT.head9) / 6) ** 2) * (f < BEAT.head9 + 6 ? 1 : 0) ; o.look = [T(f, [[346, 0], [356, 0], [359, 0.8], [362, 0.2], [366, 0]]), T(f, [[346, 0.8], [354, 0.2], [361, -0.95], [364, -0.95], [368, 0]])]; o.lid = o.lidR = T(f, [[346, 0], [354, 0.2], [363, 0.1], [366, 0.52], [377, 0.5]]); lidO(o, lidEnv(f, 364.5, 1, 1, 1)); o.mouth = f < 353 ? "o" : f < 364 ? "smile" : "frown"; o.strict = 0.8 * smooth((f - 365) / 3); o.roll = ring(f, BEAT.head9, 0.05, 5, 0.7); return [o]; }
  if (id === 11) { const L = lakeAt(f), sink = smooth((f - 412) / 6), o = O0("old", at0("lake", 0.56 - 0.02 * stepOf(f, 403, 413), L + 0.1 + 0.018 * wob(f, 0.3) - 0.5 * sink), 0.42, { hat: "straw", z: -0.12 }); o.roll = 0.05 * wob(f, 0.23); o.look = [T(f, [[377, 0], [386, -0.85], [400, -0.85], [404, -0.6], [409, 0], [412, -0.9]]), T(f, [[377, 0], [392, -0.2], [403, 0.9], [412, 0.6]])]; o.lid = o.lidR = T(f, [[377, 0.4], [400, 0.35], [404, 0]]); lidO(o, lidEnv(f, 390, 1, 1, 1.5)); o.brow = T(f, [[400, 0], [404, 1.4]]); o.mouth = f < 384 ? "smile" : f < 403 ? "flat" : "o"; o.happy = 0; return sink > 0.98 ? [] : [o]; }
  if (id === 12) { const x = T(f, [[BEAT.stepsIn, 1.32], [BEAT.out - 1, 0.62]]), st = f < BEAT.out ? Math.abs(Math.sin((f - BEAT.stepsIn) * 0.74)) : 0; if (f < BEAT.stepsIn) return []; const o = O0("old", at0("hedge", x, 0.285 + 0.045 * st), 0.48, { hat: "shower", feet: 1, z: 0.05 }); o.step = f < BEAT.out ? Math.sin((f - BEAT.stepsIn) * 0.74) : 0; o.roll = 0.07 * o.step + shv(f, 466, 477, 0.02); o.sq = -0.03 * Math.cos((f - BEAT.stepsIn) * 1.48) * (f < BEAT.out ? 1 : 0) + ring(f, BEAT.out, -0.07, 4, 0.8); o.look = [T(f, [[447, -0.5], [462, -0.3], [466, 0]]), 0.05]; o.lid = o.lidR = lidEnv(f, 472, 1, 0.6, 1.2); o.pupil = 0.62; o.brow = 1.5; o.mouth = "wobble"; o.gr = 0.14; o.blush = 1; o.mo = shv(f, 447, 477, 0.12, 1.7); return [o]; }
  if (id === 13) { const k = win(f, BEAT.shake - 1, BEAT.shake + 12, 2, 3), o = O0("old", at0("tab", -0.34, 0.232), 0.42); o.roll = 0.17 * Math.sin((f - BEAT.shake) * 1.5) * k; o.sq = T(f, [[477, 0], [483, -0.09], [486, 0.06], [496, 0.02], [500, 0]]) + 0.008 * wob(f, 0.3); o.hatY = 0; o.gr = 0.12 * Math.sin((f - BEAT.shake) * 1.5 - 0.9) * k + T(f, [[498, 0.0], [505, 0]]); o.lid = o.lidR = T(f, [[477, 0.34], [484, 0.9], [498, 0.9], [501, 0.35], [520, 0.4]]); o.look = [T(f, [[477, 0.85], [499, 0.85], [510, 0.85], [514, 0]]), T(f, [[477, -0.35], [510, -0.35], [514, 0]])]; o.strict = 0.3; o.mouth = f > 484 && f < 499 ? "wobble" : "flat"; o.mo = 0.35 * Math.sin((f - BEAT.shake) * 1.5 - 1.5) * k; o.brow = T(f, [[500, 0], [506, 0.8], [514, 0]]); return [o]; }
  if (id === 14) { const o = O0("old", at0("line", 0.86, 2.06 + 0.17), 0.36, { z: -0.24 }); o.look = [T(f, [[520, -0.6], [543, -0.6], [547, 0]]), T(f, [[520, 0], [547, 0.75]])]; o.lid = o.lidR = 0.45; lidO(o, lidEnv(f, 540, 1, 1, 1.5)); o.sq = ring(f, BEAT.next, 0.09, 4, 0.8) + 0.01 * wob(f, 0.3); o.mouth = "flat"; o.mo = ring(f, BEAT.next, 0.3, 4, 0.8); return [o]; }
  return [];
};
/** how far out of the glass: the glass itself: middle of its foot, width (m); wb = it wobbles (rad) */
export type Glass = { p: V3; z: number; s: number; roll: number; lv: number };
export const glassAt = (f: number): Glass | null => { const id = shotAt(f).id, g = gR(f);
  if (id === 1 || id === 15) return { p: at0("room", 0.31, 0), z: 0, s: 0.54, roll: ring(g, BEAT.land14 - TOTAL, 0.02, 4, 1.1) + 0.012 * win(g, 22, 34, 3, 4) * wob(g, 1.3), lv: 0.2 + ring(g, BEAT.land14 - TOTAL, 0.05, 4, 0.8) };
  if (id === 2) return { p: at0("win", -0.3, 0), z: 0, s: 0.54, roll: 0, lv: 0.2 }; if (id === 13) return { p: at0("tab", -0.34, 0), z: 0, s: 0.54, roll: 0.02 * Math.sin((f - BEAT.shake) * 1.5 + 1) * win(f, BEAT.shake - 1, BEAT.shake + 12, 2, 3), lv: 0.2 + 0.03 * Math.sin(f * 1.2) * win(f, BEAT.shake, BEAT.shake + 14, 2, 5) }; if (id === 14) return { p: at0("line", 0.86, 2.06), z: -0.24, s: 0.46, roll: 0, lv: 0.2 }; return null; };

// ================================================================ THE SUN ================================================================
/** p = its middle; s = width; lit 0..1; bonnet = where the baby bonnet is (1 = far above .. 0 = on, 2 = none); curl = the flat tuft of the newborn */
export type Sun = { p: V3; z: number; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: Mouth; brow: number; worry: number; blush: number; lit: number; bonnet: number; curl: number; happy: number; pupil: number; ray: number; dim: number };
const N0 = (p: V3, s: number, o: Partial<Sun> = {}): Sun => ({ p, z: -3, s, sq: 0, roll: 0, look: [0, 0], lid: 0, mouth: "smile", brow: 0, worry: 0, blush: 1, lit: 1, bonnet: 2, curl: 0, happy: 0, pupil: 1, ray: 0, dim: 0, ...o });
/** the light of the newborn sun: it stutters like a lamp, then stays on */
export const litAt = (f: number): number => { if (shotAt(f).id !== 4) return 1; if (f >= BEAT.born) return smooth((f - BEAT.born + 1.5) / 2); return Math.max(0, ...BEAT.flick.map((a, i) => (0.2 + 0.08 * i) * win(f, a - 1, a + 5, 2, 3))); };
export const sunAt = (f: number): Sun | null => {
  const id = shotAt(f).id;
  if (id === 1 || id === 15) { const g = gR(f), x = 0.31 + (g < -20 ? 0.74 * smooth((g - (BEAT.sunOff[0] - TOTAL)) / 7) : 0.74 * (1 - T(g, [[BEAT.sunOn[0] - TOTAL, 0], [BEAT.sunOn[1] - TOTAL - 2, 1.05], [0, 1]]))); if (g > -27 && g < -8) return null; const o = N0(at0("room", x, 0.79 + 0.008 * wob(g, 0.3)), 0.4); o.look = [T(g, [[-37, 0], [-35, 0.8], [-33, 0.8], [-9, -0.6], [0, -0.55], [6, 0], [43, 0]]), T(g, [[-37, 0.8], [0, 0.75], [20, 0.8], [43, 0.85]])]; o.mouth = g < -20 ? "o" : "smile"; o.brow = g < -20 ? 1.2 : 0.3; o.lid = Math.max(lidEnv(g, 17, 1, 1, 1.5), lidEnv(g, 36, 1, 1, 1.5)); o.roll = g < -20 ? 0.12 * smooth((g + 34) / 4) : 0.02 * wob(g, 0.2); o.sq = 0.015 * wob(g, 0.35); return o; }
  if (id === 2) { const h = f - BEAT.bonnet, o = N0(at0("win", 0.16, 0.74 + 0.01 * wob(f, 0.3)), 0.58); o.bonnet = f < BEAT.drops ? 1 : clamp01(1 - ((f - BEAT.drops) / (BEAT.bonnet - BEAT.drops)) ** 2); if (f < BEAT.drops - 1) o.bonnet = 2; o.sq = 0.012 * wob(f, 0.35) + ring(f, BEAT.bonnet, -0.13, 4, 0.8); o.look = h < 0 ? [T(f, [[43, -0.6], [57, -0.6], [61, 0]]), T(f, [[43, 0.6], [57, 0.6], [61, -0.95]])] : [T(f, [[67, 0], [74, 0], [77, -0.7]]), T(f, [[67, -0.9], [71, 0], [77, 0.6]])]; o.mouth = f < 59 ? "grin" : h < 8 ? "o" : "wobble"; o.brow = f < 59 ? 0.4 : 1.4; o.worry = smooth((f - 66) / 5); o.pupil = h > 0 && h < 9 ? 0.62 : 1; o.blush = 1 + 0.8 * smooth((f - 66) / 6); o.happy = f > 49 && f < 56 ? 1 : 0; o.lid = Math.max(lidEnv(f, 59, 1, 0.5, 1), lidEnv(f, 81, 1, 1, 1.5)); o.roll = 0.03 * wob(f, 0.25) + shv(f, 74, 90, 0.012); return o; }
  if (id === 4) { const l = litAt(f), on = f >= BEAT.born, h = f - BEAT.born, o = N0(at0("born", 0, 1.06 + 0.015 * wob(f, 0.15)), on ? 0.84 : T(f, [[142, 0.6], [156, 0.63], [159, 0.68], [163, 0.65], [166, 0.71], [168, 0.68], [171, 0.75], [173, 0.7], [175, 0.6]]), { curl: 1, lit: on ? 1 : 0.55 * l, z: -0.6 }); o.sq = on ? ring(f, BEAT.born, 0.16, 4, 0.8) : 0.03 * wob(f, 0.22); o.dim = 0; o.lid = on ? T(f, [[175, 1], [177, 0], [193, 0]]) : 1; if (on) o.lid = Math.max(o.lid, lidEnv(f, 184, 1, 1, 1.5)); o.mouth = on ? (h < 6 ? "o" : "grin") : "flat"; o.look = [T(f, [[178, 0], [186, 0], [188, -0.6], [191, 0.6]]), T(f, [[175, 0], [186, 0.6]])]; o.ray = on ? T(f, [[175, 0], [178, 1.25], [181, 0.95], [184, 1]]) : 0; o.brow = on ? 0.8 : 0; o.blush = on ? 1.6 : 0; o.roll = on ? 0.05 * wob(f, 0.4) : 0.02 * wob(f, 0.5); return o; }
  return null;
};

// ================================================================ THE OTHER BLOCKS (ice, passengers, little drops) ================================================================
export type Blk = { key: string; p: V3; z: number; s: number; sq: number; roll: number; col: number; look: [number, number]; lid: number; mouth: Mouth; happy: number; brow: number; dim: number; stache: boolean };
const B0 = (key: string, p: V3, s: number, col: number, o: Partial<Blk> = {}): Blk => ({ key, p, z: 0, s, sq: 0, roll: 0, col, look: [0, 0], lid: 1, mouth: "flat", happy: 0, brow: 0, dim: 0, stache: false, ...o });
export const blksAt = (f: number): Blk[] => {
  const id = shotAt(f).id, out: Blk[] = [];
  if (id === 3) { const a = f - 86; ([[-0.47, 0.24, 0.36, 1, 0.09, 0], [0.5, 0.2, 0.38, 2, 0.11, 2], [0.53, 1.04, 0.32, 3, 0.13, 4], [-0.5, 1.0, 0.3, 4, 0.1, 1]] as number[][]).forEach(([x, y, s, c, w, ph], i) => { const hit = i === 1 ? T(f, [[86, 0.1], [BEAT.bump, -0.05], [BEAT.bump + 14, 0.05], [142, 0.09]]) : 0, sn = Math.sin(a * 0.45 + ph * 1.3); out.push(B0("ice" + i, at0("space", x + 0.02 * wob(a, w, ph) + hit, y + 0.035 * wob(a, w * 1.1, ph + 1) + (i === 1 ? T(f, [[86, 0], [BEAT.bump, 0.1], [142, 0.04]]) : 0)), s, c, { roll: 0.1 * wob(a, w * 0.8, ph) + (i === 1 ? swing(f, BEAT.bump, 0.2, 8, 0.35) : 0), sq: 0.035 * sn, mouth: sn > 0.35 ? "o" : "flat", z: -0.02 - 0.01 * i, lid: i === 1 && f > BEAT.bump + 1 && f < 128 ? T(f, [[109, 1], [111, 0.3], [122, 0.4], [127, 1]]) : 1, look: [-0.7, -0.2] })); }); return out; }
  if (id === 4) { const on = f >= BEAT.born; [[-0.56, 0.2, 0.38, 1], [0.56, 0.2, 0.38, 2]].forEach(([x, y, s, c], i) => out.push(B0("n" + i, at0("born", x, y + 0.012 * wob(f, 0.2, i * 2)), s, c, { dim: litAt(f) > 0.5 ? 0 : 0.34 * (1 - litAt(f)), look: [x < 0 ? 0.6 : -0.6, -0.9], lid: on ? T(f, [[175, 0], [177 + i, 0.86], [184, 0.7], [193, 0.62]]) : Math.max(0.1, lidEnv(f, 147 + 9 * i, 1, 1, 1.5)), mouth: on && f > 180 ? "wobble" : f > 156 ? "o" : "smile", brow: on ? 0 : 0.8, sq: ring(f, BEAT.born + i, -0.12, 4, 0.8) + 0.012 * wob(f, 0.25, i), roll: (i ? -1 : 1) * 0.04 }))); return out; }
  if (id === 5) { const [bx, by, r] = busAt(f); [[0.14, 1], [0.62, 2]].forEach(([x, c], i) => { const b = 0.05 * Math.abs(Math.sin((f - 193) * 0.52 + 0.8 * (i + 1))); out.push(B0("p" + i, at0("ride", x + bx, by + 0.53 + b - r * x * -1), 0.36, c, { roll: r + 0.05 * wob(f, 0.52, i + 1), sq: -0.05 * Math.cos((f - 193) * 1.04 + i), lid: lidEnv(f, 203 + 6 * i, 1, 1, 1.5), look: [i ? -0.5 : 0.6, 0.2], mouth: i ? "grin" : "o", brow: i ? 0.4 : 1.2, happy: i && f > 212 ? 1 : 0 })); }); return out; }
  if (id === 6) { const x = overAt(f); out.push(B0("ov", at0("ride", x, 1.015 + 0.03 * Math.abs(wob(f, 0.6))), 0.3, 3, { z: 0.03, roll: -0.06, happy: f > 233 && f < 244 ? 1 : 0, lid: 0, mouth: "grin", look: [-0.8, 0.2], brow: 0.6, sq: -0.04 * Math.cos(f * 1.2) })); return out; }
  if (id === 8) { for (let i = 0; i < 7; i++) { const a = f - BEAT.sneeze - 0.4 * i; if (a < 0) continue; const u = a / 12, sd = i % 2 ? 1 : -1, k = Math.floor(i / 2), x = sd * (0.18 + (0.3 + 0.17 * k) * u), y = 0.5 - 0.1 * u + (0.35 + 0.12 * k) * u * (1 - u * 0.9) * 1.1 - 0.12 * k * u; out.push(B0("d" + i, at0("cloud", x, y - 0.12), 0.19 * T(a, [[0, 0.2], [3, 1.1], [5, 1]]), [0, 1, 0, 4, 0, 2, 0][i], { z: 0.05 + 0.004 * i, roll: 0.25 * wob(f, 0.4, i), lid: 0, mouth: i % 3 ? "grin" : "o", happy: i % 3 === 1 ? 1 : 0, stache: true, look: [0, 0.3] })); } return out; }
  return out;
};
// ================================================================ THE SPACE ROCKS ================================================================
/** p = the middle of its body; s = width; seats = how many passengers' seat backs stand on it */
export type Rock = { key: string; p: V3; z: number; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: Mouth; angry: number; brow: number; seats: number; col: number };
const R0 = (key: string, p: V3, s: number, o: Partial<Rock> = {}): Rock => ({ key, p, z: 0, s, sq: 0, roll: 0, look: [0, 0], lid: 0.3, mouth: "frown", angry: 1, brow: 0, seats: 0, col: 0, ...o });
/** the bus: [x, y of its middle, roll] */
export const busAt = (f: number): [number, number, number] => [T(f, [[193, -0.22], [207, 0.04], [222, 0.08]]), 0.46 + 0.035 * wob(f, 0.4) + BEAT.bumps5.reduce((q, a) => q + 0.1 * Math.sin(clamp01((f - a) / 8) * Math.PI), 0), 0.035 * wob(f, 0.27) + BEAT.bumps5.reduce((q, a) => q + swing(f, a, 0.06, 6, 0.5), 0)];
/** the little one that overtakes */
export const overAt = (f: number) => T(f, [[BEAT.over5 - 7, 1.0], [BEAT.over5 + 1, 0.36], [249, 0.27]]);
/** the falling rock with its passenger: [x, y, scale, roll]: it follows wherever Earth ducks to */
export const earthX = (f: number) => T(f, [[BEAT.dodge[0] - 1, 0], [BEAT.dodge[0] + 4, -0.16], [BEAT.dodge[1] - 1, -0.16], [BEAT.dodge[1] + 4, 0.14], [BEAT.hit - 3, 0.14], [BEAT.hit, 0.06], [BEAT.hit + 6, 0]]);
export const fallAt = (f: number): [number, number, number, number] => { const u = clamp01((f - 249) / (BEAT.hit - 249)); return [0.42 * (1 - u) + earthX(f - 2.5) * u, 2.0 - 0.72 * u * u, 0.72 + 0.12 * u, 0.1 * wob(f, 0.45)]; };
export const rocksAt = (f: number): Rock[] => {
  const id = shotAt(f).id, out: Rock[] = [];
  if (id === 5) { const [x, y, r] = busAt(f); out.push(R0("bus", at0("ride", x + 0.08, y), 1.56, { roll: r, seats: 3, z: 0.02, sq: BEAT.bumps5.reduce((q, a) => q + ring(f, a + 8, -0.06, 3, 0.9), 0), look: [T(f, [[193, 0.8], [204, 0.8], [207, 0], [214, 0], [217, 0.8]]), T(f, [[193, 0], [203, 0], [207, -0.9], [214, -0.9], [217, 0.1]])], lid: Math.max(0.28, lidEnv(f, 199, 1, 1, 1.5)), brow: win(f, 205, 214, 2, 3) }));
    [[0, 1.52, 0.36, 1, 0.028], [2.2, 1.85, 0.26, 2, 0.02]].forEach(([x, y, s, c, v], i) => { const X = 1.0 - ((((f - 193) * v + x) % 2.6) + 2.6) % 2.6 + (i ? 0.2 : 0); out.push(R0("far" + i, at0("ride", X * 0.9 + 0.55, y + 0.03 * wob(f, 0.3, i)), s, { z: -0.9, col: c, roll: 0.12 * wob(f, 0.15, i), lid: 0.35, look: [-0.6, 0.3], mouth: "flat" })); }); return out; }
  if (id === 6) { out.push(R0("bus", at0("ride", 0.04, 0.32 + 0.022 * Math.abs(wob(f, 0.52))), 1.14, { roll: 0.02 * wob(f, 0.3), seats: 0, z: 0.02, look: [T(f, [[222, -0.4], [230, -0.4], [234, 0.8]]), T(f, [[222, -0.9], [246, -0.9]])], lid: Math.max(0.2, lidEnv(f, 240, 1, 1, 1.5)), brow: 0.4 })); out.push(R0("ov", at0("ride", overAt(f), 0.8 + 0.03 * Math.abs(wob(f, 0.6))), 0.44, { z: 0.02, col: 1, roll: -0.05, angry: 0, lid: 0.15, look: [-0.8, 0], mouth: "smile" })); return out; }
  if (id === 7 && f < BEAT.hit + 2) { const [x, y, s, r] = fallAt(f), q = f >= BEAT.hit ? 1 - 0.5 * (f - BEAT.hit) : 1; out.push(R0("fall", at0("earth", x, y), 0.94 * s * q, { z: 0.04, roll: r, look: [0, 0.95], lid: 0, mouth: "o", angry: 0, brow: 1.2, col: 0, sq: f >= BEAT.hit ? -0.3 : 0.05 })); return out; }
  return out;
};
// ================================================================ EARTH ================================================================
export type Earth = { p: V3; s: number; sq: number; roll: number; look: [number, number]; lid: number; mouth: Mouth; brow: number; worry: number; dizzy: number; turn: number };
export const earthAt = (f: number): Earth | null => { if (shotAt(f).id !== 7) return null; const h = f - BEAT.hit, x = earthX(f), v = earthX(f + 1) - earthX(f - 1);
  return { p: at0("earth", x, 0.62), s: 1.3, sq: 0.012 * wob(f, 0.3) + ring(f, BEAT.hit, -0.17, 5, 0.7), roll: -0.9 * v + (h > 0 ? swing(f, BEAT.hit, 0.06, 8, 0.5) : 0), look: h < 0 ? [clamp01((f - 249) / 4) * T(f, [[249, 0.6], [262, 0.1], [275, 0]]), -0.92] : [0.75 * Math.cos(f * 0.8), 0.7 * Math.sin(f * 0.8)], lid: h < 0 ? 0 : T(f, [[275, 1], [278, 1], [281, 0.22], [290, 0.22]]), mouth: h < 0 ? (f < 253 ? "smile" : "o") : "wobble", brow: h < 0 ? T(f, [[249, 0.3], [254, 1.5]]) : 0.4, worry: 1, dizzy: h > 5 ? 1 : 0, turn: 0.004 * (f - 249) }; };
// ================================================================ THE ANIMALS ================================================================
export type BK = "dino" | "mam" | "puffin" | "fish";
/** head only (p = the middle of the face) or the whole broad animal (body 1, p = the feet); s = width of the head */
export type Beast = { key: string; k: BK; p: V3; z: number; s: number; sq: number; hop: number; roll: number; look: [number, number]; lid: number; mouth: Mouth; brow: number; worry: number; happy: number; blush: number; body: number; pupil: number };
const V0 = (key: string, k: BK, p: V3, s: number, o: Partial<Beast> = {}): Beast => ({ key, k, p, z: 0, s, sq: 0, hop: 0, roll: 0, look: [0, 0], lid: 0.12, mouth: "smile", brow: 0, worry: 0, happy: 0, blush: 1, body: 0, pupil: 1, ...o });
/** heads that turn to the last in the queue */
const toBean = (f: number, d: number) => smooth((f - BEAT.allLook - d) / 4);
export const beastsAt = (f: number): Beast[] => {
  const id = shotAt(f).id;
  if (id === 9) return [["fishL", -0.55, BEAT.fishL, 0], ["fishR", 0.56, BEAT.fishR, 1]].map(([k, x, a, i]) => { const u = (f - (a as number)) / 13, y = 0.02 + 0.62 * 4 * u * (1 - u) * 0.8; return V0(k as string, "fish", at0("sea", (x as number) + 0.06 * (i ? -1 : 1) * u, u < 0 || u > 1 ? -0.4 : y), 0.32, { z: -0.1, roll: (i ? -1 : 1) * 0.35 * (u - 0.5), look: [i ? -0.8 : 0.8, 0.2], mouth: "o", brow: 1 }); });
  if (id === 10) return [V0("puf", "puffin", at0("snow", 0.7, 0), 0.32, { z: 0.03, look: [-0.8, T(f, [[346, -0.3], [361, -0.3], [364, -0.8]])], mouth: "smile", sq: ring(f, BEAT.head9 + 1, -0.12, 4, 0.8), hop: 0.07 * Math.sin(clamp01((f - BEAT.head9 - 1) / 7) * Math.PI), happy: f > 366 && f < 374 ? 1 : 0, brow: f > 351 ? 1 : 0, lid: lidEnv(f, 358, 1, 1, 1.5) })];
  if (id === 11) { const b = T(f, [[377, 0], [BEAT.bow, 0], [BEAT.bow + 7, 1], [BEAT.rise, 1], [BEAT.rise + 5, 0]]), gu = BEAT.sip.reduce((q, a) => q + ring(f, a, 0.05, 3, 0.8), 0); return [V0("dino", "dino", at0("lake", -0.36 + 0.03 * b, 1.0 - 0.39 * b), 0.76, { z: -0.6, sq: gu + 0.01 * wob(f, 0.25), roll: T(f, [[377, 0], [382, 0.04], [388, 0]]), look: [T(f, [[377, 0.8], [392, 0.8], [397, 0.3], [402, 0.6], [413, 0.6], [418, 0]]), T(f, [[377, 0.3], [392, 0.5], [402, 0], [418, -0.2]])], lid: Math.max(0.1, lidEnv(f, 382, 1, 1, 1.5), f > 419 ? 0.45 : 0), happy: f > BEAT.sip[0] + 1 && f < BEAT.sip[2] + 2 ? 1 : 0, mouth: f > 418 ? "tight" : "smile", brow: f < 392 ? 0.5 : 0.2, blush: 1 + 0.5 * smooth((f - 416) / 4) })]; }
  if (id === 12) { const k = smooth((f - BEAT.out) / 3); return [V0("dino", "dino", at0("hedge", -0.42, 0.885 + 0.006 * wob(f, 0.3) - 0.035 * k), 0.72, { z: -0.6, look: [T(f, [[423, -0.7], [429, -0.7], [432, 0.9], [436, 0.9], [440, -0.85], [463, -0.85], [466, 0.95], [469, 0.95], [472, -0.9]]), T(f, [[423, -0.8], [430, -0.8], [433, 0.1], [437, 0.1], [441, -0.85], [463, -0.85], [466, 0], [469, 0], [472, -0.9]])], lid: Math.max(0.08, lidEnv(f, 431, 1, 0.6, 1.2), lidEnv(f, 451, 1, 1, 1.5)), mouth: "tight", brow: 1.3, worry: 0.8, blush: 1.2 + 0.9 * smooth((f - 440) / 20), roll: 0.05 * wob(f, 0.3), sq: 0.012 * wob(f, 0.6) })]; }
  if (id === 14) { const a = toBean(f, 0), b = toBean(f, 2); return [V0("mam", "mam", at0("line", -0.92, 1.62), 0.62, { z: -0.25, body: 1, look: [0.8, 0.1 + 0.75 * b], lid: Math.max(0.42 - 0.3 * b, lidEnv(f, 537, 1, 1, 1.5)), mouth: "flat", brow: 0.8 * b, sq: 0.012 * wob(f, 0.25) }), V0("dino", "dino", at0("line", -0.1, 1.62), 0.62, { z: -0.25, body: 1, look: [0.8, 0.1 + 0.75 * a], lid: Math.max(0.1, lidEnv(f, 531, 1, 1, 1.5)), mouth: a > 0.5 ? "grin" : "smile", brow: 0.4 + 0.6 * a, sq: 0.012 * wob(f, 0.3, 1) })]; }
  if (id === 15) { const g = f, up = g < 583 ? T(g, [[BEAT.dinoUp[0], 0], [BEAT.dinoUp[0] + 4, 1.07], [BEAT.dinoUp[1] + 1, 1]]) : 1 - T(g, [[BEAT.dinoDown[0] - 2, 0], [BEAT.dinoDown[0], -0.05], [BEAT.dinoDown[1], 1]]); if (up < 0.01) return []; return [V0("dino", "dino", at0("room", 0.34, 0.14 + 0.66 * up), 0.42, { z: -2.2, look: [T(g, [[574, 0], [580, -0.1], [582, -0.9], [586, -0.9], [588, 0]]), T(g, [[574, 0.9], [580, 0.9], [582, 0.1], [586, 0.1], [588, 0.9]])], lid: lidEnv(g, 581, 1, 0.5, 1), mouth: "grin", brow: 1.3, worry: 0.6, blush: 1.4, roll: 0.04 * wob(g, 0.6) })]; }
  return [];
};
// ================================================================ LABELS ================================================================
/** k = its size (0 .. 1.1 .. 1); hw / hh = half width / height (m) */
export type Label = { key: string; p: V3; z: number; k: number; roll: number; lines: [string, number][]; hw: number; hh: number; c: string; bg: [string, string] };
export const labelsAt = (f: number): Label[] => { const id = shotAt(f).id, out: Label[] = [], hit = (a: number) => T(f, [[a - 3, 0], [a - 0.5, 1.12], [a + 2, 0.96], [a + 4, 1]]);
  if (id === 3 && f > BEAT.stamp - 3) out.push({ key: "stamp", p: at0("space", 0.06, 1.42), z: 0.06, k: hit(BEAT.stamp), roll: -0.035, lines: [["4.6 BILLION", 0.128], ["YEARS AGO", 0.076]], hw: 0.47, hh: 0.135, c: "#c81e5a", bg: ["#fff4dc", "#ffd0a0"] });
  if (id === 12 && f > BEAT.oops - 3) out.push({ key: "oops", p: at0("hedge", -0.42, 0.27), z: 0.08, k: hit(BEAT.oops), roll: 0.03, lines: [["OOPS", 0.2]], hw: 0.36, hh: 0.135, c: "#c81e5a", bg: ["#fff4dc", "#ffd0a0"] });
  if (id === 13 && f > BEAT.used - 3) out.push({ key: "used", p: at0("tab", -0.34, 0.72), z: 0.06, k: hit(BEAT.used), roll: -0.05, lines: [["USED", 0.17]], hw: 0.28, hh: 0.115, c: "#ffffff", bg: ["#ff5a4a", "#b81e4a"] });
  if (id === 14 && f > 521) out.push({ key: "next", p: at0("line", 0.72, 2.93), z: -0.2, k: 1 + ring(f, BEAT.next, 0.09, 4, 0.8), roll: 0, lines: [["NEXT!", 0.27]], hw: 0.47, hh: 0.17, c: f >= BEAT.next ? "#fff6b0" : "#c86a5a", bg: f >= BEAT.next ? ["#ff5a4a", "#b81e4a"] : ["#8a2a4a", "#5a1a3c"] });
  return out; };
/** little Zs in square puffs: [x, y, size] (place space) */
export const zsAt = (f: number): { p: V3; s: number; roll: number; key: string }[] => { if (shotAt(f).id !== 3) return []; const out: { p: V3; s: number; roll: number; key: string }[] = []; BEAT.snore.forEach((a, i) => { const u = (f - a) / 20; if (i === 1 || u <= 0 || u >= 1) return; out.push({ key: "z" + i, p: at0("space", 0.25 + 0.03 * u, 0.98 + 0.26 * u), s: 0.12 * Math.min(1, u * 5) * (u > 0.8 ? (1 - u) / 0.2 : 1), roll: 0.15 * Math.sin(f * 0.3) }); }); return out; };
/** the snow blocks of the snowman: [y of the foot, squash]; the lump of snow that lands on the hat */
export const snowAt = (f: number) => ({ mid: 0.42 + 0.9 * (1 - clamp01((f - 344) / (BEAT.mid9 - 344)) ** 2), sqB: ring(f, BEAT.mid9, -0.09, 3, 0.9) + ring(f, BEAT.head9, -0.07, 3, 0.9), sqM: ring(f, BEAT.mid9, -0.1, 3, 0.9) + ring(f, BEAT.head9, -0.1, 3, 0.9), lump: f < 357 ? -1 : 1.0 * (1 - clamp01((f - 357) / (BEAT.snowHat - 357)) ** 2) });
/** how fast space runs past in the ride (m per frame) */
export const RIDE_V = 0.055;

// ================================================================ THE PEOPLE ================================================================
export type Folk = "bean" | "knight" | "king";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "knight", "king"], ALL: Who[] = ["bean", "knight", "king"];
export const SIZE: Record<Who, number> = { bean: 1, knight: 1, king: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => (id === 14 ? ALL : [1, 13, 15].includes(id) ? ["bean"] : []);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => { const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined; if (id === 14) return at0("line", w === "bean" ? 0.84 : w === "king" ? 0 : -0.84, 0.0); return id === 13 ? at0("tab", 0.36, -0.78) : at0("room", -0.3, -0.8); };
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
const e1 = (f: number, kick: number, id: string, ...n: number[]): Ev => ({ f, kick, id, in: n });
export const EVENTS: Ev[] = [
  e1(BEAT.opens, 0, "eyesopen", 1), e1(BEAT.strict, 0, "STRICT", 1), e1(BEAT.hopA, 0.25, "beanhops", 1), e1(BEAT.grows, 0, "dropgrows", 1), e1(BEAT.looksUp, 0, "looksup", 1),
  e1(BEAT.sunSmiles, 0, "sunsmiles", 2), e1(BEAT.drops, 0, "bonnetfalls", 2), e1(BEAT.bonnet, 0.9, "BONNET", 2), e1(BEAT.lip, 0, "lipwobbles", 2),
  ...BEAT.snore.map((f, i) => e1(f, 0, "snore" + (i + 1), 3)), e1(BEAT.bump, 0.5, "icebump", 3), e1(BEAT.stamp, 0.7, "STAMP", 3),
  ...BEAT.flick.map((f, i) => e1(f, 0, "flicker" + (i + 1), 4)), e1(BEAT.born, 1.0, "BORN", 4), e1(BEAT.squint, 0, "squint", 4),
  ...BEAT.bumps5.map((f, i) => e1(f + 8, 0.6, "busbump" + (i + 1), 5)), e1(BEAT.over5, 0, "OVERTAKES", 6),
  e1(BEAT.sees, 0, "earthsees", 7), e1(BEAT.dodge[0], 0, "dodge1", 7), e1(BEAT.dodge[1], 0, "dodge2", 7), e1(BEAT.hit, 1.6, "CRASH", 7), e1(BEAT.pops, 0, "popsout", 7), e1(BEAT.pops + 7, 0.3, "standsonearth", 7),
  e1(BEAT.sneeze, 0.7, "SNEEZE", 8), e1(BEAT.waveUp, 0.3, "WAVE", 9), e1(BEAT.fishL, 0, "fish1", 9), e1(BEAT.fishR, 0, "fish2", 9), e1(BEAT.mid9, 0.6, "snowblock", 10), e1(BEAT.head9, 1.0, "SNOWHEAD", 10), e1(BEAT.snowHat, 0.5, "snowonhat", 10),
  e1(BEAT.hello, 0, "dinohello", 11), e1(BEAT.bow, 0, "dinobows", 11), ...BEAT.sip.map((f, i) => e1(f, 0.25, "sip" + (i + 1), 11)), e1(BEAT.gone, 0, "dropgone", 11),
  e1(BEAT.shifty[0], 0, "eyesright", 12), e1(BEAT.shifty[1], 0, "eyesleft", 12), ...[0, 1, 2, 3].map((i) => e1(BEAT.stepsIn + Math.round(4.25 * i), 0, "tap" + (i + 1), 12)), e1(BEAT.out, 0.4, "OUT", 12), e1(BEAT.oops, 0.7, "OOPS", 12),
  e1(BEAT.shake, 0, "SHAKE", 13), e1(BEAT.used, 0.8, "USED", 13), e1(BEAT.pull0, 0, "pullback", 14), e1(BEAT.next, 0.9, "NEXT", 14), e1(BEAT.allLook, 0, "alllook", 14),
  e1(BEAT.land14, 0.7, "DROPLANDS", 15), e1(BEAT.glasses, 0, "glasses", 15), e1(BEAT.sunOff[0], 0, "sunleaves", 15), e1(BEAT.dinoUp[0], 0, "DINO", 15), e1(BEAT.dinoDown[0], 0, "dinoducks", 15), e1(BEAT.sunOn[0], 0, "sunback", 15),
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number; /** the coloured glow on cheeks and brow */ spec: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, spec: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** a jump with a landing (n frames, h high) */
const jmp = (o: Pose, f: number, f0: number, n: number, h: number) => { const [y, q] = hopS(f, f0, n, h, 2); o.hop += y; o.sq += 0.42 * q; };
/** THE HOOK and THE LAST LAUGH as he lives them (g -37 .. 43): nose almost at the glass; the drop opens an eye; he jumps */
const hookBean = (o: Pose, g: number) => {
  const h = g - BEAT.hopA, din = win(g, -23, -12, 2, 2); o.turn = T(g, [[-37, 0.36], [-23, 0.36], [-21, 0.3], [-12, 0.36], [12, 0.38], [15, 0.24], [30, 0.3], [35, 0.2], [43, 0.2]]); o.pitch = T(g, [[-24, 0], [-21, -0.35], [-13, -0.35], [-10, 0.1], [32, 0.05], [37, -0.3], [43, -0.35]]);
  o.look = [T(g, [[-37, 0.85], [-24, 0.85], [-21, 0.7], [-13, 0.7], [-10, 0.9], [30, 0.9], [35, 0.55], [43, 0.55]]), T(g, [[-37, 0.3], [-24, 0.3], [-21, -0.85], [-13, -0.85], [-10, 0.35], [30, 0.35], [35, -0.8], [43, -0.85]])];
  o.eyeK = T(g, [[-37, 0.6], [-23, 0.6], [-20, 1.05], [-12, 0.9], [0, 0.75], [BEAT.hopA - 2, 0.75], [BEAT.hopA + 2, 1.15], [28, 0.7]]); o.pupil = 1 - 0.2 * o.eyeK; o.mouth = g < -23 ? "smile" : g < -11 ? "o" : g < 5 ? "purse" : g < 31 ? "o" : "wobble"; o.mk = g > BEAT.hopA && g < 24 ? 1.25 : 0.95; o.brow = 8 + 4 * o.eyeK; o.worry = T(g, [[-24, 0], [-20, 5], [-10, 1], [8, 1], [14, 5]]); o.blush = 1.1;
  o.bend = T(g, [[-37, 0.02], [-10, 0.02], [-3, 0.06], [10, 0.07], [BEAT.hopA + 1, -0.03], [30, 0.0], [43, 0]]); o.tilt = T(g, [[-37, 0], [-10, 0], [-2, 0.05], [10, 0.06], [15, -0.04], [30, 0.02], [43, 0]]) + 0.02 * din; lids(o, Math.max(lidEnv(g, 7, 1, 0.5, 1.2), lidEnv(g, 33, 1, 0.6, 1.4), lidEnv(g, -25, 1, 0.5, 1.2), lidEnv(g, -11, 1, 0.5, 1.2)));
  if (h >= -2) { jmp(o, g, BEAT.hopA, 8, 0.03); if (h > 0) o.hatY = 0.045 * Math.sin(clamp01(h / 10) * Math.PI); } if (g < -15) { jmp(o, g, BEAT.dinoUp[1] - TOTAL, 7, 0.022); o.hatY = 0.03 * Math.sin(clamp01((g + 21) / 9) * Math.PI); } o.sq += T(g, [[-37, 0], [-10, 0], [0, -0.02], [10, -0.02], [16, 0]]) + 0.004 * Math.sin(g * 0.27); o.shrug = 0.02 * win(g, 13, 30, 3, 6);
};
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; if (id === 1 || id === 15) { hookBean(o, gR(f)); return o; }
  if (id === 13) { const k = f - BEAT.used, sh = win(f, BEAT.shake, BEAT.shake + 13, 2, 4); o.turn = T(f, [[477, -0.36], [486, -0.36], [489, -0.24], [500, -0.34], [509, -0.34], [513, -0.05], [520, -0.05]]); o.look = [T(f, [[477, -0.9], [509, -0.85], [513, 0]]), T(f, [[477, 0.45], [500, 0.45], [503, -0.35], [509, -0.35], [513, 0]])]; o.mouth = f < 486 ? "flat" : f < BEAT.used ? "wobble" : f < 512 ? "o" : "frown"; o.mk = 1; o.eyeK = T(f, [[477, 0.35], [485, 0.4], [488, 0.9], [502, 0.8], [505, 1.15], [512, 0.8]]); o.brow = 6 + 6 * o.eyeK; o.worry = 5 * smooth((f - 486) / 4); o.pupil = 1 - 0.22 * o.eyeK; o.bend = T(f, [[477, -0.07], [485, -0.07], [489, 0.08], [499, 0.04], [505, 0.02]]); o.lean = 0.03 * sh; o.tilt = T(f, [[477, -0.06], [486, -0.05], [490, 0.05], [512, 0.04]]); lids(o, Math.max(lidEnv(f, 482, 1, 0.6, 1.2), 0.75 * win(f, 487, 497, 2, 2), lidEnv(f, 511, 1, 0.6, 1.2), 0.3 * smooth((f - 513) / 3))); if (k > -2) { jmp(o, f, BEAT.used, 7, 0.035); o.hatY = 0.05 * Math.sin(clamp01(k / 9) * Math.PI); } o.sq += 0.005 * wob(f, 0.27) - 0.03 * smooth((f - 512) / 4); o.shrug = 0.03 * sh; return o; }
  if (id === 14) { const n = f - BEAT.next; o.turn = T(f, [[520, 0], [526, 0], [530, -0.34], [540, -0.36], [547, -0.3], [563, -0.2]]); o.look = [T(f, [[520, 0], [526, 0], [530, -0.9], [552, -0.8], [556, 0]]), T(f, [[520, 0.1], [532, -0.1], [538, -0.9], [552, -0.8], [556, 0.05]])]; o.mouth = f < 527 ? "smile" : f < 553 ? "o" : "wobble"; o.mk = 1.1; o.eyeK = T(f, [[520, 0.2], [527, 0.3], [532, 0.9], [545, 1.1], [556, 0.8]]); o.brow = 6 + 7 * o.eyeK; o.worry = 6 * smooth((f - 540) / 5); o.pupil = 1 - 0.25 * o.eyeK; if (n > -2) { jmp(o, f, BEAT.next, 8, 0.06); o.hatY = 0.08 * Math.sin(clamp01(n / 10) * Math.PI); } o.sq += 0.006 * wob(f, 0.27) - 0.05 * smooth((f - 553) / 5); lids(o, Math.max(lidEnv(f, 528, 1, 0.6, 1.3), lidEnv(f, 555, 1, 0.8, 1.4))); o.tilt = 0.05 * smooth((f - 553) / 5); return o; }
  return o;
};
/** the two in front of him: they look ahead, then slowly turn round to the last in the queue */
const folkAct = (w: Folk, f: number, p: V3): Pose => { const o = P0(p), k = w === "king" ? 0 : 1, a = toBean(f, 1 + 2 * k); o.turn = -0.28 + 0.62 * a; o.look = [-0.8 + 1.65 * a, 0.0]; o.mouth = k ? (a > 0.5 ? "grin" : "flat") : a > 0.5 ? "smile" : "purse"; o.mk = 0.9; o.brow = 5 + 5 * a; o.eyeK = 0.2 + 0.2 * a; o.sq = 0.007 * wob(f, 0.24, k * 2) + ring(f, BEAT.allLook + 2 + 2 * k, -0.03, 4, 0.8); lids(o, Math.max(w === "king" ? 0.3 * (1 - a) : 0, lidEnv(f, 534 + 5 * k, 1, 0.8, 1.4), lidEnv(f, 553 + 4 * k, 1, 0.8, 1.4))); o.tilt = (k ? -0.03 : 0.03) * (1 - 2 * a); o.lean = 0.012 * wob(f, 0.2, k); return o; };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? (who === "bean" ? beanAct(f, p) : folkAct(who, f, p)) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.182];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 3, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const WR_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  vio: "#8a40dc", vioDk: "#4c2090", turq: "#18b8b4", turqDk: "#0a6a80", org: "#ff962a", orgDk: "#d04a1c", emer: "#12a868", emerDk: "#0a6a54", shoe: "#33244c", shoeDk: "#1c1230",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** a level lens: the plane z = 0 is w metres wide in the picture, the point (x, y) of the place stands at the height fy (0 top .. 1), in the middle */
const LV = (f: number, pl: Place, x: number, w: number, ease?: CK["ease"], y = 0, fy = 0.735): CK => { const h = w / 0.5625, d = h / (2 * Math.tan((40 * Math.PI) / 360)), P = PL[pl], cy = P[1] + y + h * (fy - 0.5); return { f, pos: [P[0] + x, cy, d], look: [P[0] + x, cy, 0], fov: 40, roll: 0, ease }; };
export const CAMS: Record<number, CK[]> = {
  1: [LV(0, "room", 0, 1.2), LV(43, "room", 0.01, 1.17, "push")],
  2: [LV(43, "win", -0.02, 1.36), LV(86, "win", -0.02, 1.26, "push")],
  3: [LV(86, "space", 0, 1.52), LV(142, "space", 0, 1.4, "push")],
  4: [LV(142, "born", 0, 1.62), LV(174, "born", 0, 1.52, "push"), LV(178, "born", 0, 1.64, "hit"), LV(193, "born", 0, 1.6, "lin")],
  5: [LV(193, "ride", 0.06, 1.94), LV(222, "ride", 0.06, 1.88, "lin")],
  6: [LV(222, "ride", 0.0, 1.4), LV(249, "ride", 0.0, 1.32, "push")],
  7: [LV(249, "earth", 0, 1.78), LV(274, "earth", 0, 1.7, "push"), LV(279, "earth", 0, 1.8, "hit"), LV(290, "earth", 0, 1.78, "lin")],
  8: [LV(290, "cloud", 0, 1.6), LV(322, "cloud", 0, 1.48, "push")],
  9: [LV(322, "sea", 0, 1.6), LV(346, "sea", 0, 1.52, "push")],
  10: [LV(346, "snow", 0.06, 1.84), LV(377, "snow", 0.06, 1.76, "push")],
  11: [LV(377, "lake", 0, 1.8), LV(423, "lake", 0, 1.72, "push")],
  12: [LV(423, "hedge", -0.12, 1.46), LV(444, "hedge", -0.12, 1.46, "lin"), LV(458, "hedge", 0, 1.76, "in"), LV(477, "hedge", 0, 1.72, "lin")],
  13: [LV(477, "tab", 0, 1.42), LV(520, "tab", 0, 1.32, "push")],
  14: [LV(520, "line", 0.84, 1.1, undefined, 1.3, 0.5), LV(BEAT.pull0, "line", 0.84, 1.08, "lin", 1.3, 0.5), LV(BEAT.pull1, "line", 0, 2.56, "in"), LV(563, "line", 0, 2.5, "lin")],
  15: [LV(563, "room", 0, 1.38), LV(576, "room", 0, 1.38, "lin"), LV(TOTAL, "room", 0, 1.2, "in")],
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
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: at(originOf(SHOTS[id - 1].place), 0, 0.5, 0), grade: 0.5 });
