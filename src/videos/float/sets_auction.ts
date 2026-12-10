// OWNER: agent a (sets). THE AUCTION ROOM (local to AUCTION; shot 6 "gala", THE MEME), lit by its OWN rig (sets_kit imat):
//   THE KEY: the big crystal CHANDELIER (CHANDELIER_L: candle bulbs + crystal drops; a warm point light + a spot down onto the riser) and a
//     high warm key (uOpen: the look's "auction" sun, from above-right) whose world shadow map lays the podium's / chairs' shadows on the
//     carpet; wall SCONCES (twin candle arms + little cream shades: visible sources beside the curtain); DEEP RED shade (a red ambient).
//   SHELL: walnut panelling to 3.4 m + a gilt chair rail, red damask above, a stepped gilt CORNICE, a cream coffered ceiling with gilt beams
//     + a ceiling rose; the patterned red-and-gold carpet (one mesh); THE RISER across the back (carpeted top, walnut face, a gold nosing).
//   THE BACKDROP: a gathered red velvet curtain behind the podium + the giraffe, a gilt pelmet with three velvet SWAGS + gold TASSELS, two
//     heavy side drapes tied back with gold cords; two gilt-framed generic paintings high on the back wall (hills, a cow in a ruff), more on
//     the side walls (a sailboat, fruit).
//   THE CHAIRS: gilt ballroom chairs with red cushions at BEAN's seat + every bidder seat, facing the stage (+z; backs at -z).
//   Keep clear: the podium + block (props'), the auctioneer, the giraffe (1.2 m round GIRAFFE_L, up to ~4 m; the chandelier's bottom sits
//     at ~4.3 m, clear above its head). Watermark corner (top-left of C6sold) = plain damask / pelmet only (inWatermarkOf).
import * as THREE from "three";
import { AUCTION, Look, BIDDER_SEATS, bidderSeat, AUC_SEAT_L, smooth } from "./story";
import { AUCD, worldSun, rigAt, inWatermarkOf } from "./sets_layout";
import { Bat, TRS, V3, C3, lset, setAperture, setLights, wallZ, wallX, flat, curtain as curtainGeo } from "./sets_kit";
import { TAU, mats, wrap } from "./sets_ghkit";
import * as T from "./sets_fatex";

const A = AUCD, BZ = A.backZ, HW = A.hw, CE = A.ceil, FR = A.frontZ, RH = A.riserH, RZ = A.riserZ;
const PANEL_H = 3.4, CORN = 5.22;
/** the chandelier's centre (local) + its candle bulbs (local; lightfx glows) */
export const CHAND = V3(...A.chandelier);
const ARMS_LO = 8, ARMS_HI = 6, R_LO = 0.55, R_HI = 0.32;
export const CHAND_BULBS: THREE.Vector3[] = [
  ...Array.from({ length: ARMS_LO }, (_, i) => { const a = (i / ARMS_LO) * TAU; return V3(CHAND.x + Math.cos(a) * R_LO, CHAND.y - 0.02, CHAND.z + Math.sin(a) * R_LO); }),
  ...Array.from({ length: ARMS_HI }, (_, i) => { const a = ((i + 0.5) / ARMS_HI) * TAU; return V3(CHAND.x + Math.cos(a) * R_HI, CHAND.y + 0.33, CHAND.z + Math.sin(a) * R_HI); }),
];
/** the sconces (local: the centre between the two candle bulbs; on the back wall beside the curtain + on the side walls) */
export const SCONCES: THREE.Vector3[] = [V3(-1.95, 2.15, BZ + 0.16), V3(1.95, 2.15, BZ + 0.16), V3(-HW + 0.16, 2.3, -1.2), V3(-HW + 0.16, 2.3, 2.8), V3(HW - 0.16, 2.3, -1.2), V3(HW - 0.16, 2.3, 2.8)];
const CUR = { x0: -1.35, x1: 1.35, y1: 3.95 };   // the pelmet tops out at ~4.3 m: C6sold's watermark corner (top-left) = plain damask

