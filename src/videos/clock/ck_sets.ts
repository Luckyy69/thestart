// OWNER: lead (sets). The places of "Clock"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { LookDef } from "./ck_looks";
import { Term } from "./ck_term";
import { Hall } from "./ck_hall";
import { Office } from "./ck_office";
import { Lab, Nums } from "./ck_lab";
import { Ask } from "./ck_ask";
export class Sets {
  root = new THREE.Group(); private term = new Term(); private hall = new Hall(); private office = new Office(); private lab = new Lab(); private nums = new Nums(); private ask = new Ask();
  constructor() { this.root.add(this.term.root, this.hall.root, this.office.root, this.lab.root, this.nums.root, this.ask.root); }
  update(id: number, f: number, L: LookDef, cam: THREE.Camera) { const p = shotAt(f).place; this.term.root.visible = p === "term"; this.hall.root.visible = p === "hall"; this.office.root.visible = p === "office"; this.lab.root.visible = p === "lab"; if (p === "term") this.term.update(id, f, L, cam); else if (p === "hall") this.hall.update(id, f, L); else if (p === "office") this.office.update(id, f, L); else this.lab.update(id, f, L); this.nums.update(f, cam); this.ask.update(f, cam); }
}
