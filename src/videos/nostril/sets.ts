// OWNER: agent a (sets + looks). "Nose Shifts": every place's SHELL + dressing:
//   STREET sets_street.ts  THE STREET at golden hour (shots 1, 2, 6 THE PEAK "meme", 11): pavement, kerb, cobbles, house fronts, the TREE
//   HQ     sets_hq.ts      NOSE HQ (shots 3, 4, 5, 7 THE TURN, 8 the smell lab): the pink engine room, the front wall + the two arched TUNNEL
//                          GATES running out to the sunny nostril openings (body owns the machines; props the boards + hammocks)
//   BED    sets_bed.ts     THE BEDROOM at night (shot 9): walls, floor, the window + the moon, the night sky outside
//   TILT   sets_hq.ts      THE TILTED NOSE HQ (shot 10): the SAME HqShell built a second time in a group rolled +90 deg (sets_layout TILTD)
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as deja / shower / hangry). Layout: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, STREET, HQ, BED, TILT, V3, Place } from "./story";
import { StreetShell } from "./sets_street";
import { HqShell } from "./sets_hq";
import { BedShell } from "./sets_bed";
import { getInputProps } from "remotion";
export { STREETD, HQD, BEDD, TILTD, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { street: STREET, hq: HQ, bed: BED, tilt: TILT };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private street = new StreetShell(); private hq = new HqShell(); private bed = new BedShell(); private tilt = new HqShell(true);
  constructor() {
    // the TILT shell places itself (root at TILT; its room group at TILTD.shellPos rolled TILTD.roll: story tiltPt (x, y, z) -> (1.1 - y, x + 4, z))
    this.root.add(this.street.root, this.hq.root, this.bed.root, this.tilt.root);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number) => void }][] = [["street", this.street], ["hq", this.hq], ["bed", this.bed], ["tilt", this.tilt]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f); }
  }
}
