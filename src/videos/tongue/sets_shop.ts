// OWNER: agent a (sets). THE BOOKSHOP READING NOOK (local to SHOP; every shot): a cozy old bookshop corner at late afternoon, lit by the
// world rig + lightfx (see sets_layout SHOPD). NOT the Eyetwitch cafe, NOT the Lemon market, NOT the Step stairway, NOT Knuckle's public
// library (no reading tables, no lamps on long desks): ONE warm room corner, tall shelves, ONE big round-arched window.
//   THE FLOOR     warm honey wooden BOARDS (painted plank texture in world metres: staggered seams, grain, nail dots) backZ .. frontZ.
//   THE BACK WALL cream striped WALLPAPER (round dot columns) above a wooden WAINSCOT under the window, a crown moulding; THE ROUND-ARCHED
//                 WINDOW: a deep chunky cream frame (its reveal = the frame's depth), a fat rounded sill; NO glazing bars (clear glass: THE
//                 SUN DISC never crosses a bar); a round framed painting (a tiny painted landscape, no text) over the low bookcase.
//   THE SHELVES   TALL bookcases (uprights, plinth, crown, darker backs) left of the window, along the whole left wall and screen-right of the
//                 low bookcase, crammed with CHUNKY ROUND-CORNERED BOOKS (mixed warm colours, a few leaning, a few flat stacks; spines BLANK
//                 or with simple BANDS / a round DOT: NO TEXT) + round knick-knacks (a globe on a fat round stand, a round clock face with
//                 no numerals, a round lidded jar).
//   THE LADDER    a chunky rolling ladder (round rails with round caps + round rungs + round wheels, hooked on a fat brass rail) at ladderX.
//   THE LOW BOOKCASE (screen-right, chest-high, top at lowH): two rows of books; its top carries THE READING LAMP (props).
//   THE CEILING   warm plaster, chunky beams, the ROUND plaster CEILING ROSE (stacked rings + a bead ring).
//   OUTSIDE       THE ROOFTOPS (sets_tg_roofs: three painted rooflines + a round copper dome under the sun; windows lit at dusk) and THE
//                 SUN DISC (story sunDiscPt(t): camera-facing, depth-tested, so the crest occludes it as it slides down 375-392 / back 662-680).
// The armchair, rug, plant, lamps, pendants, cat + loose book stacks are props'; the characters cast's; glows + pools + haze + motes lightfx's.
import * as THREE from "three";
import { SHOP, TG_PAL, dusk, sunDiscPt, sunDipAt, hash2 } from "./story";
import { SHOPD, inWatermark } from "./sets_layout";
import { hm, rep2 } from "./sets_mat";
import { Bat, TRS, MM } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { Roofs } from "./sets_tg_roofs";

const H = SHOPD, P = TG_PAL;
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const WL = (x: number, y: number, z: number) => V(SHOP[0] + x, SHOP[1] + y, SHOP[2] + z);

