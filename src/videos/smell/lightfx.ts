// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze layer fades out
// softly at its borders (no hard light-shaft lines: float / ghost / ruler / mirror / spare QA); NO dark halo / disc round any head (a guard
// must only ever SUBTRACT light, never paint darkness); NO haze veil over a character's face):
//   HOME (1, 3, 4, 5; lightfx_place HomeFx):
//     "home" (1, 5): the window's warm glow + a FEATHERED golden haze in the window light, a long soft light patch on the floor toward the
//       lens, floating dust motes in the window light (loop-safe: cyc() phases only, equal at 0 and 748), the floor lamp's warm pool.
//     "hall" (3 to 479): the door wall in blue shade: the warm glowing SLIT under the closed front door + the frosted pane glow.
//     THE TURN (479-499: hall -> flood): the doorway FLOODS: a soft-edged warm glow pouring in through the opening door (it grows with body
//       doorAt.ang: never ahead of the door), a long warm pool on the floor toward the lens, dust motes + THE HOUSE-SMELL HAZE lit up in the
//       beam (a faint green-gold shimmer: the smell made visible by the light); "flood" (4): the same beam falling across BEAN_L from
//       screen-left (a warm side light on THE MEME).
//   NOSE (2; NoseFx): the nostril windows' soft daylight glow (follows body hqWindowAt.day: dimmer + bluer at night, NEVER a flicker: smooth),
//     a feathered haze in it, the desk lamp's warm pool, a few motes.
// Never over BEAN's face, the friend's face, the reporter's face, the "MUTE" plate, the FOLLOW sign or the hook-text band (top 12-27 % in
// C1hook 0-75). Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { HomeFx, NoseFx } from "./lightfx_place";

export type FK = { winGlow: number; motes: number; haze: number; slit: number; flood: number; lamp: number; nostril: number };
const Z: FK = { winGlow: 0, motes: 0, haze: 0, slit: 0, flood: 0, lamp: 0, nostril: 0 };
const FXK: Record<Look, FK> = {
  home: { ...Z, winGlow: 1, motes: 0.5, haze: 0.4, lamp: 1 },
  hall: { ...Z, haze: 0.2, slit: 1, lamp: 0.6 },
  flood: { ...Z, motes: 1, haze: 0.55, flood: 1, lamp: 0.6 },
  hq: { ...Z, motes: 0.4, haze: 0.35, lamp: 1, nostril: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new HomeFx()], ["nose", new NoseFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
