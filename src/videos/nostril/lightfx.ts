// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   STREET (shots 1, 2, 6, 11; lightfx_place StreetFx): THE LOW SUN from screen-left: long soft shafts across the street through the
//     tree + between the houses, golden haze, slow drifting motes + a few tiny gold LEAVES tumbling in the light (the two HERO leaves are
//     fx's: story leafAt); shot 6 THE PEAK ("meme"): a WIND TUNNEL: streaks of dust + light rushing toward BEAN's giant nostril (never
//     over his eyes; fx owns the sucked-in objects), the haze swirling; shot 11: a calm golden glow, motes.
//   HQ (shots 3, 4, 5, 7, 8; HqFx): THE SUN POURING IN through the WORKING tunnel (hqAt.work: right blazes 189-283, left from 300; the
//     light SLIDES across 283-300, never pops): fat golden shafts out of the tunnel mouth across the floor toward the camera, dust motes
//     riding the AIRFLOW into the tunnel (they stream IN on each bellows stroke: hqAt.pump), a cosy haze; the RIGHT tunnel's light
//     squeezed to a sliver by hqAt.swell (342-358). THE TURN (hqAt.blinds 480-492): the shafts DIE WITH THE BLINDS (they fade as the blinds
//     come down: the cause is visible), then (hqAt.lab 486-500) the cool LAB glow: blue lamp cones from the ceiling, violet / cyan beaker
//     glows, a soft cool haze, the "SMELL LAB" neon's halo (body owns the tubes).
//   BED (shot 9; BedFx): the MOONLIGHT through the window: a cool window-shaped shaft onto the bed + floor, a few slow dust motes in it,
//     the warm bedside-lamp halo (screen-right), a soft blue haze.
//   TILT (shot 10; TiltFx): moonlight down BOTH tunnels (now stacked: the BOTTOM one dims + narrows as it swells shut (tiltAt.squash), the
//     TOP one brightens as it opens (tiltAt.glow 705-725)), warm work-lamp pools, motes drifting DOWN (gravity reads).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { StreetFx, HqFx, BedFx, TiltFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; gate: number; wind: number; lab: number; moon: number; lamp: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, gate: 0, wind: 0, lab: 0, moon: 0, lamp: 0 };
const FXK: Record<Look, FK> = {
  street: { ...Z, sun: 1, motes: 0.8, haze: 0.6 },
  meme: { ...Z, sun: 0.6, wind: 1, haze: 0.5, motes: 0.6 },
  hq: { ...Z, gate: 1, motes: 0.8, haze: 0.6, lamp: 0.4 },
  lab: { ...Z, lab: 1, haze: 0.5, motes: 0.3 },
  night: { ...Z, moon: 1, lamp: 1, haze: 0.4, motes: 0.3 },
  tilt: { ...Z, moon: 1, lamp: 0.7, haze: 0.5, motes: 0.5 },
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
  private streetFx = new StreetFx(); private hqFx = new HqFx(); private bedFx = new BedFx(); private tiltFx = new TiltFx();
  constructor() { this.root.add(this.streetFx.root, this.hqFx.root, this.bedFx.root, this.tiltFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, StreetFx | HqFx | BedFx | TiltFx][] = [["street", this.streetFx], ["hq", this.hqFx], ["bed", this.bedFx], ["tilt", this.tiltFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
