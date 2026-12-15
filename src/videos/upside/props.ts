// OWNER: agent b (interior / props + overlays). The PROPS of "Upside Down", pure functions of (id, t). LEAD PLACEHOLDER. The spec:
//   THE PARK (1, 4; loop-safe: still, or cyc()-phased):
//     BEAN's TURF TUFT (UPRIGHT: body uprightMatrix(id, t, PARK, ...) every frame, so it stays under his soles when the park rolls): a fat
//     round little disc of the same lush lawn (radius TUFT_R, ~0.12 m thick: a grassy top with a few daisies + clover, a soft root-brown
//     rounded underside with a couple of tiny root curls (short + round, never long strings)) under BEAN_L. Shown in EVERY park frame (both
//     ways up: when the park is the right way up it just sits flush in the lawn, slightly proud). A few daisies + a ladybird on the lawn round
//     him (world-fixed). Nothing between the lens and BEAN's face / the "?" puff / the FOLLOW board; nothing in the watermark corner; nothing
//     long + rounded near BEAN.
//   THE EYE CINEMA (2): TWO SHORT ROWS of plush cinema seats (SEAT_ROWS, SEAT_X0..SEAT_X1, backs SEAT_H: red plush, cream piping, brass seat
//     numbers WITHOUT digits), facing the screen; a little velvet rope on two short brass posts by the desk (low, clear of Brainy's hips: it is
//     not held), a tiny popcorn-free usher's lamp. Clear of THE TURN's camera path (story RIDE[2]) and of the seat-back tops in C2lens' frame
//     centre (the "LENS" plate must read over them).
//   THE STUDY (3; the room's own things: world-fixed, they flip with the room): THE DESK (SCI_DESK_C: mahogany, green leather top, a globe, a
//     brass orrery (balls on short arms: never stick-shaped near anyone), stacked books, an inkwell; NO pipe, NO tobacco, NO decanter / bottles),
//     a leather armchair, THE WALL CLOCK (CLOCK_C: a round face WITHOUT numbers, a brass pendulum swinging by roomAt.pendulum), THE SLIDING
//     BOOK (BOOK_GAG_C; roomAt.book: THE MEME's background gag: it slides out of its shelf 556-562 and drops toward the room's floor (= the TOP
//     of the frame after THE ROLL) 562-572, landing softly on the rug, far from him), a potted fern, a framed LANDSCAPE (never a portrait).
//   OVERLAYS (yours, ov_*.tsx): THE LENS WIPE (ov_lens.tsx, story lensAt; wired in Upside.tsx under the hook text). No other overlay planned.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, PARK, EYE, STUDY, Place, UD_PAL, BEAN_L, TUFT_R, SEAT_ROWS, SEAT_X0, SEAT_X1, SEAT_H, SCI_DESK_C, CLOCK_C, BOOK_GAG_C, roomAt } from "./story";
import { phBox } from "./sets_ph";
import { uprightMatrix } from "./body";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), eye: new THREE.Group(), study: new THREE.Group() };
  private tuft: THREE.Group; private pendulum: THREE.Mesh; private book: THREE.Mesh;
  constructor() {
    const p = this.groups.park, e = this.groups.eye, s = this.groups.study;
    this.root.add(p, e, s); p.position.set(...PARK); e.position.set(...EYE); s.position.set(...STUDY);
    // BEAN's TURF TUFT: an UPRIGHT group in PARK-local coords (matrix set per frame)
    this.tuft = new THREE.Group(); this.tuft.matrixAutoUpdate = false; this.root.add(this.tuft);
    phBox(this.tuft, UD_PAL.tuft, BEAN_L[0], 0.0, BEAN_L[2], TUFT_R * 2, 0.06, TUFT_R * 2);                      // placeholder: the turf tuft
    phBox(this.tuft, UD_PAL.tuftRoot, BEAN_L[0], -0.06, BEAN_L[2], TUFT_R * 1.8, 0.08, TUFT_R * 1.8);
    for (const z of SEAT_ROWS) phBox(e, UD_PAL.seat, (SEAT_X0 + SEAT_X1) / 2, SEAT_H / 2, z, SEAT_X1 - SEAT_X0, SEAT_H, 0.5);   // placeholder: the seat rows
    phBox(s, UD_PAL.wood, SCI_DESK_C[0], 0.39, SCI_DESK_C[2], 1.4, 0.78, 0.7);                                  // placeholder: the desk
    phBox(s, UD_PAL.chandelier, CLOCK_C[0], CLOCK_C[1], CLOCK_C[2], 0.4, 0.4, 0.06);                            // placeholder: the clock
    this.pendulum = phBox(s, UD_PAL.brass, CLOCK_C[0], CLOCK_C[1] - 0.35, CLOCK_C[2] + 0.04, 0.03, 0.5, 0.02);
    this.book = phBox(s, UD_PAL.book, BOOK_GAG_C[0], BOOK_GAG_C[1], BOOK_GAG_C[2], 0.06, 0.28, 0.2);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    this.tuft.visible = place === "park";
    if (place === "park") { uprightMatrix(id, t, PARK, this.tuft.matrix); this.tuft.matrixWorldNeedsUpdate = true; }
    if (place === "study") {
      const R = roomAt(id, t);
      this.pendulum.rotation.z = R.pendulum;
      this.book.position.set(BOOK_GAG_C[0], BOOK_GAG_C[1] - R.book * (BOOK_GAG_C[1] - 0.05), BOOK_GAG_C[2] + 0.3 * Math.min(1, R.book * 3));
    }
  }
}
