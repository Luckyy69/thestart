// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, ROOM, HOUSE, EDIT, LAB, V3, TV_L, LOOK_RAMPS, XFADE, Look, Place, smooth, camAt, SUN_FROM, DOORWAY_L, CUP_L, CUP_W, CUP_H, LANE_X, LANE_Z0, LANE_Z1, LANE_W, BOWL_L } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres; all LOCAL to their place unless the name ends in _AT) ----------------
/** THE LIVING ROOM (local to ROOM; reused from asleep, shot 5 only). The space in FRONT of BEAN (z 0.3 .. 3.5, all x) is
 *  the CAMERA SPACE: keep it empty (the room's front is an open cutaway). */
export const ROOMD = { x0: -2.2, x1: 2.2, backZ: -2.0, ceilY: 2.6, frontZ: 3.6 };
export const SOFA = { x0: -1.0, x1: 1.0, z0: -1.95, z1: -1.15, seat: 0.42, back: 0.9 };
export const RUG = { x0: -1.3, x1: 1.3, z0: -1.15, z1: 0.6 };
/** windows (for lightfx beams + glows; WORLD coords): centre, width, height, inward normal. [0] = the living-room window
 *  with venetian BLINDS (sets_room.ts relies on [0]); [1] = the hall window; [2] = the kitchen window over the sink; [3]
 *  = the lab's high windows (one wide strip). The low sun reaches each set through them. */
export type Win = { place: Place; c: V3; w: number; h: number; n: V3 };
export const WINDOWS: Win[] = [
  { place: "room", c: at(ROOM, -0.55, 1.35, -2.0), w: 1.4, h: 1.2, n: [0, 0, 1] },
  { place: "house", c: at(HOUSE, -2.6, 1.125, -1.0), w: 0.7, h: 1.55, n: [0, 0, 1] },   // a tall sash: sill 0.35, head 1.9 (so the low sun lands on the runner)
  { place: "house", c: at(HOUSE, 2.25, 1.55, -1.0), w: 1.0, h: 0.8, n: [0, 0, 1] },
  { place: "lab", c: at(LAB, 0.0, 1.85, -2.6), w: 3.5, h: 1.4, n: [0, 0, 1] },        // TWO bays (x +-0.75..1.75) either side of the BOARD: LAB_BAYS
];
/** the venetian blinds in WINDOWS[0] (living room) */
export const BLINDS = { n: 16, tilt: 0.35 };
/** the living room's floor LAMP (bulb) + the TV's low stand (top centre; props puts the TV on it at story TV_L) */
export const LAMP_AT: V3 = at(ROOM, -1.4, 1.45, -1.7);
export const TV_STAND_AT: V3 = at(ROOM, TV_L[0], 0.3, TV_L[2] - 0.02);
/** the cereal bowl with NO spoon on the rug next to BEAN (shot 5; world point of the bowl's base centre) */
export const BOWL_AT: V3 = at(ROOM, ...BOWL_L);
/** THE HOUSE (local to HOUSE): the HALLWAY, the PARTITION wall at x 0 (with story DOORWAY_L cut through it; the door
 *  itself is props'), the KITCHEN (frontZ = its shot-3-only front wall face), the wall CUPBOARD on the kitchen's right
 *  wall (opening centre/size from story CUP_L / CUP_W / CUP_H; interior x0..x1; two doors hinged at the opening's z
 *  edges that swing SHUT on story peakAt.shut). The camera space in front (z > 0.5) stays empty in shot 1. Kitchen
 *  layout (placeholder, keep the idea): fridge x 0.95..1.6, counter + sink x 1.65..2.85 under WINDOWS[2]; KEEP the
 *  cupboard POV's line of sight clear: nothing tall in x 2.6..3.5, z -0.8..+0.1 (BEAN stands at story BEAN_K_L). */
export const HALLD = { x0: -4.2, x1: -0.06, backZ: -1.0, ceilY: 2.5 };
export const PARTITION = { x0: -0.06, x1: 0.06, z0: -1.0, z1: 0.4, door: DOORWAY_L };
export const KITD = { x0: 0.06, x1: 4.0, backZ: -1.0, ceilY: 2.5, frontZ: 0.55 };
export const CUPBOARD = { c: CUP_L, w: CUP_W, h: CUP_H, x0: 3.5, x1: 4.0 };
/** THE EDITING ROOM shell (local to EDIT): side walls, back wall face, the brain-fold vault's top; the ARCH in the back
 *  wall where the film strip runs off into forever (story ARCH_L: keep an opening ~1.2 w x 1.6 h centred on it, with a
 *  long receding tunnel/void behind it that edit.ts fills with the strip). Keep the floor clear for edit.ts's props. */
export const EDITD = { x0: -5.0, x1: 6.0, backZ: -2.2, ceilY: 3.4, arch: { w: 1.2, h: 1.6 } };
/** THE LAB (local to LAB): the room, the two lanes (story LANE_X / LANE_Z0 / LANE_Z1 / LANE_W: floor stripes, START
 *  lines, low walls between them), the SPOON pedestals at the lane ends (top centres) */
/** the lab's two window bays (local x ranges) on the back wall, y 1.15..2.55, either side of the BOARD */
export const LAB_BAYS: [number, number][] = [[-1.75, -0.75], [0.75, 1.75]];
export const LABD = { x0: -2.2, x1: 2.2, backZ: -2.6, ceilY: 3.0 };
export const LANES = LANE_X.map((x) => ({ x, z0: LANE_Z0, z1: LANE_Z1, w: LANE_W }));
export const SPOON_PADS: V3[] = LANE_X.map((x) => [x, 0.55, LANE_Z1]);
void EDIT;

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
