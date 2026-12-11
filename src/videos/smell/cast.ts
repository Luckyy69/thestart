// OWNER: agent c (cast + fx). Every CHARACTER card for "Home Smell" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, sleeveAt, catAt, hqAt, turnAt, memeAt, endAt, beanSoles, friendSoles, reporterSoles, catPos) + body.ts contracts
// (doorAt.handle, muteAt.C, micAt.head). Expressions land 0-3 frames before their word.
// ===================== THE HAND LAW (binding; CHANNEL SAFETY) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand) for EVERY hand of EVERY character (BEAN, the friend, the
//   reporter; the cat has paws). NO single extended finger anywhere: every hand is OPEN (palm up presenting / shrugging / welcoming), SPLAYED
//   (the meme), a FIST (the host's fist on the SIDE of his waist) or a GRIP (the door handle, the FOLLOW pole). Every twist through edge-on
//   goes through safeTurn. Arm moves blend WRIST TARGETS and re-solve (mixArmS) along paths OUT AT HIS SIDES (never across the chest/face).
//   THE SLEEVE TEST is a SHOULDER sniff: his LEFT shoulder hunches UP (a tee hump), his head turns + tilts onto it; both hands hang DOWN.
// BEAN (shots 1, 3, 4, 5; the spare BEAN drawing):
//   HOOK (frame 0 == 748): THE PROUD HOST: a huge smug grin (mouthS 1.3), smug lids + brows up, his RIGHT open palm up at shoulder height
//     presenting the room (screen-left, pulled in: fingertips ~0.44 m from his centre line = inside the frame), his LEFT fist on his waist
//     side (screen-right, elbow out); the pump idle (cyc) from frame 1. Oblivious blink on the boop (25), the proud lungful (63-80: nostrils
//     flare, eyes close, the head lifts a touch), bliss (eyes shut, content, a slow wobble), "Try it" cheeky brow + nod (136).
//   THE SLEEVE TEST (158-253): the shoulder hunch + head turn (yawHead) onto it, two big sniffs (nostrils flaring), deadpan "Nothing",
//     the smug palms-up shrug at chest height (shoulders up, head sunk).
//   THE DOOR (3): his RIGHT hand GRIPS doorAt.handle (EXACT) with his head turned to the door; the handle turn (lean back), THE YANK, the
//     squint in the flood, then he steps back to BEAN_HOST_L with a big welcoming open palm toward the friend, beaming, oblivious.
//   THE MEME (4) "THE GREEN PUFFER": the side-step, the shoulder sniff again, FREEZE (bulging eyes, tiny pupils, an "O"), the dawn, then
//     lips SEALED, cheeks balloon ENORMOUS (cast_nb puff: one inked silhouette), the GREEN TIDE rising chin -> brow (a sloshing gauge), fat
//     tear beads, the screen-right eye twitching (+ ticks), the hair tufts wilting, a held-breath tremble, arms rigid out, fingers spread.
//   FOLLOW (5): "PAH!" (a huge open mouth, cheeks deflating, the green draining), the FOLLOW sign high in his LEFT fist (screen-right, the
//     board above his hair), a proud grin + a wink on "facts"; THE LOOP: the sign POOFs (shrinks to 0), he swings back into THE HOST pose
//     through his SIDES = frame 0 exactly at 748.
// CARDS: window cards facing the camera's VIEW direction. Keys start "bean" for BEAN (world.ts never near-culls them) and encode ALL state.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, FPS, hookAt, sleeveAt, turnAt, memeAt, endAt, beanSoles, glide } from "./story";
import { camB, Card, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01, rgba, local } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth } from "./cast_nb";
import { B_A, TEE, STRIPE } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, handP, solveLeg, PALM_C, palmOf, mixHand, handAng } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP, SIGN_WU, SIGN_HU, SIGN_POLE_X, followSignRl } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { smChars, smCharHead } from "./cast_sm_chars";
import { doorAt } from "./body";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's SOLES (world): story beanSoles (QA-B A1: BEAN_DOOR_L now stands him within a normal arm's reach of the handle) */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "cat" | "reporter" | "friend";

