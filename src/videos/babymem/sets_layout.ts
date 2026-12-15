// OWNER: agent a (sets). "Baby Memory": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, QPUFF_C, QPUFF_R, THOUGHT_C, THOUGHT_R, ROW_X, ROW_Z, BORDER_Z, HEDGE_Z, SHED_C, TREE_C,
  LANE_PATH, LANE_W, AGE_SIGNS, AGE_BOARD_Y, AGE_BOARD_W, AGE_BOARD_H, FOG_Z0, FOG_Z1, FIRST_GLOW_C, CAKE_C, CAKE_R,
  NU_X0, NU_X1, NU_BACK_Z, NU_FRONT_Z, NU_CEIL, WINDOW_C, WINDOW_W, WINDOW_H, MAT_C, MAT_R, BABY_L, BLOCKS_C, DUCK_C, PUPPY_L, CABINET_C, CAB_W,
  CAB_H, CAB_D, MEM_BOARD_C, DREAM_C, CRIB_C,
  LB_X0, LB_X1, LB_BACK_Z, LB_FRONT_Z, LB_CEIL, SHELF_X, SHELF_W, SHELF_H, SHELF_D, SHELF_Z, SHELF_ROWS, SHELF_Y0, SHELF_ROW_H, CENTER_PLATE_C,
  CENTER_PLATE_W, CENTER_PLATE_H, WORKLAMPS, WORKLAMP_Y, UC_C, UC_W, UC_H, UC_Y, NIGHTLIGHT_C, WORKER_Z, CELL_BOX,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE GARDEN (local to GARDEN; shots 1 + 5). Yours: a BACK GARDEN at GOLDEN HOUR that reaches a far horizon (never a floating box set):
 *  a lush painted LAWN (soft AO, clover + daisy dots, long sun shadows), a curved FLOWER BORDER behind BEAN (border z: peach / coral /
 *  lilac / butter-yellow blooms, round + soft, never spiky), a low clipped HEDGE further back (hedge z), a sage-green garden SHED (shed) +
 *  a big round APPLE TREE (tree) screen-left (its canopy NEVER in the watermark corner), the far tree line + soft hills, a peach-to-lilac
 *  sky with a few soft clouds. THE LOW SUN at sunBearing (world draws THE SUN DISC: keep that sky patch open for C5photo). Keep clear:
 *  BEAN (0.6 m round bean / beanHead, incl. the polaroid at his chest screen-right, the "HUH?" palm, the FOLLOW board SCREEN-LEFT of his
 *  head), THE "?" PUFF + THE STATIC BUBBLE (qpuff / thought + 0.15 m: plain sky / hedge top behind them), THE SHRUG ROW (row x, rowZ:
 *  0.5 m round each), the hook band in C1hook (top 12-37 %: only soft sky / the hedge top behind the letters), the watermark corner (top-left
 *  of C1hook, C1row, C5photo + the glides). Loop-safe idles only (cyc()): flower sway, leaf flutter, a far bird (never lined up on a head). */
export const GARDEND = {
  groundY: GROUND_Y, bean: BEAN_L, beanHead: BEAN_HEAD, qpuff: QPUFF_C, qpuffR: QPUFF_R, thought: THOUGHT_C, thoughtR: THOUGHT_R, rowX: ROW_X, rowZ: ROW_Z,
  borderZ: BORDER_Z, hedgeZ: HEDGE_Z, shed: SHED_C, tree: TREE_C, sunBearing: SUN_BEARING.garden,
};
/** MEMORY LANE (local to LANE; shot 2). Yours: a WINDING GRAVEL GARDEN PATH (path: the centre line, pathW wide) between low LAVENDER edges
 *  (soft, round clumps), lawn either side, low hedges + a few round trees, the path receding to far trees + soft hills under a golden sky
 *  with THE LOW SUN AHEAD (sunBearing: keep its sky patch open in C2age3, beside (never behind) the AGE 3 sign). Keep clear: the four
 *  signposts (signs: post feet; boards at boardY, boardW x boardH: body's) + 0.3 m, the cake bubble (cake, cakeR + 0.15 m: sky behind it),
 *  the camera's glide corridor (the path's right half, 180-200), the watermark corner (C2fog, C2age3 + the glide). The FOG BANK (fogZ0..fogZ1)
 *  + the first-memory GLOW (firstGlow) are your lightfx (LaneFx). */
