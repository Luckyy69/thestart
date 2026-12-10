// OWNER: agent c (cast + fx). Every CHARACTER card for "Ghost Colours" (Canvas2D cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (hookAt, sensorAt, turnAt, memeAt, paintAt, endAt, beanSoles, crewAt, paintTip) + body (dialAt).
// Expressions land 0-3 frames before their word.
// ===================== THE LIMB LAW + THE HAND LAW (binding; twonose QA) =====================
//   ONE limb design (cast_rl_limb rlArm: the sleeve cap, a continuous bare arm, both forearms ALWAYS drawn) + ONE finger-level hand
//   (cast_tn_hand tnHand) for EVERY hand of EVERY character (BEAN, the crew, the painter: only skin + sleeves change). NO hand pose ever reads
//   as an obscene gesture (blends included): the POINT = index + thumb out, the other three curled; curls blend PER JOINT (mixTn); the poke =
//   the INDEX. Arms never tangle across the chest. Angle blends shortest-path (lerpAng), arm blends re-solve the IK (mixArmS).
// BEAN (the twonose BEAN: rlBean + rlHead + tnHand, IDENTICAL in every shot; drawn in NORMAL colours: Ghost.tsx inverts shot 1):
//   1 THE HOOK (hookPose, shared with THE LOOP so 1129 == 0): both hands raised in front of his chest (backs to the lens = palms to his face),
//     looking DOWN at them, SHOCKED (huge eyes, tiny irises, a tall "O", brows up, hair on end); the flip (24-32: the hands turn palms to the
//     lens through edge-on), the cheek pat (34-42, his right hand), the baffled look UP at the lens (44-52), hands down (62-70), THE POINT
//     (70-86: the index foreshortened at the lens, the thumb up, TOP layer), a cheeky grin, then THE SETTLE (86-108) into THE STARE PORTRAIT:
//     arms down, head level, eyes wide open to the lens, a calm closed smile, the STARE NOSE (highlight -> a faint rim sheen, soft nostrils:
//     inverted, the fixation dot is the only dark point on it). noseAt = the drawn nose ball centre (the dot lands there).
//   6 THE MEME: cheerful (938) -> TRANSLUCENT from the feet up (942-952: the drawn part below the sweep front moves onto a SOFT see-through
//     card: ~0.35 alpha, a cool rim glow; the opaque card keeps only what is above the front) -> lifts his see-through hands (948-956) ->
//     HORRIFIED (953-958: the jaw drops LONG, huge eyes, pin-prick pupils, hair ON END) -> on "screen" (959-967) he breaks into horizontal
//     PAINT STROKES (two drawings) and snaps back -> pokes his left forearm with his right INDEX: it goes THROUGH (970-980).
//   8 FOLLOW + THE LOOP: the FOLLOW sign on its pole IN his left fist (screen-right, never across his face), a THUMBS-UP (1049-1084), the
//     sign goes STRAIGHT DOWN + telescopes into his fist (1086-1096), then hookPose: hands up (1096-1108), the look (1098-1106), the shock
//     (1110-1120) = frame 0.
// THE CREW + THE PAINTER: cast_gh_chars.ts.
// CARDS: window cards (cast_tn_kit windowed). Keys start "bean" for BEAN and encode all draw state. Characters never receive sun shadows.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, SU, Place, FxPlace } from "../bridge/cast";
import { V3, FPS, hookAt, endAt, memeAt, inGarden, beanSoles, HOME, GH_PAL, pair } from "./story";
import { camB, CamB, Card, cardOf, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01, rgba, INKS } from "./cast_kit";
import { INK } from "../bridge/toon";
import { headDefaultsNB, NbHeadS, IRIS_N, NOSE_Y, Mouth } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, mU, V3u, LegS, handP, solveLeg, PALM_C, tipOf, palmOf, ARM_W, INK_W, handAng, rlArm } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP, SIGN_WU, SIGN_HU } from "./cast_rl_bean";
import { tnHandP, tnTip, mixTn } from "./cast_tn_hand";
import { F, fkey, at, sm, ramp, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB, inkK, inkScaled } from "./cast_tn_kit";
import { crewCards, painterCards, crewHeadW, painterHeadW, crewHandW, painterHandW, crewAt, CREW_SC, painterAt, PAINTER_SC, brushTipW } from "./cast_gh_chars";

