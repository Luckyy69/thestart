// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, ROOM, EAR, STAGE, V3, TV_L, LOOK_RAMPS, XFADE, Look, Place, smooth, camAt, SUN_FROM, HQ_FLOOR, HQ_BACK } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres; all LOCAL to their place unless the name ends in _AT) ----------------
/** THE LIVING ROOM (local to ROOM; reused from asleep/door/headrush: shot 1 golden, shot 3 the peak, shot 6 dusk). The space
 *  in FRONT of BEAN (z 0.3 .. 3.5, all x) is the CAMERA SPACE: keep it empty (the room's front is an open cutaway). The
 *  office chair stands on the rug at story CHAIR_L (props owns it): keep the rug clear round it (r 0.6) and to its left
 *  (FALL_L: BEAN topples onto the rug there in shot 6). The peak ORBITS the camera +-45 deg round the chair and the spin
 *  wipes ROLL the camera a full turn: the room must read from those angles (side walls, ceiling, floor all dressed). */
export const ROOMD = { x0: -2.2, x1: 2.2, backZ: -2.0, ceilY: 2.6, frontZ: 3.6 };
export const SOFA = { x0: -1.0, x1: 1.0, z0: -1.95, z1: -1.15, seat: 0.42, back: 0.9 };
export const RUG = { x0: -1.3, x1: 1.3, z0: -1.15, z1: 0.6 };
/** windows (for lightfx beams + glows; WORLD coords): centre, width, height, inward normal. [0] = the living-room window
 *  with venetian BLINDS (sets_room.ts relies on [0]). The ear + the stage have no windows (their key is the look's sun). */
export type Win = { place: Place; c: V3; w: number; h: number; n: V3 };
export const WINDOWS: Win[] = [
  { place: "room", c: at(ROOM, -0.55, 1.35, -2.0), w: 1.4, h: 1.2, n: [0, 0, 1] },
];
/** the venetian blinds in WINDOWS[0] (living room) */
export const BLINDS = { n: 16, tilt: 0.35 };
/** the living room's floor LAMP (bulb) + the TV's low stand (top centre; props puts the TV on it at story TV_L) */
export const LAMP_AT: V3 = at(ROOM, -1.4, 1.45, -1.7);
export const TV_STAND_AT: V3 = at(ROOM, TV_L[0], 0.3, TV_L[2] - 0.02);
/** THE INNER-EAR CAVERN (local to EAR): x span, floor y 0, back wall face z, ceiling; the front is OPEN (cameras at z
 *  +0.3..+6.5): nothing in front of z +0.4. Keep clear for interior's props: the three canals (story LOOPS + CANAL_R), the
 *  ampulla bulb (AMP_L, AMP_R) and its front window, the nerve cable riser (x 2.6..3.2, z -1.9..-1.3, y 0..HQ floor), a
 *  vestibule sac where the loops join (behind the ampulla, z < -2.9). */
export const EARD = { x0: -4.0, x1: 4.0, backZ: -5.0, ceilY: 6.6, frontZ: 0.4 };
/** BRAIN HQ (local to EAR, the floor above the cavern; headrush's switchboard room re-used): x span, floor, back wall face,
 *  ceiling. The nerve cable comes up the right side (story NERVE_X) and enters through the right wall. */
export const HQD = { x0: -2.4, x1: 2.4, backZ: HQ_BACK, floor: HQ_FLOOR, ceilY: HQ_FLOOR + 3.0 };
/** THE BALLET STAGE (local to STAGE): the deck (y 0) x span, the cyclorama face z (back), the apron edge z (front; the
 *  orchestra pit + the first rows of the house beyond it, cameras at z +1..+6), the proscenium arch (z, inner width,
 *  height), the fly height (the scan + the sun/moon hang from battens up there). */
export const STAGED = { x0: -4.5, x1: 4.5, cycZ: -5.2, apronZ: 1.4, prosZ: 1.0, prosW: 7.2, prosH: 6.6, flyY: 9.5 };
void EAR; void STAGE;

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
