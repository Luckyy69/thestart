// OWNER: agent c (cast). THE ACTING LAYER of "Blocks": actAt(who, t) = story poseAt (who is on, where he stands, the costume, tired, cap) with every performance beat staged here:
//   anticipation -> action -> overshoot -> settle on every move (hopA, mv), eyes LEAD the head by 2 frames, BEAN and PAL answer each other, and real SPRING follow-through on the
//   hair / curls / nightcap (hl, hy) driven by the head's own acceleration (history stops at a hard cut; THE LOOP seam 642 .. 653 -> 0 runs straight through).
// All words / thuds are the story's: a pose change sits ON its word or thud. Everything is a pure function of the frame.
import { Pose, Who, poseAt, FPS, TOTAL, BEAT, CAMS, PAL_SHOP, CUTS, V3, k1, clamp01, smooth, jolt, lidEnv, shotAt, dayAt, loopF, wrapF, hookSide } from "./story";

/** happy 0..1 = the shut "^ ^" eyes; pitch (-1 looks up .. +1 looks down: the face slides on the head); neck (m, head up / down); shrug (m, shoulders);
 *  arm (m, mittens further out), armUp (m), tuck 0..1 (arms snug on the body); hl (rad, hair / cap swing), hy (-1..1, hair flattened / flying up) */
export type Act = Pose & { happy: number; pitch: number; neck: number; shrug: number; arm: number; armUp: number; tuck: number; hl: number; hy: number };
const X0 = { happy: 0, pitch: 0, neck: 0, shrug: 0, arm: 0, armUp: 0, tuck: 0, hl: 0, hy: 0 };

/** a head / body MOVE track: from v0, each [f0, frames, to, anticipation, overshoot] winds up the other way, whips over, overshoots and settles */
const mv = (f: number, v0: number, M: number[][]): number => {
  let v = v0;
  for (const [f0, d, to, an = 0.12, ov = 0.1] of M) {
    if (f < f0) break;
    const u = (f - f0) / d, D = to - v;
    v += D * (u < 0.3 ? -an * Math.sin((u / 0.3) * Math.PI) : u < 1 ? (1 + ov) * smooth((u - 0.3) / 0.7) : 1 + ov * Math.exp(-(f - f0 - d) / 2.4) * Math.cos((f - f0 - d) * 0.9));
  }
  return v;
};
/** a soft landing: half the squash on contact, all of it one frame later, then it rings out */
const landSq = (f: number, f0: number, a: number, dec = 3.6) => (f < f0 ? 0 : a * k1(f - f0, [[0, -0.5], [1, -0.95], [2, -0.72], [3, -0.3], [4.2, 0.1], [5.6, 0.22], [8, 0]]) * (dec > 0 ? 1 : 0));
/** a HOP: crouch (an frames), a stretched take-off, a round arc, a landing squash that rings out */
const hopA = (f: number, f0: number, h = 0.1, n = 9, an = 4, sq = 0.13) => {
  if (f < f0 - an || f > f0 + n + 16) return { y: 0, sq: 0, air: 0 };
  if (f < f0) return { y: 0, sq: -0.75 * sq * smooth((f - f0 + an) / (an * 0.75)), air: 0 };
  if (f < f0 + n) { const u = (f - f0) / n, c = Math.cos(u * Math.PI); return { y: 4 * h * u * (1 - u), sq: 0.8 * sq * c * c * (u < 0.5 ? smooth((f - f0 + 0.6) / 2.6) : 0.5 * (1 - smooth((u - 0.6) / 0.3))), air: Math.sin(u * Math.PI) }; }
  return { y: 0, sq: landSq(f, f0 + n, sq, 3.2), air: 0 };
};
const hop = (o: Act, f: number, f0: number, h?: number, n?: number, an?: number, sq?: number) => { const q = hopA(f, f0, h, n, an, sq); o.hop += q.y; o.sq += q.sq; o.arm += 0.035 * q.air; o.armUp += 0.03 * q.air; };
/** a window 0 -> 1 -> 0 (in a..a + i, out b - o..b) */
const win = (f: number, a: number, b: number, i = 2, o = 2) => (f <= a || f >= b ? 0 : Math.min(smooth((f - a) / i), smooth((b - f) / o)));
const nod = (f: number, f0: number, n = 7, a = 1) => (f < f0 || f > f0 + n ? 0 : a * Math.sin(((f - f0) / n) * Math.PI));
/** the eyes run ahead of the head: look x from the head track 2 frames later */
const lead = (T: (f: number) => number, f: number, k = 1.9) => Math.max(-1, Math.min(1, k * T(f + 2)));

