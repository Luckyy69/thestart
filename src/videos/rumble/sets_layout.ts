// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared by the
// place modules (kept here so the place modules never import sets.ts: no import cycle). All values come from story.ts (lead): never
// move a contract point locally; ask the lead.
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, GROUND_Y, BEAN_L, HEDGE_Z, DECK_L, CRATE_L, CRATE_H, BEAN2_L, BENCH_L, BENCH_H,
  SHED_L, BEAN3_L, FENCE_Z, CHART_L, SQ_L, EASEL_L, HILL_L, HILL_H, SUN_BEARING, EARS_L, RUMBLE_L,
  ARM_HW, ARM_CEIL, ARM_FAR_Z, ROPE_Y, ROPE_R, ROPE_DX, ROPE_HALF, ROPE_Z0, TEAM_N, TEAM_DZ,
  LAB_BACK_Z, LAB_HW, LAB_CEIL, LAB_WIN_L, LAB_DESK_H, DRUM_L, DRUM_R, DRUM_W, PLAQUE_L, PLAQUE_W, PLAQUE_H, RULER_L, RULER_Y0, RULER_Y1, RULER_W, HEAR_Y0, HUM_Y, GUARD_L,
  CANAL_OPEN, EARDRUM_L, CANAL_R, EARDRUM_R,
  STAGE_HW, STAGE_BACK_Z, PROSC_H, STAGE_EDGE_Z, PIT_Y, CURTAIN_Z, TRUSS_Y, TRUSS_Z, SPOTS_L, STAGE_BEAN_L, METER_C, METER_W, METER_H, CRICKET_L, CROWD_Z,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BACK GARDEN (local to HOME; shots 1, 7) = the ghost FINAL garden (sets_garden.ts, inherited). THE HOOK SPOT (bean: BEAN's soles; a low
 *  HEDGE at hedgeZ); what sits behind his head in C1hook / C1demo / C1arm = calm warm sky + the soft hedge top (no busy detail behind his
 *  face). ears = his ear holes; rumble = the RUMBLE lettering anchor. CAMERA SPACE z > 0.3 in front of bean EMPTY. */
export const GARDEND = {
  groundY: GROUND_Y, bean: BEAN_L, hedgeZ: HEDGE_Z, deck: DECK_L, ears: EARS_L, rumble: RUMBLE_L, crate: CRATE_L, crateH: CRATE_H, bean2: BEAN2_L,
  bench: BENCH_L, benchH: BENCH_H, shed: SHED_L, bean3: BEAN3_L, fenceZ: FENCE_Z, chart: CHART_L, sq: SQ_L, easel: EASEL_L, hill: HILL_L,
  hillH: HILL_H, sunBearing: SUN_BEARING,
};
/** THE MUSCLE HALL (local to ARM; shot 2): the closed hall (floor groundY, walls +-hw, the sheath vault at ceil, the TENDON WALL at farZ),
 *  the skin windows on the left wall (x -hw). The ROPES (body's: they twitch) run at ropeY from ropeZ0 back to farZ at x = col * ropeDX
 *  (col -ropeHalf..ropeHalf), ropeR thick; the teams (cast's) stand on the floor every teamDZ along each rope. Keep the floor between the
 *  ropes clear (the workers stand there); dressing goes on the walls, the vault and the far wall. */
export const ARMD = { groundY: GROUND_Y, hw: ARM_HW, ceil: ARM_CEIL, farZ: ARM_FAR_Z, ropeY: ROPE_Y, ropeR: ROPE_R, ropeDX: ROPE_DX, ropeHalf: ROPE_HALF, ropeZ0: ROPE_Z0, teamN: TEAM_N, teamDZ: TEAM_DZ };
/** THE HUM LAB (local to LAB; shot 3): the closed room (floor, back wall backZ, walls +-hw, ceiling ceil), the WINDOW at win (a low sun
 *  outside: yours), the DESK (yours; top deskH) under the seismograph (body's: drum at drum, drumR, drumW), the plaque stand (props': plaque,
 *  plaqueW x plaqueH), THE RULER's backing board on the back wall (yours: a plain wooden board behind ruler; the painted scale + the HUM
 *  marker are props'), the guard's STOOL at guard (yours). */
