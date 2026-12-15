// OWNER: agent b (interior / props + overlays). The PROPS of "Upside Down", pure functions of (id, t). BUILT (agent b). The spec:
//   THE PARK (1, 4; loop-safe: everything still):
//     BEAN's TURF TUFT (UPRIGHT: body uprightMatrix(id, t, PARK, ...) every frame, so it stays under his soles when the park rolls): a fat
//     round little disc of lush lawn (radius TUFT_R, a grassy top a hair proud of the lawn (TUFT_TOP 0.014) with a soft rounded grass rim of
//     little blobs, 4 daisies + a clover; a soft root-brown rounded underside with two tiny short round root curls). Shown in EVERY park
//     frame. World-fixed: a few daisies + a ladybird on the lawn round him (dropped where they would show in the watermark corner, never
//     between the lens and him: all at ground level, radius >= 0.9 m).
//   THE EYE CINEMA (2): TWO ROWS of plush cinema seats (SEAT_ROWS), two seats each side of the centre aisle (x +-0.75 / +-1.25: the runner +
//     THE TURN stay clear), red plush cushions + backs (top SEAT_H), cream piping, wooden arms with brass caps, a blank brass oval on each back
//     (no digits). Velvet rope / usher's lamp: left out (nothing low + stick-shaped by the desk).
//   THE STUDY (3; the room's own things: world-fixed, they flip with the room): THE DESK (SCI_DESK_C: mahogany pedestal desk, green leather
//     top, flat brass drawer plates, a globe on a brass stand, a brass orrery (round balls on short arms), stacked books, an inkwell; NO pipe,
//     NO tobacco, NO decanter / bottles), a leather ARMCHAIR (back right), THE WALL CLOCK (CLOCK_C: a round numberless face on a short wooden
//     backboard (bottom ~1.78: kept above his head in C3study), a brass pendulum swinging by roomAt.pendulum), THE SLIDING BOOK (BOOK_GAG_C; roomAt.book: slides out of its shelf (556-562)
//     then tips + drops to the floor (= the TOP of the frame after THE ROLL), landing softly, far from him), a potted FERN (front left), a
//     framed LANDSCAPE (back wall, x -0.6; never a portrait).
//   OVERLAYS (ov_lens.tsx): THE LENS WIPE. No other overlay.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, PARK, EYE, STUDY, Place, UD_PAL, BEAN_L, TUFT_R, SEAT_ROWS, SEAT_H, SCI_DESK_C, CLOCK_C, BOOK_GAG_C, ST_BACK_Z, roomAt, hash2 } from "./story";
import { uprightMatrix } from "./body";
import { Batch, tmat, cylY, cylZ, cylX, sph, torusZ, rod3 } from "./body_mat";
import { rbox } from "./body_kit";
import { clockFaceTex, globeTex, landscapeTex } from "./body_udtex";
import { inWatermark, inWatermarkStudy } from "./sets_layout";

