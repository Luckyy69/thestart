// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, STAGE_Y, STAGE_Z, FRONTROW_Z, HQ_FLOOR, HQ_BACK, CHEEK_CEIL, PORT_L, PORT_D, SHAFT_L, SHAFT_W, SHAFT_D, CORR_HW, CORR_H, CORR_END } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE HALL (local to HALL; shots 1, 4, 5). The STAGE: a raised deck (top y STAGE_Y) from its front (apron) edge z STAGE_Z back
 *  to the backdrop at z backZ, x +-stageHW, a red-velvet proscenium at z procZ (curtains tied back: the opening x +-procHW, up
 *  to procH), footlights on the apron. The HALL floor (y 0) in front: the front row of chairs at z FRONTROW_Z (an aisle in the
 *  middle |x| < aisleHW: the TEASER stands at its right edge), more rows behind; the side walls at x +-wallX with TALL WINDOWS
 *  on the RIGHT wall (+x: the low sun pours in from screen-right). The CAMERA SPACE z camZ0..camZ1, |x| < camHW, y camY0..camY1
 *  stays EMPTY (chair backs below camY0; no lamp, banner or mic hangs into it). */
export const HALLD = { stageY: STAGE_Y, stageZ: STAGE_Z, backZ: -3.6, stageHW: 5.0, procZ: STAGE_Z - 0.15, procHW: 3.4, procH: 4.4, frontRowZ: FRONTROW_Z, aisleHW: 0.6, wallX: 7.5, ceilY: 7.0, hallZ1: 14, camZ0: 0.5, camZ1: 4.2, camHW: 3.4, camY0: 1.15, camY1: 2.9 };
/** THE STUDY (local to STUDY; shot 2): a room x +-halfW, z backZ..frontZ, ceiling ceilY; the big window behind-left (winX,
 *  winZ: the low sun through it), bookshelves round the back + right; the camera space z +0.3..+1.6 |x| < 0.9 y 0.9..2.0 EMPTY. */
export const STUDYD = { halfW: 3.2, backZ: -2.4, frontZ: 3.0, ceilY: 3.4, winX: -2.2, winZ: -2.4, camZ0: 0.3, camZ1: 1.8, camHW: 0.9 };
/** INSIDE THE HEAD (local to HEAD; shot 3): BRAIN HQ (floor HQ_FLOOR, back wall HQ_BACK, x +-halfW, ceiling hqCeil; its front
 *  panel at z frontZ holds the PORTHOLE PORT_L / PORT_D: a clean round HOLE the camera flies through); the SKULL BAND between
 *  the rooms (y CHEEK_CEIL..HQ_FLOOR) with the SHAFT hole (SHAFT_L, SHAFT_W x SHAFT_D: the tube + the camera pass down it:
 *  keep it open); THE CHEEK ROOM (floor y 0, ceiling CHEEK_CEIL, back wall z cheekBack: the CHEEK WINDOW is interior's, set
 *  INTO that wall), side walls at x +-halfW (the EAR LAMPS are interior's, set into them). Camera corridor: the porthole axis
 *  z +4..-1.2 at |x| < 0.7 round PORT_L (HQ), the shaft, and z +0.5..+3 |x| < 1.6 in the cheek room stay EMPTY. */
export const HEADD = { halfW: 3.9, hqFloor: HQ_FLOOR, hqBack: HQ_BACK, hqCeil: HQ_FLOOR + 3.4, frontZ: PORT_L[2], portC: PORT_L, portR: PORT_D / 2, cheekCeil: CHEEK_CEIL, cheekBack: -3.0, shaft: { c: SHAFT_L, w: SHAFT_W, d: SHAFT_D } };
/** THE CORRIDOR (local to CORR; shot 6): runs along -z, walls at x +-halfW (lockers), ceiling h, the far end window at z endZ
 *  (the low setting sun straight down the corridor: shadows fall toward the camera); classroom doors (PIP comes out of the LEFT
 *  one at z doorL). Camera space z +0.6..+3.8 |x| < 1.2 y 1.0..2.0 EMPTY. */
export const CORRD = { halfW: CORR_HW, h: CORR_H, endZ: CORR_END, frontZ: 6.0, doorL: -2.2 };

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
