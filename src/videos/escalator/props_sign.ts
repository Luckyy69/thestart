// OWNER: agent b (props). THE WALL SIGN of the test hall: one big clean board in a fat cream frame; "IT WILL NOT" / "MOVE" are stamped onto it word by word (story signAt): thick letters with their own
// painted depth; the whole board gives a tiny wobble per stamp. Every word stays inside the frame at the peak of its pop. G7: the only text in the film.
import * as THREE from "three";
import { Batch, T, rbox, cylZ, mesh, tmat, canvasTex } from "./props_kit";
import { OV_FONT, OV_CAP_EM, textW } from "./ov_kit";
import { SIGN_C, SIGN_WH, signAt, jolt, smooth, BEAT, ES_PAL as P } from "./story";
const [W, H] = SIGN_WH, PX = 520, C1 = H * 0.27, C2 = H * 0.375;
/** word, cap height (m), centre x, y (m, on the board) */
const row = ["IT", "WILL", "NOT"], gap = 0.34 * C1, ww = (s: string, cap: number) => textW(s, cap / OV_CAP_EM), tot = row.reduce((a, s) => a + ww(s, C1), 0) + 2 * gap, K = Math.min(1.08, (W * 0.86) / tot);
const WORDS3: [string, number, number, number][] = (() => { let x = (-tot * K) / 2; const o = row.map((s): [string, number, number, number] => { const w = ww(s, C1) * K, c = x + w / 2; x += w + gap * K; return [s, C1 * K, c, H * 0.225]; }); return [...o, ["MOVE", C2, 0, -H * 0.19]]; })();
export class WallSign {
  root = new THREE.Group(); private ws: THREE.Mesh[]; private chalk: { g: CanvasRenderingContext2D; tx: THREE.CanvasTexture; m: THREE.Mesh; last: number };
  constructor(parent: THREE.Object3D) {
    const b = new Batch(0.3); b.add(T(rbox(W + 0.2, H + 0.2, 0.14, 0.066, 6), 0, 0, -0.09), "#fff0d2", "gloss"); b.add(T(rbox(W, H, 0.1, 0.049, 5), 0, 0, -0.045), "#0f5f6c"); b.build(this.root);
    // the board's face: deep teal, a soft top light, a thin inner line; four flat brass discs hold the frame
    const face = canvasTex("esBoard", 1024, 540, (g) => { const q = g.createLinearGradient(0, 0, 0, 540); q.addColorStop(0, "#1c8c90"); q.addColorStop(0.5, "#12727c"); q.addColorStop(1, "#0d5564"); g.fillStyle = q; g.fillRect(0, 0, 1024, 540); g.strokeStyle = "rgba(160,255,226,.4)"; g.lineWidth = 7; g.beginPath(); g.roundRect(26, 26, 972, 488, 40); g.stroke(); const r = g.createRadialGradient(330, 60, 0, 330, 60, 520); r.addColorStop(0, "rgba(255,255,255,.22)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 1024, 540); });
    const fm = mesh(new THREE.PlaneGeometry(W - 0.1, H - 0.1), tmat(face, 0.34), false); fm.position.z = 0.008; this.root.add(fm);
    // THE CHALK (561-605): the sled drawn line by line, an arrow to the right, struck out (it stands still); then the board is wiped for the words
    { const cv = document.createElement("canvas"); cv.width = 1024; cv.height = 540; const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; const m = mesh(new THREE.PlaneGeometry(W - 0.1, H - 0.1), tmat(tx, 0.6, { transparent: true }), false); m.position.z = 0.014; this.root.add(m); this.chalk = { g: cv.getContext("2d") as CanvasRenderingContext2D, tx, m, last: -1 }; }
    const c = new Batch(0.3); for (const x of [-1, 1]) for (const y of [-1, 1]) c.add(cylZ(0.032, 0.03, x * (W / 2 + 0.038), y * (H / 2 + 0.038), -0.02, 24), P.brass, "gloss"); c.build(this.root);
    this.ws = WORDS3.map(([s, cap, x, y], i) => {
      const w = ww(s, cap) + cap * 0.36, h = cap * 1.6, tx = canvasTex("esSign" + i, Math.ceil(w * PX), Math.ceil(h * PX), (g) => {
        const u = cap * PX; g.font = `900 ${u / OV_CAP_EM}px ${OV_FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.lineJoin = "round"; const X = (w * PX) / 2, Y = (h * PX) / 2 + u * 0.46, D = u * 0.1;
        g.lineWidth = u * 0.17; g.strokeStyle = "#0a2f3c"; for (let d = D; d >= 0; d -= 2) g.strokeText(s, X, Y + d); g.fillStyle = i === 3 ? "#d8741c" : "#7fb8c4"; g.strokeStyle = g.fillStyle; for (let d = D * 0.8; d > 0; d -= 2) g.fillText(s, X, Y + d);
        const q = g.createLinearGradient(0, Y - u, 0, Y); q.addColorStop(0, i === 3 ? "#ffee7a" : "#ffffff"); q.addColorStop(1, i === 3 ? "#ffc21c" : "#e8f6f4"); g.fillStyle = q; g.fillText(s, X, Y);
      });
      const m = mesh(new THREE.PlaneGeometry(w, h), tmat(tx, 0.5, { transparent: true, alphaTest: 0.35 }), false); m.position.set(x, y, 0.03 + 0.002 * i); this.root.add(m); return m;
    });
    this.root.position.set(SIGN_C[0], SIGN_C[1], SIGN_C[2]);
    parent.add(this.root);
  }
  update(on: boolean, f: number) {
    this.root.visible = on; if (!on) return; let rz = 0, sc = 0; BEAT.sign.forEach((L, i) => { const j = jolt(f, L, 1, 3.4), k = i === 3 ? 1.7 : 1; rz += j * k * 0.007 * (i % 2 ? 1 : -1); sc += j * k * 0.011; }); this.root.rotation.z = rz; this.root.scale.setScalar(1 + sc);
    this.draw(f);
    this.ws.forEach((m, i) => { const S = signAt(i, f), k = 1 + (S.k - 1) * 0.28, q = 0.6 * S.sq; m.visible = S.k > 0.01; m.scale.set(k * (1 - 0.3 * q), k * (1 + q), 1); m.position.z = 0.03 + 0.002 * i + 0.16 * Math.max(0, S.k - 1); });
  }
  private draw(f: number) {
    const C = this.chalk, on = f < 606; C.m.visible = on; if (!on || C.last === f) return; C.last = f; const g = C.g; g.clearRect(0, 0, 1024, 540); g.save(); g.lineCap = g.lineJoin = "round";
    // (the sponge: one soft pass from left to right)
    const w = 1200 * smooth((f - 598) / 7);
    const line = (pts: [number, number][], f0: number, n: number, col: string, lw: number) => { const u = Math.max(0, Math.min(1, (f - f0) / n)); if (u <= 0) return; const L = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); let r = L.reduce((a, b) => a + b, 0) * u; for (const [k, o, d] of [[1, 0.35, 5], [0.72, 0.95, 0]]) { let q = r; g.strokeStyle = col; g.globalAlpha = o; g.lineWidth = lw * k + d; g.beginPath(); g.moveTo(...pts[0]); for (let i = 0; i < L.length && q > 0; i++) { const e = Math.min(1, q / L[i]); g.lineTo(pts[i][0] + (pts[i + 1][0] - pts[i][0]) * e, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * e); q -= L[i]; } g.stroke(); } g.globalAlpha = 1; };
    const box = (x0: number, y0: number, x1: number, y1: number, r: number): [number, number][] => { const o: [number, number][] = []; for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]]) for (let i = 0; i <= 5; i++) { const t = ((a + i * 18) * Math.PI) / 180; o.push([cx + r * Math.cos(t), cy + r * Math.sin(t)]); } return [...o, o[0]]; };
    line([[110, 424], [914, 418]], 553, 10, "#d8fff0", 11); line(box(190, 318, 640, 410, 26), 555, 14, "#ffffff", 17); line(box(174, 292, 656, 332, 20), 562, 12, "#ffe27a", 17); for (let i = 0; i < 4; i++) line(box(240 + i * 100, 352, 300 + i * 100, 384, 15), 569 + i, 5, "#bfeaff", 9);
    const arc: [number, number][] = Array.from({ length: 13 }, (_, i) => [470 + (i / 12) * 330, 236 - 92 * Math.sin((i / 12) * Math.PI * 0.86)]); line(arc, 576, 7, "#ffffff", 17); line([[752, 168], arc[12], [700, 226]].map((p, i) => (i === 1 ? arc[12] : i === 0 ? [arc[12][0] + 8, arc[12][1] - 74] : [arc[12][0] - 74, arc[12][1] - 4])) as [number, number][], 582, 4, "#ffffff", 17);
    line([[560, 84], [742, 252]], 587, 4, "#ff9a7c", 23); line([[742, 84], [560, 252]], 591, 4, "#ff9a7c", 23);
    if (w > 0) { g.globalCompositeOperation = "destination-out"; const q = g.createLinearGradient(w - 170, 0, w, 0); q.addColorStop(0, "rgba(0,0,0,1)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.fillRect(0, 0, w, 540); }
    g.restore(); C.tx.needsUpdate = true;
  }
}
