// OWNER: agent a (sets). "Happytears": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_yard never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a contract
// point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, GRASS_HW, FENCE_Z, FENCE_X, FENCE_H, KENNEL_C, KENNEL_R, KENNEL_H,
  TREE_C, TREE_CANOPY_Y, TREE_R, TRUNK_R, BUNT_A, BUNT_B, BUNT_SAG, BULBS, BULB_R, BOWL_C, BOWL_R, BALLS, BEAN_SPOT, PAL_SPOT, sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to YARD) ----------------
/** THE SHELTER YARD (local to YARD; every shot). Yours: an animal-shelter play yard at GOLDEN HOUR, looking toward -z (toward the low sun):
 *  THE GRASS (groundY, out to grassHW: soft sunlit lawn, a worn patch around the spots, tiny round daisies; never noisy); THE FENCE (a low
 *  ROUND-TOPPED plank fence at fenceZ, x -fenceX .. fenceX, fenceH tall, a gate); THE KENNEL (kennel / kennelR / kennelH: a ROUND barrel kennel
 *  with a SCALLOPED red roof + a round door hole facing +z, a painted name plate with NO words, a paw print); THE TREE (tree / treeCanopyY /
 *  treeR / trunkR: a fat round trunk + a canopy of ROUND leaf balls; THE SUN SINKS BEHIND THE CANOPY 270-292 (sunDipAt): the canopy must
 *  OCCLUDE the sun disc cleanly, leaves rimmed gold); THE BUNTING (buntA .. buntB, sag buntSag: a string from the kennel roof to a tree branch
 *  with alternating TRIANGLE flags (flagA..flagD) and THE BULBS (bulbs: centres, radius bulbR: ROUND bulbs on short sockets: pale OFF -> warm
 *  glowing ON per bulb (story bulbOn(t, i)): they POP ON one by one 270-286 after PAL's clap (THE TURN's cause) and OFF 676-688 (THE LOOP);
 *  their glow + pools are lightfx's)); BEYOND: soft round hedges + rolling hills, THE SUN DISC (story sunDiscPt(t)); DUSK (story dusk(t)): the
 *  sky + hills cool to a bright violet-blue (hillDusk / endSkyDusk), the bulbs carry the warmth. The SKY is world's dome (looks.ts colours).
 *  Keep clear: BEAN's spot (beanSpot), PAL's spot (pal), THE PUPPY's run lane (story PUP_START -> PUP_MID -> PUP_LEAP0: flat grass, no
 *  props), every camera, the watermark corner (inWatermark: plain sky / leaves only). Loop-safe idles only (cyc()). The water bowl + ball toys
 *  are props' (bowl / bowlR / balls). LEAD PLACEHOLDER: sets_yard.ts. */
export const YARDD = {
  groundY: GROUND_Y, grassHW: GRASS_HW, fenceZ: FENCE_Z, fenceX: FENCE_X, fenceH: FENCE_H, kennel: KENNEL_C, kennelR: KENNEL_R, kennelH: KENNEL_H,
  tree: TREE_C, treeCanopyY: TREE_CANOPY_Y, treeR: TREE_R, trunkR: TRUNK_R, buntA: BUNT_A, buntB: BUNT_B, buntSag: BUNT_SAG, bulbs: BULBS,
  bulbR: BULB_R, bowl: BOWL_C, bowlR: BOWL_R, balls: BALLS, beanSpot: BEAN_SPOT, pal: PAL_SPOT, sun: sunDiscPt(0), keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all five shots are THE YARD) */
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
/** THE YARD's dusk amount (0 = "golden" .. 1 = "dusk"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, dusk: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
