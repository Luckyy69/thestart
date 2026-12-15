// OWNER: agent c (cast + fx). Every CHARACTER card for "Dreams" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed off
// story.ts state (sleepAt, blinkAt, hookAt, wakeAt, endAt, bubbleAt, crewAt, crewBlinkAt, beanBedAt, beanHeadAt, crewSoles) + body contracts
// (saveRockerAt.top, projBodyAt.btn, boxLidAt.edge). Expressions land 0-3 frames before their word.
// BUILT (agent c): BEAN IN BED = cast_dm_bean.ts (ONE bed card at BEAN_CARD_Z on the alarm FINAL model: pillow + patchwork quilt + star
// pyjamas drawn in it, the cute lids of cast_dm_eye), the ONE sleeved arm + safeTurn = cast_dm_arm.ts, THE CREW = cast_dm_chars.ts. (The
// placeholder notes below are the spec it was built to.) READ the alarm FINAL cast (src/videos/alarm: BEAN in bed = ONE rolled card at
// BEAN_CARD_Z with the pillow + quilt drawn in it; read-only), the past FINAL cast (cast.ts + cast_ps_*; READ-ONLY, being fixed), the bones
// FINAL cast (cast_bn_*), cast_tn_hand.ts + cast_tn_kit.ts BEFORE you build. Copy what you reuse under your own prefix (cast_dm*.ts /
// fx_dm*.ts).
// BEAN's WARDROBE (this short): FULL PYJAMAS (DM_PAL.pj / pjDk periwinkle with little cream stars pjStar, LONG sleeves, cuffs pjCuff at both
//   wrists), the same head (messy brown hair, red nose, cute cartoon eyes with simple lids). IN BED the whole short: his card at
//   beanBedAt (BEAN_BED_O, the card plane at BEAN_CARD_Z) carries THE PILLOW (pillow / pillowDk) + THE QUILT (quilt patchwork, quiltEdge
//   piping) whose hem continues onto props' far quilt slab (QUILT_EDGE_X, QUILT_Y). Lying: the head on the pillow at BEAN_HEAD_BED, the quilt
//   TO HIS CHEST; sitting up (hookAt.sit / wakeAt.sit): the head at BEAN_SIT_HEAD (story beanHeadAt(sit)), the quilt at his WAIST
//   (QUILT_SIT_Y).
// BED RULES (binding): BOTH HANDS ALWAYS ABOVE THE QUILT, NEVER under it, never moving under it; lying: the mittens rest on the quilt at
//   CHEST height; sitting: on top of the quilt at chest height or raised (an open-palm ta-da, the FOLLOW fist); scratching (none planned)
//   only head / neck / shoulder; long pyjama sleeves always.
// BEAN's PLAN:
//   1 THE HOOK (0-245): FRAME 0 = THE SCROLL-STOPPER: BEAN ASLEEP (sleepAt.asleep: closed happy U-lids, a soft sleep smile, slow breathing
//     (breath: the quilt rises a hair)), BIG in frame, the PANCAKE BUBBLE above him (fx); the smile widens on "night" (hookAt.bliss); ON 52 his
//     eyes POP open (hookAt.wake), the bubble pops (fx), he SITS UP 54-64 (sit), looks to the lens (look), smug "nope, I never dream" (smug: a
//     cocky little smile, brows high, chin up) + THE NOPE HEAD SHAKE ON "don't" 81 (shake), "Seriously." DEADPAN 104-124 (flat mouth, level
//     eyes, one slow blink 116), lies back 118-130 + snuggles (snug) and falls asleep (the clock spins to the next night): the count bubbles
//     cascade (fx) while he sleeps with the bliss smile; the push into the pancake bubble 228-245 (the DREAM WIPE, ov).
//   3 THE MEME + FOLLOW + THE LOOP (526-679; wakeAt + endAt): asleep, the alarm rings 530; ON "wake" 539-540 he JOLTS up to sitting (jolt,
//     sit), "THE PILLOW-CREASE STARE" (stare 543-588: frozen into the lens, ONE eye WIDE (eyeWide: his LEFT = screen-right; round + glossy),
//     the other brow low + puzzled (brow), a slow head tilt (tilt), the red PILLOW CREASE across his cheek (crease), his hair flat on one
//     side with ONE tuft sticking straight up (hair), hands ON TOP of the quilt at chest height), realise (566-596: "wait... I was riding a
//     PANCAKE?": the wide eye sparkles, a delighted smile); FOLLOW 590-596 in his RIGHT fist at chest height (endAt.sign: the board + pole as
//     ONE piece scaling about the grip, the board SCREEN-LEFT of his head at FOLLOW_C, never across a face), grin2 + nod, THE POOF 640-648,
//     flops back 646-658 (flop), sleep smile (sleep), snug -> == frame 0 (THE LOOP).
//   THE CREW: cast_dm_chars (see its header).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY, the highest priority; every earlier QA) ==========
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand.ts) for BEAN; the crew use round mitten-ish cartoon hands
//   (same rules). **NO hand pose may ever read as an obscene gesture, in ANY frame (blends included): never a lone upright MIDDLE finger.**
//   No point is planned (if you ever extend a finger it is a clear 3/4 INDEX, the others curled, the thumb visible, at chest / shoulder
//   height). Every hand is OPEN, a GRIP (the FOLLOW pole at CHEST height), a TA-DA (short bent sleeved arms, OPEN palm mittens with NO thumb
//   bump, at shoulder height, splayed outward), a PRESS (a flat palm DOWN onto the SAVE rocker / the projector's ON dome at chest height), a
//   LIFT (open palms under the box lid's edge at chest height) or a REST (on top of the quilt / the console). Blend poses PER JOINT (all
//   curling fingers together); safeTurn(A, dir) whenever a hand passes edge-on. **No one-frame limb flips: blend WRIST TARGETS on the shortest
//   path + re-solve.** Arms SHORT + BENT with SLEEVES (BEAN's pyjama cuffs; the crew's stubby blob arms: NEVER bare sleeve TUBES); clamp every
//   projected forearm to >= 0.7 x the upper arm. **NOTHING stick- or knob-shaped is ever gripped at belly / hip height.** Arms NEVER cross a
//   face; hands NEVER pass in front of anyone's lower belly, hips or crotch, and NEVER rest in a lap / under the quilt: transitions travel at
//   CHEST height or above. NO CHARACTER DIRECTLY BEHIND ANOTHER. Faces never cropped. NEVER the nb mouth "tongue" (open mouths are a dark plum
//   shape). No nose-picking (BEAN's hands never near his nose). Eyes stay cute cartoon eyes, never half-lidded (sleep = closed happy U-lids).
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, FPS, BEAN_HEAD_BED, beanBedAt } from "./story";
import { camB, unitW, ndc, visH } from "./fx_cam";
import { P2 } from "./cast_kit";
import { B_A } from "./cast_bean";
import { NOSE_Y, EYE_X, EYE_Y } from "./cast_nb";
import { HEAD_K, rotP } from "./cast_rl_bean";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, projector, windowed, bbOf } from "./cast_tn_kit";
import { dmChars, dmCharHead, dmHandAt, DmWho } from "./cast_dm_chars";
import { BED_K, beanBedState, drawBeanBed, bedPts, palmOfB, signCenter, signC, BeanBed } from "./cast_dm_bean";
export { safeTurn } from "./cast_dm_arm";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card origin (world): story beanBedAt (mattress level at the head end of the bed) */
export const beanAt = (id: number, t: number): V3 => beanBedAt(id, t);
/** every character: BEAN (shots 1, 3), THE CREW "c0" / "c1" (shot 2) */
export type Who = "bean" | DmWho;

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 3;
/** BEAN's bed state (the bed card's projector uses the shot camera; the arm solve is camera-independent to << 1 mm) */
const stateAt = (id: number, t: number): BeanBed => beanBedState(id, t, projector(BED_K, camOf(id, F(t)).C), -2.3);
/** head-local (head units, B_A = the radius) -> card units */
const hpt = (s: BeanBed, v: P2): P2 => rotP([s.hc[0] + v[0] * HEAD_K * s.hk, s.hc[1] + v[1] * HEAD_K * s.hk], s.hc, s.tilt);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return dmCharHead(id, t, who);
  if (!beanShot(id)) return BEAN_HEAD_BED;
  return unitW(BED_K, stateAt(id, t).hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [0, NOSE_Y])); };
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [0, EYE_Y])); };
/** BEAN's WIDE eye (his LEFT = screen-right; world): fx's realise sparkle sits at its outer corner */
export const wideEyeAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [EYE_X, EYE_Y])); };
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [0, 0.47 * B_A])); };
/** a hand (world, the palm centre). BEAN: R = his RIGHT (screen-left: the FOLLOW fist), L = his LEFT; the crew via cast_dm_chars dmHandAt */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return dmHandAt(id, t, who, side);
  if (!beanShot(id)) return BEAN_HEAD_BED;
  const s = stateAt(id, t);
  return unitW(BED_K, palmOfB(side === "R" ? s.armR : s.armL));
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 3 while held; null otherwise): above-left of his head (screen-left), on his card */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 3) return null;
  const s = stateAt(id, t);
  return s.sign ? unitW(BED_K, signC(s.sign)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world): THE POOF's centre (it stays put while the sign shrinks into it) */
export const signHomeAt = (id: number, t: number): V3 => { const s = stateAt(id, Math.min(t, 639 / FPS)); return unitW(BED_K, signCenter(s.sign ? s.sign.grip : palmOfB(s.armR), 1)); };
/** (fx) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
void UM;

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const s = beanBedState(id, t, projector(BED_K, C), lt);
    const key = fkey({ ...s, armR: { ...s.armR, J: undefined }, armL: { ...s.armL, J: undefined } });
    windowed(out.places, B, `dmBean|${id}|${key}`, BED_K, bbOf(bedPts(s), 0.06 * UM), (p) => drawBeanBed(p, s), { shadow: false, cap: 2048 });
  }
  dmChars(out.places, B, id, t, C);
  return out;
};
