// OWNER: lead. "Escalator" (THE BROKEN ESCALATOR PHENOMENON: you know it stands still, you step on, you stumble anyway. THE TWIST: your head knows, your legs run their own learned
// programme: they speed up and lean you forward. Reynolds & Bronstein 2003, Exp Brain Res; Fukui et al. 2009). Bean Stories short, timed to ~/escalator-short/voice/words.json (words.ts).
// TOTAL 805 frames (26.83 s); the mix is exactly MIX_SAMPLES = 1288000 samples at 48 kHz.
//
// THE PICTURE IDEA: BEAN's upper half and lower half disagree. The face is calm and smug, the trousers + shoes march off on their own: the lower half gets AHEAD (Pose.top < 0), the upper half
// whips over (top > 0). THE PLANTED PAYOFF: the hedgehog with the square little suitcase climbs the dead escalator one hop at a time from frame 0; on the top step it finally wakes up.
//
// ONE TABLE for picture AND sound (props, cast, fx, camera bumps, audio/build.py via `node out/escalator/cues.mjs`): FALLS (every footstep), LURCHES, TOPS (who leans how far), beltAt / rideAt
// (belt speeds), SLED_MOVE (always 0), HOPS (the hedgehog), PUFFS, BUMP, dimAt / LOOK_RAMPS (light).
//
// PLACES (metres, world): METRO (0,0,0): the escalator starts at the origin and climbs along U_DIR = screen-right + away; M(s, q, y) = s m along it, q m across (+ = right / toward the lens).
//   RIDE (400,0,0): three moving escalators in a row, seen from the side (+x = up). TEST (200,0,0): the yellow + mint test hall.
// SAFETY + the gates G1-G7: see /home/user/lookmatch/ESCALATOR_BRIEF.md (binding).
export { W, WF, WE, WEF, WORDS } from "./words";
import { WF } from "./words";

export const FPS = 30;
export const TOTAL = 805;
export const MIX_SAMPLES = 1288000;
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
export const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];

/** THE HOOK TEXT (lead overlay, common/HookText unchanged): SO WRONG? yellow, fully visible on frame 0, gone (56) before the cut at 58 */
export const HOOK_LINES = ["WHY DOES", "THIS FEEL", "*SO WRONG?*"];
export const HOOK_OUT = 57, HOOK_TOP = 0.125, HOOK_BOTTOM = 0.36, HOOK_SIZE = 132, HOOK_WORD_GAP = 0.2;
export const HOOK_PULSE = [WF.escalator, WF.broken];
/** captions hidden while the hook text is up */
export const CAP_OFF: [number, number] = [0, 58];
/** THE LOOP grid: 805 frames = 1288000 samples = 56 beats x 23000 samples EXACTLY (14 bars of 4/4, 125.2 BPM; beat = 14.375 frames) */
export const LOOP_N = 28;
export const BEAT_P = TOTAL / 56;
export const BPM = (60 * FPS) / BEAT_P;
export const BEAT_SAMPLES = MIX_SAMPLES / 56;

/** named beat frames (WF / WEF = the words) */
export const BEAT = {
  cough: 32, hookCut: 58, tap1: WF.know, tap2: WF.broken2, slowCut: 99, slowLand: 130, whoa: WF.whoa, stumbleEnd: 185, palIn: 212, palLurch: 222, turnCut: WF.now, cloud0: 256, cloud1: 282,
  faceCut: WF.you4, legsCut: WF.but, legsAlone: WF.legs, rideCut: 386, deadCut: WF.so, speedUp: WF.speed, leanCut: WF.lean, leanMax: 498, nothing: WF.nothing, stop: 535, onePuff: 537,
  testCut: 561, signCut: 604, sign: [WF.it2, WF.will, WF.not, WF.move2], nod: 628, sledCut: 645, sledStep: 650, palFast: WF.lurched, bump: 668, endCut: WF.has, bubble: WF.happened, tell: WF.tell,
  topCut: 762, topLand: 768, wake: 773, rideDown: 778, loopCut: 791, footLand: 803, end: TOTAL,
} as const;

export type Look = "hall" | "blue" | "ride" | "test";
export type Place = "metro" | "ride" | "test";
export type ShotDef = { id: number; a: number; b: number; look: Look; place: Place; light: "day" | "golden" };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 99, look: "hall", place: "metro", light: "golden" },       // THE HOOK: BEAN walks up to the dead escalator, taps it, "I know"
  { id: 2, a: 99, b: 386, look: "hall", place: "metro", light: "golden" },     // THE STUMBLE -> PAL too -> THE TURN (a cloud) -> THE LEGS march alone
  { id: 3, a: 386, b: 446, look: "ride", place: "ride", light: "golden" },     // LEARNED: three moving escalators, one travelling shot
  { id: 4, a: 446, b: 561, look: "blue", place: "metro", light: "golden" },    // FOR NOTHING: the big slow lean, one puff, silence
  { id: 5, a: 561, b: 692, look: "test", place: "test", light: "golden" },     // THE TEST: the sled never moves, PAL lurches anyway
  { id: 6, a: 692, b: TOTAL, look: "hall", place: "metro", light: "golden" },  // HAPPENED TO YOU? -> the hedgehog's last laugh -> THE LOOP
];
export const XFADE: Record<number, number> = {};
/** light turns [from, to, f0, f1, place]: the cloud slides over the big round skylight (sets draws the cloud from cloudAt) */
export const LOOK_RAMPS: [Look, Look, number, number, Place][] = [["hall", "blue", BEAT.cloud0, BEAT.cloud1, "metro"]];
/** THE CLOUD on the round skylight: x in window radii (-2.6 = off left .. 0 = covers it .. ), and the lamps' glow 0..1 */
export const cloudAt = (f: number) => (f >= 446 && f < 561 ? 0.02 * Math.sin(f * 0.05) : f >= 692 ? -2.8 : f < 240 ? -2.8 : lerp(-2.4, 0, smooth((f - 240) / 42)));
export const lampAt = (f: number) => (f >= 446 && f < 561 ? 1 : f < 262 || f >= 692 ? 0.25 : f < 386 ? 0.25 + 0.75 * smooth((f - 264) / 14) : 0.25);
export const CUTS = [58, 99, 134, 185, 212, 250, 291, 386, 446, 484, 535, 561, 645, 692, 762, 780, 791];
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
export const jolt = (f: number, f0: number, a = 0.1, decay = 3.6) => (f < f0 ? 0 : -a * Math.min(1, (f - f0 + 1) / 2) * Math.exp(-(f - f0) / decay) * Math.cos((f - f0) * 0.85));
export const hash2 = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
export const loopF = (f: number) => (((f % TOTAL) + TOTAL) % TOTAL);
export const wrapF = (f: number) => { const g = loopF(f); return g > TOTAL / 2 ? g - TOTAL : g; };
export const cycSin = (f: number, mult = 1, ph = 0) => Math.sin(2 * Math.PI * ((loopF(f) * LOOP_N * mult) / TOTAL + ph));
/** true on the hook side of THE LOOP (shot 1, or the run-up after the loop cut); hook acting + cameras run on clockOf(f) = -14 .. 99 */
export const hookSide = (f: number) => f < SHOTS[0].b || f >= BEAT.loopCut;
export const clockOf = (f: number) => (f >= BEAT.loopCut ? wrapF(f) : f);
export const exitK = (f: number, f0: number, f1: number) => (f < f0 ? 1 : f >= f1 ? 0 : k1(f, [[f0, 1], [f0 + 1.5, 1.08], [f1, 0.5]]));
export const ovOp = (k: number) => clamp01((k - 0.5) / 0.45);
/** a label popping from f0, SETTLED exactly 1 from key - 1, held to hold, gone at hold + out */
export const labelFrom = (f: number, f0: number, key: number, hold: number, out = 5) => (f < f0 || f >= hold + out ? 0 : f < hold ? k1(f, [[f0, 0], [f0 + (key - 1 - f0) * 0.6, 1.1], [key - 1, 1]]) : exitK(f, hold, hold + out));
export const lidEnv = (f: number, p: number, c = 1, h = 1, o = 1) => f < p - c || f > p + h + o ? 0 : f < p ? smooth((f - (p - c)) / c) : f <= p + h ? 1 : 1 - smooth((f - p - h) / o);
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
export const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));

// ---------------- THE PLACES (contract points, WORLD metres) ----------------
export const HEAD_Y = 1.3;
export const METRO: V3 = [0, 0, 0], RIDE: V3 = [400, 0, 0], TEST: V3 = [200, 0, 0];
/** THE ESCALATOR: step depth, step height, number of steps, clear width, its bearing (deg to the right of straight ahead); the foot = the origin */
export const RUN = 0.44, RISE = 0.22, STEPS = 14, ESC_W = 3.7, ESC_DEG = 34;
const TH = (ESC_DEG * Math.PI) / 180;
export const U_DIR: V3 = [Math.sin(TH), 0, -Math.cos(TH)], N_DIR: V3 = [Math.cos(TH), 0, Math.sin(TH)];
/** the metro hall's own frame: s along the escalator (+ = up / away), q across (+ = right), y up -> world */
export const M = (s: number, q: number, y = 0): V3 => [U_DIR[0] * s + N_DIR[0] * q, y, U_DIR[2] * s + N_DIR[2] * q];
export const TOP_Y = STEPS * RISE, TOP_S = STEPS * RUN;
/** a point standing on level L (0 = the floor in front, 1 = the first step ..; fractions = riding between), ds = metres further along the tread */
export const LV = (L: number, q: number, ds = 0): V3 => M(L < 0.5 ? lerp(-0.36, 0, clamp01(L * 2)) + ds : (L - 0.5) * RUN + ds, q, Math.max(0, Math.min(STEPS, L)) * RISE);
/** the lanes (q): BEAN, PAL */
export const QB = 0, QP = -0.9, QH = 0.3;   // (QH: his line in the hook, still well in front of the machine)
export const PAL_END: V3 = M(-0.8, -0.6), BEAN_END: V3 = M(-0.4, 0.14);
/** TEST HALL: the sled (centre x, half width; top SLED_H), PAL's mat, the padded wall's face; the wall sign's board */
export const SLED_H = 0.14, SLED_X: [number, number] = [0.36, 2.3], SLED_Z: [number, number] = [-0.62, 0.55], PAD_X = 2.62;
export const PAL_TEST: V3 = at(TEST, 0.0, 0, 0), BEAN_TEST: V3 = at(TEST, -0.78, 0, -0.05), PAL_HIT: V3 = at(TEST, 2.1, SLED_H, 0);
export const SIGN_C: V3 = at(TEST, -0.26, 3.2, -3.3), SIGN_WH: [number, number] = [2.75, 1.45];
/** the sled's displacement (m): it NEVER moves. That is the point. */
export const SLED_MOVE = (_f: number) => 0;

