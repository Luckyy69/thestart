// OWNER: agent a (sets). THE VIEW OUT of an oval window (the cabin's oval window + its neighbours, the flavour club's GIANT WINDOW): painted,
// layered cards BEHIND the wall (all NOINK, unlit, fog-free, depth-tested against the wall so only the openings show them), placed along the
// rays from a REFERENCE LENS through the opening so the sun disc + the engine land exactly on their window coords (sunUV / engineUV) from that
// lens and parallax naturally from every other camera:
//   sky      a vertical golden-hour gradient (periwinkle -> lavender -> peach -> gold -> a bright horizon) cross-faded to the SUNSET amber
//   sun      THE SUN DISC: a crisp warm-white painted disc + a soft warm halo (sunk toward the cloud sea by sunLow)
//   towers   far towering cumulus poking over the cloud sea (slow drift)
//   sea      THE CLOUD SEA: rows of painted puffs (lit cream crowns, peach mids, lavender bellies; never dark), drifting screen-left
//   wing     the wing (generic light grey, NO livery) sweeping back to a little winglet near the horizon + THE ENGINE: a chubby round
//            nacelle, a big round intake with a swirl spinner; its GLOW card (intake + lip + exhaust warm) fades in with engineAt.glow
// Drift is LOOP-SAFE: every scrolling layer moves a whole number of texture tiles per 824 frames (phase = f / TOTAL).
// The bank rotates the whole view about the main opening's centre (never the room).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex, rng } from "../bridge/paint";
import { cornerGuard } from "./sets_dmkit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;
const INK = "#3a2a46";

// ------------------------------------------------------------------------------------------------ paintings
/** the sky gradient (t 0 = top .. 0.5 = THE HORIZON .. 1) */
const SKY_GOLD: [number, string][] = [[0, "#6e7ed0"], [0.18, "#8c90d8"], [0.3, "#b6a2da"], [0.37, "#eeaab0"], [0.43, "#ffc28e"], [0.48, "#ffdca6"], [0.5, "#ffe8bc"], [1, "#ffe2b4"]];
const SKY_SET: [number, string][] = [[0, "#4a56a6"], [0.18, "#6a66b8"], [0.3, "#a078c2"], [0.37, "#ec8a98"], [0.43, "#ff9c64"], [0.48, "#ffb874"], [0.5, "#ffcc88"], [1, "#ffc686"]];
const skyTex = (key: string, stops: [number, string][]) => ctex(key, 4, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024);
  for (const [t, c] of stops) gr.addColorStop(t, c);
  g.fillStyle = gr; g.fillRect(0, 0, 4, 1024);
});
/** THE SUN DISC: a crisp warm-white core with a thin golden rim, then a soft halo (core = 0.36 of the half size) */
const sunTex = () => ctex("pfvSun", 256, 256, (g) => {
  const c = 128, R = 128;
  const h = g.createRadialGradient(c, c, R * 0.3, c, c, R);
  h.addColorStop(0, "rgba(255,236,180,0.85)"); h.addColorStop(0.25, "rgba(255,214,150,0.45)"); h.addColorStop(0.6, "rgba(255,196,130,0.14)"); h.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = h; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#ffd98a"; g.beginPath(); g.arc(c, c, R * 0.38, 0, TAU); g.fill();
  const core = g.createRadialGradient(c - 8, c - 8, 0, c, c, R * 0.355);
  core.addColorStop(0, "#fffff6"); core.addColorStop(0.7, "#fff8dc"); core.addColorStop(1, "#ffeab0");
  g.fillStyle = core; g.beginPath(); g.arc(c, c, R * 0.355, 0, TAU); g.fill();
});
type Pal = { lit: string; mid: string; shade: string; deep: string };
const SEA_FAR: Pal = { lit: "#fff6e6", mid: "#ffe2c2", shade: "#f2cac4", deep: "#e4bccc" };
const SEA_NEAR: Pal = { lit: "#fffaf0", mid: "#ffe0c0", shade: "#e2bed0", deep: "#c8aed6" };
const mixHex = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
/** one painted puff (a lobe cluster: belly silhouette, mid band, lit crown toward the upper-left sun) at (x, y = its flat base), size s; wraps
 *  horizontally across W */