/** THE DUCK: PAL drops straight down behind his counter as the lens leaves (the wind-up starts 2.6 frames before the ride's first key: 116 .. 119, never before he has seen the pop) */
const RIDE0 = Math.max(...CAMS[2].filter((k) => k.f > 100 && k.f < 124 && Math.abs(k.look[0] - PAL_SHOP[0]) < 0.4).map((k) => k.f));
export const DUCK0 = Math.max(110.8, RIDE0 - 2.6), DUCK_M = 1.0;

const hook = (o: Act, w: number) => {
  // phew: a deep contented breath in, eyes shut, a long sigh DOWN; he sways, smiling
  o.lidL = o.lidR = k1(w, [[-12, 1], [-10, 1], [-7, 0], [5, 0], [8, 1]]);
  o.sq = k1(w, [[-12, -0.05], [-7, 0.015], [-1, 0.01], [6, 0.06], [12, -0.055], [20, -0.02], [35, -0.02], [44, -0.04], [50, -0.045], [56, -0.03], [70, -0.03], [78, -0.05]]);
  o.shrug = k1(w, [[-1, 0], [6, 0.02], [12, -0.008], [35, -0.008], [44, 0.014], [58, 0.014], [66, 0]]);
  o.pitch = k1(w, [[-12, 0.15], [0, -0.1], [6, -0.55], [13, 0.45], [30, 0.3], [36, 0.1], [50, 0.1], [58, 0]]);
  o.tilt = k1(w, [[-12, -0.03], [0, -0.05], [7, -0.02], [17, 0.09], [30, -0.075], [35, -0.05], [38, 0], [50, 0], [59, -0.03], [66, 0.05], [72, -0.02]]);
  o.lean = k1(w, [[-12, 0], [7, 0], [17, 0.025], [30, -0.02], [38, 0], [56, 0], [60, -0.045], [66, -0.03], [71, 0.03], [78, 0.01]]);
  o.mouth = w < 34.5 ? "smile" : w < 58.5 ? "flat" : w < 71.5 ? "o" : "wobble"; o.mk = w < 8 ? 0.85 : w < 34.5 ? 1 : w < 71.5 ? 0.75 : 0.7;
  // the thuds get on his nerves: soft, softer ... then every one lands on his shut eyes
  for (const [f0, a, s] of [[7, 0.012, 1], [17, 0.016, -1], [26, 0.014, 1], [36, 0.05, 1], [43, 0.065, -1], [48, 0.03, -1], [53, 0.05, 1], [69, 0.05, 1]]) { o.sq += jolt(w, f0, a); o.tilt += 0.5 * s * a * Math.exp(-Math.max(0, w - f0) / 4) * (w >= f0 ? 1 : 0); }
  const cross = k1(w, [[35, 0], [37, 1], [50, 1], [52, 0.2], [58, 0]]);
  o.brow = 4 * k1(w, [[-9, 0], [-6, 1], [4, 1], [9, 0]]) - 9 * cross + 15 * k1(w, [[58, 0], [60, 1], [72, 0.8], [78, 0.6]]);
  // ONE EYE opens (51), slides right, then left at the thud (53) ... 59: the big one: both WIDE, he jumps, a double take right -> left -> into the lens
  const one = k1(w, [[50, 0], [52, 1]]);
  o.lidR = Math.max(0, o.lidR * (1 - 0.8 * one)) * (w < 58 ? 1 : 0); o.lidL *= w < 58 ? 1 : 0;
  const T = (g: number) => mv(g, 0.1, [[-11, 9, 0.06, 0], [4, 9, 0, 0], [59, 4, 0.6, 0.1, 0.12], [66, 4.5, -0.55, 0.12, 0.12], [73, 5, 0, 0.1, 0.1]]);
  o.turn = T(w); o.look = [w < 50 ? 0.1 : w < 58.6 ? k1(w, [[50, 0.1], [52, 0.95], [54, 0.95], [55.5, -0.95], [58, -0.95]]) : lead(T, w, 1.7), w < 50 ? 0.05 : 0.02];
  o.wide = k1(w, [[58, 0], [59.5, 1], [71, 0.9], [78, 0.65]]);
  hop(o, w, 59, 0.05, 6, 3, 0.1);
};

