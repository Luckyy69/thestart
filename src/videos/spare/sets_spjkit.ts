// OWNER: agent a (sets). THE JUNGLE's plant + texture kit (copied from jerk/jungle.ts, READ-ONLY source): noise, tube / frond / leaf
// geometry builders (vertex colours, merged), painted bark / moss / forest-floor / canopy-lobe textures, two-tone materials, and the plant
// generators (ferns, elephant ears, cycads, tree ferns, horsetails, mossy rocks, mushrooms, a flowering shrub). Used by sets_jungle.ts.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { ctex, rng } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const TAU = Math.PI * 2;

// ============================================================ noise + terrain
const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const vn = (x: number, y: number) => {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
  return (a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v) * 2 - 1;
};
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const M = (x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, s: number | [number, number, number] = 1) =>
  new THREE.Matrix4().compose(V(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")), typeof s === "number" ? V(s, s, s) : V(...s));
const tf = (g: THREE.BufferGeometry, m: THREE.Matrix4) => { g.applyMatrix4(m); return g; };
const merge = (l: THREE.BufferGeometry[]) => mergeGeometries(l, false)!;
const C = (h: THREE.ColorRepresentation) => new THREE.Color(h);
const lerpC = (a: string, b: string, t: number) => C(a).lerp(C(b), Math.max(0, Math.min(1, t)));
/** canonical attribute set (position, normal, uv, color), non-indexed; colour fixed or per vertex position */
const clean = (g0: THREE.BufferGeometry, col: THREE.ColorRepresentation | ((p: THREE.Vector3, i: number) => THREE.Color) = "#ffffff", smoothN = true) => {
  if (smoothN && !g0.getAttribute("normal")) g0.computeVertexNormals();
  const s = g0.index ? g0.toNonIndexed() : g0;
  const out = new THREE.BufferGeometry();
  for (const k of ["position", "normal", "uv"]) {
    const a = s.getAttribute(k);
    if (a) out.setAttribute(k, new THREE.Float32BufferAttribute(Array.from(a.array as ArrayLike<number>).slice(0, a.count * a.itemSize), a.itemSize));
  }
  if (!out.getAttribute("normal")) out.computeVertexNormals();
  const n = out.getAttribute("position").count;
  if (!out.getAttribute("uv")) out.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
  const ca = new Float32Array(n * 3), pa = out.getAttribute("position"), v = V(0, 0, 0), fixed = typeof col === "function" ? null : C(col);
  for (let i = 0; i < n; i++) { const c = fixed ?? (col as (p: THREE.Vector3, i: number) => THREE.Color)(v.fromBufferAttribute(pa, i), i); ca[i * 3] = c.r; ca[i * 3 + 1] = c.g; ca[i * 3 + 2] = c.b; }
  out.setAttribute("color", new THREE.Float32BufferAttribute(ca, 3));
  return out;
};
/** triangle soup with per-vertex colours (flat normals) */
class Soup {
  p: number[] = []; c: number[] = [];
  tri(a: THREE.Vector3, b: THREE.Vector3, d: THREE.Vector3, ca: THREE.Color, cb: THREE.Color, cd: THREE.Color) {
    this.p.push(a.x, a.y, a.z, b.x, b.y, b.z, d.x, d.y, d.z);
    this.c.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cd.r, cd.g, cd.b);
  }
  geo() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals();
    g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((this.p.length / 3) * 2), 2));
    return g;
  }
}
/** tapered tube along points with radius r(u) (smooth); uv u = around, v = along (metres / vTile) */
const tube = (pts: THREE.Vector3[], r: (u: number) => number, seg = 12, rad = 8, vTile = 1, wob = 0, seed = 0) => {
  const curve = new THREE.CatmullRomCurve3(pts);
  const g = new THREE.TubeGeometry(curve, seg, 1, rad, false);
  const p = g.getAttribute("position") as THREE.BufferAttribute, n = g.getAttribute("normal") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  const len = curve.getLength();
  for (let i = 0; i <= seg; i++) {
    const u = i / seg, c = curve.getPointAt(u);
    for (let j = 0; j <= rad; j++) {
      const k = i * (rad + 1) + j, a = (j / rad) * TAU;
      const rr = r(u) * (1 + wob * vn(Math.cos(a) * 1.5 + seed, u * len * 0.9 + Math.sin(a) * 1.5));
      p.setXYZ(k, c.x + n.getX(k) * rr, c.y + n.getY(k) * rr, c.z + n.getZ(k) * rr);
      uv.setXY(k, j / rad, (u * len) / vTile);
    }
  }
  g.computeVertexNormals();
  return g;
};

