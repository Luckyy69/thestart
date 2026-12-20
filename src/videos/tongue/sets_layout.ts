// OWNER: agent a (sets). "Tongue": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_shop never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BACK_Z, FRONT_Z, LEFT_X, RIGHT_X, CEIL_Y, WIN_X, WIN_W, WIN_SILL,
  WIN_SPRING, WIN_TOP, SHELF_D, SHELF_H, LADDER_X, LOWCASE_X0, LOWCASE_X1, LOWCASE_Z0, LOWCASE_H, ROSE_PT, ROOF_Z, ROOF_EL, SKY_Z, SUN_EYE,
  LAMPS, LAMP_R, RUG_C, RUG_R, CHAIR_C, PLANT_C, CAT_PT, BEAN_SEAT, PAL_STAND, sunDiscPt,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to SHOP) ----------------
/** THE BOOKSHOP READING NOOK (local to SHOP; every shot). Yours: a cozy old bookshop corner at late afternoon, looking toward -z (the back
 *  wall + THE WINDOW): THE FLOOR (warm worn wooden boards at groundY, backZ .. frontZ behind every camera); THE BACK WALL (warm plaster, z
 *  backZ, leftX .. rightX, up to ceilY) with THE ROUND-ARCHED WINDOW (centre winX, winW wide, sill winSill (a deep wooden sill), straight jambs
 *  to winSpring, a semicircular arch to winTop; a chunky cream wooden frame + a few FAT rounded glazing bars; the glass clear: we see OUT);
 *  TALL SHELVES (shelfD deep, to shelfH) either side of the window + along the whole LEFT WALL (leftX), crammed with CHUNKY ROUND-CORNERED
 *  BOOKS (rounded boxes, warm mixed colours, a few leaning / stacked, spines BLANK or with simple stripes / dots: NO text, no letters, no
 *  logos), a few round knick-knacks (a round globe on a fat round base, a round clock face without numerals, a round jar); THE ROLLING LADDER
 *  (chunky ROUND rails + round rungs, its top hooked on a fat round rail along the shelf top, leaning at ladderX on the back-left shelves: far
 *  from every character, never near anyone's hips on screen); THE LOW BOOKCASE (screen-right, chest-high: lowX0 .. lowX1, lowZ0 .. backZ, top
 *  at lowH: THE READING LAMP stands on it (props)); THE CEILING (ceilY: two warm wooden beams + a ROUND plaster CEILING ROSE at rose; the
 *  pendants are props'); OUTSIDE THE WINDOW: THE ROOFTOPS of the old town (two or three layered painted rooflines from roofZ back: warm
 *  terracotta + slate roofs, FAT ROUND chimney pots, a round dome, little windows that light warm at DUSK (story dusk(t))), the crest at
 *  roofEl deg above the horizontal as seen from sunEye, the sky (world's dome, looks.ts colours) and THE SUN DISC (story sunDiscPt(t), on the
 *  sky plane skyZ: a camera-facing painted disc, hot cream core + a crisp warm rim, just over the roof crest; it SLIDES DOWN BEHIND THE CREST
 *  375-392 (sunDipAt: the crest must OCCLUDE it cleanly, by depth) and climbs back 662-680). Keep clear: THE ARMCHAIR + THE RUG + THE PLANT
 *  (props': chair / rug / plant), BEAN (beanSeat), PAL (palStand) + a clear gap round him, THE LAMPS (lamps: props), THE CAT (cat: props),
 *  every camera, the watermark corner (inWatermark: plain shelves / plain wall only). Loop-safe idles only (cyc()).
 *  LEAD PLACEHOLDER: sets_shop.ts. */
export const SHOPD = {
  groundY: GROUND_Y, backZ: BACK_Z, frontZ: FRONT_Z, leftX: LEFT_X, rightX: RIGHT_X, ceilY: CEIL_Y, winX: WIN_X, winW: WIN_W, winSill: WIN_SILL,
  winSpring: WIN_SPRING, winTop: WIN_TOP, shelfD: SHELF_D, shelfH: SHELF_H, ladderX: LADDER_X, lowX0: LOWCASE_X0, lowX1: LOWCASE_X1,
  lowZ0: LOWCASE_Z0, lowH: LOWCASE_H, rose: ROSE_PT, roofZ: ROOF_Z, roofEl: ROOF_EL, skyZ: SKY_Z, sunEye: SUN_EYE, lamps: LAMPS, lampR: LAMP_R,
  rug: RUG_C, rugR: RUG_R, chair: CHAIR_C, plant: PLANT_C, cat: CAT_PT, beanSeat: BEAN_SEAT, palStand: PAL_STAND, sun: sunDiscPt(0),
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
/** every shot's watermark test (all four shots are THE BOOKSHOP) */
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
/** THE BOOKSHOP's dusk amount (0 = "golden" .. 1 = "dusk"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, dusk: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
