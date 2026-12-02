// OWNER: cast. BEAN for "Fake Fire" (the channel's BEAN: bean head, messy brown hair, red nose, the striped tee, joggers, the
// green headset round his neck), drawn in bean units (soles y 975, centre x 300, 1 unit = SU * BEAN_SC m; head centre C_HEAD):
//   cBody   the BODY card: legs (a 4-drawing back-away walk), torso, headset, the arms NOT marked front + what they hold (the BIG
//           CHILI held up beside his face, the bitten chili at his side, the big glass of MILK).
//   cFront  the FRONT card (in front of the head card + the MOUTHPORT card): the arms that cross the face (the CHOMP: the
//           chili to his mouth; the SIP: the milk glass at his lips).
//   cHead   the head card: ears, head, BEAN's eyes (fx_port drawEyeFace), brows, the red nose (lifted on the AAH, GONE in shot
//           5 (the runaway is its own card: cNose), back with a BAND-AID in the jungle), the mouths, the AAH = THE PORTAL MOUTH
//           (fx_port drawMouthFace centred EXACTLY on story MOUTHP_L, MOUTH_D wide: cast.ts self-checks it), puffed CHOMP
//           cheeks, singed hair + soot (shot 5), a red FLUSH (reading the sign), a milk moustache, the BONK squash + bump.
//   cMeme   THE PEAK head (shot 4, 1.3x, on its own card): BULGING eyes popping forward with pin pupils, a beet-red face, the
//           roaring "O" mouth (the flamethrower's origin: MEME_MOUTH), HAIR standing straight up (singed flame-tips), steam
//           vents in the ears, flying sweat; two drawings jitter on frame pairs (memeAt.buzz).
//   cNose   the RUNAWAY NOSE: the very same red ball (same size at the start), sprouting two tiny legs + arms (legs 0..1), a
//           2-drawing scamper (step) on frame pairs.
// Arms are POSES (elbow + grip point + hand per arm) blended continuously (mixPose): no pose snaps.
import { Pen, INK, blobPts, headBlob, thickAngle, mul, mix } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, HandK, zig, cl01, lerp, limb, tapered, drawHand, HAND_WRIST, rnd, puffPts } from "./cast_kit";
import { SKIN_B, B_A, UP_HEAD, leg, sneaker, torso, headset, hairCap, ear, JOG, TEE, STRIPE, HAIR, staticHair } from "./cast_bean";
import { drawEyeFace, drawMouthFace, drawChili } from "./fx_port";

export const C_HEAD: P2 = UP_HEAD;
/** BEAN's eyes in head-local units (== nose's: EYEP_L): centres (+-EYE_X, EYE_Y), sclera radii, the iris radius */
export const EYE_X = 0.37 * B_A, EYE_Y = -0.05 * B_A, SCLERA: [number, number] = [24, 27];
export const IRIS_N = 12.5;
const NOSE_R = "#ff5a4a", NOSE_Y = 0.17 * B_A;
const SR: P2 = [214, 462], SL: P2 = [386, 462];
const MILK = "#fbfaf4", GLASS = "#dff2ff";
/** the chili's length in bean units (0.34 m: >= 15 % of the frame height in C1hook) */
export const CHILI_L = 168;

