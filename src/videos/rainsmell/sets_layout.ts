// OWNER: agent a (sets). "Rainsmell": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_garden never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, SOIL_Y, SOIL_FLAT_R, BED_H, RAISED_BEDS, SHED_C, SHED_R, GREENHOUSE_C,
  GREENHOUSE_R, HILL_EDGE_Z, VILLAGE_C, STORM_Z, STORM_TOP_EL, STORM_W_DEG, BEAN_SPOT, PAL_NEAR, PAL_OUT, DIRT_SPOT, FIRST_DROPS, sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to GARDEN) ----------------
/** THE HILLSIDE VEGETABLE GARDEN (local to GARDEN; every shot). Yours: an allotment at GOLDEN HOUR with a storm approaching, looking toward -z
 *  (the low western sun + the valley below): THE SOIL (soilY: dry dusty warm-brown soil paths, FLAT within soilFlatR of BEAN / PAL / every
 *  camera, soft round clods + round pebbles, round grass tufts at the edges, never noisy; DAMP darker patches spreading with story rainAt(t)
 *  .damp); THE RAISED BEDS (beds: [x, z, w, d], bedH tall: chunky ROUNDED boxes of soft wooden planks (rounded corners + rounded plank tops,
 *  never thin rails, never posts sticking up), filled with crumbly dark soil; the crops in them are props'); THE SHED (shed / shedR: a small
 *  round-roofed (barrel vault) garden shed of soft planks, a ROUND window, a round-topped door; NO text, NOTHING leaning on it: no tools);
 *  THE GREENHOUSE (greenhouse / greenhouseR: a round glass DOME glinting in the low sun, soft rounded ribs (never sticks), a round door);
 *  THE HILLSIDE (hillEdgeZ: beyond it the ground rolls DOWN into a valley of rolling round hills, a little VILLAGE of rounded houses far below
 *  (village: round-roofed cottages, a round church dome, round trees; NO text, no poles, no wires), warm haze); BEYOND: THE SUN DISC (story
 *  sunDiscPt: low in the west) + THE STORM BANK (story stormAt(t) / stormSkyPt(dx, el) / stormPt(t): a HUGE round-billowed cloud wall on the
 *  plane stormZ filling the right of the sky (from its leading edge stormAt.edge deg right of the sun, ~stormWDeg wide, up to stormTopEl x (1
 *  + 0.25 rise) deg), deep blue-violet bellies, bright GOLD-lit billow edges toward the sun (stormAt.gold), soft round top towers, boiling
 *  slowly (stormAt.boil); it rolls in 100-140, SWALLOWS THE SUN 270-284 (sunCoverAt: a bright gold rim on its edge) and parts again 766-792 for
 *  THE LOOP; never black, never a flat grey sheet); THE RAIN (story rainAt(t).k: ROUND drops (teardrops), never streak lines, falling in a
 *  box round the characters + the camera's view, round splash rings on the soil + the bed planks; story dropsAt(t): THE FIRST DROPS (big round
 *  drops plopping into the dust round BEAN + PAL in C3turn (firstDrops) with a round splash crown + a soft round DUST PUFF each)); THE DUST
 *  PUFFS (story dustAt(t): soft round dust puffs drifting low across the dry soil in the breeze, a burst rolling across as the bank rolls in);
 *  THE WIND (story windAt(t): the grass tufts lean, loose round leaves tumble; the crops' sway is props'). RAIN LOOK (story dusk(t)): the sun
 *  hidden, the garden in a soft cool BLUE-VIOLET light (never dark; faces bright). The SKY is world's dome (looks.ts colours). Keep clear:
 *  BEAN's spot (beanSpot), PAL's spot + his exit lane (palNear -> palOut), the dirt spot (dirtSpot), every camera, the watermark corner
 *  (inWatermark: plain sky / far haze only). Loop-safe idles only (cyc()). LEAD PLACEHOLDER: sets_garden.ts. */
export const GARDEND = {
  groundY: GROUND_Y, soilY: SOIL_Y, soilFlatR: SOIL_FLAT_R, bedH: BED_H, beds: RAISED_BEDS, shed: SHED_C, shedR: SHED_R, greenhouse: GREENHOUSE_C,
  greenhouseR: GREENHOUSE_R, hillEdgeZ: HILL_EDGE_Z, village: VILLAGE_C, stormZ: STORM_Z, stormTopEl: STORM_TOP_EL, stormWDeg: STORM_W_DEG,
  beanSpot: BEAN_SPOT, palNear: PAL_NEAR, palOut: PAL_OUT, dirtSpot: DIRT_SPOT, firstDrops: FIRST_DROPS, sun: sunDiscPt(0), keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all four shots are THE GARDEN) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 3, 4], c, rad);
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
/** THE GARDEN's rain amount (0 = "golden" .. 1 = "rain"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, rain: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
