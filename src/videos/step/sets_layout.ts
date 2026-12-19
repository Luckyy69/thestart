// OWNER: agent a (sets). "Step": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place module (kept here so sets_stairs never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a contract
// point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, RISE, TREAD, STAIR_N, SP_X0, SP_X1, SP_FRONT_Z, SP_END_Z, HOUSE_X,
  WALL_X0, WALL_X1, WALL_H, SEA_Y, RIDGE_Z, RIDGE_EL, LANTERNS, LANTERN_R, BEAN_TOP, BEAN_WALL, BEAN_MEME, GHOST_C, GHOST_W, PAL_SEAT, sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to STAIRS) ----------------
/** THE STAIRWAY (local to STAIRS; every shot). Yours: a hillside-town OUTDOOR stone stairway at golden hour, looking toward -z (DOWN the
 *  stairs to the sea + the low sun): THE TOP LANDING (warm stone paving at groundY, z 0 .. frontZ behind every camera); THE STEPS (story
 *  floorY: step i's top at -i x rise, tread depth tread, x0 .. x1: WIDE SHALLOW worn stone treads with rounded nosings, a sunlit lip on each
 *  nosing, moss-free warm stone, a few flower pots (props')); THE HOUSE WALL (screen-left, inner face houseX, stepping down with the stairs:
 *  pastel plaster house fronts, doorways with round knobs, shutters, flower boxes, bougainvillea as round leaf + bloom clusters; THE LANTERNS
 *  (lanterns: glass-globe centres, radius lanternR) = wall-mounted ROUND lanterns on short wall brackets (no poles, no chains, no cables): pale
 *  glass OFF -> warm glowing ON per lantern (story lanternOn(t, i)): they POP ON one by one 293-309 (THE TURN's cause) and OFF 616-626 (THE
 *  LOOP); their glow + pools are lightfx's); THE PARAPET (screen-right, wallX0 .. wallX1, top wallH above the floor, stepping down with the
 *  stairs: chunky stone blocks with a smooth wallTop coping; chest-high on BEAN; PAL sits on it at pal); BEYOND: the drop to the terraced roofs
 *  of the town (round trees, fat round chimney pots only), THE SEA (seaY, to the horizon: sparkles toward the sun), the hill RIDGE (ridgeZ: a
 *  soft layered headland whose crest sits ridgeEl deg above the horizontal near the sun's bearing) and THE SUN DISC (story sunDiscPt(t): just
 *  over the crest; it SINKS behind the crest 286-300 (sunDipAt) and climbs back 620-638: the crest must OCCLUDE it cleanly; DUSK (story
 *  dusk(t)): the sea + sky + ridge cool to a bright BLUE, the town windows light warm (litWin)). The SKY is world's dome (looks.ts colours).
 *  Keep clear: BEAN's spots (beanTop / beanWall / beanMeme), THE GHOST STEP (ghost / ghostW: fx draws it ON the landing; keep that paving
 *  plain), PAL (pal), every camera, the watermark corner (inWatermark: plain sky / a plain house wall only). Loop-safe idles only (cyc()).
 *  LEAD PLACEHOLDER: sets_stairs.ts. */
export const STAIRSD = {
  groundY: GROUND_Y, rise: RISE, tread: TREAD, stairN: STAIR_N, x0: SP_X0, x1: SP_X1, frontZ: SP_FRONT_Z, endZ: SP_END_Z, houseX: HOUSE_X,
  wallX0: WALL_X0, wallX1: WALL_X1, wallH: WALL_H, seaY: SEA_Y, ridgeZ: RIDGE_Z, ridgeEl: RIDGE_EL, lanterns: LANTERNS, lanternR: LANTERN_R,
  beanTop: BEAN_TOP, beanWall: BEAN_WALL, beanMeme: BEAN_MEME, ghost: GHOST_C, ghostW: GHOST_W, pal: PAL_SEAT, sun: sunDiscPt(0),
  keyBearing: SUN_BEARING.sun,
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

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4, still = false): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      if (still) { const n = camAt(id, Math.min(f + 1, s.b - 0.01)); if (Math.hypot(n.pos[0] - c.pos[0], n.pos[1] - c.pos[1], n.pos[2] - c.pos[2]) > 0.002) continue; }
      const r0 = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u0 = new THREE.Vector3().crossVectors(r0, fw);
      const cr = Math.cos(c.roll), sr = Math.sin(c.roll);
      const r = r0.clone().multiplyScalar(cr).addScaledVector(u0, sr), u = u0.clone().multiplyScalar(cr).addScaledVector(r0, -sr);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still) true when a sphere (WORLD centre c, radius rad) would show inside THE
 *  WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin) of any camera of the shots `ids`: dressing there is dropped */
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
/** every shot's watermark test (all five shots are THE STAIRWAY) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 3, 4, 5], c, rad);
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
/** THE STAIRWAY's dusk amount (0 = "golden" .. 1 = "dusk"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, dusk: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
