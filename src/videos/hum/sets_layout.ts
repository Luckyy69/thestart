// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, DECK_Y, BEAN_L, RAIL_Z, RAIL_Y, LINE_A, LINE_B, PEG_HOME_L, PIGEON_L, CAT_L,
  LUNGS_L, VOX_L, VELUM_L, MOUTH_DOOR_L, CHEEK_L, CHEEK_R0, CHEEK_R1, STUDIO_L, NOSTRIL_L, NOSTRIL_DZ, SHUTTER_L, EYE_WIN_L, GERM_LEDGE_Y,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BALCONY (local to HOME; shots 1-3, 8, 9): the deck at deckY (warm wooden planks), BEAN at bean; the rail along x at railZ (top
 *  railY: a white-painted wooden / wrought rail, flower boxes on it), the town's roofs + chimneys + a distant hill falling away beyond it
 *  (-z) into the low sun + haze (SHARP, never blurred), the laundry line lineA -> lineB (posts at both ends) with pegHome, the pigeon on
 *  the rail at pigeon, the neighbour's balcony + cat at cat. CAMERA SPACE (keep EMPTY of set geometry): x -1.2 .. 1.8, z 0.4 .. 3.4,
 *  y 0.5 .. 2.0 (C1hum, C1front, C2pinch, C3nose, C8meme, C9follow). The WATERMARK corner (top-left of every framing) = calm sky:
 *  no laundry, no bunting, no sign there. */
export const HOMED = { deckY: DECK_Y, bean: BEAN_L, railZ: RAIL_Z, railY: RAIL_Y, lineA: LINE_A, lineB: LINE_B, pegHome: PEG_HOME_L, pigeon: PIGEON_L, cat: CAT_L, camX0: -1.2, camX1: 1.8, camZ0: 0.4, camZ1: 3.4 };
/** THE HEAD HOUSE (local to HEAD; shots 4-7): BEAN's head as a cut-away DOLL'S HOUSE in profile (facing +x), the cut face on z = 0, rooms
 *  1.2 m deep (back walls z -1.2); the shirt-collar plinth y 0 .. 0.2; the lungs' basement (bellows = body), the throat stairwell, the voice
 *  box landing (vox), the junction, the soft-palate trapdoor (velum: body animates it; the set leaves its opening), the mouth room + the
 *  mouth door opening (mouthDoor: the doors = body), the cheek room's opening (cheek: the balloon walls = body), the nose corridor, THE
 *  NOSE TOWER (the studio floor studio, the nostril door openings at nostril +- nostrilDZ (the doors = body), the two bridge windows +
 *  SHUTTERS at shutter (the set builds + animates the shutters: turnAt.shutters), the eye window eyeWin (the "head" light's cause), the
 *  outside ledge germLedgeY under the nose (the germ walks on it), the cap on the roof. CAMERA SPACE: z > 0.4 EMPTY (every head camera). */
export const HEADD = { lungs: LUNGS_L, vox: VOX_L, velum: VELUM_L, mouthDoor: MOUTH_DOOR_L, cheek: CHEEK_L, cheekR0: CHEEK_R0, cheekR1: CHEEK_R1, studio: STUDIO_L, nostril: NOSTRIL_L, nostrilDZ: NOSTRIL_DZ, shutter: SHUTTER_L, eyeWin: EYE_WIN_L, germLedgeY: GERM_LEDGE_Y, camZ0: 0.4 };
/** the shutter rail's height (the cord hangs from it) */
export const SHUTTER_RAIL_Y = 4.13;
/** the nose studio's two back-wall (z -1.2) round-topped windows, x = centre (the SHUTTERS hang in them; the turn's cause) */
export const SHUTTER_WIN = [{ x: 1.58, y0: 3.78, w: 0.21, h: 0.3 }, { x: 1.93, y0: 3.78, w: 0.21, h: 0.3 }];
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
