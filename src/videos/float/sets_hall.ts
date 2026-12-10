// OWNER: agent a (sets). THE HALLWAY (local to HOME; shots 1, 3, 5, 7: looks "hall" -> "sunset" 900-916), lit by its OWN rig (sets_kit imat):
//   THE LOW SUN (world bearing 186 / el 13: looks.ts SUN_BEARING / SUN_EL "hall") through TWO apertures: the tall FRENCH WINDOW at the hall's
//     far left end (x0; never framed) rakes a long window-shaped patch (glazing-bar shadows) across the floor in front of the doorway + the
//     bench, and the world shadow map (uMapK) lays BEAN's / the bench's / the timer's LONG shadows in it toward screen-right; THE WINDOW
//     (WIN_L, the visible source: the painted low sun glowing at its left edge) throws a slab of light along the back wall (lightfx haze)
//     behind the lamp.
//   BLUE SHADE: a cool sky ambient + room AO in the corners; the back wall + the doorway stand in shade, warmed by THE SCONCE (screen-right
//     of the door) + THE FLOOR LAMP (screen-left, by the bench).
//   THE TURN (shot 5, 897-916): his floating fingertips nudge the lamp's PULL-CHAIN bead (897-900), the chain is flicked + swings (a damped
//     pendulum 900-960) and the lamp head wobbles; the lamp dies (story snackAt.lamp 900-903: the room light + the shade glow + the bulb go,
//     the filament cools orange 900-916: no pop); the rig blends hall -> sunset (rigAt, 900-916): the sun deep orange + stronger, the shade
//     deep blue, the window's sky turns to a deep SUNSET (the painted views cross-fade).
//   SHELL: cream striped wallpaper over a blue painted wainscot + dado rail + skirting, honey floorboards, a coved cream ceiling with a crown
//     bead, the blue runner rug in front of the doorway; every wall closed (both end walls + the front wall behind the cameras).
//   THE DOORWAY: an open frame in the back wall (honey wood casing with plinth + corner blocks, a solid lined jamb whose inner faces are lit
//     wood: the back of BEAN's hand presses the screen-right one at JAMB_PUSH_L), a threshold strip; the door leaf stands open against the
//     next room's side of the wall. THE NEXT ROOM: calm mint plaster, its own sun through its own side window (a warm patch on its floor +
//     right wall), a plant + a small picture at the back-LEFT; nothing busy behind BEAN's head.
//   THE WINDOW: a deep reveal, a cream sash with a cross of glazing bars, a sill with a little succulent, a brass rod with one short tied-back
//     coral curtain (right). THE BENCH under it (striped cushion, turned legs, low arms, yellow rain boots below). THE FLOOR LAMP (round foot, brass
//     pole, a pleated linen shade with a visible bulb, the brass ball-chain + an acorn pull at CHAIN_L). THE SCONCE (brass backplate + arm, a
//     glass tulip with a visible bulb). Two small framed pictures (generic) clear of the watermark corner.
import * as THREE from "three";
import { HOME, snackAt, Look, smooth, clamp01 } from "./story";
import { HALLD, worldSun, rigAt, inWatermark } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, setAperture, setLights, LDef, wallZ, funnel, rectPts, flat, curtain as curtainGeo } from "./sets_kit";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { TAU, boardsTex, mats, wrap } from "./sets_ghkit";
import * as T from "./sets_fatex";

const H = HALLD;
/** the hall-side face of the back wall, the next-room side face */
export const FZ = H.backZ + H.wallT / 2, NZ = H.backZ - H.wallT / 2;
const WAIN = 0.92, COVE = 0.16, NX = 1.55, KNUCKLE = 0.64;
/** THE WINDOW's opening (local) */
export const HWIN = { x0: H.win[0] - H.winW / 2, x1: H.win[0] + H.winW / 2, y0: H.win[1] - H.winH / 2, y1: H.win[1] + H.winH / 2 };
/** THE FRENCH WINDOW at the hall's far left end (x = x0): z range + y range (local) */
export const ENDW = { z0: -0.36, z1: 1.2, y0: 0.22, y1: 2.38 };
/** the next room's own side window (on its left wall x = -NX) */
const NWIN = { z0: -2.75, z1: -1.55, y0: 0.85, y1: 2.15 };
/** the lamp's bulb + the sconce's bulb (local) */
export const LAMP_BULB = V3(H.shade[0], H.shade[1] - 0.09, H.shade[2]), SCONCE_BULB = V3(H.sconce[0], H.sconce[1], H.sconce[2] + 0.02);
/** the pull-chain's pivot (the eyelet just inside the shade's bottom rim) + its length to the bead centre */
const CH_PIV = V3(H.chain[0], H.shade[1] - 0.13, H.chain[2]), CH_LEN = CH_PIV.y - H.chain[1];

/** THE TURN's chain: the bead's swing angle (rad, about z: + swings the bead toward +x) + its lift (m), and the lamp head's wobble (rad).
 *  Still (0) outside shot 5 and before 897; 897-900 the fingertips nudge the bead up + left (2 cm: it rides on them); 900 the flick: a
 *  damped pendulum (period 24 frames) that dies away by ~960; the lamp head wobbles 899-930. */
export const chainAt = (id: number, f: number) => {
  if (id !== 5 || f < 897) return { a: 0, lift: 0, wob: 0 };
  const wob = f >= 899 ? 0.022 * Math.exp(-(f - 899) / 9) * Math.sin(((f - 899) / 16) * TAU) : 0;
  if (f < 900) { const u = smooth((f - 897) / 3); return { a: -0.08 * u, lift: 0.015 * u, wob }; }
  const u = f - 900, w = (u / 24) * TAU, e = Math.exp(-u / 14);
  return { a: (-0.08 * Math.cos(w) - 0.3 * Math.sin(w)) * e, lift: 0.015 * Math.max(0, 1 - u / 3) ** 2, wob };
};
/** the floor lamp: k (1 on .. 0 off: story snackAt.lamp, 900-903) + the cooling filament ember (0..1, 900-916) */
export const lampAt = (id: number, t: number) => {
  const f = t * 30, k = snackAt(id, t).lamp;
  return { k, ember: id === 5 && f >= 900 ? (1 - k) * (1 - smooth((f - 900) / 16)) : 0 };
};

