// OWNER: agent c (cast). THE ACTING LAYER of "Lost": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (this file: the march on really PLANTED feet, waist bends, one
// arm / one brow at a time, slow blinks, the owl's four stages of tired) + a real SPRING follow-through on hair / tufts / arms (hl = sideways swing, rad; hy = flattened / flying up,
// -1..1), driven by the head's own acceleration. History stops at a hard cut; THE LOOP seam (817 -> 0) runs straight through. Pure function of the frame.
// ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left. Always bent, below the shoulders, beside the body; hugR / hugL 0..1 = that arm lies close at the body (gaps).
import { Pose, Who, MouthK, Walk, WALKS, poseAt, walkOf, walkS, bodyS, leapOf, plantS, STEPS, pathAt, camAt, FPS, TOTAL, CUTS, BEAT, BEAT_P, hookSide, wrapF, shotAt, keys, k1, mv, win, jolt, lidEnv, smooth, clamp01, V3 } from "./story";
export type MouthX = MouthK;
/** one foot of a walker: along = m ahead (+) of the body on the path, y = m above the ground, pt = toe up (+) / down (-), rad */
export type Foot = { along: number; y: number; pt: number };
export type Act = Omit<Pose, "mouth"> & {
  mouth: MouthX; hl: number; hy: number;
  /** waist bend (rad, + = screen-right); extra brow height per side (px; screen left / right eye); worry = the inner brow ends lifted (px); cheek = cheeks full of held breath */
  bend: number; bL: number; bR: number; worry: number; cheek: number; aR: [number, number]; aL: [number, number]; hugR: number; hugL: number;
  /** the hips over the planted foot (m, + = screen-right) */
  hip: number;
  /** a walker's feet (R = screen-left) + his heading as a lens bearing (deg); null = he stands */
  feet: [Foot, Foot] | null; head: number;
  /** THE OWL: bags = tired folds under the eyes 0..1, droop = tufts + feathers hang 0..1, ruff = ruffled feathers 0..1 */
  bags: number; droop: number; ruff: number;
};

// ---------------- THE WALK (the table + the bouncy IN / OUT steps at the frame edge) ----------------
const clock = (f: number) => (f >= BEAT.loopCut ? f - TOTAL : f);
export type Gait = { w: Walk; feet: [Foot, Foot]; u: number; k: number; next: number };
export const gaitX = (w: Walk, f0: number, high = 1): Gait => {
  const f = clock(f0), P = BEAT_P / w.rate, x = f / P, k = Math.floor(x), u = x - k, s = bodyS(w, f), next = (((k + 1) % 2) + 2) % 2, L = leapOf(w, f);
  // the planted foot stays where it landed; the other one swings from its last place to its next, toes trailing, then heel first
  const e = smooth(clamp01((u - 0.04) / 0.92)), y = 0.125 * high * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.85)), 0.9) * (w.rate > 1 ? 0.85 : 1), A = plantS(w, k) - s, B0 = plantS(w, k - 1) - s, B1 = plantS(w, k + 1) - s;
  const pl: Foot = { along: A, y: 0, pt: 0.32 * (1 - smooth(u / 0.16)) - 0.28 * smooth((u - 0.82) / 0.18) }, sw: Foot = { along: B0 + (B1 - B0) * e, y, pt: -0.5 * Math.sin(Math.PI * Math.min(1, u * 1.7)) * (u < 0.59 ? 1 : 0) + 0.34 * smooth((u - 0.55) / 0.35) };
  const off = (q: Foot): Foot => ({ along: q.along * (1 - L.air), y: q.y + 0.1 * L.air, pt: q.pt }); return { w, feet: next === 0 ? [off(sw), off(pl)] : [off(pl), off(sw)], u, k, next };
};
/** (fx) every landing = the shared table (story STEPS), on the hook clock */
export const LANDINGS = STEPS.map((s) => ({ f: s.f >= BEAT.loopCut ? s.f - TOTAL : s.f, k: s.k, big: !!s.leap, w: WALKS.find((w) => w.id === s.walk) as Walk, p: s.p }));
// ---------------- helpers ----------------
const two = (f: number, K: number[][]): { aR: [number, number]; aL: [number, number] } => { const v = keys(f, K); return { aR: [v[0], v[1]], aL: [v[2], v[3]] }; };
/** a slow, judging blink */
const slow = (f: number, p: number, h = 3) => lidEnv(f, p, 5, h, 6);
const lids = (o: Act, l: number, r: number) => { o.lidL = Math.max(o.lidL, l); o.lidR = Math.max(o.lidR, r); };
const cl = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));