const puff = (g: CanvasRenderingContext2D, r: () => number, x: number, y: number, s: number, P: Pal, W: number, tall = 0.55) => {
  const lobes: [number, number, number][] = [];
  const n = 4 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, rad = s * (0.42 + 0.5 * Math.sin(Math.PI * t) ** 0.7) * (0.85 + 0.3 * r());
    lobes.push([x + (t - 0.5) * s * 2.1 + (r() - 0.5) * s * 0.2, y - rad * (0.35 + 0.3 * r()) * (tall / 0.55), rad]);
  }
  for (let i = 0; i < 2; i++) { const t = 0.3 + 0.4 * r(), rad = s * (0.35 + 0.2 * r()); lobes.push([x + (t - 0.5) * s * 1.6, y - s * tall * 1.2 - rad * 0.2, rad]); }
  const layer = (dx: number, dy: number, k: number, col: string) => {
    g.fillStyle = col;
    for (const ox of [-W, 0, W]) { g.beginPath(); for (const [lx, ly, lr] of lobes) { const cx = lx + ox + dx * lr, cy = ly + dy * lr; g.moveTo(cx + lr * k, cy); g.arc(cx, cy, lr * k, 0, TAU); } g.fill(); }
  };
  g.save();
  g.beginPath(); g.rect(-W, 0, 3 * W, y + 1); g.clip();   // the flat soft base
  layer(0, 0, 1, P.deep);
  layer(-0.03, -0.1, 0.92, P.shade);
  layer(-0.06, -0.2, 0.8, P.mid);
  layer(-0.1, -0.3, 0.62, P.lit);
  g.restore();
};
/** THE CLOUD SEA tile (2048 x 1024 = SEA_TILE x SEA_TILE / 2 window widths, wraps in x): the horizon at y SEA_HZ, rows of puffs growing
 *  toward the bottom, the bottom fully cloud */
