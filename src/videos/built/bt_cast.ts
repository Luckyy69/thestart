// OWNER: cast. Every ACTOR of "Built" as window cards (ink outlines), pure functions of (shot id, t): the people in layers (bt_body.ts), the koala and the paper animals (bt_animals.ts).
// CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who, mouthW.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, ALL, inShot, growOf, beastsAt, koalaAt, inBox, JUDGE, BOXW, isSol, SHOTS } from "./story";
import { actAt } from "./bt_act";
import { camB, unitW, ndc, nearer, Card, visH } from "./bt_cam";
import { UM, F, fkey, camOf, lightOf, windowed, local, BB, bbOf } from "./bt_kit";
import { seatK, sqT, HAND_DZ, sitAt, drawSitBody, drawSitHands, bodyPts, handPts, headPt } from "./bt_body";
import { drawBeast, drawKoala } from "./bt_animals";
import { Pen } from "../bridge/toon";
export type { Who };
/** a card at p turned to the shot camera */
const faceK = (p: V3, C: V3, S = 1): Card => ({ O: p, S, yaw: Math.atan2(C[0] - p[0], C[2] - p[2]), roll: 0 });
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { const C = camOf(id, F(t)).C, s = sitAt(who as Folk, id, t, C); return unitW(seatK(who as Folk, id, t), sqT(s, s.hc)); };
/** a point of the head (head radii) in the world */
export const headW = (id: number, t: number, who: Folk, x: number, y: number): V3 => { const C = camOf(id, F(t)).C, s = sitAt(who, id, t, C); return unitW(seatK(who, id, t), headPt(s, [x * 114, y * 114])); };
export const headR = (who: Who, f = 0) => 0.22 * SIZE[who] * growOf(who, f);
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, id === 1 ? F(t) : Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who, F(t)) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
const CUT = new Map<string, boolean>();
/** would this soldier's head touch the frame edge anywhere in the shot? (then he is not in the picture at all: the same men from its first to its last frame) */
const cutOff = (id: number, w: Who): boolean => { const k = id + w, h = CUT.get(k); if (h !== undefined) return h; const S = SHOTS[id - 1]; let c = false; for (let f = S.a; f < S.b && !c; f += 3) { const B = camB(id, f), [nx, , d] = ndc(B, headAt(id, f / 30, w)); c = Math.abs(nx) + (1.12 * headR(w, f)) / (visH(B, d) * 0.5 * 0.5625) > 1; } CUT.set(k, c); return c; };
const U = (x: number, y: number): [number, number] => [300 + x * UM, 975 - y * UM];
/** the shots that look at the judge's box */
export const KOALA = [6, 20, 23];
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  /** a small actor of height s (m), its foot centre at p: rot about its foot, squash about the foot; ex = the half width / the top / the bottom of its box in heights */
  const thing = (key: string, K: Card, s: number, rot: number, sq: number, draw: (p: Pen) => void, ex: [number, number, number], cap = 1280, ink?: number) => {
    const bb: BB = bbOf([U(-ex[0] * s, -ex[2] * s), U(ex[0] * s, ex[1] * s)], 0), m = s / 100;
    windowed(out.places, B, `bean${key}|${fkey([s, rot, sq])}`, K, bb, (q) => { const o = U(0, 0); q.g.save(); q.g.translate(o[0], o[1]); q.g.scale(m * UM * (1 - 0.75 * sq), m * UM * (1 + sq)); local(q, 0, 0, rot, () => draw(q)); q.g.restore(); }, { shadow: false, cap, ink: ink ?? 1 });
  };
  for (const b of beastsAt(id, f)) {
    const p: V3 = [b.p[0] + 0.16 * b.sway, b.p[1] + b.hop + b.fall, b.p[2]];
    thing(`Beast|${b.w}|${fkey({ ...b, p: 0, s: 0, hop: 0, fall: 0, sway: 0 })}`, faceK(p, C), b.s, b.tilt + 0.42 * b.sway, b.sq, (q) => drawBeast(q, b), [1.3, 1.5, 0.12], id === 10 ? 2048 : 1280, 0.62);
  }
  if (KOALA.includes(id)) { const k = koalaAt(f), P0 = inBox(JUDGE, 0, BOXW.top - 0.12, -0.02); thing(`Koala|${fkey({ ...k, sq: 0 })}`, faceK(P0, C), 1.1, 0, k.sq, (q) => drawKoala(q, k), [0.78, 1.08, 0.08], 2048, 0.75); }
  for (const w of ALL) {
    if (!castOn(id, t, w)) continue; const [nx, , d] = ndc(B, headAt(id, t, w));  if (d < 0.05 || Math.abs(nx) > 3) continue;
    if (isSol(w) && cutOff(id, w)) continue;   // (never a face cut by the frame edge)
    const q = w as Folk, s = sitAt(q, id, t, C, lt), K = seatK(q, id, t), key = fkey({ ...s, id: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.05 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    if (isSol(w)) continue;
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.05 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
  }
  return out;
};
