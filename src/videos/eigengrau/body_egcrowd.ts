// OWNER: agent b (interior). THE LIGHT-CATCHER CROWD of "Own Grey" (swallow body_swair's technique: ONE InstancedMesh of cut-out cards
// from a Canvas2D atlas, NOINK (the drawings carry their own ink), a self-glow so they read in the dim stadium; they CAST alpha-tested
// shadows (a custom depth material reads the same atlas cell): the low gate glow throws their long shadows away from the lens).
//   drawCatcher(g, cx, foot, s, pose, o)  ONE light catcher (exported: cast draws THE HERO with the SAME drawing, so he matches): a tall
//     lilac-blue bean, a dark-blue beanie with a pom, big dot eyes with glints, blush, a happy little mouth, stubby feet, and an ORANGE
//     CATCHER MITT (a puffy padded glove, darker web + laces) held up ready beside his head.
//   Cells: 0 READY (eyes up, the mitt at his ear), 1 READY-B (eyes up-left, the mitt a bit lower), 2 WAVE (the mitt thrown high, "o!"),
//     3 LOOK (eyes + a little "o" to screen-right, the mitt lowered: mirrored to look left), 4 YAWN (eyes shut, a big yawn: a sparse gag).
//   The cards turn about y to face the camera (pure function of the camera = of (id, t)); a slow seeded idle sway + breathing.
//   THE WAVE (eyeAt.wave / wph, 380-402): a stadium wave of thrown-up mitts rolls across the rows away from C4rows' camera (+x -> -x).
//   THE TWINKLES (eyeAt.twinkle / tph, 284-330): seeded sparse mitts fizz a faint star-spark (additive NOINK sprites, each held a whole
//     8-frame slot with a soft envelope: never a per-frame flicker); on "own light" (306-326) ~30 % at once = a starfield.
//   THE LOOK (476-546): after the flip the neighbours turn to stare at the hero (staggered by distance), each one held to 546.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { V3, FPS, EYE, HERO_L, FIELD_Y, ROD_H, ROW_DZ, ROD_DX, SOCKET_L, EG_PAL, eyeAt, clamp01 } from "./story";

const INK = EG_PAL.ink, TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const hs = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const ell = (g: G, x: number, y: number, rx: number, ry: number, fill: string | CanvasGradient | null, lw = 0, rot = 0) => {
  g.beginPath(); g.ellipse(x, y, Math.max(0.1, rx), Math.max(0.1, ry), rot, 0, TAU); if (fill) { g.fillStyle = fill; g.fill(); } if (lw) { g.lineWidth = lw; g.strokeStyle = INK; g.stroke(); }
};
export type CatcherPose = "ready" | "readyB" | "wave" | "look" | "yawn" | "pop" | "shrug";
/** the catcher MITT: a puffy padded glove seen palm-on (four finger humps, a thumb lobe, a laced web, a pocket), centre (x, y), size s
 *  (its height in px), tilt rot */
