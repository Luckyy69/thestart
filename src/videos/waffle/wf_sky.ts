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
    for (let i = 0; i < 46; i++) { const d = 7 + 62 * Math.pow(i / 45, 1.3), a = i * 2.399 + 0.4, w = 1.2 + 0.2 * d * (0.75 + 0.5 * hash2(i, 2)), fx = 0.15 * d + 0.62 * w, fz = 0.2 * d + 0.5 * w; bk.push({ p: [Math.cos(a) * fx, -d, Math.sin(a) * fz - 0.2 * d], w, s: i }); }
    // (small flat puffs in front of the nearest banks at the lower edge: a quilt, never two big round shapes side by side)
    for (let i = 0; i < 24; i++) bk.push({ p: [((i % 6) - 2.5) * 0.85 + 0.4 * hash2(i, 11) + (i % 12 > 5 ? 0.4 : 0), -6.6 - 0.25 * hash2(i, 12), 0.75 + 0.36 * Math.floor(i / 6) + 0.16 * hash2(i, 13)], w: 1.25 + 0.4 * hash2(i, 14), s: 300 + i });
    // (the floor: many small flat banks, a quilt of little clouds, no big round shapes)
    for (let i = 0; i < 130; i++) { const c = i % 13, r = Math.floor(i / 13); bk.push({ p: [(c - 6) * 6.4 + 3 * hash2(i, 3) + (r % 2) * 3.2, -78 - 3.5 * hash2(i, 4), (r - 5) * 8 + 3.5 * hash2(i, 5) - 15], w: 11 + 4 * hash2(i, 6), s: 90 + i }); }
    this.c = new Clouds(R, bk, false); this.floor = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), new THREE.MeshBasicMaterial({ fog: false })); this.floor.rotation.x = -Math.PI / 2; this.floor.position.y = -86; this.floor.layers.set(3); R.add(this.floor);
    this.s = new Sticker(R, SLABS[BOARD].q); this.g = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.2, true);
  }
  update(f: number, LK: LookDef) {
    const q = stickerAt(f), p = new THREE.Vector3(...q.at), d = -q.at[1]; this.s.set(q.on ? q : null, LK); (this.floor.material as THREE.MeshBasicMaterial).color.set(LK.fog[0]);
    const k = q.on ? 1 : Math.max(0, 1 - (f - BEAT.plop) / 6), fall = 1 - smooth((f - BEAT.plop) / 7); this.c.look(LK.cl, LK.fog[0], [LK.fog[1], LK.fog[2]], new THREE.Vector3(-0.8, 0.45, -0.4).normalize()); this.c.lamp(p.clone().add(new THREE.Vector3(SKY[0], SKY[1] + 0.8, SKY[2])), 4 + 0.24 * d, 0.95 * fall);
    this.g.pos(0, p.clone().add(new THREE.Vector3(...SKY)), 6 + 0.2 * d); this.g.col(0, new THREE.Color("#ffb040"), q.on ? 0.3 : 0.7 * k); this.g.commit(k > 0.02);
  }
}
