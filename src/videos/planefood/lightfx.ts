// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the
// overlay labels or the FOLLOW sign):
//   CABIN (1, 3, 5; lightfx_place CabinFx):
//     "golden" (= THE LOOP): THE LOW SUN through the oval window beside BEAN: a warm bloom + soft halo round the painted disc (depth-tested:
//       only through the pane), a warm feathered spill round the bezel, a warm FEATHERED haze from the pane toward the lens (guards: BEAN's
//       face, the FOLLOW sign; calmer under the hook text), golden motes, a soft warm patch on the tray table.
//     "shade" (THE TURN 370-384: the shade pulled halfway = the VISIBLE cause): the haze + spill shrink to the lower half of the window, turn
//       sunset amber; THE ENGINE's warm round glow in the window (engineAt.glow) pulses softly with the hum; THE LOOP ramp back to "golden"
//       792-816 (fkAt follows LOOK_RAMPS): no flicker.
//   TRAY (2, 4; TrayFx): "club": the giant window's golden bloom + a long soft warm pool across the tray top, golden motes; "rings": warmer,
//     the engine's glow in the giant window pulsing with the rings (ringsAt.ph), a soft warm power-up glow round SAVORY 518-584.
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-75 and the loop tail).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { CabinFx, TrayFx } from "./lightfx_place";

/** the layer strengths per look: engine = the engine's warm glow in the window; power = the savory power-up glow (tray) */
export type FK = { haze: number; halo: number; rim: number; motes: number; sun: number; engine: number; power: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, sun: 0, engine: 0, power: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.9, sun: 1, pools: 1 },
  shade: { ...Z, haze: 0.55, halo: 0.8, rim: 0.8, motes: 0.6, sun: 0.7, engine: 1, pools: 0.7 },
  club: { ...Z, haze: 0.7, halo: 1, motes: 0.8, sun: 1, pools: 1 },
  rings: { ...Z, haze: 0.6, halo: 0.9, motes: 0.7, sun: 0.8, engine: 1, power: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["cabin", new CabinFx()], ["tray", new TrayFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