export const drawMitt = (g: G, x: number, y: number, s: number, rot: number, lw: number) => {
  g.save(); g.translate(x, y); g.rotate(rot); const k = s / 100;
  const parts: [number, number, number, number, number][] = [
    [0, 10, 36, 38, 0], [-24, -26, 10, 22, -0.12], [-8, -32, 10, 24, -0.04], [8, -32, 10, 24, 0.04], [24, -26, 10, 21, 0.14], [-40, 2, 12, 22, -0.55],
  ];
  const all = (grow: number, fill: string | CanvasGradient) => { g.fillStyle = fill; for (const [px, py, rx, ry, r] of parts) { g.beginPath(); g.ellipse(px * k, py * k, rx * k + grow, ry * k + grow, r, 0, TAU); g.fill(); } };
  all(lw * 1.1, INK);
  const gr = g.createRadialGradient(-10 * k, -14 * k, 4 * k, 0, 0, 64 * k); gr.addColorStop(0, "#ffb868"); gr.addColorStop(0.55, EG_PAL.mitt); gr.addColorStop(1, EG_PAL.mittDk);
  all(0, gr);
  // finger separations + the laced web between the thumb and the index finger
  g.lineCap = "round"; g.strokeStyle = "rgba(120,52,14,0.9)"; g.lineWidth = lw * 0.9;
  for (const sx of [-16, 0, 16]) { g.beginPath(); g.moveTo(sx * k, -44 * k); g.lineTo(sx * k * 0.9, -14 * k); g.stroke(); }
  g.fillStyle = EG_PAL.mittDk; g.beginPath(); g.moveTo(-34 * k, -22 * k); g.lineTo(-24 * k, -6 * k); g.lineTo(-44 * k, -10 * k); g.closePath(); g.fill();
  g.strokeStyle = "#fff0d8"; g.lineWidth = lw * 0.55; for (let i = 0; i < 3; i++) { g.beginPath(); g.moveTo((-40 + i * 4) * k, (-18 + i * 4) * k); g.lineTo((-30 + i * 2) * k, (-16 + i * 5) * k); g.stroke(); }
  // the pocket (a darker oval) + the heel laces + a shiny dab
  ell(g, 0, 10 * k, 22 * k, 20 * k, "rgba(150,64,18,0.42)");
  g.strokeStyle = "#fff0d8"; g.lineWidth = lw * 0.6; g.setLineDash([4 * k, 5 * k]);
  g.beginPath(); g.moveTo(-30 * k, 30 * k); g.quadraticCurveTo(0, 46 * k, 30 * k, 30 * k); g.stroke(); g.setLineDash([]);
  ell(g, -20 * k, -6 * k, 6 * k, 10 * k, "rgba(255,240,210,0.6)", 0, -0.4);
  // the wrist cuff
  g.beginPath(); g.moveTo(-20 * k, 40 * k); g.quadraticCurveTo(0, 52 * k, 20 * k, 40 * k); g.lineTo(17 * k, 58 * k); g.quadraticCurveTo(0, 66 * k, -17 * k, 58 * k); g.closePath();
  g.fillStyle = "#c86a2a"; g.fill(); g.lineWidth = lw; g.strokeStyle = INK; g.stroke();
  g.restore();
};
/** ONE light catcher. cx = centre x, foot = the soles' y, s = px per 100 units (the bean is 100 units = ROD_H tall incl. the beanie) */
export const drawCatcher = (g: G, cx: number, foot: number, s: number, pose: CatcherPose, o: { look?: number } = {}) => {
  const k = s / 100, lw = 3.2 * k * 1.6, X = (u: number) => cx + u * k, Y = (v: number) => foot - v * k; // v up
  const bodyC = Y(46), rx = 23 * k, ry = 42 * k;
  // the mitt arm geometry per pose
  const mitt: { x: number; y: number; r: number; s: number } =
    pose === "wave" ? { x: 32, y: 106, r: 0.25, s: 27 } : pose === "look" ? { x: 33, y: 50, r: 0.5, s: 24 } : pose === "readyB" ? { x: 34, y: 70, r: 0.2, s: 25 } :
    pose === "yawn" ? { x: 32, y: 56, r: 0.35, s: 24 } : pose === "pop" ? { x: 32, y: 90, r: -0.1, s: 27 } : pose === "shrug" ? { x: 36, y: 64, r: 0.6, s: 24 } : { x: 34, y: 80, r: 0.12, s: 26 };
  const shoulder: [number, number] = [16, 58];
  // feet
  for (const sx of [-1, 1]) ell(g, X(sx * 9), Y(2.5), 9 * k, 5 * k, EG_PAL.rodDk, lw);
  // the free arm (screen-left: a little stub on the hip, or up in a shrug)
  g.lineCap = "round"; const fa = pose === "shrug" ? [[-16, 54], [-33, 64]] : pose === "wave" ? [[-16, 52], [-33, 66]] : [[-16, 50], [-27, 37]];
  g.strokeStyle = INK; g.lineWidth = 9 * k + lw; g.beginPath(); g.moveTo(X(fa[0][0]), Y(fa[0][1])); g.lineTo(X(fa[1][0]), Y(fa[1][1])); g.stroke();
  g.strokeStyle = EG_PAL.rod; g.lineWidth = 9 * k; g.stroke(); ell(g, X(fa[1][0]), Y(fa[1][1]), 5.5 * k, 5.5 * k, EG_PAL.rod, lw * 0.8);
  // the body (a tall bean)
  ell(g, cx, bodyC, rx, ry, INK); ell(g, cx, bodyC, rx - lw, ry - lw, EG_PAL.rod);
  g.save(); g.beginPath(); g.ellipse(cx, bodyC, rx - lw, ry - lw, 0, 0, TAU); g.clip();
  ell(g, X(14), Y(34), 19 * k, 40 * k, "rgba(90,100,200,0.35)");               // form shade (screen-right)
  ell(g, X(-1), Y(28), 13 * k, 16 * k, "rgba(225,230,255,0.55)");               // the belly
  ell(g, X(-11), Y(66), 5 * k, 9 * k, "rgba(255,255,255,0.55)", 0, -0.4);       // a highlight
  g.restore();
  // the face
  const fy = 60, lk = o.look ?? (pose === "look" ? 1 : 0), up = pose === "ready" || pose === "readyB" || pose === "wave" ? 1 : 0;
  if (pose === "yawn") {
    for (const sx of [-1, 1]) { g.strokeStyle = INK; g.lineWidth = 2.6 * k; g.beginPath(); g.arc(X(sx * 8), Y(fy), 4 * k, 0.2, Math.PI - 0.2); g.stroke(); }
    ell(g, X(0), Y(fy - 13), 5.5 * k, 7.5 * k, "#5a1a2a", 2 * k); ell(g, X(0), Y(fy - 16), 3 * k, 2.5 * k, "#ff8a9a");
  } else {
    for (const sx of [-1, 1]) {
      ell(g, X(sx * 8 + 1.5 * lk), Y(fy), 4.6 * k, 5.6 * k, "#fffdf6", 1.6 * k);
      const px = X(sx * 8 + 1.5 * lk + 2.0 * lk - (pose === "readyB" ? 1.2 : 0)), py = Y(fy + 1.6 * up);
      ell(g, px, py, 2.9 * k, 3.4 * k, INK); ell(g, px - 1.0 * k, py - 1.2 * k, 1.1 * k, 1.1 * k, "#ffffff");
    }
    g.strokeStyle = INK; g.lineCap = "round"; g.lineWidth = 2.2 * k;
    if (pose === "wave" || pose === "look" || pose === "pop") ell(g, X(1 + 2 * lk), Y(fy - 11), (pose === "look" ? 2.6 : 3.6) * k, (pose === "look" ? 3 : 4.2) * k, "#5a1a2a", 1.6 * k);
    else { g.beginPath(); g.arc(X(1), Y(fy - 7), 4.5 * k, 0.35, Math.PI - 0.35); g.stroke(); }
  }
  for (const sx of [-1, 1]) ell(g, X(sx * 13 + 1), Y(fy - 7), 3.6 * k, 2.2 * k, "rgba(255,120,160,0.55)");
  // the beanie (dark blue, a rolled band, a pom)
  g.save(); g.beginPath(); g.ellipse(cx, bodyC, rx - lw, ry - lw, 0, 0, TAU); g.clip();
  g.fillStyle = EG_PAL.rodDk; g.fillRect(X(-30), Y(100), 60 * k, (100 - 76) * k);
  g.strokeStyle = "rgba(255,255,255,0.12)"; g.lineWidth = 1.6 * k; for (let i = -4; i <= 4; i++) { g.beginPath(); g.moveTo(X(i * 4.6), Y(80)); g.quadraticCurveTo(X(i * 3.4), Y(88), X(i * 1.6), Y(94)); g.stroke(); }
  g.restore();
  // the ribbed knit band (as wide as the head: never a cap brim) + a fluffy pom
  g.save(); g.beginPath(); g.ellipse(cx, bodyC, rx + 1.2 * k, ry + 1.2 * k, 0, 0, TAU); g.clip();
  g.fillStyle = "#4a54b0"; g.fillRect(X(-30), Y(81), 60 * k, 8 * k);
  g.strokeStyle = "rgba(20,20,60,0.45)"; g.lineWidth = 1.4 * k; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(X(i * 3.6), Y(81)); g.lineTo(X(i * 3.6), Y(73)); g.stroke(); }
  g.restore();
  g.strokeStyle = INK; g.lineWidth = lw * 0.7; g.beginPath(); g.moveTo(X(-22.4), Y(73)); g.quadraticCurveTo(cx, Y(71), X(22.4), Y(73)); g.stroke();
  for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; ell(g, X(1 + Math.cos(a) * 3.2), Y(91 + Math.sin(a) * 3.2), 3.4 * k, 3.4 * k, INK); }
  for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; ell(g, X(1 + Math.cos(a) * 3.2), Y(91 + Math.sin(a) * 3.2), 3.4 * k - lw * 0.6, 3.4 * k - lw * 0.6, "#e8ecff"); }
  ell(g, X(1), Y(91), 4 * k, 4 * k, "#e8ecff");
  // the mitt arm (screen-right) + the mitt
  const mx = X(mitt.x), my = Y(mitt.y), sh: [number, number] = [X(shoulder[0]), Y(shoulder[1])];
  g.strokeStyle = INK; g.lineWidth = 9 * k + lw; g.beginPath(); g.moveTo(sh[0], sh[1]); g.quadraticCurveTo(X(mitt.x + 2), Y((mitt.y + shoulder[1]) / 2 - 6), mx - 2 * k, my + 8 * k); g.stroke();
  g.strokeStyle = EG_PAL.rod; g.lineWidth = 9 * k; g.stroke();
  drawMitt(g, mx, my, mitt.s * k, mitt.r, 2.4 * k);
};
/** the mitt centre per pose (units: 100 = the bean height; x right, y up from the soles) */
export const MITT_AT: Record<CatcherPose, [number, number]> = { ready: [33, 80], readyB: [33, 70], wave: [32, 104], look: [32, 50], yawn: [31, 56], pop: [32, 88], shrug: [35, 64] };

