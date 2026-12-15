// OWNER: agent a (sets). THE HOTEL ROOM (local to ROOM; shots 1 + 3, looks "dusk" <-> "night" (THE TIME-LAPSES 98-122, 646-662) = THE LOOP).
// A small, CLOSED, cosy, GENERIC cartoon hotel room lit by the WORLD rig (two-tone + the key's shadow map: the low sunset sun / the moon sit
// behind the back wall and only reach in through THE WINDOW) + lightfx (the window pools, the bedside lamp, the city glow, haze + motes).
//   SHELL: warm greige GRASSCLOTH walls, a teal vertical-CHANNEL upholstered ACCENT WALL behind the bed (x0 .. AX1, with a slim walnut edge),
//     a plum lattice hotel CARPET, cream skirting + a ceiling cove, a flat ceiling with a flush round light (off) and a curtain POCKET over the
//     window; baked soft AO; an outer shell (closed for the shadow map: never a floating box set).
//   THE WINDOW (WINDOW_C, WINDOW_W x WINDOW_H) above the bed's foot half: a deep plaster reveal, a slim charcoal frame + one mullion (right of
//     the sun), a walnut sill; sill-length curtains (clear of the bed): OCHRE velvet drapes TIED OPEN with round brass tie-backs + white
//     sheers. OUTSIDE (all NOINK, unlit, faded in the watermark corner): the DUSK / NIGHT sky cards (cross-faded by sets_layout dawnAt = the
//     dusk amount: THE TIME-LAPSES), the stars, soft cloud streaks (THE SKY RACE: they slide only while the clock spins: clockAt.hours,
//     loop-safe), THE CITY SKYLINE (generic flat towers, two depths, dusk = violet silhouettes with gold rims / night = navy) + its LIT
//     WINDOWS on two loop-safe twinkle layers, and THE SUN DISC + THE MOON DISC painted a few metres behind the pane (inside it from every
//     room camera). THE TIME-LAPSE into the night: the sun sinks behind the towers while the moon rises over them; back to dusk: the reverse.
//   THE DOOR (DOOR_C, DOOR_W x DOOR_H) right of the window: a walnut hotel door (two inset panels) in a dark casing, a FLAT round brass knob
//     at KNOB (the "DO NOT DISTURB" hanger hangs on it: body's HANGER_C), a peephole dot (no number, no text).
//   DRESSING: a framed abstract hill print right of the door (no text), a flush ceiling light (off).
//   Keep clear (props' + body's + cast's + fx's): the bed + headboard, the nightstand + lamp + key fob, the wall clock (on the accent wall),
//   the hanger, BEAN's card plane, the FOLLOW board. The watermark corner (inWatermarkOf, every held room camera) = plain wall / ceiling.
import * as THREE from "three";
import { ROOM, camAt, clockAt, cycSin, smooth } from "./story";
import { ROOMD, inWatermarkOf, dawnAt } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts } from "./sets_kit";
import { hm, hp } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, cornerGuard } from "./sets_dmkit";
import { moonTex, sunTex } from "./sets_dmtex";
import * as T from "./sets_httex";

