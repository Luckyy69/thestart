// OWNER: lead (sets). THE BRAIN: the tribunal of taste. Coral walls of soft square cushions, two wide square loudspeakers whose square membranes swell with the sound, the judge's desk in dark violet and gold, and three square
// score tiles that flip over to 10 / 10 / 10.
import * as THREE from "three";
import { Bat, TRS } from "./cp_bat";
import { cleanMat, plushMat, goldMat, texMat } from "./cp_mat";
import { ramp } from "./cp_skit";
import { canvasTex, rbox } from "./cp_pkit";
import { NOINK } from "../bridge/ink";
import { Glows } from "./cp_glow";
import { BRAIN, TABLE, SPK_X, speakAt, tileAt, BEAT, smooth } from "./story";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
const word = (key: string, w: number, h: number, s: string, bg: string, fg: string, px: number) => canvasTex(key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `900 ${px}px 'Inter Display', 'Inter', 'Arial Black', sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, w / 2, h / 2 + px * 0.04); });
/** the folds: even wandering bands side by side (never a closed loop), a dark groove between them, a lit crown and a shaded flank */
const folds = () => canvasTex("cpFolds", 2048, 1664, (g) => { const w = 2048, h = 1664, im = g.createImageData(w, h), D = im.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const X = x / 100, Y = y / 100, a = X + 0.62 * Math.sin(2.1 * Y + 0.5 * Math.sin(0.55 * X)) + 0.3 * Math.sin(4.3 * Y + 0.8 * X + 1.1) + 0.12 * Math.sin(1.9 * X + 1.3 * Y), v = a - Math.floor(a), dx = Math.abs(v - 0.5) * 2;
    const gr = smooth((dx - 0.84) / 0.07), lit = smooth((0.17 - Math.abs(v - 0.34)) / 0.07), sh = smooth((v - 0.62) / 0.1), o = (y * w + x) * 4, c = [250 - 44 * sh + 5 * lit, 138 - 44 * sh + 50 * lit, 176 - 22 * sh + 34 * lit], d = [92, 26, 96]; for (let k = 0; k < 3; k++) D[o + k] = c[k] * (1 - gr) + d[k] * gr; D[o + 3] = 255; }
  g.putImageData(im, 0, 0); });
export class Brain {
  root = new THREE.Group(); private mem: THREE.Group[] = []; private box: THREE.Group[] = []; private tile: THREE.Group[] = []; private top = new THREE.Group(); private g: Glows;
  constructor() {
    this.root.position.set(...BRAIN); const R = this.root, b = new Bat(), L = cleanMat(), P = plushMat(), G = goldMat(), Z = -1.7, gd = "#ffc24a";
    b.add(ramp(new THREE.PlaneGeometry(11, 7, 1, 6), TRS(0, 2.4, Z - 0.1), "#b83a78", "#e8605a"), L); for (const s of [-1, 1]) b.add(ramp(new THREE.PlaneGeometry(6, 7, 1, 6), TRS(s * 2.8, 2.4, 1.2, (-s * Math.PI) / 2), "#b83a78", "#e8605a"), L);
    // the wall itself = the folds of the brain: broad soft wandering bands
    { const w = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 5.2), texMat(folds(), 0.12)); w.position.set(0, 2.3, Z - 0.05); w.layers.set(NOINK); R.add(w); }
    // the board above the bench: three square tiles hang here
    const t = new Bat();t.rbox(G, 1.86, 0.68, 0.12, 0.05, TRS(0, 2.2, Z + 0.45), gd, 4); t.rbox(L, 1.74, 0.56, 0.12, 0.03, TRS(0, 2.2, Z + 0.47), "#3a1a6a", 3); t.rbox(G, 1.3, 0.24, 0.1, 0.04, TRS(0, 2.68, Z + 0.45), gd, 3); { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.17), new THREE.MeshBasicMaterial({ map: word("cpSign", 768, 110, "YOUR BRAIN", "#3a1a6a", "#ffe08a", 92), fog: false })); m.position.set(0, 2.68, Z + 0.505); m.layers.set(NOINK); this.top.add(m); }
    t.build(this.top, false); R.add(this.top);
    // THE LOUDSPEAKERS
    for (const s of [-1, 1]) { b.rbox(L, 0.84, 0.86, 0.6, 0.04, TRS(s * SPK_X * 1.18, 0.42, -0.62, -s * 0.24), "#7a2f9a", 3); b.rbox(G, 0.88, 0.05, 0.64, 0.02, TRS(s * SPK_X * 1.18, 0.86, -0.62, -s * 0.24), gd, 2); const B = new THREE.Group(), k = new Bat(); k.rbox(L, 0.76, 0.92, 0.5, 0.06, TRS(0, 0.46, 0), "#3a2f9c", 4); k.rbox(G, 0.68, 0.68, 0.05, 0.05, TRS(0, 0.4, 0.25), gd, 3); k.rbox(L, 0.6, 0.6, 0.05, 0.05, TRS(0, 0.4, 0.27), "#1f1a5a", 3); for (const x of [-0.2, 0, 0.2]) k.rbox(L, 0.13, 0.08, 0.05, 0.02, TRS(x, 0.83, 0.25), ["#5ff0c8", "#ffd23a", "#ff7a5a"][Math.round(x * 5) + 1], 2); k.build(B, false); B.position.set(s * SPK_X * 1.18, 0.885, -0.62); B.rotation.y = -s * 0.24; const M = new THREE.Group(), q = new Bat(); q.rbox(P, 0.52, 0.52, 0.06, 0.05, TRS(0, 0, 0), "#ff9a3a", 4); q.rbox(P, 0.34, 0.34, 0.08, 0.05, TRS(0, 0, 0.02), "#ffd23a", 4); q.rbox(P, 0.16, 0.16, 0.08, 0.04, TRS(0, 0, 0.045), "#e8542a", 4); q.build(M, false); M.position.set(0, 0.4, 0.3); B.add(M); R.add(B); this.mem.push(M); this.box.push(B); }
    // THE JUDGE'S DESK
    { const D = TABLE, cz = (D.z0 + D.z1) / 2, d = D.z1 - D.z0; b.add(ramp(rbox(6, 0.12, d, 0.04, 4), TRS(0, D.top - 0.06, cz), "#6a2f8a", "#a05ac0"), L); b.rbox(G, 6, 0.045, 0.04, 0.015, TRS(0, D.top - 0.14, D.z1 - 0.035), gd, 2); b.add(ramp(rbox(5.9, 1.2, d - 0.09, 0.02, 2), TRS(0, D.top - 0.74, cz), "#3a1450", "#6a2a80"), L); for (let i = -4; i <= 4; i++) { b.rbox(G, 0.42, 0.36, 0.03, 0.02, TRS(i * 0.5, D.top - 0.39, D.z1 - 0.045), "#c8742a", 2); b.rbox(P, 0.35, 0.29, 0.04, 0.03, TRS(i * 0.5, D.top - 0.39, D.z1 - 0.04), "#8a3aa0", 3); } b.rbox(L, 0.31, 0.026, 0.26, 0.012, TRS(-0.34, D.top + 0.013, 0.56), "#fff6e4", 3); b.rbox(L, 0.26, 0.012, 0.2, 0.005, TRS(-0.34, D.top + 0.028, 0.56), "#ffb07a", 2); }
    b.build(R, false);
    for (const i of [0, 1, 2]) { const g = new THREE.Group(), k = new Bat(); k.rbox(L, 0.5, 0.48, 0.05, 0.03, TRS(0, 0, 0), "#fff0d0", 3); k.build(g, false); const fr = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.41), new THREE.MeshBasicMaterial({ map: word("cpTen", 256, 244, "10", "#ffcf2a", "#3a1450", 188), fog: false })), bk = new THREE.Mesh(new THREE.PlaneGeometry(0.43, 0.41), new THREE.MeshBasicMaterial({ map: word("cpAsk", 256, 244, "?", "#5a3ab0", "#ffb8a0", 176), fog: false })); fr.position.z = -0.028; fr.rotation.x = Math.PI; bk.position.z = 0.028; for (const m of [fr, bk]) { m.layers.set(NOINK); g.add(m); } g.position.set((i - 1) * 0.56, 2.2, Z + 0.58); this.top.add(g); this.tile.push(g); }
    this.g = new Glows(R, [{ p: V(-SPK_X * 1.18, 1.3, -0.2), s: 1.8 }, { p: V(SPK_X * 1.18, 1.3, -0.2), s: 1.8 }, { p: V(0, 2.32, Z + 0.7), s: 3.4 }], 0.3, true); (this.g.mat.uniforms.uOff.value as THREE.Vector3).set(...BRAIN);
  }
  update(f: number) { const s = speakAt(f); this.top.position.y = f >= 550 && f < 597 ? 0.9 : 0; this.mem.forEach((m) => { m.position.z = 0.3 + 0.07 * s; m.scale.set(1 + 0.12 * s, 1 + 0.12 * s, 1 + s); }); this.box.forEach((b) => b.scale.set(1 + 0.045 * s, 1 + 0.06 * s, 1)); this.tile.forEach((t, i) => { t.rotation.x = Math.PI * tileAt(i, f); }); for (const i of [0, 1]) this.g.col(i, C("#ffb04a"), 0.34 * s); this.g.col(2, C("#ffd86a"), 0.3 * smooth((f - BEAT.ten1) / 10)); this.g.commit(true); }
}