// ================================================================ THE TABLE ================================================================
export type Who = "bean" | "pal" | "hog";
/** ONE FOOTFALL: the frame it LANDS, whose, which foot (-1 = screen-left, 1 = screen-right), where (world, under the hip pair's middle: the cast puts the two shoes side by side), n = swing
 *  frames, h = the arc (m), k = weight 0..1.6 (thud, dust, camera bump), tap = lands without weight */
export type Fall = { f: number; who: Who; sd: -1 | 1; p: V3; n: number; h: number; k: number; tap?: boolean };
type Track = { a: number; b: number; who: Who; L: V3; R: V3; falls: Fall[] };
const F = (who: Who) => (f: number, sd: -1 | 1, p: V3, n = 7, h = 0.08, k = 0.3, tap = false): Fall => ({ f, who, sd, p, n, h, k, tap });
const fb = F("bean"), fp = F("pal");
const FL = (s: number, q: number) => M(s, q, 0);
const march = (f: (f: number, sd: -1 | 1, p: V3, n?: number, h?: number, k?: number) => Fall, p: V3, f0: number, f1: number, dt: number, h: (f: number) => number) => { const o: Fall[] = []; for (let g = f0, i = 0; g <= f1; g += dt, i++) o.push(f(g, i % 2 ? -1 : 1, p, dt - 1, h(g), 0.35)); return o; };
export const TRACKS: Track[] = [
  // THE HOOK (clock -14 .. 58): four easy steps toward the machine; then (58 .. 99, at its foot) the shoe taps the first step on "know" + "broken!"
  { a: -14, b: 58, who: "bean", L: FL(-2.82, QH), R: FL(-2.66, QH), falls: [fb(-6, -1, FL(-2.55, QH), 8, 0.09), fb(4, 1, FL(-2.35, QH), 8, 0.09), fb(14, -1, FL(-2.15, QH), 8, 0.09), fb(23, 1, FL(-2.1, QH), 7, 0.07)] },
  { a: 58, b: 99, who: "bean", L: FL(-0.3, QB), R: FL(-0.26, QB), falls: [fb(BEAT.tap1, 1, M(0.02, QB, 0.15), 4, 0.035, 0.5, true), fb(70, 1, FL(-0.26, QB), 5, 0.02, 0.15), fb(BEAT.tap2, 1, M(0.02, QB, 0.15), 5, 0.035, 0.6, true), fb(90, 1, FL(-0.26, QB), 7, 0.02, 0.15)] },
  // THE STUMBLE: one huge slow step (130), then the lower half bolts: 135, 139, 143; staggers 160, 168
  { a: 99, b: 250, who: "bean", L: FL(-0.3, QB), R: FL(-0.26, QB), falls: [fb(BEAT.slowLand, 1, LV(1, QB), 26, 0.07, 1), fb(135, -1, LV(1, QB), 5, 0.06, 0.5), fb(139, 1, LV(2, QB), 4, 0.06, 0.8), fb(143, -1, LV(2, QB), 4, 0.05, 0.8), fb(160, 1, LV(2, QB, 0.06), 5, 0.07, 0.4), fb(169, -1, LV(2, QB), 5, 0.06, 0.4), fb(178, 1, LV(2, QB), 5, 0.05, 0.3), fb(200, 1, LV(2, QB), 5, 0.04, 0.2)] },
  { a: 185, b: 330, who: "pal", L: FL(-1.9, QP), R: FL(-1.65, QP), falls: [fp(195, -1, FL(-1.3, QP), 7), fp(202, 1, FL(-0.8, QP + 0.2), 7), fp(208, -1, FL(-0.08, QP + 0.24), 7), fp(216, 1, LV(1, QP + 0.14), 6, 0.09, 0.6), fp(220, -1, LV(1, QP + 0.1), 4, 0.05, 0.5), fp(222, 1, LV(2, QP), 4, 0.05, 0.9), fp(225, -1, LV(2, QP), 4, 0.05, 0.7), fp(236, 1, LV(2, QP, 0.05), 5, 0.06, 0.3)] },
  // THE LEGS: a twitch, then marching in place in rhythm (every 5 frames; ON "legs!" 361)
  { a: 250, b: 386, who: "bean", L: LV(2, QB), R: LV(2, QB), falls: march(fb, LV(2, QB), 346, 385, 5, (f) => (f < 350 ? 0.06 : f < 356 ? 0.1 : 0.15)) },
  // FOR NOTHING: the lower half speeds up on its own; three levels, then it stands and the upper half falls into nothing
  { a: 446, b: 561, who: "bean", L: FL(-0.62, QB), R: FL(-0.48, QB), falls: [fb(453, -1, FL(-0.22, QB), 6, 0.06, 0.4), fb(BEAT.speedUp, 1, LV(1, QB), 6, 0.09, 0.6), fb(465, -1, LV(1, QB), 5, 0.07, 0.5), fb(470, 1, LV(2, QB), 5, 0.07, 0.6), fb(474, -1, LV(2, QB), 4, 0.06, 0.5), fb(478, 1, LV(3, QB), 4, 0.06, 0.7), fb(482, -1, LV(3, QB), 4, 0.05, 0.7)] },
  { a: 561, b: 692, who: "bean", L: BEAN_TEST, R: BEAN_TEST, falls: [] },
  // THE TEST: PAL steps on; the legs bolt; the soft bump (668); two small steps back
  { a: 561, b: 692, who: "pal", L: PAL_TEST, R: PAL_TEST, falls: [fp(BEAT.sledStep, 1, at(TEST, 0.62, SLED_H, 0), 6, 0.1, 0.8), fp(654, -1, at(TEST, 0.8, SLED_H, 0), 5, 0.07, 0.5), fp(657, 1, at(TEST, 1.2, SLED_H, 0), 4, 0.06, 0.45), fp(660, -1, at(TEST, 1.5, SLED_H, 0), 4, 0.05, 0.4), fp(663, 1, at(TEST, 2.07, SLED_H, 0), 4, 0.05, 0.35), fp(666, -1, at(TEST, 2.02, SLED_H, 0), 4, 0.05, 0.35), fp(674, -1, at(TEST, 1.72, SLED_H, 0), 5, 0.07, 0.5), fp(680, 1, at(TEST, 1.8, SLED_H, 0), 5, 0.06, 0.4)] },
  { a: 692, b: BEAT.loopCut, who: "bean", L: BEAN_END, R: BEAN_END, falls: [] },
  { a: 692, b: BEAT.loopCut, who: "pal", L: PAL_END, R: PAL_END, falls: [] },
];
/** THE LURCHES (the band stumbles, the camera bumps): frame, who, size, where */
export const LURCHES: { f: number; who: Who; k: number }[] = [{ f: BEAT.whoa, who: "bean", k: 1.2 }, { f: BEAT.palLurch, who: "pal", k: 0.9 }, { f: BEAT.leanMax, who: "bean", k: 1.5 }, { f: BEAT.bump, who: "pal", k: 1.6 }];
/** THE TWO HALVES: [frame, top, lean] per character: top = metres the HEAD is ahead (+, screen-right) of the hips; < 0 = the legs have run ahead. lean = the whole body about the feet (rad) */
export const TOPS: Record<"bean" | "pal", number[][]> = {
  bean: [[-14, 0.0, 0], [-1, 0.06, 0.035], [6, 0.0, 0], [11, 0.04, 0.025], [18, 0, 0], [40, 0.0, 0], [54, -0.03, -0.01], [62, -0.07, -0.02], [70, -0.02, 0], [76, -0.08, -0.03], [90, 0, 0], [101, -0.05, -0.02], [116, -0.1, -0.03], [130, -0.06, 0], [138, -0.13, -0.02], [140, -0.09, 0.02], [144, 0.36, 0.11], [147, 0.39, 0.12], [157, -0.2, -0.05], [166, 0.24, 0.06], [174, -0.13, -0.04], [181, 0.07, 0.02], [188, 0.02, 0], [193, 0.08, 0.02], [199, -0.02, 0], [250, 0, 0],
    [340, 0, 0], [352, -0.05, 0], [361, -0.09, 0], [386, -0.09, 0], [386.01, -0.03, 0], [404, 0.05, 0.02], [410, -0.06, 0], [424, 0.05, 0.02], [430, -0.06, 0], [446, 0.03, 0], [446.01, -0.02, 0], [453, -0.04, 0], [462, -0.16, -0.03], [474, -0.19, -0.05], [483, -0.2, -0.05], [486, -0.18, -0.04], [498, 0.33, 0.1], [521, 0.53, 0.21], [525, 0.53, 0.212], [531, -0.12, -0.03], [534, 0.04, 0.01], [538, 0, 0], [692, 0, 0], [708, 0.02, 0.01], [722, -0.03, 0], [740, 0.03, 0], [776, 0.0, 0], [780, -0.03, -0.01], [791, 0, 0]],
  pal: [[185, 0.04, 0.02], [209, 0.02, 0], [215, -0.06, 0], [220, -0.07, -0.01], [222, -0.05, 0.03], [226, 0.08, 0.02], [228, 0.09, 0.02], [236, 0.0, -0.01], [243, 0.04, 0.01], [249, -0.02, -0.01], [255, 0, 0], [330, 0, 0], [561, 0, 0], [640, 0, 0], [646, -0.04, 0], [652, -0.12, -0.03], [658, -0.26, -0.06], [662, 0.16, 0.04], [668, 0.31, 0.065], [670, 0.28, 0.055], [676, -0.2, -0.06], [682, 0.1, 0.02], [689, 0, 0], [692, 0, 0], [710, 0.02, 0], [724, -0.02, 0], [776, 0, 0], [780, 0.03, 0.01], [791, 0, 0]],
};
export const topAt = (who: Who, f: number): { top: number; lean: number } => { if (who === "hog") return { top: 0, lean: 0 }; const [top, lean] = keys(f, TOPS[who]); return { top, lean }; };

