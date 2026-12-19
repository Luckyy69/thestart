// OWNER: agent b (interior / props + overlays). The FURNITURE + THINGS of "Lemon", pure functions of (id, t). The spec (lead):
//   THE MARKET STREET (every shot, local to MARKET; loop-safe):
//     THE FRUIT STALL (STALL_C = the counter FRONT's centre on the cobbles, STALL_W x STALL_H x STALL_D): a solid warm-wood market counter
//       (rounded edges, plank grooves, a soft stallTop lip) with a STEPPED top carrying shallow CRATES of ROUND fruit (oranges, red apples, plums,
//       limes, grape-clusters as round balls; a woven basket heaped with LEMONS at the left end, near BEAN): no bananas, nothing elongated, no
//       stickers, no price tags, no text. A tall SOLID BACK PANEL (STALL_BACK_H, stallBack green, a cream trim) behind PAL with a wall-mounted
//       scalloped striped AWNING (stallAwnA / stallAwnB) cantilevered from the panel's top at AWNING_Y, AWNING_D deep toward the lens: NO poles,
//       no sticks, no sign. THE STALL LIGHTS (sets') hang along the awning's front edge. PAL stands behind the counter (cast).
//     BEAN's DRUM STOOL (at BEAN_SEAT: a FAT round drum, radius STOOL_R, a plump stoolPad cushion at SEAT_Y; never legs, poles or knobs).
//     THE CRATE (CRATE_C = its bottom centre, CRATE_W x CRATE_H x CRATE_D: a slatted wooden crate heaped with round oranges) on a FAT round
//       wooden BARREL (radius BARREL_R, hoops, top = CRATE_C[1]) beside BEAN (screen-left): he PEEKS UNDER it 417-433 (emptyHandsAt.under):
//       the gap under the crate's rim reads as "under" (a dark soft shadow strip, nothing hidden there).
//     a few more crates + a round basket stacked by the stall's right end (screen-right, never behind a face), all round fruit.
// Rules: nothing pops on one frame; NO words anywhere; nothing in the watermark corner; nothing tube-, hose-, stick-, straw- or pipe-shaped
// anywhere; nothing at belly height that reads as a stick or knob; no fruit stickers or brands.
// BUILT (agent b): the awning slopes DOWN from the panel top to just over the counter front with a striped valance + round scallops
// (no floating ovals), cream panel trim, plank grooves, a woven LEMON basket, hoops on the barrel + stool, the dark strip under THE CRATE.
import * as THREE from "three";
import {
  SHOTS, MARKET, LM_PAL, SEAT_Y, STOOL_R, BEAN_SEAT, STALL_C, STALL_W, STALL_H, STALL_D, STALL_BACK_H, AWNING_Y, AWNING_D, CRATE_C, CRATE_W,
  CRATE_H, CRATE_D, BARREL_R, hash2,
} from "./story";
import { Batch, T, rbox, lathe, sph, ringY } from "./props_kit";

const P = LM_PAL;
/** a fat round drum (the stool / the barrel): a wide foot, a thick body, a rounded top lip (no stick anywhere) */
const drumProf = (r: number, h: number, foot = 1.12): [number, number][] => [
  [0, 0], [r * foot, 0], [r * foot, 0.03], [r * 0.96, 0.08], [r * 0.92, h * 0.5], [r * 0.96, h - 0.05], [r, h - 0.02], [r * 0.9, h], [0, h],
];
/** a heap of round fruit (colours cs) filling a w x d top at height y (deterministic) */
const heap = (B: Batch, cx: number, y: number, cz: number, w: number, d: number, r: number, cs: string[], seed: number) => {
  const nx = Math.max(1, Math.floor(w / (2 * r))), nz = Math.max(1, Math.floor(d / (2 * r)));
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) {
    const x = cx - w / 2 + r + i * (w - 2 * r) / Math.max(1, nx - 1), z = cz - d / 2 + r + j * (d - 2 * r) / Math.max(1, nz - 1), h = hash2(seed + i, j);
    B.add(sph(r * (0.92 + 0.12 * h), x, y + r * 0.9, z, 1, 0.95, 1, 16), cs[Math.floor(h * cs.length) % cs.length], "gloss");
  }
};
/** a shallow slatted crate (bottom centre c) + its round fruit heap */
const crate = (B: Batch, c: [number, number, number], w: number, h: number, d: number, fruit: string[], r: number, seed: number) => {
  B.add(T(rbox(w, h, d, 0.015), c[0], c[1] + h / 2, c[2]), P.crate, "paint");
  for (const s of [-1, 1]) B.add(T(rbox(w * 0.98, 0.025, 0.012, 0.005), c[0], c[1] + h * 0.55, c[2] + s * (d / 2 + 0.004)), P.crateDk, "paint");
  heap(B, c[0], c[1] + h * 0.7, c[2], w * 0.92, d * 0.9, r, fruit, seed);
};

