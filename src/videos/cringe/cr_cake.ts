// OWNER: lead (sets). THE CAKE: a house of four wide square tiers (raspberry, turquoise, lemon). Its front left corner is built of cells; at the crash (story crashAt = seconds since the impact) the cells fly: square chunks with their own layers,
// small cubes, round soft blobs of icing. What stays is a crater with a jagged square rim; the upper tiers lean over. Pure function of the frame: closed-form ballistics, no state. Nothing ever crosses a face (deflect).
import * as THREE from "three";
import { Bat, TRS } from "./cr_bat";
import { cleanMat, flyMat } from "./cr_mat";
import { rbox, merge, tint, sph } from "./cr_pkit";
import { mixH } from "./cr_skit";
import { TIERS, BREAK, CELL, CR_PAL as P, hash2, crashAt, trembleAt, clamp01, smooth, inShot, FPS } from "./story";
import { headScr, headAt, castOn } from "./cr_cast";
import { camB, ndc, fromNdc, CamB } from "./cr_cam";
const SP0 = "#ffc04a", SP1 = "#f3963a", N1 = 230, N2 = 90;
const H0: [number, number, number] = [0.62, 0.62, 0.02], G = 9.2;
/** how high the rim of the crater stands in column (i, k) (m) */
const rimH = (i: number, k: number) => (k === 5 ? 0.6 + 0.09 * (hash2(i, 31) > 0.45 ? 1 : 0) + (i > 4 ? 0.16 : 0) : i === 5 ? 0.3 + 0.24 * Math.floor(2.4 * hash2(k, 7)) : k === 0 ? 0.24 + 0.23 * Math.floor(2.6 * hash2(i, 9)) : 0.1 + 0.1 * Math.floor(2 * hash2(i, k + 3)));
type Bit = { p: [number, number, number]; v: [number, number, number]; r: [number, number, number]; s: number };
const fly = (x: number, y: number, z: number, i: number, boost = 1): Bit => {
  const h = (q: number) => hash2(i, q), dx = x - H0[0] - 0.35, dy = y - H0[1] + 0.4, dz = z - H0[2] + 0.05, l = Math.hypot(dx, dy, dz) || 1, sp = (1.5 + 2.6 * h(1)) * boost;
  return { p: [x, y, z], v: [(dx / l) * sp + (h(2) - 0.55) * 2.2, 1.5 + 3.3 * h(3) + (dy / l) * sp * 0.7, (dz / l) * sp * 0.75 + (h(4) - 0.62) * 1.5], r: [(h(5) - 0.5) * 14, (h(6) - 0.5) * 10, (h(7) - 0.5) * 14], s: 0.66 + 0.4 * h(8) };
};
export class Cake {
  root = new THREE.Group(); private whole = new THREE.Group(); private broken = new THREE.Group(); private up = new THREE.Group(); private ch: THREE.InstancedMesh[] = []; private bl: THREE.InstancedMesh; private bits: Bit[] = []; private blobs: Bit[] = []; private M = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private fill = new THREE.Group(); private v = new THREE.Vector3(); private sc = new THREE.Vector3();
  constructor() {
    const L = cleanMat(), s = new Bat(), w = new Bat(), b = new Bat(), u = new Bat(), [X0, X1, , Y1, Z0, Z1] = TIERS[0], bx = BREAK.x0 + BREAK.nx * CELL, bz = BREAK.z0;
    this.root.add(this.whole, this.broken, this.up);
    // the plate
    s.rbox(L, X1 - X0 + 0.5, 0.09, Z1 - Z0 + 0.36, 0.03, TRS((X0 + X1) / 2 + 0.05, 0.045, (Z0 + Z1) / 2), "#ffd23c", 3);
    // the lowest tier: two standing parts + the corner that will break
    const side = "#17bfc0", top = P.rasp, box = (q: Bat, x0: number, x1: number, z0: number, z1: number) => { q.box(L, x0, 0.08, z0, x1, Y1 - 0.1, z1, side); q.box(L, x0 - (x0 === X0 ? 0.03 : 0), Y1 - 0.13, z0, x1, Y1, z1 + (z1 === Z1 ? 0.03 : 0), top); };
    box(s, bx, X1, Z0, Z1); box(s, X0, bx, Z0, bz); box(w, X0, bx, bz, Z1);
    /** the painted sides: a row of square icing tiles, a lemon line, square rosettes on the edge */
    const deco = (q: Bat, x0: number, x1: number, z: number, y0: number, y1: number, c: string[], st: number, axis: "x" | "z" = "x") => { const n = Math.max(1, Math.round((x1 - x0) / st)); for (let i = 0; i < n; i++) { const m = x0 + ((i + 0.5) * (x1 - x0)) / n, put = (dy: number, sz: number, d: number, col: string) => (axis === "x" ? q.rbox(L, sz, sz, d, 0.012, TRS(m, dy, z), col, 2) : q.rbox(L, d, sz, sz, 0.012, TRS(z, dy, m), col, 2)); put(y0 + 0.3 * (y1 - y0), st * 0.56, 0.05, c[i % 2]); put(y1 - 0.02, st * 0.5, 0.1, i % 2 ? P.lemon : P.turqHi); } };
    deco(s, bx, X1, Z1 + 0.01, 0.1, Y1, [P.raspHi, P.lemon], 0.24); deco(w, X0, bx, Z1 + 0.01, 0.1, Y1, [P.raspHi, P.lemon], 0.24); deco(w, bz, Z1, X0 - 0.01, 0.1, Y1, [P.raspHi, P.lemon], 0.24, "z"); deco(s, Z0, bz, X0 - 0.01, 0.1, Y1, [P.raspHi, P.lemon], 0.24, "z");
    // THE UPPER TIERS (one group: it leans over after the crash)
    TIERS.slice(1).forEach(([x0, x1, y0, y1, z0, z1], i) => { const c = [P.rasp, P.lemon, P.turq][i], t = [P.turq, P.rasp, P.lemon][i], d = [[P.lemon, P.turqHi], [P.rasp, P.turq], [P.raspHi, P.lemon]][i]; u.box(L, x0, y0 - 0.92, z0, x1, y1 - 0.92 - 0.1, z1, c); u.rbox(L, x1 - x0 + 0.08, 0.15, z1 - z0 + 0.08, 0.03, TRS((x0 + x1) / 2, y1 - 0.92 - 0.06, (z0 + z1) / 2), t, 3); deco(u, x0, x1, z1 + 0.02, y0 - 0.92, y1 - 0.92, d, 0.26); deco(u, z0, z1, x0 - 0.02, y0 - 0.92, y1 - 0.92, d, 0.26, "z"); });
    { const [x0, x1, , y1, z0, z1] = TIERS[3]; u.rbox(L, 0.62, 0.42, 0.14, 0.03, TRS((x0 + x1) / 2, y1 - 0.92 + 0.22, (z0 + z1) / 2), P.rasp, 3); u.rbox(L, 0.42, 0.24, 0.16, 0.02, TRS((x0 + x1) / 2, y1 - 0.92 + 0.22, (z0 + z1) / 2), P.lemon, 3); }
    // THE CRATER: layered sponge columns, the inner walls
    const col = (x0: number, x1: number, z0: number, z1: number, h: number, front: boolean, left: boolean) => { const LY = [[0.08, 0.27, SP1], [0.27, 0.33, P.rasp], [0.33, 0.5, SP0], [0.5, 0.56, P.turq], [0.56, 0.9, SP1]] as [number, number, string][]; for (const [a, c, k] of LY) if (a < h) b.box(L, x0, a, z0, x1, Math.min(h, c), z1, k); if (front) b.box(L, x0 - 0.004, 0.08, z1 - 0.012, x1 + 0.004, h - 0.012, z1 + 0.002, side); if (left) b.box(L, x0 - 0.002, 0.08, z0 - 0.004, x0 + 0.012, h - 0.012, z1, side); };
    for (let i = 0; i < BREAK.nx; i++) for (let k = 0; k < BREAK.nz; k++) col(BREAK.x0 + i * CELL, BREAK.x0 + (i + 1) * CELL, BREAK.z0 + k * CELL, BREAK.z0 + (k + 1) * CELL, rimH(i, k), k === 5, i === 0);
    for (let i = 0; i < BREAK.nx; i++) b.rbox(L, 0.13, 0.13, 0.05, 0.012, TRS(BREAK.x0 + (i + 0.5) * CELL, 0.33, Z1 + 0.01), i % 2 ? P.lemon : P.raspHi, 2);
    for (const [a, c, k] of [[0.08, 0.27, SP1], [0.27, 0.33, P.rasp], [0.33, 0.5, SP0], [0.5, 0.56, P.turq], [0.56, 0.79, SP1]] as [number, number, string][]) { b.box(L, bx - 0.006, a, BREAK.z0, bx + 0.004, c, Z1 - 0.004, k); b.box(L, X0 + 0.004, a, bz - 0.004, bx, c, bz + 0.006, k); }
    s.build(this.root, true); w.build(this.whole, true); b.build(this.broken, true); u.build(this.up, true);
    this.up.position.set(TIERS[1][0] + 0.2, 0.92, -1.9); for (const m of this.up.children) { (m as THREE.Mesh).geometry.translate(-this.up.position.x, 0, 1.9); }
    { const q = new Bat(); q.rbox(L, 1.02, 0.12, 0.2, 0.03, TRS(0, 0.68, 0), side, 3); q.rbox(L, 1.05, 0.055, 0.23, 0.025, TRS(0, 0.768, 0), P.rasp, 3); q.build(this.fill, true); this.fill.position.set(1.06, 0, Z1 - 0.02); this.root.add(this.fill); }
    // THE FLYING PIECES
    const slab = (w0: number, y0: number, h: number, c: string) => tint(rbox(w0, h, w0, 0.014, 2).translate(0, y0 + h / 2, 0), c); const cube = (t: string, f: string) => merge([slab(0.2, -0.1, 0.075, SP1), slab(0.203, -0.028, 0.032, f), slab(0.2, 0.0, 0.066, SP0), slab(0.214, 0.06, 0.05, t)].map((g) => g), true);
    this.ch = [cube(P.rasp, P.turq), cube(P.turq, P.rasp), cube(P.lemon, P.rasp)].map((g) => { const m = new THREE.InstancedMesh(g, flyMat(), N1); m.frustumCulled = false; m.castShadow = true; m.receiveShadow = true; this.root.add(m); return m; });
    for (let i = 0; i < BREAK.nx; i++) for (let j = 0; j < BREAK.ny; j++) for (let k = 0; k < BREAK.nz; k++) { const y = (j + 0.5) * BREAK.h; if (y < rimH(i, k)) continue; this.bits.push(fly(BREAK.x0 + (i + 0.5) * CELL, y, BREAK.z0 + (k + 0.5) * CELL, i * 37 + j * 7 + k * 61)); }
    for (let i = 0; i < 130; i++) { const h = (q: number) => hash2(i + 900, q), f = fly(0.55 + 0.9 * h(11), 0.3 + 0.6 * h(12), -0.5 + 0.9 * h(13), i + 900, 1.45); f.s = 0.3 + 0.22 * h(14); this.bits.push(f); }
    for (let i = 0; i < N2; i++) { const h = (q: number) => hash2(i + 400, q), f = fly(0.6 + 0.8 * h(11), 0.4 + 0.5 * h(12), -0.4 + 0.8 * h(13), i + 400, 1.6); f.s = 0.032 + 0.05 * h(14) * h(15); if (f.v[2] > 0.2) f.v[2] *= 0.3; this.blobs.push(f); }
    const pm = new THREE.InstancedMesh(tint(sph(1, 0, 0, 0, 1, 1, 1, 18), "#ffffff"), flyMat(), N2); pm.frustumCulled = false; pm.castShadow = true; for (let i = 0; i < N2; i++) pm.setColorAt(i, new THREE.Color([P.rasp, P.turq, P.lemon, "#ff5a96"][i % 4])); this.root.add(pm); this.bl = pm;
  }
  update(id: number, f: number) {
    const t = crashAt(f), on = t >= 0; this.whole.visible = !on; this.broken.visible = on; this.fill.visible = id === 13 && f < 637; const tr = trembleAt(f), k = on ? smooth(t / 0.24) : 0, wob = on ? Math.exp(-t * 2.2) * Math.sin(t * 13) : 0; this.up.rotation.set(0.03 * k + 0.02 * wob, 0, 0.12 * k + 0.055 * wob + tr); this.whole.rotation.z = 0; this.up.position.y = 0.92 + (on ? 0.1 * Math.sin(Math.PI * clamp01(t / 0.3)) : 0);
    // the faces that nothing may cross
    const B: CamB = camB(id, f), men = on && t < 5 ? inShot(id).filter((w) => castOn(id, f / FPS, w)).map((w) => { const [x, y, r] = headScr(id, f / FPS, w); return { x: x / 720 - 1, y: 1 - y / 1280, r: (r * 1.42) / 720, d: ndc(B, headAt(id, f / FPS, w))[2] }; }).filter((h) => isFinite(h.x)) : [];
    const n = [0, 0, 0], put = (m: THREE.InstancedMesh, i: number, q: Bit, r0: number, blob: boolean) => {
      // the time it lies on the ground (or on the long table) from then on
      const th = (q.v[1] + Math.sqrt(q.v[1] * q.v[1] + 2 * G * Math.max(0, q.p[1] - r0))) / G, u = Math.min(t, th), land = t >= th; let x = q.p[0] + q.v[0] * u, y = q.p[1] + q.v[1] * u - 0.5 * G * u * u, z = q.p[2] + q.v[2] * u; const inCake = x > 0.5 && z < 0.55 && y < 0.95; if (id === 14 && f >= 677 && f < 704 && (z < -1.1 || z > 0.35) && !land) return false; if (land && (inCake || (z > 0.3 && z < 1 && x < 0.6))) return false; if (y < 0.72 && z > 0.3 && z < 1.0 && x < 0.55) return false;
      let g = blob ? 1 : smooth(t / 0.05); for (const h of men) { const [a, b, d] = ndc(B, [x, y, z]); if (d > h.d - 0.02) continue; const dx = a - h.x, dy = (b - h.y) * (16 / 9), l = Math.hypot(dx, dy) || 1e-4, R = h.r + 0.5 * (blob ? q.s : 0.16 * q.s) / (d * B.th * 0.5625), l2 = Math.pow(Math.pow(l, 5) + Math.pow(R, 5), 0.2), c = l2 / l; if (l2 - l > 0.002) { const W = fromNdc(B, h.x + dx * c, h.y + (dy * c) / (16 / 9), d); [x, y, z] = W; } }
      // the drawn people are flat cards: a piece near their plane goes clearly behind it (or before it), along the line of sight
      for (const h of men) { const [a, b, d] = ndc(B, [x, y, z]), dl = d - h.d, dx = (a - h.x) / (1.55 * h.r), dy0 = ((h.y - b) * (16 / 9)) / h.r, dy = dy0 < 0 ? dy0 / 1.2 : Math.max(0, dy0 - 4.2) / 1.2, w = 1 - smooth((Math.hypot(dx, dy) - 1) / 0.5); if (w <= 0 || Math.abs(dl) > 0.6) continue; const e = 0.34 * Math.exp(-Math.abs(dl) / 0.2) * w * (dl > -0.05 ? 1 : -0.7), q0 = fromNdc(B, a, b, d + e); [x, y, z] = q0; }
      if (blob) { const st = land ? 0.4 : 1; this.q.identity(); this.sc.set(q.s * (land ? 1.3 : 1), q.s * st * 0.86, q.s * (land ? 1.3 : 1)); } else { const a = Math.min(u, 0.42) + Math.max(0, u - 0.42) * 0.7; if (land) this.e.set(0, q.r[1] * a, 0); else this.e.set(q.r[0] * a, q.r[1] * a, q.r[2] * a); this.q.setFromEuler(this.e); this.sc.setScalar(q.s * g); }
      this.M.compose(this.v.set(x, y, z), this.q, this.sc); m.setMatrixAt(i, this.M); return true;
    };
    if (on) this.bits.forEach((q, i) => { const v = i % 3; if (put(this.ch[v], n[v], q, 0.1 * q.s, false)) n[v]++; }); this.ch.forEach((m, v) => { m.count = n[v]; m.visible = n[v] > 0; m.instanceMatrix.needsUpdate = true; });
    const z0 = new THREE.Matrix4().makeScale(0, 0, 0); if (on) this.blobs.forEach((q, i) => { if (!put(this.bl, i, q, q.s * 0.4, true)) this.bl.setMatrixAt(i, z0); }); this.bl.visible = on && !(id === 14 && f >= 677 && f < 704); this.bl.instanceMatrix.needsUpdate = true; void mixH;
  }
}
