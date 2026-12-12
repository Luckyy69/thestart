// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze layer fades out
// softly at its borders (no hard light-shaft lines: smell / spare / mirror QA); NO dark halo / disc round any head; NO haze veil over a
// character's face, the "R" / "L" tags, the FOLLOW sign or THE TRAILS):
//   HOME (1, 3, 4; lightfx_place RoomFx):
//     "room" (1, 3 to 463, 4): the window's warm glow through the half-drawn blind (the blind fabric glows warm: it is lit from behind), the
//       low sun STRIP under the blind: a FEATHERED golden haze band across BEAN + a long soft light patch on the floor toward the lens, dust
//       motes in it (loop-safe: cyc() phases only, equal at 0 and 753), the table lamp's warm pool, blue shade elsewhere.
//     THE TURN (463-482: room -> flood): the strip WIDENS UPWARD as the blind snaps up (follow body blindAt.down: never ahead of the blind)
//       into a full soft-edged FLOOD from the window across BEAN + the floor, motes everywhere in it; "flood" (3 after 482): held.
//   BRAIN (2; BrainFx): the two eye windows' feathered sun beams + haze + motes, the hanging bulb's warm glow, the stage footlights' warm
//     wash up the marionette + the curtains.
// Never over BEAN's face, the puppeteer's face, the trails (they must stay crisp + bright), the tags, the FOLLOW sign or the hook-text band
// (top 12-32 % in C1hook 0-75). Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { RoomFx, BrainFx } from "./lightfx_place";

export type FK = { winGlow: number; motes: number; haze: number; strip: number; flood: number; lamp: number; eyes: number; bulb: number; footlights: number };
const Z: FK = { winGlow: 0, motes: 0, haze: 0, strip: 0, flood: 0, lamp: 0, eyes: 0, bulb: 0, footlights: 0 };
const FXK: Record<Look, FK> = {
  room: { ...Z, winGlow: 1, motes: 0.8, haze: 0.75, strip: 1, lamp: 1 },
  flood: { ...Z, winGlow: 1, motes: 1.1, haze: 0.45, strip: 1, flood: 1, lamp: 0.5 }, // (QA fix B12) haze halved (no milky veil)
  brain: { ...Z, motes: 0.8, haze: 0.75, eyes: 1, bulb: 1, footlights: 1 },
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
  private fxs: [Place, PlaceFx][] = [["home", new RoomFx()], ["brain", new BrainFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
