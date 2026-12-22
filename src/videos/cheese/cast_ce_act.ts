// OWNER: agent c (cast). THE ACTING LAYER of "Cheese": actAt(who, t) = story poseAt (the lead's staged beats) + THE PERFORMANCE (per line: who looks at whom, one brow at a time, the mouths, the weight of
// the body, the goat's eyes) + a real SPRING follow-through on hair / ears / arms / belly (hl = sideways swing, rad; hy = flattened / flying up, -1..1), driven by the head's own acceleration. History stops at a
// hard cut; THE LOOP seam (831 .. 839 -> 0) runs straight through. Pure function of the frame. ARMS: aR / aL = [out, up] (m) on top of the rest pose, R = screen-left. Always bent, beside the body.
import { Pose, Who, MouthK, poseAt, FPS, TOTAL, CUTS, REPS, GOAT_BEATS, BEAT, BEAT_P, hookSide, clockOf, wrapF, win, mv, k1, jolt, lidEnv, clamp01 } from "./story";
export type MouthX = MouthK | "half" | "purse" | "frown";
export type Act = Omit<Pose, "mouth"> & {
  mouth: MouthX; hl: number; hy: number;
  /** extra brow height per side (px; screen left / right eye); worry = the inner brow ends lifted (px); big = the comic eyes (0..1: bigger whites, small pupils) */
  bL: number; bR: number; worry: number; big: number; aR: [number, number]; aL: [number, number];
  /** (goat) the jaw's phase in rad: one round chew per beat of the music */
  jaw: number;
};
type MK = [number, MouthX, number];
/** the mouth in force at f: [from, shape, strength]; the strength eases in over 3 frames */
const mouthAt = (o: Act, f: number, T: MK[]) => { let q = T[0]; for (const m of T) if (f >= m[0]) q = m; o.mouth = q[1]; o.mk = q[2] * (0.55 + 0.45 * clamp01((f - q[0] + 1) / 3)); };
const lids = (o: Act, l: number, r = l) => { o.lidL = Math.max(o.lidL, l); o.lidR = Math.max(o.lidR, r); };
/** a shrug: shoulders up, both arms a little out, one soft settle */
const shrug = (o: Act, f: number, a: number, b: number, s = 1) => { const k = win(f, a, b, 4, 5); o.shrug += 0.032 * s * k; o.aR = [o.aR[0] + 0.03 * s * k, o.aR[1] + 0.02 * k]; o.aL = [o.aL[0] + 0.03 * s * k, o.aL[1] + 0.02 * k]; o.sq += 0.02 * s * k; };
/** a tiny knowing nod ON f0 */
const nod = (o: Act, f: number, f0: number, a = 0.35) => { const g = f - f0; if (g < -3 || g > 9) return; const k = g < 0 ? -0.35 * Math.sin(((g + 3) / 3) * Math.PI) : Math.sin((g / 9) * Math.PI); o.pitch += a * k; o.neck -= 0.02 * k; };

