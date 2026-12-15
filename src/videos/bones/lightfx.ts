// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the "?"
// puff, "DEAD ROCK", "RENOVATION PLAN", "10 YEARS", the "30" / "10" badges or the FOLLOW sign):
//   PARK (1, 4; lightfx_place ParkFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C1hook low screen-right; C4meme beside them), warm haze over the far hills, soft warm
//       rims, motes drifting in the low light (cyc() phases, equal at 0 and 663), the bone brick's warm "alive" glow on its plinth (aliveAt.glow
//       128-150: a soft round bloom, no rays).
//   BONE (2, 3; BoneFx):
//     "site" (2): THE SUN WINDOW's glow (warm daylight disc at noon -> a cool moon-blue at night: dayAt.night; each colour held >= 4 frames
//       through the swoops 296-314; NEVER a hard shaft: a soft feathered bloom on the window + a faint soft patch on the floor), the work lamps'
//       warm blooms (steady), warm motes / brick-dust specks drifting (slow), a soft warm bounce under the crew.
//     "dim" -> "flood" (3; 367-375, story floodAt + LOOK_RAMPS): THE SITE FLOODLIGHT's bloom ON 367 (the clunk overshoot 369) -> steady; a
//       soft warm-white POOL on the board + the counter (feathered edges, no beam cone), the counter's backlight glow (floodAt.counter), the
//       X-ray poster's soft blue glow, cool night motes.
// Never over the faces, the labels or the hook-text band (top 12-31 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// The place classes: lightfx_place.ts (ParkFx, BoneFx; blocks from lightfx_kit + lightfx_bnkit).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { ParkFx, BoneFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; window: number; flood: number; night: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, window: 0, flood: 0, night: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, practicals: 0.3 },
  site: { ...Z, haze: 0.3, motes: 0.6, practicals: 1, window: 1, pools: 0.6 },
  dim: { ...Z, haze: 0.25, motes: 0.2, practicals: 0.15, night: 1 },
  flood: { ...Z, haze: 0.3, motes: 0.4, practicals: 0.6, flood: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["park", new ParkFx()], ["bone", new BoneFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
