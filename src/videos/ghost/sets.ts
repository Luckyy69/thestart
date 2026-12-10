// OWNER: agent a (sets + looks). "Ghost Colours": every place's SHELL + dressing:
//   HOME    sets_garden.ts  THE BACK GARDEN (shots 1 hook + THE STARE "gold", 8 follow "gold" = THE LOOP back to frame 0): INHERITED from the
//                           twonose FINAL. Adapt: THE STARE PORTRAIT's background (C1stare: a calm, smooth, saturated warm gold sky + the hedge
//                           top behind his shoulders: nothing busy, no sun disc, no bird, no tree or roof behind his head: every edge there
//                           ghosts on the white); 1129 is PRIME: every idle gag (the robin, butterflies) must be EQUAL at 0 and 1129 (still at
//                           both ends) and invisible in C1stare.
//   EYE     sets_eye.ts     THE SENSOR ROOM inside the eye (3 "eye", 4 "eye" -> "flood" 860-878: the EYELID SHUTTER snaps open, the golden
//                           sunbeam floods in = the turn's visible cause) (LEAD PLACEHOLDER).
//   DEN     sets_den.ts     THE DEN at dusk (5 "den", 6 "meme"): sofa, window, table lamp, coffee table, the phone stand (LEAD PLACEHOLDER).
//   STUDIO  sets_studio.ts  THE STUDIO inside the brain (7 "studio"): the attic, the round window, the lamp, the easel (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, EYE, DEN, STUDIO, V3, Place } from "./story";
import { GardenShell } from "./sets_garden";
import { EyeShell } from "./sets_eye";
import { DenShell } from "./sets_den";
import { StudioShell } from "./sets_studio";
import { getInputProps } from "remotion";
export { GARDEND, EYED, DEND, STUDIOD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, eye: EYE, den: DEN, studio: STUDIO };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new GardenShell()], ["eye", new EyeShell()], ["den", new DenShell()], ["studio", new StudioShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera.
    // NOTE: THE STARE + THE REVEAL draw shot 1 at the FROZEN frame 110, so a dbg camera for them is keyed "110".
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