// ---------------- poses ----------------
export type ArmP = { el: P2; gp: P2; hand: HandK; ex: number };
export type Pose = { R: ArmP; L: ArmP; sh: number };
const A = (el: P2, gp: P2, hand: HandK = "rest", ex = 0): ArmP => ({ el, gp, hand, ex });
const STAND_R = A([196, 568], [208, 668], "fist", 0.12), STAND_L = A([404, 568], [392, 668], "fist", -0.12);
export const POSES = {
  stand: { R: STAND_R, L: STAND_L, sh: 0 },
  limp: { R: A([198, 580], [214, 684], "fist", 0.1), L: A([402, 580], [386, 684], "fist", -0.1), sh: 6 },
  // shot 1: the chili held UP beside his face (screen-right hand), the other fist on his hip: proud
  hold: { R: A([150, 556], [222, 646], "fist", 0.7), L: A([450, 560], [470, 450], "fist", 0.05), sh: -4 },
  fine: { R: A([168, 572], [124, 528], "open", -0.9), L: A([456, 548], [480, 438], "fist", 0.05), sh: -16 },   // "fine then" shrug
  bite: { R: A([150, 556], [222, 646], "fist", 0.7), L: A([470, 520], [446, 402], "fist", -0.2), sh: -6 },
  drop: { R: A([150, 556], [222, 646], "fist", 0.7), L: A([420, 566], [428, 668], "fist", -0.1), sh: 0 },
  // shot 4: the meme flail (hands out at shoulder height, splayed, clear of the steam vents)
  meme: { R: A([140, 524], [92, 440], "splay", -0.5), L: A([460, 524], [508, 440], "splay", 0.5), sh: -22 },
  // shot 5
  stiff: { R: A([170, 560], [128, 642], "splay", 0.5), L: A([430, 560], [472, 642], "splay", -0.5), sh: -10 },
  bawl: { R: A([196, 570], [214, 668], "fist", 0.1), L: A([404, 570], [386, 668], "fist", -0.1), sh: -14 },
  eek: { R: A([170, 566], [158, 478], "open", -0.2), L: A([430, 566], [442, 478], "open", 0.2), sh: -12 },
  huh: { R: A([170, 584], [128, 548], "open", -1.0), L: A([430, 584], [472, 548], "open", 1.0), sh: -8 },
  // the jungle: the glass of milk in the screen-left hand
  glass: { R: A([192, 568], [226, 628], "grip", 0.35), L: STAND_L, sh: 0 },
  sip: { R: A([188, 540], [232, 436], "grip", 0.2), L: STAND_L, sh: -4 },
  // (qa B1/B4) the glass CLUTCHED to his chest (a clearly bent forearm: the wrist never lands on the elbow = no flip), the other
  // palm ON his screen-right cheek (front card: over the head, inside his silhouette, clear of the mother pepper)
  horror: { R: A([190, 556], [268, 520], "grip", 0.5), L: A([452, 526], [404, 432], "open", -0.35), sh: -14 },
  reach: { R: A([192, 568], [226, 628], "grip", 0.35), L: A([478, 492], [566, 470], "open", 1.25), sh: -4 },
  // (qa B3) the BONK flinch: the glass hugged to his chest (as in horror: blended on an arc, it never leaves the hand)
  bonk: { R: A([190, 556], [268, 520], "grip", 0.5), L: A([450, 540], [490, 470], "splay", 0.4), sh: -18 },
  daze: { R: A([196, 580], [226, 650], "grip", 0.3), L: A([404, 580], [388, 684], "fist", -0.1), sh: 8 },
} satisfies Record<string, Pose>;
const mixArm = (a: ArmP, b: ArmP, u: number): ArmP => ({ el: mixP(a.el, b.el, u), gp: mixP(a.gp, b.gp, u), hand: u < 0.5 ? a.hand : b.hand, ex: lerp(a.ex, b.ex, u) });
export const mixPose = (a: Pose, b: Pose, u: number): Pose => (u <= 0 ? a : u >= 1 ? b : { R: mixArm(a.R, b.R, u), L: mixArm(a.L, b.L, u), sh: lerp(a.sh, b.sh, u) });
/** (qa) a pose blend that swings each hand on an ARC round its elbow (polar: angle + length of elbow -> grip), so the grip never
 *  passes over the elbow (that flips the wrist + the hand drawing: the 455-460 flail); one hand drawing until u >= hk */
const mixArmArc = (a: ArmP, b: ArmP, u: number, hk: number): ArmP => {
  const el = mixP(a.el, b.el, u), aa = Math.atan2(a.gp[1] - a.el[1], a.gp[0] - a.el[0]), ab = Math.atan2(b.gp[1] - b.el[1], b.gp[0] - b.el[0]);
  let da = ab - aa; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
  const an = aa + da * u, r = lerp(Math.hypot(a.gp[0] - a.el[0], a.gp[1] - a.el[1]), Math.hypot(b.gp[0] - b.el[0], b.gp[1] - b.el[1]), u);
  return { el, gp: [el[0] + Math.cos(an) * r, el[1] + Math.sin(an) * r], hand: u < hk ? a.hand : b.hand, ex: lerp(a.ex, b.ex, u) };
};
export const mixPoseArc = (a: Pose, b: Pose, u: number, hk = 0.85): Pose => (u <= 0 ? a : u >= 1 ? b : { R: mixArmArc(a.R, b.R, u, hk), L: mixArmArc(a.L, b.L, u, hk), sh: lerp(a.sh, b.sh, u) });
export const jitter = (P: Pose, ph: number, amt: number): Pose => {
  const j = (ph ? 1 : -1) * amt, J = (q: P2, s: number): P2 => [q[0] + j * s, q[1] - j * 0.6];
  return { ...P, R: { ...P.R, el: J(P.R.el, -1), gp: J(P.R.gp, 1) }, L: { ...P.L, el: J(P.L.el, 1), gp: J(P.L.gp, 1) } };
};

// ---------------- states ----------------
/** a held thing: the CHILI (rot = its angle: 0 = tip down, PI = tip up; bite) or the MILK glass (tilt, level 0..1, slosh) */
export type Held = { kind: "chili"; rot: number; bite: number } | { kind: "glass"; tilt: number; level: number; slosh: number };
export type CBodyS = {
  pose: Pose; light: number; ph: number;
  /** which arms go on the FRONT card */ frontR: boolean; frontL: boolean;
  /** what each hand holds */ heldR?: Held; heldL?: Held;
  /** 0..1 the back-away walk + its 4-step phase */ walk: number; step: number;
  /** body lean (radians, + = toward screen right) */ lean: number;
  /** singed tee (soot smudges) 0..1 */ soot: number;
  /** the BONK squash 0..1 */ squash: number;
};
export type CMouth = "smirk" | "flat" | "meh" | "ooh" | "chomp" | "chew" | "aah" | "wobble" | "wail" | "drop" | "sip" | "grin" | "squiggle" | "goofy" | "squish" | "tight";
export type CHeadS = {
  light: number; ph: number;
  /** iris radius, the shared look (x +1 = screen right), cross 0..1 (at his own nose) */ R: number; look: P2; cross: number;
  /** lids 0..1; bulge 0..1 = bigger whites + pin pupils (horror) */ top: number; bot: number; bulge: number;
  /** brows: inner + outer dy (units, - = up); asym: the screen-left brow up by this, the screen-right one down by half */ brow: [number, number]; asym: number;
  mouth: CMouth; mouthB?: CMouth; mouthK?: number;
  /** 0..1 how far the AAH mouth is open (1 = EXACTLY MOUTH_D wide, centred on MOUTHP_L) */ aah: number;
  /** the nose: 1 there, 0 gone (shot 5: the runaway card has it); lift (the AAH scrunch); band-aid */ nose: number; noseLift: number; bandaid: number;
  tilt: number;
  /** puffed CHOMP cheeks 0..1; red FLUSH 0..1; soot + singed hair 0..1; sweat bead 0..1; milk moustache 0..1 */ cheeks: number; flush: number; singe: number; sweat: number; milk: number;
  /** the BONK: squash 0..1, the bump 0..1, spiral eyes 0..1 */ squash: number; bump: number; spiral: number;
};
export const headDefaults = (light: number, ph: number): CHeadS => ({
  light, ph, R: IRIS_N, look: [0, 0], cross: 0, top: 0, bot: 0, bulge: 0, brow: [0, 0], asym: 0, mouth: "meh", aah: 0, nose: 1, noseLift: 0, bandaid: 0,
  tilt: 0, cheeks: 0, flush: 0, singe: 0, sweat: 0, milk: 0, squash: 0, bump: 0, spiral: 0,
});


