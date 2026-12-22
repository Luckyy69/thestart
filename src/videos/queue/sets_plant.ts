// OWNER: agent a (sets). THE PLANTERS: broad low tubs with varied leafy bushes: 0 = a wide mound of overlapping round leaves, 1 = big flat leaves fanning out low, 2 = a mound with flat blossoms.
// RULES: no stems, no cactus, never a lobe that is taller than wide, never two round lobes side by side.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { leafAt } from "./sets_mat";
import { puff } from "./props_kit";
import { hash2 } from "./story";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), mixC = (a: string, b: string, k: number, g = 1) => new THREE.Color(a).lerp(new THREE.Color(b), k).multiplyScalar(g);
/** leaf colours: base -> tip, a light mid-rib, a painted dark rim (the leaves carry their own drawn edge: they live on NOINK, so a far bush never turns into black scribble) */
const tintL = (g: THREE.BufferGeometry, base: THREE.Color, tip: THREE.Color) => { const uv = g.getAttribute("uv"), n = uv.count, a = new Float32Array(n * 3), c = new THREE.Color(), D = base.clone().multiplyScalar(0.2).lerp(new THREE.Color("#1c1a52"), 0.45); for (let i = 0; i < n; i++) { const u = Math.abs(uv.getX(i) - 0.5) * 2, v = uv.getY(i); c.copy(base).lerp(tip, Math.min(1, v * 1.1)).multiplyScalar(u < 0.05 ? 1.22 : 1); if (u > 0.95 || v > 0.99) c.copy(D); a.set([c.r, c.g, c.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
/** a BROAD ROUND leaf (tip +y, length L, width W): full shoulders, a small soft tip, gently cupped + arched */
const leafGeo = (L: number, W: number, seg = 9, cup = 0.16, arch = 0.16) => {
  const pos: number[] = [], uv: number[] = [], idx: number[] = []; for (let i = 0; i <= seg; i++) { const v = i === seg ? 1 : (i / (seg - 1)) * 0.93, w = 0.5 * W * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.86)), 0.56) * (1 - 0.12 * v), z = -arch * L * v * v; for (const s of [-1, -0.8, -0.35, 0, 0.35, 0.8, 1]) { pos.push(s * w, v * L, z + cup * W * 0.5 * s * s); uv.push(0.5 + 0.5 * s, v); } }
  for (let i = 0; i < seg; i++) for (let j = 0; j < 6; j++) { const a = i * 7 + j, b = a + 1, c = a + 7, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
export const planter = (b: Bat, lb: Bat, tub: THREE.Material, leaf: THREE.Material, x: number, y: number, z: number, kind: number, seed: number, c: [string, string], s = 1) => {
  const M = TRS(x, y, z, 0, 0, 0, s), rx = 0.66, ry = 0.5, rz = 1.02, T0 = 0.46;
  b.add(puff(1.5, 0.5, 2.2, 7), tub, M.clone().multiply(TRS(0, 0.25, 0)), c[0]); b.add(puff(1.6, 0.13, 2.3, 7), tub, M.clone().multiply(TRS(0, 0.49, 0)), c[1]);
  b.add(new THREE.SphereGeometry(1, 28, 14), tub, M.clone().multiply(TRS(0, T0 - 0.04, 0, 0, 0, 0, [rx * 0.86, ry * (kind === 1 ? 0.5 : 0.82), rz * 0.86])), "#1c9a7a");
  const G = [["#17a583", "#6cf0a0"], ["#2bb56a", "#b4f57c"], ["#14a088", "#74f2b4"]][seed % 3];
  if (kind === 1) for (let i = 0; i < 17; i++) {       // big flat round leaves in three low tiers
    const t = i < 8 ? 0 : i < 14 ? 1 : 2, a = (i * 2 * Math.PI) / [8, 6, 3][t] + 0.4 * t + 0.35 * hash2(i, seed), e = [0.34, 0.66, 1.0][t] + 0.12 * hash2(seed, i), L = [0.74, 0.62, 0.46][t], d = V(Math.cos(a) * 0.8 * Math.cos(e), Math.sin(e), Math.sin(a) * 1.15 * Math.cos(e)).normalize();
    const g = tintL(leafGeo(L, L * 0.98, 10, 0.16, 0.42), mixC(G[0], G[1], 0.12 + 0.15 * t), mixC(G[0], G[1], 0.4 + 0.25 * t + 0.15 * hash2(i, seed + 2)));
    lb.add(g, leaf, M.clone().multiply(leafAt(V(d.x * 0.16, T0 + 0.02 + 0.07 * t, d.z * 0.42), d, V(0, 1, 0))));
  }
  else {
    const n = 46; for (let i = 0; i < n; i++) {        // overlapping round leaves, laid like shingles from the crown down to the rim
      const h = Math.pow((i + 0.5) / n, 0.9), a = i * 2.39996 + seed * 1.7, r = Math.sqrt(1 - h * h), q = V(Math.cos(a) * r, h, Math.sin(a) * r), N = V(q.x / rx, q.y / ry, q.z / rz).normalize(), D = V(q.x * 0.4, -1, q.z * 0.4); D.addScaledVector(N, -D.dot(N)).normalize();
      const L = (kind ? 0.36 : 0.44) * (0.85 + 0.3 * hash2(i, seed)), k = 0.15 + 0.6 * h + 0.3 * (hash2(i, seed + 5) - 0.5), g = tintL(leafGeo(L, L * (kind ? 0.78 : 1.0), 8, -0.16, 0.1), mixC(G[0], G[1], k * 0.55), mixC(G[0], G[1], k + 0.15));
      lb.add(g, leaf, M.clone().multiply(leafAt(V(q.x * rx * 0.88 - D.x * L * 0.45, T0 + q.y * ry * 0.92 - D.y * L * 0.45, q.z * rz * 0.88 - D.z * L * 0.45), D.addScaledVector(N, 0.3).normalize(), N)));
    }
    if (kind === 2) for (let i = 0; i < 7; i++) {      // flat five-petal blossoms
      const a = i * 2.2 + seed, h = 0.42 + 0.42 * hash2(i, seed + 7), r = Math.sqrt(1 - h * h), q = V(Math.cos(a) * r, h, Math.sin(a) * r), N = V(q.x / rx, q.y / ry, q.z / rz).normalize(), p = V(q.x * rx * 1.06, T0 + q.y * ry * 1.08, q.z * rz * 1.06), pc = ["#ffd23a", "#ff8fc0", "#fff0d8"][(i + seed) % 3], t = Math.abs(N.y) > 0.9 ? V(1, 0, 0) : V(0, 1, 0), u = new THREE.Vector3().crossVectors(N, t).normalize(), w = new THREE.Vector3().crossVectors(N, u);
      for (let k = 0; k < 5; k++) { const an = (k * 2 * Math.PI) / 5 + i, D = u.clone().multiplyScalar(Math.cos(an)).add(w.clone().multiplyScalar(Math.sin(an))); lb.add(tintL(leafGeo(0.13, 0.13, 6, 0.1, -0.1), mixC(pc, "#ff9a5a", 0.35), mixC(pc, pc, 1)), leaf, M.clone().multiply(leafAt(p, D, N))); }
    }
  }
};
