// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BEAN_L, PUSH_BEAN_L, JAMB_PUSH_L, SUN_BEARING,
  HALL_BACK_Z, WALL_T, HALL_X0, HALL_X1, HALL_CEIL, HALL_FRONT_Z, DOOR_X, DOOR_HW, DOOR_H, DOOR_TRIM, NEXT_BACK_Z, TIMER_L, TIMER_R, SCONCE_L,
  WIN_L, WIN_W, WIN_H, BENCH_L, BENCH_W, BENCH_D, BENCH_H, SEAT_L, LAMP_L, LAMP_SHADE_L, CHAIN_L,
  BR_X0, BALC_EDGE_X, BR_BACK_Z, BR_FRONT_Z, BR_CEIL, BAY_Y, BAY_X1, PORT_L, LEVER_L, CABLE_PTS, SHOULDER_L, DELTOID_R, OP_L,
  AUC_BACK_Z, AUC_HW, AUC_CEIL, AUC_FRONT_Z, RISER_H, RISER_Z, PODIUM_L, PODIUM_H, BLOCK_L, CHANDELIER_L, CHAIR_ROWS, CHAIR_DX, CHAIR_SEAT_H,
  AUC_SEAT_L, GIRAFFE_L, AUCT_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE HALLWAY (local to HOME; shots 1, 3, 5, 7). The closed painted hallway (floor groundY, the BACK WALL centre plane backZ (wallT thick),
 *  the ends x0 / x1, ceiling ceil, a front wall at frontZ far behind every camera). THE DOORWAY (yours: the opening + its painted trim; the
 *  INNER FACE of the screen-right jamb at x doorX + doorHW is where the back of BEAN's hand presses = jamb; it must read as a solid wooden face
 *  in C1door / C3door), the lit NEXT ROOM beyond (back wall nextBackZ: closed, a window light of its own). The WINDOW (win, winW x winH: the
 *  low sun outside: THE visible source of the hall's key light + the sunset of THE TURN), THE BENCH (bench: yours, BEAN sits on it at seat),
 *  THE FLOOR LAMP (lamp foot, shade, its PULL-CHAIN bead at chain: yours; it DIES 900-903 (story snackAt.lamp): the shade's glow + the bulb
 *  off), THE SCONCE (sconce: a visible warm bulb). The PUSH TIMER stand + dial is props' (timer, timerR): keep its floor spot clear. BEAN's
 *  spots (bean / pushBean) clear of dressing. CAMERA SPACE z > 0.9 EMPTY. */
export const HALLD = {
  groundY: GROUND_Y, backZ: HALL_BACK_Z, wallT: WALL_T, x0: HALL_X0, x1: HALL_X1, ceil: HALL_CEIL, frontZ: HALL_FRONT_Z,
  doorX: DOOR_X, doorHW: DOOR_HW, doorH: DOOR_H, doorTrim: DOOR_TRIM, nextBackZ: NEXT_BACK_Z, jamb: JAMB_PUSH_L, bean: BEAN_L, pushBean: PUSH_BEAN_L,
  timer: TIMER_L, timerR: TIMER_R, sconce: SCONCE_L, win: WIN_L, winW: WIN_W, winH: WIN_H, bench: BENCH_L, benchW: BENCH_W, benchD: BENCH_D, benchH: BENCH_H,
  seat: SEAT_L, lamp: LAMP_L, shade: LAMP_SHADE_L, chain: CHAIN_L, sunBearing: SUN_BEARING,
};
/** THE CONTROL ROOM (local to BRAIN; shots 2, 4): the balcony (floor groundY from x0 to the rail at edgeX, back wall backZ, ceiling ceil,
 *  front wall frontZ behind the cameras), the PORTHOLE (port: the low sun outside), the consoles (yours: curved desks with dials + little
 *  screens, NO words), the rail, THE SHOULDER BAY below (floor bayY, far wall bayX1). The LEVER + its base + the PUSH plate, the NERVE CABLE
 *  (cable: its route, body's) and THE SHOULDER (shoulder, deltoidR: body's) are agent b's: keep their volumes clear. The operator stands at op. */
export const BRAIND = {
  groundY: GROUND_Y, x0: BR_X0, edgeX: BALC_EDGE_X, backZ: BR_BACK_Z, frontZ: BR_FRONT_Z, ceil: BR_CEIL, bayY: BAY_Y, bayX1: BAY_X1, port: PORT_L,
  lever: LEVER_L, cable: CABLE_PTS, shoulder: SHOULDER_L, deltoidR: DELTOID_R, op: OP_L,
};
/** THE AUCTION ROOM (local to AUCTION; shot 6): the closed posh room (floor, back wall backZ, side walls +-hw, ceiling ceil, a front wall at
 *  frontZ), the RISER (riserH high, front edge riserZ: yours), the CHANDELIER (chandelier: yours, the visible key light), wall lamps, red velvet
 *  curtains, wood panels, the CHAIRS (yours: rows at chairRows z, chairDX apart, seat chairSeatH; leave BEAN's seat (auc seat) + every bidder
 *  seat free for the cast), THE PODIUM + the sound block (podium / podiumH / block: props'), the auctioneer (auct) + the giraffe (giraffe:
 *  ~4 m tall: keep 1.2 m round it + the ceiling clear above it) are cast's. */
export const AUCD = {
  groundY: GROUND_Y, backZ: AUC_BACK_Z, hw: AUC_HW, ceil: AUC_CEIL, frontZ: AUC_FRONT_Z, riserH: RISER_H, riserZ: RISER_Z, podium: PODIUM_L, podiumH: PODIUM_H,
  block: BLOCK_L, chandelier: CHANDELIER_L, chairRows: CHAIR_ROWS, chairDX: CHAIR_DX, chairSeatH: CHAIR_SEAT_H, seat: AUC_SEAT_L, giraffe: GIRAFFE_L, auct: AUCT_L,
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
/** the hallway shots' watermark test (1, 3, 5, 7) */
export const inWatermark = (c: THREE.Vector3, rad: number) => inWatermarkOf([1, 3, 5, 7], c, rad);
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
