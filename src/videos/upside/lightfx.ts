// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the "?"
// puff, "LENS", "FLIP", the screen picture, "DAY n" or the FOLLOW sign):
//   PARK (1, 4; lightfx_place ParkFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (frame 0: in the flipped sky BELOW BEAN; C4follow: beside him), warm haze over the far
//       hills, soft warm rims, motes drifting in the low light (cyc() phases, equal at 0 and 679; in the flipped frames they drift "up" = toward
//       the hanging lawn: fine), a soft warm glow on the grass round BEAN's tuft.
//   EYE (2; EyeFx):
//     "cinema": THE LENS WINDOW's warm glow (a soft round bloom on the glass), a VERY SOFT feathered haze glow + drifting motes from the window
//       toward the screen (NEVER a cone with edges, never a shaft), the screen's soft reflected glow onto the curtains + Brainy's back (screenAt
//       .on / .glow), the sconces' small warm blooms, THE FLIP BUTTON's red glow (buttonAt.glow).
//   STUDY (3; StudyFx):
//     "dusk" -> "lamplit" (249-257, story lampAt.flare + LOOK_RAMPS): THE GAS CHANDELIER's glow: tiny blue pilot blooms -> a warm "whoomph"
//       bloom ON 249 (a soft overshoot at 251) -> a steady warm glow with a gentle flutter (lampAt.flutter); a warm light pool on the rug; the
//       window's soft violet dusk glow; warm motes. After THE ROLL the same layers simply appear upside down (they are world-fixed).
// Never over the faces, the labels or the hook-text band (top 12-31 % in C1hook 0-74).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { ParkFx, EyeFx, StudyFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; lens: number; lamp: number; dusk: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, lens: 0, lamp: 0, dusk: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, practicals: 0.3 },
  cinema: { ...Z, haze: 0.35, motes: 0.6, practicals: 1, lens: 1, pools: 0.6 },
  dusk: { ...Z, haze: 0.3, motes: 0.2, practicals: 0.2, dusk: 1 },
  lamplit: { ...Z, haze: 0.35, motes: 0.4, practicals: 1, lamp: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["park", new ParkFx()], ["eye", new EyeFx()], ["study", new StudyFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
