// OWNER: agent a (sets). "Contagious Itch": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  PATH_Z0, PATH_Z1, BENCH_A_C, BENCH_LEN, SEAT_Y, SEAT_D, ARMREST_Y, BACK_RAIL_Y, BACK_RAIL_Z, BEAN_SEAT, BEAN_HEAD_SIT, BEAN_CARD_Z, BRAIN_PERCH,
  BENCH_B_C, BENCH_B_YAW, STRANGER_SEAT, ROW_C, ROW_LEN, ROW_YAW, ROW_SEATS, PARK_LAMPS,
  BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, MONITOR_C, MONITOR_W, MONITOR_H, BOARD_C, BOARD_W, BOARD_H, CONSOLE_C, CONSOLE_W, CONSOLE_D,
  CONSOLE_TOP, OP_L, OP_SCAN_L, LAMP_PIVOT, LAMP_ARM, SCAN_C, SCAN_W, SCAN_H, DET_L, EYE_WIN_C, EYE_WIN_D,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PARK (local to PARK; shots 1, 2, 4). Yours: a leafy cartoon CITY PARK at golden hour that reaches the horizon (never a floating box
 *  set): a warm green lawn (soft mown stripes), a pale GRAVEL PATH along x (z pathZ0..pathZ1, in front of the benches), plane trees (round
 *  painted canopies, dappled), a low hedge behind the benches, old-fashioned black LAMP POSTS with warm lanterns (lamps: visible practicals),
 *  a far hazy SKYLINE + soft hills under the LOW SUN (sunBearing; world draws THE SUN DISC: in C1bench it must sit in clear sky BETWEEN
 *  BEAN's and the stranger's heads: keep that patch of sky open; tell the lead if a tree covers it). BENCH A (BEAN's; benchA its seat
 *  front-centre, benchLen, seatY, seatD, the backrest top rail at backRailY / backRailZ (BEAN's resting forearm lies on it: a clean round
 *  rail), cast-iron ends with ARMRESTS (armrestY: the right-hand one (+x) is BRAINY's stage in shot 4: a flat top ~0.12 m wide at brainPerch);
 *  BENCH B (the stranger's; benchB, turned benchBYaw); THE ROW BENCH (rowC, rowLen, turned rowYaw: five sitters at rowSeats). Keep clear:
 *  BEAN's card zone (0.6 m round headSit, the frozen reach above-left of his head, the FOLLOW sign screen-left of his head), Brainy's hop arc
 *  (perch -> his head top), the stranger + the row sitters (0.4 m), the ripple paths (the stranger's head -> BEAN's head). Nothing tall or
 *  bright under the hook band in C1hook (top 12-37 %), nothing in the watermark corner. Loop-safe idles only (cyc()): leaves, lantern flicker. */
export const PARKD = {
  groundY: GROUND_Y, pathZ0: PATH_Z0, pathZ1: PATH_Z1, benchA: BENCH_A_C, benchLen: BENCH_LEN, seatY: SEAT_Y, seatD: SEAT_D, armrestY: ARMREST_Y,
  backRailY: BACK_RAIL_Y, backRailZ: BACK_RAIL_Z, beanSeat: BEAN_SEAT, headSit: BEAN_HEAD_SIT, beanZ: BEAN_CARD_Z, brainPerch: BRAIN_PERCH,
  benchB: BENCH_B_C, benchBYaw: BENCH_B_YAW, stranger: STRANGER_SEAT, rowC: ROW_C, rowLen: ROW_LEN, rowYaw: ROW_YAW, rowSeats: ROW_SEATS,
  lamps: PARK_LAMPS, sunBearing: SUN_BEARING.park,
};
/** ITCH HQ (local to BRAIN; shot 3). Yours: a ROUND, cosy cartoon CONTROL ROOM inside his skull (warm plum quilted wall panels with brass
 *  trim: cute, never anatomical: no brain folds, no veins; a DOMED ribbed ceiling peaking at ceil; a warm wood floor + a round teal rug; a
 *  front wall behind every camera; NO floating box set), two small round EYE WINDOWS high in the back wall (eyeWin[i], eyeWinD: brass rims;
 *  outside a painted golden-hour sky + the low sun (hq) = a visible source; their glow dims in "probe"), plain wall areas behind the monitor
 *  (monitor, monitorW x monitorH), the switchboard (board, boardW x boardH), the BODY SCAN easel (scan), a clear ceiling path for THE LAMP's
 *  swing (lampPivot, lampArm: body's), the console (console..., body's) + the operator's spots (op, opScan + 0.4 m), the detective's spot
 *  (det + 0.4 m); dressing: a coat stand with a spare hat, a filing cabinet, cable runs along the skirting, a cosy rug, a framed blank
 *  picture. Keep the watermark corner plain (top-left of C3hq, C3turn, C3scan + every glide). */
export const BRAIND = {
  groundY: GROUND_Y, x0: BR_X0, x1: BR_X1, backZ: BR_BACK_Z, frontZ: BR_FRONT_Z, ceil: BR_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  monitor: MONITOR_C, monitorW: MONITOR_W, monitorH: MONITOR_H, board: BOARD_C, boardW: BOARD_W, boardH: BOARD_H,
  console: CONSOLE_C, consoleW: CONSOLE_W, consoleD: CONSOLE_D, consoleTop: CONSOLE_TOP, op: OP_L, opScan: OP_SCAN_L, lampPivot: LAMP_PIVOT, lampArm: LAMP_ARM,
  scan: SCAN_C, scanW: SCAN_W, scanH: SCAN_H, det: DET_L, sunBearing: SUN_BEARING.brain,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is the investigation lamp) */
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
/** the park shots' watermark test (1, 2, 4) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 4], c, rad);
/** the brain shot's watermark test (3) */
export const inWatermarkBrain = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad);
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
