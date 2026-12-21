// OWNER: agent b (props). THE CRATE: our own chunky glossy round-cornered grocery crate (runs of 1-3 + the giant 2 x 2): geometry, painted front maps (inner shade, gloss,
// stamp, the sleepy / wincing / happy faces), the shared material with a rim light, the row-glow halo, the soft contact shadow. Everything deterministic.
import * as THREE from "three";
import { BX_PAL as P, Stamp } from "./story";
import { canvasTex, decal, rbox, T, pmat, merge, Kind } from "./props_kit";
import { NOINK } from "../bridge/ink";
type G = CanvasRenderingContext2D;
export const dk = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
export const lt = (h: string, k: number) => "#" + new THREE.Color(h).lerp(new THREE.Color("#ffffff"), k).getHexString();
export const mixC = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();

/** tint with a soft vertical gradient (y0 .. y1 -> hex a .. b): the painted form shade that keeps every look rich */
export const tintY = (g: THREE.BufferGeometry, a: string, b: string, y0: number, y1: number) => {
  const A = new THREE.Color(a), B = new THREE.Color(b), c = new THREE.Color(), p = g.getAttribute("position"), o = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const u = Math.max(0, Math.min(1, (p.getY(i) - y0) / (y1 - y0))); c.copy(A).lerp(B, u * u * (3 - 2 * u)); o[i * 3] = c.r; o[i * 3 + 1] = c.g; o[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(o, 3)); return g;
};

