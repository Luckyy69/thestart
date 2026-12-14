// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / cone layer fades
// out softly at its borders (no hard light-shaft lines: six / smell / spare / mirror / glow / earworm / buzz QA); NO dark halo / disc round any
// head; NO haze veil over a face, a bubble, "I'M BEAN!", "NOW SERVING / YOU", "UNREAD", "SAVED ✓" or the FOLLOW sign):
//   YARD (1, 3, 5; lightfx_place YardFx), "golden": the low sun's HAZE over the lawn (a feathered golden band along the fence, the sun's soft
//     halo round the disc: never under the hook band in C1hook 0-75, never over a face), warm RIMS (the sun is a backlight), dust motes +
//     tiny pollen drifting (loop-safe: cyc() phases only, equal at 0 and 695), the STRING-LIGHT bulbs' small warm glows (body bulbs: faint in
//     daylight, steady: no flicker), the grill's faint warm glow under its lid; long soft shadows (the world sun); blue shade on the fronts.
//   HEAD (2, 4; HeadFx):
//     "rehearse" (2 to 391): the dressing MIRROR's bulbs' warm glow (a soft pool on the worker at the mirror), the WORK LAMP's warm pool on the
//       floor (spotAt.work), the eye windows' FEATHERED sun beams + haze + motes.
//     THE TURN (391-399, story spotAt): the work-lamp pool goes OUT with the lamp (391-393, holds each state >= 2 frames), THE SPOTLIGHT's
//       warm FEATHERED cone from SPOT_C to spotAt.aim (the UNREAD tray) + a soft round POOL there (spot 392-395: 0 -> 1.15 -> 1), dust motes
//       sparkling INSIDE the cone only; the rest of the room cool blue dark. Never a hard-edged beam: the cone fades to 0 at its sides + tip.
//     "saved" (4): the work lamp back, the spot (0.6) on the cabinet (DRAWER_C), a warm flash off the "SAVED ✓" stamp (savedAt.stamp 556).
// Never over BEAN's / Sam's / the worker's face, the labels or the hook-text band (top 12-29 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// The place classes: lightfx_place.ts (YardFx, HeadFx).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { YardFx, HeadFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; strings: number; mirror: number; work: number; spot: number; eyeBeams: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, strings: 0, mirror: 0, work: 0, spot: 0, eyeBeams: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, strings: 0.5 },
  rehearse: { ...Z, haze: 0.6, motes: 0.7, mirror: 1, work: 1, eyeBeams: 1 },
  spot: { ...Z, haze: 0.25, motes: 0.6, mirror: 0.25, spot: 1, eyeBeams: 0.3 },
  saved: { ...Z, haze: 0.6, motes: 0.7, mirror: 1, work: 1, spot: 0.6, eyeBeams: 1 },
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
  private fxs: [Place, PlaceFx][] = [["yard", new YardFx()], ["head", new HeadFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
