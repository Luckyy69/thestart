// OWNER: lead (sets). The places of "Fridge again"; only the place of the shot is drawn.
import * as THREE from "three";
import { shotAt } from "./story";
import { Kitchen, Inside } from "./fi_fridge";
import { Pov, Dream, Bed } from "./fi_rooms";
import { Archive } from "./fi_archive";
import { Show } from "./fi_show";
export class Sets {
  root = new THREE.Group(); private k = new Kitchen(); private i = new Inside(); private v = new Pov(); private d = new Dream(); private b = new Bed(); private a = new Archive(); private s = new Show();
  constructor() { this.root.add(this.k.root, this.i.root.parent!, this.v.root.parent!, this.d.root.parent!, this.b.root.parent!, this.a.root.parent!, this.s.root.parent!); }
  update(id: number, f: number) { const p = shotAt(f).place, on = { kitchen: this.k, in: this.i, pov: this.v, dream: this.d, bed: this.b, arch: this.a, show: this.s }; for (const [q, o] of Object.entries(on)) o.root.visible = q === p; if (p === "kitchen") this.k.update(id, f); else (on[p] as Inside).update(f); }
}
