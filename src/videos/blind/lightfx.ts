// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe (except the projector's frame-PAIR bang-on 540-544); faces + text
// guarded; backgrounds stay SHARP):
//   STREET (shots 1-4, 10; lightfx_place StreetFx):
//     street (1-2, 10): THE LOW GOLDEN SUN down the street: warm haze layers receding down the street (the POV's depth), long soft sun
//       bars across the cobbles between the houses, slow dust motes glinting in the light near the hole, a faint warm glow round the sun.
//       THE HOLE must stay PURE BLACK + crisp (haze never in front of it: guard it). THE LOOP: every layer a pure function of (f mod 960)
//       and IDENTICAL at 959 -> 0 (motes: periodic over 960 frames).
//     meme (4): the same, warmer + a touch stronger behind BEAN's head (a hot rim), never over his face.
//   EYE (shot 5; EyeFx):
//     eye: THE PUPIL SHAFT: a broad warm beam from PUPIL_L through the jelly onto the sensor stadium (its pool lands on the tiers + the
//       patch), floaty jelly motes drifting slowly in it, soft blue-violet haze in the depths, a warm glow on the sensor dishes that catch
//       it (a sparkle field: many tiny glints, each a slow pure-function twinkle), NONE on the bare patch (that is the point: it stays
//       unlit-looking: no glints there), guards round the fixer + the hero sensor beans + the two signs.
//   CINEMA (shots 6-9; CinemaFx):
//     house (6 until 540): the SCONCES' warm wall washes + soft glows (sets owns the fittings), a warm haze under the ceiling.
//     THE TURN (6: the LOOK ramp 540-552 + cinemaAt.proj / house): the sconce glows die WITH cinemaAt.house (never a pop), THE PROJECTOR
//       BEAM bangs on from PROJ_L (frame-PAIR flicker 540-544 on cinemaAt.proj): a cool blue-white cone through the haze toward the screen
//       (in C6turn it comes down toward the lens past the camera: its edges + dust in it READ), the screen's cool spill on the crew's faces
//       + the seat backs; the house drops to deep blue.
//     proj (7-9): the beam steady (visible above the audience in C7screen), a soft cool glow round the screen, motes in the beam; in
//       C9full (the screen fills the frame) NOTHING may lie over the picture (no haze, no motes, no glow in front of it: the picture IS
//       the viewer's view).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { StreetFx, EyeFx, CinemaFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; pupil: number; sconce: number; beam: number; spill: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, pupil: 0, sconce: 0, beam: 0, spill: 0 };
const FXK: Record<Look, FK> = {
  street: { ...Z, sun: 1, motes: 0.8, haze: 0.5 },
  meme: { ...Z, sun: 1, motes: 0.5, haze: 0.4 },
  eye: { ...Z, pupil: 1, motes: 0.7, haze: 0.6 },
  house: { ...Z, sconce: 1, motes: 0.3, haze: 0.4 },
  proj: { ...Z, beam: 1, spill: 1, motes: 0.8, haze: 0.5 },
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
  private streetFx = new StreetFx(); private eyeFx = new EyeFx(); private cinemaFx = new CinemaFx();
  constructor() { this.root.add(this.streetFx.root, this.eyeFx.root, this.cinemaFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, StreetFx | EyeFx | CinemaFx][] = [["street", this.streetFx], ["eye", this.eyeFx], ["cinema", this.cinemaFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
