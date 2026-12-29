// "42 FOLDS to the MOON" (FoldShort). Bean Stories short, timed to words.ts. TOTAL 624 frames (20.8 s); the mix is exactly MIX_SAMPLES = 998400 samples at 48 kHz.
//
// THE PICTURE IDEA: A SHEET OF PAPER THAT GROWS OUT OF CONTROL. Every fold doubles it; BEAN rides the very broad square block up: out of the hall, past the roofs, through the clouds, into space, to the moon.
//   RUNNING JOKE: the GUINEA PIG, judge of the science fair, rides along, deadpan, flat score boards beside it. THE FALL: at fold seven the paper gets a face and says no. TWIST: 35 folds missing. LAST LAUGH: the moon folds a sheet itself.
// THE WORLD SINKS, the riders stay: the top of the block is always y = 0. sinkAt = how far the world has gone down (m), bumpAt = the jolt of the block, FOLDS = every fold.
// TILT: in the shots from above (tiltAt > 0) all painted cards lean back towards the lens; cameras, cast and props are written in the frame of the cards, the sets stand in the true world (fq_world.ts turns the cards).
// ONE TABLE: SHOTS / CUTS / BEAT, FOLDS, sinkAt, propsAt, EVENTS, poseAt (BEAN), CAMS. Picture and sound both read it: `node out/fold/cues.mjs [out.json]`. SAFETY + gates: projects/fold-short/FOLD_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 624;
export const MIX_SAMPLES = 998400;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** the hook text: [line as parts [text, key word], size px at 1080] */
export const HOOK_LINES: [[string, boolean][], number][] = [[[["42 FOLDS", false]], 104], [[["TO THE MOON", true]], 96]];
export const HOOK_OUT = 82, HOOK_TOP = 0.124, HOOK_X = 0.5, HOOK_BACK = 618;
export const HOOK_PULSE = [32];
export const CAP_OFF: [number, number] = [0, 0];
/** THE LOOP grid: 624 frames = 52 beats of 12 frames (150 bpm); beat k starts at sample k * 19200 */
export const BEATS = 52, LOOP_N = 28;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  roofOut: 56, moon: WF.moon, blinkM: 93,
  dbl: [108, 118, 129] as const, twice: WF.twice, thick: WF.thick,
  grow10: 184, eye10: 189, hand: WF.hand, cm: 221,
  burst: WF.twenty, tower: WF.skyscraper, glare: 291, past: 299,
  thirty: WF.thirty, space: WF.space, pigUp: 346, dock: 389, mat: 393, hello: WF.hello, moon2: WF.moon2, bow: 400,
  desk: 427, try1: 435, seven: WF.seven, face: 446, gather: 465, back: WF.back, flipEnd: 492, capLand: 496,
  far: WF.far, wave: 503, waveB: 519, board35: WF.thirtyfive, short: WF.short, score7: 577,
  sheet: 598, foldM: 604, moonGone: 609, lookUp: 607, drop: 610, land: 619, bubble: 597, bubbleOff: 615, endF: TOTAL,
} as const;

export type Look = "gold" | "town" | "high" | "space" | "desk" | "eve";
export type Place = "hall" | "town" | "tower" | "clouds" | "space" | "desk";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
const S = (id: number, a: number, b: number, look: Look, place: Place): ShotDef => ({ id, a, b, look, place, light: "golden" });
export const SHOTS: ShotDef[] = [
  S(1, 0, 32, "gold", "hall"),       // THE HOOK, from above: he hops, the sheet folds itself under him
  S(2, 32, 61, "gold", "hall"),      // forty-two TIMES: faster and faster, the hall sinks away, out through the roof
  S(3, 61, 82, "town", "town"),      // and it reaches the ... from above: the town shrinks under the block
  S(4, 82, 100, "space", "space"),   // MOON!: face to face with the surprised giant
  S(5, 100, 135, "gold", "hall"),    // every fold: 1, 2, 4, 8 layers with faces
  S(6, 135, 172, "gold", "hall"),    // TWICE as thick: x2, x2
  S(7, 172, 206, "desk", "desk"),    // Ten folds: the guinea pig and the block, eye to eye
  S(8, 206, 250, "desk", "hall"),    // as wide as your HAND: 10 CM
  S(9, 250, 280, "town", "town"),    // Twenty: out of the school roof, from above
  S(10, 280, 314, "town", "tower"),  // the offended SKYSCRAPER
  S(11, 314, 343, "high", "clouds"), // Thirty: through the cloud sheets
  S(12, 343, 362, "space", "space"), // SPACE!: everything floats
  S(13, 362, 398, "space", "space"), // forty-two: the moon waits with its mat
  S(14, 398, 427, "space", "space"), // hello, MOON!
  S(15, 427, 461, "desk", "desk"),   // the real table: fold SEVEN
  S(16, 461, 479, "desk", "desk"),   // the paper fights ...
  S(17, 479, 494, "desk", "desk"),   // ... BACK!
  S(18, 494, 534, "eve", "hall"),    // the moon isn't FAR: it waves in the window
  S(19, 534, 562, "eve", "hall"),    // from above: thirty-five
  S(20, 562, 594, "eve", "hall"),    // folds SHORT!
  S(21, 594, TOTAL, "gold", "hall"), // THE LAST LAUGH: the moon folds a sheet; the sheet comes down = frame 0
];
/** every hard change of picture */
export const CUTS = SHOTS.slice(1).map((s) => s.a);
export type View = { id: number; clip: "full" };
export const viewsAt = (f: number): View[] => { const s = SHOTS.find((q) => f >= q.a && f < q.b); return [{ id: s ? s.id : 1, clip: "full" }]; };
export const shotAt = (f: number) => SHOTS[viewsAt(f)[0].id - 1];
/** THE CAPTION HEIGHT (allowed .74 - .81) */
export const CAP_Y: [number, number, number][] = SHOTS.map((s) => [s.a, s.b + (s.b === TOTAL ? 1 : 0), [1, 3, 9, 19].includes(s.id) ? 0.803 : 0.788]);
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
const T = k1;
/** a damped wobble after f0 (follow-through) */
export const ring = (f: number, f0: number, a: number, d = 4, w = 0.75) => (f < f0 ? 0 : a * Math.exp(-(f - f0) / d) * Math.cos((f - f0) * w) * clamp01((f - f0 + 1) / 2));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const C0 = 0, hookSide = (_f: number) => false;
export const frameOf = (c: number) => (c < 0 ? c + TOTAL : c);
export const loopF = (f: number) => ((f % TOTAL) + TOTAL) % TOTAL;
export const wrapF = (f: number) => f;
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const mix = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** a thing that pops up at f0 (0 .. 1.15 .. 1) */
export const pop = (f: number, f0: number, d = 5) => (f < f0 ? 0 : k1(f, [[f0 - 1.5, 0], [f0 + d * 0.4, 1.15], [f0 + d * 0.75, 0.96], [f0 + d, 1]]));
export const stepOf = (f: number, a: number, b: number) => smooth((f - a) / (b - a));