export { crewAt, CREW_SC, painterAt, PAINTER_SC, brushTipW };
/** BEAN: beanAt(id, t) = his SOLES (= story beanSoles); BEAN_SC his card scale */
export const BEAN_SC = BEAN_SC_L;
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "R" | "G" | "B" | "painter";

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
const restArm = (J: Proj, S: P2, sd: -1 | 1, palm = false): ArmX =>
  arm3(J, S, [S[0] + sd * 0.07 * UM, S[1] + 0.47 * UM, 0.03 * UM], [sd, 0.25, -0.35], handP("rest", sd, palm), { ex: -sd * 0.12 });
/** (QA-A 1, CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick (= a lone
 *  raised finger at phone size). Wherever a hand is near edge-on (|sin tw| high) it is turned toward HORIZONTAL (the hand angle swings by
 *  dir * ~1.2 rad: dir +1 = the fingers out to his side, -1 = toward his midline) and its fingers CUP (graded curls, the little finger most:
 *  a fanned claw profile, never one stick). A pure function of the arm state: 0 effect at tw 0 / PI. */
const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(cl01((e - 0.4) / 0.4));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  const ha = (A.ha ?? handAng(A)) + dir * sd * 1.2 * b;
  return { ...A, H: { ...A.H, fi }, ha };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** a crossfade between two mouths (nbHead mouthB / mouthK) */
const mouth2 = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.01) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.99) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

// ======================================================================================================================
// THE HOOK POSE (shot 1 + THE LOOP in 8: the SAME function, so endAt(1129) draws exactly hookAt(0))
// ======================================================================================================================
type HookSt = { hands: number; look: number; shock: number; flip: number; cheek: number; up: number; point: number; grin: number; settle: number; jolt?: number };
/** the raised hand in front of his chest: palm centre P, the back of the hand to the lens (palm to his face), fingers splayed + tilted out;
 *  flip 0..1 turns it palm-to-the-lens (the twist ROTATES through edge-on) */
