// OWNER: agent a (sets + looks). "Invisible Nose": every place's SHELL + dressing:
//   PARK sets_park.ts   the storybook city PARK: golden late afternoon (shots 1, 2, 4) + blue dusk (shot 8): the path, lawns,
//                       the duck pond, the big tree, flower beds, benches, distant rooftops; the low sun across the path
//   HQ   sets_hq.ts     BRAIN HQ: the VISION DEPT. EDITING SUITE shell (shots 3, 5, 7): the front wall that holds interior's
//                       three round screens, cutting-room dressing; rigs hq / alert / night
//   BATH sets_bath.ts   BEAN's small BATHROOM at blue dawn (shot 6): tiles, the frosted window, the shower curtain, the door,
//                       the ONE warm low lamp; NO wall on the mirror side (the camera is the mirror)
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as yawn). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, PARK, HQ, BATH, V3, Place } from "./story";
import { ParkShell } from "./sets_park";
import { HqShell } from "./sets_hq";
import { BathShell } from "./sets_bath";
import { getInputProps } from "remotion";
export { PARKD, HQD, BATHD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { park: PARK, hq: HQ, bath: BATH };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private park = new ParkShell(); private hq = new HqShell(); private bath = new BathShell();
  constructor() { this.root.add(this.park.root, this.hq.root, this.bath.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    this.park.root.visible = place === "park"; this.hq.root.visible = place === "hq"; this.bath.root.visible = place === "bath";
    if (this.park.root.visible) this.park.update(id, t, f);
    if (this.hq.root.visible) this.hq.update(id, t, f);
    if (this.bath.root.visible) this.bath.update(id, t, f);
  }
}
