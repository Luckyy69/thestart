// OWNER: agent a (sets). THE DRIVE-IN CINEMA. CINE = the grass + the screen's wide stepped stage house (the picture itself: props_screen.ts); LOT = what the viewers have behind them: wide low snack
// houses with glowing windows, round bushes, the far skyline. The same facade builder + window materials as the street.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { hm } from "./sets_mat";
import { CINE, LOT, SCREEN_C, SCREEN_SIZE, PK_PAL as P, hash2 } from "./story";
import { facade, roadMesh, MATS } from "./sets_street";
export class CinemaShell {
  root = new THREE.Group(); private a = new THREE.Group(); private b = new THREE.Group();
  constructor() {
    this.root.add(this.a, this.b); const wall = hm("pkWall", { vertexColors: true }), A = new Bat(), B = new Bat(), [w, h] = SCREEN_SIZE, [sx, sy, sz] = SCREEN_C;
    // the screen house: a chunky violet frame with a bulb row, a wide stage under it, stepped wings
    A.rbox(wall, w + 1.0, h + 1.0, 1.2, 0.34, TRS(sx, sy, sz - 0.72), P.violWall); for (let i = 0; i < 16; i++) for (const s of [-1, 1]) A.sph(MATS.N(), TRS(sx - w / 2 + (i / 15) * w, sy + s * (h / 2 + 0.26), sz - 0.06, 0, 0, 0, 0.1), 12, i % 2 ? P.lantern2 : "#ff7ab8");
    A.rbox(wall, w + 3, 1.0, 1.8, 0.2, TRS(sx, 0.5, sz), P.magWall); for (let i = 0; i < 12; i++) A.rbox(wall, (w + 2.6) / 12, 0.7, 0.2, 0.1, TRS(sx - (w + 2.6) / 2 + ((i + 0.5) * (w + 2.6)) / 12, 0.52, sz + 0.92), i % 2 ? P.awnB : P.awnA);
    for (const s of [-1, 1]) { A.rbox(wall, 3.4, 4.2, 1.4, 0.3, TRS(sx + s * (w / 2 + 2.1), 2.1, sz - 1.0), P.blueWall); A.rbox(wall, 3.0, 2.6, 1.4, 0.3, TRS(sx + s * (w / 2 + 4.6), 1.3, sz - 0.8), P.turqWall); }
    
    A.build(this.a, false); this.a.add(roadMesh(40, 26, CINE[0], 6));
    // the lot's back row (seen behind the viewers): snack houses with lit windows, bushes, the skyline
    const z = LOT[2] - 9.5; facade(B, TRS(LOT[0] - 9.4, 0.4, z), 6, 4.1, P.blueWall, 61, "L", { awn: "#ffb52a" }); facade(B, TRS(LOT[0] - 3.2, 0.4, z - 0.4), 6.2, 4.1, P.turqWall, 62, "L", { awn: "#ff8a3a" }); facade(B, TRS(LOT[0] + 3.2, 0.4, z), 6, 4.1, P.violWall, 63, "R", { awn: "#36c8e0" });
    // the far skyline over the flat snack roofs, violet to blue, warm windows
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) { const q = hash2(i + r * 11, 31), w = 3.6 + 1.8 * q, h2 = 6.2 + r * 2.6 + 2.8 * hash2(i, r + 33), x = LOT[0] + (i - 4) * 4.6 + r * 2, zz = z - 9 - r * 8, c = ["#4a3ac8", "#8a3ab8", "#2a6ac8", "#c04a9a"][(i + r) % 4]; B.rbox(wall, w, h2, 3, 0.2, TRS(x, h2 / 2, zz), c); for (let u = 0; u < 3; u++) for (let v = 0; v < 4; v++) if (hash2(i * 5 + u, v + r * 3) > 0.3) B.rbox(u % 2 ? MATS.L() : MATS.R(), 0.62, 0.66, 0.08, 0.1, TRS(x + (u - 1) * (w / 3.4), h2 - 0.9 - v * 1.2, zz + 1.53), v % 2 ? P.winHot : "#ffe09a"); }
    for (let i = 0; i < 26; i++) { const x = LOT[0] - 7 + i * 0.56, q = hash2(i, 9); B.sph(wall, TRS(x, 0.55 + 0.2 * q, z + 1.6 + 0.4 * q, 0, 0, 0, [0.55, 0.5 + 0.15 * q, 0.45]), 16, i % 3 ? "#1f8a7a" : "#2fb88a"); }
    // the raised rows (the ground steps up behind)
    B.rbox(wall, 30, 1.44, 7.5, 0.2, TRS(LOT[0], 0, LOT[2] - 5.0), "#4a3aa8");
    B.build(this.b, false); this.b.add(roadMesh(30, 16, LOT[0], LOT[2] + 6.6));
  }
  update(_f: number) {}
}
