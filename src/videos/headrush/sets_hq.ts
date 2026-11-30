// OWNER: agent a (sets). BRAIN HQ (the tower's top floor, shots 2 + 4): asleep's stale telephone exchange re-used as the
// SENSES SWITCHBOARD (sage neuron-sprig wallpaper over honey wainscot, dusty floorboards, a pink brain-fold ceiling), local
// to BODY. The operators' CONSOLE, the JACK PANEL with labelled sockets ("TASTE" "SMELL" "BALANCE" "FUN FACTS" "SONG STUCK
// IN HEAD" "EYES": the EYES plug at PLUG_AT is YANKED out on bodyAt.plug (cable whipping) and back in on neckAt.relit), the
// BATTERY gauge (BATT_AT: 10 segments draining to a blinking red LOW, full again on relit), the big EYES SCREEN (EYES_AT,
// EYES_SIZE: "what BEAN sees" -> grey + sparkly -> snow -> back on -> the SKY with a jet's HUD at portal 2; redraws only on a
// state change), cabinets, clock, EMPLOYEE OF THE MONTH, pendant lamps, a RECEIVING mat where the tube delivers the cells.
import * as THREE from "three";
import { flatHoles, HOLE_TUBE } from "./sets_body";
import { BODY, V3 as P3, bodyAt, neckAt, PLUG_L, BATT_L, EYES_L, EYES_W, EYES_H, HQ_FLOOR, HQ_BACK, TUBE_X, TUBE_Z, W as WORD } from "./story";
import { V3 as v3, C3, Bat, TRS, MM, flat, wallZ, wallX, lset, imat, LDef } from "./sets_kit";
import { HQD } from "./sets_layout";
import { mkPal } from "./sets_body";
import * as HT from "./sets_hqtex";
import { trigAt, feedRig, lamp } from "./sets_trig";

const at = (o: P3, x: number, y: number, z: number): P3 => [o[0] + x, o[1] + y, o[2] + z];
const Hq = HQD, FLOOR = HQ_FLOOR, BZ = HQ_BACK, FZ = 0.6, CEIL = Hq.ceilY, TH = 0.45;
export const EYES_AT: P3 = at(BODY, ...EYES_L);
export const PLUG_AT: P3 = at(BODY, ...PLUG_L);
export const BATT_AT: P3 = at(BODY, ...BATT_L);
const W = (x: number, y: number, z: number): P3 => [BODY[0] + x, y, z];

