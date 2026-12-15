// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool / fog fades
// out softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the
// polaroids, the "?" puff, "AGE 3", "MEMORIES", "MEMORY CENTER", "UNDER CONSTRUCTION" or the FOLLOW sign):
//   GARDEN (1, 5; lightfx_place GardenFx): "golden" (= THE LOOP): THE SUN DISC's soft halo (C5photo), warm haze over the far trees + hills,
//     soft warm rims, motes drifting in the low light (cyc() phases, equal at 0 and 718), a soft warm glow on the lawn round BEAN's feet.
//   LANE (2; LaneFx): "lane": THE FOG BANK (laneAt.fog: soft round low billows of white-lilac haze filling FOG_Z0..FOG_Z1 round the AGE 0 /
//     1 / 2 signs (ageSignAt.fogK: AGE 0 readable through a thin veil, AGE 1 + 2 deeper), drifting slowly (laneAt.drift); NEVER a flat card
//     edge, never over the AGE 3 sign or the cake bubble); THE FIRST-MEMORY GLOW (laneAt.part / glow 164-196: the fog thins along the path and
//     a warm golden glow at FIRST_GLOW_C shines through); the low sun's halo ahead + warm haze + motes.
//   NURSERY (3; NurseryFx): "nursery": FEATHERED warm SUN PATCHES from the window on the floor, the mat edge + the cabinet side (soft-edged
//     window-pane shapes, never shafts or beams), dust motes drifting in the sunny air, a soft warm glow round the window; the polaroid FLASHES
//     (memFlight.flash: soft white round flashes at each moment, never a full-frame strobe).
//   LIBRARY (4; LibraryFx): "dim" (360-371): the moon NIGHT-LIGHT's soft warm glow (libAt.night), a faint blue haze; THE TURN (371-375,
//     libAt.lamps + LOOK_RAMPS): THE WORK-LAMPS' soft round BLOOMS + FEATHERED warm POOLS on the shelves + the rug (never cones / shafts), the
//     UC sign's bulb glows (libAt.uc / chase), THE CELLS' soft glows (cellPop: a small round glow per cell, cellsAt.density for a gentle overall
//     lift on "so fast"), "MEMORY CENTER"'s bulb glow (centerAt.glow 539-545), the bot's little face glow.
// Never over the faces, the labels or the hook-text band (top 12-37 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { GardenFx, LaneFx, NurseryFx, LibraryFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; fog: number; patches: number; practicals: number; night: number; lamps: number; cells: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, fog: 0, patches: 0, practicals: 0, night: 0, lamps: 0, cells: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8 },
  lane: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.6, fog: 1 },
  nursery: { ...Z, haze: 0.4, rim: 0.5, motes: 0.7, patches: 1, practicals: 0.4 },
  dim: { ...Z, haze: 0.5, motes: 0.2, practicals: 0.4, night: 1, cells: 1 },
  construction: { ...Z, haze: 0.35, motes: 0.4, practicals: 1, night: 0.35, lamps: 1, cells: 1 },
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
  private fxs: [Place, PlaceFx][] = [["garden", new GardenFx()], ["lane", new LaneFx()], ["nursery", new NurseryFx()], ["library", new LibraryFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
