// OWNER: agent c (cast + fx). Every CHARACTER card for "Spare Part" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (hookAt, testAt, nameAt, rowAt, swingAt, apeAt, turnAt, cordStateAt, fixAt, memeAt, endAt, the soles) + body.ts contracts
// (cordAt ends, buttonAt, vineAt). Expressions land 0-3 frames before their word.
// ===================== THE HAND LAW (binding; ghost / twonose / rumble / float / mirror QA; CHANNEL SAFETY) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE finger; there is NO single extended finger
//   in this short. THE TEST HAND (cast_sp_hand) = the thumb meets the pinky while the index + middle + ring stay up TOGETHER (one even block).
//   Every other hand is OPEN, a FIST (the flex) or a GRIP. Every hand twisting through edge-on goes through safeTurn. Arm moves blend the WRIST
//   TARGETS and re-solve (never two far-apart solutions mixed: QA mirror A1); multi-stage moves go through WAYPOINTS out at his SIDE (the flex
//   comes down + goes up through the sides, elbows out; the meme arm goes behind his back through his side). Faces never cropped (the card bb
//   always includes the hair). Nothing long / rounded / skin-coloured at hip level; no hands meeting at the crotch.
// BEAN (shots 1, 2 (one of the lineup: BEAN_ROW), 5, 6; the mirror BEAN: SAME drawing, striped tee, messy hair, red nose, frontal):
//   HOOK (frame 0 == 984): the double-biceps flex (fists by the ears, elbows out, BICEPS BUMPS in the sleeve, pumping on cyc), cocky grin; the
//     "muscle" hop (a squash before, a hop, a squash on landing) + the bump swelling; "other" 37: the grin freezes, eyes slide to his right
//     arm; the right arm comes DOWN OUT THROUGH HIS SIDE and up in front (palm up, inspect), suspicious squint; the left arm lowers through its
//     side; "try it" 74-86: THE TEST POSE (the forearm up out to his side, palm to the lens, pulled toward the lens), a nod + wink on "it".
//   THE TEST (101-288) THE TEST HAND big; his face acts it (concentrating, AMAZED on the pop, delighted). THE NAME (306-357): the wrist held
//     up like a trophy, chin up; his LEFT hand presents the label stand (open palm, chest height, screen-right), proud.
//   THE LINEUP (2): BEAN is the lineup's BEAN_ROW-th bean (the architect's note: BEAN must not vanish 357-797): his wrist pops with the
//     others, he beams, then stares at the friend with the rest.
//   THE MEME (5): the stroll (a walk cycle, arms swinging at the sides, whistling) with a cream PRICE TAG "SPARE" on a red string tied round
//     his RIGHT wrist; he lifts the wrist beside his face + reads it; HORROR (jaw drop, huge eyes, the tag trembling); he whips the arm BEHIND
//     HIS BACK through his side (the tag peeks out by his hip, swinging) and puts on THE SHOPLIFTER WHISTLE: pursed lips, brows high, eyes
//     darting, a sweat bead, then the side-eye at the crew rising behind the hedge (screen-right).
//   FOLLOW (6): the FOLLOW sign high in his LEFT fist (screen-right, beside + above his head), the tag still on his right wrist (arm relaxed),
//     a proud grin + a wink on "facts"; THE LOOP: the sign + the tag POOF (shrink to 0 in fx puffs), he rises into the double-biceps flex
//     through his SIDES = frame 0 exactly at 984.
// CARDS: window cards. BEAN's key starts "bean" (world.ts never near-culls it) and encodes ALL its draw state.
import { Pen, INK } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, FPS, hookAt, testAt, nameAt, rowAt, memeAt, endAt, beanSoles, rowSoles, SP_PAL, TEST_WRIST, TestPose, cycSin, BEAN_L, PARK } from "./story";
import { camB, Card, cardOf, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, rgba, rrect, WHITE, local, mixP, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, mU, LegS, handP, mixHand, solveLeg, PALM_C, palmOf, ARM_W, INK_W, angOf, V3u, L_UP, L_FORE } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP, SIGN_WU, SIGN_HU, SIGN_POLE_X, followSignRl } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { spChars, spCharHead } from "./cast_sp_chars";
import { testHandP, tendonOver, wristUnder, ROW_HK } from "./cast_sp_hand";
import { spareTag, tagCentre } from "./props_sp_tag";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** (architect's note: BEAN on screen 357-797) BEAN stands in THE LINEUP as row bean BEAN_ROW (the row's 5 generic folk take the other slots;
 *  the friend stays FRIEND_I). Contract change for the lead: beanSoles(2) = rowSoles(BEAN_ROW). */
export const BEAN_ROW = 3;
/** BEAN's SOLES (world): story beanSoles, + the lineup slot in shot 2 */
export const beanAt = (id: number, t: number): V3 => (id === 2 ? rowSoles(BEAN_ROW) : beanSoles(id, t));
export type Who = "bean" | "friend" | "row" | "ape" | "chief" | "nurse";

