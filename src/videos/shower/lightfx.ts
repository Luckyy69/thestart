// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   BATH (shots 1-4, 6; lightfx_place BathFx): THE LOW WARM SUNBEAM through the frosted window (a fat golden SHAFT slanting
//     across the alcove through the steam onto BEAN + the back tiles: the hero light of the short), STEAM HAZE (soft drifting
//     layers, warm in the beam, blue in the shade: never over a face's eyes/mouth), slow motes in the beam, a warm backlight on
//     the curtain in shot 1 (BEAN's silhouette reads dark against it: hookAt.sil), the tile hits' specular gleam (bath hitK: a
//     brief bloom at each hit point), a golden swell on "rich" (fk "gold"); shot 6 THE PEAK ("diva"): a HOT SPOTLIGHT cone from
//     above onto BEAN (memeAt.spot), coloured stage haze, a few bokeh sparkle glows behind him (never over his face).
//   HALL (shot 5; HallFx): flat, dull: a soft cool window light; a thin warm line + a steam wisp from under the bathroom door.
//   STUDIO (shots 7, 8; StudioFx): the warm floor LAMP's pool + cone, the VU meters' amber glow (a soft pulse with story vuAt), the
//     desk LEDs, the red RECORDING lamp's halo, cool blue haze; from 734 ("booth") the WIPED window spills a warm gold shaft +
//     steam glow out of the booth (the reveal light).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the FK table + empty BathFx / HallFx / StudioFx (lightfx_place.ts). Build them.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { BathFx, HallFx, StudioFx } from "./lightfx_place";

export type FK = { beam: number; steam: number; motes: number; gold: number; spot: number; lamps: number; vu: number; spill: number; haze: number };
const Z: FK = { beam: 0, steam: 0, motes: 0, gold: 0, spot: 0, lamps: 0, vu: 0, spill: 0, haze: 0 };
const FXK: Record<Look, FK> = {
  bath: { ...Z, beam: 1, steam: 1, motes: 0.8, haze: 0.6 },
  rich: { ...Z, beam: 0.7, steam: 0.7, motes: 0.6, gold: 0.75, haze: 0.35 }, // (QA B#15) less fog wash
  hall: { ...Z, haze: 0.2, lamps: 0.4 },
  diva: { ...Z, beam: 0.4, steam: 0.8, spot: 1, motes: 0.6, haze: 0.6 },
  studio: { ...Z, lamps: 1, vu: 1, haze: 0.5, motes: 0.3 },
  booth: { ...Z, lamps: 1, vu: 1, haze: 0.5, motes: 0.3, spill: 1, steam: 0.5 },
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

export class LightFx {
  root = new THREE.Group();
  private bathFx = new BathFx(); private hallFx = new HallFx(); private studioFx = new StudioFx();
  constructor() { this.root.add(this.bathFx.root, this.hallFx.root, this.studioFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, BathFx | HallFx | StudioFx][] = [["bath", this.bathFx], ["hall", this.hallFx], ["studio", this.studioFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