// ================================================================ painted textures
const sunDiscTex = () => ctex("tgSunDisc", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,246,1)"); gr.addColorStop(0.55, "rgba(255,250,220,1)"); gr.addColorStop(0.8, "rgba(255,226,150,1)");
  gr.addColorStop(0.9, "rgba(255,180,84,1)"); gr.addColorStop(0.955, "rgba(255,158,64,1)"); gr.addColorStop(0.985, "rgba(255,158,64,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});
/** the floor boards: 8 planks across a 1.44 m tile (planks run toward the lens), staggered seams, grain, nail dots */
const FLOOR_M = 1.44;
const floorTex = () => ctex("tgFloorTex", 512, 512, (g, r) => {
  const pw = 64, cols = ["#c88a52", "#bf8048", "#d0955c", "#c4854e", "#b87a44", "#cc9058", "#c28250", "#d29a62"];
  for (let i = 0; i < 8; i++) {
    const x = i * pw;
    g.fillStyle = cols[i]; g.fillRect(x, 0, pw, 512);
    g.strokeStyle = "rgba(110,60,30,0.16)"; g.lineWidth = 1.5;
    for (let k = 0; k < 5; k++) { const gx = x + 8 + k * 11 + r() * 4; g.beginPath(); g.moveTo(gx, 0); for (let y = 0; y <= 512; y += 32) g.lineTo(gx + Math.sin(y * 0.03 + i + k) * 2.5, y); g.stroke(); }
    g.fillStyle = "rgba(110,60,30,0.22)"; g.beginPath(); g.ellipse(x + 20 + r() * 24, r() * 512, 4, 9, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = "rgba(255,230,190,0.16)"; g.fillRect(x + 2, 0, 3, 512);
    g.fillStyle = "rgba(70,36,20,0.75)"; g.fillRect(x, 0, 3, 512);
    for (const sy of [((i * 197) % 512), ((i * 197 + 256) % 512)]) {
      g.fillStyle = "rgba(70,36,20,0.7)"; g.fillRect(x, sy, pw, 3);
      g.fillStyle = "rgba(70,36,20,0.5)"; for (const dx of [12, pw - 12]) { g.beginPath(); g.arc(x + dx, sy + 10, 2.2, 0, Math.PI * 2); g.fill(); g.beginPath(); g.arc(x + dx, sy - 8, 2.2, 0, Math.PI * 2); g.fill(); }
    }
  }
});
/** cream wallpaper: soft broad stripes + columns of small round dots (0.5 m tile) */
const PAPER_M = 0.5;
const paperTex = () => ctex("tgPaperTex", 256, 256, (g) => {
  g.fillStyle = "#f6e2bc"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#efd6aa"; for (let i = 0; i < 4; i++) g.fillRect(i * 64 + 22, 0, 20, 256);
  g.fillStyle = "#e2b98a"; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(i * 64 + 4, j * 64 + (i % 2) * 32 + 16, 4, 0, Math.PI * 2); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.18)"; for (let i = 0; i < 4; i++) g.fillRect(i * 64 + 20, 0, 2, 256);
});
/** warm plaster (ceiling): a soft mottle */
const plasterTex = () => ctex("tgPlasterTex", 256, 256, (g, r) => {
  g.fillStyle = "#f4e4c8"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) { g.fillStyle = r() < 0.5 ? "rgba(255,255,255,0.06)" : "rgba(160,120,80,0.05)"; g.beginPath(); g.arc(r() * 256, r() * 256, 10 + r() * 26, 0, Math.PI * 2); g.fill(); }
});
/** the round painting: a tiny landscape (round hills, a round tree, a small house, a pale sky; NO text) */
const paintingTex = () => ctex("tgPainting", 256, 256, (g) => {
  const sk = g.createLinearGradient(0, 0, 0, 256); sk.addColorStop(0, "#9ec8ec"); sk.addColorStop(0.6, "#ffe0b8"); g.fillStyle = sk; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#ffe8a0"; g.beginPath(); g.arc(178, 92, 22, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#8ac070"; g.beginPath(); g.ellipse(70, 230, 150, 80, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#6aa858"; g.beginPath(); g.ellipse(210, 240, 140, 70, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#8a5a3a"; g.fillRect(84, 140, 10, 34); g.fillStyle = "#4a9a4a"; g.beginPath(); g.arc(89, 130, 24, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#fff0dc"; g.fillRect(150, 160, 40, 30); g.fillStyle = "#c8604a"; g.beginPath(); g.moveTo(144, 162); g.lineTo(170, 140); g.lineTo(196, 162); g.closePath(); g.fill();
  g.strokeStyle = "#2a1c2e"; g.lineWidth = 3; g.strokeRect(150, 160, 40, 30);
});