const upArm = (J: Proj, S: P2, sd: -1 | 1, flip: number, jolt = 0): ArmX => {
  const H = mixTn(handP("splay", sd, false), handP("splay", sd, true), sm(flip));
  // the frame-0 JOLT (a damped spring, 0 at frame 0): the hands recoil up + apart, then settle
  const A = armOnto(J, S, mU(sd * (0.185 + 0.012 * jolt), 0.96 + 0.03 * jolt), 0.2 * UM, [0, -PALM_C], sd * (0.34 - 0.08 * sm(flip) + 0.08 * jolt), H, [sd, 0.55, -0.45]);
  return safeTurn(A, -1);
};
type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2 };
const finish = (K: Card, J: Proj, st: RlBeanS, extra: P2[] = [], signC?: P2): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [Bp.head, [Bp.head[0], Bp.head[1] - 0.42 * UM], [Bp.head[0] - 0.29 * UM, Bp.head[1]], [Bp.head[0] + 0.29 * UM, Bp.head[1]], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 975], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], tipOf(A), [A.W[0] + 0.15 * UM, A.W[1]], [A.W[0] - 0.15 * UM, A.W[1]], [A.W[0], A.W[1] - 0.17 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.12 * UM), hc, tilt: st.headTilt, signC };
};
const baseS = (lt: number, f: number, pelvis: P2, armR: ArmX, armL: ArmX, h: NbHeadS, legs: [LegS, LegS]): RlBeanS => {
  const B = bodyPts(pelvis, 0);
  return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: legs[0], legL: legs[1], armR, armL, layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
};
/** the hook / loop face + arms. mA / mB = the mouth pair crossfading by mk (frame 0: "gasp" alone) */
const hookPose = (J: Proj, f: number, lt: number, st: HookSt, mA: Mouth, mB: Mouth, mk: number): RlBeanS => {
  const pelvis = PELVIS0, B = bodyPts(pelvis, 0), legs = standLegs(pelvis);
  const sk = st.shock, hu = st.hands;
  // once the hands have flipped (palms to the lens) they STAY palm-out down to rest: no second twist through edge-on (QA-A 1)
  const jo = st.jolt ?? 0, pOut = st.flip > 0.5;
  let armR = mixArmS(restArm(J, B.shR, -1, pOut), upArm(J, B.shR, -1, st.flip, jo), sm(hu));
  const armL = mixArmS(restArm(J, B.shL, 1, pOut), upArm(J, B.shL, 1, st.flip, jo), sm(hu));
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.top = 0;
  h.look = [0, 0.92 * st.look];
  h.bulge = 0.9 * sk; h.R = IRIS_N * (1 - 0.34 * sk);
  h.brow = [lerp(-3, -15, sk), lerp(-4, -19, sk)];
  h.hairUp = cl01(0.55 * sk + 0.4 * jo);
  h.bulge = Math.max(0, h.bulge + 0.25 * jo);
  h.blush = 0.15;
  mouth2(h, mA, mB, mk);
  const s = baseS(lt, f, pelvis, armR, armL, h, legs);
  s.headDy = 4 * st.look * (1 - st.settle) - 7 * jo;
  // the baffled look up (44-60): the pupils UP at the lens, one brow up, a tiny head tilt (QA-A 16)
  if (st.up > 0.01) { const u = st.up * (1 - st.settle); h.browAsym = 12 * u; h.look = [0, h.look[1] - 0.6 * u]; s.headTilt = 0.05 * u; }
  // THE CHEEK PAT (34-42): his RIGHT palm (screen-left) onto his right cheek + jaw, the fingers up OUTSIDE his eye (never over it)
  if (st.cheek > 0.001) {
    const hc: P2 = [B.head[0], B.head[1] + (s.headDy ?? 0)];
    const pat = armOnto(J, B.shR, hpt(hc, 0, [-1.02 * B_A, 0.52 * B_A]), 0.13 * UM, [0, -PALM_C], -0.22, handP("flat", -1, false), [-0.35, 0.85, -0.35]);
    armR = safeTurn(mixArmS(armR, pat, sm(st.cheek)), 1);
    if (st.cheek > 0.3) { s.layerR = "top"; h.cheeks = 0; s.headTilt = 0.05 * sm(st.cheek); h.bot = 0.35 * sm(st.cheek); }
  }
  // THE POINT at the lens (70-86): the right arm forward, the index foreshortened AT us, the thumb up beside it, the other three curled
  if (st.point > 0.001) {
    const u = cl01(st.point), ov = Math.max(0, st.point - 1) / 0.08;
    // (QA-A 4) a FINGER-GUN "you!" (an L: never a V, never a lone upright digit): the index across toward the frame centre, pitched 0.9 rad
    // at the lens (its length + nail read: never a foreshortened tube), the thumb cocked straight UP, the other three curled; the back of
    // the hand ~17 deg off the lens. The palm-out rest -> point twist passes edge-on under safeTurn (the index kept straight, others cupped)
    const ha = 1.25;
    const H = { ...tnHandP("point", -1, false), tw: 0.3, pt: 0.9, D: 400, thM: [-26, -9, -2] as [number, number, number], thT: [-41, -11, -2] as [number, number, number] };
    const Wp: V3u = [B.shR[0] + 0.12 * UM, B.shR[1] + 0.1 * UM, (0.43 + 0.03 * ov) * UM];
    armR = safeTurn(mixArmS(armR, arm3(J, B.shR, Wp, [-1, 0.35, -0.3], H, { ha }), sm(u)), -1, f < 80);
    if (u > 0.3) s.layerR = "top";
  }
  if (st.grin > 0.01) { h.browAsym = Math.max(h.browAsym, 8 * st.grin); h.brow = [lerp(h.brow[0], -5, st.grin), lerp(h.brow[1], -7, st.grin)]; }
  // THE SETTLE (86-108): the stare portrait face
  if (st.settle > 0.001) {
    const k = st.settle;
    h.look = [0, h.look[1] * (1 - k)]; h.brow = [lerp(h.brow[0], -4, k), lerp(h.brow[1], -6, k)]; h.browAsym *= 1 - k; h.noseSoft = k; h.hairUp = (h.hairUp ?? 0) * (1 - k);
    h.blush = lerp(h.blush, 0.25, k);
  }
  s.armR = armR; s.armL = armL;
  return s;
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
/** 1 THE HOOK: the mouth track: gasp -> wobble (baffled, 44-56) -> grin (the point, 70-76) -> content (the settle) */
const hookMouth = (f: number, Hk: ReturnType<typeof hookAt>): [Mouth, Mouth, number] => {
  if (f < 64) return ["gasp", "wobble", 1 - Hk.shock];
  if (f < 88) return ["wobble", "grin", ramp(f, 70, 4)];
  return ["grin", "content", Hk.settle];
};
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
  // ---------------- 1 (+ 2 = the frozen frame) THE HOOK + THE STARE ----------------
  if (id === 1 || id === 2) {
    const Hk = hookAt(id, t), g = id === 2 ? 110 : f;
    // THE FRAME-0 JOLT (QA-A 3): a damped spring that is exactly 0 at frame 0 (= the loop's landing pose) and kicks off on frame 1 (the
    // "doink"): the head bobs, the hair springs, the hands recoil; gone by ~30
    const jolt = id === 1 && g < 36 ? Math.sin((2 * Math.PI * g) / 11) * Math.exp(-g / 8) * (1 - sm(cl01((g - 26) / 10))) : 0;
    const [mA, mB, mk] = hookMouth(g, Hk);
    return finish(K, J, hookPose(J, g, lt, { ...Hk, jolt }, mA, mB, mk));
  }
  // ---------------- 8 FOLLOW + THE LOOP ----------------
  if (id === 8) {
    const E = endAt(id, t);
    // from 1096 THE LOOP is the hook pose itself (hands, look, shock): 1129 == frame 0
    const loopSt: HookSt = { hands: E.hands, look: E.look, shock: E.shock, flip: 0, cheek: 0, up: 0, point: 0, grin: 0, settle: 0 };
    const s = hookPose(J, f, lt, loopSt, "ooh", "gasp", E.shock);
    // (QA-B 3) THE FOLLOW SIGN's EXIT: always FULL SIZE and IN his fist on its pole. 1084-1094 it SWINGS DOWN about his fist on his
    // screen-right side (clockwise: out + down, away from his face) until it hangs upside-down low at his side, while the camera pushes in
    // to C1hook (1080-1100) so the board leaves through the frame bottom; at 1096 his hand lets go (the hands rise) and the pole DROPS out
    // of the frame (gone by ~1101). Frame 0 / 1129 carry no sign.
    const swing = sm(cl01((f - 1084) / 10)), th = Math.PI * swing, fall = f >= 1096 ? 0.02 * UM * (f - 1096 + 0.5) ** 2 : 0;
    const signOn = f < 1104;
    const gxS = lerp(0.5, 0.44, swing), gyS = lerp(0.66 + 0.26 * E.sign, 0.56, swing);
    const gripS = mU(gxS, gyS), cS: P2 = [gripS[0] + 0.25 * UM, gripS[1] - 0.34 * UM];
    if (f >= 1096) {
      // the curious look at his hands before the shock: an "ooh", brows rising
      if (E.shock < 0.01) { s.head.brow = [-6 * E.look, -8 * E.look]; s.head.hairUp = 0; }
      // the released hand eases from the grip into the rising hook pose (no pop)
      const rel = sm(cl01((f - 1096) / 6));
      if (rel < 0.999) {
        const Bq = bodyPts(s.pelvis, 0), gA = arm3(J, Bq.shL, wristFor(gripS, Math.PI, FIST_C - 4, 0.02 * UM), [1, 0.4, -0.4], handP("grip", 1, false), { ha: Math.PI });
        s.armL = mixArmS(gA, s.armL, rel);
      }
      const ext: P2[] = [];
      if (signOn) {
        const gF: P2 = [gripS[0], gripS[1] + fall], cF: P2 = [cS[0], cS[1] + fall];
        s.preL = { kind: "follow", c: cF, grip: gF, k: 1, rot: th };
        ext.push([gF[0] - 0.8 * UM, gF[1] - 0.8 * UM], [gF[0] + 0.8 * UM, gF[1] + 0.8 * UM]);
      }
      return finish(K, J, s, ext);
    }
    const B = bodyPts(s.pelvis, 0);
    const grip = gripS, c = cS, kB = 1;
    // the fist turns with the pole (the hand angle follows the swing)
    const armL: ArmX = arm3(J, B.shL, wristFor(grip, th, FIST_C - 4, 0.02 * UM), [1, 0.4, -0.4], handP("grip", 1, false), { ha: th });
    // the right hand: a clean THUMBS-UP (1049-1084), then down to rest by 1090
    const thumbs = arm3(J, B.shR, wristFor(mU(-0.11, 1.0), -Math.PI / 2, FIST_C, 0.1 * UM), [-1, 0.7, -0.2], handP("thumbs", -1, true), { ha: -Math.PI / 2 });
    const armR = mixArmS(restArm(J, B.shR, -1), thumbs, sm(E.thumbs));
    s.armR = armR; s.armL = armL;
    const extra: P2[] = [];
    let signC: P2 | undefined;
    if (kB > 0.005) {
      s.preL = { kind: "follow", c, grip, k: kB, rot: th }; signC = rotP(c, grip, th);
      extra.push([c[0] + SIGN_WU / 2, c[1] - SIGN_HU / 2], [c[0] - SIGN_WU / 2, c[1] + SIGN_HU / 2]);
      if (th > 0.001) extra.push([grip[0] - 0.8 * UM, grip[1] - 0.8 * UM], [grip[0] + 0.8 * UM, grip[1] + 0.8 * UM]);
    }
    // the face: a proud grin, a wink on the thumbs-up, the noses: his own
    const h = s.head;
    h.mouth = "grin"; h.mouthB = undefined; h.brow = [-4, -5]; h.bulge = 0; h.R = IRIS_N; h.hairUp = 0; h.look = [0, 0];
    h.wink = ramp(f, 1052, 3) * (1 - ramp(f, 1062, 3));
    if (f >= 1086) { const k = ramp(f, 1088, 8); mouth2(h, "grin", "ooh", k); h.look = [0, 0.92 * E.look]; }
    return finish(K, J, s, extra, signC);
  }
  // ---------------- 6 THE MEME ----------------
  if (id === 6) return memePlan(K, J, f, t, lt);
  const B = bodyPts(PELVIS0, 0), h = headDefaultsNB(lt, 0); h.mouth = "smile";
  return finish(K, J, baseS(lt, f, PELVIS0, restArm(J, B.shR, -1), restArm(J, B.shL, 1), h, standLegs(PELVIS0)));
};

