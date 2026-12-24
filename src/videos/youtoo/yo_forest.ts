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
/** kind "sheet": one broad flat sheet with two tiers of light; "crown": 3 - 4 broad flat tiers lying on each other like roof tiles, each a little further to one side: a crown of foliage, no leaves, no balls */
const massTex = (key: string, w: number, h: number, c: [string, string, string], seed: number, ink: string, lw: number, kind: "sheet" | "crown" = "sheet") => { const W = w >= h ? 1536 : Math.round((2048 * w) / h), H = Math.max(192, Math.round((W * h) / w)); return canvasTex("yoMass" + key, W, H, (g) => {
  g.lineJoin = "round"; const amp = kind === "sheet" && w > 95 && h < 12 && lw > 0 ? H * 0.085 : Math.min(H * 0.045, 26), px = lw, fill = (y0: number, y1: number, a: string, b: string) => { const q = g.createLinearGradient(0, H * y0, 0, H * y1); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fill(); };
  if (kind === "crown") { // three broad flat plates, the lower ones wider: nearly straight wavy edges, square ends, matte: one flat green, a lighter flat top, a darker flat foot
    for (const [y0, y1, x0, x1, q] of [[0.64, 1, 0.0, 1.0, 0], [0.32, 0.7, 0.05, 0.95, 1], [0, 0.38, 0.13, 0.87, 2]] as [number, number, number, number, number][]) {
      const L = px + (W - 2 * px) * x0, R = px + (W - 2 * px) * x1, T = px + 14 + (H - 2 * px - 28) * y0, B = px + 14 + (H - 2 * px - 28) * y1, r = Math.min(26, (B - T) * 0.12), e = (x: number, ph: number) => 7 * Math.sin((x / W) * 15 + seed + q * 2.1 + ph) + 4 * Math.sin((x / W) * 34 + seed * 2 + q + ph);
      const P = (t: number, b: number, k = 0) => { g.beginPath(); g.moveTo(L, t + r); g.quadraticCurveTo(L, t + e(L, k), L + r, t + e(L + r, k)); for (let x = L + r; x <= R - r; x += 10) g.lineTo(x, t + e(x, k)); g.quadraticCurveTo(R, t + e(R, k), R, t + r); g.lineTo(R, b - r); g.quadraticCurveTo(R, b + e(R, 2), R - r, b + e(R - r, 2)); for (let x = R - r; x >= L + r; x -= 10) g.lineTo(x, b + e(x, 2)); g.quadraticCurveTo(L, b + e(L, 2), L, b - r); g.closePath(); };
      const h = B - T; P(T, B); g.fillStyle = c[1]; g.fill(); g.save(); P(T, B); g.clip(); g.fillStyle = c[2]; g.fillRect(0, T - 20, W, 20 + h * 0.3); g.beginPath(); g.moveTo(0, T + h * 0.3 - 1); g.lineTo(W, T + h * 0.3 - 1); for (let x = W; x >= 0; x -= 10) g.lineTo(x, T + h * 0.3 + 9 + e(x, 1)); g.closePath(); g.fill(); g.fillStyle = c[0]; g.beginPath(); g.moveTo(0, B + 20); for (let x = 0; x <= W; x += 10) g.lineTo(x, B - h * 0.27 + e(x, 3)); g.lineTo(W, B + 20); g.closePath(); g.fill(); g.restore(); P(T, B); g.lineWidth = px; g.strokeStyle = ink; g.stroke(); } return; }
  massPath(g, W, H, px, seed, amp, 34); fill(0, 1, c[1], c[0]); g.save(); massPath(g, W, H, px, seed, amp, 34); g.clip();
  for (const [y0, y1, x0, x1, a] of [[0.04, 0.4, 0.2, 1.02, 0.85], [0.46, 0.74, 0.42, 1.02, 0.55]]) { massPath(g, W, H, px, seed + 5 * y0 + 1, amp * 0.9, 30, y0, y1, x0, x1); g.globalAlpha = a; fill(y0, y1, c[2], c[1]); } g.globalAlpha = 1; g.restore();
  massPath(g, W, H, px, seed, amp, 34); g.lineWidth = px; g.strokeStyle = ink; if (px > 0) g.stroke(); }); };
