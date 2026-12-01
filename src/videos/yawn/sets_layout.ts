// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, ROOM, BUS, HEAD, V3, TV_L, LOOK_RAMPS, XFADE, Look, Place, smooth, camAt, SUN_FROM, HQ_FLOOR, HQ_BACK, PALATE_Y } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres; all LOCAL to their place unless the name ends in _AT) ----------------
/** THE LIVING ROOM (local to ROOM; reused from asleep/door/headrush/dizzy: shot 4 at DUSK). The space in FRONT of the sofa
 *  (z 0.3 .. 3.5, all x) is the CAMERA SPACE: keep it empty (the room's front is an open cutaway). BEAN sits on the sofa
 *  (story BEAN_SOFA_L, right of centre), the DOG lies on its round bed on the rug (story DOG_L; props owns the bed): keep
 *  the rug clear round it (r 0.5). The STRANGER (story STRANGER_WIN_L) stands OUTSIDE the window, his face behind the
 *  glass: there must be a ground strip + porch/garden between the back wall and the view plane, and the blinds must be
 *  raised enough in shot 4 that his face reads through bare glass. */
export const ROOMD = { x0: -2.2, x1: 2.2, backZ: -2.0, ceilY: 2.6, frontZ: 3.6 };
export const SOFA = { x0: -1.0, x1: 1.0, z0: -1.95, z1: -1.15, seat: 0.42, back: 0.9 };
export const RUG = { x0: -1.3, x1: 1.3, z0: -1.15, z1: 0.6 };
/** windows (for lightfx beams + glows; WORLD coords): centre, width, height, inward normal. [0] = the living-room window
 *  with venetian BLINDS (sets_room.ts relies on [0]). The bus windows are described by BUSD.win (a regular strip). */
export type Win = { place: Place; c: V3; w: number; h: number; n: V3 };
export const WINDOWS: Win[] = [
  { place: "room", c: at(ROOM, -0.55, 1.35, -2.0), w: 1.4, h: 1.2, n: [0, 0, 1] },
];
/** the venetian blinds in WINDOWS[0] (living room) */
export const BLINDS = { n: 16, tilt: 0.35 };
/** the living room's floor LAMP (bulb) + the TV's low stand (top centre; props puts the TV on it at story TV_L) */
export const LAMP_AT: V3 = at(ROOM, -1.4, 1.45, -1.7);
export const TV_STAND_AT: V3 = at(ROOM, TV_L[0], 0.3, TV_L[2] - 0.02);
/** THE CITY BUS (local to BUS; shots 1 + 3): inner walls x0..x1, floor y 0, ceiling, the rear wall face (behind the rear bench),
 *  the front (driver cab + the front door on the right, z > 1.0: BEHIND the cameras; dress it anyway: a camera swing must
 *  never see a void). The cameras live in the aisle (|x| < 0.3) from z 2.6 down to z ~-0.6, looking -z (and across at
 *  BEAN's window in shot 3). Window strip on BOTH sides: sill y0, top y1, between pillars every `pitch` m from z0 to z1
 *  (sets the exact pillar positions; lightfx reads this for the low-sun shafts through the LEFT windows). Outside: the
 *  street scrolls by story busAt(id,t).drive (shot 1 + shot 3 until 700); the BUS STOP (story STOP_POLE_L, PAVE_Y, the
 *  STRANGER at STRANGER_STOP_L) rides busAt.out and lands outside BEAN's window (row 0 right) by 700. */
export const BUSD = { x0: -1.25, x1: 1.25, ceilY: 2.3, rearZ: -9.2, frontZ: 2.9, win: { y0: 0.92, y1: 1.86, z0: -8.7, z1: 1.0, pitch: 0.95 } };
/** INSIDE BEAN'S HEAD (local to HEAD): THE MOUTH GARAGE (y 0..ceil; the far wall at backZ = the TEETH + the jaw doors (story
 *  JAW_L, JAW_W); the front is OPEN (the throat side: cameras at z +0.4..+7, nothing in front of z +0.4): floor = the
 *  tongue runway (body owns the moving tongue + lower jaw: sets keep the floor UNDER them, cheek walls x0 / x1 with molar
 *  "kerbs", the palate ceiling at story PALATE_Y (body's radiator coils hang just below it), the uvula (body) at the front
 *  top). Beyond the teeth (z < backZ): the OUTSIDE seen through BEAN's open mouth: a bright painted view of the bus (golden)
 *  that floods the garage with low warm light when the jaw opens. The SKULL BAND y ceilY..HQ floor (the rides pass it:
 *  dress it: bone, sinus caves, a lift-shaft style floor sign "BRAIN HQ ^ / MOUTH v"). The blood-pipe riser corridor
 *  (story PIPE_X, PIPE_Z, PIPE_Y0..PIPE_Y1) + the RIDE corridor (x 1.2..2.4, z 3.6..4.4, y 2.5..9): keep CLEAR. */
export const MOUTHD = { x0: -3.2, x1: 3.2, backZ: -4.2, ceilY: PALATE_Y + 0.25, frontZ: 0.4 };
/** BRAIN HQ (local to HEAD, the floor above the skull band; dizzy's switchboard room re-used): x span, floor, back wall face,
 *  ceiling. The blood pipes come up the right side (story PIPE_X) and enter through the right wall at PIPE_Y1. */
export const HQD = { x0: -2.4, x1: 2.4, backZ: HQ_BACK, floor: HQ_FLOOR, ceilY: HQ_FLOOR + 3.0 };
void BUS; void HEAD;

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
