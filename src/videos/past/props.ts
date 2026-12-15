// OWNER: agent b (interior / props + overlays). The PROPS of "Past", pure functions of (id, t). BUILT (agent b). The spec:
//   THE PARK (1, 4; still = loop-safe):
//     THE FLOWER BED (FLOWER_BED_C, FLOWER_BED_W x FLOWER_BED_D): a low rounded soil mound edged with chunky round stones, a cheerful mix of
//     SHORT round cartoon flowers (flowerRed / flowerYellow / flowerPink, <= 0.42 m) + round leaves, so THE FLOWER (body's) stands out above
//     them; daisies + clover tufts on the lawn (world-fixed, never within 0.6 m of BEAN / PAL / the board post, never between the lens and a
//     face); a chunky park bench far off behind (out of the faces' way).
//   THE BRAIN STUDIO (2, 3):
//     THE PICTURE TABLE (TABLE_C / TABLE_W / TABLE_D): a chunky DRAFTING light-table: a low cabinet + a tilted top slab that FOLLOWS THE
//     PICTURE's plane (PIC_C / PIC_W / PIC_H / PIC_TILT: body's glass sits on it), triangular side cheeks, a back panel and a chunky front
//     ledge; THE PIECE CART (CART_C, top CART_H: a little teal box cart on round feet, NO handle, a tray of spare jigsaw pieces); two round
//     drum stools; a low crate with a stack of film reels; a side table with coffee mugs + a squat flask (the crew's break); a round potted
//     plant. THE CONTROL CORNER: THE EDITOR's DESK (DESK_C, DESK_W along z x DESK_D, top DESK_H = her chest): a chunky rounded console desk
//     with a kick recess, a sloped front panel, a thick top with a soft edge, flat round knobs + flat fader slots drawn ON its top (nothing
//     standing up), a coffee mug. NO joysticks, levers, microphone stands, booms, cables, pipes or hoses.
//   OVERLAYS (ov_*.tsx): THE REPLAY FRAME (ov_replay.tsx) + THE REEL WIPE (ov_reel.tsx).
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import {
  SHOTS, PARK, STUDIO, Place, PS_PAL, FLOWER_BED_C, FLOWER_BED_W, FLOWER_BED_D, FLOWER_C, TABLE_C, TABLE_W, TABLE_D, CART_C, CART_H,
  DESK_C, DESK_W, DESK_D, DESK_H, PIC_C, PIC_W, PIC_H, PIC_TILT, BEAN_L, PAL_L, LIVE_POST_C, PLAY_C, CLOCK_C, CLOCK_R,
} from "./story";
import { Batch, sph, cylY } from "./body_mat";
import { rbox } from "./body_kit";

