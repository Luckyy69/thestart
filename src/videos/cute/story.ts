// OWNER: lead. "Cute" (SO CUTE YOU COULD SQUEEZE IT = cute aggression. THE TWIST: you don't want to hurt it at all; the brain is overwhelmed by cuteness and, scientists think, adds a tiny
// bit of the opposite feeling to cool you down. Aragon et al. 2015, Psychological Science; Stavropoulos & Alba 2018, Frontiers in Behavioral Neuroscience). Bean Stories short, timed to
// ~/cute-short/voice/words.json (words.ts). TOTAL 787 frames (26.2 s); the mix is exactly MIX_SAMPLES = 1259200 samples at 48 kHz.
//
// THE PICTURE IDEA: a fluffy penguin chick does tiny innocent things; BEAN's face is a PRESSURE KETTLE. Inside his brain two operators drown in pompoms until PAL hops on the one GRUMPY
// BUTTON: a single tiny cross puff ... and everything is calm. Last laugh: the chick makes the same clenched face at BEAN.
// ONE SET OF TABLES (ACTS, HOPS, STEAM, LANDS, pressAt, meterAt, pomLevel, GRUMP, SNOW, LIGHT) drives picture (cast, props, fx, looks, camera bumps) and sound (audio/build.py):
//   `node out/cute/cues.mjs [out.json]` prints them as JSON.
//
// PLACES (metres, world): ICE (0,0,0): the chick stands on a broad flat snow mound (top MOUND_TOP), BEAN right behind it at +x, PAL at -x (ending). RIDGE (40,0,0): the same ice field, further
//   along: the two broad snow ledges the letters land on (605-684). ROOM (200,0,0): the round control room inside the brain.
// SAFETY + the gates G1-G7: see /home/user/lookmatch/CUTE_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";
import { Ch, GW, wordLay } from "./glyphs";

export const FPS = 30;
export const TOTAL = 787;
export const MIX_SAMPLES = 1259200;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const ICE: V3 = [0, 0, 0], RIDGE: V3 = [40, 0, 0], ROOM: V3 = [200, 0, 0];

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): SQUEEZE IT yellow, fully visible on frame 0; the size keeps the PEAK of the punch under 0.86 of the width */
export const HOOK_LINES = ["SO CUTE", "YOU COULD", "*SQUEEZE IT*"];
export const HOOK_OUT = 69, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.325, HOOK_SIZE = 128, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.penguin, WF.cute];
/** captions hidden while the hook text is up */
export const CAP_OFF: [number, number] = [0, 70];
/** THE LOOP grid: 787 frames = 20 bars of 3/4 = 60 beats; ONE BAR = 62960 samples exactly (137.2 BPM; beat = 13.117 frames) */
export const LOOP_N = 30, BARS = 20, BAR_SAMPLES = MIX_SAMPLES / BARS, BEAT_P = TOTAL / 60, BPM = (60 * FPS) / BEAT_P;

/** named beat frames (WF = the words) */
export const BEAT = {
  tilt: WF.penguin, blink: WF.so, sneeze: WF.cute, sneezeLand: 52, tremble: WF.squeeze, whole: WF.it, clench: WF.clench, cheeks: WF.cheeks, silence0: 185, calmBlink: 194, sit: 206, nearly: 214,
  turn: WF.now, cloud0: 235, cloud1: 262, tender: WF.you3, little: WF.little, dive: 342, room: WF.brain, pour0: WF.drowning, sea: WF.cuteness, overload: WF.overloads, landBack: 447,
  lookEach: WF.so2, lookButton: 480, crouch: WF.tiny, press: WF.bit, puff: WF.anger, puffPop: 562, calm0: WF.just2, calm1: WF.down, out: 590, name: WF.it5, aurora0: 607, cute: WF.cute2, aggression: WF.aggression,
  end: WF.has2, bubble: WF.happened, tell: WF.tell, lastLaugh: 752, chickUp: 754, chickClench: 764, beanLook: 771, loopBlink: 776, loopCut: 778, total: TOTAL,
} as const;

export type Look = "pink" | "shade" | "gold" | "brain" | "hot" | "calm" | "aurora";
export type Place = "ice" | "ridge" | "room";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 70, look: "pink", place: "ice", light: "golden" },          // THE HOOK: the chick, huge; tilt, slow blink, sneeze
  { id: 2, a: 70, b: 230, look: "pink", place: "ice", light: "golden" },        // THE PRESSURE: tremble, clench, cheeks, the silent beat
  { id: 3, a: 230, b: 349, look: "shade", place: "ice", light: "golden" },      // THE TURN: the cloud slides off the sun -> gold; tender; the dive into the forehead
  { id: 4, a: 349, b: 590, look: "brain", place: "room", light: "golden" },     // IN THE BRAIN: the sea of cuteness, THE OVERLOAD, the grumpy button, calm
  { id: 5, a: 590, b: 605, look: "gold", place: "ice", light: "golden" },       // back out: BEAN relaxed
  { id: 6, a: 605, b: 684, look: "aurora", place: "ridge", light: "golden" },   // THE NAME: the aurora, CUTE / AGGRESSION
  { id: 7, a: 684, b: TOTAL, look: "pink", place: "ice", light: "golden" },     // HAPPENED TO YOU? -> the last laugh -> THE LOOP
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place] (each has a visible cause) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [
  ["shade", "gold", BEAT.cloud0 + 4, BEAT.cloud1, "ice"],     // the big snow-white cloud slides off the low sun
  ["brain", "hot", BEAT.sea, BEAT.overload, "room"],          // the pompom sea glows
  ["hot", "brain", 440, BEAT.lookEach, "room"],               // after the burst
  ["brain", "calm", BEAT.puffPop + 2, 582, "room"],           // the grumpy puff has popped: blue-green
];
export const CUTS = [33, 70, 109, 126, 147, 185, 230, 269, 307, 349, 365, 386, 410, 421, 457, 500, 543, 565, 590, 605, 684, 721, 752, 778];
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
/** an impact SQUASH: -a at f0, springing back through 0 (use as sq: < 0 = squash) */
export const jolt = (f: number, f0: number, a = 0.1, decay = 3.6) => (f < f0 ? 0 : -a * Math.exp(-(f - f0) / decay) * Math.cos((f - f0) * 0.85));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
/** a loop-seamless sine: LOOP_N * mult must be a whole number */
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut) */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
/** the clock of the hook: runs -9 .. 0 over the seam */
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.28;
/** the chick: 0.52 m tall, its face CHICK_FACE above its feet */
export const CHICK_H = 0.52, CHICK_FACE = 0.3;
/** ICE + RIDGE: the same grouping round the broad flat-topped snow MOUND (centre MOUND_C, half sizes MOUND_R; solid, it hides everybody's legs) */
export const MOUND_TOP = 0.62, MOUND_C: V3 = [0, 0, 0.32], MOUND_R: [number, number] = [0.98, 0.5];
export const CHICK_ICE: V3 = [0, MOUND_TOP, 0.35], BEAN_ICE: V3 = [0.42, 0, -0.18], PAL_ICE: V3 = [-0.42, 0, -0.18];
/** ROOM: the operators' round STAGE (radius STAGE_R, y 0) in a moat; the grumpy button's broad step + dome behind them, in the middle (planted from the first look) */
export const STAGE_R = 1.45, BEAN_ROOM: V3 = at(ROOM, 0.47, 0, 0), PAL_ROOM: V3 = at(ROOM, -0.47, 0, 0);
export const GRUMP_P: V3 = at(ROOM, 0, 0, -0.4), GRUMP_STEP = 0.16, GRUMP_R = 0.432, GRUMP_H = 0.27;
/** the wall of round windows (plane z WALL_Z rel. ROOM): [x, y, r]; the first is the big one. THE CHICK stands giant outside (GIANT_P = its feet, GIANT_S = its size x) */
export const WALL_Z = -3.0, WINS: [number, number, number][] = [[-0.62, 2.45, 1.16], [1.5, 1.42, 0.5], [-2.55, 1.6, 0.56], [2.75, 2.05, 0.56], [0.42, 4.55, 0.52], [-2.35, 3.5, 0.56], [2.75, 4.15, 0.5], [-0.95, 4.55, 0.42]];
export const GIANT_P: V3 = at(ROOM, -0.62, -1.05, -4.7), GIANT_S = 11.5;
/** THE CUTE METER: a big round glass disc on the wall, right of the big window (centre, radius) */
export const METER_P: V3 = at(ROOM, 1.32, 2.98, WALL_Z + 0.24), METER_R = 0.66;
/** RIDGE: the two broad snow ledges behind the cast [half width, top y, centre z, half depth] (rel. RIDGE): front = AGGRESSION, back = CUTE */
export const LEDGES: [number, number, number, number][] = [[3.4, 1.64, -5.6, 0.6], [2.9, 2.71, -6.7, 0.6]];
/** THE LETTER HILL is a broad snow island far out in the frozen lake: LEDGES are "hill units", blown up HILL_K times away from HILL_O (rel. RIDGE; the lens of the settled picture, so its size on
 *  screen does not change with the distance, only the lake gets its room) */