/** THE SHEET: one flat bank with a gently wavy edge all round and a slanting front; four broad flat bands of light inside */
const sheetTex = () => canvasTex("yoSheet", 2048, 482, (g) => { const W = 2048, H = 482, top = (x: number) => 26 + 9 * Math.sin(x / 90) + 5 * Math.sin(x / 41 + 1), bot = (x: number) => H - 30 + 9 * Math.sin(x / 110 + 2) + 4 * Math.sin(x / 47), fr = (y: number) => W - 150 + 118 * ((y / H) ** 1.4) + 12 * Math.sin(y / 38);
  const P = () => { g.beginPath(); g.moveTo(-10, top(0)); for (let x = 0; x <= fr(top(W)) - 24; x += 8) g.lineTo(x, top(x)); for (let y = top(W) + 18; y <= bot(W) - 18; y += 6) g.lineTo(fr(y), y); for (let x = fr(bot(W)) - 24; x >= 0; x -= 8) g.lineTo(x, bot(x)); g.lineTo(-10, bot(0)); g.closePath(); }; g.lineJoin = "round";
  P(); const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, "#c4c8ff"); q.addColorStop(0.5, "#8a94e4"); q.addColorStop(1, "#5058b0"); g.fillStyle = q; g.fill(); g.save(); P(); g.clip(); const C = ["#e4e8ff", "#c0c8ff", "#a4aef8", "#8e98ec"]; C.forEach((c, i) => { const y0 = 26 + i * 108, w = (x: number) => 13 * Math.sin(x / (120 + 17 * i) + i * 1.7); g.beginPath(); g.moveTo(-10, y0 + w(0)); for (let x = 0; x <= W; x += 8) g.lineTo(x, y0 + w(x)); g.lineTo(W, y0 + 58); for (let x = W; x >= 0; x -= 8) g.lineTo(x, y0 + 56 + w(x + 60) * 0.8); g.closePath(); g.fillStyle = c; g.globalAlpha = 0.85; g.fill(); g.globalAlpha = 1; g.lineWidth = 3; g.strokeStyle = "rgba(58,66,144,0.55)"; g.beginPath(); for (let x = -10; x <= W; x += 8) g.lineTo(x, y0 + 57 + w(x + 60) * 0.8); g.stroke(); }); g.restore(); P(); g.lineWidth = 5; g.strokeStyle = "#3a4290"; g.stroke(); });
export class Forest {
  root = new THREE.Group(); private ms: M[] = []; private sheet: M;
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
    this.card(T("t1", 6, 64, ["#6a3450", "#8a4a50", "#c87850"], 7.7, I, 14), 6, 64, -13.6, 8, -31, W1, D2, 6);
    this.card(T("t2", 7, 64, ["#6a3450", "#94504e", "#d88850"], 8.9, I, 14), 7, 64, 13.4, 8, -30, W1, D2, 6);
    this.card(T("f6", 40, 10, ["#0c5c50", "#1c8060", "#3ca068"], 11.6, I, 7), 40, 10, 2, -3.9, -24, W1, D2, 8);
    this.card(T("t3", 4.4, 56, ["#5a2c4c", "#80444e", "#b86a4c"], 12.7, I, 16), 4.4, 56, -9.4, 8, -19.5, W1, D2, 9);
    this.card(T("f7", 17, 5.4, ["#0f5a4c", "#1c8058", "#3a9e62"], 13.4, I, 9, "crown"), 17, 5.4, -13.9, 7.4, -18.5, W1, D2, 10);
    this.card(T("t4", 4.8, 56, ["#5a2c4c", "#8a4a4e", "#d07c4e"], 14.8, I, 16), 4.8, 56, 10.4, 8, -21, W1, D2, 9);
    this.card(T("f8", 17, 5.4, ["#0f5a4c", "#1c8058", "#46a862"], 15.9, I, 9, "crown"), 17, 5.4, 14.6, 7.8, -20, W1, D2, 10);
    // THE GIGANTIC SHEET: it slides in from the left right under the sun
    this.sheet = this.card(sheetTex(), 170, 38, 0, 29.5, -84, W1, "#7a8ae8", 1.2);
  }
  update(f: number, place: Place) {
    const k = duskAt(f), T = Math.sin(2 * Math.PI * loopT(f)), O = originOf(place); this.root.position.set(...O); this.root.rotation.y = place === "back" ? 0.35 : place === "door" ? 0.12 : place === "walk" ? -0.2 : 0;
    for (const q of this.ms) { q.mat.color.copy(q.gold).lerp(q.dusk, k); q.m.position.x = q.x + q.dr * T; }
    const c = cloudAt(f), on = shotAt(f).id === 6 || place === "back"; this.sheet.m.visible = on; this.sheet.m.position.x = -101 + 74 * (1 - c);
  }
}
