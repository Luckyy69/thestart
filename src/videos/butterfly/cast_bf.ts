// OWNER: cast. BEAN for "Gut Texts": the channel's BEAN (cast_hb's head, the striped tee, joggers, sneakers) dressed for TALENT-SHOW
// night: a little red BOW TIE on a white collar + a sparkly gold STAR BADGE (no headset). Everything in BEAN units (1 unit = SU *
// BEAN_SC m; x 300 = his centre line; y 975 = his SOLES):
//   bfStand   standing, front (shots 1, 7, 11): legs, sneakers, joggers (+ the phone's top peeking from the screen-right pocket),
//             the tee (a breath lifts the chest), the collar + bow tie + star badge. Arms: cast_hb hArm on the arms card.
//   bfBack    standing / WALKING seen from BEHIND (shot 1 peeking through the curtain; shot 11 walking out into the spotlight): the
//             back of the tee + joggers, heels of the sneakers (a walk cycle tied to distance: one foot lifts, its sole shows).
//   hBack     the BACK of his head (head card): the hair cap seen from behind, ears, the nape, the cowlick.
//   bfCrouch  THE SPRINTER'S CROUCH in PROFILE, facing screen-left (shot 4): k 0..1 drops from a side-on stand into the set
//             position (rear knee down, fingertips on the tape line, bum up, head up, eye on the dock door), the profile head (one
//             big eye, the red nose out front, gritted teeth, the hair cap), legs quiver on frame pairs.
//   hQueasy   THE PEAK MEME head (shot 7 only): PALE GREEN, cheeks PUFFED like a hamster (two drawings), lips pressed shut in a wobbly
//             seam with butterfly wings squeezing out of the corners, SPIRAL eyes (turning on spiral, never a strobe), brows knotted
//             UP, sweat beads, darker green under the eyes; scaled MEME_K about the neck.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, cl01, lerp, limb, tapered, starPts, ellPts } from "./cast_kit";
import { SKIN_B, B_A, UP_HEAD, leg, sneaker, torso, hairCap, ear, JOG, JOG_DK, TEE, TEE_DK, STRIPE, HAIR, SHOE, SOCK_R } from "./cast_bean";
import { SH_R, SH_L, ArmS, hArm, solveArm, L_UP, L_FORE, PALM, EYE_X, EYE_Y, SCLERA } from "./cast_hb";
import { drawEyeFace, drawButterfly } from "./fx_port";

export const BOW = "#e8263a", BOW_DK = "#a8142a", GOLD = "#ffcf3a", GOLD_DK = "#e09a1a";
/** the bow tie's centre (standing, units): just below the chin, on the collar */
export const BOW_AT: P2 = [300, 474];
/** the star badge (standing, units) */
export const STAR_AT: P2 = [246, 548];
/** the front jogger pocket (screen-LEFT hip: his right hand reaches it) where the phone lives (units: the slit's top centre) */
export const POCKET_AT: P2 = [236, 648];

