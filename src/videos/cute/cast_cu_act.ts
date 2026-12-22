// OWNER: agent c (cast). THE ACTING LAYER of "Cute": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (this file: standing room, waist bends, shoulders, one arm / one
// brow at a time, extra mouths, the chick's waddle + flippers) + a real SPRING follow-through on hair / fluff / arms (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by
// the head's own acceleration. History stops at a hard cut; THE LOOP seam (778 .. 786 -> 0) runs straight through. Pure function of the frame.
// ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left. Always bent, below the shoulders, beside the body. (The chick: aR / aL [1] = how far a flipper lifts, 0..1.)
import { Pose, Who, MouthK, poseAt, FPS, TOTAL, CUTS, BEAT, hookSide, wrapF, mv, win, k1, jolt, lidEnv, clamp01, puffAt, ROOM } from "./story";
export type MouthX = MouthK | "half" | "purse" | "frown";
export type Act = Omit<Pose, "mouth"> & {
  mouth: MouthX; hl: number; hy: number;
  /** waist bend (rad, + = screen-right); extra brow height per side (px; screen left / right eye); worry = the inner brow ends lifted (px); cheek = cheeks full of held breath;
   *  squint = the lower lids pushed up by the cheeks (0..1) */
  bend: number; bL: number; bR: number; worry: number; cheek: number; squint: number; aR: [number, number]; aL: [number, number];
};
/** STANDING ROOM: BEAN + PAL stand a little further out than story's marks, so the chick has clear air round it. 0 where the lens is locked on BEAN's forehead (the dive in / out) or he is alone */
const roomX = (who: Who, w: number) => (who === "pal" ? (w >= 605 && w < 752 ? -0.015 : 0) : who !== "bean" ? 0 : w < 33 ? 0.07 : w < 70 ? 0.15 : w < 109 ? 0.07 : w < 126 ? 0.07 : w < 147 ? 0 : w < 230 ? 0.09 : w < 269 ? 0.13 : w < 307 ? 0.08 : w < 342 ? 0.1 : w < 605 ? 0 : w < 752 ? 0.015 : 0.05);
/** a soft waddle: the weight goes left, right, left ... and settles (k = rad) */
const waddle = (w: number, f0: number, k: number, n = 14) => (w < f0 || w > f0 + n + 6 ? 0 : k * Math.sin((w - f0) * 0.78) * (1 - clamp01((w - f0) / (n + 6))) * clamp01((w - f0) / 2));
/** a small nod: down and back */
const nod = (w: number, f0: number, n = 8) => (w < f0 || w > f0 + n ? 0 : Math.sin((Math.PI * (w - f0)) / n));

