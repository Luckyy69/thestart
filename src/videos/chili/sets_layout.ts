// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import { SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, STREET_HW, TUMBLE_Z, MGATE_L, MGATE_W, TONGUE_Z0, TONGUE_Z1, TONGUE_HW, PALATE_Y, HQ_FRONT, HQ_HW, HQ_H, RIDGE_Z, BUSH_L, BUSH_H, BUSH_R, PERCH_L } from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE STREET (local to STREET; shots 1, 4, 5). Cobbles y 0 along z (|x| < halfW, from z +12 to -40), market stalls + shopfronts
 *  beyond |x| > halfW on both sides (the near stalls at z -1.5 .. -8 frame BEAN), the far end a little square with a fountain +
 *  a painted skyline. The tumbleweed rolls along x at z tumbleZ (keep it CLEAR: nothing taller than 0.1 m on |x| < 2.4 there).
 *  CAMERA SPACE: |x| < 1.4, z 0.6..5.0, y 0.8..2.2 EMPTY (no awning, bunting or lamp hangs into it); nothing within 0.5 m of
 *  BEAN_L or THERMO_L. */
export const STREETD = { halfW: STREET_HW, tumbleZ: TUMBLE_Z, camHW: 1.4, camZ0: 0.6, camZ1: 5.0, camY0: 0.8, camY1: 2.2 };
/** INSIDE THE MOUTH (local to MOUTH; shot 2). The LIPS GATE (portal 1 inn face: an opening MGATE_W wide centred on gate, facing
 *  +z) set in an outer FACE WALL (BEAN's skin, >= 12 m wide x 14 m tall at z gate[2] so the dive's first frames (camera 8.7 m
 *  out at the dissolve) see only lips + skin, like the MOUTHPORT card); the tongue's crown y 0 from z tongueZ0 to the throat at
 *  tongueZ1, |x| < tongueHW, curling up into the teeth cliffs beyond; the palate at palateY. CAMERA SPACE (the dive through
 *  the gate + the glide over the tongue): |x| < 0.9, y 0.4..2.0 from z +9 to -0.2 EMPTY (the gate's opening + the air above
 *  the tongue); nothing within 0.4 m of interior's alarm boxes or cast's burglar. */
export const MOUTHD = { gate: MGATE_L, gateW: MGATE_W, tongueZ0: TONGUE_Z0, tongueZ1: TONGUE_Z1, tongueHW: TONGUE_HW, palateY: PALATE_Y, camHW: 0.9, camY0: 0.4, camY1: 2.0, camZ0: -0.2, camZ1: 9.0 };
/** BRAIN HQ (local to HQ; shot 3): a room x +-halfW, floor 0, ceiling h, the FRONT WALL at z front (it holds interior's round
 *  ALARM screen + props' FIRE sign + sirens: keep those CLEAR), side walls, a back wall at z backZ (behind every camera). The
 *  officer's floor area z -2.2..-0.6 |x| < 1.4 stays CLEAR of dressing (props: the FIRE button + the console). CAMERA SPACE z
 *  -0.2..+3.6 |x| < 1.4 y 1.0..3.4 EMPTY (the pull-back from the screen runs through it). */
export const HQD = { halfW: HQ_HW, h: HQ_H, front: HQ_FRONT, backZ: 5.0, camZ0: -0.2, camZ1: 3.6, camHW: 1.4 };
/** THE JUNGLE RIDGE (local to JUNGLE; shots 6-8). The ridge floor y 0 for z > ridgeZ (moss, ferns, roots, a few rocks); beyond
 *  it the VALLEY drops away (y down to ~-12) into rolling hills out to z -90 (the bird flies over it; props' sprouts pop up on
 *  its near slopes at story SPROUT_L(i): keep those spots open grass); the hero CHILI BUSH at bush (BUSH_H tall, ~BUSH_R) with
 *  its PERCH branch (perch: the bird stands there 552-690: a sturdy horizontal branch, nothing in front of it toward +z);
 *  jungle walls of big leaves both sides beyond |x| > 2.4. CAMERA SPACE: |x| < 1.5, y 0.8..2.0, z 1.4..4.6 EMPTY + the crane
 *  path over the bush (shot 7: y 2.5..4.0 from z 3 to -1) EMPTY; the strip z 0.5..1.1, x -1.8..1.8 (the bird's stroll) clear
 *  ground; nothing taller than 0.4 m within 0.5 m of BEANJ_L. */
export const JUNGLED = { ridgeZ: RIDGE_Z, bush: BUSH_L, bushH: BUSH_H, bushR: BUSH_R, perch: PERCH_L, camHW: 1.5, camY0: 0.8, camY1: 2.0, camZ0: 1.4, camZ1: 4.6 };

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
export type { V3 };