export const HILL_K = 3.6, HILL_O: V3 = [0, 1.85, 2.74], hillW = (p: V3): V3 => [RIDGE[0] + HILL_O[0] + (p[0] - HILL_O[0]) * HILL_K, RIDGE[1] + HILL_O[1] + (p[1] - HILL_O[1]) * HILL_K, RIDGE[2] + HILL_O[2] + (p[2] - HILL_O[2]) * HILL_K];
/** THE SNOW HOUSE (ICE): dome centre + radius */
export const HOUSE_P: V3 = [-3.1, 0, -5.4], HOUSE_R = 1.25;
/** the sun disc: degrees right of straight ahead (-z), elevation, radius (cheated per shot; the KEY LIGHT never moves) */
export const sunDeg = (f: number): [number, number, number] => (f >= 230 && f < 269 ? [-4.5, 14, 2.7] : f >= 33 && f < 70 ? [12.5, 11, 1.5] : f >= 109 && f < 126 ? [30.5, 8.8, 2.2] : f >= 684 && f < 752 ? [38, 10.5, 2.4] : f >= 147 && f < 185 ? [60, 10.5, 2.4] : f >= 185 && f < 230 ? [-6, 13, 2.1] : f >= 269 && f < 307 ? [-18.5, 12.6, 1.9] : f >= 307 && f < 349 ? [5.5, 11.5, 2.3] : f >= 752 && f < 778 ? [4.6, 8.6, 2.2] : [13, 10.5, 2.4]);
/** THE CLOUD in front of the sun (230-269): degrees az / el of its centre + its width; it slides off to the left, below the watermark corner */
export const cloudAt = (f: number): [number, number, number] | null => (f >= 230 && f < 269 ? [k1(f, [[230, -4], [BEAT.cloud0, -4.4], [BEAT.cloud1, -23]]), 13, 17] : null);
/** how much of the aurora is awake (0..1) */
export const auroraAt = (f: number) => (f < BEAT.name || f >= BEAT.end ? 0 : k1(f, [[605, 0.55], [BEAT.aurora0, 0.6], [628, 1.15], [645, 1.15], [648, 1.4], [656, 1.2], [659, 1.55], [676, 1.3]]));

