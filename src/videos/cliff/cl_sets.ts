// OWNER: lead (sets). The four places of "Cliffhanger"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Journey } from "./cl_raft";
import { Hall } from "./cl_hall";
import { Lab } from "./cl_lab";
import { MapSet } from "./cl_map";
import { LookDef } from "./cl_looks";
export class Sets {
  root = new THREE.Group(); private j = new Journey(); private hall = new Hall(); private lab = new Lab(); private map = new MapSet();
  constructor() { this.root.add(this.j.root, this.hall.root, this.lab.root, this.map.root); }
  update(id: number, f: number, LK: LookDef) { const p = shotAt(f).place; this.j.root.visible = p === "raft"; this.hall.root.visible = p === "hall"; this.lab.root.visible = p === "lab"; this.map.root.visible = p === "map"; if (p === "raft") this.j.update(f, LK); else if (p === "hall") this.hall.update(id, f); else if (p === "lab") this.lab.update(id, f); else this.map.update(f, LK); }
}
