// "You too" (WHY YOU SAY YOU TOO). Listeners start planning their answer while the other one is still talking (Bogels, Magyari & Levinson 2015); polite phrases are stored ready-made. Bean Stories short, timed to words.ts.
// TOTAL 768 frames (25.6 s); the mix is exactly MIX_SAMPLES = 1228800 samples at 48 kHz.
//
// THE PICTURE IDEA: A TREETOP RESTAURANT in low gold light, a huge utterly dignified PANDA, a lasagne as big as a suitcase. YOU TOO! - and the whole forest stops. Inside BEAN's head: a kitchen for SENTENCES run by a grinning QUOKKA, who cooks the answer after half a sentence;
//   for polite things he cooks nothing: a GIGANTIC wall of ready-made square boxes.   LAST LAUGH: the panda takes him at his word: lid down, lid up, the plate is empty, two square cheeks. The next lid = frame 0.
// ONE TABLE: SHOTS / CUTS / BEAT, pandaAt, lidAt, foodAt, boardsAt, tipAt, cloudAt, lampsAt, hatchAt, quokkaAt, platesAt, slabsAt, wallAt, litRow, boxAt, doorAt, saysAt, racerAt, EVENTS, poseAt, CAMS. Picture and sound both read it: `node out/youtoo/cues.mjs [out.json]`.
// PLACES (metres): TREE (0) = the restaurant, BEAN behind the square table at the origin; BACK (120) = the back of his head; DOOR (40), WALK (80): two more corners of the restaurant; KIT (200) = the kitchen, TRK (400) = the race track.
// SAFETY + gates: projects/youtoo-short/YOUTOO_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./yo_words";
import { WF } from "./yo_words";

export const FPS = 30;
export const TOTAL = 768;
export const MIX_SAMPLES = 1228800;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] on the calm evening sky over the heads */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["WHY YOU SAY", false]], 98], [[["YOU TOO", true]], 158]];
export const HOOK_OUT = 62, HOOK_TOP = 0.128, HOOK_X = 0.5;
export const HOOK_PULSE = [13];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 768 frames = 64 beats = 16 bars of 4/4 at exactly 150 BPM; beat k starts at frame k * 12 = sample k * 19200 */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  open: 0, lidLands: 11, bow: 6, bow2: 32, meal: WF.meal, say: WF.and, you: WF.you2, too: WF.too, stop: 113, why: WF.why, fall1: 133, fall2: 138, lampLands: 146,
  cloudIn: 150, cover: 166, row1: 165, row2: 168, row3: 171, row4: 174, hatch: 180, hatchUp: 182, kitchen: 193,
  plate1: 199, plate2: 219, ding: WF.finish, build: 244, slab1: 252, slab2: 259, slab3: 266, slab4: 273, slabTop: 279, half: WF.halfway, answer: 288, sendLid: 306, send: WF.sentence, plate3: 320, seen: 326,
  dark: WF.and2, lastPan: 352, grin: 362, wall: 377, nod: 384, slide: 398, slid: 410, lit0: 409, litN: 425, grab: WF.grabs, boxOut: 451, boxOn: WF.readymade, stamp: 489,
  thanks: WF.thanks, doorOpens: 505, doorNods: 515, bye: WF.bye, sameWay: 531, notice: 538, you3: WF.you3, clap: WF.too2, regret: 559,
  so: WF.so, all1: 580, all2: 584, all3: WF.awkward, all4: 592, smile: 594, race: 608, rev: WF.mouth, go: 634, finish: WF.fast, blink: 655,
  has: WF.has, looksMeal: 671, looksBean: 682, thinks: 690, nod1: 703, nod2: 709, bubble: WF.happened, tell: WF.tell, labelsOff: 730,
  table: 713, lidBack: 714, lidDown: 721, munch: 723, munchEnd: 732, lidUp: 734, empty: 736, chew: 736, gulp: 754, lidNext: 750, lidNextDown: 759, bowEnd: 758, endF: TOTAL,
} as const;

export type Look = "gold" | "dusk" | "kit" | "tidy" | "boxes" | "track";
export type Place = "tree" | "back" | "door" | "walk" | "hall" | "kit" | "track";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 46, "gold", "tree"),            // THE HOOK: the lid lifts, light, the lasagne springs up; the panda bows
  S(2, 46, 63, "gold", "tree"),           // MEAL!: the lasagne, huge
  S(3, 63, 113, "gold", "tree"),          // the proudest face in the forest: YOU / TOO!
  S(4, 113, 129, "gold", "tree"),         // THE TOTAL STOP
  S(5, 129, 150, "gold", "tree"),         // WHY?!: the face collapses, the boards fall over
  S(6, 150, 180, "gold", "tree"),         // THE WEIRD PART: one gigantic cloud sheet slides under the sun; the lanterns come on row by row
  S(7, 180, 193, "dusk", "back"),         // the hatch in the back of his head goes up: dive in
  S(8, 193, 244, "kit", "kit"),           // the kitchen for sentences: ENJOY ... YOUR ...
  S(9, 244, 285, "kit", "kit"),           // he is cooking the answer already
  S(10, 285, 335, "kit", "kit"),          // HALFWAY: the display is half full, the answer goes out
  S(11, 335, 377, "tidy", "kit"),         // for polite stuff: lights out, tidy, the grin
  S(12, 377, 436, "tidy", "kit"),         // the wall slides sideways: THE BOXES
  S(13, 436, 477, "boxes", "kit"),         // he grabs the nearest one without looking
  S(14, 477, 504, "boxes", "kit"),         // READY-MADE
  S(15, 504, 525, "gold", "door"),        // THANKS! to a door that opens by itself
  S(16, 525, 545, "gold", "walk"),        // BYE! ... and both walk the same way
  S(17, 545, 572, "gold", "tree"),        // YOU TOO! ... the panda has not said anything yet
  S(18, 572, 608, "gold", "hall"),        // not awkward: everybody does it (a choir on the terraces)
  S(19, 608, 644, "track", "track"),      // MOUTH and BRAIN at the start
  S(20, 644, 667, "track", "track"),      // too FAST
  S(21, 667, 713, "gold", "tree"),        // the panda looks at the meal, at BEAN, thinks, nods
  S(22, 713, TOTAL, "gold", "tree"),      // THE LAST LAUGH: he took him at his word
];
export const XFADE: Record<number, number> = {};
/** light turns per shot [id, from, to, f0, f1] */
export const LOOK_RAMPS: [number, Look, Look, number, number][] = [[6, "gold", "dusk", 153, 164], [11, "kit", "tidy", 336, 343], [12, "tidy", "boxes", 406, 424]];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT per shot (allowed .74 - .81) and the caption's middle */
const CY: Record<number, number> = { 1: 0.81, 2: 0.81, 3: 0.81, 4: 0.745, 5: 0.81, 6: 0.795, 7: 0.78, 8: 0.79, 9: 0.79, 10: 0.805, 11: 0.805, 12: 0.81, 13: 0.81, 14: 0.784, 15: 0.774, 16: 0.79, 17: 0.8, 18: 0.79, 19: 0.79, 20: 0.79, 21: 0.79, 22: 0.79 };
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
const arc = (u: number) => Math.max(0, Math.sin(clamp01(u) * Math.PI));


// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const TREE: V3 = [0, 0, 0], DOOR: V3 = [40, 0, 0], WALK: V3 = [80, 0, 0], BACK: V3 = [120, 0, 0], HALL: V3 = [160, 0, 0], KIT: V3 = [200, 0, 0], TRK: V3 = [400, 0, 0];
export const originOf = (p: Place): V3 => ({ tree: TREE, back: BACK, door: DOOR, walk: WALK, hall: HALL, kit: KIT, track: TRK })[p];
/** THE TABLE: x0 .. x1, z0 .. z1, its top y; the serving cart to the left of it; the plate on it */
export const TAB = { x0: -1.34, x1: 0.55, z0: 0.36, z1: 1.12, y: 0.72 }, CART = { x0: -2.24, x1: -1.4, z0: 0.4, z1: 1.08, y: 0.72 };
export const PLATE: V3 = [-0.7, TAB.y, 0.74], CARTP: V3 = [-1.82, CART.y, 0.74];
/** THE PANDA's place: behind the table, to BEAN's right hand */
export const PANDA: V3 = [-0.76, 0, -0.14];
/** the terraces behind [z front, z back, floor y] */
export const DECKS: [number, number, number][] = [[-2.3, 4.2, 0], [-4.7, -2.3, 0.4], [-7.4, -4.7, 0.95]];

