// OWNER: agent b (interior / props + overlays). The FURNITURE of "Laugh", pure functions of (id, t). The spec (lead):
//   THE PARK (every shot, local to PARK; loop-safe):
//     THE BENCH (BENCH_C, BENCH_W wide, BENCH_D deep): a cosy SOFA-LIKE park bench facing the lens: a plump seat cushion (top SEAT_Y), a soft
//     rounded padded back (to BENCHBACK_Y) on a chunky wooden frame, FLAT WIDE armrests at ARMREST_Y on SOLID side panels down to the lawn
//     (never sticks, knobs, tubes or legs at hip height: solid ends). BEAN sits on its LEFT half (BEAN_BENCH_X, card plane BENCH_CARD_Z just
//     in front of the back): the RIGHT half stays EMPTY (alone). Warm wood (bench / benchDk) + coral cushions (cushion / cushionDk).
//     THE PICNIC BLANKET (BLANKET_C, BLANKET_W x BLANKET_D): a soft red-and-cream GINGHAM blanket lying flat on the lawn (a few soft folds at
//     its edges, never a hard plane edge).
//     THE THREE POUFS (POUF_BEAN / POUF_PAL / POUF_PIP, radius POUF_R, top POUF_Y = the seat height): fat round floor cushions (a soft
//     bulging drum, a button tuft on top, a piping rim), poufA / poufB / poufC; BEAN's stays EMPTY in shots 1 + 4 (a seat waiting for him).
//     THE PICNIC BASKET (BASKET_C: a round wicker basket with a lid) + TWO JUICE CUPS (CUPS_C: plain cups, NO straws, no logos) on the
//     blanket's back-left corner (clear of every face + label).
// Rules: nothing pops on one frame; no words; nothing in the watermark corner; nothing tube-, hose-, stick-, straw- or pipe-shaped anywhere;
// nothing at belly height that reads as a stick or knob.
// BUILT (agent b): the sofa-bench (a chunky wood plinth + solid rounded side panels with FLAT wide padded armrests, two plump seat cushions,
// two puffy back cushions on a rounded wooden back), the gingham blanket (a soft rippled cloth with a red hem, never a hard plane edge),
// the three fat bulging poufs (piping + a flat button tuft), the wicker basket (lid, no handle) + two plain juice cups (no straws).
// NOTE (lead): the bench cushions are TEAL (local BENCH_CUSH*), not coral: coral cushions under BEAN's coral sweatshirt merged him into the
// bench at phone size (frame 0). Static geometry only: loop-safe, nothing pops.
import * as THREE from "three";
import {
  SHOTS, PARK, LG_PAL, BLANKET_C, BLANKET_W, BLANKET_D, BENCH_C, BENCH_W, BENCH_D, SEAT_Y, BENCHBACK_Y, ARMREST_Y, POUF_BEAN, POUF_PAL,
  POUF_PIP, POUF_Y, BASKET_C, CUPS_C,
} from "./story";
import { Batch, T, rbox, lathe, sph, ringY, canvasTex, mesh, tmat } from "./props_kit";

const P = LG_PAL;
/** the bench cushions (teal: BEAN's coral sweatshirt must pop off them) */
const BENCH_CUSH = "#3fae9e", BENCH_CUSH_DK = "#2a8074";
const dk = (hex: string, k: number) => "#" + new THREE.Color(hex).multiplyScalar(k).getHexString();

/** red-and-cream gingham: cream base, translucent red bands both ways (darker where they cross), a soft weave */
const ginghamTex = () => {
  const t = canvasTex("lgb_gingham2", 512, 512, (g) => {
    g.fillStyle = P.blanketB; g.fillRect(0, 0, 512, 512);
    g.fillStyle = "rgba(226,58,74,0.52)";
    for (let i = 0; i < 8; i += 2) { g.fillRect(i * 64, 0, 64, 512); g.fillRect(0, i * 64, 512, 64); }
    // a soft weave: faint thread lines
    g.globalAlpha = 0.07; g.fillStyle = "#5a1a2a";
    for (let y = 0; y < 512; y += 4) g.fillRect(0, y, 512, 1);
    for (let x = 0; x < 512; x += 4) g.fillRect(x, 0, 1, 512);
    g.globalAlpha = 1;
  }, true);
  t.repeat.set(2.4, 1.65);
  return t;
};
/** wicker weave for the basket (a warm basket-weave) */
const wickerTex = () => {
  const t = canvasTex("lgb_wicker", 256, 128, (g) => {
    g.fillStyle = P.basket; g.fillRect(0, 0, 256, 128);
    for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) {
      const x = c * 16, y = r * 16, odd = (r + c) % 2;
      g.fillStyle = odd ? "#e8b474" : "#c8904e";
      g.beginPath(); g.ellipse(x + 8, y + 8, odd ? 7.5 : 4.5, odd ? 4.5 : 7.5, 0, 0, Math.PI * 2); g.fill();
    }
    g.fillStyle = "rgba(120,70,30,0.35)"; for (let r = 0; r <= 8; r++) g.fillRect(0, r * 16 - 1, 256, 2);
  }, true);
  t.repeat.set(3, 1);
  return t;
};

