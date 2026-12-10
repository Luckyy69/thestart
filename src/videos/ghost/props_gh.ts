// OWNER: agent b (interior / props). The PROP builders of "Ghost Colours" (props.ts holds the contracts + the Props class):
//   portraitTex   THE PAINTING: BEAN head + shoulders in REAL colours, the stare pose (round peach head, brown helmet hair + two tufts,
//                 big round eyes with amber irises, ink brows, a calm closed smile, pink cheeks, ears, the red + cream striped tee), a warm
//                 gold sky + soft hills, visible brush daubs, a little red drip from the shirt. The NOSE spot is still bare (a faint
//                 pencil circle): the last stroke paints it. The nose sits at NOSE_UV.
//   noseDabTex    the wet red nose dab (a painterly blob, nostril dots, a glossy highlight): its own card, grows only.
//   PaintedCanvas the stretched canvas (a cream-edged stretcher box + the painting) + the nose dab + a slow wet drip under it.
//   paletteTable  a little round wooden side table: a kidney palette with paint blobs + a jar of brushes + a paint pot.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { Batch, tmat, cylY, sph, boxG } from "./body_mat";
import { GH_PAL, NOSE_UV } from "./story";

type G = CanvasRenderingContext2D;
const INK = GH_PAL.ink, TAU = Math.PI * 2;
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const hh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

export const PORT_PX = { w: 1024, h: 1280 };
/** the nose centre in canvas px (from NOSE_UV: u across from the centre, v up from the centre) */
const NX = PORT_PX.w * (0.5 + NOSE_UV[0]), NY = PORT_PX.h * (0.5 - NOSE_UV[1]);
/** painterly daubs clipped to the current path: n short soft strokes in the given colours */
const daub = (g: G, path: () => void, cols: string[], n: number, seed: number, box: [number, number, number, number], wid: [number, number] = [14, 34], ang = 0, a = 0.32) => {
  g.save(); path(); g.clip(); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const x = box[0] + hh(i, seed) * box[2], y = box[1] + hh(seed, i + 0.5) * box[3], L = 30 + hh(i + 3, seed) * 70, t = ang + (hh(i, seed + 7) - 0.5) * 0.7;
    g.strokeStyle = cols[i % cols.length]; g.globalAlpha = a * (0.6 + 0.4 * hh(i, seed + 2)); g.lineWidth = wid[0] + hh(i + 9, seed) * (wid[1] - wid[0]);
    g.beginPath(); g.moveTo(x - Math.cos(t) * L / 2, y - Math.sin(t) * L / 2); g.lineTo(x + Math.cos(t) * L / 2, y + Math.sin(t) * L / 2); g.stroke();
  }
  g.restore();
};
/** a wobbly brush outline: stroke the current path a few times with tiny offsets (hand-painted ink) */
const brushInk = (g: G, path: () => void, w: number, seed: number) => {
  g.save(); g.strokeStyle = INK; g.lineJoin = "round"; g.lineCap = "round";
  for (let k = 0; k < 3; k++) { g.save(); g.translate((hh(k, seed) - 0.5) * 3, (hh(seed, k) - 0.5) * 3); g.lineWidth = w * (k ? 0.55 : 1); g.globalAlpha = k ? 0.45 : 1; path(); g.stroke(); g.restore(); }
  g.restore();
};