type Rig = { au: C3; ad: C3; sun: C3; chand: C3; sconce: C3; fill: C3; spot: C3 };
const RIGS: Partial<Record<Look, Rig>> = {
  gala: { au: [0.44, 0.27, 0.25], ad: [0.32, 0.14, 0.12], sun: [1.35, 1.05, 0.66], chand: [1.9, 1.4, 0.8], sconce: [0.85, 0.56, 0.28], fill: [0.14, 0.09, 0.12], spot: [1.0, 0.78, 0.45] },
};
const k3 = (c: C3, k: number): C3 => [c[0] * k, c[1] * k, c[2] * k];
const inWM = (p: THREE.Vector3, r: number) => inWatermarkOf([6], V3(AUCTION[0] + p.x, AUCTION[1] + p.y, AUCTION[2] + p.z), r);
const scFrame = (p: THREE.Vector3) => TRS(p.x, p.y, p.z, Math.abs(p.z - (BZ + 0.16)) < 0.01 ? 0 : p.x < 0 ? Math.PI / 2 : -Math.PI / 2);
/** the built sconces' candle flames (local, clear of the watermark corner): lightfx glows */
export const SCONCE_FLAMES = SCONCES.filter((p) => !inWM(p, 0.3)).flatMap((p) => [-1, 1].map((s) => V3(s * 0.16, 0.08, 0).applyMatrix4(scFrame(p))));
export const SCONCES_VIS = SCONCES.filter((p) => !inWM(p, 0.3));
/** the chandelier's crystal drops under the lower arms' elbows (local): lightfx sparkle */
export const CHAND_CRYSTALS = Array.from({ length: ARMS_LO }, (_, i) => { const a = (i / ARMS_LO) * TAU; return V3(CHAND.x + Math.cos(a) * R_LO * 0.85, CHAND.y - 0.06 - 0.235, CHAND.z + Math.sin(a) * R_LO * 0.85); });

/** a tied-back side drape: a folded curtain x0..x1 at z, pinched toward its outer edge round tieY */
const drape = (x0: number, x1: number, y0: number, y1: number, z: number, tieY: number, side: number, seed: number) => {
  const g = curtainGeo(x0, x1, y0, y1, z, 0.035, 34, seed), p = g.getAttribute("position") as THREE.BufferAttribute;
  const ex = side < 0 ? x0 : x1, w = x1 - x0;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), d = Math.abs(y - tieY), pin = 0.5 * Math.exp(-(d * d) / 0.3) + (y < tieY ? 0.3 * smooth((tieY - y) / 0.8) : 0);
    p.setX(i, x + (ex - x) * pin * 0.7);
    p.setZ(i, p.getZ(i) + 0.06 * (1 - Math.abs(x - ex) / w));
  }
  g.computeVertexNormals();
  return g;
};