// ---------------- held things ----------------
/** the big glass of milk, grip at (0,0) (the hand wraps its lower half), the glass up the local -y axis */
const milkGlass = (p: Pen, tilt: number, level: number, slosh: number) => local(p, 0, 0, tilt, () => {
  const g = p.g, H = 130, Wt = 40, Wb = 32, y0 = 40, y1 = y0 - H;   // (qa C25) a bigger tumbler
  const out: P2[] = [[-Wb, y0], [-Wt, y1], [Wt, y1], [Wb, y0]];
  // the milk (stays level while the glass tilts: counter-rotate the surface), a slosh wave
  const ly = y0 - (H - 8) * level;
  p.clip(out, () => {
    local(p, 0, ly, -tilt, () => {
      const pts: P2[] = [];
      for (let i = 0; i <= 16; i++) { const x = -80 + i * 10; pts.push([x, 4 * slosh * Math.sin(i * 0.8 + slosh * 3) + 0.06 * slosh * x]); }
      pts.push([80, 200], [-80, 200]);
      p.poly(pts, MILK, 0);
      p.stroke(pts.slice(0, 17), 3, rgba("#d8d4cc", 0.9));
    });
  });
  // the glass: a cool translucent wall, thick rim, a bottom, two glints
  p.poly(out, rgba(GLASS, 0.32), 0);
  p.poly(out, null, 4.5);
  p.ell(0, y1, Wt, 6, rgba(GLASS, 0.5), 3.5);
  p.poly(rrect(-Wb + 2, y0 - 10, Wb - 2, y0, 3), rgba("#cfe6f6", 0.8), 3);
  p.stroke([[-Wt + 9, y1 + 12], [-Wb + 7, y0 - 16]], 5, rgba(WHITE, 0.85));
  p.stroke([[Wt - 10, y1 + 16], [Wt - 12, y1 + 40]], 3, rgba(WHITE, 0.7));
  void g;
});
const drawHeld = (p: Pen, h: Held, gp: P2) => {
  if (h.kind === "chili") {
    // the chili gripped at its shoulder (calyx just above the fist for rot PI (tip up), just below it for rot 0 (tip down))
    drawChili(p.g, gp[0] + 30 * Math.sin(h.rot), gp[1] - 30 * Math.cos(h.rot), CHILI_L, h.rot, { bite: h.bite });
  } else local(p, gp[0], gp[1] - 6, 0, () => milkGlass(p, h.tilt, h.level, h.slosh));
};

// ---------------- arms ----------------
const cArm = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra: number, soot: number) => {
  limb(p, [sh, el, wr], SKIN_B, 38, 5);
  const e = mixP(sh, el, 0.42);
  limb(p, [sh, e], TEE, 58, 5);
  const m = mixP(sh, e, 0.55), dd: P2 = [e[0] - sh[0], e[1] - sh[1]], dl = Math.hypot(dd[0], dd[1]) || 1, nn: P2 = [-dd[1] / dl, dd[0] / dl];
  p.stroke([[m[0] + nn[0] * 24, m[1] + nn[1] * 24], [m[0] - nn[0] * 24, m[1] - nn[1] * 24]], 11, rgba(STRIPE, 0.9));
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN_B, mirror)), 0.42);
};
const wristOf = (A0: ArmP): P2 => {
  const d: P2 = [A0.gp[0] - A0.el[0], A0.gp[1] - A0.el[1]], l = Math.hypot(d[0], d[1]) || 1, back = A0.hand === "open" || A0.hand === "splay" || A0.hand === "rest" ? 40 : 52;
  return [A0.gp[0] - (d[0] / l) * back, A0.gp[1] - (d[1] / l) * back];
};
const drawArms = (p: Pen, s: CBodyS, layer: "body" | "front") => {
  const P = s.pose, sr: P2 = [SR[0], SR[1] + P.sh], sl: P2 = [SL[0], SL[1] + P.sh];
  const one = (S0: P2, A0: ArmP, mirror: boolean, isR: boolean) => {
    if ((isR ? s.frontR : s.frontL) !== (layer === "front")) return;
    const h = isR ? s.heldR : s.heldL;
    // a chili held tip-up / a glass sits BEHIND the fingers; a horizontal (biting) chili goes behind the hand too
    if (h) drawHeld(p, h, A0.gp);
    cArm(p, S0, A0.el, wristOf(A0), A0.hand, mirror, A0.ex, s.soot);
  };
  one(sr, P.R, false, true);
  one(sl, P.L, true, false);
};

