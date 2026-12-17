// OWNER: agent a (sets). "Mosquito": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  YD_X0, YD_X1, YD_FENCE_Z, YD_FRONT_Z, YD_HILL_Z, YD_CREST_EL, BLANKET_C, BLANKET_W, BLANKET_D, CHAIR_B_X, CHAIR_P_X, CHAIR_W, BEAN_HEAD_SIT,
  PAL_HEAD_SIT, DRUM_C, DRUM_R, TREE_C, LANTERN_C, LANTERN_R, FEST_A, FEST_B, FEST_SAG_Y, FEST_N, HELPER_C, FOLLOW_C, FOLLOW_W, FOLLOW_H,
  LB_X0, LB_X1, LB_BACK_Z, LB_FRONT_Z, LB_CEIL, LAB_WIN_C, LAB_WIN_R, LAB_SUN_UV, BOX_C, BOX_W, BOX_H, BOX_D, BOARD_C, BOARD_W, BOARD_H, DOC_C,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE YARD (local to YARD; shots 1, 3, 4). Yours: the OPEN cartoon backyard's SHELL (looking toward -z): a soft LAWN (YD_X0..YD_X1, from the
 *  fence fenceZ to well behind every camera frontZ: painted grass, soft mowing stripes, tiny daisies; never a hard edge in frame), a low
 *  cream wooden PICKET FENCE at fenceZ (rounded pickets, never pointy) with round HEDGES + a few flower bushes along it, THE TREE screen-left
 *  (tree: a chunky soft trunk + a big round canopy; THE PAPER LANTERN hangs from a low branch at lantern (a round warm paper lantern on a
 *  SHORT loop to the branch: never a cord at belly height), a cosy HOUSE CORNER screen-right beyond the fence (warm siding, a round porch
 *  lamp, a window: the festoon's far anchor), THE FESTOON (festN round garden bulbs on a soft sagging line festA -> festB, lowest festSagY:
 *  ALWAYS far above every head; each bulb a round frosted globe: bulbOff -> lit by lanternAt.bulbs one after another, 506-516, off again
 *  818-830), rolling HILLS on the horizon (hillZ and beyond: soft layered round hills, haze; their crest at the sun's bearing sits ~crestEl
 *  deg above the lens horizon so THE SUN DISC (world's sprite, looks) sinks BEHIND it 486-506), distant round trees on the hills. The sky
 *  is world's dome (looks). Keep clear: the blanket + chairs + drum table + basket (props'), the characters (cast's: beanHead / palHead
 *  0.6 m round each, the helper's spot), the FOLLOW board (follow), every camera, the watermark corner (inWatermark: plain sky / canopy
 *  only). Loop-safe idles only (cyc()). LEAD PLACEHOLDER: sets_yard.ts. */
export const YARDD = {
  groundY: GROUND_Y, x0: YD_X0, x1: YD_X1, fenceZ: YD_FENCE_Z, frontZ: YD_FRONT_Z, hillZ: YD_HILL_Z, crestEl: YD_CREST_EL,
  blanket: BLANKET_C, blanketW: BLANKET_W, blanketD: BLANKET_D, chairB: CHAIR_B_X, chairP: CHAIR_P_X, chairW: CHAIR_W, beanHead: BEAN_HEAD_SIT,
  palHead: PAL_HEAD_SIT, drum: DRUM_C, drumR: DRUM_R, tree: TREE_C, lantern: LANTERN_C, lanternR: LANTERN_R, festA: FEST_A, festB: FEST_B,
  festSagY: FEST_SAG_Y, festN: FEST_N, helper: HELPER_C, follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H, sunBearing: SUN_BEARING.sun,
};
/** THE LAB (local to LAB; shot 2). Yours: a cosy CLOSED cartoon lab's SHELL: a soft checker floor, pale mint walls (x0..x1, back backZ, a
 *  front closure frontZ behind every camera), a ceiling (ceil) with a round paper lamp (no cord), shelves of round flasks (no text, no
 *  labels), THE ROUND LAB WINDOW (win, radius winR: a thick cream round frame + a cross of soft muntins + the painted golden view: rolling
 *  hills + THE SUN DISC low in it at sunUV (the visible light source)). Keep clear: THE CHOICE BOX (box, boxW x boxH x boxD: props'), THE
 *  TALLY BOARD (board, boardW x boardH: body's), DOC's spot (doc: cast's), every camera, the watermark corner (inWatermarkLab). LEAD
 *  PLACEHOLDER: sets_lab.ts. */
export const LABD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: LB_X0, x1: LB_X1, backZ: LB_BACK_Z, frontZ: LB_FRONT_Z, ceil: LB_CEIL, win: LAB_WIN_C, winR: LAB_WIN_R,
  sunUV: LAB_SUN_UV, box: BOX_C, boxW: BOX_W, boxH: BOX_H, boxD: BOX_D, board: BOARD_C, boardW: BOARD_W, boardH: BOARD_H, doc: DOC_C,
  keyBearing: SUN_BEARING.lab,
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
      const cr = Math.cos(c.roll), sr = Math.sin(c.roll);
      const r = r0.clone().multiplyScalar(cr).addScaledVector(u0, sr), u = u0.clone().multiplyScalar(cr).addScaledVector(r0, -sr);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still) true when a sphere (WORLD centre c, radius rad) would show inside THE
 *  WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin) of any camera of the shots `ids`: dressing there is dropped */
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
/** the yard shots' watermark test (1, 3, 4) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 4], c, rad);
/** the lab's watermark test (2) */
export const inWatermarkLab = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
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
/** THE YARD's dusk amount (0 = "golden" .. 1 = "dusk"), blended through LOOK_RAMPS exactly like world.lookAt; 0 outside the yard */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, dusk: { d: 1 } };
export const duskAt = (id: number, f: number) => (SHOTS[id - 1].place === "yard" ? rigAt(DUSK_RIG, id, f).d : 0);
