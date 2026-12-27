// "Your train isn't moving" (TrainShort): the train illusion. What fills your eyes moves, so your brain believes that YOU move. Bean Stories short, timed to words.ts.
// TOTAL 552 frames (18.4 s, deliberately short and dense); the mix is exactly MIX_SAMPLES = 883200 samples at 48 kHz.
//
// THE PICTURE IDEA: YOUR BRAIN CATCHES A TRAIN THAT NEVER LEFT. BEAN beams in his compartment, everything rushes past ... the last blue carriage is gone, and there stands the platform with the grumpy BEAR.
//   Inside his hat THE BRAIN (a violet square with a far too big flat cap) drives a painted world on two square rollers. THE EYES are sure of it, THE INNER EAR sleeps. In the end the brain leaves without him ... and it all starts again.
//   RUNNING JOKE: the BEAR never moves: he stands in every window, in the painted world too, and on the beach.
// ONE TABLE: SHOTS / CUTS / BEAT, trainAt (the blue train), rollX (the painted world), brainAt, eyesAt, clerkAt, miniAt (his little train), ruleAt, arrowTurn, levelAt, featherAt, trophyAt, lidAt, boardAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/train/cues.mjs [out.json]`.
// PLACES (metres): COMP (0) the compartment, SIDE (40) the red train from outside, PLAT (80) the platform, CAB (120) the driver's cab, ARROW (140) the world over the portrait, DESK (160) the inner ear, STAGE (180) the podium, LAND (200) the viaduct, BEACH (220).
// SAFETY + gates: projects/train-short/TRAIN_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 552;
export const MIX_SAMPLES = 883200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm panel over the window */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["YOUR TRAIN", false]], 100], [[["ISN'T MOVING", true]], 106]];
export const HOOK_OUT = 60, HOOK_TOP = 0.128, HOOK_X = 0.52;
export const HOOK_PULSE = [14];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 552 frames = 46 beats of 12 frames = 150 BPM; beat k starts at frame k * 12 = sample k * 19200 */
export const LOOP_N = 23, BEATS = 46;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  hop1: 12, moving: WF.moving, except: WF.except, tail: 60, stop: 62, isnt: WF.isnt, seesBear: 70, bearBlinks: 75, lookCam: 78,
  out: WF.its, other: WF.other, tail3: 105, bugStep: 112,
  so: WF.so, sway: [124, 131, 138] as const, feel: WF.feel, winOn: 149, dive: 154,
  cab: WF.your2, capDrops: 170, capUp: 178, stomp: 182, rule: WF.rule,
  world: WF.if, rollStart: WF.everything, fast: WF.moves, painted: 238,
  arrow: 250, arrowGo: 261, you: WF.you2,
  ear: WF.and, nod1: 296, nod2: 310, barely: WF.feel2, bubbleMoves: WF.soft, feather: 334, thump: WF.start, eyeOpens: 353, shrug: 358,
  win0: WF.so2, trophyFalls: 380, win: WF.win, clerkNods: [391, 398] as const,
  step: WF.you3, proud: 414, plat: WF.anywhere, seesBear2: 430, grinDrops: 435, bearBlinks2: 440,
  hat: WF.your5, rattle: 450, lid: 456, launch: 458, gone: 466, left: WF.left, without: WF.without,
  empty: WF.you4, flips: [493, 496, 499] as const, bearLooks: 499, lidDrops: 508,
  beach: 512, shades: 519, beachBear: 525, comp: 536, startsAgain: 538, bubble: 506, bubbleOff: 541, endF: TOTAL,
} as const;

export type Look = "gold" | "hall" | "cab" | "desk" | "stage" | "land" | "beach";
export type Place = "comp" | "side" | "plat" | "cab" | "arrow" | "desk" | "stage" | "land" | "beach";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 43, "gold", "comp"),       // THE HOOK: everything rushes past, he beams
  S(2, 43, 82, "gold", "comp"),      // the last carriage is gone: the platform, the bear
  S(3, 82, 122, "hall", "side"),     // from outside: the blue train goes, the red one stands
  S(4, 122, 161, "gold", "comp"),    // why did you FEEL it: he sways on a still floor; the dive into his hat
  S(5, 161, 206, "cab", "cab"),      // the driver; RULE
  S(6, 206, 250, "cab", "cab"),      // the painted world runs; the eyes are sure
  S(7, 250, 288, "cab", "arrow"),    // the arrow swings over: YOU
  S(8, 288, 328, "desk", "desk"),    // the inner ear, half asleep
  S(9, 328, 368, "desk", "desk"),    // a hair; a feather
  S(10, 368, 406, "stage", "stage"), // the eyes WIN
  S(11, 406, 423, "hall", "plat"),   // arrived!
  S(12, 423, 448, "hall", "plat"),   // same platform, same bear, same clock
  S(13, 448, 467, "hall", "plat"),   // something in the hat
  S(14, 467, 490, "land", "land"),   // the brain on the viaduct
  S(15, 490, 512, "hall", "plat"),   // without you
  S(16, 512, 536, "beach", "beach"), // THE LAST LAUGH: on holiday; the bear is there too
  S(17, 536, TOTAL, "gold", "comp"), // it's moving! = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = { 1: 0.795, 2: 0.795, 3: 0.78, 4: 0.805, 5: 0.79, 6: 0.79, 7: 0.805, 8: 0.79, 9: 0.795, 10: 0.795, 11: 0.805, 12: 0.8, 13: 0.795, 14: 0.79, 15: 0.8, 16: 0.79, 17: 0.795 };
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), CY[s.id]]);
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


// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const COMP: V3 = [0, 0, 0], SIDE: V3 = [40, 0, 0], PLAT: V3 = [80, 0, 0], CAB: V3 = [120, 0, 0], ARROW: V3 = [140, 0, 0], DESK: V3 = [160, 0, 0], STAGE: V3 = [180, 0, 0], LAND: V3 = [200, 0, 0], BEACH: V3 = [220, 0, 0];
export const originOf = (p: Place): V3 => ({ comp: COMP, side: SIDE, plat: PLAT, cab: CAB, arrow: ARROW, desk: DESK, stage: STAGE, land: LAND, beach: BEACH })[p];
/** the bear on his platform as the compartment sees him (he never moves a millimetre) */
export const BEARC: V3 = [0.74, 0, -2.75];
/** the compartment's window (x0, x1, y0, y1, z) */
export const CWIN = { x0: -1.22, x1: 1.22, y0: 0.98, y1: 2.06, z: -0.55 };
/** the front seats (the calm ground of the captions), top and front */
export const SEAT = { y: 0.95, z0: 0.42, z1: 0.5 };
/** the blue train's side: its plane */
export const BLUEZ = -1.45;
/** the red train from outside: two windows (centre x, half width), sill, lintel */
export const RW = { x: [-0.44, 0.86] as [number, number], w: 0.52, y0: 1.0, y1: 1.96, roof: 2.34, ledge: 0.36, skirt: -0.72 };
export const BEARS: V3 = [0.95, 0, -3.1];
/** the platform: the door, the bear, the clock */
export const DOOR = { x: -0.62, w: 0.5, h: 2.06, z: -1.7 };
export const BEARP: V3 = [0.53, 0, -0.12];
/** the cab: the dash (the calm ground of the captions), the windscreen */
export const DASH = { y: 0.8, z0: 0.34, z1: 0.86 };
export const SCREEN = { x0: -1.02, x1: 1.02, y0: 1.42, y1: 2.72, z: -0.62 };
/** the enamel board RULE: middle, half size */
export const RULEB = { y: 2.62, w: 0.72, h: 0.3, z: -0.2 };
/** the arrow wall: the strip of the world, the pivot, the portrait (its opening) */
export const AW = { sy0: 2.66, sy1: 3.2, pivot: 2.3, px: 0.44, py0: 1.06, py1: 1.92, z: 0 };
export const TABLE = { y: 0.8, z0: 0.3, z1: 1.0 };
/** the podium's top */
export const POD = { y: 0.86, w: 0.62 };
export const RAIL = 0.62;

// ================================================================ THE BLUE TRAIN ================================================================
/** metres per frame at full speed: one broad window every PER metres (2.5 a second: nothing strobes) */
export const VB = 0.3, PER = 3.6;
const vEnd = (g: number) => VB * smooth((g + 14) / 9);   // (g = frames before the end: he falls for it again)
/** tail = the x of its last end (local), v = its speed; null = not there */
export const trainAt = (f: number): { tail: number; v: number } | null => {
  const id = shotAt(f).id; if (id === 1 || id === 2) return { tail: VB * (f - BEAT.tail), v: VB }; if (id === 3) return { tail: 0.36 * (f - BEAT.tail3) + 0.3, v: VB };
  if (id === 17) { const g = f - TOTAL; let d = 0; for (let h = g; h < -1e-6; h += 1) d += vEnd(h + 0.5) * Math.min(1, -h); return { tail: VB * -BEAT.tail - d, v: vEnd(g) }; } return null;
};
/** the soft light that comes in between two carriages: 0..1 = where it stands on its way across the compartment, -1 = none */
export const barAtF = (f: number): number => { const t = trainAt(f); if (!t || ![1, 2, 17].includes(shotAt(f).id) || t.v < 0.02) return -1; if (t.tail > -1.2) return -1; const u = (((t.tail + 0.9) % PER) + PER) % PER; return u / PER; };
export const barK = (f: number): number => { const t = trainAt(f); return t ? Math.min(1, t.v / VB) * (1 - smooth((t.tail + 2.4) / 1.4)) : 0; };

// ================================================================ THE PAINTED WORLD ================================================================
/** its speed, metres per frame */
export const rollV = (f: number): number => (f < BEAT.rollStart || f >= 368 ? 0 : k1(f, [[211, 0], [214, 0.05], [236, 0.055], [245, 0.11], [368, 0.11]]));
const RX: number[] = [];
/** how far it has run (metres): 0 when the painted bear stands in the middle */
export const rollX = (f: number): number => { if (!RX.length) { let s = 0; for (let i = 0; i <= TOTAL; i++) { RX.push(s); s += rollV(i + 0.5); } const z = RX[BEAT.painted]; for (let i = 0; i <= TOTAL; i++) RX[i] -= z; } const i = Math.floor(f), u = f - i; return RX[i] + (RX[Math.min(TOTAL, i + 1)] - RX[i]) * u; };

