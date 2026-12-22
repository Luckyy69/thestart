// OWNER: agent a (sets). THE HOUSE BUILDER: walls with real openings, shop rooms with depth (painted back wall, shelves, goods, ceiling lights, glass), cloth awnings (one flat sheet, straight stripes, one
// shallow scalloped edge), lantern rows, wide picture panels, windows with shutters / arches / flower boxes, three kinds of roof edges. No text, no brackets, nothing tall + narrow.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Bat, MM, TRS } from "./sets_kit";
import { nm, litMat, litU } from "./sets_night";
import { Shop, panUv, panelTex, shopTex, shopUv, winTex, winUv } from "./sets_tex";
import { PK_PAL as P, hash2 } from "./story";
type M4 = THREE.Matrix4; type C3 = [number, number, number];
export const mulH = (h: string, k: number) => { const c = new THREE.Color(h).multiplyScalar(k); c.r = Math.min(1, c.r); c.g = Math.min(1, c.g); c.b = Math.min(1, c.b); return "#" + c.getHexString(); };
export const WALL = () => nm("Wall", { nk: 0.55 }), BRICK = () => nm("Brick", { pat: "brick" }), CLOTH = () => nm("Cloth", { nk: 0.4, side: THREE.DoubleSide }), TILE = () => nm("Tile", { pat: "tile", nk: 0.8, warm: 0.4 }), PAVE = () => nm("Pave", { pat: "pave", nk: 0.8 }), LEAF = () => nm("Leaf", { nk: 0.55 });
/** GLAZING BARS: thin bars would get two crawling ink lines each; they stand on the NOINK layer with their dark line built in (a wider dark bar behind the light one) */
const BARM = () => { const m = nm("Bar", { nk: 0.55 }); m.userData.noink = true; return m; };
const bar = (b: Bat, w: number, h: number, mx: M4, col: string) => { const v = h > w, e = 0.034; b.rbox(BARM(), w + (v ? e : 0), h + (v ? 0 : e), 0.02, 0.006, mx, "#1c1433"); b.rbox(BARM(), w, h, 0.03, 0.01, MM(mx, TRS(0, 0, 0.016)), col); };
/** the self-lit materials: L / R windows, X = normally dark windows, S = shop light (solid) and its painted room, N = lanterns; s = the city side */
export const MATS = {
  L: () => litMat("L", winTex()), R: () => litMat("R", winTex()), X: () => litMat("X", winTex()), XS: () => litMat("X"), S: (s = "L") => litMat("S" + s), SM: (s = "L") => litMat("S" + s, shopTex()), PM: (s = "L") => litMat("P" + s, panelTex()), N: (s = "L") => litMat("N" + s),
};
export { litU };
/** where soft light is born (world): N = a lantern, S = a shop window (spill), W = a lit window */
export type Spot = { p: THREE.Vector3; s: number; col: string; kind: "N" | "S" | "W"; side: string };

// ---------------------------------------------------------------- baked geometry
const C = new THREE.Color(), VT = new THREE.Vector3();
/** a geometry with its colour shaded into the vertices (for self-lit rooms): light from above + the front */
const baked = (b: Bat, mat: THREE.Material, geo: THREE.BufferGeometry, mx: M4, col: string, amb = 0.62) => {
  const g = geo.index ? geo.toNonIndexed() : geo, n = g.getAttribute("normal"), a = new Float32Array(n.count * 3); C.set(col); const r = C.r, gg = C.g, bb = C.b;
  for (let i = 0; i < n.count; i++) { VT.set(n.getX(i), n.getY(i), n.getZ(i)); const k = Math.min(1.12, amb + 0.34 * Math.max(0, VT.y) + 0.22 * Math.max(0, VT.z) - 0.2 * Math.max(0, -VT.y)); a[i * 3] = r * k * 1.02; a[i * 3 + 1] = gg * k * k; a[i * 3 + 2] = bb * (0.25 + 0.75 * k); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(a, 3)); b.add(g, mat, mx);
};
/** a flat card (facing + z) with an atlas cell */
export const card = (b: Bat, mat: THREE.Material, w: number, h: number, uv: [number, number, number, number], mx: M4, col = "#ffffff", arch = 0) => {
  let g: THREE.BufferGeometry; if (arch > 0) { g = new THREE.ShapeGeometry(archShape(w, h, arch), 10); const p = g.getAttribute("position"), u = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { u[i * 2] = p.getX(i) / w + 0.5; u[i * 2 + 1] = p.getY(i) / h + 0.5; } g.setAttribute("uv", new THREE.BufferAttribute(u, 2)); } else g = new THREE.PlaneGeometry(w, h);
  const u = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, uv[0] + (uv[2] - uv[0]) * u.getX(i), uv[1] + (uv[3] - uv[1]) * u.getY(i)); b.add(g, mat, mx, col);
};
/** a quad of 4 corners with 4 colours (room walls: the light falls off toward the corners) */
const quad = (b: Bat, mat: THREE.Material, p: C3[], cols: string[], mx: M4) => { const g = new THREE.BufferGeometry(), I = [0, 1, 2, 0, 2, 3], pos: number[] = [], c: number[] = []; for (const i of I) { pos.push(...p[i]); C.set(cols[i]); c.push(C.r, C.g, C.b); } g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(12).fill(0.5), 2)); b.add(g, mat, mx); };
/** a wide shape: straight sides + a soft arched (or stepped-round) top; a = the arch height */
const archShape = (w: number, h: number, a: number) => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x, -y); s.lineTo(x, -y); s.lineTo(x, y - a); s.bezierCurveTo(x, y - a * 0.2, x * 0.55, y, 0, y); s.bezierCurveTo(-x * 0.55, y, -x, y - a * 0.2, -x, y - a); s.closePath(); return s; };
const starGeo = (r: number) => { const s = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.55 : r; if (i) s.lineTo(Math.cos(a) * q, Math.sin(a) * q); else s.moveTo(Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: false }); };
const frameGeo = (w: number, h: number, t: number, a: number, d: number) => { const s = archShape(w + 2 * t, h + 2 * t, a > 0 ? a + t : 0.02), hole = archShape(w, h, a > 0 ? a : 0.02); s.holes.push(new THREE.Path(hole.getPoints(8).reverse())); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: false, curveSegments: 8 }); };