/** THE MARCH (on top of story march): the hips roll over the planted foot, the chest answers the other way, the head nods into every landing, the whole body gives on contact */
const strut = (o: Act, who: Who, f: number, big = 1) => {
  const w = walkOf(who, f); if (!w || !o.march) return; const g = gaitX(w, f, o.hop > 0.2 ? 0 : 1), sw = (o.swing = (g.next === 0 ? 1 : -1) * (2 * smooth(g.u / 0.45) - 1)), L = leapOf(w, clock(f)), a = big * (w.rate > 1 ? 0.75 : 1), q = pathAt(w.path, walkS(w, f));
  o.feet = g.feet; o.head = q.yaw; o.liftR = o.liftL = 0;
  const hit = Math.exp(-(g.u * BEAT_P) / w.rate / 1.5) * smooth(((g.u * BEAT_P) / w.rate + 0.35) / 1.1), up = Math.sin(Math.PI * g.u);
  if (!(clock(f) > 62 && clock(f) < 87)) o.sq *= 0.66;   // (bouncy, not bobbing out of the picture)
  o.hop += 0.018 * a * up; o.hip += 0.026 * a * sw; o.bend -= 0.075 * a * sw; o.tilt -= 0.04 * a * sw; o.turn += 0.05 * a * sw; o.sq -= 0.03 * a * hit; o.pitch += 0.28 * a * hit - 0.12 * a * up; o.neck += 0.012 * a * up - 0.012 * a * hit; o.shrug += 0.012 * a * hit;
  for (const [a, b] of w.leaps ?? []) { const g = clock(f), pre = smooth((g - a + 3) / 2) * (1 - smooth((g - a) / 1.4)); o.sq -= 0.1 * pre; o.bend += 0.05 * pre; if (g > a && g < b) o.lean += 0.12 * L.air; }
  o.hop += 0.1 * L.air; o.sq += 0.07 * L.air + (L.land < 14 ? jolt(L.land, 0, 0.11, 2.6) : 0); if (L.out && w.leaps) o.on = clock(f) < w.leaps[w.leaps.length - 1][1] + 0.5;
};
/** the lean the VIEWER sees (body + lens roll) stays under ~15 degrees */
const capLean = (o: Act, f: number, m = 0.25) => { const r = camAt(shotAt(f).id, f).roll, sum = o.lean + o.bend * 0.6 + r; if (Math.abs(sum) > m) o.lean -= sum - Math.sign(sum) * m; };

