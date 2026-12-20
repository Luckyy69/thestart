// OWNER: agent a (sets). "Tripback": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_road never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a contract
// point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, ROAD_W, LANE, ROAD_S0, ROAD_S1, HOME_C, HOME_R, DRIVE_C, DRIVE_R,
  MAILBOX_P, PARK_P, BEND_S, ROCK_S, UTURN_S, ROCK_R, WINDMILL_C, WINDMILL_SAIL, SUN_DIST, SUN_R_DEG, sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to FARM = the origin) ----------------
/** THE COUNTRY ROAD (every shot). Yours: a WINDING two-lane country road (story roadPt(s) / roadYaw(s) / roadSamples(): width roadW, BEAN keeps
 *  to the right lane at +-lane from the centre line) of warm dusty tarmac with soft round-edged verges (no lines, no posts, no signs, NOTHING
 *  on poles) through ROLLING HILLS of LAVENDER ROWS (curved purple rows following the hills) + SUNFLOWER FIELDS (round yellow heads, all
 *  facing the low sun), soft grass verges with round flower clumps; HOME (homeC / homeR: a ROUND FARMHOUSE (round walls, a fat round
 *  thatched dome roof, round windows that glow warm in the cloud light, a round door) beside its ROUND GRAVEL DRIVEWAY (driveC / driveR:
 *  the car loops through it at 498-516 and parks at park)); THE WINDMILL (windmill: a round stone tower on the hill, 4 sails of length
 *  windmillSail with ROUND tips, turning story windmillAt(t)); the far hills in layers toward the WEST where THE SUN DISC sits low (sun =
 *  sunDiscPt(), radius sunRDeg deg at sunDist m: big + soft, warm white-gold, with a halo) and THE CLOUD (story cloudPt(t) / cloudAt(t): ONE
 *  fat round cumulus that drifts OVER the disc 236-252 (its edge lit gold, then the disc hidden) and drifts OFF 492-510 (cloudAt.k)); the
 *  fields cool to BLUE-VIOLET under the cloud (story dusk(t) / duskRigAt). The turnaround places: THE ARROW ROCK at rock (props' rock, a
 *  round boulder radius rockR; the car loops round it in shot 2) + the round lay-by at uturn (the car turns at 399-423). The SKY is world's
 *  dome (looks.ts colours).
 *  Keep clear: the ROAD itself (props + dressing stay >= roadW/2 + 0.6 off the centre line), every camera (riding cameras follow the car:
 *  test with inWatermark / camAt), the watermark corner (inWatermark: plain sky / soft hills only). Loop-safe idles only (cyc()).
 *  Built in sets_road.ts (+ sets_tbfield / sets_tbhome / sets_tbsky). */
export const ROADD = {
  groundY: GROUND_Y, roadW: ROAD_W, lane: LANE, s0: ROAD_S0, s1: ROAD_S1, homeC: HOME_C, homeR: HOME_R, driveC: DRIVE_C, driveR: DRIVE_R,
  mailbox: MAILBOX_P, park: PARK_P, bendS: BEND_S, rockS: ROCK_S, uturnS: UTURN_S, rockR: ROCK_R, windmill: WINDMILL_C, windmillSail: WINDMILL_SAIL,
  sun: sunDiscPt(), sunDist: SUN_DIST, sunRDeg: SUN_R_DEG, keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all five shots are THE ROAD) */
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
/** THE ROAD's cloud amount (0 = "golden" .. 1 = "cloud"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, cloud: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
