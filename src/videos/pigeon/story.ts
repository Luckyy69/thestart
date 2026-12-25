// "Pigeon" (HAVE YOU EVER SEEN A BABY PIGEON? Young pigeons stay in the nest for about four weeks and come out almost full-grown). Bean Stories short, timed to pi_words.ts.
// TOTAL 788 frames (26.27 s); the mix is exactly MIX_SAMPLES = 1260800 samples at 48 kHz.
//
// THE PICTURE IDEA: A DETECTIVE COMEDY OVER THE ROOFTOPS. BEAN, deadly serious: THE CASE OF THE MISSING BABY PIGEON. Beside him his silent PARTNER, a full-size pigeon in the same small hat. The partner IS the baby.
//   THREE HONEST CLUES, always there, never mentioned: (1) a plain grey neck while every grown-up pigeon has a shimmering green and purple collar, (2) a pinkish-grey patch over the beak instead of a white one, (3) a little flat yellow tuft under the brim.
//   LAST LAUGH: the enormous elegant mother lands, tidies the tuft (it springs up again) and looks at BEAN, deeply disappointed; the hat falls back on the partner's head; colleagues again = frame 0.
// ONE TABLE: SHOTS / CUTS / viewsAt, pigsAt, songsAt, posterAt, sunAt, rowsAt, dayAt, doorAt, sagAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/pigeon/cues.mjs [out.json]`.
// PLACES (metres): SQUARE (0): BEAN stands at x -.3 in front of a long low wall, the PARTNER on the wall at + .3; broad steps full of pigeons behind it. ROOF (200). HOME (400): the hidden ledge, y = 0 is the ledge. DOOR (600): the grand door.
// SAFETY + gates: projects/pigeon-short/PIGEON_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./pi_words";
import { WF } from "./pi_words";

export const FPS = 30;
export const TOTAL = 788;
export const MIX_SAMPLES = 1260800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080]; it stands in the calm golden sky */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["EVER SEEN A", false]], 92], [[["BABY PIGEON?", true]], 108]];
export const HOOK_OUT = 66, HOOK_TOP = 0.116, HOOK_X = 0.5;
export const HOOK_PULSE = [WF.million];
export const CAP_OFF: [number, number] = [-1, -1];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 58, 0.8], [58, 125, 0.8], [125, 176, 0.8], [176, 211, 0.8], [211, 273, 0.8], [273, 303, 0.8], [303, 352, 0.8], [352, 404, 0.8], [404, 445, 0.8], [445, 495, 0.8], [495, 548, 0.8], [548, 603, 0.8], [603, 624, 0.8], [624, 679, 0.8], [679, TOTAL + 1, 0.8]];
/** the caption's middle per picture [from, to, x]: where it does not stand in the middle, there is somebody */
export const CAP_X: [number, number, number][] = [[0, 58, 0.74], [58, 125, 0.72], [144, 176, 0.73], [176, 211, 0.72], [239, 247, 0.525], [247, 273, 0.66], [404, 445, 0.3], [495, 548, 0.4], [548, 603, 0.72], [624, 679, 0.72], [679, 722, 0.68]];
/** THE LOOP grid: 788 frames = 64 beats = 16 bars of 4/4 at 146.2 BPM; beat k starts at frame k * 12.3125 = sample k * 19700 (exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  start: 0, turn1: -2, turn2: 11, million: WF.million, tiltAll: WF.pigeons, turn3: 46,
  ask: 58, posterDrop: 83, posterLand: 92, posterPulse: WF.baby, away: 113,
  spin: 125, peek: 134, peekEnd: 141, exactly: WF.exactly, partnerBlink: 158,
  weird: 176, sunGo: 178, sunGone: 193, rows: [190, 194, 198, 202] as number[], lamp: 203,
  missing: 211, up: 238, top: 255, freeze: 257, babies: 273, lookEach: 276, sink: 284, peekUp: 293,
  month: 303, monthPulse: WF.month, twice: 352, pack: 356, go: WF.twice, gone: 394, stay: 404, momOut: 424, full28: 436,
  door: 445, doorJerk: 453, doorUp: WF.finally, doorTop: 484, out: 495, step1: 503, full: WF.full, size: WF.size,
  square: 548, partnerLook: WF.have2, crowdKnows: 590, closeup: 603, slowBlink: 608, sideLook: 617,
  reveal: 624, wind: 630, hatOff: 651, grownup: WF.grownup, tuftPop: 656, clueBeak: 662, clueNeck: 668, headTurn: 657, headThere: 676,
  bubble: WF.spotted, shade: 696, momLand: 706, tell: WF.tell, tidy1: 727, tidy2: 735, spring: 742, labelsOff: 748,
  momGo: 768, last: 752, momLooks: 754, hatFall: 754, hatLand: 762, blink1: 767, toLens: 773, crowdBack: 774, endF: TOTAL,
} as const;

export type Look = "gold" | "dusk" | "night" | "deep" | "morn";
export type Place = "square" | "roof" | "home" | "door";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 58, "gold", "square"),      // THE HOOK: the whole square turns its heads as one
  S(2, 58, 125, "gold", "square"),    // the giant poster MISSING rolls down the house wall
  S(3, 125, 144, "gold", "square"),   // BEAN spins round: everybody looks away and whistles
  S(4, 144, 176, "gold", "square"),   // EXACTLY! ... the partner blinks
  S(5, 176, 211, "dusk", "roof"),     // NOW THE WEIRD PART: the sun slips behind the clock house, the windows light up row by row
  S(6, 211, 273, "night", "home"),    // not MISSING ... HIDING: up the house front, over the edge: two babies freeze
  S(7, 273, 303, "night", "home"),    // baby pigeons: close
  S(8, 303, 352, "morn", "home"),     // a MONTH: the calendar flips, they grow with every leaf
  S(9, 352, 404, "morn", "home"),     // TWICE: next door the songbirds pack their square suitcases and are gone
  S(10, 404, 445, "morn", "home"),    // they fill the whole nest; the mother stands outside
  S(11, 445, 495, "morn", "door"),    // the grand door
  S(12, 495, 548, "morn", "door"),    // FULL SIZE: the ledge sags
  S(13, 548, 603, "gold", "square"),  // so you probably HAVE seen one
  S(14, 603, 624, "gold", "square"),  // the partner, close, looks at you
  S(15, 624, 679, "gold", "square"),  // GROWN-UP: the hat flies off, the three clues, the very slow head turn
  S(16, 679, 722, "gold", "square"),  // SEEN ONE? the mother lands
  S(17, 722, 752, "gold", "square"),  // TELL ME: she tidies the tuft; it springs up again
  S(18, 752, TOTAL, "gold", "square"),// her look; the hat; colleagues again
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[5, "dusk", "deep", 184, 203]];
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
const T = k1;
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

/** turning from pose to pose: K = [frame, value]; every turn winds up a hair, whips over in d frames and settles */
export const seq = (f: number, v0: number, K: [number, number][], d = 5, ov = 0.12) => { let v = v0, prev = v0; for (const [a, b] of K) { if (f < a) break; v = prev + (b - prev) * whip(f, a, d, 0.06, ov); prev = b; } return v; };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const ROOF: V3 = [200, 0, 0], HOME: V3 = [400, 0, 0], DOOR: V3 = [600, 0, 0];
/** BEAN's place; the wall he stands in front of (top y, its middle z); the partner's and the mother's place on it */
export const BEAN0: V3 = [-0.285, 0, 0], WALL = { y: 0.84, z0: -0.66, z1: -0.2 }, PART: V3 = [0.325, WALL.y, -0.4], MOM: V3 = [1.25, WALL.y, -0.42];
/** the steps of the square: [top y, front z, back z, half width] */
export const STEPS: [number, number, number, number][] = [[0.66, -1.15, -2.2, 3.4], [0.95, -2.2, -3.3, 4.2], [1.17, -3.3, -4.4, 5.0], [1.34, -4.4, -8.2, 5.8]];
/** the poster on the rose house: middle, width, height, the wall's z */
export const POSTER = { x: -3.95, y: 3.78, w: 2.6, h: 2.46, z: -8.0 };
/** the pigeons of the square [x, row] */
export const CROWD: [number, number][] = [[-0.62, 0], [0.01, 0], [0.64, 0], [-0.87, 1], [-0.29, 1], [0.29, 1], [0.87, 1], [-1.1, 2], [-0.55, 2], [0, 2], [0.55, 2], [1.1, 2], [-1.26, 3], [-0.43, 3], [0.41, 3], [1.27, 3], [1.36, 0], [1.98, 0], [1.6, 1], [2.24, 1], [1.8, 2], [2.42, 2], [2.05, 3], [-1.36, 0], [-1.6, 1], [-1.8, 2], [-2.05, 3]];
const ROWZ = [-1.62, -2.72, -3.82, -4.95];
/** HOME: the pigeons' alcove (x0, x1, height), the songbirds' alcove, the middle of the nest, the floors under it */
export const NEST = { x0: 0.02, x1: 1.98, h: 2.3, zb: -1.05, cx: 1.0, z: -0.42 }, SONG = { x0: -2.0, x1: -0.42, h: 1.95, cx: -1.21 }, FLOOR = 1.98, CAL = { x: 1.0, y: 1.66, w: 1.2, h: 0.98, z: -1.0 };
export const DW = { x0: -0.58, x1: 0.98, h: 1.16 };
/** the wide window over the grand door: BEAN and the partner watch from there */
export const LOOK = { x0: -0.66, x1: 0.8, y: 1.64, h: 1.06 };

