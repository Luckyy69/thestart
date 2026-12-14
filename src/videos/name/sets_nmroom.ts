// OWNER: agent a (sets). THE REHEARSAL ROOM (local to HEAD; shots 2 + 4: looks "rehearse" -> "spot" 391-399, "saved"). A ROUND, COSY
// cartoon BACKSTAGE DRESSING ROOM inside BEAN's skull, lit by the WORLD rig (two-tone + the shadow map: the low sun HEAD_SUN 270 / 8 sits
// BEHIND the back wall and only shines in through the two EYE WINDOWS: a backlight, long shadows toward the lens) + lightfx (the mirror
// bulbs, the work-lamp pool, THE SPOTLIGHT's feathered cone + pool, the eye-window beams).
//   SHELL: soft QUILTED PLUM wall panels (pillow puffs per 0.6 m panel, a gold button at every crossing: cute, never anatomical, no brain
//     folds, no veins) up to WALL_TOP, then a smooth ribbed DOME peaking at HD_CEIL; warm honey floor boards + a big round rug; baked
//     blue-violet AO; the front wall behind every camera (closed: never a floating box set). (started from buzz sets_bzctrl)
//   THE TWO ROUND EYE WINDOWS (back wall, EYE_WIN_C / EYE_WIN_D): smooth plates round them, a short tunnel through the thick wall, a THICK
//     BRASS RIM with rivets, a plum EYELID arc + three painted lashes at the outer corner; OUTSIDE: the garden party seen from inside his head
//     (sets_nmtex partyViewTex: soft focus) + gold clouds + THE LOW SUN as a painted disc through the LEFT eye window (HEAD_SUN_P).
//   THE EAR DOOR's ROUND OPENING in the right wall (EAR_DOOR_C, EAR_DOOR_D across: body draws the round door leaf + porthole) with a thick
//     BRASS FRAME + rivets + a little gold star keystone, a deep reveal through the thick wall, and behind it THE EAR HALL: a short backstage
//     CORRIDOR (honey boards + a red runner, dusty-pink wainscot walls with a gold dado, a barrel-vaulted cream ceiling with gold ribs, two
//     little sconces) ending in a ROUND WINDOW glowing warm (his ear: the party light). A corridor with a door, NEVER a tube.
//   FITTINGS (body draws the machines): the spotlight's brass RAIL high on the right wall (SPOT_C hangs off it), the work lamp's ceiling rose +
//     cord (WORK_LAMP_C), a dark plum back panel + gold edge behind the mirror (MIRROR_C), a brass back plate behind the mail slot + two tray
//     brackets (MAIL_SLOT_C / TRAY_C).
//   DRESSING (clear of the worker's spots + 0.5 m, the deli pole + sign, the ticket post, the cabinet, the door's swing): a COSTUME RAIL on the
//     left wall (bright hanging costumes), framed BLANK POSTERS (a star, a mask, a bow: no words), a gold STAR on a hook, a three-legged STOOL.
// The watermark corner (inWatermarkHead: every head camera, glides included) = plain wall / dome only: dressing there is dropped.
import * as THREE from "three";
import { HEAD } from "./story";
import { HEADD, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, shapeWall, rectPts, ellPts, funnel } from "./sets_kit";
import { hm, hp, rep2 } from "./sets_mat";
import { rugTex } from "./sets_ghkit";
import { cloudHD, CLOUD_GOLD } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { surf, ellRing, cornerGuard } from "./sets_nmkit";
import * as T from "./sets_nmtex";