// ================================================================ THE RIDE ================================================================
/** EVERY FOLD: [frame, how far the world sinks (m), the strength of the jolt] */
export const FOLDS: [number, number, number][] = [
  [7, 0.05, 1], [18, 0.09, 1.1], [27, 0.14, 1.2],
  [33, 0.28, 0.9], [38, 0.36, 0.9], [42, 0.46, 0.9], [46, 0.6, 0.9], [49, 0.72, 0.8], [52, 0.95, 0.8], [54.5, 1.2, 0.7], [57, 1.6, 0.6], [59, 2, 0.5],
  [62, 0, 0.7], [66, 0, 0.7], [70, 0, 0.6], [74, 0, 0.6], [78, 0, 0.5],
  [139, 0.55, 1.2], [157, 1.1, 1.5],
  [250, 0, 1.2], [259, 0, 1.0], [267, 0, 0.9], [274, 0, 0.8], [299, 0.34, 1.3],
  [314, 0, 1.1], [320, 0, 0.8], [326, 0, 0.8], [331, 0, 0.7], [335, 0, 0.7], [339, 0, 0.6],
  [366, 0, 0.7], [374, 0, 0.7], [382, 0, 0.7],
];
const foldsIn = (f: number) => { const s = shotAt(f); return FOLDS.filter((q) => q[0] >= s.a - 1 && q[0] < s.b); };
/** the thickness of the sheet in the hook */
const T0 = 0.03;
/** how far the ground lies under the top of the block (m) */
export const sinkAt = (f: number): number => {
  const id = shotAt(f).id, sum = (a: number) => foldsIn(f).reduce((q, [b, d]) => q + d * stepOf(f, b, b + (id === 2 ? 3.4 : 4)), a);
  switch (id) {
    case 1: return sum(T0); case 2: return sum(0.31); case 3: return 5.2 * Math.exp(3.0 * Math.pow(clamp01((f - 61) / 21), 1.15)) + 0.6 * jig(f); case 6: return sum(2.5);
    case 9: return 1.4 + foldsIn(f).reduce((q, [b], i) => q + [1.6, 2.2, 3.1, 4.4][i] * stepOf(f, b, b + 6), 0) + 0.02 * (f - 250); case 10: return sum(0) + 0.9 * (1 - stepOf(f, 279, 284)); case 11: return foldsIn(f).reduce((q, [b]) => q + 1.25 * stepOf(f, b, b + 6), 0) + 0.05 * (f - 314);
    case 5: return 0; case 8: return 0.0; case 18: return 0.0; case 19: case 20: return 0.105; case 21: return f < BEAT.land - 2 ? 0.0 : T0; default: return 0;
  }
};
const jig = (f: number) => foldsIn(f).reduce((q, [b]) => q + smooth((f - b) / 3) - 0.0 * b, 0);
/** the jolt: the whole block (and everybody on it) is thrown up a little and falls back */
export const bumpAt = (f: number): number => { const id = shotAt(f).id; return foldsIn(f).reduce((q, [b, , k]) => { const d = f - b, n = id === 1 ? 8 : 5; return q + (d > 0 && d < n ? 4 * (id === 1 ? 0.05 : 0.05) * k * (d / n) * (1 - d / n) : 0); }, 0); };
/** the wings of the sheet in the hook: 0 = lying flat to the side, 1 = folded away under the block; [left, right] */
export const wingsAt = (f: number): [number, number] => { const id = shotAt(f).id; if (id === 21) { const k = 1 - stepOf(f, 617.5, 623); return [k, k]; } if (id !== 1) return [1, 1]; const u = (b: number) => stepOf(f, b, b + 4.5); return f < 18 ? [0, u(7)] : f < 27 ? [u(18), 1] : [1, 1]; };
/** the block under them: half width, front, back edge (m), thickness (99 = no end), on? */
export const blockAt = (f: number): { w: number; zf: number; zb: number; y: number; h: number } | null => {
  const id = shotAt(f).id, y = bumpAt(f); if ([5, 7, 8, 15, 16, 17, 18].includes(id)) return null;
  if (id === 21) return null; // (the sheet that comes down: sheetAt)
  if (id === 1) return { w: 0.86, zf: 0.62, zb: -0.66, y, h: sinkAt(f) }; if (id === 3 || id === 9) return { w: 0.98, zf: 0.95, zb: -0.72, y, h: 60 }; if (id === 19) return { w: 0.82, zf: 0.5, zb: -0.6, y, h: 0.105 }; if (id === 20) return { w: 0.86, zf: 0.36, zb: -0.5, y, h: 0.105 };
  return { w: 0.76, zf: 0.45, zb: -0.6, y, h: 60 };
};
/** the way up to the waiting moon in three jolts (0 .. 1): it gets bigger and bigger, the stars and the earth sink */
export const riseAt = (f: number) => stepOf(f, 366, 370) * 0.34 + stepOf(f, 374, 378) * 0.32 + stepOf(f, 382, BEAT.dock) * 0.34;
/** the sheet of the last laugh: where it is, how it lies; on = visible */
export const sheetAt = (f: number): { p: V3; rx: number; rz: number; w: number } | null => {
  if (shotAt(f).id !== 21) return null; const u = clamp01((f - BEAT.drop) / (BEAT.land - BEAT.drop)), under = f < BEAT.foldM; if (under) return { p: [0.42, 0.01, -0.3], rx: 0, rz: 0, w: 0.48 }; if (f < BEAT.drop) return null;
  return { p: [0.55 * (1 - u) * Math.cos(u * 3), -0.026 + 3.6 * Math.pow(1 - u, 1.3), -1.2 * (1 - u * u * u)], rx: (0.85 + 0.25 * Math.sin(u * 7)) * smooth((1 - u) / 0.45), rz: 0.32 * Math.sin(u * 9 + 1) * (1 - u), w: 0.86 };
};
/** how far the cards lean back towards the lens (rad) */
export const tiltAt = (f: number): number => { const id = shotAt(f).id; return id === 1 ? 0.3 : id === 3 ? 0.36 : id === 9 ? 0.33 : id === 19 ? 0.3 : id === 21 ? 0.3 * smooth((f - 609) / 14) : 0; };

// ================================================================ THE PROPS ================================================================
export type Mth = "smile" | "grin" | "o" | "flat" | "wobble" | "bliss" | "tight" | "frown";
export type Face = { look: [number, number]; lid: number; brow: number; /** < 0 = cross, > 0 = worried */ slant: number; mouth: Mth; mk: number; happy: number; blush: number };
const FC = (o: Partial<Face> = {}): Face => ({ look: [0, 0], lid: 0, brow: 0, slant: 0, mouth: "smile", mk: 1, happy: 0, blush: 0.6, ...o });
export type Prop = { key: string; p: V3; s: number; roll: number; sq: number } & (
  | { k: "pig"; face: Face; hop: number; ear: number }
  | { k: "moon"; face: Face; big: number }
  | { k: "tower"; face: Face }
  | { k: "paper"; w: number; h: number; n: number; face: Face | null; dep: number }
  | { k: "stack"; w: number; lh: number; faces: Face[]; g: number[] }
  | { k: "label"; text: string; c: "sun" | "mint" | "red" | "blue" }
  | { k: "mat" });