// ================================================================ THE SET'S CLOCKWORK ================================================================
/** the poster: 0 = rolled up out of sight .. 1 = hanging; its sway */
export const posterAt = (f: number): { k: number; sw: number; big: number } => { const id = shotAt(f).id; if (id === 1) return { k: 0, sw: 0, big: 0 }; if (id === 2) { const a = BEAT.posterDrop, b = BEAT.posterLand; return { k: f < a ? 0 : f < b ? Math.pow((f - a) / (b - a), 1.7) : 1 + Math.abs(ring(f, b, 0.03, 3, 0.9)), sw: ring(f, b, 0.02, 6, 0.6), big: Math.max(0, ring(f, BEAT.posterPulse, 1, 5, 0.7)) }; } return { k: 1, sw: 0, big: 0 }; };
/** the evening sun over the roofs: [bearing from - z (deg, + = right), elevation (deg)] */
export const sunAt = (f: number): [number, number] => (shotAt(f).id === 5 ? [k1(f, [[176, -8.6], [BEAT.sunGo, -8.4], [BEAT.sunGone, 0]]), k1(f, [[176, 13.6], [BEAT.sunGo, 13.4], [BEAT.sunGone, 5.0]])] : [-20, 8]);
/** the windows of the city light up row by row: row i 0..1 */
export const rowAt = (f: number, i: number): number => { if (shotAt(f).id !== 5) return 1; const g = f - BEAT.rows[Math.min(3, i)]; return g < 0 ? 0 : 1 + 0.35 * Math.exp(-g / 3); };
export const lampAt = (f: number): number => { const id = shotAt(f).id; if (id !== 5) return 0; const g = f - BEAT.lamp; return g < 0 ? 0 : 1 + 0.3 * Math.exp(-g / 3); };
/** THE CALENDAR: the day it shows (1 .. 28), how far the old leaf has flipped up (0..1), the header's pulse */
const DAYS: number[] = (() => { const o: number[] = []; let t = 309; for (let d = 2; d <= 14; d++) { o.push(Math.round(t)); t += d < 5 ? 4.2 : 2.9; } let u = 405; for (let d = 15; d <= 28; d++) { o.push(Math.round(u)); u += 2.4; } return o; })();
export const FLIPS = DAYS;
/** it drops in from above at the start of its picture and hangs on the wall over the tiny window */
export const calAt = (f: number): { on: boolean; y: number; r: number } => { const id = shotAt(f).id; if (id < 8 || id > 10) return { on: false, y: 0, r: 0 }; return { on: true, y: id === 8 ? dropY(f, 306, 0.9, 6, 0.04) : 0, r: id === 8 ? ring(f, 306, 0.05, 4, 0.8) : 0 }; };
export const dayAt = (f: number): { d: number; flip: number; big: number } => { let d = 1, last = -99; if (f >= 303 && f < 548) for (const [i, q] of DAYS.entries()) if (f >= q) { d = i + 2; last = q; } if (f < 303) return { d: 1, flip: 1, big: 0 }; return { d, flip: clamp01((f - last + 0.5) / 2.5), big: Math.max(0, ring(f, BEAT.monthPulse, 1, 6, 0.6)) }; };
/** how big the babies are (0 = tiny .. 1 = they fill the nest): a little jump with every leaf */
export const growAt = (f: number): number => { if (f < 303) return 0; let g = 0; for (const q of DAYS) if (f >= q) g += (1 / DAYS.length) * (1 + 0.6 * ring(f, q, 1, 2.4, 1.1) * 0.6 - 0.6 * 0.6 * Math.exp(-(f - q) / 2.4) * 0); return g; };
/** the grand door: 0 shut .. 1 up */
export const doorAt = (f: number): number => { if (f >= 495) return 1; const J = BEAT.doorJerk, U = BEAT.doorUp; if (f < J) return 0; if (f < U) return 0.05 * smooth((f - J) / 3) - 0.02 * Math.max(0, ring(f, J + 3, 1, 3, 1)); return 0.05 + 0.95 * Math.pow(smooth((f - U) / (BEAT.doorTop - U)), 0.9) + ring(f, BEAT.doorTop, 0.012, 3, 1); };
/** the ledge in front of it sags: [down (m), tipped (rad)] */
export const sagAt = (f: number): [number, number] => { if (shotAt(f).id !== 12) return [0, 0]; const s = (a: number, d: number) => (f < a ? 0 : d * (1 - Math.exp(-(f - a) / 2) * Math.cos((f - a) * 0.8))); return [s(BEAT.step1 + 3, 0.03) + s(BEAT.full, 0.07) + s(BEAT.size, 0.05), -(s(BEAT.step1 + 3, 0.008) + s(BEAT.full, 0.026) + s(BEAT.size, 0.02))]; };

// ================================================================ THE PIGEONS ================================================================
/** p = feet; S = size; yaw = head turn (-1..1, + = screen-right); look; lid; brow (px, < 0 cross, > 0 up); wh = whistling beak 0..1; tilt (rad); sq; hop (m); wR / wL = wings lifted 0..1; reach = the mother's wing over her child 0..1, pat = pressed down;
 *  tuft 0 flat .. 1 up; hat [x, y, turn] (m from its place) or null; fluff 0..1; v = which one of the crowd; clue = [neck, beak, tuft] a warm light on each; step [R, L]; dim */