// ================================================================ THE TABLES ================================================================
/** THE PRESSURE in BEAN's head (0 calm .. 1 clenched .. 1.2 nearly bursting): cheeks, colour, tremble, brows, steam, camera shiver; the kettle tone */
export const pressAt = (f0: number): number => {
  const f = clockOf(f0);
  if (f < 230) return k1(f, [[-9, 0.05], [20, 0.06], [43, 0.1], [54, 0.17], [70, 0.2], [82, 0.24], [98, 0.44], [104, 0.5], [120, 0.55], [126, 0.86], [146, 0.92], [185, 0.84], [206, 0.92], [BEAT.nearly, 1.18], [228, 1.12]]);
  if (f < 349) return k1(f, [[230, 0.3], [262, 0.04], [269, 0], [342, 0], [348, 0.12]]);
  if (f < 684) return f < 590 ? k1(f, [[349, 0.2], [386, 0.55], [421, 1], [457, 0.8], [543, 0.8], [565, 0.5], [587, 0]]) : 0;
  return k1(f, [[684, 0.12], [750, 0.16], [764, 0.2], [778, 0.05]]);
};
/** THE CHICK's pressure (the last laugh) */
export const chickPress = (f: number) => (f < BEAT.lastLaugh || f >= BEAT.loopCut ? 0 : k1(f, [[757, 0], [BEAT.chickClench, 0.95], [772, 1.05], [778, 1]]));
/** THE CHICK's small innocent acts, in order (f = the key frame, d = how long); each is one short round peep in the sound */
export type ActK = "tilt" | "blink" | "sneeze" | "jelly" | "look" | "sit" | "snuggle" | "wide" | "unimpressed" | "lookUp" | "clench";
export const ACTS: { f: number; k: ActK; d: number }[] = [
  { f: 20, k: "tilt", d: 8 }, { f: 33, k: "blink", d: 9 }, { f: 43, k: "sneeze", d: 9 }, { f: 82, k: "look", d: 8 }, { f: 98, k: "tilt", d: 8 }, { f: 162, k: "blink", d: 6 }, { f: 176, k: "jelly", d: 16 },
  { f: BEAT.calmBlink, k: "blink", d: 10 }, { f: BEAT.sit, k: "sit", d: 8 }, { f: 240, k: "look", d: 8 }, { f: 280, k: "look", d: 8 }, { f: 307, k: "snuggle", d: 20 }, { f: 352, k: "blink", d: 8 }, { f: 386, k: "wide", d: 10 },
  { f: 610, k: "look", d: 10 }, { f: 660, k: "unimpressed", d: 16 }, { f: 700, k: "tilt", d: 8 }, { f: BEAT.chickUp, k: "lookUp", d: 6 }, { f: BEAT.chickClench, k: "clench", d: 12 },
];
/** HOPS: who, first frame in the air, landing frame, height (m) */
export type Who = "bean" | "pal" | "chick";
export const HOPS: { who: Who; f0: number; land: number; h: number }[] = [
  { who: "chick", f0: 44, land: BEAT.sneezeLand, h: 0.13 }, { who: "chick", f0: 200, land: BEAT.sit, h: 0.07 },
  { who: "bean", f0: 624, land: 631, h: 0.07 }, { who: "pal", f0: 626, land: 633, h: 0.08 }, { who: "bean", f0: 646, land: 653, h: 0.1 }, { who: "pal", f0: 647, land: 654, h: 0.1 },
  { who: "pal", f0: 527, land: BEAT.press, h: 0.16 },   // THE hop onto the button
  { who: "bean", f0: 686, land: 694, h: 0.09 }, { who: "pal", f0: 688, land: 696, h: 0.1 }, { who: "chick", f0: 697, land: 703, h: 0.05 }, { who: "bean", f0: 722, land: 729, h: 0.045 }, { who: "pal", f0: 723, land: 730, h: 0.045 },
];
/** STEAM: round puffs from BEAN's ears [frame, side -1 / 1 (screen), size] */
export const STEAM: [number, number, number][] = [
  ...[126, 131, 136, 141].flatMap((f, i): [number, number, number][] => [[f, 1, 1 - 0.1 * i], [f + 2, -1, 0.95 - 0.1 * i]]),
  ...[188, 194, 199, 204, 208].map((f, i): [number, number, number] => [f, i % 2 ? 1 : -1, 0.55 + 0.05 * i]),
  ...[214, 215, 217, 219, 221, 223, 225].flatMap((f): [number, number, number][] => [[f, 1, 1.3], [f, -1, 1.3]]),
  ...[232, 236].flatMap((f): [number, number, number][] => [[f, 1, 0.5], [f, -1, 0.5]]),
];
/** THE CUTE METER: v = full turns of the filling disc (1 = full); > 1 = it laps, faster and faster, in THE OVERLOAD */
export const meterAt = (f: number): number => (f < 349 ? 0.1 : k1(f, [[349, 0.16], [365, 0.34], [386, 0.66], [410, 0.82], [420, 0.97]]) * (f < 420 ? 1 : 0) + (f < 420 ? 0 : f < 452 ? 0.97 + 5.03 * Math.pow((f - 420) / 32, 1.35) : f < 565 ? 6 : 5 + k1(f, [[565, 1], [587, 0.28]])));
/** THE POMPOM SEA: its surface above the stage (m); < -0.6 = nothing to see. It pours in 365-386, bursts at 421, a shallow ring stays round the stage, sinks away 565-585 */
export const pomLevel = (f: number): number => (f < 421 ? k1(f, [[349, -0.9], [363, -0.75], [372, -0.1], [386, 0.72], [410, 0.98], [420, 1.12]]) : k1(f, [[421, 1.12], [426, 1.02], [431, 1.1], [437, 1.0], [438, 1.0], [447, 0.04], [457, 0.06], [560, 0.06], [585, -0.9]]) + (f > 438 && f < 447 ? 0.04 + 0.96 * (1 - ((f - 438) / 9) ** 2) - k1(f, [[438, 1], [447, 0.04]]) : 0));
/** the pouring pompoms you hear [frame, side, loudness] (props lets one land on each) */
export const PATTER: [number, number, number][] = Array.from({ length: 30 }, (_, i): [number, number, number] => [364 + Math.round(46 * Math.pow(i / 29, 1.15)), i % 2 ? 1 : -1, 0.4 + 0.6 * hash2(i, 3)]);
/** how high the operators bob on top of it (m above the stage) */
export const rideY = (f: number): number => {
  if (f < 421) return Math.max(0, pomLevel(f) - 0.5) + (pomLevel(f) > 0.4 ? 0.035 * Math.sin(f * 0.42) * smooth((pomLevel(f) - 0.4) / 0.3) : 0);
  if (f >= BEAT.landBack) return 0;   // THE OVERLOAD: the wave itself carries them up (the soles always in the poms), then drops away under them, faster and faster, and they ride it down to the stage
  return Math.max(0, pomLevel(f) - k1(f, [[421, 0.5], [426, 0.26], [437, 0.2], [447, 0.04]]) + 0.03 * Math.sin((f - 421) * 0.75) * win(f, 424, 440, 3, 3));
};
/** THE GRUMPY BUTTON: press = how far the dome is down (0..1), wake = its small grumpy eyes notice (0..1) */
export const grumpAt = (f: number): { press: number; wake: number } => ({ press: f < BEAT.press ? 0 : f < 565 ? clamp01(0.55 - jolt(f, BEAT.press, 0.45, 4)) : 0.5, wake: k1(f, [[478, 0], [486, 1], [BEAT.press, 1], [BEAT.press + 1, 0.2]]) });
/** THE TINY ANGER: one red puff with a cross little face: out of the dome 543, across the room OVER the heads, "grr", pops 562. p = world centre, r = radius, k = scale */
const PUFF_K: number[][] = [[541, -0.3, 0.3, -0.2], [545, -0.52, 1.2, -0.3], [550, -0.5, 1.95, -0.3], [556, -0.23, 2.38, -0.4], [562, 0.0, 2.48, -0.4]];
export const puffAt = (f: number): { k: number; p: V3; r: number; pop: number } => { const v = keys(f, PUFF_K); return { k: f < 541 || f >= BEAT.puffPop ? 0 : k1(f, [[541, 0.2], [544, 1.02], [547, 0.92]]), p: at(ROOM, v[0], v[1], v[2]), r: 0.2, pop: f < BEAT.puffPop ? -1 : f - BEAT.puffPop }; };
/** THE SNOW LETTERS: they shoot up from behind their own ledge and plop onto it (never down over a head). h = cap height, land = the thud */
export type SnowL = { ch: Ch; row: 0 | 1; i: number; p: V3; h: number; spawn: number; land: number; kick: number };
export const CUTE_H = 1.36, AGGR_H = 1.02;
/** letter units -> metres (the letters are drawn in the units of CUTE_H / AGGR_H) */
export const LETTER_K = HILL_K * 0.867;
/** the words are drawn a little narrower than tall: [AGGRESSION, CUTE] x-scale (both stay under .86 of the width) */
export const ROW_SX: [number, number] = [0.515, 1.035];
const row = (w: string, r: 0 | 1, h: number, land: (i: number) => number, kick: (i: number) => number): SnowL[] => { const L = wordLay(w), q = LEDGES[r]; return [...w].map((c, i): SnowL => ({ ch: c as Ch, row: r, i, p: at(hillW([0, q[1], q[2]]), L.xs[i] * h * LETTER_K * ROW_SX[r], 0, 0), h: h * LETTER_K, spawn: land(i) - 6, land: land(i), kick: kick(i) })); };
export const SNOW: SnowL[] = [...row("CUTE", 1, CUTE_H, (i) => BEAT.cute - (3 - i), (i) => (i === 3 ? 1.3 : 0.5)), ...row("AGGRESSION", 0, AGGR_H, (i) => BEAT.aggression - Math.round(Math.abs(i - 4.5) * 0.9 - 0.45), (i) => (i === 4 ? 1.6 : 0.25))];
export type SState = { on: boolean; p: V3; sx: number; sy: number; rz: number };
export const snowAt = (q: SnowL, f: number): SState => {
  if (f < q.spawn || f < BEAT.name || f >= BEAT.end) return { on: false, p: q.p, sx: 1, sy: 1, rz: 0 };
  let dy = 0, sq = 0, rz = 0; const sd = q.i % 2 ? 1 : -1;
  if (f < q.land) { const u = (f - q.spawn) / (q.land - q.spawn); dy = q.h * (-1.5 * (1 - u) * (1 - u) + 1.7 * u * (1 - u)); sq = 0.12 * (1 - u); rz = sd * 0.16 * (1 - u); }
  else { sq = jolt(f, q.land, 0.2, 3.4); for (const o of SNOW) if (o.kick > 1 && o !== q && f >= o.land) sq += jolt(f, o.land + 1, 0.035 * o.kick, 3.2); }
  return { on: true, p: at(q.p, 0, dy, 0), sx: ROW_SX[q.row] * (1 - 0.7 * sq), sy: 1 + sq, rz };
};
/** THE LANDINGS, in order (thuds, snow puffs, camera bumps) */
export type Land = { f: number; id: string; p: V3; w: number; kick: number; kind: "snow" | "letter" | "button" | "pom" };
/** STANDING ROOM per camera set-up (a cheat over the cuts): [f0, f1, BEAN dx, chick dx] on the hook clock, so the chick always has clear air round it */
const SPOT: [number, number, number, number][] = [[-9, 33, 0.09, -0.07], [33, 70, 0.6, 0], [70, 109, 0.09, -0.05], [109, 126, 0.26, -0.12], [147, 185, 0.13, -0.07], [185, 230, 0.16, -0.1], [230, 269, 0.14, -0.05], [269, 307, 0.2, -0.36], [307, 349, 0.28, -0.13], [590, 605, 0, -0.17], [605, 752, 0.125, 0], [752, 778, 0.21, -0.12]];
export const spotX = (who: Who, w: number): number => { const q = SPOT.find((a) => w >= a[0] && w < a[1]); return who === "chick" ? (q ? q[3] : 0) : who === "bean" ? (q ? q[2] : 0) : w >= 605 && w < 752 ? -0.125 : 0; };
export const LANDS: Land[] = [
  { f: BEAT.sneezeLand, id: "sneeze", p: at(CHICK_ICE, spotX("chick", BEAT.sneezeLand), 0, 0), w: 0.34, kick: 0.45, kind: "snow" }, { f: BEAT.sit, id: "sit", p: at(CHICK_ICE, spotX("chick", BEAT.sit), 0, 0), w: 0.42, kick: 0.6, kind: "snow" },
  { f: BEAT.landBack, id: "back", p: at(ROOM, 0, 0, 0), w: 1.3, kick: 1.0, kind: "pom" }, { f: BEAT.press, id: "button", p: GRUMP_P, w: 0.8, kick: 0.9, kind: "button" },
  ...SNOW.map((q): Land => ({ f: q.land, id: `${q.ch}${q.row}${q.i}`, p: q.p, w: GW[q.ch] * q.h * ROW_SX[q.row], kick: q.kick, kind: "letter" })),
].sort((a, z) => a.f - z.f) as Land[];
/** THE DIVE (lead overlay ov_iris.tsx): one chunky six-pointed SNOW STAR in deep violet with a gold edge. R = the violet star's radius (px of 1080), I = the opening inside it (the same shape), a =
 *  their angle (deg; 0 on the cut: two points level). Both grow and turn straight through the cut */