export const portraitTex = () => clampT(ctex("gh_portrait", PORT_PX.w, PORT_PX.h, (g) => {
  const W = PORT_PX.w, H = PORT_PX.h, cx = W / 2;
  // ---- the primed canvas + the warm gold sky
  const sky = g.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#ffae5a"); sky.addColorStop(0.55, "#ffcf7e"); sky.addColorStop(1, "#ffe0a0");
  g.fillStyle = sky; g.fillRect(0, 0, W, H);
  daub(g, () => { g.beginPath(); g.rect(0, 0, W, H); }, ["#ffe6a8", "#ff9e50", "#ffc070", "#ffd890"], 260, 11, [0, 0, W, H], [22, 48], 0.05, 0.28);
  // soft far hills + a green meadow band
  const hill = (y0: number, amp: number, ph: number) => () => { g.beginPath(); g.moveTo(0, H); g.lineTo(0, y0); for (let x = 0; x <= W; x += 16) g.lineTo(x, y0 - amp * Math.sin(x / W * 5 + ph) - amp * 0.4 * Math.sin(x / W * 13 + ph)); g.lineTo(W, H); g.closePath(); };
  hill(760, 26, 0.8)(); g.fillStyle = "#c89ac8"; g.fill(); daub(g, hill(760, 26, 0.8), ["#d8b0d8", "#b088c0"], 60, 21, [0, 680, W, 200], [16, 30], 0.1);
  hill(860, 18, 2.2)(); g.fillStyle = "#7cc05a"; g.fill(); daub(g, hill(860, 18, 2.2), ["#94d46a", "#5ea848", "#a8dc78"], 140, 23, [0, 820, W, 460], [14, 30], -0.1, 0.4);
  // ---- the shoulders: the red + cream striped tee (short round sleeves)
  const torso = () => { g.beginPath(); g.moveTo(130, H + 20); g.bezierCurveTo(110, 1060, 190, 980, 330, 962); g.lineTo(W - 330, 962); g.bezierCurveTo(W - 190, 980, W - 110, 1060, W - 130, H + 20); g.closePath(); };
  torso(); g.fillStyle = GH_PAL.stripeRed; g.fill();
  g.save(); torso(); g.clip(); g.fillStyle = GH_PAL.stripeCream;
  for (let y = 1010; y < H; y += 96) { g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= W; x += 32) g.lineTo(x, y + Math.sin(x * 0.02 + y) * 4); for (let x = W; x >= 0; x -= 32) g.lineTo(x, y + 42 + Math.sin(x * 0.02 + y + 1) * 4); g.closePath(); g.fill(); }
  g.restore();
  daub(g, torso, ["#ff5a5a", "#b81e2a", "#fff6e6"], 120, 31, [100, 950, W - 200, 340], [10, 22], 0, 0.22);
  brushInk(g, torso, 14, 1);
  for (const s of [-1, 1]) {   // the sleeve seams
    const p = () => { g.beginPath(); g.moveTo(cx + s * 300, 975); g.quadraticCurveTo(cx + s * 250, 1120, cx + s * 290, H + 10); };
    brushInk(g, p, 9, 2 + s);
  }
  // the neck
  const neck = () => { g.beginPath(); g.moveTo(cx - 70, 830); g.lineTo(cx - 76, 975); g.quadraticCurveTo(cx, 1010, cx + 76, 975); g.lineTo(cx + 70, 830); g.closePath(); };
  neck(); g.fillStyle = "#f2b88c"; g.fill(); brushInk(g, neck, 10, 3);
  // the collar
  const collar = () => { g.beginPath(); g.moveTo(cx - 110, 960); g.quadraticCurveTo(cx, 1035, cx + 110, 960); };
  brushInk(g, collar, 14, 4);
  // a little red paint drip running down from the shirt hem
  g.fillStyle = GH_PAL.stripeRed; g.beginPath(); g.moveTo(cx + 196, 1250); g.lineTo(cx + 206, 1250); g.lineTo(cx + 204, H); g.lineTo(cx + 198, H); g.closePath(); g.fill();
  // ---- the ears + the head
  const HX = cx, HY = 600, RX = 300, RY = 290;
  for (const s of [-1, 1]) {
    const ear = () => { g.beginPath(); g.ellipse(HX + s * (RX - 6), HY + 40, 56, 72, 0, 0, TAU); };
    ear(); g.fillStyle = GH_PAL.skin; g.fill(); brushInk(g, ear, 12, 5 + s);
    const inner = () => { g.beginPath(); g.ellipse(HX + s * (RX + 4), HY + 44, 22, 36, 0, 0, TAU); }; inner(); g.fillStyle = "#f4a888"; g.fill();
  }
  const head = () => { g.beginPath(); g.ellipse(HX, HY, RX, RY, 0, 0, TAU); };
  head(); g.fillStyle = GH_PAL.skin; g.fill();
  daub(g, head, ["#ffe0c0", "#f6b890", "#ffd4b0"], 160, 41, [HX - RX, HY - RY, 2 * RX, 2 * RY], [12, 26], 0.3, 0.3);
  for (const s of [-1, 1]) {   // pink cheeks
    const gr = g.createRadialGradient(HX + s * 190, HY + 90, 5, HX + s * 190, HY + 90, 70);
    gr.addColorStop(0, "rgba(255,130,140,0.55)"); gr.addColorStop(1, "rgba(255,130,140,0)"); g.fillStyle = gr; g.fillRect(HX + s * 190 - 80, HY + 10, 160, 160);
  }
  brushInk(g, head, 15, 6);
  // ---- the hair: a brown helmet with a bumpy fringe + two tufts
  const hair = () => {
    g.beginPath(); g.moveTo(HX - RX - 8, HY - 30);
    g.bezierCurveTo(HX - RX - 30, HY - RY - 70, HX + RX + 30, HY - RY - 70, HX + RX + 8, HY - 30);
    g.quadraticCurveTo(HX + RX - 20, HY - 120, HX + RX - 56, HY - 150);
    const n = 6, x0 = HX + RX - 56, x1 = HX - RX + 56;
    for (let i = 0; i < n; i++) { const a = x0 + ((x1 - x0) * i) / n, b = x0 + ((x1 - x0) * (i + 1)) / n; g.quadraticCurveTo((a + b) / 2, HY - 118 + (i % 2) * 8, b, HY - 160 + (i % 2) * 12); }
    g.quadraticCurveTo(HX - RX + 20, HY - 120, HX - RX - 8, HY - 30); g.closePath();
  };
  hair(); g.fillStyle = GH_PAL.hair; g.fill();
  daub(g, hair, ["#9a6438", "#5a3418", "#a8703f"], 120, 51, [HX - RX - 30, HY - RY - 60, 2 * RX + 60, 330], [10, 22], 0.6, 0.35);
  brushInk(g, hair, 14, 7);
  const tuft = (x: number, dx: number) => () => { g.beginPath(); g.moveTo(x - 34, HY - RY - 10); g.quadraticCurveTo(x + dx * 0.4, HY - RY - 80, x + dx, HY - RY - 112); g.quadraticCurveTo(x + dx * 0.3, HY - RY - 40, x + 34, HY - RY - 14); g.closePath(); };
  for (const [x, dx] of [[HX - 34, -46], [HX + 30, 26]] as [number, number][]) { const t = tuft(x, dx); t(); g.fillStyle = GH_PAL.hair; g.fill(); brushInk(g, t, 12, 8 + x); }
  // ---- the eyes (big, round, open to the viewer) + the brows
  for (const s of [-1, 1]) {
    const ex = HX + s * 118, ey = HY - 58;
    const eye = () => { g.beginPath(); g.ellipse(ex, ey, 66, 70, 0, 0, TAU); };
    eye(); g.fillStyle = "#fffaf2"; g.fill();
    g.beginPath(); g.arc(ex, ey + 2, 42, 0, TAU); g.fillStyle = "#c07a28"; g.fill();
    g.beginPath(); g.arc(ex, ey + 2, 30, 0, TAU); g.fillStyle = "#9a5a1a"; g.fill();
    g.beginPath(); g.arc(ex, ey + 2, 20, 0, TAU); g.fillStyle = "#1a1016"; g.fill();
    g.beginPath(); g.arc(ex - 15, ey - 14, 11, 0, TAU); g.fillStyle = "#ffffff"; g.fill();
    brushInk(g, eye, 12, 9 + s);
    brushInk(g, () => { g.beginPath(); g.moveTo(ex - s * 58, ey - 88); g.quadraticCurveTo(ex, ey - 112, ex + s * 56, ey - 94); }, 16, 10 + s);
  }
  // ---- the calm closed smile
  brushInk(g, () => { g.beginPath(); g.moveTo(HX - 78, HY + 132); g.quadraticCurveTo(HX, HY + 180, HX + 78, HY + 132); }, 14, 11);
  brushInk(g, () => { g.beginPath(); g.moveTo(HX - 92, HY + 122); g.lineTo(HX - 74, HY + 138); g.moveTo(HX + 92, HY + 122); g.lineTo(HX + 74, HY + 138); }, 10, 12);
  // ---- the bare NOSE spot: a faint pencil circle (the last stroke fills it)
  g.save(); g.strokeStyle = "rgba(90,70,80,0.45)"; g.lineWidth = 4; g.setLineDash([14, 9]);
  g.beginPath(); g.arc(NX, NY, 52, 0, TAU); g.stroke(); g.restore();
  // ---- canvas grain over everything
  for (let i = 0; i < 9000; i++) { g.fillStyle = hh(i, 61) > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(60,30,20,0.05)"; g.fillRect(hh(i, 62) * W, hh(i, 63) * H, 2, 2); }
}));
/** the nose dab's canvas radius in px (the painted nose: 52 px radius on PORT_PX.w) */
export const NOSE_R_PX = 62;
export const noseDabTex = () => clampT(ctex("gh_nosedab", 256, 256, (g) => {
  const c = 128, R = 104;
  // a painterly blob: overlapping dabs, the ink rim, nostril dots, a wet highlight
  const blob = () => { g.beginPath(); for (let i = 0; i <= 48; i++) { const a = (i / 48) * TAU, r = R * (0.94 + 0.06 * Math.sin(a * 5 + 1.3)); g[i ? "lineTo" : "moveTo"](c + Math.cos(a) * r, c + Math.sin(a) * r * 0.96); } g.closePath(); };
  blob(); const gr = g.createRadialGradient(c - 30, c - 34, 10, c, c, R); gr.addColorStop(0, "#ff7a6a"); gr.addColorStop(0.6, "#e8303a"); gr.addColorStop(1, "#b81a2a"); g.fillStyle = gr; g.fill();
  daub(g, blob, ["#ff5a50", "#c8202c", "#ff8a78"], 40, 71, [c - R, c - R, 2 * R, 2 * R], [8, 16], 0.8, 0.35);
  g.save(); g.strokeStyle = INK; g.lineWidth = 13; blob(); g.stroke(); g.restore();
  for (const s of [-1, 1]) { g.beginPath(); g.ellipse(c + s * 30, c + 40, 13, 10, 0, 0, TAU); g.fillStyle = "#6a1020"; g.fill(); }
  g.beginPath(); g.ellipse(c - 34, c - 38, 22, 14, -0.6, 0, TAU); g.fillStyle = "rgba(255,255,255,0.85)"; g.fill();
}));
const dripTex = () => clampT(ctex("gh_noseddrip", 64, 256, (g) => {
  g.fillStyle = "#d8283a"; g.beginPath(); g.moveTo(22, 0); g.lineTo(42, 0); g.lineTo(38, 212); g.arc(32, 222, 14, 0, Math.PI); g.lineTo(26, 212); g.closePath(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.55)"; g.fillRect(28, 10, 4, 180);
}));

