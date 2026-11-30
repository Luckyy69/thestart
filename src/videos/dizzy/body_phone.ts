// OWNER: agent b (interior). Shared PHONE kit (the EAR GUY's tiny red phone in the ampulla + the two big HQ desk phones) and
// ROPE: a curly telephone cord / a dangling cable drawn as a tube that is rebuilt each frame from a path.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { V3 } from "./story";
import { Batch } from "./body_mat";
import { TAU, wig } from "./body_kit";

const v3 = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);

export type Phone = {
  group: THREE.Group; handset: THREE.Group; lampMat: THREE.MeshPhongMaterial; ringMat: THREE.MeshPhongMaterial;
  /** base-local point where the cord leaves the base, and the handset's rest pose */
  cordFrom: THREE.Vector3; restPos: THREE.Vector3; sc: number;
};
/** a chunky cartoon desk phone (origin = the bottom centre of the base; faces +z; base ~0.34 wide at sc 1) */
export const buildPhone = (hex: string, hexDark: string, sc = 1): Phone => {
  const group = new THREE.Group(), B = new Batch(), H = new Batch();
  const s = sc;
  // base: a slab + a fat dome (a lathe) + a sloped front with the rotary dial
  const dome = new THREE.SphereGeometry(1, 28, 14, 0, TAU, 0, Math.PI / 2); dome.scale(0.19 * s, 0.1 * s, 0.14 * s); dome.translate(0, 0.035 * s, 0);
  B.add(dome, hex, "gloss");
  B.add(new THREE.CylinderGeometry(0.2 * s, 0.215 * s, 0.04 * s, 28).scale(1, 1, 0.78).translate(0, 0.02 * s, 0), hexDark, "gloss");
  // the rotary dial (a ring + a pale disc + finger holes) on the front slope, facing forward / up
  const dial = new THREE.Group();
  const dg = new Batch();
  dg.add(new THREE.CylinderGeometry(0.078 * s, 0.078 * s, 0.014 * s, 28).rotateX(Math.PI / 2), "#fff6e2", "gloss");
  dg.add(new THREE.TorusGeometry(0.08 * s, 0.01 * s, 8, 30), "#d9a63a", "brass");
  dg.add(new THREE.CylinderGeometry(0.022 * s, 0.022 * s, 0.02 * s, 14).rotateX(Math.PI / 2).translate(0, 0, 0.004 * s), "#d9a63a", "brass");
  for (let k = 0; k < 10; k++) { const a = 0.6 + (k / 10) * 5.1; dg.add(new THREE.CylinderGeometry(0.0095 * s, 0.0095 * s, 0.018 * s, 8).rotateX(Math.PI / 2).translate(Math.cos(a) * 0.05 * s, Math.sin(a) * 0.05 * s, 0.002 * s), "#241726", "paint"); }
  dg.build(dial); dial.position.set(0, 0.098 * s, 0.108 * s); dial.rotation.x = -0.95; group.add(dial);
  // cradle horns
  for (const sx of [-1, 1]) {
    B.add(new THREE.CylinderGeometry(0.014 * s, 0.02 * s, 0.1 * s, 8).translate(sx * 0.115 * s, 0.14 * s, -0.01 * s), hexDark, "gloss");
    B.add(new THREE.SphereGeometry(0.026 * s, 10, 8).translate(sx * 0.115 * s, 0.195 * s, -0.01 * s), "#ffd23a", "brass");
  }
  B.build(group);
  // the handset (its own group so it can hop / lift / hang)
  const hs = new THREE.Group();
  H.add(new THREE.CylinderGeometry(0.02 * s, 0.02 * s, 0.3 * s, 10).rotateZ(Math.PI / 2).translate(0, 0.045 * s, 0), hex, "gloss");
  for (const sx of [-1, 1]) {
    H.add(new THREE.CylinderGeometry(0.034 * s, 0.05 * s, 0.075 * s, 16).translate(sx * 0.15 * s, 0.0, 0), hex, "gloss");
    H.add(new THREE.TorusGeometry(0.048 * s, 0.011 * s, 6, 16).rotateX(Math.PI / 2).translate(sx * 0.15 * s, -0.036 * s, 0), "#fff6e2", "gloss");
    H.add(new THREE.CylinderGeometry(0.036 * s, 0.036 * s, 0.01 * s, 14).translate(sx * 0.15 * s, -0.034 * s, 0), "#2a2630", "matte");
  }
  H.build(hs); hs.position.set(0, 0.215 * s, -0.01 * s); group.add(hs);
  // lamps: a glowing ring round the base foot (ring) + a dome lamp on the back (lamp)
  const ringMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", emissive: new THREE.Color(0, 0, 0) }));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.205 * s, 0.012 * s, 6, 40).rotateX(Math.PI / 2).scale(1, 1, 0.78).translate(0, 0.045 * s, 0), ringMat); ring.frustumCulled = false; group.add(ring);
  const lampMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", emissive: new THREE.Color(0, 0, 0) }));
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.03 * s, 12, 8), lampMat); lamp.position.set(0, 0.13 * s, -0.07 * s); lamp.frustumCulled = false; group.add(lamp);
  group.traverse((o) => { o.frustumCulled = false; });
  return { group, handset: hs, lampMat, ringMat, cordFrom: new THREE.Vector3(0.12 * s, 0.07 * s, 0.07 * s), restPos: new THREE.Vector3(0, 0.215 * s, -0.01 * s), sc: s };
};
/** set the two lamps' colour + strength (0..1) */
export const phoneLamp = (p: Phone, hex: string, k: number) => {
  const c = new THREE.Color(hex);
  p.lampMat.color.set("#2a2a30").lerp(c, k); p.lampMat.emissive.copy(c).multiplyScalar(1.4 * k);
  p.ringMat.color.set("#2a2a30").lerp(c, k); p.ringMat.emissive.copy(c).multiplyScalar(1.1 * k);
};
/** a ringing hop (handset jiggles up/down + twists), 0..1 strength */
export const phoneHop = (p: Phone, t: number, k: number) => {
  const h = k * Math.max(0, Math.sin(t * 38)) * 0.018 * p.sc + k * 0.005 * p.sc * Math.sin(t * 61);
  p.handset.position.set(p.restPos.x, p.restPos.y + h, p.restPos.z); p.handset.rotation.set(0, 0, k * 0.05 * Math.sin(t * 47));
};