const pr = (key: string, p: V3, s: number, o: { roll?: number; sq?: number } = {}) => ({ key, p, s, roll: o.roll ?? 0, sq: o.sq ?? 0 });
/** a little flat score board beside the guinea pig: it flips over (squash in x is a turn) */
const score = (out: Prop[], f: number, f0: number, text: string, p: V3, s = 0.3, c: "sun" | "mint" | "red" | "blue" = "mint") => { const k = pop(f, f0, 6); if (k > 0.05) out.push({ ...pr("score" + text, p, s * k, { roll: 0.03 * Math.sin(f * 0.23) + ring(f, f0 + 2, 0.12, 5, 0.7) }), k: "label", text, c }); };
/** the guinea pig on the ride: jolted a frame after everybody else, never impressed */
const pig = (out: Prop[], f: number, p: V3, s: number, face: Partial<Face> = {}, o: { hop?: number; sq?: number; roll?: number; ear?: number } = {}) => {
  let sq = 0, hop = bumpAt(f), ear = 0; for (const [b, , k] of foldsIn(f)) { sq += ring(f, b + 1, -0.13 * k, 3, 0.95); const d = f - b - 1; if (d > 0 && d < 6) hop += 4 * 0.05 * k * (d / 6) * (1 - d / 6); ear += Math.max(0, ring(f, b + 1, 0.8, 4, 0.5)); }
  out.push({ ...pr("pig", p, s, { roll: o.roll ?? 0, sq: sq * 0.8 + (o.sq ?? 0) + 0.012 * Math.sin(f * 0.26) }), k: "pig", hop: hop + (o.hop ?? 0), ear: Math.min(1, ear + (o.ear ?? 0)), face: FC({ lid: 0.42, mouth: "flat", mk: 0.8, ...face }) });
};
const label = (out: Prop[], key: string, text: string, p: V3, s: number, k: number, c: "sun" | "mint" | "red" | "blue", roll = 0) => { if (k > 0.04) out.push({ ...pr(key, p, s * k, { roll }), k: "label", text, c }); };
/** THE FLIP: BEAN's turn in the air (rad), the height + the side of his middle */
export const flipAt = (f: number): { a: number; x: number; y: number } | null => { const u = (f - BEAT.back - 0.5) / (BEAT.flipEnd - BEAT.back - 0.5); if (u <= 0 || u >= 1) return null; const e = u < 0.12 ? 0.5 * u * u / 0.12 : u - 0.06, r = clamp01(e / 0.9); return { a: 2 * Math.PI * (0.5 * r + 0.5 * smooth(r)), x: 0, y: 4 * 0.98 * u * (1 - u) }; };
/** the height of the stubborn paper */
export const STUB = { w: 1.5, h: 0.56 };
export const stubAt = (f: number): number => { const id = shotAt(f).id; if (id === 17) return STUB.h * (1 - stepOf(f, 479, 482)) + 0.045; return STUB.h; };
/** the layers of the doubling: [layers, how far the new half has grown 0..1] */
export const LH = 0.165;
export const layersAt = (f: number): number[] => { const D = BEAT.dbl, n = f < D[0] - 1 ? 1 : f < D[1] - 1 ? 2 : f < D[2] - 1 ? 4 : 8, d0 = n === 1 ? -99 : D[[2, 4, 8].indexOf(n)], old = n === 1 ? 1 : n / 2; return Array.from({ length: n }, (_, i) => (i < old ? 1 : T(f, [[d0 - 1, 0], [d0 + 3 + (i - old) * 0.5, 1.12], [d0 + 6 + (i - old) * 0.5, 1]]))); };
export const stackH = (f: number) => layersAt(f).reduce((a, b) => a + b * LH, 0);
export const moonKick = (f: number) => (f < BEAT.foldM ? -0.13 * stepOf(f, BEAT.foldM - 5, BEAT.foldM - 1) : 0.3);
export const propsAt = (f: number): Prop[] => {
  const id = shotAt(f).id, out: Prop[] = [];
  if (id === 1) { pig(out, f, [0.6, 0, 0.05], 0.62, { look: [T(f, [[0, -0.7], [12, -0.7], [14, 0], [22, 0], [24, -0.7]]), -0.2], lid: 0.4 }); }
  if (id === 2) { pig(out, f, [0.5, 0, 0.12], 0.72, { look: [T(f, [[32, 0], [38, 0], [40, 0.6], [47, 0.6], [49, 0]]), T(f, [[32, 0], [50, 0], [54, -0.6]])], lid: 0.4 - 0.12 * stepOf(f, 50, 56) }); score(out, f, 38, "2", [0.56, 0.84, 0], 0.36, "red"); }
  if (id === 3) { pig(out, f, [0.6, 0, 0.05], 0.6, { look: [0, 0], lid: 0.45 }); }
  if (id === 4) { // FACE TO FACE
    const a = f - BEAT.moon, y = 1.47 + (a < 0 ? 1.7 * Math.pow(-a / 3.4, 1.5) : ring(f, BEAT.moon, 0.05, 4, 0.8)), sh = win(f, 86, 100, 2, 3);
    out.push({ ...pr("moon", [0.35, y, -0.28], 1.08, { sq: a < 0 ? 0.06 : ring(f, BEAT.moon, -0.12, 4, 0.85), roll: 0.03 + ring(f, BEAT.moon, 0.05, 5, 0.6) }), k: "moon", big: 1 + 0.25 * stepOf(f, 85, 88) + ring(f, 87, 0.12, 4, 0.9), face: FC({ look: [-0.72, a < 0 ? -0.2 : 0.02], lid: lidEnv(f, BEAT.blinkM, 1, 1, 1.5), brow: 1.4, slant: 0.4, mouth: "o", mk: 1.15 + 0.2 * sh }) });
    pig(out, f, [0.5, 0, 0.2], 0.6, { look: [T(f, [[84, 0], [88, 0], [90, 0.1]]), T(f, [[84, 0], [87, -0.9]])], lid: 0.36 }, { sq: ring(f, 85, -0.12, 3, 0.9), hop: 0.08 * win(f, 82, 90, 3, 5) });
  }
  if (id === 5) { // 1, 2, 4, 8
    const g = layersAt(f), D = BEAT.dbl, n = g.length, kick = D.reduce((q, d) => q + ring(f, d + 3, -0.06, 3, 0.9), 0) - D.reduce((q, d) => q + 0.09 * win(f, d - 4, d + 0.5, 3, 1.5), 0), H = stackH(f);
    out.push({ ...pr("stack", [0, 0, 0], 1, { sq: kick }), k: "stack", w: 1.5, lh: LH, g, faces: g.map((_, i) => { const born = i === 0 ? 100 : i === 1 ? D[0] : i < 4 ? D[1] : D[2], a = f - born; return FC({ lid: i === 0 ? T(f, [[100, 0.7], [103, 0]]) : a < 5 ? 0.9 * (1 - stepOf(a, 1, 5)) : lidEnv(f, D.find((d) => d - 3 > f - 4) ?? 0, 1, 2, 1), look: [n > 1 ? 0.75 * Math.sin(f * 0.21 + i * 1.9) : T(f, [[100, 0], [104, 0.6]]), n > 1 ? (i < n / 2 ? -0.5 : 0.4) : -0.3], mouth: i % 3 === 1 ? "grin" : i % 3 ? "o" : "smile", mk: 0.9 }); }) });
    out.push({ ...pr("pig", [-0.02, H * (1 + kick) + 0.02, 0.06], 0.84, { sq: D.reduce((q, d) => q + ring(f, d + 2, -0.16, 3, 0.95), 0) }), k: "pig", hop: D.reduce((q, d) => { const e = f - d - 2; return q + (e > 0 && e < 6 ? 4 * 0.1 * (e / 6) * (1 - e / 6) : 0); }, 0), ear: Math.min(1, D.reduce((q, d) => q + Math.max(0, ring(f, d + 2, 0.9, 4, 0.5)), 0)), face: FC({ lid: 0.42, mouth: "flat", look: [T(f, [[100, 0], [111, 0], [113, 0.7], [118, 0.7], [121, 0], [131, 0], [133, 0.7]]), T(f, [[100, 0.6], [110, 0.6], [113, 0]])] }) });
    label(out, "x2a", "x2", [0.57, H * (1 + kick) + 0.3, 0.02], 0.44, pop(f, D[0] + 1, 6) * (1 + D.slice(1).reduce((q, d) => q + ring(f, d + 2, 0.22, 3, 0.8), 0)), "sun", 0.05);
  }
  if (id === 6) { // TWICE as thick
    pig(out, f, [-0.46, 0, 0.12], 0.78, { look: [T(f, [[135, 0.6], [143, 0.6], [146, 0], [160, 0], [163, 0.7]]), 0], lid: 0.42 }); label(out, "x2b", "x2", [-0.46, 1.12, -0.1], 0.6, pop(f, BEAT.twice, 6) * (1 + ring(f, BEAT.thick, 0.24, 4, 0.8)), "sun", 0.05 - 0.1 * stepOf(f, 156, 159)); }
  if (id === 7) { // EYE TO EYE
    const g = 0.25 + 0.245 * T(f, [[BEAT.grow10 - 1, 0], [BEAT.grow10 + 3, 1.12], [BEAT.grow10 + 6, 1]]), up = stepOf(f, 185, 189), b = ring(f, BEAT.grow10 + 1, -0.08, 4, 0.9);
    out.push({ ...pr("paper", [-0.4, 0, 0], 1, { sq: b - 0.1 * win(f, 178, 184.5, 4, 1.5) }), k: "paper", w: 0.8, h: g, n: 6, dep: 0.07, face: FC({ look: [0.75, T(f, [[172, -0.7], [184, -0.7], [189, 0]])], lid: Math.max(0.0, lidEnv(f, 195, 1, 1, 1)), brow: 0.4 + 0.6 * up, mouth: f < 184 ? "smile" : f < 198 ? "tight" : "grin", mk: 0.9 }) });
    out.push({ ...pr("pig", [0.43, 0, 0.05], 0.92, { sq: ring(f, 186, 0.06, 4, 0.8) + 0.012 * Math.sin(f * 0.26) }), k: "pig", hop: 0, ear: Math.max(0, ring(f, 187, 0.5, 5, 0.5)), face: FC({ look: [-0.8, T(f, [[172, 0.7], [184, 0.7], [189, 0]])], lid: T(f, [[172, 0.45], [189, 0.45], [192, 0.62], [200, 0.62], [202, 0.4]]), brow: 0.3, slant: -0.5 * up, mouth: "flat" }) });
  }
  if (id === 7) label(out, "ten", "10", [0, 1.17, -0.1], 0.86, pop(f, BEAT.grow10 - 1, 6), "sun", 0.03);
  if (id === 8) { // 10 CM
    out.push({ ...pr("paper", [0.41, 0.62, 0.06], 1, { sq: ring(f, BEAT.hand, 0.14, 3, 0.9) }), k: "paper", w: 0.8, h: 0.118, n: 4, dep: 0.05, face: null });
    out.push({ ...pr("pig", [0.42, 0.765, 0.08], 0.7, { sq: ring(f, BEAT.hand, -0.1, 3, 0.9) + 0.012 * Math.sin(f * 0.26) }), k: "pig", hop: 0, ear: 0, face: FC({ look: [T(f, [[206, -0.7], [222, -0.7], [225, 0], [238, 0], [240, -0.7]]), 0], lid: 0.42, mouth: "flat" }) });
    label(out, "cm", "10 CM", [0.4, 1.38, 0], 0.46, pop(f, BEAT.cm, 6) * (1 + ring(f, BEAT.hand, 0.1, 4, 0.8)), "sun", 0.03);
  }
  if (id === 9) pig(out, f, [0.62, 0, 0.05], 0.6, { look: [T(f, [[250, 0], [262, 0], [265, 0.6], [271, 0.6], [273, 0]]), 0.6], lid: 0.42 });
  if (id === 10) { // THE OFFENDED ONE
    const e = f - BEAT.past, dn = 0.9 * (1 - stepOf(f, 279, 284)), y = 0.62 + dn * 1.0 - 0.17 * stepOf(f, BEAT.past, BEAT.past + 4), g = stepOf(f, BEAT.glare, BEAT.glare + 4);
    out.push({ ...pr("tower", [0.54, y - 2.5, -0.9], 1, { sq: ring(f, 284, -0.012, 4, 0.8) }), k: "tower", face: FC({ look: [T(f, [[280, 0], [285, 0], [288, -0.85]]), T(f, [[288, -0.1], [299, -0.1], [303, -0.75]])], lid: T(f, [[280, 0], [290, 0], [294, 0.42], [299, 0.42], [302, 0.1]]), brow: 0.2 - 0.3 * g + 1.1 * stepOf(f, 299, 303), slant: -1 * g * (1 - 0.4 * stepOf(f, 299, 303)), mouth: e < 0 ? (f < 291 ? "flat" : "frown") : "o", mk: 1 }) });
    pig(out, f, [0.5, 0, 0.2], 0.62, { look: [T(f, [[280, 0], [292, 0], [295, 0.75], [306, 0.75]]), -0.2], lid: 0.42 }); }
  if (id === 11) { pig(out, f, [0.5, 0, 0.12], 0.72, { look: [0, T(f, [[314, 0], [324, 0], [328, -0.8]])], lid: 0.42 }, { sq: -0.1 + 0.02 * Math.sin(f * 1.7) }); score(out, f, 322, "5", [0.56, 0.86, 0], 0.4, "sun"); }
  if (id === 12) { const u = f - BEAT.pigUp, h = u < 0 ? 0 : 0.46 * smooth(u / 14) + 0.02 * Math.sin(u * 0.3); pig(out, f, [-0.46, 0, 0.1], 0.8, { look: [T(f, [[343, 0], [350, 0], [353, 0.5]]), T(f, [[343, 0], [349, 0.7], [354, 0]])], lid: 0.42 }, { hop: h, roll: 0.16 * smooth(u / 16), ear: 0.6 * smooth(u / 8) }); }
  if (id === 13) { // it waits
    const l = f - BEAT.dock, bob = 0.018 * Math.sin((f - 362) * 0.2), R = riseAt(f);
    out.push({ ...pr("moon", [-0.42 + 0.05 * (1 - R), 1.28 + 0.3 * (1 - R) + bob, -0.35], 0.4 + 0.62 * R, { roll: -0.035 + 0.045 * Math.sin((f - 362) * 0.17) * (1 - stepOf(f, 384, 390)), sq: ring(f, BEAT.dock, -0.06, 4, 0.8) }), k: "moon", big: 1 + 0.08 * stepOf(f, 386, 390), face: FC({ look: [T(f, [[362, 0.1], [366, -0.7], [371, -0.7], [374, 0.7], [390, 0.72]]), T(f, [[362, -0.1], [374, 0.7], [382, 0.7], [390, 0.05]])], lid: Math.max(lidEnv(f, 370, 1, 1, 1), 0), brow: 0.6 + 0.6 * stepOf(f, 380, 388), slant: 0.2, mouth: f < 383 ? "smile" : "grin", mk: 1, blush: 0.6 + 0.6 * stepOf(f, 386, 392) }) }); void l;
    { const u = stepOf(f, BEAT.mat - 5, BEAT.mat); if (f > BEAT.mat - 5) out.push({ ...pr("mat", [-0.3, 0.02 + 0.3 * (1 - u), 0.3], 0.62 * pop(f, BEAT.mat - 5, 7), { roll: ring(f, BEAT.mat, 0.05, 4, 0.8), sq: ring(f, BEAT.mat, -0.14, 3, 0.9) }), k: "mat" }); }
  }
  if (id === 14) { const t = f - 398, b = win(f, BEAT.bow, 412, 5, 6); out.push({ ...pr("moon", [-0.42, 1.27 + 0.012 * Math.sin(t * 0.22), -0.3], 0.95, { roll: 0.1 * b + 0.02 * Math.sin(t * 0.2), sq: ring(f, 412, 0.05, 4, 0.8) }), k: "moon", big: 1, face: FC({ look: [0.74, 0.12], lid: 0.12 + lidEnv(f, 419, 1, 1, 1), happy: f > 402 && f < 417 ? 1 : 0, brow: 0.7, slant: 0.35, mouth: "smile", mk: 1.1, blush: 1.4 }) });
    pig(out, f, [-0.36, 0, 0.2], 0.62, { look: [T(f, [[398, -0.7], [407, -0.7], [409, 0.7], [418, 0.7], [420, 0]]), -0.7], lid: T(f, [[398, 0.42], [420, 0.42], [422, 0.66]]) }); }
  if (id === 15 || id === 16 || id === 17) { // THE STUBBORN ONE
    const up = stepOf(f, BEAT.seven - 1, BEAT.face), sh = id === 16 ? stepOf(f, 464, 477) : 0, tremble = sh * Math.sin(f * 2.3), h = stubAt(f), J = [BEAT.try1, 441].reduce((q, b) => q + ring(f, b, -0.12, 3, 0.9), 0);
    if (id === 17) out.push({ ...pr("paper", [0, 0, 0], 1, {}), k: "paper", w: STUB.w + 1.6 * stepOf(f, 478.5, 481.5) + ring(f, 481, 0.2, 3, 1), h, n: h > 0.2 ? 7 : 1, dep: 0.13, face: null });
    else out.push({ ...pr("paper", [0.01 * tremble, 0, 0], 1, { sq: J + 0.07 * up * (id === 15 ? 1 : 1) - 0.2 * sh + 0.012 * tremble, roll: 0.012 * tremble }), k: "paper", w: STUB.w, h, n: 7, dep: 0.13, face: FC({ look: id === 15 ? [T(f, [[445, 0], [450, 0], [453, 0.7], [456, 0.7], [458, 0]]), T(f, [[443, 0.2], [448, -0.75], [451, -0.75], [453, 0]])] : [0, T(f, [[461, -0.6], [468, -0.6], [471, 0]])], lid: id === 15 ? T(f, [[441, 1], [445, 1], [447, 0.28]]) : 0.28 + 0.14 * sh, brow: -0.5 * up - 0.2 * sh, slant: -1.1 * up, mouth: id === 15 ? (f < 443 ? "flat" : "tight") : f < 470 ? "frown" : "wobble", mk: 1.1, blush: 0.5 + 1.2 * sh }) });
    if (id === 15) label(out, "seven", "7", [-0.66, 1.3, -0.1], 0.74, pop(f, BEAT.seven, 7), "red", 0.05);
    if (id === 17) label(out, "nope", "NO!", [-0.66, 0.36, 0.25], 0.5, pop(f, 481, 5), "red", -0.03);
  }
  if (id === 18) { const w = f - BEAT.wave, w2 = f - BEAT.waveB; out.push({ ...pr("moon", [0.72, 1.86, -4.3], 0.98, { roll: (w > 0 ? 0.24 * Math.sin(w * 0.6) * Math.exp(-w / 14) : 0) + (w2 > 0 ? 0.2 * Math.sin(w2 * 0.6) * Math.exp(-w2 / 12) : 0) }), k: "moon", big: 1.15, face: FC({ look: [-0.6, 0.25], happy: (w > 1 && w < 12) || (w2 > 1 && w2 < 12) ? 1 : 0, mouth: "grin", mk: 1, blush: 1.1, brow: 0.5 }) }); }
  if (id === 19) { pig(out, f, [0.56, 0, 0.1], 0.6, { look: [T(f, [[534, -0.7], [548, -0.7], [551, 0]]), T(f, [[534, 0], [543, 0], [546, -0.6], [551, 0]])], lid: 0.42 }); label(out, "togo", "35 TO GO", [0.02, 1.95, -0.05], 0.48, pop(f, BEAT.board35, 7), "sun", 0.02 * Math.sin(f * 0.2) + ring(f, BEAT.board35 + 2, 0.05, 5, 0.7)); }
  if (id === 20) { pig(out, f, [0.5, 0, 0.12], 0.8, { look: [T(f, [[562, -0.7], [574, -0.7], [578, 0]]), -0.1], lid: T(f, [[562, 0.42], [580, 0.42], [583, 0.6]]) }, { sq: ring(f, BEAT.score7, 0.08, 4, 0.8) }); label(out, "togo2", "35 TO GO", [0.38, 1.36, -0.2], 0.4, 1 + ring(f, BEAT.short, 0.08, 4, 0.8), "sun", 0.02 * Math.sin(f * 0.2)); score(out, f, BEAT.score7, "7", [0.5, 0.8, 0], 0.44, "mint"); }
  if (id === 21) { // THE LAST LAUGH
    const k = f - BEAT.foldM, y = k < 0 ? 0 : 0.5 * smooth(k / 1.5) + 1.05 * Math.max(0, k - 1); if (y < 4.4) out.push({ ...pr("moon", [0.39, 0.49 + y, -0.3], 0.86, { sq: k < 0 ? -0.16 * stepOf(f, 598, 603) + ring(f, 597, 0.04, 3, 0.8) : 0.14, roll: k < 0 ? 0.05 * Math.sin((f - 594) * 0.5) : 0.05 }), k: "moon", big: k < 0 ? 1 : 1.3, face: FC({ look: k < 0 ? [T(f, [[594, -0.75], [598, -0.75], [600, 0]]), T(f, [[594, 0], [598, 0], [600, 0.7]])] : [0, -0.8], lid: k < 0 ? T(f, [[594, 0.3], [600, 0.3], [603, 0.6]]) : 0, brow: k < 0 ? -0.2 : 1.4, slant: k < 0 ? -0.5 : 0.5, mouth: k < 0 ? "tight" : "o", mk: 1, blush: 1 }) });
    const g = f - BEAT.endF; pig(out, f, [T(f, [[607, 1.35], [617, 0.6]]), 0, 0.05], 0.62, { look: [T(f, [[594, -0.5], [606, -0.5], [608, 0], [616, 0], [620, -0.7]]), T(f, [[594, 0], [604, 0], [607, -0.9], [612, -0.9], [619, -0.2]])], lid: 0.4 }, { hop: g > -9 ? 0.12 * Math.sin(clamp01((f - 615) / 6) * Math.PI) : 0 }); if (f < 607) out.pop();
  }
  return out;
};