const CELLS: CatcherPose[] = ["ready", "readyB", "wave", "look", "yawn"];
const CW = 256, CH = 300;
/** the card (m): ROD_H = 100 units; the card is CW x CH px, the soles at px y = CH - 12 */
const PXU = 2.3, CARD_W = (CW / PXU / 100) * ROD_H, CARD_H = (CH / PXU / 100) * ROD_H, SOLE_PX = 12;
const atlas = () => {
  const t = ctex("eg_catcher_atlas3", CELLS.length * CW, CH, (g) => { CELLS.forEach((p, i) => drawCatcher(g, i * CW + CW / 2 - 8, CH - SOLE_PX, 100 * PXU, p)); });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8;
  return t;
};
const starTex = () => {
  const t = ctex("eg_twinkle", 128, 128, (g) => {
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,250,220,1)"); gr.addColorStop(0.18, "rgba(255,230,150,0.75)"); gr.addColorStop(0.5, "rgba(255,200,110,0.18)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    g.fillStyle = "rgba(255,252,235,0.95)";
    for (const r of [0, Math.PI / 2]) { g.save(); g.translate(64, 64); g.rotate(r); g.beginPath(); g.moveTo(-60, 0); g.quadraticCurveTo(0, -5, 60, 0); g.quadraticCurveTo(0, 5, -60, 0); g.fill(); g.restore(); }
  });
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t;
};

