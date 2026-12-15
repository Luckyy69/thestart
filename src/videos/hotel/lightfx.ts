// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, "1st
// NIGHT", "DO NOT DISTURB", the wall clock, "LEFT" / "RIGHT", "WAKE UP" or the FOLLOW sign):
//   ROOM (1, 3; lightfx_place RoomFx):
//     "dusk" (= THE LOOP): THE SUNSET through the window: a warm feathered pool + long soft window-shaped light patches across the duvet + the
//       carpet, warm haze + golden motes, a soft halo round the window's sun disc, the city's lit windows a soft warm sparkle; THE BEDSIDE
//       LAMP's warm round glow (LAMP_C, steady, a loop-safe breath) + its warm pool on the nightstand.
//     "night": the MOONLIGHT through the window as a SOFT feathered cool pool on the duvet + the carpet (no shaft edges), the warm city glow
//       through the pane (a faint orange wash on the window wall), a faint cool haze, the bedside lamp low, slow motes (cyc() phases, equal
//       at 0 and 676).
//     THE TIME-LAPSES (98-122, 646-662; fkAt follows LOOK_RAMPS): the pools slide + change colour with the key (a quick soft sweep, no
//       flicker).
//   BRAIN (2; BrainFx): see lightfx_place BrainFx: "dark" (starlight, Righty's night-light) -> ON 252 the DESK LAMP + THE HEADLAMP glows
//     (leftLampAt: the cause visible in frame), the LEFT room warm, the RIGHT room dark.
// Never over the faces, the labels or the hook-text band (top 12-33 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { RoomFx, BrainFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; monitors: number; moon: number; sun: number; house: number; show: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, monitors: 0, moon: 0, sun: 0, house: 0, show: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  dusk: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.9, practicals: 0.6, sun: 1, pools: 1 },
  night: { ...Z, haze: 0.4, halo: 0.6, motes: 0.5, practicals: 1, moon: 1, pools: 0.8 },
  dark: { ...Z, haze: 0.3, motes: 0.4, practicals: 0.4, house: 1, pools: 0.4 },
  watch: { ...Z, haze: 0.35, motes: 0.6, practicals: 1, monitors: 1, show: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["room", new RoomFx()], ["brain", new BrainFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
