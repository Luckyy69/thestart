// OWNER: lead (sets). THE GIANT FOREST: broad flat masses of foliage, one behind the other like paper scenery, each with one gently wavy edge and square-ish ends (no leaves, no balls); trunks like walls; flat layered cloud sheets far below; the gigantic sheet that slides under the sun.
// One forest stands round every outdoor place (it is moved to the place of the shot). Painted cards, no ink pass (their contour is painted), tinted from gold to blue by story duskAt.
import * as THREE from "three";
import { canvasTex } from "./yo_pkit";
import { NOINK } from "../bridge/ink";
import { cloudAt, duskAt, loopT, shotAt, originOf, Place } from "./story";

type M = { m: THREE.Mesh; mat: THREE.MeshBasicMaterial; gold: THREE.Color; dusk: THREE.Color; x: number; dr: number };
type G = CanvasRenderingContext2D;
/** a broad flat mass: wavy top + bottom, square-ish ends; inner flat tiers of light from the right */
const massPath = (g: G, W: number, H: number, m: number, seed: number, amp: number, r: number, y0 = 0, y1 = 1, x0 = 0, x1 = 1) => {
  const T = m + (H - 2 * m) * y0, B = m + (H - 2 * m) * y1, L = m + (W - 2 * m) * x0, R = m + (W - 2 * m) * x1, e = (x: number, s: number) => amp * (0.62 * Math.sin((x / W) * 9.2 + s) + 0.38 * Math.sin((x / W) * 19 + s * 2.3)), rr = Math.min(r, (B - T) * 0.45);
  g.beginPath(); g.moveTo(L, T + rr + amp); g.quadraticCurveTo(L, T + amp + e(L + rr, seed), L + rr, T + amp + e(L + rr, seed)); for (let x = L + rr; x <= R - rr; x += 10) g.lineTo(x, T + amp + e(x, seed)); g.quadraticCurveTo(R, T + amp + e(R - rr, seed), R, T + rr + amp); g.lineTo(R, B - rr - amp);
  g.quadraticCurveTo(R, B - amp + e(R - rr, seed + 2), R - rr, B - amp + e(R - rr, seed + 2)); for (let x = R - rr; x >= L + rr; x -= 10) g.lineTo(x, B - amp + e(x, seed + 2)); g.quadraticCurveTo(L, B - amp + e(L + rr, seed + 2), L, B - rr - amp); g.closePath();
};
const massTex = (key: string, w: number, h: number, c: [string, string, string], seed: number, ink: string, lw: number) => { const W = w >= h ? 1536 : Math.round((2048 * w) / h), H = Math.max(192, Math.round((W * h) / w)); return canvasTex("yoMass" + key, W, H, (g) => {
  g.lineJoin = "round"; const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, c[1]); q.addColorStop(1, c[0]); const amp = Math.min(H * 0.045, 26), px = lw; massPath(g, W, H, px, seed, amp, 120); g.fillStyle = q; g.fill(); g.save(); massPath(g, W, H, px, seed, amp, 120); g.clip();
  // two broad tiers: every tier one flat lit shape shifted to the sun's side
  for (const [y0, y1, x0, x1, a] of [[0.04, 0.4, 0.2, 1.02, 0.85], [0.46, 0.74, 0.42, 1.02, 0.55]]) { massPath(g, W, H, px, seed + 5 * y0 + 1, amp * 0.9, 90, y0, y1, x0, x1); g.globalAlpha = a; const t = g.createLinearGradient(0, H * y0, 0, H * y1); t.addColorStop(0, c[2]); t.addColorStop(1, c[1]); g.fillStyle = t; g.fill(); } g.globalAlpha = 1; g.restore();
  massPath(g, W, H, px, seed, amp, 120); g.lineWidth = px; g.strokeStyle = ink; if (px > 0) g.stroke(); }); };