/** where one foot is at clock f: w = world (under the hips' middle), lift (m) over its path, air 0..1, ang = toe up (rad) */
export type Foot = { w: V3; lift: number; air: number; ang: number };
const track = (who: Who, g: number) => TRACKS.find((t) => t.who === who && g >= t.a && g < t.b);
const footIn = (T: Track, sd: -1 | 1, g: number): Foot => {
  let w: V3 = sd < 0 ? T.L : T.R;
  for (const q of T.falls) {
    if (q.sd !== sd) continue; if (g < q.f - q.n) break;
    if (g >= q.f) { w = q.p; continue; }
    const u = (g - q.f + q.n) / q.n, slow = q.n > 16, e = slow ? smooth(u * 0.55 + 0.45 * u * u) : smooth(u), up = q.p[1] - w[1], y = w[1] + up * smooth(slow ? u * 1.25 : u * 1.5);
    return { w: [w[0] + (q.p[0] - w[0]) * e, y, w[2] + (q.p[2] - w[2]) * e], lift: (q.p[1] !== w[1] || q.h < 0.1 ? Math.min(q.h, q.f < 58 ? 0.07 : 0.055) : q.h) * Math.sin(Math.PI * Math.pow(u, slow ? 0.8 : 0.9)), air: Math.sin(Math.PI * u), ang: 0.45 * Math.sin(Math.PI * Math.min(1, u * 1.15)) * (q.h > 0.055 ? 1 : 0.5) };
  }
  return { w, lift: 0, air: 0, ang: 0 };
};

// ---- the ride (386-446): three moving escalators, BEAN stands on them (levels c, REV = levels per frame), hops 405-411 + 425-431
export type Belt = { x: number; y: number; n: number; on: [number, number]; c0: number };
export const REV = 0.36;
export const BELTS: Belt[] = [{ x: 0, y: 0, n: 8, on: [386, 405], c0: 1.0 }, { x: 8 * RUN + 0.35, y: 8 * RISE, n: 7, on: [411, 425], c0: 1.5 }, { x: 15 * RUN + 0.7, y: 15 * RISE, n: 8, on: [431, 446], c0: 1.5 }];
/** level of BEAN on belt i at frame f; the belt's own step phase is its fraction (steps sit at k + frac) */
export const rideLevel = (i: number, f: number) => BELTS[i].c0 + (f - BELTS[i].on[0]) * REV;
const onBelt = (i: number, f: number): V3 => { const b = BELTS[i], c = rideLevel(i, f); return at(RIDE, b.x + (c - 0.5) * RUN - (i ? 0 : 0.14), b.y + c * RISE, 0); };
export const RIDE_HOPS: [number, number][] = [[405, 411], [425, 431]];
export const rideAt = (f: number): { p: V3; hop: number; air: number } => {
  for (let i = 0; i < 3; i++) if (f < BELTS[i].on[1] || i === 2) { const b = BELTS[i]; if (f >= b.on[0] || i === 0) return { p: onBelt(i, f), hop: 0, air: 0 }; const [a, z] = RIDE_HOPS[i - 1], u = (f - a) / (z - a); return { p: mix3(onBelt(i - 1, a), onBelt(i, z), u), hop: 0.3 * 4 * u * (1 - u), air: Math.sin(Math.PI * u) }; }
  return { p: RIDE, hop: 0, air: 0 };
};
/** the ride's foot beats (landings), the same table for the step ticks */
export const RIDE_BEATS = [WF.learned, 399, 411, 418, 431, 438, 445];
const rideFoot = (sd: -1 | 1, f: number): Foot => { const q = rideAt(f), i = RIDE_BEATS.findIndex((b) => b > f), b = RIDE_BEATS[i], hop = q.hop > 0; if (hop || i < 0 || (i % 2 ? -1 : 1) !== sd || f < b - 6) return { w: q.p, lift: 0, air: q.air, ang: hop ? 0.25 : 0 }; const u = (f - b + 6) / 6; return { w: q.p, lift: 0.07 * Math.sin(Math.PI * u), air: Math.sin(Math.PI * u), ang: 0.3 * Math.sin(Math.PI * u) }; };

export const footAt = (who: Who, sd: -1 | 1, f0: number): Foot => {
  if (who === "bean" && shotAt(f0).place === "ride") return rideFoot(sd, f0);
  const T = track(who, hookSide(f0) ? clockOf(f0) : f0); return T ? footIn(T, sd, hookSide(f0) ? clockOf(f0) : f0) : { w: [0, -50, 0], lift: 0, air: 0, ang: 0 };
};
/** all footfalls in film order (frames 0..805; the loop's run-up wrapped) */
export const FALLS: Fall[] = [...TRACKS.flatMap((t) => t.falls.map((q) => ({ ...q, f: q.f < 0 ? q.f + TOTAL : q.f }))), ...RIDE_BEATS.map((f, i): Fall => ({ f, who: "bean", sd: i % 2 ? -1 : 1, p: rideAt(f).p, n: 6, h: 0.12, k: RIDE_HOPS.some((h) => h[1] === f) ? 0.9 : 0.4 }))].sort((a, b) => a.f - b.f);

// ---- THE HEDGEHOG: HOPS = [landing frame, the level it lands on]; hidden shots count too (it never rests)
export const HOPS: [number, number][] = [[46, 1], [84, 2], [118, 3], [166, 4], [205, 5], [240, 6], [286, 7], [320, 8], [352, 9], [378, 10], [476, 11], [548, 12], [716, 13], [BEAT.topLand, 14]];
export const HOP_N = 9;
/** its lane (q per level): always a clear gap to BEAN's hips + head on screen, on the right at first, over to the left near the top (check with out/escalator/arch/gate.mjs) */
const HQ = [0.4, 0.42, 0.34, 0.34, 0.32, 0.08, -0.06, 0.02, -0.25, -0.38, -0.85, -1.2, -1.2, -1.1, -1.0];
export const hogQ = (L: number) => { const k = Math.max(0, Math.min(14, L)), i = Math.min(13, Math.floor(k)); return lerp(HQ[i], HQ[i + 1], k - i); };
/** (cheats across hard cuts, so it is never behind anybody: [f0, f1, q]) */
const LANE_AT: [number, number, number | ((L: number) => number)][] = [[58, 99, 0.52], [99, 134, 0.28], [134, 185, 0.6], [185, 212, 0.42], [212, 250, -0.98], [250, 291, -0.63], [291, 386, (L) => 0.05 - 0.17 * (L - 7)], [446, 484, 0.02], [484, 535, 0.84], [535, 561, -0.14], [692, 762, -0.95]];
/** (cheats across hard cuts too: how many steps nearer (-) / further (+) it is shown in a shot, so it stays big + clear of everybody: [f0, f1, levels]) */
const UP_AT: [number, number, number][] = [[212, 250, 2], [446, 484, -5], [484, 535, -6], [535, 561, -4], [692, 762, -4]];
const laneAt = (L: number, f: number) => { const q = LANE_AT.find((k) => f >= k[0] && f < k[1])?.[2]; return q === undefined ? hogQ(L) : typeof q === "number" ? q : q(L); };
/** the cut from the top step to the ride past BEAN + PAL */
export const PASS = 780;
/** THE BELT of the metro escalator: awake only 773 -> 804. V = levels per frame going down; off = the step phase (0..1: steps sit at levels k + off) */
const V_DOWN = 0.2;
export const beltV = (f: number) => (f < BEAT.wake || f >= 804 ? 0 : f < 776 ? V_DOWN * smooth((f - BEAT.wake) / 3) : f < 797 ? V_DOWN : V_DOWN * smooth((804 - f) / 7));
const RIDE2 = 7, RIDE2_Q = -0.68;
const run = (a: number, b: number) => { let s = 0; for (let g = a; g < b; g += 0.25) s += beltV(g + 0.125) * Math.min(0.25, b - g); return s; };
/** the hedgehog's level while it rides down (three cuts: the top, past BEAN + PAL, the foot) */
export const hogRide = (f: number): number | null => (f < BEAT.wake ? null : f < PASS ? 14 - run(BEAT.wake, f) : f < BEAT.loopCut ? RIDE2 - run(PASS, f) : run(f, 804));
export const beltOff = (f: number) => { const L = hogRide(f); return L === null ? 0 : ((L % 1) + 1) % 1; };
export type HogState = { p: V3; hop: number; sq: number; level: number; q: number; air: number };
export const hogAt = (f0: number): HogState => {
  const f = f0, L = hogRide(f); if (L !== null) { const q = f < PASS ? hogQ(14) : f < BEAT.loopCut ? RIDE2_Q : lerp(0.26, hogQ(0), smooth((f - BEAT.loopCut) / 12)); return { p: LV(L, q), hop: 0, sq: jolt(f, BEAT.wake, 0.1), level: L, q, air: 0 }; }
  const up = UP_AT.find((k) => f >= k[0] && f < k[1])?.[2] ?? 0; let l0 = up; for (const [land, lv] of HOPS) { const l = lv + up;
    if (f < land - HOP_N - 4) break; const g = f - land;
    if (g >= 0) { l0 = l; if (g < 14) return { p: LV(l, laneAt(l, f)), hop: 0, sq: 0.2 * k1(g, [[0, -0.5], [1, -1], [2.4, -0.6], [4, 0.15], [6, 0.25], [9, -0.05], [13, 0]]), level: l, q: laneAt(l, f), air: 0 }; continue; }
    if (g < -HOP_N) return { p: LV(l0, laneAt(l0, f)), hop: 0, sq: -0.17 * smooth((g + HOP_N + 4) / 3.5), level: l0, q: laneAt(l0, f), air: 0 };
    const u = 1 + g / HOP_N, A = LV(l0, laneAt(l0, f)), B = LV(l, laneAt(l, f)); return { p: [lerp(A[0], B[0], smooth(u)), lerp(A[1], B[1], u), lerp(A[2], B[2], smooth(u))], hop: 0.2 * 4 * u * (1 - u), sq: 0.14 * Math.cos(u * Math.PI) ** 2 * smooth(u * 3), level: lerp(l0, l, u), q: lerp(laneAt(l0, f), laneAt(l, f), u), air: Math.sin(Math.PI * u) };
  }
  return { p: LV(l0, laneAt(l0, f)), hop: 0, sq: 0, level: l0, q: laneAt(l0, f), air: 0 };
};
/** THE SUITCASE hops along beside it, 2 frames late (props) */
export const caseAt = (f: number): HogState => (hogRide(f) !== null ? hogAt(f) : f >= 0 && f < 2 ? hogAt(0) : hogAt(CUTS.includes(f) || CUTS.includes(f - 1) ? f : f - 2));
/** where the case stands: beside the hedgehog on its right, a touch deeper on the same step (never over its face) */
export const casePos = (f: number): V3 => { const p = caseAt(f).p, d = M(0.12, 0.31); return [p[0] + d[0], p[1], p[2] + d[2]]; };

