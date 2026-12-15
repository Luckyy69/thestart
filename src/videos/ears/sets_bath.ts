// OWNER: agent a (sets). THE BATHROOM (local to BATH; shots 1 + 4 = THE LOOP, look "golden"). A cosy, CLOSED, GENERIC cartoon bathroom lit
// by the WORLD rig (two-tone + the key's shadow map: the low golden sun sits behind the back wall and only reaches in through THE LITTLE
// WINDOW, so the room rests in soft blue shade with a warm window patch on the floor toward the lens) + lightfx (the window's glow, the
// haze + motes, the mirror shimmer).
//   SHELL: mint glazed TILES to 0.98 m + a cream BORDER band + a cream bullnose cap at 1.1 m on every wall, warm cream PLASTER above, a warm
//     cream / sand FLOOR checker, a warm-white ceiling + cove, cream skirting; baked soft AO; a dark outer shell (closed for the shadow map:
//     never a floating box set).
//   THE MIRROR (MIRROR_C, MIRROR_W x MIRROR_H): a chunky rounded HONEY-WOOD frame on the wall, a faint cool GLASS sheen (NOINK, mostly
//     see-through), and behind it THE MIRRORED HALF-ROOM (MIRROR_D deep: the same tiles / border / plaster / floor / ceiling, faces turned
//     inward, in the same soft shade) where cast's REFLECTION card stands (REFL_O). lightfx paints the warm window glow on its back wall.
//   THE LITTLE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H, sill SILL_Y) screen-right of the mirror: a deep cream reveal, a chunky cream frame + one
//     transom (above the sun), a deep rounded SILL with a tiny round succulent pot, a cream casing. OUTSIDE (all NOINK, unlit, corner-guarded):
//     THE GOLDEN-HOUR sky card, soft clouds, FAR ROOFTOPS with gold ridge rims, and THE SUN DISC painted LOW in the pane (just above the
//     rooftops, below the transom), facing the hook lens. A faint glass sheen.
//   DRESSING: a flat round towel HOOK DISC beside the window with a coral hand towel (chest height, no rail), a flush round ceiling light (off),
//     a round leafy plant in the screen-right corner.
//   Keep clear (props' + body's + cast's + fx's): THE VANITY + basin + towel + soap (vanity*), THE PHOTO ROW (photos: plain plaster round it),
//   THE CAKE spot, BEAN, every camera. The watermark corner (inWatermarkOf, the bathroom cameras) = plain wall / ceiling.
// Loop rules: shots 1 + 4 are THE LOOP: everything here is static (the view out holds still: nothing can break 728 -> 0).
import * as THREE from "three";
import { BATH, camAt } from "./story";
import { BAD } from "./sets_layout";
import { Bat, TRS, V3, surf, hm, hp, rimMat, cornerGuard, inWatermarkOf, rrShape0, leafGeo, leafAt } from "./sets_eakit";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_eatex";

const H = BAD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil;
/** the back wall's thickness (the window + mirror reveals) */
export const BA_TH = 0.2;
/** the tile band: mint tiles to TB0, the cream border band TB0..TB1, the bullnose cap at TB1 */
const TB0 = 0.98, TB1 = 1.1;
const C = (h: string) => new THREE.Color(h);
const V2 = (x: number, y: number) => new THREE.Vector2(x, y);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BATH[0] + x, BATH[1] + y, BATH[2] + z);
const WX0 = H.window[0] - H.windowW / 2, WX1 = H.window[0] + H.windowW / 2, WY0 = H.sill, WY1 = H.sill + H.windowH;
const MX0 = H.mirror[0] - H.mirrorW / 2, MX1 = H.mirror[0] + H.mirrorW / 2, MY0 = H.mirror[1] - H.mirrorH / 2, MY1 = H.mirror[1] + H.mirrorH / 2;
/** THE MIRRORED HALF-ROOM (local): x x0..x1, z from the wall's back face z0 to its back wall z1 */
export const MIRROR_ROOM = { x0: MX0 - 0.42, x1: Math.min(MX1 + 0.42, WX0 - 0.05), z0: BZ - BA_TH, z1: BZ - H.mirrorD };
/** the window opening (local): [x0, x1, y0, y1, z] */
export const BA_WIN_RECT = [WX0, WX1, WY0, WY1, BZ] as const;
/** the view-out planes (metres behind the back wall's face): the sky card, the clouds, THE SUN DISC, the rooftops */
const SKY_D = 7.5, CLOUD_D = 6.4, DISC_D = 5.0, ROOF_D = 2.4;
/** the reference lens for the view out = the hook camera C1hook (frame 0 + THE LOOP), LOCAL */
const REF = (() => { const c = camAt(1, 0).pos; return V3(c[0] - BATH[0], c[1] - BATH[1], c[2] - BATH[2]); })();
const grow = (d: number) => (REF.z - (BZ - d)) / (REF.z - BZ);
const behind = (u: number, v: number, d: number) => V3(WX0 + u * (WX1 - WX0), WY0 + v * (WY1 - WY0), BZ).sub(REF).multiplyScalar(grow(d)).add(REF);
/** the transom (window v) + THE SUN in window coords (low, just above the rooftops, below the transom) + its radius at the window plane (m) */
const TRAN_V = 0.66, SUN_UV: [number, number] = [0.42, 0.33], SUN_R = 0.085;
/** THE SUN DISC (LOCAL centre, world size) + the reference lens: lightfx blooms + haloes the disc from these */
export const BA_SUN = { p: behind(SUN_UV[0], SUN_UV[1], DISC_D), s: 2 * SUN_R * grow(DISC_D), ref: REF.clone() };