// ---------------- BEAN ----------------
const beanHook = (o: Act, w: number) => {
  // cock-sure: chest out, one brow, the smile grows; he shuts his eyes and gets even prouder
  o.bend += mv(w, -0.02, [[17, 7, -0.05], [31, 6, 0.02], [44, 8, -0.035], [60, 5, 0]]); o.neck += 0.02 * win(w, 18, 66, 6, 3); o.bR += 9 * win(w, 5, 18, 4, 3) + 8 * win(w, 39, 56, 4, 5); o.bL += 7 * win(w, 26, 38, 3, 4);
  Object.assign(o, two(w, [[-9, 0.01, 0.005, 0.01, 0.005], [18, 0.01, 0, 0.01, 0], [24, 0.028, 0.02, 0.028, 0.02], [60, 0.024, 0.015, 0.024, 0.015], [65, 0, 0, 0, 0], [68, 0.07, 0.085, 0.07, 0.085], [76, 0.05, 0.05, 0.05, 0.05], [84, 0.02, 0.01, 0.02, 0.01]]));
  if (w < 31) { o.lean *= 0.4; o.bend *= 0.45; o.hip *= 0.4; o.swing *= 0.3; }   // (small sway: free air to the owl on every frame)
  o.hugL = w < 31 ? 0.9 : 0;   // (his arm keeps clear of the owl right behind him)
  // "can't!": he runs right into it: folds, everything flies, freezes ... one eye opens, slides over, back
  if (w >= 66) { o.bend += mv(w, 0, [[66, 4, -0.07, 0.2, 0.3], [77, 6, 0.045, 0.1, 0.1], [83, 4, 0]]); o.neck -= 0.02 * win(w, 65.5, 76, 1, 6); o.worry = 9 * win(w, 68, 80, 2, 4); o.cheek = 0.7 * win(w, 68, 78, 2, 3); if (w >= 68 && w < 77) { o.mouth = "purse"; o.mk = 0.4; } if (w >= 77) { o.lidR = w < 78 ? 1 : k1(w, [[78, 0.5], [80, 0]]); o.bR += 13 * smooth((w - 77) / 3); o.bL -= 7 * smooth((w - 77) / 3); } }
};
const beanDrift = (o: Act, f: number) => {
  // each "drift" pulls him over from the head down; the arms float out for balance; the smug face never changes
  const d1 = win(f, 92, 120, 6, 6), d2 = win(f, 112, 140, 7, 2); o.bend += 0.05 * d1 * (f < 112 ? 1 : 0) + 0.07 * d2; Object.assign(o, two(f, [[87, 0.012, 0, 0.012, 0], [94, 0.012, 0, 0.012, 0], [100, 0.035, 0.01, 0.05, 0.035], [111, 0.02, 0, 0.03, 0.02], [113, 0.02, 0, 0.03, 0.02], [120, 0.045, 0.02, 0.02, 0.02], [134, 0.04, 0.02, 0.015, 0.015]]));
  o.mouth = "grin"; o.mk = 0.55 + 0.3 * win(f, 100, 135, 5, 2); o.bR += 7 * win(f, 96, 110, 4, 3) + 8 * d2; capLean(o, f);
};
const beanTada = (o: Act, f: number) => {
  o.bend = mv(f, 0, [[141, 5, -0.05], [158, 5, -0.06, 0.25, 0.2], [173, 7, 0.05], [186, 7, -0.03], [207, 6, 0.045], [219, 6, 0], [223, 5, -0.03]]);
  Object.assign(o, two(f, [[135, 0, 0, 0, 0], [140, 0, 0, 0, 0], [145, 0.06, 0.09, 0.06, 0.09], [152, 0.04, 0.05, 0.04, 0.05], [155, 0, -0.02, 0, -0.02], [161, 0.075, 0.1, 0.075, 0.1], [171, 0.06, 0.075, 0.06, 0.075], [180, 0.01, 0.0, 0.02, 0.02], [207, 0, 0, 0.0, 0.01], [213, 0.025, 0.035, 0.02, 0.03], [219, 0, 0, 0, 0], [224, 0.05, 0.06, 0.05, 0.06], [228, 0.03, 0.03, 0.03, 0.03]]));
  o.hugR = f < 164 ? 0.65 * smooth((f - 141) / 4) : 0.65 + 0.35 * smooth((f - 164) / 7); o.neck += 0.02 * win(f, 158, 176, 3, 6); if (f >= 160 && f < 172) o.pitch = -0.35;
  // the slow dawning: a stiff smile at her; it falls off while she blinks; the trail; oh ... no: he drops the thought, and smiles at us
  if (f >= 186 && f < 199) { o.mouth = "smile"; o.mk = k1(f, [[186, 0.6], [194, 0.25]]); o.bL += 8 * win(f, 189, 200, 4, 3); }
  if (f >= 199 && f < 208) { o.mouth = "flat"; o.mk = 0.5; o.bL += 5; o.tilt -= 0.05 * win(f, 199, 211, 4, 3); }
  if (f >= 208 && f < 219) { o.mouth = f < 211 ? "flat" : "o"; o.mk = 0.05; o.worry = 13 * win(f, 209, 222, 3, 3); o.shrug += 0.015 * win(f, 209, 222, 3, 3); }
  if (f >= 219) { o.mouth = f < 222 ? "flat" : "half"; o.mk = f < 222 ? 0.4 : 1; o.bR += 14 * smooth((f - 221) / 3); o.worry = 7 * (1 - smooth((f - 221) / 3)); o.wide = k1(f, [[219, 0.7], [224, 0.25]]); o.shrug += 0.02 * win(f, 221, 236, 3, 3); }
};
const beanDeep = (o: Act, f: number) => {
  o.bend = mv(f, 0, [[271, 5, -0.035], [289, 6, 0.0], [306, 5, -0.04], [317, 5, 0.03], [329, 8, -0.055], [345, 7, 0.03]]); o.hip = mv(f, 0, [[288, 7, 0.02], [307, 6, -0.02], [330, 8, 0]]); o.hugL = 1; o.hugR = f < 327 ? 0 : 0.6;
  Object.assign(o, two(f, [[268, 0, 0, 0, 0], [273, 0.05, 0.075, 0, 0.03], [282, 0.02, 0.02, 0, 0], [291, 0, 0, 0, 0.03], [306, 0, 0, 0, 0], [312, 0.04, 0.05, 0, 0.01], [324, 0.01, 0, 0, 0], [332, 0, 0.03, 0, 0.02], [350, 0, 0.01, 0, 0.01]]));
  if (f < 308) { o.bR += 11 * win(f, 289, 305, 4, 4); if (f >= 289) { o.mouth = "half"; o.mk = 0.9; } }   // (the wise scientist)
  if (f >= 308 && f < 327) o.bL += 9 * win(f, 311, 325, 3, 3); if (f >= 327) { o.worry = 5 * win(f, 332, 364, 6, 1); o.mk = k1(f, [[327, 0.1], [334, 0.7], [350, 0.45]]); }
};
/** beside the owl he has caught exactly HER look: lids, tilt, brows, blinks */
const beanWatch = (o: Act, f: number) => {
  const q = owlLook(f), b = f >= 546; o.lidL = q.l; o.lidR = q.r; o.tilt = 0.85 * q.tilt; o.brow = -4; o.bL = q.bL * 0.8; o.bR = q.bR * 0.8; o.wide = 0; o.happy = 0; o.mouth = "flat"; o.mk = b ? 0.7 : 0.4; o.blush = 0.25; o.hugR = 1; o.hugL = 0.6;
  o.turn = b ? mv(f, 0.45, [[555, 16, 0.12, 0.02, 0.03], [570, 7, 0.38, 0.05, 0.05]]) : mv(f, -0.5, [[526, 11, -0.4, 0.02, 0.03]]); o.look = [cl(1.7 * (b ? mv(f + 2, 0.45, [[555, 16, 0.12, 0.02, 0.03], [570, 7, 0.38, 0.05, 0.05]]) : mv(f + 2, -0.5, [[526, 11, -0.4, 0.02, 0.03]])), -1, 1), 0.12];
  const sigh = win(f, 540, 552, 4, 1) * (b ? 0 : 1) + win(f, 570, 590, 6, 1); o.shrug = -0.012 - 0.022 * sigh; o.sq = -0.02 - 0.03 * sigh - (b ? 0.02 : 0); o.bend = b ? -0.03 : 0.02; o.cheek = 0.55 * win(f, 534, 541, 4, 2) + 0.55 * win(f, 564, 571, 4, 2); o.neck = -0.01;
};
const beanEnd = (o: Act, f: number) => {
  o.bend = mv(f, 0, [[731, 5, 0.04], [745, 5, -0.04], [757, 5, 0.035], [768, 5, -0.035], [778, 5, 0], [789, 6, 0.05], [800, 6, 0], [805, 5, 0.055, 0.15, 0.15]]); o.hip = mv(f, 0, [[731, 6, -0.018], [745, 6, 0.018], [768, 6, -0.015], [790, 6, 0]]); o.hugL = 1; o.hugR = f < 788 ? 0.75 : 0.9;
  Object.assign(o, two(f, [[722, 0, 0, 0, 0], [731, 0, 0.05, 0, 0.05], [742, 0, 0, 0, 0.0], [753, 0, 0.045, 0, 0.03], [764, 0, 0, 0, 0], [788, 0, 0, 0, 0], [806, 0, 0.01, 0, 0.01], [810, 0, 0.05, 0, 0.05], [816, 0, 0.03, 0, 0.03]]));
  if (f < 788) { o.bR += 9 * win(f, 744, 756, 3, 3) + 9 * win(f, 774, 787, 3, 3); if (f >= 744 && f < 756) { o.mouth = "smile"; o.mk = 0.9; } }
  else if (f < 806) { o.mouth = f < 799 ? "smile" : "half"; o.mk = 0.6; o.bL += 9 * win(f, 796, 806, 3, 2); }   // (there he goes ... well)
  else { o.mouth = f < 811 ? "o" : "flat"; o.mk = f < 811 ? 0.05 : 0.6; o.worry = 8 * win(f, 806, 822, 3, 1); o.sq += jolt(f, 807, 0.05); }
};
// ---------------- PAL (he notices nothing, ever) ----------------
const palDeep = (o: Act, f: number) => {
  if (f < 362) {
    o.bend = mv(f, 0, [[283, 5, -0.03], [297, 4, 0.03, 0.2, 0.2], [309, 5, 0.05], [320, 5, -0.03], [331, 8, 0.05], [347, 7, -0.03]]); o.hip = mv(f, 0, [[283, 7, -0.018], [309, 6, 0.02], [331, 8, 0]]); o.hugR = 1; o.hugL = f < 327 ? 0 : 0.6;
    Object.assign(o, two(f, [[268, 0, 0, 0, 0], [280, 0, 0.0, 0.01, 0.01], [296, 0, -0.01, 0, -0.01], [301, 0, 0.04, 0.05, 0.085], [308, 0, 0, 0.01, 0], [313, 0, 0.02, 0.045, 0.05], [325, 0, 0, 0, 0], [333, 0, 0.02, 0, 0.03], [351, 0, 0.01, 0, 0.01]]));
    o.bL += 9 * win(f, 284, 296, 3, 3); if (f >= 308 && f < 327) { o.mouth = "wobble"; o.worry = 11 * win(f, 309, 334, 4, 4); o.shrug += 0.015; } if (f >= 327) { o.worry = 11 * win(f, 330, 366, 5, 1); o.mk = k1(f, [[327, 0.05], [336, 0.75], [352, 0.4]]); } return;
  }
  if (f < 381) { o.bend = mv(f, 0.02, [[364, 5, 0.05], [372, 5, -0.06, 0.25, 0.25]]); Object.assign(o, two(f, [[362, 0, 0, 0, 0], [370, 0, -0.01, 0, -0.01], [375, 0.055, 0.09, 0.055, 0.09], [381, 0.03, 0.04, 0.03, 0.04]])); return; }
  if (f < 407) { o.bend += 0.03; o.neck += 0.012; o.bL += 6 * win(f, 385, 396, 3, 3); o.bR += 7 * win(f, 395, 407, 3, 3); if (win(f, 390, 402, 3, 3) > 0) o.happy = win(f, 390, 402, 3, 3); }   // (chest first, straight as an arrow; bliss in the sun)
  else if (f < 431) { o.aR = [0.02, 0.02]; o.aL = [0.02, 0.02]; o.pitch -= 0.15; }
  else { o.bR += 8 * win(f, 440, 456, 4, 4); o.mk = 1; }
};
const palCloud = (o: Act, f: number) => {
  if (f < 475) { o.bL += 9 * win(f, 460, 474, 3, 3); o.aR = [0.015, 0.01]; o.aL = [0.015, 0.01]; }
  else if (f < 512) { o.happy = Math.max(o.happy, win(f, 494, 507, 3, 3)); o.bend += 0.02 * Math.sin((f - 475) * 0.17); }
  else if (f < 546) { const k = 1 - 0.65 * smooth((f - 530) / 6); o.lean *= k; o.bend *= k; o.hip *= k; o.tilt *= k; o.turn = 0.32; o.look = [0.3, -0.3]; o.happy = win(f, 522, 535, 3, 3); o.hugR = 0.5; o.hugL = 1; }
  else if (f < 581) { o.turn = 0.05; o.look = [0.1, -0.15]; o.happy = win(f, 561, 576, 3, 3); o.hugR = o.hugL = 0.5; }
  else if (f < 613) { o.neck += 0.02 * smooth((f - 588) / 8); o.bL += 9 * win(f, 584, 598, 4, 4); o.bR += 12 * win(f, 599, 613, 4, 1); o.bend += mv(f, 0, [[590, 8, -0.05], [602, 7, 0.03]]); o.aR = [0.02, 0.02]; o.aL = [0.02, 0.02]; }
  else if (f < 647) { o.bR += 9 * win(f, 630, 646, 4, 2); o.worry = 6 * win(f, 632, 648, 4, 1); }   // (a first hair of doubt: gone at once)
  else { o.bL += 10 * win(f, 650, 660, 3, 3); o.bR += 10 * win(f, 661, 672, 3, 3); o.wide = Math.max(o.wide, 0.4 * win(f, 648, 676, 4, 4)); if (f >= 660 && f < 674) { o.mouth = "half"; o.mk = 0.8; } }
};
const palEnd = (o: Act, f: number) => {
  if (f < 788) {
    o.bend = mv(f, 0, [[733, 5, -0.04], [747, 5, 0.04], [759, 5, -0.035], [771, 5, 0.03], [783, 5, 0.06]]); o.hip = mv(f, 0, [[733, 6, 0.018], [747, 6, -0.018], [771, 6, 0.012]]); o.hugR = 1; o.hugL = 0.9; Object.assign(o, two(f, [[722, 0, 0, 0, 0], [733, 0, 0.03, 0, 0.055], [744, 0, 0, 0, 0], [755, 0, 0.02, 0, 0.05], [766, 0, 0, 0, 0], [783, 0, 0, 0, 0.02]]));
    if (f >= 757) o.bL += 9 * win(f, 768, 782, 3, 3); return;
  }
  o.hugR = f < 800 ? 1 : 0.6; o.hugL = f < 800 ? 0.6 : 1; if (f < 789) { o.turn = 0.5; o.sq = -0.09; o.bend = -0.06; return; }
  if (f < 800) { o.turn = 0.62; o.look = [0.9, -0.15]; return; }
  if (f < 814) { o.turn = 0.25; o.look = [0.4, -0.1]; o.lean -= 0.05; o.happy = win(f, 808, 830, 3, 1); return; }
  o.happy = 1; o.turn = 0.25;
};

