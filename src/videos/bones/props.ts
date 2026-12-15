// OWNER: agent b (interior / props + overlays). The PROPS of "Bones", pure functions of (id, t) (all STILL: loop-safe). BUILT (agent b):
//   THE PARK (1, 4):
//     THE PLANTER (PLANTER_C, PLANTER_W x PLANTER_D, top PLANTER_H): a warm sandstone flower box (a darker plinth band, a raised front panel,
//     soft bevels, a chunky rim; ink lines) filled with dark soil, a row of cheerful round RED + YELLOW flowers (5 round petals round a
//     centre button, facing the lens, tilted up) and round leaves; flower tops <= PLANTER_H + 0.12 (never over the buddy's face / its "10"
//     badge). THE BONE BUDDY stands behind it (cast's): the box + rim hide everything below the buddy's shirt hem.
//     A few DAISIES + CLOVER flat on the lawn (world-fixed, >= 0.35 m from BEAN's soles, nothing in front of a face) and a FAR BENCH
//     (BENCH_C, behind the shade tree's side, screen-left low in C1hook: solid side panels, no thin legs) .
//   THE BONE SITE (2, 3):
//     THE PALLET (PALLET_C): a wooden pallet (3 runner blocks + 5 deck slats, 0.2 m) + two courses of fresh WHITE bone bricks (the SAME brick:
//     body_bnkit) -> stack top EXACTLY PALLET_H (story palletPt: the builders lift from here).
//     TWO BOX TRESTLE BENCHES (TRESTLE_L / TRESTLE_R, against the back wall under the work lamps): chunky box trestles + a thick plank; on the
//     left plank a bucket of honey-cream "mortar" + a spare yellow hard hat; on the right one two spare fresh bricks.
//     THE COFFEE CRATE (CRATE_C, between the walls at the back): a slatted crate with a short fat red coffee FLASK + a stack of three white
//     mugs (the crew's coffee break 288-366). THE BRICK CART (CART_C): a little box tray on chunky block feet (wheel-free) holding two old
//     grey brick halves.
//     NO scaffold poles, no ladders, no pipes / hoses / cables, no words; clear of the crew (>= 0.6 m), the walls, every camera path.
//   OVERLAYS (yours, ov_*.tsx): THE DIVE WIPE (ov_dive.tsx). No other overlay.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, PARK, BONE, V3, Place, BN_PAL, PLANTER_C, PLANTER_W, PLANTER_D, PLANTER_H, PALLET_C, PALLET_H, BRICK_W, BRICK_H, BN_BACK_Z } from "./story";
import { Batch, sph, cylY, boxG, torusZ } from "./body_mat";
import { rbox } from "./body_kit";
import { brickGeo } from "./body_bnkit";
import { pmat } from "./body_mat";
import { merge } from "./body_kit";

// ---------------- local layout (metres, local to the place) ----------------
export const BENCH_C: V3 = [-1.9, 0, -6.5];
export const TRESTLE_L: V3 = [-2.45, 0, BN_BACK_Z + 0.42], TRESTLE_R: V3 = [2.45, 0, BN_BACK_Z + 0.42];
export const CRATE_C: V3 = [0.55, 0, BN_BACK_Z + 0.55], CART_C: V3 = [-0.6, 0, BN_BACK_Z + 0.55];
const DAISIES: [number, number][] = [[0.42, 0.62], [-0.3, 0.78], [0.72, -0.18], [1.05, 0.5], [-1.15, 0.72], [1.5, 0.15], [0.25, -0.55], [-1.5, -0.2], [1.75, 0.65], [2.35, 0.3]];
const CLOVER: [number, number][] = [[0.6, 0.35], [-0.45, 0.55], [1.25, -0.1], [-1.3, 0.35], [2.0, 0.45]];
const SB_W = BRICK_W * 0.965, SB_H = BRICK_H * 0.94, SB_D = 0.32;

