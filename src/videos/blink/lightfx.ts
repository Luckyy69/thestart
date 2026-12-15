// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / beam / spot pool
// fades out softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a
// face, the reflection on the screen, "15", "BLACKOUT", "10%", "DELETED", "NO BLINKS" or the FOLLOW sign):
//   PROM (1, 2, 4; lightfx_place PromFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C2clock), golden sea haze low over the water + the far headland, SPARKLES glinting on
//       the sea (soft, loop-safe cyc() phases, never a strobe), soft warm rims, motes drifting in the low light (cyc() phases, equal at 0 and
//       709).
//   EDIT (3; EditFx):
//     "editdark" (407): two faint FEATHERED glows in through the small eye windows + a little haze; the light-box desk's soft cool glow.
//     THE TURN (407-415, story projAt + LOOK_RAMPS): THE PROJECTOR LAMP: a bright warm glow at the lamp housing + the lens (projAt.lamp, one
//       soft dip, never a strobe), a SOFT FEATHERED BEAM GLOW from the lens to the screen (a gentle cone of warm haze with dust motes drifting
//       in it, NO hard shaft lines, never over the editor's face or the reflection's face), the cinema screen's cream bloom spilling onto the
//       curtains (projAt.screen), the light-box's warm up-glow (filmAt.slide), the "NO BLINKS" shine (screenAt.shine).
// Never over BEAN's / the editor's / the reflection's faces, the labels or the hook-text band (top 12-37 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { PromFx, EditFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; glints: number; beams: number; practicals: number; screen: number; lamp: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, glints: 0, beams: 0, practicals: 0, screen: 0, lamp: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, glints: 1 },
  editdark: { ...Z, haze: 0.3, motes: 0.2, beams: 0.4, practicals: 0.4 },
  projector: { ...Z, haze: 0.6, motes: 0.6, beams: 0.5, practicals: 1, screen: 1, lamp: 1 },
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
  private fxs: [Place, PlaceFx][] = [["prom", new PromFx()], ["edit", new EditFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
