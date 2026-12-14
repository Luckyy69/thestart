// OWNER: agent c (cast). THE HANDSHAKE GEOMETRY shared by BEAN (cast.ts) + SAM (cast_nm_chars.ts): ONE clasp at story SHAKE_C (+ the pump),
// drawn ONCE on its own card (a homothety of BEAN's card moved just in front of the clasp point: same units on screen), the two forearms
// ending EXACTLY on the clasp drawing's wrists (BEAN's from the right, Sam's from the left). No local offsets: both cards read this.
import { V3, SHAKE_C, BEAN_L, shakeAt, beanSoles } from "./story";
import { Card, cardDist, nearer, worldU, unitW } from "./fx_cam";
import { P2 } from "./cast_kit";
import { V3u } from "./cast_rl_limb";
import { BEAN_SC } from "./cast_rl_limb";
import { camOf, projector, Proj, at } from "./cast_tn_kit";
import { CLASP_WS, CLASP_WB } from "./cast_nm_bean";

/** BEAN's card turned to face the camera's VIEW direction (parallel to the image plane: no squeeze off-axis) */
export const beanCard = (id: number, f: number): Card => { const Fw = camOf(id, f).F; return { O: beanSoles(id, f / 30), S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 }; };
/** THE CLASP point (world) = SHAKE_C + the pump (vertical +-0.03 m) */
export const claspW = (id: number, t: number): V3 => { const S = shakeAt(id, t); return at(beanSoles(id, t), SHAKE_C[0] - BEAN_L[0], SHAKE_C[1] + 0.03 * S.pump, SHAKE_C[2] - BEAN_L[2]); };
export type ClaspG = {
  /** clasp weight (shakeAt.clasp): > CLASP_ON the joined drawing shows; below it the two offered hands approach */
  c: number;
  /** BEAN's card + projector; the clasp card (same units on screen) */
  Kb: Card; Jb: Proj; Kc: Card;
  /** the clasp centre in BEAN units (screen), its perspective scale, its tilt (rad: the pump rocks it) */
  cU: P2; k: number; rot: number; z: number;
  /** BEAN's wrist target (BEAN 3D units), Sam's wrist (WORLD) */
  WB3: V3u; WSw: V3;
};
export const CLASP_ON = 0.82;
const rotq = (q: P2, a: number): P2 => [q[0] * Math.cos(a) - q[1] * Math.sin(a), q[0] * Math.sin(a) + q[1] * Math.cos(a)];
export const claspGeo = (id: number, t: number, C: V3): ClaspG => {
  const f = Math.round(t * 30), Kb = beanCard(id, f), Jb = projector(Kb, C), S = shakeAt(id, t);
  const X = claspW(id, t), x3 = Jb.w3(X), cU = Jb.pr(x3), k = Jb.k(x3[2]), rot = 0.07 * S.pump;
  const wb = rotq(CLASP_WB, rot), ws = rotq(CLASP_WS, rot);
  const WB3 = Jb.un([cU[0] + k * wb[0], cU[1] + k * wb[1]], x3[2]);
  const WSw = Jb.world(Jb.un([cU[0] + k * ws[0], cU[1] + k * ws[1]], x3[2]));
  // the clasp card: just in front of the clasp point (both sleeves + bodies behind it)
  const n: V3 = [Math.sin(Kb.yaw), 0, Math.cos(Kb.yaw)], dX = n[0] * (C[0] - X[0]) + n[2] * (C[2] - X[2]);
  const Kc = nearer(Kb, C, Math.max(0.01, cardDist(Kb, C) - dX + 0.05));
  return { c: S.clasp, Kb, Jb, Kc, cU, k, rot, z: x3[2], WB3, WSw };
};
/** a point on card Ks (its units) -> BEAN's card units (the same screen point) + the local scale ratio (Ks unit -> Kb unit on screen) */
export const toBeanU = (Ks: Card, Kb: Card, C: V3, P: P2): { U: P2; s: number } => {
  const A = worldU(Kb, unitW(Ks, P), C), B = worldU(Kb, unitW(Ks, [P[0] + 10, P[1]]), C);
  return { U: A, s: Math.hypot(B[0] - A[0], B[1] - A[1]) / 10 };
};