/** the sun disc's angular radius (deg) */
const SUN_R_DEG = 1.9;
const BOOKS = [P.bookA, P.bookB, P.bookC, P.bookD, P.bookE, P.bookF, "#e0703a", "#2f5a8a", "#d86a8a", "#8ab04a", "#b8343a", "#3a9a9a"];
const BAND = ["#f4d060", "#fff2d8", "#2a1c2e", "#f0b040"];

type Mats = { wood: THREE.Material; back: THREE.Material; book: THREE.Material; trim: THREE.Material };
/** a bookcase in a LOCAL frame M (u along its length 0..L (+x), depth 0 (back) .. D (front, +z), y up 0..h), filled with rows of chunky
 *  round-cornered books (blank spines: bands / a round dot), flat stacks + round knick-knacks */
const bookcase = (B: Bat, Mt: Mats, M: THREE.Matrix4, L: number, D: number, h: number, seed: number, knick = true) => {
  const box = (m: THREE.Material, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, col: string) => B.box(m, x0, y0, z0, x1, y1, z1, col, M);
  const rb = (m: THREE.Material, w: number, hh: number, d: number, rad: number, mx: THREE.Matrix4, col: string) => B.rbox(m, w, hh, d, rad, MM(M, mx), col);
  const wpt = (x: number, y: number, z: number) => { const v = V(x, y, z).applyMatrix4(M); return WL(v.x, v.y, v.z); };
  const plinth = 0.09, crown = 0.07, side = 0.045;
  const rows = Math.max(1, Math.round((h - plinth - crown) / 0.4)), rh = (h - plinth - crown) / rows;
  box(Mt.back, 0, 0, 0, L, h, 0.03, P.shelfDk);
  box(Mt.wood, -0.005, 0, 0, side, h, D, P.wood); box(Mt.wood, L - side, 0, 0, L + 0.005, h, D, P.wood);
  box(Mt.wood, 0, 0, 0.02, L, plinth, D + 0.01, P.woodDk);
  rb(Mt.trim, L + 0.08, crown, D + 0.07, 0.02, TRS(L / 2, h - crown / 2, D / 2 + 0.02), P.woodHi);
  for (let r = 0; r < rows; r++) {
    const y = plinth + r * rh;
    if (r > 0) rb(Mt.wood, L - 2 * side, 0.035, D - 0.02, 0.012, TRS(L / 2, y, D / 2 - 0.005), P.shelf);
    let u = side + 0.015, i = 0;
    const end = L - side - 0.015;
    while (u < end - 0.05) {
      const hh = hash2(seed + r * 13, i), q = hash2(seed + 3 * r, i + 17);
      const top = y + (r > 0 ? 0.0175 : 0);
      if (knick && r > 0 && q < 0.07 && u < end - 0.26) {
        const cx = u + 0.12, cz = D * 0.55, kind = Math.floor(hash2(i, seed + r * 5) * 3);
        if (!inWatermark(wpt(cx, top + 0.15, cz), 0.16)) {
          if (kind === 0) { B.cyl(Mt.trim, 0.06, 0.075, 0.04, 20, MM(M, TRS(cx, top + 0.02, cz)), P.lampBrass); B.cyl(Mt.trim, 0.018, 0.018, 0.05, 10, MM(M, TRS(cx, top + 0.06, cz)), P.lampBrass);
            B.sph(Mt.book, MM(M, TRS(cx, top + 0.17, cz, 0.4, 0, 0.35, 0.09)), 20, "#4aa0c8"); B.sph(Mt.book, MM(M, TRS(cx + 0.01, top + 0.18, cz + 0.02, 0, 0, 0, [0.07, 0.055, 0.075])), 14, "#8ac060"); }
          else if (kind === 1) { B.cyl(Mt.trim, 0.11, 0.11, 0.04, 28, MM(M, TRS(cx, top + 0.12, cz, 0, Math.PI / 2)), P.lampBrass); B.cyl(Mt.book, 0.088, 0.088, 0.045, 28, MM(M, TRS(cx, top + 0.12, cz + 0.004, 0, Math.PI / 2)), "#fff6e0");
            B.rbox(Mt.book, 0.016, 0.06, 0.01, 0.007, MM(M, TRS(cx, top + 0.145, cz + 0.03)), "#2a1c2e"); B.rbox(Mt.book, 0.045, 0.016, 0.01, 0.007, MM(M, TRS(cx + 0.02, top + 0.12, cz + 0.03)), "#2a1c2e");
            B.cyl(Mt.trim, 0.04, 0.05, 0.02, 14, MM(M, TRS(cx, top + 0.01, cz)), P.lampBrass); }
          else { B.cyl(Mt.book, 0.07, 0.07, 0.15, 20, MM(M, TRS(cx, top + 0.075, cz)), "#e8f0e8"); B.sph(Mt.book, MM(M, TRS(cx, top + 0.15, cz, 0, 0, 0, [0.075, 0.035, 0.075])), 16, "#d86a8a"); B.sph(Mt.book, MM(M, TRS(cx, top + 0.19, cz, 0, 0, 0, 0.025)), 10, "#d86a8a"); }
        }
        u += 0.26; i++; continue;
      }
      if (q > 0.93 && u < end - 0.26) {
        let sy = top;
        for (let k = 0; k < 3; k++) {
          const bh = 0.045 + 0.02 * hash2(i + k, seed), bw = 0.2 - 0.03 * k + 0.02 * hash2(k, i), c = V(u + 0.12 + 0.01 * k, sy + bh / 2, D * 0.55);
          if (!inWatermark(wpt(c.x, c.y, c.z), 0.12)) rb(Mt.book, bw, bh, 0.22, 0.014, TRS(c.x, c.y, c.z, 0.08 * (k - 1)), BOOKS[Math.floor(hash2(k + i, seed + r) * BOOKS.length)]);
          sy += bh;
        }
        u += 0.25; i++; continue;
      }
      const w = 0.05 + 0.055 * hash2(seed, i + r * 7), bh = rh * (0.6 + 0.3 * hh), lean = hh > 0.9 && u > side + 0.1 ? 0.2 : 0;
      if (u + w > end) break;
      const col = BOOKS[Math.floor(hash2(i, seed + r) * BOOKS.length)], d = 0.27 - 0.04 * hash2(i, r);
      const c = V(u + w / 2 + (lean ? bh * 0.09 : 0), top + bh / 2 - (lean ? bh * 0.01 : 0), D - 0.03 - d / 2);
      if (!inWatermark(wpt(c.x, c.y, c.z), 0.1)) {
        rb(Mt.book, w, bh, d, 0.016, TRS(c.x, c.y, c.z, 0, 0, -lean), col);
        const deco = hash2(i + 5, seed + r * 3);
        if (deco < 0.38) for (const k of deco < 0.2 ? [-0.32, 0.3] : [0.3]) rb(Mt.book, w + 0.006, 0.02, d + 0.006, 0.008, TRS(c.x, c.y, c.z, 0, 0, -lean).multiply(TRS(0, bh * k, 0)), BAND[Math.floor(deco * 10) % BAND.length]);
        else if (deco > 0.86 && w > 0.07) B.cyl(Mt.book, w * 0.26, w * 0.26, 0.012, 16, MM(M, TRS(c.x, c.y, c.z, 0, 0, -lean).multiply(TRS(0, bh * 0.18, d / 2 + 0.002, 0, Math.PI / 2))), "#fff2d8");
      }
      u += w + 0.004 + (lean ? bh * 0.2 : 0); i++;
    }
  }
};

