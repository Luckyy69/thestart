// "Papercut" (WHY PAPER CUTS HURT SO MUCH). Fingertips are packed with pain sensors and a shallow cut leaves them open; about 65 micrometres is the most dangerous paper (Arnbjerg-Nielsen et al. 2024). Bean Stories short, timed to words.ts.
// TOTAL 816 frames (27.2 s); the mix is exactly MIX_SAMPLES = 1305600 samples at 48 kHz.
//
// THE PICTURE IDEA: HIGH NOON AGAINST A SHEET OF PAPER. A golden western street; at one end BEAN, at the other ONE small calm sheet on its edge whose shadow (story glowAt = the point the light comes from) covers street and houses.
//   RUNNING JOKE: the dead serious armadillo doctor and his gigantic cabinet for a plaster the size of a crumb.   LAST LAUGH: the sheet lies down, he has won ... behind him stands the whole street full of them; they lean forward = frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, paperAt + glowAt, SHUT (shutters), rollCab, magAt, sunAt, WAVES (lamps), layerAt, hatchAt, thinAt, thickAt, journalAt, jellyAt, armyAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/papercut/cues.mjs [out.json]`.
// PLACES (metres): STREET (0): the lower street runs along z, the upper street = a deck DECK.y high from z = DECK.z on, the low sun stands over its far end (+z). LAB (200), CITY (400) = the alarm city, LAYERS (600) = the cut seen from the side.
// SAFETY + gates: projects/papercut-short/PAPERCUT_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 816;
export const MIX_SAMPLES = 1305600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080]; it stands in the calm evening sky over his hat */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["PAPER", false]], 134], [[["BEATS ", false], ["YOU", true]], 134]];
export const HOOK_OUT = 58, HOOK_TOP = 0.118, HOOK_X = 0.5;
export const HOOK_PULSE = [13];
export const CAP_OFF: [number, number] = [0, 27];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 27, 0.79], [27, 42, 0.79], [42, 69, 0.755], [69, 90, 0.79], [90, 115, 0.79], [115, 143, 0.79], [143, 175, 0.758], [175, 207, 0.79], [207, 259, 0.758], [259, 419, 0.79], [419, 721, 0.805], [721, TOTAL + 1, 0.79]];
/** the caption's middle per picture [from, to, x]: where it does not stand in the middle, there is somebody */
export const CAP_X: [number, number, number][] = [[42, 56, 0.34], [56, 69, 0.45], [90, 115, 0.79], [721, 750, 0.655]];
/** THE LOOP grid: 816 frames = 64 beats = 16 bars of 4/4 at 141.2 BPM; beat k starts at frame k * 12.75 = sample k * 20400 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  land: 0, still: 10, twitch: 16, paper: WF.paper, snap: 32, wind: 40, lift: 44, touch: 49, nothing: 51, scream: 57, hat: 59, stagger: 69, sword: WF.sword, wall: 101, slump: 108,
  cab: 116, cabStop: 130, cabBump: 132, mag: 143, zoom1: 147, zoom2: 151, zoom3: 155, crumbOut: 158, crumb: 164, nod: 169, sink: 178, sunGone: 194, blue: 203, why: WF.why, dive: 238,
  city: 259, gate: WF.fingertips, packed: WF.packed, peek: 312, layers: 328, sheetIn: 337, tick: WF.shallow, stuck: 366, hatch: 375, sheetOff: 377, open0: 384, open1: 399, inside: 400, lab: 419, board: 432, window: 471, jelly: 484,
  thin: 507, thinTouch: 532, thinFold: WF.bends, thinFlop: 552, thick: 564, bump1: 578, bump2: WF.cut2, thickRest: 613, perfect: 624, lookOver: 639, lookBack: 649, journal: 655, jLand: 661, open: 687, slice: 693, sliced: 699, desk: 705, down: 706, step: 712,
  street: 721, bubble: WF.happened, tell: WF.tell, wind2: 750, bend: 755, lies: 765, proud: 768, labelsOff: 778, dark: 780, creep: 784, turn: 786, reveal: 791, shock: 794, pull: 796, full: 805, lean: 806, leap: 813, endF: TOTAL,
} as const;

export type Look = "gold" | "dusk" | "city" | "open" | "layers" | "lab" | "drum" | "eve";
export type Place = "street" | "lab" | "city" | "layers";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 27, "gold", "street"),          // THE HOOK: the sheet lands on its edge, the ground shakes, he narrows his eyes
  S(2, 27, 42, "gold", "street"),         // PAPER: one small sheet, the sun behind it, its shadow fills the street
  S(3, 42, 69, "gold", "street"),         // it flutters past his sleeve ... nothing ... and he SCREAMS
  S(4, 69, 90, "gold", "street"),         // he spins and staggers along the houses; shutter after shutter falls shut
  S(5, 90, 115, "gold", "street"),        // SWORD fight: the heroic painting; he sinks against it like a felled tree
  S(6, 115, 143, "gold", "street"),       // the doctor comes riding in on his gigantic cabinet
  S(7, 143, 175, "gold", "street"),       // the magnifying panel: a tiny line; a plaster the size of a crumb
  S(8, 175, 207, "gold", "street"),       // NOW THE WEIRD PART: the sun sinks, the sheet's shadow swallows the town
  S(9, 207, 259, "dusk", "street"),       // WHY it hurts: the panel begins to glow; into it
  S(10, 259, 282, "city", "city"),        // FINGERTIP: the gate of the alarm city
  S(11, 282, 328, "city", "city"),        // PACKED: from three sleepy boxes to thousands
  S(12, 328, 375, "layers", "layers"),    // SO SHALLOW: a hair's breadth, far above everything
  S(13, 375, 400, "city", "city"),        // it leaves them wide: the roof slides apart
  S(14, 400, 419, "open", "city"),        // OPEN: daylight, all eyes, all lamps, wave after wave
  S(15, 419, 471, "lab", "lab"),          // the scientists and the three wanted sheets
  S(16, 471, 507, "lab", "lab"),          // DANGEROUS: behind the window; the jelly drops onto the stage
  S(17, 507, 564, "lab", "lab"),          // too thin: it BENDS
  S(18, 564, 624, "lab", "lab"),          // too thick: bump
  S(19, 624, 655, "drum", "lab"),         // the perfect one? They look at each other
  S(20, 655, 705, "lab", "lab"),          // the SCIENCE journal: one page goes clean through
  S(21, 705, 721, "lab", "lab"),          // the one on their own desk ... one step away
  S(22, 721, 779, "gold", "street"),      // HAPPENED TO YOU? TELL ME: the last duel; the sheet lies down. He has WON
  S(23, 779, 791, "gold", "street"),      // it grows dark; he turns round
  S(24, 791, TOTAL, "eve", "street"),     // the whole street full of them; they lean forward
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[8, "gold", "dusk", 184, BEAT.blue], [13, "city", "open", BEAT.open0, BEAT.open1 + 1], [23, "gold", "eve", BEAT.dark, 790]];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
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
/** piecewise LINEAR keys */
export const l1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) return A[1] + ((B[1] - A[1]) * (f - A[0])) / (B[0] - A[0]); } return K[K.length - 1][1]; };
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
/** the same as a swing that starts from rest */
export const swing = (f: number, f0: number, a: number, d = 6, w = 0.5) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.sin((f - f0) * w));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** true in the hook (the film cuts straight back to frame 0: no run-up) */
export const C0 = 0, hookSide = (f: number) => f < SHOTS[0].b;
export const clockOf = (f: number) => f;
/** hook clock -> film frame */
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = clockOf;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** the hard cuts around f (hook clock on the hook side) */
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
/** a drop from h metres that lands on frame L and bounces out */
export const dropY = (f: number, L: number, h: number, n: number, b = 0.05) => { if (f < L - n) return h; if (f < L) { const u = (f - L + n) / n; return h * (1 - u * u); } const d = f - L; return Math.abs(Math.sin(d * 0.62)) * b * Math.exp(-d / 3.2); };
/** a thing that pops up at f0 (0 .. 1.2 .. 1) */
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 0.5, 0], [f0 + d * 0.5, 1.18], [f0 + d * 0.8, 0.95], [f0 + d, 1]]));

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const STREET: V3 = [0, 0, 0], LAB: V3 = [200, 0, 0], CITY: V3 = [400, 0, 0], LAYERS: V3 = [600, 0, 0];
/** the upper street: its edge z, its height; the house fronts stand at x = -+ HX; the end wall of the lower street, the last house of the upper one */
export const DECK = { z: 0.9, y: 0.62 }, HX = 3.6, WALL_Z = -10, FAR_Z = 15;
/** the doctor's place in front of the calm mustard house; the painting on the terracotta one */
export const MX = -2.35, MZ = -4.05, PZ = -7.25;
/** the sheet: half width, height, the folded corner (m) */
export const SHEET = { w: 0.2, h: 0.28, c: 0.055 };
const PX = 0.24, PB: V3 = [PX, DECK.y, 1.15];

