// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BEAN_L, TABLE_L, TABLE_Y, JUG_L, GLASS_REST_L, SQUIRREL_L, BASKET_L,
  NOSE_IN_L, MOUTH_IN_L, BLOB_REST_L, CROSS_L, CROSSBUCK_L, WIND_TOP_L, WIND_R, WIND_BOT_L, TRAP_HINGE_L, TRAP_LEN, FOOD_TOP_L, FOOD_BOT_L,
  STOP_LINE_L, GUARD_L, NURSERY_WALL_Z, WINDOW_L, WINDOW_W, WINDOW_H, BEANN_L, CRIB_L, MATTRESS_Y, CRIB_RAIL_Y, BABY_L, MOBILE_L, RIVER_Y,
  TEAT_L, NOSE_IN_B, ROCK_LOW_L, ROCK_HIGH_L, ROCK_R, CHANNEL_Z, BFOOD_L, BWIND_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PICNIC (local to HOME; shots 1-2, 7): the meadow at groundY (a gentle hilltop, grass), the checked blanket under BEAN at bean; the
 *  picnic table screen-right (top centre table, top at tableY) with the jug, the glass's rest spot, the squirrel's spot; the basket
 *  screen-left; the far valley + hills beyond (-z) into the low sun + haze (SHARP). CAMERA SPACE (keep EMPTY of set geometry): x -1.2 ..
 *  1.6, z 0.4 .. 3.8, y 0.5 .. 2.0 (C1gulp, C1front, C2try, C2throat, C7follow). The WATERMARK corner (top-left of every framing) = clean
 *  sky: no tree, no kite, no bunting, no balloon there. */
export const HOMED = { groundY: GROUND_Y, bean: BEAN_L, table: TABLE_L, tableY: TABLE_Y, jug: JUG_L, glassRest: GLASS_REST_L, squirrel: SQUIRREL_L, basket: BASKET_L, camX0: -1.2, camX1: 1.6, camZ0: 0.4, camZ1: 3.8 };
/** THE THROAT (local to THROAT; shot 3): the cut-away head + neck in profile facing +x, the cut face on z = 0, rooms 1.2 m deep; see story.ts
 *  for every point. The sets build the shell, rooms, the nose tunnel, the mouth + lips frame + tongue slide, the crossing hall (floor +
 *  stop-line paint), the windpipe HOLE (an opening: the trapdoor = body) + the AIR pipe (front, ribbed, blue, a big painted "AIR" sign) and
 *  the FOOD pipe (back, orange-pink, "FOOD"). CAMERA SPACE: z > 0.4 EMPTY. */
export const THROATD = { noseIn: NOSE_IN_L, mouthIn: MOUTH_IN_L, blobRest: BLOB_REST_L, cross: CROSS_L, crossbuck: CROSSBUCK_L, windTop: WIND_TOP_L, windR: WIND_R, windBot: WIND_BOT_L, trapHinge: TRAP_HINGE_L, trapLen: TRAP_LEN, foodTop: FOOD_TOP_L, foodBot: FOOD_BOT_L, stopLine: STOP_LINE_L, guard: GUARD_L, camZ0: 0.4 };
/** THE NURSERY (local to NURSERY; shots 4, 6): the back wall at wallZ with the window (win: centre, winW x winH) + the curtains (story
 *  curtainAt), BEAN's soles at bean, the crib at crib (mattress top mattressY, rail top railY), baby BEAN's soles at baby, the mobile at
 *  mobile. CAMERA SPACE: z > 1.0 EMPTY + the box x 0.5..1.4, z -0.3..0.6 in front of the crib (C4push, C6meme). */
export const NURSERYD = { wallZ: NURSERY_WALL_Z, win: WINDOW_L, winW: WINDOW_W, winH: WINDOW_H, bean: BEANN_L, crib: CRIB_L, mattressY: MATTRESS_Y, railY: CRIB_RAIL_Y, baby: BABY_L, mobile: MOBILE_L, camZ0: 1.0 };
/** THE BABY THROAT (local to BABY; shot 5): the chubby cut-away (profile facing +x, rooms 1.4 m deep), the river-valley floor at riverY
 *  with its two channels at channelZ (front + back of the rock), the teat at the mouth, the nose entrance, the rock's low / high spots
 *  (body builds the rock + the river + the teat; the sets build the valley bed, banks, the nose tunnel, the food pipe at food + the
 *  windpipe at wind). CAMERA SPACE: z > 0.4 EMPTY; y > 3.6 above the cut face clear (C5river looks down). */
export const BABYD = { riverY: RIVER_Y, teat: TEAT_L, noseIn: NOSE_IN_B, rockLow: ROCK_LOW_L, rockHigh: ROCK_HIGH_L, rockR: ROCK_R, channelZ: CHANNEL_Z, food: BFOOD_L, wind: BWIND_L, camZ0: 0.4 };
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