// ---------------- 6 THE MEME: "I'M NOT REAL?!" ----------------
/** the see-through hand raised beside his jaw (palm to him, splayed, fingers up + out): never over his face */
const seeArm = (J: Proj, S: P2, sd: -1 | 1, tr: number): ArmX =>
  armOnto(J, S, mU(sd * (0.3 + 0.006 * tr), 1.0), 0.17 * UM, [0, -PALM_C], sd * (0.42 + 0.04 * tr), handP("splay", sd, false), [sd, 0.6, -0.35]);
const memePlan = (K: Card, J: Proj, f: number, t: number, lt: number): Plan => {
  const M = memeAt(6, t), pelvis = PELVIS0, B = bodyPts(pelvis, 0), legs = standLegs(pelvis, 0.12);
  const tr = M.horror > 0.5 ? pair(f) : 0;   // the horrified tremble (two drawings, never a strobe)
  // (QA-B 11) the hands rise UP THE SIDES through an elbows-out key (never across the belly): rest -> out -> raised
  const hk = sm(M.hands);
  const rise = (S: P2, sd: -1 | 1, tw: number): ArmX => {
    const out = arm3(J, S, [S[0] + sd * 0.3 * UM, S[1] + 0.3 * UM, 0.04 * UM], [sd, 0.5, -0.3], handP("splay", sd, false), { ha: sd * 1.0 });
    return hk < 0.5 ? mixArmS(restArm(J, S, sd), out, sm(hk * 2)) : mixArmS(out, seeArm(J, S, sd, tw), sm(hk * 2 - 1));
  };
  let armR = rise(B.shR, -1, tr);
  const armL = rise(B.shL, 1, -tr);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.top = 0; h.mouth = "grin"; h.brow = [-5, -6]; h.look = [0, 0];
  // he notices (944-953): looks down at his fading legs, then at his hands
  const notice = ramp(f, 944, 3);
  if (notice > 0) { h.look = [0, 0.95 * notice]; mouth2(h, "grin", "ooh", notice); h.brow = [-8, -10]; }
  if (M.hands > 0.3) h.look = [0, 0.55];
  // THE HORROR (953-958): the jaw drops LONG, the eyes bulge, pin-prick pupils, the hair stands ON END
  const hr = M.horror;
  if (hr > 0.001) {
    mouth2(h, "ooh", "scream", hr);
    // (QA-B 9) small but HEAVY pupils (they must read at phone size through the ghost wash), the highlight kept
    h.bulge = hr; h.R = lerp(IRIS_N, 8.6, hr); h.brow = [lerp(-8, -17, hr), lerp(-10, -22, hr)]; h.hairUp = hr; h.top = 0; h.blush = 0;
    h.look = [0, lerp(0.55, 0.1, ramp(f, 958, 4))];
  }
  const s = baseS(lt, f, pelvis, armR, armL, h, legs);
  s.headDy = -3 * hr + 1.2 * tr * hr;
  // THE POKE (970-980): (QA-B 8/10) he holds his LEFT forearm OUT TO HIS SIDE at chest height (elbow out, angled, fingers splayed) and his
  // RIGHT hand, a side-on "finger-gun" (the INDEX straight down, the THUMB clearly out, the other three curled: never a lone digit), comes
  // DOWN onto it from above and goes THROUGH: the fingertip pops out UNDER the forearm. Then (980-984) both hands go back to the raised
  // see-through pose (no held point).
  const pu = sm(cl01((f - 965) / 5)) * (1 - sm(cl01((f - 979) / 5)));
  if (pu > 0.001) {
    // the held forearm: the elbow just outside his side, the forearm OUT + a little up to his screen-right (beside the torso, over the
    // sofa: the contact reads against a calm background, not the stripes); the poke lands near the elbow end (within his reach)
    const wt = mU(0.38, 0.74);
    const watch = arm3(J, B.shL, [wt[0], wt[1], 0.1 * UM], [1, 0.3, -0.3], handP("splay", 1, true), { ha: Math.PI / 2 - 0.3 });
    const aL = mixArmS(armL, watch, pu);
    const Fm: P2 = [lerp(aL.E[0], aL.W[0], 0.3), lerp(aL.E[1], aL.W[1], 0.3)], zF = lerp(aL.E[2], aL.W[2], 0.3);
    const H = { ...tnHandP("point", -1, false), tw: 0.35, pt: 0, thM: [-26, -9, -2] as [number, number, number], thT: [-41, -11, -2] as [number, number, number] }, tip = tnTip(H, 1);
    const through = lerp(-0.1, 0.075, M.poke) * UM;
    const P: P2 = [Fm[0], Fm[1] + through];
    const pk = armOnto(J, B.shR, P, zF + 0.01 * UM, tip, Math.PI + 0.1, H, [-1, 0.2, -0.6]);
    // the poking hand travels LOW (via a key in front of his chest, well under the chin): never across his face
    const mid = arm3(J, B.shR, [B.shR[0] + 0.24 * UM, B.shR[1] + 0.34 * UM, 0.2 * UM], [-1, 0.4, -0.5], H, { ha: Math.PI * 0.8 });
    const route = (A: ArmX, u: number) => (u < 0.5 ? mixArmS(A, mid, sm(u * 2)) : mixArmS(mid, pk, sm(u * 2 - 1)));
    armR = f < 979 ? route(armR, cl01((f - 964) / 6)) : route(armR, 1 - cl01((f - 979) / 5));
    // the finger is drawn OVER the forearm, then the forearm's see-through skin is laid back over it: the finger reads as INSIDE the arm,
    // its knuckles above + its tip below both visible
    const an = armR.ha ?? 0, hk = armR.hk ?? 1, W0: P2 = [armR.W[0], armR.W[1]];
    const toH = (Q: P2): P2 => { const x = (Q[0] - W0[0]) / hk, y = (Q[1] - W0[1]) / hk, c = Math.cos(-an), si = Math.sin(-an); return [x * c - y * si, x * si + y * c]; };
    const a0 = toH([aL.E[0], aL.E[1]]), a1 = toH([aL.W[0], aL.W[1]]);
    if (pu > 0.5) armR = { ...armR, over: (p: Pen) => { const w = ARM_W / INKS.k / hk; p.g.lineCap = "round"; p.stroke([a0, a1], w + (2 * INK_W) / hk, rgba(INK, 0.45)); p.stroke([a0, a1], w, rgba(SKIN_B, 0.62)); } };
    s.armR = armR; s.armL = aL; s.layerR = "top"; s.layerL = "front";
    if (pu > 0.5) h.look = [0.55, 0.6];
  }
  return finish(K, J, s);
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => inGarden(id) || id === 6;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "R" || who === "G" || who === "B") return crewHeadW(id, t, who);
  if (who === "painter") return painterHeadW(id, t);
  if (!beanShot(id)) return at(HOME, 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** a character's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "bean" && beanShot(id)) { const P = planAt(id, t); return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * B_A])); }
  return at(headAt(id, t, who), 0, -0.1, 0.02);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball, ON his card). **Ghost.tsx puts THE FIXATION DOT on noseAt(1, STARE.f0 /
 *  FPS, 0)**: the frozen stare portrait's drawn nose. `which` is unused (kit compat). */
