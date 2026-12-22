// OWNER: agent a (sets). THE HILL (shot 4), on the outdoors ground (terrAt): the hen's flat-topped mossy rock, round boulders + soft violet bushes that frame the stage. The middle stays
// free: THE stands on the rise (props), the letters tumble past at the sides.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph } from "./props_kit";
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
    b.add(ramp(rbox(1.0, BALE_TOP, 0.8, 0.17, 6), TRS(HEN_HILL[0] - 0.16, HILL[1] + BALE_TOP / 2 - 0.02, HEN_HILL[2]), "#54449a", P.rock), m); b.add(ramp(rbox(1.04, 0.13, 0.84, 0.06, 5), TRS(HEN_HILL[0] - 0.16, HILL[1] + BALE_TOP - 0.065, HEN_HILL[2]), "#2a7f64", "#79c47c"), m);
    // moss dabs + tiny blossoms on the rock (painted, no outline)
    const fb = new Bat(), fm = hm("egFl", { vertexColors: true }), RX = HEN_HILL[0] - 0.16, RY = HILL[1] + BALE_TOP; for (let i = 0; i < 34; i++) fb.add(sph(0.05, 0, 0, 0, 1.5 + hash2(i, 3), 0.12, 0.9, 10), fm, TRS(RX + (hash2(i, 1) - 0.5) * 0.88, RY, HEN_HILL[2] + (hash2(i, 2) - 0.5) * 0.66, hash2(i, 4) - 0.5), ["#9be08c", "#57a870", "#c4f0a0"][i % 3]);
    for (const [x, z, c] of [[-0.4, 0.3, 0], [-0.44, 0.12, 1], [-0.3, 0.33, 1], [0.42, 0.32, 0]]) { tuft(fb, fm, RX + x, RY, HEN_HILL[2] + z, 0.09, x * 40, 4, "#2a7f74", "#a4ec98"); blossom(fb, fm, [RX + x, RY + 0.07, HEN_HILL[2] + z + 0.03], 0.022, c ? "#ff86c0" : "#fff2ff"); }
    for (let i = 0; i < 9; i++) b.add(sph(0.05 + 0.04 * hash2(i, 1), 0, 0, 0, 1.2, 0.9, 0.5, 12), m, TRS(HEN_HILL[0] - 0.6 + 0.11 * i, HILL[1] + BALE_TOP - 0.13 - 0.05 * hash2(i, 2), HEN_HILL[2] + 0.41), "#69b874");
    for (const [x, z, s] of [[-3.6, -2.2, 0.75], [-4.4, -2.9, 1.0], [3.7, -2.4, 0.8], [4.7, -3.2, 1.1], [-6.6, -6.5, 1.3], [7.0, -7.0, 1.4], [2.9, -1.6, 0.42], [-2.9, -1.4, 0.4]]) b.add(ramp(sph(0.62 * s, 0, 0, 0, 1.15, 0.85, 0.9, 26), TRS(HILL[0] + x, at(x, z) + 0.28 * s, HILL[2] + z, x), "#4a3a90", mixH(P.rock, P.rockHi, hash2(x, z))), m);
    for (const [x, z, s] of [[-5.4, -3.8, 1.1], [5.8, -4.2, 1.2], [-7.6, -9, 1.6], [8.6, -9.5, 1.8]]) for (const [dx, dy, r] of [[-0.4, 0.3, 0.45], [0.4, 0.32, 0.46], [0, 0.6, 0.5]]) b.add(ramp(sph(r * s, 0, 0, 0, 1, 0.95, 0.9, 22), TRS(HILL[0] + x + dx * s, at(x, z) + dy * s, HILL[2] + z), "#2a7a6a", "#6fd07a"), m);
    b.build(this.root, true); fb.build(this.root, false, NOINK);
  }
}
