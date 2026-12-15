// OWNER: agent a (sets). "Dreams": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  RM_X0, RM_X1, RM_BACK_Z, RM_FRONT_Z, RM_CEIL, BED_X0, BED_X1, BED_Z0, BED_Z1, MATTRESS_Y, HEADBOARD_H, BEAN_CARD_Z, BEAN_HEAD_BED, BEAN_SIT_HEAD,
  NIGHTSTAND_C, NIGHTSTAND_W, NIGHTSTAND_TOP, ALARM_C, NIGHTLIGHT_C, WINDOW_C, WINDOW_W, WINDOW_H, BUBBLE_C, BUBBLE_R, BUBBLES6, BUBBLE6_R, FOLLOW_C, FOLLOW_W, FOLLOW_H,
  CN_X0, CN_X1, CN_BACK_Z, CN_FRONT_Z, CN_CEIL, SCREEN_C, SCREEN_W, SCREEN_H, CONSOLE_C, CONSOLE_W, CONSOLE_D, CONSOLE_H, SAVE_C, REC_C,
  BOX_C, BOX_W, BOX_D, BOX_H, PROJ_C, PROJ_W, PROJ_H, PROJ_D, PROJ_LENS, CREW_L, CREW_BOX_L,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BEDROOM (local to BEDROOM; shots 1 + 3). Yours: the SHELL of a small cosy CLOSED bedroom (x0..x1, backZ, a front wall frontZ behind
 *  every camera, a flat ceiling at ceil): soft star-dotted wallpaper (night-blue under the moon, cream-peach at dawn: ONE material, the light
 *  changes it), a honey wood floor + a round rug, skirting, a wall shelf with a few toys / books (no text), a framed picture (abstract, no
 *  text), THE WINDOW (window, windowW x windowH: a chunky white frame with a cross bar, pink curtains tied back, a real OPENING onto the sky
 *  (world draws the sky + THE MOON / SUN DISC beyond it: keep the opening clear) + a few far rooftops / a tree silhouette low in it).
 *  Keep clear: the bed (bed x0..x1 x z0..z1, mattressY, headboardH: props'), BEAN's card plane (beanCardZ) + his head (lying beanHead /
 *  sitting beanSit: 0.6 m), the nightstand + clock + night-light (nightstand / alarm / nightLight: props' + body's), THE DREAM BUBBLES
 *  (bubble + bubbleR, bubbles6 + bubble6R: fx's: calm wall behind them), the FOLLOW board (follow), every camera, the watermark corner
 *  (inWatermark). Loop-safe idles only (cyc()): the curtains' faint sway. */
export const BEDD = {
  groundY: GROUND_Y, wallT: WALL_T, x0: RM_X0, x1: RM_X1, backZ: RM_BACK_Z, frontZ: RM_FRONT_Z, ceil: RM_CEIL,
  bedX0: BED_X0, bedX1: BED_X1, bedZ0: BED_Z0, bedZ1: BED_Z1, mattressY: MATTRESS_Y, headboardH: HEADBOARD_H, beanCardZ: BEAN_CARD_Z, beanHead: BEAN_HEAD_BED, beanSit: BEAN_SIT_HEAD,
  nightstand: NIGHTSTAND_C, nightstandW: NIGHTSTAND_W, nightstandTop: NIGHTSTAND_TOP, alarm: ALARM_C, nightLight: NIGHTLIGHT_C,
  window: WINDOW_C, windowW: WINDOW_W, windowH: WINDOW_H, bubble: BUBBLE_C, bubbleR: BUBBLE_R, bubbles6: BUBBLES6, bubble6R: BUBBLE6_R,
  follow: FOLLOW_C, followW: FOLLOW_W, followH: FOLLOW_H, sunBearing: SUN_BEARING.sun, moonBearing: SUN_BEARING.moon,
};
/** THE DREAM CINEMA (local to CINEMA; shot 2). Yours: the SHELL of a cosy CLOSED picture house (x0..x1, backZ = the screen wall, a front
 *  wall frontZ behind every camera, a ceiling at ceil): warm plum walls with soft padded panels + gold trim, a red patterned carpet, a ceiling
 *  with a few soft round light panels (off during the show), THE PROSCENIUM round the screen (a gold frame + red VELVET CURTAINS tied back
 *  each side + a scalloped pelmet: the screen surface itself is body's), WALL SCONCES (warm shell lamps: story houseAt dims them 252-262; their
 *  glow is lightfx's), a small back wall "projection booth" hatch is NOT needed (the projector sits in the room on its cart). Keep clear:
 *  THE SCREEN (screen, screenW x screenH: body's), THE CONSOLE (console, consoleW x consoleD x consoleH: body's), THE SAVE ROCKER + THE REC
 *  LAMP (save, rec: body's), THE SAVED DREAMS BOX (box, boxW x boxD x boxH: body's), THE PROJECTOR (proj, projW x projH x projD, projLens:
 *  body's: nothing between its lens and the screen), the crew (crew, crewBox: 0.6 m round each), the seats (props'), every camera (story
 *  CAMS: all look toward -z / -x), the watermark corner (inWatermarkCinema). NO hanging cables, pipes, hoses or wires anywhere. */
export const CIND = {
  groundY: GROUND_Y, wallT: WALL_T, x0: CN_X0, x1: CN_X1, backZ: CN_BACK_Z, frontZ: CN_FRONT_Z, ceil: CN_CEIL,
  screen: SCREEN_C, screenW: SCREEN_W, screenH: SCREEN_H, console: CONSOLE_C, consoleW: CONSOLE_W, consoleD: CONSOLE_D, consoleH: CONSOLE_H, save: SAVE_C, rec: REC_C,
  box: BOX_C, boxW: BOX_W, boxD: BOX_D, boxH: BOX_H, proj: PROJ_C, projW: PROJ_W, projH: PROJ_H, projD: PROJ_D, projLens: PROJ_LENS, crew: CREW_L, crewBox: CREW_BOX_L,
  houseBearing: SUN_BEARING.house, showBearing: SUN_BEARING.show,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short */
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
/** the bedroom shots' watermark test (1, 3) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3], c, rad);
/** the dream cinema's watermark test (2) */
export const inWatermarkCinema = (c: THREE.Vector3, rad: number) => inWatermarkOf([2], c, rad);
/** THE BEDROOM's day amount (0 = "night" .. 1 = "dawn"), blended through LOOK_RAMPS exactly like world.lookAt (THE TIME-LAPSES 48-60,
 *  124-138, 648-664): drives the window's sky cards, the moon + sun discs and the bedroom light fx. 0 in the cinema. */
const DAY_RIG: Partial<Record<Look, { d: number }>> = { night: { d: 0 }, dawn: { d: 1 } };
export const dawnAt = (id: number, f: number) => (SHOTS[id - 1].place === "bedroom" ? rigAt(DAY_RIG, id, f).d : 0);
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
