// OWNER: agent c (cast + fx). Every CHARACTER card for "Stomach Eats Itself" (Canvas2D window cards, ink outlines), pure functions of (id, t)
// keyed off story.ts state (blinkAt, hookAt, endAt, memeAt, tummyAt, crewAt, monAt, beanSoles, tummySoles, crewSoles) + body contracts
// (monBodyAt). Expressions land 0-3 frames before their word.
// LEAD PLACEHOLDER: the rightear machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH STANDING card at
// BEAN_L (rough arms: his LEFT hand at chest = the burger hand, his RIGHT raised = the "whoa" palm / the FOLLOW pole; no burger drawn yet) +
// LABELLED figures for everyone else (cast_sm_chars.ts). READ the rightear FINAL cast (src/videos/rightear/cast*.ts: the standing bean, the
// held props, the FOLLOW sign + the poof + the loop), the blink / chills / stare FINAL casts, cast_tn_hand.ts + cast_tn_kit.ts BEFORE you
// build. Copy what you reuse under your own prefix (cast_sm*.ts / fx_sm*.ts).
// BEAN's WARDROBE (this short): a LONG-SLEEVED sky-blue HOODIE (SM_PAL.hoodie / hoodieDk; cuffs at both wrists, the hood behind his neck, NO
//   drawstrings hanging), navy jeans, white sneakers. The same head (messy hair, red nose, cute cartoon eyes with simple lids: blinkAt).
//   STANDING on the picnic grass at BEAN_L beside the blanket, facing the lens, turned BEAN_YAW (screen-right, toward the thought bubble).
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-18; hookAt + thoughtAt): FRAME 0 = THE SCROLL-STOPPER: BEAN BIG, FULLY in frame (head to sneakers), a BURGER in his LEFT
//     hand at CHEST height (hookAt.burger: glyph drawBurger with ONE bite already out of the side facing the lens; a two-handed hold is NOT
//     used: his RIGHT hand is the "whoa" palm), cheeks full mid-chew (hookAt.chew), EYES WIDE IN HORROR (hookAt.horror: round cartoon eyes
//     wide open, brows up, small pupils are fine; NEVER half-lidded), his RIGHT hand an open "whoa" palm raised beside his SHOULDER on the
//     screen-left side (hookAt.palm: the palm toward the lens, fingers together + up, never in front of his face); the THOUGHT BUBBLE above
//     screen-right is fx's (thoughtAt). 4-18 the camera pushes into the bubble; he holds the pose (a tiny chew bob only).
//   5 FOLLOW + THE LOOP (595-687; endAt): the bubble pops 595-600 (fx), he gulps (gulp: cheeks deflate) + a relieved smile (relief); FOLLOW
//     595-601 pops up in his RIGHT fist (endAt.sign: the pole at CHEST height, the board beside his head SCREEN-LEFT: never across his face
//     or the burger), a proud grin + nod (grin / nod), an idle blink (blinkAt 624, 646), eyes the burger warily (eye 640-650); THE POOF
//     650-658 (the WHOLE sign + pole shrink uniformly about the grip); the burger rises to his mouth FROM BELOW 658-666 (raise), THE BITE ON
//     666 (chomp: a quick closed-mouth chomp + crumbs (fx); the bite mark is the one already facing the lens: never a second one), back to
//     chest 666-674, chewing (chew); horror 676-684 + the "whoa" palm rising beside his shoulder 678-686 = FRAME 0's pose exactly (THE LOOP:
//     endAt at 687 == hookAt at 0).
//   TUMMY + THE CREW + BEAN ON THE MONITOR: cast_sm_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. **NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE finger.** No point is planned (if you
//   ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). THE "WHOA" PALM = an
//   open hand, all fingers TOGETHER + up, the palm to the lens, beside the SHOULDER (never in front of the face, never one finger out).
//   Every hand is OPEN, the WHOA palm, a GRIP (the burger, the FOLLOW pole, the rollers, the trowels, the last tile), a PRESENT palm, a CHEER
//   (open palms up at shoulder height) or a REST. Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand
//   passes edge-on. **No one-frame limb flips: blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart
//   solutions).** Arms SHORT + BENT with SLEEVES (BEAN's hoodie cuffs; the crew's shirt cuffs; Tummy's short pink sleeves under the vest:
//   NEVER bare sleeve TUBES); clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. Wrists never
//   blocky: the cuff overlaps the hand's heel. **NOTHING stick- or knob-shaped is ever gripped at belly / hip height** (the FOLLOW pole, the
//   roller handles, the trowel grips at CHEST height). **THE BELLY RULE: no hand ever touches, rubs, pats or points at a belly (anyone's);
//   the burger never goes near a belly.** Arms NEVER cross a face; hands NEVER pass in front of anyone's lower belly, hips or crotch, and
//   NEVER rest in a lap: transitions travel at CHEST height or above (burger chest -> mouth from below -> chest; the FOLLOW pop + poof; the
//   whoa palm rising beside the shoulder). NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never cropped. NEVER the nb mouth "tongue" (and no
//   pink lower-mouth fill that reads as one: open mouths are a dark plum shape). No nose-picking. Eyes stay cute cartoon eyes, never half-lidded.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, FPS, BEAN_L, BEAN_HEAD, BEAN_YAW, hookAt, endAt, blinkAt, beanSoles } from "./story";
import { camB, Card, unitW, ndc, visH } from "./fx_cam";
import { P2, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, handP, solveLeg, palmOf } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP } from "./cast_rl_bean";
import { F, fkey, at, camOf, lightOf, projector, Proj, arm3, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { smChars, smCharHead, smHandAt } from "./cast_sm_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
/** every character: BEAN (shots 1, 5), TUMMY (2-4), THE CREW "w0" / "w1" / "w2" (3, 4), BEAN ON THE MONITOR "monBean" (2) */
export type Who = "bean" | "tummy" | "w0" | "w1" | "w2" | "monBean";

const standLegs = (pelvis: P2, spread = 0.11): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};
/** (ROUGH) the resting arm: the hand up in front of the chest (card units: below the shoulder, toward the middle): the burger hand */
const restArm = (J: Proj, S: P2, sd: -1 | 1): ArmX =>
  arm3(J, S, [S[0] - sd * 0.06 * UM, S[1] + 0.16 * UM, 0.16 * UM], [sd, 0.6, -0.4], handP("grip", sd, false), { ex: -sd * 0.4 });
