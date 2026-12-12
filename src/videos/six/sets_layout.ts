// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, BEAN_L, CHAIR_SEAT_H, CHAIR_W, CHAIR_D, CHAIR_BACK_H, WIN_C, WIN_W, WIN_H, BLIND_TOP,
  SIDE_L, SIDE_H, FISH_L, LAMP_L, LAMP_H, FOOT_C, FOOT_R, SIX_C,
  BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, EYE_C, EYE_D, BULB_L, STAGE_L, STAGE_W, STAGE_D, STAGE_H, MARI_L, GANTRY_L, GANTRY_H, PUPPET_L,
  BAR_R_C, BAR_L_C,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE ROOM (local to HOME; shots 1, 3, 4). Yours: the CLOSED cosy sitting-room shell (floor groundY: honey wood boards; cream walls with a
 *  skirting board + a soft wallpaper pattern; the ceiling with a cornice; the front wall frontZ behind every camera), THE WINDOW OPENING in
 *  the right-hand wall x1 (win centre, winW along z x winH: a real opening with a deep white frame, a sill + a little plant at its FAR end
 *  (clear of the blind + the ring), curtains tied back; OUTSIDE: a garden, a fence, trees, rooftops, the LOW SUN (sunBearing: it shines in
 *  through it) + a warm sky = THE visible source of "room" + "flood"), a bookshelf / picture frames (NO words) / a wall clock (NO numbers)
 *  on the back wall (never in the watermark corner). Body's (keep clear): the roller blind + its roller box at blindTop + the pull ring (in the
 *  window reveal), THE CHAIR at bean. Props': the side table + the fishbowl (side, fish), the lamp (lamp, lampH), the rug, the shoes. The
 *  trails' space (keep EMPTY: nothing between the trick cameras and footC (radius footR + 0.15) / sixC (radius 0.35)). */
export const ROOMD = {
  groundY: GROUND_Y, x0: ROOM_X0, x1: ROOM_X1, backZ: ROOM_BACK_Z, frontZ: ROOM_FRONT_Z, ceil: ROOM_CEIL, wallT: WALL_T, bean: BEAN_L,
  chairSeatH: CHAIR_SEAT_H, chairW: CHAIR_W, chairD: CHAIR_D, chairBackH: CHAIR_BACK_H, win: WIN_C, winW: WIN_W, winH: WIN_H, blindTop: BLIND_TOP,
  side: SIDE_L, sideH: SIDE_H, fish: FISH_L, lamp: LAMP_L, lampH: LAMP_H, footC: FOOT_C, footR: FOOT_R, sixC: SIX_C, sunBearing: SUN_BEARING.room,
};
/** THE BRAIN (local to BRAIN; shot 2). Yours: a cosy PINK cartoon PUPPET-THEATRE ATTIC inside BEAN's head (rounded soft walls with gentle
 *  brain-fold swirls painted on them: cute, never anatomical, nothing wet; wooden roof beams, a darker pink floor, a front wall behind every
 *  camera), THE TWO ROUND EYE WINDOWS high in the back wall (eyes[i] centres, eyeD across: cut them, thick rounded rims, a warm sky + the
 *  LOW SUN outside = the visible source), the hanging bulb's cord + socket (bulb: the glow is lightfx's), THE GANTRY behind the stage (gantry
 *  footprint centre, top gantryH, a wooden walkway with a rail at the back and a little ladder; the puppeteer stands on it at puppeteer),
 *  theatre dressing (a rope + sandbag, a coiled spare string, a toolbox). Body's (keep clear): THE STAGE (stage, stageW x stageD, top stageH)
 *  + its curtains + footlights, the marionette's tiny chair (mari), THE BARS (barR, barL) + the strings + the padlock. */
export const BRAIND = {
  groundY: GROUND_Y, x0: BR_X0, x1: BR_X1, backZ: BR_BACK_Z, frontZ: BR_FRONT_Z, ceil: BR_CEIL, wallT: WALL_T, eyes: EYE_C, eyeD: EYE_D, bulb: BULB_L,
  stage: STAGE_L, stageW: STAGE_W, stageD: STAGE_D, stageH: STAGE_H, mari: MARI_L, gantry: GANTRY_L, gantryH: GANTRY_H, puppeteer: PUPPET_L,
  barR: BAR_R_C, barL: BAR_L_C, sunBearing: SUN_BEARING.brain,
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
/** the room shots' watermark test (1, 3, 4) */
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
