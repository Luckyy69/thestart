// OWNER: agent b (interior / props + overlays). The PROPS of "Stomach Eats Itself", pure functions of (id, t). LEAD PLACEHOLDER. The spec:
//   THE PICNIC (1, 5; all loop-safe: still, or cyc()-phased): the red-and-cream check BLANKET (BLANKET_C, BLANKET_W x BLANKET_D) with a
//     wicker BASKET (BASKET_C, lid half open, a cloth peeking out), two cream plates (one with a second burger, one with apple slices), a
//     lemonade JUG + two cups (clearly lemonade: pale yellow, lemon slices; nothing that reads as alcohol), a few daisies, a frisbee. NEVER
//     between the lens and BEAN's face / the burger / the thought bubble / the FOLLOW board, nothing in the watermark corner, nothing long +
//     rounded near BEAN (no bats, no bottles, no baguettes, no bananas, no hot dogs, no sausages).
//   THE STOMACH (2-4): cosy factory dressing: a neat STACK of spare pink tiles + a bucket of slime with a lid (on the walkway at the far left,
//     clear of the crew's path + the tile band), two orange safety cones, a round toolbox, a wordless hazard sign (a cartoon "bubble" pictogram)
//     on a short post, a wall clock without numbers on a side wall. NO pipes, hoses, tubes or cables. Nothing between the lens and the faces,
//     the labels, the tile band's nibbled tiles (cols 6-8), LAST_TILE / AGAIN_TILE or the pool's burger spot; nothing in the watermark corner.
//   OVERLAYS (yours, ov_*.tsx): THE CLOUD WIPE (ov_cloud.tsx, story cloudAt; wired in Stomach.tsx under the hook text). No other overlay planned.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, PARK, STOMACH, Place, SM_PAL, BLANKET_C, BLANKET_W, BLANKET_D, BASKET_C, WALK_Z } from "./story";
import { phBox } from "./sets_ph";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), stomach: new THREE.Group() };
  constructor() {
    const p = this.groups.park, s = this.groups.stomach;
    this.root.add(p, s); p.position.set(...PARK); s.position.set(...STOMACH);
    phBox(p, SM_PAL.blanket, BLANKET_C[0], 0.01, BLANKET_C[2], BLANKET_W, 0.02, BLANKET_D);                    // placeholder: the blanket
    phBox(p, SM_PAL.basket, BASKET_C[0], 0.16, BASKET_C[2], 0.45, 0.32, 0.3);                                   // placeholder: the basket
    phBox(s, SM_PAL.tile, -2.6, 0.25, WALK_Z, 0.32, 0.5, 0.32);                                                  // placeholder: the tile stack
    phBox(s, SM_PAL.slime, -3.05, 0.2, WALK_Z, 0.3, 0.4, 0.3);                                                   // placeholder: the slime bucket
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
  }
}
