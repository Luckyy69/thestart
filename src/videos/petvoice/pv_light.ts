// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under every animal, the glow of the king's crown, slow motes (dust in the storm, sugar in the candy castle, gold in the low sun).
import * as THREE from "three";
import { hash2, SHOTS, loopT, beastsAt, flipAt } from "./story";
import { skyMix } from "./pv_hall";
import { Glows, ShadePool } from "./pv_glow";
import { NOINK } from "../bridge/ink";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private gl: Glows; private mo: THREE.InstancedMesh;
  constructor() { this.sh = Array.from({ length: 8 }, () => new ShadePool(this.root)); this.gl = new Glows(this.root, [{ p: V(0, 0, 0), s: 1 }], 0.2, true); this.mo = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 14), new THREE.MeshBasicMaterial({ fog: false, color: "#ffffff", transparent: true, opacity: 0.8 }), 56); this.mo.layers.set(NOINK); this.mo.frustumCulled = false; this.root.add(this.mo); }
  update(id: number, _t: number, f: number) {
    const S = SHOTS[id - 1], hall = S.place === "hall" || S.place === "gate", bs = beastsAt(id, f), sc = C("#5a4a90"); this.sh.forEach((q, i) => { const b = bs[i]; if (!b) q.set(V(0, -90, 0), 1, 1, sc, 0); else { const w = b.w === "old" ? 1.15 : 0.4; q.set(V(b.p[0], b.p[1] + 0.012, b.p[2] + 0.02), w * b.s * (1 - b.hop), 0.3 * b.s * (b.w === "old" ? 0.9 : 1), sc, 0.7 * (1 - 2 * Math.min(0.4, b.hop))); } });
    // the soft light in the middle of the wave: it runs out with it
    const w = flipAt(f), on = hall && w.r > 0.2 && w.r < 20; this.gl.pos(0, V(w.c[0], w.c[1], w.c[2] - 0.5), on ? Math.min(7, 2.6 * w.r) : 1); this.gl.col(0, C("#ff9ad0"), on ? 0.3 * Math.min(1, w.r) * Math.max(0, 1 - w.r / 9) : 0); this.gl.commit(on);
    this.mo.visible = hall; if (!hall) return; const m = skyMix(id, f), a = 2 * Math.PI * loopT(f), q = new THREE.Quaternion(), M = new THREE.Matrix4(), ox = S.place === "gate" ? 3.6 : 0, c = C("#8f9cf0").multiplyScalar((m.storm ?? 0) + (m.dusk ?? 0)).add(C("#fff4c8").multiplyScalar(m.pastel ?? 0)).add(C("#ffd070").multiplyScalar(m.gold ?? 0)); (this.mo.material as THREE.MeshBasicMaterial).color.copy(c);
    for (let i = 0; i < 56; i++) { const h = (k: number) => hash2(i, k); M.compose(V(ox + (h(1) - 0.5) * 4 + 0.2 * Math.sin(a * (2 + (i % 3)) + i), 1.3 + 3 * h(2) + 0.14 * Math.sin(a * (3 + (i % 2)) + 2 * i), -0.8 - 3.2 * h(3)), q, V(1, 1, 1).multiplyScalar(0.014 + 0.02 * h(4))); this.mo.setMatrixAt(i, M); } this.mo.instanceMatrix.needsUpdate = true;
  }
}