// ================================================================ THE RESTAURANT ================================================================
/** the light + the steam out of the open lid 0..1 */
export const shineAt = (f: number): number => { const s = shotAt(f).id; if (s === 1) return 0.55 + 0.45 * Math.exp(-f / 9); if (s === 2) return 0.7; if (s === 22) return smooth((f - 764) / 4) * 0.98; return s <= 6 || s >= 17 ? 0.4 : 0; };
/** THE LID (the middle of its foot, world), rz = its tilt (rad, + = the left edge up) */
/** how far the lid has already travelled on frame 0 */
export const LID0 = 0.42;
export const LID = { w: 0.37, h: 0.33, d: 0.34 };
export const lidAt = (f: number): { p: V3; rz: number; sq: number; closed: boolean } => {
  const id = shotAt(f).id, Q = (x: number, y: number): V3 => [x, y, PLATE[2]], y0 = TAB.y + 0.035, C: V3 = [CARTP[0], CART.y + 0.004, CARTP[2]];
  /** u 0 = closed over the plate .. 1 = on the cart: a low glide to the side, under the chins */
  const go = (u: number): { p: V3; rz: number } => { const e = clamp01(u); return { p: Q(PLATE[0] + (C[0] - PLATE[0]) * e, y0 + (C[1] - y0) * e + 0.07 * Math.sin(Math.PI * Math.pow(e, 0.55))), rz: -0.16 * Math.sin(Math.PI * Math.min(1, e * 1.05)) }; };
  if (id === 1) { const g = go(f >= BEAT.lidLands ? 1 : LID0 + (1 - LID0) * Math.pow(f / BEAT.lidLands, 1.15)); return { ...g, sq: ring(f, BEAT.lidLands, -0.08, 3, 1.0), closed: false }; }
  if (id === 17) { const o = 0.075 * smooth((f - 545) / 4) * (f < BEAT.clap ? 1 : 1 - clamp01((f - BEAT.clap) / 2)); return { p: Q(PLATE[0], y0 + o + 0.02 * arc((f - BEAT.clap - 2) / 4)), rz: 1.5 * o, sq: ring(f, BEAT.clap + 2, -0.1, 3, 1.0), closed: true }; }
  if (id === 22) {
    if (f < BEAT.lidDown) { const g = go(1 - smooth((f - BEAT.lidBack + 1) / (BEAT.lidDown - BEAT.lidBack + 1))); return { ...g, sq: 0, closed: false }; }
    if (f < BEAT.lidUp) { const k = win(f, BEAT.munch, BEAT.munchEnd, 1, 1), h = Math.abs(Math.sin((f - BEAT.munch) * 1.05)); return { p: Q(PLATE[0] + 0.012 * Math.sin(f * 2.1) * k, y0 + 0.05 * h * k), rz: 0.05 * Math.sin((f - BEAT.munch) * 1.05) * k, sq: ring(f, BEAT.lidDown, -0.1, 3, 1.0) - 0.05 * (1 - h) * k, closed: true }; }
    if (f < BEAT.lidNext) { const g = go(whip(f, BEAT.lidUp, 9, 0.0, 0.0)); return { ...g, sq: ring(f, BEAT.lidUp + 9, -0.08, 3, 1.0), closed: false }; }
    if (f < BEAT.lidNextDown) return { ...go(1 - smooth((f - BEAT.lidNext) / (BEAT.lidNextDown - BEAT.lidNext))), sq: 0, closed: false };
    const u = LID0 * Math.pow(clamp01((f - 762) / 6), 1.5); return { ...go(u), sq: ring(f, BEAT.lidNextDown, -0.1, 2.4, 1.0) - 0.05 * win(f, 760, 764, 2, 2), closed: f < 762 };
  }
  return { ...go(1), sq: 0, closed: false };
};
/** THE LASAGNE: h = its height (1 = at rest, it bounces), on 0 / 1, wob = the layers shiver (rad-like clock) */
export const foodAt = (f: number): { on: boolean; h: number; wob: number; steam: number } => {
  const id = shotAt(f).id; if (id === 1) return { on: true, h: 1 + 0.22 * Math.exp(-f / 4.2) * Math.cos(f * 0.62 - 0.5) - 0.02 + 0.06 * swing(f, 31, 1, 4, 0.9), wob: Math.exp(-f / 9), steam: 1 };
  if (id === 2) return { on: true, h: 1 + ring(f, 47, 0.16, 5, 0.75), wob: Math.exp(-(f - 46) / 9), steam: 1 };
  if (id === 22) return { on: f < 730 || f >= BEAT.lidNextDown + 1, h: f >= 763 ? 0.86 + 0.3 * smooth((f - 763) / 5) : 0.86, wob: 0, steam: f > 730 ? 0 : 0.5 };
  return { on: true, h: id === 17 ? 0.86 : 1, wob: 0, steam: id === 21 ? 0.7 : 0.4 };
};
/** THE TWO BOARDS lie on the table and slam up: 0 = flat, 1 = upright (they fall towards the lens again) */
export const boardsAt = (f: number): [number, number] => {
  const id = shotAt(f).id; if (id === 4) return [1, 1]; if (id !== 3 && id !== 5) return [0, 0];
  const up = (e: number) => (f < e - 2 ? 0 : f < e ? (f - e + 3) / 3 : 1 + ring(f, e, 0.12, 3, 1.0) - (f - e < 1 ? 0 : 0)), dn = (e: number) => { const g = f - e; return g < 0 ? 1 + 0.03 * Math.sin((f - 129) * 1.4) : g < 5 ? 1 - (g / 5) ** 2 : 0.09 * Math.abs(Math.sin((g - 5) * 0.8)) * Math.exp(-(g - 5) / 3); };
  return id === 3 ? [up(BEAT.you), up(BEAT.too)] : [dn(BEAT.fall1), dn(BEAT.fall2)];
};
/** the frozen world 0 / 1 */
export const frozenAt = (f: number): boolean => f >= BEAT.stop && f < 193;
/** THE LANTERN that tips over very slowly in the silence (rad), + how far it has dropped off its ledge */
export const tipAt = (f: number): number => { const id = shotAt(f).id; if (id === 4) return 0.05 + 0.32 * ((f - 113) / 16) ** 1.5; if (id === 5) { const g = f - BEAT.lampLands; return g < 0 ? 0.37 + 0.62 * clamp01((f - 129) / 17) ** 2.2 : 1.571 - 0.16 * Math.abs(Math.sin((g + 1) * 1.1)) * Math.exp(-g / 3); } return id === 6 ? 1.571 : 0; };
/** THE GIGANTIC CLOUD SHEET: how far it still has to come 1..0 */
export const cloudAt = (f: number): number => (shotAt(f).id !== 6 ? (shotAt(f).look === "dusk" ? 0 : 1) : 1 - 0.9 * clamp01((f - BEAT.cloudIn) / (BEAT.cover - BEAT.cloudIn)) ** 1.15 - 0.1 * smooth((f - BEAT.cover) / 17));
/** how blue the forest is 0..1 */
export const duskAt = (f: number): number => (shotAt(f).look === "dusk" ? 1 : shotAt(f).id === 6 ? smooth((f - 153) / 11) : 0);
/** the lanterns of row r 0..1.2 (on under the cloud) */
export const lampsAt = (f: number, r: number): number => { const id = shotAt(f).id; if (id === 7) return 1; if (id !== 6) return 0; const e = [BEAT.row1, BEAT.row2, BEAT.row3, BEAT.row4][r]; return pop(f, e, 4); };
/** the sun: bearing (deg from - z towards + x), elevation, radius (deg), how far it shines 0..1 */
export const sunAt = (f: number): { az: number; el: number; r: number; k: number } => ({ az: 7, el: 13.5, r: 5.2, k: shotAt(f).id === 6 ? Math.max(0.02, 1 - smooth((f - 154) / 7)) : duskAt(f) ? 0 : 1 });
/** the hatch in the back of his head goes up 0..1 */
export const hatchAt = (f: number): number => (shotAt(f).id === 7 ? whip(f, BEAT.hatchUp, 5, 0, 0.05) : 0);
/** THE DOOR: 0 shut .. 1 open: opens, then a little nod back */
export const doorAt = (f: number): number => (shotAt(f).id !== 15 ? 0 : clamp01(whip(f, BEAT.doorOpens - 2, 6, 0, 0.0) - 0.36 * win(f, BEAT.doorNods, BEAT.doorNods + 7, 3, 3)));