// ---------------- the talent-show details ----------------
/** a white shirt collar (two points) + the red bow tie (two puffed wings + a knot), centre c */
export const bowTie = (p: Pen, c: P2, k = 1, rot = 0) => local(p, c[0], c[1], rot, () => {
  for (const sd of [-1, 1]) p.poly([[sd * 4, -16], [sd * 44, -12], [sd * 30, 16], [sd * 8, 4]], WHITE, 4);
  for (const sd of [-1, 1]) {
    const w: P2[] = [[sd * 8, -6], ...thru([sd * 14, -14], [sd * 34, -26], [sd * 46, -16], 6), ...thru([sd * 46, -16], [sd * 52, 2], [sd * 46, 18], 5).slice(1), ...thru([sd * 46, 18], [sd * 30, 24], [sd * 12, 12], 6).slice(1), [sd * 8, 6]];
    p.poly(w, BOW, 4.5);
    p.stroke(thru([sd * 16, -6], [sd * 28, -4], [sd * 38, -10], 5), 3, rgba(BOW_DK, 0.8));
    p.stroke(thru([sd * 16, 6], [sd * 28, 6], [sd * 38, 12], 5), 3, rgba(BOW_DK, 0.8));
    p.ell(sd * 34, -14, 6, 3, rgba(WHITE, 0.6), 0);
  }
  p.poly(rrect(-11, -12, 11, 12, 5), BOW_DK, 4);
  p.ell(-3, -5, 4, 2.5, rgba(WHITE, 0.5), 0);
}, k);
/** the gold talent-show star badge (a little rosette ribbon behind it), centre c; ph = its glint drawing */
export const starBadge = (p: Pen, c: P2, ph: number, k = 1) => local(p, c[0], c[1], -0.12, () => {
  for (const sd of [-1, 1]) p.poly([[sd * 6, 10], [sd * 18, 46], [sd * 9, 40], [sd * 2, 50], [sd * -2, 12]], sd < 0 ? "#3a7aff" : "#ff4a6a", 3);
  p.poly(starPts(0, 0, 30, 5, 0.47), GOLD, 4);
  p.clip(starPts(0, 0, 30, 5, 0.47), () => { p.poly([[0, 0], [40, 10], [40, 40], [-40, 40], [-40, 10]], rgba(GOLD_DK, 0.55), 0); });
  p.poly(starPts(0, 1, 13, 5, 0.47), rgba("#fff6c0", 0.9), 0);
  // a 4-point glint that hops between two spots (frame pairs)
  const gp: P2 = ph ? [-22, -24] : [24, -16];
  p.poly(starPts(gp[0], gp[1], 11, 4, 0.22, 0), WHITE, 2.5);
}, k);

