// "The sky isn't BLUE, it's full of VIOLET" (SkyShort): Rayleigh scattering. Bean Stories short, timed to words.ts.
// TOTAL 642 frames (21.4 s); the mix is exactly MIX_SAMPLES = 1027200 samples at 48 kHz.
//
// THE PICTURE IDEA: there is a violet party behind the blue sky and nobody told your eyes. The blue sky is one huge painted sheet; it folds aside to the left in broad planes. Light = six broad square COLOR FELLOWS.
//   RUNNING JOKE: a broad boxy BEE in square sunglasses knows all along; BEAN never gets it. LAST LAUGH: the bee sighs and flies through a square flap in the blue = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, openAt (the sheet), flapsAt, beeAt, felsAt (all color fellows, clerks, chief), blocksAt, countAt, boardAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/sky/cues.mjs [out.json]`.
// PLACES (metres): TER (0) the terrace, TER2 (20) the same from below, LIGHT (40), AIR (60), STROLL (80), PIN (100), MAX (120), EYE (140), BRAIN (160), RISE (180), DANCE (200), DOOR (220).
// SAFETY + gates: projects/sky-short/SKY_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 642;
export const MIX_SAMPLES = 1027200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

export const HOOK_LINES: [[string, boolean][], number][] = [[[["THE SKY", false]], 108], [[["ISN'T BLUE", true]], 122]];
export const HOOK_OUT = 82, HOOK_TOP = 0.125, HOOK_X = 0.5, HOOK_BACK = 634;
export const HOOK_PULSE = [24];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 642 frames = 60 beats of 10.7 frames = 168.2 BPM; beat k starts at sample k * 17120 */
export const BEATS = 60, LOOP_N = 30;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  beeLooks: 9, shut: 20, glance: 24, peek: 34,
  pull: 52, slam: 55, open: 62, jaw: 65, turns: 71, snap: 77, shutAll: 83,
  block: 86, shake: WF.color, pop: WF.once,
  ride: 149, bump: WF.hits, land: 164, hopOff: 172, tiny: WF.tiny, bounce: WF.bounce, bounce2: 226, bounce3: 235,
  blue: 240, blueHits: [245, 251, 256, 261, 266, 271, 276, 281] as const,
  violetHits: [286, 290, 294, 298, 302, 306, 310, 314] as const, flood: 319, more: WF.more,
  why: WF.why, flapA: 348, wall: 353, flapB: 357, hide: 365, shrug: 372,
  eyes: 385, wave: WF.eyes, terrible: WF.terrible, jump2: 418, nobody: WF.violet3, slump: 436,
  brain: 446, crouch: 467, brainJump: 471, stamp: WF.blue4,
  rise: 499, through: 513, party: 520, dance: 540, day: WF.day,
  door: 561, doorOpen: 562, rises: 565, weren: WF.werent, board: 580, list: 584, sad: 588, close: 596, closed: 607,
  last: 608, sigh: 611, flapOpen: 617, fly: 621, inside: 631, bubble: 613, bubbleOff: 632, capEnd: 609, endF: TOTAL,
} as const;

export type Look = "gold" | "violet" | "late" | "sun" | "air" | "stroll" | "pin" | "max" | "eye" | "brain" | "blue" | "party" | "dance" | "door";
export type Place = "ter" | "ter2" | "light" | "air" | "stroll" | "pin" | "max" | "eye" | "brain" | "rise" | "dance" | "door";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 44, "gold", "ter"),          // THE HOOK: he beams at the blue; the bee looks out of a square flap in it
  S(2, 44, 86, "gold", "ter"),         // full of VIOLET: the whole sheet slams aside
  S(3, 86, 149, "sun", "light"),       // every color at ONCE: one block of light pops
  S(4, 149, 185, "air", "air"),        // the sunbeam platform lands on the air
  S(5, 185, 240, "stroll", "stroll"),  // red strolls through, the tiny ones BOUNCE
  S(6, 240, 282, "pin", "pin"),        // blue pinball
  S(7, 282, 340, "max", "max"),        // violet chaos
  S(8, 340, 385, "late", "ter2"),      // why do you see BLUE?!
  S(9, 385, 446, "eye", "eye"),        // the eye office
  S(10, 446, 499, "brain", "brain"),   // the brain stamps BLUE
  S(11, 499, 540, "party", "rise"),    // up through the blue into the PARTY
  S(12, 540, 561, "dance", "dance"),   // every day
  S(13, 561, 608, "door", "door"),     // not invited
  S(14, 608, TOTAL, "gold", "ter"),    // THE LAST LAUGH, runs into frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) */
