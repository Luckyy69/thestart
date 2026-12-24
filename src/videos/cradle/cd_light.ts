// OWNER: lead. Light you can SEE (NOINK, soft, round): the dark pool under the car, the warm glow of its lamps, of the inside at night and of the tunnel lamps; unseen stand-ins that throw the shadows of the standing people.
import * as THREE from "three";
import { placeOf, poseAt, FPS, FOLKS, carAt, nightAt, tunnelAt, shotAt, tfAt, LAB } from "./story";
import { NOINK } from "../bridge/ink";
import { Glows, ShadePool, Pool } from "./cd_glow";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private sh: ShadePool[]; private po: Pool[]; private gl: Glows; private W = C("#ffb04a"); private solid: THREE.Group[] = [];
  /** an unseen solid stand-in per figure: legs, coat, head, hat; it only throws the shadow */
  private stand(cap: boolean) { const g = new THREE.Group(), m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }), add = (w: number, h: number, d: number, x: number, y: number) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, 0); o.castShadow = true; o.layers.set(NOINK); o.frustumCulled = false; g.add(o); return o; }; add(0.3, 0.46, 0.2, 0, 0.23); add(0.46, 0.5, 0.26, 0, 0.72); for (const s of [-1, 1]) add(0.13, 0.32, 0.16, s * 0.27, 0.92); const h = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 14), m); h.position.y = 1.27; h.castShadow = true; h.layers.set(NOINK); h.frustumCulled = false; g.add(h); add(cap ? 0.38 : 0.3, 0.2, 0.34, 0, 1.5); this.root.add(g); return g; }
  constructor() { this.solid = FOLKS.map(() => this.stand(false)); this.sh = Array.from({ length: 4 }, () => new ShadePool(this.root)); this.po = Array.from({ length: 3 }, () => new Pool(this.root)); this.gl = new Glows(this.root, [{ p: V(1.16, 0.66, 0.32), s: 1.0 }, { p: V(-0.95, 0.66, 0.34), s: 0.6 }, { p: V(0, 1.95, -1.4), s: 1.7 }, { p: V(0, 1.95, -1.4), s: 1.7 }], 0.2, true); }
  update(_id: number, _t: number, f: number) {
    const s = shotAt(f), land = s.place === "land", n = nightAt(f), c = carAt(f), T = tfAt(f); this.root.position.set(T.dx, T.dy, 0); this.root.rotation.z = -T.a;
    FOLKS.forEach((w, i) => { const p = placeOf(w, f), g = this.solid[i]; g.visible = !!p && s.place === "lab" && p[2] > -2; if (p && g.visible) { const o = poseAt(w, f / FPS); g.position.set(p[0], p[1] + o.hop, p[2]); g.rotation.set(0, 0, -o.lean); g.scale.set(1, 1 + o.sq, 1); } });
    const sc = C("#2a2270"), near = Math.exp(-Math.max(0, c.y) * 1.6); if (land) { this.sh[0].set(V(c.x + 0.08, 0.034, 0.1), 1.25, 0.95, sc, 0.75 * near); for (const [i, x] of [[1, -0.46], [2, 0.62]]) this.sh[i].set(V(c.x + x, 0.036, 0.5), 0.3, 0.14, sc, 0.7 * near); } else for (const q of this.sh) q.set(V(0, -90, 0), 1, 1, sc, 0); this.sh[3].set(V(0, -90, 0), 1, 1, sc, 0); void LAB;
    this.gl.pos(0, V(c.x + 1.16, 0.66 + c.y, 0.32)); this.gl.pos(1, V(c.x - 0.95, 0.66 + c.y, 0.34)); const t = tunnelAt(f); this.gl.pos(2, V(t.x0 + 0.95, 1.95, -1.42)); this.gl.pos(3, V(t.x0 + 2.05, 1.95, -1.42)); const k = land ? 1 : 0; this.gl.col(0, this.W, k * (0.12 + 0.5 * n)); this.gl.col(1, C("#ff6a3a"), k * (0.06 + 0.3 * n)); this.gl.col(2, this.W, t.on ? 0.42 : 0); this.gl.col(3, this.W, t.on ? 0.42 : 0); this.gl.commit(land);
    this.po[0].set(V(c.x + 1.75, 0.04, 0.35), 0.95, 0.5, this.W, land ? 0.5 * n : 0); this.po[1].set(V(0, -90, 0), 1, 1, sc, 0); this.po[2].set(V(0, -90, 0), 1, 1, sc, 0);
  }
}