export class AuctionShell {
  root = new THREE.Group();
  private S = lset();
  private flameM!: THREE.ShaderMaterial; private shadeM!: THREE.ShaderMaterial;
  constructor() {
    const g = new THREE.Group(); g.position.set(...AUCTION); this.root.add(g);
    const S = this.S, M = mats(S), b = new Bat(), c = new Bat();
    const walnut = M.map("auWalnut", wrap(T.walnutPanelTex()), [1 / 0.9, 1 / 1.2], 30, 0.15);
    const damask = M.map("auDamask", wrap(T.velvetTex("dam", "#8a1a26", "#4a0a14", "#b0404c")), [2, 2], 0, 0.1, 0.05);
    const velvet = M.map("auVelvet", wrap(T.velvetTex("cur", "#b01828", "#5a0814", "#e04a58")), [2, 1], 20, 0.25, 0.14);
    const carpet = M.map("auCarpet", wrap(T.aucCarpetTex()), [1 / 1.2, 1 / 1.2], 0, 0.1, 0.04);
    const riserTop = M.map("auRiser", wrap(T.velvetTex("ris", "#7a1220", "#4a0812", "#9a2a36")), [2, 2]);
    const ceil = M.map("auCeil", wrap(T.creamTex("auCeil", "#f8ecd4", "#e0cca8", "#fff8e8")), [1 / 1.6, 1 / 1.6]);
    const gilt = M.map("auGilt", wrap(T.giltTex()), [2, 2], 60, 0.9, 0.1);
    const gold = M.plain(60, 0.9, 0.12), brass = M.plain(46, 0.75, 0.12), plain = M.plain(), crystal = M.plain(90, 1.4, 0.35);
    // ================================================== THE SHELL
    {
      b.add(flat(-HW, RZ, HW, FR, 0), carpet);
      // the walls: walnut panelling below, damask above (back, both sides, front)
      b.add(wallZ(-HW, HW, 0, PANEL_H, BZ), walnut); b.add(wallZ(-HW, HW, PANEL_H, CE, BZ), damask);
      for (const x of [-HW, HW]) { b.add(wallX(x, BZ, FR, 0, PANEL_H), walnut); b.add(wallX(x, BZ, FR, PANEL_H, CE), damask); }
      b.add(wallZ(-HW, HW, 0, PANEL_H, FR), walnut); b.add(wallZ(-HW, HW, PANEL_H, CE, FR), damask);
      b.add(flat(-HW, BZ, HW, FR, CE), ceil);
      // a gilt chair rail on top of the panelling, a dark skirting, the stepped CORNICE (round all four walls)
      const ring = (y0: number, y1: number, d: number, mat: THREE.Material, col: string) => {
        c.box(mat, -HW, y0, BZ, HW, y1, BZ + d, col); c.box(mat, -HW, y0, FR - d, HW, y1, FR, col);
        c.box(mat, -HW, y0, BZ, -HW + d, y1, FR, col); c.box(mat, HW - d, y0, BZ, HW, y1, FR, col);
      };
      ring(PANEL_H - 0.04, PANEL_H + 0.05, 0.05, gilt, "#ffffff");
      ring(0, 0.14, 0.035, M.plain(20, 0.2), "#3a160e");
      ring(CORN, CORN + 0.1, 0.08, gilt, "#ffffff"); ring(CORN + 0.1, CORN + 0.22, 0.14, M.plain(20, 0.3), "#f4e4c4"); ring(CORN + 0.22, CE, 0.22, gilt, "#ffffff");
      // the coffered ceiling: gilt-edged cream beams + a ceiling rose over the chandelier
      for (const x of [-1.9, 1.9]) c.box(M.plain(20, 0.2), x - 0.09, CE - 0.14, BZ, x + 0.09, CE, FR, "#f0dcb8");
      for (const z of [-2.6, 0.6, 3.8]) c.box(M.plain(20, 0.2), -HW, CE - 0.14, z - 0.09, HW, CE, z + 0.09, "#f0dcb8");
      for (const x of [-1.9, 1.9]) for (const s of [-1, 1]) c.box(gold, x + s * 0.09 - 0.012, CE - 0.15, BZ, x + s * 0.09 + 0.012, CE - 0.13, FR, "#e0b040");
      c.lathe(gilt, [[0.001, 0], [0.42, 0], [0.4, -0.03], [0.3, -0.05], [0.16, -0.1], [0.06, -0.12], [0.001, -0.12]], TRS(CHAND.x, CE, CHAND.z), 40, "#ffffff");
    }
    // ================================================== THE RISER (carpeted top, walnut face, a gold nosing)
    {
      b.add(flat(-HW, BZ, HW, RZ, RH), riserTop);
      b.add(wallZ(-HW, HW, 0, RH, RZ), walnut);
      c.rod(gold, V3(-HW, RH, RZ), V3(HW, RH, RZ), 0.028, 14, "#f0c050");
      c.box(gold, -HW, 0.03, RZ, HW, 0.06, RZ + 0.012, "#d8a03a");
    }
    // ================================================== THE BACKDROP: gathered velvet, the pelmet + swags + tassels, the side drapes
    {
      const z = BZ + 0.14;
      c.add(curtainGeo(CUR.x0, CUR.x1, RH, CUR.y1, z, 0.06, 20, 2.2), velvet, undefined, "#c8c0c0");
      c.rbox(gilt, CUR.x1 - CUR.x0 + 0.7, 0.32, 0.12, 0.03, TRS(0, CUR.y1 + 0.16, z + 0.08), "#ffffff", 2);
      // three SWAGS (velvet half-tori hanging under the pelmet) + gold TASSELS where they meet
      const sw = (CUR.x1 - CUR.x0 + 0.5) / 3;
      for (let k = 0; k < 3; k++) {
        const x = CUR.x0 - 0.25 + sw * (k + 0.5);
        c.torus(velvet, sw / 2, 0.075, TRS(x, CUR.y1 + 0.02, z + 0.2, 0, 0, Math.PI, [1, 0.62, 0.7]), "#ffffff", Math.PI, 12);
        c.torus(velvet, sw / 2 - 0.05, 0.05, TRS(x, CUR.y1 + 0.06, z + 0.24, 0, 0, Math.PI, [1, 0.45, 0.6]), "#e8e8e8", Math.PI, 10);
      }
      for (let k = 0; k <= 3; k++) {
        const x = CUR.x0 - 0.25 + sw * k, ty = CUR.y1 - 0.32;
        if (inWM(V3(x, ty, z + 0.24), 0.2)) continue;
        c.rod(gold, V3(x, CUR.y1 + 0.02, z + 0.24), V3(x, ty + 0.1, z + 0.24), 0.008, 6, "#e0b040");
        c.sph(gold, TRS(x, ty + 0.1, z + 0.24, 0, 0, 0, 0.035), 10, "#f0c860");
        c.lathe(gold, [[0.001, 0.08], [0.03, 0.07], [0.05, 0.0], [0.065, -0.12], [0.001, -0.12]], TRS(x, ty, z + 0.24), 16, "#d8a03a");
      }
      // the heavy SIDE DRAPES (tied back with gold cords toward the outside) over the curtain's edges
      for (const s of [-1, 1]) {
        const xa = s < 0 ? CUR.x0 - 0.3 : CUR.x1 - 0.1, xb = s < 0 ? CUR.x0 + 0.1 : CUR.x1 + 0.3;
        c.add(drape(xa, xb, RH, CUR.y1 + 0.05, z + 0.12, 1.5, s, 3.3 + s), velvet, undefined, "#d8d8d8");
        c.torus(gold, 0.09, 0.016, TRS(s * (CUR.x1 + 0.2), 1.5, z + 0.22, 0, Math.PI / 2, 0, [1, 0.55, 1]), "#f0c050", TAU, 8);
        c.lathe(gold, [[0.001, 0.06], [0.028, 0.05], [0.045, -0.02], [0.05, -0.12], [0.001, -0.12]], TRS(s * (CUR.x1 + 0.27), 1.36, z + 0.24), 14, "#d8a03a");
      }
    }
    // ================================================== PAINTINGS in gilt frames (back wall high, side walls) + the SCONCES
    {
      const pics: [number, number, number, number, number, 0 | 1 | 2 | 3][] = [
        // x, y, z, ry, scale, painting
        [-1.98, 2.95, BZ + 0.02, 0, 0.75, 0], [1.98, 2.95, BZ + 0.02, 0, 0.75, 3],
        [-HW + 0.02, 2.9, 0.8, Math.PI / 2, 0.9, 1], [HW - 0.02, 2.9, 0.8, -Math.PI / 2, 0.9, 2],
      ];
      for (const [x, y, z, ry, s, k] of pics) {
        const w = 0.8 * s, h = 1.0 * s, fw = 0.09;
        if (inWM(V3(x, y, z), Math.max(w, h) * 0.6)) continue;
        const F = (dx: number, dy: number, ww: number, hh: number) => c.rbox(gilt, ww, hh, 0.06, 0.015, MM(TRS(x, y, z, ry), TRS(dx, dy, 0.03)), "#ffffff", 2);
        F(0, h / 2 + fw / 2, w + 2 * fw, fw); F(0, -h / 2 - fw / 2, w + 2 * fw, fw); F(-w / 2 - fw / 2, 0, fw, h); F(w / 2 + fw / 2, 0, fw, h);
        c.plane(M.map("auPaint" + k, T.paintingTex(k), [1, 1], 20, 0.2), w, h, MM(TRS(x, y, z, ry), TRS(0, 0, 0.012)), "#ffffff");
      }
      this.flameM = M.glow("auFlame", [3.0, 2.2, 1.1]);
      this.shadeM = M.glow("auScShade", [1.1, 0.75, 0.4]);
      for (const p of SCONCES) {
        if (inWM(p, 0.3)) continue;
        const T0 = scFrame(p), L = (x: number, y: number, z: number) => V3(x, y, z).applyMatrix4(T0);
        c.rbox(brass, 0.12, 0.26, 0.03, 0.012, MM(T0, TRS(0, -0.06, -0.145)), "#c8923a", 2);
        for (const s of [-1, 1]) {
          c.tube(brass, [L(0, -0.12, -0.13), L(s * 0.08, -0.16, -0.06), L(s * 0.16, -0.08, 0), L(s * 0.16, -0.03, 0)], 0.01, 16, "#d8a83a", 6);
          const q = L(s * 0.16, -0.02, 0);
          c.cyl(brass, 0.025, 0.018, 0.03, 12, TRS(q.x, q.y, q.z), "#c8923a");
          c.cyl(plain, 0.012, 0.012, 0.07, 10, TRS(q.x, q.y + 0.05, q.z), "#fff8ec");
          c.sph(this.flameM, TRS(q.x, q.y + 0.1, q.z, 0, 0, 0, [0.014, 0.026, 0.014]), 10, "#ffffff");
          c.lathe(this.shadeM, [[0.07, 0.07], [0.045, 0.17], [0.04, 0.175]], TRS(q.x, q.y, q.z), 20, "#ffffff");
        }
      }
    }
    // ================================================== THE CHANDELIER (chain, stem, two tiers of candle arms, crystal drops + festoons)
    {
      const C = CHAND;
      for (let y = CE - 0.04, k = 0; y > C.y + 0.5; y -= 0.07, k++) c.torus(brass, 0.025, 0.007, TRS(C.x, y, C.z, k % 2 ? Math.PI / 2 : 0), "#d8a83a", TAU, 6);
      c.lathe(gold, [[0.001, 0.52], [0.04, 0.5], [0.05, 0.42], [0.03, 0.36], [0.07, 0.28], [0.09, 0.16], [0.05, 0.08], [0.05, 0.0], [0.11, -0.06], [0.09, -0.14], [0.04, -0.2], [0.05, -0.3], [0.02, -0.4], [0.001, -0.44]], TRS(C.x, C.y, C.z), 28, "#f0c050");
      c.sph(crystal, TRS(C.x, C.y - 0.47, C.z, 0, 0, 0, 0.05), 12, "#e8f4ff");
      c.torus(gold, R_LO - 0.04, 0.016, TRS(C.x, C.y - 0.17, C.z, 0, Math.PI / 2), "#e0b040", TAU, 8);
      c.torus(gold, R_HI - 0.02, 0.012, TRS(C.x, C.y + 0.2, C.z, 0, Math.PI / 2), "#e0b040", TAU, 8);
      const arm = (a: number, R: number, y0: number, yc: number) => {
        const P = (r: number, y: number) => V3(C.x + Math.cos(a) * r, y, C.z + Math.sin(a) * r);
        c.tube(gold, [P(0.06, y0), P(R * 0.45, y0 - 0.1), P(R * 0.85, y0 - 0.12), P(R, yc - 0.12), P(R, yc - 0.06)], 0.012, 20, "#e8b848", 6);
        const q = P(R, yc - 0.06);
        c.cyl(gold, 0.03, 0.02, 0.03, 12, TRS(q.x, q.y, q.z), "#f0c050");
        c.cyl(plain, 0.012, 0.012, 0.06, 10, TRS(q.x, q.y + 0.04, q.z), "#fff8ec");
        c.sph(this.flameM, TRS(q.x, q.y + 0.085, q.z, 0, 0, 0, [0.016, 0.03, 0.016]), 10, "#ffffff");
        // a crystal drop under the arm's elbow
        const d = P(R * 0.85, y0 - 0.2);
        c.rod(gold, P(R * 0.85, y0 - 0.12), d, 0.003, 4, "#e0b040");
        c.sph(crystal, TRS(d.x, d.y - 0.035, d.z, a, 0, 0, [0.018, 0.04, 0.018]), 6, "#f0f8ff");
      };
      for (let i = 0; i < ARMS_LO; i++) arm((i / ARMS_LO) * TAU, R_LO, C.y - 0.06, C.y + 0.04);
      for (let i = 0; i < ARMS_HI; i++) arm(((i + 0.5) / ARMS_HI) * TAU, R_HI, C.y + 0.28, C.y + 0.39);
      // bead festoons between the lower arms
      for (let i = 0; i < ARMS_LO; i++) {
        const a0 = (i / ARMS_LO) * TAU, a1 = ((i + 1) / ARMS_LO) * TAU;
        for (let j = 1; j < 8; j++) {
          const u = j / 8, a = a0 + (a1 - a0) * u, r = R_LO - 0.04, y = C.y - 0.17 - 0.09 * Math.sin(u * Math.PI);
          c.sph(crystal, TRS(C.x + Math.cos(a) * r, y, C.z + Math.sin(a) * r, 0, 0, 0, 0.011), 6, "#f4faff");
        }
      }
    }
    // ================================================== THE CHAIRS (gilt ballroom chairs facing +z: BEAN's + every bidder's)
    {
      const cushion = M.map("auCushion", wrap(T.velvetTex("cush", "#c01c2c", "#7a0a18", "#f05a68")), [4, 4], 20, 0.25, 0.1);
      const seats = [AUC_SEAT_L, ...BIDDER_SEATS.map(([r, i]) => bidderSeat(r, i))];
      for (const P of seats) {
        // (QA-A3) BEAN's own chair: its front legs sit back under the seat + no front stretcher, so nothing gilt is drawn over his shins
        const mine = P === AUC_SEAT_L, fz = mine ? -0.02 : 0.17;
        const x = P[0], z = P[2] - 0.04, sh = A.chairSeatH, G = "#e8b848";
        const legs: [number, number][] = [[-0.19, fz], [0.19, fz], [-0.18, -0.18], [0.18, -0.18]];
        for (const [dx, dz] of legs) {
          const top = dz < -0.1 ? 0.92 : sh - 0.03;
          c.rod(gold, V3(x + dx * 1.06, 0, z + dz * 1.06), V3(x + dx, top, z + dz), 0.014, 8, G);
          c.sph(gold, TRS(x + dx * 1.06, 0.01, z + dz * 1.06, 0, 0, 0, [0.018, 0.012, 0.018]), 8, G);
        }
        for (const y of [0.2]) { if (!mine) c.rod(gold, V3(x - 0.19, y, z + fz), V3(x + 0.19, y, z + fz), 0.008, 6, G); c.rod(gold, V3(x - 0.185, y, z - 0.18), V3(x + 0.185, y, z - 0.18), 0.008, 6, G); for (const s of [-1, 1]) c.rod(gold, V3(x + s * 0.19, y, z + fz), V3(x + s * 0.185, y, z - 0.18), 0.008, 6, G); }
        c.rbox(gold, 0.42, 0.04, 0.4, 0.012, TRS(x, sh - 0.045, z), G, 1);
        c.rbox(cushion, 0.39, 0.05, 0.37, 0.022, TRS(x, sh - 0.005, z + 0.005), "#ffffff", 2);
        for (const y of [0.62, 0.7, 0.78, 0.9]) c.rod(gold, V3(x - 0.18, y, z - 0.18), V3(x + 0.18, y, z - 0.18), y > 0.85 ? 0.016 : 0.009, 6, G);
        for (const s of [-1, 1]) c.sph(gold, TRS(x + s * 0.18, 0.93, z - 0.18, 0, 0, 0, 0.02), 8, "#f8d060");
      }
    }
    b.build(g, false); c.build(g, true);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const S = this.S, R = rigAt(RIGS, id, f), W = (x: number, y: number, z: number) => V3(AUCTION[0] + x, AUCTION[1] + y, AUCTION[2] + z);
    S.u.uOpen.value = 1; S.u.uTT.value = t; S.u.uFogCap.value = 0.08; S.u.uDK.value = 0; S.u.uSpSh.value = 0.6;
    (S.u.uO.value as THREE.Vector3).set(...AUCTION); (S.u.uSD.value as THREE.Vector3).copy(worldSun(id));
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0); (S.u.uBand.value as THREE.Vector4).set(0, 1, 0, 0);
    (S.u.uLf.value as THREE.Vector3[]).forEach((L) => L.set(0, 0, 0));
    const BL = S.u.uBl.value as number[]; for (let i = 0; i < 8; i++) BL[i] = 0;
    setAperture(S, 0, null); setAperture(S, 1, null);
    S.u.uMapK.value = 0.8; S.u.uAO.value = 0.8;
    (S.u.uBA0.value as THREE.Vector3).set(-HW, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(HW, CE, FR);
    (S.u.uSC.value as THREE.Vector3).set(...R.sun);
    // the chandelier's spot down onto the riser + the giraffe + the podium (soft edge)
    const tgt = V3(0.6, 0.6, -2.2), sp = CHAND.clone().add(V3(0, -0.5, 0));
    (S.u.uSpP.value as THREE.Vector4).set(AUCTION[0] + sp.x, AUCTION[1] + sp.y, AUCTION[2] + sp.z, 0.78);
    (S.u.uSpD.value as THREE.Vector3).copy(tgt.sub(sp).normalize()); (S.u.uSpC.value as THREE.Vector3).set(...R.spot);
    setLights(S, [
      { p: W(CHAND.x, CHAND.y - 0.1, CHAND.z), c: R.chand, r: 3.2 },                                 // THE CHANDELIER
      { p: W(CHAND.x, CHAND.y + 0.5, CHAND.z), c: k3(R.chand, 0.25), r: 1.4 },                       // its glow on the ceiling rose
      ...SCONCES.map((p) => ({ p: W(p.x, p.y + 0.05, p.z + (Math.abs(p.z - (BZ + 0.16)) < 0.01 ? 0.12 : 0)), c: R.sconce, r: 1.1 })),
      { p: W(0, 0.3, -0.4), c: k3(R.chand, 0.08), r: 2.4 },                                          // the warm carpet bounce
      { p: W(0, 2.2, 5.5), c: R.fill, r: 6 },                                                        // a soft camera-side fill
    ], R.au, R.ad);
  }
}
const MM = (a: THREE.Matrix4, b: THREE.Matrix4) => new THREE.Matrix4().multiplyMatrices(a, b);
