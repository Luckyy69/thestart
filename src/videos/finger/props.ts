// OWNER: agent b (interior). The PROPS of "Puppet Fingers" (pure functions of (id, t)). Things HELD in hands are CAST's (the puppeteers'
// CONTROL BARS; the stagehand's hands on body's lever): props never float near a hand.
//   THE KITCHEN (shots 1-2, 6, 7, 10; local to DESK):
//     THE TABLE (TABLE_L, TABLE_W x TABLE_D, top TABLE_Y): a chunky honey-wood kitchen table (a calm, bare, mid-tone top: no cloth under
//     HAND_L / ELBOW_L so the trick hand + its drop shadows READ), tapered legs + an apron. THE CHAIR (CHAIR_L, seat SEAT_Y): a high-backed
//     spindle chair behind BEAN (its top rail below his shoulders). THE DESK LAMP (LAMP_L base -> an elbowed teal arm -> the shade at
//     LAMPHEAD_L aimed down at HAND_L, a cream inside, the bulb + a halo glow on lampOn: OFF in 1-2, ON in 6, 7, 10). Far left only: a
//     blue mug of tea + a plate of toast on a gingham mat.
//   THE PUPPET THEATRE (shots 3-5, 8-9; local to THEATRE): framed theatre SIGNS (gold frames, chunky letters, >= 6 %):
//     "FOREARM" (FOREARMSIGN_L, cream) hung on two brass hooks off the bridge rail;  "PALM" (PALMSIGN_L, cream) on the balcony front;
//     "TENDONS" (a DEEP TEAL board, cream letters, little down-arrows at the strings) = a hinged FLIP-DOWN board under the bridge front
//       (TENDONS_HINGE): folded flat under the deck (hidden) until 412, it swings DOWN 412-424 with a damped bounce + hangs BEHIND the five
//       strings (they run in front of it: it labels them, never covers them or a face); held in 5; folded away (gone) in 8-9;
//     "LAZY?" (cream placard at LAZYSIGN_L) pushed in from the stage-LEFT wing on a long vaudeville POLE (a crook on its top-left corner,
//       clear of THE KNOT) on tiedAt.sign (766-780 in, swinging to rest; 840-850 out); fx stamps the X at lazySign().c.
//     Dressing: a bucket + a broom by the stagehand (stage-left house floor), pin rails with rope + sandbags on both side walls.
// Generic, no logos or brands. Nothing in a camera space (sets_layout *D) or between a camera and a face. No z-fighting.
import * as THREE from "three";
import {
  SHOTS, DESK, THEATRE, V3, Place, FPS, TABLE_L, TABLE_W, TABLE_D, TABLE_Y, CHAIR_L, SEAT_Y, LAMP_L, LAMPHEAD_L, HAND_L, FOREARMSIGN_L,
  PALMSIGN_L, PALMSIGN_W, PALMSIGN_H, LAZYSIGN_L, LAZYSIGN_W, LAZYSIGN_H, BRIDGE_Y, PUP_X, RAIL_Y,
  smooth, tiedAt, inShow, inKnot,
} from "./story";
import { rbox, lmat, mesh, spr, wig } from "./body_kit";
import { Batch, cylY, cylZ, sph, rod3, tmat, glowSprite } from "./body_mat";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { signTex, INK } from "./body_fgart";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the table top centre (world) */
export const TABLE_AT: V3 = at(DESK, TABLE_L[0], TABLE_Y, TABLE_L[2]);
/** the desk lamp's bulb (world: inside LAMPHEAD_L) + on (0..1) at (id, t): off in the morning (1-2), on at dusk (6, 7, 10) */
export const LAMP_AT: V3 = at(DESK, ...LAMPHEAD_L);
export const lampOn = (id: number, _t: number) => (id === 6 || id === 7 || id === 10 ? 1 : 0);
/** the theatre signs' face centres (world) */
/** "FOREARM" is drawn BIGGER than story's FOREARMSIGN_W x FOREARMSIGN_H (1.6 x 0.42): 2.4 x 0.52, centre y 3.0 (on the rail front, its
 *  top 3.26 stays under the puppeteers' chins), so its letters stay ~6 % when the camera frames all five puppeteers (~2.6 m wide) */
