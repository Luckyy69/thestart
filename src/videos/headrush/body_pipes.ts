// OWNER: agent b (interior). THE VEIN PIPES (two fat translucent blue-purple return pipes from the pool's right end up to the
// heart's RETURNS manifold; their radius is DEFORMED each frame: squeezeAt waves run up them and brass clamp rings ride the
// troughs "like toothpaste tubes"; one-way VALVE flaps flip; red cells drift up inside) and THE TUBE ELEVATOR (a clear
// pneumatic glass tube with brass collars from the pool deck to BRAIN HQ, a bellows pump at its foot that squashes on the
// launch, a piston under the cells, a ding bell at the top, floor signs). All coordinates LOCAL to BODY.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { TUBE_X, TUBE_Z, TUBE_Y0, TUBE_Y1, TUBE_R, HQ_FLOOR, W, neckAt, bodyAt } from "./story";
import { Batch, tmat, pmat, glassMat, boxG, cylY, cylZ, torusZ, sph, rod3 } from "./body_mat";
import * as X from "./body_tex";
import { steamTex } from "./body_heart";
import { cl01, sm, TAU, hash, spr, wig, tint } from "./body_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const VEIN_R2 = 0.17;
const HEADER_Y = 6.0, HEADER_Z = -1.6;
/** the two vein centrelines (LOCAL): up from the pool's right end; vein 1 continues along the header to the bell */
export const VEIN_CURVES: THREE.CatmullRomCurve3[] = [
  new THREE.CatmullRomCurve3([V(2.02, 0.2, -1.8), V(2.02, 1.6, -1.8), V(2.02, 3.4, -1.8), V(2.02, 5.0, -1.78), V(2.02, 5.6, -1.7), V(2.02, HEADER_Y, HEADER_Z)], false, "centripetal"),
  new THREE.CatmullRomCurve3([V(2.44, 0.2, -1.84), V(2.44, 1.6, -1.84), V(2.44, 3.4, -1.84), V(2.44, 5.1, -1.8), V(2.44, 5.7, -1.66), V(2.4, 5.95, -1.6), V(2.28, HEADER_Y, HEADER_Z), V(2.12, HEADER_Y, HEADER_Z), V(1.5, HEADER_Y, HEADER_Z)], false, "centripetal"),
];
export const veinPos = (i: number, s: number) => VEIN_CURVES[i === 1 ? 1 : 0].getPointAt(cl01(s));
/** the squeeze radius multiplier (1 relaxed .. ~0.55 squeezed), waves running UP the pipes */
export const squeezeK = (veins: number, t: number, s: number) => 1 - 0.45 * veins * (0.5 + 0.5 * Math.sin(s * 40 - t * 12));

