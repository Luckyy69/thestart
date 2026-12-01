// OWNER: agent b (interior). The PROPS (pure functions of (id, t)):
//   HILL (shots 1, 3, 4, 6): the PICNIC: a chunky checked picnic BLANKET (BLANKET_AT; soft folds, a corner flipped up; BEAN sits
//     on it: its top at y ~0.03), a wicker picnic BASKET with its lid open (BASKET_AT: a baguette, apples, a lemonade bottle
//     poking out), a tartan THERMOS + two cups, GRANDPA's striped DECK CHAIR (CHAIR_AT: canvas sling seat at y ~0.32, wooden
//     frame; grandpa's card sits in it: keep its front bar LOW so his legs + belly read), a little transistor radio. Generic, no
//     logos or brands. Nothing in the camera space (sets_layout HILLD) or between a camera and a face.
// Build: props_picnic.ts. Tall items stay at z < 0.3 (HILLD camera space starts at z 0.3: only things < 0.2 m tall in front).
// The gap between BEAN and grandpa stays clear (the party + the caption band): the thermos stands left of the basket, the mugs in front of it,
// the radio behind them on the blanket's back edge.
import * as THREE from "three";
import { SHOTS, HILL, V3, BLANKET_L, BASKET_L, GPA_L } from "./story";
import { hillY } from "./sets_layout";
import { buildBlanket, buildBasket, buildThermos, buildMug, buildRadio, buildDeckChair } from "./props_picnic";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the blanket's centre on the ground (its top y ~ BLANKET_AT[1] + 0.03), size story BLANKET_W x BLANKET_D */
export const BLANKET_AT: V3 = at(HILL, ...BLANKET_L);
/** the picnic basket (its base centre) */
export const BASKET_AT: V3 = at(HILL, ...BASKET_L);
/** grandpa's deck chair: its base centre (under the seat) + the sling seat height (grandpa's card seat line == GPA_AT) */
export const CHAIR_AT: V3 = at(HILL, GPA_L[0], 0, GPA_L[2]);
export const CHAIR_SEAT_Y = GPA_L[1];
export const GPA_AT: V3 = at(HILL, ...GPA_L);
/** (added) the deck chair's yaw: the chair is built round grandpa's card plane (cast: his card at GPA_AT + (0, -0.42, 0.05),
 *  yaw -0.25). Every chair part sits BEHIND the plane through (CHAIR_AT.x, CHAIR_AT.z + 0.05) with this yaw: keep the card
 *  on that plane (or tell props) */
export const CHAIR_YAW = -0.25;
/** (added) the small props (world, on the ground): the thermos, the two mugs, the radio */
export const THERMOS_AT: V3 = at(HILL, -0.98, 0, 0.14);
export const MUGS_AT: V3[] = [at(HILL, -0.36, 0, 0.52), at(HILL, -0.23, 0, 0.6)];
export const RADIO_AT: V3 = at(HILL, 0.52, 0, -0.46);

const onGround = (p: V3, lift = 0) => new THREE.Vector3(p[0], HILL[1] + hillY(p[0] - HILL[0], p[2] - HILL[2]) + lift, p[2]);
/** the blanket top over flat ground (the small props stand on it) */
const ON_BLANKET = 0.028;

export class Props {
  root = new THREE.Group();
  constructor() {
    const g = this.root;
    buildBlanket(g, new THREE.Vector3(...BLANKET_AT));
    buildBasket(g, onGround(BASKET_AT, BASKET_AT[1] - HILL[1]), 0.18);
    buildThermos(g, onGround(THERMOS_AT));
    buildMug(g, onGround(MUGS_AT[0], ON_BLANKET), 0.6);
    buildMug(g, onGround(MUGS_AT[1], ON_BLANKET), 2.4);
    buildRadio(g, onGround(RADIO_AT, ON_BLANKET), -0.2);
    const ch = new THREE.Vector3(CHAIR_AT[0], 0, CHAIR_AT[2] + 0.05);
    ch.y = HILL[1] + hillY(ch.x - HILL[0], ch.z - HILL[2]);
    buildDeckChair(g, ch, CHAIR_YAW, CHAIR_SEAT_Y);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    this.root.visible = SHOTS[id - 1].place === "hill";
  }
}
