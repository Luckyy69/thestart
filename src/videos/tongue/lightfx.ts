// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay readable; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: the window light is a soft feathered glow + pools, NEVER a beam); NO dark halo / disc
// round any head; NO haze veil over a face, the overlay labels, the word bubbles, the thought bubble, the comment bubble):
//   SHOP (every shot; lightfx_place ShopFx):
//     "golden" (frame 0 = THE LOOP; shots 1, 2; shot 3 to 377; shot 4 from 684): THE SUN's bloom in the window (the painted disc: a warm
//       feathered halo that SINKS with it at the turn, never a veil on a face), a warm window glow, soft warm POOLS where the low sun lands
//       (the rug, the armchair's arm, the floor boards: long, toward the lens), golden DUST MOTES drifting in the window light, a faint haze.
//     "dusk" (377-397 = the sun behind the rooftops + THE LAMPS on (379 / 383 / 387), the VISIBLE cause in frame; shot 3 from 397; shot 4 to
//       662): every LAMP's warm round bloom (lampOn per lamp: they pop on one by one), soft warm pools under them (the low bookcase top + the
//       wall behind the reading lamp, the rug under the pendants), a cool blue window glow, a few pale motes; THE WARM FLOOD back on the loop
//       (662-684).
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-75 and the loop tail).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { ShopFx } from "./lightfx_place";

/** the layer strengths per look */
export type FK = { haze: number; halo: number; motes: number; sun: number; pools: number; lamps: number };
const Z: FK = { haze: 0, halo: 0, motes: 0, sun: 0, pools: 0, lamps: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, motes: 0.9, sun: 1, pools: 1 },
  dusk: { ...Z, haze: 0.3, halo: 0.5, motes: 0.4, sun: 0.25, pools: 0.15, lamps: 1 },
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
  private fxs: [Place, PlaceFx][] = [["shop", new ShopFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