// ---------------- BEAN + PAL ----------------
/** THE HOOK in FIVE STEPS (clock w): joy -> "hm?" -> suspicion -> a hard squint -> total confusion. Each "cheese" = a short round "ch", then the lips stretch into what is left of the smile */
const beanHook = (o: Act, w: number) => {
  let k = -1; for (const r of REPS) if (w >= r.f) k = r.k; const g = k < 0 ? w - REPS[0].f : w - REPS[k].f;
  const after: MK[] = [[0, "grin", 1], [0, "half", 0.85], [0, "purse", 0.9], [0, "frown", 0.8], [0, "wobble", 0.8]];
  if (k < 0) mouthAt(o, w, [[-20, "grin", 1]]); else if (g < 4) mouthAt(o, w, [[0, "o", [0.62, 0.45, 0.35, 0.3, 0.25][k]]]); else mouthAt(o, w, [[REPS[k].f + 4, after[k][1], after[k][2]]]);
  o.blush = [1, 0.85, 0.65, 0.5, 0.4][Math.max(0, k)]; o.happy = 0; o.wide = 0; o.worry = 0;
  if (k <= 0) { o.bend *= 0.3; o.happy = win(w, 12, 28, 2, 2); o.brow = k1(w, [[-9, 8], [8, 13], [14, 9], [28, 8]]); o.wide = 0.25; o.tilt = k1(w, [[-9, -0.05], [6, -0.08], [13, 0.09], [30, 0.03]]); o.aR = [0, 0.05 * win(w, 9, 28, 4, 6)]; o.aL = [...o.aR]; }
  else if (k === 1) { o.wide = 0.35; o.bL = k1(g, [[0, 2], [5, 16]]); o.bR = k1(g, [[0, 2], [5, -6]]); o.brow = 3; o.tilt = k1(g, [[0, 0], [7, 0.13]]); lids(o, 0, 0.12); }
  else if (k === 2) { o.wide = 0.3; o.brow = -4; o.bR = 13; o.bL = -5; lids(o, 0.38, 0.1); o.tilt = k1(g, [[0, 0.02], [7, -0.15]]); o.neck = -0.012 * win(g, 1, 20, 4, 4); o.bend = k1(g, [[0, 0], [7, -0.05]]); }
  else if (k === 3) { o.wide = 0.4; o.brow = -11; o.bL = -3; o.bR = 7; lids(o, 0.52, 0.34); o.tilt = k1(g, [[0, 0], [8, 0.12], [14, 0.15]]); o.bend = k1(g, [[0, 0], [8, 0.05]]); o.sq -= 0.02 * win(g, 2, 16, 5, 3); }
  else { if (w < 80) o.lidL = o.lidR = 0; o.wide = k1(g, [[0, 0.5], [8, 0.95]]); o.big = 0.45 * k1(g, [[4, 0], [12, 1]]); o.brow = k1(g, [[0, -4], [8, 8], [26, 10]]); o.worry = k1(g, [[0, 4], [9, 15]]); o.tilt = k1(g, [[0, 0.03], [10, -0.17], [15, -0.17], [24, 0.18]]); o.look = [k1(g, [[0, 0], [5, -0.7], [13, -0.7], [18, 0.55], [23, 0.5], [26, 0]]), k1(g, [[0, 0], [5, -0.75], [20, -0.75], [26, 0]])]; shrug(o, w, 78, 100, 1.1); }
};
const wait = (o: Act, f: number, bean: boolean) => {
  const s = bean ? 1 : -1;
  if (f < 122) {   // STOP: frozen stiff; only the eyes dare to move
    o.big = 0.6 * (1 - clamp01((f - 107) / 4)); o.wide = k1(f, [[101, 1], [107, 1], [111, 0.6]]); mouthAt(o, f, [[101, "o", 0.35], [109, "flat", 0.7], [115, "purse", 0.8]]); o.look = [k1(f, [[107, 0], [109, -0.85], [114, -0.85], [117, 0]]), k1(f, [[107, 0], [109, -0.35], [114, -0.35], [117, 0.02]])]; o.turn = mv(f, 0, [[110, 5, -0.28], [116, 5, 0]]); o.tilt = k1(f, [[101, 0], [109, 0], [115, 0.08], [121, 0.1]]); o.worry = 7 * win(f, 109, 130, 4, 2); o.shrug += 0.03 * (1 - clamp01((f - 107) / 5)); o.sq += 0.035 * (1 - clamp01((f - 106) / 5)); return;
  }
  if (f < 150) {   // both at the letters; BEAN -> PAL; their eyes meet; both -> THE GOAT (it stops chewing); back to us
    const L = bean ? 0 : 1.5; o.turn = s * mv(f, 0, bean ? [[122, 6, 0.4], [130, 5, 0.62], [140, 5, 0.34], [146, 4, 0.05]] : [[123, 6, 0.4], [134, 5, 0.62], [141, 5, 0.34], [147, 3, 0.05]]);
    o.look = bean ? [s * k1(f, [[122, 0.2], [124, 0.8], [129, 0.8], [131, 1], [139, 1], [141, 0.85], [145, 0.85], [147, 0]]), k1(f, [[122, 0], [124, -0.9], [128, -0.9], [130, 0.02], [138, 0.02], [140, -0.75], [145, -0.7], [147, 0.02]])]
      : [s * k1(f, [[123, 0.1], [125, 0.75], [132, 0.75], [134, 1], [140, 1], [142, 0.85], [146, 0.85], [148, 0]]), k1(f, [[123, 0], [125, -0.9], [132, -0.9], [134, 0.02], [139, 0.02], [141, -0.75], [146, -0.7], [148, 0.02]])];
    o.pitch = k1(f, [[122, 0], [126, -0.4], [129 + 4 * L, -0.35], [134, 0], [140, 0], [143, -0.2], [147, 0]]); mouthAt(o, f, bean ? [[122, "o", 0.35], [130, "wobble", 0.7], [141, "purse", 0.9]] : [[122, "flat", 0.6], [126, "o", 0.35], [135, "frown", 0.7], [142, "half", 0.7]]);
    o.wide = k1(f, [[122, 0.5], [126, 0.9], [138, 0.6], [142, 0.75]]); o.brow = k1(f, [[122, 4], [126, 12], [132, 2], [140, 2], [143, 0]]); o.bL = bean ? 0 : 13 * win(f, 134, 150, 3, 2); o.bR = bean ? 13 * win(f, 131, 150, 3, 2) : 0; o.worry = 6;
    o.tilt = s * k1(f, [[122, 0], [128, -0.06], [134 + L, 0.1], [140, 0.08], [145, -0.03]]); if (!bean) shrug(o, f, 135, 146, 0.8); return;
  }
  // CHEESE?! the comic peak: a jump of shock, huge eyes, tiny "o", heads tipped to opposite sides; then the eyes creep to each other
  o.big = k1(f, [[150, 0.4], [153, 1.1], [156, 1], [163, 0.9]]); o.wide = 1; o.happy = 0; o.lidL = o.lidR = 0; mouthAt(o, f, [[150, "o", 0.55]]); o.mk = k1(f, [[150, 0.8], [154, 0.3], [160, 0.25]]); o.turn = s * mv(f, bean ? 0.2 : 0.1, [[150, 3, 0], [159, 5, 0.22]]);
  o.look = [s * k1(f, [[156, 0], [158, 0.95]]), 0]; o.tilt = s * mv(f, 0, [[150, 5, -0.2, 0.15, 0.25]]); o.brow = k1(f, [[150, 10], [153, 19], [164, 15]]); o.worry = 5; o.pitch = 0; o.sq += 0.05 * win(f, 150, 158, 2, 5); o.neck = 0.018 * win(f, 150, 164, 2, 6); shrug(o, f, 150, 172, 0.8);
};
/** the silent beat + THE TURN (BEAN alone) */
const beat = (o: Act, f: number) => {
  if (f < 183) {   // a shoe? ... a goat?! ... slowly to the real goat
    mouthAt(o, f, [[164, "flat", 0.6], [168, "purse", 1], [175, "o", 0.35], [179, "wobble", 0.7]]); o.wide = k1(f, [[164, 0.6], [170, 0.35], [174, 0.5], [176, 1]]); o.big = 0.6 * win(f, 174, 184, 2, 2); o.brow = k1(f, [[164, 4], [169, -5], [174, -2], [176, 14]]); o.bR = 15 * win(f, 167, 175, 3, 1); lids(o, 0.42 * win(f, 167, 175, 3, 1.5), 0.12 * win(f, 167, 175, 3, 1.5));
    o.turn = mv(f, 0, [[164, 5, -0.14], [177, 5, -0.52]]); o.look = [k1(f, [[164, 0], [166, -0.4], [176, -0.4], [178, -1]]), k1(f, [[164, -0.1], [166, -0.9], [176, -0.9], [178, 0.05]])]; o.pitch = k1(f, [[164, 0], [168, -0.35], [176, -0.35], [180, 0]]); o.tilt = k1(f, [[164, 0], [170, 0.15], [174, 0.13], [177, 0], [182, -0.09]]); o.worry = 8 * win(f, 175, 190, 3, 2); return;
  }
  mouthAt(o, f, [[205, "flat", 0.6], [212, "wobble", 0.8], [224, "frown", 0.6]]); o.worry = k1(f, [[205, 3], [213, 14]]); o.wide = k1(f, [[205, 0.4], [212, 0.9]]); o.big = 0.3 * win(f, 211, 222, 3, 5); o.bend += k1(f, [[206, 0], [214, -0.05], [226, 0.02]]); o.shrug += 0.03 * win(f, 209, 246, 5, 2); o.sq -= 0.02 * win(f, 209, 230, 6, 4);
};
const cave = (o: Act, f: number, bean: boolean) => {
  if (f < 357) {   // the scientist: proud, then thinking (one eye up, the lips pulled aside)
    mouthAt(o, f, [[333, "half", 1], [348, "purse", 1]]); o.bR = k1(f, [[333, 4], [340, 14], [348, 14], [352, -4]]); o.bL = k1(f, [[347, 0], [352, 14]]); lids(o, 0.22 * win(f, 336, 347, 3, 2), 0.1 + 0.3 * win(f, 347, 360, 4, 2)); o.wide = 0.35; nod(o, f, 343, 0.3); o.look = [k1(f, [[333, 0], [346, 0], [349, 0.6]]), k1(f, [[333, 0.02], [346, 0.02], [349, -0.85]])]; o.turn = mv(f, 0, [[336, 6, -0.18], [347, 6, 0.26]]); o.tilt = k1(f, [[333, 0], [341, -0.09], [352, 0.13]]); return;
  }
  if (f < 379) {   // he HEARS it: first the ear, then the eyes, then the whole head
    if (f > 365) o.lidL = o.lidR = 0; mouthAt(o, f, [[357, "smile", 0.6], [365, "o", 0.3], [373, "smile", 0.9]]); o.look = [k1(f, [[361, 0], [364, 0.5], [366, 0.5], [368, -1]]), k1(f, [[361, 0], [364, -0.2], [368, -0.4], [378, -0.6]])]; o.turn = mv(f, 0, [[359, 5, 0.14], [369, 6, -0.5]]); o.tilt = k1(f, [[357, 0], [364, 0.14], [369, 0.1], [376, -0.09]]); o.wide = k1(f, [[361, 0.3], [366, 1]]); o.big = 0.35 * win(f, 364, 379, 3, 2); o.brow = k1(f, [[359, 4], [365, 16]]); o.sq += 0.03 * win(f, 364, 379, 4, 2); o.bend += -0.04 * win(f, 366, 380, 4, 2); return;
  }
  if (f < 416) { mouthAt(o, f, [[379, "o", 0.35], [389, "grin", 1]]); o.wide = Math.max(o.wide, 0.5); o.big = 0.5 * win(f, 386, 398, 2, 5); o.blush = 1; o.aR = [0.03 * win(f, 389, 412, 3, 6), 0.05 * win(f, 389, 412, 3, 6)]; o.aL = [...o.aR]; return; }
  if (f < 601) {   // (443-466: the grin is long gone; huge worried eyes that jump from light to light)
    o.lidL = o.lidR = 0; mouthAt(o, f, [[443, "half", 0.7], [447, "o", 0.35], [453, "wobble", 0.9], [461, "frown", 0.9]]); o.wide = 1; o.big = k1(f, [[443, 0.1], [448, 0.6], [465, 0.8]]); o.worry = k1(f, [[443, 2], [450, 12], [462, 17]]); o.brow = k1(f, [[443, 6], [447, 15], [456, 11], [465, 6]]); o.blush = 0.6;
    o.look = [k1(f, [[443, 0], [445, 0.95], [448, 0.95], [450, -0.95], [454, -0.95], [456, 0.95], [460, 0.9], [462, -0.9]]), k1(f, [[443, 0], [446, 0.05], [454, 0.05], [456, -0.45], [465, -0.45]])]; return;
  }
  if (bean) { mouthAt(o, f, [[601, "half", 0.9], [615, "half", 0.7], [635, "grin", 0.8]]); o.bR = 12 * win(f, 606, 636, 4, 4); nod(o, f, 617, 0.35); nod(o, f, 636, 0.35); o.happy = win(f, 639, 650, 2, 2); }
  else { mouthAt(o, f, [[601, "purse", 0.8], [617, "o", 0.4], [628, "wobble", 0.6], [635, "o", 0.45], [645, "grin", 0.7]]); o.worry = 9 * win(f, 603, 642, 4, 4); o.bL = 12 * win(f, 604, 616, 3, 2); o.big = 0.4 * win(f, 634, 645, 2, 4); lids(o, 0.3 * win(f, 603, 615, 4, 2), 0); }
};
const noise = (o: Act, f: number, bean: boolean) => {
  const s = bean ? 1 : -1;
  if (f < 541) { if (f >= 528) { mouthAt(o, f, [[528, "wobble", 0.8]]); o.worry = 12; o.big = 0.6 * win(f, 528, 540, 3, 4); o.wide = 0.95; o.turn = mv(f, 0, [[525, 6, 0.42], [535, 5, 0.1]]); o.bend = -0.06 * win(f, 529, 545, 4, 2); o.look = [k1(f, [[526, 0], [528, 0.95], [535, 0.9], [538, 0]]), k1(f, [[526, 0], [528, -0.45], [535, -0.3], [538, 0]])]; } return; }
  if (f < 572) {   // what was THAT? both to the noise, a slow shrug, then nose to nose
    const L = bean ? 0 : 2; mouthAt(o, f, bean ? [[541, "wobble", 0.8], [555, "purse", 1], [566, "frown", 0.7]] : [[541, "o", 0.35], [550, "frown", 0.8], [566, "wobble", 0.7]]); o.turn = bean ? mv(f, 0.1, [[541, 6, 0.4], [552, 6, -0.12], [563, 6, 0.58]]) : mv(f, -0.1, [[543, 6, 0.3], [553, 6, 0.1], [564, 6, -0.58]]);
    o.look = bean ? [k1(f, [[541, 0.3], [543, 0.9], [551, 0.9], [553, 0], [561, 0], [563, 1]]), k1(f, [[543, -0.35], [551, -0.35], [553, 0.02]])] : [k1(f, [[543, 0], [545, 0.9], [552, 0.9], [554, 0], [562, 0], [564, -1]]), k1(f, [[545, -0.35], [552, -0.35], [554, 0.02]])];
    o.worry = 11; o.wide = 0.75; o.brow = 4; o.bL = bean ? 0 : 12 * win(f, 553, 573, 4, 2); o.bR = bean ? 12 * win(f, 552, 573, 4, 2) : 0; o.tilt = s * k1(f, [[541, 0], [549, 0.08], [557, -0.15], [562, -0.15], [568, 0.05]]); shrug(o, f, 551 + L, 565 + L, 1.1); return;
  }
  // THE AVALANCHE: heads pulled in between the shoulders, only the eyes follow it from right to left
  o.hop = 0; const d = mv(f, 0, [[572, 6, 1, 0.2, 0.18]]) * (1 - 0.35 * clamp01((f - 588) / 10)); o.sq = -0.085 * d + 0.006 * win(f, 577, 600, 4, 6) * Math.sin(f * 1.9 + (bean ? 0 : 1.5)); o.neck = -0.03 * d; o.shrug = 0.05 * d; o.lean = -s * 0.015 * d; o.tilt = -s * 0.06 * d; o.pitch = 0; o.happy = 0; o.big = 0.75 * win(f, 574, 604, 3, 2); o.wide = 1; o.lidL = o.lidR = 0;
  mouthAt(o, f, [[572, "o", 0.5], [576, "wobble", 0.9]]); o.worry = 14; o.brow = 9; o.look = [k1(f, [[572, 0], [574, 0.95], [581, 0.9], [592, -0.9], [600, -0.9]]), -0.45]; o.turn = k1(f, [[572, 0], [576, 0.32], [582, 0.28], [593, -0.3], [601, -0.32]]);
};
const pause = (o: Act, f: number, bean: boolean) => {
  if (f < BEAT.back) { mouthAt(o, f, [[657, "smile", 0.5], [680, "smile", 0.75]]); if (bean) { const p = win(f, 684, 700, 3, 1); o.lidR *= 1 - 0.8 * p; o.bR = 12 * p; o.look = [0, -0.7]; o.wide = 0.35 * p; } return; }   // (one eye opens: is it back?)
  const g = f - BEAT.back; o.big = 0.6 * win(g, 1, 9, 2, 4); mouthAt(o, f, [[694, "o", 0.45], [698, "grin", 1]]); o.happy = win(f, 701, 716, 2, 2); o.aR = [0.03 * win(g, 2, 20, 3, 4), 0.05 * win(g, 2, 20, 3, 4)]; o.aL = [...o.aR]; o.blush = 1;
};
const end = (o: Act, f: number, bean: boolean) => {
  const s = bean ? 1 : -1;
  if (f < 800) {
    o.blush = 1;
    if (f < 740) { o.wide = Math.max(o.wide, 0.35); o.happy = win(f, bean ? 726 : 729, 740, 2, 2); }
    else if (f < 776) { mouthAt(o, f, bean ? [[740, "half", 0.9], [750, "grin", 1]] : [[740, "smile", 0.7], [749, "o", 0.3], [756, "grin", 0.9]]); o.wide = Math.max(0.4, 0.9 * win(f, 749, 758, 2, 4)); if (bean) o.bR = 13 * win(f, 741, 750, 3, 2) + 13 * win(f, 762, 773, 2, 4); else o.bL = 13 * win(f, 743, 750, 3, 2) + 13 * win(f, 764, 774, 2, 4); o.neck += 0.02 * win(f, 760, 775, 4, 4); o.sq += 0.02 * win(f, 760, 775, 4, 4); lids(o, bean ? 0.3 * win(f, 762, 773, 3, 3) : 0, bean ? 0 : 0.3 * win(f, 764, 774, 3, 3)); }   // (you?: they lean up to the lens, one brow each)
    else { mouthAt(o, f, [[776, "grin", 1]]); nod(o, f, 787, 0.4); nod(o, f, 794, 0.25); o.happy = win(f, bean ? 788 : 790, 801, 2, 1); }
    return;
  }
  // THE LAST LAUGH: chests out, proud, eyes shut ... one peek ... nothing there; the slow turn to the goat; hic! up to the cloud; flat, to us
  const L = bean ? 0 : 1.5; o.hop = 0; o.happy = 0; o.lidL = o.lidR = 0; o.turn = s * mv(f, 0.12, [[800 + L, 5, 0.42], [809 + L, 6, 0.6], [820 + L, 4, 0.34], [826 + L, 4, 0.06]]);
  o.look = [s * k1(f, [[800, 0.4], [805, 0.7], [808 + L, 0.7], [810 + L, 1], [818, 1], [820 + L, 0.7], [825 + L, 0.7], [827 + L, 0]]), k1(f, [[800, -0.6], [808 + L, -0.7], [810 + L, -0.25], [818, -0.25], [820 + L, -0.95], [825 + L, -0.95], [827 + L, 0.02]])];
  if (f < 805 + L) { mouthAt(o, f, [[800, "grin", 1]]); o.happy = win(f, 798, 805 + L, 1, 1.5); o.wide = 0.4; o.brow = 11; } else mouthAt(o, f, bean ? [[806, "o", 0.35], [815, "flat", 0.7], [818, "o", 0.55], [826, "purse", 1]] : [[806, "o", 0.45], [818, "o", 0.6], [827, "wobble", 0.8]]);
  if (f >= 805 + L) { o.wide = 1; o.big = 0.7 * win(f, 805 + L, 815, 2, 5) + 0.8 * win(f, 818, 827, 1.5, 4); o.brow = k1(f, [[805, 10], [809, 16], [814, 2], [818, 17], [825, 4]]); o.worry = k1(f, [[806, 0], [813, 10], [818, 2], [826, 10]]); lids(o, 0.4 * win(f, 826 + L, 840, 2, 1)); }
  o.sq = 0.03 * win(f, 799, 808, 2, 4) - 0.05 * win(f, 805 + L, 811 + L, 2, 4) + jolt(f, 818 + L * 0.5, -0.05); o.bend = -s * 0.02 * win(f, 799, 808, 2, 4) - s * 0.01 * win(f, 817, 826, 2, 4);
  o.tilt = s * k1(f, [[800, -0.05], [806, 0], [814, 0.09], [818, 0], [823, -0.1], [829, 0.05]]); o.pitch = k1(f, [[800, -0.25], [808, -0.2], [812, 0], [819, 0], [822, -0.35], [827, 0]]); o.neck = -0.012 * win(f, 808, 818, 3, 2);
};