const H = ROOMD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
const TH = 0.2;                                // the back wall's thickness (the window reveal)
/** the accent wall's right edge (behind the bed head; the clock hangs on it) */
export const AX1 = -0.62;
const ACC_T = 0.03;                            // the accent panel's thickness (the clock sits at BZ + 0.05: in front of it)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(ROOM[0] + x, ROOM[1] + y, ROOM[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([1, 3], W(x, y, z), rad, true);
const WX0 = H.window[0] - H.windowW / 2, WX1 = H.window[0] + H.windowW / 2, WY0 = H.window[1] - H.windowH / 2, WY1 = H.window[1] + H.windowH / 2;
const DX0 = H.door[0] - H.doorW / 2, DX1 = H.door[0] + H.doorW / 2, DY1 = H.door[1] + H.doorH;
/** THE DOOR KNOB (local): a flat round brass knob on the door's left side, under the hanger's hole (body HANGER_C) */
export const KNOB = V3(H.hanger[0], H.hanger[1] + 0.15, BZ + 0.035);
/** the window opening (local): [x0, x1, y0, y1, z] */
export const WIN_RECT = [WX0, WX1, WY0, WY1, BZ] as const;
/** the view-out planes (metres behind the back wall's face): the sky card, the stars, THE DISCS, the city */
const SKY_D = 7.5, STAR_D = 7.2, DISC_D = 5.0, CITY_D = 2.6;
/** the reference lens for the view out = the hook camera C1hook (frame 0 + THE LOOP), LOCAL */
const REF = (() => { const c = camAt(1, 0).pos; return V3(c[0] - ROOM[0], c[1] - ROOM[1], c[2] - ROOM[2]); })();
/** the apparent scale factor of a plane d metres behind the wall (vs the window plane) seen from REF */
const grow = (d: number) => (REF.z - (BZ - d)) / (REF.z - BZ);
/** the point d metres behind the wall on the line from REF through the window point (u, v) (0..1 across / up the opening) */
const behind = (u: number, v: number, d: number) => V3(WX0 + u * (WX1 - WX0), WY0 + v * (WY1 - WY0), BZ).sub(REF).multiplyScalar(grow(d)).add(REF);
// THE DISCS, in window coords (u across, v up the opening; v < 0.1 = behind the towers / below the sill): dusk = THE SUN low over the
// towers left of the mullion (it sinks into the gap between the near roofs); night = THE MOON high in the pane (right of centre, clear of
// the mullion). Apparent radii (m at the window plane).
const SUN_UV: [number, number] = [0.4, 0.38], SUN_SET: [number, number] = [0.45, -0.08];
const MOON_UV: [number, number] = [0.6, 0.72], MOON_LOW: [number, number] = [0.66, -0.05];
const MOON_R = 0.065, SUN_R = 0.085;
/** the mullion's u (window coords) */
const MULL_U = 0.82;
/** THE DISCS at (id, f) (LOCAL positions + alphas + sizes): the time-lapse sinks the sun behind the towers + raises the moon over them */
export const discAt = (id: number, f: number) => {
  const d = dawnAt(id, f), ds = smooth(d / 0.75), dm = smooth((d - 0.25) / 0.75);
  const sun = behind(SUN_SET[0] + (SUN_UV[0] - SUN_SET[0]) * ds, SUN_SET[1] + (SUN_UV[1] - SUN_SET[1]) * ds, DISC_D);
  const moon = behind(MOON_UV[0] + (MOON_LOW[0] - MOON_UV[0]) * dm, MOON_UV[1] + (MOON_LOW[1] - MOON_UV[1]) * dm, DISC_D);
  return { d, moon, moonA: 1 - smooth((d - 0.55) / 0.3), sun, sunA: smooth((d - 0.12) / 0.3), moonS: 2 * MOON_R * grow(DISC_D), sunS: 2 * SUN_R * grow(DISC_D) };
};
/** the view-out reference lens (LOCAL): lightfx billboards the disc blooms from here */
export const VIEW_REF = REF;