const NS = 96, NR = 20;
class Vein {
  mesh: THREE.Mesh; pos: Float32Array; base: { p: THREE.Vector3; r: THREE.Vector3; u: THREE.Vector3 }[] = []; g: THREE.BufferGeometry;
  constructor(public i: number) {
    const c = VEIN_CURVES[i], up = new THREE.Vector3(0, 1, 0);
    for (let k = 0; k <= NS; k++) {
      const s = k / NS, p = c.getPointAt(s), T = c.getTangentAt(s), Rv = new THREE.Vector3().crossVectors(T, Math.abs(T.y) > 0.97 ? new THREE.Vector3(0, 0, 1) : up);
      if (Rv.lengthSq() < 1e-6) Rv.set(1, 0, 0); Rv.normalize(); const U = new THREE.Vector3().crossVectors(Rv, T).normalize();
      this.base.push({ p, r: Rv, u: U });
    }
    this.pos = new Float32Array((NS + 1) * NR * 3);
    const idx: number[] = [];
    for (let k = 0; k < NS; k++) for (let j = 0; j < NR; j++) { const a = k * NR + j, b = k * NR + ((j + 1) % NR), cc = (k + 1) * NR + j, d = (k + 1) * NR + ((j + 1) % NR); idx.push(a, b, cc, b, d, cc); }
    this.g = new THREE.BufferGeometry(); this.g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); this.g.setIndex(idx);
    this.mesh = new THREE.Mesh(this.g, glassMat("#7a6ad8", 0.5, 0.55, "vein")); this.mesh.layers.set(NOINK); this.mesh.renderOrder = 4; this.mesh.frustumCulled = false;
  }
  radius(veins: number, t: number, s: number) {
    const k = squeezeK(veins, t, s); return VEIN_R2 * k * (1 + 0.22 * (1 - k) * 0.6);
  }
  update(veins: number, t: number) {
    for (let k = 0; k <= NS; k++) {
      const s = k / NS, B = this.base[k], r = this.radius(veins, t, s);
      for (let j = 0; j < NR; j++) { const a = (j / NR) * TAU, ca = Math.cos(a) * r, sa = Math.sin(a) * r, o = (k * NR + j) * 3; this.pos[o] = B.p.x + B.r.x * ca + B.u.x * sa; this.pos[o + 1] = B.p.y + B.r.y * ca + B.u.y * sa; this.pos[o + 2] = B.p.z + B.r.z * ca + B.u.z * sa; }
    }
    (this.g.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; this.g.computeVertexNormals();
  }
}
const NRING = 8, NCELL = 14, NVALVE = 3;
export class VeinProp {
  root = new THREE.Group();
  private veins = [new Vein(0), new Vein(1)]; private rings: THREE.InstancedMesh; private cells: THREE.InstancedMesh; private flaps: THREE.Mesh[] = [];
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private z = new THREE.Vector3(0, 0, 1); private pv = new THREE.Vector3(); private sv = new THREE.Vector3(); private col = new THREE.Color();
  constructor() {
    const R = this.root, B = new Batch();
    this.veins.forEach((v) => R.add(v.mesh));
    // brass sleeves at the base + top, the horizontal manifold link at the foot, valve housings with flaps
    for (let i = 0; i < 2; i++) {
      const c = VEIN_CURVES[i], p0 = c.getPointAt(0), p1 = c.getPointAt(1);
      B.add(cylY(VEIN_R2 * 1.5, 0.1, p0.x, p0.y - 0.02, p0.z, 22), "#d9a63a", "brass"); B.add(cylY(VEIN_R2 * 1.28, 0.2, p0.x, p0.y + 0.12, p0.z, 22), "#b8452e", "gloss");
      B.add(cylY(VEIN_R2 * 1.5, 0.08, p0.x, 0.06, p0.z, 22), "#8a6a3a", "brass");
      if (i === 0) B.add(sph(VEIN_R2 * 1.35, p1.x, p1.y, p1.z, 1, 1, 1, 14), "#d9a63a", "brass");
      for (let k = 0; k < NVALVE; k++) {
        const s = 0.2 + k * 0.28, p = c.getPointAt(s), T = c.getTangentAt(s);
        const hg = new THREE.CylinderGeometry(VEIN_R2 * 1.2, VEIN_R2 * 1.2, 0.1, 20); hg.rotateX(0); hg.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), T)); hg.translate(p.x, p.y, p.z);
        B.add(hg, "#c9922e", "brass");
        for (const sg of [-1, 1]) { const hg2 = new THREE.CylinderGeometry(VEIN_R2 * 1.28, VEIN_R2 * 1.28, 0.03, 20); hg2.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), T)); hg2.translate(p.x + T.x * 0.065 * sg, p.y + T.y * 0.065 * sg, p.z + T.z * 0.065 * sg); B.add(hg2, "#e8c35a", "brass"); }
        // the flap: a half-disc hinged on the pipe's side (inside), rotates about its hinge
        const flap = new THREE.Mesh(halfDisc(VEIN_R2 * 0.85), pmat("gloss")); flap.position.set(p.x, p.y, p.z); flap.userData = { i, k, T: T.clone() }; flap.frustumCulled = false; this.flaps.push(flap); R.add(flap);
        // a tiny brass maker's plate on the housing front
        B.add(boxG(0.1, 0.05, 0.012, p.x, p.y, p.z + VEIN_R2 * 1.24 + 0.006), "#f2d27a", "brass");
      }
    }
    // the manifold header + elbows + the foot link from the pool
    B.add(cylY(VEIN_R2 * 1.5, 0.12, 1.5 + 0.0, HEADER_Y, HEADER_Z, 24), "#d9a63a", "brass");
    B.add(rod3([1.72, 0.2, -1.8], [2.44, 0.2, -1.84], 0.13, 14), "#7a6ad8", "gloss"); B.add(cylX2(0.17, 0.1, 1.64, 0.2, -1.8), "#d9a63a", "brass");
    B.add(cylX2(0.2, 0.2, 1.5, 0.2, -1.8, 0.13), "#d9a63a", "brass");
    B.build(R);
    // clamp rings (instanced tori), cells (instanced flattened red spheres)
    const tg = new THREE.TorusGeometry(1, 0.1, 10, 28);
    this.rings = new THREE.InstancedMesh(tg, twoTone(new THREE.MeshPhongMaterial({ color: "#e8c35a", specular: new THREE.Color(1, 0.9, 0.6), shininess: 100 })), NRING * 2); this.rings.frustumCulled = false; R.add(this.rings);
    this.cells = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 12, 8), twoTone(new THREE.MeshPhongMaterial({ color: "#ff3a4e", specular: new THREE.Color(0.9, 0.7, 0.7), shininess: 70, emissive: new THREE.Color(0.25, 0.02, 0.05) })), NCELL * 2); this.cells.frustumCulled = false; R.add(this.cells);
    void tint; void hash; void sm; void wig; void spr; void ctex;
  }
  update(id: number, t: number) {
    const N = neckAt(id, t), v = N.veins, ret = bodyAt(id, t).ret;
    this.veins.forEach((vn) => vn.update(v, t));
    // clamp rings ride the wave troughs
    const per = TAU / 40, s0 = (((Math.PI / 2 + 12 * t) / 40) % per + per) % per;
    for (let i = 0; i < 2; i++) for (let n = 0; n < NRING; n++) {
      const s = s0 + n * per * 2 + 0.0, ok = s > 0.02 && s < 0.9, idx = i * NRING + n;
      const k = Math.max(0.001, v) , sc = ok ? 1 : 0;
      if (!ok || v < 0.01) { this.m4.makeScale(0, 0, 0); this.rings.setMatrixAt(idx, this.m4); continue; }
      const c = VEIN_CURVES[i], p = c.getPointAt(Math.min(1, s)), T = c.getTangentAt(Math.min(1, s)), r = this.veins[i].radius(v, t, s) * 1.06 + 0.018;
      this.q.setFromUnitVectors(this.z, T); this.pv.copy(p); this.sv.set(r, r, sm(v * 3) * 1.0 + 0.0 * k * sc);
      this.m4.compose(this.pv, this.q, this.sv); this.rings.setMatrixAt(idx, this.m4);
    }
    this.rings.instanceMatrix.needsUpdate = true;
    // cells drifting up (faster on the shoot), thinning on "less comes back"
    const ph = t * 0.05 + 0.8 * N.shoot + 0.3 * cl01((t - W.veins) / (W.few - W.veins));
    const flow = id === 2 ? 1 - 0.8 * ret : 1;
    for (let i = 0; i < 2; i++) for (let n = 0; n < NCELL; n++) {
      const idx = i * NCELL + n, s = (n / NCELL + ph * (1 + 0.15 * i) + hash(n, i) * 0.03) % 1, vis = cl01(flow * NCELL - n + 0.5), c = VEIN_CURVES[i];
      const p = c.getPointAt(Math.min(0.999, s)), T = c.getTangentAt(Math.min(0.999, s)), rr = this.veins[i].radius(v, t, s) * 0.55;
      const a = hash(n, i + 7) * TAU, ox = Math.cos(a) * rr * (0.3 + 0.7 * hash(n, 3)), oy = Math.sin(a) * rr * (0.3 + 0.7 * hash(n, 4));
      const bb = this.veins[i].base[Math.round(s * NS)] ?? this.veins[i].base[0];
      this.pv.set(p.x + bb.r.x * ox + bb.u.x * oy, p.y + bb.r.y * ox + bb.u.y * oy, p.z + bb.r.z * ox + bb.u.z * oy);
      this.q.setFromUnitVectors(this.z, T); const cr = 0.07 * vis * (0.6 + 0.5 * (this.veins[i].radius(v, t, s) / VEIN_R2));
      this.sv.set(cr, cr, cr * 0.5); this.m4.compose(this.pv, this.q, this.sv); this.cells.setMatrixAt(idx, this.m4);
    }
    this.cells.instanceMatrix.needsUpdate = true;
    // valve flaps: lazy flutter normally, wide open while the blood is pushed up, snap closed behind it
    for (const f of this.flaps) {
      const { i, k, T } = f.userData as { i: number; k: number; T: THREE.Vector3 };
      const open = 0.35 + 0.25 * Math.sin(t * 1.6 + i * 2 + k) + 0.8 * v * (0.5 + 0.5 * Math.sin(t * 12 - (0.2 + k * 0.28) * 40));
      this.q.setFromUnitVectors(new THREE.Vector3(0, 1, 0), T); f.quaternion.copy(this.q); f.rotateX(-open);
      f.position.copy(VEIN_CURVES[i].getPointAt(0.2 + k * 0.28));
    }
  }
}
const cylX2 = (r: number, h: number, x: number, y: number, z: number, r2 = r) => { const g = new THREE.CylinderGeometry(r2, r, h, 22); g.rotateZ(Math.PI / 2); g.translate(x, y, z); return g; };
/** a half-disc leaf, hinge along its flat edge at the origin, extends along +y */
const halfDisc = (r: number) => {
  const s = new THREE.Shape(); s.absarc(0, 0, r, 0, Math.PI, false); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.012, bevelEnabled: false }); g.rotateX(-Math.PI / 2); g.translate(0, 0, 0);
  const c = new THREE.Color("#ffd23a"), n = g.getAttribute("position").count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g;
};

