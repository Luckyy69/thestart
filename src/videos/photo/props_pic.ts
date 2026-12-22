// OWNER: agent b (props). THE PICTURES: PicTex paints ONE canvas = the painted fair (here) + the people (agent c's cast_pic drawInPic, the SAME drawing code as the 3D cards) + the raccoon's
// sparkle. Everything is painted for the TRUE side; pic.flip mirrors the WHOLE canvas (a mirror). picGeo = the outline (oval / round / print) with matching uvs; picEdge = its outline points.
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { Pic, PicActor, Look, sparkK, cycSin, EG_PAL as P, hash2 } from "./story";
import { drawInPic, drawSpark } from "./cast_pic";
import { fkey } from "./cast_ph_kit";
import { Dyn, canvasTex } from "./props_kit";
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2, disc = (g: G, x: number, y: number, r: number, c: string) => { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); };
const soft = (g: G, x: number, y: number, r: number, c: string, a: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r), n = parseInt(c.slice(1), 16), s = `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`; q.addColorStop(0, `rgba(${s},${a})`); q.addColorStop(0.45, `rgba(${s},${a * 0.5})`); q.addColorStop(1, `rgba(${s},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); };
const mixC = (a: string, b: string, k: number) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), m = (s: number) => Math.round(((A >> s) & 255) * (1 - k) + ((B >> s) & 255) * k); return `rgb(${m(16)},${m(8)},${m(0)})`; };
/** the painted fair behind the people (a 768 x 960 canvas, stretched; softly out of focus so the people stay crisp): the SAME fair as the 3D backdrop: sky, low sun over the sea, sea wall,
 *  the big wheel with hanging cabins, striped tents, planters, lamp garlands, wet reflecting boards */
const back = (look: Look): HTMLCanvasElement => canvasTex("phBack" + look, 768, 960, (g0) => {
  const cv = document.createElement("canvas"); cv.width = 768; cv.height = 960; const g = cv.getContext("2d")!; g.scale(1.5, 1.5);
  const W = 512, H = 640, gold = look === "gold", HZ = 384, sky = g.createLinearGradient(0, 0, 0, HZ); (gold ? ["#4668e6", "#a77be4", "#ff8f9c", "#ffd27a"] : ["#251f86", "#6d35bd", "#d646ae", "#ff9270"]).forEach((c, i) => sky.addColorStop([0, 0.36, 0.72, 1][i], c)); g.fillStyle = sky; g.fillRect(0, 0, W, H);
  // cloud banks, lit from below
  for (const [x, y, r] of [[60, 236, 34], [104, 226, 44], [150, 240, 30], [330, 292, 26], [370, 284, 36], [412, 294, 26], [214, 120, 22], [246, 112, 30], [280, 122, 22]]) { disc(g, x, y + 5, r, gold ? "#ffb08c" : "#f0609c"); disc(g, x, y, r, gold ? "#ffe0c4" : "#b45ac4"); }
  if (gold) { soft(g, 116, 346, 220, "#fff0b0", 0.95); disc(g, 116, 346, 40, "#fff6cc"); }
  // the sea + its round glints, the round sea wall
  const se = g.createLinearGradient(0, HZ, 0, HZ + 50); se.addColorStop(0, gold ? "#ffb884" : "#c04a9a"); se.addColorStop(1, gold ? "#4a78cc" : "#3a3a9c"); g.fillStyle = se; g.fillRect(0, HZ, W, 60); for (let i = 0; i < 9; i++) soft(g, 116 + (hash2(i, 7) - 0.5) * 50, HZ + 6 + i * 4, 12, "#fff0b0", gold ? 0.7 : 0.25);
  // the wheel: a lit double rim, spokes of round lamps, hanging cabins with warm windows, one broad foot
  const wx = 366, wy = 208, R = 140; soft(g, wx, wy, 230, gold ? "#fff0c0" : "#ff9a5a", gold ? 0.3 : 0.6);
  g.fillStyle = gold ? "#8a6ad0" : "#4c2a9c"; g.beginPath(); g.moveTo(wx - 14, wy); g.lineTo(wx - 92, HZ + 44); g.lineTo(wx + 92, HZ + 44); g.lineTo(wx + 14, wy); g.fill();
  const ring = (r: number, w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(wx, wy, r, 0, TAU); g.stroke(); }; ring(R, 15, gold ? "#d8a070" : "#8a3a8c"); ring(R, 10, gold ? "#fff4dc" : "#ffd08a"); ring(R - 14, 5, P.coral); 
  for (let i = 0; i < 8; i++) for (let j = 0; j < 6; j++) { const a = (i / 8) * TAU + 0.2, r = 30 + j * 17; if (!gold) soft(g, wx + Math.cos(a) * r, wy + Math.sin(a) * r, 11, "#ffd98a", 0.8); disc(g, wx + Math.cos(a) * r, wy + Math.sin(a) * r, 3, gold ? "#fff4dc" : "#fff0b8"); }
  for (let i = 0; i < 36; i++) { const a = (i / 36) * TAU; disc(g, wx + Math.cos(a) * R, wy + Math.sin(a) * R, 2.6, gold ? P.gold : "#fffbe0"); } // (the striped, scalloped heart of the 3D wheel)
  for (let i = 0; i < 12; i++) { const a = ((i + 0.5) / 12) * TAU, c = i % 2 ? P.cream : [P.coral, P.teal, P.violet][(i / 2) % 3]; disc(g, wx + Math.cos(a) * 52, wy + Math.sin(a) * 52, 14, gold ? c : mixC(c, "#7a2a70", 0.18)); } for (let i = 0; i < 12; i++) { const c = i % 2 ? P.cream : [P.coral, P.teal, P.violet][(i / 2) % 3]; g.fillStyle = gold ? c : mixC(c, "#7a2a70", 0.18); g.beginPath(); g.moveTo(wx, wy); g.arc(wx, wy, 53, (i / 12) * TAU, ((i + 1.03) / 12) * TAU); g.fill(); } ring(50, 5, P.gold); disc(g, wx, wy, 21, mixC(P.coral, "#601040", 0.3)); disc(g, wx, wy, 18, P.coral); disc(g, wx, wy, 10, P.goldHi);
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + 0.13, x = wx + Math.cos(a) * R, y = wy + Math.sin(a) * R + 8, c = [P.coral, P.teal, P.gold, P.pink][i % 4]; if (!gold) soft(g, x, y, 36, "#ffd98a", 0.75); disc(g, x, y + 1, 19, mixC(c, "#401050", 0.45)); disc(g, x, y, 17, c); g.fillStyle = gold ? "#fff0d8" : "#fff2b0"; g.beginPath(); g.ellipse(x, y - 4, 11, 6, 0, 0, TAU); g.fill(); g.fillStyle = P.cream; g.beginPath(); g.ellipse(x, y - 12, 19, 7, 0, 0, TAU); g.fill(); }
  g.fillStyle = gold ? "#8f74d8" : "#54309c"; g.beginPath(); g.roundRect(-20, HZ + 32, W + 40, 60, 16); g.fill(); g.fillStyle = "rgba(255,230,220,0.35)"; g.beginPath(); g.roundRect(-20, HZ + 34, W + 40, 9, 4); g.fill();
  // tents: wide striped cones on low walls, round scallops, a shaded side
  for (const [x, w, y, c] of [[262, 176, 424, P.violet], [64, 236, 394, P.coral], [470, 250, 384, P.teal]] as [number, number, number, string][]) {
    const n = 8, dk = gold ? "#7a2a60" : "#2a1470", top = y - 104;
    for (let i = 0; i < n; i++) { const a = x - w / 2 + (w * i) / n, b = a + w / n, sh = 0.05 + 0.42 * (i / n) + (gold ? 0 : 0.12), cc = i % 2 ? P.cream : c; g.fillStyle = mixC(cc, dk, sh + 0.12); g.fillRect(x + (a - x) * 0.88, y, (w / n) * 0.88 + 0.6, 120); g.fillStyle = mixC(cc, dk, sh); g.beginPath(); g.moveTo(x - 5 + i * 1.2, top); g.lineTo(x - 3.4 + i * 1.2, top); g.quadraticCurveTo(x + (b - x) * 0.45, y - 40, b + 0.4, y); g.lineTo(a, y); g.quadraticCurveTo(x + (a - x) * 0.45, y - 40, x - 5 + i * 1.2, top); g.fill(); }
    for (let i = 0; i < n; i++) { const a = x - w / 2 + (w * (i + 0.5)) / n; disc(g, a, y + 2, w / 15, mixC(i % 2 ? c : P.cream, dk, 0.08 + 0.4 * (i / n))); }
    if (!gold) soft(g, x, y + 50, w * 0.42, "#ffc060", 0.55);
  }
  // wet boards: planks toward the sea, round pools of lamp colour, the wheel's warm reflection
  const y0 = 500, fl = g.createLinearGradient(0, y0, 0, H); fl.addColorStop(0, gold ? "#d27c50" : "#83407e"); fl.addColorStop(1, gold ? "#87414c" : "#3e2468"); g.fillStyle = fl; g.fillRect(0, y0, W, H); for (let i = -9; i < 9; i++) if (i % 2) { g.fillStyle = "rgba(60,16,50,0.16)"; g.beginPath(); g.moveTo(256 + i * 34, y0); g.lineTo(256 + (i + 1) * 34, y0); g.lineTo(256 + (i + 1) * 74, H); g.lineTo(256 + i * 74, H); g.fill(); }
  soft(g, wx, 570, 120, "#ffd98a", gold ? 0.35 : 0.6); if (gold) soft(g, 116, 560, 110, "#fff0b0", 0.5); for (let i = 0; i < 12; i++) soft(g, W * hash2(i, 1), H * (0.82 + 0.16 * hash2(i, 2)), 40, ["#ffd98a", "#ff8fb8", "#8fe0ff"][i % 3], 0.55);
  for (const x of [168, 356]) { for (const [dx, dy, r] of [[-22, 6, 20], [22, 6, 20], [0, -6, 26]]) { disc(g, x + dx, 488 + dy, r, gold ? "#2a8a70" : "#22607a"); disc(g, x + dx - 4, 484 + dy, r * 0.62, gold ? "#6ccf8c" : "#4a9a98"); } g.fillStyle = mixC(P.coral, "#601040", gold ? 0.1 : 0.4); g.beginPath(); g.roundRect(x - 36, 496, 72, 34, 14); g.fill(); }
  g0.filter = "blur(1.6px)"; g0.drawImage(cv, 0, 0); g0.filter = "none"; g0.scale(1.5, 1.5);
  // lamp garlands (round lamps, no cable), crisp and warm
  for (const [n, y, d, r] of [[12, 40, 74, 8.5], [15, 118, 46, 5.5]]) for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, x = u * W, yy = y + d * 4 * u * (1 - u); soft(g0, x, yy, r * 4.4, "#ffc860", gold ? 0.6 : 1); disc(g0, x, yy, r, i % 3 === 1 ? "#ffd0a0" : "#fff2c8"); }
}).image as HTMLCanvasElement;
/** where the raccoon's sparkle sits (rel. to his head, x his k): always beside a face, never on one */
const SPK: Partial<Record<Pic["id"], [number, number, number]>> = { hook: [0.06, 0.31, 0.1], print: [0.13, 0.33, 0.12], pier: [0.13, 0.33, 0.12], group: [-0.29, -0.1, 0.1] };
export class PicTex {
  dyn: Dyn; mat: THREE.MeshBasicMaterial;
  constructor(w: number, h: number, public ppm: number) { this.dyn = new Dyn(Math.round(w * ppm), Math.round(h * ppm)); this.mat = new THREE.MeshBasicMaterial({ map: this.dyn.tex, fog: false }); }
  /** f = the live frame (mirrors breathe; a photo stays still) */
  set(p: Pic, f: number, k = 1) {
    const live = p.kind === "mirror" && !p.id.startsWith("port"), sp = sparkK(f, p.id), W = this.dyn.w, H = this.dyn.h, m = this.ppm; this.mat.color.setScalar(k);
    this.dyn.set(fkey([p.id, p.flip, p.bg, p.off, p.actors, sp, live ? Math.round(f) : 0]), (g) => {
      g.save(); if (p.flip) { g.translate(W, 0); g.scale(-1, 1); }
      const bare = p.kind === "mirror" && !p.actors.length; if (bare) g.filter = `blur(${Math.round(0.016 * m)}px)`;   // (an EMPTY glass: only light and colour, so nobody misses a person in it)
      g.drawImage(back(p.bg), -W * 0.04, -H * 0.02, W * 1.08, H * 1.04); g.filter = "none"; if (bare) { this.shine(g, 0.62, 0.2, 0.34, "255,236,214"); this.shine(g, 0.3, 0.12, 0.3, "255,236,214"); }
      if (p.off > 0.02) { soft(g, W * 0.46, H * 0.5, H * 0.62, "#fff0c8", 0.5 * p.off); }   // (a touch too much flash, behind the people)
      else soft(g, W * 0.5, H * 0.46, H * 0.5, "#ffe2a0", 0.34);
      const pen = new Pen(g); pen.ol = 5; for (const a of p.actors) drawInPic(pen, a, live ? f : 0, W / 2, H / 2, m);
      const r = p.actors.find((a: PicActor) => a.who === "rac"); if (r && sp > 0) { const [dx, dy, q] = SPK[p.id] ?? [0.2, 0.21, 0.13]; drawSpark(g, W / 2 + (r.x + dx * r.k) * m, H / 2 - (r.y + dy * r.k) * m, q * r.k * m, sp); }
      g.restore();
      if (p.kind === "mirror") this.glass(g, p, live ? f : 0); else this.gloss(g);
    });
  }
  private line(g: G, p: Pic, inset: number) { const E = picEdge(p.shape, this.dyn.w / this.ppm, this.dyn.h / this.ppm, -inset), m = this.ppm, x = this.dyn.w / 2, y = this.dyn.h / 2; E.forEach((q, i) => (i ? g.lineTo(x + q.x * m, y - q.y * m) : g.moveTo(x + q.x * m, y - q.y * m))); g.closePath(); }
  /** a soft diagonal gloss: s = its place along the diagonal 0..1, w = half width, a = strength */
  private shine(g: G, s: number, w: number, a: number, c = "255,255,255") { const W = this.dyn.w, H = this.dyn.h, q = g.createLinearGradient(0, 0, W, H * 0.62), z = (x: number) => Math.max(0, Math.min(1, x)); q.addColorStop(z(s - w), `rgba(${c},0)`); q.addColorStop(z(s - w * 0.35), `rgba(${c},${a})`); q.addColorStop(z(s + w * 0.35), `rgba(${c},${a})`); q.addColorStop(z(s + w), `rgba(${c},0)`); g.fillStyle = q; g.fillRect(0, 0, W, H); }
  /** THICK GLASS: a polished bevel that refracts the picture (shifted + brighter), a bright inner line, the frame's soft shadow on the glass, a slowly moving sheen in the corners */
  private glass(g: G, p: Pic, f: number) {
    const W = this.dyn.w, H = this.dyn.h, m = this.ppm, bv = 0.05; g.lineJoin = "round";
    g.save(); g.beginPath(); this.line(g, p, -0.02); this.line(g, p, bv); g.clip("evenodd"); g.drawImage(this.dyn.cv, -W * 0.07, -H * 0.06, W * 1.14, H * 1.12); const q = g.createLinearGradient(0, 0, W, H); q.addColorStop(0, "rgba(255,255,255,0.62)"); q.addColorStop(0.32, "rgba(190,240,255,0.2)"); q.addColorStop(0.6, "rgba(90,40,140,0.28)"); q.addColorStop(1, "rgba(255,240,210,0.5)"); g.fillStyle = q; g.fillRect(0, 0, W, H); g.restore();
    g.beginPath(); this.line(g, p, bv); g.lineWidth = 0.009 * m; g.strokeStyle = "rgba(255,255,255,0.72)"; g.stroke(); g.beginPath(); this.line(g, p, bv + 0.009); g.lineWidth = 0.007 * m; g.strokeStyle = "rgba(60,20,90,0.3)"; g.stroke();
    g.save(); g.shadowColor = "rgba(50,14,70,0.75)"; g.shadowBlur = 0.075 * m; g.shadowOffsetY = 0.02 * m; g.beginPath(); this.line(g, p, -0.012); g.lineWidth = 0.03 * m; g.strokeStyle = "rgba(70,20,80,0.8)"; g.stroke(); g.restore();
    const d = 0.045 * cycSin(f, 0.25); this.shine(g, 0.2 + d, 0.1, 0.26); this.shine(g, 0.345 + d, 0.035, 0.18); this.shine(g, 0.86 + d, 0.07, 0.15);
  }
  /** GLOSSY PHOTO: one soft gloss over the upper corner, a warm vignette, a hair of shade where the picture meets the paper */
  private gloss(g: G) {
    const W = this.dyn.w, H = this.dyn.h, q = g.createRadialGradient(W / 2, H / 2, H * 0.42, W / 2, H / 2, H * 0.8); q.addColorStop(0, "rgba(80,30,60,0)"); q.addColorStop(1, "rgba(80,30,60,0.3)"); g.fillStyle = q; g.fillRect(0, 0, W, H);
    this.shine(g, 0.13, 0.1, 0.34, "255,250,235"); this.shine(g, 0.27, 0.03, 0.22, "255,250,235");
  }
}
/** the outline of an image, grown by g (m), n points, counter-clockwise */
export const picEdge = (shape: Pic["shape"], w: number, h: number, g = 0, n = 96): THREE.Vector2[] => {
  if (shape === "oval") return Array.from({ length: n }, (_, i) => { const a = (i / n) * TAU, c = Math.cos(a), s = Math.sin(a), e = 2 / 2.25; return new THREE.Vector2(Math.sign(c) * Math.pow(Math.abs(c), e) * (w / 2 + g), Math.sign(s) * Math.pow(Math.abs(s), e) * (h / 2 + g)); });
  const r0 = shape === "round" ? 0.17 * w : 0.035, hw = w / 2 + g, hh = h / 2 + g, r = r0 + g, k = 12, out: THREE.Vector2[] = [];
  for (const [cx, cy, a0] of [[hw - r, hh - r, 0], [-hw + r, hh - r, 0.25], [-hw + r, -hh + r, 0.5], [hw - r, -hh + r, 0.75]]) for (let i = 0; i <= k; i++) { const a = (a0 + (0.25 * i) / k) * TAU; out.push(new THREE.Vector2(cx + Math.cos(a) * r, cy + Math.sin(a) * r)); }
  return out;
};
export const picGeo = (shape: Pic["shape"], w: number, h: number) => { const g = new THREE.ShapeGeometry(new THREE.Shape(picEdge(shape, w, h))), p = g.getAttribute("position"), uv = g.getAttribute("uv"); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / w + 0.5, p.getY(i) / h + 0.5); return g; };
