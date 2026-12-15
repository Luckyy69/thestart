// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / beam / sweep layer
// fades out softly at its borders (no hard light-shaft lines: six / smell / spare / mirror / glow / earworm / buzz / name / alarm / itch QA); NO
// dark halo / disc round any head; NO haze veil over a face, the neck tingle, the "?", "AT ME!", "WRONG", "NEVER MISS / A STARE" or the FOLLOW
// sign):
//   PLAZA (1, 5; lightfx_place PlazaFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C5meme), golden haze low over the paving + the far facades, soft warm rims, motes
//       drifting in the backlight (cyc() phases only, equal at 0 and 732), the lanterns' small warm glows, a dappled awning / leaf shadow on
//       the paving (feathered). The tingle / zap are fx's (never lit over).
//   BRAIN (2, 4; BrainFx):
//     "hq" (96-306, 525-533): two soft FEATHERED sunbeams in through the eye windows + haze + motes, the GAZE-O-METER's warm backlight glow
//       (dialAt.lit: the "AT ME!" sector's red glow from 271), the green desk lamp's pool on the desk, a cosy wall lamp.
//     THE TURN (525-533, story alarmAt + LOOK_RAMPS): THE ALARM BEACON: a soft RED rotating SWEEP across the walls + ceiling from the beacon
//       (body's beacon head; alarmAt.spin / sweep: wide feathered lobes, each pass >= 4 frames, never a hard beam, never a strobe), a red
//       glow round the beacon dome; the hq glows dim (the sunbeams -> 0.2, the desk lamp -> 0.5).
//   LAB (3; LabFx):
//     "lab": long warm FEATHERED window beams across the floor toward the lens, haze + motes in them, soft ceiling-panel glows, the bar meter's
//       red glow as it fills (barAt.level / flash).
// Never over BEAN's / the guard's / the far stranger's / the scientist's / the testers' faces, the labels, the stamp or the hook-text band (top
// 12-37 % in C1hook 0-75). Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { PlazaFx, BrainFx, LabFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; lanterns: number; beams: number; practicals: number; dial: number; beacon: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, lanterns: 0, beams: 0, practicals: 0, dial: 0, beacon: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, lanterns: 0.6 },
  hq: { ...Z, haze: 0.6, motes: 0.6, beams: 1, practicals: 1, dial: 1 },
  lab: { ...Z, haze: 0.5, motes: 0.5, beams: 1, practicals: 0.8 },
  alarm: { ...Z, haze: 0.4, motes: 0.4, beams: 0.2, practicals: 0.5, dial: 1, beacon: 1 },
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
  private fxs: [Place, PlaceFx][] = [["plaza", new PlazaFx()], ["brain", new BrainFx()], ["lab", new LabFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
