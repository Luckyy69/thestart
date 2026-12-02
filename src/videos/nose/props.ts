// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things held in hands are CAST's (the toothbrush, the stamp,
// the scissors, the tape strip being pressed on, the SORRY card): props never float near a hand.
//   PARK (shots 1, 2, 4, 8) props_park.ts: THE LAMPPOST (LAMP_AT; the BONK quiver + one lamp flicker, lampOn() for the light
//     pool), two more lamps down the path, the ICE-CREAM CART, two benches (a red balloon tied to one), a litter bin, a
//     drinking fountain, a kite (not at dusk).
//   HQ (shots 3, 5, 7) props_hq.ts: the DELETE PLUNGER (DELETE_AT; squashes on filterAt.press) + the INBOX EASEL with the three
//     boring-signal cards (CARD_AT(i) = story cardPoint(i); slide up out of the pneumatic slot on cardIn(i)), the red IGNORED
//     marks (inked(i)) + the NOSE card's mark peeling off (peel): shots 3 + 5 only (wheeled away for the night shift); shot 7:
//     the FILM SPLICER bench (SPLICER_AT) + THE BLACKOUT COUNTER (COUNTER_AT; rolls over 3 frames per blackout, odometer carry).
//   BATH (shot 6) props_bath.ts: the SINK unit (SINK_AT, counter top SINK_Y) + its clutter, low in the frame.
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
import * as THREE from "three";
import { SHOTS, PARK, HQ, BATH, V3, LAMP_L, DELETE_L, DELETE_Y, INBOX_L, cardPoint, SPLICER_L, COUNTER_L, SINK_L, Place } from "./story";
import { ParkProps } from "./props_park";
import { DeleteProp, InboxProp, SplicerProp } from "./props_hq";
import { BathProps } from "./props_bath";
export { lampOn } from "./props_park";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the lamppost's base centre (its pole radius ~0.062 at y 1.3, where BEAN's head meets it on 935) */
export const LAMP_AT: V3 = at(PARK, ...LAMP_L);
/** the DELETE plunger's cap top centre (the editor's palm lands here on filterAt.press; the cap top sinks ~3 cm at press 1) */
export const DELETE_AT: V3 = at(HQ, DELETE_L[0], DELETE_Y, DELETE_L[2]);
/** the INBOX easel's base centre; card i's centre = story cardPoint(i) (cards 0.19 x 0.25 m, the board leans back 0.14 rad) */
export const INBOX_AT: V3 = at(HQ, ...INBOX_L);
export const CARD_AT = (i: number): V3 => cardPoint(i);
/** the splicer bench base centre (shot 7), the blackout counter's digit-window centre */
export const SPLICER_AT: V3 = at(HQ, ...SPLICER_L);
export const COUNTER_AT: V3 = at(HQ, ...COUNTER_L);
/** the sink unit's base centre */
export const SINK_AT: V3 = at(BATH, ...SINK_L);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), hq: new THREE.Group(), bath: new THREE.Group() };
  private park = new ParkProps(); private del = new DeleteProp(); private inbox = new InboxProp(); private splicer = new SplicerProp(); private bath = new BathProps();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.park.add(this.park.root);
    G.hq.add(this.del.root, this.inbox.root, this.splicer.root);
    G.bath.add(this.bath.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "park") this.park.update(id, t, f);
    if (place === "hq") {
      const night = id === 7;
      this.del.root.visible = !night; this.inbox.root.visible = !night; this.splicer.root.visible = night;
      if (night) this.splicer.update(id, t, f); else { this.del.update(id, t); this.inbox.update(id, t); }
    }
    if (place === "bath") this.bath.update(id, t);
  }
}
