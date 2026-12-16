// OWNER: agent a (sets). "Brainwash": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BR_X0, BR_X1, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, BED_X0, BED_X1, BED_Z0, BED_Z1, MATTRESS_Y, HEADBOARD_Y, BEAN_CARD_Z, BEAN_HEAD_BED, BEAN_SIT_HEAD,
  QUILT_Y, NIGHTSTAND_C, NIGHTSTAND_W, NIGHTSTAND_TOP, CLOCK_C, CLOCK_R, WINDOW_C, WINDOW_W, WINDOW_H, SILL_Y, TRASH_C, BEDTABLE_C, BEDTABLE_W,
  BEDTABLE_D, FOLLOW_C, FOLLOW_W, FOLLOW_H,
  BH_CENTER, BH_R, BH_CEIL, BH_BACK_Z, BH_LAMP_Y, TUB_C, TUB_R, TUB_H, FOAM_Y, FAUCET_C, DUCK_C, BRAINY_TUB, LAMP_BTN_C, LAMP_BTN_R, OUTFLOW_C,
  OUTFLOW_W, OUTFLOW_H, BH_WIN_C, BH_WIN_R,
  CELL_COLS, CELL_ROWS, CELL_D, CELL_Y0, CELL_Z, GAP0, STREAM_Y, STREAM_DZ, STREAM_X,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BEDROOM (local to BEDROOM; shots 1, 4, 5). Yours: the SHELL of a cosy CLOSED GENERIC bedroom (x0..x1, backZ, a front wall frontZ
 *  behind every camera, a flat ceiling at ceil): soft periwinkle walls with a faint star-dot wallpaper (BW_PAL bedWall / wallStar), a honey
 *  wood floor + a round rug, skirting + a ceiling cove, a framed soft picture (no text), THE WINDOW (window, windowW x windowH, the sill top at
 *  sill: a cream frame + sill, curtains drawn open, a real OPENING onto the sky + far ROOFTOPS (no logos, no signs, no text) and the DISCS
 *  painted IN the pane: THE DUSK SUN low above the sill (story sunAt.up), THE MOON (sunAt.moon, shot 4), THE MORNING SUN higher in the pane
 *  (sunAt.morn, shot 5; sliding down to the dusk spot 770-800 = THE LOOP)). Keep clear: the bed + nightstand + alarm clock + bed table + trash
 *  pile (props' / body's / cast's), BEAN's card plane (beanCardZ) + his head lying / sitting (beanHead / beanSit: 0.6 m), the FOLLOW board
 *  (follow), every camera, the watermark corner (inWatermark). Loop-safe idles only (cyc()). LEAD PLACEHOLDER: sets_room.ts = the brainfuel
 *  living-room shell: REBUILD it into the bedroom (keep the window's painted-disc logic: discAt / WIN_RECT feed lightfx). */
export const BEDD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: BR_X0, x1: BR_X1, backZ: BR_BACK_Z, frontZ: BR_FRONT_Z, ceil: BR_CEIL,
  bedX0: BED_X0, bedX1: BED_X1, bedZ0: BED_Z0, bedZ1: BED_Z1, mattressY: MATTRESS_Y, headboardY: HEADBOARD_Y, beanCardZ: BEAN_CARD_Z,
  beanHead: BEAN_HEAD_BED, beanSit: BEAN_SIT_HEAD, quiltY: QUILT_Y, stand: NIGHTSTAND_C, standW: NIGHTSTAND_W, standTop: NIGHTSTAND_TOP,
  clock: CLOCK_C, clockR: CLOCK_R, window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H, sill: SILL_Y, trash: TRASH_C,
  bedTable: BEDTABLE_C, bedTableW: BEDTABLE_W, bedTableD: BEDTABLE_D, follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H,
};
/** THE BATH (local to BATH; shot 2). Yours: the BATHHOUSE SHELL: a cosy ROUND room (the curved wall a circle of radius r round center, the
 *  floor at groundY: teal tiles with a round mosaic medallion under the tub, a shallow tiled dome at ceil with a soft round skylight ring),
 *  the curved wall in cream + mint TILES (a wainscot band, a rolled tile trim), the ring of warm round WALL LAMPS + the blue NIGHT-WASH lamps
 *  between them at lampY (each in its own cup: no strings, no wires, no pipes), THE OUTFLOW ARCH (outflow, outflowW x outflowH: a round tiled
 *  arch opening at floor level in the back wall, a soft dark-teal inside, the wash + junk leave through it: NO pipe, NO grate bars), THE
 *  PORTHOLE (win, winR: a round brass-rimmed window, its view a painted cosy dusk sky), a towel hook with a fluffy towel (no text), a little
 *  plant. Never anatomical (no folds, no pink, no tubes, no pipes, no plumbing). Keep clear: THE TUB + faucet head + duck + foam (tub*:
 *  body's), THE LAMP BUTTON (button: body's), THE WASH water sheet + junk (props'), Brainy (cast), every camera, the watermark corner
 *  (inWatermarkBath: plain tiled wall / dome). LEAD PLACEHOLDER: sets_bath.ts = the brainfuel round cockpit shell re-pointed. */
export const BATHD = {
  groundY: GROUND_Y, center: BH_CENTER, r: BH_R, ceil: BH_CEIL, backZ: BH_BACK_Z, lampY: BH_LAMP_Y, tub: TUB_C, tubR: TUB_R, tubH: TUB_H,
  foamY: FOAM_Y, faucet: FAUCET_C, duck: DUCK_C, seat: BRAINY_TUB, button: LAMP_BTN_C, buttonR: LAMP_BTN_R, outflow: OUTFLOW_C,
  outflowW: OUTFLOW_W, outflowH: OUTFLOW_H, win: BH_WIN_C, winR: BH_WIN_R, keyBearing: SUN_BEARING.bath,
};
/** THE CELLS (local to CELLS; shot 3). Yours: the CELL GARDEN's SHELL: a closed soft dome (a dim cool navy-violet backdrop, ceBack, with
 *  soft out-of-focus glowing pastel bubbles far behind: no stars that read as space, no anatomy), a soft floor fading into it; the faint
 *  aqua glow of the night wash from below. Keep clear: the cell wall (cols x rows round the grid: body's), THE STREAM channel (streamY:
 *  props'), Brainy's float, every camera, the watermark corner (inWatermarkCells). LEAD PLACEHOLDER: sets_cells.ts. */
export const CELLSD = {
  groundY: GROUND_Y, cols: CELL_COLS, rows: CELL_ROWS, d: CELL_D, y0: CELL_Y0, z: CELL_Z, gap0: GAP0, streamY: STREAM_Y, streamDz: STREAM_DZ,
  streamX: STREAM_X, keyBearing: SUN_BEARING.cells,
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
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};
/** the bedroom shots' watermark test (1, 4, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 4, 5], c, rad);
/** the bath's watermark test (2) */
export const inWatermarkBath = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
/** the cells' watermark test (3) */
export const inWatermarkCells = (c: THREE.Vector3, rad: number) => inWatermarkOf([3], c, rad);
/** THE BEDROOM's warm-sky amount (0 = "night" .. 1 = "dusk" / "morning"), blended through LOOK_RAMPS exactly like world.lookAt: drives the
 *  window's sky cards + painted discs + the room light fx. 0 outside the bedroom. */
const SKY_RIG: Partial<Record<Look, { d: number }>> = { night: { d: 0 }, dusk: { d: 1 }, morning: { d: 1 } };
export const warmSkyAt = (id: number, f: number) => (SHOTS[id - 1].place === "bedroom" ? rigAt(SKY_RIG, id, f).d : 0);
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