// ============================================================================ THE TUBE ELEVATOR
export const tubePos = (s: number) => V(TUBE_X, TUBE_Y0 + (TUBE_Y1 - TUBE_Y0) * cl01(s), TUBE_Z);
export class TubeProp {
  root = new THREE.Group();
  private bellows: THREE.Group; private piston: THREE.Group; private bell: THREE.Group; private puffs: THREE.Sprite[] = [];
  constructor() {
    const R = this.root, B = new Batch(), L = TUBE_Y1 - TUBE_Y0, x = TUBE_X, z = TUBE_Z, r = TUBE_R;
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 28, 1, true), glassMat("#bfe8ff", 0.2, 0.7, "tube")); glass.position.set(x, TUBE_Y0 + L / 2, z); glass.layers.set(NOINK); glass.renderOrder = 4; glass.frustumCulled = false; R.add(glass);
    // brass collars + riveted flanges every ~1.3 m, the chrome backing rail, wall brackets
    const nC = Math.round(L / 1.3);
    for (let i = 0; i <= nC; i++) { const y = TUBE_Y0 + 0.15 + (i / nC) * (L - 0.3); B.add(cylY(r * 1.12, 0.11, x, y, z, 28), "#d9a63a", "brass"); B.add(cylY(r * 1.18, 0.03, x, y + 0.06, z, 28), "#f2d27a", "brass"); B.add(cylY(r * 1.18, 0.03, x, y - 0.06, z, 28), "#a8782a", "brass"); B.add(boxG(0.1, 0.07, 0.5, x, y, z - 0.3), "#6a6f7c", "paint"); }
    B.add(boxG(0.1, L, 0.04, x, TUBE_Y0 + L / 2, z - 0.4), "#8a90a2", "chrome");
    // the top terminal: an open flared cup + a dinging bell on a post
    B.add(cylY(r * 1.7, 0.1, x, TUBE_Y1 + 0.04, z, 28, r * 1.18), "#d9a63a", "brass"); B.add(cylY(r * 1.75, 0.04, x, TUBE_Y1 + 0.1, z, 28), "#f2d27a", "brass");
    B.add(rod3([x + r * 1.25, TUBE_Y1 - 0.2, z], [x + r * 1.25, TUBE_Y1 + 0.5, z], 0.025, 8), "#9aa0ac", "chrome"); B.add(rod3([x + r * 1.25, TUBE_Y1 + 0.5, z], [x + r * 0.6, TUBE_Y1 + 0.62, z], 0.025, 8), "#9aa0ac", "chrome");
    // floor signs on the front of the tube at each level (arrows up toward the next)
    const signs: [string, number, boolean][] = [["LEGS", 0.95, true], ["HEART", 5.55, true], ["NECK", 9.65, true], ["BRAIN", 12.7, true]];
    for (const [nm, y, up] of signs) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.145), tmat(X.tubeSignTex(nm, up), "paint", 0.3)); m.position.set(x + 0.28, y, z + r * 1.1); m.rotation.y = 0.0; m.frustumCulled = false; R.add(m); B.add(boxG(0.03, 0.03, 0.12, x + 0.28 - 0.18, y, z + r * 1.05 - 0.04), "#8a90a2", "chrome"); B.add(boxG(0.03, 0.03, 0.12, x + 0.28 + 0.18, y, z + r * 1.05 - 0.04), "#8a90a2", "chrome"); }
    const ex = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.9), tmat(ctex("hr_tubeexpress", 128, 512, (g) => { g.fillStyle = "#22313f"; g.fillRect(0, 0, 128, 512); g.save(); g.translate(64, 256); g.rotate(-Math.PI / 2); X.txt(g, "PNEUMATIC EXPRESS ↑ BRAIN", 0, 0, 52, "#ffd23a"); g.restore(); }), "paint", 0.3)); ex.position.set(x - r * 1.0, 2.2, z + r * 1.0 + 0.02); ex.rotation.y = -0.5; ex.frustumCulled = false; R.add(ex);
    B.build(R);
    // the bellows pump at the foot: an accordion of rings that squashes on the launch
    this.bellows = new THREE.Group(); this.bellows.position.set(x, TUBE_Y0 - 0.02, z); R.add(this.bellows);
    const bb = new Batch(); for (let k = 0; k < 7; k++) { const rr = k % 2 ? r * 1.1 : r * 1.38; bb.add(cylY(rr, 0.07, 0, -0.07 - k * 0.07, 0, 24), k % 2 ? "#3a3f55" : "#d9a63a", k % 2 ? "gloss" : "brass"); } bb.add(cylY(r * 1.5, 0.08, 0, -0.62, 0, 24), "#8a6a3a", "brass"); bb.build(this.bellows);
    // the piston under the cells (rubber seal + chrome stem), rides the tube with the shot
    this.piston = new THREE.Group(); R.add(this.piston);
    const pb = new Batch(); pb.add(cylY(r * 0.96, 0.09, 0, 0, 0, 24), "#e8302a", "gloss"); pb.add(cylY(r * 1.0, 0.03, 0, -0.06, 0, 24), "#2a2a30", "rubber"); pb.add(cylY(r * 0.5, 0.05, 0, 0.07, 0, 18), "#f2d27a", "brass"); pb.build(this.piston);
    this.bell = new THREE.Group(); this.bell.position.set(x + r * 0.6, TUBE_Y1 + 0.62, z); R.add(this.bell);
    const bl = new Batch(); bl.add(new THREE.SphereGeometry(0.09, 14, 10, 0, TAU, 0, Math.PI * 0.62), "#f2d27a", "brass"); bl.add(sph(0.025, 0, -0.1, 0, 1, 1, 1, 8), "#6a4a1a", "brass"); bl.build(this.bell);
    for (let i = 0; i < 8; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex(), color: "#ffffff", transparent: true, opacity: 0, depthWrite: false, fog: false })); s.layers.set(NOINK); s.frustumCulled = false; s.visible = false; R.add(s); this.puffs.push(s); }
  }
  update(id: number, t: number) {
    const N = neckAt(id, t), r = TUBE_R;
    // launch kick at W.blood2 - 0.1: the bellows squash, the piston follows tubeAt(shoot) - 0.34
    const t0 = W.blood2 - 0.1, tau = t - t0, s = id === 4 ? N.shoot : 0;
    const comp = id === 4 ? (tau < 0 ? 0 : Math.max(0, 1 - spr(tau * 3, 4, 14))) * 0 + (tau > 0 ? Math.exp(-tau * 5) * 0.5 : 0) + 0.0 : 0;
    const prime = id === 4 && tau > -0.5 && tau < 0 ? sm((tau + 0.5) * 2) * 0.35 : 0;
    this.bellows.scale.y = 1 - prime - comp * 0.6 + (tau > 0 ? 0.12 * Math.sin(tau * 18) * Math.exp(-tau * 4) : 0);
    this.piston.position.set(TUBE_X, TUBE_Y0 + (TUBE_Y1 - TUBE_Y0) * s - 0.25 + (s > 0.985 ? -0.0 : 0), TUBE_Z);
    this.piston.scale.set(1 - 0.06 * (s > 0 && s < 0.05 ? 1 : 0), 1, 1 - 0.06 * (s > 0 && s < 0.05 ? 1 : 0));
    // ding: the bell swings when the cells arrive
    const arrive = id === 4 ? t - (W.all - 0.05) : -1; this.bell.rotation.z = arrive > 0 ? 0.5 * Math.sin(arrive * 34) * Math.exp(-arrive * 4.5) : 0;
    // exhaust puffs at the foot on the launch
    this.puffs.forEach((sp, i) => {
      const u = (tau - i * 0.04) / 0.7, on = id === 4 && u > 0 && u < 1; sp.visible = on; if (!on) return;
      const a = (i / 8) * TAU, d = 0.15 + 0.7 * u; sp.position.set(TUBE_X + Math.cos(a) * d, TUBE_Y0 - 0.25 + 0.15 * u, TUBE_Z + Math.sin(a) * d * 0.7 + 0.2);
      const sc = 0.18 + 0.45 * u; sp.scale.set(sc, sc, 1); (sp.material as THREE.SpriteMaterial).opacity = 0.75 * (1 - u) ** 1.2;
    });
    void r; void bodyAt;
  }
}