const shop = (o: Act, f: number) => {
  // proud shopkeeper: sees one land, follows the last one down, "ta-daa!" into the lens with shut happy eyes ... and misses the glow behind him. POP.
  const T = (g: number) => mv(g, 0.12, [[80, 5, -0.42], [90, 6, 0.42], [101.5, 4, 0]]), pop = 110;
  o.turn = T(f); o.pitch = k1(f, [[78, 0], [80, 0.1], [84, -0.95], [100, -0.9], [104, -0.25], [109.5, -0.3], [111, 0.15]]);
  o.look = [f >= pop ? 0 : lead(T, f), f >= 82 && f < 102 ? -0.95 : 0.03]; o.lidL = o.lidR = 0;
  o.mouth = f < 88 ? "smile" : f < 93 ? "grin" : f < 101 ? "o" : f < pop ? "grin" : "o"; o.mk = f < 88 ? 0.9 : f < 93 ? 0.7 : f < 101 ? 0.35 : f < pop ? 1 : 0.95;
  o.wide = f < pop ? k1(f, [[81, 0], [85, 0.6], [100, 0.9], [103, 0.1]]) : 1; o.happy = (f < 110 ? win(f, 103, 113, 1.5, 1.5) : 0);
  o.brow = f < pop ? k1(f, [[78, 2], [86, 8], [98, 12], [103, 9]]) : 17; o.tilt = k1(f, [[78, 0.03], [85, -0.07], [94, 0.07], [101, 0.04], [105, -0.07], [109, -0.05], [110, 0]]);
  o.lean = k1(f, [[78, 0], [86, -0.02], [95, 0.025], [104, -0.015], [110, 0]]); o.sq = jolt(f, 89, 0.05) + jolt(f, 101, 0.08) + 0.02 * k1(f, [[92, 0], [100, 1], [101, 0], [105, 1], [109, 1], [110, 0]]); o.hop = 0;
  o.blush = 0.6; o.shrug = 0.018 * win(f, 103, 110, 2, 1);
  hop(o, f, 82, 0.035, 5, 3, 0.07); hop(o, f, 103, 0.035, 5, 1, 0.06);
  // the pop: a jolt UP, one frozen stare into the lens ... then he ducks (up a touch first, then straight down)
  if (f >= pop) { o.sq += 0.1 * Math.exp(-(f - pop) / 2.2); o.shrug += 0.025; o.arm += 0.02; }
  const d = f - DUCK0; if (d > 0) { const u = clamp01((d - 0.6) / 2.8); o.hop = d < 0.6 ? 0.02 * (d / 0.6) : 0.02 - DUCK_M * Math.pow(u, 1.5); o.sq += u < 1 ? 0.05 * u : 0; o.pitch = -0.2; }
  if (d > 5) o.on = false;
};

const clouds = (o: Act, f: number) => {
  // he watches the row click shut, holds his breath on tiptoe, the row pops: the big happy hop into the light, a second one for the lens
  const T = (g: number) => mv(g, 0.1, [[152, 8, 0.3, 0, 0], [166, 8, -0.12], [198, 5, 0, 0.05], [217, 5, 0.5, 0.14], [233, 7, 0, 0.06, 0.06]]);
  const up = f < 213 ? k1(f, [[142, 1], [194, 1], [200, 0]]) : k1(f, [[216, 0], [220, 1], [232, 1], [238, 0]]);
  o.turn = T(f); o.pitch = -up + (f > 236 ? 0.18 : 0); o.look = [f < 213 ? lead(T, f) * 0.9 : f < 239 ? k1(f, [[213.5, 0], [215.5, 0.85], [230, 0.7], [233, 0]]) : 0, f < 213 ? k1(f, [[193, -1], [197, 0.03]]) : k1(f, [[213.5, 0.03], [215.5, -0.95], [230, -0.9], [234, 0.05]])];
  o.happy = Math.max(win(f, 187, 197, 2, 2), win(f, 201, 211.5, 2, 2)); o.lidL = o.lidR = 0;
  o.mouth = f < 163 ? "smile" : f < 171 ? "o" : f < 219 ? "grin" : f < 226 ? "smile" : f < 237 ? "o" : "wobble"; o.mk = f < 163 ? 0.8 : f < 171 ? 0.6 : f < 186 ? 0.55 : f < 219 ? 1 : f < 226 ? 0.2 : f < 237 ? 0.8 : 0.75;
  o.wide = k1(f, [[146, 0.3], [163, 0.95], [186, 1], [199, 0.1], [213, 0.1], [217, 0.7], [226, 1], [236, 0.85], [243, 0.5]]); o.brow = k1(f, [[148, 5], [163, 13], [186, 12], [200, 6], [214, 6], [217, 11], [226, 17], [234, 14], [241, 7]]);
  o.tilt = k1(f, [[148, -0.05], [160, 0.06], [172, -0.05], [184, 0.05], [190, -0.03], [201, 0.08], [210, 0.05], [214, 0.03], [226, 0.05], [234, 0], [242, -0.09]]);
  o.lean = k1(f, [[148, 0], [160, 0.02], [176, -0.02], [190, 0], [201, -0.035], [212, -0.02], [218, 0.03], [226, 0.02], [231, -0.045], [251, -0.055]]);
  o.hop = 0; o.sq = jolt(f, 156, 0.05) + jolt(f, 163, 0.08) + 0.045 * k1(f, [[166, 0], [180, 1], [184, 0]]) + jolt(f, 226, 0.13) - 0.05 * k1(f, [[226, 0], [232, 0.3], [244, 1]]);
  o.shrug = 0.03 * k1(f, [[225.9, 0], [227, 1], [234, 0.7], [246, 0.45]]) + 0.012 * win(f, 168, 186, 8, 2); o.neck = -0.022 * k1(f, [[226, 0], [228, 1], [251, 1]]); o.blush = f < 214 ? 0.9 : 0.35;
  // he POPS up into the picture between two frames (the whole face at once, a small overshoot: never a face cut by the edge)
  if (f < 151) o.on = false; else o.hop += k1(f, [[151, -0.03], [153, 0.07], [156, 0]]);
  hop(o, f, 188, 0.15, 10, 4, 0.16); hop(o, f, 201, 0.09, 8, 3, 0.13);
};

