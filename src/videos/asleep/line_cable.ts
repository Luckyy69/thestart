// OWNER: interior agent. The NERVE CABLE's maths (shared by line.ts's drawing and cableAt, so the messengers ride exactly
// on what is drawn): a smooth centripetal Catmull-Rom centreline through CABLE_PTS (extended a little past both ends so
// the tube disappears into FOOT HQ's wall port and the FOOT lamp socket), resampled by arc length with parallel-
// transport frames; the deformations as pure functions of (id, t, arc metres):
//   squish  under the butt the tube FLATTENS to ~25 % height (and widens) over ~1.2 m and is pressed down to the ground,
//           with a rubbery BOING overshoot when it springs back (spring);
//   bulge   upstream of the pinch it swells like a kinked hose (grows with lineAt.jam);
//   writhe  the freak-out: travelling waves (a released garden hose), pinned at FOOT HQ and at the foot of the hill.
import * as THREE from "three";
import { LINE, V3, BRAIN_O, SQUEEZE_L, FOOT_LAMP_B, W, lineAt } from "./story";
import { sm, wig } from "./line_kit";

const Li = (x: number, y: number, z: number): V3 => [LINE[0] + x, LINE[1] + y, LINE[2] + z];
const Bq = (x: number, y: number, z: number): V3 => Li(BRAIN_O[0] + x, BRAIN_O[1] + y, BRAIN_O[2] + z);

export const CABLE_R = 0.13;
/** the centreline control points (world). [0] leaves FOOT HQ's wall port beside the door, [2] == LINE + SQUEEZE_L, then up
 *  the hill (clear of the ground), in at BRAIN HQ's open front-left, along the left wall, up the back corner, across
 *  under the chalkboard and up into the FOOT lamp socket (last point). */
export const CABLE_PTS: V3[] = [
  Li(-2.75, 0.32, -0.25), Li(-1.6, 0.32, 0.05), Li(...SQUEEZE_L), Li(1.5, 0.32, -0.2), Li(2.8, 0.5, -1.4), Li(3.8, 1.4, -3.4),
  Li(4.6, 2.85, -5.6), Bq(-1.62, 0.16, 1.0), Bq(-1.82, 0.16, -0.55), Bq(-1.78, 0.5, -1.33), Bq(-1.1, 0.62, -1.38), Bq(-0.52, 0.66, -1.39),
  Bq(FOOT_LAMP_B[0], 0.64, FOOT_LAMP_B[2] + 0.05),
];
// (qa1, lead request) the cable used to climb INTO the FOOT lamp centre (y 1.1): the 0.26 m tube covered the "L FOOT" lamp + its
// label (212, 420, 728-786). It now ends right UNDER the lamp board (bottom y 0.8; tube top ~0.78) beneath the L FOOT lamp and
// plugs into the wall there. Only the last point + EXT1 moved: arc metres up to the HQ door (messengers, trestles) are unchanged.
const EXT0: V3 = Li(-2.75, 0.32, -0.8);                                            // inside FOOT HQ (hidden)
const EXT1: V3 = Bq(FOOT_LAMP_B[0] + 0.06, 0.64, -1.8);                             // (qa1) into the back wall under the lamp (hidden)
const CURVE = new THREE.CatmullRomCurve3([EXT0, ...CABLE_PTS, EXT1].map((p) => new THREE.Vector3(...p)), false, "centripetal");
const NC = CABLE_PTS.length + 2;
// dense parameter sampling -> arc length table
const NS = 6000;
const SP: THREE.Vector3[] = [], SL: number[] = [0];
for (let i = 0; i <= NS; i++) SP.push(CURVE.getPoint(i / NS));
for (let i = 1; i <= NS; i++) SL.push(SL[i - 1] + SP[i].distanceTo(SP[i - 1]));
const arcOfCtrl = (k: number) => SL[Math.round(((k + 1) / (NC - 1)) * NS)];   // k = index into CABLE_PTS
const A0 = arcOfCtrl(0), A1 = arcOfCtrl(CABLE_PTS.length - 1);
/** total length (m) of the cable from FOOT HQ (s 0) to the FOOT lamp (s 1) */
export const CABLE_LEN = A1 - A0;
/** arc metres (from s 0) of the squeeze point */
export const D_SQ = arcOfCtrl(2) - A0;
export const SQUEEZE_S = D_SQ / CABLE_LEN;
/** arc param where the cable crosses BRAIN HQ's open front (B z +1.5) */
export const HQ_S = (() => {
  const zf = LINE[2] + BRAIN_O[2] + 1.5;
  for (let i = 0; i <= NS; i++) if (SL[i] > A0 && SP[i].z < zf) return (SL[i] - A0) / CABLE_LEN;
  return 0.8;
})();
/** arc metres where the cable starts climbing the hill (the writhe is pinned there) */
const D_HILL = arcOfCtrl(4) - A0;

