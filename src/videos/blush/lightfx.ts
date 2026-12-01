// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   HALL (shots 1, 4, 5; lightfx_place HallFx): golden: the low sun's SHAFTS through the tall windows (dusty, angled across the
//     stage), floating dust MOTES in them, warm window-shaped pools on the floor + the stage, a stage SPOTLIGHT cone on BEAN
//     (soft), a warm rim BEHIND his head (never over a face); BEAN's own red GLOW round his head on blushAt.flush (a soft
//     warm halo behind the head card, stronger in shot 4); the PEAK pop-art rim + radiating glow behind his head.
//   STUDY (shot 2; StudyFx): amber window shafts + dust, the oil lamp's warm pool, a glint on the magnifier.
//   HEAD (shot 3; HeadFx): HQ: the warm pendant-lamp pools -> RED ALERT: the ALARM beacon's rotating red beams sweeping the
//     walls (hqAt.alarm; >= 6 frames per sweep, never a strobe); the tube's glassy glint + a light trail behind the capsule;
//     the CHEEK ROOM: the CHEEK WINDOW's warm red GLOW spilling into the room on veinAt.flush (a big soft bloom + a red floor
//     pool), the EAR LAMPS' red glow cones on veinAt.ears, JOLT's yellow crackle light (joltAt.zap), warm steam haze.
//   CORR (shot 6; CorrFx): the low sun streak down the floor (a long warm glow band + floor reflections), cool blue haze in the
//     far corridor, dust in the streak; "Turn red.": BEAN's GLOW (blushAt.glow: a warm red light pool round him on the floor
//     and lockers, a soft halo behind him).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { HallFx, StudyFx, HeadFx, CorrFx } from "./lightfx_place";

export type FK = { shafts: number; motes: number; rim: number; spot: number; peak: number; alarm: number; flood: number; streak: number; haze: number; glow: number };
const Z: FK = { shafts: 0, motes: 0, rim: 0, spot: 0, peak: 0, alarm: 0, flood: 0, streak: 0, haze: 0, glow: 0 };
const FXK: Record<Look, FK> = {
  hall: { ...Z, shafts: 1, motes: 0.9, rim: 0.8, spot: 0.7, haze: 0.6 },
  peak: { ...Z, rim: 0.4, peak: 1 },
  study: { ...Z, shafts: 1, motes: 0.8, rim: 0.6, haze: 0.5 },
  head: { ...Z, haze: 0.4, flood: 1 },
  alarm: { ...Z, alarm: 1, haze: 0.5, flood: 1 },
  dusk: { ...Z, streak: 1, motes: 0.5, haze: 0.7, rim: 0.5 },
  glow: { ...Z, streak: 0.8, motes: 0.4, haze: 0.5, rim: 0.6, glow: 1 },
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
  private hallFx = new HallFx(); private studyFx = new StudyFx(); private headFx = new HeadFx(); private corrFx = new CorrFx();
  constructor() { this.root.add(this.hallFx.root, this.studyFx.root, this.headFx.root, this.corrFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    if (place === "hall") this.hallFx.update(id, t, f, cam, sunDir, look, K); else this.hallFx.hide();
    if (place === "study") this.studyFx.update(id, t, f, cam, sunDir, look, K); else this.studyFx.hide();
    if (place === "head") this.headFx.update(id, t, f, cam, sunDir, look, K); else this.headFx.hide();
    if (place === "corr") this.corrFx.update(id, t, f, cam, sunDir, look, K); else this.corrFx.hide();
    this.root.visible = !DEBUG_OFF;
  }
}
