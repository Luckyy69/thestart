// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things held in hands are CAST's (the pencil, the toast);
// the bed LINEN (duvet + pillow) is CAST's too (it lives in BEAN's in-bed card): props never float near a hand.
//   props_room.ts   ROOM (shots 1, 3, 4, 6): the BED (BED_AT: painted kid's bed, LOW footboard, starry sheet), the HEIGHT-CHART
//                   MARKS on the door casing (CHART_AT: growth history, last night's at MARK_LO_Y, this morning's at MARK_HI_Y
//                   drawn left -> right on markAt.hi; shot 6 a fresh red one), the WALL CLOCK (CLOCK_AT: hands whizz on
//                   markAt.clock), bedside table + LAMP, books, slippers, ball, toy rocket, TOY BOX; shot 6 BREAKFAST on the box.
//   props_garden.ts the GARDEN: the PADDLING POOL (POOL_AT: water that ripples + sloshes on the splash), a rubber duck, deck
//                   chair, watering can; THE CAPSULE at story capsuleAt.p under its striped PARACHUTE (collapses 906-930,
//                   top hatch pops 910-916).
//   props_space.ts  SPACE (shot 5): floating clutter (clipboard, pen, drink pouch, toothbrush) + GRAVITY's empty chair.
//   props_gags.ts   the measuring gags as 3D props: the "23" counter + the tower STAFF with the sinking red arrow (shot 2),
//                   the OUT OF OFFICE sign + the "+5 cm" tape (shot 5). GAGS_3D switches them (fx has card versions).
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
import * as THREE from "three";
import { SHOTS, ROOM, V3, BED_L, CHART_L, CLOCK_L, POOL_L, Place } from "./story";
import { RoomProps } from "./props_room";
import { GardenProps } from "./props_garden";
import { SpaceProps } from "./props_space";
import { GagProps } from "./props_gags";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the bed (footprint centre on the floor), the chart casing (front face, bottom centre), the wall clock, the pool (centre) */
export const BED_AT: V3 = at(ROOM, ...BED_L);
export const CHART_AT: V3 = at(ROOM, ...CHART_L);
export const CLOCK_AT: V3 = at(ROOM, ...CLOCK_L);
export const POOL_AT: V3 = at(ROOM, ...POOL_L);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { room: new THREE.Group(), spine: new THREE.Group(), space: new THREE.Group() };
  private room = new RoomProps(); private garden = new GardenProps(); private space = new SpaceProps(); private gags = new GagProps();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.room.position.set(...ROOM); G.room.add(this.room.root, this.garden.root);
    G.space.add(this.space.root, this.gags.space); G.spine.add(this.gags.spine);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "room") { this.room.update(id, t); this.garden.update(id, t); }
    if (place === "space") this.space.update(id, t);
    this.gags.update(id, t);
  }
}
