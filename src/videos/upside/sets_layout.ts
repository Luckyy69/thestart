// OWNER: agent a (sets). "Upside Down": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, TUFT_R, TREE_C, PUFF_C, PUFF_R,
  EY_X0, EY_X1, EY_BACK_Z, EY_FRONT_Z, EY_CEIL, LENSWIN_C, LENSWIN_R, LENS_PLATE_C, LENS_PLATE_W, LENS_PLATE_H, SCREEN_C, SCREEN_W, SCREEN_H,
  SCREEN_CURVE_R, SEAT_ROWS, SEAT_X0, SEAT_X1, SEAT_H, DESK_C, DESK_W, DESK_D, DESK_H, BRAINY_L,
  ST_X0, ST_X1, ST_BACK_Z, ST_FRONT_Z, ST_CEIL, FLIP_Y, CHANDELIER_C, SCI_L, GOGGLE_STAND_C, TEA_TABLE_C, HATSTAND_C, CAL_EASEL_C, SCI_DESK_C,
  WINDOW_C, WINDOW_W, WINDOW_H, SHELF_C, SHELF_W, SHELF_H, BOOK_GAG_C, CLOCK_C,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place, UNFLIPPED) ----------------
/** THE PARK (local to PARK; shots 1 + 4). Yours: a golden-hour park LAWN that reaches a far horizon (never a floating box set): lush painted
 *  grass (soft AO, clover + daisy dots, long sun shadows), THE SHADE TREE screen-left (tree: a big round painted canopy, warm rim on its sun
 *  side, blue shade under it), far trees + bushes, soft far HILLS + a little far town (warm roofs, NO text), a peach-to-lilac sky with a few
 *  soft clouds; THE LOW SUN at sunBearing (world draws THE SUN DISC). IT IS SEEN UPSIDE DOWN in shot 1 + the loop (flipAt PI: the lawn + the
 *  trees hang from the TOP of the frame, the sky + THE SUN fill the BOTTOM): it must read as a lovely park BOTH ways up; in the flipped frame
 *  the top band (the hook text 12-31 %) shows the far lawn / tree canopy: keep it calm (no busy edges behind the letters) and the
 *  watermark corner plain. Keep clear: BEAN (0.6 m round bean / beanHead), his TURF TUFT (tuftR: props', upright), THE "?" PUFF (puff,
 *  puffR + 0.15 m), the FOLLOW board SCREEN-LEFT of his head (shot 4). Loop-safe idles only (cyc()): grass sway, leaf flutter, far birds
 *  (never lined up on BEAN's hair). */
export const PARKD = { groundY: GROUND_Y, bean: BEAN_L, beanHead: BEAN_HEAD, tuftR: TUFT_R, tree: TREE_C, puff: PUFF_C, puffR: PUFF_R, sunBearing: SUN_BEARING.park };
/** THE EYE CINEMA (local to EYE; shot 2). Yours: a COSY CARTOON CAMERA-OBSCURA CINEMA (a closed room: x0..x1, back wall backZ (THE SCREEN
 *  wall), front wall frontZ (THE LENS WINDOW wall), ceil): plum-red velvet walls with gold trim + soft pleated curtains framing the screen,
 *  a warm wood floor with a red runner, a soft ceiling with a gold rosette, little shell SCONCES on the side walls (warm, visible light
 *  sources), THE ROUND LENS WINDOW (lensWin, lensWinR: a chunky brass ring + warm glass in the front wall; through it the golden park,
 *  UPRIGHT, softly blurred: a painted backdrop plane behind the glass is fine), the proscenium / frame round the screen area (screen,
 *  screenW x screenH, curveR: the screen surface + picture are body's: leave that area EMPTY). NEVER an eyeball: no veins, no anatomy; it is
 *  a CINEMA. Keep clear: the "LENS" plate (lensPlate: body's), the seat rows (seatRows, seatX0..seatX1, seatH: props'), Brainy's desk (desk,
 *  deskW x deskD x deskH: body's) + Brainy (brainy), the camera path of THE TURN (story RIDE[2]: x 0..1, y ~1.6, z -0.9..2.4), the watermark
 *  corner. */
