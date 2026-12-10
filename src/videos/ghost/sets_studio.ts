// OWNER: agent a (sets). THE STUDIO inside the brain (local to STUDIO; shot 7 "PAINTED"; look "studio"). A CLOSED attic art studio lit by its
// OWN rig (sets_kit imat): a LOW SUN through a ROUND WINDOW (back wall, screen-RIGHT: the watermark corner stays calm wall) throws a long
// four-paned pool across the floor in front of the easel; a hanging enamel LAMP (visible bulb) warms the painter; blue shade + AO in corners.
//   SHELL: warm apricot plaster over a sage wainscot, paint-dripped boards, a soft PINK "brain-fold" ceiling (cute painted squiggles).
//   THE EASEL: a sturdy A-frame behind the canvas (props' painting sits on CANVAS_L), its tray at the canvas bottom; a palette table beside it.
//   Dressing: low shelves of paint pots + brush jars (back-left, y <= 1.6), blank canvases leaning right, a stool, a plant.
import * as THREE from "three";
import { STUDIO } from "./story";
import { STUDIOD, worldSun } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, setAperture, setLights, LDef, ellPts, funnel, clean } from "./sets_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { TAU, plasterTex, boardsTex, wainTex, roomShell, mats, wrap } from "./sets_ghkit";

const FRONT = 4.8, COVE = 0.34, WAIN = 0.85;
/** the round window (back wall, screen-RIGHT, clear of the painter so its beam + floor pool read): exported for StudioFx */
export const WX = 1.02, WY = 2.2, WR = 0.36;
const brainTex = () => ctex("ghBrainCeil", 512, 512, (g, r) => {
  g.fillStyle = "#f8b8c4"; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 20; k++) { const x = r() * 512, y = r() * 512, rad = 60 + r() * 110, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(255,220,226,0.5)" : "rgba(230,150,170,0.35)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - rad, y - rad, 2 * rad, 2 * rad); }
  g.lineCap = "round"; g.lineJoin = "round";
  // soft tileable fold squiggles: a shadow stroke + a highlight stroke offset
  for (let row = 0; row < 6; row++) for (const pass of [0, 1]) {
    g.strokeStyle = pass ? "rgba(255,232,236,0.7)" : "rgba(200,110,140,0.55)"; g.lineWidth = pass ? 5 : 9;
    g.beginPath();
    const y0 = row * 85 + 40 + (pass ? -4 : 0);
    for (let x = -20; x <= 532; x += 4) { const y = y0 + 22 * Math.sin((x / 512) * TAU * 3 + row * 1.7) + 9 * Math.sin((x / 512) * TAU * 7 + row); if (x === -20) g.moveTo(x, y); else g.lineTo(x, y); }
    g.stroke();
  }
});
const dripTex = () => ctex("ghStudioDrips", 512, 512, (g, r) => {
  g.clearRect(0, 0, 512, 512);
  const cols = ["#e8303a", "#2a6ae8", "#f0c020", "#2ab84a", "#ff8a2a", "#a05ad0"];
  for (let i = 0; i < 26; i++) { const x = r() * 512, y = r() * 512, s = 4 + 14 * r(); g.fillStyle = cols[i % cols.length]; g.globalAlpha = 0.75; g.beginPath(); g.ellipse(x, y, s, s * (0.6 + 0.4 * r()), r() * 3, 0, TAU); g.fill(); for (let j = 0; j < 3; j++) { g.beginPath(); g.arc(x + (r() - 0.5) * s * 4, y + (r() - 0.5) * s * 4, 1.5 + 2 * r(), 0, TAU); g.fill(); } }
  g.globalAlpha = 1;
});
const outsideTex = () => ctex("ghStudioOut", 256, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, "#7a9ae0"); gr.addColorStop(0.45, "#f8b0a0"); gr.addColorStop(0.7, "#ffd088"); gr.addColorStop(1, "#ffe0a0");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const sg = g.createRadialGradient(170, 170, 0, 170, 170, 90); sg.addColorStop(0, "rgba(255,250,220,1)"); sg.addColorStop(0.25, "rgba(255,240,190,0.9)"); sg.addColorStop(1, "rgba(255,220,150,0)");
  g.fillStyle = sg; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#fffbe8"; g.beginPath(); g.arc(170, 170, 22, 0, TAU); g.fill();
  g.fillStyle = "#c88a9a"; g.beginPath(); g.moveTo(0, 256); g.lineTo(0, 200); g.quadraticCurveTo(70, 170, 140, 205); g.quadraticCurveTo(200, 230, 256, 196); g.lineTo(256, 256); g.fill();
});

