// OWNER: lead (sets). The four places of "Papercut"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Street } from "./pc_street";
import { City, Layers } from "./pc_city";
import { Lab } from "./pc_lab";
export class Sets {
  root = new THREE.Group(); private street = new Street(); private lab = new Lab(); private city = new City(); private layers = new Layers();
  constructor() { this.root.add(this.street.root, this.lab.root, this.city.root, this.layers.root); }
  update(id: number, f: number) { const p = shotAt(f).place; this.street.root.visible = p === "street"; this.lab.root.visible = p === "lab"; this.city.root.visible = p === "city"; this.layers.root.visible = p === "layers"; if (p === "street") this.street.update(id, f); else if (p === "lab") this.lab.update(id, f); else if (p === "city") this.city.update(id, f); else this.layers.update(f); }
}