// ---------------- THE PANDA ----------------
/** bow 0..1; sq; lid 0..1; look; brow (one eyebrow) 0..1; mouth; cheek 0..1 (two square cheeks), chew (- 1..1, sideways); tilt, lean (rad) */
export type Panda = { on: boolean; p: V3; bow: number; sq: number; lid: number; look: [number, number]; brow: number; mouth: "smile" | "flat" | "o"; cheek: number; chew: number; tilt: number; lean: number; blush: number };
export const pandaAt = (f: number): Panda => {
  const id = shotAt(f).id, o: Panda = { on: [1, 2, 4, 6, 17, 21, 22].includes(id), p: [...PANDA], bow: 0, sq: 0.008 * Math.sin(f * 0.262), lid: 0.18, look: [0.55, 0], brow: 0, mouth: "smile", cheek: 0, chew: 0, tilt: 0, lean: 0, blush: 0.6 };
  if (id === 1) { o.bow = k1(f, [[0, 0.14], [2, 0.14], [12, 0], [28, 0], [35, 0.42], [45, 0.0]]); o.lid = Math.max(0.16, f > 20 ? smooth(o.bow * 2.6) : 0.3 * smooth(o.bow * 2)); o.look = [0.7, 0.05]; o.sq += 0.02 * win(f, 14, 24, 3, 6); o.mouth = f >= 30 && f < 46 && Math.floor((f - 30) / 4) % 2 === 0 ? "o" : "smile"; o.tilt = 0.03 * Math.sin(f * 0.2); return o; }
  if (id === 2) { o.lid = 0.9 * win(f, 47, 57, 2, 3) + 0.15; o.look = [0, 0.3]; o.mouth = f < 50 ? "o" : "smile"; o.sq += 0.03 * win(f, 46, 56, 2, 5); o.brow = 0; o.tilt = -0.03; return o; }
  if (id === 4) { o.sq = 0; o.lid = 0.12; o.look = [0.75, 0]; o.brow = 0.25 + 0.75 * smooth((f - 119) / 3); o.mouth = "flat"; return o; }
  if (id === 6) { o.sq = 0; o.lid = lidEnv(f, 158, 1, 1, 1) * 0.8 + 0.15; o.look = [0.8, 0]; o.brow = 1; o.mouth = "flat"; return o; }
  if (id === 17) { o.look = [0.7, 0]; o.mouth = f < BEAT.clap ? "o" : "flat"; o.sq += 0.035 * smooth((f - 545) / 4) * (1 - smooth((f - BEAT.clap) / 3)); o.lid = f < BEAT.clap ? 0.1 : f < 562 ? 0.1 + 0.9 * win(f, 555, 561, 2, 2) : 0.5; o.brow = smooth((f - 561) / 4); o.look = [0.75, 0.05]; return o; }
  if (id === 18) { o.look = [0.7, 0]; o.lid = 0.3; o.mouth = "smile"; o.bow = 0.3 * win(f, 590, 604, 4, 6); return o; }
  if (id === 21) { const m = smooth((f - BEAT.looksMeal) / 4), b = smooth((f - BEAT.looksBean) / 4), t = smooth((f - BEAT.thinks) / 5), n = smooth((f - BEAT.nod1 + 2) / 3); o.look = [0.6 * (1 - m) - 0.1 * m + 0.85 * b * (1 - t) - 0.3 * t * (1 - n) + 0.6 * n, 0.95 * m * (1 - b) - 0.9 * t * (1 - n)]; o.lid = 0.15 + 0.2 * m * (1 - b) + 0.7 * lidEnv(f, 687, 1, 1, 1); o.brow = 0.7 * b * (1 - n) + 0.3 * t * (1 - n); o.mouth = n > 0.5 ? "smile" : "flat"; o.tilt = -0.05 * m * (1 - b) + 0.07 * t * (1 - n); o.bow = 0.32 * arc((f - BEAT.nod1) / 7) + 0.4 * arc((f - BEAT.nod2) / 8); o.lid = Math.max(o.lid, 0.9 * smooth(o.bow * 3.4)); return o; }
  if (id === 22) {
    const full = f >= 731 && f < BEAT.gulp + 2; o.bow = k1(f, [[713, 0.1], [716, 0], [719, 0], [725, 0.92], [730, 0.88], [736, 0], [756, 0], [759, 0.72], [761, 0.66], [764, 0.06], [766, 0.06], [768, 0.14]]);
    o.cheek = full ? 1 - 0.0 * f : f < 731 ? 0 : 1 - smooth((f - BEAT.gulp - 2) / 2.5); if (f >= 731 && f < BEAT.gulp) { const c = (f - 736) * 0.92; o.chew = Math.sin(c); o.sq += 0.012 * Math.cos(2 * c); }
    o.look = f < 731 ? [0.3, 0.5] : [0.75 - 0.75 * win(f, 741, 750, 2, 2), 0]; o.lid = f > 758 ? Math.max(0.16, 0.3 * smooth(o.bow * 2) + 0.7 * smooth((o.bow - 0.4) * 2.5)) : Math.max(0.42, smooth(o.bow * 1.8)); if (f >= 736 && f < 757) o.lid = 0.44 + 0.5 * lidEnv(f, 747, 1.5, 1, 1.5); o.mouth = f >= 731 && f < 757 ? "flat" : "smile"; o.sq += -0.05 * win(f, BEAT.gulp - 2, BEAT.gulp + 5, 2, 4); if (f >= 763) o.look = [0.7, 0.05]; o.brow = 0.0; return o;
  }
  return o;
};

