// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze layer fades out
// softly at its borders (no hard light-shaft lines: six / smell / spare / mirror / glow / earworm QA); NO dark halo / disc round any head; NO
// haze veil over a character's face, the buzz lines, "9/10", "NEW MESSAGE?", "BUZZ!", the gauge or the FOLLOW sign):
//   STOP (1, 3, 4; lightfx_place StopFx):
//     "golden" (1, 3 to 387, 4 from 686): the low sun's HAZE down the street (a feathered golden band along the far end, the sun's soft halo
//       round the disc), warm RIMS (the sun is a backlight), dust motes drifting in the low light (loop-safe: cyc() phases only, equal at 0
//       and 697), long soft shadows (the world sun); blue shade on the fronts.
//     THE TURN (387-405, story cloudAt / lampAt / phoneAt): the sun's haze + halo DIM with cloudAt.cover (never ahead of the cloud); THE
//       STREETLAMP's warm glow round its bulb + a soft warm POOL on the pavement under it (lampAt.on: the flicker 393-402 holds each state >= 3
//       frames); THE PHONE's cold blue glow on BEAN's face from below (phoneAt.glow, placed at cast handAt "L" (the phone hand) aimed at
//       headAt: a soft blue wash on his chin + cheeks, never a hard edge, never over his eyes as a veil); in 4 the pocket glow (phoneAt
//       .pocketGlow: a small blue glow out of his chest pocket on his chin). "dusk" held through 4; THE LOOP (662-686): the lamp off, the
//       sun haze back.
//     THE QUEUE in 3 / 4: a faint blue phone glow on each scrolling bean's face (queueAt.scroll).
//   HEAD (2; CtrlFx): the monitors' cool cyan glow (a soft pool on the console + the worker), the hanging bulb's warm glow, the eye windows'
//     feathered sun beams + haze + motes; THE SLAM (330+): the "NEW MESSAGE?" lamp's red-orange flash washing the room (ctrlAt.lamp: the
//     two-drawing 3 Hz flash, never a strobe) + a quick warm burst off the button (ctrlAt.slam); the arm spot's tiny spark glow (ctrlAt.twitch).
// Never over BEAN's face, the worker's face, the labels, the gauge or the hook-text band (top 12-35 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { StopFx, CtrlFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; lamp: number; phone: number; monitors: number; bulb: number; eyeBeams: number; msgLamp: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, lamp: 0, phone: 0, monitors: 0, bulb: 0, eyeBeams: 0, msgLamp: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, phone: 0.25 },
  dusk: { ...Z, haze: 0.35, halo: 0.15, rim: 0.2, motes: 0.4, lamp: 1, phone: 1 },
  ctrl: { ...Z, motes: 0.7, haze: 0.6, monitors: 1, bulb: 1, eyeBeams: 1, msgLamp: 1 },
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
  private fxs: [Place, PlaceFx][] = [["stop", new StopFx()], ["head", new CtrlFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
