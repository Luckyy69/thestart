// OWNER: agent a (sets). THE HUM LAB (local to LAB; shot 3 "lab"): a CLOSED cosy listening post lit by its OWN rig (sets_kit imat): the
// LOW SUN through the arched BACK-WALL WINDOW (screen-left; the analytic aperture throws its four-paned patch onto the desk + floor, the
// glazing bars' long shadows), the DESK LAMP (a visible bulb), the guard's little LANTERN on its hook, blue-violet shade + AO in the corners.
//   SHELL (sets_ghkit roomShell): teal plaster over a warm wood wainscot, honey boards, a COVED cream ceiling (never a flat band) with one
//     wooden beam, a rug.
//   THE WINDOW at win (arched, a wood frame + a cross of glazing bars, a deep reveal, a sill with a cactus); outside: a low warm sun over soft
//     lilac hills (labViewTex: the visible source).
//   THE DESK (top deskH) under the seismograph (body's drum at drum), a drawer, the DESK LAMP (left of the drum), a mug + pencil jar
//     (right). (The plaque stand is props'.)
//   THE RULER's BACKING BOARD behind ruler (a plain wood board with brass screws; props paint the scale + the HUM marker).
//   THE GUARD's post: a three-legged STOOL at guard + a little brass LANTERN on a wall hook (right of his head) + his headphones on a peg.
//   Shelves on the right wall (jars of tiny tuning forks, coiled cables, a cute old radio with a dial: no brand), two wordless posters.
//   Calm (plain plaster) behind the plaque, the ruler zone + the HUM tag and the guard's face. Watermark corner = plain wall / window glass.
import * as THREE from "three";
import { LAB } from "./story";
import { LABD, worldSun } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, setAperture, setLights, LDef, ellPts, funnel, clean } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { TAU, plasterTex, boardsTex, wainTex, rugRectTex, roomShell, mats, wrap } from "./sets_ghkit";
import * as MT from "./sets_mrtex";

const FRONT = 3.4, COVE = 0.3, WAIN = 0.9;
/** the window: centre (x, y) = win, half width, the sill + the spring line of the arch (exported for LabFx) */
export const LW = { hw: 0.45, y0: 1.15, y1: 2.35 };
/** the desk lamp's bulb + the guard's lantern (local) */
export const LAB_LAMP = V3(-1.0, 1.22, -0.72), LAB_LANTERN = V3(2.12, 1.52, -2.3);

type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; lan: C3 };
const RIG: Rig = { au: [0.4, 0.44, 0.66], ad: [0.42, 0.32, 0.24], sun: [3.4, 2.4, 1.3], lamp: [1.5, 1.05, 0.55], lan: [0.55, 0.38, 0.18] };
const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];