// ================================================================ INSIDE HIS HEAD ================================================================
export type FMouth = "smile" | "bliss" | "flat" | "o" | "grin" | "wobble" | "tight";
export type Guy = { p: V3; s: number; hop: number; sq: number; roll: number; turn: number; look: [number, number]; lid: number; brow: number; worry: number; mouth: FMouth; happy: number; eyeK: number; pupil: number; cap: number; capR: number; shades: number };
const G0 = (p: V3, s: number, o: Partial<Guy> = {}): Guy => ({ p, s, hop: 0, sq: 0, roll: 0, turn: 0, look: [0, 0], lid: 0, brow: 0, worry: 0, mouth: "smile", happy: 0, eyeK: 0, pupil: 1, cap: 0, capR: 0, shades: 0, ...o });
const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };
/** THE BRAIN, a violet square with a far too big flat cap; feet = p; cap > 0 = it slides down over his eyes */
export const brainAt = (f: number): Guy | null => {
  const id = shotAt(f).id;
  if (id === 5) { // proud; the cap drops over his eyes; he shakes it back up, stamps: RULE
    const o = G0(at(CAB, 0, 0.62, -0.08), 0.92), a = smooth((f - BEAT.capDrops) / 3) * (1 - smooth((f - BEAT.capUp) / 3)), [h, q] = hopS(f, BEAT.stomp, BEAT.rule - BEAT.stomp, 0.3, 4), L = f >= BEAT.rule; o.cap = a; o.capR = 0.05 * Math.sin(f * 0.3) + 0.09 * a - 0.1 * smooth((f - 178) / 4) * (1 - smooth((f - 190) / 6)); o.hop = h + 0.05 * Math.abs(Math.sin(((f - 161) / 12) * Math.PI)) * (f < 169 ? 1 : 0) + (f > 194 ? 0.045 * Math.abs(Math.sin(((f - 194) / 12) * Math.PI)) : 0); o.sq = q + ring(f, BEAT.capDrops + 1, -0.07, 3, 1) + 0.03 * Math.sin(f * 0.26); o.roll = 0.05 * Math.sin((f - 161) * 0.26) + (a > 0.5 ? 0.05 * Math.sin(f * 1.4) : 0);
    o.mouth = f < 169 ? "grin" : f < 180 ? "wobble" : f < 188 ? "tight" : "grin"; o.look = L ? [0, f < 194 ? -0.75 : 0] : [0, 0]; o.brow = L ? 1.4 : 0.8; o.eyeK = L ? 0.5 : 0.15; o.happy = f > 196 ? 1 : 0; o.turn = 0.4 * Math.sin((f - 161) * 0.1); return o; }
  if (id === 6) { // he leans into every curve of a painted world
    const v = rollV(f) / 0.12, k = smooth((f - 211) / 5), o = G0(at(CAB, 0.53, 0.74, -0.02), 0.62); o.turn = -0.5 + 0.4 * smooth((f - 236) / 4); o.look = [f < 228 ? -0.6 * k : 0.55, f < 211 ? 0 : f < 236 ? -0.75 : -0.2]; o.roll = k * (0.1 * Math.sin((f - 211) * 0.21) + 0.06 * v * Math.sin(f * 0.9)); o.sq = ring(f, 211, 0.1, 4, 0.9) + 0.03 * Math.sin(f * 0.53) * k; o.mouth = f < 211 ? "tight" : "grin"; o.happy = f > 239 ? 1 : 0; o.brow = 1; o.eyeK = 0.35 * k; o.capR = -0.1 * k - 0.1 * v; o.hop = 0.05 * v * Math.abs(Math.sin((f / 12) * Math.PI)); return o; }
  if (id === 10) return null;
  if (id === 16) { // on holiday
    const o = G0(at(BEACH, -0.3, 0.12, 0), 0.8); o.shades = smooth((f - BEAT.shades) / 3); o.roll = 0.045 * Math.sin((f - 512) * 0.26); o.sq = 0.035 * Math.sin((f - 512) * 0.52) + ring(f, 512, -0.12, 4, 0.8); o.mouth = "bliss"; o.lid = 0.3; o.brow = 0.8; o.look = [0, 0]; o.cap = 0; o.capR = -0.02; return o; }
  return null;
};
/** THE EYES: two squares with one big eye each, loud and sure */
export const eyesAt = (f: number): Guy | null => {
  const id = shotAt(f).id;
  if (id === 6) { const k = smooth((f - 211) / 4), v = rollV(f) / 0.12, o = G0(at(CAB, -0.47, 0.72, 0.02), 0.72); const dx = f < 211 ? 0 : 0.9 * Math.sin((f - 211) * 0.42); o.look = [f < 211 ? 0 : 0.2 + 0.7 * dx, f < 208 ? 0 : f < 246 ? -0.6 : 0]; o.eyeK = 0.2 + 0.6 * k; o.pupil = 1 - 0.2 * k; o.mouth = f < 211 ? "flat" : f < 236 ? "o" : "grin"; o.brow = 0.4 + k; const [h, q] = hopS(f, 236, 8, 0.2, 3); o.hop = h; o.sq = q + ring(f, 211, 0.12, 4, 0.9) + 0.025 * Math.sin(f * 0.9) * v; o.roll = 0.06 * k * Math.sin((f - 211) * 0.21); o.cap = -0.4 * k; return o; }
  if (id === 10) { // the winners
    const o = G0(at(STAGE, -0.05, POD.y, 0.02), 0.92), w = f >= BEAT.win, [h, q] = hopS(f, 370, 9, 0.18, 2); o.hop = h; o.sq = q; o.look = f < 379 ? [0, 0] : f < 387 ? [0.85, -0.85] : f < 392 ? [0.8, 0.2] : [0, 0]; o.mouth = w ? "grin" : f < 379 ? "smile" : "o"; o.brow = w ? 1.4 : 0.8; o.eyeK = w ? 0.35 : 0.5; o.happy = f > 393 ? 1 : 0; if (w) { const g = f - 387; o.hop += 0.15 * Math.abs(Math.sin((g / 12) * Math.PI)); o.sq += 0.06 * Math.cos((g / 12) * 2 * Math.PI + Math.PI) + ring(f, 387, 0.1, 4, 0.9); o.roll = 0.05 * Math.sin((g / 12) * Math.PI); o.cap = -0.35 * Math.abs(Math.sin((g / 12) * Math.PI)); } return o; }
  return null;
};
/** THE INNER EAR: a small square clerk, more asleep than awake */
export const clerkAt = (f: number): Guy | null => {
  const id = shotAt(f).id;
  if (id === 8) { const n1 = smooth((f - 290) / 10) * (1 - smooth((f - 303) / 2.5)), n2 = smooth((f - 308) / 9) * (1 - smooth((f - 319) / 2.5)), n = Math.max(n1, n2), wk = win(f, 303, 310, 1, 2), o = G0(at(DESK, 0.02, 0.66, -0.05), 0.96); o.lid = Math.max(0.55, 0.62 + 0.38 * n) - 0.42 * wk - 0.3 * smooth((f - 321) / 3); o.roll = 0.13 * n1 - 0.12 * n2; o.hop = -0.05 * n; o.sq = -0.05 * n + ring(f, 303, 0.1, 3, 0.9) + ring(f, 319, 0.08, 3, 0.9) + 0.02 * Math.sin(f * 0.2); o.mouth = f > 321 ? "flat" : n > 0.5 ? "bliss" : "tight"; o.look = f > 321 ? [0, 0.9] : [0, 0.3]; o.cap = 0.35 * n; o.brow = 0.2 + 0.9 * wk + 0.6 * smooth((f - 321) / 3); return o; }
  if (id === 9) { // one hair ... a feather ... the eyebrows shrug
    const o = G0(at(DESK, 0.02, 0.66, -0.05), 0.96), T0 = BEAT.thump, [h, q] = hopS(f, T0, 9, 0.2, 0), z = smooth((f - BEAT.shrug - 4) / 5); o.hop = f < T0 ? 0 : h; o.sq = (f < T0 ? 0 : q) + 0.015 * Math.sin(f * 0.2); o.look = f < BEAT.bubbleMoves + 2 ? [0, 0.9] : f < T0 ? [0.55, k1(f, [[340, -0.7], [348, 0.75]])] : f < 356 ? [0.5, 0.8] : [0, 0]; o.lid = f < T0 ? 0.42 : f < BEAT.eyeOpens ? 0.0 : 0.3 + 0.32 * z; o.eyeK = f >= T0 && f < 356 ? 0.7 * (1 - smooth((f - 352) / 4)) : 0; o.mouth = f < T0 ? "flat" : f < 354 ? "o" : "flat"; o.brow = 0.3 + 0.5 * smooth((f - 339) / 3) * (1 - smooth((f - 344) / 3)) + (f >= T0 ? 1.4 * (1 - smooth((f - 353) / 3)) : 0) + 1.5 * win(f, BEAT.shrug, 366, 2, 2); o.cap = -1.1 * (f >= T0 ? Math.sin(clamp01((f - T0) / 9) * Math.PI) : 0); return o; }
  if (id === 10) { const n = BEAT.clerkNods.reduce((a, e) => a + Math.sin(clamp01((f - e + 2) / 6) * Math.PI), 0), o = G0(at(STAGE, -0.82, 0.6, 0.42), 0.48); o.lid = f > 401 ? 1 : 0.6; o.mouth = "flat"; o.look = [0.7, -0.4]; o.sq = -0.07 * n + ring(f, BEAT.win, 0.1, 4, 0.9); o.roll = 0.05 + 0.03 * Math.sin(f * 0.2); o.cap = 0.3; return o; }
  return null;
};
/** the board RULE: dy = how high over its place (m), rot */
export const ruleAt = (f: number): { dy: number; rot: number } | null => { const id = shotAt(f).id; if (id !== 5) return null; const g = f - BEAT.rule; return { dy: g < 0 ? k1(f, [[161, 1.5], [182, 1.5], [185, 1.62]]) * (f < 185 ? 1 : (1 - ((f - 185) / 3) ** 2)) : 0.09 * Math.abs(Math.sin(g * 0.62)) * Math.exp(-g / 3.2), rot: g < 0 ? 0 : 0.05 * Math.exp(-g / 5) * Math.cos(g * 0.8) }; };
/** the great arrow: 0 = up at the world, PI = down at him */
export const arrowTurn = (f: number): number => Math.PI * (f < BEAT.arrowGo ? 0.03 * Math.sin((f - 250) * 0.5) - 0.1 * smooth((f - 255) / 6) : f < BEAT.you ? k1(f, [[261, -0.1], [270, 1.06]]) : 1 + 0.06 * Math.exp(-(f - 270) / 3.5) * Math.cos((f - 270) * 0.9));
/** the plate YOU (its slam) */
export const youAt = (f: number): number => (shotAt(f).id === 7 ? (f < BEAT.you - 2 ? 0 : k1(f, [[267.5, 0.3], [270, 1.12], [272, 0.96], [274, 1.02], [276, 1]])) : 0);
/** the spirit level: the bubble's place (-1 .. 1), the jolt of the desk */
export const levelAt = (f: number): { b: number; jolt: number } => { const id = shotAt(f).id, j = f >= BEAT.thump && id === 9 ? 0.07 * Math.sin(clamp01((f - BEAT.thump) / 7) * Math.PI) : 0; return { b: id === 9 ? 0.16 * smooth((f - BEAT.bubbleMoves) / 3) + ring(f, BEAT.thump, 0.5, 5, 0.9) : 0.02 * Math.sin(f * 0.12), jolt: j }; };
/** the feather: it rocks down softly and lands like a safe */
export const featherAt = (f: number): { p: V3; rot: number; sq: number } | null => { if (shotAt(f).id !== 9 || f < BEAT.feather) return null; const u = clamp01((f - BEAT.feather) / (BEAT.thump - BEAT.feather)), T = BEAT.thump, s = Math.sin(u * Math.PI * 2.2); return { p: at(DESK, 0.36 - 0.1 * s * (1 - u), 2.35 - 1.5 * u + 0.1 * Math.sin(clamp01((f - T) / 7) * Math.PI), 0.5), rot: 0.34 * Math.cos(u * Math.PI * 2.2) * (1 - 0.8 * u) + ring(f, T, 0.08, 4, 0.9), sq: ring(f, T, -0.25, 3, 0.9) }; };
/** the trophy, on its own plinth */
export const trophyAt = (f: number): { dy: number; sq: number } | null => { if (shotAt(f).id !== 10 || f < BEAT.trophyFalls - 1) return null; const u = clamp01((f - BEAT.trophyFalls + 1) / (BEAT.win - BEAT.trophyFalls + 1)); return { dy: 2.0 * (1 - u * u), sq: ring(f, BEAT.win, -0.2, 4, 0.85) }; };
export const confettiFrom = BEAT.win;

