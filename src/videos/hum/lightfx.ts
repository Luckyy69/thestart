// OWNER: agent a (sets + looks). Light you can SEE, all built from lightfx_kit.ts (NOINK, transparent, depthWrite false, deterministic;
// every colour holds >= 4 frames, never a strobe; faces + text guarded; backgrounds stay SHARP):
//   HOME (shots 1-3, 8, 9; lightfx_place HomeFx):
//     sun (1-3, 9): THE LOW GOLDEN SUN over the town: warm haze layers over the roofs (depth), long soft sun bars across the deck between
//       the rail posts, slow dust motes glinting near BEAN (never over his face), a warm glow round the sun disc, a soft rim on the
//       laundry. FRAME 0: the sky behind BEAN's head glows clean so the dark NOTES read. THE PAUSE (128-188): the light is STILL (motes may
//       drift slowly; nothing pulses). THE LOOP: every layer a pure function of (f mod 936), IDENTICAL at 935 -> 0 (periods divide 936).
//     meme (8): the same balcony, a touch cooler + punchier; NO haze over BEAN's face (the close-up), a soft cool rim behind his head.
//   HEAD (shots 4-7; HeadFx):
//     head (4, 5 until 542): THE EYE-WINDOW SHAFT: a warm low-sun beam from EYE_WIN_L across the cut-away rooms (it lands on the throat
//       stairs + the voice-box stage: the singer in a soft pool of light), floaty motes in it, blue-violet haze in the throat + basement,
//       a faint warm glow round the nostril exits where the notes leave (4: 279-365).
//     THE TURN (5: the LOOK ramp 542-554 + turnAt.sun / shutters): TWO HOT GOLDEN SHAFTS burst in through the bridge windows as the
//       shutters fly open (they GROW with turnAt.shutters: never a pop), dust motes swirling in them (a little puff of dust off the
//       shutters at 542-548), long shadows of the nose bean + the mic stand; the ON AIR lamp's red glow (turnAt.onAir: a soft halo, steady).
//     onair (6-7): the shafts steady, the outside sky hotter; a warm glow on the letters as they exit into the sun; the nostril exits'
//       glow. NOTHING over a face, over the letters' glyphs or over the cork (7).
// Strengths follow the LOOK ramps exactly (fkAt: same chained logic as world.ts lookAt).
// LEAD PLACEHOLDER: the place classes are empty (lightfx_place.ts).
import * as THREE from "three";
import { LookDef } from "./looks";
import { SHOTS, XFADE, LOOK_RAMPS, Look, smooth } from "./story";
import { HomeFx, HeadFx } from "./lightfx_place";

export type FK = { sun: number; motes: number; haze: number; eyeShaft: number; noseShaft: number; onAir: number; glow: number };
const Z: FK = { sun: 0, motes: 0, haze: 0, eyeShaft: 0, noseShaft: 0, onAir: 0, glow: 0 };
const FXK: Record<Look, FK> = {
  sun: { ...Z, sun: 1, motes: 0.8, haze: 0.5 },
  meme: { ...Z, sun: 0.7, motes: 0.3, haze: 0.3 },
  head: { ...Z, eyeShaft: 1, motes: 0.6, haze: 0.5, glow: 0.4 },
  onair: { ...Z, eyeShaft: 1, noseShaft: 1, onAir: 1, motes: 0.9, haze: 0.5, glow: 1 },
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
  private homeFx = new HomeFx(); private headFx = new HeadFx();
  constructor() { this.root.add(this.homeFx.root, this.headFx.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef) {
    const place = SHOTS[id - 1].place, K = fkAt(id, f);
    const all: [string, HomeFx | HeadFx][] = [["home", this.homeFx], ["head", this.headFx]];
    for (const [p, fx] of all) { if (p === place) fx.update(id, t, f, cam, sunDir, look, K); else fx.hide(); }
    this.root.visible = !DEBUG_OFF;
  }
}
