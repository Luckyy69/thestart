// OWNER: agent a (sets). "Facesee": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by
// the place module (kept here so sets_kitchen never imports sets.ts: no import cycle). All values come from story.ts (lead): never move a
// contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, FLOOR_Y, BACK_Z, LEFT_X, CEIL_Y, JAMB_X, JAMB_W, JAMB_Z1, COUNTER_X0, COUNTER_X1,
  COUNTER_Z0, COUNTER_Z1, COUNTER_Y, UPPER_CAB, WINDOW_C, WINDOW_R, CLOCK_C, CLOCK_R, LAMP_C, LAMP_R, SWITCH_C, SWITCH_R, OUT_Y, CAR_C, CAR_L,
  CAR_W, CAR_FACE, CURB_Z, HOUSE_C, HOUSE_W, HOUSE_H, HOUSE_TOP, HOUSE_FACE, BEAN_SPOT, BEAN_WIN, PAL_SPOT, PAL_OUT, TOASTER_C, PLATE_C, OUTLET_C,
  WASHER_C, sunDiscPt, sunDipAt, KITCHEN, shotAt, inShot, FPS,
} from "./story";
import { headAt } from "./cast";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to KITCHEN) ----------------
/** THE HOME KITCHEN AT SUNRISE (local to KITCHEN; every shot). Yours: a cozy kitchen, the lens looking toward -z at the BACK WALL (backZ: warm
 *  cream, a pastel tiled BACKSPLASH between the counter + the upper cabinets; never noisy grout), a LEFT wall (leftX), the CEILING (ceilY), the
 *  FLOOR (floorY: warm wood planks or big soft tiles), THE DOOR JAMB on the right (jambX..+jambW, to jambZ1: the opening into a warm hall).
 *  THE COUNTER: ONE chunky SOLID rounded counter (counterX0..X1, counterZ0..Z1, top counterY): rounded cabinet doors with ROUND knobs, a soft
 *  rounded worktop edge; nothing on it but the props' (toaster, plate). THE UPPER CABINETS (upperCab [x0, x1, y0, y1, depth]: rounded doors,
 *  round knobs). THE ROUND WINDOW (window, windowR: a thick rounded frame + a round sill; OPEN glass onto the street + THE SUNRISE); THE CLOCK
 *  (clock, clockR: a round face, round dots, two short rounded hands, NO numerals); THE LAMP (lamp, lampR: a chunky round glass dome FLUSH to
 *  the ceiling (no cord, chain or rod); its glass glows with story lampAt(t).on); THE SWITCH (switch, switchR: a big round push-button plate on
 *  the jamb's -x face; story palPressAt(t).tap squashes the button in). OUTSIDE (through the window): the street ground at outY (a sidewalk
 *  apron, a curb at curbZ, the road), THE CAR (car / carL / carW; SETS' prop: a round cute hatchback nose-in toward the window; its FACE
 *  (carFace) = two round headlights + a rounded grille smile, real parts only; story carAt(t).glint / bounce), THE HOUSE across the street
 *  (house / houseW / houseH / houseTop: a rounded cottage; two round windows + a round-topped door = a face at houseFace), round trees; THE
 *  SUNRISE: the sun disc (story sunDiscPt(t): low over the street, slips BEHIND THE HOUSE 204-228 (sunDipAt), back 640-662) in a warm
 *  peach-gold sky (the sky colours are world's dome: looks.ts). LAMP LOOK (story dusk(t)): the sun behind the house, the kitchen lit WARM by
 *  the lamp (never dark; faces bright). Keep clear: BEAN's spots (beanSpot, beanWin), PAL's spot + his exit lane (palSpot -> palOut), the
 *  props' spots (toaster, plate, outlet, washer: props draws those), every camera, the watermark corner (inWatermark: plain wall / sky only).
 *  Loop-safe idles only (cyc()). LEAD PLACEHOLDER: sets_kitchen.ts. */
