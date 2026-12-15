// OWNER: agent c (cast + fx). Every CHARACTER card for "Baby Memory" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (blinkAt, hookAt, thoughtAt, rowAt, memeAt, endAt, babyAt, babyBlinkAt, puppyAt, workerAt, wipeAt, beanSoles, rowSoles,
// babySoles, puppySoles, workerSoles) + body contracts (slotBodyAt). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN = cast_bm_bean (drawing) + cast_bm_plan (plan) + cast_bm_photo (THE BABY POLAROID); the others = cast_bm_chars.
// (was LEAD PLACEHOLDER: the stomach / rightear machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH STANDING
// card at BEAN_L (rough arms: his LEFT hand at chest = the polaroid hand, his RIGHT = the "HUH?" palm / the FOLLOW pole; no polaroid drawn
// yet) + LABELLED figures for everyone else (cast_bm_chars.ts). READ the stomach FINAL cast (src/videos/stomach/cast*.ts + cast_sm_*: the
// standing BEAN with lids, the held burger (= a held flat card at chest height: the model for THE POLAROID), the FOLLOW sign + the poof + the
// loop; Tummy + the crew (the model for the workers)), the rightear FINAL cast, cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy what
// you reuse under your own prefix (cast_bm*.ts / fx_bm*.ts).
// BEAN's WARDROBE (this short): a LONG-SLEEVED mustard CARDIGAN (BM_PAL.cardigan / cardiganDk; cuffs at both wrists, two buttons) over a
//   white tee, teal trousers, white sneakers. The same head (messy hair, red nose, cute cartoon eyes with simple lids: blinkAt). STANDING on
//   the lawn at BEAN_L, facing the lens, turned BEAN_YAW (screen-right, toward his polaroid).
// THE BABY POLAROID (yours while held: photoPt): a white instant-photo card PHOTO_W x PHOTO_H (glyph drawPolaroid: the picture = baby BEAN in
//   his romper; in the meme "wave": photo-baby WAVING (memeAt.wave / wavePh: the little arm swinging at shoulder height inside the photo)),
//   held in BEAN's LEFT hand at CHEST height (screen-right), the picture turned toward the lens by hookAt.turn / endAt.turn (0.6 = a 3/4
//   turn, 1 = flat to the lens), the fingers wrapped on its edge (thumb in front, never covering the picture). The shrug row hold their own.
// BEAN's PLAN (the builder replaces the rough one below):
// )
//   1 THE HOOK (0-151; hookAt + thoughtAt): FRAME 0 = THE SCROLL-STOPPER: BEAN BIG, FULLY in frame (head to sneakers), THE POLAROID in his
//     LEFT hand at CHEST height (screen-right), the photo to the lens (turn 0.6), his head tilted toward it (tilt), SQUINTING in TOTAL
//     CONFUSION (squint: knitted brows, the lower lids pushed up a touch, a wobbly squiggle mouth: cute + funny, NEVER sleepy half-lids), his
//     RIGHT hand an open "HUH?" palm up at CHEST height (palm: screen-left, palm up, fingers together, never in front of his face); the "?"
//     puff above his head screen-left is fx's. 24-34 the photo turns flat to the lens (turn: SETTLED on "baby" 34) + a counter head tilt.
//     "can't" 72-102 (blank): the squint drops into a BLANK stare (flat dot eyes, a small "o" mouth) as the puff becomes the static bubble
//     (fx). "Nobody" 100-109 (shrug, settled ON 109): THE SHRUG: the polaroid hand rises to SHOULDER height (photo still to the lens), the
//     RIGHT hand an open palm up at shoulder height, shoulders up, an "eh" mouth; the synced bounce ON 121 (bounce); idle blinks 52 + 140.
//   5 THE MEME + FOLLOW + THE LOOP (598-718; memeAt + endAt): waist-up: THE MEME "THE WHO-DIS CHIN TUCK" 598-631 (see story's header: the
//     polaroid in his LEFT hand at chest height, photo-baby waving inside it; the double take photo -> lens -> photo (memeAt.look), the slow
//     CHIN TUCK (tuck: the head sinks ~4 % into the cardigan collar, a doubled chin line), his LEFT brow (screen-right) up + HELD (brow), a
//     tiny flat sideways mouth (flat); eyes round, open, level; his RIGHT hand at REST by his side); FOLLOW 632-638 pops up in his RIGHT fist
//     (endAt.sign: the pole at CHEST height, the board beside his head SCREEN-LEFT: never across his face or the photo), a proud grin + nod
//     (grin / nod), a blink 652; THE POOF 682-690 (the WHOLE sign + pole shrink uniformly about the grip); he looks back at the photo (look
//     680-690), the RIGHT "HUH?" palm opens at chest height 688-700 (palm), the squint returns 692-704 (squint) + the head tilt (tilt) = FRAME
//     0's pose exactly (THE LOOP: endAt at 718 == hookAt at 0).
//   THE SHRUG ROW + BABY BEAN + THE PUPPY + THE NEURON WORKERS + THE SQUEEGEE BOT: cast_bm_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. **NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE finger.** No point is planned (if you
//   ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). THE "HUH?" PALM = an
//   open hand, all fingers TOGETHER, palm UP, at CHEST height beside the body (never in front of the face, never one finger out).
//   Every hand is OPEN, the "HUH?" palm, a GRIP (the polaroid, the FOLLOW pole, the baby's rattle), a SHRUG / CHEER (open palms up at
//   shoulder height), a WAVE (photo-baby, inside the photo) or a REST. Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand
//   passes edge-on. **No one-frame limb flips: blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart
//   solutions).** Arms SHORT + BENT with SLEEVES (BEAN's cardigan cuffs; the row's long sleeves; the baby's romper sleeves; the
//   workers' lilac sleeves: NEVER bare sleeve TUBES); clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. Wrists never
//   blocky: the cuff overlaps the hand's heel. **NOTHING stick- or knob-shaped is ever gripped at belly / hip height** (the FOLLOW pole + the
//   rattle at CHEST height). **THE BABY RULES: baby BEAN always in his full romper, always sitting on the mat; nobody touches him.** Arms NEVER cross a face; hands NEVER pass in front of anyone's lower belly, hips or crotch, and
//   NEVER rest in a lap: transitions travel at CHEST height or above (the polaroid rising to shoulder height for the shrug; the FOLLOW pop +
//   poof; the "HUH?" palm opening at chest height). NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never cropped. NEVER the nb mouth "tongue" (and no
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
import { smBean, followBoardK, FOLLOW_H } from "./cast_bm_bean";
import { planAt, beanShot, MOUTH_V } from "./cast_bm_plan";
import { bmChars, bmCharHead, bmHandAt, BmWho } from "./cast_bm_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
/** every character: BEAN (shots 1, 5), THE SHRUG ROW "f0" / "f1" / "f2" (1), BABY BEAN "baby" + THE PUPPY "puppy" (3), THE NEURON WORKERS
 *  "n0".."n3" + THE SQUEEGEE BOT "bot" (4) */