// ================================================================ THE KITCHEN ================================================================
/** the belt: its top y, z0 .. z1; the quokka's step; THE ANSWER's place on the belt; the wall of boxes: pitch, size, its z, columns -n .. n, rows */
export const BELT = { y: 0.62, z0: 0.42, z1: 1.12 }, STEP_Y = 0.74, ANS = { x: -0.46, z: 0.72 }, BOXW = { p: 0.94, s: 0.84, z: -3.1, n: 5, rows: 13, y0: 0.42 }, PANEL_Z = -1.35;
/** the frantic beat of the kitchen 0..1 */
export const frenzyAt = (f: number): number => { const id = shotAt(f).id; return id === 8 ? 0.35 + 0.65 * smooth((f - BEAT.plate1) / 5) : id === 9 || id === 10 ? 1 : id === 11 ? 1 - smooth((f - 335) / 5) : 0; };
/** the belt's travel (m) */
export const beltAt = (f: number): number => { const id = shotAt(f).id; return id >= 8 && id <= 10 ? -(f - 193) * 0.028 : -142 * 0.028 - (id === 11 ? 0.06 * (1 - Math.exp(-(f - 335) / 3)) : 0.06); };
/** THE WORD PLATES: x (m on the belt), up 0 = the board lies flat .. 1 = it stands */
export type Plate = { w: "ENJOY" | "YOUR" | "MEAL!"; x: number; up: number };
export const platesAt = (f: number): Plate[] => {
  const id = shotAt(f).id, up = (e: number) => (f < e ? 0 : clamp01(whip(f, e, 5, 0, 0)) + ring(f, e + 5, 0.06, 3, 1));
  if (id === 8) { const run = (e: number, x1: number) => { const u = clamp01((f - e + 14) / 17); return 1.75 + (x1 - 1.75) * (1 - Math.pow(1 - u, 2)); }; return [{ w: "ENJOY", x: run(BEAT.plate1, 0.36) - 0.72 * smooth((f - 209) / 9), up: up(BEAT.plate1 - 1) }, { w: "YOUR", x: run(BEAT.plate2, 0.36), up: up(BEAT.plate2 - 1) }]; }
  if (id === 10) { const u = clamp01((f - 304) / 18); return [{ w: "MEAL!", x: 2.0 - 1.7 * (1 - Math.pow(1 - u, 2)), up: up(BEAT.plate3) }]; }
  return [];
};
/** the display over the belt: which fields are lit 0..1.2, how far the bar has run 0..1 */
export const displayAt = (f: number): { k: [number, number, number]; bar: number } => { const id = shotAt(f).id; if (id !== 10) return { k: [0, 0, 0], bar: 0 }; const m = pop(f, BEAT.plate3 + 3, 4); return { k: [pop(f, 286, 4), pop(f, BEAT.half + 6, 5), m], bar: 0.18 * smooth((f - 285) / 4) + 0.32 * smooth((f - BEAT.half) / 5) + 0.5 * smooth((f - BEAT.plate3 - 1) / 5) }; };
/** THE ANSWER: a square stack, slab by slab (0 = not there; u = its flight 0..1), then the board on top; the lid; it leaves */
export const SLABS: [number, string, string, number][] = [[BEAT.slab1, "#d8a03c", "#ffd878", 0.1], [BEAT.slab2, "#c02a34", "#ff6a50", 0.09], [BEAT.slab3, "#2a9a7c", "#6ae0b4", 0.09], [BEAT.slab4, "#e8c890", "#fff2cc", 0.09], [BEAT.slabTop, "#d8701c", "#ffc04a", 0.1]];
export const slabAt = (f: number, i: number): { on: boolean; x: number; y: number; rz: number; sq: number } => {
  const id = shotAt(f).id, e = SLABS[i][0], y0 = SLABS.slice(0, i).reduce((a, s) => a + s[3], 0); if (id === 10) { const s = sendAt(f); return { on: true, x: s.x, y: y0 * s.k, rz: 0, sq: s.k - 1 }; } if (id !== 9) return { on: false, x: 0, y: 0, rz: 0, sq: 0 };
  const n = 9, u = (f - e + n) / n; if (u <= 0) return { on: false, x: 0, y: 0, rz: 0, sq: 0 }; const v = clamp01(u); return { on: true, x: -1.25 * (1 - v), y: y0 + 0.62 * Math.sin(Math.PI * (0.32 + 0.68 * v)) * (v < 1 ? 1 : 0), rz: 0.5 * (1 - v), sq: ring(f, e, -0.45, 2.6, 1.1) + (u > 1 ? 0.12 * SLABS.slice(i + 1).reduce((a, s) => a + ring(f, s[0], -1, 2.6, 1.1), 0) : 0) };
};
/** the answer leaves the kitchen (m to the right); k = pressed flat under its lid */
export const sendAt = (f: number): { x: number; k: number; board: number; lid: number } => ({ x: f < BEAT.send ? 0.07 * smooth((f - BEAT.send + 4) / 4) : 0.07 - 0.05 * (f - BEAT.send + 1) ** 2.1, k: 1, board: f < BEAT.answer - 1 ? 0 : f < BEAT.sendLid - 4 ? clamp01(whip(f, BEAT.answer - 1, 5, 0, 0)) + ring(f, BEAT.answer + 4, 0.08, 3, 1) : 1 - smooth((f - BEAT.sendLid + 4) / 3), lid: smooth((f - BEAT.sendLid + 1) / 4) });
/** the pans hop [height m] (i = 0 .. 2) */
export const panAt = (f: number, i: number): number => { const id = shotAt(f).id, F0 = frenzyAt(f); if (id === 11) return 0.1 * (1 - smooth((f - 335) / 4)) * Math.abs(Math.sin(f * 0.7 + i)) + (i === 2 ? 0.16 * arc((f - BEAT.lastPan) / 8) + 0.03 * arc((f - BEAT.lastPan - 8) / 4) : 0); return F0 * 0.13 * Math.abs(Math.sin(f * 0.42 + i * 1.9)); };
/** THE BACK WALL slides sideways as one piece 0..1 */
export const wallAt = (f: number): number => { const id = shotAt(f).id; if (id === 12) return f < BEAT.slide - 5 ? 0 : f < BEAT.slide ? -0.006 * smooth((f - BEAT.slide + 5) / 4) : smooth((f - BEAT.slide) / (BEAT.slid - BEAT.slide)) + ring(f, BEAT.slid, 0.006, 3, 1.2); return id >= 13 ? 1 : 0; };
/** the light of box row r 0..1.15 */
export const litRow = (f: number, r: number): number => { const id = shotAt(f).id; if (id > 12) return 1; if (id !== 12) return 0; return pop(f, BEAT.lit0 + r * ((BEAT.litN - BEAT.lit0) / 9), 5); };
/** what stands on box (column i, row r) */
export type Say = "THANKS!" | "BYE!" | "YOU TOO!";
export const kindOf = (i: number, r: number): Say => (["THANKS!", "YOU TOO!", "BYE!"] as Say[])[(((i + 2 * r) % 3) + 3) % 3];
/** THE BOX he grabs: its column + row, its flight 0..1 (in the wall -> on the belt); p (kitchen metres), rz, sq */
export const GRAB = { i: 1, r: 0 };
export const boxAt = (f: number): { on: boolean; p: V3; rz: number; sq: number; home: boolean; stamp: number } => {
  const id = shotAt(f).id, H: V3 = [GRAB.i * BOXW.p, BOXW.y0 + GRAB.r * BOXW.p, BOXW.z], Z: V3 = [0.52, STEP_Y, 0.0]; if (id < 13) return { on: false, p: H, rz: 0, sq: 0, home: true, stamp: 0 };
  if (id === 13) { const a = f - BEAT.boxOut; if (a < 0) return { on: true, p: at(H, 0.02 * Math.sin(f * 2.4) * smooth((f - 446) / 3) * (f > 445 ? 1 : 0), 0, 0), rz: 0, sq: 0, home: f < 446, stamp: 0 }; const u = clamp01(a / 25), e = 0.6 * u + 0.4 * smooth(u); return { on: true, p: [H[0] + (Z[0] - H[0]) * e, H[1] + (Z[1] - H[1]) * e + 1.05 * Math.sin(Math.PI * Math.pow(e, 0.85)), H[2] + (Z[2] - H[2]) * e], rz: 0.34 * Math.sin(u * 9.4) * (1 - u) ** 0.6, sq: ring(f, BEAT.boxOut + 25, -0.16, 3, 1.0), home: false, stamp: 0 }; }
  const st = f < BEAT.stamp - 4 ? 0 : clamp01((f - BEAT.stamp + 4) / 4); return { on: true, p: at(Z, 0, 0.0 + 0.07 * arc((f - BEAT.stamp - 1) / 6), 0), rz: 0, sq: ring(f, BEAT.boxOn - 1, -0.13, 4, 0.9) + ring(f, BEAT.stamp, -0.12, 3, 1.0), home: false, stamp: st };
};
/** THE QUOKKA: always grinning. p (kitchen metres), hop, sq, look, lid, brow, turn, wild 0..1 (big eyes), arms 0..1 up, tilt */
export type Quokka = { on: boolean; p: V3; hop: number; sq: number; look: [number, number]; lid: number; brow: number; wild: number; arm: number; tilt: number; happy: number; turn: number };
export const quokkaAt = (f: number): Quokka => {
  const id = shotAt(f).id, F0 = frenzyAt(f), o: Quokka = { on: id >= 8 && id <= 14, p: [0, STEP_Y, 0], hop: 0, sq: 0, look: [0, 0], lid: 0, brow: 0.3, wild: 0, arm: 0, tilt: 0, happy: 0, turn: 0 }, bz = Math.abs(Math.sin((f * Math.PI) / 6));
  const mad = (k: number) => { o.hop = 0.055 * k * bz; o.sq = k * (0.05 * bz - 0.035); o.tilt = 0.07 * k * Math.sin((f * Math.PI) / 12); o.arm = 0.35 * k + 0.35 * k * bz; };
  if (id === 8) { o.p[0] = 0; mad(F0); const s = smooth((f - BEAT.plate1 - 1) / 3), g = win(f, 212, 219, 2, 2); o.wild = 0.3 + 0.7 * s; o.look = [k1(f, [[193, 0.2], [197, 0.9], [208, 0.8], [212, -0.7], [215, -0.6], [218, 0.8], [228, 0.7], [232, 0]]), k1(f, [[193, 0], [197, 0.5], [208, 0.4], [214, -0.2], [220, 0.5], [234, 0]])]; o.brow = 0.4 + 0.6 * s; o.turn = 0.3 * o.look[0]; o.hop += 0.16 * arc((f - BEAT.plate1 - 1) / 9) + 0.2 * arc((f - BEAT.ding) / 9); o.sq += -0.1 * win(f, BEAT.ding - 5, BEAT.ding + 1, 3, 1) + ring(f, BEAT.ding + 9, -0.1, 3, 0.9); void g; return o; }
  if (id === 9) { o.p[0] = 0.36; mad(1); o.wild = 1; o.look = [-0.75, k1(f, [[244, -0.1], [280, 0.3]])]; o.turn = -0.35; for (const s of SLABS) o.hop += 0.11 * arc((f - s[0] + 5) / 9); o.brow = 1; return o; }
  if (id === 10) { const s = f >= BEAT.send - 5 && f < BEAT.send + 4 ? 1 : 0; o.p[0] = 0.34; mad(f < 300 ? 0.8 : 0.35); o.wild = 0.7; o.look = [k1(f, [[285, -0.8], [292, 0], [303, 0], [306, -0.8], [317, -0.9], [320, 0.5], [326, 0], [331, 0]]), k1(f, [[285, 0.2], [292, 0], [319, 0.2], [322, 0.8], [329, 0.8], [331, 0]])]; o.turn = 0.3 * o.look[0]; o.happy = win(f, 293, 303, 2, 2) > 0.5 ? 1 : 0; o.sq += -0.09 * win(f, BEAT.send - 6, BEAT.send + 1, 4, 1) * s; o.hop += 0.15 * arc((f - BEAT.send) / 8); o.brow = 0.5 + 0.6 * smooth((f - 330) / 2); return o; }
  if (id === 11) { const k = 1 - smooth((f - 335) / 4); mad(k); o.wild = 0.5 * k; o.look = [k1(f, [[335, 0], [343, 0], [346, -0.9], [351, -0.9], [354, 0.95], [361, 0.95], [364, 0]]), k1(f, [[335, 0], [352, 0], [356, -0.3], [364, 0]])]; o.sq += 0.008 * Math.sin(f * 0.25); o.lid = lidEnv(f, 341, 1, 1, 1); o.brow = 0.2 + 0.9 * smooth((f - BEAT.grin) / 4); o.tilt += 0.09 * smooth((f - BEAT.grin) / 5); o.sq += 0.05 * ring(f, BEAT.grin, 1, 5, 0.7); return o; }
  if (id === 12) { const n = arc((f - BEAT.nod) / 9) + arc((f - 393) / 7); o.tilt = 0.09 * (1 - smooth((f - 380) / 5)) - 0.12 * n; o.look = [k1(f, [[377, 0], [383, 0.8], [394, 0.8], [399, 0], [404, 0], [409, -0.6], [414, -0.6], [418, 0]]), k1(f, [[377, 0], [383, -0.5], [394, -0.5], [399, 0]])]; o.brow = 0.6 + 0.5 * smooth((f - 416) / 4); o.sq = 0.01 * Math.sin(f * 0.26) + ring(f, BEAT.slid, -0.05, 4, 0.9); o.hop = 0.03 * arc((f - BEAT.slid) / 6) + 0.12 * arc((f - 420) / 9); o.arm = 0.8 * win(f, 408, 432, 5, 6); o.happy = f > 419 && f < 431 ? 1 : 0; return o; }
  if (id === 13) { o.p[0] = -0.46; const b = win(f, 443, 455, 5, 5); o.look = [k1(f, [[436, 0], [456, 0], [459, 0.8], [466, 0.8], [472, 0.6]]), k1(f, [[436, 0], [456, 0], [459, -0.7], [466, -0.6], [473, 0.5]])]; o.tilt = 0.06 * Math.sin((f - 436) * 0.3) * (1 - b) - 0.1 * win(f, 450, 458, 2, 5); o.sq = -0.1 * win(f, 442, 450, 5, 1.5) + 0.06 * win(f, 449, 458, 2, 6) + 0.01 * Math.sin(f * 0.26); o.hop = 0.14 * arc((f - 449) / 8); o.arm = 0.9 * win(f, 448, 462, 2, 8); o.brow = 0.6; o.wild = 0.3 * win(f, 457, 474, 2, 2); return o; }
  if (id === 14) { o.p[0] = -0.46; o.look = [k1(f, [[477, 0.8], [482, 0.8], [485, 0], [492, 0]]), k1(f, [[477, 0.4], [485, 0]])]; o.sq = ring(f, BEAT.boxOn, -0.07, 4, 0.9) + ring(f, BEAT.stamp, 0.06, 4, 0.9); o.hop = 0.05 * arc((f - BEAT.boxOn) / 6) + 0.07 * arc((f - BEAT.stamp - 1) / 7); o.happy = f >= BEAT.stamp ? 1 : 0; o.brow = 0.8; o.tilt = 0.05 * smooth((f - 485) / 4); return o; }
  return o;
};

