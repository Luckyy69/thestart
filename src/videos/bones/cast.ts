// OWNER: agent c (cast + fx). Every CHARACTER card for "Bones" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (blinkAt, hookAt, puffAt, endAt, memeAt, buddyAt, buddyBlinkAt, crewAt, crewBlinkAt, munchAt, buildAt, chiefAt, chiefBlinkAt,
// beanSoles, buddySoles, munchSoles, buildSoles, chiefSoles) + body contracts (biteBrickAt, layBrickAt). Expressions land 0-3 frames before
// their word.
// LEAD PLACEHOLDER: the upside machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH STANDING card at BEAN_L
// (rough arms; the FOLLOW pole hand) + LABELLED figures for THE BONE BUDDY, THE CREW and THE CHIEFS (cast_bn_chars.ts). READ the upside FINAL
// cast (src/videos/upside/cast*.ts + cast_ud_*: the standing BEAN with lids, the FOLLOW sign as ONE piece + the poof + the loop, Brainy (a
// round chubby bean behind a desk = the model for THE BONE BUDDY behind its planter) + the scientist's held props), the stomach FINAL cast
// (cast_sm_chars + cast_sm_kit: Tummy's crew = the model for THE CREW), cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy what you
// reuse under your own prefix (cast_bn*.ts / fx_bn*.ts).
// BEAN's WARDROBE (this short): a LONG-SLEEVED teal HOODIE (BN_PAL.hoodie / hoodieDk; cuffs at both wrists, the hood behind his neck, NO
//   drawstrings hanging), navy jeans, white sneakers. The same head (messy hair + a TINY GREY TUFT (greyTuft: he "looks ~30"), red nose, cute
//   cartoon eyes with simple lids: blinkAt). STANDING at BEAN_L, facing the lens, turned BEAN_YAW. Shot 4: the PARTY HAT (partyHat stripes +
//   a pompom, a thin chin-strap-free cone sitting on his hair, tilted a touch) + the round "30" BADGE (badge30 rosette, bold "30") pinned on
//   his hoodie CHEST (endAt.thirty: both pop on, SETTLED ON 505; >= 6 % in C4duo).
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-100; hookAt + puffAt): FRAME 0 = THE SCROLL-STOPPER: BEAN BIG, FULLY in frame (head to sneakers), standing normally,
//     CONFUSED (hookAt.confused: brows up, a small wavy "hm" mouth), his eyes + a small head turn toward THE BONE BUDDY screen-left (hookAt
//     .look 1), arms relaxed (REST at his sides, the hands never in front of the hips; or a tiny palms-up shrug at CHEST height), the "?" PUFF
//     beside his head screen-right (fx); the brows climb on "younger" (hookAt.brow 22-30); "Seriously." 56-84: to the lens (look -> 0 54-60),
//     DEADPAN (flat mouth, level eyes) + ONE slow nod (hookAt.nod 63-75). He leaves the frame screen-left in the glide 78-100 (never half-
//     cropped on a hold).
//   4 THE PEAK + FOLLOW + THE LOOP (492-663; endAt + memeAt): "thirty" 505: the party hat + "30" badge pop on, a proud "I'm thirty!" grin at
//     the lens (endAt.grin), confetti (fx); "your bones" 529-546: he glances at the buddy (memeAt.look) as it holds up its "10"; THE MEME "THE
//     PROUD PARENT TEAR" 546-576 (memeAt: his RIGHT hand FLAT ON HIS HEART (chest, fingers together), a chin wobble, ONE cute sparkly tear
//     wells + rolls down his cheek (drawn on his card; fx adds one tiny glint), a wobbly proud closed-mouth smile, ONE slow proud nod; eyes
//     round + glossy + cute, never puffy); FOLLOW 577-583 pops up in his RIGHT fist (endAt.sign: the board + pole as ONE piece scaling about
//     the grip, the pole at CHEST height, the board SCREEN-LEFT of his head ABOVE the buddy at FOLLOW_C: never across a face; the hand leaves
//     his heart 571-577 at chest height), a proud grin + nod (grin2 / nod), idle blinks (blinkAt 598, 620); THE POOF 626-634 (the WHOLE sign +
//     pole + the party hat + the "30" badge shrink uniformly); back to frame 0's confused look at the buddy (endAt.look / confused 640-656) =
//     THE LOOP (endAt at 663 == hookAt at 0).
//   THE BONE BUDDY, THE CREW, THE CHIEFS: cast_bn_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for BEAN; the buddy + the crew + the chiefs use round
//   mitten-ish cartoon hands (same rules). **NO hand pose may ever read as an obscene gesture, in ANY frame (blends included): never a lone
//   upright MIDDLE finger.** No point is planned (if
//   you ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). Every hand is OPEN, a
//   GRIP (the FOLLOW pole, the buddy's "10" badge, a fork, a trowel, a carried brick, a coffee mug, the chief's clipboard: all at CHEST
//   height), a PRESENT (open palms at chest height), a WAVE (open palm, fingers together, at shoulder height), a CLAP (open mittens at chest
//   height), a HAND ON HEART (a flat palm on the chest) or a REST. Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on.
//   **No one-frame limb flips: blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT +
//   BENT with SLEEVES (BEAN's hoodie cuffs; the buddy's long orange sleeves (NO arm bones ever show); the crew's stubby blob arms: NEVER
//   bare sleeve TUBES);
//   clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. Wrists never blocky: the cuff overlaps the hand's
//   heel. **NOTHING stick- or knob-shaped is ever gripped at belly / hip height (forks + trowels SHORT, at chest height, tines / blade toward
//   the brick or up). NO BONE SHAPE is ever held, carried or shown on a body (the buddy is a cute skull-head in a long-sleeved shirt, seen
//   chest-up only).** Arms NEVER cross a face (the hand on heart stays on the CHEST; the FOLLOW pole never slants across a face); hands NEVER
//   pass in front of anyone's lower belly,
//   hips or crotch, and NEVER rest in a lap: transitions travel at CHEST height or above. NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never
//   cropped. NEVER the nb mouth "tongue" (and no pink lower-mouth fill that reads as one: open mouths are a dark plum shape). No nose-picking
//   (BEAN's hands never near his nose). Eyes stay cute cartoon eyes, never half-lidded (THE BONE BUDDY has big white cartoon eyes with dark
//   pupils + shine: NEVER empty sockets; the tear is ONE cute sparkle drop).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, Place, prepStage } from "../bridge/cast";
import { V3, FPS, BEAN_L, BEAN_YAW, FOLLOW_C, hookAt, endAt, blinkAt, beanSoles } from "./story";
import { camB, Card, unitW, ndc, visH } from "./fx_cam";
import { P2, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, Mouth } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, handP, solveLeg, palmOf } from "./cast_rl_limb";
import { RlBeanS, rlBean, bodyPts, PELVIS0, HEAD_K, rotP } from "./cast_rl_bean";
import { F, fkey, at, camOf, lightOf, projector, Proj, arm3, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { bnChars, bnCharHead, bnHandAt, BnWho } from "./cast_bn_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
/** every character: BEAN (shots 1, 4), THE BONE BUDDY "buddy" (1, 4), THE CREW "m0" / "m1" (munchers) + "b0" / "b1" (builders) (2), THE
 *  CHIEFS "cm" (the muncher chief) + "cb" (the builder chief) (3) */
export type Who = "bean" | BnWho;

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
/** (ROUGH) BEAN's card: the STANDING card at BEAN_L, turned BEAN_YAW */
const standCard = (): Card => ({ O: [BEAN_L[0], BEAN_L[1], BEAN_L[2]], S: BEAN_SC, yaw: BEAN_YAW, roll: 0 });
const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = F(t), K = standCard(), J = projector(K, C);
  const Hk = hookAt(id, t), E = endAt(id, t), Bl = blinkAt(t);
  const sign = id === 4 ? Math.min(1, E.sign) : 0;
  const s = pose(J, f, lt, 0, sign), h = s.head;
  const confused = id === 1 ? Hk.confused : E.confused, deadpan = id === 1 ? Hk.deadpan : 0;
  if (deadpan > 0.01) mouth2(h, "smile", "flat", deadpan);
  else if (confused > 0.01) mouth2(h, "smile", "meh", confused);
  else if (id === 4 && Math.max(E.grin, E.grin2) > 0.01) mouth2(h, "smile", "grin", Math.max(E.grin, E.grin2));
  void Bl;   // the builder: the cartoon lids (blinkAt), the look at the buddy + the nod, the "hm" brows, the party hat + "30" badge, THE MEME
  return finish(K, J, s, [Math.round(sign * 20), Math.round(confused * 10), Math.round(deadpan * 10)]);
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 4;
const planAt = (id: number, t: number) => beanPlan(id, t, camOf(id, F(t)).C, -2.3);
/** the head centre of a character at (id, t) (world; fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return bnCharHead(id, t, who);
  if (!beanShot(id)) return beanSoles(id, t);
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
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.45 * B_A]));
};
/** a hand (world, the palm centre). BEAN: R = his RIGHT (the heart hand, the FOLLOW pole), L = his LEFT; everyone else via cast_bn_chars
 *  bnHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return bnHandAt(id, t, who, side);
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 4 while held; null otherwise). ROUGH: story FOLLOW_C (screen-LEFT of his head, above
 *  the buddy) */
export const signAt = (id: number, t: number): V3 | null => {
  const k = id === 4 ? endAt(id, t).sign : 0;
  if (k < 0.001) return null;
  return [FOLLOW_C[0], FOLLOW_C[1], FOLLOW_C[2]];
};
/** (fx) the party hat's tip + the "30" badge centre (world; shot 4 while on; null otherwise). ROUGH */
export const hatAt = (id: number, t: number): V3 | null => (id === 4 && endAt(id, t).thirty > 0.001 ? at(headAt(id, t), 0.02, 0.36, 0) : null);
export const badgeAt = (id: number, t: number): V3 | null => (id === 4 && endAt(id, t).thirty > 0.001 ? at(beanSoles(id, t), 0.06, 0.88, 0.2) : null);
/** (fx) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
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
  bnChars(out.places, B, id, t, C);
  void FPS;
  return out;
};