// ---------------- standing, front ----------------
export type StandS = { lt: number; ph: number; breath: number; pocket: number; buzz: number };
/** legs + sneakers + joggers (shared by the front + meme poses) */
const frontLegs = (p: Pen) => {
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, 662], knee: P2 = [300 + sd * 46, 806], foot: P2 = [300 + sd * 44, 950];
    leg(p, [hip, knee, foot], 64);
    sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, 0);
  }
  p.ell(300, 650, 98, 46, JOG, 5);
  p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
};
/** the phone's dark top peeking out of the front pocket (+ the pocket slit); buzz = a frame-pair jiggle */
export const pocketPhone = (p: Pen, buzz: number, show: number) => {
  const [x, y] = POCKET_AT;
  if (show > 0.5) local(p, x + (buzz ? -3 : 0), y - 18 + (buzz ? -3 : 0), -0.18 + (buzz ? -0.06 : 0), () => { p.poly(rrect(-20, -26, 20, 30, 8), "#3a3450", 4); p.stroke([[-10, -20], [10, -20]], 3, "#14121c"); });
  p.stroke(thru([x - 26, y - 4], [x, y + 4], [x + 24, y - 2], 8), 5, JOG_DK);
};
export const bfStand = (p: Pen, s: StandS) => {
  const olS = p.ol; p.ol = 5; const H = UP_HEAD, b = cl01(s.breath);
  frontLegs(p);
  pocketPhone(p, s.buzz, s.pocket);
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A - 8 * b, H[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  torso(p, [300, 540 - 9 * b], 100 + 6 * b, 112 + 7 * b, s.lt, 0);
  bowTie(p, [BOW_AT[0], BOW_AT[1] - 10 * b]);
  starBadge(p, [STAR_AT[0], STAR_AT[1] - 9 * b], s.ph);
  p.ol = olS;
};

// ---------------- from BEHIND ----------------
export type BackS = { lt: number; ph: number; stride: number; strideK: number; pocket: number; buzz: number };
/** a sneaker seen from behind: the heel cup + the sole edge; lift 0..1 shows the sole (the foot peeling off the floor) */
const heel = (p: Pen, c: P2, lift: number) => local(p, c[0], c[1], 0, () => {
  p.poly(rrect(-34, -40, 34, 6, 16), SHOE, 5);
  p.poly(rrect(-36, -6, 36, 10, 6), WHITE, 4.5);
  if (lift > 0.05) { p.poly(rrect(-32, -4 - 30 * lift, 32, 10, 10), "#d8dce8", 4.5); for (let i = 0; i < 3; i++) p.stroke([[-20, 2 - 22 * lift + i * 8 * lift], [20, 2 - 22 * lift + i * 8 * lift]], 3, rgba(INK, 0.35)); }
  p.ell(0, -44, 20, 9, SOCK_R, 4);
  p.stroke([[0, -38], [0, -14]], 4, rgba(WHITE, 0.7));
});
export const bfBack = (p: Pen, s: BackS) => {
  const olS = p.ol; p.ol = 5; const H = UP_HEAD;
  const sw = Math.sin(s.stride * Math.PI * 2) * s.strideK;
  for (const sd of [-1, 1]) {
    // a walk from behind: the lifting foot rises, its knee bends out a touch, its sole shows
    const lift = Math.max(0, sd < 0 ? sw : -sw);
    const hip: P2 = [300 + sd * 38, 662], knee: P2 = [300 + sd * (46 + 6 * lift), 806 - 22 * lift], foot: P2 = [300 + sd * 44, 950 - 50 * lift];
    leg(p, [hip, knee, foot], 64);
    heel(p, [foot[0], foot[1] + 22], lift);
  }
  p.ell(300, 650, 98, 46, JOG, 5);
  // the back pocket seams
  for (const sd of [-1, 1]) p.poly(rrect(300 + sd * 52 - 26, 650, 300 + sd * 52 + 26, 690, 8), mul(JOG, [0.92, 0.92, 0.95]), 3.5);
  if (s.pocket > 0.5) local(p, 352 + (s.buzz ? 3 : 0), 640 + (s.buzz ? -3 : 0), 0.08, () => { p.poly(rrect(-18, -22, 18, 26, 8), "#3a3450", 4); });
  p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 470, 14), SKIN_B, 4.5);
  // the back of the tee: stripes, no pocket logo; the collar's back band
  const pts = blobPts(300, 540, { a: 100, b: 112, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60);
  p.shadedFill(pts, TEE, TEE_DK, s.lt, 100, 0.4);
  p.clip(pts, () => { for (let i = 0; i < 6; i++) { const y = 540 - 0.7 * 112 + i * 0.3 * 112; p.poly(rrect(100, y, 500, y + 0.12 * 112, 2), rgba(STRIPE, 0.9), 0); } p.stroke(thru([250, 450], [300, 600], [262, 640], 10), 3, rgba(TEE_DK, 0.35)); });
  p.inkRing(pts, 5, thickAngle(s.lt), 0.4);
  p.poly([...thru([250, 448], [300, 462], [350, 448], 8), [346, 462], ...thru([346, 462], [300, 476], [254, 462], 8).slice(1)], WHITE, 4);
  p.ol = olS;
};
/** the BACK of BEAN's head at H (head card units) */
export const hBack = (p: Pen, H: P2, lt: number) => {
  const olS = p.ol; p.ol = 5; const a = B_A;
  local(p, H[0], H[1], 0, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, SKIN_B);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a, 0.4);
    // the hair covers the back of the head down to a jagged nape line
    p.clip(hp, () => {
      const hair: P2[] = [[-1.2 * a, -1.3 * a], [1.2 * a, -1.3 * a], [1.2 * a, 0.2 * a]];
      for (let i = 0; i <= 10; i++) { const u = i / 10, x = (1.1 - 2.2 * u) * a; hair.push([x, (0.36 + 0.14 * Math.sin(u * Math.PI) + (i % 2 ? 0.07 : -0.02)) * a]); }
      hair.push([-1.2 * a, 0.2 * a]);
      p.gradFill(hair, HAIR, mul(HAIR, [0.62, 0.6, 0.74]), lt, 0.3); p.poly(hair, null, 4);
      // the crown whorl + a few strands
      p.arc(0.05 * a, -0.42 * a, 0.16 * a, 0.12 * a, 200, 560, 4, rgba("#3a2012", 0.8));
      for (const [x0, y0, x1, y1] of [[-0.5, -0.2, -0.7, 0.2], [0.4, -0.1, 0.62, 0.22], [-0.1, 0.0, -0.18, 0.32], [0.2, -0.6, 0.5, -0.4]] as const) p.stroke(thru([x0 * a, y0 * a], [(x0 + x1) / 2 * a + 6, (y0 + y1) / 2 * a], [x1 * a, y1 * a], 6), 3.5, rgba("#3a2012", 0.6));
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    p.poly([[-0.1 * a, -1.0 * a], [-0.26 * a, -1.32 * a], [0.06 * a, -1.04 * a]], HAIR, 4.5);
    p.poly([[0.08 * a, -1.02 * a], [0.22 * a, -1.26 * a], [0.24 * a, -0.98 * a]], HAIR, 4.5);
  });
  p.ol = olS;
};

