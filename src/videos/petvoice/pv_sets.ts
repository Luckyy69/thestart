// OWNER: lead (sets). The places of "Petvoice": the throne hall + its gate bay (pv_hall), the sunny courtyard (pv_yard), the sorting office in the brain (pv_brain). THE WAVE OF COLOURS is one shared uniform (pv_mat FL), written here from story flipAt.
import * as THREE from "three";
import { Hall } from "./pv_hall";
import { Yard } from "./pv_yard";
import { Brain } from "./pv_brain";
import { FL } from "./pv_mat";
import { SHOTS, flipAt, bannerK } from "./story";
export class Sets {
  root = new THREE.Group(); private hall = new Hall(); private yard = new Yard(); private brain = new Brain();
  constructor() { this.root.add(this.hall.root, this.yard.root, this.brain.root); void bannerK; }
  update(id: number, f: number, _cam: THREE.PerspectiveCamera) {
    const p = SHOTS[id - 1].place, h = p === "hall" || p === "gate", y = p === "yard" || p === "bench", w = flipAt(f); FL.uFl.value.set(w.c[0], w.c[1], w.c[2], h ? w.r : 0); FL.uIn.value = h && w.r > 0 && w.r < 20 ? 0.35 : 0;
    this.hall.root.visible = h; this.yard.root.visible = y; this.brain.root.visible = p === "brain"; if (h) this.hall.update(id, f); else if (y) this.yard.update(id, f); else this.brain.update(f);
  }
}
