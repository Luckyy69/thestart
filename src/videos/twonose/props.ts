// OWNER: agent b (interior / props). The PROPS of "Two Noses", pure functions of (id, t). Builders in props_tn.ts (+ props_hand lettering).
//   THE SCROLL (shot 4, THE STOA; story SCROLL_L, SCROLL_W): a wooden hanging-scroll STAND screen-left of the philosopher, facing the camera,
//     its parchment scroll UNROLLING downward (stoaAt.scroll 786-798, only grows: revealed by UV, never squashed; the weighted bottom rod
//     rolls down) to show "2,300" / "YEARS" / "AGO" (three lines of hand-lettered sepia capitals: cap 0.17 / 0.145 m, spelled exactly, the
//     comma included), a meander border (the doodle was dropped: no room at readable caps). Rolled up on its rod from the cut (702). Torch-lit.
//     NOTE: the open sheet is SCROLL.h = 0.88 m tall (story SCROLL_H 0.42 is too short for readable 3-line caps); its centre = SCROLL_L.
//   THE DECKCHAIR (optional garden dressing): left out (it does not read clean next to the FOLLOW sign).
// The held things (the clip-on clown nose, the "IT'S ONE NOSE" sign, the "1 NOSE?" placard, the FOLLOW sign, the map-reader's pointer
// stick, marker + stamps) are CAST's (drawn IN the hand). The slate, the stopwatch and the photo border are the OVERLAYS (ov_*.tsx).
import * as THREE from "three";
import { SHOTS, STOA, V3, Place, SCROLL_L, stoaAt } from "./story";
import { ScrollStand, SCROLL } from "./props_tn";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** THE SCROLL (4): P (the unrolled sheet's centre when fully open), top (its top rod centre), w / h, unroll (0..1), on */
export const scrollAt = (id: number, t: number) => {
  const P = at(STOA, ...SCROLL_L);
  return { P, top: at(P, 0, SCROLL.h / 2, 0), w: SCROLL.w, h: SCROLL.h, unroll: stoaAt(id, t).scroll, on: id === 4 };
};

export class Props {
  root = new THREE.Group();
  private groups: Partial<Record<Place, THREE.Group>> = { stoa: new THREE.Group() };
  private scroll: ScrollStand;
  constructor() {
    const g = this.groups.stoa!;
    this.root.add(g);
    const sg = new THREE.Group(); sg.position.set(...at(STOA, ...SCROLL_L)); sg.rotation.y = 0.12; g.add(sg);
    this.scroll = new ScrollStand(sg);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g!.visible = k === place;
    if (place !== "stoa") return;
    this.scroll.set(scrollAt(id, t).unroll);
  }
}