// ---- PUFFS (every dust burst that is not a footstep): frame, place, width of the source, puff size, puffs per side, seed
export type PuffEv = { f: number; p: V3; w: number; u: number; n: number; kind: "dust" | "one" | "ring" };
export const PUFFS: PuffEv[] = [
  { f: BEAT.cough - 1, p: M(-0.1, 0.08, 0.02), w: 0, u: 0.54, n: 1, kind: "one" },
  { f: BEAT.whoa, p: LV(2, QB), w: 0.5, u: 0.58, n: 6, kind: "dust" }, { f: BEAT.palLurch, p: LV(2, QP), w: 0.5, u: 0.6, n: 5, kind: "dust" }, { f: BEAT.leanMax, p: LV(3, QB), w: 0.5, u: 0.5, n: 4, kind: "dust" }, { f: 530, p: LV(3, QB), w: 0.4, u: 0.4, n: 3, kind: "dust" },
  { f: BEAT.onePuff, p: LV(5, QB + 0.3), w: 0, u: 0.46, n: 1, kind: "one" },
  { f: BEAT.bump, p: at(TEST, PAD_X - 0.12, 0.5, 0.1), w: 0.1, u: 0.7, n: 5, kind: "dust" },
];
/** THE PAD's dent (0..1) as PAL bumps into it (props / sets draw the round pad squashing) */
export const padAt = (f: number) => (f < 666 || f >= 692 ? 0 : k1(f, [[666, 0], [BEAT.bump, 1], [670, 0.95], [677, 0.6], [691, 0]]));
/** THE WALL SIGN: word i's stamp: k = scale (0 = not there), sq = squash on landing */
export const signAt = (i: number, f: number) => { const L = BEAT.sign[i]; return f < Math.max(BEAT.signCut + 1, L - 3) || shotAt(f).place !== "test" ? { k: 0, sq: 0 } : f < L ? { k: 1.35 - 0.35 * smooth((f - L + 3) / 3), sq: 0 } : { k: 1, sq: jolt(f, L, 0.16, 3) }; };

// ---------------- THE ACTING (one pose record per character: the cast draws exactly this + follow-through) ----------------
export type Costume = "metro" | "labcoat" | "pal" | "hog";
export type MouthK = "smile" | "grin" | "o" | "flat" | "wobble" | "half" | "purse" | "frown";
/** on; p = the ground point under the hips (world; from the feet); hop (m up); sq (< 0 squash, > 0 stretch, about the feet); TOP + LEAN (the two halves, topAt); feet; turn (-1..1 head + face, + =
 *  screen-right); tilt (rad, head); lidL / lidR (0 open .. 1 shut); look [x, y] (y + = down); wide 0..1; brow (up +, px) + bL / bR per side; worry (inner ends up, px); mouth + mk; blush; happy
 *  0..1 ("^ ^"); pitch (-1 up .. +1 down); neck (m); shrug (m); arm = [out, up] (m) on the rest pose, aR = screen-left, aL = screen-right; cheek 0..1. THE HEDGEHOG uses p, hop, sq, turn, tilt,
 *  lids, look, wide, brow, happy, pitch, mouth */