const standLegs = (pelvis: P2, spread = 0.11, dx = 0): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + (sd * spread + dx) * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};
/** a step (frontal): the feet alternate a small lift on stride phase ph */
const walkLegs = (pelvis: P2, ph: number, amp = 1): [LegS, LegS] => {
  const s = Math.sin(ph * Math.PI * 2);
  const mk = (sd: number, up: number, dx: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + (sd * 0.11 + dx) * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.2, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd, rot: -sd * 0.2 * up / 0.05 } };
  };
  return [mk(-1, 0.05 * amp * Math.max(0, s), 0.02 * s * amp), mk(1, 0.05 * amp * Math.max(0, -s), 0.02 * s * amp)];
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, swing = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.07 * UM, S[1] + 0.47 * UM, (0.03 + swing) * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 });
/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI. */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** a crossfade between two mouths (nbHead mouthB / mouthK) */
const mouth2 = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.01) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.99) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; key: unknown[] };
const finish = (K: Card, J: Proj, st: RlBeanS, key: unknown[], extra: P2[] = [], o: { signC?: P2 } = {}): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const wide = 0.36 * UM + 0.32 * UM * Math.max(0, st.head.puff ?? 0);
  const pts: P2[] = [hc, [hc[0], hc[1] - 0.44 * UM], [hc[0] - wide, hc[1]], [hc[0] + wide, hc[1] + 0.2 * UM], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 990], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.18 * UM, A.W[1]], [A.W[0] - 0.18 * UM, A.W[1]], [A.W[0], A.W[1] - 0.2 * UM], [A.W[0], A.W[1] + 0.12 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.12 * UM), hc, tilt: st.headTilt, key, ...o };
};
const pose = (J: Proj, f: number, lt: number): RlBeanS => {
  const pelvis = PELVIS0, B = bodyPts(pelvis, 0), legs = standLegs(pelvis);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.mouth = "smile"; h.look = [0, 0];
  return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: legs[0], legL: legs[1], armR: restArm(J, B.shR, -1), armL: restArm(J, B.shL, 1), layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
};

// ======================================================================================================================
// THE ARMS (wrist targets re-solved at fixed lengths; every path runs out at his SIDES)
// ======================================================================================================================
/** THE HOST's presenting arm (his RIGHT, screen-left): an open palm UP at shoulder height, the forearm out to his side, the fingertips
 *  pulled in to ~0.44 m from his centre line (whole in C1hook); pump (-1..1) bobs it */
const presentArm = (J: Proj, S: P2, pump: number): ArmX =>
  arm3(J, S, [S[0] - 0.155 * UM, S[1] + (0.02 - 0.018 * pump) * UM, 0.15 * UM], [-1, 0.75, -0.25], { ...handP("open", -1, true), pt: 0.55 }, { ha: -1.38 + 0.06 * pump });
/** THE HOST's fist on the SIDE of his waist (his LEFT, screen-right), the elbow out (never in front of the pelvis) */
const hipArm = (J: Proj, S: P2): ArmX =>
  armOnto(J, S, [300 + 0.245 * UM, 975 - 0.75 * UM], 0.03 * UM, [0, -PALM_C], -Math.PI / 2 - 0.15, handP("fist", 1, false), [1, -0.1, -0.35]);
/** THE SHRUG (QA fix: no mixArmS of far-apart solutions): ONE wrist target travels rest -> OUT at his side -> palm UP at chest height beside
 *  the body (u 0..1), re-solved every frame; the elbow stays down + out at his side; the hand opens + turns OUTWARD (fingers sweep away from
 *  the body, never across the pelvis); the palm ends ~0.13 UM out from the shoulder (whole in C1sniff) */
const shrugArm = (J: Proj, S: P2, sd: -1 | 1, u = 1): ArmX => {
  const v = sm(u), out = -Math.sin(Math.PI * u) * 0.03;
  const T: [number, number, number] = [S[0] + sd * (lerp(0.07, 0.17, v) + out) * UM, S[1] + lerp(0.47, 0.21, sm(cl01((u - 0.1) / 0.9))) * UM, lerp(0.03, 0.15, v) * UM];
  const pole: [number, number, number] = [sd * lerp(1, 0.4, v), lerp(0.25, 1, v), lerp(-0.35, -0.1, v)];
  const rest = restArm(J, S, sd), h0 = handAng(rest), h1 = sd > 0 ? 1.15 : 2 * Math.PI - 1.15, H0 = h0 < 0 ? h0 + 2 * Math.PI : h0;
  return arm3(J, S, T, pole, mixHand(handP("rest", sd, false), { ...handP("open", sd, true), pt: 0.7 }, sm(cl01((u - 0.15) / 0.7))), { ha: lerp(H0, h1, sm(u)) });
};
/** THE WELCOME (his RIGHT arm toward the friend, screen-left): a big open palm up at chest height */
const welcomeArm = (J: Proj, S: P2): ArmX =>
  arm3(J, S, [S[0] - 0.14 * UM, S[1] + 0.12 * UM, 0.12 * UM], [-1, 0.8, -0.2], { ...handP("open", -1, true), pt: 0.5 }, { ha: -1.5 });