export class PaintedCanvas {
  root = new THREE.Group();
  private dab: THREE.Mesh; private drip: THREE.Mesh; private dabR: number; private dripL: number;
  /** C = the canvas centre (world), w x h */
  constructor(C: [number, number, number], w: number, h: number) {
    this.root.position.set(...C);
    const B = new Batch(0.2);
    B.add(boxG(w, h, 0.028, 0, 0, -0.016), "#f2e8d4", "matte");              // the stretched canvas (wraps the stretcher)
    B.add(boxG(w * 0.96, 0.03, 0.02, 0, -h / 2 + 0.03, -0.04), "#b8844a", "paint");   // the stretcher bars behind
    B.add(boxG(w * 0.96, 0.03, 0.02, 0, h / 2 - 0.03, -0.04), "#b8844a", "paint");
    B.build(this.root);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(portraitTex(), "matte", 0.22)); face.position.z = 0.0005; face.receiveShadow = true; this.root.add(face);
    const nx = NOSE_UV[0] * w, ny = NOSE_UV[1] * h;
    this.dabR = (NOSE_R_PX / PORT_PX.w) * w * (128 / 104);
    this.dab = new THREE.Mesh(new THREE.PlaneGeometry(2 * this.dabR, 2 * this.dabR), new THREE.MeshBasicMaterial({ map: noseDabTex(), transparent: true, depthWrite: false, color: new THREE.Color(0.97, 0.94, 0.92) }));
    this.dab.position.set(nx, ny, 0.004); this.dab.renderOrder = 3; this.dab.layers.set(NOINK); this.root.add(this.dab);
    this.dripL = 0.06;
    this.drip = new THREE.Mesh(new THREE.PlaneGeometry(0.012, this.dripL).translate(0, -this.dripL / 2, 0), new THREE.MeshBasicMaterial({ map: dripTex(), transparent: true, depthWrite: false, color: new THREE.Color(0.97, 0.94, 0.92) }));
    this.drip.position.set(nx + this.dabR * 0.28, ny - this.dabR * 0.62, 0.0035); this.drip.renderOrder = 2; this.drip.layers.set(NOINK); this.root.add(this.drip);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** dab 0..1 (the nose dab grows on, only grows), drip 0..1 (the wet drip runs down, only grows) */
  set(dab: number, drip: number) {
    this.dab.visible = dab > 0.001; this.dab.scale.setScalar(Math.max(0.001, dab));
    this.drip.visible = drip > 0.001; this.drip.scale.set(1, Math.max(0.001, drip), 1);
  }
}

