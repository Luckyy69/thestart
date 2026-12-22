// OWNER: agent b (props). THE PICTURE on the round screen: one painted, round-clipped canvas (disc units: x right, y up, radius 1 = SCREEN_R; the golden rim of sets_cine covers its edge, so no car can pop there).
// Two lanes of chubby toy cars from above, everybody drives UP. OUR lane GLOWS (running lights), our yellow star car looks JEALOUSLY over to the next lane; the next lane is DULL and SLIDES BACK all the time, with red
// lamps, most of all on "SLOWER" 529. Ahead of us, of course: the tiny TURTLE car.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Dyn } from "./props_kit";
import { QU_PAL as P, SCREEN_C, SCREEN_R, trafficAt, k1, win, hash2 } from "./story";
type Cx = CanvasRenderingContext2D; const S = 1000, N = 2048, INK = P.ink;
const rr = (g: Cx, x: number, y: number, w: number, h: number, r: number | number[]) => { g.beginPath(); g.roundRect(x - w / 2, y - h / 2, w, h, r); };
const mixC = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
const starP = (g: Cx, x: number, y: number, R: number) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i & 1 ? R * 0.52 : R; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); };
type CarS = { look: number; lid: number; brake: number; sad: number };
/** two friendly eyes on the windscreen */
const eyes = (g: Cx, y: number, r: number, dx: number, c: CarS, lid: string) => { for (const s of [-1, 1]) { g.save(); g.beginPath(); g.ellipse(s * dx, y, r, r * 1.08, 0, 0, 7); g.fillStyle = "#fff"; g.fill(); g.clip(); g.fillStyle = "#24123c"; g.beginPath(); g.arc(s * dx + c.look * r * 0.42, y - r * 0.05, r * 0.6, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(s * dx + c.look * r * 0.42 - r * 0.2, y - r * 0.28, r * 0.2, 0, 7); g.fill(); if (c.lid > 0.02) { g.fillStyle = lid; g.fillRect(s * dx - r * 1.2, y - r * 1.3, r * 2.4, r * 0.2 + r * 2.2 * c.lid); g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(s * dx - r * 1.2, y - r * 1.1 + r * 2.2 * c.lid); g.lineTo(s * dx + r * 1.2, y - r * 1.1 + r * 2.2 * c.lid); g.stroke(); } g.restore(); g.strokeStyle = INK; g.lineWidth = 9; g.beginPath(); g.ellipse(s * dx, y, r, r * 1.08, 0, 0, 7); g.stroke(); } };
const shadow = (g: Cx, w: number, h: number) => { g.fillStyle = "rgba(20,10,60,0.38)"; rr(g, 16, 24, w, h, w * 0.36); g.fill(); };
const car = (g: Cx, col: string, me: boolean, c: CarS) => {
  const w = 410, h = 530, dk = mixC(col, "#5a1a78", 0.42), hi = mixC(col, "#ffffff", 0.5); g.lineJoin = g.lineCap = "round"; g.strokeStyle = INK; shadow(g, w + 24, h);
  for (const a of [-1, 1]) for (const b of [-1, 1]) { g.fillStyle = "#33245e"; rr(g, a * (w / 2 - 14), b * h * 0.27, 62, 118, 26); g.fill(); g.lineWidth = 11; g.stroke(); }
  if (c.brake > 0.02) for (const a of [-1, 1]) { const q = g.createRadialGradient(a * 128, h / 2, 6, a * 128, h / 2, 118); q.addColorStop(0, `rgba(255,70,60,${0.85 * c.brake})`); q.addColorStop(1, "rgba(255,40,70,0)"); g.fillStyle = q; g.fillRect(a * 128 - 120, h / 2 - 120, 240, 240); }
  for (const a of [-1, 1]) { g.fillStyle = mixC("#a8304a", "#ff5a4a", c.brake); rr(g, a * 124, h / 2 - 8, 92, 44, 18); g.fill(); g.lineWidth = 10; g.stroke(); g.fillStyle = "#fff3b0"; rr(g, a * 124, -h / 2 + 10, 84, 44, 18); g.fill(); g.stroke(); }
  const b = g.createLinearGradient(-w / 2, 0, w / 2, 0); b.addColorStop(0, hi); b.addColorStop(0.22, col); b.addColorStop(0.74, col); b.addColorStop(1, dk); g.fillStyle = b; rr(g, 0, 0, w, h, [140, 140, 110, 110]); g.fill(); g.lineWidth = 15; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.45)"; g.beginPath(); g.ellipse(-96, -h / 2 + 62, 52, 20, -0.35, 0, 7); g.fill();
  g.fillStyle = "#2e2f9c"; rr(g, 0, -92, w * 0.8, 176, [74, 74, 40, 40]); g.fill(); g.lineWidth = 12; g.stroke(); eyes(g, -92, 62, 76, c, mixC(col, "#2a1a60", 0.25));
  g.fillStyle = "#3b3cb4"; rr(g, 0, 176, w * 0.62, 66, 26); g.fill(); g.stroke();
  const rf = g.createLinearGradient(-140, 0, 140, 0); rf.addColorStop(0, "#ffffff"); rf.addColorStop(1, mixC(hi, "#ffffff", 0.35)); g.fillStyle = me ? "#fff6d8" : rf; rr(g, 0, 72, w * 0.74, 152, 44); g.fill(); g.stroke(); if (me) { g.fillStyle = "#ff6a2a"; starP(g, 0, 74, 62); g.fill(); g.lineWidth = 10; g.stroke(); }
  if (c.sad > 0.02) { g.lineWidth = 15; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * 118, -190 + 12 * c.sad); g.lineTo(s * 48, -202 - 20 * c.sad); g.stroke(); } }
};
/** the tiny TURTLE car: her star shell is the car, her broad green face the bonnet, her little red case on the roof */
const turtle = (g: Cx, blink: number, bob: number) => {
  g.lineJoin = g.lineCap = "round"; g.strokeStyle = INK; shadow(g, 330, 360); for (const a of [-1, 1]) for (const b of [-1, 1]) { g.fillStyle = P.tSkinDk; rr(g, a * 148, b * 96 + 30, 76, 84, 34); g.fill(); g.lineWidth = 11; g.stroke(); }
  const q = g.createRadialGradient(-60, 0, 20, 0, 40, 200); q.addColorStop(0, "#9a8aff"); q.addColorStop(0.45, P.tShell); q.addColorStop(1, P.tShellDk); g.fillStyle = q; rr(g, 0, 40, 326, 330, 140); g.fill(); g.lineWidth = 15; g.stroke();
  g.fillStyle = P.tStar; for (const [x, y, r] of [[-108, 96, 34], [108, 96, 34], [0, 160, 28]]) { starP(g, x, y, r); g.fill(); }
  g.fillStyle = P.tCase; rr(g, 0, 56, 150, 104, 22); g.fill(); g.lineWidth = 11; g.stroke(); g.fillStyle = "#fff0d0"; for (const s of [-1, 1]) { g.fillRect(s * 38 - 9, 10, 18, 92); }
  g.save(); g.translate(0, bob); const h = g.createLinearGradient(0, -190, 0, -30); h.addColorStop(0, "#a4f0a0"); h.addColorStop(1, P.tSkin); g.fillStyle = h; g.beginPath(); g.ellipse(0, -96, 132, 92, 0, 0, 7); g.fill(); g.lineWidth = 14; g.stroke(); g.fillStyle = "rgba(255,130,130,0.7)"; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 92, -72, 22, 15, 0, 0, 7); g.fill(); } eyes(g, -116, 35, 50, { look: 0, lid: Math.max(0.32, blink), brake: 0, sad: 0 }, P.tSkinDk); g.strokeStyle = INK; g.lineWidth = 10; g.beginPath(); g.arc(0, -84, 34, 0.45, Math.PI - 0.45); g.stroke(); g.restore();
};
/** how far the next lane has slid back since 430 (disc units): always, and most of all on "SLOWER" (529) */
const slid = (f: number) => { let s = 0; for (let k = 430; k < f; k++) s += k1(k, [[430, 0.0085], [502, 0.012], [523, 0.012], [530, 0.034], [537, 0.03], [545, 0.018], [554, 0.018]]); return s; };
const wr = (v: number, L: number) => ((((v + L / 2) % L) + L) % L) - L / 2;
const draw = (g: Cx, f: number) => {
  const T = trafficAt(f), sc = T.scroll, brake = f < 502 ? 0.35 : k1(f, [[502, 0.3], [524, 0.3], [529, 1], [540, 1], [550, 0.6]]), px = (v: number) => v * S; g.setTransform(1, 0, 0, 1, N / 2, N / 2); g.beginPath(); g.arc(0, 0, S, 0, 7); g.save(); g.clip();
  // the meadow: two broad mown greens, bushes, ponds of flowers
  const gr = g.createLinearGradient(0, -S, 0, S); gr.addColorStop(0, "#7ae87a"); gr.addColorStop(1, "#2fb878"); g.fillStyle = gr; g.fillRect(-S, -S, 2 * S, 2 * S); g.fillStyle = "rgba(20,130,110,0.32)"; for (let i = 0; i < 5; i++) { const y = -px(wr(i * 0.6 - sc, 3)); for (const s of [-1, 1]) { rr(g, s * 960, y, 520, 290, 120); g.fill(); } }
  for (let i = 0; i < 12; i++) { const s = i & 1 ? 1 : -1, y = -px(wr(i * 0.25 - sc, 3)), x = s * (850 + 60 * hash2(i, 4)), k = 0.8 + 0.5 * hash2(i, 2); if (i % 3 === 2) { for (let j = 0; j < 4; j++) { g.fillStyle = ["#ffe27a", "#ff9ad0", "#ffffff", "#ffb04a"][(i + j) & 3]; g.beginPath(); g.arc(x + (j & 1 ? 34 : -30), y + (j > 1 ? 34 : -26), 15, 0, 7); g.fill(); } continue; }
    g.fillStyle = "rgba(10,70,80,0.3)"; g.beginPath(); g.ellipse(x + 10, y + 20, 92 * k, 74 * k, 0, 0, 7); g.fill(); g.fillStyle = i % 3 ? "#1ea878" : "#48d07a"; g.strokeStyle = INK; g.lineWidth = 11; g.beginPath(); for (let j = 0; j <= 36; j++) { const a = (j / 36) * Math.PI * 2, r = 80 * k * (1 + 0.1 * Math.sin(a * 5 + i)); g.lineTo(x + Math.cos(a) * r * 1.1, y + Math.sin(a) * r * 0.9); } g.closePath(); g.fill(); g.stroke(); g.fillStyle = "rgba(200,255,170,0.5)"; g.beginPath(); g.ellipse(x - 24 * k, y - 26 * k, 26 * k, 17 * k, -0.4, 0, 7); g.fill(); }
  // the road: OUR lane lit, the next one dull
  g.fillStyle = "#fff3d8"; g.fillRect(-752, -S, 1504, 2 * S); g.fillStyle = INK; g.fillRect(-728, -S, 1456, 2 * S); const a = g.createLinearGradient(-716, 0, 0, 0); a.addColorStop(0, "#a08cff"); a.addColorStop(0.5, "#d2c2ff"); a.addColorStop(1, "#a08cff"); g.fillStyle = a; g.fillRect(-716, -S, 716, 2 * S); g.fillStyle = "#4c40a4"; g.fillRect(0, -S, 716, 2 * S);
  for (let i = 0; i < 12; i++) { const y = -px(wr(i * 0.25 - sc, 3)); g.fillStyle = "#fff0b8"; for (const x of [-668]) { g.beginPath(); g.arc(x, y, 24, 0, 7); g.fill(); } g.fillStyle = "#6a5cb8"; g.beginPath(); g.arc(668, y, 20, 0, 7); g.fill(); g.fillStyle = P.dash; g.strokeStyle = INK; g.lineWidth = 9; rr(g, 0, y + 125, 40, 118, 14); g.fill(); g.stroke(); }
  // (soft pools of light run up our lane)
  for (let i = 0; i < 4; i++) { const y = -px(wr(i * 0.75 + 0.35 * sc, 3)), q = g.createRadialGradient(0, 0, 10, 0, 0, 250); q.addColorStop(0, "rgba(255,244,190,0.55)"); q.addColorStop(1, "rgba(255,240,190,0)"); g.save(); g.translate(-360, y); g.scale(1.15, 1); g.fillStyle = q; g.fillRect(-250, -250, 500, 500); g.restore(); }
  const put = (x: number, y: number, k: number, d: () => void) => { if (Math.abs(y) > 1.4) return; g.save(); g.translate(px(x), -px(y)); g.scale(k, k); d(); g.restore(); };
  const sl = slid(f), us = f < 502 ? 0 : 0.05 * win(f, 522, 556, 10, 4), hop = (i: number) => 0.008 * Math.sin(f * 0.7 + i * 2);
  T.cars.forEach((c, i) => { if (c.own) return; const y = wr(-0.45 + (i - 3) * 0.62 - sl, 3.1); put(c.x, y + 0.3 * hop(i), 0.94, () => car(g, c.col, false, { look: 0, lid: 0.35 + 0.3 * brake, brake, sad: brake })); });
  put(-0.36, 0.61 + us * 0.8 + hop(1) * 0.5, 0.98, () => turtle(g, win(f, 536, 546, 3, 3), 3 * Math.sin(f * 0.5))); put(-0.36, -0.76 + us + hop(2) * 0.5, 0.94, () => car(g, "#38d8b4", false, { look: 0.2, lid: 0, brake: 0, sad: 0 }));
  const lk = f < 502 ? 1 : k1(f, [[502, 0.1], [508, 0.1], [512, 1], [554, 1]]); put(-0.36, -0.04 + us + hop(0), 1.04, () => car(g, P.yellow, true, { look: lk, lid: 0, brake: 0, sad: f < 502 ? 0 : k1(f, [[510, 0], [516, 1]]) }));
  // the round picture is a little darker at its rim
  g.restore(); const v = g.createRadialGradient(0, 0, S * 0.72, 0, 0, S); v.addColorStop(0, "rgba(40,20,110,0)"); v.addColorStop(1, "rgba(40,20,110,0.24)"); g.fillStyle = v; g.beginPath(); g.arc(0, 0, S, 0, 7); g.fill();
};
export class Traffic {
  root = new THREE.Group(); private d = new Dyn(N, N);
  constructor() { const m = new THREE.Mesh(new THREE.CircleGeometry(1.03 * SCREEN_R, 72), new THREE.MeshBasicMaterial({ map: this.d.tex, fog: false })); const uv = m.geometry.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, 0.5 + (uv.getX(i) - 0.5) * (1.03 * 2 * S / N), 0.5 + (uv.getY(i) - 0.5) * (1.03 * 2 * S / N)); m.layers.set(NOINK); m.frustumCulled = false; this.root.position.set(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 0.01); this.root.add(m); this.d.tex.generateMipmaps = true; }
  update(f: number) { if (f < 455 || (f >= 502 && f < 554)) this.d.set(String(f), (g) => draw(g, f)); }
}
