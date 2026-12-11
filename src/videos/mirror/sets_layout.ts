// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BATH_X0, BATH_X1, BATH_BACK_Z, BATH_CEIL, MIRROR_Z, MIRROR_X, MIRROR_W, MIRROR_Y0, MIRROR_Y1, MIRROR_RAIL, MIRROR_SIDE_Z1, BULB_X, BULB_YS, BULB_R,
  BEAN_HOOK_L, BEAN_L, WIN_L, WIN_W, WIN_H, TUB_L, TUB_W, TUB_D, TUB_H, DOOR_Z, DOOR_HW, DOOR_H, DOOR_TRIM, HALL_X, FRIEND_L, SINK_L, TOWEL_L,
  BATH_SUN_BEARING, BOOTH_X0, BOOTH_X1, BOOTH_BACK_Z, BOOTH_CEIL, BOOTH_FRONT_Z, EYE_L, EYE_R, PORT_L, PORT_R, SWITCH_L, OP_L, CLOCK_L, CLOCK_R,
  PROJ_L, ED_L0, ED_L1, LIGHTBOX_L, BIN_L, BOOTH_SUN_BEARING,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BATHROOM (local to BATH = HOME; shots 1, 2, 4, 5, 6). The closed tiled room: floor groundY, ceiling ceil, side walls x0 / x1, back
 *  wall backZ (wallT thick); THE MIRROR WALL = the front wall, its room face at mirrorZ (wallT thick: the camera face at mirrorZ + wallT),
 *  with THE MIRROR OPENING (centre mirrorX, mirrorW wide, mirrorY0 .. mirrorY1; the frame rail mirrorRail wide round it, yours) + the bulb
 *  columns (x = mirrorX +- bulbX, y in bulbYs, radius bulbR: yours (mesh) + lightfx (glow)). THE MIRROR SIDE (z mirrorZ + wallT .. sideZ1):
 *  the closed space round the mirror-cams (yours: floor, side walls, ceiling, an end wall; the mirror wall's camera face TILED like the
 *  room). The glass itself is body's. The frosted WINDOW (win, winW x winH, on the back wall: THE visible key source), THE TUB (tub centre on
 *  the floor, tubW x tubD, rim tubH) + its curtain, THE DOORWAY in the x0 wall (doorZ centre, doorHW, doorH, doorTrim) + the hall stub out to
 *  hallX (closed, lit), the SINK (sink: a pedestal sink against the mirror wall screen-right of the mirror, never inside the opening), the
 *  towel rail (towel). BEAN's spots hook / bean + the friend's spot friend clear of dressing. */
export const BATHD = {
  groundY: GROUND_Y, x0: BATH_X0, x1: BATH_X1, backZ: BATH_BACK_Z, ceil: BATH_CEIL, wallT: WALL_T,
  mirrorZ: MIRROR_Z, mirrorX: MIRROR_X, mirrorW: MIRROR_W, mirrorY0: MIRROR_Y0, mirrorY1: MIRROR_Y1, mirrorRail: MIRROR_RAIL, sideZ1: MIRROR_SIDE_Z1,
  bulbX: BULB_X, bulbYs: BULB_YS, bulbR: BULB_R, hook: BEAN_HOOK_L, bean: BEAN_L, win: WIN_L, winW: WIN_W, winH: WIN_H,
  tub: TUB_L, tubW: TUB_W, tubD: TUB_D, tubH: TUB_H, doorZ: DOOR_Z, doorHW: DOOR_HW, doorH: DOOR_H, doorTrim: DOOR_TRIM, hallX: HALL_X,
  friend: FRIEND_L, sink: SINK_L, towel: TOWEL_L, sunBearing: BATH_SUN_BEARING,
};
/** THE BOOTH (local to BOOTH; shot 3): the closed padded booth (floor groundY, back wall backZ, side walls x0 / x1, ceiling ceil, front wall
 *  frontZ behind every camera). Yours: the room, THE PORTHOLE (port, portR: the low sun outside), the consoles + lamps (no words), the
 *  quilted padding. Body's (keep their volumes clear): THE EYE-WINDOW (eye, eyeR: a round hole in YOUR back wall: cut it), THE VISION SWITCH
 *  (switch), THE CLOCK (clock, clockR: on your back wall), THE PROJECTOR (proj), THE LIGHTBOX (lightbox) + the bin (bin). Cast's: the operator
 *  (op), the editor (ed0 -> ed1: keep the walk line clear). */
export const BOOTHD = {
  groundY: GROUND_Y, x0: BOOTH_X0, x1: BOOTH_X1, backZ: BOOTH_BACK_Z, ceil: BOOTH_CEIL, frontZ: BOOTH_FRONT_Z, eye: EYE_L, eyeR: EYE_R, port: PORT_L, portR: PORT_R,
  switch: SWITCH_L, op: OP_L, clock: CLOCK_L, clockR: CLOCK_R, proj: PROJ_L, ed0: ED_L0, ed1: ED_L1, lightbox: LIGHTBOX_L, bin: BIN_L, sunBearing: BOOTH_SUN_BEARING,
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
/** the bathroom shots' watermark test (1, 2, 4, 5, 6) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 4, 5, 6], c, rad);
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
