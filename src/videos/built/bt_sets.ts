// OWNER: lead (sets). The places of "Built": the arena (bt_arena), the paper savannah (bt_paper), the award gala in the brain (bt_gala).
import * as THREE from "three";
import { Arena } from "./bt_arena";
import { Paper } from "./bt_paper";
import { Gala } from "./bt_gala";
import { SHOTS } from "./story";
export class Sets {
  root = new THREE.Group(); private arena = new Arena(); private paper = new Paper(); private gala = new Gala();
  constructor() { this.root.add(this.arena.root, this.paper.root, this.gala.root); }
  update(id: number, f: number, _cam: THREE.PerspectiveCamera) { const p = SHOTS[id - 1].place; this.arena.root.visible = p === "arena"; this.paper.root.visible = p === "paper"; this.gala.root.visible = p === "gala"; if (p === "arena") this.arena.update(id, f); else if (p === "paper") this.paper.update(f); else this.gala.update(id, f); }
}
