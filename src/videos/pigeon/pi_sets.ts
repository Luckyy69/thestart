// OWNER: lead (sets). The places of "Pigeon"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Square } from "./pi_square";
import { Roof } from "./pi_roof";
import { Home, Door } from "./pi_home";
import { LookDef } from "./pi_looks";
export class Sets {
  root = new THREE.Group(); private sq = new Square(); private roof = new Roof(); private home = new Home(); private door = new Door();
  constructor() { this.root.add(this.sq.root, this.roof.root, this.home.root, this.door.root); }
  update(_id: number, f: number, _L: LookDef, _cam: THREE.Camera) { const p = shotAt(f).place; this.sq.root.visible = p === "square"; this.roof.root.visible = p === "roof"; this.home.root.visible = p === "home"; this.door.root.visible = p === "door"; if (p === "square") this.sq.update(f); else if (p === "roof") this.roof.update(f); else if (p === "home") this.home.update(f); else this.door.update(f); }
}