/** THE MEME: rigid arms OUT at his sides (nearly straight), fingers SPLAYED, palms to the lens */
const stiffArm = (J: Proj, S: P2, sd: -1 | 1, tr = 0): ArmX =>
  arm3(J, S, [S[0] + sd * (0.31 + 0.004 * tr) * UM, S[1] + 0.37 * UM, 0.03 * UM], [sd, -0.3, -0.2], handP("splay", sd, true), { ha: sd * 2.5 });
/** THE GREEN PUFFER's frozen JAZZ HANDS (QA-B A3/A5): open hands splayed, palms to the lens, at CHEST height just outside the shoulders and a
 *  little toward the lens (whole inside the tight C4puff frame); the wrist path from rest runs UP the hip SIDE (never across the pelvis) */
const jazzArm = (J: Proj, S: P2, sd: -1 | 1, tr = 0): ArmX =>
  arm3(J, S, [S[0] + sd * (0.0 + 0.004 * tr) * UM, S[1] + 0.16 * UM, 0.17 * UM], [sd * 0.35, 1, -0.25], handP("splay", sd, true), { ha: sd * 0.5 });
/** a GRIP at a card point (side sd), the hand axis ha */
const gripArm = (J: Proj, S: P2, sd: -1 | 1, P: P2, z: number, ha: number, pole?: [number, number, number]): ArmX =>
  armOnto(J, S, P, z, [0, -PALM_C], ha, handP("grip", sd, false), pole ?? [sd, 0.6, -0.3]);

