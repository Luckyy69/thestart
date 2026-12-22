// OWNER: agent b (props). THE SLED of the test hall: one wide flat heavy platform that sits flush on the floor. It NEVER moves (story SLED_MOVE = 0): that is the point.
import * as THREE from "three";
import { Batch, T, rbox, mesh, tmat, canvasTex } from "./props_kit";
import { TEST, SLED_H, SLED_X, SLED_Z, SLED_MOVE, ES_PAL as P } from "./story";
export class Sled {
  root = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    const b = new Batch(0.24), w = SLED_X[1] - SLED_X[0], d = SLED_Z[1] - SLED_Z[0], cx = (SLED_X[0] + SLED_X[1]) / 2, cz = (SLED_Z[0] + SLED_Z[1]) / 2;
    // a dark rubber foot all the way round, the blue body, a fat yellow rim; three flat inset panels on the front
    b.add(T(rbox(w + 0.08, 0.045, d + 0.08, 0.02), cx, 0.0225, cz), "#1c2468"); b.add(T(rbox(w, SLED_H - 0.03, d, 0.03, 4), cx, (SLED_H - 0.03) / 2 + 0.01, cz), P.sledSide, "gloss"); b.add(T(rbox(w + 0.06, 0.05, d + 0.06, 0.024, 4), cx, SLED_H - 0.026, cz), P.sun, "gloss");
    b.build(this.root);
    // the deck: flat painted discs (no bumps), a soft sheen, darker toward the edges
    const deck = canvasTex("esDeck", 1536, 928, (g) => { const W = 1536, H = 928; g.fillStyle = "#4a68f0"; g.fillRect(0, 0, W, H); const p = 116; for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) { const x = (i + (j % 2 ? 0.5 : 0)) * p + 14, y = j * p + 58; g.fillStyle = "#3a52cc"; g.beginPath(); g.ellipse(x, y + 5, 36, 36, 0, 0, 7); g.fill(); g.fillStyle = "#7f9aff"; g.beginPath(); g.ellipse(x, y, 34, 34, 0, 0, 7); g.fill(); } const r = g.createRadialGradient(W * 0.36, H * 0.4, 0, W * 0.36, H * 0.4, W * 0.6); r.addColorStop(0, "rgba(255,255,255,.28)"); r.addColorStop(0.5, "rgba(255,255,255,.04)"); r.addColorStop(1, "rgba(20,20,90,.3)"); g.fillStyle = r; g.fillRect(0, 0, W, H); });
    const g = new THREE.PlaneGeometry(w - 0.1, d - 0.1); g.rotateX(-Math.PI / 2); this.root.add(mesh(T(g, cx, SLED_H + 0.0015, cz), tmat(deck, 0.24, { specular: new THREE.Color(0.3, 0.3, 0.3), shininess: 50 }), false)); this.root.position.set(...TEST); parent.add(this.root);
  }
  update(on: boolean, f: number) { this.root.visible = on; this.root.position.x = TEST[0] + SLED_MOVE(f); }
}
