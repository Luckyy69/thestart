// OWNER: agent a (sets). "Eyetwitch": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_cafe never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T, CF_X0, CF_X1, CF_BACK_Z, CF_FRONT_Z, CF_CEIL, WIN_C, WIN_W,
  WIN_H, CAFE_SUN_UV, WIN2_C, WIN2_R, LAMPS, LAMP_R, TABLE_C, TABLE_Y, TABLE_R, BEAN_SEAT, PAL_SEAT, COUNTER_C, COUNTER_W, COUNTER_H, COUNTER_D,
  DIAL_C, DIAL_R, BARISTA_PT, INSIDE_C, INSIDE_R,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to CAFE) ----------------
/** THE CAFE (local to CAFE; every shot). Yours: a cosy CLOSED cartoon street-cafe SHELL (looking toward -z): a warm wooden plank / chequer
 *  floor, warm cream walls over a deep-green WAINSCOT (cream rail, baseboard, crown moulding), side walls x0 / x1, the back wall backZ, a front
 *  closure frontZ behind every camera, a ceiling (ceil) with warm wooden beams: never a floating box set. The walls cast NO sun shadow (the
 *  warm window light reaches the floor: long soft shadows toward the lens). THE BIG WINDOW (win = centre (x, y) on the back wall, winW x winH,
 *  rounded top corners, a thick deep-green frame, a few muntins, a deep sill with a small plant; the PAINTED street view behind (NOINK, unlit):
 *  a warm golden sky, houses with striped awnings + little windows across the road, THE SUN DISC low at sunUV (the visible light source;
 *  lightfx blooms it); DUSK (story dusk(t)): the sky + street turn a soft BLUE, the house windows light up warm (litWin), the disc sinks a
 *  touch + reddens but stays visible). THE ROUND WINDOW (win2, win2R) above THE COUNTER (the same painted view). THE GLOBE LAMPS (lamps,
 *  lampR: round frosted globes FLUSH under fat brass caps on the ceiling beams: NO cord, NO rod; OFF = cream, ON (lampsAt) = a warm glowing
 *  globe, self-lit; their glow + pools are lightfx's). Dressing: a wall shelf of round jars + mugs + a plant, a framed round picture (no text),
 *  a chalkboard with DRAWN cup + croissant doodles only (NO text, no prices); never behind a face from the story cameras. Keep clear: THE
 *  TABLE + chairs, THE COUNTER, THE WALL DIAL (props'), the characters (cast's: BEAN at bean, PAL at pal, THE BARISTA at barista), THE INSIDE
 *  BUBBLE (inside, shot 2), every camera, the watermark corner (inWatermark: plain wall / ceiling only). Loop-safe idles only (cyc()). LEAD
 *  PLACEHOLDER: sets_cafe.ts. */
export const CAFED = {
  groundY: GROUND_Y, wallT: WALL_T, x0: CF_X0, x1: CF_X1, backZ: CF_BACK_Z, frontZ: CF_FRONT_Z, ceil: CF_CEIL, win: WIN_C, winW: WIN_W, winH: WIN_H,
  sunUV: CAFE_SUN_UV, win2: WIN2_C, win2R: WIN2_R, lamps: LAMPS, lampR: LAMP_R, table: TABLE_C, tableY: TABLE_Y, tableR: TABLE_R, bean: BEAN_SEAT,
  pal: PAL_SEAT, counter: COUNTER_C, counterW: COUNTER_W, counterH: COUNTER_H, counterD: COUNTER_D, dial: DIAL_C, dialR: DIAL_R, barista: BARISTA_PT,
  inside: INSIDE_C, insideR: INSIDE_R, keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all five shots are THE CAFE) */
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
/** THE CAFE's dusk amount (0 = "golden" .. 1 = "dusk"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 0 }, dusk: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;
