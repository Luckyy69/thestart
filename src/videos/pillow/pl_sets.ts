// OWNER: lead (sets). The places of "Pillow"; only the place of the shot is drawn. The slabs of the pillows belong to every place.
import * as THREE from "three";
import { shotAt } from "./story";
import { Bedroom, Dorm, Slabs } from "./pl_bed";
import { SnowSet, RaftSet } from "./pl_snow";
import { Control } from "./pl_ctrl";
export class Sets {
  root = new THREE.Group(); private on: Record<string, { root: THREE.Group; update: (f: number) => void }>; private slabs = new Slabs();
  constructor() { this.on = { bed: new Bedroom(), dorm: new Dorm(), snow: new SnowSet(), raft: new RaftSet(), ctrl: new Control() }; for (const o of Object.values(this.on)) this.root.add(o.root.parent!); this.root.add(this.slabs.root); }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); this.slabs.update(f); }
}
