// OWNER: sets agent. The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// sets_room.ts and sets_it.ts (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, ROOM, IT, V3, TV_L, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the living room (local to ROOM): side walls x0/x1, the back wall's front face z, the ceiling. The space in FRONT of
 *  BEAN (z 0.3 .. 3.5, all x) is the CAMERA SPACE: keep it empty (the room's front is an open cutaway). */
export const ROOMD = { x0: -2.2, x1: 2.2, backZ: -2.0, ceilY: 2.6, frontZ: 3.6 };
/** the SOFA against the back wall (local): BEAN sits on the rug in front of it, leaning back on the seat front.
 *  (sets note) seat = the top of the seat cushions, back = the top of the back cushions; the rolled arms stand inside
 *  x0..x1 (0.16 each), 0.62 high. */
export const SOFA = { x0: -1.0, x1: 1.0, z0: -1.95, z1: -1.15, seat: 0.42, back: 0.9 };
/** the RUG (local, a flat area on the floor, top y 0.012; the blinds' stripes fall across it) */
export const RUG = { x0: -1.3, x1: 1.3, z0: -1.15, z1: 0.6 };
/** windows (for lightfx beams + glows): centre, width, height, inward normal. [0] = the living-room window with
 *  venetian BLINDS behind-left of BEAN (the low sun pours through the slats toward the camera: striped shadows).
 *  (sets note) the clear opening is exactly c +- w/2, h/2 (a real hole in a 14 cm wall); the slats hang 6 cm inside the
 *  wall face (z -2.06) under a headrail covering the top 4 cm. The world sun reaches the set ONLY through it. */
export type Win = { place: "room" | "it"; c: V3; w: number; h: number; n: V3 };
export const WINDOWS: Win[] = [
  { place: "room", c: at(ROOM, -0.55, 1.35, -2.0), w: 1.4, h: 1.2, n: [0, 0, 1] },
];
/** the venetian blinds in WINDOWS[0]: slat count + tilt (rad) (real slat meshes that CAST the sun's stripes into the world
 *  shadow map). (sets note) slat i centre y = c.y - h/2 + (i + 0.5) * h / n, slat width 7 cm, at z -2.06; tilt rotates
 *  each slat about its long (x) axis with the ROOM-side edge RAISED (a positive tilt opens the slats toward the sky, so
 *  the low sun is cut into bold stripes). */
export const BLINDS = { n: 16, tilt: 0.35 };
/** the floor LAMP by the sofa (bulb centre; it glows warm in "home" + "dusk"; lightfx draws its glow). (sets note) a
 *  drum shade r 0.2 from y 1.33 to 1.6 round it, open at the bottom. */
export const LAMP_AT: V3 = at(ROOM, -1.4, 1.45, -1.7);
/** the TV's low stand (top centre; props puts the TV on it at story TV_L). (sets note) 0.92 x 0.4, yawed to the TV
 *  (props TV_YAW, about y through this point); an open shelf under the top. */
export const TV_STAND_AT: V3 = at(ROOM, TV_L[0], 0.3, TV_L[2] - 0.02);
/** the IT room (local to IT): side walls, back wall face z, ceiling; open front (cameras at z 0.4 .. 3.2) */
export const ITD = { x0: -2.0, x1: 2.0, backZ: -1.6, ceilY: 2.6, frontZ: 3.4 };
/** the nerve CABLE across the IT back wall (local: centre y + z, radius, x span): it fizzes with tidy tingles (fx/lightfx) */
export const IT_CABLE = { y: 2.05, z: -1.42, r: 0.12, x0: -2.0, x1: 2.0 };
/** the HELP DESK (local top centre, width x depth) to the right of the IT guy; the server RACKS (local front-face centres:
 *  each 0.54 wide x 2.0 tall x 0.5 deep, its LED panel 1 cm in front of the face) */
export const DESK_IT = { c: [1.45, 0.74, -0.95] as V3, w: 0.95, d: 0.6 };
export const RACKS: V3[] = [[-1.55, 1.0, -1.1], [-0.95, 1.0, -1.1]];
/** the wall area props uses for the big WALL SCREEN (spinner + bar, centred under story SPIN_L) and the FOOT POWER
 *  button (story POWER_L): keep the back wall flat + clear there (x -0.85..1.15, y 0.9..2.0) */
export const WALL_CLEAR = { x0: -0.85, x1: 1.15, y0: 0.9, y1: 2.0 };
void IT;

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
