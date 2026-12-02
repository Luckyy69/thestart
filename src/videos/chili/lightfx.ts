// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   STREET (shots 1, 4, 5; lightfx_place StreetFx): golden: low sun SHAFTS slanting between the awnings, dust MOTES + a few
//     drifting chili-stall spice specks, warm haze down the street, a warm rim BEHIND BEAN's head + behind the thermometer (never
//     over a face or the "21 C" badge); the PEAK (shot 4): a pop-art radiating glow + rim behind BEAN's head, a hot orange bloom
//     round the flamethrower (behind the flames, never over his face or the thermometer); shot 5: the same golden street.
//   MOUTH (shot 2; MouthFx): warm sun SHAFTS slanting in through the lips + the gaps between the teeth from behind the camera (the
//     dive flies through them), floating sparkly mist motes, wet glints on the tongue, a soft warm pool round the hero alarm
//     box; from the CLICK (188) the box's red lamp throws a ROTATING red sweep over the tongue + the field (>= 6 frames per sweep:
//     story tongueAt.spin) and each field alarm's red glow (ringOn(i)).
//   HQ (shot 3; HqFx): the ALARM screen's glow on the floor + the officer, the warm desk-lamp pools -> "alarm" (238-248): the two
//     wall SIRENS' rotating red beam sweeps (story hqAt.spin, >= 6 frames per sweep), the FIRE sign's red glow, a red haze.
//   JUNGLE (shots 6-8; JungleFx): the warm low RIM from behind the bush (leaf-edge glows, god rays through the canopy toward the
//     camera), pollen + insects drifting, layered blue haze over the valley, a glint on the river, sparkles on the glossy
//     peppers; never over the sign's letters or a face.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// Built: lightfx_place.ts StreetFx / MouthFx / HqFx / JungleFx.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { StreetFx, MouthFx, HqFx, JungleFx } from "./lightfx_place";

export type FK = { shafts: number; motes: number; rim: number; peak: number; alarm: number; screens: number; lamps: number; haze: number };
const Z: FK = { shafts: 0, motes: 0, rim: 0, peak: 0, alarm: 0, screens: 0, lamps: 0, haze: 0 };
const FXK: Record<Look, FK> = {
  street: { ...Z, shafts: 1, motes: 0.9, rim: 0.8, haze: 0.6 },
  mouth: { ...Z, shafts: 1, motes: 0.7, rim: 0.5, haze: 0.5 },
  peak: { ...Z, rim: 0.4, peak: 1 },
  hq: { ...Z, screens: 1, motes: 0.5, haze: 0.4, lamps: 1 },
  alarm: { ...Z, screens: 1, alarm: 1, haze: 0.5, lamps: 0.6 },
  jungle: { ...Z, shafts: 0.9, motes: 0.7, rim: 1, haze: 0.8 },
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
  private streetFx = new StreetFx(); private mouthFx = new MouthFx(); private hqFx = new HqFx(); private jungleFx = new JungleFx();
  constructor() { this.root.add(this.streetFx.root, this.mouthFx.root, this.hqFx.root, this.jungleFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    type PFx = { update: (id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) => void; hide: () => void };
    const all: [string, PFx][] = [["street", this.streetFx], ["mouth", this.mouthFx], ["hq", this.hqFx], ["jungle", this.jungleFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