// ================================================================ THE DEPARTURE ================================================================
/** the lid of his hat 0..1.1, the light in its little window 0..1 */
export const lidAt = (f: number): number => { const id = shotAt(f).id; if (id === 13) return f < BEAT.lid ? 0.05 * Math.abs(Math.sin((f - 450) * 1.1)) * smooth((f - 450) / 3) : k1(f, [[455, 0], [458, 1.15], [461, 0.92], [464, 1]]); if (id === 15) return f < BEAT.lidDrops ? 1 + 0.05 * Math.sin((f - 490) * 0.5) * Math.exp(-(f - 490) / 8) : 1 - smooth((f - BEAT.lidDrops) / 2); return 0; };
export const hwinAt = (f: number): number => { const id = shotAt(f).id; return id === 4 ? pop(f, BEAT.winOn, 5) : id === 13 ? (f < BEAT.gone ? 1 : 0.4) : id === 15 ? 0.3 : 0; };
/** HIS LITTLE TRAIN (with the brain and his suitcase): p = the middle of its rails, s, rot */
export type Mini = { p: V3; s: number; rot: number; sq: number; look: [number, number]; happy: number; mouth: FMouth; capR: number; wheel: number };
export const miniAt = (f: number): Mini | null => {
  const id = shotAt(f).id;
  if (id === 13 && f >= BEAT.launch - 1 && f < BEAT.gone + 1) { const u = clamp01((f - BEAT.launch + 1) / 12), e = u * u * 0.55 + 0.45 * u, B = placeOf("bean", f)!; return { p: [B[0] + 0.02 + 1.35 * e, 1.5 + 0.5 * e + 0.26 * Math.sin(e * Math.PI * 0.8), -0.06 + 0.5 * smooth((u - 0.3) / 0.4)], s: 0.15 + 0.42 * e, rot: 0.75 * (1 - e) - 0.08 * e, sq: 0.1 * Math.cos(u * Math.PI), look: [0.4, 0], happy: 0, mouth: "grin", capR: -0.12, wheel: f }; }
  if (id === 14) { const g = f - 467, e = 1 - Math.pow(1 - clamp01(g / 9), 2.2); return { p: at(LAND, -0.68 + 0.62 * e + 0.006 * Math.max(0, g - 9), RAIL + 0.02 * Math.abs(Math.sin(f * 0.52)), 0), s: 0.84, rot: 0.015 * Math.sin(f * 0.52), sq: 0.022 * Math.sin(f * 1.05), look: f < 475 ? [0.8, 0] : [0, 0], happy: f > 480 ? 1 : 0, mouth: "grin", capR: -0.07 + 0.03 * Math.sin(f * 0.6), wheel: f }; }
  return null;
};
/** the departure board: how far each of its three flaps has turned 0..1 */
export const boardAt = (f: number): number[] => BEAT.flips.map((e) => (shotAt(f).id === 15 ? clamp01((f - e) / 5) : 0));

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "bear";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "bear"], ALL: Who[] = ["bear", "bean"];
export const SIZE: Record<Who, number> = { bean: 1, bear: 1.1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([2, 3, 4, 12, 15].includes(id) ? ["bean", "bear"] : [1, 7, 11, 13, 17].includes(id) ? ["bean"] : id === 16 ? ["bear"] : []);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bear") return id === 3 ? at(SIDE, ...BEARS) : id === 16 ? at(BEACH, 0.86, -0.06, -1.5) : id === 12 || id === 15 ? at(PLAT, ...BEARP) : id === 4 ? [BEARC[0] + 0.36, BEARC[1], BEARC[2]] : [...BEARC];
  if (id === 3) return at(SIDE, RW.x[0], 0, -0.34); if (id === 4) return [-0.14, 0, 0.05]; if (id === 7) return at(ARROW, 0, 1.45 - HEAD_Y * 1.36, -0.3);
  if (id === 11) { const u = smooth((f - 405) / 10); return at(PLAT, -0.62 + 0.15 * u, 0, -1.1 + 1.1 * u); } if (id === 12) return at(PLAT, -0.5, 0, 0); if (id === 13) return at(PLAT, -0.4, 0, 0); if (id === 15) return at(PLAT, -0.5, 0, 0); return [0, 0, 0];
};
export const growOf = (_w: Who, f: number) => (shotAt(f).id === 7 ? 1.36 : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => { const out: { p: V3; w: number; h: number }[] = [], id = shotAt(f).id; for (const g of [brainAt(f), eyesAt(f), clerkAt(f)]) if (g) out.push({ p: at(g.p, 0, g.hop, -0.05), w: 0.5 * g.s, h: 1.1 * g.s }); const m = miniAt(f); if (m && id === 14) out.push({ p: at(m.p, 0, 0, -0.1), w: 0.9 * m.s, h: 0.7 * m.s }); return out; };

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0, id: "RUSHING", in: [1] }, { f: BEAT.tail, kick: 0, id: "lastcarriagegone", in: [2] }, { f: BEAT.stop, kick: 1.5, id: "DEADSTOP", in: [2] }, { f: BEAT.isnt, kick: 0.5, id: "BEAR", in: [2] }, { f: BEAT.bearBlinks, kick: 0, id: "bearblinks", in: [2] },
  { f: BEAT.tail3, kick: 0, id: "bluetraingone", in: [3] }, ...BEAT.sway.map((f, i) => ({ f, kick: 0, id: "sway" + (i + 1), in: [4] })), { f: BEAT.feel, kick: 0.5, id: "FEEL", in: [4] }, { f: BEAT.winOn, kick: 0.2, id: "hatwindow", in: [4] }, { f: BEAT.dive, kick: 0, id: "dive", in: [4] },
  { f: BEAT.capDrops, kick: 0.15, id: "capdrops", in: [5] }, { f: BEAT.rule, kick: 1.6, id: "RULE", in: [5] }, { f: BEAT.rollStart, kick: 0.5, id: "ROLLSTARTS", in: [6] }, { f: BEAT.painted, kick: 0, id: "paintedbear", in: [6] }, { f: BEAT.fast, kick: 0.3, id: "ROLLFAST", in: [6] },
  { f: BEAT.arrowGo, kick: 0, id: "arrowswings", in: [7] }, { f: BEAT.you, kick: 0.8, id: "YOU", in: [7] }, { f: BEAT.bubbleMoves, kick: 0, id: "bubblehair", in: [9] }, { f: BEAT.thump, kick: 1.4, id: "FEATHER", in: [9] }, { f: BEAT.win, kick: 1.4, id: "WIN", in: [10] },
  { f: BEAT.step, kick: 0, id: "stepsout", in: [11] }, { f: BEAT.plat, kick: 0, id: "sameplatform", in: [12] }, { f: BEAT.lid, kick: 0.6, id: "LIDPOPS", in: [13] }, { f: BEAT.launch, kick: 0.5, id: "LAUNCH", in: [13] }, { f: BEAT.left, kick: 0, id: "viaduct", in: [14] },
  ...BEAT.flips.map((f, i) => ({ f, kick: 0, id: "flap" + (i + 1), in: [15] })), { f: BEAT.lidDrops, kick: 0.3, id: "lidshuts", in: [15] }, { f: BEAT.beach, kick: 0, id: "beach", in: [16] }, { f: BEAT.startsAgain, kick: 0, id: "startsagain", in: [17] },
];
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
export const lookMix = (f: number): [Look, Look, number] => [shotAt(f).look, shotAt(f).look, 0];
export const shadeOf = (w: Who, f: number): number => (w === "bear" && [2, 4].includes(shotAt(f).id) ? 0.08 : 0);
export const warmOf = (_w: Who, _f: number): number => 0;
export const duskAt = (_f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatch: number; hush: number; hatY: number; hatX: number; hatR: number; hwin: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatch: 0, hush: 0, hatY: 0, hatX: 0, hatR: 0, hwin: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const T = k1;
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
const cr = (f: number, e: number, a: number, d = 4) => ring(f, e, a, d, 0.85);
/** THE HOOK as he lives it (g < 0 = the last frames of the film): beaming, bouncing on the beat, eyes full of departure */
const ride = (o: Pose, g: number, k: number) => {
  const b = Math.abs(Math.sin((g / 12) * Math.PI)), w = Math.sin((g / 24) * Math.PI * 2 + 1.1); o.hop += 0.035 * b * k; o.sq += (0.03 * Math.cos((g / 6) * Math.PI) + 0.012) * k; o.lean = (0.045 * w + 0.02) * k; o.tilt = 0.075 * Math.sin((g / 24) * Math.PI * 2 + 0.5) * k; o.hatX = 0.012 * w * k; o.hatR = -0.05 * w * k; o.hatY = 0.03 * b * k;
  o.mouth = "grin"; o.mk = 1.5; o.brow = 11 + 2 * b; o.blush = 1.35; o.eyeK = 0.5; o.wet = 0.75; o.pupil = 1.08; o.turn = 0.12 + 0.12 * Math.sin(g * 0.11 + 0.4); };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273); o.hatch = lidAt(f); o.hwin = hwinAt(f);
  if (id === 1) { ride(o, f, 1); o.look = [T(f, [[0, 0], [7, 0], [10, 0.85], [15, 0.85], [18, 0], [43, 0]]), 0]; o.happy = f > 23 && f < 37 ? 1 : 0; o.pitch = -0.3 * win(f, 22, 40, 4, 4); return o; }
  if (id === 2) { // the light stops, the bouncing stops, the smile is the last to know
    const k = 1 - smooth((f - 58) / 4), s = smooth((f - BEAT.stop) / 1.5), b = smooth((f - BEAT.seesBear) / 2.5), c = smooth((f - BEAT.lookCam) / 2.5); ride(o, f, k); o.turn = lerpN(o.turn, 0.42 * b * (1 - 0.7 * c), s); o.look = [T(f, [[43, 0], [54, 0], [57, -0.8], [59, -0.8], [64, 0.2], [68, 0.2], [70.5, 0.92], [77, 0.92], [79.5, 0]]), 0]; o.wet *= 1 - s; o.eyeK = 0.45 + 0.35 * s; o.pupil = 1.08 - 0.38 * s; o.mouth = f < 72 ? "grin" : "wobble"; o.mk = 1.2 - 0.1 * s; o.sq += ring(f, BEAT.stop, 0.1, 4, 0.85); o.lean += 0.12 * swing(f, BEAT.stop, 1, 4, 0.6); o.hatX += 0.07 * swing(f, BEAT.stop, 1, 5, 0.55); o.hatY += 0.09 * Math.sin(clamp01((f - 62) / 7) * Math.PI); o.brow = 12 + 3 * s; o.worry = 7 * smooth((f - 71) / 3); o.shrug = 0.035 * b; lids(o, lidEnv(f, 67, 1, 1, 1)); return o; }
  if (id === 3) { const k = 1 - smooth((f - 104) / 4), d = smooth((f - 111) / 3); ride(o, f, k); o.look = [T(f, [[82, 0], [96, 0], [99, 0.8], [106, 0.9], [110, 0.2], [122, 0.75]]), 0.85 * d]; o.pitch = 0.5 * d; o.turn = 0.2 * d; o.mouth = f < 108 ? "grin" : "flat"; o.wet = 0; o.eyeK = 0.5; o.sq += ring(f, 105, 0.07, 4, 0.9); o.pupil = f < 106 ? 1 : 0.75; o.happy = f < 95 ? 1 : 0; return o; }
  if (id === 4) { // the floor is dead still; he is on the high seas
    const K = [[122, 0.03], [124, 0.07], [131, -0.15], [138, 0.12], [141.5, -0.06], [146, -0.27], [152, -0.05], [156, 0.02], [161, 0]], L = T(f, K), H = T(f - 2.2, K); o.lean = L; o.bend = -0.5 * L; o.tilt = -0.35 * L; o.hatX = -0.24 * H; o.hatR = 0.9 * H; o.turn = 0.9 * L; o.sq += -0.35 * Math.abs(L) + cr(f, BEAT.feel, 0.05) + 0.02; o.lR = [-0.05 - 0.05 * smooth((f - 124) / 4), 0]; o.lL = [0.05 + 0.05 * smooth((f - 124) / 4), 0]; o.aR = [0.05 + 0.2 * Math.max(0, L), 0.05 + 0.3 * Math.max(0, L)]; o.aL = [0.05 + 0.2 * Math.max(0, -L), 0.05 + 0.3 * Math.max(0, -L)]; o.mouth = f < 140 ? "wobble" : f < 151 ? "o" : "wobble"; o.mk = 0.9; o.eyeK = 0.6; o.pupil = 0.8; o.brow = 11; o.worry = 8; o.look = [T(f, [[122, 0], [126, 0.7], [131, -0.7], [138, 0.7], [146, -0.6], [150, 0]]), T(f, [[146, 0], [150, -0.9]])]; return o; }
  if (id === 7) { const g = f - BEAT.you, y = g >= 0; o.look = y ? [T(f, [[270, 0], [275, 0], [277, -0.8], [280, -0.8], [282, 0.8], [285, 0.8], [287, 0]]), g < 4 ? -0.8 : 0] : [T(f, [[250, 0], [261, 0], [265, 0.9], [269, 0.4]]), T(f, [[250, -0.7], [261, -0.9], [265, -0.3], [269, -0.9]])]; o.mouth = !y ? "smile" : f < 276 ? "o" : "crook"; o.mk = 1; o.eyeK = y ? 0.75 : 0.25; o.pupil = y ? 0.72 : 1; o.brow = y ? 13 : 8; o.sq += cr(f, BEAT.you, -0.12); o.tilt = 0.05 * Math.sin(f * 0.14) + (y ? 0.05 : 0); o.hatY = y ? 0.12 * Math.sin(clamp01(g / 8) * Math.PI) : 0; o.worry = y ? 5 : 0; return o; }
  if (id === 11) { // two proud steps out: arrived!
    const u = (f - 406) / 10, s = Math.sin(clamp01(u) * Math.PI * 2); o.lR = [0, 0.07 * Math.max(0, s)]; o.lL = [0, 0.07 * Math.max(0, -s)]; o.hop = 0.03 * Math.abs(s); o.lean = 0.05 * s; const a = smooth((f - BEAT.proud) / 4); o.sq += 0.06 * a + cr(f, BEAT.proud + 1, 0.04); o.pitch = -0.45 * a; o.mouth = "grin"; o.mk = 1; lids(o, 0.42 * a); o.brow = 9; o.shrug = 0.02 * a; o.turn = 0.25 * (1 - a); o.tilt = -0.05 * a; o.blush = 1.2; o.aR = [0.03 * a, 0]; o.aL = [0.03 * a, 0]; return o; }
  if (id === 12) { const b = smooth((f - BEAT.seesBear2) / 3), g = smooth((f - BEAT.grinDrops) / 4); o.sq += 0.06 * (1 - g) - 0.03 * g + cr(f, BEAT.grinDrops, -0.05); o.pitch = -0.4 * (1 - b); o.mouth = f < BEAT.grinDrops ? "grin" : "wobble"; o.mk = 1; lids(o, 0.42 * (1 - b)); o.brow = 9 + 4 * g; o.worry = 7 * g; o.look = [T(f, [[423, 0], [429, 0], [431.5, 0.95], [442, 0.95], [445, 0]]), 0]; o.eyeK = 0.5 * b; o.pupil = 1 - 0.28 * g; o.turn = 0.4 * smooth((f - 432) / 5); o.shrug = 0.03 * g; o.lean = -0.03 * g; o.blush = 1.1; return o; }
  if (id === 13) { const r = smooth((f - BEAT.rattle) / 2) * (f < BEAT.lid ? 1 : 0), g = f - BEAT.launch; o.hatY = 0.035 * Math.abs(Math.sin(f * 1.25)) * r; o.hatR = 0.06 * Math.sin(f * 1.0) * r; o.look = [T(f, [[448, 0.6], [450, 0], [460, 0], [464, 0.9]]), T(f, [[448, 0], [451, -0.9], [467, -0.9]])]; o.mouth = f < 452 ? "wobble" : "o"; o.mk = f < BEAT.lid ? 0.5 : 0.95; o.eyeK = 0.5 + 0.4 * smooth((f - 455) / 2); o.pupil = 0.8; o.brow = 11 + 3 * smooth((f - 455) / 2); o.sq += -0.07 * r + cr(f, BEAT.launch, -0.1); o.lean = -0.05 * smooth(g / 3); o.tilt = -0.07 * smooth(g / 3); o.shrug = 0.03 * r; o.worry = 4; return o; }
  if (id === 15) { // nobody at home
    const d = smooth((f - 490) / 10); o.eyeK = 0.55; o.pupil = 0.62; o.cross = -0.5 * d; o.look = [0, 0.02]; o.mouth = "flat"; o.mk = 0.4; o.brow = 7; o.lidL = lidEnv(f, 497, 1.2, 1, 1.5); o.lidR = lidEnv(f, 501, 1.2, 1, 1.5); o.sq += -0.03 + 0.012 * Math.sin(f * 0.2) + cr(f, BEAT.lidDrops + 1, -0.05); o.tilt = 0.09 * d; o.lean = 0.03 * d; o.shrug = -0.02; o.blush = 0.7; return o; }
  if (id === 17) { const g = f - TOTAL, k = smooth((f - 541) / 6); ride(o, g, k); o.look = [T(f, [[536, 0], [538, 0], [540, -0.85], [543, 0.7], [547, 0], [552, 0]]), 0]; if (f < 542) { o.mouth = f < 540 ? "flat" : "o"; o.mk = 0.7; } o.wet = 0.75 * k; o.eyeK = 0.2 + 0.3 * k + 0.4 * win(f, 539, 546, 2, 3); o.brow = 6 + (o.brow - 6) * k + 5 * win(f, 539, 546, 2, 3); o.turn *= 1; o.sq += cr(f, 542, 0.07) * (1 - smooth((f - 546) / 5)); return o; }
  return o;
};
const lerpN = (a: number, b: number, t: number) => a + (b - a) * t;
/** THE BEAR: the same stance, the same stare, every time; only his eyelids work */
const bearAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.006 * Math.sin(f * 0.17); o.mouth = "frown"; o.mk = 0.55; o.blush = 0.25; o.brow = -5; lids(o, 0.36); o.look = [0, 0];
  if (id === 2) { o.look = [-0.6, 0]; lids(o, Math.max(0.36, lidEnv(f, BEAT.bearBlinks, 1.2, 2, 1.5))); }
  if (id === 3) { o.look = [-0.7, 0]; o.lidL = 0.3; }
  if (id === 4) { o.look = [-0.5, 0]; lids(o, Math.max(0.36, lidEnv(f, 135, 1.2, 1, 1.5))); o.bL = 9 * smooth((f - 143) / 3); }
  if (id === 12) { o.turn = -0.28; o.look = [-0.85, 0]; lids(o, Math.max(0.36, lidEnv(f, BEAT.bearBlinks2, 1.2, 2, 1.5))); o.bR = 9 * smooth((f - 436) / 3); }
  if (id === 15) { const u = win(f, BEAT.bearLooks, 507, 3, 2); o.turn = -0.25; o.look = [-0.85 * (1 - smooth((f - 505) / 3)), -0.85 * u]; lids(o, 0.36 - 0.26 * u); o.bL = 10 * u; o.brow = -5 + 6 * u; o.hatY = 0.02 * u; }
  if (id === 16) { o.look = [T(f, [[512, 0], [523, 0], [526, -0.9], [531, -0.9], [533, 0]]), 0]; lids(o, Math.max(0.36, lidEnv(f, 521, 1.2, 1, 1.5))); }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? (who === "bean" ? beanAct(f, p) : bearAct(f, p)) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.797];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 4, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const TR_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  green: "#1f7a4c", greenDk: "#0f4a3c", cream: "#ffeccb", creamDk: "#e0b488", rust: "#c4502a", rustDk: "#84281f", shoe: "#4a2a24", shoeDk: "#2a1620", ochre: "#ffb52e", ochreDk: "#d07a1c",
  plum: "#5a2a7a", plumDk: "#361650", mustard: "#ffc23a", mustardDk: "#d8871e", teal: "#127a86", tealDk: "#0a4a60", fur: "#a8623a", furDk: "#6e3524",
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
/** the camera of the hook = the end of the film */
const CAM1 = (f: number, w: number, yaw = 0, ease?: CK["ease"]) => FR(f, C(0), w, 0.566, 40, yaw, { hy: 1.3, cy: 1.12, ease });
/** a full figure with his feet at .74 */
const FULL = (f: number, p: V3, w: number, yaw = 0, o: { sx?: number; ease?: CK["ease"]; cy?: number; fy?: number } = {}) => FR(f, p, w, o.fy ?? 0.74, 40, yaw, { hy: 0, cy: o.cy ?? 1.0, sx: o.sx, ease: o.ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw): CK[] => [FR(a, o, w0, fy, 40, yaw, r), FR(b, o, w1, fy, 40, yaw1, { ...r, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.16, -5), CAM1(43, 1.12, 4, "push")],
  2: [FR(43, C(0), 1.7, 0.5, 40, 6, { cy: 1.26, sx: -0.18 }), FR(62, C(0), 1.62, 0.5, 40, 6, { cy: 1.26, sx: -0.18, ease: "push" }), FR(82, C(0), 1.54, 0.5, 40, 5, { cy: 1.26, sx: -0.18, ease: "push" })],
  3: [FR(82, at(SIDE, RW.x[0], 0, 0), 1.3, 0.5, 40, 0, { cy: 1.4 }), FR(94, at(SIDE, 0.2, 0, 0), 2.72, 0.405, 40, 0, { cy: 2.0, ease: "push" }), FR(122, at(SIDE, 0.2, 0, 0), 2.6, 0.405, 40, 0, { cy: 2.0, ease: "lin" })],
  4: [FULL(122, C(0), 1.72, -5), FULL(141, C(0), 1.62, -3, { ease: "push" }), FULL(154, C(0), 1.58, -2, { ease: "lin" }), FR(157.5, C(-0.12, 0, 0.05), 0.72, 0.5, 40, 0, { hy: 1.52, cy: 1.52, ease: "in" }), FR(161, C(-0.16, 0, 0.05), 0.1, 0.5, 40, 0, { hy: 1.547, cy: 1.547, ease: "lin" })],
  5: [FR(161, at(CAB, 0, 0, 0), 2.0, 0.56, 40, -4, { hy: 1.25, cy: 1.35 }), FR(184, at(CAB, 0, 0, 0), 2.12, 0.575, 40, 0, { hy: 1.25, cy: 1.35, ease: "push" }), FR(206, at(CAB, 0, 0, 0), 2.02, 0.57, 40, 2, { hy: 1.25, cy: 1.35, ease: "lin" })],
  6: Q2(206, 250, at(CAB, 0, 0, 0), 2.3, 2.12, 0.5, 9, { hy: 1.45, cy: 1.3 }, 5),
  7: Q2(250, 288, at(ARROW, 0, 0, 0), 2.2, 2.12, 0.585, 0, { hy: 1.45, cy: 1.7 }),
  8: Q2(288, 328, at(DESK, 0, 0, 0), 1.86, 1.7, 0.47, 9, { hy: 1.05, cy: 1.75 }, 5),
  9: [FR(328, at(DESK, 0.06, 0, 0), 1.46, 0.45, 40, -7, { hy: 1.05, cy: 2.0 }), FR(348, at(DESK, 0.06, 0, 0), 1.5, 0.47, 40, -6, { hy: 1.05, cy: 2.0, ease: "push" }), FR(368, at(DESK, 0.06, 0, 0), 1.46, 0.46, 40, -5, { hy: 1.05, cy: 2.0, ease: "lin" })],
  10: Q2(368, 406, at(STAGE, 0, 0, 0), 2.5, 2.34, 0.47, 0, { hy: 1.4, cy: 1.2 }),
  11: [FULL(406, at(PLAT, -0.62, 0, 0), 1.76, -9), FULL(423, at(PLAT, -0.6, 0, 0), 1.58, -7, { ease: "push" })],
  12: [FULL(423, at(PLAT, 0.02, 0, 0), 2.06, 6, { fy: 0.735 }), FULL(448, at(PLAT, 0.02, 0, 0), 1.96, 4, { fy: 0.735, ease: "push" })],
  13: [FR(448, at(PLAT, -0.4, 0, 0), 1.3, 0.545, 40, 0, { hy: 1.3, cy: 1.1, sx: -0.12 }), FR(467, at(PLAT, -0.4, 0, 0), 1.2, 0.555, 40, 0, { hy: 1.3, cy: 1.1, sx: -0.12, ease: "push" })],
  14: Q2(467, 490, at(LAND, 0, 0, 0), 2.16, 2.04, 0.54, 0, { hy: 1.2, cy: 1.3 }),
  15: [FULL(490, at(PLAT, 0.02, 0, 0), 1.98, -8, { fy: 0.72 }), FULL(512, at(PLAT, 0.02, 0, 0), 1.9, -6, { fy: 0.72, ease: "push" })],
  16: Q2(512, 536, at(BEACH, 0, 0, 0), 2.1, 1.96, 0.47, 0, { hy: 0.95, cy: 1.35 }),
  17: [CAM1(536, 1.24, -5), CAM1(TOTAL, 1.16, -5, "push")],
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
/** the roll of the picture (rad): the ride rocks the whole compartment; at the stop it is dead level */
export const rollAt = (f: number): number => { const id = shotAt(f).id, g = id === 17 ? f - TOTAL : f, k = id === 1 ? 1 : id === 2 ? 1 - smooth((f - 57) / 5) : id === 17 ? smooth((f - 539) / 8) : 0; return k * (-0.026 - 0.016 * Math.sin((g / 24) * Math.PI * 2)); };
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: ["cab", "arrow", "desk", "stage"].includes(s.place) ? 0.55 : 0.68 }; };
