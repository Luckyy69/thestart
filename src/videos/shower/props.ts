// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things held in hands or worn are CAST's (BEAN's shampoo-bottle
// MIC, his hairbrush in the hall, the singer's SHOWER CAP + RUBBER DUCK): props never float near a hand.
//   BATH (props_bath.ts; shots 1-4, 6): THE RUBBER DUCK on the tub rim (hops + squashes on the booms), the shampoo NICHE (3 generic
//     bottles + a soap bar, wobbling on the booms), the pedestal SINK + the STEAMY MIRROR (a smiley in the steam), a toothbrush
//     cup, a fluffy BATH MAT, a hanging LOOFAH.
//   HALL (props_hall.ts; shot 5): the CONSOLE table (the cat's cushion, a table lamp, a key bowl), coat hooks + a coat + a scarf,
//     a shoe rack.
//   STUDIO (props_studio.ts + props_wall.ts; shots 7, 8): THE MIXING DESK with THE ECHO MODULE (the big knob: "ECHO" on a cream
//     plate, a crisp Dyn face, turn = studioAt.knob), THE VU METERS (vuAt), the LED ladders, monitors, talkback mic, headphones;
//     THE BOOTH WINDOW (frame, glass, the FOG wiped clear along wipeHand), the quilted BOOTH DOOR + the "REC" lamp, THE SHOWERHEAD
//     MIC on its boom (in the booth); THE SPEAKER WALL (12 generic gadgets glowing on wallK).
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
import * as THREE from "three";
import { SHOTS, BATH, STUDIO, HALL, V3, Place, DUCK_L, CONSOLE_L, CONSOLE_Y, ECHO_L, BOOTHWIN_L, MIC_L, bathAt, studioAt } from "./story";
import { BathProps } from "./props_bath";
import { HallProps } from "./props_hall";
import { StudioProps, gripLocal, VU_LOCAL, KNOB_TILT as KT } from "./props_studio";
import { SpeakerWall, GADGET_N as GN, gadgetAt as gAt } from "./props_wall";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the rubber duck's base on the tub rim (world) + its hop height at (id, t) */
export const DUCK_AT: V3 = at(BATH, ...DUCK_L);
export const duckY = (id: number, t: number) => DUCK_AT[1] + bathAt(id, t).duck;
/** the ECHO knob's top centre (world) + the knob face's tilt toward the camera (rad, about x) */
export const KNOB_AT: V3 = at(STUDIO, ...ECHO_L);
export const KNOB_TILT = KT;
/** the engineer's fingertip point ON the knob's cap rim at (id, t) (world): on the knob's screen-right side at rest, twisting
 *  ~100 deg clockwise (down to the bottom of the cap) as the knob cranks 546-564: his hand never covers the "ECHO" plate */
export const knobGrip = (id: number, t: number): V3 => at(STUDIO, ...gripLocal(studioAt(id, t).knob));
/** the VU meters' centre (world: the two faces' housing on the meter bridge, screen-left of the engineer's face) */
export const VU_AT: V3 = at(STUDIO, ...VU_LOCAL);
/** the booth window's centre (world, the glass plane) */
export const BOOTHWIN_AT: V3 = at(STUDIO, ...BOOTHWIN_L);
/** the showerhead mic's head (world: the rose's centre) */
export const MIC_AT: V3 = at(STUDIO, ...MIC_L);
/** the speaker wall: GADGET_N gadgets; gadgetAt(i) = its glowing face centre (world, 2 cm in front of it, facing -x) */
export const GADGET_N = GN;
export const gadgetAt = (i: number): V3 => gAt(i);
/** the hall console's top centre (world) */
export const CONSOLE_AT: V3 = at(HALL, CONSOLE_L[0], CONSOLE_Y, CONSOLE_L[2]);

export class Props {
  root = new THREE.Group();
  private bath = new BathProps(); private hall = new HallProps(); private studio = new StudioProps(); private wall = new SpeakerWall();
  private groups: Record<Place, THREE.Object3D[]>;
  constructor() {
    this.root.add(this.bath.root, this.hall.root, this.studio.root, this.wall.root);
    this.groups = { bath: [this.bath.root], hall: [this.hall.root], studio: [this.studio.root, this.wall.root] };
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) for (const o of this.groups[k]) o.visible = k === place;
    if (place === "bath") this.bath.update(id, t, f);
    else if (place === "studio") { this.studio.update(id, t, f); this.wall.update(id, t); }
  }
}
