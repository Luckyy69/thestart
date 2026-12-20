// OWNER: agent a (sets + looks). "Callname": THE BOARDWALK (one place, every shot):
//   BEACH  sets_beach.ts  THE BOARDWALK (1 + 2 golden (frame 0 = THE LOOP), 3 golden -> dusk (394-410), 4 dusk, 5 dusk -> golden (768-790)):
//                         the plank deck, the sand, THE SEA (round wave crests), THE KIOSK (round hut, scalloped awning) + THE LANTERN STRING
//                         (switch on 394-407), the round striped UMBRELLAS far out on the sand, soft round clouds + gull puffs, THE SUN DISC
//                         (touches the horizon 394-412, back up 768-788).
//   THE CROWD  sets_cn_crowd.ts  the generic cartoon beach-goers on the deck (CROWD) + their idle chatter bob (their speech puffs are fx's).
// It lights itself with the world rig (looks.ts). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, BEACH, V3, Place } from "./story";
import { BeachShell } from "./sets_beach";
import { CrowdShell } from "./sets_cn_crowd";
import { getInputProps } from "remotion";
export { BEACHD, worldSun, rigAt, duskRigAt, inWatermark, inWatermarkOf } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { beach: BEACH };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["beach", new BeachShell()], ["beach", new CrowdShell()]];
  constructor() { for (const [, s] of this.shells) this.root.add(s.root); }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov,roll?]}}' (local to the shot's place; roll in rad); absent = the
    // story camera. NOTE: cast windows + fx follow the STORY camera, not dbg.
    const dp = (getInputProps() as { dbg?: number[] | Record<string, number[]> }).dbg;
    const dbg = Array.isArray(dp) ? dp : dp ? dp[String(Math.round(f))] : undefined;
    if (dbg && dbg.length >= 7) {
      const o = ORIGIN[place];
      cam.position.set(o[0] + dbg[0], o[1] + dbg[1], o[2] + dbg[2]); cam.up.set(0, 1, 0); cam.lookAt(o[0] + dbg[3], o[1] + dbg[4], o[2] + dbg[5]);
      if (dbg.length >= 8) cam.rotateZ(dbg[7]);
      cam.fov = dbg[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    }
    for (const [p, s] of this.shells) { s.root.visible = p === place; if (s.root.visible) s.update(id, t, f, cam); }
  }
}
