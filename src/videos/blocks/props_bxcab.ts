// OWNER: agent b (props). THE GAME CABINET: friendly, chunky, all round corners: a gradient body, a cream side trim, a scalloped topper with a star, a deep round bezel with a
// glass glint, a soft panel with two FLAT round buttons (no joystick, no cords), round speaker dots. Its little screen plays OUR game: straight crate runs only.
import * as THREE from "three";
import { BX_PAL as P, CAB_K, CABINET_C, CABINET_SIZE, SCREEN_R, cabinetAt, BC, Stamp } from "./story";
import { Dyn, canvasTex, decal, rbox, cylZ, ringZ, sph, T, merge, tint } from "./props_kit";
import { dk, lt, tintY, rimMat, drawStamp, contact } from "./props_bxcrate";
const cols = Object.values(BC), ST: Stamp[] = ["star", "leaf", "drop", "moon"];
export class Cabinet {
  g = new THREE.Group(); private scr = new Dyn(384, 384); private sm: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D) {
    const [w, h, d] = CABINET_SIZE, y = 1.42, x = -0.02, q: THREE.BufferGeometry[] = [], z = d / 2;
    q.push(tintY(T(rbox(w, h - 0.06, d, 0.2, 7), 0, h / 2 + 0.03, 0), dk(P.cab, 0.62), lt(P.cab, 0.14), 0, h));
    q.push(tint(T(rbox(w * 0.98, 0.17, d * 1.02, 0.075, 5), 0, 0.085, 0), dk(P.cabDk, 0.6)));
    // the topper: a gold rounded sign board with round bulbs
    q.push(tintY(T(rbox(w * 0.74, 0.22, 0.1, 0.048, 5), 0, h - 0.17, z), dk(P.cabRing, 0.75), lt(P.cabRing, 0.2), h - 0.3, h - 0.05));
    for (const s of [-1, 1]) for (const k of [0.19, 0.265]) q.push(tint(sph(0.024, s * k, h - 0.17, z + 0.055, 1, 1, 0.6, 18), "#fff6de"));
    // the screen's deep bezel
    q.push(tint(T(rbox(w * 0.88, 0.7, 0.05, 0.024, 4), 0, y, z + 0.0), dk(P.cabDk, 0.82)));
    q.push(tint(T(ringZ(SCREEN_R + 0.03, 0.055, 0, 0, 0, 64, 20).scale(1, 1, 0.8), x, y, z + 0.024), P.cabRing));
    // the panel + the two flat buttons in cream collars
    q.push(tintY(T(rbox(w * 0.9, 0.3, 0.1, 0.048, 5), 0, 0.86, z - 0.012), dk(P.cabDk, 0.7), lt(P.cabDk, 0.15), 0.7, 1.0));
    for (const [bx, c] of [[-0.2, P.btnA], [0.2, P.btnB]] as [number, string][]) { q.push(tint(cylZ(0.112, 0.03, bx, 0.86, z + 0.034, 44), "#fff0d4")); q.push(tintY(cylZ(0.09, 0.045, bx, 0.86, z + 0.046, 44), dk(c, 0.75), lt(c, 0.12), 0.77, 0.95)); }
    // the lower front: a lighter round-cornered door with speaker dots
    q.push(tintY(T(rbox(w * 0.7, 0.36, 0.06, 0.028, 4), 0, 0.44, z), P.cab, lt(P.cab, 0.22), 0.26, 0.62));
    for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) q.push(tint(cylZ(0.026, 0.02, (k - 1.5) * 0.11, 0.39 + r * 0.1, z + 0.03, 22), dk(P.cabDk, 0.55)));
    const m = new THREE.Mesh(merge(q, true), rimMat("gloss", 0.22, 0.45)); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.g.add(m);
    this.sm = new THREE.MeshBasicMaterial({ map: this.scr.tex }); const s = new THREE.Mesh(new THREE.CircleGeometry(SCREEN_R, 64), this.sm); s.position.set(x, y, z + 0.032); this.g.add(s);
    // painted light: the glass glint, the star on the topper, gloss on the shoulders + buttons
    const glass = decal(SCREEN_R * 2, SCREEN_R * 2, canvasTex("bxGlass", 256, 256, (g) => { g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.6)"; g.lineWidth = 15; g.beginPath(); g.arc(128, 128, 104, 1.12 * Math.PI, 1.36 * Math.PI); g.stroke(); g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc(103, 27, 7.5, 0, 7); g.fill(); })); glass.position.set(x, y, z + 0.04); this.g.add(glass);
    const star = decal(0.2, 0.2, canvasTex("bxCabStar", 128, 128, (g) => drawStamp(g, "star", 64, 66, 44, "#c93a5c"))); star.position.set(0, h - 0.17, z + 0.056); this.g.add(star);
    const gl = decal(w, h, canvasTex("bxCabGloss", 430, 1000, (g) => { g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.7)"; g.lineWidth = 17; g.beginPath(); g.moveTo(26, 330); g.lineTo(26, 120); g.quadraticCurveTo(28, 48, 84, 32); g.stroke(); g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(26, 372, 9, 0, 7); g.fill(); for (const bx of [-0.2, 0.2]) { g.lineWidth = 9; g.beginPath(); g.arc(215 + bx * 512, 1000 - 0.86 * 513, 33, 1.1 * Math.PI, 1.5 * Math.PI); g.stroke(); } })); gl.position.set(0, h / 2, z + 0.072); this.g.add(gl);
    const cs = contact(w * 1.5, d * 1.9); cs.position.y = 0.012; this.g.add(cs);
    this.g.position.set(...CABINET_C); parent.add(this.g); this.update(0);
  }
  update(t: number) {
    const A = cabinetAt(t), n = Math.floor(A.step) % 8; this.g.scale.set(CAB_K * (1 - 0.5 * A.boing), CAB_K * (1 + A.boing), CAB_K); this.sm.color.setScalar(0.95 * A.glow);
    this.scr.set("s" + n, (g) => {
      const q = g.createRadialGradient(192, 170, 20, 192, 192, 210); q.addColorStop(0, "#4a36b8"); q.addColorStop(0.6, "#2c1f86"); q.addColorStop(1, "#170f4a"); g.fillStyle = q; g.fillRect(0, 0, 384, 384);
      g.fillStyle = "rgba(255,240,200,0.5)"; for (const [a, b] of [[90, 90], [300, 80], [60, 200], [330, 190], [250, 40]]) { g.beginPath(); g.arc(a, b, 4, 0, 7); g.fill(); }
      const U = 58, X0 = 192 - 2.5 * U, run = (c: number, y: number, w: number, k: number, hot = false) => {
        const x = X0 + c * U; g.fillStyle = "#160c38"; g.beginPath(); g.roundRect(x - 1, y - 1, w * U + 2, U + 2, 17); g.fill(); g.fillStyle = hot ? "#ffe9a0" : cols[k % 6]; g.beginPath(); g.roundRect(x + 4, y + 4, w * U - 8, U - 8, 13); g.fill();
        g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.roundRect(x + 11, y + 10, w * U - 32, 7, 4); g.fill(); for (let i = 0; i < w; i++) drawStamp(g, ST[k % 4], x + (i + 0.5) * U, y + U / 2 + 3, 13, "#fff6de");
      };
      // 0-5: the pink run comes down and slots in; 6: the row glows; 7: it is gone and the stack has dropped
      const base = 270; if (n < 7) { run(0, base, 2, 0, n === 6); run(4, base, 1, 2, n === 6); run(0, base - U, 1, 3); run(2, n < 6 ? 34 + n * 45 : base, 2, 5, n === 6); } else run(0, base, 1, 3);
    });
  }
}
