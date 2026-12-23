// OWNER: lead (sets). THE WORD: "KEYS" in four fat hand-built block letters, gold, bevelled, with an ink line (InkPass): the shout, its echoes in the mountains, the bouncing word in the library. Position / squash = story wordAt / echoAt.
import * as THREE from "three";
import { extrude, pmat, merge, mesh, tint } from "./props_kit";
import { wordAt, echoAt, ECHOES } from "./story";
import { Glows } from "./lightfx_kit";
type Q = [number, number][];
/** the letters in a 1 x 1.32 box, (0, 0) = bottom left */
const K: Q = [[0, 0], [0.33, 0], [0.33, 0.42], [0.42, 0.42], [0.66, 0], [1.04, 0], [0.72, 0.66], [1.02, 1.32], [0.65, 1.32], [0.42, 0.88], [0.33, 0.88], [0.33, 1.32], [0, 1.32]];
const E: Q = [[0, 0], [0.92, 0], [0.92, 0.32], [0.33, 0.32], [0.33, 0.52], [0.8, 0.52], [0.8, 0.82], [0.33, 0.82], [0.33, 1.0], [0.92, 1.0], [0.92, 1.32], [0, 1.32]];
const Y: Q = [[0.35, 0], [0.7, 0], [0.7, 0.52], [1.06, 1.32], [0.7, 1.32], [0.525, 0.88], [0.35, 1.32], [-0.01, 1.32], [0.35, 0.52]];
const S: Q = [[0, 0], [0.8, 0], [0.96, 0.14], [0.96, 0.66], [0.8, 0.8], [0.33, 0.8], [0.33, 1.0], [0.94, 1.0], [0.94, 1.32], [0.14, 1.32], [0, 1.18], [0, 0.66], [0.14, 0.52], [0.63, 0.52], [0.63, 0.31], [0, 0.31]];
const geo = (() => { let g: THREE.BufferGeometry | null = null; return () => {
  if (g) return g; const parts: THREE.BufferGeometry[] = []; let x = -2.2; const u = 0.272;
  ([[K, 1.1, 0.05], [E, 0.98, -0.03], [Y, 1.12, 0.04], [S, 1.0, -0.05]] as [Q, number, number][]).forEach(([q, w, r], i) => { const s = new THREE.Shape(); q.forEach(([a, b], j) => (j ? s.lineTo(a * u, b * u) : s.moveTo(a * u, b * u))); s.closePath(); const e = extrude(s, 0.13, 0.016, 2); e.translate(-0.5 * u, -0.66 * u, 0); e.rotateZ(r); e.translate((x + 0.5) * u, i % 2 ? -0.012 : 0.012, 0); x += w + 0.05;
    const n = e.getAttribute("normal"), p = e.getAttribute("position"), c = new Float32Array(p.count * 3), hi = new THREE.Color("#ffe04a"), lo = new THREE.Color("#ffae1e"), sd = new THREE.Color("#d9701c"), t = new THREE.Color(); for (let k = 0; k < p.count; k++) { const f = Math.max(0, Math.min(1, n.getZ(k) * 1.5 - 0.3)); t.copy(lo).lerp(hi, Math.max(0, Math.min(1, (p.getY(k) + 0.18) / 0.36))); t.lerpColors(sd, t, f); c.set([t.r, t.g, t.b], k * 3); } e.setAttribute("color", new THREE.BufferAttribute(c, 3)); parts.push(e); });
  void tint; return (g = merge(parts, true)); }; })();
export class Words {
  root = new THREE.Group(); private m = new THREE.Group(); private e: THREE.Group[]; private g: Glows;
  constructor() { const mk = (k: number) => { const q = new THREE.Group(); q.add(mesh(geo(), pmat("gloss", k), true)); this.root.add(q); return q; }; this.m = mk(0.42); this.e = ECHOES.map(() => mk(0.55)); this.g = new Glows(this.root, [0, 1, 2, 3].map(() => ({ p: new THREE.Vector3(), s: 1 })), 0.3, true); }
  update(id: number, f: number) {
    const w = wordAt(f), C = new THREE.Color("#ffb84a"), on = w.on && (id === 2 || id === 5); this.m.visible = on; if (on) { this.m.position.set(...w.p); this.m.rotation.set(w.r[0], w.r[1], w.r[2]); const s = Math.max(0.001, w.s); this.m.scale.set(s * (1 - 0.6 * w.sq), s * (1 + w.sq), s); this.g.pos(0, new THREE.Vector3(w.p[0], w.p[1], w.p[2] - 0.15), 1.7 * s); } this.g.col(0, C, on ? 0.34 : 0);
    this.e.forEach((q, i) => { const k = id === 2 ? echoAt(i, f) : 0, E1 = ECHOES[i]; q.visible = k > 0.01; if (k > 0.01) { q.position.set(E1[1], E1[2], E1[3]); q.rotation.set(0, 0.42, i % 2 ? -0.08 : 0.08); q.scale.setScalar(Math.max(0.001, E1[4] * k)); this.g.pos(i + 1, new THREE.Vector3(E1[1], E1[2], E1[3] - 0.4), 2 * E1[4]); } this.g.col(i + 1, C, 0.3 * Math.min(1, k)); }); this.g.commit(true);
  }
}
