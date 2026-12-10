// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BEAN_L, HEDGE_Z, DECK_L, CRATE_L, CRATE_H, BEAN2_L, BENCH_L, BENCH_H,
  SHED_L, BEAN3_L, FENCE_Z, CHART_L, SQ_L, EASEL_L, HILL_L, HILL_H, SUN_BEARING, NOSE_L, HANDS_L,
  EYE_BACK_Z, EYE_HW, EYE_CEIL, WIN_L, WIN_R, LID_Y0, LID_Y1, EYE_SUN_BEARING, EYE_SUN_EL, RED_L, GREEN_L, BLUE_L, DESK_H, DIAL_D, YELLOW_L, YELLOW_W, YELLOW_H,
  DEN_BACK_Z, DEN_HW, DEN_CEIL, TABLE_L, TABLE_H, PHONE_L, PHONE_W, PHONE_H, LAMP_L, DEN_BEAN_L,
  ST_BACK_Z, ST_HW, ST_CEIL, CANVAS_L, CANVAS_W, CANVAS_H, PAINTER_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BACK GARDEN (local to HOME; shots 1, 8) = the twonose garden (sets_garden.ts, inherited). THE HOOK SPOT (bean: BEAN's soles; a low
 *  HEDGE at hedgeZ). THE STARE PORTRAIT (C1stare looks straight at nose): what sits behind his head + shoulders is the WHOLE background of the
 *  afterimage: a calm, smooth, SATURATED warm gold sky gradient + the hedge top behind his shoulders (no sun disc, no tree crown, no roof, no
 *  bird, no cloud edge crossing his head: every high-contrast edge there becomes a ghost edge on the white). hands = his raised hands in frame
 *  0 (the loop ripple's origin). The workbench / fence spots are out of every camera. CAMERA SPACE z > 0.3 in front of bean EMPTY. */
export const GARDEND = {
  groundY: GROUND_Y, bean: BEAN_L, hedgeZ: HEDGE_Z, deck: DECK_L, nose: NOSE_L, hands: HANDS_L, crate: CRATE_L, crateH: CRATE_H, bean2: BEAN2_L,
  bench: BENCH_L, benchH: BENCH_H, shed: SHED_L, bean3: BEAN3_L, fenceZ: FENCE_Z, chart: CHART_L, sq: SQ_L, easel: EASEL_L, hill: HILL_L,
  hillH: HILL_H, sunBearing: SUN_BEARING,
};
/** THE SENSOR ROOM (local to EYE; shots 3 + 4): a CLOSED control room inside the eye (floor groundY, back wall backZ, side walls +-hw,
 *  ceiling ceil). THE PUPIL WINDOW: round, radius winR, centred on win, its iris-ring frame (yours), its OUTSIDE VIEW (sky + far hills + the
 *  low sun on sunBearing / sunEl: yours; the BLUE / WHITE view states are body's light panel just behind the glass, or yours: agree with b,
 *  default = body's `WindowView`); THE EYELID SHUTTER roller blind (lid0 = its bottom edge half down, lid1 = fully up: body animates it on
 *  turnAt.shutter; you build its housing box at the window top). The crew desks (yours: chunky wooden consoles, top deskH, in front of red /
 *  green / blue soles; the round DIALS on their fronts are body's, dialD across). The "YELLOW!" sign's FRAME + two drop rods from the ceiling
 *  at yellow (yellowW x yellowH: yours; the glowing face + text are body's). Dressing: pipes, a little clock, cable runs, warm wall lamps (a
 *  visible bulb), never in the watermark corner. */
export const EYED = {
  groundY: GROUND_Y, backZ: EYE_BACK_Z, hw: EYE_HW, ceil: EYE_CEIL, win: WIN_L, winR: WIN_R, lid0: LID_Y0, lid1: LID_Y1, sunBearing: EYE_SUN_BEARING,
  sunEl: EYE_SUN_EL, red: RED_L, green: GREEN_L, blue: BLUE_L, deskH: DESK_H, dialD: DIAL_D, yellow: YELLOW_L, yellowW: YELLOW_W, yellowH: YELLOW_H,
};
/** THE DEN (local to DEN; shots 5 + 6): a CLOSED cosy living room at dusk (floor, back wall backZ, side walls +-hw, ceiling ceil): a sofa
 *  along the back wall, a WINDOW with blue dusk outside (screen-left), the TABLE LAMP at lamp (a visible bulb under a warm shade), a rug, the
 *  COFFEE TABLE at table (top tableH; yours), the PHONE STAND + the phone body at phone (phoneW x phoneH screen; the slab is yours, the lit
 *  WHITE screen + dot are body's). bean = BEAN's soles in the meme (keep clear). */
export const DEND = { groundY: GROUND_Y, backZ: DEN_BACK_Z, hw: DEN_HW, ceil: DEN_CEIL, table: TABLE_L, tableH: TABLE_H, phone: PHONE_L, phoneW: PHONE_W, phoneH: PHONE_H, lamp: LAMP_L, bean: DEN_BEAN_L };
/** THE STUDIO (local to STUDIO; shot 7): a CLOSED attic art studio inside the brain (floor, back wall backZ, side walls +-hw, a pink
 *  brain-fold plaster ceiling at ceil): a ROUND WINDOW with a low sun (screen-left on the back wall), a hanging warm LAMP (visible bulb), the
 *  EASEL (yours) holding the canvas at canvas (canvasW x canvasH; the painting is props'), paint pots, brush jars. painter = the painter's
 *  soles (keep clear). */
export const STUDIOD = { groundY: GROUND_Y, backZ: ST_BACK_Z, hw: ST_HW, ceil: ST_CEIL, canvas: CANVAS_L, canvasW: CANVAS_W, canvasH: CANVAS_H, painter: PAINTER_L };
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
/** (inherited garden kit) 0 = the golden garden .. 1 = dusk: no dusk in this short (every garden shot is gold) */
export const duskAt = (_id: number, _f: number) => 0;
void smooth;

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
let GCAMS: CS[] | null = null;
/** true when a sphere (world centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a
 *  margin) of any garden camera: dressing there is dropped (QA: the corner stays plain sky / hedge) */
export const inWatermark = (c: THREE.Vector3, rad: number) => {
  GCAMS ??= camSamples([1, 8]);
  const d = new THREE.Vector3();
  for (const C of GCAMS) {
    d.copy(c).sub(C.p);
    const z = d.dot(C.f);
    if (z < 0.3) continue;
    const x = d.dot(C.r) / (z * C.th), y = d.dot(C.u) / (z * C.tv), rx = rad / (z * C.th), ry = rad / (z * C.tv);
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};
/** (inherited garden kit) no garden sunset camera in this short: nothing is dropped */
export const blocksSunset = (_c: THREE.Vector3, _rad: number, _top: number) => false;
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
