// OWNER: agent c (cast + fx). Every CHARACTER card for "Body Alarm" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (hookAt, surpriseAt, memeAt, endAt, workerAt, roommateAt, clockAt, beanBedAt, workerSoles, roommateSoles) + body
// contracts (clockBodyAt.btn, dialBodyAt.knob, valveAt.grips, chairAt.seat). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN IN BED = cast_al_bean.ts (one bed card + the quilt drape card), the worker + roommate = cast_al_chars.ts, the ONE sleeved arm
// + safeTurn = cast_al_arm.ts (finger-level hand from cast_tn_hand). The bed card stands upright at BEAN_CARD_Z (card units = world metres).
// BEAN's WARDROBE (this short): PYJAMAS: a SKY-BLUE long-sleeved pyjama top (AL_PAL.pj, white piping, cream buttons: the sleeves reach the
//   wrists). The same head (messy hair, red nose). IN BED under THE QUILT (drawn IN his card: a SIMPLE FLAT patchwork panel, see below) with
//   THE PILLOW (in his card) under his head.
// ===================== THE BED LAW (binding; CHANNEL SAFETY) =====================
//   BEAN lies on his back in ONE card in the vertical plane z = BEAN_CARD_Z (story), rolled +90 deg (head toward -x = screen-left), the
//   bed-space origin BEAN_BED_O (the mattress top under the head end); head centre at rest = BEAN_HEAD_BED (headAt must match it); his face
//   turned 3/4 to the lens (eyes free to look at the clock (screen-right, toward the lens) or at the lens). THE QUILT covers him from the
//   chest down (its top edge at card x QUILT_EDGE_X, its top surface ~QUILT_Y): a FLAT patchwork panel with a soft rounded top edge + a
//   straight hem, NO bumps, NO lumps, NO tenting, never shaped to what is under it below the chest; it only BREATHES as one whole panel
//   (a 1-2 % loop-safe rise, cyc()). His HANDS stay ABOVE the quilt at CHEST or FACE level: at rest BOTH fists grip the quilt's top edge
//   at his chin (frame 0); the clock tap (his RIGHT hand) leaves the edge at chest height and travels at chest / shoulder height to the
//   button and back; the FOLLOW pole (his LEFT hand) is held at chest height ABOVE the quilt, the board beside his head screen-right. Nothing
//   under the quilt moves.
// BEAN's PLAN (the builder replaces the rough one below):
//   1 THE HOOK (0-114): FRAME 0 = THE SCROLL-STOPPER: lying, EYES SNAPPED WIDE OPEN (hookAt.stare: round eyes, tiny pupils locked on the
//     clock, brows up, mouth a small tight line), both fists at the quilt edge at his chin; motion from frame 1 (breathing, the twitch on 8,
//     the slow suspicious squint 20-40); 45 the ring: a flinch (flinch) -> his RIGHT hand REACHES (hookAt.reach: a SHORT BENT arm, the hand at
//     chest / shoulder height, never across his face) and TAPS the clock's button with flat fingertips (ON clockBodyAt.btn, exactly, 54) ->
//     back to the quilt edge (57-66); smug closed-mouth smile (smug 54+), eyes slide to the LENS (lookCam 84-90), a brow WAGGLE on "luck" 93.
//   3 THE SURPRISE (490-534; surpriseAt + memeAt): DEEP ASLEEP (eyes shut, mouth open in a soft round snore (NO tongue), a tiny shiny drool
//     bead at the corner (cute), snore breathing); 497 a sleepy twitch (startle); ON 503 he ROCKETS UP TO SITTING (jolt: the card un-rolls
//     about the hips to upright, his head to BEAN_SIT_HEAD; the quilt stays a flat panel over his legs, his BOTH fists clutch its top edge
//     at his CHIN) -> THE MEME "THE BED-HEAD REBOOT" (memeAt: the hair BLASTED STRAIGHT UP into a tall spiky crest (hair spring, quivering),
//     ONE HUGE round eye with a turning SPIRAL pupil (spiral) + the other a tiny squinting PINPRICK, a red PILLOW-CREASE line across one cheek,
//     a crooked "wha?" mouth (teeth ok, NO tongue), a slow dazed head wobble (wobble)); fx draws "WHERE AM I?" beside his head.
//   5 FOLLOW + THE LOOP (561-649; endAt): lying, propped on the pillow, the FOLLOW sign up in his LEFT fist (sign: the pole at chest height
//     above the quilt, the board high beside his head screen-right, never across his face), a proud grin, a wink on "facts" 600, the POOF
//     606-614 (the WHOLE sign + pole shrink uniformly about the grip); the hand settles back on the quilt edge at his chin (settle 614-624,
//     at chest height), eyes close (shut 620-628), ON 640 the eyes SNAP WIDE OPEN (snap) = FRAME 0's pose exactly (THE LOOP: endAt at 649 ==
//     hookAt at 0).
//   THE WORKER (cast_al_chars; shots 2 + 4): see its header. THE ROOMMATE (cast_al_chars; shot 3): see its header.
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; six / glow / earworm / buzz / name QA) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for EVERY hand of EVERY character (BEAN, the worker, the
//   roommate). **NO hand pose may ever read as an obscene gesture, in ANY frame (flips + blends included): never a lone upright MIDDLE
//   finger.** No point is planned (the clock tap is a FLAT fingertips-together press from above; if you ever extend a finger it is a clear
//   3/4 INDEX, the others curled, the thumb visible, at chest / shoulder height). Every hand is OPEN, a GRIP or a REST. Blend open <-> grip
//   PER JOINT (all curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on. **No one-frame limb flips: blend WRIST TARGETS
//   on the shortest path + re-solve (never mixArmS two far-apart solutions).** Arms SHORT + BENT with SLEEVES; clamp every projected forearm to
//   >= 0.7 x the upper arm; out of reach -> TELL THE LEAD. Arms NEVER cross a face; hands NEVER pass in front of anyone's lower belly, hips
//   or crotch: transitions travel at CHEST height or above. NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never cropped.
// THE CAST: BEAN (1, 3, 5: in bed); THE WORKER (2, 4); THE ROOMMATE (3: in the doorway).
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, FPS, BEAN_HEAD_BED, beanBedAt, inRoom } from "./story";
import { camB, unitW, ndc, visH } from "./fx_cam";
import { P2 } from "./cast_kit";
import { B_A } from "./cast_bean";
import { NOSE_Y } from "./cast_nb";
import { HEAD_K, rotP } from "./cast_rl_bean";
import { BEAN_SC as BEAN_SC_L, UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, projector, windowed, bbOf } from "./cast_tn_kit";
import { alChars, alCharHead } from "./cast_al_chars";
import { BED_K, DRAPE_K, beanBedState, drawBeanBed, drawDrape, bedPts, palmOfB, signCenter, BeanBed } from "./cast_al_bean";
export { safeTurn } from "./cast_al_arm";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's bed-space origin (world): story beanBedAt */
export const beanAt = (id: number, t: number): V3 => beanBedAt(id, t);
export type Who = "bean" | "worker" | "roommate";