// ---------------- THE SPRINTER'S CROUCH (profile, facing screen-left) ----------------
export type CrouchS = { lt: number; k: number; quiver: number; look: P2; ph: number; sweat: number; grit: number };
type Pose = { head: P2; S: P2; Hp: P2; pn: P2; pf: P2; kf: P2; af: P2; kr: P2; ar: P2; fr: P2; frRot: number };
const STAND_P: Pose = { head: [306, 342], S: [300, 472], Hp: [300, 652], pn: [292, 694], pf: [312, 690], kf: [296, 806], af: [292, 932], kr: [306, 806], ar: [308, 932], fr: [300, 972], frRot: 0 };
const CROUCH_P: Pose = { head: [168, 588], S: [205, 716], Hp: [392, 664], pn: [168, 908], pf: [196, 904], kf: [270, 790], af: [292, 930], kr: [446, 938], ar: [520, 922], fr: [512, 958], frRot: -0.85 };
const mixPose = (A: Pose, B: Pose, k: number): Pose => {
  const o = {} as Pose;
  for (const key of Object.keys(A) as (keyof Pose)[]) { const a = A[key], b = B[key]; (o as Record<string, unknown>)[key] = typeof a === "number" ? lerp(a, b as number, k) : mixP(a as P2, b as P2, k); }
  return o;
};
/** the profile head (facing screen-left) at H */
const hProfile = (p: Pen, H: P2, s: CrouchS) => {
  const a = B_A, lt = s.lt, g = p.g;
  local(p, H[0], H[1], 0.04, () => {
    const hp = blobPts(0, 0, { a: a * 0.98, b: a * 0.94, nTop: 1.9, nBot: 2.4, egg: -0.06, asym: -0.06, rot: 0, noise: 0.008, seed: 23 });
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      glow(p, -0.55 * a, 0.36 * a, 0.24 * a, "#ff7a8a", 0.35 + 0.25 * s.grit);
      // the hair: over the crown and down the back to the nape
      const hair: P2[] = [[-0.62 * a, -1.2 * a], [1.3 * a, -1.2 * a], [1.3 * a, 0.5 * a], [0.62 * a, 0.42 * a], ...thru([0.62 * a, 0.42 * a], [0.5 * a, 0.0], [0.42 * a, -0.3 * a], 6).slice(1),
        [0.2 * a, -0.42 * a], [0.02 * a, -0.5 * a], [-0.14 * a, -0.4 * a], [-0.3 * a, -0.56 * a], [-0.46 * a, -0.48 * a], [-0.62 * a, -0.66 * a], [-0.8 * a, -0.56 * a]];
      p.gradFill(hair, HAIR, mul(HAIR, [0.62, 0.6, 0.74]), lt, 0.3); p.poly(hair, null, 4);
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // tufts on top (blown back by the lean)
    p.poly([[0.02 * a, -0.96 * a], [0.28 * a, -1.26 * a], [0.22 * a, -0.92 * a]], HAIR, 4.5);
    p.poly([[0.3 * a, -0.92 * a], [0.56 * a, -1.12 * a], [0.48 * a, -0.82 * a]], HAIR, 4.5);
    // the ear
    p.ell(0.3 * a, 0.06 * a, 0.17 * a, 0.23 * a, SKIN_B, 4.5);
    p.arc(0.3 * a, 0.06 * a, 0.08 * a, 0.12 * a, 120, 300, 3.5, rgba(INK, 0.55));
    // the ONE big eye (screen-left side of the face), the brow slammed down in focus
    drawEyeFace(g, -0.5 * a, -0.08 * a, 12.5, { look: s.look, sclera: [21, 26], top: 0.12, bot: 0.08, skin: SKIN_B, ink: 4.2, pupil: 0.42 });
    tapered(p, [-0.28 * a, -0.42 * a], [-0.74 * a, -0.36 * a], 12, 7, INK);
    // the red nose, out front past the outline
    p.ell(-1.0 * a, 0.16 * a, 16, 13, "#ff5a4a", 4.5);
    p.ell(-1.04 * a, 0.12 * a, 5, 3.2, rgba(WHITE, 0.85), 0);
    // the gritted teeth (profile: a short bar of teeth)
    const m: P2[] = [[-0.86 * a, 0.42 * a], [-0.5 * a, 0.4 * a], [-0.46 * a, 0.52 * a], [-0.84 * a, 0.56 * a]];
    p.poly(m, WHITE, 4.5);
    p.stroke([[-0.86 * a, 0.48 * a], [-0.48 * a, 0.46 * a]], 2.5, INK);
    for (let i = 1; i < 4; i++) p.stroke([[-0.86 * a + i * 0.1 * a, 0.41 * a], [-0.86 * a + i * 0.1 * a, 0.55 * a]], 2.2, INK);
    if (s.sweat > 0.05) local(p, -0.1 * a + (s.ph ? 4 : 0), -0.74 * a - (s.ph ? 4 : 0), 0.4, () => p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5), 0.7 + 0.3 * s.sweat);
  });
};
/** a profile torso (the tee: stripes round the body) between the shoulder S and the hip Hp */
const profTorso = (p: Pen, S: P2, Hp: P2, lt: number) => {
  const c = mixP(S, Hp, 0.46), an = Math.atan2(Hp[1] - S[1], Hp[0] - S[0]), L = Math.hypot(Hp[0] - S[0], Hp[1] - S[1]);
  const pts = blobPts(0, 0, { a: L * 0.62 + 20, b: 86, nTop: 2.3, nBot: 2.6, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 33 }, 60);
  local(p, c[0], c[1], an, () => {
    p.shadedFill(pts, TEE, TEE_DK, lt - an, 90, 0.4);
    p.clip(pts, () => { for (let i = 0; i < 6; i++) { const x = -L * 0.62 + i * 0.24 * L; p.poly(rrect(x, -200, x + 0.1 * L, 200, 2), rgba(STRIPE, 0.9), 0); } });
    p.inkRing(pts, 5, thickAngle(lt - an), 0.4);
  });
};
export const bfCrouch = (p: Pen, s: CrouchS) => {
  const olS = p.ol; p.ol = 5;
  const P = mixPose(STAND_P, CROUCH_P, cl01(s.k)), q = s.quiver ? 1 : -1, qk = s.k > 0.9 ? 1 : 0;
  const kf: P2 = [P.kf[0] + 4 * q * qk, P.kf[1] - 2 * q * qk], kr: P2 = [P.kr[0] - 3 * q * qk, P.kr[1]];
  const dk = (c: string) => mul(c, [0.82, 0.8, 0.88]);
  // ---- far side (drawn darker, behind): the far arm + the front leg ----
  const farArm = (sh: P2, gp: P2) => { const e = solveArm(sh, gp, -1); limb(p, [sh, e.el, mixP(e.el, e.gp, 0.72)], dk(SKIN_B), 36, 5); hand(p, e.el, e.gp, dk(SKIN_B)); };
  const hand = (pp: Pen, el: P2, gp: P2, skin: string) => {
    // fingertips TENTED on the tape line: a small palm + four short fingers down to the boards
    const an = Math.atan2(gp[0] - el[0], -(gp[1] - el[1]));
    local(pp, gp[0], gp[1], an, () => {
      for (let i = 0; i < 4; i++) { const x = -18 + i * 12; pp.stroke([[x, -6], [x - 6, 34]], 13, INK); pp.stroke([[x, -6], [x - 6, 34]], 7, skin); }
      pp.ell(0, -8, 26, 22, skin, 4.5);
    });
  };
  farArm([P.S[0] + 18, P.S[1] - 6], P.pf);
  leg(p, [[P.Hp[0] - 10, P.Hp[1] + 6], kf, P.af], 62);
  sneaker(p, [P.af[0] - 14, 972], -1, 0);
  // ---- the body: joggers seat, the tee torso, the neck ----
  p.ell(P.Hp[0], P.Hp[1] + 4, 74, 62, JOG, 5);
  const nk = mixP(P.S, P.head, 0.45);
  limb(p, [P.S, nk], SKIN_B, 50, 4.5);
  profTorso(p, P.S, P.Hp, s.lt);
  // the bow tie (side-on: a smaller bow at the throat) + the star badge on the chest
  bowTie(p, [P.S[0] - 22 + 14 * (1 - s.k), P.S[1] - 26], 0.6, 0.3 * s.k);
  starBadge(p, [P.S[0] + 40 + 10 * (1 - s.k), P.S[1] + 50 - 20 * (1 - s.k)], s.ph, 0.75);
  // ---- near side: the rear leg (knee down on the boards, toes on the floor) + the near arm ----
  leg(p, [[P.Hp[0] + 6, P.Hp[1] + 4], kr, P.ar], 64);
  if (s.k > 0.6) p.ell(kr[0], kr[1] + 18, 34, 22, JOG, 4.5);
  sneaker(p, P.fr, -1, P.frRot);
  const e = solveArm(P.S, P.pn, -1);
  limb(p, [P.S, e.el, mixP(e.el, e.gp, 0.72)], SKIN_B, 38, 5);
  const sv = mixP(P.S, e.el, 0.5);
  limb(p, [P.S, sv], TEE, 56, 5);
  p.stroke([mixP(P.S, sv, 0.4), mixP(P.S, sv, 0.6)], 54, rgba(STRIPE, 0.9));
  hand(p, e.el, e.gp, SKIN_B);
  // ---- the head (on top) ----
  hProfile(p, P.head, s);
  p.ol = olS;
};
/** the crouch's head centre (units) at k (fx: sweat flicks, the eye-dart ticks) */
export const crouchHead = (k: number): P2 => mixP(STAND_P.head, CROUCH_P.head, cl01(k));