// ================================================================ THE CAST ================================================================
export type Folk = "bean";
export type Who = Folk;
export const FOLKS: Folk[] = ["bean"], ALL: Who[] = ["bean"];
export const SIZE: Record<Who, number> = { bean: 1 };
export const partOf = (_w: Who, _id: number): "all" | "head" => "all";
export const inShot = (id: number): Who[] => ([5, 7].includes(id) ? [] : ["bean"]);
/** where he stands at frame f */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const id = shotAt(f).id; if (!inShot(id).includes(w)) return undefined;
  switch (id) { case 1: return [-0.1, 0, 0]; case 2: return [-0.24, 0, 0]; case 3: return [-0.1, 0, 0]; case 4: return [-0.5, 0, 0]; case 6: return [0.24, 0, 0]; case 8: return [-0.45, 0, -0.35]; case 9: return [-0.1, 0, 0]; case 10: return [-0.48, 0, 0]; case 11: return [-0.28, 0, 0]; case 12: return [0.22, 0, 0];
    case 13: return [0.48, 0, 0]; case 14: return [0.47, 0, 0]; case 15: return [0.12, stubAt(f) + 0.05, 0.05]; case 16: return [0, 0.0, -0.35]; case 17: return [0, 0.09, 0.08]; case 18: return [-0.28, 0, 0]; case 19: return [-0.06, 0, 0]; case 20: return [-0.45, 0, 0]; case 21: return [T(f, [[606, -0.42], [617, -0.1]]), 0, 0]; default: return [0, 0, 0]; }
};
export const growOf = (_w: Who, _f: number) => 1;
export const seatAt = (who: Who, id: number): V3 => placeOf(who, SHOTS[id - 1].a) ?? [0, -50, 0];
/** solid stand-ins that throw the shadows of the painted figures: feet, half width, height */
export const standAt = (f: number): { p: V3; w: number; h: number }[] => propsAt(f).filter((q) => q.k === "pig").map((q) => ({ p: at(q.p, 0, 0, -0.05), w: 0.3 * q.s, h: 0.5 * q.s }));

