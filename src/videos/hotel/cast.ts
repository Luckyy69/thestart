// OWNER: agent c (cast + fx). Every CHARACTER of "Hotel" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
// The spec (lead):
//   BEAN (shots 1 + 3; one card in the bed, origin beanBedAt; generic cartoon bean in PYJAMAS (BN_PAL / HT_PAL bean colours), cute
//   cartoon eyes, the BED RULES: the quilt (duvet / duvetDk: the SAME white hotel duvet as props' far part) to his CHEST, BOTH hands ALWAYS
//   ABOVE the quilt, nothing under it moves):
//     - THE HALF-AWAKE FACE (oneEyeAt): his RIGHT eye (screen-left) wide open, round + glossy, darting round the room (dart), popping ON
//       "half" 56 (pop); his LEFT eye (screen-right) a closed happy sleeping U-lid (other 0); the SPLIT MOUTH (split: half a sleepy smile on
//       the sleeping side, half a worried line on the awake side); the toss 80-118 (head turns on the pillow ONLY), the DEADPAN to the lens
//       ON "Seriously." 120-150, both eyes UP at the wall clock 160-176 (clock), THE BIG DROOPY FACE on "hotel sleep feels so bad" 169-209
//       (droop: brows sag, a long wobbly frown, the hair wilts: never half-lids). Both eyes open 156-212.
//     - THE JOLT (jumpAt, shot 3): asleep 472-474 (both eyes shut, peaceful), ON 474 he JOLTS from lying to SITTING BOLT UPRIGHT (jolt / sit:
//       a spring, the quilt stays at his chest/lap, the hands land ON TOP of the quilt at chest height), hair blasted up (hair), eyes WIDE.
//     - THE NIGHT-GUARD NOD (saluteAt): frozen bolt upright 520-586 (stare: both eyes WIDE + round, a flat tiny mouth), the slow head TURN
//       from the insert side (screen-right) to the LENS 552-566, ONE slow small NOD 568-580. Deadpan, no hand gesture.
//     - FOLLOW + THE LOOP (endAt): the FOLLOW sign (board + pole ONE piece, scaling about the grip) pops up in his RIGHT fist at chest height
//       above the quilt 584-590, the board screen-LEFT of his head (FOLLOW_C), a proud grin + nod; THE POOF 638-646 (fx), the FLOP back onto
//       the pillow 642-654, his LEFT eye drifts shut 648-654, the snug 652-660: at 676 == frame 0.
//     - Hands NEVER at the lower belly / hips; nothing stick-shaped gripped at the belly; safeTurn for every turn (shortest path, 3/4 index
//       points: never an obscene pose); arms short, bent, sleeved.
//   LEFTY + RIGHTY (shot 2): cast_ht_chars.ts (its header has the plan).
// CONTRACTS (fx / lightfx / overlays read these): headAt, noseAt, eyesAt, openEyeAt, mouthAt, handAt, signAt, signHomeAt, headScr, beanAt,
// castAt, Who.
// BUILT (agent c): BEAN = cast_ht_bean (the hotel bed card, driven by oneEyeAt / jumpAt / saluteAt / endAt directly: no compat block);
// the blobs = cast_ht_chars.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, FPS, BEAN_HEAD_BED, beanBedAt, Who2 } from "./story";
import { camB, unitW, ndc, visH } from "./fx_cam";
import { P2 } from "./cast_kit";
import { B_A } from "./cast_bean";
import { NOSE_Y, EYE_X, EYE_Y } from "./cast_nb";
import { HEAD_K, rotP } from "./cast_rl_bean";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, projector, windowed, bbOf } from "./cast_tn_kit";
import { htChars, htCharHead, htHandAt } from "./cast_ht_chars";
import { BED_K, beanBedState, drawBeanBed, bedPts, palmOfB, signCenter, signC, BeanBed } from "./cast_ht_bean";
export { safeTurn } from "./cast_dm_arm";

/** BEAN's card origin (world): story beanBedAt */
export const beanAt = (id: number, t: number): V3 => beanBedAt(id, t);
/** every character: BEAN (shots 1, 3), LEFTY + RIGHTY (shot 2) */
export type Who = "bean" | Who2;

const beanShot = (id: number) => id === 1 || id === 3;
const stateAt = (id: number, t: number): BeanBed => beanBedState(id, t, projector(BED_K, camOf(id, F(t)).C), -2.3);
const hpt = (s: BeanBed, v: P2): P2 => rotP([s.hc[0] + v[0] * HEAD_K * s.hk, s.hc[1] + v[1] * HEAD_K * s.hk], s.hc, s.tilt);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return htCharHead(id, t, who);
  if (!beanShot(id)) return BEAN_HEAD_BED;
  return unitW(BED_K, stateAt(id, t).hc);
};
/** BEAN's NOSE (world) */
export const noseAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [0, NOSE_Y])); };
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [0, EYE_Y])); };
/** BEAN's OPEN eye (his RIGHT = screen-left; world): fx's tiny glints sit at its outer corner, never on it */
export const openEyeAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [-EYE_X, EYE_Y])); };
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = stateAt(id, t); return unitW(BED_K, hpt(s, [0, 0.47 * B_A])); };
/** a hand (world, the palm centre). BEAN: R = his RIGHT (screen-left: the FOLLOW fist), L = his LEFT; the blobs via cast_ht_chars */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return htHandAt(id, t, who, side);
  if (!beanShot(id)) return BEAN_HEAD_BED;
  const s = stateAt(id, t);
  return unitW(BED_K, palmOfB(side === "R" ? s.armR : s.armL));
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 3 while held; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 3) return null;
  const s = stateAt(id, t);
  return s.sign ? unitW(BED_K, signC(s.sign)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world): THE POOF's centre */
export const signHomeAt = (id: number, t: number): V3 => { const s = stateAt(id, Math.min(t, 639 / FPS)); return unitW(BED_K, signCenter(s.sign ? s.sign.grip : palmOfB(s.armR), 1)); };
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
void UM;

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const s = beanBedState(id, t, projector(BED_K, C), lt);
    const key = fkey({ ...s, f: 0, armR: { ...s.armR, J: undefined }, armL: { ...s.armL, J: undefined } });
    windowed(out.places, B, `htBean|${id}|${key}`, BED_K, bbOf(bedPts(s), 0.06 * UM), (p) => drawBeanBed(p, s), { shadow: false, cap: 2048 });
  }
  htChars(out.places, B, id, t, C);
  return out;
};
