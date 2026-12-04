// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   BACK (shots 1, 4, 7, 11; lightfx_place BackFx): THE LOW SUN pouring in through the dock door (fat golden SHAFTS slanting across the
//     floor + BEAN, crisp shadow edges on the boards), golden haze + slow dust motes in the beams; the WARM STAGE LIGHT spilling through
//     the curtain gap (a hot slit + a warm wedge on the boards + a bloom halo) and, beyond, the SPOTLIGHT cone with dust (C1peek,
//     C11spot); shot 7 THE PEAK ("meme"): a harsh pale-green top-spot cone + queasy swirling glows behind BEAN (never over his face or the
//     swarm); shot 11: as he walks out, the spotlight wraps him (a warm rim) 806-830.
//   HQ (shot 3; HqFx): warm sconce pools, the LIVE monitor's cool spill on the console + the officer, a red glow from the RUN! plate,
//     a hot flash ring on the slam (hqAt.slam ~127: a short pulse that ENDS).
//   GUT (shots 2, 5, 6, 8; GutFx): the SUN LAMP's warm glow + soft god-rays over the rooftops, long warm light across the square, a
//     peachy haze + floating motes (little drifting "villi" seeds); the bell's clang shimmer (gutAt.bell); THE TURN (gutAt.lamp 446-458):
//     the lamp's glow + rays DIE with the bulb (never a pop: they fade over the ramp); then "night": the cyan NETWORK glow lights the
//     street (gutAt.net), the MANHOLE's cool upward light column (gutAt.grate), a cool haze layer, a few cyan motes.
//   NERVE (shots 9, 10; NerveFx): the city's cyan + violet glow layers, a cool haze to z -14 (it reads HUGE), firing pulse sparks along
//     the fibres (nerveAt.fire), the whole-city twinkle (nerveAt.twinkle), the vagus cable's glow (+ a soft pulse running up it while
//     the flood runs, nerveAt.flood), the brain building's warm window light.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the FK table + empty BackFx / HqFx / GutFx / NerveFx (lightfx_place.ts). Build them.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { BackFx, HqFx, GutFx, NerveFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; stage: number; queasy: number; lamps: number; lamp: number; net: number; glow: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, stage: 0, queasy: 0, lamps: 0, lamp: 0, net: 0, glow: 0 };
const FXK: Record<Look, FK> = {
  back: { ...Z, sun: 1, motes: 0.8, haze: 0.6, stage: 1 },
  meme: { ...Z, sun: 0.3, queasy: 1, haze: 0.5, stage: 0.6 },
  hq: { ...Z, lamps: 1, motes: 0.5, haze: 0.4 },
  gut: { ...Z, sun: 1, lamp: 1, motes: 0.8, haze: 0.6 },
  night: { ...Z, net: 1, haze: 0.5, motes: 0.3 },
  nerve: { ...Z, glow: 1, net: 1, haze: 0.6, motes: 0.4 },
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
  private backFx = new BackFx(); private hqFx = new HqFx(); private gutFx = new GutFx(); private nerveFx = new NerveFx();
  constructor() { this.root.add(this.backFx.root, this.hqFx.root, this.gutFx.root, this.nerveFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, BackFx | HqFx | GutFx | NerveFx][] = [["back", this.backFx], ["hq", this.hqFx], ["gut", this.gutFx], ["nerve", this.nerveFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
