// OWNER: agent a (sets). "Ears" set-building kit (copied from brainfuel sets_kit / sets_dmkit / sets_mat / sets_layout, prefixed for this
// short): merged vertex-colour batches (Bat), tessellated surfaces with holes + baked AO (surf), cached two-tone world materials (hm / hp /
// rimMat), leaf geometry, canvas painting helpers, THE WATERMARK corner guard (cornerGuard) + the camera clearance test (inWatermarkOf).
// Deterministic; no text, no logos.
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { rng } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { SHOTS, camAt } from "./story";

export const V3 = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export type C3 = [number, number, number];

// ============================================================ geometry helpers (vertex colours, merged batches)
const WHITE = new THREE.Color(1, 1, 1);
export const clean = (g: THREE.BufferGeometry, col?: THREE.Color) => {
  const s = g.index ? g.toNonIndexed() : g;
  const out = new THREE.BufferGeometry();
  for (const k of ["position", "normal", "uv"]) {
    const a = s.getAttribute(k);
    if (a) out.setAttribute(k, new THREE.Float32BufferAttribute(Array.from(a.array as ArrayLike<number>).slice(0, a.count * a.itemSize), a.itemSize));
  }
  if (!out.getAttribute("normal")) out.computeVertexNormals();
  const n = out.getAttribute("position").count;
  if (!out.getAttribute("uv")) out.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(n * 2), 2));
  const sc = s.getAttribute("color");
  if (sc && !col) { out.setAttribute("color", new THREE.Float32BufferAttribute(Array.from(sc.array as ArrayLike<number>).slice(0, n * 3), 3)); return out; }
  const c = col ?? WHITE, ca = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { ca[i * 3] = c.r; ca[i * 3 + 1] = c.g; ca[i * 3 + 2] = c.b; }
  out.setAttribute("color", new THREE.Float32BufferAttribute(ca, 3));
  return out;
};
export const TRS = (x: number, y: number, z: number, ry = 0, rx = 0, rz = 0, s: number | C3 = 1) => {
  const sc = typeof s === "number" ? V3(s, s, s) : V3(...s);
  return new THREE.Matrix4().compose(V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")), sc);
};
/** parent * child */
export const MM = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
const C = (h?: string) => (h ? new THREE.Color(h) : undefined);
export const boxM = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) => {
  const g = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
  const p = g.getAttribute("position") as THREE.BufferAttribute, n = g.getAttribute("normal") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2;
  for (let i = 0; i < p.count; i++) {
    const X = p.getX(i) + cx, Y = p.getY(i) + cy, Z = p.getZ(i) + cz, ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i));
    if (ay > 0.5) uv.setXY(i, X, -Z); else if (ax > 0.5) uv.setXY(i, Z, Y); else uv.setXY(i, X, Y);
  }
  g.translate(cx, cy, cz);
  return g;
};
export class Bat {
  m = new Map<THREE.Material, THREE.BufferGeometry[]>();
  add(g: THREE.BufferGeometry, mat: THREE.Material, mx?: THREE.Matrix4, col?: string) {
    const c = clean(g, C(col)); if (mx) c.applyMatrix4(mx);
    const l = this.m.get(mat); if (l) l.push(c); else this.m.set(mat, [c]);
  }
  box(mat: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, col?: string, mx?: THREE.Matrix4) {
    this.add(boxM(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1), Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1)), mat, mx, col);
  }
  rbox(mat: THREE.Material, w: number, h: number, d: number, rad: number, mx: THREE.Matrix4, col?: string, seg = 2) { this.add(new RoundedBoxGeometry(w, h, d, seg, Math.min(rad, w / 2 - 1e-3, h / 2 - 1e-3, d / 2 - 1e-3)), mat, mx, col); }
  cyl(mat: THREE.Material, r0: number, r1: number, h: number, seg: number, mx: THREE.Matrix4, col?: string, open = false) { this.add(new THREE.CylinderGeometry(r0, r1, h, seg, 1, open), mat, mx, col); }
  lathe(mat: THREE.Material, pts: [number, number][], mx: THREE.Matrix4, seg = 24, col?: string) { this.add(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg), mat, mx, col); }
  sph(mat: THREE.Material, mx: THREE.Matrix4, seg = 12, col?: string) { this.add(new THREE.SphereGeometry(1, seg, Math.max(6, seg >> 1)), mat, mx, col); }
  rod(mat: THREE.Material, a: THREE.Vector3, b: THREE.Vector3, r: number, seg = 8, col?: string, r1?: number) {
    const d = b.clone().sub(a), L = d.length();
    const m = new THREE.Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), d.normalize()), V3(1, 1, 1));
    this.add(new THREE.CylinderGeometry(r1 ?? r, r, L, seg, 1, false), mat, m, col);
  }
  tube(mat: THREE.Material, pts: THREE.Vector3[], r: number, seg = 40, col?: string, rs = 8) { this.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), seg, r, rs, false), mat, undefined, col); }
  torus(mat: THREE.Material, R: number, r: number, mx: THREE.Matrix4, col?: string, arc = Math.PI * 2, rs = 10) { this.add(new THREE.TorusGeometry(R, r, rs, 48, arc), mat, mx, col); }
  plane(mat: THREE.Material, w: number, h: number, mx: THREE.Matrix4, col?: string) { this.add(new THREE.PlaneGeometry(w, h), mat, mx, col); }
  build(parent: THREE.Object3D, cast = false, layer = -1) {
    const out: THREE.Mesh[] = [];
    for (const [mat, list] of this.m) {
      const mesh = new THREE.Mesh(mergeGeometries(list, false), mat);
      mesh.matrixAutoUpdate = false; mesh.updateMatrix(); mesh.frustumCulled = false; mesh.receiveShadow = true; mesh.castShadow = cast;
      if (layer >= 0) mesh.layers.set(layer);
      parent.add(mesh); out.push(mesh);
    }
    this.m.clear();
    return out;
  }
}
/** a horizontal plane x0..x1, z0..z1 at y (uv in metres) with optional height bumps */
export const flat = (x0: number, z0: number, x1: number, z1: number, y: number, sx = 1, sz = 1, h?: (x: number, z: number) => number) => {
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0, sx, sz); g.rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2);
  const p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    if (h) p.setY(i, y + h(x, z));
    uv.setXY(i, x, -z);
  }
  if (h) g.computeVertexNormals();
  return g;
};
/** a vertical wall at z = z0 from x0..x1, y0..y1 minus rect holes [xa, xb, ya, yb]; uv in metres */
export const wallZ = (x0: number, x1: number, y0: number, y1: number, z0: number, holes: number[][] = []) => {
  const xs = [x0, x1, ...holes.flatMap((h) => [h[0], h[1]])].filter((x) => x >= x0 && x <= x1).sort((a, b) => a - b);
  const pos: number[] = [], uv: number[] = [], ys = holes.flatMap((h) => [h[2], h[3]]).filter((y) => y > y0 && y < y1).sort((p, q) => p - q);
  for (let i = 0; i < xs.length - 1; i++) {
    const a = xs[i], b = xs[i + 1]; if (b - a < 1e-4) continue;
    const mid = (a + b) / 2, cut = holes.filter((h) => mid > h[0] && mid < h[1]).map((h) => [h[2], h[3]]).sort((p, q) => p[0] - q[0]);
    let y = y0;
    // (shower QA C#18) every strip is cut at EVERY hole's y edges, so neighbouring strips share their vertices: a T-junction
    // left pinholes along the hole's edge column, which the ink pass drew as a column of black specks on the tiles
    const seg0 = (ya: number, yb: number) => { if (yb - ya < 1e-4) return; for (const [x, yy] of [[a, ya], [b, ya], [b, yb], [a, ya], [b, yb], [a, yb]]) { pos.push(x, yy, z0); uv.push(x, yy); } };
    const seg = (ya: number, yb: number) => { let c = ya; for (const k of ys) if (k > c + 1e-4 && k < yb - 1e-4) { seg0(c, k); c = k; } seg0(c, yb); };
    for (const [ha, hb] of cut) { seg(y, Math.min(y1, Math.max(y, ha))); y = Math.max(y, hb); }
    seg(y, y1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.computeVertexNormals();
  return g;
};
/** a side wall at x = x0 running along z (z0..z1); uv (z, y) in metres; holes [za, zb, ya, yb] */
export const wallX = (x0: number, z0: number, z1: number, y0: number, y1: number, holes: number[][] = []) => {
  const g = wallZ(z0, z1, y0, y1, 0, holes), p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const a = p.getX(i); p.setXYZ(i, x0, p.getY(i), a); }
  g.computeVertexNormals();
  return g;
};
/** a lumpy blob: a sphere (or upper half) with seeded bumps */
export const lump = (rx: number, ry: number, rz: number, seed: number, amp = 0.12, seg = 16, half = true) => {
  const g = new THREE.SphereGeometry(1, seg, Math.max(6, seg >> 1), 0, Math.PI * 2, 0, half ? Math.PI / 2 : Math.PI), p = g.getAttribute("position") as THREE.BufferAttribute, r = rng(seed);
  const a = [r() * 6, r() * 6, r() * 6], f = [2 + r() * 2, 2 + r() * 2, 3 + r() * 2];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const k = 1 + amp * (Math.sin(x * f[0] + a[0]) * Math.sin(z * f[1] + a[1]) + 0.5 * Math.sin((x + z + y) * f[2] + a[2])) * (half ? Math.min(1, y * 3 + 0.2) : 1);
    p.setXYZ(i, x * rx * k, y * ry * k, z * rz * k);
  }
  g.computeVertexNormals();
  return g;
};
/** a flat ribbon along a polyline in xz at height y (width w), uv (u across in m, v along in m); vertex colour edge darkening */
export const ribbon = (pts: THREE.Vector2[], w: number, y: number, edge = 0, edgeK = 0.8) => {
  const pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const across = edge > 0 ? [-w / 2, -w / 2 + edge, w / 2 - edge, w / 2] : [-w / 2, w / 2];
  let L = 0;
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const tx = b.x - a.x, tz = b.y - a.y, tl = Math.hypot(tx, tz) || 1, nx = -tz / tl, nz = tx / tl;
    if (i > 0) L += pts[i].distanceTo(pts[i - 1]);
    for (const u of across) {
      pos.push(pts[i].x + nx * u, y, pts[i].y + nz * u); uv.push(u, L);
      const k = Math.abs(u) > w / 2 - 1e-4 && edge > 0 ? edgeK : 1; col.push(k, k, k);
    }
  }
  const n = across.length;
  for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < n - 1; j++) {
    const a = i * n + j, b = a + 1, c = a + n, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};