// ---------------------------------------------------------------- plants
/** a broad leafy clump with small blossoms (x = its middle, y = its foot) */
export const clump = (b: Bat, mx: M4, w: number, h: number, d: number, seed: number, bl: string[] = [], greens = ["#1f8a5a", "#2fae62", "#58cc6a"], n = Math.round(5 + w * 6)) => {
  for (let i = 0; i < n; i++) { const u = n > 1 ? i / (n - 1) - 0.5 : 0, q = hash2(seed, i), r = h * (0.42 + 0.22 * q), top = 1 - 1.5 * u * u; b.sph(LEAF(), MM(mx, TRS(u * w * 0.86, h * (0.28 + 0.34 * top * hash2(i, seed + 3)) + 0.1 * h, (hash2(i, seed + 1) - 0.5) * d, 0, 0, 0, [r * 1.15, r * 0.95, r])), 12, greens[Math.floor(hash2(i, seed + 7) * 3) % 3]); }
  if (bl.length) for (let i = 0; i < n * 2; i++) { const u = hash2(seed + 11, i) - 0.5, v = hash2(i, seed + 13), r = Math.min(0.044, 0.018 + h * 0.12) * (0.8 + 0.5 * hash2(i, 5)); b.sph(LEAF(), MM(mx, TRS(u * w * 1.02, h * (0.3 + 0.72 * v * (1 - 1.2 * u * u)), d * 0.5 + h * 0.4 * (1 - 0.6 * v), 0, 0, 0, [r * 1.1, r, r * 0.6])), 8, bl[i % bl.length]); }
};
const BLOOM = [["#ff4f9a", "#ffd83a", "#e03a8a", "#ffd83a", "#b070ff"], ["#ffd23a", "#ff5a3a", "#ffe86a"], ["#a868ff", "#ff5aa8", "#d8b0ff"]];   // (never cream or skin tones)

