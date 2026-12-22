// OWNER: agent c (cast). THE ACTING LAYER of "Egg": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (this file: waist bends, one arm / one brow at a time, extra
// mouths, puffed cheeks, slow blinks, blocking gaps) + a real SPRING follow-through on hair / comb / arms (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the
// head's own acceleration. History stops at a hard cut; THE LOOP seam (808 .. 816 -> 0) runs straight through. Pure function of the frame.
// ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left. Always bent, below the shoulders, beside the body.
import { Pose, Who, MouthK, poseAt, FPS, TOTAL, CUTS, hookSide, wrapF, shotAt, keys, k1, mv, win, jolt, lidEnv, BEAT } from "./story";
export type MouthX = MouthK | "half" | "purse" | "frown";
export type Act = Omit<Pose, "mouth"> & {
  mouth: MouthX; hl: number; hy: number;
  /** waist bend (rad, + = screen-right); extra brow height per side (px; screen left / right eye); worry = the inner brow ends lifted (px); cheek = cheeks full of held breath */
  bend: number; bL: number; bR: number; worry: number; cheek: number; aR: [number, number]; aL: [number, number];
};
const two = (f: number, K: number[][]): { aR: [number, number]; aL: [number, number] } => { const v = keys(f, K); return { aR: [v[0], v[1]], aL: [v[2], v[3]] }; };
/** a slow, judging blink */
const slow = (f: number, p: number) => lidEnv(f, p, 4, 3, 5);
const lids = (o: Act, l: number, r: number) => { o.lidL = Math.max(o.lidL, l); o.lidR = Math.max(o.lidR, r); };