export const LABD = {
  groundY: GROUND_Y, backZ: LAB_BACK_Z, hw: LAB_HW, ceil: LAB_CEIL, win: LAB_WIN_L, deskH: LAB_DESK_H, drum: DRUM_L, drumR: DRUM_R, drumW: DRUM_W,
  plaque: PLAQUE_L, plaqueW: PLAQUE_W, plaqueH: PLAQUE_H, ruler: RULER_L, rulerY0: RULER_Y0, rulerY1: RULER_Y1, rulerW: RULER_W, hearY0: HEAR_Y0, humY: HUM_Y, guard: GUARD_L,
};
/** THE EAR CANAL (local to EAR; shot 4): the head CROSS-SECTION block (yours: fills the whole frame of C4canal: flesh-pink + cream fat layers,
 *  a soft skin rim + a few cartoon hairs at the opening, the outside world (the low sun) glowing beyond the opening bottom-left), the CANAL
 *  TUNNEL cut lengthwise from open to drum (radius canalR, inner wall pink, glossy), the EARDRUM's ring frame at drum (the membrane is
 *  body's). The THUMB is body's. */
export const EARD = { open: CANAL_OPEN, drum: EARDRUM_L, canalR: CANAL_R, drumR: EARDRUM_R };
/** THE STAGE (local to STAGE; shots 5 + 6): the closed theatre (stage floor groundY, front edge edgeZ + a footlight row, the pit floor pitY,
 *  back wall backZ, wings +-hw, the proscenium arch proscH), THE CURTAIN at curtainZ (yours: red velvet, RISES on stageAt.curtain 776-800,
 *  heavy swag + gold fringe), the TRUSS (yours: hung on chains) at trussY / trussZ with the three spotlight HOUSINGS at spots (yours; their
 *  glowing lamp faces + beams are lightfx), THE AMP STACK + the METER CABINET (yours; the meter face + needle + lamps are body's at meter,
 *  meterW x meterH), the cricket's spot (keep clear), the pit (the meme crowd stands at crowdZ: keep clear). */
export const STAGED = {
  groundY: GROUND_Y, hw: STAGE_HW, backZ: STAGE_BACK_Z, proscH: PROSC_H, edgeZ: STAGE_EDGE_Z, pitY: PIT_Y, curtainZ: CURTAIN_Z, trussY: TRUSS_Y, trussZ: TRUSS_Z,
  spots: SPOTS_L, bean: STAGE_BEAN_L, meter: METER_C, meterW: METER_W, meterH: METER_H, cricket: CRICKET_L, crowdZ: CROWD_Z,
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
/** (inherited garden kit) 0 = the golden garden .. 1 = dusk: no dusk in this short (every garden shot is gold) */
export const duskAt = (_id: number, _f: number) => 0;
void smooth;

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      const r = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u = new THREE.Vector3().crossVectors(r, fw);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
let GCAMS: CS[] | null = null;
/** true when a sphere (world centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a
 *  margin) of any garden camera: dressing there is dropped (QA: the corner stays plain sky / hedge) */
export const inWatermark = (c: THREE.Vector3, rad: number) => {
  GCAMS ??= camSamples([1, 7]);
  const d = new THREE.Vector3();
  for (const C of GCAMS) {
    d.copy(c).sub(C.p);
    const z = d.dot(C.f);
    if (z < 0.3) continue;
    const x = d.dot(C.r) / (z * C.th), y = d.dot(C.u) / (z * C.tv), rx = rad / (z * C.th), ry = rad / (z * C.tv);
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};
const WCAMS = new Map<string, CS[]>();
/** inWatermark for any shots (the interiors' dressing: lanterns, windows, rails, signs): c in WORLD coords */
export const inWatermarkOf = (ids: number[], c: THREE.Vector3, rad: number) => {
  const key = ids.join(",");
  let cams = WCAMS.get(key);
  if (!cams) { cams = camSamples(ids, 3); WCAMS.set(key, cams); }
  const d = new THREE.Vector3();
  for (const C of cams) {
    d.copy(c).sub(C.p);
    const z = d.dot(C.f);
    if (z < 0.3) continue;
    const x = d.dot(C.r) / (z * C.th), y = d.dot(C.u) / (z * C.tv), rx = rad / (z * C.th), ry = rad / (z * C.tv);
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};
/** (inherited garden kit) no garden sunset camera in this short: nothing is dropped */
export const blocksSunset = (_c: THREE.Vector3, _rad: number, _top: number) => false;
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
