// OWNER: agent a (sets + looks). "Baby Memory": every place's SHELL + dressing:
//   GARDEN   sets_garden.ts   THE GARDEN (shots 1 the hook + the shrug row, 5 THE MEME + FOLLOW = THE LOOP): the golden-hour back garden
//                             (lawn, flower border, hedge, shed, apple tree, far trees + hills under the low sun) (LEAD PLACEHOLDER).
//   LANE     sets_lane.ts     MEMORY LANE (2: the winding gravel path + lavender edges receding to far trees + hills; the signposts are
//                             body's, the fog lightfx's) (LEAD PLACEHOLDER).
//   NURSERY  sets_nursery.ts  THE NURSERY (3: the closed sunny room: floor, walls, ceiling, the star frieze, the WINDOW + its garden view +
//                             the low sun painted outside) (LEAD PLACEHOLDER).
//   LIBRARY  sets_library.ts  THE MEMORY LIBRARY (4: the closed round room: floor + rug, lilac walls, the star DOME, the three shelf
//                             CARCASSES (the items on them are body's)) (LEAD PLACEHOLDER).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, GARDEN, LANE, NURSERY, LIBRARY, V3, Place } from "./story";
import { GardenShell } from "./sets_garden";
import { LaneShell } from "./sets_lane";
import { NurseryShell } from "./sets_nursery";
import { LibraryShell } from "./sets_library";
import { getInputProps } from "remotion";
export { GARDEND, LANED, NURSERYD, LIBRARYD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { garden: GARDEN, lane: LANE, nursery: NURSERY, library: LIBRARY };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["garden", new GardenShell()], ["lane", new LaneShell()], ["nursery", new NurseryShell()], ["library", new LibraryShell()]];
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