// ---------------- THE GOAT: slow, round, innocent ----------------
const gulp = (o: Act, f: number, f0: number) => {   // down it goes: a dip, eyes shut, the cheeks empty, the belly answers
  const g = f - f0; if (g < -4 || g > 16) return; o.cheek *= g < 0 ? 1 : 1 - win(g, 0, 16, 2, 6); o.chew *= 1 - win(g, -5, 14, 2, 4); o.neck += -0.022 * win(g, -4, 3, 3, 3) + 0.014 * win(g, 1, 8, 2, 4); lids(o, win(g, -3, 5, 2, 2)); o.sq += jolt(g, 3, 0.085, 4);
};
const goat = (o: Act, f0: number) => {
  const hs = hookSide(f0), f = hs ? clockOf(f0) : f0, G = (T: number[][]) => k1(f, T); o.jaw = (2 * Math.PI * f) / BEAT_P; o.wide = 0.5; const eat = o.chew;
  o.lidL = Math.max(o.lidL, 0.26 * eat); o.lidR = Math.max(o.lidR, 0.26 * eat); o.sq += 0.012 * eat * Math.sin(o.jaw + 0.6); o.tilt += 0.018 * eat * Math.sin(o.jaw * 0.5);   // (a content half-lidded chewer; the weight of the jaw goes through the whole goat)
  if (hs) {
    if (f < 31) { o.happy = win(f, 13, 26, 2, 2); o.look = [G([[-9, 0.3], [8, 0.3], [11, 0.9], [26, 0.7], [30, -0.2]]), G([[-9, 0.02], [28, 0.02], [30, -0.4]])]; }
    else if (f < 58) { o.cheek = Math.max(o.cheek, f >= 45 ? 1 : 0.3); o.look = [G([[45, 0.95], [48, 0.95], [50, -0.9], [57, -0.95]]), G([[45, 0], [49, 0], [51, -0.75]])]; o.brow = 10; if (f >= 45) { o.turn = mv(f, 0.2, [[48, 5, -0.3]]); o.chew = win(f, 45, 49, 1, 1); } }   // (caught? it looks away, cheeks full)
    else { o.look = [G([[72, -0.7], [78, -0.7], [80, 0.95], [87, 0.95], [89, -0.8], [97, -0.8]]), G([[72, -0.3], [79, 0], [87, 0], [90, -0.6]])]; o.turn = mv(f, -0.1, [[72, 6, 0.1], [90, 5, -0.25]]); o.brow = G([[72, 2], [88, 2], [91, 12]]); }
  } else if (f < 164) {
    const st = win(f, 141, 147, 1.5, 3); o.turn = mv(f, 0, [[126, 5, -0.25], [134, 5, 0.25], [140, 4, 0], [147, 5, 0.2]]); o.look = [G([[122, 0], [125, -0.85], [131, -0.85], [133, 0.85], [139, 0.85], [141, 0], [145, 0], [147, 0.8]]), G([[122, 0], [125, 0.35], [139, 0.35], [141, 0], [146, 0], [148, -0.7]])];
    if (f >= 122) { o.chew *= 1 - st; o.cheek = 1; o.lidL *= 1 - st; o.lidR *= 1 - st; o.wide = 0.5 + 0.5 * st; o.brow = 4 + 12 * st; }
    if (f >= 150) { o.turn = 0.12; o.wide = 0.6; o.chew = 0.8 * win(f, 154, 170, 3, 2); lids(o, 0.3); o.look = [G([[150, 0], [154, -0.8], [158, -0.8], [160, 0.8]]), 0.1]; o.brow = 6; o.sq -= jolt(f, 151, 0.1); }   // (everybody screams; the goat chews)
  } else if (f < 205) {
    if (f < 183) { const st = win(f, 175, 190, 2, 2); o.chew *= 1 - st; o.cheek = 1; o.turn = mv(f, 0.1, [[176, 5, -0.2]]); o.look = [G([[164, 0.3], [174, 0.3], [177, 0.95], [180, 0.95], [182, -0.6]]), G([[174, 0], [180, 0], [182, -0.6]])]; o.lidL *= 1 - st; o.lidR *= 1 - st; o.brow = 3 + 12 * st; }
    else { const st = win(f, 186, 196, 2, 3); o.cheek = 1; o.chew = 1 - st; o.turn = mv(f, -0.24, [[185, 5, 0.02], [195, 6, 0.2]]); o.look = [G([[183, -0.8], [185, -0.8], [187, 0], [195, 0], [197, 0.8]]), G([[183, -0.4], [187, 0], [195, 0], [197, -0.75]])]; const sb = Math.max(lidEnv(f, 191, 3, 1, 3), 0.3 * (1 - st)); o.lidL = o.lidR = sb; o.wide = 0.55 + 0.2 * st; o.brow = G([[183, 4], [187, 9], [195, 5], [198, 14]]); o.tilt = G([[183, 0.03], [189, -0.09], [195, -0.06], [200, 0.08]]); o.sq = 0.012 * o.chew * Math.sin(o.jaw + 0.6); }
  } else if (f < 246) { o.look = [G([[205, 0], [208, 0.8], [220, 0.8], [223, 0]]), -0.35]; o.wide = 0.7; o.cheek = 0.4; }
  else if (f < 285) {   // the golden C: love at first sight ... the C looks back: who, me?
    const love = win(f, 251, 276, 6, 2), aw = win(f, 275, 290, 2, 2); o.turn = mv(f, 0.2, [[249, 7, 0.5], [275, 5, -0.3], [281, 5, 0.05]]); o.look = [G([[246, 0.4], [250, 0.95], [275, 0.95], [277, -0.8], [281, -0.8], [283, 0.9]]), G([[246, 0], [252, -0.3], [274, -0.2], [277, -0.8], [281, -0.8], [283, -0.1]])]; o.wide = 0.6 + 0.4 * love; o.big = 0.25 * love; o.brow = G([[246, 4], [254, 13], [274, 13], [277, 8]]) + 6 * aw; o.lean = 0.055 * love; o.cheek = 0.45 * aw; o.lidL *= 1 - aw; o.lidR *= 1 - aw; o.sq += 0.02 * love;
  } else if (f < 416) { o.look = f < 357 ? [G([[333, 0.7], [342, 0.7], [345, 0]]), 0.1] : [G([[364, 0], [366, -1], [374, -0.9], [386, 0.75], [403, 0.75], [410, 1]]), G([[364, 0], [366, -0.3], [386, -0.8], [410, -0.5]])]; o.turn = f < 357 ? o.turn : mv(f, 0, [[366, 5, -0.35], [379, 8, 0.35], [404, 6, 0.5]]); o.wide = f < 364 ? 0.5 : 0.95; o.big = f < 364 ? 0 : 0.25; o.brow = f < 364 ? 4 : 13; }
  else if (f < 518) {   // (501: nobody answers C + H ... only somebody hungry looks up)
    o.turn = mv(f, -0.15, [[507, 5, 0.18]]); o.look = [G([[501, -0.45], [507, -0.45], [509, 0.45]]), -0.95]; o.pitch = -0.35; o.wide = 1; o.big = 0.4; o.brow = 14; o.cheek = 0.25; o.chew = 0; o.tilt = G([[501, -0.06], [509, 0.07]]); o.lidL = o.lidR = lidEnv(f, 505, 1, 1, 1);
  } else if (f < 601) {   // the avalanche? it has seen worse
    if (f < 541) { o.look = [G([[518, 0], [521, 0.9], [532, 0.9], [534, 0]]), -0.1]; }
    else if (f < 572) { o.cheek = Math.max(o.cheek, 0.6); o.look = [G([[545, 0], [547, -0.8], [555, -0.8], [557, 0.8], [565, 0.8], [567, 0]]), 0.3]; }
    else { o.hop = 0; o.sq = 0; o.turn = mv(f, 0, [[590, 6, -0.15]]); o.chew = 1; o.cheek = 1; o.wide = 0.5; o.lidL = o.lidR = Math.max(0.4, lidEnv(f, 584, 3, 2, 3)); o.look = [G([[572, 0], [588, 0], [590, -0.7]]), 0.05]; o.brow = 0; o.tilt = 0.03 * Math.sin(o.jaw * 0.5); o.sq = 0.014 * Math.sin(o.jaw + 0.6); }
  } else if (f < 657) { const st = win(f, 637, 648, 2, 3); o.chew *= 1 - st; o.cheek = 1; o.look = [G([[601, 0.6], [611, 0.6], [614, 0], [622, -0.7], [634, -0.7], [637, 0], [647, 0], [650, 0.8]]), G([[601, 0], [614, -0.8], [632, -0.8], [637, 0], [647, 0], [650, -0.5]])]; o.brow = 4 + 9 * st; lids(o, lidEnv(f, 643, 3, 1, 3)); }
  else if (f < 724) { if (f >= BEAT.back) { o.happy = win(f, 700, 720, 2, 2); o.wide = 0.8; o.look = [0.8, -0.5]; } else o.cheek = 0.35; }
  else if (f < 800) { o.cheek = 1; o.look = [G([[724, 0], [741, 0], [743, -0.85], [752, -0.85], [754, 0.85], [764, 0.85], [766, 0], [776, 0], [778, 0.7], [786, 0.7], [789, -0.7]]), G([[724, 0], [742, 0], [744, 0.3], [763, 0.3], [766, 0], [777, 0], [779, -0.8]])]; o.brow = 5 + 9 * win(f, 777, 799, 3, 2); }
  else {   // round as a ball: the frozen innocent; left? right? ... hic!
    o.fat = 1; o.hop *= 1.25; o.cheek = G([[800, 1], [816, 1], [818, 1.25], [820, 0.15]]); o.turn = mv(f, 0, [[811, 4, -0.18], [814, 4, 0.18], [818, 3, 0]]); o.look = [G([[800, 0], [809, 0], [811, -0.95], [813, -0.95], [815, 0.95], [817, 0.95], [819, 0]]), G([[800, -0.7], [805, -0.7], [808, 0]])]; o.wide = 0.9; o.big = 0.35 * win(f, 807, 819, 2, 1) + 0.7 * win(f, 818, 824, 1, 2); o.brow = G([[800, 12], [807, 6], [811, 12], [818, 19], [824, 8]]); o.happy = win(f, 824, 836, 2, 3); o.lidL = o.lidR = 0; o.chew = 0; o.sq += 0.08 * win(f, 814, 818.5, 3, 1);
  }
  for (const g of GOAT_BEATS.gulp) if (hs ? f0 < 101 && Math.abs(g - f) < 30 : !hs) gulp(o, f, g);
};
const base = (who: Who, t: number): Act => {
  const q = poseAt(who, t), o: Act = { ...q, p: [...q.p], look: [...q.look], hl: 0, hy: 0, bL: 0, bR: 0, worry: 0, big: 0, aR: [0, 0], aL: [0, 0], jaw: 0 }; if (!o.on) return o; const f = Math.round(t * FPS * 1000) / 1000, bean = who === "bean", bl = o.lidL, br = o.lidR;
  if (who === "goat") goat(o, f);
  else {
    if (hookSide(f)) beanHook(o, clockOf(f)); else if (f < 164) wait(o, f, bean); else if (f < 246) beat(o, f); else if (f < 518 || (f >= 601 && f < 657)) cave(o, f, bean); else if (f < 601) noise(o, f, bean); else if (f < 724) pause(o, f, bean); else end(o, f, bean);
    // the weight of a turn: one shoulder leads, the other arm trails; a soft held breath under every pose
    const s = o.turn; o.aR = [o.aR[0] + 0.02 * Math.max(0, -s), o.aR[1] + 0.05 * Math.max(0, -s)]; o.aL = [o.aL[0] + 0.02 * Math.max(0, s), o.aL[1] + 0.05 * Math.max(0, s)]; void bl; void br;
  }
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
    // (no one-frame snaps: every squash is spread over its neighbours, never across a cut)
    const nb = (g: number) => { if (g < c0 || CUTS.includes(Math.round(((g + TOTAL) % TOTAL)))) return g <= w && g >= c0 ? P(g).sq : o.sq; const q = P(g); return q.on ? q.sq : o.sq; }, sq = 0.5 * o.sq + 0.25 * nb(w - 1) + 0.25 * nb(w + 1);
    out = { ...o, sq, hl: Math.max(-0.5, Math.min(0.5, -9 * sx)), hy: Math.max(-1, Math.min(1, -7 * sy)) };
  }
  memo.set(key, out); if (memo.size > 400) memo.delete(memo.keys().next().value as string); return out;
};
