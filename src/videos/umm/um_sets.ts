// OWNER: lead (sets). The places of "Umm"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { LookDef } from "./um_looks";
import { Town } from "./um_town";
import { Brain } from "./um_brain";
import { Lab } from "./um_lab";
import { Empty } from "./um_void";
export class Sets {
  root = new THREE.Group(); private town = new Town(); private lab = new Lab(); private brain = new Brain(); private none = new Empty();
  constructor() { this.root.add(this.town.root, this.lab.root, this.brain.root, this.none.root); }
  update(id: number, f: number, L: LookDef, cam: THREE.Camera) { const p = shotAt(f).place; this.town.root.visible = p === "town"; this.lab.root.visible = p === "lab"; this.brain.root.visible = p === "brain"; this.none.root.visible = p === "void"; if (p === "town") this.town.update(id, f, L, cam); else if (p === "lab") this.lab.update(id, f, L); else if (p === "brain") this.brain.update(f, L); else this.none.update(id, f, L); }
}