/** THE SAME DELIGHT, frame for frame, on every one of the three days (g = frames since the jump cut, all inside 18): flies up to the cabinet, lands (7), "o!",
 *  whips round to BEAN with a grin, a little joy hop, back to the game */
const delight = (o: Act, g: number) => {
  const T = (x: number) => mv(x, 0.2, [[0, 6, 0.62, 0], [10, 3.5, -0.55, 0.12, 0.14], [18.5, 4.5, 0.5]]);
  o.turn = T(g); o.look = [g < 9 ? 0.9 : lead(T, g), 0]; o.pitch = k1(g, [[0, -0.1], [7, 0.2], [10, -0.25], [18, -0.1]]);
  o.hop = g < 7 ? 0.1 * (1 - (g / 7) ** 2) : 0; o.sq = g < 7 ? 0.1 * (1 - g / 7) + 0.03 : landSq(g, 7, 0.15, 3); o.arm = g < 7 ? 0.05 * (1 - g / 7) : 0; o.armUp = g < 7 ? 0.05 * (1 - g / 7) : 0;
  o.wide = k1(g, [[0, 0.7], [6, 1], [12, 0.9], [14, 0.1]]); o.happy = win(g, 13, 18.6, 1.4, 1.4); o.lidL = o.lidR = 0; o.mouth = g > 6.5 && g < 12.5 ? "o" : "grin"; o.mk = 1; o.brow = k1(g, [[0, 12], [8, 17], [13, 12], [20, 9]]); o.blush = 1;
  o.tilt = k1(g, [[0, 0.03], [7, 0], [13, -0.08], [18, -0.05], [23, 0.04]]); o.lean = k1(g, [[0, 0.04], [7, 0.02], [13, -0.004], [19, 0]]);
  hop(o, g, 13, 0.055, 4.6, 2, 0.1); hop(o, g, 21, 0.03, 5, 2, 0.07);
};

