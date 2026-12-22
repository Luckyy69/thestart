// OWNER: agent a (sets). LEARNED: three bright halls in a row (coral + pink | mint + blue | yellow + violet), seen from the side behind the moving escalators; a fat arched portal between them.
import * as THREE from "three";
import { Bat, TRS, ramp, mulH } from "./sets_kit";
import { rbox, sph, ringZ, T } from "./props_kit";
import { hm, um } from "./sets_mat";
import { archTex } from "./sets_glass";
import { NOINK } from "../bridge/ink";
import { RIDE, BELTS, RUN, RISE, ES_PAL as P } from "./story";
const HC: [string, string, string, string][] = [["#ff6f7a", "#ffb0a0", "#ffd98a", "#c93a6c"], ["#2fb8b0", "#9cf0d8", "#ffffff", "#1a6ac0"], ["#ffc22e", "#ffe88a", "#a46cf0", "#e2653a"]];
export class RideShell {
  root = new THREE.Group();
  constructor() {
    this.root.position.set(...RIDE); const m = hm("esRide", { vertexColors: true }), b = new Bat(), w = new Bat(), nb = new Bat(), Z = -3.4;
    BELTS.forEach((q, i) => {
      const [c0, c1, c2, c3] = HC[i], x0 = q.x - (i ? 0.18 : 6), x1 = q.x + q.n * RUN + (i < 2 ? 0.18 : 7), cx = (x0 + x1) / 2, W = x1 - x0, y0 = q.y, H = 9;
      w.add(ramp(rbox(W, H, 0.2, 0.02), TRS(cx, y0 + H / 2 - 2.5, Z), c0, c1), m); b.add(rbox(W, 0.2, 3.2, 0.03), m, TRS(cx, y0 - 0.12, -1.7), c3); if (i === 0) b.add(rbox(6.1, 0.2, 5, 0.03), m, TRS(-3.3, y0 - 0.12, 0), c3);
      // scallop tiles, a brass band, arched windows, fat round discs
      const n = Math.round(W / 0.6); for (let k = 0; k < n; k++) w.add(ramp(rbox(0.56, 0.8, 0.12, 0.06), TRS(x0 + 0.3 + (k * (W - 0.6)) / Math.max(1, n - 1), y0 + 0.4, Z + 0.12), mulH(c3, 0.7), c3), m); w.add(rbox(W, 0.12, 0.24, 0.05), m, TRS(cx, y0 + 0.86, Z + 0.1), P.brass);
      const nw = Math.max(2, Math.round(W / 1.55)); for (let k = 0; k < nw; k++) { const x = x0 + ((k + 0.5) * W) / nw; nb.add(new THREE.PlaneGeometry(0.95, 2.1), um("esRg" + ((i + k) % 3), { map: archTex((i + k) % 3), alphaTest: 0.5 }), TRS(x, y0 + 2.35, Z + 0.13)); nb.add(sph(0.2, 0, 0, 0, 1, 1, 1, 20), um("esRl", { color: new THREE.Color(1.5, 1.25, 0.85) }), TRS(x, y0 + 4.0, Z + 0.4)); w.add(ringZ(0.3, 0.07, 0, 0, 0, 32, 10), m, TRS(x, y0 + 4.0, Z + 0.24), P.brass); }
      w.add(rbox(W, 0.3, 0.4, 0.08), m, TRS(cx, y0 + 4.7, Z + 0.1), c2); for (let k = 0; k < n; k++) w.add(sph(0.2, 0, 0, 0, 1, 1, 0.4, 16), m, TRS(x0 + 0.3 + (k * (W - 0.6)) / Math.max(1, n - 1), y0 + 5.2, Z + 0.1), k % 2 ? c2 : c3);
      // a broad bush in a wide pot behind the belt
      const px = q.x + 1.1; b.add(ramp(rbox(0.8, 0.46, 0.7, 0.14, 5), TRS(px, y0 + 0.22, -2.4), mulH(c2, 0.7), c2), m); for (let k = 0; k < 22; k++) { const a = k * 2.4, r = 0.52 * Math.sqrt((k + 1) / 22); b.add(ramp(sph(0.17, 0, 0, 0, 1.2, 0.6, 0.8, 12), TRS(px + r * Math.cos(a), y0 + 0.95 - 0.8 * r * r, -2.4 + r * Math.sin(a) * 0.7, -a, 0, -0.5), P.leaf, k % 3 ? "#4cc06a" : P.leafHi), m); }
      // the portal between two halls: a fat cream arch pier, only behind the belts
      if (i) { w.add(ramp(rbox(0.6, 8, 0.9, 0.12), TRS(x0, y0 + 1.5, Z + 0.6), P.terra, P.cream), m); }
      // the landing between two belts
      if (i) b.add(rbox(0.38, 0.6, 2.0, 0.03), m, TRS(q.x - 0.17, y0 - 0.29, 0), P.brass);
    });
    void RISE; void T; b.build(this.root, true); w.build(this.root, false); nb.build(this.root, false, NOINK);
  }
}