export type PigK = "crowd" | "partner" | "baby" | "mom";
export type PigS = { key: string; k: PigK; p: V3; S: number; yaw: number; look: [number, number]; lid: number; brow: number; wh: number; tilt: number; sq: number; hop: number; lean: number; wR: number; wL: number; reach: number; pat: number; tuft: number; hat: [number, number, number] | null; fluff: number; v: number; clue: [number, number, number]; step: [number, number]; eyeK: number; dim: number };
const PG = (key: string, k: PigK, p: V3, o: Partial<PigS> = {}): PigS => ({ key, k, p, S: 1, yaw: 0, look: [0, 0], lid: 0.12, brow: 0, wh: 0, tilt: 0, sq: 0, hop: 0, lean: 0, wR: 0, wL: 0, reach: 0, pat: 0, tuft: 0, hat: null, fluff: 0, v: 0, clue: [0, 0, 0], step: [0, 0], eyeK: 0, dim: 0, ...o });
const toward = (x: number, tx: number) => Math.max(-0.95, Math.min(0.95, (tx - x) * 0.85));
/** the crowd of the square: every head turns on the same beat */
const crowdAct = (f: number, i: number): PigS => {
  const [x, r] = CROWD[i], id = shotAt(f).id, h = hash2(i, 5), o = PG("c" + i, "crowd", [x, STEPS[r][0], ROWZ[r]], { v: i % 6, S: [1, 1.04, 0.97, 1.02, 0.98, 1.03][i % 6] }); o.sq = 0.012 * Math.sin(f * 0.21 + i * 1.9); o.lid = 0.1 + 0.14 * h;
  const lookBy = (y: number): [number, number] => [0.75 * y, 0];
  if (id === 1 || id === 18) {
    const g = id === 18 ? f - TOTAL : f, M = BEAT.million, tm = toward(x, 1.2);
    o.yaw = seq(g, tm, [[BEAT.crowdBack - TOTAL, -0.92], [BEAT.turn1, 0], [BEAT.turn2, 0.92], [M - 1, 0], [BEAT.turn3, toward(x, -0.3)]]); o.look = lookBy(o.yaw);
    const e = win(g, M, BEAT.turn3, 2, 5); o.eyeK = 0.5 * e; o.brow = 5 * e; o.tilt = 0.16 * (g < BEAT.tiltAll - 1 ? 0 : whip(g, BEAT.tiltAll - 1, 6, 0.1, 0.15)) * (1 - smooth((g - BEAT.turn3 + 2) / 5)); const q = hopA(g, M, 0.05, 6, 2, 0.12); o.hop = q.y; o.sq += q.sq; return o; }
  if (id === 2) { const L = BEAT.posterLand, y0 = toward(x, -0.3), y1 = -0.8, y2 = h > 0.5 ? 0.85 : 0.6; o.yaw = seq(f, y0, [[BEAT.posterDrop + 3, y1], [BEAT.away, y2]]); const up = smooth((f - BEAT.posterDrop - 3) / 4); o.look = [0.75 * o.yaw, -0.5 * up - 0.3 * smooth((f - BEAT.away) / 3)]; const q = hopA(f, L, 0.06, 6, 1, 0.1); o.hop = q.y; o.sq += q.sq; o.eyeK = 0.45 * win(f, L - 1, BEAT.away, 2, 3); o.brow = 5 * o.eyeK * 2; o.wh = smooth((f - BEAT.away) / 4); return o; }
  if (id === 3 || id === 4) { const y = h > 0.5 ? 0.85 : 0.6; o.yaw = y * (i % 3 === 0 ? -1 : 1); o.look = [0.6 * o.yaw, -0.75]; o.wh = 1; o.lid = 0.05; o.brow = 7; o.tilt = 0.06 * Math.sin(f * 0.42 + (i % 2) * 3.1); if (id === 3 && (i === 5 || i === 8)) { const k = win(f, BEAT.peek + (i === 8 ? 2 : 0), BEAT.peekEnd, 2, 2); o.yaw *= 1 - 0.8 * k; o.look = [o.look[0] * (1 - k), -0.75 * (1 - k)]; } return o; }
  if (id === 13) { const k = (f - 548 + h * 40) / 13; o.yaw = seq(f, 0.5 * Math.sin(Math.floor(k) * 2.4 + i), [[BEAT.crowdKnows, toward(x, 0.3)]]); if (f < BEAT.crowdKnows) o.yaw = 0.45 * (smooth(((f + h * 30) % 26) / 4) * 2 - 1) * ((Math.floor((f + h * 30) / 26) + i) % 2 ? 1 : -1); o.look = [o.yaw * 0.7, 0]; o.tilt = 0.05 * Math.sin(f * 0.19 + i); return o; }
  if (id === 14) { o.yaw = toward(x, 0.3); o.look = [o.yaw * 0.7, 0]; return o; }
  if (id === 15) { o.yaw = toward(x, 0.3); o.look = [o.yaw * 0.7, 0]; const q = hopA(f, BEAT.grownup, 0.05, 6, 2, 0.12), e = smooth((f - BEAT.grownup) / 3); o.hop = q.y; o.sq += q.sq; o.eyeK = 0.55 * e; o.brow = 7 * e; return o; }
  { const L = BEAT.momLand, y0 = toward(x, 0.3); o.yaw = seq(f, y0, [[L - 7, toward(x, 1.2)]]); o.look = [o.yaw * 0.7, f < L ? -0.6 * smooth((f - L + 7) / 3) : 0]; const q = hopA(f, L, 0.09, 7, 1, 0.14); o.hop = q.y; o.sq += q.sq; o.eyeK = 0.5 * smooth((f - L + 6) / 3); o.brow = 6 * o.eyeK * 2; return o; }
};
/** THE PARTNER: calm, professional, heavy lids; now and then he looks at you */
const BLP = [4, 27, 66, 104, 182, 206, 216, 226, 559, 577, 634, 672, 690, 716, 750, 778];
const partnerAct = (f: number): PigS | null => {
  const id = shotAt(f).id; if (![1, 2, 3, 4, 5, 6, 11, 12, 13, 14, 15, 16, 17, 18].includes(id)) return null;
  const P: V3 = id === 5 ? at(ROOF, PART[0], WALL.y, PART[2]) : id === 6 ? at(HOME, 1.41, -2 * FLOOR + 0.02, -0.42) : id === 11 || id === 12 ? at(DOOR, LOOK.x1 - 0.36, LOOK.y, -0.4) : id === 4 || id === 13 ? [PART[0] + 0.12, PART[1], PART[2]] : [...PART]; const o = PG("partner", "partner", P, { hat: [0, 0, 0], lid: 0.36 }); o.sq = 0.01 * Math.sin((f * 2 * Math.PI) / 24.6);
  if (id === 1 || id === 18) { const g = id === 18 ? f - TOTAL : f, L = BEAT.hatLand - TOTAL, F0 = BEAT.hatFall - TOTAL;
    o.yaw = seq(g, 0.6, [[L - 3, 0], [BEAT.turn1 + 4, 0], [14, 0.55], [24, 0], [48, -0.5]], 7, 0.05); o.look = [0.8 * o.yaw, 0];
    if (id === 18) { const k = smooth((g - L) / 4); o.lid = 0.12 + 0.24 * k; o.tuft = g < L - 1 ? 1 : 1 - smooth((g - L + 1) / 1.5); if (g < F0) o.hat = null; else { const u = clamp01((g - F0) / (L - F0)); o.hat = u < 1 ? [0.2 * Math.sin((1 - u) * 4.2) * (1 - u), 1.35 * (1 - u * u), 0.55 * Math.sin((1 - u) * 5) * (1 - u)] : [0, Math.max(0, 0.05 * Math.sin((g - L) * 0.7) * Math.exp(-(g - L) / 3)), ring(g, L, 0.07, 4, 0.9)]; } o.sq += ring(g, L, -0.12, 3.5, 0.8); o.look = [0.8 * o.yaw, g < L ? -0.7 * smooth((g - F0) / 3) : 0]; if (g < F0) o.yaw = 0.6; }
    const q = hopA(g, BEAT.million, 0.02, 6, 2, 0.05); o.sq += q.sq; }
  if (id === 2) { o.yaw = seq(f, -0.5, [[62, 0], [BEAT.posterDrop + 6, -0.6], [106, 0]], 7, 0.05); o.look = [0.85 * o.yaw, -0.5 * win(f, BEAT.posterDrop + 6, 109, 4, 4)]; o.sq += ring(f, BEAT.posterLand, -0.05, 4, 0.8); }
  if (id === 3) { o.yaw = 0; o.look = [0, 0]; o.lid = 0.4; }
  if (id === 4) { const b = win(f, BEAT.partnerBlink - 4, BEAT.partnerBlink + 7, 4, 4); o.lid = 0.36 + 0.64 * b; o.look = [f < 151 ? -0.8 : 0, 0]; o.yaw = seq(f, -0.55, [[150, 0]], 6, 0.05); o.sq += ring(f, 146, -0.04, 4, 0.8); }
  if (id === 5) { o.yaw = seq(f, 0.35, [[195, 0]], 8, 0.04); o.look = [f < 197 ? 0.8 * o.yaw : 0, f < 197 ? -0.3 : 0]; }
  if (id === 6) { o.yaw = seq(f, -0.4, [[214, 0]], 7, 0.05); o.look = [o.yaw, -0.85 * smooth((f - BEAT.up + 3) / 4)]; }
  if (id === 11 || id === 12) { o.lid = 0.3; o.look = [-0.25, 0.85]; if (id === 12) { o.look = [T(f, [[495, -0.1], [532, -0.1], [536, 0], [548, 0]]), T(f, [[495, 0.85], [532, 0.85], [536, 0]])]; for (const b of [BEAT.full, BEAT.size]) { const q = hopA(f, b, 0.03, 6, 0.5, 0.07); o.hop += q.y; o.sq += q.sq; } } }
  if (id === 13) { o.yaw = seq(f, -0.7, [[BEAT.partnerLook, 0]], 9, 0.03); o.look = [0.85 * o.yaw, 0]; o.lid = 0.3; }
  if (id === 14) { const b = win(f, BEAT.slowBlink - 3, BEAT.slowBlink + 6, 4, 4); o.lid = 0.3 + 0.7 * b; const s = smooth((f - BEAT.sideLook) / 3); o.look = [-0.9 * s, 0]; o.yaw = -0.16 * s; }
  if (id === 15) { const H = BEAT.hatOff, w = smooth((f - BEAT.wind) / 8), g = f - H, a = smooth((f - H) / 3); o.tilt = 0.03 * w * Math.sin(f * 0.9) * (1 - a); o.lid = 0.34 - 0.2 * a; o.look = [0, -0.75 * win(f, H + 1, H + 11, 2, 3)]; if (g < 0) o.hat = [0.012 * w * Math.sin(f * 1.7), 0.05 * w * Math.abs(Math.sin(f * 0.8)), 0.14 * w * Math.sin(f * 0.8)]; else o.hat = g > 16 ? null : [0.055 * g + 0.004 * g * g, 0.05 + 0.115 * g - 0.0036 * g * g, 0.16 * g];
    o.tuft = f < BEAT.tuftPop ? 0.12 * a : Math.max(0, 1 + ring(f, BEAT.tuftPop, 0.55, 5, 0.85)); if (f >= BEAT.tuftPop && f < BEAT.tuftPop + 2) o.tuft *= 0.7; o.clue = [smooth((f - BEAT.clueNeck) / 4), smooth((f - BEAT.clueBeak) / 4), smooth((f - BEAT.tuftPop) / 4)]; o.sq += ring(f, H, 0.05, 4, 0.8); }
  if (id === 16 || id === 17) { const L = BEAT.momLand; o.hat = null; o.tuft = 1; o.lid = 0.22; o.yaw = seq(f, 0, [[BEAT.shade, 0.5]], 6, 0.05); o.look = [0.8 * o.yaw, -0.7 * win(f, BEAT.shade, L + 3, 3, 3)]; const q = hopA(f, L, 0.12, 8, 1, 0.16); o.hop = q.y; o.sq += q.sq; o.tuft += ring(f, L, 0.3, 5, 0.9);
    if (id === 17) { const p = momPat(f), s = f - BEAT.spring; o.tuft = s < 0 ? 1 - 0.97 * smooth((f - BEAT.tidy1 + 1) / 2) : 1 + ring(f, BEAT.spring, 0.7, 5, 0.85); o.sq -= 0.12 * p; o.lid = 0.22 + 0.4 * p; o.yaw = 0.35; o.look = [0.3, s < 0 ? 0 : -0.8 * win(f, BEAT.spring, 752, 3, 1)]; } }
  if (id === 18 && f < BEAT.hatFall) o.yaw = 0.35;
  for (const p of BLP) { const b = lidEnv(f, p, 1, 1.5, 1.5); o.lid = Math.max(o.lid, b); } return o;
};
/** how hard her wing presses on the tuft */
const momPat = (f: number) => win(f, BEAT.tidy1 - 2, BEAT.tidy1 + 5, 2, 3) + win(f, BEAT.tidy2 - 2, BEAT.tidy2 + 4, 2, 2);
/** THE MOTHER, enormous and elegant */
export const MOM_S = 1.6;
const momAct = (f: number): PigS | null => {
  const id = shotAt(f).id, L = BEAT.momLand;
  if (id === 10) { const k = whip(f, BEAT.momOut, 7, 0.02, 0.05); if (f < BEAT.momOut) return null; const o = PG("mom", "mom", at(HOME, 2.02 + 0.95 * (1 - k), 0, 0.32), { S: 1.16, lid: 0.4 }); o.hop = 0.05 * Math.abs(Math.sin(clamp01(k) * Math.PI * 2)); o.yaw = -0.8; o.look = [-0.8, 0]; const b = lidEnv(f, 439, 1, 1, 1); o.lid = Math.max(o.lid, b); o.sq = 0.01 * Math.sin(f * 0.25); return o; }
  if (id === 11 || id === 12) { const s = sagAt(f), o = PG("mom", "mom", at(DOOR, -0.94, 0, 0.34), { S: 1.16, lid: 0.34 }); o.p[1] -= s[0] * 0.6; o.lean = s[1]; if (id === 11) { o.yaw = 0.6; o.look = [0.8, 0]; o.sq = 0.012 * Math.sin(f * 0.26); const q = hopA(f, BEAT.doorJerk + 1, 0.03, 5, 1, 0.08); o.sq += q.sq; o.hop = q.y; return o; } o.yaw = seq(f, 0.7, [[BEAT.size + 8, 0]], 7, 0.05); o.look = [o.yaw, 0]; for (const b of [BEAT.step1 + 3, BEAT.full, BEAT.size]) { const q = hopA(f, b, 0.05, 6, 0.5, 0.1); o.hop += q.y; o.sq += q.sq; } o.eyeK = 0.35 * win(f, BEAT.full, 534, 2, 4); o.lid = 0.34 - 0.24 * win(f, BEAT.full, 534, 2, 4); return o; }
  if (id < 16 || (id === 16 && f < L - 8)) return null;
  const o = PG("mom", "mom", [...MOM], { S: MOM_S, lid: 0.34 }); if (f < L) { const u = clamp01((f - L + 8) / 8); o.hop = 3.0 * (1 - u * u); o.wR = o.wL = 1; o.sq = 0.06; o.yaw = -0.4; o.look = [-0.5, 0.5]; return o; }
  o.sq = ring(f, L, -0.2, 5, 0.65) + 0.01 * Math.sin(f * 0.24); o.wR = o.wL = 1 - smooth((f - L - 2) / 6); o.yaw = seq(f, -0.4, [[L + 9, -0.75], [BEAT.momLooks, -0.95]], 8, 0.04); o.look = [-0.85, 0.1];
  if (id === 17) { o.reach = smooth((f - 722) / 5) * (1 - smooth((f - BEAT.tidy2 - 4) / 5)); o.pat = momPat(f); o.look = [-0.8, 0.3]; o.lid = 0.42; if (f > BEAT.spring) { o.lid = 0.55; o.brow = 4; } }
  if (id === 18) { const k = smooth((f - BEAT.momLooks) / 5); o.lid = 0.42 + 0.06 * k; o.brow = -4 * k; o.look = [-0.95, 0.1]; o.sq += -0.05 * win(f, 756, 766, 4, 4); const b = win(f, 757, 764, 2.5, 2.5); o.lid = Math.max(o.lid, b); o.tilt = -0.05 * k; const G = BEAT.momGo; if (f >= G - 3) { const c = smooth((f - G + 3) / 3), u = clamp01((f - G) / 7); if (u >= 1) return null; o.wR = o.wL = c; o.sq = -0.14 * c * (1 - smooth((f - G) / 2)) + 0.08 * smooth((f - G) / 2); o.hop = 3.4 * u * u; } } return o;
};
/** the two babies */
const babyAct = (f: number, i: 0 | 1): PigS | null => {
  const id = shotAt(f).id, sd = i ? 1 : -1;
  if (id === 11 || id === 12) { if (i) return null; const s = sagAt(f); const o = PG("baby0", "baby", at(DOOR, 0.2, 0, -0.62), { S: 1.08, fluff: 0, tuft: 1, lid: 0.14 }); if (id === 11) { o.look = [0, 0]; o.lid = 1 - 0.86 * smooth((f - 482) / 6); o.sq = 0.012 * Math.sin(f * 0.3); return o; }
    const st = (a: number) => smooth((f - a) / 7), u = 0.55 * st(498) + 0.45 * st(508); o.p = at(DOOR, 0.2, 0, -0.62 + 0.98 * u); o.hop = 0.05 * (Math.sin(clamp01((f - 498) / 6) * Math.PI) + Math.sin(clamp01((f - 508) / 7) * Math.PI)); o.p[1] -= s[0] * 1.05; o.lean = s[1]; o.tilt = 0.06 * Math.sin((f - 498) * 0.45) * (1 - u); for (const b of [BEAT.full, BEAT.size]) { const q = hopA(f, b - 6, 0.07, 6, 3, 0.16); o.hop += q.y; o.sq += q.sq; } o.yaw = seq(f, 0, [[BEAT.size + 5, -0.65]], 7, 0.05); o.look = [0.85 * o.yaw, 0]; o.tuft = 1 + ring(f, BEAT.full, 0.4, 4, 0.9) + ring(f, BEAT.size, 0.4, 4, 0.9); for (const p of [500, 521, 541]) o.lid = Math.max(o.lid, lidEnv(f, p, 1, 1, 1)); return o; }
  if (id < 6 || id > 10) return null;
  const g = growAt(f), S0 = 0.74 + 0.5 * g, o = PG("baby" + i, "baby", at(HOME, NEST.cx + sd * (0.3 * S0 + 0.035), 0.2 - 0.02 * g, NEST.z + (i ? 0.03 : 0)), { S: S0 * (i ? 0.97 : 1), fluff: 1 - smooth((g - 0.2) / 0.7), tuft: 1, lid: 0, eyeK: 0.5 * (1 - g) }); o.sq = 0.012 * Math.sin(f * 0.28 + i * 2);
  if (id === 6) { const F = BEAT.freeze, k = smooth((f - F) / 2); o.hop = (1 - k) * 0.12 * Math.abs(Math.sin((f - 236) * 0.5 + i * 1.5)); o.wR = o.wL = (1 - k) * (0.5 + 0.5 * Math.sin(f * 0.9 + i)); o.yaw = (1 - k) * -sd * 0.6; o.eyeK = 0.5 + 0.45 * k; o.sq = k * ring(f, F, -0.1, 3, 0.9) + 0.02 * k * Math.sin(f * 2.2) * Math.exp(-(f - F) / 6); o.look = [-sd * 0.6 * (1 - k), 0]; o.brow = 8 * k; if (i) o.lid = lidEnv(f, 266, 1, 1, 1); return o; }
  if (id === 7) { const e = win(f, BEAT.lookEach, BEAT.sink + 1, 3, 3), d = smooth((f - BEAT.sink) / 5) * (1 - smooth((f - BEAT.peekUp) / 4)); o.yaw = -sd * 0.7 * e; o.look = [-sd * 0.85 * e, 0]; o.eyeK = 0.95; o.brow = 8; o.p[1] -= 0.17 * d; o.sq -= 0.1 * d; o.tuft = 1 + ring(f, BEAT.peekUp, 0.35, 4, 0.9); o.lid = Math.max(o.lid, lidEnv(f, i ? 281 : 298, 1, 1, 1)); return o; }
  if (id === 8) { o.look = [0, -0.7 * win(f, 305, 316, 2, 4)]; o.yaw = -sd * 0.25; o.tilt = sd * 0.03 * Math.sin(f * 0.3); o.eyeK = 0.5 * (1 - g); o.lid = Math.max(0.1 * g, lidEnv(f, 320 + i * 9, 1, 1, 1), lidEnv(f, 343 + i * 3, 1, 1, 1)); return o; }
  if (id === 9) { const w = win(f, 358, 390, 4, 5); o.yaw = -0.75 * w; o.look = [-0.85 * w, 0]; if (f > 390) { const e = smooth((f - 392) / 4); o.yaw = -sd * 0.6 * e; o.look = [-sd * 0.8 * e, 0]; } o.lid = Math.max(0.1, lidEnv(f, 399 + i, 1, 1, 1)); return o; }
  { const m = smooth((f - 430) / 4); o.yaw = -sd * 0.12 + 0.6 * m; o.look = [0.7 * m, 0]; o.lid = Math.max(0.3 * g, lidEnv(f, 420 + i * 4, 1, 1, 1)); o.tilt = -sd * 0.03 * g; return o; }
};
/** the pigeon on the ledge you pass on the way up */
const passAct = (f: number): PigS | null => { if (shotAt(f).id !== 6) return null; const o = PG("pass", "crowd", at(HOME, 0.62, -FLOOR, 0.0), { v: 3 }), k = smooth((f - 241) / 4); o.yaw = 0.75 * k; o.look = [0.6 * k, -0.7 * k]; o.wh = k; o.brow = 6 * k; o.tilt = 0.06 * Math.sin(f * 0.5) * k; return o; };
export const pigsAt = (f: number): PigS[] => { const pl = shotAt(f).place, o: PigS[] = [], add = (q: PigS | null) => { if (q) o.push(q); }; if (pl === "square") CROWD.forEach((_, i) => add(crowdAct(f, i))); add(passAct(f)); add(babyAct(f, 1)); add(babyAct(f, 0)); add(momAct(f)); add(partnerAct(f)); return o; };