export type Pose = { on: boolean; p: V3; hop: number; sq: number; top: number; lean: number; footL: Foot; footR: Foot; turn: number; tilt: number; lidL: number; lidR: number; look: [number, number]; wide: number; brow: number; bL: number; bR: number; worry: number; mouth: MouthK; mk: number; blush: number; happy: number; pitch: number; neck: number; shrug: number; aR: [number, number]; aL: [number, number]; cheek: number; costume: Costume };
const NOF: Foot = { w: [0, -50, 0], lift: 0, air: 0, ang: 0 };
const P0 = (p: V3, costume: Costume): Pose => ({ on: true, p: [...p], hop: 0, sq: 0, top: 0, lean: 0, footL: NOF, footR: NOF, turn: 0, tilt: 0, lidL: 0, lidR: 0, look: [0, 0.03], wide: 0, brow: 0, bL: 0, bR: 0, worry: 0, mouth: "smile", mk: 0.6, blush: 0.6, happy: 0, pitch: 0, neck: 0, shrug: 0, aR: [0, 0], aL: [0, 0], cheek: 0, costume });
const OFF: Pose = { ...P0([0, -50, 0], "metro"), on: false };
/** a MOVE track: from v0, each [f0, frames, to, anticipation, overshoot] winds up the other way, whips over, overshoots, settles */
export const mv = (f: number, v0: number, MM: number[][]): number => {
  let v = v0;
  for (const [f0, d, to, an = 0.12, ov = 0.1] of MM) { if (f < f0) break; const u = (f - f0) / d, D = to - v; v += D * (u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.4) * Math.cos((f - f0 - d) * 0.9)); }
  return v;
};
/** the smug face: half a smile, relaxed lids, one brow up */
const smug = (o: Pose, k = 1) => { o.mouth = "half"; o.mk = 0.9 * k; o.lidL = Math.max(o.lidL, 0.34 * k); o.lidR = Math.max(o.lidR, 0.3 * k); o.bR += 9 * k; };
const arms = (f: number, K: number[][]) => { const v = keys(f, K); return { aR: [v[0], v[1]] as [number, number], aL: [v[2], v[3]] as [number, number] }; };
/** the hips: over the middle of the two feet, eased over +-2 frames of the same shot (the weight glides, the shoes stand); a tapping shoe carries no weight; before the huge slow step the hips lean over it */
const hipsAt = (who: "bean" | "pal", f0: number, a0: Foot, b0: Foot): V3 => {
  const f = hookSide(f0) ? clockOf(f0) : f0, T = track(who, f); let n = 0; const s: V3 = [0, 0, 0];
  for (let i = -2; i <= 2; i++) { const g = f + i, k = 3 - Math.abs(i); if (i && (!T || g < T.a || g >= T.b || shotAt(f0).place === "ride")) continue; const a = i && T ? footIn(T, -1, g) : a0, b = i && T ? footIn(T, 1, g) : b0; let p = mix3(a.w, b.w, 0.5); if (who === "bean" && g >= 58 && g < 92) p = mix3(p, a.w, 0.3); if (who === "bean" && g >= 99 && g < 130) { const u = U_DIR, q = 0.1 * win(g, 100, 129, 14, 12); p = [p[0] + u[0] * q, p[1], p[2] + u[2] * q]; } n += k; for (let j = 0; j < 3; j++) s[j] += k * p[j]; }
  return [s[0] / n, s[1] / n, s[2] / n];
};
/** feet + hips + the two halves from the table */
const stand = (o: Pose, who: "bean" | "pal", f0: number) => {
  const f = hookSide(f0) ? clockOf(f0) : f0; o.footL = footAt(who, -1, f0); o.footR = footAt(who, 1, f0); const a = o.footL, b = o.footR; o.p = hipsAt(who, f0, a, b);
  const T = topAt(who, f); o.top = T.top; o.lean = T.lean; o.hop += 0.022 * Math.max(a.air, b.air) * (a.lift + b.lift > 0.03 ? 1 : 0);
  for (const q of FALLS) if (q.who === who && Math.abs(f0 - q.f) < 16 && !q.tap) o.sq += jolt(f0, q.f, 0.05 * q.k + 0.015, 2.6);
};
const metroBean = (f0: number): Pose => {
  const f = hookSide(f0) ? clockOf(f0) : f0, o = P0(M(0, 0), "metro"); stand(o, "bean", f0);
  if (f < 99) {
    // walks up cheerfully, looks it over, taps it twice, smug to us: "I know"
    const T = (g: number) => mv(g, 0.42, [[12, 7, 0.12], [30, 6, 0.5], [44, 7, 0.0], [58, 5, 0.42], [66, 6, 0.0], [73, 5, 0.38], [81, 6, 0.0]]); o.turn = T(f); o.look = [clampU(1.9 * T(f + 2)), f > 57 && f < 66 ? 0.6 : f > 72 && f < 81 ? 0.5 : 0.03]; o.pitch = 0.3 * win(f, 57, 66) + 0.25 * win(f, 72, 81);
    o.mouth = f < 32 ? "grin" : f < 42 ? "o" : "smile"; o.mk = f < 32 ? 0.8 : f < 42 ? 0.2 : 0.7; o.wide = 0.7 * win(f, 32, 45, 2, 4); o.brow = 12 * win(f, 32, 46, 2, 4); if (f >= 44) smug(o, smooth((f - 44) / 5));
    o.sq += jolt(f, BEAT.cough, 0.07); o.tilt = k1(f, [[-14, 0.03], [4, -0.05], [14, 0.05], [24, -0.02], [40, 0], [52, 0.09], [62, 0.04], [70, 0.1], [77, 0.05], [84, 0.13], [99, 0.11]]);
    Object.assign(o, arms(f, [[-14, 0.02, 0.04, 0, 0], [-6, 0, 0, 0.02, 0.05], [4, 0.02, 0.05, 0, 0], [14, 0, 0, 0.02, 0.05], [24, 0, 0, 0, 0], [33, 0.04, 0.07, 0.04, 0.07], [44, 0, 0, 0, 0], [84, 0, -0.01, 0, -0.01], [90, 0.03, 0.05, 0.03, 0.05]])); o.shrug = 0.03 * win(f, 80, 98, 4, 5);
  } else if (f < 185) {
    o.turn = mv(f, 0.1, [[103, 8, 0.5], [122, 8, 0.36], [150, 6, -0.2], [160, 6, 0.4], [170, 6, 0]]); o.look = [k1(f, [[99, 0], [106, 0.7], [138, 0.6], [142, 0], [181, 0]]), k1(f, [[99, 0.03], [108, 0.5], [130, 0.6], [140, 0.03]])];
    if (f < 134) { smug(o, 1); o.pitch = 0.3 * smooth((f - 104) / 8); o.sq += -0.07 * win(f, 100, 112, 5, 6) + 0.05 * win(f, 110, 130, 6, 5); } else { o.mouth = f < 157 ? "o" : "wobble"; o.mk = f < 140 ? 0.2 : 0.8; o.wide = k1(f, [[134, 0.2], [140, 1], [172, 0.9], [184, 0.4]]); o.brow = k1(f, [[134, 6], [140, 18], [170, 12], [184, 4]]); o.worry = 12 * win(f, 142, 188, 4, 6); }
    Object.assign(o, arms(f, [[99, 0, 0, 0, 0], [115, 0.02, 0.04, 0.0, 0.0], [130, 0.02, 0.02, 0.02, 0.02], [138, 0.02, 0.0, 0.05, 0.06], [143, 0.03, 0.02, 0.05, 0.1], [152, 0.05, 0.08, 0.04, 0.04], [161, 0.03, 0.02, 0.05, 0.06], [170, 0.04, 0.05, 0.05, 0.1], [182, 0, 0, 0, 0]])); o.sq += 0.07 * win(f, 140, 150, 2, 6);
  } else if (f < 250) {
    // he tugs himself upright, checks whether anyone saw it, acts casual; watches PAL do the same; cheeks full of a held laugh
    o.turn = mv(f, 0.1, [[192, 5, -0.6, 0.1, 0.06], [201, 6, 0.55, 0.1, 0.06], [212, 6, -0.5], [241, 6, 0]]); o.look = [f < 192 ? 0 : clampU(1.8 * mv(f + 2, 0.1, [[192, 5, -0.6], [201, 6, 0.55], [212, 6, -0.5], [241, 6, 0]])), 0.03]; o.sq += -0.08 * win(f, 185, 191, 3, 3) + 0.05 * win(f, 189, 197, 3, 4);
    o.shrug = 0.03 * win(f, 187, 197, 3, 3); o.mouth = f < 212 ? "purse" : f < 222 ? "smile" : f < 228 ? "o" : "half"; o.mk = f < 212 ? 0.6 : 0.8; o.blush = 1; o.wide = 0.6 * win(f, 190, 212, 3, 3) + 0.9 * win(f, 222, 232, 1, 4); o.brow = 6 + 8 * win(f, 222, 234, 1, 4); if (f > 232) smug(o, smooth((f - 232) / 5)); o.tilt = k1(f, [[185, 0.04], [196, -0.06], [206, 0.05], [230, -0.03], [238, -0.1], [249, 0.04]]);
    Object.assign(o, arms(f, [[185, 0, 0, 0, 0], [190, 0.0, -0.04, 0.0, -0.04], [197, 0.0, 0.01, 0, 0.01], [222, 0.03, 0.07, 0.03, 0.07], [234, 0, 0, 0, 0]]));
  } else if (f < 330) {
    // the hall turns blue: both look up at the skylight; then the calm knowing face
    o.turn = mv(f, 0, [[258, 7, 0.3], [276, 7, -0.15], [288, 5, 0]]); o.pitch = k1(f, [[258, 0], [266, -0.7], [276, -0.6], [284, 0]]); o.look = [k1(f, [[256, 0], [264, 0.4], [276, 0], [290, 0]]), k1(f, [[258, 0.03], [264, -0.8], [276, -0.8], [282, 0.03]])]; o.wide = 0.5 * win(f, 260, 282, 4, 5); o.brow = 8 * win(f, 260, 284, 4, 5); o.mouth = f < 284 ? "flat" : "half"; o.mk = 0.5; if (f >= 284) smug(o, smooth((f - 284) / 6));
    o.tilt = k1(f, [[250, 0.03], [266, -0.05], [284, 0.02], [297, 0.09], [312, 0.05], [329, -0.02]]); o.pitch += 0.3 * win(f, 295, 303, 3, 4) + 0.3 * win(f, 308, 316, 3, 4); o.brow += 12 * win(f, 294, 305, 3, 5) + 12 * win(f, 307, 319, 3, 5); o.sq += -0.02 * win(f, 295, 303, 3, 4) - 0.02 * win(f, 308, 316, 3, 4); o.neck = 0.02 * win(f, 304, 328, 5, 8);
  } else if (f < 386) {
    // "but nobody told your LEGS": the smug face, a tremble from below, the look down, puzzled
    o.look = [k1(f, [[346, 0], [350, 0.1], [386, 0.1]]), k1(f, [[344, 0.03], [350, 0.9], [366, 0.9], [369, 0.03], [374, 0.03], [377, 0.95]])]; o.pitch = k1(f, [[344, 0], [351, 0.7], [366, 0.8], [370, 0], [374, 0], [378, 0.8]]); if (f < 346) smug(o, 1); else { o.mouth = f < 358 ? "flat" : "wobble"; o.mk = 0.5; } o.wide = k1(f, [[344, 0], [350, 0.5], [362, 0.9], [386, 0.9]]); o.brow = k1(f, [[344, 0], [350, 10], [362, 14], [386, 12]]); o.worry = 10 * smooth((f - 356) / 6);
    o.turn = k1(f, [[344, 0], [354, 0.12], [368, -0.1], [378, 0.15]]); o.tilt = k1(f, [[330, 0.04], [352, 0.1], [366, -0.08], [380, 0.09]]); o.sq += 0.012 * Math.sin(((f - 355) / 6) * Math.PI) * smooth((f - 344) / 8); Object.assign(o, arms(f, [[344, 0, 0, 0, 0], [356, 0.03, 0.05, 0.03, 0.05], [386, 0.03, 0.05, 0.03, 0.05]]));
  } else if (f < 561) {
    o.turn = mv(f, 0.35, [[484, 6, 0.2], [527, 5, 0], [548, 8, 0.0]]); o.look = [k1(f, [[446, 0.2], [458, 0], [484, 0.3], [527, 0], [545, 0], [549, 0.6], [554, 0.6], [557, 0]]), k1(f, [[455, 0.03], [460, 0.8], [482, 0.8], [488, 0.1], [561, 0.03]])]; o.pitch = k1(f, [[455, 0], [462, 0.45], [482, 0.4], [490, -0.1], [524, -0.2], [530, 0]]);
    if (f < 456) smug(o, 1); else if (f < 484) { o.mouth = "wobble"; o.mk = 0.6; } else if (f < 529) { o.mouth = "o"; o.mk = k1(f, [[484, 0.2], [498, 0.9]]); } else { o.mouth = "flat"; o.mk = 0.5; } o.wide = k1(f, [[455, 0], [462, 0.6], [484, 0.8], [496, 1], [528, 1], [536, 0.25]]); o.brow = k1(f, [[455, 0], [462, 10], [496, 19], [526, 17], [533, 0]]); o.worry = 13 * win(f, 460, 532, 6, 4); if (f >= 534) { o.lidL = o.lidR = Math.max(0.08, lidEnv(f, 543), lidEnv(f, 556)); o.blush = 0.9; }
    o.tilt = k1(f, [[446, 0.02], [470, -0.06], [484, -0.08], [500, 0.06], [524, 0.1], [532, 0]]); o.sq += 0.05 * win(f, 490, 527, 8, 3) + jolt(f, 531, 0.12); Object.assign(o, arms(f, [[446, 0, 0, 0, 0], [466, 0.0, 0.0, 0.04, 0.06], [484, 0.0, 0.0, 0.05, 0.07], [498, 0.0, -0.13, 0.04, 0.04], [524, 0.0, -0.14, 0.04, 0.04], [531, 0.02, -0.02, 0.02, -0.02], [540, 0, -0.03, 0, -0.03]]));
  } else {
    const s = 1; o.turn = mv(f, -0.35, [[699, 6, 0], [716, 6, -0.3], [727, 5, 0], [752, 6, 0.4]]) * s; if (f >= PASS) o.turn = -0.72; o.look = [clampU(1.8 * o.turn), 0.03]; if (f >= PASS) watch(o, f); o.mouth = f < 762 ? "grin" : "o"; o.mk = f < 762 ? 0.95 : 0.4; o.blush = 0.9; o.happy = Math.max(win(f, 706, 715), win(f, 734, 742)); o.wide = f > 775 ? 0.8 : 0.1; o.brow = 5 + 8 * win(f, 776, 800, 3, 3);
    hop(o, f, 703, 0.04, 7); hop(o, f, 733, 0.05, 7, 3, 0.06); o.tilt = k1(f, [[692, -0.05], [708, 0.07], [722, -0.04], [738, 0.07], [756, 0], [791, -0.04]]);
  }
  return o;
};
const clampU = (v: number) => Math.max(-1, Math.min(1, v));
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a soft two-frame landing squash that rings out */
const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 12) return { y: 0, sq: 0, air: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)), air: 0 };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))), air: Math.sin(u * Math.PI) }; }
  return { y: 0, sq: sq * k1(f - f0 - n, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]), air: 0 };
};
const hop = (o: Pose, f: number, f0: number, h?: number, n?: number, an?: number, sq?: number) => { const q = hopA(f, f0, h, n, an, sq); o.hop += q.y; o.sq += q.sq; for (const a of [o.aR, o.aL]) { a[0] += 0.03 * q.air; a[1] += 0.05 * q.air; } };
const rideBean = (f: number): Pose => {
  const o = P0(RIDE, "metro"), q = rideAt(f); stand(o, "bean", f); o.p = q.p; o.hop = q.hop + 0.02 * Math.max(o.footL.air, o.footR.air) * (q.hop > 0 ? 0 : 1);
  o.turn = mv(f, 0.45, [[398, 6, 0.1], [408, 5, 0.45], [417, 5, 0.05], [426, 5, 0.45], [436, 5, 0.1]]); o.look = [clampU(1.8 * o.turn), 0.03]; o.mouth = "grin"; o.mk = 1; o.happy = Math.max(win(f, 399, 407), win(f, 418, 426), win(f, 437, 446)); o.brow = 7; o.tilt = 0.07 * Math.sin((f - 386) * 0.32); for (const [a, b] of RIDE_HOPS) o.sq += -0.1 * win(f, a - 4, a + 1, 3, 1) + 0.09 * win(f, a, b, 2, 3) + jolt(f, b, 0.13);
  Object.assign(o, arms(f, [[386, 0, 0.02, 0.03, 0.05], [396, 0.03, 0.05, 0, 0.02], [404, 0, 0, 0, 0], [408, 0.05, 0.11, 0.05, 0.11], [414, 0, 0, 0, 0], [420, 0, 0.02, 0.03, 0.05], [424, 0, 0, 0, 0], [428, 0.05, 0.11, 0.05, 0.11], [434, 0, 0, 0, 0], [441, 0.03, 0.05, 0, 0.02]])); return o;
};
/** 780-790: eyes first, then the head, follow the hedgehog down from the upper steps to their own height */
const watch = (o: Pose, f: number) => { o.look = [o.look[0], k1(f, [[781, -0.75], [789, 0.15]])]; o.pitch = k1(f, [[782, -0.5], [791, 0.12]]); };
const metroPal = (f: number): Pose => {
  if (f < 193 || (f >= 291 && f < 692)) return OFF; const o = P0(M(0, 0), "pal"); stand(o, "pal", f);
  if (f < 250) {
    o.turn = mv(f, 0.45, [[206, 6, 0.6], [213, 4, 0.3], [231, 6, 0.55], [243, 6, 0]]); o.look = [clampU(1.8 * o.turn), 0.03]; if (f < 218) { smug(o, 1); o.happy = 0; } else { o.mouth = f < 232 ? "o" : "wobble"; o.mk = f < 222 ? 0.2 : 0.8; o.wide = k1(f, [[217, 0.2], [222, 1], [240, 0.9], [250, 0.5]]); o.brow = k1(f, [[217, 4], [222, 17], [246, 8]]); o.worry = 12 * win(f, 223, 252, 3, 5); }
    o.tilt = k1(f, [[193, -0.04], [202, 0.05], [210, -0.04], [216, 0.02], [250, 0]]); Object.assign(o, arms(f, [[193, 0.02, 0.04, 0, 0], [202, 0, 0, 0.02, 0.04], [210, 0.02, 0.03, 0, 0], [218, 0, 0, 0.03, 0.05], [225, 0.05, 0.12, 0.05, 0.1], [234, 0.04, 0.08, 0.05, 0.11], [246, 0, 0, 0, 0]])); o.sq += 0.06 * win(f, 222, 230, 1, 5);
  } else if (f < 330) { o.turn = mv(f, 0, [[261, 7, 0.4], [279, 7, 0.45]]); o.pitch = k1(f, [[261, 0], [269, -0.7], [279, -0.5], [287, 0]]); o.look = [0.4, k1(f, [[261, 0.03], [267, -0.8], [282, 0.03]])]; o.mouth = "o"; o.mk = 0.15; o.wide = 0.7; o.brow = 9; o.tilt = k1(f, [[250, -0.03], [270, 0.06], [290, -0.04]]); }
  else {
    o.turn = mv(f, 0.35, [[701, 6, 0], [719, 6, 0.3], [729, 5, 0], [754, 6, 0.4]]); if (f >= PASS) o.turn = 0.72; o.look = [clampU(1.8 * o.turn), 0.03]; if (f >= PASS) watch(o, f - 1); o.mouth = f < 762 ? "grin" : "o"; o.mk = f < 762 ? 0.85 : 0.4; o.blush = 0.9; o.happy = Math.max(win(f, 708, 717), win(f, 736, 744)); o.wide = f > 775 ? 0.8 : 0.1; o.brow = 5; hop(o, f, 705, 0.04, 7); hop(o, f, 735, 0.05, 7, 3, 0.06); o.tilt = k1(f, [[692, 0.05], [710, -0.07], [724, 0.05], [740, -0.06], [756, 0], [791, 0.05]]);
  }
  return o;
};
const testBean = (f: number): Pose => {
  const o = P0(BEAN_TEST, "labcoat"); stand(o, "bean", f); o.turn = mv(f, 0.45, [[569, 6, -0.1], [581, 5, 0.55], [587, 5, 0.1], [597, 6, 0.4], [612, 5, 0.1], [624, 6, 0.5], [646, 6, 0.65]]); o.look = [clampU(1.8 * o.turn), (f >= 607 && f < 622) || (f >= 563 && f < 580) || (f >= 588 && f < 597) ? -0.6 : 0.03]; o.mouth = f < 645 ? "smile" : f < 668 ? "o" : "flat"; o.mk = 0.7; o.brow = 6 * win(f, 575, 600, 4, 4) + 9 * win(f, 606, 624, 2, 4) + 12 * win(f, 655, 692, 3, 4); o.wide = 0.8 * win(f, 656, 700, 3, 4);
  o.pitch = -0.4 * win(f, 606, 623, 4, 4) + -0.45 * win(f, 563, 581, 3, 3) - 0.45 * win(f, 587, 597, 3, 3); o.tilt = k1(f, [[561, 0.04], [580, -0.05], [600, 0.05], [612, -0.03], [630, 0.06], [645, 0]]); hop(o, f, 581, 0.05, 6); for (const L of BEAT.sign) o.sq += jolt(f, L, 0.035); Object.assign(o, arms(f, [[561, 0, 0, 0, 0], [581, 0.03, 0.06, 0, 0.02], [592, 0, 0, 0.03, 0.06], [606, 0, 0, 0, 0], [622, 0.02, 0.04, 0.02, 0.04], [640, 0, 0, 0, 0]])); return o;
};
const testPal = (f: number): Pose => {
  const o = P0(PAL_TEST, "pal"); stand(o, "pal", f); o.turn = mv(f, 0, [[581, 5, -0.55], [589, 5, 0.05], [598, 6, -0.2], [610, 5, 0], [623, 5, -0.4], [637, 5, 0.35], [646, 5, 0.5], [675, 5, 0.1], [684, 5, 0]]);
  o.pitch = -0.45 * win(f, 560, 580, 1, 3) - 0.45 * win(f, 589, 598, 3, 3) - 0.4 * win(f, 607, 622, 4, 3) + 0.75 * win(f, 625, 630, 2, 2) + 0.75 * win(f, 632, 637, 2, 2); o.look = [clampU(1.7 * o.turn), (f >= 607 && f < 621) || f < 579 || (f >= 590 && f < 598) ? -0.6 : 0.03]; o.sq += -0.05 * win(f, 625, 630, 2, 2) - 0.05 * win(f, 632, 637, 2, 2);
  if (f < 645) { o.mouth = "smile"; o.mk = 0.7; } else if (f < 657) smug(o, 1); else { o.mouth = f < 676 ? "o" : "wobble"; o.mk = 0.9; o.wide = k1(f, [[655, 0.1], [660, 1], [692, 0.9]]); o.brow = k1(f, [[655, 3], [661, 17], [690, 10]]); o.worry = 12 * smooth((f - 658) / 5); }
  o.tilt = k1(f, [[561, -0.04], [584, 0.05], [604, -0.03], [628, 0.04], [645, 0], [668, 0], [676, -0.09], [690, 0.03]]); hop(o, f, 640, 0.05, 5, 3); if (f > 667) o.sq += jolt(f, BEAT.bump, 0.2, 4); Object.assign(o, arms(f, [[561, 0, 0, 0, 0], [640, 0, 0, 0, 0], [652, 0, 0, 0.03, 0.05], [659, 0, 0, 0.05, 0.08], [665, 0.01, -0.08, 0.02, 0.04], [670, 0.01, -0.08, 0.01, 0.02], [676, 0.03, 0.04, 0.03, 0.04], [688, 0, 0, 0, 0]])); return o;
};
const hogPose = (f0: number): Pose => {
  if (shotAt(f0).place !== "metro") return { ...OFF, costume: "hog" }; const H = hogAt(f0), o = P0(H.p, "hog"), f = clockOf(f0); o.hop = H.hop; o.sq = H.sq + 0.012 * cycSin(f0, 1, 0.3);
  // it looks up at the next step, at us now and then; it never looks at the stumbling people for longer than one slow blink
  o.turn = mv(f, 0.35, [[20, 6, 0], [30, 5, 0.4], [54, 6, 0.0], [72, 6, 0.45], [96, 5, 0.35], [147, 5, -0.55], [156, 5, 0.4], [226, 5, -0.6], [233, 6, 0.4], [262, 6, 0.0], [276, 6, 0.4], [300, 6, 0.4], [340, 5, -0.4], [346, 5, 0.4], [488, 6, -0.5], [530, 6, 0], [541, 5, 0.4], [555, 5, 0], [692, 5, 0.4], [704, 5, 0], [712, 5, 0.4], [724, 6, 0], [762, 3, 0.4], [771, 4, 0], [775, 4, -0.35], [785, 4, 0]]);
  o.look = [clampU(1.7 * o.turn), o.turn > 0.25 ? -0.45 : 0.03]; o.pitch = o.turn > 0.25 ? -0.35 : 0; o.mk = 0.7; o.lidL = o.lidR = f0 >= BEAT.wake + 4 || (f0 >= 226 && f0 < 234) || (f0 >= 147 && f0 < 157) || (f0 >= 530 && f0 < 561) ? 0.38 : 0.08; o.happy = win(f0, 767, 773, 2, 1); if (f0 >= BEAT.wake && f0 < BEAT.loopCut) { o.mouth = "flat"; o.mk = 0.4; o.wide = win(f0, 772, 777, 1, 1.5); if (f0 < 777) { o.mouth = "o"; o.mk = 0.25; } } if (f0 >= 700) o.brow = 0; if (f0 >= 768 && f0 < 773) o.sq += 0.05;
  return o;
};
const BL: Record<Who, number[]> = { bean: [16, 50, 92, 120, 187, 216, 246, 288, 326, 338, 372, 394, 430, 451, 574, 602, 632, 660, 696, 725, 748, 770], pal: [205, 247, 274, 568, 596, 618, 643, 684, 698, 728, 751, 774], hog: [12, 40, 78, 110, 152, 190, 229, 258, 296, 334, 370, 456, 494, 538, 700, 734, 784] };
const memoP = new Map<string, Pose>();
export const poseAt = (who: Who, t: number): Pose => {
  const f = Math.round(t * FPS * 1000) / 1000, key = who + f, hit = memoP.get(key); if (hit) return hit; const pl = shotAt(f).place; let o: Pose;
  if (who === "hog") o = hogPose(f); else if (pl === "metro") o = who === "bean" ? (f >= 762 && f < PASS ? OFF : metroBean(f)) : hookSide(f) || (f >= 762 && f < PASS) ? OFF : metroPal(f); else if (pl === "ride") o = who === "bean" ? rideBean(f) : OFF; else o = who === "bean" ? testBean(f) : testPal(f);
  if (o.on) { if (o.happy < 0.1 && o.wide < 0.95) for (const p of BL[who]) { const b = lidEnv(f, p); o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); } if (who !== "hog") o.sq += 0.006 * cycSin(f, 1, who === "bean" ? 0 : 0.4); o.sq = Math.max(-0.24, Math.min(0.2, o.sq)); }
  memoP.set(key, o); if (memoP.size > 900) memoP.delete(memoP.keys().next().value as string); return o;
};
/** who CAN be in shot id (overlays keep off their faces) */
export const inShot = (id: number): Who[] => (id === 1 || id === 4 ? ["bean", "hog"] : id === 3 ? ["bean"] : id === 5 ? ["bean", "pal"] : ["bean", "pal", "hog"]);
export const seatAt = (who: Who, id: number): V3 => (id === 5 ? (who === "pal" ? PAL_TEST : BEAN_TEST) : id === 3 ? RIDE : who === "bean" ? BEAN_END : who === "pal" ? PAL_END : LV(0, hogQ(0)));

