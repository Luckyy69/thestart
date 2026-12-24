// OWNER: lead (sets). The six places of "Button"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt, Place } from "./story";
import { City } from "./bu_city";
import { MapTown } from "./bu_map";
import { Years } from "./bu_years";
import { Hall } from "./bu_hall";
import { Row } from "./bu_row";
import { Brain } from "./bu_brain";
export class Sets {
  root = new THREE.Group(); private P: Record<Place, { root: THREE.Group; update(f: number): void }> = { city: new City(), map: new MapTown(), years: new Years(), hall: new Hall(), row: new Row(), brain: new Brain() };
  constructor() { for (const p of Object.values(this.P)) this.root.add(p.root); }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [k, v] of Object.entries(this.P)) v.root.visible = k === p; this.P[p].update(f); }
}
