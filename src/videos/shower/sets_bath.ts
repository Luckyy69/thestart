// OWNER: agent a (sets). BEAN's tiny BATHROOM in the late afternoon (local to BATH, sets_layout BATHD; shots 1-4 "bath" (->
// "rich" 356-368), 6 "diva" THE PEAK). Built from nose's FINAL bathroom technique (own imat rig, Bat batches) at a bigger scale:
//   THE ALCOVE (the hero: shots 1-4 + 6 look straight into it): BIG GLOSSY TILES (0.2 m, pale aqua with cream accent rows, crisp
//     dark grout, a painted glaze sheen per tile + a real specular: the sun patch, the voice-wave HIT lights and the diva lights
//     all slide across them as light on glass), a teal tiled tub front, white bullnose trims + a tiled HEADER over the alcove
//     mouth (a proscenium for the curtain fling). The BATHTUB (TUB_L): white enamel, a rolled rim, chrome spout + two cross taps
//     low at the screen-left end, a little chrome corner caddy (sponge) low back-right. The shampoo NICHE is a real recess in the
//     back wall (props fill it). THE FROSTED WINDOW high in the screen-LEFT alcove wall (BWIN: 2 x 2 frosted panes, white frame,
//     a sill with a succulent): it GLOWS warm, and the rig's low sun comes in through it (an analytic aperture): a window-shaped
//     GOLD patch (glazing bars and all) lands on the back tiles above + right of BEAN. lightfx draws the visible shaft.
//   THE ROOM (shot 1 edges, C4room's TINY ROOM wide, every glide): warm white hex floor, a cream tile dado + a teal pencil
//     border under peach-pastel paint, the ceiling with a flush light + an extractor grille, a towel rail + a fluffy towel + a
//     robe hook (screen-left wall), a little shelf (plant, rolled towels, a candle) + a wicker laundry basket (left of the
//     alcove), a framed rubber-duck print + a snake plant (right of the alcove). The sink + mirror zone (x > 1.0, z 0.3..1.2) is
//     props'. The door wall behind the cameras is built (a door) so no glide ever sees a void.
// BEHIND BEAN's HEAD: plain tiles (the niche, window, caddy and the showerhead's spot sit off to the sides).
// NOTE (contract): the window is built HIGHER than story WINDOW_L (centre y 2.12 instead of 1.78) so the voice-wave's LEFT-wall
// hits (ECHO_KEYS "L", y 1.4-1.7, z -0.85..-1.0) land on TILES, not on the glass. lightfx + the rig use BWIN below.
import * as THREE from "three";
import { BATH, Look, ECHO_KEYS, hitK, bathAt, memeAt, NICHE_L } from "./story";
import { ctex } from "../bridge/paint";
import { BATHD, worldSun, rigAt } from "./sets_layout";
import { Bat, TRS, V3 as v3, C3, flat, wallZ, wallX, lset, imat, setLights, setAperture, Aperture, LDef, rrect, curtain, lump } from "./sets_kit";
import { dzPal } from "./sets_dzkit";

const D = BATHD, BZ = D.back, AZ = D.alcoveZ, AX = D.alcoveHW, X0 = -D.halfW, X1 = D.halfW, FZ = D.front, CEIL = D.h;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(BATH[0] + x, BATH[1] + y, BATH[2] + z);
const INK = "#1c1420", TAU = Math.PI * 2;
/** THE FROSTED WINDOW (local): in the screen-LEFT alcove wall (x = -alcoveHW, facing +x): z range, y range */
export const BWIN = { x: -AX, z0: -1.08, z1: -0.62, y0: 1.87, y1: 2.37 };
/** the niche recess in the back wall (local): x range, y range, depth */
export const NICHE = { x0: NICHE_L[0] - 0.21, x1: NICHE_L[0] + 0.21, y0: NICHE_L[1] - 0.02, y1: NICHE_L[1] + 0.3, d: 0.14 };
/** the alcove HEADER (soffit) bottom over the alcove mouth */
export const HEADER_Y = 2.3;
const DADO = 1.2;