// ---------------------------------------------------------------- ROPE: a tube rebuilt every frame from a path
export class Rope {
  mesh: THREE.Mesh; private N: number; private M: number; private pos: Float32Array; private geo: THREE.BufferGeometry;
  constructor(mat: THREE.Material, N = 140, M = 6, hex = "#1a1820", sMin = 0) {
    this.N = N; this.M = M; this.pos = new Float32Array((N + 1) * (M + 1) * 3);
    const geo = new THREE.BufferGeometry(); this.geo = geo;
    geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); geo.setAttribute("uv", new THREE.BufferAttribute(new Float32Array((N + 1) * (M + 1) * 2), 2));
    const idx: number[] = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const a = i * (M + 1) + j, b = a + 1, c = (i + 1) * (M + 1) + j, d = c + 1; idx.push(a, c, b, b, c, d); }
    geo.setIndex(idx);
    const uv = geo.getAttribute("uv") as THREE.BufferAttribute, col = new Float32Array((N + 1) * (M + 1) * 3), sa = new Float32Array((N + 1) * (M + 1) * 2), cc = new THREE.Color(hex);
    for (let i = 0; i <= N; i++) for (let j = 0; j <= M; j++) { const k = i * (M + 1) + j; uv.setXY(k, i / N, j / M); col[k * 3] = cc.r; col[k * 3 + 1] = cc.g; col[k * 3 + 2] = cc.b; sa[k * 2] = sMin + (1 - sMin) * (i / N); sa[k * 2 + 1] = (j / M) * TAU; }
    geo.setAttribute("color", new THREE.BufferAttribute(col, 3)); geo.setAttribute("aSA", new THREE.BufferAttribute(sa, 2));
    this.mesh = new THREE.Mesh(geo, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = true;
  }
  /** rebuild along `P` (N+1 points) with tube radius r */
  set(P: THREE.Vector3[], r: number, endTaper = 0) {
    const { N, M, pos } = this, T = new THREE.Vector3(), R = new THREE.Vector3(), Bv = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), alt = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i <= N; i++) {
      const a = P[Math.max(0, i - 1)], b = P[Math.min(N, i + 1)];
      T.copy(b).sub(a).normalize();
      R.crossVectors(T, Math.abs(T.y) > 0.95 ? alt : up).normalize(); Bv.crossVectors(R, T).normalize();
      for (let j = 0; j <= M; j++) {
        const u = i / N, rr2 = r * (1 - endTaper * Math.max(0, Math.min(1, (u - 0.8) / 0.2))), th = (j / M) * TAU, c = Math.cos(th) * rr2, s = Math.sin(th) * rr2, o = (i * (M + 1) + j) * 3;
        pos[o] = P[i].x + R.x * c + Bv.x * s; pos[o + 1] = P[i].y + R.y * c + Bv.y * s; pos[o + 2] = P[i].z + R.z * c + Bv.z * s;
      }
    }
    (this.geo.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; this.geo.computeVertexNormals();
  }
}
/** a sagging quadratic path from a to b (sag metres at the middle), optionally coiled (turns of radius cr) */
export const cordPath = (a: THREE.Vector3, b: THREE.Vector3, sag: number, n: number, coil?: { turns: number; r: number }, out?: THREE.Vector3[]) => {
  const P = out ?? Array.from({ length: n + 1 }, () => new THREE.Vector3());
  const T = new THREE.Vector3().subVectors(b, a).normalize(), up = new THREE.Vector3(0, 1, 0);
  const N1 = new THREE.Vector3().crossVectors(T, Math.abs(T.y) > 0.95 ? new THREE.Vector3(1, 0, 0) : up).normalize(), N2 = new THREE.Vector3().crossVectors(T, N1).normalize();
  for (let i = 0; i <= n; i++) {
    const u = i / n, p = P[i];
    p.lerpVectors(a, b, u); p.y -= sag * 4 * u * (1 - u);
    if (coil) { const th = u * coil.turns * TAU, e = Math.min(1, u * 12, (1 - u) * 12); p.addScaledVector(N1, Math.cos(th) * coil.r * e).addScaledVector(N2, Math.sin(th) * coil.r * e); }
  }
  return P;
};
void v3; void wig;