const CY: Record<number, number> = { 1: 0.795, 2: 0.8, 3: 0.795, 4: 0.808, 5: 0.795, 6: 0.79, 7: 0.795, 8: 0.8, 9: 0.795, 10: 0.795, 11: 0.795, 12: 0.8, 13: 0.81, 14: 0.795 };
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
/** cheap repeatable steps */
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** a plain jump arc from f0 (n frames, h high) with a crouch before and a squash after: [height, squash] */
export const hopS = (f: number, f0: number, n: number, h: number, an = 3): [number, number] => { const u = (f - f0) / n; return u < 0 ? [0, -0.16 * smooth((f - f0 + an) / an) * (f > f0 - an ? 1 : 0)] : u < 1 ? [4 * h * u * (1 - u), 0.12 * Math.cos(u * Math.PI) ** 2] : [0, ring(f, f0 + n, -0.16, 3, 0.9)]; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const PL: Record<Place, V3> = { ter: [0, 0, 0], ter2: [20, 0, 0], light: [40, 0, 0], air: [60, 0, 0], stroll: [80, 0, 0], pin: [100, 0, 0], max: [120, 0, 0], eye: [140, 0, 0], brain: [160, 0, 0], rise: [180, 0, 0], dance: [200, 0, 0], door: [220, 0, 0] };
export const originOf = (p: Place): V3 => PL[p];
const at0 = (p: Place, x: number, y: number, z: number) => at(PL[p], x, y, z);
/** the parapet of the terrace (the calm ground of the words): its top */
export const PARA = { y: 0.77, z0: 0.22, z1: 0.42 };
/** THE BLUE SHEET: its plane and its size (metres, local) */
export const SHEET = { z: -1.7, x0: -3.2, x1: 3.2, y0: -0.6, y1: 5.8, n: 8 };
export const HOLE = { x: 0, w: 0.43, y0: 0.88, y1: 1.76, z: -0.08 };
const T = k1;

// ================================================================ THE SKY SHEET + ITS FLAPS ================================================================
/** 0 = the plain blue sky, 1 = folded away to the left */
export const openAt = (f: number): number => (shotAt(f).id !== 2 ? 0 : f < BEAT.snap ? T(f, [[BEAT.pull - 3, 0], [BEAT.pull + 1, 0.045], [BEAT.slam, 0.03]]) + 0.97 * whip(f, BEAT.slam - 2, BEAT.open - BEAT.slam + 2, 0, 0.0) : T(f, [[BEAT.snap, 1], [BEAT.shutAll - 1, 0], [BEAT.shutAll, 0]]));
/** a square flap in the sheet: its middle (local), its half size, how far it stands open 0..1 */
export type Flap = { x: number; y: number; h: number; k: number };
/** the bee's own flap (hook + last laugh) */
export const F0 = { x: 0.418, y: 1.655, h: 0.292 };
export const flapsAt = (f: number): Flap[] => {
  const id = shotAt(f).id;
  if (id === 1) return [{ ...F0, k: f < BEAT.shut ? 1 : f < 31 ? 1 - smooth((f - BEAT.shut) / 3) + 0.05 * win(f, 23, 28, 1, 3) : 0.92 * whip(f, 32, 5, 0, 0.08) }];
  if (id === 14) return [{ ...F0, k: f < BEAT.flapOpen ? 0 : f > 628 ? 1 : clamp01(whip(f, BEAT.flapOpen, 5, 0, 0)) }];
  if (id === 8) return [[-0.85, 1.62, 0.2, BEAT.flapA], [-0.38, 1.74, 0.2, BEAT.flapB]].map(([x, y, h, b], i) => ({ x, y, h, k: f < BEAT.hide - 1 + i ? 0.95 * whip(f, b, 5, 0, 0.08) : 0.95 * (1 - smooth((f - BEAT.hide + 1 - i) / 3)) }));
  return [];
};

// ================================================================ THE BEE ================================================================
export type BMouth = "flat" | "smile" | "grin" | "o" | "sigh" | "half";
/** p = her middle, s = the width of her body (m); look -1..1 turns the face; glass = the sunglasses' own lift; wing = the clock of the wings */
export type Bee = { p: V3; s: number; sq: number; roll: number; look: number; nod: number; wing: number; mouth: BMouth; brow: number; glass: number; hat: number };
const B0 = (f: number, p: V3, s: number, o: Partial<Bee> = {}): Bee => ({ p, s, sq: 0, roll: 0, look: 0, nod: 0, wing: f, mouth: "flat", brow: 0, glass: 0, hat: 0, ...o });
/** in her flap, on the plane of the sheet */
const inFlap = (f: number, dy = 0, dx = 0): V3 => at0("ter", F0.x + dx, F0.y - 0.045 + 0.012 * Math.sin((f / BEAT_P) * Math.PI) + dy, SHEET.z + 0.03);
const BEE_S = 0.445;
export const beeAt = (f: number): Bee | null => {
  const id = shotAt(f).id;
  if (id === 1 && flapsAt(f)[0].k < 0.004) return null;
  if (id === 1) { // the flat look out of the flap
    const o = B0(f, inFlap(f), BEE_S); o.look = T(f, [[0, 0], [BEAT.beeLooks, 0], [13, -0.85], [18, -0.85], [21, 0], [33, 0], [40, 0], [44, -0.3]]); o.roll = T(f, [[9, 0], [13, 0.07], [18, 0.07], [21, 0]]); o.brow = win(f, 11, 20, 2, 3); o.nod = 0.6 * win(f, 13, 19, 2, 2) + 0.7 * win(f, 38, 44, 2, 3); o.mouth = f > 12 && f < 20 ? "half" : "flat"; return o; }
  if (id === 2) { // she was in there all the time
    const o = B0(f, at0("ter", 0.44, 1.52 + 0.03 * Math.sin((f / BEAT_P) * Math.PI), f < 90 ? -1.95 : 0), 0.5); const k = openAt(f); void k; o.look = T(f, [[44, 0], [66, 0], [69, -0.8], [76, -0.8], [78, 0]]); o.brow = win(f, 66, 80, 2, 3); o.mouth = f > 68 ? "half" : "flat"; o.sq = ring(f, BEAT.open, 0.08, 4, 0.9); o.hat = 1; return o; }
  if (id === 8) { // everywhere! look!
    const w = f < BEAT.hide ? 1 : 0, o = B0(f, at0("ter2", -0.4 + 0.03 * Math.sin((f - 340) * 0.3), 1.04 + 0.03 * Math.sin((f - 340) * 0.58) - 0.09 * smooth((f - 370) / 6), 0.1), 0.42); o.roll = 0.2 * w * Math.sin((f - 340) * 0.5) * smooth((f - 343) / 4) + 0.05 * (1 - w); o.look = T(f, [[340, 0.8], [345, 0.8], [348, -0.9], [354, -0.5], [357, 0.6], [362, 0.6], [365, 0.9], [373, 0.9], [376, 0]]); o.sq = 0.08 * w * Math.sin((f - 340) * 1.0) - 0.06 * smooth((f - 370) / 6); o.mouth = f < BEAT.hide ? "o" : "flat"; o.brow = w; return o; }
  if (id === 11) { // she knows the way
    const u = smooth((f - 499) / 20), g = f - BEAT.party, y = camY(f) + T(f, [[499, 1.02], [510, 1.12], [516, 1.2], [521, 0.3]]), o = B0(f, at0("rise", 0.04 * Math.sin((f - 499) * 0.3) * (1 - u), Math.max(y, f > 517 ? 0.26 : -99), 0.5), 0.52); o.roll = 0.09 * Math.sin((f - 499) * 0.42) * (1 - smooth((f - 512) / 6)); o.sq = 0.09 * (1 - smooth((f - 512) / 6)) + ring(f, BEAT.party, -0.16, 4, 0.8); if (g > 6) { const w = ((f - 526) / BEAT_P) * Math.PI; o.roll = 0.1 * Math.sin(w); o.p[1] += 0.05 * Math.abs(Math.sin(w)); o.p[0] += 0.05 * Math.sin(w); } o.look = T(f, [[499, 0], [523, 0], [527, 0.7], [533, 0]]); o.hat = f > 515 ? 0 : 0; return o; }
  if (id === 12) { const [x, h, r, q] = danceAt(f - 2.5); return B0(f, at0("dance", x, 0.30 + h * 0.8, 0.3), 0.46, { roll: r * 0.7, sq: q, look: 0, mouth: "flat", nod: 0.4 * Math.abs(r) }); }
  if (id === 13) { const o = B0(f, at0("door", 0.5 + 0.012 * Math.sin((f / BEAT_P) * Math.PI), 0.68 + 0.03 * Math.sin((f / BEAT_P) * Math.PI), 0.42), 0.36); o.look = T(f, [[561, 0], [567, 0], [570, -0.85], [586, -0.85], [589, 0], [598, 0], [601, -0.8]]); o.brow = win(f, 568, 586, 2, 3); o.nod = win(f, 590, 599, 2, 3); o.mouth = f > 599 ? "half" : "flat"; return o; }
  if (id === 14) { // the sigh, then home
    const s0: V3 = at0("ter", 0.285, 1.5, -0.2), u = smooth((f - BEAT.fly) / (BEAT.inside - BEAT.fly)), g = f - TOTAL, e = smooth((f - 632) / 9), hv = 0.02 * Math.sin((f / BEAT_P) * Math.PI) * (1 - u), P1 = inFlap(g); const p: V3 = [s0[0] + (P1[0] - s0[0]) * u, s0[1] + hv + (P1[1] - s0[1]) * u + 0.1 * Math.sin(u * Math.PI), s0[2] + (P1[2] - s0[2]) * u]; const o = B0(g, p, 0.31 + (BEE_S - 0.31) * u);
    o.look = T(f, [[608, -0.85], [611, -0.85], [614, 0], [618, 0], [621, 0.9], [629, 0.9], [634, 0]]); o.sq = f < 621 ? 0.07 * smooth((f - 608) / 3) * (1 - smooth((f - 612) / 3)) - 0.13 * win(f, 613, 621, 3, 3) : 0.06 * Math.sin(u * Math.PI) + ring(f, BEAT.inside, -0.05, 3, 0.9) * (1 - e); o.mouth = f >= 611 && f < 619 ? "sigh" : "flat"; o.nod = win(f, 612, 621, 3, 3); o.roll = 0.13 * Math.sin(u * Math.PI); return o; }
  return null;
};
/** the party step: x, hop, roll, squash (they all jump on "day") */
export const danceAt = (f: number): [number, number, number, number] => { const w = ((f - 540) / BEAT_P) * Math.PI, g = f - BEAT.day - 1, j = g >= 0 && g < 9 ? 4 * (g / 9) * (1 - g / 9) : 0; return [0.028 * Math.sin(w), 0.035 * Math.abs(Math.sin(w)) * (g < -2 || g > 9 ? 1 : 0) + 0.2 * j, 0.15 * Math.sin(w), 0.05 * Math.cos(w * 2) - 0.1 * smooth((g + 4) / 3) * (g < 0 ? 1 : 0) + 0.1 * j + ring(f, BEAT.day + 10, -0.12, 4, 0.9)]; };

// ================================================================ THE COLOR FELLOWS ================================================================
export type CMouth = "grin" | "smile" | "o" | "flat" | "wobble" | "bliss" | "purse";
/** p = the feet, s = the size (m), c = the color 0 red 1 orange 2 yellow 3 green 4 blue 5 violet 6 the chief; blue = how far the BLUE stamp has colored it */
export type Fel = { p: V3; s: number; c: number; kind: "fel" | "clerk" | "chief"; sq: number; roll: number; look: [number, number]; lid: number; happy: number; mouth: CMouth; eyeK: number; brow: number; blue: number };
export const G0 = (p: V3, s: number, c: number, o: Partial<Fel> = {}): Fel => ({ p, s, c, kind: "fel", sq: 0, roll: 0, look: [0, 0], lid: 0, happy: 0, mouth: "grin", eyeK: 0, brow: 0, blue: 0, ...o });
const bk = (f: number, i: number) => lidEnv(f, 37 * Math.floor(f / 37) + 6 + ((i * 11) % 27), 1.2, 1, 1.5);
/** a flight from wall to wall: rows [frame, x, y, size, bow]; squash at every hit */
export type Pin = [number, number, number, number?, number?];
export const pinAt = (f: number, K: Pin[]): { x: number; y: number; s: number; sq: number; dir: number; last: number; u: number } => {
  let i = 0; while (i < K.length - 2 && f >= K[i + 1][0]) i++; const a = K[i], b = K[i + 1], u = clamp01((f - a[0]) / (b[0] - a[0])), e = 0.8 * u + 0.2 * smooth(u), sa = a[3] ?? 1, sb = b[3] ?? sa;
  return { x: a[1] + (b[1] - a[1]) * e, y: a[2] + (b[2] - a[2]) * e + (b[4] ?? 0.08) * 4 * u * (1 - u), s: sa + (sb - sa) * smooth(u), sq: 0.12 * Math.sin(u * Math.PI) - 0.2 * (i > 0 ? Math.exp(-(f - a[0]) / 1.4) : 0) - (u > 0.8 ? 0.14 * (u - 0.8) * 5 : 0), dir: Math.sign(b[1] - a[1]) || 1, last: a[0], u };
};
const BH = BEAT.blueHits, VH = BEAT.violetHits;
export const BLUE_PATH: Pin[] = [[238, -0.3, 0.85], [BH[0], 0.45, 1.25], [BH[1], -0.45, 0.72], [BH[2], 0.05, 1.46, 1, 0.02], [BH[3], 0.45, 0.6], [BH[4], -0.45, 1.3], [BH[5], 0.02, 0.5, 1, 0.02], [BH[6], 0.45, 1.25], [BH[7], -0.45, 0.72], [287, 0.3, 1.2]];
export const VIOLET_PATH: Pin[] = [[280, -0.3, 0.6, 0.6], [VH[0], 0.6, 1.3, 0.6], [VH[1], -0.6, 0.5, 0.7], [VH[2], 0.1, 1.55, 0.56, 0.02], [VH[3], 0.6, 0.55, 0.7], [VH[4], -0.6, 1.35, 0.6], [VH[5], 0.0, 0.36, 0.7, 0.02], [VH[6], 0.6, 1.3, 0.6], [VH[7], -0.6, 0.5, 0.7], [BEAT.more, 0, 0.8, 0.8, 0.12]];
/** the violet carousel round the big one: i of 10, in metres (the feet) */
export const RINGN = 9;
const ringPos = (i: number, f: number): [number, number, number] => { const W0 = 0.94, y0 = 0.33, y1 = 1.8, L = 2 * (2 * W0 + y1 - y0); let q = (((i / RINGN) * L + 0.085 * (f - BEAT.flood)) % L + L) % L; const hop = 0.06 * Math.abs(Math.sin((f / 5.35 + i * 0.5) * Math.PI)), a = 2 * W0, h = y1 - y0; if (q < a) return [-W0 + q, y0 + hop, 1]; q -= a; if (q < h) return [W0 - hop, y0 + q, 1]; q -= h; if (q < a) return [W0 - q, y1 - hop, -1]; q -= a; return [-W0 + hop, y1 - q, -1]; };
/** the two tiny ones in the air (feet): violet, then blue */
export const TINY_V: Pin[] = [[185, -0.62, 1.0], [196, -0.4, 1.0, 1, 0.16], [206, -0.12, 1.02, 1, 0.2], [BEAT.bounce, 0.27, 1.14, 1, 0.12], [BEAT.bounce2, -0.52, 1.5, 1.22, 0.06], [BEAT.bounce3, 0.3, 1.62, 1.1, 0.02], [244, -0.2, 1.2, 1.2]];
export const FAN: [number, number, number, number][] = [[-0.66, 0.36, 0.48, 0.1], [-0.66, 1.2, 0.48, 0.02], [0, 1.5, 0.48, 0], [0.66, 1.2, 0.48, 0.02], [0.66, 0.36, 0.48, 0.1], [0, 0.5, 0.62, 0.3]];
/** their places in the block of light: two rows of three, shoulder to shoulder */
const PACK: [number, number][] = [[-0.4, 0.5], [-0.4, 1.0], [0, 1.0], [0.4, 1.0], [0.4, 0.5], [0, 0.5]];
export const felsAt = (f: number): Fel[] => {
  const id = shotAt(f).id, out: Fel[] = [], w = (f / BEAT_P) * Math.PI;
  if (id === 2) { // the party behind the sheet
    for (let i = 0; i < 4; i++) { const g = f - 62, s = Math.sin(((g / BEAT_P) + i * 0.5) * Math.PI); out.push(G0(at0("ter", -0.96 + i * 0.64, 2.19 + 0.06 * Math.abs(s), -2.4), 0.47, 5, { roll: 0.14 * s, sq: 0.05 * Math.cos(g * 0.58), happy: i % 2 ? 1 : 0, mouth: "grin", eyeK: 0.4 })); }
    return out; }
  if (id === 3) { // all of them in one block, then the fan
    const g = f - BEAT.pop, pu = 1 + 0.02 * Math.sin(f * 1.9) * smooth((f - 108) / 12);
    for (let i = 0; i < 6; i++) { const [px, py] = PACK[i], [fx, fy, fs, fz] = FAN[i], sh = smooth((f - 104) / 20) * (1 - clamp01(g + 1)), jx = 0.007 * sh * Math.sin(f * 2.1 + i * 2), u = clamp01(g / 7), e = 1 - Math.pow(1 - u, 2.2), red = i === 0 ? 0.55 * Math.sin(clamp01(g / 6) * Math.PI) : 0, e2 = e + red + 0.06 * (g >= 7 ? Math.exp(-(g - 7) / 3) * Math.sin((g - 7) * 0.9) : 0), wk = lidEnv(f, 88 + i * 3, 0.1, 1.5, 2), look: [number, number] = g >= 0 ? [0, 0] : [T(f, [[90 + i, 0], [94 + i, i % 2 ? 0.8 : -0.8], [101 + i, i % 2 ? 0.8 : -0.8], [104 + i, 0]]), 0];
      const bob = g > 7 ? 0.035 * Math.abs(Math.sin(((g - 7) / BEAT_P + i * 0.33) * Math.PI)) : 0; out.push(G0(at0("light", (px + jx) * pu + (fx - px) * e2, py + (fy - py) * e2 + 0.2 * Math.sin(u * Math.PI) * (i < 5 ? 1 : 0.3) + bob, 0.02 + (fz + 0.02) * e), 0.4 + (fs - 0.4) * (i === 5 ? smooth((g - 3) / 5) : e), i, { sq: g < 0 ? -0.05 * sh * Math.abs(Math.sin(f * 0.8 + i)) - 0.12 * smooth((g + 4) / 4) : 0.2 * Math.exp(-g / 4) * Math.cos(g * 0.8), roll: g < 0 ? 0.02 * sh * Math.sin(f * 1.3 + i) : 0.35 * Math.sin(u * Math.PI) * Math.sign(fx || 0.6) + 0.05 * Math.sin((g / BEAT_P + i * 0.3) * Math.PI) * u, look, lid: Math.max(wk, g < 0 ? 0 : bk(f, i)), mouth: g < 0 ? (sh > 0.5 ? "wobble" : i % 2 ? "flat" : "smile") : g < 9 ? "o" : "grin", eyeK: g < 0 ? 0.2 + 0.3 * sh : 0.6, happy: g > 12 && i !== 5 ? 1 : 0 })); }
    return out; }
  if (id === 4) { // passengers on the sunbeam
    const y = beamAt(f), hit = ring(f, BEAT.land, 1, 4, 0.8), P: [number, number, number, number][] = [[-0.61, 0.6, 0.54, 0], [0.02, 0.6, 0.5, 0], [0.62, 0.6, 0.46, 0], [-0.6, 0, 0.45, 0.3], [-0.03, 0, 0.42, 0.3], [0.52, 0, 0.36, 0.3]];
    P.forEach(([x, dy, s, z], i) => { const h = 0.13 * (1 - i * 0.02) * Math.sin(clamp01((f - BEAT.land) / (8 + i * 0.6)) * Math.PI) + 0.06 * Math.sin(clamp01((f - BEAT.bump) / 6) * Math.PI); out.push(G0(at0("air", x, y + dy + h, z - 0.1), s, i, { sq: -0.1 * hit + 0.02 * Math.sin(w + i), roll: 0.05 * Math.sin(w + i * 0.6) - 0.05 * hit, look: [f < 160 ? 0 : T(f, [[165, 0], [173, 0], [176, 0.6 * (i % 3 === 2 ? -1 : 1)], [185, 0.6 * (i % 3 === 2 ? -1 : 1)]]), f < 160 ? 0.7 * smooth((f - 151) / 4) : 0.7 * (1 - smooth((f - 172) / 3))], mouth: f < 154 ? "smile" : f < 172 ? "o" : i < 3 ? "smile" : "grin", eyeK: f > 152 && f < 172 ? 0.7 : 0.2, lid: bk(f, i) })); }); return out; }
  if (id === 5) { // red and orange stroll; tiny violet and tiny blue do not
    for (const [c, x0, s, ph] of [[0, 0.06, 0.6, 0], [1, -0.6, 0.48, 0.5]] as number[][]) { const q = ((f - 185) / BEAT_P + ph) * Math.PI; out.push(G0(at0("stroll", x0 + 0.0082 * (f - 185), 0.03 * Math.abs(Math.sin(q)), 0.3), s, c, { roll: 0.07 * Math.sin(q), look: [f > BEAT.bounce - 1 && f < 232 ? 0 : 0.7, f > BEAT.bounce - 1 && f < 232 ? -0.8 : 0], mouth: "purse", lid: 0.42, brow: 0.6 * win(f, 216, 234, 3, 4) })); }
    const v = pinAt(f, TINY_V), wh = f >= BEAT.bounce; out.push(G0(at0("stroll", v.x, v.y, 0.1), 0.34 * v.s, 5, { sq: v.sq + (f >= BEAT.bounce - 1 && f < BEAT.bounce + 2 ? -0.12 : 0), roll: wh ? 0.4 * v.dir * Math.sin(v.u * Math.PI) : 0.08 * Math.sin(v.u * Math.PI), look: f < 206 ? [0.6, 0] : wh ? [0, 0] : [0.8, 0], mouth: f < 209 ? "grin" : "o", eyeK: wh ? 1 : 0.4, happy: f > 228 && f < 234 ? 1 : 0 }));
    return out; }
  if (id === 6) { const v = pinAt(f, BLUE_PATH); out.push(G0(at0("pin", v.x, v.y, 0.1), 0.56, 4, { sq: v.sq, roll: 0.34 * v.dir * Math.sin(v.u * Math.PI), look: [0.7 * v.dir, 0], mouth: v.u < 0.3 ? "o" : "grin", eyeK: 0.8, happy: f >= BH[4] && f < BH[5] ? 1 : 0 })); return out; }
  if (id === 7) { // the big one mad all over the frame, then the flood
    const g = f - BEAT.more, v = pinAt(Math.min(f, BEAT.more), VIOLET_PATH), b = g >= 0 ? Math.abs(Math.sin((g / 7) * Math.PI)) * Math.exp(-g / 16) : 0; const c: V3 = at0("max", v.x, v.y + 0.09 * b, 0.35), big = G0(c, v.s * (g >= 0 ? 1 + 0.05 * Math.exp(-g / 4) * Math.cos(g * 0.8) : 1), 5, { sq: g >= 0 ? ring(f, BEAT.more, -0.14, 5, 0.85) + 0.06 * b : v.sq, roll: g >= 0 ? 0.12 * Math.sin((g / 7) * Math.PI) : 0.45 * v.dir * Math.sin(v.u * Math.PI), look: g >= 0 ? [0, 0] : [0.7 * v.dir, 0], mouth: g >= 0 ? "grin" : v.u < 0.35 ? "o" : "grin", eyeK: 1, happy: 0 });
    if (f >= BEAT.flood) for (let i = 0; i < RINGN; i++) { const u = clamp01((f - BEAT.flood - (i % 3) * 0.4) / 7), e = 1 - Math.pow(1 - u, 2.2), [x, y, d] = ringPos(i, f); out.push(G0(at0("max", v.x + (x - v.x) * e, v.y + 0.2 + (y - v.y - 0.2) * e, -0.1), 0.2 + 0.15 * e, 5, { sq: 0.1 * Math.cos((f / 5.35 + i * 0.5) * 2 * Math.PI), roll: 0.22 * Math.sin((f / 5.35 + i * 0.5) * Math.PI) * d, look: [0.7 * d, 0], mouth: i % 3 ? "grin" : "o", eyeK: 0.6, happy: i % 3 === 1 ? 1 : 0 })); }
    out.push(big); return out; }
  if (id === 8) { // violet everywhere, but only while he looks at us
    for (const [i, x, y, b] of [[0, -0.85, 1.62, BEAT.flapA], [1, -0.38, 1.74, BEAT.flapB]] as number[][]) if (f >= b && flapsAt(f)[i].k > 0.45) { const s = Math.sin(((f - b) / BEAT_P) * Math.PI * 1.5); out.push(G0(at0("ter2", x, y - 0.18 + 0.015 * Math.abs(s), SHEET.z + 0.03), 0.32, 5, { roll: 0.08 * s, look: [0.4, 0.1], mouth: "grin", happy: i && f > 361 ? 1 : 0, eyeK: 0.4 })); }
    for (const [i, x, b] of [[0, -0.78, BEAT.wall], [1, -0.27, BEAT.wall + 2]] as number[][]) { const u = f < BEAT.hide ? whip(f, b, 5, 0, 0.12) : 1 - smooth((f - BEAT.hide) / 3); if (u > 0.01) out.push(G0(at0("ter2", x, 0.0 + 0.36 * u, -0.78), 0.42, 5, { roll: 0.07 * Math.sin((f - b) * 0.5), look: [0.5, -0.2], mouth: i ? "o" : "grin", eyeK: 0.4 })); }
    return out; }
  if (id === 9) { // three clerks, one violet nobody sees
    const lk: [number, number][] = [[T(f, [[385, 0], [404, 0], [408, -0.8], [417, -0.8], [421, 0.8], [428, 0.8], [432, 0]]), -0.35], [T(f, [[385, 0], [410, 0], [413, 0.8], [421, 0.8], [424, -0.8], [430, -0.8], [433, 0]]), -0.6], [T(f, [[385, 0], [407, 0], [411, 0.8], [418, 0.8], [422, -0.8], [430, -0.8], [434, 0]]), -0.35]];
    [0, 3, 4].forEach((c, i) => out.push(G0(at0("eye", -0.72 + i * 0.72, 0.74 + 0.012 * Math.abs(Math.sin(w * 0.5 + i)), -0.62), 0.57, c, { kind: "clerk", look: lk[i], lid: Math.max(0.45, bk(f, i)), mouth: f > 428 ? "wobble" : "flat", roll: 0.045 * lk[i][0] * -1 * -1, brow: f > 428 ? 1 : 0, sq: -0.03 * win(f, 428, 446, 3, 3) + 0.015 * Math.sin(w * 0.5 + i) })));
    const j = (a: number, n: number, h: number) => (f >= a && f < a + n ? 4 * h * ((f - a) / n) * (1 - (f - a) / n) : 0), hop = j(386, 7, 0.09) + j(BEAT.wave, 7, 0.07) + j(BEAT.terrible, 9, 0.17) + j(BEAT.jump2, 9, 0.17), wv = win(f, 392, 432, 4, 4), sl = smooth((f - BEAT.slump) / 5), x = T(f, [[385, -0.42], [393, 0.02]]);
    out.push(G0(at0("eye", x, 0.0 + hop, 0.12), 0.6, 5, { roll: 0.24 * wv * Math.sin((f - 392) * 0.55) * (1 - sl), sq: 0.12 * wv * Math.abs(Math.sin((f - 392) * 0.55)) - 0.16 * sl + ring(f, 417, -0.12, 3, 0.9) + ring(f, 427, -0.12, 3, 0.9), look: sl > 0.5 ? [0, 0.1] : [T(f, [[394, 0], [400, -0.6], [410, 0.6], [420, -0.6], [430, 0]]), -0.75], mouth: sl > 0.5 ? "flat" : f > 407 ? "o" : "grin", eyeK: 0.7, lid: 0.45 * sl, brow: sl })); return out; }
  if (id === 10) { // the chief and his stamp
    const g = f - BEAT.brainJump, n = BEAT.stamp - BEAT.brainJump, h = g >= 0 && g < n ? 4 * 0.27 * (g / n) * (1 - g / n) : 0, c = smooth((f - BEAT.crouch) / 4) * (g < 0 ? 1 : 0), d = f - BEAT.stamp, th = win(f, 447, BEAT.crouch, 3, 3);
    out.push(G0(at0("brain", 0.3 + 0.015 * Math.sin(w * 0.5), stampY(f) + h, 0.05), 0.72, 6, { kind: "chief", sq: -0.17 * c + (h > 0 ? 0.12 : 0) + (d >= 0 ? ring(f, BEAT.stamp, -0.2, 5, 0.8) : 0), roll: 0.045 * th * Math.sin((f - 446) * 0.29), look: [T(f, [[446, 0], [449, -0.5], [456, -0.5], [459, 0.5], [464, 0.5], [466, 0]]), -0.7 * th], mouth: d >= 3 ? "grin" : g >= 0 ? "o" : "flat", lid: d >= 0 && d < 3 ? 1 : bk(f, 3) * (d > 6 ? 1 : 0), brow: th - 0.6 * c, blue: 0.0 }));
    const b = smooth((f - BEAT.stamp - 3) / 6), s = Math.sin((f - 446) * 0.5) * (1 - smooth((f - 474) / 4)); out.push(G0(at0("brain", -0.57, 0.0 + 0.05 * Math.abs(s) + 0.12 * Math.sin(clamp01(d / 8) * Math.PI), 0.12), 0.48, 5, { roll: 0.11 * s, sq: 0.06 * Math.abs(s) + ring(f, BEAT.stamp + 8, -0.1, 4, 0.9), blue: b, look: d < 0 ? [0.7, -0.5] : [0, T(f, [[478, 0], [484, 0], [486, 0.9], [490, 0.9], [492, 0]])], mouth: d < 0 ? "grin" : f < 492 ? "o" : "flat", eyeK: d > 0 ? 0.9 : 0.4, lid: f > 492 ? 0.42 : 0, brow: d > 0 ? 1 : 0 })); return out; }
  if (id === 11) { // the festival: three broad terraces
    const R0: [number, number, number, number, number][] = [[2, 0, 0.12, 0.46, 1.42], [3, 0.56, -0.7, 0.46, 0.82], [4, 1.22, -1.5, 0.44, 0.74]];
    R0.forEach(([n, y, z, s, dx], r) => { for (let i = 0; i < n; i++) { if (r === 1 && i === 1 && f < 520) continue; const up = r === 1 && i === 1 ? whip(f, 520, 6, 0, 0.12) : 1, q = ((f - 520) / BEAT_P + (r % 2) * 0.5 + (r === 2 ? i * 0.5 : 0)) * Math.PI, k = Math.sin(q); out.push(G0(at0("rise", (i - (n - 1) / 2) * dx + 0.03 * k, y - 0.5 * (1 - up) + 0.08 * Math.abs(k), z), s, 5, { roll: 0.15 * k, sq: 0.05 * Math.cos(q * 2), happy: (i + r) % 2 ? 1 : 0, mouth: "grin", eyeK: 0.4, look: [0, 0] })); } }); return out; }
  if (id === 12) { for (const sd of [-1, 1]) { const [x, h, r, q] = danceAt(f); out.push(G0(at0("dance", sd * 0.55 + x, h, 0.12), 0.38, 5, { roll: r, sq: q, mouth: "grin", happy: f > BEAT.day && f < BEAT.day + 9 ? 1 : 0, eyeK: 0.5 })); } return out; }
  if (id === 13) { for (const sd of [-1]) { const g = f - BEAT.list, s = Math.sin(((f - 561) / BEAT_P + (sd > 0 ? 0.5 : 0)) * Math.PI) * (g < 0 || f > 600 ? 1 : 0.15); out.push(G0(at0("door", sd * 0.48, 0.5 + 0.03 * Math.abs(s), 0.42), 0.36, 5, { roll: 0.12 * s, look: [f < 568 ? 0 : g > 0 && g < 6 ? -0.5 * sd : -0.7 * sd, f < 568 ? 0 : -0.7], mouth: f < 568 ? "grin" : f < 598 ? "flat" : "grin", lid: bk(f, sd + 2), happy: 0, eyeK: 0.3 })); } return out; }
  return out;
};
/** the sunbeam platform: how high it still is (m) */
export const beamAt = (f: number) => T(f, [[149, 0.42], [153, 0.3], [156, 0.36], [160, 0.3], [BEAT.land, 0]]) + ring(f, BEAT.land, -0.05, 4, 0.8);
/** the top of the giant stamp under the chief */
export const stampY = (f: number) => 0.44 - 0.09 * smooth((f - BEAT.stamp + 1) / 1.5) + 0.03 * ring(f, BEAT.stamp + 1, 1, 4, 0.9) * (f > BEAT.stamp ? 1 : 0) - 0.04 * smooth((f - BEAT.crouch) / 4) * (f < BEAT.brainJump ? 1 : 0);

// ================================================================ AIR BLOCKS, BOARDS ================================================================
/** one square block of air: its middle, its half size, a kick when somebody hits it, awake 0..1 */
export type Blk = { p: V3; h: number; sq: number; face: number; awake: number; dx: number };
export const blocksAt = (f: number): Blk[] => {
  const id = shotAt(f).id, out: Blk[] = [], fl = (i: number) => 0.015 * Math.sin(f * 0.13 + i * 2.1);
  if (id === 5) { const a = ring(f, BEAT.bounce, 1, 5, 0.85); out.push({ p: at0("stroll", 0.67, 1.31 + fl(1), 0.05), h: 0.215, sq: -0.13 * a, face: 1, awake: win(f, BEAT.bounce, 236, 1.5, 4), dx: 0.05 * a }); out.push({ p: at0("stroll", -0.95, 1.75 + fl(2), 0.0), h: 0.22, sq: -0.12 * ring(f, BEAT.bounce2, 1, 4, 0.9), face: 0, awake: 0, dx: -0.03 * ring(f, BEAT.bounce2, 1, 4, 0.9) }); out.push({ p: at0("stroll", 0.72, 2.0 + fl(3), 0.0), h: 0.17, sq: -0.12 * ring(f, BEAT.bounce3, 1, 4, 0.9), face: 0, awake: 0, dx: 0.03 * ring(f, BEAT.bounce3, 1, 4, 0.9) }); }
  // the walls of the pinball: one block for every place he hits
  const wall = (pl: Place, K: Pin[], u: number, z: number) => { const M = new Map<string, Blk>(); for (const k of K.slice(1, -1)) { if (Math.abs(k[1]) < 0.35) continue; const S = u * (k[3] ?? 1), sd = Math.sign(k[1]), key = `${sd}|${k[2]}`, h = 0.17 * (id === 7 ? 1.25 : 1), a = ring(f, k[0], 1, 4, 0.9), b = M.get(key) ?? { p: at0(pl, sd * (Math.abs(k[1]) + 0.48 * S + h), k[2] + 0.42 * S, z), h, sq: 0, face: 0, awake: 0, dx: 0 }; b.sq -= 0.13 * a; b.dx += sd * 0.05 * a; M.set(key, b); } out.push(...M.values()); };
  if (id === 6) wall("pin", BLUE_PATH, 0.56, 0.02);
  if (id === 7) wall("max", VIOLET_PATH, 1, -0.3);
  return out;
};
/** the counter over the pinball: every bounce counts */
export const countAt = (f: number): number => { const id = shotAt(f).id; if (id === 6) return BH.filter((b) => f >= b).length; if (id === 7) return f < BEAT.flood ? 9 + 11 * VH.filter((b) => f >= b).length : f >= BEAT.more + 3 ? 9999 : [310, 940, 2700, 5200, 7600, 8800, 9500][Math.max(0, Math.min(6, Math.floor(f - BEAT.flood)))]; return 0; };
export const countPop = (f: number): number => { const id = shotAt(f).id, H = id === 6 ? BH : VH; return 1 + (H as readonly number[]).reduce((a, b) => a + ring(f, b, id === 6 ? 0.05 : 0.035, 2.5, 0.9), 0) + (id === 7 ? ring(f, BEAT.more + 3, 0.08, 4, 0.85) : 0); };
/** a board that turns over (EYE: EYE OFFICE > NOBODY HERE; BRAIN: SKY = ? > BLUE!): 0..1 */
export const turnAt = (f: number): number => { const id = shotAt(f).id; return id === 9 ? clamp01((f - BEAT.nobody + 2) / 5) : id === 10 ? clamp01((f - BEAT.stamp + 1) / 4) : 0; };
/** NOT ON THE LIST comes down (m above its place) */
export const listAt = (f: number): number => (f < BEAT.board ? 1.3 : f < BEAT.list ? 1.3 * (1 - ((f - BEAT.board) / 4) ** 2) : 0.05 * Math.abs(Math.sin((f - BEAT.list) * 0.6)) * Math.exp(-(f - BEAT.list) / 3.5));
/** the square door in the party's wall: 0 shut .. 1 wide open */
export const doorAt = (f: number): number => (shotAt(f).id !== 13 ? 0 : f < BEAT.close ? clamp01(whip(f, BEAT.doorOpen - 2, 7, 0, 0)) : 1 - smooth((f - BEAT.close) / (BEAT.closed - BEAT.close)));
/** RISE: how high the camera already is (0 = at the party) */
export const camY = (f: number): number => T(f, [[499, -5.2], [BEAT.party + 1, 0]]) * 1;

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([1, 2, 8, 13, 14].includes(id) ? ["bean"] : []);
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (id === 2) return at0("ter", -0.3, 0, 0); if (id === 8) return at0("ter2", 0.3, 0, 0);
  if (id === 13) return at0("door", 0, -0.19 - 1.15 * (1 - T(f, [[BEAT.rises, 0], [570, 1.06], [573, 1]])) - 0.06 * smooth((f - BEAT.sad) / 6) - 1.1 * smooth((f - BEAT.close) / 9), -0.34);
  return at0("ter", -0.208, 0, 0);
};
export const growOf = (_w: Who, f: number) => (shotAt(f).id === 13 ? 1.13 : 1);
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** solid stand-ins that throw the long shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => ([9, 11, 12].includes(shotAt(f).id) ? felsAt(f).slice(-2).map((q) => ({ p: at(q.p, 0, 0, -0.05), w: q.s * 0.45, h: q.s * 0.9 })) : []);

