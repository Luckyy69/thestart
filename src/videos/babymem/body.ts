// OWNER: agent b (interior / props + overlays). The GAG MACHINES of "Baby Memory", pure functions of (id, t) keyed off story ageSignAt /
// toyAt / memFlight / memAt / overflowAt / libAt / cellPop / cellsAt / slotItem / shelfAt / blankAt / centerAt / wipeAt. BUILT (agent b).
//   MEMORY LANE (shot 2): THE AGE SIGNPOSTS: four honey-wood posts (into the ground) with cream boards hanging on them ("AGE 0".."AGE 3",
//     bold ink capitals, nails), a tiny loose-board sway on AGE 0-2 (AGE 3 is nailed STILL: settled on 204-210), a polaroid pinned to each
//     post (AGE 0-2 fogged + blank, AGE 3 the birthday cake).
//   THE NURSERY (shot 3): THE PLAYMAT (a scalloped sky-blue star mat), THE BLOCK TOWER (3 -> 5 chunky blocks dropping in with a squash: star /
//     dot motifs, no letters), THE RUBBER DUCK (squash + hop ON 258), THE MEMORIES CABINET (three drawers with cup handles; the top drawer
//     slides out, SLAMS shut ON 272 (the impact squash starts AFTER the key frame so the board is still ON 272), every drawer pops open ON
//     297, a rocking wobble about its bottom edges), THE "MEMORIES" BOARD on two posts on its top (bounces on the landings, still ON 272),
//     polaroid tops peeking out of the open drawers (memAt.fill / overflow), THE FLYING POLAROIDS (camera-facing cards, a soft white flash
//     + a warm glow, into the slot), THE OVERFLOW CASCADE (24 cards fountaining out, landing FLAT round the cabinet, staying as a pile).
//   THE MEMORY LIBRARY (shot 4): THE SHELF ITEMS (48 cards: candy folders + standing polaroids; the jiggle; THE REWIRE slide with every item
//     CLIPPED at its unit's inner sides (a wrap-round twin slides in at the other end); THE WIPE: the middle unit's items swept white /
//     cream by a clean squeegee edge that follows the bot's blade row by row, the side units fading softly), THE NEW BRAIN CELLS (64
//     camera-facing glowing stars / sprout stars popping in with an overshoot + a soft FILLED glow puff, twinkling; kept above the workers'
//     heads (y >= CELL_Y0) and under the plate; they drift aside off the middle unit 510-524 so the rewire + the wipe read), THE WORK-LAMPS
//     (slate tripods, caged yellow heads aimed at the shelves, the lens dark until the CLUNK ON 371 + one dip 372), THE "UNDER
//     CONSTRUCTION" sign (a sawhorse with two A-frame legs, hazard stripes, a row of bulbs lighting 373-377 + a slow chase), THE MOON
//     NIGHT-LIGHT (a butter crescent with a sleepy face on a round side table), THE "MEMORY CENTER" PLATE (two lines, on two brass wall
//     brackets, a rim of bulbs + glowing letters 539-544, SETTLED ON 545, sparkles round its corners).
// LAYOUT CHANGES vs story (body-local; TELL THE LEAD): every label is sized so its CAP HEIGHT is >= 6 % of the frame height at a sensible
// camera distance, which needs bigger boards than the story placeholders:
//   - AGE boards AGE_BW x AGE_BH (0.8 x 0.34, was 0.66 x 0.3; caps 0.21 m), centre unchanged (AGE_BOARD_Y), 0.08 in front of the post.
//   - "MEMORIES" board MB_W x MB_H (1.36 x 0.44, was 0.82 x 0.26; caps 0.25 m), centre MEM_BOARD_C.
//   - "UNDER|CONSTRUCTION" board UCB_W x UCB_H (1.7 x 0.84, was 1.3 x 0.42; caps 0.22 m per line) at UCB_Y 1.22, turned UC_YAW toward the
//     C4lib lens.
//   - "MEMORY|CENTER" plate CP_C / CP_W x CP_H (2.0 x 1.0, two lines, caps 0.27 m: WIDER + TALLER than 1.9 x 0.42), hung 0.5 m in front of
//     the back wall (z LB_BACK_Z + 0.5, just in front of the shelf front) on brass brackets; bottom 2.8, top 3.8.
//   - shelf items stand INSIDE the shelf at ITEM_Z (SHELF_Z - 0.12), on the boards (slotBodyAt gives their live centre).
// Rules: nothing pops on one frame; text spelled exactly; nothing in the watermark corner; nothing over faces; nothing stick- or knob-shaped
// near anyone's belly / hips (the tripods + the sign legs stand alone); no levers; NO pipes / hoses / tubes / cables anywhere.
import * as THREE from "three";
import {
  SHOTS, GARDEN, LANE, NURSERY, LIBRARY, V3, Place, BM_PAL, FPS, AGE_SIGNS, AGE_TEXT, AGE_BOARD_Y, AGE_PHOTO_Y,
  MAT_C, MAT_R, BLOCKS_C, DUCK_C, CABINET_C, CAB_W, CAB_H, CAB_D, CAB_DRAWERS, MEM_BOARD_C, MEM_FLIGHTS, OVER_N, OVER_F0, OVER_DT,
  SHELF_X, SHELF_W, SHELF_Z, SHELF_ROWS, SHELF_SLOTS, SHELF_Y0, SHELF_ROW_H, LB_BACK_Z, WIPE_ROWS,
  WORKLAMPS, WORKLAMP_Y, WORKLAMP_AIM, UC_C, NIGHTLIGHT_C, CELL_N,
  ageSignAt, toyAt, memFlight, memAt, overflowAt, libAt, cellPop, slotItem, shelfAt, blankAt, centerAt, wipeAt, slotPt, k1, wob, clamp01, hash2,
} from "./story";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { Batch, tmat, cylY, cylZ, sph, boxG, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { DynTex, boardTex, ucTex, centerDraw, polaroidDraw, polaroidTex, folderDraw, matTex, blockTex, cellTex, softDiscTex, moonFaceTex, clampTex, Pic } from "./body_bmtex";
import { drawSparkle } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- local layout (metres; see the header) ----------------
export const AGE_BW = 0.8, AGE_BH = 0.34, AGE_BZ = 0.08;
export const MB_W = 1.36, MB_H = 0.44;
export const UCB_W = 1.7, UCB_H = 0.84, UCB_Y = 1.22, UC_YAW = 0.35;
export const CP_C: V3 = [0, 3.3, LB_BACK_Z + 0.5], CP_W = 2.0, CP_H = 1.0;
export const ITEM_Z = SHELF_Z - 0.12, POL_W = 0.27, FOL_W = 0.3, FOL_H = 0.4;
/** the cells live between these heights (above the workers' heads, under the plate) */
export const CELL_Y0 = 1.15, CELL_Y1 = 2.55;
const BLOCK = 0.12;

// ---------------- CONTRACTS (world metres) ----------------
/** a signpost's board + its pinned polaroid (world) */
export const signBodyAt = (i: number) => ({ board: at(LANE, AGE_SIGNS[i][0], AGE_BOARD_Y, AGE_SIGNS[i][2] + AGE_BZ), photo: at(LANE, AGE_SIGNS[i][0], AGE_PHOTO_Y, AGE_SIGNS[i][2] + 0.065), w: AGE_BW, h: AGE_BH, post: at(LANE, AGE_SIGNS[i][0], 0, AGE_SIGNS[i][2]) });
/** the top of the block tower (world; the tower moment's flash source) */
export const towerTopAt = (id: number, t: number): V3 => at(NURSERY, BLOCKS_C[0], 0.04 + 0.36 + 0.24 * toyAt(id, t).tower, BLOCKS_C[2]);
/** THE WORK-LAMP heads (world: the lens centres) + libAt (lightfx centres its blooms here) */
export const lampBodyAt = (id: number, t: number) => ({ ...libAt(id, t), heads: WORKLAMPS.map((p) => at(LIBRARY, p[0], WORKLAMP_Y, p[2])) });
/** a shelf slot's CURRENT centre (world; the rewire slide, wrapped inside its unit; items stand at ITEM_Z): the bot + lightfx read it */
export const slotBodyAt = (id: number, t: number, u: number, r: number, s: number): V3 => {
  const P = slotPt(u, r, s), dx = shelfAt(id, t, u, r).dx, x0 = LIBRARY[0] + SHELF_X[u] - SHELF_W / 2;
  let x = P[0] + dx;
  while (x > x0 + SHELF_W) x -= SHELF_W;
  while (x < x0) x += SHELF_W;
  return [x, P[1], LIBRARY[2] + ITEM_Z];
};
/** THE "MEMORY CENTER" plate (world) + centerAt */
export const centerBodyAt = (id: number, t: number) => ({ ...centerAt(id, t), C: at(LIBRARY, ...CP_C), w: CP_W, h: CP_H });

// ---------------- helpers ----------------
const phong = (hex: string, o: THREE.MeshPhongMaterialParameters = {}) => twoTone(new THREE.MeshPhongMaterial({ color: hex, ...o }));
const basic = (hex: string) => new THREE.MeshBasicMaterial({ color: hex, fog: false });
const sprite = (map: THREE.Texture, additive = false) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, fog: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 5; return s;
};
const T = (g: THREE.BufferGeometry, x: number, y: number, z: number, rx = 0, ry = 0, rz = 0) => {
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)));
  g.translate(x, y, z); return g;
};
const rb = (w: number, h: number, d: number, r: number, x = 0, y = 0, z = 0) => T(rbox(w, h, d, r), x, y, z);
const lerpC = (a: THREE.Color, b: THREE.Color, k: number, out: THREE.Color) => out.copy(a).lerp(b, clamp01(k));
const cardMesh = (w: number, h: number, map: THREE.Texture, glow = 0.25, side: THREE.Side = THREE.DoubleSide) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "paint", glow, { side })); m.frustumCulled = false; return m;
};
/** a crescent shape (outer disc R minus an inner disc r offset (ox, oy)) */
const crescent = (R: number, r: number, ox: number, oy: number) => {
  const d = Math.hypot(ox, oy), a = (d * d + R * R - r * r) / (2 * d), h = Math.sqrt(Math.max(0, R * R - a * a));
  const ux = ox / d, uy = oy / d, px = a * ux, py = a * uy;
  const P1 = [px - h * uy, py + h * ux], P2 = [px + h * uy, py - h * ux];
  let aO1 = Math.atan2(P1[1], P1[0]), aO2 = Math.atan2(P2[1], P2[0]);
  if (aO2 < aO1) aO2 += Math.PI * 2;
  let aI1 = Math.atan2(P1[1] - oy, P1[0] - ox); const aI2 = Math.atan2(P2[1] - oy, P2[0] - ox);
  if (aI1 > aI2) aI1 -= Math.PI * 2;
  const s = new THREE.Shape(); s.moveTo(P1[0], P1[1]);
  s.absarc(0, 0, R, aO1, aO2, false);
  s.absarc(ox, oy, r, aI2, aI1, true);
  return s;
};
const camQ = new THREE.Quaternion(), qTmp = new THREE.Quaternion(), qFlat = new THREE.Quaternion(), eTmp = new THREE.Euler();
const Z_AX = new THREE.Vector3(0, 0, 1);
const C_OFF = new THREE.Color("#3a3848"), C_ON = new THREE.Color("#fffbe8"), B_OFF = new THREE.Color(BM_PAL.bulbOff), B_ON = new THREE.Color("#fff6c8");