export const noseAt = (id: number, t: number, _which: 0 | 1 = 0): V3 => {
  if (!beanShot(id)) return at(HOME, 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** a character's hand (world, the palm / fist centre at its true depth): BEAN R = his RIGHT (screen-left) hand, L = his LEFT; the crew
 *  (3, 4: who) + the painter (7) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who === "R" || who === "G" || who === "B") return crewHandW(id, t, who, side);
  if (who === "painter" || id === 7) return painterHandW(id, t, side);
  if (!beanShot(id)) return at(HOME, 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return P.J.world(P.J.un(palmOf(A), A.W[2]));
};
/** BEAN's RIGHT index fingertip (world, on his card plane): the meme poke ring */
export const pokeTipAt = (id: number, t: number): V3 => {
  const P = planAt(id, t), A = P.s.armR, tp = tnTip(A.H, 1), an = A.ha ?? 0, k = A.hk ?? 1;
  return unitW(P.K, [A.W[0] + k * (tp[0] * Math.cos(an) - tp[1] * Math.sin(an)), A.W[1] + k * (tp[0] * Math.sin(an) + tp[1] * Math.cos(an))]);
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 8); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 8) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ======================================================================================================================
// THE MEME's SEE-THROUGH BEAN: an opaque window card above the sweep front + a SOFT (transparent) card for the ghost part
// ======================================================================================================================
const GHOST_A = 0.44;
/** the head-and-up region keeps more opacity so the horror face reads (card-unit y where the blend to HEAD_A starts / ends) */
const HEAD_A = 0.7;
const ghostDraw = (p: Pen, s: RlBeanS, bb: BB, scale: number, front: number, paint: number, f: number, hcY: number, ik: number, armsK = 0) => {
  const g = p.g, W = g.canvas.width, H = g.canvas.height;
  const off = document.createElement("canvas"); off.width = W; off.height = H;
  const og = off.getContext("2d")!, op = new (p.constructor as new (g: CanvasRenderingContext2D) => Pen)(og);
  og.save(); og.scale(scale, scale); og.translate(-bb[0], -bb[1]);
  inkScaled(op, ik, () => rlBean(op, s));
  og.restore();
  // only the part below the sweep front is the ghost
  const fy = (front - bb[1]) * scale;
  og.globalCompositeOperation = "destination-in"; og.fillStyle = "#000"; og.fillRect(0, Math.max(0, fy), W, H); og.globalCompositeOperation = "source-over";
  og.save(); og.globalCompositeOperation = "destination-out"; og.fillRect(0, 0, W, Math.max(0, fy)); og.restore();
  // a cool wash over him (ghostly)
  og.save(); og.globalCompositeOperation = "source-atop"; og.fillStyle = rgba(GH_PAL.ghostRim, 0.22); og.fillRect(0, 0, W, H); og.restore();
  // the outer rim glow: the blurred silhouette minus the silhouette
  const rim = document.createElement("canvas"); rim.width = W; rim.height = H;
  const rg = rim.getContext("2d")!;
  rg.shadowColor = GH_PAL.ghostRim; rg.shadowBlur = 26 * scale; rg.drawImage(off, 0, 0); rg.shadowBlur = 0; rg.drawImage(off, 0, 0);
  rg.globalCompositeOperation = "destination-out"; rg.drawImage(off, 0, 0); rg.globalCompositeOperation = "source-over";
  // the alpha ramp: GHOST_A for the body, HEAD_A from the neck up
  const hy = (hcY - bb[1]) * scale;
  // (QA-B 5) THE "SCREEN" BEAT (959-967): no stripes, no colour bands. He flares GHOSTLY: the cyan rim glow swells, the body goes even more
  // see-through and WOBBLES softly like jelly (a smooth sine through thin rows, below the neck only); the head + face stay crisp + readable
  const neckY = hy + 70 * scale;
  const drawBody = (dst: CanvasRenderingContext2D) => {
    if (paint <= 0.02) { dst.drawImage(off, 0, 0); return; }
    const top = Math.max(0, Math.min(H, Math.floor(neckY))), row = Math.max(2, Math.round(3 * scale));
    if (top > 0) dst.drawImage(off, 0, 0, W, top, 0, 0, W, top);
    for (let y0 = top; y0 < H; y0 += row) {
      const h = Math.min(row, H - y0), u = (y0 - top) / Math.max(1, H - top);
      const dx = Math.sin(y0 / (60 * scale) - f * 0.9) * 11 * scale * paint * Math.min(1, u * 4);
      dst.drawImage(off, 0, y0, W, h, dx, y0, W, h);
    }
    dst.save(); dst.globalCompositeOperation = "source-atop"; dst.fillStyle = rgba(GH_PAL.ghostRim, 0.3 * paint); dst.fillRect(0, top, W, H - top); dst.restore();
  };
  g.save();
  g.globalAlpha = 0.95; g.drawImage(rim, 0, 0);
  if (paint > 0.02) { g.globalAlpha = 0.9 * paint; g.drawImage(rim, 0, 0); g.drawImage(rim, 0, 0); }
  // body (below the neck) at GHOST_A, the head at HEAD_A
  const tmp = document.createElement("canvas"); tmp.width = W; tmp.height = H;
  const tg = tmp.getContext("2d")!; drawBody(tg);
  const grd = tg.createLinearGradient(0, hy + 150 * scale, 0, hy + 30 * scale);
  grd.addColorStop(0, `rgba(0,0,0,${GHOST_A * (1 - 0.35 * paint)})`); grd.addColorStop(1, `rgba(0,0,0,${HEAD_A})`);
  tg.globalCompositeOperation = "destination-in"; tg.fillStyle = grd; tg.fillRect(0, 0, W, H);
  g.globalAlpha = 1; g.drawImage(tmp, 0, 0);
  // (QA-B 10) THE POKE: both arms drawn again, much less see-through, so the finger going THROUGH the forearm reads at phone size
  if (armsK > 0.01) {
    const am = document.createElement("canvas"); am.width = W; am.height = H;
    const ag = am.getContext("2d")!, ap = new (p.constructor as new (g: CanvasRenderingContext2D) => Pen)(ag);
    ag.save(); ag.scale(scale, scale); ag.translate(-bb[0], -bb[1]);
    inkScaled(ap, ik, () => { const o = ap.ol; ap.ol = 5; rlArm(ap, s.armL); rlArm(ap, s.armR); ap.ol = o; });
    ag.restore();
    g.globalAlpha = 0.82 * armsK; g.drawImage(am, 0, 0);
  }
  g.restore();
};
const memeCards = (P: Place[], fx: FxPlace[], B: CamB, Pl: Plan, f: number) => {
  const M = memeAt(6, f / FPS), s = Pl.s, st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL) };
  const Bp = bodyPts(s.pelvis, s.lean), top = Bp.head[1] - 0.5 * UM;
  // the sweep front (card units): from under his soles (942) up past his hair (952)
  const front = lerp(990, top - 20, M.ghost);
  const ik = Math.round(inkK(B, Pl.K) * 20) / 20;
  if (M.ghost < 0.999) {
    windowed(P, B, `beanM|${fkey(st)}|${Math.round(front)}`, Pl.K, Pl.bb, (p) => {
      const g = p.g; g.save(); g.beginPath(); g.rect(-1e4, -1e4, 2e4, 1e4 + front); g.clip(); rlBean(p, s); g.restore();
    }, { shadow: false });
  }
  if (M.ghost > 0.001) {
    const bb = Pl.bb, bw = bb[2] - bb[0], bh = bb[3] - bb[1], ch = 1700, scale = ch / bh, cw = Math.round(bw * scale);
    const Cc = unitW(Pl.K, [(bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2]), n: V3 = [Math.sin(Pl.K.yaw), 0, Math.cos(Pl.K.yaw)];
    const hcY = Pl.hc[1], paint = M.paint, armsK = Math.round(20 * sm(cl01((f - 966) / 4)) * (1 - sm(cl01((f - 979) / 5)))) / 20;
    fx.push({
      key: `beanGhost|${fkey(st)}|${Math.round(front)}|${armsK}|${Math.round(paint * 20)}|${paint > 0.02 ? f : Math.floor(f / 2) % 2}|${ik}`, cw, ch,
      draw: (p) => ghostDraw(p, s, bb, scale, front, paint, f, hcY, ik, armsK),
      x: Cc[0] + n[0] * 0.012, y: Cc[1], z: Cc[2] + n[2] * 0.012, w: bw * SU * Pl.K.S, h: bh * SU * Pl.K.S, soft: true,
    });
  }
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, P = out.places;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    if (id === 6) memeCards(P, out.fx, B, Pl, f);
    else {
      const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL) };
      windowed(P, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p) => rlBean(p, s), { shadow: true });
    }
  }
  if (id === 3 || id === 4) crewCards(P, id, t, B, C, lt);
  if (id === 7) painterCards(P, id, t, B, C, lt);
  void FPS;
  return out;
};
