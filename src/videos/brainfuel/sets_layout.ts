// OWNER: agent a (sets). "Brainfuel": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_CARD_Z, LAMP_C, LAMP_H, WINDOW_C, WINDOW_W, WINDOW_H, FOLLOW_C, FOLLOW_W, FOLLOW_H,
  LV_X0, LV_X1, LV_BACK_Z, LV_FRONT_Z, LV_CEIL, SOFA_X0, SOFA_X1, SOFA_Z0, SOFA_Z1, SEAT_Y, SOFA_BACK_Y, SOFA_ARM_Y, BEAN_SEAT_O, BEAN_HEAD_SIT,
  CUSHION_Y, SIDE_C, SIDE_R, SIDE_TOP, PUCK_C, PHONE_REST, PLATE_C, LAMP_SHADE, SILL_Y, CAL_C, CAL_W, CAL_H, PIE_C, PIE_R, BRAINY_HEAD_PERCH,
  BRAINY_BACK_PERCH, CT_CENTER, CT_R, CT_CEIL, CT_BACK_Z, CONSOLE_C, CONSOLE_W, CONSOLE_D, CONSOLE_H, BRAINY_SEAT, DIAL_C, DIAL_R, THINK_LABEL_C,
  METER_C, METER_R, CTWIN_C, CTWIN_R, MONITORS, ONSIGN_C, ONSIGN_W, ONSIGN_H, BULB_Y,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE LIVING ROOM (local to LIVING; shots 1 + 3). Yours: the SHELL of a cosy CLOSED GENERIC living room (x0..x1, backZ, a front wall
 *  frontZ behind every camera, a flat ceiling at ceil): warm cream walls with a sage ACCENT wall behind the sofa (EN_PAL lvWall / lvAccent),
 *  a honey wood floor + a round rug in front of the sofa, skirting + a ceiling cove, a framed abstract print (no text), a big leafy plant in
 *  a pot (screen-right corner; nothing long or stick-like near BEAN), THE BIG WINDOW (window, windowW x windowH, the sill top at sill: a
 *  cream frame + a deep SILL, sheer curtains drawn open, a real OPENING onto the golden-hour sky + far ROOFTOPS (warm silhouettes, a few lit
 *  windows after THE TURN; no logos, no signs, no text) and THE SUN DISC painted IN the pane: low above the sill at golden hour, SINKING
 *  BELOW THE SILL 284-312 (story sunAt.up: the visible cause of THE TURN), rising back 752-772 (THE LOOP)). Keep clear: the sofa (sofa*:
 *  props'), BEAN's card plane (beanCardZ) + his head (beanSit: 0.6 m) + Brainy's perches (brainyHead / brainyBack), the side table + puck +
 *  plate + phone (side* / puck / plate / phone: props' + body's), THE FLOOR LAMP (lampShade: props'), THE WALL CALENDAR (cal: body's: a
 *  calm wall round it), THE ENERGY PIE's float spot (pie), the FOLLOW board (follow), every camera, the watermark corner (inWatermark).
 *  Loop-safe idles only (cyc()): the curtains' faint sway, the plant's leaves. LEAD PLACEHOLDER: sets_room.ts = the hotel room shell (a door,
 *  a city skyline, a teal accent wall): REBUILD it into the living room (keep the window's painted-disc logic: discAt / WIN_RECT feed
 *  lightfx; drive the disc by sunAt instead of dawnAt). The hotel field names below (bedX0 = the sofa, nightstand = the side table,
 *  wallClock = the calendar, door / hanger: dropped in the rebuild) are COMPAT for the placeholder. */
export const LIVD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: LV_X0, x1: LV_X1, backZ: LV_BACK_Z, frontZ: LV_FRONT_Z, ceil: LV_CEIL,
  sofaX0: SOFA_X0, sofaX1: SOFA_X1, sofaZ0: SOFA_Z0, sofaZ1: SOFA_Z1, seatY: SEAT_Y, sofaBackY: SOFA_BACK_Y, sofaArmY: SOFA_ARM_Y,
  beanCardZ: BEAN_CARD_Z, beanSeat: BEAN_SEAT_O, beanSit: BEAN_HEAD_SIT, cushionY: CUSHION_Y, side: SIDE_C, sideR: SIDE_R, sideTop: SIDE_TOP,
  puck: PUCK_C, phone: PHONE_REST, plate: PLATE_C, lampFoot: LAMP_C, lampShade: LAMP_SHADE, window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H,
  sill: SILL_Y, cal: CAL_C, calW: CAL_W, calH: CAL_H, pie: PIE_C, pieR: PIE_R, brainyHead: BRAINY_HEAD_PERCH, brainyBack: BRAINY_BACK_PERCH,
  follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H,
};
/** THE CONTROL ROOM (local to CTRL; shot 2). Yours: the COCKPIT SHELL: a cosy ROUND room (the curved wall a circle of radius r round
 *  center, the floor at groundY: a teal floor with a round brass-rimmed floor medallion under the chair, the ceiling at ceil: a shallow dome
 *  with a round cream light ring), the curved wall in deep navy-plum (EN_PAL ctWall) with brass trim bands, THE BIG ROUND WINDOW (win, winR: a
 *  chunky brass porthole frame; its VIEW = the lamp-lit living room as BEAN sees it (a painted card: the side table, the lamp's warm glow,
 *  the window's blue hour): soft, out of focus), a ring of round glowing WALL BULBS set INTO the top trim at bulbY (no strings, no wires,
 *  no cables: each bulb sits in its own little brass cup), a couple of cosy touches (a little round rug, a framed star picture), never
 *  anatomical (no folds, no pink, no tubes, no pipes). Keep clear: THE MONITORS (monitors: [x, y, w, h] on the curved back wall: body's),
 *  THE "ON" SIGN (onSign: body's), THE CONSOLE + Brainy's chair (console / seat: props'), the dial + meter (body's), Brainy (cast), every
 *  camera, the watermark corner (inWatermarkCtrl: plain curved wall). LEAD PLACEHOLDER: sets_ctrl.ts = a plain round room + a ring. */
