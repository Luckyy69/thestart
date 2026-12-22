// OWNER: agent a (sets). THE SNOW HOUSE on its own broad snowy rise: a round dome of soft snow blocks, a low round porch and one big round-topped opening that glows warm. It belongs to the
// far shore, so (like the sun) its bearing is placed per camera set-up: always clear of the heads, always whole, always the same side of the bay.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { sph, extrude } from "./props_kit";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { CU_PAL as P, HOUSE_R, camAt, shotAt, cycSin, hash2 } from "./story";
import { vn, sm } from "./sets_mat";
import { landMat, ramp, dome, berg } from "./sets_cukit";
/** [f0, f1, screen x, screen y of its base, width in the frame] */
const AT: [number, number, number, number, number][] = [
  [0, 33, 0.11, 0.545, 0.19], [33, 70, 0, 0, 0], [70, 109, 0.2, 0.475, 0.28], [109, 126, 0.14, 0.345, 0.2], [126, 147, 0, 0, 0], [147, 185, 0, 0, 0], [185, 230, 0.17, 0.47, 0.24], [230, 269, 0.14, 0.605, 0.22], [269, 307, 0.1, 0.56, 0.17], [307, 349, 0.13, 0.5, 0.2],
  [590, 605, 0, 0, 0], [605, 684, 0.5, 0.515, 0.19], [684, 721, 0.5, 0.55, 0.19], [721, 752, 0.5, 0.44, 0.19], [752, 778, 0.17, 0.455, 0.27], [778, 787, 0.11, 0.545, 0.19],
];
/** where it stands now: world centre of the dome's foot, scale; null = out of the picture */
export const houseAt = (f: number): { p: THREE.Vector3; s: number } | null => {
  const e = AT.find((a) => f >= a[0] && f < a[1]); if (!e || !e[4]) return null; const [a, b, sx, sy, w] = e, g = e[0] === 778 ? 0 : e[0] === 605 ? 683 : Math.round((a + b) / 2), c = camAt(shotAt(g).id, g), cam = new THREE.PerspectiveCamera(c.fov, 0.5625, 0.1, 500);
  cam.position.set(...c.pos); cam.lookAt(...c.look); cam.rotateZ(c.roll); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
  if (e[0] === 605) {   // (night: a small snow islet of its own out on the lake, under the letter hill)
    const v = new THREE.Vector3(sx * 2 - 1, 1 - sy * 2, 0.5).unproject(cam).sub(cam.position), k = (-0.2 - cam.position.y) / v.y, d = v.clone().multiplyScalar(k).dot(new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion)); return { p: v.multiplyScalar(k).add(cam.position), s: (w * 2 * d * Math.tan((c.fov * Math.PI) / 360) * 0.5625) / 2.9 };
  }
  const s = 1.15, D = (2.9 * s) / (w * 2 * Math.tan((c.fov * Math.PI) / 360) * 0.5625), v = new THREE.Vector3(sx * 2 - 1, 1 - sy * 2, 0.5).unproject(cam).sub(cam.position), fw = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion); v.multiplyScalar(D / v.dot(fw)); return { p: v.add(cam.position), s };
};
export class House {
  g = new THREE.Group(); private hill = new THREE.Group(); private glow = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
  constructor(parent: THREE.Object3D) {
    const R = HOUSE_R, b = new Bat(), n = new Bat(), h = new Bat(), D = 0.94;
    const map = ctex("cuBlocks", 1024, 512, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 1024, 512); const rows = 5; for (let j = 0; j < rows; j++) { const y1 = 256 - j * 46, y0 = y1 - 46, m = 18 - 2 * j; for (let i = 0; i < m; i++) { const x0 = ((i + (j % 2) * 0.5) / m) * 1024, w = 1024 / m; for (const o of [0, -1024]) { g.fillStyle = ["#ffffff", "#f1ecff", "#e4e4ff", "#fff6fa"][Math.floor(hash2(i, j) * 3.99)]; g.fillRect(x0 + o, y0, w, 46); g.strokeStyle = "#b4baf4"; g.lineWidth = 4; g.beginPath(); g.moveTo(x0 + o, y0); g.lineTo(x0 + o, y1); g.stroke(); } } g.strokeStyle = "#a6aef0"; g.lineWidth = 6; g.beginPath(); g.moveTo(0, y0); g.lineTo(1024, y0); g.stroke(); } });
    b.add(ramp(sph(R, 0, 0, 0, 1, D, 1, 48), TRS(0, 0, 0), "#ccc8f8", "#ffffff", 0.6), twoTone(new THREE.MeshLambertMaterial({ vertexColors: true, map })));
    const Q = (x: number, y: number, z: number, ry: number) => new THREE.Matrix4().multiplyMatrices(TRS(0, 0, 0, ry), TRS(x, y, z)), dr = 0.12;   // one single warm opening (two lights would read as eyes)
    const arch = (r: number, h: number) => { const q = new THREE.Shape(); q.moveTo(-r, 0); q.lineTo(-r, h); q.absarc(0, h, r, Math.PI, 0, true); q.lineTo(r, 0); q.closePath(); return q; }, por = arch(0.66, 0.24), hole = arch(0.46, 0.2); por.holes.push(new THREE.Path(hole.getPoints(20).reverse()));
    b.add(ramp(extrude(por, 0.9, 0.05, 4), Q(0, 0, R * 0.82, dr), "#d4d2fa", "#ffffff", 0.6), landMat());
    n.add(extrude(hole, 0.04, 0, 1), this.glow, Q(0, 0, R * 1.02, dr), P.glow); n.add(extrude(arch(0.31, 0.13), 0.04, 0, 1), this.glow, Q(0, 0, R * 1.03, dr), P.glowHi);
    b.build(this.g, true); n.build(this.g, false, NOINK);
    // the rise under it (unit height, stretched to where the shore is): one broad flat-topped snow hill with wind bands + an ice foot
    const A = new THREE.Color("#a2aef2"), Z = new THREE.Color("#fff6fb");
    h.add(dome(0, -0.2, 9, 5, (x, z) => { const r = Math.hypot(x / 9, z / 5), t = sm((r - 0.21) / 0.79); return -1 * t + 0.09 * (vn(x * 0.8 + 3, z * 1.1) - 0.5) * Math.min(1, 5 * Math.max(0, r - 0.24)) - 0.03; }, (x, z, y, _s, c) => { c.copy(A).lerp(Z, sm((y + 0.95 + 0.7 * (vn(x * 0.55 + 7, y * 5 + 2) - 0.5)) / 0.75)); }, 40, 96), landMat());
    berg(h, -5.2, -1.02, 3.1, 3.0, 0.5, 44); berg(h, 4.9, -1.02, 3.3, 3.4, 0.46, 45); h.build(this.hill, true); this.g.add(this.hill); parent.add(this.g);
  }
  update(f: number) { const a = houseAt(f); this.g.visible = !!a; if (!a) return; const c = camAt(shotAt(f).id, f); this.g.position.copy(a.p); this.g.scale.setScalar(a.s); this.g.rotation.y = Math.atan2(c.pos[0] - a.p.x, c.pos[2] - a.p.z); const nt = f >= 605 && f < 684 ? 0.3 : 1; this.hill.scale.x = this.hill.scale.z = nt; this.hill.scale.y = nt < 1 ? 0.3 : Math.max(0.35, (a.p.y + 0.42) / a.s); this.glow.color.setScalar(1.3 + 0.08 * cycSin(f, 1.5, 0.2)); }
}
