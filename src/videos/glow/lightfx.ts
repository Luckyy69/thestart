// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze layer fades out
// softly at its borders (no hard light-shaft lines: six / smell / spare / mirror QA); NO dark halo / disc round any head; NO haze veil over a
// character's face, the "×1000" label, the camera's false-colour screen, the clock face or the FOLLOW sign):
//   HOME (1, 3, 4, 5; lightfx_place RoomFx):
//     "dusk" (1, 3 to 343, 5): the window's pink-gold glow, the low sun STRIP: a FEATHERED golden haze band across BEAN + a long soft light
//       patch on the floor toward the lens, dust motes in it (loop-safe: cyc() phases only, equal at 0 and 723), the bedside lamp's warm pool,
//       the fairy lights' little warm halos (twinkle on cyc), a faint warm spill of BEAN's face glow on the wall behind him (glowAt.face);
//       blue shade elsewhere. The room DIM enough that his face aura (fx) reads as a glow.
//     LIGHTS OUT (343-352, story lightsOutAt): the strip shrinks with the blackout blind (follow lightsOutAt.blind / body blindAt.down: never
//       ahead of the blind), the lamp pool + fairy halos die on the CLICK 347 (lightsOutAt.lamp); "dark": only a faint cool rim + the
//       false-colour screen's glow on the scientist (body owns the screen; you add its soft light spill, 375+).
//     THE TURN (466-490: dark -> afternoon): the blind SNAPS UP (follow lightsOutAt.blind) into a full soft-edged 4 pm FLOOD from the window
//       across BEAN + the floor, motes everywhere in it; "afternoon" (4 after 490): held, the cheek bulbs' warm spill on his face edge 585+.
//   CELL (2; CellFx): THE FURNACE's fire glow (its mouth: a warm flicker pool on the floor + the workers; FLICKER = smooth noise, >= 4 frames
//     per change; the ROAR on "light" 119: cellAt.roar flushes the whole room warm; cellAt.fire), the two portholes' feathered sun beams + haze
//     + motes, the hanging bulb's warm glow.
// Never over BEAN's face, the scientist's face, the workers' faces, the label, the screen, the clock or the hook-text band (top 12-28 % in
// C1hook 0-70). Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { RoomFx, CellFx } from "./lightfx_place";

export type FK = { winGlow: number; motes: number; haze: number; strip: number; flood: number; lamp: number; fairy: number; spill: number; fire: number; ports: number; bulb: number };
const Z: FK = { winGlow: 0, motes: 0, haze: 0, strip: 0, flood: 0, lamp: 0, fairy: 0, spill: 0, fire: 0, ports: 0, bulb: 0 };
const FXK: Record<Look, FK> = {
  dusk: { ...Z, winGlow: 1, motes: 0.8, haze: 0.7, strip: 1, lamp: 1, fairy: 1, spill: 1 },
  dark: { ...Z, motes: 0.15, haze: 0.1, spill: 0.4 },
  afternoon: { ...Z, winGlow: 1, motes: 1.1, haze: 0.45, strip: 1, flood: 1, spill: 0.6 },
  cell: { ...Z, motes: 0.8, haze: 0.7, fire: 1, ports: 1, bulb: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new RoomFx()], ["cell", new CellFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