// ---------------- THE FACES ----------------
/** THE PROUD HOST face (frame 0 == 748): k 0..1 */
const hostFace = (h: NbHeadS, s: RlBeanS, k: number) => {
  if (k < 0.001) return;
  mouth2(h, "smile", "grin", k); h.mouthS = 1 + 0.5 * k; h.mouthDy = 2 * k;   // (QA B#14) a HUGE smug grin
  h.brow = [lerp(h.brow[0], -13, k), lerp(h.brow[1], -16, k)]; h.browAsym = 9 * k; h.top = Math.max(h.top, 0.24 * k); h.blush = Math.max(h.blush, 0.35 * k);
  h.look = [lerp(h.look[0], 0, k), lerp(h.look[1], 0.05, k)];
  s.headTilt = lerp(s.headTilt, -0.07, k);
};
/** the tee HUMP of a hunched shoulder (drawn between the torso and the front arms): the shoulder line bulging up to S */
const humpDraw = (base: P2, S: P2, k: number) => (p: Pen) => {
  if (k < 0.01) return;
  const c: P2 = [(base[0] + S[0]) / 2, (base[1] + S[1]) / 2 + 0.02 * UM];
  local(p, c[0], c[1], Math.atan2(S[1] - base[1], S[0] - base[0]), () => {
    const L = Math.hypot(S[0] - base[0], S[1] - base[1]) / 2 + 0.06 * UM;
    p.ell(0, 0, L, 0.085 * UM, TEE, 5);
    p.clip([[-L, -0.01 * UM], [L, -0.01 * UM], [L, 0.03 * UM], [-L, 0.03 * UM]], () => p.ell(0, 0.01 * UM, L, 0.07 * UM, rgba(STRIPE, 0.9), 0));
  });
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
/** BEAN's card turned to face the camera's VIEW direction (parallel to the image plane: no squeeze off-axis) */
const faceCard = (O: V3, id: number, f: number): Card => { const Fw = camOf(id, f).F; return { O, S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 }; };
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t);
  // ---------------- 1 THE HOOK + THE SLEEVE TEST ----------------
  if (id === 1) {
    const Hk = hookAt(id, t), Sl = sleeveAt(id, t);
    const K = faceCard(O, id, f), J = projector(K, C), s = pose(J, f, lt), h = s.head;
    const lift = sm(Sl.lift), shrug = sm(Sl.shrug);
    s.lean = 0.05 * lift;
    const B = bodyPts(s.pelvis, s.lean);
    // shoulders: the LEFT one hunches up + in (the sleeve at his nose); both rise with the shrug
    const shR: P2 = [B.shR[0] - 0.02 * UM * shrug, B.shR[1] - 0.07 * UM * shrug], shL: P2 = [B.shL[0] - 0.03 * UM * lift + 0.02 * UM * shrug, B.shL[1] - 0.13 * UM * lift - 0.07 * UM * shrug];
    // the arms: THE HOST (to 118-132: down to rest through the sides), rest, THE SHRUG (221+)
    const pump = Hk.pump, host = sm(Hk.host);
    let aR = restArm(J, shR, -1), aL = restArm(J, shL, 1);
    if (host > 0.001) { aR = mixArmS(aR, presentArm(J, shR, pump), host); aL = mixArmS(aL, hipArm(J, shL), host); }
    if (shrug > 0.001) { aR = shrugArm(J, shR, -1, Sl.shrug); aL = shrugArm(J, shL, 1, Sl.shrug); }
    s.armR = safeTurn(aR, 1); s.armL = safeTurn(aL, 1);
    if (lift > 0.01) s.mid = { kind: "draw", draw: humpDraw([B.neck[0] + 0.05 * UM, B.neck[1] + 0.04 * UM], shL, lift) };
    // the breathing idle (loop-safe: pump is cyc) + the HOST face
    s.headDy = 0.006 * UM * pump * host;
    hostFace(h, s, Math.max(Hk.grin, 0) * (1 - Hk.cheeky));
    // the boop (25): ONE oblivious blink, still beaming
    if (f >= 25 && f < 31) h.top = Math.max(h.top, Math.sin((Math.PI * (f - 25)) / 6));
    // (QA) the BOOP reads: the puff squashes his nose from screen-left (24-32), it springs back
    if (f >= 24 && f < 33) h.press = -0.95 * Math.sin((Math.PI * (f - 24)) / 9);
    // the proud lungful (63-80): nostrils flare, eyes close, the head lifts a touch (the hair stays under the hook text)
    if (Hk.inhale > 0.01) {
      const q = Hk.inhale;
      h.nosR = h.nosL = q; h.top = Math.max(h.top, 0.75 * q); mouth2(h, h.mouth, "smile", q); h.mouthS = lerp(h.mouthS ?? 1, 1, q); h.mouthDy = lerp(h.mouthDy ?? 0, 0, q);
      h.brow = [lerp(h.brow[0], -16, q), lerp(h.brow[1], -18, q)]; s.headDy = (s.headDy ?? 0) - 0.012 * UM * q; s.headTilt = lerp(s.headTilt, -0.1, q);
    }
    // BLISS (80-110): eyes shut, a content smile, a slow head wobble
    if (Hk.bliss > 0.01) {
      const q = Hk.bliss;
      h.shut = q; mouth2(h, "smile", "content", q); h.mouthS = 1; h.mouthDy = 0; h.blush = Math.max(h.blush, 0.6 * q); h.brow = [lerp(h.brow[0], -10, q), lerp(h.brow[1], -12, q)];
      s.headTilt = lerp(s.headTilt, 0.07 * Math.sin(((f - 80) / 30) * Math.PI * 2), q);
    }
    // "Try it" (118-160): eyes on the lens, one brow cocked, a sly smirk + the nod on "it" (136)
    if (Hk.cheeky > 0.01) {
      const q = Hk.cheeky;
      mouth2(h, "grin", "smirk", q); h.mouthS = lerp(h.mouthS ?? 1, 1, q); h.mouthDy = 0; h.browAsym = lerp(h.browAsym, 20, q); h.brow = [lerp(h.brow[0], 4, q), lerp(h.brow[1], -2, q)];
      h.top = 0.18 * q; h.look = [0, 0]; s.headTilt = lerp(s.headTilt, 0.05, q);
    }
    if (Hk.nod > 0.02) { s.headDy = (s.headDy ?? 0) + 0.02 * UM * Hk.nod; h.wink = Math.min(1, 1.3 * Hk.nod); }
    // THE SLEEVE TEST: the head turns (to screen-right) + tilts down ONTO the hunched shoulder; two big sniffs
    if (lift > 0.001) {
      // (QA fix B#6) the FRONT head throughout (the yawed head's hair layer doubled the head + flipped 169/170, 204/205): the head TILTS hard
      // onto the hunched shoulder, the eyes slide down to it
      s.headYaw = 0; s.headTilt = lerp(s.headTilt, 0.42, lift); s.headDy = (s.headDy ?? 0) + 0.06 * UM * lift;
      h.look = [0.85 * lift, 0.7 * lift]; mouth2(h, h.mouth === "smirk" ? "smirk" : "smile", "tight", lift); h.browAsym = lerp(h.browAsym, 0, lift); h.brow = [lerp(h.brow[0], 6, lift), lerp(h.brow[1], 0, lift)];
      const sn = Sl.sniff * (0.45 + 0.55 * Math.sin(Math.PI * Sl.sniffPh));
      h.nosR = h.nosL = sn; h.top = Math.max(0.2 * lift, 0.85 * Sl.sniff); s.headDy = (s.headDy ?? 0) - 0.012 * UM * sn;
    }
    // "NOTHING" (205-222): the DEADPAN at the lens
    if (Sl.blank > 0.01) {
      const q = Sl.blank;
      h.top = lerp(h.top, 0.55, q); h.bot = 0.1 * q; mouth2(h, "tight", "flat", q); h.brow = [lerp(h.brow[0], 5, q), lerp(h.brow[1], 5, q)]; h.look = [0, 0]; h.browAsym = 0;
    }
    // THE SHRUG (221+): brows UP, the head sinks between the raised shoulders, a smug little smile
    if (shrug > 0.01) {
      h.top = lerp(h.top, 0.3, shrug); h.bot = 0; h.brow = [lerp(h.brow[0], -18, shrug), lerp(h.brow[1], -14, shrug)]; h.browAsym = 10 * shrug;
      mouth2(h, "flat", "content", Sl.smug); s.headDy = (s.headDy ?? 0) + 0.045 * UM * shrug; s.headTilt = 0.07 * shrug; h.blush = 0.3 * shrug;
    }
    return finish(K, J, s, [Math.round(lift * 40)]);
  }
  // ---------------- 3 THE FRONT DOOR ----------------
  if (id === 3) {
    const Tn = turnAt(id, t), greet = Tn.greet, rel = sm(Tn.release);
    const walking = greet > 0.001 && greet < 0.999;
    const K = faceCard(O, id, f), J = projector(K, C), s = pose(J, f, lt), h = s.head;
    // the handle turn (474-478) leans him back a touch (anticipation), the yank leans further, then he straightens
    const yank = Tn.open > 0 ? sm((f - 479) / 3) * (1 - sm((f - 485) / 8)) : 0;
    s.lean = 0.035 * Tn.handle * (1 - rel) + 0.06 * yank;
    if (walking) { const lg = walkLegs(s.pelvis, (f - 486) / 9.5, Math.sin(Math.PI * greet)); s.legR = lg[0]; s.legL = lg[1]; }
    const B = bodyPts(s.pelvis, s.lean);
    // the RIGHT arm (QA-B A1/A2): GRIPS the handle (a normal reach: he stands side-on at the latch), follows the yank's first ~20 deg, then
    // goes STRAIGHT from the handle to the WELCOME palm (both out at his side at chest/shoulder height: never down past the pelvis)
    const wel = welcomeArm(J, B.shR);
    let aR = wel;
    if (rel < 0.999) {
      const Hd = J.w3(doorAt(id, Math.min(t, 481 / FPS)).handle);   // (the hand lets go at ~20 deg: it never chases the swinging leaf)
      const g = gripArm(J, B.shR, -1, [Hd[0], Hd[1]], Hd[2], -Math.PI / 2 - 0.1 + 0.5 * Tn.handle, [-0.6, 0.6, -0.5]);
      aR = rel > 0.001 ? mixArmS(g, wel, rel) : g;
    }
    // (QA-B C20) before the blast he lowers the welcome palm down his SIDE (552-564): it never merges with the friend's pot / daisy
    const lower = sm((f - 552) / 12);
    if (lower > 0.001) aR = mixArmS(aR, restArm(J, B.shR, -1), lower);
    s.armR = safeTurn(aR, 1);
    s.armL = restArm(J, B.shL, 1, walking ? -0.05 * Math.sin(((f - 486) / 9.5) * Math.PI * 2) : 0);
    // the head: turned to the door (screen-left) while he opens it, then round to the friend / the lens
    s.headYaw = -1.0 * (1 - sm(greet * 1.4)) - 0.25 * sm(greet);
    h.look = [-0.7, 0.05]; mouth2(h, "smile", "tight", Tn.handle * (1 - yank));
    if (yank > 0.01) { h.brow = [-10 * yank, -12 * yank]; mouth2(h, "tight", "ooh", yank); }
    if (Tn.squint > 0.01) { h.top = 0.7 * Tn.squint; h.bot = 0.45 * Tn.squint; h.brow = [lerp(h.brow[0], 10, Tn.squint), lerp(h.brow[1], 2, Tn.squint)]; mouth2(h, "ooh", "tight", Tn.squint); }
    if (Tn.beam > 0.01 || greet > 0.3) {
      const q = Math.max(Tn.beam, sm((greet - 0.3) / 0.4));
      mouth2(h, "smile", "grin", q); h.mouthS = 1 + 0.2 * q; h.brow = [-12 * q, -14 * q]; h.blush = 0.45 * q; h.top = 0.15 * q;
    }
    // the friend's BLAST (569+): BEAN stays oblivious, still beaming
    return finish(K, J, s, [Math.round(greet * 40)]);
  }
  // ---------------- 4 THE MEME: THE GREEN PUFFER ----------------
  if (id === 4) {
    const M = memeAt(id, t);
    const stepping = M.step > 0.001 && M.step < 0.999;
    const K = faceCard(O, id, f), J = projector(K, C), s = pose(J, f, lt), h = s.head;
    if (stepping) { const lg = walkLegs(s.pelvis, (f - 597) / 10, Math.sin(Math.PI * M.step)); s.legR = lg[0]; s.legL = lg[1]; }
    const sn = sm(M.sniff), stiff = sm(M.stiff);
    s.lean = 0.04 * sn + 0.085 * sm(M.step) + 0.006 * M.tremble;   // (C4meme: the stiff lean keeps the puffed head centred after the side-step)
    const B = bodyPts(s.pelvis, s.lean);
    const shR: P2 = [B.shR[0], B.shR[1] - 0.05 * UM * stiff], shL: P2 = [B.shL[0] - 0.03 * UM * sn, B.shL[1] - 0.13 * UM * sn - 0.05 * UM * stiff];
    let aR = restArm(J, shR, -1), aL = restArm(J, shL, 1);
    if (stiff > 0.001) { aR = mixArmS(aR, jazzArm(J, shR, -1, M.tremble), stiff); aL = mixArmS(aL, jazzArm(J, shL, 1, -M.tremble), stiff); }
    s.armR = safeTurn(aR, 1); s.armL = safeTurn(aL, 1);
    if (sn > 0.01) s.mid = { kind: "draw", draw: humpDraw([B.neck[0] + 0.05 * UM, B.neck[1] + 0.04 * UM], shL, sn) };
    // before the sniff: oblivious, content
    mouth2(h, "smile", "content", 1 - sn); h.brow = [-6, -8];
    // (risk: doubled heads) the FRONT head throughout: it TILTS onto the hunched shoulder, the eyes slide down to it (as in shot 1)
    if (sn > 0.001) { s.headYaw = 0; s.headTilt = 0.4 * sn; s.headDy = 0.05 * UM * sn; h.look = [0.6, 0.6]; h.top = 0.8 * sn; h.nosR = h.nosL = sn; mouth2(h, "smile", "tight", sn); }
    // FREEZE (612) + the dawn: eyes POP wide, tiny pupils, an "O", brows shooting up
    if (M.freeze > 0.01) {
      const q = M.freeze * (1 - sm((f - 619) / 2));
      h.bulge = Math.max(q, 0.55 * M.meme); h.R = h.R * (1 - 0.45 * M.freeze); h.top = lerp(h.top, 0, M.freeze); h.look = [0, 0];
      h.brow = [lerp(h.brow[0], -24, M.dawn), lerp(h.brow[1], -16, M.dawn)]; mouth2(h, "tight", "gasp", q);
      h.nosR = h.nosL = 0;
    }
    // THE GREEN PUFFER (621+): lips SEALED, cheeks ENORMOUS, the green tide, tears, twitch, the tufts wilt
    if (M.meme > 0.01) {
      mouth2(h, "gasp", "sealed", sm((f - 619) / 2.5));
      h.puff = M.puff * 1.3; /* (cam pass) the BIG balloon cheeks (puffCheek caps at 1.3) */ h.green = M.green; h.tidePh = f / 22; h.tears = M.tears; h.wiltH = M.wilt;
      h.twitchE = Math.max(0, M.twitch) * 0.85; h.tick = cl01(Math.abs(M.twitch) * 1.4) * (f >= 640 ? 1 : 0);
      h.brow = [-22 + 3 * M.tremble, -4]; h.browAsym = 0; h.blush = 0.2; h.nosR = h.nosL = -0.25;
      s.headDy = 0.006 * UM * M.tremble; s.glisten = Math.max(M.tears, 0.4 * M.meme);
    }
    return finish(K, J, s, [Math.round(M.puff * 40), Math.round(M.green * 60), Math.round(M.twitch * 10)]);
  }
  // ---------------- 5 FOLLOW + THE LOOP ----------------
  const E = endAt(id, t), K = faceCard(O, id, f), J = projector(K, C), s = pose(J, f, lt), h = s.head, extra: P2[] = [];
  const B = bodyPts(s.pelvis, 0);
  let signC: P2 | undefined;
  const host = sm(E.host);
  // the sign arm: his LEFT fist high beside his head (screen-right) rising 660-669; after the poof it comes down through his side to the hip
  const up = sm((f - 660) / 8);
  const gUp = gripArm(J, B.shL, 1, [300 + SIGN_GX * UM, 975 - (SIGN_GY + 0.04 * Math.max(0, E.sign - 1)) * UM], 0.1 * UM, 0.04, [1, 0.5, -0.4]);
  const stiffL = jazzArm(J, B.shL, 1), stiffR = jazzArm(J, B.shR, -1);
  let aL = mixArmS(stiffL, gUp, up);
  // (QA-B A4) THE LOOP swing: both arms travel through a waypoint OUT at his side (never across the belly / pelvis)
  const via = (A0: ArmX, Mw: ArmX, B0: ArmX, u: number) => (u < 0.5 ? mixArmS(A0, Mw, sm(u * 2)) : mixArmS(Mw, B0, sm(u * 2 - 1)));
  const sideL = arm3(J, B.shL, [B.shL[0] + 0.3 * UM, B.shL[1] + 0.16 * UM, 0.02 * UM], [1, 0.3, -0.4], handP("fist", 1, false), { ha: 2.3 });
  const sideR = arm3(J, B.shR, [B.shR[0] - 0.3 * UM, B.shR[1] + 0.2 * UM, 0.04 * UM], [-1, 0.4, -0.3], { ...handP("open", -1, true), pt: 0.3 }, { ha: -2.0 });
  if (host > 0.001) aL = via(gUp, sideL, hipArm(J, B.shL), host);
  s.armL = safeTurn(aL, 1);
  // (QA-B A2) the jazz hand drops to rest through a waypoint OUT at his side (never past the waistband front)
  const outR = arm3(J, B.shR, [B.shR[0] - 0.13 * UM, B.shR[1] + 0.34 * UM, 0.08 * UM], [-0.6, 0.6, -0.3], { ...handP("open", -1, true), pt: 0.3 }, { ha: -2.1 });
  const dR = cl01((f - 660) / 10);
  let aR = dR < 0.5 ? mixArmS(stiffR, outR, sm(dR * 2)) : mixArmS(outR, restArm(J, B.shR, -1), sm(dR * 2 - 1));
  if (host > 0.001) aR = via(aR, sideR, presentArm(J, B.shR, E.pump), host);
  s.armR = safeTurn(aR, 1);
  const k = Math.min(1, E.sign) * (1 - E.poof);
  if (f < 718 && E.sign > 0.001) {
    const Wp = palmOf(gUp), c: P2 = [Wp[0] + SIGN_DX * UM, Wp[1] - SIGN_DY * UM];
    s.preL = { kind: "draw", draw: (p) => smallSign(p, c, Wp, k) };
    signC = [lerp(Wp[0], c[0], k), lerp(Wp[1], c[1], k)];   // the board's drawn centre (it shrinks toward the fist in the poof)
    extra.push([c[0] + SIGN_WU * SIGN_K / 2 + 10, c[1] - SIGN_HU * SIGN_K / 2 - 10], [c[0] - SIGN_WU * SIGN_K / 2, c[1] + SIGN_HU * SIGN_K / 2]);
  }
  // "PAH!" (660-670): a huge open mouth, the cheeks deflating, the green draining; then the relieved proud grin, the wink, THE HOST
  h.puff = E.puff * 1.3; h.green = E.green; h.tidePh = f / 22;
  const pah = cl01(E.exhale * 1.4) * (1 - sm((f - 668) / 5));
  if (f < 674) { mouth2(h, "sealed", "gasp", sm((f - 660) / 1.5)); h.mouthS = 1 + 0.45 * pah; h.brow = [-20, -12]; h.top = 0.35 * pah; h.bulge = 0.3 * (1 - sm((f - 660) / 8)); }
  const gr = Math.max(E.grin * (1 - host), 0);
  if (f >= 666) { mouth2(h, h.mouth, "grin", sm((f - 666) / 6) * gr); h.mouthS = lerp(h.mouthS ?? 1, 1.1, sm((f - 666) / 6)); h.brow = [lerp(-20, -10, sm((f - 666) / 6)), lerp(-12, -12, sm((f - 666) / 6))]; h.blush = 0.4; }
  if (E.wink > 0.05) { h.wink = Math.min(1, 1.3 * E.wink); s.headTilt = 0.06 * E.wink; }
  if (f >= 676 && f < 712) h.look = [0.25 * sm((f - 676) / 6) * (1 - sm((f - 690) / 6)), -0.35 * sm((f - 676) / 6) * (1 - sm((f - 690) / 6))];
  // THE LOOP: the HOST face + the breathing idle land EXACTLY on frame 0's
  if (E.smug > 0.001 || host > 0.001) { const q = Math.max(sm(E.smug), host); hostFace(h, s, q); h.mouthS = lerp(1.1, 1.5, q); h.mouthDy = 2 * q; h.brow = [-13 * q + -10 * (1 - q), -16 * q - 12 * (1 - q)]; h.blush = lerp(0.4, 0.35, q); }
  s.headDy = 0.006 * UM * E.pump * host;
  return finish(K, J, s, [Math.round(k * 50), Math.round(E.puff * 40), Math.round(E.green * 60)], extra, { signC });
};
/** THE FOLLOW SIGN (5): SIGN_K x the board (0.48 x 0.21 m: "FOLLOW" ~10 % of the C5follow frame), beside + ABOVE his head (screen-right: the
 *  board's bottom clears his hair), the pole held high in his LEFT fist */
