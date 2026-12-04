// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, BACK_HW, BACK_H, CURT_Z, GAP_L, GAP_W, SPOT_L, SPOT_R, DOCK_L, DOCK_W, DOCK_H,
  HQ_HW, HQ_H, HQ_FRONT, CONSOLE_L, CONSOLE_W, CONSOLE_D, MONITOR_L, MONITOR_W, MONITOR_H, SQUARE_L, SQUARE_R, BELLTOWER_L, BELLTOWER_W,
  BELLTOWER_H, SUNLAMP_L, GATE_L, FORK_L, ROAD_MAIN, ROAD_ARMS, ROAD_LEGS, NERVE_HW, HUB_L, VAGUS_BASE, VAGUS_TOP, BRAIN_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** BACKSTAGE (local to BACK; shots 1, 4, 7, 11): the wings, x +-halfW, fly-loft ceiling h; the floor = boards at y 0 (NO raised slab in the
 *  BEAN area); the MAIN CURTAIN across at z curtZ with its GAP (gap: centre, w: the parted width; sets own the curtain + its parting on
 *  story backAt.part); the STAGE beyond the curtain (z < curtZ: the boards, the SPOTLIGHT pool spot (r spotR), the audience far beyond);
 *  the DOCK DOOR opening in the screen-left wall (dock: centre, w along z, h). CAMERA SPACE: x -1.6 .. 1.6, z -1.0 .. 5.0, y 0.4 .. 2.2
 *  EMPTY, + BEAN's lane BEAN_OUT (0.4 m either side) + the gap's opening (nothing may block the camera's view of the spotlight from
 *  C11spot). */
export const BACKD = { halfW: BACK_HW, h: BACK_H, curtZ: CURT_Z, gap: GAP_L, gapW: GAP_W, spot: SPOT_L, spotR: SPOT_R, dock: { c: DOCK_L, w: DOCK_W, h: DOCK_H }, camX0: -1.6, camX1: 1.6, camZ0: -1.0, camZ1: 5.0 };
/** BRAIN HQ (local to HQ; shot 3): deja's HQ room; filmed: the console corner (console, monitor), the RUN! lever (body). CAMERA SPACE: x
 *  -2.2 .. 0.4, z -1.2 .. 2.5, y 0.9 .. 2.4 EMPTY. */
export const HQD = { halfW: HQ_HW, h: HQ_H, front: HQ_FRONT, console: { c: CONSOLE_L, w: CONSOLE_W, d: CONSOLE_D }, monitor: { c: MONITOR_L, w: MONITOR_W, h: MONITOR_H }, camX0: -2.2, camX1: 0.4, camZ0: -1.2, camZ1: 2.5 };
/** GUT TOWN (local to GUT; shots 2, 5, 6, 8): the square (sq centre, r), the bell tower (body owns the bell + its STRESS ALARM sign; sets
 *  own the TOWER), the town GATE arch + the roads (ROAD_* polylines, 1.3 m wide, kerbs), the FORK, the valley + the skyline + the sky;
 *  body owns the SUN LAMP + the switch + the manhole; props own the road signs + the town sign + street dressing. CAMERA SPACES: the
 *  square x -1.5 .. 1.5, z 0 .. 4, y 0.5 .. 2.5; the map flight x -0.5 .. 1.5, y 2.5 .. 6.5 from z 4 to z -2 (keep rooftops + trees
 *  BELOW y 2.4 along the highway between the square and the fork). */
export const GUTD = { sq: SQUARE_L, sqR: SQUARE_R, tower: { c: BELLTOWER_L, w: BELLTOWER_W, h: BELLTOWER_H }, lamp: SUNLAMP_L, gate: GATE_L, fork: FORK_L, roads: { main: ROAD_MAIN, arms: ROAD_ARMS, legs: ROAD_LEGS }, roadW: 1.3 };
/** THE SECOND BRAIN (local to NERVE; shots 9, 10): the night nerve city x +-halfW, out to z -14; the hub plaza; body owns the vagus cable,
 *  the brain building + the counter; props own the SECOND BRAIN sign + cable reels + cones. CAMERA SPACE: x -1.5 .. 1.5, z -0.6 .. 6.5,
 *  y 0.5 .. 4.5 EMPTY (+ the cable's column: nothing between C10cable and the cable / the brain / the counter). */
export const NERVED = { halfW: NERVE_HW, hub: HUB_L, cable: { base: VAGUS_BASE, top: VAGUS_TOP }, brain: BRAIN_L, camHW: 1.5, camZ0: -0.6, camZ1: 6.5 };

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
