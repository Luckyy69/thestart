// OWNER: agent c (cast + fx). Every CHARACTER of "Brainwash" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
// The spec (lead):
//   BEAN (shots 1, 4, 5; ONE card in the bed (cast_bw_bean BED_K); generic cartoon bean in FULL long-sleeved star PYJAMAS, cute cartoon
//   eyes; the BED RULES: lying, the quilt to his CHEST; sitting up, the quilt at his WAIST; BOTH hands ALWAYS ON TOP of the quilt (chest
//   height, or by the pillow / face), NEVER under it; scratching only head / neck / shoulder):
//     - shot 1 ASLEEP (beanMoodAt.asleep): closed U-lids, a content smile, slow breathing; THE HEAD DOOR open in his crown (doorAt.open) with
//       BRAINY peeking out of it; a little snore on "Seriously." (no change of face: oblivious).
//     - shot 4 THE JOLT (awakeAt.sit spring 515-524): bolt upright, hair on end, eyes WIDE (awakeAt.wide), an "o"; hands ON TOP of the quilt
//       at his waist / raised at chest height; the door POPS open 538-542 (doorAt.open, a little "pop" lid flip).
//     - shot 5 THE MEME "THE FOGGY STARE" (fogAt): sitting up behind THE BED TABLE (props'), the MUG (cocoa, no steam) in BOTH hands at CHEST
//       height (followAt.mug), the FOG CLOUD round his head (fx: fog puffs, fogAt.fog / puff), eyes down at the mug -> the slow TURN to the
//       LENS 612-630 (fogAt.turn), the dead-still deadpan stare 626-690 (fogAt.stare), ONE slow blink 635-651 (fogAt.blink), refreshed after
//       the rinse (beanMoodAt.refreshed); the mug set down on the table 698-704 (MUG_REST); FOLLOW (followAt): the RIGHT fist rises at chest
//       height with the board + pole as ONE piece (board screen-LEFT of his head at FOLLOW_C), a proud grin + nod; the POOF; THE LOOP: lies
//       back down 768-790 (awakeAt.sit -> 0), eyes shut by 788 = frame 0.
//   BRAINY (every shot; cast_bw_brainy): the "Brainfuel" lilac-grey blob + THE SHOWER CAP + THE SPONGE / THE BUCKET / THE TRASH BAGS /
//     THE DUCK FLOAT (its header has the plan).
//   Hands: fists / open mittens only; never a lone digit, no thumbs-up; safeTurn for every turn (shortest path); arms short, bent, sleeved;
//   never across a face; nothing held below chest height; no arm shoulder drawn on a NEARER card.
// CONTRACTS (fx / lightfx / overlays read these): headAt, eyesAt, mouthAt, handAt, signAt, signHomeAt, headDoorAt, mugAt, headScr, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, FPS, BEAN_HEAD_BED, SHOTS, BEDROOM, MUG_REST, followAt } from "./story";
import { camB, unitW, ndc, visH, nearer, worldU, Card } from "./fx_cam";
import { P2 } from "./cast_kit";
import { B_A } from "./cast_bean";
import { EYE_Y } from "./cast_nb";
import { HEAD_K, rotP } from "./cast_rl_bean";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, projector, windowed, bbOf } from "./cast_tn_kit";
import { BED_K, beanBedState, drawBeanBed, bedPts, palmOfB, signCenter, signC, doorPtOf, BeanBed, drawMug, drawFists, mugHeldC, MUG_W, MUG_H } from "./cast_bw_bean";
import { sm } from "./cast_tn_kit";
import { brainyCards, brainyHead, brainyHand } from "./cast_bw_brainy";
export { safeTurn } from "./cast_dm_arm";

/** every character: BEAN (bedroom shots), BRAINY (every shot) */
export type Who = "bean" | "brainy";

const beanShot = (id: number) => SHOTS[id - 1].place === "bedroom";
/** BEAN's bed-card state at (id, t) for the shot camera */
export const beanStateAt = (id: number, t: number): BeanBed => beanBedState(id, t, projector(BED_K, camOf(id, F(t)).C), -2.3);
const hpt = (s: BeanBed, v: P2): P2 => rotP([s.hc[0] + v[0] * HEAD_K * s.hk, s.hc[1] + v[1] * HEAD_K * s.hk], s.hc, s.tilt);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return brainyHead(id, t);
  if (!beanShot(id)) return BEAN_HEAD_BED;
  return unitW(BED_K, beanStateAt(id, t).hc);
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = beanStateAt(id, t); return unitW(BED_K, hpt(s, [0, EYE_Y])); };
/** BEAN's MOUTH (world) */
export const mouthAt = (id: number, t: number): V3 => { if (!beanShot(id)) return BEAN_HEAD_BED; const s = beanStateAt(id, t); return unitW(BED_K, hpt(s, [0, 0.47 * B_A])); };
/** THE HEAD DOOR's centre (world, on his drawn crown) + the door normal's angle (rad, 0 = up, + = toward screen-right): Brainy stands in it,
 *  fx's bubbles rise out of it */
