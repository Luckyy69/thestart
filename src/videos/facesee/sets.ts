// OWNER: agent a (sets + looks). "Facesee": THE HOME KITCHEN AT SUNRISE (one place, every shot):
//   KITCHEN  sets_kitchen.ts  THE KITCHEN (1 + 2 sunrise (frame 0 = THE LOOP), 3 sunrise -> lamp (208-226), 4 lamp -> sunrise (640-662)): the
//                             floor, the back wall + tiled backsplash, the left wall, the ceiling, the rounded counter + cabinets (round
//                             knobs), the upper cabinets, THE ROUND WINDOW + sill, the round CLOCK, THE LAMP dome (glows on at 210), THE
//                             SWITCH on the door jamb, the hall beyond; OUTSIDE through the window: the street, THE CAR (its headlight +
//                             grille face), THE HOUSE across the street (its window + door face), round trees, THE SUNRISE DISC (slips
//                             behind the house 204-228, back 640-662). The toaster / toast / plate / outlet / washer are props'.
// It lights itself with the world rig (looks.ts). Layout + contracts: sets_layout.ts.
import * as THREE from "three";
import { SHOTS, KITCHEN, V3, Place } from "./story";
import { KitchenShell } from "./sets_kitchen";
import { getInputProps } from "remotion";
export { KITCHEND, worldSun, rigAt, duskRigAt, inWatermark, inWatermarkOf } from "./sets_layout";

const ORIGIN: Record<Place, V3> = { kitchen: KITCHEN };
type Shell = { root: THREE.Group; update: (id: number, t: number, f: number, cam?: THREE.Camera) => void };
// ============================================================================ Sets (world calls update(id, t, f, cam))
export class Sets {
  root = new THREE.Group();
  private shells: [Place, Shell][] = [["kitchen", new KitchenShell()]];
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
