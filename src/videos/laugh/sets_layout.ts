// OWNER: agent a (sets). "Laugh": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_park never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, PK_X0, PK_X1, PK_HEDGE_Z, PK_FRONT_Z, PK_HILL_Z, PK_CREST_EL,
  BENCH_C, BENCH_W, BENCH_D, BLANKET_C, BLANKET_W, BLANKET_D, POUF_BEAN, POUF_PAL, POUF_PIP, POUF_R, BUSH_C, BUSH_R, BUSH_H, SCI_A, SCI_B,
  FOLLOW_C, FOLLOW_W, FOLLOW_H, PK_DISC_EL, CLOUD_DB, CLOUD_EL, CLOUD_R,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to PARK) ----------------
/** THE PARK (local to PARK; every shot). Yours: the OPEN cartoon park's SHELL (looking toward -z): a soft LAWN (x0..x1, from the far hedges
 *  hedgeZ to well behind every camera frontZ: painted grass, soft mowing stripes, clover + tiny daisies; never a hard edge in frame), a soft
 *  curving sandy PATH crossing the lawn behind the bench (never under a face), low round HEDGES + flower bushes along hedgeZ, a few big
 *  ROUND TREES (chunky trunks, lumpy round canopies with a backlit rim) screen-left + far right (never behind a face from the story cameras),
 *  THE ROUND BUSH (bush, radius bushR, top bushH: a big lumpy round shrub with soft leaf clumps + a few pink berries, behind the blanket
 *  screen-right; the two scientists hide BEHIND it at sciA / sciB: keep its top lumpy + round so their heads + headphones peek over it), a
 *  meadow beyond the hedges with low swells + distant round trees, rolling HILLS on the horizon (hillZ and beyond: their crest at the sun's
 *  bearing ~crestEl deg over the lens horizon), THE SUN DISC (a camera-facing card at the sun's bearing, discEl over the horizon: hot cream
 *  core, crisp warm rim, soft halo; dimmed by sunAt.glow under the cloud) and THE CLOUD (one big soft ROUND cartoon cumulus: 6-9 round puffs,
 *  cream-white tops, a lilac underside, a GOLD RIM where the sun is behind it; parked cloudDB deg of bearing screen-RIGHT of the sun at
 *  cloudEl (frame 0), drifting LEFT over the disc on cloudAt.x (171-191) and back (662-680); it must fully hide the disc at cover 1). The sky
 *  is world's dome (looks). Keep clear: THE BENCH + THE BLANKET + THE POUFS + the basket (props'), the characters (cast's: every head 0.6 m
 *  round, the scientists behind the bush), the FOLLOW board (follow), every camera, the watermark corner (inWatermark: plain sky / canopy
 *  only). Loop-safe idles only (cyc()). LEAD PLACEHOLDER: sets_park.ts. */
export const PARKD = {
  groundY: GROUND_Y, x0: PK_X0, x1: PK_X1, hedgeZ: PK_HEDGE_Z, frontZ: PK_FRONT_Z, hillZ: PK_HILL_Z, crestEl: PK_CREST_EL,
  bench: BENCH_C, benchW: BENCH_W, benchD: BENCH_D, blanket: BLANKET_C, blanketW: BLANKET_W, blanketD: BLANKET_D,
  poufs: [POUF_BEAN, POUF_PAL, POUF_PIP] as V3[], poufR: POUF_R, bush: BUSH_C, bushR: BUSH_R, bushH: BUSH_H, sciA: SCI_A, sciB: SCI_B,
  follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H, sunBearing: SUN_BEARING.sun, discEl: PK_DISC_EL, cloudDB: CLOUD_DB, cloudEl: CLOUD_EL,
  cloudR: CLOUD_R,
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
const SHADE_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, shade: { d: 1 } };
export const shadeAt = (id: number, f: number) => rigAt(SHADE_RIG, id, f).d;
