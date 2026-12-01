// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   HILL (shots 1, 3 golden; 4, 6 noon; lightfx_place HillFx): golden: a warm low-sun haze glowing over the valley toward the
//     sun, drifting pollen / dandelion-fluff MOTES in the low light, grass-tip glints, a soft warm rim behind BEAN + grandpa
//     (behind the heads, never over a face); noon: crisp, almost no haze, a bright sky glow; the PEAK pop-art rim behind BEAN.
//   EYE (shots 2 jelly, 5 eyenoon; lightfx_place EyeFx): the BEAM: a big soft cone of light from the pupil through the gel to
//     the retina picture (amber in 2, cool blue in 5), gel CAUSTICS rippling on the dome walls (they jiggle with eyeAt.wobble),
//     suspended gel motes + slow bubbles, the glow of the projected picture + the FOVEA bullseye, a soft glow round each ghost
//     (cast ghostAt), the shadow-puppet "projector flicker" (eyeAt.puppet: a gentle cinema shimmer, NEVER a strobe); shot 5:
//     the white cell's bright GAP in the capillary (story capAt.gap at capPoint(capAt.white - ...)) blooming like a star.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the FK table + empty HillFx / EyeFx (lightfx_place.ts). Build them.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { HillFx, EyeFx } from "./lightfx_place";

export type FK = { haze: number; motes: number; rim: number; peak: number; beam: number; caus: number; gel: number; screen: number; gap: number };
const Z: FK = { haze: 0, motes: 0, rim: 0, peak: 0, beam: 0, caus: 0, gel: 0, screen: 0, gap: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, motes: 0.9, rim: 0.8 },
  noon: { ...Z, haze: 0.25, motes: 0.3, rim: 0.3 },
  peak: { ...Z, rim: 0.4, peak: 1 },
  jelly: { ...Z, beam: 1, caus: 1, gel: 1, screen: 1 },
  eyenoon: { ...Z, beam: 0.9, caus: 0.8, gel: 0.9, screen: 1, gap: 1 },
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
  private hillFx = new HillFx(); private eyeFx = new EyeFx();
  constructor() { this.root.add(this.hillFx.root, this.eyeFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    if (place === "hill") this.hillFx.update(id, t, f, cam, sunDir, look, K); else this.hillFx.hide();
    if (place === "eye") this.eyeFx.update(id, t, f, cam, sunDir, look, K); else this.eyeFx.hide();
    this.root.visible = !DEBUG_OFF;
  }
}
