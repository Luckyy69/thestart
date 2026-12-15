// OWNER: agent b (interior / props + overlays). The PROPS of "Dreams", pure functions of (id, t). The spec (lead):
//   THE BEDROOM (shots 1 + 3, local to BEDROOM; loop-safe: still):
//     THE BED (BED_X0..BED_X1 along x, BED_Z0..BED_Z1 in z; the head end at -x against the side / back): a chunky honey-wood bed (bedWood /
//     bedWoodDk) with a round-topped HEADBOARD (HEADBOARD_H, a cut-out heart or star), a short footboard, the mattress side (mattress) showing
//     under the quilt's hem. THE PILLOW + THE QUILT ON BEAN are DRAWN IN HIS CARD (agent c); the bed only carries the quilt's FAR part (from
//     QUILT_EDGE_X to the foot: a draped patchwork slab at QUILT_Y, quilt / quiltDk / quiltB / quiltC, quiltEdge piping) so his card's quilt
//     continues seamlessly onto it. THE NIGHTSTAND (NIGHTSTAND_C, NIGHTSTAND_W, top NIGHTSTAND_TOP; stand / standDk: a rounded little cabinet
//     with one round drawer knob drawn FLAT) carrying THE ALARM CLOCK (body's) + THE NIGHT-LIGHT (NIGHTLIGHT_C: a small round mushroom- or
//     moon-shaped lamp, nightLight; its glow is a's), a small stack of picture books, a cup of water (no straw). A round rug (rugBd) by the
//     bed, a little toy shelf / soft toys far screen-right (a teddy, a toy rocket), a pair of slippers by the bed. Nothing between the lens
//     and BEAN's face, the bubbles or the counter; nothing in the watermark corner; nothing long + rounded near BEAN.
//   THE DREAM CINEMA (shot 2, local to CINEMA): cosy round-backed velvet SEATS (seat / seatDk / seatTrim) in two short rows screen-left of
//     the console + behind the box (never between the lens and a face / a label), a little popcorn tub on one seat (red/white stripes, NO
//     brand), a low aisle runner (runner) on the carpet, a small round side table by the console with a mug (mug / coffee) for the operator.
//     NO joysticks, levers, microphone stands, booms, cables, pipes or hoses; nothing in front of the SAVE label / the ROCKER / the REC lamp /
//     the box label in C2panel / C2box.
//   OVERLAYS (yours, ov_*.tsx): THE COUNTER (ov_count.tsx, dreamCountAt), THE PICTURE-IN-BUBBLE (ov_insert.tsx, insertAt), THE DREAM WIPE
//     (ov_wipe.tsx, wipeAt); all wired in Dreams.tsx under the hook text.
// Rules: nothing pops; no words; nothing in the watermark corner.
// BUILT (agent b): props_dm.ts (the pieces: bedroom() + cinema()); the overlays ov_count.tsx / ov_insert.tsx / ov_wipe.tsx.
import * as THREE from "three";
import { SHOTS, BEDROOM, CINEMA, Place } from "./story";
import { bedroom, cinema } from "./props_dm";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { bedroom: new THREE.Group(), cinema: new THREE.Group() };
  constructor() {
    const b = this.groups.bedroom, c = this.groups.cinema;
    this.root.add(b, c); b.position.set(...BEDROOM); c.position.set(...CINEMA);
    bedroom(b, BEDROOM); cinema(c, CINEMA);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
  }
}
