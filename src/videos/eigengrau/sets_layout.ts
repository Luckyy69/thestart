// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, ROOM_WALL_Z, WINDOW_L, WINDOW_W, WINDOW_H, BEAN_L, BEANW_L, BED_L,
  LAMP_L, STAND_L, LIDS_CAM_L, LIDS_SCREEN_L, GATE_L, GATE_D, PUPIL_FR, FIELD_Y, FIELD_X, FIELD_Z0, FIELD_Z1, HQ_Y, HQ_L, MONITOR_L,
  MONITOR_W, MONITOR_H, DESK_L, SIREN_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BEDROOM (local to HOME; shots 1, 3, 5-8): the floor at groundY, the back wall at wallZ (x -2.2..2.2; a side wall at x 2.2), THE
 *  WINDOW (win: centre, winW x winH; top <= 1.95) + the BLACKOUT CURTAINS (story curtainAt; sets build + animate them), the bed (bed: floor
 *  centre), the nightstand + ONE warm lamp (lamp: the bulb), BEAN's soles (bean; beanW at the window in the turn), the stand's base (stand:
 *  PROPS builds the stand, keep its floor spot clear). CAMERA SPACE (keep EMPTY of set geometry): x -1.4 .. 1.4, z 0.5 .. 4.0, y 0.4 .. 2.2
 *  (C1hook, C1hands, C3try, C5mid, C6shirt, C7meme, C8follow); C5turn sits at (-0.3, 1.4, 2.3) looking at the window. The WATERMARK corner
 *  (top-left of every framing) = calm plain wallpaper: no curtain rail, no picture frame, no shelf, no poster there. */
export const HOMED = { groundY: GROUND_Y, wallZ: ROOM_WALL_Z, win: WINDOW_L, winW: WINDOW_W, winH: WINDOW_H, bean: BEAN_L, beanW: BEANW_L, bed: BED_L, lamp: LAMP_L, stand: STAND_L, camX0: -1.4, camX1: 1.4, camZ0: 0.5, camZ1: 4.0 };
/** THE EYELID VIEW (local to LIDS; shot 2): the camera at cam looking -z at the concave fuzz dome centred on screen (~5 m wide: it fills
 *  every framing, no edge ever shows); the lid rims (pink, soft, lash silhouettes) frame the top + bottom ~12 % of the frame. */
export const LIDSD = { cam: LIDS_CAM_L, screen: LIDS_SCREEN_L };
/** INSIDE THE EYE (local to EYE; shot 4): the pupil gate (gate: centre, facing +z; gateD = its iris ring's outer diameter; the pupil hole
 *  pupilFr * gateD across), the retina field (fieldY, half width fieldX, z fieldZ0 front .. fieldZ1 back: BODY places the light catchers on
 *  it, so keep it a smooth floor), Brain HQ (floor hqY around hq; the MONITOR's frame at monitor (body builds its screen surface), the
 *  console under it, the siren mount, the desk top at desk). CAMERA SPACE: the portal corridor (x -1..1, y 0.6..2.6, z > 4.4) + the RIDE
 *  (story RIDE4b: over the field's right side x 0.4..1.6 and up the cable route) + HQ z > -20.5 stay EMPTY. */
export const EYED = { gate: GATE_L, gateD: GATE_D, pupilFr: PUPIL_FR, fieldY: FIELD_Y, fieldX: FIELD_X, fieldZ0: FIELD_Z0, fieldZ1: FIELD_Z1, hqY: HQ_Y, hq: HQ_L, monitor: MONITOR_L, monitorW: MONITOR_W, monitorH: MONITOR_H, desk: DESK_L, siren: SIREN_L };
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
