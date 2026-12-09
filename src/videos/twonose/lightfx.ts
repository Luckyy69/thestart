// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / shaft / haze layer
// fades out softly at its borders (ruler QA-B 22: a hard-edged shadow quad; eigengrau QA-B 3: a hard seam across the frame)):
//   HOME = THE GARDEN (shots 1, 2, 5, 8; lightfx_place GardenFx): PORT the ruler FINAL GardenFx (src/videos/ruler/lightfx_place.ts):
//     gold (1, 2, 8): the LOW SUN haze glow behind-left (depth-tested, never over a face), pollen motes in the backlight (sparse, slow),
//       a warm ground haze far back. THE INSERTS (C2cross 70-142, C2rub 206-276): NOTHING crosses the hand, the fingers or the nose (motes
//       guarded on the insert's whole hand box). THE PAUSE (275-361): STILL (motes drift slowly; nothing pulses). THE LOOP: every layer a
//       pure function of loopF(f) (periods dividing 1088: 16, 17, 34, 68, 136, 272), IDENTICAL at 1088 -> 0.
//     dusk (5, KNOW IT): the warm AFTERGLOW band on the horizon, a cool blue haze far back, first FIREFLIES over the flower beds (sparse,
//       slow), never over his face or the "IT'S ONE NOSE" sign.
//   HQ = BRAIN HQ (3, 7; HqFx): warm pools under the desk lamps, the FINGER MAP's soft cyan wall glow (on mapAt.mapOn: it powers on
//     437-447; a gentle breathing, never a strobe), dust motes in the lamp light; never over the pins, the NEVER label, the report sheet or
//     a face.
//   STOA = THE STOA (4; StoaFx): THE TURN: the low sun's golden haze between the columns (depth-tested: it SINKS behind the ridge with the
//     disc over the ramp 704-736), a last golden FLARE as it ducks (stoaAt.flare 722-732: a soft streak + bloom, eased), the afterglow band
//     on the ridge after; THE TORCH: its flame (a soft additive flame sprite at TORCH_L, flaring up on stoaAt.torch 722-736, flickering on
//     stoaAt.flick: smooth, >= 4-frame holds) + a warm glow pool on the column, floor and the philosopher's side (never over his face as a
//     band: a soft radial pool only); embers rising from the flame. The stoa sun (disc + glow) follows sets_stoa stoaSunAt.
//   BOOTH = THE PHOTO BOOTH (6; BoothFx): nothing but a soft backdrop vignette glow at most (the flash itself is TwoNose.tsx's).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { GardenFx, HqFx, StoaFx, BoothFx } from "./lightfx_place";

export type FK = { sunGlow: number; afterglow: number; motes: number; haze: number; fireflies: number; mapGlow: number; torch: number; lamps: number };
const Z: FK = { sunGlow: 0, afterglow: 0, motes: 0, haze: 0, fireflies: 0, mapGlow: 0, torch: 0, lamps: 0 };
const FXK: Record<Look, FK> = {
  gold: { ...Z, sunGlow: 1, motes: 0.6, haze: 0.35 },
  dusk: { ...Z, afterglow: 1, haze: 0.45, fireflies: 0.6 },
  hq: { ...Z, motes: 0.4, haze: 0.2, mapGlow: 1, lamps: 1 },
  stoa: { ...Z, sunGlow: 1, motes: 0.5, haze: 0.4 },
  torch: { ...Z, afterglow: 1, haze: 0.4, torch: 1 },
  meme: { ...Z },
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
  private fxs: [Place, PlaceFx][] = [["home", new GardenFx()], ["hq", new HqFx()], ["stoa", new StoaFx()], ["booth", new BoothFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