// ---------------- labels + ending ----------------
export const BUBBLE_SCR: [number, number, number] = [0.5, 0.215, 0.065], TELL_SCR: [number, number, number] = [0.5, 0.842, 0.046];
export const bubbleAt = (t: number) => labelFrom(t * FPS, 699, WF.happened, 756);
export const arrowAt = (t: number) => { const f = t * FPS; return { k: labelFrom(f, 730, WF.tell + 3, 755), bob: f > 736 && f < 762 ? Math.abs(Math.sin(((f - 736) / BEAT_P) * Math.PI)) : 0 }; };

// ---------------- palette ----------------
export const ES_PAL = {
  ink: "#241726", eyeWhite: "#ffffff", pupil: "#2a1a20", oMouth: "#4a1a2a", puff: "#fff2e0", puffDk: "#e8c8a8",
  // the metro hall
  terra: "#e2653a", terraDk: "#a83c2c", terraHi: "#ff9a5c", teal: "#129a94", tealDk: "#0c5a68", tealHi: "#3cc8b4", cream: "#fff0d2", creamDk: "#e6c89a", brass: "#ffc23c", brassDk: "#c8842a", plum: "#5a2a5c", floorA: "#f3c48a", floorB: "#d9774c", leaf: "#2f9a5c", leafHi: "#8fd64e", pot: "#ff7a5c",
  step: "#0f7f8a", stepTop: "#26b0a8", stepDk: "#0a4c60", nose: "#ffd23a", side: "#d9532f", sideHi: "#ff8a4c", cap: "#ffcb4a",
  glass: ["#ff7a4a", "#ffc83c", "#ff5f8f", "#3cc8c0", "#7a6cff", "#ffe08a"], glassLit: "#fff2c0",
  // the hedgehog + its suitcase
  spike: "#8a5236", spikeDk: "#5c3228", spikeHi: "#c88a54", hogFace: "#ffe6c4", hogFoot: "#e8a878", nose3: "#3a2028", caseC: "#ff4f6a", caseDk: "#b82a50", caseBand: "#ffe08a",
  // the test hall
  sun: "#ffd02e", sunDk: "#f0a01e", mint: "#8fecc8", mintDk: "#3cbf9c", mintLo: "#1f8f84", white: "#ffffff", coral: "#ff6f5c", sledTop: "#5a7bff", sledSide: "#3a4fc8", mat: "#ff8a5c",
  // overlays
  labelInk: "#2a1c3a", bubbleBg: "#ffffff", bubbleInk: "#241726", bubbleRim: "#241726", chevron: "#ffd23a", chevronInk: "#241726",
};

