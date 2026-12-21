// OWNER: agent c (cast + fx). Every CHARACTER of "Rainsmell" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (STANDING in the garden: THE SNIFF (eyes closed blissfully, the nose wiggling, nostrils flared as two small round dots, the head
//   lifting with the inhale; NO hand near the face), the dreamy "ahh", delighted at the storm, THE BIG SNIFF, SMUG "I KNOW", the "huh?" o,
//   curious at the zoom bubble, THE PROUD SNIFF (nose up), the beam, the big blissful grin in the rain) + PAL THE GARDENER (STANDING: a round
//   straw sun hat, green overalls (one flat trouser block + a round bib), a cream long-sleeved shirt: deadpan, looks up at the sky, SNIFFS TOO,
//   impressed, amused): cast_rn_bean.ts: each ONE character on three camera-exact layers of the same card (BODY: the top + head + face (+
//   PAL's hat); LAP: the short chunky legs + round shoes / boots; HANDS: the sleeves + round MITTENS), on his plane (seatK(who, id, t)).
//   The scent swirls, the "I know" sparkle + the drops bouncing off the heads are fx's (fx.ts).
//     RULES: rest = arms relaxed at the sides; NOBODY holds anything; hands never at the face / nose / belly; arms short + bent + sleeved;
//     legs short + chunky, nothing between them; NO open mouth interior.
// CONTRACTS (fx / lightfx / overlays read these): headAt, mouthPt, nosePt, handAt, headScr, beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, baseAt, palOn, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, palmOf, headPt, MOUTH_HY, NOSE_HY, Sitter,
} from "./cast_rn_bean";

export type { Who };
/** a character's card anchor (world) in shot id: story seatAt (t given: the LIVE base, story beanBaseAt / palAt) */
export const beanAt = (id: number, who: Sitter = "bean", t = -1): V3 => (t < 0 ? seatAt(who, id) : baseAt(who, id, t));

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id, t), camOf(id, F(t)).C, HAND_DZ);
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => unitW(seatK(who, id, t), stateAt(id, t, who).hc);
/** (fx) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** (fx: the scent swirls flow INTO it) a character's NOSE tip (world, BODY card, live: follows the sniff's head lift + wiggle) */
export const nosePt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, NOSE_HY]));
/** (fx) a HEAD-LOCAL point (head units: B_A = the head radius, y down) of a character -> world (BODY card, live: tilt + lift) */
export const headLocalW = (id: number, t: number, who: Sitter, v: [number, number]): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), v));
/** (fx / overlays) is this character drawn in shot id at t (PAL zips in on 62 in shot 1 + zips off on 764 in the loop) */
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && (who !== "pal" || palOn(t));
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx / overlays: the face guards, THE THOUGHT BUBBLE's tail) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px
 *  for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => inShot(id).includes(w) && (w !== "pal" || palOn(t)))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t);
    const kB = fkey({ pz: s.pz, hc: s.hc, tilt: s.tilt, yaw: s.yaw, hs: s.hs, br: s.br, eyes: s.eyes, w: s.wide, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, gl: s.gloss, sq: s.sq, hip: s.hip, lt });
    const kL = fkey({ pz: s.pz, hip: s.hip, fl: s.floor, li: s.lift, lL: s.liftL, ss: s.shoeSq, br: s.br, sq: s.sq, phi: s.phi, lt });
    const kH = fkey({ pz: s.pz, armR: s.armR, armL: s.armL, sq: s.sq, lt });
    windowed(out.places, B, `rnBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `rnLap|${who}|${id}|${kL}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `rnHands|${who}|${id}|${kH}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
