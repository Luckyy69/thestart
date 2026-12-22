// OWNER: agent b (props). THE WRITING WALL: a huge green board in a fat wooden frame; the chalk EGGs stamp themselves on it (story chalkAt), wobble, then their strokes curl into round
// squiggles (curl: one clean open curl per LETTER, its strokes run along it one after the other). The chalk is drawn on its own layer, then rubbed with a fixed grain + a soft dusty smear. One canvas, redrawn per frame from the SAME strokes: a word is always whole until it melts.
import * as THREE from "three";
import { Dyn, tmat, mesh, rbox, Batch, T, lerp } from "./props_kit";
import { Ch, Q2, STROKES, wordLay, GLYPH_W } from "./glyphs";
import { SCHOOL, BOARD, BOARD_Z, CHALKS, chalkAt, EG_PAL as P, hash2 } from "./story";
const [X0, X1, Y0, Y1] = BOARD, PX = 256, LAY = wordLay("EGG"), CH: Ch[] = ["E", "G", "G"];
/** the meaningless round curl a letter melts into (unit box): a lazy open spiral, round or oval, seeded; u 0..1 along it */
const curl = (n: number, c: Ch, u: number): Q2 => {
  const h = (k: number) => hash2(n * 1.31 + 5, k), d = h(1) > 0.5 ? 1 : -1, a0 = 6.283 * h(2), cx = GLYPH_W[c] / 2, R = 0.36 + 0.07 * h(3);
  const oval = h(4) < 0.35 ? 0.66 : 0.94, a = a0 + d * u * 6.283 * (1.35 + 0.45 * h(5)), r = R * (0.12 + 0.95 * Math.pow(u, 0.85)), t = 1.6 * h(6) - 0.8, x = r * Math.cos(a), y = oval * r * Math.sin(a); return [cx + x * Math.cos(t) - y * Math.sin(t), 0.5 + x * Math.sin(t) + y * Math.cos(t)];
};
export class WritingWall {
  root = new THREE.Group(); private dyn = new Dyn(Math.round((X1 - X0) * PX), Math.round((Y1 - Y0) * PX));
  private ink = document.createElement("canvas"); private grain = document.createElement("canvas");
  constructor(parent: THREE.Object3D) {
    this.ink.width = this.dyn.w; this.ink.height = this.dyn.h; const G = this.grain; G.width = G.height = 512; const gg = G.getContext("2d")!; for (let i = 0; i < 5200; i++) { gg.fillStyle = `rgba(0,0,0,${0.25 + 0.6 * hash2(i, 4)})`; gg.beginPath(); gg.ellipse(hash2(i, 1) * 512, hash2(i, 2) * 512, 0.7 + 1.5 * hash2(i, 3), 0.6 + 0.8 * hash2(i, 5), -0.7, 0, 7); gg.fill(); }
    parent.add(this.root); this.root.position.set(SCHOOL[0], 0, SCHOOL[2] + BOARD_Z); const W = X1 - X0, H = Y1 - Y0, cy = (Y0 + Y1) / 2, b = mesh(new THREE.PlaneGeometry(W, H), tmat(this.dyn.tex, 0.3, { shininess: 6 }), false); b.position.set(0, cy, 0.02); this.root.add(b);
    const B = new Batch(0.22), t = 0.17; for (const y of [Y0 - t / 2, Y1 + t / 2]) B.add(T(rbox(W + 2 * t, t, 0.16, 0.06), 0, y, 0.02), P.woodHi); for (const x of [X0 - t / 2, X1 + t / 2]) B.add(T(rbox(t, H + 2 * t, 0.17, 0.06), x, cy, 0.02), P.wood); B.add(T(rbox(W * 0.5, 0.07, 0.2, 0.03), 0, Y0 - 0.05, 0.12), P.wood); B.build(this.root);
  }
  update(on: boolean, f: number) {
    this.root.visible = on; if (!on) return;
    this.dyn.set(String(Math.round(f * 100)), (g) => {
      const w = this.dyn.w, h = this.dyn.h, l = g.createLinearGradient(0, 0, w * 0.3, h); l.addColorStop(0, P.boardHi); l.addColorStop(1, P.board); g.fillStyle = l; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(190,240,210,${0.02 + 0.03 * hash2(i, 1)})`; g.beginPath(); g.ellipse(hash2(i, 2) * w, hash2(i, 3) * h, 60 + 150 * hash2(i, 4), 26 + 50 * hash2(i, 5), 0, 0, 7); g.fill(); }
      // soft wiped-chalk clouds: an empty board still looks used
      g.save(); g.filter = "blur(26px)"; for (let i = 0; i < 12; i++) { g.fillStyle = `rgba(214,244,226,${0.05 + 0.06 * hash2(i, 31)})`; g.beginPath(); g.ellipse(hash2(i, 32) * w, hash2(i, 33) * h, 130 + 170 * hash2(i, 34), 24 + 26 * hash2(i, 35), -0.25 + 0.4 * hash2(i, 36), 0, 7); g.fill(); } g.restore();
      const bd = g; g = this.ink.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, w, h); g.lineCap = "round"; g.lineJoin = "round";
      for (const [n, q] of CHALKS.entries()) {
        const S = chalkAt(q, f); if (S.k <= 0) continue; const H = q.h * PX * S.k, cx = (q.p[0] - SCHOOL[0] - X0) * PX, cy = (Y1 - q.p[1] - q.h / 2) * PX;
        CH.forEach((c, j) => { const lx = cx + (LAY.xs[j] - GLYPH_W[c] / 2) * H, ph = n * 1.7 + j * 2.1, rot = 0.16 * S.wob * Math.sin(f * 0.31 + ph), dy = 0.09 * S.wob * H * Math.sin(f * 0.37 + ph * 1.3); g.save(); g.translate(lx + (GLYPH_W[c] / 2) * H, cy + dy); g.rotate(rot + 0.04 * (hash2(n, j) - 0.5)); 
          STROKES[c].forEach((st, i) => { const m = STROKES[c].length, pt = (k: number): [number, number] => { const a = st[k], b = S.melt > 0 ? curl(n * 3 + j, c, (i + k / (st.length - 1)) / m) : a, x = lerp(a[0], b[0], S.melt) + 0.05 * S.wob * Math.sin(f * 0.4 + a[1] * 7 + ph), y = lerp(a[1], b[1], S.melt) + 0.04 * S.wob * Math.sin(f * 0.33 + a[0] * 8 + ph); return [(x - GLYPH_W[c] / 2) * H, (0.5 - y) * H]; };
            const path = () => { g.beginPath(); g.moveTo(...pt(0)); for (let k = 1; k < st.length; k++) g.lineTo(...pt(k)); g.stroke(); }; g.strokeStyle = q.col; g.globalAlpha = 1; g.lineWidth = lerp(0.145, 0.105, S.melt) * H; path(); }); g.restore(); });
      }
      // the dusty halo, then the chalk itself, rubbed by the grain
      bd.save(); bd.globalAlpha = 0.26; bd.filter = "blur(9px)"; bd.drawImage(this.ink, 3, 5); bd.restore(); g.globalAlpha = 0.5; g.globalCompositeOperation = "destination-out"; g.fillStyle = g.createPattern(this.grain, "repeat")!; g.fillRect(0, 0, w, h); g.globalAlpha = 1; g.globalCompositeOperation = "source-over"; bd.drawImage(this.ink, 0, 0);
    });
  }
}
