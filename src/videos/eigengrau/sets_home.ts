// OWNER: agent a (sets). THE BEDROOM (local to HOME, sets_layout HOMED; shots 1 + 3 "dusk" (THE HOOK, TRY IT + THE PAUSE), 5 "dusk" ->
// "sun" 747-763 (THE TURN), 6 "sun" (THE SHIRT), 7 "meme" (THE PEAK), 8 "dusk" (FOLLOW + THE LOOP: frame 1167 must flow into frame 0)).
//   A cosy CLOSED kid's bedroom (the walls, the ceiling + the subfloor all cast into the world sun's shadow map, so the ONLY sunlight is
//   what comes through THE WINDOW): honey floorboards, a round rag rug, soft periwinkle star wallpaper (low contrast: calm behind faces
//   and in the watermark corner), white skirting + cornice, THE WINDOW on the back wall screen-left (a white frame + a cross of glazing
//   bars: they print into the shaft, a deep sill with a pot plant + a toy duck) with the evening garden + THE LOW SUN beyond the glass
//   (MeshBasic, SHARP), THE BLACKOUT CURTAINS (heavy navy velvet, live-pleated geometry rebuilt from curtainAt every frame: the inner edges
//   EXACTLY at edgeL / edgeR at mid-height, z wall + 0.14: shut = a thin GOLD SLIT between them; yanked open 745-754 bunching into deep
//   folds at the window's sides + a damped hem swing; they CAST the sun's shadow, so THE TURN's shaft is born by the yank itself), the rail
//   (BELOW the watermark band in every framing) + rings. Screen-right behind BEAN: the NIGHTSTAND + ONE warm LAMP (a glowing fabric shade:
//   the only warm light at dusk; lightfx pools it), the BED (a striped duvet, a pillow, a plush star), a toy shelf with a rocket + books +
//   a ball (right side, never top-left), the STAR MOBILE over the bed. Floor toys left: a toy chest, a ball, blocks.
//   BACKGROUND GAGS (pure functions of loopF(f), periods dividing 1168): the curtain hem sways in the slit's draught (146), the star
//   mobile turns (292) with each piece bobbing (146), the lamp's MOTH circles the shade (73) flapping (8).
//   Keep HOMED's camera space EMPTY. Faces never black / orange (characters are cards: they receive no sun shadows).
import * as THREE from "three";
import { HOME, EG_PAL, curtainAt, loopF } from "./story";
import { HOMED } from "./sets_layout";
import { Bat, TRS, V3 } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { untone } from "../bridge/shade";
import { wallTex, floorTex, rugTex, duvetTex, outTex, OUT_BD, mobTex, booksTex, mothTex } from "./sets_egtex";

const TAU = Math.PI * 2, INK = "#241726";
const D = HOMED, WZ = D.wallZ, WX = D.win[0], WY = D.win[1], HW = D.winW / 2, HH = D.winH / 2;
const RX0 = -2.3, RX1 = 2.2, CEIL = 3.3, FRONT = 4.6, WT = 0.12;
/** the curtains: top (under the rail), bottom (just above the nightstand top), z of the inner edges (curtainAt), grid, folds */
const CUR = { top: WY + HH + 0.2, bot: 0.53, z: WZ + 0.14, nx: 40, ny: 16, folds: 8 };
const RAIL_Y = CUR.top + 0.05;
const BED = { x0: D.bed[0] - 0.36, x1: D.bed[0] + 0.36, z0: WZ, z1: WZ + 1.42, top: 0.44 };
const NS = { x0: D.lamp[0] - 0.16, x1: D.lamp[0] + 0.15, z0: WZ + 0.02, z1: WZ + 0.38, top: 0.5 };
const MOB = { x: D.bed[0] + 0.05, y: 2.35, z: WZ + 0.75 };
const MOTH = { r: 0.17, y: D.lamp[1] + 0.22 };

