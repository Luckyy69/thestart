// OWNER: cast (agent c). BEAN for "Breathe It Out" (adapted from nostril's FINAL BEAN: the nose shrunk back to a normal BEAN nose, + the
// crouched FLASHLIGHT search, the thumb at the bed, the bedtime stretch-yawn, the GYM KIT (shorts, sneakers, sweatband), the jog, the
// lying sleeper's breathing + quilt mound, THE PEAK's PUFFED-CHEEK BLOWING meme head nbBlow).
// Original header (nostril): BEAN for "Nose Shifts" (the channel's BEAN: bean head, messy brown hair, the red nose (+ two clear NOSTRILS for the
// close-ups), the striped tee, joggers, sneakers, the green headset round his neck; shot 9 in soft blue moon PYJAMAS + bed hair).
// Drawings (BEAN units: soles y 975, centre x 300, 1 unit = SU * BEAN_SC m; head centre NB_HEAD):
//   nbBody   the standing body (walk = 4 drawings on frame pairs, chest swell) + the arms NOT marked front.
//   nbFront  the FRONT arms card (in front of the head card): the foreshortened "YOU" point at the lens, the finger ON a nostril,
//            the "two" fingers, the point UP.
//   nbHead   the head card: BEAN's eyes (fx_port drawEyeFace), lids, brows, the red nose with TWO NOSTRILS (each can flare / pinch, the
//            pressed side squashes), cheeks (puffed for the whoosh, hollow for the wheeze), hair (cap / bed hair) that STREAMS toward
//            his nose on a big inhale, the NOSE LEGS (tiny legs in tiny sneakers jogging under his nose), wink, sweat.
//   nbMeme   THE PEAK head: his LEFT nostril (screen-right) a HUGE JET INTAKE (fleshy rim pulsing on flare frame pairs, a dark throat,
//            swirl lines spinning on roar), the RIGHT one (screen-left) pinched into a snoring slit wearing a tiny NIGHTCAP + its snore
//            bubble with a tiny "z", BULGING eyes, strained brows, hair blown toward the intake, sweat drops flying into it.
//   nbBed    the BEDROOM figure (pyjamas): sitting on the bed edge (k 0) .. lying on his LEFT side (k 1: the card is rolled -90 deg by
//            cast.ts, so the drawing's right = world DOWN = the pillow), the yawn stretch, the duvet pulled up (snug), hands under his cheek.
// Arms are POSES (elbow + grip point + hand) blended continuously (mixPose): no pose snaps.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, HandK, zig, cl01, lerp, limb, tapered, drawHand, HAND_WRIST, ellPts } from "./cast_kit";
import { SKIN_B, B_A, UP_HEAD, leg, sneaker, torso, headset, hairCap, ear, JOG, JOG_DK, TEE, STRIPE, HAIR, SHOE, SOCK_R } from "./cast_bean";
import { drawEyeFace } from "./fx_port";

export const NB_HEAD: P2 = UP_HEAD;
export const EYE_X = 0.37 * B_A, EYE_Y = -0.05 * B_A, SCLERA: [number, number] = [24, 27];
export const IRIS_N = 12.5;
/** the red nose (head-local): centre + radii; the two nostrils sit under it (NOSTRIL_DX each side) */
export const NOSE_Y = 0.17 * B_A, NOSE_RX = 16.5, NOSE_RY = 13.5, NOSTRIL_DY = 6.5;
/** (QA fix) the nose is drawn NZ x bigger (a nose short: the nostrils + the finger press must read at phone size); NOSTRIL_DX is the
 *  drawn (scaled) nostril offset for fx */
export const NZ = 1.12;
const NDX = 7;
export const NOSTRIL_DX = NDX * NZ;
const NOSE_R = "#ff5a4a", NOSE_DK = "#c8302a", NOSTRIL = "#5a0e1a";
const PJ = "#86a8e6", PJ_DK = "#5a7ac4", PJ_PIPE = "#f4f0ff", MOON = "#ffe27a";
export const NB_SR: P2 = [214, 462], NB_SL: P2 = [386, 462];
const sm01 = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };

// ======================================================================================================================
// ARMS
// ======================================================================================================================
export type NbHand = HandK | "two" | "you" | "torch";
export type ArmP = { el: P2; gp: P2; hand: NbHand; ex: number };
export type Pose = { R: ArmP; L: ArmP; sh: number };
const A = (el: P2, gp: P2, hand: NbHand = "rest", ex = 0): ArmP => ({ el, gp, hand, ex });
/** the pose library (gp = the palm centre; R = his right arm = screen-LEFT) */
export const POSES = {
  stand: { R: A([194, 566], [206, 668], "rest", 0.25), L: A([406, 566], [394, 668], "rest", -0.25), sh: 0 },
  /** the foreshortened "YOU" point at the lens (R arm, on the FRONT card) */
  you: { R: A([236, 572], [262, 562], "you", 0), L: A([406, 566], [394, 668], "rest", -0.25), sh: -6 },
  walkA: { R: A([210, 566], [250, 660], "rest", 0.1), L: A([398, 562], [372, 656], "rest", -0.4), sh: 0 },
  walkB: { R: A([192, 562], [228, 656], "rest", 0.4), L: A([392, 566], [352, 660], "rest", -0.1), sh: 0 },
  /** "Try it.": his LEFT index finger raised beside his screen-right cheek, palm to us */
  invite: { R: A([194, 566], [206, 668], "rest", 0.25), L: A([470, 548], [452, 432], "point", -0.05), sh: -3 },
  /** the finger PRESSES his LEFT nostril (screen-right) from the side: the L hand on his screen-right cheek, the index along the ala */
  coverA: { R: A([194, 566], [206, 668], "rest", 0.25), L: A([480, 560], [424, 386], "point", -0.91), sh: -4 },
  /** the finger presses his RIGHT nostril (screen-left): the R hand mirrored */
  coverB: { R: A([120, 560], [176, 386], "point", 0.91), L: A([406, 566], [394, 668], "rest", -0.25), sh: -4 },
  /** the tiny "see?" shrug: both palms up at the hips */
  shrug: { R: A([176, 566], [182, 606], "open", -1.25), L: A([424, 566], [418, 606], "open", 1.25), sh: -16 },
  /** "Two shifts": two fingers UP beside his screen-left cheek (a V, palm to us) */
  two: { R: A([128, 520], [168, 404], "two", -0.2), L: A([406, 566], [394, 668], "rest", -0.25), sh: -4 },
  /** the point UP at the FOLLOW badge (L arm, straight up) */
  up: { R: A([194, 566], [206, 668], "rest", 0.25), L: A([450, 380], [444, 248], "point", 0), sh: -6 },
  /** "than when you went to BED": his LEFT thumb jerked over his shoulder toward the bed (screen-right) */
  // (QA fix B12) raised beside his head, ABOVE the display panel (it was hidden behind it)
  thumb: { R: A([194, 566], [206, 668], "rest", 0.25), L: A([500, 462], [470, 372], "thumb", -0.15), sh: -4 },
  /** the bedtime STRETCH-YAWN: both fists up beside his ears (never over the face) */
  stretch: { R: A([136, 470], [150, 372], "fist", -0.1), L: A([464, 470], [450, 372], "fist", 0.1), sh: -10 },
  /** the crouched FLASHLIGHT search (with crouch 1): the R hand on his knee, the L hand aims the torch down-right under the bed */
  search: { R: A([196, 590], [236, 676], "rest", 0.4), L: A([470, 560], [520, 640], "torch", 0.75), sh: 0 },
  /** the meme: fists clenched at his sides */
  clench: { R: A([190, 566], [200, 660], "fist", 0), L: A([410, 566], [400, 660], "fist", 0), sh: -10 },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;
export const mixArm = (a: ArmP, b: ArmP, u: number): ArmP => ({ el: mixP(a.el, b.el, u), gp: mixP(a.gp, b.gp, u), hand: u < 0.5 ? a.hand : b.hand, ex: lerp(a.ex, b.ex, u) });
export const mixPose = (a: Pose, b: Pose, u: number): Pose => (u <= 0 ? a : u >= 1 ? b : { R: mixArm(a.R, b.R, u), L: mixArm(a.L, b.L, u), sh: lerp(a.sh, b.sh, u) });
/** a pose from eased keys [frame, pose] (holds outside) */
export const poseKeys = (f: number, K: [number, Pose][]): Pose => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return mixPose(K[i][1], K[i + 1][1], sm01((f - K[i][0]) / (K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};

/** the V of two fingers (index + middle up, ring + little curled, the thumb across them), palm to us */
const twoHand = (p: Pen, skin: string, mirror: boolean) => {
  const g = p.g; g.save(); if (mirror) g.scale(-1, 1);
  limb(p, [[0, 40], [0, HAND_WRIST]], skin, 92, 5);
  const fing = (B: P2, a: number, L: number) => {
    const d: P2 = [Math.sin(a), -Math.cos(a)], n: P2 = [Math.cos(a), Math.sin(a)], w = 36;
    const pts: P2[] = [[B[0] + n[0] * w / 2 - d[0] * 6, B[1] + n[1] * w / 2 - d[1] * 6]];
    const T: P2 = [B[0] + d[0] * (L - w / 2), B[1] + d[1] * (L - w / 2)];
    pts.push([T[0] + n[0] * w / 2, T[1] + n[1] * w / 2]);
    for (let i = 1; i < 14; i++) { const th = (i / 14) * Math.PI; pts.push([T[0] + n[0] * Math.cos(th) * w / 2 + d[0] * Math.sin(th) * w / 2, T[1] + n[1] * Math.cos(th) * w / 2 + d[1] * Math.sin(th) * w / 2]); }
    pts.push([T[0] - n[0] * w / 2, T[1] - n[1] * w / 2], [B[0] - n[0] * w / 2 - d[0] * 6, B[1] - n[1] * w / 2 - d[1] * 6]);
    p.poly(pts, skin, 5);
  };
  fing([-30, -36], -0.28, 150); fing([6, -40], 0.12, 158);
  const palm = ellPts(0, 0, 70, 66, 40);
  p.poly(palm, skin, 0); p.clip(palm, () => p.ell(30, 30, 70, 60, rgba("#7a3a6a", 0.12), 0)); p.poly(palm, null, 5.5);
  for (let i = 0; i < 2; i++) p.poly(rrect(14 + i * 30 - 16, -40, 14 + i * 30 + 16, 18, 15, 6), skin, 4.5);
  p.poly(rrect(-40, -4, 46, 30, 16, 6), skin, 5);   // the thumb folded across the curled fingers
  g.restore();
};
/** a chunky cartoon FLASHLIGHT held in a fist, pointing along the hand (local -y): a red barrel, a yellow head, a bright lens */
const torchHand = (p: Pen, skin: string, mirror: boolean, tk = 1) => {
  const g = p.g; g.save(); if (mirror) g.scale(-1, 1);
  if (tk < 0.999) { g.translate(0, -30); g.scale(Math.max(0.05, tk), Math.max(0.05, tk)); g.translate(0, 30); }
  p.poly(rrect(-26, -300, 26, -30, 14), "#e8403a", 6);
  p.poly(rrect(-12, -290, -2, -50, 4), rgba(WHITE, 0.45), 0);
  p.poly([[-34, -300], [34, -300], [46, -370], [-46, -370]], "#ffd23a", 6);
  p.ell(0, -372, 48, 16, "#fffbe0", 6);
  p.ell(-14, -375, 14, 5, WHITE, 0);
  p.poly(rrect(-30, -150, 30, -128, 6), "#3a3a4a", 4);
  g.restore();
  drawHand(p, "fist", skin, mirror);
};
export const drawHandNB = (p: Pen, kind: NbHand, skin: string, mirror: boolean, tk = 1) => { if (kind === "two") twoHand(p, skin, mirror); else if (kind === "torch") { if (tk > 0.02) torchHand(p, skin, mirror, tk); else drawHand(p, "fist", skin, mirror); } else drawHand(p, kind === "you" ? "fist" : kind, skin, mirror); };
export const nArm = (p: Pen, sh: P2, el: P2, wr: P2, hand: NbHand, mirror: boolean, extra: number, pj: boolean, hk = 0.42, tk = 1) => {
  // (QA-B B12) a soft rubber-hose curve through the elbow (no hinge corner), a touch chunkier; the wrist seam is painted over below
  const curve = thru(sh, el, wr, 12);
  limb(p, curve, SKIN_B, 42, 5);
  if (pj) {
    const c = mixP(el, wr, 0.82);
    limb(p, [sh, el, c], PJ, 50, 5);
    const d: P2 = [wr[0] - el[0], wr[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / l, d[0] / l];
    p.stroke([[c[0] + n[0] * 24, c[1] + n[1] * 24], [c[0] - n[0] * 24, c[1] - n[1] * 24]], 6, PJ_PIPE);
  } else {
    const e = mixP(sh, el, 0.42);
    limb(p, [sh, e], TEE, 58, 5);
    const m = mixP(sh, e, 0.55), dd: P2 = [e[0] - sh[0], e[1] - sh[1]], dl = Math.hypot(dd[0], dd[1]) || 1, nn: P2 = [-dd[1] / dl, dd[0] / dl];
    p.stroke([[m[0] + nn[0] * 24, m[1] + nn[1] * 24], [m[0] - nn[0] * 24, m[1] - nn[1] * 24]], 11, rgba(STRIPE, 0.9));
  }
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHandNB(p, hand, SKIN_B, mirror, tk)), hk);
  // the forearm flows into the hand: an ink-free skin stroke over the wrist seam (stops short of the palm's ink)
  if (!pj && tk > 0.999 && hk <= 0.43 && hand !== "torch") { const v: P2 = [Math.sin(an), -Math.cos(an)], c0 = curve[8]; p.stroke([c0, [wr[0] + v[0] * 22, wr[1] + v[1] * 22]], 41, SKIN_B); }
};
export const wristOf = (A0: ArmP): P2 => {
  const d: P2 = [A0.gp[0] - A0.el[0], A0.gp[1] - A0.el[1]], l = Math.hypot(d[0], d[1]) || 1, back = A0.hand === "open" || A0.hand === "rest" ? 40 : 46;
  return [A0.gp[0] - (d[0] / l) * back, A0.gp[1] - (d[1] / l) * back];
};
/** the fingertip of a "point" arm (units): the index along the hand direction (for the nose press check) */
export const fingerTip = (A0: ArmP, hk = 0.42): P2 => {
  const wr = wristOf(A0), an = Math.atan2(wr[0] - A0.el[0], -(wr[1] - A0.el[1])) + A0.ex, L = (HAND_WRIST * 0.8 + 36 + 150) * hk;
  return [wr[0] + Math.sin(an) * L, wr[1] - Math.cos(an) * L];
};
/** (QA fix A#1) a "point" arm whose drawn INDEX FINGERTIP lands on `tip` (card units) with the finger along heading `an` (rad, 0 = up,
 *  + = toward screen-right), the elbow at `el`; mirror = his LEFT hand (screen-right arm): the finger sits on the other side of the palm */
export const armToTip = (tip: P2, an: number, el: P2, mirror: boolean, hk = 0.42): ArmP => {
  const L = (HAND_WRIST * 0.8 + 36 + 150) * hk, lat = (mirror ? 1 : -1) * 53.9 * hk;
  const W: P2 = [tip[0] - Math.sin(an) * L - Math.cos(an) * lat, tip[1] + Math.cos(an) * L - Math.sin(an) * lat];
  const d: P2 = [W[0] - el[0], W[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1;
  return { el, gp: [W[0] + (d[0] / l) * 46, W[1] + (d[1] / l) * 46], hand: "point", ex: an - Math.atan2(d[0], -d[1]) };
};
/** the foreshortened pointing hand aimed AT the lens (nose's "YOU" point). (QA fix B#4) the index finger comes straight AT us: no
 *  upright shaft, a fat round finger end (the foreshortened finger) in the middle of the fist with the nail on its top rim, the
 *  knuckles round it; emphasis ticks around the fingertip */
const pointAtYou = (p: Pen, c: P2, k: number, ph: number, pt: number, face?: P2) => local(p, c[0], c[1], -0.06 * pt, () => {
  p.poly(rrect(-66, -40, 62, 56, 30), SKIN_B, 5);
  for (let i = 0; i < 3; i++) p.arc(-34 + i * 30, 38, 15, 10, 200, 340, 3.5, rgba(INK, 0.6));
  p.poly(rrect(-88, -8, -52, 44, 14), SKIN_B, 4.5);
  const fk = sm01((pt - 0.22) / 0.3);
  if (fk > 0.02) local(p, 4, -18, 0, () => {
    p.ell(0, 0, 40, 38, SKIN_B, 5.5);
    p.arc(0, 6, 30, 22, 20, 160, 3, rgba(INK, 0.35));
    p.ell(0, -20, 22, 12, "#ffe4dc", 3.5); p.ell(-7, -23, 8, 4, "rgba(255,255,255,0.9)", 0);
    p.ell(0, 8, 13, 10, rgba("#e8a0a0", 0.5), 0);
  }, fk);
  if (pt > 0.6) {
    const r0 = 66 + (ph ? 5 : 0), g = p.g;
    // (QA fix B15) the emphasis ticks never cross his face: clipped OUTSIDE the face circle (local coords of this fist)
    g.save();
    if (face) {
      const a = 0.06 * pt, dx = (face[0] - c[0]) / k, dy = (face[1] - c[1]) / k, hx = Math.cos(a) * dx - Math.sin(a) * dy, hy = Math.sin(a) * dx + Math.cos(a) * dy;
      g.beginPath(); g.rect(-2000, -2000, 4000, 4000); g.arc(hx, hy, (1.18 * B_A) / k, 0, Math.PI * 2); g.clip("evenodd");
    }
    for (let i = 0; i < 6; i++) {
      const an = -Math.PI / 2 + (i - 2.5) * 0.55 + (ph ? 0.05 : -0.05);
      p.stroke([[4 + Math.cos(an) * r0, -18 + Math.sin(an) * r0], [4 + Math.cos(an) * (r0 + 24), -18 + Math.sin(an) * (r0 + 24)]], 6, INK);
    }
    g.restore();
  }
}, k);

// ======================================================================================================================
// BODY
// ======================================================================================================================
export type NbBodyS = {
  pose: Pose; light: number; ph: number; pj: boolean;
  /** which arms go on the FRONT card */ frontR: boolean; frontL: boolean;
  /** 0..1 walk cycle on + its 4-step phase */ walk: number; step: number;
  /** the "YOU" point: 0..1 how far the R fist comes at the lens (pose hand "you") */ point: number;
  /** chest swell (the big inhale) 0..1 */ chest: number;
  /** 0..1 the crouch (the flashlight search: hips + the whole upper body drop CROUCH_D units, knees out) */ crouch?: number;
  /** the GYM KIT (shorts, bare shins, sneakers; no headset) */ gym?: boolean;
  /** the jog's body drop (units) */ bob?: number;
  /** the flashlight's size 0..1 (it comes out of his pocket) */ tk?: number;
  /** (blind QA) his RIGHT arm not drawn (a 3D arm replaces it) */ noR?: boolean;
};
/** the crouch's upper-body drop (units) at crouch 1 */
export const CROUCH_D = 190;
const GYM_SHORTS = "#3a4aa8", GYM_SHORTS_DK = "#243080";
const pjTorso = (p: Pen, c: P2, RX: number, RY: number, light: number) => {
  const pts = blobPts(c[0], c[1], { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.012, seed: 33 }, 60);
  p.shadedFill(pts, PJ, PJ_DK, light, RX, 0.4);
  p.clip(pts, () => {
    for (let i = 0; i < 9; i++) {
      const x = c[0] - RX * 0.75 + (i % 3) * RX * 0.72 + (Math.floor(i / 3) % 2) * 22, y = c[1] - RY * 0.55 + Math.floor(i / 3) * RY * 0.5;
      if (i % 2) { p.ell(x, y, 11, 11, MOON, 0); p.ell(x + 5, y - 3, 9, 9, PJ, 0); }
      else local(p, x, y, 0.3, () => p.poly([[0, -9], [2.6, -3], [9, -3], [4, 1.5], [6, 8], [0, 4], [-6, 8], [-4, 1.5], [-9, -3], [-2.6, -3]], MOON, 0));
    }
    p.poly(rrect(c[0] - 8, c[1] - RY, c[0] + 8, c[1] + RY, 2), mul(PJ, [0.95, 0.95, 1]), 0);
    p.stroke([[c[0] - 8, c[1] - RY], [c[0] - 8, c[1] + RY]], 3, PJ_PIPE);
    for (let i = 0; i < 4; i++) p.dot(c[0], c[1] - RY * 0.55 + i * RY * 0.36, 5, PJ_PIPE);
  });
  p.inkRing(pts, 5, thickAngle(light), 0.4);
  for (const sd of [-1, 1]) p.poly([[c[0] + sd * 6, c[1] - RY * 0.98], [c[0] + sd * 52, c[1] - RY * 1.04], [c[0] + sd * 40, c[1] - RY * 0.72]], PJ, 4);
  for (const sd of [-1, 1]) p.stroke([[c[0] + sd * 52, c[1] - RY * 1.04], [c[0] + sd * 40, c[1] - RY * 0.72]], 3, PJ_PIPE);
};
const drawArms = (p: Pen, s: NbBodyS, layer: "body" | "front") => {
  const dY = upperDrop(s); if (dY) { p.g.save(); p.g.translate(0, dY); }
  const P = s.pose, sr: P2 = [NB_SR[0], NB_SR[1] + P.sh], sl: P2 = [NB_SL[0], NB_SL[1] + P.sh];
  const one = (S0: P2, A0: ArmP, mirror: boolean, isR: boolean) => {
    if ((isR ? s.frontR : s.frontL) !== (layer === "front")) return;
    if (isR && s.noR) return;
    if (A0.hand === "you") {
      // (QA fix A1) the pyjama sleeve (never the gym tee), and the retract (10-18) is a CROSS-FADE over the whole ramp from the
      // foreshortened point into the normal hanging arm (no hard swap when the pose hand changes)
      const c = A0.gp, k = sm01(s.point);
      if (k < 0.999) alpha(p, 1 - k, () => nArm(p, S0, A0.el, wristOf({ ...A0, hand: "rest" }), "rest", mirror, A0.ex, s.pj, 0.42, s.tk ?? 1));
      if (k > 0.001) alpha(p, k, () => {
        limb(p, [S0, mixP(S0, c, 0.5), c], SKIN_B, 46, 5);
        const e = mixP(S0, c, 0.4);
        if (s.pj) limb(p, [S0, e], PJ, 60, 5);
        else { limb(p, [S0, e], TEE, 60, 5); p.stroke([mixP(S0, e, 0.4), mixP(S0, e, 0.6)], 58, rgba(STRIPE, 0.9)); }
        pointAtYou(p, c, 0.5 + 0.62 * s.point, s.ph, s.point, NB_HEAD);
      });
      return;
    }
    nArm(p, S0, A0.el, wristOf(A0), A0.hand, mirror, A0.ex, s.pj, 0.42, s.tk ?? 1);
  };
  one(sr, P.R, false, true);
  one(sl, P.L, true, false);
  if (dY) p.g.restore();
};
/** the upper body's drop (units): the crouch + the jog bob */
export const upperDrop = (s: { crouch?: number; bob?: number }) => CROUCH_D * (s.crouch ?? 0) + (s.bob ?? 0);
/** the standing BODY card (+ the arms not on the front card) */
export const nbBody = (p: Pen, s: NbBodyS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, lt = s.light, w = s.walk, st = s.step, pj = s.pj, ck = sm01(s.crouch ?? 0), dY = upperDrop(s);
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, 662 + dY];
    const fw = w * (st === 0 ? sd : st === 2 ? -sd : 0), up = w * ((st === 1 && sd > 0) || (st === 3 && sd < 0) ? 1 : 0);
    // standing / walking knee + foot, mixed toward the crouch (knees out wide, feet planted)
    const knee: P2 = [lerp(300 + sd * 46 + fw * 10, 300 + sd * 128, ck), lerp(806 - 46 * up + 0.5 * (s.bob ?? 0), 846, ck)];
    const foot: P2 = [lerp(300 + sd * 44 + fw * 24, 300 + sd * 74, ck), 950 - 62 * up * (1 - ck) - 6 * Math.abs(fw)];
    if (pj) {
      limb(p, [hip, knee, foot], PJ, 66, 5);
      if (ck > 0.3) alpha(p, (ck - 0.3) / 0.7, () => p.ell(knee[0], knee[1], 38, 34, PJ, 4.5));
      p.ell(foot[0] - sd * 4, foot[1] + 18, 46, 20, "#f4c8dc", 5);
    } else if (s.gym) {
      // the GYM KIT: bare shins, white socks, sneakers; the shorts over the thighs
      const mid = mixP(hip, knee, 0.62);
      limb(p, [mid, knee, foot], SKIN_B, 50, 5);
      p.poly(rrect(foot[0] - 26, foot[1] - 30, foot[0] + 26, foot[1] + 8, 8), WHITE, 4);
      limb(p, [hip, mid], GYM_SHORTS, 74, 5);
      p.stroke([[mid[0] - 30, mid[1] - 6], [mid[0] + 30, mid[1] - 6]], 5, WHITE);
      sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, fw * 0.12 - up * sd * 0.15);
    } else { leg(p, [hip, knee, foot], 64); if (up > 0.1) p.ell(knee[0], knee[1], 34, 30, JOG, 0); sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, fw * 0.12 - up * sd * 0.15); }
  }
  const g = p.g; g.save(); g.translate(0, dY);
  p.ell(300, 650, 98, 46, pj ? PJ : s.gym ? GYM_SHORTS : JOG, 5);
  if (s.gym) p.poly(rrect(214, 626, 386, 646, 8), GYM_SHORTS_DK, 4);
  if (!pj && !s.gym) { p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4); p.stroke([[300, 640], [300, 660]], 3, rgba(JOG_DK, 0.5)); }
  p.poly(rrect(NB_HEAD[0] - 0.24 * B_A, NB_HEAD[1] + 0.5 * B_A, NB_HEAD[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  const ch = 1 + 0.07 * s.chest;
  if (pj) pjTorso(p, [300, 540 + P.sh * 0.3], 100 * ch, 112, lt); else torso(p, [300, 540 + P.sh * 0.3 - 4 * s.chest], 100 * ch, 112 + 4 * s.chest, lt, 0);
  if (!pj && !s.gym) headset(p, [NB_HEAD[0], NB_HEAD[1] + P.sh * 0.2], B_A); // (QA fix C18) a no-op now (cast_bean HEADSET_ON)
  g.restore();
  drawArms(p, s, "body");
  p.ol = olS;
};
/** the FRONT arms card (same units as the body) */
export const nbFront = (p: Pen, s: NbBodyS) => { const olS = p.ol; p.ol = 5; drawArms(p, s, "front"); p.ol = olS; };

// ======================================================================================================================
// THE HEAD
// ======================================================================================================================
export type Mouth = "sealed" | "meh" | "flat" | "smirk" | "smile" | "ooh" | "tight" | "wobble" | "grin" | "content" | "squeak" | "yawn" | "suck" | "tongue" | "gasp" | "scream" | "gritted" | "forced" | "pucker";
export type NbHeadS = {
  light: number; ph: number;
  /** iris radius, the shared look (x +1 = screen right), cross-eyes 0..1 */ R: number; look: P2; cross: number;
  /** lids 0..1, eye bulge 0..1 */ top: number; bot: number; bulge: number;
  /** brows: inner + outer dy (units, - = up); the screen-left brow up by browAsym (a knowing look) */ brow: [number, number]; browAsym: number;
  mouth: Mouth; mouthB?: Mouth; mouthK?: number;
  tilt: number; hair: "cap" | "bed";
  /** hair streaming toward his nose 0..1 */ blow: number;
  /** cheeks puffed (the whoosh) 0..1 / hollow (the wheeze) 0..1 */ cheeks: number; hollow: number;
  /** the nostrils: -1 pinched shut .. 0 normal .. 1 flared (nosR = his RIGHT = screen-left; nosL = his LEFT = screen-right) */ nosR: number; nosL: number;
  /** a finger presses the nose from this side (+1 screen-right, -1 screen-left) by this much (the nose squashes away from it) */ press: number;
  sweat: number; wink: number; blush: number;
  /** the NOSE LEGS 0..1 (grow out from under the nose) + the jog frame pair (0/1) */ legs: number; jog: number;
  /** the cheek pressed into the pillow (the head squashes on its screen-right side) 0..1 */ pillow: number;
  /** both eyes shut in a blissful arc 0..1 */ shut: number;
  /** the gym SWEATBAND 0/1 */ band?: number;
  /** (Two Noses) the nose is drawn by cast_tn_head (two noses, the clown nose, the siren) */ noseHide?: boolean;
  /** (Mosquito) the hair colour (PAL's ginger) */ hairCol?: string;
  /** (Mosquito) skip the kit's own eyes + brows (the caller draws cute eyes) */ noEyes?: boolean;
  /** (Two Noses) per-eye shut 0..1 [screen-left, screen-right] (overrides shut: THE PEEK opens one eye) */ shutE?: [number, number];
  /** extra sweat beads on the forehead (the sleeper, 0..1) */ beads?: number;
  /** (Two Noses) the mouth dropped by mouthDy units + scaled by mouthS (the hook's huge grin under the two big noses) */ mouthDy?: number; mouthS?: number;
  /** (Ghost) the STARE nose 0..1: the specular highlight shrinks to a faint rim sheen + the nostrils soften to dark red (inverted, the dot is
   *  the only dark point on the nose); hairUp 0..1: the hair stands ON END (spikes behind the cap); jaw 0..1: the scream jaw length */
  noseSoft?: number; hairUp?: number; jaw?: number;
  /** (Eyetwitch QA B2) a plain round red nose: ONE shine dot, no nostrils (never a pig nose / a ladybird) */
  noNostrils?: boolean;
  /** (Floating Arm) the colour DRAINS from the face top-down 0..1 (a pale-blue wash over the skin only), the screen-right eye TWITCH 0/1 */
  drain?: number; twitchE?: number;
  /** (Foot Six) the mouth shoved sideways by mouthDx units (THE SIDE-EYE's pucker pushed into one cheek) */
  mouthDx?: number;
  /** (Mirror Eyes) THE GAP: 1 = the irises + pupils GONE (clean white eyeballs, the lids + brows unchanged: never a blink); THE ZIP: the look x
   *  the pupils travel FROM (a motion smear in the sclera, zipK its strength) */
  blank?: number; zipFrom?: number; zipK?: number;
  /** (Home Smell) THE GREEN PUFFER: puff 0..~1.3 the cheeks balloon out (one inked silhouette with the head), green 0..1 the green tide
   *  rising from the chin to the brow (a wavy gauge line, tidePh its slosh phase), tears 0..1 fat tear beads welling at the lower lids,
   *  wiltH 0..1 the hair tufts flop over, tick 0..1 the twitch ticks beside the screen-right eye */
  puff?: number; green?: number; tidePh?: number; tears?: number; wiltH?: number; tick?: number;
};
export const headDefaultsNB = (light: number, ph: number): NbHeadS => ({
  light, ph, R: IRIS_N, look: [0, 0], cross: 0, top: 0, bot: 0, bulge: 0, brow: [0, 0], browAsym: 0, mouth: "meh", tilt: 0, hair: "cap", blow: 0,
  cheeks: 0, hollow: 0, nosR: 0, nosL: 0, press: 0, sweat: 0, wink: 0, blush: 0, legs: 0, jog: 0, pillow: 0, shut: 0,
});
export const browPair = (p: Pen, ex: number, ey: number, b: [number, number], asym: number, lift = 0) => {
  for (const s of [-1, 1]) {
    const x = s * ex, by = ey - SCLERA[1] - 11 - lift + (s < 0 ? -asym : 0.5 * asym);
    tapered(p, [x - s * 15, by + b[0]], [x + s * 17, by + b[1] + (s < 0 ? -0.4 * asym : 0)], 12, 7, INK);
  }
};
export const MOUTH_C = "#5a1424", TONGUE_C = "#ff6f86";
export const mouthN = (p: Pen, kind: Mouth, mx: number, my: number, ph: number) => {
  switch (kind) {
    case "meh": p.stroke(thru([mx - 20, my + 6], [mx, my + 2], [mx + 20, my + 6], 8), 7); break;
    case "flat": p.stroke([[mx - 18, my + 3], [mx + 18, my + 3]], 7); break;
    case "sealed": { // (Home Smell) lips SEALED tight on a held breath: a squeezed little pucker + strain creases at the corners
      p.ell(mx, my + 5, 13, 8.5, "#ff8a96", 4.5);
      p.stroke(thru([mx - 9, my + 5], [mx, my + 7], [mx + 9, my + 5], 6), 3.2, MOUTH_C);
      for (const sd of [-1, 1]) { p.stroke([[mx + sd * 17, my + 1], [mx + sd * 22, my - 3]], 3.2, rgba(INK, 0.65)); p.stroke([[mx + sd * 17, my + 9], [mx + sd * 22, my + 12]], 3.2, rgba(INK, 0.65)); }
      break;
    }
    case "tongue": { // concentrating: a tight little smile + the tongue tip poking out of the corner
      p.ell(mx + 15, my + 9, 6.5, 7.5, TONGUE_C, 3.5); p.stroke([[mx + 15, my + 6], [mx + 15, my + 12]], 1.8, rgba(MOUTH_C, 0.6));
      p.stroke(thru([mx - 20, my + 2], [mx - 2, my + 7], [mx + 18, my + 3], 8), 7); break;
    }
    case "smirk": p.stroke(thru([mx - 22, my + 6], [mx + 2, my + 8], [mx + 24, my - 6], 8), 7); p.arc(mx + 27, my - 3, 5, 6, 270, 450, 3.5); break;
    case "smile": p.stroke(thru([mx - 24, my - 2], [mx, my + 12], [mx + 24, my - 2], 10), 7); break;
    case "content": { p.stroke(thru([mx - 26, my - 2], [mx, my + 14], [mx + 26, my - 2], 10), 7); for (const sd of [-1, 1]) p.arc(mx + sd * 28, my - 1, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break; }
    case "ooh": p.ell(mx, my + 4, 9, 11, MOUTH_C, 5); break;
    case "suck": p.ell(mx, my + 4, 10, 7, "#ff8a96", 4.5); p.stroke([[mx - 4, my + 4], [mx + 4, my + 4]], 3, MOUTH_C); break;   // lips pursed shut: the inhale is ALL nose
    case "squeak": { // a strained, squeezed little "eee" mouth
      const m: P2[] = [...thru([mx - 16, my + 6], [mx, my - 1], [mx + 16, my + 6], 8), ...thru([mx + 16, my + 6], [mx, my + 11], [mx - 16, my + 6], 8).slice(1)];
      p.poly(m, WHITE, 4.5); p.clip(m, () => p.stroke([[mx - 16, my + 6], [mx + 16, my + 6]], 2.4, INK)); p.poly(m, null, 4.5); break;
    }
    case "pucker": { // (Foot Six) THE SIDE-EYE: a tiny tight knot of pressed lips SHOVED into one cheek (QA fix B9: muted, squashed sideways,
      // never glossy kissy lips): the knot + its crease ticks, the mouth's stretched flat corner back toward the centre, the puffed cheek
      p.stroke(thru([mx + 8, my + 3], [mx + 20, my + 1], [mx + 30, my + 4], 6), 3.6, rgba(INK, 0.7));
      p.ell(mx, my + 3, 9, 6.5, "#d8737c", 4.5);
      p.stroke(thru([mx - 5, my + 3], [mx + 1, my + 4.5], [mx + 6, my + 2.5], 6), 2.6, MOUTH_C);
      for (const an of [-1.25, 1.1]) p.stroke([[mx + Math.sin(an) * 11, my + 3 - Math.cos(an) * 7.5], [mx + Math.sin(an) * 15, my + 3 - Math.cos(an) * 11]], 2.4, rgba(INK, 0.5));
      // the cheek bulge it is shoved into (a fat crescent crease + a tiny highlight on the puff)
      p.stroke(thru([mx - 20, my - 12], [mx - 29, my + 3], [mx - 20, my + 18], 6), 4, rgba(INK, 0.6));
      p.ell(mx - 14, my - 6, 4, 2.5, rgba("#ffffff", 0.45), 0);
      break;
    }
    case "tight": p.stroke(thru([mx - 14, my + 4], [mx, my + 1], [mx + 14, my + 5], 8), 7); break;
    case "wobble": { const q: P2[] = []; for (let i = 0; i <= 12; i++) q.push([mx - 22 + i * 3.7, my + 4 + 3.6 * Math.sin(i * 1.6 + (ph ? 0.9 : 0)) - 5 * Math.sin((i / 12) * Math.PI)]); p.stroke(q, 7); break; }
    case "grin": {
      const m: P2[] = [...thru([mx - 30, my - 2], [mx, my + 22], [mx + 30, my - 2], 12), ...thru([mx + 30, my - 2], [mx, my + 4], [mx - 30, my - 2], 10).slice(1)];
      p.poly(m, MOUTH_C, 5); p.clip(m, () => { p.poly(rrect(mx - 30, my - 6, mx + 30, my + 6, 3), WHITE, 0); p.ell(mx + 4, my + 20, 14, 8, TONGUE_C, 0); }); p.poly(m, null, 5); break;
    }
    case "gasp": { // (Ghost) the frame-0 SHOCK: a tall round "O" (dark, a hint of tongue)
      const m = ellPts(mx, my + 10, 13, 21, 36);
      p.poly(m, MOUTH_C, 5); p.clip(m, () => p.ell(mx + 2, my + 27, 10, 7, TONGUE_C, 0)); p.poly(m, null, 5); break;
    }
    case "scream": { // (Ghost) THE HORROR: the jaw drops LONG (a tall rounded slot), top teeth, the tongue at the bottom, a tiny uvula
      const L = 70, m: P2[] = [];
      for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t); m.push([mx + c * (sn < 0 ? 24 : 20 + 4 * (1 - sn)), my + 4 + (sn < 0 ? sn * 12 : sn * L)]); }
      p.poly(m, MOUTH_C, 5);
      p.clip(m, () => { p.poly(rrect(mx - 24, my - 10, mx + 24, my + 1, 3), WHITE, 0); p.stroke([[mx - 24, my + 1], [mx + 24, my + 1]], 1.6, rgba(INK, 0.5)); p.ell(mx, my + L - 6, 17, 13, TONGUE_C, 0); p.ell(mx, my + 10, 3, 5, "#ff8a96", 0); });
      p.poly(m, null, 5); break;
    }
    case "gritted": { // (Floating Arm) THE STRAIN: a wide clenched slot of teeth (top + bottom rows, tooth gaps), the lips pulled back
      const m = rrect(mx - 25, my - 5, mx + 25, my + 13, 7);
      p.poly(m, WHITE, 0); p.clip(m, () => { p.stroke([[mx - 26, my + 4], [mx + 26, my + 4]], 2.6, INK); for (const x of [-15, -5, 5, 15]) p.stroke([[mx + x, my - 6], [mx + x, my + 14]], 2, rgba(INK, 0.55)); });
      p.poly(m, null, 5); for (const sd of [-1, 1]) p.stroke([[mx + sd * 25, my + 4], [mx + sd * 31, my + 1]], 4); break;
    }
    case "forced": { // (Floating Arm) THE MEME: a HUGE clenched-teeth FORCED GRIN, ALL teeth, the corners yanked up
      const top = thru([mx - 46, my - 12], [mx, my + 2], [mx + 46, my - 12], 14), bot = thru([mx + 46, my - 12], [mx, my + 34], [mx - 46, my - 12], 14).slice(1);
      const m: P2[] = [...top, ...bot];
      p.poly(m, WHITE, 0);
      p.clip(m, () => {
        p.stroke(thru([mx - 46, my - 10], [mx, my + 15], [mx + 46, my - 10], 14), 3, INK);
        for (let i = -4; i <= 4; i++) { const x = mx + i * 10.5, yt = my + 1 - 0.006 * (i * 10.5) ** 2; p.stroke([[x, yt - 14], [x, yt + 30]], 2.2, rgba(INK, 0.6)); }
        p.stroke(thru([mx - 40, my + 3], [mx, my + 30], [mx + 40, my + 3], 12), 3, rgba("#c8b8c8", 0.6));
      });
      p.poly(m, null, 5.5);
      for (const sd of [-1, 1]) { p.stroke(thru([mx + sd * 46, my - 12], [mx + sd * 53, my - 18], [mx + sd * 55, my - 26], 6), 4.5); p.stroke([[mx + sd * 50, my - 2], [mx + sd * 55, my + 6]], 3.5, rgba(INK, 0.7)); }
      break;
    }
    case "yawn": { // a huge tall yawn: the jaw drops, the tongue, the top teeth
      const m: P2[] = []; for (let i = 0; i < 36; i++) { const t = (i / 36) * Math.PI * 2; m.push([mx + Math.cos(t) * 26, my + 18 + Math.sin(t) * (Math.sin(t) < 0 ? 20 : 34)]); }
      p.poly(m, MOUTH_C, 5); p.clip(m, () => { p.ell(mx, my + 46, 20, 12, TONGUE_C, 0); p.poly(rrect(mx - 20, my - 4, mx + 20, my + 4, 3), WHITE, 0); }); p.poly(m, null, 5); break;
    }
  }
};
/** the nose: the red ball + its two nostrils (nosR = screen-left, nosL = screen-right; -1 pinched .. 1 flared) + the press squash */
export const noseDraw = (p: Pen, s: NbHeadS, x0: number, y0: number) => local(p, x0, y0, 0, () => {
  // (QA fix) a clear PRESS: the pressed side is pushed in (the ball shifts + squashes away from the finger, a dent crease), its
  // nostril squeezed into a slit; the open one flares wide
  const pr = s.press, ps = Math.sign(pr), pa = Math.abs(pr);
  // both nostrils pinched (the peg / the thumb + index): the ball SQUEEZED narrow + tall (QA A4: the pinch must read)
  const pin = Math.min(1, Math.max(0, (-Math.max(s.nosR, s.nosL) - 0.45) / 0.55));
  const cx = -ps * 3.2 * pa, rx = NOSE_RX * (1 - 0.16 * pa) * (1 - 0.3 * pin), ry = NOSE_RY * (1 + 0.08 * pa) * (1 + 0.16 * pin);
  for (const sd of [-1, 1]) {   // the flaring nostril wings bulge out under the ball
    const fl = Math.max(0, sd < 0 ? s.nosR : s.nosL);
    if (fl > 0.02) p.ell(cx + sd * (NOSE_RX * 0.72 + 2 * fl), 4, 7 + 4 * fl, 7 + 3 * fl, NOSE_R, 4);
  }
  p.ell(cx, 0, rx, ry, NOSE_R, 4.5);
  const so = cl01(s.noseSoft ?? 0);
  // (Ghost) the STARE nose: the highlight becomes a thin faint sheen on the upper-left rim (inverted, a big highlight is a dark blob)
  if (so < 0.999) alpha(p, 1 - so, () => p.ell(cx - 4.5, -4.5, 4.8, 3.2, rgba(WHITE, 0.85), 0));
  if (so > 0.001) alpha(p, so, () => p.arc(cx, 0, rx - 3.5, ry - 3.2, 200, 245, 1.8, rgba(WHITE, 0.45)));
  if (pa > 0.05) alpha(p, pa, () => p.stroke(thru([cx + ps * (rx - 4), -7], [cx + ps * (rx - 6.5), 0], [cx + ps * (rx - 4), 7], 6), 2.2, rgba(NOSE_DK, 0.9)));
  if (!s.noNostrils) for (const sd of [-1, 1]) {
    const n = sd < 0 ? s.nosR : s.nosL, nx = cx + sd * NDX * (1 + 0.15 * Math.max(0, n)) * (1 - 0.35 * pin), ny = NOSTRIL_DY;
    if (n > -0.45) {
      const k = Math.max(0.35, 1 + 0.55 * Math.max(0, n) - 1.4 * Math.max(0, -n)) * (1 - 0.35 * so);
      p.ell(nx, ny, 5.9 * k, 4.5 * k, NOSE_DK, 0, 0, 360, sd * 0.35);
      if (so < 0.999) p.ell(nx, ny + 0.4, 4.9 * k, 3.7 * k, so > 0.001 ? mixHex(NOSTRIL, NOSE_DK, 0.75 * so) : NOSTRIL, 0, 0, 360, sd * 0.35);
    } else {
      // pinched shut: a tiny squeezed slit + a pinch crease
      p.stroke(thru([nx - 5, ny - 1], [nx, ny + 1.5], [nx + 5, ny - 1], 6), 2.6, NOSTRIL);
      p.stroke([[nx + sd * 7, ny - 6], [nx + sd * 9, ny - 1]], 2, rgba(NOSE_DK, 0.8));
    }
  }
}, NZ);
const mixHex = (a: string, b: string, k: number) => {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16)), pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `rgb(${pa.map((v, i) => Math.round(v + (pb[i] - v) * k)).join(",")})`;
};
/** (Ghost) the hair ON END: brown spikes fanning up from the crown, BEHIND the cap (k 0..1 their length; ph a two-drawing quiver) */
export const hairOnEnd = (p: Pen, a: number, k: number, ph: number) => {
  if (k < 0.02) return;
  const n = 11;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), an = (u - 0.5) * 1.75 + (ph ? 0.025 : -0.025) * (i % 2 ? 1 : -1);
    const r0 = 0.82 * a, bx = Math.sin(an) * r0, by = -Math.cos(an) * r0 * 1.04, L = a * (0.3 + 0.42 * Math.sin(u * Math.PI)) * k;
    const d: P2 = [Math.sin(an * 0.8), -Math.cos(an * 0.8)], nn: P2 = [-d[1], d[0]], w = 0.11 * a;
    const tip: P2 = [bx + d[0] * (L + 0.2 * a), by + d[1] * (L + 0.2 * a)], mid: P2 = [bx + d[0] * (L * 0.5 + 0.1 * a), by + d[1] * (L * 0.5 + 0.1 * a)];
    p.poly([[bx + nn[0] * w, by + nn[1] * w], [mid[0] + nn[0] * w * 0.55, mid[1] + nn[1] * w * 0.55], tip, [mid[0] - nn[0] * w * 0.55, mid[1] - nn[1] * w * 0.55], [bx - nn[0] * w, by - nn[1] * w]], i % 2 ? HAIR : mul(HAIR, [1.22, 1.1, 1.04]), 4.5);
  }
};
/** the tiny NOSE LEGS: two little legs in tiny sneakers hanging from under the nose (k grows them in), jogging on frame pairs */
const noseLegs = (p: Pen, x0: number, y0: number, k: number, jog: number) => {
  if (k < 0.02) return;
  for (const sd of [-1, 1]) {
    const up = jog ? (sd < 0 ? 1 : 0) : (sd < 0 ? 0 : 1), L = 38 * k;   // (QA-B fix B7) short legs: the jog stays on his upper lip, the mouth clear
    const hip: P2 = [x0 + sd * 6, y0 + 9], knee: P2 = [x0 + sd * 9 + (up ? sd * 4 : 0), y0 + 9 + L * 0.5 - (up ? 10 * k : 0)], foot: P2 = [x0 + sd * 10, y0 + 9 + L - (up ? 18 * k : 0)];
    limb(p, [hip, knee, foot], NOSE_R, 8 * Math.max(0.4, k), 2.6);
    local(p, foot[0], foot[1] + 2, up ? -0.25 * sd : 0, () => {
      p.poly([[-7 * sd, 0], [-7 * sd, -5], [3 * sd, -6], [11 * sd, -2], [11 * sd, 2], [-7 * sd, 2]], SHOE, 2.4);
      p.poly([[-8 * sd, 1], [12 * sd, 1], [12 * sd, 4], [-8 * sd, 4]], WHITE, 2);
      p.ell(-4 * sd, -7, 3.5, 2, SOCK_R, 1.6);
    }, Math.max(0.4, k) * 1.25);
  }
};
/** hair streaming toward a head-local point (k 0..1: the inhale / the jet intake). (QA fix B#13) the strands grow out of the HAIR
 *  EDGE only (temples, sides, the fringe) and each is clamped short so its tip never enters the eye / cheek / mouth area: they read as
 *  the hair being pulled toward the nose, never as dark spikes round the eyes */
