// OWNER: agent a (sets + looks). "Brainwash": every place's SHELL + dressing:
//   BEDROOM sets_room.ts  THE BEDROOM (shots 1 dusk = THE LOOP, 4 night, 5 morning): the closed cosy generic bedroom: walls, floor + rug,
//                         ceiling, THE WINDOW (frame, sill, curtains, the sky + far rooftops; THE DUSK SUN / THE MOON / THE MORNING SUN discs
//                         painted IN it: story sunAt).
//   BATH    sets_bath.ts  THE BATH (2): Brainy's round tiled bathhouse: tiles, the dome, the warm wall lamps + the blue NIGHT-WASH lamps (on at
//                         244: story lampAt), THE OUTFLOW ARCH, the porthole (the tub, faucet head, duck, button are body's; the water + junk
//                         props').
//   CELLS   sets_cells.ts THE CELLS (3): the cell garden's closed soft dome + backdrop (the cells + the stream are body's / props').
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BEDROOM, BATH, CELLS, V3, Place } from "./story";
import { BedroomShell } from "./sets_room";
import { BathShell } from "./sets_bath";
import { CellsShell } from "./sets_cells";
import { getInputProps } from "remotion";
export { BEDD, BATHD, CELLSD, worldSun, rigAt, inWatermark, inWatermarkBath, inWatermarkCells } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { bedroom: BEDROOM, bath: BATH, cells: CELLS };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["bedroom", new BedroomShell()], ["bath", new BathShell()], ["cells", new CellsShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll?]}}' (local to the shot's place; roll in rad); absent = the
    // story camera. NOTE: cast windows + fx follow the STORY camera, not dbg.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]);
      if (dbg.length >= 8) cam.rotateZ(dbg[7]);
      cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
