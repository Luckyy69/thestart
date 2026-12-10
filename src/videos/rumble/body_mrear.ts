// OWNER: agent b (interior / props). THE EAR CANAL's machines (shot 4), local to EAR:
//   THE GIANT THUMB: a cartoon thumb (MR_PAL.thumb, the same skin as BEAN) on the canal axis, tip at thumbTip(plug) EXACTLY: a soft rounded
//     tip, a glossy pink nail (pale moon + white free edge) on the camera side, knuckle creases; it CORKS in (canalAt.plug 700-711, the
//     story's overshoot) and trembles faintly from 726 (the rumble). ONLY the thumb: its root runs out of frame bottom-left.
//   THE EARDRUM: a taut glossy membrane in a cartilage ring at EARDRUM_L (radius EARDRUM_R), facing down the canal AND tilted to the camera
//     (a cutaway view would see it edge-on otherwise). It BOOMS on the wave (canalAt.hit 746: the centre punches in + a ripple runs out),
//     then wobbles (canalAt.drum) and takes the little follow-up pushes of the wave train (canalAt.train, every RING_P / 2) to the cut.
import * as THREE from "three";
import { EAR, EARDRUM_L, EARDRUM_R, CANAL_OPEN, canalPt, thumbTip, MR_PAL, RING_P } from "./story";
import { Batch, pmat, tmat } from "./body_mat";
import { eardrumTex } from "./body_mrtex";

const AX = (() => { const a = canalPt(0), b = canalPt(1), v = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]); return v.normalize(); })();
/** the eardrum's facing (front = toward the thumb + the camera) */
const DRUM_N = new THREE.Vector3().copy(AX).multiplyScalar(-0.62).add(new THREE.Vector3(0, 0, 0.78)).normalize();
const THUMB_L = 2.5, FLAT = 0.82;
/** thumb radius along its local axis (y = 0 tip .. -THUMB_L root) */
const thumbR = (y: number) => {
  const tipL = 0.36;
  if (y > -tipL) { const u = (y + tipL) / tipL; return 0.3 * Math.sqrt(Math.max(0, 1 - Math.pow(u, 2.2))); }
  const k = -y;
  return 0.3 + 0.018 * Math.exp(-(((k - 0.95) / 0.22) ** 2)) + 0.05 * Math.max(0, (k - 1.5) / 1.0) ** 2;
};