// ---------------- the BODY card ----------------
export const cBody = (p: Pen, s: CBodyS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, lt = s.light, g = p.g, w = s.walk, st = s.step;
  g.save();
  if (s.squash > 0.001) { g.translate(300, 975); g.scale(1 + 0.06 * s.squash, 1 - 0.07 * s.squash); g.translate(-300, -975); }
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, 662];
    const fw = w * (st === 0 ? sd : st === 2 ? -sd : 0), up = w * ((st === 1 && sd > 0) || (st === 3 && sd < 0) ? 1 : 0);
    const knee: P2 = [300 + sd * 46 + fw * 10, 806 - 46 * up], foot: P2 = [300 + sd * 44 + fw * 24, 950 - 62 * up - 6 * Math.abs(fw)];
    leg(p, [hip, knee, foot], 64); if (up > 0.1) p.ell(knee[0], knee[1], 34, 30, JOG, 0);
    sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, fw * 0.12 - up * sd * 0.15);
  }
  g.save();
  g.translate(300, 662); g.rotate(s.lean); g.translate(-300, -662);
  p.ell(300, 650, 98, 46, JOG, 5);
  p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  p.poly(rrect(C_HEAD[0] - 0.24 * B_A, C_HEAD[1] + 0.5 * B_A, C_HEAD[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  torso(p, [300, 540 + P.sh * 0.3], 100, 112, lt, 0);
  if (s.soot > 0.02) p.clip(blobPts(300, 540 + P.sh * 0.3, { a: 100, b: 112, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60), () => glow(p, 300, 440 + P.sh * 0.3, 120, "#2a1a1a", 0.3 * s.soot));
  headset(p, [C_HEAD[0], C_HEAD[1] + P.sh * 0.2], B_A);
  drawArms(p, s, "body");
  g.restore();
  g.restore();
  p.ol = olS;
};
/** the FRONT card: just the front arms (+ what they hold), same bean units as the body */
export const cFront = (p: Pen, s: CBodyS) => {
  const olS = p.ol; p.ol = 5; const g = p.g;
  g.save();
  if (s.squash > 0.001) { g.translate(300, 975); g.scale(1 + 0.06 * s.squash, 1 - 0.07 * s.squash); g.translate(-300, -975); }
  g.translate(300, 662); g.rotate(s.lean); g.translate(-300, -662);
  drawArms(p, s, "front");
  g.restore();
  p.ol = olS;
};

// ---------------- the HEAD card ----------------
/** the AAH mouth: centre (head-local) + full width (units) == story MOUTHP_L - HEADP_L, MOUTH_D (cast.ts sets + checks) */
export const AAH = { y: 41.42, w: 63.35 };
export const setAah = (y: number, w: number) => { AAH.y = y; AAH.w = w; };
/** the AAH mouth while it opens (aah 0..1): its centre y (head-local) + width; at 1 EXACTLY the contract (fx's card draws the same) */
export const aahGeom = (aah: number) => { const u = Math.max(0, Math.min(1, aah)), k = 0.35 + 0.65 * u * u * (3 - 2 * u); return { y: AAH.y + (1 - k) * 6, w: AAH.w * k }; };
const browPair = (p: Pen, sx: number, ex: number, ey: number, b: [number, number], asym: number, lift = 0) => {
  for (const s of [-1, 1]) {
    const x = sx + s * ex, by = ey - SCLERA[1] - 11 - lift + (s < 0 ? -asym : 0.5 * asym);
    const b0: P2 = [x - s * 15, by + b[0]], b1: P2 = [x + s * 17, by + b[1] + (s < 0 ? -0.4 * asym : 0)];
    tapered(p, b0, b1, 12, 7, INK);
  }
};
const MOUTH_C = "#5a1424", TONGUE_C = "#ff6f86";
const mouthC = (p: Pen, kind: CMouth, mx: number, my: number, ph: number) => {
  switch (kind) {
    case "meh": p.stroke(thru([mx - 20, my + 6], [mx, my + 2], [mx + 20, my + 6], 8), 7); break;
    case "flat": p.stroke([[mx - 18, my + 3], [mx + 18, my + 3]], 7); break;
    case "tight": p.stroke(thru([mx - 14, my + 4], [mx, my + 1], [mx + 14, my + 5], 8), 7); break;
    case "smirk": p.stroke(thru([mx - 24, my + 2], [mx + 2, my + 12], [mx + 28, my - 6], 8), 7); p.arc(mx + 31, my - 3, 5, 6, 270, 450, 3.5); p.arc(mx - 26, my + 2, 4, 5, 90, 270, 3); break;
    case "grin": {
      const m: P2[] = [...thru([mx - 30, my - 2], [mx, my + 22], [mx + 30, my - 2], 12), ...thru([mx + 30, my - 2], [mx, my + 4], [mx - 30, my - 2], 10).slice(1)];
      p.poly(m, MOUTH_C, 5); p.clip(m, () => { p.poly(rrect(mx - 30, my - 6, mx + 30, my + 6, 3), WHITE, 0); p.ell(mx + 4, my + 20, 14, 8, TONGUE_C, 0); }); p.poly(m, null, 5); break;
    }
    case "ooh": p.ell(mx, my + 4, 9, 11, MOUTH_C, 5); break;
    case "wobble": { const q: P2[] = []; for (let i = 0; i <= 12; i++) q.push([mx - 22 + i * 3.7, my + 4 + 3.6 * Math.sin(i * 1.6 + (ph ? 0.9 : 0)) - 5 * Math.sin((i / 12) * Math.PI)]); p.stroke(q, 7); break; }
    case "squiggle": { const q: P2[] = []; for (let i = 0; i <= 12; i++) q.push([mx - 20 + i * 3.4, my + 4 + 4 * Math.sin(i * 1.3)]); p.stroke(q, 6.5); break; }
    case "chomp": { // lips clamped shut round the bite, cheeks bulging (the cheeks are drawn by the head)
      p.stroke(thru([mx - 24, my + 4], [mx, my + 10], [mx + 24, my + 4], 10), 8);
      p.stroke(thru([mx - 10, my + 14], [mx, my + 17], [mx + 10, my + 14], 6), 3.5, rgba(INK, 0.6)); break;
    }
    case "chew": { const o = ph ? 3 : -3; p.stroke(thru([mx - 20, my + 6 + o], [mx, my + 2 - o], [mx + 20, my + 6 + o], 8), 7); break; }
    case "wail": { // a crumpled SOB: a wide downturned open frown, the lower lip quivering, the tongue
      const q = ph ? 2 : -2, m: P2[] = [...thru([mx - 34, my + 18], [mx, my - 12], [mx + 34, my + 18], 12), ...thru([mx + 34, my + 18], [mx, my + 34 + q], [mx - 34, my + 18], 12).slice(1)];
      p.poly(m, MOUTH_C, 5.5); p.clip(m, () => { p.ell(mx, my + 32, 18, 9, TONGUE_C, 0); p.poly(rrect(mx - 22, my - 10, mx + 22, my - 1, 3), WHITE, 0); }); p.poly(m, null, 5.5); break;
    }
    case "drop": { // the jaw DROPS: a long hanging oval, the tongue
      const m: P2[] = []; for (let i = 0; i < 32; i++) { const t = (i / 32) * Math.PI * 2; m.push([mx + Math.cos(t) * 15, my + 16 + Math.sin(t) * 26]); }
      p.poly(m, MOUTH_C, 5); p.clip(m, () => p.ell(mx, my + 38, 12, 8, TONGUE_C, 0)); p.poly(m, null, 5); break;
    }
    case "sip": p.ell(mx, my + 4, 7, 6, MOUTH_C, 4.5); break;
    case "goofy": {
      const m: P2[] = [...thru([mx - 30, my - 4], [mx - 2, my + 20], [mx + 28, my], 10), ...thru([mx + 28, my], [mx, my + 6], [mx - 30, my - 4], 8).slice(1)];
      p.poly(m, MOUTH_C, 5); p.clip(m, () => p.ell(mx + 6, my + 18, 13, 9, TONGUE_C, 0)); break;
    }
    case "squish": p.ell(mx, my + 6, 10, 13, "#ff7a8a", 5); p.ell(mx, my + 6, 4, 7, MOUTH_C, 0); break;
    case "aah": break;
  }
};
/** BEAN's head (head-local drawing, centre 0,0); `skipFace` draws only the skull + hair (used for the cross-fade layers) */
export const cHead = (p: Pen, s: CHeadS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, H = C_HEAD, sq = s.squash, g = p.g;
  local(p, H[0], H[1] + a * 0.95 * sq * 0.14, s.tilt, () => local(p, 0, 0, 0, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      if (s.flush > 0.01) { glow(p, 0, 0.25 * a, 1.25 * a, "#ff2a3a", 0.5 * s.flush); for (const sd of [-1, 1]) glow(p, sd * 0.6 * a, 0.32 * a, 0.3 * a, "#ff3a5a", 0.6 * s.flush); }
      // singed: a sooty shadow under the hairline + one soft smudge on a cheek (soft, never spots)
      if (s.singe > 0.01) { glow(p, 0, -0.7 * a, 0.9 * a, "#3a2626", 0.35 * s.singe); glow(p, -0.55 * a, 0.42 * a, 0.22 * a, "#4a3030", 0.28 * s.singe); }
      if (s.cheeks > 0.01) for (const sd of [-1, 1]) glow(p, sd * 0.58 * a, 0.42 * a, 0.3 * a, "#ff7a8a", 0.5 * s.cheeks);
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // puffed CHOMP cheeks: two round bulges past the jaw line (inked, skin)
    if (s.cheeks > 0.02) for (const sd of [-1, 1]) {
      const r = 0.25 * a * s.cheeks;
      p.ell(sd * (0.78 * a + 0.06 * a * s.cheeks), 0.44 * a, r, r * 0.95, skin, 5);
      p.ell(sd * (0.78 * a), 0.44 * a, r * 0.6, r * 0.5, rgba("#ff8a9a", 0.5), 0);
    }
    // the eyes: hazel irises (drawEyeFace); bulge = bigger whites + pin pupils; spiral = dizzy swirls
    const ex = EYE_X, ey = EYE_Y, bu = s.bulge, scl: [number, number] = [SCLERA[0] * (1 + 0.32 * bu), SCLERA[1] * (1 + 0.36 * bu)];
    for (const sd of [-1, 1]) {
      const c = s.cross, lx = lerp(s.look[0], -sd * 1.0, cl01(c)), ly = lerp(s.look[1], 0.6, cl01(c));
      if (s.spiral > 0.5) {
        p.ell(sd * ex, ey, scl[0], scl[1], WHITE, 4.2);
        const pts: P2[] = []; for (let i = 0; i < 40; i++) { const t = i * 0.42 + (s.ph ? 0.6 : 0) * sd, r = 1.5 + i * 0.5; pts.push([sd * ex + Math.cos(t * sd) * r, ey + Math.sin(t * sd) * r * 1.08]); }
        p.stroke(pts, 3.6);
      } else drawEyeFace(g, sd * ex, ey, s.R * (1 - 0.3 * bu), { look: [lx, ly], sclera: scl, top: s.top, bot: s.bot, skin, ink: 4.2, pupil: 0.4 - 0.16 * bu });
    }
    browPair(p, 0, ex, ey, s.brow, s.asym, 9 * bu);
    // the mouth: the AAH (THE portal mouth: fx_port drawMouthFace, EXACTLY MOUTH_D wide at aah 1) or a drawn mouth
    const mx = 0, my = 0.45 * a;
    const aa = cl01(s.aah * 4);
    if (aa < 0.999) alpha(p, 1 - aa, () => {
      const mk = s.mouthB ? cl01(s.mouthK ?? 0) : 0;
      if (mk < 0.999) alpha(p, 1 - mk, () => mouthC(p, s.mouth, mx, my, s.ph));
      if (mk > 0.001 && s.mouthB) alpha(p, mk, () => mouthC(p, s.mouthB as CMouth, mx, my, s.ph));
    });
    if (s.aah > 0.001) alpha(p, aa, () => { const G = aahGeom(s.aah); drawMouthFace(g, 0, G.y, G.w, { chunk: 1 }); });
    if (s.milk > 0.01) alpha(p, s.milk, () => { // a thin milk moustache on the upper lip (the mouth stays readable), one drip
      const m: P2[] = [...thru([mx - 30, my - 6], [mx, my - 14], [mx + 30, my - 6], 10), [mx + 27, my - 1], [mx + 12, my - 4], [mx, my - 2], [mx - 12, my - 4], [mx - 27, my - 1]];
      p.poly(m, MILK, 3);
      p.ell(mx + 17, my + 1, 3.5, 4.5, MILK, 2.5);
    });
    // the red nose (a glossy ball): lifted on the AAH; a band-aid across it in the jungle
    if (s.nose > 0.01) alpha(p, s.nose, () => {
      const ny = NOSE_Y - 13 * s.noseLift;
      p.ell(0, ny, 15.5, 12.5, NOSE_R, 4.5);
      p.ell(-4.5, ny - 4.5, 4.8, 3.2, rgba(WHITE, 0.85), 0);
      if (s.bandaid > 0.01) local(p, 5, ny - 5, -0.62, () => {   // a small plaster across the top of the (still red) nose
        p.poly(rrect(-21, -6, 21, 6, 5.5), "#f6d2a8", 3.5);
        p.poly(rrect(-7, -5, 7, 5, 2.5), "#ecb890", 0);
        for (const [x, y] of [[-14, -1.5], [-14, 2.5], [14, -1.5], [14, 2.5]] as const) p.dot(x, y, 1.4, rgba("#b88a6a", 0.9));
      });
    });
    else { // nose-less: a faint pale smudge where it was (the face looks blank)
      p.ell(0, NOSE_Y, 10, 7, rgba("#f0b8a0", 0.5), 0);
    }
    // hair: the cap (singed: a scorched, frizzled cap with little smoking curls)
    if (s.singe > 0.01) singedHair(p, a, lt, s.ph, s.singe); else hairCap(p, a, lt);
    if (s.bump > 0.02) {
      const r = 0.22 * a * s.bump;
      local(p, 0.38 * a, -0.84 * a - 0.12 * a * s.bump, 0, () => { p.ell(0, 0, r, r * 0.86, mix(skin, "#ff8a7a", 0.35), 4.5); p.ell(r * 0.2, r * 0.25, r * 0.7, r * 0.5, rgba("#e0706a", 0.35), 0); p.ell(-r * 0.32, -r * 0.3, r * 0.3, r * 0.18, rgba(WHITE, 0.85), 0); });
    }
    if (s.sweat > 0.05) local(p, -0.9 * a, -0.45 * a + (s.ph ? 3 : 0), -0.3, () => p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5), 0.6 + 0.5 * s.sweat);
  }), 1 + 0.1 * sq, 1 - 0.14 * sq);
  p.ol = olS;
};
/** the singed hair: the cap darkened to soot at the tips, frizzled zigzag tufts standing up, little ember dots */
const singedHair = (p: Pen, a: number, lt: number, ph: number, k: number) => {
  const tufts: [number, number, number, number][] = [[-0.66, -0.76, -0.7, 0.42], [-0.34, -0.98, -0.3, 0.5], [0.0, -1.04, 0.06, 0.56], [0.34, -0.96, 0.36, 0.48], [0.68, -0.72, 0.8, 0.38]];
  for (const [x, y, an, L] of tufts) {
    const b: P2 = [x * a, y * a], tip: P2 = [x * a + Math.sin(an) * L * a * k, y * a - Math.cos(an) * L * a * k];
    const z = zig(b, tip, 5, 0.06 * a, Math.round(x * 10) + ph);
    p.stroke(z, 15, INK); p.stroke(z, 8, mix(HAIR, "#2a1a14", 0.5));
  }
  hairCap(p, a, lt, mix(HAIR, "#3a2418", 0.45 * k));
  p.clip(blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 1.06, y * 1.06] as P2), () => { const g = p.g, gr = g.createLinearGradient(0, -1.1 * a, 0, -0.4 * a); gr.addColorStop(0, rgba("#1a0e0a", 0.55 * k)); gr.addColorStop(1, rgba("#1a0e0a", 0)); g.fillStyle = gr; g.fillRect(-1.2 * a, -1.2 * a, 2.4 * a, 0.8 * a); });
  for (let i = 0; i < 4; i++) p.dot((-0.5 + i * 0.33) * a, (-0.9 - 0.06 * (i % 2)) * a, 3.5, rgba(i % 2 ? "#ff8a2a" : "#ffd23a", 0.9 * k * (ph === i % 2 ? 1 : 0.5)));
};

