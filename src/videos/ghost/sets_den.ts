// OWNER: agent a (sets). THE DEN (local to DEN; shots 5 "THE SCREEN" + 6 "THE MEME"; looks "den" / "meme"). A CLOSED cosy living room at
// DUSK, lit by its OWN rig (sets_kit imat): the TABLE LAMP is the key (a warm pool), the phone's cool-white spill on the table, the blue dusk
// window, blue-violet shade + room AO in the corners. Never murky.
//   SHELL: navy dusk wallpaper (soft gold diamonds) over a warm walnut wainscot + dado rail, walnut boards, a cream COVED ceiling.
//   THE WINDOW (back wall, screen-left, x -1.2): a white sash frame (cross bars), a sill, mustard drapes on a brass rod; OUTSIDE a painted
//     dusk (navy -> violet -> a thin warm horizon band = the low-sun echo, rooftop + tree silhouettes, first stars, a crescent moon).
//   THE SOFA along the back wall (behind BEAN in THE MEME: recognisable THROUGH him): a plump terracotta sofa, rolled arms, three seat +
//     three back cushions, a cream throw pillow with a RED STRIPE right of centre (behind DEN_BEAN_L) + a mustard one left; a ginger CAT asleep
//     on the left cushion (it breathes; its tail flicks: secondary life).
//   THE TABLE LAMP at LAMP_L on a round side table: a teal ceramic base, a warm drum shade, a VISIBLE BULB hanging 5 cm below the rim.
//   THE COFFEE TABLE at TABLE_L (top TABLE_H) + THE PHONE: a plain dark generic slab (rounded, a soft bevel highlight, NO logo, NO buttons,
//     NO UI) whose front face sits 2.5 mm behind body's white screen card (PHONE_L z + 0.002), on a low walnut cradle (its lip stays below
//     the screen's bottom edge: the screen is never covered). A mug + a book stack at the table ends (out of C5screen).
//   Dressing: a rectangular rug, a bookcase (spines, no text) back-right, a big potted plant by the window, a corner wall clock (no numbers; its hand
//     ticks). The watermark corner (top-left) = calm wallpaper / ceiling.
import * as THREE from "three";
import { DEN } from "./story";
import { DEND } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, setAperture, setLights, LDef, rectPts, clean } from "./sets_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { TAU, INK, plasterTex, boardsTex, wainTex, rugRectTex, roomShell, mats, wrap, pm } from "./sets_ghkit";

