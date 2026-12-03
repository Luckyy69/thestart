// OWNER: agent b (interior). BRAIN HQ's MACHINERY (shots 2-4, local to HQ; shell = sets HQD; ONE timeline: every part is a
// function of the GLOBAL time, so nothing changes across the seamless boundaries 153 / 215):
//   body_tank.ts   THE SUGAR TANK (glass, brass, ~530 sugar cubes in glowing golden syrup: drains on hqAt.sugar with a
//                  whirlpool + glug bubbles) + its BLOOD SUGAR DIAL (PORTAL 1's INN FACE: the shared body_dial DialUnit "sugar",
//                  the SAME drawing / ring / glass as the café meter, needle hqAt.dial) + THE CONVEYOR (CONV_A -> CONV_B).
//   body_stress.ts THE STRESS SHELF (a big "STRESS" sign, four bottles that tip + pour into a brass trough) + THE PIPES (glass +
//                  copper along PIPE_K: the orange hormone front runs on hqAt.flow, out through the screen-left wall).
//   body_dial.ts   the dial unit shared with props' HANGRY-METER (portal 1's two faces).
import * as THREE from "three";
import { SHOTS, HQ, V3, TANK_L, TDIAL_L, CONV_A, CONV_B, SHELF_L } from "./story";
import { applyDbg } from "./body_kit";
import { Tank, Conveyor, levelOf } from "./body_tank";
import { StressRig, TROUGH_AT } from "./body_stress";
import { hqAt } from "./story";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the tank's base centre + the BLOOD SUGAR dial's face centre (world): portal 1's inn face */
export const TANK_AT: V3 = at(HQ, ...TANK_L);
export const TDIAL_AT: V3 = at(HQ, ...TDIAL_L);
/** the syrup surface height (world y) at (id, t): fx puts the glug bubbles + a splash there */
export const syrupY = (id: number, t: number) => HQ[1] + TANK_L[1] + levelOf(hqAt(id, t).sugar);
/** the conveyor's ends (world; y = the belt's top) */
export const CONV_A_AT: V3 = at(HQ, ...CONV_A);
export const CONV_B_AT: V3 = at(HQ, ...CONV_B);
/** the shelf centre + the pour's catch point (the brass trough's mouth centre under the shelf front) (world): fx's splashes */
export const SHELF_AT: V3 = at(HQ, ...SHELF_L);
export const FUNNEL_AT: V3 = TROUGH_AT;

export class Body {
  root = new THREE.Group();
  private hq = new THREE.Group();
  private tank = new Tank(); private conv = new Conveyor(); private stress = new StressRig();
  constructor() {
    this.root.add(this.hq);
    this.hq.add(this.tank.root, this.conv.root, this.stress.root);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    this.hq.visible = SHOTS[id - 1].place === "hq";
    if (!this.hq.visible) return;
    this.tank.update(id, t, f); this.conv.update(id, t); this.stress.update(id, t, f);
  }
}
