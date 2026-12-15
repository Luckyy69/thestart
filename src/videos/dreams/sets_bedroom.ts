// OWNER: agent a (sets). THE BEDROOM (local to BEDROOM; shots 1 + 3, looks "night" <-> "dawn" (THE TIME-LAPSES 48-60, 124-138, 648-664) =
// THE LOOP). A small, CLOSED, cosy cartoon kid's bedroom lit by the WORLD rig (two-tone + the key's shadow map: the low moon / the low dawn
// sun sit behind the back wall and only reach in through THE WINDOW) + lightfx (the window pools, the night-light, haze + motes).
//   SHELL: soft periwinkle STAR WALLPAPER above a deeper-blue panelled WAINSCOT (a cream dado rail), a cream skirting + ceiling cove, warm
//     honey FLOOR BOARDS; baked soft blue AO in the corners; an outer shell (closed for the shadow map: never a floating box set). A flush
//     round ceiling LAMP (off; no cord), a framed STAR picture right of the window (no text).
//   THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) above the bed's foot half: a deep reveal, a chunky white frame + a cross of glazing bars, a
//     deep sill, a white PELMET box (no rod), pink CURTAINS gathered + TIED OPEN with round tie-backs, faint glass. OUTSIDE (all NOINK,
//     unlit, never in the watermark corner): the NIGHT / DAWN sky cards (cross-faded by sets_layout dawnAt: THE TIME-LAPSES), the stars, the
//     soft cloud streaks (THE SKY RACE: they slide only while the clock spins: alarmAt.hours, loop-safe), the far ROOFTOPS + a round tree
//     (night / dawn), and THE MOON DISC + THE SUN DISC: painted discs a few metres behind the window (so they sit INSIDE the pane from every
//     bedroom camera: a disc at infinity would leave the window between C1hook and C1sit). THE TIME-LAPSE to dawn: the moon sinks behind
//     the roofs while the sun rises over them; back to night: the reverse. (looks.ts sets world's own disc sprites to 0.)
//   Keep clear (props' + body's + cast's + fx's): the bed, the nightstand + clock + night-light, the rug, the toy shelf, BEAN's card plane,
//   the bubbles, the FOLLOW board. The watermark corner (inWatermarkOf, every held bedroom camera) = plain wall / ceiling.
import * as THREE from "three";
import { BEDROOM, camAt, alarmAt, smooth } from "./story";
import { BEDD, inWatermarkOf, dawnAt } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts } from "./sets_kit";
import { hm, hp } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_dmkit";
import * as T from "./sets_dmtex";

const H = BEDD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const TH = 0.2;                                // the back wall's thickness (the window reveal)
const DADO = 0.88;                             // the wainscot top
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(BEDROOM[0] + x, BEDROOM[1] + y, BEDROOM[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 3], W(x, y, z), rad, true);
const WX0 = H.window[0] - H.windowW / 2, WX1 = H.window[0] + H.windowW / 2, WY0 = H.window[1] - H.windowH / 2, WY1 = H.window[1] + H.windowH / 2;
/** the window opening (local): [x0, x1, y0, y1, z] */
export const WIN_RECT = [WX0, WX1, WY0, WY1, BZ] as const;
/** the view-out planes (metres behind the back wall's face): the sky card, the stars, THE DISCS, the town */
const SKY_D = 7.5, STAR_D = 7.2, DISC_D = 5.0, TOWN_D = 2.6;
/** the reference lens for the view out = the hook camera C1hook (frame 0 + THE LOOP), LOCAL */
const REF = (() => { const c = camAt(1, 0).pos; return V3(c[0] - BEDROOM[0], c[1] - BEDROOM[1], c[2] - BEDROOM[2]); })();
/** the apparent scale factor of a plane d metres behind the wall (vs the window plane) seen from REF */
const grow = (d: number) => (REF.z - (BZ - d)) / (REF.z - BZ);
/** the point d metres behind the wall on the line from REF through the window point (u, v) (0..1 across / up the opening) */
const behind = (u: number, v: number, d: number) => V3(WX0 + u * (WX1 - WX0), WY0 + v * (WY1 - WY0), BZ).sub(REF).multiplyScalar(grow(d)).add(REF);
// THE DISCS, in window coords (u across, v up the opening; v < 0 = below the sill, hidden): night = the moon in the LEFT pane over the roofs
// (low: below the hook band in C1hook), dawn = the sun in the same pane just over the rooftops (EL 4: a LOW sun). Apparent radii (m at the
// window plane).
const MOON_UV: [number, number] = [0.3, 0.3], SUN_UV: [number, number] = [0.32, 0.27], MOON_R = 0.072, SUN_R = 0.085;
/** THE DISCS at (id, f) (LOCAL positions + alphas + sizes): the time-lapse sinks the moon behind the roofs + raises the sun over them */
export const discAt = (id: number, f: number) => {
  const d = dawnAt(id, f), dm = smooth(d / 0.6), ds = smooth((d - 0.4) / 0.6);
  const moon = behind(MOON_UV[0] - 0.12 * dm, MOON_UV[1] - 0.55 * dm, DISC_D), sun = behind(SUN_UV[0] + 0.1 * (1 - ds), SUN_UV[1] - 0.52 * (1 - ds), DISC_D);
  return { d, moon, moonA: 1 - smooth((d - 0.45) / 0.2), sun, sunA: smooth((d - 0.35) / 0.2), moonS: 2 * MOON_R * grow(DISC_D), sunS: 2 * SUN_R * grow(DISC_D) };
};
/** the view-out reference lens (LOCAL): lightfx billboards the disc blooms from here */
export const VIEW_REF = REF;

