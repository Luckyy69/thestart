// OWNER: cast. EIGHT BILLION: broad calm rows of simple square heads with hats up to the horizon, one instanced sheet of cards (an atlas of 8 colours x 4 faces). Pure functions of the frame: standing + waving (hook), the one big arc into the cube, squeezed between the walls.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { canvasTex } from "./cb_pkit";
import { BEAT, PL, V3, crv, hash2, smooth, clamp01, shotAt, gapAt, STAGE_Y, BLOWS, ring } from "./story";
const MAXN = 1600, C = 256, INKC = "#241232", SK = ["#ffdcc0", "#e8a878", "#a8684a", "#ffcf9c", "#c98858", "#7a4a38", "#ffd2b0", "#d89868"], HT = ["#f4584e", "#12a594", "#ffb52e", "#7a4cc8", "#2f6ae0", "#ff7aa8", "#2c9a62", "#ff8a3a"];
const atlas = () => canvasTex("cbcrowd", C * 8, C * 4, (g) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { g.save(); g.translate(i * C + C / 2, (3 - j) * C + C / 2); g.lineJoin = "round"; g.lineCap = "round"; g.strokeStyle = INKC; const r = (x: number, y: number, w: number, h: number, q: number, c: string, l = 9) => { g.beginPath(); g.roundRect(x, y, w, h, q); g.fillStyle = c; g.fill(); if (l) { g.lineWidth = l; g.stroke(); } }, c = HT[i], s = SK[(i * 3 + j * 5) % 8];
  r(-92, 58, 184, 90, 14, c); g.fillStyle = "#ffffff50"; g.fillRect(-88, 86, 176, 12); r(-80, -58, 160, 138, 26, s); const t = (i + j) % 4; if (t === 0) { r(-70, -108, 140, 56, 8, c); r(-104, -66, 208, 26, 8, c); } else if (t === 1) { r(-86, -100, 172, 58, 14, c); g.fillStyle = "#ffffff70"; g.fillRect(-82, -62, 164, 12); } else if (t === 2) { r(-88, -96, 176, 52, 16, ["#4a2c20", "#7a4527", "#2a2040", "#c8843c"][(i * 3 + j) % 4]); r(-60, -112, 120, 22, 8, c, 8); } else { r(-94, -82, 188, 38, 8, c); r(-52, -114, 104, 36, 8, c); }
  for (const e of [-1, 1]) { if (j === 2) { g.beginPath(); g.moveTo(e * 34 - 18, 16); g.quadraticCurveTo(e * 34, -10, e * 34 + 18, 16); g.lineWidth = 10; g.stroke(); } else { g.beginPath(); g.arc(e * 34, 8, 23, 0, 7); g.fillStyle = "#fff"; g.fill(); g.lineWidth = 7; g.stroke(); g.beginPath(); g.arc(e * 34, j === 1 ? 0 : 9, 13, 0, 7); g.fillStyle = "#2a1a20"; g.fill(); g.beginPath(); g.arc(e * 34 - 4, j === 1 ? -5 : 4, 4.5, 0, 7); g.fillStyle = "#fff"; g.fill(); } g.fillStyle = "#ff6a8470"; g.fillRect(e * 60 - 13, 32, 26, 14); }
  if (j === 1) r(-9, 42, 18, 20, 9, "#4a1a2a", 0); else { g.beginPath(); g.moveTo(-20, 46); g.quadraticCurveTo(0, j === 3 ? 48 : 62, 20, 46); g.lineWidth = 9; g.stroke(); } g.restore(); } });