/** THE PALETTE TABLE: a little round side table (top at y 0.72), a kidney palette with blobs, a jar of brushes, a paint pot (local, soles at 0) */
export const paletteTable = () => {
  const g = new THREE.Group(), B = new Batch(0.25), top = 0.72;
  B.add(cylY(0.25, 0.04, 0, top - 0.02, 0, 32), "#b8844a", "paint");
  B.add(cylY(0.035, top - 0.04, 0, (top - 0.04) / 2, 0, 12), "#9a6a3a", "paint");
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.4; B.add(boxG(0.24, 0.03, 0.05, Math.cos(a) * 0.1, 0.02, Math.sin(a) * 0.1).rotateY(-a), "#9a6a3a", "paint"); }
  // the kidney palette
  const s = new THREE.Shape(); s.absellipse(0, 0, 0.16, 0.11, 0, TAU, false, 0);
  const hole = new THREE.Path(); hole.absellipse(0.09, -0.035, 0.022, 0.018, 0, TAU, true, 0); s.holes.push(hole);
  const pg = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.003, bevelSegments: 2, curveSegments: 32 });
  pg.rotateX(-Math.PI / 2); pg.translate(-0.04, top + 0.004, 0.06); B.add(pg, GH_PAL.palette, "paint");
  const blobs: [number, number, string][] = [[-0.14, 0.02, "#e0303a"], [-0.1, 0.11, "#fff0d8"], [-0.02, 0.15, "#ffcfa6"], [0.06, 0.13, "#7a4a2a"], [-0.16, 0.1, "#ffc070"], [-0.06, -0.02, "#2a6ae8"], [0.02, 0.03, "#2ab84a"]];
  for (const [x, z, c] of blobs) B.add(sph(0.022, x, top + 0.024, z, 1, 0.45, 1, 14), c, "gloss");
  // the brush jar (a glazed pot) + brushes, and a paint pot
  B.add(cylY(0.05, 0.13, 0.13, top + 0.065, -0.1, 20, 0.045), "#4a8ad8", "gloss");
  for (let i = 0; i < 4; i++) {
    const a = -0.35 + i * 0.25, bx = 0.13 + Math.sin(a) * 0.06, bz = -0.1 + (i % 2 ? 0.015 : -0.015);
    const h0 = top + 0.06, L = 0.26 + 0.03 * (i % 2);
    const geo = cylY(0.007, L, 0, L / 2, 0, 8, 0.005); geo.rotateZ(-a * 0.5); geo.translate(bx, h0, bz); B.add(geo, ["#e0303a", "#ffc070", "#2ab84a", "#f0e0c0"][i], "gloss");
    const tip = sph(0.012, 0, 0, 0, 0.8, 1.8, 0.8, 10); tip.translate(0, L + 0.01, 0); tip.rotateZ(-a * 0.5); tip.translate(bx, h0, bz); B.add(tip, "#3a2418", "matte");
  }
  B.add(cylY(0.04, 0.07, -0.16, top + 0.035, -0.11, 18), "#f0e0c0", "paint");
  B.add(cylY(0.041, 0.012, -0.16, top + 0.076, -0.11, 18), "#e0303a", "gloss");
  B.build(g);
  g.traverse((o) => { o.frustumCulled = false; });
  return g;
};
