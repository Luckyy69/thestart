// OWNER: lead (sets). The four places of "Cradle"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Land } from "./cd_land";
import { Lab, Shaft } from "./cd_lab";
import { SeaHead } from "./cd_sea";
export class Sets {
  root = new THREE.Group(); private land = new Land(); private lab = new Lab(); private deep = new Shaft(); private sea = new SeaHead();
  constructor() { this.root.add(this.land.root, this.lab.root, this.deep.root, this.sea.root); }
  update(id: number, f: number) { const p = shotAt(f).place; this.land.root.visible = p === "land"; this.lab.root.visible = p === "lab"; this.deep.root.visible = p === "deep"; this.sea.root.visible = p === "sea"; if (p === "land") this.land.update(id, f); else if (p === "lab") this.lab.update(id, f); else if (p === "deep") this.deep.update(f); else this.sea.update(f); }
}