const H = HEADD;
const X0 = H.x0, X1 = H.x1, BZ = H.backZ, FZ = H.frontZ, CEIL = H.ceil, WT = H.wallT;
/** the walls rise straight to WALL_TOP (above the eye windows), then the dome vaults up to HD_CEIL */
export const HD_WALL_TOP = 3.0;
const WALL_TOP = HD_WALL_TOP;
const TH = 0.3;                               // the back wall's thickness (the eye-window tunnels)
const RT = 0.26;                              // the right wall's thickness (the ear-door reveal)
const PQ = 0.6;                               // the quilt panel pitch (m)
const C = (h: string) => new THREE.Color(h);
const W = (x: number, y: number, z: number) => new THREE.Vector3(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
const corner = (x: number, y: number, z: number, rad: number) => inWatermarkOf([2, 4], W(x, y, z), rad);
const XC = (X0 + X1) / 2, ZC = (BZ + FZ) / 2, HX = (X1 - X0) / 2, HZ = (FZ - BZ) / 2;
/** the dome's height at (x, z): a superellipse vault, vertical where it meets the walls */
export const headDomeY = (x: number, z: number) => {
  const ax = Math.abs(x - XC) / HX, az = Math.abs(z - ZC) / HZ, q = Math.pow(ax ** 4 + az ** 4, 0.25);
  return WALL_TOP + (CEIL - WALL_TOP) * Math.sqrt(Math.max(0, 1 - q * q));
};
/** THE VISIBLE SUN (local): a far point on the line from the room's centre through the LEFT eye window's upper part (the right window shows
 *  the mirror side; the sun sits low in the left one) */
const SUN_EYE = new THREE.Vector3(H.eyeWin[0][0] + 0.1, H.eyeWin[0][1] + 0.08, BZ), SUN_CAM = new THREE.Vector3(-0.3, 1.35, 2.2);
/** (the disc sits just in front of the SKY CARD at BZ - 6.5, so the card can carry the watermark guard) its distance from SUN_CAM */
export const HEAD_SUN_D = (SUN_CAM.z - (BZ - 6.5)) / Math.max(0.2, (SUN_CAM.z - SUN_EYE.z) / SUN_EYE.distanceTo(SUN_CAM));
export const HEAD_SUN_P = SUN_EYE.clone().sub(SUN_CAM).normalize().multiplyScalar(HEAD_SUN_D).add(SUN_CAM);
const AO = C("#2a2466"), WHITE = C("#ffffff");
const [DY, DZ] = [H.earDoor[1], H.earDoor[2]], DR = H.earDoorD / 2;
const ao = (p: THREE.Vector3) => {
  let k = 0;
  const add = (d: number, s = 0.55, a = 0.5) => { if (d > 0.004) k = 1 - (1 - k) * (1 - a * Math.exp(-d / s)); };
  add(p.y, 0.4, 0.45); add(p.x - X0, 0.6, 0.42); add(X1 - p.x, 0.6, 0.42); add(p.z - BZ, 0.5, 0.3); add(FZ - p.z);
  if (p.y > WALL_TOP - 0.4) k = 1 - (1 - k) * (1 - 0.2 * Math.min(1, (p.y - WALL_TOP + 0.4) / 0.9));
  return WHITE.clone().lerp(AO, Math.min(0.66, k * 0.85));
};
/** a quilted pillow puff (0..1) for panel-local coords */
const puff = (a: number, b: number) => { const fa = a - Math.floor(a), fb = b - Math.floor(b); return Math.sin(Math.PI * fa) * Math.sin(Math.PI * fb); };
const flipIdx = (g: THREE.BufferGeometry) => { const ix = g.getIndex(); if (ix) { const a = ix.array as ArrayLike<number>, fl: number[] = []; for (let i = 0; i < a.length; i += 3) fl.push(a[i], a[i + 2], a[i + 1]); g.setIndex(fl); g.computeVertexNormals(); } return g; };

export class RehearsalRoom {
  root = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...HEAD);
    const B = new Bat(), B0 = B, V = V3, X = V(1, 0, 0), Y = V(0, 1, 0), Z = V(0, 0, 1);
    const qtex = T.plumQuiltTex();
    const quilt = (key: string, p: number, u0: number) => {
      const map = rep2(qtex, 1 / p, 1 / PQ); map.offset.set(-u0 / p, 0);
      return hm("nmhQuilt" + key, { map, vertexColors: true });
    };
    const mFloor = hm("nmhFloor", { map: rep2(T.honeyBoardTex(), 1, 1), vertexColors: true });
    const mDome = hm("nmhDome", { vertexColors: true }), mPlate = hm("nmhPlate", { vertexColors: true, side: THREE.DoubleSide }), mPlateE = cornerGuard(hm("nmhPlateE", { vertexColors: true, side: THREE.DoubleSide }), 0.45), mShell = hm("nmhShell", { vertexColors: true });
    const mTun = cornerGuard(hm("nmhTunnel", { vertexColors: true, side: THREE.DoubleSide }), 0.7), mBrass = hp("nmhBrass", { vertexColors: true, shininess: 70 });
    const mWood = hm("nmhWood", { vertexColors: true }), mLash = hm("nmhLash", { vertexColors: true }), mPaint = hm("nmhPaint", { vertexColors: true });
    const mCloth = hm("nmhCloth", { vertexColors: true });
    // ================================================== SHELL: floor + quilted walls
    B.add(surf(V(0, 0, 0), X, V(0, 0, -1), X0, X1, -FZ, -BZ, [], 0.2, ao), mFloor);
    const qwall = (key: string, o: THREE.Vector3, U: THREE.Vector3, u0: number, u1: number, holes: [number, number, number, number][] = []) => {
      const n = Math.max(1, Math.round((u1 - u0) / PQ)), p = (u1 - u0) / n, A = 0.045;
      const disp = (u: number, v: number) => A * puff((u - u0) / p, v / PQ) * (v < WALL_TOP ? 1 : 0);
      B.add(surf(o, U, Y, u0, u1, 0, WALL_TOP, holes, 0.075, ao, disp), quilt(key, p, u0));
    };
    const [PA, PB] = H.eyeWin, pr = H.eyeWinD / 2;
    const plate = (c: readonly number[]): [number, number, number, number] => {
      const u0 = X0 + PQ * Math.floor((c[0] - pr - 0.3 - X0) / PQ), u1 = X0 + PQ * Math.ceil((c[0] + pr + 0.3 - X0) / PQ);
      return [u0, u1, PQ * Math.floor((c[1] - pr - 0.25) / PQ), WALL_TOP];
    };
    const plates = [plate(PA), plate(PB)];
    // the ear-door plate in the right wall (u = z): grid-aligned from the floor to above the frame
    const dpu0 = BZ + PQ * Math.floor((DZ - DR - 0.22 - BZ) / PQ), dpu1 = BZ + PQ * Math.ceil((DZ + DR + 0.22 - BZ) / PQ), dpv1 = PQ * Math.ceil((DY + DR + 0.28) / PQ);
    qwall("B", V(0, 0, BZ), X, X0, X1, plates);
    qwall("L", V(X0, 0, 0), V(0, 0, -1), -FZ, -BZ);
    qwall("R", V(X1, 0, 0), Z, BZ, FZ, [[dpu0, dpu1, 0, dpv1]]);
    qwall("F", V(0, 0, FZ), V(-1, 0, 0), -X1, -X0);
    // a gold skirting + dado-free top band on the walls (a warm line that reads the room's round shape)
    for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, dpu0], [X1 - 0.05, X1, dpu1, FZ]]) B.box(mBrass, a0, 0, b0, a1, 0.08, b1, "#c8962e");
    // the eye plates (round holes) + their gold-edged frames + the tunnels + the thick brass rims with rivets + THE EYELIDS + lashes
    const holes = [PA, PB].map((c) => ellPts(c[0], c[1], pr, pr, 64));
    plates.forEach((Pp, i) => {
      const cHex = "#" + ao(V((Pp[0] + Pp[1]) / 2, (Pp[2] + Pp[3]) / 2, BZ)).multiply(C("#f0c0dc")).getHexString();
      B.add(shapeWall(rectPts(Pp[0], Pp[1], Pp[2], Pp[3]), [holes[i]], (u, v) => V(u, v, BZ)), mPlateE, undefined, cHex);
      const f = 0.05, d = 0.035, fc = "#c8962e";
      B.box(mBrass, Pp[0], Pp[2] - f / 2, BZ, Pp[1], Pp[2] + f / 2, BZ + d, fc);
      for (const u of [Pp[0], Pp[1]]) B.box(mBrass, u - f / 2, Pp[2], BZ, u + f / 2, Pp[3], BZ + d, fc);
    });
    B.add(flipIdx(shapeWall(rectPts(X0 - WT, X1 + WT, -0.3, CEIL + 0.3), holes, (u, v) => V(u, v, BZ - TH))), mShell, undefined, "#5a2a5a");
    [PA, PB].forEach((c, wi) => {
      const a = ellPts(c[0], c[1], pr, pr, 64);
      B.add(funnel(a, a, 0, -TH, (u, v, d) => V(u, v, BZ + d)), mTun, undefined, "#e8b0d0");
      B.add(ellRing(pr + 0.05, pr + 0.05, 0.08, 96, 16), mBrass, TRS(c[0], c[1], BZ + 0.025), "#e8b440");
      B.add(ellRing(pr + 0.02, pr + 0.02, 0.03, 96, 10), mBrass, TRS(c[0], c[1], BZ - TH + 0.02), "#c8902a");
      for (let k = 0; k < 12; k++) { const an = (k / 12) * Math.PI * 2; B.sph(mBrass, TRS(c[0] + Math.cos(an) * (pr + 0.05), c[1] + Math.sin(an) * (pr + 0.05), BZ + 0.1, 0, 0, 0, [0.022, 0.022, 0.018]), 10, "#f0c860"); }
      const out = wi === 0 ? -1 : 1, lr = pr + 0.15;
      B.add(new THREE.TorusGeometry(lr, 0.035, 10, 48, Math.PI * 0.78), mLash, TRS(c[0], c[1], BZ + 0.03, 0, 0, Math.PI * 0.11), "#4a1e4e");
      for (let k = 0; k < 3; k++) {
        const an = out > 0 ? 0.36 + k * 0.3 : Math.PI - 0.36 - k * 0.3;
        const p0 = V(c[0] + Math.cos(an) * lr, c[1] + Math.sin(an) * lr, BZ + 0.03), dirv = V(Math.cos(an), Math.sin(an), 0);
        const p2 = p0.clone().addScaledVector(dirv, 0.12).add(V(out * 0.04, -0.01, 0));
        if (p2.y > WALL_TOP - 0.04 || corner(p2.x, p2.y, p2.z, 0.1)) continue;
        const p1 = p0.clone().lerp(p2, 0.55).add(V(0, 0.015, 0));
        B.tube(mLash, [p0, p1, p2], 0.017, 12, "#4a1e4e", 8);
        B.sph(mLash, TRS(p2.x, p2.y, p2.z, 0, 0, 0, 0.019), 8, "#4a1e4e");
      }
    });
    // ================================================== THE EAR DOOR's round opening: plate + reveal + brass frame (body draws the leaf)
    {
      const toR = (u: number, v: number) => V(X1, v, u), hole = ellPts(DZ, DY, DR, DR, 72);
      const cHex = "#" + ao(V(X1, DY, DZ)).multiply(C("#e8a8cc")).getHexString();
      B.add(shapeWall(rectPts(dpu0, dpu1, 0, dpv1), [hole], toR), mPlate, undefined, cHex);
      // the plate's gold edge (top + sides)
      B.box(mBrass, X1 - 0.035, dpv1 - 0.025, dpu0, X1, dpv1 + 0.025, dpu1, "#c8962e");
      for (const u of [dpu0, dpu1]) B.box(mBrass, X1 - 0.035, 0, u - 0.025, X1, dpv1, u + 0.025, "#c8962e");
      // the reveal through the thick wall (the door leaf sits in it) + the outer face of the right wall with the same hole
      B.add(funnel(hole, hole, 0, RT, (u, v, d) => V(X1 + d, v, u)), mTun, undefined, "#d89ab8");
      B.add(flipIdx(shapeWall(rectPts(BZ - TH, FZ + WT, -0.3, CEIL + 0.3), [hole], (u, v) => V(X1 + RT, v, u))), mShell, undefined, "#5a2a5a");
      // the thick brass frame + rivets + a gold star keystone
      B.add(ellRing(DR + 0.06, DR + 0.06, 0.075, 120, 16), mBrass, TRS(X1 - 0.02, DY, DZ, Math.PI / 2), "#e8b440");
      for (let k = 0; k < 16; k++) {
        const an = (k / 16) * Math.PI * 2, y = DY + Math.sin(an) * (DR + 0.06);
        if (y < 0.06) continue;
        B.sph(mBrass, TRS(X1 - 0.09, y, DZ + Math.cos(an) * (DR + 0.06), 0, 0, 0, [0.018, 0.022, 0.022]), 10, "#f6d070");
      }
      const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? 0.05 : 0.11; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (k) st.lineTo(px, py); else st.moveTo(px, py); }
      B.add(new THREE.ExtrudeGeometry(st, { depth: 0.03, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 }), mBrass, TRS(X1 - 0.12, DY + DR + 0.16, DZ, -Math.PI / 2), "#ffd23a");
    }
    // ================================================== THE EAR HALL (behind the door: a short backstage corridor to a round warm window;
    // its own batch: it receives NO sun shadows (no hard shadow blocks in the corridor), the shell round it still casts)
    {
      const BM = B0, B = new Bat();
      const hx0 = X1 + RT, hx1 = X1 + 3.4, hz0 = DZ - 0.85, hz1 = DZ + 0.85, hw = 1.6, vy = 1.55, vr = (hz1 - hz0) / 2;
      const mHall = hm("nmhHallW", { map: rep2(T.hallTex(), 1, 1 / 1.55), vertexColors: true, side: THREE.DoubleSide });
      const mHf = hm("nmhHallF", { map: rep2(T.honeyBoardTex(), 1, 1), vertexColors: true, side: THREE.DoubleSide });
      const warm = (p: THREE.Vector3) => { const u = (p.x - X1) / (hx1 - X1); return C("#8a6a9a").lerp(WHITE, 0.35 + 0.65 * u); };
      B.add(surf(V(0, 0, 0), X, V(0, 0, -1), hx0, hx1, -hz1, -hz0, [], 0.2, warm), mHf);
      B.add(surf(V(0, 0, hz0), X, Y, hx0, hx1, 0, vy, [], 0.2, warm), mHall);
      B.add(surf(V(0, 0, hz1), V(-1, 0, 0), Y, -hx1, -hx0, 0, vy, [], 0.2, warm), mHall);
      // the barrel vault (cream) + gold ribs
      const vg = new THREE.CylinderGeometry(vr, vr, hx1 - hx0, 28, 1, true, 0, Math.PI);
      B.add(vg, hm("nmhHallV", { vertexColors: true, side: THREE.DoubleSide }), TRS((hx0 + hx1) / 2, vy, DZ, 0, 0, Math.PI / 2), "#f6e2c8");
      for (let k = 0; k < 4; k++) { const x = hx0 + 0.35 + k * 0.85; B.add(new THREE.TorusGeometry(vr - 0.02, 0.025, 8, 32, Math.PI), mBrass, TRS(x, vy, DZ, Math.PI / 2), "#d8a83a"); }
      // a red runner down the middle
      B.box(mCloth, hx0, 0.003, DZ - 0.38, hx1 - 0.05, 0.012, DZ + 0.38, "#d0404a");
      B.box(mCloth, hx0, 0.012, DZ - 0.32, hx1 - 0.05, 0.014, DZ - 0.3, "#ffd23a"); B.box(mCloth, hx0, 0.012, DZ + 0.3, hx1 - 0.05, 0.014, DZ + 0.32, "#ffd23a");
      // the end wall with a ROUND WINDOW glowing warm (his ear: the party light)
      const er = 0.55, ey = 1.05, eh = ellPts(DZ, ey, er, er, 64);
      B.add(shapeWall(rectPts(hz0, hz1, 0, vy + vr), [eh], (u, v) => V(hx1, v, u)), mPlate, undefined, "#f0b0b0");
      B.add(ellRing(er + 0.04, er + 0.04, 0.05, 80, 12), mBrass, TRS(hx1 - 0.02, ey, DZ, Math.PI / 2), "#e8b440");
      const glow = new THREE.Mesh(new THREE.CircleGeometry(er + 0.02, 48), new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.6, 1.35, 1.05), fog: false }));
      glow.position.set(hx1 + 0.05, ey, DZ); glow.rotation.y = -Math.PI / 2; glow.layers.set(NOINK); R.add(glow);
      const glowBg = new THREE.Mesh(new THREE.CircleGeometry(er + 0.02, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.25, 0.95, 0.7), fog: false }));
      glowBg.position.set(hx1 + 0.08, ey, DZ); glowBg.rotation.y = -Math.PI / 2; glowBg.layers.set(NOINK); R.add(glowBg);
      // two little brass sconces with warm bulbs
      for (const z of [hz0 + 0.03, hz1 - 0.03]) {
        const x = hx0 + 1.4, s = z < DZ ? 1 : -1;
        B.rbox(mBrass, 0.1, 0.16, 0.03, 0.012, TRS(x, 1.2, z), "#d8a83a");
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.045, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 1.8, 1.2), fog: false }));
        b.position.set(x, 1.27, z + s * 0.06); b.layers.set(NOINK); R.add(b);
      }
      // the hall's outer box (closed for the shadow map: the sun never cuts into it)
      BM.box(mShell, hx0, -0.3, hz0 - 0.12, hx1 + 0.3, vy + vr + 0.2, hz0 - 0.01, "#5a2a5a");
      BM.box(mShell, hx0, -0.3, hz1 + 0.01, hx1 + 0.3, vy + vr + 0.2, hz1 + 0.12, "#5a2a5a");
      BM.box(mShell, hx0, vy + vr + 0.05, hz0 - 0.12, hx1 + 0.3, vy + vr + 0.2, hz1 + 0.12, "#5a2a5a");
      BM.box(mShell, hx0, -0.3, hz0 - 0.12, hx1 + 0.3, -0.005, hz1 + 0.12, "#3a2a3a");
      for (const m of B.build(R, false)) m.receiveShadow = false;
    }
    // the outer shell (left, front, floor slab, roof slab: closed for the sun's shadow map; the right one is the holed face above)
    B.box(mShell, X0 - WT, -0.3, BZ - TH, X0 - 0.003, CEIL + 0.3, FZ + WT, "#5a2a5a");
    B.box(mShell, X0 - WT, -0.3, FZ + 0.003, X1 + RT, CEIL + 0.3, FZ + WT, "#5a2a5a"); B.box(mShell, X0 - WT, -0.3, BZ - TH, X1 + RT, -0.003, FZ + WT, "#3a2a3a");
    B.box(mShell, X0 - WT, CEIL + 0.06, BZ - TH, X1 + RT, CEIL + 0.3, FZ + WT, "#5a2a5a");
    // ================================================== THE DOME (a fine grid following headDomeY) + its gold ribs
    {
      const st = 0.08, nx = Math.round((X1 - X0) / st), nz = Math.round((FZ - BZ) / st), pos: number[] = [], cl: number[] = [], idx: number[] = [];
      const p = new THREE.Vector3();
      for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
        const x = X0 + ((X1 - X0) * i) / nx, z = BZ + ((FZ - BZ) * j) / nz;
        p.set(x, headDomeY(x, z), z); pos.push(p.x, p.y, p.z);
        const c = ao(p).multiply(C("#d8a0cc")); cl.push(c.r, c.g, c.b);
      }
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, c = a + nx + 2, e = a + nx + 1; idx.push(a, c, e, a, b, c); }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3));
      g.setIndex(idx); g.computeVertexNormals();
      B.add(g, mDome);
      const rib = (pts: THREE.Vector3[]) => { if (pts.length > 2) B.tube(mBrass, pts, 0.03, pts.length * 2, "#c8962e", 8); };
      for (const z of [0.4, 2.0, 3.6]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = X0 + 0.03 + ((X1 - X0 - 0.06) * i) / 40; pts.push(V(x, headDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const x of [-1.2, 0.4]) { const pts: THREE.Vector3[] = []; for (let i = 0; i <= 50; i++) { const z = BZ + 0.6 + ((FZ - BZ - 0.66) * i) / 50; pts.push(V(x, headDomeY(x, z) - 0.025, z)); } rib(pts); }
      for (const [a0, a1, b0, b1] of [[X0, X1, BZ, BZ + 0.05], [X0, X1, FZ - 0.05, FZ], [X0, X0 + 0.05, BZ, FZ], [X1 - 0.05, X1, BZ, FZ]]) B.box(mBrass, a0, WALL_TOP - 0.05, b0, a1, WALL_TOP, b1, "#c8962e");
    }
    // ================================================== THE ROUND RUG (centre of the room, clear of the deli + mirror spots)
    {
      const rug = new THREE.Mesh(new THREE.CircleGeometry(1.25, 64), hm("nmhRug", { map: rugTex("nmhRug", [[512, "#ffd23a"], [470, "#c83a5a"], [400, "#f08aa0"], [300, "#c83a5a"], [240, "#fff0d8"], [120, "#2a8a9a"]], [430, "#fff0d8", 28]), transparent: true, alphaTest: 0.5 }));
      rug.rotation.x = -Math.PI / 2; rug.position.set(0.1, 0.006, 0.9); rug.scale.set(1.25, 1, 1); rug.receiveShadow = true; rug.frustumCulled = false; R.add(rug);
    }
    // ================================================== FITTINGS (body draws the machines)
    {
      // THE SPOTLIGHT's brass rail high on the right wall (two stand-off brackets) + a yoke plate at SPOT_C
      const [sx, sy, sz] = H.spot, ry = Math.min(sy + 0.26, WALL_TOP - 0.08), rx = X1 - 0.08;
      B.rod(mBrass, V(rx, ry, BZ + 0.25), V(rx, ry, sz + 1.15), 0.022, 10, "#d8a83a");
      for (const z of [BZ + 0.3, sz + 1.05]) { B.rod(mBrass, V(X1, ry, z), V(rx, ry, z), 0.016, 8, "#c8902a"); B.cyl(mBrass, 0.045, 0.045, 0.02, 16, TRS(X1 - 0.01, ry, z, 0, 0, Math.PI / 2), "#d8a83a"); }
      for (const z of [BZ + 0.25, sz + 1.15]) B.sph(mBrass, TRS(rx, ry, z, 0, 0, 0, 0.03), 10, "#f0c860");
      B.rod(mBrass, V(rx, ry, sz), V(sx, sy + 0.12, sz), 0.014, 8, "#c8902a");
      // THE WORK LAMP's ceiling rose + cord (body draws the shade + bulb below WORK_LAMP_C + 0.15)
      const [lx, ly, lz] = H.workLamp, top = headDomeY(lx, lz);
      B.cyl(mBrass, 0.07, 0.08, 0.035, 20, TRS(lx, top - 0.017, lz), "#d8a83a");
      B.rod(mWood, V(lx, top - 0.03, lz), V(lx, ly + 0.16, lz), 0.008, 6, "#2a1a3a");
      // a dark plum back panel + gold edge behind THE MIRROR (body draws the frame, glass + bulbs)
      const [mx, my] = H.mirror, mw = H.mirrorW / 2 + 0.22, mh = H.mirrorH / 2 + 0.16;
      B.rbox(mPaint, mw * 2, mh * 2, 0.03, 0.05, TRS(mx, my, BZ + 0.016), "#3a1a40");
      B.rbox(mBrass, mw * 2 + 0.06, mh * 2 + 0.06, 0.02, 0.06, TRS(mx, my, BZ + 0.006), "#c8962e");
      // a brass back plate behind THE MAIL SLOT + two tray brackets under THE TRAY
      const [, oy, oz] = H.slot, [, ty, tz] = H.tray;
      B.rbox(mBrass, 0.025, 0.2, 0.46, 0.01, TRS(X1 - 0.012, oy, oz), "#d8a83a");
      for (const s of [-1, 1]) {
        const z = tz + s * 0.2;
        B.box(mBrass, X1 - 0.02, ty - 0.24, z - 0.015, X1, ty - 0.02, z + 0.015, "#c8902a");
        B.rod(mBrass, V(X1 - 0.01, ty - 0.22, z), V(X1 - 0.4, ty - 0.03, z), 0.012, 6, "#c8902a");
      }
    }
    // ================================================== DRESSING
    // (left wall) a COSTUME RAIL with bright hanging costumes (a gold sequin dress, a teal jacket, a red cape, a striped top)
    {
      const x = X0 + 0.34, z0 = 0.9, z1 = 2.6, y = 1.55;
      if (!corner(x, y, (z0 + z1) / 2, 0.9)) {
        for (const z of [z0, z1]) { B.rod(mBrass, V(x, 0.03, z), V(x, y, z), 0.02, 10, "#d8a83a"); B.cyl(mPaint, 0.14, 0.16, 0.04, 16, TRS(x, 0.02, z), "#3a2040"); B.sph(mBrass, TRS(x, y, z, 0, 0, 0, 0.032), 10, "#f0c860"); }
        B.rod(mBrass, V(x, y, z0), V(x, y, z1), 0.016, 8, "#d8a83a");
        const cols = ["#ffc83a", "#2ab0a8", "#e0303a", "#f4ecd8", "#7a4ad8"];
        cols.forEach((c, k) => {
          const z = z0 + 0.22 + k * 0.31, h = 0.7 + (k % 2) * 0.18;
          B.tube(mWood, [V(x, y + 0.06, z), V(x, y + 0.01, z + 0.03), V(x, y - 0.05, z)], 0.007, 8, "#2a1a3a", 6);
          B.rod(mWood, V(x - 0.17, y - 0.06, z), V(x + 0.17, y - 0.06, z), 0.01, 6, "#2a1a3a");
          B.rbox(mCloth, 0.36, h, 0.06, 0.03, TRS(x, y - 0.06 - h / 2, z, 0, 0, 0), c);
          B.rbox(mCloth, 0.44, 0.1, 0.07, 0.03, TRS(x, y - 0.06 - h + 0.05, z), c);
        });
      }
      // framed BLANK POSTERS (no words) + a gold STAR on a hook
      const posters: [number, number, number, number][] = [[X0 + 0.02, 1.85, -0.35, 0], [X0 + 0.02, 1.75, 3.55, 1], [-2.05, 1.6, BZ + 0.02, 2]];
      posters.forEach(([px, py, pz, k]) => {
        if (corner(px, py, pz, 0.45)) return;
        const back = pz === BZ + 0.02, w = 0.48, h = 0.66, ry = back ? 0 : Math.PI / 2;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), hm("nmhPoster" + k, { map: T.posterTex(k) }));
        m.position.set(back ? px : px + 0.04, py, back ? pz + 0.03 : pz); m.rotation.y = ry; m.receiveShadow = true; R.add(m);
        B.rbox(mWood, back ? w + 0.08 : 0.03, h + 0.08, back ? 0.03 : w + 0.08, 0.012, TRS(back ? px : px + 0.02, py, back ? pz + 0.012 : pz), "#c8962e");
      });
      if (!corner(X0 + 0.05, 2.35, 1.75, 0.25)) {
        const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? 0.07 : 0.16; const px = Math.cos(a) * rr, py = Math.sin(a) * rr; if (k) st.lineTo(px, py); else st.moveTo(px, py); }
        B.add(new THREE.ExtrudeGeometry(st, { depth: 0.035, bevelEnabled: true, bevelSize: 0.01, bevelThickness: 0.01, bevelSegments: 2 }), mBrass, TRS(X0 + 0.06, 2.3, 1.75, Math.PI / 2), "#ffd23a");
        B.rod(mBrass, V(X0, 2.5, 1.75), V(X0 + 0.07, 2.47, 1.75), 0.01, 6, "#c8902a");
      }
      // a three-legged STOOL (front-left, clear of the deli line + the worker's trot)
      const sx = -1.55, sz = 0.3;
      B.cyl(mPaint, 0.2, 0.2, 0.06, 24, TRS(sx, 0.62, sz), "#e0303a");
      B.cyl(mBrass, 0.205, 0.205, 0.02, 24, TRS(sx, 0.6, sz), "#d8a83a");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + 0.4; B.rod(mWood, V(sx + Math.cos(a) * 0.08, 0.6, sz + Math.sin(a) * 0.08), V(sx + Math.cos(a) * 0.2, 0, sz + Math.sin(a) * 0.2), 0.02, 8, "#8a5a32"); }
      B.torus(mBrass, 0.14, 0.012, TRS(sx, 0.26, sz, 0, Math.PI / 2), "#d8a83a");
    }
    // ================================================== OUTSIDE: the garden party (a soft painted view) + clouds + THE LOW SUN
    {
      // THE SKY CARD (opaque, behind the view: hides the world sky through the eye windows so the watermark guard can dim it in the corner)
      const sky = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), cornerGuard(new THREE.MeshBasicMaterial({ map: T.headSkyTex(), fog: false }), 0.8));
      sky.position.set(0, 7, BZ - 7); sky.layers.set(NOINK); sky.renderOrder = -1; sky.frustumCulled = false; R.add(sky);
      const vw = 9, vh = 2.6, vz = BZ - 3;
      const view = new THREE.Mesh(new THREE.PlaneGeometry(vw, vh), cornerGuard(new THREE.MeshBasicMaterial({ map: T.partyViewTex(), transparent: true, depthWrite: false, fog: false })));
      view.position.set(0, 2.55 - vh / 2, vz); view.layers.set(NOINK); view.renderOrder = 1; view.frustumCulled = false; R.add(view);
      const cl: [number, number, number][] = [[262, 12, 220], [280, 15, 260]];
      cl.forEach(([bd, el, w], i) => {
        const b = THREE.MathUtils.degToRad(bd), e = THREE.MathUtils.degToRad(el), d = 10.4 / Math.max(0.2, -Math.sin(b) * Math.cos(e));
        const cp = new THREE.Vector3(Math.cos(b) * Math.cos(e) * d, 1.75 + Math.sin(e) * d, 3.6 + Math.sin(b) * Math.cos(e) * d);
        if (inWatermarkOf([2, 4], W(cp.x, cp.y, cp.z), w * 0.5)) return;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), cornerGuard(new THREE.MeshBasicMaterial({ map: cloudHD(961 + i, CLOUD_GOLD), transparent: true, depthWrite: false, fog: false }), 0, true));
        m.position.copy(cp); m.lookAt(0, cp.y, 3.6); m.scale.set((w * d) / 1500, (w * d) / 1500, 1); m.layers.set(NOINK); m.renderOrder = 0; R.add(m);
      });
      const disc = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), cornerGuard(new THREE.MeshBasicMaterial({ map: T.sunTex(), color: new THREE.Color(1.25, 1.12, 1.02), transparent: true, depthWrite: false, fog: false }), 0, true));
      disc.position.copy(HEAD_SUN_P); disc.lookAt(SUN_CAM); disc.scale.setScalar(2 * HEAD_SUN_D * Math.tan(THREE.MathUtils.degToRad(2.6)));
      disc.layers.set(NOINK); disc.renderOrder = 0; disc.frustumCulled = false; R.add(disc);
    }
    B.build(R, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, _t: number, _f: number) { /* nothing moves in the shell */ }
}