const beanShot = (id: number) => inRoom(id);
/** BEAN's bed state (the bed card's projector uses the shot camera; the arm solve is camera-independent to << 1 mm) */
const stateAt = (id: number, t: number): BeanBed => {
  const C = camOf(id, F(t)).C;
  return beanBedState(id, t, projector(BED_K, C), -2.3);
};
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return alCharHead(id, t, who);
  if (!beanShot(id)) return BEAN_HEAD_BED;
  return unitW(BED_K, stateAt(id, t).hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return BEAN_HEAD_BED;
  const s = stateAt(id, t);
  return unitW(BED_K, hpt(s.hc, s.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return BEAN_HEAD_BED;
  const s = stateAt(id, t);
  return unitW(BED_K, hpt(s.hc, s.tilt, [0, -0.05 * B_A]));
};
/** BEAN's MOUTH (world: fx's Zzz origin + the drool bead + lightfx guards) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return BEAN_HEAD_BED;
  const s = stateAt(id, t);
  return unitW(BED_K, hpt(s.hc, s.tilt, [0, 0.47 * B_A]));
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (the clock tap), L = his LEFT (the FOLLOW pole) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return BEAN_HEAD_BED;
  const s = stateAt(id, t);
  return unitW(BED_K, palmOfB(side === "R" ? s.armR : s.armL));
};
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 5); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const s = stateAt(id, t);
  return s.sign ? unitW(BED_K, signCenter(s.sign.grip, s.sign.s)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world, 5): THE POOF's centre (stays put while the sign shrinks into it) */
export const signHomeAt = (id: number, t: number): V3 => unitW(BED_K, signCenter(palmOfB(stateAt(id, Math.min(t, 605 / FPS)).armL), 1));
/** (fx) BEAN's head tilt (rad) + the meme amount (the dizzy spirals ride on his crest) */
export const beanPose = (id: number, t: number) => { const s = stateAt(id, t); return { tilt: s.tilt, sit: s.sit, meme: s.meme.k, ding: s.ding, hc: unitW(BED_K, s.hc), r: HEAD_K * B_A / UM }; };

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const s = beanBedState(id, t, projector(BED_K, C), lt);
    const key = fkey({ ...s, armR: { ...s.armR, J: undefined }, armL: { ...s.armL, J: undefined } });
    windowed(out.places, B, `alBean|${id}|${key}`, BED_K, bbOf(bedPts(s), 0.06 * UM), (p) => drawBeanBed(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `alDrape|${Math.round(s.quilt.x0 * 200)}`, DRAPE_K, bbOf([[300 - 1.4 * UM, 975 - 0.66 * UM], [300 + 1.1 * UM, 975 - 0.2 * UM]], 0.02 * UM), (p) => drawDrape(p, s.quilt.x0), { shadow: false, cap: 1280 });
  }
  alChars(out.places, B, id, t, C);
  void FPS;
  return out;
};
