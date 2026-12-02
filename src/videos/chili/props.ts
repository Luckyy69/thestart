// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things held in hands are CAST's (BEAN's chili + the glass of
// milk, the burglar's lockpick, the officer's mug): props never float near a hand.
//   STREET (shots 1, 4, 5) props_street.ts: crates heaped with glossy chilies + a basket (screen-left behind BEAN), an A-frame
//     chalkboard with a chalk chili picture + a crate of green chilies (screen-right behind the thermometer); outside STREETD's
//     camera space, the tumbleweed lane and 1 m clear of BEAN_L / THERMO_L.
//   HQ (shot 3) props_hq.ts: THE FIRE BUTTON (FIRE_AT; squashes on hqAt.press: its top sinks FIRE_SINK), THE "FIRE" BOX SIGN
//     (FIRESIGN_AT; lit on hqAt.sign, a slow throb), THE TWO SIRENS (SIREN_AT; rotors on hqAt.spin, glowing on hqAt.sirens),
//     the officer's CONSOLE (CONSOLE_L, his screen-left).
//   JUNGLE (shots 6-8, global time) props_jungle.ts: THE 4 HERO PEPPERS (PEPPER_AT(i); gone from PICKS[i], a stem bounce), THE
//     SIGN (SIGN_AT / SIGN_C; up out of the ground in front of the bush on motherAt.hoist, tips onto BEAN on motherAt.tip;
//     the round NO-MAMMALS plate on top of the stake), THE SPROUTS (SPROUT_AT(i); pop up 744 + 6 i).
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
import * as THREE from "three";
import { SHOTS, HQ, JUNGLE, V3, Place, FIRE_L, FIRE_Y, FIRESIGN_L, SIREN_L, PEPPER_L, SIGN_L, SIGN_Y, SIGN_TIP, SPROUT_L, motherAt } from "./story";
import { FireButton, FireSign, Sirens, Console } from "./props_hq";
import { HeroPeppers, Sign, Sprouts, SIGN_DROP, LastPepper, LAST_PEP_L } from "./props_jungle";
import { StreetProps } from "./props_street";
export { FIRE_SINK, CONSOLE_L } from "./props_hq";
export { SIGN_ICON_D } from "./props_jungle";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the FIRE button's cap top centre (the officer's palm lands here on hqAt.press; the top sinks FIRE_SINK at press 1) */
export const FIRE_AT: V3 = at(HQ, FIRE_L[0], FIRE_Y, FIRE_L[2]);
/** the FIRE sign's face centre, the sirens' centres */
export const FIRESIGN_AT: V3 = at(HQ, ...FIRESIGN_L);
export const SIREN_AT: V3[] = SIREN_L.map((s) => at(HQ, ...s));
/** hero pepper i's pod centre (world): the bird's beak meets it at PICKS[i] */
export const PEPPER_AT = (i: number): V3 => at(JUNGLE, ...PEPPER_L(i));
/** the sign: its stake base (the pivot) + the board centre at rest (world) */
export const SIGN_AT: V3 = at(JUNGLE, ...SIGN_L);
export const SIGN_C: V3 = at(JUNGLE, SIGN_L[0], SIGN_Y, SIGN_L[2]);
/** the board centre (world) at (id, t): follows the hoist + the tip (fx's BONK burst / stars can anchor to it) */
export const signCAt = (id: number, t: number): V3 => {
  const M = motherAt(id, t), drop = (1 - M.hoist) * SIGN_DROP, a = SIGN_TIP * M.tip;
  return [SIGN_AT[0] - Math.sin(a) * SIGN_Y, SIGN_AT[1] + Math.cos(a) * SIGN_Y - drop, SIGN_AT[2]];
};
/** sprout i's base (world) */
export const SPROUT_AT = (i: number): V3 => at(JUNGLE, ...SPROUT_L(i));
/** (qa B15) the last pepper's pod centre (world): BEAN's sneaky reach (926-936) goes for it */
export const LAST_PEP_AT: V3 = at(JUNGLE, LAST_PEP_L[0], LAST_PEP_L[1] - 0.18, LAST_PEP_L[2]);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), mouth: new THREE.Group(), hq: new THREE.Group(), jungle: new THREE.Group() };
  private fire = new FireButton(); private fsign = new FireSign(); private sirens = new Sirens(); private console = new Console();
  private peppers = new HeroPeppers(); private sign = new Sign(); private sprouts = new Sprouts(); private lastPep = new LastPepper(); private street = new StreetProps();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.street.add(this.street.root);
    G.hq.add(this.fire.root, this.fsign.root, this.sirens.root, this.console.root);
    G.jungle.add(this.peppers.root, this.sign.root, this.sprouts.root, this.lastPep.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "hq") { this.fire.update(id, t); this.fsign.update(id, t, f); this.sirens.update(id, t); }
    if (place === "jungle") { this.peppers.update(id, t); this.sign.update(id, t); this.sprouts.update(id, t); this.lastPep.update(id, t); }
  }
}