const beanFarm = (o: Act, w: number) => {
  o.bend = mv(w, 0, [[10, 6, -0.045], [31, 6, 0.02], [53, 6, -0.05], [72, 5, -0.035], [93, 5, -0.05], [114, 4, 0.075, 0.2, 0.2], [135, 5, -0.06], [158, 6, -0.055], [186, 7, -0.075], [200, 6, -0.03], [214, 4, 0.06, 0.2, 0.2], [228, 6, 0], [246, 9, 0.085, 0.05, 0.04], [269, 3, -0.03], [296, 3, 0.07, 0.1, 0.25], [343, 6, 0.04], [361, 3, 0.09, 0.1, 0.25], [367, 5, 0.02]]);
  Object.assign(o, two(w, [[-9, 0, 0.01, 0, 0.01], [8, 0.02, 0.03, 0, 0.01], [29, 0, 0.01, 0.02, 0.035], [51, 0.025, 0.04, 0, 0.01], [70, 0, 0, 0, 0], [75, 0.05, 0.07, 0.05, 0.07], [92, 0.035, 0.05, 0.035, 0.05], [97, 0.0, -0.01, 0.03, 0.05], [113, 0, -0.01, 0.02, 0.04], [117, 0.06, 0.09, 0.055, 0.08], [133, 0.04, 0.06, 0.04, 0.06], [139, -0.01, 0.06, 0.04, 0], [157, -0.01, 0.05, 0.03, 0], [163, -0.015, 0.0, -0.015, 0.045],
    [180, 0.02, 0.0, 0, 0.02], [190, 0, -0.01, 0.045, 0.06], [204, 0.01, 0.03, 0.01, 0.03], [217, 0.05, 0.085, 0.05, 0.085], [230, 0, 0, 0.03, 0.05], [244, 0, 0, 0.02, 0.02], [256, 0.01, -0.055, -0.01, -0.045], [268, 0.01, -0.055, -0.01, -0.045], [272, 0.04, 0.05, 0.04, 0.05], [294, 0.01, 0.03, 0.01, 0.03], [299, 0.065, 0.095, 0.065, 0.095], [343, 0.02, 0.05, 0.03, 0.06], [363, 0.065, 0.09, 0.06, 0.085]]));
  o.aR[0] = Math.min(o.aR[0], -0.012);   // (the arm on the hen's side stays close: a clear gap to her wing)
  // CHEER -> DOUBT in five readable steps: 71 full joy | 93 half a smile | 114 startled | 135 worried | 158 SUSPICIOUS (one eye narrowed, one brow up, head tilted)
  if (w >= 93 && w < 114) { o.mouth = "half"; o.mk = 0.7; o.bR = 13 * win(w, 95, 114, 4, 1); o.look = [-0.35, 0.03]; }
  if (w >= 114 && w < 135) { o.mouth = "o"; o.mk = 0.12; o.wide = Math.max(o.wide, 0.95 * win(w, 113, 140, 3, 1)); o.brow = 13; o.shrug += 0.02 * win(w, 114, 130, 2, 8); }
  if (w >= 135 && w < 158) { o.mouth = "wobble"; o.worry = 13 * win(w, 135, 160, 4, 1); o.brow = 6; o.wide = 0.5; o.shrug += 0.02; }
  if (w >= 158 && w < 180) { const k = win(w, 158, 200, 4, 1); o.mouth = "purse"; o.mk = 1; o.lidL = 0.56 * k; o.lidR = 0.1; o.wide = 0.6; o.brow = -15 * k; o.bR = 38 * k; o.tilt = 0.17 * k + 0.012 * Math.sin((w - 158) * 0.3); o.look = [k1(w, [[158, 0], [163, 0.12], [168, 0.12], [171, -0.8], [180, -0.8]]), 0.02]; o.pitch = 0.1; }
  // two clear beats: at each other / at the egg / at each other
  if (w >= 180 && w < 200) { o.mouth = "purse"; o.mk = 1; o.bL = 12 * win(w, 189, 201, 3, 2); }
  if (w >= 200 && w < 214) { o.mouth = "o"; o.mk = 0.05; o.wide = Math.max(o.wide, 0.55); }
  if (w >= 214 && w < 228) { o.worry = 14 * win(w, 214, 240, 3, 1); o.wide = 0.9; }
  if (w >= 228 && w < 246) { o.bR = 10 * win(w, 231, 246, 3, 3); }
  if (w >= 246 && w < 270) { o.mouth = "frown"; o.mk = k1(w, [[246, 0.2], [256, 0.8]]); o.worry = 9 * win(w, 246, 270, 6, 1); }
  if (w >= 270 && w < 296) o.worry = 8 * win(w, 270, 296, 4, 2);
  if (w >= 341) { o.worry = 10 * win(w, 346, 400, 5, 1); o.mk = k1(w, [[341, 0.3], [360, 0.3], [362, 0.9]]); }
};
const henFarm = (o: Act, w: number) => {
  o.bend = mv(w, 0, [[31, 5, -0.05], [53, 5, 0.05], [74, 5, 0], [95, 5, -0.05], [116, 5, 0.06], [142, 5, -0.05], [160, 6, 0.06], [181, 6, 0], [217, 5, -0.1, 0.1, 0.05], [229, 5, 0], [313, 12, -0.13, 0.04, 0.03], [328, 6, 0.0, 0.05, 0.05], [333, 6, 0.07, 0.05, 0.05], [343, 4, -0.09, 0.1, 0.2], [364, 6, 0]]);
  o.bL = 15 * win(w, 97, 113, 2, 1) + 13 * win(w, 191, 203, 2, 2); o.bR = 15 * win(w, 143, 157, 2, 1) + 20 * win(w, 317, 329, 4, 2) + 12 * win(w, 236, 246, 2, 2);
  if (w >= 93 && w < 158) lids(o, slow(w, 105), slow(w, 105));
  // 158: she squints with him, the OTHER eye
  if (w >= 158 && w < 180) { const k = win(w, 160, 200, 5, 1); o.lidL = 0.12; o.lidR = 0.6 * k; o.wide = 0.6; o.brow = -8 * k; o.bL = 24 * k; o.look = [k1(w, [[164, 0], [173, 0], [176, 0.85]]), 0.05]; o.tilt = -0.18 * k; }
  if (w >= 216 && w < 228) { const k = win(w, 217, 240, 3, 1); lids(o, 0.3 * k, 0.45 * k); o.wide = 0.6; }
  // "tired": her lids sink, her head nods ... "switched": a jolt, wide awake
  if (w >= 250 && w < 274) { const k = win(w, 251, 271, 12, 1.5); lids(o, 0.86 * k, 0.8 * k); o.tilt += 0.16 * k; o.pitch += 0.7 * k; o.sq -= 0.05 * k; o.wide = Math.max(o.wide, w >= 270 ? 1 : 0); o.sq += jolt(w, 270, 0.1); }
  // THE SINGLE: she measures her blank egg: stare, squint, one brow, a slow blink at us, cheeks slowly filling
  if (w >= 306 && w < 341) { const k = win(w, 312, 342, 5, 1); o.wide = k1(w, [[306, 1], [313, 0.65], [327, 0.65], [332, 0.9]]); o.lidL = k * k1(w, [[312, 0.35], [328, 0.4], [332, 0.12]]); o.lidR = k * k1(w, [[312, 0.62], [317, 0.62], [321, 0.2], [328, 0.4], [332, 0.12]]); lids(o, lidEnv(w, 330, 3, 1, 3), lidEnv(w, 330, 3, 1, 3)); o.brow = k1(w, [[306, 8], [313, -10], [328, -6], [333, 2]]); o.cheek = win(w, 332, 350, 6, 1); }
};
const palSchool = (o: Act, f: number) => {
  o.bend = mv(f, 0, [[378, 6, -0.05], [391, 6, 0.05], [402, 5, -0.05], [417, 4, 0.06], [429, 4, -0.06], [440, 3, 0.05], [446, 3, -0.05], [450, 3, 0.05], [454, 3, -0.05], [459, 4, 0], [470, 5, -0.05], [479, 4, 0.04], [500, 2, 0]]);
  Object.assign(o, two(f, [[374, 0.02, 0.03, 0.0, 0.01], [392, 0, 0.0, 0.03, 0.05], [408, 0, -0.02, 0, -0.02], [415, 0.055, 0.1, 0.055, 0.1], [422, 0.03, 0.04, 0.02, 0.02], [427, 0.05, 0.09, 0.05, 0.09], [437, 0.01, 0, 0.01, 0.02], [441, 0.05, 0.1, 0.02, 0], [446, 0.02, 0, 0.05, 0.1], [450, 0.05, 0.1, 0.02, 0], [454, 0.02, 0, 0.05, 0.1], [459, 0.02, 0.02, 0.02, 0.02], [470, 0, -0.01, 0.03, 0.04], [481, -0.01, -0.03, -0.01, -0.03], [488, 0.065, 0.1, 0.065, 0.1], [499, 0.065, 0.1, 0.065, 0.1], [501, 0.05, 0.12, 0.05, 0.12], [504, 0.0, -0.05, 0.0, -0.05], [524, 0, -0.03, 0, -0.03], [533, 0.03, 0.04, 0.03, 0.04]]));
  // 488 the joy gets STUCK on his face in mid-air; 499 he drops, and it falls off: deadpan
  if (f >= 482 && f < 484) o.sq = f < 483 ? -0.01 : 0.07;   // (the take-off unfolds over three frames)
  if (f >= 482 && f < 500) { o.mouth = "grin"; o.mk = 0.75; o.happy = 0; }
  if (f >= 500 && f < 509) { o.mouth = "flat"; o.mk = 0.1; lids(o, 0.42 * win(f, 500, 530, 3, 1), 0.42 * win(f, 500, 530, 3, 1)); o.wide = 0.5; o.brow = -1; }
  if (f >= 509) { o.wide = Math.max(o.wide, k1(f, [[509, 0.5], [520, 0.75], [533, 1]])); o.lidL = Math.max(o.lidL, 0.3 * (1 - win(f, 516, 600, 8, 1))); o.lidR = Math.max(o.lidR, 0.3 * (1 - win(f, 516, 600, 8, 1))); o.look = [k1(f, [[512, 0], [515, -0.6], [520, -0.6], [523, 0.6], [528, 0.6], [532, 0]]), 0.03]; o.worry = k1(f, [[518, 0], [532, 14]]); o.bL = 10 * win(f, 512, 522, 3, 3); o.tilt += k1(f, [[509, 0], [515, 0.06], [523, -0.05], [532, 0]]); }
};
const beanSchool = (o: Act, f: number) => {
  o.bend = mv(f, 0, [[380, 5, 0.05], [392, 6, 0.07], [406, 5, 0], [417, 4, -0.03], [430, 5, 0.05], [441, 4, -0.02], [450, 4, -0.04], [458, 4, -0.055]]);
  Object.assign(o, two(f, [[374, 0.01, 0.02, 0, 0], [383, 0.05, 0.07, 0.04, 0.05], [394, 0, -0.01, 0.0, 0.03], [413, 0, 0, 0, 0], [418, 0.05, 0.08, 0.03, 0.05], [430, 0.01, 0.0, 0.03, 0.05], [440, 0, 0, 0, 0], [446, 0.04, 0.05, 0.02, 0.08], [458, 0.06, 0.1, 0.0, 0.11]]));
  if (f >= 408 && f < 416) { o.mouth = "smile"; o.mk = 0.5; o.bR = 10 * win(f, 409, 417, 3, 1); }
  if (f >= 441) { o.mouth = f < 449 ? "half" : "o"; o.mk = f < 449 ? 0.5 : k1(f, [[449, 0.1], [458, 0.7]]); o.worry = 12 * win(f, 446, 480, 5, 1); o.shrug += 0.03 * win(f, 448, 480, 8, 1); }
};
const henSchool = (o: Act, f: number) => {
  o.bend = mv(f, 0, [[393, 6, -0.07], [413, 5, 0.06], [431, 5, -0.06], [442, 4, 0.06], [450, 4, -0.06], [459, 5, 0], [489, 6, 0.09, 0.05, 0.05], [502, 5, 0], [538, 6, -0.08], [549, 6, 0.08], [557, 4, 0]]);
  o.bL = 15 * win(f, 397, 408, 3, 2) + 12 * win(f, 420, 428, 2, 2); o.bR = 20 * win(f, 490, 503, 3, 2); lids(o, slow(f, 384), slow(f, 384));
  if (f >= 466 && f < 509) lids(o, Math.max(slow(f, 477), slow(f, 503), 0.3 * win(f, 490, 501, 3, 2)), Math.max(slow(f, 477), slow(f, 503)));   // (deadpan: she watches him hang there, one brow up ... and blinks)
};
const hill = (who: Who, o: Act, f: number) => {
  if (f < 584) { if (who === "hen") { o.bR = 14 * win(f, 568, 573, 2, 1); o.cheek = 0.6 * win(f, 568, 574, 2, 2); } return; }
  if (who === "bean") {
    o.bend = mv(f, 0, [[610, 4, 0.05], [620, 3, -0.05, 0.1, 0.25], [633, 6, 0], [643, 5, -0.05], [651, 5, 0.05], [660, 6, 0], [698, 4, 0.05], [707, 4, -0.05], [715, 5, 0]]);
    Object.assign(o, two(f, [[604, 0.0, 0.0, 0.0, 0.0], [612, 0.02, 0.06, 0.02, 0.06], [619, 0, 0.02, 0, 0.02], [623, 0.05, 0.1, 0.03, 0.1], [634, 0, 0, 0, 0.02], [650, 0, 0.05, 0, 0], [664, 0, 0, 0, 0.05], [670, 0, 0.02, 0, 0.02], [696, 0, 0.02, 0, 0.02], [700, 0.035, 0.1, 0.035, 0.1], [709, 0.0, 0.05, 0.0, 0.05], [714, 0.035, 0.1, 0.035, 0.1]]));
    if (f >= 611 && f < 632) o.worry = 10 * win(f, 620, 634, 2, 6);
    if (f >= 641 && f < 668) { o.mouth = f < 650 ? "grin" : f < 659 ? "half" : "o"; o.mk = f < 659 ? 0.6 : 0.2; o.bR = 12 * win(f, 650, 660, 3, 3); }
  } else if (who === "pal") {
    o.bend = mv(f, 0, [[606, 5, -0.03], [613, 4, 0.03], [621, 3, 0.02, 0.1, 0.25], [634, 6, -0.02], [645, 4, 0.015], [651, 4, -0.05], [657, 4, 0.015], [663, 4, 0], [699, 4, 0.06], [708, 4, 0], [714, 5, 0.04]]);
    Object.assign(o, two(f, [[604, 0, 0.03, 0.01, 0.05], [613, 0, 0.0, 0.0, 0.0], [624, 0.02, 0.09, 0.05, 0.1], [636, 0, 0, 0.02, 0.04], [646, 0, 0.06, 0, 0], [652, 0, 0, 0.02, 0.06], [658, 0, 0.06, 0, 0], [670, 0, 0.02, 0, 0.02], [697, 0, 0.02, 0, 0.02], [702, 0.035, 0.1, 0.035, 0.1], [711, 0, 0.04, 0, 0.04], [716, 0.035, 0.1, 0.035, 0.1]]));
    if (f >= 611 && f < 620) { o.mouth = "smile"; o.mk = 0.7; }
    if (f >= 641 && f < 668) { o.happy = Math.max(o.happy, win(f, 650, 657)); o.bL = 11 * win(f, 657, 668, 3, 1); }
  } else {
    o.bend = mv(f, 0, [[612, 6, 0.05], [622, 3, -0.06, 0.1, 0.2], [636, 6, 0], [645, 5, -0.05], [653, 5, 0.05], [662, 5, 0], [699, 4, -0.07], [709, 4, 0], [715, 4, -0.05]]);
    o.bR = 16 * win(f, 627, 640, 3, 2); lids(o, slow(f, 635) + 0, slow(f, 635)); o.bL = 14 * win(f, 648, 660, 3, 3) + 10 * win(f, 686, 691, 2, 1);
  }
  // 668-697 THE HELD BREATH: full cheeks, pressed lips; nothing else moves
  o.cheek = win(f, 666, 698, 4, 2); if (f >= 668 && f < 697 && who !== "hen") { o.mouth = "purse"; o.mk = 0.3; }
  // the thuds 709 / 715: everybody ducks
  if (f >= 697) { o.shrug += 0.035 * win(f, 698, 730, 3, 1); o.sq -= 0.025 * win(f, 707, 713, 2, 3); o.worry = 14 * win(f, 698, 730, 3, 1); if (who === "pal" && f < 703) o.cheek = win(f, 690, 704, 1, 3); }
};
const ending = (who: Who, o: Act, f: number) => {
  if (who === "bean") {
    o.bend = mv(f, 0, [[731, 5, -0.04], [744, 5, 0.05], [756, 4, -0.04], [768, 5, 0.04], [777, 5, 0], [790, 4, 0.05, 0.1, 0.2], [795, 6, -0.05], [803, 5, 0]]);
    Object.assign(o, two(f, [[721, 0, 0, 0, 0], [732, 0.02, 0.08, 0.0, 0.08], [742, 0, 0.0, 0, 0.03], [749, 0, 0, 0, 0], [757, 0.01, 0.07, 0, 0.02], [768, 0, 0, 0, 0.04], [788, 0, 0, 0, 0], [791, 0.03, 0.09, 0.05, 0.1], [801, 0, 0.02, 0, 0.02]]));
    o.aR[0] = Math.min(o.aR[0], 0);
    if (f >= 744 && f < 755) { o.mouth = "smile"; o.mk = 0.9; o.bL = 9 * win(f, 745, 757, 3, 2); }
    if (f >= 789 && f < 801) { o.mk = 0.15; o.wide = win(f, 789, 806, 2, 4); }
    if (f >= 801 && f < 808) { o.mouth = "half"; o.mk = 0.8; o.bR = 12 * win(f, 800, 812, 3, 1); }
  } else if (who === "pal") {
    o.bend = mv(f, 0, [[733, 5, 0.01], [745, 5, -0.05], [758, 4, 0.01], [770, 5, -0.02]]);
    Object.assign(o, two(f, [[721, 0, 0.02, 0, 0], [734, 0, 0.07, 0.02, 0.08], [745, 0, 0, 0, 0], [759, 0, 0.02, 0.02, 0.08], [770, 0, 0.02, 0, 0]]));
    if (f >= 742 && f < 755) { o.mouth = "smile"; o.mk = 0.8; }
  } else {
    // deadpan between two grinning boys; THE STRAIN (784-789): low, wide, eyes squeezed shut, cheeks full; POP; the stare; one brow at us
    o.bend = mv(f, 0, [[734, 5, 0.05], [747, 5, -0.05], [759, 5, 0], [791, 6, -0.12, 0.05, 0.05], [800, 6, 0.03, 0.05, 0.08]]);
    o.bR = 17 * win(f, 740, 751, 3, 2) + 20 * win(f, 802, 812, 2, 1); lids(o, slow(f, 764), slow(f, 764)); if (f > 784) o.happy = 0;
    const st = f >= 784 && f < 789.5 ? win(f, 783, 789.5, 2, 1) : 0;
    if (f >= 784 && f < 790) { o.cheek = st; lids(o, 0.92 * st, 0.92 * st); o.brow = -14 * st; o.puffed = 0.6 * st; o.sq -= 0.07 * st; o.lean += 0.022 * st * Math.sin((f - 784) * 2.4); }
    if (f >= 784 && f < 789.5) o.sq = Math.max(-0.16, o.sq); else if (f >= 789.5) o.sq = Math.max(-0.1, o.sq);   // (round and fat, never a pancake; her wing keeps off BEAN)
    if (f >= 790 && f < 801) { o.wide = 1; o.lidL = 0; o.lidR = 0; }
  }
};
const base = (who: Who, t: number): Act => {
  const q = poseAt(who, t), o: Act = { ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, bend: 0, bL: 0, bR: 0, worry: 0, cheek: 0, aR: [0, 0], aL: [0, 0] };
  if (!o.on) return o;
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id, w = hookSide(f) && f >= BEAT.loopCut ? wrapF(f) : f;
  if (hookSide(f) || id === 2) (who === "bean" ? beanFarm : henFarm)(o, w);
  else if (id === 3) (who === "bean" ? beanSchool : who === "pal" ? palSchool : henSchool)(o, f);
  else if (id === 4) hill(who, o, f);
  else ending(who, o, f);
  return o;
};
const HX = (o: Act) => o.p[0] + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, seam = hookSide(f), w = seam ? wrapF(f) : f, c0 = seam ? Math.max(-9, ...CUTS.filter((c) => c <= w)) : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6));
    const P = (g: number) => base(who, ((g + TOTAL) % TOTAL) / FPS); let sx = 0, sy = 0;
    for (let i = 0; i < 9; i++) { const g = w - i; if (g - 2 < c0) break; const a = P(g), b = P(g - 1), c = P(g - 2); if (!a.on || !b.on || !c.on) break; const e = Math.exp(-i / 3.2) * Math.cos(i * 0.8); sx += (HX(a) - 2 * HX(b) + HX(c)) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
    out = { ...o, hl: Math.max(-0.5, Math.min(0.5, -9 * sx)), hy: Math.max(-1, Math.min(1, -7 * sy)) };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