// ---------------- THE PEAK: the QUEASY meme head ----------------
export const MEME_K = 0.95;
/** the meme head scales about this neck point (units) */
export const MEME_N: P2 = [300, 452];
const MEME_SKIN = "#cdefb2", MEME_SH = "#8fc27c", MEME_DK = "#6f9e5e";
export type QueasyS = { lt: number; wob: number; puff: number; spiral: number; ph: number };
/** a head-local point of the meme head -> BEAN units */
export const memeU = (x: number, y: number): P2 => [MEME_N[0] + MEME_K * (UP_HEAD[0] + x - MEME_N[0]), MEME_N[1] + MEME_K * (UP_HEAD[1] + y - MEME_N[1])];
/** the mouth corners (head-local) */
export const MEME_MOUTH = (sd: number): P2 => [sd * 0.42 * B_A, 0.52 * B_A];
const spiral = (p: Pen, x: number, y: number, R: number, ph: number, dir: number) => {
  const pts: P2[] = [], turns = 3.2, n = 70;
  for (let i = 0; i <= n; i++) { const u = i / n, th = dir * (u * turns * Math.PI * 2 + ph * Math.PI * 2), r = R * u; pts.push([x + Math.cos(th) * r, y + Math.sin(th) * r]); }
  p.stroke(pts, 5.5, INK);
};
export const hQueasy = (p: Pen, s: QueasyS) => {
  const olS = p.ol; p.ol = 5.5; const a = B_A, lt = s.lt, H = UP_HEAD, pf = 0.86 + 0.14 * s.puff;
  const g = p.g;
  g.save(); g.translate(MEME_N[0], MEME_N[1]); g.scale(MEME_K, MEME_K); g.translate(H[0] - MEME_N[0], H[1] - MEME_N[1]);
  {
    // ears (green-tinged)
    for (const sd of [-1, 1]) local(p, sd * 1.0 * a, 0.02 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.23 * a, MEME_SKIN, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55)); });
    // the head with HAMSTER cheeks bulging out low on both sides
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => { const v = y / a, bul = 1 + 0.26 * pf * Math.exp(-(((v - 0.42) / 0.3) ** 2)); return [x * bul, y > 0 ? y * (1 + 0.08 * pf) : y] as P2; });
    p.shadedFill(hp, MEME_SKIN, MEME_SH, lt, a, 0.4);
    p.clip(hp, () => {
      // sicker toward the jaw, a cool sheen on the forehead
      glow(p, 0, 0.75 * a, 1.0 * a, "#8ccf6e", 0.55);
      glow(p, 0, -0.7 * a, 0.7 * a, "#f0fff0", 0.35);
      // dark green rings under the eyes
      for (const sd of [-1, 1]) p.ell(sd * 0.4 * a, 0.12 * a, 0.3 * a, 0.12 * a, rgba(MEME_DK, 0.45), 0);
      // the puffed cheeks: round shiny balloons with a sickly blush
      for (const sd of [-1, 1]) { glow(p, sd * 0.78 * a, 0.42 * a, 0.36 * a * pf, "#ff9a9a", 0.32); p.ell(sd * 0.86 * a, 0.28 * a, 0.12 * a, 0.07 * a, rgba(WHITE, 0.75), 0); }
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    // the cheek bulge creases (two drawings: the puff in/out)
    for (const sd of [-1, 1]) p.arc(sd * 0.6 * a, 0.5 * a, 0.2 * a * pf, 0.22 * a, sd < 0 ? 110 : -110, sd < 0 ? 200 : -20, 4, rgba(INK, 0.6));
    // SPIRAL eyes: big whites, hypno spirals turning opposite ways
    for (const sd of [-1, 1]) {
      const ex = sd * 0.4 * a, ey = -0.14 * a, R = 0.27 * a;
      p.ell(ex, ey, R, R * 1.08, WHITE, 5.5);
      spiral(p, ex, ey, R * 0.82, s.spiral, sd);
      p.arc(ex, ey + R * 1.1, R * 0.8, R * 0.26, 20, 160, 4, rgba(MEME_DK, 0.9));
    }
    // brows knotted UP (worried), wavy
    for (const sd of [-1, 1]) { const b0: P2 = [sd * 0.14 * a, -0.62 * a - (s.puff ? 4 : 0)], b1: P2 = [sd * 0.66 * a, -0.48 * a]; tapered(p, b0, b1, 13, 7, INK); }
    // the red nose (a touch smaller, a green shadow under it)
    p.ell(0, 0.2 * a, 0.12 * a, 0.05 * a, rgba(MEME_DK, 0.5), 0);
    p.ell(0, 0.14 * a, 15, 12, "#ff5a4a", 4.5); p.ell(-4.5, 0.14 * a - 4.5, 4.8, 3.2, rgba(WHITE, 0.85), 0);
    // the lips PRESSED shut: a fat puckered seam that wobbles (two drawings) ...
    const mw = 0.42 * a, my = 0.52 * a, wob = s.ph ? 1 : -1;
    const lip: P2[] = [];
    for (let i = 0; i <= 16; i++) { const u = i / 16, x = -mw + 2 * mw * u; lip.push([x, my - 0.09 * a * Math.sin(u * Math.PI) + 3 * wob * Math.sin(u * Math.PI * 4)]); }
    for (let i = 16; i >= 0; i--) { const u = i / 16, x = -mw + 2 * mw * u; lip.push([x, my + 0.1 * a * Math.sin(u * Math.PI) + 3 * wob * Math.sin(u * Math.PI * 4 + 1)]); }
    p.poly(lip, "#e8a0a0", 4.5);
    const seam: P2[] = []; for (let i = 0; i <= 16; i++) { const u = i / 16; seam.push([-mw + 2 * mw * u, my + 5 * wob * Math.sin(u * Math.PI * 3 + 0.5) + 4 * Math.sin(u * Math.PI)]); }
    p.stroke(seam, 5, INK);
    // ... with butterfly WINGS squeezing out of both corners (flapping on frame pairs)
    for (const sd of [-1, 1]) { const c = MEME_MOUTH(sd); drawButterfly(g, c[0] + sd * 14, c[1] - 4, 0.32 * a, sd * 1.25, s.ph ? 1 : 0.4, sd < 0 ? 1 : 2); }
    // sweat beads (two drawings)
    for (const [x, y, r] of (s.ph ? [[-0.92, -0.5, -0.3], [0.86, -0.62, 0.3]] : [[-0.98, -0.42, -0.3], [0.92, -0.55, 0.3]]) as [number, number, number][])
      local(p, x * a, y * a, r, () => p.poly([[0, -20], [10, 3], [0, 13], [-10, 3]], "#bfe8ff", 3.5));
    hairCap(p, a, lt);
  }
  g.restore();
  p.ol = olS;
};
void SH_R; void SH_L; void L_UP; void L_FORE; void PALM; void EYE_X; void EYE_Y; void SCLERA; void alpha; void ellPts; void limb;
export type { ArmS };
export { hArm };
