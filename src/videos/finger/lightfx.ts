// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   DESK (shots 1-2, 6, 7, 10; lightfx_place DeskFx):
//     sun (1-2): THE LOW MORNING SUN through the window behind-left: long golden window-shaped shafts across the table + floor toward the
//       camera, slow dust motes in them, a soft warm haze (guarded off BEAN: never over his face or his raised hand).
//     lamp (6, 10) + meme (7): the DESK LAMP (props lampOn + LAMPHEAD_L): a warm cone down onto the table + a round warm POOL round the hand
//       (THE TRICK reads in it: the "spotlight" echo of the theatre), a faint red dusk sliver from the window, cool blue haze in the room.
//   THEATRE (shots 3-5, 8-9; TheatreFx):
//     stage (3-4, 5 until 469): the FOOTLIGHTS' warm up-glow on the puppets' fronts + the backdrop (body: stageAt.foot), the low warm
//       FLOOD from the stage-left wings as long shafts across the deck, motes, a warm haze; cool blue in the house + the flies.
//     THE TURN (5: the LOOK ramp 469-481 + stageAt.spot / aim): the footlight glow dies WITH stageAt.foot (never a pop), THE SPOTLIGHT
//       BANGS ON from SPOT_L (frame-PAIR flicker 469-473 on stageAt.spot): a hard-edged warm-white CONE in the haze down onto the stage, its
//       pool swinging from the stage centre onto the RING puppet (aim 471-479); motes sparkle in the beam; the house drops to blue-violet.
//       The CAUSE (the stagehand's lever + the fixture) is in the same still frame (C5turn).
//     spot (8-9): the same beam, steady, on the ring puppet; a cool rim on the bridge; faint haze.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// BUILT: DeskFx / TheatreFx in lightfx_place.ts (the spot POOL itself is the sun through TheatreFx's GOBO; see there).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { DeskFx, TheatreFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; lamp: number; foot: number; flood: number; spot: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, lamp: 0, foot: 0, flood: 0, spot: 0 };
const FXK: Record<Look, FK> = {
  sun: { ...Z, sun: 1, motes: 0.8, haze: 0.5 },
  lamp: { ...Z, lamp: 1, motes: 0.3, haze: 0.35 },
  meme: { ...Z, lamp: 1, motes: 0.3, haze: 0.3 },
  stage: { ...Z, foot: 1, flood: 1, motes: 0.6, haze: 0.5 },
  spot: { ...Z, spot: 1, motes: 0.8, haze: 0.6 },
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
  private deskFx = new DeskFx(); private theatreFx = new TheatreFx();
  constructor() { this.root.add(this.deskFx.root, this.theatreFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, DeskFx | TheatreFx][] = [["desk", this.deskFx], ["theatre", this.theatreFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
