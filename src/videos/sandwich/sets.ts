// OWNER: lead (sets). The three places: the picnic terrace (sets_terrace) under its far view (sets_far), the diner in BEAN's head (sets_diner), the candy study (sets_lab).
import * as THREE from "three";
import { Far } from "./sets_far";
import { Terrace } from "./sets_terrace";
import { Diner } from "./sets_diner";
import { Lab } from "./sets_lab";
import { SHOTS } from "./story";
export class Sets {
  root = new THREE.Group(); private far = new Far(); private terr = new Terrace(); private diner = new Diner(); private lab = new Lab();
  constructor() { this.root.add(this.far.root, this.terr.root, this.diner.root, this.lab.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) { const p = SHOTS[id - 1].place; this.far.root.visible = this.terr.root.visible = p === "terrace"; this.diner.root.visible = p === "diner"; this.lab.root.visible = p === "lab"; if (p === "terrace") { this.far.update(id, f, cam); this.terr.update(id, f); } else if (p === "diner") this.diner.update(id, f); else this.lab.update(f); }
}
