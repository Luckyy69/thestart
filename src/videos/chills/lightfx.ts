// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / beam / spot pool
// fades out softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a
// face, the shiver, the goosebumps, "DOPAMINE", "BEST PART", "BEFORE!" or the FOLLOW sign):
//   ROOF (1, 5; lightfx_place RoofFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C5meme), golden haze low over the skyline + the far rooftops, soft warm rims, motes
//       drifting in the backlight (cyc() phases only, equal at 0 and 814), the string lights' small warm glows (a loop-safe sway).
//   BRAIN (2, 4; BrainFx):
//     "reward" (154-392, 509-517): two soft FEATHERED sunbeams in through the eye windows + haze + motes, the machine marquee's warm bulb glow
//       (jackpotAt.lights: chasing, BLAZING from the jackpot), the song screen's soft glow + the BEST PART marker's gold bloom (songAt.hit), a
//       gold shimmer over the coin stream (jackpotAt.pay).
//     THE TURN (509-517, story partyAt + LOOK_RAMPS): THE DISCO BALL: a field of small soft SPARKLE dots drifting slowly across the walls +
//       ceiling + floor (partyAt.spin: each dot fades in / out over >= 4 frames, never a strobe), a bright glint on the ball; the four STAGE SPOTS'
//       soft coloured POOLS on the floor + the back wall (magenta / cyan / amber / violet, FEATHERED, slowly sweeping), the reward glows dim
//       (the sunbeams -> 0.2).
//   LAB (3; LabFx):
//     "lab": long warm FEATHERED window beams across the floor toward the lens, haze + motes in them, soft ceiling-panel glows, the scanner
//       dome's teal ring glow + its soft sweep band (scanAt.on / sweep), the monitor's gold brain glow (scanAt.brain).
// Never over BEAN's / Brainy's / the crew's / the scientist's faces, the labels or the hook-text band (top 12-37 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { RoofFx, BrainFx, LabFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; bulbs: number; beams: number; practicals: number; screen: number; disco: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, bulbs: 0, beams: 0, practicals: 0, screen: 0, disco: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, bulbs: 0.6 },
  reward: { ...Z, haze: 0.6, motes: 0.6, beams: 1, practicals: 1, screen: 1 },
  lab: { ...Z, haze: 0.5, motes: 0.5, beams: 1, practicals: 0.8 },
  party: { ...Z, haze: 0.4, motes: 0.3, beams: 0.2, practicals: 0.6, screen: 1, disco: 1 },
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
  private fxs: [Place, PlaceFx][] = [["roof", new RoofFx()], ["brain", new BrainFx()], ["lab", new LabFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