export const irisAt = (f: number): { R: number; I: number; a: number; back: boolean } | null => {
  for (const [m, back] of [[BEAT.room, false], [BEAT.out, true]] as [number, boolean][]) { const g = f - m; if (g >= -6 && g < 4) return { R: g >= -3 ? 4000 : [150, 430, 1080][g + 6], I: g < -3 ? 0 : [130, 270, 460, 720, 1060, 1560, 2300][g + 3], a: g * 8, back }; }
  return null;
};

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Costume = "winter" | "crew" | "chick";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "teeth";
/** on; p = base (world); hop (m up); sq (< 0 squash, > 0 stretch, about the feet); lean (rad, + = screen-right); turn (-1..1 head + face, + = screen-right); tilt (rad, head); lidL / lidR
 *  (0 open .. 1 shut); look [x, y] (y + = down); wide 0..1; brow (up +, px); mouth + mk; blush; happy 0..1 ("^ ^" eyes); pitch (-1 up .. +1 down); neck (m); shrug (m); arm (m, mittens further
 *  out); armUp (m); press = pressure (cheeks, red, tremble; "teeth" = the clenched flat grin).
 *  THE CHICK uses p, hop, sq, lean, turn, tilt, lids, look, brow, pitch, press + sit (0..1, on its bottom), snug (0..1, sunk into its own fluff), jelly (-1..1, the cheeks' wobble),
 *  spark (0..1, huge sparkling eyes), puffed (0..1, its fluff stands out), size (x) */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; lean: number; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; arm: number; armUp: number; tuck: number; press: number; costume: Costume; sit: number; snug: number; jelly: number; spark: number; puffed: number; size: number };
const P0 = (p: V3, costume: Costume): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, lean: 0, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, mouth: "smile", mk: 0.7, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, arm: 0, armUp: 0, tuck: 0, press: 0, costume, sit: 0, snug: 0, jelly: 0, spark: 0.35, puffed: 0, size: 1 });
const OFF: Pose = { ...P0([0, -50, 0], "winter"), on: false };
/** a MOVE track: from v0, each [f0, frames, to, anticipation, overshoot] winds up the other way, whips over, overshoots, settles */
export const mv = (f: number, v0: number, M: number[][]): number => {
  let v = v0;
  for (const [f0, d, to, an = 0.12, ov = 0.1] of M) { if (f < f0) break; const u = (f - f0) / d, D = to - v; v += D * (u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.4) * Math.cos((f - f0 - d) * 0.9)); }
  return v;
};
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft two-frame landing squash that rings out */
const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0, air: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)), air: 0 };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))), air: Math.sin(u * Math.PI) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]), air: 0 };
};
/** the eyes run ahead of the head by 2 frames */
const lead = (T: (f: number) => number, f: number, k = 1.9) => Math.max(-1, Math.min(1, k * T(f + 2)));