export const CTRLD = {
  groundY: GROUND_Y, center: CT_CENTER, r: CT_R, ceil: CT_CEIL, backZ: CT_BACK_Z, console: CONSOLE_C, consoleW: CONSOLE_W, consoleD: CONSOLE_D,
  consoleH: CONSOLE_H, seat: BRAINY_SEAT, dial: DIAL_C, dialR: DIAL_R, thinkLabel: THINK_LABEL_C, meter: METER_C, meterR: METER_R, win: CTWIN_C,
  winR: CTWIN_R, monitors: MONITORS, onSign: ONSIGN_C, onSignW: ONSIGN_W, onSignH: ONSIGN_H, bulbY: BULB_Y,
  keyBearing: SUN_BEARING.ctrl,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: unused in this short (see dawnAt) */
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
/** the living-room shots' watermark test (1, 3) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3], c, rad);
/** the control room's watermark test (2) */
export const inWatermarkCtrl = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
/** THE LIVING ROOM's golden amount (0 = "lamp" .. 1 = "golden"), blended through LOOK_RAMPS exactly like world.lookAt (THE TURN 304-320,
 *  THE NEXT MORNING 752-772): drives the placeholder window's sky cards + painted disc + the room light fx. 0 in the control room. (Named
 *  dawnAt for the inherited hotel room kit. The disc's own height follows story sunAt in the rebuild.) */
const DAY_RIG: Partial<Record<Look, { d: number }>> = { lamp: { d: 0 }, golden: { d: 1 } };
export const dawnAt = (id: number, f: number) => (SHOTS[id - 1].place === "living" ? rigAt(DAY_RIG, id, f).d : 0);
/** (alias) the dusk amount */
export const duskAmt = dawnAt;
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
