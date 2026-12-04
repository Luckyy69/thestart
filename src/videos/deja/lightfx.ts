// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   STREET (shots 1, 4, 9; lightfx_place StreetFx): THE LOW SUN pouring out of the cross street round the corner (a fat golden SHAFT
//     slanting across the pavement + BEAN, the edge of the corner's shadow crisp on the pavement), golden haze + slow motes in it,
//     a warm bounce glow on the corner's plaster; shot 4 THE PEAK ("meme"): a hot pop-art glow + bokeh sparkle glows behind BEAN
//     (never over his face / the bubble / the stamp); shot 9 ("dusk"): the lamp post + the shop window glows, a pink low haze.
//   HQ (shots 2, 3, 5; HqFx): warm sconce pools, the corridor's warm glow through the doorway (it rims the NEW MOMENT as he walks
//     out), the monitor's cool spill on the console, dust motes in the archive, the SEEN IT! button's amber glow (hqAt.seen) + the
//     DING flash ring (hqAt.ding); "alarm" (270-280 on): the alarm lamp's slow, sad red sweep (hqAt.lamp; >= 8 frames a sweep).
//   LAB (shots 6, 7; LabFx): THE BLIND-STRIPED SUNBEAM (warm shafts through the window across the room, stripes on the floor + the
//     back wall: the "lab" signature) + golden motes; THE TURN (labAt.blinds 432-440): the shafts collapse with the blinds (never a
//     pop: they shrink + fade over the drop); then "scan": the scanner ring's cyan glow + bloom (labAt.screen), the screen's cool
//     light spill on the floor + faces, a cool haze layer, a faint magenta rim; the frontal lobe's hot glow on the screen (labAt.front).
//   FRONT (shot 8; FrontFx): the frontal panels' hot orange glow + soft god-rays round the fact-checker's silhouette (never over his
//     face), the desk lamp pool, a warm pulse on "working" (frontAt.glow).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the FK table + empty StreetFx / HqFx / LabFx / FrontFx (lightfx_place.ts). Build them.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { StreetFx, HqFx, LabFx, FrontFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; pop: number; lamps: number; alarm: number; stripes: number; scan: number; panels: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, pop: 0, lamps: 0, alarm: 0, stripes: 0, scan: 0, panels: 0 };
const FXK: Record<Look, FK> = {
  street: { ...Z, sun: 1, motes: 0.8, haze: 0.6 },
  meme: { ...Z, sun: 0.5, pop: 1, haze: 0.5 },
  hq: { ...Z, lamps: 1, motes: 0.5, haze: 0.4 },
  alarm: { ...Z, lamps: 0.6, alarm: 1, motes: 0.4, haze: 0.4 },
  lab: { ...Z, sun: 1, stripes: 1, motes: 0.8, haze: 0.5 },
  scan: { ...Z, scan: 1, haze: 0.5, motes: 0.2 },
  front: { ...Z, panels: 1, lamps: 0.6, haze: 0.4 },
  dusk: { ...Z, sun: 0.5, lamps: 1, haze: 0.6, motes: 0.3 },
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
  private streetFx = new StreetFx(); private hqFx = new HqFx(); private labFx = new LabFx(); private frontFx = new FrontFx();
  constructor() { this.root.add(this.streetFx.root, this.hqFx.root, this.labFx.root, this.frontFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, StreetFx | HqFx | LabFx | FrontFx][] = [["street", this.streetFx], ["hq", this.hqFx], ["lab", this.labFx], ["front", this.frontFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