const FRONT = 4.6, COVE = 0.3, WAIN = 0.9;
/** the window (back wall): centre x / y, half width / height */
const WX = -1.2, WY = 1.55, WHW = 0.47, WHH = 0.55;
const paperTex = () => ctex("ghDenPaper", 512, 512, (g, r) => {
  g.fillStyle = "#34477a"; g.fillRect(0, 0, 512, 512);
  for (let k = 0; k < 24; k++) { const x = r() * 512, y = r() * 512, rad = 70 + r() * 120, gr = g.createRadialGradient(x, y, 0, x, y, rad); gr.addColorStop(0, r() < 0.5 ? "rgba(80,100,170,0.16)" : "rgba(26,34,80,0.14)"); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(x - rad, y - rad, 2 * rad, 2 * rad); }
  g.fillStyle = "rgba(110,140,210,0.13)"; for (let x = 0; x < 512; x += 128) g.fillRect(x + 62, 0, 4, 512);
  g.fillStyle = "rgba(236,196,110,0.42)";
  for (let y = 32; y < 512; y += 128) for (let x = 0; x < 512; x += 128) for (const [ox, oy] of [[0, 0], [64, 64]]) { const cx = x + ox + 32, cy = (y + oy) % 512; g.beginPath(); g.moveTo(cx, cy - 9); g.lineTo(cx + 6, cy); g.lineTo(cx, cy + 9); g.lineTo(cx - 6, cy); g.closePath(); g.fill(); }
});
const duskTex = () => ctex("ghDenDusk", 512, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, "#1e2660"); gr.addColorStop(0.45, "#4a4aa0"); gr.addColorStop(0.68, "#a070b8"); gr.addColorStop(0.8, "#ff9a78"); gr.addColorStop(0.86, "#ffc890");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(255,250,230,0.9)"; for (let i = 0; i < 18; i++) { const x = r() * 512, y = r() * 200, s = 1 + 2 * r(); g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.fillStyle = "#fff4d0"; g.beginPath(); g.arc(380, 110, 34, 0, TAU); g.fill(); g.fillStyle = "#2a3070"; g.beginPath(); g.arc(394, 98, 30, 0, TAU); g.fill();
  g.fillStyle = "#1a1838";
  g.beginPath(); g.moveTo(0, 512); g.lineTo(0, 430);
  const roofs: [number, number, number][] = [[0, 70, 430], [70, 150, 400], [150, 230, 448], [230, 330, 410], [330, 420, 440], [420, 512, 418]];
  for (const [a, b, y] of roofs) { g.lineTo(a, y); g.lineTo((a + b) / 2, y - 34); g.lineTo(b, y); }
  g.lineTo(512, 512); g.closePath(); g.fill();
  for (const [x, y, s] of [[110, 420, 40], [300, 400, 52], [470, 410, 36]] as [number, number, number][]) { g.beginPath(); g.arc(x, y, s, 0, TAU); g.fill(); }
  g.fillStyle = "#ffd27a"; for (const [x, y] of [[40, 470], [190, 480], [370, 470], [455, 462]]) g.fillRect(x, y, 14, 16);
});
const spinesTex = () => ctex("ghDenSpines", 512, 256, (g, r) => {
  g.fillStyle = "#3a2418"; g.fillRect(0, 0, 512, 256);
  const cols = ["#c8403a", "#e8b040", "#3a7ac0", "#4aa060", "#f0e0c0", "#a05aa0", "#e07a3a", "#2a4a80"];
  let x = 6;
  while (x < 500) { const w = 18 + 26 * r(), h = 150 + 90 * r(); g.fillStyle = cols[Math.floor(r() * cols.length)]; g.fillRect(x, 256 - h, w, h); g.fillStyle = "rgba(255,240,200,0.55)"; g.fillRect(x + 3, 256 - h + 18, w - 6, 5); g.fillRect(x + 3, 256 - 24, w - 6, 5); g.strokeStyle = "rgba(20,10,10,0.6)"; g.lineWidth = 2; g.strokeRect(x, 256 - h, w, h); x += w + 2; }
});
const clockTex = () => ctex("ghDenClock", 256, 256, (g) => {
  g.fillStyle = "#fff6e6"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 7; g.stroke();
  for (let k = 0; k < 12; k++) { const a = (k / 12) * TAU; g.lineWidth = k % 3 ? 4 : 9; g.beginPath(); g.moveTo(128 + Math.cos(a) * 92, 128 + Math.sin(a) * 92); g.lineTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110); g.stroke(); }
  g.lineCap = "round"; g.lineWidth = 9; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 50, 128 - 22); g.stroke();
});

type Rig = { au: C3; ad: C3; lamp: C3; fill: C3; phone: C3; win: C3; em: number };
const RIGS: Record<string, Rig> = {
  den: { au: [0.36, 0.4, 0.68], ad: [0.26, 0.21, 0.28], lamp: [2.6, 1.7, 0.85], fill: [0.55, 0.38, 0.22], phone: [0.75, 0.85, 1.05], win: [0.3, 0.38, 0.85], em: 1 },
  // THE MEME: the same room, a touch cooler + punchier (BEAN's ghostly fill is the cards')
  meme: { au: [0.38, 0.44, 0.78], ad: [0.24, 0.22, 0.32], lamp: [2.6, 1.7, 0.85], fill: [0.5, 0.36, 0.24], phone: [0.75, 0.85, 1.05], win: [0.34, 0.44, 0.95], em: 1 },
};
const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];

