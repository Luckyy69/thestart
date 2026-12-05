// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, STREET_HW, KERB_Z, BEAN_L, TREE_L, HQ_HW, HQ_H, HQ_FRONT, GATE_L, GATE_R, GATE_W,
  GATE_H, CLOCK_L, NEON_L, BED_C, BED_W, BED_D, BED_Y, PILLOW_L, WINDOW_L, TILT, TILT_ROLL, CATWALK_Y,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE STREET (local to STREET; shots 1, 2, 6, 11): x +-halfW; the camera stands on the PAVEMENT (y 0: NO raised slab under BEAN)
 *  looking -z at BEAN (BEAN_L); the KERB runs along x behind him at kerbZ, the cobbled road beyond it, the house fronts across the road
 *  (z ~ -6 .. -7) receding down the street both ways, the TREE at TREE_L. CAMERA SPACE: x -1.2 .. 1.2, z -0.6 .. 3.0, y 0.6 .. 2.0 EMPTY
 *  (+ 0.5 m round BEAN). */
export const STREETD = { halfW: STREET_HW, kerbZ: KERB_Z, bean: BEAN_L, tree: TREE_L, camX0: -1.2, camX1: 1.2, camZ0: -0.6, camZ1: 3.0 };
/** NOSE HQ (local to HQ; shots 3, 4, 5, 7, 8): x +-halfW, ceiling h, the FRONT wall at front with the two tunnel GATES (gateL / gateR:
 *  the arch's bottom centre, w wide, h tall; the tunnels run 4 m out to -z to the nostril openings), the CLOCK area between them (clock),
 *  the neon. CAMERA SPACE: x -1.8 .. 1.8, z -1.2 .. 4.0, y 0.9 .. 2.6 EMPTY (the cameras look -z at the front wall). */
export const HQD = { halfW: HQ_HW, h: HQ_H, front: HQ_FRONT, gateL: GATE_L, gateR: GATE_R, gateW: GATE_W, gateH: GATE_H, tunnelLen: 4.0, clock: CLOCK_L, neon: NEON_L, camX0: -1.8, camX1: 1.8, camZ0: -1.2, camZ1: 4.0 };
/** THE BEDROOM (local to BED; shot 9): the bed side-on (bed: the mattress centre on the floor, w x d, top y), the pillow, the window (the
 *  moon) in the back wall z backZ. CAMERA SPACE: x -1.2 .. 1.4, z -0.7 .. 2.6, y 0.5 .. 1.6 EMPTY. */
export const BEDD = { bed: BED_C, w: BED_W, d: BED_D, top: BED_Y, pillow: PILLOW_L, window: WINDOW_L, backZ: -2.35, camX0: -1.2, camX1: 1.4, camZ0: -0.7, camZ1: 2.6 };
/** THE TILTED NOSE HQ (local to TILT; shot 10): the HQ shell in a group at shellPos with rotation.z = roll (story tiltPt); the new floor at
 *  y 0; the catwalk deck at catwalkY. CAMERA SPACE: x -2.2 .. 1.0, z -1.5 .. 5.0, y 0.3 .. 6.8 EMPTY. */
export const TILTD = { shellPos: [TILT[0] + 1.1, TILT[1] + 4, TILT[2]] as V3, roll: TILT_ROLL, catwalkY: CATWALK_Y, camX0: -2.2, camX1: 1.0, camZ0: -1.5, camZ1: 5.0 };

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