export const LANED = {
  groundY: GROUND_Y, path: LANE_PATH, pathW: LANE_W, signs: AGE_SIGNS, boardY: AGE_BOARD_Y, boardW: AGE_BOARD_W, boardH: AGE_BOARD_H,
  fogZ0: FOG_Z0, fogZ1: FOG_Z1, firstGlow: FIRST_GLOW_C, cake: CAKE_C, cakeR: CAKE_R, sunBearing: SUN_BEARING.lane,
};
/** THE NURSERY (local to NURSERY; shot 3). Yours: a COSY SUNNY NURSERY (a closed room: x0..x1, backZ, a front wall frontZ behind every
 *  camera, ceil): warm cream walls with a pastel STAR FRIEZE, a honey wood floor (soft AO), a soft skirting, rounded corners, THE WINDOW on
 *  the back wall (window, windowW x windowH: a white frame + sill, soft curtains tied back (short, never hanging tubes), outside: the
 *  golden garden + THE LOW SUN DISC painted in its sky: the room's visible source). Keep clear: the PLAYMAT (mat, matR: body's), baby BEAN (baby + 0.5 m), the blocks / duck / puppy spots, THE CABINET + board (cabinet, cabW x cabH x cabD, memBoard:
 *  body's), the dream bubble (dream + 0.3 m), the crib spot (crib: props'), the watermark corner (C3mat + the push). */
export const NURSERYD = {
  groundY: GROUND_Y, x0: NU_X0, x1: NU_X1, backZ: NU_BACK_Z, frontZ: NU_FRONT_Z, ceil: NU_CEIL, wallT: WALL_T, window: WINDOW_C, windowW: WINDOW_W,
  windowH: WINDOW_H, mat: MAT_C, matR: MAT_R, baby: BABY_L, blocks: BLOCKS_C, duck: DUCK_C, puppy: PUPPY_L, cabinet: CABINET_C, cabW: CAB_W, cabH: CAB_H,
  cabD: CAB_D, memBoard: MEM_BOARD_C, dream: DREAM_C, crib: CRIB_C, sunBearing: SUN_BEARING.nursery,
};
/** THE MEMORY LIBRARY (local to LIBRARY; shot 4). Yours: a COSY ROUND LIBRARY (a closed room: x0..x1, backZ, a front wall frontZ behind
 *  every camera, ceil; the back corners rounded): lilac plaster walls with cream trim, a warm wood floor + a big soft round RUG, a deep-lilac
 *  DOME ceiling with painted gold stars (NO brain folds, NO anatomy), and THE THREE SHELF CARCASSES (shelfX centres, shelfW x shelfH x
 *  shelfD, front face at shelfZ, shelfRows boards from shelfY0 every shelfRowH: warm wood, rounded tops; the FOLDERS + POLAROIDS on them,
 *  their slide + blanking are body's: leave the rows EMPTY). Keep clear: THE "MEMORY CENTER" plate (centerPlate: body's), the work-lamp
 *  tripods (worklamps, lamp heads at worklampY: body's), the UC sign (uc: body's), the night-light table (nightLight: body's), the workers'
 *  line (workerZ), the cell volume (cellBox: body's pops), the bot's sweep in front of the middle unit, the watermark corner (C4lib, C4center +
 *  the glide). */
export const LIBRARYD = {
  groundY: GROUND_Y, x0: LB_X0, x1: LB_X1, backZ: LB_BACK_Z, frontZ: LB_FRONT_Z, ceil: LB_CEIL, wallT: WALL_T, shelfX: SHELF_X, shelfW: SHELF_W,
  shelfH: SHELF_H, shelfD: SHELF_D, shelfZ: SHELF_Z, shelfRows: SHELF_ROWS, shelfY0: SHELF_Y0, shelfRowH: SHELF_ROW_H, centerPlate: CENTER_PLATE_C,
  centerPlateW: CENTER_PLATE_W, centerPlateH: CENTER_PLATE_H, worklamps: WORKLAMPS, worklampY: WORKLAMP_Y, uc: UC_C, ucW: UC_W, ucH: UC_H, ucY: UC_Y,
  nightLight: NIGHTLIGHT_C, workerZ: WORKER_Z, cellBox: CELL_BOX, sunBearing: SUN_BEARING.library,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is THE WORK-LAMPS snapping on) */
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
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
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
/** the garden shots' watermark test (1, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 5], c, rad);
/** per-place watermark tests (2 lane, 3 nursery, 4 library) */
export const inWatermarkLane = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
export const inWatermarkNursery = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad);
export const inWatermarkLibrary = (c: THREE.Vector3, rad: number) => inWatermarkOf([4], c, rad);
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
