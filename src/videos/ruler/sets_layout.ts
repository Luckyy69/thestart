// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BEAN_L, HEDGE_Z, DECK_L, CRATE_L, CRATE_H, BEAN2_L, BENCH_L, BENCH_H,
  SHED_L, BEAN3_L, FENCE_Z, CHART_L, SQ_L, EASEL_L, HILL_L, HILL_H, SUN_BEARING, PORT_L, PORT_D, ROOM_Z, HEART_L, ODO_L, ODO_W,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BACK GARDEN (local to HOME; shots 1-4, 6, 7). The lawn at groundY (a smooth floor: x -9..9, z -14..7). THE HOOK SPOT (bean: BEAN's
 *  soles; a low HEDGE across the back at hedgeZ, the DECKCHAIR is PROPS' at deck: keep its floor spot clear). THE WORKBENCH SPOT (crate:
 *  the upturned crate's floor centre, crateH its top; bean2 BEAN seated; bench: the low workbench's TOP centre at benchH (its top must be
 *  flat + clear: BEAN's foot + forearm + the tape case lie on it); shed: the garden shed's floor centre). THE FENCE SPOT (bean3; a sunny
 *  PLANK FENCE across at fenceZ with a painted HEIGHT CHART centred on chart (cm ticks + numbers every 10 cm, "50" / "100" / "150" big, a
 *  red marker band at 150-160; the chart's top <= 2.1 m so it never reaches the watermark corner in C3span/C3art); the tape SQUARE (props)
 *  stands at sq; the EASEL (props) at easel: keep it clear). THE HILL (hill: its summit, hillH tall, ~90 m away along sunBearing: a soft
 *  round painted hill + a few far trees; the low SUN sits just above its ridge in "gold" and sinks behind it in "dusk": THE TURN's cause).
 *  CAMERA SPACE (keep EMPTY of set geometry): z > 0.6 in front of each spot, out to z 7.5 at the fence spot (C3art) and x 2.0..4.0 /
 *  z 0.6..3.5 at the workbench (C2wide, C2foot); C4turn sits at (1.2, 1.05, 2.15) looking back-left INTO the sun. The WATERMARK corner
 *  (top-left of every framing) = calm sky / hedge top: no fence top, no chart numbers, no shed roof, no branches there. */
export const GARDEND = {
  groundY: GROUND_Y, bean: BEAN_L, hedgeZ: HEDGE_Z, deck: DECK_L, crate: CRATE_L, crateH: CRATE_H, bean2: BEAN2_L, bench: BENCH_L, benchH: BENCH_H,
  shed: SHED_L, bean3: BEAN3_L, fenceZ: FENCE_Z, chart: CHART_L, sq: SQ_L, easel: EASEL_L, hill: HILL_L, hillH: HILL_H, sunBearing: SUN_BEARING,
};
/** THE HEART ROOM (local to CHEST; shot 5): the PORTHOLE (port: centre, facing +z, portD across: the portal's inn face, a thick brass ring
 *  + rivets + glass glint, matching BEAN's drawn peek window), the room (floor at groundY, rib ARCHES overhead, the back wall at roomZ), the
 *  heart's STAGE under heart (cast draws the heart; keep it clear), the BEAT COUNTER's wall spot odo (body builds the counter, odoW wide).
 *  CAMERA SPACE: the portal corridor x -1..1, y 0.5..2.2, z > 3.2 EMPTY (the camera flies in through the porthole). */
export const CHESTD = { groundY: GROUND_Y, port: PORT_L, portD: PORT_D, roomZ: ROOM_Z, heart: HEART_L, odo: ODO_L, odoW: ODO_W };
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
/** 0 = the golden garden .. 1 = dusk (the sunset ramp gold -> dusk 595-625, eased exactly like world.lookAt; dusk + meme = 1) */
export const duskAt = (id: number, f: number) => {
  const s = SHOTS[id - 1];
  if (s.look === "dusk" || s.look === "meme") return 1;
  if (s.look !== "gold") return 0;
  let k = 0;
  for (const r of LOOK_RAMPS) if (r[1] === "dusk" && r[4] === s.place && r[2] >= s.a && r[2] < s.b && f >= r[2]) k = smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
  return k;
};

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
let GCAMS: CS[] | null = null;
/** true when a sphere (world centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a
 *  margin) of any garden camera: dressing there is dropped (QA: the corner stays plain sky / hedge) */
export const inWatermark = (c: THREE.Vector3, rad: number) => {
  GCAMS ??= camSamples([1, 2, 3, 4, 6, 7]);
  const d = new THREE.Vector3();
  for (const C of GCAMS) {
    d.copy(c).sub(C.p);
    const z = d.dot(C.f);
    if (z < 0.3) continue;
    const x = d.dot(C.r) / (z * C.th), y = d.dot(C.u) / (z * C.tv), rx = rad / (z * C.th), ry = rad / (z * C.tv);
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};
/** C4turn's view INTO the sun (shot 4 until the glide to the fist): dressing within ~6.5 deg of the sun's bearing that pokes more than
 *  1.6 deg above the lens (closer than 80 m) is dropped: nothing may hide the sunset but THE HILL. */
let TCAMS: CS[] | null = null;
export const blocksSunset = (c: THREE.Vector3, rad: number, top: number) => {
  TCAMS ??= camSamples([4], 6).slice(0, 15);
  const sb = THREE.MathUtils.degToRad(SUN_BEARING);
  for (const C of TCAMS) {
    const dx = c.x - C.p.x, dz = c.z - C.p.z, dist = Math.hypot(dx, dz);
    if (dist < 0.4 || dist > 80) continue;
    let db = Math.atan2(dz, dx) - sb; while (db > Math.PI) db -= 2 * Math.PI; while (db < -Math.PI) db += 2 * Math.PI;
    if (Math.abs(db) - Math.atan(rad / dist) > THREE.MathUtils.degToRad(6.5)) continue;
    if (Math.atan2(top - C.p.y, dist) > THREE.MathUtils.degToRad(1.6)) return true;
  }
  return false;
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
