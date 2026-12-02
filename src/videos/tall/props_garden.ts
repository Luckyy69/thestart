// OWNER: agent b (interior). The back GARDEN props (local to ROOM; seen through the window in shot 6, a glimpse in 1 + 4):
//   the inflatable PADDLING POOL (POOL_L, POOL_D: three stacked rings, aqua water whose surface ripples + sloshes from the
//   splash at 906), a RUBBER DUCK bobbing in it (launched by the splash onto the lawn: a little arc + bounce), a striped deck
//   chair + a watering can at the sides (never in the window -> pool view line);
//   THE CAPSULE (GENERIC cartoon cone capsule: scorched heat shield, off-white panels, a round side window, a TOP hatch that
//   (hinged on its LEFT side: it flips open edge-on to the camera) pops open 910-916 (the astronaut climbs out of it), NO logos / flags / text): its base centre == story capsuleAt.p,
//   swaying (capsuleAt.sway) under a big STRIPED PARACHUTE (12 orange + white gores, a scalloped skirt, 12 lines to a bridle
//   ring above the nose). After the splash the canopy collapses (capsuleAt.chute 1 -> 0, 906-930): it drifts LEFT first, then
//   settles in a wrinkled heap on the lawn beside the pool (x first, y late: it never passes through the capsule or the
//   astronaut), the bridle ring drops to the capsule's left shoulder, the lines go slack to the heap. Everything a pure
//   function of (id, t).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { FPS, POOL_L, POOL_D, BEAT, capsuleAt } from "./story";
import { Batch, tmat, pmat, cylY, sph, boxG, torusZ, rod3 } from "./body_mat";
import { rbox, mesh } from "./body_kit";
import * as D from "./props_draw";

const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => { if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(x, y, z); return g; };
const TAU = Math.PI * 2;

// ---------------- the capsule's shape (local: base centre at 0, axis y) ----------------
/** (qa) the capsule's scale: its base sits well inside the pool's inner rim */
const CAP_SC = 0.86;
export const CAP = { baseR: 0.66, topY: 1.22, noseR: 0.3, hatchR: 0.23, ringY: 1.5 };
const capProfile: [number, number][] = [[0, 0.0], [0.5, 0.0], [0.62, 0.03], [CAP.baseR, 0.09], [0.67, 0.14], [0.6, 0.3], [0.36, 1.04], [0.33, 1.08], [CAP.noseR, 1.1], [CAP.noseR, 1.2], [0.27, CAP.topY], [CAP.hatchR + 0.02, CAP.topY], [CAP.hatchR + 0.02, CAP.topY - 0.03], [0, CAP.topY - 0.03]];
/** where the lines meet (local to the capsule): above the nose while flying, on the left shoulder once collapsed */
const ringLocal = (k: number) => { const u = sm(k * 4.5); return new THREE.Vector3(-0.55 * u, CAP.ringY - (CAP.ringY - 0.8) * u, -0.05 * u); };

// ---------------- the canopy ----------------
const NS = 96, NR = 14, RC = 1.2, TH_MAX = 1.3, GORES = 12;
/** inflated canopy vertex (canopy local: apex at 0, opening down) */
const domeV = (i: number, j: number, o: THREE.Vector3) => {
  const ph = (i / NS) * TAU, th = (j / NR) * TH_MAX, bil = 1 + 0.07 * Math.abs(Math.sin(ph * GORES / 2)) * Math.sin(th / TH_MAX * Math.PI * 0.95);
  return o.set(Math.sin(th) * Math.cos(ph) * RC * bil, (Math.cos(th) - 1) * RC * 0.78, Math.sin(th) * Math.sin(ph) * RC * bil);
};
/** collapsed heap vertex (WORLD-relative to the heap centre on the lawn) */
const heapV = (i: number, j: number, o: THREE.Vector3) => {
  const ph = (i / NS) * TAU, u = j / NR, r = u * RC * 0.75;
  const wr = 0.05 * Math.abs(Math.sin(ph * 6 + u * 3)) + 0.03 * Math.sin(ph * 17 + u * 11);
  return o.set(Math.cos(ph) * r * 1.1, 0.035 + 0.28 * (1 - u) * (1 - u) + wr * (0.3 + u), Math.sin(ph) * r * 0.75);
};

