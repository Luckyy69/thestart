// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the
// thought bubble, "ACID", "STOMACH", "SLIME SHIELD", "EVERY 3–5 DAYS", the calendar or the FOLLOW sign):
//   PARK (1, 5; lightfx_place ParkFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C5follow), warm haze over the valley + far hills, soft warm rims, motes drifting in the
//       low light (cyc() phases, equal at 0 and 687), a soft warm glow on the grass round BEAN's feet.
//   STOMACH (2-4; StomachFx):
//     "factory": THE BIG CEILING LAMP's soft bloom (round, feathered) + a FEATHERED round pool of warm light on the pool + the walkway (never a
//       cone / shaft), THE ACID's LIME UP-GLOW (a soft green wash rising off the surface onto the rim, the walkway, the lower tiles and the
//       undersides of faces near it: acidAt.glow, stronger with acidAt.churn), a light pink haze; the ACID gauge plate's soft glow (gaugeAt.lit),
//       THE BIG PLATE's rim-bulb glow (bigPlateAt.glow), the monitor screen's soft blue glow (shot 2).
//     THE TURN (332-340, story warnAt.lamp + LOOK_RAMPS): THE LAMP's bloom + its pool go AMBER (one soft dip at 335, never a strobe), a warm
//       amber wash over the wall; shot 4: back to warm white 540-548, amber again 577-583. The WARNING GAUGE's "!" gets a small red glow.
// Never over the faces, the labels or the hook-text band (top 12-37 % in C1hook + C2pool 0-70).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { ParkFx, StomachFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; lamp: number; amber: number; acid: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, lamp: 0, amber: 0, acid: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, practicals: 0.3 },
  factory: { ...Z, haze: 0.4, motes: 0.3, practicals: 1, lamp: 1, acid: 1, pools: 1 },
  warning: { ...Z, haze: 0.45, motes: 0.3, practicals: 1, lamp: 1, amber: 1, acid: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["park", new ParkFx()], ["stomach", new StomachFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
