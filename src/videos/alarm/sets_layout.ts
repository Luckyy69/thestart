// OWNER: agent a (sets). "Body Alarm": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  RM_X0, RM_X1, RM_BACK_Z, RM_FRONT_Z, RM_CEIL, BED_X0, BED_X1, BED_Z0, BED_Z1, MATTRESS_Y, HEADBOARD_H, BEAN_CARD_Z, BEAN_HEAD_BED, BEAN_SIT_HEAD,
  NIGHTSTAND_C, NIGHTSTAND_R, NIGHTSTAND_TOP, CLOCK_C, WINDOW_C, WINDOW_W, WINDOW_H, DOOR_C, DOOR_W, DOOR_H, ROOMMATE_L,
  BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, EYE_WIN_C, EYE_WIN_D, WAKE_C, WAKE_D, TANK_C, TANK_R, TANK_H, VALVE_C, SPOUT_C, WALL_CLOCK_C,
  WALL_CLOCK_D, STATUS_POLE_L, STATUS_C, STATUS_W, STATUS_H, DIAL_C, DIAL_D, DIAL_PLAQUE_C, CRANK_C, WK_DIAL_L, WK_VALVE_L, CHAIR_L, HORMONE_PIPE, PIPE_R,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BEDROOM (local to ROOM; shots 1, 3, 5). Yours: a small, CLOSED, cosy cartoon bedroom (never a floating box set): 4 walls (x0..x1,
 *  backZ..frontZ: the front wall behind every camera) + a ceiling (ceil) + a skirting board, dusty-blue painted walls with a soft pattern, a
 *  wood floor + a round rug; THE BED (bedX0 headboard .. bedX1 foot, bedZ0..bedZ1, the mattress top at mattressY: a honey wood frame, a tall
 *  rounded HEADBOARD (headboardH) at bedX0, a plain sheet on the mattress edge): NO 3D pillow and NO 3D quilt (cast draws both IN BEAN's card,
 *  plane z = beanZ); THE WINDOW in the back wall above the bed (window, windowW x windowH: a white frame + sill + mustard curtains tied OPEN;
 *  outside: the sky per look (predawn: deep blue + a peach horizon band + rooftops + ONE far streetlamp glow; sunrise: golden, THE SUN DISC
 *  rising in it (world draws the disc at ROOM_SUN_BEARING / EL: keep it inside the window pane in C3surprise)), THE DOOR in the back wall
 *  (door, doorW x doorH: a cream panel door standing OPEN inward, a dim hallway behind it: the roommate stands in it (roommate)); dressing:
 *  a dresser, a poster frame (no words), a plant, a lamp (OFF), a bookshelf, slippers. Keep clear: the bedside table + clock (nightstand,
 *  body's), BEAN's head + the FOLLOW sign zone (0.6 m round headBed / sitHead, screen-right of his head), the roommate (+0.4 m). Nothing
 *  tall or bright under the hook band in C1hook (top 12-37 %), nothing in the watermark corner. Loop-safe idles only (cyc()). */
export const ROOMD = {
  groundY: GROUND_Y, x0: RM_X0, x1: RM_X1, backZ: RM_BACK_Z, frontZ: RM_FRONT_Z, ceil: RM_CEIL, wallT: WALL_T,
  bedX0: BED_X0, bedX1: BED_X1, bedZ0: BED_Z0, bedZ1: BED_Z1, mattressY: MATTRESS_Y, headboardH: HEADBOARD_H, beanZ: BEAN_CARD_Z,
  headBed: BEAN_HEAD_BED, sitHead: BEAN_SIT_HEAD, nightstand: NIGHTSTAND_C, nightstandR: NIGHTSTAND_R, nightstandTop: NIGHTSTAND_TOP, clock: CLOCK_C,
  window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H, door: DOOR_C, doorW: DOOR_W, doorH: DOOR_H, roommate: ROOMMATE_L, sunBearing: SUN_BEARING.room,
};
/** THE BRAIN NIGHT SHIFT (local to BRAIN; shots 2 + 4). Yours: a ROUND, cosy cartoon CONTROL ROOM inside his skull (deep teal-navy quilted
 *  wall panels with brass trim: cute, never anatomical: no brain folds, no veins; a DOMED ribbed ceiling peaking at ceil; a warm wood floor
 *  + a round rug; a front wall behind every camera; NO floating box set), THE TWO ROUND EYE WINDOWS high in the back wall (eyeWin[i], eyeWinD
 *  across: brass rims; body draws the pink EYELID BLINDS over them): OUTSIDE = a painted sky view (night: deep blue + stars + a peach
 *  horizon band; dawn / dry: golden sunrise over soft rooftops with THE SUN DISC in the RIGHT window), the wall areas behind the dial (dial,
 *  dialD), the tank (tank, tankR, tankH), the valve (valve) + spout, the wall clock (wallClock), the WAKE gauge (wake), the status-sign pole
 *  (statusPole / status), the pipe run (pipe, pipeR: body builds the glass tube; you keep the wall behind it plain), the worker's spots
 *  (wkDial / wkValve + 0.5 m) + his armchair (chair, body's); dressing: a coat hook with a spare nightcap, a little shelf of jars, a cosy
 *  rug, a framed blank picture, a mug on a crate. Keep the watermark corner plain (top-left of C2dial, C2tap, C2window, C2clip, C4dry + every
 *  glide). */
export const BRAIND = {
  groundY: GROUND_Y, x0: BR_X0, x1: BR_X1, backZ: BR_BACK_Z, frontZ: BR_FRONT_Z, ceil: BR_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  wake: WAKE_C, wakeD: WAKE_D, tank: TANK_C, tankR: TANK_R, tankH: TANK_H, valve: VALVE_C, spout: SPOUT_C, wallClock: WALL_CLOCK_C, wallClockD: WALL_CLOCK_D,
  statusPole: STATUS_POLE_L, status: STATUS_C, statusW: STATUS_W, statusH: STATUS_H, dial: DIAL_C, dialD: DIAL_D, plaque: DIAL_PLAQUE_C, crank: CRANK_C,
  wkDial: WK_DIAL_L, wkValve: WK_VALVE_L, chair: CHAIR_L, pipe: HORMONE_PIPE, pipeR: PIPE_R, sunBearing: SUN_BEARING.brain,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turns are the eyelid blinds + the bedroom sunrise) */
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
/** the bedroom shots' watermark test (1, 3, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 5], c, rad);
/** the brain shots' watermark test (2, 4) */
export const inWatermarkBrain = (c: THREE.Vector3, rad: number) => inWatermarkOf([2, 4], c, rad);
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