/** ONE-OFF EVENTS [frame, kick 0..1.6, what, shots]: camera bump + a hit in the sound */
export type Ev = { f: number; kick: number; id: string; in: number[] };
export const EVENTS: Ev[] = [
  ...FOLDS.map(([f, , k], i): Ev => ({ f, kick: 0.45 * k, id: "FOLD" + (i + 1), in: [shotAt(f).id] })), { f: BEAT.roofOut, kick: 0, id: "ROOFOUT", in: [2] },
  { f: BEAT.moon, kick: 1.5, id: "MOON", in: [4] }, { f: BEAT.blinkM, kick: 0, id: "moonblinks", in: [4] }, ...BEAT.dbl.map((f, i) => ({ f, kick: 0.5 + 0.2 * i, id: "DOUBLE" + 2 ** (i + 1), in: [5] })),
  { f: BEAT.grow10, kick: 0.5, id: "TENGROWS", in: [7] }, { f: BEAT.eye10, kick: 0, id: "eyetoeye", in: [7] }, { f: BEAT.cm, kick: 0, id: "10CM", in: [8] }, { f: BEAT.hand, kick: 0.6, id: "HAND", in: [8] },
  { f: BEAT.tower + 3, kick: 0.9, id: "SKYSCRAPER", in: [10] }, { f: BEAT.glare, kick: 0, id: "offended", in: [10] }, { f: BEAT.space, kick: 0.9, id: "SPACE", in: [12] }, { f: BEAT.pigUp, kick: 0, id: "pigfloats", in: [12] },
  { f: BEAT.mat, kick: 0.3, id: "MAT", in: [13] }, { f: BEAT.dock, kick: 0.7, id: "DOCK", in: [13] }, { f: BEAT.hello, kick: 0, id: "hello", in: [14] }, { f: BEAT.moon2, kick: 0.3, id: "moonhappy", in: [14] },
  { f: BEAT.try1, kick: 0.5, id: "stomp1", in: [15] }, { f: 441, kick: 0.5, id: "stomp2", in: [15] }, { f: BEAT.seven, kick: 1.1, id: "SEVEN", in: [15] }, { f: BEAT.gather, kick: 0, id: "papergathers", in: [16] }, { f: BEAT.back, kick: 1.7, id: "BACK", in: [17] }, { f: BEAT.flipEnd, kick: 0.9, id: "fliplands", in: [17] },
  { f: BEAT.wave, kick: 0, id: "moonwaves", in: [18] }, { f: BEAT.far, kick: 0.2, id: "FAR", in: [18] }, { f: BEAT.waveB, kick: 0, id: "moonwaves2", in: [18] }, { f: BEAT.board35 + 2, kick: 0.6, id: "35TOGO", in: [19] }, { f: BEAT.short, kick: 0.9, id: "SHORT", in: [20] }, { f: BEAT.score7, kick: 0, id: "score7", in: [20] },
  { f: BEAT.foldM, kick: 1.3, id: "MOONFOLDS", in: [21] }, { f: BEAT.moonGone, kick: 0, id: "moongone", in: [21] }, { f: BEAT.land, kick: 0.4, id: "sheetlands", in: [21] },
];
export const lookMix = (f: number): [Look, Look, number] => { const s = shotAt(f); if (s.id === 11) return ["high", "space", smooth((f - 322) / 20)]; return [s.look, s.look, 0]; };
export const shadeOf = (_w: Who, _f: number): number => 0;
export const warmOf = (_w: Who, _f: number): number => 0;

