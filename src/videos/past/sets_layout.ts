// OWNER: agent a (sets). "Past": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, LIVE_POST_C, LIVE_C, LIVE_W, LIVE_H, PUFF_C, PUFF_R, FLOWER_BED_C, FLOWER_BED_W, FLOWER_BED_D, FLOWER_C, FLY_PTS, TRAIL_PTS,
  PAL_L, PAL_HEAD, HIFIVE_C, SPIN_C, WATCH_C, FOLLOW_C, FOLLOW_W, FOLLOW_H, TREE_C,
  ST_X0, ST_X1, ST_BACK_Z, ST_FRONT_Z, ST_CEIL, WALL_MON_C, WALL_MON_W, WALL_MON_H, TABLE_C, TABLE_W, TABLE_D, TABLE_H, PIC_C, PIC_W, PIC_H,
  CART_C, CREW_L, ONAIR_C, ONAIR_W, ONAIR_H, EDMON_C, EDMON_W, EDMON_H, DESK_C, DESK_W, DESK_D, DESK_H, EDITOR_L, CLOCK_C, CLOCK_R, PLAY_C,
  BELT_Y, BELT_A, BELT_B, BELT_W, CREW3_L,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PARK (local to PARK; shots 1 + 4). Yours: a golden-hour park LAWN that reaches a far horizon (never a floating box set): lush painted
 *  grass (soft AO, clover + daisy dots, long sun shadows), THE SHADE TREE behind BEAN (tree: a big round painted canopy, warm rim on its sun
 *  side, blue shade under it), far trees + bushes, soft far HILLS + a little far town (warm roofs, NO text), a peach-to-lilac sky with a few
 *  soft clouds; THE LOW SUN at sunBearing (world draws THE SUN DISC: C1hook low SCREEN-RIGHT above the far hills). The top band (the hook
 *  text 12-33 %) shows calm sky in C1hook; the watermark corner plain sky. Keep clear: BEAN (0.6 m round his soles + head), THE "LIVE" BOARD
 *  (livePost, live, liveW x liveH: body's), the "?" PUFF (puff, puffR + 0.15 m), THE FLOWER BED + THE FLOWER (flowerBed, flowerBedW x
 *  flowerBedD; flower: props' + body's), the butterfly's path (fly) + THE LIGHT TRAIL (trail: 0.3 m round it calm), PAL (pal, palHead: shot
 *  4), the high five (hifive), THE SPINNER (spin), the badge (watch), the FOLLOW board (follow, followW x followH + 0.15 m). Loop-safe idles
 *  only (cyc()): grass sway, leaf flutter, far birds (never lined up on a head). */
export const PARKD = {
  groundY: GROUND_Y, bean: BEAN_L, beanHead: BEAN_HEAD, livePost: LIVE_POST_C, live: LIVE_C, liveW: LIVE_W, liveH: LIVE_H, puff: PUFF_C, puffR: PUFF_R,
  flowerBed: FLOWER_BED_C, flowerBedW: FLOWER_BED_W, flowerBedD: FLOWER_BED_D, flower: FLOWER_C, fly: FLY_PTS, trail: TRAIL_PTS, pal: PAL_L, palHead: PAL_HEAD,
  hifive: HIFIVE_C, spin: SPIN_C, watch: WATCH_C, follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H, tree: TREE_C, sunBearing: SUN_BEARING.park,
};
/** THE BRAIN STUDIO (local to STUDIO; shots 2 + 3). Yours: the SHELL of a cosy cartoon TV CONTROL ROOM (a CLOSED room: x0..x1, backZ, a front
 *  wall frontZ behind every camera, a ceiling at ceil): plum + cream walls with padded ACOUSTIC PANELS, a ceiling of soft light panels, a warm
 *  wood floor + a round rug, wall shelves of FILM REELS + tape boxes (no text), desk-lamp fixtures, the wall HATCH where the conveyor comes in
 *  (at beltA, beltY). Keep clear: THE WALL MONITOR (wallMon, wallMonW x wallMonH: body's), THE PICTURE TABLE + THE PICTURE (table, tableW x
 *  tableD x tableH; pic, picW x picH: props' + body's), the cart (cart: props'), the crew (crew: 0.6 m round each), THE CONTROL CORNER's
 *  ON AIR LAMP (onAir), EDIT MONITOR (edMon), DESK (desk, deskW x deskD x deskH: props'), THE EDITOR (editor), THE DELAY CLOCK (clock,
 *  clockR), THE PLAY DOME (play), THE CONVEYOR (beltA -> beltB, beltW: body's), the belt crew (crew3), every camera (story CAMS: C2bay looks
 *  toward -z; C3desk / C3belt / C3play toward -x), the watermark corner. */
export const STUDIOD = {
  groundY: GROUND_Y, x0: ST_X0, x1: ST_X1, backZ: ST_BACK_Z, frontZ: ST_FRONT_Z, ceil: ST_CEIL, wallT: WALL_T,
  wallMon: WALL_MON_C, wallMonW: WALL_MON_W, wallMonH: WALL_MON_H, table: TABLE_C, tableW: TABLE_W, tableD: TABLE_D, tableH: TABLE_H, pic: PIC_C, picW: PIC_W, picH: PIC_H,
  cart: CART_C, crew: CREW_L, onAir: ONAIR_C, onAirW: ONAIR_W, onAirH: ONAIR_H, edMon: EDMON_C, edMonW: EDMON_W, edMonH: EDMON_H, desk: DESK_C, deskW: DESK_W,
  deskD: DESK_D, deskH: DESK_H, editor: EDITOR_L, clock: CLOCK_C, clockR: CLOCK_R, play: PLAY_C, beltY: BELT_Y, beltA: BELT_A, beltB: BELT_B, beltW: BELT_W,
  crew3: CREW3_L, sunBearing: SUN_BEARING.studio,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is THE CONTROL CORNER's ON AIR lamp) */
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
    if (x - rx < -0.17 && x + rx > -1.02 && y + ry > 0.66 && y - ry < 0.94) return true;   // (on screen only: off-frame dressing stays)
  }
  return false;
};
/** the park shots' watermark test (1, 4) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 4], c, rad);
/** the brain studio's watermark test (2, 3) */
export const inWatermarkStudio = (c: THREE.Vector3, rad: number) => inWatermarkOf([2, 3], c, rad);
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
