// OWNER: lead. "Moon" (THE MOON IS TRICKING YOUR BRAIN). The moon looks huge at the horizon and small high up, but its size in the sky never changes: the brain does it (Kaufman & Rock 1962).
// Bean Stories short, timed to words.ts. TOTAL 816 frames (27.2 s); the mix is exactly MIX_SAMPLES = 1305600 samples at 48 kHz.
//
// THE PICTURE IDEA: a tiny golden FENNEC FOX is in love with the huge moon; BEAN wants the perfect photo. A small soft SQUARE FRAME (the photo's own) is the ruler: it fits the moon at every height.
//   THE LAST LAUGH: behind the hill a second "giant golden moon" rises ... it is the fox, rolled up and fast asleep.
// ONE TABLE: MOONK (where the moon stands on screen and how big the brain makes it), MOON_EV (its events), FRAME_EV, HOUSES + houseAt (the lights), HOPS, FOX_BEATS, rollAt, nightAt, laughAt. Picture and
//   sound both read it: `node out/moon/cues.mjs [out.json]` prints it.
// PLACES (metres; the lens looks along - z): A = BEAN's photo rock, B = the ledge (two-shots), C = the dune of the last laugh, TOWN (z -36 .. -58, on a low plateau), LAB (200, 0, 0) = the scientists' clay room.
// SAFETY + gates: projects/moon-short/MOON_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 816;
export const MIX_SAMPLES = 1305600;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

export const HOOK_LINES = ["THE MOON", "IS TRICKING", "*YOUR BRAIN*"];
export const HOOK_OUT = 58, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.285, HOOK_SIZE = 108, HOOK_WORD_GAP = 0.14;
export const HOOK_PULSE = [13, 39];
export const CAP_OFF: [number, number] = [0, 61];
/** THE CAPTION HEIGHT per picture [from, to, y] (allowed .74 - .81; changes only on cuts) */
export const CAP_Y: [number, number, number][] = [[0, 61, 0.8], [61, 109, 0.8], [109, 172, 0.8], [172, 205, 0.81], [205, 239, 0.81], [239, 303, 0.8], [303, 411, 0.815], [411, 442, 0.81], [442, 508, 0.8], [508, 562, 0.81], [562, 636, 0.81], [636, 674, 0.8], [674, 711, 0.81], [711, TOTAL + 1, 0.8]];
/** THE LOOP grid: 816 frames = 64 beats = 16 bars of 4/4 at 141.18 BPM (or 32 half-time beats at 70.6); beat k starts at frame k * BEAT_P = sample k * BEAT_SAMPLES (20400, exact) */
export const LOOP_N = 32, BEATS = 64;
export const BEAT_P = TOTAL / BEATS, BEAT_SAMPLES = MIX_SAMPLES / BEATS;
export const BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  huge: WF.huge, foxFall: 44, foxThud: 51, close: 61, crouch: 64, pose: 73, flash: WF.photo, printUp: 85, printLand: 100, printCut: 109, tiny: WF.tiny, react: 140, look1: 149, look2: 157, deadpan: 165,
  weird: WF.now, sunOut: 189, right: WF.the3, lift: 208, click: WF.right, never: WF.the4, fit0: 257, fit1: 266, fit2: 275, arc: WF.low, go: 319, high: WF.high, framesOn: WF.basically, slide: 369, same: WF.size,
  brain: WF.but, houses: WF.houses, hills: WF.hills, hold: WF.it2, giant: WF.giant, upside: WF.now2, roll0: WF.upside, roll1: 594, hatOff: 592, shrink: WF.shrinks, land: 624,
  argue: WF.and6, punch: WF.argue, why: WF.why, end: WF.has, bubble: WF.happened, tell: WF.tell, labelsOff: 771,
  laugh: 776, rise: 777, ears: 791, eye: 797, loopCut: 804, endF: TOTAL,
} as const;

export type Look = "dusk" | "night" | "lab";
export type Place = "desert" | "lab";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 61, look: "dusk", place: "desert", light: "golden" },      // THE HOOK
  { id: 2, a: 61, b: 172, look: "dusk", place: "desert", light: "golden" },    // THE PHOTO: flash -> print -> TINY -> the silent looks
  { id: 3, a: 172, b: 303, look: "dusk", place: "desert", light: "golden" },   // THE WEIRD PART (dusk -> night) -> the frame fits -> it never grew
  { id: 4, a: 303, b: 411, look: "night", place: "desert", light: "golden" },  // LOW MOON, HIGH MOON
  { id: 5, a: 411, b: 562, look: "night", place: "desert", light: "golden" },  // THE BRAIN -> between the houses -> GIANT
  { id: 6, a: 562, b: 636, look: "night", place: "desert", light: "golden" },  // UPSIDE DOWN
  { id: 7, a: 636, b: 711, look: "lab", place: "lab", light: "golden" },       // SCIENTISTS STILL ARGUE
  { id: 8, a: 711, b: TOTAL, look: "night", place: "desert", light: "golden" },// HAPPENED TO YOU? -> the last laugh -> THE LOOP (hook run-up from 804: hookSide)
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (cause: the last strip of sun goes out behind the rocks) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [["dusk", "night", 180, 197, "desert"]];
export const CUTS = [61, 109, 140, 172, 205, 239, 303, 411, 442, 508, 562, 636, 674, 711, 750, 776, 804];
export const shotAt = (f: number) => { for (const s of SHOTS) if (f >= s.a && f < s.b) return s; return SHOTS[SHOTS.length - 1]; };
export const layersAt = (f: number): { id: number; alpha: number }[] => [{ id: shotAt(f).id, alpha: 1 }];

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
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
/** the hook runs on loop-wrapped frames (-12 .. 61) */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
export const cutAt = (f: number): [number, number] => { let a = 0, b: number = TOTAL; for (const c of CUTS) { if (c <= f) a = c; else { b = c; break; } } return [a, b]; };
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** a move from a to b that winds up (an), whips over (d frames) and overshoots (ov), then settles */
export const whip = (f: number, f0: number, d: number, an = 0.12, ov = 0.1) => { const u = (f - f0) / d; return u <= 0 ? 0 : u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.6) * Math.cos((f - f0 - d) * 0.85); };

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
export const A: V3 = [0, 0, 0], B: V3 = [-3.4, 0, 3], C: V3 = [15, 0, 7], LAB: V3 = [200, 0, 0];
/** THE PHOTO ROCK (centre, half width, half depth, top); the box camera and the leaning print on it */
export const ROCK = { c: at(A, 0.52, 0, -0.22) as V3, rx: 0.78, rz: 0.56, top: 0.66 };
export const BOX: V3 = [0.17, 0.66, -0.3], BOX_S: V3 = [0.44, 0.38, 0.3], PRINT: V3 = [0.17, 0.665, 0.07], PRINT_S = 0.46, PRINT_TILT = 0.2;
/** the pea moon in the print (0..1 from the print's top left corner) + its size (fraction of the print) */
export const PEA: [number, number, number] = [0.71, 0.3, 0.2];
/** THE LEDGE behind the two-shots (B and C have the same rock): centre offset, half width, top */
export const LEDGE = { off: [0, 0, -1.15] as V3, rx: 0.95, rz: 0.5, top: 0.8 };
/** the ground: calm where people stand, dunes further out, the town's plateau */
export const TOWN_Y = 1.5, TOWN_Z0 = -35, POND: [number, number, number, number] = [9.5, -19, 5.2, 2.6];
export const terrAt = (x: number, z: number): number => {
  const calm = Math.max(0, 1 - Math.min(Math.hypot(x / 4.4, (z - 0.8) / 4.2), Math.hypot((x - C[0]) / 3.4, (z - C[2] - 0.2) / 2.6), Math.hypot((x - B[0]) / 3.4, (z - B[2] - 0.2) / 3.2)) * 0.82), k = smooth((1 - calm) * 1.5);
  let y = k * (0.42 * Math.sin(x * 0.21 + 0.9 * Math.sin(z * 0.13)) * Math.sin(z * 0.24 + 1.3) + 0.2 * Math.sin(x * 0.47 + z * 0.31 + 0.6));
  y += TOWN_Y * smooth((-z - 24) / 9) * (1 - 0.0 * x);
  const p = Math.hypot((x - POND[0]) / (POND[2] * 1.5), (z - POND[1]) / (POND[3] * 1.8)); y = y * smooth((p - 0.55) / 0.6) - 0.35 * smooth((1.05 - p) / 0.5);
  const d = Math.hypot((x - HILL[0]) / HILL[3], (z - HILL[2]) / HILL[4]); y += HILL[1] * Math.pow(smooth(1 - d), 1.0) * (1 + 0.12 * Math.sin(x * 0.9)); return y;
};
/** THE DUNE of the last laugh: x, height, z, radii (wide, lopsided) */
export const HILL: [number, number, number, number, number] = [16.6, 2.3, -1.2, 8.5, 5.2];
/** the low wall in the street where the fox sits (base) */
export const WALL_P: V3 = [0.62, TOWN_Y, -39.6];
export const WHERE = (f: number): "A" | "B" | "C" | "T" | "Z" | "L" => (hookSide(f) || f < 172 || (f >= 205 && f < 239) ? "A" : f >= 239 && f < 303 ? "Z" : f >= 442 && f < 508 ? "T" : f >= 636 && f < 711 ? "L" : f >= 750 ? "C" : "B");

// ================================================================ THE TABLE ================================================================
export type Folk = "bean" | "pal" | "ada";
export type Who = Folk | "fox";
export const FOLKS: Folk[] = ["bean", "pal", "ada"], ALL: Who[] = ["bean", "pal", "ada", "fox"];
export const SIZE: Record<Folk, number> = { bean: 1, pal: 1, ada: 0.96 };
export const headY = (w: Who) => (w === "fox" ? 0.3 : HEAD_Y * SIZE[w]);