const AO = C("#4a3a5a"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { k = 1 - (1 - k) * (1 - a * Math.exp(-Math.max(0, d) / s)); };
  if (p.z < BZ - 0.05) {
    const M = MIRROR_ROOM;
    add(p.y, 0.3, 0.3); add(p.x - M.x0, 0.3, 0.28); add(M.x1 - p.x, 0.3, 0.28); add(p.z - M.z1, 0.3, 0.22); add(CEIL - p.y, 0.3, 0.25);
  } else {
    add(p.y, 0.3, 0.34); add(p.x - X0, 0.5, 0.32); add(X1 - p.x, 0.5, 0.32); add(p.z - BZ, 0.45, 0.24); add(FZ - p.z, 0.6, 0.26); add(CEIL - p.y, 0.35, 0.26);
  }
  return WHITE.clone().lerp(AO, Math.min(0.55, k * 0.8));
};

export class BathShell {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...BATH);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const im = 1 / T.TILE_M;
    const mTile = hm("eaBaTile", { map: T.repT(T.tileTex(), im, im), vertexColors: true });
    const bt = T.repT(T.borderTex(), im, 1 / (TB1 - TB0)); bt.offset.set(0, -TB0 / (TB1 - TB0));
    const mBorder = hm("eaBaBorder", { map: bt, vertexColors: true });
    const mWall = hm("eaBaWall", { map: T.repT(T.plasterTex(), 1, 1), vertexColors: true });
    const mFloor = hm("eaBaFloor", { map: T.repT(T.floorTex(), im, im), vertexColors: true });
    const mCeil = hm("eaBaCeil", { map: T.repT(T.ceilTex(), 1, 1), vertexColors: true });
    const mTrim = hm("eaBaTrim", { vertexColors: true }), mShell = hm("eaBaShell", { vertexColors: true }), mPaint = hm("eaBaPaint", { vertexColors: true });
    const mWood = hp("eaBaWood", { vertexColors: true, shininess: 36, specular: "#6a4a2a" });
    const mPot = hp("eaBaPot", { vertexColors: true, shininess: 20, specular: "#604030" });
    for (const m of [mTile, mBorder, mWall, mFloor, mCeil, mTrim, mShell, mPaint]) m.shadowSide = THREE.DoubleSide;
    const cream = "#fbf0dc";
    // ================================================== SHELL (every wall: tiles / border / plaster; the back wall holed for the mirror + window)
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      B.add(surf(o, U, Y, u0, u1, 0, TB0, holes, 0.15, ao), mTile);
      B.add(surf(o, U, Y, u0, u1, TB0, TB1, holes, 0.15, ao), mBorder);
      B.add(surf(o, U, Y, u0, u1, TB1, CEIL, holes, 0.15, ao), mWall);
    };
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.25, ao), mCeil);
    wall(V(0, 0, BZ), X, X0, X1, [[MX0, MX1, MY0, MY1], [WX0, WX1, WY0, WY1]]);
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wall(V(X1, 0, 0), Z, BZ, FZ);
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // the cream bullnose tile cap (a FLAT strip on the wall at TB1) + skirting + ceiling cove, round every wall
    const capH = 0.035, capD = 0.025;
    const capSeg = (xa: number, xb: number) => B.box(mTrim, xa, TB1 - capH / 2, BZ, xb, TB1 + capH / 2, BZ + capD, cream);
    capSeg(X0, MX0 - 0.09); capSeg(MX1 + 0.09, WX0 - 0.07); capSeg(WX1 + 0.07, X1);
    B.box(mTrim, X0, 0, BZ, X1, 0.09, BZ + 0.02, cream); B.box(mTrim, X0, CEIL - 0.09, BZ, X1, CEIL, BZ + 0.06, cream);
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) {
      B.box(mTrim, x, TB1 - capH / 2, BZ, x + s * capD, TB1 + capH / 2, FZ, cream);
      B.box(mTrim, x, 0, BZ, x + s * 0.02, 0.09, FZ, cream); B.box(mTrim, x, CEIL - 0.09, BZ, x + s * 0.06, CEIL, FZ, cream);
    }
    B.box(mTrim, X0, TB1 - capH / 2, FZ - capD, X1, TB1 + capH / 2, FZ, cream);
    B.box(mTrim, X0, 0, FZ - 0.02, X1, 0.09, FZ, cream); B.box(mTrim, X0, CEIL - 0.09, FZ - 0.06, X1, CEIL, FZ, cream);
    // the outer shell (closed for the key's shadow map): the holed back slab, sides, front, roof, floor
    const sh = "#2a2a4a", BB = BZ - BA_TH, T2 = 0.14;
    {
      const s = new THREE.Shape([V2(X0 - T2, -0.3), V2(X1 + T2, -0.3), V2(X1 + T2, CEIL + 0.3), V2(X0 - T2, CEIL + 0.3)]);
      for (const [a, b, c, d] of [[MX0, MX1, MY0, MY1], [WX0, WX1, WY0, WY1]]) s.holes.push(new THREE.Path([V2(a, c), V2(a, d), V2(b, d), V2(b, c)]));
      const g = new THREE.ShapeGeometry(s); g.translate(0, 0, BB); B.add(g, mShell, undefined, sh);
    }
    B.box(mShell, X0 - T2, -0.3, BB, X0 - 0.003, CEIL + 0.3, FZ + T2, sh); B.box(mShell, X1 + 0.003, -0.3, BB, X1 + T2, CEIL + 0.3, FZ + T2, sh);
    B.box(mShell, X0 - T2, -0.3, FZ + 0.003, X1 + T2, CEIL + 0.3, FZ + T2, sh);
    B.box(mShell, X0 - T2, CEIL + 0.005, BB, X1 + T2, CEIL + 0.3, FZ + T2, sh); B.box(mShell, X0 - T2, -0.3, BB, X1 + T2, -0.004, FZ + T2, sh);
    // ================================================== THE MIRROR: the reveal, the honey-wood frame, THE MIRRORED HALF-ROOM
    {
      const rv = "#f2e4cc";
      B.box(mPaint, MX0, MY0 - 0.004, BB, MX1, MY0, BZ, rv); B.box(mPaint, MX0, MY1, BB, MX1, MY1 + 0.004, BZ, rv);
      B.box(mPaint, MX0 - 0.004, MY0, BB, MX0, MY1, BZ, rv); B.box(mPaint, MX1, MY0, BB, MX1 + 0.004, MY1, BZ, rv);
      // the chunky rounded frame (an extruded rounded ring standing proud of the wall)
      const fw = 0.085, outer = rrShape0(H.mirrorW + 2 * fw, H.mirrorH + 2 * fw, 0.1);
      outer.holes.push(new THREE.Path(rrShape0(H.mirrorW, H.mirrorH, 0.04).getPoints(12).reverse()));
      const fg = new THREE.ExtrudeGeometry(outer, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 3, curveSegments: 12 });
      fg.translate(H.mirror[0], H.mirror[1], BZ + 0.004); B.add(fg, mWood, undefined, "#e0a860");
      // a thin darker inner lip (the frame's rebate)
      const lip = rrShape0(H.mirrorW + 0.02, H.mirrorH + 0.02, 0.05); lip.holes.push(new THREE.Path(rrShape0(H.mirrorW - 0.004, H.mirrorH - 0.004, 0.04).getPoints(12).reverse()));
      const lg = new THREE.ExtrudeGeometry(lip, { depth: 0.02, bevelEnabled: false, curveSegments: 12 }); lg.translate(H.mirror[0], H.mirror[1], BZ + 0.03); B.add(lg, mWood, undefined, "#a8743a");
      // THE MIRRORED HALF-ROOM (faces turned inward; the same bands; in the same soft shade as the room)
      const M = MIRROR_ROOM;
      const mwall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number) => {
        B.add(surf(o, U, Y, u0, u1, 0, TB0, [], 0.15, ao), mTile);
        B.add(surf(o, U, Y, u0, u1, TB0, TB1, [], 0.15, ao), mBorder);
        B.add(surf(o, U, Y, u0, u1, TB1, CEIL, [], 0.15, ao), mWall);
      };
      mwall(V(0, 0, M.z1), X, M.x0, M.x1);
      mwall(V(M.x0, 0, 0), V(0, 0, -1), -M.z0, -M.z1);
      mwall(V(M.x1, 0, 0), Z, M.z1, M.z0);
      B.add(surf(V(0, 0, 0), X, V(0, 0, -1), M.x0, M.x1, -M.z0, -M.z1, [], 0.2, ao), mFloor);
      B.add(surf(V(0, CEIL, 0), X, Z, M.x0, M.x1, M.z1, M.z0, [], 0.25, ao), mCeil);
      B.box(mTrim, M.x0, TB1 - capH / 2, M.z1, M.x1, TB1 + capH / 2, M.z1 + capD, cream);
      B.box(mTrim, M.x0, CEIL - 0.09, M.z1, M.x1, CEIL, M.z1 + 0.06, cream);
      // its own closed outer box (dark; casts the shade inside)
      const mb = (a: number, b: number, c: number, d: number, e: number, f: number) => B.box(mShell, a, b, c, d, e, f, sh);
      mb(M.x0 - 0.06, -0.3, M.z1 - 0.06, M.x1 + 0.06, CEIL + 0.3, M.z1 - 0.003); mb(M.x0 - 0.06, -0.3, M.z1, M.x0 - 0.003, CEIL + 0.3, BB);
      mb(M.x1 + 0.003, -0.3, M.z1, M.x1 + 0.06, CEIL + 0.3, BB); mb(M.x0, CEIL + 0.005, M.z1, M.x1, CEIL + 0.3, BB);
    }
    // ================================================== THE LITTLE WINDOW: reveal, frame + transom, sill + succulent, casing
    {
      const rv = "#f4e8d4", fr = "#fbf3e4";
      B.box(mPaint, WX0, WY0 - 0.004, BB, WX1, WY0, BZ, rv); B.box(mPaint, WX0, WY1, BB, WX1, WY1 + 0.004, BZ, rv);
      B.box(mPaint, WX0 - 0.004, WY0, BB, WX0, WY1, BZ, rv); B.box(mPaint, WX1, WY0, BB, WX1 + 0.004, WY1, BZ, rv);
      const zs = BZ - BA_TH * 0.55, bt2 = 0.05, f = 0.045;
      B.box(mTrim, WX0, WY0, zs - bt2 / 2, WX1, WY0 + f, zs + bt2 / 2, fr); B.box(mTrim, WX0, WY1 - f, zs - bt2 / 2, WX1, WY1, zs + bt2 / 2, fr);
      B.box(mTrim, WX0, WY0, zs - bt2 / 2, WX0 + f, WY1, zs + bt2 / 2, fr); B.box(mTrim, WX1 - f, WY0, zs - bt2 / 2, WX1, WY1, zs + bt2 / 2, fr);
      const ym = WY0 + TRAN_V * (WY1 - WY0);
      B.box(mTrim, WX0, ym - 0.018, zs - bt2 / 2, WX1, ym + 0.018, zs + bt2 / 2, fr);
      const ca = 0.065;
      B.box(mTrim, WX0 - ca, WY1, BZ, WX1 + ca, WY1 + ca, BZ + 0.025, cream);
      B.box(mTrim, WX0 - ca, WY0 - 0.1, BZ, WX0, WY1, BZ + 0.025, cream); B.box(mTrim, WX1, WY0 - 0.1, BZ, WX1 + ca, WY1, BZ + 0.025, cream);
      B.rbox(mTrim, H.windowW + 0.2, 0.045, 0.26, 0.014, TRS((WX0 + WX1) / 2, WY0 - 0.0225, BZ - 0.05), "#fff6e6");
      B.box(mTrim, WX0 - 0.02, WY0 - 0.11, BZ, WX1 + 0.02, WY0 - 0.045, BZ + 0.022, cream);
      // a tiny round SUCCULENT in a terracotta pot at the sill's right end (round leaves only)
      const sx = WX1 - 0.07, sz = BZ + 0.03;
      B.lathe(mPot, [[0, 0], [0.038, 0], [0.046, 0.06], [0.049, 0.07], [0, 0.07]], TRS(sx, WY0, sz), 20, "#d8784a");
      const mLeaf = rimMat("eaBaSucc", { vertexColors: true, rim: 0.8, trans: 0.4 });
      for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2; B.sph(mLeaf, TRS(sx + Math.cos(a) * 0.026, WY0 + 0.088 + (i % 2) * 0.012, sz + Math.sin(a) * 0.026, a, 0, 0, [0.024, 0.034, 0.018]), 10, "#7ab87a"); }
      B.sph(mLeaf, TRS(sx, WY0 + 0.105, sz, 0, 0, 0, [0.022, 0.03, 0.022]), 10, "#8ac88a");
    }
    // ================================================== DRESSING
    {
      // a flat round towel HOOK DISC right of the window + a coral hand towel hanging from it (chest height; no rail, no knob)
      const hx = WX1 + 0.4, hy = 1.62;
      B.cyl(mWood, 0.035, 0.035, 0.018, 24, TRS(hx, hy, BZ + 0.009, 0, Math.PI / 2), "#e0a860");
      const tw = hp("eaBaTowel", { vertexColors: true, shininess: 6, specular: "#201010", side: THREE.DoubleSide });
      const tg = new THREE.PlaneGeometry(0.26, 0.44, 12, 8), tp = tg.getAttribute("position") as THREE.BufferAttribute, tc: number[] = [];
      for (let i = 0; i < tp.count; i++) {
        const x = tp.getX(i), y = tp.getY(i), u = (y + 0.22) / 0.44, fold = 0.014 * Math.sin(x * 38) * (1 - u * 0.7);
        tp.setXYZ(i, x * (0.62 + 0.38 * (1 - u)), y, 0.03 + 0.02 * u + fold);
        const band = Math.abs(y + 0.15) < 0.025 ? 0.86 : 1, k = (0.9 + 0.1 * Math.sin(x * 38)) * band; tc.push(k, k, k);
      }
      tg.setAttribute("color", new THREE.Float32BufferAttribute(tc, 3)); tg.computeVertexNormals();
      B.add(tg, tw, TRS(hx, hy - 0.2, BZ), "#ff8a6a");
      B.rbox(tw, 0.2, 0.05, 0.05, 0.02, TRS(hx, hy - 0.015, BZ + 0.035), "#ff8a6a");
      // a flush round CEILING LIGHT (off; no cord): a frosted dome in a cream rim
      const lx = 0.1, lz = 1.3;
      if (!inWatermarkOf([1, 4], W(lx, CEIL - 0.04, lz), 0.25)) {
        B.cyl(mTrim, 0.17, 0.17, 0.02, 28, TRS(lx, CEIL - 0.01, lz), "#f6ecda");
        B.add(new THREE.SphereGeometry(0.14, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mPaint, TRS(lx, CEIL - 0.02, lz, 0, 0, 0, [1, 0.4, 1]), "#fff8ee");
      }
      // a round leafy PLANT in a pot on the floor in the screen-right corner (round-ended leaves, no sticks)
      const qx = X1 - 0.3, qz = BZ + 0.35;
      B.lathe(mPot, [[0, 0], [0.13, 0], [0.16, 0.28], [0.17, 0.3], [0.17, 0.32], [0, 0.32]], TRS(qx, 0, qz), 28, "#e0866a");
      const mL = rimMat("eaBaLeaf", { vertexColors: true, side: THREE.DoubleSide, rim: 1.0, trans: 0.45 });
      const lgeo = leafGeo(0.36, 0.22, 10, 0.2, 0.16);
      for (let i = 0; i < 11; i++) {
        const q = Math.sin(i * 91.7) * 43758.5, h = q - Math.floor(q);
        const a = (i / 11) * Math.PI * 2 + h * 0.4, up = 0.55 + 0.45 * h;
        const dir = V(Math.cos(a) * (1 - up * 0.6), up, Math.sin(a) * (1 - up * 0.6)), base = V(qx + Math.cos(a) * 0.04, 0.34, qz + Math.sin(a) * 0.04);
        B.add(lgeo, mL, leafAt(base, dir, V(Math.cos(a) * 0.2, 1, Math.sin(a) * 0.2 + 0.5), 0.9 + 0.3 * h), i % 3 === 0 ? "#4e9a5a" : i % 3 === 1 ? "#5aac64" : "#448a50");
      }
    }
    B.build(R, true);
    // ================================================== OUTSIDE (NOINK, unlit, faded inside the watermark corner)
    const card = (tex: THREE.Texture, w: number, h: number, c: THREE.Vector3, transparent: boolean, order: number) => {
      const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: T.clampT(tex), transparent, depthWrite: !transparent, fog: false }), 0.8, transparent);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.copy(c); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; R.add(m); return mat;
    };
    const sg = grow(SKY_D);
    card(T.goldSkyTex(), 2.2 * sg, 2.2 * sg, behind(0.5, 0.42, SKY_D), false, -3);
    const clg = grow(CLOUD_D);
    card(T.cloudsTex("gold"), 2.0 * clg, 1.0 * clg, behind(0.45, 0.78, CLOUD_D), true, 0);
    // THE SUN DISC (between the clouds + the rooftops), facing the hook lens
    const sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.35, 1.2, 1.05), transparent: true, depthWrite: false, fog: false }), 0, true));
    sun.layers.set(NOINK); sun.renderOrder = 1; sun.frustumCulled = false; R.add(sun);
    sun.position.copy(BA_SUN.p); sun.scale.setScalar(BA_SUN.s / 0.72);
    sun.lookAt(REF.x + BATH[0], REF.y + BATH[1], REF.z + BATH[2]);
    // THE ROOFTOPS: texture row ROOF_BASE at the sill (pane v 0); the dip round the sun's column
    const rg = grow(ROOF_D), rw = 2.2 * rg, rh = rw * (T.ROOF_H / T.ROOF_W), ROW = T.ROOF_BASE / T.ROOF_H;
    const dipU = Math.round((0.5 + ((SUN_UV[0] - 0.5) * H.windowW) / 2.2) * 100) / 100;
    card(T.roofsTex("gold", dipU), rw, rh, behind(0.5, 0, ROOF_D).add(V3(0, rh * (ROW - 0.5), 0)), true, 2);
    // the faint glass in the window frame + the mirror's faint cool sheen (mostly see-through: the reflection reads)
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(H.windowW - 0.08, H.windowH - 0.08), new THREE.MeshBasicMaterial({ map: T.glassTex(), transparent: true, depthWrite: false, fog: false, opacity: 0.3 }));
    glass.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, BZ - BA_TH * 0.55 + 0.03); glass.layers.set(NOINK); glass.renderOrder = 5; glass.frustumCulled = false; R.add(glass);
    const mg = new THREE.Mesh(new THREE.PlaneGeometry(H.mirrorW, H.mirrorH), new THREE.MeshBasicMaterial({ map: T.glassTex("mir", 0.2, 0.14), color: C("#eaf4ff"), transparent: true, depthWrite: false, fog: false, opacity: 0.55 }));
    mg.position.set(H.mirror[0], H.mirror[1], BZ - 0.004); mg.layers.set(NOINK); mg.renderOrder = 6; mg.frustumCulled = false; R.add(mg);
    const tint = new THREE.Mesh(new THREE.PlaneGeometry(H.mirrorW, H.mirrorH), new THREE.MeshBasicMaterial({ color: C("#c8dcff"), transparent: true, depthWrite: false, fog: false, opacity: 0.07 }));
    tint.position.set(H.mirror[0], H.mirror[1], BZ - 0.006); tint.layers.set(NOINK); tint.renderOrder = 6; tint.frustumCulled = false; R.add(tint);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number, _cam?: THREE.Camera) { /* static: THE LOOP */ }
}
