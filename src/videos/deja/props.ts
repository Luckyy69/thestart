// OWNER: agent b (interior). The PROPS (pure functions of (id, t)). Things held in hands are CAST's (the officer's coffee mug, the
// scientist's clicker + clipboard, the fact-checker's magnifier + stamp + the lifted ticket, grandpa's newspaper): props never float
// near a hand.
//   STREET (shots 1, 4, 9): a bench, a bike stand with a generic bicycle, flower tubs, a bin, a café chalkboard on the pavement with
//     a PICTURE (a cup + a cake, NO words), a pigeon or two are fine as props (still), the shop's window display; all clear of
//     BEAN_WALK / GPA_WALK (0.5 m) + the camera space; nothing tangent to BEAN's head in C1head / C4meme.
//   HQ (shots 2, 3, 5): the coffee machine shelf by the console (the officer's mug comes from it), cable spools, a clipboard on a hook;
//     the CLERK's tall STOOL (STOOL_AT, seat STOOL_Y) + a small reading desk with a card index box + a pencil cup by the cabinets, a
//     rolling ladder is sets'; nothing between C3archive and the doorway / the clerk's face.
//   LAB (shots 6, 7): THE WORD BOARD (WORDBOARD_L, BOARD_W x BOARD_H, an easel / flip board facing +z) with five card slots: the cards
//     (fx_port drawWordCard: BED, REST, TIRED, DREAM, YAWN = story CARD_WORDS) POP onto it one by one on story cardK(i, f) (CARD_F
//     381-405: a scale-in + a little bounce, never a pop): centres cardAt(i), height CARD_H: each word >= 6 % of the frame height in
//     C6board. NEVER a "SLEEP" card on the board (the lure lives only in the volunteer's bubble: fx). A lab bench + a sink at the
//     far screen-right, a headphones hook by the scanner, a stool.
//   FRONT (shot 8): THE FACT-CHECK DESK (FCDESK_L, FCDESK_W x FCDESK_D, top FCDESK_Y: a dark wooden desk with a green leather top),
//     the IN tray (INTRAY_AT: the "SEEN IT!" ticket lies in it until cast lifts it on frontAt.lift: props draw it only while lift <
//     0.02), the red STAMP PAD (STAMPPAD_AT; the stamp itself is in the fact-checker's hand: cast), a green banker's desk lamp (its pool:
//     lightfx), a pencil cup, a stack of checked tickets with green ticks (no words), a spike with old tickets.
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face.
// Builders: props_set.ts (HqProps, LabProps, FrontProps, StreetProps); pictures: body_art.ts (fx_port drawTicket / drawWordCard).
import * as THREE from "three";
import { SHOTS, STREET, HQ, LAB, FRONT, V3, Place, CLERK_L, STOOL_Y, WORDBOARD_L, CARD_Y, FCDESK_L, FCDESK_Y, INTRAY_L, STAMPPAD_L } from "./story";
import { HqProps, LabProps, FrontProps, StreetProps } from "./props_set";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the word board's centre (world, its face) + the i-th card's centre (world, 1.5 cm off the board face) */
export const BOARD_AT: V3 = at(LAB, ...WORDBOARD_L);
export const cardAt = (i: number): V3 => at(LAB, WORDBOARD_L[0], CARD_Y[i], WORDBOARD_L[2] + 0.03);
/** the clerk's stool seat (world) */
export const STOOL_AT: V3 = at(HQ, CLERK_L[0], STOOL_Y, CLERK_L[2]);
/** the fact-check desk top centre, the IN tray, the stamp pad (world) */
export const FCDESK_AT: V3 = at(FRONT, FCDESK_L[0], FCDESK_Y, FCDESK_L[2]);
export const INTRAY_AT: V3 = at(FRONT, ...INTRAY_L);
export const STAMPPAD_AT: V3 = at(FRONT, ...STAMPPAD_L);

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { street: new THREE.Group(), hq: new THREE.Group(), lab: new THREE.Group(), front: new THREE.Group() };
  private hq = new HqProps(); private lab = new LabProps(); private front = new FrontProps(); private street = new StreetProps();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.street.position.set(...STREET); G.hq.position.set(...HQ); G.lab.position.set(...LAB); G.front.position.set(...FRONT);
    G.street.add(this.street.root); G.hq.add(this.hq.root); G.lab.add(this.lab.root); G.front.add(this.front.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "hq") this.hq.update(id, t);
    if (place === "lab") this.lab.update(id, t);
    if (place === "front") this.front.update(id, t);
  }
}
