// OWNER: lead (sets). The five places of "Cringe": the garden party (cr_party + cr_cake), the attic bedroom (cr_bed), the night shift in the brain (cr_brain), the lecture room (cr_study), the row of thoughts (cr_row).
// THE POOLS OF LIGHT are one shared uniform (cr_mat SP), written here from story spotsAt.
import * as THREE from "three";
import { Party } from "./cr_party";
import { Bedroom } from "./cr_bed";
import { Brain } from "./cr_brain";
import { Study } from "./cr_study";
import { Row } from "./cr_row";
import { SP, NP } from "./cr_mat";
import { SHOTS, hookSide, spotsAt } from "./story";
export class Sets {
  root = new THREE.Group(); private party = new Party(); private bed = new Bedroom(); private brain = new Brain(); private study = new Study(); private row = new Row();
  constructor() { this.root.add(this.party.root, this.bed.root, this.brain.root, this.study.root, this.row.root); }
  update(id: number, f: number, _cam: THREE.PerspectiveCamera) {
    const p = hookSide(f) ? "party" : SHOTS[id - 1].place, q = spotsAt(f); for (let i = 0; i < NP; i++) { const s = q.s[i]; SP.uSp.value[i].set(s ? s[0] : 0, s ? s[1] : 0, s ? s[2] : 1, s ? s[3] : 0); } SP.uDim.value.set(...q.dim);
    this.party.root.visible = p === "party"; this.bed.root.visible = p === "bed"; this.brain.root.visible = p === "brain"; this.study.root.visible = p === "study"; this.row.root.visible = p === "row";
    if (p === "party") this.party.update(id, f); else if (p === "bed") this.bed.update(f); else if (p === "brain") this.brain.update(f); else if (p === "study") this.study.update(f); else this.row.update(f);
  }
}
