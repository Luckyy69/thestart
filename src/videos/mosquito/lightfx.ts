// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines); NO dark halo / disc round any head; NO haze veil over a face, the overlay labels or
// the FOLLOW sign):
//   YARD (1, 3, 4; lightfx_place YardFx):
//     "golden" (= THE LOOP): THE LOW SUN over the hills (world's disc sprite + its halo: a warm feathered bloom behind the friends' heads,
//       never a veil on a face), warm feathered haze toward the lens, golden motes over the lawn, soft warm pools on the blanket.
//     "dusk" (THE TURN 496-516: the sun dips behind the hill + the bulbs click on = the VISIBLE cause): the golden haze fades out; each
//       FESTOON BULB gets a soft warm round glow as it clicks on (lanternAt.bulbs) + THE PAPER LANTERN a bigger warm glow (lanternAt.lantern);
//       warm POOLS of bulb light on the blanket + the faces' side; cool blue elsewhere; THE LOOP ramp back to "golden" 818-848.
//   LAB (2; LabFx): the round window's sun bloom + a long soft warm pool across the checker floor toward the lens, golden motes.
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-75 and the loop tail).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { YardFx, LabFx } from "./lightfx_place";

/** the layer strengths per look: bulbs = the festoon + lantern glows (dusk) */
export type FK = { haze: number; halo: number; motes: number; sun: number; bulbs: number; pools: number };
const Z: FK = { haze: 0, halo: 0, motes: 0, sun: 0, bulbs: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, motes: 0.9, sun: 1, pools: 1 },
  dusk: { ...Z, haze: 0.2, halo: 0.3, motes: 0.4, bulbs: 1, pools: 1 },
  lab: { ...Z, haze: 0.7, halo: 1, motes: 0.8, sun: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["yard", new YardFx()], ["lab", new LabFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
