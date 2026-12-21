// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; NO HARD EDGES: every glow / haze / pool fades out softly; NO dark halo /
// disc round any head; NO haze veil over a face, the overlay labels, the thought bubble, the comment bubble):
//   KITCHEN (every shot; lightfx_place KitchenFx):
//     "sunrise" (frame 0 = THE LOOP; shots 1, 2; shot 3 to 208; back 640-662): THE SUN's bloom through the round window (a warm feathered
//       halo on sunDiscPt), a soft warm glow filling the window, a long warm POOL where the sun lands on the floor + the counter, golden
//       dust motes drifting in the window light.
//     "lamp" (208-226 = THE SUN slips behind the house (sunDipAt) + PAL presses the switch + THE LAMP clicks on 210 (lampAt), the VISIBLE
//       cause in frame; shots 3 + 4 to 640): the sun bloom dims away, THE LAMP's warm bloom under the dome + a warm round pool on the counter
//       + floor, a few warm motes; the sunrise floods back on the loop glide (640-662) as the lamp fades (636-656).
//   THE FACE FLASH (glowAt.flash 283-296: "FACE!") + THE GOLD GLOW (glowAt.gold 544-560: "GUYS!"): camera-locked additive edge glows.
// Never over the faces, the labels or the hook-text band (top 12-36 % in shot 1 0-75 and the loop tail 650-669).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { KitchenFx } from "./lightfx_place";

/** the layer strengths per look */
export type FK = { haze: number; halo: number; motes: number; sun: number; pools: number; lamp: number };
const Z: FK = { haze: 0, halo: 0, motes: 0, sun: 0, pools: 0, lamp: 0 };
const FXK: Record<Look, FK> = {
  sunrise: { ...Z, haze: 1, halo: 1, motes: 0.9, sun: 1, pools: 1 },
  lamp: { ...Z, haze: 0.4, halo: 0.15, motes: 0.35, sun: 0.1, pools: 0.1, lamp: 1 },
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
  private fxs: [Place, PlaceFx][] = [["kitchen", new KitchenFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
