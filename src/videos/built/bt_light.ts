// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under the paper animals, slow motes in the low sun and in the gala.
import * as THREE from "three";
import { hash2, SHOTS, loopT, beastsAt, sunAt, GALA } from "./story";
import { ShadePool } from "./bt_glow";
import { NOINK } from "../bridge/ink";
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private mo: THREE.InstancedMesh;
  constructor() { this.sh = Array.from({ length: 3 }, () => new ShadePool(this.root)); this.mo = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 14), new THREE.MeshBasicMaterial({ fog: false, color: "#ffe0a0", transparent: true, opacity: 0.7 }), 40); this.mo.layers.set(NOINK); this.mo.frustumCulled = false; this.root.add(this.mo); }
  update(id: number, _t: number, f: number) {
    const S = SHOTS[id - 1], bs = beastsAt(id, f), sc = new THREE.Color("#4a5aa0"); this.sh.forEach((q, i) => { const b = bs[i]; if (!b) q.set(new THREE.Vector3(0, -90, 0), 1, 1, sc, 0); else { const up = Math.min(1, b.hop * 5 + b.fall * 0.8); q.set(new THREE.Vector3(b.p[0], b.p[1] + 0.004, b.p[2] + 0.03), (0.62 + 0.3 * b.open) * b.s * (1 - 0.4 * up), 0.24 * b.s, sc, 0.75 * (1 - up)); } });
    const low = [6, 20, 23].includes(id) ? 0 : S.place === "arena" ? sunAt(f) : S.place === "gala" ? 1 : 0; this.mo.visible = low > 0.05; if (low <= 0.05) return; const a = 2 * Math.PI * loopT(f), q = new THREE.Quaternion(), M = new THREE.Matrix4(), ox = S.place === "gala" ? GALA[0] : 0;
    for (let i = 0; i < 40; i++) { const h = (k: number) => hash2(i, k); M.compose(new THREE.Vector3(ox + (h(1) - 0.5) * 5 + 0.2 * Math.sin(a * (2 + (i % 3)) + i), 1.7 + 3 * h(2) + 0.14 * Math.sin(a * (3 + (i % 2)) + 2 * i), -2.2 - 1.6 * h(3)), q, new THREE.Vector3(1, 1, 1).multiplyScalar(low * (0.014 + 0.018 * h(4)))); this.mo.setMatrixAt(i, M); } this.mo.instanceMatrix.needsUpdate = true;
  }
}
