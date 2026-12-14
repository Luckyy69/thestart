// OWNER: agent a (sets + looks). "Contagious Itch": every place's SHELL + dressing:
//   PARK   sets_park.ts   THE PARK (shots 1 the hook + the scratches, 2 THE DOMINO ROW, 4 THE MEME + FOLLOW = THE LOOP) (LEAD PLACEHOLDER).
//   BRAIN  sets_brain.ts  ITCH HQ (3: the round control room inside his skull) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, PARK, BRAIN, V3, Place } from "./story";
import { ParkShell } from "./sets_park";
import { BrainShell } from "./sets_brain";
import { getInputProps } from "remotion";
export { PARKD, BRAIND, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { park: PARK, brain: BRAIN };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["park", new ParkShell()], ["brain", new BrainShell()]];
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