// ================================================================ THE SHEET ================================================================
/** p = the middle of its foot; yaw (0 = it faces BEAN), lean (rad, + = its top goes over towards - z, to BEAN), bend (rad, spread over its height), roll (rad), s = size, on */
export type Sheet = { on: boolean; p: V3; yaw: number; lean: number; bend: number; roll: number; s: number };
export const paperAt = (f: number): Sheet => {
  const o: Sheet = { on: true, p: [...PB], yaw: 0.0, lean: 0, bend: 0, roll: 0, s: 1 }, id = shotAt(f).id;
  if (id === 1) { o.lean = swing(f, 0, 0.16, 4, 0.8) - 0.0; o.bend = ring(f, 0, -0.5, 3.2, 0.9); o.roll = ring(f, 0, 0.1, 3, 0.8); o.p = [PB[0], PB[1] + 0.05 * Math.max(0, Math.sin(clamp01((f - 1) / 5) * Math.PI)) * (f > 0 ? 1 : 0), PB[2]]; return o; }
  if (id === 2) { const w = smooth((f - BEAT.wind + 1) / 3); o.lean = 0.1 * w; o.bend = 0.25 * w; return o; }
  if (id === 3) { // a breath of wind: it lifts off, drifts past the outside of his sleeve and away down the street
    const u = clamp01((f - BEAT.lift) / 16), K: number[][] = [[42, PX, 0.62, 1.15], [BEAT.lift, PX, 0.63, 1.12], [47, 0.32, 0.74, 0.6], [BEAT.touch, 0.31, 0.78, 0.2], [52, 0.62, 0.84, -0.2], [57, 1.15, 0.98, -0.9], [61, 1.9, 1.1, -1.7], [69, 3, 1.5, -3]], q = l3(f, K);
    o.p = q; o.lean = 0.12 + 0.5 * Math.sin(u * 5.2) * smooth(u * 3); o.bend = 0.35 * Math.sin(f * 0.55); o.yaw = 1.0 * smooth((f - BEAT.lift) / 5) + 0.3 * Math.sin(f * 0.3) * u; o.roll = 0.25 * Math.sin(f * 0.42) * u; o.on = f < 60; return o;
  }
  if (id >= 4 && id <= 7) { o.on = false; return o; }
  if (id === 8) { o.p = [0, DECK.y, 1.15]; o.bend = 0.05 * Math.sin((f - 175) * 0.2); return o; }
  if (id === 9) { o.on = false; return o; }
  if (id === 22) { o.p = [0, DECK.y + 0.008, 1.44]; o.yaw = 0.95; const a = smooth((f - BEAT.bend) / 8), b = f < BEAT.bend + 3 ? 0 : Math.pow(clamp01((f - BEAT.bend - 3) / (BEAT.lies - BEAT.bend - 3)), 2), w = 0.12 * win(f, BEAT.wind2, BEAT.bend + 2, 2, 2) * Math.sin(f * 1.1); o.bend = 1.5 * a * (1 - b) + w + 0.12 * Math.max(0, swing(f, BEAT.lies, 1, 3, 0.9)); o.lean = 0.1 * a + (Math.PI / 2 - 0.1) * b; return o; }
  if (id === 24) { o.p = [0, DECK.y, 1.5]; o.lean = Math.PI / 2; return o; }
  if (id === 23) { o.on = false; return o; }
  return { ...o, on: false };
};
const l3 = (f: number, K: number[][]): V3 => { if (f <= K[0][0]) return K[0].slice(1) as V3; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B = K[i + 1]; if (f < B[0]) { const u = (f - A[0]) / (B[0] - A[0]); return [1, 2, 3].map((j) => A[j] + (B[j] - A[j]) * u) as V3; } } return K[K.length - 1].slice(1) as V3; };
/** THE GIANT SHADOW: the point the light of the sheet comes from (world), + how strong it is 0..1. The nearer it stands to the sheet, the more gigantic the shadow. */
export const glowAt = (f: number): { l: V3; k: number } => {
  const id = shotAt(f).id;
  if (id === 1) return { l: [PX - 0.025, 0.66, 1.15 + 0.56], k: 1 };
  if (id === 2) return { l: [PX - 0.02, 0.975, 1.15 + 1.0], k: 1 };
  if (id === 3) return { l: [PX - 0.025, 0.66, 1.15 + 0.56], k: 1 - smooth((f - 43) / 4) };
  if (id === 8) { const u = smooth((f - BEAT.sink) / (BEAT.sunGone - BEAT.sink)); return { l: [0, 1.0 - 0.22 * u, 1.15 + 1.25 - 1.19 * u], k: 1 }; }
  if (id === 22) return { l: [0.0, 1.0, 1.5 + 0.9], k: f < BEAT.bend ? 1 : 1 - smooth((f - BEAT.bend) / 9) };
  return { l: [0, 5, 5], k: 0 };
};
/** THE SUN: bearing (deg from + z towards + x), elevation, radius (deg), how far it still shines */
export const sunAt = (f: number): { az: number; el: number; r: number; k: number } => { const id = shotAt(f).id; if (id === 8 || id === 9 || id === 23) return { az: 0, el: -12, r: 3.4, k: 0 }; if (id === 2) return { az: 1, el: 0.6 + 0.7 * smooth((f - BEAT.snap) / 4), r: 5.2, k: 1 }; if (id === 24) return { az: -7, el: 3.4, r: 4.6, k: 1 }; return { az: 0, el: 6, r: 4.2, k: 1 }; };
/** THE SHUTTERS: the frames in which the big flaps fall shut one after the other (left row from + z to - z; the right row follows) */
export const SHUT: number[] = [71, 75, 79, 83, 87];
export const shutAt = (f: number, i: number): number => { const g = loopF(f); if (g < SHUT[i] - 3 || g >= BEAT.street) return 0; if (g < SHUT[i]) return Math.pow((g - SHUT[i] + 3) / 3, 2); return 1 - 0.16 * Math.abs(Math.sin((g - SHUT[i]) * 0.9)) * Math.exp(-(g - SHUT[i]) / 3); };
/** the houses shake (m, sideways): the landing of a giant, the scream, every shutter */
export const quakeAt = (f: number): number => { const g = loopF(f); let q = ring(g, 0, 0.02, 4, 1.9) * (g < 27 ? 1 : 0); if (g >= 57 && g < 115) q += ring(g, BEAT.scream, 0.03, 6, 1.9) + (g >= BEAT.wall ? ring(g, BEAT.wall, 0.035, 4, 1.8) : 0); for (const s of SHUT) if (g >= s && g < 115) q += ring(g, s, 0.016, 2.5, 1.9); if (g >= BEAT.cabStop && g < 143) q += ring(g, BEAT.cabStop, 0.02, 3, 1.9); return q; };
/** THE CABINET rolls in by itself (m still to go, along - z), its rock when it stops (rad) */
export const rollCab = (f: number): { d: number; tip: number } => { if (f < BEAT.cabStop) { const u = clamp01((f - BEAT.cab) / (BEAT.cabStop - BEAT.cab)); return { d: 2.3 * (1 - u) * (1 - 0.25 * u), tip: 0.02 * Math.sin(f * 1.3) * (1 - u) }; } return { d: 0, tip: shotAt(f).id === 6 ? swing(f, BEAT.cabStop, 0.09, 4.5, 0.62) : 0 }; };
/** THE MAGNIFYING PANEL: the enlargement (1 .. 4 steps), the crumb-sized plaster (0 = above, 1 = on the line), the glow from inside, the city in the glass 0..1 */
export const magAt = (f: number) => ({ z: 1 + 0.9 * whip(f, BEAT.zoom1, 4, 0.05, 0.12) + 1.6 * whip(f, BEAT.zoom2, 4, 0.05, 0.12) + 3.2 * whip(f, BEAT.zoom3, 4, 0.05, 0.1), drop: f < BEAT.crumbOut ? 0 : Math.pow(clamp01((f - BEAT.crumbOut) / (BEAT.crumb - BEAT.crumbOut)), 1.6), on: f >= BEAT.crumbOut, glow: shotAt(f).id === 9 ? smooth((f - BEAT.why + 2) / 6) : 0, in: 1 + 0.9 * Math.pow(clamp01((f - BEAT.dive) / 21), 1.7) });
/** does he wear the plaster on his sleeve? */
export const plasterAt = (f: number) => f >= 175;

