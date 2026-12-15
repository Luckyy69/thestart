// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the
// labels, the tally digits, the loupe or the FOLLOW sign):
//   BATH (1, 4; lightfx_place BathFx):
//     "golden" (= THE LOOP): THE LOW SUN through the little window: a warm feathered pool + long soft window-shaped light patches across the
//       tiles, the vanity top + the floor toward the lens, warm haze + golden motes (cyc() phases, equal at 0 and 729), a soft halo round the
//       window's painted sun disc, a faint warm sheen sweep on the mirror glass ON "ears" 8 (the reflection's boing: a soft shimmer, never a
//       hard line).
//   CLINIC (2; lightfx_place ClinicFx):
//     "clinicDim" -> "clinic": ON 226 THE EXAM LAMP CLICKS ON (lampAt.on with its overshoot): the dome's soft warm glow, a warm feathered pool
//       on the cabinet top + the floor round the measure spot, a gentle warm wash on the doctor + the front patient; NO beam, NO cone. Before
//       226: a cool dusk wash from the window, the puck's tiny pilot glow (lampAt.press).
//   PORCH (3; lightfx_place PorchFx):
//     "porchDay" -> "sunset" (THE YEARS FLY BY 398-424): the sun-side haze warms + deepens, a soft halo round world's sun disc, long warm
//       light on the deck; THE MEME's breeze (flapAt.breeze 508-566): drifting golden motes + a few tiny leaves (fx owns the leaf cards).
// Never over the faces, the labels or the hook-text band (top 12.5-36 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { BathFx, ClinicFx, PorchFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; motes: number; pools: number; lamp: number; sun: number; dusk: number };
const Z: FK = { haze: 0, halo: 0, motes: 0, pools: 0, lamp: 0, sun: 0, dusk: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, motes: 0.9, pools: 1, sun: 1 },
  clinicDim: { ...Z, haze: 0.3, motes: 0.3, dusk: 1 },
  clinic: { ...Z, haze: 0.4, motes: 0.4, pools: 1, lamp: 1, dusk: 0.3 },
  porchDay: { ...Z, haze: 0.5, halo: 0.6, motes: 0.4, sun: 0.6 },
  sunset: { ...Z, haze: 1, halo: 1, motes: 0.8, pools: 0.8, sun: 1 },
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
  private fxs: [Place, PlaceFx][] = [["bath", new BathFx()], ["clinic", new ClinicFx()], ["porch", new PorchFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
