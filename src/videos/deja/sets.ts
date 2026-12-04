// OWNER: agent a (sets + looks). "Deja Vu": every place's SHELL + dressing:
//   STREET sets_street.ts  the STREET CORNER (shots 1, 4 THE PEAK "meme", 9 "dusk"): the corner building (a little shop, an awning, flower
//                          boxes: no words), the pavement, the cross street the low sun pours out of, the houses across, a lamp post
//   HQ     sets_hq.ts      BRAIN HQ (shots 2, 3, 5): the console zone, the archive doorway + the corridor behind it, the memory archive
//                          (the cabinet run is body's), the pink brain-fold ceiling, its own light rig
//   LAB    sets_lab.ts     the scanner LAB (shots 6, 7: THE TURN): white-tiled walls, the window in the screen-left wall (the blinds are
//                          body's), the floor, the back wall around the scan screen (body's), its own light rig (lab -> scan)
//   FRONT  sets_front.ts   the FACT-CHECK office at the front of Brain HQ (shot 8): the glowing FRONTAL PANELS (brain folds behind frosted
//                          glass, hot orange), the office walls, the floor
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as nose / chili / hangry / shower). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, STREET, HQ, LAB, FRONT, V3, Place } from "./story";
import { StreetShell } from "./sets_street";
import { HqShell } from "./sets_hq";
import { LabShell } from "./sets_lab";
import { FrontShell } from "./sets_front";
import { getInputProps } from "remotion";
export { STREETD, HQD, LABD, FRONTD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { street: STREET, hq: HQ, lab: LAB, front: FRONT };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private street = new StreetShell(); private hq = new HqShell(); private lab = new LabShell(); private front = new FrontShell();
  constructor() { this.root.add(this.street.root, this.hq.root, this.lab.root, this.front.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number) => void }][] = [["street", this.street], ["hq", this.hq], ["lab", this.lab], ["front", this.front]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f); }
  }
}