const labBean = (o: Act, f: number) => {
  const D = dayAt(f / FPS).day, d0 = [251, BEAT.day1, BEAT.day2, BEAT.day3][D], g = f - d0, T1 = o.tired; o.p = [o.p[0] + (D === 3 && f < BEAT.forgot ? -0.02 : 0.015), o.p[1], o.p[2]]; o.hop = 0; o.tuck = 0.5;
  if (D === 0) {
    // the proud scientist: chest out, a hop, then he hands PAL the stage
    const T = (x: number) => mv(x, 0, [[262, 6, 0.5], [272, 5, 0.08]]);
    o.turn = T(f); o.look = [lead(T, f), 0.03]; o.pitch = -0.35 * win(f, 252, 263, 4, 4) + nod(f, 267, 6, 0.8); o.happy = win(f, 254, 263, 2, 2); o.lidL = o.lidR = 0; o.wide = 0;
    o.mouth = "grin"; o.mk = 0.95; o.brow = 6 + 4 * win(f, 262, 272, 3, 3); o.sq = 0.035 * win(f, 251, 266, 3, 6); o.shrug = 0.014 * win(f, 251, 266, 3, 5); o.lean = k1(f, [[251, -0.02], [262, -0.015], [269, 0.05], [276, 0.02]]); o.tilt = k1(f, [[251, -0.04], [258, 0.04], [268, 0.06], [276, 0]]);
    hop(o, f, 255, 0.075, 8, 4, 0.12); return;
  }
  if (f < BEAT.forgot) {
    if (D === 1) {
      // DAY 1: fresh, he hops along with PAL
      const T = (x: number) => mv(x, 0.2, [[2, 5, 0.48], [18, 5, 0.1]]);
      o.turn = T(g); o.look = [lead(T, g), 0]; o.pitch = -0.1; o.lidL = o.lidR = 0; o.wide = 0.45 * win(g, 7, 13, 1.5, 1.5); o.happy = win(g, 13, 19.5, 1.6, 1.6); o.mouth = "grin"; o.mk = 0.9; o.brow = k1(g, [[0, 4], [8, 11], [18, 5]]);
      o.sq = jolt(g, 7, 0.05); o.tilt = k1(g, [[0, 0], [13, 0.07], [22, 0]]); o.lean = -0.005; hop(o, g, 11, 0.07, 7, 3, 0.12); return;
    }
    if (D === 2) {
      // DAY 2: heavy lids; the landing jolts him, he manages half a smile, then sinks into one looong blink
      const T = (x: number) => mv(x, 0.1, [[8, 6, 0.42, 0.05, 0.05]]);
      o.turn = T(g); o.look = [lead(T, g), 0.25]; o.pitch = k1(g, [[0, 0.5], [6.9, 0.55], [9, 0], [14, 0.1], [21, 0.8]]); o.wide = 0; o.lidL = o.lidR = k1(g, [[0, 0.62], [6.9, 0.68], [8.5, 0.34], [13, 0.48], [18, 1], [24, 1]]);
      o.mouth = g > 9.5 && g < 16 ? "smile" : "flat"; o.mk = 0.25; o.brow = k1(g, [[0, -2], [7, -2], [9, 7], [14, 3], [20, -3]]); o.sq = -0.055 + jolt(g, 7, 0.075) - 0.02 * k1(g, [[13, 0], [20, 1]]); o.tilt = k1(g, [[0, -0.07], [7, -0.08], [10, 0], [15, 0.02], [22, -0.12]]);
      o.lean = -0.012 * k1(g, [[12, 0], [22, 1]]); o.neck = -0.014; o.shrug = -0.012; o.tuck = 0.6; o.blush = 0.25; return;
    }
    // DAY 3: asleep on his feet; the landing pops him awake (a tiny startled hop); he is gone again before PAL has finished cheering
    o.lidL = o.lidR = k1(g, [[0, 1], [7, 1], [8, 0.1], [10.5, 0.45], [13, 0.62], [17.5, 0.86]]); o.wide = 0.75 * win(g, 7.4, 11, 0.6, 2.4); o.look = [k1(g, [[7, 0], [10, 0.8]]), 0.12];
    o.turn = mv(g, -0.12, [[8, 4, 0.36, 0.05, 0.08]]); o.pitch = k1(g, [[0, 0.95], [6.8, 1], [8, -0.25], [12, 0.15], [18, 0.7]]); o.tilt = k1(g, [[0, -0.13], [6.8, -0.16], [8.5, 0.05], [12, 0.02], [18, 0.13]]); o.lean = k1(g, [[0, -0.012], [6.8, -0.02], [8.5, 0.012], [18, 0.015]]);
    o.mouth = g > 7.4 && g < 11.5 ? "o" : g < 7.4 ? "flat" : "wobble"; o.mk = 0.5; o.brow = k1(g, [[0, -3], [7, -3], [8, 14], [12, 5], [18, -2]]); o.sq = -0.08 + 0.02 * Math.sin(g * 0.5); o.neck = -0.02; o.shrug = -0.014; o.tuck = 0.7; o.blush = 0.15; hop(o, g, 7.6, 0.035, 4, 0.5, 0.09); return;
  }
  // 360-383: he sees PAL see it for the first time ... and turns, very slowly, into the lens. Nothing moves but one slow blink; then he deflates.
  const T = (x: number) => mv(x, 0.42, [[368, 5.5, 0, 0.04, 0.03]]);
  o.turn = T(f); o.look = [k1(f, [[360, 0.9], [367.5, 0.9], [370, 0]]), 0.03]; o.pitch = k1(f, [[360, 0.1], [370, 0.1], [375, 0], [379, 0.05], [384, 0.5]]); o.wide = 0; o.tuck = 0.7; o.blush = 0.15;
  o.lidL = o.lidR = Math.max(k1(f, [[360, 0.42], [368, 0.42], [369, 0.3], [375, 0.44]]), lidEnv(f, 379, 2.5, 2, 2.5)); o.mouth = "flat"; o.mk = 0.6; o.brow = k1(f, [[360, 2], [367, 6], [372, 0], [376, 0]]); o.tilt = k1(f, [[360, 0.03], [369, 0.02], [375, -0.02], [384, -0.06]]);
  o.sq = -0.055 + jolt(f, 376, 0.05) - 0.035 * k1(f, [[379, 0], [384, 1]]); o.neck = -0.012 - 0.014 * k1(f, [[379, 0], [384, 1]]); o.shrug = -0.01; o.lean = -0.01; void T1;
};

