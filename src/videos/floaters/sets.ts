// OWNER: agent a (sets + looks). "Jelly Ghosts": every place's SHELL + dressing:
//   HILL  sets_hill.ts   the grassy HILLSIDE crest + the valley vista (golden hour: shots 1, 3; clear blue noon: shots 4, 6)
//   EYE   sets_eye.ts    INSIDE BEAN'S EYE: the iris wall + pupil hole, the jelly DOME, the RETINA cinema screen (the projected
//                        picture, the fovea, the ghosts' shadows)                                      (shots 2, 5)
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as yawn). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HILL, EYE, V3 } from "./story";
import { HillShell } from "./sets_hill";
import { EyeShell } from "./sets_eye";
import { getInputProps } from "remotion";
export { HILLD, hillY, EYED, worldSun, rigAt } from "./sets_layout";

// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private hill = new HillShell();
  private eye = new EyeShell();
  constructor() {
    this.root.add(this.hill.root, this.eye.root);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o: V3 = place === "eye" ? EYE : HILL;
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.hill.root.visible = place === "hill";
    this.eye.root.visible = place === "eye";
    if (this.hill.root.visible) this.hill.update(id, t, f);
    if (this.eye.root.visible) this.eye.update(id, t, f);
  }
}