// ============================================================ canvas painting helpers
export type G = CanvasRenderingContext2D;
export const FONT = "'DejaVu Sans', 'Liberation Sans', sans-serif";
export const otxt = (g: G, s: string, x: number, y: number, px: number, col: string, ink: string, lw: number) => {
  g.font = `bold ${Math.round(px)}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.strokeStyle = ink; g.lineWidth = lw; g.strokeText(s, x, y); g.fillStyle = col; g.fillText(s, x, y);
};
export const noise = (g: G, x0: number, y0: number, w: number, h: number, r: () => number, n: number, a: number) => {
  for (let i = 0; i < n; i++) { g.fillStyle = r() < 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`; g.fillRect(x0 + r() * w, y0 + r() * h, 1 + r() * 2.5, 1 + r() * 2.5); }
};
/** a soft radial blot, wrapped so the tile stays seamless */
export const blot = (g: G, x: number, y: number, s: number, rgb: string, a: number, W2: number, H: number) => {
  for (const ox of [-W2, 0, W2]) for (const oy of [-H, 0, H]) {
    if (x + ox + s < 0 || x + ox - s > W2 || y + oy + s < 0 || y + oy - s > H) continue;
    const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, s);
    gr.addColorStop(0, `rgba(${rgb},${a})`); gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr; g.fillRect(x + ox - s, y + oy - s, 2 * s, 2 * s);
  }
};
export const rrect = (g: G, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
export const star = (g: G, x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => { g.beginPath(); for (let k = 0; k < n * 2; k++) { const a = (k / (n * 2)) * Math.PI * 2 + rot, rr = k % 2 ? r : R; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); };
/** an ellipse outline (ccw) in (u, v), centre (cu, cv), half sizes (a, b) */
export const ellPts = (cu: number, cv: number, a: number, b: number, seg = 40) => Array.from({ length: seg }, (_, i) => { const t = (i / seg) * Math.PI * 2; return new THREE.Vector2(cu + Math.cos(t) * a, cv + Math.sin(t) * b); });
/** a wall in the (u, v) plane with holes (outlines, ccw); uv = (u, v) metres; mapped by toW */
export const shapeWall = (outline: THREE.Vector2[], holes: THREE.Vector2[][], toW: (u: number, v: number) => THREE.Vector3) => {
  const sh = new THREE.Shape(outline);
  for (const h of holes) sh.holes.push(new THREE.Path([...h].reverse()));
  const g = new THREE.ShapeGeometry(sh, 24), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i), w = toW(u, v); uv.setXY(i, u, v); p.setXYZ(i, w.x, w.y, w.z); }
  g.computeVertexNormals();
  return g;
};
export const rectPts = (u0: number, u1: number, v0: number, v1: number) => [new THREE.Vector2(u0, v0), new THREE.Vector2(u1, v0), new THREE.Vector2(u1, v1), new THREE.Vector2(u0, v1)];
/** a band between two closed outlines (same point count) at two depths: a bevelled reveal / funnel */
export const funnel = (a: THREE.Vector2[], b: THREE.Vector2[], da: number, db: number, toW: (u: number, v: number, d: number) => THREE.Vector3) => {
  const pos: number[] = [], uv: number[] = [], n = a.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, A0 = toW(a[i].x, a[i].y, da), B0 = toW(a[j].x, a[j].y, da), A1 = toW(b[i].x, b[i].y, db), B1 = toW(b[j].x, b[j].y, db);
    for (const [P, U, V] of [[A0, i, 0], [B0, i + 1, 0], [B1, i + 1, 1], [A0, i, 0], [B1, i + 1, 1], [A1, i, 1]] as [THREE.Vector3, number, number][]) { pos.push(P.x, P.y, P.z); uv.push(U / n, V * 0.1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.computeVertexNormals();
  return g;
};
/** a surface swept along z from a cross-section profile [x, y][] (z0..z1, nz segments); uv = (z, arc length) metres */
export const sweepZ = (prof: [number, number][], z0: number, z1: number, nz = 1) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], n = prof.length;
  const s: number[] = [0];
  for (let i = 1; i < n; i++) s.push(s[i - 1] + Math.hypot(prof[i][0] - prof[i - 1][0], prof[i][1] - prof[i - 1][1]));
  for (let k = 0; k <= nz; k++) { const z = z0 + ((z1 - z0) * k) / nz; for (let i = 0; i < n; i++) { pos.push(prof[i][0], prof[i][1], z); uv.push(z, s[i]); } }
  for (let k = 0; k < nz; k++) for (let i = 0; i < n - 1; i++) { const a = k * n + i, b = a + 1, c = a + n, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a wavy curtain (folds along x), x0..x1, y0..y1 at depth z, fold amplitude a; vertex colours darken the troughs */
export const curtain = (x0: number, x1: number, y0: number, y1: number, z: number, a: number, k: number, seed: number) => {
  const nx = Math.max(24, Math.round((x1 - x0) * 30)), g = new THREE.PlaneGeometry(x1 - x0, y1 - y0, nx, 6);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0);
  const p = g.getAttribute("position") as THREE.BufferAttribute, col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), ph = x * k + seed + 0.6 * Math.sin(x * k * 0.37 + seed), s = Math.sin(ph);
    p.setZ(i, z + a * s * (0.85 + 0.15 * Math.sin(y * 1.3 + seed)));
    const c = 0.62 + 0.38 * (0.5 + 0.5 * s);
    col[i * 3] = c; col[i * 3 + 1] = c; col[i * 3 + 2] = c;
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
};

