// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; NO HARD EDGES: every glow / haze / pool fades out softly; NO dark halo /
// disc round any head; NO haze veil over a face, the overlay labels, the zoom bubble, the comment bubble):
//   GARDEN (every shot; lightfx_place GardenFx):
//     "golden" (frame 0 = THE LOOP; shots 1, 2; shot 3 to 272; back 768-792): THE SUN's bloom (the visible disc: a warm feathered halo), a
//       warm haze over the valley, soft warm POOLS where the low sun lands on the soil, golden motes / pollen, THE STORM BANK's gold-lit edge
//       glow on the sun side.
//     "rain" (272-292 = THE BANK swallows the sun (stormAt / sunCoverAt), the VISIBLE cause in frame; shot 3; shot 4 to 768): the sun bloom
//       dims to a bright GOLD RIM glow on the bank's edge (sunCoverAt.rim), a cool pale lavender haze, a few cool motes; the warm flood back
//       on the loop glide (768-792).
//   THE SPLASH FLASH (glowAt.flash 473-486) + THE GOLD GLOW (glowAt.gold 634-652: "better than a shark"): camera-locked additive edge glows.
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-75 and the loop tail 770-804).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { GardenFx } from "./lightfx_place";

/** the layer strengths per look */
export type FK = { haze: number; halo: number; motes: number; sun: number; pools: number; rim: number };
const Z: FK = { haze: 0, halo: 0, motes: 0, sun: 0, pools: 0, rim: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, motes: 0.9, sun: 1, pools: 1 },
  rain: { ...Z, haze: 0.45, halo: 0.25, motes: 0.3, sun: 0.2, pools: 0.1, rim: 1 },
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

type PlaceFx = { root: THREE.Group; update: (id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) => void; hide: () => void };
export class LightFx {
  root = new THREE.Group();
  private fxs: [Place, PlaceFx][] = [["garden", new GardenFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
