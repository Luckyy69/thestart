// OWNER: agent a (sets). "Hotel": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  RM_X0, RM_X1, RM_BACK_Z, RM_FRONT_Z, RM_CEIL, BED_X0, BED_X1, BED_Z0, BED_Z1, MATTRESS_Y, HEADBOARD_H, BEAN_CARD_Z, BEAN_HEAD_BED, BEAN_SIT_HEAD,
  NIGHTSTAND_C, NIGHTSTAND_W, NIGHTSTAND_TOP, LAMP_C, LAMP_H, KEY_TAG_C, WALLCLOCK_C, WALLCLOCK_R, WINDOW_C, WINDOW_W, WINDOW_H, DOOR_C, DOOR_W, DOOR_H,
  HANGER_C, FOLLOW_C, FOLLOW_W, FOLLOW_H,
  BH_X0, BH_X1, BH_MID_X, BH_BACK_Z, BH_FRONT_Z, BH_FLOOR_Y, BH_CEIL_Y, BH_RIDGE_Y, PLATE_L_C, PLATE_R_C, PLATE_W, PLATE_H, LEFTY_L, CHAIR_C,
  DESK_C, DESK_W, DESK_D, DESK_H, WAKE_C, METER_C, DLAMP_C, DLAMP_HEAD, SOUNDWIN_C, SOUNDWIN_R, LBED_C, RBED_C, RBED_W, RBED_D, RIGHTY_L, RLAMP_C, RNIGHT_C,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE HOTEL ROOM (local to ROOM; shots 1 + 3). Yours: the SHELL of a small cosy CLOSED GENERIC hotel room (x0..x1, backZ, a front wall
 *  frontZ behind every camera, a flat ceiling at ceil): warm greige walls with a teal ACCENT wall panel behind the bed (HT_PAL htWall /
 *  htAccent), a patterned hotel carpet, skirting + a ceiling cove, a framed abstract print (no text), a smoke-detector-free plain ceiling,
 *  THE WINDOW (window, windowW x windowH: a modern dark frame, sheer + heavy curtains drawn OPEN, a real OPENING onto the sky (the dusk sky
 *  with THE SUN DISC sinking over the city / the night sky with THE MOON DISC) + a CITY SKYLINE low in it: flat-painted towers + roofs with
 *  little LIT windows (warm + cream, a gentle loop-safe twinkle; never a logo, a brand sign or text)), THE DOOR (door, doorW x doorH: a plain
 *  wooden hotel door with a lever-FREE round knob on its left side at y ~1.0 (the hanger hangs on it: body's), a peephole dot, a frame).
 *  Keep clear: the bed (bed x0..x1 x z0..z1, mattressY, headboardH: props'), BEAN's card plane (beanCardZ) + his head (lying beanHead /
 *  sitting beanSit: 0.6 m), the nightstand + lamp + key fob (nightstand / lamp / keyTag: props' + body's), THE WALL CLOCK (wallClock: body's;
 *  a calm wall round it), the hanger (hanger: body's), the FOLLOW board (follow), every camera, the watermark corner (inWatermark).
 *  Loop-safe idles only (cyc()): the curtains' faint sway, the city's twinkle. LEAD PLACEHOLDER: sets_room.ts reuses the dreams BEDROOM shell
 *  (sets_bedroom.ts) as-is: REBUILD it into the hotel room (keep the window's painted-disc time-lapse logic: dusk <-> night). */
export const ROOMD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: RM_X0, x1: RM_X1, backZ: RM_BACK_Z, frontZ: RM_FRONT_Z, ceil: RM_CEIL,
  bedX0: BED_X0, bedX1: BED_X1, bedZ0: BED_Z0, bedZ1: BED_Z1, mattressY: MATTRESS_Y, headboardH: HEADBOARD_H, beanCardZ: BEAN_CARD_Z, beanHead: BEAN_HEAD_BED, beanSit: BEAN_SIT_HEAD,
  nightstand: NIGHTSTAND_C, nightstandW: NIGHTSTAND_W, nightstandTop: NIGHTSTAND_TOP, lamp: LAMP_C, lampH: LAMP_H, keyTag: KEY_TAG_C, wallClock: WALLCLOCK_C, wallClockR: WALLCLOCK_R,
  window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H, door: DOOR_C, doorW: DOOR_W, doorH: DOOR_H, hanger: HANGER_C,
  follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H, sunBearing: SUN_BEARING.sun, moonBearing: SUN_BEARING.moon,
};
/** (compat: the inherited dreams sets_bedroom placeholder reads BEDD) */
export const BEDD = ROOMD;
/** THE BRAIN HOUSE (local to BRAIN; shot 2). Yours: the HOUSE SHELL + its world: a cosy cartoon CUT-AWAY two-room dollhouse (x0..x1, the
 *  middle wall at midX with a little arched doorway, back wall backZ, NO front wall: the cut edge at frontZ framed by a chunky cream trim
 *  (bhTrim) so it reads as a cut-away, the floor = a chunky raised wooden BASE at floorY (bhWood), the ceilings at ceilY, a TWIN-GABLED
 *  ROOF (one gable per room, ridge at ridgeY) THATCHED like BEAN's messy brown hair (thatch / thatchDk tufts: cute, never hair-strand
 *  realistic). Inside: cream plaster walls (bhWall), skirting, the LEFT room a cosy office (a rug, a framed star picture, wallpaper dots),
 *  THE ROUND WINDOW (soundWin, soundWinR) in the left room's back wall looking out at stars; the RIGHT room a little bedroom (moon + star
 *  wallpaper). Outside: a soft grassy KNOLL under the house (knoll / knollDk, a few cute flowers), rolling far HILLS (hill), a STARRY sky
 *  (stars: small cream dots + a few twinkly crosses, loop-free (shot 2 has hard cuts both sides)). NOT anatomical in any way: no brain
 *  folds, no pink, no tubes. Keep clear: THE GABLE PLATES (plateL / plateR, plateW x plateH: body's: a calm gable face behind them), the desk
 *  + chair + beds + lamps (props' / body's), the blobs (lefty / righty: 0.6 m round), every camera, the watermark corner
 *  (inWatermarkBrain: night sky only there, no star cluster, no roof tip). LEAD PLACEHOLDER: sets_brain.ts = rough boxes. */
export const BRAIND = {
  groundY: GROUND_Y, x0: BH_X0, x1: BH_X1, midX: BH_MID_X, backZ: BH_BACK_Z, frontZ: BH_FRONT_Z, floorY: BH_FLOOR_Y, ceilY: BH_CEIL_Y, ridgeY: BH_RIDGE_Y,
  plateL: PLATE_L_C, plateR: PLATE_R_C, plateW: PLATE_W, plateH: PLATE_H, lefty: LEFTY_L, chair: CHAIR_C, desk: DESK_C, deskW: DESK_W, deskD: DESK_D, deskH: DESK_H,
  wake: WAKE_C, meter: METER_C, deskLamp: DLAMP_C, deskLampHead: DLAMP_HEAD, soundWin: SOUNDWIN_C, soundWinR: SOUNDWIN_R, lbed: LBED_C, rbed: RBED_C, rbedW: RBED_W, rbedD: RBED_D,
  righty: RIGHTY_L, rlamp: RLAMP_C, rnight: RNIGHT_C, darkBearing: SUN_BEARING.dark, watchBearing: SUN_BEARING.watch,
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
/** the hotel-room shots' watermark test (1, 3) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3], c, rad);
/** the brain house's watermark test (2) */
export const inWatermarkBrain = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
/** THE HOTEL ROOM's sun amount (0 = "night" .. 1 = "dusk": the sunset), blended through LOOK_RAMPS exactly like world.lookAt (THE
 *  TIME-LAPSES 98-122, 646-662): drives the window's sky cards, the sun + moon discs and the room light fx. 0 in the brain house. (Named
 *  dawnAt for the inherited bedroom kit: in this short it is the DUSK amount.) */
const DAY_RIG: Partial<Record<Look, { d: number }>> = { night: { d: 0 }, dusk: { d: 1 } };
export const dawnAt = (id: number, f: number) => (SHOTS[id - 1].place === "room" ? rigAt(DAY_RIG, id, f).d : 0);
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