const SEA_TILE = 2.2, SEA_HZ = 40;
const seaTex = () => ctex("pfvSea2", 2048, 1024, (g) => {
  const r = rng(4711), W = 2048;
  g.clearRect(0, 0, W, 1024);
  const rows = 7;
  for (let k = 0; k < rows; k++) {
    const t = k / (rows - 1), y = 48 + 900 * t ** 1.35, s = 28 + 150 * t ** 1.2;
    const P: Pal = { lit: mixHex(SEA_FAR.lit, SEA_NEAR.lit, t), mid: mixHex(SEA_FAR.mid, SEA_NEAR.mid, t), shade: mixHex(SEA_FAR.shade, SEA_NEAR.shade, t), deep: mixHex(SEA_FAR.deep, SEA_NEAR.deep, t) };
    // a soft flat floor under the row (so no sky gaps between rows)
    g.fillStyle = P.shade; g.fillRect(0, y - 2, W, 1024 - y + 2);
    const n = Math.round(W / (s * 2.2));
    for (let i = 0; i < n; i++) puff(g, r, ((i + 0.5 + (r() - 0.5) * 0.5) / n) * W, y + s * 0.15, s * (0.8 + 0.45 * r()), P, W, 0.42 + 0.2 * t);
  }
});
/** the far towering cumulus tile (2048 x 512, wraps): two soft towers + a low shoulder, bases at the bottom (hidden behind the sea) */
const towerTex = () => ctex("pfvTowers", 2048, 512, (g) => {
  const r = rng(9091), W = 2048, P: Pal = { lit: "#fff0de", mid: "#ffd0b4", shade: "#e4b0c0", deep: "#cca0c4" };
  g.clearRect(0, 0, W, 512);
  for (const [x, s, tall] of [[380, 150, 1.25], [560, 90, 0.8], [1300, 120, 1.0], [1640, 80, 0.7], [1150, 70, 0.55]] as [number, number, number][]) puff(g, r, x, 500, s, P, W, 0.55 * tall);
});
/** the wing + THE ENGINE (1024 x 1024; the engine centre at the texture centre). wu = pixels per window width; asp = window h / w */
const ENG_SPAN = 1.5;     // the card covers ENG_SPAN window widths
const wingTex = (eu: number, ev: number, asp: number) => ctex(`pfvWing_${eu}_${ev}_${asp.toFixed(3)}`, 1024, 1024, (g) => {
  const wu = 1024 / ENG_SPAN, X = (u: number) => 512 + (u - eu) * wu, Y = (v: number) => 512 - (v - ev) * asp * wu;
  g.clearRect(0, 0, 1024, 1024);
  g.lineJoin = "round"; g.lineCap = "round";
  // ---- the wing: a long tapered band from the root (off screen-right, forward) back to a rounded tip near the horizon (screen-left) ----
  const LE0 = [1.4, 0.3], LE1 = [0.06, 0.412], TE1 = [0.0, 0.398], TE0 = [1.4, 0.1];
  const wing = () => { g.beginPath(); g.moveTo(X(LE0[0]), Y(LE0[1])); g.lineTo(X(LE1[0]), Y(LE1[1])); g.quadraticCurveTo(X(-0.03), Y(0.41), X(TE1[0]), Y(TE1[1])); g.lineTo(X(TE0[0]), Y(TE0[1])); g.closePath(); };
  wing();
  const wg = g.createLinearGradient(X(0.0), 0, X(1.2), 0);
  wg.addColorStop(0, "#d8d2e4"); wg.addColorStop(0.5, "#ebe6f0"); wg.addColorStop(1, "#f6f0f0");
  g.fillStyle = wg; g.fill();
  g.save(); wing(); g.clip();
  // the flap strip along the trailing edge (a soft darker band + a panel line), the golden leading-edge sheen
  const lerp = (p: number[], q: number[], k: number) => [p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k];
  g.beginPath(); g.moveTo(X(TE0[0]), Y(TE0[1])); g.lineTo(X(TE1[0]), Y(TE1[1])); const fa = lerp(TE1, LE1, 0.32), fb = lerp(TE0, LE0, 0.3); g.lineTo(X(fa[0]), Y(fa[1])); g.lineTo(X(fb[0]), Y(fb[1])); g.closePath();
  g.fillStyle = "rgba(150,142,184,0.35)"; g.fill();
  g.strokeStyle = "rgba(130,120,170,0.6)"; g.lineWidth = 3; g.beginPath(); g.moveTo(X(fa[0]), Y(fa[1])); g.lineTo(X(fb[0]), Y(fb[1])); g.stroke();
  g.strokeStyle = "rgba(255,226,176,0.95)"; g.lineWidth = 10; g.beginPath(); g.moveTo(X(LE0[0]), Y(LE0[1]) + 5); g.lineTo(X(LE1[0]), Y(LE1[1]) + 4); g.stroke();
  g.restore();
  wing(); g.strokeStyle = INK; g.lineWidth = 5; g.stroke();
  // ---- THE ENGINE: a chubby round nacelle under the wing, its big intake facing forward (screen-right) ----
  const ex = 512, ey = 512, L = 0.36 * wu, R = 0.105 * wu;   // nacelle length + radius
  const ix = ex + L * 0.36, ox = ex - L * 0.5;              // the intake plane + the exhaust end
  // the pylon: a short soft fairing hidden mostly behind the nacelle (only its rounded root shows above it)
  g.beginPath(); g.ellipse(ex - L * 0.12, ey - R * 0.95, L * 0.22, R * 0.32, 0, Math.PI, TAU); g.fillStyle = "#cdc6da"; g.fill(); g.strokeStyle = INK; g.lineWidth = 4.5; g.stroke();
  // the exhaust cone (a small rounded cone poking out the back)
  g.beginPath(); g.moveTo(ox + 4, ey - R * 0.45); g.quadraticCurveTo(ox - R * 0.75, ey - R * 0.12, ox - R * 0.8, ey); g.quadraticCurveTo(ox - R * 0.75, ey + R * 0.12, ox + 4, ey + R * 0.45); g.closePath();
  g.fillStyle = "#9c96b4"; g.fill(); g.stroke();
  // the nacelle body (chubby: widest near the intake, a soft taper to the back)
  const body = () => { g.beginPath(); g.moveTo(ix, ey - R); g.bezierCurveTo(ex - L * 0.1, ey - R * 1.08, ox + R * 0.2, ey - R * 0.86, ox, ey - R * 0.66); g.quadraticCurveTo(ox - R * 0.12, ey, ox, ey + R * 0.66); g.bezierCurveTo(ox + R * 0.2, ey + R * 0.86, ex - L * 0.1, ey + R * 1.08, ix, ey + R); g.closePath(); };
  body();
  const bg = g.createLinearGradient(0, ey - R, 0, ey + R);
  bg.addColorStop(0, "#fbf4ee"); bg.addColorStop(0.35, "#e4e2ee"); bg.addColorStop(0.8, "#b8b4ce"); bg.addColorStop(1, "#a6a0c2");
  g.fillStyle = bg; g.fill();
  g.save(); body(); g.clip();
  g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.ellipse(ex - L * 0.02, ey - R * 0.58, L * 0.3, R * 0.13, -0.03, 0, TAU); g.fill();   // the sheen
  g.strokeStyle = "rgba(140,130,175,0.6)"; g.lineWidth = 3; g.beginPath(); g.ellipse(ex - L * 0.22, ey, R * 0.16, R * 0.94, 0, -Math.PI / 2, Math.PI / 2); g.stroke();   // a soft panel band
  g.restore();
  body(); g.strokeStyle = INK; g.lineWidth = 5.5; g.stroke();
  // the intake: a fat rounded lip, the dark fan face, a swirl spinner
  const ia = R * 0.5, ib = R * 1.02;
  g.beginPath(); g.ellipse(ix, ey, ia, ib, 0, 0, TAU); g.fillStyle = "#f4f2f8"; g.fill(); g.strokeStyle = INK; g.lineWidth = 5.5; g.stroke();
  g.beginPath(); g.ellipse(ix + ia * 0.12, ey, ia * 0.66, ib * 0.74, 0, 0, TAU); g.fillStyle = "#3c3e62"; g.fill(); g.lineWidth = 3.5; g.stroke();
  g.strokeStyle = "rgba(150,156,200,0.7)"; g.lineWidth = 3;
  for (let k = 0; k < 8; k++) { const a = (k / 8) * TAU; g.beginPath(); g.moveTo(ix + ia * 0.12 + Math.cos(a) * ia * 0.2, ey + Math.sin(a) * ib * 0.22); g.lineTo(ix + ia * 0.12 + Math.cos(a + 0.5) * ia * 0.6, ey + Math.sin(a + 0.5) * ib * 0.68); g.stroke(); }
  g.beginPath(); g.ellipse(ix + ia * 0.18, ey, ia * 0.24, ib * 0.24, 0, 0, TAU); g.fillStyle = "#fbf8ff"; g.fill(); g.strokeStyle = INK; g.lineWidth = 3; g.stroke();
  g.strokeStyle = "#8a86b0"; g.lineWidth = 3; g.beginPath();
  for (let k = 0; k <= 24; k++) { const a = k * 0.42, rr = (k / 24) * 0.9; const px = ix + ia * 0.18 + Math.cos(a) * ia * 0.24 * rr, py = ey + Math.sin(a) * ib * 0.24 * rr; if (k) g.lineTo(px, py); else g.moveTo(px, py); }
  g.stroke();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(ix - ia * 0.25, ey - ib * 0.55, ia * 0.18, ib * 0.12, -0.5, 0, TAU); g.fill();   // the lip glint
});
/** THE ENGINE's GLOW (additive): the fan face + the lip warm, a soft round warmth at the exhaust, a warm rim along the nacelle's belly */
const glowTex = (eu: number, ev: number, asp: number) => ctex(`pfvGlow_${eu}_${ev}_${asp.toFixed(3)}`, 1024, 1024, (g) => {
  const wu = 1024 / ENG_SPAN, ex = 512, ey = 512, L = 0.36 * wu, R = 0.105 * wu, ix = ex + L * 0.36, ox = ex - L * 0.5, ia = R * 0.5, ib = R * 1.02;
  void eu; void ev; void asp;
  g.clearRect(0, 0, 1024, 1024);
  const rad = (x: number, y: number, r: number, c0: string, c1: string, sx = 1, sy = 1) => {
    g.save(); g.translate(x, y); g.scale(sx, sy);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, c0); gr.addColorStop(1, c1);
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.restore();
  };
  rad(ex, ey, L * 0.95, "rgba(255,150,70,0.35)", "rgba(255,120,60,0)", 1, 0.62);                 // the warm aura round the whole engine
  rad(ix + ia * 0.12, ey, ib * 0.8, "rgba(255,230,150,1)", "rgba(255,140,60,0.15)", ia / ib);       // the fan face glowing
  rad(ox - R * 0.4, ey, R * 1.0, "rgba(255,190,110,0.95)", "rgba(255,120,70,0)");                  // the exhaust warmth (round, soft)
  g.strokeStyle = "rgba(255,200,120,0.9)"; g.lineWidth = 9;
  g.beginPath(); g.ellipse(ix, ey, ia * 0.92, ib * 0.95, 0, 0, TAU); g.stroke();                    // the lip rim
  g.strokeStyle = "rgba(255,170,100,0.55)"; g.lineWidth = 10;
  g.beginPath(); g.moveTo(ix - 6, ey + R * 0.96); g.bezierCurveTo(ex - L * 0.1, ey + R * 1.02, ox + R * 0.2, ey + R * 0.82, ox + 4, ey + R * 0.62); g.stroke();
});

