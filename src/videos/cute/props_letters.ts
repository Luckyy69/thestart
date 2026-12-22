// OWNER: agent b (props). CUTE / AGGRESSION: thick letters cut from packed snow (our own strokes: glyphs.ts), posed by story snowAt. They pop up from behind their own ledge and plop onto it. Every letter is ONE
// clean solid (the union of its strokes: a distance field -> one outline -> a rounded extrude), with even strokes whatever its width: white face, pink-violet underside, frost, an aurora rim.
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { mesh, merge, sph, tint, pmat } from "./props_kit";
import { twoTone } from "../bridge/shade";
import { Ch, GR, GW, STROKES } from "./glyphs";
import { SNOW, SnowL, snowAt, ROW_SX, LEDGES, RIDGE, hash2 } from "./story";
/** per row [AGGRESSION, CUTE]: the drawn height, the stroke radius (across, up), the depth, the standing height (over the front word's tops: two clean lines) */
const RH = [1.02, 1.36], RX = [0.087, 0.185], RY = [0.098, 0.19], RD = [0.3, 0.52], BASE_Y = [LEDGES[0][1], Math.max(4.56, LEDGES[1][1])];
type Q = [number, number];
/** the outline(s) of the letter: marching squares over the distance field of its strokes, inset by `ins` */
const outline = (c: Ch, W: number, H: number, rx: number, ry: number, ins: number): Q[][] => {
  const ky = rx / ry, M = ([x, y]: readonly number[]): Q => [rx + ((x - GR) / Math.max(0.02, GW[c] - 2 * GR)) * (W - 2 * rx) - W / 2, ry + ((y - GR) / (1 - 2 * GR)) * (H - 2 * ry)], seg: [Q, Q][] = []; for (const L of STROKES[c]) for (let i = 1; i < L.length; i++) seg.push([M(L[i - 1]), M(L[i])]);
  const F = (x: number, y: number) => { let m = 9; for (const [a, b] of seg) { const ax = b[0] - a[0], ay = (b[1] - a[1]) * ky, px = x - a[0], py = (y - a[1]) * ky, t = Math.max(0, Math.min(1, (px * ax + py * ay) / Math.max(1e-9, ax * ax + ay * ay))); m = Math.min(m, Math.hypot(px - ax * t, py - ay * t)); } return m - (rx - ins); };
  const s = rx * 0.16, nx = Math.ceil(W / s) + 6, ny = Math.ceil(H / s) + 6, X = (i: number) => -W / 2 - 3 * s + i * s, Y = (j: number) => -3 * s + j * s, V: number[][] = Array.from({ length: ny + 1 }, (_, j) => Array.from({ length: nx + 1 }, (_, i) => { const q = F(X(i), Y(j)); return Math.abs(q) < 1e-7 ? 1e-7 : q; }));
  const next = new Map<string, string>(), pt = new Map<string, Q>();   // directed: inside on the left
  const eH = (i: number, j: number) => { const k = `h${i},${j}`; if (!pt.has(k)) { const a = V[j][i], b = V[j][i + 1]; pt.set(k, [X(i) + (s * a) / (a - b), Y(j)]); } return k; }, eV = (i: number, j: number) => { const k = `v${i},${j}`; if (!pt.has(k)) { const a = V[j][i], b = V[j + 1][i]; pt.set(k, [X(i), Y(j) + (s * a) / (a - b)]); } return k; };
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const k = (V[j][i] < 0 ? 1 : 0) | (V[j][i + 1] < 0 ? 2 : 0) | (V[j + 1][i + 1] < 0 ? 4 : 0) | (V[j + 1][i] < 0 ? 8 : 0); if (!k || k === 15) continue; const B = () => eH(i, j), Rr = () => eV(i + 1, j), Tp = () => eH(i, j + 1), Lf = () => eV(i, j), go = (a: string, b: string) => next.set(a, b);
    if (k === 1) go(B(), Lf()); else if (k === 2) go(Rr(), B()); else if (k === 3) go(Rr(), Lf()); else if (k === 4) go(Tp(), Rr()); else if (k === 5) { go(B(), Rr()); go(Tp(), Lf()); } else if (k === 6) go(Tp(), B()); else if (k === 7) go(Tp(), Lf()); else if (k === 8) go(Lf(), Tp()); else if (k === 9) go(B(), Tp()); else if (k === 10) { go(Lf(), B()); go(Rr(), Tp()); } else if (k === 11) go(Rr(), Tp()); else if (k === 12) go(Lf(), Rr()); else if (k === 13) go(B(), Rr()); else go(Lf(), B());
  }
  const out: Q[][] = []; while (next.size) { const s0 = next.keys().next().value as string; let k: string | undefined = s0; const L: Q[] = []; while (k && next.has(k)) { L.push(pt.get(k)!); const n: string = next.get(k)!; next.delete(k); k = n; } if (L.length > 6) out.push(L); }
  return out.map((L) => { let A = L; for (let q = 0; q < 2; q++) A = A.map((p, i): Q => { const a = A[(i + A.length - 1) % A.length], b = A[(i + 1) % A.length]; return [(a[0] + 2 * p[0] + b[0]) / 4, (a[1] + 2 * p[1] + b[1]) / 4]; }); return A; });
};
const area = (L: Q[]) => L.reduce((a, p, i) => { const q = L[(i + 1) % L.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
const inside = (p: Q, L: Q[]) => { let c = false; for (let i = 0, j = L.length - 1; i < L.length; j = i++) if (L[i][1] > p[1] !== L[j][1] > p[1] && p[0] < ((L[j][0] - L[i][0]) * (p[1] - L[i][1])) / (L[j][1] - L[i][1]) + L[i][0]) c = !c; return c; };
const letterGeo = (q: SnowL) => {
  const r = q.row, H = RH[r], W = Math.max(GW[q.ch] * q.h * ROW_SX[r], 2 * RX[r]), b = RX[r] * 0.42, Ls = outline(q.ch, W, H, RX[r], RY[r], b), hole = Ls.filter((L) => Ls.some((K) => K !== L && inside(L[0], K))), gs: THREE.BufferGeometry[] = [];
  for (const L of Ls) { if (hole.includes(L)) continue; const o = area(L) < 0 ? [...L].reverse() : L, sh = new THREE.Shape(o.map(([x, y]) => new THREE.Vector2(x, y))); for (const K of hole) if (inside(K[0], L)) sh.holes.push(new THREE.Path((area(K) > 0 ? [...K].reverse() : K).map(([x, y]) => new THREE.Vector2(x, y)))); const g = new THREE.ExtrudeGeometry(sh, { depth: RD[r] - 2 * b, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 5, curveSegments: 1 }); g.translate(0, 0, -(RD[r] - 2 * b) / 2); gs.push(g); }
  const g = toCreasedNormals(gs.length > 1 ? merge(gs) : gs[0], 0.7), p = g.getAttribute("position"), n = g.getAttribute("normal"), a = new Float32Array(p.count * 3), lo = new THREE.Color("#c9a8f4"), mid = new THREE.Color("#f3e9ff"), hi = new THREE.Color("#ffffff"), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / H; c.copy(lo).lerp(mid, Math.min(1, y / 0.3)).lerp(hi, Math.max(0, Math.min(1, (y - 0.3) / 0.45))); if (n.getY(i) < -0.4) c.lerp(new THREE.Color("#ff9fd8"), 0.55); if (Math.abs(n.getZ(i)) < 0.3 && n.getY(i) < 0.5) c.lerp(new THREE.Color("#8a8cf0"), 0.45); a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};
/** packed snow: a self-glow, fine frost grains, an aurora rim (mint from the left, magenta from the right) */
const snowMat = () => {
  const m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", vertexColors: true, specular: new THREE.Color(0.22, 0.22, 0.24), shininess: 26 })), prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vO;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvO = position;");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vO;\nfloat hG(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }")
      .replace("#include <color_fragment>", `#include <color_fragment>
        vec2 gq = vO.xy * 15.0, gi = floor(gq), gf = fract(gq) - 0.5; vec2 go = vec2(hG(gi), hG(gi + 7.0)) * 0.5 - 0.25; float gr = 0.08 + 0.16 * hG(gi + 3.0); float sp = (1.0 - smoothstep(gr * 0.7, gr, length(gf - go))) * step(0.62, hG(gi + 11.0));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.66, 0.72, 1.0), 0.32 * sp);`)
      .replace("#include <lights_fragment_end>", `#include <lights_fragment_end>
        float fr = pow(1.0 - clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0), 1.6); vec3 au = mix(vec3(1.0, 0.25, 0.85), vec3(0.15, 1.0, 0.72), smoothstep(0.35, -0.35, geometryNormal.x)); totalEmissiveRadiance += diffuseColor.rgb * 0.42 + au * fr * 0.55 * smoothstep(-0.6, 0.2, geometryNormal.y);`);
  };
  m.customProgramCacheKey = () => "cuSnowLetter1"; return m;
};
export class SnowLetters {
  private it: THREE.Mesh[]; private bank: THREE.Mesh | null = null;
  constructor(root: THREE.Object3D) {
    const m = snowMat(), G = new Map<string, THREE.BufferGeometry>(); this.it = SNOW.map((q) => { const k = q.ch + q.row; let g = G.get(k); if (!g) { g = letterGeo(q); G.set(k, g); } const o = mesh(g, m); root.add(o); return o; });
    // the soft snow bank CUTE stands on (only while the back ledge is lower than BASE_Y[1]; it goes away by itself once story LEDGES[1] carries that height)
    const up = BASE_Y[1] - LEDGES[1][1]; if (up > 0.05) { const gs: THREE.BufferGeometry[] = [], hw = LEDGES[1][0]; for (let i = 0; i < 9; i++) { const x = -hw + 0.35 + (i / 8) * (2 * hw - 0.7), e = 1 - Math.pow(Math.abs(i - 4) / 4, 4) * 0.55; gs.push(tint(sph(1, x, 0, 0, 0.72 + 0.12 * hash2(i, 1), up * e * (1 + 0.06 * hash2(i, 2)), 0.62, 28), "#9db4ff")); } const g = merge(gs, true); this.bank = mesh(g, pmat("soft", 0.2)); this.bank.position.set(RIDGE[0], LEDGES[1][1] - 0.02, RIDGE[2] + LEDGES[1][2]); root.add(this.bank); }
  }
  update(on: boolean, f: number) {
    if (this.bank) this.bank.visible = on;
    SNOW.forEach((q, i) => { const s = snowAt(q, f), m = this.it[i]; m.visible = on && s.on; if (!m.visible) return; m.position.set(s.p[0], BASE_Y[q.row] + (s.p[1] - q.p[1]), s.p[2]); m.scale.set(s.sx / ROW_SX[q.row], s.sy, 1); m.rotation.z = s.rz; });
  }
}
