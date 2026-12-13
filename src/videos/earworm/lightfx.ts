// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze layer fades out
// softly at its borders (no hard light-shaft lines: six / smell / spare / mirror / glow QA); NO dark halo / disc round any head; NO haze veil
// over a character's face, the notes, "REPEAT", "99%", the slice or the FOLLOW sign):
//   HOME (1, 3, 5; lightfx_place KitchenFx):
//     "sunny" (1, 3 to 352, 5 from 716): the window's warm glow, the low sun STRIP: a FEATHERED golden haze band across BEAN + a long soft
//       light patch on the floor toward the lens, dust motes in it (loop-safe: cyc() phases only, equal at 0 and 743); blue shade elsewhere;
//       a faint colourful glow under the note ring (notesAt.level: the notes are fx's).
//     THE TURN (352-372, story turnAt.door / flood): the pantry door swings open and its warm GOLD FLOOD pours out of the cupboard across BEAN
//       + the floor (a soft-edged wedge that FOLLOWS the door angle: never ahead of the door; the bulb's halo inside the cupboard (body owns
//       the bulb mesh, you add its glow), sparkly motes in the flood); "pantry" (5 to 700): held. THE LOOP (700-716): the flood narrows with
//       the door shutting (endAt.door) back to "sunny".
//   HEAD (2; HeadFx): THE JUKEBOX's amber neon glow (a warm pool on the floor + its arch halo; pulsing gently ON the beat: jukeAt.beat), the
//     slice's hot glow on the glass (jukeAt.slice; a red flash spill on "finish" 283+: jukeAt.flash, never a strobe), the two eye windows'
//     feathered sun beams + haze + motes, the hanging bulb's warm glow.
//   MOUTH (4; StageFx): THE SPOTLIGHT's soft pool on the singer (from its visible lamp: a soft cone glow with NO hard edge), the footlights'
//     warm row glow (it rides the stage bounce: story stageLift), the sun pouring in between the teeth (feathered beams + haze + motes); the
//     spot DIMS a touch when the song dies (490-505: notesAt.fizzle).
// Never over BEAN's face, the worker's or the singer's face, the labels, the slice or the hook-text band (top 12-35 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { KitchenFx, HeadFx, StageFx } from "./lightfx_place";

export type FK = { winGlow: number; motes: number; haze: number; strip: number; flood: number; notes: number; neon: number; eyeBeams: number; bulb: number; spot: number; foot: number; teeth: number };
const Z: FK = { winGlow: 0, motes: 0, haze: 0, strip: 0, flood: 0, notes: 0, neon: 0, eyeBeams: 0, bulb: 0, spot: 0, foot: 0, teeth: 0 };
const FXK: Record<Look, FK> = {
  sunny: { ...Z, winGlow: 1, motes: 0.8, haze: 0.6, strip: 1, notes: 1 },
  pantry: { ...Z, winGlow: 1, motes: 1.1, haze: 0.5, strip: 1, flood: 1, notes: 0.6 },
  head: { ...Z, motes: 0.8, haze: 0.7, neon: 1, eyeBeams: 1, bulb: 1 },
  stage: { ...Z, motes: 0.7, haze: 0.6, spot: 1, foot: 1, teeth: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new KitchenFx()], ["head", new HeadFx()], ["mouth", new StageFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