const labPal = (o: Act, f: number) => {
  const D = dayAt(f / FPS).day, d0 = [251, BEAT.day1, BEAT.day2, BEAT.day3][D];
  o.p = [80.22 + (D === 3 && f < BEAT.forgot ? 0.015 : 0.055), 0, 0]; o.hop = 0;
  if (D === 0) {
    // curious: the cabinet ... BEAN ("me?") ... a happy nod
    const T = (x: number) => mv(x, 0.5, [[258, 6, -0.45], [270, 5, 0.45]]);
    o.turn = T(f); o.look = [lead(T, f), 0]; o.wide = 0.5 * win(f, 262, 267, 1.5, 1.5) + 0.5 * k1(f, [[251, 1], [257, 0]]); o.happy = win(f, 266, 271.5, 1.6, 1.6); o.mouth = f > 266 ? "grin" : "smile"; o.mk = 0.8; o.brow = k1(f, [[251, 8], [258, 4], [263, 12], [268, 6]]); o.pitch = nod(f, 265, 6, 0.9); o.lidL = o.lidR = 0;
    o.sq = jolt(f, 263, 0.03); o.tilt = k1(f, [[251, 0.08], [259, 0], [264, -0.08], [271, 0.02]]); o.lean = k1(f, [[251, 0.03], [262, -0.02], [271, 0.03]]); o.blush = 0.7; return;
  }
  if (f < BEAT.forgot) { delight(o, f - d0); return; }
  // "They forgot the whole ...": a sunny blank smile; the eyes go looking for it (up left, up right), a little shrug, a warm smile again
  const T = (x: number) => (x < 361 ? mv(x, 0, [[345, 6, -0.28, 0.05, 0.05], [351, 6, 0.26, 0.05, 0.05], [357, 4, 0, 0, 0.05]]) : mv(x, 0, [[361, 5.5, 0.66, 0.22, 0.1], [374, 4, -0.5, 0.1, 0.12], [380, 4, 0.1, 0.1, 0.05]]));
  const n = f >= 364 ? 1 : 0;
  o.turn = T(f); o.look = [f < 361 ? k1(f, [[343, 0], [346, -0.75], [350, -0.75], [352.5, 0.75], [355, 0.75], [357.5, 0]]) : f < 372.5 ? k1(f, [[361, 0], [363, 0.95]]) : lead(T, f), k1(f, [[343, 0.03], [346, -0.8], [355, -0.8], [358, 0.03]])]; o.lidL = o.lidR = 0;
  o.pitch = f < 361 ? k1(f, [[343, 0], [348, -0.5], [355, -0.4], [358, 0.1], [360, 0]]) : k1(f, [[366, 0.1], [370, -0.25], [384, 0]]); o.tilt = k1(f, [[340, 0.02], [344, 0], [349, -0.11], [351, -0.09], [355, 0.1], [359, 0.02], [366, 0], [376, -0.08], [384, 0.04]]);
  o.mouth = n ? (f < 374.5 ? "o" : "grin") : "smile"; o.mk = n ? 1 : f < 347 || f > 356.5 ? 0.9 : 0.6; o.wide = n ? k1(f, [[364, 0.6], [367, 1], [374, 0.9], [376, 0.1]]) : 0.25 * win(f, 345, 357, 2, 2); o.brow = n ? k1(f, [[364, 8], [367, 17], [377, 10]]) : k1(f, [[343, 3], [348, 11], [355, 11], [359, 5]]);
  o.happy = Math.max(win(f, 375.5, 383, 1.5, 1.5), win(f, 357.6, 360.5, 1, 1)); o.blush = 0.9; o.lean = 0.03 * n - 0.05 * k1(f, [[373, 0], [377, 1]]); o.sq = jolt(f, 346, 0.03) + 0.02 * win(f, 351, 359, 2, 2);
  o.shrug = 0.034 * win(f, 351.5, 358.5, 2, 2.5); o.arm = 0.03 * win(f, 351.5, 358.5, 2, 2.5); o.armUp = 0.035 * win(f, 351.5, 358.5, 2, 2.5);
  hop(o, f, 368, 0.12, 8, 4, 0.12); hop(o, f, 379.5, 0.045, 5, 2, 0.09);
};

