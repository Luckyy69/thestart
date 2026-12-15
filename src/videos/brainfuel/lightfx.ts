// OWNER: agent a (sets + looks). Light you can SEE, built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic; every
// colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP; NO HARD EDGES: every glow / haze / pool fades out
// softly at its borders (no hard light-shaft lines: every earlier QA); NO dark halo / disc round any head; NO haze veil over a face, the
// labels ("2%", "20%", "MON".., "$$$$", "THINK", the ENERGY readout, "+1%", "ON", "NEVER UNPLUGS") or the FOLLOW sign):
//   LIVING (1, 3; lightfx_place RoomFx):
//     "golden" (= THE LOOP): THE LOW SUN through the big window: a warm feathered pool + long soft window-shaped light patches across the sofa
//       + the rug, warm haze + golden motes, a soft halo round the window's sun disc.
//     THE TURN (284-320, the cause on the still C1turn): the patches slide UP the wall + fade as the sun sinks below the sill (story sunAt);
//       ON 314 THE FLOOR LAMP CLICKS ON (lampAt.on with its overshoot): its warm shade glow + a warm feathered pool over the side table + the
//       sofa arm; 318-326 THE PHONE SCREEN's cool BLUE GLOW on BEAN's face + hands (scrollAt.screen; a soft round glow from the phone, never a
//       beam, never over his eyes as a veil).
//     "lamp": the lamp's warm key + the phone's blue glow, the blue-hour window (a faint cool wash on the window wall), slow motes (cyc()
//       phases, equal at 0 and 787).
//     THE NEXT MORNING (752-772; fkAt follows LOOK_RAMPS): the lamp clicks OFF 758 (its glow fades over 6 frames), the sun's patches slide
//       back down into frame 0's spots (a quick soft sweep, no flicker).
//   CTRL (2; lightfx_place BrainFx = the control room placeholder): ALWAYS ON: the monitor wall's soft cyan screen-glow (a feathered wash on
//     the console + Brainy's back), each monitor's little bloom, the warm wall-bulb glows (twinkle phase monitorsAt), the "ON" sign's pink
//     neon bloom (monitorsAt.sign, brightest 494-516), the dial's little MAX glint (thinkDialAt.max), the meter face glow.
// Never over the faces, the labels or the hook-text band (top 12-36 % in C1hook 0-75).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, Place, smooth } from "./story";
import { RoomFx, BrainFx } from "./lightfx_place";

export type FK = { haze: number; halo: number; rim: number; motes: number; beams: number; practicals: number; monitors: number; moon: number; sun: number; house: number; show: number; pools: number };
const Z: FK = { haze: 0, halo: 0, rim: 0, motes: 0, beams: 0, practicals: 0, monitors: 0, moon: 0, sun: 0, house: 0, show: 0, pools: 0 };
const FXK: Record<Look, FK> = {
  golden: { ...Z, haze: 1, halo: 1, rim: 1, motes: 0.9, practicals: 0, sun: 1, pools: 1 },
  lamp: { ...Z, haze: 0.4, halo: 0.6, motes: 0.5, practicals: 1, moon: 0.4, pools: 0.8 },
  ctrl: { ...Z, haze: 0.35, motes: 0.6, practicals: 1, monitors: 1, show: 1, pools: 1 },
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
  private fxs: [Place, PlaceFx][] = [["living", new RoomFx()], ["ctrl", new BrainFx()]];
  constructor() { for (const [, fx] of this.fxs) this.root.add(fx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    for (const [p, fx] of this.fxs) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