// ---------------- THE PEAK: the MEME head (1.3x, about the neck point MEME_N) ----------------
export const MEME_K = 1.3;
export const MEME_N: P2 = [300, 452];
/** the meme head's centre + its roaring mouth (bean units): the flamethrower's origin */
export const MEME_HEAD: P2 = [300, MEME_N[1] - (MEME_N[1] - UP_HEAD[1]) * MEME_K];
export const MEME_MOUTH: P2 = [300, MEME_HEAD[1] + 0.52 * B_A * MEME_K];
/** the ear vents (bean units) where the steam jets come out */
export const MEME_EAR = (sd: number): P2 => [300 + sd * 1.08 * B_A * MEME_K, MEME_HEAD[1] + 0.06 * B_A * MEME_K];
export type MemeS = { light: number; buzz: number; fire: number };
const BEET = "#ff4a3a", BEET_DK = "#c8202a";
export const cMeme = (p: Pen, s: MemeS) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, lt = s.light, ph = s.buzz, g = p.g;
  const shud = ph ? 3 : -3;
  local(p, MEME_HEAD[0] + shud, MEME_HEAD[1], ph ? 0.018 : -0.018, () => local(p, 0, 0, 0, () => {
    // HAIR standing STRAIGHT UP (behind the head), scorched orange tips, static crackle
    staticHair(p, a, ph, 0.62);
    for (let i = 0; i < 9; i++) { const u = i / 8, x = (u - 0.5) * 1.6 * a, y = -1.25 * a - 0.55 * a * Math.sin(u * Math.PI); glow(p, x, y, 0.16 * a, i % 2 ? "#ffb02a" : "#ff6a1a", 0.55); }
    // the ears: beet red + a hot vent (the steam jets come out here: fx)
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.06 * a, 0, () => {
      p.ell(0, 0, 0.2 * a, 0.27 * a, BEET, 4.5);
      p.ell(sd * 0.02 * a, 0, 0.1 * a, 0.15 * a, "#7a1018", 3.5);
      glow(p, sd * 0.06 * a, 0, 0.14 * a, "#ffffff", 0.7);
    });
    // the beet-red face (shaded), heat ripples on the cheeks
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 1.04, y * 1.02] as P2);
    p.shadedFill(hp, BEET, BEET_DK, lt, a, 0.4);
    p.clip(hp, () => {
      glow(p, 0, 0.45 * a, 0.9 * a, "#ffcf4a", 0.55);
      for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) p.stroke(thru([sd * (0.45 + 0.1 * k) * a, 0.2 * a], [sd * (0.52 + 0.1 * k) * a + (ph ? 3 : -3), 0.32 * a], [sd * (0.45 + 0.1 * k) * a, 0.44 * a], 6), 4, rgba("#ffe0a0", 0.65));
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    // the hairline fringe left on the head (the rest stands up)
    p.clip(hp, () => { const fr: P2[] = [...thru([-1.05 * a, -0.2 * a], [0, -1.25 * a], [1.05 * a, -0.2 * a], 16), [0.9 * a, -0.55 * a], [0.4 * a, -0.74 * a], [0, -0.68 * a], [-0.4 * a, -0.74 * a], [-0.9 * a, -0.55 * a]]; p.poly(fr, HAIR, 4.5); });
    // BULGING EYES: huge whites popping forward (a stalk-ish rim), tiny shivering pin pupils, veins-free, a shine
    for (const sd of [-1, 1]) {
      const cx = sd * 0.4 * a, cy = -0.3 * a, rx = 0.36 * a, ry = 0.42 * a;
      p.ell(cx, cy + 0.08 * a, rx * 0.95, ry * 0.5, mul(BEET, [0.8, 0.7, 0.7]), 0);   // the socket shadow (popping out of it)
      p.ell(cx, cy, rx, ry, WHITE, 6);
      p.ell(cx - 0.1 * a * sd, cy - 0.12 * a, rx * 0.4, ry * 0.25, rgba("#e8f0ff", 0.8), 0, 0, 360, -0.4);
      const jx = (ph ? 1 : -1) * 2.5 * sd, px = cx + sd * 0.04 * a + jx, py = cy + 0.02 * a + (ph ? 2 : -2);
      p.ell(px, py, 0.085 * a, 0.095 * a, INK, 0);
      p.dot(px - 0.03 * a, py - 0.035 * a, 0.028 * a, WHITE);
      // the pop rings (motion: the eyes BOING forward)
      p.arc(cx, cy, rx * 1.22, ry * 1.18, sd < 0 ? 200 : -20, sd < 0 ? 250 : 30, 5, INK);
    }
    // brows rocketing up off the face (above the eyes, zigzag)
    for (const sd of [-1, 1]) p.stroke(zig([sd * 0.12 * a, -0.84 * a], [sd * 0.66 * a, -0.94 * a], 5, 4, sd + 7 + ph), 12);
    // the nose: squashed up between the eyes, glowing
    p.ell(0, 0.08 * a, 15, 12, "#ff3a2a", 4.5); p.ell(-4, 0.04 * a, 4.5, 3, rgba(WHITE, 0.85), 0);
    // the roaring "O" MOUTH (the flame jet's root covers its middle: fx): a big dark oval, the tongue blown flat, the uvula
    const my = 0.52 * a, mrx = 0.36 * a, mry = 0.3 * a;
    const mo: P2[] = []; for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2; mo.push([Math.cos(t) * mrx * (1 + (ph ? 0.03 : -0.03) * Math.sin(3 * t)), my + Math.sin(t) * mry]); }
    p.poly(mo, "#2a0610", 6);
    p.clip(mo, () => {
      const gr = g.createRadialGradient(0, my, 0, 0, my, mrx);
      gr.addColorStop(0, rgba("#fff2a0", 0.95 * s.fire)); gr.addColorStop(0.45, rgba("#ff9a2a", 0.85 * s.fire)); gr.addColorStop(1, rgba("#ff3a1a", 0));
      g.fillStyle = gr; g.fillRect(-mrx, my - mry, 2 * mrx, 2 * mry);
      p.poly(rrect(-0.26 * a, my - mry, 0.26 * a, my - mry + 0.08 * a, 4), WHITE, 3);
      p.ell(0, my + mry * 0.9, mrx * 0.6, mry * 0.3, "#ff6f86", 3.5);
    });
    p.poly(mo, null, 6);
    // sweat beads flying off the temples
    for (const sd of [-1, 1]) local(p, sd * (1.18 * a + (ph ? 6 : 0)), -0.5 * a - (ph ? 6 : 0), sd * 0.5, () => { p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5); p.ell(-3, 1, 2.5, 4, rgba(WHITE, 0.9), 0); });
  }), MEME_K);
  p.ol = olS;
};