/** BEAN on the ice (shots 1, 2, 3, 5 + the loop run-up), clock w: melting -> kettle -> tender. He stands to the RIGHT of the chick: turn < 0 = toward it */
const beanIce = (w: number): Pose => {
  const o = P0(BEAN_ICE, "winter"), T = (g: number) => mv(g, -0.4, [[70, 7, -0.15], [80, 6, -0.4], [109, 6, -0.1], [122, 5, 0, 0.1, 0.05], [186, 7, -0.35], [212, 4, 0], [232, 7, 0.1], [244, 8, -0.1], [270, 10, -0.55, 0.05, 0.03], [342, 6, 0, 0.05, 0.03], [592, 1, -0.05], [596, 7, -0.35]]);
  o.turn = T(w); o.look = [lead(T, w), k1(w, [[-9, 0.55], [68, 0.55], [71, 0.05], [80, 0.5], [106, 0.5], [110, 0.05], [186, 0.05], [190, 0.5], [210, 0.5], [214, 0.05], [230, -0.3], [244, 0], [272, 0.6], [338, 0.6], [342, 0.03], [592, 0.03], [598, 0.5]])];
  o.mouth = w < 82 ? "grin" : w < 98 ? "wobble" : w < 230 ? "teeth" : w < 269 ? "flat" : "smile"; o.mk = w < 82 ? 0.6 : w < 98 ? 0.8 : w < 126 ? 0.55 : w < 230 ? 1 : w < 269 ? 0.5 : 0.75;
  o.happy = Math.max(win(w, 22, 33), win(w, 46, 64), win(w, 598, 612)); o.wide = k1(w, [[-9, 0.35], [70, 0.3], [82, 0.6], [109, 0.5], [122, 0.2], [146, 0.2], [185, 0.6], [212, 0.8], [216, 1], [230, 0.7], [250, 0.4], [269, 0.15], [342, 0.2], [348, 0.6]]);
  o.brow = k1(w, [[-9, 10], [70, 9], [82, 14], [109, 4], [126, -10], [146, -12], [185, -4], [214, 16], [230, 12], [250, 6], [269, 4], [340, 4], [348, 10]]);
  o.tilt = k1(w, [[-9, -0.09], [20, -0.11], [43, -0.05], [52, -0.12], [70, 0.02], [84, 0.08], [98, -0.06], [112, 0.04], [126, 0], [146, 0], [186, -0.06], [206, -0.1], [214, 0], [230, 0.05], [246, -0.04], [270, -0.1], [300, -0.16], [342, 0], [600, -0.08]]);
  if (w >= 272 && w < 306) o.turn += 0.3 * win(w, 272, 302, 4, 6) * Math.sin((w - 272) * 0.62);                    // "you don't want to hurt it": a gentle head shake
  o.lean = k1(w, [[-9, -0.03], [43, -0.04], [70, 0], [84, 0.03], [98, 0], [126, 0], [186, -0.02], [214, 0], [230, 0.02], [270, -0.05], [306, -0.06], [342, 0]]);
  o.sq = jolt(w, 53, 0.07) + jolt(w, 97, 0.1) * smooth((w - 96) / 3) + jolt(w, 126, 0.12) + jolt(w, 214, 0.14) - 0.05 * win(w, 82, 98, 8, 3) + 0.05 * win(w, 214, 230, 3, 1) - 0.06 * win(w, 590, 604, 3, 8);
  o.shrug = 0.035 * win(w, 82, 230, 10, 3) + 0.02 * win(w, 214, 230, 2, 2); o.pitch = k1(w, [[-9, 0.25], [70, 0], [185, 0.1], [212, 0], [230, -0.25], [250, 0], [272, 0.35], [338, 0.35], [344, -0.2]]);
  if ((w >= 147 && w < 185)) o.on = false;      // THE CHEEKS: the chick's single
  return o;
};
const chickIce = (w: number): Pose => {
  const o = P0(CHICK_ICE, "chick"), T = (g: number) => mv(g, 0, [[80, 7, 0.4], [96, 6, 0], [186, 6, 0.15], [208, 5, 0], [238, 8, -0.35], [256, 7, 0.05], [278, 8, 0.45, 0.05, 0.04], [300, 8, 0.1]]);
  o.turn = T(w); o.look = [lead(T, w), k1(w, [[-9, 0.05], [80, -0.05], [84, -0.5], [94, -0.5], [98, 0], [278, 0], [283, -0.55], [298, -0.4], [306, 0]])];
  o.tilt = mv(w, 0, [[BEAT.tilt - 2, 8, 0.2, 0.15, 0.12], [36, 7, 0], [96, 7, -0.2], [112, 6, 0], [150, 8, 0.1], [172, 5, 0], [240, 8, 0.14], [258, 7, -0.06], [282, 8, 0.12], [304, 10, -0.05]]);
  const bl = Math.max(lidEnv(w, 35, 3, 3, 3), lidEnv(w, 164, 2, 1, 3), lidEnv(w, BEAT.calmBlink + 2, 3, 3, 4), lidEnv(w, 222, 2, 2, 3), lidEnv(w, 290, 3, 2, 3), k1(w, [[308, 0], [326, 0.1], [331, 1]])); o.lidL = o.lidR = bl;
  if (w >= 41 && w < 46) o.lidL = o.lidR = Math.max(bl, win(w, 40.5, 47, 1, 2));                                     // the tiny sneeze: eyes shut
  o.pitch = k1(w, [[38, 0], [42, -0.7], [44, 0.9], [50, 0.2], [56, 0]]) + k1(w, [[306, 0], [330, 0.7]]); o.puffed = Math.max(0.6 * win(w, 43, 60, 2, 8), win(w, 206, 220, 1, 8)) + k1(w, [[308, 0], [330, 0.7]]);
  o.spark = k1(w, [[-9, 0.7], [33, 0.7], [38, 1], [60, 0.6], [147, 0.6], [270, 0.5], [282, 0.9], [306, 0.5]]); o.snug = k1(w, [[306, 0], [314, 0.35], [328, 0.9], [340, 1]]);
  o.jelly = w < 176 ? 0 : w < 200 ? Math.exp(-(w - 176) / 7) * Math.cos((w - 176) * 1.15) : 0; o.sit = w < 200 || w >= 230 ? 0 : smooth((w - 202) / 4);
  o.sq += jolt(w, 176, 0.13, 5) - 0.1 * win(w, 39, 44, 3, 1); if (w >= 206 && w < 230) o.lean = 0.12 * Math.exp(-(w - 206) / 5) * Math.sin((w - 206) * 0.8);
  if (w >= 126 && w < 147) o.on = false;        // BEAN's single
  return o;
};
/** ROOM: BEAN + PAL, the two operators, in matching uniforms */
const roomAct = (who: Who, f: number): Pose => {
  const bean = who === "bean", o = P0(bean ? BEAN_ROOM : PAL_ROOM, "crew"), s = bean ? -1 : 1, L = bean ? 0 : 2;   // s: toward each other = + for PAL, - for BEAN
  const T = (g: number) => mv(g, 0.35 * s, [[354, 6, -0.3 * s], [366, 5, 0.3 * s], [376, 6, 0], [388, 6, 0.4 * s], [402, 5, 0], [412, 5, 0.3 * s], [421, 4, -0.3 * s], [434, 5, 0.3 * s], [448, 5, 0], [460, 6, 0.6 * s], [478, 7, 0.4 * s], [500, 6, 0.3 * s], [545, 5, bean ? -0.5 : 0], [553, 6, 0], [566, 5, 0]]);
  o.turn = T(f - L * 0.5); o.look = [lead(T, f - L * 0.5), k1(f, [[349, -0.6], [364, -0.6], [368, 0.6], [384, 0.6], [388, 0], [409, 0], [412, -0.6], [430, -0.6], [447, 0.03], [476, 0.03], [480, 0.9], [532, 0.9], [540, 0.2], [546, 0.1], [550, -0.9], [563, -0.9], [568, 0]])];
  o.p = at(o.p, 0, rideY(f - 0) + (f > 374 && f < 421 ? 0.02 * Math.sin(f * 0.5 + (bean ? 0 : 2)) : 0), 0);
  // (a step nearer the lens: the boots clear the button's broad step)
  o.p = at(o.p, f < 500 ? 0 : bean ? k1(f, [[526, 0.01], [539, 0.105]]) : 0.03, 0, 0.12);
  o.mouth = f < 365 ? "grin" : f < 386 ? "o" : f < 410 ? "grin" : f < 457 ? "o" : f < 500 ? "wobble" : f < 543 ? (bean ? "wobble" : "flat") : f < 565 ? "o" : "smile"; o.mk = f < 365 ? 0.9 : f < 386 ? 0.5 : f < 410 ? 0.8 : f < 457 ? 1 : f < 565 ? 0.4 : 0.9;
  o.wide = k1(f, [[349, 0.3], [365, 0.7], [410, 0.4], [421, 1], [450, 0.9], [457, 0.5], [500, 0.5], [543, 0.9], [565, 0.4], [575, 0]]); o.brow = k1(f, [[349, 6], [365, 14], [386, 8], [421, 18], [457, 8], [480, 2], [522, -4], [543, 14], [565, 6], [587, 4]]);
  o.tilt = s * k1(f, [[349, 0.05], [370, -0.08], [386, 0.07], [400, -0.06], [421, 0.1], [446, 0], [462, 0.08], [480, 0.03], [545, -0.05], [560, 0.05], [575, 0]]) + (f > 372 && f < 421 ? 0.05 * Math.sin(f * 0.4 + L) : 0);
  o.lean = s * k1(f, [[349, 0], [421, 0], [430, -0.06], [446, 0], [462, 0.02], [480, 0.03], [500, 0]]); o.shrug = 0.03 * win(f, 366, 457, 6, 8); o.arm = 0.04 * win(f, 421, 446, 3, 5); o.armUp = 0.05 * win(f, 421, 446, 3, 5);
  o.sq += jolt(f, BEAT.overload, -0.12) - 0.09 * win(f, 426, 432, 2, 4) - 0.05 * win(f, 434, 439, 2, 2) + 0.06 * win(f, 439, 447, 3, 0.5) + jolt(f, BEAT.landBack + L * 0.3, 0.17); o.sq += k1(f, [[565, 0], [570, 0.06], [578, -0.11], [587, -0.02]]); o.happy = win(f, 572, 590, 4, 1); o.pitch = k1(f, [[478, 0], [484, 0.35], [530, 0.35], [548, -0.4], [563, -0.4], [570, 0]]);
  // THE HOP: PAL crouches (522), leaves the stage 527, lands on the dome with both feet ON "bit" 535, rides its squash
  if (!bean && f >= 516) {
    const u = clamp01((f - 527) / (BEAT.press - 527)), top = GRUMP_STEP + GRUMP_H * (1 - 0.42 * grumpAt(f).press); const x0 = PAL_ROOM[0] + 0.03, z0 = PAL_ROOM[2] + 0.12; o.p = [x0 + (GRUMP_P[0] - x0) * u, top * smooth(u * 1.4) * (f >= 527 ? 1 : 0), z0 + (GRUMP_P[2] - z0) * u];
    if (f >= 527 && f < BEAT.press) o.hop = 0.16 * 4 * u * (1 - u); o.sq += -0.13 * win(f, 518, 528, 5, 1) + 0.12 * win(f, 527, 534, 2, 3) + jolt(f, BEAT.press, 0.19, 3.2); if (f >= 500 && f < 527) o.turn = 0.35; if (f >= 527 && f < 545) o.turn = 0;
  }
  return o;
};
/** THE GIANT CHICK outside the windows of the brain room */
const chickGiant = (f: number): Pose => {
  const o = P0(GIANT_P, "chick"); o.size = GIANT_S; o.tilt = 0.4 * k1(f, [[349, 0], [362, 0.12], [384, -0.12], [400, 0.1], [430, 0], [470, 0.12], [500, 0], [548, -0.1], [570, 0]]); o.turn = k1(f, [[349, 0], [376, 0.12], [400, -0.12], [440, 0], [480, 0.12], [530, 0], [552, 0.15], [570, 0]]);
  o.lidL = o.lidR = Math.max(lidEnv(f, 356, 3, 2, 3), lidEnv(f, 398, 3, 1, 3), lidEnv(f, 470, 3, 2, 3), lidEnv(f, 520, 3, 2, 3), k1(f, [[570, 0], [582, 0.5]])); o.spark = k1(f, [[349, 0.7], [386, 1], [421, 1], [457, 0.6]]); o.look = [k1(f, [[349, 0], [548, 0], [553, 0.5], [566, 0]]), 0.15]; return o;
};
/** RIDGE (605-684) and the ENDING (684-778): the three of them */
const trio = (who: Who, f: number): Pose => {
  const ri = f < 684, O: V3 = ri ? RIDGE : ICE, bean = who === "bean", s = bean ? -1 : 1, L = bean ? 0 : 1.5;
  if (who === "chick") {
    const o = P0(at(O, CHICK_ICE[0], CHICK_ICE[1], f < 752 ? 0.24 : CHICK_ICE[2]), "chick"), T = (g: number) => mv(g, 0, [[608, 7, -0.35], [622, 7, 0.3], [640, 7, 0], [648, 6, 0.55], [658, 6, 0, 0.05, 0.03], [700, 6, 0.3], [712, 6, -0.3], [724, 6, 0], [BEAT.chickUp, 6, 0.55, 0.1, 0.05]]);
    o.turn = T(f); o.look = [lead(T, f), k1(f, [[606, 0], [610, -0.7], [632, -0.7], [638, 0], [752, 0], [756, -0.75]])]; o.tilt = k1(f, [[606, 0], [614, -0.1], [628, 0.1], [640, 0], [700, 0.15], [712, -0.12], [724, 0.04], [752, 0], [757, 0.1]]);
    // not impressed: a flat half-lidded stare between two huge words
    const un = win(f, 660, 684, 4, 0.01); o.lidL = o.lidR = Math.max(0.46 * un, lidEnv(f, 672, 2, 2, 3), lidEnv(f, 617, 2, 1, 2), lidEnv(f, 690, 2, 1, 2), lidEnv(f, 718, 2, 1, 2), lidEnv(f, 740, 2, 1, 2)); o.brow = -6 * un;
    o.sq = jolt(f, BEAT.cute, 0.06) + jolt(f, BEAT.aggression, 0.08) + jolt(f, BEAT.chickClench, 0.12); o.puffed = Math.max(win(f, 656, 668, 1, 6), win(f, 758, 778, 5, 0.01)); o.press = chickPress(f); o.spark = k1(f, [[605, 0.5], [752, 0.5], [759, 1], [778, 1]]);
    return o;
  }
  if (!bean && f >= BEAT.lastLaugh) return OFF;
  const o = P0(at(O, ...(bean ? BEAN_ICE : PAL_ICE)), "winter"), T = (g: number) => mv(g, 0, [[607, 7, 0.25 * s], [622, 6, -0.25 * s], [638, 6, 0], [644, 5, 0.35 * s], [656, 5, 0.1 * s], [668, 6, 0.45 * s], [688, 5, 0], [704, 6, 0.4 * s], [714, 6, 0], [738, 6, 0.35 * s], [748, 5, 0], [754, 6, -0.45], [BEAT.beanLook, 5, 0.05]]);
  o.turn = T(f - L); o.look = [lead(T, f - L), k1(f, [[605, 0], [609, -0.8], [634, -0.8], [642, 0], [667, 0], [671, 0.6], [682, 0.6], [686, 0], [704, 0.5], [712, 0], [738, 0.5], [747, 0], [754, 0.6], [770, 0.6], [773, 0]])];
  o.mouth = ri ? (f < 616 ? "o" : f < 645 ? "grin" : f < 660 ? "o" : "grin") : f < 756 ? "grin" : f < 766 ? "smile" : f < 772 ? "o" : "wobble"; o.mk = o.mouth === "o" ? 0.6 : o.mouth === "smile" ? 0.6 : 0.95; o.happy = Math.max(win(f, 634, 642), win(f, 694 + L, 704 + L), win(f, 729 + L, 737 + L));
  o.wide = k1(f, [[605, 0.6], [630, 0.4], [645, 0.9], [662, 0.6], [684, 0.2], [752, 0.2], [764, 1], [778, 0.8]]); o.brow = k1(f, [[605, 12], [630, 8], [645, 18], [665, 8], [684, 6], [752, 6], [764, 16], [775, 13]]); o.pitch = k1(f, [[606, 0], [611, -0.55], [632, -0.5], [640, 0], [752, 0], [757, 0.3], [769, 0.3], [774, 0]]);
  o.tilt = s * k1(f, [[605, 0.04], [620, -0.06], [634, 0.05], [646, -0.08], [662, 0.06], [684, 0], [696, 0.09], [708, -0.04], [722, 0.08], [738, 0.02], [752, 0.05], [764, -0.06], [775, 0]]); o.lean = s * k1(f, [[645, 0], [648, -0.045], [660, 0], [752, 0], [765, -0.04], [776, 0]]);
  o.sq += jolt(f, BEAT.chickClench + 1, 0.06); o.blush = 0.8; return o;
};
const BL: Record<Who, number[]> = { bean: [14, 74, 90, 116, 240, 258, 286, 326, 372, 404, 452, 474, 508, 558, 613, 640, 678, 690, 716, 745, 761], pal: [357, 380, 406, 454, 470, 512, 556, 611, 643, 676, 692, 713, 743], chick: [6, 78, 90, 236, 250, 270, 278] };
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id, w = clockOf(f); let o: Pose;
  if (hookSide(f) || id === 2 || id === 3 || id === 5) o = who === "bean" ? beanIce(w) : who === "chick" ? chickIce(id === 5 ? 270 : w) : OFF;
  else if (id === 4) o = who === "chick" ? chickGiant(f) : roomAct(who, f);
  else o = trio(who, f);
  if (!o.on) return o;
  if (o === OFF) return o;
  for (const h of HOPS) if (h.who === who && h.land !== BEAT.press && shotAt(h.f0).id === id) { const q = hopA(w, h.f0, h.h, h.land - h.f0, who === "chick" ? 3 : 4, who === "chick" ? (f >= 605 ? 0.1 : 0.2) : 0.13); o.hop += q.y; o.sq += q.sq; }
  if (id !== 4) { o.p = at(o.p, spotX(who, w), 0, 0); if (who === "chick" && f >= 605 && f < 752) o.size = 0.71; }
  if (who === "bean" && id !== 4) o.press = pressAt(f); if (id === 4 && who !== "chick") o.press = 0.45 * pressAt(f);
  // THE TREMBLE: a fast small shiver, only as strong as the pressure
  if (who !== "chick" || o.press > 0) { const k = Math.max(0, o.press - 0.2) * (who === "chick" ? 0.7 : 1); o.p = at(o.p, 0.011 * k * Math.sin(f * 2.35), 0, 0); o.tilt += 0.028 * k * Math.sin(f * 2.05 + 1); o.lean += 0.012 * k * Math.sin(f * 2.6 + 2); o.sq += 0.014 * k * Math.sin(f * 2.9); }
  if (hookSide(f)) { const b = lidEnv(w, wrapF(BEAT.loopBlink), 2, 0, 3); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  if (o.happy < 0.1 && o.wide < 0.95) for (const p of BL[who]) { const b = lidEnv(f, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  o.sq += (who === "chick" ? 0.012 : 0.007) * cycSin(f, 1, who === "bean" ? 0 : who === "pal" ? 0.4 : 0.7); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => (id < 4 || id === 5 ? ["bean", "chick"] : ["bean", "pal", "chick"]);
export const seatAt = (who: Who, id: number): V3 => (id === 4 ? { bean: BEAN_ROOM, pal: PAL_ROOM, chick: GIANT_P }[who] : at(id === 6 ? RIDGE : ICE, ...{ bean: BEAN_ICE, pal: PAL_ICE, chick: CHICK_ICE }[who]));

// ---------------- ending labels ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.82, 0.06];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 688, WF.happened, 745);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 721, 727, 746), bob: f > 729 && f < 752 ? Math.abs(Math.sin(((f - 729) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const CU_PAL = {
  ink: "#241726", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", teeth: "#ffffff",
  // ice world
  snow: "#fff4fb", snowLo: "#b9b4f0", ice: "#7fd4f4", iceLo: "#2f86cf", iceHi: "#d6f6ff", water: "#0f8f9f", waterHi: "#3fc9c4", waterLo: "#0a5d86", house: "#fdf0ff", houseLo: "#a9a2ea", glow: "#ffb43c", glowHi: "#ffe27a", sunCore: "#fffbe0", sunRim: "#ff9a5a", star: "#fff3d8",
  // the chick
  fluff: "#aab4cf", fluffLo: "#7683ad", fluffHi: "#d5dcf0", mask: "#ffffff", cap: "#3d4468", beak: "#ffa62b", foot: "#ff9a3c", cheek: "#ff9ab0",
  // the brain room
  plum: "#6a2467", plumLo: "#3e1450", plumHi: "#9a3a86", coral: "#ff6f5e", coralLo: "#d2435a", gold: "#ffc23a", goldLo: "#d98a22", cream: "#fff0d8", calm: "#2ec4b6",
  pom: ["#ff8fb3", "#fff1f4", "#ffc14d", "#ff6f7f", "#b7a2ff", "#8fe3d4"],
  grump: "#e8283c", grumpLo: "#a4122e", grumpHi: "#ff6a6a",
  puff: "#ffffff", puffLo: "#c4cdf2", steam: "#fff6f2", steamLo: "#ffc9c4",
  bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- CAMERAS (first pass: every character shot is framed by HEAD WIDTH so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" | "dive" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %; the chick is 0.5 m wide); fy = the screen height (0 top .. 1) of the
 *  point hy (m above the base; default the face, 1.28); yaw (deg) = the lens swings round the subject (+ = to its right: what stands behind slides screen-right); cy = the lens height above
 *  the base (default: level, no pitch; lower = the far things sink behind the heads, higher = they rise over them) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"] } = {}): CK => {
  const h = w / 0.5625, T = Math.tan((fov * Math.PI) / 360), d = h / (2 * T), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy);
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * T), pt = phi - psi, C: V3 = [p[0] + Math.sin(a) * d, p[1] + cy, p[2] + Math.cos(a) * d];
  return { f, pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** B = BEAN's plane on the ice, K = the chick's plane (base y 0, its face = CF), R* = the same on the RIDGE, M = the room */
const B = (x: number): V3 => [x, 0, BEAN_ICE[2]], K = (x: number): V3 => [x, 0, CHICK_ICE[2]], RB = (x: number): V3 => at(RIDGE, x, 0, BEAN_ICE[2]), M = (x: number, z = 0): V3 => at(ROOM, x, 0, z), CF = MOUND_TOP + CHICK_FACE;
/** THE HOOK MOVE spans the loop seam (the push-in is under way on frame 0): the same two keys, 787 frames apart */
const HK0 = (f: number) => FR(f, K(0.14), 1.24, 0.665, 38, 11, { hy: CF, cy: 1.02 }), HK1 = (f: number) => FR(f, K(0.14), 1.14, 0.675, 38, 4, { hy: CF, cy: 1.02, ease: "push" });
export const CAMS: Record<number, CK[]> = {
  1: [HK0(-9), HK1(33),
    FR(33, K(0), 0.9, 0.67, 34, -4, { hy: CF, cy: 0.8, roll: 0.03 }), FR(70, K(0), 0.83, 0.665, 34, -7, { hy: CF, cy: 0.8 })],
  2: [FR(70, B(0.15), 1.46, 0.46, 42, 14, { cy: 1.2 }), FR(109, B(0.14), 1.4, 0.47, 42, 10, { cy: 1.22 }),                                             // the two of them; he starts to tremble
    FR(109, B(0.3), 1.38, 0.42, 46, -20, { cy: 1.5, roll: -0.03 }), FR(126, B(0.28), 1.32, 0.42, 46, -16, { cy: 1.5, ease: "push" }),                   // from the other side: the chick in front, BEAN over it
    FR(126, B(0.42), 0.93, 0.575, 34, 5, { cy: 1.12 }), FR(147, B(0.42), 0.85, 0.57, 34, 1, { cy: 1.12, ease: "push" }),                                 // THE CLENCH
    FR(147, K(-0.06), 0.95, 0.5, 34, -26, { hy: CF, cy: 1.0 }), FR(170, K(-0.06), 0.62, 0.5, 34, -9, { hy: CF - 0.02, cy: 0.94, ease: "in" }), FR(185, K(-0.06), 0.62, 0.5, 34, -7, { hy: CF - 0.02, cy: 0.94 }),   // the fast push to THE CHEEKS
    FR(185, B(0.265), 1.6, 0.49, 40, -2, { cy: 1.05 }), FR(230, B(0.265), 1.6, 0.49, 40, -2, { cy: 1.05 })],                                             // THE KETTLE: a locked frame
  3: [FR(230, B(0.2), 1.56, 0.6, 44, 3, { cy: 0.86 }), FR(269, B(0.2), 1.5, 0.6, 44, 0, { cy: 0.88 }),                                               // low lens, much sky: the cloud slides off the sun
    FR(269, B(0.55), 1.0, 0.585, 36, 11, { cy: 1.26 }), FR(307, B(0.55), 0.93, 0.585, 36, 10, { cy: 1.26, ease: "push" }),                               // tender: one slow soft push
    FR(307, K(0.145), 1.2, 0.66, 38, -14, { hy: CF, cy: 1.22 }), FR(342, K(0.145), 1.13, 0.65, 38, -11, { hy: CF, cy: 1.18, ease: "push" }),              // it sinks into its own fluff, his soft face behind
    FR(349, B(0.7), 0.16, 0.5, 38, 0, { hy: 1.33, cy: 1.33, ease: "dive" })],
  4: [FR(349, M(0), 1.5, 0.52, 54, -15, { cy: 1.5 }), FR(365, M(0), 1.55, 0.555, 54, -11, { cy: 1.5 }),                                                     // the first look: windows, meter, the button between them
    FR(365, M(0), 1.54, 0.52, 58, 12, { cy: 1.75, roll: -0.03 }), FR(386, at(M(0), 0, 0.22, 0), 1.5, 0.52, 58, 9, { cy: 1.75 }),
    FR(386, at(M(0.01), 0, 0.16, 0), 1.56, 0.6, 50, -20, { cy: 1.1, roll: 0.03 }), FR(410, at(M(0.01), 0, 0.38, 0), 1.54, 0.6, 50, -17, { cy: 1.1 }),
    FR(410, at(M(0), 0, 0.5, 0), 1.5, 0.72, 58, -25, { cy: 0.8 }), FR(421, at(M(0), 0, 0.6, 0), 1.46, 0.72, 58, -22, { cy: 0.8, ease: "push" }),        // the meter over their heads
    FR(421, at(M(0), 0, 0.5, 0), 1.95, 0.585, 66, 0, { cy: 0.95 }), FR(436, at(M(0), 0, 0.82, 0), 2.1, 0.5, 66, -12, { cy: 1.0 }), FR(457, M(0), 1.9, 0.52, 66, -2, { cy: 1.3 }),   // THE OVERLOAD
    FR(457, M(0), 1.58, 0.5, 46, -9, { cy: 1.62 }), FR(500, M(0), 1.54, 0.5, 46, -5, { cy: 1.7 }),                                                          // at each other, at the button
    FR(500, M(0.01, -0.15), 1.63, 0.41, 58, -8, { cy: 0.72 }), FR(527, M(0.03, -0.15), 1.61, 0.42, 58, -7, { cy: 0.72 }), FR(543, M(0.2, -0.15), 1.62, 0.44, 58, -12, { cy: 0.8, ease: "push" }),   // low: the button is big
    FR(543, M(0.08, -0.2), 1.78, 0.67, 60, -13, { cy: 1.12 }), FR(565, M(0.09, -0.2), 1.74, 0.67, 60, -9, { cy: 1.12 }),                                  // the tiny puff crosses the huge room
    FR(565, M(0.2, -0.2), 1.6, 0.49, 44, -20, { cy: 1.55 }), FR(584, M(0.2, -0.2), 1.57, 0.49, 44, -17, { cy: 1.55 }), FR(590, M(0.18, -0.2), 1.85, 0.48, 44, -16, { cy: 1.55, ease: "in" })],
  5: [FR(590, B(0.1), 1.8, 0.5, 38, 2, { cy: 1.2 }), FR(605, B(0.05), 1.46, 0.45, 38, 8, { cy: 1.2 })],
  // THE NAME: one grand picture. The lens rises over the three of them: the aurora in the sky, in the frozen lake, the snow island the words will stand on; settled by 640, a hair of push after
  6: [FR(605, RB(-0.02), 1.86, 0.66, 52, -5, { cy: 1.42 }), FR(642, RB(-0.01), 1.76, 0.605, 52, 0, { cy: 1.83, ease: "in" }), FR(684, RB(-0.01), 1.73, 0.6, 52, 0, { cy: 1.85 })],
  7: [FR(684, B(-0.01), 1.78, 0.56, 46, 5, { cy: 1.15 }), FR(721, B(-0.01), 1.74, 0.56, 46, 2, { cy: 1.15 }),
    FR(721, B(-0.01), 1.74, 0.49, 40, -5, { cy: 1.9, roll: -0.02 }), FR(752, B(-0.01), 1.72, 0.49, 40, -3, { cy: 1.86 }),
    FR(752, B(0.25), 1.46, 0.45, 38, -13, { cy: 1.12 }), FR(778, B(0.245), 1.42, 0.43, 38, -10, { cy: 1.1, ease: "push" }),
    HK0(BEAT.loopCut), HK1(TOTAL + 33)],
};
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** TRAVEL, LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const Q = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return Q(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Z = ks[i + 1]; if (f >= Z.f) return Q(Z);
  const n = Z.f - A.f, u = (f - A.f) / n, g = Z.ease === "in" ? smooth(u) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : Z.ease === "dive" ? u * u : land(u, n), look = mix3(A.look, Z.look, Z.ease === "dive" ? Math.pow(u, 2.2) : g), dA = sub(A.pos, A.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Z.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Z.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** CAMERA BUMPS: straight from the landing table + the overload; the kettle shiver follows the pressure */
const KICKS = [...LANDS.map((L) => ({ f: L.f, a: 0.008 * L.kick })), { f: 176, a: 0.006 }, { f: BEAT.nearly, a: 0.008 }, { f: BEAT.overload, a: 0.022 }, { f: BEAT.puff, a: 0.004 }];
export const camAt = (id: number, f: number): Cam => {
  const c: Cam = camKey(CAMS[id], f), dist = len(sub(c.look, c.pos)); let s = 0;
  for (const k of KICKS) { const d = f - k.f; if (d >= 0 && d < 10 && shotAt(k.f).id === id) s -= k.a * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }
  // the kettle: a tiny shiver that grows with the held breath (98-147), silence in a locked frame (185-213), then the lid rattles (214-229)
  if (id === 2) s += (f < 147 ? 0.0019 * k1(f, [[98, 0.12], [126, 0.75], [146, 1]]) * (f >= 98 ? 1 : 0) : f >= BEAT.nearly ? 0.0026 * k1(f, [[BEAT.nearly, 0.3], [229, 1]]) : 0) * Math.sin(f * 2.2);
  return s ? { ...c, look: [c.look[0], c.look[1] - s * dist, c.look[2]], pos: [c.pos[0], c.pos[1] - s * dist * 0.35, c.pos[2]] } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing; the snow letters stay readable */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  const id = shotAt(f).id, t = f / FPS, chick = id === 1 || f >= BEAT.loopCut || (f >= 147 && f < 185) || (f >= 307 && f < 342), o = poseAt(chick ? "chick" : "bean", t);
  return { grade: 1, cInf: id === 6 ? 0 : id === 4 ? 0.003 : chick ? 0.007 : f >= 126 && f < 147 ? 0.012 : 0.006, focus: at(o.p, 0, chick ? CHICK_FACE : HEAD_Y, 0) };
};
