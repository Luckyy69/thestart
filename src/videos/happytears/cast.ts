// OWNER: agent c (cast + fx). Every CHARACTER of "Happytears" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (KNEELING in the shelter yard: the beam through the tears, THE CATCH, the hold + pat, THE CHIN WOBBLE, THE HAPPY FLAIL, THE HAPPY SOB,
//   the sheepish ask) + PAL (STANDING, the keeper in his ROUND GREEN APRON: smile, THE CLAP-ON, deadpan, THE SLOW CLAP, amused): cast_hy_bean.ts:
//     each ONE character on three camera-exact layers of the same card (BODY: the top + head + face + THE TEARS; LAP: the short chunky legs
//     (BEAN kneeling) + round shoes; HANDS: the sleeves + round MITTENS).
//   THE PUPPY (cream, ONE brown ear patch, round tail puff, NO tongue / open mouth): cast_hy_pup.ts: one card at puppyAt(t).p (pulled nearer
//     the lens while held / on the shoulder).
//     RULES: hands at chest height and above (clamped), mittens only (open four-lobe palms / smooth fists), arms short + bent + sleeved, never
//     across a face, never at the belly, never a hand at the nose, the mouth or the eye; legs short + chunky, nothing between them.
// CONTRACTS (fx / lightfx / overlays read these): headAt, nosePt, mouthPt, handAt, shoeAt, headScr, beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { pupK, pupDz, pupState, pupPts, drawPup, pupHeadW } from "./cast_hy_pup";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, NOSE_HY, MOUTH_HY, Sitter, U, sqT,
} from "./cast_hy_bean";

export type { Who };
/** a character's card anchor (world) in shot id: story seatAt */
export const beanAt = (id: number, who: Sitter = "bean"): V3 => seatAt(who, id);

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => (who === "pup" ? pupHeadW(t) : unitW(seatK(who, id), stateAt(id, t, who).hc));
/** (fx) a character's NOSE tip (world, BODY card) */
export const nosePt = (id: number, t: number, who: Sitter): V3 => unitW(seatK(who, id), headPt(stateAt(id, t, who), [0, NOSE_HY + 9]));
/** (fx) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx: THE CATCH's grass puffs) BEAN's shoe sole centre (world, on the LAP layer): R = the RIGHT (screen-left) shoe, L = the LEFT */
export const shoeAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  const s = stateAt(id, t), K = nearer(seatK("bean", id), camOf(id, F(t)).C, lapDz("bean", id)), li = side === "R" ? s.lift : s.liftL;
  const lk = Math.min(1, Math.abs(li) / 0.21), sd = side === "R" ? -1 : 1;
  return unitW(K, sqT(s, U(s.hip[0] + sd * (0.117 + 0.025 * lk), s.floor + li)));
};
/** (fx / overlays: the face guards, THE THOUGHT BUBBLE's tail; "pup" = THE PUPPY's head) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px
 *  for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((who === "pup" ? 0.12 : 0.22) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => inShot(id).includes(w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id);
    const kB = fkey({ tr: s.tear, wl: s.well, dr: s.drops, pl: s.plip, ch: s.chin, tm: s.tremble, sq: s.sq, pf: s.puff, hc: s.hc, tilt: s.tilt, hs: s.hs, br: s.br, eyes: s.eyes, w: s.wide, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, sw: s.sweat, lt });
    const kL = fkey({ kn: s.kneel, sa: s.shoeA, ss: s.shoeSq, hip: s.hip, fl: s.floor, li: s.lift, lL: s.liftL, st: s.stride, br: s.br, sq: s.sq, phi: s.phi, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, sq: s.sq, lt });
    windowed(out.places, B, `hyBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `hyLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `hyHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  // THE PUPPY (every shot): its own card, pulled nearer the lens while held / on the shoulder
  if (inShot(id).includes("pup")) {
    const s = pupState(t, lt), K = nearer(pupK(t), C, pupDz(t));
    const kP = fkey({ c: s.c, hc: s.hc, fa: s.face, ru: s.run, ph: s.ph, le: s.leap, lu: s.lookUp, ea: s.ear, wa: s.wag, sq: s.sq, bl: s.blink, lt });
    windowed(out.places, B, `hyPup|${id}|${kP}`, K, bbOf(pupPts(s), 0.04 * UM), (p) => drawPup(p, s), { shadow: false, cap: 1600 });
  }
  return out;
};
