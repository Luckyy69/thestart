// OWNER: agent a (sets). "Planefood": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  CB_X0, CB_X1, CB_WALL_Z, CB_FRONT_Z, CB_CEIL, SEAT_X0, SEAT_X1, SEAT_Y, SEATBACK_Y, ARMREST_Y, BEAN_CARD_Z, BEAN_HEAD_SIT, WINDOW_C, WINDOW_W,
  WINDOW_H, SILL_Y, SUN_UV, ENGINE_UV, TRAY_C, TRAY_W, TRAY_D, MEAL_C, CART_STOP, CART_W, CART_D, CREW_C, FOLLOW_C, FOLLOW_W, FOLLOW_H,
  TT_X0, TT_X1, TT_BACK_Z, TT_WALL_Z, TT_CEIL, GW_C, GW_W, GW_H, MUSH_C, ROLL_C, PUD_C, TOMATO_C, SALTY_C, SWEET_C, SAVORY_C, METER_C, METER_R,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE CABIN (local to CABIN; shots 1, 3, 5). Yours: the SHELL of a cosy CLOSED GENERIC airplane cabin (x0..x1, the fuselage wall with the
 *  window at wallZ behind BEAN, a front wall frontZ behind every camera, a soft curved ceiling with the closed overhead bins at ceil): warm
 *  cream curved wall panels (PF_PAL cabWall), a soft teal-blue carpet (carpet), the generic seat rows beyond BEAN (seat / seatHead: plain soft
 *  fabric, NO logos, NO text, NO screens with text), soft reading-light domes (round, no cables), THE OVAL WINDOW (window, windowW x windowH,
 *  the sill at sill: a thick rounded cream bezel (bezel), a real OPENING onto the sky: the golden sky + the soft cloud sea + the wing + THE
 *  ENGINE (round nacelle, engineUV: it glows warm with engineAt.glow) + THE SUN DISC low IN it (sunUV; story sunAt: up 1, low = the bank);
 *  THE SHADE (a cream plastic shade sliding down inside the bezel: shadeAt.down = the covered fraction; its round pull-tab at the bottom edge;
 *  the bank 376-392 tilts the view (horizon) a few degrees, never the room). Keep clear: BEAN's seat + tray table + meal (props'), BEAN's card
 *  plane (beanCardZ) + his head (beanHead: 0.6 m), the CART + the crew (cast's), the FOLLOW board (follow), every camera, the watermark corner
 *  (inWatermark). Loop-safe idles only (cyc()). LEAD PLACEHOLDER: sets_cabin.ts (a plain shell + the window view: discAt / WIN_RECT feed
 *  lightfx). */
export const CABD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: CB_X0, x1: CB_X1, wallZ: CB_WALL_Z, frontZ: CB_FRONT_Z, ceil: CB_CEIL,
  seatX0: SEAT_X0, seatX1: SEAT_X1, seatY: SEAT_Y, seatbackY: SEATBACK_Y, armrestY: ARMREST_Y, beanCardZ: BEAN_CARD_Z, beanHead: BEAN_HEAD_SIT,
  window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H, sill: SILL_Y, sunUV: SUN_UV, engineUV: ENGINE_UV, tray: TRAY_C, trayW: TRAY_W,
  trayD: TRAY_D, meal: MEAL_C, cart: CART_STOP, cartW: CART_W, cartD: CART_D, crew: CREW_C, follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H,
};
/** THE FLAVOUR CLUB (local to TRAY; shots 2, 4). Yours: the GIANT TRAY world's SHELL: the tray top as the floor (a soft grey-cream plastic
 *  plain, faint moulded ridges), its raised rim far behind (backZ), THE GIANT SEAT BACK rising behind it (wallZ: soft fabric, NO logos) with
 *  THE GIANT OVAL WINDOW (gw, gwW x gwH: the golden sky + clouds + the low sun disc; shot 4: THE ENGINE glowing in its lower half), a giant
 *  curved cabin ceiling (ceil) closing it, a soft "FLAVOUR CLUB" banner (the ONLY text: big, plain, on the seat back above the window's
 *  side, clear of the labels). Keep clear: the GIANT MEAL landscape (mush / roll / pud / tomato: props'), THE FLAVOUR METER (meter: body's),
 *  the blobs' spots (salty / sweet / savory: cast's), every camera, the watermark corner (inWatermarkTray). LEAD PLACEHOLDER: sets_tray.ts. */
export const TRAYD = {
  groundY: GROUND_Y, x0: TT_X0, x1: TT_X1, backZ: TT_BACK_Z, wallZ: TT_WALL_Z, ceil: TT_CEIL, gw: GW_C, gwW: GW_W, gwH: GW_H,
  mush: MUSH_C, roll: ROLL_C, pud: PUD_C, tomato: TOMATO_C, salty: SALTY_C, sweet: SWEET_C, savory: SAVORY_C, meter: METER_C, meterR: METER_R,
  keyBearing: SUN_BEARING.tray,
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
/** the cabin shots' watermark test (1, 3, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 5], c, rad);
/** the flavour club's watermark test (2, 4) */
export const inWatermarkTray = (c: THREE.Vector3, rad: number) => inWatermarkOf([2, 4], c, rad);
/** THE CABIN's golden-sky amount (1 = "golden" .. 0 = "shade": the sunset amber), blended through LOOK_RAMPS exactly like world.lookAt: drives
 *  the window's sky + the cabin light fx. 0 outside the cabin. */
const SKY_RIG: Partial<Record<Look, { d: number }>> = { golden: { d: 1 }, shade: { d: 0 } };
export const goldSkyAt = (id: number, f: number) => (SHOTS[id - 1].place === "cabin" ? rigAt(SKY_RIG, id, f).d : 0);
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