export type Hole = [number, number, number, number];   // [ua, ub, va, vb]
const lines = (a: number, b: number, step: number, extra: number[]) => {
  const n = Math.max(1, Math.ceil((b - a) / step)), out: number[] = [];
  for (let i = 0; i <= n; i++) out.push(a + ((b - a) * i) / n);
  for (const e of extra) if (e > a + 1e-4 && e < b - 1e-4) out.push(e);
  out.sort((p, q) => p - q);
  return out.filter((v, i) => i === 0 || v - out[i - 1] > 1e-4);
};
/** a surface o + U u + V v (U, V unit; the face normal = U x V), u0..u1 x v0..v1 minus rect holes; vertex colour col(p) (p = local point);
 *  disp(u, v) = offset along the normal (smooth normals) */
export const surf = (o: THREE.Vector3, U: THREE.Vector3, V: THREE.Vector3, u0: number, u1: number, v0: number, v1: number, holes: Hole[], step: number,
  col: (p: THREE.Vector3) => THREE.Color, disp?: (u: number, v: number) => number) => {
  const us = lines(u0, u1, step, holes.flatMap((h) => [h[0], h[1]])), vs = lines(v0, v1, step, holes.flatMap((h) => [h[2], h[3]]));
  const N = new THREE.Vector3().crossVectors(U, V).normalize(), nu = us.length, pos: number[] = [], uv: number[] = [], cl: number[] = [], idx: number[] = [];
  const p = new THREE.Vector3();
  for (let j = 0; j < vs.length; j++) for (let i = 0; i < nu; i++) {
    const u = us[i], v = vs[j], d = disp ? disp(u, v) : 0;
    p.copy(o).addScaledVector(U, u).addScaledVector(V, v).addScaledVector(N, d);
    pos.push(p.x, p.y, p.z); uv.push(u, v);
    const c = col(p); cl.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < vs.length - 1; j++) for (let i = 0; i < nu - 1; i++) {
    const um = (us[i] + us[i + 1]) / 2, vm = (vs[j] + vs[j + 1]) / 2;
    if (holes.some((h) => um > h[0] && um < h[1] && vm > h[2] && vm < h[3])) continue;
    const a = j * nu + i, b = a + 1, c = a + nu + 1, e = a + nu;
    idx.push(a, b, c, a, c, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a round tube following an ellipse (half sizes a, b) in the XY plane, centred on 0, tube radius r */
export const ellRing = (a: number, b: number, r: number, seg = 64, rs = 12) => {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i < seg; i++) { const t = (i / seg) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(t) * a, Math.sin(t) * b, 0)); }
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), seg, r, rs, true);
};

