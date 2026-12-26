// OWNER: lead (sets). The places of "What?!"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Camp } from "./hu_camp";
import { Sort, Nook, Shelf, Lamps, Split, Btn } from "./hu_post";
export class Sets {
  root = new THREE.Group(); private on = { camp: new Camp(), sort: new Sort(), nook: new Nook(), shelf: new Shelf(), lamps: new Lamps(), split: new Split(), btn: new Btn() };
  constructor() { for (const o of Object.values(this.on)) this.root.add(o.root.parent ?? o.root); }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); }
}