const standLegs = (pelvis: P2, spread = 0.11): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};
/** the walk (frontal stroll): feet alternate a little lift + a sway, ph 0..1 the stride */
const walkLegs = (pelvis: P2, ph: number): [LegS, LegS] => {
  const s = Math.sin(ph * Math.PI * 2);
  const mk = (sd: number, up: number, dx: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + (sd * 0.1 + dx) * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.2, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd, rot: -sd * 0.25 * up / 0.05 } };
  };
  return [mk(-1, 0.05 * Math.max(0, s), 0.03 * s), mk(1, 0.05 * Math.max(0, -s), 0.03 * s)];
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, palm = false, swing = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.07 * UM, S[1] + 0.47 * UM, (0.03 + swing) * UM], [sd, 0.25, -0.35], handP("rest", sd, palm), { ex: -sd * 0.12 });
/** (ghost QA-A 1, CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick (= a
 *  lone raised finger at phone size). Wherever a hand is near edge-on (|sin tw| high) it is turned toward HORIZONTAL (dir +1 = the fingers out
 *  to his side, -1 = toward his midline) and its fingers CUP (graded curls: a fanned claw profile, never one stick). 0 effect at tw 0 / PI. */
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

/** extra BEAN-card drawings (all state in `key`): the biceps bumps, the price tag (front / behind him), the FOLLOW sign is s.preL */
type Extra = { bumps?: { k: number }; tag?: { w: P2; ang: number; k: number; behind: boolean; tremble: number; textA?: number }; key: unknown[] };
type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; wrist?: P2; tagC?: P2; ex: Extra };
const finish = (K: Card, J: Proj, st: RlBeanS, ex: Extra, extra: P2[] = [], o: { signC?: P2; wrist?: P2; tagC?: P2 } = {}): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [Bp.head, [Bp.head[0], Bp.head[1] - 0.42 * UM], [Bp.head[0] - 0.29 * UM, Bp.head[1]], [Bp.head[0] + 0.29 * UM, Bp.head[1]], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 975], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.17 * UM, A.W[1]], [A.W[0] - 0.17 * UM, A.W[1]], [A.W[0], A.W[1] - 0.2 * UM]);
  if (ex.tag) { const c = tagCentre(ex.tag.w, ex.tag.ang, ex.tag.k, UM), k = ex.tag.k; pts.push([c[0] - 0.27 * UM * k, c[1] - 0.2 * UM * k], [c[0] + 0.27 * UM * k, c[1] + 0.2 * UM * k]); }
  return { K, J, s: st, bb: bbOf(pts, 0.12 * UM), hc, tilt: st.headTilt, ex, ...o };
};
const pose = (J: Proj, f: number, lt: number): RlBeanS => {
  const pelvis = PELVIS0, B = bodyPts(pelvis, 0), legs = standLegs(pelvis);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.mouth = "smile"; h.look = [0, 0];
  return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: legs[0], legL: legs[1], armR: restArm(J, B.shR, -1), armL: restArm(J, B.shL, 1), layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
};

// ======================================================================================================================
// THE ARMS (re-solved wrist targets; waypoints at his SIDES)
// ======================================================================================================================
/** THE FLEX (sd -1 his right = screen-left, +1 his left): the fist up by his ear, the elbow out + up; pump (-1..1) lifts it a touch */
// (QA-B 10) a real DOUBLE-BICEPS: the upper arm OUT level with the shoulder, the elbow bent ~90 deg, the forearm UP, the fist by his ear
// turned in (the curled fingers toward the lens); pump (-1..1) curls the fist in + up a touch (the bump swells with it)
const flexArm = (J: Proj, S: P2, sd: -1 | 1, hc: P2, pump: number): ArmX => {
  void hc;
  const E: P2 = [S[0] + sd * 0.95 * L_UP, S[1] + 0.02 * UM], W: P2 = [E[0] - sd * (0.1 + 0.02 * pump) * L_FORE, E[1] - (0.95 + 0.015 * pump) * L_FORE];
  return arm3(J, S, [W[0], W[1], 0.03 * UM], [sd, 1.2, 0.05], handP("fist", sd, true), { ha: -sd * (0.32 + 0.06 * pump) });
};
/** the waypoint OUT AT HIS SIDE (a relaxed open hand at shoulder height, the arm out wide: the flex comes down / goes up through here) */
const sideArm = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] + sd * 0.4 * UM, S[1] + 0.2 * UM, 0.04 * UM], [sd * 0.3, 1, -0.3], handP("rest", sd, false), { ha: sd * 1.9 });
/** THE TEST POSE (his RIGHT arm): the forearm up out to his side, the PALM TO THE LENS, pulled toward the lens (TEST_WRIST) + the tendon */
const testArm = (J: Proj, S: P2, T: TestPose, lift = 0, skin = SKIN_B, tremble = 0, row = false, pull = 0): ArmX => {
  // (row) the lineup's raised variant: the hand ABOVE head level beside his head, so it never covers a neighbour's face
  const W: V3u = row ? [300 - 0.3 * UM, 975 - 1.42 * UM, 0.12 * UM] : [300 + (TEST_WRIST[0] + pull) * UM + 0.6 * tremble, 975 - (TEST_WRIST[1] + lift) * UM, TEST_WRIST[2] * UM];
  // (QA-A 7) the wrist BENDS on "wrist": the hand tips toward the lens (testHandP pt) AND swings off the forearm line in the frame
  const A = arm3(J, S, W, [-0.45, 1, 0.15], testHandP(T, -1), { ha: 0.04 - (row ? 0 : 0.2 * sm(T.flex)), bridge: "none" });
  const fa = angOf([A.W[0], A.W[1]], [A.E[0], A.E[1]]) - (A.ha ?? 0);
  return { ...A, hk: (A.hk ?? 1) * (row ? ROW_HK : 1), under: wristUnder(skin, fa), over: tendonOver(T, skin, fa) };
};
/** THE INSPECT: the right forearm up in front of his chest, the open palm up toward his face (tipped), him peering at it */
const inspectArm = (J: Proj, S: P2, hc: P2): ArmX => {
  const H = { ...handP("open", -1, true), pt: 0.75 };
  return armOnto(J, S, [hc[0] - 0.16 * UM, hc[1] + 0.42 * UM], 0.24 * UM, [0, -PALM_C], 0.95, H, [-1, 0.7, -0.2]);
};
/** a GRIP at a card point (side sd), the hand axis ha */
const gripArm = (J: Proj, S: P2, sd: -1 | 1, P: P2, z: number, ha: number, pole?: [number, number, number]): ArmX =>
  armOnto(J, S, P, z * UM, [0, -PALM_C], ha, handP("grip", sd, false), pole ?? [sd, 0.6, -0.3]);
