// OWNER: agent c (cast + fx). Every CHARACTER card for "Two Noses" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, crossAt, knowAt, memeAt, endAt, mapAt, trustAt, stoaAt, rubAt, beanSoles) + body (mapBoardAt, reportAt, noteAt).
// Expressions land 0-3 frames before their word.
// ===================== THE LIMB LAW + THE HAND LAW =====================
//   ONE limb renderer (cast_rl_limb rlArm: the striped-tee sleeve cap, a continuous bare arm, one skin, one ink weight; BOTH forearms always
//   drawn) + ONE finger-level hand (cast_tn_hand tnHand: palm, thumb, four separate 3-joint fingers with nails, 3D-posed + depth-sorted) for
//   EVERY hand of every character (the map-reader + the philosopher use the same renderer in their own skin + sleeves: cast_tn_chars).
//   Arms are 2-bone IK in 3D at the contract lengths (cast_tn_kit arm3); hands are placed EXACTLY on contract points (armOnto: a hand-local
//   point, e.g. THE GAP of the crossed fingertips, lands on noseAt); blends re-solve the IK + blend angles on the SHORTEST path (mixArmS).
//   Pointing / crossing / rubbing / snatching hands are drawn on the TOP layer (over the head), never behind it.
// BEAN (the ruler BEAN: cast_rl_bean rlBean + rlHead, IDENTICAL in every shot; his noses: cast_tn_head):
//   1 HOOK = frame 0 = THE LOOP's landing: JAZZ HANDS (palms to the lens, splayed, beside his head), TWO RED NOSES (his own + the clip-on
//     clown nose on its black elastic, side by side under his eyes), a huge grin; the shimmy (13), the double BOING (20-32), the SNATCH
//     (his left hand pulls the clown nose off 40-46: it stays in his fist at his hip, his own nose springs back to the middle), THE POINT
//     (47-53: the index at the lens, foreshortened, the top layer, below his chin).
//   2 THE CROSS INSERT (70-196, CROSS_L, back of the right hand to the lens): rise, V, the middle wiggle, THE CROSS (middle IN FRONT of the
//     index), held; eyes shut + smug (160-188); THE RUB (the GAP of the crossed fingertips cradles his nose, rubbing on crossAt.rub), the
//     pause (tongue out, concentrating), THE JOLT (361), THE PEEK (389-395: his left eye cracks open at the ghost nose, baffled).
//   5 KNOW IT: "IT'S ONE NOSE" in his left fist beside him + the crossed-finger rub + the knowing nod + the doubt.
//   6 THE MEME: the deadpan mugshot (two identical noses, the "1 NOSE?" placard in both hands, the slow blink, THE SIREN NOSES, one brow).
//   8 FOLLOW: the FOLLOW sign in his left fist, a thumbs-up; THE LOOP: the sign retracts into his fist (1056-1063), the clown nose from his
//     hip pocket (left hand, its own side: never across his face) SNAPPED back on (1066-1072), JAZZ HANDS = frame 0.
// CARDS: window cards (cast_tn_kit windowed: sharp inserts, thinner ink in close-ups). Keys start "bean" for BEAN and encode all draw
// state. Characters never receive sun shadows.
import { Stage, CamInfo, lidAt, q, prepStage, SU } from "../bridge/cast";
import {
  HOME, V3, FPS, hookAt, endAt, crossAt, knowAt, memeAt, inGarden, beanSoles, loopF, GLINT_P, CROSS_L, BOOTH, PLACARD_L, PLACARD_W, PLACARD_H,
} from "./story";
import { camB, Card, cardOf, unitW, worldU, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS } from "./cast_nb";
import { BEAN_SC as BEAN_SC_L, UM, mU, V3u, LegS, handP, mixHand, solveLeg, PALM_C, tipOf, palmOf, handAng } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP, SIGN_WU, SIGN_HU } from "./cast_rl_bean";
import { tnHandP, crossPose, tnGap, tnTip, HANDS, RUB_HA, rubTarget, rubHand } from "./cast_tn_hand";
import { NoseSpec, NOSE0, NOSE_RU, CLOWN_RU, PAIR_OWN, PAIR_CLOWN, TWIN_L, TWIN_R, GHOST_AT } from "./cast_tn_head";
import { ONE_W, ONE_H } from "./cast_tn_props";
import {
  F, fkey, at, sm, ramp, env, springBack, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB, rotH,
} from "./cast_tn_kit";
import { readerAt, READER_SC, philAt, PHIL_SC, readerCards, philCards, readerHeadW, philHeadW, readerHandW, philHandW } from "./cast_tn_chars";

