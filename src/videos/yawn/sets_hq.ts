// OWNER: agent a (sets). BRAIN HQ SHELL (local to HEAD, the floor above the skull band: sets_layout HQD; shot 2): dizzy's
// switchboard room (sage neuron-sprig wallpaper over honey wainscot, dusty boards, a pink brain-fold roof) RE-USED. LEAD:
// imports re-pointed to the yawn contracts; dizzy's jack panel + shot-5 ballet redress REMOVED (the jack-panel wall area is
// now interior's HQ RADIATOR, story RAD_L). Re-dress for "Catch This Yawn" (see the brief): OVERHEATED (heat-warped posters,
// a melting wall clock, a "HOT HOT HOT" thermometer decal, a sweaty window) -> COOLED (frost on the window, icicles on the
// pipes: swap by coolAt.heat / frost), a "BRAIN COOLING DEPT." sign, the pneumatic MEMO tube (story MEMO_L). Interior owns
// the desk / lever / fan / screens / gauge / radiator / chart: their areas stay CLEAR. Own light rig (sets_trig).
import * as THREE from "three";
import { HEAD, HQ_FLOOR, HQ_BACK, PIPE_Z, PIPE_Y1, CHART_L, EYES_L, EYES_H, THERMO_L, THERMO_D, MEMO_L, coolAt } from "./story";
import { ctex } from "../bridge/paint";
import { HQD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, wallZ, wallX, lump, lset, imat, Aperture } from "./sets_kit";
import { dzPal, signMat } from "./sets_dzkit";
import * as HT from "./sets_hqtex";
import * as DT from "./sets_dztex";
import { trigAt, feedRig, lamp } from "./sets_trig";

const Hq = HQD, FLOOR = HQ_FLOOR, BZ = HQ_BACK, FZ = 0.6, CEIL = Hq.ceilY;
const W = (x: number, y: number, z: number): [number, number, number] => [HEAD[0] + x, y, z];