/** (cam pass) THE PROUD EXHIBIT (his LEFT arm, C1name): the fist ON HIS HIP, the elbow out (the lectern label stands in front of him: the
 *  hand never near it). u 0 = the rest arm's target .. 1 = on the hip (targets blend, re-solved) */
const hipArm = (J: Proj, S: P2, u: number): ArmX =>
  arm3(J, S, [S[0] + 0.07 * UM, S[1] + lerp(0.47, 0.36, u) * UM, 0.03 * UM], [1, lerp(0.25, -0.15, u), -0.3], mixHand(handP("rest", 1, false), handP("fist", 1, false), u), { ex: -0.12 * (1 - u) });
export const presentArm = (J: Proj, S: P2): ArmX => {
  const H = { ...handP("open", 1, true), pt: 0.55 };
  return arm3(J, S, [S[0] + 0.34 * UM, S[1] + 0.2 * UM, 0.12 * UM], [0.4, 1, -0.2], H, { ha: 1.75 });
};
/** a staged arm move: A -> B -> C through B (u 0..1) */
const via = (A: ArmX, Bw: ArmX, C: ArmX, u: number, split = 0.5): ArmX => (u < split ? mixArmS(A, Bw, sm(u / split)) : mixArmS(Bw, C, sm((u - split) / (1 - split))));