const sleepPal = (o: Act, f: number, id: number) => {
  const y0 = o.hop, s = Math.sin(((f - 402) / 54) * 2 * Math.PI), br = Math.sin((f - 384) * 0.142); void y0;
  o.happy = 0; o.wide = 0; o.brow = 0; o.blush = 0.85;
  if (id === 4) {
    // fights it, nods off, jerks half awake, gives in; then long slow breaths
    o.lidL = o.lidR = k1(f, [[384, 0.4], [390, 0.86], [392.5, 0.86], [394, 0.36], [401, 1]]); o.pitch = k1(f, [[384, 0], [391.5, 1], [394, -0.25], [403, 0.55], [430, 0.4], [441, 0.35], [446, 0.1]]);
    o.tilt = 0.035 * s * k1(f, [[400, 0], [410, 1]]) + k1(f, [[384, 0], [391.5, 0.12], [394, -0.01], [403, 0.12], [441, 0.1], [452, 0.05]]); o.lean = 0.012 * s; o.hop = 0;
    o.sq = 0.016 * br * k1(f, [[400, 0], [408, 1]]) - 0.035 * k1(f, [[384, 0], [391.5, 1], [394, -0.4], [404, 0.6]]); o.shrug = 0.008 * br; o.brow = 7 * win(f, 392.5, 400, 1.5, 4); o.mouth = f < 401 ? "smile" : "sleep"; o.mk = f < 401 ? 0.3 : k1(f, [[401, 0.35], [441, 0.45], [452, 0.95]]);
    // every thud rocks him the other way like a lullaby; THE GIANT lifts him off his feet: up, round, down, still asleep, smiling
    for (const [f0, a, q] of [[447, 0.05, 1], [450, 0.04, -1], [452, 0.02, 1], [454, 0.045, -1], [456, 0.05, 1], [465, 0, 1], [471, 0.05, 1], [477, 0.05, -1]]) { o.sq += jolt(f, f0, a); if (f >= f0) o.tilt += 1.1 * q * a * Math.exp(-(f - f0) / 5) * Math.sin(Math.min(1.57, (f - f0) * 0.7)); }
    if (f >= 457) { hop(o, f, 463, 0.15, 11, 1.5, 0.08); o.tilt += 0.09 * win(f, 461, 473, 4, 4); }
    if (f >= 456) o.brow += 8 * win(f, 460, 474, 1.5, 6);
    return;
  }
  // THE MEMORY GOES: a tiny sigh at each puff; at "gone" the smile fades ... and comes back on "but the game"
  o.pitch = 0.15; o.mouth = "sleep"; o.tilt = 0.045 * Math.sin((f - 484) * 0.11) * k1(f, [[522, 1], [530, 0.3]]); o.lidL = o.lidR = 1;
  o.sq += 0.014 * br; for (const [f0, a] of [[489, 0.022], [494, 0.022], [499, 0.022], [505, 0.04]]) o.sq += jolt(f, f0, a);
  for (const f0 of [489, 494, 499, 505]) o.brow += 6 * win(f, f0 - 1, f0 + 5, 1.5, 3.5);
  o.mk = k1(f, [[484, 0.9], [488, 0.7], [500, 0.45], [505, 0.4], [509, 0.02], [519, 0.05], [530, 0.9], [537, 0.6], [543, 1]]); o.neck = -0.01 * win(f, 504, 526, 5, 6);
  o.shrug = 0.014 * k1(f, [[522, 0], [528, 1], [537, 1], [540, 0]]); o.arm = 0.05 * win(f, 523, 543, 4, 4); o.armUp = 0.07 * win(f, 536, 543.5, 2, 1.2); o.tuck = k1(f, [[541, 0], [543, 0.5], [549, 0.5], [551, 0.2]]);
  if (f >= 549) { o.arm += 0.045 * Math.exp(-(f - 549) / 6); o.tilt += 0.07 * Math.sin((f - 549) * 0.35) * Math.exp(-(f - 549) / 12); o.pitch = -0.1; }
};