// ---------------- the RUNAWAY NOSE (its own little card) ----------------
/** the nose with legs, centred at (cx, cy) (bean units, the ball's centre); legs 0..1 grow; step 0/1 the scamper drawing;
 *  k = the ball's scale (1 = the face nose) */
export const cNose = (p: Pen, cx: number, cy: number, legs: number, step: number, k = 1, look = 1) => {
  const olS = p.ol; p.ol = 4;
  local(p, cx, cy, step ? 0.08 : -0.06, () => {
    if (legs > 0.02) {
      const L = 40 * legs;
      for (const sd of [-1, 1]) {
        const sw = (step ? 1 : -1) * sd * 0.5 * legs;
        const hip: P2 = [sd * 6, 9], knee: P2 = [sd * 8 + Math.sin(sw) * L * 0.5, 9 + L * 0.5], foot: P2 = [sd * 6 + Math.sin(sw) * L, 9 + L * Math.cos(sw * 0.5)];
        p.stroke([hip, knee, foot], 10, INK); p.stroke([hip, knee, foot], 5, "#ffb8a8");
        p.ell(foot[0] + 5 * look, foot[1] + 2, 10 * legs, 6 * legs, "#3a7aff", 3);
      }
      // tiny pumping arms
      for (const sd of [-1, 1]) { const sw = (step ? -1 : 1) * sd * 0.6; const sh: P2 = [sd * 13, -1], hd: P2 = [sd * (19 + 4 * Math.cos(sw)), -1 + 12 * Math.sin(sw) * legs]; p.stroke([sh, hd], 6, INK); p.stroke([sh, hd], 3, "#ffb8a8"); }
    }
    p.ell(0, 0, 15.5, 12.5, NOSE_R, 4.5);
    p.ell(-4.5, -4.5, 4.8, 3.2, rgba(WHITE, 0.85), 0);
    // two tiny determined eyes once it has legs
    if (legs > 0.5) for (const sd of [-1, 1]) { p.ell(sd * 4.5 + 3 * look, -1, 2.6, 3.4, WHITE, 1.6); p.dot(sd * 4.5 + 3.8 * look, -0.6, 1.4); }
  }, k);
  p.ol = olS;
};
void rnd; void puffPts; void glow;
