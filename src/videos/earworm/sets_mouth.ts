// OWNER: agent a (sets). BACKSTAGE (local to MOUTH; shot 4: look "stage"). The FIXED shell of the little theatre inside BEAN's mouth, lit by
// the WORLD rig (the low sun 270 / 6 sits OUTSIDE behind the lips and only pours in through the opening: a backlight, long shadows toward
// the lens) + lightfx (the spot, the footlights, the beams between the teeth, the marquee bulbs).
//   SHELL: deep red-velvet walls with soft gathered DRAPES along both sides, a cream + gold WING FLAT each side at the back, the front wall
//     behind every camera; the PALATE: a soft quilted red-velvet barrel VAULT springing from MO_SPRING up to MO_CEIL with gold theatre ribs
//     (cute, never anatomical: no ridges, nothing wet); a dark velvet pit floor under the stage (the stage itself is body's).
//   THE BACK = THE PROSCENIUM: THE LIPS: a fat soft rose rounded-rectangle frame round the opening (LIPS_C, LIPS_W x LIPS_H) with a glossy
//     highlight, a lined tunnel through the thick back wall; THE UPPER TEETH: eight big rounded cream glossy tooth blocks hanging from the top of
//     the opening down to TEETH_TOP_Y (chunky, clean); a row of warm MARQUEE BULBS along the upper lip (visible sources, glowed by lightfx).
//   OUTSIDE: his sunny kitchen from mouth height (a soft painted view) with THE LOW SUN low in its window, seen between the teeth from both
//     stage cameras (MOUTH_SUN_P: the visible source; lightfx blooms it).
//   THE LAMP: a gold lighting TRUSS across the house hung from the palate on two rods, THE SPOTLIGHT can on a yoke at STAGE_LAMP aimed at the
//     singer (a glowing lens: lightfx adds the halo + the soft cone; NO hard beam lines).
//   NOT yours (body's: they BOUNCE with the jaw): the stage floor, the LOWER teeth, the footlights, the mic stand, the side curtain, the horns
//     (their mounts hang from the vault: kept clear).
// The watermark corner (top-left of C4stage, C4singer + the glide) = plain velvet / vault only.
import * as THREE from "three";
import { MOUTH, cycSin } from "./story";
import { MOUTHD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, funnel, curtain } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import * as P from "./sets_ewpaint";