export const FA_W = 2.4, FA_H = 0.52;
// (QA fix B14) the sign hangs 0.38 m IN FRONT of the rail on two raked brass brackets: the five strings pass BEHIND it (they no longer
// cross its letters)
export const FA_C: V3 = [FOREARMSIGN_L[0], 3.0, FOREARMSIGN_L[2] + 0.38];
export const FOREARMSIGN_AT: V3 = at(THEATRE, ...FA_C);
export const PALMSIGN_AT: V3 = at(THEATRE, ...PALMSIGN_L);
/** THE "TENDONS" flip-down board (local to THEATRE): its hinge line (under the bridge's front edge) + its size */
export const TENDONS_HINGE: V3 = [0, BRIDGE_Y - 0.14, -1.93];
export const TENDONS_W = 2.4, TENDONS_H = 0.56; // (QA fix A11) shallower: it hangs between the bridge + the BIG puppets' heads, BEHIND the strings
const TND_DROP = 0.04;                                  // the board's top edge below the hinge (the straps)
/** the board's swing angle (rad about x at the hinge: pi/2 = folded flat under the deck, 0 = hanging, < 0 = swung toward the house) */
const tendonsAng = (id: number, t: number) => {
  if (id === 5) return 0;
  if (!inShow(id)) return Math.PI / 2;
  const tau = t - 412 / FPS;
  return tau <= 0 ? Math.PI / 2 : (Math.PI / 2) * (1 - spr(tau, 10, 18));
};
/** the "TENDONS" sign: its face centre (world) + k (0 = folded away under the bridge, out of every frame .. 1 = hanging) at (id, t):
 *  it flips down 412-424 (a damped bounce), hangs in 4 + 5, gone in 8-9 */
export const tendonsSign = (id: number, t: number): { c: V3; k: number } => {
  const k = id === 5 ? 1 : inShow(id) ? smooth((t * FPS - 412) / 12) : 0, a = tendonsAng(id, t), r = TND_DROP + TENDONS_H / 2;
  return { c: at(THEATRE, TENDONS_HINGE[0], TENDONS_HINGE[1] - r * Math.cos(a) - 0.025 * Math.sin(a), TENDONS_HINGE[2] - r * Math.sin(a) + 0.025 * Math.cos(a)), k };
};
/** the "LAZY?" placard on its pole: x slide (m, 0 = in place), rotation (rad about z at the crook) at (id, t) */
const LZ_OUT = 2.7;
const lazyPose = (id: number, t: number) => {
  if (!inKnot(id)) return { k: 0, dx: -LZ_OUT, rz: 0 };
  const f = t * FPS, k = tiedAt(id, t).sign, kp = tiedAt(id, t - 1 / FPS).sign, v = k - kp;
  const settle = f >= 780 && f < 840 ? 0.07 * wig((f - 780) / FPS, 9, 0.45) : f >= 850 ? 0 : 0;
  return { k, dx: -LZ_OUT * (1 - k), rz: -1.1 * v + settle };
};
/** the placard's face centre at rest (local to THEATRE): LAZYSIGN_L lowered to y 1.82 so it sits BETWEEN the knot's tails (above) and
 *  the ring puppet's head (below) as seen from the low C9 cameras (at 2.05 it hid the knot) */
export const LZ_C: V3 = [LAZYSIGN_L[0], 1.82, LAZYSIGN_L[2]];
/** the crook point (local to THEATRE) the placard hangs from: its top-left corner */
const LZ_CROOK: V3 = [LZ_C[0] - LAZYSIGN_W / 2 + 0.03, LZ_C[1] + LAZYSIGN_H / 2 + 0.07, LZ_C[2]];
/** the "LAZY?" placard: its face centre (world) + k (0 = off in the stage-left wing .. 1 = in) at (id, t) (fx stamps the X at c) */
export const lazySign = (id: number, t: number): { c: V3; k: number } => {
  const P = lazyPose(id, t), ox = LZ_C[0] - LZ_CROOK[0], oy = LZ_C[1] - LZ_CROOK[1], c = Math.cos(P.rz), s = Math.sin(P.rz);
  return { c: at(THEATRE, LZ_CROOK[0] + P.dx + ox * c - oy * s, LZ_CROOK[1] + ox * s + oy * c, LZ_C[2] + 0.012), k: P.k };
};