const AO = C("#3a2c50"), WHITE = C("#ffffff");
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.35, 0.34); add(p.x - X0, 0.5, 0.36); add(X1 - p.x, 0.5, 0.36); add(p.z - BZ, 0.45, 0.28); add(FZ - p.z, 0.6, 0.3); add(CEIL - p.y, 0.35, 0.3);
  if (p.y < 0.05) {   // a soft contact shadow under + round the bed (props' bed stands here)
    const dx = Math.max(H.bedX0 - 0.05 - p.x, 0, p.x - H.bedX1 - 0.1), dz = Math.max(0, p.z - H.bedZ1);
    k = 1 - (1 - k) * (1 - 0.55 * Math.exp(-Math.hypot(dx, dz) / 0.22));
  }
  return WHITE.clone().lerp(AO, Math.min(0.6, k * 0.85));
};
/** a gathered, TIED-BACK drape: hangs from the pocket (xa..xb at yTop), pinched toward the tie (xt at yTie), flaring to the hem (yBot) */
const drape = (xa: number, xb: number, xt: number, yTop: number, yTie: number, yBot: number, z: number, seed: number, folds = 9.5) => {
  const nu = 28, nv = 22, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const v = j / nv, y = yTop - (yTop - yBot) * v;
    const pinch = y > yTie ? 1 - ((yTop - y) / (yTop - yTie)) * 0.72 : 0.28 + 0.4 * ((yTie - y) / (yTie - yBot)) ** 1.2;
    const half = ((xb - xa) / 2) * pinch, cx = xt + ((xa + xb) / 2 - xt) * Math.min(1, pinch * 1.05);
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, x = cx - half + 2 * half * u, s = Math.sin(u * folds + seed);
      pos.push(x, y, z + (0.018 + 0.03 * pinch) * s + 0.04 * Math.sin(u * Math.PI));
      const c = 0.72 + 0.28 * (0.5 + 0.5 * s); cl.push(c, c * 0.97, c * 0.96);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, e, c, a, c, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** a straight gathered SHEER panel (soft wavy folds), xa..xb, yTop..yBot at z */
const sheer = (xa: number, xb: number, yTop: number, yBot: number, z: number, seed: number) => {
  const nu = 24, nv = 6, pos: number[] = [], cl: number[] = [], idx: number[] = [];
  for (let j = 0; j <= nv; j++) {
    const y = yTop - ((yTop - yBot) * j) / nv;
    for (let i = 0; i <= nu; i++) {
      const u = i / nu, s = Math.sin(u * 14 + seed);
      pos.push(xa + (xb - xa) * u, y, z + 0.014 * s); const c = 0.86 + 0.14 * (0.5 + 0.5 * s); cl.push(c, c, c);
    }
  }
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * (nu + 1) + i, b = a + 1, c = a + nu + 2, e = a + nu + 1; idx.push(a, e, c, a, c, b); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
};
/** the faint window glass: two soft diagonal sheen streaks on clear */
const glassTex = () => ctex("htTGlassSheen", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256);
  for (const [x, w, a] of [[70, 34, 0.14], [130, 12, 0.1]] as [number, number, number][]) {
    g.save(); g.translate(128, 128); g.rotate(-0.6); g.translate(-128, -128);
    const gr = g.createLinearGradient(x - w, 0, x + w, 0); gr.addColorStop(0, "rgba(230,240,255,0)"); gr.addColorStop(0.5, `rgba(230,240,255,${a})`); gr.addColorStop(1, "rgba(230,240,255,0)");
    g.fillStyle = gr; g.fillRect(x - w, -200, 2 * w, 700); g.restore();
  }
});