export const EYED = {
  groundY: GROUND_Y, x0: EY_X0, x1: EY_X1, backZ: EY_BACK_Z, frontZ: EY_FRONT_Z, ceil: EY_CEIL, wallT: WALL_T, lensWin: LENSWIN_C, lensWinR: LENSWIN_R,
  lensPlate: LENS_PLATE_C, lensPlateW: LENS_PLATE_W, lensPlateH: LENS_PLATE_H, screen: SCREEN_C, screenW: SCREEN_W, screenH: SCREEN_H, curveR: SCREEN_CURVE_R,
  seatRows: SEAT_ROWS, seatX0: SEAT_X0, seatX1: SEAT_X1, seatH: SEAT_H, desk: DESK_C, deskW: DESK_W, deskD: DESK_D, deskH: DESK_H, brainy: BRAINY_L,
  sunBearing: SUN_BEARING.eye,
};
/** THE STUDY (local to STUDY; shot 3). Yours: an 1890s gentleman-scientist's STUDY (a closed room: x0..x1, backZ, a front wall frontZ behind
 *  every camera, ceil = 2 x flipY): deep green striped wallpaper over dark wood wainscot panels, a moulded ceiling with a centre rosette
 *  round the chandelier's stem, built-in BOOKSHELVES (shelf, shelfW x shelfH: full of chunky books; the meme's sliding book at bookGag is
 *  props'), a tall WINDOW (window, windowW x windowH) with a violet DUSK view (far rooftops + chimneys, a first star; no text), heavy curtains,
 *  a framed LANDSCAPE painting (never a portrait). IT IS SEEN UPSIDE DOWN after THE ROLL (341-372 -> 586): the CEILING becomes "the floor"
 *  under the scientist's feet (give it a lovely moulded pattern + a soft AO edge so his soles read as standing on it) and the floor + rug
 *  hang from the top of the frame. Keep clear: the chandelier (chandelier: body's), the scientist's spot (sci + 0.6 m) and his UPRIGHT
 *  things (gogglePed, teaTable, hatStand, calEasel: body's / cast's; they stand on the floor before THE ROLL and on the CEILING after it, at
 *  the mirrored spots: keep ~0.5 m round each clear on BOTH the floor and the ceiling), the desk (sciDesk: props'), the clock (clock:
 *  props'), the watermark corner (both ways up). */
export const STUDYD = {
  groundY: GROUND_Y, x0: ST_X0, x1: ST_X1, backZ: ST_BACK_Z, frontZ: ST_FRONT_Z, ceil: ST_CEIL, flipY: FLIP_Y, wallT: WALL_T, chandelier: CHANDELIER_C,
  sci: SCI_L, gogglePed: GOGGLE_STAND_C, teaTable: TEA_TABLE_C, hatStand: HATSTAND_C, calEasel: CAL_EASEL_C, sciDesk: SCI_DESK_C,
  window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H, shelf: SHELF_C, shelfW: SHELF_W, shelfH: SHELF_H, bookGag: BOOK_GAG_C, clock: CLOCK_C,
  sunBearing: SUN_BEARING.study,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is THE STUDY's gas chandelier) */
export const duskAt = (_id: number, _f: number) => 0;

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4, still = false, holdRoll = false): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      if (still) { const n = camAt(id, Math.min(f + 1, s.b - 0.01)); if (Math.hypot(n.pos[0] - c.pos[0], n.pos[1] - c.pos[1], n.pos[2] - c.pos[2]) > 0.002) continue; }
      if (holdRoll && Math.abs(Math.sin(c.roll)) > 0.05) continue;   // (park landscape) only the frames held upright or fully flipped
      const r0 = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u0 = new THREE.Vector3().crossVectors(r0, fw);
      // THE ROLL (camAt.roll includes story flipAt): the screen's right / up turn with it, so the watermark test follows the flipped frame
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
export const inWatermarkOf = (ids: number[], c: THREE.Vector3, rad: number, still = false, hidden?: (cam: THREE.Vector3) => boolean, holdRoll = false) => {
  const key = ids.join(",") + (still ? "s" : "") + (holdRoll ? "h" : "");
  let cams = WCAMS.get(key);
  if (!cams) { cams = camSamples(ids, 3, still, holdRoll); WCAMS.set(key, cams); }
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
/** the park shots' watermark test (1, 4; incl. the flipped frames) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 4], c, rad);
/** the park LANDSCAPE's watermark test (1, 4): only the frames held upright or fully flipped (the park's trees + hedges are landscape: THE
 *  ROLL's sweep 648-676 may pass the corner over them, as it passes over the lawn + sky) */
export const inWatermarkLand = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 4], c, rad, false, undefined, true);
/** the eye cinema's watermark test on the HELD frames only (C2lens / C2screen / C2desk; THE TURN sweeps every wall through the corner) */
export const inWatermarkEyeHeld = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad, true);
/** the study's DRESSING test (3: the book rows) on the HELD frames only (no glide, no mid-roll frame: THE ROLL sweeps the corner across the
 *  whole room for a few frames, as it sweeps across the walls) */
export const inWatermarkStudyHeld = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad, true, undefined, true);
/** the eye cinema's watermark test (2) */
export const inWatermarkEye = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
/** the study's watermark test (3; incl. the flipped frames after THE ROLL) */
export const inWatermarkStudy = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad);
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