/** THE WATERMARK GUARD in screen space: a material (self-lit or two-tone) that fades toward black (k) / transparent (alpha) inside the
 *  top-left watermark corner of the frame (x < ~600, y < ~500 of 1440 x 2560, soft edges), whatever the camera: a bright window view, a
 *  lit window tunnel or a painted sun never shows in the corner (chains any earlier onBeforeCompile, e.g. twoTone) */
export const cornerGuard = <M extends THREE.Material>(m: M, k = 0.85, alpha = false): M => {
  const prev = m.onBeforeCompile.bind(m), prevKey = m.customProgramCacheKey.bind(m);
  m.onBeforeCompile = (sh, r) => {
    prev(sh, r);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec4 vCg;")
      .replace("#include <project_vertex>", "#include <project_vertex>\nvCg = gl_Position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vCg;")
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>
{ vec2 n = vCg.xy / vCg.w; float cg = (1.0 - smoothstep(-0.34, 0.02, n.x)) * smoothstep(0.42, 0.74, n.y);
  ${alpha ? "gl_FragColor.a *= 1.0 - cg;" : `gl_FragColor.rgb *= 1.0 - ${k.toFixed(3)} * cg;`} }`);
  };
  m.customProgramCacheKey = () => prevKey() + "_dmCg" + k + alpha;
  return m;
};

// ---------------------------------------------------------------- noise
const vh = (x: number, z: number) => { const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453; return s - Math.floor(s); };
/** smooth value noise 0..1 */
export const vn = (x: number, z: number) => {
  const xi = Math.floor(x), zi = Math.floor(z), fx = x - xi, fz = z - zi, ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = vh(xi, zi), b = vh(xi + 1, zi), c = vh(xi, zi + 1), d = vh(xi + 1, zi + 1);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
};
export const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

// ---------------------------------------------------------------- materials
const MC = new Map<string, THREE.Material>();
/** a cached two-tone Lambert */
export const hm = (key: string, o: THREE.MeshLambertMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(o)); MC.set(key, m); }
  return m;
};
/** a cached two-tone Phong (glossy: the specular is kept, masked by the sun's shadow) */
export const hp = (key: string, o: THREE.MeshPhongMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshPhongMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshPhongMaterial({ shininess: 40, specular: "#ffffff", ...o })); MC.set(key, m); }
  return m;
};
/** a two-tone material + a BACKLIGHT RIM (fresnel edge x how much the sun sits behind the surface, as seen from the lens) +
 *  a soft TRANSLUCENCY (a leaf lit from behind glows yellow-green on its shaded face). rim / trans in linear units. */
export const rimMat = (key: string, o: THREE.MeshPhongMaterialParameters & { rim?: number; trans?: number; rimCol?: string; transCol?: string } = {}) => {
  let m = MC.get(key) as THREE.MeshPhongMaterial | undefined;
  if (m) return m;
  const { rim = 1.2, trans = 0.35, rimCol = "#ffb066", transCol = "#c8ff60", ...p } = o;
  m = twoTone(new THREE.MeshPhongMaterial({ shininess: 30, specular: "#000000", ...p }));
  const base = m.onBeforeCompile, rc = new THREE.Color(rimCol), tc = new THREE.Color(transCol);
  m.onBeforeCompile = (sh, r) => {
    base.call(m, sh, r);
    sh.uniforms.uRimC = { value: new THREE.Vector3(rc.r * rim, rc.g * rim, rc.b * rim) };
    sh.uniforms.uTrC = { value: new THREE.Vector3(tc.r * trans, tc.g * trans, tc.b * trans) };
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform vec3 uRimC; uniform vec3 uTrC;")
      .replace("#include <aomap_fragment>", `#if NUM_DIR_LIGHTS > 0
{
  vec3 sV = directionalLights[ 0 ].direction;
  float back = clamp( dot( -geometryViewDir, sV ), 0.0, 1.0 );                  // 1 = the sun right behind the surface
  float fr = pow( 1.0 - clamp( abs( dot( geometryNormal, geometryViewDir ) ), 0.0, 1.0 ), 2.6 );
  float vis = max( sunVis, 0.3 );
  reflectedLight.directDiffuse += uRimC * fr * smoothstep( 0.05, 0.75, back ) * vis;
  reflectedLight.directDiffuse += diffuseColor.rgb * uTrC * smoothstep( 0.0, 0.9, back ) * clamp( dot( -geometryNormal, sV ) * 0.5 + 0.5, 0.0, 1.0 ) * vis;
}
#endif
#include <aomap_fragment>`);
  };
  m.customProgramCacheKey = () => `chRim_${rim}_${trans}_${rimCol}_${transCol}`;
  MC.set(key, m);
  return m;
};
/** a cached unlit (self-lit) material */
export const um = (key: string, o: THREE.MeshBasicMaterialParameters = {}) => {
  let m = MC.get(key) as THREE.MeshBasicMaterial | undefined;
  if (!m) { m = new THREE.MeshBasicMaterial(o); MC.set(key, m); }
  return m;
};
export const rep2 = (t: THREE.Texture, x = 1, y = 1) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(x, y); c.needsUpdate = true; return c; };