export class DenShell {
  root = new THREE.Group();
  private S = lset();
  private shadeM: THREE.ShaderMaterial; private bulbM: THREE.ShaderMaterial; private hand = new THREE.Group();
  private cat = new THREE.Group(); private tail = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...DEN); this.root.add(g);
    const { backZ: BZ, hw, ceil, table, tableH, phone, phoneW, phoneH, lamp } = DEND;
    const S = this.S, M = mats(S), b = new Bat(), c = new Bat();
    const wall = M.map("denPaper", wrap(paperTex()), [1 / 1.2, 1 / 1.2], 0, 0, 0.03);
    const ceilM = M.map("denCeil", wrap(plasterTex("denCeil", "#f4e4cc", "#d8c0a8", "#fff6e8")), [1 / 1.6, 1 / 1.6], 0, 0, 0.02);
    const wain = M.map("denWain", wrap(wainTex("denWain", "#7a4a2e", "#3a1e12", "#c08a5a")), [1 / 0.8, 1 / WAIN], 24, 0.15);
    const floor = M.map("denFloor", wrap(boardsTex("denFloor", "#8a5634", "#4a2a18", "#c08a5a")), [1, 1], 40, 0.2);
    const wood = M.plain(30, 0.2), walnut = M.plain(36, 0.3), brass = M.plain(26, 0.55, 0.12), fabric = M.plain(0, 0, 0.12), plain = M.plain();
    // ================================================== THE SHELL (a window hole in the back wall)
    const hole = rectPts(WX - WHW, WX + WHW, WY - WHH, WY + WHH);
    roomShell(b, { floor, wall, wain, ceil: ceilM, trim: wood, skirt: wood }, { x0: -hw, x1: hw, back: BZ, front: FRONT, ceil, cove: COVE, wainH: WAIN, backHoles: [hole] }, "#c08a5a", "#3a1e12");
    // ================================================== THE WINDOW: reveal, the dusk outside, sash + cross bars, sill, drapes on a rod
    {
      const d = 0.16;
      for (const [x0, y0, x1, y1] of [[WX - WHW, WY - WHH, WX + WHW, WY - WHH + 0.001], [WX - WHW, WY + WHH - 0.001, WX + WHW, WY + WHH], [WX - WHW, WY - WHH, WX - WHW + 0.001, WY + WHH], [WX + WHW - 0.001, WY - WHH, WX + WHW, WY + WHH]])
        b.box(plain, x0, y0, BZ - d, x1, y1, BZ, "#e8e0d4");
      const out = new THREE.Mesh(new THREE.PlaneGeometry(2 * WHW + 0.4, 2 * WHH + 0.4), new THREE.MeshBasicMaterial({ map: duskTex(), fog: false }));
      out.position.set(WX, WY, BZ - d - 0.25); out.layers.set(NOINK); g.add(out);
      const sash = M.plain(20, 0.2);
      const T = 0.05;
      for (const [x0, y0, x1, y1] of [[WX - WHW, WY + WHH - T, WX + WHW, WY + WHH], [WX - WHW, WY - WHH, WX + WHW, WY - WHH + T], [WX - WHW, WY - WHH, WX - WHW + T, WY + WHH], [WX + WHW - T, WY - WHH, WX + WHW, WY + WHH], [WX - 0.015, WY - WHH, WX + 0.015, WY + WHH], [WX - WHW, WY - 0.02, WX + WHW, WY + 0.02]])
        c.box(sash, x0, y0, BZ - 0.08, x1, y1, BZ - 0.05, "#f4ece0");
      c.box(sash, WX - WHW - 0.09, WY - WHH - 0.06, BZ, WX + WHW + 0.09, WY - WHH, BZ + 0.12, "#f4ece0");
      for (const [x0, x1, y0, y1] of [[WX - WHW - 0.07, WX + WHW + 0.07, WY + WHH, WY + WHH + 0.07], [WX - WHW - 0.07, WX - WHW, WY - WHH, WY + WHH], [WX + WHW, WX + WHW + 0.07, WY - WHH, WY + WHH]])
        c.box(sash, x0, y0, BZ, x1, y1, BZ + 0.03, "#f4ece0");
      // the drapes (mustard) + rod
      const drape = M.plain(0, 0, 0.15);
      for (const s of [-1, 1]) {
        const xa = s < 0 ? WX - WHW - 0.36 : WX + WHW - 0.04, xb = s < 0 ? WX - WHW + 0.04 : WX + WHW + 0.36;
        c.add(clean(curtainG(xa, xb, 0.12, WY + WHH + 0.2, BZ + 0.14, 0.035, 26, 3 + s)), drape, undefined, "#e0a83a");
      }
      c.rod(brass, V3(WX - WHW - 0.48, WY + WHH + 0.24, BZ + 0.14), V3(WX + WHW + 0.48, WY + WHH + 0.24, BZ + 0.14), 0.015, 10, "#e0b050");
      for (const s of [-1, 1]) c.sph(brass, TRS(WX + s * (WHW + 0.5), WY + WHH + 0.24, BZ + 0.14, 0, 0, 0, 0.03), 10, "#f0c860");
    }
    // ================================================== THE SOFA (terracotta, plump) + pillows + THE CAT
    {
      const cx = 0.05, w = 2.1, z0 = BZ + 0.04, dep = 0.86, zc = z0 + dep / 2, sofa = M.plain(10, 0.12, 0.1);
      c.rbox(sofa, w, 0.26, dep, 0.06, TRS(cx, 0.22, zc), "#b04a3a", 3);
      for (let i = 0; i < 3; i++) {
        const x = cx - w / 2 + 0.32 + (i + 0.5) * ((w - 0.64) / 3);
        c.rbox(sofa, (w - 0.64) / 3 - 0.02, 0.15, dep - 0.28, 0.06, TRS(x, 0.42, zc + 0.1), "#c85a4a", 4);
        c.rbox(sofa, (w - 0.64) / 3 - 0.03, 0.46, 0.2, 0.08, TRS(x, 0.66, z0 + 0.16, 0, -0.12), "#c85a4a", 4);
      }
      c.rbox(sofa, w - 0.2, 0.62, 0.18, 0.07, TRS(cx, 0.55, z0 + 0.09), "#a8443a", 3);
      for (const s of [-1, 1]) {
        c.rbox(sofa, 0.26, 0.42, dep, 0.08, TRS(cx + s * (w / 2 - 0.13), 0.38, zc), "#b04a3a", 3);
        c.cyl(sofa, 0.15, 0.15, dep, 24, TRS(cx + s * (w / 2 - 0.13), 0.6, zc, 0, Math.PI / 2), "#c85a4a");
      }
      for (const s of [-1, 1]) for (const zz of [z0 + 0.08, z0 + dep - 0.08]) c.cyl(wood, 0.025, 0.018, 0.09, 10, TRS(cx + s * (w / 2 - 0.08), 0.045, zz), "#4a2a18");
      // throw pillows: cream with a red stripe (left end) + mustard (right end): NOTHING boxy straight behind BEAN's torso in THE MEME
      const pil = (x: number, rot: number, col: string, stripe?: string) => {
        c.rbox(fabric, 0.42, 0.38, 0.13, 0.07, TRS(x, 0.68, z0 + 0.32, rot, -0.2, rot * 0.5), col, 4);
        if (stripe) c.rbox(fabric, 0.43, 0.09, 0.135, 0.03, TRS(x, 0.68, z0 + 0.322, rot, -0.2, rot * 0.5), stripe, 2);
      };
      pil(cx - 0.7, 0.15, "#f4ead8", "#d8303a"); pil(cx + 0.86, -0.18, "#e8b040");
      // THE CAT (ginger, curled asleep on the left seat cushion)
      const fur = M.plain(0, 0, 0.18);
      this.cat.position.set(cx - 0.28, 0.5, zc + 0.12); g.add(this.cat);
      const cb = new Bat();
      cb.sph(fur, TRS(0, 0.07, 0, 0, 0, 0, [0.2, 0.1, 0.14]), 20, "#e8903a");
      cb.sph(fur, TRS(0.17, 0.1, 0.05, 0, 0, 0, [0.085, 0.075, 0.08]), 16, "#f0a04a");
      for (const s of [-1, 1]) cb.add(new THREE.ConeGeometry(0.03, 0.06, 4), fur, TRS(0.18 + 0.02 * s, 0.18, 0.05 + s * 0.04, 0, 0, -0.2 * s), "#e08030");
      for (const s of [-1, 1]) cb.add(new THREE.TorusGeometry(0.012, 0.0035, 4, 10, Math.PI), plain, TRS(0.23, 0.11, 0.05 + s * 0.03, Math.PI / 2, 0, Math.PI), INK);
      cb.sph(fur, TRS(0.06, 0.05, 0.1, 0, 0, 0, [0.12, 0.05, 0.05]), 12, "#f6c89a");
      for (let i = 0; i < 4; i++) cb.sph(fur, TRS(-0.12 + i * 0.07, 0.13, -0.02, 0, 0, 0, [0.02, 0.012, 0.1]), 8, "#c86a28");
      cb.build(this.cat, true);
      this.tail.position.set(-0.19, 0.04, 0.02); this.cat.add(this.tail);
      const tb = new Bat(); tb.tube(fur, [V3(0, 0, 0), V3(-0.06, 0.0, 0.08), V3(-0.02, 0.0, 0.17), V3(0.08, 0.01, 0.2)], 0.022, 16, "#e8903a", 8); tb.build(this.tail, true);
    }
    // ================================================== THE TABLE LAMP (round side table, teal base, drum shade, a visible bulb)
    {
      const [lx, , lz] = lamp;
      c.cyl(walnut, 0.27, 0.27, 0.04, 36, TRS(lx, 0.58, lz), "#7a4428");
      c.cyl(walnut, 0.03, 0.045, 0.56, 12, TRS(lx, 0.29, lz), "#5a3020");
      c.cyl(walnut, 0.17, 0.2, 0.03, 24, TRS(lx, 0.015, lz), "#5a3020");
      c.lathe(M.plain(40, 0.5, 0.1), [[0.001, 0], [0.09, 0], [0.12, 0.08], [0.11, 0.17], [0.05, 0.25], [0.03, 0.28], [0.001, 0.28]], TRS(lx, 0.6, lz), 28, "#2a8a8a");
      c.rod(brass, V3(lx, 0.88, lz), V3(lx, 1.0, lz), 0.01, 8, "#e0b050");
      this.shadeM = M.glow("denShade", [0, 0, 0]);
      const shadeG = new THREE.CylinderGeometry(0.15, 0.2, 0.24, 36, 1, true);
      c.add(shadeG, this.shadeM, TRS(lx, 1.1, lz), "#fff0c8");
      this.bulbM = M.glow("denBulb", [3, 2.4, 1.4]);
      c.sph(this.bulbM, TRS(lx, 0.94, lz, 0, 0, 0, [0.04, 0.05, 0.04]), 14, "#ffffff");
      c.cyl(brass, 0.022, 0.022, 0.03, 10, TRS(lx, 0.985, lz), "#c8923a");
      // two books on the side table
      c.rbox(plain, 0.2, 0.04, 0.15, 0.005, TRS(lx - 0.1, 0.62, lz + 0.12, 0.3), "#3a6ab0", 1);
      c.rbox(plain, 0.18, 0.035, 0.14, 0.005, TRS(lx - 0.1, 0.658, lz + 0.12, 0.1), "#e8b040", 1);
    }
    // ================================================== THE COFFEE TABLE + THE PHONE (slab + cradle)
    {
      const [tx, , tz] = table, top = tableH;
      c.cyl(walnut, 1, 1, 0.05, 48, TRS(tx, top - 0.025, tz, 0, 0, 0, [0.52, 1, 0.3]), "#8a5030");
      c.cyl(walnut, 1, 1, 0.025, 48, TRS(tx, 0.12, tz, 0, 0, 0, [0.44, 1, 0.24]), "#6a3a22");
      for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) c.cyl(walnut, 0.022, 0.014, top - 0.05, 10, TRS(tx + sx * 0.36, (top - 0.05) / 2, tz + sz * 0.17, 0, sz * 0.06, -sx * 0.06), "#5a3020");
      // a mug (left end) + a little book stack (right end), clear of C5screen
      c.lathe(M.plain(30, 0.4), [[0.001, 0], [0.04, 0], [0.042, 0.09], [0.038, 0.09], [0.036, 0.012], [0.001, 0.012]], TRS(tx - 0.36, top, tz + 0.02), 24, "#f0e8d8");
      c.torus(M.plain(30, 0.4), 0.025, 0.007, TRS(tx - 0.405, top + 0.05, tz + 0.02, 0, 0, Math.PI / 2), "#f0e8d8", Math.PI * 2, 8);
      c.rbox(plain, 0.22, 0.04, 0.16, 0.005, TRS(tx + 0.34, top + 0.02, tz - 0.02, -0.2), "#c8403a", 1);
      c.rbox(plain, 0.2, 0.035, 0.15, 0.005, TRS(tx + 0.34, top + 0.058, tz - 0.02, 0.05), "#4aa060", 1);
      // THE PHONE: body's screen card at z = phone.z + 0.002 (phoneW x phoneH); the slab's front face 2.5 mm behind it
      const [px, py, pz] = phone, SW = phoneW + 0.012, SH = phoneH + 0.016, SD = 0.008, fz = pz - 0.0005;
      c.rbox(M.plain(60, 0.6, 0.2), SW, SH, SD, 0.0035, TRS(px, py, fz - SD / 2), "#1c1c24", 3);
      // the cradle: a low walnut block with a front lip (below the screen's bottom edge) + a back rest
      const bot = py - SH / 2;
      c.rbox(walnut, 0.13, 0.016, 0.085, 0.004, TRS(px, top + 0.008, pz - 0.02), "#7a4428", 2);
      c.rbox(walnut, 0.13, Math.max(0.004, bot - top + 0.004), 0.012, 0.003, TRS(px, (top + bot + 0.004) / 2, fz + 0.007), "#7a4428", 1);
      c.rbox(walnut, 0.05, 0.11, 0.012, 0.004, TRS(px, top + 0.06, fz - SD - 0.03, 0, -0.45), "#7a4428", 1);
    }
    // ================================================== THE RUG
    {
      const rt = rugRectTex("den", "#a83a3a", "#5a1e24", "#e8b060", "#2e5a78");
      const m = new THREE.Mesh(clean(new THREE.PlaneGeometry(2.5, 1.6).rotateX(-Math.PI / 2)), M.map("denRug", rt, [1, 1], 0, 0, 0));
      m.position.set(0.05, 0.005, 0.15); m.receiveShadow = true; g.add(m);
    }
    // ================================================== THE BOOKCASE (back-right), THE PLANT (by the window), THE CLOCK
    {
      const x0 = 1.95, x1 = 2.55, y1 = 1.85, z0 = BZ, z1 = BZ + 0.32;
      c.box(walnut, x0, 0, z0, x0 + 0.03, y1, z1, "#6a3a22"); c.box(walnut, x1 - 0.03, 0, z0, x1, y1, z1, "#6a3a22");
      c.box(walnut, x0, y1 - 0.03, z0, x1, y1, z1, "#6a3a22"); c.box(walnut, x0, 0, z0, x1, 0.08, z1, "#5a3020");
      for (let k = 0; k < 4; k++) {
        const y = 0.08 + k * 0.44;
        c.box(walnut, x0, y, z0, x1, y + 0.025, z1, "#7a4428");
        b.add(pm(x1 - x0 - 0.06, 0.4), M.map("denSpines", spinesTex(), [1 / (x1 - x0 - 0.06), 1 / 0.4]), TRS((x0 + x1) / 2, y + 0.025 + 0.2, z1 - 0.04), "#ffffff");
      }
      // the plant
      const px = -2.15, pz = BZ + 0.55;
      c.lathe(M.plain(), [[0.001, 0], [0.17, 0], [0.22, 0.4], [0.24, 0.42], [0.001, 0.42]], TRS(px, 0, pz), 24, "#e8e0d0");
      const leaf = M.plain(20, 0.15);
      for (let k = 0; k < 11; k++) {
        const a = (k / 11) * TAU, h = 0.75 + 0.45 * ((k * 5) % 4) / 3, rr = 0.18 + 0.1 * (k % 2);
        c.sph(leaf, TRS(px + Math.cos(a) * rr, 0.42 + h, pz + Math.sin(a) * rr, -a, 0, 0.5, [0.24, 0.025, 0.17]), 12, k % 2 ? "#3a9a5a" : "#2a7a48");
        c.rod(leaf, V3(px, 0.42, pz), V3(px + Math.cos(a) * rr * 0.7, 0.42 + h, pz + Math.sin(a) * rr * 0.7), 0.008, 5, "#2a6a3a");
      }
      // the clock (on the back wall above the sofa's left half: in C5room, clear of BEAN + the meme bubble + the watermark)
      const cx = 0.02, cy = 2.1, cz = BZ + 0.03;
      c.cyl(walnut, 0.17, 0.17, 0.04, 40, TRS(cx, cy, cz - 0.01, 0, Math.PI / 2), "#5a3020");
      c.add(new THREE.CircleGeometry(0.145, 40), M.map("denClock", clockTex(), [1, 1]), TRS(cx, cy, cz + 0.012), "#ffffff");
      this.hand.position.set(cx, cy, cz + 0.02); g.add(this.hand);
      this.hand.add(new THREE.Mesh(clean(new THREE.BoxGeometry(0.008, 0.12, 0.004).translate(0, 0.05, 0), new THREE.Color("#c8303a")), plain));
    }
    b.build(g, false); c.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (id === 6 ? RIGS.meme : RIGS.den) as Rig, { backZ: BZ, hw, ceil, lamp, phone } = DEND;
    const W = (x: number, y: number, z: number) => V3(DEN[0] + x, DEN[1] + y, DEN[2] + z);
    S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.1; S.u.uSpSh.value = 0; S.u.uDK.value = 0; S.u.uMapK.value = 0;
    (S.u.uO.value as THREE.Vector3).set(...DEN);
    (S.u.uBA0.value as THREE.Vector3).set(-hw, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(hw, ceil, FRONT);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.7; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    const L: LDef[] = [
      { p: W(lamp[0], 0.92, lamp[2]), c: rg.lamp, r: 1.5 },                       // THE LAMP: the key (its warm pool)
      { p: W(lamp[0] - 0.2, 1.6, lamp[2] + 0.4), c: rg.fill, r: 4.0 },             // its wide soft fill (the shade's glow on the room)
      { p: W(phone[0], phone[1] + 0.02, phone[2] + 0.16), c: rg.phone, r: 0.32 },  // the phone's cool-white spill on the table
      { p: W(WX, WY, BZ + 0.55), c: rg.win, r: 2.0 },                               // the dusk window
      { p: W(0.3, 1.6, 3.2), c: [0.16, 0.17, 0.26], r: 4.5 },                      // a soft cool camera-side fill (never murky)
    ];
    setLights(S, L, rg.au, rg.ad);
    (this.shadeM.uniforms.uEm.value as THREE.Vector3).set(1.35 * rg.em, 1.0 * rg.em, 0.6 * rg.em);
    (this.bulbM.uniforms.uEm.value as THREE.Vector3).set(3.2, 2.6, 1.6);
    // the clock ticks; the cat breathes (slow) and flicks its tail now and then (two eased flicks)
    const sec = Math.floor(t), u = t - sec;
    this.hand.rotation.z = -((sec + Math.min(1, u * 8)) / 60) * TAU - 0.6;
    const br = Math.sin((f / 64) * TAU);
    this.cat.scale.set(1, 1 + 0.035 * br, 1 + 0.02 * br);
    const fl = (a: number) => { const q = (f - a) / 14; return q > 0 && q < 1 ? Math.sin(q * Math.PI) : 0; };
    this.tail.rotation.set(0, 0.5 * (fl(905) + fl(950)) - 0.1 * br, 0);
  }
}
/** a draped curtain panel x0..x1 from y0 (hem) to y1 (rod) at depth z: soft folds (amplitude a, k folds per metre) */
function curtainG(x0: number, x1: number, y0: number, y1: number, z: number, a: number, k: number, seed: number) {
  const nx = Math.max(24, Math.round((x1 - x0) * 60)), g = new THREE.PlaneGeometry(x1 - x0, y1 - y0, nx, 8);
  g.translate((x0 + x1) / 2, (y0 + y1) / 2, 0);
  const p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, z + a * Math.sin(x * k + seed) * (0.8 + 0.2 * (y - y0) / (y1 - y0))); }
  g.computeVertexNormals();
  return g;
}
