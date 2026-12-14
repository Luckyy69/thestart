// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / beam layer fades
// out softly at its borders (no hard light-shaft lines: six / smell / spare / mirror / glow / earworm / buzz / name QA); NO dark halo / disc
// round any head; NO haze veil over a face, the clock digits, "SECRET ALARM", "WAKE-UP HORMONE", "1 HOUR BEFORE", "6:00 ✓", "WHERE AM I?",
// "NO HORMONE" or the FOLLOW sign):
//   ROOM (1, 3, 5; lightfx_place RoomFx):
//     "predawn" (1, 5 = THE LOOP): the bedside CLOCK's warm amber glow (a small soft warm pool on BEAN's cheek + the quilt edge + the table
//       top: story clockAt.glow, loop-safe), the window's cool sky-glow (a soft feathered blue wash across the bed + a faint rim), the far
//       streetlamp's tiny warm glow outside, faint motes (cyc() phases only, equal at 0 and 649). The RING (shot 1, clockAt.ring 45-54): a
//       quick warm flash pulse on the clock (2-frame holds, never a strobe).
//     "sunrise" (3): THE SUN DISC's soft halo in the window, long FEATHERED golden beams from the window across the quilt + floor, haze +
//       motes, warm rims; the clash flashes (roommateAt.bang) = a soft white pop at the pot, decaying.
//   BRAIN (2, 4; BrainFx):
//     "night" (2 to 373): the DIAL's soft glow (dialAt.glow / face), the TANK's orange inner glow + the label glow (hormoneAt.tank / label),
//       the bubbles' small glows (story pipeBubblesAt), a cosy lamp pool, the wall clock's face glow; the rest blue-dark.
//     THE TURN (373-381, story lidsAt + LOOK_RAMPS): as the blinds snap up, two warm FEATHERED sunbeams pour from the eye windows across the room
//       (strength = lidsAt.open), golden haze + motes in them, the sun's halo in the right window. Never a hard-edged beam.
//     "dry" (4): flat glare through the open windows (a soft wash), NO practical glows (the tank dark, the lamp off), dust motes.
// Never over BEAN's / the worker's / the roommate's face, the labels or the hook-text band (top 12-37 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { RoomFx, BrainFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; clock: number; skyGlow: number; beams: number; practicals: number; glare: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, clock: 0, skyGlow: 0, beams: 0, practicals: 0, glare: 0 };
const FXK: Record<Look, FK> = {
  predawn: { ...Z, haze: 0.3, motes: 0.4, clock: 1, skyGlow: 1, rim: 0.4 },
  night: { ...Z, haze: 0.3, motes: 0.5, practicals: 1 },
  dawn: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.9, beams: 1, practicals: 0.4 },
  sunrise: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, beams: 1, clock: 0.3 },
  dry: { ...Z, haze: 0.5, motes: 0.6, glare: 1 },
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
