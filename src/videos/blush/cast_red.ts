// OWNER: cast. BEAN for "Red Alert" (the channel's BEAN from cast_bean.ts: bean head, messy brown hair, red nose, the striped
// tee, joggers, the green headset round his neck) STANDING, with a school RECORDER, and THE BLUSH:
//   redBody  the body card: legs, torso, headset, and (when s.armsFront is false) the arms + the recorder.
//   redFront the FRONT card (2-3 cm in front of the head card): the arms + the recorder when they cross his face (shot 4 hiding
//            behind the recorder, shot 5 clutching it, shot 6 the snicker hand over his mouth).
//   redHead  the head card: ears (red with s.ears, brake-light glow near 1), the FLUSH (a soft red fill line rising from the
//            chin with s.flush: never a flat tint), the two blush discs (screen-right one EXACTLY the portal disc: fx_port
//            drawCheekFace at CHEEK_OFF, radius CHEEK_R), the face, the recorder's mouthpiece in his lips while playing, the hair,
//            and THE MEME (s.meme 0..1, alpha inside the SAME silhouette so it can fade without an alpha-test pop): a glossy
//            TOMATO-RED face with a shine, mortified squeezed-shut eyes, a wobbly zigzag mouth, sweat, blazing brake-light ears.
// Arms are POSES (elbow + grip point + hand per arm, the recorder ends) blended continuously (mixPose): no pose snaps.
// Bean units: soles y 975, centre x 300, 1 unit = SU * BEAN_SC m; the head centre RED_HEAD.
import { Pen, INK, blobPts, headBlob, thickAngle, mul, mix } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, HandK, FaceS, face, zig, cl01, lerp } from "./cast_kit";
import { SKIN_B, B_A, UP_HEAD, arm, leg, sneaker, torso, headset, hairCap, JOG, JOG_DK } from "./cast_bean";
import { drawCheekFace } from "./fx_port";

export const RED_HEAD: P2 = UP_HEAD;
/** the screen-right blush disc centre relative to the head centre (bean units) == story CHEEKP_L - HEAD_L, and its radius
 *  (CHEEKP_D / 2). cast.ts asserts these against the contract numbers. */
export const CHEEK_OFF: P2 = [0.427 * B_A, 0.342 * B_A];
export const CHEEK_R = 0.235 * B_A;
const SR: P2 = [214, 462], SL: P2 = [386, 462];
const REC = "#f6e2b4", REC_DK = "#c99a5e", REC_RING = "#8a5a36", TOMATO = "#ff3a26", TOMATO_DK = "#c4141e";

