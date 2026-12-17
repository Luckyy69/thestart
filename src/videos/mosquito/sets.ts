// OWNER: agent a (sets + looks). "Mosquito": every place's SHELL + dressing:
//   YARD sets_yard.ts  THE BACKYARD (shots 1 golden = THE LOOP, 3 golden -> dusk, 4 dusk -> golden): the lawn, the picket fence + hedges, THE
//                      TREE + THE PAPER LANTERN, the house corner, THE FESTOON of round garden bulbs (lanternAt), the rolling hills + THE
//                      SUN DISC (drawn by sets_yard on sunAt: it sinks behind the crest 486-506, back up 820-846; world's sprite stays off).
//   LAB  sets_lab.ts   THE LAB (2): the closed cosy lab shell: checker floor, mint walls, ceiling + round paper lamp, flask shelves, THE ROUND
//                      LAB WINDOW with its painted golden view + THE SUN DISC.
// Each place lights itself with the world rig (looks.ts). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, YARD, LAB, V3, Place } from "./story";
import { YardShell } from "./sets_yard";
import { LabShell } from "./sets_lab";
import { getInputProps } from "remotion";
export { YARDD, LABD, worldSun, rigAt, duskAt, inWatermark, inWatermarkLab, inWatermarkOf } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { yard: YARD, lab: LAB };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["yard", new YardShell()], ["lab", new LabShell()]];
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