// ---------------- CAMERAS (first pass: every character shot is framed by HEAD WIDTH so G2 is built in) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type CK = { f: number; pos: V3; look: V3; fov: number; roll?: number; ease?: "in" | "push" };
/** frame the plane through p (world x, base y, z): w = the visible width there (m; a head = 0.44 m: 1.57 = 28 %, 1.158 = 38 %); fy = the screen height (0 top .. 1) of the point hy (m above the
 *  base; default the face); yaw (deg) = the lens swings round the subject (- = it looks up along the escalator, + = side-on); cy = the lens height above the base (default: level) */
const FR = (f: number, p: V3, w: number, fy: number, fov = 40, yaw = 0, o: { cy?: number; hy?: number; roll?: number; ease?: CK["ease"]; dx?: number } = {}): CK => {
  const h = w / 0.5625, T = Math.tan((fov * Math.PI) / 360), d = h / (2 * T), a = (yaw * Math.PI) / 180, hy = o.hy ?? HEAD_Y, cy = o.cy ?? hy - h * (0.5 - fy), dx = o.dx ?? 0, q: V3 = [p[0] + Math.cos(a) * dx, p[1], p[2] - Math.sin(a) * dx];
  const phi = Math.atan((hy - cy) / d), psi = Math.atan((0.5 - fy) * 2 * T), pt = phi - psi, C: V3 = [q[0] + Math.sin(a) * d, q[1] + cy, q[2] + Math.cos(a) * d];
  return { f, pos: C, look: [C[0] - Math.sin(a) * Math.cos(pt) * d, C[1] + Math.sin(pt) * d, C[2] - Math.cos(a) * Math.cos(pt) * d], fov, roll: o.roll ?? 0, ease: o.ease };
};
/** (dx = the subject sits dx metres LEFT of the frame's centre: the escalator + the hedgehog get the room on the right) */
const B0 = M(-0.45, QB), B2 = LV(2, QB), B3 = LV(3, QB), TW = mix3(LV(2, QB), LV(2, QP), 0.5), EN = mix3(BEAN_END, PAL_END, 0.5), HT = LV(14, hogQ(14));
/** the sled shot: the lens stands high, the whole immobile platform in view, the wall sign out of the picture above */
const SL = (f: number, x: number, w: number, roll = 0, ease?: CK["ease"]) => FR(f, at(TEST, x, 0, 0), w, 0.32, 46, -4, { cy: 1.9, roll, ease });
/** the locked two-shot on the steps, looking straight up along the machine (PAL climbs into it from below, never past the side edge) */
const PC = (f: number, roll: number, ease?: CK["ease"]) => FR(f, TW, 1.62, 0.555, 44, -22, { cy: 2.0, roll, ease });
/** THE HOOK MOVE spans the loop seam (the push-in is under way on frame 0): the same two keys, 805 frames apart */
const HK0 = (f: number) => FR(f, M(-2.72, QH), 1.23, 0.545, 52, -13, { cy: 1.12, dx: 0.27 }), HK1 = (f: number) => FR(f, M(-2.12, QH), 1.1, 0.55, 52, -16, { cy: 1.1, dx: 0.19, ease: "push" });
export const CAMS: Record<number, CK[]> = {
  1: [HK0(-14), HK1(58),
    FR(58, B0, 1.5, 0.27, 42, -26, { cy: 1.35, dx: 0.32 }), FR(80, B0, 1.5, 0.28, 42, -24, { cy: 1.32, dx: 0.32 }), FR(99, B0, 1.42, 0.3, 42, -21, { cy: 1.3, dx: 0.37, ease: "in" })],
  2: [FR(99, M(-0.3, QB), 1.55, 0.3, 58, -8, { cy: 0.34, dx: 0.2 }), FR(134, LV(0.6, QB), 1.45, 0.27, 58, -14, { cy: 0.34, dx: 0.2, ease: "push" }),   // the huge slow step, low
    FR(134, B2, 1.8, 0.3, 48, -12, { cy: 0.95, dx: 0.21, roll: 0.02 }), FR(140, B2, 1.76, 0.31, 48, -12, { cy: 0.95, dx: 0.27, roll: 0.02, ease: "in" }), FR(146, B2, 1.6, 0.34, 48, -14, { cy: 0.95, dx: 0.54, roll: -0.07, ease: "in" }), FR(157, B2, 1.7, 0.35, 48, -15, { cy: 1.0, dx: 0.27, roll: 0.04, ease: "in" }), FR(168, B2, 1.64, 0.35, 48, -16, { cy: 1.0, dx: 0.4, roll: -0.025, ease: "in" }), FR(185, B2, 1.6, 0.35, 48, -17, { cy: 1.0, dx: 0.34 }),
    FR(185, B2, 1.22, 0.52, 40, -24, { cy: 1.3, dx: 0.25 }), FR(212, B2, 1.22, 0.52, 40, -24, { cy: 1.3, dx: 0.25 }),
    PC(212, 0), PC(221, 0), PC(226, -0.06, "in"), PC(232, 0.025, "in"), PC(236, 0, "in"), PC(250, 0),                                          // locked: one frame for the whole comic beat, only the lurch tips it
    FR(250, TW, 1.55, 0.68, 44, -31, { cy: 1.9, dx: 0.02 }), FR(291, TW, 1.52, 0.71, 44, -33, { cy: 1.85, dx: 0.02 }),                             // low, looking up into the vault + the round skylight
    FR(291, B2, 1.25, 0.62, 40, -20, { cy: 1.2, dx: 0.19 }), FR(330, B2, 1.04, 0.6, 42, -15, { cy: 1.26, dx: 0.18, ease: "push" }), FR(352, B2, 1.02, 0.6, 42, -15, { cy: 1.26, dx: 0.18, ease: "push" }),            // the calm face ... and ONE smooth travel down to the marching shoes
    FR(357, B2, 1.36, 0.27, 44, -11, { cy: 0.72, dx: 0.25, ease: "in" }), FR(386, B2, 1.36, 0.27, 44, -11, { cy: 0.72, dx: 0.25 })],
  4: [FR(446, M(-0.2, QB), 1.52, 0.3, 40, -15, { cy: 0.8, dx: 0.23 }), FR(484, LV(2, QB), 1.38, 0.3, 40, -11, { cy: 0.7, dx: 0.25, ease: "push" }),
    FR(484, B3, 1.68, 0.33, 56, -30, { cy: 0.8, dx: 0.23, roll: 0.03 }), FR(498, B3, 1.6, 0.33, 56, -28, { cy: 0.8, dx: 0.4, roll: -0.05, ease: "in" }), FR(525, B3, 1.56, 0.33, 56, -26, { cy: 0.78, dx: 0.54, roll: -0.08, ease: "push" }), FR(532, B3, 1.64, 0.33, 56, -30, { cy: 0.79, dx: 0.27, roll: 0.02, ease: "in" }), FR(535, B3, 1.64, 0.33, 56, -30, { cy: 0.8, dx: 0.27, roll: 0, ease: "in" }),
    FR(535, B3, 1.18, 0.63, 30, -12, { cy: 1.9, dx: 0.28 }), FR(561, B3, 1.18, 0.63, 30, -12, { cy: 1.9, dx: 0.28 })],                              // dead still
  5: [FR(561, at(TEST, -0.39, 0, 0), 1.5, 0.72, 54, 5, { cy: 1.12, dx: 0.02 }), FR(600, at(TEST, -0.39, 0, 0), 1.56, 0.66, 54, -2, { cy: 1.07, ease: "push" }), FR(604, at(TEST, -0.39, 0, 0), 1.58, 0.64, 54, -4, { cy: 1.05, ease: "in" }), FR(645, at(TEST, -0.39, 0, 0), 1.54, 0.63, 54, -3, { cy: 1.05 }),
    SL(645, 0.36, 1.5), SL(656, 0.95, 1.52, 0, "in"), SL(667, 2.36, 1.52, 0, "in"), SL(671, 2.28, 1.52, -0.05, "in"), SL(677, 1.98, 1.52, 0.02, "in"), SL(682, 1.97, 1.48, 0, "in"), SL(692, 1.95, 1.46)],
  6: [FR(692, EN, 1.5, 0.688, 26, -24, { cy: 1.75 }), FR(762, EN, 1.45, 0.688, 26, -27, { cy: 1.75, ease: "push" }),
    FR(762, HT, 0.98, 0.6, 40, -12, { hy: 0.22, cy: 0.5, dx: 0.04 }), FR(773, HT, 0.92, 0.55, 40, -9, { hy: 0.22, cy: 0.5, dx: 0.04 }), FR(780, HT, 0.98, 0.52, 40, -9, { hy: 0.22, cy: 0.5, dx: -0.1, ease: "in" }),
    FR(780, EN, 1.33, 0.82, 28, -27, { cy: 2.6 }), FR(791, EN, 1.31, 0.82, 28, -27, { cy: 2.6 }),
    HK0(BEAT.loopCut), HK1(TOTAL + 58)],
};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
/** TRAVEL, LAND: every move starts fast out of its cut, brakes softly and stands by frame ~13; only a hair of drift is left, so the key word falls on a still camera */
const land = (u: number, n: number) => 0.94 * (1 - Math.pow(1 - Math.min(1, (u * n) / Math.min(13, n * 0.8)), 3)) + 0.06 * u;
const camKey = (ks: CK[], f: number): Cam => {
  const K0 = (k: CK): Cam => ({ pos: k.pos, look: k.look, fov: k.fov, roll: k.roll ?? 0 }); if (f <= ks[0].f) return K0(ks[0]);
  let i = 0; while (i < ks.length - 2 && f >= ks[i + 1].f) i++;
  const A = ks[i], Z = ks[i + 1]; if (f >= Z.f) return K0(Z);
  const n = Z.f - A.f, u = (f - A.f) / n, g = Z.ease === "in" ? smooth(u) : Z.ease === "push" ? 0.45 * smooth(u) + 0.55 * u : land(u, n), look = mix3(A.look, Z.look, g), dA = sub(A.pos, A.look), dB = sub(Z.pos, Z.look), lA = len(dA), lB = len(dB);
  const dir = mix3(dA.map((v) => v / lA) as V3, dB.map((v) => v / lB) as V3, g), dl = len(dir), d = Math.exp(Math.log(lA) + (Math.log(lB) - Math.log(lA)) * g);
  return { pos: [look[0] + (dir[0] / dl) * d, look[1] + (dir[1] / dl) * d, look[2] + (dir[2] / dl) * d], look, fov: A.fov + (Z.fov - A.fov) * g, roll: (A.roll ?? 0) + ((Z.roll ?? 0) - (A.roll ?? 0)) * g };
};
/** THE RIDE CAMERA: one continuous travelling shot beside him (his path, averaged over +-7 frames), swinging from ahead of him to behind him, closing in */
const camRide = (f: number): Cam => {
  let x = 0, y = 0, n = 0; for (let g = -7; g <= 7; g++) { const q = rideAt(Math.max(386, Math.min(446, f + g))).p; x += q[0]; y += q[1]; n++; } const u = (f - 386) / 60;
  const c = FR(f, [x / n, y / n, 0], 1.54 - 0.08 * u - 0.06 * Math.sin(u * Math.PI), lerp(0.36, 0.38, u), 50, lerp(20, -22, smooth(u)), { cy: 0.95, dx: 0.06, roll: 0.05 * Math.sin(u * Math.PI * 2) }); return { pos: c.pos, look: c.look, fov: c.fov, roll: c.roll ?? 0 };
};
/** CAMERA BUMPS: straight from the footfalls + lurches */
export const KICKS = [...FALLS.filter((q) => q.k > 0.3).map((q) => ({ f: q.f, a: 0.0032 * q.k })), ...LURCHES.filter((q) => q.f !== BEAT.leanMax).map((q) => ({ f: q.f, a: (q.who === "pal" ? 0.006 : 0.014) * q.k })), { f: BEAT.cough, a: 0.006 }, { f: 531, a: 0.008 }, ...BEAT.sign.map((f) => ({ f, a: 0.008 })), { f: BEAT.topLand, a: 0.006 }, { f: BEAT.wake, a: 0.009 }];
export const camAt = (id: number, f: number): Cam => {
  const c: Cam = id === 3 ? camRide(f) : camKey(CAMS[id], id === 1 && f >= BEAT.loopCut ? clockOf(f) : f), dist = len(sub(c.look, c.pos)), c0 = Math.max(0, ...CUTS.filter((q) => q <= f)); let s = 0;
  for (const k of KICKS) { const d = f - k.f; if (d >= 0 && d < 10 && k.f >= c0 - 1) s -= k.a * Math.exp(-d / 2.6) * Math.cos(d * 1.25); }
  return s ? { ...c, look: [c.look[0], c.look[1] - s * dist, c.look[2]], pos: [c.pos[0], c.pos[1] - s * dist * 0.35, c.pos[2]] } : c;
};
/** the focus point (world) + the lens blur per shot: the hero is always the sharp thing; the hedgehog stays readable */
export const dofAt = (f: number): { cInf: number; focus: V3; grade?: number } => {
  const pl = shotAt(f).place, w: Who = f >= 762 && f < PASS ? "hog" : pl === "test" && f >= 645 ? "pal" : "bean", o = poseAt(w, f / FPS), focus = o.on ? at(o.p, 0, w === "hog" ? 0.22 : HEAD_Y, 0) : camAt(shotAt(f).id, f).look;
  return { cInf: f < 58 || f >= 791 ? 0.006 : f >= 185 && f < 212 ? 0.008 : f >= 291 && f < 345 ? 0.01 : f >= 484 && f < 535 ? 0.007 : 0.0045, focus };
};