export { readerAt, READER_SC, philAt, PHIL_SC };
/** BEAN: beanAt(id, t) = his SOLES (= story beanSoles); BEAN_SC his card scale */
export const BEAN_SC = BEAN_SC_L;
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "reader" | "phil";

/** blinks keyed on loopF; faded out 1066-1072 + held open to 1088 so THE LOOP's last frame (1087) matches frame 0 (no blink across the wrap) */
const blinkAt = (f: number, i: number) => { const lf = loopF(f), w = lf < 1066 ? 1 : 1 - Math.min(1, (lf - 1066) / 6); return q(lidAt(lf / FPS, i) * w, 2); };
const FIST_C = 23;
const wristFor = (c: P2, ha: number, dist: number, z = 0): V3u => [c[0] - Math.sin(ha) * dist, c[1] + Math.cos(ha) * dist, z];
const standLegs = (pelvis: P2, spread = 0.11): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, sway = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.07 * UM + sway, S[1] + 0.47 * UM, 0.03 * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 });
const head0 = (lt: number, f: number, i = 3): NbHeadS => { const h = headDefaultsNB(lt, Math.floor(f / 2) % 2); h.top = blinkAt(f, i); h.mouth = "grin"; return h; };
/** (QA fix A4) while the two big noses are on: the grin drops below them and grows (frame 0 == 1087: k 1 at both) */
const pairMouth = (h: NbHeadS, k: number) => { h.mouthDy = 16 * k; h.mouthS = 1 + 0.22 * k; };
/** the hook's face (frame 0 == 1088) */
const hookFace = (h: NbHeadS) => { h.mouth = "grin"; h.brow = [-8, -10]; h.look = [0, 0]; h.browAsym = 0; };

// ======================================================================================================================
// JAZZ HANDS (the hook + the loop): k -0.1 dip .. 1 .. 1.06 overshoot; sway = the slow loop rock (loopF), shim = the shimmy on "two"
// ======================================================================================================================
const jazzArm = (J: Proj, S: P2, sd: -1 | 1, k: number, sway: number, shim: number): ArmX => {
  const ov = Math.max(0, k - 1) / 0.06;
  const W: V3u = [S[0] + sd * (0.268 + 0.01 * ov) * UM + 0.008 * UM * sway, S[1] - (0.118 + 0.035 * ov) * UM, 0.07 * UM];
  return arm3(J, S, W, [sd, 0.75, -0.2], handP("splay", sd, true), { ha: sd * (0.34 + 0.06 * ov) + 0.07 * sway + sd * 0.32 * shim });
};
type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; noses: NoseSpec; signC?: P2; extra: P2[] };
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);

/** the base hook / loop body: jazz arms blended in by jz, the sway, the dip */
const hookBody = (J: Proj, jz: number, f: number, lt: number) => {
  const sway = cl01(jz) * Math.sin((loopF(f) / GLINT_P) * Math.PI * 2), dip = Math.max(0, -jz) / 0.1;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.03 * UM * dip], lean = 0.022 * sway;
  const B = bodyPts(pelvis, lean), [lr, ll] = standLegs(pelvis);
  const k = cl01(jz);
  const armR = mixArmS(restArm(J, B.shR, -1), jazzArm(J, B.shR, -1, jz, sway, 0), sm(k)), armL = mixArmS(restArm(J, B.shL, 1), jazzArm(J, B.shL, 1, jz, sway, 0), sm(k));
  const h = head0(lt, f); hookFace(h);
  return { pelvis, lean, B, lr, ll, armR, armL, h, sway };
};

