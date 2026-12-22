// OWNER: agent b (props). THE WALL SIGN of the test hall: a big mint board; "IT WILL NOT" / "MOVE" land on it word by word as fat 3D plates (story signAt). G7: the only text in the film.
import * as THREE from "three";
import { Batch, T, rbox, mesh, tmat, canvasTex } from "./props_kit";
import { OV_FONT, OV_CAP_EM, textW } from "./ov_kit";
import { SIGN_C, SIGN_WH, signAt, ES_PAL as P } from "./story";
const [W, H] = SIGN_WH, PX = 300, C1 = H * 0.27, C2 = H * 0.36;
/** word, cap height (m), centre x, y (m, on the board) */
const row = ["IT", "WILL", "NOT"], gap = 0.3 * C1, ww = (s: string, cap: number) => textW(s, cap / OV_CAP_EM), tot = row.reduce((a, s) => a + ww(s, C1), 0) + 2 * gap, K = Math.min(1, (W * 0.88) / tot);
const WORDS3: [string, number, number, number][] = (() => { let x = (-tot * K) / 2; const o = row.map((s): [string, number, number, number] => { const w = ww(s, C1) * K, c = x + w / 2; x += w + gap * K; return [s, C1 * K, c, H * 0.23]; }); return [...o, ["MOVE", C2, 0, -H * 0.2]]; })();
export class WallSign {
  root = new THREE.Group(); private ws: THREE.Mesh[];
  constructor(parent: THREE.Object3D) {
    const b = new Batch(0.3); b.add(T(rbox(W + 0.16, H + 0.16, 0.12, 0.05, 4), 0, 0, -0.07), P.mintLo); b.add(T(rbox(W, H, 0.1, 0.045, 4), 0, 0, -0.03), "#177a78"); for (const x of [-1, 1]) for (const y of [-1, 1]) b.add(T(rbox(0.09, 0.09, 0.05, 0.022), x * (W / 2 - 0.09), y * (H / 2 - 0.09), 0.03), P.sun, "gloss"); b.build(this.root);
    this.ws = WORDS3.map(([s, cap, x, y], i) => { const w = ww(s, cap) + cap * 0.3, h = cap * 1.45, tx = canvasTex("esSign" + i, Math.ceil(w * PX), Math.ceil(h * PX), (g) => { const fs = (cap / OV_CAP_EM) * PX; g.font = `900 ${fs}px ${OV_FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round"; const X = (w * PX) / 2, Y = (h * PX) / 2 + (cap * PX) / 2; g.lineWidth = cap * PX * 0.2; g.strokeStyle = "#0d3f4a"; g.strokeText(s, X, Y); g.fillStyle = i === 3 ? "#ffd23a" : "#ffffff"; g.fillText(s, X, Y); }); const m = mesh(new THREE.PlaneGeometry(w, h), tmat(tx, 0.45, { transparent: true, alphaTest: 0.35 }), false); m.position.set(x, y, 0.04); this.root.add(m); return m; });
    this.root.position.set(...SIGN_C); parent.add(this.root);
  }
  update(on: boolean, f: number) { this.root.visible = on; this.ws.forEach((m, i) => { const S = signAt(i, f); m.visible = S.k > 0.01; m.scale.set(Math.max(1e-3, S.k * (1 - 0.7 * S.sq)), Math.max(1e-3, S.k * (1 + S.sq)), 1); m.position.z = 0.04 + 0.5 * Math.max(0, S.k - 1); }); }
}
