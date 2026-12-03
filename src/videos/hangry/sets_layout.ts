// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, TABLE_L, TABLE_R, BEARSPOT_L, DOOR_L, HQ_FRONT, HQ_HW, HQ_H, LAB_HW, LAB_H, LAB_BACK, LAMP_L } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE CAFÉ TERRACE (local to CAFE; shots 1, 5, 6, 9). Terrace paving y 0; BEAN's table at story TABLE_L (props owns the table
 *  top, cloth, meter, plate: sets keeps a clear 0.6 m round it), the café FRONT behind (door at story DOOR_L, z ~-3.5: a window
 *  with café-curtains, a striped awning, a chalkboard with a CUP + SANDWICH picture, no words), more bistro tables + chairs to
 *  the sides (EMPTY: no customers), planters, string lights under the awning (lit in "dusk"), a cobbled street + low facades
 *  beyond screen-left. The EMPTY BEAR SPOT (story BEARSPOT_L, shot 6): a clear 1.4 m circle of plain paving (nothing on it but
 *  the leaf's path) with a calm, readable backdrop. The sloth's path (story SLOTH_L0 -> the table, SLOTH_L1 -> the door) clear.
 *  CAMERA SPACE: |x - 0.3| < 1.6, z 0.9..4.0, y 0.7..2.0 EMPTY (no awning, lamp or plant hangs into it). */
export const CAFED = { table: TABLE_L, tableR: TABLE_R, bear: BEARSPOT_L, door: DOOR_L, camX0: -1.3, camX1: 1.9, camZ0: 0.9, camZ1: 4.0, camY0: 0.7, camY1: 2.0 };
/** BRAIN HQ (local to HQ; shots 2-4): a room x +-halfW, floor 0, ceiling h, the FRONT WALL at z front (it holds body's STRESS
 *  shelf + the pipes' run, props' "20 %" PIE sign + the alarm lamps: keep those CLEAR), side walls, a back wall at z backZ (behind
 *  every camera). The tank / brain / officer floor (z -2.9..-0.6) stays CLEAR of dressing (body + props + cast own it). CAMERA
 *  SPACE: z -0.4..+3.0, |x| < 2.8, y 1.0..3.4 EMPTY (the pull-back from the dial + the glides along the room run through it). */
export const HQD = { halfW: HQ_HW, h: HQ_H, front: HQ_FRONT, backZ: 4.5, camZ0: -0.4, camZ1: 3.0, camHW: 2.8 };
/** THE LAB (local to LAB; shots 7, 8): a room x +-halfW, ceiling h, the back wall at z back with a BIG WINDOW screen-left (x
 *  -3.1..-0.8, y 0.9..3.0: blue dusk sky, a far skyline + the first stars, behind the scientist); props' BOARD hangs on the solid
 *  wall behind the couple (story BOARD_L: keep its rectangle CLEAR); shelves of beakers +
 *  books + a skeleton-free, friendly lab (no creepy props), the ONE warm LAMP over the table (story LAMP_L: a green-glass
 *  banker's shade on a cord). CAMERA SPACE: |x| < 1.6, z 0.4..3.8, y 0.9..2.0 EMPTY. */
export const LABD = { halfW: LAB_HW, h: LAB_H, back: LAB_BACK, lamp: LAMP_L, camHW: 1.6, camZ0: 0.4, camZ1: 3.8 };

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
