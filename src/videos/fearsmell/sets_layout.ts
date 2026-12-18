// OWNER: agent a (sets). "Fearsmell": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_lab never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T, LB_X0, LB_X1, LB_BACK_Z, LB_FRONT_Z, LB_CEIL, WIN_A, WIN_B,
  WIN_R, LAB_SUN_UV, LAMP_C, LAMP_R, BEAN_X, STATION_Z, STAND_C, BUTTON_C, SCREEN_C, SCREEN_W, SCREEN_H, SCREEN_YAW, CIN_PAL, CIN_PIP, SIDE_C,
  SCI_A_BUTTON, SCI_B_CIN, SCI_B_ROW, ROW_PIP, ROW_PAL, ROW_STAND_C, FOLLOW_C, FOLLOW_W, FOLLOW_H,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to LAB) ----------------
/** THE LAB (local to LAB; every shot). Yours: a cosy CLOSED cartoon lab's SHELL (looking toward -z): a soft cream / pale-blue CHECKER floor,
 *  pale blue-grey striped wallpaper over a darker beadboard DADO (cream chair rail, baseboard, crown moulding), side walls x0 / x1, the back
 *  wall backZ, a front closure frontZ behind every camera, a ceiling (ceil): never a floating box set. The walls cast NO sun shadow (the warm
 *  window light reaches the floor: warm floor, long soft shadows toward the lens). THE TWO BIG ROUND WINDOWS (winA / winB centres (x, y) on
 *  the back wall, radius winR: thick cream round frames, an inner ring, a soft cross of muntins, a sill; the PAINTED golden view behind
 *  (NOINK, unlit): a warm sky, soft clouds, lilac + green hills, THE SUN DISC low in winA at sunUV (the visible light source; lightfx blooms
 *  it)). THE BLINDS (blindsAt 0 up .. 1 HALFWAY down: a soft warm fabric roll from each window's top, a round wooden hem bar: rolled up =
 *  a neat roll above the window; it covers at most the upper half: the sun disc + the hills stay visible). THE SPOOKY MODE LAMP (lamp,
 *  radius lampR: a big round dome lamp FLUSH on the ceiling (no cord, no chain): a cream glass dome with a brass rim; OFF = warm cream,
 *  ON (spookyAt.lamp) = a glowing PURPLE dome (self-lit, its glow is lightfx's)). Dressing: two wall shelves of round-bellied flasks + squat
 *  jars (no labels, no text, nothing tube-shaped), a round clock (dots, no numbers), a potted plant; never behind a face from the story
 *  cameras. Keep clear: THE STOOLS, THE STANDS, THE JARS, THE SIDE TABLE, THE SCREEN, THE BUTTON CONSOLE (props'), the characters (cast's:
 *  BEAN at bean, PAL / PIP at cinPal / cinPip (shots 1-3, 5) + rowPal / rowPip (4), SCI A at sciA, SCI B at sciBCin / sciBRow), the FOLLOW
 *  board (follow), every camera, the watermark corner (inWatermark: plain wall / ceiling only). Loop-safe idles only (cyc()). LEAD
 *  PLACEHOLDER: sets_lab.ts. */
export const LABD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: LB_X0, x1: LB_X1, backZ: LB_BACK_Z, frontZ: LB_FRONT_Z, ceil: LB_CEIL, winA: WIN_A, winB: WIN_B, winR: WIN_R,
  sunUV: LAB_SUN_UV, lamp: LAMP_C, lampR: LAMP_R, bean: [BEAN_X, 0, STATION_Z] as V3, stand: STAND_C, button: BUTTON_C, screen: SCREEN_C,
  screenW: SCREEN_W, screenH: SCREEN_H, screenYaw: SCREEN_YAW, cinPal: CIN_PAL, cinPip: CIN_PIP, side: SIDE_C, sciA: SCI_A_BUTTON,
  sciBCin: SCI_B_CIN, sciBRow: SCI_B_ROW, rowPal: ROW_PAL, rowPip: ROW_PIP, rowStand: ROW_STAND_C, follow: FOLLOW_C, followW: FOLLOW_W,
  followH: FOLLOW_H, keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all five shots are THE LAB) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 3, 4, 5], c, rad);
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
/** THE LAB's spooky amount (0 = "golden" .. 1 = "spooky"), blended through LOOK_RAMPS exactly like world.lookAt */
const SPOOKY_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, spooky: { d: 1 } };
export const spookyRigAt = (id: number, f: number) => rigAt(SPOOKY_RIG, id, f).d;