// ---------------- THE OWL: tiny, precise, deadpan. FOUR STAGES: 0 awake + dignified | 170 "oh. you." | 512 weary | 546 done | 807 beyond tired ----------------
/** her lids (screen left / right), head tilt, brows, turn: also what BEAN the scientist copies */
export const owlLook = (f: number) => {
  // [f, lidL, lidR, tilt, browL, browR, bags, droop, ruff, sink (m)]
  const K: number[][] = f < 87 ? [[-9, 0.2, 0.2, 0.02, 0, 0, 0, 0, 0, 0], [10, 0.2, 0.2, 0.05, 6, 0, 0, 0, 0, 0], [20, 0.22, 0.22, 0.02, 0, 0, 0, 0, 0, 0], [26, 0.22, 0.44, -0.06, 11, -4, 0, 0, 0, 0]]
    : f < 185 ? [[135, 0.24, 0.24, 0, 4, 4, 0.12, 0.1, 0, 0], [156, 0.24, 0.24, 0, 4, 4, 0.12, 0.1, 0, 0], [170, 0.34, 0.34, -0.03, 0, 0, 0.2, 0.18, 0, 0], [180, 0.4, 0.4, 0.05, -2, 6, 0.25, 0.2, 0, 0.004]]
    : f < 229 ? [[185, 0.4, 0.4, 0.05, 0, 0, 0.25, 0.2, 0, 0.004], [207, 0.4, 0.4, 0.05, 0, 0, 0.25, 0.2, 0, 0.004], [213, 0.5, 0.28, -0.04, -4, 13, 0.25, 0.2, 0, 0.004]]
    : f < 268 ? [[229, 0.36, 0.36, 0, 0, 0, 0.2, 0.18, 0, 0], [232, 0.12, 0.12, 0, 5, 5, 0.2, 0.05, 0, 0]]
    : f < 546 ? [[512, 0.54, 0.54, -0.04, -3, -3, 0.55, 0.5, 0.25, 0.012], [521, 0.54, 0.54, -0.04, -3, -3, 0.55, 0.5, 0.25, 0.012], [534, 0.5, 0.58, 0.07, 5, -5, 0.6, 0.55, 0.25, 0.014], [542, 0.6, 0.6, 0.09, -4, -4, 0.65, 0.6, 0.3, 0.02]]
    : f < 581 ? [[546, 0.7, 0.7, 0.05, -5, -5, 0.85, 0.8, 0.6, 0.026], [557, 0.7, 0.7, 0.05, -5, -5, 0.85, 0.8, 0.6, 0.026], [568, 0.66, 0.74, 0.12, -2, -7, 0.9, 0.85, 0.65, 0.03], [576, 0.74, 0.74, 0.16, -7, -7, 0.95, 0.9, 0.7, 0.036]]
    : f < 788 ? [[722, 0.42, 0.42, 0, 0, 0, 0.35, 0.3, 0.1, 0], [746, 0.42, 0.42, 0.02, 0, 0, 0.35, 0.3, 0.1, 0], [752, 0.34, 0.56, 0.06, 12, -4, 0.35, 0.3, 0.1, 0], [768, 0.44, 0.44, -0.03, 0, 0, 0.35, 0.3, 0.1, 0]]
    : [[788, 0.5, 0.5, 0, 0, 0, 0.6, 0.4, 0.4, 0.01], [798, 0.5, 0.5, 0.03, 0, 0, 0.6, 0.4, 0.4, 0.01], [805, 0.62, 0.62, -0.03, -4, -4, 1, 0.9, 0.9, 0.024], [811.5, 0.66, 0.5, 0.1, -8, 3, 1, 1, 1, 0.042]];
  const v = keys(f, K); let b = 0; for (const [p, c, h, e] of [[177, 3, 1, 4], [197, 7, 4, 9], [223, 3, 1, 4], [523, 4, 2, 6], [544, 4, 9, 4], [564, 4, 1, 5], [740, 2, 1, 3], [763, 5, 3, 6], [784, 3, 1, 4], [795, 3, 2, 4], [816, 2, 3, 4]]) b = Math.max(b, lidEnv(f, p, c, h, e));
  return { l: Math.max(v[0], b), r: Math.max(v[1], b), tilt: v[2], bL: v[3], bR: v[4], bags: v[5], droop: v[6], ruff: v[7], sink: v[8] };
};
const owlTurn = (f: number) => (f < 87 ? mv(f, -0.5, [[3, 20, 0.5, 0.02, 0.03]]) : f < 185 ? mv(f, 0.42, [[171, 8, 0.5, 0.02, 0.03]]) : f < 229 ? mv(f, 0.5, [[190, 1, 0.5], [211, 10, 0.12, 0.02, 0.03]]) : f < 268 ? 0
  : f < 546 ? mv(f, -0.55, [[522, 12, 0.42, 0.01, 0.03]]) : f < 581 ? mv(f, 0.5, [[554, 20, -0.32, 0.01, 0.03]]) : f < 788 ? mv(f, 0.35, [[731, 7, 0.02, 0.02, 0.03], [749, 7, 0.4, 0.02, 0.03], [765, 7, 0, 0.02, 0.03]]) : mv(f, 0.35, [[789, 5, 0.6, 0.02, 0.03], [798, 8, 0, 0.02, 0.03], [803, 6, -0.45, 0.02, 0.03], [810, 5, 0, 0.02, 0.04]]));
