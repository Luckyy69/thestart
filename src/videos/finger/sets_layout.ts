// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, DK_HW, DK_H, DK_BACK, WINDOW_L, WINDOW_W, WINDOW_H, TABLE_L, TABLE_W,
  TABLE_D, TABLE_Y, CHAIR_L, TH_HW, TH_H, TH_BACK, STAGE_C, STAGE_W, STAGE_D, STAGE_Y, BRIDGE_Y, BRIDGE_Z, BRIDGE_HW, PALM_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** BEAN's KITCHEN (local to DESK; shots 1-2, 6, 7, 10): x +-halfW, ceiling h, the back wall at backZ with THE WINDOW behind-left
 *  (window centre, winW x winH: the low sun comes through it), the table (floor centre, w x d, top y) + the chair behind it. The cameras
 *  look -z from z ~-0.8 .. 1.4 (close-ups come within 0.4 m of the hand). CAMERA SPACE: x -0.8 .. 1.4, z -0.8 .. 1.6, y 0.7 .. 1.7 EMPTY
 *  except the table + its lamp (props) and BEAN. */
export const DESKD = { halfW: DK_HW, h: DK_H, backZ: DK_BACK, window: WINDOW_L, winW: WINDOW_W, winH: WINDOW_H, table: TABLE_L, tw: TABLE_W, td: TABLE_D, ty: TABLE_Y, chair: CHAIR_L, camX0: -0.8, camX1: 1.4, camZ0: -0.8, camZ1: 1.6 };
/** THE PUPPET THEATRE (local to THEATRE; shots 3-5, 8-9): x +-halfW, ceiling h, the back wall at backZ; the stage (floor centre, w x d,
 *  deck top y), the BRIDGE (deck y, z, half-width), the PALM balcony (floor centre). The house (the audience side, z > STAGE_FRONT) is the
 *  CAMERA SPACE: x -1.6 .. 1.6, z -0.3 .. 4.6, y 0.9 .. 3.6 EMPTY (the lever + the stagehand stand at x < -1.9). */
export const THD = { halfW: TH_HW, h: TH_H, backZ: TH_BACK, stage: STAGE_C, sw: STAGE_W, sd: STAGE_D, sy: STAGE_Y, bridgeY: BRIDGE_Y, bridgeZ: BRIDGE_Z, bridgeHW: BRIDGE_HW, palm: PALM_L, camX0: -1.6, camX1: 1.6, camZ0: -0.3, camZ1: 4.6 };
export type { V3 };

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