// ---- uniform arc resampling (rings for the tube), extended past both ends ----
export const RING_DS = 0.035;
export type Ring = { d: number; p: THREE.Vector3; t: THREE.Vector3; u: THREE.Vector3; v: THREE.Vector3 };
const pointAtArc = (a: number, out: THREE.Vector3) => {
  const L = SL;
  if (a <= 0) return out.copy(SP[0]);
  if (a >= L[NS]) return out.copy(SP[NS]);
  let lo = 0, hi = NS;
  while (hi - lo > 1) { const m = (lo + hi) >> 1; if (L[m] < a) lo = m; else hi = m; }
  const k = (a - L[lo]) / Math.max(1e-9, L[hi] - L[lo]);
  return out.copy(SP[lo]).lerp(SP[hi], k);
};
export const RINGS: Ring[] = (() => {
  const out: Ring[] = [], n = Math.ceil(SL[NS] / RING_DS);
  for (let i = 0; i <= n; i++) { const a = (i / n) * SL[NS]; out.push({ d: a - A0, p: pointAtArc(a, new THREE.Vector3()), t: new THREE.Vector3(), u: new THREE.Vector3(), v: new THREE.Vector3() }); }
  for (let i = 0; i <= n; i++) { const a = out[Math.max(0, i - 1)].p, b = out[Math.min(n, i + 1)].p; out[i].t.copy(b).sub(a).normalize(); }
  // parallel transport from "up" at the start
  const up = new THREE.Vector3(0, 1, 0);
  out[0].u.copy(up).addScaledVector(out[0].t, -up.dot(out[0].t)).normalize();
  for (let i = 1; i <= n; i++) {
    const q = new THREE.Quaternion().setFromUnitVectors(out[i - 1].t, out[i].t);
    out[i].u.copy(out[i - 1].u).applyQuaternion(q);
    out[i].u.addScaledVector(out[i].t, -out[i].u.dot(out[i].t)).normalize();
  }
  for (const r of out) r.v.crossVectors(r.t, r.u).normalize();
  return out;
})();

// ---- the deformations ----
const T_SPRING = W.gone - 0.02;
/** signed flattening at (id,t): 1 = squashed flat, < 0 = puffed round (the BOING overshoot) */
export const flatK = (id: number, t: number) => {
  const L = lineAt(id, t);
  return L.squish - (id === 2 && t > T_SPRING ? 0.5 * wig(t - T_SPRING, 21, 0.3) : 0);
};
/** the deformation at arc metres d (from s 0): ry/rx = vertical/horizontal radius factors, drop = how far the centre is
 *  pressed down (m), bul = the kink bulge factor. */
export const deformAt = (d: number, fl: number, jam: number, t: number) => {
  const x = d - D_SQ;
  const gF = Math.exp(-((x / 0.62) ** 4)), gD = Math.exp(-((x / 0.95) ** 2));
  const bul = jam * 0.55 * Math.exp(-(((x + 0.95) / 0.38) ** 2)) * (1 + 0.06 * Math.sin(t * 9));
  return { ry: (1 - 0.75 * fl * gF) * (1 + bul), rx: (1 + 0.55 * fl * gF) * (1 + bul * 0.85), drop: 0.175 * fl * gD, bul };
};
/** the thrash offset (world) at arc metres d */
export const writheD = (id: number, t: number, d: number): V3 => {
  const L = lineAt(id, t), k = L.freak;
  if (k <= 0) return [0, 0, 0];
  const x = d - D_SQ;
  const env = k * Math.exp(-Math.abs(x) / 2.6) * sm(d / 0.9) * sm((D_HILL + 0.6 - d) / 1.6);
  const ph = t * 11 - d * 2.3;
  return [0.05 * env * Math.sin(ph * 0.7 + 2), env * (0.16 + 0.13 * Math.sin(ph * 1.31 + 1.0)), 0.36 * env * Math.sin(ph)];
};
const _p = new THREE.Vector3();
/** the deformed centreline point + the section (world), used by both cableAt and the drawing */
export const sectionAt = (d: number, id: number, t: number, fl: number, jam: number) => {
  pointAtArc(d + A0, _p);
  const w = writheD(id, t, d), f = deformAt(d, fl, jam, t);
  const a = CABLE_R * f.ry;
  // keep the bottom where it was (minus the press-down): centre lowered by (R - a) for a squash, raised for a bulge
  return { c: [_p.x + w[0], _p.y + w[1] - f.drop - (CABLE_R - a), _p.z + w[2]] as V3, a, b: CABLE_R * f.rx };
};
/** a point on TOP of the cable at arc param s (0..1) at (id,t) (messengers ride here) */
export const cableTop = (s: number, id: number, t: number): V3 => {
  const d = Math.max(0, Math.min(1, s)) * CABLE_LEN;
  const L = lineAt(id, t);
  const S = sectionAt(d, id, t, flatK(id, t), L.jam);
  return [S.c[0], S.c[1] + S.a, S.c[2]];
};
/** the rest centreline point at arc param s (no deformation) */
export const restAt = (s: number): V3 => { pointAtArc(Math.max(0, Math.min(1, s)) * CABLE_LEN + A0, _p); return [_p.x, _p.y, _p.z]; };
