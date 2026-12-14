// OWNER: agent a (sets). "Phantom Buzz": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  KERB_X, ROAD_Y, BEAN_L, QUEUE_L, SHELTER_X0, SHELTER_X1, SHELTER_Z0, SHELTER_Z1, SHELTER_H, AD_C, AD_W, AD_H, BUS_POLE_L, BUS_FLAG_C, BUS_FLAG_R,
  BOARD9_C, BOARD9_W, BOARD9_H, STREETLAMP_L, LAMP_HEAD, PIGEON_L,
  HD_X0, HD_X1, HD_BACK_Z, HD_FRONT_Z, HD_CEIL, EYE_WIN_C, EYE_WIN_D, MSG_LAMP_C, MSG_LABEL_C, BOARD_C, BOARD_W, BOARD_H, BELL_C, MON_C, MON_W, MON_H,
  CONSOLE_L, CONSOLE_W, CONSOLE_D, CONSOLE_H, WORKER_L, HEAD_BULB,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BUS STOP (local to STOP; shots 1, 3, 4). Yours: a FULL city street at golden hour (never a floating box set): the PAVEMENT (warm
 *  grey slabs, groundY) from the building fronts (x ~ -3.2) to the KERB at kerbX (a pale kerb stone), the ROAD beyond (roadY, a dark
 *  blue-grey with faded cream lines, a far crossing), the street running straight down -z for 80+ m to a far end with low rooftops, plane
 *  trees along the kerb, brick + cream terraced shop fronts on the left (NO words, NO logos: plain awnings, windows with warm interiors),
 *  houses + trees on the far side of the road, THE LOW SUN at the far end (sunBearing: world.ts draws the disc; keep the horizon there
 *  open: rooftops LOW so the disc sits in sky), the sky + THE CLOUD (story cloudAt: a big soft cartoon cumulus with a gold rim, drawn in the
 *  sky between the camera and the sun: cover / slide; it must hide the disc at cover 1; never in C1hook's frame). THE SHELTER (screen-left
 *  of the queue: its back wall along z at shelterX0, the open front edge at shelterX1, from shelterZ0 to shelterZ1, roof shelterH: a teal
 *  frame, pale glass panels (no reflections that read as light shafts), a thin roof, a wooden bench along the back wall); its NEAR END PANEL
 *  frame faces the lens (the AD PANEL: ad, adW x adH: body draws its content: THE SCREEN-TIME GAUGE). THE BUS-STOP POLE (busPole: a grey
 *  post, the round red flag at busFlag r busFlagR with a plain white BUS glyph (a simple bus silhouette, no words), THE ARRIVAL BOARD
 *  housing at board9 (boardW x boardH: body draws its face)). THE STREETLAMP post (lamp: a dark green post on the kerb, a curved arm to the
 *  head at lampHead; body draws the bulb, lightfx the glow). Keep clear: BEAN at bean (+ 0.75 m: the fling, the slap, the burger at his
 *  ear, the FOLLOW sign high screen-right), every queue spot queue[i] (+ 0.45 m), the pigeons' perches (pigeons). */
export const STOPD = {
  groundY: GROUND_Y, kerbX: KERB_X, roadY: ROAD_Y, bean: BEAN_L, queue: QUEUE_L, shelterX0: SHELTER_X0, shelterX1: SHELTER_X1, shelterZ0: SHELTER_Z0,
  shelterZ1: SHELTER_Z1, shelterH: SHELTER_H, ad: AD_C, adW: AD_W, adH: AD_H, busPole: BUS_POLE_L, busFlag: BUS_FLAG_C, busFlagR: BUS_FLAG_R,
  board9: BOARD9_C, boardW: BOARD9_W, boardH: BOARD9_H, lamp: STREETLAMP_L, lampHead: LAMP_HEAD, pigeons: PIGEON_L, wallT: WALL_T, sunBearing: SUN_BEARING.stop,
};
/** THE MESSAGE CONTROL ROOM (local to HEAD; shot 2). Yours: a ROUND, cosy cartoon control room inside his skull (teal-navy quilted wall
 *  panels: cute, never anatomical, no brain folds or veins; a DOMED ribbed ceiling peaking at ceil; a plum floor with a round rug; a front
 *  wall behind every camera; NO floating box set), THE TWO ROUND EYE WINDOWS high in the back wall (eyeWin[i] centres, eyeWinD across:
 *  thick brass rims + a soft lash-like awning, cute; OUTSIDE: the bus-stop street seen from inside his head (a warm soft-focus painted
 *  view) + THE LOW SUN behind them (sunBearing) = a visible source), the wall BRACKET of the lamp (msgLamp: body draws the lamp + its
 *  label), the board's frame recess (board: body draws the board), the monitors' wall housing (mon), the hanging bulb's cord + socket at bulb
 *  (the glow is lightfx's), dressing (filing drawers without words, a pinboard of blank cards, round wall gauges). Keep clear: THE CONSOLE
 *  (console footprint: body's), THE WORKER at worker (+ 0.6 m), the lamp + label + board + bell (body's), the watermark corner. */
export const HEADD = {
  groundY: GROUND_Y, x0: HD_X0, x1: HD_X1, backZ: HD_BACK_Z, frontZ: HD_FRONT_Z, ceil: HD_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  msgLamp: MSG_LAMP_C, msgLabel: MSG_LABEL_C, board: BOARD_C, boardW: BOARD_W, boardH: BOARD_H, bell: BELL_C, mon: MON_C, monW: MON_W, monH: MON_H,
  console: CONSOLE_L, consoleW: CONSOLE_W, consoleD: CONSOLE_D, consoleH: CONSOLE_H, worker: WORKER_L, bulb: HEAD_BULB, sunBearing: SUN_BEARING.ctrl,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short */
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
/** the bus-stop shots' watermark test (1, 3, 4) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 4], c, rad);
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