// ---------------------------------------------------------------- geometry
/** a height-field grid over x / z sample lists (vertex colours from col(x, z, y)), uv in metres / uvS */
export const heightGrid = (xs: number[], zs: number[], h: (x: number, z: number) => number, col: (x: number, z: number, y: number, c: THREE.Color) => void, uvS = 4) => {
  const nx = xs.length, nz = zs.length, pos = new Float32Array(nx * nz * 3), cl = new Float32Array(nx * nz * 3), uv = new Float32Array(nx * nz * 2), c = new THREE.Color();
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
    const x = xs[i], z = zs[j], y = h(x, z), k = j * nx + i;
    pos.set([x, y, z], k * 3); uv.set([x / uvS, -z / uvS], k * 2);
    col(x, z, y, c); cl.set([c.r, c.g, c.b], k * 3);
  }
  const idx: number[] = [];
  for (let j = 0; j < nz - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, d = a + nx, e = d + 1; idx.push(a, b, d, b, e, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(cl, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a range with fine steps near 0 growing geometrically out to +-max */
export const spread = (fine: number, step: number, max: number, grow = 1.12, cap = 200) => {
  const a: number[] = [];
  for (let x = -fine; x <= fine + 1e-6; x += step) a.push(x);
  let x = fine, s = step;
  while (x < max) { s = Math.min(cap, s * grow); x += s; a.push(x); a.unshift(-x); }
  return a;
};
/** a flat leaf blade (an elongated pointed ellipse, slightly cupped + arched) in the xy plane, tip at +y, length L, width W */
export const leafGeo = (L: number, W: number, seg = 8, cup = 0.18, arch = 0.12, notches = 0) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) {
    const v = i / seg, w = W * 0.5 * Math.pow(Math.sin(Math.PI * Math.min(1, v * 1.04)), 0.8) * (1 - 0.15 * v);
    const y = v * L, zA = -arch * L * Math.sin(Math.PI * v) * 0.5 - arch * L * v * v;
    for (const s of [-1, 0, 1]) {
      let ww = w;
      if (notches && s !== 0 && i > 0 && i < seg && i % 2 === 0) ww *= 0.55;
      pos.push(s * ww, y, zA + (s === 0 ? 0 : cup * W * 0.5)); uv.push(0.5 + s * 0.5, v);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j, b = a + 1, c = a + 3, d = c + 1; idx.push(a, c, b, b, c, d); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** orient: a matrix that puts a leaf (xy plane, tip +y) at p, pointing along dir, its face turned toward `face` */
export const leafAt = (p: THREE.Vector3, dir: THREE.Vector3, face: THREE.Vector3, s = 1) => {
  const y = dir.clone().normalize(), z0 = face.clone().sub(y.clone().multiplyScalar(face.dot(y)));
  const z = z0.lengthSq() < 1e-6 ? new THREE.Vector3(0, 0, 1) : z0.normalize(), x = new THREE.Vector3().crossVectors(y, z);
  return new THREE.Matrix4().makeBasis(x.multiplyScalar(s), y.multiplyScalar(s), z.multiplyScalar(s)).setPosition(p);
};

// ---------------- camera clearance tests for SET DRESSING (built from the story cameras, so they follow the cam pass) ----------------
type CS = { p: THREE.Vector3; f: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3; tv: number; th: number };
const camSamples = (ids: number[], step = 4, still = false): CS[] => {
  const out: CS[] = [];
  for (const id of ids) {
    const s = SHOTS[id - 1];
    for (let f = s.a; f <= s.b; f += step) {
      const c = camAt(id, Math.min(f, s.b - 0.01)), p = new THREE.Vector3(...c.pos), fw = new THREE.Vector3(...c.look).sub(p).normalize();
      if (still) { const n = camAt(id, Math.min(f + 1, s.b - 0.01)); if (Math.hypot(n.pos[0] - c.pos[0], n.pos[1] - c.pos[1], n.pos[2] - c.pos[2]) > 0.002) continue; }
      const r0 = new THREE.Vector3().crossVectors(fw, new THREE.Vector3(0, 1, 0)).normalize(), u0 = new THREE.Vector3().crossVectors(r0, fw);
      // the camera roll (camAt.roll: only the kicks in this short): the screen's right / up turn with it
      const cr = Math.cos(c.roll), sr = Math.sin(c.roll);
      const r = r0.clone().multiplyScalar(cr).addScaledVector(u0, sr), u = u0.clone().multiplyScalar(cr).addScaledVector(r0, -sr);
      const tv = Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
      out.push({ p, f: fw, r, u, tv, th: tv * (1440 / 2560) });
    }
  }
  return out;
};
const WCAMS = new Map<string, CS[]>();
/** (still = true: only the frames where the camera holds still: a glide sweeps every wall through the corner) true when a sphere (WORLD
 *  centre c, radius rad) would show inside THE WATERMARK CORNER (x < 560, y 190-300 of 1440 x 2560, with a margin) of any camera of the shots
 *  `ids`: dressing there is dropped (QA: the corner stays plain wall / ceiling) */
export const inWatermarkOf = (ids: number[], c: THREE.Vector3, rad: number, still = false, hidden?: (cam: THREE.Vector3) => boolean) => {
  const key = ids.join(",") + (still ? "s" : "");
  let cams = WCAMS.get(key);
  if (!cams) { cams = camSamples(ids, 3, still); WCAMS.set(key, cams); }
  const d = new THREE.Vector3();
  for (const C of cams) {
    if (hidden && hidden(C.p)) continue;
    d.copy(c).sub(C.p);
    const z = d.dot(C.f);
    if (z < 0.3) continue;
    const x = d.dot(C.r) / (z * C.th), y = d.dot(C.u) / (z * C.tv), rx = rad / (z * C.th), ry = rad / (z * C.tv);
    if (x - rx < -0.17 && y + ry > 0.66 && y - ry < 0.94) return true;
  }
  return false;
};

/** a rounded-rect THREE.Shape centred on (cx, cy) */
export const rrShape0 = (w: number, h: number, r: number, cx = 0, cy = 0) => {
  const s = new THREE.Shape(), x = cx - w / 2, y = cy - h / 2, k = Math.min(r, w / 2, h / 2);
  s.moveTo(x + k, y); s.lineTo(x + w - k, y); s.quadraticCurveTo(x + w, y, x + w, y + k); s.lineTo(x + w, y + h - k); s.quadraticCurveTo(x + w, y + h, x + w - k, y + h);
  s.lineTo(x + k, y + h); s.quadraticCurveTo(x, y + h, x, y + h - k); s.lineTo(x, y + k); s.quadraticCurveTo(x, y, x + k, y); return s;
};
