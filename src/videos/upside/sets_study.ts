// OWNER: agent a (sets). THE STUDY (local to STUDY; shot 3, looks "dusk" -> "lamplit" 249-257; THE ROLL 341-372 turns it upside down).
// World-lit (bridge two-tone: the look's lit / shade colours + the world "sun" = THE GAS CHANDELIER's key, STUDY_KEY 95 / 60), so cast,
// body, props and set agree. An 1890s GENTLEMAN-SCIENTIST'S STUDY (a CLOSED room, warm + characterful, cartoon not gloomy):
//   - deep green STRIPED wallpaper (stripeTex: a tiny gold sprig) over mahogany raised-panel WAINSCOT (wainTex) with a moulded dado rail, a
//     picture rail, a chunky cream CORNICE round the ceiling, a dark skirting;
//   - THE CEILING (it is "the floor" under the scientist's soles after THE ROLL): cream moulded COFFERS (coffersTex, gold beads), a big cream
//     + gold ROSETTE round the chandelier's stem (CHANDELIER_C), a soft darker AO band along the cornice (so his soles read as standing on
//     it); it is LIT BY THE CHANDELIER: its emissive follows lampAt.flare (a cool dim dusk -> the warm whoomph ON 249);
//   - warm oak floorboards + a burgundy patterned RUG under the scientist's spot;
//   - built-in BOOKSHELVES (SHELF_C: mahogany carcass, two bays, four shelves of chunky leather books with gold bands, NO titles; a cupboard
//     base);
//   - the tall WINDOW (WINDOW_C) in the back wall: a cream-painted sash frame + sill, a short reveal, the violet DUSK view (rooftops,
//     chimneys, a first star, a few warm lit windows: duskViewTex, self-lit), heavy burgundy velvet curtains + a pelmet.
//   Nothing in the set moves or falls. Keep clear: the chandelier (body), the scientist + his upright things (both ways up), the clock
//   (props: CLOCK_C on the back wall stays plain wallpaper), the desk (props), the camera keys (LEVEL at FLIP_Y), the watermark corner (both
//   ways up: inWatermarkStudyHeld on the held frames).
import * as THREE from "three";
import { STUDY, lampAt, smooth } from "./story";
import { STUDYD, inWatermarkStudyHeld } from "./sets_layout";
import { Bat, TRS, flat, wallZ, wallX, uvPlane, curtain } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { stripeTex, wainTex, coffersTex, studyBoardsTex, rugTex, duskViewTex, pleatTex, rosetteTex, repT } from "./sets_udtex";
import { spinesTex } from "./sets_paint";
import { NOINK } from "../bridge/ink";

const H = STUDYD;
const W = (x: number, y: number, z: number) => new THREE.Vector3(STUDY[0] + x, STUDY[1] + y, STUDY[2] + z);
const DUSK_CEIL = new THREE.Color("#262a4a"), LAMP_CEIL = new THREE.Color("#6a4828");

