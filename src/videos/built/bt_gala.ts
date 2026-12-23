// OWNER: lead (sets). THE AWARD GALA in the brain: a wide staircase with glowing edges, broad velvet curtains, a giant square arch of steady square lamps, the foot-light wall in front of MINI, the rolling platform with the same terrible chair, THE GIGANTIC GOLDEN FRAME.
// The glow is soft and round (no beams).
import * as THREE from "three";
import { Bat, TRS } from "./bt_bat";
import { cleanMat, landMat } from "./bt_mat";
import { ramp } from "./bt_skit";
import { rbox, extrude } from "./bt_pkit";
import { Glows } from "./bt_glow";
import { NOINK } from "../bridge/ink";
import { Chair } from "./bt_chair";
import { GALA, GCHAIR, RAIL, rollAt, prizeAt, gloryAt, SHOTS, smooth } from "./story";
const SH = 0.42;
export class Gala {
  root = new THREE.Group(); private roll = new THREE.Group(); private chair: Chair; private prize = new THREE.Group(); private gl: Glows; private hot: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, G = cleanMat(), L = landMat(), b = new Bat(), st = GCHAIR[1]; R.position.set(...GALA);
    // the foot-light wall
    b.box(L, -4, -0.8, RAIL.z0 + 0.02, 4, RAIL.top - 0.1, RAIL.z1 - 0.05, "#3a1470"); b.rbox(G, 8, 0.11, RAIL.z1 - RAIL.z0, 0.03, TRS(0, RAIL.top - 0.055, (RAIL.z0 + RAIL.z1) / 2), "#6a2ab8", 3); b.rbox(G, 8, 0.055, 0.05, 0.02, TRS(0, RAIL.top - 0.15, RAIL.z1 - 0.02), "#ffc83a", 3); b.add(ramp(rbox(8, 0.6, 0.05, 0.01, 1), TRS(0, RAIL.top - 0.5, RAIL.z1 - 0.04), "#3f1680", "#5a22a4"), L); for (let i = -4; i <= 4; i++) { b.rbox(G, 0.5, 0.26, 0.05, 0.03, TRS(i * 0.7, 0.46, RAIL.z1), "#ffc83a", 3); b.rbox(G, 0.4, 0.17, 0.05, 0.02, TRS(i * 0.7, 0.46, RAIL.z1 + 0.015), "#e0268c", 3); }
    // the show stage + the staircase
    b.box(L, -5, -0.2, -2.0, 5, st - 0.02, -0.2, "#5a1c8a"); b.rbox(G, 10, 0.07, 1.8, 0.02, TRS(0, st - 0.035, -1.1), "#8a38c8", 2); b.rbox(G, 10, 0.12, 0.06, 0.02, TRS(0, st - 0.05, -0.19), "#ffd23c", 3);
    const N = 5; for (let i = 0; i < N; i++) { const y = st + SH * (i + 1), z = -2.0 - 0.6 * i, w = 7.4 - 0.34 * i; b.box(L, -w / 2, st - 0.1, z - 0.8, w / 2, y - 0.05, z, i % 2 ? "#7a1c74" : "#8a2080"); b.rbox(G, w, 0.07, 0.82, 0.02, TRS(0, y - 0.035, z - 0.4), "#e0509a", 2); }
    // the back wall: big calm nested squares, the arch, the curtains
    b.box(G, -7, 0, -6.6, 7, 9, -6.4, "#30105e"); [[3.1, "#451a86"], [2.4, "#5f24a8"], [1.7, "#8230c4"]].forEach(([s, c], i) => b.rbox(G, s as number, s as number, 0.08, 0.05, TRS(0, 4.2, -6.36 + i * 0.05), c as string, 3));
    for (const s of [-1, 1]) { b.add(ramp(rbox(0.5, 6.0, 0.5, 0.06, 3), TRS(s * 1.85, 3.0, -5.7), "#c87a1e", "#ffd04a"), G); for (let i = 0; i < 5; i++) { const x = s * (1.42 + 0.42 * i); b.add(ramp(rbox(0.5, 8.2, 0.34, 0.15, 5), TRS(x, 4.2, -2.6 + 0.12 * (i % 2)), "#7a0f44", "#e0285e"), G); } b.rbox(G, 2.4, 0.26, 0.5, 0.04, TRS(s * 2.25, 2.5, -2.4), "#ffc83a", 3); }
    b.add(ramp(rbox(4.2, 0.5, 0.5, 0.06, 3), TRS(0, 6.1, -5.7), "#ffc23a", "#ffe07a"), G);
    { const q = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 0.34 : 0.62; if (i) q.lineTo(Math.cos(a) * r, Math.sin(a) * r); else q.moveTo(Math.cos(a) * r, Math.sin(a) * r); } q.closePath(); b.add(ramp(extrude(q, 0.16, 0.05, 3), TRS(0, 4.2, -6.1), "#ff9a2a", "#ffe07a"), G); }
    b.build(R, true);
    // the square lamps of the arch + of the stairs (steady)
    this.hot = new THREE.MeshBasicMaterial({ color: "#ffe9a0", fog: false }); const lamp = new THREE.InstancedMesh(rbox(0.26, 0.26, 0.08, 0.05, 2), this.hot, 40), M = new THREE.Matrix4(); let n = 0; for (const s of [-1, 1]) for (let i = 0; i < 9; i++) lamp.setMatrixAt(n++, M.makeTranslation(s * 1.85, 1.4 + i * 0.52, -5.42)); for (let i = 0; i < 7; i++) lamp.setMatrixAt(n++, M.makeTranslation(-1.5 + i * 0.5, 6.1, -5.42)); lamp.count = n; lamp.frustumCulled = false; lamp.layers.set(NOINK); R.add(lamp);
    const ln = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 0.05, 0.03), this.hot, N); for (let i = 0; i < N; i++) { ln.setMatrixAt(i, M.makeScale(7.3 - 0.34 * i, 1, 1).setPosition(0, st + SH * (i + 1) - 0.1, -1.98 - 0.6 * i + 0.02)); } ln.frustumCulled = false; ln.layers.set(NOINK); R.add(ln);
    // THE ROLLING PLATFORM + the chair
    const p = new Bat(); p.rbox(G, 0.98, 0.13, 0.78, 0.035, TRS(0, 0.12, 0), "#ffc83a", 4); p.rbox(G, 0.86, 0.05, 0.66, 0.02, TRS(0, 0.19, 0), "#e0268c", 3); for (const x of [-0.36, 0.36]) p.rbox(G, 0.14, 0.09, 0.5, 0.03, TRS(x, 0.045, 0), "#2a1450", 3); p.build(this.roll, true); this.chair = new Chair(this.roll); this.roll.position.set(...GCHAIR); R.add(this.roll);
    // THE GOLDEN FRAME: one gigantic square moulding
    const F = new Bat(), W = 1.22, H = 1.62, t = 0.15, z = 0; for (const s of [-1, 1]) { F.add(ramp(rbox(t, H, 0.13, 0.03, 4), TRS((s * (W - t)) / 2, H / 2, z), "#d8861e", "#ffd860"), G); F.rbox(G, t * 0.36, H - 0.3, 0.15, 0.015, TRS((s * (W - t)) / 2, H / 2, z), "#fff0a0", 3); } for (const y of [t / 2, H - t / 2]) { F.rbox(G, W, t, 0.13, 0.03, TRS(0, y, z), y < 1 ? "#e8981e" : "#ffd04a", 4); F.rbox(G, W - 0.3, t * 0.36, 0.15, 0.015, TRS(0, y, z), "#fff0a0", 3); } for (const x of [-1, 1]) for (const y of [0, 1]) { F.rbox(G, 0.25, 0.25, 0.18, 0.04, TRS(x * (W / 2 - 0.075), y ? H - 0.075 : 0.1, z), "#ffd860", 4); F.rbox(G, 0.12, 0.12, 0.05, 0.02, TRS(x * (W / 2 - 0.075), y ? H - 0.075 : 0.1, z + 0.09, 0, 0, Math.PI / 4), "#e0268c", 3); } F.build(this.prize, true); R.add(this.prize);
    this.gl = new Glows(R, [{ p: new THREE.Vector3(GALA[0] + GCHAIR[0], 1.55, -1.7), s: 3.4 }, { p: new THREE.Vector3(GALA[0], 4.2, -6.2), s: 6 }], 0.3, true);
  }
  update(id: number, f: number) {
    const x = rollAt(f); this.roll.position.set(GCHAIR[0] + x, GCHAIR[1], GCHAIR[2]); this.chair.update(f, [0, 0.215, 0], 0.36, 0.98); const P = prizeAt(f); this.prize.visible = f >= 604; this.prize.position.set(GCHAIR[0] * 0.98, GCHAIR[1] + P.y, -0.5); this.prize.rotation.z = P.rot; this.prize.scale.set(1 - 0.5 * P.sq, 1 + P.sq, 1);
    const g = gloryAt(f), k = 0.9 + 0.1 * smooth((f - 614) / 6); void SHOTS; void id; this.hot.color.set("#ffdc8a").multiplyScalar(k * 1.02); this.gl.col(0, new THREE.Color("#ffb040"), 0.75 * g); this.gl.col(1, new THREE.Color("#c050ff"), 0.22); this.gl.commit(true);
  }
}
