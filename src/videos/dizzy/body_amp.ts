// OWNER: agent b (interior). THE AMPULLA: a fat glass bulb at the bottom of loop A with a round cut-away FRONT WINDOW (a chunky
// striped flange ring with bolts: the portal 0 landing), the pink fleshy CRISTA ridge, the wobbly strawberry-jelly CUPULA that
// LEANS (cupulaTip, deformed geometry + a soft overshoot), a field of cute 3D hair-tuft CELLS under it (bristle staircases that
// bend with hairBend, tiny faces), and the EAR GUY's little red phone on a stool with its curly cord.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { EAR, AMP_R, AMPWIN_D, CUPULA_H, CUPULA_W, CRISTA_Y, CUPULA_L, HAIRS_L, earAt, FPS } from "./story";
import { AMP_AT, AMPWIN_AT, CUPULA_AT, cupulaTip, hairBend, EARPHONE_AT } from "./body_geo";
import { Batch, glassMat, pmat } from "./body_mat";
import { hash, TAU, cl01, sm, rbox } from "./body_kit";
import { buildPhone, Phone, Rope, cordPath, phoneHop } from "./body_phone";
import { handAt } from "./cast";

const WIN_R = AMPWIN_D / 2;

/** the bulb profile (r, h): h along the axis (+ = toward the window), centre at AMP_AT */
const bulbProfile = (): THREE.Vector2[] => {
  const pts: THREE.Vector2[] = [];
  for (let k = 0; k <= 22; k++) { const a = (k / 22) * (Math.PI / 2); pts.push(new THREE.Vector2(AMP_R * Math.sin(a), -AMP_R * Math.cos(a))); }
  for (let k = 1; k <= 14; k++) { const h = (k / 14) * (AMPWIN_AT[2] - AMP_AT[2]), u = cl01((h - 0.3) / (AMPWIN_AT[2] - AMP_AT[2] - 0.3)); pts.push(new THREE.Vector2(AMP_R - (AMP_R - WIN_R) * sm(u) , h)); }
  return pts;
};
const glowTex = () => ctex("dz_ampglow", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(190,246,255,0.95)"); gr.addColorStop(0.55, "rgba(90,200,236,0.7)"); gr.addColorStop(0.85, "rgba(40,150,210,0.5)"); gr.addColorStop(1, "rgba(30,130,200,0.0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

export class Amp {
  root = new THREE.Group();
  private jelly: THREE.Mesh; private core: THREE.Mesh; private jb: Float32Array; private jc: Float32Array; private jPos: THREE.BufferAttribute; private cPos: THREE.BufferAttribute;
  private JN = 36; private JM = 26; private hl: THREE.Mesh; private hlPos: Float32Array;
  private tuft: TuftField; private phone: Phone; private cord: Rope; private cordPts: THREE.Vector3[]; private m4 = new THREE.Matrix4();

  constructor() {
    const R = this.root, B = new Batch();
    // ---- the glass bulb (open at the front), the fluid tint + a back glow disc ----
    const lg = new THREE.LatheGeometry(bulbProfile(), 56); lg.rotateX(Math.PI / 2); lg.translate(...AMP_AT);
    const shell = new THREE.Mesh(lg, glassMat("#bff0ff", 0.2, 0.5, "bulb")); shell.layers.set(NOINK); shell.renderOrder = 4; R.add(shell);
    const back = new THREE.Mesh(new THREE.CircleGeometry(AMP_R * 0.96, 48), new THREE.MeshBasicMaterial({ map: glowTex(), transparent: true, depthWrite: false, fog: false }));
    back.position.set(AMP_AT[0], AMP_AT[1], AMP_AT[2] - AMP_R * 0.86); back.layers.set(NOINK); back.renderOrder = 3; R.add(back);
    // ---- the window flange: a chunky striped ring with bolts, an outer brass lip + 4 little hinge studs ----
    const SEG = 28;
    for (let k = 0; k < SEG; k++) {
      const a0 = (k / SEG) * TAU, a1 = ((k + 1) / SEG) * TAU, g = new THREE.TorusGeometry(WIN_R + 0.03, 0.095, 10, 4, a1 - a0); g.rotateZ(a0);
      const t2 = new THREE.TorusGeometry(WIN_R + 0.03, 0.095, 10, 6, a1 - a0 + 0.001); t2.rotateZ(a0);
      B.add(t2, k % 2 ? "#ffd23a" : "#ff7a6a", "gloss"); void g;
    }
    for (let k = 0; k < SEG; k++) { const a = ((k + 0.5) / SEG) * TAU; B.add(new THREE.SphereGeometry(0.034, 10, 8).translate(Math.cos(a) * (WIN_R + 0.03), Math.sin(a) * (WIN_R + 0.03), 0.082), "#fff6e0", "chrome"); }
    B.add(new THREE.TorusGeometry(WIN_R - 0.07, 0.022, 8, 56).translate(0, 0, -0.02), "#d9a63a", "brass");
    const rim = new THREE.Group(); B.build(rim); rim.position.set(...AMPWIN_AT); R.add(rim);
    // ---- the crista ridge: fleshy pink, ridged, on a tissue slab ----
    const Bc = new Batch(), cx = CUPULA_AT[0], cz = CUPULA_AT[2];
    Bc.add(rbox(2.0, 0.3, 1.3, 0.14).translate(cx, 0.19, cz + 0.1), "#e79ab0", "gloss");
    Bc.add(rbox(1.7, 0.2, 1.0, 0.1).translate(cx, 0.32, cz + 0.12), "#f3a9bd", "gloss");
    for (let k = 0; k < 9; k++) Bc.add(new THREE.SphereGeometry(1, 12, 8).scale(0.07, 0.035, 0.46).translate(cx - 0.72 + k * 0.18, CRISTA_Y - 0.004, cz + 0.1), k % 2 ? "#f7b6c6" : "#e48ca6", "gloss");
    Bc.build(R);
    // ---- the jelly cupula (two nested gumdrops, deformed every frame) ----
    const mk = (sc: number) => {
      const JN = this.JN, JM = this.JM, pos: number[] = [], idx: number[] = [];
      for (let j = 0; j <= JM; j++) {
        const h = j / JM, w = Math.sqrt(Math.max(0, 1 - Math.pow(h, 2.5))) * (1 + 0.07 * (1 - h));
        for (let i = 0; i <= JN; i++) { const ph = (i / JN) * TAU; pos.push(Math.cos(ph) * (CUPULA_W / 2) * w * sc, CUPULA_H * h * sc + (sc < 1 ? 0.06 : 0), Math.sin(ph) * 0.27 * w * sc); }
      }
      for (let j = 0; j < JM; j++) for (let i = 0; i < JN; i++) { const a = j * (JN + 1) + i, b = a + 1, c = a + JN + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      return g;
    };
    const jg = mk(1), cg = mk(0.62);
    this.jb = Float32Array.from(jg.getAttribute("position").array as ArrayLike<number>); this.jc = Float32Array.from(cg.getAttribute("position").array as ArrayLike<number>);
    this.jelly = new THREE.Mesh(jg, glassMat("#ff9cc4", 0.4, 0.5, "jelly")); this.jelly.layers.set(NOINK); this.jelly.renderOrder = 6;
    this.core = new THREE.Mesh(cg, glassMat("#ff78ae", 0.4, 0.25, "jellycore")); this.core.layers.set(NOINK); this.core.renderOrder = 5;
    this.jPos = jg.getAttribute("position") as THREE.BufferAttribute; this.cPos = cg.getAttribute("position") as THREE.BufferAttribute;
    R.add(this.core, this.jelly);
    // a cartoon gloss streak + a dot riding the jelly's front-left shoulder (rebuilt from the deformed vertices every frame)
    this.hlPos = new Float32Array(2 * 12 * 3 + 2 * 3 * 3);
    const hg = new THREE.BufferGeometry(); hg.setAttribute("position", new THREE.BufferAttribute(this.hlPos, 3));
    const hi: number[] = []; for (let k = 0; k < 11; k++) hi.push(k * 2, k * 2 + 1, k * 2 + 2, k * 2 + 1, k * 2 + 3, k * 2 + 2);
    hg.setIndex(hi);
    this.hl = new THREE.Mesh(hg, new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide, fog: false })); this.hl.layers.set(NOINK); this.hl.renderOrder = 7; R.add(this.hl);
    // ---- the hair-tuft cell fields ----
    this.tuft = new TuftField(); R.add(this.tuft.root);
    // ---- the EAR GUY's phone: a tiny stool + red desk phone + the curly cord ----
    const stool = new Batch(), [px, py, pz] = EARPHONE_AT;
    stool.add(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 18).translate(px, py - 0.14, pz), "#8a5a3a", "paint");
    for (const a of [0.4, 2.5, 4.6]) stool.add(new THREE.CylinderGeometry(0.012, 0.018, 0.1, 6).translate(px + Math.cos(a) * 0.1, py - 0.2, pz + Math.sin(a) * 0.1), "#8a5a3a", "paint");
    stool.build(R);
    this.phone = buildPhone("#e8302a", "#8a1a1a", 0.5); this.phone.group.position.set(px, py - 0.125, pz); R.add(this.phone.group);
    this.cordPts = Array.from({ length: 121 }, () => new THREE.Vector3());
    this.cord = new Rope(pmat("rubber", THREE.FrontSide, 0.2), 120, 5, "#2a2630");
    R.add(this.cord.mesh);
    R.traverse((o) => { o.frustumCulled = false; });
  }

  update(id: number, t: number) {
    const E = earAt(id, t), tip = cupulaTip(id, t);
    // ---- deform the jelly: the lean grows with height^1.7, the top compresses a little, a soft ripple runs up it ----
    const dx = tip[0] - CUPULA_AT[0], JN = this.JN, JM = this.JM, cx = CUPULA_AT[0], cy = CUPULA_AT[1], cz = CUPULA_AT[2];
    const b = E.bend, f = t * FPS, shiver = 0.012 * Math.sin(t * 9) * (0.3 + E.idle + Math.abs(b));
    const def = (base: Float32Array, pos: THREE.BufferAttribute, sq: number) => {
      for (let j = 0; j <= JM; j++) {
        const h = j / JM, lean = dx * Math.pow(h, 1.7), rip = shiver * Math.sin(h * 7 - t * 11) * h, comp = 1 - 0.06 * Math.abs(b) * h * h;
        for (let i = 0; i <= JN; i++) {
          const k = (j * (JN + 1) + i) * 3;
          pos.setXYZ(j * (JN + 1) + i, cx + base[k] * (1 + 0.05 * Math.abs(b) * (1 - h) * sq) + lean + rip, cy + base[k + 1] * comp, cz + base[k + 2] * (1 - 0.05 * Math.abs(b) * h) + 0.4 * rip);
        }
      }
      pos.needsUpdate = true;
    };
    def(this.jb, this.jPos, 1); def(this.jc, this.cPos, 0.8);
    (this.jelly.geometry as THREE.BufferGeometry).computeVertexNormals(); (this.core.geometry as THREE.BufferGeometry).computeVertexNormals();
    { // the gloss streak: vertices of the column facing front-left, pushed out along the normal, widening then tapering
      const nrm = this.jelly.geometry.getAttribute("normal") as THREE.BufferAttribute, i0 = Math.round((2.25 / TAU) * JN), hp = this.hlPos;
      for (let k = 0; k < 12; k++) {
        const j = Math.round(JM * (0.18 + 0.52 * (k / 11))), vi = j * (JN + 1) + i0, w = 0.026 * Math.sin(Math.PI * (0.12 + 0.88 * (k / 11))) ** 0.8;
        const px = this.jPos.getX(vi) + nrm.getX(vi) * 0.012, py = this.jPos.getY(vi) + nrm.getY(vi) * 0.012, pz = this.jPos.getZ(vi) + nrm.getZ(vi) * 0.012;
        const tx = this.jPos.getX(vi + (JN + 1)) - this.jPos.getX(vi), ty = this.jPos.getY(vi + (JN + 1)) - this.jPos.getY(vi), tz = this.jPos.getZ(vi + (JN + 1)) - this.jPos.getZ(vi);
        const sx = ty * nrm.getZ(vi) - tz * nrm.getY(vi), sy = tz * nrm.getX(vi) - tx * nrm.getZ(vi), sz = tx * nrm.getY(vi) - ty * nrm.getX(vi), sl = Math.hypot(sx, sy, sz) || 1;
        hp[k * 6] = px - (sx / sl) * w; hp[k * 6 + 1] = py - (sy / sl) * w; hp[k * 6 + 2] = pz - (sz / sl) * w; hp[k * 6 + 3] = px + (sx / sl) * w; hp[k * 6 + 4] = py + (sy / sl) * w; hp[k * 6 + 5] = pz + (sz / sl) * w;
      }
      (this.hl.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    }
    this.tuft.update(id, t);
    // ---- the phone: the receiver hops while the ear guy yells; lifted away when cast holds it ----
    const held = E.phone > 0.02, ph = this.phone;
    ph.handset.visible = !held;
    phoneHop(ph, t, 0);
    const base = new THREE.Vector3().copy(ph.cordFrom).add(ph.group.position);
    const rest = new THREE.Vector3(0.0, 0.2 * ph.sc + 0.0, -0.0).add(ph.group.position).add(new THREE.Vector3(-0.1 * ph.sc, 0.0, 0.0));
    let tgt = rest;
    if (E.phone > 0.001) { const h = handAt(id, t, "earguy"); tgt = new THREE.Vector3(h[0], h[1], h[2]).lerp(rest, 1 - sm(E.phone)); if (E.phone < 0.02) tgt = rest; }
    cordPath(base, tgt, held ? 0.16 : 0.08, 120, { turns: 11, r: 0.016 }, this.cordPts);
    this.cord.set(this.cordPts, 0.0055);
    void f; void hash; void HAIRS_L; void CUPULA_L; void twoTone; void this.m4;
  }
}

// ======================================================================= the hair-tuft CELL fields
const FLD: { x: number; z: number; row: number }[] = [];
for (const [z, n, x0, dx] of [[-2.62, 6, -0.5, 0.2], [-2.42, 5, -0.4, 0.2], [-2.22, 6, -0.5, 0.2]] as [number, number, number, number][]) for (let i = 0; i < n; i++) FLD.push({ x: EAR[0] + CUPULA_L[0] + x0 + i * dx, z, row: z });
export class TuftField {
  root = new THREE.Group();
  private bodies: THREE.InstancedMesh; private eyes: THREE.InstancedMesh; private shine: THREE.InstancedMesh; private bris: THREE.InstancedMesh; private knobs: THREE.InstancedMesh;
  private NBR = 5;
  private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler(); private p = new THREE.Vector3(); private s = new THREE.Vector3();
  constructor() {
    const n = FLD.length, mat = (c: string, sp = 0.5, em = 0) => twoTone(new THREE.MeshPhongMaterial({ color: c, specular: new THREE.Color(sp, sp, sp), shininess: 70, emissive: new THREE.Color(c).multiplyScalar(em) }));
    this.bodies = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 16, 12), mat("#ffffff", 0.5, 0.12), n);
    const pal = ["#ffd9a8", "#ffb9c9", "#c9e8a8", "#bfd7ff", "#ffe48a", "#e4c4ff"];
    for (let i = 0; i < n; i++) this.bodies.setColorAt(i, new THREE.Color(pal[i % pal.length]));
    this.eyes = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), mat("#241726", 0.2), n * 2);
    this.shine = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 6, 5), new THREE.MeshBasicMaterial({ color: "#ffffff" }), n * 2);
    this.bris = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 6), mat("#fff3da", 0.4, 0.25), n * this.NBR * 2);
    this.knobs = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), mat("#ffe35a", 0.6, 0.3), n * this.NBR);
    for (const m of [this.bodies, this.eyes, this.shine, this.bris, this.knobs]) { m.frustumCulled = false; m.castShadow = false; this.root.add(m); }
    this.shine.layers.set(NOINK); this.bris.layers.set(NOINK); this.knobs.layers.set(NOINK); // thin rods would turn solid black under the ink pass
  }
  update(id: number, t: number) {
    const E = earAt(id, t), hb = hairBend(id, t), n = FLD.length, NBR = this.NBR, dz = E.dizzy;
    let bi = 0, ki = 0;
    for (let c = 0; c < n; c++) {
      const C = FLD[c], ph = hash(c, 2.1) * TAU, sway = 0.05 * Math.sin(t * 1.6 + ph) * (1 - Math.abs(hb)) + dz * 0.06 * Math.sin(t * 5.5 + ph), lean = hb * (0.8 + 0.4 * hash(c, 5.5)) + sway;
      const bx = C.x + 0.07 * Math.sin(lean) * 0.5, by = CRISTA_Y + 0.045, bz = C.z;
      // the cell body (a squashed, cute bean) + its eyes (looking forward, a touch toward the lean)
      this.p.set(bx, by, bz); this.q.setFromEuler(this.e.set(0, 0, -lean * 0.5)); this.s.set(0.068, 0.056 * (1 - 0.1 * dz * Math.sin(t * 9 + ph)), 0.07);
      this.m4.compose(this.p, this.q, this.s); this.bodies.setMatrixAt(c, this.m4);
      for (const sx of [-1, 1]) {
        const ex = bx + sx * 0.026 + 0.01 * Math.sin(lean * 2), ey = by + 0.012, ez = bz + 0.062;
        this.p.set(ex, ey, ez); this.q.identity(); this.s.set(0.013, 0.0165, 0.01); this.m4.compose(this.p, this.q, this.s); this.eyes.setMatrixAt(c * 2 + (sx > 0 ? 1 : 0), this.m4);
        this.p.set(ex + 0.004, ey + 0.007, ez + 0.007); this.s.set(0.0048, 0.0048, 0.004); this.m4.compose(this.p, this.q, this.s); this.shine.setMatrixAt(c * 2 + (sx > 0 ? 1 : 0), this.m4);
      }
      // the bristle staircase: NBR bristles along x, the tallest (kinocilium) at the +x end carries a knob; two-segment curved rods
      for (let k = 0; k < NBR; k++) {
        const ox = (k - (NBR - 1) / 2) * 0.03, H = 0.1 + 0.042 * k + 0.02 * hash(c * 7 + k, 1.3), a0 = lean * (0.55 + 0.1 * k), a1 = lean * (1.15 + 0.1 * k) + 0.05 * Math.sin(t * 6 + ph + k);
        const x0 = bx + ox, y0 = by + 0.04, z0 = bz + 0.004;
        const L1 = H * 0.5, x1 = x0 + Math.sin(a0) * L1, y1 = y0 + Math.cos(a0) * L1, L2 = H * 0.5, x2 = x1 + Math.sin(a1) * L2, y2 = y1 + Math.cos(a1) * L2;
        const r = k === NBR - 1 ? 0.0145 : 0.0115;
        this.p.set((x0 + x1) / 2, (y0 + y1) / 2, z0); this.q.setFromEuler(this.e.set(0, 0, -a0)); this.s.set(r * 1.2, L1, r * 1.2); this.m4.compose(this.p, this.q, this.s); this.bris.setMatrixAt(bi++, this.m4);
        this.p.set((x1 + x2) / 2, (y1 + y2) / 2, z0); this.q.setFromEuler(this.e.set(0, 0, -a1)); this.s.set(r, L2, r); this.m4.compose(this.p, this.q, this.s); this.bris.setMatrixAt(bi++, this.m4);
        const kn = k === NBR - 1 ? 0.03 : 0.019; this.p.set(x2, y2 + (k === NBR - 1 ? 0.012 : 0.006), z0); this.q.identity(); this.s.set(kn, kn, kn); this.m4.compose(this.p, this.q, this.s); this.knobs.setMatrixAt(ki++, this.m4);
      }
    }
    for (const m of [this.bodies, this.eyes, this.shine, this.bris, this.knobs]) m.instanceMatrix.needsUpdate = true;
    if (this.bodies.instanceColor) this.bodies.instanceColor.needsUpdate = true;
  }
}
void cl01;
