// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, HILL, EYE, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, EYE_C, EYE_R, PUPIL_D, IRIS_D, RETINA_L, IMG_D, FOVEA_D } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place unless the name ends in _AT) ----------------
/** THE HILL (local to HILL; shots 1, 3 golden, 4, 6 noon). The picnic CREST is a gentle, nearly flat grassy shelf (ground
 *  y = hillY(x, z), ~0 round the blanket) from z crestZ0 (behind BEAN) to z crestZ1 (in front of the cameras); the CAMERA
 *  SPACE is z +0.3 .. +3.2, |x| < 1.6, y 0.2 .. 1.6: keep it EMPTY (no grass tufts / flowers taller than 6 cm, no tree, no
 *  rock). Behind BEAN (z < crestZ0) the ground falls away into the VALLEY (valleyY at z -150): fields, a river, a tiny village,
 *  rolling hills and far blue mountains: the background of EVERY face shot: SHARP, painted, readable (low sun haze only far
 *  away). The noon SKY shots look UP over BEAN toward -z (C4sky / C6sky): there the sky must be PLAIN and bright (clouds
 *  only low near the horizon) so the sparkles read. A big shade TREE stands well off to the left (treeAt) so it frames the
 *  wide shots but never shadows a face (treeAt: x, z; it grows on hillY down the slope, back-left, framing the valley; it casts no shadow-map shadow). */
export const HILLD = { crestZ0: -1.4, crestZ1: 6.0, halfW: 9.0, valleyY: -26, valleyZ: -110, treeAt: [-7.2, 0, -23] as V3 };
/** the ground height of the hill at local (x, z) (props + cast stand on it; sets MUST build the ground to match exactly) */
export const hillY = (x: number, z: number) => {
  if (z >= HILLD.crestZ0) return 0.02 * Math.sin(x * 0.7) * Math.sin(z * 0.5);
  const d = HILLD.crestZ0 - z;   // metres down-slope behind BEAN: rolls over the crest, then falls to the valley floor
  return -Math.min(-HILLD.valleyY, (0.32 * d * d) / (4 + d)) + 0.02 * Math.sin(x * 0.7) * Math.sin(HILLD.crestZ0 * 0.5);
};
/** INSIDE THE EYE (local to EYE; origin = the PUPIL centre, outside = +z). The IRIS wall: a disc in the z = 0 plane round the
 *  pupil hole (r PUPIL_D/2), its FRONT face (z > 0, seen by the portal cameras) = BEAN's hazel iris (IRIS_PAL; outer edge at
 *  IRIS_D/2, then the white sclera wall out to sclR), its BACK face (inside) dark pigment with a glassy LENS rim glow (NO lens
 *  geometry inside the hole: the cameras fly through it). The DOME: the inner sphere (story EYE_C, EYE_R) = the inside of the
 *  eyeball, filled with clear glowing gel (layers, bubbles, caustics: lightfx); the RETINA = its back half: a warm pink-orange
 *  "cinema screen" with branching blood vessels (body draws the raised hero vessels + the capillary), the OPTIC disc (story
 *  OPTIC_L), the projected PICTURE of the outside (IMG_D across at RETINA_L: the golden hill/sky in shot 2, the blue sky in
 *  shot 5) and the FOVEA bullseye at its centre (FOVEA_D: portal 2's OUT face: crisp from 1.5 m at fov 52). The ghosts'
 *  SHADOWS are drawn ON the picture by the retina shader (projected from the pupil through story ghostAt(...).p). The
 *  camera corridor: the optical axis |xy| < 1.2 from z +4 to the retina (portals 1 + 3 dive along it): keep it clear. */
export const EYED = { pupilR: PUPIL_D / 2, irisR: IRIS_D / 2, sclR: 9.0, c: EYE_C, r: EYE_R, retina: RETINA_L, imgR: IMG_D / 2, foveaR: FOVEA_D / 2 };
void HILL; void EYE;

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
