// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   PARK (shots 1, 2, 4, 8; lightfx_place ParkFx): golden: low sun SHAFTS through the big tree's canopy, dust + pollen MOTES
//     and a few dandelion seeds drifting, warm sparkle on the pond, long tree + lamppost shadow pools (world shadows), a warm
//     rim BEHIND BEAN's head (never over a face); the PEAK pop-art radiating glow + rim behind his head (shot 4); dusk: the last
//     warm streak across the path, blue haze in the distance, the street lamps' warm glow cones + pools (THE lamppost glows),
//     fireflies.
//   HQ (shots 3, 5, 7; HqFx): the screens' glow spilling onto the floor + the editor (cool for the eye screens, warm for the
//     OUTPUT), projector-beam dust, the warm pendant pools -> "alert" (306-316): a rotating PINK NOSE-ALERT beacon sweep (>= 6
//     frames per sweep); night: blue monitor haze, the warm desk-lamp cone over the splicer; on every OUTPUT blackout the
//     room's screen-spill dips with it (story spliceAt.black, BLACKOUTS).
//   BATH (shot 6; BathFx): the frosted window's cool dawn shafts + steam haze, the warm lamp's glow pool on the tiles + a warm
//     rim on BEAN, a soft sheen. Nothing over his face.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { ParkFx, HqFx, BathFx } from "./lightfx_place";

export type FK = { shafts: number; motes: number; rim: number; peak: number; alert: number; screens: number; lamps: number; streak: number; haze: number };
const Z: FK = { shafts: 0, motes: 0, rim: 0, peak: 0, alert: 0, screens: 0, lamps: 0, streak: 0, haze: 0 };
const FXK: Record<Look, FK> = {
  park: { ...Z, shafts: 1, motes: 0.9, rim: 0.8, haze: 0.6 },
  peak: { ...Z, rim: 0.2, peak: 1, haze: 0.2 },
  hq: { ...Z, shafts: 0.85, screens: 1, motes: 0.6, haze: 0.5, lamps: 1 },
  alert: { ...Z, shafts: 0.4, screens: 1.1, alert: 1, motes: 0.3, haze: 0.6, lamps: 0.6 },
  dawn: { ...Z, shafts: 0.85, motes: 0.5, haze: 0.7, rim: 0.4, lamps: 1 },
  night: { ...Z, screens: 1.2, motes: 0.2, haze: 0.6, lamps: 1 },
  dusk: { ...Z, streak: 1, motes: 0, haze: 0.7, rim: 0.4, lamps: 1 },
};
const mixK = (a: FK, b: FK, k: number): FK => { const o = { ...a }; for (const key of Object.keys(a) as (keyof FK)[]) o[key] = a[key] + (b[key] - a[key]) * k; return o; };
export const fkAt = (id: number, f: number): FK => {
  const s = SHOTS[id - 1], x = XFADE[id + 1] ?? 0;
  let K = FXK[s.look];
  for (const r of LOOK_RAMPS) {
    if (r[4] !== s.place || f < r[2]) continue;
    const g = smooth((f - r[2]) / Math.max(1, r[3] - r[2]));
    if (r[2] >= s.a && r[2] < s.b + x / 2) K = mixK(K, FXK[r[1]], g);
    else if (s.look === r[1] && s.a > r[2] && s.a <= r[3]) K = mixK(FXK[r[0]], K, g);
  }
  return K;
};
/** DEBUG (stills only, keep false): hide every lightfx layer */
const DEBUG_OFF = false;

export class LightFx {
  root = new THREE.Group();
  private parkFx = new ParkFx(); private hqFx = new HqFx(); private bathFx = new BathFx();
  constructor() { this.root.add(this.parkFx.root, this.hqFx.root, this.bathFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    if (place === "park") this.parkFx.update(id, t, f, cam, sunDir, look, K); else this.parkFx.hide();
    if (place === "hq") this.hqFx.update(id, t, f, cam, sunDir, look, K); else this.hqFx.hide();
    if (place === "bath") this.bathFx.update(id, t, f, cam, sunDir, look, K); else this.bathFx.hide();
    this.root.visible = !DEBUG_OFF;
  }
}
