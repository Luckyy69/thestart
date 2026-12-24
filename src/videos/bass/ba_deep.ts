// OWNER: lead (sets). THE DEEP: the lens falls along a tower of square speakers, past a depth scale of big square steps, to the colossal speaker on the sea floor, as big as a stadium. Bright clear blue, nobody and nothing swims here.
import * as THREE from "three";
import { Bat } from "./ba_bat";
import { cleanMat } from "./ba_mat";
import { NOINK } from "../bridge/ink";
import { blk } from "./ba_blk";
import { mixH } from "./ba_skit";
import { DEEP, beatOf, pulse, smooth, BEAT } from "./story";
export class Deep {
  root = new THREE.Group(); private mem: THREE.Group[] = []; private big: THREE.Group; private core: THREE.Group; private rings: { m: THREE.Mesh; q: THREE.MeshBasicMaterial }[] = []; private coreM: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, C = cleanMat(), B = new Bat(); R.position.set(...DEEP);
    // the tower: square boxes, one square membrane each
    for (let i = 0; i < 8; i++) { const y = 3 - i * 7.2, k = i / 8, x0 = -9.2, x1 = -3.0; blk(B, x0, x1, y - 7.05, y, -15, -9, [mixH("#2a2590", "#3a1a98", k), mixH("#4a46d8", "#4a2ac8", k)], 0.25, C); blk(B, x0 + 0.5, x1 - 0.5, y - 6.5, y - 0.55, -9.2, -8.7, ["#1c1660", "#2c2488"], 0.2, C); const g = new THREE.Group(), b = new Bat(); blk(b, -2.05, 2.05, -2.05, 2.05, -0.3, 0.3, ["#e8901a", "#ffd23a"], 0.25, C); blk(b, -1.2, 1.2, -1.2, 1.2, 0.2, 0.55, ["#d82a6a", "#ff5a8a"], 0.2, C); b.build(g); g.position.set((x0 + x1) / 2, y - 3.5, -8.6); R.add(g); this.mem.push(g); }
    // the depth scale: square steps, each one bigger and deeper in colour than the one before
    const P = ["#ffe04a", "#ffb03a", "#ff8a4a", "#ff6a7a", "#f05ab0", "#c05ae0", "#8a5af0", "#6a4af0"]; for (let i = 0; i < 8; i++) { const y = -3.5 - i * 6.6, w = 2.6 + 0.62 * i; blk(B, 8.2 - w, 10.1, y - 3.1, y, -12 - 0.3 * i, -8, [mixH(P[i], "#3a1a98", 0.35), P[i]], 0.22, C); }
    // the sea floor: broad flat terraces
    blk(B, -200, 200, -118, -106, -200, 90, ["#3a1a98", "#3a2cc0"], 1, C); for (const [x, z, w, h] of [[-40, -62, 34, 16], [44, -76, 40, 22]]) blk(B, x - w / 2, x + w / 2, -108, -106 + h, z - w / 2, z + w / 2, ["#4a34c8", "#5a6af0"], 1.5, C);
    B.build(R);
    // THE COLOSSUS: a square bowl of steps like a stadium, one gigantic square membrane in it
    const G = new THREE.Group(), b = new Bat(), N = 5; for (let i = 0; i < N; i++) { const a = 17.5 - i * 2.0, h = 5 - i * 1.05, t = 2.02, c: [string, string] = [["#2a2590", "#5a50e8"], ["#c02a86", "#ff6ab0"], ["#3a34b8", "#6a68f4"], ["#c02a86", "#ff6ab0"], ["#2a2590", "#5a50e8"]][i] as [string, string]; for (const s of [-1, 1]) { blk(b, -a, a, 0, h, s > 0 ? a - t : -a, s > 0 ? a : -a + t, c, 0.2, C); blk(b, s > 0 ? a - t : -a, s > 0 ? a : -a + t, 0, h, -a + t, a - t, c, 0.2, C); } } blk(b, -17.6, 17.6, -6, 0.3, -17.6, 17.6, ["#1c1660", "#2c2488"], 0.4, C); b.build(G);
    this.core = new THREE.Group(); const c = new Bat(); blk(c, -7.3, 7.3, -0.4, 1.0, -7.3, 7.3, ["#e8901a", "#ffd23a"], 0.6, C); blk(c, -4.6, 4.6, 0.8, 3.6, -4.6, 4.6, ["#d82a6a", "#ff5a8a"], 0.5, C); c.build(this.core); this.coreM = new THREE.MeshBasicMaterial({ color: "#5af0ff", fog: false }); const t = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 5.4), this.coreM); t.rotation.x = -Math.PI / 2; t.position.y = 3.63; t.layers.set(NOINK); this.core.add(t); G.add(this.core);
    G.position.set(0, -92, -12); G.rotation.x = 0.62; R.add(G); this.big = G;
    // the silent rings that rise from it: flat square frames of pale blue
    const s = new THREE.Shape(); const rr = (q: THREE.Shape | THREE.Path, a: number, r: number) => { q.moveTo(-a + r, -a); q.lineTo(a - r, -a); q.quadraticCurveTo(a, -a, a, -a + r); q.lineTo(a, a - r); q.quadraticCurveTo(a, a, a - r, a); q.lineTo(-a + r, a); q.quadraticCurveTo(-a, a, -a, a - r); q.lineTo(-a, -a + r); q.quadraticCurveTo(-a, -a, -a + r, -a); }; rr(s, 1, 0.3); const h = new THREE.Path(); rr(h, 0.9, 0.26); s.holes.push(h);
    const geo = new THREE.ShapeGeometry(s, 16); geo.rotateX(-Math.PI / 2); for (let i = 0; i < 4; i++) { const q = new THREE.MeshBasicMaterial({ color: "#8af4ff", transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide }), m = new THREE.Mesh(geo, q); m.layers.set(NOINK); m.renderOrder = 5; G.add(m); this.rings.push({ m, q }); }
  }
  update(_id: number, f: number) {
    const p = pulse(f), b = beatOf(f); this.mem.forEach((g) => { g.position.z = -8.6 + 0.35 * p; }); this.core.position.y = 0.1 + 1.0 * p; this.coreM.color.set("#5af0ff").multiplyScalar(0.8 + 0.5 * p);
    this.rings.forEach(({ m, q }, i) => { const u = (((b / 4 + i / 4) % 1) + 1) % 1, k = 7 + 17 * u; m.position.y = 3 + 30 * u; m.scale.set(k, 1, k); q.opacity = 0.55 * smooth(u / 0.12) * (1 - smooth((u - 0.55) / 0.45)) * smooth((f - BEAT.dive - 6) / 10); }); void this.big;
  }
}
