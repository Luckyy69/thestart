// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, PAVE_Y, STREET_HW, BEAN_L, HOLE_L, AWNING_L, RET_Z, TIER_Y0, TIER_DY,
  OPTIC_L, PATCH_R, LEDGE_Y, PUPIL_L, CN_HW, CN_H, CN_BACK, SCREEN_Z, SCREEN_C, SCREEN_W, SCREEN_H, ROW1_Z, BOOTH_Y, PROJ_L, PAINT_Z,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE STREET (local to STREET; shots 1-4, 10): ground y paveY; the house fronts at x = +-halfW (the street runs along -z far into the
 *  haze: SHARP, never blurred); BEAN stands at bean; THE HOLE floats at hole (body); the shop + STRIPED AWNING at awning (right side).
 *  CAMERA SPACE (keep EMPTY of set geometry): x -0.6 .. 2.6, z -1.2 .. 0.8, y 0.8 .. 1.9 (the POV, the orbit, the side / front / meme /
 *  follow cameras). The far end of the street (-z) is the POV's background: sun, haze, roofs; the -x house row is the side cameras'
 *  background (a calm wall behind BEAN's head in C2front / C4meme / C10follow). */
export const STREETD = { paveY: PAVE_Y, halfW: STREET_HW, bean: BEAN_L, hole: HOLE_L, awning: AWNING_L, camX0: -0.6, camX1: 2.6, camZ0: -1.2, camZ1: 0.8 };
/** INSIDE THE EYE (local to EYE; shot 5): the retina STADIUM wall near retZ (concave, its sides curving toward +z), tier ledges from
 *  tierY0 every tierDY; THE PATCH (optic, patchR: bare, no tiers' sensors inside it, but the wall surface + wires continue); the service
 *  LEDGE at ledgeY under the patch; THE PUPIL window high behind the cameras (pupil). CAMERA SPACE: x -1.5 .. 2.5, y 1.4 .. 3.4, z -4.4 .. 2.0
 *  EMPTY (the jelly: haze only). */
export const EYED = { retZ: RET_Z, tierY0: TIER_Y0, tierDY: TIER_DY, optic: OPTIC_L, patchR: PATCH_R, ledgeY: LEDGE_Y, pupil: PUPIL_L, camX0: -1.5, camX1: 2.5, camZ0: -4.4, camZ1: 2.0 };
/** THE BRAIN CINEMA (local to CINEMA; shots 6-9): x +-halfW, ceiling h, the screen wall at screenZ (THE SCREEN's picture is body's: the
 *  set builds its gilded FRAME + curtains round screenC, screenW x screenH, the picture area itself left EMPTY), the back wall backZ with
 *  THE BOOTH (floor boothY, its window round PROJ_L), the seat rows from row1Z back, the painter's lane in front of the screen (z
 *  paintZ +- 0.5, x 0 .. +3.6: no set geometry there: the scaffold rolls through it). CAMERA SPACE: x -1.5 .. 1.5, y 1.5 .. 4.2, z -4.0 ..
 *  4.0 EMPTY except the seats below y 1.0 and the crew. */
export const CND = { halfW: CN_HW, h: CN_H, backZ: CN_BACK, screenZ: SCREEN_Z, screenC: SCREEN_C, screenW: SCREEN_W, screenH: SCREEN_H, row1Z: ROW1_Z, boothY: BOOTH_Y, proj: PROJ_L, paintZ: PAINT_Z, camX0: -1.5, camX1: 1.5, camZ0: -4.0, camZ1: 4.0 };
export type { V3 };

// ---------------- THE RETINA STADIUM geometry (local to EYE; body places the sensor crowd with these) ----------------
/** the stadium bowl's centre line (x) + curvature: the wall curves toward +z away from the patch like a stadium */
export const RET_XC = OPTIC_L[0], RET_K = 0.07;
/** the retina wall's face z at (x, y) (local to EYE): flat-ish round THE PATCH, curving toward the camera at the sides + over the top */
export const retWallZ = (x: number, y: number) => RET_Z + RET_K * (x - RET_XC) * (x - RET_XC) + 0.16 * Math.max(0, y - 7.3) * Math.max(0, y - 7.3);
/** the tier ledges: TIER_N ledges, ledge k's TOP at TIER_Y0 + k * TIER_DY, TIER_D deep (the sensors stand on it at z = retWallZ + TIER_D / 2),
 *  running x TIER_X0 .. TIER_X1 */
export const TIER_N = 16, TIER_D = 0.17, TIER_X0 = -6.5, TIER_X1 = 9.5;
/** the service catwalk under the patch (top at LEDGE_Y, x CATWALK_X0 .. X1, out to z retWallZ + CATWALK_D): the tier at LEDGE_Y is the catwalk there */
export const CATWALK_X0 = 0.15, CATWALK_X1 = 3.05, CATWALK_D = 0.62;
/** is there a sensor LEDGE on tier k at x? (false inside THE PATCH's clear ring + where the catwalk replaces the tier) */
export const ledgeOpen = (x: number, k: number) => {
  const y = TIER_Y0 + k * TIER_DY;
  if (Math.hypot(x - OPTIC_L[0], y - OPTIC_L[1]) < PATCH_R + 0.12) return false;
  if (Math.abs(y - LEDGE_Y) < 0.1 && x > CATWALK_X0 - 0.05 && x < CATWALK_X1 + 0.05) return false;
  return x >= TIER_X0 && x <= TIER_X1;
};

// ---------------- THE BRAIN CINEMA dressing points (local to CINEMA) ----------------
/** the booth box on the back wall: x0..x1, its front face z fz (the back wall CN_BACK behind), floor BOOTH_Y, roof y top; the wide window
 *  (projectionist + THE BIG SWITCH) win [x0, x1, y0, y1]; the projector PORT (round, centre [x, y], radius r: the beam leaves through it) */
export const BOOTH = { x0: -3.45, x1: 0.15, fz: 5.12, top: 5.8, win: [-3.3, -1.68, 4.02, 5.48] as [number, number, number, number], port: { x: PROJ_L[0], y: PROJ_L[1], r: 0.33 } };
/** the warm house SCONCES (bulb centres, local): two on the back wall either side of the booth + two under it (all in C6turn), two on each side wall */
export const CN_SCONCES: V3[] = [[-4.35, 3.05, CN_BACK - 0.2], [1.25, 3.05, CN_BACK - 0.2], [-2.6, 2.35, CN_BACK - 0.2], [-0.35, 2.35, CN_BACK - 0.2],
  [-CN_HW + 0.2, 3.05, -4.6], [-CN_HW + 0.2, 3.05, 0.6], [CN_HW - 0.2, 3.05, -4.6], [CN_HW - 0.2, 3.05, 0.6]];
/** the seat grid: rows at z SEAT_Z[r], seats at x = SEAT_PITCH * k (k = -SEAT_K .. SEAT_K; the crew's CREW_X are seats +-1) */
export const SEAT_PITCH = 0.55, SEAT_K = 5, SEAT_Z = [0, 1, 2, 3, 4, 5].map((r) => ROW1_Z + 1.1 * r);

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
