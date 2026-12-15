// OWNER: agent a (sets). "Someone Staring": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  TABLE_C, TABLE_Y, TABLE_R, CHAIR_C, SEAT_Y, CHAIR_BACK_Y, BEAN_SEAT, BEAN_HEAD_SIT, BEAN_CARD_Z, STATUE_C, PLINTH_W, PLINTH_H, STATUE_H, STATUE_YAW,
  PLAZA_TABLES, CAFE_Z, PLAZA_LAMPS,
  BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, EYE_WIN_C, EYE_WIN_D, DIAL_C, DIAL_R, BEACON_C, GUARD_DESK_C, DESK_W, DESK_D, DESK_TOP, GUARD_L,
  VIEW_GROUND_Y, VIEW_Z0, FAR_BENCH_C, FAR_SEAT, SHAPE_C,
  LAB_X0, LAB_X1, LAB_BACK_Z, LAB_FRONT_Z, LAB_CEIL, LAB_WIN_C, LAB_WIN_W, LAB_WIN_H, SCI_L, CARDS_C, CARD_W, CARD_H, TESTER_SEATS, TESTER_BTN, BAR_C, BAR_W, BAR_H,
  BAR_LABEL_C,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PLAZA (local to PLAZA; shots 1, 5). Yours: a sunny cartoon TOWN PLAZA with a café terrace at golden hour that reaches the horizon (never
 *  a floating box set): warm terracotta PAVING (a soft herringbone / big tiles), cream + apricot café FACADES behind (cafeZ: shuttered windows,
 *  a red-and-cream striped AWNING, window boxes), potted bay trees, warm LANTERNS (lamps: visible practicals), a fountain far off, rooftops +
 *  hazy far hills under the LOW SUN (sunBearing; world draws THE SUN DISC: in C5meme it sits low BESIDE the statue: keep that patch of sky open;
 *  tell the lead if a facade covers it). BEAN's CAFÉ TABLE (table: a round marble top tableR at tableY on one dark-green cast-iron stem + a
 *  round foot) + his BISTRO CHAIR (chair: rattan seat at seatY, a curved back rail at chairBackY), other bistro tables at tables. THE STATUE +
 *  plinth are body's (statue, plinthW, plinthH, statueH, statueYaw: keep 0.4 m clear round them + the sky behind the statue's head in C5meme).
 *  Keep clear: BEAN's card zone (0.6 m round headSit, his elbows on the table edge, the mug at his chest, the FOLLOW sign SCREEN-RIGHT of his
 *  head in C5meme, the guard's cameo + sign above his head), the spin (his whole upper body sweeping toward the statue). Nothing tall or bright
 *  under the hook band in C1hook (top 12-37 %), nothing in the watermark corner. Loop-safe idles only (cyc()): the awning flutter, lantern
 *  flicker, a fountain shimmer. */
export const PLAZAD = {
  groundY: GROUND_Y, table: TABLE_C, tableY: TABLE_Y, tableR: TABLE_R, chair: CHAIR_C, seatY: SEAT_Y, chairBackY: CHAIR_BACK_Y, beanSeat: BEAN_SEAT,
  headSit: BEAN_HEAD_SIT, beanZ: BEAN_CARD_Z, statue: STATUE_C, plinthW: PLINTH_W, plinthH: PLINTH_H, statueH: STATUE_H, statueYaw: STATUE_YAW,
  tables: PLAZA_TABLES, cafeZ: CAFE_Z, lamps: PLAZA_LAMPS, sunBearing: SUN_BEARING.plaza,
};
/** GAZE HQ (local to BRAIN; shots 2 + 4). Yours: a ROUND, cosy cartoon SECURITY OFFICE inside his skull (deep navy-teal quilted wall panels
 *  with brass trim: cute, never anatomical: no brain folds, no veins; a DOMED ribbed ceiling peaking at ceil; a warm wood floor + a round
 *  mustard rug; a front wall behind every camera; NO floating box set), TWO BIG round EYE WINDOWS in the back wall (eyeWin[i], eyeWinD: thick
 *  brass rims, a little brass "eyelid" hood over each, open glass) and THE VIEW outside them: the far side of the plaza in the low sun
 *  (viewGroundY raised so it reads through the windows; from viewZ0 back: paving, café facades, a fountain, trees, rooftops, sky + the low
 *  sun painted / a sun sprite = a visible source; farBench = THE FAR STRANGER's bench (cast sits him at farSeat); keep the shape spots clear:
 *  shapes.coat / pigeon (a low wall ledge for it) / poster (a plain wall or a board to hang it on)); plain wall round THE GAZE-O-METER (dial,
 *  dialR + 0.15) + THE BEACON (beacon) (both body's); the guard's desk (desk, deskW x deskD, deskTop) is body's: keep the guard's spot
 *  (guard + 0.4 m) clear. Dressing: a coat hook with a spare cap, a filing cabinet, a wall clock (no numbers needed), cables along the
 *  skirting, a cosy wall lamp (a warm source). The view dims in "alarm" (dusk blue). Keep the watermark corner plain (top-left of C2dial,
 *  C2view, C2snap, C4alarm + every glide). */
export const BRAIND = {
  groundY: GROUND_Y, x0: BR_X0, x1: BR_X1, backZ: BR_BACK_Z, frontZ: BR_FRONT_Z, ceil: BR_CEIL, wallT: WALL_T, eyeWin: EYE_WIN_C, eyeWinD: EYE_WIN_D,
  dial: DIAL_C, dialR: DIAL_R, beacon: BEACON_C, desk: GUARD_DESK_C, deskW: DESK_W, deskD: DESK_D, deskTop: DESK_TOP, guard: GUARD_L,
  viewGroundY: VIEW_GROUND_Y, viewZ0: VIEW_Z0, farBench: FAR_BENCH_C, farSeat: FAR_SEAT, shapes: SHAPE_C, sunBearing: SUN_BEARING.brain,
};
/** THE LAB (local to LAB; shot 3). Yours: a bright, clean cartoon RESEARCH LAB (mint walls, pale tiles, a white ceiling with soft panel
 *  lights, a front wall behind every camera; NO floating box set), TALL WINDOWS in the back wall (labWin[i], labWinW x labWinH: the low sun +
 *  a sky outside = a visible source; long warm beams across the floor toward the lens are lightfx's), white lab benches along the side walls
 *  with round flasks (props'). Keep clear: the scientist (sci + 0.4 m), the card easel (cards, cardW x cardH: body's), the three testers'
 *  stools + their button pedestals (testers, testerBtn: body's pedestals), the bar meter + its plate on the back wall (bar, barW x barH,
 *  barLabel: body's: plain wall round it). Keep the watermark corner plain (top-left of C3cards, C3row + the glide). */
export const LABD = {
  groundY: GROUND_Y, x0: LAB_X0, x1: LAB_X1, backZ: LAB_BACK_Z, frontZ: LAB_FRONT_Z, ceil: LAB_CEIL, wallT: WALL_T, labWin: LAB_WIN_C, labWinW: LAB_WIN_W,
  labWinH: LAB_WIN_H, sci: SCI_L, cards: CARDS_C, cardW: CARD_W, cardH: CARD_H, testers: TESTER_SEATS, testerBtn: TESTER_BTN, bar: BAR_C, barW: BAR_W,
  barH: BAR_H, barLabel: BAR_LABEL_C, sunBearing: SUN_BEARING.lab,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is the alarm beacon) */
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
/** the plaza shots' watermark test (1, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 5], c, rad);
/** the brain shots' watermark test (2, 4) */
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
