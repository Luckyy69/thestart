// OWNER: agent c (cast + fx). Every CHARACTER card for "Blink Blackout" (Canvas2D window cards, ink outlines), pure functions of (id, t)
// keyed off story.ts state (blinkAt, hookAt, clickerAt, blackoutAt, clockBeanAt, memeAt, editorAt, endAt, beanSoles, editorSoles, reflHead) +
// body contracts (stripFrameAt, snipAt, deskTop). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN STANDING = cast_bl_plan.ts (the plan) + cast_bl_bean.ts (the drawing, the clicker, the signs) + cast_bl_eye.ts (the cute
// eyes + lids) on cast_bl_kit.ts (the chills figure kit); the editor + the reflection in cast_bl_chars.ts. (The lead placeholder notes below
// are kept as the spec.)
// (was) LEAD PLACEHOLDER: the name / itch / stare / chills machinery (window cards, the 3D-solved arms, rlBean, safeTurn) drawing BEAN as a ROUGH
// STANDING card at BEAN_L (rough arms, NO eyelids yet, no clicker, no signs) + LABELLED figures for the editor + the reflection
// (cast_bl_chars.ts). READ the chills FINAL cast (src/videos/chills/cast.ts + cast_ch_bean.ts + cast_ch_plan.ts + cast_ch_kit.ts +
// cast_ch_chars.ts: the standing bean, the FOLLOW sign + the poof + the loop, Brainy's held props), the stare FINAL cast (src/videos/stare:
// cast_st_bean / cast_st_beanplan / cast_st_kit / cast_st_chars), the eigengrau / mirror / floaters EYE work (src/videos/eigengrau,
// src/videos/mirror, src/videos/floaters: cartoon lids + lashes, the deadpan blink), cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy
// what you reuse under your own prefix (cast_bl*.ts / fx_bl*.ts).
// BEAN's WARDROBE (this short): a LONG-SLEEVED sky-blue + white striped breton top (BL_PAL.top / topStripe; both sleeves to the wrist with a
//   cuff), rolled-up navy chinos, red canvas sneakers. The same head (messy hair, red nose). STANDING on the promenade at BEAN_L, facing the
//   lens. HIS EYES (blinkAt, the whole short): simple CARTOON LIDS: a skin-coloured upper lid that slides DOWN over the eye (l = his LEFT eye,
//   screen-right; r = his RIGHT), an ink lid line with 3 little LASHES at its outer corner, the lower lid rising a touch at full closure; a
//   closed eye = a soft downward curve with the lashes. Cute, never anatomical, never bloodshot / veiny / pin-pupil.
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-175; hookAt + blinkAt + clickerAt + blackoutAt): FRAME 0 = THE SCROLL-STOPPER: BIG, centred, FULLY in frame (head to
//     sneakers), face below the hook band, MID-BLINK: his LEFT eye (screen-right) HALF-CLOSED by a HEAVY lid (blinkAt.l 0.55: a thick lid
//     with lashes), his RIGHT eye WIDE + shocked (hookAt.shock: round, the brow way up), mouth a small shocked "o", both hands up in a startled
//     "WHOA" (hookAt.whoa: flat open palms at CHEST height in front of his shoulders, elbows bent, fingers together, never over his face); the
//     BLINK BURST beside his half-closed eye is fx's. The lid lifts by 5; "blind" 11: a full blink (with THE SHUTTERS). 18-24 the CLICKER pops
//     into his LEFT hand (clickerAt.show; drawn by you: a big round chrome tally counter, a round red push button on top under his thumb, a
//     navy window with chunky white digits "0".."15" (glyph drawPlate, the digits >= 6 % of the frame height in C1hook), held up beside his
//     head SCREEN-RIGHT at shoulder height, never over his face); 26-50 his thumb clicks (clickerAt.tick: the button dips), the digits roll to
//     "15" (SETTLED ON 50); he glances at it, impressed (hookAt.look 30-54). "blink" 85: a blink. The clicker shrinks away in his hand (96-104).
//     "tiny" 128: a blink (THE SHUTTERS); as they reopen the BLACKOUT sign pops up in his LEFT fist (blackoutAt.sign: a cream board "BLACKOUT"
//     on a short pole, the pole at CHEST height, the board beside his head SCREEN-RIGHT, SETTLED ON 138, >= 6 %), a proud "ta-da" face
//     (hookAt.proud); the sign POOFs 166-174 (the WHOLE sign + pole shrink uniformly about the grip).
//   2 THE DAY CLOCK (175-407; clockBeanAt + blinkAt): BEAN beside the day clock (body's sign, screen-left of him in C2clock): idle blinks; he
//     PRESENTS the clock (clockBeanAt.present: his RIGHT flat open palm toward it at CHEST height, 226-280); "closed" 303: his eyes droop SHUT
//     (blinkAt), a sleepy smile, a slow head-nod (clockBeanAt.sleepy / nod); THE PAUSE: he peeks at the night slice with his LEFT eye (355-360),
//     then both, a delighted "ooh" (clockBeanAt.peek) + two blinks (372, 386).
//   3 THE REFLECTION (407-620; screenAt.mirror + memeAt): cast_bl_chars (see its header): BEAN's head + shoulders BIG inside the oval mirror on
//     the cinema screen: neutral + curious 446-506, THE MEME "THE STARING CONTEST" 508-584 (puffed cheeks, wobbly pout, quivering brows, round
//     fixed eyes with trembling lids, a sweat bead), "THE SUSPICIOUS SQUINT" 588-619. IT NEVER BLINKS.
//   4 FOLLOW + THE LOOP (620-709; endAt): the FOLLOW sign up in his LEFT fist (endAt.sign: the pole at chest height, the board beside his head
//     SCREEN-RIGHT, never across his face), a proud grin + a smug nod (endAt.grin / nod), an idle blink at 652; the POOF 676-684 (the WHOLE sign
//     + pole shrink uniformly about the grip); his hands fly back up to the "whoa" (endAt.whoa 684-700), the shocked face returns (endAt.shock),
//     the heavy lid drops over his LEFT eye (blinkAt 701-709) = FRAME 0's pose exactly (THE LOOP: endAt at 709 == hookAt at 0).
//   THE EDITOR + THE REFLECTION: cast_bl_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character (the editor's white
//   gloves too). **NO hand pose may ever read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE
//   finger.** No point is planned (if you ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest /
//   shoulder height). The "WHOA" = flat open palms, fingers TOGETHER, at chest height. A PRESS = the thumb on the clicker button / a flat palm
//   on the tape. Every hand is OPEN, the WHOA, a GRIP (the clicker, the sign poles, the scissors, the tape roll), a PRESS, the PRESENT palm or a
//   REST. Blend poses PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on. **No one-frame limb flips:
//   blend WRIST TARGETS on the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT + BENT with SLEEVES / gloves;
//   clamp every projected forearm to >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. **NOTHING stick- or knob-shaped is ever gripped at
//   belly / hip height** (the sign poles at CHEST height; the scissors + the tape roll at the editor's chest height over the desk). Arms NEVER
//   cross a face; hands NEVER pass in front of anyone's lower belly, hips or crotch, and NEVER rest in a lap: transitions travel at CHEST
//   height or above (the "whoa" -> clicker, the clicker -> rest, FOLLOW -> poof -> "whoa"). NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never
//   cropped.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, BEAN_HEAD, beanSoles, clickerAt, blackoutAt, endAt, FPS } from "./story";
import { camB, ndc, visH } from "./fx_cam";
import { NOSE_Y, EYE_X, EYE_Y } from "./cast_nb";
import { B_A } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, palmOf } from "./cast_rl_limb";
import { rotP, HEAD_K } from "./cast_rl_bean";
import { F, fkey, at, sm, camOf, ArmX, armKey, windowed } from "./cast_tn_kit";
import { P2 } from "./cast_kit";
import { blBean } from "./cast_bl_bean";
import { planAt, beanShot } from "./cast_bl_plan";
import { blChars, blCharHead } from "./cast_bl_chars";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's soles (world): story beanSoles */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "editor" | "refl";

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
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards); in shot 3 "bean" = the
 *  reflection's head on the cinema screen */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return blCharHead(id, t, who);
  if (!beanShot(id)) return id === 3 ? blCharHead(id, t, "refl") : BEAN_HEAD;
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
/** (fx) BEAN's LEFT (screen-right) eye centre (world): the BLINK BURST sits just outside it (screen-right), never over his face */
export const eyeLAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0.08, 0.02, 0.1);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [EYE_X, EYE_Y]));
};
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.1, 0.1);
  const P = planAt(id, t);
  return onCard(id, t, hpt(P.hc, P.tilt, [0, 0.45 * B_A]));
};
/** (fx) the top of BEAN's hair (world) */
export const beanTopAt = (id: number, t: number): V3 => { if (!beanShot(id)) return at(headAt(id, t), 0, 0.3, 0); return onCard(id, t, planAt(id, t).top); };
/** BEAN's hand (world, the palm centre): R = his RIGHT (the whoa, the PRESENT palm), L = his LEFT (the whoa, the clicker, the BLACKOUT + FOLLOW poles) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(headAt(id, t), 0, -0.4, 0.1);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL, q = palmOf(A);
  return P.J.world(P.J.un(q, A.W[2]));
};
// THE HELD PROPS are interior's (props_blheld.ts): these mirror its heldClickerC / heldSignC maths exactly (BEAN's hands grip those points);
// at merge the lead may point these at props_blheld directly (it imports handAt / headAt from here, so mirror rather than import).
const CLK_UP = 0.2;
const SIGN_OFF: Record<string, V3> = { BLACKOUT: [0.2, 0.4, 0], FOLLOW: [0.21, 0.4, 0] };
const smooth01 = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
/** (fx) the CLICKER's centre (world, shot 1 while clickerAt.show; null otherwise) = interior heldClickerC: his LEFT fist + 0.2 m up x scale */
export const clickerPt = (id: number, t: number): V3 | null => {
  const show = id === 1 ? clickerAt(id, t).show : 0;
  if (show < 0.01) return null;
  const f = t * FPS, s = show * (1 - 0.28 * smooth01((f - 60) / 20)), h = handAt(id, t, "L");
  return [h[0], h[1] + CLK_UP * s, h[2]];
};
/** (fx / lightfx) the held sign BOARD centre (world) = interior heldSignC: from his LEFT fist up to above his head (a touch screen-right) by
 *  the sign's pop k; null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 1 && id !== 4) return null;
  const k = id === 1 ? blackoutAt(id, t).sign : endAt(id, t).sign;
  if (k < 0.001) return null;
  const h = handAt(id, t, "L"), H = headAt(id, t), o = SIGN_OFF[id === 1 ? "BLACKOUT" : "FOLLOW"];
  return [h[0] + (H[0] + o[0] - h[0]) * k, h[1] + (H[1] + o[1] - h[1]) * k, h[2] + (H[2] + o[2] - h[2]) * k];
};
/** (fx) the sign's GRIP (world: his LEFT fist on the pole) while a sign is up */
export const signGripAt = (id: number, t: number): V3 | null => (signAt(id, t) ? handAt(id, t, "L") : null);
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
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
    windowed(out.places, B, `beanBl|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => blBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], 0, O[2] + 0.05, 1, 0.5);
  }
  blChars(out, B, id, t, C);
  return out;
};