export const TUFT_TOP = 0.014;
const _tm = new THREE.Matrix4(), _ts = new THREE.Matrix4();
const tsm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const lathe = (pts: [number, number][], seg = 32) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
const daisy = (B: Batch, x: number, y: number, z: number, s: number) => {
  for (let i = 0; i < 7; i++) B.add(sph(0.016 * s, 0, 0, 0, 1, 0.3, 0.6, 8).translate(0.02 * s, 0, 0).rotateY((i / 7) * Math.PI * 2).translate(x, y, z), UD_PAL.daisy, "paint");
  B.add(sph(0.011 * s, x, y + 0.004 * s, z, 1, 0.6, 1, 8), UD_PAL.daisyEye, "paint");
};
const PEND_Y = CLOCK_C[1] - 0.21, BOOK_T = 0.05, BOOK_H = 0.26, BOOK_D = 0.2;

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), eye: new THREE.Group(), study: new THREE.Group() };
  private tuft = new THREE.Group(); private pendulum = new THREE.Group(); private book = new THREE.Group();
  constructor() {
    const p = this.groups.park, e = this.groups.eye, s = this.groups.study;
    this.root.add(p, e, s); p.position.set(...PARK); e.position.set(...EYE); s.position.set(...STUDY);
    this.tuft.matrixAutoUpdate = false; this.root.add(this.tuft);
    this.buildTuft(this.tuft);
    this.buildLawn(p);
    this.buildSeats(e);
    this.buildDesk(s);
    this.buildRoom(s);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  // ======================= THE PARK =======================
  private buildTuft(g: THREE.Group) {
    const [bx, , bz] = BEAN_L, R = TUFT_R, T = TUFT_TOP, B = new Batch(0.55);   // (more self-glow: when the park is flipped its top faces world-down)
    B.add(lathe([[0, T - 0.17], [R * 0.45, T - 0.16], [R * 0.75, T - 0.13], [R * 0.93, T - 0.08], [R * 0.99, T - 0.04]]).translate(bx, 0, bz), UD_PAL.tuftRoot, "matte");
    B.add(lathe([[R * 0.99, T - 0.04], [R, T - 0.018], [R * 0.92, T - 0.004], [R * 0.6, T], [0, T]]).translate(bx, 0, bz), UD_PAL.tuft, "matte");
    // the grassy rim: little round blobs
    for (let i = 0; i < 34; i++) { const a = (i / 34) * Math.PI * 2, r = R * (0.97 + 0.03 * hash2(i, 1)); B.add(sph(0.032 + 0.01 * hash2(i, 2), bx + Math.cos(a) * r, T - 0.02, bz + Math.sin(a) * r, 1, 0.75, 1, 8), i % 3 ? UD_PAL.tuftDk : UD_PAL.grassLit, "matte"); }
    // daisies + a clover on top (clear of his soles: near the rim)
    for (const [a, rr] of [[0.6, 0.8], [2.0, 0.78], [3.6, 0.82], [5.0, 0.76]]) daisy(B, bx + Math.cos(a) * R * rr, T + 0.006, bz + Math.sin(a) * R * rr, 1);
    for (let i = 0; i < 3; i++) { const a = 4.3 + (i / 3) * Math.PI * 2; B.add(sph(0.018, bx + Math.cos(4.3) * R * 0.7 + Math.cos(a) * 0.018, T + 0.004, bz + Math.sin(4.3) * R * 0.7 + Math.sin(a) * 0.018, 1, 0.3, 1, 8), UD_PAL.grassDk, "matte"); }
    // two tiny root curls under (short + round)
    for (const [x, z, ry] of [[0.12, 0.08, 0.4], [-0.1, -0.06, 2.2]]) B.add(new THREE.TorusGeometry(0.028, 0.008, 6, 12, Math.PI * 1.3).rotateY(ry).translate(bx + x, T - 0.175, bz + z), UD_PAL.tuftRoot, "matte");
    B.build(g, false);
  }
  private buildLawn(p: THREE.Group) {
    const B = new Batch(0.3), [bx, , bz] = BEAN_L, v = new THREE.Vector3();
    let n = 0;
    for (let i = 0; i < 60 && n < 22; i++) {
      const a = hash2(i, 11) * Math.PI * 2, r = 0.9 + 4.5 * hash2(i, 13), x = bx + Math.cos(a) * r, z = bz + Math.sin(a) * r;
      if (z > 1.2 && Math.abs(x) < 1.2) continue;                     // nothing between the lens and him
      if (inWatermark(v.set(PARK[0] + x, 0.03, PARK[2] + z), 0.12)) continue;
      daisy(B, x, 0.012, z, 1.6 + 0.6 * hash2(i, 17)); n++;
    }
    // a ladybird (red dome, black spots + head)
    const lx = bx - 1.05, lz = bz - 0.5;
    if (!inWatermark(v.set(PARK[0] + lx, 0.03, PARK[2] + lz), 0.1)) {
      B.add(sph(0.035, lx, 0.012, lz, 1, 0.6, 1.2, 12), "#e0303a", "gloss");
      B.add(sph(0.018, lx, 0.016, lz + 0.044, 1, 0.8, 1, 8), UD_PAL.ink, "paint");
      for (const [dx, dz] of [[0.016, -0.01], [-0.016, 0.012], [0.012, 0.022]]) B.add(sph(0.008, lx + dx, 0.032, lz + dz, 1, 0.5, 1, 6), UD_PAL.ink, "paint");
    }
    B.build(p, false);
  }

  // ======================= THE EYE CINEMA SEATS =======================
  private buildSeats(e: THREE.Group) {
    const B = new Batch(0.32);
    for (const z of SEAT_ROWS) for (const side of [-1, 1]) {
      const xs = [side * 0.75, side * 1.25];
      for (const x of xs) {
        B.add(rbox(0.38, 0.28, 0.36, 0.05).translate(x, 0.17, z - 0.02), UD_PAL.seatDk, "paint");                     // base
        B.add(rbox(0.44, 0.12, 0.44, 0.055).translate(x, 0.37, z - 0.04), UD_PAL.seat, "matte");                       // cushion
        B.add(rbox(0.46, 0.52, 0.12, 0.055).applyMatrix4(new THREE.Matrix4().makeRotationX(-0.1)).translate(x, 0.6, z + 0.2), UD_PAL.seat, "matte");
        B.add(rbox(0.48, 0.045, 0.15, 0.02).applyMatrix4(new THREE.Matrix4().makeRotationX(-0.1)).translate(x, SEAT_H - 0.015, z + 0.225), UD_PAL.seatTrim, "paint");
        B.add(sph(0.045, x, 0.64, z + 0.272, 1, 0.62, 0.25, 12), UD_PAL.brass, "brass");                               // blank brass oval
      }
      // arms: outer, middle, inner (wood + brass caps) + end panels
      for (const ax of [side * 0.48, side * 1.0, side * 1.52]) {
        B.add(rbox(0.06, 0.07, 0.46, 0.025).translate(ax, 0.56, z), UD_PAL.wood, "gloss");
        B.add(sph(0.034, ax, 0.56, z - 0.23, 1, 1, 0.8, 10), UD_PAL.brass, "brass");
        if (ax !== side * 1.0) B.add(rbox(0.05, 0.54, 0.5, 0.02).translate(ax, 0.27, z), UD_PAL.seatDk, "paint");
      }
    }
    B.build(e);
  }

  // ======================= THE STUDY =======================
  private buildDesk(s: THREE.Group) {
    const [dx, , dz] = SCI_DESK_C, W = 1.3, D = 0.62, Hd = 0.78, B = new Batch(0.3);
    for (const sx of [-1, 1]) {                                                                          // two drawer pedestals
      B.add(rbox(0.42, Hd - 0.06, D, 0.03).translate(dx + sx * (W / 2 - 0.21), (Hd - 0.06) / 2, dz), UD_PAL.wood, "gloss");
      for (let i = 0; i < 3; i++) {
        const y = 0.13 + i * 0.21;
        B.add(rbox(0.36, 0.17, 0.02, 0.012).translate(dx + sx * (W / 2 - 0.21), y, dz + D / 2 + 0.006), UD_PAL.woodDk, "paint");
        B.add(rbox(0.1, 0.025, 0.012, 0.006).translate(dx + sx * (W / 2 - 0.21), y + 0.02, dz + D / 2 + 0.02), UD_PAL.brass, "brass");
      }
    }
    B.add(rbox(W - 0.84, 0.14, D - 0.04, 0.02).translate(dx, Hd - 0.13, dz), UD_PAL.wood, "gloss");          // the kneehole drawer
    B.add(rbox(W + 0.06, 0.05, D + 0.06, 0.02).translate(dx, Hd - 0.025, dz), UD_PAL.woodDk, "gloss");       // the top
    B.add(rbox(W - 0.1, 0.012, D - 0.12, 0.004).translate(dx, Hd + 0.004, dz), "#3a6a4a", "matte");         // green leather
    const top = Hd + 0.01;
    // the globe on its brass stand
    const gx = dx - 0.42, gz = dz - 0.05;
    // (fix B5) the globe + the orrery only where THE ROLL never sweeps them under the watermark badge
    const stW = (x: number, y: number, z: number, r: number) => !inWatermarkStudy(new THREE.Vector3(STUDY[0] + x, STUDY[1] + y, STUDY[2] + z), r);
    const globeOK = stW(gx, top + 0.25, gz, 0.22), orrOK = stW(dx + 0.42, top + 0.12, dz - 0.1, 0.22);
    if (globeOK) B.add(cylY(0.09, 0.03, gx, top + 0.015, gz, 24, 0.075), UD_PAL.brass, "brass");
    if (globeOK) B.add(cylY(0.022, 0.11, gx, top + 0.085, gz, 12), UD_PAL.brassDk, "brass");
    if (globeOK) B.add(new THREE.TorusGeometry(0.165, 0.01, 8, 40, Math.PI * 1.2).rotateZ(-Math.PI * 0.1).applyMatrix4(new THREE.Matrix4().makeRotationY(0.5)).translate(gx, top + 0.31, gz), UD_PAL.brass, "brass");
    // the orrery: a brass base, a round sun, three planets on short arms
    const ox = dx + 0.42, oz = dz - 0.1, oy = top + 0.16;
    if (orrOK) B.add(cylY(0.08, 0.035, ox, top + 0.018, oz, 24, 0.07), UD_PAL.brassDk, "brass");
    if (orrOK) B.add(cylY(0.015, 0.11, ox, top + 0.09, oz, 10), UD_PAL.brass, "brass");
    if (orrOK) B.add(sph(0.05, ox, oy, oz, 1, 1, 1, 16), "#ffc840", "gloss");
    if (orrOK) for (const [r, a, c, pr] of [[0.1, 0.6, "#5aa0c8", 0.022], [0.15, 2.4, "#e86a4a", 0.026], [0.19, 4.4, "#9ac860", 0.02]] as [number, number, string, number][]) {
      const px = ox + Math.cos(a) * r, pz = oz + Math.sin(a) * r;
      B.add(rod3([ox, oy - 0.02, oz], [px, oy - 0.02, pz], 0.006, 6), UD_PAL.brass, "brass");
      B.add(sph(pr, px, oy - 0.02, pz, 1, 1, 1, 12), c, "gloss");
    }
    // stacked books + an inkwell
    const cols = [UD_PAL.book, UD_PAL.bookB, UD_PAL.bookC];
    cols.forEach((c, i) => B.add(rbox(0.3 - i * 0.03, 0.055, 0.22 - i * 0.015, 0.01).applyMatrix4(new THREE.Matrix4().makeRotationY(0.15 * (i - 1))).translate(dx + 0.02, top + 0.028 + i * 0.056, dz + 0.04), c, "paint"));
    B.add(rbox(0.07, 0.06, 0.07, 0.015).translate(dx - 0.15, top + 0.03, dz + 0.16), "#2a2a3e", "gloss");
    B.add(sph(0.03, dx - 0.15, top + 0.065, dz + 0.16, 1, 0.5, 1, 12), UD_PAL.brass, "brass");
    B.build(s);
    if (globeOK) {
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 20), tmat(globeTex(), "gloss", 0.3));
      globe.position.set(gx, top + 0.31, gz); globe.rotation.set(0, 0.8, 0.4); s.add(globe);
    } else void globeTex;
  }
  private buildRoom(s: THREE.Group) {
    const B = new Batch(0.3);
    // THE ARMCHAIR (oxblood leather, rolled arms, ball feet), back right
    const ag = new THREE.Group(); ag.position.set(2.25, 0, -2.0); ag.rotation.y = -0.55; s.add(ag);
    const A = new Batch(0.3), lea = "#7a2a2a", leaDk = "#5a1a1e";
    A.add(rbox(0.7, 0.2, 0.62, 0.06).translate(0, 0.3, 0.02), lea, "gloss");
    A.add(rbox(0.74, 0.22, 0.66, 0.05).translate(0, 0.14, 0), leaDk, "gloss");
    A.add(rbox(0.72, 0.72, 0.18, 0.08).translate(0, 0.62, -0.26), lea, "gloss");
    for (const sx of [-1, 1]) { A.add(rbox(0.14, 0.32, 0.62, 0.05).translate(sx * 0.36, 0.36, 0.01), lea, "gloss"); A.add(cylZ(0.085, 0.64, sx * 0.37, 0.53, 0.01, 18), lea, "gloss"); }
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) A.add(sph(0.035, x * 0.32, 0.03, z * 0.27, 1, 1, 1, 10), UD_PAL.woodDk, "paint");
    A.build(ag);
    // THE WALL CLOCK: a wooden backboard, a brass bezel + numberless face, a pendulum (pivot below the face)
    const [kx, ky, kz] = CLOCK_C;
    B.add(rbox(0.5, 0.72, 0.05, 0.03).translate(kx, ky - 0.11, kz - 0.025), UD_PAL.wood, "gloss");
    B.add(rbox(0.36, 0.3, 0.02, 0.02).translate(kx, ky - 0.28, kz + 0.002), UD_PAL.woodDk, "paint");
    B.add(torusZ(0.2, 0.026, kx, ky, kz + 0.03, 40, 10), UD_PAL.brass, "brass");
    B.add(sph(0.03, kx, ky + 0.25, kz, 1, 1, 0.6, 10), UD_PAL.brass, "brass");
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.19, 40), tmat(clockFaceTex(), "paint", 0.3)); face.position.set(kx, ky, kz + 0.025); s.add(face);
    this.pendulum.position.set(kx, PEND_Y, kz + 0.03); s.add(this.pendulum);
    const P = new Batch(0.3);
    P.add(cylY(0.008, 0.17, 0, -0.085, 0, 8), UD_PAL.brassDk, "brass");
    P.add(cylZ(0.045, 0.016, 0, -0.2, 0, 24), UD_PAL.brass, "brass");
    P.build(this.pendulum, false);
    // THE FRAMED LANDSCAPE (back wall)
    const lx = -0.6, ly = 1.95, lz = ST_BACK_Z + 0.03;
    B.add(rbox(0.66, 0.52, 0.04, 0.015).translate(lx, ly, lz), UD_PAL.gold, "brass");
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.4), tmat(landscapeTex(), "paint", 0.3)); pic.position.set(lx, ly, lz + 0.022); s.add(pic);
    // THE POTTED FERN (front left): a terracotta pot + soft flat fronds
    const fx = -2.7, fz = -0.4;
    B.add(new THREE.LatheGeometry([[0, 0], [0.12, 0], [0.16, 0.28], [0.18, 0.3], [0.17, 0.33], [0, 0.33]].map(([r, y]) => new THREE.Vector2(r, y)), 24).translate(fx, 0, fz), "#c8643a", "paint");
    B.add(cylY(0.15, 0.01, fx, 0.32, fz, 20), "#4a2e1e", "matte");
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + 0.3, tilt = 0.6 + 0.35 * hash2(i, 3), L = 0.24 + 0.06 * hash2(i, 5);
      const g = new THREE.SphereGeometry(1, 12, 8); g.scale(0.07, 0.015, L); g.translate(0, 0, L * 0.85);
      g.applyMatrix4(new THREE.Matrix4().makeRotationX(-tilt)); g.applyMatrix4(new THREE.Matrix4().makeRotationY(a)); g.translate(fx, 0.34, fz);
      B.add(g, i % 2 ? "#3e8a3a" : "#5aa848", "matte");
    }
    B.build(s);
    // THE SLIDING BOOK (red, gold bands)
    this.book.position.set(...BOOK_GAG_C); s.add(this.book);
    const K = new Batch(0.3);
    K.add(rbox(BOOK_T, BOOK_H, BOOK_D, 0.008), UD_PAL.book, "paint");
    for (const y of [-0.09, 0.09]) K.add(rbox(BOOK_T + 0.004, 0.018, 0.01, 0.003).translate(0, y, BOOK_D / 2), UD_PAL.gold, "brass");
    K.build(this.book, false);
    void cylX;
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    this.tuft.visible = place === "park";
    if (place === "park") {
      uprightMatrix(id, t, PARK, this.tuft.matrix);
      // (fix B3) THE ROLL BACK: the upright tuft would swing through the rolling lawn, so it shrinks away about its top centre while the
      // lawn sweeps past (652-658) and sprouts back under his soles (660-668), full again long before the loop seam
      const f = t * 30, ts = id === 4 ? 1 - tsm((f - 651) / 5) + tsm((f - 660) / 8) : 1;
      if (ts < 0.999) {
        const [bx, , bz] = BEAN_L, sc = Math.max(0.001, Math.min(1, ts));
        this.tuft.matrix.multiply(_tm.makeTranslation(bx, TUFT_TOP, bz)).multiply(_ts.makeScale(sc, sc, sc)).multiply(_tm.makeTranslation(-bx, -TUFT_TOP, -bz));
      }
      this.tuft.visible = ts > 0.01;
      this.tuft.matrixWorldNeedsUpdate = true;
    }
    if (place === "study") {
      const R = roomAt(id, t);
      this.pendulum.rotation.z = R.pendulum;
      // THE BOOK: slides out (u < 0.35), then tips sideways + drops to the floor, landing flat (soft: eased by roomAt)
      const u = R.book, [bx, by, bz] = BOOK_GAG_C;
      if (u < 0.35) { this.book.position.set(bx, by, bz + 0.24 * (u / 0.35)); this.book.rotation.set(0, 0, 0); }
      else {
        const q = (u - 0.35) / 0.65, yl = BOOK_T / 2 + 0.012;
        this.book.position.set(bx + 0.12 * q, by + (yl - by) * q * q, bz + 0.24 + 0.3 * q);
        this.book.rotation.set(0, 0.3 * q, (Math.PI / 2) * Math.min(1, q * 1.3));
      }
    }
  }
}