export type Who = "bean" | BmWho;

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
  if (who !== "bean") return bmCharHead(id, t, who);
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
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, MOUTH_V));
};
/** a hand (world, the palm centre). BEAN: R = his RIGHT (the "HUH?" palm, the FOLLOW pole), L = his LEFT (the polaroid); everyone else via
 *  cast_bm_chars bmHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return bmHandAt(id, t, who, side);
  if (!beanShot(id)) return headAt(id, t);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return onCard(id, t, palmOf(A), A.W[2]);
};
/** (fx / lightfx) THE BABY POLAROID's centre (world; shots 1 + 5 while held; null otherwise) + turn (0.6 .. 1: how flat to the lens) */
export const photoPt = (id: number, t: number): { C: V3; turn: number } | null => {
  const k = id === 1 ? hookAt(id, t).photo : id === 5 ? endAt(id, t).photo : 0;
  if (k < 0.01) return null;
  const P = planAt(id, t), ph = P.s.photo;
  if (!ph) return null;
  return { C: onCard(id, t, ph.c, P.s.armL.W[2]), turn: ph.turn };
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 5 while held; null otherwise): beside / above his head SCREEN-LEFT */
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
    windowed(out.places, B, `beanBm|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => smBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], 0, O[2] + 0.05, 1, 0.5);
  }
  bmChars(out, B, id, t, C);
  return out;
};