/** the round-arched opening outline (local x / y): straight jambs up to the spring, then a semicircle */
const archPath = (p: THREE.Path | THREE.Shape, hw: number, y0: number, rev = false) => {
  if (!rev) { p.moveTo(H.winX - hw, y0); p.lineTo(H.winX + hw, y0); p.lineTo(H.winX + hw, H.winSpring); p.absarc(H.winX, H.winSpring, hw, 0, Math.PI, false); p.lineTo(H.winX - hw, y0); }
  else { p.moveTo(H.winX - hw, y0); p.lineTo(H.winX - hw, H.winSpring); p.absarc(H.winX, H.winSpring, hw, Math.PI, 0, true); p.lineTo(H.winX + hw, y0); p.lineTo(H.winX - hw, y0); }
};

export class ShopShell {
  root = new THREE.Group();
  private sun: THREE.Mesh; private sunMat: THREE.MeshBasicMaterial; private roofs: Roofs;
  private tmp = new THREE.Vector3(); private cp = new THREE.Vector3();
  constructor() {
    const R = this.root;
    R.position.set(...SHOP);
    const B = new Bat();
    const floor = hm("tgFloor", { map: rep2(floorTex(), 1 / FLOOR_M, 1 / FLOOR_M), vertexColors: true });
    const paper = hm("tgPaper", { map: rep2(paperTex(), 1 / PAPER_M, 1 / PAPER_M), vertexColors: true });
    const ceil = hm("tgCeil", { map: rep2(plasterTex(), 0.5, 0.5), vertexColors: true });
    const wood = hm("tgWood", { color: "#ffffff", vertexColors: true }), back = hm("tgShelfBack", { color: "#ffffff", vertexColors: true });
    const book = hm("tgBook", { color: "#ffffff", vertexColors: true }), trim = hm("tgTrim", { color: "#ffffff", vertexColors: true });
    const fr = hm("tgFrame", { color: "#ffffff", vertexColors: true }), rose = hm("tgRose", { color: "#ffffff", vertexColors: true, emissive: "#2a2014" });
    const Mt: Mats = { wood, back, book, trim };
    // ---- THE FLOOR (one slab, painted boards in world metres) ----
    B.box(floor, H.leftX - 0.6, -0.2, H.backZ - 0.4, H.rightX + 0.6, H.groundY, H.frontZ, "#ffffff");
    // ---- THE BACK WALL (wallpaper) with THE ROUND-ARCHED hole ----
    const hw = H.winW / 2, sh = new THREE.Shape();
    sh.moveTo(H.leftX - 0.5, 0); sh.lineTo(H.rightX + 0.6, 0); sh.lineTo(H.rightX + 0.6, H.ceilY + 0.3); sh.lineTo(H.leftX - 0.5, H.ceilY + 0.3); sh.closePath();
    const hole = new THREE.Path(); archPath(hole, hw, H.winSill); sh.holes.push(hole);
    const wg = new THREE.ShapeGeometry(sh, 40); wg.translate(0, 0, H.backZ);
    B.add(wg, paper, undefined, "#ffffff");
    // the left wall + the right return (wallpaper) + the ceiling (plaster)
    { const g = new THREE.PlaneGeometry(H.frontZ - H.backZ + 0.6, H.ceilY + 0.3); g.rotateY(Math.PI / 2); g.translate(H.leftX, (H.ceilY + 0.3) / 2, (H.frontZ + H.backZ) / 2);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i), p.getY(i));
      B.add(g, paper, undefined, "#f8ecd8"); }
    { const g = new THREE.PlaneGeometry(H.frontZ - H.backZ + 0.6, H.ceilY + 0.3); g.rotateY(-Math.PI / 2); g.translate(H.rightX + 0.55, (H.ceilY + 0.3) / 2, (H.frontZ + H.backZ) / 2);
      const uv = g.getAttribute("uv") as THREE.BufferAttribute, p = g.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) uv.setXY(i, -p.getZ(i), p.getY(i));
      B.add(g, paper, undefined, "#f0e0c8"); }
    B.box(ceil, H.leftX - 0.5, H.ceilY, H.backZ - 0.5, H.rightX + 0.6, H.ceilY + 0.3, H.frontZ, "#fff4e4");
    // crown moulding (back + left wall)
    B.rbox(trim, H.rightX - H.leftX + 1.1, 0.12, 0.1, 0.03, TRS((H.leftX + H.rightX + 0.1) / 2, H.ceilY - 0.06, H.backZ + 0.04), P.woodHi);
    B.rbox(trim, 0.1, 0.12, H.frontZ - H.backZ, 0.03, TRS(H.leftX + 0.04, H.ceilY - 0.06, (H.frontZ + H.backZ) / 2), P.woodHi);
    // chunky beams + the ROUND CEILING ROSE (stacked rings + a ring of round beads)
    for (const z of [-1.4, 0.9, 3.0]) B.rbox(wood, H.rightX - H.leftX + 0.6, 0.17, 0.22, 0.03, TRS((H.leftX + H.rightX) / 2, H.ceilY - 0.085, z), P.wood);
    B.lathe(rose, [[0.001, -0.11], [0.05, -0.11], [0.075, -0.09], [0.1, -0.085], [0.13, -0.07], [0.19, -0.06], [0.21, -0.045], [0.27, -0.035], [0.3, -0.02], [0.31, 0.0]], TRS(H.rose[0], H.ceilY, H.rose[2]), 40, P.rose);
    for (const [rr, tt] of [[0.25, 0.02], [0.15, 0.016]]) B.torus(rose, rr, tt, TRS(H.rose[0], H.ceilY - (rr > 0.2 ? 0.035 : 0.075), H.rose[2], 0, Math.PI / 2), "#fff8ea", Math.PI * 2, 10);
    // ---- THE WINDOW: a deep chunky cream frame (its inner side = the reveal) + a fat rounded sill ----
    { const fs = new THREE.Shape(); archPath(fs, hw + 0.12, H.winSill - 0.02); const fh = new THREE.Path(); archPath(fh, hw, H.winSill - 0.02, true); fs.holes.push(fh);
      const g = new THREE.ExtrudeGeometry(fs, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2, curveSegments: 40 });
      g.translate(0, 0, H.backZ - 0.24); B.add(g, fr, undefined, P.frame); }
    B.rbox(fr, H.winW + 0.42, 0.08, 0.46, 0.03, TRS(H.winX, H.winSill - 0.04, H.backZ + 0.02), "#fff4e0");
    B.rbox(trim, H.winW + 0.3, 0.05, 0.08, 0.02, TRS(H.winX, H.winSill - 0.1, H.backZ + 0.2), P.woodHi);
    // the wainscot under the window (between the left shelves and the low bookcase): a panelled board
    { const x0 = H.winX - hw - 0.25, x1 = H.lowX0;
      B.box(wood, x0, 0, H.backZ, x1, H.winSill - 0.12, H.backZ + 0.025, P.wood);
      const n = 3, pw = (x1 - x0 - 0.12) / n;
      for (let i = 0; i < n; i++) B.rbox(trim, pw - 0.08, H.winSill - 0.36, 0.03, 0.02, TRS(x0 + 0.06 + pw * (i + 0.5), (H.winSill - 0.12) / 2 + 0.03, H.backZ + 0.035), P.woodHi);
      B.rbox(trim, x1 - x0, 0.1, 0.05, 0.02, TRS((x0 + x1) / 2, 0.05, H.backZ + 0.03), P.woodDk); }
    // ---- THE SHELVES: back-left of the window, the whole left wall, screen-right of the low bookcase + THE LOW BOOKCASE ----
    const xl1 = H.winX - hw - 0.25;
    bookcase(B, Mt, TRS(H.leftX, 0, H.backZ), xl1 - H.leftX, H.shelfD, H.shelfH, 11);
    { const z1 = H.frontZ - 3.5, z0 = H.backZ + H.shelfD; bookcase(B, Mt, TRS(H.leftX, 0, z1, Math.PI / 2), z1 - z0, H.shelfD, H.shelfH, 37); }
    bookcase(B, Mt, TRS(H.lowX1 + 0.03, 0, H.backZ), H.rightX + 0.5 - H.lowX1 - 0.03, H.shelfD + 0.05, H.shelfH, 23);
    bookcase(B, Mt, TRS(H.lowX0, 0, H.backZ), H.lowX1 - H.lowX0, H.lowZ0 - H.backZ, H.lowH, 51, false);
    // the round painting over the low bookcase (a fat round gilt frame)
    { const c = V((H.winX + hw + 0.12 + H.lowX1) / 2 + 0.02, 2.22, H.backZ + 0.035);
      B.torus(trim, 0.27, 0.035, TRS(c.x, c.y, c.z), P.lampBrass, Math.PI * 2, 12);
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.27, 40), hm("tgPaint", { map: paintingTex() })); disc.position.copy(c).add(V(0, 0, -0.01)); disc.receiveShadow = true; R.add(disc); }
    // ---- THE ROLLING LADDER (chunky round rails, round caps, round rungs, round wheels; hooked on a fat brass rail at the shelf top) ----
    { const zr = H.backZ + H.shelfD + 0.08, lz0 = H.backZ + H.shelfD + 0.6, lz1 = zr + 0.02, top = H.shelfH + 0.05;
      B.rod(trim, V(H.leftX + 0.3, top, zr), V(xl1 - 0.15, top, zr), 0.03, 12, P.lampBrass);
      for (const x of [H.leftX + 0.3, xl1 - 0.15]) B.sph(trim, TRS(x, top, zr, 0, 0, 0, 0.045), 12, P.lampBrass);
      for (const dx of [-0.21, 0.21]) {
        const a = V(H.ladderX + dx, 0.07, lz0), b = V(H.ladderX + dx, top + 0.02, lz1);
        B.rod(wood, a, b, 0.038, 12, P.woodHi);
        B.sph(wood, TRS(b.x, b.y + 0.02, b.z, 0, 0, 0, 0.045), 12, P.woodHi);
        B.cyl(trim, 0.055, 0.055, 0.035, 16, TRS(a.x, 0.055, a.z + 0.02, 0, 0, Math.PI / 2), "#3a2a2a");
      }
      for (let i = 1; i < 7; i++) { const u = (i - 0.15) / 6.6, z = lz0 + (lz1 - lz0) * u, y = 0.07 + (top - 0.05) * u; B.rod(wood, V(H.ladderX - 0.2, y, z), V(H.ladderX + 0.2, y, z), 0.03, 10, P.wood); }
    }
    B.build(R, true);
    // ---- OUTSIDE: THE ROOFTOPS (painted layers, write depth) + THE SUN DISC (camera-facing, depth-tested: the crest occludes it) ----
    this.roofs = new Roofs(R);
    this.sunMat = new THREE.MeshBasicMaterial({ map: sunDiscTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunMat); this.sun.layers.set(NOINK); this.sun.renderOrder = -1; this.sun.frustumCulled = false; R.add(this.sun);
  }
  update(_id: number, t: number, _f: number, cam?: THREE.Camera) {
    const D = dusk(t), s = sunDiscPt(t), dip = sunDipAt(t).k;
    const lp = this.tmp.set(s[0] - SHOP[0], s[1] - SHOP[1], s[2] - SHOP[2]);
    this.sun.position.copy(lp);
    if (cam) {
      this.cp.copy(cam.position).sub(this.root.position);
      this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(this.cp.distanceTo(lp) * Math.tan((SUN_R_DEG * Math.PI) / 180));
    }
    this.sun.visible = dip < 0.999;
    this.sunMat.color.set("#ffffff").lerp(new THREE.Color("#ffc890"), Math.max(dip * 0.8, D * 0.6));
    this.roofs.look(D, dip);
  }
}
