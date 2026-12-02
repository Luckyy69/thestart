// OWNER: agent a (sets + looks). "Morning Giant": every place's SHELL + dressing:
//   ROOM  sets_room.ts   BEAN's BEDROOM (sunrise -> evening -> night -> dawn) + the back GARDEN seen through its big open window
//                        (lawn, the paddling pool's surroundings, fence, tree, washing line, rooftops, sky, the MOON at night)
//                                                                                                  (shots 1, 3, 4, 6)
//   SPINE sets_spine.ts  the warm fleshy CAVERN inside BEAN's back round the spine tower (rib arches, back-muscle curtains,
//                        the pelvis floor; the TOWER itself is interior's body.ts)                    (shot 2)
//   SPACE sets_space.ts  the GENERIC SPACE STATION module (padded panels, handrails, cables, the round PORTHOLE) + Earth, the
//                        low hard sun on its limb, stars                                                (shot 5)
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as asleep/headrush sets_room). Layout +
// contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, ROOM, SPINE, SPACE, V3, Place } from "./story";
import { RoomShell } from "./sets_room";
import { SpineShell } from "./sets_spine";
import { SpaceShell } from "./sets_space";
import { getInputProps } from "remotion";
export { ROOMD, SPINED, SPACED, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { room: ROOM, spine: SPINE, space: SPACE };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private room = new RoomShell(); private spine = new SpineShell(); private space = new SpaceShell();
  constructor() { this.root.add(this.room.root, this.spine.root, this.space.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.room.root.visible = place === "room"; this.spine.root.visible = place === "spine"; this.space.root.visible = place === "space";
    if (this.room.root.visible) this.room.update(id, t, f);
    if (this.spine.root.visible) this.spine.update(id, t, f);
    if (this.space.root.visible) this.space.update(id, t, f, cam);
  }
}
