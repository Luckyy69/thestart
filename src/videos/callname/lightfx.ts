// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay readable; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines); NO dark halo / disc round any head; NO haze veil over a face, the overlay labels, the
// thought bubble, the comment bubble):
//   BEACH (every shot; lightfx_place BeachFx):
//     "golden" (frame 0 = THE LOOP; shots 1, 2; shot 3 to 394; shot 5 from 790): THE SUN's bloom over the sea (the painted disc: a warm
//       feathered halo, never a veil on a face), the glittering SUN PATH on the water, a warm haze over the horizon, long soft warm POOLS where
//       the low sun lands on the planks (toward the lens), golden motes / sea spray sparkles.
//     "dusk" (394-410 = the sun TOUCHING the sea (its round glowing reflection swells on the water) + THE LANTERNS on (394-407), the VISIBLE
//       cause in frame; shot 4; shot 5 to 768): every LANTERN's warm round bloom (lanternOn per globe: a quick chain), soft warm pools on the
//       planks under the awning, a peach-lilac haze, a few pale motes; THE WARM FLOOD back on the loop (768-790).
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-75 and the loop tail).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { BeachFx } from "./lightfx_place";

/** the layer strengths per look */
export type FK = { haze: number; halo: number; motes: number; sun: number; pools: number; lanterns: number };
const Z: FK = { haze: 0, halo: 0, motes: 0, sun: 0, pools: 0, lanterns: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, motes: 0.9, sun: 1, pools: 1 },
  dusk: { ...Z, haze: 0.3, halo: 0.5, motes: 0.4, sun: 0.25, pools: 0.15, lanterns: 1 },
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
  private fxs: [Place, PlaceFx][] = [["beach", new BeachFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