// ================================================================ THE RACE ================================================================
/** the start line (z), the finish (z), the two lanes (x) */
export const RACE = { start: -8.2, finish: 0, mx: -0.5, bx: 0.56 };
/** MOUTH + BRAIN: p (track metres), sq, lean (rad), look, lid, buzz */
export type Racer = { p: V3; sq: number; lean: number; look: [number, number]; lid: number; hop: number; happy: number };
export const racerAt = (w: "mouth" | "brain", f: number): Racer => {
  const id = shotAt(f).id, o: Racer = { p: [w === "mouth" ? RACE.mx : RACE.bx, 0, RACE.start], sq: 0.008 * Math.sin(f * 0.25), lean: 0, look: [0, 0], lid: 0, hop: 0, happy: 0 };
  if (w === "brain") { if (id === 19) { o.lid = 0.45 + 0.55 * lidEnv(f, 628, 2, 2, 2); o.look = [k1(f, [[608, 0], [620, 0], [625, -0.7], [636, -0.7], [641, -0.7]]), 0]; } else { o.lid = 0.45 + 0.5 * lidEnv(f, BEAT.blink, 2, 1, 2); o.hop = 0; o.sq += 0; } return o; }
  if (id === 19) { const r = win(f, BEAT.rev, BEAT.go + 1, 3, 1); o.sq += -0.09 * smooth((f - 626) / 6) * (f < BEAT.go ? 1 : 0) + 0.014 * Math.sin(f * 2.5) * r; o.p[0] += 0.008 * Math.sin(f * 2.9) * r; o.look = [k1(f, [[608, 0.7], [614, 0], [644, 0]]), 0]; o.happy = f > 616 && f < 626 ? 1 : 0; const g = f - BEAT.go; if (g > 0) { const u = Math.min(1, g / 10); o.p[2] += 1.35 * u ** 1.7; o.p[0] += 0.2 * u; o.sq = 0.05; } else o.p[2] -= 0.16 * smooth((f - 626) / 7); return o; }
  if (id === 20) { const u = clamp01((f - 644) / 8), e = 1 - (1 - u) ** 2.2; o.p = [RACE.mx + 0.28 * e, 0, -4.4 + 5.0 * e]; o.sq = 0.05 * (1 - u) + ring(f, 652, -0.1, 4, 0.9); o.hop = 0.1 * arc((f - 656) / 7); o.happy = f > 653 ? 1 : 0; o.look = [0, 0]; } return o;
};
/** the start lamps (3) */
export const lampRace = (f: number, i: number): number => (shotAt(f).id === 20 ? 1 : pop(f, 616 + i * 6, 3));

// ================================================================ THE CAST ================================================================
export type Folk = "bean" | "v1" | "v2" | "v3" | "v4" | "v5";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean", "v1", "v2", "v3", "v4", "v5"], ALL: Who[] = [...FOLKS];
export const VIS: Folk[] = ["v1", "v2", "v3", "v4", "v5"];
export const SIZE: Record<Who, number> = { bean: 1, v1: 1, v2: 1.02, v3: 0.98, v4: 1.03, v5: 1 };
export const partOf = (_w: Who, _id: number): "all" | "car" | "head" => "all";
/** where the guests stand (always the same places) */
export const VP: Record<string, V3> = { v1: [-2.75, 0.4, -3.3], v2: [1.3, 0.4, -3.1], v3: [-0.36, 0.4, -4.0], v4: [1.45, 0.95, -5.5], v5: [-2.35, 0.95, -5.7] };
/** the choir of shot 18 (metres from HALL): two in front, two higher up behind */
export const CHOIR: Record<string, V3> = { v1: [-0.86, 0.12, -1.8], v2: [0.86, 0.12, -1.8], v5: [0, -50, 0], v3: [-0.54, 0.86, -3.4], v4: [0.54, 0.86, -3.4] };
/** who can be seen in a shot (the others stand outside the picture) */
export const inShot = (id: number): Who[] => ({ 1: ["bean", "v3"], 2: [], 3: ["bean"], 4: ["bean", ...VIS], 5: ["bean"], 6: ["bean", "v2", "v3", "v4", "v5"], 7: ["bean"], 15: ["bean"], 16: ["bean", "v2"], 17: ["bean"], 18: ["bean", "v1", "v2", "v3", "v4"], 21: ["bean"], 22: ["bean", "v3"] } as Record<number, Who[]>)[id] ?? [];
/** both walk off the same way (m) */
export const walkX = (u: number) => 1.35 * u * u * (2 - u);
/** where everybody stands at frame f (undefined = not in this picture) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const s = shotAt(f), id = s.id; if (!inShot(id).includes(w)) return undefined; const O = originOf(s.place);
  if (id === 16) { const u = clamp01((f - BEAT.sameWay) / 14), x = walkX(u); return at(O, (w === "bean" ? -0.38 : 0.45) + x, 0, 0); }
  if (w === "bean") return id === 15 ? at(O, -0.44, 0, 0.35) : [...O];
  if (id === 18) return at(O, ...CHOIR[w]);
  const p = VP[w]; return [p[0], p[1], p[2]];
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who; f: number; h: number; n: number; an: number; sq: number };
export const HOPS: HopDef[] = [{ w: "bean", f: 2, h: 0.05, n: 7, an: 0, sq: 0.08 }];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  { f: 0, kick: 0, id: "LIDOPEN", in: [1] }, { f: BEAT.lidLands, kick: 0.25, id: "lidlands", in: [1] }, { f: BEAT.meal, kick: 0.9, id: "MEAL", in: [2] }, { f: BEAT.you, kick: 1.3, id: "YOU", in: [3] }, { f: BEAT.too, kick: 1.6, id: "TOO", in: [3] }, { f: BEAT.fall1 + 5, kick: 0.7, id: "boardfalls1", in: [5] }, { f: BEAT.fall2 + 5, kick: 0.9, id: "boardfalls2", in: [5] }, { f: BEAT.lampLands, kick: 0.35, id: "lanternfalls", in: [5] },
  ...[BEAT.row1, BEAT.row2, BEAT.row3, BEAT.row4].map((f, i) => ({ f, kick: 0.3, id: "lanterns" + (i + 1), in: [6] })), { f: BEAT.hatchUp + 4, kick: 0.4, id: "HATCH", in: [7] },
  { f: BEAT.plate1 + 4, kick: 0.5, id: "plateENJOY", in: [8] }, { f: BEAT.plate2 + 4, kick: 0.4, id: "plateYOUR", in: [8] }, { f: BEAT.ding + 9, kick: 0.6, id: "ding", in: [8] }, ...SLABS.map((s, i) => ({ f: s[0], kick: 0.45 + 0.08 * i, id: "slab" + (i + 1), in: [9] })), { f: BEAT.answer + 3, kick: 0.8, id: "ANSWER", in: [10] }, { f: BEAT.sendLid + 3, kick: 0.5, id: "answerlid", in: [10] }, { f: BEAT.send, kick: 1.0, id: "SEND", in: [10] }, { f: BEAT.plate3 + 4, kick: 0.4, id: "plateMEAL", in: [10] },
  { f: BEAT.dark, kick: 0.7, id: "LIGHTSOUT", in: [11] }, { f: BEAT.lastPan + 8, kick: 0.3, id: "lastpan", in: [11] }, { f: BEAT.slid, kick: 1.3, id: "WALL", in: [12] }, { f: BEAT.boxOut, kick: 0.6, id: "BOXOUT", in: [13] }, { f: BEAT.boxOn, kick: 1.0, id: "BOXLANDS", in: [14] }, { f: BEAT.stamp, kick: 1.2, id: "STAMP", in: [14] },
  { f: BEAT.doorOpens + 3, kick: 0.3, id: "door", in: [15] }, { f: BEAT.clap + 2, kick: 1.0, id: "LIDCLAP", in: [17] }, { f: BEAT.go, kick: 0.8, id: "GO", in: [19] }, { f: BEAT.finish + 3, kick: 1.4, id: "FINISH", in: [20] }, { f: BEAT.lidDown, kick: 0.6, id: "LIDDOWN", in: [22] }, { f: BEAT.lidUp, kick: 0.4, id: "LIDUP", in: [22] }, { f: BEAT.lidNextDown, kick: 0.4, id: "NEXTLID", in: [22] },
];
/** the pools of light (contract of the material kit): none */
export const spotsAt = (_f: number): { s: [number, number, number, number][]; dim: V3 } => ({ s: [], dim: [1, 1, 1] });
/** how dark a figure stands (0 = in the light .. 1) */
export const shadeOf = (_w: Who, f: number): number => 0.22 * duskAt(f);
/** the slow clock 0..1 over the loop */
export const loopT = (f: number) => loopF(f) / TOTAL;