export class HqShell {
  root = new THREE.Group();
  private S = lset();
  /** the SUN APERTURE: a tall window in the left wall (the beam crosses the room toward the camera side) */
  private ap: Aperture = { c: new THREE.Vector3(HEAD[0] + Hq.x0, 9.05, -0.9), n: new THREE.Vector3(1, 0, 0), u: new THREE.Vector3(0, 0, 1), v: new THREE.Vector3(0, 1, 0), hw: 0.6, hh: 0.8, bays: 1, pier: 0, arch: false, cols: 0, rows: 0, bar: 0 };
  private pend: { g: THREE.Group; ph: number }[] = [];
  private pendEm!: THREE.ShaderMaterial;
  private ice = new THREE.Group();
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...HEAD);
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
    const holeY = PIPE_Y1 - FLOOR;
    b.add(wallX(Hq.x1, BZ, FZ, 0, 3, [[PIPE_Z - 0.32, PIPE_Z + 0.32, holeY - 0.3, holeY + 0.3]]), wallM, up);
    {
      const x = Hq.x1, t = 0.04, y0 = PIPE_Y1 - 0.3, y1 = PIPE_Y1 + 0.3, z0 = PIPE_Z - 0.32, z1 = PIPE_Z + 0.32;                    // the brass hatch rim lining the hole
      c.box(P.brass, x - 0.06, y0 - t, z0 - t, x + 0.05, y0, z1 + t, "#c8923a"); c.box(P.brass, x - 0.06, y1, z0 - t, x + 0.05, y1 + t, z1 + t, "#c8923a");
      c.box(P.brass, x - 0.06, y0, z0 - t, x + 0.05, y1, z0, "#c8923a"); c.box(P.brass, x - 0.06, y0, z1, x + 0.05, y1, z1 + t, "#c8923a");
    }
    b.add(flat(Hq.x0, BZ, Hq.x1, FZ, CEIL), P.cut, undefined, "#ffb8c8");
    b.box(P.paint, Hq.x0 - 0.3, CEIL + 0.012, BZ - 0.3, Hq.x1 + 0.3, CEIL + 0.4, FZ + 0.05, "#e898a8");                                          // roof slab
    // (qa) the dollhouse CUT FACE beside HQ (bone, like the skull band's front rind): the rides never look past HQ's side walls into a void
    for (const sx of [-1, 1]) {
      const xa = sx < 0 ? Hq.x0 - 2.6 : Hq.x1, xb = sx < 0 ? Hq.x0 : Hq.x1 + 2.6, xe = sx < 0 ? Hq.x0 : Hq.x1;
      b.box(P.bone, xa, FLOOR - 0.3, FZ - 0.04, xb, CEIL + 0.42, FZ + 0.03, "#fff0e0");
      c.box(P.brass, xe - 0.05, FLOOR - 0.3, FZ + 0.03, xe + 0.05, CEIL + 0.42, FZ + 0.06, "#e8b84a");
      for (let i = 0; i < 4; i++) c.add(new THREE.CircleGeometry(1, 28), P.paint, TRS(xe + sx * (0.7 + 0.5 * (i % 2)), FLOOR + 0.5 + i * 0.72, FZ + 0.035, 0, 0, 0, [0.22 + 0.06 * (i % 3), 0.15 + 0.04 * (i % 2), 1]), "#f4cfc0");   // bone pores
    }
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
    // (yawn) dizzy's JACK-PANEL board removed: interior's HQ RADIATOR (story RAD_L, RAD_W x RAD_H) hangs on this wall area now
    // ---- department signs over the EAR CAM + the EYES screen + a BRAIN HQ plaque (their areas below stay clear) ----
    {
      const z = BZ + 0.02, sy = EYES_L[1] + EYES_H / 2 + 0.3;
      c.add(new THREE.PlaneGeometry(0.78, 0.26), signMat(S, "dzEarsSign", "TEMP LOG", { kind: "banner", bg: "#e8505a", fg: "#fff6ea", fontPx: 130 }, 1024, 340, 0.2), TRS(CHART_L[0], CHART_L[1] + 0.46, z + 0.01));
      c.add(new THREE.PlaneGeometry(0.9, 0.28), signMat(S, "dzEyesSign", "EYES", { kind: "banner", bg: "#3a8ad8", fg: "#fff6ea", fontPx: 130 }, 1024, 340, 0.2), TRS(EYES_L[0], sy, z + 0.01));
      c.add(new THREE.PlaneGeometry(0.9, 0.316), signMat(S, "ywBrainSign", "BRAIN HQ", { kind: "metal", fontPx: 120, sub: "BRAIN COOLING DEPT.", subCol: "#1e3a8a" }, 1024, 360, 0.15), TRS(THERMO_L[0] - 0.05, THERMO_L[1] + THERMO_D / 2 + 0.3, z + 0.01));
    }
    // ---- the lilac spiral RUG under the desk + a tall filing cabinet + a side table ----
    // (qa) dizzy's lilac spiral rug replaced: a cool-blue braided oval (rings, no spiral)
    for (const [r, col, dy] of [[1.15, "#2f7fa8", 0.012], [0.98, "#f2ead2", 0.014], [0.9, "#4aa6cc", 0.016], [0.56, "#f2ead2", 0.018], [0.5, "#3a92bc", 0.02]] as [number, string, number][])
      c.add(new THREE.CircleGeometry(r, 48), P.paint, TRS(0, FLOOR + dy, -0.55, 0, -Math.PI / 2, 0, [1, 0.8, 1]), col);
    void DT;
    {
      const cx = -2.12, cz = 0.18;                                                                                  // (yawn) moved to the front-left corner: the radiator wall stays clear
      c.box(P.metal, cx - 0.2, FLOOR, cz - 0.28, cx + 0.2, FLOOR + 1.25, cz + 0.28, "#7d8c86");
      for (let i = 0; i < 4; i++) { c.rbox(P.metal, 0.34, 0.26, 0.02, 0.01, TRS(cx, FLOOR + 0.2 + i * 0.3, cz + 0.285), "#93a39c"); c.rbox(P.brass, 0.1, 0.03, 0.03, 0.01, TRS(cx, FLOOR + 0.26 + i * 0.3, cz + 0.31), "#e8c060"); }
      c.add(new THREE.PlaneGeometry(0.26, 0.09), signMat(S, "ywIce", "ICE: 0", { kind: "board", bg: "#cfe8ff", fontPx: 100 }, 512, 180, 0.15), TRS(cx, FLOOR + 1.1, cz + 0.297));
      const tx = -1.75, tz = -1.5, ty = FLOOR + 0.62;
      c.cyl(P.wood, 0.3, 0.3, 0.05, 20, TRS(tx, ty, tz), "#8a5a36"); c.rod(P.wood, v3(tx, FLOOR, tz), v3(tx, ty, tz), 0.04, 8, "#6a4234"); c.cyl(P.wood, 0.2, 0.2, 0.03, 16, TRS(tx, FLOOR + 0.015, tz), "#6a4234");
      c.add(lump(0.16, 0.2, 0.16, 71, 0.12, 12, true), P.paint, TRS(tx + 0.12, ty + 0.025, tz + 0.04), "#4aa86a"); c.cyl(P.paint, 0.09, 0.07, 0.11, 12, TRS(tx + 0.12, ty + 0.08, tz + 0.04), "#ffd86a");
      c.cyl(P.paint, 0.045, 0.04, 0.09, 12, TRS(tx - 0.12, ty + 0.075, tz - 0.05), "#d42a2a");
    }
    // ---- (yawn) the HEATWAVE re-dress (the plaque reads "BRAIN HQ / COOLING DEPT."), a heat-warped "THINK COOL
    // THOUGHTS" poster + a melting clock between the EYES screen and the gauge, the pneumatic MEMO tube run, icicles (frost) ----
    {
      // the THINK COOL THOUGHTS poster (warped: a curled lower corner)
      const pg = new THREE.PlaneGeometry(0.34, 0.5, 8, 8), pp = pg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < pp.count; i++) { const x = pp.getX(i), yy = pp.getY(i), k = Math.max(0, (x - yy * 0.6 - 0.05) / 0.3); pp.setZ(i, 0.06 * k * k + 0.008 * Math.sin(yy * 20)); }
      pg.computeVertexNormals();
      c.add(pg, imat(S, { map: coolPosterTex(), self: [0.16, 0.16, 0.16], rim: 0.05 }), TRS(0.72, 9.38, BZ + 0.015, 0, 0, -0.05));
      // the MELTING clock (a drooping face)
      const cg = new THREE.CircleGeometry(0.13, 40), cp = cg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < cp.count; i++) { const x = cp.getX(i), yy = cp.getY(i); if (yy < 0) cp.setY(i, yy * (1.12 + 0.55 * Math.max(0, 1 - Math.abs(x + 0.03) / 0.07))); }
      c.add(cg, imat(S, { map: HT.clockTex(), self: [0.12, 0.12, 0.12], spec: 60, specK: 0.4 }), TRS(0.72, 10.0, BZ + 0.02, 0, 0, 0.12));
      c.add(new THREE.RingGeometry(0.13, 0.15, 40, 1, 0.1, Math.PI - 0.2), P.brass, TRS(0.72, 10.0, BZ + 0.025, 0, 0, 0.12), "#e8c060");
      // (cam) the MEMO tube run is props_hq's (mouth + its own riser to the ceiling): the duplicate glass run here was removed
      // ICICLES under the ceiling pipes (grow with coolAt.frost)
      const ib = new Bat(), ice = imat(S, { spec: 120, specK: 1.4, rim: 0.7 });
      for (const [zz, yy, rr] of [[-1.75, CEIL - 0.14, 0.05], [-1.0, CEIL - 0.22, 0.07], [-0.25, CEIL - 0.12, 0.04], [0.35, CEIL - 0.18, 0.055]] as [number, number, number][]) for (let x = Hq.x0 + 0.2; x < Hq.x1 - 0.1; x += 0.23) {
        const L2 = 0.06 + 0.1 * Math.abs(Math.sin(x * 7.3 + zz * 3));
        ib.add(new THREE.ConeGeometry(0.014, L2, 6), ice, TRS(x, yy - rr - L2 / 2 + 0.004, zz, 0, Math.PI), "#e8f8ff");
      }
      ib.build(this.ice, false); G.add(this.ice);
      for (const m of this.ice.children) { (m as THREE.Mesh).position.y = 0; }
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
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const rg = trigAt(id, f), hq = { panic: 0 }, cool = coolAt(id, t);
    this.root.visible = true;
    // the pendants sway; in the panic the bulbs stutter (5-frame holds, never below 55 %)
    const stut = 1 - 0.45 * hq.panic * (Math.floor(f / 5) % 2);
    this.pend.forEach(({ g, ph }) => { g.rotation.z = 0.05 * Math.sin(t * 1.1 + ph) + 0.05 * hq.panic * Math.sin(t * 7 + ph); g.rotation.x = 0.03 * Math.sin(t * 0.9 + ph * 2); });
    (this.pendEm.uniforms.uEm.value as THREE.Vector3).set(2.2 * rg.em * stut, 1.7 * rg.em * stut * (1 - 0.35 * rg.alarm), 0.9 * rg.em * stut * (1 - 0.6 * rg.alarm));
    const L = [
      lamp(W(-1.2, CEIL - 0.45, -0.8), rg, 0.95, 3.6, [1, 0.88, 0.62]), lamp(W(1.2, CEIL - 0.45, -0.8), rg, 0.95, 3.6, [1, 0.88, 0.62]),
      { p: v3(...W(-0.35, 9.5, -1.3)), c: [rg.fill[0] * 2.4, rg.fill[1] * 2.6, rg.fill[2] * 3.0] as [number, number, number], r: 3.4 },
      { p: v3(...W(0.2, 8.6, 2.6)), c: rg.fill, r: 6.5 },
      lamp(W(-1.75, FLOOR + 1.1, -1.4), rg, 0.35, 2.4, [1, 0.8, 0.55]),
      lamp(W(1.74, 8.75, -1.7), rg, 0.4, 2.0, [1, 0.7, 0.6]),
    ];
    // icicles grow down from the ceiling pipes as the frost spreads (scale about each pipe's underside: the group is
    // rebuilt as a scale on y about the ceiling)
    const fr = Math.max(0, Math.min(1, cool.frost * (1 - cool.heat * 0.6) + cool.flood * 0.6));
    this.ice.visible = id === 2 && fr > 0.02; this.ice.scale.set(1, Math.max(0.02, fr), 1); this.ice.position.y = (1 - Math.max(0.02, fr)) * CEIL;
    feedRig(this.S, id, rg, t, HEAD, [Hq.x0 - 0.4, FLOOR, BZ - 0.3], [Hq.x1 + 0.4, CEIL + 0.4, 3.6], L, 0.6, [this.ap]);
  }
}