/** ONE-OFF EVENTS [frame, kick, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.beeLooks, kick: 0, id: "beelooks", in: [1] }, { f: BEAT.shut + 3, kick: 0.45, id: "FLAPSHUT", in: [1] }, { f: BEAT.peek, kick: 0, id: "beepeeks", in: [1] },
  { f: BEAT.slam, kick: 0, id: "sheetgoes", in: [2] }, { f: BEAT.open, kick: 1.5, id: "VIOLET", in: [2] }, { f: BEAT.jaw, kick: 0, id: "jaw", in: [2] }, { f: BEAT.shutAll - 1, kick: 0.8, id: "SNAPSHUT", in: [2] },
  { f: BEAT.pop, kick: 1.7, id: "ONCE", in: [3] }, { f: BEAT.bump, kick: 0.5, id: "HITSAIR", in: [4] }, { f: BEAT.land, kick: 1.2, id: "LANDS", in: [4] },
  { f: BEAT.bounce, kick: 1.3, id: "BOUNCE", in: [5] }, { f: BEAT.bounce2, kick: 0.5, id: "bounce2", in: [5] }, { f: BEAT.bounce3, kick: 0.5, id: "bounce3", in: [5] },
  ...BH.map((f, i) => ({ f, kick: i === 4 ? 0.9 : 0.35, id: "BLUEHIT" + (i + 1), in: [6] })), ...VH.map((f, i) => ({ f, kick: 0.5, id: "VIOLETHIT" + (i + 1), in: [7] })), { f: BEAT.flood, kick: 0, id: "flood", in: [7] }, { f: BEAT.more, kick: 1.6, id: "MORE", in: [7] },
  { f: BEAT.flapA + 3, kick: 0, id: "peekA", in: [8] }, { f: BEAT.wall + 3, kick: 0, id: "peekwall", in: [8] }, { f: BEAT.flapB + 3, kick: 0, id: "peekB", in: [8] }, { f: BEAT.hide + 2, kick: 0.5, id: "ALLHIDE", in: [8] },
  { f: BEAT.terrible, kick: 0, id: "jump1", in: [9] }, { f: BEAT.terrible + 9, kick: 0.4, id: "LAND1", in: [9] }, { f: BEAT.jump2, kick: 0, id: "jump2", in: [9] }, { f: BEAT.jump2 + 9, kick: 0.4, id: "LAND2", in: [9] }, { f: BEAT.nobody, kick: 0.3, id: "NOBODYHERE", in: [9] }, { f: BEAT.slump, kick: 0, id: "slump", in: [9] },
  { f: BEAT.brainJump, kick: 0, id: "brainjumps", in: [10] }, { f: BEAT.stamp, kick: 2, id: "STAMP", in: [10] }, { f: BEAT.stamp + 5, kick: 0, id: "violetturnsblue", in: [10] },
  { f: BEAT.through, kick: 0, id: "throughblue", in: [11] }, { f: BEAT.party, kick: 0.7, id: "PARTY", in: [11] }, { f: BEAT.day + 1, kick: 0, id: "alljump", in: [12] }, { f: BEAT.day + 10, kick: 0.7, id: "ALLLAND", in: [12] },
  { f: BEAT.doorOpen, kick: 0, id: "dooropens", in: [13] }, { f: BEAT.rises, kick: 0, id: "beancomesup", in: [13] }, { f: BEAT.list, kick: 0.9, id: "NOTONTHELIST", in: [13] }, { f: BEAT.close, kick: 0, id: "doorcloses", in: [13] }, { f: BEAT.closed, kick: 0.12, id: "doorshut", in: [13] },
  { f: BEAT.sigh, kick: 0, id: "beesighs", in: [14] }, { f: BEAT.flapOpen, kick: 0, id: "flapopens", in: [14] }, { f: BEAT.fly, kick: 0, id: "beeflies", in: [14] }, { f: BEAT.inside, kick: 0, id: "beehome", in: [14] },
];
/** the light: the terrace turns violet with the sheet; the brain turns the world blue */
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); return s.id === 2 ? ["gold", "violet", openAt(f)] : s.id === 10 ? ["brain", "blue", smooth((f - BEAT.stamp - 1) / 7)] : [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; /** his hair stands up in broad flat planes 0..1 */ zap: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** THE HOOK as he lives it (g < 0 = the last frames of the film): chest out, chin up, beaming at his blue sky */
const proud = (o: Pose, g: number) => { const w = Math.sin((g / (2 * BEAT_P)) * Math.PI), b = Math.abs(w); o.hop = 0.014 * b; o.sq = 0.014 + 0.02 * b; o.lean = -0.02 + 0.014 * w; o.bend = -0.03; o.tilt = -0.07 + 0.035 * w; o.turn = 0.1; o.pitch = -0.55; o.hatR = 0.02 * w; o.mouth = "grin"; o.mk = 1.6; o.brow = 12 + b; o.blush = 1.5; o.eyeK = 0.5; o.wet = 0.6; o.pupil = 1.12; o.look = [0.15, -0.8]; o.shrug = 0.015; };
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273);
  if (id === 1) { proud(o, f); const g = smooth((f - BEAT.glance + 2) / 4) * (1 - smooth((f - 31) / 4)), u = smooth((f - 32) / 4); o.turn += 0.42 * g - 0.12 * u; o.look = [T(f, [[0, 0.15], [21, 0.15], [24, 0.9], [30, 0.9], [34, 0]]), T(f, [[0, -0.8], [21, -0.8], [24, -0.3], [30, -0.3], [34, 0]])]; o.pitch += 0.35 * g + 0.45 * u; o.lean += 0.05 * g; o.mouth = g > 0.5 ? "smile" : "grin"; o.brow += 3 * g; o.sq += ring(f, 24, 0.04, 4, 0.85) + ring(f, 35, -0.05, 4, 0.85); o.happy = f > 36 ? 1 : 0; o.shrug += 0.03 * u; lids(o, lidEnv(f, 21.5, 1, 0.5, 1)); return o; }
  if (id === 2) { // happy; then the whole world is violet; he looks round: blue
    const h = f - BEAT.jaw; if (h < 0) { proud(o, f); o.pitch = -0.2; o.turn = 0.06; o.look = [T(f, [[44, 0], [50, 0], [53, 0.7], [58, 0.7], [61, 0]]), T(f, [[44, 0], [50, 0], [53, -0.5], [61, 0]])]; o.brow = 11; o.sq += -0.04 * smooth((f - 58) / 4); return o; }
    const k = Math.exp(-h / 7), t = smooth((f - BEAT.turns) / 6); o.hop = 0.35 * (0.12 * Math.sin(clamp01(h / 9) * Math.PI) * (h < 9 ? 1 : 0)); o.sq = 0.13 * k * Math.cos(h * 0.75); o.lean = -0.05 * smooth(h / 4) + 0.1 * t; o.tilt = -0.07 + 0.12 * t; o.turn = 0.05 + 0.55 * t; o.look = [0.95 * t, -0.65 * t]; o.mouth = f < 82 ? "o" : "crook"; o.mk = 1.1; o.eyeK = 1.1 - 0.5 * smooth((f - 82) / 3); o.pupil = 0.5 + 0.4 * smooth((f - 82) / 3); o.brow = 15; o.worry = 7; o.hatY = 0.1 * Math.sin(clamp01(h / 10) * Math.PI); o.hatR = 0.14 * k * Math.sin(h * 0.7); o.aR = [0.12, 0.1]; o.aL = [0.05, 0.05]; o.shrug = 0.04 * k; return o; }
  if (id === 8) { // looks at us, never at them; then up: blue
    const a = smooth((f - 344) / 4), t = smooth((f - BEAT.hide + 1) / 4), s = smooth((f - BEAT.shrug) / 4), q = Math.sin((f - 340) * 0.29); o.turn = 0.1 - 0.72 * t + 0.6 * s; o.look = [T(f, [[340, 0], [352, 0], [355, 0.6], [361, 0.6], [364, -0.95], [371, -0.95], [375, 0]]), T(f, [[340, 0], [361, 0], [364, -0.6], [371, -0.6], [375, 0]])]; o.tilt = 0.09 * a * (1 - t) - 0.06 * t + 0.1 * s; o.lean = 0.03 * q * (1 - t) - 0.07 * t * (1 - s); o.brow = 6 + 6 * a; o.bL = 8 * a * (1 - t); o.bR = -6 * a * (1 - t); o.mouth = f < 364 ? "wobble" : f < 374 ? "smile" : "crook"; o.mk = 1; o.worry = 6 * (1 - t); o.sq = ring(f, 366, 0.07, 4, 0.85) - 0.05 * s + ring(f, 375, -0.05, 4, 0.85); o.hop = 0.05 * Math.sin(clamp01((f - 364) / 6) * Math.PI); o.shrug = 0.055 * s + 0.02 * a * Math.abs(q); o.aR = [0.09 * s + 0.03 * a, 0.09 * s + 0.03 * a]; o.aL = [0.09 * s + 0.03 * a, 0.09 * s + 0.03 * a]; o.eyeK = 0.4; o.lR = [0, 0.05 * Math.max(0, q) * (1 - t)]; o.lL = [0, 0.05 * Math.max(0, -q) * (1 - t)]; lids(o, lidEnv(f, 377, 1.2, 1, 1.5)); return o; }
  if (id === 13) { // a guest at the door
    const u = smooth((f - 566) / 7), s = smooth((f - BEAT.sad) / 6), l = f - BEAT.list; o.look = [T(f, [[561, 0], [571, 0], [573, -0.8], [576, -0.8], [579, 0.8], [583, 0.8], [586, 0], [598, 0]]), T(f, [[561, 0], [582, 0], [585, -0.9], [590, -0.9], [593, 0], [600, 0.2]])]; o.turn = T(f, [[571, 0], [574, -0.3], [577, -0.3], [581, 0.3], [585, 0]]); o.eyeK = 0.8 - 0.3 * s; o.wet = 0.8; o.mouth = l < 0 ? (f < 570 ? "smile" : "grin") : f < 590 ? "o" : "wobble"; o.mk = l < 0 ? 1.6 : 1; o.brow = 12; o.worry = 9 * smooth(l / 4); o.blush = 1.5; o.sq = ring(f, 572, 0.06, 4, 0.85) + (l >= 0 ? ring(f, BEAT.list, -0.09, 4, 0.85) : 0) - 0.04 * s; o.tilt = 0.05 * Math.sin((f - 566) * 0.3) * u * (1 - s) + 0.08 * s; o.shrug = 0.03 * s; lids(o, Math.max(0.22 * s, lidEnv(f, 594, 1.2, 1, 1.5))); o.hatR = 0.1 * (l >= 0 ? Math.exp(-l / 6) * Math.sin(l * 0.7) : 0); return o; }
  if (id === 14) { const g = f - TOTAL, k = smooth((f - 608) / 7); proud(o, g); const w = Math.sin(((f - 608) / 8) * Math.PI) * (1 - smooth((f - 619) / 5)); o.lean += 0.05 * w; o.bend -= 0.05 * (1 - k); o.sq += 0.03 * win(f, 609, 622, 4, 5); o.hatR += 0.05 * w; o.happy = f > 611 && f < 620 ? 1 : 0; o.look = [T(f, [[608, -0.2], [624, -0.2], [634, 0.15]]), -0.8]; o.turn = T(f, [[608, -0.12], [624, -0.12], [636, 0.1]]); return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.2];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 3, BEAT.bubble + 4, BEAT.bubbleOff - 5, 5);

