// OWNER: agent a (sets + looks). "Own Grey": every place's SHELL + dressing:
//   HOME  sets_home.ts  THE BEDROOM (shots 1 + 3 "dusk", 5 "dusk" -> "sun" 747-763 (THE TURN), 6 "sun", 7 "meme", 8 "dusk" = THE LOOP back
//                       to frame 0): the back wall + THE WINDOW + THE BLACKOUT CURTAINS (animated on curtainAt: the turn's light cause),
//                       the low sun + an evening garden beyond the glass, the bed, the nightstand + ONE warm lamp, wallpaper, rug, toys.
//   LIDS  sets_lids.ts  THE EYELID VIEW (2 "lids"): the concave fuzzy charcoal-GREY dome (an animated noise shader: NOT black), the warm
//                       pink lid rims + lash silhouettes framing the top + bottom.
//   EYE   sets_eye.ts   INSIDE THE EYE (4 "retina" -> "hq" 562-590): THE PUPIL GATE (the portal's inn face: BEAN's iris from inside),
//                       THE RETINA STADIUM bowl (the field floor, the stands' curved walls fading into dark violet), THE OPTIC CABLE's
//                       route (the cable itself + its glow are body's), BRAIN HQ's room (walls, a window, the console, the desk).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, LIDS, EYE, V3, Place } from "./story";
import { HomeShell } from "./sets_home";
import { LidsShell } from "./sets_lids";
import { EyeShell } from "./sets_eye";
import { getInputProps } from "remotion";
export { HOMED, LIDSD, EYED, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, lids: LIDS, eye: EYE };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new HomeShell()], ["lids", new LidsShell()], ["eye", new EyeShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