const chickPlay = (o: Act, w: number) => {
  if (w < 349 || w >= 605) {
    // it waddles a little on every turn; the flippers balance
    for (const [f0, k] of [[79, 0.055], [95, 0.05], [186, 0.03], [238, 0.05], [277, 0.045], [607, 0.05], [621, 0.05], [647, 0.06], [657, 0.05], [699, 0.05], [711, 0.055], [753, 0.05]]) { const v = waddle(w, f0, k); o.lean += v; o.aR[1] += 6 * Math.max(0, -v); o.aL[1] += 6 * Math.max(0, v); }
    // the tilt 20: a wind-up the other way, then the whole ball leans into it
    o.lean += mv(w, 0, [[18, 8, 0.05, 0.3, 0.15], [34, 8, 0]]); o.bL += 0;
    // the tiny sneeze: a held breath (it swells, 38-42), the "tchi" (43), flippers out, a dazed little sway after the plop
    o.puffed = Math.max(o.puffed, 0.8 * win(w, 37, 45, 4, 2)); o.sq += 0.07 * win(w, 37, 43.4, 4, 0.8); const fl = win(w, 43, 54, 1, 3); o.aR[1] += 0.55 * fl; o.aL[1] += 0.55 * fl; o.lean += waddle(w, 53, 0.05, 12); if (w >= 52 && w < 60) o.lidL = o.lidR = Math.max(o.lidL, lidEnv(w, 54, 2, 1, 2));
    // falls on its bottom (200-206): the flippers fly out, one surprised look, then it is simply content
    const s1 = win(w, 200, 211, 2, 5); o.aR[1] += 0.7 * s1; o.aL[1] += 0.7 * s1; o.spark = Math.max(o.spark, win(w, 205, 216, 2, 4)); o.aR[1] += 0.35 * win(w, 216, 222, 1.5, 2); o.aL[1] += 0.35 * win(w, 216, 222, 1.5, 2);
    // the snuggle 307-342: a deep small breath; everything gets rounder and slower
    if (w >= 306 && w < 342) o.sq += 0.018 * Math.sin((w - 306) * 0.17) - 0.05 * win(w, 311, 322, 5, 6);
  }
  if (w >= 605 && w < 684) {   // the two huge words behind it: a start on CUTE, then: not impressed
    o.puffed = Math.max(o.puffed, win(w, 645, 654, 1, 5)); o.aR[1] += 0.45 * win(w, 645, 652, 1, 4); o.aL[1] += 0.45 * win(w, 645, 652, 1, 4); o.spark = Math.max(o.spark, 0.9 * win(w, 612, 640, 5, 4)); o.tilt += 0.09 * win(w, 664, 683, 5, 0.01);
  }
  if (w >= 752 && w < 778) {   // THE LAST LAUGH: it sees him, eyes grow, a breath in, then the whole ball clenches
    const c = clamp01((w - 757) / 7); o.squint = c; o.sq += 0.05 * win(w, 758, 764, 4, 1) - 0.035 * win(w, 764, 778, 2, 0.01); o.aR[1] += 0.5 * win(w, 763, 778, 2, 0.01); o.aL[1] += 0.5 * win(w, 763, 778, 2, 0.01); o.turn *= 0.42; o.look = [o.look[0], o.look[1] * (1 - 0.5 * c)];
  }
};

