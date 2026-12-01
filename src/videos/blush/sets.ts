// OWNER: agent a (sets + looks). "Red Alert": every place's SHELL + dressing:
//   HALL  sets_hall.ts   the golden-hour SCHOOL HALL: the talent-show stage (curtains, proscenium, backdrop, footlights), the
//                        rows of chairs, the tall windows down the right wall                          (shots 1, 4, 5)
//   STUDY sets_study.ts  the Victorian naturalist's golden study (shelves, specimen jars, globe, window)  (shot 2)
//   HEAD  sets_head.ts   INSIDE BEAN'S HEAD: the Brain HQ room (+ its porthole front panel), the skull band + the shaft, the
//                        CHEEK ROOM shell                                                               (shot 3)
//   CORR  sets_corr.ts   the blue after-school CORRIDOR at dusk (lockers, doors, the far sunset window)   (shot 6)
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as yawn). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HALL, STUDY, HEAD, CORR, V3, Place } from "./story";
import { HallShell } from "./sets_hall";
import { StudyShell } from "./sets_study";
import { HeadShell } from "./sets_head";
import { CorrShell } from "./sets_corr";
import { getInputProps } from "remotion";
export { HALLD, STUDYD, HEADD, CORRD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { hall: HALL, study: STUDY, head: HEAD, corr: CORR };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private hall = new HallShell(); private study = new StudyShell(); private head = new HeadShell(); private corr = new CorrShell();
  constructor() { this.root.add(this.hall.root, this.study.root, this.head.root, this.corr.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.hall.root.visible = place === "hall"; this.study.root.visible = place === "study"; this.head.root.visible = place === "head"; this.corr.root.visible = place === "corr";
    if (this.hall.root.visible) this.hall.update(id, t, f);
    if (this.study.root.visible) this.study.update(id, t, f);
    if (this.head.root.visible) this.head.update(id, t, f);
    if (this.corr.root.visible) this.corr.update(id, t, f);
  }
}
