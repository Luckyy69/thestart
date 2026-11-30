// OWNER: agent a (sets). BRAIN HQ SHELL (local to EAR, the floor above the cavern: sets_layout HQD; shots 2 + 5): headrush's
// switchboard room (sage neuron-sprig wallpaper over honey wainscot, dusty boards, a pink brain-fold roof) re-dressed for the
// ear/eye dispute: the jack-panel board round interior's two plugs (EARS red / EYES blue sockets + spares), department signs
// over the EAR CAM + EYES screen, a hole in the right wall where the NERVE cable enters (brass hatch rim), a lilac spiral
// rug, pendant lamps, a filing cabinet, a side table. Interior owns the desk / phones / screens / dials / plugs / chair:
// their areas stay CLEAR. Shot 5 REDRESS (swapped by id): a ballet poster, a "DO NOT DISTURB" hanger on the EAR jack, a tea
// tray on the side table, FAIRY LIGHTS along the wall, a pair of slippers. Own light rig (sets_trig).
import * as THREE from "three";
import { EAR, HQ_FLOOR, HQ_BACK, NERVE_Z, NERVE_Y1, PLUG_EAR_L, PLUG_EYE_L, EARCAM_L, EYES_L, EYES_H, SPINO_L, SPINO_D, hqAt } from "./story";
import { HQD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, wallZ, wallX, lump, lset, imat, Aperture } from "./sets_kit";
import { dzPal, signMat } from "./sets_dzkit";
import * as HT from "./sets_hqtex";
import * as DT from "./sets_dztex";
import { trigAt, feedRig, lamp } from "./sets_trig";

const Hq = HQD, FLOOR = HQ_FLOOR, BZ = HQ_BACK, FZ = 0.6, CEIL = Hq.ceilY;
const W = (x: number, y: number, z: number): [number, number, number] => [EAR[0] + x, y, z];

