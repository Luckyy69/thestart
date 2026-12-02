// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, ROOM_BACK, ROOM_CEIL, WIN_L, WIN_W, WIN_H, CHART_L, CHART_W, BED_L, BED_LEN, BED_WID, POOL_L, MOON_L, SPACE_BACK, PORT5_L, PORT5_D } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BEDROOM (local to ROOM; shots 1, 3, 4, 6): floor y 0, ceiling ceilY, back wall inner face z backZ (thickness wallT:
 *  the garden side at backZ - wallT), side walls x leftX / rightX, open toward +z (a cutaway: no front wall). The WINDOW: a
 *  REAL HOLE in the back wall (story WIN_L, WIN_W x WIN_H; casements swung OUT into the garden, curtains tied back at its
 *  sides: NOTHING in the opening). The DOOR: opening x doorX0..doorX1, height doorH, its LEFT casing = the HEIGHT CHART (story
 *  CHART_L, CHART_W: painted like a ruler; props draws the pencil marks). The GARDEN outside (ground y 0 at z < backZ - wallT):
 *  lawn to the fence at gardenZ1, the POOL spot (story POOL_L: props' pool + capsule), the MOON (story MOON_L, night only). The
 *  CAMERA SPACE z camZ0..camZ1, |x| < camHW, y camY0..camY1 stays EMPTY (no lamp shade, mobile or shelf hangs into it); the
 *  portal-2 push line (C4bed -> MOON_L) and the shot-6 view line (C6window -> POOL_L) through the window stay CLEAR. */
export const ROOMD = { backZ: ROOM_BACK, wallT: 0.16, ceilY: ROOM_CEIL, leftX: -2.6, rightX: 2.5, win: { c: WIN_L, w: WIN_W, h: WIN_H }, doorX0: 1.42, doorX1: 2.25, doorH: 2.05, chart: { c: CHART_L, w: CHART_W }, bed: { c: BED_L, len: BED_LEN, wid: BED_WID }, pool: POOL_L, moon: MOON_L, gardenZ1: -11, camZ0: -0.8, camZ1: 3.8, camHW: 1.8, camY0: 0.9, camY1: 2.2,
  /** the cutaway's front edge (the floor, side walls + ceiling run to here) */
  frontZ: 4.6,
  /** (sets -> props) the bedside LAMP's BULB centre: props' bedside table + lamp sit here (the bed's head end by the left
   *  wall, table top ~0.55); sets lights it (rig "lamp": off at dawn, clicks on at the end of the timelapse, low at night) */
  lamp: [-2.08, 0.98, -1.62] as V3,
  /** sets' little crescent-moon NIGHTLIGHT plugged into the back-wall socket (its glow + floor pool: sets + lightfx) */
  nightlight: [0.68, 0.3, ROOM_BACK + 0.045] as V3,
  /** sets' wall SHELF over the bed head (a toy rocket, a globe, books): x0..x1, board top y, depth d */
  shelf: { x0: -2.5, x1: -1.62, y: 1.98, d: 0.22 },
};
/** THE SPINE CAVERN (local to SPINE; shot 2): the tower (body.ts) on the pelvis floor at x 0, z 0; a warm fleshy cavern round it:
 *  floor y 0, the walls >= wallR from the axis (back-muscle curtains, soft fleshy columns), RIB ARCHES overhead from y ribY0 up,
 *  height ceilY; the low warm key from screen-left-back (looks "spine"). Camera space z +1..+16, |x| < 4 EMPTY. */
export const SPINED = { wallR: 7, ribY0: 6, ceilY: 18, camZ0: 1, camZ1: 16, camHW: 4 };
/** THE SPACE STATION (local to SPACE; shot 5): a module "room": deck y 0, ceiling ceilY, back wall z backZ with the round
 *  PORTHOLE (story PORT5_L / PORT5_D: a clean round HOLE in a thick padded rim, CLEAR glass or none), side walls x +-halfW, open
 *  toward +z beyond frontZ; EARTH outside (a huge sphere below-behind: its glowing blue limb crosses the porthole's lower third
 *  from every C5 camera, the low hard sun just above the limb at its right), stars. Camera space z +0.4..+3.2 |x| < 1.2 EMPTY. */
export const SPACED = { backZ: SPACE_BACK, ceilY: 2.5, halfW: 1.8, frontZ: 3.4, port: { c: PORT5_L, d: PORT5_D } };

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
