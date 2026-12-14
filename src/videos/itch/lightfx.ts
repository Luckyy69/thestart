// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / beam / cone layer
// fades out softly at its borders (no hard light-shaft lines: six / smell / spare / mirror / glow / earworm / buzz / name / alarm QA); NO dark
// halo / disc round any head; NO haze veil over a face, the itch lines, "ITCH", "SCRATCH!", "BODY SCAN", "NO BUG", "NO RASH", "NOTHING" or
// the FOLLOW sign):
//   PARK (1, 2, 4; lightfx_place ParkFx):
//     "golden" (= THE LOOP): THE SUN DISC's soft halo (C1bench), golden haze low over the lawn + far trees, soft warm rims, motes drifting in
//       the backlight (cyc() phases only, equal at 0 and 729), the lamp-post lanterns' small warm glows, dappled leaf shadow on the path
//       (feathered). The itch ripples / lines are fx's (never lit over).
//   BRAIN (3; BrainFx):
//     "hq" (290-445): the MONITOR's cool screen glow (monitorAt.glow, a soft pool on the operator), the SWITCHBOARD's warm panel glows
//       (boardAt.lit: each panel's glow fades on with it; boardAt.alarm = a slow warm swell over the whole board, never a strobe), two soft
//       FEATHERED sunbeams from the eye windows + haze + motes, a cosy wall lamp.
//     THE TURN (445-453, story lampAt + LOOK_RAMPS): THE INVESTIGATION LAMP: a warm FEATHERED cone from the lamp head (body's lampHeadAt) down
//       onto the BODY SCAN chart + a soft pool on the floor round the detective (strength = lampAt.on); the hq glows dim (monitor -> 0.45, the
//       board -> embers, the sunbeams -> 0.2); a few motes in the cone. Never a hard-edged cone.
// Never over BEAN's / the stranger's / the row's / the operator's / the detective's / Brainy's face, the labels, the stamps or the hook-text
// band (top 12-37 % in C1hook 0-75). Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { ParkFx, BrainFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; lanterns: number; beams: number; practicals: number; screen: number; cone: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, lanterns: 0, beams: 0, practicals: 0, screen: 0, cone: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.8, lanterns: 0.6 },
  hq: { ...Z, haze: 0.6, motes: 0.6, beams: 1, practicals: 1, screen: 1 },
  probe: { ...Z, haze: 0.4, motes: 0.5, beams: 0.2, practicals: 0.25, screen: 0.45, cone: 1 },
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
  private fxs: [Place, PlaceFx][] = [["park", new ParkFx()], ["brain", new BrainFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