export const KITCHEND = {
  floorY: FLOOR_Y, backZ: BACK_Z, leftX: LEFT_X, ceilY: CEIL_Y, jambX: JAMB_X, jambW: JAMB_W, jambZ1: JAMB_Z1, counterX0: COUNTER_X0, counterX1: COUNTER_X1,
  counterZ0: COUNTER_Z0, counterZ1: COUNTER_Z1, counterY: COUNTER_Y, upperCab: UPPER_CAB, window: WINDOW_C, windowR: WINDOW_R, clock: CLOCK_C, clockR: CLOCK_R,
  lamp: LAMP_C, lampR: LAMP_R, switch: SWITCH_C, switchR: SWITCH_R, outY: OUT_Y, car: CAR_C, carL: CAR_L, carW: CAR_W, carFace: CAR_FACE, curbZ: CURB_Z,
  house: HOUSE_C, houseW: HOUSE_W, houseH: HOUSE_H, houseTop: HOUSE_TOP, houseFace: HOUSE_FACE, beanSpot: BEAN_SPOT, beanWin: BEAN_WIN, palSpot: PAL_SPOT,
  palOut: PAL_OUT, toaster: TOASTER_C, plate: PLATE_C, outlet: OUTLET_C, washer: WASHER_C, sun: sunDiscPt(0), keyBearing: SUN_BEARING.sun,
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
/** every shot's watermark test (all four shots are THE KITCHEN) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 2, 3, 4], c, rad);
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
/** THE KITCHEN's lamp amount (0 = "sunrise" .. 1 = "lamp"), blended through LOOK_RAMPS exactly like world.lookAt */
const DUSK_RIG: Partial<Record<Look, { d: number }>> = { sunrise: { d: 0 }, lamp: { d: 1 } };
export const duskRigAt = (id: number, f: number) => rigAt(DUSK_RIG, id, f).d;

// ---------------- THE STREET + THE SUNRISE DISC (sets' own layout; see the report to the lead) ----------------
/** THE HOUSE across the street as DRAWN (local): a small rounded cottage far enough back that its round roof sits LOW in the window (it never
 *  fills the window from the wide cameras) and a little LEFT of the window's view line, so the sun can sit beside it and slip behind it.
 *  (story HOUSE_C / HOUSE_W / HOUSE_H / HOUSE_TOP / HOUSE_FACE are design-only: no ring uses them.) */
export const HOUSE_D = { c: [-5.8, OUT_Y, -24] as V3, w: 4.2, d: 3.2, wallH: 1.85, roofH: 1.15, base: 1.3 };
/** THE SUNRISE DISC is WINDOW-ANCHORED: before the dip it sits at a fixed spot INSIDE the round window as seen from the CURRENT camera (window
 *  coords SUN_UV0 in units of WINDOW_R: up-right of the centre, above the car roof), nudged right when the house would cover it; on sunDipAt it
 *  slides toward a point INSIDE THE HOUSE's roof (so it always slips BEHIND the house, whatever the cam pass does), and back on the loop.
 *  Drawn SUN_D m from the lens (behind the house, depth-tested: the house + the window frame hide it); its radius = SUN_WK x the window's
 *  apparent radius (it always reads as a disc IN the window). */
export const SUN_UV0: [number, number] = [0.34, 0.42];
export const SUN_D = 95, SUN_WK = 0.27;
const _wc = new THREE.Vector3(), _p0 = new THREE.Vector3(), _p1 = new THREE.Vector3(), _d0 = new THREE.Vector3(), _d1 = new THREE.Vector3();
export type SunNow = { p: THREE.Vector3; r: number; a: number; dir: THREE.Vector3; rad: number };
/** the sun disc now (WORLD centre p, world radius r, alpha a, unit direction from the lens, angular radius rad) for the camera at cp */
export const sunNow = (t: number, cp: THREE.Vector3, out?: SunNow): SunNow => {
  const o = out ?? { p: new THREE.Vector3(), r: 0, a: 1, dir: new THREE.Vector3(), rad: 0 };
  const k = sunDipAt(t).k, kk = k * k * (3 - 2 * k);
  _wc.set(KITCHEN[0] + WINDOW_C[0], KITCHEN[1] + WINDOW_C[1], KITCHEN[2] + WINDOW_C[2]);
  const dw = Math.max(0.5, cp.distanceTo(_wc)), rad = SUN_WK * Math.atan(WINDOW_R / dw);
  // the start: a window point (u, v); nudged right until the disc clears THE HOUSE (its silhouette tested on the house plane)
  const [hx, hy, hz] = HOUSE_D.c, H = HOUSE_D, hzW = KITCHEN[2] + hz + H.d / 2, top = KITCHEN[1] + hy + H.base + H.wallH + H.roofH;
  let u = SUN_UV0[0];
  for (let i = 0; i < 8; i++) {
    _p0.set(_wc.x + u * WINDOW_R, _wc.y + SUN_UV0[1] * WINDOW_R, _wc.z);
    _d0.copy(_p0).sub(cp).normalize();
    const s = (hzW - cp.z) / _d0.z;
    if (!(s > 0)) break;
    const x = cp.x + _d0.x * s, y = cp.y + _d0.y * s, m = s * rad * 1.4;
    if (x > KITCHEN[0] + hx + H.w / 2 + m || x < KITCHEN[0] + hx - H.w / 2 - m || y > top + m) break;
    u += 0.05;
  }
  // the end: a point INSIDE the house's roof (right of its middle): the disc is fully behind the house
  _p1.set(KITCHEN[0] + hx + H.w * 0.1, KITCHEN[1] + hy + H.base + H.wallH * 0.75, KITCHEN[2] + hz);
  _d1.copy(_p1).sub(cp).normalize();
  o.dir.copy(_d0).lerp(_d1, kk).normalize();
  o.p.copy(cp).addScaledVector(o.dir, SUN_D);
  o.r = SUN_D * Math.tan(rad); o.rad = rad;
  o.a = 1 - smooth((k - 0.86) / 0.14);
  // never a sun beside / behind a head: the disc fades out softly when it nears a character's head (the window light stays)
  const id = shotAt(t * FPS).id;
  for (const w of inShot(id)) {
    const h = headAt(id, t, w);
    _p1.set(h[0], h[1], h[2]).sub(cp);
    const dh = _p1.length(), hr = Math.atan(0.27 / dh), ang = _p1.normalize().angleTo(o.dir);
    o.a *= smooth((ang - hr - rad) / rad);
  }
  return o;
};
