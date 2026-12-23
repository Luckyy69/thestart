// OWNER: lead (sets). The three places: the snowy porch (sets_porch) under its far view (sets_far), the study with the messy board (sets_study), the picture library in his head (sets_brain); the big gold word (sets_word).
import * as THREE from "three";
import { Far } from "./sets_far";
import { Porch } from "./sets_porch";
import { Study } from "./sets_study";
import { Library } from "./sets_brain";
import { Words } from "./sets_word";
import { SHOTS } from "./story";
export class Sets {
  root = new THREE.Group(); private far = new Far(); private porch = new Porch(); private study = new Study(); private lib = new Library(); private words = new Words();
  constructor() { this.root.add(this.far.root, this.porch.root, this.study.root, this.lib.root, this.words.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) { const p = SHOTS[id - 1].place; this.far.root.visible = this.porch.root.visible = p === "porch"; this.study.root.visible = p === "study"; this.lib.root.visible = p === "brain"; if (p === "porch") { this.far.update(id, f, cam); this.porch.update(id, f); } else if (p === "study") this.study.update(f); else this.lib.update(f); this.words.update(id, f); }
}