// ============================================================ painted textures
const barkTex = () => ctex("jgBark", 512, 1024, (g, r) => {
  const W = 512, H = 1024;
  g.fillStyle = "#86603f"; g.fillRect(0, 0, W, H);
  const wrap = (f: (dx: number, dy: number) => void) => { for (const dx of [-W, 0, W]) for (const dy of [-H, 0, H]) f(dx, dy); };
  for (let i = 0; i < 140; i++) { // vertical fissures + ridges
    const x0 = r() * W, y0 = r() * H, len = 120 + r() * 380, w = 2 + r() * 7, dark = r() < 0.62;
    g.strokeStyle = dark ? `rgba(52,32,24,${0.35 + r() * 0.35})` : `rgba(196,150,104,${0.25 + r() * 0.3})`;
    g.lineWidth = dark ? w : w * 0.6; g.lineCap = "round";
    const ph = r() * 6;
    wrap((dx, dy) => { g.beginPath(); for (let k = 0; k <= 12; k++) { const yy = y0 + (len * k) / 12, xx = x0 + 6 * Math.sin(k * 0.8 + ph); if (k) g.lineTo(xx + dx, yy + dy); else g.moveTo(xx + dx, yy + dy); } g.stroke(); });
  }
  for (let i = 0; i < 30; i++) { // lichen + moss patches (vertical streaks)
    const x = r() * W, y = r() * H, rx = 8 + r() * 18, ry = 26 + r() * 60, moss = r() < 0.85;
    wrap((dx, dy) => {
      g.fillStyle = moss ? `rgba(104,150,52,${0.55 + r() * 0.3})` : "rgba(150,140,110,0.4)";
      g.beginPath(); g.ellipse(x + dx, y + dy, rx, ry, (r() - 0.5) * 0.3, 0, TAU); g.fill();
      if (moss) { g.fillStyle = "rgba(176,210,92,0.55)"; g.beginPath(); g.ellipse(x + dx - rx * 0.2, y + dy - ry * 0.25, rx * 0.5, ry * 0.4, 0, 0, TAU); g.fill(); }
    });
  }
});
const mossTex = () => ctex("jgMoss", 512, 512, (g, r) => {
  g.fillStyle = "#7fae3e"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) {
    const x = r() * 512, y = r() * 512, rad = 3 + r() * 11, k = r();
    g.fillStyle = k < 0.45 ? "rgba(70,120,40,0.45)" : k < 0.85 ? "rgba(178,214,90,0.45)" : "rgba(226,236,130,0.5)";
    for (const dx of [-512, 0, 512]) for (const dy of [-512, 0, 512]) { g.beginPath(); g.arc(x + dx, y + dy, rad, 0, TAU); g.fill(); }
  }
});
const groundTex = () => ctex("jgGround", 1024, 1024, (g, r) => {
  g.fillStyle = "#8a7048"; g.fillRect(0, 0, 1024, 1024);
  const wrap = (x: number, y: number, rr: number, f: (x: number, y: number) => void) => { for (const dx of [-1024, 0, 1024]) for (const dy of [-1024, 0, 1024]) { const a = x + dx, b = y + dy; if (a > -rr && a < 1024 + rr && b > -rr && b < 1024 + rr) f(a, b); } };
  for (let i = 0; i < 70; i++) { // moss carpets
    const x = r() * 1024, y = r() * 1024, rx = 40 + r() * 120, ry = 30 + r() * 90, a = r() * 3;
    wrap(x, y, rx, (a2, b2) => { g.fillStyle = "rgba(112,150,58,0.55)"; g.beginPath(); g.ellipse(a2, b2, rx, ry, a, 0, TAU); g.fill(); });
  }
  const leafCols = ["#b86a34", "#9a5a30", "#d08a44", "#c4a052", "#7a8a3a", "#a04a2a", "#e0b060"];
  for (let i = 0; i < 1500; i++) { // leaf litter: little pointed leaves with a midrib
    const x = r() * 1024, y = r() * 1024, L = 7 + r() * 15, a = r() * TAU, col = leafCols[Math.floor(r() * leafCols.length)];
    wrap(x, y, L, (a2, b2) => {
      g.save(); g.translate(a2, b2); g.rotate(a);
      g.fillStyle = "rgba(50,34,22,0.35)"; g.beginPath(); g.ellipse(1.5, 2, L, L * 0.42, 0, 0, TAU); g.fill();
      g.fillStyle = col; g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -L * 0.5, L, 0); g.quadraticCurveTo(0, L * 0.5, -L, 0); g.fill();
      g.strokeStyle = "rgba(60,36,20,0.55)"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(-L, 0); g.lineTo(L, 0); g.stroke();
      g.restore();
    });
  }
  for (let i = 0; i < 90; i++) { // twigs
    const x = r() * 1024, y = r() * 1024, L = 14 + r() * 30, a = r() * TAU;
    wrap(x, y, L, (a2, b2) => { g.strokeStyle = "rgba(70,46,30,0.75)"; g.lineWidth = 2 + r() * 2; g.beginPath(); g.moveTo(a2, b2); g.lineTo(a2 + Math.cos(a) * L, b2 + Math.sin(a) * L); g.stroke(); });
  }
});
/** canopy paint for the round lobes (256 around x 128 pole to pole): sunny crown, cooler belly, leaf-shaped dabs */
const lobeTex = () => ctex("jgLobe", 512, 256, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#d8f0a0"); gr.addColorStop(0.45, "#ffffff"); gr.addColorStop(1, "#b8c8c0");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 420; i++) {
    const x = r() * 512, y = 8 + r() * 240, L = 7 + r() * 10, a = -0.6 + r() * 1.2 + (r() < 0.5 ? Math.PI : 0), light = y < 120 ? r() < 0.6 : r() < 0.2;
    for (const dx of [-512, 0, 512]) {
      g.save(); g.translate(x + dx, y); g.rotate(a);
      g.fillStyle = light ? "rgba(255,255,200,0.28)" : "rgba(10,50,40,0.18)";
      g.beginPath(); g.moveTo(-L, 0); g.quadraticCurveTo(0, -L * 0.55, L, 0); g.quadraticCurveTo(0, L * 0.55, -L, 0); g.fill();
      g.restore();
    }
  }
});
const softTex = (key: string, stops: [number, string][]) => ctex(key, 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  for (const [o, c] of stops) gr.addColorStop(o, c);
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
const mistTex = () => ctex("jgMist", 512, 256, (g, r) => {
  g.clearRect(0, 0, 512, 256);
  for (let i = 0; i < 26; i++) {
    const x = 90 + r() * 332, y = 110 + r() * 50, rx = 60 + r() * 90, ry = 26 + r() * 28;
    const gr = g.createRadialGradient(x, y, 0, x, y, rx);
    gr.addColorStop(0, "rgba(255,255,255,0.22)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.save(); g.translate(x, y); g.scale(1, ry / rx); g.translate(-x, -y); g.beginPath(); g.arc(x, y, rx, 0, TAU); g.fill(); g.restore();
  }
});
/** volcano smoke puff: a rounded cumulus ball, light top, darker belly (tinted per look) */
const puffTex = () => ctex("jgPuff", 256, 256, (g, r) => {
  g.clearRect(0, 0, 256, 256);
  const lobes: [number, number, number][] = [[128, 140, 70]];
  for (let i = 0; i < 7; i++) { const a = r() * TAU, d = 30 + r() * 30; lobes.push([128 + Math.cos(a) * d, 136 + Math.sin(a) * d * 0.7, 34 + r() * 26]); }
  for (const [x, y, rr] of lobes) {
    const gr = g.createRadialGradient(x - rr * 0.3, y - rr * 0.35, rr * 0.1, x, y, rr);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.7, "rgba(200,200,214,1)"); gr.addColorStop(1, "rgba(160,160,184,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, rr, 0, TAU); g.fill();
  }
});

// ============================================================ materials (two-tone world lighting)
const matCache = new Map<string, THREE.Material>();
const tmat = (key: string, p: THREE.MeshLambertMaterialParameters) => {
  let m = matCache.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(p)); matCache.set(key, m); }
  return m;
};

