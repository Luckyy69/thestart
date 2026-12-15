// OWNER: agent a (sets). "Song Chills": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, PARAPET_Z, PARAPET_H, PARAPET_T, PARAPET_X0, PARAPET_X1, BRAINY_ROOF, ROOF_POSTS, ROOF_POST_H, ROOF_PLANTERS, CITY_Z0,
  BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, EYE_WIN_C, EYE_WIN_D, SCREEN_C, SCREEN_W, SCREEN_H, MACHINE_C, MACHINE_W, MACHINE_D, MACHINE_H,
  BRAINY_L, DISCO_UP, DISCO_C, DISCO_R, STAGE_SPOTS, CREW_L, BEFORE_C, COIN_PILE_C,
  LAB_X0, LAB_X1, LAB_BACK_Z, LAB_FRONT_Z, LAB_CEIL, LAB_WIN_C, LAB_WIN_W, LAB_WIN_H, BED_C, BED_L, BED_W, BED_Y, DOME_C, DOME_R, MONITOR_C,
  MONITOR_W, MONITOR_H, SCI_L,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE ROOFTOP (local to ROOF; shots 1, 5). Yours: a cosy cartoon CITY ROOFTOP TERRACE at golden hour that reaches the horizon (never a
 *  floating box set): warm wooden DECKING (planks, soft AO), a low red-brick PARAPET behind BEAN (parapetZ, parapetH tall, parapetT thick,
 *  parapetX0..X1, a cream stone coping: Brainy stands on it in shot 5 at brainy: keep 0.5 m round him clear), two string-light POSTS (posts,
 *  postH) with warm bulbs swagged between them (the bulbs' glows are lightfx's), terracotta planters (planters: lavender + grasses), a vent
 *  box / a little shed door far left; beyond the parapet: neighbouring rooftops, chimneys, a water tower, the city skyline from cityZ0 back in
 *  dusty peach / lilac, hazy far hills under the LOW SUN (sunBearing; world draws THE SUN DISC: in C5meme it sits low over the skyline: keep
 *  that patch of sky open; tell the lead if a building covers it). Keep clear: BEAN's zone (0.6 m round his card: bean / head, incl. his
 *  raised forearm, the wobble, the hair poof, the hold-on palm toward Brainy, the FOLLOW sign SCREEN-RIGHT of his head in C5meme), Brainy's
 *  spot on the coping + the confetti above him, the hook band in C1hook (top 12-37 %: only soft sky behind the letters, never the sun or a
 *  bright bulb), the watermark corner. Loop-safe idles only (cyc()): the bulbs' sway, a flag / bunting flutter, birds far off. */
export const ROOFD = {
  groundY: GROUND_Y, bean: BEAN_L, head: BEAN_HEAD, parapetZ: PARAPET_Z, parapetH: PARAPET_H, parapetT: PARAPET_T, parapetX0: PARAPET_X0, parapetX1: PARAPET_X1,
  brainy: BRAINY_ROOF, posts: ROOF_POSTS, postH: ROOF_POST_H, planters: ROOF_PLANTERS, cityZ0: CITY_Z0, sunBearing: SUN_BEARING.roof,
};
/** THE REWARD ROOM (local to BRAIN; shots 2 + 4). Yours: a ROUND, cheerful cartoon room inside his skull, a little like a cosy arcade (warm
 *  plum + gold quilted wall panels with brass trim: cute, never anatomical: no brain folds, no veins; a DOMED ribbed ceiling peaking at ceil
 *  with a round HATCH at discoUp where the disco ball lives; a teal + gold patterned floor; a front wall behind every camera; NO floating box
 *  set), TWO round EYE WINDOWS high on the back wall (eyeWin[i], eyeWinD: brass rims, open glass) and the rooftop SKY outside them (the
 *  golden sky + the low sun painted / a sun sprite = a visible source; a few rooftops at the bottom edge). Keep the back wall PLAIN round the
 *  song screen (screen, screenW x screenH + 0.12: body's) and the "BEFORE!" sign's spot (before), the machine (machine, machineW x machineD x
 *  machineH: body's) + the coin pile (coinPile), Brainy's post (brainy + 0.4 m), the crew's spots (crew), the disco ball's drop (discoUp ->
 *  disco, discoR) and the four stage-spot cans on the ceiling rim (spots: body's cans; their light is lightfx's). Dressing: wall sconces
 *  (warm), a gold trim rail, cushions. The room reads violet party-dark in "party" (after 509). Keep the watermark corner plain (top-left of
 *  C2room, C2bar, C2food, C4party + every glide). */
export const BRAIND = {
  groundY: GROUND_Y, x0: BR_X0, x1: BR_X1, backZ: BR_BACK_Z, frontZ: BR_FRONT_Z, ceil: BR_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  screen: SCREEN_C, screenW: SCREEN_W, screenH: SCREEN_H, machine: MACHINE_C, machineW: MACHINE_W, machineD: MACHINE_D, machineH: MACHINE_H,
  coinPile: COIN_PILE_C, brainy: BRAINY_L, discoUp: DISCO_UP, disco: DISCO_C, discoR: DISCO_R, spots: STAGE_SPOTS, crew: CREW_L, before: BEFORE_C,
  sunBearing: SUN_BEARING.brain,
};
/** THE LAB (local to LAB; shot 3). Yours: a bright, clean cartoon RESEARCH LAB (mint walls, pale tiles, a white ceiling with soft panel
 *  lights, a front wall behind every camera; NO floating box set), TALL WINDOWS in the back wall (labWin[i], labWinW x labWinH: the low sun +
 *  a sky outside = a visible source; long warm beams across the floor toward the lens are lightfx's), white benches along the side walls
 *  (props dress them with round flasks). Keep clear: THE SCANNER (the bed bed / bedL x bedW / bedY + the dome dome / domeR + its console:
 *  body's) + BEAN on it, THE MONITOR (monitor, monitorW x monitorH: body's), the scientist (sci + 0.4 m). Keep the watermark corner plain
 *  (top-left of C3scan). */
export const LABD = {
  groundY: GROUND_Y, x0: LAB_X0, x1: LAB_X1, backZ: LAB_BACK_Z, frontZ: LAB_FRONT_Z, ceil: LAB_CEIL, wallT: WALL_T, labWin: LAB_WIN_C, labWinW: LAB_WIN_W,
  labWinH: LAB_WIN_H, bed: BED_C, bedL: BED_L, bedW: BED_W, bedY: BED_Y, dome: DOME_C, domeR: DOME_R, monitor: MONITOR_C, monitorW: MONITOR_W,
  monitorH: MONITOR_H, sci: SCI_L, sunBearing: SUN_BEARING.lab,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is the disco ball) */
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
/** the rooftop shots' watermark test (1, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 5], c, rad);
/** the reward-room shots' watermark test (2, 4) */
export const inWatermarkBrain = (c: THREE.Vector3, rad: number) => inWatermarkOf([2, 4], c, rad);
/** the lab shot's watermark test (3) */
export const inWatermarkLab = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad);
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