export type Head = { x: number; y: number; z: number; s: number; r: number; c: number; m: number };
type Home = { x: number; y: number; s: number; j: number; i: number; c: number };
/** rows from the front to the horizon: every row two calm colours; the ground rolls more the further away it is */
const rows = (x0: number, x1: number, y0: number, s0: number, k: number, n: number): Home[] => { const out: Home[] = []; let s = s0, y = y0; for (let j = 0; j < n; j++) { const p = s * 0.8, m = Math.ceil((x1 - x0) / p) + 1, A = 0.13 * Math.min(1, j / 5); for (let i = 0; i < m; i++) { const x = x0 + (i + (j % 2) * 0.5) * p; out.push({ x, y: y + A * Math.sin(x * 2.1 + 0.6 + j * 0.24) + A * 0.5 * Math.sin(x * 4.3 + j * 0.3), s, j, i, c: (j * 3 + (i % 2) * 5) % 8 }); } y += s * 0.56; s *= k; } return out; };
const HOOK = rows(0.85, 4.5, 0.72, 0.5, 0.79, 15).filter((h) => h.y < 0.5 + (h.x - 0.75) * 1.25), SWIRL = rows(-1.25, 1.3, 0.7, 0.27, 0.84, 12);
/** the one big arc: from the left horizon over BEAN's hat, round to the right, down into the open cube */
const RIVER = [[0, -0.95, 1.5], [0.3, -0.5, 2.0], [0.55, 0.3, 2.12], [0.76, 0.86, 1.82], [0.89, 0.74, 1.42], [1, 0.42, 1.03]];
const face = (f: number, h: Home) => (hash2(h.i, h.j + Math.floor((f + h.i * 3) / 22)) < 0.2 ? 2 : (h.i * 5 + h.j) % 4 === 1 ? 3 : 0);
export const crowdAt = (f: number): Head[] => {
  const id = shotAt(f).id, out: Head[] = [];
  if (id === 1 && f >= BEAT.pan0) for (const h of HOOK) { let hop = 0; for (const w of BEAT.wave) hop += Math.sin(clamp01((f - w - h.j * 0.55 + 4) / 8) * Math.PI); out.push({ x: h.x, y: h.y + h.s * 0.24 * hop, z: -0.6 - h.j * 0.36, s: h.s, r: 0.05 * Math.sin(f * 0.3 + h.i * 1.7), c: h.c, m: hop > 0.3 ? 2 : face(f, h) }); }
  if (id === 2) for (const h of SWIRL) {
    const rank = (1 - h.j / 11) * 0.5 + 0.3 * clamp01((h.x + 1.2) / 2.4) + 0.2 * hash2(h.i, h.j), t0 = BEAT.suck0 - 1 + 15 * rank, u = (f - t0) / 13; if (u >= 1) continue;
    if (u <= 0) { const w = smooth((u + 0.35) / 0.35); out.push({ x: h.x - 0.02 * w, y: h.y - 0.03 * w, z: -0.7 - h.j * 0.36, s: h.s, r: 0.06 * Math.sin(f * 1.4 + h.i) * w, c: h.c, m: 1 }); continue; }
    const b = smooth(u * 1.9), v = u * (0.55 + 0.45 * u), [qx, qy] = crv(0.12 + 0.88 * v, RIVER), a = 1 - v, ox = (hash2(h.i, h.j * 3 + 1) - 0.5) * 0.3 * a, oy = (hash2(h.j, h.i * 2 + 5) - 0.5) * 0.34 * a, lift = 0.18 * Math.sin(Math.min(1, u * 2) * Math.PI) * (1 - b); out.push({ x: h.x + (qx + ox - h.x) * b, y: h.y + lift + (qy + oy - h.y) * b, z: -0.42 - 0.01 * (h.i % 9), s: h.s + ((0.125 - 0.06 * v) - h.s) * b, r: (h.i % 2 ? 1 : -1) * u * 5, c: h.c, m: 1 }); }
  if ((id === 12 || id === 13) && f < BEAT.pop) { const g = gapAt(f) - 0.012, nc = 11, nr = 6, p = (2 * g) / nc, s = p * 1.24, j0 = BLOWS.reduce((a, q) => a + ring(f, q, 0.4, 3, 0.9), 0); for (let j = 0; j < nr; j++) for (let i = 0; i < nc; i++) out.push({ x: -g + (i + 0.5) * p, y: STAGE_Y + s * 0.46 + j * p * 0.93 * (1 + 0.12 * j0) + p * 0.1 * Math.abs(Math.sin(f * 0.35 + i + j * 2)), z: -0.25 - j * 0.004, s, r: 0.05 * Math.sin(f * 0.6 + i * 2 + j) + 0.12 * j0 * (i % 2 ? 1 : -1), c: (j * 3 + (i % 2) * 5) % 8, m: j0 > 0.12 ? 1 : (i + j * 3) % 4 === 0 ? 2 : 0 }); }
  return out;
};
export class Crowd {
  mesh: THREE.InstancedMesh; private cell: THREE.InstancedBufferAttribute; private o = new THREE.Object3D();
  constructor() {
    const g = new THREE.PlaneGeometry(1, 1), t = atlas(); t.anisotropy = 8; this.cell = new THREE.InstancedBufferAttribute(new Float32Array(MAXN * 2), 2); g.setAttribute("cell", this.cell);
    const m = new THREE.ShaderMaterial({ uniforms: { map: { value: t } }, vertexShader: "attribute vec2 cell; varying vec2 vUv; void main() { vUv = ( cell + 0.004 + uv * 0.992 ) / vec2( 8.0, 4.0 ); gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4( position, 1.0 ); }", fragmentShader: "uniform sampler2D map; varying vec2 vUv; void main() { vec4 c = texture2D( map, vUv ); if ( c.a < 0.5 ) discard; gl_FragColor = vec4( c.rgb / c.a * 1.03, 1.0 ); }" });
    this.mesh = new THREE.InstancedMesh(g, m, MAXN); this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.count = 0;
  }
  update(_id: number, f: number, cam: THREE.Vector3) {
    const L = crowdAt(f), p: V3 = PL[shotAt(f).place]; this.mesh.visible = L.length > 0; const n = Math.min(MAXN, L.length); this.mesh.count = n;
    for (let k = 0; k < n; k++) { const h = L[k], r = (cam.z - h.z) / (cam.z - 0), X = p[0] + h.x; this.o.position.set(cam.x + (X - cam.x) * r, cam.y + (h.y - cam.y) * r, h.z); this.o.rotation.set(0, 0, h.r); this.o.scale.set(h.s * r, h.s * r, 1); this.o.updateMatrix(); this.mesh.setMatrixAt(k, this.o.matrix); this.cell.setXY(k, h.c, h.m); }
    this.mesh.instanceMatrix.needsUpdate = true; this.cell.needsUpdate = true;
  }
}
