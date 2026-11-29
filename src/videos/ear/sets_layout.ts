// OWNER: sets agent. The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// sets_cabin.ts and sets_bol.ts (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, PLANE, BOLOGNA, V3, OCULUS_L, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** cabin (local to PLANE): side-wall inner faces at x -/+WALL_X, the aisle, the bulkhead (front wall, z), the rear end.
 *  The LEGROOM space between BEAN's row and the bulkhead (z 0.4 .. BULK_Z - 0.1, all x) is the CAMERA SPACE: empty. */
export const CABIN = { wallX: 1.5, aisle0: -0.25, aisle1: 0.25, bulkZ: 2.4, rearZ: -6.0, ceilY: 2.15 };
/** seat rows (local z of each row's seat centre; row 0 = BEAN's, the front row) and seat centres (local x) */
export const ROW_Z = [0, -0.85, -1.7, -2.55, -3.4, -4.25, -5.1];
export const SEAT_X = [-1.05, -0.55, 0.55, 1.05];
/** seat geometry: cushion top y, seat-back top y, seat-back plane z offset from the row's z (aft) */
export const SEAT = { cushionY: 0.45, backTopY: 1.15, backDz: -0.32, w: 0.46 };
/** windows (for lightfx beams): centre, width, height, inward normal. Cabin: an OVAL window per row in BOTH walls (the
 *  sun only enters through the LEFT ones, x -1.5); Bologna: the round OCULUS (r 0.5) in the back wall.
 *  (sets addition) blind: 0..1 how far the window's plastic blind is pulled DOWN from the top (0 / absent = open): the
 *  sun shader cuts the same fraction off the top of that window's light; lightfx may trim its shaft the same way. */
export type Win = { place: "plane" | "bologna"; c: V3; w: number; h: number; n: V3; round?: boolean; blind?: number };
/** blinds per row (row index 0 = BEAN's row): left wall, right wall */
const BLIND_L = [0, 0, 0.45, 0, 0.62, 0, 0.3], BLIND_R = [0.5, 0, 0, 0.7, 0, 0.4, 0];
export const WIN_Z = ROW_Z.map((z) => z + 0.22);
export const WINDOWS: Win[] = [
  ...WIN_Z.map((z, i): Win => ({ place: "plane", c: at(PLANE, -CABIN.wallX, 1.05, z), w: 0.26, h: 0.36, n: [1, 0, 0], blind: BLIND_L[i] })),
  ...WIN_Z.map((z, i): Win => ({ place: "plane", c: at(PLANE, CABIN.wallX, 1.05, z), w: 0.26, h: 0.36, n: [-1, 0, 0], blind: BLIND_R[i] })),
  { place: "bologna", c: at(BOLOGNA, ...OCULUS_L), w: 1.0, h: 1.0, n: [0, 0, 1], round: true },
];
/** Bologna (local to BOLOGNA): the room extents, the back wall front face z, the oculus (== story OCULUS_L, exactly) */
export const ROOM_B = { x0: -3.2, x1: 3.2, z0: -3.0, z1: 3.4, h: 4.2 };
export const BACK_Z = -2.95;
export const OCULUS_AT: V3 = at(BOLOGNA, ...OCULUS_L);
export const OCULUS_R = 0.5;
/** Bologna: the patient's STOOL (seat centre, seat height), the book's READING STAND (top centre, the book lies on it:
 *  props: a flat top at y 0.84, centred under the 0.54 x 0.36 folio), candle flame points (CANDLES[2] = the reveal candle on
 *  the stand's arm, x -0.47: clear of the folio's left edge) (for lightfx glows; sets draws the candles/candelabras themselves) */
export const STOOL_AT: V3 = at(BOLOGNA, 0.35, 0.5, -1.1);
export const STAND_AT: V3 = at(BOLOGNA, 0.05, 0.84, -0.15);
export const CANDLES: V3[] = [at(BOLOGNA, -1.25, 1.12, -1.6), at(BOLOGNA, 1.35, 1.12, -1.7), at(BOLOGNA, -0.47, 1.02, -0.12), at(BOLOGNA, -2.6, 1.9, -2.6), at(BOLOGNA, 2.6, 1.9, -2.6)];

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
