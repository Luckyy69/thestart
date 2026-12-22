// OWNER: agent b (props). THE ESCALATOR (metro) + the three moving ones of the ride: broad solid steps + low wide flat side walls. ONE MOTION FUNCTION: set(off) with off = the step phase 0..1
// (story beltOff / rideLevel): step k stands at level c = k + off; its tread = clamp(c) x RISE; it rises out of the comb plate at the foot and slides under the landing at the top.
import * as THREE from "three";
import { Batch, T, rbox, extrude } from "./props_kit";
import { V3, RUN, RISE } from "./story";
export type EscCol = { step: string; top: string; dk: string; nose: string; side: string; sideHi: string; cap: string };
export type EscDef = { o: V3; deg: number; n: number; w: number; col: EscCol; nearWall: boolean };
/** a plate in the (s, y) plane, `d` thick, standing at q */
const plate = (pts: [number, number][], d: number, q: number, bev = 0.04) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return T(extrude(s, d, bev, 4), q, 0, 0, 0, Math.PI / 2, 0); };
export class Escal {
  root = new THREE.Group(); private steps: THREE.Group[] = [];
  constructor(parent: THREE.Object3D, public d: EscDef) {
    const { n, w, col } = d, S = n * RUN, H = n * RISE; this.root.position.set(...d.o); this.root.rotation.y = -(d.deg * Math.PI) / 180; parent.add(this.root);
    // one step (local: x across, y 0 = the tread, z 0 = its front edge, -RUN = its back)
    const proto = new THREE.Group(), b = new Batch(0.22), nr = Math.round(w / 0.17), nf = Math.round(w / 0.3);
    b.add(T(rbox(w, 0.5, RUN, 0.015), 0, -0.262, -RUN / 2), col.dk); for (let i = 0; i < nr; i++) b.add(T(rbox((w / nr) * 0.62, 0.03, RUN - 0.09, 0.012, 2), -w / 2 + (w / nr) * (i + 0.5), -0.013, -RUN / 2 - 0.02), col.top);
    b.add(T(rbox(w, 0.06, 0.075, 0.025), 0, -0.029, -0.032), col.nose, "gloss"); for (let i = 0; i < nf; i++) b.add(T(rbox((w / nf) * 0.8, 0.14, 0.04, 0.018, 2), -w / 2 + (w / nf) * (i + 0.5), -0.142, -0.006), col.step);
    b.build(proto); for (let k = 0; k <= n + 1; k++) { const c = proto.clone(); this.root.add(c); this.steps.push(c); }
    // the side walls: low, solid, flat and wide, a round nose at the foot; a broad brass cap lies on top; two rows of round inlays
    const L = (s: number) => (s / RUN + 1) * RISE + 0.3, B = new Batch(0.22), wall = (q: number) => {
      const top: [number, number][] = [[-0.62, 0.2], [-0.58, 0.32], [-0.46, 0.41], [-0.28, 0.45], [0.05, L(0.05)], [S - 0.2, L(S - 0.2)], [S + 0.05, H + 0.44], [S + 0.4, H + 0.44]], t = 0.42, y = q + Math.sign(q) * (t / 2 + 0.01);
      B.add(plate([[-0.62, 0], ...top, [S + 0.4, 0]], t, y), col.side); B.add(plate([...top, ...top.slice().reverse().map(([a, c]): [number, number] => [a + 0.02, c - 0.1])], t + 0.09, y, 0.02), col.cap, "gloss");
      const m = Math.max(3, Math.round(S / 0.75)); for (let i = 0; i < m; i++) { const s = 0.15 + ((S - 0.3) * i) / (m - 1); for (const sd of [-1, 1]) B.add(T(rbox(0.05, 0.2, 0.46, 0.024, 3), y + sd * (t / 2 + 0.012), L(s) - 0.27, -s, 0.4636, 0, 0), i % 2 ? col.sideHi : col.top); }
    };
    wall(-w / 2); if (d.nearWall) wall(w / 2);
    else { B.add(plate([[-0.3, -1.6], [-0.3, -0.03], [0.02, -0.03], [S, H - 0.04], [S + 0.3, H - 0.04], [S + 0.3, -1.6]], 0.16, w / 2 + 0.05, 0.03), col.side); B.add(plate([[-0.3, -0.03], [0.02, -0.03], [S, H - 0.04], [S + 0.3, H - 0.04], [S + 0.3, H - 0.12], [S, H - 0.12], [0.02, -0.11], [-0.3, -0.11]], 0.2, w / 2 + 0.05, 0.02), col.cap, "gloss"); }
    // the comb plates at the foot + the top: broad flat brass
    B.add(T(rbox(w, 0.03, 0.5, 0.012), 0, 0.004, 0.25), col.cap, "gloss"); B.add(T(rbox(w, 0.02, 0.12, 0.008), 0, 0.016, 0.07), col.dk); B.add(T(rbox(w, 0.1, 0.36, 0.02), 0, H - 0.045, -S - 0.17), col.cap, "gloss"); B.build(this.root);
  }
  /** off = the step phase 0..1 */
  set(on: boolean, off: number) {
    this.root.visible = on; if (!on) return; const { n } = this.d;
    this.steps.forEach((g, k) => { const c = k + off, s0 = Math.max(0, c - 1), s1 = Math.min(n, c), dep = s1 - s0; g.visible = dep > 0.02; if (!g.visible) return; g.position.set(0, Math.min(n, c) * RISE, -s0 * RUN); g.scale.set(1, 1, dep); });
  }
}