export class StudyShell {
  root = new THREE.Group();
  private ceilM: THREE.MeshLambertMaterial;
  constructor() {
    const g = new THREE.Group(); g.position.set(...STUDY); this.root.add(g);
    const x0 = H.x0, x1 = H.x1, bz = H.backZ, fz = H.frontZ, ce = H.ceil, Lz = fz - bz, DADO = 0.95;
    // ---- materials ----
    const paperM = hm("udStPaper", { map: repT(stripeTex(), 1 / 0.64, 1 / 1.28), emissive: new THREE.Color("#0a1a12"), side: THREE.DoubleSide });
    const wainM = hm("udStWain", { map: repT(wainTex(), 1 / 0.8, 1 / 0.95), emissive: new THREE.Color("#1a0804"), side: THREE.DoubleSide });
    const floorM = hm("udStFloor", { map: studyBoardsTex() });
    const rugM = hm("udStRug", { map: rugTex() });
    this.ceilM = hm("udStCeil", { map: repT(coffersTex(), 1, 1), side: THREE.DoubleSide, emissive: DUSK_CEIL.clone() }) as THREE.MeshLambertMaterial;
    const creamM = hm("udStCream", { color: "#efe0c0", emissive: new THREE.Color("#2a2010") });
    const woodM = hm("udStWood", { color: "#5e2e16", emissive: new THREE.Color("#140602") });
    const woodLtM = hm("udStWoodLt", { color: "#7a4022", emissive: new THREE.Color("#1a0a04") });
    const sashM = hm("udStSash", { color: "#f2e6cc", emissive: new THREE.Color("#2a2418") });
    const curtM = hm("udStCurtain", { map: repT(pleatTex(), 1 / 0.5, 1), color: "#a8707a", vertexColors: true, emissive: new THREE.Color("#1a0408"), side: THREE.DoubleSide });
    const B = new Bat(), BS = new Bat();

    // ---------------- floor + rug ----------------
    B.add(flat(x0, bz, x1, fz, 0), floorM);
    // (under the chandelier + the tea table; its near edge behind z -0.45 and its right edge at x 0.35: after THE ROLL the watermark corner
    //  of C3study / C3adapt shows plain boards, not the rug's border)
    { const rg = flat(-1.75, -2.25, 0.35, -0.45, 0.004); const uv = rg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) + 1.75) / 2.1, (uv.getY(i) - 0.45) / 1.8);
      B.add(rg, rugM); }
    // ---------------- walls (the back wall with THE WINDOW hole) ----------------
    const wx0 = H.window[0] - H.windowW / 2, wx1 = H.window[0] + H.windowW / 2, wy0 = H.window[1] - H.windowH / 2, wy1 = H.window[1] + H.windowH / 2;
    B.add(wallZ(x0, x1, 0, DADO, bz), wainM);
    B.add(wallZ(x0, x1, DADO, ce, bz, [[wx0, wx1, wy0, wy1]]), paperM);
    for (const x of [x0, x1]) { B.add(wallX(x, bz, fz, 0, DADO), wainM); B.add(wallX(x, bz, fz, DADO, ce), paperM); }
    B.add(wallZ(x0, x1, 0, DADO, fz), wainM); B.add(wallZ(x0, x1, DADO, ce, fz), paperM);
    // ---------------- THE CEILING (coffers) + rosette + the AO band along the cornice ----------------
    { const cg = new THREE.PlaneGeometry(x1 - x0, Lz); cg.rotateX(Math.PI / 2);
      const uv = cg.getAttribute("uv") as THREE.BufferAttribute, p = cg.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) + (x1 - x0) / 2 + 0.2, p.getZ(i) + (bz + fz) / 2 + 0.3);
      B.add(cg, this.ceilM, TRS((x0 + x1) / 2, ce, (bz + fz) / 2)); }
    { const rg = new THREE.PlaneGeometry(0.9, 0.9); rg.rotateX(Math.PI / 2);
      B.add(rg, hm("udStRosette", { map: rosetteTex("#f4e6c8", "#d8a850", "S"), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, emissive: new THREE.Color("#3a2a14") }), TRS(H.chandelier[0], ce - 0.006, H.chandelier[2])); }
    // soft AO: a dark feathered band just inside the cornice (vertex alpha via a canvas-free gradient mesh)
    { const band = (len: number, mx: THREE.Matrix4) => {
        const gg = new THREE.PlaneGeometry(len, 0.42, 1, 2); gg.rotateX(Math.PI / 2);
        const p = gg.getAttribute("position") as THREE.BufferAttribute, col = new Float32Array(p.count * 4);
        for (let i = 0; i < p.count; i++) { const a = p.getZ(i) < -0.1 ? 0.32 : p.getZ(i) > 0.1 ? 0 : 0.12; col.set([0.12, 0.06, 0.04, a], i * 4); }
        gg.setAttribute("color", new THREE.BufferAttribute(col, 4));
        const m = new THREE.Mesh(gg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
        m.matrixAutoUpdate = false; m.matrix.copy(mx); m.renderOrder = 2; m.frustumCulled = false; m.layers.set(NOINK); g.add(m);
      };
      band(x1 - x0, TRS(0, ce - 0.01, bz + 0.21 + 0.16, 0));                 // the back edge (dark toward the wall)
      band(x1 - x0, TRS(0, ce - 0.01, fz - 0.37, Math.PI));
      band(Lz, TRS(x0 + 0.37, ce - 0.01, (bz + fz) / 2, Math.PI / 2));
      band(Lz, TRS(x1 - 0.37, ce - 0.01, (bz + fz) / 2, -Math.PI / 2)); }
    // ---------------- trims: cornice, picture rail, dado rail, skirting ----------------
    const run = (mat: THREE.Material, h: number, d: number, y: number, r = 0.02) => {
      B.rbox(mat, x1 - x0, h, d, r, TRS(0, y, bz + d / 2)); B.rbox(mat, x1 - x0, h, d, r, TRS(0, y, fz - d / 2));
      for (const x of [x0, x1]) B.rbox(mat, d, h, Lz, r, TRS(x + (x < 0 ? d / 2 : -d / 2), y, (bz + fz) / 2));
    };
    run(creamM, 0.2, 0.18, ce - 0.1, 0.06);           // the cornice
    run(creamM, 0.05, 0.06, ce - 0.26, 0.02);         // its lower bead
    run(woodLtM, 0.05, 0.04, 2.45, 0.015);            // the picture rail
    run(woodLtM, 0.07, 0.07, DADO, 0.025);            // the dado rail
    run(woodM, 0.16, 0.035, 0.08, 0.012);             // the skirting
    // ---------------- THE WINDOW: reveal, sash frame, sill, the dusk view, curtains + pelmet ----------------
    const rd = 0.2, vz = bz - rd;
    { const side = (w: number, h: number, mx: THREE.Matrix4) => B.add(new THREE.PlaneGeometry(w, h), creamM, mx);
      side(rd, wy1 - wy0, TRS(wx0, (wy0 + wy1) / 2, bz - rd / 2, Math.PI / 2)); side(rd, wy1 - wy0, TRS(wx1, (wy0 + wy1) / 2, bz - rd / 2, -Math.PI / 2));
      side(wx1 - wx0, rd, TRS(H.window[0], wy1, bz - rd / 2, 0, Math.PI / 2)); side(wx1 - wx0, rd, TRS(H.window[0], wy0, bz - rd / 2, 0, -Math.PI / 2));
      B.add(new THREE.PlaneGeometry(wx1 - wx0 + 0.02, wy1 - wy0 + 0.02), um("udStDusk", { map: duskViewTex(), fog: false, color: new THREE.Color(1.05, 1.0, 1.08) }), TRS(H.window[0], H.window[1], vz)); }
    const fzF = vz + 0.06;
    for (const x of [wx0 + 0.035, wx1 - 0.035]) BS.rbox(sashM, 0.07, wy1 - wy0, 0.07, 0.015, TRS(x, H.window[1], fzF));
    for (const y of [wy0 + 0.035, wy1 - 0.035, H.window[1] + 0.05]) BS.rbox(sashM, wx1 - wx0, 0.07, 0.07, 0.015, TRS(H.window[0], y, fzF));
    BS.rbox(sashM, 0.035, wy1 - wy0, 0.04, 0.01, TRS(H.window[0], H.window[1], fzF));
    for (const y of [H.window[1] + 0.05 + (wy1 - H.window[1]) / 2, wy0 + (H.window[1] - wy0) / 2]) BS.rbox(sashM, wx1 - wx0, 0.03, 0.04, 0.01, TRS(H.window[0], y, fzF));
    BS.rbox(creamM, wx1 - wx0 + 0.24, 0.06, 0.3, 0.02, TRS(H.window[0], wy0 - 0.02, bz + 0.03));              // the sill
    BS.rbox(creamM, wx1 - wx0 + 0.2, 0.08, 0.05, 0.02, TRS(H.window[0], wy1 + 0.04, bz + 0.025));               // the head moulding
    for (const s of [-1, 1]) {
      const xa = s < 0 ? wx0 - 0.42 : wx1 - 0.02, xb = s < 0 ? wx0 + 0.02 : wx1 + 0.42;
      B.add(curtain(xa, xb, DADO - 0.1, wy1 + 0.22, bz + 0.1, 0.035, 22, s * 2.3 + 1), curtM);
    }
    BS.rbox(curtM, wx1 - wx0 + 0.98, 0.24, 0.12, 0.03, TRS(H.window[0], wy1 + 0.33, bz + 0.12));                // the pelmet
    BS.rbox(hm("udStGoldEdge", { color: "#d8a850", emissive: new THREE.Color("#2a1a06") }), wx1 - wx0 + 0.98, 0.035, 0.13, 0.01, TRS(H.window[0], wy1 + 0.22, bz + 0.12));
    // ---------------- THE BOOKSHELVES (SHELF_C) ----------------
    { const sx0 = H.shelf[0] - H.shelfW / 2, sx1 = H.shelf[0] + H.shelfW / 2, sh = H.shelfH, d = 0.4, zb = bz, zf = bz + d;
      B.add(new THREE.PlaneGeometry(sx1 - sx0, sh), woodM, TRS(H.shelf[0], sh / 2, zb + 0.012));
      for (const x of [sx0 + 0.035, H.shelf[0], sx1 - 0.035]) BS.rbox(woodLtM, 0.07, sh, d, 0.015, TRS(x, sh / 2, (zb + zf) / 2));
      const levels = [0.1, 0.66, 1.22, 1.78, 2.34];
      for (const y of levels) BS.rbox(woodLtM, sx1 - sx0, 0.05, d, 0.012, TRS(H.shelf[0], y, (zb + zf) / 2));
      BS.rbox(woodLtM, sx1 - sx0 + 0.12, 0.12, d + 0.08, 0.03, TRS(H.shelf[0], sh + 0.02, (zb + zf) / 2 + 0.02));   // the top cornice
      BS.rbox(woodM, sx1 - sx0, 0.1, d, 0.012, TRS(H.shelf[0], 0.05, (zb + zf) / 2));                             // the plinth
      // the cupboard base (two panelled doors + brass knobs)
      for (const s of [-1, 1]) {
        const cx = H.shelf[0] + s * (sx1 - sx0) / 4;
        BS.rbox(woodLtM, (sx1 - sx0) / 2 - 0.1, 0.48, 0.03, 0.012, TRS(cx, 0.385, zf - 0.02));
        BS.rbox(woodM, (sx1 - sx0) / 2 - 0.24, 0.34, 0.02, 0.01, TRS(cx, 0.385, zf - 0.002));
        BS.sph(hm("udStBrass", { color: "#d8a83a", emissive: new THREE.Color("#3a2a08") }), TRS(H.shelf[0] + s * 0.07, 0.42, zf + 0.01, 0, 0, 0, 0.022), 10);
      }
      // the books: one spine strip per bay + shelf (spinesTex: 1 m x 0.34 m; never in the watermark corner)
      let seed = 3;
      for (const [ya, yb] of [[0.685, 1.22], [1.245, 1.78], [1.805, 2.34]]) for (const bx of [-1, 1]) {
        const w = (sx1 - sx0) / 2 - 0.08, cx = H.shelf[0] + bx * ((sx1 - sx0) / 4), hgt = Math.min(0.46, yb - ya - 0.02);
        if (inWatermarkStudyHeld(W(cx, ya + hgt / 2, zb + 0.24), Math.max(w, hgt) / 2)) { seed++; continue; }
        const tex = spinesTex(seed++);
        const pg = uvPlane(w, hgt, 0, Math.min(1, w / 1.0)); pg.translate(0, hgt / 2, 0);
        B.add(pg, hm("udStBooks" + seed, { map: tex, emissive: new THREE.Color("#120804") }), TRS(cx, ya, zb + 0.26));
      }
    }
    B.build(g, false);
    BS.build(g, true);
  }
  update(_id: number, t: number, f: number) {
    // THE CHANDELIER lights the ceiling (it becomes "the floor" after THE ROLL): a cool dim dusk -> the warm whoomph ON 249 (lampAt.flare,
    // the overshoot at 251 included), steady from 257
    const L = lampAt(3, t), k = Math.max(0, Math.min(1.25, (L.flare - 0.15) / 0.85)) * smooth((f - 248) / 2);
    this.ceilM.emissive.copy(DUSK_CEIL).lerp(LAMP_CEIL, k);
  }
}