/** HOPS [who, take-off, height m, frames in the air, crouch frames, squash] (landing = f + n) */
export type HopDef = { w: Who | "print" | "moon"; f: number; h: number; n: number; an: number; sq: number; quiet?: boolean };
export const HOPS: HopDef[] = [
  { w: "bean", f: BEAT.pose - 1, h: 0.07, n: 6, an: 8, sq: 0.15 }, { w: "print", f: 91, h: 0.3, n: 9, an: 3, sq: 0.1 }, { w: "fox", f: 68, h: 0.1, n: 6, an: 3, sq: 0.14 },
  { w: "fox", f: 224, h: 0.12, n: 7, an: 2, sq: 0.13, quiet: true }, { w: "fox", f: 392, h: 0.16, n: 8, an: 3, sq: 0.14 }, { w: "pal", f: 392, h: 0.05, n: 6, an: 2, sq: 0.1, quiet: true }, { w: "bean", f: 422, h: 0.03, n: 6, an: 3, sq: 0.05, quiet: true },
  { w: "fox", f: 534, h: 0.52, n: 19, an: 3, sq: 0.17 }, { w: "moon", f: 616, h: 0.05, n: 8, an: 2, sq: 0.12 },
  { w: "ada", f: 676, h: 0.06, n: 7, an: 3, sq: 0.11 }, { w: "pal", f: 683, h: 0.06, n: 7, an: 3, sq: 0.11 }, { w: "ada", f: 691, h: 0.05, n: 7, an: 2, sq: 0.07 }, { w: "pal", f: 692, h: 0.05, n: 7, an: 2, sq: 0.07 },
  { w: "bean", f: 790, h: 0.05, n: 6, an: 2, sq: 0.11 }, { w: "pal", f: 791, h: 0.06, n: 6, an: 2, sq: 0.11 },
];
/** ONE-OFF EVENTS [frame, kick 0..1.6, what]: camera bump + a thud in the sound */
export type Ev = { f: number; kick: number; id: string };
export const EVENTS: Ev[] = [
  { f: 40, kick: 0.9, id: "huge" }, { f: BEAT.foxThud, kick: 0.5, id: "foxThud" }, { f: BEAT.printLand, kick: 0.4, id: "printLand" }, { f: 119, kick: 0.6, id: "tiny" }, { f: BEAT.click, kick: 0.8, id: "click" },
  { f: BEAT.fit0 + 4, kick: 0.25, id: "fit" }, { f: BEAT.fit1 + 4, kick: 0.25, id: "fit" }, { f: BEAT.fit2 + 4, kick: 0.25, id: "fit" }, { f: BEAT.same, kick: 1.0, id: "same" }, { f: BEAT.giant + 1, kick: 1.6, id: "giant" }, { f: BEAT.land, kick: 0.7, id: "shrinkLand" }, { f: BEAT.ears, kick: 0.5, id: "ears" },
];
/** THE MOON'S EVENTS for picture + sound: rise (from, to), inflate steps, the held breath, deflate, a shy shake */
export type MoonEv = { f: number; b?: number; kind: "rise" | "inflate" | "breath" | "giant" | "deflate" | "shake" | "travel" | "wake"; k: number };
export const MOON_EV: MoonEv[] = [
  { f: -12, b: 36, kind: "rise", k: 0.5 }, { f: 37, b: 43, kind: "inflate", k: 1 }, { f: 214, b: 223, kind: "deflate", k: 0.7 }, { f: 244, b: 256, kind: "shake", k: 1 }, { f: BEAT.go, b: 338, kind: "travel", k: 1 }, { f: 364, kind: "wake", k: 0.5 },
  { f: 460, b: 465, kind: "inflate", k: 0.25 }, { f: 472, b: 477, kind: "inflate", k: 0.4 }, { f: 485, b: 490, kind: "inflate", k: 0.55 }, { f: 499, b: 504, kind: "inflate", k: 0.7 }, { f: 511, b: 533, kind: "breath", k: 1 }, { f: 533, b: 538, kind: "giant", k: 1 }, { f: 612, b: 624, kind: "deflate", k: 1 },
];
/** THE SQUARE FRAME (the ruler): it snaps shut round the moon [frame, what] */
export const FRAME_EV: { f: number; id: "lift" | "click" | "fit" | "pop" | "slide" | "same" }[] = [
  { f: BEAT.lift, id: "lift" }, { f: BEAT.click, id: "click" }, { f: BEAT.fit0 + 4, id: "fit" }, { f: BEAT.fit1 + 4, id: "fit" }, { f: BEAT.fit2 + 4, id: "fit" }, { f: 362, id: "pop" }, { f: 366, id: "pop" }, { f: BEAT.slide, id: "slide" }, { f: BEAT.same, id: "same" },
];
/** THE FOX'S BEATS (sound: tiny squeaks, the sniff, the snore) */
export const FOX_BEATS: { f: number; kind: "sigh" | "fall" | "thud" | "pose" | "sniff" | "tilt" | "puff" | "joy" | "land" | "nod" | "yawn" | "ears" | "eye" }[] = [
  { f: 40, kind: "sigh" }, { f: BEAT.foxFall, kind: "fall" }, { f: BEAT.foxThud, kind: "thud" }, { f: 74, kind: "pose" }, { f: 144, kind: "sniff" }, { f: 148, kind: "sniff" }, { f: 159, kind: "tilt" }, { f: 512, kind: "puff" }, { f: 534, kind: "joy" }, { f: 553, kind: "land" },
  { f: 652, kind: "nod" }, { f: 668, kind: "nod" }, { f: 683, kind: "nod" }, { f: 697, kind: "nod" }, { f: 730, kind: "yawn" }, { f: BEAT.ears, kind: "ears" }, { f: BEAT.eye, kind: "eye" },
];
export const FLASH_F = BEAT.flash;
/** the camera's soft white pulse 0..1 (never a full white picture) */
export const flashAt = (f: number) => (f < FLASH_F - 0.5 || f > FLASH_F + 11 ? 0 : k1(f, [[FLASH_F - 1, 0], [FLASH_F, 1], [FLASH_F + 2, 0.72], [FLASH_F + 11, 0]]));
/** 0 dusk .. 1 night; the last strip of sun 1 .. 0 */
export const nightAt = (f: number): number => (hookSide(f) ? 0 : smooth((f - 180) / 17));
export const sunAt = (f: number): number => (hookSide(f) ? 1 : f < 176 ? 1 : 1 - smooth((f - 176) / 13));
/** THE PICTURE ROLLS (rad): a small wind-up the other way, over, past it, settled at 600 */
export const rollAt = (f: number): number => { if (f < 570 || f >= 636) return 0; if (f < 577) return -0.09 * smooth((f - 570) / 6); const u = clamp01((f - 577) / 17), e = 0.35 * u * u * u + 0.65 * smooth(u); return f < 594 ? -0.09 + (Math.PI + 0.09 + 0.1) * e : Math.PI + 0.1 * Math.exp(-(f - 594) / 2.6) * Math.cos((f - 594) * 0.62); };

/** THE TOWN: [x, z, width, height, depth, wall 0..4, turn, kind 0 plain / 1 with a side wing / 2 stepped] sorted by when they light up (from "houses" on) */
export type House = { x: number; z: number; w: number; h: number; d: number; c: number; ry: number; k: number };
const H = (x: number, z: number, w: number, h: number, d: number, c: number, ry: number, k: number): House => ({ x, z, w, h, d, c, ry, k });
export const HOUSES: House[] = [
  H(-3.3, -38, 3.0, 2.5, 2.8, 0, 0.3, 1), H(3.5, -38.8, 3.1, 2.9, 2.8, 1, -0.3, 2), H(-1.2, -55, 3.4, 2.6, 3, 3, 0.1, 1), H(2.6, -55.6, 3.0, 3.0, 3, 2, -0.1, 0), H(-3.5, -43.4, 3.0, 3.1, 2.8, 2, 0.28, 2), H(3.4, -44.2, 2.9, 2.5, 2.8, 3, -0.26, 1), H(-3.6, -48.8, 3.1, 2.7, 2.8, 1, 0.22, 1), H(3.6, -49.6, 3.2, 3.2, 2.8, 0, -0.22, 2),
  H(-7.4, -40.4, 3.2, 3.2, 3, 3, 0.16, 2), H(7.8, -41, 3.2, 2.5, 3, 2, -0.18, 1), H(-7.9, -46.6, 3.3, 2.6, 3, 0, 0.12, 1), H(8.0, -47.4, 3.1, 3.4, 3, 1, -0.12, 2), H(-11.8, -42, 3.2, 2.6, 3, 1, 0.2, 1), H(12.2, -42.6, 3.4, 3.0, 3, 0, -0.2, 2),
  H(-12.4, -48.4, 3.2, 3.3, 3, 2, 0.1, 2), H(12.6, -49, 3.2, 2.7, 3, 3, -0.1, 1), H(-16.6, -45, 3.3, 2.8, 3, 0, 0.24, 1), H(17, -45.6, 3.4, 3.2, 3, 1, -0.24, 2),
];
/** the frame house i lights up in "sees houses and hills" (one after another on the beat's quarters) */
export const LIGHT_F = HOUSES.map((_h, i) => Math.round(442 + i * (BEAT_P / 4)));
export const houseAt = (i: number, f: number): { lit: number; hop: number; bend: number } => {
  const h = HOUSES[i], g = LIGHT_F[i], T = f >= 442 && f < 508, lit = hookSide(f) || f < 172 ? (i % 3 === 0 ? 0.9 : i % 3 === 1 ? 0.55 : 0.25) : T ? 0.06 + 0.94 * smooth((f - g) / 3) : 0.95, pop = T ? ring(f, g, 0.1, 4, 0.7) : 0;
  const b = f >= 508 && f < 562 ? whip(f, BEAT.giant - 1, 6, 0.1, 0.35) : 0, st = T ? [460, 472, 485, 499].reduce((s, q, j) => s + (0.16 + 0.05 * j) * smooth((f - q) / 5), 0) : 0;
  return { lit, hop: pop, bend: Math.sign(h.x) * (0.34 * b + 0.1 * st) * Math.min(1, 6 / Math.max(3, Math.abs(h.x))) };
};
/** the hills behind the town answer on "hills" (a soft rim of light runs over them) */
export const hillsAt = (f: number) => (f >= 442 && f < 508 ? win(f, 458, 486, 4, 14) : 0);

/** THE MOON per picture [from, to, reference frame (-1 = glued to the lens), keys [f, x, y, d]]: x, y = screen fractions of its centre, d = its diameter as a fraction of the frame width, seen by the UNROLLED camera of
 *  the reference frame. MOON_TRUE = its true size (the photo's pea). */