// ---------------------------------------------------------------- textures (1 texture = 1 m: uv in metres)
/** BIG GLOSSY TILES: 5 x 5 tiles of 0.2 m, crisp dark grout, a bevel + a painted glaze sheen on each */
const bigTileTex = (base: string, key: string, grout = "#5f8e96") => ctex("shSBigTile" + key, 1024, 1024, (g, r) => {
  g.fillStyle = grout; g.fillRect(0, 0, 1024, 1024);
  const n = 5, s = 1024 / n, gw = 7, c = new THREE.Color(base);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s + gw / 2, y = j * s + gw / 2, w = s - gw, k = 0.965 + 0.06 * r();
    const cc = c.clone().multiplyScalar(k), hi = cc.clone().lerp(new THREE.Color("#ffffff"), 0.35), lo = cc.clone().multiplyScalar(0.86);
    const gr = g.createLinearGradient(x, y, x + w, y + w); gr.addColorStop(0, "#" + hi.getHexString()); gr.addColorStop(0.45, "#" + cc.getHexString()); gr.addColorStop(1, "#" + lo.getHexString());
    g.fillStyle = gr; rrect(g, x, y, w, w, 10); g.fill();
    // the bevel: a light top/left lip, a darker bottom/right lip
    g.lineWidth = 5; g.strokeStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.moveTo(x + 8, y + w - 10); g.lineTo(x + 8, y + 8); g.lineTo(x + w - 10, y + 8); g.stroke();
    g.strokeStyle = "rgba(20,60,70,0.28)"; g.beginPath(); g.moveTo(x + w - 6, y + 12); g.lineTo(x + w - 6, y + w - 6); g.lineTo(x + 12, y + w - 6); g.stroke();
    // the glaze: a soft diagonal sheen + a small hot highlight top-left
    g.save(); rrect(g, x, y, w, w, 10); g.clip();
    const sh = g.createLinearGradient(x, y + w * 0.2, x + w * 0.6, y - w * 0.1);
    sh.addColorStop(0, "rgba(255,255,255,0)"); sh.addColorStop(0.5, "rgba(255,255,255,0.32)"); sh.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = sh; g.beginPath(); g.moveTo(x, y + w * 0.42); g.lineTo(x + w * 0.42, y); g.lineTo(x + w * 0.58, y); g.lineTo(x, y + w * 0.58); g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,0.75)"; g.beginPath(); g.ellipse(x + w * 0.2, y + w * 0.16, w * 0.07, w * 0.035, -0.7, 0, TAU); g.fill();
    g.restore();
  }
});
/** small cream square tiles (0.1 m) for the room's dado */
const smallTileTex = () => ctex("shSSmallTile", 1024, 1024, (g, r) => {
  g.fillStyle = "#b8b0a2"; g.fillRect(0, 0, 1024, 1024);
  const n = 10, s = 1024 / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s + 2.5, y = j * s + 2.5, w = s - 5, k = 0.96 + 0.06 * r(), c = new THREE.Color("#f6eedd").multiplyScalar(k);
    g.fillStyle = "#" + c.getHexString(); rrect(g, x, y, w, w, 5); g.fill();
    g.fillStyle = "rgba(255,255,255,0.5)"; g.fillRect(x + 6, y + 6, w * 0.45, 3);
    g.fillStyle = "rgba(120,100,80,0.12)"; g.fillRect(x + 3, y + w - 5, w - 6, 3);
  }
});
/** warm white hex floor with a few teal accent tiles, 1 m */
const hexFloorTex = () => ctex("shSHexFloor", 1024, 1024, (g, r) => {
  g.fillStyle = "#9a9488"; g.fillRect(0, 0, 1024, 1024);
  const R = 1024 / 20, h = R * Math.sqrt(3);
  for (let j = -1; j < 1024 / h + 1; j++) for (let i = -1; i < 1024 / (R * 3) + 1; i++) for (const o of [0, 1]) {
    const cx = i * R * 3 + o * R * 1.5, cy = j * h + o * h / 2;
    const acc = (Math.abs(i * 7 + j * 3 + o * 5) % 11) === 0;
    g.fillStyle = acc ? "#4f9aa6" : `rgb(${240 + 8 * r()},${234 + 8 * r()},${222 + 8 * r()})`;
    g.beginPath(); for (let k = 0; k < 6; k++) { const a = (k / 6) * TAU; g.lineTo(cx + Math.cos(a) * (R - 3), cy + Math.sin(a) * (R - 3)); } g.closePath(); g.fill();
    g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.arc(cx - R * 0.25, cy - R * 0.25, R * 0.18, 0, TAU); g.fill();
  }
});
/** pastel painted plaster (soft mottling), 1 m */
const paintTex = (base: string, key: string) => ctex("shSPaint" + key, 512, 512, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 512, 512);
  if (key === "ceil") return; // (QA B#11) a clean flat painted ceiling: the mottled blotches read as a brown smudge / dirt in the shade
  for (let i = 0; i < 50; i++) {
    const x = r() * 512, y = r() * 512, rad = 40 + 90 * r(), gr = g.createRadialGradient(x, y, 0, x, y, rad);
    gr.addColorStop(0, r() < 0.5 ? "rgba(255,246,236,0.2)" : "rgba(170,110,100,0.1)"); gr.addColorStop(1, "rgba(0,0,0,0)");
    for (const ox of [-512, 0, 512]) for (const oy of [-512, 0, 512]) { g.fillStyle = gr; g.fillRect(x - rad + ox, y - rad + oy, rad * 2, rad * 2); }
  }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,255,250" : "90,60,50"},${0.03 * r()})`; g.fillRect(r() * 512, r() * 512, 2, 2); }
});
/** the frosted glass, lit from outside by the low sun: a hot gold core, peach edges, blurred leaf shadows + droplets */
const frostTex = () => ctex("shSFrost", 512, 512, (g, r) => {
  const gr = g.createRadialGradient(330, 200, 20, 300, 260, 380);
  gr.addColorStop(0, "#fff6d8"); gr.addColorStop(0.35, "#ffd890"); gr.addColorStop(0.75, "#f4a878"); gr.addColorStop(1, "#d88a7a");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "rgba(150,110,70,0.2)";
  for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(40 + i * 30, 470 - i * 30 + 20 * r(), 34, 70, 0.6 + 0.2 * r(), 0, TAU); g.fill(); }
  for (let i = 0; i < 700; i++) { g.fillStyle = `rgba(255,255,255,${0.22 * r()})`; g.beginPath(); g.arc(r() * 512, r() * 512, 1 + 3.5 * r(), 0, TAU); g.fill(); }
  for (let i = 0; i < 14; i++) { const x = r() * 512, y = r() * 300; g.strokeStyle = "rgba(255,255,255,0.28)"; g.lineWidth = 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 * r(), y + 60 + 140 * r()); g.stroke(); }
});
const towelTex = (base: string, band: string, key: string) => ctex("shSTowel" + key, 256, 256, (g, r) => {
  g.fillStyle = base; g.fillRect(0, 0, 256, 256);
  const c = new THREE.Color(base), hi = "#" + c.clone().lerp(new THREE.Color("#ffffff"), 0.4).getHexString(), lo = "#" + c.clone().multiplyScalar(0.75).getHexString();
  for (let i = 0; i < 3200; i++) { g.fillStyle = r() < 0.5 ? hi : lo; g.globalAlpha = 0.35; g.fillRect(r() * 256, r() * 256, 2, 3); }
  g.globalAlpha = 1; g.fillStyle = band; g.fillRect(0, 196, 256, 18); g.fillRect(0, 222, 256, 7);
});
/** a framed print: a rubber duck on blue ripples under a big sun (no words) */
const duckPrintTex = () => ctex("shSDuckPrint", 384, 480, (g) => {
  g.fillStyle = "#f8f0dc"; g.fillRect(0, 0, 384, 480);
  g.fillStyle = "#ffd890"; g.beginPath(); g.arc(270, 150, 70, 0, TAU); g.fill();
  g.fillStyle = "#7ac8e8"; g.fillRect(30, 300, 324, 150);
  g.strokeStyle = "#4a9ac8"; g.lineWidth = 6; for (let k = 0; k < 4; k++) { g.beginPath(); for (let x = 40; x <= 344; x += 8) g.lineTo(x, 330 + k * 32 + 6 * Math.sin(x / 18 + k)); g.stroke(); }
  g.fillStyle = "#ffd23a"; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.ellipse(190, 300, 92, 52, 0, 0, TAU); g.fill(); g.stroke();
  g.beginPath(); g.arc(140, 220, 48, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#ff8a2a"; g.beginPath(); g.moveTo(96, 214); g.lineTo(58, 230); g.lineTo(96, 240); g.closePath(); g.fill(); g.stroke();
  g.fillStyle = INK; g.beginPath(); g.arc(132, 208, 8, 0, TAU); g.fill();
  g.fillStyle = "#ffe98a"; g.beginPath(); g.ellipse(210, 290, 42, 22, -0.3, 0, TAU); g.fill();
  g.strokeStyle = "#c8b48a"; g.lineWidth = 14; g.strokeRect(14, 14, 356, 452);
});
/** the extractor fan grille: a round-cornered square of slats */
const grilleTex = () => ctex("shSGrille", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  g.fillStyle = "#e8e4dc"; rrect(g, 4, 4, 248, 248, 26); g.fill();
  g.fillStyle = "#6a6a72"; for (let k = 0; k < 9; k++) { rrect(g, 34, 34 + k * 21, 188, 10, 5); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 6; rrect(g, 4, 4, 248, 248, 26); g.stroke();
});
const wickerTex = () => ctex("shSWicker", 256, 256, (g) => {
  g.fillStyle = "#b08850"; g.fillRect(0, 0, 256, 256);
  for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) { g.fillStyle = (i + j) % 2 ? "#c89e60" : "#9a7444"; rrect(g, i * 16 + 1, j * 16 + 1, 14, 14, 4); g.fill(); }
});

