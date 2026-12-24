// OWNER: lead (sets). RIGHT IN FRONT OF THE TWO GATES: LEFT = the treasure room, where the sloth already stands; RIGHT = the giant bowl of pudding, where BEAN lands.
import * as THREE from "three";
import { Bat } from "./lr_bat";
import { landMat } from "./lr_mat";
import { NOINK } from "../bridge/ink";
import { mixH } from "./lr_skit";
import { blk, courses, clump } from "./lr_blk";
import { signTex } from "./lr_cubes";
import { gold, goldBack, Pudding } from "./lr_riches";
import { GATES, NEAR, pudAt, BEAT } from "./story";
export class Gates {
  root = new THREE.Group(); private pud: Pudding;
  constructor() {
    const L = landMat(), R = this.root, B = new Bat(); R.position.set(...GATES); const HON: [string, string] = ["#c9793f", "#f2bf6c"], a = NEAR.x - NEAR.w / 2, b = NEAR.x + NEAR.w / 2, H = NEAR.h, TQ = "#28b8a8";
    B.box(L, -6, -0.2, -4, 6, 0, 4, "#e8ac66"); for (let i = -3; i <= 3; i++) blk(B, i * 1.1 - 0.53, i * 1.1 + 0.53, -0.1, 0.02, 0.2, 1.3, ["#e0a05c", i & 1 ? "#f4c47c" : "#fad08a"], 0.02);
    courses(B, -a, a, 0, H + 0.1, -3, 0, 3, 1, HON, { gap: 0.03, r: 0.05, seed: 12 }); blk(B, -4, 4, H, H + 1.6, -3, 0.0, [HON[1], "#ffd98e"], 0.06); blk(B, -4, 4, H + 0.6, H + 1.6, -3, 0.12, ["#e8a856", "#ffdc98"], 0.06);
    for (const s of [-1, 1]) { const X = (p: number, q: number): [number, number] => (s > 0 ? [p, q] : [-q, -p]); courses(B, ...X(b, 4), 0, H + 0.1, -3, 0, 3, 1, HON, { gap: 0.03, r: 0.05, seed: 13 + s });
      for (const [p, q, y0, y1] of [[a - 0.01, a + 0.075, 0, H], [b - 0.075, b + 0.01, 0, H], [a, b, H - 0.08, H + 0.01]] as number[][]) blk(B, ...X(p, q), y0, y1, -0.3, 0.05, [mixH(TQ, "#1a6a90", 0.4), TQ], 0.02);
      const c = s < 0 ? "#ffb52e" : "#1c9a78", e = s < 0 ? "#f0962a" : "#147a68"; B.box(L, ...((q) => [q[0], 0, -2.9, q[1], H, -2.8] as const)(X(a - 0.1, b + 0.1)), c); for (const x of [a - 0.02, b + 0.02]) B.box(L, s * x - 0.02, 0, -2.9, s * x + 0.02, H, -0.1, e);
      const g = new THREE.Group(), sb = new Bat(); blk(sb, -0.54, 0.54, -0.235, 0.235, -0.06, 0.06, s < 0 ? ["#e8901a", "#ffd23a"] : ["#1a8a7a", "#4ae0b8"], 0.04); sb.build(g, true); const t = s < 0 ? "LEFT" : "RIGHT", p = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.42), new THREE.MeshBasicMaterial({ fog: false, map: signTex("G" + t, 1020, 420, t, s < 0 ? "#ff9a1e" : "#14b090", "#ffffff", "#ffffff") })); p.position.z = 0.066; p.layers.set(NOINK); g.add(p); g.position.set(s * NEAR.x, H + 0.28, 0.2); R.add(g); }
    // the bowl: one wide square tub with a thick pink rim, plain front
    blk(B, a - 0.02, b + 0.02, 0, NEAR.rim - 0.1, -2.2, 0.06, ["#b8286a", "#f0508a"], 0.08); blk(B, a - 0.06, b + 0.06, NEAR.rim - 0.14, NEAR.rim, -2.2, 0.14, ["#ff80aa", "#ffc0d4"], 0.05);
    // the treasure's step for the sloth
    blk(B, -b, -a, 0, 0.26, -1.2, 0.1, ["#d8822a", "#ffc85a"], 0.03); blk(B, -b + 0.12, -a - 0.12, 0.2, 0.5, -0.95, -0.14, ["#1c8a96", "#4cd8c4"], 0.04); B.build(R, true);
    const Lf = new Bat(); for (const s of [-1, 1]) { clump(Lf, [s * 2.25, 0.05, 0.25], 0.62, 6, s * -20 - 55, s * -20 + 55, 46, 100 + s); clump(Lf, [s * 0.02, 0.02, 0.2], 0.42, 4, s * 30 - 40, s * 30 + 40, 40, 110 + s); } Lf.build(R, true);
    const gg = new THREE.Group(); gold(gg, NEAR.w - 0.12, H, 0.46); gg.position.set(-NEAR.x, 0.02, -1.0); R.add(gg); goldBack(R, -NEAR.x, H * 0.6, -2.7, NEAR.w + 0.2, H + 0.4);
    this.pud = new Pudding(NEAR.w + 0.02, NEAR.pud - NEAR.rim + 0.34, 2.0, 0.1); this.pud.mesh.position.set(NEAR.x, NEAR.rim - 0.34, -1.0); R.add(this.pud.mesh);
  }
  update(_id: number, f: number) { const p = pudAt(f); this.pud.set(p.a, p.ph, f < BEAT.splash ? 0 : p.dent * 0.6); }
}