const AO = C("#2a3070"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.35, 0.38); add(p.x - X0, 0.5, 0.4); add(X1 - p.x, 0.5, 0.4); add(p.z - BZ, 0.45, 0.3); add(FZ - p.z, 0.6, 0.3); add(CEIL - p.y, 0.35, 0.35);
  if (p.y < 0.05) {   // a soft contact shadow under + round the bed (props' bed stands here)
    const dx = Math.max(H.bedX0 - 0.05 - p.x, 0, p.x - H.bedX1 - 0.1), dz = Math.max(0, p.z - H.bedZ1);
    k = 1 - (1 - k) * (1 - 0.55 * Math.exp(-Math.hypot(dx, dz) / 0.22));
  }
  return WHITE.clone().lerp(AO, Math.min(0.6, k * 0.85));
};
/** a gathered, TIED-BACK curtain: hangs from the pelmet (xa..xb at yTop), pinched toward the tie (xt at yTie), flaring to the hem (yBot) */
const drape = (xa: number, xb: number, xt: number, yTop: number, yTie: number, yBot: number, z: number, seed: number) => {
  const nu = 28, nv = 22, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, y = yTop - (yTop - yBot) * v;
    const pinch = y > yTie ? 1 - ((yTop - y) / (yTop - yTie)) * 0.8 : 0.2 + 0.45 * ((yTie - y) / (yTie - yBot)) ** 1.2;
    const half = ((xb - xa) / 2) * pinch, cx = xt + ((xa + xb) / 2 - xt) * Math.min(1, pinch * 1.05);
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, x = cx - half + 2 * half * u, s = Math.sin(u * 9.5 + seed);
      pos.push(x, y, z + (0.018 + 0.03 * pinch) * s + 0.04 * Math.sin(u * Math.PI));
      const c = 0.74 + 0.26 * (0.5 + 0.5 * s); cl.push(c, c * 0.97, c * 0.98);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, e, c, a, c, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** the faint window glass: two soft diagonal sheen streaks on clear */
const glassTex = () => ctex("dmTGlass", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  for (const [x, w, a] of [[70, 34, 0.16], [130, 12, 0.12]] as [number, number, number][]) {
    g.save(); g.translate(128, 128); g.rotate(-0.6); g.translate(-128, -128);
    const gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, "rgba(230,240,255,0)"); gr.addColorStop(0.5, `rgba(230,240,255,${a})`); gr.addColorStop(1, "rgba(230,240,255,0)");
    g.fillStyle = gr; g.fillRect(x - w, -200, 2 * w, 700); g.restore();
  }
});