export const MOON_TRUE = 0.068;
export type MoonSeg = { a: number; b: number; ref: number; K: number[][] };
export const MOONK: MoonSeg[] = [
  { a: -12, b: 61, ref: 0, K: [[-14, 0.54, 0.53, 0.8], [33, 0.54, 0.435, 0.82], [37, 0.54, 0.445, 0.78], [42, 0.53, 0.405, 0.99], [46, 0.53, 0.412, 0.94], [61, 0.53, 0.405, 0.96]] },
  { a: 61, b: 109, ref: 61, K: [[61, 0.67, 0.335, 0.6], [109, 0.67, 0.325, 0.6]] },
  { a: 109, b: 140, ref: 109, K: [[109, 0.5, -0.5, 0.5]] },
  { a: 140, b: 172, ref: 140, K: [[140, 0.6, 0.33, 0.6], [172, 0.6, 0.325, 0.6]] },
  { a: 172, b: 205, ref: 172, K: [[172, 0.54, 0.31, 0.56], [205, 0.54, 0.305, 0.56]] },
  { a: 205, b: 239, ref: 205, K: [[205, 0.67, 0.27, 0.44], [213, 0.67, 0.27, 0.46], [216, 0.67, 0.272, 0.3], [219, 0.67, 0.272, 0.15], [223, 0.67, 0.272, MOON_TRUE], [239, 0.67, 0.272, MOON_TRUE]] },
  { a: 239, b: 303, ref: -1, K: [[239, 0.5, 0.42, 0.61], [303, 0.5, 0.42, 0.61]] },
  { a: 303, b: 411, ref: 303, K: [[303, 0.23, 0.355, 0.2], [319, 0.23, 0.355, 0.2]] },   // (the rest: arcAt)
  { a: 411, b: 442, ref: 411, K: [[411, 0.77, 0.27, 0.2], [442, 0.77, 0.27, 0.2]] },
  { a: 442, b: 508, ref: -1, K: [[442, 0.5, 0.345, 0.27], [460, 0.5, 0.345, 0.27], [463, 0.5, 0.34, 0.36], [466, 0.5, 0.343, 0.33], [472, 0.5, 0.343, 0.33], [475, 0.5, 0.335, 0.44], [478, 0.5, 0.338, 0.41], [485, 0.5, 0.338, 0.41], [488, 0.5, 0.33, 0.54], [491, 0.5, 0.332, 0.5], [499, 0.5, 0.332, 0.5], [502, 0.5, 0.32, 0.66], [505, 0.5, 0.324, 0.62], [508, 0.5, 0.324, 0.62]] },
  { a: 508, b: 562, ref: 508, K: [[508, 0.53, 0.33, 0.6], [514, 0.53, 0.33, 0.63], [528, 0.53, 0.33, 0.66], [533, 0.53, 0.335, 0.6], [537, 0.5, 0.31, 1.36], [541, 0.495, 0.315, 1.22], [545, 0.485, 0.312, 1.27], [562, 0.445, 0.312, 1.26]] },
  { a: 562, b: 636, ref: 562, K: [[562, 0.5, 0.36, 0.6], [608, 0.5, 0.36, 0.6], [612, 0.5, 0.36, 0.66], [616, 0.5, 0.37, 0.3], [621, 0.5, 0.375, 0.1], [625, 0.5, 0.375, 0.125], [636, 0.5, 0.375, 0.12]] },
  { a: 636, b: 711, ref: 636, K: [[636, 0.5, -0.6, 0.3]] },
  { a: 711, b: 750, ref: -1, K: [[711, 0.935, 0.292, 0.1], [750, 0.935, 0.292, 0.1]] },
  { a: 750, b: 776, ref: -1, K: [[750, 0.1, 0.345, 0.12], [776, 0.1, 0.345, 0.12]] },
  { a: 776, b: 804, ref: 776, K: [[776, 0.17, 0.27, 0.2], [804, 0.17, 0.268, 0.2]] },
];
export const moonSeg = (f: number): MoonSeg => { const g = hookSide(f) ? clockOf(f) : f; return MOONK.find((s) => g >= s.a && g < s.b) ?? MOONK[0]; };
/** LOW MOON, HIGH MOON: the path of shot 4 (u 0 low .. 1 high), the stamps it leaves behind, the two framed moons side by side */
export const ARC_D = 0.2, STAMPS = [0, 0.38, 0.7];
export const arcP = (u: number): [number, number] => { const s = 1 - u; return [s * s * 0.23 + 2 * s * u * 0.36 + u * u * 0.76, s * s * 0.355 + 2 * s * u * 0.165 + u * u * 0.215]; };
export const arcU = (f: number) => (f < BEAT.go ? 0 : whip(f, BEAT.go - 5, 23, 0.03, 0.02));
/** 0 = they stand where they stood .. 1 = side by side */
export const sideK = (f: number) => whip(f, BEAT.slide - 3, BEAT.same - BEAT.slide + 2, 0.04, 0.05);
/** the shown moon at f: x, y, d (reference-screen units) */
export const moonShown = (f: number): [number, number, number] => {
  if (f >= 303 && f < 411) { const [x, y] = arcP(arcU(f)), k = sideK(f), bob = f < BEAT.go ? 0.006 * Math.sin((f - 303) * 0.35) : 0; return [x + (0.755 - x) * k, y + bob + (0.27 - y) * k, ARC_D + (0.255 - ARC_D) * k]; }
  const g = hookSide(f) ? clockOf(f) : f, s = moonSeg(f); return keys(g, s.K) as [number, number, number];
};
/** the second (low) moon of the comparison: undefined before it wakes */
export const lowMoon = (f: number): [number, number, number] | undefined => { if (f < 303 || f >= 411) return undefined; const [x, y] = arcP(0), k = sideK(f); return [x + (0.245 - x) * k, y + (0.27 - y) * k, ARC_D + (0.255 - ARC_D) * k]; };

/** THE LAST LAUGH: up 0..1 = the rolled-up fox over the crest, ear 0..1, eye 0..1 */
export const laughAt = (f: number): { on: boolean; up: number; ear: number; eye: number; br: number } => ({ on: f >= BEAT.laugh && f < BEAT.loopCut, up: f < BEAT.rise ? 0 : 1 - Math.pow(1 - clamp01((f - BEAT.rise) / 13), 2.4), ear: f < BEAT.ears ? 0 : whip(f, BEAT.ears - 2, 5, 0.1, 0.3), eye: smooth((f - BEAT.eye) / 2), br: Math.sin((f - 776) * 0.3) });

// ---------------- THE ACTING ----------------
export type Costume = "bean" | "pal" | "ada" | "coatA" | "coatP";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown" | "crook";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the base); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut);
 *  look [x, y] (y + = down); wide 0..1; brow (up +, px), bL / bR (one brow); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck, shrug (m); bend (waist, rad); aR / aL = arms [out, up] (m);
 *  worry (px); eyeK 0..1 (the eyes GROW), pupil (1 = normal), cheek 0..1 (full of air); hat 0..1 lifted off the head (m = x .2); fly 0..1 the hair stands / hangs away from the head.
 *  THE FOX: ear 0 up .. 1 flopped; tail = wag speed 0..1 */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; bend: number; aR: [number, number]; aL: [number, number]; worry: number; ear: number; eyeK: number; pupil: number; cheek: number; hat: number; hatOn: boolean; fly: number; tail: number; costume: Costume };
