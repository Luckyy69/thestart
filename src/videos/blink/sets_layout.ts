// OWNER: agent a (sets). "Blink Blackout": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, RAIL_Z, RAIL_H, PROM_X0, PROM_X1, BEACH_Y, SEA_Z0, PROM_LAMPS, PROM_LAMP_H, CLOCK_C, CLOCK_R, CLOCK_YAW,
  ED_X0, ED_X1, ED_BACK_Z, ED_FRONT_Z, ED_CEIL, EYE_WIN_C, EYE_WIN_D, SCREEN_C, SCREEN_W, SCREEN_H, EDIT_SIGN_C, EDIT_SIGN_W, EDIT_SIGN_H,
  PROJ_C, PROJ_LENS, DESK_C, DESK_W, DESK_D, DESK_Y, EDITOR_L, BIN_C, BIN_R, BIN_H, STAMP_C,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PROMENADE (local to PROM; shots 1, 2, 4). Yours: a sunny cartoon SEASIDE PROMENADE at golden hour that reaches the horizon (never a
 *  floating box set): warm sandstone PAVING (flags, soft AO), a mint-green painted iron RAILING behind BEAN (railZ, railH, x0..x1), the
 *  promenade wall dropping to golden SAND (beachY) and the turquoise SEA from seaZ0 to the horizon (sparkles on the water are lightfx's),
 *  white LAMP POSTS (lamps, lampH), striped BEACH HUTS + bunting along the promenade (screen-left / right, never behind BEAN's head), a far
 *  headland / pier silhouette in the haze (no signs, no words, no logos); the LOW SUN over the sea (sunBearing: world draws THE SUN DISC; in
 *  C2clock it sits low over the water: keep that patch of sky + sea open). THE DAY CLOCK's spot (clock, clockR, clockYaw: body's sign + pole:
 *  keep 0.3 m round it clear). Keep clear: BEAN's zone (0.6 m round bean / head, incl. the "whoa" hands, the CLICKER + the BLACKOUT / FOLLOW
 *  boards SCREEN-RIGHT of his head), the hook band in C1hook (top 12-37 %: only soft sky behind the letters, never the sun or a bright lamp),
 *  the watermark corner. Loop-safe idles only (cyc()): the bunting flutter, gulls far off, the sea swell. */
export const PROMD = {
  groundY: GROUND_Y, bean: BEAN_L, head: BEAN_HEAD, railZ: RAIL_Z, railH: RAIL_H, x0: PROM_X0, x1: PROM_X1, beachY: BEACH_Y, seaZ0: SEA_Z0,
  lamps: PROM_LAMPS, lampH: PROM_LAMP_H, clock: CLOCK_C, clockR: CLOCK_R, clockYaw: CLOCK_YAW, sunBearing: SUN_BEARING.prom,
};
/** THE EDITING ROOM (local to EDIT; shot 3). Yours: an old CINEMA-STYLE CUTTING ROOM inside his skull (cosy, cute, never anatomical: walnut
 *  wall panelling with brass trim, a deep red carpet, a coffered ceiling, a front wall behind every camera; NO floating box set), deep red
 *  VELVET CURTAINS swagged either side of the cinema screen (screen, screenW x screenH: body's screen; keep +0.12 round it), the "EDITING
 *  ROOM" marquee spot above it (editSign, editSignW x editSignH: body's plate), two small round EYE WINDOWS high in the back wall corners
 *  (eyeWin[i], eyeWinD: brass rims, open glass, the golden sky + THE LOW SUN outside: a painted sun = a visible source), film-can shelves +
 *  framed (wordless) movie-poster shapes on the side walls, a wall clock without numbers. Keep clear: THE PROJECTOR + its stand (proj, lens:
 *  body's) + the beam path to the screen, THE DESK (desk, deskW x deskD, deskY: body's) + THE EDITOR (editor + 0.4 m), THE BIN (bin, binR,
 *  binH), the stamp corner (stamp). The room reads DIM ("editdark") until the lamp switches on at 407 ("projector"); nothing in the shell
 *  moves. Keep the watermark corner plain (top-left of C3room, C3desk + the glide). */
export const EDITD = {
  groundY: GROUND_Y, x0: ED_X0, x1: ED_X1, backZ: ED_BACK_Z, frontZ: ED_FRONT_Z, ceil: ED_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  screen: SCREEN_C, screenW: SCREEN_W, screenH: SCREEN_H, editSign: EDIT_SIGN_C, editSignW: EDIT_SIGN_W, editSignH: EDIT_SIGN_H, proj: PROJ_C,
  lens: PROJ_LENS, desk: DESK_C, deskW: DESK_W, deskD: DESK_D, deskY: DESK_Y, editor: EDITOR_L, bin: BIN_C, binR: BIN_R, binH: BIN_H, stamp: STAMP_C,
  sunBearing: SUN_BEARING.edit,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is the projector lamp) */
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
/** the promenade shots' watermark test (1, 2, 4) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 4], c, rad);
/** the editing-room shot's watermark test (3) */
export const inWatermarkEdit = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad);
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