// ---------------- THE PRICE TAG (card units): a cream card on a red string, "SPARE" ----------------
/** the tag size (metres): big enough to read in C5meme when he lifts it (>= 6 % of the frame height) */
const TAG_W = 0.23, TAG_H = 0.125, TAG_L = 0.075;
const tagDraw = (p: Pen, w: P2, ang: number, k: number, tremble = 0) => {
  if (k < 0.01) return;
  const g = p.g, L = TAG_L * UM * k, c: P2 = [w[0] + Math.sin(ang) * L + tremble, w[1] + Math.cos(ang) * L], tw = TAG_W * UM * k, th = TAG_H * UM * k;
  // the string: a loop round the wrist + the run to the tag's eyelet
  p.ell(w[0], w[1], 0.03 * UM * k, 0.012 * UM * k, null, 0);
  g.save(); g.lineCap = "round";
  p.stroke([w, c], 5 * k + 3.2, INK); p.stroke([w, c], 5 * k, SP_PAL.tagString);
  g.restore();
  local(p, c[0], c[1], -ang * 0.6, () => {
    // a shipping-tag shape: the eyelet end clipped (top), hanging from its top centre
    const pts: P2[] = [[-tw * 0.32, 0], [tw * 0.32, 0], [tw / 2, th * 0.22], [tw / 2, th], [-tw / 2, th], [-tw / 2, th * 0.22]];
    p.poly(pts.map(([x, y]) => [x + 5, y + 7] as P2), rgba(INK, 0.22), 0);
    p.poly(pts, SP_PAL.tag, 5.5);
    p.clip(pts, () => p.poly([[-tw / 2, th * 0.72], [tw / 2, th * 0.62], [tw / 2, th], [-tw / 2, th]], rgba("#e8d4a8", 0.55), 0));
    p.ell(0, th * 0.1, 0.012 * UM * k, 0.012 * UM * k, "#c8b890", 3);
    p.ell(0, th * 0.1, 0.019 * UM * k, 0.019 * UM * k, null, 2.4);
    // "SPARE": bold dark capitals filling the tag
    g.save(); g.fillStyle = SP_PAL.tagText; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `900 ${Math.round(th * 0.5)}px 'DejaVu Sans', 'Arial Black', sans-serif`;
    const m = g.measureText("SPARE").width, sx = Math.min(1, (tw * 0.86) / Math.max(1, m));
    g.translate(0, th * 0.6); g.scale(sx, 1); g.fillText("SPARE", 0, 0); g.restore();
  });
};
/** the BICEPS BUMPS of the flex (drawn on top of the upper arms, beyond the sleeve) */
const bumpDraw = (p: Pen, A: ArmX, k: number) => {
  const S: P2 = [A.S[0], A.S[1]], E: P2 = [A.E[0], A.E[1]], W: P2 = [A.W[0], A.W[1]], L = Math.hypot(E[0] - S[0], E[1] - S[1]);
  if (L < 0.12 * UM || k < 0.01) return;
  const d: P2 = [(E[0] - S[0]) / L, (E[1] - S[1]) / L], n0: P2 = [-d[1], d[0]];
  // (QA fix A#7) the bump bulges toward the forearm (the top of the flexed arm); pick the ellipse half on THAT side (no skin over the sleeve)
  const up = n0[0] * (W[0] - S[0]) + n0[1] * (W[1] - S[1]) > 0, n: P2 = up ? n0 : [-n0[0], -n0[1]];
  const c = mixP(S, E, 0.7), r = ARM_W * (0.42 + 0.34 * k), o = ARM_W * 0.22;
  const C: P2 = [c[0] + n[0] * o, c[1] + n[1] * o], an = Math.atan2(d[1], d[0]), a0 = up ? 0 : Math.PI;
  p.g.save();
  p.g.fillStyle = INK; p.g.beginPath(); p.g.ellipse(C[0], C[1], r * 1.25 + INK_W, r + INK_W, an, a0, a0 + Math.PI); p.g.fill();
  p.g.fillStyle = SKIN_B; p.g.beginPath(); p.g.ellipse(C[0], C[1], r * 1.25, r, an, a0 - 0.03, a0 + Math.PI + 0.03); p.g.fill();
  p.g.restore();
  p.ell(C[0] - d[0] * r * 0.2 + n[0] * r * 0.5, C[1] - d[1] * r * 0.2 + n[1] * r * 0.5, r * 0.45, r * 0.2, rgba(WHITE, 0.6), 0, 0, 360, an * 180 / Math.PI);
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
/** BEAN's card turned to face the camera's VIEW direction (parallel to the image plane: no squeeze when he is off the lens axis) */
const faceCard = (O: V3, id: number, f: number): Card => { const Fw = camOf(id, f).F; return { O, S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 }; };
/** the hook's loop-safe life (cyc: equal at 0 and 984): the head bobs with the pump */
const flexLife = (s: RlBeanS, f: number, k: number) => { s.headDy = (s.headDy ?? 0) + 2.5 * k * cycSin(f, 1, 0.25); };
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), O = beanAt(id, t);
  // ---------------- 1 THE HOOK + THE TEST + THE NAME ----------------
  if (id === 1) {
    const Hk = hookAt(id, t), Te = testAt(id, t), Nm = nameAt(id, t);
    // the "muscle" hop: a squash (15-18), the hop (18-28), the landing squash (28-32)
    const hop = f >= 18 && f < 28 ? 0.045 * Math.sin((Math.PI * (f - 18)) / 10) : 0, squash = f >= 14 && f < 18 ? sm((f - 14) / 3) : f >= 18 && f < 20 ? 1 - sm((f - 18) / 2) : f >= 27 && f < 33 ? Math.sin((Math.PI * (f - 27)) / 6) : 0;
    // (QA-A 2/6) shot 1's card faces the camera's VIEW direction (parallel to the image plane), not its position: in C1hand (the camera
    // 0.5 m to his right, looking straight ahead) a position-facing card was yawed 41 deg and squeezed the test hand + wrist to 75 % width
    const K: Card = faceCard(at(O, 0, hop, 0), id, f), J = projector(K, C);
    const s = pose(J, f, lt), h = s.head;
    s.pelvis = [PELVIS0[0], PELVIS0[1] + 0.025 * UM * squash];
    const B = bodyPts(s.pelvis, 0), hc: P2 = [B.head[0], B.head[1]];
    const legs = standLegs(s.pelvis, 0.12); s.legR = legs[0]; s.legL = legs[1];
    // THE RIGHT ARM: flex -> (44-52) out to his side -> (52-60) the inspect -> (72-86) THE TEST POSE (held to the cut)
    const fR = flexArm(J, B.shR, -1, hc, Hk.pump), sR = sideArm(J, B.shR, -1);
    let armR: ArmX = fR;
    if (f >= 44) armR = via(fR, sR, inspectArm(J, B.shR, hc), sm((f - 44) / 16), 0.5);
    let wrist: P2 | undefined;
    if (Te.present > 0.001) {
      // (cam pass) THE EXHIBIT pulls the trophy wrist in beside his head (+0.14 m) and up: C1name frames him + the lectern label in front
      const ex1 = sm(Nm.exhibit), lift = 0.02 * ex1, A = testArm(J, B.shR, Te, lift, SKIN_B, Te.tremble, false, 0.17 * ex1);
      armR = mixArmS(armR, A, sm(Te.present)); wrist = [A.W[0], A.W[1]];
    }
    s.armR = safeTurn(armR, 1);
    if (Te.present > 0.3) s.layerR = "top";
    // THE LEFT ARM: flex -> (60-72) down through his side -> rest; (308+) the present toward the label
    const fL = flexArm(J, B.shL, 1, hc, Hk.pump);
    let armL: ArmX = f < 60 ? fL : via(fL, sideArm(J, B.shL, 1), s.armL, sm((f - 60) / 14), 0.45);
    if (Nm.exhibit > 0.001) armL = mixArmS(armL, hipArm(J, B.shL, sm(Nm.exhibit)), sm(Math.min(1, Nm.exhibit * 3)));
    s.armL = safeTurn(armL, 1);
    // THE FACE
    const grin = Hk.grin;
    mouth2(h, "smile", "grin", grin); h.brow = [-8 * grin, -10 * grin];
    if (f < 40) flexLife(s, f, 1 - sm((f - 34) / 6));
    if (f < 40) { const q = 1 - sm((f - 34) / 6); h.top = 0.28 * q; h.browAsym = 14 * q; s.headTilt = (s.headTilt ?? 0) - 0.05 * q; }
    if (f >= 37 && f < 101) { const u = sm((f - 37) / 6) * (1 - sm((f - 74) / 8)); h.look = [-0.75 * u, 0.35 * u]; }
    if (Hk.suspicious > 0.01) {
      const q = Hk.suspicious;
      h.top = 0.38 * q; h.bot = 0.22 * q; h.browAsym = 20 * q; h.brow = [lerp(h.brow[0], 12, q), lerp(h.brow[1], -2, q)]; mouth2(h, "grin", "tight", Math.max(q, 1 - grin));
      s.headTilt = -0.06 * q;
    }
    if (f >= 72 && f < 101) { const u = sm((f - 74) / 6); h.look = [lerp(h.look[0], -0.85, u), lerp(h.look[1], -0.25, u)]; mouth2(h, "tight", "smirk", u); }
    if (Hk.nod > 0.02) { h.wink = Math.min(1, 1.4 * Hk.nod); s.headDy = (s.headDy ?? 0) + 5 * Hk.nod; s.headTilt += 0.05 * Hk.nod; }
    if (Nm.focus > 0.01) { h.brow = [lerp(h.brow[0], 7, Nm.focus), lerp(h.brow[1], 2, Nm.focus)]; mouth2(h, "smirk", "tongue", Nm.focus); h.look = [-0.85 * Nm.focus, -0.3 * Nm.focus]; s.headTilt = -0.07 * Nm.focus; }
    if (Nm.amazed > 0.01) { h.bulge = Nm.amazed; mouth2(h, "tongue", "ooh", Nm.amazed); h.brow = [-14 * Nm.amazed, -16 * Nm.amazed]; h.look = [-0.85, -0.3]; }
    if (Nm.delight > 0.01) { mouth2(h, "ooh", "grin", Nm.delight); h.bulge = 0; h.brow = [-9, -11]; h.look = [lerp(-0.85, 0, sm((f - 296) / 10)), lerp(-0.3, 0, sm((f - 296) / 10))]; }
    if (Nm.exhibit > 0.01) { s.headTilt = -0.08 * Nm.exhibit; s.headDy = (s.headDy ?? 0) - 4 * Nm.exhibit; h.top = 0.3 * Nm.exhibit; }
    const bumpK = 0.35 + 0.65 * sm((f - 16) / 4) * (1 - sm((f - 30) / 14));
    const ex: Extra = { bumps: f < 50 ? { k: bumpK * (1 - sm((f - 42) / 6)) } : undefined, key: [Math.round(bumpK * 20), Math.round(Te.tendon * 40), Math.round(Te.glow * 20)] };
    return finish(K, J, s, ex, [], { wrist });
  }
  // ---------------- 2 THE LINEUP: BEAN is row bean BEAN_ROW ----------------
  if (id === 2) {
    const R = rowAt(id, t), Te = R.test(BEAN_ROW), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
    const s = pose(J, f, lt), h = s.head, B = bodyPts(s.pelvis, 0);
    const A = testArm(J, B.shR, Te, 0, SKIN_B, 0, true);
    s.armR = A; s.layerR = "top";
    const pop = Te.tendon > 0.05 ? sm((f - 376) / 4) : 0;
    h.brow = [6 * (1 - pop), 2 * (1 - pop)]; mouth2(h, "tongue", "grin", pop); h.look = [-0.8 * (1 - R.stare), -0.3 * (1 - R.stare)];
    if (pop > 0.01) { h.bulge = 0.6 * pop * (1 - sm((f - 384) / 8)); h.brow = [lerp(h.brow[0], -12, pop), lerp(h.brow[1], -14, pop)]; }
    if (R.stare > 0.01) { h.look = [0.9 * R.stare, 0.05]; s.headTilt = 0.08 * R.stare; h.browAsym = 10 * R.stare; mouth2(h, "grin", "ooh", R.stare); }
    return finish(K, J, s, { key: [Math.round(Te.tendon * 40), Math.round(Te.glow * 20)] }, [], { wrist: [A.W[0], A.W[1]] });
  }
  // ---------------- 5 THE MEME (the shoplifter whistle) ----------------
  if (id === 5) {
    const M = memeAt(id, t), stepping = M.walk < 0.999 && f < 818;
    const bob = stepping ? 0.014 * Math.abs(Math.sin(M.walkPh * Math.PI * 2)) : 0;
    const K: Card = cardOf(at(O, 0, bob, 0), BEAN_SC, C), J = projector(K, C);
    const s = pose(J, f, lt), h = s.head;
    if (stepping) { const lg = walkLegs(s.pelvis, M.walkPh); s.legR = lg[0]; s.legL = lg[1]; s.lean = 0.03 * Math.sin(M.walkPh * Math.PI * 2); }
    const B = bodyPts(s.pelvis, s.lean), hc: P2 = [B.head[0], B.head[1]];
    const sw = stepping ? Math.sin(M.walkPh * Math.PI * 2) : 0;
    s.armR = restArm(J, B.shR, -1, false, 0.08 * sw); s.armL = restArm(J, B.shL, 1, false, -0.08 * sw);
    // the read: his right wrist lifted beside his face (the back of the hand to the lens), the tag hanging at cheek height facing us
    const readA = arm3(J, B.shR, [B.shR[0] - 0.36 * UM, hc[1] - 0.03 * UM, 0.2 * UM], [-1, 0.9, -0.2], handP("rest", -1, false), { ha: -1.45 });
    // the hide: out through his side, then BEHIND HIS BACK (his hand at the small of his back, the tag hanging out by his hip)
    const sideR = arm3(J, B.shR, [B.shR[0] - 0.32 * UM, B.shR[1] + 0.32 * UM, 0.02 * UM], [-1, 0.3, -0.3], handP("rest", -1, false), { ex: 0.3 });
    // (QA2-A1/B16) the hidden hand sits at the small of his back with the ELBOW bent OUT past his side (a clear hand-behind-the-back
    // silhouette, never a missing arm)
    const backR = arm3(J, B.shR, [B.shR[0] + 0.15 * UM, B.shR[1] + 0.36 * UM, -0.15 * UM], [-1, 0.15, -0.45], handP("rest", -1, false), { ex: 0.1 });
    // (QA2-A1/B14) the hide 853-867: up from the read, OUT through his side (the tag flung out away from his body), then behind him; the
    // arm only switches behind the body once the hand is clear of the torso (HIDE_BACK), so nothing pops
    const hu = cl01((f - 853) / 14), HIDE_BACK = 0.6;
    if (M.notice > 0.001 || f >= 818) {
      const up = M.notice;
      let A = mixArmS(s.armR, readA, sm(up));
      if (f >= 853) A = via(readA, sideR, backR, sm(hu), 0.45);
      s.armR = safeTurn(A, 1);
    }
    const behind = f >= 853 && hu >= HIDE_BACK;
    if (behind) s.layerR = "back"; else if (M.notice > 0.4) s.layerR = "top";
    // THE FACE: whistling stroll -> notice -> HORROR -> THE MEME (fake-innocent whistle, darting eyes, side-eye)
    mouth2(h, "smile", "suck", stepping ? 1 : 1 - sm((f - 818) / 6)); h.brow = [-6, -8]; h.top = 0.2 * (stepping ? 1 : 0);
    if (M.notice > 0.01) { h.look = [-0.85 * M.notice, 0.15 * M.notice]; s.headTilt = -0.06 * M.notice; h.top = 0; mouth2(h, "smile", "meh", M.notice); }
    if (M.horror > 0.01) { h.bulge = M.horror; mouth2(h, "meh", "scream", M.horror); h.jaw = M.horror; h.brow = [-18 * M.horror, -22 * M.horror]; h.hairUp = 0.6 * M.horror; s.headDy = -6 * M.horror; }
    if (M.meme > 0.01) {
      const q = M.meme;
      // (QA2-B15) close the jaw first (scream -> meh), then purse into the whistle (meh -> suck): never a long blended tube
      h.bulge = 0.25 * q; if (q < 0.5) mouth2(h, "scream", "meh", sm(q * 2)); else mouth2(h, "meh", "suck", sm(q * 2 - 1)); h.jaw = 0; h.hairUp = 0; h.brow = [lerp(h.brow[0], -16, q), lerp(h.brow[1], -20, q)]; h.top = 0;
      const dartX = 0.85 * M.dart * (1 - M.sideEye) + 0.95 * M.sideEye;
      h.look = [dartX, -0.05]; s.headTilt = 0.06 * Math.sin(((f - 860) / 18) * Math.PI) * (1 - M.sideEye) + 0.05 * M.sideEye;
      h.browAsym = 12 * M.sideEye; h.blush = 0.4 * q;
      s.headDy = -2 * Math.abs(Math.sin(((f - 860) / 9) * Math.PI)) * q;
    }
    h.sweat = M.sweat;
    const W = palmOf(s.armR), tremble = M.horror > 0.3 ? (Math.floor(f / 2) % 2 ? 1.6 : -1.6) * M.horror : 0;
    // the tag: flung out to screen-left on the way round (853-862), then hangs from the hidden wrist with a corner + its red string peeking
    // out by his hip (drawn BEHIND the body card)
    const fling = sm(hu / HIDE_BACK) * (1 - sm((hu - HIDE_BACK) / (1 - HIDE_BACK)));
    const tagAng = f < 853 ? M.tag : lerp(M.tag, -0.55 + 0.05 * Math.sin(f * 0.21), sm(hu)) - 0.45 * fling, tagK = f < 853 ? 1 : 1 - 0.22 * sm(hu);
    const textA = 1 - sm((hu - 0.66) / 0.24);
    const ex: Extra = { tag: { w: [s.armR.W[0], s.armR.W[1]], ang: tagAng, k: tagK, behind, tremble, textA }, key: [Math.round(tagAng * 40), behind, Math.round(tremble), Math.round(tagK * 40), Math.round(textA * 20)] };
    return finish(K, J, s, ex, [[hc[0] + 0.4 * UM, hc[1]], [hc[0] - 0.42 * UM, hc[1]]], { tagC: W });
  }
  // ---------------- 6 FOLLOW + THE LOOP ----------------
  const E = endAt(id, t), K: Card = cardOf(O, BEAN_SC, C), J = projector(K, C);
  const s = pose(J, f, lt), B = bodyPts(s.pelvis, 0), h = s.head, extra: P2[] = [], hc: P2 = [B.head[0], B.head[1]];
  let signC: P2 | undefined;
  const fR = flexArm(J, B.shR, -1, hc, E.pump), fL = flexArm(J, B.shL, 1, hc, E.pump);
  // the sign arm: his LEFT fist high beside his head (screen-right) from the cut frame; after the poof it rises straight into the flex
  const k = Math.min(1, E.sign) * (1 - E.poof), lift = 0.05 * Math.max(0, E.sign - 1) - 0.05 * (1 - Math.min(1, E.sign / 0.92));
  const gUp = gripArm(J, B.shL, 1, mU(SIGN_GX, SIGN_GY + lift), 0.1, 0.04, [1, 0.5, -0.4]);
  s.armL = E.flex > 0.001 ? mixArmS(gUp, fL, sm(E.flex)) : gUp;
  if (f < 952) {
    const Wp = palmOf(gUp), c: P2 = [Wp[0] + SIGN_DX * UM, Wp[1] - SIGN_DY * UM];
    s.preL = { kind: "draw", draw: (p) => smallSign(p, c, Wp, k) };
    signC = c;
    extra.push([c[0] + SIGN_WU * SIGN_K / 2 + 10, c[1] - SIGN_HU * SIGN_K / 2 - 10], [c[0] - SIGN_WU * SIGN_K / 2, c[1] + SIGN_HU * SIGN_K / 2]);
  }
  // the right arm: relaxed at his side (the tag on its wrist), then up through his SIDE into the flex
  const rR = restArm(J, B.shR, -1);
  s.armR = E.flex > 0.001 ? safeTurn(via(rR, sideArm(J, B.shR, -1), fR, E.flex, 0.42), 1) : rR;
  if (E.flex > 0.001) s.armL = safeTurn(s.armL, 1);
  // the face: proud grin, the wink on "facts", the cocky grin into the flex (== the hook at frame 0)
  const gr = Math.max(E.grin * (1 - E.flex), E.cocky);
  mouth2(h, "smile", "grin", gr); h.brow = [-8 * gr, -10 * gr];
  if (E.wink > 0.05) { h.wink = Math.min(1, 1.3 * E.wink); s.headTilt = 0.05 * E.wink; }
  if (f >= 899 && f < 946) h.look = [0.3 * sm((f - 899) / 6) * (1 - sm((f - 915) / 6)), -0.25 * sm((f - 899) / 6) * (1 - sm((f - 915) / 6))];
  flexLife(s, f, sm(E.flex));
  if (E.flex > 0.001) { const q = sm(E.flex); h.top = 0.28 * q; h.browAsym = 14 * q; s.headTilt = (s.headTilt ?? 0) - 0.05 * q; }
  const tk = 1 - E.poof;
  const ex: Extra = { tag: tk > 0.001 && E.flex < 0.05 ? { w: [s.armR.W[0], s.armR.W[1]], ang: 0.04 * Math.sin(f * 0.11), k: tk, behind: false, tremble: 0 } : undefined, bumps: E.flex > 0.5 ? { k: 0.35 * sm((E.flex - 0.5) * 2) } : undefined, key: [Math.round(tk * 20), Math.round(E.flex * 40), f < 952 ? Math.round(f * 0.11 * 4) : 0] };
  return finish(K, J, s, ex, extra, { signC, tagC: tk > 0.001 ? palmOf(s.armR) : undefined });
};
/** THE FOLLOW SIGN (6): SIGN_K x the ruler board (0.48 x 0.21 m: "FOLLOW" >= 6 % of the C6follow frame), beside + ABOVE his head
 *  (screen-right: the board's bottom clears his hair), the pole held high in his LEFT fist */
