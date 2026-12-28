// OWNER: lead (sets). The places of "The sky is full of violet"; only the place of the shot is drawn. TER / TER2 the terrace over the lavender with THE BLUE SHEET (it folds away to the left) and its square flaps, LIGHT, AIR, STROLL, PIN, MAX the air, EYE, BRAIN inside his head, RISE, DANCE, DOOR the party.
import * as THREE from "three";
import { shotAt, PL, Place, PARA, SHEET, HOLE, F0, V3, BEAT, openAt, flapsAt, doorAt, smooth, clamp01, hash2 } from "./story";
import { Bat } from "./ky_bat";
import { freshMat } from "./ky_mat";
import { blk, Rmp } from "./ky_blk";
import { ramp } from "./ky_skit";
import { outline } from "./ky_line";
import { NOINK } from "../bridge/ink";
import { pic, skyTex, landTex, partyTex, holeTex, lidTex, terraceTex, airTex, sunTex, patchTex, roundTex, beamTex, upTex, lightQuad } from "./ky_paint";
const grp = (p: THREE.Object3D, o: V3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...o); p.add(g); return g; };
const mt = () => freshMat(0.06), lit = () => freshMat(0.26);
type Hole = [number, number, number, number];
/** a flat board with square holes, one closed contour round every edge */
const plate = (B: Bat, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, holes: Hole[], c: Rmp, m: THREE.Material, r = 0.03, hr = 0.04) => {
  const rr = (s: THREE.Shape | THREE.Path, a: number, b: number, c0: number, d: number, q: number) => { s.moveTo(a + q, c0); s.lineTo(b - q, c0); s.quadraticCurveTo(b, c0, b, c0 + q); s.lineTo(b, d - q); s.quadraticCurveTo(b, d, b - q, d); s.lineTo(a + q, d); s.quadraticCurveTo(a, d, a, d - q); s.lineTo(a, c0 + q); s.quadraticCurveTo(a, c0, a + q, c0); };
  const S = new THREE.Shape(), bv = Math.min(0.02, (z1 - z0) * 0.3); rr(S, x0 + bv, x1 - bv, y0 + bv, y1 - bv, r); for (const h of holes) { const H = new THREE.Path(); rr(H, h[0] - bv, h[1] + bv, h[2] - bv, h[3] + bv, hr); S.holes.push(H); }
  B.add(ramp(new THREE.ExtrudeGeometry(S, { depth: z1 - z0 - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 8 }), new THREE.Matrix4().makeTranslation(0, 0, z0 + bv), c[0], c[1]), m);
};
const PLUM: Rmp = ["#48205e", "#74367e"], SAFF: Rmp = ["#e88a24", "#ffc84e"], TEAL: Rmp = ["#0c6474", "#1ea09c"], CORAL: Rmp = ["#c8403c", "#f87a56"], CREAM: Rmp = ["#f4cc90", "#fff2cc"], LAV: Rmp = ["#6a2ab8", "#b478f4"], DV: Rmp = ["#3a1490", "#6a2ad0"], MV: Rmp = ["#7a2cd8", "#b468f8"], PINK: Rmp = ["#c0308e", "#f070b8"], WOOD: Rmp = ["#9a4a3a", "#d07a4e"], DWOOD: Rmp = ["#7a3440", "#b05a48"];
const glowQ = (p: THREE.Object3D, x: number, y: number, z: number, w: number, h: number, rot = 0, k = 0.3, col = "#ff9a3a", floor = false) => { const q = lightQuad(p, patchTex(), col); q.scale.set(w, h, 1); q.position.set(x, y, z); if (floor) q.rotation.set(-Math.PI / 2, 0, rot); else q.rotation.z = rot; (q.material as THREE.MeshBasicMaterial).opacity = k; return q; };
/** a broad flat layer of cloud, its top gently wavy, from z0 to z1 */
const wavy = (X: number, y0: number, y1: number, a0: number, a1: number, p0: number, p1: number, z0: number, z1: number) => { const g = new THREE.BoxGeometry(2 * X, 1, z1 - z0, 96, 1, 1), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setY(i, p.getY(i) > 0 ? y1 + a1 * Math.sin(x * 2.1 + p1) : y0 + a0 * Math.sin(x * 2.4 + p0)); p.setZ(i, p.getZ(i) + (z0 + z1) / 2); } return g; };
const bank = (B: Bat, m: THREE.Material, y: number, z0: number, z1: number, c: Rmp, ph: number, a = 0.022, yb = -2.4, X = 4) => B.add(ramp(wavy(X, yb, y, 0, a, 0, ph, z0, z1), new THREE.Matrix4(), c[0], c[1]), m);
/** a layer that hangs in the air: its upper and lower edges are both wavy */
const layer = (B: Bat, m: THREE.Material, y0: number, y1: number, z0: number, z1: number, c: Rmp, ph: number, X = 4, a = 0.03) => B.add(ramp(wavy(X, y0, y1, a, 0, ph + 1, 0, z0, z1), new THREE.Matrix4(), c[0], c[1]), m);

