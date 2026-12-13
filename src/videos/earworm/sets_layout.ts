// OWNER: agent a (sets). "Earworm": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, BEAN_L, WIN_C, WIN_W, WIN_H, COUNTER_X0, COUNTER_X1, COUNTER_H, COUNTER_D,
  PANTRY_L, PANTRY_W, PANTRY_D, PANTRY_H, PANTRY_FRONT_Z, PANTRY_HINGE_X, PANTRY_BULB,
  HD_X0, HD_X1, HD_BACK_Z, HD_FRONT_Z, HD_CEIL, EYE_WIN_C, EYE_WIN_D, JUKE_L, JUKE_W, JUKE_D, JUKE_H, REPEAT_L, WORKER_L, HEAD_BULB,
  MO_X0, MO_X1, MO_BACK_Z, MO_FRONT_Z, MO_CEIL, STAGE_Y, TEETH_TOP_Y, TEETH_BOT_Y, LIPS_C, LIPS_W, LIPS_H, CURTAIN_X0, CURTAIN_X1, CURTAIN_Z,
  SINGER_L, MIC_L, HORN_IN, HORN_OUT, STAGE_LAMP, FOOTLIGHT_Z,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE KITCHEN (local to HOME; shots 1, 3, 5). Yours: the CLOSED cosy kitchen shell (floor groundY: terracotta tiles; warm butter-yellow
 *  walls + a white tile splashback behind the counter (no words); the ceiling with a plain cornice (calm: the hook band); the front wall frontZ
 *  behind every camera), THE WINDOW OPENING in the LEFT wall x0 (win centre, winW along z x winH: a real opening with a deep white frame + a sill
 *  with a little potted herb; OUTSIDE: a garden, a fence, trees, rooftops, THE LOW SUN (sunBearing: it shines in through it) + a warm late-
 *  afternoon sky = THE visible source of "sunny"), THE COUNTER run along the back wall (counterX0..counterX1, top counterH, depth counterD: sage
 *  cupboards, a pale worktop, a sink + tap, a kettle, a fruit bowl: ROUND fruit only), wall shelves with jars + mugs (no words), THE PANTRY
 *  CARCASS (pantry footprint centre, pantryW x pantryD x pantryH, front plane pantryFrontZ: the tall cupboard box + its shelves' back wall;
 *  the DOOR, the shelves' jars, the bulb + the gum pack are body's). Keep clear: BEAN at bean (+ his reach: 0.75 m round him: the temple palms,
 *  the point, the door yank, the FOLLOW sign high screen-right), the pantry door's swing (hinge pantryHingeX, radius pantryW, toward +z). */
export const ROOMD = {
  groundY: GROUND_Y, x0: ROOM_X0, x1: ROOM_X1, backZ: ROOM_BACK_Z, frontZ: ROOM_FRONT_Z, ceil: ROOM_CEIL, wallT: WALL_T, bean: BEAN_L,
  win: WIN_C, winW: WIN_W, winH: WIN_H, counterX0: COUNTER_X0, counterX1: COUNTER_X1, counterH: COUNTER_H, counterD: COUNTER_D,
  pantry: PANTRY_L, pantryW: PANTRY_W, pantryD: PANTRY_D, pantryH: PANTRY_H, pantryFrontZ: PANTRY_FRONT_Z, pantryHingeX: PANTRY_HINGE_X,
  pantryBulb: PANTRY_BULB, sunBearing: SUN_BEARING.sunny,
};
/** THE JUKEBOX ROOM (local to HEAD; shot 2). Yours: a ROUND, cosy, lilac-pink attic room under his skull dome (soft quilted wall panels: cute,
 *  never anatomical, nothing wet or wrinkly-brain-like; a DOMED ribbed ceiling peaking at ceil; a plum floor with a round rug; a front wall
 *  behind every camera), THE TWO ROUND EYE WINDOWS in the back wall (eyeWin[i] centres, eyeWinD across: thick brass rims + a soft lash-like
 *  awning, cute; OUTSIDE: his kitchen seen from inside his head (a warm soft-focus painted view: the counter, the window light) + THE LOW SUN
 *  behind them (sunBearing) = a visible source), dressing (shelves of record sleeves with NO text, a cosy armchair, framed music-note
 *  pictures, the hanging bulb's cord + socket at bulb: the glow is lightfx's). Keep clear: THE JUKEBOX (juke, jukeW x jukeD x jukeH: body's),
 *  THE REPEAT BUTTON pedestal (repeat: body's), THE WORKER at worker (+ 0.6 m round him: he tumbles back + flops flat 247-330). */
export const HEADD = {
  groundY: GROUND_Y, x0: HD_X0, x1: HD_X1, backZ: HD_BACK_Z, frontZ: HD_FRONT_Z, ceil: HD_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  juke: JUKE_L, jukeW: JUKE_W, jukeD: JUKE_D, jukeH: JUKE_H, repeat: REPEAT_L, worker: WORKER_L, bulb: HEAD_BULB, sunBearing: SUN_BEARING.head,
};
/** BACKSTAGE (local to MOUTH; shot 4). Yours: the FIXED shell of the little theatre inside his mouth: the red-velvet PALATE arch (a ribbed
 *  vault, ceil), the side walls (velvet drapes + a brick-red wing wall), the front wall behind every camera, THE UPPER TEETH (a row of big
 *  rounded cream tooth blocks hanging to teethTopY across the back opening: cute, chunky, clean, never gross), THE LIPS frame (soft rose)
 *  round the back opening (lips centre, lipsW x lipsH) and OUTSIDE it the warm kitchen + THE LOW SUN (sunBearing: it pours in between the
 *  teeth = a backlight + the visible source), a little lamp TRUSS + the SPOTLIGHT fixture at lamp (its glow is lightfx's). NOT yours (they
 *  BOUNCE with the jaw: body's): the stage floor (stageY), the LOWER teeth (to teethBotY), the footlights row (footZ), the mic stand, the side
 *  curtain (curtainX0..X1 at curtainZ), the horns (hornIn / hornOut: body's, they hang from your palate: leave their mounts). Keep clear: THE
 *  SINGER at singer + 0.5 m. NO tongue anywhere. */
export const MOUTHD = {
  groundY: STAGE_Y, x0: MO_X0, x1: MO_X1, backZ: MO_BACK_Z, frontZ: MO_FRONT_Z, ceil: MO_CEIL, wallT: WALL_T, stageY: STAGE_Y, teethTopY: TEETH_TOP_Y,
  teethBotY: TEETH_BOT_Y, lips: LIPS_C, lipsW: LIPS_W, lipsH: LIPS_H, curtainX0: CURTAIN_X0, curtainX1: CURTAIN_X1, curtainZ: CURTAIN_Z, singer: SINGER_L,
  mic: MIC_L, hornIn: HORN_IN, hornOut: HORN_OUT, lamp: STAGE_LAMP, footZ: FOOTLIGHT_Z, sunBearing: SUN_BEARING.stage,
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
/** the kitchen shots' watermark test (1, 3, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 5], c, rad);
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