export class RoomShell {
  root = new THREE.Group();
  private skyD: THREE.MeshBasicMaterial; private stars: THREE.MeshBasicMaterial;
  private cloudN: THREE.MeshBasicMaterial; private cloudD: THREE.MeshBasicMaterial; private cityD: THREE.MeshBasicMaterial;
  private litA: THREE.MeshBasicMaterial; private litB: THREE.MeshBasicMaterial;
  private moon: THREE.Mesh; private sun: THREE.Mesh; private cloudTex: THREE.Texture[] = [];
  constructor() {
    const R = this.root;
    R.position.set(...ROOM);
    const B = new Bat(), V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const mWall = hm("htrWall", { map: T.repT(T.wallTex(), 1, 1), vertexColors: true });
    const mCarpet = hm("htrCarpet", { map: T.repT(T.carpetTex(), 1 / 0.8, 1 / 0.8), vertexColors: true });
    const mAcc = hm("htrAccent", { map: T.repT(T.accentTex(), 1 / 0.9, 1), vertexColors: true });
    const mCeil = hm("htrCeil", { vertexColors: true }), mTrim = hm("htrTrim", { vertexColors: true }), mShell = hm("htrShell", { vertexColors: true });
    const mWood = hp("htrWood", { vertexColors: true, shininess: 30, specular: "#5a4030" }), mPaint = hm("htrPaint", { vertexColors: true });
    const mBrass = hp("htrBrass", { vertexColors: true, shininess: 70, specular: "#fff0c0" });
    const mFrame = hp("htrFrame", { vertexColors: true, shininess: 40, specular: "#8090a0" });
    // ================================================== SHELL
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mCarpet);
    B.add(surf(V(0, CEIL, 0), X, Z, X0, X1, BZ, FZ, [], 0.25, (p) => ao(p).multiply(C("#fbf4ea"))), mCeil);
    const wall = (o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) =>
      B.add(surf(o, U, Y, u0, u1, 0, CEIL, holes, 0.15, ao), mWall);
    wall(V(0, 0, BZ), X, AX1, X1, [[WX0, WX1, WY0, WY1]]);
    wall(V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    wall(V(X1, 0, 0), Z, BZ, FZ);
    wall(V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // THE ACCENT WALL: the teal channel-upholstered panel behind the bed (floor to cove), a slim walnut edge on its open side
    B.add(surf(V(0, 0, BZ + ACC_T), X, Y, X0, AX1, 0, CEIL - 0.09, [], 0.15, (p) => ao(p).lerp(WHITE, 0.25)), mAcc);
    B.box(mWood, AX1, 0, BZ, AX1 + 0.025, CEIL - 0.09, BZ + ACC_T + 0.012, "#7a4a2e");
    // the skirting (cream; walnut under the accent), the ceiling cove (cream, round every wall)
    const cream = "#f8f0e2";
    B.box(mTrim, AX1, 0, BZ, X1, 0.1, BZ + 0.022, cream); B.box(mWood, X0, 0, BZ + ACC_T, AX1, 0.08, BZ + ACC_T + 0.015, "#5a3820");
    B.box(mTrim, X0, CEIL - 0.09, BZ, X1, CEIL, BZ + 0.06, cream);
    for (const [x, s] of [[X0, 1], [X1, -1]] as [number, number][]) { B.box(mTrim, x, 0, BZ, x + s * 0.022, 0.1, FZ, cream); B.box(mTrim, x, CEIL - 0.09, BZ, x + s * 0.06, CEIL, FZ, cream); }
    B.box(mTrim, X0, 0, FZ - 0.022, X1, 0.1, FZ, cream); B.box(mTrim, X0, CEIL - 0.09, FZ - 0.06, X1, CEIL, FZ, cream);
    // the outer shell (closed for the key's shadow map): the holed back slab, sides, front, roof, floor
    const sh = "#2a2a4a";
    B.add(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), [rectPts(WX0, WX1, WY0, WY1)], (u, v) => V(u, v, BZ - TH)), mShell, undefined, sh);
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X1 + 0.003, -0.3, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + WT, CEIL + 0.3, FZ + WT, sh);
    B.box(mShell, X0 - WT, CEIL + 0.005, BZ - TH, X1 + WT, CEIL + 0.3, FZ + WT, sh); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + WT, -0.004, FZ + WT, sh);
    // ================================================== THE WINDOW: reveal, frame + mullion, sill, curtain pocket, drapes + sheers, glass
    {
      const rv = "#efe4d2", fr = "#3a3c4a";
      B.box(mPaint, WX0, WY0 - 0.004, BZ - TH, WX1, WY0, BZ, rv); B.box(mPaint, WX0, WY1, BZ - TH, WX1, WY1 + 0.004, BZ, rv);
      B.box(mPaint, WX0 - 0.004, WY0, BZ - TH, WX0, WY1, BZ, rv); B.box(mPaint, WX1, WY0, BZ - TH, WX1 + 0.004, WY1, BZ, rv);
      // the slim charcoal frame (set back in the reveal) + one mullion right of the sun
      const zs = BZ - TH * 0.6, bt = 0.05, f = 0.045;
      B.box(mFrame, WX0, WY0, zs - bt / 2, WX1, WY0 + f, zs + bt / 2, fr); B.box(mFrame, WX0, WY1 - f, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      B.box(mFrame, WX0, WY0, zs - bt / 2, WX0 + f, WY1, zs + bt / 2, fr); B.box(mFrame, WX1 - f, WY0, zs - bt / 2, WX1, WY1, zs + bt / 2, fr);
      const xm = WX0 + MULL_U * (WX1 - WX0);
      B.box(mFrame, xm - 0.018, WY0, zs - bt / 2, xm + 0.018, WY1, zs + bt / 2, fr);
      // the walnut sill + a cream apron
      B.rbox(mWood, H.windowW + 0.16, 0.045, 0.26, 0.014, TRS((WX0 + WX1) / 2, WY0 - 0.022, BZ - 0.02), "#8a5a36");
      B.box(mTrim, WX0 - 0.02, WY0 - 0.11, BZ, WX1 + 0.02, WY0 - 0.045, BZ + 0.02, cream);
      // the CURTAIN POCKET (a ceiling-white box: no rod, no cords)
      const pa = WX0 - 0.36, pb = DX0 - 0.1;
      B.box(mTrim, pa - 0.04, CEIL - 0.15, BZ, pb, CEIL - 0.08, BZ + 0.2, "#fbf4ea");
      // the white SHEERS (straight, gathered at the sides) + the OCHRE velvet drapes TIED OPEN (round brass tie-backs)
      const mSheer = hm("htrSheer", { vertexColors: true, side: THREE.DoubleSide, color: C("#fff8f0") });
      const mCur = hm("htrCurtain", { vertexColors: true, side: THREE.DoubleSide, color: C("#e0a446") });
      const ytop = CEIL - 0.16, hem = WY0 - 0.16, tie = WY0 + 0.3;
      const leftOk = ![ytop - 0.1, tie, (tie + hem) / 2].some((y) => corner(WX0 - 0.1, y, BZ + 0.1, 0.14));
      B.add(sheer(WX0 - 0.12, WX0 + 0.1, ytop, hem + 0.02, BZ + 0.06, 0.4), mSheer);
      B.add(sheer(xm - 0.04, WX1 + 0.06, ytop, hem + 0.02, BZ + 0.06, 1.3), mSheer);
      if (leftOk) B.add(drape(pa + 0.02, WX0 + 0.02, WX0 - 0.16, ytop, tie, hem, BZ + 0.13, 0.3), mCur);
      B.add(drape(WX1 - 0.02, pb - 0.02, WX1 + 0.04, ytop, tie, hem, BZ + 0.13, 1.7, 7), mCur);
      for (const x of leftOk ? [WX0 - 0.16, WX1 + 0.04] : [WX1 + 0.04]) {
        B.rbox(mCur, 0.13, 0.05, 0.11, 0.02, TRS(x, tie, BZ + 0.14), "#c88a34");
        B.cyl(mBrass, 0.03, 0.03, 0.02, 18, TRS(x, tie, BZ + 0.2, 0, Math.PI / 2), "#e0b048");
      }
    }
    // ================================================== THE DOOR (walnut leaf, dark casing, flat round brass knob, peephole dot)
    {
      const dz = 0.035, cas = 0.07, cc = "#4e3220";
      const leaf = new THREE.Mesh(new THREE.PlaneGeometry(H.doorW, H.doorH), hm("htrDoorLeaf", { map: T.doorTex() }));
      leaf.position.set((DX0 + DX1) / 2, DY1 / 2, BZ + dz + 0.001); leaf.receiveShadow = true; R.add(leaf);
      B.box(mWood, DX0, 0, BZ, DX1, DY1, BZ + dz, "#8a5a36");
      B.box(mWood, DX0 - cas, 0, BZ, DX0, DY1 + cas, BZ + 0.05, cc); B.box(mWood, DX1, 0, BZ, DX1 + cas, DY1 + cas, BZ + 0.05, cc);
      B.box(mWood, DX0 - cas, DY1, BZ, DX1 + cas, DY1 + cas, BZ + 0.05, cc);
      // the knob: a round rosette + a flat round knob (never a lever / handle)
      B.cyl(mBrass, 0.04, 0.04, 0.008, 24, TRS(KNOB.x, KNOB.y, BZ + dz + 0.005, 0, Math.PI / 2), "#c8942e");
      B.cyl(mBrass, 0.032, 0.026, 0.025, 24, TRS(KNOB.x, KNOB.y, BZ + dz + 0.02, 0, Math.PI / 2), "#e8b84a");
      B.cyl(mFrame, 0.011, 0.011, 0.01, 14, TRS(H.door[0], 1.56, BZ + dz + 0.004, 0, Math.PI / 2), "#2a2a34");
    }
    // ================================================== DRESSING
    {
      // a framed abstract HILL print right of the door (no words)
      const px = DX1 + 0.48, py = 1.5;
      if (px + 0.25 < X1 && !corner(px, py, BZ, 0.3)) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.5), hm("htrPrint", { map: T.printTex() }));
        m.position.set(px, py, BZ + 0.032); m.receiveShadow = true; R.add(m);
        B.rbox(mWood, 0.46, 0.56, 0.03, 0.008, TRS(px, py, BZ + 0.015), "#3a2a20");
      }
      // a flush round CEILING LIGHT (off; no cord): a frosted dome in a cream rim
      const lx = 0.2, lz = 1.3;
      if (!corner(lx, CEIL - 0.06, lz, 0.25)) {
        B.cyl(mTrim, 0.19, 0.19, 0.02, 28, TRS(lx, CEIL - 0.01, lz), "#f6ecda");
        B.add(new THREE.SphereGeometry(0.16, 24, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mPaint, TRS(lx, CEIL - 0.02, lz, 0, 0, 0, [1, 0.4, 1]), "#fff8ee");
      }
    }
    B.build(R, true);
    // ================================================== OUTSIDE (NOINK, unlit, faded inside the watermark corner)
    const clamp = (t: THREE.Texture) => { const c = t.clone(); c.wrapS = c.wrapT = THREE.ClampToEdgeWrapping; c.needsUpdate = true; return c; };
    const card = (tex: THREE.Texture, w: number, h: number, c: THREE.Vector3, transparent: boolean, order: number, keep = false) => {
      const mat = cornerGuard(new THREE.MeshBasicMaterial({ map: keep ? tex : clamp(tex), transparent, depthWrite: !transparent, fog: false }), 0.8, transparent);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.copy(c); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; R.add(m); return mat;
    };
    const sg = grow(SKY_D), skyC = behind(0.5, 0.5, SKY_D);
    card(T.skyTex("night"), 3.6 * sg, 2.8 * sg, skyC, false, -3);
    this.skyD = card(T.skyTex("dusk"), 3.6 * sg, 2.8 * sg, skyC.clone().add(V(0, 0, 0.05)), true, -2);
    const stg = grow(STAR_D);
    this.stars = card(T.starsTex(), 3.4 * stg, 2.4 * stg, behind(0.5, 0.8, STAR_D), true, -1);
    const clg = grow(STAR_D - 0.3), clC = behind(0.5, 0.66, STAR_D - 0.3);
    const cl = (k: "night" | "dusk") => { const t = T.repT(T.cloudsTex(k), 1, 1); t.wrapT = THREE.ClampToEdgeWrapping; this.cloudTex.push(t); return t; };
    this.cloudN = card(cl("night"), 3.4 * clg, 1.7 * clg, clC, true, 0, true);
    this.cloudD = card(cl("dusk"), 3.4 * clg, 1.7 * clg, clC.clone().add(V(0, 0, 0.02)), true, 0, true);
    // the discs (between the clouds + the city: the towers hide them as they set / rise)
    const disc = (tex: THREE.Texture, col: THREE.Color) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: tex, color: col, transparent: true, depthWrite: false, fog: false }), 0, true));
      m.layers.set(NOINK); m.renderOrder = 1; m.frustumCulled = false; R.add(m); return m;
    };
    this.moon = disc(moonTex(), new THREE.Color(1.2, 1.2, 1.25));
    this.sun = disc(sunTex(), new THREE.Color(1.3, 1.15, 1.02));
    // THE CITY: texture row CITY_ROW (just under the near tower feet) at pane v 0 (the sill), 2.4 m of window-plane width across the card
    const cg = grow(CITY_D), cw = 2.4 * cg, ch = cw * (T.CITY_H / T.CITY_W), CITY_ROW = 700 / T.CITY_H;
    const cc = behind(0.5, 0, CITY_D).add(V(0, ch * (CITY_ROW - 0.5), 0));
    card(T.cityTex("night"), cw, ch, cc, true, 2);
    this.cityD = card(T.cityTex("dusk"), cw, ch, cc.clone().add(V(0, 0, 0.01)), true, 3);
    this.litA = card(T.litTex("a"), cw, ch, cc.clone().add(V(0, 0, 0.02)), true, 4);
    this.litB = card(T.litTex("b"), cw, ch, cc.clone().add(V(0, 0, 0.03)), true, 4);
    // faint glass in the frame (a cool sheen: NOINK, barely there)
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(H.windowW - 0.08, H.windowH - 0.08), new THREE.MeshBasicMaterial({ map: glassTex(), transparent: true, depthWrite: false, fog: false, opacity: 0.6 }));
    glass.position.set((WX0 + WX1) / 2, (WY0 + WY1) / 2, BZ - TH * 0.6 + 0.03); glass.layers.set(NOINK); glass.renderOrder = 5; glass.frustumCulled = false; R.add(glass);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam?: THREE.Camera) {
    const D = discAt(id, f), d = D.d;
    this.skyD.opacity = d; this.cityD.opacity = smooth((d - 0.15) / 0.7);
    this.stars.opacity = 1 - smooth(d / 0.5); this.cloudN.opacity = 0.45 * (1 - d); this.cloudD.opacity = 0.8 * d;
    // THE CITY TWINKLE (loop-safe): two lit-window layers on offset phases; brighter at night
    const lit = 0.55 + 0.45 * (1 - d);
    this.litA.opacity = lit * (0.78 + 0.22 * cycSin(f, 3)); this.litB.opacity = lit * (0.78 + 0.22 * cycSin(f, 4, 0.5));
    // THE SKY RACE: the clouds slide only while the clock's hands spin (clockAt.hours: 20 -> 27 -> 44; 44 == 20 mod 24: loop-safe)
    const hrs = clockAt(id, t).hours, off = ((((hrs % 24) + 24) % 24) / 24) * 3;
    for (const tx of this.cloudTex) tx.offset.x = off;
    // the discs face the view-out reference lens (a flat card: no shimmer as the camera glides)
    const face = (m: THREE.Mesh) => m.lookAt(REF.x + ROOM[0], REF.y + ROOM[1], REF.z + ROOM[2]);
    this.moon.position.copy(D.moon); this.moon.scale.setScalar(D.moonS * 2.6); (this.moon.material as THREE.MeshBasicMaterial).opacity = D.moonA; face(this.moon);
    this.sun.position.copy(D.sun); this.sun.scale.setScalar(D.sunS * 3.0); (this.sun.material as THREE.MeshBasicMaterial).opacity = D.sunA; face(this.sun);
    this.moon.visible = D.moonA > 0.01; this.sun.visible = D.sunA > 0.01;
    void cam;
  }
}