const place = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.translate(x, y, z); return g; };
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a little round cartoon flower head (n petals round a centre) facing up-ish (tilted to +z), centred at (x, y, z) */
const bloom = (B: Batch, x: number, y: number, z: number, r: number, col: string, eye: string, n = 6, tilt = -0.7) => {
  const m = new THREE.Matrix4().makeRotationX(tilt);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2, g = sph(r * 0.55, 0, 0, 0, 1, 0.75, 0.35, 10); g.rotateZ(a); g.translate(Math.cos(a) * r * 0.75, Math.sin(a) * r * 0.75, 0);
    g.applyMatrix4(m); B.add(place(g, x, y, z), col);
  }
  const c = sph(r * 0.45, 0, 0, 0.004, 1, 1, 0.5, 10); c.applyMatrix4(m); B.add(place(c, x, y, z), eye);
};
/** a triangle cheek (in the z-y plane) extruded along x: pts [z, y][] */
const cheek = (pts: [number, number][], x: number, th: number) => {
  const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) s.lineTo(pts[i][0], pts[i][1]); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: th, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 });
  g.rotateY(-Math.PI / 2); g.translate(x + th / 2, 0, 0); return g;
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), studio: new THREE.Group() };
  constructor() {
    const p = this.groups.park, s = this.groups.studio;
    this.root.add(p, s); p.position.set(...PARK); s.position.set(...STUDIO);
    this.buildPark(p); this.buildBay(s); this.buildCorner(s);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  // ======================= THE PARK =======================
  private buildPark(p: THREE.Group) {
    const [bx, , bz] = FLOWER_BED_C, W = FLOWER_BED_W, D = FLOWER_BED_D;
    const B = new Batch(0.22);
    // the soil mound + its stone edging
    B.add(place(sph(1, 0, 0, 0, W / 2, 0.11, D / 2, 28), bx, 0.0, bz), PS_PAL.soil, "matte");
    const n = 18;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, r = 0.045 + 0.015 * hs(i, 3);
      B.add(place(sph(r, 0, 0, 0, 1.2, 0.75, 1, 12), bx + Math.cos(a) * (W / 2 + 0.02), r * 0.45, bz + Math.sin(a) * (D / 2 + 0.02)), hs(i, 5) > 0.5 ? "#d8ccc0" : "#bcb0c8");
    }
    // short cartoon flowers + round leaves (never above 0.42 m; THE FLOWER is body's, at FLOWER_C)
    const cols = [PS_PAL.flowerRed, PS_PAL.flowerYellow, PS_PAL.flowerPink, "#ffffff", PS_PAL.flowerYellow, PS_PAL.flowerRed];
    for (let i = 0; i < 13; i++) {
      const u = (hs(i, 7) - 0.5) * W * 0.8, v = (hs(i, 9) - 0.5) * D * 0.7, x = bx + u, z = bz + v;
      if (Math.hypot(x - FLOWER_C[0], z - FLOWER_C[2]) < 0.14) continue;
      const h = 0.2 + 0.2 * hs(i, 11), r = 0.04 + 0.02 * hs(i, 13);
      B.add(cylY(0.009, h, x, h / 2, z, 6), PS_PAL.leaf);
      bloom(B, x, h, z, r, cols[i % cols.length], i % 3 ? PS_PAL.flowerEye : "#ff8a3a");
      B.add(place(sph(0.05, 0, 0, 0, 1, 0.35, 0.6, 10), x + 0.03, 0.08, z + 0.02), "#4aa04a");
    }
    // daisies + clover tufts on the lawn (world-fixed, clear of BEAN / PAL / the post)
    const clear = (x: number, z: number) => Math.hypot(x - BEAN_L[0], z - BEAN_L[2]) > 0.6 && Math.hypot(x - PAL_L[0], z - PAL_L[2]) > 0.6 &&
      Math.hypot(x - LIVE_POST_C[0], z - LIVE_POST_C[2]) > 0.35 && Math.hypot(x - bx, z - bz) > 0.6;
    for (let i = 0; i < 46; i++) {
      const x = -3 + 6 * hs(i, 21), z = -2.2 + 4.4 * hs(i, 23);
      if (!clear(x, z)) continue;
      if (i % 3) bloom(B, x, 0.025, z, 0.028, "#ffffff", PS_PAL.flowerEye, 7, -1.35);
      else for (let j = 0; j < 3; j++) { const a = (j / 3) * Math.PI * 2; B.add(place(sph(0.022, 0, 0, 0, 1, 0.3, 1, 8), x + Math.cos(a) * 0.022, 0.02, z + Math.sin(a) * 0.022), "#5aa84a"); }
    }
    // a chunky park bench far off behind (block legs, two planks + a back)
    const [qx, qz] = [2.7, -5.6];
    for (const sx of [-1, 1]) B.add(place(rbox(0.12, 0.42, 0.42, 0.03), qx + sx * 0.7, 0.21, qz), "#6a4a3a");
    for (const k of [0, 1]) B.add(place(rbox(1.7, 0.06, 0.18, 0.02), qx, 0.44, qz - 0.1 + k * 0.2), "#c8844a");
    B.add(place(rbox(1.7, 0.22, 0.06, 0.02), qx, 0.72, qz - 0.2), "#c8844a");
    for (const sx of [-1, 1]) B.add(place(rbox(0.08, 0.36, 0.06, 0.02), qx + sx * 0.7, 0.62, qz - 0.22), "#6a4a3a");
    B.build(p, true);
  }
  // ======================= THE PICTURE BAY =======================
  private buildBay(s: THREE.Group) {
    const B = new Batch(0.2);
    // THE PICTURE TABLE: a drafting light-table following the picture's plane
    const t = PIC_TILT, up = [0, Math.cos(t), -Math.sin(t)], nrm = [0, Math.sin(t), Math.cos(t)];
    const bot = [PIC_C[1] - up[1] * PIC_H / 2, PIC_C[2] - up[2] * PIC_H / 2], top = [PIC_C[1] + up[1] * PIC_H / 2, PIC_C[2] + up[2] * PIC_H / 2];
    const cabH = Math.max(0.12, bot[0] - 0.05), x0 = TABLE_C[0];
    const slab = rbox(PIC_W + 0.16, PIC_H + 0.14, 0.06, 0.025); slab.rotateX(-t);
    B.add(place(slab, x0, PIC_C[1] - nrm[1] * 0.034, PIC_C[2] - nrm[2] * 0.034), PS_PAL.desk);
    const zf = Math.max(bot[1] + 0.06, TABLE_C[2] + TABLE_D / 2), zb = Math.min(top[1] - 0.08, TABLE_C[2] - TABLE_D / 2 + 0.05);
    B.add(place(rbox(TABLE_W, cabH, zf - Math.min(zb, top[1] - 0.1) + 0.04, 0.04), x0, cabH / 2, (zf + Math.min(zb, top[1] - 0.1)) / 2), PS_PAL.deskDk);
    B.add(place(rbox(TABLE_W * 0.94, 0.06, 0.03, 0.012), x0, cabH * 0.55, zf + 0.01), PS_PAL.desk);              // a drawer line
    const yt = top[0] - nrm[1] * 0.07, ztb = top[1] - nrm[2] * 0.07;
    for (const sx of [-1, 1]) B.add(cheek([[bot[1], cabH - 0.01], [ztb - 0.02, cabH - 0.01], [ztb - 0.02, yt], [ztb + 0.04, yt + 0.02]], x0 + sx * (PIC_W / 2 + 0.05), 0.05), PS_PAL.desk);
    B.add(place(rbox(PIC_W + 0.1, Math.max(0.05, yt - cabH), 0.05, 0.02), x0, (yt + cabH) / 2, ztb - 0.03), PS_PAL.deskDk);  // the back panel
    B.add(place(rbox(PIC_W + 0.2, 0.06, 0.08, 0.025), x0, bot[0] - 0.01, bot[1] + 0.04), PS_PAL.deskDk);                   // the chunky front ledge
    // THE PIECE CART (teal box, round feet, a tray of spare pieces; no handle)
    const [cx, , cz] = CART_C, ch = CART_H;
    B.add(place(rbox(0.6, ch - 0.1, 0.45, 0.05), cx, 0.06 + (ch - 0.1) / 2, cz), PS_PAL.cart);
    B.add(place(rbox(0.64, 0.05, 0.49, 0.02), cx, ch - 0.025, cz), PS_PAL.cartDk);
    B.add(place(rbox(0.5, 0.03, 0.34, 0.012), cx, ch * 0.5, cz + 0.226), PS_PAL.cartDk);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(place(sph(0.05, 0, 0, 0, 1, 1, 1, 10), cx + sx * 0.24, 0.05, cz + sz * 0.17), PS_PAL.bezel);
    const pc = [PS_PAL.flowerPink, "#a8d860", "#ffb8a0", "#b8a0e8", PS_PAL.flowerYellow];
    for (let i = 0; i < 5; i++) { const g = rbox(0.14, 0.02, 0.1, 0.008); g.rotateY(hs(i, 31) * 1.2); B.add(place(g, cx - 0.17 + i * 0.085, ch + 0.012 + (i % 2) * 0.012, cz + (hs(i, 33) - 0.5) * 0.15), pc[i]); }
    // two round drum stools
    for (const [x, z] of [[2.25, -1.75], [-2.35, -2.3]]) {
      B.add(cylY(0.2, 0.36, x, 0.18, z, 24, 0.19), PS_PAL.panel);
      B.add(place(sph(0.2, 0, 0, 0, 1, 0.3, 1, 20), x, 0.37, z), PS_PAL.headsetPad);
    }
    // a low crate + a stack of film reels
    const [rx, rz] = [2.45, -2.45];
    B.add(place(rbox(0.6, 0.3, 0.45, 0.03), rx, 0.15, rz), "#c8945a");
    for (let i = 0; i < 3; i++) { B.add(cylY(0.2, 0.05, rx, 0.33 + i * 0.055, rz, 28), i % 2 ? PS_PAL.reel : "#a8acb8", "gloss"); B.add(cylY(0.05, 0.056, rx, 0.33 + i * 0.055, rz, 14), PS_PAL.reelHub); }
    // a side table + coffee mugs + a squat flask (the crew's break)
    const [tx, tz] = [2.3, -0.35];
    B.add(place(rbox(0.5, 0.06, 0.4, 0.02), tx, 0.5, tz), PS_PAL.deskDk);
    B.add(place(rbox(0.38, 0.47, 0.28, 0.04), tx, 0.235, tz), PS_PAL.desk);
    for (let i = 0; i < 3; i++) {
      const mx = tx - 0.14 + i * 0.12, mz = tz + (i % 2 ? 0.08 : -0.04);
      B.add(cylY(0.035, 0.08, mx, 0.57, mz, 16), i === 1 ? PS_PAL.flowerYellow : PS_PAL.mug, "gloss");
      B.add(place(new THREE.TorusGeometry(0.022, 0.008, 6, 12), mx + 0.04, 0.575, mz), i === 1 ? PS_PAL.flowerYellow : PS_PAL.mug, "gloss");
    }
    B.add(cylY(0.06, 0.18, tx + 0.15, 0.62, tz - 0.08, 18), PS_PAL.liveBlue, "gloss");
    B.add(place(sph(0.06, 0, 0, 0, 1, 0.5, 1, 14), tx + 0.15, 0.71, tz - 0.08), PS_PAL.bezelDk);
    // a round potted plant
    const [px, pz] = [-2.7, -2.55];
    B.add(cylY(0.17, 0.3, px, 0.15, pz, 20, 0.21), "#e0784a");
    for (const [ox, oy, oz, r] of [[0, 0.5, 0, 0.22], [0.12, 0.42, 0.05, 0.15], [-0.12, 0.44, 0.04, 0.15], [0.02, 0.66, 0, 0.13]]) B.add(place(sph(r, 0, 0, 0, 1, 1, 1, 14), px + ox, oy, pz + oz), "#4aa04a");
    B.build(s, true);
  }
  // ======================= THE CONTROL CORNER: THE EDITOR's DESK =======================
  private buildCorner(s: THREE.Group) {
    const [dx, , dz] = DESK_C, W = DESK_W, D = DESK_D, H = DESK_H, xf = dx + D / 2;
    const B = new Batch(0.2);
    B.add(place(rbox(D - 0.1, 0.1, W - 0.1, 0.03), dx - 0.03, 0.05, dz), PS_PAL.deskDk);                       // the kick recess
    B.add(place(rbox(D - 0.06, H - 0.16, W - 0.04, 0.04), dx - 0.03, 0.1 + (H - 0.16) / 2, dz), PS_PAL.desk);  // the body
    const sl = rbox(0.05, H - 0.2, W - 0.12, 0.02); sl.rotateZ(-0.22); B.add(place(sl, xf - 0.03, 0.1 + (H - 0.2) / 2 + 0.02, dz), PS_PAL.deskTop); // the sloped front panel
    B.add(place(rbox(D + 0.04, 0.07, W + 0.04, 0.03), dx, H - 0.035, dz), PS_PAL.deskDk);                    // the thick top
    // flat knobs + flat fader slots ON the top (nothing standing up), clear of the clock + the dome
    for (let i = 0; i < 4; i++) B.add(cylY(0.028, 0.008, xf - 0.1, H + 0.004, 1.12 + i * 0.09, 14), i % 2 ? PS_PAL.flowerYellow : PS_PAL.headsetPad, "gloss");
    for (let i = 0; i < 3; i++) {
      B.add(place(rbox(0.012, 0.006, 0.14, 0.004), xf - 0.2, H + 0.003, 1.15 + i * 0.12), PS_PAL.bezelDk);
      B.add(place(rbox(0.045, 0.012, 0.03, 0.006), xf - 0.2, H + 0.008, 1.12 + i * 0.12 + (i % 2 ? 0.06 : 0.02)), "#ffffff");
    }
    // a coffee mug (front, between the clock and the knobs)
    const mx = xf - 0.07, mz = CLOCK_C[2] + CLOCK_R + 0.1;
    B.add(cylY(0.04, 0.09, mx, H + 0.045, mz, 16), PS_PAL.mug, "gloss");
    B.add(place(new THREE.TorusGeometry(0.025, 0.009, 6, 12).rotateY(Math.PI / 2), mx, H + 0.05, mz - 0.045), PS_PAL.mug, "gloss");
    B.add(cylY(0.034, 0.004, mx, H + 0.088, mz, 16), PS_PAL.coffee);
    void PLAY_C;
    B.build(s, true);
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place2 = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place2;
  }
}
