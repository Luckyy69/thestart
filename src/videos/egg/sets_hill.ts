// OWNER: agent a (sets). THE HILL (shot 4), on the outdoors ground (terrAt): the hen's flat-topped mossy rock, round boulders + soft violet bushes that frame the stage. The middle stays
// free: THE stands on the rise (props), the letters tumble past at the sides.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { sph } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { hm } from "./sets_mat";
import { landMat } from "./sets_ground";
import { groundAt } from "./sets_layout";
import { ramp, mixH, tuft, blossom } from "./sets_egkit";
import { HILL, HEN_HILL, BALE_TOP, EG_PAL as P, hash2 } from "./story";
export class HillShell {
  root = new THREE.Group();
  constructor() {
    const m = landMat(), b = new Bat(), at = (x: number, z: number) => groundAt(HILL[0] + x, HILL[2] + z);
    // the hen's rock: a fat soft slab, moss on top, a small step beside it
    const stone = (rx: number, ry: number, rz: number, cut: number, seed: number) => { const g = sph(1, 0, 0, 0, 1, 1, 1, 44), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.07 * Math.sin(x * 4.1 + seed) * Math.cos(z * 3.7 + seed * 2) + 0.045 * Math.sin(y * 6 + x * 5 + seed); let Y = y * ry * n; if (Y > cut) Y = cut + 0.1 * (Y - cut); p.setXYZ(i, Math.sign(x) * Math.pow(Math.abs(x), 0.86) * rx * n, Y, Math.sign(z) * Math.pow(Math.abs(z), 0.86) * rz * n); } g.computeVertexNormals(); return g; };
    b.add(ramp(stone(0.62, 0.72, 0.5, BALE_TOP - 0.1, 1.3), TRS(HEN_HILL[0] - 0.16, HILL[1] + 0.06, HEN_HILL[2]), "#6b6580", "#b4aebf"), m); b.add(ramp(stone(0.36, 0.3, 0.28, 0.24, 4), TRS(HEN_HILL[0] - 0.62, HILL[1] + 0.05, HEN_HILL[2] + 0.36), "#5f5a74", "#a59fb4"), m); b.add(ramp(stone(0.24, 0.2, 0.2, 0.17, 7), TRS(HEN_HILL[0] + 0.24, HILL[1] + 0.03, HEN_HILL[2] + 0.44), "#6b6580", "#bdb7c6"), m);
    b.add(ramp(stone(0.5, 0.09, 0.38, 0.05, 2.2), TRS(HEN_HILL[0] - 0.16, HILL[1] + BALE_TOP - 0.05, HEN_HILL[2]), "#4a9a6c", "#8ad08a"), m);
    // moss dabs + tiny blossoms on the rock (painted, no outline)
    const fb = new Bat(), fm = hm("egFl", { vertexColors: true }), RX = HEN_HILL[0] - 0.16, RY = HILL[1] + BALE_TOP; for (let i = 0; i < 34; i++) fb.add(sph(0.05, 0, 0, 0, 1.5 + hash2(i, 3), 0.12, 0.9, 10), fm, TRS(RX + (hash2(i, 1) - 0.5) * 0.7, RY - 0.004, HEN_HILL[2] + (hash2(i, 2) - 0.5) * 0.46, hash2(i, 4) - 0.5), ["#9be08c", "#57a870", "#c4f0a0"][i % 3]);
    for (const [x, z, c] of [[-0.36, 0.2, 0], [-0.4, 0.05, 1], [0.36, 0.2, 0]]) { tuft(fb, fm, RX + x, RY, HEN_HILL[2] + z, 0.09, x * 40, 4, "#2a7f74", "#a4ec98"); blossom(fb, fm, [RX + x, RY + 0.07, HEN_HILL[2] + z + 0.03], 0.022, c ? "#ff86c0" : "#fff2ff"); }
    for (const [x, z, s] of [[-3.6, -2.2, 0.75], [-4.4, -2.9, 1.0], [3.7, -2.4, 0.8], [4.7, -3.2, 1.1], [-6.6, -6.5, 1.3], [7.0, -7.0, 1.4], [2.9, -1.6, 0.42], [-2.9, -1.4, 0.4]]) b.add(ramp(sph(0.62 * s, 0, 0, 0, 1.15, 0.85, 0.9, 26), TRS(HILL[0] + x, at(x, z) + 0.28 * s, HILL[2] + z, x), "#4a3a90", mixH(P.rock, P.rockHi, hash2(x, z))), m);
    for (const [x, z, s] of [[-5.4, -3.8, 1.1], [5.8, -4.2, 1.2], [-7.6, -9, 1.6], [8.6, -9.5, 1.8]]) for (const [dx, dy, r] of [[-0.4, 0.3, 0.45], [0.4, 0.32, 0.46], [0, 0.6, 0.5]]) b.add(ramp(sph(r * s, 0, 0, 0, 1, 0.95, 0.9, 22), TRS(HILL[0] + x + dx * s, at(x, z) + dy * s, HILL[2] + z), "#2a7a6a", "#6fd07a"), m);
    b.build(this.root, true); fb.build(this.root, false, NOINK);
  }
}
