// OWNER: agent a (sets). "Bones": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, BUDDY_L, BUDDY_HEAD, PLANTER_C, PLANTER_W, PLANTER_D, PLANTER_H, PUFF_C, PUFF_R, FOLLOW_C, FOLLOW_W, FOLLOW_H, TREE_C,
  ROCK_PLINTH_C, BRICK_PLINTH_C, PLINTH_W, PLINTH_D, PLINTH_H,
  BN_X0, BN_X1, BN_BACK_Z, BN_FRONT_Z, BN_CEIL, BRICK_W, BRICK_H, OLD_WALL_C, NEW_WALL_C, OLD_WALL_W, OLD_WALL_D, OLD_WALL_H, PALLET_C, PALLET_H,
  MUNCH_L, BUILD_L, SUNWIN_C, SUNWIN_R, WORK_LAMPS, PLAN_C, PLAN_W, PLAN_H, YEARS_C, YEARS_W, YEARS_H, XRAY_C, XRAY_W, XRAY_H, FLOOD_C,
  FLOOD_HEAD_Y, CHIEF_L,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PARK (local to PARK; shots 1 + 4). Yours: a golden-hour park LAWN that reaches a far horizon (never a floating box set): lush painted
 *  grass (soft AO, clover + daisy dots, long sun shadows), THE SHADE TREE screen-left behind BEAN + the buddy (tree: a big round painted
 *  canopy, warm rim on its sun side, blue shade under it), far trees + bushes, soft far HILLS + a little far town (warm roofs, NO text), a
 *  peach-to-lilac sky with a few soft clouds; THE LOW SUN at sunBearing (world draws THE SUN DISC: C1hook low SCREEN-RIGHT above the far
 *  hills). The top band (the hook text 12-31 %) shows calm sky in C1hook (no busy edges behind the letters); the watermark corner plain sky.
 *  Keep clear: BEAN (0.6 m round his soles + head), THE BONE BUDDY + THE PLANTER (buddy, planter, planterW x planterD x planterH: props'), THE
 *  "?" PUFF (puff, puffR + 0.15 m), the FOLLOW board (follow, followW x followH + 0.15 m: shot 4), THE EXHIBIT (rockPlinth, brickPlinth,
 *  plinthW x plinthD x plinthH: body's; keep 0.8 m round them clear + calm, plain lawn + far hills behind it in C1plinth). Loop-safe idles only
 *  (cyc()): grass sway, leaf flutter, far birds (never lined up on a head). */
export const PARKD = {
  groundY: GROUND_Y, bean: BEAN_L, beanHead: BEAN_HEAD, buddy: BUDDY_L, buddyHead: BUDDY_HEAD, planter: PLANTER_C, planterW: PLANTER_W, planterD: PLANTER_D,
  planterH: PLANTER_H, puff: PUFF_C, puffR: PUFF_R, follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H, tree: TREE_C,
  rockPlinth: ROCK_PLINTH_C, brickPlinth: BRICK_PLINTH_C, plinthW: PLINTH_W, plinthD: PLINTH_D, plinthH: PLINTH_H, sunBearing: SUN_BEARING.park,
};
/** THE BONE SITE (local to BONE; shots 2 + 3). Yours: the SHELL of a cosy cartoon BUILDING SITE INSIDE A BONE (a CLOSED vaulted room: x0..x1,
 *  backZ, a front wall frontZ behind every camera, vault top ceil): walls + a rounded VAULT built of HONEYCOMB BONE BRICKS (warm cream rounded
 *  blocks with round honey-coloured pores, chunky ink lines, soft AO in the joints: cute + cosy, NEVER anatomical, no marrow, no red, no
 *  blood vessels, no wet look), a few chunky honeycomb ARCHES / struts springing from the walls (rounded, short, wide: never thin sticks,
 *  never tubes), a warm sandy plank FLOOR with a few chalk marks (no text), THE ROUND SUN WINDOW's opening + a chunky round frame in the back
 *  wall (sunWin, sunWinR: the glass + the sky disc + the sun / moon inside are body's), the WORK LAMP fixtures on short wall brackets
 *  (workLamps: warm cages, visible light sources; their glow is lightfx's). THE PLAN CORNER on the LEFT side wall (shot 3): a plain smooth
 *  patch of wall behind the board (plan, planW x planH), the counter (years, yearsW x yearsH) and the poster (xray, xrayW x xrayH) (all
 *  body's): keep it calm. Keep clear: THE OLD + NEW WALLS (oldWall / newWall, oldWallW x oldWallD x oldWallH + the bricks stacked on top:
 *  body's), the pallet (pallet, palletH: props'), the crew (munch[], build[]: 0.6 m round each), the chiefs (chief.m / chief.b), the floodlight
 *  (flood, floodHeadY: body's), every camera (story CAMS: C2munch / C2build / C2site look toward -z; C3plan / C3years toward -x), the
 *  watermark corner. */
export const BONED = {
  groundY: GROUND_Y, x0: BN_X0, x1: BN_X1, backZ: BN_BACK_Z, frontZ: BN_FRONT_Z, ceil: BN_CEIL, wallT: WALL_T, brickW: BRICK_W, brickH: BRICK_H,
  oldWall: OLD_WALL_C, newWall: NEW_WALL_C, oldWallW: OLD_WALL_W, oldWallD: OLD_WALL_D, oldWallH: OLD_WALL_H, pallet: PALLET_C, palletH: PALLET_H,
  munch: MUNCH_L, build: BUILD_L, sunWin: SUNWIN_C, sunWinR: SUNWIN_R, workLamps: WORK_LAMPS, plan: PLAN_C, planW: PLAN_W, planH: PLAN_H,
  years: YEARS_C, yearsW: YEARS_W, yearsH: YEARS_H, xray: XRAY_C, xrayW: XRAY_W, xrayH: XRAY_H, flood: FLOOD_C, floodHeadY: FLOOD_HEAD_Y, chief: CHIEF_L,
  sunBearing: SUN_BEARING.site,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is THE PLAN CORNER's floodlight) */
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
      const r0 = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u0 = new THREE.Vector3().crossVectors(r0, fw);
      // the camera roll (camAt.roll: only the kicks in this short): the screen's right / up turn with it
      const cr = Math.cos(c.roll), sr = Math.sin(c.roll);
      const r = r0.clone().multiplyScalar(cr).addScaledVector(u0, sr), u = u0.clone().multiplyScalar(cr).addScaledVector(r0, -sr);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still: a glide sweeps every wall through the corner) true when a sphere (WORLD
 *  centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin) of any camera of the shots
 *  `ids`: dressing there is dropped (QA: the corner stays plain wall / ceiling) */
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
/** the park shots' watermark test (1, 4) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 4], c, rad);
/** the bone site's watermark test (2, 3) */
export const inWatermarkBone = (c: THREE.Vector3, rad: number) => inWatermarkOf([2, 3], c, rad);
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