const SIGN_K = 0.6, SIGN_GX = 0.27, SIGN_GY = 1.2, SIGN_DX = 0.02, SIGN_DY = 0.47;
const smallSign = (p: Pen, c: P2, grip: P2, k: number) => {
  const g = p.g;
  if (k < 0.02) return;
  // the pole shortens with the board (it grows out of his fist: never a bare stick)
  const top: P2 = [lerp(grip[0], c[0], k), lerp(grip[1], c[1], k)];
  g.lineCap = "butt"; p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM + 9, "#241726"); p.stroke([top, [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM, "#c8925a"); g.lineCap = "round";
  const kk = SIGN_K * k, px = c[0] + SIGN_POLE_X;
  g.save(); g.translate(top[0], top[1]); g.scale(kk, kk); g.translate(-c[0], -c[1]);
  followSignRl(p, c, [px, c[1]], 1);
  g.restore();
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 3 || id === 4 || id === 5;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return smCharHead(id, t, who);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** a character's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who === "bean" && beanShot(id)) { const P = planAt(id, t); return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * B_A])); }
  return at(headAt(id, t, who), 0, -0.1, 0.02);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball; follows the head turn in the shoulder sniff) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.25, 0.02);
  const P = planAt(id, t), yaw = P.s.headYaw;
  return unitW(P.K, hpt(P.hc, P.tilt, [Math.abs(yaw) > 1e-3 ? B_A * Math.sin(0.8 * yaw) : 0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.32, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, -0.15 * B_A]));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left), L = his LEFT (screen-right) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** BEAN's LEFT SHOULDER (world: the sleeve he sniffs; fx's sniff streaks run from here to noseAt) */
export const sleeveAtW = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0.16, 1.0, 0);
  const P = planAt(id, t);
  return unitW(P.K, [P.s.armL.S[0], P.s.armL.S[1]]);
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 5); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), mid: s.mid ? 1 : 0, preL: s.preL ? 1 : 0, x: Pl.key };
    windowed(out.places, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => rlBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2], 1, 0.75);
  }
  smChars(out, B, id, t, C);
  void FPS; void glide; void mixHand; void stiffArm;
  return out;
};
