// OWNER: fx. THE SOUND: flat square plates, instanced, always facing the lens, each with its own clean ink edge. Square rings (a voice), streams (noise), neat rows (the bird), one wall (the orca). Pure functions of (id, f) off story.WAVES + the events.
import * as THREE from "three";
import { canvasTex } from "./so_pkit";
import { headScr } from "./so_cast";
import { NOINK } from "../bridge/ink";
import { V3, WAVES, hash2, smooth, clamp01, at, EARS, CITY, SEA, BEAT, NOTES, stormAt, cityAt, boatAt, orcaAt, shotAt, placeOf } from "./story";
export type Pl = { p: V3; s: number; c: string; r: number };
const N = 420, NOISE = ["#ff5a5a", "#ff9a2a", "#ffe04a", "#ff5a9a"], NIGHT = ["#ff5a7a", "#ff9a3a", "#ffd84a", "#8a6aff"];
export const platesAt = (id: number, f: number): Pl[] => {
  const o: Pl[] = [], pl = shotAt(f).place, env = (g: number, L: number, i = 3) => smooth(g / i) * (1 - smooth((g - L * 0.62) / (L * 0.38)));
  for (const w of WAVES) if (w.shot === id) {
    const g = f - w.f0; if (g < 0 || g >= w.life) continue; const e = env(g, w.life), R = w.r0 + w.v * g * (1 - 0.18 * (g / w.life)), z = w.dz * g, m = w.n * 4, s = w.s * (0.7 + 0.5 * (g / w.life)) * e; if (s < 0.01) continue;
    for (let i = 0; i < m; i++) { const u = (i / m) * 4, k = Math.floor(u), q = (u - k) * 2 - 1, x = k === 0 ? q : k === 1 ? 1 : k === 2 ? -q : -1, y = k === 0 ? 1 : k === 1 ? -q : k === 2 ? -1 : q; const Y = w.src[1] + y * R; if (pl === "garden" && Y < 0.1) continue; const hk = id === 1 || f > 823 ? 1 - smooth((Y - 3.0) / 0.5) : id === 10 ? 1 - smooth((Y - 1.5) / 0.25) : 1; if (hk < 0.05) continue; o.push({ p: [w.src[0] + x * R, Y, w.src[2] + z], s: s * hk, c: w.c[(i + Math.floor(w.f0)) % w.c.length], r: 0.06 * Math.sin(g * 0.8 + i) }); }
  }
  // the noise outside the two windows: broad rows driving past; then it bursts into the room, over him and past both sides
  if (id === 6) {
    const S = stormAt(f); for (const sd of [-1, 1]) for (let i = 0; i < 16; i++) { const h = (q: number) => hash2(i + (sd > 0 ? 50 : 0), q), sp = 0.035 + 0.03 * h(1), x = ((h(2) + f * sp * (0.55 + 0.9 * S)) % 1) * 1.7 - 0.85, y = 1.36 + (h(3) - 0.5) * 1.05; o.push({ p: at(EARS, sd * 0.74 - sd * x, y + 0.05 * Math.sin(f * 0.5 + i), -2.25 - 0.5 * h(4)), s: (0.17 + 0.17 * h(5)) * (0.75 + 0.45 * S), c: NIGHT[i % 4], r: 0.35 * Math.sin(f * 0.3 + i * 2) }); }
    for (const e of [BEAT.slam, 247, BEAT.slam2, 258]) for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) { const h = (q: number) => hash2(i + e + (sd > 0 ? 9 : 0), q), g = f - e - 0.9 * h(1) * 3, L = 13; if (g < 0 || g > L) continue; const u = g / L; o.push({ p: at(EARS, sd * (0.74 + (0.1 + 0.55 * h(2)) * u), 1.1 + 0.62 * h(3) + (0.1 + 0.8 * h(4)) * u, -1.5 + 1.5 * u), s: (0.25 + 0.2 * h(5)) * env(g, L, 2), c: NIGHT[(i + e) % 4], r: 0.5 * Math.sin(g * 0.4 + i) }); }
  }
  if (id === 11 || id === 12) {
    NOTES.forEach((n, i) => { const g = f - n, L = 24; if (id === 11 && g >= 0 && g < L) for (let j = 0; j < 3; j++) { const k = g; if (k > 0) o.push({ p: at(CITY, 0.36 + 0.052 * k, 0.74 + 0.026 * k + 0.2 * (j - 1), 0.02), s: 0.17 * env(k, L - 3), c: ["#ffffff", "#ffe04a", "#5adcf0"][(i + j) % 3], r: 0 }); } });
    const C = cityAt(f); if (C > 0.01 || id === 12) for (let i = 0; i < 34; i++) { const h = (q: number) => hash2(i, q), x = (h(1) - 0.5) * 4.8, push = id === 12 ? smooth((f - BEAT.sing) / 6) : 0, y = -1.0 + (id === 12 ? Math.max(C, 0.0) : C) * (1.05 + 1.35 * h(2)) + 0.08 * Math.sin(f * 0.45 + i * 1.3); if (push > 0.97) continue; o.push({ p: at(CITY, x + Math.sign(x) * push * 3, y, -0.9 - 1.3 * h(3) - 2.0 * push), s: (0.24 + 0.2 * h(4)) * smooth(C * 4 + push * 4) * (1 - push), c: NOISE[i % 4], r: 0.25 * Math.sin(f * 0.32 + i) }); }
  }
  if (id === 15) {
    const b = boatAt(f), n = smooth((f - 604) / 8) * (1 - smooth((f - BEAT.shove - 1) / 4)); // the ship's noise rains down on it
    for (let i = 0; i < 26; i++) { const h = (q: number) => hash2(i, q), L = 22 + 8 * h(1), g = (f + h(2) * L) % L, u = g / L; const s = (0.2 + 0.16 * h(3)) * env(g, L, 4) * n; if (s > 0.02) o.push({ p: at(SEA, b.x + (h(4) - 0.5) * 3.3 - 0.25 * u, 3.55 - 1.0 * u, 0.25 + 0.3 * h(5)), s, c: NOISE[i % 4], r: 0.4 * Math.sin(f * 0.35 + i) }); }
    const O = orcaAt(f), H: V3 = [O.p[0] + 0.2, O.p[1] + 2.0, 0.3]; // its call: whole square walls, one behind the other, up against the ship's side
    // (they open like doors above its head: every wall is bigger than the one behind it by more than a plate, so no two plates ever overlap)
    for (let k = 0; k < 4; k++) { const g = f - BEAT.call - k * 4, L = 15; if (g < 0 || g >= L) continue; const W = 0.5 + 0.2 * g, s = Math.min(0.46, 0.46 * W) * env(g, L, 2); for (let i = 0; i < 9; i++) { const x = i < 2 ? -1 : i > 6 ? 1 : (i - 4) / 2, y = i === 0 || i === 8 ? 0 : i === 1 || i === 7 ? 0.5 : 1; o.push({ p: [H[0] + x * W, H[1] + 0.3 + y * W, 0.85 - 0.002 * k], s, c: k % 2 ? "#ffffff" : "#5af0e0", r: 0 }); } }
  }
  return o;
};
export class Waves {
  mesh: THREE.InstancedMesh; private M = new THREE.Matrix4(); private Q = new THREE.Quaternion(); private Z = new THREE.Quaternion(); private C = new THREE.Color(); private ax = new THREE.Vector3(0, 0, 1);
  constructor(parent: THREE.Object3D) {
    const tex = canvasTex("soPlate", 256, 256, (g) => { const rr = (o: number, r: number) => { g.beginPath(); g.roundRect(o, o, 256 - 2 * o, 256 - 2 * o, r); }; g.fillStyle = "#1c1433"; rr(8, 48); g.fill(); g.fillStyle = "#ffffff"; rr(28, 32); g.fill(); g.save(); rr(28, 32); g.clip(); g.fillStyle = "rgba(60,20,90,0.26)"; g.fillRect(0, 186, 256, 70); g.restore(); });
    tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
    const m = new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.35, fog: true }); this.mesh = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), m, N); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 5; this.mesh.setColorAt(0, new THREE.Color(1, 1, 1)); parent.add(this.mesh);
  }
  update(id: number, f: number, cam: THREE.Camera) {
    const P = platesAt(id, f), c = cam.position, F = new THREE.Vector3(); cam.getWorldDirection(F); P.sort((a, b) => (b.p[0] - a.p[0]) * F.x + (b.p[1] - a.p[1]) * F.y + (b.p[2] - a.p[2]) * F.z);
    // THE WATERMARK corner stays free: a plate shrinks before it gets there
    const v = new THREE.Vector3(), pc = cam as THREE.PerspectiveCamera; for (const q of P) { v.set(...q.p).project(pc); const x = (v.x + 1) / 2, y = (1 - v.y) / 2, r = q.s / (2 * Math.max(0.1, new THREE.Vector3(...q.p).sub(c).dot(F)) * Math.tan((pc.fov * Math.PI) / 360)), dx = Math.max(0, x - 0.46) * 0.5625, dy = Math.max(0, y - 0.125), d = Math.hypot(dx, dy) - r * 0.5; q.s *= smooth((d + 0.012) / 0.035); }
    // and so do the faces of the visitors: no plate ever crosses an eye
    if (shotAt(f).place === "garden") for (const w of ["v1", "v2", "v3", "v4", "v5"] as const) { const h = placeOf(w, f), hs = headScr(id, f / 30, w); if (!h || !isFinite(hs[0])) continue; const k = 1 / (2 * Math.max(0.1, new THREE.Vector3(...h).sub(c).dot(F)) * Math.tan((pc.fov * Math.PI) / 360)); for (const q of P) { v.set(...q.p).project(pc); const z = 1 / (2 * Math.max(0.1, new THREE.Vector3(...q.p).sub(c).dot(F)) * Math.tan((pc.fov * Math.PI) / 360)); if (z < k) continue; const d = Math.hypot(((v.x + 1) * 720 - hs[0]) / 2560, ((1 - v.y) * 1280 - hs[1]) / 2560) - q.s * z * 0.6 - (hs[2] / 2560) * 0.95; q.s *= smooth((d + 0.012) / 0.02); } }
    this.mesh.count = Math.min(N, P.length); this.mesh.visible = P.length > 0;
    P.slice(0, N).forEach((q, i) => { this.Q.copy(cam.quaternion).multiply(this.Z.setFromAxisAngle(this.ax, q.r)); this.M.compose(new THREE.Vector3(...q.p), this.Q, new THREE.Vector3(q.s, q.s, 1)); this.mesh.setMatrixAt(i, this.M); this.mesh.setColorAt(i, this.C.set(q.c)); });
    this.mesh.instanceMatrix.needsUpdate = true; if (this.mesh.instanceColor) this.mesh.instanceColor.needsUpdate = true; void clamp01;
  }
}
