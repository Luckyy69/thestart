// OWNER: agent c (cast + fx). Every CHARACTER card for "Upside Down" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (blinkAt, hookAt, puffAt, endAt, brainyAt, brainyBlinkAt, sciAt, sciBlinkAt, memeAt, adaptAt, beanSoles, brainySoles,
// sciSoles) + body contracts (buttonBodyAt). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN = cast_ud_bean (drawing) + cast_ud_plan (plan); Brainy + the scientist = cast_ud_chars (on the shared figure kit
// cast_ud_kit + the cute eyes cast_ud_eye), all copied from the stomach FINAL cast.
// ===================== THE FLIP (this short's special mechanism: binding) ==========
//   The world turns upside down by ROLLING THE CAMERA (story flipAt: shot 1 PI; shot 3 0 -> PI over 341-372; shot 4 0 -> PI over 648-676).
//   Every character is UPRIGHT: compute EVERYTHING (pose, projector, windowed crop, contact points) with the UNFLIPPED card + the un-rolled
//   camera (camOf / camB ignore the roll on purpose), then turn the pushed Places with `flipPlaces` below (position -> story flipPt, roll +=
//   story flipRoll): on screen the character is then exactly where the un-rolled framing puts him while the place rolls round him. The
//   contract points this file exports (headAt, handAt, eyesAt, mouthAt, signAt, cupAt, ...) are UNFLIPPED ("upright-frame") world points:
//   fx maps its cards through flipPt at the end (fx.ts), lightfx guards call flipPt(headAt(...)). Hats, hair, moustache, goggles, the
//   waistcoat: all stay on and in place (the character never actually turns over).
// BEAN's WARDROBE (this short): a LONG-SLEEVED teal HOODIE (UD_PAL.hoodie / hoodieDk; cuffs at both wrists, the hood behind his neck, NO
//   drawstrings hanging), navy jeans, white sneakers. The same head (messy hair, red nose, cute cartoon eyes with simple lids: blinkAt).
//   STANDING at BEAN_L (on his turf tuft: props'), facing the lens, turned BEAN_YAW.
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-80; hookAt + puffAt): FRAME 0 = THE SCROLL-STOPPER: BEAN BIG, FULLY in frame (head to sneakers), standing normally,
//     UNBOTHERED + a little CONFUSED (hookAt.confused: brows a touch up, a small flat "hm" mouth, eyes at the lens), arms relaxed (REST at his
//     sides, the hands never in front of the hips; or a tiny palms-up shrug at CHEST height), the "?" PUFF beside his head (fx); 22-44 he
//     glances UP at the hanging park (hookAt.glance), back to the lens; "Seriously." 48-76: DEADPAN (flat mouth, level eyes) + ONE slow nod
//     (hookAt.nod 55-67). 64-80 the camera pushes into his eye (his eye must stay a CUTE cartoon eye: the lens wipe starts at EYE_SCR).
//   4 FOLLOW + THE LOOP (586-679; endAt): the park the RIGHT way up: FOLLOW 586-592 pops up in his RIGHT fist (endAt.sign: the pole at CHEST
//     height, the board beside his head SCREEN-LEFT: never across his face), a proud grin + nod (grin / nod), idle blinks (blinkAt 612, 630);
//     THE POOF 636-644 (the WHOLE sign + pole shrink uniformly about the grip); the world rolls upside down again 648-676 (he stays upright,
//     glances round puzzled: endAt.look) and settles into frame 0's "hm" face (endAt.confused -> 1) = THE LOOP (endAt at 679 == hookAt at 0).
//   BRAINY + THE SCIENTIST: cast_ud_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. **NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips, THE ROLL + blends included): never a lone upright MIDDLE finger.** No point is planned (if
//   you ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). Every hand is OPEN, a
//   GRIP (the FOLLOW pole, the goggles' rims, the cup handle + saucer, the teapot handle, the folded newspaper: all at CHEST height), a
//   PRESENT / TA-DA (open palms at chest height), a WAVE (open palm, fingers together, at shoulder height), the FLIP SLAP (Brainy's flat open
//   palm DOWN onto the dome) or a REST. Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on.
//   **No one-frame limb flips: blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT +
//   BENT with SLEEVES (BEAN's hoodie cuffs; Brainy's cream sleeves; the scientist's white shirt sleeves with garters: NEVER bare sleeve TUBES);
//   clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. Wrists never blocky: the cuff overlaps the hand's
//   heel. **NOTHING stick- or knob-shaped is ever gripped at belly / hip height.** Arms NEVER cross a face (the goggles go on with the hands at
//   the SIDES of the head; the cup rises FROM BELOW; the newspaper stays below the chin); hands NEVER pass in front of anyone's lower belly,
//   hips or crotch, and NEVER rest in a lap: transitions travel at CHEST height or above. NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never
//   cropped. NEVER the nb mouth "tongue" (and no pink lower-mouth fill that reads as one: open mouths are a dark plum shape). No nose-picking
//   (BEAN's hands never near his nose). Eyes stay cute cartoon eyes, never half-lidded (the scientist's eyes stay READABLE behind the goggle
//   glass: clear glass + a glint, round open eyes).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, Place, prepStage, blob } from "../bridge/cast";
import { V3, BEAN_HEAD, endAt, beanSoles, flipPt, flipRoll, flipAt } from "./story";
import { camB, ndc, visH } from "./fx_cam";
import { P2 } from "./cast_kit";
import { NOSE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, palmOf } from "./cast_rl_limb";
import { HEAD_K, rotP } from "./cast_rl_bean";
import { F, fkey, camOf, armKey, windowed, ArmX } from "./cast_tn_kit";
import { udBean, followBoardK, followPop, FOLLOW_H } from "./cast_ud_bean";
import { planAt, beanShot, MOUTH_V } from "./cast_ud_plan";
import { udChars, udCharHead, udHandAt } from "./cast_ud_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
/** every character: BEAN (shots 1, 4), BRAINY (2), THE SCIENTIST "sci" (3) */
export type Who = "bean" | "brainy" | "sci";
/** THE FLIP: turn the Places pushed from index i0 on (this character's cards) into their drawn spot: position -> story flipPt, roll +=
 *  story flipRoll (identity when flipAt is 0). Every UPRIGHT character goes through it. */