// ================================================================ THE SONGBIRDS NEXT DOOR ================================================================
/** a tiny square bird (c = colour 0..3) or its square suitcase (c = 4..6) */
export type SongS = { key: string; c: number; p: V3; S: number; yaw: number; look: [number, number]; lid: number; hop: number; sq: number; tilt: number };
export const songsAt = (f: number): SongS[] => {
  const id = shotAt(f).id; if (id < 8 || id > 10) return []; if (id === 10) return []; const o: SongS[] = [], G = BEAT.go;
  for (let i = 0; i < 6; i++) { const cs = i >= 4, X = [-1.78, -1.44, -1.16, -0.95, -0.75, -0.54][i], g = f - (G + [0, 2, 4, 6, 8, 9][i]), n = 5, u = g < 0 ? 0 : g / n, x = X - 0.31 * (g < 0 ? 0 : Math.floor(u) + smooth(u - Math.floor(u))), z = cs ? -0.37 : -0.4, hp = g < 0 ? 0 : 0.11 * Math.abs(Math.sin((u % 1) * Math.PI)); if (x < -3.0) continue;
    const s: SongS = { key: "s" + i, c: i, p: at(HOME, x, 0, z), S: cs ? 1.45 : i < 2 ? 1.62 : 1.18, yaw: 0, look: [0, 0], lid: 0, hop: hp, sq: g < 0 ? 0.015 * Math.sin(f * 0.4 + i) : 0.05 * Math.cos(u * 2 * Math.PI), tilt: 0 };
    if (id === 8) { s.p = at(HOME, X + (cs ? 9 : 0), cs ? 0 : 0.1, cs ? 0.3 : -0.7); if (cs) continue; } else if (f < G) { const a = clamp01((f - BEAT.pack - i) / 5); if (cs) { s.hop = 0.5 * 4 * a * (1 - a) * 0.4; s.p[2] = HOME[2] - 0.62 + 0.25 * a; s.p[1] += 0.1 * (1 - a); } else { s.p[2] = HOME[2] - 0.7 + 0.3 * a; s.p[1] += 0.1 * (1 - a); s.hop = 0.35 * a * (1 - a); } s.yaw = -0.5 * a; }
    if (f >= G) { s.yaw = -0.8; s.look = [-0.6, 0]; if (i === 3) { const k = win(f, G + 2, G + 12, 3, 3); s.yaw += 1.4 * k; s.look = [-0.6 + 1.2 * k, 0]; } } s.lid = lidEnv(f, 360 + i * 7, 1, 1, 1); o.push(s); }
  return o;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "pa" | "pb";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "pa", "pb"], ALL: Who[] = ["pb", "pa", "bean"];