/** THE RIM (one uniform for every prop): a soft edge light, warm in the gold town, cool in the dream */
export const RIM = { value: new THREE.Color("#ffd9a0") };
/** pmat + the rim, one clone per object (its own emissive = the row glow) */
export const rimMat = (k: Kind, glow: number, rim = 0.55) => {
  const src = pmat(k, glow), m = src.clone() as THREE.MeshPhongMaterial;
  m.onBeforeCompile = (sh, r) => {
    src.onBeforeCompile.call(src, sh, r); sh.uniforms.uRim = RIM;
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uRim;")
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>\n{ float fr = 1.0 - max(dot(geometryNormal, geometryViewDir), 0.0); vec3 uw = normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); totalEmissiveRadiance += uRim * ${rim.toFixed(3)} * smoothstep(0.45, 0.95, fr) * (0.35 + 0.65 * smoothstep(-0.2, 0.7, dot(geometryNormal, uw))); }`);
  };
  m.customProgramCacheKey = () => `bxRim${k}${glow}${rim}`;
  return m;
};

/** a stamp (fat rounded shape, radius r). SHARED with sets (via props.ts): it only ever paints, never erases the canvas under it */
export const drawStamp = (g: G, s: Stamp, x: number, y: number, r: number, c: string) => {
  g.save(); g.translate(x, y); g.fillStyle = c; g.strokeStyle = c; g.lineJoin = "round"; g.lineWidth = r * 0.3; g.beginPath();
  if (s === "star") { for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.52 : r * 0.95; g.lineTo(Math.cos(a) * q, Math.sin(a) * q); } g.closePath(); g.fill(); g.stroke(); }
  else if (s === "leaf") {
    g.rotate(0.7); g.moveTo(0, -r); g.quadraticCurveTo(r * 1.15, -r * 0.05, 0, r); g.quadraticCurveTo(-r * 1.15, -r * 0.05, 0, -r); g.fill(); g.stroke();
  }
  else if (s === "drop") { g.moveTo(0, -r * 1.02); g.bezierCurveTo(r * 0.28, -r * 0.45, r * 0.72, 0, r * 0.72, r * 0.34); g.arc(0, r * 0.34, r * 0.72, 0, Math.PI); g.bezierCurveTo(-r * 0.72, 0, -r * 0.28, -r * 0.45, 0, -r * 1.02); g.fill(); g.lineWidth = r * 0.16; g.stroke(); }
  else { g.lineWidth = r * 0.2; g.arc(0, 0, r * 0.95, 0.85, Math.PI * 2 - 0.85, false); g.arc(r * 0.52, 0, r * 0.72, Math.PI * 2 - 1.62, 1.62, true); g.closePath(); g.fill(); g.stroke(); }
  g.restore();
};
/** a stamp on its own layer (so the leaf's vein cuts only the stamp), with a soft pressed-in shade under it */
export const pressStamp = (g: G, s: Stamp, x: number, y: number, r: number, col: string, a = 1) => {
  const n = Math.ceil(r * 3), cv = document.createElement("canvas"); cv.width = cv.height = n; const q = cv.getContext("2d")!;
  drawStamp(q, s, n / 2, n / 2, r, dk(col, 0.45)); g.globalAlpha = 0.5 * a; g.drawImage(cv, x - n / 2 + r * 0.05, y - n / 2 + r * 0.13);
  q.clearRect(0, 0, n, n); drawStamp(q, s, n / 2, n / 2, r, P.stamp);
  if (s === "leaf") { q.save(); q.translate(n / 2, n / 2); q.rotate(0.7); q.globalCompositeOperation = "destination-out"; q.lineCap = "round"; q.lineWidth = r * 0.13; q.beginPath(); q.moveTo(0, -r * 0.45); q.lineTo(0, r * 0.75); q.stroke(); q.restore(); }
  g.globalAlpha = a; g.drawImage(cv, x - n / 2, y - n / 2); g.globalAlpha = 1;
};

export type Face = "sleep" | "wince" | "happy";
/** the very cute face: low, wide-set eyes, soft round cheeks with a glint, a tiny mouth. sleep = shut arcs; wince = squeezed (just landed); happy = up-arcs (the row glows) */
export const drawFace = (g: G, x: number, y: number, r: number, k: Face) => {
  g.save(); g.translate(x, y); g.lineCap = "round"; g.lineJoin = "round";
  for (const s of [-1, 1]) {
    const cx = s * r * 0.95, cy = r * 0.3, gr = g.createRadialGradient(cx, cy, r * 0.04, cx, cy, r * 0.27);
    gr.addColorStop(0, "rgba(255,120,150,0.95)"); gr.addColorStop(0.7, "rgba(255,128,156,0.8)"); gr.addColorStop(1, "rgba(255,140,165,0)");
    g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, r * 0.27, r * 0.22, 0, 0, 7); g.fill();
    g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.arc(cx - r * 0.09, cy - r * 0.08, r * 0.045, 0, 7); g.fill();
    g.strokeStyle = P.sleepInk; g.lineWidth = r * 0.17; g.beginPath();
    if (k === "sleep") { g.arc(s * r * 0.55, -r * 0.16, r * 0.28, 0.14 * Math.PI, 0.86 * Math.PI); g.stroke(); }
    else if (k === "happy") { g.arc(s * r * 0.55, r * 0.16, r * 0.27, 1.13 * Math.PI, 1.87 * Math.PI); g.stroke(); }
    else { g.moveTo(s * r * 0.76, -r * 0.18); g.lineTo(s * r * 0.4, r * 0.0); g.lineTo(s * r * 0.76, r * 0.17); g.stroke(); }
  }
  g.strokeStyle = P.sleepInk; g.lineWidth = r * 0.13; g.beginPath();
  if (k === "wince") { g.arc(0, r * 0.36, r * 0.1, Math.PI * 1.12, Math.PI * 1.88); g.stroke(); }
  else { const q = k === "happy" ? 0.24 : 0.16; g.arc(0, r * (k === "happy" ? 0.17 : 0.2), r * q, 0.1 * Math.PI, 0.9 * Math.PI); g.stroke(); }
  g.restore();
};
const CELL = 384;
/** the front plate rectangle of a run in cells (shared by the geometry + the paint) */
const PW = (n: number) => n - 0.24, PH = (h: number) => h - 0.3, PY = 0.03, PR = 0.13;
const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
/** the PAINT over the front: the soft inner shade, the light rolling in from the top, the cell seams, the gloss sweep */
export const paintMap = (n: number, h: number, col: string) => canvasTex(`bxPaint|${n}|${h}|${col}`, CELL * n, CELL * h, (g) => {
  const C = CELL, w = PW(n) * C, H = PH(h) * C, x = (n * C - w) / 2, y = (h * C - H) / 2 - PY * C, r = PR * C * (h > 1 ? 1.5 : 1), deep = dk(col, 0.38);
  g.save(); rr(g, x, y, w, H, r); g.clip();
  let q = g.createLinearGradient(0, y, 0, y + H); q.addColorStop(0, "rgba(255,255,255,0.34)"); q.addColorStop(0.4, "rgba(255,255,255,0.05)"); q.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(x, y, w, H);
  g.globalAlpha = 0.42; q = g.createLinearGradient(0, y + H * 0.45, 0, y + H); q.addColorStop(0, deep + "00"); q.addColorStop(1, deep); g.fillStyle = q; g.fillRect(x, y, w, H); g.globalAlpha = 1;
  // a soft inner shadow all round (the panel sits in the crate)
  g.strokeStyle = deep; for (let i = 14; i >= 1; i--) { g.globalAlpha = 0.034; g.lineWidth = i * 6 * (h > 1 ? 1.4 : 1); rr(g, x, y, w, H, r); g.stroke(); } g.globalAlpha = 1;
  // a round bounce light low on the right
  q = g.createRadialGradient(x + w - 0.1 * C, y + H - 0.02 * C, 0, x + w - 0.1 * C, y + H - 0.02 * C, 0.55 * C); q.addColorStop(0, "rgba(255,235,200,0.3)"); q.addColorStop(1, "rgba(255,235,200,0)"); g.fillStyle = q; g.fillRect(x, y, w, H);
  // the cell seams of a run: a soft pressed groove (never an ink line)
  if (h === 1) for (let i = 1; i < n; i++) { g.lineCap = "round"; for (const [dx, c, a] of [[-3, deep, 0.4], [4, "#ffffff", 0.3]] as [number, string, number][]) { g.strokeStyle = c; g.globalAlpha = a; g.lineWidth = 7; g.beginPath(); g.moveTo(i * C + dx, y + 0.09 * C); g.lineTo(i * C + dx, y + 0.17 * C); g.moveTo(i * C + dx, y + H - 0.17 * C); g.lineTo(i * C + dx, y + H - 0.09 * C); g.stroke(); } g.globalAlpha = 1; }
  // the GLOSS: a fat rounded sweep hugging the top-left corner + a round dot
  const k = h > 1 ? 1.5 : 1, gx = x + 0.075 * C * k, gy = y + 0.075 * C * k, R = 0.1 * C * k; g.strokeStyle = "rgba(255,255,255,0.86)"; g.lineCap = "round"; g.lineWidth = 0.05 * C * k;
  g.beginPath(); g.moveTo(gx, gy + 0.19 * C * k); g.lineTo(gx, gy + R); g.quadraticCurveTo(gx, gy, gx + R, gy); g.lineTo(gx + (0.16 + 0.12 * (n - 1)) * C * k, gy); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.86)"; g.beginPath(); g.arc(gx + (0.245 + 0.12 * (n - 1)) * C * k, gy, 0.027 * C * k, 0, 7); g.fill();
  g.restore();
});
/** the stamps (awake crates): one per cell */
export const stampMap = (n: number, h: number, s: Stamp, col: string) => canvasTex(`bxSt|${n}|${h}|${s}|${col}`, CELL * n, CELL * h, (g) => {
  for (let i = 0; i < n; i++) for (let j = 0; j < h; j++) pressStamp(g, s, CELL * (i + 0.5), CELL * (j + 0.5 - PY) + 4, 0.205 * CELL, col);
});
/** a sleeping crate's front: ONE face for the whole run + a small tilted stamp */
export const faceMap = (n: number, h: number, s: Stamp, col: string, k: Face) => canvasTex(`bxFc|${n}|${h}|${s}|${col}|${k}`, CELL * n, CELL * h, (g) => {
  const C = CELL;
  if (h > 1) { drawFace(g, C * n / 2, C * 0.74, C * 0.52, k); return; }
  if (n === 3) for (const i of [0, 2]) pressStamp(g, s, C * (i + 0.5), C * (0.5 - PY), 0.15 * C, col, 0.9);
  drawFace(g, C * n / 2, C * 0.5, C * (n > 1 ? 0.32 : 0.275), k);
});
/** one crate run: a gradient body with real bevels, a raised lid band, a raised front plate, a dark chunky foot */
export const crateGeo = (n: number, h: number, u: number, col: string) => {
  const W = n * u, H = h * u, big = h > 1, g: THREE.BufferGeometry[] = [], R = u * (big ? 0.28 : 0.19);
  g.push(tintY(T(rbox(W * (1 - 0.02 / n), H * 0.975, u * 0.94, R, 6), 0, H * 0.4925, 0), dk(col, 0.62), lt(col, 0.1), 0, H));
  g.push(tintY(T(rbox(PW(n) * u, PH(h) * u, u * 0.1, u * 0.048, 4), 0, H / 2 + PY * u, u * 0.452), col, lt(col, 0.2), H * 0.1, H * 0.9));
  // two flat round-ended skids under the foot (the grocery-crate read), dark
  g.push(tintY(T(rbox(W - u * 0.16, u * 0.085, u * 0.98, u * 0.04, 3), 0, u * 0.045, 0), dk(col, 0.42), dk(col, 0.5), 0, u * 0.1));
  return merge(g, true);
};
/** a halo BEHIND the crate (a true gold, normal blending: additive turns pink on the violet night): the row glow at phone size; it spills round the crates, never over them or a person */
export const haloMap = (n: number, h: number) => canvasTex(`bxHalo|${n}|${h}`, 128 * (n + 1.4), 128 * (h + 1.4), (g) => {
  const C = 128, o = 0.7 * C, W = n * C, H = h * C, w = Math.round(g.canvas.width), hh = Math.round(g.canvas.height), im = g.createImageData(w, hh), R = 0.2 * C;
  for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) {
    const dx = Math.max(Math.abs(x - o - W / 2) - W / 2 + R, 0), dy = Math.max(Math.abs(y - o - H / 2) - H / 2 + R, 0), d = Math.max(0, Math.hypot(dx, dy) - R) / (0.66 * C), a = Math.pow(Math.max(0, 1 - d), 2.2), i = (y * w + x) * 4;
    im.data[i] = 255; im.data[i + 1] = 178 + 44 * a; im.data[i + 2] = 40 + 84 * a; im.data[i + 3] = 235 * a;
  }
  g.putImageData(im, 0, 0);
});
export const halo = (n: number, h: number, u: number) => { const m = decal((n + 1.4) * u, (h + 1.4) * u, haloMap(n, h), 2), q = m.material as THREE.MeshBasicMaterial; q.toneMapped = false; q.opacity = 0; return m; };
/** a soft round contact shadow on the ground (flat, NOINK) */
export const contact = (w: number, d: number) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: canvasTex("bxContact", 128, 128, (g) => { const q = g.createRadialGradient(64, 64, 8, 64, 64, 64); q.addColorStop(0, "rgba(30,8,50,0.75)"); q.addColorStop(0.55, "rgba(30,8,50,0.5)"); q.addColorStop(1, "rgba(30,8,50,0)"); g.fillStyle = q; g.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, fog: false }));
  m.rotation.x = -Math.PI / 2; m.layers.set(NOINK); m.renderOrder = 1; m.frustumCulled = false; return m;
};
