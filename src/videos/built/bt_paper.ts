// OWNER: lead (sets). THE PAPER WORLD: a whole savannah folded from coloured paper. It stands up like a pop-up book (story popAt): folded hills, a square paper sun, flat square clouds, grass as broad flat triangles. In front the long paper counter with its low step for the
// animals, and THE PRICE BOARD on a broad paper easel. Everything is flat facets with one crease.
import * as THREE from "three";
import { Bat, TRS } from "./bt_bat";
import { cleanMat } from "./bt_mat";
import { PAPER, COUNTER, popAt, boardAt, priceAt, cycSin, hash2 } from "./story";
import { NOINK } from "../bridge/ink";
import { Board } from "./bt_board";
import { mul } from "./bt_skit";
type P3 = [number, number, number];
/** one flat facet (a convex polygon), turned to the lens, with a thin paper edge behind it */
const facet = (b: Bat, q: P3[], col: string) => { const v = q.map((p) => new THREE.Vector3(...p)), n = v[1].clone().sub(v[0]).cross(v[2].clone().sub(v[0])); if (n.z < 0) v.reverse(); const pos: number[] = []; for (let i = 1; i < v.length - 1; i++) for (const p of [v[0], v[i], v[i + 1]]) pos.push(p.x, p.y, p.z); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); b.add(g, cleanMat(), undefined, col); };
/** a folded hill: apex, two feet, one crease that comes toward us */
const hill = (b: Bat, x: number, w0: number, w1: number, h: number, off: number, d: number, c: string, back?: string) => { const A: P3 = [x, h, 0], L: P3 = [x - w0, -0.3, 0], R: P3 = [x + w1, -0.3, 0], F: P3 = [x + off, -0.3, d]; facet(b, [L, A, F], c); facet(b, [F, A, R], mul(c, 0.8)); if (back) { const t = 0.24, e: P3 = [x - w0 * t, h * (1 - t), d * t * 0.3 + 0.02], g: P3 = [x + w1 * t * 0.9, h * (1 - t * 0.9), d * t * 0.3 + 0.02], m: P3 = [x + off * t, h * (1 - t * 1.5), d * t * 1.5 + 0.03]; facet(b, [A, e, m], back); facet(b, [A, m, g], mul(back, 0.88)); } };
export class Paper {
  root = new THREE.Group(); private pop: { g: THREE.Group; d: number; w: number }[] = []; private board: Board; private sun = new THREE.Group(); private clouds: THREE.Group[] = []; private stand!: THREE.Group;
  constructor() {
    const R = this.root, G = cleanMat(); R.position.set(...PAPER);
    const piece = (z: number, d: number, fn: (b: Bat) => void, w = 0) => { const g = new THREE.Group(), b = new Bat(); fn(b); b.build(g, true); g.position.set(0, 0, z); R.add(g); this.pop.push({ g, d, w }); return g; };
    // ---- the ground: broad flat sheets
    const b = new Bat(); b.box(G, -9, -0.3, -11, 9, -0.02, 1, "#ffc64a"); b.box(G, -9, -0.02, -5.2, 9, 0.01, -2.4, "#ffb43a");
    // ---- THE COUNTER: a tall back part (nobody's hips show), a low step for the animals, a calm front for the words
    const C = COUNTER, X = 2.6; b.box(G, -X, -0.8, C.z0, X, C.top - 0.07, C.z1, "#ffd878"); b.rbox(G, 2 * X, 0.08, C.z1 - C.z0 + 0.1, 0.015, TRS(0, C.top - 0.04, (C.z0 + C.z1) / 2), "#fff4d8", 2); b.box(G, -X, -1.2, C.z1, X, C.step - 0.06, C.z2, "#1d6f9a"); b.rbox(G, 2 * X, 0.07, C.z2 - C.z1 + 0.06, 0.015, TRS(0, C.step - 0.035, (C.z1 + C.z2) / 2 + 0.02), "#3fb0d8", 2);
    for (let i = -5; i <= 5; i++) { const x = i * 0.52; facet(b, [[x - 0.26, C.top - 0.09, C.z1 + 0.012], [x + 0.26, C.top - 0.09, C.z1 + 0.012], [x, C.top - 0.27, C.z1 + 0.03]], i % 2 ? "#ff8f4a" : "#ffb03a"); facet(b, [[x - 0.26, -0.36, C.z2 + 0.012], [x + 0.26, -0.36, C.z2 + 0.012], [x, 0.2, C.z2 + 0.03]], i % 2 ? "#ffc23a" : "#ff7a5a"); }
    b.build(R, true);
    // ---- the pop-up pieces, back to front
    piece(-10.5, 0.0, (q) => { hill(q, -6.4, 3.4, 3.2, 4.4, 0.7, 1.0, "#b69aff"); hill(q, 0.6, 3.6, 4.2, 4.0, -0.8, 1.0, "#a588f8"); hill(q, 6.8, 3.4, 3.4, 4.8, 0.5, 1.0, "#b69aff"); });
    piece(-8.6, 0.16, (q) => { hill(q, -3.6, 3.2, 3.4, 3.7, 0.9, 1.1, "#ff7a9a", "#fff0e0"); hill(q, 3.9, 3.4, 3.2, 3.2, -0.6, 1.1, "#ff8aa6", "#fff0e0"); });
    piece(-6.8, 0.34, (q) => { hill(q, -5.2, 3.0, 3.2, 2.5, 0.4, 1.1, "#ff9440"); hill(q, 0.3, 3.4, 3.2, 1.95, 1.0, 1.1, "#ff8636"); hill(q, 5.4, 3.2, 3.0, 2.6, -0.7, 1.1, "#ff9440"); });
    const grass = (z: number, d: number, y: number, h: number, cs: string[], sd: number, x0 = 5) => piece(z, d, (q) => { let x = -x0, i = 0; while (x < x0) { const w = 0.62 + 0.36 * hash2(i, sd), hh = h * (0.7 + 0.6 * hash2(i + 5, sd)), lean = 0.24 * (hash2(i, sd + 4) - 0.5); facet(q, [[x - 0.1, y - 0.2, 0.03 * (i % 2)], [x + w / 2 + lean, y + hh, 0.03 * (i % 2)], [x + w * 0.56, y - 0.2, 0.14 + 0.03 * (i % 2)]], cs[i % cs.length]); facet(q, [[x + w * 0.56, y - 0.2, 0.14 + 0.03 * (i % 2)], [x + w / 2 + lean, y + hh, 0.03 * (i % 2)], [x + w + 0.1, y - 0.2, 0.03 * (i % 2)]], mul(cs[i % cs.length], 0.8)); x += w * 0.82; i++; } }, 1);
    grass(-4.6, 0.52, 0.1, 1.1, ["#5fc85a", "#8edb58", "#3fae62"], 1, 6); grass(-2.7, 0.7, 0, 0.98, ["#ffd23c", "#ffb42e", "#ffe27a"], 2, 5);
    // ---- the square sun + the flat square clouds
    const s = new Bat(); s.rbox(G, 2.1, 2.1, 0.05, 0.01, TRS(0, 0, 0, 0, 0, 0.1), "#ff5a3a", 2); facet(s, [[-1.04, 1.04, 0.03], [-0.1, 1.04, 0.03], [-1.04, 0.1, 0.03]].map(([x, y, z]) => [x * Math.cos(0.1) - y * Math.sin(0.1), x * Math.sin(0.1) + y * Math.cos(0.1), z]) as P3[], "#ffd0a0"); s.build(this.sun, false); const s2 = new Bat(); s2.rbox(G, 1.25, 1.25, 0.05, 0.01, TRS(0.1, -0.1, 0.14, 0, 0, 0.1), "#ff8a3a", 2); s2.build(this.sun, false, NOINK); this.sun.position.set(1.0, 4.0, -9.4); R.add(this.sun);
    for (const [x, y, k] of [] as number[][]) { const g = new THREE.Group(), q = new Bat(); q.rbox(G, 2.3, 0.62, 0.06, 0.01, TRS(0, 0, 0), "#ffffff", 2); q.rbox(G, 1.2, 0.72, 0.06, 0.01, TRS(-0.25, 0.42, -0.06), "#eef6ff", 2); q.rbox(G, 0.8, 0.5, 0.06, 0.01, TRS(0.7, 0.32, 0.05), "#ffffff", 2); q.build(g, false); g.scale.setScalar(k); g.position.set(x, y, -9.8); g.userData.x = x; R.add(g); this.clouds.push(g); }
    // ---- THE PRICE BOARD on its broad easel
    const e = new THREE.Group(), q = new Bat(); facet(q, [[-0.42, 0, -0.07], [-0.3, 1.95, -0.07], [0.3, 1.95, -0.07], [0.42, 0, -0.07]], "#ffe2b8"); q.build(e, true); this.board = new Board(e, { w: 1.0, h: 0.6, rim: "#ffffff", rim2: "#ff5a3a", bg: "#ffd23c", fg: "#e8264e", ink: "#ffffff" }); this.board.g.position.set(0.17, 2.3, 0); e.position.set(0, 0, -0.85); R.add(e); this.stand = e;
  }
  update(f: number) {
    this.pop.forEach(({ g, d, w }, i) => { const k = popAt(f, d); g.rotation.x = -1.52 * (1 - k); g.visible = k > 0.002 || f >= 227; if (w) g.rotation.z = 0.012 * cycSin(f, 0.5, i * 0.2); });
    const k = popAt(f, 0.4); this.sun.position.y = 4.0 - 3.8 * (1 - k); this.sun.rotation.z = 0.04 * cycSin(f, 0.25); this.clouds.forEach((c, i) => { c.position.x = c.userData.x + 0.12 * Math.sin(f * 0.02 + i * 2); }); this.board.set(priceAt(f)); const u = boardAt(f); this.stand.visible = u > 0.01; this.stand.rotation.x = -1.5 * (1 - u);
  }
}
