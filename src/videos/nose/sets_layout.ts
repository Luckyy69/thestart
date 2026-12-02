// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, PATH_HW, POV_Z0, POV_Z1, LAMP_L, LAMP_H, HQ_FRONT, HQ_HW, HQ_H, BATH_BACK, BATH_HW, MIRROR_Z, WARM_L } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PARK (local to PARK; shots 1, 2, 4, 8). The PATH runs along z (|x| < pathHW, from z +14 to -30, winding gently beyond
 *  z -8), the lawn y 0 around it; the DUCK POND left (pond centre + radius), the big shade TREE back-left, the ICE-CREAM CART
 *  back-right (props), flower beds, benches + the LAMPPOST (props: LAMP_L, LAMP_H) at the path's right edge. The POV camera
 *  walks up the path (z POV_Z0 -> POV_Z1, eye height 1.48) and glides its view from the pond (left) to the cart (right): the
 *  POV's first 12 m must be FULL of things to see (the gag: the nose is in everything). CAMERA SPACE: |x| < 1.2, z 0.6..6.4,
 *  y 0.9..2.2 EMPTY (no branch, sign or lamp arm hangs into it); nothing taller than 0.5 m within 0.8 m of BEAN_L except the
 *  lamppost. */
export const PARKD = { pathHW: PATH_HW, povZ0: POV_Z0, povZ1: POV_Z1, pond: { c: [-4.6, 0, -7.5] as V3, r: 3.0 }, tree: [-2.8, 0, -12] as V3, lamp: LAMP_L, lampH: LAMP_H, camHW: 1.2, camZ0: 0.6, camZ1: 6.4, camY0: 0.9, camY1: 2.2,
  /** (sets) a round paved PAD the props' ICE-CREAM CART stands on: [x, y, z, radius] (local; right of the path, on the cross path) */
  cartPad: [3.6, 0, -6.4, 1.5] as [number, number, number, number],
  /** (sets) clear lawn spots kept for the props' BENCHES: [x, y, z, yaw (the bench faces the path)] */
  benches: [[-1.85, 0, -9.6, Math.PI / 2], [1.85, 0, 4.4, -Math.PI / 2], [-1.85, 0, 6.6, Math.PI / 2]] as [number, number, number, number][],
  /** (sets) the two far park lamps (sets' dressing, lit at dusk: lightfx glows) [x, z] */
  farLamps: [[2.1, -12.5], [-1.5, -31.5]] as [number, number][] };
/** BRAIN HQ (local to HQ; shots 3, 5, 7): a room x +-halfW, floor 0, ceiling h, the FRONT WALL at z front (it holds
 *  interior's LEYE / REYE / OUT screens + bezels: those discs stay CLEAR), side walls, a back wall at z backZ (behind every
 *  camera). The editor's floor area z -2.2..-0.6 |x| < 1.4 stays CLEAR of dressing (props: DELETE, INBOX, SPLICER, COUNTER).
 *  CAMERA SPACE z -0.2..+3.6 |x| < 1.4 y 1.0..3.4 EMPTY (no pendant lamp or cable hangs into it). */
export const HQD = { halfW: HQ_HW, h: HQ_H, front: HQ_FRONT, backZ: 5.0, camZ0: -0.2, camZ1: 3.6, camHW: 1.4 };
/** THE BATHROOM (local to BATH; shot 6): back wall z back (tiles, the frosted WINDOW upper-left with blue dawn), side walls x
 *  +-halfW (the door right, the shower curtain left), ceiling h; the mirror wall at z mirrorZ is NOT built (the camera is the
 *  mirror: cameras sit at z 1.0..2.6 looking -z); the warm low lamp at WARM_L (a small shaded wall lamp: sets' rig makes its
 *  warm pool). CAMERA SPACE z 0.6..2.8 |x| < 0.9 y 0.9..1.8 EMPTY. */
export const BATHD = { back: BATH_BACK, halfW: BATH_HW, h: 2.6, mirrorZ: MIRROR_Z, warm: WARM_L, camZ0: 0.6, camZ1: 2.8 };

// ---------------- the rig sun = the world's frozen sun (same formula as world.shotSun, looks.ts sunAz / sunEl) ----------------
const meanView = (id: number) => {
  const s = SHOTS[id - 1];
  let fx = 0, fz = 0;
  for (let f = s.a; f < s.b; f += 3) { const c = camAt(id, f), x = c.look[0] - c.pos[0], z = c.look[2] - c.pos[2], n = Math.hypot(x, z) || 1; fx += x / n; fz += z / n; }
  const n = Math.hypot(fx, fz) || 1;
  return [fx / n, fz / n];
};
const wsCache = new Map<string, THREE.Vector3>();
/** the world's sun of a shot (unit, toward the sun) */
export const worldSun = (id: number) => {
  const look: Look = SHOTS[id - 1].look, key = id + look;
  let v = wsCache.get(key);
  if (v) return v;
  const L = LOOKS[look], [fx, fz] = meanView(SUN_FROM[id] ?? id);
  const az = THREE.MathUtils.degToRad(L.sunAz), el = THREE.MathUtils.degToRad(L.sunEl);
  const hx = fx * Math.cos(az) - fz * Math.sin(az), hz = fz * Math.cos(az) + fx * Math.sin(az);
  v = new THREE.Vector3(hx * Math.cos(el), Math.sin(el), hz * Math.cos(el)).normalize();
  wsCache.set(key, v);
  return v;
};
/** a rig per look, blended through LOOK_RAMPS exactly like world.lookAt */
export const rigAt = <R extends Record<string, unknown>>(RIGS: Partial<Record<Look, R>>, id: number, f: number): R => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let R = RIGS[s.look] as R;
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2] || !RIGS[r[0]] || !RIGS[r[1]]) continue;
    const g = smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
    if (r[2] >= s.a && r[2] < s.b + x / 2) R = mixRec(R, RIGS[r[1]] as R, g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) R = mixRec(RIGS[r[0]] as R, R, g);
  }
  return R;
};
export type { V3 };