/** the blanket: a subdivided cloth lying on the lawn, its edges rolling into soft little ripples (no hard plane edge) */
const clothGeo = (w: number, d: number, lift: number, seed: number) => {
  const g = new THREE.PlaneGeometry(w, d, 48, 32);
  g.rotateX(-Math.PI / 2);
  const p = g.getAttribute("position");
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i);
    const ex = Math.max(0, Math.abs(x) / (w / 2) - 0.86) / 0.14, ez = Math.max(0, Math.abs(z) / (d / 2) - 0.84) / 0.16;
    const e = Math.max(ex, ez);
    const rip = Math.sin(x * 9.0 + seed) * 0.5 + Math.sin(z * 11.0 + seed * 2.1) * 0.5;
    // a soft fold across the front-right corner
    const fold = Math.max(0, 1 - Math.abs((x - w * 0.3) * 0.8 + (z - d * 0.28)) / 0.12) * 0.012;
    p.setY(i, lift + e * e * (0.018 + 0.012 * rip) + fold);
  }
  g.computeVertexNormals();
  return g;
};

export class Props {
  root = new THREE.Group();
  private park = new THREE.Group();
  constructor() {
    this.root.add(this.park); this.park.position.set(...PARK);
    const B = new Batch(0.25), F = this.park;
    // ---- THE BENCH: a cosy sofa-like park bench (no sticks, no knobs, no legs: solid ends) ----
    const [bx, , bz] = BENCH_C, w = BENCH_W, d = BENCH_D, zb = bz - d / 2;
    const plinTop = SEAT_Y - 0.13;
    // the wood plinth + a dark recessed toe-kick
    B.add(T(rbox(w + 0.02, plinTop - 0.07, d * 0.94, 0.035), bx, 0.07 + (plinTop - 0.07) / 2, bz), P.bench, "paint");
    B.add(T(rbox(w - 0.06, 0.08, d * 0.86, 0.02), bx, 0.04, bz - 0.01), P.benchDk, "paint");
    // a soft trim line along the plinth's top front edge
    B.add(T(rbox(w + 0.04, 0.035, d * 0.96, 0.015), bx, plinTop - 0.005, bz + 0.005), P.benchDk, "paint");
    // two plump seat cushions (top = SEAT_Y), a little proud of the plinth at the front
    const cw = (w - 0.03) / 2;
    for (const s of [-1, 1]) {
      const cx = bx + s * (cw / 2 + 0.008);
      B.add(T(rbox(cw, 0.15, d * 0.9, 0.065, 5), cx, SEAT_Y - 0.075, bz + 0.03), BENCH_CUSH, "soft");
    }
    // the rounded wooden back (a rounded-top panel) behind two puffy back cushions
    const backShape = new THREE.Shape();
    const bw = w + 0.06, bh = BENCHBACK_Y - plinTop, rr = 0.16;
    backShape.moveTo(-bw / 2, 0); backShape.lineTo(bw / 2, 0); backShape.lineTo(bw / 2, bh - rr);
    backShape.quadraticCurveTo(bw / 2, bh, bw / 2 - rr, bh); backShape.lineTo(-bw / 2 + rr, bh); backShape.quadraticCurveTo(-bw / 2, bh, -bw / 2, bh - rr);
    backShape.closePath();
    const bg = new THREE.ExtrudeGeometry(backShape, { depth: 0.06, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.025, bevelSegments: 3, curveSegments: 20 });
    B.add(T(bg, bx, plinTop, zb + 0.005), P.bench, "paint");
    for (const s of [-1, 1]) {
      const cx = bx + s * (cw / 2 + 0.008), ch = BENCHBACK_Y - SEAT_Y - 0.07;
      B.add(T(rbox(cw - 0.02, ch, 0.17, 0.08, 6), cx, SEAT_Y + ch / 2 + 0.005, zb + 0.15, -0.1), BENCH_CUSH, "soft");
    }
    // SOLID side panels down to the lawn + FLAT wide padded armrests (never a stick or a knob)
    for (const s of [-1, 1]) {
      const px = bx + s * (w / 2 + 0.085);
      B.add(T(rbox(0.16, ARMREST_Y - 0.02, d + 0.02, 0.045), px, (ARMREST_Y - 0.02) / 2, bz), P.bench, "paint");
      B.add(T(rbox(0.11, ARMREST_Y - 0.14, 0.02, 0.008), px, (ARMREST_Y - 0.14) / 2 + 0.06, bz + d / 2 + 0.008), P.benchDk, "paint");
      B.add(T(rbox(0.24, 0.07, d + 0.08, 0.03, 4), px, ARMREST_Y + 0.01, bz), P.benchDk, "paint");
      B.add(T(rbox(0.2, 0.04, d + 0.02, 0.018, 4), px, ARMREST_Y + 0.055, bz), BENCH_CUSH_DK, "soft");
    }
    // ---- THE THREE POUFS: fat bulging floor cushions with piping + a flat button tuft (top = POUF_Y) ----
    const prof: [number, number][] = [
      [0.0, 0.0], [0.17, 0.0], [0.198, 0.02], [0.218, 0.08], [0.232, 0.17], [0.234, 0.24], [0.226, 0.32], [0.21, 0.385], [0.188, 0.425],
      [0.14, 0.446], [0.075, POUF_Y], [0.03, POUF_Y - 0.008], [0.0, POUF_Y - 0.012],
    ];
    ([[POUF_BEAN, P.poufA], [POUF_PAL, P.poufB], [POUF_PIP, P.poufC]] as [number[], string][]).forEach(([p, col]) => {
      const [x, , z] = p;
      B.add(T(lathe(prof, 48), x, 0, z), col, "soft");
      B.add(ringY(0.196, 0.012, x, 0.41, z, 48, 8), dk(col, 0.7), "soft");
      B.add(ringY(0.2, 0.011, x, 0.022, z, 48, 8), dk(col, 0.7), "soft");
      B.add(sph(0.026, x, POUF_Y - 0.012, z, 1, 0.45, 1, 14), dk(col, 0.62), "soft");
    });
    // ---- THE CUPS: plain white cups (no straws, no logos), orange juice inside ----
    for (const dx of [0, 0.12]) {
      const cx = CUPS_C[0] + dx, cz = CUPS_C[2] + (dx ? 0.05 : 0);
      B.add(T(lathe([[0, 0], [0.03, 0], [0.034, 0.004], [0.041, 0.095], [0.044, 0.1], [0.038, 0.1], [0.036, 0.09]], 28), cx, 0.008, cz), P.cup, "paint");
      B.add(T(lathe([[0, 0.08], [0.036, 0.08], [0.036, 0.082]], 24), cx, 0.008, cz), P.juice, "soft");
    }
    // the basket lid (a soft dome with a dark rim)
    const [kx, , kz] = BASKET_C;
    B.add(T(lathe([[0, 0.265], [0.12, 0.258], [0.178, 0.24], [0.19, 0.222], [0.186, 0.212], [0.17, 0.21]], 32), kx, 0, kz), P.basketDk, "paint");
    B.add(ringY(0.178, 0.014, kx, 0.218, kz, 40, 8), dk(P.basketDk, 0.8), "paint");
    B.build(F);
    // ---- THE BASKET body (wicker-textured) ----
    const bk = mesh(T(lathe([[0.135, 0.0], [0.15, 0.01], [0.168, 0.12], [0.175, 0.214], [0.17, 0.216]], 40), kx, 0, kz), tmat(wickerTex(), 0.22));
    F.add(bk);
    // ---- THE PICNIC BLANKET (a red hem under a gingham cloth; soft rolled edges) ----
    const hem = mesh(clothGeo(BLANKET_W + 0.07, BLANKET_D + 0.07, 0.005, 1.3), tmat(canvasTex("lgb_hem", 4, 4, (g) => { g.fillStyle = P.blanketDk; g.fillRect(0, 0, 4, 4); }), 0.22), false);
    hem.position.set(BLANKET_C[0], 0, BLANKET_C[2]); F.add(hem);
    const bl = mesh(clothGeo(BLANKET_W, BLANKET_D, 0.009, 1.3), tmat(ginghamTex(), 0.22), false);
    bl.position.set(BLANKET_C[0], 0, BLANKET_C[2]); F.add(bl);
  }
  update(id: number, _t: number, _f: number, _cam?: THREE.Camera) {
    this.park.visible = SHOTS[id - 1].place === "park";
  }
}
