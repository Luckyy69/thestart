// OWNER: cast + fx. Every CHARACTER of "Moon" (window cards, ink outlines), pure functions of (id, t): BEAN, PAL, ADA in layers (cast_mo_body.ts), THE FOX on one card (cast_mo_fox.ts), the fox ROLLED UP behind the
// dune (story laughAt), BEAN's falling hat (607 upside down). CONTRACTS (overlays read these): headAt, headR, headScr, castAt, castOn, Who.
import { Stage, CamInfo, prepStage } from "../bridge/cast";
import { V3, Who, Folk, SIZE, seatAt, inShot, FPS, laughAt, terrAt, rollAt, BEAT, ring } from "./story";
import { actAt } from "./cast_mo_act";
import { camB, camB0, unitW, ndc, nearer, Card, fromNdc, visH, ASPECT } from "./fx_cam";
import { UM, F, fkey, camOf, lightOf, windowed, bbOf } from "./cast_mo_kit";
import { seatK, sqT, lapDz, HAND_DZ, sitAt, drawSitBody, drawSitLap, drawSitHands, bodyPts, lapPts, handPts, rimAt } from "./cast_mo_body";
import { drawHat } from "./cast_mo_head";
import { HEAD_K } from "./cast_mo_kit";
import { foxState, foxPts, foxFace, drawFox, drawBall } from "./cast_mo_fox";
import { SU } from "../bridge/cast";
export type { Who };
const isFox = (w: Who): w is "fox" => w === "fox";
const foxK = (id: number, t: number): Card => { const o = actAt("fox", t), b = o.on ? o.p : seatAt("fox", id), C = camOf(id, F(t)).C; return { O: b, S: 1, yaw: Math.atan2(C[0] - b[0], C[2] - b[2]), roll: 0 }; };
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => { if (isFox(who)) return unitW(foxK(id, t), foxFace(foxState(actAt(who, t), t * FPS, 0))); const s = sitAt(who, id, t, camOf(id, F(t)).C); return unitW(seatK(who, id, t), sqT(s, s.hc)); };
export const headR = (who: Who) => (isFox(who) ? 0.16 : 0.22 * SIZE[who]);
export const castOn = (id: number, t: number, who: Who): boolean => inShot(id).includes(who) && actAt(who, t).on;
/** a head's centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number, who: Who = "bean"): [number, number, number] => {
  if (!castOn(id, t, who)) return [NaN, NaN, NaN];
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t, who), [x, y, d] = ndc(B, H), r = (headR(who) / visH(B, d)) * 2560;
  return d < 0.05 ? [NaN, NaN, NaN] : [(x + 1) * 720, (1 - y) * 1280, r];
};
/** the rolled-up fox behind the crest: screen place (reference camera 776) + radius (m) */
export const BALL = { x: 0.5, y: 0.352, d: 0.45, z: -2.9 };
export const ballAt = (f: number): { p: V3; r: number } | undefined => { const L = laughAt(f); if (!L.on) return undefined; const B = camB0(776), D = B.C[2] - BALL.z, y = BALL.y + 0.3 * (1 - L.up) + 0.012 * ring(f, 789, 1, 4, 0.7); return { p: fromNdc(B, BALL.x * 2 - 1, 1 - 2 * y, D), r: (BALL.d / 2) * visH(B, D) * ASPECT }; };
/** BEAN's hat falls "up" out of the picture once the world hangs (world up = screen down is false: it falls away from the ground) */
export const hatAt = (f: number): { y: number; x: number; r: number } | undefined => { const g = f - BEAT.hatOff; return g < 0 || g > 16 || f >= 636 ? undefined : { y: 0.012 * g * g + 0.05, x: -0.012 * g, r: 0.05 * g }; };
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C, rim = rimAt(id, f);
  const ba = ballAt(f); if (ba) { const L = laughAt(f), u = SU * 1, K: Card = { O: [ba.p[0], ba.p[1], ba.p[2]], S: ba.r / (100 * u), yaw: Math.atan2(C[0] - ba.p[0], C[2] - ba.p[2]), roll: 0 }, q = fkey({ e: L.ear, y: L.eye, b: Math.round(L.br * 12) / 12 }); windowed(out.places, B, `beanBall|${q}`, K, [150, 775, 450, 1090], (p) => { const g = p.g; g.save(); g.translate(300, 975); drawBall(p, L.ear, L.eye, L.br); g.restore(); }, { shadow: false, cap: 2048, ink: 1 }); }
  for (const who of inShot(id)) {
    if (!castOn(id, t, who)) continue; const [nx, , d] = ndc(B, headAt(id, t, who)); if (d < 0.45 || Math.abs(nx) > 2.2) continue;
    if (isFox(who)) { const s = foxState(actAt(who, t), f, lt); windowed(out.places, B, `beanFox|${id}|${rim[0]}|${fkey(s)}`, foxK(id, t), bbOf(foxPts(s), 0.04 * UM), (p) => drawFox(p, s, rim[0]), { shadow: false, cap: 2048 }); continue; }
    const w: Folk = who, s = sitAt(w, id, t, C, lt), K = seatK(w, id, t), key = fkey({ ...s, f: 0, id: 0, pz: 0 });
    windowed(out.places, B, `beanBody|${w}|${id}|${key}`, K, bbOf(bodyPts(s), 0.14 * UM), (p) => drawSitBody(p, s), { shadow: false, cap: 2048 });
    windowed(out.places, B, `beanLap|${w}|${id}|${key}`, nearer(K, C, lapDz(w, id)), bbOf(lapPts(s), 0.04 * UM), (p) => drawSitLap(p, s), { shadow: false, cap: 1600 });
    windowed(out.places, B, `beanHands|${w}|${id}|${key}`, nearer(K, C, HAND_DZ), bbOf(handPts(s), 0.04 * UM), (p) => drawSitHands(p, s), { shadow: false, cap: 2048 });
    const h = w === "bean" ? hatAt(f) : undefined; if (h) { const c = s.hc, X = c[0] + h.x * UM, Y = c[1] - h.y * UM; windowed(out.places, B, `beanHat|${h.y.toFixed(3)}`, nearer(K, C, 0.05), [X - 190, Y - 210, X + 190, Y + 80], (p) => { const g = p.g; g.save(); g.translate(X, Y); g.rotate(h.r); g.scale(HEAD_K, HEAD_K); drawHat(p, { yaw: 0, hat: 0.2, hatT: 0, hl: 0, lt, pitch: 0 }); g.restore(); }, { shadow: false, cap: 1024 }); }
  }
  void terrAt; void rollAt; return out;
};