/** BEAN on the ice: FIVE clear steps of pressure (70 a smile that gets too big, 82 breath held + cheeks, 98 the first clench, 126 the full clench, 214 the kettle), each with a wind-up + a settle */
const beanIce = (o: Act, w: number) => {
  o.bend = mv(w, 0, [[2, 6, -0.03], [44, 6, -0.06], [71, 6, 0.02], [84, 5, 0.05], [98, 4, -0.02], [127, 4, 0], [187, 6, -0.05], [212, 4, 0.03, 0.4], [232, 8, 0], [272, 10, -0.07, 0.05, 0.04], [308, 10, -0.06], [342, 1, 0], [598, 6, -0.03]]);
  // THE HOOK: he melts: a slow sink on the tilt, a jump of joy on the sneeze
  if (w < 70) { o.shrug += 0.03 * win(w, 20, 34, 5, 6) + 0.045 * win(w, 43, 62, 2, 8); o.sq += -0.035 * win(w, 20, 33, 5, 4) + 0.05 * win(w, 42, 47, 2, 2); o.worry = 10 * win(w, 20, 34, 4, 5) + 8 * win(w, 44, 66, 2, 6); o.press = Math.max(o.press, 0.24 * win(w, 44, 70, 3, 0.01)); }
  if (w >= 70 && w < 230) {
    const p = o.press, hold = win(w, 82, 98.5, 3, 1);
    o.brow = k1(w, [[70, 9], [76, 14], [82, 15], [98, 10], [126, 9], [146, 13], [185, 9], [206, 7], [214, 19], [230, 17]]); o.worry = k1(w, [[70, 0], [78, 4], [84, 17], [98, 13], [126, 15], [146, 17], [185, 14], [206, 12], [215, 21], [230, 20]]);   // (the brows go UP: "aww", never cross)
    if (w < 82) { o.mouth = "grin"; o.mk = 0.6 + 0.4 * clamp01((w - 71) / 6); }
    if (w >= 82 && w < 98) { o.mouth = "purse"; o.mk = 0.5 + 0.5 * Math.sin(w * 1.1) ** 2; }
    if (w >= 98 && w < 126) { o.mouth = "teeth"; o.mk = 0.12 + 0.3 * clamp01((w - 98) / 5) + 0.1 * clamp01((w - 118) / 8); }
    if (w >= 126) o.mk = w < 212 ? 0.85 : 1;
    o.cheek = Math.max(1.15 * hold, 0.25 * win(w, 214, 230, 2, 0.01)) ; o.squint = k1(w, [[80, 0], [86, 0.25], [98, 0.35], [103, 0.6], [120, 0.55], [126, 0.35], [130, 0.95], [146, 1], [185, 0.75], [190, 0.35], [206, 0.55], [212, 0.9], [215, 0.25], [230, 0.2]]);
    // the whole body: he swells with the held breath, is pressed flat by each clench, then rises onto his toes at 214
    o.sq += 0.045 * hold - 0.04 * win(w, 99, 126, 3, 4) + 0.05 * win(w, 119, 126.5, 5, 0.8) - 0.045 * win(w, 127, 147, 3, 0.01) - 0.03 * win(w, 186, 213, 4, 1) - 0.06 * win(w, 209, 214.5, 3, 0.8) + 0.03 * win(w, 215, 230, 3, 0.01);
    const k = win(w, 82, 230, 14, 0.01), b = win(w, 213, 230, 2, 0.01); o.shrug += 0.03 * win(w, 98, 230, 3, 0.01) + 0.02 * win(w, 126, 147, 2, 0.01) + 0.03 * b; o.aR = [0, 0.02 * k + 0.03 * b]; o.aL = [0.012 * k + 0.02 * b, 0.02 * k + 0.05 * b];
    o.sq = Math.max(-0.15, Math.min(0.08, o.sq)); o.blush = 0.7 + 0.2 * p;
  }
  if (w >= 230 && w < 269) {   // THE PRESSURE LEAVES: a last puff, the shoulders fall, one long breath out, blinking at himself: "weird"
    o.sq += 0.05 * win(w, 230, 236, 0.01, 4) - 0.075 * win(w, 235, 258, 6, 12); o.shrug += k1(w, [[230, 0.05], [234, 0.055], [244, -0.018], [262, 0]]); o.cheek = k1(w, [[230, 0.8], [236, 0.7], [246, 0]]); o.squint = k1(w, [[230, 0.2], [238, 0]]);
    o.mouth = w < 246 ? "o" : w < 256 ? "flat" : "half"; o.mk = w < 246 ? 0.35 : w < 256 ? 0.5 : 0.6; o.worry = k1(w, [[230, 18], [250, 8], [262, 2]]); o.bL = 9 * win(w, 250, 269, 4, 0.01); o.tilt += 0.06 * win(w, 250, 269, 5, 0.01); o.aL = [0.02 * win(w, 230, 240, 0.01, 6), 0.03 * win(w, 230, 240, 0.01, 6)];
  }
  if (w >= 269 && w < 342) {   // TENDER: small, warm, honest
    o.worry = k1(w, [[269, 4], [276, 12], [302, 11], [310, 6]]); o.sq -= 0.03 * win(w, 272, 306, 8, 10); o.shrug -= 0.012 * win(w, 272, 342, 8, 0.01); o.mouth = w < 304 ? "smile" : "smile"; o.mk = k1(w, [[269, 0.3], [288, 0.35], [300, 0.7], [342, 0.8]]); o.blush = 0.8;
    if (w >= 307) { o.squint = 0.35; o.look = [-0.7, 0.75]; o.wide = 0.05; if (w > 322) o.happy = Math.max(o.happy, win(w, 322, 342, 4, 0.01)); }
  }
  if (w >= 342 && w < 349) o.squint = 0;
  if (w >= 590 && w < 605) { o.shrug += 0.03 * win(w, 590, 596, 0.01, 5); o.sq -= 0.04 * win(w, 594, 605, 4, 0.01); o.squint = 0.3; }
};

