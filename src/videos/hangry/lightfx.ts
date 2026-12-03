// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   CAFE (shots 1, 5, 6, 9; lightfx_place CafeFx): golden: low sun SHAFTS slanting under the awning, dust MOTES, warm haze down the
//     street, a warm rim BEHIND BEAN's head (never over a face or the meter's dial); the MEME (shot 5): a pop-art radiating rage
//     glow behind BEAN's head + a hot red bloom (behind him, never over his face); shot 6: the same golden terrace, one sunbeam
//     on the EMPTY bear spot (a "spotlight on nothing"); shot 9 "dusk": the string lights' warm bulbs + their soft glows, the café
//     window's warm spill, the last low rose sun-shaft.
//   HQ (shots 2-4; HqFx): the SUGAR TANK's golden syrup glow (dims as the level drops), the ceiling alarm lamps' rotating red
//     sweeps (story hqAt.alarm / spin, >= 6 frames per sweep) on "panics" + from the LEVER, a warm pendant pool over the brain's
//     table, the orange glow running down the hormone PIPES (hqAt.flow), a red haze in "alarm".
//   LAB (shots 7, 8; LabFx): THE ONE WARM LAMP: a cone + a honey pool on the table (the couple, the dolls, the cushion), slow
//     motes in the cone; the cool blue window light + a faint star twinkle; never over the BOARD's digits or a face.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the FK table + empty CafeFx / HqFx / LabFx (lightfx_place.ts). Build them.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { CafeFx, HqFx, LabFx } from "./lightfx_place";

export type FK = { shafts: number; motes: number; rim: number; meme: number; alarm: number; glow: number; lamps: number; haze: number };
const Z: FK = { shafts: 0, motes: 0, rim: 0, meme: 0, alarm: 0, glow: 0, lamps: 0, haze: 0 };
const FXK: Record<Look, FK> = {
  cafe: { ...Z, shafts: 1, motes: 0.9, rim: 0.8, haze: 0.6 },
  dusk: { ...Z, shafts: 0.6, motes: 0.6, rim: 0.9, lamps: 1, haze: 0.7 },
  meme: { ...Z, rim: 0.4, meme: 1 },
  hq: { ...Z, glow: 1, motes: 0.5, haze: 0.4, lamps: 1 },
  alarm: { ...Z, glow: 0.8, alarm: 1, haze: 0.5, lamps: 0.6 },
  lab: { ...Z, lamps: 1, motes: 0.6, rim: 0.6, haze: 0.5 },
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
  private cafeFx = new CafeFx(); private hqFx = new HqFx(); private labFx = new LabFx();
  constructor() { this.root.add(this.cafeFx.root, this.hqFx.root, this.labFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, CafeFx | HqFx | LabFx][] = [["cafe", this.cafeFx], ["hq", this.hqFx], ["lab", this.labFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