const blowStrands = (p: Pen, a: number, k: number, to: P2, ph: number, bulge = 0, eye: P2 = [EYE_X, EYE_Y]) => {
  if (k < 0.02) return;
  const er = 0.36 * a * (1 + 0.3 * bulge);
  const bad = (q: P2) => {
    for (const sd of [-1, 1]) if (Math.hypot(q[0] - sd * eye[0], (q[1] - eye[1]) * 0.9) < er) return true;
    return Math.abs(q[0]) < 0.78 * a && q[1] > -0.36 * a;   // the whole face below the fringe line
  };
  const roots: [number, number, number][] = [[-0.9, -0.36, 0.5], [-0.95, -0.08, 0.45], [0.9, -0.36, 0.5], [0.95, -0.08, 0.45], [-0.62, -0.62, 0.42], [0.62, -0.62, 0.42], [-0.2, -0.56, 0.3], [0.2, -0.56, 0.3]];
  roots.forEach(([x, y, L], i) => {
    const r: P2 = [x * a, y * a], d: P2 = [to[0] - r[0], to[1] - r[1]], dl = Math.hypot(d[0], d[1]) || 1, n: P2 = [d[0] / dl, d[1] / dl];
    let len = L * a * k;
    for (let it = 0; it < 12 && len > 0.06 * a; it++) { if (!bad([r[0] + n[0] * len, r[1] + n[1] * len]) && !bad([r[0] + n[0] * len * 0.6, r[1] + n[1] * len * 0.6])) break; len *= 0.82; }
    if (len < 0.07 * a) return;
    const w = 0.08 * a, nn: P2 = [-n[1], n[0]], kink = (ph ? 1 : -1) * (i % 2 ? 1 : -1) * 0.03 * a * k;
    const tip: P2 = [r[0] + n[0] * len, r[1] + n[1] * len], mid: P2 = [r[0] + n[0] * len * 0.5 + nn[0] * kink, r[1] + n[1] * len * 0.5 + nn[1] * kink];
    p.poly([[r[0] + nn[0] * w - n[0] * 0.08 * a, r[1] + nn[1] * w - n[1] * 0.08 * a], [mid[0] + nn[0] * w * 0.6, mid[1] + nn[1] * w * 0.6], tip, [mid[0] - nn[0] * w * 0.6, mid[1] - nn[1] * w * 0.6], [r[0] - nn[0] * w - n[0] * 0.08 * a, r[1] - nn[1] * w - n[1] * 0.08 * a]], i % 2 ? HAIR : mul(HAIR, [1.2, 1.1, 1.05]), 4);
  });
};
const bedHair = (p: Pen, a: number, lt: number, ph: number) => {
  const tufts: [number, number, number, number][] = [[-0.62, -0.78, -0.9, 0.5], [-0.3, -0.98, -0.35, 0.62], [0.05, -1.04, 0.15, 0.7], [0.36, -0.96, 0.55, 0.55], [0.7, -0.7, 1.1, 0.42], [-0.9, -0.3, -1.5, 0.38], [0.92, -0.2, 1.6, 0.3]];
  for (const [x, y, an, L] of tufts) local(p, x * a, y * a, an + (ph ? 0.01 : -0.01), () => p.poly([[-0.1 * a, 0.08 * a], [-0.02 * a, -L * a * 0.6], [0.04 * a, -L * a], [0.06 * a, -L * a * 0.5], [0.12 * a, 0.08 * a]], mul(HAIR, [1.1, 1.05, 1]), 4.5));
  hairCap(p, a, lt);
};
/** BEAN's head (head-local drawing at `at`, default NB_HEAD) */
export const nbHead = (p: Pen, s: NbHeadS, at: P2 = NB_HEAD) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, g = p.g, pl = s.pillow;
  local(p, at[0], at[1], s.tilt, () => {
    g.save();
    if (pl > 0.01) { g.translate(a, 0); g.scale(1 - 0.07 * pl, 1 + 0.03 * pl); g.translate(-a, 0); }
    hairOnEnd(p, a, s.hairUp ?? 0, s.ph);
    const pf = Math.max(0, s.puff ?? 0), gr0 = cl01(s.green ?? 0);
    for (const sd of [-1, 1]) local(p, -sd * 0.06 * a * Math.min(1, pf), -0.05 * a * Math.min(1, pf), 0, () => ear(p, sd, a, gr0 > 0.35 ? mixHex(skin, GREEN_F, 0.75 * cl01((gr0 - 0.35) / 0.3)) : skin));
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * (1 - 0.05 * s.hollow), y] as P2);
    const CK = puffCheeks(pf);
    if (CK) for (const q of CK) p.poly(q, skin, 6);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) glow(p, sd * 0.6 * a, 0.36 * a, 0.22 * a, "#ff7a8a", 0.3 + 0.35 * s.blush + 0.3 * s.cheeks);
      if (s.hollow > 0.02) for (const sd of [-1, 1]) glow(p, sd * 0.68 * a, 0.3 * a, 0.22 * a, "#b07890", 0.45 * s.hollow);
      // (Floating Arm) THE DRAIN: a pale-blue wash sliding DOWN the face (a soft lower edge), the colour gone from the top
      const dr = cl01(s.drain ?? 0);
      if (dr > 0.01) {
        const y1 = -1.05 * a + 2.3 * a * dr, gr = g.createLinearGradient(0, y1 - 0.35 * a, 0, y1 + 0.05 * a);
        gr.addColorStop(0, "rgba(176,214,240,0.9)"); gr.addColorStop(1, "rgba(176,214,240,0)");
        g.fillStyle = gr; g.fillRect(-1.3 * a, -1.3 * a, 2.6 * a, y1 + 0.05 * a + 1.3 * a);
      }
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (CK || gr0 > 0.001) pufferSkin(p, hp, CK, pf, gr0, s.tidePh ?? 0, skin);
    if (s.cheeks > 0.02) for (const sd of [-1, 1]) { const r = 0.2 * a * s.cheeks; p.ell(sd * 0.62 * a, 0.46 * a, r, r * 0.85, skin, 4); p.ell(sd * 0.62 * a, 0.48 * a, r * 0.6, r * 0.45, rgba("#ff8a9a", 0.5), 0); }
    if (s.hollow > 0.02) alpha(p, s.hollow, () => { for (const sd of [-1, 1]) p.stroke(thru([sd * 0.66 * a, 0.16 * a], [sd * 0.58 * a, 0.3 * a], [sd * 0.64 * a, 0.44 * a], 6), 4.5, rgba(INK, 0.75)); });
    // the eyes
    const ex = EYE_X, ey = EYE_Y, bu = s.bulge, scl: [number, number] = [SCLERA[0] * (1 + 0.3 * bu), SCLERA[1] * (1 + 0.34 * bu)];
    for (const sd of s.noEyes ? [] : [-1, 1]) {
      const wk = sd > 0 ? cl01(s.wink) : 0;
      if (wk > 0.3) { p.arc(sd * ex, ey + 6, 18, 12, 200, 340, 6); continue; }
      const shutV = s.shutE ? s.shutE[sd < 0 ? 0 : 1] : s.shut;
      if (shutV >= 0.45) { p.arc(sd * ex, ey + 8, 20, 14, 196, 344, 6.5); for (const k of [0, 1]) { const an = (sd < 0 ? 200 : 340) * Math.PI / 180 + sd * (k ? 0.18 : -0.1), r = 21; p.stroke([[sd * ex + Math.cos(an) * r, ey + 8 + Math.sin(an) * 14], [sd * ex + Math.cos(an) * (r + 9) + sd * 3, ey + 8 + Math.sin(an) * 14 - 6]], 4, INK); } continue; }
      const c = s.cross, lx = lerp(s.look[0], -sd * 0.95, cl01(c)), ly = lerp(s.look[1], 0.6, cl01(c));
      const tw = sd > 0 ? cl01(s.twitchE ?? 0) : 0;
      drawEyeFace(g, sd * ex, ey + 2 * tw, s.R * (1 - 0.3 * bu), { look: [lx, ly], sclera: scl, top: Math.max(s.top, wk, Math.min(0.995, shutV / 0.8), 0.42 * tw), bot: Math.max(s.bot, 0.3 * tw), skin, ink: 4.2, pupil: 0.4 - 0.16 * bu, flat: s.noseSoft ?? 0, iris: 1 - cl01(s.blank ?? 0), trail: s.zipFrom !== undefined ? [s.zipFrom, ly] : undefined, trailK: s.zipK ?? 0 });
    }
    if (!s.noEyes) browPair(p, ex, ey, s.brow, s.browAsym, 9 * bu);
    if ((s.tears ?? 0) > 0.01) tearBeads(p, ex, ey, cl01(s.tears ?? 0), s.ph);
    if ((s.tick ?? 0) > 0.05) alpha(p, cl01(s.tick ?? 0), () => { for (const an of [-0.55, 0, 0.55]) p.stroke([[ex + Math.cos(an) * 40, ey + Math.sin(an) * 40], [ex + Math.cos(an) * 54, ey + Math.sin(an) * 54]], 5, INK); });
    // (QA-B fix B7) with the nose legs out the mouth drops a little and is drawn OVER the tiny legs: it never disappears
    const mk = s.mouthB ? cl01(s.mouthK ?? 0) : 0, mx = s.mouthDx ?? 0, my = 0.45 * a + 16 * cl01(s.legs) + (s.mouthDy ?? 0), ms = s.mouthS ?? 1;
    const mouthN2 = (kind: Mouth) => (Math.abs(ms - 1) < 0.005 ? mouthN(p, kind, mx, my, s.ph) : local(p, mx, my, 0, () => mouthN(p, kind, 0, 0, s.ph), ms));
    const jy = s.legs > 0.3 && s.jog ? -3 : 0;
    noseLegs(p, 0, NOSE_Y + jy + 9 * (NZ - 1), s.legs, s.jog);
    if (mk < 0.999) alpha(p, 1 - mk, () => mouthN2(s.mouth));
    if (mk > 0.001 && s.mouthB) alpha(p, mk, () => mouthN2(s.mouthB as Mouth));
    if (!s.noseHide) noseDraw(p, s, 0, NOSE_Y + jy);
    if (s.hair === "bed") bedHair(p, a, lt, s.ph); else hairCap(p, a, lt, s.hairCol ?? HAIR, s.wiltH ?? 0);
    if (s.band) { const bd: P2[] = [...thru([-0.97 * a, -0.5 * a], [0, -0.66 * a], [0.97 * a, -0.5 * a], 12), ...thru([0.95 * a, -0.32 * a], [0, -0.48 * a], [-0.95 * a, -0.32 * a], 12)]; p.poly(bd, "#ff4a5a", 4.5); p.clip(bd, () => p.stroke(thru([-a, -0.42 * a], [0, -0.57 * a], [a, -0.42 * a], 12), 7, WHITE)); p.poly(bd, null, 4.5); }
    if ((s.beads ?? 0) > 0.02) for (const [x, y, r] of [[-0.42, -0.4, 0.9], [0.1, -0.46, 1.1], [0.5, -0.36, 0.8]] as [number, number, number][]) local(p, x * a, y * a, 0, () => { p.poly([[0, -12], [7, 2], [6, 7], [0, 10], [-6, 7], [-7, 2]], "#bfe8ff", 3); p.ell(-2, 2, 2, 3, rgba(WHITE, 0.9), 0); }, r * (s.beads ?? 0));
    blowStrands(p, a, s.blow, [0, NOSE_Y], s.ph, s.bulge);
    if (s.sweat > 0.05) local(p, -0.9 * a, -0.45 * a + (s.ph ? 3 : 0), -0.3, () => p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5), 0.6 + 0.5 * s.sweat);
    g.restore();
  });
  p.ol = olS;
};
// ---------------- (Home Smell) THE GREEN PUFFER layers ----------------
const GREEN_F = "#8fd062", GREEN_D = "#4f9a3a";
/** the two balloon cheeks (head-local) at puff pf (null when flat): inside the head outline while small, ENORMOUS at 1 (+ the spring's overshoot) */
export const puffCheek = (pf: number) => ({ cx: 0.56 * B_A + 0.06 * B_A * Math.min(1.3, pf), cy: 0.5 * B_A, r: 0.5 * B_A * Math.min(1.3, pf) });
const puffCheeks = (pf: number): P2[][] | null => {
  if (pf < 0.01) return null;
  const C = puffCheek(pf);
  return [-1, 1].map((sd) => ellPts(sd * C.cx, C.cy, C.r, C.r * 0.93, 48));
};
const area2n = (q: P2[]) => { let v = 0; for (let i = 0; i < q.length; i++) { const u = q[i], w = q[(i + 1) % q.length]; v += u[0] * w[1] - w[0] * u[1]; } return v; };
/** the cheek fills over the head's own ink (one silhouette), the balloon sheen + creases, then the GREEN TIDE clipped to head + cheeks */
const pufferSkin = (p: Pen, hp: P2[], CK: P2[][] | null, pf: number, green: number, tph: number, skin: string) => {
  const g = p.g, a = B_A;
  if (CK) {
    const C = puffCheek(pf);
    for (const sd of [-1, 1]) p.ell(sd * C.cx, C.cy, C.r - 3, C.r * 0.93 - 3, skin, 0);
  }
  const sgn = Math.sign(area2n(hp)), parts = [hp, ...(CK ?? []).map((q) => (Math.sign(area2n(q)) === sgn ? q : [...q].reverse()))];
  const union = () => { g.beginPath(); for (const q of parts) { q.forEach(([x0, y0], i) => { const [x, y] = p.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); } };
  g.save(); union(); g.clip();
  if (CK) { const C = puffCheek(pf); for (const sd of [-1, 1]) glow(p, sd * C.cx, C.cy + 0.05 * a, C.r * 0.8, "#ff6a7a", 0.28 * Math.min(1, pf) * (1 - 0.7 * green)); }
  if (green > 0.001) {
    // the tide line climbs from below the chin (y 1.2a) to the brow (-0.82a), sloshing a little (a gauge filling up)
    const yl = 1.25 * a - 2.07 * a * green, top: P2[] = [];
    for (let i = 0; i <= 24; i++) { const x = -1.6 * a + (3.2 * a * i) / 24; top.push([x, yl + 0.035 * a * Math.sin(i * 0.9 + tph * 6.283)]); }
    const body: P2[] = [...top, [1.6 * a, 1.8 * a], [-1.6 * a, 1.8 * a]];
    const gr = g.createLinearGradient(0, p.P(0, yl)[1], 0, p.P(0, yl + 1.2 * a)[1]);
    gr.addColorStop(0, rgba(GREEN_F, 0.92)); gr.addColorStop(1, rgba(GREEN_D, 0.95));
    g.beginPath(); body.forEach(([x0, y0], i) => { const [x, y] = p.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); g.fillStyle = gr; g.fill();
    // the bright meniscus line on the tide's surface + a few rising bubbles
    p.stroke(top, 5, rgba("#d8ffb0", 0.85));
    for (const [x, k] of [[-0.5, 0.3], [0.42, 0.62], [0.05, 0.85]] as [number, number][]) { const y = yl + (0.25 + 0.5 * ((tph + k) % 1)) * a; if (y < 1.15 * a) p.ell(x * a, y, 0.05 * a, 0.05 * a, rgba("#e8ffd0", 0.55), 0); }
  }
  g.restore();
  // re-ink the ONE silhouette (the tide covered the inner half of the outline): each part's outline only where no other part covers it
  if (green > 0.001) parts.forEach((q, i) => {
    g.save(); g.beginPath();
    const [bx0, by0] = p.P(-3 * a, -3 * a), [bx1, by1] = p.P(3 * a, 3 * a);
    g.rect(Math.min(bx0, bx1), Math.min(by0, by1), Math.abs(bx1 - bx0), Math.abs(by1 - by0));
    parts.forEach((o, j) => { if (j !== i) o.forEach(([x0, y0], k) => { const [x, y] = p.P(x0, y0); if (k) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); });
    g.clip("evenodd");
    p.poly(q, null, 5.5);
    g.restore();
  });
  if (CK) {
    const C = puffCheek(pf);
    for (const sd of [-1, 1]) {
      p.ell(sd * (C.cx + 0.22 * C.r), C.cy - 0.5 * C.r, 0.34 * C.r, 0.17 * C.r, rgba(WHITE, 0.6), 0, 0, 360, sd * 0.5);
      p.arc(sd * C.cx, C.cy, C.r * 0.97, C.r * 0.9, sd > 0 ? 196 : -16, sd > 0 ? 244 : -64, 4.5, rgba(INK, 0.7 * Math.min(1, pf * 1.5)));
      for (let i = 0; i < 3; i++) { const an = (sd > 0 ? 0 : Math.PI) + sd * (-0.28 + 0.28 * i); p.stroke([[sd * C.cx + Math.cos(an) * C.r * 0.8, C.cy + Math.sin(an) * C.r * 0.8], [sd * C.cx + Math.cos(an) * C.r * 0.9, C.cy + Math.sin(an) * C.r * 0.9]], 3.4, rgba(INK, 0.45 * Math.min(1, pf))); }
    }
  }
};
/** FAT TEAR BEADS welling on both lower lids (k 0..1), wobbling on frame pairs */
const tearBeads = (p: Pen, ex: number, ey: number, k: number, ph: number) => {
  for (const sd of [-1, 1]) local(p, sd * (ex + 10), ey + 30 + 10 * k + (ph ? 1.5 : 0), 0, () => {
    p.poly([[0, -15], [11, 3], [11, 12], [0, 20], [-11, 12], [-11, 3]], "#bfe8ff", 4);
    p.ell(-3.5, 4, 3.4, 5.5, rgba(WHITE, 0.95), 0);
  }, 0.55 + 0.75 * k);
  for (const sd of [-1, 1]) p.stroke(thru([sd * ex - 20, ey + 22], [sd * ex, ey + 28], [sd * ex + 20, ey + 22], 8), 4.5, rgba("#8ad8ff", 0.85 * k));
};
/** the drawn nose centre relative to the head centre (units): the nostrils' midpoint */
export const NOSE_OFF: P2 = [0, NOSE_Y + NZ * (NOSTRIL_DY - 2)];

// ======================================================================================================================
// THE PEAK: THE JET-INTAKE MEME HEAD (head-local at NB_HEAD; the card zooms it)
// ======================================================================================================================
export type MemeS = { light: number; flare: number; roar: number; sweat: number; snore: number; hair: number; ph: number };
/** the giant LEFT nostril (screen-right): its centre + radius (head-local units) */
export const INTAKE_C: P2 = [0.36 * B_A, 0.36 * B_A];
export const INTAKE_R = 0.34 * B_A;
/** the pinched RIGHT nostril (screen-left): its slit centre (head-local) */
export const SLIT_C: P2 = [-0.24 * B_A, 0.38 * B_A];
export const nbMeme = (p: Pen, s: MemeS) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, skin = SKIN_B, lt = s.light, g = p.g, fl = s.flare, ph = s.ph;
  local(p, NB_HEAD[0], NB_HEAD[1], 0, () => {
    // ---- ears + the head (a strained flush) ----
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 1.03, y * 1.03] as P2);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      glow(p, 0, 0.2 * a, 1.1 * a, "#ff5a6a", 0.28);
      for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.4 * a, 0.26 * a, "#ff4a6a", 0.5);
      for (let i = 0; i < 3; i++) p.stroke(thru([(0.74 + 0.07 * i) * a, (0.0 + 0.05 * i) * a], [(0.7 + 0.05 * i) * a, (0.14 + 0.05 * i) * a], [(0.76 + 0.04 * i) * a, (0.26 + 0.05 * i) * a], 6), 3.5, rgba("#c85a6a", 0.55));
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    // ---- the hair, BLOWN toward the intake ----
    local(p, 0.05 * a * s.hair, 0.02 * a * s.hair, 0.08 * s.hair, () => hairCap(p, a * 1.02, lt));
    blowStrands(p, a, 0.9 * s.hair, INTAKE_C, ph, 0.25, [0.4 * a, -0.3 * a]);
    // ---- BULGING eyes (pin pupils, staring at us in panic) + strained zigzag brows ----
    const ex = 0.4 * a, ey = -0.3 * a;
    for (const sd of [-1, 1]) {
      const scl: [number, number] = [31 + (ph ? 1.5 : 0), 34 + (ph ? 1.5 : 0)];
      drawEyeFace(g, sd * ex, ey, 10.5, { look: [0.06 * sd, -0.05], sclera: scl, skin, ink: 4.8, pupil: 0.3, shine: true });
      for (let i = 0; i < 2; i++) { const an = (sd < 0 ? 2.7 : 0.3) + (i ? 0.5 : -0.4); p.stroke(thru([sd * ex + Math.cos(an) * 30, ey + Math.sin(an) * 32], [sd * ex + Math.cos(an + 0.12) * 22, ey + Math.sin(an + 0.12) * 24], [sd * ex + Math.cos(an) * 17, ey + Math.sin(an) * 19], 5), 2.2, rgba("#e8303a", 0.7)); }
      p.stroke(zig([sd * 0.16 * a, ey - 44 + (ph ? -2 : 0)], [sd * 0.66 * a, ey - 56], 5, 3, sd + 7 + ph), 11);
    }
    // ---- the mouth: clamped shut (it is ALL nose), a strained wavering line ----
    const mq: P2[] = []; for (let i = 0; i <= 12; i++) mq.push([-0.2 * a + i * 0.03 * a, 0.8 * a + 3.2 * Math.sin(i * 1.7 + (ph ? 1 : 0))]);
    p.stroke(mq, 7);
    // ---- the nose ball ----
    const nc: P2 = [0.04 * a, 0.16 * a];
    p.ell(nc[0], nc[1], 0.3 * a, 0.25 * a, NOSE_R, 5);
    p.ell(nc[0] - 0.1 * a, nc[1] - 0.1 * a, 0.09 * a, 0.055 * a, rgba(WHITE, 0.85), 0);
    // ---- THE JET INTAKE (his LEFT nostril, screen-right) ----
    const R0 = INTAKE_R * (1 + (fl ? 0.08 : 0)), C = INTAKE_C;
    for (let i = 0; i < 12; i++) {   // motion ticks round the rim (the roar), never up-left toward the eye
      const an = (i / 12) * Math.PI * 2 + s.roar * (Math.PI * 2 / 12) * 2;
      if (Math.sin(an) < -0.3 && Math.cos(an) < 0.5) continue;
      const r1 = R0 * 1.3, r2 = R0 * (1.52 + (i % 2) * 0.1);
      p.stroke([[C[0] + Math.cos(an) * r1, C[1] + Math.sin(an) * r1], [C[0] + Math.cos(an + 0.22) * r2, C[1] + Math.sin(an + 0.22) * r2]], 5, INK);
    }
    const rim = ellPts(C[0], C[1], R0 * 1.22, R0 * 1.16, 48);
    p.poly(rim, "#ff6a64", 5.5);
    p.clip(rim, () => { glow(p, C[0] - 0.3 * R0, C[1] - 0.4 * R0, R0 * 0.8, "#ffb0a0", 0.6); p.ell(C[0], C[1] + R0 * 0.4, R0 * 1.3, R0 * 0.6, rgba(NOSE_DK, 0.35), 0); });
    const throat = ellPts(C[0], C[1], R0, R0 * 0.94, 48);
    p.path(throat, true);
    const gr = g.createRadialGradient(C[0], C[1], 0, C[0], C[1], R0);
    gr.addColorStop(0, "#08020a"); gr.addColorStop(0.55, "#2a0610"); gr.addColorStop(1, "#7a1424");
    g.fillStyle = gr; g.fill();
    p.clip(throat, () => {
      for (let k = 0; k < 3; k++) {
        const pts: P2[] = [];
        for (let i = 0; i <= 16; i++) { const u = i / 16, an = s.roar * Math.PI * 2 + (k / 3) * Math.PI * 2 + u * 3.2, r = R0 * (0.95 - 0.85 * u); pts.push([C[0] + Math.cos(an) * r, C[1] + Math.sin(an) * r * 0.94]); }
        p.stroke(pts, 7 - k * 0.5, rgba("#ffd0d8", 0.5));
      }
    });
    p.poly(throat, null, 5);
    for (let i = 0; i < 5; i++) { const an = 2.2 + i * 0.32, r = R0; p.stroke(thru([C[0] + Math.cos(an) * r, C[1] + Math.sin(an) * r], [C[0] + Math.cos(an + 0.08) * r * 0.9, C[1] + Math.sin(an + 0.08) * r * 0.9], [C[0] + Math.cos(an + 0.2) * r * 0.78, C[1] + Math.sin(an + 0.2) * r * 0.78], 5), 3, INK); }
    // ---- THE PINCHED RIGHT NOSTRIL (screen-left): a snoring slit with a tiny NIGHTCAP ----
    const S = SLIT_C;
    p.stroke(thru([S[0] - 10, S[1] - 1], [S[0], S[1] + 3], [S[0] + 10, S[1] - 1], 6), 3.4, NOSTRIL);
    for (const sd of [-1, 1]) p.stroke([[S[0] + sd * 12, S[1] - 8], [S[0] + sd * 15, S[1] - 2]], 2.4, rgba(NOSE_DK, 0.9));
    local(p, S[0] - 4, S[1] - 12, -0.35, () => {
      const cone: P2[] = [[-14, 6], [14, 6], [6, -10], [-6, -26], [-20, -30], [-14, -14]];
      p.poly(cone, "#6a8ae8", 3.2);
      p.clip(cone, () => { for (const y of [-2, -14, -26]) p.stroke([[-30, y], [30, y - 6]], 4, "#f4f0ff"); });
      p.poly(cone, null, 3.2);
      p.poly(rrect(-16, 2, 16, 9, 3), "#f4f0ff", 2.6);
      p.ell(-22, -31, 5.5, 5.5, "#ffe27a", 2.4);
    });
    // ---- the SNORE BUBBLE out of the slit (swells + shrinks on a slow breath, never pops) + a tiny "z" ----
    const sb = s.snore, br = 6 + 22 * sb, bc: P2 = [S[0] - 0.06 * a - br * 0.72, S[1] + 4 + br * 0.5];
    p.ell(bc[0], bc[1], br, br * 0.92, rgba("#e8f4ff", 0.55), 3.2);
    p.ell(bc[0] - br * 0.35, bc[1] - br * 0.35, br * 0.22, br * 0.14, rgba(WHITE, 0.9), 0, 0, 360, -0.6);
    p.arc(bc[0] + br * 0.1, bc[1] + br * 0.1, br * 0.6, br * 0.55, 20, 80, 2, rgba("#9ab8e0", 0.7));
    local(p, S[0] - 0.62 * a, S[1] - 0.12 * a - 6 * sb, -0.15, () => { const z: P2[] = [[-7, -7], [7, -7], [-7, 7], [7, 7]]; p.stroke(z, 7, INK); p.stroke(z, 3, "#c8d0ff"); }, 0.9 + 0.25 * sb);
    // ---- sweat: beads on the temples + drops FLYING toward the intake (two drawings) ----
    for (const sd of [-1, 1]) local(p, sd * 0.86 * a, -0.6 * a + (ph ? 4 : 0), sd * 0.4, () => { p.poly([[0, -15], [8, 1], [9, 7], [0, 13], [-9, 7], [-8, 1]], "#bfe8ff", 3.5); p.ell(-3, 4, 2.5, 4, rgba(WHITE, 0.85), 0); });
    const fly: [number, number, number][] = s.sweat ? [[1.0, -0.16, 0.7], [1.2, 0.04, 0.9]] : [[1.1, -0.3, 0.6], [1.32, 0.14, 1.0]];
    for (const [x, y, r] of fly) local(p, x * a, y * a, Math.PI / 2 + r, () => { p.poly([[0, -12], [7, 1], [0, 10], [-7, 1]], "#bfe8ff", 3); for (const k of [0, 1]) p.stroke([[-10 - 8 * k, 12 + 6 * k], [-4 - 8 * k, 4 + 6 * k]], 3, rgba(INK, 0.6)); });
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE BEDROOM FIGURE (pyjamas): sit (k 0) .. lie on his LEFT side (k 1; cast.ts rolls the card -90 deg about the hip)
// ======================================================================================================================
/** the hip / seat point of the bed drawing (units) */
export const BED_HIP: P2 = [300, 722];
/** the head centre of the bed drawing (units) */
export const BED_HEAD: P2 = [300, 402];
export type NbBedS = { light: number; ph: number; k: number; yawn: number; duvet: number; /** breathing 0..1 */ chest?: number; /** the lying QUILT MOUND over him (shots 4-6) 0..1 */ mound?: number };
export const nbBed = (p: Pen, s: NbBedS) => {
  const olS = p.ol; p.ol = 5;
  const k = s.k, lt = s.light;
  // legs: sitting = thighs toward the lens (short) + shins down to the floor; lying = curled along the body axis, knees bent
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 40, 728];
    // (QA-B fix A1) sitting: a short foreshortened thigh to a round knee, the shins DANGLING off the bed edge (feet off the floor)
    const knee: P2 = [lerp(300 + sd * 54, 300 + sd * 30 + 34, k), lerp(796, 846, k)];
    const foot: P2 = [lerp(300 + sd * 62, 300 + sd * 24 + 8, k), lerp(892, 946, k)];
    limb(p, [hip, knee, foot], PJ, 66, 5);
    p.stroke([[knee[0] - 20, knee[1] - 4], [knee[0] + 20, knee[1] - 4]], 3, rgba(PJ_DK, 0.6));
    if (k < 0.5) alpha(p, 1 - k * 2, () => { p.ell(foot[0] - sd * 4, foot[1] + 18, 46, 20, "#f4c8dc", 5); p.ell(foot[0] - sd * 4, foot[1] + 10, 30, 10, rgba(WHITE, 0.6), 0); });
    // sitting: the thighs come AT the lens: a foreshortened thigh + a round knee (reads as seated, not standing)
    if (k < 0.5) alpha(p, 1 - k * 2, () => { p.ell(300 + sd * 50, 764, 54, 46, PJ, 5); p.ell(300 + sd * 52, 774, 32, 24, rgba(PJ_DK, 0.35), 0); p.ell(300 + sd * 42, 752, 18, 9, rgba(WHITE, 0.35), 0); p.ell(300 + sd * 52, 796, 34, 24, PJ, 4.5); });
    else alpha(p, (k - 0.5) * 2, () => p.ell(foot[0], foot[1] + 12, 26, 18, SKIN_B, 4.5));
  }
  p.ell(300, 712, 98, 46, PJ, 5);
  p.poly(rrect(BED_HEAD[0] - 0.24 * B_A, BED_HEAD[1] + 0.5 * B_A, BED_HEAD[0] + 0.24 * B_A, 530, 14), SKIN_B, 4.5);
  pjTorso(p, [300, 600], 100 * (1 + 0.06 * (s.chest ?? 0)), 112, lt);
  // arms: sitting = hands on the knees; the yawn = a stretch (fists up beside the head); lying = hands together UNDER his cheek
  const sr: P2 = [214, 522], sl: P2 = [386, 522];
  const knees = { R: A([196, 640], [238, 742], "rest", 0.5), L: A([404, 640], [362, 742], "rest", -0.5) };
  const stretch = { R: A([140, 450], [168, 350], "fist", 0.1), L: A([460, 450], [432, 350], "fist", -0.1) };
  // (QA fix B13) lying: the hands tucked under the quilt along his body (no skin blob under the cheek reading as an upright neck)
  const pillow = { R: A([300, 600], [360, 690], "rest", 0.4), L: A([420, 600], [400, 700], "rest", -0.3) };
  const yk = sm01(s.yawn * 1.25) * (1 - k), pk = sm01((k - 0.55) / 0.45);
  const R = mixArm(mixArm(knees.R, stretch.R, yk), pillow.R, pk), L = mixArm(mixArm(knees.L, stretch.L, yk), pillow.L, pk);
  nArm(p, sl, L.el, wristOf(L), L.hand, true, L.ex, true);
  if (pk < 0.5) nArm(p, sr, R.el, wristOf(R), R.hand, false, R.ex, true);
  // the DUVET pulled up over him (snug): a patchwork quilt with a turned-down white sheet edge
  if (s.duvet > 0.01) {
    const top = lerp(990, 540, s.duvet);
    const q: P2[] = [[70, top + 18], ...thru([70, top + 18], [300, top - 14], [560, top + 18], 14).slice(1), [560, 1000], [70, 1000]];
    p.poly(q, "#f2d07a", 5);
    p.clip(q, () => {
      const cols = ["#f2d07a", "#8ab8e8", "#f29ab0", "#9ad8a8"];
      for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) p.poly(rrect(40 + i * 90, top - 20 + j * 90, 40 + i * 90 + 88, top - 20 + j * 90 + 88, 4), cols[(i + j) % 4], 0);
      for (let i = 0; i < 7; i++) p.stroke([[40 + i * 90, top - 30], [40 + i * 90, 1000]], 3, rgba("#7a5a6a", 0.4));
      for (let j = 0; j < 7; j++) p.stroke([[40, top - 20 + j * 90], [600, top - 20 + j * 90]], 3, rgba("#7a5a6a", 0.4));
      p.poly([[40, top - 40], ...thru([40, top + 10], [300, top - 22], [580, top + 10], 14), [580, top + 34], ...thru([580, top + 34], [300, top + 2], [40, top + 34], 14).slice(1)], "#fbf8f2", 4);
    });
    p.poly(q, null, 5);
  }
  // the lying QUILT MOUND (shots 4-6; drawing x = world vertical: x small = UP): a soft patchwork quilt over his body from the shoulder
  // down, its top edge following his side (shoulder, the hip's rise, the knees) and rising + falling a touch with his breath
  if ((s.mound ?? 0) > 0.01) alpha(p, s.mound ?? 0, () => {
    const br = 6 * (s.chest ?? 0), top: P2[] = [];
    for (let i = 0; i <= 24; i++) { const y = 520 + (i / 24) * 520, u = (y - 520) / 520; top.push([176 - br * Math.sin(Math.PI * Math.min(1, u * 2.2)) + 34 * u * u - 18 * Math.sin(u * Math.PI * 1.6) - 16 * Math.exp(-(((y - 740) / 70) ** 2)), y]); }
    const q: P2[] = [[640, 520], ...thru([640, 520], [420, 486], [top[0][0], 520], 12).slice(1), ...top, [640, 1040]];
    p.poly(q, "#f2d07a", 5);
    p.clip(q, () => {
      const cols = ["#f2d07a", "#8ab8e8", "#f29ab0", "#9ad8a8"];
      for (let i = 0; i < 6; i++) for (let j = 0; j < 7; j++) p.poly(rrect(120 + i * 90, 500 + j * 90, 120 + i * 90 + 88, 500 + j * 90 + 88, 4), cols[(i + j) % 4], 0);
      for (let i = 0; i < 7; i++) p.stroke([[120 + i * 90, 480], [120 + i * 90, 1060]], 3, rgba("#7a5a6a", 0.4));
      for (let j = 0; j < 7; j++) p.stroke([[100, 500 + j * 90], [660, 500 + j * 90]], 3, rgba("#7a5a6a", 0.4));
      // the turned-down sheet edge at his shoulder
      p.poly([...thru([660, 500], [420, 470], [150, 512], 12), ...thru([150, 560], [420, 520], [660, 552], 12)], "#fbf8f2", 4);
      glow(p, 200, 760, 160, "#ffffff", 0.14);
    });
    p.poly(q, null, 5);
  });
  // (under the lying quilt both arms stay tucked under it: no elbow poking up through the quilt's edge)
  if (pk >= 0.5 && (s.mound ?? 0) < 0.5) nArm(p, sr, R.el, wristOf(R), R.hand, false, R.ex, true);
  p.ol = olS;
};