type Item = { u: number; r: number; s: number; kind: string; hue: number; pic: Pic; w: number; h: number; y: number; main: THREE.Mesh; twin: THREE.Mesh; tex: DynTex; seed: number };
type Cell = { spr: THREE.Sprite; puff: THREE.Sprite };

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { garden: new THREE.Group(), lane: new THREE.Group(), nursery: new THREE.Group(), library: new THREE.Group() };
  // lane
  private boards: THREE.Group[] = [];
  // nursery
  private blocks: THREE.Mesh[] = []; private duck = new THREE.Group();
  private cabOuter = new THREE.Group(); private cabInner = new THREE.Group(); private drawers: THREE.Group[] = []; private peeks: THREE.Mesh[][] = [];
  private memBoard = new THREE.Group();
  private flights: THREE.Mesh[] = []; private flGlow: THREE.Sprite[] = []; private flFlash: THREE.Sprite[] = []; private over: THREE.Mesh[] = [];
  // library
  private items: Item[] = []; private cells: Cell[] = [];
  private lampHeads: THREE.Group[] = []; private lens: THREE.MeshBasicMaterial[] = [];
  private ucBulbs: THREE.MeshBasicMaterial[] = []; private ucMat!: THREE.MeshPhongMaterial;
  private moonMat!: THREE.MeshBasicMaterial; private moonGlow!: THREE.Sprite;
  private plateTex = new DynTex(1024, 512); private plateMat!: THREE.MeshPhongMaterial; private plateBulbs: THREE.MeshBasicMaterial[] = []; private plateSparks: THREE.Sprite[] = [];
  constructor() {
    const g = this.groups;
    this.root.add(g.garden, g.lane, g.nursery, g.library);
    g.garden.position.set(...GARDEN); g.lane.position.set(...LANE); g.nursery.position.set(...NURSERY); g.library.position.set(...LIBRARY);
    this.buildLane(g.lane);
    this.buildNursery(g.nursery);
    this.buildLibrary(g.library);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= MEMORY LANE: THE AGE SIGNPOSTS =======================
  private buildLane(l: THREE.Group) {
    AGE_SIGNS.forEach((p, i) => {
      const sg = new THREE.Group(); sg.position.set(p[0], 0, p[2]); sg.rotation.y = 0.12; l.add(sg);
      const B = new Batch(0.28), postH = AGE_BOARD_Y + 0.12;
      B.add(rb(0.1, postH, 0.1, 0.02, 0, postH / 2, 0), BM_PAL.signWood, "matte");
      B.add(rb(0.13, 0.05, 0.13, 0.02, 0, postH + 0.02, 0), BM_PAL.signWoodDk, "matte");
      B.add(rb(0.2, 0.06, 0.2, 0.02, 0, 0.02, 0), BM_PAL.signWoodDk, "matte");                                       // the foot (into the ground)
      B.add(rb(0.06, 0.05, AGE_BZ + 0.02, 0.015, 0, AGE_BOARD_Y + AGE_BH / 2 + 0.04, AGE_BZ / 2), BM_PAL.signWoodDk, "matte");   // the hook arm
      B.build(sg);
      // the board hangs from the hook arm (pivot = its top edge: the loose-board sway)
      const bg = new THREE.Group(); bg.position.set(0, AGE_BOARD_Y + AGE_BH / 2 + 0.02, AGE_BZ); sg.add(bg); this.boards.push(bg);
      const BB = new Batch(0.3);
      BB.add(rb(AGE_BW + 0.04, AGE_BH + 0.04, 0.05, 0.03, 0, -AGE_BH / 2 - 0.02, -0.01), BM_PAL.signWoodDk, "matte");
      for (const dx of [-AGE_BW * 0.3, AGE_BW * 0.3]) BB.add(rb(0.025, 0.05, 0.025, 0.008, dx, 0.0, -0.01), BM_PAL.steelDk, "chrome");
      BB.build(bg);
      const face = cardMesh(AGE_BW, AGE_BH, boardTex(`age${i}`, AGE_TEXT[i], 1024, Math.round((1024 * AGE_BH) / AGE_BW), 0.62), 0.3, THREE.FrontSide);
      face.position.set(0, -AGE_BH / 2 - 0.02, 0.017); bg.add(face);
      // the pinned polaroid (fogged / the cake) + a red pin
      const ph = cardMesh(0.17, 0.204, polaroidTex(i === 3 ? "cake" : "fog"), 0.3, THREE.FrontSide);
      ph.position.set(0, AGE_PHOTO_Y, 0.056); ph.rotation.z = i % 2 ? 0.07 : -0.06; sg.add(ph);
      const pin = new THREE.Mesh(sph(0.016), phong("#e0403a")); pin.position.set(0, AGE_PHOTO_Y + 0.085, 0.066); sg.add(pin);
    });
  }

  // ======================= THE NURSERY =======================
  private buildNursery(n: THREE.Group) {
    // ---- THE PLAYMAT (scalloped edge) ----
    const S = new THREE.Shape(), NS = 26, R = MAT_R;
    for (let i = 0; i <= NS * 8; i++) { const a = (i / (NS * 8)) * Math.PI * 2, rr2 = R * (0.97 + 0.03 * Math.abs(Math.cos((a * NS) / 2))); const x = Math.cos(a) * rr2, y = Math.sin(a) * rr2; if (i) S.lineTo(x, y); else S.moveTo(x, y); }
    const mg = new THREE.ExtrudeGeometry(S, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.01, bevelSegments: 2, curveSegments: 4 });
    const uv = mg.getAttribute("uv"), pos = mg.getAttribute("position");
    for (let i = 0; i < pos.count; i++) uv.setXY(i, pos.getX(i) / (2 * R * 1.02) + 0.5, pos.getY(i) / (2 * R * 1.02) + 0.5);
    mg.rotateX(-Math.PI / 2);
    const mat = new THREE.Mesh(mg, tmat(matTex(), "matte", 0.22)); mat.position.set(MAT_C[0], 0.002, MAT_C[2]); mat.receiveShadow = true; n.add(mat);
    // ---- THE BLOCK TOWER (5 blocks; 3 at rest) ----
    for (let k = 0; k < 5; k++) {
      const m = new THREE.Mesh(rbox(BLOCK, BLOCK, BLOCK, 0.016), tmat(blockTex(k), "paint", 0.22)); m.castShadow = true; m.receiveShadow = true;
      m.position.set(BLOCKS_C[0] + (k % 2 ? 0.008 : -0.006), 0.04 + BLOCK / 2 + k * BLOCK, BLOCKS_C[2]); m.rotation.y = 0.35 + (k % 2 ? 0.14 : -0.1);
      n.add(m); this.blocks.push(m);
    }
    // ---- THE RUBBER DUCK (pivot at its bottom; built facing +x, turned toward the baby + the lens) ----
    const D = new Batch(0.3);
    D.add(sph(0.085, 0, 0.07, 0, 1.25, 0.82, 1.0, 20), BM_PAL.duck, "gloss");
    D.add(sph(0.03, -0.1, 0.1, 0, 1.2, 0.8, 0.9, 12), BM_PAL.duck, "gloss");                                           // the tail tip
    D.add(sph(0.06, 0.065, 0.165, 0, 1, 1, 1, 18), BM_PAL.duck, "gloss");                                              // the head
    D.add(sph(0.035, 0.13, 0.155, 0, 1.25, 0.5, 1.1, 12), BM_PAL.duckBeak, "gloss");                                   // the beak
    D.add(sph(0.045, -0.005, 0.085, 0.06, 1.3, 0.7, 0.45, 12), "#ffc82a", "gloss");                                    // the wings
    D.add(sph(0.045, -0.005, 0.085, -0.06, 1.3, 0.7, 0.45, 12), "#ffc82a", "gloss");
    D.add(sph(0.011, 0.1, 0.182, 0.032, 1, 1, 1, 8), BM_PAL.ink, "gloss");
    D.add(sph(0.011, 0.1, 0.182, -0.032, 1, 1, 1, 8), BM_PAL.ink, "gloss");
    D.build(this.duck);
    this.duck.position.set(DUCK_C[0], 0.04, DUCK_C[2]); this.duck.rotation.y = -2.5; n.add(this.duck);
    // ---- THE MEMORIES CABINET (outer = rock pivot, inner = the cabinet; base centre at CABINET_C) ----
    this.cabOuter.position.set(CABINET_C[0], 0, CABINET_C[2]); n.add(this.cabOuter); this.cabOuter.add(this.cabInner);
    const CB = new Batch(0.3);
    CB.add(rb(CAB_W, CAB_H - 0.06, CAB_D, 0.05, 0, CAB_H / 2 + 0.03, 0), BM_PAL.cabinet, "gloss");
    CB.add(rb(CAB_W - 0.06, 0.07, CAB_D - 0.06, 0.02, 0, 0.035, 0), BM_PAL.cabinetDk, "paint");                        // the toe kick
    CB.add(rb(CAB_W + 0.03, 0.04, CAB_D + 0.03, 0.02, 0, CAB_H - 0.01, 0), BM_PAL.cabinetDk, "gloss");                // the top lip
    const postX = CAB_W / 2 - 0.08;
    for (const sx of [-1, 1]) {                                                                                         // the board's two posts
      CB.add(rb(0.05, MEM_BOARD_C[1] - CAB_H + 0.02, 0.05, 0.015, sx * postX, (CAB_H + MEM_BOARD_C[1]) / 2, -0.04), BM_PAL.signWood, "matte");
      CB.add(rb(0.09, 0.03, 0.09, 0.012, sx * postX, CAB_H + 0.02, -0.04), BM_PAL.signWoodDk, "matte");
    }
    CB.build(this.cabInner);
    const dh = (CAB_H - 0.14) / CAB_DRAWERS, peekTex = polaroidTex("baby"), peekTex2 = polaroidTex("duck");
    for (let d = 0; d < CAB_DRAWERS; d++) {
      const dg = new THREE.Group(), yc = 0.1 + dh * (CAB_DRAWERS - 1 - d) + dh / 2; dg.position.set(0, yc, CAB_D / 2); this.cabInner.add(dg); this.drawers.push(dg);
      const DB = new Batch(0.3), iw = CAB_W - 0.1, id2 = CAB_D - 0.08, ih = dh - 0.1;
      DB.add(rb(CAB_W - 0.05, dh - 0.03, 0.04, 0.02, 0, 0, 0.0), BM_PAL.cabinet, "gloss");                              // the front
      DB.add(rb(CAB_W - 0.12, dh - 0.1, 0.01, 0.005, 0, 0, 0.022), "#8ac4f0", "gloss");                                 // a soft inset panel
      DB.add(rb(0.17, 0.045, 0.045, 0.02, 0, 0.02, 0.04), BM_PAL.handle, "chrome");                                     // the cup handle
      DB.add(rb(0.13, 0.02, 0.05, 0.008, 0, -0.005, 0.045), "#a8b0bc", "chrome");
      DB.add(boxG(iw, 0.02, id2, 0, -ih / 2, -id2 / 2 - 0.02), BM_PAL.cabinetDk, "paint");                             // the drawer box (open top)
      DB.add(boxG(0.02, ih, id2, -iw / 2, 0, -id2 / 2 - 0.02), BM_PAL.cabinetDk, "paint");
      DB.add(boxG(0.02, ih, id2, iw / 2, 0, -id2 / 2 - 0.02), BM_PAL.cabinetDk, "paint");
      DB.add(boxG(iw, ih, 0.02, 0, 0, -id2 - 0.02), BM_PAL.cabinetDk, "paint");
      DB.build(dg);
      // the polaroid tops peeking out of the drawer (tilted back)
      const row: THREE.Mesh[] = [];
      for (let k = 0; k < 7; k++) {
        const pm = cardMesh(0.15, 0.18, k % 3 ? peekTex : peekTex2, 0.25);
        pm.position.set(-iw / 2 + 0.07 + k * ((iw - 0.14) / 6), -ih / 2 + 0.07, -0.08 - 0.045 * k); pm.rotation.set(-0.35, 0, (hash2(k, d) - 0.5) * 0.4);
        pm.visible = false; dg.add(pm); row.push(pm);
      }
      this.peeks.push(row);
    }
    // ---- THE "MEMORIES" BOARD (on the two posts) ----
    this.memBoard.position.set(0, MEM_BOARD_C[1], MEM_BOARD_C[2] - CABINET_C[2] - 0.0); this.cabInner.add(this.memBoard);
    const MB = new Batch(0.3); MB.add(rb(MB_W + 0.05, MB_H + 0.05, 0.05, 0.035, 0, 0, -0.012), BM_PAL.signWoodDk, "matte"); MB.build(this.memBoard);
    const mf = cardMesh(MB_W, MB_H, boardTex("mem", "MEMORIES", 1024, Math.round((1024 * MB_H) / MB_W), 0.58, BM_PAL.memBoard, BM_PAL.memInk), 0.32, THREE.FrontSide);
    mf.position.z = 0.016; this.memBoard.add(mf);
    // ---- THE FLYING POLAROIDS + flash + glow ----
    const flPics: Pic[] = ["blocks", "duck", "puppy", "baby", "rattle", "mat", "baby", "duck", "blocks", "rattle", "puppy"];
    const flash = softDiscTex("flash", "rgba(255,255,255,1)", "rgba(255,252,236,0.8)"), warm = softDiscTex("warm", "rgba(255,240,190,0.9)", "rgba(255,214,140,0.45)");
    for (let k = 0; k < MEM_FLIGHTS.length; k++) {
      const m = cardMesh(0.2, 0.24, polaroidTex(flPics[k % flPics.length]), 0.38); m.visible = false; m.renderOrder = 3; n.add(m); this.flights.push(m);
      const gl = sprite(warm, true); gl.visible = false; n.add(gl); this.flGlow.push(gl);
      const fl = sprite(flash, true); fl.visible = false; n.add(fl); this.flFlash.push(fl);
    }
    // ---- THE OVERFLOW CASCADE ----
    const ovPics: Pic[] = ["baby", "duck", "blocks", "puppy", "rattle", "mat"];
    for (let i = 0; i < OVER_N; i++) { const m = cardMesh(0.21, 0.252, polaroidTex(ovPics[i % ovPics.length]), 0.3); m.visible = false; n.add(m); this.over.push(m); }
  }

  // ======================= THE MEMORY LIBRARY =======================
  private buildLibrary(b: THREE.Group) {
    // ---- THE SHELF ITEMS (two clipped planes each: main + the wrap-round twin) ----
    const pics: Pic[] = ["duck", "blocks", "puppy", "rattle", "baby"];
    for (let u = 0; u < SHELF_X.length; u++) for (let r = 0; r < SHELF_ROWS; r++) for (let s = 0; s < SHELF_SLOTS; s++) {
      const it = slotItem(u, r, s), pol = it.kind === "polaroid", w = pol ? POL_W : FOL_W, h = pol ? POL_W * 1.2 : FOL_H;
      const tex = pol ? new DynTex(192, 230) : new DynTex(192, 256);
      const mk = () => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), tmat(tex.tex, "paint", 0.3, { side: THREE.FrontSide })); m.frustumCulled = false; m.castShadow = true; m.visible = false; b.add(m); return m; };
      const boardY = SHELF_Y0 + r * SHELF_ROW_H;
      this.items.push({ u, r, s, kind: it.kind, hue: it.hue, pic: pics[it.hue % 5], w, h, y: boardY + h / 2 + 0.004, main: mk(), twin: mk(), tex, seed: hash2(u * 13 + r, s * 7 + 1) });
    }
    // ---- THE NEW BRAIN CELLS ----
    const puffTex = softDiscTex("cellpuff", "rgba(255,255,240,0.95)", "rgba(255,240,200,0.5)");
    for (let i = 0; i < CELL_N; i++) {
      const C0 = cellPop(i, 4, 0);
      const spr = sprite(cellTex(C0.hue, C0.kind)); spr.visible = false; spr.renderOrder = 6; b.add(spr);
      const puff = sprite(puffTex, true); puff.visible = false; b.add(puff);
      this.cells.push({ spr, puff });
    }
    // ---- THE WORK-LAMPS (tripod + mast + yoke + caged head) ----
    const aim: V3 = WORKLAMP_AIM;
    WORKLAMPS.forEach((p) => {
      const lg = new THREE.Group(); lg.position.set(p[0], 0, p[2]); b.add(lg);
      const TB = new Batch(0.25), hubY = 1.0, mastTop = WORKLAMP_Y - 0.26;
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.5, fx = Math.cos(a) * 0.42, fz = Math.sin(a) * 0.42; TB.add(rod3([0, hubY, 0], [fx, 0.03, fz], 0.022, 8), BM_PAL.tripod, "paint"); TB.add(rb(0.07, 0.035, 0.07, 0.012, fx, 0.018, fz), "#2a2a34", "rubber"); }
      TB.add(cylY(0.045, 0.12, 0, hubY, 0, 12), "#3a3a48", "paint");
      TB.add(cylY(0.03, mastTop - hubY, 0, (hubY + mastTop) / 2, 0, 10), BM_PAL.tripod, "chrome");
      TB.add(cylY(0.04, 0.06, 0, mastTop, 0, 10), "#3a3a48", "paint");
      TB.build(lg);
      const head = new THREE.Group(); head.position.set(0, WORKLAMP_Y, 0); lg.add(head); this.lampHeads.push(head);
      const dx = aim[0] - p[0], dz = aim[2] - p[2], dy = aim[1] - WORKLAMP_Y, hz = Math.hypot(dx, dz);
      head.rotation.order = "YXZ"; head.rotation.y = Math.atan2(dx, dz); head.rotation.x = Math.atan2(-dy, hz); head.userData.rx = head.rotation.x;
      const HB = new Batch(0.3);
      HB.add(rb(0.05, 0.3, 0.05, 0.015, -0.24, -0.08, 0), BM_PAL.tripod, "paint"); HB.add(rb(0.05, 0.3, 0.05, 0.015, 0.24, -0.08, 0), BM_PAL.tripod, "paint");
      HB.add(rb(0.53, 0.05, 0.06, 0.02, 0, -0.23, 0), BM_PAL.tripod, "paint");                                         // the yoke
      HB.add(cylZ(0.2, 0.24, 0, 0, -0.02, 28), BM_PAL.workLamp, "gloss");                                               // the round yellow head
      HB.add(cylZ(0.16, 0.06, 0, 0, -0.16, 24, 0.2), "#d8a81a", "gloss");                                                // the back cap
      HB.add(T(new THREE.TorusGeometry(0.19, 0.022, 8, 32), 0, 0, 0.1), BM_PAL.tripod, "paint");                        // the cage ring
      for (const a of [0, Math.PI / 2]) HB.add(T(boxG(0.38, 0.018, 0.018), 0, 0, 0.115, 0, 0, a), BM_PAL.tripod, "paint");   // the cage cross
      HB.add(rb(0.1, 0.06, 0.06, 0.02, 0, 0.21, -0.04), "#3a3a48", "paint");                                             // a little top grip
      HB.build(head);
      const lm = basic("#3a3848"); lm.toneMapped = false; this.lens.push(lm);
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.175, 32), lm); lens.position.z = 0.1; head.add(lens);
    });
    // ---- THE "UNDER CONSTRUCTION" SIGN (a sawhorse: two A-frame legs) ----
    const ug = new THREE.Group(); ug.position.set(UC_C[0], 0, UC_C[2]); ug.rotation.y = UC_YAW; b.add(ug);
    const UB = new Batch(0.28), top = UCB_Y + UCB_H / 2;
    for (const sx of [-1, 1]) {
      const x = sx * (UCB_W / 2 + 0.07);                                                                                // the legs stand OUTSIDE the board's ends
      UB.add(rod3([x, top - 0.02, -0.06], [x, 0.02, 0.26], 0.03, 8), "#ff8a2a", "paint");
      UB.add(rod3([x, top - 0.02, -0.06], [x, 0.02, -0.38], 0.03, 8), "#ff8a2a", "paint");
      UB.add(rod3([x, 0.42, 0.12], [x, 0.42, -0.26], 0.02, 8), "#ff8a2a", "paint");
      UB.add(rb(0.12, 0.06, 0.08, 0.02, sx * (UCB_W / 2 + 0.035), top - 0.05, -0.05), "#3a3a48", "paint");             // the clamp to the board
      UB.add(rb(0.09, 0.03, 0.09, 0.01, x, 0.015, 0.26), "#2a2a34", "rubber"); UB.add(rb(0.09, 0.03, 0.09, 0.01, x, 0.015, -0.38), "#2a2a34", "rubber");
    }
    UB.add(rb(UCB_W + 0.06, UCB_H + 0.06, 0.05, 0.04, 0, UCB_Y, -0.03), BM_PAL.ink, "paint");                          // the board back
    UB.add(rb(UCB_W + 0.04, 0.06, 0.08, 0.02, 0, top + 0.06, -0.03), "#3a3a48", "paint");                              // the bulb rail
    UB.build(ug);
    const ut = ucTex(1024, Math.round((1024 * UCB_H) / UCB_W), 0.25);
    this.ucMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: ut, emissive: new THREE.Color(0.18, 0.18, 0.18), emissiveMap: ut, specular: new THREE.Color(0.1, 0.1, 0.1), shininess: 20 }));
    const uf = new THREE.Mesh(new THREE.PlaneGeometry(UCB_W, UCB_H), this.ucMat); uf.position.set(0, UCB_Y, 0.0); ug.add(uf);
    for (let i = 0; i < 9; i++) { const m = basic(BM_PAL.bulbOff); this.ucBulbs.push(m); const s = new THREE.Mesh(sph(0.045, 0, 0, 0, 1, 1, 1, 12), m); s.position.set(-UCB_W / 2 + 0.1 + (i * (UCB_W - 0.2)) / 8, top + 0.11, -0.03); ug.add(s); }
    // ---- THE MOON NIGHT-LIGHT on its round side table ----
    const ng = new THREE.Group(); ng.position.set(NIGHTLIGHT_C[0], 0, NIGHTLIGHT_C[2]); ng.rotation.y = -0.4; b.add(ng);
    const NB = new Batch(0.3), tY = NIGHTLIGHT_C[1] - 0.2;
    NB.add(cylY(0.27, 0.05, 0, tY, 0, 28), BM_PAL.shelf, "paint"); NB.add(cylY(0.29, 0.02, 0, tY - 0.03, 0, 28), BM_PAL.shelfDk, "paint");
    NB.add(cylY(0.1, tY - 0.05, 0, (tY - 0.05) / 2, 0, 16, 0.07), BM_PAL.shelf, "paint"); NB.add(cylY(0.2, 0.04, 0, 0.02, 0, 24), BM_PAL.shelfDk, "paint");
    NB.add(cylY(0.08, 0.04, 0, tY + 0.045, 0, 16), "#e8dcc0", "paint");                                                  // the lamp base
    NB.build(ng);
    const cg = new THREE.ExtrudeGeometry(crescent(0.15, 0.125, 0.085, 0.045), { depth: 0.05, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.012, bevelSegments: 3, curveSegments: 18 });
    cg.translate(0, 0, -0.025);
    this.moonMat = basic(BM_PAL.moon);
    const moon = new THREE.Mesh(cg, this.moonMat); moon.position.set(0, NIGHTLIGHT_C[1], 0); moon.rotation.z = -0.25; ng.add(moon);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.16), new THREE.MeshBasicMaterial({ map: moonFaceTex(), transparent: true, depthWrite: false, fog: false }));
    face.position.set(-0.1, -0.005, 0.045); face.layers.set(NOINK); moon.add(face);
    this.moonGlow = sprite(softDiscTex("moonglow", "rgba(255,236,170,0.75)", "rgba(255,220,140,0.3)"), true); this.moonGlow.position.set(-0.03, NIGHTLIGHT_C[1], 0.05); this.moonGlow.scale.setScalar(0.7); ng.add(this.moonGlow);
    // ---- THE "MEMORY CENTER" PLATE (two brass brackets from the back wall, a rim of bulbs) ----
    const pg = new THREE.Group(); pg.position.set(...CP_C); b.add(pg);
    const PB = new Batch(0.3), wz = LB_BACK_Z - CP_C[2];
    PB.add(rb(CP_W + 0.1, CP_H + 0.1, 0.06, 0.08, 0, 0, -0.035), BM_PAL.brass, "brass");
    for (const sx of [-1, 1]) {
      const x = sx * CP_W * 0.36;
      PB.add(rod3([x, CP_H / 2 + 0.12, wz + 0.02], [x, CP_H / 2 + 0.12, -0.04], 0.022, 10), BM_PAL.brassDk, "brass");      // the arm out of the wall
      PB.add(rod3([x, CP_H / 2 + 0.12, -0.04], [x, CP_H / 2 - 0.02, -0.04], 0.018, 10), BM_PAL.brassDk, "brass");           // the hanger
      PB.add(rod3([x, CP_H / 2 - 0.25, wz + 0.02], [x, CP_H / 2 + 0.1, -0.06], 0.016, 8), BM_PAL.brassDk, "brass");        // the strut
      PB.add(rb(0.16, 0.16, 0.03, 0.03, x, CP_H / 2 + 0.0, wz + 0.015), BM_PAL.brass, "brass");                          // the wall rose
    }
    PB.build(pg);
    this.plateMat = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: this.plateTex.tex, emissive: new THREE.Color(0.2, 0.2, 0.2), emissiveMap: this.plateTex.tex, specular: new THREE.Color(0.1, 0.1, 0.1), shininess: 20 }));
    const pf = new THREE.Mesh(new THREE.PlaneGeometry(CP_W, CP_H), this.plateMat); pg.add(pf);
    const bulbAt: [number, number][] = [];
    for (let i = 0; i < 7; i++) { const x = -CP_W / 2 + 0.02 + (i * (CP_W - 0.04)) / 6; bulbAt.push([x, CP_H / 2 + 0.035], [x, -CP_H / 2 - 0.035]); }
    for (const sx of [-1, 1]) bulbAt.push([sx * (CP_W / 2 + 0.035), 0.2], [sx * (CP_W / 2 + 0.035), -0.2]);
    for (const [x, y] of bulbAt) { const m = basic(BM_PAL.bulbOff); this.plateBulbs.push(m); const s = new THREE.Mesh(sph(0.04, 0, 0, 0, 1, 1, 1, 12), m); s.position.set(x, y, 0.0); pg.add(s); }
    const spk = clampTex(ctex("bm_spark", 128, 128, (g) => drawSparkle(g, 64, 64, 56, 1, BM_PAL.spark)));
    for (const [x, y] of [[-CP_W / 2 - 0.05, CP_H / 2 + 0.06], [CP_W / 2 + 0.05, CP_H / 2 + 0.04], [CP_W / 2 + 0.02, -CP_H / 2 - 0.06], [-CP_W / 2, -CP_H / 2 - 0.05]]) {
      const s = sprite(spk); s.position.set(x, y, 0.08); s.visible = false; pg.add(s); this.plateSparks.push(s);
    }
  }

  // ======================= UPDATE =======================
  update(id: number, t: number, _f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    cam.getWorldQuaternion(camQ);
    if (place === "lane") this.updLane(id, t);
    else if (place === "nursery") this.updNursery(id, t, f);
    else if (place === "library") this.updLibrary(id, t, f);
  }
  private updLane(id: number, t: number) {
    this.boards.forEach((bg, i) => { bg.rotation.z = i === 3 ? 0 : ageSignAt(id, t, i).sway; });
  }
  private updNursery(id: number, t: number, f: number) {
    const loc = (P: V3, y = 0): [number, number, number] => [P[0] - NURSERY[0], P[1] - NURSERY[1] + y, P[2] - NURSERY[2]];
    // ---- the tower: blocks 4 + 5 drop in from above with a squash ----
    const T0 = toyAt(id, t);
    for (let k = 3; k < 5; k++) {
      const a = clamp01(T0.tower * 2 - (k - 3)), m = this.blocks[k];
      m.visible = a > 0.01;
      const tl = 246 + (k - 3) * 3 + 2, land = f >= tl ? wob(f, tl, 1, 2.5) : 0;
      const s0 = 0.4 + 0.6 * a;
      m.scale.set(s0 * (1 + 0.12 * land), s0 * (1 - 0.18 * land), s0 * (1 + 0.12 * land));
      m.position.y = 0.04 + BLOCK / 2 + k * BLOCK + (1 - a) * 0.22 - 0.01 * land;
    }
    // ---- the duck: squeak squash + hop ----
    this.duck.scale.set(1 + 0.2 * T0.duck, 1 - 0.25 * T0.duck, 1 + 0.2 * T0.duck); this.duck.position.y = 0.04 + T0.duckHop;
    // ---- the cabinet: the slam squash (AFTER 272), the rocking wobble from 297 ----
    const M = memAt(id, t);
    const sq = id === 3 ? k1(f, [[272, 0], [273.5, 1], [276, -0.35], [279, 0.12], [282, 0]]) : 0;
    this.cabInner.scale.set(1 + 0.025 * sq, 1 - 0.05 * sq, 1 + 0.025 * sq);
    const a = 0.055 * M.wobble, px = a > 0 ? -CAB_W / 2 : CAB_W / 2;
    this.cabOuter.position.x = CABINET_C[0] + px; this.cabInner.position.x = -px; this.cabOuter.rotation.z = a;
    const pop = (d: number) => k1(f, [[291 + d, 0], [293 + d, 1.15], [295 + d, 1]]);   // (QA B1) all open ON 297
    const ihH = ((CAB_H - 0.14) / CAB_DRAWERS - 0.1) / 2;
    this.drawers.forEach((dg, d) => {
      const open = id !== 3 ? 0 : d === 0 ? (f >= 291 ? 1 : M.drawer) : f >= 291 ? pop(d) : 0;
      dg.position.z = CAB_D / 2 + 0.4 * open;
      const n = d === 0 ? (f < 291 ? Math.round(M.fill * 4) + (open > 0.4 ? 1 : 0) : 7) : f >= 291 ? Math.round(7 * clamp01((f - 292 - d) / 3)) : 0;
      this.peeks[d].forEach((pm, k) => { pm.visible = open > 0.35 && k < n; pm.position.y = -ihH + 0.07 + 0.03 * Math.sin(f * 0.9 + k) * M.wobble; });
    });
    // the board: bounces only on the landings (gone by 271.5) + after the slam (273+): STILL on 272
    const env = (f0: number, len: number, amp: number) => (id === 3 && f > f0 && f < f0 + len ? amp * Math.sin((Math.PI * (f - f0)) / len) * (1 - (f - f0) / len) : 0);
    this.memBoard.position.y = MEM_BOARD_C[1] + 0.035 * (env(262, 3.5, 1) + env(268, 3.5, 1) + env(273, 9, 1.3));
    this.memBoard.rotation.z = 0.04 * (env(262, 3.5, 1) - env(268, 3.5, 1));
    // ---- the flights ----
    this.flights.forEach((m, k) => {
      const F = memFlight(k, id, t), [f0, , from] = MEM_FLIGHTS[k];
      const vis = F.on > 0 && F.scale > 0.01;
      m.visible = vis; this.flGlow[k].visible = vis;
      if (vis) {
        m.position.set(...loc(F.pos)); m.scale.setScalar(Math.max(0.01, F.scale));
        qTmp.setFromAxisAngle(Z_AX, F.spin); m.quaternion.copy(camQ).multiply(qTmp);
        this.flGlow[k].position.copy(m.position); this.flGlow[k].scale.setScalar(0.5 * F.scale); (this.flGlow[k].material as THREE.SpriteMaterial).opacity = 0.55 * F.glow;
      }
      const fl = this.flFlash[k], fk = id === 3 ? (f >= f0 - 1 && f < f0 ? 0.35 : f >= f0 ? wob(f, f0, 1, 3) : 0) : 0;
      fl.visible = fk > 0.02;
      if (fl.visible) { fl.position.set(from[0], from[1], from[2] + 0.05); fl.scale.setScalar(0.25 + 0.55 * (1 - fk) + (f < f0 ? 0 : 0.1)); (fl.material as THREE.SpriteMaterial).opacity = Math.min(1, fk); }
    });
    // ---- the overflow ----
    this.over.forEach((m, i) => {
      const O = overflowAt(i, id, t);
      m.visible = O.on > 0;
      if (!m.visible) return;
      m.position.set(...loc(O.pos, 0.0015 * i * O.flat));
      qTmp.setFromAxisAngle(Z_AX, O.rot); qTmp.premultiply(camQ);
      eTmp.set(-Math.PI / 2, hash2(i, 48) * 6.28, 0, "YXZ"); qFlat.setFromEuler(eTmp);
      m.quaternion.copy(qTmp).slerp(qFlat, O.flat);
      m.scale.setScalar(Math.max(0.2, Math.min(1, (f - (OVER_F0 + OVER_DT * i)) / 2 + 0.2)));
    });
  }
  private updLibrary(id: number, t: number, f: number) {
    const W = wipeAt(id, t), bladeX = W.bot[0] - LIBRARY[0];
    // ---- the shelf items: slide (clipped + wrapped), jiggle, blanking ----
    for (const it of this.items) {
      const P = slotBodyAt(id, t, it.u, it.r, it.s), x = P[0] - LIBRARY[0], x0 = SHELF_X[it.u] - SHELF_W / 2, x1 = x0 + SHELF_W, hw = it.w / 2;
      const S = shelfAt(id, t, it.u, it.r);
      const jig = S.jiggle * 0.07 * Math.sin(f * 1.1 + it.seed * 6.28) + 0.035 * S.lock * Math.sin((f - 528) * 1.3 + it.seed * 3);
      const hop = S.jiggle * 0.012 * Math.abs(Math.sin(f * 0.8 + it.seed * 9));
      const lean = it.kind === "polaroid" ? -0.1 : -0.04;
      const place = (m: THREE.Mesh, cx: number) => {
        const l = Math.max(x0, cx - hw), r2 = Math.min(x1, cx + hw);
        if (r2 - l < 0.004) { m.visible = false; return; }
        m.visible = true;
        const g = m.geometry as THREE.BufferGeometry, p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
        const xl = l - cx, xr = r2 - cx, hh = it.h / 2;
        p.setXYZ(0, xl, hh, 0); p.setXYZ(1, xr, hh, 0); p.setXYZ(2, xl, -hh, 0); p.setXYZ(3, xr, -hh, 0); p.needsUpdate = true;
        const ul = xl / it.w + 0.5, ur = xr / it.w + 0.5; uv.setXY(0, ul, 1); uv.setXY(1, ur, 1); uv.setXY(2, ul, 0); uv.setXY(3, ur, 0); uv.needsUpdate = true;
        g.computeBoundingSphere();
        m.position.set(cx, it.y + hop, ITEM_Z); m.rotation.set(lean, 0, jig);
      };
      place(it.main, x);
      const twinX = x - hw < x0 ? x + SHELF_W : x + hw > x1 ? x - SHELF_W : NaN;
      if (Number.isNaN(twinX)) it.twin.visible = false; else place(it.twin, twinX);
      // blanking: the middle unit follows the blade row by row; the side units fade
      let sweep = 0, fade = 0, dir = 1;
      if (it.u === 1) {
        const k = 3 - it.r, [a0, a1] = WIPE_ROWS[k]; dir = k % 2 ? 1 : -1;
        if (id === 4 && f >= a1) sweep = 1;
        else if (id === 4 && f >= a0 && W.row === it.r) { const edge = bladeX + dir * 0.14; sweep = clamp01(dir > 0 ? (edge - (x - hw)) / it.w : (x + hw - edge) / it.w); }
      } else fade = blankAt(id, t, it.u, it.r, it.s);
      const q = (v: number) => Math.round(v * 24) / 24;
      const key = `${q(sweep)}|${q(fade)}|${dir}`;
      if (it.kind === "polaroid") it.tex.draw(key, (g) => polaroidDraw(g, 96, 115, 184, it.pic, q(sweep), dir, q(fade)));
      else it.tex.draw(key, (g) => folderDraw(g, 192, 256, it.hue, q(fade), q(sweep), dir));
    }
    // ---- the cells (lifted above the workers' heads, under the plate; they drift aside off the middle unit 510-524) ----
    const clear = k1(f, [[510, 0], [524, 1]]);
    this.cells.forEach((c, i) => {
      const C = cellPop(i, id, t);
      const on = C.on > 0 && C.s > 0.01;
      c.spr.visible = on;
      let x = C.pos[0] - LIBRARY[0];
      const z = C.pos[2] - LIBRARY[2], y = CELL_Y0 + ((C.pos[1] - LIBRARY[1] - 0.3) / 2.8) * (CELL_Y1 - CELL_Y0);
      if (Math.abs(x) < 0.98) { const sx = x < 0 ? -1 : 1; x += sx * (0.98 + 0.25 * hash2(i, 64) - Math.abs(x)) * clear; }
      if (on) {
        c.spr.position.set(x, y + 0.02 * Math.sin(f * 0.07 + i), z);
        c.spr.scale.setScalar((i < 6 ? 0.95 : 0.7) * C.s * (1 + 0.06 * C.twinkle));   // (QA B11) bigger cells
        (c.spr.material as THREE.SpriteMaterial).opacity = 0.9 + 0.1 * C.twinkle;
      }
      c.puff.visible = on && C.ring > 0.03;
      if (c.puff.visible) { c.puff.position.set(x, y, z - 0.01); c.puff.scale.setScalar((i < 6 ? 1.6 : 1.1) * (0.3 + 0.6 * (1 - C.ring))); (c.puff.material as THREE.SpriteMaterial).opacity = 0.75 * C.ring; }
    });
    // ---- the lamps ----
    const L = libAt(id, t);
    this.lens.forEach((m) => lerpC(C_OFF, C_ON, L.lamps, m.color));
    this.lampHeads.forEach((h, i) => { h.rotation.x = h.userData.rx + (f >= 371 + i * 2 ? 0.07 * wob(f, 371 + i * 2, 1, 4) * Math.sin((f - 371 - i * 2) * 1.7) : 0); });
    // ---- the UC sign ----
    this.ucBulbs.forEach((m, i) => lerpC(B_OFF, B_ON, L.uc * ((i + L.chase) % 3 ? 1 : 0.4), m.color));
    const ue = 0.16 + 0.3 * L.uc; this.ucMat.emissive.setRGB(ue, ue, ue);
    // ---- the night-light ----
    const nk = id === 4 ? L.night : 1;
    this.moonMat.color.set(BM_PAL.moon).multiplyScalar(0.62 + 0.38 * nk);
    this.moonGlow.visible = nk > 0.05; (this.moonGlow.material as THREE.SpriteMaterial).opacity = 0.7 * nk;
    // ---- the MEMORY CENTER plate ----
    const Cc = centerAt(id, t), gq = Math.round(Cc.glow * 16) / 16;
    this.plateTex.draw(`g${gq}`, (g) => centerDraw(g, 1024, 512, 0.27, gq));
    const pe = 0.03 + 0.3 * gq; this.plateMat.emissive.setRGB(pe, pe * 0.97, pe * 0.9);   // (QA B12) unlit = dim until 539
    this.plateBulbs.forEach((m) => lerpC(B_OFF, B_ON, Cc.glow, m.color));
    const sk = id === 4 ? k1(f, [[540, 0], [545, 1], [552, 1], [562, 0]]) : 0;
    this.plateSparks.forEach((s, i) => { s.visible = sk > 0.02; s.scale.setScalar(0.22 * sk * (1 + 0.15 * Math.sin(f * 0.3 + i * 2))); (s.material as THREE.SpriteMaterial).rotation = 0.3 * Math.sin(f * 0.05 + i); });
  }
}
