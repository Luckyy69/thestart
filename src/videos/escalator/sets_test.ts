// OWNER: agent a (sets). THE TEST HALL: a bright yellow + mint gym. Quilted round-cornered wall pads, big porthole windows, a striped start mat, fat gym balls, solid drawers; at the right end the
// big soft PAD that PAL bumps into (story padAt: it dents + springs back). The sled and the wall sign are props'.
import * as THREE from "three";
import { Bat, TRS, ramp, mulH } from "./sets_kit";
import { rbox, sph, ringZ, cylY } from "./props_kit";
import { hm, um } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { TEST, PAD_X, padAt, SIGN_C, ES_PAL as P, hash2 } from "./story";
export const PORTS: [number, number][] = [[-3.35, 2.9], [2.75, 3.0]];
export class TestShell {
  root = new THREE.Group(); private pad = new THREE.Group();
  constructor() {
    this.root.position.set(...TEST); const m = hm("esTest", { vertexColors: true }), b = new Bat(), w = new Bat(), nb = new Bat(), Z = -3.5, X0 = -4.6, X1 = 3.7, cx = (X0 + X1) / 2;
    for (let i = 0; i < 12; i++) for (let j = 0; j < 10; j++) b.add(rbox(0.74, 0.1, 0.74, 0.014, 2), m, TRS(X0 + 0.4 + i * 0.75, -0.052, Z + 0.4 + j * 0.75), (i + j) % 2 ? "#5ad8ae" : P.mint);
    // the back wall: sunny yellow, two rows of fat quilted pads, a mint band, a coral line
    w.add(ramp(rbox(X1 - X0 + 1, 7, 0.2, 0.02), TRS(cx, 3.5, Z - 0.1), P.sunDk, "#ffe04a"), m); for (let i = 0; i < 9; i++) for (let j = 0; j < 2; j++) w.add(ramp(rbox(0.88, 0.82, 0.24, 0.11, 5), TRS(X0 + 0.5 + i * 0.92, 0.46 + j * 0.87, Z + 0.1), mulH((i + j) % 2 ? P.mintDk : P.coral, 0.75), (i + j) % 2 ? P.mintDk : P.coral), m);
    w.add(rbox(X1 - X0 + 1, 0.16, 0.3, 0.07), m, TRS(cx, 1.86, Z + 0.1), P.white); for (let i = 0; i < 26; i++) w.add(sph(0.07, 0, 0, 0, 1, 1, 0.3, 12), m, TRS(X0 + 0.2 + i * 0.34, 4.35, Z + 0.02), i % 2 ? P.mintDk : P.coral); w.add(ramp(rbox(X1 - X0 + 1, 1.6, 0.16, 0.05), TRS(cx, 5.4, Z), P.mintDk, P.mint), m);
    const sky = ctex("esPort", 256, 256, (g) => { const l = g.createLinearGradient(0, 0, 0, 256); l.addColorStop(0, "#3aa4ff"); l.addColorStop(1, "#c8f0ff"); g.fillStyle = l; g.fillRect(0, 0, 256, 256); g.fillStyle = "#fff"; for (const [x, y, r] of [[80, 120, 26], [110, 106, 32], [144, 122, 24], [190, 190, 20], [214, 184, 24]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); } g.fillStyle = "#4cc06a"; g.beginPath(); g.arc(60, 290, 90, 0, 7); g.fill(); });
    for (const [x, y] of PORTS) { nb.add(new THREE.CircleGeometry(0.62, 40), um("esPortM", { map: sky, color: new THREE.Color(1.08, 1.05, 1) }), TRS(x, y, Z + 0.03)); w.add(ringZ(0.68, 0.12, 0, 0, 0, 48, 14), m, TRS(x, y, Z + 0.05), P.white); }
    // side walls
    w.add(ramp(rbox(0.2, 7, 8, 0.02), TRS(X0 - 0.1, 3.5, 0), P.mintLo, P.mint), m); w.add(ramp(rbox(0.2, 7, 8, 0.02), TRS(X1 + 0.1, 3.5, 0), P.sunDk, P.sun), m); for (let j = 0; j < 5; j++) w.add(ramp(rbox(0.2, 1.5, 1.2, 0.1, 5), TRS(X0 + 0.08, 0.8, Z + 0.9 + j * 1.28), mulH(P.sun, 0.75), P.sun), m);
    // the start mat (PAL) + BEAN's round mat
    b.add(cylY(0.36, 0.02, 0, 0, 0, 44), m, TRS(0.0, 0.006, 0.02), P.white); b.add(cylY(0.31, 0.02, 0, 0, 0, 44), m, TRS(0.0, 0.014, 0.02), P.mat); b.add(rbox(0.6, 0.02, 0.62, 0.008), m, TRS(-0.72, 0.006, -0.05), P.sun);
    // gym things at the back: fat balls, a solid step box, drawers
    for (const [x, z, r, c] of [[-2.6, -2.4, 0.5, "#5a7bff"], [-3.6, -1.9, 0.62, "#ff6f5c"], [-1.75, -2.75, 0.34, "#ffffff"], [1.1, -2.7, 0.42, "#ff8f3c"]] as [number, number, number, string][]) { b.add(ramp(sph(r, 0, 0, 0, 1, 1, 1, 32), TRS(x, r, z), mulH(c, 0.6), c), m); b.add(ringZ(r * 0.99, r * 0.05, 0, 0, 0, 48, 8), m, TRS(x, r, z, 0.5, 1.2), P.white); }
    b.add(ramp(rbox(1.3, 0.62, 0.8, 0.1, 5), TRS(2.2, 0.31, -2.5), mulH(P.mintDk, 0.6), P.mintDk), m); b.add(rbox(1.36, 0.14, 0.86, 0.06), m, TRS(2.2, 0.66, -2.5), P.white); for (let i = 0; i < 3; i++) b.add(ramp(sph(0.17, 0, 0, 0, 1, 1, 1, 20), TRS(1.8 + 0.4 * i, 0.9, -2.5), mulH(P.glass[i], 0.7), P.glass[i]), m);
    void hash2; void SIGN_C;
    // THE PAD: one huge soft cushion (striped), hinged at its back
    const pb = new Bat(); for (let i = 0; i < 4; i++) pb.add(ramp(rbox(0.7, 0.66, 2.7, 0.2, 7), TRS(0.35, 0.36 + i * 0.64, 0), mulH(i % 2 ? P.white : P.coral, 0.8), i % 2 ? P.white : P.coral), m); pb.build(this.pad, true); this.pad.position.set(PAD_X, 0, -0.3); this.root.add(this.pad); b.add(rbox(0.4, 2.7, 2.9, 0.1), m, TRS(PAD_X + 0.86, 1.35, -0.3), P.mintLo);
    b.build(this.root, true); w.build(this.root, false); nb.build(this.root, false, NOINK);
  }
  update(f: number) { const k = padAt(f); this.pad.scale.set(1 - 0.3 * k, 1 + 0.05 * k, 1 + 0.06 * k); this.pad.position.x = PAD_X + 0.7 * 0.3 * k; }
}
