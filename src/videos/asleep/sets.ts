// OWNER: sets agent. "Off and On Again": the golden-hour LIVING ROOM (shots 1, 3, 5; at the PEAK under pop-art light, at
// DUSK in the button, lights OFF 1023-1031, warm HOME light after; sets_room.ts) and the IT HELP DESK room inside the
// nerve (shot 4; sets_it.ts). Layout: story.ts header. ROOM = (0,0,0), IT = (3000,0,0). The contract positions live in
// sets_layout.ts (no import cycle) and are re-exported here: cast.ts, props.ts, fx.ts, lightfx.ts and the cameras import
// them from "./sets".
// Each place lights itself with its OWN shader rig (sets_kit.ts imat, technique onion/sets_kitchen.ts): the frozen world
// sun of the shot (looks.ts sunAz / sunEl, the same formula as world.shotSun) reaches the living room only through the
// window aperture and reads the world shadow map there (the real blind slats cut it into stripes); the IT room has no
// sun (monitor, lamp and cable light). Rigs per look, blended through LOOK_RAMPS exactly like world.lookAt. Textures:
// sets_tex.ts.
import * as THREE from "three";
import { SHOTS, ROOM, IT, V3 } from "./story";
import { LivingRoom } from "./sets_room";
import { ItRoom } from "./sets_it";
export { ROOMD, SOFA, RUG, type Win, WINDOWS, BLINDS, LAMP_AT, TV_STAND_AT, ITD, IT_CABLE, DESK_IT, RACKS, WALL_CLEAR } from "./sets_layout";

// ============================================================================ Sets (world calls update(id, t, f, cam))
const DEBUG_CAM = false as boolean; // sets-only framing check (OFF for the real render)
/** per shot: [px, py, pz, lx, ly, lz, fov] (local to the shot's place) */
const DEBUG_VIEW: Record<number, number[]> = { 1: [0.1, 1.15, 3.2, -0.05, 1.0, -1.5, 62], 3: [0.0, 1.0, 1.4, -0.1, 0.95, -1.5, 56], 4: [0.3, 1.3, 3.0, 0.3, 1.2, -1.2, 66], 5: [0.25, 0.95, 2.0, 0.2, 0.9, -1.5, 56] };
export class Sets {
  root = new THREE.Group();
  private room = new LivingRoom();
  private it = new ItRoom();
  constructor() { this.root.add(this.room.root, this.it.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    if (DEBUG_CAM && DEBUG_VIEW[id]) {
      const o: V3 = place === "it" ? IT : ROOM, d = DEBUG_VIEW[id];
      cam.position.set(o[0] + d[0], o[1] + d[1], o[2] + d[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + d[3], o[1] + d[4], o[2] + d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.room.root.visible = place === "room";
    this.it.root.visible = place === "it";
    if (this.room.root.visible) this.room.update(id, t, f);
    if (this.it.root.visible) this.it.update(id, t, f);
  }
}
