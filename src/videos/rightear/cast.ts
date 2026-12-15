// OWNER: agent c (cast + fx). Every CHARACTER card for "Right Ear" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (blinkAt, hookAt, endAt, memeAt, friendAt, scientistAt, strangerAt, workerAt, pathAt, beanSoles, friendSoles, clubSoles,
// workerSoles) + body contracts (arrowBodyAt, deskTopAt). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN = cast_re_plan.ts (the plan) + cast_re_bean.ts (the drawing + the held phone / charger / FOLLOW sign) + cast_re_eye.ts
// (the cute eyes + lids) on cast_re_kit.ts (the blink / chills figure kit); everyone else = cast_re_chars.ts. THE MEME is the smug EYEBROW
// WIGGLE + a THUMBS-UP round the charger (see cast_re_plan). (The lead placeholder notes below are kept as the spec.)
// (was) LEAD PLACEHOLDER: the name / itch / stare / chills / blink machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a
// ROUGH STANDING card at BEAN_L (rough arms: his LEFT hand raised = the cup, his RIGHT at chest = the phone hand; no lean, no phone, no
// charger, no FOLLOW board yet) + LABELLED figures for everyone else (cast_re_chars.ts). READ the blink FINAL cast (src/videos/blink/cast.ts +
// cast_bl_bean / cast_bl_plan / cast_bl_kit / cast_bl_eye / cast_bl_chars: the standing bean, the held clicker + signs, the FOLLOW sign + the
// poof + the loop, the editor at his desk), the chills FINAL cast (cast_ch_*: Brainy + the crew), the stare FINAL cast (cast_st_*),
// cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy what you reuse under your own prefix (cast_re*.ts / fx_re*.ts).
// BEAN's WARDROBE (this short): a LONG-SLEEVED teal bomber jacket (RE_PAL.jacket / jacketDk; cuffs at both wrists, a darker collar) over a
//   white tee, navy jeans, white sneakers. The same head (messy hair, red nose, cute cartoon eyes with simple lids: blinkAt). STANDING on the
//   pavement at BEAN_L, facing the lens, turned BEAN_YAW toward his friend (screen-right).
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-108; hookAt + arrowAt + friendAt): FRAME 0 = THE SCROLL-STOPPER: BEAN BIG, FULLY in frame (head to sneakers) beside his
//     friend, LEANING toward the friend's RIGHT ear (hookAt.lean: a bend at the waist + a head tilt toward him, NEVER behind him, the heads a
//     HAND'S WIDTH apart), his LEFT hand CUPPED beside his mouth at HEAD height on the friend's side (hookAt.cup: THE CUP, the palm toward the
//     ear, never over his mouth / face), a CHEEKY GRIN (hookAt.grin: a sly side-smile, eyes sliding to the lens), his RIGHT hand holding his
//     PHONE at chest height (hookAt.phone: a rounded navy phone, the screen a cartoon BATTERY glyph, glyph drawBattery with hookAt.battery);
//     the psst sparkle-dots are fx's. 0-8 he straightens, the cup comes down to his chest; "favor?" 10: he holds the phone up toward the
//     friend + the lens at chest height (hookAt.show, SETTLED ON 10: the EMPTY red battery readable), a PLEADING puppy-eyed face (hookAt.plead:
//     brows up in the middle, big shiny cartoon eyes, a small pout); 30-40 the phone comes down; "Ask" 41-52 he leans back in + cups his hand
//     again, the cheeky grin, whispering through "right ear" 63-71.
//   4 THE PEAK + FOLLOW + THE LOOP (545-709; endAt + memeAt + friendAt): 545 leaning in + whispering (endAt.lean / cup / psst); 580-592 the
//     cup comes down, he straightens + turns to the LENS (memeAt.look); 592-602 his LEFT hand reaches to the friend's hand at chest height
//     (endAt.reach) and takes the charger ON 602 (ONE charger: the friend's hand + his meet at the hand-off point; you draw it exactly once);
//     THE MEME "THE EYEBROW WIGGLE" 591-618 (memeAt: a closed-mouth SMUG SMIRK ("smirk": one corner up), eyes open + LEVEL looking INTO the
//     lens (never half-lidded, never a side-eye, never a wink), BOTH BROWS bounce up-down twice (memeAt.wiggle 596-612), a small head tilt
//     toward the friend (tilt)); the charger held up at chest height in his LEFT hand (never across his face), the phone in his RIGHT, its
//     battery FILLING red -> green with a little bolt (endAt.battery 600-612: drawBattery charging); 612-618 the phone + the charger shrink
//     away (uniformly about the grips); FOLLOW 619-625 pops up in his RIGHT fist (endAt.sign: the pole at CHEST height, the board beside his
//     head SCREEN-LEFT: never across his face or the friend's), a proud grin + a smug nod (endAt.grin / nod), an idle blink 650; the POOF
//     676-684 (the WHOLE sign + pole shrink uniformly about the grip); 686-694 the phone pops back into his right hand (battery empty again);
//     690-706 he leans back in, his left hand rising to the CUP, the cheeky grin returns (endAt.cheeky) = FRAME 0's pose exactly (THE LOOP:
//     endAt at 709 == hookAt at 0; endAt.cheeky == hookAt.grin).
//   THE FRIEND + THE CLUB CAST + THE HEAD WORKERS: cast_re_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character. **NO hand pose may ever
//   read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE finger.** No point is planned (if you
//   ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). THE CUP = a relaxed
//   curved hand, all fingers TOGETHER + gently curled, beside the mouth at head height (never over the mouth, never a fist, never one finger
//   out). Every hand is OPEN, the CUP, a GRIP (the phone, the charger, the FOLLOW pole, the clipboard, the soda cups, the rubber stamp), a
//   PRESENT palm or a REST. Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on. **No
//   one-frame limb flips: blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT + BENT with
//   SLEEVES; clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. **NOTHING stick- or knob-shaped is ever
//   gripped at belly / hip height** (the FOLLOW pole + the stamp handle at CHEST height). Arms NEVER cross a face; hands NEVER pass in front
//   of anyone's lower belly, hips or crotch, and NEVER rest in a lap: transitions travel at CHEST height or above (cup -> phone, the reach to
//   the charger, the props shrinking away, FOLLOW -> poof -> phone + cup). NO CHARACTER DIRECTLY BEHIND ANOTHER (the whisper: beside, heads a
//   hand's width apart, never touching: no kissing read). Faces never cropped. NEVER the nb mouth "tongue". No nose-picking.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, BEAN_HEAD, beanSoles, hookAt, endAt } from "./story";
import { camB, ndc, visH } from "./fx_cam";
import { NOSE_Y, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, palmOf, UM } from "./cast_rl_limb";
import { rotP, HEAD_K } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, ArmX, armKey, windowed, lightOf } from "./cast_tn_kit";
import { P2 } from "./cast_kit";
import { reBean, followBoardK, FOLLOW_H } from "./cast_re_bean";
import { planAt, beanShot } from "./cast_re_plan";
import { reChars, reCharHead, reHandAt } from "./cast_re_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
/** every character: BEAN, THE FRIEND (shots 1, 4), THE SCIENTIST + STRANGER A + B (2), THE YES WORKER "lw" + THE RIGHT WORKER "rw" (3) */
export type Who = "bean" | "friend" | "sci" | "a" | "b" | "lw" | "rw";