/** a deformable round cable along a polyline (N points, 6-sided; rings rebuilt each frame, no allocation) */
export class Cable {
  mesh: THREE.Mesh; private P: Float32Array; private Nn: Float32Array; private N: number; private R: number;
  constructor(parent: THREE.Object3D, mat: THREE.Material, N = 16, r = 0.016, color = "#e8302a") {
    this.N = N; this.R = r;
    const seg = 6, g = new THREE.BufferGeometry();
    this.P = new Float32Array(N * seg * 3); this.Nn = new Float32Array(N * seg * 3);
    const idx: number[] = [], col = new Float32Array(N * seg * 3), c = new THREE.Color(color), uv = new Float32Array(N * seg * 2);
    for (let i = 0; i < N * seg; i++) { col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b; }
    for (let i = 0; i < N - 1; i++) for (let k = 0; k < seg; k++) { const a = i * seg + k, b = i * seg + ((k + 1) % seg), a2 = a + seg, b2 = b + seg; idx.push(a, a2, b, b, a2, b2); }
    g.setAttribute("position", new THREE.BufferAttribute(this.P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(this.Nn, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.frustumCulled = false; this.mesh.castShadow = true; this.mesh.receiveShadow = true; parent.add(this.mesh);
  }
  set(pts: THREE.Vector3[]) {
    const N = this.N, seg = 6, T = new THREE.Vector3(), U = new THREE.Vector3(), V = new THREE.Vector3(), Rf = new THREE.Vector3();
    for (let i = 0; i < N; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)];
      T.subVectors(b, a).normalize(); Rf.set(0, 0, 1); if (Math.abs(T.z) > 0.9) Rf.set(1, 0, 0);
      U.crossVectors(T, Rf).normalize(); V.crossVectors(T, U);
      for (let k = 0; k < seg; k++) {
        const an = (k / seg) * Math.PI * 2, c = Math.cos(an), s = Math.sin(an), o = (i * seg + k) * 3;
        const nx = U.x * c + V.x * s, ny = U.y * c + V.y * s, nz = U.z * c + V.z * s;
        this.Nn[o] = nx; this.Nn[o + 1] = ny; this.Nn[o + 2] = nz;
        this.P[o] = pts[i].x + nx * this.R; this.P[o + 1] = pts[i].y + ny * this.R; this.P[o + 2] = pts[i].z + nz * this.R;
      }
    }
    (this.mesh.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; (this.mesh.geometry.getAttribute("normal") as THREE.BufferAttribute).needsUpdate = true;
  }
}

export class HqShell {
  root = new THREE.Group();
  private S = lset();
  private plugG = new THREE.Group(); private plugCable!: Cable;
  private eyes = new HT.EyesScreen(); private eyesMat!: THREE.ShaderMaterial; private eyesLamp!: THREE.ShaderMaterial; private liveLamp!: THREE.ShaderMaterial;
  private segs: THREE.ShaderMaterial[] = []; private lowLamp!: THREE.ShaderMaterial;
  private pend: { g: THREE.Group; ph: number }[] = []; private pendEm!: THREE.ShaderMaterial;
  private tmp: THREE.Vector3[] = Array.from({ length: 16 }, () => new THREE.Vector3());
  constructor() {
    const G = this.root; G.position.set(...BODY);
    const S = this.S, P = mkPal(S), b = new Bat(), c = new Bat();
    const wallM = imat(S, { map: HT.hqWallTex(), rep: [1, 1 / 3], rim: 0.04 }), floorM = imat(S, { map: HT.hqFloorTex(), rep: [1, 1], spec: 40, specK: 0.3 });
    const up = TRS(0, FLOOR, 0);
    // ---- shell: floor slab (cut front), back + side walls, brain-fold ceiling ----
    for (const g of flatHoles(Hq.x0, BZ, Hq.x1, FZ, 0, [HOLE_TUBE])) c.add(g, floorM, up);              // (cam) the tube elevator comes up through the floor
    for (const g of flatHoles(-2.8, -2.4, 2.8, FZ, FLOOR - TH, [HOLE_TUBE])) c.add(g, P.paint, undefined, "#6a3a56");
    { const [a, b2, p, q] = HOLE_TUBE, t = 0.035; for (const bx of [[a, FLOOR - TH, p, a + t, FLOOR, q], [b2 - t, FLOOR - TH, p, b2, FLOOR, q], [a, FLOOR - TH, p, b2, FLOOR, p + t], [a, FLOOR - TH, q - t, b2, FLOOR, q]]) c.box(P.brass, bx[0], bx[1] - FLOOR, bx[2], bx[3], bx[4] - FLOOR, bx[5], "#c8923a", up); }
    c.add(wallX(-2.8, -2.4, FZ, FLOOR - TH, FLOOR), P.cut, undefined, "#f0b8b0"); c.add(wallX(2.8, -2.4, FZ, FLOOR - TH, FLOOR), P.cut, undefined, "#f0b8b0");
    c.add(new THREE.PlaneGeometry(1, 1), P.cut, MM(TRS(0, FLOOR - TH / 2, FZ), TRS(0, 0, 0, 0, 0, 0, [5.6, TH, 1])), "#ffffff");
    b.add(wallZ(Hq.x0, Hq.x1, 0, 3, BZ), wallM, up);
    c.add(wallX(Hq.x0, BZ, FZ, 0, 3), wallM, up); c.add(wallX(Hq.x1, BZ, FZ, 0, 3), wallM, up);
    c.add(flat(Hq.x0, BZ, Hq.x1, FZ, CEIL), P.wall, undefined, "#ffb8c8");
    c.box(P.paint, -2.8, CEIL, -2.4, 2.8, CEIL + 0.4, FZ, "#e898a8");
    c.box(P.paint, Hq.x0 - 0.2, CEIL + 0.0, BZ - 0.3, Hq.x1 + 0.2, CEIL + 0.01, FZ, "#e898a8");
    for (let i = 0; i < 9; i++) c.add(new THREE.SphereGeometry(0.34 + (i % 3) * 0.05, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), P.wall, TRS(-2.2 + i * 0.55, CEIL + 0.38, -1.1 + ((i * 37) % 5) * 0.42, 0, 0, 0, [1.3, 0.5, 1.1]), "#f4a8b8");
    // the outer wall behind HQ (the tower's back wall z -2.4 vs HQ back -2.1): fill the strip + sides so no void shows
    b.add(wallZ(-2.8, 2.8, FLOOR, CEIL + 0.4, -2.4), P.wall, undefined, "#e8a8b8");
    b.box(P.paint, -2.8, FLOOR, -2.4, 2.8, CEIL + 0.4, BZ - 0.001, "#caa0b0");
    for (const sx of [-1, 1]) { c.box(P.paint, sx * 2.4 - (sx > 0 ? 0 : 0.4), FLOOR, -2.4, sx * 2.4 + (sx > 0 ? 0.4 : 0), CEIL + 0.4, FZ, "#e8a8b8"); }
    // skirting + picture-rail glow strip
    c.box(P.paint, Hq.x0, FLOOR, BZ, Hq.x1, FLOOR + 0.1, BZ + 0.03, "#6a3c1a");
    // ---- the CONSOLE (a low operators' counter, honey wood + brass) ----
    {
      const x0 = -1.95, x1 = 0.55, z0 = -1.3, z1 = -0.9, top = FLOOR + 0.5;
      c.box(P.wood, x0, FLOOR, z0, x1, top - 0.05, z1, "#6a4234");
      for (let x = x0 + 0.05; x < x1 - 0.2; x += 0.62) { c.rbox(P.wood, 0.5, 0.34, 0.02, 0.01, TRS(x + 0.25, FLOOR + 0.27, z1 + 0.012), "#8a5a3e"); c.sph(P.brass, TRS(x + 0.25, FLOOR + 0.27, z1 + 0.03, 0, 0, 0, 0.02), 6, "#e0b04a"); }
      c.box(P.wood, x0 - 0.04, top - 0.05, z0 - 0.04, x1 + 0.04, top, z1 + 0.05, "#4a2a22");
      c.add(flat(x0, z0, x1, z1, top + 0.001), P.cloth, undefined, "#3a5a48");
      // rotary phones (2), a desk bell, two mugs, a message spike, a stack of papers, a sleepy plant
      for (const x of [-1.6, -0.2]) {
        c.rbox(P.paint, 0.2, 0.07, 0.17, 0.03, TRS(x, top + 0.04, -1.12), "#2a2a32"); c.cyl(P.paint, 0.05, 0.05, 0.02, 14, TRS(x, top + 0.09, -1.1), "#c8c2a8");
        c.rbox(P.paint, 0.2, 0.04, 0.05, 0.02, TRS(x, top + 0.11, -1.12), "#1a1a22"); c.sph(P.paint, TRS(x - 0.09, top + 0.115, -1.12, 0, 0, 0, 0.03), 8, "#1a1a22"); c.sph(P.paint, TRS(x + 0.09, top + 0.115, -1.12, 0, 0, 0, 0.03), 8, "#1a1a22");
      }
      c.lathe(P.brass, [[0.001, 0], [0.06, 0], [0.055, 0.04], [0.03, 0.065], [0.001, 0.07]], TRS(-0.9, top + 0.001, -1.0), 16, "#e8c060"); c.sph(P.brass, TRS(-0.9, top + 0.08, -1.0, 0, 0, 0, 0.012), 6, "#e8c060");
      for (const [x, col] of [[-1.15, "#d42a2a"], [0.3, "#2a78b8"]] as [number, string][]) { c.cyl(P.paint, 0.04, 0.036, 0.09, 14, TRS(x, top + 0.045, -1.15), col); c.torus(P.paint, 0.025, 0.007, TRS(x + 0.05, top + 0.045, -1.15), col); }
      c.cyl(P.metal, 0.03, 0.03, 0.01, 10, TRS(0.4, top + 0.005, -1.0), "#6a6a72"); c.rod(P.metal, v3(0.4, top, -1.0), v3(0.4, top + 0.2, -1.0), 0.004, 4, "#8a8a92");
      for (let i = 0; i < 6; i++) c.box(P.paint, -0.62 + (i % 2) * 0.01, top + 0.002 + i * 0.006, -1.12, -0.4 + (i % 2) * 0.01, top + 0.008 + i * 0.006, -0.97, i % 2 ? "#fbf6e8" : "#f6e0a0");
      c.box(P.brass, -1.8, top + 0.002, z1 + 0.0, -1.35, top + 0.03, z1 + 0.012, "#e8c060");
      c.lathe(P.brass, [[0.001, 0], [0.05, 0], [0.05, 0.01], [0.03, 0.02], [0.03, 0.12], [0.07, 0.15], [0.001, 0.15]], TRS(-1.9, top + 0.001, -1.0), 12, "#3a5a48");
      // a row of tiny status lamps on the counter's back lip
      const lm = imat(S, { em: [0.2, 1.6, 0.4] }); this.eyesLamp = lm;
      for (let i = 0; i < 6; i++) c.sph(i === 5 ? lm : P.glass, TRS(-1.4 + i * 0.22, top + 0.06, z0 + 0.04, 0, 0, 0, 0.018), 8, i === 5 ? "#ffffff" : ["#d42a2a", "#ffd23a", "#3cae5a", "#2a78b8", "#d42a2a"][i]);
    }
    // ---- the JACK PANEL on the back wall: board, 6 sockets, 5 seated plugs + cables, the EYES plug (dynamic) ----
    {
      const J = HT.JACK, pz = BZ + 0.04;
      c.box(P.paint, J.cx - J.w / 2, J.cy - J.h / 2, BZ, J.cx + J.w / 2, J.cy + J.h / 2, pz, "#26262e");
      b.plane(imat(S, { map: HT.jackTex(), self: [0.18, 0.18, 0.18], rim: 0.05 }), J.w, J.h, TRS(J.cx, J.cy, pz + 0.002));
      const boot = ["#ffd23a", "#3cae5a", "#2a78b8", "#ff7ab0", "#ff9a3a"];
      let k = 0;
      J.rows.forEach((y, j) => J.cols.forEach((x, i) => {
        if (j === 1 && i === 2) return; // EYES: dynamic
        const col = boot[k % boot.length]; k++;
        c.cyl(P.metal, 0.034, 0.034, 0.1, 12, TRS(x, y, pz + 0.05, 0, Math.PI / 2), "#c8c0b0"); c.cyl(P.rubber, 0.045, 0.036, 0.09, 12, TRS(x, y, pz + 0.14, 0, Math.PI / 2), col);
        const pts = [v3(x, y, pz + 0.19), v3(x + 0.02, y - 0.12, pz + 0.3), v3(x + 0.1 * (i - 1), y - 0.5 - 0.1 * j, pz + 0.55), v3(x + 0.08 * (i - 1), 13.75, -1.05)];
        c.tube(P.rubber, pts, 0.014, 24, col, 6);
      }));
      // the EYES plug (red) as a group moved by update(); its cable is a Cable
      const pg = this.plugG, pb = new Bat();
      pb.cyl(P.metal, 0.034, 0.034, 0.12, 12, TRS(0, 0, 0.06, 0, Math.PI / 2), "#c8c0b0");
      pb.cyl(P.rubber, 0.05, 0.04, 0.1, 12, TRS(0, 0, 0.16, 0, Math.PI / 2), "#e8302a");
      pb.rod(P.rubber, v3(0, 0, 0.19), v3(0, 0, 0.26), 0.022, 8, "#c01a1a");
      pb.rbox(P.rubber, 0.09, 0.05, 0.05, 0.02, TRS(0, 0.055, 0.16), "#ff6a4a");
      pb.build(pg, true); G.add(pg);
      this.plugCable = new Cable(G, P.rubber, 16, 0.016, "#e8302a");
      // a socket ring + a small "EYES" status lamp above the EYES socket
      c.torus(P.brass, 0.05, 0.008, TRS(PLUG_L[0], PLUG_L[1], pz + 0.004), "#e8c060", Math.PI * 2, 6);
      const ll = imat(S, { em: [0.2, 1.8, 0.4] }); this.liveLamp = ll;
      c.sph(ll, TRS(PLUG_L[0] + 0.19, PLUG_L[1], pz + 0.01, 0, 0, 0, 0.022), 8, "#ffffff");
      c.rod(P.brass, v3(PLUG_L[0] + 0.19, PLUG_L[1], pz), v3(PLUG_L[0] + 0.19, PLUG_L[1], pz + 0.012), 0.03, 8, "#c8923a");
    }
    // ---- the BATTERY gauge (BATT_L): housing + 10 emissive segments + a LOW lamp + terminals ----
    {
      const bx = BATT_L[0], by = BATT_L[1], bz = BZ + 0.1;
      c.box(P.paint, bx - 0.25, by - 0.39, BZ, bx + 0.25, by + 0.39, bz, "#2a2a34");
      b.plane(imat(S, { map: HT.battTex(), self: [0.2, 0.2, 0.2], rim: 0.05 }), 0.5, 0.78, TRS(bx, by, bz + 0.003));
      c.box(P.brass, bx - 0.1, by + 0.39, BZ, bx + 0.1, by + 0.45, bz - 0.02, "#d8a840"); c.box(P.brass, bx - 0.1, by + 0.45, BZ, bx + 0.1, by + 0.47, bz - 0.04, "#8a6a28");
      for (let i = 0; i < 10; i++) {
        const m = imat(S, { em: [0, 0, 0] }); this.segs.push(m);
        c.rbox(m, 0.31, 0.046, 0.03, 0.012, TRS(bx, by - 0.0225 - 0.2725 + i * 0.0605, bz + 0.012), "#ffffff");
      }
      const low = imat(S, { em: [0, 0, 0] }); this.lowLamp = low;
      c.sph(low, TRS(bx, by - 0.36, bz + 0.016, 0, 0, 0, 0.028), 10, "#ffffff");
      c.torus(P.brass, 0.036, 0.007, TRS(bx, by - 0.36, bz + 0.014), "#d8a840", Math.PI * 2, 6);
    }
    // ---- the EYES SCREEN: recessed in a chunky bezel (screen plane EXACTLY at EYES_L z); label plate, knobs, LIVE lamp ----
    {
      const ex = EYES_L[0], ey = EYES_L[1], ez = EYES_L[2], hw = EYES_W / 2, hh = EYES_H / 2, bw = 0.07;
      const em = imat(S, { map: this.eyes.tex, emap: true, em: [1, 1, 1] }); this.eyesMat = em;
      b.plane(em, EYES_W, EYES_H, TRS(ex, ey, ez));
      c.box(P.paint, ex - hw - bw, ey + hh, BZ, ex + hw + bw, ey + hh + bw, ez + 0.1, "#2a2a34"); c.box(P.paint, ex - hw - bw, ey - hh - bw, BZ, ex + hw + bw, ey - hh, ez + 0.1, "#2a2a34");
      c.box(P.paint, ex - hw - bw, ey - hh, BZ, ex - hw, ey + hh, ez + 0.1, "#2a2a34"); c.box(P.paint, ex + hw, ey - hh, BZ, ex + hw + bw, ey + hh, ez + 0.1, "#2a2a34");
      c.box(P.brass, ex - hw - bw - 0.02, ey + hh + bw, BZ, ex + hw + bw + 0.02, ey + hh + bw + 0.025, ez + 0.12, "#d8a840"); c.box(P.brass, ex - hw - bw - 0.02, ey - hh - bw - 0.025, BZ, ex + hw + bw + 0.02, ey - hh - bw, ez + 0.12, "#d8a840");
      for (const [x, y] of [[-hw - bw / 2, hh + bw / 2], [hw + bw / 2, hh + bw / 2], [-hw - bw / 2, -hh - bw / 2], [hw + bw / 2, -hh - bw / 2]]) c.sph(P.brass, TRS(ex + x, ey + y, ez + 0.1, 0, 0, 0, 0.016), 6, "#e8c060");
      b.plane(imat(S, { map: HT.hqLabel("EYES", "LIVE FEED"), self: [0.2, 0.2, 0.2] }), 0.34, 0.085, TRS(ex, ey + hh + bw + 0.07, BZ + 0.012));
      for (let i = 0; i < 3; i++) { c.cyl(P.metal, 0.024, 0.026, 0.035, 12, TRS(ex + hw - 0.1 - i * 0.07, ey - hh - bw - 0.06, BZ + 0.025, 0, Math.PI / 2), "#c8c0b0"); c.rod(P.paint, v3(ex + hw - 0.1 - i * 0.07, ey - hh - bw - 0.06, BZ + 0.045), v3(ex + hw - 0.1 - i * 0.07 + 0.012, ey - hh - bw - 0.05, BZ + 0.045), 0.004, 4, "#2a2a34"); }
      // a coiled power cord to the wall
      c.tube(P.rubber, [v3(ex - hw - bw, ey - hh + 0.1, BZ + 0.02), v3(ex - hw - 0.2, ey - hh - 0.1, BZ + 0.02), v3(ex - hw - 0.5, ey - hh - 0.35, BZ + 0.02), v3(ex - hw - 0.7, FLOOR + 1.2, BZ + 0.02)], 0.012, 24, "#2a2a34", 6);
    }
    // ---- cabinets, clock, EMPLOYEE OF THE MONTH, a corkboard note, the RECEIVING mat + tube flange ----
    for (const [x, i] of [[1.85, 0], [2.12, 1]] as [number, number][]) {
      c.box(P.metal, x - 0.13, FLOOR, BZ + 0.02, x + 0.13, FLOOR + 1.28, BZ + 0.5, "#7d8c86");
      c.plane(imat(S, { map: HT.cabTex(i), self: [0.15, 0.15, 0.15], rim: 0.05 }), 0.26, 1.28 * 0.97, TRS(x, FLOOR + 0.64, BZ + 0.502));
    }
    b.plane(imat(S, { map: HT.clockTex(), self: [0.2, 0.2, 0.2] }), 0.36, 0.36, TRS(2.05, FLOOR + 2.62, BZ + 0.015)); c.torus(P.brass, 0.18, 0.012, TRS(2.05, FLOOR + 2.62, BZ + 0.02), "#d8a840");
    b.plane(imat(S, { map: HT.eomTex(), self: [0.2, 0.2, 0.2] }), 0.32, 0.43, TRS(-1.45, FLOOR + 2.7, BZ + 0.015)); c.box(P.brass, -1.62, FLOOR + 2.48, BZ, -1.28, FLOOR + 2.92, BZ + 0.012, "#c8962a");
    c.add(new THREE.PlaneGeometry(0.9, 0.56), imat(S, { map: HT.rxMatTex(), rim: 0.1 }), MM(TRS(TUBE_X + 0.45, FLOOR + 0.004, TUBE_Z + 0.4, 0.35, -Math.PI / 2), TRS(0, 0, 0)));
    c.torus(P.brass, 0.4, 0.02, TRS(TUBE_X, FLOOR + 0.02, TUBE_Z, 0, Math.PI / 2), "#d8a840", Math.PI * 2, 8);
    // ---- three pendant lamps on chains (they sway), enamel shades, warm bulbs ----
    this.pendEm = imat(S, { em: [2.2, 1.7, 0.9] });
    [[-1.7, -1.0, 0.2], [1.5, -1.0, 2.6]].forEach(([x, z, ph]) => {
      const g = new THREE.Group(); g.position.set(x, CEIL, z); G.add(g); this.pend.push({ g, ph });
      const pb = new Bat();
      pb.rod(P.metal, v3(0, 0, 0), v3(0, -0.3, 0), 0.006, 4, "#6a6a72");
      pb.lathe(P.paint, [[0.001, 0], [0.07, 0], [0.14, -0.1], [0.15, -0.12], [0.13, -0.11], [0.001, -0.015]], TRS(0, -0.3, 0), 20, "#2a7a5a");
      pb.sph(this.pendEm, TRS(0, -0.37, 0, 0, 0, 0, 0.045), 10);
      pb.build(g, true);
    });
    b.build(G, false); c.build(G, true);
    // the screen + lamps are NOINK-free meshes: fine. A final guard: nothing frustum culled.
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f), n = neckAt(id, t), bd = bodyAt(id, t);
    this.root.visible = true;
    const grey = id === 2 ? bd.grey : id === 4 ? bd.grey : 0;
    // the screen shows the SKY (the portal 2 landing's picture) as the push closes in (shot 4, 858 -> 872)
    const skyK = id === 4 ? Math.max(0, Math.min(1, (f - 858) / 14)) : 0;
    this.eyes.update(grey, skyK, Math.floor(f / 12) % 2);
    // light turns: screen brightness follows the look (dim drains it a little; the grey picture stays readable)
    const k = 1 - 0.18 * grey;
    (this.eyesMat.uniforms.uEm.value as THREE.Vector3).set(k, k, k);
    // the plug: yanked (p 1) out + whipping on "vision" (389), back in on relit (838)
    const p = bd.plug, tY = WORD.vision - 0.08, s = id === 2 ? Math.max(0, t - tY) : 0;
    const whip = id === 2 ? Math.exp(-3.4 * s) * Math.sin(16 * s) : id === 4 ? (1 - n.relit) * 0.15 * Math.sin(t * 9) : 0;
    const e = p * p * (3 - 2 * p), out = e;
    const swing = id === 2 ? Math.sin(2.4 * t) * 0.03 * p : 0;
    this.plugG.position.set(PLUG_L[0] + (0.1 + 0.05 * whip) * out + swing, PLUG_L[1] + 0.04 * Math.sin(Math.PI * Math.min(1, p * 1.4)) - 0.33 * out, PLUG_L[2] + 0.02 + 0.38 * out);
    this.plugG.rotation.set(0.9 * out + 0.25 * whip, -0.35 * out, 0.4 * whip * out);
    // the cable: socket (the plug's tail) -> sagging -> the counter, with a travelling whip wave
    const tail = new THREE.Vector3(0, 0, 0.26).applyEuler(this.plugG.rotation).add(this.plugG.position), anchor = v3(PLUG_L[0] + 0.12, FLOOR + 0.76, -1.05);
    const N = this.tmp.length;
    for (let i = 0; i < N; i++) {
      const u = i / (N - 1), q = this.tmp[i];
      q.lerpVectors(tail, anchor, u);
      const sag = (1 - out * 0.35) * 0.35 * Math.sin(Math.PI * u) * (0.35 + 0.65 * out);
      q.y -= sag; q.z += 0.16 * Math.sin(Math.PI * u) * (1 - out * 0.5) + (id === 2 ? 0.2 * Math.exp(-3.4 * s) * Math.sin(16 * s - u * 9) * Math.sin(Math.PI * u) : 0);
      q.x += 0.08 * Math.sin(Math.PI * u) * Math.sin(t * 2.2 + u * 3) * out;
    }
    this.plugCable.set(this.tmp);
    // lamps: the EYES lamp is on while plugged, the counter's lamp too
    const lampK = (1 - out) * rg.em;
    (this.liveLamp.uniforms.uEm.value as THREE.Vector3).set(0.2 * lampK, 1.8 * lampK, 0.4 * lampK);
    (this.eyesLamp.uniforms.uEm.value as THREE.Vector3).set(0.2 * rg.em, 1.6 * rg.em, 0.4 * rg.em);
    // the battery: 10 segments (green > yellow > red), the lowest blink in 5-frame holds when LOW
    const lvl = bd.batt, nOn = Math.ceil(lvl * 10 - 0.001), low = lvl < 0.45, blink = Math.floor(f / 6) % 2 === 0;
    for (let i = 0; i < 10; i++) {
      const on = i < nOn && !(low && !blink && i >= nOn - 2), col: C3 = i < 3 ? [2.2, 0.25, 0.2] : i < 6 ? [2.0, 1.6, 0.2] : [0.3, 2.0, 0.5];
      const kk = on ? 1 : 0.06;
      (this.segs[i].uniforms.uEm.value as THREE.Vector3).set(col[0] * kk, col[1] * kk, col[2] * kk);
    }
    const lowK = low ? (blink ? 1 : 0.15) : 0;
    (this.lowLamp.uniforms.uEm.value as THREE.Vector3).set(2.4 * lowK, 0.2 * lowK, 0.15 * lowK);
    // pendants sway; their bulbs follow the look
    this.pend.forEach(({ g, ph }) => { g.rotation.z = 0.05 * Math.sin(t * 1.1 + ph) + 0.06 * n.turbo * Math.sin(t * 8 + ph); g.rotation.x = 0.03 * Math.sin(t * 0.9 + ph * 2); });
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(2.2 * rg.em, 1.7 * rg.em, 0.9 * rg.em);
    // the light rig
    const sc = 1 - 0.55 * grey, sk = skyK;
    const scr: C3 = [0.5 * sc * (1 - 0.3 * sk) + 0.0, 0.55 * sc, 0.62 * sc + 0.15 * sk];
    const L: LDef[] = [
      { p: v3(...W(0.4, 14.95, -1.2)), c: [scr[0] * 1.4, scr[1] * 1.4, scr[2] * 1.4], r: 3.2 },                          // the screen's glow on the console + operator
      ...this.pend.map(({ g }, i): LDef => ({ ...lamp(W(g.position.x, CEIL - 0.5, g.position.z), rg, 0.95 + 0.04 * i, 3.2, [1, 0.88, 0.62]) })),
      { p: v3(...W(1.75, 14.4, -1.4)), c: lowK > 0.5 ? [0.5, 0.06, 0.05] : [0.1, 0.14, 0.1], r: 1.4 },                      // the battery's glow
      { p: v3(...W(0.2, 14.2, 2.6)), c: rg.fill, r: 6 },
      lamp(W(-1.4, 15.3, -1.8), rg, 0.5, 2.4),
    ];
    feedRig(this.S, id, rg, t, BODY, [Hq.x0 - 0.4, FLOOR, -2.4], [Hq.x1 + 0.4, CEIL + 0.4, 3.6], L, 0.5);
    void EYES_AT; void PLUG_AT; void BATT_AT;
  }
}