// ---------------------------------------------------------------- the goods in the window (three-dimensional, lit from above)
const goods = (b: Bat, k: Shop, A: (x: number, y: number, z: number, ry?: number, s?: number | C3) => M4, w: number, seed: number, S: THREE.Material) => {
  const rb = (x: number, y: number, z: number, a: number, h: number, d: number, r: number, c: string, ry = 0) => baked(b, S, rbx(a, h, d, r), A(x, y + h / 2, z, ry), c), sp = (x: number, y: number, z: number, r: C3, c: string, sg = 16) => baked(b, S, new THREE.SphereGeometry(1, sg, sg >> 1), A(x, y, z, 0, r), c), n = Math.max(3, Math.round(w / 0.52)), dx = (w - 0.2) / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + 0.1 + (i + 0.5) * dx, t = (i + seed) % 3, cl = ["#ff5a8a", "#ffd23a", "#36c8e0", "#9a6cff", "#ff8a3a", "#5fd06a"][(i * 2 + seed) % 6];
    if (k === "bakery") { if (t === 0) { rb(x, 0, 0, 0.42, 0.05, 0.36, 0.02, "#fff2dc"); rb(x, 0.05, 0, 0.36, 0.15, 0.3, 0.04, "#8a4a32"); rb(x, 0.19, 0, 0.38, 0.05, 0.32, 0.024, "#ff8ab8"); rb(x, 0.23, 0, 0.27, 0.13, 0.22, 0.04, "#ffe6b8"); rb(x, 0.35, 0, 0.29, 0.045, 0.24, 0.02, "#ff8ab8"); } else if (t === 1) { rb(x, 0, 0, 0.44, 0.09, 0.34, 0.03, "#b0643a"); for (let u = 0; u < 3; u++) rb(x - 0.13 + u * 0.13, 0.08, 0.02 * (u % 2), 0.13, 0.13, 0.26, 0.05, u % 2 ? "#ffbe6a" : "#e8964a"); } else { rb(x, 0, 0, 0.4, 0.06, 0.34, 0.02, "#fff2dc"); rb(x, 0.06, 0, 0.36, 0.19, 0.28, 0.085, "#f0a04a"); } }
    else if (k === "flower") { rb(x, 0, 0, 0.36, 0.24, 0.3, 0.05, cl); for (let u = 0; u < 7; u++) sp(x + (hash2(u, i) - 0.5) * 0.4, 0.3 + 0.17 * hash2(i, u), 0.05 * (u % 3) - 0.04, [0.11, 0.1, 0.1], u % 2 ? "#3fb86a" : "#2a945c", 10); for (let u = 0; u < 8; u++) sp(x + ((u % 4) / 3 - 0.5) * 0.4, 0.31 + 0.13 * (u >> 2) + 0.05 * hash2(u, i + 3), 0.16, [0.052, 0.05, 0.034], ["#fff0f6", "#ff7ab8", "#ffd23a", "#ff6a5a"][(u + i) % 4], 10); }
    else if (k === "toy") { if (t === 0) { sp(x, 0.2, 0, [0.19, 0.18, 0.17], "#e8a05a", 20); for (const s of [-1, 1]) sp(x + s * 0.14, 0.35, -0.02, [0.07, 0.07, 0.05], "#d08848", 12); rb(x, 0.09, 0.13, 0.16, 0.11, 0.08, 0.035, "#ffe6bc"); rb(x, 0.155, 0.2, 0.055, 0.035, 0.025, 0.01, "#3a1a3a"); for (const s of [-1, 1]) sp(x + s * 0.075, 0.25, 0.155, [0.02, 0.025, 0.015], "#3a1a3a", 8); } else if (t === 1) { rb(x - 0.1, 0, 0, 0.19, 0.19, 0.19, 0.03, "#ff5a7a", 0.2); rb(x + 0.1, 0, 0.02, 0.19, 0.19, 0.19, 0.03, "#36c8e0", -0.15); rb(x, 0.19, 0, 0.19, 0.19, 0.19, 0.03, "#ffd23a", 0.35); } else { rb(x, 0, 0, 0.34, 0.24, 0.26, 0.05, cl); rb(x, 0.24, 0, 0.26, 0.2, 0.22, 0.05, "#fff0d8"); rb(x, 0.31, 0.1, 0.18, 0.07, 0.04, 0.02, "#3a2a7a"); rb(x, 0.44, 0, 0.18, 0.05, 0.16, 0.02, cl); } }
    else if (k === "cosy") { if (t === 0) { rb(x, 0, 0, 0.42, 0.36, 0.16, 0.075, cl); rb(x, 0.13, 0.08, 0.14, 0.12, 0.03, 0.02, "#fff0d8"); } else for (let u = 0; u < 4; u++) rb(x + 0.02 * (hash2(u, i) - 0.5), u * 0.088, 0, 0.38, 0.085, 0.28, 0.035, ["#ff8ab8", "#fff0d8", "#6a9cff", "#ffc84a", "#7ad8a0"][(u + i) % 5]); }
    else if (k === "lamp") { rb(x, 0, 0, 0.26, 0.16, 0.22, 0.05, cl); const g = new THREE.CylinderGeometry(0.13, 0.22, 0.24, 20); baked(b, S, g, A(x, 0.3, 0), "#ffe9a0", 1.15); }
    else { if (t === 0) { rb(x, 0, 0, 0.3, 0.3, 0.24, 0.03, "#ff5a6a"); for (const u of [-1, 1]) rb(x + u * 0.075, 0.005, 0.01, 0.055, 0.29, 0.24, 0.02, "#fff2dc"); for (let u = 0; u < 7; u++) sp(x + (u / 6 - 0.5) * 0.27, 0.32 + 0.05 * (u % 2), 0.05 * hash2(u, 2), [0.06, 0.055, 0.06], "#fff0c0", 10); } else for (let u = 0; u < 5; u++) rb(x + ((u % 3) - 1) * 0.13 + (u > 2 ? 0.065 : 0), u > 2 ? 0.13 : 0, 0, 0.125, 0.125, 0.2, 0.025, ["#ff7ab8", "#ffd23a", "#5fd8e8", "#a88aff", "#ff9a4a"][(u + i) % 5]); }
  }
};
const rbx = (w: number, h: number, d: number, r: number) => new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3));

