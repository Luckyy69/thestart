// OWNER: cast. BEAN for "Invisible Nose" (the channel's BEAN from cast_bean.ts: bean head, messy brown hair, red nose, the
// striped tee, joggers, the green headset round his neck; shot 6 in soft blue PYJAMAS with little moons + bed hair):
//   nBody   the body card: legs (walk = 4 drawings on frame pairs), torso (tee / pyjamas), headset, the arms NOT marked front.
//   nFront  the FRONT card (in front of the head card): the arms that cross the face / point at the lens + what they hold
//           (the foreshortened "YOU" point, the toothbrush in his mouth, the double cheek SLAP, the meme's bomb-hands).
//   nHead   the head card: ears, head, BEAN's EYES (fx_port drawEyeFace: hazel irises, lids; the screen-right iris centre is
//           EXACTLY the portal face EYEP_L / EYEPM_L and its radius EYEP_D / 2 near the portals: cast.ts self-checks), brows,
//           the red nose, mouths (meh / smirk / pucker whistle / toothbrush + foam / squint / slap squish / goofy), bed hair,
//           the BONK squash + the bump.
//   nMeme   THE PEAK head: BEAN CROSS-EYED (irises jammed in + down, whites showing) staring at his own GIANT glossy NOSE
//           (a separate layer that swells +15 % on "unsee"), horrified: brows pinched up, gloom lines, a tiny trembling "o",
//           sweat drops. Two drawings jitter on frame pairs (memeAt.buzz).
// Arms are POSES (elbow + grip point + hand) blended continuously (mixPose): no pose snaps.
// Bean units: soles y 975, centre x 300, 1 unit = SU * BEAN_SC m; head centre UP_HEAD.
import { Pen, INK, blobPts, headBlob, thickAngle, mul, mix } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, HandK, zig, cl01, lerp, limb, tapered, drawHand, HAND_WRIST, puffPts } from "./cast_kit";
import { SKIN_B, B_A, UP_HEAD, leg, sneaker, torso, headset, hairCap, ear, JOG, JOG_DK, TEE, STRIPE, HAIR } from "./cast_bean";
import { drawEyeFace } from "./fx_port";

export const N_HEAD: P2 = UP_HEAD;
/** BEAN's eyes in head-local units: centres (+-EYE_X, EYE_Y), the sclera radii; the iris radius is in the state */
export const EYE_X = 0.37 * B_A, EYE_Y = -0.05 * B_A, SCLERA: [number, number] = [24, 27];
export const IRIS_N = 12.5;
const NOSE_R = "#ff5a4a";
const PJ = "#86a8e6", PJ_DK = "#5a7ac4", PJ_PIPE = "#f4f0ff", MOON = "#ffe27a";
const SR: P2 = [214, 462], SL: P2 = [386, 462];