export const headDoorAt = (id: number, t: number): { p: V3; tilt: number } => {
  const d = doorPtOf(beanStateAt(id, t));
  return { p: unitW(BED_K, d.c), tilt: d.ang };
};
/** the mug card (a homothety of BEAN's card in the bed table's plane: it looks identical, it sits ON the table) + the fists card (nearer
 *  still: his fists wrap OVER the mug) */
const MUG_DZ = 0.2, FIST_DZ = 0.25;
const mugK = (C: V3): Card => nearer(BED_K, C, MUG_DZ);
/** the mug's centre on the mug card (card units) + its scale: held between his palms, set down on the table at MUG_REST 698-704 */
const mugPlace = (s: BeanBed, t: number, C: V3): { c: P2; k: number } | null => {
  if (s.mug <= 0.01) return null;
  const Fo = followAt(t), K = mugK(C), rb = worldU(K, [BEDROOM[0] + MUG_REST[0], BEDROOM[1] + MUG_REST[1], BEDROOM[2] + MUG_REST[2]], C);
  const rest: P2 = [rb[0], rb[1] - MUG_H / 2 - MUG_W * 0.12], held = mugHeldC(s), u = sm(1 - Fo.mug);
  const c: P2 = [held[0] + (rest[0] - held[0]) * u, held[1] + (rest[1] - held[1]) * u - MUG_H * 0.25 * Math.sin(Math.PI * u)];
  return { c, k: s.mug < 1 ? sm(s.mug) : 1 };
};
/** THE MUG's centre (world; shot 5 while it exists (held or on the table); null otherwise) */
export const mugAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const C = camOf(id, F(t)).C, s = beanStateAt(id, t), m = mugPlace(s, t, C);
  return m ? unitW(mugK(C), m.c) : null;
};
/** a hand (world, the palm centre). BEAN: R = his RIGHT (screen-left: the FOLLOW fist), L = his LEFT; Brainy via cast_bw_brainy */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Who = "bean"): V3 => {
  if (who !== "bean") return brainyHand(id, t, side);
  if (!beanShot(id)) return BEAN_HEAD_BED;
  const s = beanStateAt(id, t);
  return unitW(BED_K, palmOfB(side === "R" ? s.armR : s.armL));
};
/** (fx / lightfx) the FOLLOW board centre (world; shot 5 while held; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const s = beanStateAt(id, t);
  return s.sign ? unitW(BED_K, signC(s.sign)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world): THE POOF's centre */
export const signHomeAt = (id: number, t: number): V3 => { const s = beanStateAt(id, Math.min(t, 760 / FPS)); return unitW(BED_K, signCenter(s.sign ? s.sign.grip : palmOfB(s.armR), 1)); };
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((who === "bean" ? 0.22 : 0.17) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  let bean: BeanBed | null = null;
  if (beanShot(id)) {
    const s = beanBedState(id, t, projector(BED_K, C), lt);
    bean = s;
    const key = fkey({ ...s, f: 0, armR: { ...s.armR, J: undefined }, armL: { ...s.armL, J: undefined } });
    windowed(out.places, B, `bwBean|${id}|${key}`, BED_K, bbOf(bedPts(s), 0.06 * UM), (p) => drawBeanBed(p, s), { shadow: false, cap: 2048 });
    if (id === 5) {
      const m = mugPlace(s, t, C);
      if (m) windowed(out.places, B, `bwMug|${m.c[0].toFixed(1)},${m.c[1].toFixed(1)}|${m.k.toFixed(2)}|${key.length}`, mugK(C), [m.c[0] - MUG_W * 1.3, m.c[1] - MUG_H * 0.9, m.c[0] + MUG_W * 1.3, m.c[1] + MUG_H * 0.9], (p) => drawMug(p, m.c, m.k), { shadow: false, cap: 512 });
      const a = palmOfB(s.armR), b = palmOfB(s.armL), r = 0.14 * UM;
      windowed(out.places, B, `bwFists|${key}`, nearer(BED_K, C, FIST_DZ), [Math.min(a[0], b[0]) - r, Math.min(a[1], b[1]) - r, Math.max(a[0], b[0]) + r, Math.max(a[1], b[1]) + r], (p) => drawFists(p, s), { shadow: false, cap: 1024 });
    }
  }
  brainyCards(out.places, B, id, t, C, bean);
  return out;
};