/** "THINK COOL THOUGHTS": a sweating penguin on an ice floe (generic poster) */
const coolPosterTex = () => ctex("ywCoolPoster", 340, 500, (g) => {
  const INK = "#1c1420", gr = g.createLinearGradient(0, 0, 0, 500); gr.addColorStop(0, "#9ad8ff"); gr.addColorStop(1, "#e8f8ff"); g.fillStyle = gr; g.fillRect(0, 0, 340, 500);
  g.fillStyle = "#ffffff"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.moveTo(30, 380); g.lineTo(310, 380); g.lineTo(280, 430); g.lineTo(60, 430); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = "#22222e"; g.beginPath(); g.ellipse(170, 300, 58, 82, 0, 0, Math.PI * 2); g.fill(); g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(170, 315, 38, 62, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#ffb02a"; g.beginPath(); g.moveTo(160, 262); g.lineTo(180, 262); g.lineTo(170, 280); g.closePath(); g.fill();
  g.fillStyle = "#ffffff"; for (const x of [152, 188]) { g.beginPath(); g.arc(x, 245, 9, 0, Math.PI * 2); g.fill(); } g.fillStyle = INK; for (const x of [152, 188]) { g.beginPath(); g.arc(x, 247, 4, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "#4ab0ff"; for (const [x, y] of [[110, 230], [232, 215], [240, 260]]) { g.beginPath(); g.moveTo(x, y - 14); g.quadraticCurveTo(x + 10, y + 4, x, y + 8); g.quadraticCurveTo(x - 10, y + 4, x, y - 14); g.fill(); }
  g.fillStyle = "#1e3a8a"; g.font = "900 44px 'DejaVu Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("THINK", 170, 50); g.fillText("COOL", 170, 100); g.font = "900 34px 'DejaVu Sans', sans-serif"; g.fillText("THOUGHTS", 170, 146);
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 332, 492);
});
