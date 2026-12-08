// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic;
// every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every shaft / haze layer
// fades out softly at its borders (eigengrau QA-B 3: a hard seam crossed the whole frame)):
//   HOME = THE GARDEN (shots 1-4, 6, 7; lightfx_place GardenFx):
//     gold (1, 2, 3, 4 until 595, 7): the LOW SUN: a soft warm sun-haze glow low in the sky behind-left (around the disc + along the hill
//       ridge, never over a face), floating pollen / dust motes in the backlight (sparse, slow), a gentle warm ground haze far back, the
//       long cool BLUE shade under the hedge + shed. FRAME 0: BEAN reads big + bold, his face + limbs + the ruler bands clean. THE PAUSES
//       (148-193, 320-365, 650-685): STILL (motes may drift slowly; nothing pulses). THE LOOP: every layer a pure function of loopF(f),
//       IDENTICAL at 925 -> 0.
//     THE TURN (the LOOK ramp 595-625 + turnAt.sunset / flare): the sun-haze glow SINKS with the disc and turns from gold to a warm
//       orange-pink AFTERGLOW band along the hill ridge (the cause stays visible after the disc is gone), a last golden FLARE as it ducks
//       (615-623: a soft streak + bloom, eased, never a strobe), the motes fade, the garden's blue haze rises a touch.
//     dusk + meme (4 after 625, 6): the afterglow band, a cool blue haze far back, first FIREFLIES over the flower beds (sparse, slow,
//       period 37 / 185), never over a face or the "3 WEEKS" bubble. BEAN's chest glow is CAST's (drawn on his card): lightfx may add a
//       soft warm bounce on the lawn at his feet on heartAt (never a seam, never on his face).
//   CHEST = THE HEART ROOM (5; HeartFx): a warm glow pulsing from the heart on heartAt (a soft pool on the stage + the back wall, never a
//     per-frame strobe: it follows the smooth beat envelope), warm motes, a faint pink haze in the arches, the porthole's glass glint.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { GardenFx, HeartFx } from "./lightfx_place";

export type FK = { sunGlow: number; afterglow: number; motes: number; haze: number; fireflies: number; heartGlow: number };
const Z: FK = { sunGlow: 0, afterglow: 0, motes: 0, haze: 0, fireflies: 0, heartGlow: 0 };
const FXK: Record<Look, FK> = {
  gold: { ...Z, sunGlow: 1, motes: 0.6, haze: 0.35 },
  dusk: { ...Z, afterglow: 1, haze: 0.45, fireflies: 0.6, heartGlow: 0.3 },
  heart: { ...Z, motes: 0.6, haze: 0.4, heartGlow: 1 },
  meme: { ...Z, afterglow: 0.8, haze: 0.25, fireflies: 0.4, heartGlow: 0.5 },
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
  private fxs: [Place, PlaceFx][] = [["home", new GardenFx()], ["chest", new HeartFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
