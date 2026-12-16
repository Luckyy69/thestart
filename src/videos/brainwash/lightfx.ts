// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the
// labels ("JUNK", "+60%", the MOUSE card, "PILES UP") or the FOLLOW sign):
//   BEDROOM (1, 4, 5; lightfx_place BedFx):
//     "dusk" (= THE LOOP): THE LOW SUN through the window behind the bed: a warm feathered pool + soft window-shaped patches across the quilt,
//       warm haze + golden motes, a soft halo round the window's sun disc.
//     "night": a cool MOON glow round the painted moon, a cool window spill, faint blue motes; the alarm clock's tiny warm face glow.
//     "morning": a pale cool-gold morning light through the window, soft bright haze (the meme reads crisp: never a veil over his face or the
//       fog cloud); THE LOOP ramp to "dusk" 770-800 (fkAt follows LOOK_RAMPS): the patches slide down into frame 0's spots, no flicker.
//   BATH (2; BathFx): "bath": the warm wall lamps' round glows, the dome ring, the porthole's warm spill, steamy warm haze; THE LAMP BUTTON 244
//     ("bath" -> "wash" 240-252): the blue NIGHT-WASH lamps' cool glows switch on with lampAt.on (+ its overshoot), soft rippling CAUSTICS on
//     the tiles + the tub (Caustics / WallCaus) from the glowing water (washAt.glow), the warm lamps dim to an ember. The button's own glow.
//   CELLS (3; CellsFx): the cool night-wash glow: soft aqua caustics on the cells from the stream (throughAt.flow), the cells' gentle inner
//     glow, slow cool motes.
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-75 and the loop tail).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { BedFx, BathFx, CellsFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; monitors: number; moon: number; sun: number; house: number; show: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, monitors: 0, moon: 0, sun: 0, house: 0, show: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  dusk: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.9, sun: 1, pools: 1 },
  night: { ...Z, haze: 0.3, halo: 0.6, motes: 0.4, moon: 1, pools: 0.8 },
  morning: { ...Z, haze: 0.6, halo: 0.8, motes: 0.6, sun: 0.8, pools: 1 },
  bath: { ...Z, haze: 0.5, motes: 0.6, practicals: 1, pools: 1 },
  wash: { ...Z, haze: 0.4, motes: 0.6, practicals: 1, show: 1, pools: 1 },
  cells: { ...Z, haze: 0.4, motes: 0.7, show: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["bedroom", new BedFx()], ["bath", new BathFx()], ["cells", new CellsFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
