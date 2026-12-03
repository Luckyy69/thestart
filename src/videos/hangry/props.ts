// OWNER: agent b (interior). The PROPS (pure functions of (id, t); HQ + the lab are functions of the GLOBAL time: seamless at
// 153 / 215 / 644). Things held in hands are CAST's (BEAN's fork, the sloth's plate, the dolls, the pins in hands, the sandwich
// from PICK_F): props never float near a hand.
//   props_cafe.ts  CAFE (shots 1, 5, 6, 9): BEAN's bistro table under a long gingham cloth, two bentwood chairs, BEAN's plate
//                  (crumbs; the SANDWICH card in shot 9 until PICK_F), a knife, a daisy vase, a water glass, the partner's plate
//                  (shot 9), THE HANGRY-METER (PORTAL 1's OUT FACE: body_dial DialUnit "hangry", rattles on the growl).
//   props_hq.ts    HQ (shots 2-4): the CONSOLE, THE EMERGENCY LEVER ("EMERGENCY" plate, overshoot + bounce at the CLUNK), the
//                  red ALARM LAMPS, the brain's DINING TABLE, THE "20 %" PIE SIGN (the slice slides out, the badge springs in).
//   props_lab.ts   LAB (shots 7, 8): the LAB TABLE (notepad, pin jar, the dolls' gift box), THE PIN CUSHION (drops in on
//                  "pins"), THE BOARD (HUNGER gauge + the flip-digit PIN COUNTER, one crisp Dyn).
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
import * as THREE from "three";
import { SHOTS, CAFE, HQ, LAB, V3, Place, LEVER_KNOB, LEVER_PIV, METERP_L, PIE_L, CUSHION_L, BOARD_L } from "./story";
import { CafeProps, PLATE_AT, SANDWICH_AT, SANDWICH_W } from "./props_cafe";
import { HqProps, leverAngle } from "./props_hq";
import { LabProps } from "./props_lab";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the HANGRY-METER's dial centre (world): portal 1's out face (METER_D across, facing +z) */
export const METER_AT: V3 = at(CAFE, ...METERP_L);
/** BEAN's plate centre on the table (world); the sandwich on it (shot 9 until PICK_F): its drawn centre + width (fx_port
 *  drawSandwich, rot 0, on an upright camera-facing card) */
export { PLATE_AT, SANDWICH_AT, SANDWICH_W };
/** the lever knob centre at (id, t) (world): the officer's palm follows it from hqAt.grab (includes the CLUNK overshoot) */
export const leverKnobAt = (id: number, t: number): V3 => {
  const a = leverAngle(id, t), dy = LEVER_KNOB[1] - LEVER_PIV[1], dz = LEVER_KNOB[2] - LEVER_PIV[2];
  return at(HQ, LEVER_KNOB[0], LEVER_PIV[1] + dy * Math.cos(a) - dz * Math.sin(a), LEVER_PIV[2] + dy * Math.sin(a) + dz * Math.cos(a));
};
/** the pie sign's centre (world) */
export const PIE_AT: V3 = at(HQ, ...PIE_L);
/** the pin cushion's top centre (world, landed) + the board's centre (world) */
export const CUSHION_AT: V3 = at(LAB, CUSHION_L[0], CUSHION_L[1] + 0.15, CUSHION_L[2]);
export const BOARD_AT: V3 = at(LAB, ...BOARD_L);

export class Props {
  root = new THREE.Group();
  private cafe = new CafeProps(); private hq = new HqProps(); private lab = new LabProps();
  private groups: Record<Place, THREE.Object3D> = { cafe: this.cafe.root, hq: this.hq.root, lab: this.lab.root };
  constructor() {
    for (const k of Object.keys(this.groups) as Place[]) this.root.add(this.groups[k]);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "cafe") this.cafe.update(id, t, f, cam, SHOTS[id - 1].look);
    else if (place === "hq") this.hq.update(id, t, f);
    else this.lab.update(id, t, f);
  }
}