const ending = (o: Act, f: number, bean: boolean) => {
  const s = bean ? 1 : -1; o.p = [o.p[0] + (bean ? 0.02 : 0.015), o.p[1], o.p[2]]; o.hop = 0; o.tuck = 0.8;
  // a look at each other ("you too?"), both to the lens, the joy hops; "tell me": a warm nod down to the comments; 624 BOING: both jump, both heads turn slowly to the crate, hold,
  // then slowly back: worried. Blink.
  const L = bean ? 0 : 1.6;   // PAL is a hair later on everything
  const T = (x: number) => mv(x, 0.42 * s, [[567 + L, 5, 0, 0.1, 0.08], [584 + L, 5, 0.3 * s, 0.05, 0.05], [591 + L, 5, 0, 0.05, 0.05], [606 + L * 1.6, 5, 0.42 * s, 0.05, 0.08], [615 + L, 4.5, 0, 0.05, 0.05], [625.5 + L * 0.6, 5, 0.62, 0.06, 0.05], [633.5 + L * 0.6, 5, 0, 0.03, 0.03]]);
  const hot = f >= 624;
  o.turn = T(f); o.look = [hot ? k1(f, [[624, 0], [625.5, 0.95], [632.5, 0.95], [635, 0]]) : lead(T, f), hot ? k1(f, [[624, 0.03], [626, 0.3], [632.5, 0.3], [635, 0.05]]) : k1(f, [[600, 0.03], [603, 0.75], [608, 0.75], [611, 0.03]])];
  o.pitch = hot ? k1(f, [[626, 0], [630, 0.25], [634, 0.2], [638, 0.05]]) : -0.12 + nod(f, 600 + L, 10, 0.75); o.tilt = s * (k1(f, [[564, 0.02], [573, 0.09], [583, 0.02], [590, 0.03], [598, -0.07], [608, 0.06], [618, 0.05], [624, 0]]) - (hot ? 0.05 * k1(f, [[635, 0], [639, 1]]) : 0));
  o.lean = s * k1(f, [[564, 0], [576, 0.008], [586, 0], [600, -0.015], [612, 0], [623, 0]]) + (hot ? k1(f, [[624, 0], [626, bean ? -0.008 : 0.01], [631, bean ? 0.02 : 0.004], [634, bean ? 0.02 : 0.004], [639, 0]]) : 0);
  o.happy = Math.max(win(f, 570 + L, 579 + L, 2, 2), win(f, 594 + L, 601.5 + L * 0.5, 1.6, 1.6), win(f, 609.5 + L, 615 + L, 1.5, 1.5)); o.wide = hot ? k1(f, [[624, 1], [634, 0.8], [640, 0.6]]) : 0.25 * win(f, 583, 592, 2, 2);
  o.mouth = !hot ? "grin" : f < 632 + L ? "o" : "wobble"; o.mk = !hot ? 1 : f < 632 + L ? k1(f, [[624, 1], [630, 0.45]]) : 0.75; o.brow = hot ? k1(f, [[624, 17], [631, 12], [635, 13], [640, 9]]) : k1(f, [[564, 4], [573, 8], [582, 4], [586, 10], [592, 5], [598, 9], [606, 4]]);
  o.sq = hot ? -0.035 * k1(f, [[633, 0], [639, 1]]) : 0.012 * Math.sin(f * 0.23 + s); o.shrug = hot ? 0.022 * k1(f, [[623.9, 0], [625, 1], [640, 0.6]]) : 0; o.neck = hot ? -0.015 * k1(f, [[632, 0], [638, 1]]) : 0;
  o.lidL = o.lidR = lidEnv(f, BEAT.loopBlink, 2, 3, 2); o.blush = hot ? 0.5 : 0.95;
  hop(o, f, 570 + L, 0.1, 8, 4, 0.14); hop(o, f, 594 + L, 0.07, 7, 3, 0.12); hop(o, f, 624.4 + L * 0.5, bean ? 0.055 : 0.04, 4.5, 0.4, 0.12);
};

const BL: Record<Who, number[]> = { bean: [177, 241, 292, 588, 612], pal: [80, 344, 587, 615] };
const memo = new Map<string, Act>();
/** the staged pose WITHOUT follow-through (f = any frame, wrapped over the loop) */
const raw = (who: Who, f0: number): Act => {
  const f = loopF(Math.round(f0 * 1000) / 1000), key = `${who}|${f.toFixed(3)}`, hit = memo.get(key); if (hit) return hit;
  const o: Act = { ...poseAt(who, f / FPS), ...X0 }, id = shotAt(f).id; o.p = [...o.p] as V3; o.look = [...o.look] as [number, number];
  if (o.on) {
    if (hookSide(f)) hook(o, wrapF(f));
    else if (id === 2) { if (who === "bean") clouds(o, f); else shop(o, f); }
    else if (id === 3) { if (who === "bean") labBean(o, f); else labPal(o, f); }
    else if (id === 4 || id === 5) sleepPal(o, f, id);
    else ending(o, f, who === "bean");
    let b = 0; for (const p of BL[who]) b = Math.max(b, lidEnv(f, p)); if (o.happy < 0.1 && o.wide < 0.7) { o.lidL = Math.max(o.lidL, b); o.lidR = Math.max(o.lidR, b); }
  }
  memo.set(key, o); if (memo.size > 1200) memo.delete(memo.keys().next().value as string);
  return o;
};
/** the head's rough path (m): x sway, y bounce */
const hx = (o: Act) => o.p[0] + 1.28 * o.lean + 0.1 * o.turn + 0.22 * o.tilt, hy = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
export const actAt = (who: Who, t: number): Act => {
  const f = Math.round(t * FPS * 1000) / 1000, o = raw(who, f); if (!o.on) return o;
  // FOLLOW-THROUGH: a damped spring driven by the head's acceleration over the last 12 frames (never across a hard cut)
  const w = f >= BEAT.loopCut ? f - TOTAL : f, c0 = w < SHOT_B ? -12 : Math.max(...CUTS.filter((c) => c <= f)); let sx = 0, sy = 0;
  for (let j = 0; j < 12; j++) {
    if (w - j - 2 < c0) break;
    const a = raw(who, w - j), b = raw(who, w - j - 1), c = raw(who, w - j - 2), e = Math.exp(-j / 3.4) * Math.sin((j + 1) * 0.72); if (!b.on || !c.on) break;
    sx += (hx(a) - 2 * hx(b) + hx(c)) * e; sy += (hy(a) - 2 * hy(b) + hy(c)) * e;
  }
  return { ...o, hl: Math.max(-0.55, Math.min(0.55, -9 * sx)), hy: Math.max(-1, Math.min(1, -7 * sy)) };
};
const SHOT_B = 78;
