// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, HEDGE_Z, HEDGE_H, HEDGE_D, HEDGE_X0, HEDGE_X1, PATH_Z, LABEL_L, MEME_FROM, ROW_L, ROW_N, TABLE_L, TABLE_H, JAR_L, CREW_PEEK_L, PARK_SUN_BEARING,
  VINE_PIVOT, VINE_LEN, MANGO_L, JUNGLE_SUN_BEARING,
  GAR_X0, GAR_X1, GAR_BACK_Z, GAR_FRONT_Z, GAR_CEIL, DOOR_X, DOOR_W, DOOR_H, BUTTON_L, SHELF_L, SHELF_W, SHELF_D, SIGN_L, SIGN_W, SIGN_H, HAMMOCK_L,
  STOOL_L, TYRE_L, GAR_SUN_BEARING,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PARK (local to PARK = HOME; shots 1, 2, 5, 6). Yours: an open lawn (no edge ever in any park camera: it runs to tree lines + far
 *  hills), THE HEDGE (a low clipped hedge row at hedgeZ, hedgeH tall, hedgeD deep, x hedgeX0..hedgeX1: behind BEAN + behind the lineup; the
 *  crew rise up behind it in the meme: keep crewPeek clear and the hedge top CLEAN there), the gravel PATH (pathZ) along it, trees (round
 *  canopies, trunks), far hills, flowers, a lamp post, the LOW SUN beyond (sunBearing: behind BEAN, slightly screen-right; never in the
 *  watermark corner). Body's (keep clear): THE LABEL STAND at label (it rises out of the lawn: no dressing on that spot). Props': the picnic
 *  table (table, top tableH) + the cookie jar (jar). Cast's spots (keep clear): bean, memeFrom -> bean (the walk), row(i) (i < rowN). */
export const PARKD = {
  groundY: GROUND_Y, bean: BEAN_L, hedgeZ: HEDGE_Z, hedgeH: HEDGE_H, hedgeD: HEDGE_D, hedgeX0: HEDGE_X0, hedgeX1: HEDGE_X1, pathZ: PATH_Z, label: LABEL_L,
  memeFrom: MEME_FROM, row: ROW_L, rowN: ROW_N, table: TABLE_L, tableH: TABLE_H, jar: JAR_L, crewPeek: CREW_PEEK_L, sunBearing: SUN_BEARING.park,
};
/** THE JUNGLE (local to JUNGLE; shot 3). Yours: a lush cartoon jungle clearing (big glossy leaves, trunks, hanging background vines, ferns +
 *  a little stream on the ground, a mossy BRANCH across the top through vinePivot (the swing vine's anchor: body draws the vine from it), the
 *  MANGO branch reaching in at mango (props hang the mango), the low sun glowing through the canopy behind (sunBearing): NO hard light shafts.
 *  Keep the swing's sweep (x vinePivot +- 1.2, y 0.1..2.0 at z vinePivot) clear of every leaf / trunk. */
export const JUNGLED = { groundY: GROUND_Y, vinePivot: VINE_PIVOT, vineLen: VINE_LEN, mango: MANGO_L, sunBearing: SUN_BEARING.jungle };
/** THE GARAGE (local to GARAGE; shot 4). Yours: the CLOSED pit-stop garage (floor groundY: painted concrete with a yellow bay line, walls x0 /
 *  x1, back wall backZ (wallT thick), the front wall frontZ behind every camera, ceiling ceil with a couple of UNLIT strip-lamp housings
 *  (they stay off: the sun is the turn)), THE DOOR OPENING in the back wall (doorX centre, doorW x doorH: cut it; body's roller door fills it
 *  + rolls up into a drum above it), THE OUTSIDE beyond the opening (a sunny forecourt + low sun + sky: the visible source once the door is
 *  up; while it is down only a warm glowing slit shows under it), pegboard tool walls (no words), a tyre rack, an oil-drum, posters WITHOUT
 *  words. Body's (keep clear): the button (button), the shelf (shelf, shelfW x shelfD) + the sign (sign, signW x signH) + the hammock.
 *  Props': the stool (stool) + the tyre stack (tyre). Cast's: the crew paths (story CHIEF_PATH / NURSE_PATH). */
export const GARAGED = {
  groundY: GROUND_Y, x0: GAR_X0, x1: GAR_X1, backZ: GAR_BACK_Z, frontZ: GAR_FRONT_Z, ceil: GAR_CEIL, wallT: WALL_T, doorX: DOOR_X, doorW: DOOR_W, doorH: DOOR_H,
  button: BUTTON_L, shelf: SHELF_L, shelfW: SHELF_W, shelfD: SHELF_D, sign: SIGN_L, signW: SIGN_W, signH: SIGN_H, hammock: HAMMOCK_L, stool: STOOL_L, tyre: TYRE_L,
  sunBearing: SUN_BEARING.garage,
};
export type { V3 };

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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short */
export const duskAt = (_id: number, _f: number) => 0;

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4, still = false): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      if (still) { const n = camAt(id, Math.min(f + 1, s.b - 0.01)); if (Math.hypot(n.pos[0] - c.pos[0], n.pos[1] - c.pos[1], n.pos[2] - c.pos[2]) > 0.002) continue; }
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still: a glide sweeps every wall through the corner) true when a sphere (WORLD centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin)
 *  of any camera of the shots `ids`: dressing there is dropped (QA: the corner stays plain wall / ceiling) */
export const inWatermarkOf = (ids: number[], c: THREE.Vector3, rad: number, still = false, hidden?: (cam: THREE.Vector3) => boolean) => {
  const key = ids.join(",") + (still ? "s" : "");
  let cams = WCAMS.get(key);
  if (!cams) { cams = camSamples(ids, 3, still); WCAMS.set(key, cams); }
  const d = new THREE.Vector3();
  for (const C of cams) {
    if (hidden && hidden(C.p)) continue;
    d.copy(c).sub(C.p);
    const z = d.dot(C.f);
    if (z < 0.3) continue;
    const x = d.dot(C.r) / (z * C.th), y = d.dot(C.u) / (z * C.tv), rx = rad / (z * C.th), ry = rad / (z * C.tv);
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};
/** the park shots' watermark test (1, 2, 5, 6) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 5, 6], c, rad);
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
