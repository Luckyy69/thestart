// OWNER: fx. Things that FLY: the two gold fountains of square confetti (wide fans from both sides, exactly alike), the flat round blobs of pudding (they fly outward and back down into the bowl, never past his face), the question tiles that circle his hat.
import * as THREE from "three";
import { cleanMat } from "./lr_mat";
import { NOINK } from "../bridge/ink";
import { canvasTex, rbox } from "./lr_pkit";
import { word } from "./lr_geo";
import { fountAt, hash2, clamp01, smooth, BEAT, GATES, NEAR, SHOTS } from "./story";
const NC = 130, NB = 18, NQ = 3, COLS = ["#ffd23a", "#ffb01e", "#fff6c0", "#ffe88a", "#ffffff"];
export class Burst {
  root = new THREE.Group(); private c: THREE.InstancedMesh; private b: THREE.InstancedMesh; private q: THREE.Group[] = []; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private E = new THREE.Euler(); private P = new THREE.Vector3(); private S = new THREE.Vector3();
  constructor() {
    this.c = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, fog: false }), NC * 2); this.c.layers.set(NOINK); for (let i = 0; i < NC * 2; i++) this.c.setColorAt(i, new THREE.Color(COLS[(i >> 1) % 5])); this.c.frustumCulled = false; this.root.add(this.c);
    const g = new THREE.SphereGeometry(1, 24, 16), n = g.getAttribute("position").count, a = new Float32Array(n * 3), A = new THREE.Color("#3aa82e"), Z = new THREE.Color("#a8f04a"), k = new THREE.Color(); for (let i = 0; i < n; i++) { k.copy(A).lerp(Z, clamp01(0.5 + 0.6 * g.getAttribute("position").getY(i))); a.set([k.r, k.g, k.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); this.b = new THREE.InstancedMesh(g, cleanMat(), NB); this.b.frustumCulled = false; this.root.add(this.b);
    const map = canvasTex("lrQt", 256, 256, (h) => { h.fillStyle = "#ffe04a"; h.fillRect(0, 0, 256, 256); word(h, "?", 128, 128, 190, 200, "#ff3a62", "#241736", 0.12); }), fm = new THREE.MeshBasicMaterial({ map, fog: false }), bg = rbox(1, 1, 0.3, 0.1), cn = new Float32Array(bg.getAttribute("position").count * 3); for (let i = 0; i < cn.length; i += 3) { cn[i] = 1; cn[i + 1] = 0.55; cn[i + 2] = 0.06; } bg.setAttribute("color", new THREE.BufferAttribute(cn, 3));
    for (let i = 0; i < NQ; i++) { const o = new THREE.Group(), m = new THREE.Mesh(bg, cleanMat()), p = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.88), fm); p.position.z = 0.153; p.layers.set(NOINK); o.add(m, p); this.root.add(o); this.q.push(o); }
  }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const g = fountAt(f); this.c.visible = g >= 0 && id === 20;
    if (this.c.visible) { for (let i = 0; i < NC; i++) { const h = (q: number) => hash2(i * 1.31 + 2, q), t = g - 21 * h(1), T = 34 + 10 * h(2), u = t / T; for (const s of [-1, 1]) { const j = i * 2 + (s > 0 ? 1 : 0), on = u > 0 && u < 1; if (!on) this.S.setScalar(0); else this.S.setScalar((0.12 + 0.09 * h(3)) * smooth(u * 6) * (1 - smooth((u - 0.86) / 0.14))); const z = -2.6 - 1.6 * h(4), x0 = 1.5, sx = -0.75 + 1.75 * h(5), tt = Math.max(0, t) / 30; this.P.set(s * (x0 - sx * tt * 1.3), -0.6 + (5.6 + 1.7 * h(6)) * tt * 1.1 - 4.9 * tt * tt * 1.05, z); this.E.set(0.7 * Math.sin(t * 0.14 + 6 * h(7)), s * 0.6 * Math.sin(t * 0.11 + 5 * h(8)), s * (h(9) * 3 + t * 0.05)); this.M.compose(this.P, this.Q.setFromEuler(this.E), this.S); this.c.setMatrixAt(j, this.M); } } this.c.instanceMatrix.needsUpdate = true; }
    const d = f - BEAT.splash; this.b.visible = id === 22 && d >= 0 && d < 24;
    if (this.b.visible) { for (let i = 0; i < NB; i++) { const h = (q: number) => hash2(i * 7.77 + q * 13.1, q * 5.3 + i * 0.37), s = i % 2 ? 1 : -1, L = 10 + 6 * h(1), u = d / L, a0 = 0.42 * ((i >> 1) / (NB / 2)), vx = 0.24 + 0.56 * h(2), up = 0.25 + 0.95 * h(3); let r = (0.03 + 0.055 * h(4)) * smooth(u * 5 + 0.4) * (u < 1 ? 1 - smooth((u - 0.75) / 0.25) : 0); this.P.set(GATES[0] + NEAR.x + s * (0.2 + 0.24 * a0 + vx * Math.min(1, u * 1.7)), NEAR.pud - 0.05 + up * 4 * u * (1 - u) * 0.62 - 0.25 * u * u, 0.12 + 0.35 * h(5) * u); if (r < 0.016) r = 0; this.S.set(r * 1.25, r, r * 0.6); this.M.compose(this.P, cam.quaternion, this.S); this.b.setMatrixAt(i, this.M); } this.b.instanceMatrix.needsUpdate = true; }
    // three square question tiles go round high over his hat; at the back they pass behind it
    const on = SHOTS[id - 1].id === 4 && f >= BEAT.cross - 4; this.q.forEach((o, i) => { o.visible = on; if (!on) return; const k = smooth((f - BEAT.cross + 4 - 2 * i) / 6), a = (i / NQ) * 6.2832 + (f - 92) * 0.085; o.position.set(0.37 * Math.sin(a), 1.70 + 0.016 * Math.sin(f * 0.2 + i), 0.3 * Math.cos(a) - 0.02); o.scale.setScalar(Math.max(0.001, 0.112 * k)); o.quaternion.copy(cam.quaternion); o.rotateY(0.35 * Math.sin(a)); });
  }
}
