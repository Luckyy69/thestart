// OWNER: agent a (sets + looks). "Fake Fire": every place's SHELL + dressing:
//   STREET sets_street.ts  the golden MARKET STREET (shots 1, 4 pop-art, 5): cobbles, market stalls with striped awnings, crates +
//                          baskets of chilies, strings of dried red chilies, shopfronts (NO names / logos), bunting; the low sun
//                          raking ACROSS the street from screen-left (long shadows)
//   MOUTH  sets_mouth.ts   INSIDE BEAN's MOUTH (shot 2): the giant LIPS GATE (portal 1 inn) set in a big outer face wall, the
//                          pink TONGUE LANDSCAPE (papillae, the midline groove), teeth cliffs, the ridged palate, the dark throat
//   HQ     sets_hq.ts      BRAIN HQ: the HEAT DESK shell (shot 3): the front wall that holds interior's round ALARM screen + props'
//                          FIRE sign; rigs hq / alarm
//   JUNGLE sets_jungle.ts  the JUNGLE RIDGE (shots 6, 7, 8): the hero CHILI BUSH (branches, leaves, the perch, its pepper crop),
//                          big jungle leaves, vines, ferns, the VALLEY of rolling hills below in layered blue haze
// Each place lights itself (world lights, or its OWN shader rig: sets_kit imat, as nose/yawn). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, STREET, MOUTH, HQ, JUNGLE, V3, Place } from "./story";
import { StreetShell } from "./sets_street";
import { MouthShell } from "./sets_mouth";
import { HqShell } from "./sets_hq";
import { JungleShell } from "./sets_jungle";
import { getInputProps } from "remotion";
export { STREETD, MOUTHD, HQD, JUNGLED, worldSun, rigAt } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { street: STREET, mouth: MOUTH, hq: HQ, jungle: JUNGLE };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private street = new StreetShell(); private mouth = new MouthShell(); private hq = new HqShell(); private jungle = new JungleShell();
  constructor() { this.root.add(this.street.root, this.mouth.root, this.hq.root, this.jungle.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"60":[px,py,pz,lx,ly,lz,fov]}}' (local to the shot's place); absent = the story camera
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;   // an array = every frame; an object = per frame
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]); cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    const shells: [Place, { root: THREE.Group; update: (id: number, t: number, f: number) => void }][] = [["street", this.street], ["mouth", this.mouth], ["hq", this.hq], ["jungle", this.jungle]];
    for (const [p, s] of shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f); }
  }
}
