// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, CORNER_L, STREET_KERB, HQ_HW, HQ_H, HQ_FRONT, ARCHDOOR_L, CAB_X0, CAB_X1, CAB_Z, CAB_H,
  CONSOLE_L, CONSOLE_W, CONSOLE_D, MONITOR_L, MONITOR_W, MONITOR_H, LAB_HW, LAB_H, LAB_BACK, WIN_L, WIN_W, WIN_H, SCREEN_L, SCREEN_W, SCREEN_H,
  FRONT_HW, FRONT_H, FRONT_BACK,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE STREET CORNER (local to STREET; shots 1, 4, 9): the CORNER building fills x > corner.x, z > corner.z (its long face along the
 *  pavement faces -x; its face along the cross street faces -z); the pavement x kerb .. corner.x running along z (the road beyond the
 *  kerb, x < kerb); the CROSS STREET z < corner.z (both ways along x; the far side's houses at z ~ -5): the low sun shines out of it
 *  from screen-right (looks SUN_BEARING street). CAMERA SPACE: x -1.0 .. 0.8, z 0.0 .. 5.0, y 0.9 .. 1.9 EMPTY (+ BEAN's walk lane
 *  BEAN_WALK and grandpa's GPA_WALK: 0.5 m clear either side). */
export const STREETD = { corner: CORNER_L, kerb: STREET_KERB, camX0: -1.0, camX1: 0.8, camZ0: 0.0, camZ1: 5.0,
  /** the BUILT corner block (sets): its pavement face at x = bx, its cross-street face at z = bz, a ROUNDED corner (radius rr).
   *  NOTE (contract): story GPA_WALK passes (0.8, 0, -0.3) and BEAN_WALK passes ~(0.71, 0, -1.2), so a facade ON CORNER_L.x 0.8
   *  would put grandpa inside the wall: the block's faces sit 0.45 m further in (x 1.25, z -1.25) to keep the walks clear. */
  bx: 1.25, bz: -1.25, rr: 0.45,
  /** the near-side pavement round the corner (to the cross street's kerb at z kerbZ), the cross street's far kerb + far facades */
  kerbZ: -2.45, farKerbZ: -5.3, farZ: -6.3, roadX0: -5.6, farX: -6.8 };
/** BRAIN HQ (local to HQ; shots 2, 3, 5): a room x +-halfW, ceiling h, the FRONT wall at z front (the console zone x < -0.3, the archive
 *  DOORWAY door (an opening 0.95 x 2.1 + a short warm-lit corridor behind it, to z front - 1.2), the ARCHIVE x > 0.9 (body owns the
 *  cabinet run cab: x0..x1, fronts at z, height h)); body owns the console + the monitor + the alarm lamp + the sign: keep their
 *  boxes clear. CAMERA SPACE: |x| < 3.0, z -1.2 .. 3.6, y 0.9 .. 2.4 EMPTY. */
export const HQD = { halfW: HQ_HW, h: HQ_H, front: HQ_FRONT, backZ: 4.4, door: ARCHDOOR_L, doorW: 0.95, doorH: 2.1, cab: { x0: CAB_X0, x1: CAB_X1, z: CAB_Z, h: CAB_H },
  console: { c: CONSOLE_L, w: CONSOLE_W, d: CONSOLE_D }, monitor: { c: MONITOR_L, w: MONITOR_W, h: MONITOR_H }, camHW: 3.0, camZ0: -1.2, camZ1: 3.6 };
/** THE LAB (local to LAB; shots 6, 7): a room x +-halfW, ceiling h, the BACK wall at z back (the SCAN SCREEN opening screen: body owns
 *  the screen), the WINDOW opening in the screen-left wall (win: centre, w along z, h: body owns the blinds; sets own the frame, the
 *  glass, the sky + a sunny view outside), the floor, the ceiling (light panels). CAMERA SPACE: |x| < 1.6, z -0.6 .. 4.5, y 1.0 ..
 *  2.2 EMPTY. */
export const LABD = { halfW: LAB_HW, h: LAB_H, back: LAB_BACK, win: { c: WIN_L, w: WIN_W, h: WIN_H }, screen: { c: SCREEN_L, w: SCREEN_W, h: SCREEN_H }, camHW: 1.6, camZ0: -0.6, camZ1: 4.5 };
/** THE FACT-CHECK OFFICE (local to FRONT; shot 8): x +-halfW, ceiling h, the BACK wall at z back = the glowing FRONTAL PANELS (sets).
 *  CAMERA SPACE: |x| < 0.8, z -0.3 .. 2.8, y 0.9 .. 1.9 EMPTY. */
export const FRONTD = { halfW: FRONT_HW, h: FRONT_H, back: FRONT_BACK, camHW: 0.8, camZ0: -0.3, camZ1: 2.8 };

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