// ======================================================================================================================
// THE PEAK: THE PUFFED-CHEEK BLOWER (head-local at NB_HEAD; the card zooms it): cheeks HUGELY puffed like balloons, eyes BULGING, brows
// shot up, a red flush; then the lips purse + push to screen-right and BLOW (the parade pours out of BLOW_LIPS: fx). Frame-pair
// alternations only (the quake, the sweat).
// ======================================================================================================================
export type BlowS = { light: number; ph: number; puff: number; blow: number; bulge: number; sweat: number };
/** the pursed lips' centre (head-local units) at blow 0..1: the parade's origin (centred under the nose, between the two cheeks) */
export const blowLips = (blow: number): P2 => [0, 0.58 * B_A - 0.02 * B_A * sm01(blow)];
/** the two puffed cheek balloons (head-local): centre x (+-), centre y, radius at puff pf */
const cheekOf = (pf: number) => ({ cx: 0.7 * B_A, cy: 0.4 * B_A, r: 0.55 * B_A * (0.6 + 0.4 * pf) });
const area2 = (q: P2[]) => { let s = 0; for (let i = 0; i < q.length; i++) { const u = q[i], v = q[(i + 1) % q.length]; s += u[0] * v[1] - v[0] * u[1]; } return s; };
export const nbBlow = (p: Pen, s: BlowS) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, skin = SKIN_B, lt = s.light, g = p.g, pf = cl01(s.puff), ph = s.ph;
  local(p, NB_HEAD[0], NB_HEAD[1], 0, () => {
    for (const sd of [-1, 1]) local(p, sd * 0.04 * a * pf, -0.06 * a * pf, 0, () => ear(p, sd, a, skin));
    // ONE inked silhouette = the UNTOUCHED head blob UNION two round, symmetric balloon cheeks (no warp of the head outline): the union
    // is stroked double-width first, then filled with ONE skin gradient, so only the outer half of the ink shows (no seams inside)
    const hp = blobPts(0, 0, headBlob(23, a, 0)), C = cheekOf(pf);
    const cheeks = [-1, 1].map((sd) => ellPts(sd * C.cx, C.cy, C.r, C.r * 0.94, 48));
    const sgn = Math.sign(area2(hp));
    const parts = [hp, ...cheeks.map((q) => (Math.sign(area2(q)) === sgn ? q : [...q].reverse()))];
    const union = () => { g.beginPath(); for (const q of parts) { q.forEach(([x0, y0], i) => { const [x, y] = p.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); } };
    union(); g.lineJoin = "round"; g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
    const [gx, gy] = p.P(Math.cos(lt) * 0.4 * a, Math.sin(lt) * 0.4 * a), [ox] = p.P(0, 0), [rx] = p.P(a, 0), R = Math.abs(rx - ox);
    const gr = g.createRadialGradient(gx, gy, 0, gx, gy, 1.5 * R);
    gr.addColorStop(0, skin); gr.addColorStop(0.8, skin); gr.addColorStop(1, mul(skin, SH_SKIN));
    union(); g.fillStyle = gr; g.fill();
    g.save(); union(); g.clip();
    for (const sd of [-1, 1]) {
      glow(p, sd * C.cx, C.cy + 0.04 * a, C.r * 0.75, "#ff6a7a", 0.3 + 0.2 * pf);
      // the balloon SHEEN on each cheek (upper-outer) + tiny stretch ticks on the outer rim
      p.ell(sd * (C.cx + 0.2 * C.r), C.cy - 0.48 * C.r, 0.36 * C.r, 0.2 * C.r, rgba(WHITE, 0.55), 0, 0, 360, sd * 0.5);
    }
    g.restore();
    for (const sd of [-1, 1]) {
      // the crease where each balloon meets the face (inner-upper edge) + stretch ticks on the outer rim
      const c0 = sd > 0 ? 196 : -16, c1 = sd > 0 ? 246 : -66;
      p.arc(sd * C.cx, C.cy, C.r * 0.97, C.r * 0.91, c0, c1, 4.5, rgba(INK, 0.75));
      for (let i = 0; i < 3; i++) { const an = (sd > 0 ? 0 : Math.PI) + sd * (-0.25 + 0.25 * i); p.stroke([[sd * C.cx + Math.cos(an) * C.r * 0.8, C.cy + Math.sin(an) * C.r * 0.8], [sd * C.cx + Math.cos(an) * C.r * 0.9, C.cy + Math.sin(an) * C.r * 0.9]], 3.4, rgba(INK, 0.45 * pf)); }
    }
    // BULGING eyes (pin pupils, staring at us), red veins; the brows SHOT UP
    const ex = 0.38 * a, ey = -0.3 * a, bu = cl01(s.bulge);
    for (const sd of [-1, 1]) {
      const scl: [number, number] = [(27 + 7 * bu) + (ph ? 1.5 : 0), (30 + 8 * bu) + (ph ? 1.5 : 0)];
      drawEyeFace(g, sd * ex, ey, 10, { look: [0.04 * sd, -0.04], sclera: scl, skin, ink: 4.8, pupil: 0.3, shine: true });
      for (let i = 0; i < 2; i++) { const an = (sd < 0 ? 2.7 : 0.3) + (i ? 0.5 : -0.4); p.stroke(thru([sd * ex + Math.cos(an) * 30, ey + Math.sin(an) * 32], [sd * ex + Math.cos(an + 0.12) * 22, ey + Math.sin(an + 0.12) * 24], [sd * ex + Math.cos(an) * 17, ey + Math.sin(an) * 19], 5), 2.2, rgba("#e8303a", 0.6)); }
      tapered(p, [sd * 0.16 * a, ey - 48 - 6 * bu], [sd * 0.62 * a, ey - 64 - 8 * bu + (ph ? -2 : 0)], 13, 8, INK);
    }
    // the nose (a little red ball)
    p.ell(0.02 * a, 0.14 * a, 0.16 * a, 0.13 * a, NOSE_R, 4.5); p.ell(-0.04 * a, 0.09 * a, 0.05 * a, 0.03 * a, rgba(WHITE, 0.85), 0);
    // the LIPS (centred between the cheeks): squeezed into a tight little pucker while puffed, then pursed into a round "O", BLOWING
    const L = blowLips(s.blow), bk = sm01(s.blow);
    local(p, L[0], L[1], 0, () => {
      if (bk < 0.5) {
        p.ell(0, 0, 0.1 * a, 0.07 * a, "#ff8a96", 4.5);
        p.stroke(thru([-0.06 * a, 0], [0, 0.012 * a], [0.06 * a, 0], 5), 3.5, MOUTH_C);
        for (const sd of [-1, 1]) p.stroke([[sd * 0.12 * a, -0.04 * a], [sd * 0.16 * a, -0.01 * a]], 3, rgba(INK, 0.6));
      } else {
        const r = 0.12 * a * (ph ? 1.04 : 1);
        p.ell(0, 0, r * 1.2, r * 1.12, "#ff7a8a", 5);
        p.ell(0, 0.01 * a, r * 0.6, r * 0.56, "#3a0a16", 3.5);
        p.ell(-0.035 * a, -0.05 * a, r * 0.34, r * 0.14, rgba(WHITE, 0.7), 0, 0, 360, -0.3);
        for (const sd of [-1, 1]) p.stroke([[sd * r * 1.45, -0.2 * r], [sd * r * 1.72, -0.3 * r]], 3, rgba(INK, 0.5));
      }
    });
    bedHair(p, a, lt, ph);
    // sweat beads on the temples (two drawings, frame pairs)
    local(p, 0.86 * a, -0.62 * a + (s.sweat ? 4 : 0), 0.4, () => { p.poly([[0, -15], [8, 1], [9, 7], [0, 13], [-9, 7], [-8, 1]], "#bfe8ff", 3.5); p.ell(-3, 4, 2.5, 4, rgba(WHITE, 0.85), 0); });
    // ONE BIG sweat drop on his screen-left temple (two drawings: it slides a touch on frame pairs) + flick lines
    local(p, -0.9 * a, -0.5 * a + (s.sweat ? 7 : 0), -0.25, () => {
      p.poly([[0, -30], [15, 2], [17, 13], [0, 25], [-17, 13], [-15, 2]], "#bfe8ff", 4.5); p.ell(-5, 8, 4.5, 7.5, rgba(WHITE, 0.9), 0);
      for (const k of [0, 1]) p.stroke([[-24 - 6 * k, -12 + 14 * k], [-34 - 6 * k, -18 + 14 * k]], 3.4, rgba(INK, 0.6));
    });
  });
  p.ol = olS;
};