export class LabShell {
  root = new THREE.Group();
  private S = lset();
  private bulbM: THREE.ShaderMaterial; private lanM: THREE.ShaderMaterial;
  constructor() {
    const g = new THREE.Group(); g.position.set(...LAB); this.root.add(g);
    const { backZ: BZ, hw, ceil, win, deskH, drum, ruler, rulerY0, rulerY1, rulerW, guard } = LABD;
    const S = this.S, M = mats(S), b = new Bat(), c = new Bat();
    const wall = M.map("lbWall", wrap(plasterTex("lbWall", "#62aaa2", "#3e7e7a", "#9ad6ca")), [1 / 1.6, 1 / 1.6]);
    const ceilM = M.map("lbCeil", wrap(plasterTex("lbCeil", "#f4e6cc", "#dcc6a4", "#fff6e4")), [1 / 1.6, 1 / 1.6], 0, 0, 0.03);
    const wain = M.map("lbWain", wrap(wainTex("lbWain", "#b8844a", "#6a3e22", "#e8b878")), [1 / 0.8, 1 / WAIN]);
    const floor = M.map("lbFloor", wrap(boardsTex("lbFloor", "#c08a52", "#6a3e22", "#e8b478")), [1, 1], 30, 0.15);
    const wood = M.plain(30, 0.18), dark = M.plain(20, 0.12), brass = M.plain(40, 0.6, 0.12), plain = M.plain(), glaze = M.plain(50, 0.45, 0.1), glass = M.plain(60, 0.7, 0.2);
    // ================================================== THE SHELL (an arched window hole in the back wall)
    const [wx, wy] = [win[0], win[1]];
    const hole: THREE.Vector2[] = [new THREE.Vector2(wx - LW.hw, LW.y0), new THREE.Vector2(wx + LW.hw, LW.y0)];
    const ys = LW.y1 - LW.hw;
    for (let k = 0; k <= 24; k++) { const a = (k / 24) * Math.PI; hole.push(new THREE.Vector2(wx + LW.hw * Math.cos(a), ys + LW.hw * Math.sin(a))); }
    roomShell(b, { floor, wall, wain, ceil: ceilM, trim: wood, skirt: wood }, { x0: -hw, x1: hw, back: BZ, front: FRONT, ceil, cove: COVE, wainH: WAIN, backHoles: [hole] }, "#8a5a32", "#5a3a22");
    // the rug (under the desk + the stool)
    {
      const m = new THREE.Mesh(clean(new THREE.PlaneGeometry(3.2, 2.0).rotateX(-Math.PI / 2)), M.map("lbRug", rugRectTex("lbRug", "#c84a4a", "#3a5a8a", "#f0c860", "#fff0d8"), [1, 1]));
      m.position.set(0.3, 0.004, -1.0); m.receiveShadow = true; g.add(m);
    }
    // the ceiling beam (across x, a little behind the desk)
    c.box(wood, -hw, ceil - 0.2, -0.95, hw, ceil + 0.01, -0.75, "#8a5a32");
    // ================================================== THE WINDOW: reveal, outside painting, frame, glazing bars, sill + cactus
    {
      const inner = hole.map((p) => p.clone());
      b.add(funnel(hole, inner, 0, -0.22, (u, v, d) => V3(u, v, BZ + d)), M.plain(), undefined, "#e8d8b8");
      const out = new THREE.Mesh(new THREE.PlaneGeometry(2 * LW.hw + 0.3, LW.y1 - LW.y0 + 0.3), new THREE.MeshBasicMaterial({ map: MT.labViewTex(), fog: false }));
      out.position.set(wx, (LW.y0 + LW.y1) / 2, BZ - 0.24); out.layers.set(NOINK); g.add(out);
      // the frame: a tube round the outline + the bars (a cross)
      const fr = hole.map((p) => V3(p.x, p.y, BZ - 0.12)); fr.push(fr[0].clone());
      c.tube(wood, fr, 0.03, 80, "#f4ecd8", 6);
      c.box(wood, wx - 0.015, LW.y0, BZ - 0.14, wx + 0.015, LW.y1 - 0.01, BZ - 0.1, "#f4ecd8");
      c.box(wood, wx - LW.hw, ys - 0.015, BZ - 0.14, wx + LW.hw, ys + 0.015, BZ - 0.1, "#f4ecd8");
      c.box(wood, wx - LW.hw - 0.1, LW.y0 - 0.05, BZ, wx + LW.hw + 0.1, LW.y0, BZ + 0.14, "#f4ecd8");
      c.lathe(glaze, [[0.001, 0], [0.05, 0], [0.06, 0.09], [0.001, 0.09]], TRS(wx + 0.25, LW.y0, BZ + 0.07), 16, "#e86a4a");
      c.sph(M.plain(10, 0.1), TRS(wx + 0.25, LW.y0 + 0.16, BZ + 0.07, 0, 0, 0, [0.035, 0.08, 0.035]), 10, "#3a9a5a");
      // (QA-A C9) a proper little CACTUS silhouette: two upturned arms + a pink flower on top (never a floating pickle)
      for (const sd of [-1, 1]) {
        c.sph(M.plain(10, 0.1), TRS(wx + 0.25 + sd * 0.042, LW.y0 + 0.15 + (sd > 0 ? 0.02 : 0), BZ + 0.07, 0, 0, sd * 1.2, [0.016, 0.03, 0.016]), 8, "#3a9a5a");
        c.sph(M.plain(10, 0.1), TRS(wx + 0.25 + sd * 0.06, LW.y0 + 0.185 + (sd > 0 ? 0.02 : 0), BZ + 0.07, 0, 0, 0, [0.015, 0.035, 0.015]), 8, "#3a9a5a");
      }
      c.sph(M.plain(10, 0.1), TRS(wx + 0.25, LW.y0 + 0.245, BZ + 0.07, 0, 0, 0, [0.022, 0.014, 0.022]), 8, "#ff6aa8");
    }
    // ================================================== THE DESK + the desk lamp + the mug
    {
      const x0 = drum[0] - 0.7, x1 = drum[0] + 0.65, z0 = drum[2] - 0.38, z1 = drum[2] + 0.3, T = 0.045;
      c.rbox(wood, x1 - x0, T, z1 - z0, 0.012, TRS((x0 + x1) / 2, deskH - T / 2, (z0 + z1) / 2), "#a8743e", 2);
      for (const [x, z] of [[x0 + 0.05, z0 + 0.05], [x1 - 0.05, z0 + 0.05], [x0 + 0.05, z1 - 0.05], [x1 - 0.05, z1 - 0.05]]) c.box(wood, x - 0.03, 0, z - 0.03, x + 0.03, deskH - T, z + 0.03, "#7a4a2a");
      // a drawer box under the left side
      c.box(wood, x0 + 0.08, deskH - T - 0.16, z0 + 0.06, x0 + 0.5, deskH - T, z1 - 0.02, "#9a6436");
      c.sph(brass, TRS(x0 + 0.29, deskH - T - 0.08, z1 - 0.005, 0, 0, 0, 0.018), 8, "#d8a83a");
      c.box(wood, x0 + 0.06, 0.12, z0 + 0.05, x1 - 0.06, 0.15, z0 + 0.08, "#7a4a2a");
      // THE DESK LAMP (an articulated arm, a teal cone shade, a visible bulb)
      const [lx, ly, lz] = [LAB_LAMP.x, LAB_LAMP.y, LAB_LAMP.z];
      const base = V3(lx - 0.08, deskH, lz - 0.06), elbow = V3(lx - 0.14, deskH + 0.3, lz - 0.1), head = V3(lx - 0.02, ly + 0.1, lz - 0.02);
      c.cyl(dark, 0.08, 0.09, 0.025, 20, TRS(base.x, deskH + 0.012, base.z), "#2a6a6a");
      c.rod(brass, base, elbow, 0.012, 8, "#c8923a"); c.rod(brass, elbow, head, 0.012, 8, "#c8923a");
      c.sph(brass, TRS(elbow.x, elbow.y, elbow.z, 0, 0, 0, 0.022), 8, "#c8923a");
      const sh = new THREE.Matrix4().compose(V3(lx, ly + 0.04, lz), new THREE.Quaternion().setFromUnitVectors(V3(0, 1, 0), V3(-0.35, 1, -0.2).normalize()), V3(1, 1, 1));
      c.lathe(M.plain(50, 0.4, 0.12), [[0.02, 0.1], [0.04, 0.09], [0.12, 0.0], [0.125, -0.01], [0.115, 0.0], [0.036, 0.085], [0.018, 0.095]], sh, 28, "#2aa0a0");
      this.bulbM = M.glow("lbBulb", [3, 2.4, 1.4]);
      c.sph(this.bulbM, TRS(lx, ly + 0.02, lz, 0, 0, 0, [0.035, 0.04, 0.035]), 12, "#ffffff");
      // the mug + a pencil jar (right of the drum)
      const mx = drum[0] + 0.46, mz = drum[2] + 0.08;
      c.cyl(glaze, 0.045, 0.04, 0.1, 18, TRS(mx, deskH + 0.05, mz), "#f4ece0");
      c.torus(glaze, 0.03, 0.009, TRS(mx + 0.05, deskH + 0.055, mz, 0, 0, Math.PI / 2), "#f4ece0", TAU, 6);
      c.cyl(plain, 0.04, 0.04, 0.004, 16, TRS(mx, deskH + 0.095, mz), "#6a3a1a");
      c.cyl(glaze, 0.04, 0.04, 0.11, 16, TRS(mx + 0.02, deskH + 0.055, mz - 0.18), "#3a6ad8");
      for (let k = 0; k < 4; k++) c.rod(plain, V3(mx + 0.02, deskH + 0.05, mz - 0.18), V3(mx + 0.02 + (k - 1.5) * 0.02, deskH + 0.2, mz - 0.18 + (k % 2 ? 0.015 : -0.015)), 0.005, 5, ["#ffd23a", "#e0303a", "#2ab84a", "#ff8a2a"][k]);
      // a closed notebook (blank) left of the drum
      c.rbox(plain, 0.22, 0.02, 0.16, 0.004, TRS(drum[0] - 0.4, deskH + 0.01, drum[2] + 0.12, 0.25), "#e0403a", 1);
    }
    // ================================================== THE RULER's BACKING BOARD (plain wood + brass screws)
    {
      const [rx] = [ruler[0]], y0 = rulerY0 - 0.06, y1 = rulerY1 + 0.06, w = rulerW + 0.16;
      c.rbox(wood, w, y1 - y0, 0.03, 0.01, TRS(rx, (y0 + y1) / 2, BZ + 0.016), "#c89a60", 2);
      for (const [sx, sy] of [[-1, y0 + 0.05], [1, y0 + 0.05], [-1, y1 - 0.05], [1, y1 - 0.05]]) c.cyl(brass, 0.014, 0.014, 0.01, 10, TRS(rx + sx * (w / 2 - 0.035), sy, BZ + 0.033, 0, Math.PI / 2), "#d8a83a");
    }
    // ================================================== THE GUARD's post: the stool, the lantern on a hook, his headphones on a peg
    {
      const [gx, , gz] = guard, sh = 0.42;
      c.cyl(wood, 0.19, 0.19, 0.045, 24, TRS(gx, sh, gz), "#b07a44");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU + 0.4; c.rod(wood, V3(gx + Math.cos(a) * 0.11, sh, gz + Math.sin(a) * 0.11), V3(gx + Math.cos(a) * 0.2, 0, gz + Math.sin(a) * 0.2), 0.016, 6, "#8a5a32"); }
      c.torus(wood, 0.15, 0.01, TRS(gx, 0.16, gz, 0, Math.PI / 2), "#8a5a32", TAU, 6);
      // the lantern on a wall hook
      const L = LAB_LANTERN;
      c.box(dark, L.x - 0.015, L.y + 0.2, BZ, L.x + 0.015, L.y + 0.23, BZ + 0.14, "#3a2a2a");
      c.rod(dark, V3(L.x, L.y + 0.21, L.z), V3(L.x, L.y + 0.14, L.z), 0.006, 5, "#3a2a2a");
      c.cyl(brass, 0.045, 0.06, 0.04, 12, TRS(L.x, L.y + 0.12, L.z), "#c8923a");
      c.cyl(brass, 0.065, 0.065, 0.02, 12, TRS(L.x, L.y - 0.1, L.z), "#c8923a");
      c.cyl(glass, 0.05, 0.05, 0.18, 14, TRS(L.x, L.y, L.z), "#fff0c0", true);
      this.lanM = M.glow("lbLan", [2.6, 1.9, 0.9]);
      c.sph(this.lanM, TRS(L.x, L.y - 0.01, L.z, 0, 0, 0, [0.025, 0.04, 0.025]), 10, "#ffffff");
      // the headphones on a peg (generic: a band + two round cups), right of the lantern
      const hx = 2.3, hy = 1.12;
      c.rod(wood, V3(hx, hy + 0.12, BZ), V3(hx, hy + 0.12, BZ + 0.08), 0.012, 6, "#7a4a2a");
      c.torus(dark, 0.1, 0.012, TRS(hx, hy + 0.04, BZ + 0.06, 0, 0, 0), "#2a2a3a", Math.PI, 8);
      for (const s of [-1, 1]) c.cyl(dark, 0.05, 0.05, 0.035, 16, TRS(hx + s * 0.1, hy + 0.02, BZ + 0.06, 0, Math.PI / 2), "#e0403a");
    }
    // ================================================== the right-wall SHELVES: jars of tuning forks, cables, the old radio
    {
      const x = hw, z0 = BZ + 0.15, z1 = BZ + 1.25;
      for (const y of [1.35, 1.8]) {
        c.box(wood, x - 0.26, y - 0.025, z0, x, y, z1, "#a8743e");
        for (const z of [z0 + 0.08, z1 - 0.08]) c.box(brass, x - 0.15, y - 0.13, z - 0.01, x, y - 0.025, z + 0.01, "#5a3a2a");
      }
      // the old radio (a rounded wooden box, a speaker cloth, a dial window, two knobs: no brand)
      const ry = 1.35, rz = z0 + 0.35;
      c.rbox(wood, 0.22, 0.2, 0.34, 0.04, TRS(x - 0.13, ry + 0.1, rz), "#8a4a2a", 3);
      const cloth = M.map("lbGrille", MT.grilleTex("radio", "#e8c890", "#a8804a"), [1 / 0.1, 1 / 0.1]);
      c.plane(cloth, 0.16, 0.1, TRS(x - 0.241, ry + 0.12, rz - 0.04, -Math.PI / 2), "#ffffff");
      const dialM = M.map("lbDial", MT.dialTex(), [1, 1], 0, 0, 0.05);
      c.plane(dialM, 0.1, 0.05, TRS(x - 0.241, ry + 0.12, rz + 0.1, -Math.PI / 2), "#ffffff");
      for (const dz of [0.07, 0.13]) c.cyl(brass, 0.016, 0.016, 0.02, 12, TRS(x - 0.245, ry + 0.05, rz + dz, 0, 0, Math.PI / 2), "#d8a83a");
      // jars of tiny tuning forks (glass + forks)
      for (let i = 0; i < 3; i++) {
        const jz = z0 + 0.72 + i * 0.16, jy = 1.35;
        c.cyl(glass, 0.05, 0.05, 0.14, 16, TRS(x - 0.12, jy + 0.07, jz), "#d8f0f0", true);
        c.cyl(brass, 0.052, 0.052, 0.02, 16, TRS(x - 0.12, jy + 0.15, jz), "#c8923a");
        for (let k = 0; k < 3; k++) { const ox = (k - 1) * 0.018; c.rod(brass, V3(x - 0.12 + ox, jy + 0.01, jz), V3(x - 0.12 + ox, jy + 0.11, jz), 0.004, 4, "#c8ccd8"); }
      }
      // coiled cables + a small gramophone horn on the upper shelf
      for (let i = 0; i < 2; i++) c.torus(dark, 0.07, 0.016, TRS(x - 0.12, 1.8 + 0.02 + i * 0.03, z0 + 0.25, 0, Math.PI / 2), i ? "#e0403a" : "#2a6ad8", TAU, 8);
      c.lathe(brass, [[0.012, 0], [0.02, 0.1], [0.05, 0.2], [0.11, 0.26], [0.105, 0.265], [0.045, 0.2], [0.008, 0.1], [0.004, 0]], TRS(x - 0.14, 1.8 + 0.06, z0 + 0.75, 0, 0, Math.PI / 2 + 0.3), 24, "#d8a83a");
      c.box(wood, x - 0.2, 1.8, z0 + 0.62, x - 0.06, 1.88, z0 + 0.86, "#7a4a2a");
    }
    // ================================================== two wordless POSTERS (between the plaque zone + the ruler; on the left wall)
    {
      const poster = (k: 0 | 1 | 2, w: number, h: number, mx: THREE.Matrix4) => {
        c.plane(M.map("lbPoster" + k, MT.posterTex(k), [1, 1], 0, 0, 0.03), w, h, mx, "#ffffff");
      };
      poster(0, 0.42, 0.56, TRS(0.18, 1.98, BZ + 0.006));
      poster(1, 0.42, 0.56, TRS(-hw + 0.006, 1.8, -0.4, Math.PI / 2));
      poster(2, 0.36, 0.48, TRS(-hw + 0.006, 1.74, 0.5, Math.PI / 2));
    }
    b.build(g, false); c.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const S = this.S, rg = RIG, { backZ: BZ, hw, ceil, win } = LABD;
    const W = (x: number, y: number, z: number) => V3(LAB[0] + x, LAB[1] + y, LAB[2] + z);
    S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.12; S.u.uSpSh.value = 0; S.u.uDK.value = 0; S.u.uMapK.value = 0.85;
    (S.u.uO.value as THREE.Vector3).set(...LAB);
    (S.u.uBA0.value as THREE.Vector3).set(-hw, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(hw, ceil, FRONT);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
    S.u.uAO.value = 0.72; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    (S.u.uSD.value as THREE.Vector3).copy(worldSun(id));
    const hh = (LW.y1 - LW.y0) / 2;
    setAperture(S, 0, { c: W(win[0], LW.y0 + hh, BZ), n: V3(0, 0, 1), u: V3(1, 0, 0), v: V3(0, 1, 0), hw: LW.hw, hh, bays: 1, pier: 0, arch: true, cols: 2, rows: 2, bar: 0.016 });
    setAperture(S, 1, null);
    const BL = S.u.uBl.value as number[]; for (let i = 0; i < 8; i++) BL[i] = 0;
    (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    const L: LDef[] = [
      { p: W(LAB_LAMP.x, LAB_LAMP.y - 0.04, LAB_LAMP.z + 0.02), c: rg.lamp, r: 1.5 },     // the desk lamp (its warm pool on the desk)
      { p: W(LAB_LANTERN.x - 0.05, LAB_LANTERN.y, LAB_LANTERN.z + 0.1), c: rg.lan, r: 1.2 }, // the guard's lantern
      { p: W(win[0], win[1], BZ + 0.6), c: k3(rg.sun, 0.08), r: 3.0 },                 // the window's soft bounce
      { p: W(0.2, 1.6, 2.8), c: [0.16, 0.17, 0.26], r: 4.5 },                          // a cool camera-side fill
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.bulbM.uniforms.uEm.value as THREE.Vector3).set(3.2, 2.6, 1.6);
    (this.lanM.uniforms.uEm.value as THREE.Vector3).set(2.6, 1.9, 0.9);
  }
}
void ellPts;
