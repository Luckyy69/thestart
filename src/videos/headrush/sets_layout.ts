// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, ROOM, BODY, SKY, V3, TV_L, LOOK_RAMPS, XFADE, Look, Place, smooth, camAt, SUN_FROM, POOL, HEART_DECK, NECK_DECK, HQ_FLOOR, HQ_BACK } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres; all LOCAL to their place unless the name ends in _AT) ----------------
/** THE LIVING ROOM (local to ROOM; reused from asleep/door: shots 1 + 3 golden, shot 6 dusk). The space in FRONT of BEAN
 *  (z 0.3 .. 3.5, all x) is the CAMERA SPACE: keep it empty (the room's front is an open cutaway). */
export const ROOMD = { x0: -2.2, x1: 2.2, backZ: -2.0, ceilY: 2.6, frontZ: 3.6 };
export const SOFA = { x0: -1.0, x1: 1.0, z0: -1.95, z1: -1.15, seat: 0.42, back: 0.9 };
export const RUG = { x0: -1.3, x1: 1.3, z0: -1.15, z1: 0.6 };
/** windows (for lightfx beams + glows; WORLD coords): centre, width, height, inward normal. [0] = the living-room window
 *  with venetian BLINDS (sets_room.ts relies on [0]). The body city + the sky have no windows (their key is the look's sun). */
export type Win = { place: Place; c: V3; w: number; h: number; n: V3 };
export const WINDOWS: Win[] = [
  { place: "room", c: at(ROOM, -0.55, 1.35, -2.0), w: 1.4, h: 1.2, n: [0, 0, 1] },
];
/** the venetian blinds in WINDOWS[0] (living room) */
export const BLINDS = { n: 16, tilt: 0.35 };
/** the living room's floor LAMP (bulb) + the TV's low stand (top centre; props puts the TV on it at story TV_L) */
export const LAMP_AT: V3 = at(ROOM, -1.4, 1.45, -1.7);
export const TV_STAND_AT: V3 = at(ROOM, TV_L[0], 0.3, TV_L[2] - 0.02);
/** THE BODY CITY tower (local to BODY): x span, the back wall face z, the floor/deck y of each level (story POOL /
 *  HEART_DECK / NECK_DECK / HQ_FLOOR), the top. The front is OPEN (cameras at z +1..+3.2): nothing in front of z +0.6.
 *  The NECK level is narrow (NECKD: a club entrance). BRAIN HQ (HQD) = asleep's switchboard room (brain.ts) re-used as
 *  the top floor (no dome). Keep clear for interior's props: the pool basin, the slide (x -2.4..-0.8), the vein pipes
 *  (x 1.4..2.4, z -2.1..-1.5), the heart pump (x -1.3..1.6 on the heart deck), the gate + bouncers (neck deck x
 *  -1.1..1.1, z -1.4..-0.5), the tube (x -2.4..-1.7, z -1.6..-0.9, all heights). */
export const BODYD = { x0: -2.8, x1: 2.8, backZ: -2.4, top: 16.4, pool: 0, heart: HEART_DECK, neck: NECK_DECK, hq: HQ_FLOOR };
export const NECKD = { x0: -1.6, x1: 1.6, backZ: -1.95, ceilY: NECK_DECK + 2.3 };
export const HQD = { x0: -2.4, x1: 2.4, backZ: HQ_BACK, floor: HQ_FLOOR, ceilY: HQ_FLOOR + 3.0 };
/** THE SKY (local to SKY): the cloud-sea top (y), how far it reaches, the cloud stream speed (m/s along +z: the jet
 *  flies -z); the low sun sits ahead-left (looks SUN_BEARING.sky) */
export const SKYD = { cloudY: -24, reach: 900, stream: 60 };
void BODY; void SKY; void POOL;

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