// ---------------------------------------------------------------- the awning: ONE sheet of cloth
/** x0..x1 along the front, top edge y at the wall, reach out (m), drop (m); stripes n (0 = plain cloth with one broad border) */
export const awning = (b: Bat, mx: M4, x0: number, x1: number, y: number, reach: number, drop: number, n: number, ca: string, cb: string, seed: number, side = "L") => {
  const w = x1 - x0, N = Math.max(6, n || Math.round(w / 0.42)), sg = 6, vs = 7, vh = 0.2;
  const sag = (u: number, v: number) => 0.022 * Math.sin(u * N * Math.PI + seed) * v + 0.03 * Math.sin(v * Math.PI) + 0.012 * Math.sin(u * 23 + seed * 3) * v;
  const top = (u: number, v: number): C3 => [x0 + u * w, y - drop * v - sag(u, v), 0.03 + reach * v];
  // the valance: a straight stripe continues over the edge and ends in ONE shallow wave (never separate tongues)
  const val = (u: number, v: number): C3 => { const e = top(u, 1); return [e[0], e[1] - v * (vh + 0.032 * (1 - Math.pow(Math.cos(u * N * Math.PI), 2))), e[2] + 0.02 * Math.sin(u * N * Math.PI * 0.5 + seed) * v]; };
  const pos: number[] = [], col: number[] = [], ps2: number[] = [], cl2: number[] = [];
  const put = (F: (u: number, v: number) => C3, rows: number, dark: (u: number, v: number) => number, inner: (v: number) => number) => {
    for (let i = 0; i < N * sg; i++) { const u0 = i / (N * sg), u1 = (i + 1) / (N * sg), s = Math.floor(i / sg), c = n ? (s % 2 ? cb : ca) : ca;
      for (let j = 0; j < rows; j++) { const v0 = j / rows, v1 = (j + 1) / rows, A = F(u0, v0), B = F(u0, v1), D = F(u1, v1), E = F(u1, v0);
        for (const [q, uu, vv] of [[A, u0, v0], [B, u0, v1], [D, u1, v1], [A, u0, v0], [D, u1, v1], [E, u1, v0]] as [C3, number, number][]) { pos.push(...q); C.set(!n && rows < vs && vv > 0.55 ? cb : c); const k = dark(uu, vv); col.push(C.r * k, C.g * k, C.b * k); }
        for (const [q, vv] of [[A, v0], [D, v1], [B, v1], [A, v0], [E, v0], [D, v1]] as [C3, number][]) { ps2.push(q[0], q[1] - 0.012, q[2] - 0.012); C.set(c); const k = inner(vv); cl2.push(C.r * k, C.g * k * 0.72, C.b * k * 0.7); } } }
  };
  const fold = (u: number) => 0.9 + 0.12 * Math.cos(u * N * Math.PI + seed) + 0.05 * Math.sin(u * 23 + seed * 3);
  put(top, vs, (u, v) => fold(u) * (0.82 + 0.2 * Math.sin(v * 2.4)), (v) => 0.72 - 0.42 * v); put(val, 3, (u, v) => fold(u) * (0.98 - 0.2 * v), () => 0.34);
  const mk = (p: number[], c: number[]) => { const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); return g; };
  const outer = mk(pos, col); { // smooth normals (no ink between the stripes)
    const p = outer.getAttribute("position"), nn = outer.getAttribute("normal") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const val0 = nn.getY(i) < 0.35; VT.set(0.18 * Math.cos((p.getX(i) - x0) / w * N * Math.PI + seed), val0 ? 0.12 : 0.86, val0 ? 1 : 0.5).normalize(); nn.setXYZ(i, VT.x, VT.y, VT.z); } }
  b.add(outer, WALL(), mx); b.add(mk(ps2, cl2), MATS.S(side), mx);
  b.rbox(WALL(), w + 0.08, 0.1, 0.12, 0.04, MM(mx, TRS((x0 + x1) / 2, y + 0.02, 0.05)), mulH(ca, 0.8));
};
/** a row of paper lanterns under a wide shelf (always 3+): fat squarish barrels, a dark flat cap, glowing from inside */
export const lanterns = (b: Bat, mx: M4, x0: number, x1: number, y: number, n: number, spots: Spot[], side: string, cols = [P.lantern, P.lantern2], z = 0.24, r = 0.15) => {
  for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) / n) * (x1 - x0), c = cols[i % cols.length], M = MM(mx, TRS(x, y - (i % 2) * 0.05, z));
    const g = rbx(r * 2.3, r * 1.7, r * 1.9, r * 0.72), p = g.getAttribute("position"), nn = g.getAttribute("normal"), a = new Float32Array(p.count * 3); C.set(c); const hot = new THREE.Color("#ffe27a"), e = new THREE.Color(c).multiplyScalar(0.55), o = new THREE.Color(); e.b += 0.03;
    for (let k = 0; k < p.count; k++) { const f = Math.max(0, nn.getZ(k)), yy = Math.abs(p.getY(k)) / (r * 0.85); o.copy(e).lerp(C, Math.min(1, 0.35 + 0.75 * f)).lerp(hot, Math.max(0, 0.55 * f * (1 - yy))); a[k * 3] = o.r; a[k * 3 + 1] = o.g; a[k * 3 + 2] = o.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); b.add(g, MATS.N(side), M);
    for (const s of [-1, 1]) b.rbox(WALL(), r * 1.35, 0.045, r * 1.2, 0.018, MM(M, TRS(0, s * r * 0.88, 0)), "#5a2a7a");
    spots.push({ p: new THREE.Vector3(0, 0, 0.12).applyMatrix4(M), s: 1.15, col: c, kind: "N", side }); }
};

