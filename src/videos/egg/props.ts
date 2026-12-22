// OWNER: agent b (props). EGG (three giant letters), the eggs, the writing wall, THE. Everything is posed by the ONE table (story ITEMS / itemAt / chalkAt / fallNow).
import * as THREE from "three";
import { Ch } from "./glyphs";
import { Letter3D } from "./props_letter";
import { Egg3D } from "./props_egg";
import { WritingWall } from "./props_wall";
import { TheWall } from "./props_the";
import { LETTERS, ITEM, itemAt, drained, shotAt, IState } from "./story";
const EGG = LETTERS.filter((q) => !q.id.startsWith("the")), OFF = (S: IState): IState => ({ ...S, on: false });
export class Props {
  root = new THREE.Group(); private egg = EGG.map((q) => new Letter3D(this.root, q.ch as Ch, q.h, q.col, q.id)); private eggs = [new Egg3D(this.root, ITEM.bigEgg, true), new Egg3D(this.root, ITEM.realEgg, false), new Egg3D(this.root, ITEM.lastEgg, false)]; private wall = new WritingWall(this.root); private the = new TheWall(this.root);
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const pl = shotAt(f).place, out = pl !== "school"; EGG.forEach((q, i) => { const S = itemAt(q, f); this.egg[i].set(out ? S : OFF(S), f, drained(f) || S.blank > 0); });
    for (const e of this.eggs) { const S = itemAt(e.q, f); e.set(out ? S : OFF(S)); } this.wall.update(!out, f); this.the.update(f);
  }
}
