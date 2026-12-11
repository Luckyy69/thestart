// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze layer fades out
// softly at its borders (no hard light-shaft lines: float / ghost / ruler QA); NO dark halo / disc round any head (a guard must only ever
// SUBTRACT light, never paint darkness); NO haze veil over a character's face):
//   BATH = THE BATHROOM (1, 2, 4, 5, 6; lightfx_place BathFx): the frosted window's soft glow + a FEATHERED warm haze bloom round it, the
//     vanity BULB glows (a soft halo per bulb: steady, loop-safe), a faint STEAM haze drifting low (cyc() phases only: equal at 0 and 1076),
//     the warm pool on the floor under the window. Never over BEAN's eyes (THE GAP must read: the pupils), never over the FOLLOW sign.
//   BOOTH = THE BOOTH (3; BoothFx): the porthole's glow + soft haze, the console lamp glows, the hanging lamps; THE TURN (644-662: look
//     booth -> projector): the PROJECTOR's lamp glow (a hot core at its lens + a SOFT-EDGED warm cone toward the eye-window: feathered, never
//     a hard-edged shaft) + dust motes in it + a warm haze lift. Never over the ON | OFF plate, the eye-window picture, the film strip, the
//     clock face or a face.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { BathFx, BoothFx } from "./lightfx_place";

export type FK = { sunGlow: number; motes: number; haze: number; steam: number; bulbs: number; lamps: number; beam: number };
const Z: FK = { sunGlow: 0, motes: 0, haze: 0, steam: 0, bulbs: 0, lamps: 0, beam: 0 };
const FXK: Record<Look, FK> = {
  bath: { ...Z, sunGlow: 0.9, haze: 0.3, steam: 0.5, bulbs: 1 },
  booth: { ...Z, sunGlow: 0.8, motes: 0.3, haze: 0.4, lamps: 1 },
  projector: { ...Z, sunGlow: 0.5, motes: 0.7, haze: 0.6, lamps: 0.7, beam: 1 },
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
  private fxs: [Place, PlaceFx][] = [["bath", new BathFx()], ["booth", new BoothFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