/** THE FULL-POWER LAMPS: a long row of small square lamps along an edge, dark all film long; they all light up in the wave at 772 */
export const bulbs = (b: Bat, mx: M4, x0: number, x1: number, y: number, z: number, step = 0.36) => { const n = Math.round((x1 - x0) / step); for (let i = 0; i < n; i++) b.add(rbx(0.13, 0.085, 0.05, 0.02), MATS.XS(), MM(mx, TRS(x0 + ((i + 0.5) / n) * (x1 - x0), y, z + 0.08)), ["#ffd85a", "#ff6fb0", "#5fe6ff"][i % 3]); };
// ---------------------------------------------------------------- windows
export type WinKind = "shutter" | "arch" | "box" | "bay";
const windowAt = (b: Bat, mx: M4, w: number, h: number, kind: WinKind, seed: number, m: THREE.Material, trim: string, acc: string, dark: boolean) => {
  const a = kind === "arch" ? h * 0.3 : 0, q = Math.floor(hash2(seed, 21) * 6), A = (x: number, y: number, z: number, s: number | C3 = 1) => MM(mx, TRS(x, y, z, 0, 0, 0, s));
  card(b, m, w, h, winUv(dark ? 6 : q), A(0, 0, 0.03), dark ? "#ffe9c0" : ["#ffffff", "#fff0dc", "#ffe6ee"][seed % 3], a); b.add(frameGeo(w, h, 0.085, a, 0.13), WALL(), A(0, 0, 0.01), trim);
  bar(b, w, 0.075, A(0, h * 0.14, 0.07), trim); if (kind !== "arch") bar(b, 0.075, h * 0.36, A(0, h * 0.32, 0.07), trim); b.rbox(WALL(), w + 0.34, 0.11, 0.3, 0.045, A(0, -h / 2 - 0.1, 0.12), trim);
  if (kind === "shutter") for (const s of [-1, 1]) { b.rbox(WALL(), 0.36, h + 0.1, 0.08, 0.04, A(s * (w / 2 + 0.29), 0, 0.05), acc); for (let i = 0; i < 4; i++) b.rbox(WALL(), 0.25, 0.09, 0.05, 0.025, A(s * (w / 2 + 0.29), (i - 1.5) * h * 0.23, 0.095), mulH(acc, 1.45)); }
  if (kind === "bay") { b.rbox(WALL(), w + 0.5, 0.16, 0.44, 0.07, A(0, h / 2 + 0.17, 0.18), acc); }
  if (kind !== "arch" || seed % 2) { b.rbox(WALL(), w + 0.12, 0.2, 0.26, 0.06, A(0, -h / 2 - 0.02, 0.26), mulH(acc, 0.9)); clump(b, A(0, -h / 2 + 0.04, 0.27), w + 0.06, 0.24, 0.12, seed, BLOOM[seed % 3]); }
};

