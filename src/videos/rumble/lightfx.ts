// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / shaft / haze layer
// fades out softly at its borders (ruler QA-B 22, eigengrau QA-B 3, ghost QA)):
//   HOME = THE GARDEN (1, 7; lightfx_place GardenFx): the ghost FINAL GardenFx (pollen motes beside BEAN only in FOLLOW). **THE PAUSE (197-309):
//     NOTHING moves (no motes, no drifting glow): a low-motion frame.** THE LOOP: every idle layer equal at 0 and 1147.
//   ARM = THE MUSCLE HALL (2; ArmFx): feathered warm shafts from the skin windows slanting across the rope lanes, dust motes in them, the
//     lantern glows, a warm haze receding down the hall (it sells the depth of "thousands").
//   LAB = THE HUM LAB (3; LabFx): the window's low-sun shaft (feathered) + motes, the desk lamp glow + pool, a faint warm glow on the plaque
//     when it pops (578+). Never over the plaque text, the ruler zone, the HUM tag or the guard's face.
//   EAR = THE EAR CANAL (4; EarFx): the warm halo leaking round the thumb plug (the visible source), a soft haze in the tunnel, the rumble
//     wave's warm glow travelling up (canalAt.wave) + a flash on the eardrum (hit 746). Feathered, never a hard line.
//   STAGE = THE STAGE (5, 6; StageFx): THE SPOTLIGHTS: each lamp face BLAZES on its clunk (stageAt.spot 771 / 774 / 777: a 2-frame snap +
//     a settle, NO strobe) and its soft feathered BEAM (a cone with haze, NO hard edges) lands on the curtain, then on BEAN as it rises; the
//     footlight glow; the meter's red lamp glow (885+); the hush (925-950: the side beams dim). THE MEME (6): the rock blaze: coloured
//     backlight beams (magenta + cyan) through haze, sweeping slowly (eased), bursts on the pyro (memeAt.pyro).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: GardenFx is the ghost FINAL one (retimed); the other place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { GardenFx, ArmFx, LabFx, EarFx, StageFx } from "./lightfx_place";

export type FK = { sunGlow: number; motes: number; haze: number; beam: number; spots: number; lamps: number; rock: number };
const Z: FK = { sunGlow: 0, motes: 0, haze: 0, beam: 0, spots: 0, lamps: 0, rock: 0 };
const FXK: Record<Look, FK> = {
  gold: { ...Z, sunGlow: 1, motes: 0.6, haze: 0.35 },
  arm: { ...Z, motes: 0.6, haze: 0.5, beam: 1, lamps: 0.6 },
  lab: { ...Z, motes: 0.5, haze: 0.3, beam: 1, lamps: 1 },
  ear: { ...Z, motes: 0.3, haze: 0.5, beam: 1 },
  dark: { ...Z, haze: 0.2 },
  stage: { ...Z, haze: 0.5, motes: 0.4, spots: 1, lamps: 1 },
  hush: { ...Z, haze: 0.35, motes: 0.2, spots: 0.45, lamps: 0.5 },
  rock: { ...Z, haze: 0.7, motes: 0.6, spots: 1, lamps: 1, rock: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new GardenFx()], ["arm", new ArmFx()], ["lab", new LabFx()], ["ear", new EarFx()], ["stage", new StageFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