// ============================================================ plants (local, base at origin, +y up)
/** a serrated fern frond: a ribbon along an arching rachis (tilt th0 -> th1 from vertical toward +z), V-folded,
 *  alternating edge widths make the teeth; one clean inked silhouette instead of a mush of tiny leaflets */
const frond = (len: number, w: number, th0: number, th1: number, n: number, serr: number, cBase: string, cTip: string, fold = 0.24, soup = new Soup()) => {
  const P: THREE.Vector3[] = [], D: THREE.Vector3[] = [];
  let y = 0, z = 0;
  for (let i = 0; i <= n; i++) {
    const u = i / n, th = th0 + (th1 - th0) * Math.pow(u, 1.5);
    P.push(V(0, y, z)); D.push(V(0, Math.cos(th), Math.sin(th)));
    y += (Math.cos(th) * len) / n; z += (Math.sin(th) * len) / n;
  }
  const side = V(1, 0, 0), cb = C(cBase), ct = C(cTip);
  const Ls: THREE.Vector3[] = [], Cs: THREE.Vector3[] = [], Rs: THREE.Vector3[] = [], cols: THREE.Color[] = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, nrm = V(0, 0, 0).crossVectors(D[i], side).normalize();
    const hw = i === n ? 0 : w * Math.pow(Math.sin(Math.PI * (0.08 + 0.92 * u)), 0.7) * (1 - 0.3 * u) * (i % 2 ? 1 : 1 - serr) * (i === 0 ? 0.3 : 1);
    Cs.push(P[i].clone().addScaledVector(nrm, hw * fold * 0.5));
    Ls.push(P[i].clone().addScaledVector(side, -hw).addScaledVector(nrm, -hw * fold * 0.5).addScaledVector(D[i], hw * 0.25));
    Rs.push(P[i].clone().addScaledVector(side, hw).addScaledVector(nrm, -hw * fold * 0.5).addScaledVector(D[i], hw * 0.25));
    cols.push(cb.clone().lerp(ct, Math.pow(u, 0.8)));
  }
  for (let i = 0; i < n; i++) {
    const c0 = cols[i], c1 = cols[i + 1], e0 = c0.clone().multiplyScalar(0.82), e1 = c1.clone().multiplyScalar(0.82), m0 = c0.clone().multiplyScalar(1.12), m1 = c1.clone().multiplyScalar(1.12);
    soup.tri(Ls[i], Cs[i + 1], Cs[i], e0, m1, m0); soup.tri(Ls[i], Ls[i + 1], Cs[i + 1], e0, e1, m1);
    soup.tri(Cs[i], Cs[i + 1], Rs[i + 1], m0, m1, e1); soup.tri(Cs[i], Rs[i + 1], Rs[i], m0, e1, e0);
  }
  return soup;
};
const soupGeo = (s: Soup, m?: THREE.Matrix4) => { const g = s.geo(); if (m) g.applyMatrix4(m); return g; };
const fernPlant = (seed: number, h: number, pal: [string, string]) => {
  const r = rng(seed), L: THREE.BufferGeometry[] = [];
  const nF = 9 + Math.floor(r() * 4);
  for (let f = 0; f < nF; f++) {
    const yaw = (f / nF) * TAU + r() * 0.4, len = h * (0.75 + 0.4 * r());
    L.push(soupGeo(frond(len, len * 0.15, 0.2 + 0.4 * r(), 1.7 + 0.6 * r(), 26, 0.45, pal[0], pal[1]), M(0, 0, 0, yaw)));
  }
  for (let k = 0; k < 2; k++) { // fiddleheads
    const a = r() * TAU, pts = [V(0, 0, 0), V(0.02, 0.25, 0.03), V(0.08, 0.42, 0.04), V(0.13, 0.42, 0.02), V(0.11, 0.36, 0.0)];
    L.push(tf(clean(tube(pts, (u) => 0.022 * (1 - 0.4 * u), 10, 5), pal[0]), M(0, 0, 0, a)));
  }
  return merge(L);
};
const bigLeaf = (len: number, w: number, droop: number, cA: string, cB: string, vein: string, soup: Soup) => {
  const nu = 12, ns = 6, S: THREE.Vector3[] = [], T: THREE.Vector3[] = [];
  let y = 0, z = 0;
  for (let i = 0; i <= nu; i++) { const u = i / nu, a = -0.15 + droop * u * u; S.push(V(0, y, z)); T.push(V(0, Math.sin(-a), Math.cos(a))); y -= (Math.sin(a) * len) / nu; z += (Math.cos(a) * len) / nu; }
  const grid: THREE.Vector3[][] = [], cg: THREE.Color[][] = [];
  for (let i = 0; i <= nu; i++) {
    const u = i / nu, wid = i === nu ? 0 : w * Math.pow(Math.sin(Math.PI * (0.1 + 0.9 * u)), 0.75) * (1 + 0.5 * Math.pow(1 - u, 3));
    const nrm = V(0, 0, 0).crossVectors(T[i], V(1, 0, 0)).normalize(), row: THREE.Vector3[] = [], cr: THREE.Color[] = [];
    for (let j = -ns; j <= ns; j++) {
      const s = j / ns;
      row.push(S[i].clone().addScaledVector(V(1, 0, 0), s * wid).addScaledVector(nrm, -s * s * wid * 0.32).addScaledVector(T[i], -(1 - u) * Math.abs(s) * wid * 0.25));
      cr.push(j === 0 ? C(vein) : lerpC(cA, cB, 0.25 + 0.6 * u + 0.15 * Math.abs(s)));
    }
    grid.push(row); cg.push(cr);
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < 2 * ns; j++) {
    const a = grid[i][j], b = grid[i][j + 1], c = grid[i + 1][j + 1], d = grid[i + 1][j];
    soup.tri(a, c, b, cg[i][j], cg[i + 1][j + 1], cg[i][j + 1]); soup.tri(a, d, c, cg[i][j], cg[i + 1][j], cg[i + 1][j + 1]);
  }
  return soup;
};
/** elephant-ear plant: 4-6 huge drooping heart leaves on petioles */
const earPlant = (seed: number, h: number, red: boolean) => {
  const r = rng(seed), L: THREE.BufferGeometry[] = [], n = 4 + Math.floor(r() * 3);
  const pet = red ? "#8a4a3a" : "#5e8a36", cA = red ? "#2f6a3a" : "#2f7a34", cB = red ? "#4e9a4a" : "#6cb24a", vein = red ? "#d0584a" : "#b4dc78";
  for (let k = 0; k < n; k++) {
    const yaw = (k / n) * TAU + r() * 0.6, ph = h * (0.55 + 0.45 * r()), lean = 0.25 + 0.3 * r();
    const top = V(0, ph, lean * ph * 0.6);
    L.push(tf(clean(tube([V(0, 0, 0), V(0, ph * 0.5, lean * ph * 0.15), top], (u) => 0.035 * (1 - 0.4 * u), 8, 5), pet), M(0, 0, 0, yaw)));
    const s = new Soup();
    bigLeaf(h * (0.55 + 0.25 * r()), h * (0.24 + 0.08 * r()), 0.9 + 0.5 * r(), cA, cB, vein, s);
    L.push(soupGeo(s, M(top.x, top.y, top.z, 0, 0, 0).premultiply(M(0, 0, 0, yaw))));
  }
  return merge(L);
};
const cycad = (seed: number, h: number) => {
  const r = rng(seed), L: THREE.BufferGeometry[] = [], th = h * 0.35;
  L.push(clean(tube([V(0, -0.1, 0), V(0, th * 0.5, 0), V(0, th, 0)], (u) => 0.26 * (1 - 0.25 * u), 6, 10, 1, 0.12, seed), (p) => (Math.floor(p.y * 9) % 2 ? C("#7a5a3a") : C("#94704a"))));
  const n = 14;
  for (let k = 0; k < n; k++) {
    const yaw = (k / n) * TAU + r() * 0.3, len = h * (0.6 + 0.25 * r());
    L.push(soupGeo(frond(len, 0.14, 0.45 + 0.35 * r(), 1.5 + 0.4 * r(), 22, 0.85, "#3e6e2c", "#9cc458", 0.3), M(0, th, 0, yaw)));
  }
  return merge(L);
};
const treeFern = (seed: number, h: number) => {
  const r = rng(seed), L: THREE.BufferGeometry[] = [], lean = V((r() - 0.5) * 0.5, h, (r() - 0.5) * 0.5);
  L.push(clean(tube([V(0, -0.1, 0), V(lean.x * 0.3, h * 0.5, lean.z * 0.2), lean], (u) => 0.19 * (1 - 0.3 * u), 10, 8, 1, 0.15, seed), (p) => lerpC("#4a3020", "#6a4a2c", 0.5 + 0.5 * vn(p.y * 4, seed))));
  L.push(clean(new THREE.SphereGeometry(0.2, 10, 8).translate(lean.x, h, lean.z), "#5a3c22"));
  const n = 11;
  for (let k = 0; k < n; k++) {
    const yaw = (k / n) * TAU + r() * 0.3, len = 2.0 + 0.9 * r();
    L.push(soupGeo(frond(len, len * 0.17, 0.35 + 0.5 * r(), 2.1 + 0.4 * r(), 30, 0.4, "#2f6e30", "#a4d45a"), M(lean.x, h, lean.z, yaw)));
  }
  return merge(L);
};
const horsetails = (seed: number) => {
  const r = rng(seed), L: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 6; k++) {
    const x = (r() - 0.5) * 0.5, z = (r() - 0.5) * 0.5, h = 0.9 + 0.9 * r(), lx = (r() - 0.5) * 0.15;
    L.push(clean(tube([V(x, -0.05, z), V(x + lx * 0.5, h * 0.5, z), V(x + lx, h, z)], () => 0.028, 8, 6), (p) => ((p.y + 0.05 + 10) % 0.24 < 0.035 ? C("#3a4a24") : C("#8cb84e"))));
    L.push(clean(new THREE.ConeGeometry(0.04, 0.14, 8).translate(x + lx, h + 0.06, z), "#a06a3a"));
  }
  return merge(L);
};
const rockGeo = (s: number, seed: number, mossy: boolean, cols = ["#a8927a", "#9a8a7a", "#b8a488", "#8e8676"]) => {
  const rr = rng(seed), g = new THREE.IcosahedronGeometry(1, s > 0.6 ? 3 : 2);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const k = 1 + 0.18 * vn(p.getX(i) * 2 + seed, p.getZ(i) * 2 + p.getY(i)); p.setXYZ(i, p.getX(i) * k, p.getY(i) * k, p.getZ(i) * k); }
  g.computeVertexNormals();
  const col = cols[Math.floor(rr() * cols.length)];
  return clean(tf(g, M(0, 0, 0, rr() * 6, 0, 0, [s * (1 + 0.3 * rr()), s * (0.6 + 0.2 * rr()), s])), (q) => (mossy && q.y > s * 0.15 ? lerpC(col, "#7fae3e", 0.75) : C(col)));
};
const mushrooms = (seed: number) => {
  const r = rng(seed), L: THREE.BufferGeometry[] = [];
  for (let k = 0; k < 4; k++) {
    const x = (r() - 0.5) * 0.4, z = (r() - 0.5) * 0.4, h = 0.08 + 0.12 * r(), cr = 0.06 + 0.06 * r();
    L.push(clean(new THREE.CylinderGeometry(cr * 0.25, cr * 0.32, h, 8).translate(x, h / 2, z), "#f4e6c8"));
    L.push(clean(new THREE.SphereGeometry(cr, 12, 6, 0, TAU, 0, Math.PI / 2).scale(1, 0.7, 1).translate(x, h - 0.01, z), (p) => (p.y > h + cr * 0.45 ? C("#ff8a3a") : C("#e8562a"))));
  }
  return merge(L);
};
/** a 'prehistoric magnolia' shrub: leafy lobes + cream-pink cup blossoms */
const magnolia = (seed: number, h: number) => {
  const r = rng(seed), L: THREE.BufferGeometry[] = [];
  const lobes: THREE.Vector3[] = [V(0, h * 0.5, 0)];
  for (let k = 0; k < 4; k++) { const a = r() * TAU; lobes.push(V(Math.cos(a) * h * 0.35, h * (0.35 + 0.25 * r()), Math.sin(a) * h * 0.35)); }
  for (const c of lobes) L.push(clean(new THREE.SphereGeometry(h * (0.3 + 0.08 * r()), 16, 10).translate(c.x, c.y, c.z), (p) => lerpC("#2e6a34", "#5e9a42", (p.y - c.y) / h + 0.5)));
  for (let k = 0; k < 7; k++) {
    const c = lobes[k % lobes.length], a = r() * TAU, e = 0.2 + r() * 0.9, rad = h * 0.36;
    const pos = V(c.x + Math.cos(a) * Math.cos(e) * rad, c.y + Math.sin(e) * rad, c.z + Math.sin(a) * Math.cos(e) * rad);
    const B: THREE.BufferGeometry[] = [];
    for (let q = 0; q < 6; q++) B.push(clean(new THREE.SphereGeometry(1, 8, 6).scale(0.05, 0.02, 0.12).translate(0, 0, 0.09).rotateX(-0.75).rotateY((q / 6) * TAU + (q > 2 ? 0.5 : 0)), (p) => lerpC("#fff2ea", "#ff7aa8", 0.3 + p.y * 6)));
    B.push(clean(new THREE.SphereGeometry(0.035, 8, 6), "#ffd24a"));
    L.push(tf(merge(B), M(pos.x, pos.y, pos.z, r() * 6, -0.3 + r() * 0.3, 0, 1.6)));
  }
  return merge(L);
};

export { V, TAU, hash, vn, sm, M, tf, merge, C, lerpC, clean, Soup, tube, barkTex, mossTex, groundTex, lobeTex, softTex, mistTex, tmat, frond, soupGeo, fernPlant, bigLeaf, earPlant, cycad, treeFern, horsetails, rockGeo, mushrooms, magnolia };