// ---------------- poses ----------------
export type ArmP = { el: P2; gp: P2; hand: HandK; ex: number };
export type Pose = { R: ArmP; L: ArmP; sh: number };
const A = (el: P2, gp: P2, hand: HandK = "rest", ex = 0): ArmP => ({ el, gp, hand, ex });
export const POSES = {
  stand: { R: A([194, 566], [206, 668], "rest", 0.25), L: A([406, 566], [394, 668], "rest", -0.25), sh: 0 },
  point: { R: A([236, 548], [214, 512], "fist", 0), L: A([406, 566], [394, 668], "rest", -0.25), sh: -6 },
  pockets: { R: A([190, 560], [232, 640], "rest", 0.3), L: A([410, 560], [368, 640], "rest", -0.3), sh: -4 },
  walkA: { R: A([210, 566], [250, 660], "rest", 0.1), L: A([398, 562], [372, 656], "rest", -0.4), sh: 0 },
  walkB: { R: A([192, 562], [228, 656], "rest", 0.4), L: A([392, 566], [352, 660], "rest", -0.1), sh: 0 },
  brush: { R: A([170, 520], [212, 414], "fist", 0.1), L: A([406, 566], [394, 668], "rest", -0.25), sh: -2 },
  brushDown: { R: A([196, 592], [228, 694], "fist", 0.2),   // (QA2 B#6) the hand + brush go down BEHIND the sink rim (nothing floats)
  L: A([406, 566], [394, 668], "rest", -0.25), sh: 0 },
  okay: { R: A([196, 570], [212, 664], "rest", 0.2), L: A([404, 570], [388, 664], "rest", -0.2), sh: -2 },
  slap: { R: A([140, 520], [196, 404], "open", 0.3), L: A([460, 520], [404, 404], "open", -0.3), sh: -14 },
  meme: { R: A([180, 540], [210, 438], "splay", -0.3), L: A([420, 540], [390, 438], "splay", 0.3), sh: -20 },   // (QA B#14) hands ~10 % in
  limp: { R: A([198, 580], [214, 684], "rest", 0.1), L: A([402, 580], [386, 684], "rest", -0.1), sh: 6 },
  ow: { R: A([160, 470], [226, 300], "open", 0.4), L: A([404, 574], [390, 676], "rest", -0.2), sh: -8 },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;
const mixArm = (a: ArmP, b: ArmP, u: number): ArmP => ({ el: mixP(a.el, b.el, u), gp: mixP(a.gp, b.gp, u), hand: u < 0.5 ? a.hand : b.hand, ex: lerp(a.ex, b.ex, u) });
export const mixPose = (a: Pose, b: Pose, u: number): Pose => (u <= 0 ? a : u >= 1 ? b : { R: mixArm(a.R, b.R, u), L: mixArm(a.L, b.L, u), sh: lerp(a.sh, b.sh, u) });
export const jitter = (P: Pose, ph: number, amt: number): Pose => {
  const j = (ph ? 1 : -1) * amt, J = (q: P2, s: number): P2 => [q[0] + j * s, q[1] - j * 0.6];
  return { ...P, R: { ...P.R, el: J(P.R.el, -1), gp: J(P.R.gp, 1) }, L: { ...P.L, el: J(P.L.el, 1), gp: J(P.L.gp, 1) } };
};

// ---------------- states ----------------
export type NBodyS = {
  pose: Pose; light: number; ph: number; pj: boolean;
  /** which arms go on the FRONT card */ frontR: boolean; frontL: boolean;
  /** 0..1 walk cycle on + its 4-step phase */ walk: number; step: number;
  /** body lean (radians, + = toward screen right) */ lean: number;
  /** the R arm is the foreshortened POINT arm (a fist; point 0..1 = how far it comes at the lens) */ pointArm: boolean; point: number;
  /** the toothbrush in the R hand (0 = none): its angle (radians) + foam on its head */ brush: number; brushAng: number; brushFoam: boolean;
  /** hand scale (default 0.42) */ hk?: number;
  /** 0..1 turned 3/4 toward screen-right (the BONK walk): the body narrows + leans into the turn */ turn?: number;
};
export type Mouth = "meh" | "smirk" | "pucker" | "flat" | "goofy" | "ooh" | "brush" | "squish" | "wobble" | "tight" | "smile";
export type NHeadS = {
  light: number; ph: number;
  /** iris radius (units), the shared look (x +1 = screen right), cross-eyes 0..1(+) */ R: number; look: P2; cross: number;
  /** lids 0..1 */ top: number; bot: number;
  /** brows: inner + outer dy (units, - = up) */ brow: [number, number];
  mouth: Mouth; /** cross-fade to mouthB by mouthK (0..1): no mouth ever snaps */ mouthB?: Mouth; mouthK?: number;
  /** the screen-left brow up by this (units), the screen-right one down by half (a knowing look) */ browAsym?: number;
  tilt: number; shift: number; hair: "cap" | "bed";
  /** the BONK: 0..1 squash against his screen-right side; the bump rising on his forehead */ squash: number; bump: number;
  /** toothpaste foam 0..1; cheek slap (squish) 0..1; red hand-marks 0..1; sweat 0..1 */ foam: number; slap: number; marks: number; sweat: number;
  /** a faint happy blush (whistling) */ blush: number;
};

const smooth01 = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
// ---------------- arms ----------------
const nArm = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra: number, pj: boolean, hk = 0.42) => {
  limb(p, [sh, el, wr], SKIN_B, 38, 5);
  if (pj) { // long pyjama sleeves to the wrist (a white cuff piping)
    const c = mixP(el, wr, 0.82);
    limb(p, [sh, el, c], PJ, 50, 5);
    const d: P2 = [wr[0] - el[0], wr[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / l, d[0] / l];
    p.stroke([[c[0] + n[0] * 24, c[1] + n[1] * 24], [c[0] - n[0] * 24, c[1] - n[1] * 24]], 6, PJ_PIPE);
  } else {
    const e = mixP(sh, el, 0.42);
    limb(p, [sh, e], TEE, 58, 5);
    // (QA2 B#16) the sleeve stripe is a BAND across the sleeve (a short fat round stroke read as a pale hole at the shoulder)
    const m = mixP(sh, e, 0.55), dd: P2 = [e[0] - sh[0], e[1] - sh[1]], dl = Math.hypot(dd[0], dd[1]) || 1, nn: P2 = [-dd[1] / dl, dd[0] / dl];
    p.stroke([[m[0] + nn[0] * 24, m[1] + nn[1] * 24], [m[0] - nn[0] * 24, m[1] - nn[1] * 24]], 11, rgba(STRIPE, 0.9));
  }
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN_B, mirror)), hk);
};
const wristOf = (A0: ArmP): P2 => {
  const d: P2 = [A0.gp[0] - A0.el[0], A0.gp[1] - A0.el[1]], l = Math.hypot(d[0], d[1]) || 1, back = A0.hand === "open" || A0.hand === "splay" || A0.hand === "rest" ? 40 : 52;
  return [A0.gp[0] - (d[0] / l) * back, A0.gp[1] - (d[1] / l) * back];
};
/** the toothbrush: grip at (0,0), handle along +x toward the head end (bristles + foam at the far end) */
const toothbrush = (p: Pen, foam: boolean) => {
  p.poly([[-26, -7], [64, -6], [70, -4], [70, 4], [64, 6], [-26, 7], [-32, 0]], "#46b4ff", 3.5);
  p.stroke([[-22, -3], [58, -3]], 2.5, rgba(WHITE, 0.6));
  p.poly(rrect(64, -16, 92, -4, 3), "#f4faff", 3);
  for (let i = 0; i < 5; i++) p.stroke([[68 + i * 5, -16], [68 + i * 5, -7]], 1.5, "#7ad0ff");
  if (foam) for (const [x, y, r] of [[78, -20, 9], [90, -16, 7], [70, -24, 6]] as const) p.ell(x, y, r, r * 0.9, "#fbfdff", 2.5);
};
/** the foreshortened pointing hand aimed AT the lens: knuckles + the index fingertip (nail + pad) coming at us */
const pointAtYou = (p: Pen, c: P2, k: number, ph: number, pt: number) => local(p, c[0], c[1], -0.12 * pt, () => {
  p.poly(rrect(-64, -34, 60, 58, 30), SKIN_B, 5);
  for (let i = 0; i < 3; i++) p.arc(-32 + i * 30, 36, 15, 10, 200, 340, 3.5, rgba(INK, 0.6));
  p.poly(rrect(-84, -4, -50, 44, 14), SKIN_B, 4.5); // the thumb tucked
  const fk = smooth01((pt - 0.22) / 0.3);   // the finger only once the point is well under way (no stub on the way in/out)
  // (QA B#17) a plain INDEX FINGER aimed at the lens: a short foreshortened shaft with knuckle creases out of the fist, the big
  // fingertip (nearest the lens) with its NAIL on top, a speed ring round it: it reads as "YOU", not a fist with a white dot
  if (fk > 0.02) local(p, 8, -10, 0, () => {
    p.poly(rrect(-25, -66, 25, 0, 22), SKIN_B, 5);
    p.stroke([[-15, -30], [15, -30]], 3.5, rgba(INK, 0.55)); p.stroke([[-13, -40], [13, -40]], 3, rgba(INK, 0.4));
    p.ell(0, -74, 36, 32, SKIN_B, 5);
    p.arc(0, -60, 22, 9, 25, 155, 3, rgba(INK, 0.4)); // the pad crease
    p.ell(0, -88, 20, 13, "#ffe4dc", 3.5); p.ell(-6, -91, 7, 4, "rgba(255,255,255,0.9)", 0); // the nail + its shine
  }, fk);
  // "YOU" speed ring + motion ticks round the fingertip (two drawings)
  if (pt > 0.6) {
    const tx = 8, ty = -84, r0 = 64 + (ph ? 4 : 0);
    p.arc(tx, ty, r0, r0, 185, 255, 9, INK); p.arc(tx, ty, r0, r0, 185, 255, 4.5, "#fff8e6");   // screen-left only: off his face
    for (let i = 0; i < 3; i++) { const an = -2.95 + i * 0.5 + (ph ? 0.06 : -0.06), r1 = r0 + 14; p.stroke([[tx + Math.cos(an) * r1, ty + Math.sin(an) * r1], [tx + Math.cos(an) * (r1 + 22), ty + Math.sin(an) * (r1 + 22)]], 5.5, INK); }
  }
}, k);