export class BedroomShell {
  root = new THREE.Group();
  private skyD: THREE.MeshBasicMaterial; private stars: THREE.MeshBasicMaterial;
  private cloudN: THREE.MeshBasicMaterial; private cloudD: THREE.MeshBasicMaterial; private townD: THREE.MeshBasicMaterial;
  private moon: THREE.Mesh; private sun: THREE.Mesh; private cloudTex: THREE.Texture[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...BEDROOM);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mPaper = hm("dmrPaper", { map: T.repT(T.paperTex(), 1 / 0.6, 1 / 0.6), vertexColors: true });
    const mWain = hm("dmrWain", { map: T.repT(T.wainTex(), 1 / 0.8, 1 / DADO), vertexColors: true });
    const mFloor = hm("dmrFloor", { map: T.repT(T.boardTex(), 1, 1), vertexColors: true });
    const mCeil = hm("dmrCeil", { vertexColors: true }), mTrim = hm("dmrTrim", { vertexColors: true }), mShell = hm("dmrShell", { vertexColors: true });
    const mWood = hp("dmrWood", { vertexColors: true, shininess: 30, specular: "#5a4030" }), mPaint = hm("dmrPaint", { vertexColors: true });
    const mCloth = hm("dmrCloth", { vertexColors: true, side: THREE.DoubleSide });
    // ================================================== SHELL
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.25, (p) => ao(p).multiply(C("#eee6f4"))), mCeil);
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const lo = holes.map((h) => [h[0], h[1], Math.max(0, h[2]), Math.min(DADO, h[3])] as [number, number, number, number]).filter((h) => h[3] > h[2]);
      const hi = holes.map((h) => [h[0], h[1], Math.max(DADO, h[2]), Math.min(CEIL, h[3])] as [number, number, number, number]).filter((h) => h[3] > h[2]);
      B.add(surf(o, U, Y, u0, u1, 0, DADO, lo, 0.15, ao), mWain);
      B.add(surf(o, U, Y, u0, u1, DADO, CEIL, hi, 0.15, ao), mPaper);
    };
    wall(V(0, 0, BZ), X, X0, X1, [[WX0, WX1, WY0, WY1]]);
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wall(V(X1, 0, 0), Z, BZ, FZ);
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // the dado rail, the skirting, the ceiling cove (cream, round every wall)
    const cream = "#f6ecda";
    B.box(mTrim, X0, DADO - 0.02, BZ, X1, DADO + 0.035, BZ + 0.03, cream); B.box(mTrim, X0, 0, BZ, X1, 0.11, BZ + 0.022, cream);
    B.box(mTrim, X0, CEIL - 0.08, BZ, X1, CEIL, BZ + 0.06, cream);
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) {
      B.box(mTrim, x, DADO - 0.02, BZ, x + s * 0.03, DADO + 0.035, FZ, cream); B.box(mTrim, x, 0, BZ, x + s * 0.022, 0.11, FZ, cream); B.box(mTrim, x, CEIL - 0.08, BZ, x + s * 0.06, CEIL, FZ, cream);
    }
    B.box(mTrim, X0, DADO - 0.02, FZ - 0.03, X1, DADO + 0.035, FZ, cream); B.box(mTrim, X0, 0, FZ - 0.022, X1, 0.11, FZ, cream); B.box(mTrim, X0, CEIL - 0.08, FZ - 0.06, X1, CEIL, FZ, cream);
    // the outer shell (closed for the key's shadow map): the holed back slab, sides, front, roof, floor
    const sh = "#2a2a4a";
    B.add(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), [rectPts(WX0, WX1, WY0, WY1)], (u, v) => V(u, v, BZ - TH)), mShell, undefined, sh);
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, CEIL + 0.005, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.004, FZ + WT, sh);
    // ================================================== THE WINDOW: reveal, frame, bars, sill, pelmet, curtains, glass
    {
      const rv = "#e6e2f6", fr = "#fffaf0", f = 0.08, dz = 0.04;
      B.box(mPaint, WX0, WY0 - 0.004, BZ - TH, WX1, WY0, BZ, rv); B.box(mPaint, WX0, WY1, BZ - TH, WX1, WY1 + 0.004, BZ, rv);
      B.box(mPaint, WX0 - 0.004, WY0, BZ - TH, WX0, WY1, BZ, rv); B.box(mPaint, WX1, WY0, BZ - TH, WX1 + 0.004, WY1, BZ, rv);
      B.box(mTrim, WX0 - f, WY1, BZ, WX1 + f, WY1 + f, BZ + dz, fr);
      for (const x of [WX0 - f, WX1]) B.box(mTrim, x, WY0, BZ, x + f, WY1, BZ + dz, fr);
      // the sash frame + a cross of glazing bars (set back in the reveal)
      const zs = BZ - TH * 0.55, b = 0.04, bt = 0.05;
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX1, WY0 + 0.055, zs + bt / 2, fr); B.box(mTrim, WX0, WY1 - 0.055, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      B.box(mTrim, WX0, WY0, zs - bt / 2, WX0 + 0.055, WY1, zs + bt / 2, fr); B.box(mTrim, WX1 - 0.055, WY0, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      const xm = (WX0 + WX1) / 2, ym = WY0 + H.windowH * 0.58;
      B.box(mTrim, xm - b / 2, WY0, zs - bt / 2, xm + b / 2, WY1, zs + bt / 2, fr);
      B.box(mTrim, WX0, ym - b / 2, zs - bt / 2, WX1, ym + b / 2, zs + bt / 2, fr);
      // the deep sill + its apron
      B.rbox(mTrim, H.windowW + 0.28, 0.05, 0.18, 0.016, TRS(xm, WY0 - 0.025, BZ + 0.06), fr);
      B.box(mTrim, WX0 - 0.03, WY0 - 0.13, BZ, WX1 + 0.03, WY0 - 0.05, BZ + 0.026, fr);
      // the PELMET (a white box with a pink band; no rod, no cords)
      const py = WY1 + 0.2, pa = WX0 - 0.3, pb = WX1 + 0.3;
      B.rbox(mTrim, pb - pa, 0.17, 0.16, 0.03, TRS(xm, py, BZ + 0.08), fr);
      B.rbox(mPaint, pb - pa - 0.04, 0.04, 0.02, 0.01, TRS(xm, py - 0.03, BZ + 0.162), "#f2a0b8");
      // the curtains: soft pink, gathered + TIED OPEN both sides (round cream tie-backs)
      const mCur = hm("dmrCurtain", { vertexColors: true, side: THREE.DoubleSide, color: C("#ffa0bc") });
      const yt = WY0 + 0.32, yb = WY0 - 0.3, ytop = py - 0.08;
      const leftOk = ![ytop - 0.1, yt, (yt + yb) / 2].some((y) => corner(WX0 - 0.06, y, BZ + 0.1, 0.12));
      if (leftOk) B.add(drape(pa + 0.04, WX0 + 0.1, WX0 - 0.1, ytop, yt, yb, BZ + 0.1, 0.3), mCur);
      B.add(drape(WX1 - 0.1, pb - 0.04, WX1 + 0.1, ytop, yt, yb, BZ + 0.1, 1.7), mCur);
      // the tie-backs: a soft cream fabric BAND round each gathered curtain + a round button (no cords, no rings)
      for (const x of leftOk ? [WX0 - 0.1, WX1 + 0.1] : [WX1 + 0.1]) {
        B.rbox(mCloth, 0.17, 0.06, 0.13, 0.025, TRS(x, yt, BZ + 0.11), "#fff0dc");
        B.sph(mCloth, TRS(x, yt, BZ + 0.18, 0, 0, 0, [0.03, 0.03, 0.015]), 12, "#ffd23a");
      }
    }
    // ================================================== DRESSING
    {
      // a framed STAR picture right of the window (no words)
      const px = WX1 + 0.62, py = 1.58;
      if (!corner(px, py, BZ, 0.3)) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.425), hm("dmrStarPic", { map: T.starPicTex() }));
        m.position.set(px, py, BZ + 0.034); m.receiveShadow = true; R.add(m);
        B.rbox(mWood, 0.42, 0.505, 0.03, 0.012, TRS(px, py, BZ + 0.016), "#f6ecda");
      }
      // a flush round CEILING LAMP (off; no cord): a frosted dome in a cream rim
      const lx = -0.2, lz = 0.9;
      if (!corner(lx, CEIL - 0.06, lz, 0.25)) {
        B.cyl(mTrim, 0.2, 0.2, 0.025, 28, TRS(lx, CEIL - 0.012, lz), "#f6ecda");
        B.add(new THREE.SphereGeometry(0.17, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mPaint, TRS(lx, CEIL - 0.024, lz, 0, 0, 0, [1, 0.45, 1]), "#fff4e4");
      }
    }
    B.build(R, true);
    // ================================================== OUTSIDE (NOINK, unlit, faded inside the watermark corner)
    const clamp = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };
    const card = (tex: THREE.Texture, w: number, h: number, c: THREE.Vector3, transparent: boolean, order: number) => {
      const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: this.cloudTex.includes(tex) ? tex : clamp(tex), transparent, depthWrite: !transparent, fog: false }), 0.8, transparent);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.copy(c); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; R.add(m); return mat;
    };
    const sg = grow(SKY_D), skyC = behind(0.5, 0.5, SKY_D);
    card(T.skyTex("night"), 3.6 * sg, 2.8 * sg, skyC, false, -3);
    this.skyD = card(T.skyTex("dawn"), 3.6 * sg, 2.8 * sg, skyC.clone().add(V(0, 0, 0.05)), true, -2);
    const stg = grow(STAR_D);
    this.stars = card(T.starsTex(), 3.4 * stg, 2.4 * stg, behind(0.5, 0.75, STAR_D), true, -1);
    const clg = grow(STAR_D - 0.3), clC = behind(0.5, 0.62, STAR_D - 0.3);
    const cl = (k: "night" | "dawn") => { const t = T.repT(T.cloudsTex(k), 1, 1); t.wrapT = THREE.ClampToEdgeWrapping; this.cloudTex.push(t); return t; };
    this.cloudN = card(cl("night"), 3.4 * clg, 1.7 * clg, clC, true, 0);
    this.cloudD = card(cl("dawn"), 3.4 * clg, 1.7 * clg, clC.clone().add(V(0, 0, 0.02)), true, 0);
    // the discs (between the clouds + the town: the roofs hide them as they set / rise)
    const disc = (tex: THREE.Texture, col: THREE.Color) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, depthWrite: false, fog: false }), 0, true));
      m.layers.set(NOINK); m.renderOrder = 1; m.frustumCulled = false; R.add(m); return m;
    };
    this.moon = disc(T.moonTex(), new THREE.Color(1.2, 1.2, 1.25));
    this.sun = disc(T.sunTex(), new THREE.Color(1.3, 1.15, 1.02));
    // the town: its roofline low in the pane (the far roofs + the round tree just over the sill)
    const tg = grow(TOWN_D), tw = 2.4 * tg, th = tw / 2, tc = behind(0.5, 0.1, TOWN_D).add(V(0, th * (0.5 - 0.62), 0));   // texture row 0.62 (the mid roofs) at pane v 0.1
    card(T.townTex("night"), tw, th, tc, true, 2);
    this.townD = card(T.townTex("dawn"), tw, th, tc.clone().add(V(0, 0, 0.02)), true, 3);
    // faint glass in the sash (a cool sheen: NOINK, barely there)
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(H.windowW - 0.1, H.windowH - 0.1), new THREE.MeshBasicMaterial({ map: glassTex(), transparent: true, depthWrite: false, fog: false, opacity: 0.6 }));
    glass.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, BZ - TH * 0.55 + 0.03); glass.layers.set(NOINK); glass.renderOrder = 5; glass.frustumCulled = false; R.add(glass);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    const D = discAt(id, f), d = D.d;
    this.skyD.opacity = d; this.townD.opacity = smooth((d - 0.2) / 0.6);
    this.stars.opacity = 1 - smooth(d / 0.5); this.cloudN.opacity = 0.5 * (1 - d); this.cloudD.opacity = 0.75 * d;
    // THE SKY RACE: the clouds slide only while the clock's hands spin (alarmAt.hours: 3 -> 7 -> 27; 27 == 3 mod 24: loop-safe)
    const hrs = alarmAt(id, t).hours, off = ((((hrs % 24) + 24) % 24) / 24) * 3;
    for (const tx of this.cloudTex) tx.offset.x = off;
    // the discs face the view-out reference lens (a flat card: no shimmer as the camera glides)
    const face = (m: THREE.Mesh) => m.lookAt(REF.x + BEDROOM[0], REF.y + BEDROOM[1], REF.z + BEDROOM[2]);
    this.moon.position.copy(D.moon); this.moon.scale.setScalar(D.moonS * 2.6); (this.moon.material as THREE.MeshBasicMaterial).opacity = D.moonA; face(this.moon);
    this.sun.position.copy(D.sun); this.sun.scale.setScalar(D.sunS * 3.0); (this.sun.material as THREE.MeshBasicMaterial).opacity = D.sunA; face(this.sun);
    this.moon.visible = D.moonA > 0.01; this.sun.visible = D.sunA > 0.01;
    void cam;
  }
}
