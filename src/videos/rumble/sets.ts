// OWNER: agent a (sets + looks). "Muscle Rumble": every place's SHELL + dressing:
//   HOME    sets_garden.ts  THE BACK GARDEN (shots 1 hook + try-it + rumble "gold", 7 follow "gold" = THE LOOP back to frame 0): INHERITED from
//                           the ghost FINAL (the calm golden haze + soft clouds + the calm hedge behind BEAN). Adapt: THE PAUSE (197-309) is a
//                           LOW-MOTION frame (no idle gag may move in C1demo 197-309); 1147 = 31 x 37: every idle gag is still at 0 and 1147
//                           (or loops on a period of 31 / 37 frames); the butterfly + robin windows are retimed to rumble (lead first pass).
//   ARM     sets_arm.ts     THE MUSCLE HALL inside the forearm (2 "arm") (LEAD PLACEHOLDER).
//   LAB     sets_lab.ts     THE HUM LAB (3 "lab") (LEAD PLACEHOLDER).
//   EAR     sets_ear.ts     THE EAR CANAL cutaway (4 "ear") (LEAD PLACEHOLDER).
//   STAGE   sets_stage.ts   THE STAGE (5 "dark" -> "stage" 771-792 -> "hush" 925-950; 6 "rock"): the theatre, THE CURTAIN (rises 776-800: the
//                           turn's visible cause together with the spotlights), the truss + spotlight housings, the amp stack (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, ARM, LAB, EAR, STAGE, V3, Place } from "./story";
import { GardenShell } from "./sets_garden";
import { ArmShell } from "./sets_arm";
import { LabShell } from "./sets_lab";
import { EarShell } from "./sets_ear";
import { StageShell } from "./sets_stage";
import { getInputProps } from "remotion";
export { GARDEND, ARMD, LABD, EARD, STAGED, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, arm: ARM, lab: LAB, ear: EAR, stage: STAGE };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new GardenShell()], ["arm", new ArmShell()], ["lab", new LabShell()], ["ear", new EarShell()], ["stage", new StageShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
