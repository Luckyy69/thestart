// OWNER: agent c (cast + fx). Every CHARACTER card for "Stomach Eats Itself" (Canvas2D window cards, ink outlines), pure functions of (id, t)
// keyed off story.ts state (blinkAt, hookAt, endAt, memeAt, tummyAt, crewAt, monAt, beanSoles, tummySoles, crewSoles) + body contracts
// (monBodyAt). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN = cast_sm_bean (drawing) + cast_sm_plan (plan); the others = cast_sm_chars. (was LEAD PLACEHOLDER: the rightear machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH STANDING card at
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
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, BEAN_HEAD, hookAt, endAt, beanSoles } from "./story";
import { camB, ndc, visH } from "./fx_cam";
import { P2 } from "./cast_kit";
import { NOSE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, palmOf } from "./cast_rl_limb";
import { HEAD_K, rotP } from "./cast_rl_bean";
import { F, fkey, camOf, armKey, windowed, ArmX } from "./cast_tn_kit";
import { smBean, followBoardK, FOLLOW_H } from "./cast_sm_bean";
import { planAt, beanShot, MOUTH_V } from "./cast_sm_plan";
import { smChars, smCharHead, smHandAt } from "./cast_sm_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
/** every character: BEAN (shots 1, 5), TUMMY (2-4), THE CREW "w0" / "w1" / "w2" (3, 4), BEAN ON THE MONITOR "monBean" (2) */
export type Who = "bean" | "tummy" | "w0" | "w1" | "w2" | "monBean";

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
const onCard = (id: number, t: number, q: P2, z = 0): V3 => { const P = planAt(id, t); return P.J.world(P.J.un(q, z)); };

// ---------------- the contract helpers other modules read ----------------
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return smCharHead(id, t, who);
  if (!beanShot(id)) return BEAN_HEAD;
  return onCard(id, t, planAt(id, t).hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, -0.15 * B_A]));
};
/** BEAN's MOUTH (world): the bite crumbs start here (666) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, MOUTH_V));
};
/** a hand (world, the palm centre). BEAN: R = his RIGHT (the whoa palm, the FOLLOW pole), L = his LEFT (the burger); everyone else via
 *  cast_sm_chars smHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return smHandAt(id, t, who, side);
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return onCard(id, t, palmOf(A), A.W[2]);
};
/** (fx) BEAN's BURGER centre (world; shots 1 + 5 while held; null otherwise) */
export const burgerPt = (id: number, t: number): V3 | null => {
  const k = id === 1 ? hookAt(id, t).burger : id === 5 ? endAt(id, t).burger : 0;
  if (k < 0.01) return null;
  const P = planAt(id, t), b = P.s.burger;
  if (!b) return null;
  return onCard(id, t, b.c, P.s.armL.W[2]);
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 5 while held; null otherwise): beside his head SCREEN-LEFT */
export const signAt = (id: number, t: number): V3 | null => {
  const k = id === 5 ? endAt(id, t).sign : 0;
  if (k < 0.001) return null;
  const P = planAt(id, t), fo = P.s.follow;
  if (!fo) return null;
  const bs = followBoardK(fo.k), ay = fo.board[1] + FOLLOW_H / 2;
  const q: P2 = [fo.at[0] + fo.board[0] * bs, fo.at[1] + ay + (fo.board[1] - ay) * bs];
  return onCard(id, t, q, P.s.armR.W[2]);
};
/** (fx) a character's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = planAt(id, t, C), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), legR: 0, legL: 0, x: Pl.key };
    windowed(out.places, B, `beanSm|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => smBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], 0, O[2] + 0.05, 1, 0.5);
  }
  smChars(out, B, id, t, C);
  return out;
};