// ================================================================ THE ALARM CITY + THE LAYERS ================================================================
/** THE ROOF HATCH: half width, half length (m), the terrace row under its middle, how far it slides */
export const HAT = { x: 3.0, z: 2.9, r: 8, slide: 7.4 };
/** the one big hatch slides away sideways (m) */
export const hatchAt = (f: number): number => (f < BEAT.open0 ? 0 : HAT.slide * Math.pow(clamp01((f - BEAT.open0) / (BEAT.open1 - BEAT.open0)), 1.35));
/** the light waves: every WAVES frame one runs from the front row to the back (rows per frame) */
export const WAVES: number[] = [401, 406, 411, 416], WAVE_V = 2.4;
/** row r, 0..1: how far the eyes of the boxes are open; the lamps */
export const wakeAt = (f: number, r: number): number => (f >= BEAT.inside ? 1 : f >= BEAT.hatch ? smooth((f - BEAT.open0 - 3 - 0.25 * r) / 5) : 0);
export const lampAt = (f: number, r: number): number => { if (f < BEAT.open0) return 0; if (f < BEAT.inside) return 0.5 * wakeAt(f, r); let k = 0.5; for (const w of WAVES) { const d = (f - w) * WAVE_V - r; if (d >= 0) k = Math.max(k, 1 - 0.5 * smooth(d / 11)); } return k; };
/** the thin sheet over the layers: its foot above the surface (m, < 0 = in the top layer) */
export const layerAt = (f: number) => ({ y: f < BEAT.sheetIn ? 0.75 : f < BEAT.tick ? 0.75 - 0.73 * smooth((f - BEAT.sheetIn) / (BEAT.tick - BEAT.sheetIn)) : 0.02 - 0.075 * whip(f, BEAT.tick, 4, 0.0, 0.05), bend: ring(f, BEAT.tick + 3, 0.12, 4, 0.8) });

// ================================================================ THE LAB ================================================================
/** (UP = the height of the scientists' floor behind the window, m) */
/** the scientists' line (z), the window wall, the stage; the block of jelly: centre x, its foot, its size */
export const SCI_Z = -1.35, WIN_Z = -0.72, STAGE = { y: 0.78, z: 0.05 }, UP = 0.3, JEL = { x: 0, s: 0.38 };
/** the test press: y of the foot of the sheet above the jelly's top (m) */
const press = (f: number, K: number[][]) => k1(f, K);
export const thinAt = (f: number) => { const y = press(f, [[507, 0.05], [521, 0.05], [BEAT.thinTouch, 0.0], [BEAT.thinFold, -0.015], [BEAT.thinFlop, -0.125], [564, -0.125]]), u = clamp01((f - BEAT.thinTouch) / (BEAT.thinFlop - BEAT.thinTouch)); return { x: 1.5 * Math.pow(1 - clamp01((f - 507) / 13), 2), y, fold: f < BEAT.thinTouch ? 0.03 * Math.sin(f * 0.6) : smooth(u), flop: smooth((f - BEAT.thinFold) / 12) + ring(f, BEAT.thinFlop, 0.05, 3, 0.8) }; };
export const thickAt = (f: number) => press(f, [[564, 0.14], [570, 0.14], [BEAT.bump1 - 0.5, 0], [BEAT.bump1 + 2, -0.05], [BEAT.bump1 + 5, 0.02], [588, 0.13], [595, 0.16], [BEAT.bump2 - 0.5, 0], [BEAT.bump2 + 2, -0.1], [BEAT.bump2 + 6, 0.015], [BEAT.thickRest, 0], [624, 0]]);
/** the slab slides in from the side (m still to go) */
export const slabX = (f: number) => 1.7 * Math.pow(1 - clamp01((f - 563) / 9), 2);
/** the journal: x = how far it still has to slide along the stage (m), tip = its rock when it stops (rad), open 0..1 (its cover swings round), page 0..1 = the one page on its way through the jelly, apart = the two halves (m) */
export const journalAt = (f: number) => ({ x: -1.05 * Math.pow(1 - clamp01((f - 654) / (BEAT.jLand - 654)), 1.4), tip: swing(f, BEAT.jLand, -0.13, 4, 0.7), open: whip(f, BEAT.open - 2, 7, 0.02, 0.05), page: smooth((f - BEAT.slice + 2) / (BEAT.sliced - BEAT.slice + 3)), apart: 0.03 * whip(f, BEAT.sliced, 4, 0, 0.25) });
/** the jelly: squash (< 0 = pressed), shear (m at the top), y of its foot over the stage */
export const jellyAt = (f: number): { sq: number; sh: number; y: number; on: boolean } => {
  const id = shotAt(f).id, o = { sq: 0, sh: 0, y: 0, on: id >= 16 && id <= 20 };
  if (id === 16) { o.y = f < BEAT.jelly - 7 ? 2 : dropY(f, BEAT.jelly, 1.4, 7, 0.04); o.sq = ring(f, BEAT.jelly, -0.24, 5, 0.75); o.sh = swing(f, BEAT.jelly, 0.05, 7, 0.75); }
  if (id === 17) { o.sq = ring(f, BEAT.thinTouch, -0.015, 4, 0.8); o.sh = swing(f, BEAT.thinTouch, 0.008, 5, 0.7); }
  if (id === 18) { o.sq = Math.min(0, thickAt(f)) * 1.6 + ring(f, BEAT.bump1 + 2, -0.1, 5, 0.75) + ring(f, BEAT.bump2 + 2, -0.2, 6, 0.72); o.sh = swing(f, BEAT.bump1 + 1, 0.065, 6, 0.75) + swing(f, BEAT.bump2 + 1, 0.12, 8, 0.75); }
  if (id === 20) { o.sh = swing(f, BEAT.jLand, 0.025, 5, 0.75) + swing(f, BEAT.sliced, 0.02, 5, 0.8); o.sq = ring(f, BEAT.jLand, -0.05, 4, 0.8); }
  return o;
};
/** the drum of light: the lamps round the window: which half is lit (-1, 1) */
export const drumAt = (f: number): number => (shotAt(f).id === 19 ? (Math.floor((f - 624) / 4) % 2 ? 1 : -1) : 0);
/** THE THREE WANTED SHEETS light up one after the other */
export const WANTED: number[] = [BEAT.board, 440, WF.hunted];

