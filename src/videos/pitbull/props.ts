// OWNER: agent b (interior / props + overlays). The THINGS of "Pitbull", pure functions of (id, t). The spec (lead):
//   THE ISLE: THE SUITCASE (SUIT_C, SUIT_W x SUIT_H x SUIT_D: a chunky glossy red hard-shell case lying flat, rounded corners, a yellow
//     band, chunky corner caps; its handle is a FLAT strap on the far side: never a stick), THE GLOBE (globeAt: a giant glossy cartoon globe
//     (blue seas, green-gold continents, an inked equator ring + soft shine; NO real map labels) rising out of the sea behind the store at
//     GLOBE_C, spinning; up ON "Mr." 1580; sinks 1612-1632).
//   THE MAP: THE STORE PINS (pinAt), THE HEART COUNTERS (counterAt: HEART icon, NEVER a thumb, rolling digits), THE KODIAK PIN
//     (kodiakPinAt: SLAMS in ON 714, its counter ROCKETS 816-950), THE DOTTED PATH (pathAt, 668-704), THE TROPHY (trophyAt, 943-950, shine
//     ON 957).
//   THE DEN: THE DESK (solid front panel), THE LAPTOP (blank lid back, NO logo), a round lamp, THE CHAIR back.
//   KODIAK: THE PLANE (planeAt: generic twin-prop, NO logo, NO text; touchdown ON 1249, stop 1278, door 1276-1284 + steps).
//   THE HANGAR: THE TABLE, THE CARE PACKAGE (packageAt: opens ON 1372), THE BEAR-REPELLENT CAN (no brand, no text; rises 1384-1390), THE
//     BELLS (jingle ON 1392).
//   THE TOWN: snowy benches / planters (solid, low, set back).
// Rules: nothing pops on one frame; NO brand logos, NO words; nothing stick- / tube-shaped at a character's hip height.
// BUILT (agent b): props_pb_map.ts (MapProps: pins, counters, the Kodiak pin, the path, the trophy) + props_pb_things.ts (Things: the
// suitcase, the globe, the den, the plane, the hangar table / package / can / bells, the town benches + planters) on the props_kit Batch.
import * as THREE from "three";
import { MapProps } from "./props_pb_map";
import { Things } from "./props_pb_things";

export class Props {
  root = new THREE.Group();
  private map = new MapProps();
  private things = new Things();
  constructor() { this.root.add(this.map.root, this.things.root); }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    this.map.update(id, t, f, cam);
    this.things.update(id, t, f);
  }
}
