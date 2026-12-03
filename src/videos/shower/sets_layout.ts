// OWNER: agent a (sets). The CONTRACT positions (re-exported by sets.ts: import them from "./sets") + the rig helpers shared
// by the place modules (kept here so the place modules never import sets.ts: no import cycle).
import * as THREE from "three";
import {
  SHOTS, V3, LOOK_RAMPS, XFADE, Look, smooth, camAt, SUN_FROM, BATH_HW, BATH_H, BATH_BACK, BATH_FRONT, ALCOVE_HW, ALCOVE_Z, TUB_L, TUB_W, TUB_D, TUB_Y,
  WINDOW_L, WINDOW_W, WINDOW_H, HALL_HW, HALL_H, HALL_BACK, BATHDOOR_L, STUDIO_HW, STUDIO_H, STUDIO_BACK, BOOTH_BACK, BOOTHWIN_L, BOOTHWIN_W, BOOTHWIN_H, LAMP_L,
} from "./story";
import { LOOKS } from "./looks";
import { mixRec } from "./sets_kit";

// ---------------- CONTRACTS (world metres; all LOCAL to their place) ----------------
/** THE BATHROOM (local to BATH; shots 1-4, 6): a tiny room x +-halfW, floor 0, ceiling h, the BACK wall at z back, the DOOR wall at
 *  z front (behind every camera). The tub ALCOVE (sets own the shell: its tiled back + side walls at x +-alcoveHW from z back to
 *  alcoveZ, the BATHTUB (base centre tub, tubW x tubD, rim tubY: an enamel tub with a tiled front panel), the frosted WINDOW in
 *  the screen-left alcove wall (win: centre, w along z, h)). Body owns the curtain + rail, the showerhead + spray, the tile-hit
 *  flashes + the suds; props own the duck, the niche bottles, the sink + mirror, the towel, the bath mat. CAMERA SPACE: |x| <
 *  0.9, z -0.2..2.9, y 0.9..2.2 EMPTY (the glides from the curtain into the alcove mouth + the pull-back to the door run through
 *  it: nothing hangs into it). */
export const BATHD = { halfW: BATH_HW, h: BATH_H, back: BATH_BACK, front: BATH_FRONT, alcoveHW: ALCOVE_HW, alcoveZ: ALCOVE_Z, tub: TUB_L, tubW: TUB_W, tubD: TUB_D, tubY: TUB_Y,
  win: { c: WINDOW_L, w: WINDOW_W, h: WINDOW_H }, camHW: 0.9, camZ0: -0.2, camZ1: 2.9, camY0: 0.9, camY1: 2.2 };
/** THE HALLWAY (local to HALL; shot 5): a corridor x +-halfW, ceiling h, the back wall at z back (the bathroom door at door: props
 *  own nothing on that wall except the console + the cat's things: sets own the door, frames, skirting, wallpaper, a runner rug).
 *  CAMERA SPACE: |x - 0.2| < 1.0, z 0.6..3.0, y 0.8..1.8 EMPTY. */
export const HALLD = { halfW: HALL_HW, h: HALL_H, back: HALL_BACK, door: BATHDOOR_L, camZ0: 0.6, camZ1: 3.0 };
/** THE STUDIO (local to STUDIO; shots 7, 8): a room x +-halfW, ceiling h, the BOOTH WALL at z back (the window opening win: centre,
 *  w x h: props own the glass + its FOG; the booth door opening at story BOOTHDOOR_L: props own the door + the RECORDING lamp),
 *  THE BOOTH behind it (z back .. boothBack, x -1.9..0.6: TILED LIKE A SHOWER inside (glossy tiles, a little shelf), a warm
 *  shower-light glow, steam: all hidden by the fog until the wipe), acoustic foam panels + warm wood slats on the control-room
 *  walls, a dark rug, a soft ceiling, plants, the warm floor LAMP (lamp: base). The SPEAKER WALL rectangle on the screen-right
 *  wall (story SPKWALL_L, SPKWALL_W x SPKWALL_H: props) stays CLEAR. CAMERA SPACE: |x| < 1.4, z -0.2..3.8, y 1.0..2.0 EMPTY
 *  (+ the glide to the knob dips to y 1.4 over the desk front: nothing hangs there). */
export const STUDIOD = { halfW: STUDIO_HW, h: STUDIO_H, back: STUDIO_BACK, boothBack: BOOTH_BACK, win: { c: BOOTHWIN_L, w: BOOTHWIN_W, h: BOOTHWIN_H }, lamp: LAMP_L, camHW: 1.4, camZ0: -0.2, camZ1: 3.8 };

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
