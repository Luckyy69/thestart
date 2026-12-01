// OWNER: agent b (interior). INSIDE BEAN'S HEAD: the animated PLUMBING (shot 3; WORLD coords, shell = sets HEADD):
//   body_tube.ts  THE PNEUMATIC TUBE (TUBE_X / TUBE_Z / TUBE_R, TUBE_Y1 -> TUBE_Y0): the HQ intake station (an open brass
//                 cradle centred on TUBE_Y1), the glass tube down the shaft, the landing cradle + bumper in the cheek room;
//                 THE CAPSULE at story capsuleAt.p (clear glass, brass caps, a front door: open for boarding 340-366, pops at
//                 the bottom on capsuleAt.open); steam puffs on the launch + the landing.
//   body_cheek.ts THE CHEEK WINDOW (CHEEKWIN_L / CHEEKWIN_D: the skin membrane floods red from the bottom up on veinAt.flush;
//                 its centre = drawCheekFace's colours at full flush: the portal 3 face) + THE MANIFOLD + the VALVE_N VALVES at
//                 valvePoint(i) (sight-glass gates slide up, handwheels spin + rise on veinAt.open(i)) + the VEIN PIPES (the
//                 blood climbs them on veinAt.flood; the window's centre r < 0.7 m stays clear of pipes).
//   body_ear.ts   THE EAR LAMPS (EARL_L / EARR_L, EAR_H): ear-shaped brake lights, dark -> blazing red on veinAt.ears.
//   body_lever.ts THE STOP LEVER (LEVER_L, LEVER_PIVOT_Y, LEVER_LEN): the arm at leverHandleAt.ang, the HANDLE at
//                 leverHandleAt.p while leverAt.snap = 0, then a jagged stump + a sprung coil (cast holds the handle).
import * as THREE from "three";
import { SHOTS, HEAD, V3, TUBE_X, TUBE_Z, CHEEKWIN_L } from "./story";
import { applyDbg } from "./body_kit";
import { Tube } from "./body_tube";
import { CheekRoom } from "./body_cheek";
import { EarLamps } from "./body_ear";
import { Lever } from "./body_lever";
export { CAP_R, CAP_H } from "./body_tube";
export { GRIP_R, BREAK_AT } from "./body_lever";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the tube's axis (world) at height y (local): props + cast meet it here */
export const TUBE_AT = (y: number): V3 => at(HEAD, TUBE_X, y, TUBE_Z);
/** the CHEEK WINDOW's centre (world) */
export const CHEEKWIN_AT: V3 = at(HEAD, ...CHEEKWIN_L);

export class Body {
  root = new THREE.Group();
  private tube = new Tube(); private cheek = new CheekRoom(); private ears = new EarLamps(); private lever = new Lever();
  constructor() {
    this.root.add(this.tube.root, this.cheek.root, this.ears.root, this.lever.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    this.root.visible = SHOTS[id - 1].place === "head";
    if (!this.root.visible) return;
    this.tube.update(id, t); this.cheek.update(id, t, f); this.ears.update(id, t); this.lever.update(id, t);
  }
}