export const flipPlaces = (P: Place[], i0: number, id: number, t: number) => {
  const r = flipRoll(id, t);
  if (r === 0) return;
  for (let i = i0; i < P.length; i++) { const q = P[i], w = flipPt(id, t, [q.x, q.y, q.z]); q.x = w[0]; q.y = w[1]; q.z = w[2]; q.roll = (q.roll ?? 0) + r; }
};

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

// ---------------- the contract helpers other modules read (all UNFLIPPED: apply story flipPt for the drawn spot) ----------------
/** the head centre of a character at (id, t) (world, unflipped; fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return udCharHead(id, t, who);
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
/** BEAN's MOUTH (world, unflipped) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, MOUTH_V));
};
/** a hand (world, unflipped, the palm centre). BEAN: R = his RIGHT (the FOLLOW pole), L = his LEFT; everyone else via cast_ud_chars
 *  udHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return udHandAt(id, t, who, side);
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return onCard(id, t, palmOf(A), A.W[2]);
};
/** (fx / lightfx) the FOLLOW board centre (world, unflipped; shot 4 while held; null otherwise): above his hair, screen-left of centre */
export const signAt = (id: number, t: number): V3 | null => {
  const k = id === 4 ? endAt(id, t).sign : 0;
  if (k < 0.001 && !(id === 4 && endAt(id, t).poof > 0 && endAt(id, t).poof < 1)) return null;
  const P = planAt(id, t), fo = P.s.follow;
  if (!fo) return null;
  const bs = followBoardK(fo.k), ay = fo.board[1] + FOLLOW_H / 2, pp = followPop(fo.k);
  const q: P2 = [fo.at[0] + fo.board[0] * bs * pp, fo.at[1] + (ay + (fo.board[1] - ay) * bs) * pp];
  return onCard(id, t, q, P.s.armR.W[2]);
};
/** (fx) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera (the un-rolled framing == the drawn spot) */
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
    const Pl = planAt(id, t, C), s = Pl.s, i0 = out.places.length;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), legR: 0, legL: 0, x: Pl.key };
    windowed(out.places, B, `beanUd|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => udBean(p, s), { shadow: false });
    flipPlaces(out.places, i0, id, t);
    // the contact shadow on the tuft (only while the world is the right way up: it fades out as THE ROLL starts, never pops)
    const fk = Math.max(0, 1 - flipAt(id, t) / 0.5);
    if (fk > 0.01) { const O = beanAt(id, t); blob(out, O[0], O[1], O[2] + 0.05, 1, 0.5 * fk); }
  }
  udChars(out.places, B, id, t, C, (i0) => flipPlaces(out.places, i0, id, t));
  return out;
};