// ---------------- poses ----------------
export type ArmP = { el: P2; gp: P2; hand: HandK; ex: number };
export type Pose = { R: ArmP; L: ArmP; rec: [P2, P2] | null; sh: number; chest: number };
const A = (el: P2, gp: P2, hand: HandK = "fist", ex = 0): ArmP => ({ el, gp, hand, ex });
export const POSES = {
  hold: { R: A([196, 600], [286, 612]), L: A([408, 566], [314, 524]), rec: [[324, 470], [276, 656]], sh: 0, chest: 1 },
  breath: { R: A([194, 590], [286, 600]), L: A([410, 552], [314, 512]), rec: [[324, 458], [276, 644]], sh: -16, chest: 1.07 },
  play: { R: A([196, 572], [314, 548]), L: A([416, 520], [310, 486]), rec: [[303, 402], [320, 600]], sh: -4, chest: 1.04 },
  squeak: { R: A([188, 552], [314, 534]), L: A([430, 500], [310, 472]), rec: [[303, 392], [321, 588]], sh: -28, chest: 1.08 },   // (qa) a hunched JERK: shoulders up, the recorder jumps, elbows stay at his sides
  cringe: { R: A([232, 606], [294, 566]), L: A([368, 600], [306, 520]), rec: [[300, 476], [298, 650]], sh: -24, chest: 0.97 },
  wave: { R: A([168, 446], [150, 336], "open", -0.15), L: A([432, 562], [424, 650]), rec: [[421, 592], [427, 760]], sh: -6, chest: 1 },
  hide: { R: A([204, 566], [292, 472]), L: A([398, 548], [310, 438]), rec: [[300, 246], [302, 486]], sh: -22, chest: 0.97 },
  clutch: { R: A([206, 606], [338, 520]), L: A([394, 606], [262, 566]), rec: [[352, 466], [248, 644]], sh: -26, chest: 0.96 },
  stand: { R: A([194, 566], [206, 668], "rest", 0.25), L: A([406, 566], [394, 668], "rest", -0.25), rec: null, sh: 0, chest: 1 },
  walkA: { R: A([210, 566], [250, 660], "rest", 0.1), L: A([398, 562], [372, 656], "rest", -0.4), rec: null, sh: 0, chest: 1 },
  walkB: { R: A([192, 562], [228, 656], "rest", 0.4), L: A([392, 566], [352, 660], "rest", -0.1), rec: null, sh: 0, chest: 1 },
  startle: { R: A([140, 420], [118, 312], "splay", -0.2), L: A([460, 420], [482, 312], "splay", 0.2), rec: null, sh: -20, chest: 1.04 },
  honest: { R: A([214, 590], [292, 640], "fist", 0.6), L: A([386, 590], [308, 636], "fist", -0.6), rec: null, sh: -14, chest: 0.98 },
  scratch: { R: A([152, 420], [196, 300], "open", -0.5), L: A([406, 566], [394, 668], "rest", -0.25), rec: null, sh: -8, chest: 1 },
  snicker: { R: A([204, 560], [292, 418], "rest", 0.3), L: A([408, 560], [336, 606], "rest", -1.0), rec: null, sh: -10, chest: 1 },
  shrug: { R: A([166, 540], [118, 452], "open", -1.5), L: A([434, 540], [482, 452], "open", 1.5), rec: null, sh: -22, chest: 1 },
  proud: { R: A([132, 560], [232, 650], "fist", 0.6), L: A([468, 560], [368, 650], "fist", -0.6), rec: null, sh: -4, chest: 1.08 },
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof POSES;
const mixArm = (a: ArmP, b: ArmP, u: number): ArmP => ({ el: mixP(a.el, b.el, u), gp: mixP(a.gp, b.gp, u), hand: u < 0.5 ? a.hand : b.hand, ex: lerp(a.ex, b.ex, u) });
/** blend two poses (the recorder: both null -> null; one null -> the other one) */
export const mixPose = (a: Pose, b: Pose, u: number): Pose => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const rec: [P2, P2] | null = a.rec && b.rec ? [mixP(a.rec[0], b.rec[0], u), mixP(a.rec[1], b.rec[1], u)] : (a.rec ?? b.rec);
  return { R: mixArm(a.R, b.R, u), L: mixArm(a.L, b.L, u), rec, sh: lerp(a.sh, b.sh, u), chest: lerp(a.chest, b.chest, u) };
};
/** a pose with a two-drawing jitter (frame pairs): the grips shiver */
export const jitter = (P: Pose, ph: number, amt: number): Pose => {
  const j = (ph ? 1 : -1) * amt, J = (q: P2, s: number): P2 => [q[0] + j * s, q[1] - j * 0.6];
  return { ...P, R: { ...P.R, el: J(P.R.el, -1), gp: J(P.R.gp, 1) }, L: { ...P.L, el: J(P.L.el, 1), gp: J(P.L.gp, 1) }, rec: P.rec ? [J(P.rec[0], 1), J(P.rec[1], 1)] : null };
};

// ---------------- the recorder ----------------
/** a school descant recorder from its mouthpiece end `top` to its bell end `bot` */
export const recorder = (p: Pen, top: P2, bot: P2) => {
  const dx = bot[0] - top[0], dy = bot[1] - top[1], L = Math.hypot(dx, dy) || 1, an = Math.atan2(dx, -dy) + Math.PI;
  local(p, top[0], top[1], an, () => {
    // local frame: the tube runs down +y from 0 to L
    const body: P2[] = [[-13, 18], [-11, L - 26], [-17, L - 6], [-18, L], [18, L], [17, L - 6], [11, L - 26], [13, 18]];
    p.poly(body, REC, 4.5);
    p.clip(body, () => { p.poly([[4, 0], [14, 0], [14, L], [4, L]], rgba(REC_DK, 0.35), 0); p.poly([[-9, 0], [-5, 0], [-5, L], [-9, L]], rgba(WHITE, 0.5), 0); });
    // the head joint + beak
    const head: P2[] = [[-15, 22], [-15, 0], [-10, -26], [-4, -34], [4, -34], [10, -26], [15, 0], [15, 22]];
    p.poly(head, REC, 4.5);
    p.poly(rrect(-6, -2, 6, 8, 2), INK, 0);
    for (const y of [22, 0.45 * L, L - 26]) p.poly(rrect(-15, y - 5, 15, y + 5, 3), REC_RING, 3.5);
    for (let i = 0; i < 6; i++) p.dot(0, 0.3 * L + i * 0.09 * L, 4, INK);
  });
};