/** (CHANNEL SAFETY) a hand TWISTING palm <-> back passes EDGE-ON, where a flat upright hand collapses into ONE upright stick. Wherever a hand
 *  is near edge-on it is turned toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect at tw 0 / PI.
 *  keepIndex: a point keeps its index straight (the others still curl). (No point is planned in this short.) */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
const onCard = (id: number, t: number, q: P2): V3 => planAt(id, t).J.world([q[0], q[1], 0]);

// ---------------- the contract helpers other modules read ----------------
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return reCharHead(id, t, who);
  if (!beanShot(id)) return BEAN_HEAD;
  return onCard(id, t, planAt(id, t).hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.04, 0.1);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, 0.02, 0.1);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, EYE_Y]));
};
/** BEAN's MOUTH (world): the psst sparkle-dots start beside it (his cupped hand's side) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.1, 0.1);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, 0.45 * B_A]));
};
/** a hand (world, the palm centre). BEAN: R = his RIGHT (the phone, the FOLLOW pole), L = his LEFT (THE CUP, the charger + the thumbs-up);
 *  everyone else via cast_re_chars reHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return reHandAt(id, t, who, side);
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.4, 0.1);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL, q = palmOf(A);
  return P.J.world(P.J.un(q, A.W[2]));
};
/** (fx) BEAN's PHONE screen centre (world; null when not held) */
export const phonePt = (id: number, t: number): V3 | null => {
  const k = id === 1 ? hookAt(id, t).phone : id === 4 ? endAt(id, t).phone : 0;
  if (k < 0.01) return null;
  const P = planAt(id, t), ph = P.s.phone;
  if (!ph) return null;
  const q: P2 = [ph.at[0] + Math.sin(ph.an) * 0.06 * UM * k, ph.at[1] - Math.cos(ph.an) * 0.06 * UM * k];
  return P.J.world(P.J.un(q, P.s.armR.W[2]));
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 4 while held; null otherwise): beside his head SCREEN-LEFT */
export const signAt = (id: number, t: number): V3 | null => {
  const k = id === 4 ? endAt(id, t).sign : 0;
  if (k < 0.001) return null;
  const P = planAt(id, t), fo = P.s.follow;
  if (!fo) return null;
  const bs = followBoardK(fo.k), ay = fo.board[1] + FOLLOW_H / 2;
  const q: P2 = [fo.at[0] + fo.board[0] * bs, fo.at[1] + ay + (fo.board[1] - ay) * bs];
  return P.J.world(P.J.un(q, P.s.armR.W[2]));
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
  const out: Stage = { places: [], fx: [] }, f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = planAt(id, t, C), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), legR: 0, legL: 0, x: Pl.key };
    windowed(out.places, B, `beanRe|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => reBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], 0, O[2] + 0.05, 1, 0.5);
  }
  reChars(out, B, id, t, C);
  void lightOf;
  return out;
};