// ---------------- THE SPEECH BOARDS of the real-life gags: the very boxes of the wall as square signs with a tail ----------------
/** x, y = the middle on the screen (0..1), w = its width (of the frame), k = its scale, tx, ty = where its tail points (screen) */
export type SayS = { key: string; t: Say; x: number; y: number; w: number; k: number; tx: number; ty: number };
export const saysAt = (f: number): SayS[] => {
  const id = shotAt(f).id, on = (e: number) => pop(f, e, 5);
  if (id === 15) return [{ key: "a", t: "THANKS!", x: 0.53, y: 0.225, w: 0.7, k: on(504), tx: 0.3, ty: 0.36 }];
  if (id === 16) return [{ key: "a", t: "BYE!", x: 0.5, y: 0.225, w: 0.56, k: on(525), tx: 0.3, ty: 0.36 }];
  if (id === 17) return [{ key: "a", t: "YOU TOO!", x: 0.52, y: 0.215, w: 0.76, k: on(545), tx: 0.7, ty: 0.34 }];
  if (id === 18) return ALLSAY.map((q, i) => ({ key: "g" + i, t: "YOU TOO!" as Say, x: q[0], y: q[1], w: q[2], k: on([BEAT.all1, BEAT.all2, BEAT.all3, BEAT.all4][i]), tx: q[3], ty: q[4] }));
  return [];
};
/** everybody says it: the four boards over the guests (screen x, y, w, tail x, y) */
const ALLSAY: number[][] = [[0.155, 0.338, 0.25, 0.17, 0.395], [0.845, 0.338, 0.25, 0.83, 0.395], [0.3, 0.2, 0.36, 0.34, 0.27], [0.7, 0.2, 0.36, 0.66, 0.27]];

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); cross 0..1; wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); shR / shL = one shoulder up (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (inner brows up, px); eyeK (the eyes GROW), pupil (1 = normal); wet = big wet shining eyes 0..1; lR / lL = the legs [foot out along x, foot up] (m); spin = turning round himself (rad); phones 0 / 1 = the headphones are on his head; hatY / hatX (m), hatR (rad) = the headphones off his head;
 *  blow 0..1 = the storm in the hair, wind = its side (- 1 to screen-left, + 1 to the right), fl = its flutter clock */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatch: number; hush: number; hatY: number; hatX: number; hatR: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.7, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatch: 0, hush: 0, hatY: 0, hatX: 0, hatR: 0, ...o });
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
const beanAct = (f: number): Pose => {
  const p = placeOf("bean", f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id; o.sq = 0.006 * Math.sin(f * 0.262); o.blush = 0.9;
  if (id === 1) { // the smell of it: his hair flies up, the eyes get as big as plates
    const g = Math.exp(-f / 6); o.turn = -0.36 + 0.02 * Math.sin(f * 0.3); o.look = [T(f, [[0, -0.85], [12, -0.85], [16, -0.75], [27, -0.75], [30, -0.85]]), T(f, [[0, 0.55], [12, 0.55], [16, -0.15], [27, -0.15], [30, 0.5]])]; o.eyeK = 0.55 + 0.45 * g; o.wet = 1; o.pupil = 1.18; o.brow = 11 + 5 * g; o.mouth = "grin"; o.mk = 0.75 + 0.3 * g; o.sq += 0.05 * g + 0.012 * Math.sin(f * 0.52); o.blush = 1.2; o.pitch = -0.1 * g; o.tilt = 0.04 * Math.sin(f * 0.26); o.aR = o.aL = [0.03 * g, 0.03 * g]; return o;
  }
  if (id === 3) { // breath ... chest ... YOU ... TOO!
    const b = smooth((f - 66) / 14), an = win(f, 87, 93, 4, 1), y = f >= BEAT.you - 1, z = f >= BEAT.too - 1; if (!y) { o.sq += 0.05 * b - 0.12 * an; o.pitch = -0.2 * b + 0.32 * an; o.cheek = 0.75 * b; o.mouth = b > 0.3 ? "smile" : "grin"; o.mk = 0.6; lids(o, 0.96 * smooth((f - 70) / 4) * (1 - 0) ); o.brow = 6 + 8 * b; o.shrug = 0.025 * b; o.tilt = 0.05 * Math.sin((f - 63) * 0.2) * b; o.blush = 1.1; if (f < 70) { o.look = [-0.2, 0]; } return o; }
    const g = f - (z ? BEAT.too : BEAT.you); o.mouth = "grin"; o.mk = z ? 1.2 : 0.95; o.happy = z && g > 3 && g < 12 ? 1 : 0; o.sq += (z ? 0.1 : 0.06) * Math.exp(-g / 6) + ring(f, z ? BEAT.too : BEAT.you, 0.05, 4, 1.0); o.pitch = -0.16 - 0.06 * Math.exp(-g / 5); o.eyeK = 0.35; o.brow = 13; o.blush = 1.3; o.hop = 0.03 * arc(g / 6); o.tilt = z ? 0.07 * smooth(g / 4) : -0.04; o.cheek = 0.3; o.aR = o.aL = [0.02, 0.015]; return o;
  }
  if (id === 4) { // nothing moves but his eyes
    o.sq = 0; o.mouth = "grin"; o.mk = 1.1; o.brow = 12; o.tilt = 0.07; o.pitch = -0.14; o.eyeK = 0.35; o.blush = 1.2; o.look = [T(f, [[113, 0], [116, 0], [118, -0.95], [121, -0.95], [123, 0.95], [126, 0.95], [128, 0.2]]), 0]; o.pupil = 0.85; return o;
  }
  if (id === 5) { // WHY?!
    const g = f - BEAT.why, c = smooth((g + 0.5) / 3), s = smooth((f - 137) / 7); o.mouth = c > 0.5 ? "wobble" : "grin"; o.mk = 1; o.brow = 13 - 3 * s; o.worry = 15 * c; o.eyeK = 0.95 * c - 0.35 * s; o.pupil = 1 - 0.42 * c + 0.2 * s; o.blush = 1.6; o.sq += 0.05 * c * Math.exp(-g / 5) - 0.1 * s; o.shrug = 0.055 * s; o.neck = -0.035 * s; o.pitch = -0.1 * c + 0.18 * s; o.tilt = 0.07 * (1 - c) + 0.014 * Math.sin(f * 2.4) * c; o.look = [T(f, [[129, 0], [137, 0], [140, -0.7], [144, -0.7], [147, 0]]), 0.2 * s]; return o;
  }
  if (id === 6) { const u = smooth((f - 153) / 5); o.sq = -0.05; o.shrug = 0.045; o.neck = -0.025; o.worry = 11; o.brow = 7; o.mouth = "crook"; o.mk = 1; o.blush = 1.3; o.eyeK = 0.35 + 0.2 * u; o.look = [T(f, [[150, 0], [153, 0.35], [163, 0.2], [170, -0.5], [176, 0.5]]), -0.95 * u]; o.pitch = -0.2 * u; o.pupil = 0.9; return o; }
  if (id === 7) { o.spin = Math.PI; o.hatch = hatchAt(f); o.sq = 0; return o; }
  if (id === 15) { const b = arc((f - 504) / 10); o.turn = 0.4; o.look = [0.75, 0.1]; o.pitch = 0.55 * b - 0.05; o.sq += -0.07 * b + 0.03 * smooth((f - 514) / 3); o.lean = 0.07 * b; o.mouth = "grin"; o.mk = 0.9; o.happy = f < 514 ? 1 : 0; o.brow = 9; o.eyeK = 0.2; o.lidL = 0; if (f >= 518) { o.mouth = "half"; o.bR = 7; o.look = [0.8, 0]; } o.blush = 1.1; return o; }
  if (id === 16 || id === 0) { const w = f >= BEAT.sameWay; o.turn = f < 529 ? 0.4 : 0.42; o.look = [0.7, 0]; o.mouth = f < 531 ? "grin" : f < BEAT.notice ? "smile" : "wobble"; o.mk = 0.85; o.brow = 8; if (w) { o.hop = 0.035 * Math.abs(Math.sin(((f - BEAT.sameWay) * Math.PI) / 6)); o.lean = 0.04; o.aR = [0.02, 0.012 * (1 + Math.sin(f * 0.52))]; o.aL = [0.02, 0.012 * (1 - Math.sin(f * 0.52))]; } if (f >= BEAT.notice) { o.eyeK = 0.5; o.pupil = 0.8; o.look = [f < 542 ? 0.9 : -0.3, -0.1]; o.worry = 9; o.blush = 1.4; } return o; }
  if (id === 17) { const r = smooth((f - BEAT.regret) / 4), g = Math.exp(-(f - 545) / 6); o.turn = -0.3 * (1 - 0.3 * r); o.look = [T(f, [[545, -0.8], [558, -0.8], [561, -0.8], [566, 0.7]]), 0]; o.mouth = r > 0.5 ? "crook" : "grin"; o.mk = 1; o.sq += 0.07 * g - 0.07 * r; o.brow = 11 - 2 * r; o.worry = 13 * r; o.eyeK = 0.3 + 0.35 * r; o.pupil = 1 - 0.25 * r; o.blush = 1 + 0.6 * r; o.shrug = 0.05 * r; o.neck = -0.025 * r; o.happy = f > 547 && f < 554 ? 1 : 0; return o; }
  if (id === 18) { const l = f >= BEAT.all1, s = smooth((f - BEAT.smile) / 5); o.look = [T(f, [[572, 0], [580, 0], [583, -0.85], [586, -0.7], [589, 0.85], [594, 0.7], [598, 0]]), T(f, [[572, 0.3], [580, 0], [583, -0.4], [594, -0.5], [598, 0]])]; o.turn = 0.32 * o.look[0]; o.worry = 11 * (1 - s); o.brow = 6 + 5 * s; o.mouth = s > 0.5 ? "grin" : l ? "flat" : "crook"; o.mk = 0.8; o.eyeK = (l ? 0.45 : 0.1) * (1 - 0.6 * s); o.shrug = 0.04 * (1 - s); o.sq += -0.04 * (1 - s) + ring(f, BEAT.smile + 2, 0.04, 5, 0.7); o.blush = 1.2; o.happy = f > 598 ? 1 : 0; return o; }
  if (id === 21) { const n = smooth((f - BEAT.nod1) / 4); o.turn = T(f, [[667, 0], [672, -0.3], [689, -0.32], [694, 0], [701, 0], [705, -0.35]]); o.look = [T(f, [[667, 0], [672, -0.8], [689, -0.8], [694, 0], [701, 0], [705, -0.85]]), T(f, [[667, 0], [672, 0], [676, 0.35], [682, -0.05]])]; o.brow = 6 + 5 * n; o.worry = 7 + 4 * n; o.mouth = n > 0.5 ? "flat" : f < 692 ? "crook" : "smile"; o.mk = 0.8; o.eyeK = 0.12 + 0.4 * n; o.tilt = 0.05 * Math.sin((f - 667) * 0.13); o.shrug = 0.018; o.blush = 1.1; return o; }
  if (id === 22) { // he watches his dinner go
    const e = f >= BEAT.empty + 1, d = smooth((f - 742) / 4), w = smooth((f - 757) / 5); o.turn = T(f, [[713, -0.36], [738, -0.36], [742, 0], [752, 0], [757, -0.36], [768, -0.38]]); o.look = [T(f, [[713, -0.85], [739, -0.85], [743, 0], [751, 0], [756, -0.85]]), T(f, [[713, 0.35], [724, 0.45], [733, 0.35], [736, 0.6], [738, 0.1], [742, 0], [751, 0], [757, 0.5], [768, 0.55]])]; o.brow = f < 721 ? 9 : e ? 14 - 18 * d + 15 * w : 6; o.worry = e ? 6 * (1 - d) : 5; o.eyeK = (e ? 0.95 * (1 - d) : 0.3 + 0.2 * win(f, 723, 733, 1, 2)) + 0.98 * w; o.pupil = e ? 0.68 + 0.32 * d + 0.18 * w : 0.9; o.mouth = w > 0.4 ? "grin" : "flat"; o.mk = w > 0.4 ? 1.02 * w : 0.9; lids(o, 0.46 * d * (1 - w)); o.wet = w; o.sq += (e ? ring(f, BEAT.empty + 1, 0.05, 4, 1) : 0) - 0.03 * d * (1 - w) + 0.045 * w; o.blush = 0.9 + 0.3 * w; o.shrug = 0.0; o.pitch = -0.08 * w; return o; }
  return o;
};
/** THE GUESTS: they live quietly; in the total stop they stand mid-turn like photographs; later every one of them has said it, too */
const visAct = (w: Folk, f: number): Pose => {
  const p = placeOf(w, f); if (!p) return OFF; const o = P0(p), id = shotAt(f).id, i = VIS.indexOf(w), sd = p[0] < -0.3 ? 1 : -1; o.sq = 0.012 * Math.sin(f * 0.262 + i * 1.7); o.look = [0.3 * sd, 0]; o.brow = 4; o.mouth = "smile"; o.blush = 0.7; o.tilt = 0.03 * Math.sin(f * 0.13 + i * 2);
  if (id === 4 || id === 5 || id === 6) { // mid-turn, mid-hop, mid-sentence
    o.sq = [0.03, -0.05, 0.02, 0.05, -0.02][i]; o.turn = 0.42 * sd; o.look = [0.92 * sd * (id === 6 ? 0.8 : 1), 0.1]; o.eyeK = 0.7; o.pupil = 0.78; o.brow = 13; o.mouth = "o"; o.mk = [0.5, 0.3, 0.6, 0.35, 0.5][i]; o.tilt = [0.16, -0.12, 0.05, 0.14, -0.15][i]; o.lean = [0.1, -0.13, 0.04, 0.0, 0.1][i]; o.hop = w === "v5" ? 0.17 : 0; o.fly = w === "v5" ? 1 : 0; o.shrug = 0.02; return o; }
  if (id === 16) { const g = f >= BEAT.sameWay; o.turn = f < 529 ? -0.42 : 0.4 * smooth((f - 528) / 3); o.look = [f < 529 ? -0.7 : 0.7, 0]; o.mouth = f < 531 ? "grin" : f < BEAT.notice + 1 ? "smile" : "flat"; o.mk = 0.8; o.brow = 8; if (g) { o.hop = 0.035 * Math.abs(Math.sin(((f - BEAT.sameWay) * Math.PI) / 6)); o.lean = 0.04; } if (f > BEAT.notice) { o.look = [-0.95, 0]; o.eyeK = 0.45; o.brow = 11; o.turn = 0.25; o.pupil = 0.85; } return o; }
  if (id === 18) { const e = [BEAT.all1, BEAT.all2, BEAT.all3, BEAT.all4, 999][i], g = f - e; o.look = [0.4 * sd, 0]; if (g >= -1) { o.mouth = "grin"; o.mk = 0.9; o.happy = g > 2 && g < 14 ? 1 : 0; o.hop = 0.07 * arc(g / 8); o.sq += ring(f, e + 8, -0.05, 3, 0.9); o.shrug = 0.02; o.blush = 1.2; } return o; }
  if (id === 22) { const e = f > BEAT.empty + 2 && f < 758; o.look = [-0.5, e ? 0.3 : 0.1]; o.eyeK = e ? 0.6 : 0; o.brow = e ? 12 : 4; o.mouth = e ? "o" : "smile"; o.mk = e ? 0.35 : 0.7; o.turn = -0.15; return o; }
  if (id === 1) { o.look = [-0.4, 0.1]; o.turn = -0.15; }
  return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [577, 675, 698], v3: [22, 716], v1: [576], v2: [575] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : visAct(who, f); if (!o.on) return o;
  for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n); if (f < a || f >= b) continue; const q = hopA(f, h.f, h.h, h.n, h.an, h.sq); o.hop += q.y; o.sq += 0.72 * q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(f, p, 1, 1, 1); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  return o;
};

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.47, 0.198, 0.052], TELL_SCR: [number, number, number] = [0.5, 0.8, 0.054];
export const BUB_WIN: [number, number] = [BEAT.bubble - 4, BEAT.table], TELL_WIN: [number, number] = [BEAT.tell - 3, BEAT.labelsOff + 2];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], BEAT.bubble + 4, BEAT.table - 3, 3);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, BEAT.tell + 4, BEAT.labelsOff - 3, 4), bob: f > 706 && f < 730 ? Math.abs(Math.sin(((f - 706) / 8) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const YO_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  turq: "#14b8b4", turqDk: "#0f929e", mustard: "#f0b429", plum: "#7a2f8e", plumDk: "#4a1866", green: "#1f9a5c", greenDk: "#0e5a48", yellow: "#ffd23c",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};
/** the three ready-made answers: box colour (dark, light), letters */
export const SAYC: Record<Say, [string, string, string]> = { "THANKS!": ["#0e8f86", "#38d8b8", "#103a4a"], "BYE!": ["#c83a5a", "#ff7f7a", "#4a1238"], "YOU TOO!": ["#e8941c", "#ffd848", "#4a1a5a"] };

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
const X = (x: number, y = 0, z = 0): V3 => [x, y, z], K = (x: number, y: number, z: number): V3 => at(KIT, x, y, z), R = (x: number, y: number, z: number): V3 => at(TRK, x, y, z);
const CAM1 = (f: number, w: number, ease?: CK["ease"]) => FR(f, X(0), w, 0.5, 40, 0, { cy: 1.2, sx: 0.227, ease });
export const CAMS: Record<number, CK[]> = {
  1: [CAM1(0, 1.5), CAM1(46, 1.46, "push")],
  2: [FR(46, X(-0.7), 1.4, 0.415, 40, 0, { cy: 1.08, hy: 1.44 }), FR(63, X(-0.7), 1.32, 0.415, 40, 0, { cy: 1.08, hy: 1.44, ease: "push" })],
  3: [FR(63, X(0), 1.1, 0.44, 40, 0, { cy: 0.82 }), FR(88, X(0), 1.04, 0.44, 40, 0, { cy: 0.82, ease: "push" }), FR(92, X(0), 1.07, 0.44, 40, 0, { cy: 0.82, ease: "hit" }), FR(113, X(0), 1.05, 0.44, 40, 0, { cy: 0.82, ease: "lin" })],
  4: [FR(113, X(0), 2.5, 0.565, 40, 14, { cy: 1.75, sx: 0.12 }), FR(129, X(0), 2.44, 0.565, 40, 14, { cy: 1.75, sx: 0.12, ease: "lin" })],
  5: [FR(129, X(0), 1.26, 0.405, 40, 12, { cy: 1.12, sx: 0.05 }), FR(150, X(0), 1.2, 0.405, 40, 12, { cy: 1.12, sx: 0.05, ease: "push" })],
  6: [FR(150, X(0), 2.6, 0.605, 42, -1, { cy: 1.5, sx: 0.12 }), FR(180, X(0), 2.5, 0.605, 42, -1, { cy: 1.5, sx: 0.12, ease: "push" })],
  7: [FR(180, BACK, 1.05, 0.44, 40, 0, { cy: 1.28 }), FR(185, BACK, 0.98, 0.44, 40, 0, { cy: 1.28, ease: "push" }), FR(193, BACK, 0.27, 0.46, 40, 0, { cy: 1.28, ease: "dive" })],
  8: [FR(193, K(0, STEP_Y, 0), 1.86, 0.43, 40, 0, { hy: 0.44, cy: 0.66 }), FR(244, K(0, STEP_Y, 0), 1.74, 0.43, 40, 0, { hy: 0.44, cy: 0.66, ease: "push" })],
  9: [FR(244, K(0.0, STEP_Y, 0), 1.84, 0.42, 40, -20, { hy: 0.5, cy: 0.78 }), FR(285, K(0.0, STEP_Y, 0), 1.74, 0.42, 40, -20, { hy: 0.5, cy: 0.78, ease: "push" })],
  10: [FR(285, K(0, STEP_Y, 0), 2.16, 0.5, 40, 0, { hy: 0.52, cy: 0.9 }), FR(335, K(0, STEP_Y, 0), 2.08, 0.5, 40, 0, { hy: 0.52, cy: 0.9, ease: "push" })],
  11: [FR(335, K(0, STEP_Y, 0), 1.3, 0.485, 40, 13, { hy: 0.44, cy: 0.5 }), FR(345, K(0, STEP_Y, 0), 1.26, 0.485, 40, 13, { hy: 0.44, cy: 0.5, ease: "lin" }), FR(353, K(0, STEP_Y, 0), 1.08, 0.41, 40, 9, { hy: 0.44, cy: 0.46 }), FR(377, K(0, STEP_Y, 0), 1.01, 0.41, 40, 8, { hy: 0.44, cy: 0.46, ease: "push" })],
  12: [FR(377, K(0, STEP_Y, 0), 2.1, 0.56, 40, 0, { hy: 0.5, cy: 0.5 }), FR(398, K(0, STEP_Y, 0), 2.1, 0.56, 40, 0, { hy: 0.5, cy: 0.5, ease: "lin" }), FR(412, K(0, STEP_Y, 0), 3.3, 0.632, 48, 0, { hy: 0.44, cy: 0.62 }), FR(436, K(0, STEP_Y, 0), 3.4, 0.638, 48, 0, { hy: 0.44, cy: 0.62, ease: "lin" })],
  13: [FR(436, K(0.05, STEP_Y, 0), 2.24, 0.53, 40, 0, { hy: 0.5, cy: 0.75 }), FR(477, K(0.05, STEP_Y, 0), 2.16, 0.53, 40, 0, { hy: 0.5, cy: 0.75, ease: "push" })],
  14: [FR(477, K(0.0, STEP_Y, 0), 2.18, 0.51, 40, 7, { hy: 0.44, cy: 0.62 }), FR(504, K(0.0, STEP_Y, 0), 2.1, 0.51, 40, 7, { hy: 0.44, cy: 0.62, ease: "push" })],
  15: [FR(504, at(DOOR, -0.06, 0, 0.35), 1.54, 0.46, 40, -8, { cy: 1.2, sx: 0.0 }), FR(525, at(DOOR, -0.06, 0, 0.35), 1.5, 0.46, 40, -8, { cy: 1.2, sx: 0.0, ease: "push" })],
  16: [FR(525, at(WALK, 0.035, 0, 0), 1.6, 0.47, 40, 0, { cy: 1.25 }), ...Array.from({ length: 8 }, (_, i) => FR(531 + 2 * i, at(WALK, 0.035 + walkX((2 * i) / 14), 0, 0), 1.6, 0.47, 40, 0, { cy: 1.25, ease: "lin" }))],
  17: [FR(545, X(0), 1.72, 0.5, 40, -17, { cy: 1.05, sx: 0.25 }), FR(572, X(0), 1.66, 0.5, 40, -17, { cy: 1.05, sx: 0.25, ease: "push" })],
  18: [FR(572, X(HALL[0]), 1.6, 0.52, 46, 0, { cy: 1.62 }), FR(608, X(HALL[0]), 1.56, 0.52, 46, 0, { cy: 1.62, ease: "push" })],
  19: [FR(608, R(0.03, 0, RACE.start), 2.26, 0.54, 40, 0, { hy: 0.42, cy: 0.8 }), FR(633, R(0.03, 0, RACE.start), 2.18, 0.54, 40, 0, { hy: 0.42, cy: 0.8, ease: "push" }), FR(644, R(0.03, 0, RACE.start), 2.18, 0.54, 40, 0, { hy: 0.42, cy: 0.8, ease: "lin" })],
  20: [FR(644, R(0.0, 0, 0.6), 1.7, 0.56, 40, 0, { hy: 0.36, cy: 0.95 }), FR(667, R(0.0, 0, 0.6), 1.62, 0.56, 40, 0, { hy: 0.36, cy: 0.95, ease: "push" })],
  21: [FR(667, X(0), 1.66, 0.488, 40, 15, { cy: 1.5, sx: 0.23 }), FR(713, X(0), 1.6, 0.488, 40, 15, { cy: 1.5, sx: 0.23, ease: "push" })],
  22: [CAM1(713, 1.52), CAM1(757, 1.48, "push"), CAM1(768, 1.5, "lin")],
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
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (id: number, f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = SHOTS[id - 1], O = originOf(s.place), p = placeOf("bean", f); if (id === 4 || id === 6 || id === 12 || id === 18 || id === 7 || id === 20) return { cInf: 0, focus: at(O, 0, 1.2, 0) };
  return { cInf: 0.0001, focus: p ? at(p, 0, 1.28, 0) : id === 2 ? [PLATE[0], 1, 0.3] : s.place === "track" ? at(O, 0, 0.4, RACE.start) : at(O, 0, 1.2, 0) };
};
