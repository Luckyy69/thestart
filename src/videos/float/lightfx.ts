// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / shaft / haze layer
// fades out softly at its borders (ruler QA-B 22, eigengrau QA-B 3, ghost QA); NO dark halo / disc round any head (rumble QA: a guard must
// only ever SUBTRACT light, never paint darkness); NO haze veil over a character):
//   HOME = THE HALLWAY (1, 3, 5, 7; lightfx_place HallFx): the window's low-sun beam (a soft FEATHERED shaft through the window onto the floor
//     + dust motes in it), the floor lamp's glow + its warm pool on the floor/wall (lamps: dies 900-903 with story snackAt.lamp), the sconce
//     glow, a faint warm haze. THE TURN (sunset 900-916): the beam turns deep orange + stronger, the haze warms, the lamp glow gone. **THE HOLD
//     (530-589): NOTHING moves (no drifting motes): a still frame.** THE LOOP: every idle layer equal at 0 and 1186 (cyc() phases only).
//   BRAIN = THE CONTROL ROOM (2, 4; BrainFx): the porthole's low-sun shaft + motes across the balcony, the console lamp glows, THE NERVE
//     glow along the cable (nerve: soft, under body's pulses), the haze down in the shoulder bay (blue shade) + its warm work-lamp pool.
//   AUCTION = THE AUCTION ROOM (6; AuctionFx): the chandelier's warm glow + bulb sparkle (spots), the wall sconces, a gold haze high up.
//     Never over BEAN's / the giraffe's face or the SOLD! bubble.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { HallFx, BrainFx, AuctionFx } from "./lightfx_place";

export type FK = { sunGlow: number; motes: number; haze: number; beam: number; lamps: number; nerve: number; spots: number };
const Z: FK = { sunGlow: 0, motes: 0, haze: 0, beam: 0, lamps: 0, nerve: 0, spots: 0 };
const FXK: Record<Look, FK> = {
  hall: { ...Z, sunGlow: 0.8, motes: 0.5, haze: 0.3, beam: 0.7, lamps: 1 },
  sunset: { ...Z, sunGlow: 1, motes: 0.6, haze: 0.5, beam: 1, lamps: 0 },
  brain: { ...Z, motes: 0.5, haze: 0.5, beam: 1, lamps: 0.8, nerve: 1 },
  gala: { ...Z, haze: 0.4, motes: 0.3, lamps: 1, spots: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new HallFx()], ["brain", new BrainFx()], ["auction", new AuctionFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