/** a round woven basket (bottom centre c, radius r, height h) heaped with oval lemons */
const basket = (B: Batch, c: [number, number, number], r: number, h: number, seed: number) => {
  B.add(T(lathe([[0, 0], [r * 0.78, 0], [r * 0.9, h * 0.35], [r, h * 0.85], [r * 1.04, h], [r * 0.96, h], [r * 0.88, h * 0.4], [0, h * 0.4]], 36), c[0], c[1], c[2]), P.crate, "matte");
  for (const u of [0.3, 0.62, 0.92]) B.add(ringY(r * (0.84 + 0.18 * u), 0.008, c[0], c[1] + h * u, c[2], 40, 8), P.crateDk, "matte");
  const lr = r * 0.32;
  for (let i = 0; i < 7; i++) {
    const a = (i / 6) * Math.PI * 2 + seed, rr = i === 6 ? 0 : r * 0.55, y = c[1] + h * 0.85 + (i === 6 ? lr * 0.9 : 0);
    B.add(T(sph(lr, 0, 0, 0, 1.22, 0.92, 0.92, 18), c[0] + Math.cos(a) * rr, y, c[2] + Math.sin(a) * rr * 0.8, 0, a + 0.4 * hash2(seed, i)), P.lemon, "gloss");
  }
};