// ---------------------------------------------------------------- one shop: x0..x1 of the house front
const shop = (b: Bat, mx: M4, x0: number, x1: number, k: Shop, seed: number, side: string, col: string, trim: string, awn: [string, string, number], spots: Spot[], lite: boolean) => {
  const A = (x: number, y: number, z: number, ry = 0, s: number | C3 = 1, rx = 0) => MM(mx, TRS(x, y, z, ry, rx, 0, s)), W = WALL(), S = MATS.S(side), cx = (x0 + x1) / 2, w = x1 - x0, y0 = 0.62, y1 = 2.42, h = y1 - y0, D = lite ? 0.55 : 1.25;
  // the room: painted back wall, side walls / floor / ceiling with falling light
  card(b, MATS.SM(side), w, h, shopUv(k, w / 3.6), A(cx, (y0 + y1) / 2, -D)); const lo = { bakery: "#c85a2a", flower: "#1f7a70", toy: "#8a3aa8", cosy: "#4a48b8", lamp: "#a03a78", snack: "#c0482f" }[k], hi = { bakery: "#ffc870", flower: "#a8e8a0", toy: "#ffa8c8", cosy: "#a8c0ff", lamp: "#ffc88a", snack: "#ffd070" }[k];
  for (const s of [0, 1]) { const x = s ? x1 - 0.015 : x0 + 0.015, q: C3[] = [[x, y0, 0], [x, y0, -D], [x, y1, -D], [x, y1, 0]], c = [mulH(lo, 0.55), lo, hi, mulH(hi, 0.7)]; quad(b, S, s ? [...q].reverse() : q, s ? [...c].reverse() : c, mx); }
  quad(b, S, [[x0, y0 + 0.015, 0], [x1, y0 + 0.015, 0], [x1, y0 + 0.015, -D], [x0, y0 + 0.015, -D]], ["#a8582e", "#a8582e", mulH(lo, 0.9), mulH(lo, 0.9)], mx); quad(b, S, [[x0, y1 - 0.015, -D], [x1, y1 - 0.015, -D], [x1, y1 - 0.015, 0], [x0, y1 - 0.015, 0]], [hi, hi, mulH(hi, 0.6), mulH(hi, 0.6)], mx);
  const ln = Math.max(3, Math.round(w / 0.75)); for (let i = 0; i < ln; i++) baked(b, S, rbx(0.36, 0.1, 0.24, 0.045), A(x0 + ((i + 0.5) / ln) * w, y1 - 0.07, -D * 0.5), "#fff4c0", 1.5);
  if (!lite) { baked(b, S, rbx(w - 0.1, 0.16, 0.5, 0.04), A(cx, y0 + 0.08, -0.34), lo, 0.7); baked(b, S, rbx(w - 0.1, 0.05, 0.54, 0.02), A(cx, y0 + 0.18, -0.34), "#ffe2b0", 0.7); goods(b, k, (x, y, z, ry = 0, s = 1) => A(cx + x, y0 + 0.205 + y, -0.32 + z, ry, s), w, seed, S); }
  // the frame + the plinth with raised panels
  b.add(frameGeo(w, h, 0.1, 0, 0.16), W, A(cx, (y0 + y1) / 2, -0.02), trim); const mu = Math.max(1, Math.round(w / 1.25)); for (let i = 1; i < mu; i++) bar(b, 0.095, h, A(x0 + (i / mu) * w, (y0 + y1) / 2, 0.05), trim); bar(b, w, 0.085, A(cx, 2.02, 0.055), trim);
  const pn = Math.max(2, Math.round(w / 0.8)); for (let i = 0; i < pn; i++) b.rbox(W, w / pn - 0.1, 0.3, 0.08, 0.05, A(x0 + ((i + 0.5) / pn) * w, 0.31, 0.03), mulH(col, 1.5)); b.rbox(W, w + 0.3, 0.09, 0.26, 0.04, A(cx, y0 - 0.1, 0.1), trim);
  // the wide picture panel + its lamp shelf
  b.rbox(W, w + 0.16, 0.44, 0.14, 0.09, A(cx, 2.99, 0.05), trim); card(b, MATS.PM(side), w - 0.02, 0.33, panUv(k), A(cx, 2.99, 0.126));
  awning(b, mx, x0 - 0.1, x1 + 0.1, 2.78, 0.86, 0.42, awn[2], awn[0], awn[1], seed, side);
  spots.push({ p: new THREE.Vector3(cx, 0, 0.9).applyMatrix4(mx), s: w, col: hi, kind: "S", side });
};
const door = (b: Bat, mx: M4, x: number, w: number, col: string, trim: string, side: string, seed: number) => {
  const A = (dx: number, y: number, z: number, s: number | C3 = 1) => MM(mx, TRS(x + dx, y, z, 0, 0, 0, s)), W = WALL(), h = 2.3; b.add(frameGeo(w, h, 0.1, 0.36, 0.2), W, A(0, h / 2 + 0.05, -0.02), trim); b.add(new THREE.ShapeGeometry(archShape(w, h, 0.36), 8), W, A(0, h / 2 + 0.05, 0.02), col);
  card(b, MATS[side === "R" ? "R" : "L"](), w - 0.3, 1.2, winUv(seed % 2 ? 0 : 5), A(0, 1.48, 0.06), "#fff0dc", 0.24); b.add(frameGeo(w - 0.3, 1.2, 0.05, 0.24, 0.05), W, A(0, 1.48, 0.04), mulH(col, 1.7)); b.rbox(W, w - 0.3, 0.44, 0.06, 0.05, A(0, 0.48, 0.05), mulH(col, 1.5)); b.rbox(W, w + 0.36, 0.13, 0.5, 0.05, A(0, 0.06, 0.18), trim);
  b.rbox(W, w + 0.34, 0.12, 0.42, 0.05, A(0, 2.62, 0.18), trim); clump(b, A(0, 2.68, 0.16), w + 0.16, 0.26, 0.14, seed + 3, BLOOM[seed % 3]);
};
export type Unit = { t: "shop"; w: number; k: Shop; awn: [string, string, number] } | { t: "door"; w: number };
export type House = { units?: Unit[]; win?: WinKind; roof?: "tile" | "step" | "gable" | "flat"; trim?: string; acc?: string; spots?: Spot[]; lite?: boolean; gap?: number; lanterns?: boolean; shop?: boolean; awn?: string; split?: number; /** the windows (index) that stay dark until 772 */ off?: number[] };
/** A HOUSE FRONT in its own frame (x along the street 0..w, y up, front face z = 0); split = the x where the city's ear side begins */
export const facade = (b: Bat, mx: M4, w: number, h: number, col: string, seed: number, side: "L" | "R", o: House = {}) => {
  const A = (x: number, y: number, z: number, s: number | C3 = 1, rx = 0, ry = 0) => MM(mx, TRS(x, y, z, ry, rx, 0, s)), W = WALL(), B = BRICK(), trim = o.trim ?? P.trim, acc = o.acc ?? "#2aa8b8", spots = o.spots ?? [], gap = o.gap ?? 0.26, sd = (x: number) => (o.split !== undefined ? (x > o.split ? "R" : "L") : side);
  const units: Unit[] = o.shop === false ? [] : o.units ?? [{ t: "shop", w: w - 0.7, k: (["bakery", "flower", "toy", "cosy", "lamp", "snack"] as Shop[])[seed % 6], awn: [o.awn ?? P.awnA, P.awnB, Math.max(6, 2 * Math.round(w / 0.9))] }], sum = units.reduce((s, u) => s + u.w, 0), k = units.length ? (w - gap * (units.length + 1)) / sum : 1;
  // the wall with holes: plinth + piers + the storeys above
  let x = 0; const top = units.length ? 2.5 : 0; if (units.length) { let px = 0; for (const u of units) { const a = px + gap, e = a + u.w * k; b.box(B, px, 0, -1.6, a, 2.5, 0, col, mx); if (u.t === "shop") b.box(B, a, 0, -1.6, e, 0.62, 0, mulH(col, 0.9), mx); else b.box(B, a, 0, -1.6, e, 2.5, 0, col, mx); if (u.t === "shop") b.box(B, a, 2.42, -1.6, e, 2.5, 0, col, mx); px = e; } b.box(B, px, 0, -1.6, w, 2.5, 0, col, mx); }
  b.box(B, 0, top, -1.6, w, h, 0, col, mx);
  units.forEach((u, i) => { const a = x + gap, e = a + u.w * k, s = sd((a + e) / 2); if (u.t === "shop") shop(b, mx, a, e, u.k, seed + i, s, col, trim, u.awn, spots, !!o.lite); else door(b, mx, (a + e) / 2, e - a - 0.1, acc, trim, s, seed + i); x = e; });
  // the storey band + the lantern row on it
  if (units.length) { b.rbox(W, w + 0.12, 0.15, 0.42, 0.06, A(w / 2, 3.44, 0.14), trim); if (o.lanterns !== false) lanterns(b, mx, 0.2, w - 0.2, 3.3, Math.max(3, Math.round(w / 0.86)), spots, sd(w / 2), undefined, 0.36, 0.115); bulbs(b, mx, 0.1, w - 0.1, 3.42, 0.28); }
  b.rbox(W, 0.3, h - 0.1, 0.1, 0.04, A(0.14, h / 2, 0), mulH(col, 1.3)); b.rbox(W, 0.3, h - 0.1, 0.1, 0.04, A(w - 0.14, h / 2, 0), mulH(col, 1.3));
  const kind = o.win ?? "shutter", ww = kind === "arch" ? 0.86 : 0.9, n = Math.max(1, Math.round(w / (kind === "shutter" ? 1.85 : 1.55))), dx = w / n, y00 = units.length ? 4.3 : 1.3;
  for (let y = y00, r = 0; y < h - 0.62; y += 1.85, r++) for (let i = 0; i < n; i++) { const wx = (i + 0.5) * dx, on = o.off ? !o.off.includes(i + r * n) : hash2(seed * 13 + i, r + 3) < 0.8, s = sd(wx); windowAt(b, A(wx, y, 0), ww, 1.05, kind, seed * 3 + i * 5 + r * 2, on ? MATS[s === "R" ? "R" : "L"]() : MATS.X(), trim, acc, !on); if (on) spots.push({ p: new THREE.Vector3(wx, y, 0.3).applyMatrix4(mx), s: 2.3, col: "#ffb050", kind: "W", side: s }); }
  const roof = o.roof ?? "flat";
  if (roof === "tile") { b.add(rbx(w + 0.3, 0.16, 0.5, 0.05), W, A(w / 2, h - 0.52, 0.1), trim); bulbs(b, mx, 0, w, h - 0.52, 0.28); const g = new THREE.BoxGeometry(w + 0.36, 0.62, 0.1); b.add(g, TILE(), A(w / 2, h - 0.2, 0.2, 1, -0.42), "#d8603c"); b.rbox(W, w + 0.4, 0.13, 0.3, 0.06, A(w / 2, h + 0.09, 0.05), "#ff9a6a"); }
  else if (roof === "step") { b.rbox(W, w + 0.22, 0.2, 0.6, 0.08, A(w / 2, h, -0.1), trim); for (const [q, hh] of [[0.72, 0.75], [0.42, 1.4]]) { b.box(B, w * (0.5 - q / 2), h, -1.2, w * (0.5 + q / 2), h + hh, -0.02, col, mx); b.rbox(W, w * q + 0.2, 0.16, 0.5, 0.06, A(w / 2, h + hh, -0.12), trim); } card(b, MATS.X(), 0.9, 0.7, winUv(6), A(w / 2, h + 0.85, 0.01), "#ffe9c0", 0.3); b.add(frameGeo(0.9, 0.7, 0.08, 0.3, 0.1), W, A(w / 2, h + 0.85, 0), trim); }
  else if (roof === "gable") { const s = new THREE.Shape(); s.moveTo(-0.1, 0); s.lineTo(w + 0.1, 0); s.lineTo(w + 0.1, 0.2); s.bezierCurveTo(w * 0.86, 0.3, w * 0.8, 1.3, w * 0.5, 1.35); s.bezierCurveTo(w * 0.2, 1.3, w * 0.14, 0.3, -0.1, 0.2); s.closePath(); b.add(new THREE.ExtrudeGeometry(s, { depth: 0.6, bevelEnabled: false, curveSegments: 14 }), W, A(0, h, -0.56), trim); const s2 = new THREE.Shape(); s2.moveTo(0.3, 0); s2.lineTo(w - 0.3, 0); s2.bezierCurveTo(w * 0.8, 0.3, w * 0.74, 1.1, w * 0.5, 1.13); s2.bezierCurveTo(w * 0.26, 1.1, w * 0.2, 0.3, 0.3, 0); b.add(new THREE.ExtrudeGeometry(s2, { depth: 0.1, bevelEnabled: false, curveSegments: 14 }), B, A(0, h + 0.05, 0.0), mulH(col, 1.25)); const gm = MATS[sd(w / 2) === "R" ? "R" : "L"](); card(b, gm, 0.92, 0.6, winUv(4), A(w / 2, h + 0.55, 0.125), "#fff0dc", 0.24); b.add(frameGeo(0.92, 0.6, 0.08, 0.24, 0.1), W, A(w / 2, h + 0.55, 0.11), trim); b.rbox(W, 0.05, 0.6, 0.05, 0.02, A(w / 2, h + 0.55, 0.15), trim); for (const s of [-1, 1]) for (const [q, y] of [[0.17, 0.42], [0.25, 0.24]]) b.add(starGeo(0.14), MATS.S(sd(w / 2)), A(w / 2 + s * w * q, h + y, 0.12), "#ffd85a"); spots.push({ p: new THREE.Vector3(w / 2, h + 0.5, 0.3).applyMatrix4(mx), s: 2.6, col: "#ffb050", kind: "W", side: sd(w / 2) }); }
  else { b.rbox(W, w + 0.26, 0.26, 0.6, 0.1, A(w / 2, h - 0.02, -0.1), mulH(col, 1.6)); const m = Math.round(w / 0.5); for (let i = 0; i < m; i++) b.rbox(W, 0.24, 0.16, 0.16, 0.05, A(((i + 0.5) / m) * w, h - 0.24, 0.07), trim); bulbs(b, mx, 0, w, h - 0.02, 0.18); }
};
