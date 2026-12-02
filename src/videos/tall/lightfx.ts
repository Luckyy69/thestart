// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false,
// deterministic; every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   ROOM (shots 1, 3, 4, 6; lightfx_place RoomFx): dawn: the low sunrise SHAFTS through the open window (dusty, raking across the
//     bed, the floor and up the chart), floating dust MOTES in them, warm window-shaped pools; the TIMELAPSE (markAt.clock
//     126-150): the pools SWEEP across the floor + up the walls and fade to evening as the sky outside goes blue (never a
//     strobe: one smooth sweep); eve: a warm bedside-lamp pool; peak: the pop-art rim + radiating glow behind BEAN's head;
//     night: the cold blue MOONBEAM through the window across the bed (barred by the casements), a faint moon halo, a warm
//     nightlight pool, glow-star twinkle; morning: the dawn shafts over the garden + into the room, mist over the lawn.
//   SPINE (shot 2; SpineFx): the warm amber glow from screen-left across the tower, haze in the cavern, soft caustic ripples
//     through the jelly cushions (cushAt.fill), a cool rim on the vertebrae; the droplets glint (cushAt.leak).
//   SPACE (shot 5; SpaceFx): the HARD sun glint at the porthole (a lens star, never over a face), the blue EARTHSHINE wash on
//     the panels, a cold rim on the astronaut (behind, never across his face), tiny floating dust motes.
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { RoomFx, SpineFx, SpaceFx } from "./lightfx_place";

export type FK = { shafts: number; motes: number; sweep: number; lamp: number; rim: number; peak: number; moon: number; glow: number; earth: number; haze: number };
const Z: FK = { shafts: 0, motes: 0, sweep: 0, lamp: 0, rim: 0, peak: 0, moon: 0, glow: 0, earth: 0, haze: 0 };
const FXK: Record<Look, FK> = {
  dawn: { ...Z, shafts: 1, motes: 0.9, rim: 0.7, haze: 0.6 },
  eve: { ...Z, shafts: 0.15, motes: 0.3, sweep: 1, lamp: 1, rim: 0.4, haze: 0.5 },
  spine: { ...Z, glow: 1, rim: 0.6, haze: 0.7 },
  peak: { ...Z, rim: 0.4, peak: 1 },
  night: { ...Z, moon: 1, motes: 0.5, haze: 0.5 },
  space: { ...Z, earth: 1, rim: 1, motes: 0.3 },
  morning: { ...Z, shafts: 1, motes: 0.8, rim: 0.7, haze: 0.8 },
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
  private roomFx = new RoomFx(); private spineFx = new SpineFx(); private spaceFx = new SpaceFx();
  constructor() { this.root.add(this.roomFx.root, this.spineFx.root, this.spaceFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    if (place === "room") this.roomFx.update(id, t, f, cam, sunDir, look, K); else this.roomFx.hide();
    if (place === "spine") this.spineFx.update(id, t, f, cam, sunDir, look, K); else this.spineFx.hide();
    if (place === "space") this.spaceFx.update(id, t, f, cam, sunDir, look, K); else this.spaceFx.hide();
    this.root.visible = !DEBUG_OFF;
  }
}
