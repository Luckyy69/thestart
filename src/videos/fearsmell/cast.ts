// OWNER: agent c (cast + fx). Every CHARACTER of "Fearsmell" (window cards, ink outlines), pure functions of (id, t) keyed off story state.
//   BEAN + PAL + PIP (every shot): cast_fs_bean.ts: each ONE seated character on three camera-exact layers of the same card (BODY: the top +
//     head + face + sweat + PAL's / PIP's worn cotton pads + BEAN's collar; LAP: the shorts on the drum stool; HANDS: the sleeves + round
//     MITTENS + the POPCORN BOWLS; SIGN: the FOLLOW sign behind his body plane, shot 5). BEAN always at THE SNIFF STATION; PAL + PIP in THE
//     MINI CINEMA (shots 1, 2, 3, 5) or on THE DOMINO ROW (shot 4).
//     SEAT RULES: upright, hands at chest height and above (clamped), mittens only (no fingers, no thumb), arms short + bent + sleeved, never
//     across a face, never at the belly, never a hand at the nose.
//   THE SCIENTISTS (SCI A at the sniff station / THE BUTTON; SCI B with THE TRAY in the cinema / first on THE DOMINO ROW): cast_fs_sci.ts.
// CONTRACTS (fx / lightfx / overlays read these): headAt, nosePt, handAt, padAt, trayAt3, signAt, signHomeAt, signPoofAt, headScr, castAt, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, headRestPt, seatAt, sciHeadRest, SCI_SC } from "./story";
import { camB, unitW, ndc, visH, nearer } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_tn_kit";
import {
  seatK, SITTERS, lapDz, handDz, SIGN_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, drawSitSign, bodyPts, lapPts, handPts, signPts, palmOf,
  signC, signCenter, headPt, padPt, padHandU, NOSE_HY, Sitter,
} from "./cast_fs_bean";
import { sciCards, sciHeadAt, trayPt } from "./cast_fs_sci";

export type { Who };
export { padHopU } from "./cast_fs_bean";
/** a sitter's seat (world) in shot id: story seatAt */
export const beanAt = (id: number, who: Sitter = "bean"): V3 => seatAt(who, id);

const stateAt = (id: number, t: number, who: Sitter = "bean") => sitAt(who, id, t, camOf(id, F(t)).C);
const handsK = (id: number, t: number, who: Sitter = "bean") => nearer(seatK(who, id), camOf(id, F(t)).C, handDz(who));
const isSci = (who: Who): who is "sciA" | "sciB" => who === "sciA" || who === "sciB";
/** the head centre of a character (world, on the card that is drawn); a scientist not in the shot -> its rest point (or BEAN's) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (isSci(who)) return sciHeadAt(id, t, who, camOf(id, F(t)).C) ?? sciHeadRest(who, id, t) ?? headRestPt("bean", id);
  return unitW(seatK(who, id), stateAt(id, t, who).hc);
};
/** (fx) a character's NOSE tip (world): where a puff ends; sitters on their BODY card, scientists a little under their eye line */
export const nosePt = (id: number, t: number, who: Who): V3 => {
  if (isSci(who)) { const h = headAt(id, t, who); return [h[0], h[1] - 0.085 * SCI_SC, h[2] + 0.05]; }
  const s = stateAt(id, t, who);
  return unitW(seatK(who, id), headPt(s, [0, NOSE_HY + 9]));
};
/** a hand (world, the palm centre, on the HANDS layer): R = the RIGHT (screen-left), L = the LEFT */
export const handAt = (id: number, t: number, side: "R" | "L" = "R", who: Sitter = "bean"): V3 => {
  const s = stateAt(id, t, who);
  return unitW(handsK(id, t, who), palmOf(side === "R" ? s.armR : s.armL));
};
/** (fx) a worn cotton pad's world point: i 0 PAL's right, 1 PAL's left, 2 PIP's right, 3 PIP's left */
export const padAt = (id: number, i: number, t?: number): V3 => {
  const who: Sitter = i < 2 ? "pal" : "pip", sd = i % 2 === 0 ? -1 : 1;
  if (t === undefined) return padPt(who, id, sd);
  return unitW(handsK(id, t, who), padHandU(stateAt(id, t, who), sd));
};
/** (fx) THE TRAY's top centre (world) or null */
export const trayAt3 = (id: number, t: number): V3 | null => trayPt(id, t, camOf(id, F(t)).C);
const signK = (id: number) => (C: V3) => nearer(seatK("bean", id), C, -SIGN_DZ);
/** (fx / lightfx) the FOLLOW board centre (world, on the SIGN layer behind BEAN's body plane; shot 5 while held; null otherwise) */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const s = stateAt(id, t);
  return s.sign ? unitW(signK(id)(camOf(id, F(t)).C), signC(s.sign)) : null;
};
/** (fx) the FOLLOW board's full-size centre (world, SIGN layer) */
export const signHomeAt = (id: number, t: number): V3 => {
  const s = stateAt(id, t);
  return unitW(signK(id)(camOf(id, F(t)).C), signCenter(s.sign ? s.sign.grip : palmOf(s.armR), 1));
};
/** (fx) THE POOF's centre (world, SIGN layer): most of the way from his fist to the board's centre, so ONE round cloud swallows board + pole */
export const signPoofAt = (id: number, t: number): V3 => {
  const s = stateAt(id, t), g = s.sign ? s.sign.grip : palmOf(s.armR), c = signCenter(g, 1);
  return unitW(signK(id)(camOf(id, F(t)).C), [g[0] + (c[0] - g[0]) * 0.6, g[1] + (c[1] - g[1]) * 0.6]);
};
/** (fx / overlays) a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = ((isSci(who) ? 0.45 : 0.22) / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  for (const who of SITTERS) {
    const s = sitAt(who, id, t, C, lt), K = seatK(who, id);
    const kB = fkey({ hc: s.hc, tilt: s.tilt, br: s.br, eyes: s.eyes, sc: s.scare, pop: s.pop, brows: s.brows, bu: s.browUp, phi: s.phi, mouth: s.mouth, blush: s.blush, sw: s.sweat, pads: s.pads, col: s.collar, br2: s.breath, lt });
    const kH = fkey({ armR: s.armR, armL: s.armL, bowl: s.bowl, pads: s.pads, lt });
    windowed(out.places, B, `fsBody|${who}|${id}|${kB}`, K, bbOf(bodyPts(s), 0.06 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `fsLap|${who}|${id}|${fkey({ lt })}`, nearer(K, C, lapDz(who, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `fsHands|${who}|${id}|${kH}`, nearer(K, C, handDz(who)), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
    if (s.sign) windowed(out.places, B, `fsSign|${fkey(s.sign)}`, nearer(K, C, -SIGN_DZ), bbOf(signPts(s), 0.02 * UM), (p) => drawSitSign(p, s), { shadow: false, cap: 2048 });
  }
  sciCards(out.places, B, id, t, C);
  return out;
};
