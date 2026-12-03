// OWNER: agent a (sets + looks). "Shower Star": every place's SHELL + dressing:
//   BATH   sets_bath.ts    BEAN's tiny BATHROOM (shots 1-4 one camera, 6 THE PEAK "diva"): the tiled tub ALCOVE (big glossy tiles,
//                          the bathtub, the frosted window), the room (floor tiles, walls, ceiling, the door), steam-soft
//   HALL   sets_hall.ts    the plain HALLWAY outside it (shot 5 "hall"): wallpaper, the closed bathroom door, picture frames, a rug
//   STUDIO sets_studio.ts  the MOODY RECORDING STUDIO (shots 7, 8: THE TURN): foam + wood walls, the booth wall + the booth (tiled
//                          like a shower inside), the warm floor lamp, plants
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as nose/yawn/chili/hangry). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BATH, STUDIO, HALL, V3, Place } from "./story";
import { BathShell } from "./sets_bath";
import { HallShell } from "./sets_hall";
import { StudioShell } from "./sets_studio";
import { getInputProps } from "remotion";
export { BATHD, HALLD, STUDIOD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { bath: BATH, studio: STUDIO, hall: HALL };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private bath = new BathShell(); private hall = new HallShell(); private studio = new StudioShell();
  constructor() { this.root.add(this.bath.root, this.hall.root, this.studio.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number) => void }][] = [["bath", this.bath], ["hall", this.hall], ["studio", this.studio]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f); }
  }
}
