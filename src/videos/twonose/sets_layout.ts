// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BEAN_L, HEDGE_Z, DECK_L, CRATE_L, CRATE_H, BEAN2_L, BENCH_L, BENCH_H,
  SHED_L, BEAN3_L, FENCE_Z, CHART_L, SQ_L, EASEL_L, HILL_L, HILL_H, SUN_BEARING, CROSS_L, NOSE_L, HQ_BACK_Z, HQ_HW, HQ_CEIL, MAP_L, MAP_W,
  MAP_H, MAPPER_L, DESK_L, DESK_H, REPORT_L, TUBE_L, STOA_COL_Z, STOA_COLS, COL_H, STOA_SUN_BEARING, STOA_EL0, STOA_EL1, PHIL_L,
  PHIL_SEAT_L, TORCH_L, SCROLL_L, BOOTH_BEAN_L, BOOTH_BACK_Z, BOOTH_HW, PLACARD_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BACK GARDEN (local to HOME; shots 1, 2, 5, 8) = the ruler garden (sets_garden.ts, inherited). THE HOOK SPOT (bean: BEAN's soles; a
 *  low HEDGE across the back at hedgeZ; the deckchair spot deck: optional dressing, keep it clear of his jazz hands + the FOLLOW sign).
 *  The INSERTS: cross (his raised right palm in C2cross) + nose (his nose tip in C2rub): what sits BEHIND them (the hedge top + calm sky)
 *  is the insert's whole background: calm, sharp, no busy flowers or branches. The far round HILL on sunBearing (dressing). The ruler's
 *  workbench (crate, bench, shed) + fence (bean3, fence, chart) spots are out of every twonose camera: drop them if they cost nothing to
 *  keep, or keep the shed as far dressing. CAMERA SPACE z > 0.3 in front of bean EMPTY (the inserts: 0.35-0.5 m from his hand + nose; C1hook
 *  / C8follow at z ~3.8). The WATERMARK corner (top-left of every framing) = calm sky / hedge top. */
export const GARDEND = {
  groundY: GROUND_Y, bean: BEAN_L, hedgeZ: HEDGE_Z, deck: DECK_L, cross: CROSS_L, nose: NOSE_L, crate: CRATE_L, crateH: CRATE_H, bean2: BEAN2_L,
  bench: BENCH_L, benchH: BENCH_H, shed: SHED_L, bean3: BEAN3_L, fenceZ: FENCE_Z, chart: CHART_L, sq: SQ_L, easel: EASEL_L, hill: HILL_L,
  hillH: HILL_H, sunBearing: SUN_BEARING,
};
/** BRAIN HQ (local to HQ; shots 3 + 7): a CLOSED map room: floor at groundY, back wall backZ, side walls +-hw, ceiling ceil. The FINGER MAP
 *  (body) hangs on the back wall at map (mapW x mapH: keep that wall patch flat + plain: a dark-navy panel with a brass frame is yours,
 *  the map drawing is body's); the MAP-READER stands at mapper (keep clear); the STAMP DESK (a slanted wooden lectern: yours) at desk,
 *  top deskH, its slanted top carrying the report at report (body); the pneumatic TUBE (a brass pipe from the ceiling ending in a mouth at
 *  tube: yours; the note popping out is body's). Dressing: warm desk lamps, filing cabinets, a rolled-map rack, a cosy rug (never in the
 *  watermark corner, never behind the pins). */
export const HQD = { groundY: GROUND_Y, backZ: HQ_BACK_Z, hw: HQ_HW, ceil: HQ_CEIL, map: MAP_L, mapW: MAP_W, mapH: MAP_H, mapper: MAPPER_L, desk: DESK_L, deskH: DESK_H, report: REPORT_L, tube: TUBE_L };
/** THE STOA (local to STOA; shot 4): the stone floor at groundY; the FRONT ROW of columns at colZ (x = cols, colH tall, + an architrave and
 *  a roof edge); behind the camera side a back wall (only seen in C4phil's edges); OUTSIDE: steps down to a terrace, cypress trees, a far
 *  RIDGE of hills + the sea / sky on sunBearing (-z). The low SUN (sets_stoa's own disc, stoaSunAt) sits on the ridge's SADDLE at sunBearing and SINKS
 *  BEHIND THE RIDGE over the ramp (el0 -> el1): the ridge silhouette OCCLUDES the disc (it never just fades or pops). The bearing is
 *  straight -z, so the disc sits at the CAMERA's x: C4stoa stands in a column gap (x ~0.6) to put it between two columns. The philosopher's
 *  stone BENCH (seat at philSeat; his soles phil); the bronze TORCH bracket on the column screen-left of him, its flame at torch (lightfx
 *  draws the flame glow + flare); the scroll stand is props' (scroll). */
export const STOAD = { groundY: GROUND_Y, colZ: STOA_COL_Z, cols: STOA_COLS, colH: COL_H, sunBearing: STOA_SUN_BEARING, el0: STOA_EL0, el1: STOA_EL1, phil: PHIL_L, philSeat: PHIL_SEAT_L, torch: TORCH_L, scroll: SCROLL_L };
/** THE PHOTO BOOTH (local to BOOTH; shot 6): BEAN's soles bean; a plain pale-blue BACKDROP at backZ filling the C6meme frame edge to edge
 *  (a soft radial vignette, a few faint height-free "booth" marks at most: NO height chart, NO text), side walls at +-hw, a curtain edge.
 *  The placard is cast's (held). */
export const BOOTHD = { groundY: GROUND_Y, bean: BOOTH_BEAN_L, backZ: BOOTH_BACK_Z, hw: BOOTH_HW, placard: PLACARD_L };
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
/** 0 = the golden garden .. 1 = dusk (KNOW IT, shot 5, is dusk; every other garden shot is gold) */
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
  GCAMS ??= camSamples([1, 2, 5, 8]);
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
  TCAMS ??= [];   // (twonose) no garden sunset camera: nothing is dropped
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