const DARK = new THREE.MeshBasicMaterial({ color: "#12305e", fog: false }), INKM = new THREE.MeshBasicMaterial({ color: "#1a1030", fog: false }), GOLD = new THREE.MeshBasicMaterial({ color: "#ffc648", fog: false });
const flat = (p: THREE.Object3D, w: number, h: number, m: THREE.Material, x: number, y: number, z: number) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(x, y, z); o.layers.set(NOINK); o.frustumCulled = false; p.add(o); return o; };
const GAIN = 1.06;
/** THE BLUE SHEET: n broad planes in one row; open = they fold flat on to each other, all to the left (the right edge travels), a gold hem along the edge */
class Sheet {
  private pg: THREE.BufferGeometry; private n = SHEET.n; private folds: THREE.Mesh[] = []; private hem: THREE.Mesh; private hemI: THREE.Mesh; mat: THREE.MeshBasicMaterial;
  constructor(p: THREE.Object3D) {
    const n = this.n, W = SHEET.x1 - SHEET.x0; this.mat = new THREE.MeshBasicMaterial({ map: skyTex(), fog: false, vertexColors: true, side: THREE.DoubleSide, color: new THREE.Color().setScalar(GAIN) }); this.pg = new THREE.BufferGeometry(); const uv: number[] = [], ix: number[] = []; for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; uv.push(a, 0, b, 0, b, 1, a, 1); const o = i * 4; ix.push(o, o + 1, o + 2, o, o + 2, o + 3); }
    this.pg.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 12), 3)); this.pg.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 12).fill(1), 3)); this.pg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); this.pg.setIndex(ix); void W;
    const m = new THREE.Mesh(this.pg, this.mat); m.layers.set(NOINK); m.frustumCulled = false; p.add(m); const H = SHEET.y1 - SHEET.y0, cy = (SHEET.y0 + SHEET.y1) / 2; for (let i = 1; i < n; i++) this.folds.push(flat(p, 1, H, DARK, 0, cy, 0)); this.hemI = flat(p, 0.115, H, INKM, 0, cy, 0); this.hem = flat(p, 0.075, H, GOLD, 0, cy, 0); this.set(0);
  }
  set(u: number) {
    const n = this.n, w = (SHEET.x1 - SHEET.x0) / n, P = this.pg.getAttribute("position") as THREE.BufferAttribute, C = this.pg.getAttribute("color") as THREE.BufferAttribute; let x = SHEET.x0, z = SHEET.z;
    for (let i = 0; i < n; i++) { const k = u <= 0 ? 0 : clamp01(u * 1.75 - 0.75 * (1 - i / (n - 1))), c = 1 - 0.985 * k, x1 = x + w * c, z1 = SHEET.z + (i % 2 ? 0 : 0.15 * Math.sqrt(1 - c * c)), y0 = SHEET.y0, y1 = SHEET.y1; [[x, y0, z], [x1, y0, z1], [x1, y1, z1], [x, y1, z]].forEach((q, j) => P.setXYZ(i * 4 + j, q[0], q[1], q[2])); const s = i % 2 ? 1 + 0.1 * k : 1 - 0.34 * Math.min(1, 2.2 * k); for (let j = 0; j < 4; j++) C.setXYZ(i * 4 + j, s, s, Math.min(1.1, s + 0.12 * k)); if (i < n - 1) { const f = this.folds[i], t = 0.014 * clamp01(k * 9); f.visible = t > 0.001; f.scale.x = Math.max(1e-4, t); f.position.x = x1; f.position.z = z1 + 0.004; } x = x1; z = z1; }
    P.needsUpdate = true; C.needsUpdate = true; this.hem.visible = this.hemI.visible = u > 0.001; this.hem.position.set(x, this.hem.position.y, z + 0.01); this.hemI.position.set(x, this.hemI.position.y, z + 0.008);
  }
}
/** a square flap in the sheet, hinged at its right side */
class FlapM {
  private g: THREE.Group; private lid: THREE.Group; private gl: THREE.Mesh; private hx: number; private x: number; private y: number; private h: number;
  constructor(p: THREE.Object3D, o: { x: number; y: number; h: number }) {
    const { x, y, h } = o, z = SHEET.z; this.hx = x + h; this.x = x; this.y = y; this.h = h; this.g = grp(p); this.gl = glowQ(this.g, x, y, z + 0.005, h * 3.0, h * 3.0, 0, 0.0, "#b45aff"); flat(this.g, 2 * h + 0.036, 2 * h + 0.036, INKM, x, y, z + 0.008); flat(this.g, 2 * h, 2 * h, new THREE.MeshBasicMaterial({ map: holeTex(), fog: false, color: new THREE.Color().setScalar(1.12) }), x, y, z + 0.012);
    // the thickness of the sheet: a light edge at the bottom and on the left
    flat(this.g, 2 * h, 0.03, new THREE.MeshBasicMaterial({ color: "#bfe8ff", fog: false }), x, y - h + 0.015, z + 0.016); flat(this.g, 2 * h, 0.008, INKM, x, y - h + 0.032, z + 0.017);
    this.lid = grp(this.g, [this.hx, y, z + 0.07]); const sg = new THREE.PlaneGeometry(2 * h, 2 * h), uv = sg.getAttribute("uv") as THREE.BufferAttribute, W = SHEET.x1 - SHEET.x0, H = SHEET.y1 - SHEET.y0; for (let i = 0; i < 4; i++) uv.setXY(i, (x - h + uv.getX(i) * 2 * h - SHEET.x0) / W, (y - h + uv.getY(i) * 2 * h - SHEET.y0) / H);
    const add = (g: THREE.BufferGeometry, m: THREE.Material, zz: number) => { const q = new THREE.Mesh(g, m); q.position.set(-h, 0, zz); q.layers.set(NOINK); q.frustumCulled = false; this.lid.add(q); return q; }; add(sg, new THREE.MeshBasicMaterial({ map: skyTex(), fog: false, color: new THREE.Color().setScalar(GAIN) }), 0.004); const e = add(new THREE.PlaneGeometry(2 * h + 0.03, 2 * h + 0.03), INKM, 0); e.material = new THREE.MeshBasicMaterial({ color: "#1a1030", fog: false, side: THREE.DoubleSide }); const b = add(new THREE.PlaneGeometry(2 * h - 0.006, 2 * h - 0.006), new THREE.MeshBasicMaterial({ map: lidTex(), fog: false, color: new THREE.Color().setScalar(1.0) }), -0.004); b.rotation.y = Math.PI;
  }
  set(k: number) { this.g.visible = k > 0.004; this.lid.rotation.y = THREE.MathUtils.degToRad(97 * k); (this.gl.material as THREE.MeshBasicMaterial).opacity = 0.32 * clamp01(k); void this.x; void this.y; void this.h; }
}
/** THE TERRACE. 1 = behind the parapet (the hook), 2 = the whole figure on the planks */
class Terrace {
  root = new THREE.Group(); private sheet: Sheet; private flaps: FlapM[]; private party: THREE.Group;
  constructor(private place: "ter" | "ter2") {
    const R = grp(this.root, PL[place]), m = mt(), two = place === "ter2"; this.party = grp(R); if (!two) { pic(this.party, partyTex(), 8, 8, -4, -0.6, -3.4, { gain: 1.1 }); pic(this.party, terraceTex("a", 1.97, 1.44), 4.8, 0.73, -2.4, 1.42, -2.3, { clear: true, order: 1, gain: 1.06 }); pic(this.party, terraceTex("b", 1.16, 0.5), 4.8, 0.86, -2.4, 0.4, -2.0, { clear: true, order: 1, gain: 1.06 }); }
    this.sheet = new Sheet(R); this.flaps = (two ? [{ x: -0.85, y: 1.62, h: 0.2 }, { x: -0.38, y: 1.74, h: 0.2 }] : [F0]).map((o) => new FlapM(R, o));
    pic(R, landTex(two ? "2" : "1", two ? -0.16 : 0), 5.6, 2.4, -2.8, -0.9, -1.4, { clear: true, order: 2, gain: 1.06 });
    if (!two) { const B = new Bat(), y = PARA.y, z0 = PARA.z0, z1 = PARA.z1; blk(B, -2.4, 2.4, -0.4, y - 0.05, z0 + 0.03, z1 - 0.02, WOOD, 0.02, m); blk(B, -2.4, 2.4, y - 0.08, y, z0, z1, SAFF, 0.02, m); blk(B, -2.4, 2.4, 0.5, 0.55, z1 - 0.03, z1 + 0.01, SAFF, 0.012, m); for (let i = -3; i <= 3; i++) blk(B, i * 0.46 - 0.2, i * 0.46 + 0.2, -0.2, 0.47, z1 - 0.04, z1 + 0.005, DWOOD, 0.02, m);
      // the lavender in its long box in front
      for (let i = -5; i <= 5; i++) blk(B, i * 0.3 - 0.142, i * 0.3 + 0.142, -0.4, 0.33 + 0.03 * hash2(i, 4), z1 + 0.05, z1 + 0.2, i % 2 ? LAV : ["#8038cc", "#d09aff"], 0.03, m); blk(B, -2.4, 2.4, -0.8, 0.1, z1 + 0.14, z1 + 0.26, TEAL, 0.02, m); blk(B, -2.4, 2.4, 0.08, 0.13, z1 + 0.12, z1 + 0.28, SAFF, 0.012, m); outline(B.build(R, true), 0.004);
      // two broad square posts far left and right, outside the faces
    } else {
      const B = new Bat(); blk(B, -3, 3, -0.4, 0.44, -0.62, -0.42, ["#b0808a", "#e8c0b0"], 0.02, m); blk(B, -3, 3, 0.42, 0.5, -0.66, -0.38, CREAM, 0.02, m); for (let j = 0; j < 2; j++) for (let i = -5; i <= 5; i++) blk(B, i * 0.52 + (j ? 0.26 : 0) - 0.235, i * 0.52 + (j ? 0.26 : 0) + 0.235, 0.03 + j * 0.2, 0.2 + j * 0.2, -0.43, -0.4, (i + j) % 3 ? ["#a87484", "#d8a8a0"] : ["#8a5a88", "#b888a8"], 0.02, m); outline(B.build(R, true), 0.004);
      const D = new Bat(); for (let i = -7; i <= 7; i++) blk(D, i * 0.44 - 0.216, i * 0.44 + 0.216, -0.2, 0, -0.42, 0.36, i % 2 ? ["#b85a30", "#e89a50"] : ["#c86a38", "#f4ac60"], 0.01, m); blk(D, -3.4, 3.4, -0.2, 0.012, 0.36, 0.42, SAFF, 0.006, m); blk(D, -3.4, 3.4, -0.2, 0.006, 0.42, 1.06, WOOD, 0.006, m); blk(D, -3.4, 3.4, -0.3, 0.03, 1.06, 1.14, SAFF, 0.012, m); for (let i = -4; i <= 4; i++) blk(D, i * 0.34 - 0.16, i * 0.34 + 0.16, -0.6, 0.06 + 0.03 * hash2(i, 2), 1.18, 1.34, i % 2 ? LAV : ["#8038cc", "#d09aff"], 0.03, m); outline(D.build(R, false), 0.004); }
  }
  update(f: number) { const u = openAt(f); this.sheet.set(u); this.party.visible = u > 0.001; const L = flapsAt(f); this.flaps.forEach((q, i) => q.set(L[i] ? L[i].k : 0)); void this.place; }
}
/** the open air: a painted picture, a broad floor of cloud, its edge the ground of the words */
class Air {
  root = new THREE.Group();
  constructor(place: Place, map: THREE.Texture, y: number, L: [number, number, Rmp][], top = 0.0, pz = -3) {
    const R = grp(this.root, PL[place]), m = mt(); pic(R, map, 8, 9, -4, -2.6 + top, pz, { gain: 1.06 }); const B = new Bat(); L.forEach(([dy, z, c], i) => bank(B, m, y + dy, z - 0.7, z, c, i * 1.7 + 0.4, i ? 0.03 : 0.008)); for (let i = -6; i <= 6; i++) blk(B, i * 0.46 - 0.215, i * 0.46 + 0.215, y - 2, y + L[1][0] - (place === "air" || place === "stroll" ? 0.07 : 0.13) + 0.03 * hash2(i, 7), L[1][1] + 0.02, L[1][1] + 0.12, i % 2 ? L[2][2] : L[0][2], 0.03, m); outline(B.build(R, true), 0.004); if (place === "air") pic(R, beamTex(), 6, 7, -3, -0.6, -1.2, { clear: true, order: 1, gain: 1.1 });
  }
  update(_f: number) { /* still */ }
}
class Eye {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.eye), m = mt(), z = -1.15, B = new Bat();
    blk(B, -3, 3, -0.2, 1.58, z - 0.1, z, ["#138a8c", "#2fb8a8"], 0.01, m); blk(B, -3, 3, 1.5, 1.6, z, z + 0.08, CREAM, 0.012, m); blk(B, -3, 3, 1.6, 2.16, z - 0.1, z + 0.02, PLUM, 0.01, m); blk(B, -3, 3, 2.14, 2.22, z, z + 0.1, SAFF, 0.012, m); blk(B, -3, 3, 2.22, 4, z - 0.1, z + 0.05, CORAL, 0.02, m); for (const x of [-1.25, 1.25]) blk(B, x - 0.13, x + 0.13, -0.2, 4, z, z + 0.16, SAFF, 0.02, m); for (const x of [-0.37, 0.37]) blk(B, x - 0.03, x + 0.03, 0.4, 1.52, z, z + 0.05, CREAM, 0.012, m);
    blk(B, -3, 3, 2.62, 2.72, z, z + 0.12, SAFF, 0.012, m); outline(B.build(R, true), 0.004);
    // the one long desk
    const D = new Bat(); blk(D, -1.6, 1.6, -0.1, 0.7, -0.5, -0.26, CORAL, 0.02, m); blk(D, -1.6, 1.6, 0.68, 0.77, -0.54, -0.2, SAFF, 0.02, m); for (let i = -2; i <= 2; i++) blk(D, i * 0.63 - 0.28, i * 0.63 + 0.28, 0.12, 0.6, -0.27, -0.235, ["#9a2c4a", "#c8486a"], 0.02, m); blk(D, -1.6, 1.6, -0.1, 0.08, -0.28, -0.22, PLUM, 0.012, m); outline(D.build(R, true), 0.004);
    const G = new Bat(); blk(G, -3.4, 3.4, -0.2, 0, -1.2, 0.36, ["#e0a050", "#ffd890"], 0.01, m); blk(G, -3.4, 3.4, -0.2, 0.012, 0.36, 0.43, SAFF, 0.006, m); blk(G, -3.4, 3.4, -0.2, 0.006, 0.43, 1.05, TEAL, 0.006, m); blk(G, -3.4, 3.4, -0.2, 0.012, 1.05, 1.13, SAFF, 0.006, m); for (let i = -4; i <= 4; i++) blk(G, i * 0.56 - 0.262, i * 0.56 + 0.262, -0.2, 0.008, 1.14, 1.7, i % 2 ? CORAL : PLUM, 0.01, m); outline(G.build(R, false), 0.004); glowQ(R, 0, 0.014, 0.12, 1.3, 0.5, 0, 0.35, "#ffb84a", true);
  }
  update(_f: number) { /* still */ }
}
/** THE BRAIN'S OFFICE, twice: in its own colours and, after the stamp, all blue */
class Brain {
  root = new THREE.Group(); private a: THREE.Group; private b: THREE.Group;
  constructor() {
    const R = grp(this.root, PL.brain), make = (C: Rmp[], F1: Rmp[], back: Rmp) => { const G = grp(R), m = mt(), B = new Bat(); C.forEach((c, i) => { const w = 1.24 - i * 0.17, y = 2.62 - i * 0.2, z = -0.7 - i * 0.16; blk(B, -3, -w, -0.4, 4.4, z - 0.1, z, c, 0.02, m); blk(B, w, 3, -0.4, 4.4, z - 0.1, z, c, 0.02, m); blk(B, -3, 3, y, 4.6, z - 0.11, z - 0.01, c, 0.02, m); }); blk(B, -3, 3, -0.4, 4.4, -1.6, -1.5, back, 0.01, lit()); for (const [x, y, w] of [[-0.42, 0.98, 0.44], [0.42, 1.24, 0.3]]) { void x; void y; void w; } blk(B, -0.8, 0.8, 0.0, 0.5, -1.5, -1.36, F1[2], 0.02, m); blk(B, -0.85, 0.85, 0.5, 0.57, -1.5, -1.32, F1[1], 0.012, m); outline(B.build(G, true), 0.004);
      const D = new Bat(); blk(D, -3.4, 3.4, -0.2, 0, -1.6, 0.36, F1[0], 0.01, m); blk(D, -3.4, 3.4, -0.2, 0.012, 0.36, 0.43, F1[1], 0.006, m); blk(D, -3.4, 3.4, -0.2, 0.006, 0.43, 1.05, F1[2], 0.006, m); blk(D, -3.4, 3.4, -0.2, 0.012, 1.05, 1.13, F1[1], 0.006, m); for (let i = -4; i <= 4; i++) blk(D, i * 0.5 - 0.235, i * 0.5 + 0.235, -0.2, 0.008, 1.14, 1.7, i % 2 ? F1[3] : F1[2], 0.01, m); outline(D.build(G, false), 0.004); return G; };
    this.a = make([["#5a1f5e", "#8a3478"], ["#a83460", "#d8587a"], ["#e0603e", "#ff9058"], ["#e8983a", "#ffc866"]], [["#c8784a", "#f0b070"], SAFF, PLUM, CORAL], ["#ffc85a", "#ffe9a0"]);
    this.b = make([["#0c2272", "#1a3aa4"], ["#1438a8", "#2a5cd8"], ["#1f5ad8", "#3f8cf8"], ["#3f8cf4", "#74baff"]], [["#2a62d0", "#5a9cf4"], ["#8acaff", "#d0ecff"], ["#122c88", "#1f48b4"], ["#1f5ad8", "#3f8cf8"]], ["#7ac4ff", "#c0e6ff"]);
  }
  update(f: number) { const on = f > BEAT.stamp; this.a.visible = !on; this.b.visible = on; }
}
const lanterns = (R: THREE.Object3D, L: number[][]) => { const B = new Bat(), Q = new Bat(), m = mt(), q = lit(); for (const [x, y, z, s] of L) { blk(B, x - 0.03, x + 0.03, y + s * 0.5, y + 3, z - 0.02, z + 0.02, PINK, 0.005, m); blk(Q, x - s * 0.4, x + s * 0.4, y - s * 0.42, y + s * 0.42, z - s * 0.3, z + s * 0.3, ["#ffa82e", "#fff0a0"], 0.02, q); for (const e of [-1, 1]) blk(B, x - s * 0.48, x + s * 0.48, y + e * s * 0.46 - s * 0.08, y + e * s * 0.46 + s * 0.08, z - s * 0.36, z + s * 0.36, PINK, 0.012, m); } outline(B.build(R, false), 0.004); outline(Q.build(R, false), 0.004); for (const [x, y, z, s] of L) { const q = lightQuad(R, roundTex(), "#ffa040"); q.scale.set(s * 4.4, s * 4.4, 1); q.position.set(x, y, z - s * 0.4); (q.material as THREE.MeshBasicMaterial).opacity = 0.5; }; };
class Rise {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.rise), m = mt(); pic(R, upTex(), 7, 9, -3.5, -9.3, -1.2, { gain: GAIN }); pic(R, partyTex(), 9.6, 9.6, -4.8, -1.6, -3.4, { gain: 1.1 });
    { const B = new Bat(); bank(B, m, 1.24, -1.8, -1.35, MV, 0.4, 0.012, -0.2); bank(B, m, 1.12, -1.34, -1.28, SAFF, 0.4, 0.012, 1.0); bank(B, m, 0.58, -1.0, -0.55, PINK, 1.4, 0.012, -0.2); bank(B, m, 0.46, -0.54, -0.48, SAFF, 1.4, 0.012, 0.3); outline(B.build(R, true), 0.004); }
    // the dance floor lies right on the blue: its edge, then the blue sheet itself, cut through
    { const B = new Bat(); for (let i = -5; i <= 5; i++) for (let k = 0; k < 2; k++) blk(B, i * 0.5 - 0.24, i * 0.5 + 0.24, -0.1, 0, -0.44 + k * 0.42, -0.04 + k * 0.42, (i + k) % 2 ? SAFF : PINK, 0.012, m); blk(B, -4, 4, -0.09, 0.012, 0.38, 0.45, SAFF, 0.012, m); blk(B, -4, 4, -0.46, -0.08, -0.5, 0.42, DV, 0.01, m); layer(B, m, -0.72, -0.45, -1.1, 0.47, ["#6ac8ff", "#c8f0ff"], 0.6); layer(B, m, -0.92, -0.66, -1.15, 0.43, ["#3a9cf4", "#6ac4ff"], 2.4); outline(B.build(R, true), 0.004); }
    lanterns(R, [[-0.82, 2.38, -0.9, 0.3], [0.84, 2.3, -0.9, 0.32], [0.02, 2.62, -1.2, 0.26]]);
  }
  update(_f: number) { /* still: the camera climbs */ }
}
class Dance {
  root = new THREE.Group();
  constructor() {
    const R = grp(this.root, PL.dance), m = mt(); pic(R, partyTex(), 8, 8, -3.2, -1.3, -3, { gain: 1.1 }); { const B = new Bat(); bank(B, m, 0.62, -1.3, -0.9, MV, 2.4, 0.02, -0.4); bank(B, m, 0.4, -0.88, -0.6, PINK, 0.6, 0.02, -0.4); outline(B.build(R, true), 0.004); }
    { const B = new Bat(); for (let i = -4; i <= 4; i++) blk(B, i * 0.42 - 0.2, i * 0.42 + 0.2, -0.1, 0, -0.5, 0.4, i % 2 ? SAFF : ["#e04a9a", "#ff8ac8"], 0.012, m); blk(B, -3, 3, -0.4, -0.02, -0.5, 0.42, DV, 0.012, m); blk(B, -3, 3, -0.08, 0.004, 0.4, 0.46, SAFF, 0.012, m); for (let i = -4; i <= 4; i++) blk(B, i * 0.42 - 0.2, i * 0.42 + 0.2, -1.2, -0.38, 0.4, 0.52, i % 2 ? ["#c0308e", "#f070b8"] : ["#e88a24", "#ffc84e"], 0.02, m); outline(B.build(R, true), 0.004); }
    lanterns(R, [[-0.52, 1.5, -0.8, 0.34], [0.56, 1.62, -0.8, 0.36]]);
  }
  update(_f: number) { /* still */ }
}
/** THE DOOR: from inside the party; the wall is the back of the blue sheet */
class Door {
  root = new THREE.Group(); private lid: THREE.Group;
  constructor() {
    const R = grp(this.root, PL.door), m = mt(), H: Hole = [HOLE.x - HOLE.w, HOLE.x + HOLE.w, HOLE.y0, HOLE.y1], z = HOLE.z; pic(R, skyTex(), 5.2, 5.2, -2.3, -0.9, -1.6, { gain: GAIN });
    { const B = new Bat(); plate(B, -3, 3, -0.4, 3.6, z - 0.08, z, [H], ["#5a1cc0", "#7c34e4"], m); outline(B.build(R, true), 0.004, 1, true); const Q = new Bat(); plate(Q, H[0] - 0.085, H[1] + 0.085, H[2] - 0.085, H[3] + 0.085, z - 0.02, z + 0.05, [H], SAFF, m, 0.03, 0.02); outline(Q.build(R, true), 0.004, 1, true); }
    { const B = new Bat(); layer(B, m, 2.42, 4, z, z + 0.05, MV, 0.5, 3, 0.03); layer(B, m, 2.66, 4, z + 0.02, z + 0.08, PINK, 2.0, 3, 0.03); for (const sd of [-1, 1]) for (const y of [1.0, 1.62]) blk(B, sd * 1.0 - 0.34, sd * 1.0 + 0.34, y, y + 0.5, z, z + 0.02, ["#4a14a4", "#6826c8"], 0.03, m); outline(B.build(R, true), 0.004); }
    { const B = new Bat(); layer(B, m, 0.3, 0.72, z, z + 0.04, PINK, 1.2, 3, 0.02); bank(B, m, 0.66, z, z + 0.05, MV, 0.8, 0.03, -0.3, 3); outline(B.build(R, true), 0.004); } lanterns(R, [[0.66, 1.42, 0.12, 0.2]]);
    // the step in front: the violet ones stand on it, its front is the ground of the words
    { const B = new Bat(); blk(B, -3, 3, -0.4, 0.47, 0.1, 0.6, ["#c0308e", "#e858a8"], 0.02, m); blk(B, -3, 3, 0.44, 0.5, 0.06, 0.63, SAFF, 0.016, m); blk(B, -3, 3, 0.02, 0.08, 0.58, 0.63, SAFF, 0.012, m); for (let i = -4; i <= 4; i++) blk(B, i * 0.46 - 0.21, i * 0.46 + 0.21, -0.8, -0.02, 0.56, 0.64, i % 2 ? DV : MV, 0.02, m); outline(B.build(R, true), 0.004); }
    this.lid = grp(R, [H[0], (H[2] + H[3]) / 2, z + 0.055]); const w = H[1] - H[0], h = H[3] - H[2]; { const B = new Bat(); blk(B, 0, w, -h / 2, h / 2, -0.012, 0.018, ["#5a1cc0", "#7c34e4"], 0.01, m); blk(B, 0.07, w - 0.07, -h / 2 + 0.07, h / 2 - 0.07, 0.01, 0.03, ["#4a14a4", "#6826c8"], 0.01, m); blk(B, 0.0, w, -h / 2, h / 2, -0.032, -0.01, ["#5ac0ff", "#1f86f4"], 0.01, lit()); outline(B.build(this.lid, true), 0.004); }
  }
  update(f: number) { this.lid.rotation.y = THREE.MathUtils.degToRad(-100 * doorAt(f)); void smooth; }
}
export class Sets {
  root = new THREE.Group(); private on: Record<Place, { root: THREE.Group; update: (f: number) => void }>;
  constructor() {
    const W: [string, string, string] = ["#ffffff", "#e4f8ff", "#b4e4f8"], gl: [string, string] = ["#8ad4f4", "#e4faff"];
    this.on = { ter: new Terrace("ter"), ter2: new Terrace("ter2"), light: new Air("light", sunTex(), 0.3, [[0, 0.1, ["#8a2a6a", "#e05a86"]], [-0.52, 0.3, ["#c8503a", "#ff9a5a"]], [-0.95, 0.5, ["#5a1f6a", "#a03a80"]]]),
      air: new Air("air", airTex("a", ["#fff0b4", "#c4f4dc", "#6adcf0", "#2ab0ec", "#1a86dc", "#1766c4"], W, gl, [-1.4, 3.6, "#fff4b0"]), -0.17, [[0, 0.5, ["#2a7ac8", "#8ad4f4"]], [-0.42, 0.75, ["#c4ecff", "#ffffff"]], [-0.72, 0.95, ["#1f66b8", "#4aa4e4"]]]),
      stroll: new Air("stroll", airTex("s", ["#ffe0a0", "#b4f0d0", "#4acce4", "#1f9ce4", "#1a78d4", "#1458b8"], W, gl, [1.6, 0.8, "#ffe48a"]), 0, [[0, 0.55, ["#1c6ab4", "#6ac4ec"]], [-0.46, 0.8, ["#ffd890", "#fff4cc"]], [-0.74, 0.98, ["#e8885a", "#ffb87a"]]], -0.2),
      pin: new Air("pin", airTex("p", ["#fff0a8", "#ffd06a", "#ff9a5a", "#f4687a", "#c8489a", "#8a34a8"], ["#fff0c8", "#ffd49a", "#ffb07a"], ["#ffb088", "#fff0d0"], [0.8, 1.0, "#fff4b0"]), 0.48, [[0, 0.3, ["#a8305a", "#f07a5a"]], [-0.56, 0.5, ["#ffc85a", "#fff0b4"]], [-0.86, 0.7, ["#c04a4a", "#ff8a5a"]]], 0.4),
      max: new Air("max", airTex("m", ["#fff6a0", "#d4f49a", "#7ae8c0", "#38d0d0", "#18a8c8", "#0c7cac"], ["#f4fff0", "#c8f8e4", "#90e8d4"], ["#8ae4dc", "#f0fff4"], [-0.6, 1.2, "#fffcc0"]), 0.34, [[0, 0.5, ["#0a6a84", "#26b4ac"]], [-0.66, 0.75, ["#fff0a0", "#ffffe0"]], [-1.0, 0.95, ["#f0963a", "#ffc85a"]]], 0.3, -3.2),
      eye: new Eye(), brain: new Brain(), rise: new Rise(), dance: new Dance(), door: new Door() };
    for (const o of Object.values(this.on)) this.root.add(o.root);
  }
  update(_id: number, f: number) { const p = shotAt(f).place; for (const [q, o] of Object.entries(this.on)) o.root.visible = q === p; this.on[p].update(f); }
}
