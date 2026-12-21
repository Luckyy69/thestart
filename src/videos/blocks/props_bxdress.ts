// OWNER: agent b (props). THE GROCERY'S PRODUCE + STOCK (shot 2, shelves beat): round fruit heaps in chunky rounded tubs along the counter front + two low heaps at the counter
// ends (well away from PAL's hands), and a narrow back ledge of small stock over the shelf (it sits BEHIND the falling runs). Sinks with the town (story meltAt).
import * as THREE from "three";
import { SHOP_X, SHELF_Y, COUNTER_TOP, COUNTER_Z, BC, BX_PAL as P, Stamp, hash2, meltAt, FPS } from "./story";
import { rbox, sph, T, merge, tint, decal } from "./props_kit";
import { rimMat, dk, lt, tintY, crateGeo, paintMap, stampMap, contact } from "./props_bxcrate";
type Geo = THREE.BufferGeometry;
export class Dress {
  root = new THREE.Group();
  constructor() {
    const g: Geo[] = [], X = SHOP_X, leaf = "#3fae58";
    const fruit = (x: number, y: number, z: number, r: number, c: string, kind: number) => {
      g.push(tintY(sph(r, x, y, z, 1, kind === 1 ? 0.92 : 0.98, 1, 26), dk(c, 0.78), lt(c, 0.12), y - r, y + r * 0.8));
      if (kind !== 2) g.push(tint(T(sph(r * 0.24, 0, 0, 0, 1.5, 0.45, 0.9, 14), x + r * 0.12, y + r * 0.95, z + r * 0.15, 0, 0, 0.3), leaf));
    };
    // a heap: rows of round fruit, each row half a step in + up
    const heap = (x: number, y: number, z: number, n: number, rows: number, r: number, c: string, kind: number, seed: number) => {
      for (let j = 0; j < rows; j++) for (let i = 0; i < n - j; i++) fruit(x + (i - (n - j - 1) / 2) * r * 1.86 + (hash2(i + seed, j) - 0.5) * r * 0.16, y + j * r * 1.45 + (hash2(i, j + seed) - 0.5) * r * 0.14, z - j * r * 0.75, r, i % 4 === 3 && kind === 0 ? lt(c, 0.18) : c, kind);
    };
    // the tubs along the counter front (their rims under the counter edge; the heaps peek over it at the sides, low in the middle)
    const zf = COUNTER_Z + 0.52, tub = (x: number, y: number, w: number, c: string) => { g.push(tintY(T(rbox(w, 0.3, 0.34, 0.1, 5), X + x, y - 0.13, zf), dk(c, 0.6), lt(c, 0.12), y - 0.28, y)); g.push(tint(T(rbox(w + 0.04, 0.07, 0.38, 0.033, 4), X + x, y + 0.01, zf), P.awnB)); };
    tub(-0.41, 0.62, 0.4, BC.sky); tub(0.02, 0.58, 0.4, BC.pink); tub(0.45, 0.62, 0.4, BC.mint);
    heap(X - 0.41, 0.69, zf + 0.06, 4, 3, 0.053, "#ffa02a", 0, 1); heap(X + 0.02, 0.65, zf + 0.06, 5, 2, 0.043, "#e8304a", 0, 7); heap(X + 0.45, 0.69, zf + 0.06, 4, 3, 0.053, "#9bd630", 0, 13);
    // the counter ends: a round melon trio left, plums right
    const cy = COUNTER_TOP + 0.06; heap(X - 0.66, cy + 0.075, COUNTER_Z - 0.02, 2, 2, 0.078, "#4fb04a", 2, 3); heap(X + 0.67, cy + 0.055, COUNTER_Z - 0.02, 3, 3, 0.056, "#a24be0", 0, 5);
    // the back ledge + three small crates (the jars behind them are sets')
    const ly = SHELF_Y + 0.66, lz = SHELF_Y ? -1.975 : 0; g.push(tint(T(rbox(1.62, 0.055, 0.12, 0.025, 3), X, ly, lz), P.wood));
    const m = new THREE.Mesh(merge(g, true), rimMat("gloss", 0.42, 0.4)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.root.add(m);
    const u = 0.17; ([[-0.34, BC.pink, "moon"], [-0.07, BC.plum, "star"], [0.47, BC.coral, "leaf"]] as [number, string, Stamp][]).forEach(([x, c, s]) => {
      const b = new THREE.Mesh(crateGeo(1, 1, u, c), rimMat("gloss", 0.22)); b.scale.z = 0.5; b.position.set(X + x, ly + 0.03, lz); b.receiveShadow = true; b.frustumCulled = false; this.root.add(b);
      [paintMap(1, 1, c), stampMap(1, 1, s, c)].forEach((q, i) => { const d = decal(u, u, q, 3 + i); d.position.set(X + x, ly + 0.03 + u / 2, lz + u * 0.27); this.root.add(d); });
    });
    // soft contact shades on the counter
    for (const s of [-0.66, 0.67]) { const c = contact(0.42, 0.3); c.position.set(X + s, cy + 0.004, COUNTER_Z + 0.02); this.root.add(c); }
  }
  update(id: number, t: number) { const f = t * FPS; this.root.visible = id === 2 && f < 142 && meltAt(t) < 0.01; }
}
