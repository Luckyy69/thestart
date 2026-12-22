// OWNER: agent b (props + overlays): the leaf piles + bursts, the trail dots + the smiley light-up (props_trail), PAL's backpack (props_pack, drawn by the cast), the ending bubble (ov_bubble).
import * as THREE from "three";
import { PILES } from "./story";
import { LeafPile } from "./props_pile";
import { Trail } from "./props_trail";
export class Props {
  root = new THREE.Group(); private piles = PILES.map((q) => new LeafPile(this.root, q)); private trail = new Trail(this.root);
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) { for (const p of this.piles) p.update(f); this.trail.update(f); }
}