const owl = (o: Act, f: number) => {
  const q = owlLook(f); o.lidL = q.l; o.lidR = q.r; o.tilt = q.tilt; o.brow = 0; o.bL = q.bL; o.bR = q.bR; o.bags = q.bags; o.droop = q.droop; o.ruff = q.ruff; o.neck = -q.sink; o.turn = owlTurn(f); o.look = [cl(1.8 * owlTurn(f + 2.5), -1, 1), 0.08]; o.sq = -0.8 * q.sink;
  if (f >= 185 && f < 229) o.look = [k1(f, [[205, 0.95], [211, 0.1]]), 0.08];
  // a sigh: she fills up, then sinks
  for (const [a, k] of [[534, 1], [566, 1.3], [806, 1.4]] as [number, number][]) { const u = f - a; if (u > 0 && u < 14) o.sq += k * (u < 5 ? 0.032 * smooth(u / 5) : 0.032 * (1 - smooth((u - 5) / 6)) - 0.02 * smooth((u - 5) / 5) * (1 - smooth((u - 10) / 4))); }
  if (f >= 135 && f < 172) { o.sq += jolt(f, BEAT.pop + 1, 0.08) + jolt(f, 153, 0.06); o.wide = 0.9 * win(f, 140, 157, 2, 5); if (o.wide > 0.05) { o.lidL *= 1 - o.wide; o.lidR *= 1 - o.wide; } o.ruff = 0.9 * win(f, 140, 160, 2, 12); o.bL = o.bR = 4 + 7 * o.wide; }
  if (f >= 229 && f < 268) { const u = clamp01((f - BEAT.owlSpin0 - 0.5) / 8.5); o.spin = Math.PI * (u * u * u * (u * (6 * u - 15) + 10)) - 0.12 * win(f, 229.5, 234, 1.8, 2); o.wide = 0.35; o.tilt = 0.05 * Math.sin(Math.PI * u); o.sq += 0.03 * win(f, 230, 243, 3, 4); }
  if (f < 87) o.lean = 0; o.sq = cl(o.sq, -0.12, 0.09);
};

