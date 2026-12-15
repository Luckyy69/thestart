// OWNER: agent a (sets). "Stomach Eats Itself": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers
// shared by the place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead):
// never move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  BEAN_L, BEAN_HEAD, BLANKET_C, BLANKET_W, BLANKET_D, BASKET_C, TREE_C, THOUGHT_C, THOUGHT_R,
  SM_X0, SM_X1, SM_BACK_Z, SM_FRONT_Z, SM_CEIL, POOL_C, POOL_W, POOL_D, RIM_H, RIM_T, ACID_Y, RIM_PLATE_C, RIM_PLATE_W, RIM_PLATE_H, WALK_Z0,
  WALK_Z1, WALK_Z, TILE_COLS, TILE_ROWS, TILE_S, TILE_X0, TILE_Y0, TILE_Z, TILE_W, TILE_H, BIG_PLATE_C, BIG_PLATE_W, BIG_PLATE_H, WARN_C, WARN_R,
  CAL_C, CAL_W, CAL_H, GAUGE_C, GAUGE_R, ACID_PLATE_C, ACID_PLATE_W, ACID_PLATE_H, MON_CART, MON_C, MON_W, MON_H, LAMP_C, HATCH_C, HATCH_D,
  TUMMY_POOL, TUMMY_WALK,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE PICNIC (local to PARK; shots 1 + 5). Yours: a grassy HILLTOP park at GOLDEN HOUR that reaches a far horizon (never a floating box
 *  set): lush painted grass (soft AO, a few clover + daisy dots, a mown path curving away), the hill brow behind BEAN falling away to a
 *  hazy blue VALLEY with a little far town (warm roofs, no text), a river glint, soft far HILLS, a peach-to-lilac sky; THE SHADE TREE
 *  (tree: a big round painted canopy + trunk, screen-left; its canopy edge NEVER in the watermark corner, the trunk never behind his head);
 *  a couple of far trees + bushes. THE LOW SUN at sunBearing (world draws THE SUN DISC: keep that sky patch open for C5follow). Keep clear:
 *  BEAN (0.6 m round bean / beanHead, incl. the burger at his chest screen-right, the "whoa" palm, the FOLLOW board SCREEN-LEFT of his head),
 *  THE THOUGHT BUBBLE (thought, thoughtR + 0.15 m: plain sky / far hills behind it, never the sun or a busy edge), the picnic blanket +
 *  basket spots (blanket, blanketW x blanketD, basket: props'), the hook band in C1hook (top 12-37 %: only soft sky / far hills behind the
 *  letters), the watermark corner. Loop-safe idles only (cyc()): grass sway, leaf flutter, far birds (never lined up on BEAN's hair). */
export const PARKD = {
  groundY: GROUND_Y, bean: BEAN_L, beanHead: BEAN_HEAD, blanket: BLANKET_C, blanketW: BLANKET_W, blanketD: BLANKET_D, basket: BASKET_C,
  tree: TREE_C, thought: THOUGHT_C, thoughtR: THOUGHT_R, sunBearing: SUN_BEARING.park,
};
/** THE STOMACH (local to STOMACH; shots 2-4). Yours: a COSY PINK FACTORY ROOM (a closed room: x0..x1, backZ, a front wall frontZ behind
 *  every camera, ceil): soft pink plaster walls with cream trim + rivet rows + hazard-stripe skirting, a warm mauve floor (soft AO), rounded
 *  corners, a few round wordless wall dials + a big round porthole window or two on the SIDE walls showing a soft pink glow (no organs), the
 *  ceiling with chunky cream beams (rounded). THE POOL BASIN (pool, poolW x poolD: a raised round-cornered basin, rim rimH tall + rimT thick,
 *  cream-pink tiles + a hazard stripe; its inside dark green down to below acidY: the lime ACID SURFACE + bubbles are body's), THE WALKWAY
 *  between the basin and the back wall (walkZ0..walkZ1: a steel-plate floor with rivets + a low yellow kerb along the basin), THE LINING
 *  WALL = the back wall: a sturdy dusty-rose BRICK BASE up to tileY0 and a chunky cream FRAME round the tile band (tileX0..tileX0+tileW,
 *  tileY0..tileY0+tileH: the tiles themselves are body's: leave the band EMPTY + flat at tileZ), plain plaster above it (THE BIG PLATE, THE
 *  WARNING GAUGE + THE CALENDAR hang there: body's). NO pipes, NO hoses, NO tubes, NO cables anywhere (QA: tube shapes). Keep clear: the
 *  ACID GAUGE pedestal (gauge + acidPlate: body's: 0.3 m round), THE MONITOR + cart (monCart, monC: body's: 0.5 m), THE LAMP (lamp: body's:
 *  0.5 m) + THE HATCH (hatch, hatchD: body's: a round opening in the ceiling over the pool), TUMMY's spots (tummyPool, tummyWalk + 0.5 m),
 *  the crew's walkway line (walkZ), the watermark corner (top-left of C2pool, C2tummy, C3wall, C3tiles, C4crew, C4meme + the glides). */
export const STOMACHD = {
  groundY: GROUND_Y, x0: SM_X0, x1: SM_X1, backZ: SM_BACK_Z, frontZ: SM_FRONT_Z, ceil: SM_CEIL, wallT: WALL_T, pool: POOL_C, poolW: POOL_W, poolD: POOL_D,
  rimH: RIM_H, rimT: RIM_T, acidY: ACID_Y, rimPlate: RIM_PLATE_C, rimPlateW: RIM_PLATE_W, rimPlateH: RIM_PLATE_H, walkZ0: WALK_Z0, walkZ1: WALK_Z1,
  walkZ: WALK_Z, tileCols: TILE_COLS, tileRows: TILE_ROWS, tileS: TILE_S, tileX0: TILE_X0, tileY0: TILE_Y0, tileZ: TILE_Z, tileW: TILE_W, tileH: TILE_H,
  bigPlate: BIG_PLATE_C, bigPlateW: BIG_PLATE_W, bigPlateH: BIG_PLATE_H, warn: WARN_C, warnR: WARN_R, cal: CAL_C, calW: CAL_W, calH: CAL_H,
  gauge: GAUGE_C, gaugeR: GAUGE_R, acidPlate: ACID_PLATE_C, acidPlateW: ACID_PLATE_W, acidPlateH: ACID_PLATE_H, monCart: MON_CART, monC: MON_C,
  monW: MON_W, monH: MON_H, lamp: LAMP_C, hatch: HATCH_C, hatchD: HATCH_D, tummyPool: TUMMY_POOL, tummyWalk: TUMMY_WALK,
  sunBearing: SUN_BEARING.stomach,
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
/** (inherited garden kit) 0 = day .. 1 = dusk: none in this short (the turn is THE CEILING LAMP's amber) */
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
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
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
/** the picnic shots' watermark test (1, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 5], c, rad);
/** the stomach shots' watermark test (2, 3, 4) */
export const inWatermarkStomach = (c: THREE.Vector3, rad: number) => inWatermarkOf([2, 3, 4], c, rad);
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
