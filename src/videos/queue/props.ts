// OWNER: agent b (props). props_gates (the three gates + their faces + the glass), props_luggage (square suitcases + THE TURTLE'S case), props_traffic (the picture on the round screen).
import * as THREE from "three";
import { SHOTS } from "./story";
import { Gates } from "./props_gates";
import { Luggage } from "./props_luggage";
import { Traffic } from "./props_traffic";
export class Props {
  root = new THREE.Group(); private g = new Gates(); private l = new Luggage(); private t = new Traffic();
  constructor() { this.root.add(this.g.root, this.l.root, this.t.root); }
  update(id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) { const h = SHOTS[id - 1].place === "hall"; this.g.root.visible = h; this.t.root.visible = !h; if (h) this.g.update(f); else this.t.update(f); this.l.update(f, h); }
}
