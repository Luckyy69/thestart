// OWNER: agent a (sets). "Slowtime": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_park never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a contract
// point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, LAWN_Y, LAWN_FLAT_R, PATH_W, PATH_PTS, BUSHES, BUSH_HIT, FLOWER_BEDS,
  POND_C, POND_R, TREES, PICNIC_C, PICNIC_R, BASKET_C, SKYLINE_Z, BEAN_SPOT, PAL_TOSS, PAL_NEAR, sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to PARK) ----------------
/** THE PARK MEADOW (local to PARK; every shot). Yours: a sunny CITY PARK at GOLDEN HOUR, looking toward -z (the low sun over the far skyline):
 *  THE LAWN (lawnY: a soft rolling green lawn, FLAT within lawnFlatR of BEAN / PAL / every camera, gentle round swells further out, soft
 *  mowing-stripe tint bands + grass-tuft speckle, never noisy); THE GRAVEL PATH (pathPts / pathW: a pale warm gravel ribbon curving behind the
 *  characters, soft edges); THE BUSHES (bushes: [x, z, r]: chunky ROUND leafy bushes (a cluster of round balls each); bushes[0] = THE BUSH
 *  the ball bonks into (bushHit): it squashes + jiggles on story bushWobble(t) and sheds a few round leaves (the leaf puffs are fx's)); THE
 *  FLOWER BEDS (beds: round raised beds of round blossoms: round dots on round leafy mounds, no stick stems); THE POND (pond / pondR: a round
 *  pond, a soft round stone rim, round lily pads + a few round pink lily flowers, a sky reflection, loop-safe ripples); THE TREES (trees: [x, z,
 *  crown r, trunk r]: big ROUND trees, fat cloud-ball crowns, THICK short trunks, far behind the characters (never near anyone's hip line on
 *  screen)); THE SKYLINE (skylineZ: soft rounded pastel city buildings far away: round-topped towers, domes, round windows, hazy; NO text,
 *  no logos, no antennas / poles); BEYOND: soft round clouds, THE SUN DISC (story sunDiscPt: low over the skyline) + THE CLOUD (story cloudPt(t)
 *  / cloudAt(t): a big soft ROUND cumulus that drifts over the disc 259-274 (THE TURN's visible cause) with a bright SILVER RIM, and drifts off
 *  again 726-746 for THE LOOP). SHADE (story dusk(t)): the sun hidden, the park in soft cool BLUE shade (never dark; faces bright). The SKY
 *  is world's dome (looks.ts colours). Keep clear: BEAN's spot (beanSpot), PAL's spots (palToss, palNear), the ball's path (PAL's hand ->
 *  BEAN's face -> bushHit), every camera, the watermark corner (inWatermark: plain sky / far haze only). Loop-safe idles only (cyc()). The
 *  picnic blanket + basket are props' (picnic, basket). LEAD PLACEHOLDER: sets_park.ts. */
export const PARKD = {
  groundY: GROUND_Y, lawnY: LAWN_Y, lawnFlatR: LAWN_FLAT_R, pathW: PATH_W, pathPts: PATH_PTS, bushes: BUSHES, bushHit: BUSH_HIT, beds: FLOWER_BEDS,
  pond: POND_C, pondR: POND_R, trees: TREES, picnic: PICNIC_C, picnicR: PICNIC_R, basket: BASKET_C, skylineZ: SKYLINE_Z, beanSpot: BEAN_SPOT,
  palToss: PAL_TOSS, palNear: PAL_NEAR, sun: sunDiscPt(0), keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all four shots are THE PARK) */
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
/** THE PARK's shade amount (0 = "golden" .. 1 = "shade"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, shade: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