const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
/** a framed sign: a gold-wood backing box + the painted face 6 mm proud of it (face centre at the group origin, facing +z) */
const signMesh = (tex: THREE.Texture, w: number, h: number, d = 0.035) => {
  const g = new THREE.Group(), B = new Batch(0.3);
  B.add(rbox(w + 0.02, h + 0.02, d, 0.02).translate(0, 0, -d / 2 - 0.006), "#a8782a", "paint");
  B.build(g);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(tex, "paint", 0.3)); face.receiveShadow = true; g.add(face);
  fin(g); return g;
};
const ginghamTex = () => ctex("fg_gingham", 256, 256, (g) => {
  g.fillStyle = "#fff6ec"; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(214,58,68,0.55)"; for (let k = 0; k < 8; k++) { g.fillRect(k * 32, 0, 16, 256); g.fillRect(0, k * 32, 256, 16); }
  g.strokeStyle = INK; g.lineWidth = 6; g.strokeRect(3, 3, 250, 250);
});

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { desk: new THREE.Group(), theatre: new THREE.Group() };
  private bulb: THREE.MeshPhongMaterial; private lampGlow: THREE.Sprite;
  private tendons = new THREE.Group(); private lazy = new THREE.Group(); private lazyRot = new THREE.Group();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    // ======================= THE KITCHEN (local to DESK) =======================
    const d = G.desk; d.position.set(...DESK);
    const [tx, , tz] = TABLE_L, ty = TABLE_Y, wood = lmat("wood", { color: "#e0a868", ox: DESK[0], glow: 0.16, spec: 0.12 }), woodDk = lmat("wood", { color: "#a86a38", ox: DESK[0], glow: 0.1, spec: 0.1 });
    // the table: a thick top, an apron, four tapered legs
    d.add(mesh(rbox(TABLE_W, 0.055, TABLE_D, 0.018), wood, tx, ty - 0.0275, tz));
    for (const [w, dd, x, z] of [[TABLE_W - 0.16, 0.025, 0, TABLE_D / 2 - 0.07], [TABLE_W - 0.16, 0.025, 0, -TABLE_D / 2 + 0.07], [0.025, TABLE_D - 0.16, TABLE_W / 2 - 0.07, 0], [0.025, TABLE_D - 0.16, -TABLE_W / 2 + 0.07, 0]] as [number, number, number, number][])
      d.add(mesh(rbox(w, 0.09, dd, 0.008), woodDk, tx + x, ty - 0.1, tz + z));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const g = new THREE.CylinderGeometry(0.036, 0.026, ty - 0.055, 14); d.add(mesh(g, woodDk, tx + sx * (TABLE_W / 2 - 0.075), (ty - 0.055) / 2, tz + sz * (TABLE_D / 2 - 0.075)));
    }
    // the chair (behind BEAN)
    const [cx, , cz] = CHAIR_L, chairW = lmat("wood", { color: "#9a5e34", ox: DESK[0], glow: 0.1, spec: 0.1 });
    d.add(mesh(rbox(0.46, 0.05, 0.42, 0.015), chairW, cx, SEAT_Y - 0.025, cz));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) d.add(mesh(new THREE.CylinderGeometry(0.022, 0.018, SEAT_Y - 0.05, 10), chairW, cx + sx * 0.2, (SEAT_Y - 0.05) / 2, cz + sz * 0.18));
    for (const sx of [-1, 1]) d.add(mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.36, 10), chairW, cx + sx * 0.2, SEAT_Y + 0.16, cz - 0.19));
    d.add(mesh(rbox(0.48, 0.07, 0.035, 0.015), chairW, cx, SEAT_Y + 0.33, cz - 0.19));
    for (const sx of [-0.1, 0, 0.1]) d.add(mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.27, 8), chairW, cx + sx, SEAT_Y + 0.16, cz - 0.19));
    // THE DESK LAMP: a weighted base, an elbowed arm, a cone shade aimed at the trick hand
    const Bl = new Batch(0.2), teal = "#2a9a96", tealDk = "#1a6a68", chrome = "#c8d0d4";
    const [lx, ly, lz] = LAMP_L, LH = new THREE.Vector3(...LAMPHEAD_L), dir = new THREE.Vector3(...HAND_L).sub(LH).normalize();
    const apex = LH.clone().addScaledVector(dir, -0.085), E: V3 = [lx - 0.05, ly + 0.55, lz + 0.02], B0: V3 = [lx, ly + 0.07, lz];
    Bl.add(cylY(0.1, 0.035, lx, ly + 0.0175, lz, 28, 0.11), tealDk, "gloss");
    Bl.add(cylY(0.05, 0.035, lx, ly + 0.05, lz, 18), teal, "gloss");
    Bl.add(sph(0.026, ...B0, 1, 1, 1, 12), chrome, "chrome");
    for (const dx of [-0.012, 0.012]) Bl.add(rod3([B0[0] + dx, B0[1], B0[2]], [E[0] + dx, E[1], E[2]], 0.009, 8), teal, "gloss");
    Bl.add(rod3([B0[0], B0[1] + 0.1, B0[2] + 0.03], [E[0], E[1] - 0.12, E[2] + 0.035], 0.004, 5), chrome, "chrome");
    Bl.add(sph(0.026, ...E, 1, 1, 1, 12), chrome, "chrome");
    const A2: V3 = [apex.x - 0.02, apex.y + 0.035, apex.z];
    for (const dx of [-0.012, 0.012]) Bl.add(rod3([E[0], E[1], E[2] + dx], [A2[0], A2[1], A2[2] + dx], 0.009, 8), teal, "gloss");
    Bl.add(sph(0.022, ...A2, 1, 1, 1, 12), chrome, "chrome");
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, -1, 0), dir);
    const cone = (r0: number, r1: number) => { const g = new THREE.CylinderGeometry(r0, r1, 0.15, 28, 1, true); g.applyQuaternion(q); g.translate(LH.x, LH.y, LH.z); return g; };
    Bl.add(cone(0.038, 0.098), teal, "gloss");
    Bl.add(cone(0.036, 0.094), "#fff2d8", "paint", THREE.BackSide);
    Bl.add(sph(0.042, apex.x, apex.y, apex.z, 1, 1, 1, 14), teal, "gloss");
    const rimG = new THREE.TorusGeometry(0.098, 0.007, 8, 32); rimG.rotateX(Math.PI / 2); rimG.applyQuaternion(q);
    const rimC = LH.clone().addScaledVector(dir, 0.075); rimG.translate(rimC.x, rimC.y, rimC.z); Bl.add(rimG, tealDk, "gloss");
    Bl.build(d);
    this.bulb = twoTone(new THREE.MeshPhongMaterial({ color: "#fff4dc", emissive: new THREE.Color("#ffd890"), emissiveIntensity: 0, specular: new THREE.Color(0.5, 0.5, 0.5), shininess: 60 }));
    const bulbP = LH.clone().addScaledVector(dir, 0.015);
    const bm = new THREE.Mesh(new THREE.SphereGeometry(0.036, 16, 12), this.bulb); bm.position.copy(bulbP); d.add(bm);
    this.lampGlow = glowSprite("fg_lampglow", "rgba(255,240,200,1)", "rgba(255,200,120,0.35)"); this.lampGlow.position.copy(LH.clone().addScaledVector(dir, 0.06)); d.add(this.lampGlow);
    // far left: a gingham mat, a plate of toast, a mug of tea
    const Bk = new Batch(0.15), mat = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.003, 0.26), tmat(ginghamTex(), "matte", 0.1));
    mat.position.set(-0.34, ty + 0.0015, -1.16); mat.receiveShadow = true; d.add(mat);
    Bk.add(cylY(0.105, 0.012, -0.34, ty + 0.009, -1.16, 32, 0.085), "#f8f4ec", "gloss");
    Bk.add(cylY(0.075, 0.004, -0.34, ty + 0.0165, -1.16, 32), "#ece4d4", "gloss");
    Bk.add(rbox(0.1, 0.014, 0.1, 0.02).translate(-0.36, ty + 0.025, -1.17), "#b8742a", "paint");
    Bk.add(rbox(0.086, 0.004, 0.086, 0.015).translate(-0.36, ty + 0.033, -1.17), "#f4c87a", "paint");
    Bk.add(rbox(0.1, 0.014, 0.1, 0.02).rotateZ(0.35).rotateY(0.5).translate(-0.3, ty + 0.05, -1.13), "#b8742a", "paint");
    Bk.add(cylY(0.046, 0.1, -0.52, ty + 0.05, -0.86, 24), "#4a9ad0", "gloss");
    Bk.add(cylY(0.0465, 0.022, -0.52, ty + 0.06, -0.86, 24), "#fff4dc", "gloss");
    Bk.add(cylY(0.04, 0.004, -0.52, ty + 0.092, -0.86, 24), "#8a5a3a", "gloss");
    { const h = new THREE.TorusGeometry(0.03, 0.009, 8, 16, Math.PI); h.rotateZ(-Math.PI / 2); h.translate(-0.52 + 0.046, ty + 0.05, -0.86); Bk.add(h, "#4a9ad0", "gloss"); }
    Bk.build(d);

    // ======================= THE PUPPET THEATRE (local to THEATRE) =======================
    const th = G.theatre; th.position.set(...THEATRE);
    const cream = { bg: "#fff6e2", bg2: "#f2e2c0", ink: INK };
    // "FOREARM" on the bridge rail (two brass hooks up to the rail top)
    const fa = signMesh(signTex("forearm", "FOREARM", 2048, 444, { ...cream, size: 0.72 }), FA_W, FA_H);
    fa.position.set(...FA_C); th.add(fa);
    const Bh = new Batch(0.3);
    for (const sx of [-1, 1]) {
      const x = FA_C[0] + sx * FA_W * 0.36, y0 = FA_C[1] + FA_H / 2 + 0.005;
      Bh.add(rod3([x, y0, FA_C[2] - 0.02], [x, RAIL_Y - 0.02, FOREARMSIGN_L[2] - 0.05], 0.014, 8), "#e2b04a", "brass");
      Bh.add(rod3([x, FA_C[1], FA_C[2] - 0.03], [x, RAIL_Y - 0.3, FOREARMSIGN_L[2] - 0.05], 0.011, 8), "#c8963a", "brass");
      Bh.add(sph(0.022, x, RAIL_Y - 0.02, FOREARMSIGN_L[2] - 0.05, 1, 1, 1, 10), "#e2b04a", "brass");
    }
    // "PALM" on the balcony front
    const pm = signMesh(signTex("palm", "PALM", 1024, 384, { ...cream, size: 0.66 }), PALMSIGN_W, PALMSIGN_H, 0.03);
    pm.position.set(...PALMSIGN_L); th.add(pm);
    // "TENDONS": the hinged flip-down board under the bridge front (a batten + two straps + the board)
    const [hx, hy, hz] = TENDONS_HINGE;
    Bh.add(rbox(TENDONS_W + 0.2, 0.07, 0.07, 0.015).translate(hx, hy + 0.035, hz - 0.01), "#7a4a2a", "paint");
    for (const sx of [-1, 1]) Bh.add(cylY(0.03, 0.3, hx + sx * (TENDONS_W / 2 + 0.07), hy + 0.2, hz - 0.01, 10), "#7a4a2a", "paint");
    Bh.build(th);
    const T = this.tendons; T.position.set(hx, hy, hz); th.add(T);
    const arrows = PUP_X.map((x) => 0.5 + (x * 1.066) / TENDONS_W);
    const tb = signMesh(signTex("tendons", "TENDONS", 2048, 666, { bg: "#21637a", bg2: "#123e50", ink: "#fff4dc", stroke: INK, arrowsAt: arrows, size: 0.7 }), TENDONS_W, TENDONS_H, 0.04);
    tb.position.set(0, -TND_DROP - TENDONS_H / 2, 0.025); T.add(tb);
    const Bs = new Batch(0.3);
    for (const sx of [-1, 1]) {
      Bs.add(rbox(0.06, TND_DROP + 0.08, 0.012, 0.004).translate(sx * TENDONS_W * 0.38, -TND_DROP / 2 - 0.03, 0.033), "#2a2630", "paint");
      Bs.add(cylZ(0.016, 0.03, sx * TENDONS_W * 0.38, 0, 0.03, 10), "#e2b04a", "brass");
    }
    Bs.build(T);
    // "LAZY?": the placard on its crook + the long vaudeville pole off to the stage-left wing
    const L = this.lazy; L.position.set(...LZ_CROOK); th.add(L);
    const R = this.lazyRot; L.add(R);
    const lzs = signMesh(signTex("lazy", "LAZY?", 1024, 478, { ...cream, size: 0.7 }), LAZYSIGN_W, LAZYSIGN_H, 0.03);
    lzs.position.set(LZ_C[0] - LZ_CROOK[0], LZ_C[1] - LZ_CROOK[1], 0.006); R.add(lzs);
    const Bz = new Batch(0.3);
    { const crook = new THREE.TorusGeometry(0.05, 0.012, 8, 20, Math.PI * 1.25); crook.rotateZ(-0.3); crook.translate(0.0, -0.005, 0.0); Bz.add(crook, "#3a3440", "paint"); }
    Bz.add(rod3([-0.05, 0, 0], [-3.4, 0.02, 0], 0.02, 10), "#a8783a", "paint");
    Bz.add(sph(0.012, 0.03, -0.065, 0.01, 1, 1, 1, 8), "#e2b04a", "brass");
    Bz.build(L);
    // dressing: a bucket + a broom (stage-left house floor, beside the stagehand), pin rails + rope + sandbags on the side walls
    const Bd = new Batch(0.25);
    const bx = -3.4, bz = -1.05;
    Bd.add(cylY(0.13, 0.26, bx, 0.13, bz, 24, 0.15), "#9aa8b0", "chrome");
    Bd.add(new THREE.TorusGeometry(0.15, 0.01, 8, 28).rotateX(Math.PI / 2).translate(bx, 0.26, bz), "#7a8890", "chrome");
    Bd.add(new THREE.TorusGeometry(0.14, 0.006, 6, 20, Math.PI).rotateY(0.3).translate(bx, 0.26, bz), "#5a6670", "chrome");
    Bd.add(rod3([bx + 0.02, 0.12, bz], [bx - 0.26, 1.45, bz - 0.12], 0.016, 8), "#c89a5a", "paint");
    { const g = rbox(0.24, 0.16, 0.06, 0.02); g.rotateZ(0.2).translate(bx + 0.02, 0.2, bz); Bd.add(g, "#d8b84a", "paint"); }
    for (const sx of [-1, 1]) {
      const wx = sx * 4.05;
      Bd.add(rbox(0.08, 0.08, 1.2, 0.015).translate(wx, 1.3, -1.4), "#7a4a2a", "paint");
      for (let k = 0; k < 5; k++) {
        const z = -1.9 + k * 0.25;
        Bd.add(cylY(0.012, 4.1, wx - sx * 0.02, 1.3 + 2.05, z, 6), "#d8c49a", "paint");
        Bd.add(cylY(0.012, 0.1, wx - sx * 0.06, 1.33, z, 6), "#c8a86a", "paint");
        if (k % 2 === 0) Bd.add(sph(0.12, wx - sx * 0.02, 1.7 + 0.6 * k, z, 0.9, 1.25, 0.9, 12), "#b89a6a", "matte");
      }
    }
    Bd.build(th);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    const on = lampOn(id, t);
    this.bulb.emissiveIntensity = 2.4 * on;
    (this.lampGlow.material as THREE.SpriteMaterial).opacity = 0.9 * on; this.lampGlow.visible = on > 0.01; this.lampGlow.scale.setScalar(0.42);
    const a = tendonsAng(id, t);
    this.tendons.visible = a < Math.PI / 2 - 1e-3; this.tendons.rotation.x = a;
    const P = lazyPose(id, t);
    this.lazy.visible = P.k > 0.003; this.lazy.position.x = LZ_CROOK[0] + P.dx; this.lazyRot.rotation.z = P.rz;
  }
}
