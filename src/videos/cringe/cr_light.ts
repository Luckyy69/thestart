// OWNER: lead. Light you can SEE (NOINK, soft, round): contact shadows under everything that stands on something, THE POOLS (a warm round of light where it lands + a glow behind the person in it, never a shaft), slow golden motes.
import * as THREE from "three";
import { hash2, SHOTS, hookSide, placeOf, spotsAt, ALL, inShot, owlAt, loopT, stareAt, moonAt } from "./story";
import { Glows, ShadePool, Pool } from "./cr_glow";
import { NOINK } from "../bridge/ink";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private po: Pool[]; private gl: Glows; private mo: THREE.InstancedMesh;
  constructor() { this.sh = Array.from({ length: 12 }, () => new ShadePool(this.root)); this.po = Array.from({ length: 8 }, () => new Pool(this.root)); this.gl = new Glows(this.root, Array.from({ length: 8 }, () => ({ p: V(0, 0, 0), s: 1 })), 0.2, true); this.mo = new THREE.InstancedMesh(new THREE.CircleGeometry(0.5, 12), new THREE.MeshBasicMaterial({ fog: false, color: "#ffeaa0", transparent: true, opacity: 0.85 }), 60); this.mo.layers.set(NOINK); this.mo.frustumCulled = false; this.root.add(this.mo); }
  update(id: number, _t: number, f: number) {
    const pl = hookSide(f) ? "party" : SHOTS[id - 1].place; let n = 0; const sc = C("#4a4a90"), put = (x: number, y: number, z: number, rx: number, rz: number, k: number) => { if (n < this.sh.length) this.sh[n++].set(V(x, y, z), rx, rz, sc, k); };
    if (pl === "party") for (const w of ALL) { if (w === "owl" || !inShot(id).includes(w)) continue; const p = placeOf(w, f); if (p) put(p[0], p[1] + 0.012, p[2] + 0.03, 0.34, 0.2, 0.75); } const o = owlAt(f); if (o.on && !hookSide(f)) put(o.p[0], o.p[1] + 0.006, o.p[2] + 0.02, 0.28, 0.15, 0.7); for (; n < this.sh.length; n++) this.sh[n].set(V(0, -90, 0), 1, 1, sc, 0);
    const S = pl === "party" ? spotsAt(f).s : [], k0 = stareAt(f); this.po.forEach((p, i) => { const s = S[i]; if (!s || s[3] < 0.01) { p.set(V(0, -90, 0), 1, 1, sc, 0); return; } p.set(V(s[0], 0.02, s[1]), s[2] * 1.2, s[2] * 1.2, C("#ffd27a"), 0.55 * s[3]); });
    for (let i = 0; i < 8; i++) { const s = S[i]; if (!s || s[3] < 0.01) { this.gl.col(i, sc, 0); continue; } const big = i === 0; this.gl.pos(i, V(s[0], big ? 1.12 : 1.0, s[1] - 0.22), big ? 2.5 : 1.35); this.gl.col(i, C(big ? "#ffc060" : "#ffcf80"), (big ? (k0 > 0 ? 0.62 : 0.34) : 0.3) * s[3]); } this.gl.commit(S.length > 0);
    const M = new THREE.Matrix4(), q = new THREE.Quaternion(); const on = pl === "party" || (pl === "bed" && moonAt(f) > 0.3); this.mo.visible = on; if (on) { const a = 2 * Math.PI * loopT(f), ox = pl === "bed" ? 200 : 0; for (let i = 0; i < 60; i++) { const h = (m: number) => hash2(i, m); M.compose(V(ox + (h(1) - 0.5) * (pl === "bed" ? 1.8 : 5) + 0.18 * Math.sin(a * (2 + (i % 3)) + i), (pl === "bed" ? 1.5 : 0.7) + (pl === "bed" ? 1.3 : 2.1) * h(2) + 0.12 * Math.sin(a * (3 + (i % 2)) + 2 * i), pl === "bed" ? -0.7 + 0.3 * h(3) : -0.8 - 3.5 * h(3)), q, V(1, 1, 1).multiplyScalar(pl === "bed" ? 0.008 + 0.008 * h(4) : 0.014 + 0.022 * h(4))); this.mo.setMatrixAt(i, M); } this.mo.instanceMatrix.needsUpdate = true; }
  }
}