export class Forest {
  root = new THREE.Group(); private ms: M[] = []; private sheet: M; private sheet2: M;
  private card(tex: THREE.Texture, w: number, h: number, x: number, y: number, z: number, gold: string, dusk: string, order: number, dr = 0): M {
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); m.position.set(x, y, z); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; this.root.add(m);
    const q = { m, mat, gold: new THREE.Color(gold), dusk: new THREE.Color(dusk), x, dr }; this.ms.push(q); return q;
  }
  constructor() {
    const T = massTex, W1 = "#ffffff", D1 = "#4a68d8", D2 = "#3a58c8", I = "#0c2a34";
    // the cloud floor far below, the far woods in the haze
    this.card(T("c1", 150, 26, ["#ffb890", "#ffe2b0", "#fff4d0"], 1, "#ffd0a0", 0), 150, 26, 6, -13, -92, W1, "#5a74d8", 0, 3);
    this.card(T("f1", 110, 24, ["#e0a070", "#d8b46c", "#f0cc80"], 2.2, "#b87a5a", 5), 110, 24, -8, -4.6, -78, W1, D1, 1);
    this.card(T("c2", 100, 11, ["#ffb090", "#ffdca8", "#fff2cc"], 3.1, "#ffd0a0", 0), 100, 11, -10, -9.6, -66, W1, "#5a74d8", 2, -2.4);
    this.card(T("f2", 88, 20, ["#7a9a58", "#a0b45c", "#d0c868"], 4.4, "#4a5a3c", 6), 88, 20, 12, -5.2, -56, W1, D1, 3);
    this.card(T("c3", 66, 7, ["#ffac94", "#ffd8a8", "#fff0c8"], 5.2, "#ffd0a0", 0), 66, 7, 7, -7.6, -46, W1, "#5a74d8", 4, 2);
    // the near crowns: great calm shapes at both sides + the dark one that stands behind the terraces
    this.card(T("f3", 62, 15, ["#1f7a58", "#3a9a5c", "#74bc5e"], 6.4, I, 6), 62, 15, -4, -4.1, -36, W1, D2, 5);
    this.card(T("t1", 6, 34, ["#6a3450", "#8a4a50", "#c87850"], 7.7, I, 14), 6, 34, -13.6, -3, -31, W1, D2, 6);
    this.card(T("t2", 7, 40, ["#6a3450", "#94504e", "#d88850"], 8.9, I, 14), 7, 40, 13.4, -3, -30, W1, D2, 6);
    this.card(T("f4", 25, 9, ["#157058", "#2a9462", "#5cb866"], 9.1, I, 8), 25, 9, -17.5, 8.2, -29, W1, D2, 7);
    this.card(T("f5", 25, 9.5, ["#157058", "#30986a", "#78c464"], 10.3, I, 8), 25, 9.5, 18.6, 9.4, -28, W1, D2, 7);
    this.card(T("f6", 40, 10, ["#0c5c50", "#1c8060", "#3ca068"], 11.6, I, 7), 40, 10, 2, -3.9, -24, W1, D2, 8);
    this.card(T("t3", 4.4, 30, ["#5a2c4c", "#80444e", "#b86a4c"], 12.7, I, 16), 4.4, 30, -9.4, -2, -19.5, W1, D2, 9);
    this.card(T("f7", 15, 6, ["#0a544c", "#187a5e", "#3a9e62"], 13.4, I, 10), 15, 6, -11.6, 6.6, -18.5, W1, D2, 10);
    this.card(T("t4", 4.8, 30, ["#5a2c4c", "#8a4a4e", "#d07c4e"], 14.8, I, 16), 4.8, 30, 10.4, -2, -21, W1, D2, 9);
    this.card(T("f8", 15, 6.4, ["#0a544c", "#1c8060", "#58b464"], 15.9, I, 10), 15, 6.4, 12.8, 7.6, -20, W1, D2, 10);
    // THE GIGANTIC SHEET: flat layers, it slides in from the left right under the sun
    this.sheet2 = this.card(T("s2", 120, 26, ["#8a94e0", "#a8b0f0", "#c8ccff"], 17.2, "#4a52a0", 5), 120, 26, 0, 25, -86, W1, "#8a9af0", 1); this.sheet = this.card(T("s1", 110, 17, ["#6a72c8", "#8a94e4", "#a8b2f8"], 18.8, "#3a4290", 7), 110, 17, 0, 14, -70, W1, "#7a8ae8", 3);
  }
  update(f: number, place: Place) {
    const k = duskAt(f), T = Math.sin(2 * Math.PI * loopT(f)), O = originOf(place); this.root.position.set(...O); this.root.rotation.y = place === "back" ? 0.35 : place === "door" ? 0.12 : place === "walk" ? -0.2 : 0;
    for (const q of this.ms) { q.mat.color.copy(q.gold).lerp(q.dusk, k); q.m.position.x = q.x + q.dr * T; }
    const c = cloudAt(f), on = shotAt(f).id === 6 || place === "back"; this.sheet.m.visible = this.sheet2.m.visible = on; this.sheet.m.position.x = 14 - 118 * c; this.sheet2.m.position.x = 24 - 150 * c;
  }
}