// ---------------------------------------------------------------- the rigs (bath -> rich, diva)
type Rig = { au: C3; ad: C3; sun: C3; win: C3; fill: C3; warm: C3; room: C3; spot: C3; magL: C3; magR: C3; hit: number };
const RIGS: Partial<Record<Look, Rig>> = {
  // the steamy bathroom, late afternoon: BLUE tile shade, a low WARM sun through the frosted window, a warm window glow
  bath: { au: [0.4, 0.52, 0.72], ad: [0.24, 0.26, 0.36], sun: [2.8, 1.85, 0.95], win: [1.1, 0.72, 0.36], fill: [0.2, 0.26, 0.4], warm: [0.45, 0.3, 0.15], room: [0.5, 0.38, 0.3], spot: [0, 0, 0], magL: [0, 0, 0], magR: [0, 0, 0], hit: 1 },
  // "deep and rich": the same room swelling GOLDEN (a hotter sun, honey bounce, warmer shade)
  rich: { au: [0.5, 0.46, 0.46], ad: [0.32, 0.24, 0.18], sun: [3.6, 2.2, 0.8], win: [1.6, 0.95, 0.36], fill: [0.28, 0.2, 0.16], warm: [1.0, 0.6, 0.2], room: [0.7, 0.45, 0.22], spot: [0, 0, 0], magL: [0, 0, 0], magR: [0, 0, 0], hit: 1 },
  // THE PEAK: the shower as a STAGE: a hot white-gold spotlight from above, magenta + violet side washes, gleaming tiles
  diva: { au: [0.3, 0.12, 0.42], ad: [0.12, 0.05, 0.2], sun: [0.9, 0.45, 0.35], win: [0.5, 0.2, 0.4], fill: [0.14, 0.06, 0.26], warm: [0.0, 0.0, 0.0], room: [0.1, 0.04, 0.14], spot: [4.6, 3.8, 2.5], magL: [2.2, 0.35, 1.5], magR: [0.6, 0.5, 2.4], hit: 0 },
};