// ======================================================================================================================
// THE RUB: the crossed right hand whose fingertip GAP cradles the nose (centre Nc, card units), rubbing by `rub`
// ======================================================================================================================
const RUB_Z = 0.085;
/** (QA fix A1) the crossed pair comes in diagonally from the screen-left: its tip GAP on the front / top of the nose ball (cast_tn_hand
 *  rubTarget); low = 0..1 the same hand parked low under his chin (the raise route: up from below, never sideways across his eyes) */
const rubArm = (J: Proj, S: P2, Nc: P2, rub: number, glowMid = 0, low = 0): ArmX => {
  const H = rubHand(tnHandP("crossed", -1, false)), gp = tnGap(H), z = RUB_Z * UM;
  const T = rubTarget(Nc, NOSE_RU * HEAD_K, rub), P: P2 = [T[0] - 0.17 * UM * low, T[1] + 0.12 * UM * low];
  return armOnto(J, S, P, z, gp.c, RUB_HA + 0.25 * low, H, [-0.35, 0.6, 1], { glowMid });
};
/** (CHANNEL-SAFETY fix) the cross-insert hand is TILTED ~30 deg off vertical (fingers toward his nose, screen-right) for the whole insert:
 *  no upright lone digit can ever read, whatever the fingers do */
const CROSS_HA = 0.6;
/** its final X counter-rotated toward the thumb (cast_tn_hand crossPose xl): with the tilt, both legs of the X sit >= 25 deg off vertical */
const CROSS_XL = 0.45;
/** the cross-insert hand: its palm centre ON CROSS_L (world), rising from below by (1 - rise) */
const crossArm = (J: Proj, K: Card, C: V3, S: P2, H: ReturnType<typeof tnHandP>, rise: number, glowMid: number): ArmX => {
  const X = at(HOME, ...CROSS_L), P = worldU(K, X, C), z = J.zOf(X);
  // (the tilt leans the fingers toward his face: the palm sits 2.5 cm further screen-left so the fingertips stay clear of his cheek)
  const Pr: P2 = [P[0] - 0.025 * UM, P[1] + 0.14 * UM * (1 - rise)];
  return armOnto(J, S, Pr, z, [0, -PALM_C], CROSS_HA, H, [-0.3, 1, 0], { glowMid });
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
  let s: RlBeanS, noses: NoseSpec = { own: NOSE0 }, signC: P2 | undefined;
  const extra: P2[] = [];
  const fin = (st: RlBeanS): Plan => {
    const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
    st.noses = noses;
    const pts: P2[] = [Bp.head, [Bp.head[0], Bp.head[1] - 0.36 * UM], [Bp.head[0] - 0.27 * UM, Bp.head[1]], [Bp.head[0] + 0.27 * UM, Bp.head[1]], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 975], ...extra];
    for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], tipOf(A), [A.W[0] + 0.15 * UM, A.W[1]], [A.W[0] - 0.15 * UM, A.W[1]], [A.W[0], A.W[1] - 0.17 * UM]);
    return { K, J, s: st, bb: bbOf(pts, 0.12 * UM), hc, tilt: st.headTilt, noses, signC, extra };
  };
  const base = (pelvis: P2, lean: number, armR: ArmX, armL: ArmX, h: NbHeadS, lr: LegS, ll: LegS): RlBeanS => {
    const B = bodyPts(pelvis, lean);
    return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: lr, legL: ll, armR, armL, layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
  };

  // ---------------- 1 THE HOOK ----------------
  if (id === 1) {
    const Hk = hookAt(id, t), jz = Hk.jazz;
    const hb = hookBody(J, jz, f, lt), B = hb.B;
    // (QA fix B14) his RIGHT jazz hand comes down a beat early (36-43, during the push-in: never cropped at the frame edge), then THE POINT
    let armR = mixArmS(restArm(J, B.shR, -1), jazzArm(J, B.shR, -1, 1, hb.sway, Hk.shimmy), sm(Math.min(jz, 1 - ramp(f, 36, 7))));
    let armL = mixArmS(restArm(J, B.shL, 1), jazzArm(J, B.shL, 1, 1, hb.sway, Hk.shimmy), sm(jz));
    const lean = hb.lean + 0.04 * Hk.shimmy;
    s = base(hb.pelvis, lean, armR, armL, hb.h, hb.lr, hb.ll);
    // the noses: the pair (own + clown) until the snatch (45), then the own nose springs back to the middle
    const pk = f < 45 ? 1 : springBack(f, 45);
    noses = { own: [lerp(NOSE0[0], PAIR_OWN[0], pk), lerp(NOSE0[1], PAIR_OWN[1], pk)], boing: Hk.boing, second: f < 45 ? { at: PAIR_CLOWN, kind: "clown", k: 1, boing: -Hk.boing } : undefined, elastic: f < 45 ? 1 : 0 };
    pairMouth(s.head, f < 45 ? 1 : 1 - ramp(f, 45, 6));
    const Bh = bodyPts(s.pelvis, s.lean), hc: P2 = Bh.head;
    // THE SNATCH: his LEFT hand (screen-right) closes on the clown nose (40-44), pulls it off (45) and lowers it to his hip (45-52)
    const rCl = CLOWN_RU * HEAD_K, ballQ: P2 = [0, -44 - rCl * 0.55];
    if (Hk.reach > 0.001) {
      // (QA fix B14) the fist comes in from the screen-RIGHT (fingers pointing back at his face), so the ball + fist never cover his mouth
      const grab = armOnto(J, Bh.shL, hpt(hc, s.headTilt, PAIR_CLOWN), 0.09 * UM, ballQ, -1.3, mixHand(handP("splay", 1, true), handP("grip", 1, false), sm(Hk.reach)), [1, 0.8, -0.1], { held: f >= 45 ? { kind: "clown", r: rCl, dangle: 1 } : undefined });
      armL = mixArmS(armL, grab, sm(Hk.reach));
      if (Hk.reach > 0.3 && Hk.pull < 0.6) s.layerL = "top";
    }
    if (Hk.pull > 0.001) {
      const hip = armOnto(J, Bh.shL, [s.pelvis[0] + 0.2 * UM, s.pelvis[1] - 0.06 * UM], 0.04 * UM, [0, -FIST_C], -0.35, handP("grip", 1, false), [1, -0.1, -0.5], { held: { kind: "clown", r: rCl, dangle: 1 } });
      armL = mixArmS(armL, hip, sm(Hk.pull));
    }
    // THE POINT at the lens: the same right arm, the wrist forward + down to mid-chest, the index foreshortened at us (top layer)
    const pt = Hk.point;
    if (pt > 0.001) {
      // (QA fix B5) palm down, the index straight AT the lens: the classic foreshortened fingertip (cast_tn_hand "you") over the curled fist
      const u = cl01(pt), Wp: V3u = [Bh.shR[0] + 0.08 * UM, Bh.shR[1] + 0.14 * UM, (0.4 + 0.05 * Math.max(0, pt - 1) / 0.08) * UM];
      armR = mixArmS(armR, arm3(J, Bh.shR, Wp, [-1, 0.35, -0.3], { ...handP("you", -1, true), pt: 1.5, D: 60 }, { ha: -0.1 }), sm(u));
      if (u > 0.3) s.layerR = "top";
      s.head.mouth = u > 0.5 ? "smirk" : "grin"; s.head.browAsym = 7 * u; s.head.brow = [lerp(-8, -3, u), lerp(-10, -5, u)];
    }
    if (Hk.reach > 0.2 && pt < 0.5) { s.head.look = [0.45, 0.15]; s.head.mouth = "ooh"; }
    s.armR = armR; s.armL = armL;
    return fin(s);
  }

  // ---------------- 8 FOLLOW + THE LOOP ----------------
  if (id === 8) {
    const E = endAt(id, t), jz = f >= 1070 ? E.jazz : 0;
    const hb = hookBody(J, jz, f, lt), B = hb.B;
    s = base(hb.pelvis, hb.lean, hb.armR, hb.armL, hb.h, hb.lr, hb.ll);
    const Bh = bodyPts(s.pelvis, s.lean), hc: P2 = Bh.head;
    // the FOLLOW sign IN his left fist: pops from low (999) to beside his head (1011); THE LOOP: lowered + retracted into the fist (1054-1063)
    const sg = E.sign, lowK = ramp(f, 1054, 6), ret = cl01((f - 1056) / 7), kB = 1 - Math.pow(ret, 1.4);
    // (QA-B fix 5/6) the pill rides STRAIGHT above his fist on a visible pole (0.34 m to its centre), right of his shoulder from the first
    // frame of the pop (the arm never covers the F); THE LOOP lowers it straight down (x held), right of his head
    const gx = lerp(lerp(0.5, 0.52, cl01(sg)), 0.46, lowK), gy = lerp(0.66 + 0.26 * sg, 0.56, lowK);
    const grip = mU(gx, gy), c = mU(gx + 0.25 * kB, gy + 0.34 * kB);
    const signArm = arm3(J, Bh.shL, wristFor(grip, 0, FIST_C - 4, 0.02 * UM), [1, 0.4, -0.4], handP("grip", 1, false), { ha: 0 });
    // the clown nose: from the hip pocket (1063-1066) up to beside his nose (1066-1072): SNAP on (1072)
    const rCl = CLOWN_RU * HEAD_K, ballQ: P2 = [0, -44 - rCl * 0.55], have = f >= 1063 && f < 1072;
    const pocket = armOnto(J, Bh.shL, [s.pelvis[0] + 0.2 * UM, s.pelvis[1] - 0.02 * UM], 0.03 * UM, [0, -FIST_C], -0.3, handP("grip", 1, false), [1, -0.1, -0.5], { held: have ? { kind: "clown", r: rCl * ramp(f, 1063, 3), dangle: 1 } : undefined });
    // (fixer-1 risk, QA-B) the snap fist comes in from the SIDE (fingers pointing at his nose, the fist right of the ball): never over the grin
    const snapA = armOnto(J, Bh.shL, hpt(hc, s.headTilt, PAIR_CLOWN), 0.09 * UM, ballQ, -1.45, handP("grip", 1, false), [1, -0.2, -0.3], { held: have ? { kind: "clown", r: rCl, dangle: 1 - ramp(f, 1068, 4) } : undefined });
    let armL: ArmX = signArm;
    armL = mixArmS(armL, pocket, ramp(f, 1061, 4));
    armL = mixArmS(armL, snapA, ramp(f, 1066, 6));
    if (f >= 1070) armL = mixArmS({ ...armL, held: undefined }, hb.armL, sm(cl01(E.jazz)));
    if (f >= 1066 && E.jazz < 0.5) s.layerL = "top";
    // the right hand: a clean THUMBS-UP (1009-1056), down, then the jazz hand
    const thumbs = arm3(J, Bh.shR, wristFor(mU(-0.12, 1.0), -Math.PI / 2, FIST_C, 0.1 * UM), [-1, 0.7, -0.2], handP("thumbs", -1, true), { ha: -Math.PI / 2 });
    let armR: ArmX = mixArmS(hb.armR, thumbs, sm(E.thumbs));
    if (f >= 1070) armR = mixArmS(restArm(J, Bh.shR, -1), hb.armR, 1);
    s.armR = armR; s.armL = armL;
    if (f < 1064) { s.preL = { kind: "follow", c, grip, k: kB }; signC = c; extra.push([c[0] + SIGN_WU / 2, c[1] - SIGN_HU / 2], [c[0] - SIGN_WU / 2, c[1] + SIGN_HU / 2]); }
    // the face: proud grin; a wink on the thumbs-up; the noses: his own alone until the snap, then the pair = frame 0
    if (f < 1066) { s.head.mouth = "grin"; s.head.brow = [-4, -5]; s.head.wink = ramp(f, 1013, 3) * (1 - ramp(f, 1022, 3)); }
    const on = f >= 1072, pk = on ? 1 - springBack(f, 1072) * 0 : 0, pkk = on ? Math.min(1, ramp(f, 1072, 2)) : 0;
    const bo = on ? 0.6 * Math.exp(-(f - 1072) / 3) * Math.sin((f - 1072) * 1.3) : 0;
    noses = { own: [lerp(NOSE0[0], PAIR_OWN[0], pkk * pk), lerp(NOSE0[1], PAIR_OWN[1], pkk * pk)], boing: bo, second: on ? { at: PAIR_CLOWN, kind: "clown", k: 1, boing: -bo } : undefined, elastic: on ? 1 : 0 };
    pairMouth(s.head, ramp(f, 1066, 6));
    return fin(s);
  }

  // ---------------- 2 THE TRY: the cross insert, the smug shut eyes, THE RUB, the pause, THE JOLT, THE PEEK ----------------
  if (id === 2) {
    const X = crossAt(id, t), pelvis = PELVIS0, B = bodyPts(pelvis, 0), [lr, ll] = standLegs(pelvis);
    const h = head0(lt, f); h.mouth = "smile"; h.brow = [-4, -6]; h.look = [-0.8, -0.35];
    let headDy = 0, headTilt = 0;
    if (f >= 112 && f < 128) { h.mouth = "ooh"; h.brow = [-7, -9]; }
    if (f >= 128 && f < 160) { h.mouth = "grin"; h.brow = [-6, -8]; h.look = [-0.85, -0.3]; }
    if (f >= 158) {
      h.shut = X.shut; h.look = [0, 0];
      if (X.smug > 0.01) { h.mouth = "content"; h.browAsym = 7 * X.smug; h.brow = [-3, -5]; headDy = -4 * X.smug; }
      if (f >= 188) { h.mouth = "smile"; h.brow = [-2, -3]; }
      // (QA fix C17) concentrating: a pressed little smile (no stray tongue blob beside the fingers)
      if (f >= 214) { h.mouth = "tight"; h.brow = [4, -3]; headTilt = 0.018 * Math.sin(((f - 214) / 68) * Math.PI * 2); }
      // (QA fix B13) THE JOLT: a 2-frame squash (359-360), then the head POPS up, brows shoot up, then settles
      if (f >= 359) { const j = env(f, 361, 5), sq = f < 361 ? 1 : 0; h.mouth = "ooh"; h.brow = [lerp(-9, -22, j), lerp(-11, -24, j)]; headDy = 6 * sq - 27 * j * Math.cos((f - 361) * 0.35); h.blush = 0.4; }
      if (f >= 387) {
        // (QA fix C19) THE PEEK opens monotonically: the shut arc, then a lid that only ever rises (no blink flutter while he peeks)
        const pk = X.peek;
        h.shutE = [1, pk > 0.06 ? 0 : 1]; h.top = pk > 0.06 ? lerp(0.96, 0.12, sm((pk - 0.06) / 0.94)) : 0; h.look = [0.75, 0.55]; h.mouth = "wobble"; h.browAsym = -12 * X.baffled; h.brow = [-6, -8];
      }
    }
    const S: RlBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: lr, legL: ll, armR: restArm(J, B.shR, -1), armL: restArm(J, B.shL, 1), layerR: "top", layerL: "front", head: h, headYaw: 0, headTilt, headDy, glow: 0, beat: 0, window: 0, winC: B.torso };
    const hc: P2 = [B.head[0], B.head[1] + headDy];
    // the nose: rub squash; THE RUB hand's gap ON it
    noses = { own: NOSE0, sq: X.rub };
    const Nc = hpt(hc, headTilt, [NOSE0[0], NOSE0[1] + 2.2 * X.rub]);
    const Hc = mixHand(tnHandP("rest", -1, false), crossPose(-1, X.cross, X.midWig, CROSS_XL), sm(X.rise));
    const aX = crossArm(J, K, C, B.shR, Hc, X.rise, X.midGlow);
    // (QA fix B15) the raise routes LOW: beside his head -> under his chin (196-204) -> up onto the nose (204-212)
    const rz = X.raise, aR = rz <= 0.001 ? aX : rz < 0.5 ? mixArmS(aX, rubArm(J, B.shR, Nc, 0, 0, 1), sm(rz * 2)) : mixArmS(rubArm(J, B.shR, Nc, 0, 0, 1), rubArm(J, B.shR, Nc, X.rub), sm((rz - 0.5) * 2));
    S.armR = aR;
    return fin(S);
  }

  // ---------------- 5 KNOW IT (dusk): the sign + the rub + the nod + the doubt ----------------
  if (id === 5) {
    const Kn = knowAt(id, t), pelvis = PELVIS0, [lr, ll] = standLegs(pelvis), headDy = 7 * Kn.nod;
    const B = bodyPts(pelvis, 0), hc: P2 = [B.head[0], B.head[1] + headDy];
    const h = head0(lt, f, 5); h.mouth = "smirk"; h.look = [0, 0]; h.top = Math.max(h.top, 0.28); h.browAsym = 8; h.brow = [-2, -4];
    if (Kn.doubt > 0.01) { h.mouth = Kn.doubt > 0.5 ? "wobble" : "flat"; h.top = lerp(0.28, 0, Kn.doubt); h.browAsym = lerp(8, -10, Kn.doubt); h.brow = [-6, 1]; h.look = [0.1, -0.05]; }
    noses = { own: NOSE0, sq: Kn.rub };
    const Nc = hpt(hc, 0, [NOSE0[0], NOSE0[1] + 2.2 * Kn.rub]);
    const armR = rubArm(J, B.shR, Nc, Kn.rub);
    // "IT'S ONE NOSE" IN his left fist, beside him (screen-right): pops up 828-838 (dip, overshoot, settle)
    // (QA-B fix 4/17) the board sits HIGH on its pole (>= 0.12 m of stick between his fist and the board) and further right (clear of his ear)
    const sg = Kn.sign, grip = mU(0.53, 0.6 + 0.24 * sg), c = mU(0.63, 0.6 + 0.24 * sg + 0.5), kS = 0.7 + 0.3 * cl01(sg);
    const armL = arm3(J, B.shL, wristFor(grip, 0, FIST_C - 4, 0.02 * UM), [1, 0.4, -0.4], handP("grip", 1, false), { ha: 0 });
    s = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: lr, legL: ll, armR, armL, layerR: "top", layerL: "front", head: h, headYaw: 0, headTilt: 0, headDy, glow: 0, beat: 0, window: 0, winC: B.torso, preL: { kind: "one", c, grip, k: kS } };
    signC = c; extra.push([c[0] + ONE_W * UM * 0.5, c[1] - ONE_H * UM * 0.5], [c[0] - ONE_W * UM * 0.5, c[1] + ONE_H * UM * 0.5]);
    return fin(s);
  }

  // ---------------- 6 THE MEME: the deadpan mugshot ----------------
  if (id === 6) {
    const M = memeAt(id, t), pelvis = PELVIS0, B = bodyPts(pelvis, 0), [lr, ll] = standLegs(pelvis, 0.1);
    const h = head0(lt, f); h.top = Math.max(0.5, M.blink); h.look = [0, 0.04]; h.mouth = "flat"; h.brow = [5, 3]; h.browAsym = 15 * M.brow;
    const PX = at(BOOTH, ...PLACARD_L), P = worldU(K, PX, C), zP = J.zOf(PX), kP = J.k(zP), pw = PLACARD_W * UM * kP, ph = PLACARD_H * UM * kP;
    const grip = (sd: -1 | 1) => armOnto(J, sd < 0 ? B.shR : B.shL, [P[0] + sd * (pw / 2 - 0.035 * UM), P[1] + ph / 2 - 0.02 * UM], zP + 0.02 * UM, [0, -FIST_C + 2], sd * 0.12, handP("grip", sd, true), [sd, 0.9, 0.2]);
    s = { light: lt, ph: 0, pelvis, lean: 0, legR: lr, legL: ll, armR: grip(-1), armL: grip(1), layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso, mid: { kind: "placard", c: P, w: pw, h: ph } };
    const sir = M.siren, gk = M.sirenK;
    noses = { own: TWIN_L, second: { at: TWIN_R, kind: "twin", k: 1 }, glow: [sir < 0 ? gk : 0, sir > 0 ? gk : 0] };
    return fin(s);
  }
  // (any other id: a plain standing BEAN; never drawn)
  const B = bodyPts(PELVIS0, 0), [lr, ll] = standLegs(PELVIS0);
  return fin(base(PELVIS0, 0, restArm(J, B.shR, -1), restArm(J, B.shL, 1), head0(lt, f), lr, ll));
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => inGarden(id) || id === 6;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "reader") return readerHeadW(id, t);
  if (who === "phil") return philHeadW(id, t);
  if (!beanShot(id)) return at(HOME, 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** a character's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "bean" && beanShot(id)) { const P = planAt(id, t); return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * 114])); }
  return at(headAt(id, t, who), 0, -0.1, 0.02);
};
/** BEAN's NOSE (world, ON his card: the drawn ball's centre). which 0 = his own nose; 1 = the second nose: the clip-on clown nose (1 + 8: its
 *  face spot, also while it is off), THE GHOST nose's spot (2: lower-right of his own, clear of his eyes + the rubbing hand), the meme's twin
 *  (6). The rubbing fingertip GAP cradles noseAt(id, t, 0) (2: 196-423, 5). */