/** a march that ends in a stand melts into the standing pose over its last frames (no snap at 172 / 814) */
const blend = (a: unknown, b: unknown, k: number): unknown => typeof a === "number" && typeof b === "number" ? a + (b - a) * k : Array.isArray(a) && Array.isArray(b) ? a.map((v, i) => blend(v, b[i], k)) : a && b && typeof a === "object" && typeof b === "object" ? Object.fromEntries(Object.entries(a).map(([q, v]) => [q, blend(v, (b as Record<string, unknown>)[q], k)])) : a;
const base = (who: Who, t: number): Act => {
  const f = t * FPS, F = who === "bean" ? 172 : who === "pal" ? 814 : -99, n = who === "bean" ? 7 : 5; if (!(f > F - n && f < F)) return base0(who, t); const o = base0(who, t), z = base0(who, F / FPS), Z: Foot = { along: 0, y: 0, pt: 0 };
  return blend(o, { ...z, feet: o.feet ? [Z, Z] : null, lidL: o.lidL, lidR: o.lidR, march: o.march, head: o.head }, smooth((f - F + n) / n)) as Act;
};
const base0 = (who: Who, t: number): Act => {
  const q = poseAt(who, t), o: Act = { ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, bend: 0, bL: 0, bR: 0, worry: 0, cheek: 0, aR: [0, 0], aL: [0, 0], hugR: 0, hugL: 0, hip: 0, feet: null, head: 0, bags: 0, droop: 0, ruff: 0 };
  if (!o.on) return o;
  const f = Math.round(t * FPS * 1000) / 1000, id = shotAt(f).id, w = clock(f);
  if (who === "owl") { owl(o, w); return o; }
  if (!(who === "bean" && w >= 135 && w < 229)) strut(o, who, f, who === "bean" ? 1.1 : 1); else if (o.march) { const g = gaitX(walkOf("bean", f) as Walk, f, 0.7), e = win(f, 153.5, 173, 3, 4); o.feet = [{ ...g.feet[0], along: 0, y: g.feet[0].y * e }, { ...g.feet[1], along: 0, y: g.feet[1].y * e }]; o.head = 11; o.hip = 0.02 * o.swing * e; }
  if (who === "bean") { if (w < 87) beanHook(o, w); else if (f < 135) beanDrift(o, f); else if (f < 229) beanTada(o, f); else if (id === 3) beanDeep(o, f); else if (id === 4) beanWatch(o, f); else beanEnd(o, f); }
  else if (f < 457) palDeep(o, f); else if (id === 4) palCloud(o, f); else palEnd(o, f);
  if (id === 3 && f >= 296 && f < 327) o.lean = cl(o.lean, 0, 0.1) * (who === "pal" ? 1 : 0);
  o.turn = cl(o.turn, -0.46, 0.46); o.tilt = cl(o.tilt, -0.24, 0.24); o.bend = cl(o.bend, -0.16, 0.16); return o;
};
const HX = (o: Act) => o.p[0] + 1.28 * o.lean + 0.74 * o.bend + 0.1 * o.turn + 0.22 * o.tilt + o.hip, HY = (o: Act) => o.p[1] + o.hop + 1.28 * o.sq + o.neck;
const memo = new Map<string, Act>();
export const actAt = (who: Who, t: number): Act => {
  const key = who + t.toFixed(4), hit = memo.get(key); if (hit) return hit;
  const o = base(who, t); let out = o;
  if (o.on) {
    const f = t * FPS, seam = hookSide(f), w = seam ? wrapF(f) : f, c0 = seam ? Math.max(-9, ...CUTS.filter((c) => c <= w)) : Math.max(0, ...CUTS.filter((c) => c <= f + 1e-6));
    const P = (g: number) => base(who, ((g + TOTAL) % TOTAL) / FPS); let sx = 0, sy = 0;
    for (let i = 0; i < 9; i++) { const g = w - i; if (g - 2 < c0) break; const a = P(g), b = P(g - 1), c = P(g - 2); if (!a.on || !b.on || !c.on) break; const e = Math.exp(-i / 3.2) * Math.cos(i * 0.8); sx += cl(HX(a) - 2 * HX(b) + HX(c), -0.05, 0.05) * e; sy += (HY(a) - 2 * HY(b) + HY(c)) * e; }
    const k = who === "owl" ? 0.8 : 1; out = { ...o, hl: k * cl(-9 * sx, -0.45, 0.45), hy: k * cl(-7 * sy, -1, 1) };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
