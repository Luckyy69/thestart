// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic;
// every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   HOME (shots 1, 3, 5-8; lightfx_place HomeFx):
//     dusk (1, 3, 5 until 747, 8): COOL BLUE dim shade; a thin GOLD SLIT of sun between the shut blackout curtains (a hairline shaft on
//       the floor); THE LAMP: a warm amber pool on the wall + nightstand behind screen-right (a soft glow sprite on the bulb, never over a
//       face). FRAME 0: BEAN reads big + bold against it, his palms + grin clean. THE PAUSE (160-197): STILL (motes may drift slowly;
//       nothing pulses). THE LOOP: every layer a pure function of loopF(f), IDENTICAL at 1167 -> 0.
//     THE TURN (the LOOK ramp 747-763 + turnAt.open / sun / dust): A HOT GOLDEN WINDOW-SHAPED SHAFT blasts in as the curtains are yanked
//       open (it GROWS with turnAt.open: never a pop) across the floor onto BEAN_L + the stand, dust motes swirling in it (turnAt.dust),
//       long shadows, a warm bounce on the ceiling.
//     sun (6) + meme (7): the shaft steady, motes, the tee IN the beam (never haze over the tee: it must stay TRUE BLACK), the peak's hot
//       backlight rim behind his head (never over his face or the black hole).
//   LIDS (2; LidsFx): a soft warm-pink glow through the lid rims (top + bottom edges), a few faint sparkle glints (lidsAt.spark), never
//     over the chip (it must stay pure black).
//   EYE (4; EyeFx): retina: the LOW warm glow pouring in through the pupil gate behind the camera (a big soft cone on the field), a faint
//     grey-violet haze + motes over the far rows (the "never black" glow), the twinkles' halos (eyeAt.twinkle), the POP flash halo (535),
//     the spark's trail glow on the cable (sparkAt) during THE RIDE; hq: a warm lamp pool, the siren's sweeping red beam (eyeAt.siren /
//     sph: a rotating beam, never a per-frame strobe), the monitor glow.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { HomeFx, LidsFx, EyeFx } from "./lightfx_place";

export type FK = { lamp: number; slit: number; shaft: number; motes: number; haze: number; glow: number; fuzz: number; siren: number };
const Z: FK = { lamp: 0, slit: 0, shaft: 0, motes: 0, haze: 0, glow: 0, fuzz: 0, siren: 0 };
const FXK: Record<Look, FK> = {
  dusk: { ...Z, lamp: 1, slit: 1, motes: 0.15, haze: 0.3 },
  lids: { ...Z, fuzz: 1, glow: 0.5 },
  retina: { ...Z, glow: 1, motes: 0.6, haze: 0.5, fuzz: 0.6 },
  hq: { ...Z, lamp: 1, motes: 0.3, haze: 0.3, siren: 1 },
  sun: { ...Z, lamp: 0.5, shaft: 1, motes: 1, haze: 0.4, glow: 0.6 },
  meme: { ...Z, shaft: 0, motes: 0.5, haze: 0, glow: 1 }, // (QA-B 3) no shaft volume in the close-up: its edge laid a hard seam across the frame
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
  private fxs: [Place, PlaceFx][] = [["home", new HomeFx()], ["lids", new LidsFx()], ["eye", new EyeFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