/** (ROUGH) the raised hand beside the head (k 0..1): the WHOA palm / the FOLLOW pole (his RIGHT, screen-left) */
const holdArm = (J: Proj, S: P2, sd: -1 | 1, k: number, open = false): ArmX =>
  arm3(J, S, [S[0] + sd * 0.12 * UM, S[1] + (0.24 - 0.16 * k) * UM, 0.12 * UM], [sd, 0.4, -0.6], handP(open ? "open" : "grip", sd, false), { ex: sd * 0.3 });
/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI.
 *  keepIndex: a point keeps its index straight (the others still curl). */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = Math.max(0, Math.min(1, (e - 0.4) / 0.4)), bb = b * b * (3 - 2 * b);
  if (bb < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * bb, q[1] + (0.45 + 0.2 * j) * bb, q[2] + (0.55 + 0.15 * j) * bb, q[3] + 0.35 * bb])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * bb };
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** a crossfade between two mouths (nbHead mouthB / mouthK) */
const mouth2 = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.01) { h.mouth = a; h.mouthB = undefined; } else if (u > 0.99) { h.mouth = b; h.mouthB = undefined; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

type Plan = { K: Card; J: Proj; s: RlBeanS; bb: BB; hc: P2; tilt: number; key: unknown[] };
const finish = (K: Card, J: Proj, st: RlBeanS, key: unknown[]): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [hc, [hc[0], hc[1] - 0.44 * UM], [hc[0] - 0.36 * UM, hc[1]], [hc[0] + 0.36 * UM, hc[1] + 0.2 * UM], st.legR.A, st.legL.A, [300, 990]];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.18 * UM, A.W[1]], [A.W[0] - 0.18 * UM, A.W[1]]);
  return { K, J, s: st, bb: bbOf(pts, 0.14 * UM), hc, tilt: st.headTilt, key };
};
const pose = (J: Proj, f: number, lt: number, palmR: number, holdR: number): RlBeanS => {
  const pelvis = PELVIS0, B = bodyPts(pelvis, 0), legs = standLegs(pelvis);
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  h.mouth = "smile"; h.look = [0, 0];
  const armL = restArm(J, B.shL, 1);
  const armR = holdR > 0.01 ? holdArm(J, B.shR, -1, holdR) : palmR > 0.01 ? holdArm(J, B.shR, -1, palmR, true) : restArm(J, B.shR, -1);
  return { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean: 0, legR: legs[0], legL: legs[1], armR, armL, layerR: "front", layerL: "front", head: h, headYaw: 0, headTilt: 0, glow: 0, beat: 0, window: 0, winC: B.torso };
};

