// OWNER: lead (sets). THE FALL: straight down through the morning clouds. The golden MEANING sails past bank after bank and lights them up; far below it sinks into the last one.
import * as THREE from "three";
import { Clouds, Bank } from "./wf_env";
import { Sticker } from "./wf_stick";
import { Glows } from "./wf_glow";
import { LookDef } from "./wf_looks";
import { SKY, BOARD, SLABS, BEAT, stickerAt, hash2, smooth } from "./story";
export class Fall {
  root = new THREE.Group(); private c: Clouds; private s: Sticker; private g: Glows; private floor: THREE.Mesh;
  constructor() {
    const R = this.root; R.position.set(...SKY); const bk: Bank[] = [];
    // a well of clouds: every bank keeps the middle free, the lower ones reach further in
    for (let i = 0; i < 30; i++) { const d = 9 + 66 * Math.pow(i / 29, 1.25), a = i * 2.399 + 0.4, v = 0.42 * d, r = v * (0.62 + 0.3 * hash2(i, 1)) + 1.5; bk.push({ p: [Math.cos(a) * r * 0.62, -d, Math.sin(a) * r - 0.16 * d], w: 3.5 + 0.34 * d + 0.1 * d * hash2(i, 2), s: i }); }
    for (let i = 0; i < 26; i++) bk.push({ p: [((i % 5) - 2) * 14 + 5 * hash2(i, 3), -80 - 3 * hash2(i, 4), (Math.floor(i / 5) - 2.6) * 14 + 5 * hash2(i, 5) - 12], w: 30 + 8 * hash2(i, 6), s: 90 + i });
    this.c = new Clouds(R, bk, false); this.floor = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({ fog: false })); this.floor.rotation.x = -Math.PI / 2; this.floor.position.y = -86; this.floor.layers.set(3); R.add(this.floor);
    this.s = new Sticker(R, SLABS[BOARD].q); this.g = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.2, true);
  }
  update(f: number, LK: LookDef) {
    const q = stickerAt(f), p = new THREE.Vector3(...q.at), d = -q.at[1]; this.s.set(q.on ? q : null, LK); (this.floor.material as THREE.MeshBasicMaterial).color.set(LK.cl[1]);
    const k = q.on ? 1 : Math.max(0, 1 - (f - BEAT.plop) / 6), fall = 1 - smooth((f - BEAT.plop) / 7); this.c.look(LK.cl, LK.fog[0], [30, 150], new THREE.Vector3(-0.55, 0.75, 0.25).normalize()); this.c.lamp(p.clone().add(new THREE.Vector3(SKY[0], SKY[1] + 0.8, SKY[2])), 3.2 + 0.1 * d, 0.95 * fall);
    this.g.pos(0, p.clone().add(new THREE.Vector3(...SKY)), 6 + 0.2 * d); this.g.col(0, new THREE.Color("#ffb040"), 0.3 * k); this.g.commit(k > 0.02);
  }
}