const SIGN_K = 0.6, SIGN_GX = 0.38, SIGN_GY = 1.22, SIGN_DX = 0.02, SIGN_DY = 0.47;
const smallSign = (p: Pen, c: P2, grip: P2, k: number) => {
  const g = p.g;
  g.lineCap = "butt"; p.stroke([[c[0], c[1]], [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM + 9, INK); p.stroke([[c[0], c[1]], [grip[0], grip[1] + 0.02 * UM]], 0.022 * UM, "#c8925a"); g.lineCap = "round";
  if (k < 0.02) return;
  const kk = SIGN_K * k, px = c[0] + SIGN_POLE_X;
  g.save(); g.translate(c[0], c[1]); g.scale(kk, kk); g.translate(-c[0], -c[1]);
  followSignRl(p, c, [px, c[1]], 1);
  g.restore();
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 2 || id === 5 || id === 6;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** (QA harness) BEAN's plan for an offline still of his card */
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards); i = the row index */
export const headAt = (id: number, t: number, who: Who = "bean", i = 0): V3 => {
  if (who !== "bean") return spCharHead(id, t, who, i);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** a character's drawn MOUTH (world) */
export const mouthAt = (id: number, t: number, who: Who = "bean", i = 0): V3 => {
  if (who === "bean" && beanShot(id)) { const P = planAt(id, t); return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * B_A])); }
  return at(headAt(id, t, who, i), 0, -0.1, 0.02);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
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
/** THE TEST WRIST (world: the middle of the wrist where the tendon pops; shot 1 from the test pose, shot 2 BEAN's row wrist; null otherwise):
 *  fx's boing squiggles + the gold sparkle, lightfx's guard (C1hand stays crisp) */
export const wristAt = (id: number, t: number): V3 | null => {
  if (id !== 1 && id !== 2) return null;
  const P = planAt(id, t);
  if (!P.wrist) return null;
  const A = P.s.armR, k = A.hk ?? 1, an = A.ha ?? 0, fa = angOf([A.W[0], A.W[1]], [A.E[0], A.E[1]]);
  void an;
  // the tendon's mid point: ~0.027 m down the forearm from the wrist (hand-local 26 units * hk)
  return unitW(P.K, [P.wrist[0] + Math.sin(fa) * 26 * k, P.wrist[1] - Math.cos(fa) * 26 * k]);
};
/** THE PRICE TAG (world: its card centre; shots 5 + 6; null otherwise) */
export const tagAt = (id: number, t: number): V3 | null => {
  if (id !== 5 && id !== 6) return null;
  const P = planAt(id, t), T = P.ex.tag;
  if (!T) return null;
  return unitW(P.K, tagCentre(T.w, T.ang, T.k, UM));
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 6); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 6) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};
/** (fx) the test hand's thumb-pinky contact (world, shot 1: the tap ring at 128): the hand-local contact mapped through his arm */
export const tapAt = (id: number, t: number): V3 | null => {
  if (id !== 1) return null;
  const P = planAt(id, t);
  if (!P.wrist) return null;
  const A = P.s.armR, k = A.hk ?? 1, an = A.ha ?? 0, q: P2 = [-10.5, -31];
  return unitW(P.K, [A.W[0] + k * (q[0] * Math.cos(an) - q[1] * Math.sin(an)), A.W[1] + k * (q[0] * Math.sin(an) + q[1] * Math.cos(an))]);
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s, X = Pl.ex;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), mid: undefined, preL: s.preL ? 1 : 0, te: id === 1 ? testAt(id, t) : id === 2 ? rowAt(id, t).test(BEAN_ROW) : 0, ex: X.key, sg: id === 6 ? Math.round(endAt(id, t).sign * 50) + Math.round(endAt(id, t).poof * 50) * 100 : 0 };
    const draw = (p: Pen) => {
      // (integration) the price tag = interior's spareTag (props_sp_tag: "SPARE" >= 6 % in C5meme); cast's old tagDraw is retired
      // (cam pass) behind his back the tag is simply hidden: a big card half-covered by his legs read as stray letters ("SP R")
      // (QA2-A1/B16) the hidden tag hangs behind him (a corner + the string peek out by his hip)
      if (X.tag && X.tag.behind) spareTag(p.g, [X.tag.w[0], X.tag.w[1]], X.tag.ang, X.tag.k, UM, X.tag.textA ?? 1);
      rlBean(p, s);
      if (X.bumps) { bumpDraw(p, s.armR, X.bumps.k); bumpDraw(p, s.armL, X.bumps.k); }
      if (X.tag && !X.tag.behind) spareTag(p.g, [X.tag.w[0] + X.tag.tremble, X.tag.w[1]], X.tag.ang, X.tag.k, UM);
    };
    windowed(out.places, B, `beanB|${id}|${fkey(st)}`, Pl.K, Pl.bb, draw, { shadow: true });
    // contact shadow under his soles (never floating)
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2], 1, 0.75);
  }
  spChars(out.places, B, id, t, C);
  void FPS; void BEAN_L; void PARK; void rrect;
  return out;
};
