// OWNER: agent a (sets). THE PORCH (local to PORCH; shot 3, looks "porchDay" -> "sunset" 398-424). The wooden porch of a little sky-blue
// cottage, lit by the WORLD rig (the low sun beyond the house corner, screen-right + behind: the house throws its long cool shade over the
// deck, the open garden beyond the corner glows) + world's sky + THE SUN DISC sprite (looks.ts places it in the sky beyond the house corner).
//   THE DECK: honey planks (top at PO_DECK_Y), a chunky front edge board + a side board, two low wide steps down to the garden at the far
//     left (never in front of grandpa); NO railing, NO posts in front of grandpa.
//   THE HOUSE: sky-blue CLAPBOARD along the wall (z PO_WALL_Z) to the corner (x PO_HOUSE_X1: a cream corner board), the side wall running back,
//     a cream-trimmed window with coral curtains + a FLOWER BOX, a coral door (flat panels, a flat round knob disc), THE EAVE (a cream soffit to
//     PO_EAVE_Z + a chunky fascia) and a steep plum-shingle roof (it fills the top of the frame: the watermark corner = eave / roof, never sky).
//     One round cream porch post only at the FAR LEFT corner (the right corner hangs free: the sky slot + THE SUN DISC stay open).
//   THE GARDEN: painted grass, round bushes + little flower dots, stepping stones from the steps.
//   FAR HILLS: three soft layered silhouettes (green / sage / blue-grey by day -> plum / violet / rose at sunset: sunAt.porch).
//   THE APPLE TREE (TREE_C, screen-right beyond the deck): a chunky tapered trunk, a big lumpy leafy crown, and ONE leafy BRANCH reaching over
//     the deck edge to BRANCH_TIP above-right of grandpa's head; THE APPLE (cast) hangs from it at APPLE_HANG: the branch bends with the
//     apple's own sway (story appleAt: the same formula) so the stem never parts from it, and springs up a touch once the apple drops (584).
//     The crown sways with flapAt.breeze (THE MEME).
//   RACING CLOUDS (THE YEARS FLY BY 398-424): soft puffy cloud cards high in the sky, drifting slowly and RACING with sunAt.clouds (an
//     integral of the envelope: no jumps), white by day -> peach-pink at sunset. NOINK, corner-guarded.
//   Keep clear: THE ROCKING CHAIR (props'), grandpa (head), THE EAR RULER (body's), the FOLLOW board, the apple's fall line, every camera.
import * as THREE from "three";
import { PORCH, FPS, flapAt, sunAt, appleAt, k1, smooth } from "./story";
import { POD } from "./sets_layout";
import { Bat, TRS, V3, surf, hm, hp, rimMat, cornerGuard, lump, curtain } from "./sets_eakit";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import * as T from "./sets_eatex";

const H = POD;
const GY = -0.32;                                   // the garden ground (below the deck top)
const WZ = H.wallZ, HX = H.houseX1, EY = H.eaveY, EZ = H.eaveZ, DX0 = H.x0, DX1 = H.x1, DZ1 = H.edgeZ;
const HX0 = -7.5, ROOF_RIDGE_Y = 5.1, ROOF_RIDGE_Z = -4.2, BACK_Z = -8.1;
const C = (h: string) => new THREE.Color(h);
/** the window + door on the house wall (local) */
// (window + door sit far enough left that no casing / sill sliver lands on the close-ups' left edge)
const WIN = { x0: -2.15, x1: -1.35, y0: 0.95, y1: 1.85 }, DOOR = { x0: -3.4, x1: -2.5, y1: 2.08 };
/** the branch (local): its base in the crown -> BRANCH_TIP; the apple's stem point */
const BR_BASE = V3(H.tree[0] - 0.25, 2.48, H.tree[2] + 0.05);
const BR_PTS = [BR_BASE, V3(1.45, 2.44, 0.18), V3(0.9, 2.38, 0.25), V3(H.appleHang[0], H.appleHang[1] + 0.115, H.appleHang[2]), V3(...H.branchTip)];
/** the apple's sway (exactly story appleAt's x sway) */
const appleSway = (t: number) => { const f = t * FPS; return f < 584 ? 0.01 * Math.sin(((f - 388) / 22) * Math.PI * 2) * (1 + 2 * flapAt(t).breeze) : 0; };

