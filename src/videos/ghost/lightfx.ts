// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / shaft / haze layer
// fades out softly at its borders (ruler QA-B 22, eigengrau QA-B 3)):
//   HOME = THE GARDEN (1, 8; lightfx_place GardenFx): PORT the twonose FINAL GardenFx (src/videos/twonose/lightfx_place.ts): the low-sun haze
//     glow, pollen motes, a warm ground haze far back. **THE STARE (C1stare): NOTHING over his head + shoulders (no motes in front of him, no
//     glow crossing his face): a soft warm sky glow BEHIND him at most. Everything is frozen there by Ghost.tsx anyway, but a mote frozen
//     on his cheek would ghost on the white.** THE LOOP: 1129 is PRIME: every idle layer equal at 0 and 1129 (still at both ends).
//   EYE = THE SENSOR ROOM (3, 4; EyeFx): the low sun's soft beam slanting in under the eyelid shutter (a feathered shaft from the window to
//     the floor, dust motes in it), THE BLUE BLAST (sensorAt.blast 686-726: the window's blue glow + a soft blue beam onto the blue worker's
//     desk; eased, never a strobe), the window's white glow (whiteWin 785+), the warm YELLOW! glow pool under the sign (yellow 827+), the
//     dial glows' soft spill; THE TURN: THE FLOOD (turnAt.flood 860-878: a huge soft golden beam through the fully open window, motes
//     swirling): cause (the shutter) + effect in one frame. Never over a face, a dial face or the YELLOW! word.
//   DEN = THE DEN (5, 6; DenFx): the table lamp's warm glow + pool, the phone screen's cool-white glow on the table + (6) on BEAN; never over
//     the phone screen itself in C5screen (it must be PLAIN white).
//   STUDIO = THE STUDIO (7; StudioFx): the round window's low-sun beam (feathered), the lamp glow, dust motes; never over the canvas.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { GardenFx, EyeFx, DenFx, StudioFx } from "./lightfx_place";

export type FK = { sunGlow: number; motes: number; haze: number; beam: number; flood: number; lamps: number; screen: number; ghost: number };
const Z: FK = { sunGlow: 0, motes: 0, haze: 0, beam: 0, flood: 0, lamps: 0, screen: 0, ghost: 0 };
const FXK: Record<Look, FK> = {
  gold: { ...Z, sunGlow: 1, motes: 0.6, haze: 0.35 },
  eye: { ...Z, motes: 0.5, haze: 0.35, beam: 1, lamps: 0.6 },
  flood: { ...Z, motes: 0.8, haze: 0.5, beam: 1, flood: 1, lamps: 0.4 },
  den: { ...Z, haze: 0.2, lamps: 1, screen: 1 },
  meme: { ...Z, haze: 0.2, lamps: 1, screen: 1, ghost: 1 },
  studio: { ...Z, motes: 0.5, haze: 0.3, beam: 1, lamps: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new GardenFx()], ["eye", new EyeFx()], ["den", new DenFx()], ["studio", new StudioFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
