// OWNER: agent b (props). THE CANDY FINISH of every letter + the big egg: smooth bevel normals, a glossy two-tone Phong with a soft sky rim, the painted gloss (one round highlight per stroke +
// a soft inner shade), THE RUBBER (how a letter bends at each spoken egg) and THE LUMPS (what a drained letter becomes: three different soft dough blobs).
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { Ch, GLYPH_W, Q2, outline } from "./glyphs";
import { canvasTex, sph, sm } from "./props_kit";
import { BEAT, SHOTS, smooth } from "./story";

const MC = new Map<string, THREE.MeshPhongMaterial>();
/** vertex-coloured glossy two-tone + self-glow + a soft rim (stronger where the surface looks up) */
export const candy = (glow = 0.26, rim = 0.5, spec = 0.62) => {
  const key = `egCandy${glow}|${rim}|${spec}`; let m = MC.get(key); if (m) return m;
  m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", vertexColors: true, specular: new THREE.Color(spec, spec, spec * 0.94), shininess: spec < 0.3 ? 26 : 85 })); const prev = m.onBeforeCompile, mm = m;
  m.onBeforeCompile = (sh, r) => { prev.call(mm, sh, r); sh.fragmentShader = sh.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * ${glow.toFixed(3)};`)
    .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>\n{ float eFr = pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0.0, 1.0), 2.2); float eUp = dot(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz)); totalEmissiveRadiance += (diffuseColor.rgb * 0.7 + 0.16) * eFr * ${rim.toFixed(3)} * smoothstep(-0.5, 0.9, eUp); }`)
    // (the big flat front never flashes white as a whole: the hot highlight belongs to the round edges)
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vEgZ;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvEgZ = abs(normal.z);");
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vEgZ;").replace("#include <lights_fragment_end>", "#include <lights_fragment_end>\nreflectedLight.directSpecular *= 1.0 - 0.85 * smoothstep(0.9, 1.0, vEgZ);"); };
  m.customProgramCacheKey = () => key; MC.set(key, m); return m;
};