// ---------------- palette ----------------
export const KY_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  tang: "#ff7a30", tangDk: "#c8461e", teal: "#0f7484", tealDk: "#083e5a", must: "#ffc02e", mustDk: "#d8821c", plum: "#6a2470", plumDk: "#3f1450", shoe: "#2c2050", shoeDk: "#181030", coral: "#ff6f52",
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
/** a full figure with his feet at .74 */
const FULL = (f: number, p: V3, w: number, yaw = 0, o: { sx?: number; ease?: CK["ease"]; cy?: number; fy?: number } = {}) => FR(f, p, w, o.fy ?? 0.742, 40, yaw, { hy: 0, cy: o.cy ?? 1.0, sx: o.sx, ease: o.ease });
const Q2 = (a: number, b: number, o: V3, w0: number, w1: number, fy: number, yaw: number, r: { cy?: number; hy?: number; sx?: number }, yaw1 = yaw): CK[] => [FR(a, o, w0, fy, 40, yaw, r), FR(b, o, w1, fy, 40, yaw1, { ...r, ease: "push" })];
/** the camera of the hook = the end of the film */
const CAM1 = (f: number, w: number, ease?: CK["ease"], x = 0) => FR(f, C(x), w, 0.49, 40, 0, { hy: 1.3, cy: 1.2, ease });
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.24), CAM1(44, 1.2, "push")],
  2: [FR(44, C(0.02), 1.62, 0.56, 40, 0, { hy: 1.3, cy: 1.05 }), FR(BEAT.open, C(0.02), 1.56, 0.56, 40, 0, { hy: 1.3, cy: 1.05, ease: "lin" }), FR(68, C(0.02), 1.6, 0.56, 40, 0, { hy: 1.3, cy: 1.05, ease: "hit" }), FR(86, C(0.02), 1.58, 0.56, 40, 0, { hy: 1.3, cy: 1.05, ease: "lin" })],
  3: [FR(86, PL.light, 1.86, 0.475, 40, 0, { hy: 1.05, cy: 1.05 }), FR(BEAT.pop - 1, PL.light, 1.7, 0.475, 40, 0, { hy: 1.05, cy: 1.05, ease: "push" }), FR(BEAT.pop + 6, PL.light, 2.06, 0.475, 40, 0, { hy: 1.05, cy: 1.05, ease: "hit" }), FR(149, PL.light, 1.98, 0.475, 40, 0, { hy: 1.05, cy: 1.05, ease: "lin" })],
  4: [FR(149, PL.air, 2.0, 0.72, 40, 0, { hy: 0, cy: 1.05 }), FR(185, PL.air, 1.92, 0.72, 40, 0, { hy: 0, cy: 1.05, ease: "lin" })],
  5: [FR(185, PL.stroll, 1.86, 0.735, 40, 0, { hy: 0, cy: 1.0 }), FR(BEAT.bounce - 1, PL.stroll, 1.8, 0.735, 40, 0, { hy: 0, cy: 1.0, ease: "push" }), FR(BEAT.bounce + 6, PL.stroll, 1.94, 0.735, 40, 0, { hy: 0, cy: 1.0, ease: "hit" }), FR(240, PL.stroll, 1.9, 0.735, 40, 0, { hy: 0, cy: 1.0, ease: "lin" })],
  6: Q2(240, 282, PL.pin, 2.0, 1.94, 0.47, 0, { hy: 1.3, cy: 1.1 }),
  7: [FR(282, PL.max, 2.3, 0.47, 40, 0, { hy: 1.3, cy: 1.1 }), FR(BEAT.flood, PL.max, 2.3, 0.47, 40, 0, { hy: 1.3, cy: 1.1, ease: "lin" }), FR(BEAT.more + 3, PL.max, 2.46, 0.47, 40, 0, { hy: 1.3, cy: 1.1, ease: "hit" }), FR(340, PL.max, 2.4, 0.47, 40, 0, { hy: 1.3, cy: 1.1, ease: "lin" })],
  8: [FULL(340, PL.ter2, 1.62, 0, { cy: 0.95 }), FULL(385, PL.ter2, 1.55, 0, { cy: 0.95, ease: "push" })],
  9: [FULL(385, PL.eye, 2.1, -5, { cy: 1.15 }), FULL(414, PL.eye, 2.04, -2, { cy: 1.15, ease: "push" }), FULL(426, PL.eye, 1.98, 3.5, { cy: 1.15, ease: "push" }), FULL(446, PL.eye, 1.95, 4.5, { cy: 1.15, ease: "lin" })],
  10: [FULL(446, PL.brain, 1.9, 0, { cy: 0.95 }), FULL(BEAT.stamp - 1, PL.brain, 1.8, 0, { cy: 0.95, ease: "push" }), FULL(BEAT.stamp + 5, PL.brain, 1.94, 0, { cy: 0.95, ease: "hit" }), FULL(499, PL.brain, 1.88, 0, { cy: 0.95, ease: "lin" })],
  11: [],
  12: [FULL(540, PL.dance, 1.64, 0, { cy: 0.6 }), FULL(561, PL.dance, 1.58, 0, { cy: 0.6, ease: "push" })],
  13: [FR(561, PL.door, 1.6, 0.485, 40, 0, { hy: 1.3, cy: 1.25 }), FR(608, PL.door, 1.55, 0.485, 40, 0, { hy: 1.3, cy: 1.25, ease: "push" })],
  14: [CAM1(608, 1.44), CAM1(TOTAL, 1.24, "push")],
};
/** RISE: straight up through the blue */
const riseCam = (f: number): Cam => { const w = T(f, [[499, 1.4], [509, 1.75], [515, 2.2], [523, 2.24], [540, 2.12]]), y = camY(f), k = FULL(f, at(PL.rise, 0, y, 0), w, 0, { cy: 1.05 }); return { pos: k.pos, look: k.look, fov: 40, roll: 0 }; };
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
export const camPlain = (id: number, f: number): Cam => ({ ...(id === 11 ? riseCam(f) : camKey(CAMS[id], f)), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: everything is sharp */
export const dofAt = (id: number, _f: number): { cInf: number; focus: V3; grade?: number } => { const s = SHOTS[id - 1], O = originOf(s.place); return { cInf: 0, focus: at(O, 0, 1.2, 0), grade: ["ter", "ter2", "light"].includes(s.place) ? 0.45 : 0.4 }; };