/** a two-tone Lambert whose vertices bend with uSway (x) / uLift (y), weighted along the branch (0 at its base x .. 1 from the apple on) */
const swayU = { uSway: { value: 0 }, uLift: { value: 0 } };
const bendMat = (key: string, o: THREE.MeshLambertMaterialParameters) => {
  const m = twoTone(new THREE.MeshLambertMaterial(o)), prev = m.onBeforeCompile.bind(m), prevKey = m.customProgramCacheKey.bind(m);
  const xa = BR_BASE.x - 0.1, xb = H.appleHang[0] + 0.05;
  m.onBeforeCompile = (sh, r) => {
    prev(sh, r);
    sh.uniforms.uSway = swayU.uSway; sh.uniforms.uLift = swayU.uLift;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nuniform float uSway; uniform float uLift;")
      .replace("#include <begin_vertex>", `#include <begin_vertex>
{ float bw = smoothstep(${xa.toFixed(3)}, ${xb.toFixed(3)}, transformed.x); transformed.x += uSway * bw; transformed.y += uLift * bw * bw; }`);
  };
  m.customProgramCacheKey = () => prevKey() + "_eaBend" + key;
  return m;
};

export class PorchShell {
  root = new THREE.Group();
  private crown = new THREE.Group();
  private grass!: THREE.MeshLambertMaterial;
  private hills: { m: THREE.MeshBasicMaterial; day: THREE.Color; dusk: THREE.Color }[] = [];
  private clouds: { m: THREE.Mesh; b: number; e: number; d: number; s: number }[] = [];
  private cloudMats: THREE.MeshBasicMaterial[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...PORCH);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const white = () => C("#ffffff");
    const mSiding = hm("eaPoSiding", { map: T.repT(T.sidingTex(), 1, 1 / 1.2), vertexColors: true });
    const mDeck = hm("eaPoDeck", { map: T.repT(T.deckTex(), 1, 1), vertexColors: true });
    const mGrass = hm("eaPoGrass", { map: T.repT(T.grassTex(), 1 / 3, 1 / 3), vertexColors: true });
    this.grass = mGrass;
    const mRoof = hm("eaPoRoof", { map: T.repT(T.shingleTex(), 1, 1), vertexColors: true });
    const mTrim = hm("eaPoTrim", { vertexColors: true }), mPaint = hm("eaPoPaint", { vertexColors: true });
    const mWood = hp("eaPoWood", { vertexColors: true, shininess: 24, specular: "#4a3020" });
    const mLeaf = rimMat("eaPoLeaf", { vertexColors: true, rim: 1.1, trans: 0.4 });
    const cream = "#fbf3e4";
    // ================================================== THE GARDEN GROUND (big, painted grass) + stepping stones + bushes + flowers
    B.add(surf(V(0, GY, 0), X, V(0, 0, -1), -160, 160, -160, 160, [], 40, () => white()), mGrass);
    for (const [x, z, s] of [[-1.62, 1.35, 1], [-1.4, 1.85, 0.9], [-1.7, 2.35, 1.05], [-1.35, 2.9, 0.95]] as [number, number, number][]) {
      B.cyl(mPaint, 0.17 * s, 0.19 * s, 0.04, 20, TRS(x, GY + 0.01, z, 0, 0, 0, [1, 1, 0.75]), "#d8ccb8");
    }
    const bush = (x: number, z: number, r: number, seed: number, col: string) => {
      B.add(lump(r, r * 0.8, r * 0.9, seed, 0.14, 18, true), mLeaf, TRS(x, GY, z), col);
      for (let i = 0; i < 5; i++) { const a = seed * 1.7 + i * 1.3; B.sph(mPaint, TRS(x + Math.cos(a) * r * 0.7, GY + r * (0.45 + 0.2 * Math.sin(a * 2)), z + Math.sin(a) * r * 0.55 + r * 0.25, 0, 0, 0, 0.04), 8, i % 2 ? "#ffb3c8" : "#fff0a0"); }
    };
    bush(2.9, -1.1, 0.55, 3, "#5aa84a"); bush(3.6, -2.4, 0.7, 7, "#4e9a44"); bush(1.95, -2.6, 0.5, 11, "#62b04e");
    bush(4.4, 0.9, 0.6, 13, "#5aa84a"); bush(-3.6, 1.6, 0.55, 17, "#4e9a44"); bush(5.6, -3.8, 0.9, 19, "#58a24a");
    // ================================================== THE DECK (top, edge boards, steps)
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), DX0, DX1, -DZ1, -WZ, [], 0.5, () => white()), mDeck);
    const dk = "#a8723e";
    B.box(mWood, DX0, GY, DZ1 - 0.02, DX1 + 0.04, 0.012, DZ1 + 0.05, dk);
    B.box(mWood, DX1 - 0.02, GY, WZ, DX1 + 0.05, 0.012, DZ1 + 0.05, dk);
    B.box(mWood, DX0 - 0.05, GY, WZ, DX0 + 0.02, 0.012, DZ1 + 0.05, dk);
    const sx0 = -2.35, sx1 = -1.25;
    B.box(mWood, sx0, GY, DZ1 + 0.05, sx1, -0.1, DZ1 + 0.33, "#c88e52"); B.box(mWood, sx0, GY, DZ1 + 0.33, sx1, -0.21, DZ1 + 0.6, "#c88e52");
    // ================================================== THE HOUSE: wall + side wall, window, flower box, door, corner board
    const hw = V(0, 0, WZ);
    B.add(surf(hw, X, Y, HX0, HX, 0, EY + 0.02, [[WIN.x0, WIN.x1, WIN.y0, WIN.y1], [DOOR.x0, DOOR.x1, 0, DOOR.y1]], 0.3, () => white()), mSiding);
    B.add(surf(V(HX, 0, 0), V(0, 0, -1), Y, -WZ, -BACK_Z, GY, EY + 0.02, [], 0.4, () => white()), mSiding);
    // the gable end above the side wall (siding) up to the roof line
    {
      const s = new THREE.Shape([new THREE.Vector2(BACK_Z, EY), new THREE.Vector2(WZ, EY), new THREE.Vector2(ROOF_RIDGE_Z, ROOF_RIDGE_Y - 0.12)]);
      const g = new THREE.ShapeGeometry(s), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i); uv.setXY(i, u, v); p.setXYZ(i, HX, v, u); }
      g.computeVertexNormals(); B.add(g, hm("eaPoSidingG", { map: T.repT(T.sidingTex(), 1, 1 / 1.2), vertexColors: true, side: THREE.DoubleSide }), undefined, "#ffffff");
    }
    // the foundation band under the side wall (cream)
    B.box(mTrim, HX - 0.02, GY, BACK_Z, HX + 0.03, 0.02, WZ, "#e8dcc8");
    // the corner boards (cream)
    B.box(mTrim, HX - 0.1, 0, WZ - 0.02, HX + 0.025, EY, WZ + 0.03, cream);
    // the WINDOW: casing, sill, 4 panes (muntins), glass, a dim warm room behind with coral curtains
    {
      const ca = 0.07, d = 0.03;
      B.box(mTrim, WIN.x0 - ca, WIN.y1, WZ, WIN.x1 + ca, WIN.y1 + ca + 0.02, WZ + d, cream);
      B.box(mTrim, WIN.x0 - ca, WIN.y0, WZ, WIN.x0, WIN.y1, WZ + d, cream); B.box(mTrim, WIN.x1, WIN.y0, WZ, WIN.x1 + ca, WIN.y1, WZ + d, cream);
      B.rbox(mTrim, WIN.x1 - WIN.x0 + 0.22, 0.05, 0.1, 0.015, TRS((WIN.x0 + WIN.x1) / 2, WIN.y0 - 0.025, WZ + 0.04), cream);
      const xm = (WIN.x0 + WIN.x1) / 2, ym = (WIN.y0 + WIN.y1) / 2, zz = WZ - 0.06;
      B.box(mTrim, xm - 0.018, WIN.y0, zz, xm + 0.018, WIN.y1, zz + 0.03, cream); B.box(mTrim, WIN.x0, ym - 0.018, zz, WIN.x1, ym + 0.018, zz + 0.03, cream);
      for (const [a, b] of [[WIN.x0, WIN.x0 + 0.04], [WIN.x1 - 0.04, WIN.x1]]) B.box(mTrim, a, WIN.y0, zz - 0.08, b, WIN.y1, zz + 0.03, cream);
      B.box(mTrim, WIN.x0, WIN.y0, zz - 0.08, WIN.x1, WIN.y0 + 0.04, zz + 0.03, cream); B.box(mTrim, WIN.x0, WIN.y1 - 0.04, zz - 0.08, WIN.x1, WIN.y1, zz + 0.03, cream);
      B.box(mPaint, WIN.x0 - 0.05, WIN.y0 - 0.05, WZ - 0.45, WIN.x1 + 0.05, WIN.y1 + 0.05, WZ - 0.44, "#6a5a7a");
      const cg = curtain(WIN.x0 + 0.02, WIN.x0 + 0.22, WIN.y0 + 0.02, WIN.y1 - 0.02, WZ - 0.3, 0.02, 60, 1.1);
      B.add(cg, hm("eaPoCurtain", { vertexColors: true, side: THREE.DoubleSide, color: C("#f08a6a") }));
      const cg2 = curtain(WIN.x1 - 0.22, WIN.x1 - 0.02, WIN.y0 + 0.02, WIN.y1 - 0.02, WZ - 0.3, 0.02, 60, 2.3);
      B.add(cg2, hm("eaPoCurtain", { vertexColors: true, side: THREE.DoubleSide, color: C("#f08a6a") }));
      // THE FLOWER BOX under the sill (a solid coral box + round flower heads + round leaves)
      const fx0 = WIN.x0 - 0.04, fx1 = WIN.x1 + 0.04;
      B.rbox(mWood, fx1 - fx0, 0.16, 0.18, 0.02, TRS((fx0 + fx1) / 2, WIN.y0 - 0.16, WZ + 0.1), "#e8765e");
      for (let i = 0; i < 9; i++) {
        const x = fx0 + 0.06 + (i / 8) * (fx1 - fx0 - 0.12), q = Math.sin(i * 12.9) * 4375.5, h = q - Math.floor(q);
        B.sph(mLeaf, TRS(x, WIN.y0 - 0.05 + 0.02 * h, WZ + 0.1, 0, 0, 0, [0.06, 0.05, 0.06]), 10, "#5aa84a");
        B.sph(mPaint, TRS(x + 0.02, WIN.y0 + 0.01 + 0.04 * h, WZ + 0.13, 0, 0, 0, 0.035), 10, ["#ff8ab0", "#ffd23a", "#ffffff"][i % 3]);
      }
    }
    // the DOOR (coral, flat panels, a flat round knob disc), its casing + a cream step board
    {
      const ca = 0.07, d = 0.03;
      B.box(mTrim, DOOR.x0 - ca, DOOR.y1, WZ, DOOR.x1 + ca, DOOR.y1 + ca + 0.02, WZ + d, cream);
      B.box(mTrim, DOOR.x0 - ca, 0, WZ, DOOR.x0, DOOR.y1, WZ + d, cream); B.box(mTrim, DOOR.x1, 0, WZ, DOOR.x1 + ca, DOOR.y1, WZ + d, cream);
      B.box(mWood, DOOR.x0, 0, WZ - 0.05, DOOR.x1, DOOR.y1, WZ - 0.02, "#e8765e");
      const pw = (DOOR.x1 - DOOR.x0 - 0.18) / 2;
      for (const [px, py, ph] of [[DOOR.x0 + 0.06 + pw / 2, 1.45, 0.75], [DOOR.x1 - 0.06 - pw / 2, 1.45, 0.75], [DOOR.x0 + 0.06 + pw / 2, 0.5, 0.65], [DOOR.x1 - 0.06 - pw / 2, 0.5, 0.65]]) {
        B.rbox(mWood, pw, ph, 0.02, 0.02, TRS(px, py, WZ - 0.015), "#f08a72");
      }
      B.cyl(mWood, 0.035, 0.035, 0.015, 20, TRS(DOOR.x1 - 0.1, 1.05, WZ - 0.01, 0, Math.PI / 2), "#e8b84a");
    }
    // THE EAVE: soffit (cream, underside), fascia, the steep plum-shingle roof, the barge board; ONE post at the far left
    {
      const EX1 = HX + 0.15;
      B.add(surf(V(0, EY, 0), X, Z, HX0, EX1, WZ, EZ, [], 0.5, () => white()), mTrim);
      B.box(mTrim, HX0, EY - 0.06, EZ - 0.08, EX1, EY + 0.16, EZ, cream);
      B.box(mTrim, HX0, EY - 0.02, WZ, EX1, EY + 0.02, WZ + 0.05, "#f0e4d0");
      const z0 = EZ + 0.03, y0 = EY + 0.12, L = Math.hypot(ROOF_RIDGE_Z - z0, ROOF_RIDGE_Y - y0), dir = V(0, ROOF_RIDGE_Y - y0, ROOF_RIDGE_Z - z0).normalize();
      B.add(surf(V(0, y0, z0), X, dir, HX0, EX1, 0, L, [], 0.5, () => white()), mRoof);
      const back = V(0, y0 - ROOF_RIDGE_Y, BACK_Z - 0.3 - ROOF_RIDGE_Z), LB = back.length(); back.normalize();
      B.add(surf(V(0, ROOF_RIDGE_Y, ROOF_RIDGE_Z), X, back, HX0, EX1, 0, LB, [], 0.8, () => white()), mRoof);
      // the barge board along the gable (chunky cream)
      B.rod(mTrim, V(EX1, y0 - 0.02, z0), V(EX1, ROOF_RIDGE_Y + 0.04, ROOF_RIDGE_Z), 0.06, 4, cream);
      B.box(mTrim, EX1 - 0.05, ROOF_RIDGE_Y - 0.05, ROOF_RIDGE_Z - 0.08, EX1 + 0.05, ROOF_RIDGE_Y + 0.08, ROOF_RIDGE_Z + 0.08, cream);
      B.cyl(mTrim, 0.075, 0.085, EY, 20, TRS(DX0 + 0.22, EY / 2, EZ - 0.16), cream);
      B.cyl(mTrim, 0.11, 0.11, 0.06, 20, TRS(DX0 + 0.22, 0.03, EZ - 0.16), cream);
    }
    // ================================================== THE APPLE TREE: trunk + root flare (static), crown (sways), the BRANCH (bends)
    {
      const tx = H.tree[0], tz = H.tree[2];
      const mBark = hp("eaPoBark", { vertexColors: true, shininess: 8, specular: "#201810" });
      B.lathe(mBark, [[0, 0], [0.3, 0], [0.2, 0.12], [0.16, 0.5], [0.14, 1.4], [0.13, 2.1], [0.1, 2.5], [0, 2.5]], TRS(tx, GY, tz, 0, 0.04, -0.05), 16, "#8a5a3a");
      // the crown (lumpy leafy masses; its own group so it can sway)
      const cb = new Bat(), cc = V(tx + 0.15, 3.0, tz - 0.15);
      const blobs: [number, number, number, number, string][] = [[0, 0, 0, 0.95, "#5aa84a"], [-0.75, -0.25, 0.25, 0.7, "#62b04e"], [0.7, -0.15, 0.1, 0.75, "#4e9a44"],
        [0.1, 0.6, -0.1, 0.7, "#66b452"], [-0.35, 0.35, 0.45, 0.55, "#6ab858"], [0.4, 0.25, 0.55, 0.55, "#5aa84a"], [-0.6, -0.45, -0.5, 0.6, "#4a9040"]];
      blobs.forEach(([x, y, z, r, col], i) => cb.add(lump(r, r * 0.88, r, 23 + i * 7, 0.12, 20, false), mLeaf, TRS(cc.x + x, cc.y + y, cc.z + z), col));
      this.crown.position.set(tx, 2.2, tz); this.root.add(this.crown);
      const cg = new THREE.Group(); cg.position.set(-tx, -2.2, -tz); this.crown.add(cg);
      cb.build(cg, true);
      // THE BRANCH: tapered segments + joint knuckles + leaf tufts (none near the apple); bends with the apple's sway
      const bb = new Bat(), mBr = bendMat("eaPoBranch", { vertexColors: true }), mBl = bendMat("eaPoBrLeaf", { vertexColors: true });
      const rads = [0.075, 0.06, 0.045, 0.034, 0.026];
      for (let i = 0; i < BR_PTS.length - 1; i++) { bb.rod(mBr, BR_PTS[i], BR_PTS[i + 1], rads[i], 10, "#7a4e30", rads[i + 1]); bb.sph(mBr, TRS(BR_PTS[i + 1].x, BR_PTS[i + 1].y, BR_PTS[i + 1].z, 0, 0, 0, rads[i + 1]), 10, "#7a4e30"); }
      bb.sph(mBr, TRS(BR_PTS[0].x, BR_PTS[0].y, BR_PTS[0].z, 0, 0, 0, rads[0]), 10, "#7a4e30");
      // a short stem stub down to the apple's stem top (cast draws the apple + its own stem)
      bb.rod(mBr, V(H.appleHang[0], H.appleHang[1] + 0.115, H.appleHang[2]), V(H.appleHang[0], H.appleHang[1] + 0.085, H.appleHang[2]), 0.012, 8, "#6a4028");
      const tufts: [number, number, number, number][] = [[H.branchTip[0] + 0.05, H.branchTip[1] + 0.03, H.branchTip[2] + 0.02, 0.085], [0.66, 2.47, 0.24, 0.15], [1.12, 2.52, 0.2, 0.17], [1.62, 2.55, 0.15, 0.19]];
      tufts.forEach(([x, y, z, r], i) => bb.add(lump(r * 1.3, r, r, 41 + i * 5, 0.14, 16, false), mBl, TRS(x, y, z), i % 2 ? "#5aa84a" : "#66b452"));
      // two round leaves by the apple's stem (above it, never over it)
      for (const [x, y, a] of [[H.appleHang[0] + 0.07, H.appleHang[1] + 0.135, -0.5], [H.appleHang[0] - 0.08, H.appleHang[1] + 0.14, 0.6]] as [number, number, number][]) {
        bb.sph(mBl, TRS(x, y, H.appleHang[2] + 0.01, 0, 0, a, [0.055, 0.025, 0.035]), 10, "#5aa84a");
      }
      bb.build(this.root, true);
    }
    B.build(R, true);
    // ================================================== FAR HILLS (unlit painted silhouettes; colour turn with sunAt.porch)
    const hill = (z: number, base: number, amp: number, seed: number, day: string, dusk: string, order: number) => {
      const s = new THREE.Shape(), xa = -260, xb = 260, n = 90;
      s.moveTo(xa, GY - 2);
      for (let i = 0; i <= n; i++) {
        const x = xa + ((xb - xa) * i) / n, y = base + amp * (0.55 * Math.sin(x * 0.021 + seed) + 0.3 * Math.sin(x * 0.053 + seed * 2.1) + 0.15 * Math.sin(x * 0.11 + seed * 3.7));
        s.lineTo(x, y);
      }
      s.lineTo(xb, GY - 2); s.closePath();
      const m = new THREE.MeshBasicMaterial({ color: C(day), toneMapped: false, fog: true });
      const me = new THREE.Mesh(new THREE.ShapeGeometry(s, 4), m); me.position.z = z; me.renderOrder = order; me.frustumCulled = false; R.add(me);
      this.hills.push({ m, day: C(day), dusk: C(dusk) });
    };
    hill(-150, 7.5, 5, 1.3, "#a8c4da", "#c890b4", -2);
    hill(-95, 4.2, 3.4, 4.1, "#88b896", "#9a7ab0", -1);
    hill(-55, 1.6, 2.0, 2.2, "#6aa85e", "#7a6a9e", 0);
    // ================================================== RACING CLOUDS (NOINK cards high in the sky, facing the porch lens)
    const cdef: [number, number, number, number, number][] = [[262, 9, 90, 14, 1], [275, 13, 110, 18, 2], [288, 7, 80, 12, 3], [300, 11, 100, 16, 4], [248, 12, 95, 15, 5], [312, 8, 85, 13, 6], [236, 8, 90, 13, 7]];
    for (const [b, e, d, s, seed] of cdef) {
      const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: T.cloudTex(seed), transparent: true, depthWrite: false, fog: false, toneMapped: false, color: C("#ffffff") }), 0, true);
      this.cloudMats.push(mat);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s / 2), mat);
      m.layers.set(NOINK); m.renderOrder = -1; m.frustumCulled = false; R.add(m);
      this.clouds.push({ m, b, e, d, s });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number, f: number, _cam?: THREE.Camera) {
    const Fl = flapAt(t), k = sunAt(t).porch;
    // the lawn dims + cools at sunset (no bright green under a low sun)
    const gk = smooth(k); this.grass.color.setRGB(1 - 0.5 * gk, 1 - 0.6 * gk, 1 - 0.4 * gk);
    // the crown's sway (a gentle idle + the meme's breeze)
    const idle = 0.004 * Math.sin(t * 1.7), br = Fl.breeze;
    this.crown.rotation.z = idle + 0.016 * br * Math.sin(t * 7.5);
    this.crown.rotation.x = 0.008 * br * Math.sin(t * 5.3 + 1);
    // the branch bends with the apple's sway; springs up a touch once the apple drops (584)
    const A = appleAt(t);
    swayU.uSway.value = appleSway(t) + (A.drop > 0 ? 0 : 0.004 * br * Math.sin(t * 9));
    const ff = f - 584;
    swayU.uLift.value = ff > 0 ? 0.03 * (1 - Math.exp(-ff / 3)) * (1 - 0.6 * Math.exp(-ff / 9) * Math.cos(ff * 0.7)) : 0;
    // the hills' colour turn (THE YEARS FLY BY)
    const u = smooth(k);
    for (const h of this.hills) h.m.color.copy(h.day).lerp(h.dusk, u);
    // THE RACING CLOUDS: a slow drift + the race (the integral of sunAt.clouds), right -> left across the sky
    let race = 0;
    for (let q = 388; q < f; q++) race += k1(q, [[398, 0], [404, 1], [418, 1], [426, 0]]);
    const shift = 0.03 * Math.max(0, f - 388) + 1.4 * race;           // degrees
    const ox = 0.6, oy = 1.4, oz = 3.2;
    const tint = C("#ffffff").lerp(C("#ffc8b0"), u);
    for (const c of this.clouds) {
      let b = c.b + shift; b = 226 + ((((b - 226) % 100) + 100) % 100);      // wrap within 226..326 (out of view while wrapping)
      const rb = (b * Math.PI) / 180, re = (c.e * Math.PI) / 180;
      c.m.position.set(ox + Math.cos(rb) * Math.cos(re) * c.d, oy + Math.sin(re) * c.d, oz + Math.sin(rb) * Math.cos(re) * c.d);
      c.m.lookAt(PORCH[0] + ox, PORCH[1] + oy, PORCH[2] + oz);
    }
    for (const m of this.cloudMats) m.color.copy(tint);
  }
}