type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; em: number };
const RIG: Rig = { au: [0.5, 0.5, 0.74], ad: [0.42, 0.31, 0.27], sun: [4.4, 3.2, 1.7], lamp: [1.7, 1.25, 0.7], em: 1 };
const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];

export class StudioShell {
  root = new THREE.Group();
  private S = lset();
  private bulbM: THREE.ShaderMaterial; private lampG = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...STUDIO); this.root.add(g);
    const { backZ: BZ, hw, ceil, canvas, canvasW, canvasH } = STUDIOD;
    const S = this.S, M = mats(S), b = new Bat(), c = new Bat();
    const wall = M.map("stWall", wrap(plasterTex("stWall", "#f8cfa4", "#e8b088", "#fff0dc")), [1 / 1.6, 1 / 1.6]);
    const ceilM = M.map("stCeil", wrap(brainTex()), [1 / 1.3, 1 / 1.3], 0, 0, 0.03);
    const wain = M.map("stWain", wrap(wainTex("stWain", "#7aa08a", "#3a5a4a", "#b8d8c0")), [1 / 0.8, 1 / WAIN]);
    const floor = M.map("stFloor", wrap(boardsTex("stFloor", "#b07848", "#6a3e22", "#e0a870")), [1, 1], 40, 0.18);
    const wood = M.plain(30, 0.18), pine = M.plain(24, 0.15), brass = M.plain(26, 0.55, 0.12), plain = M.plain(), glaze = M.plain(50, 0.45, 0.1);
    // ================================================== THE SHELL (a round window hole in the back wall, screen-right)
    const hole = ellPts(WX, WY, WR, WR, 56);
    roomShell(b, { floor, wall, wain, ceil: ceilM, trim: wood, skirt: wood }, { x0: -hw, x1: hw, back: BZ, front: FRONT, ceil, cove: COVE, wainH: WAIN, backHoles: [hole] }, "#e0a870", "#5a3a2a");
    // paint drips on the floor (a decal just above the boards)
    {
      const m = new THREE.Mesh(clean(new THREE.PlaneGeometry(3.6, 3.2).rotateX(-Math.PI / 2)), M.map("stDrips", dripTex(), [1, 1], 30, 0.2, 0, true));
      m.position.set(-0.1, 0.003, 0.4); m.receiveShadow = true; g.add(m);
    }
    // ================================================== THE ROUND WINDOW: reveal, outside painting, a wooden ring + cross muntins
    {
      b.add(funnel(hole, hole, 0, -0.2, (u, v, d) => V3(u, v, BZ + d)), M.plain(), undefined, "#e8c8a8");
      const out = new THREE.Mesh(new THREE.CircleGeometry(WR + 0.06, 48), new THREE.MeshBasicMaterial({ map: outsideTex(), fog: false }));
      out.position.set(WX, WY, BZ - 0.22); out.layers.set(NOINK); g.add(out);
      c.torus(wood, WR + 0.03, 0.045, TRS(WX, WY, BZ + 0.015), "#8a5434", TAU, 12);
      c.box(wood, WX - WR, WY - 0.018, BZ - 0.1, WX + WR, WY + 0.018, BZ - 0.07, "#8a5434");
      c.box(wood, WX - 0.018, WY - WR, BZ - 0.1, WX + 0.018, WY + WR, BZ - 0.07, "#8a5434");
      // a little sill with a cactus pot
      c.rbox(wood, 0.5, 0.04, 0.12, 0.01, TRS(WX, WY - WR - 0.06, BZ + 0.06), "#8a5434", 2);
      c.lathe(glaze, [[0.001, 0], [0.04, 0], [0.05, 0.08], [0.001, 0.08]], TRS(WX + 0.16, WY - WR - 0.04, BZ + 0.06), 16, "#2a8a8a");
      c.sph(M.plain(10, 0.1), TRS(WX + 0.16, WY - WR + 0.08, BZ + 0.06, 0, 0, 0, [0.03, 0.06, 0.03]), 10, "#3a9a5a");
    }
    // ================================================== THE EASEL (A-frame behind the canvas; tray at the canvas bottom)
    {
      const [cx, cy, cz] = canvas, bot = cy - canvasH / 2, top = cy + canvasH / 2, z = cz - 0.03;
      for (const s of [-1, 1]) c.rod(pine, V3(cx + s * 0.36, 0, z + 0.05), V3(cx + s * 0.06, top + 0.18, z - 0.02), 0.02, 8, "#c08a50");
      c.rod(pine, V3(cx, 0, z - 0.55), V3(cx, top + 0.1, z - 0.04), 0.018, 8, "#a87440");
      c.rod(pine, V3(cx, top + 0.22, z - 0.02), V3(cx, cy - 0.1, z - 0.02), 0.02, 8, "#c08a50");
      c.box(pine, cx - 0.06, top - 0.02, z - 0.03, cx + 0.06, top + 0.03, z + 0.03, "#a87440");
      c.box(pine, cx - canvasW / 2 - 0.06, bot - 0.035, z - 0.02, cx + canvasW / 2 + 0.06, bot, z + 0.09, "#a87440");
      c.box(pine, cx - canvasW / 2 - 0.06, bot, z + 0.07, cx + canvasW / 2 + 0.06, bot + 0.02, z + 0.09, "#a87440");
      c.rod(pine, V3(cx - 0.3, 0.45, z + 0.03), V3(cx + 0.3, 0.45, z + 0.03), 0.014, 6, "#a87440");
      c.rod(pine, V3(cx, 0.4, z - 0.45), V3(cx, 0.45, z), 0.012, 6, "#a87440");
      // the canvas stretcher (back + edges; props paint the face at cz)
      c.box(M.plain(), cx - canvasW / 2, bot, cz - 0.025, cx + canvasW / 2, top, cz - 0.003, "#f4ece0");
      // two brushes resting in the tray
      c.rod(pine, V3(cx - 0.25, bot + 0.012, z + 0.03), V3(cx - 0.04, bot + 0.015, z + 0.05), 0.006, 6, "#e8303a");
      c.rod(pine, V3(cx + 0.06, bot + 0.012, z + 0.04), V3(cx + 0.26, bot + 0.015, z + 0.03), 0.006, 6, "#2a6ae8");
    }
    // (THE PALETTE TABLE is props' (props_gh paletteTable at PALTABLE_L): no second table here)
    // ================================================== THE SHELVES (back-left, low): paint pots + brush jars
    {
      const x0 = -2.3, x1 = -1.3, z0 = BZ;
      for (const y of [0.55, 1.05, 1.52]) {
        c.box(pine, x0, y - 0.025, z0, x1, y, z0 + 0.28, "#a87440");
        for (const s of [x0 + 0.08, x1 - 0.08]) c.box(brass, s - 0.01, y - 0.14, z0, s + 0.01, y - 0.025, z0 + 0.15, "#5a3a2a");
      }
      const pots = ["#e8303a", "#f0c020", "#2a6ae8", "#2ab84a", "#ff8a2a", "#a05ad0", "#f4ece0"];
      let n = 0;
      for (const y of [0.55, 1.05, 1.52]) for (let x = x0 + 0.1; x < x1 - 0.06; x += 0.13 + 0.03 * ((n * 7) % 3)) {
        const col = pots[n++ % pots.length], h = 0.08 + 0.05 * ((n * 5) % 3) / 2;
        if (n % 3 === 0) { c.lathe(glaze, [[0.001, 0], [0.035, 0], [0.04, h + 0.04], [0.001, h + 0.04]], TRS(x, y, z0 + 0.15), 14, "#c8e0f0"); for (let k = 0; k < 3; k++) c.rod(pine, V3(x, y + 0.03, z0 + 0.15), V3(x + (k - 1) * 0.02, y + h + 0.2, z0 + 0.15), 0.005, 5, pots[(n + k) % pots.length]); }
        else { c.cyl(M.plain(30, 0.3), 0.045, 0.045, h, 16, TRS(x, y + h / 2, z0 + 0.15), "#dcdcdc"); c.cyl(M.plain(), 0.046, 0.046, h * 0.5, 16, TRS(x, y + h * 0.45, z0 + 0.15), col); c.cyl(M.plain(), 0.044, 0.044, 0.004, 16, TRS(x, y + h + 0.002, z0 + 0.15), col); }
      }
    }
    // ================================================== BLANK CANVASES leaning right + a stool + a plant
    {
      const lean = (x: number, w: number, h: number, z: number, col: string) => {
        c.rbox(M.plain(), w, h, 0.025, 0.004, TRS(x, (h / 2) * Math.cos(0.12), BZ + z + Math.sin(0.12) * h / 2, -0.12), col, 1);
      };
      lean(1.55, 0.7, 0.9, 0.16, "#f6f0e4"); lean(1.75, 0.55, 0.7, 0.24, "#fffaf0"); lean(2.05, 0.4, 0.55, 0.3, "#efe6d4");
      const sx = 1.25, sz = 0.6;
      c.cyl(pine, 0.17, 0.17, 0.04, 24, TRS(sx, 0.56, sz), "#c08a50");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; c.rod(pine, V3(sx + Math.cos(a) * 0.1, 0.55, sz + Math.sin(a) * 0.1), V3(sx + Math.cos(a) * 0.17, 0, sz + Math.sin(a) * 0.17), 0.014, 6, "#a87440"); }
      const px = -2.05, pz = BZ + 0.9;
      c.lathe(glaze, [[0.001, 0], [0.13, 0], [0.16, 0.3], [0.001, 0.3]], TRS(px, 0, pz), 20, "#e86a4a");
      for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU, h = 0.45 + 0.25 * ((k * 3) % 4) / 3; c.sph(M.plain(20, 0.15), TRS(px + Math.cos(a) * 0.15, 0.3 + h, pz + Math.sin(a) * 0.15, -a, 0, 0.5, [0.16, 0.02, 0.1]), 10, k % 2 ? "#3a9a5a" : "#2a7a48"); c.rod(plain, V3(px, 0.3, pz), V3(px + Math.cos(a) * 0.1, 0.3 + h, pz + Math.sin(a) * 0.1), 0.006, 5, "#2a6a3a"); }
    }
    // ================================================== THE HANGING ENAMEL LAMP (cord from the ceiling, a visible bulb)
    {
      const lx = 0.55, ly = 2.12, lz = -0.55;
      this.lampG.position.set(lx, ly, lz); g.add(this.lampG);
      const lb = new Bat();
      lb.rod(plain, V3(0, 0.18, 0), V3(0, ceil + 0.05 - ly, 0), 0.006, 6, "#3a2a2a");
      lb.lathe(M.plain(60, 0.5, 0.12), [[0.02, 0.2], [0.05, 0.18], [0.07, 0.12], [0.2, 0], [0.21, -0.01], [0.2, 0.005], [0.068, 0.115], [0.045, 0.17], [0.02, 0.19]], TRS(0, 0, 0), 32, "#2a7a8a");
      this.bulbM = M.glow("stBulb", [3, 2.4, 1.4]);
      lb.sph(this.bulbM, TRS(0, 0.03, 0, 0, 0, 0, [0.045, 0.055, 0.045]), 14, "#ffffff");
      lb.cyl(brass, 0.026, 0.026, 0.04, 10, TRS(0, 0.09, 0), "#c8923a");
      lb.build(this.lampG, true);
      c.cyl(brass, 0.04, 0.04, 0.02, 12, TRS(lx, ceil - 0.01, lz), "#c8923a");
    }
    b.build(g, false); c.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = RIG, { backZ: BZ, hw, ceil } = STUDIOD;
    const W = (x: number, y: number, z: number) => V3(STUDIO[0] + x, STUDIO[1] + y, STUDIO[2] + z);
    S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.12; S.u.uSpSh.value = 0; S.u.uDK.value = 0; S.u.uMapK.value = 0.85;
    (S.u.uO.value as THREE.Vector3).set(...STUDIO);
    (S.u.uBA0.value as THREE.Vector3).set(-hw, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(hw, ceil, FRONT);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.72; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    (S.u.uSD.value as THREE.Vector3).copy(worldSun(id));
    setAperture(S, 0, { c: W(WX, WY, BZ), n: V3(0, 0, 1), u: V3(1, 0, 0), v: V3(0, 1, 0), hw: WR, hh: WR, bays: 1, pier: 0, arch: "oval", cols: 2, rows: 2, bar: 0.02 });
    setAperture(S, 1, null);
    const BL = S.u.uBl.value as number[]; for (let i = 0; i < 8; i++) BL[i] = 0;
    (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    // the lamp sways a hair (shot 7 only; a slow pendulum, tiny)
    const sw = 0.02 * Math.sin((f / 90) * TAU);
    this.lampG.rotation.z = sw;
    const L: LDef[] = [
      { p: W(0.55, 2.04, -0.55), c: rg.lamp, r: 2.2 },                                // the hanging lamp (its warm cone)
      { p: W(WX, WY, BZ + 0.6), c: k3(rg.sun, 0.07), r: 3.0 },                       // the window's soft bounce
      { p: W(-0.2, 1.5, 3.0), c: [0.18, 0.18, 0.28], r: 4.5 },                       // a cool camera-side fill
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.bulbM.uniforms.uEm.value as THREE.Vector3).set(3.2 * rg.em, 2.6 * rg.em, 1.6 * rg.em);
  }
}
