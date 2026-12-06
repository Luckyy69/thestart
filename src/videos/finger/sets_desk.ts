// OWNER: agent a (sets). BEAN's KITCHEN (local to DESK, sets_layout DESKD; shots 1-2 "sun" (the hook + the wiggle), 6 "lamp" (THE TRICK:
// dusk + the desk lamp), 7 "meme" (THE PEAK), 10 "lamp" (FOLLOW)).
// A cosy cartoon kitchen lit by the WORLD rig (two-tone + the world sun's shadow map): the walls, the ceiling + the back face of the wall
// CAST, so the low sun reaches the room ONLY through the window hole behind-left: a long window-shaped pool (with the cross of its glazing
// bars + the sill herb's leaves) across the table + the floor toward the camera / screen-right; blue shade everywhere else.
//   THE BACK WALL (z DESKD.backZ): pale SAGE plaster over a honey tongue-and-groove DADO (rail at DADO), skirting, a cornice. A CALM
//     plain area behind BEAN's head + raised hand (x -0.5 .. 1.15, y 0.9 .. 2.5: C1hook / C2hand / C7meme / C10end: the tag + the FOLLOW
//     badge sit over plain wall) and in the top-left of every framing (the watermark corner).
//   THE WINDOW (WINDOW_L, WINDOW_W x WINDOW_H) at screen-LEFT: a real hole in a 16 cm wall (reveal, proud sill, architrave), a white
//     casement (centre stile + transom), gingham café curtains tied back OUTSIDE the opening, a potted herb on the sill. OUTSIDE (unlit,
//     NOINK): two painted views per look (DAY: the low morning sun glow over the roofs, a green garden; DUSK: an orange -> violet sky,
//     violet roofs with warm windows) + the SUN DISC pinned on the ray from the camera through the lower-left pane (so it always sits
//     inside the opening: a low gold disc in the morning, a red sun sunk into the roofline at dusk).
//   THE KITCHEN RUN (screen-right, x >= KX0): base cupboards (sage doors, brass knobs), a butcher-block worktop, a tiled SPLASHBACK, two
//     open shelves (jars, a trailing plant, mugs, bowls), a pan rail, a rounded retro FRIDGE (no logos) in the far right corner, the wall
//     CLOCK (no numbers) high right. Far left: a tall potted plant + a wordless fruit print. The floor: honey boards + a gingham rug
//     under the table. A ceiling light (OFF: the light is the sun / the lamp).
// Props own the table, the chair, the desk lamp + the table dressing. No words anywhere.
import * as THREE from "three";
import { DESK, SHOTS } from "./story";
import { DESKD } from "./sets_layout";
import { Bat, TRS, wallZ, wallX, lump } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import * as TX from "./sets_ftex";
import { boardsTex } from "./sets_wtex";
import { NOINK } from "../bridge/ink";

const D = DESKD, BZ = D.backZ, WT = 0.16, OZ = BZ - WT, CY = D.h, X0 = -D.halfW, X1 = D.halfW, FZ = 3.4, DADO = 0.82, TRIM = "#fbf4e6";
/** the window hole (local) */
export const KWIN = { x0: D.window[0] - D.winW / 2, x1: D.window[0] + D.winW / 2, y0: D.window[1] - D.winH / 2, y1: D.window[1] + D.winH / 2 };
/** DESK-local window centre on the wall plane + its half width / height (lightfx) */
export const DESK_WIN: [number, number, number] = [D.window[0], D.window[1], BZ];
export const DESK_WIN_HW = D.winW / 2, DESK_WIN_HH = D.winH / 2;
/** the kitchen run starts here (x); the calm wall is left of it */
const KX0 = 1.22;
const TRANSOM = KWIN.y0 + 0.8;

