// OWNER: agent c (cast). THE FIVE BRAIN CELLS: soft rounded CUBES of glowing jelly (never spheres, never tall), each with a friendly face on its front, posed by story cellAt (energy, hop, squash, lids, yawn).
// World calls update(f); the halos + floor pools belong to lightfx (agent a), driven by the same cellAt.e.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { Dyn, rbox, mesh, cl01 } from "./props_kit";
import { CE_PAL as P, CELL_P, CELL_S, cellAt, CState, shotAt } from "./story";
const face = (g: CanvasRenderingContext2D, S: CState, lidC: string) => {
  const K = 512, disc = (x: number, y: number, a: number, b: number, c: string) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, 7); g.fill(); }; g.lineCap = "round"; g.strokeStyle = P.ink;
  for (const [x, l] of [[168, S.lidL], [344, S.lidR]]) { const lid = cl01(l), y = 222; if (S.happy > 0.5) { g.lineWidth = 19; g.beginPath(); g.moveTo(x - 42, y + 18); g.quadraticCurveTo(x, y - 48, x + 42, y + 18); g.stroke(); continue; } if (lid > 0.86) { g.lineWidth = 18; g.beginPath(); g.moveTo(x - 42, y); g.quadraticCurveTo(x, y + 34, x + 42, y); g.stroke(); continue; }
    disc(x, y, 52, 58, P.ink); disc(x, y, 43, 49, "#ffffff"); g.save(); g.beginPath(); g.ellipse(x, y, 43, 49, 0, 0, 7); g.clip(); const px = x + S.look[0] * 17, py = y + S.look[1] * 17; disc(px, py, 27, 31, P.pupil); disc(px - 9, py - 11, 10, 11, "#fff"); disc(px + 9, py + 11, 5, 5, "#fff"); if (lid > 0.04) { const yl = y - 49 + 98 * lid; g.fillStyle = lidC; g.fillRect(x - 60, y - 70, 120, yl - y + 70); g.lineWidth = 12; g.beginPath(); g.moveTo(x - 46, yl); g.lineTo(x + 46, yl); g.stroke(); } g.restore(); }
  for (const x of [104, 408]) disc(x, 306, 34, 21, "rgba(255,120,150,0.6)"); if (S.o > 0.12) disc(K / 2, 340, 16 + 22 * S.o, 18 + 30 * S.o, P.oMouth); else { g.lineWidth = 16; g.beginPath(); g.moveTo(K / 2 - 46, 326 - 8 * S.mk); g.quadraticCurveTo(K / 2, 326 + 44 * S.mk, K / 2 + 46, 326 - 8 * S.mk); g.stroke(); }
};
export class Cells {
  root = new THREE.Group(); private it: { g: THREE.Group; m: THREE.MeshPhongMaterial; d: Dyn; c: THREE.Color }[];
  constructor() {
    const geo = rbox(1, 0.92, 0.9, 0.24, 6), core = rbox(0.62, 0.5, 0.2, 0.1, 4); geo.translate(0, 0.46, 0); core.translate(0, 0.62, 0.0);
    this.it = CELL_P.map((_, i) => { const c = new THREE.Color(P.cells[i]), m = twoTone(new THREE.MeshPhongMaterial({ color: c.clone(), specular: "#ffffff", shininess: 70 })), g = new THREE.Group(), d = new Dyn(512, 512), f = new THREE.Mesh(new THREE.PlaneGeometry(0.94, 0.94), new THREE.MeshBasicMaterial({ map: d.tex, transparent: true, depthWrite: false, fog: false })); f.position.set(0, 0.46, 0.458); f.layers.set(NOINK); f.renderOrder = 3; f.frustumCulled = false; g.add(mesh(geo, m), f); this.root.add(g); return { g, m, d, c }; });
  }
  update(f: number) {
    this.root.visible = shotAt(f).place === "cave"; if (!this.root.visible) return;
    this.it.forEach((q, i) => { const S = cellAt(i, f), p = CELL_P[i], s = CELL_S; q.g.position.set(p[0], p[1] + S.hop, p[2]); q.g.rotation.set(0, -0.12 * (p[0] - 200), S.tilt); q.g.scale.set(s * (1 - 0.6 * S.sq), s * (1 + S.sq), s * (1 - 0.6 * S.sq)); const e = Math.min(1.25, S.e); q.m.color.copy(q.c).multiplyScalar(0.42 + 0.5 * Math.min(1, e)); q.m.emissive.copy(q.c).multiplyScalar(0.1 + 0.62 * e);
      const r = (v: number) => Math.round(v * 14) / 14, F: CState = { ...S, e: 0, hop: 0, sq: 0, tilt: 0, lidL: r(S.lidL), lidR: r(S.lidR), mk: r(S.mk), o: r(S.o), look: [r(S.look[0]), r(S.look[1])], happy: r(S.happy) }; q.d.set(JSON.stringify(F), (g) => face(g, F, "#" + q.c.clone().multiplyScalar(0.78).getHexString())); });
  }
}
