// OWNER: lead (sets). The places of "Left"; only the place of the shot is drawn.
import * as THREE from "three";
import { hookSide, SHOTS, Place } from "./story";
import { Temple } from "./lr_temple";
import { Hall } from "./lr_hall";
import { Cubes } from "./lr_cubes";
import { Mirror } from "./lr_mirror";
import { Office } from "./lr_office";
import { Study } from "./lr_study";
import { Gates } from "./lr_gates";
type Set1 = { root: THREE.Group; update: (id: number, f: number) => void };
export class Sets {
  root = new THREE.Group(); private s: Record<Place, Set1>;
  constructor() { this.s = { temple: new Temple(), hall: new Hall(), cubes: new Cubes(), mirror: new Mirror(), office: new Office(), study: new Study(), gates: new Gates() }; for (const q of Object.values(this.s)) this.root.add(q.root); }
  update(id: number, f: number) { const pl = hookSide(f) ? "temple" : SHOTS[id - 1].place; for (const [k, q] of Object.entries(this.s)) q.root.visible = k === pl; this.s[pl].update(id, f); }
}
