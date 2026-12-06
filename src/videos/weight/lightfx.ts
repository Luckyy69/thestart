// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   BED (shots 1-7, 10; lightfx_place BedFx):
//     night (1, 2, 4-6): THE MOONLIGHT through the window over the bed: a cool window-shaped shaft down onto the bed + the rug, a few
//       slow dust motes in it, the warm bedside-LAMP halo (screen-right), a soft blue haze; in THE TIME-LAPSE (sleepAt.lapse 395-440) the
//       moon shaft SWINGS with the moon (moonU) and the lamp-lit motes speed up.
//     dawn (3, 7 until 468): the curtains closed: a blue gloom + ONE thin warm SLIVER of sunrise through the curtain gap (a narrow
//       vertical shaft onto the floor); shot 3: BEAN's FLASHLIGHT beam (bedAt.peek / sweep 190-212: a warm cone poking under the bed
//       from his hand (cast handAt "bean"), lighting a dusty patch; it never crosses a face).
//     THE TURN (7: turnAt.sun / the LOOK ramp 468-486): as the curtains fly apart (props curtainOpen) THE MORNING SUN FLOODS IN: the
//       sliver WIDENS with the curtain gap into fat golden window shafts sweeping down across the bed, BEAN, the floor toward the camera,
//       bright motes + a warm haze (the CAUSE, the curtains, is in the same frame; the shafts' width follows curtainOpen exactly: never a
//       pop); morning + meme (10): the same shafts, steady.
//   LAB (shots 8, 9; LabFx): THE MORNING SUN POURING DOWN THE WINDPIPE: a golden glow inside the clear pipe, golden shafts spilling out of
//     its door + through its clear wall across the floor toward the camera, warm motes rising in the pipe, a cosy pink haze; the hair
//     dryer's hot shimmer (labAt.dryer 552-578) + the campfire's flicker glow on the blob + the table (labAt.fire 582-614, frame PAIRS);
//     the POOF's soft glow (640-648).
//   GYM (shot 11; GymFx): THE LOW SUN through the tall left windows: long golden window shafts across the floor + the treadmill to
//     screen-right, dust motes, a warm haze.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the FK table + empty BedFx / LabFx / GymFx (lightfx_place.ts). Build them.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { BedFx, LabFx, GymFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; moon: number; lamp: number; sliver: number; pipe: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, moon: 0, lamp: 0, sliver: 0, pipe: 0 };
const FXK: Record<Look, FK> = {
  night: { ...Z, moon: 1, lamp: 1, haze: 0.4, motes: 0.3 },
  dawn: { ...Z, sliver: 1, haze: 0.35, motes: 0.2, lamp: 0.2 },
  morning: { ...Z, sun: 1, motes: 0.8, haze: 0.6 },
  meme: { ...Z, sun: 1, motes: 0.6, haze: 0.5 },
  lab: { ...Z, pipe: 1, motes: 0.7, haze: 0.55 },
  gym: { ...Z, sun: 1, motes: 0.8, haze: 0.6 },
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
  private bedFx = new BedFx(); private labFx = new LabFx(); private gymFx = new GymFx();
  constructor() { this.root.add(this.bedFx.root, this.labFx.root, this.gymFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, BedFx | LabFx | GymFx][] = [["bed", this.bedFx], ["lab", this.labFx], ["gym", this.gymFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
