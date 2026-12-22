// OWNER: agent a (sets). THE CRYSTAL CAVE (the brain): a flat crystal floor for the cast, broad faceted steps for the five cells (story CELL_P = their tops), the broad dais of the golden letter (+ the goat), a still
// mirror lake (a flipped darker copy under a clear sheet), broad low crystal banks all round, big dim facets far behind, sleeping light motes. Silhouettes: broad + faceted only, never tall + narrow.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { rimMat } from "./sets_mat";
import { boulder } from "./sets_valley";
import { CAVE, CELL_P, DAIS, CE_PAL as P, hash2, cellAt, shotAt } from "./story";
const X0 = CAVE[0], LAKE = -0.16;
export class CaveShell {
  root = new THREE.Group(); private glow: THREE.MeshBasicMaterial; private far: THREE.MeshBasicMaterial;
  constructor() {
    const m = rimMat("ceCrystal", { vertexColors: true, flatShading: true, specular: "#8a7ac0", shininess: 60, rim: 0.7, trans: 0.3, rimCol: "#9fd8ff", transCol: "#c8a0ff" }), b = new Bat(), S = new Bat();
    const add = (q: Bat, x: number, z: number, rx: number, rz: number, top: number, s: number, c0: string, c1: string, y0 = LAKE) => q.add(boulder(rx, rz, top - y0, s, c0, c1), m, TRS(X0 + x, y0, z));
    // the stage floor: one broad flat slab
    add(b, 0.15, 0.2, 3.3, 1.45, 0, 5, "#3a1f9a", "#7450d8"); add(b, DAIS[0] - X0, DAIS[2], 1.12, 0.55, DAIS[1], 21, "#c26a1c", "#ffc864");
    // the five steps: broad low TERRACES (never a column under a cell)
    const col: [string, string][] = [["#4a20a8", "#a070ff"], [P.tealDk, "#35d6cc"], ["#5a22b0", "#b27cff"], [P.tealDk, "#35d6cc"], ["#4a20a8", "#a070ff"]]; CELL_P.forEach((p, i) => add(S, (p[0] - X0) * [1.3, 1.45, 1, 1.45, 1.3][i], p[2], [0.86, 1.15, 2.3, 1.15, 0.86][i], i === 2 ? 0.62 : 0.5, p[1], 30 + i, col[i][0], col[i][1]));
    // broad low banks round the lake
    for (const [x, z, r, t, k] of [[-2.7, -1.5, 0.95, 0.9, 0], [2.7, -1.4, 0.95, 1.0, 1], [-3.0, -3.6, 1.2, 2.0, 1], [3.1, -3.7, 1.25, 2.1, 0], [-2.1, -5.0, 1.5, 2.9, 2], [2.2, -5.2, 1.5, 3.1, 2], [0, -6.6, 2.4, 3.3, 0], [-4.8, -6.4, 2.4, 3.9, 0], [5.0, -6.2, 2.4, 4.1, 1], [-1.9, 1.3, 0.6, 0.3, 1], [2.3, 1.2, 0.6, 0.3, 2]]) add(b, x, z, r, r * 0.8, t, x * 9 + 50, ["#3a1a92", P.tealDk, "#b8541e"][k], ["#8a5cf0", "#3ad0cc", "#ffbe5a"][k]);
    // the ceiling: broad low upside-down clusters, close enough to fill the top of the low framings (never tall, never above a head)
    for (const [x, z, r, t, k] of [[-2.6, -4.6, 1.7, 1.3, 1], [3.0, -5.2, 1.8, 1.2, 0], [0, -6.2, 2.6, 1.3, 0], [-5.2, -5.4, 2.0, 1.7, 0], [5.4, -5.4, 2.0, 1.7, 1]]) b.add(boulder(r, r * 0.7, t, x * 5 + 90, ["#3a1a92", P.tealDk, "#a8481c"][k], ["#9a6cff", "#46dcd4", "#ffb44e"][k]), m, TRS(X0 + x, 6.1, z, 0, Math.PI, 0));
    const meshes = [...b.build(this.root, true), ...S.build(this.root, true)]; for (const q of meshes) { const r = new THREE.Mesh(q.geometry, m); r.matrixAutoUpdate = false; r.matrix.makeScale(1, -0.96, 1).setPosition(0, 2 * LAKE, 0); r.frustumCulled = false; r.layers.set(NOINK); this.root.add(r); }
    const lake = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshBasicMaterial({ color: "#1b2a8c", transparent: true, opacity: 0.6, fog: false })); lake.rotation.x = -Math.PI / 2; lake.position.set(X0, LAKE, -6); lake.layers.set(NOINK); lake.renderOrder = 1; this.root.add(lake);
    // the far wall: big dim facets, violet above, teal toward the water
    const pos: number[] = [], cl: number[] = [], N = 15, R = 9, W = (i: number, j: number) => { const a = -1.5 + (3 * i) / N, r = 13 + 2.2 * (hash2(i, j) - 0.5) - 0.55 * j; return new THREE.Vector3(X0 + Math.sin(a) * r, -5 + j * 2.0 + 0.9 * (hash2(j, i) - 0.5), -Math.cos(a) * r * 0.95 - 0.6); }, c = new THREE.Color(), A = new THREE.Color("#147c9c"), V = new THREE.Color("#4a24ae"), T = new THREE.Color("#24105e");
    for (let j = 0; j < R; j++) for (let i = 0; i < N; i++) { const p = W(i, j), q = W(i + 1, j), r = W(i, j + 1), s = W(i + 1, j + 1); for (const [k, t] of [[0, [p, q, r]], [1, [q, s, r]]] as [number, THREE.Vector3[]][]) { const h = j / R; c.copy(A).lerp(V, Math.min(1, h * 2.1)).lerp(T, Math.max(0, h * 1.5 - 0.6)).multiplyScalar(0.85 + 1.0 * hash2(i * 2 + k, j)); for (const v of t) { pos.push(v.x, v.y, v.z); cl.push(c.r, c.g, c.b); } } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); this.far = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide, fog: false }); const w = new THREE.Mesh(g, this.far); w.layers.set(NOINK); w.frustumCulled = false; this.root.add(w); this.glow = this.far;
  }
  /** the cave breathes with its cells: bright when they answer, dim when they sleep */
  update(f: number) { if (shotAt(f).place !== "cave") return; const e = [0, 1, 2, 3, 4].reduce((a, i) => a + cellAt(i, f).e, 0) / 5; this.glow.color.setScalar(0.62 + 0.5 * e); }
}