type Rig = { au: C3; ad: C3; sun: C3; lamp: C3; sconce: C3; bounce: C3; fill: C3; view: number; nau: C3; nad: C3; nsun: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  hall: { au: [0.44, 0.48, 0.74], ad: [0.36, 0.26, 0.19], sun: [3.0, 2.15, 1.2], lamp: [1.5, 1.02, 0.5], sconce: [1.05, 0.72, 0.36], bounce: [0.34, 0.22, 0.12],
    fill: [0.1, 0.11, 0.18], view: 0, nau: [0.78, 0.86, 0.9], nad: [0.5, 0.42, 0.3], nsun: [2.3, 1.7, 1.0] },
  sunset: { au: [0.3, 0.32, 0.66], ad: [0.32, 0.17, 0.12], sun: [4.1, 1.75, 0.6], lamp: [1.5, 1.02, 0.5], sconce: [0.7, 0.45, 0.22], bounce: [0.42, 0.18, 0.07],
    fill: [0.08, 0.08, 0.17], view: 1, nau: [0.34, 0.36, 0.62], nad: [0.3, 0.16, 0.12], nsun: [3.0, 1.3, 0.5] },
};
const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
/** the bench cushion's stripes (red on cream, along u) */
const stripeTex = () => ctex("faCushion", 256, 64, (g) => { g.fillStyle = "#fff0d8"; g.fillRect(0, 0, 256, 64); g.fillStyle = "#e85a4a"; for (let i = 0; i < 8; i++) g.fillRect(i * 32 + 4, 0, 14, 64); });

/** a tied-back drape: a folded curtain x0..x1, y0..y1 at z, pinched toward its outer edge (`side` -1 = the left edge) round tieY */
const drape = (x0: number, x1: number, y0: number, y1: number, z: number, tieY: number, side: number, seed: number) => {
  const g = curtainGeo(x0, x1, y0, y1, z, 0.018, 46, seed), p = g.getAttribute("position") as THREE.BufferAttribute;
  const ex = side < 0 ? x0 : x1, w = x1 - x0;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), d = Math.abs(y - tieY), pin = 0.55 * Math.exp(-(d * d) / 0.12) + (y < tieY ? 0.25 * smooth((tieY - y) / 0.3) : 0);
    p.setX(i, x + (ex - x) * pin * 0.75);
    p.setZ(i, p.getZ(i) + 0.03 * (1 - Math.abs(x - ex) / w));
  }
  g.computeVertexNormals();
  return g;
};
/** a wallZ strip rotated onto a side wall at x (its u runs along z) */
const sideWall = (x: number, z0: number, z1: number, y0: number, y1: number, holes: number[][]) => {
  const g = wallZ(z0, z1, y0, y1, 0, holes), p = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) { const zz = p.getX(i); p.setXYZ(i, x, p.getY(i), zz); }
  g.computeVertexNormals();
  return g;
};