export class BathShell {
  root = new THREE.Group();
  private S = lset();
  private ap: Aperture;
  private winEm: THREE.ShaderMaterial; private lampEm: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...BATH);
    const wc = (BWIN.z0 + BWIN.z1) / 2, wy = (BWIN.y0 + BWIN.y1) / 2;
    this.ap = { c: W(BWIN.x, wy, wc), n: v3(1, 0, 0), u: v3(0, 0, 1), v: v3(0, 1, 0), hw: (BWIN.z1 - BWIN.z0) / 2, hh: (BWIN.y1 - BWIN.y0) / 2, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.016 };
    // ---- materials ----
    const tileM = imat(S, { map: bigTileTex("#b6e4de", "aqua"), spec: 90, specK: 0.6, rim: 0.05 });
    const creamM = imat(S, { map: bigTileTex("#f4ead2", "cream", "#8a8a7a"), spec: 90, specK: 0.6, rim: 0.05 });
    const tealM = imat(S, { map: bigTileTex("#5fb0b4", "teal", "#3a6a72"), spec: 90, specK: 0.6, rim: 0.05 });
    const smallM = imat(S, { map: smallTileTex(), spec: 70, specK: 0.35, rim: 0.03 });
    const paintM = imat(S, { map: paintTex("#f6cdb6", "peach"), self: [0.14, 0.11, 0.09], rim: 0.03 });
    const ceilM = imat(S, { map: paintTex("#fbf1e6", "ceil"), self: [0.62, 0.56, 0.5], rim: 0.02 });
    const floorM = imat(S, { map: hexFloorTex(), rep: [1.4, 1.4], spec: 60, specK: 0.3 });
    const enamel = imat(S, { col: "#fbfaf6", spec: 110, specK: 0.9, rim: 0.25 });
    const chrome = imat(S, { col: "#dfe6ee", spec: 120, specK: 1.2, rim: 0.5 });
    // ================================================== THE ALCOVE (x +-AX, z BZ..AZ): big glossy tiles to the ceiling
    // back + side walls: teal behind the tub, a cream accent row just over the rim, aqua to 2.2, a cream band, aqua above
    const niche = [[NICHE.x0, NICHE.x1, NICHE.y0, NICHE.y1]];
    const bands: [number, number, THREE.ShaderMaterial][] = [[0, 0.6, tealM], [0.6, 0.8, creamM], [0.8, 2.2, tileM], [2.2, 2.4, creamM], [2.4, CEIL, tileM]];
    for (const [y0, y1, m] of bands) {
      b.add(wallZ(-AX, AX, y0, y1, BZ, niche), m);
      b.add(wallX(-AX, BZ, AZ, y0, y1, [[BWIN.z0, BWIN.z1, BWIN.y0, BWIN.y1]]), m);
      b.add(wallX(AX, BZ, AZ, y0, y1), m);
    }
    b.add(flat(-AX, BZ, AX, AZ, CEIL), ceilM);
    // a thin teal pencil border on top of each cream row (back + sides)
    for (const y of [0.8, 2.4]) {
      c.box(P.pearl, -AX, y - 0.012, BZ, AX, y + 0.012, BZ + 0.018, "#3f8a92");
      c.box(P.pearl, -AX, y - 0.012, BZ, -AX + 0.018, y + 0.012, AZ, "#3f8a92");
      c.box(P.pearl, AX - 0.018, y - 0.012, BZ, AX, y + 0.012, AZ, "#3f8a92");
    }
    // the NICHE recess (props' bottles stand on its floor): tiled inside, a white bullnose rim
    {
      const { x0, x1, y0, y1, d } = NICHE, zb = BZ - d;
      b.add(wallZ(x0, x1, y0, y1, zb), tileM);
      b.add(flat(x0, zb, x1, BZ, y0), creamM); b.add(flat(x0, zb, x1, BZ, y1), creamM);
      b.add(wallX(x0, zb, BZ, y0, y1), tileM); b.add(wallX(x1, zb, BZ, y0, y1), tileM);
      c.box(P.pearl, x0 - 0.02, y0 - 0.025, BZ, x1 + 0.02, y0, BZ + 0.025, "#fbf6ea");
      c.box(P.pearl, x0 - 0.02, y1, BZ, x1 + 0.02, y1 + 0.022, BZ + 0.02, "#fbf6ea");
      for (const x of [x0 - 0.02, x1]) c.box(P.pearl, x, y0, BZ, x + 0.02, y1, BZ + 0.02, "#fbf6ea");
    }
    // the alcove mouth: white bullnose trims down both edges + the tiled HEADER (a proscenium over the curtain rail)
    for (const s of [-1, 1]) c.cyl(P.pearl, 0.028, 0.028, CEIL, 14, TRS(s * AX, CEIL / 2, AZ), "#fbf6ea");
    c.box(P.paint, -AX - 0.03, HEADER_Y, AZ - 0.05, AX + 0.03, CEIL, AZ + 0.02, "#f2c8b4");
    b.add(wallZ(-AX, AX, HEADER_Y, CEIL, AZ + 0.021), tileM);
    c.box(P.pearl, -AX - 0.03, HEADER_Y - 0.03, AZ - 0.05, AX + 0.03, HEADER_Y, AZ + 0.05, "#fbf6ea");
    // ================================================== THE FROSTED WINDOW (screen-left alcove wall, high)
    {
      const { x, z0, z1, y0, y1 } = BWIN, t = 0.045, fc = "#f8f8f4", xr = x - 0.12;
      // the reveal (the wall's thickness) + the glowing frosted glass at its back
      c.box(P.pearl, xr, y0 - 0.005, z0, x, y0, z1, "#e8e4da"); c.box(P.pearl, xr, y1, z0, x, y1 + 0.005, z1, "#e8e4da");
      c.box(P.pearl, xr, y0, z0 - 0.005, x, y1, z0, "#e8e4da"); c.box(P.pearl, xr, y0, z1, x, y1, z1 + 0.005, "#e8e4da");
      this.winEm = imat(S, { map: frostTex(), emap: true, em: [1.15, 1.05, 0.95] });
      const glass = new THREE.PlaneGeometry(z1 - z0, y1 - y0); glass.rotateY(Math.PI / 2);
      b.add(glass, this.winEm, TRS(xr + 0.02, (y0 + y1) / 2, (z0 + z1) / 2));
      // the sash: outer frame + a cross of glazing bars (2 x 2 panes)
      c.box(P.paint, xr + 0.03, y0 - 0.002, z0, xr + 0.07, y0 + t, z1, fc); c.box(P.paint, xr + 0.03, y1 - t, z0, xr + 0.07, y1 + 0.002, z1, fc);
      c.box(P.paint, xr + 0.03, y0, z0 - 0.002, xr + 0.07, y1, z0 + t, fc); c.box(P.paint, xr + 0.03, y0, z1 - t, xr + 0.07, y1, z1 + 0.002, fc);
      c.box(P.paint, xr + 0.035, y0, (z0 + z1) / 2 - 0.016, xr + 0.065, y1, (z0 + z1) / 2 + 0.016, fc);
      c.box(P.paint, xr + 0.035, (y0 + y1) / 2 - 0.016, z0, xr + 0.065, (y0 + y1) / 2 + 0.016, z1, fc);
      // an architrave on the tiles + a deep sill with a little succulent
      c.box(P.paint, x, y1, z0 - 0.06, x + 0.022, y1 + 0.06, z1 + 0.06, fc);
      for (const [a, bb] of [[z0 - 0.06, z0], [z1, z1 + 0.06]]) c.box(P.paint, x, y0 - 0.03, a, x + 0.022, y1 + 0.06, bb, fc);
      c.box(P.paint, xr, y0 - 0.03, z0 - 0.08, x + 0.09, y0, z1 + 0.08, "#ffffff");
      const px = x + 0.045, pz = z1 - 0.06, py = y0;
      c.lathe(P.paint, [[0.001, 0], [0.034, 0], [0.042, 0.06], [0.045, 0.065], [0.001, 0.065]], TRS(px, py, pz), 14, "#e88a5a");
      for (let k = 0; k < 7; k++) c.add(new THREE.ConeGeometry(0.014, 0.07, 5), P.paint, TRS(px + 0.018 * Math.cos(k * 0.9), py + 0.09, pz + 0.018 * Math.sin(k * 0.9), k, 0.4 * Math.cos(k * 0.9), 0.4 * Math.sin(k * 0.9)), k % 2 ? "#6ab07a" : "#4a9a64");
    }
    // ================================================== THE BATHTUB (enamel, rolled rim, a tiled front, chrome spout + taps)
    {
      const [tx, , tz] = D.tub, hw = D.tubW / 2, hd = D.tubD / 2, ty = D.tubY, zf = tz + hd, zb = tz - hd;
      // the tiled front panel (teal) + a recessed toe kick
      b.add(wallZ(-AX, AX, 0.05, ty - 0.05, zf), tealM);
      c.box(P.paint, -AX, 0, zf - 0.05, AX, 0.05, zf - 0.01, "#3a5a62");
      // the rolled rim: four rounded rails (enamel)
      c.rbox(enamel, 2 * hw + 0.02, 0.07, 0.1, 0.034, TRS(tx, ty - 0.02, zf - 0.03), "#ffffff", 4);
      c.rbox(enamel, 2 * hw, 0.06, 0.08, 0.03, TRS(tx, ty - 0.02, zb + 0.04), "#ffffff", 4);
      for (const s of [-1, 1]) c.rbox(enamel, 0.1, 0.065, 2 * hd - 0.04, 0.03, TRS(tx + s * (hw - 0.05), ty - 0.02, tz), "#ffffff", 4);
      // the basin: inner walls + floor (mostly under the suds)
      c.box(enamel, tx - hw + 0.09, 0.1, zb + 0.07, tx + hw - 0.09, 0.12, zf - 0.07, "#f4f6f8");
      c.box(enamel, tx - hw + 0.08, 0.12, zf - 0.09, tx + hw - 0.08, ty - 0.04, zf - 0.07, "#eef2f4");
      c.box(enamel, tx - hw + 0.08, 0.12, zb + 0.07, tx + hw - 0.08, ty - 0.04, zb + 0.09, "#eef2f4");
      for (const s of [-1, 1]) c.box(enamel, tx + s * (hw - 0.09) - 0.01, 0.12, zb + 0.07, tx + s * (hw - 0.09) + 0.01, ty - 0.04, zf - 0.07, "#eef2f4");
      // the spout + two cross-handle taps on the screen-left alcove wall, low (just over the rim)
      const sx = -AX, sy = ty + 0.2;
      c.cyl(chrome, 0.045, 0.045, 0.02, 18, TRS(sx + 0.01, sy, tz, 0, 0, Math.PI / 2), "#ffffff");
      c.rod(chrome, v3(sx, sy, tz), v3(sx + 0.16, sy, tz), 0.022, 12, "#ffffff");
      c.rod(chrome, v3(sx + 0.15, sy + 0.005, tz), v3(sx + 0.19, sy - 0.05, tz), 0.02, 12, "#ffffff");
      for (const dz of [-0.16, 0.16]) {
        c.cyl(chrome, 0.035, 0.035, 0.03, 16, TRS(sx + 0.015, sy + 0.1, tz + dz, 0, 0, Math.PI / 2), "#ffffff");
        c.rod(chrome, v3(sx, sy + 0.1, tz + dz), v3(sx + 0.08, sy + 0.1, tz + dz), 0.014, 10, "#ffffff");
        c.rod(chrome, v3(sx + 0.08, sy + 0.1 - 0.045, tz + dz), v3(sx + 0.08, sy + 0.1 + 0.045, tz + dz), 0.012, 8, "#ffffff");
        c.rod(chrome, v3(sx + 0.08, sy + 0.1, tz + dz - 0.045), v3(sx + 0.08, sy + 0.1, tz + dz + 0.045), 0.012, 8, "#ffffff");
        c.sph(P.paint, TRS(sx + 0.092, sy + 0.1, tz + dz, 0, 0, 0, 0.014), 8, dz < 0 ? "#e84a4a" : "#3a8ad8");
      }
      // a chrome corner caddy (low, back-right corner) with a yellow sponge
      const cx = AX - 0.11, cz = BZ + 0.11, cy = 0.92;
      c.cyl(chrome, 0.13, 0.13, 0.012, 4, TRS(cx + 0.04, cy, cz - 0.04, Math.PI / 4), "#ffffff");
      c.rbox(P.paint, 0.09, 0.05, 0.06, 0.02, TRS(cx + 0.02, cy + 0.032, cz - 0.02, 0.6), "#ffd84a");
    }
    // ================================================== THE ROOM: floor, flank walls either side of the alcove, side walls, door wall
    b.add(flat(X0, AZ - 0.02, X1, FZ, 0), floorM);
    b.add(flat(-AX, BZ, AX, AZ, 0.001), floorM);
    for (const [xa, xb] of [[X0, -AX], [AX, X1]]) {
      b.add(wallZ(xa, xb, 0, DADO, AZ), smallM); b.add(wallZ(xa, xb, DADO, CEIL, AZ), paintM);
      c.box(P.pearl, xa, DADO - 0.015, AZ, xb, DADO + 0.025, AZ + 0.03, "#4f9aa6");
      c.box(P.paint, xa, 0, AZ, xb, 0.09, AZ + 0.018, "#e8dccb");
    }
    for (const x of [X0, X1]) {
      const s = x < 0 ? 1 : -1;
      b.add(wallX(x, AZ, FZ, 0, DADO), smallM); b.add(wallX(x, AZ, FZ, DADO, CEIL), paintM);
      c.box(P.pearl, x, DADO - 0.015, AZ, x + s * 0.03, DADO + 0.025, FZ, "#4f9aa6");
      c.box(P.paint, x, 0, AZ, x + s * 0.018, 0.09, FZ, "#e8dccb");
      c.box(P.paint, x, CEIL - 0.06, AZ, x + s * 0.04, CEIL, FZ, "#fbf2e8");
    }
    b.add(wallZ(X0, X1, 0, DADO, FZ), smallM); b.add(wallZ(X0, X1, DADO, CEIL, FZ), paintM);
    b.add(flat(X0, AZ, X1, FZ, CEIL), ceilM);
    for (const [xa, xb] of [[X0, -AX], [AX, X1]]) c.box(P.paint, xa, CEIL - 0.06, AZ, xb, CEIL, AZ + 0.04, "#fbf2e8");
    c.box(P.paint, X0, CEIL - 0.06, FZ - 0.04, X1, CEIL, FZ, "#fbf2e8");
    // ---- the ceiling: a round flush light (soft) + the extractor fan grille ----
    this.lampEm = imat(S, { em: [1.0, 0.95, 0.85] });
    c.cyl(P.pearl, 0.17, 0.17, 0.04, 28, TRS(0.1, CEIL - 0.02, 1.0), "#f4f2ee");
    c.cyl(this.lampEm, 0.14, 0.14, 0.012, 28, TRS(0.1, CEIL - 0.042, 1.0), "#ffffff");
    c.add(new THREE.PlaneGeometry(0.26, 0.26), imat(S, { map: grilleTex(), cut: true, rim: 0.02 }), TRS(0.9, CEIL - 0.004, 0.15, 0, Math.PI / 2));
    // ---- screen-LEFT room wall: a chrome towel rail + a fluffy coral towel; a robe on a hook further forward ----
    {
      const x = X0, ty = 1.12, z0 = 0.15, z1 = 0.85;
      c.rod(chrome, v3(x + 0.08, ty, z0), v3(x + 0.08, ty, z1), 0.014, 10, "#ffffff");
      for (const z of [z0, z1]) { c.rod(chrome, v3(x, ty, z), v3(x + 0.08, ty, z), 0.012, 8, "#ffffff"); c.cyl(chrome, 0.03, 0.03, 0.012, 14, TRS(x + 0.006, ty, z, 0, 0, Math.PI / 2), "#ffffff"); }
      const tw = new THREE.PlaneGeometry(0.6, 0.66, 12, 12), tp = tw.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < tp.count; i++) { const xx = tp.getX(i), yy = tp.getY(i); tp.setZ(i, 0.02 * Math.sin(xx * 20) + 0.04 * Math.max(0, (yy + 0.33) / 0.66 - 0.75)); }
      tw.computeVertexNormals(); tw.rotateY(Math.PI / 2);
      const towelM = imat(S, { map: towelTex("#f48a7a", "#fbf2e2", "coral"), rim: 0.3 });
      c.add(tw, towelM, TRS(x + 0.11, ty - 0.33, (z0 + z1) / 2));
      c.rbox(towelM, 0.08, 0.07, 0.6, 0.032, TRS(x + 0.08, ty + 0.01, (z0 + z1) / 2), "#ffffff");
      c.sph(chrome, TRS(x + 0.03, 1.78, 1.75, 0, 0, 0, 0.025), 10, "#ffffff");
      const robe = curtain(-0.22, 0.22, 0.75, 1.76, 0, 0.035, 26, 4.2); robe.rotateY(Math.PI / 2);
      c.add(robe, imat(S, { col: "#b8a0e0", rim: 0.25 }), TRS(x + 0.07, 0, 1.75));
    }
    // ---- left of the alcove (on the front flank): a little shelf (plant, rolled towels, a candle) + a laundry basket ----
    {
      const sx0 = X0 + 0.08, sx1 = -AX - 0.1, sy = 1.48, z = AZ;
      c.box(P.wood, sx0, sy - 0.03, z, sx1, sy, z + 0.18, "#c8925a");
      for (const x of [sx0 + 0.06, sx1 - 0.06]) c.box(P.wood, x - 0.012, sy - 0.12, z, x + 0.012, sy - 0.03, z + 0.12, "#a8743a");
      c.lathe(P.paint, [[0.001, 0], [0.05, 0], [0.065, 0.11], [0.068, 0.12], [0.001, 0.12]], TRS(sx0 + 0.12, sy, z + 0.09), 14, "#5fb0b4");
      for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU; c.add(lump(0.035, 0.11, 0.015, 300 + k, 0.1, 8, false), P.paint, TRS(sx0 + 0.12 + Math.cos(a) * 0.03, sy + 0.2, z + 0.09 + Math.sin(a) * 0.03, -a, 0, 0.5, 1), k % 2 ? "#4a9a5a" : "#3a8a4e"); }
      for (let k = 0; k < 3; k++) c.cyl(P.cloth, 0.045, 0.045, 0.2, 16, TRS(sx1 - 0.2, sy + 0.045 + (k === 2 ? 0.085 : 0), z + 0.09 + (k === 2 ? 0 : (k - 0.5) * 0.09), Math.PI / 2, 0, Math.PI / 2), ["#7ac8e0", "#f4f0e4", "#f48a7a"][k]);
      c.cyl(P.paint, 0.03, 0.03, 0.06, 14, TRS(sx1 - 0.06, sy + 0.03, z + 0.1), "#fbf2d8");
      c.lathe(imat(S, { map: wickerTex(), rep: [3, 2], rim: 0.08 }), [[0.001, 0], [0.18, 0], [0.22, 0.48], [0.225, 0.5], [0.2, 0.5], [0.16, 0.06], [0.001, 0.06]], TRS(-1.12, 0, -0.18), 24, "#ffffff");
      c.add(lump(0.17, 0.08, 0.15, 77, 0.2, 14), P.cloth, TRS(-1.12, 0.47, -0.18), "#7ac8e0");
    }
    // ---- right of the alcove: a framed rubber-duck print + a snake plant on the floor ----
    {
      const fx = 1.14, fy = 1.62, z = AZ + 0.02;
      c.box(P.wood, fx - 0.17, fy - 0.21, z - 0.02, fx + 0.17, fy + 0.21, z + 0.01, "#e8d8b8");
      c.add(new THREE.PlaneGeometry(0.28, 0.35), imat(S, { map: duckPrintTex(), self: [0.08, 0.08, 0.08], rim: 0.02 }), TRS(fx, fy, z + 0.016));
      const px = 1.18, pz = -0.2;
      c.lathe(P.paint, [[0.001, 0], [0.12, 0], [0.15, 0.3], [0.155, 0.32], [0.001, 0.32]], TRS(px, 0, pz), 18, "#f4f0e4");
      for (let k = 0; k < 9; k++) { const a = (k / 9) * TAU + 0.3; c.add(new THREE.ConeGeometry(0.03, 0.62 + 0.12 * Math.sin(k * 2.1), 4), P.paint, TRS(px + Math.cos(a) * 0.05, 0.6, pz + Math.sin(a) * 0.05, a, 0.18 * Math.cos(a), 0.18 * Math.sin(a), [1, 1, 0.35]), k % 2 ? "#4a8a44" : "#6aa84e"); }
    }
    // ---- the door wall (behind the cameras): a white panelled door ----
    {
      const dx = -0.55, dw = 0.8, dh = 2.04, z = FZ;
      c.box(P.paint, dx - dw / 2, 0, z - 0.04, dx + dw / 2, dh, z - 0.01, "#f6f2ea");
      for (const [y0, y1] of [[0.15, 0.95], [1.1, 1.9]]) c.box(P.paint, dx - dw / 2 + 0.1, y0, z - 0.05, dx + dw / 2 - 0.1, y1, z - 0.04, "#eee8dc");
      c.box(P.paint, dx - dw / 2 - 0.06, 0, z - 0.03, dx - dw / 2, dh + 0.06, z, "#fbf8f2"); c.box(P.paint, dx + dw / 2, 0, z - 0.03, dx + dw / 2 + 0.06, dh + 0.06, z, "#fbf8f2");
      c.box(P.paint, dx - dw / 2 - 0.06, dh, z - 0.03, dx + dw / 2 + 0.06, dh + 0.06, z, "#fbf8f2");
      c.sph(chrome, TRS(dx + dw / 2 - 0.08, 1.0, z - 0.07, 0, 0, 0, 0.03), 10, "#ffffff");
    }
    b.build(G, false); c.build(G, false);   // the set casts NO world shadows (no stray trim / sash shadows on the curtain + suds)
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, rg = (rigAt(RIGS as Record<string, Rig>, id, f) ?? RIGS.bath) as Rig, sun = worldSun(id);
    S.u.uMapK.value = 1; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.12; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).copy(sun); (S.u.uSC.value as THREE.Vector3).set(...rg.sun);
    setAperture(S, 0, this.ap); setAperture(S, 1, null);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    for (let i = 0; i < 8; i++) (S.u.uBl.value as number[])[i] = 0;
    (S.u.uO.value as THREE.Vector3).set(...BATH);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, AZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ);
    (S.u.uBB0.value as THREE.Vector3).set(-AX, 0, BZ); (S.u.uBB1.value as THREE.Vector3).set(AX, CEIL, AZ);
    S.u.uAO.value = 0.45;
    // THE PEAK: a hot white-gold SPOTLIGHT down onto BEAN (from just inside the header)
    const sp = memeAt(id, t).spot;
    (S.u.uSpP.value as THREE.Vector4).set(BATH[0], BATH[1] + 2.58, BATH[2] - 0.5, Math.cos(0.42));
    (S.u.uSpD.value as THREE.Vector3).set(0, -1.3, -0.42).normalize();
    (S.u.uSpC.value as THREE.Vector3).set(rg.spot[0] * sp, rg.spot[1] * sp, rg.spot[2] * sp);
    const wc = (BWIN.z0 + BWIN.z1) / 2, wy = (BWIN.y0 + BWIN.y1) / 2, sil = bathAt(id, t).sil;
    const L: LDef[] = [
      { p: W(BWIN.x + 0.3, wy - 0.1, wc), c: rg.win, r: 0.75 },                                          // the window's warm glow on the alcove
      { p: W(0.45, 1.6, BZ + 0.35), c: rg.warm, r: 0.8 },                                                // warm bounce off the sunlit back tiles
      { p: W(0.0, 1.7, 1.6), c: rg.fill, r: 2.8 },                                                       // cool fill from the room (camera side)
      { p: W(0.0, 0.9, -0.85), c: [rg.warm[0] * 0.5 * (1 - 0.5 * sil), rg.warm[1] * 0.5, rg.warm[2] * 0.5], r: 0.6 }, // a warm glow off the suds
      { p: W(-1.0, 1.9, 1.2), c: rg.room, r: 1.8 }, { p: W(1.0, 1.9, 1.2), c: rg.room, r: 1.8 },           // the room's soft light
      { p: W(0.1, 2.25, 0.9), c: [rg.room[0] * 0.7, rg.room[1] * 0.7, rg.room[2] * 0.7], r: 1.5 },        // warm light under the room ceiling
      { p: W(-0.6, 1.7, -0.6), c: rg.magL, r: 1.1 }, { p: W(0.62, 1.8, -0.62), c: rg.magR, r: 1.1 },       // THE PEAK: magenta + violet washes
    ];
    // THE VOICE-WAVE HITS: a cyan-white light flashes right at the tile of every wall hit (the glaze catches it: a real
    // specular bloom across the neighbouring tiles), decaying with story hitK (8 frames). The strongest three at once.
    const hits: [number, number][] = [];
    for (let i = 0; i < ECHO_KEYS.length; i++) { const k = hitK(i, f) * rg.hit; if (k > 0.01) hits.push([i, k]); }
    hits.sort((a, b) => b[1] - a[1]);
    for (const [i, k] of hits.slice(0, 3)) {
      const p = ECHO_KEYS[i][1], side = Math.abs(p[0]) > 0.7, nx = side ? (p[0] < 0 ? 1 : -1) : 0, nz = side ? 0 : 1, o = 0.1;
      L.push({ p: W(p[0] + nx * o, p[1], p[2] + nz * o), c: [4.0 * k, 5.2 * k, 5.6 * k], r: 0.36 });
    }
    setLights(S, L, rg.au, rg.ad);
    (this.winEm.uniforms.uEm.value as THREE.Vector3).set(1.0 + 0.25 * rg.sun[0] / 2.7, 0.92 + 0.2 * rg.sun[1] / 1.8, 0.88);
    (this.lampEm.uniforms.uEm.value as THREE.Vector3).set(0.95, 0.9, 0.82);
  }
}
