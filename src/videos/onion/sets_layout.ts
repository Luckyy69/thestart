// OWNER: sets agent. The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// sets_kitchen.ts and sets_garden.ts (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, KITCHEN, FIELD, V3, LAMP_L, PUDDLE_L, PUDDLE_D, HERO_L, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** kitchen (local to KITCHEN): side walls x0/x1, the back wall's front face z, the ceiling. The space in FRONT of the
 *  counter (z 0.45 .. 3.5, all x) is the CAMERA SPACE: keep it empty (the room's front is an open cutaway). */
export const KITCH = { x0: -2.2, x1: 2.2, backZ: -1.5, ceilY: 2.5, frontZ: 3.6 };
/** the kitchen island COUNTER (local): BEAN stands behind it (z -0.62); its top at y COUNTER.top */
export const COUNTER = { x0: -1.3, x1: 1.3, z0: -0.32, z1: 0.32, top: 0.9 };
/** windows (for lightfx beams + glows): centre, width, height, inward normal. Kitchen: the WINDOW in the back wall,
 *  behind-left of BEAN (the low sun pours through it toward the camera); garden: the far FARMHOUSE window (a warm glow).
 *  (sets note) the kitchen window has a cross mullion + a gingham valance over its top 9 cm: the sun shader lets light
 *  through y 1.1 .. 1.91 only. */
export type Win = { place: "kitchen" | "field"; c: V3; w: number; h: number; n: V3; round?: boolean };
export const WINDOWS: Win[] = [
  { place: "kitchen", c: at(KITCHEN, -1.0, 1.55, -1.5), w: 1.0, h: 0.9, n: [0, 0, 1] },
  { place: "field", c: at(FIELD, -4.5, 1.4, -11), w: 0.6, h: 0.5, n: [0, 0, 1] },
];
/** the pendant LAMP over the counter (bulb centre == KITCHEN + story LAMP_L, exactly: the halo behind BEAN in the POV) */
export const LAMP_AT: V3 = at(KITCHEN, ...LAMP_L);
/** the wicker BASKET on the counter (its base centre on the counter top; the woven rim is ~0.11 above it; cast puts the
 *  little onion cards in it, they scream in shot 6) */
export const BASKET_AT: V3 = at(KITCHEN, 0.62, 0.9, -0.02);
/** garden (local to FIELD): the RAISED BED (its front board cut away: the soil CUT FACE at z1 shows the onions growing
 *  underground), the soil top y */
export const BED = { x0: -1.6, x1: 1.6, z0: -0.6, z1: 0.7, soilY: 0.6 };
/** the onion bulbs in the bed (card centres, 2 cm in front of the cut face; [0] = the hero == FIELD + story HERO_L) */
export const BULBS: V3[] = [at(FIELD, ...HERO_L), at(FIELD, -0.6, 0.34, 0.72), at(FIELD, 0.62, 0.35, 0.72), at(FIELD, -1.2, 0.33, 0.72), at(FIELD, 1.22, 0.34, 0.72)];
/** the PUDDLE on the path (centre == FIELD + story PUDDLE_L exactly, facing up; radius): the portal 3 landing, the moon
 *  reflected in it must read crisply from ~0.3 m */
export const PUDDLE_AT: V3 = at(FIELD, ...PUDDLE_L);
export const PUDDLE_R = PUDDLE_D / 2;
/** the MOON (a disc in the scene, facing +z; centre, radius) */
export const MOON_AT: V3 = at(FIELD, 0.6, 4.6, -16);
export const MOON_R = 1.1;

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
