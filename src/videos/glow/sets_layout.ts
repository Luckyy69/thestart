// OWNER: agent a (sets). "Face Glow": the CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, WALL_T,
  ROOM_X0, ROOM_X1, ROOM_BACK_Z, ROOM_FRONT_Z, ROOM_CEIL, BEAN_L, WIN_C, WIN_W, WIN_H, BLIND_TOP, SWITCH_L, BED_L, BED_W, BED_D, BED_H,
  LAMP_L, NIGHTSTAND_H, LAMP_H, FAIRY_Y, MIRROR_L, MIRROR_C, MIRROR_W, MIRROR_H, MIRROR_YAW, GAUGE_L, SCI_L, RIG_L, CLOCK_C, CLOCK_R,
  CL_X0, CL_X1, CL_BACK_Z, CL_FRONT_Z, CL_CEIL, FURNACE_L, FURNACE_R, FURNACE_H, CHIMNEY_TOP, BELT_A, BELT_B, LEVER_L, CRATE_L,
  WORKER_A_L, WORKER_B_L, PORT_C, PORT_D, NEIGHBOURS, CELL_BULB,
} from "./story";
import { LOOKS, SUN_BEARING } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BEDROOM (local to HOME; shots 1, 3, 4, 5). Yours: the CLOSED cosy kid's-bedroom shell (floor groundY: honey wood boards; soft lilac
 *  walls with a white skirting board + a gentle star / cloud wallpaper pattern (no words); the ceiling with a plain cornice (calm: the hook
 *  band); the front wall frontZ behind every camera), THE WINDOW OPENING in the right-hand wall x1 (win centre, winW along z x winH: a real
 *  opening with a deep white frame + a sill; OUTSIDE: a garden, a fence, trees, rooftops, THE LOW SUN (sunBearing: it shines in through it)
 *  + a warm dusk sky = THE visible source of "dusk" + "afternoon"), posters / framed pictures (NO words), a bookshelf with toys, a
 *  dresser. Body's (keep clear): the blackout blind + its roller box at blindTop + the pull ring (in the window reveal), the wall switch
 *  (switch), THE CLOCK (clock, clockR), THE MIRROR (mirror), THE GAUGE (gauge), THE SUPER CAMERA rig (rig). Props': the bed (bed, bedW x bedD,
 *  bedH), the nightstand + lamp (lamp, nightstandH, lampH), the fairy lights (fairyY, along the back wall above the bed), the rug. Cast's:
 *  BEAN at bean (+ his reach: 0.75 m round him), THE SCIENTIST at sci. */
export const ROOMD = {
  groundY: GROUND_Y, x0: ROOM_X0, x1: ROOM_X1, backZ: ROOM_BACK_Z, frontZ: ROOM_FRONT_Z, ceil: ROOM_CEIL, wallT: WALL_T, bean: BEAN_L,
  win: WIN_C, winW: WIN_W, winH: WIN_H, blindTop: BLIND_TOP, switch: SWITCH_L, bed: BED_L, bedW: BED_W, bedD: BED_D, bedH: BED_H,
  lamp: LAMP_L, nightstandH: NIGHTSTAND_H, lampH: LAMP_H, fairyY: FAIRY_Y, mirror: MIRROR_L, mirrorC: MIRROR_C, mirrorW: MIRROR_W,
  mirrorH: MIRROR_H, mirrorYaw: MIRROR_YAW, gauge: GAUGE_L, sci: SCI_L, rig: RIG_L, clock: CLOCK_C, clockR: CLOCK_R, sunBearing: SUN_BEARING.dusk,
};
/** THE CELL (local to CELL; shot 2). Yours: a ROUND, cosy, rosy-peach FURNACE ROOM inside one of his cheek cells (a rounded chamber with soft
 *  quilted membrane-cushion wall panels: cute, never anatomical, nothing wet or slimy; a domed ceiling peaking at ceil with ribs + a round
 *  roof hatch where the chimney exits; a darker rosy tiled floor; a front wall behind every camera), THE TWO ROUND PORTHOLES in the back
 *  wall (ports[i] centres, portD across: thick brass rims; OUTSIDE: a warm pink-gold "inside the body" sky, the LOW SUN (sunBearing), and
 *  THE NEIGHBOURING CELLS (neighbours: little rounded domes, each with a chimney top: their photon puffs are props'), pipes + gauges (no
 *  numbers) on the side walls, the hanging bulb's cord + socket at bulb (the glow is lightfx's). Body's (keep clear): THE FURNACE
 *  (furnace, furnaceR, furnaceH; the chimney up to chimneyTop), the conveyor (beltA -> beltB), the lever (lever). Props': the crate (crate),
 *  coal-scuttle-style dressing. Cast's: the workers at workerA / workerB. */
export const CELLD = {
  groundY: GROUND_Y, x0: CL_X0, x1: CL_X1, backZ: CL_BACK_Z, frontZ: CL_FRONT_Z, ceil: CL_CEIL, wallT: WALL_T, furnace: FURNACE_L,
  furnaceR: FURNACE_R, furnaceH: FURNACE_H, chimneyTop: CHIMNEY_TOP, beltA: BELT_A, beltB: BELT_B, lever: LEVER_L, crate: CRATE_L,
  workerA: WORKER_A_L, workerB: WORKER_B_L, ports: PORT_C, portD: PORT_D, neighbours: NEIGHBOURS, bulb: CELL_BULB, sunBearing: SUN_BEARING.cell,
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
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still: a glide sweeps every wall through the corner) true when a sphere (WORLD centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin)
 *  of any camera of the shots `ids`: dressing there is dropped (QA: the corner stays plain wall / ceiling) */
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
/** the bedroom shots' watermark test (1, 3, 4, 5) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 4, 5], c, rad);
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
