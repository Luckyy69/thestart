// OWNER: agent a (sets + looks). "Human Ruler": every place's SHELL + dressing:
//   HOME   sets_garden.ts  THE BACK GARDEN (shots 1 hook "gold", 2 workbench "gold", 3 fence "gold", 4 turn "gold" -> "dusk" 595-625 (THE
//                          SUN SINKS BEHIND THE HILL: the turn's visible cause), 6 peak "meme" (dusk), 7 follow "gold" = THE LOOP back to
//                          frame 0): the lawn, the hook spot (hedge, deckchair), the workbench spot (shed, bench, crate), the fence spot
//                          (plank fence + painted HEIGHT CHART), the far round HILL the sun sets behind, trees, flower beds, a sky.
//   CHEST  sets_chest.ts   THE HEART ROOM (5 "heart"): inside BEAN's chest: the brass PORTHOLE seen from inside (the portal's inn face), a
//                          cosy warm-red room with rib ARCHES, the heart's little stage, the back wall (the beat counter + pipes are body's).
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, HOME, CHEST, V3, Place } from "./story";
import { GardenShell } from "./sets_garden";
import { ChestShell } from "./sets_chest";
import { getInputProps } from "remotion";
export { GARDEND, CHESTD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { home: HOME, chest: CHEST };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["home", new GardenShell()], ["chest", new ChestShell()]];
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
