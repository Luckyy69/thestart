// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay readable; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines); NO dark halo / disc round any head; NO haze veil over a face, the overlay labels, the
// thought bubble, the comment bubble):
//   MARKET (every shot; lightfx_place MarketFx):
//     "golden" (frame 0 = THE LOOP; shots 1, 2; shot 3 to 361; shot 5 from 652): THE SUN's bloom at the far end of the street (the painted disc:
//       a warm feathered halo, never a veil on a face), a warm HAZE down the street, soft warm POOLS where the low sun lands on the cobbles
//       (long, toward the lens), golden motes drifting in the low light.
//     "dusk" (361-381 = THE POOF + THE STRING LIGHTS on at 359, the VISIBLE cause in frame; shot 4; shot 5 to 634): every BULB's warm bloom
//       (bulbOn per bulb: they pop on along each string), soft warm pools under the strings on the stall + the cobbles, the sun dimmed +
//       reddened, a few pale motes; THE WARM FLOOD back on the loop (634-652).
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-72 and the loop tail).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { MarketFx } from "./lightfx_place";

/** the layer strengths per look */
export type FK = { haze: number; halo: number; motes: number; sun: number; pools: number; bulbs: number };
const Z: FK = { haze: 0, halo: 0, motes: 0, sun: 0, pools: 0, bulbs: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, motes: 0.9, sun: 1, pools: 1 },
  dusk: { ...Z, haze: 0.3, halo: 0.5, motes: 0.4, sun: 0.25, pools: 0.15, bulbs: 1 },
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
  private fxs: [Place, PlaceFx][] = [["market", new MarketFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