// ------------------------------------------------------------------------------------------------ the view
const DEF_DEPTH = { sky: 22, sun: 16, tow: 13, sea: 9, eng: 3.2 };
export const viewDepth = (o: ViewOpts) => o.depth ?? DEF_DEPTH;
/** the scale of a card d window-widths behind the wall (seen from the reference lens) */
export const viewGrow = (o: ViewOpts, d: number) => (o.ref.z - (o.c.z - d * o.w)) / (o.ref.z - o.c.z);
/** the point d window-widths behind the wall on the ray from the reference lens through the opening's (u, v) (LOCAL, unbanked) */
export const viewBehind = (o: ViewOpts, u: number, v: number, d: number) =>
  V(o.c.x + (u - 0.5) * o.w, o.c.y + (v - 0.5) * o.h, o.c.z).sub(o.ref).multiplyScalar(viewGrow(o, d)).add(o.ref);
/** a LOCAL view point turned by the bank (rad, about the opening's centre, like PaintedView.root) */
export const viewBank = (o: ViewOpts, p: THREE.Vector3, bankRad: number) => {
  const dx = p.x - o.c.x, dy = p.y - o.c.y, cs = Math.cos(-bankRad), sn = Math.sin(-bankRad);
  return V(o.c.x + dx * cs - dy * sn, o.c.y + dx * sn + dy * cs, p.z);
};
/** THE SUN DISC of a view: LOCAL centre (banked) + the core diameter */
export const viewSun = (o: ViewOpts, sunLow: number, bankRad: number) => {
  const D = viewDepth(o);
  return { p: viewBank(o, viewBehind(o, o.sunUV[0], o.sunUV[1] - 0.25 * sunLow, D.sun), bankRad), d: 2 * o.sunR * o.w * viewGrow(o, D.sun) };
};
/** THE ENGINE of a view: LOCAL centre (banked) + its nacelle length */
export const viewEngine = (o: ViewOpts, bankRad: number) => {
  const D = viewDepth(o);
  return { p: viewBank(o, viewBehind(o, o.engineUV[0], o.engineUV[1], D.eng), bankRad), len: (0.36 * 1.8 / ENG_SPAN) * o.w * viewGrow(o, D.eng) };
};
export type ViewOpts = {
  key: string;
  /** the MAIN opening's centre (local, on the wall plane z = c.z; outside = -z) + its size */
  c: THREE.Vector3; w: number; h: number;
  /** the reference lens (local) */
  ref: THREE.Vector3;
  sunUV: [number, number]; engineUV: [number, number]; horizonV: number;
  /** depths behind the wall, in window WIDTHS: sky, sun, towers, sea, wing */
  depth?: { sky: number; sun: number; tow: number; sea: number; eng: number };
  /** horizontal coverage of the far layers each side of the main opening, in window widths (the neighbouring windows see them too) */
  span: number;
  /** the sun radius (window widths) */
  sunR: number;
  /** show the wing + engine */
  wing: boolean;
  /** the corner guard on the sky (watermark) */
  guard?: number;
};
export class PaintedView {
  root = new THREE.Group();
  private skyG: THREE.MeshBasicMaterial; private skyS: THREE.MeshBasicMaterial;
  private sun: THREE.Mesh; private sunM: THREE.MeshBasicMaterial; private sunBase: THREE.Vector3; private sunLowV: THREE.Vector3;
  private sea: THREE.MeshBasicMaterial; private tow: THREE.MeshBasicMaterial;
  private wingM?: THREE.MeshBasicMaterial; private glowM?: THREE.MeshBasicMaterial;
  /** the LOCAL position of the painted engine + the sun disc (for lightfx blooms), in the parent's (unbanked) frame */
  engineLocal = new THREE.Vector3(); sunLocal = new THREE.Vector3(); sunSize = 0;
  private o: ViewOpts;
  constructor(o: ViewOpts) {
    this.o = o;
    const { c, w, h } = o, D = viewDepth(o);
    const grow = (d: number) => viewGrow(o, d), behind = (u: number, v: number, d: number) => viewBehind(o, u, v, d);
    this.root.position.copy(c);
    const add = (geo: THREE.BufferGeometry, m: THREE.Material, p: THREE.Vector3, order: number) => {
      const o2 = new THREE.Mesh(geo, m); o2.position.copy(p).sub(c); o2.layers.set(NOINK); o2.renderOrder = order; o2.frustumCulled = false; this.root.add(o2); return o2;
    };
    const span = (d: number) => (2 * o.span + 1) * w * grow(d);
    // the sky: centred on the horizon, 2 x (the window height above the horizon) x 3 tall
    const skyH = 6 * (1 - o.horizonV) * h * grow(D.sky), skyP = behind(0.5, o.horizonV, D.sky);
    const sky = (stops: [number, string][], k: string, tr: boolean) => {
      const m = new THREE.MeshBasicMaterial({ map: skyTex("pfvSky" + k, stops), fog: false, transparent: tr, depthWrite: !tr });
      return o.guard ? cornerGuard(m, o.guard) : m;
    };
    this.skyS = sky(SKY_SET, "S", false); this.skyG = sky(SKY_GOLD, "G", true);
    // the gradient: t 0.5 = the horizon, the top of the card = 3 window-heights-above-horizon up
    add(new THREE.PlaneGeometry(span(D.sky), skyH), this.skyS, skyP, 0);
    add(new THREE.PlaneGeometry(span(D.sky), skyH), this.skyG, skyP.clone().add(V(0, 0, 0.01)), 1);
    // THE SUN DISC (core = 0.355 of the half size)
    this.sunM = new THREE.MeshBasicMaterial({ map: sunTex(), transparent: true, depthWrite: false, fog: false });
    this.sunBase = behind(o.sunUV[0], o.sunUV[1], D.sun); this.sunLowV = behind(o.sunUV[0], o.sunUV[1] - 0.25, D.sun).sub(this.sunBase);
    this.sunSize = (2 * o.sunR * w * grow(D.sun)) / 0.355;
    this.sun = add(new THREE.PlaneGeometry(1, 1), this.sunM, this.sunBase, 2); this.sun.scale.setScalar(this.sunSize);
    // the far towers (their bases just under the horizon: the sea hides them)
    const towTile = 3.2 * w * grow(D.tow), towT = seaRep(towerTex(), span(D.tow) / towTile);
    this.tow = new THREE.MeshBasicMaterial({ map: towT, transparent: true, depthWrite: false, fog: false });
    const towH = towTile / 4;
    add(new THREE.PlaneGeometry(span(D.tow), towH), this.tow, behind(0.5, o.horizonV, D.tow).add(V(0, towH * 0.45, 0)), 3);
    // THE CLOUD SEA: its top edge (texture y SEA_HZ / 1024) sits on the horizon; the tile keeps square pixels; below the tile the bottom row
    // clamps (all cloud)
    const tw = SEA_TILE * w * grow(D.sea), th = tw / 2, seaW = span(D.sea), seaH = Math.max(th, (o.horizonV + 1.6) * h * grow(D.sea));
    const seaT = seaRep(seaTex(), seaW / tw);
    seaT.repeat.y = seaH / th; seaT.offset.y = 1 - seaT.repeat.y;
    this.sea = new THREE.MeshBasicMaterial({ map: seaT, transparent: true, depthWrite: false, fog: false });
    const top = behind(0.5, o.horizonV, D.sea).add(V(0, (SEA_HZ / 1024) * th, 0));
    add(new THREE.PlaneGeometry(seaW, seaH), this.sea, top.clone().add(V(0, -seaH / 2, 0)), 4);
    // the wing + THE ENGINE
    if (o.wing) {
      const asp = h / w, es = ENG_SPAN * w * grow(D.eng);
      this.engineLocal = behind(o.engineUV[0], o.engineUV[1], D.eng);
      this.wingM = new THREE.MeshBasicMaterial({ map: wingTex(o.engineUV[0], o.engineUV[1], asp), transparent: true, depthWrite: false, fog: false });
      this.glowM = new THREE.MeshBasicMaterial({ map: glowTex(o.engineUV[0], o.engineUV[1], asp), transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, opacity: 0 });
      add(new THREE.PlaneGeometry(es, es), this.wingM, this.engineLocal, 5);
      add(new THREE.PlaneGeometry(es, es), this.glowM, this.engineLocal.clone().add(V(0, 0, 0.002)), 6);
    }
    this.sunLocal.copy(this.sunBase);
  }
  /** gold 1 = golden .. 0 = sunset; bank 0..1 (tilts the horizon -deg); sunLow 0..1; glow 0..1 the engine; phase = the loop-safe drift
   *  phase (f / TOTAL in the cabin: one tile per loop) */
  update(gold: number, bankRad: number, sunLow: number, glow: number, phase: number) {
    this.root.rotation.z = -bankRad;
    this.skyG.opacity = gold;
    const warm = new THREE.Color(1, 1, 1).lerp(new THREE.Color(1, 0.84, 0.74), 1 - gold);
    this.sea.color.copy(warm); this.tow.color.copy(warm);
    if (this.wingM) this.wingM.color.copy(new THREE.Color(1, 1, 1).lerp(new THREE.Color(1, 0.86, 0.8), 1 - gold));
    this.sunM.color.copy(new THREE.Color(1, 1, 1).lerp(new THREE.Color(1, 0.9, 0.72), 1 - gold));
    this.sun.position.copy(this.sunBase).addScaledVector(this.sunLowV, sunLow).sub(this.o.c);
    this.sunLocal.copy(this.sun.position).add(this.o.c);
    (this.sea.map as THREE.Texture).offset.x = phase;            // one tile per loop
    if (this.glowM) { this.glowM.opacity = glow; this.glowM.visible = glow > 0.003; }
  }
}
/** a repeating clone of a wrap tile (its own offset) */
const seaRep = (t: THREE.Texture, rx: number) => {
  const c = t.clone(); c.wrapS = THREE.RepeatWrapping; c.wrapT = THREE.ClampToEdgeWrapping; c.repeat.set(Math.max(1, Math.round(rx)), 1); c.needsUpdate = true; return c;
};
