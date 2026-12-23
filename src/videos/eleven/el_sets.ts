// OWNER: lead (sets). The three places of "Eleven" and the shared pools of light; only the place of the shot is drawn.
import * as THREE from "three";
import { SP, NP } from "./el_mat";
import { hookSide, SHOTS, spotsAt } from "./story";
import { Isle } from "./el_isle";
import { City } from "./el_city";
import { Museum } from "./el_museum";
import { Ship } from "./el_ship";
export class Sets {
  root = new THREE.Group(); private isle = new Isle(); private city = new City(); private mus = new Museum(); private ship: Ship;
  constructor() { this.root.add(this.isle.root, this.city.root, this.mus.root); this.ship = new Ship(this.isle.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera, sea: string[]) {
    const pl = hookSide(f) ? "isle" : SHOTS[id - 1].place; this.isle.root.visible = pl === "isle"; this.city.root.visible = pl === "city"; this.mus.root.visible = pl === "museum";
    const { s, dim } = spotsAt(f); for (let i = 0; i < NP; i++) { const q = s[i]; SP.uSp.value[i].set(q ? q[0] : 0, q ? q[1] : 0, q ? q[2] : 1, q ? q[3] : 0); } SP.uDim.value.set(...dim);
    if (pl === "isle") { this.isle.update(id, f, cam, sea); this.ship.update(f); } else if (pl === "city") this.city.update(id, f); else this.mus.update(id, f);
  }
}
