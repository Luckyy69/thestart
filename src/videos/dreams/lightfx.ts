// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, a dream
// bubble, THE COUNTER's spot, "SAVE" / "ON" / "OFF" / "REC", "SAVED DREAMS" or the FOLLOW sign):
//   BEDROOM (1, 3; lightfx_place BedroomFx):
//     "night" (= THE LOOP): the MOONLIGHT through the window as a SOFT feathered cool pool on the quilt + the floor (no shaft edges), a faint
//       cool haze, THE NIGHT-LIGHT's warm round glow (NIGHTLIGHT_C, steady, a loop-safe breath), slow motes (cyc() phases, equal at 0 and 679),
//       a soft glow round the dream bubbles (fx's cards: a halo BEHIND them, never over the picture).
//     "dawn": the LOW SUN through the window: a warm feathered pool + long soft window-shaped light patches across the quilt + the floor,
//       warm haze + golden motes, a soft halo round the window's sun disc.
//     THE TIME-LAPSES (48-60, 124-138, 648-664; fkAt follows LOOK_RAMPS): the pools slide + change colour with the key (a quick soft sweep,
//       no flicker).
//   CINEMA (2; CinemaFx):
//     "house" (245-252): the sconces' warm blooms (story houseAt), a soft warm haze.
//     "show" (252-262 ramp -> held): the sconces DIM (houseAt), THE PROJECTOR's lamp glows ON 252 (story projectorAt.on: a warm soft bloom on
//       the projector + a soft round glow at its lens (projLensPt), a FAINT, wide, FEATHERED warm haze toward the screen: NEVER a hard beam /
//       cone / shaft), the SCREEN's warm glow spilling onto the curtains + the floor (screenAt.on / play), THE REC LAMP's small red bloom
//       (recAt.lit), cool motes in the screen light.
// Never over the faces, the labels or the hook-text band (top 12-33 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { BedroomFx, CinemaFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; monitors: number; moon: number; sun: number; house: number; show: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, monitors: 0, moon: 0, sun: 0, house: 0, show: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  night: { ...Z, haze: 0.4, halo: 0.6, motes: 0.5, practicals: 1, moon: 1, pools: 0.8 },
  dawn: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.9, practicals: 0.4, sun: 1, pools: 1 },
  house: { ...Z, haze: 0.3, motes: 0.4, practicals: 1, house: 1, pools: 0.6 },
  show: { ...Z, haze: 0.35, motes: 0.6, practicals: 0.3, monitors: 1, show: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["bedroom", new BedroomFx()], ["cinema", new CinemaFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