// ---------------- the BODY card ----------------
export type RedS = {
  pose: Pose; light: number; ph: number;
  /** arms + recorder on the FRONT card instead (they cross the face) */ armsFront: boolean;
  /** 0..1 walk cycle on + its 4-step phase */ walk: number; step: number;
  /** body lean (radians, + = toward screen right) */ lean: number;
};
const drawArms = (p: Pen, P: Pose, sh: number) => {
  const sr: P2 = [SR[0], SR[1] + sh], sl: P2 = [SL[0], SL[1] + sh];
  const one = (S: P2, A0: ArmP, mirror: boolean) => {
    // the wrist sits behind the grip point along the forearm (the fist / palm centre lands ON the grip)
    const d: P2 = [A0.gp[0] - A0.el[0], A0.gp[1] - A0.el[1]], l = Math.hypot(d[0], d[1]) || 1, back = A0.hand === "open" || A0.hand === "splay" || A0.hand === "rest" ? 40 : 52;
    const wr: P2 = [A0.gp[0] - (d[0] / l) * back, A0.gp[1] - (d[1] / l) * back];
    arm(p, S, A0.el, wr, A0.hand, mirror, A0.ex);
  };
  // the recorder BETWEEN the arms: behind the upper hand, the lower hand over it
  one(sr, P.R, false);
  if (P.rec) recorder(p, P.rec[0], P.rec[1]);
  one(sl, P.L, true);
};
export const redBody = (p: Pen, s: RedS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, lt = s.light, g = p.g, w = s.walk, st = s.step;
  // ---- legs (walk: 4 drawings on frame pairs: contact / pass / contact / pass) ----
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, 662];
    const fw = w * (st === 0 ? sd : st === 2 ? -sd : 0), up = w * (st % 2 === 1 ? (sd > 0 ? 1 : 0) : 0) * (st === 1 ? 1 : 0) + w * (st === 3 && sd < 0 ? 1 : 0);
    const knee: P2 = [300 + sd * 46 + fw * 10, 806 - 46 * up], foot: P2 = [300 + sd * 44 + fw * 24, 950 - 62 * up - 6 * Math.abs(fw)];   // (qa B) a higher knee lift: the steps read
    leg(p, [hip, knee, foot], 64);
    if (up > 0.1) p.ell(knee[0], knee[1], 36, 32, JOG, 5);
    sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, fw * 0.12 - up * sd * 0.15);
  }
  g.save();
  g.translate(300, 662); g.rotate(s.lean); g.translate(-300, -662);
  p.ell(300, 650, 98, 46, JOG, 5);
  p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  p.stroke([[300, 640], [300, 660]], 3, rgba(JOG_DK, 0.5));
  p.poly(rrect(RED_HEAD[0] - 0.24 * B_A, RED_HEAD[1] + 0.5 * B_A, RED_HEAD[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  torso(p, [300, 540 + P.sh * 0.3], 100 * P.chest, 112 * (0.96 + 0.04 * P.chest), lt, 0);
  headset(p, [RED_HEAD[0], RED_HEAD[1] + P.sh * 0.2], B_A);
  if (!s.armsFront) drawArms(p, P, P.sh);
  g.restore();
  p.ol = olS;
};
/** the FRONT card: just the arms + recorder (same bean units as the body) */
export const redFront = (p: Pen, s: RedS) => {
  const olS = p.ol; p.ol = 5; const g = p.g;
  g.save(); g.translate(300, 662); g.rotate(s.lean); g.translate(-300, -662);
  drawArms(p, s.pose, s.pose.sh);
  g.restore();
  p.ol = olS;
};

// ---------------- the HEAD card ----------------
export type RedHeadS = {
  face: FaceS; lid: number; light: number; ph: number;
  /** 0..1 the face fills red from the chin up */ flush: number; /** 0..1 red ears (brake lights near 1) */ ears: number;
  /** 0..1 the TOMATO meme (alpha inside the same silhouette) */ meme: number; /** 0..1 "harder": deeper red, bigger glow */ harder: number;
  tilt: number; shift: number; /** the recorder in his lips (puffed cheeks) */ blow: number; /** 0..1 a sweat drop */ sweat: number;
  /** 0..1 he glows like a lamp (the button) */ glowK: number;
};
const FLUSH_RED = "#ff2a3c";
/** the flush: a red fill rising from the chin (soft top edge), plus a warm inner glow; clipped to the head */
const flushFill = (p: Pen, hp: P2[], a: number, k: number) => {
  if (k <= 0.005) return;
  const g = p.g, top = a * (1.05 - 2.25 * k), band = 0.45 * a;
  p.clip(hp, () => {
    const al = 0.2 + 0.42 * k, y1 = top + 3.2 * a, gr = g.createLinearGradient(0, top - band, 0, y1), m = (2 * band) / (y1 - top + band);
    gr.addColorStop(0, rgba(FLUSH_RED, 0)); gr.addColorStop(m * 0.5, rgba(FLUSH_RED, al * 0.45)); gr.addColorStop(m, rgba(FLUSH_RED, al)); gr.addColorStop(1, rgba(FLUSH_RED, al));
    g.fillStyle = gr; g.fillRect(-1.5 * a, top - band, 3 * a, y1 - top + band);
    glow(p, 0, 0.55 * a, 1.1 * a, "#ff1030", 0.22 * k);
  });
};
const redEar = (p: Pen, sd: number, a: number, skin: string, ears: number, hot: number) => local(p, sd * 0.98 * a, 0.08 * a, 0, () => {
  if (hot > 0.01) { glow(p, 0, 0, 0.5 * a, "#ff2a1a", 0.7 * hot); glow(p, 0, 0, 0.3 * a, "#ffd84a", 0.55 * hot); }
  const col = mix(skin, "#ff2236", cl01(ears) * 0.85);
  p.ell(0, 0, 0.17 * a, 0.23 * a, col, 4.5);
  if (hot > 0.01) { glow(p, 0, -0.02 * a, 0.15 * a, "#fff2b0", 0.85 * hot); }
  p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
});
const drop = (p: Pen, x: number, y: number, r: number, s = 1) => local(p, x, y, r, () => p.poly([[0, -20 * s], [10 * s, 3 * s], [0, 13 * s], [-10 * s, 3 * s]], "#bfe8ff", 3.5));
/** THE MEME layer (drawn in the head's local frame, same silhouette hp) */
const tomato = (p: Pen, hp: P2[], a: number, s: RedHeadS) => {
  const g = p.g, ph = s.ph, hd = s.harder, jt = ph ? 1 : -1;
  for (const sd of [-1, 1]) redEar(p, sd, a, SKIN_B, 1, 0.75 + 0.25 * hd);
  // the glossy tomato face: a hot radial fill, darker at the rim, a big satin shine up-left, a little sheen bottom-right
  p.clip(hp, () => {
    const gr = g.createRadialGradient(-0.2 * a, -0.25 * a, 0.1 * a, 0, 0.1 * a, 1.25 * a);
    gr.addColorStop(0, mix(TOMATO, "#ff7a4a", 0.35)); gr.addColorStop(0.55, mix(TOMATO, TOMATO_DK, 0.25 * hd)); gr.addColorStop(1, mix(TOMATO_DK, "#8a0a16", 0.5 * hd));
    g.fillStyle = gr; g.fillRect(-1.4 * a, -1.4 * a, 2.8 * a, 2.8 * a);
    p.ell(-0.42 * a, -0.5 * a, 0.3 * a, 0.16 * a, rgba(WHITE, 0.75), 0, 0, 360, -25);
    p.ell(-0.62 * a, -0.28 * a, 0.08 * a, 0.06 * a, rgba(WHITE, 0.7), 0);
    p.arc(0.1 * a, 0.2 * a, 0.78 * a, 0.7 * a, 20, 70, 0.07 * a, rgba("#ffb0a0", 0.45));
    // hotter cheeks
    for (const sd of [-1, 1]) glow(p, sd * CHEEK_OFF[0], CHEEK_OFF[1], 1.3 * CHEEK_R, "#b8001a", 0.55);
  });
  p.inkRing(hp, 5.5, thickAngle(s.light), 0.4);
  // mortified: eyes squeezed into tight >< slits with crow's feet, brows crunched UP in the middle
  const u = a / 50;
  for (const sd of [-1, 1]) {
    const x = sd * 0.37 * a, y = -0.06 * a;
    p.stroke([[x - sd * 12 * u, y - 7 * u], [x + sd * 5 * u, y + 0.5 * u], [x - sd * 12 * u, y + 7 * u]], 4.6 * u);
    for (let i = 0; i < 3; i++) p.stroke([[x + sd * 9 * u, y - 5 * u + i * 5 * u], [x + sd * 15 * u, y - 8 * u + i * 7 * u]], 2 * u);
    p.stroke([[x - sd * 9 * u, -0.38 * a - (sd > 0 ? 0 : 0)], [x + sd * 10 * u, -0.3 * a + jt * u]], 5.5 * u);
  }
  // the red nose (redder), a WOBBLY ZIGZAG mouth, teeth clenched behind it
  p.ell(0, 0.17 * a, 7.4 * u, 6 * u, "#ff1a2a", 2.2 * u); p.dot(-2 * u, 0.14 * a - 1.4 * u, 1.6 * u, rgba(WHITE, 0.9));
  const mz: P2[] = []; for (let i = 0; i <= 10; i++) mz.push([-0.34 * a + i * 0.068 * a, 0.5 * a + (i % 2 ? -1 : 1) * (0.045 + 0.01 * hd) * a + jt * (i % 3 === 0 ? 1 : 0) * u]);
  p.stroke(mz, 4.4 * u);
  // sweat: drops flying off both sides of the brow (two drawings) + a shine bead on the forehead
  // (qa C) kettle WHISTLE lines (yellow, inked) beside the head: not pale-blue shards
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) {
    const an = (-0.55 + 0.42 * i) + (ph ? 0.06 : -0.06), r0 = 1.22 * a + (ph ? 6 : 0), r1 = r0 + 0.26 * a;
    const pts: P2[] = [[sd * r0 * Math.cos(an), r0 * Math.sin(an) - 0.1 * a], [sd * r1 * Math.cos(an), r1 * Math.sin(an) - 0.1 * a]];
    p.stroke(pts, 11 * u, INK); p.stroke(pts, 5.5 * u, "#fff27a");
  }
  drop(p, 0.32 * a, -0.62 * a, 0.2, 0.8);
};
export const redHead = (p: Pen, s: RedHeadS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, H = RED_HEAD;
  local(p, H[0], H[1], s.tilt, () => {
    if (s.glowK > 0.01) { glow(p, 0, 0.1 * a, 1.45 * a, "#ffb04a", 0.6 * s.glowK); glow(p, 0, 0.1 * a, 1.15 * a, "#ff5a3a", 0.35 * s.glowK); }   // (qa B) a lamp halo
    const hot = cl01((s.ears - 0.6) / 0.4);
    for (const sd of [-1, 1]) redEar(p, sd, a, skin, s.ears, 0.6 * hot);
    if (s.blow > 0.01) for (const sd of [-1, 1]) p.ell(sd * (0.7 + 0.14 * s.blow) * a, 0.36 * a, 0.28 * a * s.blow, 0.26 * a * s.blow, mix(skin, FLUSH_RED, 0.25 * s.flush), 5);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    flushFill(p, hp, a, s.flush);
    // the blush discs: the screen-right one IS the portal disc (fx_port), the left one its mirror
    const ck = cl01((s.flush - 0.04) * 1.7);
    if (ck > 0.01) p.clip(hp, () => { drawCheekFace(p.g, CHEEK_OFF[0], CHEEK_OFF[1], CHEEK_R, { k: ck }); drawCheekFace(p.g, -CHEEK_OFF[0], CHEEK_OFF[1], CHEEK_R, { k: ck }); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, skin, s.lid, { nose: "#ff5a4a", shift: s.shift, noBlush: true, skipMouth: s.blow > 0.5 });
    if (s.blow > 0.5) {
      // the recorder's beak between his lips (the rest of it is on the body card, below the chin)
      p.clip(hp, () => local(p, 3, 0.47 * a, -0.09, () => { p.poly([[-12, -8], [12, -8], [14, 160], [-14, 160]], REC, 4.5); p.poly(rrect(-5, 14, 5, 24, 2), INK, 0); }));
      p.stroke(thru([-20, 0.45 * a], [0, 0.42 * a], [20, 0.45 * a], 6), 4.5);
    }
    if (s.sweat > 0.05) drop(p, -0.86 * a, -0.5 * a + (s.ph ? 3 : 0), -0.3, 0.9 * s.sweat + 0.3);
    hairCap(p, a, lt);
    // (qa B) "HARDER" (701): a 5 % squash-stretch POP of the meme head (stretches UP + out from the neck: never shows the face under it)
    const pop = Math.sin(Math.PI * cl01(s.harder)) * (s.meme > 0.5 ? 1 : 0);
    if (s.meme > 0.004) alpha(p, s.meme, () => local(p, 0, 0.6 * a, 0, () => local(p, 0, -0.6 * a, 0, () => { tomato(p, hp, a, s); hairCap(p, a, lt); }), 1 + 0.05 * pop, 1 + 0.04 * pop));
  });
  p.ol = olS;
};
/** a little lightning crackle (fx-style) for the head: unused placeholder kept for API symmetry */
export const crackle = (p: Pen, a0: P2, b0: P2, seed: number) => { const z = zig(a0, b0, 4, 10, seed); p.stroke(z, 12, INK); p.stroke(z, 5, "#fff27a"); };