/** THE OPERATORS: PAL (left) follows BEAN 2-3 frames later until the hop; then he is the one who acts */
const crew = (who: Who, o: Act, f: number) => {
  const bean = who === "bean", s = bean ? -1 : 1, g = f - (bean ? 0 : 2.5);   // s = toward the other one
  // (a step nearer the lens than story's marks: the boots clear the button's broad step; PAL starts his run-up a little further in)
  o.p[2] += bean ? 0.12 : 0.12 * (1 - clamp01((f - 527) / 7)); if (f >= 500) o.p[0] += bean ? -0.09 : 0.07 * (1 - clamp01((f - 527) / 8));
  o.bend = s * mv(g, 0, [[351, 6, 0.05], [358, 6, -0.02], [366, 5, 0.01], [376, 6, 0.04], [388, 6, 0.06], [402, 6, 0.01], [412, 5, 0.03], [421, 4, -0.09], [434, 5, 0.05], [447, 4, 0], [460, 6, 0.06], [476, 6, 0.075], [500, 5, 0.02]]);
  // the first look: proud, a bounce on the toes, a nod to each other
  o.sq += -0.05 * nod(g, 352, 6) + 0.045 * nod(g, 357, 6) - 0.03 * win(g, 365, 370, 2, 2) + 0.05 * win(g, 368, 376, 2, 5); o.pitch += 0.5 * nod(g, 357, 7);
  if (f < 365) { o.squint = 0.4; o.shrug += 0.012 * win(g, 351, 364, 3, 2); }
  // the pour: a start with raised shoulders; then they ride the sea, cheeks round with joy that gets too much
  o.shrug += 0.03 * win(g, 366, 374, 1.5, 4); if (f >= 386 && f < 410) { o.squint = 0.7; o.press = Math.max(o.press, 0.4); o.worry = 9; } if (f >= 410 && f < 421) { o.mouth = "teeth"; o.mk = 0.5; o.squint = 0.3; o.worry = 16; o.press = Math.max(o.press, 0.55); o.shrug += 0.02; o.sq -= 0.06 * win(f, 414, 421.5, 5, 0.8); }
  // the overload: flung up, arms float, a soft double landing
  if (f >= 421 && f < 457) { o.press = 0.1; o.tuck = Math.max(o.tuck, win(f, 425, 446, 4, 3)); o.worry = 14; o.sq += 0.04 * win(f, 424, 446, 3, 4); if (f >= 449) { o.mouth = "flat"; o.mk = 0.4; } }
  // the look: at each other (457), a helpless shrug each, one after the other; then both bend to the button
  if (f >= 457 && f < 500) { o.press = 0.12; o.shrug += 0.045 * win(f, bean ? 463 : 468, bean ? 473 : 478, 3, 4); o.sq += -0.04 * win(f, bean ? 460 : 465, bean ? 465 : 470, 3, 2) - 0.045 * win(g, 477, 496, 5, 8); o.worry = bean ? 12 : 6; o.mouth = f < 478 ? (bean ? "purse" : "flat") : "o"; o.mk = f < 478 ? 0.8 : 0.35; if (!bean) o.bR = 9 * win(f, 466, 480, 3, 4); }
  if (f >= 500 && f < 543) {
    o.press = 0.1;
    if (bean) { // he shrinks back: "are you sure?"; ducks on the thump
      o.mouth = f < 527 ? "wobble" : "o"; o.mk = f < 527 ? 0.7 : 0.5; o.worry = 16; o.shrug += 0.03 * win(f, 503, 543, 5, 0.01); o.bend += 0.045 * win(f, 520, 543, 5, 0.01); o.wide = Math.max(o.wide, k1(f, [[520, 0.5], [528, 0.95]])); o.sq += -0.05 * win(f, 520, 527, 5, 2) + 0.05 * win(f, 528, 535, 2, 1) + jolt(f, BEAT.press + 1, 0.13, 3.4);
    } else {    // one determined nod, a DEEP crouch, up, both feet on the dome
      o.sq += -0.04 * nod(f, 503, 7) - 0.12 * win(f, 517, 527.6, 7, 0.9) ; o.pitch += 0.6 * nod(f, 503, 8) + 0.3 * win(f, 517, 527, 5, 1); o.shrug += -0.025 * win(f, 518, 527, 5, 1) + 0.035 * win(f, 528, 536, 2, 2); o.tuck = win(f, 528, 535, 2, 2);
      o.mouth = f < 517 ? "flat" : f < 527 ? "purse" : f < 537 ? "o" : "half"; o.mk = f < 517 ? 0.7 : f < 527 ? 0.9 : f < 537 ? 0.4 : 1; o.brow = k1(f, [[500, 4], [506, -3], [526, -4], [529, 12], [537, 10]]); if (f < 527) { o.squint = 0.3 * win(f, 503, 527, 4, 1); o.wide = 0.25; }
      if (f >= 527) { o.sq = Math.max(-0.2, Math.min(0.035, o.sq)); o.hop *= 0.7; } const u = win(f, 527, 540, 2, 5); o.aR = [0.02 * u, 0.045 * u]; o.aL = [0.02 * u, 0.045 * u];
    }
  }
  if (f >= 537 && f < 565) { // the tiny puff: both follow it with the whole head; PAL is proud first
    const u = clamp01((f - 545) / 4), x = (puffAt(Math.min(f, 561)).p[0] - o.p[0]) * 0.55, tx = Math.max(-0.6, Math.min(0.6, x)); void ROOM; o.turn += (tx - o.turn) * 0.7 * u; o.look = [o.look[0] + (Math.max(-1, Math.min(1, x * 1.8)) - o.look[0]) * u, o.look[1]]; o.press = 0.08; o.tilt += 0.06 * tx * u; o.sq += 0.03 * win(f, 548, 562, 4, 2) - 0.045 * win(f, 562, 565.5, 1, 0.5); o.wide = Math.max(o.wide, 0.9 * win(f, 543, 563, 2, 2)); if (f > 546 && f < 563) o.lidL = o.lidR = 0;
    if (f >= 543) { o.mouth = "o"; o.mk = 0.3; }
  }
  if (f >= 565 && f < 590) { // THE SIGH: the breath in lifts everything (565-571), then the whole body goes soft
    const b = bean ? f : f - 1.5; o.press = 0; o.cheek = 0.55 * win(b, 566, 577, 4, 5); o.shrug += k1(b, [[565, 0], [571, 0.06], [580, -0.022], [588, -0.012]]); o.sq += 0.05 * win(b, 566, 575, 4, 4) - 0.045 * win(b, 575, 590, 5, 0.01); o.mouth = b < 571 ? "purse" : b < 578 ? "o" : "smile"; o.mk = b < 571 ? 0.4 : b < 578 ? 0.3 : 0.9; o.worry = 9 * win(b, 568, 590, 4, 0.01); o.bend += s * 0.035 * win(b, 575, 590, 5, 0.01);
  }
  o.sq = Math.max(-0.24, Math.min(0.055, o.sq));   // (never a tall thin stretch: the trousers stay chunky)
};
const trioPlay = (who: Who, o: Act, f: number) => {
  const bean = who === "bean", s = bean ? -1 : 1;
  o.bend = bean ? mv(f, 0, [[608, 6, -0.03], [622, 6, 0.04], [646, 4, 0.015], [664, 6, 0], [690, 6, -0.03], [712, 6, 0.03], [724, 5, -0.03], [754, 6, -0.05], [765, 3, 0.05], [771, 5, 0.03]]) : mv(f, 0, [[612, 6, -0.03], [624, 6, 0.03], [647, 4, -0.015], [664, 6, 0], [692, 6, 0.03], [714, 6, -0.03], [726, 5, 0.03]]);
  if (f < 684) { if (!bean && f > 607 && f < 618) o.lidL = o.lidR = 0; o.squint = 0.6 * win(f, 632, 645, 3, 1) + 0.6 * win(f, 662, 684, 3, 0.01); o.worry = 8 * win(f, 607, 630, 3, 6); o.shrug += 0.035 * win(f, 645, 660, 1.5, 6) + 0.02 * win(f, bean ? 612 : 615, 634, 5, 6); o.sq += 0.03 * win(f, 610, 634, 5, 6); const u = win(f, 645, 660, 2, 5); o.aL = [0.02 * u, 0.04 * u]; o.aR = [0.02 * u, 0.04 * u]; return; }
  if (f < 752) { const L = bean ? 0 : 1.5; o.squint = 0.5; o.shrug += 0.03 * win(f, 704 + L, 716 + L, 3, 5) + 0.02 * win(f, 738 + L, 748, 3, 3); o.sq += -0.035 * nod(f - L, 704, 9) - 0.03 * nod(f - L, 738, 8); o.bR += bean ? 0 : 7 * win(f, 710, 722, 3, 3); o.bL += bean ? 7 * win(f, 708, 720, 3, 3) : 0; o.blush = 0.9; void s; return; }
  // THE LAST LAUGH: he smiles down, sees the face, a double take (leans back, eyes round), then looks at us, helpless
  o.squint = 0.4 * win(f, 752, 763, 0.01, 2); o.press = Math.min(o.press, 0.14); o.shrug += 0.045 * win(f, 765, 778, 2, 0.01); o.sq += 0.05 * win(f, 764, 769, 1.5, 3); o.worry = 14 * win(f, 765, 778, 2, 0.01); o.lean += 0.008 * win(f, 765, 778, 3, 3); o.tilt += 0.09 * win(f, 771, 778, 3, 0.01); if (f >= 772) { o.mouth = "wobble"; o.mk = 1; o.wide = 0.75; o.press = Math.max(o.press, 0.3 * clamp01((f - 771) / 4)); } if (f >= 757) o.lidL = o.lidR = 0;
};
const perform = (who: Who, o: Act, w: number, f: number) => {
  o.p[0] += roomX(who, w);
  if (who === "chick") { if (o.costume === "chick" && o.size === 1) chickPlay(o, w); return; }
  if (f >= 349 && f < 590) crew(who, o, f); else if (f >= 605 && f < 778) trioPlay(who, o, f); else beanIce(o, w);
};
const base = (who: Who, t: number): Act => {
  const q = poseAt(who, t), o: Act = { ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, bend: 0, bL: 0, bR: 0, worry: 0, cheek: 0, squint: 0, aR: [0, 0], aL: [0, 0] };
  if (!o.on) return o;
  const f = Math.round(t * FPS * 1000) / 1000; perform(who, o, hookSide(f) ? wrapF(f) : f, f); return o;
};
/** (342 = the jump of the dive, under the iris) */
const STOPS = [...CUTS, 342];
const HX = (o: Act) => o.p[0] + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
const CX = (o: Act) => o.p[0] + 0.5 * o.lean + 0.07 * o.turn + 0.2 * o.tilt, CYy = (o: Act) => o.p[1] / o.size + o.hop + 0.5 * o.sq;
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, seam = hookSide(f), w = seam ? wrapF(f) : f, c0 = seam ? Math.max(-9, ...STOPS.filter((c) => c <= w)) : Math.max(0, ...STOPS.filter((c) => c <= f + 1e-6)), ch = who === "chick", X = ch ? CX : HX, Y = ch ? CYy : HY;
    // (the chick's down is heavier and slower than hair: a longer, bigger ring-out)
    const P = (g: number) => base(who, ((g + TOTAL) % TOTAL) / FPS), dec = ch ? 4.2 : 3.2, om = ch ? 0.72 : 0.8; let sx = 0, sy = 0;
    for (let i = 0; i < 12; i++) { const g = w - i; if (g - 2 < c0) break; const a = P(g), b = P(g - 1), c = P(g - 2); if (!a.on || !b.on || !c.on) break; const e = Math.exp(-i / dec) * Math.cos(i * om); sx += (X(a) - 2 * X(b) + X(c)) * e; sy += (Y(a) - 2 * Y(b) + Y(c)) * e; }
    const kx = ch ? 14 : 9, ky = ch ? 11 : 7; out = { ...o, hl: Math.max(-0.5, Math.min(0.5, -kx * sx)), hy: Math.max(-1, Math.min(1, -ky * sy)) };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