// ---------------- THE ACTING ----------------
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
export type Costume = "own";
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; cross: number; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; shR: number; shL: number; bend: number; aR: [number, number]; aL: [number, number]; lR: [number, number]; lL: [number, number]; spin: number; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; fat: number; fly: number; costume: Costume; blow: number; wind: number; fl: number; wet: number; press: number; hatY: number; hatX: number; hatR: number; zap: number };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], cross: 0, wide: 0.9, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.9, happy: 0, pitch: 0, neck: 0, shrug: 0, shR: 0, shL: 0, bend: 0, aR: [0, 0], aL: [0, 0], lR: [0, 0], lL: [0, 0], spin: 0, worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, fat: 0, fly: 0, costume: "own", blow: 0, wind: -1, fl: 0, wet: 0, press: 0, hatY: 0, hatX: 0, hatR: 0, zap: 0, ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
const lids = (o: Pose, k: number) => { o.lidL = o.lidR = k; };
/** every jolt goes through the whole body: knees first, then he is thrown up, the cap last */
const jolts = (o: Pose, f: number, k = 1) => { o.hop += bumpAt(f); for (const [b, , s0] of foldsIn(f)) { const s = s0 * k, d = f - b; if (d < -4 || d > 16) continue; o.sq += ring(f, b, -0.11 * s, 3.2, 0.85); if (d > 1 && d < 8) o.hop += 4 * 0.035 * s * ((d - 1) / 7) * (1 - (d - 1) / 7); if (d > 0) { const e = Math.exp(-d / 5) * clamp01(d / 2); o.aR = [o.aR[0] + 0.07 * s * e, o.aR[1] + 0.05 * s * e]; o.aL = [o.aL[0] + 0.07 * s * e, o.aL[1] + 0.05 * s * e]; o.shrug += 0.03 * s * e; o.hatY += 0.07 * s * Math.sin(clamp01(d / 9) * Math.PI); o.hatR += 0.07 * s * Math.sin(clamp01(d / 9) * Math.PI) * (b % 2 ? 1 : -1); } } };
/** THE HOOK as he lives it (g < 0 = the last frames of the film): crouch, spring off, the sheet folds itself, land */
const hookAct = (o: Pose, g: number) => {
  const F = [7, 18, 27]; let h = 0, q = 0; for (const b of F) { const d = g - b; if (d > -6 && d <= -1) q -= 0.17 * smooth((d + 6) / 4); if (d > -1 && d < 8) { const u = (d + 1) / 9; h += 4 * 0.045 * u * (1 - u); q += 0.03 * Math.cos(u * Math.PI) ** 2; } if (d >= 8) q += ring(g, b + 8, -0.12, 3, 0.9); }
  o.hop = h; o.sq = q; const up = clamp01(h / 0.038), dn = clamp01(-q / 0.15); o.turn = 0.1 * Math.sin(g * 0.13); o.look = [T(g, [[-6, 0.3], [-2, 0], [9, 0], [12, 0.6], [17, 0], [22, -0.6], [26, 0]]), 0.62 - 0.9 * up]; o.brow = -9 + 20 * up; o.worry = -13 * (1 - up); o.mouth = up > 0.4 ? "o" : "frown"; o.mk = 1.2; o.cheek = 0.75 * (1 - up); o.eyeK = 0.35 + 0.45 * up; o.aR = [0.1 * up, 0.07 * up]; o.aL = [0.1 * up, 0.07 * up]; o.shrug = 0.05 * dn; o.hatY = 0.015 * up; o.hatR = -0.05 * up; o.tilt = 0.05 * Math.sin(g * 0.3) * up; o.lR = [-0.03 * up, 0.03 * up]; o.lL = [0.03 * up, 0.05 * up]; o.blush = 1.2; lids(o, dn > 0.75 ? 0.2 : 0);
};
const beanAct = (f: number, p: V3): Pose => {
  const o = P0(p), id = shotAt(f).id; o.sq = 0.005 * Math.sin(f * 0.273);
  if (id === 1) { hookAct(o, f); return o; }
  if (id === 2) { const p1 = stepOf(f, 46, 56); jolts(o, f, 0.6); o.turn = T(f, [[32, 0.15], [40, 0.15], [44, -0.35], [49, -0.35], [53, 0]]); o.look = [T(f, [[32, 0.5], [40, 0.5], [43, -0.7], [50, -0.7], [53, 0]]), T(f, [[32, 0.3], [44, 0.75], [50, 0.75], [54, -0.8]])]; o.brow = 8 + 6 * p1; o.worry = 6 * p1; o.mouth = f < 38 ? "grin" : f < 50 ? "wobble" : "o"; o.mk = 0.9; o.eyeK = 0.25 + 0.55 * p1; o.pupil = 1 - 0.35 * p1; o.lean = 0.05 * Math.sin(f * 0.55); o.lR = [-0.05 * p1, 0]; o.lL = [0.05 * p1, 0]; o.ear = 0.3 * p1; o.sq -= 0.05 * p1; return o; }
  if (id === 3) { jolts(o, f, 0.9); const k = stepOf(f, 61, 66); o.look = [0.15 * Math.sin(f * 0.5), T(f, [[61, 0.6], [65, 0.6], [69, -0.9]])]; o.brow = 13; o.worry = 7; o.mouth = "o"; o.mk = 0.8 + 0.3 * k; o.eyeK = 0.8; o.pupil = 0.6; o.lean = 0.03 * Math.sin(f * 0.8); o.sq -= 0.1; o.shrug += 0.04; o.pitch = -0.4 * stepOf(f, 66, 70); o.lR = [-0.05, 0]; o.lL = [0.05, 0]; o.hatR += 0.05 * Math.sin(f * 1.3); return o; }
  if (id === 4) { const a = f - BEAT.moon, b = Math.max(0, a); o.turn = 0.42; o.look = [0.85, a < 0 ? -0.8 : -0.12]; o.mouth = "o"; o.mk = 0.9 + 0.3 * stepOf(f, 85, 88); o.brow = 14; o.worry = 5; o.eyeK = 0.5 + 0.6 * stepOf(f, 84, 87); o.pupil = 1 - 0.45 * stepOf(f, 85, 87); o.sq = -0.12 * (1 - stepOf(f, 85, 88)) + ring(f, BEAT.moon, 0.12, 4, 0.8); o.lean = -0.09 * Math.exp(-b / 7) * stepOf(f, 84.5, 87) - 0.015; o.hop = 0.07 * Math.sin(clamp01((f - 84) / 7) * Math.PI); o.hatY = 0.16 * Math.sin(clamp01((f - 84) / 10) * Math.PI); o.hatR = -0.12 * Math.exp(-b / 6) * stepOf(f, 84, 87); o.shrug = 0.05 * Math.exp(-b / 8); lids(o, lidEnv(f, 96, 1, 0.5, 1)); o.tilt = -0.05 * stepOf(f, 85, 88); return o; }
  if (id === 6) { jolts(o, f, 1.15); const pre = [139, 157].reduce((q, b) => q + win(f, b - 5, b + 0.5, 4, 1), 0), aft = stepOf(f, 158, 162); o.sq -= 0.09 * pre; o.turn = T(f, [[135, -0.1], [143, -0.35], [153, -0.35], [156, 0], [164, 0], [167, -0.35]]); o.look = [T(f, [[135, 0], [142, -0.75], [152, -0.75], [155, 0], [163, 0], [166, -0.7]]), T(f, [[135, 0.6], [139, 0.6], [142, 0], [153, 0], [156, 0.7], [159, -0.6], [163, 0]])]; o.mouth = pre > 0.5 ? "purse" : f < 156 ? "grin" : f < 164 ? "o" : "crook"; o.mk = 0.9; o.brow = 6 + 6 * aft; o.eyeK = 0.25 + 0.45 * aft * (1 - stepOf(f, 164, 168)); o.tilt = 0.05 * Math.sin(f * 0.2); return o; }
  if (id === 8) { const h = f - BEAT.hand; o.turn = T(f, [[206, 0.38], [221, 0.38], [225, -0.1], [230, -0.1], [236, 0.3]]); o.look = [T(f, [[206, 0.8], [220, 0.8], [223, 0.55], [231, 0.55], [235, 0.8], [241, 0.8], [243, 0]]), T(f, [[206, 0.55], [220, 0.55], [223, 0.95], [231, 0.95], [235, 0.5], [243, 0]])]; o.aL = [0.035 * win(f, 221, 246, 3, 4) + 0.02 * Math.sin((f - 222) * 0.8) * win(f, 222, 232, 2, 2), 0.02 * Math.sin((f - 222) * 0.8) * win(f, 222, 232, 2, 2)]; o.mouth = f < 221 ? "purse" : f < 232 ? "flat" : "grin"; o.mk = 1; o.brow = 5 + 7 * win(f, 221, 250, 3, 3); o.bL = f < 221 ? 6 : 0; o.bend = 0.05 * stepOf(f, 209, 214) * (1 - stepOf(f, 230, 234)); o.sq = ring(f, BEAT.hand, 0.09, 4, 0.8) - 0.04 * win(f, 227, 232.5, 3, 1); o.hop = h > 0 && h < 8 ? 4 * 0.06 * (h / 8) * (1 - h / 8) : 0; o.tilt = 0.06 * Math.sin((f - 206) * 0.17); lids(o, Math.max(lidEnv(f, 219, 1, 1, 1), lidEnv(f, 242, 1, 1, 1))); return o; }
  if (id === 9) { jolts(o, f, 1); const k = stepOf(f, 251, 254); o.look = [T(f, [[250, 0], [256, -0.8], [263, -0.8], [266, 0.8], [272, 0.8], [276, 0]]), T(f, [[250, -0.5], [255, 0.8], [276, 0.8]])]; o.turn = T(f, [[250, 0], [256, -0.4], [263, -0.4], [266, 0.35], [272, 0.35], [276, 0.1]]); o.brow = 11 * k; o.worry = 7; o.mouth = f < 258 ? "o" : "wobble"; o.mk = 1; o.eyeK = 0.6; o.pupil = 0.72; o.lean = 0.06 * Math.sin((f - 250) * 0.45); o.sq -= 0.07; o.lR = [-0.06, 0]; o.lL = [0.06, 0]; o.aR = [0.05 + o.aR[0], 0.03 + o.aR[1]]; o.aL = [0.05 + o.aL[0], 0.03 + o.aL[1]]; return o; }
  if (id === 10) { jolts(o, f, 1.1); const g = stepOf(f, 293, 296); o.turn = T(f, [[280, -0.1], [284, 0.45], [310, 0.45]]); o.look = [T(f, [[280, -0.3], [284, 0.8], [303, 0.8], [306, 0.1]]), T(f, [[280, 0], [299, 0], [303, 0.45]])]; o.mouth = f < 291 ? "o" : f < 299 ? "wobble" : f < 304 ? "o" : "crook"; o.mk = 1; o.brow = 11; o.worry = 7 * g; o.eyeK = 0.5; o.pupil = 0.8; o.shrug += 0.05 * g * (1 - stepOf(f, 299, 302)); o.sq += ring(f, 284, -0.1, 4, 0.85) - 0.05 * g * (1 - stepOf(f, 298, 300)); o.lean = -0.045 * g * (1 - stepOf(f, 299, 303)); o.blush = 0.9 + 0.7 * g; lids(o, lidEnv(f, 289, 1, 1, 1)); return o; }
  if (id === 11) { jolts(o, f, 0.8); const g = 0.6 + 0.4 * Math.sin(f * 1.9) * 0.4; o.sq -= 0.13; o.cheek = 0.55 * g; o.mouth = "wobble"; o.mk = 1; o.brow = 4; o.worry = 9; o.look = [T(f, [[314, 0], [322, 0.7], [328, 0.7], [331, 0]]), T(f, [[314, 0], [330, 0], [334, -0.8]])]; lids(o, T(f, [[314, 0], [318, 0.45], [330, 0.45], [334, 0.1]])); o.shrug += 0.05; o.tilt = 0.025 * Math.sin(f * 1.7); o.lean = 0.02 * Math.sin(f * 0.7); o.lR = [-0.07, 0]; o.lL = [0.07, 0]; o.hatY = 0; o.hatR = 0.03 * Math.sin(f * 2); o.eyeK = 0.3; return o; }
  if (id === 12) { const u = f - 343, k = smooth(u / 9); o.hop = 0.17 * k + 0.012 * Math.sin(u * 0.4); o.sq = -0.12 * (1 - stepOf(f, 343, 346)) + 0.05 * k + ring(f, 345, 0.05, 4, 0.7); o.fly = 0.6 * k; o.hatY = 0.3 * smooth((u - 1) / 13); o.hatR = 0.3 * smooth((u - 1) / 15); o.hatX = 0.03 * k; o.look = [T(f, [[343, 0], [350, 0], [353, -0.7]]), T(f, [[343, -0.7], [349, -0.9], [354, 0.1]])]; o.mouth = "o"; o.mk = 1.1; o.brow = 13; o.eyeK = 0.8; o.pupil = 0.75; o.aR = [0.1 * k, 0.08 * k]; o.aL = [0.1 * k, 0.08 * k]; o.lR = [-0.05 * k, 0.03 * k]; o.lL = [0.05 * k, 0.07 * k]; o.lean = -0.05 * k; o.tilt = 0.06 * k; return o; }
  if (id === 13) { for (const b of [366, 374, 382]) o.sq += ring(f, b + 4, -0.1, 3, 0.9) - 0.0; o.hop = [366, 374, 382].reduce((q, b) => { const d = f - b - 3; return q + (d > 0 && d < 6 ? 0.2 * (d / 6) * (1 - d / 6) : 0); }, 0); o.turn = -0.35; o.look = [-0.7, T(f, [[362, -0.7], [382, -0.7], [389, -0.05]])]; o.mouth = f < 389 ? "o" : "grin"; o.mk = 0.8; o.brow = 11; o.eyeK = 0.5; o.hatY = 0.05 * Math.abs(Math.sin(f * 0.5)); o.blush = 1.1; return o; }
  if (id === 14) { const b = win(f, BEAT.bow + 4, 417, 5, 6), t = f - 398; o.turn = -0.38; o.look = [-0.8, -0.1]; o.happy = f > 409 && f < 419 ? 1 : 0; o.mouth = f < 408 ? "smile" : "grin"; o.mk = 1; o.brow = 8; o.blush = 1.6; o.bend = 0; o.lean = -0.03 * b; o.tilt = -0.05 * b + 0.02 * Math.sin(t * 0.2); o.sq = -0.05 * b + ring(f, 412, 0.05, 4, 0.8); o.shrug = 0.04 * b; o.eyeK = 0.25; o.wet = 0.5; lids(o, lidEnv(f, 402, 1, 1, 1)); return o; }
  if (id === 15) { let h = 0, q = 0; for (const b of [BEAT.try1, 441]) { const d = f - b; if (d > -8 && d < 0) { const u = (d + 8) / 8; h += 4 * 0.13 * u * (1 - u); q += 0.06; } q += ring(f, b, -0.14, 3, 0.9); } const n = stepOf(f, 445, 448); o.hop = h; o.sq = q + STUB.h * 0; o.p = [p[0], p[1] + STUB.h * ([BEAT.try1, 441].reduce((a, b) => a + ring(f, b, -0.12, 3, 0.9), 0) + 0.07 * stepOf(f, BEAT.seven - 1, BEAT.face)), p[2]]; o.look = [T(f, [[427, 0], [448, 0], [452, 0.3]]), T(f, [[427, 0.8], [457, 0.85]])]; o.brow = -4 + 14 * n; o.worry = n > 0.5 ? 7 : -6; o.mouth = f < 444 ? (h > 0.06 ? "o" : "frown") : f < 451 ? "o" : "wobble"; o.mk = 0.9; o.eyeK = 0.2 + 0.5 * n; o.pupil = 1 - 0.3 * n; o.hatY = 0.6 * h; o.aR = [0.5 * h, 0.35 * h]; o.aL = [0.5 * h, 0.35 * h]; o.sq += ring(f, 445, 0.07, 4, 0.8); o.lean = -0.03 * n; lids(o, lidEnv(f, 455, 1, 1, 1)); return o; }
  if (id === 16) { const k = stepOf(f, 464, 476); o.look = [0, 0.8]; o.pitch = 0.3; o.brow = 12; o.worry = 8; o.mouth = f < 470 ? "wobble" : "o"; o.mk = 1; o.eyeK = 0.5 + 0.4 * k; o.pupil = 0.85 - 0.3 * k; o.shrug = 0.05 * k; o.sq = -0.03 * k + 0.008 * k * Math.sin(f * 2.3); o.tilt = 0.03 * k * Math.sin(f * 2.3); o.lean = -0.02 * k; lids(o, lidEnv(f, 467, 1, 0.5, 1)); return o; }
  if (id === 17) { const q = flipAt(f); o.look = [0, -0.3]; o.brow = 14; o.worry = 7; o.mouth = "o"; o.mk = 1.2; o.eyeK = 0.9; o.pupil = 0.55; o.hatY = f < 492 ? 0.2 * Math.sin(clamp01((f - 479) / 13.5) * Math.PI) : 0 * Math.sin(clamp01((f - 479) / 15) * Math.PI); if (q) { const c = 0.82; o.lean = q.a; o.hop = q.y + c - c * Math.cos(q.a); o.p = [p[0] - c * Math.sin(q.a), p[1], p[2]]; o.sq = 0.03; o.aR = [0.08, 0.06]; o.aL = [0.08, 0.06]; o.lR = [-0.04, 0.02]; o.lL = [0.04, 0.02]; } else o.sq = f < 482 ? -0.12 : ring(f, BEAT.flipEnd, -0.2, 3, 0.9); return o; }
  if (id === 18) { const w = stepOf(f, BEAT.wave + 2, BEAT.wave + 6); o.turn = T(f, [[494, 0.1], [500, 0.5], [523, 0.5], [527, 0.05]]); o.look = [T(f, [[494, 0], [499, 0.85], [523, 0.85], [526, 0]]), T(f, [[494, 0], [499, -0.5], [523, -0.5], [526, 0]])]; o.mouth = f < 506 ? "o" : f < 526 ? "crook" : "flat"; o.mk = 0.9; o.brow = 7 + 3 * w; o.hatR = 0.12 * (1 - stepOf(f, 496, 502)); o.sq = ring(f, 494, -0.08, 4, 0.8); o.tilt = 0.06 * w + 0.09 * Math.sin((f - 505) * 0.5) * Math.exp(-Math.max(0, f - 505) / 9) * w; o.blush = 1.2; lids(o, Math.max(lidEnv(f, 511, 1, 1, 1), lidEnv(f, 525, 1, 1, 1))); o.eyeK = 0.25; return o; }
  if (id === 19) { const b = f - BEAT.board35; o.look = [T(f, [[534, 0], [540, 0], [542, 0.3]]), T(f, [[534, 0], [538, 0.9], [543, 0.9], [547, -0.9], [554, -0.9], [557, 0.8]])]; o.pitch = T(f, [[534, 0], [538, 0.4], [543, 0.4], [547, -0.4], [554, -0.4], [557, 0.3]]); o.mouth = f < 546 ? "wobble" : "o"; o.mk = 0.8; o.brow = 8; o.worry = 7; o.eyeK = 0.4; o.sq = b > 0 ? ring(f, BEAT.board35 + 2, -0.1, 4, 0.8) : 0; o.hatY = b > 2 ? 0.05 * Math.sin(clamp01((b - 2) / 8) * Math.PI) : 0; o.shrug = 0.03; return o; }
  if (id === 20) { const s = f - BEAT.short; o.look = [T(f, [[562, 0], [577, 0], [581, 0.75], [588, 0.75], [591, 0]]), T(f, [[562, 0.7], [567, 0], [580, 0.1]])]; o.turn = T(f, [[562, 0], [577, 0], [581, 0.35], [588, 0.35], [591, 0]]); lids(o, Math.max(0.42, lidEnv(f, 586, 1, 1.5, 1))); o.mouth = "flat"; o.mk = 1; o.brow = -1; o.sq = s > 0 ? -0.055 * stepOf(f, 571, 576) + ring(f, BEAT.short, -0.1, 4, 0.8) : 0.01; o.shrug = -0.02 * stepOf(f, 572, 577); o.wide = 0.8; o.hatR = 0.06 * stepOf(f, 571, 575); o.hatX = 0.0; return o; }
  if (id === 21) { const k = f - BEAT.foldM; if (f >= 612) { hookAct(o, Math.max(-7, f - TOTAL)); const u = 1 - stepOf(f, 612, 616), d = f - 614; o.pitch = -0.5 * u; o.look = [o.look[0], o.look[1] * (1 - u) - 0.9 * u]; if (d > 0 && d < 7) o.hop += 4 * 0.13 * (d / 7) * (1 - d / 7); if (f < 617) { o.mouth = "o"; o.mk = 0.8; } return o; } o.turn = T(f, [[594, 0.4], [606, 0.4], [609, 0]]); o.look = [T(f, [[594, 0.8], [606, 0.8], [609, 0.2]]), T(f, [[594, 0.1], [599, 0.6], [603, 0.4], [606, -0.9]])]; o.mouth = k < 0 ? "purse" : "o"; o.mk = 0.9; o.brow = 7 + 6 * stepOf(f, 604, 607); o.eyeK = 0.25 + 0.5 * stepOf(f, 604, 607); o.pitch = -0.5 * stepOf(f, 605, 609); o.sq = ring(f, BEAT.foldM, 0.08, 4, 0.8); o.hatY = k > 0 ? 0.1 * Math.sin(clamp01(k / 8) * Math.PI) : 0; o.hop = k > 0 && k < 7 ? 0.2 * (k / 7) * (1 - k / 7) : 0; lids(o, k < 0 ? 0.25 : 0); return o; }
  return o;
};
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => { const f = Math.round(t * FPS * 1000) / 1000, p = placeOf(who, f); return p ? beanAct(f, p) : OFF; };