export class Props {
  root = new THREE.Group();
  private market = new THREE.Group();
  constructor() {
    this.root.add(this.market); this.market.position.set(...MARKET);
    const L = this.market;
    const B = new Batch(0.25);
    // ---- THE FRUIT STALL: the counter (plank grooves, a top lip) + a stepped top + the solid back panel (cream trim) + the wall-mounted awning ----
    const [sx, , sz] = STALL_C, cz = sz - STALL_D / 2;
    B.add(T(rbox(STALL_W, STALL_H - 0.04, STALL_D, 0.04), sx, (STALL_H - 0.04) / 2, cz), P.stall, "paint");
    for (let i = 1; i < 6; i++) B.add(T(rbox(0.012, STALL_H - 0.2, 0.01, 0.004), sx - STALL_W / 2 + (i * STALL_W) / 6, (STALL_H - 0.04) / 2 + 0.02, sz + 0.002), P.stallDk, "paint");
    B.add(T(rbox(STALL_W + 0.02, 0.06, 0.03, 0.012), sx, 0.05, sz + 0.004), P.stallDk, "paint");
    B.add(T(rbox(STALL_W + 0.06, 0.04, STALL_D + 0.06, 0.015), sx, STALL_H - 0.02, cz), P.stallTop, "paint");
    B.add(T(rbox(STALL_W, 0.18, STALL_D * 0.45, 0.03), sx, STALL_H + 0.09, cz - STALL_D * 0.25), P.stallDk, "paint");
    const bz = sz - STALL_D - 0.65, PW = STALL_W + 0.1;
    B.add(T(rbox(PW, STALL_BACK_H, 0.08, 0.03), sx, STALL_BACK_H / 2, bz), P.stallBack, "paint");
    B.add(T(rbox(PW + 0.04, 0.06, 0.1, 0.02), sx, STALL_BACK_H - 0.03, bz), P.plate, "paint");
    for (const s of [-1, 1]) B.add(T(rbox(0.05, STALL_BACK_H, 0.1, 0.02), sx + s * (PW / 2 - 0.025), STALL_BACK_H / 2, bz), P.plate, "paint");
    // the awning: cantilevered from the panel's top, sloping DOWN toward the lens to just over the counter front (NO poles), a vertical
    // striped valance band + a row of round scallops along its front edge (THE STALL LIGHTS hang just below it)
    const NS = 8, yb = STALL_BACK_H + 0.02, zb = bz + 0.05, yf = AWNING_Y + 0.08, zf = sz + 0.08;
    const dz = zf - zb, dy = yb - yf, ln = Math.hypot(dz, dy), ang = Math.atan2(dy, dz), sw = PW / NS;
    for (let i = 0; i < NS; i++) {
      const x = sx - PW / 2 + (i + 0.5) * sw, col = i % 2 ? P.stallAwnB : P.stallAwnA;
      B.add(T(rbox(sw + 0.002, 0.035, ln, 0.01), x, (yb + yf) / 2, (zb + zf) / 2, ang), col, "soft");
      B.add(T(rbox(sw + 0.002, 0.09, 0.03, 0.008), x, yf - 0.045, zf), col, "soft");
      B.add(T(new THREE.CylinderGeometry(sw / 2, sw / 2, 0.022, 28), x, yf - 0.09, zf, Math.PI / 2), col, "soft");
    }
    // the fruit on the counter top (front row) + the raised back step; THE LEMON BASKET at the left end (near BEAN)
    const fr: [string[], number][] = [[[P.orange], 0.04], [[P.apple], 0.04], [[P.plum], 0.032], [[P.lime], 0.032]];
    fr.forEach(([cs, r], i) => crate(B, [sx - STALL_W / 2 + 0.55 + i * 0.36, STALL_H, cz + STALL_D * 0.18], 0.32, 0.08, 0.26, cs, r, 11 + i));
    basket(B, [sx - STALL_W / 2 + 0.2, STALL_H, cz + STALL_D * 0.18], 0.15, 0.1, 7);
    crate(B, [sx + 0.55, STALL_H + 0.18, cz - STALL_D * 0.25], 0.5, 0.06, 0.22, [P.grape, P.orange], 0.03, 21);
    crate(B, [sx - 0.45, STALL_H + 0.18, cz - STALL_D * 0.25], 0.36, 0.06, 0.22, [P.lemon, P.lime], 0.032, 23);
    // ---- BEAN's DRUM STOOL (a fat drum, a rim hoop, a plump cushion) ----
    B.add(T(lathe(drumProf(STOOL_R, SEAT_Y - 0.06), 40), BEAN_SEAT[0], 0, BEAN_SEAT[2] - 0.06), P.stool, "paint");
    B.add(ringY(STOOL_R * 0.96, 0.012, BEAN_SEAT[0], (SEAT_Y - 0.06) * 0.85, BEAN_SEAT[2] - 0.06, 48, 8), P.stoolDk, "paint");
    B.add(sph(STOOL_R * 1.02, BEAN_SEAT[0], SEAT_Y - 0.05, BEAN_SEAT[2] - 0.06, 1, 0.3, 1, 28), P.stoolPad, "soft");
    // ---- THE CRATE on its FAT round BARREL (hoops; a dark soft strip under the crate's rim = "under") ----
    B.add(T(lathe(drumProf(BARREL_R, CRATE_C[1], 1.0), 40), CRATE_C[0], 0, CRATE_C[2]), P.barrel, "paint");
    for (const u of [0.18, 0.82]) B.add(ringY(BARREL_R * (u < 0.5 ? 0.97 : 0.97), 0.014, CRATE_C[0], CRATE_C[1] * u, CRATE_C[2], 48, 8), P.barrelHoop, "paint");
    B.add(T(rbox(CRATE_W * 0.94, 0.03, CRATE_D * 0.94, 0.01), CRATE_C[0], CRATE_C[1] + 0.008, CRATE_C[2]), P.barrelDk, "matte");
    crate(B, [CRATE_C[0], CRATE_C[1] + 0.02, CRATE_C[2]], CRATE_W, CRATE_H, CRATE_D, [P.orange], 0.045, 31);
    // ---- a stack of crates by the stall's right end ----
    crate(B, [sx + STALL_W / 2 + 0.35, 0, cz + 0.1], 0.5, 0.3, 0.4, [P.apple, P.orange], 0.045, 41);
    crate(B, [sx + STALL_W / 2 + 0.35, 0.3, cz + 0.1], 0.5, 0.26, 0.4, [P.lime, P.plum], 0.04, 51);
    B.build(L);
  }
  update(id: number, _t: number, _f: number, _cam?: THREE.Camera) {
    this.market.visible = SHOTS[id - 1].place === "market";
  }
}