export const SIZE: Record<Who, number> = { bean: 1, pa: 1, pb: 1 };
export const partOf = (_w: Who, id: number): "all" | "top" | "head" => (id === 6 || id === 11 || id === 12 ? "top" : "all");
export const inShot = (id: number): Who[] => { if (id === 5) return ["bean"]; if (id === 14) return []; if (id === 13) return ["bean", "pa", "pb"]; if (id === 11 || id === 12 || id <= 4 || id >= 15) return ["bean"]; if (id === 6) return ["bean"]; return []; };
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  if (id === 6) return w === "bean" ? at(HOME, 0.72, -2 * FLOOR - 0.7, -0.72) : at(HOME, 0.56, -FLOOR - 0.7, -0.72); if (w !== "bean") return [w === "pa" ? 2.45 : 3.2, STEPS[3][0], -6.3];
  if (id === 11 || id === 12) return at(DOOR, LOOK.x0 + 0.36, LOOK.y - 0.72, -0.62);
  return id === 5 ? at(ROOF, BEAN0[0], 0, 0) : [...BEAN0];
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [{ w: "bean", f: BEAT.exactly + 1, h: 0.06, n: 7, an: 1, sq: 0.12 }, { w: "bean", f: BEAT.momLand, h: 0.1, n: 8, an: 0.5, sq: 0.16 }];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: BEAT.turn1 + 4, kick: 0.05, id: "heads1", in: [1] }, { f: BEAT.turn2 + 4, kick: 0.05, id: "heads2", in: [1] }, { f: BEAT.million + 3, kick: 0.5, id: "MILLION", in: [1] }, { f: BEAT.tiltAll + 3, kick: 0.05, id: "headtilt", in: [1] }, { f: BEAT.turn3 + 4, kick: 0.05, id: "heads3", in: [1] },
  { f: BEAT.posterDrop, kick: 0, id: "posterroll", in: [2] }, { f: BEAT.posterLand, kick: 1.1, id: "POSTER", in: [2] }, { f: BEAT.away, kick: 0, id: "whistle", in: [2] }, { f: BEAT.spin, kick: 0.15, id: "spin", in: [3] }, { f: BEAT.exactly + 1, kick: 0.9, id: "EXACTLY", in: [4] }, { f: BEAT.partnerBlink, kick: 0, id: "blink", in: [4] },
  { f: BEAT.sunGone, kick: 0.1, id: "SUNGONE", in: [5] }, ...BEAT.rows.map((f, i) => ({ f, kick: 0.12, id: "row" + (i + 1), in: [5] })), { f: BEAT.lamp, kick: 0.3, id: "lamp", in: [5] },
  { f: BEAT.up, kick: 0, id: "travelup", in: [6] }, { f: BEAT.freeze, kick: 0.6, id: "FREEZE", in: [6] }, { f: BEAT.sink, kick: 0, id: "sink", in: [7] }, { f: BEAT.peekUp, kick: 0, id: "peekup", in: [7] },
  ...DAYS.map((f, i) => ({ f, kick: 0.05, id: "leaf" + (i + 2), in: [8, 9, 10] })), { f: BEAT.monthPulse, kick: 0.5, id: "MONTH", in: [8] }, { f: BEAT.pack, kick: 0, id: "pack", in: [9] }, { f: BEAT.go, kick: 0.4, id: "GO", in: [9] }, { f: BEAT.momOut + 5, kick: 0.25, id: "momout", in: [10] }, { f: BEAT.full28, kick: 0.4, id: "FULLNEST", in: [10] },
  { f: BEAT.doorJerk, kick: 0.6, id: "doorjerk", in: [11] }, { f: BEAT.doorUp, kick: 0.2, id: "DOORUP", in: [11] }, { f: BEAT.doorTop, kick: 0.5, id: "doortop", in: [11] }, { f: BEAT.step1 + 3, kick: 0.7, id: "STEP", in: [12] }, { f: BEAT.full, kick: 1.2, id: "FULL", in: [12] }, { f: BEAT.size, kick: 1.3, id: "SIZE", in: [12] },
  { f: BEAT.partnerLook + 6, kick: 0, id: "partnerlooks", in: [13] }, { f: BEAT.slowBlink, kick: 0, id: "slowblink", in: [14] }, { f: BEAT.wind, kick: 0, id: "wind", in: [15] }, { f: BEAT.hatOff, kick: 0.7, id: "HATOFF", in: [15] }, { f: BEAT.tuftPop, kick: 0.3, id: "TUFT", in: [15] }, { f: BEAT.clueBeak, kick: 0.15, id: "CLUEBEAK", in: [15] }, { f: BEAT.clueNeck, kick: 0.15, id: "CLUENECK", in: [15] }, { f: BEAT.headThere, kick: 0, id: "HEADTURN", in: [15] },
  { f: BEAT.shade, kick: 0, id: "shade", in: [16] }, { f: BEAT.momLand, kick: 1.6, id: "MOTHER", in: [16] }, { f: BEAT.tidy1, kick: 0.15, id: "pat1", in: [17] }, { f: BEAT.tidy2, kick: 0.15, id: "pat2", in: [17] }, { f: BEAT.spring, kick: 0.3, id: "SPRING", in: [17] }, { f: BEAT.momLooks, kick: 0, id: "LOOK", in: [18] }, { f: BEAT.hatLand, kick: 0.3, id: "HATON", in: [18] }, { f: BEAT.momGo, kick: 0.4, id: "MOMGONE", in: [18] }, { f: BEAT.blink1, kick: 0, id: "beanblink", in: [18] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => { const id = shotAt(f).id; if (id === 5) return 0.2 * smooth((f - 186) / 12) * (1 - 0.8 * smooth((f - BEAT.lamp) / 3)); return id === 6 ? 0.05 : id === 7 ? 0.05 : 0; };
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "west";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); hat [up m, turn rad] */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wet: number; press: number; hat: [number, number]; tuft: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "west", blow: 0, wet: 0, press: 0, hat: [0, 0], tuft: 0, ...o });
const OFFP: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** THE DETECTIVE: narrow eyes, straight mouth, brows down; k = how serious */
const stern = (o: Pose, k = 1) => { lids(o, 0.34 * k); o.brow = 2 - 9 * k; o.mouth = "flat"; o.mk = 0.7; o.blush = 0.55; };
const shock = (o: Pose, k: number) => { o.eyeK = 0.95 * k; o.pupil = 1 - 0.4 * k; o.brow = 4 + 11 * k; o.worry = 5 * k; o.mouth = "flat"; o.mk = 0.6; };
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFFP; const o = P0(p), id = shotAt(f).id; o.sq = 0.007 * Math.sin((f * 2 * Math.PI) / 24.6); stern(o);
  if (id === 1) { const M = BEAT.million, e = win(f, M - 1, 45, 2, 5); o.turn = seq(f, 0, [[4, -0.42], [M - 2, 0], [BEAT.turn3, 0.42]], 8, 0.04); o.look = [T(f, [[0, 0], [3, 0], [6, -0.85], [17, -0.6], [20, 0], [44, 0], [48, 0.85]]), 0]; lids(o, 0.36 - 0.24 * e); o.brow = -7 + 9 * e; o.bR = 7 * win(f, 32, 52, 3, 4); o.pitch = 0.1 * e * Math.max(0, Math.sin((f - 33) * 0.5)); o.lean = 0.03 * o.turn; return o; }
  if (id === 2) { const L = BEAT.posterLand, k = smooth((f - L) / 3); o.turn = seq(f, 0.42, [[62, 0], [BEAT.posterDrop + 5, -0.4], [103, 0]], 7, 0.05); o.look = [T(f, [[58, 0.85], [62, 0.6], [66, 0], [86, 0], [90, -0.85], [103, -0.8], [107, 0]]), -0.5 * win(f, 88, 106, 3, 3)]; const w = win(f, WF.ever - 2, 88, 3, 4); lids(o, 0.36 - 0.3 * w - 0.3 * win(f, L - 1, 103, 2, 4)); o.brow = -7 + 11 * w + 6 * k * (1 - smooth((f - 104) / 4)); o.mouth = f > L && f < 104 ? "o" : "flat"; o.mk = o.mouth === "o" ? 0.25 : 0.7; o.neck = 0.02 * w; o.sq += ring(f, L, -0.05, 4, 0.8); o.shrug = 0.012 * w; return o; }
  if (id === 3) { const u = whip(f, BEAT.spin, 7, 0.03, 0.05); o.spin = Math.PI * u; o.lean = 0.04 * Math.sin((f - 131) * 0.35) * smooth((f - 131) / 4); return o; }
  if (id === 4) { const k = smooth((f - 143) / 3), c = smooth((f - 163) / 5); o.spin = 0; lids(o, 0.1 * (1 - k) + 0.34 * c); o.eyeK = 0.45 * k * (1 - c); o.brow = 13 * k - 6 * c; o.mouth = "grin"; o.mk = 0.95; o.blush = 0.95; o.pitch = -0.12; o.look = [T(f, [[144, 0], [160, 0], [164, 0.85], [172, 0.85]]), 0]; o.turn = seq(f, 0, [[160, 0.28]], 7, 0.05); o.shrug = 0.02 * (1 - c); o.neck = 0.015; o.aR = o.aL = [0.014, 0.014]; o.tilt = 0.04 * Math.sin((f - 144) * 0.4) * (1 - c); return o; }
  if (id === 5) { const k = smooth((f - 180) / 4), n = smooth((f - 196) / 5); o.turn = seq(f, 0, [[178, 0.34], [195, 0]], 8, 0.04); o.look = [T(f, [[176, 0], [179, 0], [182, 0.8], [194, 0.7], [198, 0]]), -0.45 * k * (1 - n)]; lids(o, 0.36 - 0.26 * k * (1 - n)); o.brow = -7 + 12 * k * (1 - n); o.mouth = n < 0.5 && k > 0.5 ? "o" : "flat"; o.mk = 0.3; if (n > 0.5) o.mk = 0.7; o.shrug = 0.015 * win(f, 192, 204, 3, 4); return o; }
  if (id === 6) { o.turn = 0.4 * Math.sin((f - 218) * 0.62) * win(f, 215, 233, 2, 3); o.look = [0.4 * o.turn, -0.85 * smooth((f - BEAT.up + 5) / 4)]; o.pitch = -0.4 * smooth((f - BEAT.up + 5) / 4); lids(o, 0.34 - 0.26 * smooth((f - BEAT.up + 5) / 4)); o.brow = o.brow + 9 * smooth((f - BEAT.up + 5) / 4); return o; }
  if (id === 11 || id === 12) { o.look = [0.35, 0.85]; o.pitch = 0.25; if (id === 11) { const k = smooth((f - 470) / 6); o.brow = -7 + 9 * k; lids(o, 0.34 - 0.24 * k); o.neck = 0.01 * k; o.pitch = 0.2; } else { const k = win(f, BEAT.full, 540, 2, 5); lids(o, 0.1 + 0.22 * smooth((f - 536) / 4)); o.brow = 2 + 9 * k; o.eyeK = 0.4 * k; o.mouth = k > 0.4 ? "o" : "flat"; o.mk = k > 0.4 ? 0.4 : 0.7; for (const b of [BEAT.full, BEAT.size]) { const q = hopA(f, b, 0.03, 6, 0.5, 0.07); o.hop += q.y; o.sq += q.sq; } if (f > 536) { o.look = [0, 0]; o.pitch = 0; } } return o; }
  if (id === 13) { const q = smooth((f - 556) / 5), n = win(f, 585, 603, 4, 1); o.look = [T(f, [[548, 0], [555, 0], [559, 0.6], [566, 0.6], [570, -0.6], [580, -0.6], [585, 0]]), T(f, [[548, 0], [555, 0], [559, -0.85], [580, -0.85], [585, 0]])]; o.turn = 0.5 * o.look[0]; o.tilt = 0.06 * q * (1 - n); o.mouth = q > 0.5 && n < 0.5 ? "purse" : "flat"; o.mk = 0.8; o.brow = -4 + 7 * q; o.bR = 5 * q; lids(o, 0.3 - 0.15 * q); o.lean = -0.025 * q; o.sq += 0.012 * Math.max(0, Math.sin((f - 556) * 0.4)); return o; }
  if (id === 15) { const H = BEAT.hatOff, w = win(f, BEAT.wind, H + 6, 6, 5), k = smooth((f - H) / 4), s = smooth((f - BEAT.headTurn) / (BEAT.headThere - BEAT.headTurn)); lids(o, 0.36 * (1 - k)); shockTo(o, k); o.look = [T(f, [[624, 0], [H + 1, 0], [H + 5, 0.1], [658, 0.95], [679, 0.9]]), 0]; o.turn = 0.5 * s; o.lean = -0.03 * w - 0.012 * s; o.tilt = -0.02 * w; o.hat = [0, 0.05 * w * Math.sin(f * 0.9)]; o.neck = -0.01 * k; return o; }
  if (id === 16) { const L = BEAT.momLand, k = smooth((f - L) / 3); shock(o, 1); lids(o, 0); o.turn = 0.5; o.look = [0.9, f > 698 && f < L ? -0.7 * smooth((f - 698) / 3) : 0]; { const b = Math.max(lidEnv(f, 686, 1, 1, 1), lidEnv(f, 691, 1, 1, 1)); lids(o, b); } if (k > 0.3) { o.mouth = "o"; o.mk = 0.5; } o.lean = -0.03 * k; return o; }
  if (id === 17) { shock(o, 1); lids(o, 0); o.turn = 0.48; o.look = [0.9, -0.1]; o.mouth = "wobble"; o.mk = 0.9; if (f > BEAT.spring) { o.mouth = "o"; o.mk = 0.3; } o.lean = -0.02; return o; }
  // 18: her look ... a blink, another one; a look at you; and back to work
  const c = smooth((f - 778) / 7), g = f - 752; shock(o, 1 - c); lids(o, 0.36 * c); o.brow = o.brow * (1 - c) - 7 * c; o.worry *= 1 - c; o.turn = seq(f, 0.48, [[BEAT.toLens, 0]], 6, 0.05); o.look = [T(f, [[752, 0.9], [BEAT.toLens, 0.9], [BEAT.toLens + 3, 0]]), 0]; const b = Math.max(lidEnv(f, BEAT.blink1, 1, 1, 1), lidEnv(f, BEAT.blink1 + 4, 1, 1, 1), 0); if (b > 0) lids(o, Math.max(b, 0.36 * c)); o.mouth = c > 0.4 || g < 14 ? "flat" : "crook"; o.mk = 0.7; o.shrug = 0.02 * win(f, 768, 780, 3, 4); return o;
};
const shockTo = (o: Pose, k: number) => { const b = o.brow; o.eyeK = 0.95 * k; o.pupil = 1 - 0.4 * k; o.brow = b * (1 - k) + 14 * k; o.worry = 5 * k; if (k > 0.4) { o.mouth = "flat"; o.mk = 0.5; } };
/** the neighbours at their windows */
const folkAct = (w: Who, f: number): Pose => { const p = placeOf(w, f); if (!p) return OFFP; const o = P0(p), k = smooth((f - 224) / 5); o.sq = 0.008 * Math.sin(f * 0.2); o.look = [0.4 * k, w === "pb" && f > 236 ? -0.8 : 0.3 * k]; o.brow = 4 + 8 * k; o.eyeK = 0.35 * k; o.mouth = k > 0.5 ? "o" : "smile"; o.mk = k > 0.5 ? 0.25 : 0.7; return o; };
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [14, 40, 70, 111, 188, 207, 551, 575, 598, 632], pa: [219], pb: [231] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : folkAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.45, 0.19, 0.052], TELL_SCR: [number, number, number] = [0.655, 0.79, 0.043];
export const BUB_WIN: [number, number] = [WF.spotted - 6, 722], TELL_WIN: [number, number] = [722, BEAT.labelsOff + 4];
export const bubbleAt = (t: number) => (t * FPS >= BUB_WIN[1] ? 0 : labelFrom(t * FPS, WF.spotted - 5, WF.spotted + 3, 760, 4));
export const arrowAt = (t: number) => { const f = t * FPS; return { k: f >= TELL_WIN[1] ? 0 : labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 5, BEAT.labelsOff, 4), bob: f > 729 && f < BEAT.labelsOff ? Math.abs(Math.sin(((f - 729) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const PI_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  coat: "#f5902a", coatDk: "#b8521a", navy: "#27357e", navyDk: "#161f52", trousers: "#2f4fc0", trousersDk: "#1c2f80", hat: "#b5561f", hatDk: "#74301a",
  slate: "#7d93b8", slateDk: "#46567f", bar: "#33406a", green: "#22c08a", purple: "#9a4fe0", white: "#ffffff", pinky: "#b9979c", fluff: "#ffd24a", fluffDk: "#e0932a", foot: "#f0705a",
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
const X = (x: number, z = 0): V3 => [x, 0, z], RX = (x: number, z = 0): V3 => at(ROOF, x, 0, z), HX = (x: number, z = 0): V3 => at(HOME, x, 0, z), DX = (x: number, z = 0): V3 => at(DOOR, x, 0, z);
const HK = { cy: 1.62 };
export const CAMS: Record<number, CK[]> = {
  1: [FR(0, X(0.01), 1.275, 0.47, 40, 0, HK), FR(58, X(0.01), 1.255, 0.47, 40, 0, { ...HK, ease: "lin" })],
  2: [FR(58, X(0.02), 1.38, 0.56, 40, 25, { cy: 1.3 }), FR(125, X(0.02), 1.32, 0.56, 40, 25, { cy: 1.3, ease: "push" })],
  3: [FR(125, X(0.0), 1.56, 0.61, 40, -9, { cy: 2.3 }), FR(144, X(0.0), 1.52, 0.61, 40, -9, { cy: 2.35, ease: "push" })],
  4: [FR(144, X(0.0), 1.29, 0.5, 40, -16, { cy: 1.05 }), FR(176, X(0.0), 1.24, 0.5, 40, -14, { cy: 1.05, ease: "push" })],
  5: [FR(176, RX(0.0), 1.5, 0.63, 40, 0, { cy: 1.35 }), FR(211, RX(0.0), 1.44, 0.63, 40, 0, { cy: 1.35, ease: "push" })],
  6: [FR(211, HX(1.0, -0.5), 1.66, 0.5, 40, 0, { hy: -2 * FLOOR + 0.55, cy: -2 * FLOOR + 0.5 }), FR(BEAT.up, HX(1.0, -0.5), 1.62, 0.5, 40, 0, { hy: -2 * FLOOR + 0.55, cy: -2 * FLOOR + 0.5, ease: "push" }), FR(BEAT.top, HX(1.0, -0.4), 1.26, 0.55, 40, 0, { hy: 0.55, cy: 0.85, ease: "in" }), FR(273, HX(1.0, -0.4), 1.2, 0.55, 40, 0, { hy: 0.55, cy: 0.85, ease: "lin" })],
  7: [FR(273, HX(1.0, -0.4), 1.08, 0.57, 40, 12, { hy: 0.55, cy: 0.75 }), FR(303, HX(1.0, -0.4), 1.05, 0.57, 40, 12, { hy: 0.55, cy: 0.75, ease: "push" })],
  8: [FR(303, HX(1.0, -0.4), 1.72, 0.645, 40, 0, { hy: 0.6, cy: 1.0 }), FR(352, HX(1.0, -0.4), 1.66, 0.65, 40, 0, { hy: 0.6, cy: 1.0, ease: "push" })],
  9: [FR(352, HX(-1.2, -0.1), 1.92, 0.66, 40, 0, { hy: 0.35, cy: 0.8 }), FR(383, HX(-1.22, -0.1), 1.86, 0.66, 40, 0, { hy: 0.35, cy: 0.8, ease: "push" }), FR(396, HX(0.98, -0.3), 1.98, 0.655, 40, 0, { hy: 0.5, cy: 0.85, ease: "in" }), FR(404, HX(1.0, -0.3), 1.97, 0.655, 40, 0, { hy: 0.5, cy: 0.85, ease: "lin" })],
  10: [FR(404, HX(1.37, -0.2), 2.34, 0.65, 40, 10, { hy: 0.6, cy: 0.7 }), FR(445, HX(1.37, -0.2), 2.28, 0.65, 40, 10, { hy: 0.6, cy: 0.7, ease: "push" })],
  11: [FR(445, DX(-0.24, 0), 2.5, 0.59, 40, 0, { hy: 0.5, cy: 0.5 }), FR(495, DX(-0.24, 0), 2.42, 0.62, 40, 0, { hy: 0.5, cy: 0.5, ease: "push" })],
  12: [FR(495, DX(-0.24, 0.2), 2.3, 0.62, 40, 9, { hy: 0.5, cy: 1.0 }), FR(548, DX(-0.24, 0.2), 2.24, 0.625, 40, 12, { hy: 0.5, cy: 1.0, ease: "push" })],
  13: [FR(548, X(0.02), 1.46, 0.52, 40, -21, { cy: 1.3 }), FR(603, X(0.02), 1.38, 0.52, 40, -14, { cy: 1.3, ease: "push" })],
  14: [FR(603, X(0.39, -0.4), 0.92, 0.485, 40, -2, { hy: WALL.y + 0.45, cy: 1.4 }), FR(624, X(0.385, -0.4), 0.88, 0.485, 40, -2, { hy: WALL.y + 0.45, cy: 1.4, ease: "push" })],
  15: [FR(624, X(0.0), 1.3, 0.55, 40, -3, { cy: 1.45 }), FR(679, X(0.0), 1.24, 0.55, 40, -3, { cy: 1.45, ease: "push" })],
  16: [FR(679, X(0.58), 2.44, 0.58, 40, 0, { cy: 1.5 }), FR(722, X(0.58), 2.4, 0.58, 40, 0, { cy: 1.5, ease: "push" })],
  17: [FR(722, X(0.53), 2.46, 0.55, 40, -8, { cy: 1.2 }), FR(752, X(0.53), 2.42, 0.55, 40, -8, { cy: 1.2, ease: "push" })],
  18: [FR(752, X(0.57), 2.44, 0.52, 40, 0, HK), FR(768, X(0.57), 2.4, 0.52, 40, 0, { ...HK, ease: "lin" }), FR(785, X(0.01), 1.275, 0.47, 40, 0, { ...HK, ease: "in" })],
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
/** the roll of the picture (rad) */
export const rollAt = (_f: number): number => 0;
/** the camera without bumps */
export const camPlain = (id: number, f: number): Cam => ({ ...camKey(CAMS[id], f), roll: rollAt(f) });
export const camAt = (id: number, f: number): Cam => {
  let c = camPlain(id, f); const dist = len(sub(c.look, c.pos)); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (e.in.includes(id) && d >= 0 && d < 10) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.1, 0) }; }
  return c;
};
/** the focus point (world) + the lens blur */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => { void f; const s = SHOTS[id - 1]; if (s.place === "home") return { cInf: 0, focus: at(HOME, 1, 0.5, 0) }; if (s.place === "door") return { cInf: 0, focus: at(DOOR, 0, 0.5, 0) }; return { cInf: 0, focus: s.place === "roof" ? at(ROOF, 0, 1, 0) : [0, 1, 0] }; };
