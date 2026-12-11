// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze layer fades out
// softly at its borders (no hard light-shaft lines: float / ghost / ruler / mirror QA); NO dark halo / disc round any head (a guard must only
// ever SUBTRACT light, never paint darkness); NO haze veil over a character's face):
//   PARK (1, 2, 5, 6; lightfx_place ParkFx): the low sun's warm glow above the far tree line + a FEATHERED golden haze toward the horizon,
//     floating pollen motes in the backlight (loop-safe: cyc() phases only, equal at 0 and 984), a warm rim glow along the hedge top. Never
//     over BEAN's face or THE TEST HAND (C1hand: the hand + the tendon must stay crisp), the label plaque, the SPARE tag, the FOLLOW sign.
//   JUNGLE (3; JungleFx): the sun glow through the canopy + green-gold FEATHERED haze patches + dapple pools on the ground + motes; never a
//     hard shaft; never over the ape's face.
//   GARAGE (4; GarageFx): before the turn: the warm glowing SLIT under the door + soft glows at the door's window panes, a cool dim haze;
//     THE TURN (586-606: look garage -> shop): the doorway FLOODS: a soft-edged warm glow pouring in through the rising door (it grows with
//     body doorAt.open: never ahead of the door), a long warm pool on the floor toward the lens, dust motes swirling in it; never over the
//     SPARE PARTS sign, the cord's face or a face.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { ParkFx, JungleFx, GarageFx } from "./lightfx_place";

export type FK = { sunGlow: number; motes: number; haze: number; dapple: number; slit: number; flood: number };
const Z: FK = { sunGlow: 0, motes: 0, haze: 0, dapple: 0, slit: 0, flood: 0 };
const FXK: Record<Look, FK> = {
  park: { ...Z, sunGlow: 1, motes: 0.5, haze: 0.4 },
  jungle: { ...Z, sunGlow: 0.8, motes: 0.6, haze: 0.5, dapple: 1 },
  garage: { ...Z, haze: 0.25, slit: 1 },
  shop: { ...Z, sunGlow: 0.7, motes: 1, haze: 0.55, slit: 0, flood: 1 },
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
  private fxs: [Place, PlaceFx][] = [["park", new ParkFx()], ["jungle", new JungleFx()], ["garage", new GarageFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