// ================================================================ THE WHOLE STREET FULL ================================================================
/** rows of sheets behind him: z of row r, x of column c */
export const ARMY = { rows: 12, cols: 11, z: (r: number) => -0.95 - r * 0.66, x: (r: number, c: number) => (c - 5 + (r % 2 ? 0.25 : -0.25)) * 0.6, s: 1.45 };
export const armyAt = (f: number) => ({ on: f >= BEAT.dark && f < TOTAL, lean: 0.72 * whip(f, BEAT.lean, 5, 0.16, 0.07), step: 0.34 * smooth((f - BEAT.lean) / 4), up: 0.09 * Math.max(0, Math.sin(clamp01((f - BEAT.lean) / 4) * Math.PI)), bend: 0.3 * whip(f, BEAT.lean + 1, 5, 0.3, 0.1) + 0.03 * Math.sin(f * 0.5), hop: f < BEAT.leap ? 0 : 0.07 * (f - BEAT.leap + 1) });

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "doc" | "s1" | "s2";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "doc", "s1", "s2"], ALL: Who[] = [...FOLKS];
export const SIZE: Record<Who, number> = { bean: 1, doc: 1.04, s1: 1, s2: 1 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
export const inShot = (id: number): Who[] => { if (id === 6 || id === 7 || id === 9) return ["bean", "doc"]; if (id >= 15 && id <= 21) return ["s1", "s2"]; if ([1, 3, 4, 5, 22, 23, 24].includes(id)) return ["bean"]; return []; };
/** the stagger along the houses: x, z (m) */
const reel = (f: number): V3 => [-2.0 + 0.22 * Math.sin((f - 69) * 0.55), 0, l1(f, [[69, -0.7], [75, -1.75], [80, -2.3], [90, -4.6]])];
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (w === "bean") {
    if (id === 1 || id === 3) return [-0.2, 0, 0]; if (id === 4) return reel(f);
    if (id === 5) return [-2.85, 0, l1(f, [[90, PZ + 0.3], [BEAT.wall, PZ + 0.06], [115, PZ + 0.03]])];
    if (id === 6) return [MX, 0, MZ + 0.45]; if (id === 7 || id === 9) return [MX, 0, MZ + 0.37];
    if (id === 22) return [0, 0, 0.49]; return [0, 0, 0];
  }
  if (w === "doc") return [MX, CAB.step, MZ - 0.44 - (id === 6 ? rollCab(f).d : 0)];
  const sd = w === "s1" ? -1 : 1, up = id >= 16 && id <= 20 ? UP : 0, st = id === 21 ? 0.18 * whip(f, BEAT.step + (w === "s1" ? 0 : 2), 6, 0.05, 0.08) : 0; return at(LAB, sd * ((id === 19 ? 0.34 : id >= 16 && id <= 20 ? 0.45 : 0.37) + st), up, SCI_Z);
};
/** the cabinet: its step (m) he rides on, its size */
export const CAB = { step: 0.1, w: 0.98, h: 2.12 };
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [
  { w: "s1", f: BEAT.step, h: 0.05, n: 6, an: 2, sq: 0.09 }, { w: "s2", f: BEAT.step + 2, h: 0.05, n: 6, an: 2, sq: 0.09 }, { w: "bean", f: BEAT.proud, h: 0.025, n: 7, an: 3, sq: 0.1 }, { w: "doc", f: BEAT.cabStop + 1, h: 0.035, n: 5, an: 0, sq: 0.08 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.land, kick: 1.5, id: "PAPERLANDS", in: [1] }, { f: BEAT.scream, kick: 0.9, id: "SCREAM", in: [3] }, ...SHUT.map((f, i) => ({ f, kick: 0.5, id: "shutter" + (i + 1), in: [4] })), { f: BEAT.wall, kick: 1.2, id: "WALL", in: [5] }, { f: BEAT.cabStop, kick: 1.1, id: "CABINET", in: [6] },
  { f: BEAT.zoom1, kick: 0.25, id: "zoom1", in: [7] }, { f: BEAT.zoom2, kick: 0.25, id: "zoom2", in: [7] }, { f: BEAT.zoom3, kick: 0.3, id: "zoom3", in: [7] }, { f: BEAT.crumb, kick: 0.15, id: "crumb", in: [7] }, { f: BEAT.tick, kick: 0.15, id: "tick", in: [12] }, { f: BEAT.open1, kick: 0.4, id: "HATCH", in: [13] }, { f: BEAT.inside, kick: 1.0, id: "OPEN", in: [14] },
  { f: BEAT.jelly, kick: 0.6, id: "jelly", in: [16] }, { f: BEAT.bump1, kick: 0.6, id: "bump1", in: [18] }, { f: BEAT.bump2, kick: 1.0, id: "BUMP2", in: [18] }, { f: BEAT.jLand, kick: 0.7, id: "JOURNAL", in: [20] }, { f: BEAT.lies, kick: 0.2, id: "LIESDOWN", in: [22] }, { f: BEAT.lean + 4, kick: 0.9, id: "LEAN", in: [24] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; if (id === 9) return 0.2 - 0.14 * magAt(f).glow; if (id === 23) return 0.22 * smooth((f - BEAT.dark) / 7); if (id === 24) return 0.14; return 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "west";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); hatY / hatX (m), hatR (rad) = the hat off his head; plaster = the crumb on his sleeve */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; plaster: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "west", blow: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, plaster: 0, ...o });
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

