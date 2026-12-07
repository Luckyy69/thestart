// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic;
// every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   HOME (shots 1-2, 7; lightfx_place HomeFx):
//     sun: THE LOW GOLDEN SUN over the valley: warm haze layers over the far hills (depth), long soft sun bars through the grass, slow
//       dust / pollen motes glinting near BEAN (never over his face, the barrier or the air beans), a warm glow round the sun disc.
//       FRAME 0: the sky behind BEAN's head glows clean so the barrier + air beans READ. THE PAUSES (126-156, 184-214): the light is STILL
//       (motes may drift slowly; nothing pulses). THE LOOP: every layer a pure function of (f mod 1040), IDENTICAL at 1039 -> 0.
//   THROAT (3; ThroatFx): a warm low-sun shaft in through the ear window across the crossing hall, floaty motes, blue-violet haze down the
//     pipes, a soft glow on the "AIR" / "FOOD" signs as they pop (throatAt.airSign / foodSign), the red lamp glow (body's lamps: a halo
//     that alternates with throatAt.lamps on 4-frame steps, never a per-frame strobe), a dust puff ring at the SLAM (455).
//   NURSERY (4, 6; NurseryFx):
//     dusk (4 until 572): COOL BLUE dim shade, a thin gold SLIT of sun between the curtains (a hairline shaft on the floor).
//     THE TURN (the LOOK ramp 572-586 + turnAt.open / sun / dust): A HOT GOLDEN WINDOW-SHAPED SHAFT bursts in as the curtains fly open
//       (it GROWS with turnAt.open: never a pop) across the floor + the crib, dust motes swirling in it (turnAt.dust), BEAN's long shadow.
//     nursery (4 after the ramp) + meme (6): the shaft steady, motes, a warm glow on the crib; meme: a hot backlight rim + a lens-glint
//       behind baby BEAN (sunglasses weather), never over his face.
//   BABY (5; BabyFx): a milky warm haze, soft caustic glints on the milk river (lightfx_kit Caustics / WallCaus), motes, the green lamp
//     glow (826-884).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { HomeFx, ThroatFx, NurseryFx, BabyFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; shaft: number; slit: number; glow: number; caustic: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, shaft: 0, slit: 0, glow: 0, caustic: 0 };
const FXK: Record<Look, FK> = {
  sun: { ...Z, sun: 1, motes: 0.8, haze: 0.5 },
  throat: { ...Z, shaft: 0.8, motes: 0.6, haze: 0.5, glow: 0.6 },
  dusk: { ...Z, slit: 1, motes: 0.1, haze: 0.3 },
  nursery: { ...Z, shaft: 1, motes: 1, haze: 0.4, glow: 0.6 },
  baby: { ...Z, shaft: 0.3, motes: 0.45, haze: 0.25, glow: 0.3, caustic: 1 }, // (QA-B fix 13) ~40-50 % less milky veil: a clear, contrasty valley
  meme: { ...Z, shaft: 1, motes: 0.5, haze: 0.2, glow: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new HomeFx()], ["throat", new ThroatFx()], ["nursery", new NurseryFx()], ["baby", new BabyFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