export class EarMachines {
  group = new THREE.Group();
  private thumb = new THREE.Group();
  private drum: THREE.Mesh;
  private dBase: Float32Array;
  private dRho: Float32Array;
  private dTh: Float32Array;
  private lastKey = "";
  constructor() {
    this.group.position.set(EAR[0], EAR[1], EAR[2]);
    // ---------------- THE THUMB (local: tip at the origin, axis +y) ----------------
    const prof: THREE.Vector2[] = [];
    for (let i = 0; i <= 60; i++) { const y = -THUMB_L + (THUMB_L - 0.36) * (i / 60); prof.push(new THREE.Vector2(thumbR(y), y)); }
    for (let i = 1; i <= 24; i++) { const y = -0.36 + 0.36 * (i / 24); prof.push(new THREE.Vector2(Math.max(0.0005, thumbR(y)), y)); }
    const tg = new THREE.LatheGeometry(prof, 48); tg.scale(1, 1, FLAT);
    tg.computeVertexNormals();
    const skin = new Batch(0.2); skin.add(tg, MR_PAL.thumb, "paint");
    // knuckle creases on the camera side (thin darker skin lines, a soft smile curve)
    const crease = (yc: number, span: number, curve: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 24; i++) { const th = -span + 2 * span * (i / 24), y = yc - curve * Math.cos(th * 1.2), r = thumbR(y) + 0.002; pts.push(new THREE.Vector3(Math.sin(th) * r, y, Math.cos(th) * r * FLAT)); }
      return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 32, 0.0075, 6, false);
    };
    skin.add(crease(-0.9, 0.85, 0.025), "#c8705e", "paint");
    skin.add(crease(-0.98, 0.7, 0.02), "#c8705e", "paint");
    skin.add(crease(-1.05, 0.45, 0.012), "#d8887a", "paint");
    // (QA-B fix 9) the HAND behind the thumb: two fat CURLED FINGERS (knuckles toward the lens) tucked under the thumb's root at the
    // frame's bottom-left edge, so it reads as a thumb on a fist (never a lone digit)
    for (const [yy, zz, k] of [[-1.02, -0.1, 1], [-1.43, -0.14, 0.95]] as [number, number, number][]) {
      const cg = new THREE.CapsuleGeometry(0.2 * k, 0.5, 8, 20); cg.rotateZ(Math.PI / 2 - 0.18); cg.scale(1, 1, 0.85); cg.translate(0.46, yy, zz);
      skin.add(cg, MR_PAL.thumb, "paint");
      const kn: THREE.Vector3[] = [];
      for (let i = 0; i <= 12; i++) { const a = -0.9 + 1.8 * (i / 12); kn.push(new THREE.Vector3(0.62 + 0.05 * Math.sin(a), yy + 0.03 + 0.06 * Math.sin(a), zz + 0.2 * 0.85 * Math.cos(a) + 0.004)); }
      skin.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(kn), 16, 0.011, 5, false), "#c8705e", "paint");
    }
    skin.build(this.thumb);
    // the nail: a flattened ellipsoid riding the tip's camera side, vertex-painted (pale moon at the base, white free edge at the tip)
    const ng = new THREE.SphereGeometry(1, 32, 16); ng.scale(0.165, 0.21, 0.05);
    ng.rotateX(-0.32); ng.translate(0, -0.27, thumbR(-0.27) * FLAT - 0.028);
    const P = ng.getAttribute("position"), col = new Float32Array(P.count * 3), cN = new THREE.Color("#ffb8b0"), cM = new THREE.Color("#fff0ea"), cT = new THREE.Color("#fffaf4"), c = new THREE.Color();
    for (let i = 0; i < P.count; i++) {
      const u = (P.getY(i) + 0.27) / 0.21;                       // -1 base .. +1 free edge
      c.copy(cN); if (u > 0.5) c.lerp(cT, Math.min(1, (u - 0.5) / 0.35)); else if (u < -0.45) c.lerp(cM, Math.min(1, (-0.45 - u) / 0.35));
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    ng.setAttribute("color", new THREE.BufferAttribute(col, 3));
    const nail = new THREE.Mesh(ng, pmat("gloss", THREE.FrontSide, 0.25)); nail.castShadow = true; nail.receiveShadow = true; nail.frustumCulled = false;
    this.thumb.add(nail);
    this.thumb.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), AX);
    this.group.add(this.thumb);

    // ---------------- THE EARDRUM ----------------
    const NR = 22, NS = 56, R = EARDRUM_R;
    const pos: number[] = [], uv: number[] = [], idx: number[] = [], rho: number[] = [], th: number[] = [];
    pos.push(0, 0, 0); uv.push(0.5, 0.5); rho.push(0); th.push(0);
    for (let i = 1; i <= NR; i++) for (let j = 0; j < NS; j++) {
      const r = i / NR, a = (j / NS) * Math.PI * 2; pos.push(Math.cos(a) * r * R, Math.sin(a) * r * R, 0); uv.push(0.5 + 0.5 * r * Math.cos(a), 0.5 + 0.5 * r * Math.sin(a)); rho.push(r); th.push(a);
    }
    for (let j = 0; j < NS; j++) idx.push(0, 1 + j, 1 + ((j + 1) % NS));
    for (let i = 1; i < NR; i++) for (let j = 0; j < NS; j++) {
      const a = 1 + (i - 1) * NS + j, b = 1 + (i - 1) * NS + ((j + 1) % NS), c2 = a + NS, d = b + NS; idx.push(a, c2, b, b, c2, d);
    }
    const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); dg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); dg.setIndex(idx); dg.computeVertexNormals();
    this.dBase = new Float32Array(pos); this.dRho = new Float32Array(rho); this.dTh = new Float32Array(th);
    this.drum = new THREE.Mesh(dg, tmat(eardrumTex(), "gloss", 0.3, { side: THREE.DoubleSide })); this.drum.castShadow = false; this.drum.receiveShadow = false; // (QA-B fix 5) no straight shadow edge across the membrane
    this.drum.frustumCulled = false;
    const dGroup = new THREE.Group(); dGroup.add(this.drum);
    const ring = new Batch(0.22);
    ring.add(new THREE.TorusGeometry(R + 0.025, 0.05, 16, 64), "#f6c4b2", "gloss");
    ring.add(new THREE.TorusGeometry(R + 0.07, 0.022, 10, 64).translate(0, 0, -0.03), MR_PAL.earPinkDk, "paint");
    ring.build(dGroup);
    dGroup.position.set(...EARDRUM_L); dGroup.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), DRUM_N);
    this.group.add(dGroup);
    void CANAL_OPEN;
  }
  update(f: number, plug: number, K: { hit: number; drum: number; train: number }) {
    // the thumb: its tip on thumbTip(plug) + a faint tremble from 726 (the rumble)
    const T = thumbTip(plug), tr = f >= 726 ? Math.min(1, (f - 726) / 6) : 0;
    const j1 = tr * 0.0045 * (Math.sin(f * 2.31) + 0.6 * Math.sin(f * 3.73 + 1.1)), j2 = tr * 0.0035 * Math.sin(f * 2.97 + 0.5);
    this.thumb.position.set(T[0] - AX.y * j1, T[1] + AX.x * j1, T[2] + j2);
    // the eardrum
    const key = K.hit.toFixed(4) + K.drum.toFixed(3) + K.train.toFixed(3) + (K.drum > 0 ? f.toFixed(2) : "");
    if (key === this.lastKey) return;
    this.lastKey = key;
    const tau = f - 746, P = this.drum.geometry.getAttribute("position") as THREE.BufferAttribute, arr = P.array as Float32Array;
    const half = RING_P / 2, t2 = f >= 748 ? (f - 748) % half : -1;
    const push = K.train * (t2 < 0 ? 0 : t2 < 2 ? t2 / 2 : Math.exp(-(t2 - 2) / 4)) * 0.55;
    for (let i = 0; i < P.count; i++) {
      const r = this.dRho[i], a = this.dTh[i], w = 1 - r * r;
      // (QA-B fix 5) a SHALLOW punch (-0.04: a deep dish showed its far rim as an ink contour = a "torn" lens across the membrane)
      let h = -0.04 * K.hit * w;                                                                          // the BOOM: the centre punches in
      if (tau > 0) h += 0.022 * Math.sin(r * 11 - tau * 1.15) * Math.exp(-tau / 14) * w * Math.min(1, tau / 2); // the ripple running out
      h += K.drum * (0.014 * Math.sin(tau * 0.78) * w + 0.009 * Math.sin(tau * 1.31 + 1) * r * Math.cos(a) * w);   // the wobble
      h -= 0.03 * push * w;                                                                               // the wave train's little pushes
      arr[i * 3 + 2] = this.dBase[i * 3 + 2] + h;
    }
    P.needsUpdate = true; this.drum.geometry.computeVertexNormals();
  }
}