export class GardenProps {
  root = new THREE.Group();
  private pool = new THREE.Group(); private water: THREE.Mesh; private wPos: Float32Array; private wBase: Float32Array;
  private duck = new THREE.Group();
  private cap = new THREE.Group(); private hatch = new THREE.Group();
  private canopy: THREE.Mesh; private cPos: Float32Array; private lines: THREE.Mesh[] = []; private straps: THREE.Mesh[] = [];
  private v = new THREE.Vector3(); private v2 = new THREE.Vector3(); private lastK = -1;
  constructor() {
    const R = this.root, B = new Batch(0.12);
    const PX = POOL_L[0], PZ = POOL_L[2], PR = POOL_D / 2, TR = 0.065, RR = PR - TR;
    // ---------------- the POOL ----------------
    for (const [k, col] of [[0, "#2f86e8"], [1, "#fbf8f0"], [2, "#2f86e8"]] as const) B.add(at(torusZ(RR, TR, 0, 0, 0, 96, 16), PX, TR + k * 2 * TR * 0.94, PZ, 0, Math.PI / 2), col, "gloss");
    B.add(cylY(RR, 0.02, PX, 0.012, PZ, 64), "#3ea0f0", "gloss");
    // a little valve nub on the top ring (front-right)
    B.add(cylY(0.022, 0.03, PX + Math.cos(-0.7) * RR * 1.0, 5 * TR * 0.94 + 0.06, PZ + Math.sin(0.7) * RR, 12), "#fbf8f0", "gloss");
    // the water: a polar grid we displace (ripples + slosh)
    const WR = RR - TR * 0.55, NA = 64, NRw = 18, pos: number[] = [], uv: number[] = [], idx: number[] = [];
    for (let j = 0; j <= NRw; j++) for (let i = 0; i <= NA; i++) { const r = (j / NRw) * WR, a = (i / NA) * TAU; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); uv.push(0.5 + Math.cos(a) * r * 0.6, 0.5 + Math.sin(a) * r * 0.6); }
    for (let j = 0; j < NRw; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + 1, c = a + NA + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const wg = new THREE.BufferGeometry(); this.wPos = new Float32Array(pos); this.wBase = new Float32Array(pos);
    wg.setAttribute("position", new THREE.BufferAttribute(this.wPos, 3)); wg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); wg.setIndex(idx); wg.computeVertexNormals();
    this.water = mesh(wg, tmat(D.poolWaterTex(), "gloss", 0.3), PX, 0.3, PZ, false); this.pool.add(this.water);
    // ---------------- the RUBBER DUCK ----------------
    const Dk = new Batch(0.15);
    Dk.add(sph(0.075, 0, 0.04, 0, 1.25, 0.8, 1, 20), "#ffd21e", "gloss"); Dk.add(sph(0.05, 0.06, 0.12, 0, 1, 1, 1, 18), "#ffd21e", "gloss");
    Dk.add(at(new THREE.ConeGeometry(0.022, 0.05, 12), 0.115, 0.11, 0, 0, 0, -Math.PI / 2), "#ff7a1a", "gloss");
    Dk.add(sph(0.01, 0.085, 0.135, 0.03, 1, 1, 1, 8), "#241726"); Dk.add(sph(0.01, 0.085, 0.135, -0.03, 1, 1, 1, 8), "#241726");
    Dk.add(sph(0.03, -0.085, 0.08, 0, 1.2, 0.8, 0.8, 12), "#ffd21e", "gloss");
    Dk.build(this.duck); this.pool.add(this.duck);
    // ---------------- deck chair + watering can ----------------
    const CX = -1.25, CZ = -8.3, ca = 0.35;
    const chair = new THREE.Group(); chair.position.set(CX, 0, CZ); chair.rotation.y = ca;
    const Cb = new Batch(0.1);
    for (const s of [-1, 1]) { Cb.add(rod3([s * 0.27, 0, 0.35], [s * 0.27, 0.85, -0.25], 0.02), "#c8884a"); Cb.add(rod3([s * 0.27, 0, -0.3], [s * 0.27, 0.42, 0.25], 0.02), "#c8884a"); }
    Cb.add(rod3([-0.27, 0.42, 0.25], [0.27, 0.42, 0.25], 0.018), "#c8884a");
    Cb.build(chair);
    const cloth = new THREE.PlaneGeometry(0.52, 0.95, 1, 12); const cp = cloth.getAttribute("position") as THREE.BufferAttribute;
    for (let k = 0; k < cp.count; k++) { const y = cp.getY(k), u = (y + 0.475) / 0.95; cp.setXYZ(k, cp.getX(k), 0.18 + u * 0.66, 0.3 - u * 0.55 + 0.1 * Math.sin(u * Math.PI)); }
    cloth.computeVertexNormals();
    chair.add(mesh(cloth, tmat(D.stripeTex(), "paint", 0.1, { side: THREE.DoubleSide }), 0, 0, 0)); R.add(chair);
    const WX = 1.35, WZ = -6.75;
    B.add(cylY(0.13, 0.24, WX, 0.12, WZ, 28), "#3aa84a", "gloss"); B.add(cylY(0.115, 0.02, WX, 0.245, WZ, 28), "#2a8a3a");
    B.add(rod3([WX + 0.1, 0.06, WZ], [WX + 0.36, 0.3, WZ], 0.022, 10, 0.016), "#3aa84a", "gloss"); B.add(cylY(0.04, 0.03, WX + 0.37, 0.31, WZ, 14, 0.03), "#2a8a3a");
    B.add(at(torusZ(0.11, 0.016, 0, 0, 0, 24, 8, ), WX - 0.02, 0.3, WZ, 0, 0, 0), "#2a8a3a", "gloss");
    // ---------------- THE CAPSULE ----------------
    const capG = new THREE.LatheGeometry(capProfile.map(([r, y]) => new THREE.Vector2(r, y)), 72, Math.PI, TAU);
    this.cap.add(mesh(capG, tmat(D.capsuleTex(), "paint", 0.12), 0, 0, 0));
    const Cp = new Batch(0.12);
    Cp.add(cylY(CAP.baseR * 0.97, 0.09, 0, -0.035, 0, 64, 0.62), "#e0a060", "gloss");                      // (qa) the heat shield: scorched BRONZE (not a black disc from below)
    Cp.add(at(torusZ(0.665, 0.022, 0, 0, 0, 72, 8), 0, 0.12, 0, 0, Math.PI / 2), "#9a9aa4", "chrome");     // the shoulder band
    // the round side window (front-right, on the cone)
    const wa = 0.55, wy = 0.6, wr = 0.6 - (0.24 * (wy - 0.3)) / 0.74;
    const wn = new THREE.Vector3(Math.sin(wa), 0.31, Math.cos(wa)).normalize(), wp = new THREE.Vector3(Math.sin(wa) * wr, wy, Math.cos(wa) * wr);
    const winQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), wn);
    const wRing = new THREE.TorusGeometry(0.1, 0.022, 10, 36); wRing.applyQuaternion(winQ); wRing.translate(wp.x + wn.x * 0.01, wp.y + wn.y * 0.01, wp.z + wn.z * 0.01); Cp.add(wRing, "#b8b8c4", "chrome");
    const wGl = new THREE.CircleGeometry(0.1, 32); wGl.applyQuaternion(winQ); wGl.translate(wp.x + wn.x * 0.012, wp.y + wn.y * 0.012, wp.z + wn.z * 0.012); Cp.add(wGl, "#2a4a7a", "gloss");
    // riser lugs at the back of the nose rim (never on the camera side)
    for (const a of [Math.PI * 0.75, Math.PI, Math.PI * 1.25]) Cp.add(at(rbox(0.05, 0.07, 0.03, 0.01), Math.sin(a) * 0.28, CAP.topY + 0.02, Math.cos(a) * 0.28, a), "#7a7a84", "chrome");
    Cp.build(this.cap);
    // the TOP hatch lid, hinged at its back edge
    this.hatch.position.set(-CAP.hatchR, CAP.topY + 0.012, 0);
    const lid = mesh(cylY(CAP.hatchR + 0.035, 0.035, CAP.hatchR, 0, 0, 40), pmat("gloss"), 0, 0, 0);
    (lid.geometry as THREE.BufferGeometry).setAttribute("color", colAttr(lid.geometry as THREE.BufferGeometry, "#d8d8de"));
    const hub = mesh(cylY(0.05, 0.03, CAP.hatchR, 0.03, 0, 20), pmat("gloss"), 0, 0, 0);
    (hub.geometry as THREE.BufferGeometry).setAttribute("color", colAttr(hub.geometry as THREE.BufferGeometry, "#e0443a"));
    this.hatch.add(lid, hub); this.cap.add(this.hatch);
    // the dark inside of the open hatch (a disc just under the rim)
    const hole = mesh(cylY(CAP.hatchR + 0.015, 0.01, 0, CAP.topY - 0.045, 0, 32), pmat("matte"), 0, 0, 0, false);
    (hole.geometry as THREE.BufferGeometry).setAttribute("color", colAttr(hole.geometry as THREE.BufferGeometry, "#1a1620")); this.cap.add(hole);
    // ---------------- the PARACHUTE ----------------
    const cpos = new Float32Array((NS + 1) * (NR + 1) * 3), cuv: number[] = [], cidx: number[] = [];
    for (let j = 0; j <= NR; j++) for (let i = 0; i <= NS; i++) cuv.push(i / NS, 1 - j / NR);
    for (let j = 0; j < NR; j++) for (let i = 0; i < NS; i++) { const a = j * (NS + 1) + i, b = a + 1, c = a + NS + 1, d = c + 1; cidx.push(a, b, c, b, d, c); }
    const cg = new THREE.BufferGeometry(); this.cPos = cpos; cg.setAttribute("position", new THREE.BufferAttribute(cpos, 3)); cg.setAttribute("uv", new THREE.Float32BufferAttribute(cuv, 2)); cg.setIndex(cidx);
    this.canopy = mesh(cg, tmat(D.chuteTex(), "paint", 0.18, { side: THREE.DoubleSide }), 0, 0, 0); this.root.add(this.canopy);
    const lineMat = pmat("matte"), unit = new THREE.CylinderGeometry(1, 1, 1, 6); unit.translate(0, 0.5, 0);
    unit.setAttribute("color", colAttr(unit, "#f6f0e4"));
    for (let k = 0; k < GORES; k++) { const m = new THREE.Mesh(unit, lineMat); m.frustumCulled = false; m.castShadow = true; R.add(m); this.lines.push(m); }
    for (let k = 0; k < 3; k++) { const m = new THREE.Mesh(unit, lineMat); m.frustumCulled = false; R.add(m); this.straps.push(m); }
    R.add(this.pool, this.cap);
    B.build(R);
    R.traverse((o) => { o.frustumCulled = false; });
    void NOINK; void boxG;
  }
  /** a rod mesh from a to b (radius r) */
  private rod(m: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3, r: number) {
    const d = this.v2.copy(b).sub(a), L = d.length();
    m.position.copy(a); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); m.scale.set(r, Math.max(1e-4, L), r);
  }
  update(id: number, t: number) {
    const f = t * FPS, PX = POOL_L[0], PZ = POOL_L[2];
    // ---------------- the pool water: rings from the splash + a decaying slosh tilt ----------------
    const tau = (f - BEAT.splash) / FPS, P = this.wPos, Bz = this.wBase;
    const hit = id === 6 && tau > 0, A = hit ? Math.exp(-tau / 0.9) : 0, slosh = hit ? 0.05 * Math.exp(-tau / 1.2) * Math.sin(tau * 7) : 0;
    for (let k = 0; k < P.length; k += 3) {
      const x = Bz[k], z = Bz[k + 2], r = Math.hypot(x, z);
      P[k + 1] = A * 0.045 * Math.sin(r * 16 - tau * 14) * cl(1 - r * 0.2) * cl(tau * 3) + slosh * x + 0.006 * Math.sin(x * 9 + t * 2.2) * Math.sin(z * 7 - t * 1.7);
    }
    (this.water.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; this.water.geometry.computeVertexNormals();
    this.water.position.y = 0.3 + (hit ? 0.03 * sm(tau * 4) : 0);
    // ---------------- the duck: bobbing, then launched onto the lawn ----------------
    const dTau = hit ? tau : 0, fly = cl(dTau / 0.62);
    const d0 = new THREE.Vector3(PX + 0.5, 0.3, PZ + 0.38), d1 = new THREE.Vector3(PX - 0.95, 0.0, PZ + 1.25);
    if (fly <= 0) { this.duck.position.set(d0.x + 0.02 * Math.sin(t * 1.3), d0.y + 0.012 * Math.sin(t * 2.6), d0.z); this.duck.rotation.set(0.05 * Math.sin(t * 2.1), 2.4 + 0.2 * Math.sin(t * 0.7), 0.06 * Math.sin(t * 1.7)); }
    else {
      const bounce = fly >= 1 ? 0.12 * Math.abs(Math.sin((dTau - 0.62) * 9)) * Math.exp(-(dTau - 0.62) * 5) : 0;
      this.duck.position.set(d0.x + (d1.x - d0.x) * fly, d0.y + (d1.y - d0.y) * fly + 1.1 * Math.sin(Math.PI * fly) + bounce, d0.z + (d1.z - d0.z) * fly);
      this.duck.rotation.set(0, 2.4 + 1.2 * sm(fly), fly < 1 ? -fly * TAU : 0);
    }
    // ---------------- the capsule ----------------
    const C = capsuleAt(id, t), show = id === 6;
    this.cap.visible = show; this.canopy.visible = show;
    for (const m of [...this.lines, ...this.straps]) m.visible = show;
    if (!show) return;
    const wob = hit ? 0.05 * Math.exp(-tau / 0.8) * Math.sin(tau * 9) : 0;
    this.cap.position.set(C.p[0], C.p[1], C.p[2]); this.cap.rotation.set(wob, 0, C.sway + 0.5 * wob); this.cap.scale.setScalar(CAP_SC);
    this.cap.updateMatrixWorld(true);
    this.hatch.rotation.z = 2.3 * sm(C.hatch) + 0.2 * Math.sin(Math.PI * cl(C.hatch * 1.4)) * (1 - C.hatch);
    // ---------------- the canopy: inflated above the capsule -> collapsed heap on the lawn ----------------
    const k = 1 - C.chute, kx = 1 - Math.pow(1 - k, 4), ky = sm(Math.pow(k, 1.5)), bump = 0.3 * Math.sin(Math.PI * k);
    const ringW = ringLocal(k).applyMatrix4(this.cap.matrixWorld);
    const apex = new THREE.Vector3(C.p[0] - 0.4 * Math.sin(C.sway), C.p[1] + CAP.ringY + 1.25 + RC * 0.78 * (1 - Math.cos(TH_MAX)), C.p[2]);
    const heap = new THREE.Vector3(PX - 2.0, 0, PZ + 0.1);
    const breathe = 1 + 0.02 * Math.sin(t * 5.3);
    const needGeo = Math.abs(k - this.lastK) > 1e-5 || k < 1e-5;
    if (needGeo) {
      const cp = this.cPos;
      for (let j = 0; j <= NR; j++) for (let i = 0; i <= NS; i++) {
        const o = (j * (NS + 1) + i) * 3;
        domeV(i, j, this.v); const dx = apex.x + this.v.x * breathe, dy = apex.y + this.v.y, dz = apex.z + this.v.z * breathe;
        heapV(i, j, this.v2); const hx = heap.x + this.v2.x, hy = heap.y + this.v2.y, hz = heap.z + this.v2.z;
        cp[o] = dx + (hx - dx) * kx; cp[o + 1] = dy + (hy - dy) * ky + bump * (1 - j / NR); cp[o + 2] = dz + (hz - dz) * kx;
      }
      (this.canopy.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; this.canopy.geometry.computeVertexNormals();
      this.lastK = k < 1e-5 ? -1 : k;
    }
    // the lines: bridle ring -> every gore seam on the skirt (slack + low once collapsed)
    for (let g = 0; g < GORES; g++) {
      const i = Math.round((g / GORES) * NS), o = (NR * (NS + 1) + i) * 3;
      this.v.set(this.cPos[o], this.cPos[o + 1], this.cPos[o + 2]);
      this.rod(this.lines[g], ringW, this.v, 0.006);
    }
    // the bridle straps: ring -> the three lugs at the back of the nose
    [Math.PI * 0.75, Math.PI, Math.PI * 1.25].forEach((a, s) => { const L = new THREE.Vector3(Math.sin(a) * 0.28, CAP.topY + 0.04, Math.cos(a) * 0.28).applyMatrix4(this.cap.matrixWorld); this.rod(this.straps[s], L, ringW, 0.009); });
  }
}
/** a constant colour attribute for a vertex-coloured pmat mesh */
function colAttr(g: THREE.BufferGeometry, hex: string) {
  const c = new THREE.Color(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  return new THREE.BufferAttribute(a, 3);
}
