// OWNER: agent a (sets). THE SUN DISC (story sunDeg: degrees from the lens), THE BIG CLOUD that slides off it (story cloudAt), the far ice ridges, the cloud cards, and at night (shot 6) THE AURORA
// (soft wide shader curtains, never a beam) + round stars. All NOINK, behind everything (depth-tested: bergs and snow really cover them).
import * as THREE from "three";
import { CU_PAL, sunDeg, cloudAt, auroraAt, hash2, clockOf, camAt, CUTS, TOTAL, shotAt, cycSin, smooth } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { CloudCards } from "./sets_cukit";
import { AURORA_GLSL } from "./sets_water";
export const SUN_D = 230;
const V = new THREE.Vector3(), WHITE = new THREE.Color("#ffffff");
/** (109-126: it would sit behind the watermark. 33-70: story puts the disc right behind BEAN's hair and the hook text; it hangs in the free sky on the left instead) */
const sunAt = (f: number): [number, number, number] => (f >= 33 && f < 70 ? [4.2, 8.6, 1.7] : f >= 109 && f < 126 ? [30.5, 8.8, 2.2] : sunDeg(f));
/** the sun centre (world) for the lens at p + its radius (m) */
export const sunNow = (f: number, p: THREE.Vector3) => { const [az, el, r] = sunAt(f).map((v) => (v * Math.PI) / 180), d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)); return { p: p.clone().addScaledVector(d, SUN_D), r: SUN_D * Math.tan(r) }; };
const card = (map: THREE.Texture, parent: THREE.Object3D) => { const mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false }), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); m.layers.set(NOINK); m.frustumCulled = false; parent.add(m); return { m, mat }; };
const STARS: [number, number, number][] = Array.from({ length: 80 }, (_, i) => [-48 + 96 * hash2(i, 1), 10 + 42 * Math.pow(hash2(i, 2), 0.8), i % 7 === 0 ? 0.5 + 0.25 * hash2(i, 3) : 0.14 + 0.22 * hash2(i, 3)]);
/** FAR HILLS: a ring of broad far ICE RIDGE silhouettes round the lens (NOINK, always behind the bergs + clouds, in front of the sun): el(az) in degrees; lighter along the top, hazy at the foot */
class Ridge {
  m: THREE.Mesh; mat: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D, D: number, el: (az: number) => number, top: string, foot: string, bumps = 0) {
    const pos: number[] = [], col: number[] = [], idx: number[] = [], T = new THREE.Color(top), F = new THREE.Color(foot), c = new THREE.Color(), n = 620;
    for (let i = 0; i <= n; i++) { const az = -75 + (150 * i) / n, a = (az * Math.PI) / 180, e0 = el(az) + bumps * Math.pow(Math.abs(Math.sin(az * 0.9 + 1.7 * Math.sin(az * 0.21))), 0.6) * (0.45 + 0.55 * Math.abs(Math.sin(az * 0.33 + 1))); for (const [k, v] of [[1, 1], [0.985, 0.9], [0.8, 0.45], [0, 0]]) { const e = ((e0 > 0 ? e0 * k + (k === 0 ? -16 : 0) : e0) * Math.PI) / 180; pos.push(Math.sin(a) * D, Math.tan(e) * D, -Math.cos(a) * D); c.copy(F).lerp(T, v); col.push(c.r, c.g, c.b); } if (i < n) for (let j = 0; j < 3; j++) { const p = i * 4 + j, q = p + 4; idx.push(p, p + 1, q, q, p + 1, q + 1); } }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); this.mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide }); this.m = new THREE.Mesh(g, this.mat); this.m.layers.set(NOINK); this.m.frustumCulled = false; this.m.renderOrder = -0.5; parent.add(this.m);
  }
  set(cam: THREE.PerspectiveCamera, col?: THREE.Color) { this.m.position.copy(cam.position); if (col) this.mat.color.copy(col); }
}
/** FAR ICE MOUNTAINS: broad faceted peaks (a lit side, a shaded side, a bright cap) that sink into the haze at their feet: vector triangles, so always crisp */
class Peaks {
  m: THREE.Mesh; mat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false, side: THREE.DoubleSide });
  constructor(parent: THREE.Object3D, seed: number, n: number, h0: number, h1: number, litC: string, darkC: string, capC: string, capD: string, foot: string, D0: number) {
    const pos: number[] = [], col: number[] = [], F = new THREE.Color(foot), c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      const az = -72 + (144 * (i + 0.7 * (hash2(i, seed) - 0.5))) / n, h = h0 + (h1 - h0) * hash2(i, seed + 1), w = h * (2.3 + 0.9 * hash2(i, seed + 2)), D = D0 - 0.4 * i, q = hash2(i, seed + 3) - 0.5;
      const pt = (x: number, e: number): [number, number] => [az + x * w, e * h], A = pt(0.16 * q, 1), L = pt(-1.05, -0.3), R = pt(1.05, -0.3), M = pt(0.22 + 0.3 * q, -0.3), S = pt(-0.46, 0.5 + 0.12 * q), T = pt(0.5, 0.46 - 0.1 * q), K = pt(0.1 + 0.15 * q, 0.56), mx = (a: number[], b: number[], k: number): [number, number] => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      const tri = (a: number[], b2: number[], d: number[], hex: string, dd = 0) => { for (const p of [a, b2, d]) { const a1 = (p[0] * Math.PI) / 180, e1 = (p[1] * Math.PI) / 180, r = D - dd; pos.push(Math.sin(a1) * r, Math.tan(e1) * r, -Math.cos(a1) * r); c.set(hex).lerp(F, 0.85 * smooth(1 - Math.max(0, p[1]) / (0.75 * h1))); col.push(c.r, c.g, c.b); } };
      const lit2 = "#" + new THREE.Color(litC).lerp(new THREE.Color(darkC), 0.3).getHexString(), dk2 = "#" + new THREE.Color(darkC).lerp(new THREE.Color(litC), 0.25).getHexString();
      tri(A, S, K, litC); tri(S, M, K, lit2); tri(S, L, M, litC); tri(A, K, T, darkC); tri(K, M, T, dk2); tri(T, M, R, darkC);
      tri(A, mx(A, S, 0.62), mx(A, K, 0.42), capC, 1.4); tri(A, mx(A, K, 0.42), mx(A, T, 0.5), capD, 1.4); tri(mx(A, S, 0.3), mx(A, S, 0.86), mx(mx(A, S, 0.62), mx(A, K, 0.42), 0.4), capC, 1.4);
    }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); this.m = new THREE.Mesh(g, this.mat); this.m.layers.set(NOINK); this.m.frustumCulled = false; this.m.renderOrder = -0.6; parent.add(this.m);
  }
  set(cam: THREE.PerspectiveCamera, col?: THREE.Color) { this.m.position.copy(cam.position); if (col) this.mat.color.copy(col); }
}
/** THE AURORA: three wide soft curtains, green below, magenta above, waving slowly; uK = how awake, no hard edge anywhere */
const auroraMesh = () => {
  const mat = new THREE.ShaderMaterial({ uniforms: { uK: { value: 0 }, uT: { value: 0 } }, side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `uniform float uK, uT; varying vec3 vP;
      ${AURORA_GLSL}
      void main(){ vec3 d = normalize(vP); float el = degrees(asin(d.y)), az = degrees(atan(d.x, -d.z));
        vec3 c = aurora(az, el);
        gl_FragColor = vec4(c * uK, 1.0); }` });
  const m = new THREE.Mesh(new THREE.SphereGeometry(226, 48, 32), mat); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = -0.8; return { m, mat };
};
export class Sky {
  g = new THREE.Group(); private sun; private stars: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = []; private day: CloudCards; private big; private farR: (Ridge | Peaks)[]; private nightR: (Ridge | Peaks)[]; private au = auroraMesh();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.add(this.au.m);
    this.sun = card(ctex("cuSun", 256, 256, (g) => { const r = g.createRadialGradient(118, 116, 0, 128, 128, 127); r.addColorStop(0, "#ffffee"); r.addColorStop(0.5, CU_PAL.sunCore); r.addColorStop(0.84, "#ffdc7a"); r.addColorStop(0.955, "#ffb456"); r.addColorStop(0.985, CU_PAL.sunRim); r.addColorStop(1, "rgba(255,154,90,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }), this.g); this.sun.mat.color.setRGB(1.5, 1.32, 1.1);
    const st = ctex("cuStar", 64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 31); r.addColorStop(0, "#ffffff"); r.addColorStop(0.45, CU_PAL.star); r.addColorStop(0.62, "rgba(220,235,255,0.35)"); r.addColorStop(1, "rgba(220,235,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); for (let i = 0; i < STARS.length; i++) this.stars.push(card(st, this.g));
    this.day = new CloudCards(this.g, "cuDay", [[-34, 13, 24], [2, 22, 17], [36, 16, 18], [60, 20, 20], [-62, 17, 24], [-14, 9, 14], [27, 7.5, 12], [-24, 26, 18], [9, 15.5, 11], [-11, 20.5, 9], [20, 24, 16], [-4, 6.6, 9], [22, 11, 9]], 200, 0, "#fff4f4", "#ffd0dc", "#e8a0d0");
    this.big = card(ctex("cuBig", 1024, 512, (g) => {   // THE CLOUD: a big friendly snow-white heap with a warm lit rim
      const L: [number, number, number][] = [[170, 330, 105], [300, 250, 140], [470, 205, 165], [650, 235, 150], [800, 305, 120], [900, 350, 80], [100, 365, 70]], P = (dx: number, dy: number, k: number, c: string) => { g.fillStyle = c; g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + dx + r * k, y + dy); g.arc(x + dx, y + dy, r * k, 0, 7); } g.fill(); };
      g.save(); g.beginPath(); g.rect(0, 0, 1024, 420); g.clip(); P(0, 0, 1, "#ffe0b0"); g.globalCompositeOperation = "source-atop"; P(0, 12, 0.985, "#f6ecff"); P(-14, 78, 0.92, "#e2d6fb"); P(-6, 128, 0.9, "#c4b8f4"); g.restore();
      g.globalCompositeOperation = "destination-out"; const gr = g.createLinearGradient(0, 330, 0, 424); gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, "rgba(0,0,0,1)"); g.fillStyle = gr; g.fillRect(0, 330, 1024, 182);
    }), this.g); this.big.m.renderOrder = 0.5;
    this.farR = [new Peaks(this.g, 3, 13, 3.2, 5.6, "#ffd2dc", "#a898ee", "#fff4f4", "#d4c4fa", "#ffc8c4", 228), new Ridge(this.g, 216, (a) => 1.0 + 0.5 * Math.sin(a * 0.13 + 4) + 0.3 * Math.sin(a * 0.31), "#9ccdf4", "#c4c8f4", 0.5)];
    this.nightR = [new Peaks(this.g, 5, 12, 5.0, 9.0, "#6f9cf0", "#3a45b4", "#c4f4f4", "#7f9af4", "#4f8ae0", 228), new Ridge(this.g, 216, (a) => 1.4 + 0.6 * Math.sin(a * 0.15 + 4) + 0.3 * Math.sin(a * 0.33), "#4a78dc", "#6ac8ec", 0.6)];
  }
  /** a small cloud that would touch the watermark corner anywhere in this camera set-up stays away for the whole set-up (no popping, nothing moving behind the mark) */
  private seg = new Map<number, boolean[]>();
  private guard(f: number) {
    const CC = [0, ...CUTS, TOTAL], i = CC.findIndex((c, k) => f >= c && f < (CC[k + 1] ?? 1e9)), a = CC[i], b = CC[i + 1] - 1; let S = this.seg.get(a);
    if (!S) { S = Array(this.day.g.children.length).fill(true) as boolean[]; const hk = a === 0 || a === 778; for (const g of hk ? [778, 786, 0, 16, 32] : [a, (a + b) / 2, b]) { this.day.update(clockOf(g), WHITE, 1); const c = camAt(shotAt(g).id, g), q = new THREE.PerspectiveCamera(c.fov, 0.5625, 0.1, 900); q.position.set(...c.pos); q.lookAt(...c.look); q.rotateZ(c.roll); q.updateMatrixWorld(); this.day.g.children.forEach((m, k) => { let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const [u, v] of [[-0.45, -0.18], [0.45, -0.18], [-0.45, 0.42], [0.45, 0.42]]) { V.set(m.scale.x * u, m.scale.y * v * 0.5, 0).applyEuler(m.rotation).add(m.position); if (V.clone().sub(q.position).dot(new THREE.Vector3(0, 0, -1).applyQuaternion(q.quaternion)) < 0) continue; V.project(q); x0 = Math.min(x0, V.x * 0.5 + 0.5); x1 = Math.max(x1, V.x * 0.5 + 0.5); y0 = Math.min(y0, 0.5 - V.y * 0.5); y1 = Math.max(y1, 0.5 - V.y * 0.5); } if (x1 > 0 && x0 < 0.46 && y0 < 0.135 && y1 > 0) S![k] = false; }); } this.seg.set(a, S); }
    S.forEach((on, k) => this.day.show(k, on));
  }
  update(f: number, cam: THREE.PerspectiveCamera, col: THREE.Color) {
    const pl = shotAt(f).place, day = pl === "ice", night = pl === "ridge", S = sunNow(f, cam.position); this.g.visible = day || night;
    const face = (m: THREE.Mesh, az: number, el: number, r: number, D = SUN_D) => { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; m.position.set(cam.position.x + Math.sin(a) * Math.cos(e) * D, cam.position.y + Math.sin(e) * D, cam.position.z - Math.cos(a) * Math.cos(e) * D); m.quaternion.copy(cam.quaternion); m.scale.setScalar(D * Math.tan((r * Math.PI) / 180)); };
    this.sun.m.visible = day; this.sun.m.position.copy(S.p); this.sun.m.quaternion.copy(cam.quaternion); this.sun.m.scale.setScalar(S.r);
    const C = day ? cloudAt(f) : null; this.big.m.visible = !!C; if (C) { face(this.big.m, C[0], C[1], C[2] / 2, 224); this.big.m.scale.y *= 0.5; }
    this.au.m.visible = night; this.au.m.position.copy(cam.position); this.au.mat.uniforms.uK.value = auroraAt(f); this.au.mat.uniforms.uT.value = f / 30;
    this.stars.forEach((s, i) => { s.m.visible = night; if (night) { const q = STARS[i]; face(s.m, q[0], q[1], q[2] * (1 + 0.22 * cycSin(f, 0.5, hash2(i, 7)))); const n = V.copy(s.m.position).project(cam), wx = n.x * 0.5 + 0.5, wy = 0.5 - n.y * 0.5; s.mat.opacity = Math.max(smooth((wx - 0.45) / 0.08), smooth((wy - 0.13) / 0.05)); } });
    // (the clouds run on the hook clock: no jump over the loop seam)
    if (day) this.guard(f); this.day.update(clockOf(f), col, day ? 1 : 0); for (const r of this.farR) { r.m.visible = day; r.set(cam, col); } for (const r of this.nightR) { r.m.visible = night; r.set(cam, WHITE); }
  }
}