// ---------------- the slots ----------------
export const ROWS = 22, PER_ROW = 21;
const HERO_COL = Math.floor(PER_ROW / 2) + 2;
/** the cable's aisle (no catcher stands on the floor cable from the socket back) */
const AISLE_X = SOCKET_L[0], AISLE_HALF = 0.15;
const SLOTS: { P: V3; row: number }[] = [];
for (let row = 0; row < ROWS; row++) for (let col = 0; col < PER_ROW; col++) {
  if (row === 0 && col === HERO_COL) continue;
  const x = HERO_L[0] + (col - HERO_COL) * ROD_DX + (row % 2) * ROD_DX * 0.5, z = HERO_L[2] - row * ROW_DZ;
  if (Math.abs(x - AISLE_X) < AISLE_HALF && z < SOCKET_L[2] + 0.2) continue;
  SLOTS.push({ P: [EYE[0] + x, EYE[1] + FIELD_Y, EYE[2] + z], row });
}
export const ROD_N = SLOTS.length;
/** THE LIGHT-CATCHER CROWD slot i (world soles); the hero's slot + the cable aisle are skipped. Deterministic. */
export const rodSlot = (i: number): V3 => SLOTS[Math.max(0, Math.min(ROD_N - 1, i))].P;

export class Crowd {
  mesh: THREE.InstancedMesh; stars: THREE.InstancedMesh;
  private cell: THREE.InstancedBufferAttribute; private mir: THREE.InstancedBufferAttribute;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private sc = new THREE.Vector3(); private col = new THREE.Color();
  private nStar = 180;
  constructor() {
    const geo = new THREE.PlaneGeometry(CARD_W, CARD_H); geo.translate(0.008 * ROD_H / 0.3, CARD_H / 2 - (SOLE_PX / CH) * CARD_H, 0);
    this.cell = new THREE.InstancedBufferAttribute(new Float32Array(ROD_N), 1); this.cell.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aCell", this.cell);
    // (QA A3) THE LOOK's mirror is done in UV space (a negative instance scale.x flipped the winding: the lit DoubleSide back face went blue)
    this.mir = new THREE.InstancedBufferAttribute(new Float32Array(ROD_N), 1); this.mir.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute("aMirror", this.mir);
    const map = atlas(), N = CELLS.length.toFixed(1);
    const mat = twoTone(new THREE.MeshLambertMaterial({ map, alphaTest: 0.5, side: THREE.DoubleSide }), 0.6);
    const prev = mat.onBeforeCompile;
    mat.onBeforeCompile = (sh, r) => {
      prev.call(mat, sh, r);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCell;\nattribute float aMirror;").replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv.x = (mix(vMapUv.x, 1.0 - vMapUv.x, aMirror) + aCell) / ${N};`);
      sh.fragmentShader = sh.fragmentShader.replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.42;");
    };
    mat.customProgramCacheKey = () => "egCrowd3";
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map, alphaTest: 0.5, side: THREE.DoubleSide });
    depth.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aCell;\nattribute float aMirror;").replace("#include <uv_vertex>", `#include <uv_vertex>\nvMapUv.x = (mix(vMapUv.x, 1.0 - vMapUv.x, aMirror) + aCell) / ${N};`);
    };
    depth.customProgramCacheKey = () => "egCrowdDepth3";
    this.mesh = new THREE.InstancedMesh(geo, mat, ROD_N);
    this.mesh.customDepthMaterial = depth;
    this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.castShadow = true; this.mesh.receiveShadow = false;
    for (let i = 0; i < ROD_N; i++) { const v = 0.9 + 0.12 * hs(i, 7), hu = hs(i, 9) - 0.5; this.mesh.setColorAt(i, this.col.setRGB(v * (1 + 0.06 * hu), v, v * (1 - 0.04 * hu))); }
    // THE TWINKLES (additive, NOINK, no depth write)
    const sg = new THREE.PlaneGeometry(1, 1);
    this.stars = new THREE.InstancedMesh(sg, new THREE.MeshBasicMaterial({ map: starTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false, color: new THREE.Color(1.6, 1.45, 1.1) }), this.nStar);
    this.stars.frustumCulled = false; this.stars.layers.set(NOINK); this.stars.renderOrder = 7;
  }
  update(id: number, t: number, cam: THREE.Camera) {
    const f = t * FPS, E = eyeAt(id, t);
    this.mesh.visible = id === 4; this.stars.visible = id === 4;
    if (id !== 4) return;
    const cp = cam.position, hx = EYE[0] + HERO_L[0], hz = EYE[2] + HERO_L[2];
    const crest = 3.0 - 6.2 * E.wph;
    let ns = 0;
    for (let i = 0; i < ROD_N; i++) {
      const { P, row } = SLOTS[i], ph = hs(i, 3) * TAU, sp = 0.45 + 0.25 * hs(i, 5);
      let cell = hs(i, 11) < 0.5 ? 0 : 1, mirror = 1, hop = 0, stretch = 1;
      // THE WAVE
      const lx = P[0] - EYE[0] + row * 0.08, w = E.wave * Math.exp(-(((lx - crest) / 0.5) ** 2));
      if (w > 0.35) cell = 2;
      hop = 0.035 * w; stretch = 1 + 0.05 * w;
      // the yawn gag (sparse, seeded, a 70-frame cycle; never in the wave or the look)
      if (hs(i, 21) < 0.035 && E.wave < 0.05 && ((f + hs(i, 23) * 70) % 70) < 18) cell = 4;
      // THE LOOK: the neighbours stare at the hero after the flip
      const dx = P[0] - hx, dz = P[2] - hz, d = Math.hypot(dx, dz * 1.4);
      if (d < 1.05 && f >= 474 + d * 18 && f < 546) { cell = 3; mirror = dx < 0 ? 1 : -1; }
      // the idle sway + breathing (smooth, seeded)
      const sway = 0.045 * Math.sin(t * TAU * sp + ph) * (cell === 3 ? 0.4 : 1), br = 1 + 0.018 * Math.sin(t * TAU * 0.7 + ph * 1.7);
      const yaw = Math.atan2(cp.x - P[0], cp.z - P[2]), hk = 0.94 + 0.12 * hs(i, 13);
      this.p.set(P[0], P[1] + hop, P[2]); this.e.set(0, yaw, sway, "YXZ"); this.q.setFromEuler(this.e); this.sc.set(hk, hk * br * stretch, 1);
      this.m4.compose(this.p, this.q, this.sc); this.mesh.setMatrixAt(i, this.m4); this.cell.setX(i, cell); this.mir.setX(i, mirror < 0 ? 1 : 0);
      // THE TWINKLES: an 8-frame slot per catcher (offset per catcher), on when its seeded pick is under the density
      if (E.twinkle > 0.01 && ns < this.nStar && cell !== 4) {
        const off = hs(i, 31) * 8, slot = Math.floor((f + off) / 8), x = ((f + off) % 8) / 8;
        const dens = 0.32 * E.twinkle;
        if (hs(i, slot * 1.37 + 5) < dens) {
          const env = Math.pow(Math.sin(Math.PI * x), 0.6), M = MITT_AT[CELLS[cell]], s = (ROD_H / 100) * hk;
          const ox = (M[0] - 3.5) * s * mirror, oy = M[1] * s * stretch + hop;
          const cy = Math.cos(yaw), sy = Math.sin(yaw);
          this.p.set(P[0] + ox * cy, P[1] + oy, P[2] - ox * sy + 0.02);
          this.q.copy(cam.quaternion); const z = 0.17 * env * (0.8 + 0.4 * hs(i, slot)); this.sc.set(z, z, z);
          this.m4.compose(this.p, this.q, this.sc); this.stars.setMatrixAt(ns++, this.m4);
        }
      }
    }
    for (let j = ns; j < this.nStar; j++) { this.m4.makeScale(0, 0, 0); this.stars.setMatrixAt(j, this.m4); }
    this.mesh.instanceMatrix.needsUpdate = true; this.cell.needsUpdate = true; this.mir.needsUpdate = true; this.stars.instanceMatrix.needsUpdate = true;
    void clamp01;
  }
}
