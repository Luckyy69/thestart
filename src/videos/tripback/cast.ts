// OWNER: agent c (cast + fx). Every CHARACTER of "Tripback" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN (driving: ONE fist on top of the steering wheel, the other arm along his door) + PAL (the passenger: his round snack in ONE fist at
//   his shoulder side in the meme, the other arm along his door): cast_tb_bean.ts: each ONE character on two camera-exact layers of the same
//   card riding in the car (BODY: the top + head + face + sweat; HANDS: the sleeves + round MITTENS + PAL's ROUND SNACK). The car (car.ts, 3D)
//   hides everything under the door line.
//   RULES: mittens only (open four-lobe palms / smooth fists), arms short + bent + sleeved, never across a face, never at the belly / hips,
//   never two fists side by side at the chest, never a hand at the nose, the mouth or the eye; no tongue, no open mouth.
// CONTRACTS (fx / lightfx / overlays read these): headAt, nosePt, mouthPt, handAt, headScr, beanAt, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, seatAt, inShot } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import { seatK, handDz, doorDz, drawSitDoor, doorPts, sitAt, drawSitBody, drawSitHands, bodyPts, handPts, palmOf, headPt, NOSE_HY, MOUTH_HY, Sitter } from "./cast_tb_bean";

export type { Who };
/** a character's seat (world, riding with the car) at t: story seatAt */
export const beanAt = (t: number, who: Sitter = "bean"): V3 => seatAt(who, t);

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => { const K = seatK(who, id, t), C = camOf(id, F(t)).C; return nearer(K, C, handDz(who, t, C, K)); };
/** the head centre of a character (world, on the card that is drawn) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => unitW(seatK(who, id, t), stateAt(id, t, who).hc);
/** (fx) a character's NOSE tip (world, BODY card) */
export const nosePt = (id: number, t: number, who: Sitter): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, NOSE_HY + 9]));
/** (fx: PAL's snack crumbs) a character's MOUTH centre (world, BODY card) */
export const mouthPt = (id: number, t: number, who: Sitter = "bean"): V3 => unitW(seatK(who, id, t), headPt(stateAt(id, t, who), [0, MOUTH_HY + 8]));
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT, L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  if (side === s.door) { const K = seatK(who, id, t), C = camOf(id, F(t)).C; return unitW(nearer(K, C, doorDz(who, t, C, K)), palmOf(side === "R" ? s.armR : s.armL)); }
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (overlays: THE THOUGHT BUBBLE's tail) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (0.22 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

/** (overlays: THE THOUGHT BUBBLE's tail keeps off THE MAILBOX) a world point + radius (m) on screen: [x, y, r] in 1440 x 2560 px for the
 *  shot camera (r <= 0 when the point is at / behind the lens) */
export const worldScr = (id: number, t: number, P: V3, rad: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), [x, y, d] = ndc(B, P);
  return d > 0.3 ? [(x + 1) * 720, (1 - y) * 1280, (rad / visH(B, d)) * 2560] : [0, 0, 0];
};
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of (["pal", "bean"] as Sitter[]).filter((w) => inShot(id).includes(w))) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id, t);
    const kB = fkey({ sq: s.sq, pf: s.puff, hc: s.hc, tilt: s.tilt, hs: s.hs, br: s.br, eyes: s.eyes, w: s.wide, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, sw: s.sweat, wd: s.wind, wdir: s.wdir, joy: s.joy, fl: s.wind > 0.05 ? s.f : 0, bR: s.behindR ? s.armR : 0, bL: s.behindL ? s.armL : 0, lt });
    const kH = fkey({ armR: s.behindR || s.door === "R" ? 0 : s.armR, armL: s.behindL || s.door === "L" ? 0 : s.armL, sn: s.snack, sq: s.sq, lt });
    windowed(out.places, B, `tbBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    const dA = s.door === "L" ? s.armL : s.armR, kD = fkey({ a: dA, sq: s.sq, lt });
    windowed(out.places, B, `tbDoor|${who}|${id}|${kD}`, nearer(K, C, doorDz(who, t, C, K)), bbOf(doorPts(s), 0.04 * UM), (p) => drawSitDoor(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `tbHands|${who}|${id}|${kH}`, nearer(K, C, handDz(who, t, C, K)), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