type Curtain = { mesh: THREE.Mesh; s: number; rings: THREE.Mesh[] };
export class HomeShell {
  root = new THREE.Group();
  private cur: Curtain[] = [];
  private slit!: THREE.Mesh;
  private mobile = new THREE.Group(); private mobPieces: THREE.Object3D[] = [];
  private moth = new THREE.Group(); private wings: THREE.Mesh[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...HOME);
    const near = new Bat(), nc = new Bat();
    const plain = hm("egPlainV", { vertexColors: true }), gloss = hp("egGlossV", { vertexColors: true, shininess: 50, specular: "#fff4e8" });
    const addM = (g: THREE.BufferGeometry, m: THREE.Material, cast = true) => { const ms = new THREE.Mesh(g, m); ms.castShadow = cast; ms.receiveShadow = true; R.add(ms); return ms; };
    const V2 = (x: number, y: number) => new THREE.Vector2(x, y);
    // ================================================== THE ROOM: the floor, the back wall (round the window hole), side walls, ceiling
    {
      const fg = new THREE.PlaneGeometry(RX1 - RX0, FRONT - WZ).rotateX(-Math.PI / 2).translate((RX0 + RX1) / 2, 0, (WZ + FRONT) / 2);
      const fp = fg.getAttribute("position") as THREE.BufferAttribute, fuv = fg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < fp.count; i++) fuv.setXY(i, fp.getX(i) / 2, -fp.getZ(i) / 2);
      addM(fg, hm("egFloor", { map: rep2(floorTex()) }), false);
      near.box(plain, RX0 - 0.2, -0.25, WZ - 0.2, RX1 + 0.2, -0.002, FRONT + 0.2, "#7a5030");                   // the subfloor (casts)
      const wm = hm("egWall", { map: rep2(wallTex()) });
      const sh = new THREE.Shape([V2(RX0, 0), V2(RX1, 0), V2(RX1, CEIL), V2(RX0, CEIL)]);
      sh.holes.push(new THREE.Path([V2(WX - HW, WY - HH), V2(WX - HW, WY + HH), V2(WX + HW, WY + HH), V2(WX + HW, WY - HH)]));
      addM(new THREE.ShapeGeometry(sh).translate(0, 0, WZ), wm, false);
      // the wall's body (casts: only the hole lets the sun in)
      near.box(plain, RX0, 0, WZ - WT, RX1, WY - HH, WZ - 0.005, "#a9b8e2"); near.box(plain, RX0, WY + HH, WZ - WT, RX1, CEIL, WZ - 0.005, "#a9b8e2");
      near.box(plain, RX0, WY - HH, WZ - WT, WX - HW, WY + HH, WZ - 0.005, "#a9b8e2"); near.box(plain, WX + HW, WY - HH, WZ - WT, RX1, WY + HH, WZ - 0.005, "#a9b8e2");
      for (const [x, s] of [[RX0, 1], [RX1, -1]] as [number, number][]) {
        const g = new THREE.PlaneGeometry(FRONT - WZ, CEIL).rotateY((s * Math.PI) / 2).translate(x, CEIL / 2, (WZ + FRONT) / 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) uv.setXY(i, p.getZ(i), p.getY(i));
        addM(g, wm, false); near.box(plain, x - (s > 0 ? WT : 0), 0, WZ - WT, x + (s > 0 ? 0 : WT), CEIL, FRONT, "#a9b8e2");
        near.box(plain, x - (s < 0 ? 0.025 : 0), 0, WZ, x + (s > 0 ? 0.025 : 0), 0.12, FRONT, "#fff8ee");             // side skirting
      }
      near.box(plain, RX0 - WT, CEIL, WZ - WT, RX1 + WT, CEIL + 0.12, FRONT, "#eef0fa");                                 // the ceiling
      near.box(plain, RX0, CEIL - 0.09, WZ, RX1, CEIL, WZ + 0.07, "#fff8ee");                                              // the cornice
      near.box(plain, RX0, 0, WZ, RX1, 0.12, WZ + 0.025, "#fff8ee");                                                       // the skirting
      addM(new THREE.CircleGeometry(0.88, 72).rotateX(-Math.PI / 2).translate(0.02, 0.006, -0.32), hm("egRug", { map: rugTex() }), false);
    }
    // ================================================== THE WINDOW: a white frame, a glazing cross, a deep sill (+ a plant + a duck), the garden
    {
      const wh = "#fffaf2", fw = 0.07;
      near.box(plain, WX - HW - fw, WY - HH - fw, WZ, WX + HW + fw, WY - HH, WZ + 0.05, wh); near.box(plain, WX - HW - fw, WY + HH, WZ, WX + HW + fw, WY + HH + fw, WZ + 0.05, wh);
      near.box(plain, WX - HW - fw, WY - HH, WZ, WX - HW, WY + HH, WZ + 0.05, wh); near.box(plain, WX + HW, WY - HH, WZ, WX + HW + fw, WY + HH, WZ + 0.05, wh);
      near.box(plain, WX - 0.022, WY - HH, WZ - 0.07, WX + 0.022, WY + HH, WZ - 0.03, wh); near.box(plain, WX - HW, WY + 0.12 - 0.022, WZ - 0.07, WX + HW, WY + 0.12 + 0.022, WZ - 0.03, wh);
      near.box(plain, WX - HW - 0.12, WY - HH - 0.06, WZ - WT, WX + HW + 0.12, WY - HH, WZ + 0.1, wh);                   // the sill
      nc.lathe(plain, [[0, 0], [0.06, 0], [0.075, 0.1], [0, 0.1]], TRS(WX - 0.4, WY - HH, WZ - 0.02), 16, "#e8805a");     // a pot plant
      for (let k = 0; k < 6; k++) nc.sph(plain, TRS(WX - 0.4 + 0.05 * Math.cos(k), WY - HH + 0.16 + 0.03 * (k % 3), WZ - 0.02 + 0.04 * Math.sin(k * 2), 0, 0, 0, [0.05, 0.07, 0.05]), 8, "#6ab860");
      nc.sph(gloss, TRS(WX + 0.38, WY - HH + 0.05, WZ - 0.02, 0, 0, 0, [0.07, 0.05, 0.05]), 12, "#ffd23a"); nc.sph(gloss, TRS(WX + 0.42, WY - HH + 0.12, WZ - 0.02, 0, 0, 0, 0.035), 10, "#ffd23a");
      nc.sph(plain, TRS(WX + 0.455, WY - HH + 0.115, WZ - 0.02, 0, 0, 0, [0.02, 0.01, 0.015]), 8, "#ff8a2a");
      const B = OUT_BD, out = new THREE.Mesh(new THREE.PlaneGeometry(B.x1 - B.x0, B.y1 - B.y0), new THREE.MeshBasicMaterial({ map: outTex(), fog: false }));
      out.position.set((B.x0 + B.x1) / 2, (B.y0 + B.y1) / 2, WZ - 3.0); R.add(out);
      // THE SLIT (while shut): a thin hot line of sunset glow in the curtains' gap (fades as they open)
      const sm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.7, 1.2, 0.55), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      this.slit = new THREE.Mesh(new THREE.PlaneGeometry(0.05, D.winH + 0.08), sm); this.slit.position.set(WX, WY, WZ + 0.09); this.slit.layers.set(NOINK); this.slit.renderOrder = 4; R.add(this.slit);
    }
    // ================================================== THE BLACKOUT CURTAINS (live geometry) + the rail + rings
    {
      const rx0 = WX - HW - 0.42, rx1 = WX + HW + 0.36;
      nc.rod(gloss, V3(rx0, RAIL_Y, CUR.z), V3(rx1, RAIL_Y, CUR.z), 0.018, 10, "#c89a50");
      for (const x of [rx0, rx1]) nc.sph(gloss, TRS(x, RAIL_Y, CUR.z, 0, 0, 0, 0.035), 12, "#c89a50");
      for (const x of [rx0 + 0.06, rx1 - 0.06]) near.box(plain, x - 0.015, RAIL_Y - 0.02, WZ, x + 0.015, RAIL_Y + 0.02, CUR.z, "#c89a50");
      const vm = hp("egCurtain", { vertexColors: true, shininess: 14, specular: "#3a4a88", side: THREE.DoubleSide }); vm.shadowSide = THREE.DoubleSide;
      const ringM = hp("egRing", { color: "#d8aa58", shininess: 60 });
      for (const s of [-1, 1]) {
        const g = new THREE.BufferGeometry(), n = (CUR.nx + 1) * (CUR.ny + 1), idx: number[] = [], col: number[] = [], c = new THREE.Color(), a = new THREE.Color(EG_PAL.curtain), b = new THREE.Color(EG_PAL.curtainDk), hem = new THREE.Color("#c8a050");
        for (let i = 0; i <= CUR.nx; i++) for (let j = 0; j <= CUR.ny; j++) {
          const u = i / CUR.nx, k = 0.5 + 0.5 * Math.cos(u * Math.PI * 2 * CUR.folds); c.copy(b).lerp(a, 0.2 + 0.8 * k);
          if (i === 0) c.lerp(new THREE.Color("#5a6ab8"), 0.35);                    // a lit selvedge on the inner edge (reads against the slit)
          if (j === CUR.ny) c.lerp(hem, 0.55);                                      // a gold hem band
          col.push(c.r, c.g, c.b);
        }
        for (let i = 0; i < CUR.nx; i++) for (let j = 0; j < CUR.ny; j++) { const p = i * (CUR.ny + 1) + j, q = p + CUR.ny + 1; idx.push(p, q, p + 1, p + 1, q, q + 1); }
        g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx);
        const mesh = new THREE.Mesh(g, vm); mesh.castShadow = true; mesh.receiveShadow = true; mesh.frustumCulled = false; R.add(mesh);
        const rings: THREE.Mesh[] = []; for (let k = 0; k < 7; k++) { const rm = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.007, 6, 14), ringM); rm.castShadow = true; R.add(rm); rings.push(rm); }
        this.cur.push({ mesh, s, rings });
      }
    }
    // ================================================== THE NIGHTSTAND + THE LAMP (ONE warm light: a glowing fabric shade)
    {
      near.box(plain, NS.x0, 0.04, NS.z0, NS.x1, NS.top - 0.03, NS.z1, "#d8a070"); near.box(plain, NS.x0 - 0.015, NS.top - 0.03, NS.z0, NS.x1 + 0.015, NS.top, NS.z1 + 0.015, "#c88a5a");
      for (const [y0, y1] of [[0.08, 0.22], [0.25, 0.44]]) { near.box(plain, NS.x0 + 0.025, y0, NS.z1, NS.x1 - 0.025, y1, NS.z1 + 0.012, "#ffd0a8"); nc.sph(gloss, TRS((NS.x0 + NS.x1) / 2, (y0 + y1) / 2, NS.z1 + 0.025, 0, 0, 0, 0.016), 8, "#fff4e0"); }
      for (const x of [NS.x0 + 0.02, NS.x1 - 0.02]) near.box(plain, x - 0.015, 0, NS.z1 - 0.03, x + 0.015, 0.05, NS.z1 - 0.005, "#a86a40");
      const [lx, , lz] = D.lamp;
      nc.lathe(gloss, [[0, 0], [0.075, 0], [0.085, 0.04], [0.06, 0.11], [0.025, 0.15], [0.016, 0.2], [0, 0.2]], TRS(lx, NS.top, lz), 24, "#8ad8c0");   // a mint ceramic base
      const shade = new THREE.Mesh(new THREE.LatheGeometry([V2(0.135, 0), V2(0.128, 0.04), V2(0.1, 0.2), V2(0.095, 0.205)], 32), new THREE.MeshBasicMaterial({ color: untone("#ffcf8a"), side: THREE.DoubleSide, fog: false }));
      shade.position.set(lx, NS.top + 0.16, lz); R.add(shade);
      nc.torus(plain, 0.135, 0.006, TRS(lx, NS.top + 0.16, lz, 0, Math.PI / 2), "#e8905a"); nc.torus(plain, 0.096, 0.006, TRS(lx, NS.top + 0.363, lz, 0, Math.PI / 2), "#e8905a");
      // a little round alarm clock (no numbers)
      nc.cyl(gloss, 0.045, 0.045, 0.03, 16, TRS(NS.x0 + 0.06, NS.top + 0.05, NS.z1 - 0.06, 0, Math.PI / 2), "#ff7a7a");
      nc.cyl(plain, 0.036, 0.036, 0.032, 16, TRS(NS.x0 + 0.06, NS.top + 0.05, NS.z1 - 0.055, 0, Math.PI / 2), "#fff8ec");
    }
    // ================================================== THE BED (screen-right against the back wall): frame, headboard, mattress, duvet, pillow, plush star
    {
      const wood = "#c8945a";
      near.box(plain, BED.x0, 0.12, BED.z0 + 0.04, BED.x1, 0.26, BED.z1, wood);
      for (const [x, z] of [[BED.x0 + 0.03, BED.z1 - 0.03], [BED.x1 - 0.03, BED.z1 - 0.03]]) near.box(plain, x - 0.03, 0, z - 0.03, x + 0.03, 0.12, z + 0.03, wood);
      const hb = new THREE.Shape([V2(BED.x0, 0), V2(BED.x1, 0), V2(BED.x1, 0.72)]); hb.absarc((BED.x0 + BED.x1) / 2, 0.72, (BED.x1 - BED.x0) / 2, 0, Math.PI, false); hb.lineTo(BED.x0, 0);
      near.add(new THREE.ExtrudeGeometry(hb, { depth: 0.05, bevelEnabled: false }), plain, TRS(0, 0, WZ + 0.005), "#e8b07a");
      near.box(plain, BED.x0 - 0.02, 0, BED.z1 - 0.05, BED.x1 + 0.02, 0.42, BED.z1, wood);                                  // the low footboard
      nc.rbox(hm("egMattress", { color: "#fff8f0" }), BED.x1 - BED.x0 - 0.04, 0.14, BED.z1 - BED.z0 - 0.12, 0.04, TRS((BED.x0 + BED.x1) / 2, 0.33, (BED.z0 + BED.z1) / 2), "#fff8f0");
      const dv = new THREE.Mesh(new THREE.BoxGeometry(BED.x1 - BED.x0 + 0.06, 0.07, 0.95).translate((BED.x0 + BED.x1) / 2, BED.top + 0.005, BED.z1 - 0.53), hm("egDuvet", { map: duvetTex() }));
      dv.castShadow = dv.receiveShadow = true; R.add(dv);
      nc.rbox(hm("egPillow", { color: "#fff0f4" }), 0.46, 0.1, 0.26, 0.045, TRS((BED.x0 + BED.x1) / 2, BED.top + 0.03, BED.z0 + 0.2, 0, 0.12), "#fff0f4");
      nc.sph(plain, TRS(BED.x0 + 0.18, BED.top + 0.08, BED.z0 + 0.42, 0.3, 0, 0, [0.09, 0.09, 0.045]), 14, "#ffd84a");      // a plush round toy
      nc.sph(plain, TRS(BED.x0 + 0.155, BED.top + 0.095, BED.z0 + 0.46, 0, 0, 0, 0.011), 8, INK); nc.sph(plain, TRS(BED.x0 + 0.205, BED.top + 0.095, BED.z0 + 0.465, 0, 0, 0, 0.011), 8, INK);
    }
    // ================================================== THE TOY SHELF (right of the bed, on the back wall): books, a toy rocket, a ball
    {
      const sx0 = 1.56, sx1 = 2.14, sy = 1.48;
      near.box(plain, sx0, sy - 0.04, WZ, sx1, sy, WZ + 0.24, "#e8c8a0");
      for (const x of [sx0 + 0.05, sx1 - 0.05]) near.box(plain, x - 0.012, sy - 0.18, WZ, x + 0.012, sy - 0.04, WZ + 0.18, "#d8b088");
      const side = hm("egBookSide", { color: "#e8e0d0" });
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.2, 0.16).translate(sx0 + 0.16, sy + 0.1, WZ + 0.11), [side, side, side, side, hm("egBooks", { map: booksTex() }), side]);
      bk.castShadow = bk.receiveShadow = true; R.add(bk);
      const rx = sx1 - 0.17, rz = WZ + 0.12;
      nc.cyl(gloss, 0.045, 0.05, 0.2, 16, TRS(rx, sy + 0.14, rz), "#f8f4ec"); nc.cyl(gloss, 0.0, 0.045, 0.1, 16, TRS(rx, sy + 0.29, rz), "#ff5a4a");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; nc.box(gloss, -0.006, 0, 0, 0.006, 0.08, 0.06, "#ff5a4a", TRS(rx + 0.045 * Math.cos(a), sy + 0.04, rz + 0.045 * Math.sin(a), -a + Math.PI / 2)); }
      nc.cyl(gloss, 0.018, 0.018, 0.01, 12, TRS(rx, sy + 0.17, rz + 0.047, 0, Math.PI / 2), "#7ac8ff");
      nc.sph(gloss, TRS(sx0 + 0.36, sy + 0.06, WZ + 0.12, 0, 0, 0, 0.06), 16, "#7ab8f0"); nc.torus(plain, 0.06, 0.007, TRS(sx0 + 0.36, sy + 0.06, WZ + 0.12, 0.3, 0.4), "#ffffff");
    }
    // ================================================== FLOOR TOYS (left, clear of BEAN's walk BEANW_L -> BEAN_L): a toy chest, a ball, a block tower
    {
      const tx0 = -2.18, tx1 = -1.62, tz0 = WZ + 0.05, tz1 = WZ + 0.45;
      near.box(plain, tx0, 0, tz0, tx1, 0.36, tz1, "#7ab8e8"); near.box(plain, tx0 - 0.015, 0.36, tz0 - 0.015, tx1 + 0.015, 0.41, tz1 + 0.015, "#5a98d0");
      near.box(plain, tx0 + 0.06, 0.12, tz1, tx1 - 0.06, 0.24, tz1 + 0.012, "#ffe08a");
      nc.sph(gloss, TRS(-1.32, 0.1, -0.55, 0, 0, 0, 0.1), 20, "#ff6a6a"); nc.torus(plain, 0.1, 0.009, TRS(-1.32, 0.1, -0.55, 0.4, 0.9), "#ffffff");
      [["#ff7a6a", 0], ["#7ab8f0", 1], ["#ffd23a", 2]].forEach(([c, k]) => nc.rbox(plain, 0.1, 0.1, 0.1, 0.014, TRS(-1.62, 0.05 + 0.1 * (k as number), -1.05, 0.3 * (k as number)), c as string));
    }
    // ================================================== THE STAR MOBILE (over the bed: a hoop on a string from the ceiling, four felt pieces)
    {
      nc.rod(plain, V3(MOB.x, CEIL, MOB.z), V3(MOB.x, MOB.y + 0.02, MOB.z), 0.004, 4, "#8a7a6a");
      this.mobile.position.set(MOB.x, MOB.y, MOB.z); R.add(this.mobile);
      this.mobile.add(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.008, 6, 40).rotateX(Math.PI / 2), hp("egMobArm", { color: "#f8f2e8" })));
      for (let k = 0; k < 4; k++) {
        const a = (k * TAU) / 4, L = 0.16 + 0.07 * (k % 2), piv = new THREE.Group(); piv.position.set(0.2 * Math.cos(a), 0, 0.2 * Math.sin(a)); this.mobile.add(piv);
        piv.add(new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, L, 4).translate(0, -L / 2, 0), hm("egString", { color: "#8a7a6a" })));
        const pc = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), hm("egMobP" + k, { map: mobTex(k), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide })); pc.position.y = -L - 0.08; pc.castShadow = true; piv.add(pc);
        this.mobPieces.push(piv);
      }
    }
    // ================================================== THE MOTH (circles the lamp shade, period 73; flaps, period 8)
    {
      const mm = hm("egMoth", { map: mothTex(), transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
      for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.05, 0.05).translate(0.025, 0, 0), mm); w.scale.x = s; const pv = new THREE.Group(); pv.add(w); this.moth.add(pv); this.wings.push(w); }
      this.moth.add(new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.026, 4, 8).rotateX(Math.PI / 2), hm("egMothB", { color: "#a88a6a" })));
      R.add(this.moth);
    }
    near.build(R, true); nc.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    // THE CURTAINS: rebuilt from curtainAt (inner edges exact at mid-height), bunching + a damped hem swing after the yank; while shut a
    // gentle draught sway of the hem (period 146: THE LOOP)
    const C = curtainAt(id, t), o = C.open, ex = [C.edgeL[0] - HOME[0], C.edgeR[0] - HOME[0]], ymid = C.edgeL[1] - HOME[1];
    const F = loopF(f), df = f - 745, yank = (id === 5 || id === 6) && df > 0 ? 0.1 * Math.sin(df * 0.45) * Math.exp(-df / 12) : 0;
    const draught = 0.012 * Math.sin((TAU * F) / 146) * Math.max(0, 1 - o);
    const A = 0.024 + 0.05 * Math.min(1, Math.max(0, o));
    for (const cu of this.cur) {
      // (the right curtain bunches a touch narrower: it clears the lamp shade on the nightstand)
      const s = cu.s, w = s < 0 ? Math.max(0.2, 0.86 - 0.58 * o) : Math.max(0.17, 0.86 - 0.63 * o), e = ex[s < 0 ? 0 : 1], P = cu.mesh.geometry.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i <= CUR.nx; i++) for (let j = 0; j <= CUR.ny; j++) {
        const u = i / CUR.nx, v = j / CUR.ny, y = CUR.top - (CUR.top - CUR.bot) * v, below = Math.max(0, (ymid - y) / (ymid - CUR.bot));
        const sway = s * (yank + draught * (s < 0 ? 1 : 0.8)) * below * below * (1 - 0.6 * u);
        const x = e + s * u * w + sway + s * 0.025 * below * u, z = CUR.z + A * Math.sin(u * Math.PI * CUR.folds) * (0.85 + 0.15 * v) - 0.012 * u;
        P.setXYZ(i * (CUR.ny + 1) + j, x, y, z);
      }
      P.needsUpdate = true; cu.mesh.geometry.computeVertexNormals(); cu.mesh.geometry.computeBoundingSphere();
      cu.rings.forEach((rm, k) => rm.position.set(e + s * (k / 6) * w, RAIL_Y, CUR.z));
    }
    // the slit glows only while shut, fading over the yank (never a pop)
    const so = Math.max(0, 1 - o / 0.35); this.slit.visible = so > 0.001; (this.slit.material as THREE.MeshBasicMaterial).opacity = 0.9 * so;
    // the mobile turns (292) with each piece bobbing (146); the moth circles the lamp (73) flapping (8)
    this.mobile.rotation.y = (TAU * F) / 292;
    this.mobPieces.forEach((p, k) => { p.position.y = 0.012 * Math.sin((TAU * F) / 146 + k * 1.6); p.rotation.y = 0.35 * Math.sin((TAU * F) / 146 + k); });
    const a = (TAU * F) / 73, [lx, , lz] = D.lamp;
    this.moth.position.set(lx + MOTH.r * Math.cos(a), MOTH.y + 0.04 * Math.sin(2 * a), lz + MOTH.r * 0.8 * Math.sin(a));
    this.moth.rotation.set(0.5, -a, 0);
    const flap = Math.sin((TAU * F) / 8) * 0.9;
    this.wings[0].parent!.rotation.y = flap; this.wings[1].parent!.rotation.y = -flap;
  }
}