/** the toughest hero in town: narrow eyes, low brows, a flat mouth */
const tough = (o: Pose, k = 1) => { lids(o, 0.46 * k); o.brow = -9 * k; o.mouth = "flat"; o.mk = 1; o.pitch = 0.06; o.blush = 0.5; o.eyeK = 0.1; };
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.plaster = plasterAt(f) ? 1 : 0; const br = 0.008 * Math.sin(f * 0.3); o.sq = br;
  if (id === 1) { // the ground jumps under him like under a giant; then the longest stare in the west
    tough(o); const h = 0.075 * Math.max(0, Math.sin(clamp01(f / 6) * Math.PI)); o.hop = h; o.sq += ring(f, 6, -0.05, 3, 0.8) * (f >= 6 ? 1 : 0); o.hatY = 0.07 * Math.max(0, Math.sin(clamp01((f - 1) / 8) * Math.PI)); o.hatR = ring(f, 2, 0.07, 4, 0.8);
    const w = Math.exp(-f / 3.5); o.lidL = 0.46 - 0.42 * w; o.lidR = 0.46 - 0.42 * w; o.brow = -9 + 17 * w; o.eyeK = 0.1 + 0.4 * w; o.look = [T(f, [[0, 0.55], [27, 0.62]]), 0.55]; o.turn = 0.16; o.tilt = 0.03 + swing(f, 0, 0.05, 4, 0.7);
    o.lidR += 0.16 * win(f, BEAT.twitch, BEAT.twitch + 5, 1.5, 1.5); o.bL = -3 * win(f, BEAT.twitch, BEAT.twitch + 5, 1.5, 1.5); o.lean = 0.02 * smooth((f - 12) / 10); return o;
  }
  if (id === 3) { // it comes ... it touches the sleeve ... nothing ... THE END OF THE WORLD
    const X0 = BEAT.scream, a = f - X0, k = clamp01((a + 1) / 3); tough(o, 1 - k);
    if (f < X0) { o.look = [T(f, [[42, 0.6], [47, 0.95], [50, 0.95], [54, 0.0]]), T(f, [[42, 0.4], [49, 0.75], [54, 0.05]])]; o.turn = T(f, [[42, 0.12], [48, 0.34], [51, 0.34], [55, 0]]); lids(o, T(f, [[42, 0.46], [50, 0.42], [53, 0.12], [57, 0.0]])); o.brow = T(f, [[42, -9], [50, -8], [54, 0], [57, 2]]); o.aL = [0.012 * win(f, 47, 53, 1.5, 3), 0]; o.sq += ring(f, BEAT.touch, -0.012, 2, 1); o.eyeK = T(f, [[50, 0.1], [57, 0.3]]); if (f > 52) { o.mouth = "purse"; o.mk = 0.3; } if (f >= 55) o.sq = -0.05 * smooth((f - 54) / 2); return o; }
    lids(o, 0); o.eyeK = 0.3 + 0.95 * k + ring(f, X0 + 2, 0.14, 4, 1.2); o.pupil = 1 - 0.5 * k; o.brow = 20 * k; o.worry = 8 * k; o.mouth = "o"; o.mk = 0.75 + 0.4 * k + 0.08 * Math.sin(f * 2.1); o.pitch = -0.2 * k; o.sq = 0.09 * k + ring(f, X0 + 1, 0.05, 4, 0.9); o.neck = 0.035 * k; o.tilt = 0.05 * Math.sin(f * 1.9) * k; o.hatY = 0.2 * Math.max(0, Math.sin(clamp01((f - BEAT.hat) / 9) * Math.PI)) + 0.02 * k; o.hatR = 0.5 * Math.sin(clamp01((f - BEAT.hat) / 9) * Math.PI); o.aR = o.aL = [0.05 * k, 0.05 * k]; o.hop = 0.05 * Math.abs(Math.sin(a * 0.6)) * k; o.look = [0, 0]; o.blush = 1; return o;
  }
  if (id === 4) { // round and round, from leg to leg
    const u = f - 69, w = u * 0.42; o.spin = 2 * Math.PI * smooth((f - 72) / 9) + 2 * Math.PI * smooth((f - 81) / 8); o.lean = 0.26 * Math.sin(w * 1.25 + 0.4); o.bend = -0.12 * Math.sin(w * 1.25 + 0.9); o.eyeK = 1.1; o.pupil = 0.5; o.brow = 18; o.worry = 9; o.mouth = "o"; o.mk = 1; o.aR = [0.05, 0.05 + 0.02 * Math.sin(u)]; o.aL = [0.05, 0.05 - 0.02 * Math.sin(u)]; const s = Math.sin(u * 0.9); o.lR = [-0.07 - 0.05 * Math.max(0, s), 0.1 * Math.max(0, s)]; o.lL = [0.07 + 0.05 * Math.max(0, -s), 0.1 * Math.max(0, -s)]; o.hop = 0.05 * Math.abs(Math.sin(u * 0.45)); o.hatY = 0.05 + 0.05 * Math.abs(Math.sin(u * 0.5)); o.hatR = 0.2 * Math.sin(u * 0.7); o.tilt = 0.14 * Math.sin(w * 1.25 - 0.6); return o;
  }
  if (id === 5) { // farewell, cruel world: back against the wall like a felled tree, one last look, gone
    const L = BEAT.wall, k = clamp01((f - 90) / (L - 90)), g = f - L; o.lean = f < L ? -0.12 * Math.sin(k * 6) - 0.1 * k : -0.16 + ring(f, L, 0.08, 4, 0.8) - 0.06 * smooth((f - BEAT.slump) / 5); o.spin = 2 * Math.PI * smooth((f - 89) / 9); o.sq = f < L ? 0.02 : ring(f, L, -0.08, 4, 0.8) - 0.05 * smooth((f - BEAT.slump) / 6); o.brow = 12; o.worry = 14; o.eyeK = T(f, [[90, 1.0], [L, 0.9], [BEAT.slump, 0.35]]); o.pupil = 0.7; o.wet = smooth((f - L) / 4);
    o.mouth = f < L + 2 ? "o" : "wobble"; o.mk = 1; o.look = [T(f, [[L, 0], [L + 3, 0.5], [BEAT.slump, 0.4], [112, -0.2]]), T(f, [[L, 0], [L + 3, -0.7], [115, -0.9]])]; lids(o, T(f, [[BEAT.slump, 0.05], [111, 0.75], [115, 1]])); o.tilt = -0.14 * smooth((f - L) / 5) + 0.02 * Math.sin(f); o.aR = [0.045 * (g < 0 ? 1 : 0.5), 0.045 * (g < 0 ? 1 : 0.2)]; o.aL = [0.045, g < 0 ? 0.045 : 0.05 * Math.exp(-Math.max(0, f - BEAT.slump) / 2)]; o.hatY = g < 0 ? 0.05 : 0.06 * Math.max(0, Math.sin(clamp01(g / 6) * Math.PI)); o.hatR = -0.1 + ring(f, L, 0.16, 4, 0.8); o.hatX = 0; const s = Math.sin((f - 90) * 0.9); if (g < 0) { o.lR = [-0.05, 0.07 * Math.max(0, s)]; o.lL = [0.05, 0.07 * Math.max(0, -s)]; } o.pitch = -0.1 * smooth(g / 4); return o;
  }
  if (id === 6) { o.wet = 1; o.worry = 13; o.brow = 8; o.eyeK = 0.55; o.pupil = 1; o.mouth = f < BEAT.cabStop ? "wobble" : "o"; o.mk = f < BEAT.cabStop ? 1 : 0.4; o.sq = 0.012 * Math.sin(f * 1.7) + ring(f, BEAT.cabStop, 0.05, 3, 0.8); o.hop = 0.05 * Math.max(0, Math.sin(clamp01((f - BEAT.cabStop) / 6) * Math.PI)); o.hatY = 0.05 * Math.max(0, Math.sin(clamp01((f - BEAT.cabStop - 1) / 8) * Math.PI)); o.turn = T(f, [[115, -0.05], [120, 0.1], [126, 0.4], [143, 0.42]]); o.look = [T(f, [[115, 0], [121, 0.8], [143, 0.85]]), -0.1]; o.tilt = -0.05 + 0.012 * Math.sin(f * 1.7); if (f > 136) { o.mouth = "wobble"; o.mk = 1; } return o; }
  if (id === 7) { const z = f >= BEAT.zoom3 && f < BEAT.crumb; o.wet = 0.8; o.worry = 12; o.brow = z ? 15 : 8; o.eyeK = T(f, [[143, 0.4], [BEAT.zoom3, 0.5], [BEAT.zoom3 + 3, 1.0], [BEAT.crumb, 0.9], [BEAT.crumb + 4, 0.3]]); o.pupil = z ? 0.65 : 0.95; o.look = [T(f, [[143, 0.35], [175, 0.3]]), 0.8]; o.pitch = 0.22; o.turn = 0.14; o.mouth = f < BEAT.crumb ? (z ? "o" : "wobble") : "half"; o.mk = z ? 0.8 : 1; for (const s of [BEAT.zoom1, BEAT.zoom2, BEAT.zoom3]) o.sq += ring(f, s, 0.022, 3, 0.9); o.sq += ring(f, BEAT.crumb, -0.05, 4, 0.8); if (f > 170) { o.look = [0, 0.05]; o.pitch = 0; } o.tilt = 0.03 * Math.sin(f * 0.4); return o; }
  if (id === 9) { const k = smooth((f - BEAT.why + 1) / 5); o.wet = 0.9; o.worry = 12; o.brow = 6 + 8 * k; o.eyeK = 0.35 + 0.35 * k; o.look = [T(f, [[207, 0.9], [221, 0.9], [BEAT.why, 0.35], [259, 0.35]]), T(f, [[207, 0.75], [BEAT.why, 0.8]])]; o.turn = T(f, [[207, 0.32], [221, 0.32], [BEAT.why, 0.14]]); o.pitch = 0.18; o.mouth = k < 0.5 ? (f < 214 ? "frown" : "wobble") : "o"; o.mk = k < 0.5 ? 1 : 0.55; o.tilt = 0.06 - 0.06 * k; o.sq = 0.012 * Math.sin(f * 0.5) + ring(f, BEAT.why, 0.04, 4, 0.8); return o; }
  if (id === 22) { // the last duel ... and he has WON
    const w = win(f, 729, 744, 3, 4), n = smooth((f - BEAT.wind2) / 3) * (1 - smooth((f - BEAT.lies) / 2)), v = smooth((f - BEAT.lies - 1) / 4); tough(o, 1 - v); o.turn = 0.42 * (1 - w) * (1 - v); o.look = [0.92 * (1 - w) * (1 - v), T(f, [[721, 0.35], [BEAT.wind2, 0.35], [BEAT.lies, 0.6], [770, 0]]) * (1 - w)]; o.bR = 13 * w; lids(o, (0.46 - 0.3 * w - 0.4 * n) * (1 - v)); o.eyeK = 0.1 + 0.55 * n * (1 - v); o.pupil = 1 - 0.3 * n; if (n > 0.4 && v < 0.2) { o.mouth = "wobble"; o.mk = 1; o.brow = 6; o.worry = 6; }
    if (v > 0.2) { o.mouth = "grin"; o.mk = 1; o.brow = 7; o.happy = f > 772 ? 1 : 0; o.pitch = -0.16 * v; o.sq += 0.025 * v; o.blush = 1.2; o.aR = o.aL = [0.025 * v, 0.012 * v]; o.hatR = -0.04 * v; } o.tilt = 0.03 * (1 - v); return o;
  }
  if (id === 23) { const c = smooth((f - BEAT.creep) / 2); o.mouth = f < BEAT.creep ? "grin" : "flat"; o.mk = 1; o.brow = 7; o.happy = f < BEAT.creep - 1 ? 1 : 0; o.pitch = -0.14 * (1 - c); o.sq += 0.05 * (1 - c); o.eyeK = 0.2; o.look = [0.9 * c, 0]; o.turn = 0.2 * c; o.spin = Math.PI * Math.pow(clamp01((f - BEAT.turn) / 5), 1.3); o.lidL = 0; o.bL = 10 * c; o.aR = o.aL = [0.02 * (1 - c), 0.01]; return o; }
  // 24: he sees them
  const k = clamp01((f - BEAT.shock) / 3); o.spin = -Math.PI * 0.5 * (1 - smooth((f - 790) / 4)); o.eyeK = 0.3 + 0.95 * k; o.pupil = 1 - 0.55 * k; o.brow = 20 * k; o.worry = 8 * k; o.mouth = k > 0.3 ? "o" : "flat"; o.mk = 0.4 + 0.4 * k; o.hatY = 0.22 * Math.max(0, Math.sin(clamp01((f - BEAT.shock) / 8) * Math.PI)); o.sq = 0.06 * k + 0.012 * Math.sin(f * 2.2); o.aR = o.aL = [0.03 * k, 0.03 * k]; if (f > BEAT.lean + 2) { o.pitch = -0.12; o.sq = -0.06 + ring(f, BEAT.lean + 3, -0.05, 4, 0.9); o.neck = -0.01; o.tilt = 0.04 * Math.sin(f * 2); } return o;
};
/** the doctor: nothing in the world can move his face */
const docAct = (f: number): Pose => {
  const p = placeOf("doc", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; lids(o, 0.42); o.mouth = "flat"; o.mk = 0.9; o.brow = -2; o.blush = 0; o.eyeK = 0; o.pupil = 1;
  if (id === 6) { o.look = [T(f, [[115, 0], [134, 0], [138, -0.85], [143, -0.85]]), 0]; o.turn = T(f, [[115, 0], [134, 0], [139, -0.34], [143, -0.34]]); o.lean = 0.6 * rollCab(f).tip; return o; }
  if (id === 7) { o.look = [-0.3, 0.7]; o.turn = -0.14; o.pitch = 0.2 + 0.35 * win(f, BEAT.nod, BEAT.nod + 6, 3, 3); if (f > BEAT.nod + 5) { o.look = [0, 0]; } o.bR = f < BEAT.zoom3 ? 0 : 8 * win(f, BEAT.zoom3, BEAT.crumb, 3, 2); return o; }
  const k = smooth((f - BEAT.why) / 5); o.look = [T(f, [[207, -0.85], [222, -0.85], [227, -0.3]]), 0.1 + 0.6 * k]; o.turn = T(f, [[207, -0.3], [222, -0.3], [228, -0.12]]); o.pitch = 0.18 * k; o.lidL = o.lidR = 0.42 - 0.16 * k; return o;
};
/** the two scientists: grave, and then a dreadful suspicion */
const sciAct = (w: "s1" | "s2", f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, sd = w === "s1" ? 1 : -1; o.mouth = "flat"; o.mk = 1; o.brow = -4; o.blush = 0.35; lids(o, 0.2); o.sq = 0.007 * Math.sin(f * 0.22 + (sd > 0 ? 0 : 1.4));
  if (id === 15) { const u = win(f, BEAT.board, WANTED[2] + 14, 4, 4); o.look = [T(f, [[419, 0], [BEAT.board, 0], [WANTED[0] + 3, sd > 0 ? 0.2 : -0.85], [WANTED[1] + 3, sd > 0 ? 0.5 : -0.5], [WANTED[2] + 3, sd > 0 ? 0.85 : -0.2], [466, 0]]) * (u > 0 ? 1 : 1), -0.75 * u]; o.pitch = -0.16 * u; o.turn = 0.2 * o.look[0]; o.brow = 4 * u - 3; if (f > 463) { o.look = [0, 0]; o.brow = -6; } o.tilt = 0.02 * sd; return o; }
  if (id === 16) { const j = clamp01((f - BEAT.jelly + 1) / 2) * Math.exp(-Math.max(0, f - BEAT.jelly - 6) / 6); o.look = [0, f < BEAT.jelly - 5 ? 0 : 0.8]; o.pitch = f < BEAT.jelly - 5 ? 0 : 0.14; lids(o, 0.3 * (1 - j)); o.eyeK = 0.4 * j; o.brow = -7 + 15 * j; o.sq += ring(f, BEAT.jelly, 0.035, 4, 0.8); return o; }
  if (id === 17) { const g = f > BEAT.thinFlop + 3; o.look = [T(f, [[507, 0], [BEAT.thinFold, 0], [BEAT.thinFlop, 0.35], [564, 0.35]]), T(f, [[507, -0.6], [BEAT.thinTouch, 0.5], [564, 0.8]])]; o.pitch = 0.1; o.brow = f < BEAT.thinFold ? 5 : -6; o.eyeK = f < BEAT.thinFold ? 0.25 : 0; o.tilt = -0.1 * smooth((f - BEAT.thinFold) / 12) * 1; o.mouth = g ? (sd > 0 ? "crook" : "frown") : "flat"; if (g) o.look = [0.85 * sd, 0.1]; if (g) o.tilt = 0.02; return o; }
  if (id === 18) { const b = BEAT.bump1, c = BEAT.bump2; o.look = [0, T(f, [[564, -0.6], [b - 2, 0.4], [588, 0.1], [595, -0.1], [c, 0.7], [624, 0.7]])]; o.pitch = 0.1; for (const [e, a] of [[b, 0.04], [c, 0.075]]) { o.hop += a * Math.max(0, Math.sin(clamp01((f - e) / 6) * Math.PI)); o.sq += ring(f, e + 6, -0.03, 3, 0.9) * (f > e + 6 ? 1 : 0); } for (const [e, a] of [[b, 0.05], [c, 0.1]]) { o.tilt += sd * swing(f, e + 2, a, 5, 0.85); o.lean += sd * swing(f, e + 3, a * 0.35, 6, 0.8); } { const k = Math.max(lidEnv(f, b + 5, 1, 1, 1), lidEnv(f, c + 4, 1, 1, 1), lidEnv(f, c + 8, 1, 1, 1)); if (f > b) { o.sq += 0; o.cheek = 0.4 * k; } } o.eyeK = 0.5 * win(f, b - 1, b + 6, 1, 4) + 0.7 * win(f, c - 1, c + 8, 1, 4); o.brow = -4 + 14 * win(f, c - 1, c + 8, 1, 4) + 9 * win(f, b - 1, b + 6, 1, 4); lids(o, 0.2 * (1 - win(f, b - 1, c + 8, 1, 3))); if (f > 614) { o.look = [0.0, 0]; o.mouth = "frown"; } return o; }
  if (id === 19) { const k = whip(f, BEAT.lookOver + (sd > 0 ? 0 : 2), 5, 0.06, 0.06) - whip(f, BEAT.lookBack, 5, 0.04, 0.05); o.turn = 0.5 * sd * k; o.look = [0.9 * sd * k, 0]; o.brow = -4 + 12 * k; o.eyeK = 0.35 * k + 0.4 * smooth((f - BEAT.lookBack - 2) / 3); lids(o, 0.2 * (1 - Math.min(1, Math.max(0, k)))); o.tilt = 0.03 * sd * k; return o; }
  if (id === 20) { const s = clamp01((f - BEAT.slice) / 3); o.look = [T(f, [[655, 0], [BEAT.jLand, -0.4], [BEAT.open, -0.4], [BEAT.sliced, 0.4]]), T(f, [[655, -0.7], [BEAT.jLand, 0.5], [705, 0.7]])]; o.pitch = 0.1; o.eyeK = 0.25 + 0.55 * s; o.brow = 4 + 12 * s; lids(o, 0.1 * (1 - s)); o.mouth = s > 0.3 ? "o" : "flat"; o.mk = 0.55; o.hop = 0.04 * Math.max(0, Math.sin(clamp01((f - BEAT.jLand) / 6) * Math.PI)); return o; }
  const d = smooth((f - BEAT.down) / 4), a = clamp01((f - BEAT.step + 1) / 2); o.look = [0.35 * sd * d, 0.95 * d]; o.pitch = 0.42 * d - 0.2 * a; o.turn = 0.16 * sd * d; o.brow = 6 + 10 * a; o.worry = 9 * a; o.eyeK = 0.5 + 0.35 * a; o.pupil = 1 - 0.25 * a; lids(o, 0); o.mouth = a > 0.3 ? "wobble" : "o"; o.mk = a > 0.3 ? 1 : 0.4; o.lean = -0.05 * sd * a; return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [123, 214, 236], doc: [122, 141, 160, 212, 234], s1: [424, 468, 492, 520, 560, 583, 598, 610, 615, 632], s2: [428, 460, 497, 526, 571, 584, 611, 617, 630, 667] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "doc" ? docAct(f) : sciAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.198, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.815, 0.054];
export const BUB_WIN: [number, number] = [718, 783], TELL_WIN: [number, number] = [747, 783];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 721, WF.happened + 4, BEAT.labelsOff - 4, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 3, BEAT.labelsOff - 4, 4), bob: f > 754 && f < 779 ? Math.abs(Math.sin(((f - 754) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const PC_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  hat: "#e8203a", hatDk: "#98104a", poncho: "#0f8fa0", ponchoDk: "#0a5a7e", square: "#ffd23c", plum: "#7a2aa8", plumDk: "#42146e", yellow: "#ffcf2a", yellowDk: "#d8861a",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
const X = (x: number, z = 0): V3 => [x, 0, z], LB = (x: number, z: number, y = 0): V3 => at(LAB, x, y, z), CT = (x: number, y: number, z: number): V3 => at(CITY, x, y, z);
const PF: V3 = [PX, DECK.y, 1.15];
export const CAMS: Record<number, CK[]> = {
  1: [FR(0, X(0), 1.24, 0.5, 40, 0, { cy: 0.8 }), FR(27, X(0), 1.2, 0.5, 40, 0, { cy: 0.8, ease: "push" })],
  2: [FR(27, PF, 2.3, 0.5, 40, 180, { hy: 0.14, cy: 0.22 }), FR(BEAT.snap, PF, 2.24, 0.5, 40, 180, { hy: 0.14, cy: 0.22, ease: "lin" }), FR(36, PF, 1.56, 0.45, 40, 180, { hy: 0.14, cy: 0.2, ease: "hit" }), FR(42, PF, 1.5, 0.45, 40, 180, { hy: 0.14, cy: 0.17, ease: "lin" })],
  3: [FR(42, X(0), 1.26, 0.475, 40, 0, { cy: 0.8 }), FR(56, X(0), 1.24, 0.475, 40, 0, { cy: 0.8, ease: "lin" }), FR(60, X(-0.17), 1.18, 0.475, 40, 0, { cy: 0.8, ease: "hit" }), FR(69, X(-0.17), 1.14, 0.475, 40, 0, { cy: 0.8, ease: "lin" })],
  5: [FR(90, [-2.85, 0, PZ], 1.68, 0.565, 40, 90, { cy: 1.05 }), FR(115, [-2.85, 0, PZ], 1.6, 0.565, 40, 90, { cy: 1.05, ease: "push" })],
  6: [FR(115, [MX, 0, MZ], 1.84, 0.3, 40, 90, { cy: 1.2 }), FR(143, [MX, 0, MZ], 1.8, 0.3, 40, 90, { cy: 1.2, ease: "push" })],
  7: [FR(143, [MX, 0, MZ + 0.01], 1.62, 0.32, 40, 90, { cy: 1.25 }), FR(175, [MX, 0, MZ + 0.01], 1.57, 0.32, 40, 90, { cy: 1.25, ease: "push" })],
  8: [FR(175, [0, DECK.y, 1.15], 3.3, 0.66, 44, 0, { hy: 0.14, cy: 1.35 }), FR(207, [0, DECK.y, 1.15], 2.7, 0.66, 44, 0, { hy: 0.14, cy: 1.25, ease: "push" })],
  9: [FR(207, [MX, 0, MZ + 0.01], 1.62, 0.32, 40, 90, { cy: 1.25 }), FR(259, [MX, 0, MZ + 0.01], 1.57, 0.32, 40, 90, { cy: 1.25, ease: "push" })],
  10: [FR(259, CT(0, 0, 3.4), 4.3, 0.33, 44, 0, { hy: 3.0, cy: 1.5 }), FR(282, CT(0, 0, 3.4), 3.9, 0.33, 44, 0, { hy: 3.0, cy: 1.5, ease: "push" })],
  11: [FR(282, CT(0, 0, 0.18), 0.95, 0.6, 40, 0, { hy: 0.2, cy: 0.5 }), FR(287, CT(0, 0, 0.18), 1.0, 0.6, 40, 0, { hy: 0.2, cy: 0.5, ease: "lin" }), FR(304, CT(0, 0, 0.18), 3.3, 0.7, 40, 0, { hy: 0.2, cy: 2.6 }), FR(328, CT(0, 0, 0.18), 3.7, 0.7, 40, 0, { hy: 0.2, cy: 2.9, ease: "push" })],
  12: [FR(328, at(LAYERS, 0, 0, 0), 2.4, 0.3, 36, 0, { hy: 1.76, cy: 2.3 }), FR(375, at(LAYERS, 0, 0, 0), 2.2, 0.3, 36, 0, { hy: 1.76, cy: 2.3, ease: "push" })],
  13: [FR(375, CT(0.6, 0, -3.5), 7.9, 0.45, 40, 24, { hy: 2.8, cy: 16 }), FR(400, CT(0.6, 0, -3.5), 7.4, 0.45, 40, 24, { hy: 2.8, cy: 15, ease: "push" })],
  14: [FR(400, CT(0, 0, 0.18), 1.5, 0.62, 48, 0, { hy: 0.2, cy: 0.45 }), FR(419, CT(0, 0, 0.18), 1.72, 0.62, 48, 0, { hy: 0.2, cy: 0.5, ease: "push" })],
  15: [FR(419, LB(0, SCI_Z), 1.52, 0.49, 40, 0, { cy: 1.3 }), FR(471, LB(0, SCI_Z), 1.44, 0.49, 40, 0, { cy: 1.3, ease: "push" })],
  16: [FR(471, LB(0, SCI_Z, UP), 1.6, 0.27, 40, 0, { cy: 1.5 }), FR(507, LB(0, SCI_Z, UP), 1.57, 0.27, 40, 0, { cy: 1.5, ease: "push" })],
  17: [FR(507, LB(-0.04, SCI_Z, UP), 1.7, 0.245, 48, 5, { cy: 1.21 }), FR(564, LB(-0.04, SCI_Z, UP), 1.66, 0.245, 48, 5, { cy: 1.21, ease: "push" })],
  18: [FR(564, LB(0.05, SCI_Z, UP), 1.76, 0.262, 46, -8, { cy: 1.6 }), FR(624, LB(0.05, SCI_Z, UP), 1.72, 0.268, 46, -8, { cy: 1.6, ease: "push" })],
  19: [FR(624, LB(0, SCI_Z, UP), 1.32, 0.45, 40, 0, { cy: 1.35 }), FR(655, LB(0, SCI_Z, UP), 1.24, 0.45, 40, 0, { cy: 1.35, ease: "push" })],
  20: [FR(655, LB(0, SCI_Z, UP), 1.64, 0.256, 42, 0, { cy: 1.35 }), FR(705, LB(0, SCI_Z, UP), 1.6, 0.25, 42, 0, { cy: 1.35, ease: "push" })],
  21: [FR(705, LB(0, SCI_Z), 1.5, 0.49, 40, 0, { cy: 1.45 }), FR(BEAT.step, LB(0, SCI_Z), 1.51, 0.49, 40, 0, { cy: 1.45, ease: "lin" }), FR(721, LB(0, SCI_Z), 1.74, 0.49, 40, 0, { cy: 1.45 })],
  22: [FR(721, [0, 0, 0.9], 1.66, 0.51, 44, -90, { cy: 1.85 }), FR(779, [0, 0, 0.9], 1.62, 0.51, 44, -90, { cy: 1.85, ease: "push" })],
  23: [FR(779, X(0), 1.2, 0.5, 40, 0, { cy: 1.0 }), FR(791, X(0), 1.16, 0.5, 40, 0, { cy: 1.0, ease: "push" })],
  24: [FR(791, X(0), 1.2, 0.5, 44, 180, { cy: 1.15 }), FR(BEAT.pull, X(0), 1.16, 0.5, 44, 180, { cy: 1.15, ease: "lin" }), FR(BEAT.full, X(0, 0), 2.5, 0.33, 44, 180, { cy: 2.1 }), FR(TOTAL, X(0, 0), 2.4, 0.33, 44, 180, { cy: 2.1, ease: "push" })],
};
/** shot 4: the lens runs along the houses with him; he stays left of the middle */
const reelCam = (f: number): Cam => { let z = -0.1; for (let i = -4; i <= 4; i++) z += reel(f + i)[2] / 9; const k = FR(f, [-2.0, 0, z], 1.62, 0.3, 40, 78, { cy: 1.55 }); return { pos: k.pos, look: k.look, fov: k.fov, roll: 0.025 * Math.sin((f - 69) * 0.42) }; };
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
/** the roll of the picture (rad) */
export const rollAt = (f: number): number => (shotAt(f).id === 4 ? 0.025 * Math.sin((f - 69) * 0.42) : 0);
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...(id === 4 ? reelCam(f) : camKey(CAMS[id], f)), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  if (id === 2 || id === 8) return { cInf: 0.0002, focus: [0, 0.8, 1.15] }; const s = SHOTS[id - 1]; if (s.place === "city" || s.place === "layers") return { cInf: 0, focus: at(s.place === "city" ? CITY : LAYERS, 0, 1, 0) };
  if (s.place === "lab") return { cInf: 0.00015, focus: at(LAB, 0, 1.4, id >= 16 && id <= 18 ? -0.6 : SCI_Z) }; if (id === 24) return { cInf: 0.0001, focus: [0, 1, 0] }; const w = inShot(id)[0], p = w ? placeOf(w, f) : undefined; return { cInf: 0.0003, focus: p ? at(p, 0, 1.28, 0) : [0, 1, 0] };
};