export const noseAt = (id: number, t: number, which: 0 | 1 = 0): V3 => {
  if (!beanShot(id)) return at(HOME, 0, 1.25, 0.02);
  const P = planAt(id, t);
  const v: P2 = which === 0 ? [P.noses.own[0], P.noses.own[1] + 2.2 * (P.noses.sq ?? 0)] : id === 2 ? GHOST_AT : id === 6 ? TWIN_R : PAIR_CLOWN;
  return unitW(P.K, hpt(P.hc, P.tilt, v));
};
/** the nose radius (m) as drawn (fx sizes the ghost nose off it) */
export const NOSE_R_M = NOSE_RU * HEAD_K * SU * BEAN_SC;
/** a character's hands (world, the palm / fist centre at its true depth): BEAN R = his RIGHT (screen-left), L = his LEFT; the map-reader's
 *  R / L in 3 + 7 (body: the TRUTH note follows handAt(7, t, "R") while he holds it); the philosopher's in 4 */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (id === 3 || id === 7) return readerHandW(id, t, side);
  if (id === 4) return philHandW(id, t, side);
  if (!beanShot(id)) return at(HOME, 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL, pc = palmOf(A), z = A.W[2];
  return P.J.world(P.J.un(pc, z));
};
/** the crossed fingertips' GAP (world, on BEAN's card) in shot 2 / 5 (fx: the gap ring) */
export const gapAt = (id: number, t: number): V3 => {
  const P = planAt(id, t), A = P.s.armR, gp = tnGap(A.H).c, r = rotH(gp, handAng(A)), hk = A.hk ?? 1;
  return unitW(P.K, [A.W[0] + hk * r[0], A.W[1] + hk * r[1]]);
};
/** (fx) BEAN's fingertip i (0 thumb, 1 index, 2 middle, 3 ring, 4 little) of his R / L hand (world, on his card plane) */
export const fingerAt = (id: number, t: number, i: number, side: "R" | "L" = "R"): V3 => {
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL, tp = tnTip(A.H, i), r = rotH(tp, handAng(A)), hk = A.hk ?? 1;
  return unitW(P.K, [A.W[0] + hk * r[0], A.W[1] + hk * r[1]]);
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held SIGN board centre (world): "IT'S ONE NOSE" (5), FOLLOW (8); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5 && id !== 8) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, P = out.places;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL) };
    windowed(P, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p) => rlBean(p, s), { shadow: id !== 6 });
  }
  if (id === 3 || id === 7) readerCards(P, id, t, B, C, lt);
  if (id === 4) philCards(P, id, t, B, C, lt);
  void HANDS;
  return out;
};