// ---------------- the comment bubble: on the calm floor, no caption any more ----------------
export const BUBBLE_SCR: [number, number] = [0.5, 0.8];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BEAT.bubble - 1, BEAT.bubble + 5, BEAT.bubbleOff - 4, 4);

// ---------------- palette ----------------
export const FQ_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  tom: "#ee4a34", tomDk: "#b32a30", mint: "#3fd0a6", mintDk: "#1c9484", navy: "#2a3f96", navyDk: "#18235c", must: "#f0a81e", mustDk: "#c4761a", shoe: "#2c2350", shoeDk: "#181034",
  /** the paper: its blue outside, its pale inside */
  p0: "#2f78dc", p1: "#255fc0", p2: "#1c4a9e", p3: "#bfe4ff", p4: "#f4fbff",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (in the frame of the cards; every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" | "dive" | "hit" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base); yaw (deg) = the lens swings round the subject; cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? 1.3, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: 0, ease: o.ease };
};
const O: V3 = [0, 0, 0];
/** feet at .708, the edge of the block just under them */
const RIDE = (f: number, w: number, yaw = 0, ease?: CK["ease"], x = 0, fy = 0.708, cy = 0.72) => FR(f, [x, 0, 0], w, fy, 40, yaw, { hy: 0, cy, ease });
/** from above: a wide lens close over him */
const TOPV = (f: number, w: number, ease?: CK["ease"], fy = 0.742, cy = 2.0, x = 0) => FR(f, [x, 0, 0], w, fy, 60, 0, { hy: 0, cy, ease });
export const CAM_HOOK = (f: number, ease?: CK["ease"]) => TOPV(f, 1.64, ease, 0.752, 2.0);
export const CAMS: Record<number, CK[]> = {
  1: [CAM_HOOK(0), TOPV(32, 1.7, "push", 0.754)],
  2: [RIDE(32, 2.14, -6, undefined, 0, 0.732), RIDE(61, 2.06, 6, "push", 0, 0.732)],
  3: [TOPV(61, 1.68, undefined, 0.752), TOPV(82, 1.56, "push", 0.752)],
  4: [RIDE(82, 1.86), RIDE(100, 1.78, 0, "push")],
  5: [FR(100, O, 1.62, 0.715, 40, 0, { hy: 0, cy: 0.45 }), FR(108, O, 1.62, 0.715, 40, 0, { hy: 0, cy: 0.45, ease: "lin" }), FR(118, O, 1.66, 0.715, 40, 0, { hy: 0, cy: 0.5, ease: "in" }), FR(128, O, 1.7, 0.715, 40, 0, { hy: 0, cy: 0.6, ease: "in" }), FR(135, O, 1.82, 0.715, 40, 0, { hy: 0, cy: 0.7, ease: "hit" })],
  6: [RIDE(135, 1.82, -8), RIDE(172, 1.72, -4, "push")],
  7: [FR(172, [0.02, 0, 0], 1.7, 0.7, 40, 0, { hy: 0, cy: 0.42 }), FR(206, [0.02, 0, 0], 1.65, 0.7, 40, 0, { hy: 0, cy: 0.42, ease: "push" })],
  8: [FR(206, [0, 0, 0], 1.84, 0.72, 40, -9, { hy: 0.62, cy: 1.0 }), FR(231, [0, 0, 0], 1.76, 0.72, 40, -5, { hy: 0.62, cy: 1.0, ease: "push" }), FR(236, [0, 0, 0], 1.68, 0.72, 40, 0, { hy: 0.62, cy: 1.0, ease: "hit" }), FR(250, [0, 0, 0], 1.65, 0.72, 40, 0, { hy: 0.62, cy: 1.0, ease: "lin" })],
  9: [TOPV(250, 1.66), TOPV(280, 1.56, "push")],
  10: [RIDE(280, 1.86), RIDE(314, 1.78, 0, "push")],
  11: [RIDE(314, 1.78, 9), RIDE(343, 1.68, 5, "push")],
  12: [RIDE(343, 1.88, 9), RIDE(362, 2.0, 5, "hit")],
  13: [RIDE(362, 1.9), RIDE(398, 1.84, 0, "push")],
  14: [RIDE(398, 1.86, -10, undefined, 0, 0.712, 0.6), RIDE(427, 1.8, -6, "push", 0, 0.712, 0.6)],
  15: [FR(427, O, 2.26, 0.715, 40, 0, { hy: 0, cy: 0.75 }), FR(443, O, 2.24, 0.715, 40, 0, { hy: 0, cy: 0.75, ease: "lin" }), FR(447, O, 2.14, 0.715, 40, 0, { hy: 0, cy: 0.75, ease: "hit" }), FR(461, O, 2.12, 0.715, 40, 0, { hy: 0, cy: 0.75, ease: "lin" })],
  16: [FR(461, O, 1.7, 0.71, 40, 0, { hy: 0, cy: 0.7 }), FR(479, O, 1.58, 0.71, 40, 0, { hy: 0, cy: 0.7, ease: "push" })],
  17: [FR(479, O, 2.2, 0.715, 40, 0, { hy: 0, cy: 0.75 }), FR(483, O, 2.28, 0.715, 40, 0, { hy: 0, cy: 0.75, ease: "hit" }), FR(494, O, 2.2, 0.715, 40, 0, { hy: 0, cy: 0.75, ease: "lin" })],
  18: [FR(494, [0.08, 0, 0], 1.6, 0.455, 40, 0, { cy: 1.2 }), FR(517, [0.08, 0, 0], 1.52, 0.455, 40, 0, { cy: 1.2, ease: "push" }), FR(534, [0.08, 0, 0], 1.5, 0.455, 40, 0, { cy: 1.2, ease: "lin" })],
  19: [TOPV(534, 1.8, undefined, 0.755), TOPV(562, 1.7, "push", 0.755)],
  20: [RIDE(562, 1.84, 5, undefined, 0.02, 0.698, 0.5), RIDE(594, 1.74, 1, "push", 0.02, 0.698, 0.5)],
  21: [FR(594, O, 1.72, 0.72, 40, 0, { hy: 0, cy: 0.9 }), FR(607, O, 1.7, 0.72, 40, 0, { hy: 0, cy: 0.9, ease: "lin" }), { ...CAM_HOOK(TOTAL, "in") }],
};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "dive" ? u * u : Z.ease === "hit" ? 1 - Math.pow(1 - u, 2.4) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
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
/** a point from the frame of the cards into the true world (tilt a) */
export const toWorld = (q: V3, a: number): V3 => [q[0], q[1] * Math.cos(a) + q[2] * Math.sin(a), q[2] * Math.cos(a) - q[1] * Math.sin(a)];
/** the focus point (world) + the lens blur (off: every line stays clean) */
export const dofAt = (_id: number, _f: number): { cInf: number; focus: V3; grade?: number } => ({ cInf: 0, focus: [0, 1.2, 0], grade: 0.5 });