export class DeskShell {
  root = new THREE.Group();
  private view: THREE.Mesh[] = [];
  private sun: THREE.Mesh; private sunM: THREE.MeshBasicMaterial;
  private v = new THREE.Vector3(); private w = new THREE.Vector3();
  constructor() {
    const R = this.root;
    R.position.set(...DESK);
    const B = new Bat();
    const plain = hm("fgKPlain", { vertexColors: true }), brass = hp("fgKBrass", { vertexColors: true, shininess: 70, specular: "#fff0c0" });
    const gloss = hp("fgKGloss", { vertexColors: true, shininess: 50, specular: "#ffffff" }), chrome = hp("fgKChrome", { vertexColors: true, shininess: 90, specular: "#ffffff" });
    const leafM = hm("fgKLeaf", { vertexColors: true });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const scaleUV = (g: THREE.BufferGeometry, su: number, sv: number) => { const u = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / su, u.getY(i) / sv); return g; };
    const wallM = hm("fgKWallM", { map: rep2(TX.kWallTex(), 1, 1), side: THREE.DoubleSide });
    const dadoM = hm("fgKDadoM", { map: rep2(TX.kDadoTex(), 1, 1), side: THREE.DoubleSide });
    // ---------------- the FLOOR (receives), the CEILING + the side walls (cast: they close the sun's shadow box)
    {
      const fl = new THREE.PlaneGeometry(X1 - X0, FZ - BZ).rotateX(-Math.PI / 2).translate(0, 0, (BZ + FZ) / 2);
      const u = fl.getAttribute("uv") as THREE.BufferAttribute, p = fl.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / 2.4, -p.getZ(i) / 2.4);
      addM(fl, hm("fgKFloor", { map: rep2(boardsTex(), 1, 1), color: "#f4d4b0" }), false);
      addM(new THREE.PlaneGeometry(X1 - X0 + 0.2, FZ - OZ).rotateX(Math.PI / 2).translate(0, CY, (OZ + FZ) / 2), hm("fgKCeil", { color: "#f6f0e2", side: THREE.DoubleSide }));
      for (const sd of [-1, 1]) {
        addM(scaleUV(wallX(sd * X1, BZ, FZ, DADO, CY), 1, 1), wallM);
        addM(scaleUV(wallX(sd * X1, BZ, FZ, 0, DADO), 1.2, 0.9), dadoM);
        B.box(plain, sd * (X1 - 0.02), 0, BZ, sd * X1, 0.11, FZ, TRIM);
        B.box(plain, sd * (X1 - 0.028), DADO - 0.012, BZ, sd * X1, DADO + 0.035, FZ, "#c88a4e");
        B.box(plain, sd * (X1 - 0.06), CY - 0.09, BZ, sd * X1, CY, FZ, TRIM);
      }
      // the front wall (behind every camera: closes the box)
      addM(wallZ(X0, X1, 0, CY, FZ), hm("fgKFront", { color: "#c8d8b8", side: THREE.DoubleSide }));
    }
    // ---------------- THE BACK WALL with the window hole
    {
      const hole = [KWIN.x0, KWIN.x1, KWIN.y0, KWIN.y1];
      addM(scaleUV(wallZ(X0, X1, DADO, CY, BZ, [hole]), 1, 1), wallM);
      addM(scaleUV(wallZ(X0, X1, 0, DADO, BZ), 1.2, 0.9), dadoM);
      const rev = hm("fgKReveal", { vertexColors: true, side: THREE.DoubleSide });
      B.box(rev, KWIN.x0 - 0.01, KWIN.y0, OZ, KWIN.x0, KWIN.y1, BZ - 0.002, "#e8f0dc"); B.box(rev, KWIN.x1, KWIN.y0, OZ, KWIN.x1 + 0.01, KWIN.y1, BZ - 0.002, "#e8f0dc");
      B.box(rev, KWIN.x0 - 0.01, KWIN.y1, OZ, KWIN.x1 + 0.01, KWIN.y1 + 0.01, BZ - 0.002, "#e8f0dc");
      addM(wallZ(X0 - 0.2, X1 + 0.2, -0.1, CY + 0.2, OZ, [hole]), hm("fgKBackFace", { color: "#c8c0a8", side: THREE.DoubleSide }));
      // trims (all proud: no coplanar faces)
      B.box(plain, X0, DADO - 0.012, BZ, X1, DADO + 0.035, BZ + 0.028, "#c88a4e");
      B.box(plain, X0, 0, BZ, X1, 0.11, BZ + 0.02, TRIM);
      B.box(plain, X0, CY - 0.09, BZ, X1, CY, BZ + 0.06, TRIM);
      B.box(plain, X0, CY - 0.12, BZ, X1, CY - 0.09, BZ + 0.035, "#eee4cc");
      // the SILL (deep, proud, rounded) + its apron + the ARCHITRAVE (4 mm back from the reveal)
      B.rbox(gloss, KWIN.x1 - KWIN.x0 + 0.24, 0.045, WT + 0.12, 0.012, TRS(D.window[0], KWIN.y0 - 0.0225, OZ + (WT + 0.12) / 2 - 0.004), TRIM, 2);
      B.box(plain, KWIN.x0 - 0.07, KWIN.y0 - 0.15, BZ, KWIN.x1 + 0.07, KWIN.y0 - 0.046, BZ + 0.022, TRIM);
      for (const [x0, y0, x1, y1] of [[KWIN.x0 - 0.09, KWIN.y0, KWIN.x0 - 0.004, KWIN.y1 + 0.09], [KWIN.x1 + 0.004, KWIN.y0, KWIN.x1 + 0.09, KWIN.y1 + 0.09], [KWIN.x0 - 0.09, KWIN.y1 + 0.004, KWIN.x1 + 0.09, KWIN.y1 + 0.09]]) B.box(gloss, x0, y0, BZ, x1, y1, BZ + 0.028, TRIM);
      // the casement FRAME inside the reveal: perimeter, a centre stile, a transom (thin: the sun reads through)
      const fz0 = BZ - 0.125, fz1 = BZ - 0.095, fw = 0.035, cx = D.window[0];
      B.box(gloss, KWIN.x0, KWIN.y0, fz0, KWIN.x1, KWIN.y0 + fw, fz1, TRIM); B.box(gloss, KWIN.x0, KWIN.y1 - fw, fz0, KWIN.x1, KWIN.y1, fz1, TRIM);
      B.box(gloss, KWIN.x0, KWIN.y0 + fw, fz0, KWIN.x0 + fw, KWIN.y1 - fw, fz1, TRIM); B.box(gloss, KWIN.x1 - fw, KWIN.y0 + fw, fz0, KWIN.x1, KWIN.y1 - fw, fz1, TRIM);
      B.box(gloss, cx - 0.016, KWIN.y0 + fw, fz0 - 0.004, cx + 0.016, KWIN.y1 - fw, fz1 + 0.004, TRIM);
      B.box(gloss, KWIN.x0 + fw, TRANSOM - 0.016, fz0 - 0.002, cx - 0.016, TRANSOM + 0.016, fz1 + 0.002, TRIM);
      B.box(gloss, cx + 0.016, TRANSOM - 0.016, fz0 - 0.002, KWIN.x1 - fw, TRANSOM + 0.016, fz1 + 0.002, TRIM);
      for (const s of [-1, 1]) B.box(brass, cx + s * 0.035 - 0.008, KWIN.y0 + 0.36, fz1 + 0.004, cx + s * 0.035 + 0.008, KWIN.y0 + 0.46, fz1 + 0.022, "#e0b048");
      // the CAFE CURTAINS: a brass rod above the architrave + two gingham panels tied back OUTSIDE the opening (they never cut the sun)
      B.rod(brass, new THREE.Vector3(KWIN.x0 - 0.2, KWIN.y1 + 0.16, BZ + 0.07), new THREE.Vector3(KWIN.x1 + 0.2, KWIN.y1 + 0.16, BZ + 0.07), 0.012, 10, "#d8a840");
      for (const s of [-1, 1]) B.sph(brass, TRS(s < 0 ? KWIN.x0 - 0.21 : KWIN.x1 + 0.21, KWIN.y1 + 0.16, BZ + 0.07, 0, 0, 0, 0.022), 10, "#d8a840");
      const curM = hm("fgKCurtain", { map: rep2(TX.kTowelTex(), 2, 4), side: THREE.DoubleSide, vertexColors: true });
      for (const s of [-1, 1]) {
        const xa = s < 0 ? KWIN.x0 - 0.21 : KWIN.x1 + 0.03, xb = s < 0 ? KWIN.x0 - 0.03 : KWIN.x1 + 0.21;
        const g = new THREE.PlaneGeometry(xb - xa, 1.0, 16, 14), p = g.getAttribute("position") as THREE.BufferAttribute, col = new Float32Array(p.count * 3);
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i) + (xa + xb) / 2, y = p.getY(i) + KWIN.y1 + 0.15 - 0.5, u = (x - xa) / (xb - xa);
          const pinch = Math.exp(-(((y - (KWIN.y1 - 0.5)) / 0.2) ** 2)), outer = s < 0 ? xa : xb, xx = x + (outer - x) * 0.5 * pinch;
          const ph = Math.sin(u * 22 + s), z = BZ + 0.06 + 0.016 * ph;
          p.setXYZ(i, xx, y, z); const c = 0.8 + 0.2 * (0.5 + 0.5 * ph); col[i * 3] = c; col[i * 3 + 1] = c; col[i * 3 + 2] = c;
        }
        g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
        addM(g, curM);
        B.torus(plain, 0.04, 0.012, TRS(s < 0 ? KWIN.x0 - 0.12 : KWIN.x1 + 0.12, KWIN.y1 - 0.5, BZ + 0.08, 0, Math.PI / 2), "#e04842");
      }
      // the sill HERB POT (terracotta + a leafy round plant: its leaves cut the sun pool's corner)
      const px = KWIN.x0 + 0.17, py = KWIN.y0, pz = BZ - 0.06;
      B.lathe(plain, [[0.001, 0], [0.055, 0], [0.07, 0.1], [0.078, 0.11], [0.078, 0.125], [0.001, 0.125]], TRS(px, py, pz), 18, "#d0704a");
      for (let k = 0; k < 7; k++) { const a = k * 0.9; B.add(lump(0.06, 0.07, 0.06, 300 + k, 0.2, 10, false), leafM, TRS(px + Math.cos(a) * 0.05, py + 0.17 + (k % 3) * 0.035, pz + Math.sin(a) * 0.04), k % 2 ? "#5aa85a" : "#6cbc62"); }
    }
    // ---------------- the OUTSIDE (unlit, NOINK): the day + dusk views; the SUN DISC (placed per frame)
    {
      (["day", "dusk"] as const).forEach((kind) => {
        const m = new THREE.MeshBasicMaterial({ map: TX.kViewTex(kind), fog: false, color: new THREE.Color(1.1, 1.1, 1.12) });
        const ms = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4.8), m); ms.position.set(D.window[0] - 0.6, 1.55, BZ - 1.4); ms.layers.set(NOINK); ms.renderOrder = -1; R.add(ms);
        this.view.push(ms);
      });
      this.sunM = new THREE.MeshBasicMaterial({ map: TX.kSunTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.6, 1.45, 1.2) });
      this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.sunM); this.sun.layers.set(NOINK); this.sun.renderOrder = 1; R.add(this.sun);
    }
    // ---------------- THE KITCHEN RUN (screen-right): base cupboards, worktop, splashback, shelves, pans, fridge, clock
    {
      const BX1 = 2.3, depth = 0.6, top = 0.9, zf = BZ + depth;
      B.box(plain, KX0, 0, BZ + 0.002, BX1, 0.1, zf - 0.04, "#4a5a4a");
      B.box(plain, KX0, 0.1, BZ + 0.002, BX1, top - 0.04, zf - 0.02, "#9cc0a4");
      const nd = 2, dw = (BX1 - KX0) / nd;
      for (let i = 0; i < nd; i++) {
        const x0 = KX0 + i * dw + 0.025, x1 = KX0 + (i + 1) * dw - 0.025;
        B.box(plain, x0, 0.13, zf - 0.02, x1, top - 0.24, zf, "#a8ccb0");
        B.box(plain, x0 + 0.06, 0.19, zf, x1 - 0.06, top - 0.3, zf + 0.012, "#b8d8bc");
        B.box(plain, x0, top - 0.22, zf - 0.02, x1, top - 0.07, zf, "#a8ccb0");
        B.sph(brass, TRS((x0 + x1) / 2, top - 0.145, zf + 0.02, 0, 0, 0, 0.02), 10, "#e0b048");
        B.sph(brass, TRS(i % 2 ? x0 + 0.06 : x1 - 0.06, top - 0.34, zf + 0.025, 0, 0, 0, 0.02), 10, "#e0b048");
      }
      B.rbox(gloss, BX1 - KX0 + 0.04, 0.05, depth + 0.04, 0.01, TRS((KX0 + BX1) / 2, top - 0.02, BZ + (depth + 0.04) / 2), "#d8a060", 2);
      const tile = new THREE.PlaneGeometry(BX1 - KX0, 0.56), tu = tile.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < tu.count; i++) tu.setXY(i, (tu.getX(i) * (BX1 - KX0)) / 0.6, (tu.getY(i) * 0.56) / 0.6);
      addM(tile, hp("fgKTile", { map: rep2(TX.kTileTex(), 1, 1), shininess: 60, specular: "#ffffff" }), false).position.set((KX0 + BX1) / 2, top + 0.005 + 0.28, BZ + 0.02);
      B.box(plain, KX0 - 0.02, top + 0.56, BZ, BX1 + 0.02, top + 0.585, BZ + 0.035, TRIM);
      const jar = hp("fgKJar", { vertexColors: true, shininess: 80, specular: "#ffffff" });
      for (const [sy, seed] of [[1.68, 1], [2.08, 2]] as [number, number][]) {
        B.box(plain, KX0 + 0.04, sy - 0.03, BZ, BX1 - 0.04, sy, BZ + 0.24, "#d09858");
        for (const bx of [KX0 + 0.2, BX1 - 0.2]) B.box(brass, bx - 0.012, sy - 0.16, BZ, bx + 0.012, sy - 0.03, BZ + 0.2, "#d8a840");
        if (seed === 1) {
          ([["#f2d070", 0.11], ["#c8603a", 0.14], ["#e8a850", 0.12]] as [string, number][]).forEach(([c, hh], k) => {
            const x = KX0 + 0.22 + k * 0.15;
            B.cyl(jar, 0.055, 0.055, hh, 16, TRS(x, sy + hh / 2, BZ + 0.12), c);
            B.cyl(jar, 0.058, 0.058, hh * 0.22, 16, TRS(x, sy + hh * 0.86, BZ + 0.12), "#eef6f8");
            B.cyl(plain, 0.062, 0.062, 0.03, 16, TRS(x, sy + hh + 0.015, BZ + 0.12), k === 1 ? "#e04842" : "#4aa0a0");
          });
          B.lathe(plain, [[0.001, 0], [0.06, 0], [0.075, 0.12], [0.001, 0.12]], TRS(BX1 - 0.18, sy, BZ + 0.12), 16, "#f0ece0");
          for (let k = 0; k < 9; k++) B.add(lump(0.05, 0.05, 0.05, 400 + k, 0.2, 10, false), leafM, TRS(BX1 - 0.18 + Math.sin(k * 1.3) * 0.08, sy + 0.14 - k * 0.04, BZ + 0.14 + Math.cos(k) * 0.04), k % 2 ? "#4a9a5a" : "#62b46a");
        } else {
          ["#4aa0a0", "#f2c84a", "#e0584a"].forEach((c, k) => {
            const x = KX0 + 0.2 + k * 0.13;
            B.cyl(gloss, 0.042, 0.04, 0.09, 14, TRS(x, sy + 0.045, BZ + 0.12), c);
            B.torus(gloss, 0.025, 0.008, TRS(x + 0.045, sy + 0.05, BZ + 0.12), c);
          });
          B.lathe(gloss, [[0.001, 0], [0.05, 0], [0.11, 0.06], [0.001, 0.06]], TRS(BX1 - 0.26, sy, BZ + 0.12), 20, "#f6f0e4");
          B.lathe(gloss, [[0.001, 0.06], [0.04, 0.06], [0.1, 0.11], [0.001, 0.11]], TRS(BX1 - 0.26, sy, BZ + 0.12), 20, "#e8a0a0");
        }
      }
      const copper = hp("fgKCopper", { vertexColors: true, shininess: 70, specular: "#ffd0a0" });
      B.rod(brass, new THREE.Vector3(KX0 + 0.12, 1.5, BZ + 0.06), new THREE.Vector3(BX1 - 0.12, 1.5, BZ + 0.06), 0.009, 8, "#d8a840");
      for (const [x, r] of [[KX0 + 0.35, 0.085], [KX0 + 0.62, 0.07]] as [number, number][]) {
        B.cyl(brass, 0.004, 0.004, 0.06, 6, TRS(x, 1.47, BZ + 0.06), "#a8a8a8");
        B.cyl(copper, r, r, 0.02, 20, TRS(x, 1.44 - r, BZ + 0.075, 0, Math.PI / 2), "#d8784a");
      }
      B.rod(chrome, new THREE.Vector3(KX0 + 0.85, 1.48, BZ + 0.07), new THREE.Vector3(KX0 + 0.85, 1.22, BZ + 0.07), 0.007, 8, "#c8ccd4");
      B.sph(chrome, TRS(KX0 + 0.85, 1.2, BZ + 0.08, 0, 0, 0, [0.04, 0.025, 0.04]), 12, "#c8ccd4");
      B.rbox(plain, 0.3, 0.02, 0.2, 0.008, TRS(KX0 + 0.35, top + 0.01, BZ + 0.3), "#c88a4e", 2);
      B.sph(gloss, TRS(BX1 - 0.3, top + 0.09, BZ + 0.3, 0, 0, 0, [0.1, 0.085, 0.1]), 16, "#e8604a");
      B.cyl(gloss, 0.03, 0.05, 0.03, 12, TRS(BX1 - 0.3, top + 0.18, BZ + 0.3), "#e8604a");
      B.rod(gloss, new THREE.Vector3(BX1 - 0.2, top + 0.08, BZ + 0.3), new THREE.Vector3(BX1 - 0.12, top + 0.15, BZ + 0.3), 0.014, 8, "#e8604a");
      // THE FRIDGE (rounded retro, cream-mint, chrome handles; no logos) in the far right corner
      const fx0 = BX1 + 0.04, fx1 = X1 - 0.04;
      B.rbox(gloss, fx1 - fx0, 1.78, 0.66, 0.08, TRS((fx0 + fx1) / 2, 0.91, BZ + 0.34), "#e4f0e0", 3);
      B.box(plain, fx0 + 0.02, 1.2, BZ + 0.672, fx1 - 0.02, 1.215, BZ + 0.68, "#b8c8b4");
      B.rod(chrome, new THREE.Vector3(fx0 + 0.08, 1.3, BZ + 0.71), new THREE.Vector3(fx0 + 0.08, 1.55, BZ + 0.71), 0.014, 10, "#d0d4dc");
      B.rod(chrome, new THREE.Vector3(fx0 + 0.08, 0.75, BZ + 0.71), new THREE.Vector3(fx0 + 0.08, 1.05, BZ + 0.71), 0.014, 10, "#d0d4dc");
      for (const yy of [1.3, 1.55, 0.75, 1.05]) B.box(chrome, fx0 + 0.07, yy - 0.01, BZ + 0.672, fx0 + 0.09, yy + 0.01, BZ + 0.71, "#d0d4dc");
      B.sph(gloss, TRS(fx0 + 0.25, 1.5, BZ + 0.682, 0, 0, 0, [0.03, 0.03, 0.012]), 10, "#f2c84a");
      B.sph(gloss, TRS(fx0 + 0.4, 1.62, BZ + 0.682, 0, 0, 0, [0.025, 0.025, 0.012]), 10, "#e0584a");
      B.sph(gloss, TRS(fx0 + 0.33, 1.38, BZ + 0.682, 0, 0, 0, [0.028, 0.028, 0.012]), 10, "#4aa0e0");
      // the WALL CLOCK (no numbers) high right
      B.cyl(gloss, 0.17, 0.17, 0.04, 32, TRS(1.78, 2.42, BZ + 0.02, 0, Math.PI / 2), "#e8604a");
      const cf = new THREE.Mesh(new THREE.CircleGeometry(0.145, 32), hm("fgKClockF", { map: TX.kClockTex() })); cf.position.set(1.78, 2.42, BZ + 0.046); cf.receiveShadow = true; R.add(cf);
    }
    // ---------------- far LEFT: a tall potted plant on the floor + a wordless fruit print (edge dressing)
    {
      B.lathe(plain, [[0.001, 0], [0.15, 0], [0.19, 0.36], [0.2, 0.38], [0.001, 0.38]], TRS(-2.55, 0, BZ + 0.35), 22, "#e88a5a");
      for (let k = 0; k < 11; k++) {
        const a = k * 2.4, h = 0.55 + (k % 4) * 0.22, rr = 0.08 + (k % 3) * 0.05;
        const px = -2.55 + Math.cos(a) * rr, pz = BZ + 0.35 + Math.sin(a) * rr * 0.7;
        B.rod(leafM, new THREE.Vector3(-2.55, 0.36, BZ + 0.35), new THREE.Vector3(px, h + 0.3, pz), 0.008, 6, "#4a8a4a");
        B.add(lump(0.13, 0.05, 0.09, 500 + k, 0.25, 12, false), leafM, TRS(px, h + 0.33, pz, a, 0.3, 0.2), k % 2 ? "#4e9e5a" : "#64b866");
      }
      const pr = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.42), hm("fgKPrint", { map: TX.kPrintTex() })); pr.position.set(-2.45, 1.62, BZ + 0.03); pr.receiveShadow = true; R.add(pr);
      for (const [a, b, c, d] of [[-2.65, 1.39, -2.25, 1.42], [-2.65, 1.82, -2.25, 1.85], [-2.65, 1.42, -2.62, 1.82], [-2.28, 1.42, -2.25, 1.82]]) B.box(plain, a, b, BZ, c, d, BZ + 0.045, "#c8884a");
    }
    // ---------------- the RUG under the table (receives) + the ceiling light (a white dome, OFF)
    {
      const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.5).rotateX(-Math.PI / 2), hm("fgKRug", { map: rep2(TX.kTowelTex(), 4, 3), color: "#f0c8a8" }));
      rug.position.set(0.15, 0.005, -1.25); rug.receiveShadow = true; R.add(rug);
      B.lathe(gloss, [[0.001, 0], [0.22, 0], [0.2, -0.07], [0.13, -0.11], [0.001, -0.12]], TRS(0.15, CY - 0.012, -0.6), 28, "#fff8ec");
      B.cyl(brass, 0.23, 0.23, 0.012, 28, TRS(0.15, CY - 0.006, -0.6), "#d8c8a0");
    }
    B.build(R, true);
    R.traverse((o) => { o.frustumCulled = false; });
  }
  /** a camera-facing disc of apparent radius r (as if on the window plane) on the ray from the camera through the window point
   *  (wx, wy) (DESK-local), at depth z = backZ - depth */
  private pin(m: THREE.Mesh, cam: THREE.Camera, wx: number, wy: number, r: number, depth: number) {
    const c = this.w.copy(cam.position).sub(this.root.position);
    const p = this.v.set(wx, wy, BZ - 0.13).sub(c);
    const k = (BZ - depth - c.z) / p.z;
    m.position.set(c.x + p.x * k, c.y + p.y * k, BZ - depth);
    m.scale.setScalar(2 * r * k);
    m.quaternion.copy(cam.quaternion);
  }
  update(id: number, _t: number, _f: number, cam?: THREE.Camera) {
    const day = SHOTS[id - 1].look === "sun";
    this.view[0].visible = day; this.view[1].visible = !day;
    // THE SUN DISC: the morning sun low over the roofs in the lower-left pane; at dusk a red sun sunk into the roofline
    this.sun.visible = !!cam;
    if (cam) {
      if (day) { this.pin(this.sun, cam, KWIN.x0 + 0.27, KWIN.y0 + 0.36, 0.1, 1.38); this.sunM.color.setRGB(1.7, 1.5, 1.2); }
      else { this.pin(this.sun, cam, KWIN.x0 + 0.3, KWIN.y0 + 0.24, 0.13, 1.38); this.sunM.color.setRGB(1.6, 0.72, 0.42); }
    }
  }
}
