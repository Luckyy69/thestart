// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, ROOM_HW, ROOM_H, ROOM_BACK, BED_C, BED_W, BED_D, BED_Y, PILLOW_L, WINDOW_L,
  WINDOW_W, WINDOW_H, SCALE_L, JAR_L, LAB_HW, LAB_H, LAB_BACK, TABLE_L, PIPE_L, PIPE_R, GYM_HW, GYM_H, GYM_BACK, GYMSIGN_L, TREAD_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BEDROOM (local to BED; shots 1-7, 10): x +-halfW, ceiling h, the back wall at backZ with THE WINDOW (window centre, winW x winH)
 *  over the bed (bed: the mattress centre on the floor, w x d, top y; pillow screen-right), the scale + the jar on the rug. The cameras
 *  look -z from z ~0.6 .. 2.0. CAMERA SPACE: x -1.8 .. 1.2, z -0.4 .. 2.4, y 0.6 .. 1.8 EMPTY (+ the sleeping close-up C4mouth: the
 *  0.95 m in front of his face). */
export const BEDD = { halfW: ROOM_HW, h: ROOM_H, backZ: ROOM_BACK, bed: BED_C, w: BED_W, d: BED_D, top: BED_Y, pillow: PILLOW_L, window: WINDOW_L, winW: WINDOW_W, winH: WINDOW_H, scale: SCALE_L, jar: JAR_L, camX0: -1.8, camX1: 1.2, camZ0: -0.4, camZ1: 2.4 };
/** THE FAT LAB (local to LAB; shots 8, 9): x +-halfW, ceiling h, the back wall at backZ; the lab table, THE WINDPIPE (pipe: base centre,
 *  radius pipeR) rising through the ceiling at the back right. CAMERA SPACE: x -1.2 .. 1.4, z -0.6 .. 2.2, y 0.8 .. 2.2 EMPTY. */
export const LABD = { halfW: LAB_HW, h: LAB_H, backZ: LAB_BACK, table: TABLE_L, pipe: PIPE_L, pipeR: PIPE_R, camX0: -1.2, camX1: 1.4, camZ0: -0.6, camZ1: 2.2 };
/** THE GYM (local to GYM; shot 11): x +-halfW, ceiling h, the back wall at backZ with the big SIGN (sign centre); the treadmill; tall
 *  windows in the LEFT wall (x -halfW). CAMERA SPACE: x -1.0 .. 1.0, z -0.6 .. 2.4, y 0.8 .. 2.2 EMPTY. */
export const GYMD = { halfW: GYM_HW, h: GYM_H, backZ: GYM_BACK, sign: GYMSIGN_L, tread: TREAD_L, camX0: -1.0, camX1: 1.0, camZ0: -0.6, camZ1: 2.4 };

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
