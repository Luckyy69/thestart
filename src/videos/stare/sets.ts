// OWNER: agent a (sets + looks). "Someone Staring": every place's SHELL + dressing:
//   PLAZA  sets_plaza.ts  THE PLAZA (shots 1 the hook + the zap, 5 THE MEME + FOLLOW = THE LOOP) (LEAD PLACEHOLDER).
//   BRAIN  sets_brain.ts  GAZE HQ (2 + 4: the round security office inside his skull + THE VIEW out of his eye windows) (LEAD PLACEHOLDER).
//   LAB    sets_lab.ts    THE LAB (3) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, PLAZA, BRAIN, LAB, V3, Place } from "./story";
import { PlazaShell } from "./sets_plaza";
import { BrainShell } from "./sets_brain";
import { LabShell } from "./sets_lab";
import { getInputProps } from "remotion";
export { PLAZAD, BRAIND, LABD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { plaza: PLAZA, brain: BRAIN, lab: LAB };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["plaza", new PlazaShell()], ["brain", new BrainShell()], ["lab", new LabShell()]];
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