const P0 = (p: V3, o: Partial<Pose> = {}): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0.7, brow: 0, bL: 0, bR: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, bend: 0, aR: [0, 0], aL: [0, 0], worry: 0, ear: 0, eyeK: 0, pupil: 1, cheek: 0, hat: 0, hatOn: true, fly: 0, tail: 0.4, costume: "bean", ...o });
const OFF: Pose = { ...P0([0, -50, 0]), on: false };
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft landing squash that rings out */
export const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)) };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) };
};
const TWO = 0.43;
/** where everybody stands at frame f (undefined = not in the film now) */
export const placeOf = (w: Who, f: number): V3 | undefined => {
  const s = WHERE(f), hk = hookSide(f), lg = (o: V3, x = 0): V3 => at(o, LEDGE.off[0] + x, LEDGE.top, LEDGE.off[2] + 0.06);
  if (s === "A") {
    if (w === "bean") return hk ? at(A, -0.02, 0, 0) : f < 109 ? at(A, -0.4, 0, 0) : f < 140 ? undefined : at(A, -0.42, 0, 0);
    if (w === "fox") return hk ? [0.72, ROCK.top, 0.06] : f < 109 ? [0.68, ROCK.top, -0.14] : f >= 140 && f < 172 ? [0.7, ROCK.top, 0.02] : undefined; return undefined;
  }
  if (s === "B") { if (f >= 411 && f < 442) return w === "bean" ? at(B, -0.1, 0, 0) : undefined; if (w === "bean") return at(B, f >= 508 && f < 562 ? -0.3 : -TWO, 0, 0); if (w === "pal") return f >= 508 && f < 562 ? undefined : at(B, TWO, 0, 0); if (w === "fox") return f >= 508 && f < 562 ? lg(B, 0.42) : lg(B); return undefined; }
  if (s === "C") return w === "bean" ? at(C, -TWO, 0, 0) : w === "pal" ? at(C, TWO, 0, 0) : undefined;
  if (s === "T") return w === "fox" ? [WALL_P[0], WALL_P[1] + 0.55, WALL_P[2]] : undefined;
  if (s === "L") return w === "ada" ? at(LAB, -0.53, 0, 0) : w === "pal" ? at(LAB, 0.53, 0, 0) : w === "fox" ? at(LAB, 0, 0.72, -1.0) : undefined;
  return undefined;
};
/** eyes + head toward the moon in shot 4 (a tennis match): hx = the head's own screen x; lag frames */
const follow = (o: Pose, f: number, hx: number, lag: number, amp = 1) => {
  const g = Math.max(303, f - lag), [mx, my] = moonShown(g), l = lowMoon(g)!, sw = g >= 372 ? 0.5 + 0.5 * Math.sin((g - 372) * 0.3 - 1.2) : 1, x = g < 362 ? mx : l[0] + (mx - l[0]) * sw, y = g < 362 ? my : l[1] + (my - l[1]) * sw, dx = Math.max(-1, Math.min(1, (x - hx) * 1.9));
  o.turn = 0.62 * dx * amp; o.look = [0.95 * dx, Math.max(-0.95, (y - 0.56) * 2.6)]; o.pitch = -0.55; o.tilt = 0.09 * dx; o.lean = 0.05 * dx * amp; o.bend = 0.03 * dx;
};
const T = k1;
const beanAct = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, p = placeOf("bean", f0); if (!p) return OFF; const o = P0(p);
  if (hookSide(f0)) {             // amazed: he turns back to the moon ... HUGE: it nearly blows him over ... in love with the picture he will take
    const e = f >= 38 ? 1 : 0, h = smooth((f - 38) / 3);
    o.turn = T(f, [[-12, 0.42], [14, 0.46], [26, 0.6], [36, 0.55], [42, 0.7], [54, 0.62], [61, 0.6]]); o.look = [T(f, [[-12, 0.75], [36, 0.8], [61, 0.7]]), T(f, [[-12, -0.55], [30, -0.8], [42, -0.95], [61, -0.8]])]; o.pitch = T(f, [[-12, -0.45], [30, -0.65], [42, -0.95], [61, -0.8]]);
    o.brow = T(f, [[-12, 8], [30, 10], [42, 15], [61, 11]]); o.wide = 1; o.eyeK = T(f, [[-12, 0.15], [30, 0.25], [37, 0.2], [42, 0.95], [50, 0.75], [61, 0.7]]); o.mouth = f < 12 ? "smile" : f < 37 ? "grin" : f < 53 ? "o" : "grin"; o.mk = f < 37 ? 0.8 : f < 53 ? 0.75 : 1; o.blush = 0.8;
    o.lean = T(f, [[-12, 0.0], [12, 0.035], [30, 0.02], [37, 0.065], [42, -0.13], [47, -0.07], [54, -0.085], [61, -0.08]]); o.bend = T(f, [[-12, 0.0], [14, 0.03], [36, 0.05], [43, -0.09], [50, -0.03], [61, -0.04]]); o.tilt = T(f, [[-12, 0.02], [10, -0.05], [30, 0.03], [38, 0.06], [44, -0.13], [52, -0.07], [61, -0.08]]);
    o.sq = T(f, [[-12, 0], [33, 0.01], [37, -0.055], [41, 0.055], [46, -0.01], [50, 0.01], [61, 0.01]]); o.neck = 0.02 * h; o.shrug = T(f, [[-12, 0], [33, 0.006], [37, -0.012], [42, 0.035], [50, 0.014], [61, 0.01]]); o.aR = [0.02 * h, 0.03 * h]; o.aL = [0.02 * h, 0.03 * h]; o.hat = e * Math.max(0, 0.9 * Math.sin(clamp01((f - 38) / 8) * Math.PI)); return o;
  }
  if (f < 109) {                  // THE PHOTO: he makes himself small ... UP into the pose ... frozen by the flash ... where is it?
    o.turn = T(f, [[61, 0.4], [66, 0.1], [84, 0.05], [90, 0.55], [109, 0.62]]); o.look = [T(f, [[61, 0.5], [66, 0.35], [72, 0.1], [84, 0.05], [88, 0.85], [109, 0.9]]), T(f, [[61, -0.2], [66, 0.1], [84, 0.05], [89, -0.15], [95, -0.45], [101, 0.45], [109, 0.45]])];
    o.brow = T(f, [[61, 6], [68, -3], [73, 13], [84, 12], [92, 9], [109, 4]]); o.mouth = f < 72 ? "purse" : f < 94 ? "grin" : "o"; o.mk = f < 94 ? 1 : 0.35; o.wide = 1; o.eyeK = T(f, [[72, 0], [77, 0.7], [88, 0.35], [109, 0.3]]); o.pupil = T(f, [[75, 1], [77, 0.55], [84, 0.6], [90, 1]]);
    o.lean = T(f, [[61, -0.04], [70, 0.05], [74, -0.07], [84, -0.06], [91, 0.05], [109, 0.075]]); o.bend = T(f, [[61, 0], [70, -0.03], [75, 0.05], [84, 0.045], [92, 0.05], [109, 0.06]]); o.tilt = T(f, [[61, 0], [70, 0.05], [75, -0.12], [84, -0.11], [92, 0.06], [109, 0.09]]); o.shrug = T(f, [[61, 0], [70, 0.03], [74, 0.012], [109, 0]]);
    const po = win(f, 72, 89, 3, 5); o.aR = [0.05 * po, 0.05 * po]; o.aL = [0.05 * po, 0.05 * po]; o.sq = 0.03 * po; o.neck = 0.012 * po; o.hat = 0.5 * win(f, 73, 81, 3, 4); return o;
  }
  if (f < 172) {                  // print ... moon ... print ... us
    const a = smooth((f - BEAT.look1) / 3), b = smooth((f - BEAT.look2) / 3), c = smooth((f - BEAT.deadpan) / 2.5), mo = a - b, pr = 1 - a + b - c;
    o.turn = 0.5 * pr + 0.34 * mo; o.look = [0.9 * pr + 0.6 * mo, 0.55 * pr - 0.95 * mo + 0.02 * c]; o.pitch = 0.3 * pr - 0.7 * mo; o.wide = 1; o.eyeK = 0.25 + 0.3 * mo + 0.55 * (b - c); o.brow = 3 * pr + 11 * mo; o.mouth = f < 157 ? "o" : "flat"; o.mk = 0.35; o.lidL = o.lidR = 0.42 * c; o.bR = 7 * c; o.worry = 6 * (b - c);
    o.lean = 0.07 * pr - 0.03 * mo - 0.02 * c; o.bend = 0.07 * pr - 0.04 * mo; o.tilt = 0.1 * pr - 0.07 * mo + 0.05 * c; o.shrug = 0.02 * mo - 0.02 * c; o.sq = ring(f, BEAT.look1, 0.022, 3, 0.9) + ring(f, BEAT.look2, 0.022, 3, 0.9) - 0.018 * c; return o;
  }
  if (f < 205) {                  // the light goes out
    o.turn = T(f, [[172, -0.35], [186, -0.4], [191, 0.1], [196, 0.38], [205, 0.4]]); o.look = [T(f, [[172, -0.8], [186, -0.85], [190, 0], [195, 0.8], [205, 0.7]]), T(f, [[172, -0.1], [188, -0.1], [195, -0.6], [205, -0.5]])]; o.wide = 1; o.eyeK = T(f, [[186, 0.1], [191, 0.5], [205, 0.35]]);
    o.brow = T(f, [[172, 2], [187, 3], [191, 12], [205, 5]]); o.bL = 6 * smooth((f - 192) / 5); o.mouth = f < 188 ? "purse" : f < 198 ? "o" : "crook"; o.mk = 0.4; o.shrug = 0.03 * win(f, 187, 197, 3, 5); o.lean = T(f, [[172, -0.03], [186, -0.05], [192, 0.05], [205, 0.03]]); o.bend = T(f, [[172, -0.02], [187, -0.03], [194, 0.05], [205, 0.03]]); o.tilt = T(f, [[172, -0.05], [187, -0.06], [195, 0.1], [205, 0.08]]); return o;
  }
  if (f < 239) {                  // the frame flies from the print to the moon: his eyes ride along ... click
    const u = smooth((f - 210) / 12), k = smooth((f - BEAT.click) / 3); o.turn = 0.52 - 0.16 * u; o.look = [0.9 - 0.15 * u, 0.55 - 1.5 * u + 0.4 * smooth((f - 232) / 4)]; o.pitch = 0.3 - 1.05 * u; o.wide = 1; o.eyeK = 0.2 + 0.75 * k; o.brow = 3 + 9 * k; o.mouth = f < 224 ? "purse" : "o"; o.mk = 0.6; o.lean = 0.06 - 0.03 * u - 0.05 * k; o.bend = 0.05 - 0.03 * u - 0.03 * k; o.tilt = 0.08 - 0.12 * u; o.neck = 0.02 * u; o.sq = ring(f, 224, 0.045, 3.4, 0.9); o.shrug = 0.03 * win(f, 224, 236, 2, 6); o.hat = 0.45 * win(f, 224, 231, 2, 4); return o;
  }
  if (f < 411) { follow(o, f, 0.24, 0); o.wide = 1; o.eyeK = 0.3 + 0.45 * smooth((f - 391) / 3); o.brow = 6 + 7 * smooth((f - 391) / 3); o.mouth = f < 330 ? "smile" : f < 391 ? "half" : "o"; o.mk = 0.6; o.shrug = 0.02 * win(f, 391, 402, 2, 6); o.hat = 0.5 * win(f, 391, 399, 2, 4); return o; }
  if (f < 442) {                  // YOUR BRAIN: the eyes grow, the hat jumps
    o.turn = T(f, [[411, 0.05], [417, 0], [431, 0.05], [437, 0.42], [442, 0.45]]); o.look = [T(f, [[411, 0], [430, 0], [435, 0.9], [442, 0.9]]), T(f, [[411, 0.05], [430, 0.05], [436, -0.5], [442, -0.5]])]; o.wide = 1; o.eyeK = T(f, [[411, 0.2], [420, 0.35], [424, 1.35], [429, 1.05], [442, 1.1]]); o.brow = T(f, [[411, 3], [420, 0], [424, 14], [442, 9]]); o.mouth = f < 421 ? "purse" : f < 433 ? "o" : "half"; o.mk = 0.6; o.pupil = 0.92;
    o.lean = T(f, [[411, -0.03], [420, 0.02], [425, -0.03], [435, 0.04], [442, 0.05]]); o.bend = o.lean; o.tilt = T(f, [[411, 0.06], [420, 0.02], [425, -0.05], [437, 0.08]]); o.hat = Math.max(0, 1.1 * Math.sin(clamp01((f - 422) / 9) * Math.PI)); o.shrug = 0.02 * win(f, 421, 432, 2, 6); return o;
  }
  if (f < 562) {                  // he holds his breath with the moon ... GIANT
    const h = smooth((f - 510) / 6) * (1 - smooth((f - 532) / 2)), g = whip(f, BEAT.giant, 6, 0, 0.35), k = f >= 533 ? 1 : 0; o.cheek = h; o.shrug = 0.034 * h + 0.03 * win(f, 533, 548, 2, 9); o.turn = T(f, [[508, 0.45], [533, 0.4], [537, 0.1], [548, 0.3], [562, 0.35]]); o.look = [T(f, [[508, 0.8], [533, 0.8], [537, 0.2], [547, 0.7]]), T(f, [[508, -0.6], [533, -0.5], [537, 0], [547, -0.9]])]; o.wide = 1; o.eyeK = 0.3 + 0.1 * h + 0.7 * smooth((f - 533) / 3) - 0.2 * smooth((f - 546) / 6);
    o.mouth = f < 511 ? "smile" : f < 533 ? "flat" : f < 549 ? "o" : "grin"; o.mk = f < 533 ? 0.1 : 0.9; o.brow = 4 + 5 * h + 9 * smooth((f - 533) / 3); o.lean = 0.045 * h - 0.1 * g + 0.004 * Math.sin(f * 2.3) * h; o.bend = 0.04 * h - 0.07 * g; o.tilt = 0.05 * h - 0.1 * g; o.sq = -0.03 * h; o.hat = 0.85 * k * smooth((f - 533) / 3) * (1 - smooth((f - 541) / 6)); o.fly = 0.8 * k * (1 - smooth((f - 538) / 10)); o.aR = [0.02 * k, 0.04 * k * (1 - smooth((f - 545) / 8))]; o.aL = [...o.aR] as [number, number]; return o;
  }
  if (f < 636) {                  // the picture turns: he has noticed nothing; the hat has
    const r = clamp01(rollAt(f) / Math.PI), up = smooth((r - 0.45) / 0.4); o.fly = up; o.hatOn = f < BEAT.hatOff; o.hat = 0.25 * smooth((r - 0.35) / 0.3); o.turn = T(f, [[562, 0.05], [590, 0], [594, 0.0], [602, 0.05], [611, 0.05], [616, 0.32], [624, 0.35], [629, 0.4], [636, 0.4]]); o.look = [T(f, [[562, 0], [592, 0], [596, 0.1], [610, 0.1], [614, 0.7], [624, 0.7], [629, 0.8]]), T(f, [[562, 0.03], [591, 0.03], [595, -0.95], [602, -0.95], [606, 0.03], [610, 0.03], [614, -0.7], [624, -0.6], [629, 0.03]])]; o.wide = 1; o.lidL = o.lidR = 0.26 * (1 - smooth((f - 610) / 3));
    o.mouth = f < 611 ? "flat" : f < 624 ? "o" : "crook"; o.mk = 0.5; o.brow = T(f, [[562, 3], [608, 3], [614, 13], [636, 6]]); o.eyeK = 0.6 * win(f, 611, 628, 3, 6) + 0.1; o.lean = 0.02 * Math.sin((f - 562) * 0.14) - 0.045 * win(f, 577, 602, 6, 8); o.bend = 0.8 * o.lean; o.tilt = -o.lean; o.shrug = 0.026 * win(f, 626, 640, 4, 2); o.aR = [0, 0.02 * up]; o.aL = [0, 0.02 * up]; return o;
  }
  if (f < 776) { const g = f >= 750 ? 1 : 0; o.turn = g ? T(f, [[750, 0], [776, 0.05]]) : T(f, [[711, 0.4], [716, 0.4], [721, 0.03]]); o.look = [g ? 0 : T(f, [[711, 0.7], [716, 0.7], [719, 0]]), 0.03]; o.mouth = g ? "grin" : "crook"; o.mk = 0.85; o.brow = T(f, [[711, 2], [721, 12], [731, 5], [749, 5], [750, 5], [754, 12], [765, 6]]); o.lean = T(f, [[711, 0.05], [721, -0.05], [735, 0.03], [749, 0.03], [750, -0.05], [758, 0.04], [768, -0.03], [776, 0]]); o.bend = -0.7 * o.lean; o.tilt = 1.3 * o.lean; o.shrug = 0.025 * win(f, 720, 733, 4, 6) + 0.025 * win(f, 750, 763, 3, 7); o.wide = 0.9; return o; }
  return laughBody(o, f, 1, 0);
};
/** THE LAST LAUGH: sd = the side the hill is on (+ 1 = screen-right), d = the delay */
const laughBody = (o: Pose, f0: number, sd: number, d: number): Pose => {
  const f = f0 - d, a = smooth((f - 779) / 4), e = smooth((f - 791) / 2), u = smooth((f - 799) / 3); o.mouth = f < 780 ? "grin" : f < 792 ? "smile" : "o"; o.mk = f < 792 ? 0.7 : 0.55; o.turn = 0.5 * sd * a * (1 - 0.3 * u); o.look = [0.85 * sd * a, -0.75 * a]; o.pitch = -0.55 * a; o.wide = 1; o.eyeK = 0.25 * a + 0.75 * e; o.brow = 5 + 4 * a + 5 * e; o.lean = 0.05 * sd * a - 0.1 * sd * e; o.bend = 0.03 * sd * a - 0.05 * sd * e; o.tilt = 0.09 * sd * a - 0.1 * sd * e; o.shrug = 0.032 * e; o.hat = 0.6 * win(f, 790, 799, 3, 4); return o;
};
const palAct = (f: number): Pose => {
  const p = placeOf("pal", f); if (!p) return OFF; const o = P0(p, { costume: "pal", mouth: "smile", mk: 0.4, hatOn: false });
  if (f < 205) { o.turn = T(f, [[172, -0.55], [187, -0.6], [193, 0], [199, -0.28], [205, -0.3]]); o.look = [T(f, [[172, -0.9], [187, -0.95], [192, 0], [198, -0.6]]), T(f, [[172, -0.1], [189, -0.1], [197, -0.6]])]; o.brow = T(f, [[172, 4], [187, 3], [192, 11], [205, 7]]); o.wide = 1; o.eyeK = 0.4 * smooth((f - 188) / 4); o.mouth = f < 189 ? "smile" : "o"; o.lean = T(f, [[172, -0.05], [187, -0.07], [194, 0.04], [205, 0.0]]); o.bend = 0.6 * o.lean; o.tilt = o.lean; o.shrug = 0.026 * win(f, 189, 199, 3, 5); return o; }
  if (f < 411) { follow(o, f, 0.76, 3, 0.95); o.wide = 1; o.eyeK = 0.25 + 0.45 * smooth((f - 393) / 3); o.brow = 5 + 7 * smooth((f - 393) / 3); o.mouth = f < 338 ? "o" : f < 393 ? "smile" : "o"; o.mk = 0.4; return o; }
  if (f < 636) { const r = clamp01(rollAt(f) / Math.PI), up = smooth((r - 0.45) / 0.4); o.fly = up; o.turn = T(f, [[562, -0.1], [600, -0.05], [612, -0.05], [617, -0.32], [626, -0.35], [631, -0.42]]); o.look = [T(f, [[562, 0], [596, 0], [599, -0.8], [606, -0.8], [609, 0], [612, 0], [616, -0.7], [636, -0.8]]), T(f, [[562, 0.03], [596, 0.03], [600, -0.4], [607, 0.03], [612, 0.03], [616, -0.7], [625, -0.6], [631, 0.03]])]; o.wide = 1; o.lidL = o.lidR = 0.3 * (1 - smooth((f - 612) / 3)); o.happy = win(f, 567, 575, 2, 2); o.mouth = f < 612 ? "smile" : f < 626 ? "o" : "half"; o.mk = 0.5; o.brow = T(f, [[562, 2], [612, 2], [617, 12], [636, 6]]); o.eyeK = 0.55 * win(f, 613, 630, 3, 6); o.lean = 0.02 * Math.sin((f - 556) * 0.13) + 0.04 * win(f, 578, 603, 6, 8); o.bend = 0.8 * o.lean; o.tilt = -o.lean; o.shrug = 0.026 * win(f, 628, 642, 4, 2); return o; }
  if (f < 711) return argue("pal", f, o);
  if (f < 776) { const g = f >= 750; o.turn = g ? 0 : T(f, [[711, -0.4], [725, -0.4], [731, 0]]); o.look = [g ? 0 : T(f, [[711, -0.7], [725, -0.7], [729, 0]]), 0.03]; o.happy = win(f, 733, 745, 2, 3) + win(f, 756, 767, 2, 3); o.mouth = f < 731 ? "half" : "grin"; o.mk = 0.75; o.brow = T(f, [[711, 3], [733, 10], [749, 5], [756, 10], [776, 5]]); o.lean = T(f, [[711, -0.03], [732, 0.05], [749, -0.02], [750, 0.04], [760, -0.05], [770, 0.03]]); o.bend = -0.7 * o.lean; o.tilt = 1.2 * o.lean; o.shrug = 0.025 * win(f, 732, 743, 3, 6) + 0.02 * win(f, 755, 766, 3, 6); return o; }
  return laughBody(o, f, -1, 1.5);
};
/** WHO ATTACKS when: [who, frame]: a lean over with the whole body; the other one answers */
export const ARGUE: { w: Folk; f: number }[] = [{ w: "ada", f: 642 }, { w: "pal", f: 659 }, { w: "ada", f: 676 }, { w: "pal", f: 683 }, { w: "ada", f: 691 }, { w: "pal", f: 692 }];
const argue = (w: Folk, f: number, o: Pose): Pose => {
  const sd = w === "ada" ? 1 : -1, n = f - 636; let k = 0, r = 0; for (const q of ARGUE) { const e = q.w === w ? whip(f, q.f - 3, 8, 0.35, 0.2) * (1 - smooth((f - q.f - 13) / 6)) : 0, z = q.w !== w ? whip(f, q.f + 1, 6, 0, 0.2) * (1 - smooth((f - q.f - 12) / 6)) : 0; if (Math.abs(e) > Math.abs(k)) k = e; if (Math.abs(z) > Math.abs(r)) r = z; } const last = smooth((f - 690) / 4); r *= 1 - last; k = Math.max(k, last * (0.42 + 0.26 * Math.sin((f - 690) * 0.9 + (sd > 0 ? 0 : 1.5))));
  o.costume = w === "ada" ? "coatA" : "coatP"; o.turn = sd * (0.36 + 0.22 * k - 0.2 * r); o.look = [sd * 0.85, 0.02 - 0.2 * k]; o.wide = 1; o.eyeK = 0.1 + 0.3 * Math.max(0, k); o.brow = 2 - 10 * Math.max(0, k) + 10 * r; o.lean = sd * (0.012 + 0.036 * k - 0.05 * r); o.bend = sd * (0.04 * k - 0.045 * r); o.tilt = sd * (0.05 * k - 0.1 * r) + 0.03 * Math.sin(n * 0.8) * k; o.shrug = 0.03 * k + 0.012 * r; o.sq = 0.03 * k - 0.02 * r; o.neck = 0.012 * k;
  o.mouth = k > 0.4 ? (Math.floor(n / 4) % 2 ? "o" : "frown") : r > 0.4 ? "purse" : "flat"; o.mk = 0.75; o.happy = r > 0.5 && !last ? smooth((r - 0.5) / 0.3) * 0 : 0; o.lidL = o.lidR = 0.42 * Math.max(0, r); o.aR = [-0.012 * k, 0.03 * k]; o.aL = [...o.aR] as [number, number]; o.cheek = 0.25 * Math.max(0, k); return o;
};
const adaAct = (f: number): Pose => { const p = placeOf("ada", f); if (!p) return OFF; return argue("ada", f, P0(p, { costume: "coatA", hatOn: false })); };
/** THE FOX: in love, proud, curious, puffed, overjoyed, a yes-man, sleepy */
const foxAct = (f0: number): Pose => {
  const p = placeOf("fox", f0); if (!p) return OFF; const hk = hookSide(f0), f = hk ? clockOf(f0) : f0, o = P0(p, { mouth: "smile", mk: 0.7, wide: 1 });
  if (hk) {                       // she looks up ... HUGE ... she shivers, tips over stiff as a board, blissful
    const g = f - BEAT.foxFall, u = clamp01(g / (BEAT.foxThud - BEAT.foxFall)), fl = u * u, th = f - BEAT.foxThud; o.turn = -0.35; o.look = [-0.6, -0.8]; o.pitch = -0.7; o.tail = 0.8; o.eyeK = T(f, [[-12, 0.2], [36, 0.35], [42, 1.1]]); o.brow = 6; o.sq = T(f, [[-12, 0], [36, 0], [40, -0.1], [43, 0.1], [45, 0.03]]) + (th >= 0 ? -0.0 : 0); o.lean = -(f < BEAT.foxFall ? 0.05 * Math.sin(f * 1.9) * win(f, 39, 45, 1, 1) : 1.5 * fl - (th >= 0 ? 0.16 * Math.abs(Math.sin(th * 0.8)) * Math.exp(-th / 3) : 0)); o.p[0] += 0.185 * fl; o.happy = smooth((f - 47) / 2); o.blush = 0.6 + 0.4 * smooth((f - 39) / 4); o.mouth = f < 38 ? "smile" : f < 47 ? "o" : "grin"; o.mk = 0.8; o.ear = 0.15 * smooth((f - 50) / 2) + ring(f, BEAT.foxThud, 0.5, 4, 0.8); if (f >= 47) { o.pitch = 0; o.turn = 0; } return o;
  }
  if (f < 109) { const k = win(f, 68, 90, 5, 4), l = smooth((f - 88) / 4); o.turn = -0.55 * l; o.look = [-0.2 - 0.6 * l, -0.4 * win(f, 88, 99, 3, 3) + 0.4 * smooth((f - 100) / 3)]; o.happy = win(f, 70, 75.5, 2, 1); o.eyeK = 0.7 * win(f, 75, 92, 1, 6) + 0.2; o.pupil = f >= 76 && f < 88 ? 0.6 : 1; o.sq = 0.05 * k; o.tilt = 0.12 * k; o.lean = 0.06 * k - 0.05 * l; o.mouth = f < 92 ? "grin" : "o"; o.mk = f < 92 ? 0.9 : 0.4; o.ear = ring(f, 76, 0.7, 5, 0.7); o.blush = 0.9; return o; }
  if (f < 172) { const inn = win(f, 138, 158, 3, 4), s = Math.sin((f - 140) * 0.8) * win(f, 141, 155, 2, 3), q = smooth((f - 159) / 4); o.turn = -0.6 * inn - 0.1 * q; o.look = [-0.9 * inn, 0.25 * inn]; o.lean = -0.16 * inn + 0.03 * s; o.bend = -0.03 * inn; o.eyeK = 0.35 + 0.4 * inn; o.ear = 0.15 * inn; o.tilt = -0.05 * inn + 0.32 * q + ring(f, 164, -0.08, 4, 0.6); o.sq = -0.05 * inn + 0.02 * s; o.mouth = inn > 0.3 ? "o" : "flat"; o.mk = 0.3; o.brow = 6 + 4 * q; o.tail = 0.3; if (q > 0) o.ear = 0.5 * q; o.look = [o.look[0], o.look[1]]; return o; }
  if (f < 205) { o.turn = T(f, [[172, -0.4], [187, -0.4], [193, 0.1]]); o.look = [T(f, [[172, -0.8], [187, -0.8], [192, 0.1]]), -0.6]; o.pitch = -0.5; o.ear = ring(f, 189, 0.6, 5, 0.7) + 0.05; o.eyeK = 0.3 + 0.4 * smooth((f - 190) / 3); o.sq = ring(f, 189, -0.06, 4, 0.8); o.tail = 0.3 + 0.6 * smooth((f - 192) / 4); o.mouth = f < 189 ? "flat" : "smile"; return o; }
  if (f < 411) { follow(o, f, 0.5, 1.5, 1.2); o.tilt *= 1.6; o.lean *= 1.4; o.eyeK = 0.4; o.tail = 0.8; o.ear = 0.2 * Math.abs(Math.sin((f - 303) * 0.12)); o.mouth = f < 391 ? "smile" : "grin"; o.happy = win(f, 396, 407, 2, 3); o.blush = 0.8; return o; }
  if (f < 508) { const t = [442, 460, 472, 485, 499]; o.turn = -0.4; o.look = [-0.7, -0.75]; o.pitch = -0.7; o.eyeK = 0.3 + 0.12 * t.filter((q) => f >= q + 2).length; o.tail = 1; for (const q of t) { o.sq += ring(f, q + 1, -0.07, 3, 0.9); o.ear += ring(f, q + 1, 0.4, 4, 0.8); } o.blush = 0.8; return o; }
  if (f < 562) { const h = smooth((f - 512) / 6) * (1 - smooth((f - 532) / 2)), j = win(f, 534, 558, 3, 5); o.cheek = h; o.turn = -0.3 * (1 - j); o.look = [-0.5, -0.6]; o.pitch = -0.4; o.eyeK = 0.4; o.sq = -0.05 * h; o.ear = 0.35 * h - 0.2 * j + ring(f, 553, 0.5, 4, 0.8); o.happy = smooth((f - 535) / 2); o.mouth = f < 533 ? (f < 512 ? "smile" : "flat") : "grin"; o.mk = f < 533 ? 0.2 : 1; o.blush = 0.7 + 0.3 * j; o.tail = 0.2 + 0.8 * j; o.lean = 0.16 * Math.sin(clamp01((f - 534) / 19) * Math.PI * 2) * j; o.tilt = -0.6 * o.lean; return o; }
  if (f < 636) { const r = clamp01(rollAt(f) / Math.PI), up = smooth((r - 0.45) / 0.4); o.fly = up; o.look = [T(f, [[562, 0], [612, 0], [615, 0]]), T(f, [[562, 0], [593, 0], [597, -0.9], [604, -0.9], [608, 0], [612, 0], [615, -0.9]])]; o.pitch = -0.3 * smooth((f - 612) / 3); o.lidL = o.lidR = 0.25 * (1 - smooth((f - 611) / 3)); o.eyeK = 0.3 + 0.6 * smooth((f - 612) / 3); o.mouth = f < 612 ? "smile" : "o"; o.mk = 0.4; o.tail = 0.2; o.tilt = 0.07 * Math.sin((f - 562) * 0.16); o.ear = -0.1 * up; return o; }
  if (f < 711) { let k = 0, sd = -1; for (const e of FOX_BEATS) if (e.kind === "nod") { const q = win(f, e.f - 4, e.f + 11, 4, 4); if (q > k) k = q; if (f >= e.f - 6) sd = FOX_BEATS.filter((z) => z.kind === "nod").indexOf(e) % 2 ? 1 : -1; } o.turn = 0.32 * sd; o.look = [0.85 * sd, -0.35]; o.pitch = 0.9 * Math.sin((f - 640) * 0.75) * k; o.tilt = 0.08 * sd; o.sq = -0.03 * k * Math.abs(Math.sin((f - 640) * 0.375)); o.ear = 0.35 * k * Math.sin((f - 642) * 0.75); o.happy = k > 0.6 ? 1 : 0; o.brow = 5; return o; }
  // "happened to you?": she is so tired
  const z = smooth((f - 716) / 14), n = win(f, 727, 748, 6, 5); o.lidL = o.lidR = 0.3 + 0.45 * z; o.look = [0, 0.3]; o.ear = 0.25 + 0.45 * z; o.tilt = 0.14 * Math.sin((f - 711) * 0.12); o.pitch = 0.5 * z; o.sq = -0.06 * z + 0.08 * n; o.mouth = n > 0.4 ? "o" : "smile"; o.mk = n > 0.4 ? 0.5 : 0.4; o.happy = n > 0.5 ? 1 : 0; o.tail = 0.1; o.lean = 0.05 * Math.sin((f - 711) * 0.12); return o;
};
/** ordinary blinks */
const BL: Partial<Record<Who, number[]>> = { bean: [6, 27, 104, 146, 183, 200, 214, 309, 351, 377, 415, 515, 569, 588, 621, 714, 744, 763], pal: [178, 197, 306, 344, 386, 581, 604, 720, 726, 752, 772], ada: [640, 656, 671], fox: [10, 30, 105, 142, 162, 180, 200, 315, 348, 380, 450, 468, 494, 510, 566, 590, 621, 645, 664, 690] };
/** (contract) the pose at t seconds */
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, o = who === "bean" ? beanAct(f) : who === "pal" ? palAct(f) : who === "ada" ? adaAct(f) : foxAct(f); if (!o.on) return o;
  if (!hookSide(f)) for (const h of HOPS) if (h.w === who) { const [a, b] = cutAt(h.f + h.n), q = f >= a && f < b ? hopA(f, h.f, h.h, h.n, h.an, h.sq) : { y: 0, sq: 0 }; o.hop += q.y; o.sq += q.sq; }
  if (o.happy < 0.1) for (const p of BL[who] ?? []) { const b = lidEnv(hookSide(f) ? clockOf(f) : f, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += 0.007 * cycSin(f, 1, ALL.indexOf(who) * 0.29); return o;
};
/** who CAN be in shot id */
export const inShot = (id: number): Who[] => (id === 1 || id === 2 ? ["fox", "bean"] : id === 7 ? ["fox", "ada", "pal"] : ["fox", "bean", "pal"]);
export const seatAt = (who: Who, id: number): V3 => { const s = SHOTS[id - 1]; for (let f = s.a; f < s.b; f += 5) { const p = placeOf(who, f); if (p) return p; } return [0, -50, 0]; };

// ---------------- the moon's face ----------------
export type MoonFace = { turn: number; look: [number, number]; lid: number; happy: number; brow: number; mouth: MouthK; mk: number; cheek: number; blush: number; tilt: number; sq: number; eyeK: number; pitch: number };
const MF = (o: Partial<MoonFace> = {}): MoonFace => ({ turn: 0, look: [0, 0.1], lid: 0.32, happy: 0, brow: 0, mouth: "smile", mk: 0.55, cheek: 0, blush: 0.7, tilt: 0, sq: 0, eyeK: 0, pitch: 0, ...o });
const MBL = [18, 98, 154, 180, 200, 234, 248, 286, 309, 351, 400, 432, 455, 482, 548, 570, 590, 630, 656, 700, 722, 742, 760, 781];
/** the hero moon (and THE LAB's board moon from 636 to 711) */
export const moonFace = (f0: number): MoonFace => {
  const f = hookSide(f0) ? clockOf(f0) : f0; let o = MF();
  if (hookSide(f0)) o = MF({ pitch: -1.1, look: [T(f, [[-12, -0.3], [44, -0.3], [50, 0.6], [61, 0.6]]), T(f, [[-12, 0.5], [44, 0.6], [61, 0.75]])], lid: T(f, [[-12, 0.4], [30, 0.34], [37, 0.5], [41, 0.1], [50, 0.3]]), brow: T(f, [[-12, 0], [36, 0], [41, 9], [61, 4]]), mouth: f < 40 ? "smile" : "grin", mk: 0.7, sq: T(f, [[33, 0], [37, -0.05], [41, 0.05], [45, -0.02], [49, 0]]), turn: T(f, [[-12, -0.12], [44, -0.12], [52, 0.12]]), blush: 0.8 });
  else if (f < 172) o = MF({ pitch: -0.9, look: [T(f, [[61, -0.3], [72, 0.0], [84, 0.0], [92, -0.4], [140, -0.5], [172, -0.4]]), 0.6], turn: -0.1, eyeK: 0.5 * win(f, 76, 90, 1, 6), lid: f >= 76 && f < 88 ? 0.05 : 0.36, mouth: f >= 72 && f < 90 ? "grin" : "smile" });
  else if (f < 205) o = MF({ look: [T(f, [[172, -0.7], [188, -0.7], [194, 0]]), 0.4], turn: T(f, [[172, -0.35], [188, -0.35], [195, 0]]), lid: 0.3, brow: 4 * smooth((f - 188) / 4) });
  else if (f < 239) { const c = smooth((f - 213) / 3); o = MF({ look: [-0.35, 0.55], turn: -0.12, eyeK: 0.6 * c, lid: 0.35 * (1 - c), mouth: f < 213 ? "smile" : "o", mk: 0.5, brow: 7 * c, cheek: win(f, 211, 216, 2, 3), blush: 0.7 + 0.3 * c }); }
  else if (f < 303) {             // NO: a shy shake of the head ... the frame fits, and fits, and fits
    const sh = win(f, 241, 258, 3, 4), s = Math.sin((f - 242) * 0.78) * sh, k = smooth((f - 280) / 5); o = MF({ turn: 0.62 * s + 0.16 * k, look: [0.3 * s + 0.35 * k, 0.15 + 0.35 * k], tilt: 0.05 * s + 0.07 * k, lid: 0.34 + 0.1 * k, mouth: f < 280 ? "purse" : "smile", mk: 0.55, brow: 4 + 3 * k, blush: 0.9 + 0.3 * k, happy: win(f, 290, 303.9, 2, 1) }); for (const q of [257, 266, 275]) { o.sq += ring(f, q + 4, -0.045, 3, 0.9); o.eyeK += 0.35 * win(f, q, q + 9, 2, 4); }
  } else if (f < 411) { const k = sideK(f), e = smooth((f - 391) / 2); o = MF({ look: f < 345 ? [T(f, [[303, 0.2], [318, 0.4], [330, 0.3], [345, 0]]), T(f, [[303, 0.2], [317, -0.7], [336, 0.3]])] : [-0.9 * smooth((f - 376) / 4) * (1 - smooth((f - 402) / 3)), 0.1], turn: -0.3 * k * (1 - smooth((f - 402) / 3)), lid: T(f, [[303, 0.45], [316, 0.3], [326, 0.05], [342, 0.4], [364, 0.4], [368, 0.15]]), eyeK: 0.4 * e, mouth: f < 391 ? "smile" : f < 401 ? "o" : "grin", mk: 0.55, brow: 6 * e, sq: ring(f, 338, -0.05, 3, 0.9) + ring(f, 391, -0.06, 3, 0.9) }); }
  else if (f < 442) o = MF({ look: [-0.6, 0.5], turn: -0.2 });
  else if (f < 508) { o = MF({ look: [0.1, 0.45], lid: T(f, [[442, 0.6], [452, 0.4], [499, 0.2]]) }); for (const q of [460, 472, 485, 499]) { o.sq += ring(f, q + 3, 0.05, 3, 0.9); o.cheek = Math.max(o.cheek, 0.7 * win(f, q - 1, q + 7, 2, 4)); o.eyeK = Math.max(o.eyeK, 0.4 * win(f, q, q + 9, 2, 5)); } o.brow = 5; }
  else if (f < 562) { const h = smooth((f - 510) / 5) * (1 - smooth((f - 532) / 2)), g = smooth((f - 533) / 3); o = MF({ cheek: h * (0.8 + 0.3 * smooth((f - 512) / 18)), look: [T(f, [[508, -0.3], [520, 0.4], [528, -0.3], [540, 0]]), 0.1 + 0.4 * g], lid: 0.1 + 0.3 * smooth((f - 550) / 6), eyeK: 0.25 * h + 0.45 * g - 0.2 * smooth((f - 550) / 6), brow: 5 * h + 9 * g, mouth: f < 533 ? "flat" : "grin", mk: f < 533 ? 0 : 1, sq: 0.006 * Math.sin(f * 2.6) * h * smooth((f - 516) / 10) + ring(f, 537, 0.05, 3, 0.8), blush: 0.7 + 0.6 * h }); }
  else if (f < 636) { const d = smooth((f - 612) / 4); o = MF({ lid: f < 608 ? 0.4 : 0.05 + 0.2 * smooth((f - 624) / 6), look: [0, T(f, [[562, 0.4], [608, 0.4], [613, 0]])], cheek: win(f, 607, 617, 4, 4), eyeK: 0.6 * d, mouth: f < 612 ? "smile" : f < 626 ? "o" : "smile", mk: 0.5, sq: hopA(f, 616, 0, 8, 2, 0.16).sq, brow: 6 * d }); }
  else if (f < 711) { const s = T(f, [[636, -0.6], [656, -0.7], [661, 0.75], [674, 0.75], [679, -0.75], [683, -0.7], [687, 0.75], [691, 0.7], [695, -0.75], [699, 0.75], [703, -0.6], [707, 0], [711, 0]]); o = MF({ turn: 0.6 * s, look: [0.95 * s, 0.15], lid: 0.22, brow: 6, mouth: f < 690 ? "flat" : "wobble", mk: 0.4, tilt: 0.05 * s, eyeK: 0.15 }); }
  else if (f < 776) o = MF({ look: [0, 0.35], happy: win(f, 733, 746, 2, 3) });
  else { const s = smooth((f - 781) / 4), e = smooth((f - 791) / 2); o = MF({ turn: 0.55 * s, look: [0.95 * s, 0.2], lid: 0.38 - 0.34 * s, eyeK: 0.25 * s + 0.55 * e, brow: 5 * s + 6 * e, mouth: f < 784 ? "smile" : "o", mk: 0.35 + 0.3 * e, sq: ring(f, 791, 0.06, 3, 0.9) }); }
  if (o.happy < 0.2) for (const p of MBL) o.lid = Math.max(o.lid, lidEnv(f, p, 2, 1, 2)); return o;
};
/** the low moon of the comparison: asleep as a stamp, woken by its frame */
export const lowFace = (f: number): MoonFace => { const w = smooth((f - 364) / 3), e = smooth((f - 391) / 2), l = smooth((f - 402) / 3); return MF({ lid: 1 - 0.75 * w, look: [0.9 * smooth((f - 374) / 4) * (1 - l), 0.1], turn: 0.3 * smooth((f - 374) / 4) * (1 - l), eyeK: 0.4 * e, mouth: f < 391 ? "smile" : f < 401 ? "o" : "grin", mk: 0.55, brow: 6 * e + 5 * win(f, 364, 376, 2, 6), sq: ring(f, 365, 0.05, 3, 0.9) + ring(f, 391, -0.06, 3, 0.9), blush: 0.7 }); };

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.79, 0.06];
export const BUB_WIN: [number, number] = [716, 775], TELL_WIN: [number, number] = [750, 775];
export const bubbleAt = (t: number) => labelFrom(t * FPS, BUB_WIN[0], WF.happened, BEAT.labelsOff, 4);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, TELL_WIN[0] - 0.6, WF.tell + 5, BEAT.labelsOff, 4), bob: f > 755 && f < 775 ? Math.abs(Math.sin(((f - 755) / (BEAT_P / 1.5)) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const MO_PAL = {
  ink: "#1c1433", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a",
  sand: "#f2a35e", sandHi: "#ffd08a", sandLo: "#c0623f", rockHi: "#f29a63", rock: "#d8683f", rockLo: "#8f3a3a", rockBand: "#ffc58a",
  walls: ["#f7cf9c", "#f0a06a", "#fbe3bf", "#e8825a", "#f3b98a"], wallDk: "#b8603f", door: ["#1fa7a0", "#3d6fd0", "#c9453f", "#1fa7a0"], awn: ["#ffd45a", "#ff6f61", "#2fc0b2"], win: "#ffd873",
  bush: "#2f9a68", bushHi: "#a8e06a", bushDk: "#17614f", water: "#2fb6c4", petals: ["#ff7fa6", "#ffd23a", "#fff4e0", "#c58bff"], grassLo: "#2f7a52", grassHi: "#b9d860",
  moon: "#ffe9b0", moonHi: "#fff8dc", moonDk: "#e9b468", moonInk: "#8a4f2c", moonSpot: "#f1c77e", moonBlush: "#ff9d86",
  fox: "#f7b14e", foxHi: "#ffd88c", foxDk: "#cf7a2c", foxCream: "#fff2d8", foxEar: "#ff9f96", foxNose: "#3a2030",
  box: "#e85f4c", boxDk: "#b23a3c", boxHi: "#ff8f6e", boxCream: "#fff0d2", lens: "#243a7c", paper: "#fff9ec", paperDk: "#e3d3c6",
  bubbleBg: "#ffffff", bubbleInk: "#241736", bubbleRim: "#241736", chevron: "#ffd23a", chevronInk: "#241736",
};

// ---------------- CAMERAS (every character shot is framed by HEAD WIDTH) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "lin" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, Tn = Math.tan((fov * Math.PI) / 360), d = h / (2 * Tn), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * Tn), pt = phi - psi, Q: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: Q, look: [Q[0] - Math.sin(a) * Math.cos(pt) * d, Q[1] + Math.sin(pt) * d, Q[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** a lens at pos looking along az (deg, + = right), el (deg, + = up) */
const DIR = (f: number, pos: V3, az: number, el: number, fov: number, ease?: CK["ease"]): CK => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; return { f, pos, look: [pos[0] + Math.sin(a) * Math.cos(e) * 10, pos[1] + Math.sin(e) * 10, pos[2] - Math.cos(a) * Math.cos(e) * 10], fov, ease }; };
const PC: V3 = [PRINT[0], PRINT[1], PRINT[2]];
/** THE HOOK camera (wrapped clock -12 .. 61) */
const HOOK_CAM: CK[] = [FR(-12, at(A, 0.25, 0, 0), 1.32, 0.605, 46, 0, { cy: 1.5 }), FR(33, at(A, 0.25, 0, 0), 1.36, 0.605, 46, -1.5, { cy: 1.5, ease: "lin" }), FR(41, at(A, 0.2, 0, 0), 1.5, 0.6, 46, -2.5, { cy: 1.5, ease: "in" }), FR(61, at(A, 0.23, 0, 0), 1.46, 0.6, 46, -3, { cy: 1.5, ease: "push" })];
export const CAMS: Record<number, CK[]> = {
  2: [FR(61, at(A, 0.06, 0, 0), 1.7, 0.52, 42, -7, { cy: 1.5 }), FR(77, at(A, 0.06, 0, 0), 1.6, 0.52, 42, -4, { cy: 1.48 }), FR(109, at(A, 0.06, 0, 0), 1.64, 0.52, 42, -3, { cy: 1.48, ease: "push" }),
    FR(109, PC, 0.62, 0.51, 40, 4, { hy: 0.23, cy: 0.36 }), FR(117, PC, 0.6, 0.51, 40, 3, { hy: 0.23, cy: 0.36 }), FR(122, PC, 0.475, 0.5, 40, 1, { hy: 0.235, cy: 0.32, ease: "in" }), FR(140, PC, 0.465, 0.5, 40, 0, { hy: 0.235, cy: 0.32, ease: "push" }),
    FR(140, at(A, 0.06, 0, 0), 1.7, 0.52, 44, 3, { cy: 1.5 }), FR(172, at(A, 0.06, 0, 0), 1.62, 0.52, 44, 1, { cy: 1.48, ease: "push" })],
  3: [FR(172, at(B, 0, 0, 0), 1.64, 0.59, 42, 3, { cy: 1.5 }), FR(205, at(B, 0, 0, 0), 1.6, 0.59, 42, 1, { cy: 1.6, ease: "push" }),
    FR(205, at(A, -0.08, 0, 0), 1.47, 0.53, 42, 5, { cy: 1.6 }), FR(239, at(A, -0.08, 0, 0), 1.43, 0.53, 42, 4, { cy: 1.6, ease: "push" }),
    DIR(239, [0, 2.4, 2], 0, 3.2, 9.5), DIR(256, [0, 2.4, 2], 0, 3.4, 9.5, "push"), DIR(263, [0, 2.4, 2], 1.6, 8.2, 9.5, "in"), DIR(266, [0, 2.4, 2], 1.6, 8.3, 9.5, "push"), DIR(272, [0, 2.4, 2], 3.6, 14.2, 9.5, "in"), DIR(275, [0, 2.4, 2], 3.6, 14.3, 9.5, "push"), DIR(281, [0, 2.4, 2], 6, 21.5, 9.5, "in"), DIR(303, [0, 2.4, 2], 6.1, 21.9, 9.5, "push")],
  4: [FR(303, at(B, 0, 0, 0), 1.6, 0.6, 50, 0, { cy: 1.35 }), FR(411, at(B, 0, 0, 0), 1.57, 0.6, 50, 0, { cy: 1.35, ease: "push" })],
  5: [FR(411, at(B, 0.12, 0, 0), 1.24, 0.53, 46, -5, { cy: 1.5 }), FR(422, at(B, 0.1, 0, 0), 1.2, 0.53, 46, -5, { cy: 1.5 }), FR(442, at(B, 0.08, 0, 0), 1.08, 0.53, 46, -4, { cy: 1.48, ease: "push" }),
    DIR(442, [0.05, TOWN_Y + 1.35, -30], 0, 5.0, 52), DIR(508, [0.0, TOWN_Y + 1.05, -36], 0, 6.0, 52, "push"),
    FR(508, at(B, 0.06, 0, 0), 1.6, 0.6, 46, -4, { cy: 1.5 }), FR(533, at(B, 0.06, 0, 0), 1.52, 0.6, 46, -3, { cy: 1.5, ease: "push" }), FR(538, at(B, 0.04, 0, 0), 1.66, 0.6, 46, -1, { cy: 1.5, ease: "in" }), FR(562, at(B, 0.04, 0, 0), 1.63, 0.6, 46, 0, { cy: 1.5, ease: "push" })],
  6: [FR(562, at(B, 0, 0, 0), 1.6, 0.61, 44, 1, { cy: 1.5 }), FR(575, at(B, 0, 0, 0), 1.58, 0.61, 44, 0.6, { cy: 1.5 }), FR(586, at(B, 0, 0, 0), 1.88, 0.6, 44, 0.3, { cy: 1.5, ease: "in" }), FR(599, at(B, 0, 0, 0), 1.62, 0.61, 44, 0, { cy: 1.5, ease: "in" }), FR(636, at(B, 0, 0, 0), 1.6, 0.61, 44, -1, { cy: 1.5, ease: "push" })],
  7: [FR(636, at(LAB, 0.015, 0, 0), 1.8, 0.58, 40, 1.5, { cy: 1.6 }), FR(674, at(LAB, 0.015, 0, 0), 1.77, 0.58, 40, 0, { cy: 1.6 }), FR(674, at(LAB, 0.015, 0, 0), 1.7, 0.59, 48, -3, { cy: 1.35 }), FR(711, at(LAB, 0, 0, 0), 1.65, 0.59, 48, -1, { cy: 1.35, ease: "push" })],
  8: [FR(711, at(B, 0, 0, 0), 1.6, 0.56, 42, -6, { cy: 1.65 }), FR(750, at(B, 0, 0, 0), 1.57, 0.56, 42, -3, { cy: 1.65 }),
    FR(750, at(C, 0, 0, 0), 1.6, 0.52, 48, 4, { cy: 1.5 }), FR(776, at(C, 0, 0, 0), 1.57, 0.52, 48, 2, { cy: 1.5 }),
    FR(776, at(C, 0, 0, 0), 1.64, 0.655, 42, 0, { cy: 1.62 }), FR(804, at(C, 0, 0, 0), 1.58, 0.655, 42, 0, { cy: 1.62, ease: "push" })],
};
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** TRAVEL, LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const a = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - a.f, u = (f - a.f) / n, g = Z.ease === "lin" ? u : Z.ease === "in" ? smooth(u) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(a.look, Z.look, g), dA = sub(a.pos, a.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: a.fov + (Z.fov - a.fov) * g, roll: 0 };
};
/** the camera without bumps (the moon's reference) */
export const camPlain = (f: number): Cam => (hookSide(f) ? camKey(HOOK_CAM, clockOf(f)) : camKey(CAMS[shotAt(f).id], f));
export const camAt = (id: number, f: number): Cam => {
  const hk = id === 1 || (id === 8 && f >= BEAT.loopCut); let c = hk ? camKey(HOOK_CAM, clockOf(f)) : camKey(CAMS[id], f);
  const dist = len(sub(c.look, c.pos)), [a, b] = cutAt(f); let s = 0;
  for (const e of EVENTS) { const d = f - e.f; if (d >= 0 && d < 10 && e.f >= a && e.f < b) s -= 0.0085 * e.kick * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }   // CAMERA BUMPS: straight from EVENTS
  if (s) { const k = (c.fov / 40) * s; c = { ...c, look: at(c.look, 0, -k * dist, 0), pos: at(c.pos, 0, -k * dist * 0.35, 0) }; }
  return id === 6 ? { ...c, roll: rollAt(f) } : c;
};
/** the focus point (world) + the lens blur: the hero is always the sharp thing */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  const s = WHERE(f); if (s === "Z") return { cInf: 0, focus: [0, 3, -45] }; if (s === "T") return { cInf: 0.0008, focus: [0, 3, -45] };
  if (f >= 109 && f < 140) return { cInf: 0.006, focus: at(PRINT, 0, 0.2, 0) };
  const p = placeOf(f >= 636 && f < 711 ? "ada" : "bean", f) ?? A; return { cInf: s === "L" ? 0.002 : 0.0012, focus: at(p, 0, HEAD_Y, 0) };
};