const place = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => {
  if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz, "YXZ")));
  g.translate(x, y, z); return g;
};
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), bone: new THREE.Group() };
  constructor() {
    const p = this.groups.park, b = this.groups.bone;
    this.root.add(p, b); p.position.set(...PARK); b.position.set(...BONE);
    this.buildPlanter(p);
    this.buildLawn(p);
    this.buildPallet(b);
    this.buildSite(b);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE PLANTER =======================
  private buildPlanter(p: THREE.Group) {
    const [x, , z] = PLANTER_C, W = PLANTER_W, D = PLANTER_D, H = PLANTER_H;
    const B = new Batch(0.2), sand = BN_PAL.planter, sandDk = BN_PAL.planterDk;
    B.add(place(rbox(W + 0.03, 0.08, D + 0.03, 0.02), x, 0.04, z), sandDk);                      // the plinth band
    B.add(place(rbox(W, H - 0.13, D, 0.03), x, 0.08 + (H - 0.13) / 2, z), sand);                   // the box
    B.add(place(rbox(W * 0.8, H * 0.5, 0.03, 0.02), x, 0.08 + (H - 0.13) * 0.5, z + D / 2 + 0.004), "#f0d6ac");   // the raised front panel
    B.add(place(rbox(W + 0.07, 0.07, D + 0.07, 0.025), x, H - 0.035, z), sandDk);                 // the chunky rim
    B.add(place(boxG(W - 0.02, 0.02, D - 0.02), x, H - 0.03, z), "#5a3a26");                      // the soil (sunk a touch under the rim top)
    // leaves (round, flattened) along the back + between the flowers
    for (let i = 0; i < 9; i++) {
      const lx = x - W * 0.42 + (W * 0.84 * i) / 8, lz = z - D * 0.18 + (i % 2) * D * 0.25;
      B.add(place(sph(0.045, 0, 0, 0, 1.2, 0.55, 1, 12), lx, H + 0.02 + 0.01 * (i % 3), lz, hs(i, 2) * 3, -0.35), i % 2 ? BN_PAL.leaf : "#4ea84a");
    }
    // the flowers: 5 round petals round a centre button, facing the lens (tilted up), alternating red / yellow
    const FL: [number, number, number][] = [[-0.23, 0.69, 0.05], [-0.12, 0.715, 0.09], [-0.01, 0.685, 0.05], [0.1, 0.72, 0.09], [0.2, 0.695, 0.05], [0.27, 0.665, -0.02]];
    FL.forEach(([fx, fy, fz], i) => {
      const col = i % 2 ? BN_PAL.flowerYellow : BN_PAL.flowerRed, cx = x + fx, cz = z + fz, tilt = -0.45;
      const parts: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 + i; parts.push(sph(0.026, Math.cos(a) * 0.03, Math.sin(a) * 0.03, 0, 1, 1, 0.45, 10)); }
      const petals = merge(parts); place(petals, cx, fy, cz, 0, tilt); B.add(petals, col);
      B.add(place(sph(0.017, 0, 0, 0.008, 1, 1, 0.6, 10), cx, fy, cz, 0, tilt), i % 2 ? "#e0702a" : BN_PAL.flowerYellow);
      B.add(place(sph(0.04, 0, 0, 0, 1.15, 0.45, 0.8, 10), cx + 0.03, fy - 0.05, cz + 0.01, 0.6, -0.4), BN_PAL.leaf);
    });
    B.build(p, true);
  }

  // ======================= THE LAWN: daisies, clover, the far bench =======================
  private buildLawn(p: THREE.Group) {
    const B = new Batch(0.25);
    DAISIES.forEach(([dx, dz], i) => {
      const parts: THREE.BufferGeometry[] = [];
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; parts.push(sph(0.019, 0.028, 0, 0, 1.35, 0.3, 0.7, 8).rotateY(-a)); }
      const pt = merge(parts); place(pt, dx, 0.04, dz, hs(i, 1) * 3, -0.3); B.add(pt, BN_PAL.daisy);
      B.add(place(sph(0.015, 0, 0.006, 0, 1, 0.6, 1, 10), dx, 0.04, dz, 0, -0.3), BN_PAL.daisyEye);
    });
    CLOVER.forEach(([cx, cz], i) => {
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2 + i; B.add(place(sph(0.024, 0, 0, 0, 1, 0.3, 1, 8), cx + Math.cos(a) * 0.024, 0.03, cz + Math.sin(a) * 0.024), "#4ea84a"); }
    });
    // the far bench (solid side panels, three seat slats, two back slats)
    const [bx, , bz] = BENCH_C, ry = 0.25;
    const g = new THREE.Group(); g.position.set(bx, 0, bz); g.rotation.y = ry; p.add(g);
    const Bb = new Batch(0.2);
    for (const s of [-1, 1]) Bb.add(place(rbox(0.07, 0.72, 0.46, 0.025), s * 0.62, 0.36, -0.02), "#2e5a3a");
    for (let i = 0; i < 3; i++) Bb.add(place(rbox(1.3, 0.04, 0.12, 0.015), 0, 0.44, 0.14 - i * 0.14), i % 2 ? "#b87a44" : "#c88a4a");
    for (let i = 0; i < 2; i++) Bb.add(place(rbox(1.3, 0.11, 0.035, 0.015), 0, 0.6 + i * 0.14, -0.21, 0, -0.12), "#c88a4a");
    Bb.build(g, true);
    B.build(p, false);
  }

  // ======================= THE PALLET of fresh bricks =======================
  private buildPallet(b: THREE.Group) {
    const [x, , z] = PALLET_C;
    const B = new Batch(0.18);
    for (const s of [-1, 0, 1]) B.add(place(rbox(0.66, 0.14, 0.1, 0.02), x, 0.07, z + s * 0.17), BN_PAL.pallet);       // runner blocks
    for (let i = 0; i < 5; i++) B.add(place(rbox(0.11, 0.05, 0.46, 0.012), x - 0.26 + i * 0.13, 0.175, z), i % 2 ? BN_PAL.plank : BN_PAL.pallet);   // deck slats
    B.build(b, true);
    const bricks: THREE.BufferGeometry[] = [];
    for (let r = 0; r < 2; r++) for (const s of [-1, 1]) {
      bricks.push(place(brickGeo(SB_W, SB_H, SB_D, "new", 400 + r * 2 + (s > 0 ? 1 : 0)), x + s * BRICK_W * 0.5 + (r ? 0.015 : -0.01), 0.2 + BRICK_H * (r + 0.5), z, r ? 0.03 : -0.02));
    }
    const m = new THREE.Mesh(merge(bricks, true), pmat("paint", THREE.FrontSide, 0.15)); m.castShadow = m.receiveShadow = true; b.add(m);
    void PALLET_H;   // stack top = 0.2 + 2 x BRICK_H = PALLET_H (0.5)
  }

  // ======================= the site dressing =======================
  private buildSite(b: THREE.Group) {
    const B = new Batch(0.18);
    // two box trestle benches
    for (const T of [TRESTLE_L, TRESTLE_R]) {
      const [tx, , tz] = T;
      for (const s of [-1, 1]) B.add(place(rbox(0.16, 0.42, 0.36, 0.03), tx + s * 0.36, 0.21, tz), BN_PAL.plankDk);
      B.add(place(rbox(1.05, 0.06, 0.42, 0.02), tx, 0.45, tz), BN_PAL.plank);
    }
    // left plank: the mortar bucket + a spare hard hat
    { const [tx, , tz] = TRESTLE_L, y0 = 0.48;
      B.add(cylY(0.09, 0.15, tx - 0.24, y0 + 0.075, tz, 20, 0.105), "#8a9aa8");
      B.add(torusZ(0.103, 0.012, 0, 0, 0, 24, 8).rotateX(Math.PI / 2).translate(tx - 0.24, y0 + 0.15, tz), "#6a7a88");
      B.add(cylY(0.095, 0.02, tx - 0.24, y0 + 0.135, tz, 20), BN_PAL.brickGlow);
      B.add(place(new THREE.SphereGeometry(0.1, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.8, 1), tx + 0.2, y0 + 0.012, tz, 0.4), BN_PAL.hardHat);
      B.add(cylY(0.135, 0.022, tx + 0.2, y0 + 0.011, tz + 0.02, 24), BN_PAL.hardHatDk);
    }
    // THE COFFEE CRATE + the flask + the mug stack
    { const [cx, , cz] = CRATE_C;
      B.add(place(rbox(0.46, 0.34, 0.36, 0.025), cx, 0.17, cz), BN_PAL.plank);
      for (let i = 0; i < 3; i++) B.add(place(boxG(0.44, 0.012, 0.005), cx, 0.07 + i * 0.1, cz + 0.181), BN_PAL.plankDk);
      // qa fix (C8): a short FAT coffee JUG (a wide plain thermos with a side handle + a big cup-cap: never a drink bottle)
      B.add(cylY(0.085, 0.15, cx - 0.1, 0.34 + 0.075, cz, 24), "#3a8ac8");
      B.add(cylY(0.088, 0.03, cx - 0.1, 0.34 + 0.11, cz, 24), "#e8ecf4");
      B.add(torusZ(0.045, 0.012, 0, 0, 0, 16, 6).translate(cx - 0.1 - 0.09, 0.34 + 0.08, cz), "#2a5a8a");
      B.add(cylY(0.07, 0.055, cx - 0.1, 0.34 + 0.18, cz, 22, 0.078), "#e8ecf4");                        // the cup-cap
      for (let i = 0; i < 3; i++) {                                                                       // three mugs, stacked upside-down
        const my = 0.34 + 0.035 + i * 0.062, mx = cx + 0.11;
        B.add(cylY(0.042, 0.07, mx, my, cz, 18, 0.046), i === 1 ? "#ffe0a0" : BN_PAL.mug);
        B.add(torusZ(0.022, 0.009, 0, 0, 0, 14, 6).translate(mx + 0.05, my, cz), BN_PAL.mugDk);
      }
    }
    // THE BRICK CART (a tray on chunky block feet, two old grey brick halves inside)
    { const [kx, , kz] = CART_C;
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(place(rbox(0.08, 0.12, 0.08, 0.02), kx + sx * 0.2, 0.06, kz + sz * 0.12), BN_PAL.plankDk);
      B.add(place(rbox(0.56, 0.06, 0.36, 0.02), kx, 0.15, kz), BN_PAL.pallet);
      for (const sz of [-1, 1]) B.add(place(rbox(0.56, 0.12, 0.04, 0.015), kx, 0.24, kz + sz * 0.16), BN_PAL.plank);
      for (const sx of [-1, 1]) B.add(place(rbox(0.04, 0.12, 0.36, 0.015), kx + sx * 0.26, 0.24, kz), BN_PAL.plank);
    }
    B.build(b, true);
    // the spare bricks (their own vertex colours: merged apart from the Batch); right plank: two fresh ones; the cart: two old halves
    const spare: THREE.BufferGeometry[] = [];
    { const [tx, , tz] = TRESTLE_R, y0 = 0.48;
      spare.push(place(brickGeo(SB_W, SB_H, SB_D, "new", 451), tx - 0.18, y0 + SB_H / 2, tz, 0.08));
      spare.push(place(brickGeo(SB_W, SB_H, SB_D, "new", 452), tx + 0.17, y0 + SB_H / 2, tz + 0.02, -0.12)); }
    { const [kx, , kz] = CART_C;
      spare.push(place(brickGeo(SB_W * 0.55, SB_H, SB_D * 0.8, "old", 461), kx - 0.1, 0.18 + SB_H / 2, kz, 0.3));
      spare.push(place(brickGeo(SB_W * 0.5, SB_H, SB_D * 0.75, "old", 462), kx + 0.12, 0.18 + SB_H / 2 + 0.01, kz - 0.02, -0.4, 0, 0.12)); }
    const m = new THREE.Mesh(merge(spare, true), pmat("paint", THREE.FrontSide, 0.15)); m.castShadow = m.receiveShadow = true; b.add(m);
  }

  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === pl;
  }
}
