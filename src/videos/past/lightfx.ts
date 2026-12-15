// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the "?"
// puff, the "LIVE" board, "ALREADY HAPPENED", "DELAY" / "LIVE", the cans' labels, "SYNCED", the "-0.1 s" badge or the FOLLOW sign):
//   PARK (1, 4; lightfx_place ParkFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C1hook low screen-right; C4duo beside them), warm haze over the far hills, soft warm
//       rims, motes drifting in the low light (cyc() phases, equal at 0 and 688).
//     THE LIGHT TRAIL (shot 1, 140-199; story beamAt + trailPt / TRAIL_PTS): from THE FLOWER to BEAN's screen-left eye: a STREAM of little warm
//       round SPARKLES (separate dots of light, PS_PAL.trail / trailHi, each a soft round glow with a bright core) flowing along the path between
//       beamAt.tail and beamAt.u, over a FAINT, wide, feathered warm glow (beamAt.glow): NEVER a solid tube, ribbon, worm or laser line, never a
//       hard edge; ON "hits" 176 (beamAt.hit) a soft warm bloom at his eye (never covering his eye's drawing: a halo beside / round it).
//   STUDIO (2, 3; StudioFx):
//     "studio" (2): the monitors' soft cool-cream glow (THE WALL MONITOR: static -> the picture: wallMonAt; THE PICTURE's light-table glow
//       from below: picGlowAt), the desk lamps' warm blooms (steady), warm dust motes (slow), a soft warm bounce under the crew.
//     "dim" -> "onair" (3; 301-309, story onAirAt + LOOK_RAMPS): THE ON AIR LAMP's red bloom ON 301 (the clunk overshoot 303) -> steady (a
//       faint hum: onAirAt.buzz, never a strobe) + a soft warm-red wash on the wall round it (feathered, no cone); the monitors warming up
//       (onAirAt.mon); THE PLAY DOME's green glow from 479 (playAt.lit); THE EDIT MONITOR's movie glow (playAt.movie); cool motes.
// Never over the faces, the labels or the hook-text band (top 12-33 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { ParkFx, StudioFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; monitors: number; onair: number; night: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, monitors: 0, onair: 0, night: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, practicals: 0.3 },
  studio: { ...Z, haze: 0.25, motes: 0.6, practicals: 1, monitors: 1, pools: 0.6 },
  dim: { ...Z, haze: 0.2, motes: 0.2, practicals: 0.15, monitors: 0.2, night: 1 },
  onair: { ...Z, haze: 0.25, motes: 0.4, practicals: 0.7, monitors: 1, onair: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["park", new ParkFx()], ["studio", new StudioFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
