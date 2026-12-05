// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things HELD in hands are CAST's (the workers' time cards + the
// lunchbox once picked up + the score cards): props never float near a hand. Builders: props_place.ts (HqProps, BedProps, TiltProps,
// StreetProps), pictures in body_art.ts.
//   STREET (shots 1, 2, 6, 11): a bench, two flower tubs, a lamp post + a generic bicycle, a café table + chairs across the road, flat
//     leaves on the pavement + a little pile by the kerb. Out of STREETD's camera space and from behind BEAN's head in the close framings.
//   NOSE HQ (shots 3-5, 7-8): THE GATE BOARDS "LEFT" / "RIGHT" (1.25 x 0.5 m, cap height ~0.3 m, crew-colour trims, faces 3.4 cm off
//     the wall); THE TWO HAMMOCKS (striped canvas, spreader bars, ropes to brass wall hooks either side of the arch; a deeper sag while
//     occupied: LEFT until the hop, RIGHT from the flop until he rolls out 497-519; a gentle sway); THE BREAK SIGN (0.9 x 0.4 m, hung
//     on two chains from the RIGHT arch's keystone at BREAKSIGN_AT, in front of the hammock rope line; flap-flips over its horizontal
//     axle on hqAt.brk 368-376 from the blank (hammer + wrench icon) side to "BREAK" + a tea cup; stays on BREAK in 7-8); a coat rack +
//     two hard hats, a tea corner, a toolbox; THE SMELL LAB FLOWER STAND: a brass floor hatch at FLOWER_L opens 496-500 and the lab stand
//     RISES out of it 500-514 (it is NOT there for THE TURN still: it would sit right over the lever in C7turn); one big daisy at FLOWER_AT.
//   THE BEDROOM (shot 9): the bed side-on (frame, mattress, a patchwork duvet that stops short of the pillow, headboard screen-right),
//     the PILLOW behind the head card (front face z -1.5: nothing in front of his face), a bedside table + a warm LAMP, a glass of water,
//     slippers, a teddy at the foot end.
//   THE TILTED NOSE HQ (shot 10): THE TOP CATWALK (deck x -1.85 .. 0.45, z -3.33 .. -2.35, top at CATWALK_Y; a hazard kick plate and a
//     LEFT end rail only: no front rail across the top worker's face), THE LADDER (LADDER_T, beside the deck's right end, up to Y + 0.65),
//     the TIPPED hammock hanging from the deck's underside above HANG_T (a sack BEHIND the dangling worker's card; it swings when he
//     climbs out), the bottom hammock re-hung level, "LEFT" (low, left of the bottom tunnel) / "RIGHT" (high, above the top tunnel: clear
//     of the watermark corner) UPRIGHT, the fallen coat rack / mugs / kettle / hard hats, the LUNCHBOX at LUNCHBOX_AT (hidden from 686).
// Generic, no logos or brands.
import * as THREE from "three";
import {
  SHOTS, HQ, BED, TILT, V3, Place, GATE_L, GATE_R, GATESIGN_Y, HQ_FRONT, HAMMOCK_L, HAMMOCK_R, FLOWER_L, BED_C, BED_Y, PILLOW_L, LADDER_T,
  CATWALK_Y, TOPW_T, hqAt, inLab,
} from "./story";
import { HqProps, BedProps, TiltProps, StreetProps, BREAK_C, LUNCH_T } from "./props_place";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the gate boards' face centres (world, HQ) */
export const GATESIGN_AT = (side: "L" | "R"): V3 => at(HQ, (side === "L" ? GATE_L : GATE_R)[0], GATESIGN_Y, HQ_FRONT + 0.034);
/** where a lounger lies in a hammock (world, HQ: the hammock's sag centre when occupied) */
export const HAMMOCK_AT = (side: "L" | "R"): V3 => at(HQ, ...(side === "L" ? HAMMOCK_L : HAMMOCK_R));
/** the BREAK sign's centre (world, HQ: its axle) + its flip (0 = blank side, 1 = "BREAK" showing) at (id, t) */
export const BREAKSIGN_AT: V3 = at(HQ, ...BREAK_C);
export const breakFlip = (id: number, t: number) => (inLab(id) ? 1 : hqAt(id, t).brk);
/** the flower's bloom (world, HQ): the tasters sniff it (the stand is up from 514) */
export const FLOWER_AT: V3 = at(HQ, ...FLOWER_L);
/** the bed's mattress top centre + the pillow (world, BED) */
export const BED_AT: V3 = at(BED, BED_C[0], BED_Y, BED_C[2]);
export const PILLOW_AT: V3 = at(BED, ...PILLOW_L);
/** the tilted room's catwalk deck centre (world, TILT) + the ladder foot + the lunchbox (on the floor by the OUT clock) */
export const CATWALK_AT: V3 = at(TILT, TOPW_T[0], CATWALK_Y, TOPW_T[2]);
export const LADDER_AT: V3 = at(TILT, ...LADDER_T);
export const LUNCHBOX_AT: V3 = at(TILT, ...LUNCH_T);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), hq: new THREE.Group(), bed: new THREE.Group(), tilt: new THREE.Group() };
  private hq = new HqProps(); private bed = new BedProps(); private tilt = new TiltProps(); private street = new StreetProps();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.hq.position.set(...HQ); G.bed.position.set(...BED); G.tilt.position.set(...TILT);
    G.street.add(this.street.root); G.hq.add(this.hq.root); G.bed.add(this.bed.root); G.tilt.add(this.tilt.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "hq") this.hq.update(id, t);
    if (place === "tilt") this.tilt.update(id, t);
  }
}