export class HqShell {
  root = new THREE.Group();
  private S = lset();
  private r5 = new THREE.Group();
  /** the SUN APERTURE: a tall window in the left wall (the beam crosses the room toward the camera side) */
  private ap: Aperture = { c: new THREE.Vector3(EAR[0] + Hq.x0, 9.05, -0.9), n: new THREE.Vector3(1, 0, 0), u: new THREE.Vector3(0, 0, 1), v: new THREE.Vector3(0, 1, 0), hw: 0.6, hh: 0.8, bays: 1, pier: 0, arch: false, cols: 0, rows: 0, bar: 0 };
  private pend: { g: THREE.Group; ph: number }[] = [];
  private pendEm!: THREE.ShaderMaterial; private fairyEm!: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat(), r = new Bat();
    G.position.set(...EAR);
    const wallM = imat(S, { map: HT.hqWallTex(), rep: [1, 1 / 3], rim: 0.04 }), floorM = imat(S, { map: HT.hqFloorTex(), rep: [1, 1], spec: 40, specK: 0.3 });
    const up = TRS(0, FLOOR, 0);
    // ---- shell: floor (4 mm above the slab cap), cut lip, back + side walls (the right one holed for the nerve), roof ----
    b.add(flat(Hq.x0, BZ, Hq.x1, FZ, FLOOR + 0.004), floorM);
    b.box(P.bone, Hq.x0, FLOOR - 0.06, BZ, Hq.x1, FLOOR, FZ + 0.03, "#fff0e0");
    b.add(wallZ(Hq.x0, Hq.x1, 0, 3, BZ), wallM, up);
    b.add(wallX(Hq.x0, BZ, FZ, 0, 3, [[-1.5, -0.3, 9.05 - 0.8 - FLOOR, 9.05 + 0.8 - FLOOR]]), wallM, up);
    { const x = Hq.x0, t = 0.05, z0 = -1.5, z1 = -0.3, y0 = 9.05 - 0.8, y1 = 9.05 + 0.8;                                                              // the left window: brass frame, a glazing bar, a warm sky behind
      c.box(P.brass, x - 0.05, y0 - t, z0 - t, x + 0.06, y0, z1 + t, "#c8923a"); c.box(P.brass, x - 0.05, y1, z0 - t, x + 0.06, y1 + t, z1 + t, "#c8923a"); c.box(P.brass, x - 0.05, y0, z0 - t, x + 0.06, y1, z0, "#c8923a"); c.box(P.brass, x - 0.05, y0, z1, x + 0.06, y1, z1 + t, "#c8923a");
      c.box(P.brass, x - 0.03, y0, (z0 + z1) / 2 - 0.018, x + 0.04, y1, (z0 + z1) / 2 + 0.018, "#c8923a");
      b.add(new THREE.PlaneGeometry(1.3, 1.7), imat(S, { em: [1.3, 0.85, 0.7] }), TRS(x - 0.4, 9.05, -0.9, -Math.PI / 2)); }
    const holeY = NERVE_Y1 - FLOOR;
    b.add(wallX(Hq.x1, BZ, FZ, 0, 3, [[NERVE_Z - 0.32, NERVE_Z + 0.32, holeY - 0.3, holeY + 0.3]]), wallM, up);
    {
      const x = Hq.x1, t = 0.04, y0 = NERVE_Y1 - 0.3, y1 = NERVE_Y1 + 0.3, z0 = NERVE_Z - 0.32, z1 = NERVE_Z + 0.32;                    // the brass hatch rim lining the hole
      c.box(P.brass, x - 0.06, y0 - t, z0 - t, x + 0.05, y0, z1 + t, "#c8923a"); c.box(P.brass, x - 0.06, y1, z0 - t, x + 0.05, y1 + t, z1 + t, "#c8923a");
      c.box(P.brass, x - 0.06, y0, z0 - t, x + 0.05, y1, z0, "#c8923a"); c.box(P.brass, x - 0.06, y0, z1, x + 0.05, y1, z1 + t, "#c8923a");
    }
    b.add(flat(Hq.x0, BZ, Hq.x1, FZ, CEIL), P.cut, undefined, "#ffb8c8");
    b.box(P.paint, Hq.x0 - 0.3, CEIL + 0.012, BZ - 0.3, Hq.x1 + 0.3, CEIL + 0.4, FZ + 0.05, "#e898a8");                                          // roof slab
    for (let i = 0; i < 12; i++) c.add(new THREE.SphereGeometry(0.3 + (i % 3) * 0.05, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), P.paint, TRS(-2.4 + i * 0.44, CEIL + 0.4, -1.5 + ((i * 37) % 5) * 0.55, 0, 0, 0, [1.3, 0.55, 1.1]), "#f4a8b8");
    for (let i = 0; i < 6; i++) c.add(new THREE.SphereGeometry(0.26, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), P.paint, TRS(-2.2 + i * 0.88, CEIL + 0.38, FZ - 0.05, 0, Math.PI / 2, 0, [1.2, 1, 0.5]), "#f8b8c4");   // brain-fold lumps along the front edge
    // (qa) the bare pink ceiling, dressed: exposed pipes + a cable tray running across (hangers every ~0.9 m)
    for (const [z, y, r, col] of [[-1.75, CEIL - 0.14, 0.05, "#e8b040"], [-1.0, CEIL - 0.22, 0.07, "#3ab0c8"], [-0.25, CEIL - 0.12, 0.04, "#e8503a"], [0.35, CEIL - 0.18, 0.055, "#8ad870"]] as [number, number, number, string][]) {
      c.rod(P.brass, v3(Hq.x0, y, z), v3(Hq.x1, y, z), r, 8, col);
      for (let x = Hq.x0 + 0.5; x < Hq.x1; x += 0.9) c.rod(P.brass, v3(x, y, z), v3(x, CEIL, z), 0.012, 4, "#6a6a72");
    }
    c.box(P.paint, Hq.x0, CEIL - 0.3, -0.7, Hq.x1, CEIL - 0.26, -0.45, "#5a5a66");                                                         // the cable tray
    for (let i = 0; i < 5; i++) c.rod(P.brass, v3(Hq.x0, CEIL - 0.24 + 0.012 * (i % 2), -0.67 + i * 0.05), v3(Hq.x1, CEIL - 0.24 + 0.012 * ((i + 1) % 2), -0.67 + i * 0.05), 0.02, 5, ["#e8302a", "#2a78b8", "#ffd23a", "#58d27a", "#b07ad8"][i]);
    b.box(P.paint, Hq.x0, FLOOR, BZ, Hq.x1, FLOOR + 0.1, BZ + 0.03, "#6a3c1a");                                                           // skirting
    b.box(P.paint, Hq.x0, FLOOR + 2.55, BZ, Hq.x1, FLOOR + 2.6, BZ + 0.025, "#6a3c1a");                                                   // picture rail
    // ---- the JACK-PANEL board round interior's two plugs (EARS socket at PLUG_EAR_L, EYES socket at PLUG_EYE_L) ----
    {
      const cx = (PLUG_EAR_L[0] + PLUG_EYE_L[0]) / 2, cy = PLUG_EAR_L[1] + 0.12, w = 1.02, h = 0.96, z = BZ + 0.02, py = PLUG_EAR_L[1];
      c.box(P.paint, cx - w / 2, cy - h / 2, BZ, cx + w / 2, cy + h / 2, z + 0.02, "#26262e");
      c.box(P.brass, cx - w / 2 - 0.02, cy + h / 2 + 0.02, BZ, cx + w / 2 + 0.02, cy + h / 2 + 0.045, z + 0.03, "#d8a840"); c.box(P.brass, cx - w / 2 - 0.02, cy - h / 2 - 0.045, BZ, cx + w / 2 + 0.02, cy - h / 2 - 0.02, z + 0.03, "#d8a840");
      for (const [px, col] of [[PLUG_EAR_L[0], "#e8302a"], [PLUG_EYE_L[0], "#2a78b8"]] as [number, string][]) {
        c.torus(P.brass, 0.05, 0.009, TRS(px, py, z + 0.026), "#e8c060", Math.PI * 2, 6);
        c.add(new THREE.PlaneGeometry(0.25, 0.1), signMat(S, "dzJack" + col, col === "#e8302a" ? "EARS" : "EYES", { kind: "board", bg: col, fg: "#fff6ea", fontPx: 150 }, 512, 200, 0.2), TRS(px, py - 0.15, z + 0.03));
        c.sph(imat(S, { em: col === "#e8302a" ? [1.8, 0.2, 0.15] : [0.2, 0.6, 2.0] }), TRS(px, py + 0.12, z + 0.03, 0, 0, 0, 0.016), 8, "#ffffff");
      }
      for (let i = 0; i < 4; i++) { c.torus(P.brass, 0.04, 0.007, TRS(cx - 0.36 + i * 0.24, cy + 0.34, z + 0.026), "#c8923a", Math.PI * 2, 6); c.torus(P.brass, 0.04, 0.007, TRS(cx - 0.36 + i * 0.24, cy - 0.32, z + 0.026), "#c8923a", Math.PI * 2, 6); }
      c.add(new THREE.PlaneGeometry(0.46, 0.13), signMat(S, "dzSwitch", "SWITCHBOARD", { kind: "metal", fontPx: 84 }, 1024, 290, 0.15), TRS(cx, cy + h / 2 + 0.12, z + 0.03));
    }
    // ---- department signs over the EAR CAM + the EYES screen + a BRAIN HQ plaque (their areas below stay clear) ----
    {
      const z = BZ + 0.02, sy = EYES_L[1] + EYES_H / 2 + 0.3;
      c.add(new THREE.PlaneGeometry(0.78, 0.26), signMat(S, "dzEarsSign", "EARS DEPT.", { kind: "banner", bg: "#e8505a", fg: "#fff6ea", fontPx: 130 }, 1024, 340, 0.2), TRS(EARCAM_L[0], EARCAM_L[1] + 0.46, z + 0.01));
      c.add(new THREE.PlaneGeometry(0.9, 0.28), signMat(S, "dzEyesSign", "EYES DEPT.", { kind: "banner", bg: "#3a8ad8", fg: "#fff6ea", fontPx: 130 }, 1024, 340, 0.2), TRS(EYES_L[0], sy, z + 0.01));
      c.add(new THREE.PlaneGeometry(0.9, 0.28), signMat(S, "dzBrainSign", "BRAIN HQ", { kind: "metal", fontPx: 130 }, 1024, 320, 0.15), TRS(SPINO_L[0] - 0.05, SPINO_L[1] + SPINO_D / 2 + 0.28, z + 0.01));
    }
    // ---- the lilac spiral RUG under the desk + a tall filing cabinet + a side table ----
    c.add(new THREE.CircleGeometry(1.15, 40), imat(S, { map: DT.lilacRugTex(), rim: 0.12 }), TRS(0, FLOOR + 0.012, -0.55, 0, -Math.PI / 2));
    {
      const cx = 1.7, cz = -1.65;
      c.box(P.metal, cx - 0.2, FLOOR, cz - 0.28, cx + 0.2, FLOOR + 1.25, cz + 0.28, "#7d8c86");
      for (let i = 0; i < 4; i++) { c.rbox(P.metal, 0.34, 0.26, 0.02, 0.01, TRS(cx, FLOOR + 0.2 + i * 0.3, cz + 0.285), "#93a39c"); c.rbox(P.brass, 0.1, 0.03, 0.03, 0.01, TRS(cx, FLOOR + 0.26 + i * 0.3, cz + 0.31), "#e8c060"); }
      c.add(new THREE.PlaneGeometry(0.26, 0.09), signMat(S, "dzEcho", "ECHOES", { kind: "board", bg: "#fbe8c0", fontPx: 100 }, 512, 180, 0.15), TRS(cx, FLOOR + 1.1, cz + 0.297));
      const tx = -1.75, tz = -1.5, ty = FLOOR + 0.62;
      c.cyl(P.wood, 0.3, 0.3, 0.05, 20, TRS(tx, ty, tz), "#8a5a36"); c.rod(P.wood, v3(tx, FLOOR, tz), v3(tx, ty, tz), 0.04, 8, "#6a4234"); c.cyl(P.wood, 0.2, 0.2, 0.03, 16, TRS(tx, FLOOR + 0.015, tz), "#6a4234");
      c.add(lump(0.16, 0.2, 0.16, 71, 0.12, 12, true), P.paint, TRS(tx + 0.12, ty + 0.025, tz + 0.04), "#4aa86a"); c.cyl(P.paint, 0.09, 0.07, 0.11, 12, TRS(tx + 0.12, ty + 0.08, tz + 0.04), "#ffd86a");
      c.cyl(P.paint, 0.045, 0.04, 0.09, 12, TRS(tx - 0.12, ty + 0.075, tz - 0.05), "#d42a2a");
    }
    // ---- pendant lamps (sway) ----
    this.pendEm = imat(S, { em: [2.2, 1.7, 0.9] });
    [[-1.2, -0.8, 0.2], [1.2, -0.8, 2.6]].forEach(([x, z, ph]) => {
      const g = new THREE.Group(); g.position.set(x, CEIL, z); G.add(g); this.pend.push({ g, ph });
      const pb = new Bat();
      pb.rod(P.metal, v3(0, 0, 0), v3(0, -0.3, 0), 0.006, 4, "#6a6a72");
      pb.lathe(P.paint, ([[0.001, 0], [0.07, 0], [0.14, -0.1], [0.15, -0.12], [0.13, -0.11], [0.001, -0.015]] as [number, number][]), TRS(0, -0.3, 0), 20, "#b83a6a");
      pb.sph(this.pendEm, TRS(0, -0.37, 0, 0, 0, 0, 0.045), 10);
      pb.build(g, true);
    });
    // ---- SHOT 5 REDRESS (visible only in shot 5): ballet poster, DO NOT DISTURB hanger, tea tray + lamp, fairy lights, slippers ----
    {
      const z = BZ + 0.02;
      r.add(new THREE.PlaneGeometry(0.5, 0.7), imat(S, { map: DT.balletPosterTex(), self: [0.14, 0.14, 0.14], rim: 0.05 }), TRS(-1.12, FLOOR + 1.35, z + 0.012));
      r.box(P.brass, -1.12 - 0.27, FLOOR + 1.35 - 0.37, BZ, -1.12 + 0.27, FLOOR + 1.35 + 0.37, z + 0.006, "#c8962a");
      r.add(new THREE.PlaneGeometry(0.34, 0.2), signMat(S, "dzDnd", "DO NOT DISTURB", { kind: "warn", fontPx: 70, sub: "(MEDITATING)", subCol: "#2a1626" }, 1024, 600, 0.2), TRS(PLUG_EAR_L[0], PLUG_EAR_L[1] - 0.36, BZ + 0.06));
      r.rod(P.metal, v3(PLUG_EAR_L[0] - 0.08, PLUG_EAR_L[1] - 0.1, BZ + 0.05), v3(PLUG_EAR_L[0] - 0.05, PLUG_EAR_L[1] - 0.28, BZ + 0.055), 0.004, 4, "#6a6a72");
      const tx = -1.75, tz = -1.5, ty = FLOOR + 0.62 + 0.025;
      r.box(P.wood, tx - 0.22, ty, tz - 0.14, tx + 0.22, ty + 0.025, tz + 0.14, "#e8c88a");
      r.lathe(P.paint, ([[0.001, 0], [0.07, 0], [0.09, 0.07], [0.06, 0.13], [0.04, 0.15], [0.001, 0.15]] as [number, number][]), TRS(tx - 0.05, ty + 0.025, tz), 16, "#fff6ea");
      r.cyl(P.paint, 0.045, 0.04, 0.06, 12, TRS(tx + 0.12, ty + 0.055, tz + 0.04), "#fff6ea"); r.cyl(P.paint, 0.04, 0.04, 0.012, 12, TRS(tx + 0.12, ty + 0.085, tz + 0.04), "#c8782a");
      const teaEm = imat(S, { em: [2.4, 1.6, 0.8] });
      r.rod(P.metal, v3(tx - 0.28, ty, tz - 0.1), v3(tx - 0.28, ty + 0.3, tz - 0.1), 0.01, 6, "#6a6a72");
      r.lathe(P.paint, ([[0.001, 0], [0.05, 0], [0.09, 0.1], [0.001, 0.1]] as [number, number][]), TRS(tx - 0.28, ty + 0.3, tz - 0.1), 14, "#ffcf9a"); r.sph(teaEm, TRS(tx - 0.28, ty + 0.3, tz - 0.1, 0, 0, 0, 0.035), 8);
      for (const sx of [-0.1, 0.1]) r.add(lump(0.1, 0.05, 0.17, 33 + (sx > 0 ? 1 : 0), 0.08, 10, true), P.cloth, TRS(-0.62 + sx, FLOOR + 0.012, -0.45, 0.2), "#ff9ab8");   // (cam) the slippers kicked off beside her chair (OPCHAIR_L)
      this.fairyEm = imat(S, { em: [1.9, 1.7, 1.5] });
      const pts: THREE.Vector3[] = [], N = 30;
      for (let i = 0; i <= N; i++) { const u = i / N; pts.push(v3(-2.3 + 4.6 * u, FLOOR + 2.5 - 0.22 * Math.sin(Math.PI * u) * (1 - 0.3 * Math.sin(u * 9)), BZ + 0.05)); }
      r.tube(P.rubber, pts, 0.006, 60, "#2a2a34", 4);
      const cols = ["#ffd86a", "#ff9ac8", "#8ae8ff", "#b8ff9a", "#ffb870"];
      for (let i = 2; i < N - 1; i += 2) r.sph(this.fairyEm, TRS(pts[i].x, pts[i].y - 0.03, pts[i].z + 0.01, 0, 0, 0, 0.026), 8, cols[(i / 2) % 5]);
    }
    r.build(this.r5, false); G.add(this.r5);
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f), hq = hqAt(id, t);
    this.root.visible = true;
    this.r5.visible = id === 5;
    // the pendants sway; in the panic the bulbs stutter (5-frame holds, never below 55 %)
    const stut = 1 - 0.45 * hq.panic * (Math.floor(f / 5) % 2);
    this.pend.forEach(({ g, ph }) => { g.rotation.z = 0.05 * Math.sin(t * 1.1 + ph) + 0.05 * hq.panic * Math.sin(t * 7 + ph); g.rotation.x = 0.03 * Math.sin(t * 0.9 + ph * 2); });
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(2.2 * rg.em * stut, 1.7 * rg.em * stut * (1 - 0.35 * rg.alarm), 0.9 * rg.em * stut * (1 - 0.6 * rg.alarm));
    (this.fairyEm.uniforms.uEm.value as THREE.Vector3).set(1.9, 1.7, 1.5).multiplyScalar(0.8 + 0.2 * Math.sin(t * 2.2));
    const L = [
      lamp(W(-1.2, CEIL - 0.45, -0.8), rg, 0.95, 3.6, [1, 0.88, 0.62]), lamp(W(1.2, CEIL - 0.45, -0.8), rg, 0.95, 3.6, [1, 0.88, 0.62]),
      { p: v3(...W(-0.35, 9.5, -1.3)), c: [rg.fill[0] * 2.4, rg.fill[1] * 2.6, rg.fill[2] * 3.0] as [number, number, number], r: 3.4 },
      { p: v3(...W(0.2, 8.6, 2.6)), c: rg.fill, r: 6.5 },
      lamp(W(-1.75, FLOOR + 1.1, -1.4), rg, id === 5 ? 0.7 : 0.35, 2.4, [1, 0.8, 0.55]),
      lamp(W(1.74, 8.75, -1.7), rg, 0.4, 2.0, [1, 0.7, 0.6]),
    ];
    feedRig(this.S, id, rg, t, EAR, [Hq.x0 - 0.4, FLOOR, BZ - 0.3], [Hq.x1 + 0.4, CEIL + 0.4, 3.6], L, 0.6, [this.ap]);
  }
}