// ---------------- BEAN's PLAN per shot (ROUGH: the builder replaces it) ----------------
/** (ROUGH) BEAN's card: the STANDING card at BEAN_L, turned BEAN_YAW toward the thought bubble */
const standCard = (): Card => ({ O: [BEAN_L[0], BEAN_L[1], BEAN_L[2]], S: BEAN_SC, yaw: BEAN_YAW, roll: 0 });
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), K = standCard(), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), Bl = blinkAt(t);
  const palm = id === 1 ? Hk.palm : E.palm, sign = id === 5 ? Math.min(1, E.sign) : 0;
  const s = pose(J, f, lt, palm, sign), h = s.head;
  const horror = id === 1 ? Hk.horror : E.horror;
  if (horror > 0.01) mouth2(h, "smile", "wobble", horror);
  else if (id === 5 && E.grin > 0.01) mouth2(h, "smile", "grin", E.grin);
  void Bl;   // the builder: the cartoon lids (blinkAt) + the horror eyes + the burger
  return finish(K, J, s, [Math.round(palm * 20), Math.round(sign * 20), Math.round(horror * 10)]);
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 5;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return smCharHead(id, t, who);
  if (!beanShot(id)) return BEAN_HEAD;
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, -0.15 * B_A]));
};
/** BEAN's MOUTH (world): the bite crumbs start here (666) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * B_A]));
};
/** a hand (world, the palm centre). BEAN: R = his RIGHT (the whoa palm, the FOLLOW pole), L = his LEFT (the burger); everyone else via
 *  cast_sm_chars smHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return smHandAt(id, t, who, side);
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** (fx) BEAN's BURGER centre (world; shots 1 + 5 while held; null otherwise). ROUGH: just above his left fist; rises to the mouth with
 *  endAt.raise */
export const burgerPt = (id: number, t: number): V3 | null => {
  const k = id === 1 ? hookAt(id, t).burger : id === 5 ? endAt(id, t).burger : 0;
  if (k < 0.01) return null;
  const hand = at(handAt(id, t, "L"), 0, 0.06, 0.05), r = id === 5 ? endAt(id, t).raise : 0;
  if (r < 0.001) return hand;
  const m = mouthAt(id, t);
  return [hand[0] + (m[0] - hand[0]) * r, hand[1] + (m[1] - 0.05 - hand[1]) * r, hand[2] + (m[2] + 0.06 - hand[2]) * r];
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 5 while held; null otherwise). ROUGH: beside his head SCREEN-LEFT */
export const signAt = (id: number, t: number): V3 | null => {
  const k = id === 5 ? endAt(id, t).sign : 0;
  if (k < 0.001) return null;
  return at(headAt(id, t), -0.42, 0.24, 0.05);
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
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
    windowed(out.places, B, `beanA|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => rlBean(p, s), { shadow: false });
  }
  smChars(out.places, B, id, t, C);
  void FPS;
  return out;
};
