// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, BEAN_L, WIN_C, WIN_W, WIN_H, SOFA_L, SOFA_W, SOFA_D, SOFA_SEAT_H, SOFA_BACK_H, CAT_L,
  RADIATOR_L, RAD_W, RAD_H, SOCKS_L, SIDE_TABLE_L, SIDE_TABLE_H, POT_L, LAMP_L, LAMP_H, DOOR_Z, DOOR_W, DOOR_H, DOOR_HINGE, BEAN_DOOR_L, BEAN_HOST_L,
  FRIEND_PORCH_L, FRIEND_IN_L,
  HQ_X0, HQ_X1, HQ_BACK_Z, HQ_FRONT_Z, HQ_CEIL, NOSTRIL_C, NOSTRIL_W, NOSTRIL_H, DESK_L, DESK_W, DESK_D, DESK_H, REPORTER_L, MIC_L, BELL_L, MUTE_L,
  HQ_LAMP_L, WISP_PATH,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE LIVING ROOM (local to HOME; shots 1, 3, 4, 5). Yours: the CLOSED cosy room shell (floor groundY: honey wood boards + a big red rug
 *  under BEAN, cream walls with a skirting board, the ceiling with a cornice + a pendant light, the front wall frontZ behind every camera),
 *  THE WINDOW in the back wall (win centre, winW x winH: a real opening with a frame, curtains + a sill plant; the outside beyond it: a
 *  garden, a fence, trees, the low sun + sky = THE visible source of "home"), the bookshelf / picture frames (no words) / a wall clock (no
 *  numbers), THE FRONT DOOR OPENING in the left wall (x0, centre z doorZ, doorW x doorH: cut it; body's door leaf fills it and swings in on
 *  doorHinge), THE OUTSIDE beyond the door (a porch with a doormat (no words), a front garden + path, the street, the low sun
 *  (sunBearingDoor) = the turn's visible source). Body's (keep clear): the door leaf + its swing arc (radius doorW round doorHinge, into the
 *  room). Props': the sofa (sofa, sofaW x sofaD) + cushions, the radiator + socks, the side table + the curry pot, the floor lamp, the coffee
 *  mug etc. Cast's spots (keep clear): bean, beanDoor -> beanHost, friendPorch -> friendIn, the cat (cat, on the sofa back). */
export const HOMED = {
  groundY: GROUND_Y, x0: ROOM_X0, x1: ROOM_X1, backZ: ROOM_BACK_Z, frontZ: ROOM_FRONT_Z, ceil: ROOM_CEIL, wallT: WALL_T, bean: BEAN_L,
  win: WIN_C, winW: WIN_W, winH: WIN_H, sofa: SOFA_L, sofaW: SOFA_W, sofaD: SOFA_D, sofaSeatH: SOFA_SEAT_H, sofaBackH: SOFA_BACK_H, cat: CAT_L,
  radiator: RADIATOR_L, radW: RAD_W, radH: RAD_H, socks: SOCKS_L, sideTable: SIDE_TABLE_L, sideTableH: SIDE_TABLE_H, pot: POT_L, lamp: LAMP_L, lampH: LAMP_H,
  doorZ: DOOR_Z, doorW: DOOR_W, doorH: DOOR_H, doorHinge: DOOR_HINGE, beanDoor: BEAN_DOOR_L, beanHost: BEAN_HOST_L, friendPorch: FRIEND_PORCH_L,
  friendIn: FRIEND_IN_L, sunBearing: SUN_BEARING.home, sunBearingDoor: SUN_BEARING.door,
};
/** THE NOSE HQ (local to NOSE; shot 2). Yours: a cosy pink cartoon CAVE newsroom (rounded soft walls, a curved ceiling, a darker pink floor
 *  with a round rug: friendly, never anatomical, nothing wet), THE TWO NOSTRIL WINDOWS in the back wall (nostrils[i] centres, nostrilW x
 *  nostrilH ovals: cut them; body fills them with the sky view that cycles day / night), a studio backdrop feel (a curved desk riser, two
 *  soft studio lamps on stands (unlit housings ok), a cable or two on the floor), a front wall behind every camera. Body's (keep clear): THE
 *  NEWS DESK (desk, deskW x deskD, top deskH) + the mic, the bell, THE MUTE BUTTON, the desk lamp. Cast's: the reporter (reporter, seated),
 *  the wisp flight (wispPath: keep it clear of dressing). */
export const NOSED = {
  groundY: GROUND_Y, x0: HQ_X0, x1: HQ_X1, backZ: HQ_BACK_Z, frontZ: HQ_FRONT_Z, ceil: HQ_CEIL, wallT: WALL_T, nostrils: NOSTRIL_C, nostrilW: NOSTRIL_W,
  nostrilH: NOSTRIL_H, desk: DESK_L, deskW: DESK_W, deskD: DESK_D, deskH: DESK_H, reporter: REPORTER_L, mic: MIC_L, bell: BELL_L, mute: MUTE_L,
  lamp: HQ_LAMP_L, wispPath: WISP_PATH, sunBearing: SUN_BEARING.hq,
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
/** (still = true: only the frames where the camera holds still: a glide sweeps every wall through the corner) true when a sphere (WORLD centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin)
 *  of any camera of the shots `ids`: dressing there is dropped (QA: the corner stays plain wall / ceiling) */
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
/** the living-room shots' watermark test (1, 3, 4, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 4, 5], c, rad);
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