const pjTorso = (p: Pen, c: P2, RX: number, RY: number, light: number) => {
  const pts = blobPts(c[0], c[1], { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.012, seed: 33 }, 60);
  p.shadedFill(pts, PJ, PJ_DK, light, RX, 0.4);
  p.clip(pts, () => {
    // little moons + stars print, the button placket with piping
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
  // a soft collar with piping
  for (const sd of [-1, 1]) p.poly([[c[0] + sd * 6, c[1] - RY * 0.98], [c[0] + sd * 52, c[1] - RY * 1.04], [c[0] + sd * 40, c[1] - RY * 0.72]], PJ, 4);
  for (const sd of [-1, 1]) p.stroke([[c[0] + sd * 52, c[1] - RY * 1.04], [c[0] + sd * 40, c[1] - RY * 0.72]], 3, PJ_PIPE);
};

// ---------------- the BODY card ----------------
export const nBody = (p: Pen, s: NBodyS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, lt = s.light, g = p.g, w = s.walk, st = s.step, pj = s.pj;
  const tn = s.turn ?? 0;
  g.save(); if (tn > 0.001) { g.translate(300, 0); g.scale(1 - 0.16 * tn, 1); g.translate(-300, 0); }
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, 662];
    const fw = w * (st === 0 ? sd : st === 2 ? -sd : 0), up = w * ((st === 1 && sd > 0) || (st === 3 && sd < 0) ? 1 : 0);
    const knee: P2 = [300 + sd * 46 + fw * 10, 806 - 46 * up], foot: P2 = [300 + sd * 44 + fw * 24, 950 - 62 * up - 6 * Math.abs(fw)];
    if (pj) { limb(p, [hip, knee, foot], PJ, 66, 5); p.ell(foot[0] - sd * 4, foot[1] + 18, 46, 20, "#f4c8dc", 5); p.ell(foot[0] - sd * 4, foot[1] + 12, 30, 10, rgba(WHITE, 0.6), 0); }
    else { leg(p, [hip, knee, foot], 64); if (up > 0.1) p.ell(knee[0], knee[1], 34, 30, JOG, 0); /* (QA2 C#23) the raised knee: no ink ring */ sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, fw * 0.12 - up * sd * 0.15); }
  }
  g.save();
  g.translate(300, 662); g.rotate(s.lean); g.translate(-300, -662);
  p.ell(300, 650, 98, 46, pj ? PJ : JOG, 5);
  if (!pj) { p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4); p.stroke([[300, 640], [300, 660]], 3, rgba(JOG_DK, 0.5)); }
  p.poly(rrect(N_HEAD[0] - 0.24 * B_A, N_HEAD[1] + 0.5 * B_A, N_HEAD[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  if (pj) pjTorso(p, [300, 540 + P.sh * 0.3], 100, 112, lt); else torso(p, [300, 540 + P.sh * 0.3], 100, 112, lt, 0);
  if (!pj) headset(p, [N_HEAD[0], N_HEAD[1] + P.sh * 0.2], B_A);
  drawArms(p, s, "body");
  g.restore();
  g.restore();
  p.ol = olS;
};
const drawArms = (p: Pen, s: NBodyS, layer: "body" | "front") => {
  const P = s.pose, sr: P2 = [SR[0], SR[1] + P.sh], sl: P2 = [SL[0], SL[1] + P.sh];
  const one = (S0: P2, A0: ArmP, mirror: boolean, isR: boolean) => {
    if ((isR ? s.frontR : s.frontL) !== (layer === "front")) return;
    if (isR && s.pointArm) {
      // the point: the arm comes FORWARD (foreshortened: a short fat forearm), the big fist + fingertip at the lens
      const c = A0.gp;
      limb(p, [S0, mixP(S0, c, 0.5), c], SKIN_B, 46, 5);
      const e = mixP(S0, c, 0.4); limb(p, [S0, e], TEE, 60, 5); p.stroke([mixP(S0, e, 0.4), mixP(S0, e, 0.6)], 58, rgba(STRIPE, 0.9));
      pointAtYou(p, c, 0.42 + 0.53 * s.point, s.ph, s.point);
      return;
    }
    const wr = wristOf(A0);
    if (isR && s.brush > 0) local(p, A0.gp[0], A0.gp[1] - 4, s.brushAng, () => toothbrush(p, s.brushFoam));
    nArm(p, S0, A0.el, wr, A0.hand, mirror, A0.ex, s.pj, s.hk ?? 0.42);
  };
  one(sr, P.R, false, true);
  one(sl, P.L, true, false);
};
/** the FRONT card: just the front arms (same bean units as the body) */
export const nFront = (p: Pen, s: NBodyS) => {
  const olS = p.ol; p.ol = 5; const g = p.g;
  const tn = s.turn ?? 0;
  g.save(); if (tn > 0.001) { g.translate(300, 0); g.scale(1 - 0.16 * tn, 1); g.translate(-300, 0); }
  g.translate(300, 662); g.rotate(s.lean); g.translate(-300, -662);
  drawArms(p, s, "front");
  g.restore();
  p.ol = olS;
};

// ---------------- the HEAD card ----------------
const browPair = (p: Pen, sx: number, ex: number, ey: number, b: [number, number], ph: number, wob = 0, asym = 0) => {
  for (const s of [-1, 1]) {
    const x = sx + s * ex, by = ey - SCLERA[1] - 11 + (s < 0 ? -asym : 0.5 * asym);
    const b0: P2 = [x - s * 15, by + b[0]], b1: P2 = [x + s * 17, by + b[1] + (s < 0 ? -0.4 * asym : 0)];
    if (wob > 0.01) p.stroke(zig(b0, b1, 4, 3 * wob, s + 5 + ph), 9);
    else tapered(p, b0, b1, 12, 7, INK);
  }
};
const mouthN = (p: Pen, kind: NHeadS["mouth"], mx: number, my: number, ph: number, s: NHeadS) => {
  const sh = ph ? 1 : -1;
  switch (kind) {
    case "meh": p.stroke(thru([mx - 20, my + 6], [mx, my + 2], [mx + 20, my + 6], 8), 7); break;
    case "flat": p.stroke([[mx - 18, my + 3], [mx + 18, my + 3]], 7); break;
    case "smirk": p.stroke(thru([mx - 22, my + 6], [mx + 2, my + 8], [mx + 24, my - 6], 8), 7); p.arc(mx + 27, my - 3, 5, 6, 270, 450, 3.5); break;
    case "smile": p.stroke(thru([mx - 24, my - 2], [mx, my + 12], [mx + 24, my - 2], 10), 7); break;
    case "pucker": { // whistling: pushed-out round lips, off to one side
      p.ell(mx + 8, my + 4, 11, 10, "#ff8a96", 5); p.dot(mx + 8, my + 4, 4, "#5a1424");
      break;
    }
    case "ooh": p.ell(mx, my + 4, 9, 11, "#5a1424", 5); break;
    case "tight": p.stroke(thru([mx - 14, my + 4], [mx, my + 1], [mx + 14, my + 5], 8), 7); p.stroke([[mx + 14, my + 5], [mx + 19, my + 1]], 4); break;
    case "wobble": { const q: P2[] = []; for (let i = 0; i <= 12; i++) q.push([mx - 22 + i * 3.7, my + 4 + 3.6 * Math.sin(i * 1.6 + (ph ? 0.9 : 0)) - 5 * Math.sin((i / 12) * Math.PI)]); p.stroke(q, 7); break; }
    case "goofy": { // a wonky, loose, happy grin + the tongue tip
      const m: P2[] = [...thru([mx - 30, my - 4], [mx - 2, my + 20], [mx + 28, my], 10), ...thru([mx + 28, my], [mx, my + 6], [mx - 30, my - 4], 8).slice(1)];
      p.poly(m, "#5a1424", 5); p.clip(m, () => p.ell(mx + 6, my + 18, 13, 9, "#ff6f86", 0)); break;
    }
    case "squish": { // the slap: cheeks pushed in, fish lips
      p.ell(mx, my + 6, 10, 13, "#ff7a8a", 5); p.ell(mx, my + 6, 4, 7, "#5a1424", 0);
      break;
    }
    case "brush": { // the toothbrush in the corner of his mouth, lips round it, foam
      p.ell(mx - 10, my + 4, 20, 10, "#5a1424", 5);
      p.ell(mx - 18, my + 3, 9, 6, "#f4faff", 0);
      break;
    }
  }
  void s; void sh;
};
const foamOn = (p: Pen, mx: number, my: number, k: number, ph: number) => {
  // toothpaste foam round the mouth corners (+ a drip)
  for (const [x, y, r] of [[-26, 2, 8], [-30, 12, 6], [24, 6, 7], [-12, 16, 6], [6, 18, 5], [-36, 4, 5]] as const) p.ell(mx + x, my + y + (ph && r > 6 ? 1 : 0), r * k, r * k * 0.85, "#fbfdff", 2.5);
  if (k > 0.5) p.ell(mx - 30, my + 26 + (ph ? 3 : -3), 4, 6, "#fbfdff", 2);
};
export const nHead = (p: Pen, s: NHeadS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, H = N_HEAD, sq = s.squash;
  local(p, H[0], H[1], s.tilt, () => local(p, a, 0, 0, () => local(p, -a, 0, 0, () => {
    // (QA2 A#5) turned 3/4 screen-right: the far (screen-right) ear tucks behind the head, the near one slides in
    for (const sd of [-1, 1]) { if (sd > 0 && s.shift > 0.45) continue; local(p, sd < 0 ? 0.3 * s.shift * a : -0.3 * s.shift * a, 0, 0, () => ear(p, sd, a, skin)); }
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    const sx = s.shift * a * 0.42;
    p.clip(hp, () => {
      if (s.blush > 0.01) for (const sd of [-1, 1]) glow(p, sx + sd * 0.6 * a, 0.3 * a, 0.28 * a, "#ff5a7a", 0.45 * s.blush);
      if (s.marks > 0.01) for (const sd of [-1, 1]) { glow(p, sd * 0.68 * a, 0.28 * a, 0.36 * a, "#ff2a3a", 0.5 * s.marks); for (let i = 0; i < 4; i++) p.stroke([[sd * (0.5 + 0.09 * i) * a, 0.08 * a], [sd * (0.56 + 0.09 * i) * a, 0.48 * a]], 7, rgba("#e8202e", 0.5 * s.marks)); }
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // the eyes (squeezed in by the slap)
    const ex = EYE_X * (1 - 0.2 * Math.abs(s.shift)) * (1 - 0.1 * s.slap), ey = EYE_Y;
    for (const sd of [-1, 1]) {
      const c = s.cross, lx = lerp(s.look[0], -sd * 1.0, cl01(c)) - (c > 1 ? sd * 0.18 * (c - 1) : 0), ly = lerp(s.look[1], 0.5, cl01(c));
      drawEyeFace(p.g, sx + sd * ex, ey, s.R, { look: [lx, ly], sclera: SCLERA, top: s.top, bot: s.bot, skin, ink: 4.2 });
    }
    browPair(p, sx, ex, ey, s.brow, s.ph, 0, s.browAsym ?? 0);
    // the red nose (a glossy ball)
    p.ell(sx * 1.05, 0.17 * a, 15.5, 12.5, NOSE_R, 4.5);
    p.ell(sx * 1.05 - 4.5, 0.17 * a - 4.5, 4.8, 3.2, rgba(WHITE, 0.85), 0);
    const mk = s.mouthB ? cl01(s.mouthK ?? 0) : 0, mx = sx * 0.9, my = 0.45 * a;
    if (mk < 0.999) alpha(p, 1 - mk, () => mouthN(p, s.mouth, mx, my, s.ph, s));
    if (mk > 0.001 && s.mouthB) alpha(p, mk, () => mouthN(p, s.mouthB as Mouth, mx, my, s.ph, s));
    if (s.foam > 0.02) foamOn(p, mx, my, s.foam, s.ph);
    if (s.hair === "bed") bedHair(p, a, lt, s.ph); else hairCap(p, a, lt);
    if (s.bump > 0.02) { // the BONK bump rising out of his hair on the forehead (screen-right side: he hit the pole with it)
      const r = 0.22 * a * s.bump;
      local(p, 0.5 * a, -0.62 * a - 0.12 * a * s.bump, 0, () => { p.ell(0, 0, r, r * 0.86, mix(skin, "#ff8a7a", 0.35), 4.5); p.ell(r * 0.2, r * 0.25, r * 0.7, r * 0.5, rgba("#e0706a", 0.35), 0); p.ell(-r * 0.32, -r * 0.3, r * 0.3, r * 0.18, rgba(WHITE, 0.85), 0); });   // (QA2 B#13) skin-pink, not a clown nose
    }
    if (s.sweat > 0.05) local(p, -0.9 * a, -0.45 * a + (s.ph ? 3 : 0), -0.3, () => p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5), 0.6 + 0.5 * s.sweat);
  }), 1 - 0.14 * sq, 1 + 0.05 * sq));
  p.ol = olS;
};
/** bed hair: the cap + tufts sticking up and out every which way */
const bedHair = (p: Pen, a: number, lt: number, ph: number) => {
  const tufts: [number, number, number, number][] = [[-0.62, -0.78, -0.9, 0.5], [-0.3, -0.98, -0.35, 0.62], [0.05, -1.04, 0.15, 0.7], [0.36, -0.96, 0.55, 0.55], [0.7, -0.7, 1.1, 0.42], [-0.9, -0.3, -1.5, 0.38], [0.92, -0.2, 1.6, 0.3]];
  for (const [x, y, an, L] of tufts) local(p, x * a, y * a, an + (ph ? 0.01 : -0.01), () => p.poly([[-0.1 * a, 0.08 * a], [-0.02 * a, -L * a * 0.6], [0.04 * a, -L * a], [0.06 * a, -L * a * 0.5], [0.12 * a, 0.08 * a]], mul(HAIR, [1.1, 1.05, 1]), 4.5));
  hairCap(p, a, lt);
};

// ---------------- THE PEAK: the cross-eyed MEME head + the GIANT nose ----------------
export type MemeS = { light: number; buzz: number; unsee: number; sweat: number };
const GIANT = "#ff6a78", GIANT_DK = "#d83a52", GIANT_HI = "#ffd0d8";
/** the GIANT nose (head-local): a glossy pink bulb over the lower face, bridge rising between the eyes; k = swell */
const giantNose = (p: Pen, a: number, k: number, ph: number) => {
  const g = p.g, cy = 0.34 * a;
  local(p, 0, -0.06 * a, 0, () => local(p, 0, 0.06 * a, 0, () => {
    // the bridge (between the eyes)
    const br: P2[] = [[-0.06 * a, -0.3 * a], [0.06 * a, -0.3 * a], [0.2 * a, cy - 0.2 * a], [-0.2 * a, cy - 0.2 * a]];
    p.poly(br, mix(SKIN_B, GIANT, 0.55), 0);
    // the bulb
    const bulb: P2[] = [];
    for (let i = 0; i < 64; i++) { const t = (i / 64) * Math.PI * 2, wob = 1 + 0.02 * Math.sin(5 * t + ph * 1.3); bulb.push([Math.cos(t) * 0.64 * a * wob, cy + Math.sin(t) * (Math.sin(t) > 0 ? 0.4 : 0.36) * a * wob]); }
    const gr = g.createRadialGradient(-0.2 * a, cy - 0.2 * a, 0.05 * a, 0, cy + 0.05 * a, 0.75 * a);
    gr.addColorStop(0, "#ff9aa6"); gr.addColorStop(0.55, GIANT); gr.addColorStop(1, GIANT_DK);
    p.path(bulb, true); g.fillStyle = gr; g.fill();
    p.clip(bulb, () => {
      // nostril wings + nostrils, a rim shade, the big glossy shine + a sparkle
      for (const sd of [-1, 1]) { p.ell(sd * 0.2 * a, cy + 0.3 * a, 0.09 * a, 0.05 * a, "#7a1a34", 0, 0, 360, sd * 0.3); p.ell(sd * 0.48 * a, cy + 0.12 * a, 0.14 * a, 0.22 * a, rgba(GIANT_DK, 0.35), 0, 0, 360, sd * 0.3); }
      p.ell(0.06 * a, cy + 0.36 * a, 0.6 * a, 0.12 * a, rgba(GIANT_DK, 0.3), 0);
    });
    p.poly(bulb, null, 6);
    p.ell(-0.24 * a, cy - 0.22 * a, 0.2 * a, 0.12 * a, rgba(WHITE, 0.9), 0, 0, 360, -0.45);
    p.ell(-0.24 * a, cy - 0.22 * a, 0.3 * a, 0.2 * a, rgba(GIANT_HI, 0.35), 0, 0, 360, -0.45);
    p.dot(0.2 * a, cy - 0.28 * a, 0.035 * a, rgba(WHITE, 0.9));
    p.dot(0.26 * a, cy + 0.04 * a, 0.02 * a, rgba(WHITE, 0.7));
  }, k));
};
export const nMeme = (p: Pen, s: MemeS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, ph = s.buzz, u = s.unsee, g = p.g;
  const shud = (ph ? 1 : -1) * (1.5 + 3 * u);
  local(p, N_HEAD[0] + shud, N_HEAD[1], (ph ? 0.012 : -0.012) * (1 + u), () => {
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 1.02, y * 1.04] as P2);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      // horror: a cold blue-violet gloom over the brow + GLOOM LINES hanging from the hairline
      const gr = g.createLinearGradient(0, -1.0 * a, 0, -0.1 * a);
      gr.addColorStop(0, rgba("#6a5aff", 0.38)); gr.addColorStop(1, rgba("#6a5aff", 0));   // (QA B#15) less lavender wash
      g.fillStyle = gr; g.fillRect(-1.2 * a, -1.1 * a, 2.4 * a, 1.0 * a);
      for (let i = 0; i < 7; i++) { const x = (-0.66 + i * 0.22) * a, L = (0.2 + 0.12 * ((i * 5) % 3)) * a; p.stroke([[x, -0.78 * a], [x, -0.78 * a + L]], 6, rgba("#3a2a9a", 0.75)); }
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    const ex = 0.42 * a, ey = -0.28 * a, scl: [number, number] = [29 + 2 * u, 27 + 2 * u];
    // the tiny trembling "o" of dread under the giant nose
    const my = 0.86 * a, mr = 8 + 2 * u;
    const mo: P2[] = []; for (let i = 0; i < 24; i++) { const t = (i / 24) * Math.PI * 2; mo.push([Math.cos(t) * mr * (1 + 0.12 * Math.sin(3 * t + ph * 2)), my + Math.sin(t) * mr * 1.25]); }
    p.poly(mo, "#5a1424", 4.5);
    giantNose(p, a, 1 + 0.15 * u, ph);
    // CROSS-EYED (QA A#2): big white eyes drawn OVER the nose's top edge, the irises jammed IN (toward each other) + a little
    // DOWN at the nose, big dark pupils fully inside the whites (harder on "unsee"): the cross reads at phone size
    for (const sd of [-1, 1]) {
      drawEyeFace(g, sd * ex, ey, 14 - 0.5 * u, { look: [-sd * (0.92 + 0.08 * u), 0.42 + 0.1 * u], sclera: scl, skin, ink: 4.6, pupil: 0.56 - 0.04 * u, shine: true });
      // a twitchy under-eye line
      p.stroke(thru([sd * ex - 20, ey + scl[1] + 8], [sd * ex, ey + scl[1] + 12 + (ph ? 2 : 0)], [sd * ex + 20, ey + scl[1] + 8], 6), 3.5, rgba(INK, 0.55));
    }
    // the hair RECOILS (lifted off the brow) with a few strands standing on end
    for (let i = 0; i < 5; i++) { const x = (-0.36 + i * 0.18) * a, L = (0.34 + 0.12 * (i % 2)) * a, j = (ph ? 1 : -1) * (i % 2 ? 4 : -4); p.stroke(zig([x, -0.95 * a], [x + j, -0.95 * a - L], 3, 0.04 * a, i + ph), 9, HAIR); }
    local(p, 0, -1.04 * a, 0, () => local(p, 0, 1.04 * a, 0, () => hairCap(p, a * 1.02, lt)), 1, 0.66);
    // brows over the fringe: pinched UP in the middle (dread), a wobble
    for (const sd of [-1, 1]) {
      const b0: P2 = [sd * 0.14 * a, ey - scl[1] - 24 - 4 * u], b1: P2 = [sd * 0.62 * a, ey - scl[1] - 4];
      p.stroke(zig(b0, b1, 5, 3 + 2 * u, sd + 11 + ph), 11);
    }
    // sweat: a bead running down the temple (the flying drops are fx cards)
    if (s.sweat > 0.02) local(p, 0.8 * a, -0.42 * a + (ph ? 3 : 0) + 10 * s.sweat, 0.15, () => { p.poly([[0, -15], [8, 1], [9, 7], [0, 13], [-9, 7], [-8, 1]], "#bfe8ff", 3.5); p.ell(-3, 4, 2.5, 4, rgba(WHITE, 0.85), 0); }, s.sweat);
  });
  p.ol = olS;
};
void cl01; void puffPts;