/** smooth normals for an extruded letter: the flat faces stay flat, the round bevel shades like a pillow */
export const pillow = (g: THREE.BufferGeometry) => {
  const p = g.getAttribute("position"), ix = g.index as THREE.BufferAttribute, acc = new Map<string, THREE.Vector3>(), K = (i: number) => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`, a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3(); let zM = 0;
  for (let i = 0; i < p.count; i++) zM = Math.max(zM, Math.abs(p.getZ(i)));
  for (let t = 0; t < ix.count; t += 3) { const I = [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)]; a.fromBufferAttribute(p, I[0]); b.fromBufferAttribute(p, I[1]).sub(a); c.fromBufferAttribute(p, I[2]).sub(a); b.cross(c); if (b.lengthSq() < 1e-16) continue; b.normalize(); if (Math.abs(b.z) > 0.999) continue; for (const i of I) { const k = K(i), v = acc.get(k); if (v) v.add(b); else acc.set(k, b.clone()); } }
  const n = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const z = p.getZ(i), v = acc.get(K(i)); if (Math.abs(z) > zM - 1e-4 || !v) n.set([0, 0, Math.sign(z) || 1], i * 3); else { a.copy(v).normalize(); n.set([a.x, a.y, a.z], i * 3); } }
  g.setAttribute("normal", new THREE.BufferAttribute(n, 3)); return g;
};

// ---------------- the painted gloss ----------------
const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number): Q2[] => Array.from({ length: 16 }, (_, i) => { const a = ((a0 + ((a1 - a0) * i) / 15) * Math.PI) / 180; return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
/** [centre line, width] of the round highlights, upper-left of every stroke (unit box) */
const SHINE: Record<Ch, [Q2[], number][]> = {
  E: [[[[0.105, 0.76], [0.105, 0.36]], 0.05], [[[0.105, 0.25], [0.105, 0.249]], 0.05], [[[0.36, 0.168], [0.6, 0.168]], 0.034]],
  G: [[arc(0.45, 0.5, 0.345, 0.395, 152, 208), 0.052], [arc(0.45, 0.5, 0.345, 0.395, 219, 219.5), 0.05], [arc(0.45, 0.5, 0.24, 0.335, 256, 286), 0.034]],
  T: [[[[0.33, 0.5], [0.33, 0.24]], 0.05], [[[0.33, 0.14], [0.33, 0.139]], 0.05], [[[0.095, 0.9], [0.15, 0.9]], 0.04]],
  H: [[[[0.095, 0.6], [0.095, 0.26]], 0.05], [[[0.095, 0.15], [0.095, 0.149]], 0.05], [[[0.625, 0.28], [0.625, 0.14]], 0.045]],
};
/** the gloss map (full size = the unit box): a soft inner shade along the lower right, round highlights upper left; clipped to the letter's flat front */
export const glossTex = (c: Ch) => canvasTex("egGloss" + c, Math.round(640 * GLYPH_W[c]), 640, (g) => {
  const k = 640, P = outline(c, 0.05, 0.05), path = (dx = 0, dy = 0) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo((x + dx) * k, (1 - y + dy) * k) : g.moveTo((x + dx) * k, (1 - y + dy) * k))); g.closePath(); };
  g.save(); path(); g.clip(); g.filter = "blur(11px)"; g.lineJoin = "round"; g.strokeStyle = "rgba(70,0,60,0.3)"; g.lineWidth = 46; path(0.014, 0.016); g.stroke(); g.globalCompositeOperation = "destination-out"; g.fillStyle = "rgba(0,0,0,0.9)"; path(-0.045, -0.05); g.fill();
  g.globalCompositeOperation = "source-over"; g.filter = "blur(1.2px)"; g.lineCap = "round"; g.strokeStyle = "rgba(255,255,255,0.78)"; for (const [L, w] of SHINE[c]) { g.lineWidth = w * k; g.beginPath(); L.forEach(([x, y], i) => (i ? g.lineTo(x * k, (1 - y) * k) : g.moveTo(x * k, (1 - y) * k))); g.stroke(); }
  g.restore();
});
/** a face / gloss sheet on the letter's front (back = 1: on its back), finely divided so it bends with the letter */
export const sheet = (c: Ch, map: THREE.Texture, z: number, order: number, back = false) => {
  const g = new THREE.PlaneGeometry(GLYPH_W[c], 1, 8, 14); if (back) g.rotateY(Math.PI); g.translate(0, 0.5, back ? -z : z);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -order, polygonOffsetUnits: -order })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; return m;
};

// ---------------- THE RUBBER ----------------
/** bend: sideways lean growing with height; belly: fat in the middle; wave: an S-curve; twist: rad over the height */
export type Rub = { bend: number; belly: number; wave: number; twist: number };
export const RUB0: Rub = { bend: 0, belly: 0, wave: 0, twist: 0 };
const RUB: Record<string, number[][]> = {   // [frame, bend, belly, wave, twist]: one clear new shape per spoken egg
  E: [[93, 0.12, 0, 0, 0], [114, -0.05, 0.16, 0, 0], [135, -0.16, 0, 0, 0.2], [158, 0.05, 0.05, 0.055, 0], [248, -0.2, 0.1, 0, 0], [270, 0, 0, 0, 0]],
  G1: [[93, -0.07, 0, 0, 0], [114, -0.05, 0, 0.035, 0], [135, 0.05, 0.12, 0, 0], [158, 0.03, 0, -0.06, 0], [248, 0.18, 0.12, 0, 0], [270, 0, 0, 0, 0]],
  G2: [[93, -0.12, 0.08, 0, 0], [114, -0.13, 0, 0, 0], [135, -0.12, 0, 0.04, 0], [158, 0.1, 0.18, 0, 0.2], [248, -0.18, 0.1, 0, 0], [270, 0, 0, 0, 0]],
};
/** the letter's rubber shape at frame f: whips over with each word, overshoots, rings out */
export const rubAt = (id: string, f: number): Rub => {
  const K = RUB[id]; if (!K || f < 93 || f >= SHOTS[1].b) return RUB0; let v = [0, 0, 0, 0];
  for (const [f0, ...to] of K) { if (f < f0) break; const d = f - f0, u = d < 4 ? smooth(d / 4) * 1.35 : 1 + 0.35 * Math.exp(-(d - 4) / 5) * Math.cos((d - 4) * 0.75); v = v.map((a, i) => a + (to[i] - a) * u); }
  return { bend: v[0], belly: v[1], wave: v[2], twist: v[3] };
};
export const rubKey = (r: Rub) => (r === RUB0 ? "" : [r.bend, r.belly, r.wave, r.twist].map((v) => v.toFixed(3)).join());
export const rub = (r: Rub, x: number, y: number, z: number, o: THREE.Vector3) => { const X = x * (1 + r.belly * Math.sin(Math.PI * Math.max(0, Math.min(1, y)))), a = r.twist * (y - 0.4), c = Math.cos(a), s = Math.sin(a); return o.set(X * c + z * s + r.bend * y * y + r.wave * Math.sin(y * 5.6), y, z * c - X * s); };

// ---------------- THE LUMPS ----------------
/** w, h (letter heights), lean = the top nods to a side, sag = it spreads at the foot, dent = a soft hollow in its top at dx, nick = a soft dimple in its right side: three clearly different doughy blobs, nothing like a stone slab or an egg */
export type Lump = { w: number; h: number; lean: number; sag: number; dent: number; dx: number; nick?: number; col: string };
export const LUMPS: Record<string, Lump> = {
  E: { w: 0.78, h: 0.98, lean: -0.24, sag: 0.3, dent: 0.1, dx: -0.02, nick: 0.3, col: "#f0d9bd" }, G1: { w: 1.02, h: 0.52, lean: 0.12, sag: 0.16, dent: 0.1, dx: 0.1, col: "#ecc9cf" }, G2: { w: 0.82, h: 0.76, lean: 0.2, sag: 0.24, dent: 0.07, dx: -0.14, col: "#c9dbd2" },
};
const EX = 2.3, EZ = 2.2;
/** the blob's own soft deformation of a point (x, y 0..h, z) */
const dough = (L: Lump, x: number, y: number, z: number, o: THREE.Vector3) => { const u = Math.max(0, Math.min(1, y / L.h)); const nk = 1 - (L.nick ?? 0) * sm(x / 0.2) * Math.exp(-(((u - 0.52) / 0.15) ** 2)); return o.set(x * nk * (1 + L.sag * (1 - u) * (1 - u)) + L.lean * u * u + 0.022 * Math.sin(u * 6.5 + L.dx * 9), y - L.dent * Math.exp(-(((x - L.dx) / 0.17) ** 2)) * sm((u - 0.45) / 0.55), z * (1 + 0.5 * L.sag * (1 - u))); };
/** the lump surface in direction (x, y, z) from its middle */
export const lumpPoint = (L: Lump, x: number, y: number, z: number, k0: number, o: THREE.Vector3) => { const k = k0 * Math.pow(Math.abs(x) ** EX + Math.abs(y) ** EX + Math.abs(z) ** EZ || 1e-6, -1 / EX); return dough(L, x * k * L.w * 0.5, L.h * (0.49 + y * k * 0.5), z * k * 0.25, o); };
const V = new THREE.Vector3();
export const lumpGeo = (L: Lump) => { const g = sph(1, 0, 0, 0, 1, 1, 1, 56), p = g.getAttribute("position"), a = new Float32Array(p.count * 3), c = new THREE.Color(L.col); for (let i = 0; i < p.count; i++) { lumpPoint(L, p.getX(i), p.getY(i), p.getZ(i), 1, V); p.setXYZ(i, V.x, V.y, V.z); const t = 0.8 + 0.26 * (V.y / L.h); a.set([c.r * t, c.g * t * 0.985, c.b * t], i * 3); } g.computeVertexNormals(); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
/** THE TRACE: the letter it was, as a last soft breath of its own colour on the lump's front (gone ~10 frames after the drain; never a carving) */
export const traceMesh = (c: Ch, L: Lump, col: string) => {
  const map = canvasTex("egTrace" + c + col, Math.round(420 * GLYPH_W[c]), 420, (g) => { g.lineJoin = "round"; g.filter = "blur(7px)"; const P = outline(c, 0.06, 0.05); g.fillStyle = g.strokeStyle = col; g.lineWidth = 10; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x * 420, (1 - y) * 420) : g.moveTo(x * 420, (1 - y) * 420))); g.closePath(); g.fill(); g.stroke(); });
  const g = new THREE.PlaneGeometry(1, 1, 18, 18), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const x = p.getX(i) * 1.4, y = p.getY(i) * 1.4, z = Math.pow(Math.max(0, 1 - Math.abs(x) ** EX - Math.abs(y) ** EX), 1 / EZ); dough(L, x * L.w * 0.5, L.h * (0.49 + y * 0.5), z * 0.25 + 0.012, V); p.setXYZ(i, V.x, V.y, V.z); }
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 3; return m;
};
export const traceK = (f: number) => (f < BEAT.drain || f > 322 ? 0 : 1 - smooth((f - 308) / 12));