const H = MOUTHD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
/** the side walls rise straight to MO_SPRING, then the palate vaults across to MO_CEIL */
export const MO_SPRING = 1.72;
const TH = 0.25;   // the back wall's thickness (the lips tunnel)
const PIT_Y = -0.3;
const LX0 = H.lips[0] - H.lipsW / 2, LX1 = H.lips[0] + H.lipsW / 2, LY0 = H.lips[1] - H.lipsH / 2, LY1 = H.lips[1] + H.lipsH / 2;
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(MOUTH[0] + x, MOUTH[1] + y, MOUTH[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([4], W(x, y, z), rad);
const HX = (X1 - X0) / 2, XC = (X0 + X1) / 2;
/** the palate's height at x (a half-ellipse barrel vault across the room) */
export const palateY = (x: number) => MO_SPRING + (CEIL - MO_SPRING) * Math.sqrt(Math.max(0, 1 - ((x - XC) / HX) ** 2));
/** THE VIEW OUT (local): the painted kitchen plane behind the lips + THE LOW SUN painted in its window (lightfx blooms it) */
const VIEW_Z = BZ - 3, VIEW_W = 6, VIEW_H = 3, VIEW_CY = 1.0;
export const MOUTH_SUN_P = new THREE.Vector3((P.MOUTH_VIEW.sunU - 0.5) * VIEW_W, VIEW_CY + VIEW_H / 2 - P.MOUTH_VIEW.sunV * VIEW_H, VIEW_Z + 0.02);
export const MOUTH_SUN_R = P.MOUTH_VIEW.sunR * VIEW_W;
/** the marquee bulbs along the upper lip (local centres) */
export const MARQUEE: THREE.Vector3[] = [];
const AO = C("#6a2a5a"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.5, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y - PIT_Y, 0.45, 0.5); add(p.x - X0, 0.55, 0.4); add(X1 - p.x, 0.55, 0.4); add(p.z - BZ, 0.5, 0.3); add(FZ - p.z);
  return WHITE.clone().lerp(AO, Math.min(0.7, k * 0.9));
};
/** a rounded-rectangle outline (ccw), centre (cu, cv), half sizes (a, b), corner radius r */
const rrPts = (cu: number, cv: number, a: number, b: number, r: number, seg = 10) => {
  const out: THREE.Vector2[] = [], cs: [number, number, number][] = [[a - r, -b + r, -Math.PI / 2], [a - r, b - r, 0], [-a + r, b - r, Math.PI / 2], [-a + r, -b + r, Math.PI]];
  for (const [x, y, a0] of cs) for (let i = 0; i <= seg; i++) { const t = a0 + (i / seg) * (Math.PI / 2); out.push(new THREE.Vector2(cu + x + Math.cos(t) * r, cv + y + Math.sin(t) * r)); }
  return out;
};

export class MouthShell {
  root = new THREE.Group();
  private drapes: THREE.Group[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...MOUTH);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0);
    const vel = P.velvetTex();
    const mWall = hm("ewmWall", { map: rep2(vel, 1 / 0.5, 1), vertexColors: true });
    const mVault = hm("ewmVault", { map: rep2(P.palateTex(), 1 / 0.8, 1 / 0.8), vertexColors: true, side: THREE.DoubleSide });
    const mShell = hm("ewmShell", { vertexColors: true }), mPit = hm("ewmPit", { vertexColors: true }), mLip = hp("ewmLip", { vertexColors: true, shininess: 30, specular: C("#704050") });
    const mTooth = hp("ewmTooth", { vertexColors: true, shininess: 60, specular: C("#909090"), emissive: C("#857654") })   /* cam pass: creamier under the red stage light */, mGold = hp("ewmGold", { vertexColors: true, shininess: 70 });
    const mFlat = hm("ewmFlat", { vertexColors: true }), mTun = hm("ewmTunnel", { vertexColors: true, side: THREE.DoubleSide }), mIron = hm("ewmIron", { vertexColors: true });
    // ================================================== SHELL: pit floor, velvet side + front walls, the back wall with the lips opening
    const wallSurf = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number) => {
      const st = 0.25, nu = Math.ceil((u1 - u0) / st), nv = Math.ceil((MO_SPRING + 0.05 - PIT_Y) / st), pos: number[] = [], uv: number[] = [], cl: number[] = [], idx: number[] = [];
      const N = new THREE.Vector3().crossVectors(U, Y);
      for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
        const u = u0 + ((u1 - u0) * i) / nu, v = PIT_Y + ((MO_SPRING + 0.05 - PIT_Y) * j) / nv, p = o.clone().addScaledVector(U, u).addScaledVector(Y, v);
        pos.push(p.x, p.y, p.z); uv.push(u, v); const c = ao(p); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, b, c, a, c, e); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals();
      void N; B.add(g, mWall);
    };
    wallSurf(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wallSurf(V(X1, 0, 0), V(0, 0, 1), BZ, FZ);
    wallSurf(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    B.add(new THREE.PlaneGeometry(X1 - X0, FZ - BZ).rotateX(-Math.PI / 2).translate(XC, PIT_Y, (BZ + FZ) / 2), mPit, undefined, "#4a1424");
    // the back wall: velvet with the rounded lips opening (to the vault's height), its tunnel, the outer face
    const open = rrPts(H.lips[0], H.lips[1], H.lipsW / 2, H.lipsH / 2, 0.36, 10);
    const outline: THREE.Vector2[] = [];
    for (let i = 0; i <= 40; i++) { const x = X1 - ((X1 - X0) * i) / 40; outline.push(new THREE.Vector2(x, palateY(x) + 0.02)); }
    outline.push(new THREE.Vector2(X0, PIT_Y), new THREE.Vector2(X1, PIT_Y));
    outline.reverse();
    {
      const g = shapeWall(outline, [open], (u, v) => V(u, v, BZ)), p = g.getAttribute("position") as THREE.BufferAttribute, cl: number[] = [];
      for (let i = 0; i < p.count; i++) { const c = ao(V(p.getX(i), p.getY(i), p.getZ(i))); cl.push(c.r, c.g, c.b); }
      g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      B.add(g, mWall);
    }
    B.add(funnel(open, open, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#c84060");
    const outer = shapeWall(rectPts(X0 - WT, X1 + WT, PIT_Y - 0.1, CEIL + 0.3), [open], (u, v) => V(u, v, BZ - TH));
    { const ix = outer.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, flip: number[] = []; for (let i = 0; i < a.length; i += 3) flip.push(a[i], a[i + 2], a[i + 1]); outer.setIndex(flip); outer.computeVertexNormals(); } }
    B.add(outer, mShell, undefined, "#c84060");
    // the closed outer shell (the sun's shadow map: light only through the lips)
    B.box(mShell, X0 - WT, PIT_Y - 0.1, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, "#6a1428"); B.box(mShell, X1 + 0.003, PIT_Y - 0.1, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#6a1428");
    B.box(mShell, X0 - WT, PIT_Y - 0.1, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, "#6a1428"); B.box(mShell, X0 - WT, CEIL + 0.05, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, "#6a1428");
    B.box(mShell, X0 - WT, PIT_Y - 0.12, BZ - TH, X1 + WT, PIT_Y - 0.003, FZ + WT, "#3a0a18");
    // ================================================== THE PALATE VAULT (a quilted velvet barrel) + gold ribs + a gold cornice
    {
      const nx = 44, nz = Math.ceil((FZ - BZ) / 0.12), pos: number[] = [], uv: number[] = [], cl: number[] = [], idx: number[] = [];
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz, y = palateY(x), p = V(x, y, z);
        pos.push(x, y, z);
        // uv in metres along the arc (approx) + along z
        const arc = Math.asin(Math.max(-1, Math.min(1, (x - XC) / HX))) * ((HX + (CEIL - MO_SPRING)) / 2);
        uv.push(arc, z);
        const c = WHITE.clone().lerp(AO, Math.min(0.5, 0.45 * Math.exp(-(y - MO_SPRING) / 0.25) + 0.35 * Math.exp(-(FZ - z) / 0.6))); cl.push(c.r, c.g, c.b); void p;
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mVault);
      for (const z of [BZ + 0.08, -0.15, 1.3, 2.75, 4.2]) {
        const pts: THREE.Vector3[] = [];
        for (let i = 0; i <= 40; i++) { const x = X0 + 0.02 + ((X1 - X0 - 0.04) * i) / 40; pts.push(V(x, palateY(x) - 0.03, z)); }
        B.tube(mGold, pts, 0.03, 80, "#e8b440", 8);
      }
      for (const x of [X0, X1]) B.box(mGold, x - 0.05 * Math.sign(x), MO_SPRING - 0.06, BZ, x + 0.0, MO_SPRING, FZ, "#d8a030");
      for (const x of [X0, X1]) B.box(mGold, x - 0.075 * Math.sign(x), MO_SPRING - 0.1, BZ, x, MO_SPRING - 0.07, FZ, "#c88a28");
    }
    // ================================================== THE LIPS (a fat soft rose frame round the opening) + THE UPPER TEETH + the marquee bulbs
    {
      const ring = rrPts(H.lips[0], H.lips[1], H.lipsW / 2 + 0.07, H.lipsH / 2 + 0.07, 0.42, 14).map((p) => V(p.x, p.y, BZ + 0.05));
      const curve = new THREE.CatmullRomCurve3(ring, true);
      B.add(new THREE.TubeGeometry(curve, 160, 0.16, 16, true), mLip, TRS(0, 0, 0, 0, 0, 0, [1, 1, 0.7]).premultiply(TRS(0, 0, BZ * 0.3)), "#e8607a");
      // a glossy highlight streak along the upper lip
      const hl: THREE.Vector3[] = [];
      for (let i = 0; i <= 20; i++) { const x = LX0 + 0.3 + ((LX1 - LX0 - 0.6) * i) / 20; hl.push(V(x, LY1 + 0.14 + 0.025 * Math.sin((i / 20) * Math.PI), BZ + 0.13)); }
      B.tube(mLip, hl, 0.025, 40, "#ffb0c0", 8);
      // the cupid's bow dip in the middle of the upper lip
      B.sph(mLip, TRS(H.lips[0], LY1 + 0.04, BZ + 0.08, 0, 0, 0, [0.14, 0.08, 0.08]), 14, "#d84a68");
      // THE UPPER TEETH: eight chunky rounded blocks (the two front ones a touch bigger), hanging from behind the lip to TEETH_TOP_Y
      const n = 8, gap = 0.035, ws = [0.9, 0.95, 1.0, 1.18, 1.18, 1.0, 0.95, 0.9], tot = ws.reduce((a, b) => a + b, 0), span = LX1 - LX0 - 0.3;
      let x = LX0 + 0.15;
      for (let i = 0; i < n; i++) {
        const w = (span * ws[i]) / tot, top = LY1 + 0.1, bot = H.teethTopY + (i === 3 || i === 4 ? -0.03 : 0), cx = x + w / 2;
        B.rbox(mTooth, w - gap, top - bot, 0.12, Math.min(0.07, (w - gap) / 2 - 0.005), TRS(cx, (top + bot) / 2, BZ + 0.02), "#fffaf0", 3);
        x += w;
      }
      // the marquee bulbs along the upper lip (warm, glowing: lightfx adds their halos)
      const bm = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.3, 0.85), fog: false });
      for (let i = 0; i < 11; i++) {
        const t = i / 10, bx = LX0 + 0.1 + (LX1 - LX0 - 0.2) * t, by = LY1 + 0.32 + 0.05 * Math.sin(Math.PI * t);
        if (corner(bx, by, BZ + 0.1, 0.06)) continue;
        B.cyl(mGold, 0.022, 0.026, 0.04, 10, TRS(bx, by, BZ + 0.06, 0, Math.PI / 2), "#c89030");
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), bm); b.position.set(bx, by, BZ + 0.1); b.layers.set(NOINK); R.add(b);
        MARQUEE.push(V(bx, by, BZ + 0.1));
      }
    }
    // ================================================== THE DRAPES (gathered velvet along both side walls) + the WING FLATS
    {
      const mDrape = hm("ewmDrape", { map: rep2(vel, 1 / 0.5, 1), vertexColors: true, side: THREE.DoubleSide });
      for (const side of [-1, 1]) {
        const za = BZ + 0.9, zb = FZ - 0.3, g = curtain(-zb, -za, PIT_Y, MO_SPRING - 0.08, 0, 0.05, 11, side * 1.7);
        if (side > 0) { const p = g.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) p.setX(i, -p.getX(i)); g.computeVertexNormals(); }
        const m = new THREE.Mesh(g, mDrape);
        const grp = new THREE.Group(); grp.position.set(side < 0 ? X0 + 0.1 : X1 - 0.1, 0, 0); grp.rotation.y = side < 0 ? Math.PI / 2 : -Math.PI / 2;
        m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; grp.add(m); R.add(grp); this.drapes.push(grp);
        // a gold tie-back rope on each drape
        B.torus(mGold, 0.06, 0.018, TRS(side < 0 ? X0 + 0.14 : X1 - 0.14, 0.95, za + 0.5, Math.PI / 2), "#e8b440");
      }
      // the wing flats: cream panels with a gold border + a painted ♪ star, standing at the back corners (outside the lips)
      for (const side of [-1, 1]) {
        const x0 = side < 0 ? X0 + 0.05 : LX1 + 0.25, x1 = side < 0 ? LX0 - 0.25 : X1 - 0.05, z = BZ + 0.45, y1 = MO_SPRING - 0.15;
        if (x1 - x0 < 0.2) continue;
        B.box(mFlat, x0, PIT_Y, z - 0.03, x1, y1, z, "#f6e4c8");
        B.box(mGold, x0, PIT_Y, z, x0 + 0.04, y1, z + 0.015, "#e8b440"); B.box(mGold, x1 - 0.04, PIT_Y, z, x1, y1, z + 0.015, "#e8b440");
        B.box(mGold, x0, y1 - 0.04, z, x1, y1, z + 0.015, "#e8b440");
        const sx = (x0 + x1) / 2, sy = 1.05;
        const sh = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + Math.PI / 2, r = k % 2 ? 0.07 : 0.16; if (k) sh.lineTo(Math.cos(a) * r, Math.sin(a) * r); else sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
        B.add(new THREE.ShapeGeometry(sh), mFlat, TRS(sx, sy, z + 0.005), "#ffd23a");
      }
    }
    // ================================================== THE LIGHTING TRUSS + THE SPOTLIGHT at STAGE_LAMP (aimed at the singer)
    {
      const [lx, ly, lz] = H.lamp, ty = ly + 0.17, tx0 = X0 + 0.2, tx1 = X1 - 0.2;
      // a triangular gold truss across the house (two top chords + a bottom chord + zig-zag lacing), hung on two rods from the vault
      const ch = [V(0, 0.05, -0.05), V(0, 0.05, 0.05), V(0, -0.05, 0)];
      for (const c of ch) B.rod(mGold, V(tx0, ty + c.y, lz + c.z), V(tx1, ty + c.y, lz + c.z), 0.012, 8, "#e0a838");
      for (let i = 0, nn = 28; i < nn; i++) {
        const xa = tx0 + ((tx1 - tx0) * i) / nn, xb = tx0 + ((tx1 - tx0) * (i + 1)) / nn, a = ch[i % 2], b = ch[2];
        B.rod(mGold, V(xa, ty + a.y, lz + a.z), V(xb, ty + b.y, lz + b.z), 0.006, 6, "#d89a30");
      }
      for (const x of [tx0 + 0.4, tx1 - 0.4]) B.rod(mIron, V(x, ty + 0.05, lz), V(x, palateY(x) - 0.01, lz), 0.008, 6, "#3a2a2a");
      // the spotlight can on a yoke, aimed at the singer's chest
      const aim = V(H.singer[0], 0.55, H.singer[2]), L = V(lx, ly, lz), d = aim.clone().sub(L).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), d), M = new THREE.Matrix4().compose(L, q, V(1, 1, 1));
      B.rod(mIron, V(lx, ty - 0.05, lz), V(lx, ly + 0.09, lz), 0.012, 8, "#2a2228");
      B.add(new THREE.TorusGeometry(0.11, 0.012, 8, 24, Math.PI), mIron, new THREE.Matrix4().multiplyMatrices(TRS(lx, ly, lz, Math.atan2(d.x, d.z) + Math.PI / 2), TRS(0, 0, 0, 0, 0, Math.PI)), "#2a2228");
      B.add(new THREE.CylinderGeometry(0.08, 0.095, 0.26, 20), mIron, M, "#3a3038");
      B.add(new THREE.CylinderGeometry(0.105, 0.105, 0.03, 20), mGold, new THREE.Matrix4().multiplyMatrices(M, TRS(0, 0.13, 0)), "#e8b440");
      B.add(new THREE.CylinderGeometry(0.05, 0.08, 0.06, 16), mIron, new THREE.Matrix4().multiplyMatrices(M, TRS(0, -0.15, 0)), "#3a3038");
      for (let k = 0; k < 4; k++) B.add(new THREE.BoxGeometry(0.1, 0.005, 0.07), mIron, new THREE.Matrix4().multiplyMatrices(M, new THREE.Matrix4().multiplyMatrices(TRS(0, 0.15, 0, (k * Math.PI) / 2), TRS(0, 0.0, 0.12, 0, -0.5))), "#2a2228");
      const lens = new THREE.Mesh(new THREE.CircleGeometry(0.085, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.0, 1.75, 1.2), fog: false }));
      lens.applyMatrix4(new THREE.Matrix4().multiplyMatrices(M, TRS(0, 0.147, 0, 0, -Math.PI / 2))); lens.layers.set(NOINK); R.add(lens);
    }
    // ================================================== OUTSIDE: his sunny kitchen + THE LOW SUN in its window (the painted view)
    {
      const view = new THREE.Mesh(new THREE.PlaneGeometry(VIEW_W, VIEW_H), new THREE.MeshBasicMaterial({ map: P.mouthViewTex(), fog: false }));
      view.position.set(0, VIEW_CY, VIEW_Z); view.layers.set(NOINK); view.frustumCulled = false; R.add(view);
    }
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, f: number) {
    // the drapes breathe a little with the warm air from the lips (shot 4 is between two hard cuts: any smooth motion is safe)
    this.drapes.forEach((d, i) => { d.rotation.z = 0.006 * cycSin(f, 2, i * 0.4); });
  }
}