export class HallShell {
  root = new THREE.Group();
  private S = lset(); private SN = lset();
  private bulbM!: THREE.ShaderMaterial; private shadeM!: THREE.ShaderMaterial; private scBulbM!: THREE.ShaderMaterial; private scGlassM!: THREE.ShaderMaterial;
  private sunsetView!: THREE.MeshBasicMaterial; private chain = new THREE.Group(); private lampHead = new THREE.Group();
  constructor() {
    const g = new THREE.Group(); g.position.set(...HOME); this.root.add(g);
    const { x0: X0, x1: X1, ceil: CE, frontZ: FR, doorX: DX, doorHW: DW, doorH: DH, doorTrim: TR } = H;
    const S = this.S, M = mats(S), b = new Bat(), c = new Bat();
    const paper = M.map("haPaper", wrap(T.hallPaperTex()), [1 / 0.5, 1 / 0.5]);
    const wain = M.map("haWain", wrap(T.wainBlueTex()), [1 / 0.6, 1 / WAIN]);
    const floor = M.map("haFloor", wrap(boardsTex("faHall", "#c8884a", "#6a3e22", "#eab27a")), [1, 1], 30, 0.18);
    const ceilM = M.map("haCeil", wrap(T.creamTex("haCeil", "#fbf0dc", "#e8d4b4", "#fffaf0")), [1 / 1.6, 1 / 1.6]);
    const wood = M.plain(30, 0.22), trim = M.plain(20, 0.12), brass = M.plain(46, 0.75, 0.12), glaze = M.plain(50, 0.45, 0.1), coral = M.plain(0, 0.2, 0.08);
    // ================================================== THE SHELL
    {
      const top = CE - COVE, door = [DX - DW, DX + DW, -1, DH], win = [HWIN.x0, HWIN.x1, HWIN.y0, HWIN.y1], ew = [ENDW.z0, ENDW.z1, ENDW.y0, ENDW.y1];
      b.add(flat(X0, FZ, X1, FR, 0), floor);
      // the BACK WALL (hall face): wallpaper above the dado, the wainscot below (the doorway cut through both, the window above the dado)
      b.add(wallZ(X0, X1, WAIN, top, FZ, [door, win]), paper);
      b.add(wallZ(X0, X1, 0, WAIN, FZ, [door]), wain);
      // the END walls (the far-left one with THE FRENCH WINDOW) + the FRONT wall behind the cameras
      b.add(sideWall(X0, FZ, FR, WAIN, top, [ew]), paper); b.add(sideWall(X0, FZ, FR, 0, WAIN, [ew]), wain);
      b.add(sideWall(X1, FZ, FR, WAIN, top, []), paper); b.add(sideWall(X1, FZ, FR, 0, WAIN, []), wain);
      b.add(wallZ(X0, X1, WAIN, top, FR), paper); b.add(wallZ(X0, X1, 0, WAIN, FR), wain);
      // the DADO RAIL + the SKIRTING round the four walls (gaps at the doorway + where the French window cuts the line)
      const rails = (y0: number, y1: number, d: number, col: string) => {
        for (const [a, e] of [[X0, DX - DW - TR], [DX + DW + TR, X1]]) b.box(trim, a, y0, FZ, e, y1, FZ + d, col);
        if (y1 < ENDW.y0) b.box(trim, X0, y0, FZ, X0 + d, y1, FR, col);
        else { b.box(trim, X0, y0, FZ, X0 + d, y1, ENDW.z0 - 0.05, col); b.box(trim, X0, y0, ENDW.z1 + 0.05, X0 + d, y1, FR, col); }
        b.box(trim, X1 - d, y0, FZ, X1, y1, FR, col); b.box(trim, X0, y0, FR - d, X1, y1, FR, col);
      };
      rails(WAIN - 0.025, WAIN + 0.045, 0.04, "#fff4e2");
      rails(0, 0.12, 0.03, "#fff4e2");
      // the COVED ceiling (a quarter-round cove into every wall) + a crown bead where the cove meets the back wall
      const nx = 64, nz = 56, pos: number[] = [], uvs: number[] = [], idx: number[] = [], xs: number[] = [], zs: number[] = [];
      const axis = (a: number, e: number, n: number, out: number[]) => { for (let i = 0; i <= n; i++) { const u = i / n, w = 0.5 - 0.5 * Math.cos(Math.PI * u); out.push(a + (e - a) * (0.5 * u + 0.5 * w)); } };
      axis(X0, X1, nx, xs); axis(FZ, FR, nz, zs);
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = xs[i], z = zs[j], d = Math.min(x - X0, X1 - x, z - FZ, FR - z);
        let y = CE; if (d < COVE) { const q = COVE - d; y = top + Math.sqrt(Math.max(0, COVE * COVE - q * q)); }
        pos.push(x, y, z); uvs.push(x, z);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, e = a + 1, d = a + nx + 1, f2 = d + 1; idx.push(a, d, e, e, d, f2); }
      const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); cg.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2)); cg.setIndex(idx); cg.computeVertexNormals();
      b.add(cg, ceilM);
      b.box(trim, X0, top - 0.05, FZ, X1, top, FZ + 0.035, "#fff8ec");
      // the RUNNER rug in front of the doorway (one mesh, lifted 8 mm, polygon offset: no z-fight)
      const rmat = M.map("haRunner", wrap(T.runnerTex()), [1 / 1.8, 1 / 0.9]);
      rmat.polygonOffset = true; rmat.polygonOffsetFactor = -2; rmat.polygonOffsetUnits = -2;
      const rg = new THREE.PlaneGeometry(4.6, 0.9).rotateX(-Math.PI / 2), ruv = rg.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < ruv.count; i++) ruv.setXY(i, ruv.getX(i) * 4.6, ruv.getY(i) * 0.9);
      const rm = new THREE.Mesh(clean1(rg), rmat); rm.position.set(-0.55, 0.008, 0.62); rm.receiveShadow = true; rm.renderOrder = 1; g.add(rm);
    }
    // ================================================== THE DOORWAY: the jamb lining, the casing (plinths + corner blocks), the threshold
    {
      const L = DX - DW, R = DX + DW, cw = TR, cp = 0.028, honey = "#c8843e", honeyDk = "#a8682e";
      // the LINING: two jamb faces (solid wood, lit: the right one's inner face is where his hand presses) + the head soffit
      b.box(wood, L - 0.03, 0, NZ - 0.005, L, DH, FZ + 0.005, honey);
      b.box(wood, R, 0, NZ - 0.005, R + 0.03, DH, FZ + 0.005, honey);
      b.box(wood, L - 0.03, DH, NZ - 0.005, R + 0.03, DH + 0.03, FZ + 0.005, honey);
      // the CASING on the hall face (chunky, proud of the wall) + on the next-room face
      for (const [z0, z1] of [[FZ, FZ + cp], [NZ - cp, NZ]]) {
        c.box(wood, L - cw, 0.16, z0, L, DH + 0.01, z1, honey); c.box(wood, R, 0.16, z0, R + cw, DH + 0.01, z1, honey);
        c.box(wood, L - cw, DH, z0, R + cw, DH + cw, z1, honey);
        for (const x of [L - cw / 2, R + cw / 2]) {
          c.box(wood, x - cw / 2 - 0.008, 0, z0 - 0.002, x + cw / 2 + 0.008, 0.17, z1 + 0.006, honeyDk);
          c.box(wood, x - cw / 2 - 0.006, DH - 0.005, z0 - 0.002, x + cw / 2 + 0.006, DH + cw + 0.006, z1 + 0.004, honeyDk);
          if (z0 > H.backZ) c.cyl(wood, 0.026, 0.03, 0.012, 16, TRS(x, DH + cw / 2, z1 + 0.01, 0, Math.PI / 2), "#e8a860");
        }
        c.box(wood, L - cw - 0.02, DH + cw, z0 - 0.004, R + cw + 0.02, DH + cw + 0.022, z1 + 0.012, honeyDk);
      }
      c.rbox(wood, 2 * DW + 0.06, 0.018, H.wallT + 0.04, 0.006, TRS(DX, 0.009, H.backZ), honeyDk, 1);
    }
    // ================================================== THE NEXT ROOM (its own rig SN: calm mint, its own window sun)
    {
      const MN = mats(this.SN), nb = new Bat(), nc = new Bat(), NB = H.nextBackZ;
      const mint = MN.map("nxMint", wrap(T.mintTex()), [1 / 1.6, 1 / 1.6]);
      const nfloor = MN.map("nxFloor", wrap(boardsTex("faNext", "#c08452", "#6a3e22", "#e4ae7a")), [1, 1], 30, 0.15);
      const nceil = MN.map("nxCeil", wrap(T.creamTex("nxCeil", "#f4f4e8", "#dcdcc8", "#ffffff")), [1 / 1.6, 1 / 1.6]);
      const ntrim = MN.plain(20, 0.12), nwood = MN.plain(30, 0.2);
      nb.add(flat(-NX, NB, NX, NZ, 0), nfloor);
      nb.add(flat(-NX, NB, NX, NZ, CE), nceil);
      nb.add(wallZ(-NX, NX, 0, CE, NB), mint);
      nb.add(wallZ(-NX, NX, 0, CE, NZ, [[DX - DW, DX + DW, -1, DH]]), mint);
      nb.add(sideWall(-NX, NB, NZ, 0, CE, [[NWIN.z0, NWIN.z1, NWIN.y0, NWIN.y1]]), mint); nb.add(sideWall(NX, NB, NZ, 0, CE, []), mint);
      // skirting + a picture rail
      for (const [y0, y1] of [[0, 0.11], [2.2, 2.24]]) {
        nc.box(ntrim, -NX, y0, NB, NX, y1, NB + 0.03, "#fffaf0");
        nc.box(ntrim, -NX, y0, NB, -NX + 0.03, y1, NZ, "#fffaf0"); nc.box(ntrim, NX - 0.03, y0, NB, NX, y1, NZ, "#fffaf0");
      }
      // its side window: a cream frame + bars + the outside (a soft bright garden), a sill
      {
        const zc = (NWIN.z0 + NWIN.z1) / 2, yc = (NWIN.y0 + NWIN.y1) / 2;
        nc.box(ntrim, -NX - 0.02, NWIN.y0 - 0.05, NWIN.z0 - 0.06, -NX + 0.1, NWIN.y0, NWIN.z1 + 0.06, "#fffaf0");
        for (const z of [NWIN.z0, NWIN.z1]) nc.box(ntrim, -NX - 0.06, NWIN.y0, z - 0.025, -NX + 0.02, NWIN.y1, z + 0.025, "#fffaf0");
        for (const y of [NWIN.y0, NWIN.y1]) nc.box(ntrim, -NX - 0.06, y - 0.025, NWIN.z0, -NX + 0.02, y + 0.025, NWIN.z1, "#fffaf0");
        nc.box(ntrim, -NX - 0.05, NWIN.y0, zc - 0.015, -NX, NWIN.y1, zc + 0.015, "#fffaf0"); nc.box(ntrim, -NX - 0.05, yc - 0.015, NWIN.z0, -NX, yc + 0.015, NWIN.z1, "#fffaf0");
        const out = new THREE.Mesh(new THREE.PlaneGeometry(NWIN.z1 - NWIN.z0 + 0.6, NWIN.y1 - NWIN.y0 + 0.6), new THREE.MeshBasicMaterial({ map: T.endViewTex(), fog: false }));
        out.position.set(-NX - 0.3, yc, zc); out.rotation.y = Math.PI / 2; out.layers.set(NOINK); g.add(out);
      }
      // the DOOR LEAF standing open flat-ish against the next-room face of the wall (hinged at the left jamb, swung ~165 deg): a panelled door
      {
        const w = 2 * DW - 0.02, th = 0.04, leaf = new THREE.Group(), lb = new Bat();
        leaf.position.set(DX - DW - 0.01, 0, NZ - th / 2 - 0.03); leaf.rotation.y = Math.PI - 0.26;
        lb.box(nwood, 0, 0.01, -th / 2, w, DH - 0.02, th / 2, "#fff2e0");
        for (const [y0, y1] of [[0.18, 0.92], [1.08, 1.86]]) for (const s of [-1, 1]) lb.box(nwood, 0.1, y0, s * th / 2, w - 0.1, y1, s * (th / 2 + 0.012), "#f4e2c8");
        lb.sph(MN.plain(40, 0.7, 0.1), TRS(w - 0.07, 1.0, th / 2 + 0.03, 0, 0, 0, 0.026), 10, "#e0b040");
        lb.build(leaf, false); g.add(leaf);
      }
      // a PLANT in a terracotta pot in the back-left corner + a small framed picture on the back wall (left): calm, never behind his head
      {
        const px = -NX + 0.32, pz = NB + 0.32;
        nc.lathe(MN.plain(10, 0.1), [[0.001, 0], [0.13, 0], [0.17, 0.32], [0.18, 0.34], [0.001, 0.34]], TRS(px, 0, pz), 24, "#d8744a");
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * TAU + 0.3, l = 0.45 + (0.25 * ((i * 7) % 5)) / 5, tip = V3(px + Math.cos(a) * 0.32 * l, 0.36 + l * 0.9, pz + Math.sin(a) * 0.22 * l);
          nc.rod(MN.plain(), V3(px, 0.34, pz), tip, 0.012, 5, "#3a8a4a");
          nc.sph(MN.plain(10, 0.1), TRS(tip.x, tip.y, tip.z, a, 0, 0.5, [0.13, 0.045, 0.07]), 10, i % 2 ? "#4aa85a" : "#3a9a4a");
        }
        nc.box(nwood, -1.0, 1.4, NB, -0.6, 1.88, NB + 0.03, "#c8944a");
        nc.plane(MN.map("nxPic", T.hallPicTex(0), [1, 1]), 0.32, 0.4, TRS(-0.8, 1.64, NB + 0.032), "#ffffff");
      }
      // (QA B7) LIT + DRESSED where the 3/4 push camera looks through the door (its back wall's right part + its right wall): a warm wall
      // lamp with a glowing tulip (the visible source), a framed picture, a little shelf with books + a tall plant in the back-right corner;
      // all low or high to the sides, never behind his head
      {
        const lx = 1.2, ly = 1.78, glowM = MN.glow("nxLamp", [2.6, 1.9, 1.05]);
        nc.box(nwood, lx - 0.05, ly - 0.08, NB, lx + 0.05, ly + 0.08, NB + 0.025, "#c8923a");
        nc.rod(MN.plain(30, 0.3), V3(lx, ly, NB + 0.02), V3(lx, ly + 0.03, NB + 0.15), 0.012, 8, "#d8a83a");
        nc.lathe(glowM, [[0.001, -0.02], [0.045, -0.02], [0.09, 0.1], [0.075, 0.12], [0.001, 0.1]], TRS(lx, ly - 0.03, NB + 0.16), 20, "#ffffff");
        nc.box(nwood, 0.95, 0.95, NB, 1.45, 1.35, NB + 0.03, "#b8743a");
        nc.plane(MN.map("nxPic2", T.hallPicTex(1), [1, 1]), 0.42, 0.32, TRS(1.2, 1.15, NB + 0.032), "#ffffff");
        // the right wall: a low shelf with books + a tall plant in the corner
        nc.box(nwood, NX - 0.26, 0.55, -2.7, NX, 0.58, -1.6, "#b8743a");
        for (let i = 0; i < 7; i++) nc.box(MN.plain(10, 0.1), NX - 0.22, 0.58, -2.62 + i * 0.12, NX - 0.04, 0.58 + 0.18 + 0.05 * ((i * 3) % 4) / 3, -2.53 + i * 0.12, ["#e0303a", "#3a6ab8", "#ffc23a", "#4aa85a", "#ff8a5a", "#7a4ab8", "#3ab0a0"][i]);
        const qx = NX - 0.3, qz = NB + 0.3;
        nc.lathe(MN.plain(10, 0.1), [[0.001, 0], [0.12, 0], [0.15, 0.36], [0.16, 0.38], [0.001, 0.38]], TRS(qx, 0, qz), 24, "#3a6ab8");
        for (let i = 0; i < 9; i++) {
          const a = (i / 9) * TAU + 0.6, l = 0.55 + (0.3 * ((i * 5) % 7)) / 7, tip = V3(qx + Math.cos(a) * 0.26 * l, 0.4 + l * 1.05, qz + Math.sin(a) * 0.2 * l);
          nc.rod(MN.plain(), V3(qx, 0.38, qz), tip, 0.012, 5, "#3a8a4a");
          nc.sph(MN.plain(10, 0.1), TRS(tip.x, tip.y, tip.z, a, 0, 0.5, [0.13, 0.045, 0.07]), 10, i % 2 ? "#5ab86a" : "#3a9a4a");
        }
      }
      nb.build(g, false); nc.build(g, false);
    }
    // ================================================== THE WINDOW: reveal, outside painting (golden + sunset), sash + bars, sill, curtains
    {
      const { x0, x1, y0, y1 } = HWIN, wx = (x0 + x1) / 2, wy = (y0 + y1) / 2;
      const hole = rectPts(x0, x1, y0, y1);
      b.add(funnel(hole, hole.map((p) => p.clone()), 0, -(FZ - NZ), (u, v, d) => V3(u, v, FZ + d)), M.plain(), undefined, "#f2e6d2");
      const vg = new THREE.PlaneGeometry(1.45, 1.7);
      const gold = new THREE.Mesh(vg, new THREE.MeshBasicMaterial({ map: T.hallViewTex(false), fog: false }));
      gold.position.set(-2.22, wy + 0.05, NZ - 0.26); gold.layers.set(NOINK); g.add(gold);
      this.sunsetView = new THREE.MeshBasicMaterial({ map: T.hallViewTex(true), fog: false, transparent: true, opacity: 0, depthWrite: false });
      const ss = new THREE.Mesh(vg, this.sunsetView); ss.position.set(-2.22, wy + 0.05, NZ - 0.25); ss.layers.set(NOINK); ss.renderOrder = 2; g.add(ss);
      // the sash frame + a cross of glazing bars (cream), set back in the reveal
      const fz0 = FZ - 0.09, fz1 = FZ - 0.05, fw = 0.045;
      c.box(trim, x0, y0, fz0, x0 + fw, y1, fz1, "#fff6e6"); c.box(trim, x1 - fw, y0, fz0, x1, y1, fz1, "#fff6e6");
      c.box(trim, x0, y0, fz0, x1, y0 + fw, fz1, "#fff6e6"); c.box(trim, x0, y1 - fw, fz0, x1, y1, fz1, "#fff6e6");
      c.box(trim, wx - 0.016, y0, fz0 + 0.005, wx + 0.016, y1, fz1 - 0.005, "#fff6e6"); c.box(trim, x0, wy - 0.016, fz0 + 0.005, x1, wy + 0.016, fz1 - 0.005, "#fff6e6");
      // the architrave round the opening (hall face) + the SILL board + its apron
      c.box(trim, x0 - 0.08, y0 - 0.02, FZ, x0, y1 + 0.08, FZ + 0.022, "#fff6e6"); c.box(trim, x1, y0 - 0.02, FZ, x1 + 0.08, y1 + 0.08, FZ + 0.022, "#fff6e6");
      c.box(trim, x0 - 0.08, y1, FZ, x1 + 0.08, y1 + 0.08, FZ + 0.022, "#fff6e6");
      c.rbox(trim, x1 - x0 + 0.24, 0.035, 0.2, 0.01, TRS(wx, y0 - 0.0175, FZ + 0.03), "#fff6e6", 2);
      c.box(trim, x0 - 0.06, y0 - 0.1, FZ, x1 + 0.06, y0 - 0.035, FZ + 0.02, "#fff6e6");
      // a little succulent in a blue pot on the sill (right of centre)
      const px = x1 - 0.16, pz = FZ + 0.05, py = y0;
      c.lathe(glaze, [[0.001, 0], [0.04, 0], [0.05, 0.07], [0.054, 0.075], [0.001, 0.075]], TRS(px, py, pz), 18, "#3a7ad8");
      for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; c.sph(M.plain(10, 0.1), TRS(px + Math.cos(a) * 0.022, py + 0.09, pz + Math.sin(a) * 0.022, -a, 0, 0.9, [0.035, 0.016, 0.02]), 8, "#5ab87a"); }
      c.sph(M.plain(10, 0.1), TRS(px, py + 0.1, pz, 0, 0, 0, 0.02), 8, "#7ad08a");
      // the CURTAIN ROD + finials + ONE coral drape tied back to the right (the top-left corner of C5snack = the watermark: kept plain)
      const ry = y1 + 0.2, rz = FZ + 0.1;
      c.rod(brass, V3(x0 - 0.12, ry, rz), V3(x1 + 0.3, ry, rz), 0.013, 10, "#d8a83a");
      for (const x of [x0 - 0.14, x1 + 0.32]) c.sph(brass, TRS(x, ry, rz, 0, 0, 0, 0.03), 12, "#e0b040");
      for (const x of [x0 - 0.06, x1 + 0.24]) c.box(brass, x - 0.01, ry, FZ, x + 0.01, ry + 0.012, rz, "#c8923a");
      c.add(drape(x1 - 0.06, x1 + 0.22, y0 - 0.12, ry - 0.02, rz + 0.01, 1.48, 1, 4.1), coral, undefined, "#ee7458");
      for (const x of [x1 + 0.16]) c.torus(brass, 0.04, 0.008, TRS(x, 1.48, rz + 0.02, 0, Math.PI / 2, 0, [1, 0.6, 1]), "#e0b040", TAU, 6);
    }
    // ================================================== THE FRENCH WINDOW at the far-left end (frame, bars, outside; never framed)
    {
      const { z0, z1, y0, y1 } = ENDW, zc = (z0 + z1) / 2, yc = (y0 + y1) / 2;
      for (const z of [z0, z1]) c.box(trim, X0 - 0.05, y0, z - 0.03, X0 + 0.03, y1, z + 0.03, "#fff6e6");
      for (const y of [y0, y1]) c.box(trim, X0 - 0.05, y - 0.03, z0, X0 + 0.03, y + 0.03, z1, "#fff6e6");
      c.box(trim, X0 - 0.04, y0, zc - 0.018, X0, y1, zc + 0.018, "#fff6e6");
      for (let k = 1; k < 3; k++) { const y = y0 + ((y1 - y0) * k) / 3; c.box(trim, X0 - 0.04, y - 0.016, z0, X0, y + 0.016, z1, "#fff6e6"); }
      const out = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0 + 0.8, y1 - y0 + 0.6), new THREE.MeshBasicMaterial({ map: T.endViewTex(), fog: false }));
      out.position.set(X0 - 0.35, yc, zc); out.rotation.y = Math.PI / 2; out.layers.set(NOINK); g.add(out);
    }
    // ================================================== THE BENCH under the window (+ a striped cushion, yellow rain boots below)
    {
      const [bx, , bz] = H.bench, w = H.benchW, d = H.benchD, sh = H.benchH, T0 = 0.05;
      c.rbox(wood, w, T0, d, 0.015, TRS(bx, sh - 0.06 - T0 / 2, bz), "#9a6034", 2);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) c.lathe(wood, [[0.001, 0], [0.03, 0], [0.026, 0.06], [0.02, 0.14], [0.03, 0.22], [0.02, 0.3], [0.024, sh - 0.11], [0.001, sh - 0.11]], TRS(bx + sx * (w / 2 - 0.06), 0, bz + sz * (d / 2 - 0.05)), 12, "#8a5430");
      c.box(wood, bx - w / 2 + 0.05, 0.14, bz - d / 2 + 0.03, bx + w / 2 - 0.05, 0.17, bz - d / 2 + 0.07, "#8a5430");
      for (const sx of [-1, 1]) { const x = bx + sx * (w / 2 - 0.025); c.rbox(wood, 0.05, 0.2, d, 0.012, TRS(x, sh + 0.04, bz), "#9a6034", 2); c.rbox(wood, 0.07, 0.03, d + 0.04, 0.01, TRS(x, sh + 0.15, bz), "#a86a3a", 2); }
      c.rbox(M.map("haCushion", stripeTex(), [1, 1], 0, 0.1, 0.06), w - 0.12, 0.07, d - 0.03, 0.03, TRS(bx, sh - 0.025, bz), "#ffffff", 3);
      for (const k of [0, 1]) {
        const x = bx - w / 2 + 0.16 + k * 0.13, z = bz - 0.02;
        c.rbox(glaze, 0.085, 0.24, 0.1, 0.03, TRS(x, 0.145, z, 0.15), "#ffc83a", 2);
        c.rbox(glaze, 0.09, 0.06, 0.17, 0.025, TRS(x, 0.03, z + 0.035, 0.15), "#ffc83a", 2);
      }
    }
    // ================================================== THE FLOOR LAMP (foot, pole, the head group: shade + bulb + the chain group)
    {
      const [lx, , lz] = H.lamp, sy = H.shade[1];
      c.lathe(brass, [[0.001, 0], [0.16, 0], [0.165, 0.012], [0.14, 0.03], [0.04, 0.05], [0.025, 0.07], [0.001, 0.07]], TRS(lx, 0, lz), 32, "#c8923a");
      c.rod(brass, V3(lx, 0.06, lz), V3(lx, KNUCKLE - 0.02, lz), 0.014, 10, "#d8a83a");
      c.sph(brass, TRS(lx, KNUCKLE, lz, 0, 0, 0, [0.026, 0.035, 0.026]), 12, "#e0b040");
      // the head pivots at the knuckle: the upper pole, the socket, the harp, the shade, the bulb, the chain
      const hd = this.lampHead; hd.position.set(lx, KNUCKLE, lz); g.add(hd);
      const hb = new Bat(), L = (x: number, y: number, z: number) => V3(x - lx, y - KNUCKLE, z - lz);
      hb.rod(brass, L(lx, KNUCKLE + 0.01, lz), L(lx, sy - 0.12, lz), 0.012, 10, "#d8a83a");
      hb.cyl(brass, 0.024, 0.03, 0.06, 14, TRS(0, sy - 0.11 - KNUCKLE, 0), "#c8923a");
      hb.rod(brass, L(lx - 0.1, sy - 0.08, lz), L(lx, sy + 0.17, lz), 0.005, 6, "#c8923a"); hb.rod(brass, L(lx + 0.1, sy - 0.08, lz), L(lx, sy + 0.17, lz), 0.005, 6, "#c8923a");
      hb.sph(brass, TRS(0, sy + 0.19 - KNUCKLE, 0, 0, 0, 0, [0.02, 0.03, 0.02]), 10, "#e0b040");
      this.shadeM = M.map("haShadeTex", wrap(T.shadeTex()), [1, 1]);
      // its own (dimmed) sun: the grazing sun through THE WINDOW would light the shade's inside and read as "the lamp is still on" after THE TURN
      this.shadeM.uniforms.uSC = { value: V3(0, 0, 0) };
      hb.add(new THREE.LatheGeometry([new THREE.Vector2(0.255, -0.15), new THREE.Vector2(0.235, -0.05), new THREE.Vector2(0.2, 0.08), new THREE.Vector2(0.16, 0.15)], 40), this.shadeM, TRS(0, sy - KNUCKLE, 0), "#ffffff");
      this.bulbM = M.glow("haBulb", [3, 2.3, 1.3]);
      hb.sph(this.bulbM, TRS(0, LAMP_BULB.y - KNUCKLE, 0, 0, 0, 0, [0.045, 0.055, 0.045]), 14, "#ffffff");
      hb.build(hd, true);
      // THE PULL-CHAIN (its own group, pivoting at the eyelet under the shade rim): a brass ball chain + a turned acorn pull (the bead)
      const ch = this.chain; ch.position.copy(L(CH_PIV.x, CH_PIV.y, CH_PIV.z)); hd.add(ch);
      const cb = new Bat(), n = 14;
      cb.torus(brass, 0.008, 0.0025, TRS(0, 0.006, 0, 0, Math.PI / 2), "#c8923a", TAU, 6);
      for (let i = 0; i < n; i++) cb.sph(brass, TRS(0, -0.012 - (i / n) * (CH_LEN - 0.04), 0, 0, 0, 0, 0.0062), 8, "#d8a83a");
      cb.rod(brass, V3(0, 0, 0), V3(0, -(CH_LEN - 0.03), 0), 0.0018, 4, "#b8862a");
      cb.lathe(M.plain(40, 0.5, 0.1), [[0.001, 0.05], [0.018, 0.045], [0.04, 0.018], [0.043, -0.006], [0.034, -0.03], [0.015, -0.045], [0.001, -0.05]], TRS(0, -CH_LEN, 0), 18, "#f0a040");
      cb.torus(brass, 0.036, 0.007, TRS(0, -CH_LEN + 0.018, 0, 0, Math.PI / 2), "#ffd060", TAU, 6);
      cb.build(ch, false);
    }
    // ================================================== THE SCONCE (screen-right of the door): backplate, arm, glass tulip + a visible bulb
    {
      const [sx, sy] = H.sconce;
      c.cyl(brass, 0.06, 0.06, 0.02, 20, TRS(sx, sy - 0.1, FZ + 0.01, 0, Math.PI / 2), "#c8923a");
      c.tube(brass, [V3(sx, sy - 0.1, FZ + 0.02), V3(sx, sy - 0.12, FZ + 0.08), V3(sx, sy - 0.07, FZ + 0.12), V3(sx, sy - 0.04, SCONCE_BULB.z)], 0.009, 16, "#d8a83a", 6);
      c.cyl(brass, 0.022, 0.026, 0.04, 12, TRS(sx, sy - 0.04, SCONCE_BULB.z), "#c8923a");
      this.scBulbM = M.glow("haScBulb", [2.6, 2.0, 1.1]);
      c.sph(this.scBulbM, TRS(sx, sy + 0.01, SCONCE_BULB.z, 0, 0, 0, [0.03, 0.04, 0.03]), 12, "#ffffff");
      this.scGlassM = M.glow("haScGlass", [1.0, 0.75, 0.42]);
      c.add(new THREE.LatheGeometry([new THREE.Vector2(0.03, -0.02), new THREE.Vector2(0.06, 0.02), new THREE.Vector2(0.085, 0.08), new THREE.Vector2(0.09, 0.1)], 24), this.scGlassM, TRS(sx, sy - 0.03, SCONCE_BULB.z), "#ffe8c8");
    }
    // ================================================== two small framed PICTURES (generic; never in the watermark corner)
    {
      const pics: [number, number, number, number, 0 | 1][] = [[1.78, 1.58, 0.34, 0.42, 0], [-3.15, 1.62, 0.3, 0.38, 1]];
      for (const [x, y, w, h, k] of pics) {
        if (inWatermark(V3(HOME[0] + x, y, FZ), Math.max(w, h) * 0.7)) continue;
        c.rbox(wood, w + 0.08, h + 0.08, 0.03, 0.008, TRS(x, y, FZ + 0.016), "#c8944a", 2);
        c.plane(M.map("haPic" + k, T.hallPicTex(k), [1, 1]), w, h, TRS(x, y, FZ + 0.0325), "#ffffff");
      }
    }
    b.build(g, false); c.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, SN = this.SN, R = rigAt(RIGS, id, f), lp = lampAt(id, t), W = (x: number, y: number, z: number) => V3(HOME[0] + x, HOME[1] + y, HOME[2] + z);
    const sd = worldSun(id);
    for (const s of [S, SN]) {
      s.u.uOpen.value = 0; s.u.uTT.value = t; s.u.uFogCap.value = 0.1; s.u.uSpSh.value = 0; s.u.uDK.value = 0;
      (s.u.uO.value as THREE.Vector3).set(...HOME);
      (s.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (s.u.uBB1.value as THREE.Vector3).set(0, 0, 0); (s.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
      (s.u.uSpC.value as THREE.Vector3).set(0, 0, 0); (s.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
      const BL = s.u.uBl.value as number[]; for (let i = 0; i < 8; i++) BL[i] = 0;
    }
    // ---- the hall: the two sun apertures, the lamp + sconce + bounce lights, blue ambient + AO
    (S.u.uSD.value as THREE.Vector3).copy(sd);
    S.u.uMapK.value = 0.85; S.u.uAO.value = 0.75;
    (S.u.uBA0.value as THREE.Vector3).set(H.x0, 0, FZ); (S.u.uBA1.value as THREE.Vector3).set(H.x1, H.ceil, H.frontZ);
    const hh = (HWIN.y1 - HWIN.y0) / 2;
    setAperture(S, 0, { c: W(H.win[0], H.win[1], FZ - 0.07), n: V3(0, 0, 1), u: V3(1, 0, 0), v: V3(0, 1, 0), hw: H.winW / 2 - 0.045, hh: hh - 0.045, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.016 });
    const ez = (ENDW.z0 + ENDW.z1) / 2, ey = (ENDW.y0 + ENDW.y1) / 2;
    setAperture(S, 1, { c: W(H.x0, ey, ez), n: V3(1, 0, 0), u: V3(0, 0, 1), v: V3(0, 1, 0), hw: (ENDW.z1 - ENDW.z0) / 2 - 0.03, hh: (ENDW.y1 - ENDW.y0) / 2 - 0.03, bays: 1, pier: 0, arch: false, cols: 2, rows: 3, bar: 0.016 });
    (S.u.uSC.value as THREE.Vector3).set(...R.sun);
    const lamp = k3(R.lamp, lp.k), L: LDef[] = [
      { p: W(LAMP_BULB.x, LAMP_BULB.y - 0.06, LAMP_BULB.z + 0.05), c: lamp, r: 1.5 },                    // the floor lamp (its pool on the floor + the bench)
      { p: W(LAMP_BULB.x, LAMP_BULB.y + 0.4, LAMP_BULB.z), c: k3(lamp, 0.35), r: 1.0 },                 // its up-light on the wall + the cove
      { p: W(SCONCE_BULB.x, SCONCE_BULB.y, SCONCE_BULB.z + 0.08), c: R.sconce, r: 0.9 },                 // the sconce's pool on the back wall
      { p: W(-0.6, 0.15, 0.9), c: R.bounce, r: 2.2 },                                                   // the sun patch's warm floor bounce (doorway side)
      { p: W(-2.0, 0.15, 0.6), c: k3(R.bounce, 0.8), r: 1.8 },                                          // ... and by the bench
      { p: W(H.win[0], H.win[1], FZ + 0.35), c: k3(R.sun, 0.05), r: 1.4 },                              // the window's soft spill round the reveal
      { p: W(0.2, 1.5, 3.2), c: R.fill, r: 4.5 },                                                       // a cool camera-side fill
    ];
    setLights(S, L, R.au, R.ad);
    // ---- the next room: its own window sun (a little higher: its patch lands on its floor + right wall), calm mint ambient
    SN.u.uMapK.value = 0; SN.u.uAO.value = 0.6;
    (SN.u.uBA0.value as THREE.Vector3).set(-NX, 0, H.nextBackZ); (SN.u.uBA1.value as THREE.Vector3).set(NX, H.ceil, NZ);
    const nd = sd.clone(); nd.y = 0; nd.normalize().multiplyScalar(Math.cos(0.5)); nd.y = Math.sin(0.5); (SN.u.uSD.value as THREE.Vector3).copy(nd);
    setAperture(SN, 0, { c: W(-NX, (NWIN.y0 + NWIN.y1) / 2, (NWIN.z0 + NWIN.z1) / 2), n: V3(1, 0, 0), u: V3(0, 0, 1), v: V3(0, 1, 0), hw: (NWIN.z1 - NWIN.z0) / 2, hh: (NWIN.y1 - NWIN.y0) / 2, bays: 1, pier: 0, arch: false, cols: 2, rows: 2, bar: 0.015 });
    setAperture(SN, 1, null);
    (SN.u.uSC.value as THREE.Vector3).set(...R.nsun);
    setLights(SN, [{ p: W(0.4, 0.3, -2.2), c: k3(R.nsun, 0.06), r: 2.2 }, { p: W(0, 1.6, -0.9), c: k3(R.sconce, 0.25), r: 1.4 },
      { p: W(1.2, 1.62, H.nextBackZ + 0.35), c: k3(R.sconce, 1.1), r: 2.4 }], R.nau, R.nad);   // (QA B7) the next room's warm wall lamp
    // ---- emissive parts: the lamp bulb + shade (dies 900-903, the filament cools orange), the sconce, the sunset view cross-fade
    const ek = lp.k, em = lp.ember;
    (this.bulbM.uniforms.uEm.value as THREE.Vector3).set(3.2 * ek + 1.6 * em, 2.5 * ek + 0.45 * em, 1.4 * ek + 0.08 * em);
    (this.shadeM.uniforms.uSC.value as THREE.Vector3).set(...k3(R.sun, 0.15 * (0.2 + 0.8 * ek)));   // (QA-B12) the dead lamp's shade goes dark inside too
    (this.shadeM.uniforms.uSelf.value as THREE.Vector3).set(1.15 * ek + 0.1 * em, 0.85 * ek + 0.03 * em, 0.42 * ek);
    const sk = R.sconce[0] / 1.05;
    (this.scBulbM.uniforms.uEm.value as THREE.Vector3).set(2.8 * sk, 2.15 * sk, 1.2 * sk);
    (this.scGlassM.uniforms.uEm.value as THREE.Vector3).set(0.95 * sk, 0.72 * sk, 0.4 * sk);
    this.sunsetView.opacity = clamp01(R.view);
    this.sunsetView.visible = R.view > 0.002;
    // ---- THE TURN: the chain swing + the lamp head wobble (still outside shot 5)
    const C = chainAt(id, f);
    this.chain.rotation.set(0, 0, C.a); this.chain.position.y = CH_PIV.y - KNUCKLE + C.lift;
    this.lampHead.rotation.set(0, 0, C.wob);
  }
}
/** a non-indexed geometry with a white vertex colour (imat reads `color`) */
const clean1 = (g: THREE.BufferGeometry) => {
  const s = g.toNonIndexed(), n = s.getAttribute("position").count, ca = new Float32Array(n * 3).fill(1);
  s.setAttribute("color", new THREE.Float32BufferAttribute(ca, 3));
  return s;
};
