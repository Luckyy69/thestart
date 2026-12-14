// OWNER: agent b (interior / props + overlays). The PROPS of "Contagious Itch", pure functions of (id, t).
//   THE PARK (1, 2, 4; loop-safe: still, or cyc()-phased): a green steel LITTER BIN left of bench A (out of BEAN's FOLLOW zone), a plain paper
//     COFFEE CUP (no logo) on bench B's seat to the stranger's left, FALLEN LEAVES (flat painted cards) on the path, two ROUND CUTE PIGEONS
//     pecking on the path by bench B (ground level, never between the lens and a face), a FLOWER BED (round blooms) left
//     of the bin, a hanging FLOWER BASKET on the near lamp post, a stone DRINKING FOUNTAIN far off.
//   ITCH HQ (3): a MUG on the console's right end (round steam puffs), a STOOL, a COAT STAND with the detective's spare HAT (right side),
//     an olive FILING CABINET (right of the switchboard) with a tiny round-leaf POTTED PLANT, a CABLE REEL (by the stool), a FRAMED painted picture (no
//     text). Nothing between the lens and a face, the monitor, the "ITCH" board, the "SCRATCH!" plate or the BODY SCAN; the lamp's swing
//     path stays clear.
//   (sets_brain's spec also lists a coat stand / cabinet / picture: the lead keeps ONE set of them.)
//   OVERLAYS (ov_*.tsx): none (the brief plans none).
// Rules: nothing pops; no words; nothing in the watermark corner; nothing long + rounded near anyone.
import * as THREE from "three";
import {
  SHOTS, PARK, BRAIN, Place, IT_PAL, FPS, BENCH_B_C, BENCH_B_YAW, SEAT_Y, PARK_LAMPS, CONSOLE_C, CONSOLE_W, CONSOLE_TOP, BR_BACK_Z, cyc,
} from "./story";
import { Batch, cylY, sph, rod3, boxG } from "./body_mat";
import { rbox } from "./body_kit";
import { mk, lathe, put, fxCard, texMat, clampT } from "./body_itkit";
import { softGlowTex } from "./body_itart";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2;
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
/** a fallen plane-tree leaf (pointed lobes, warm autumn tint, ink edge + veins) on a transparent card */
const leafTex = (k: number) => clampT(ctex(`itp_leaf_${k % 4}`, 128, 128, (g) => {
  const cols = ["#e8a23a", "#d8742a", "#c8a03a", "#b8582a"], c = cols[k % 4];
  g.translate(64, 70); g.beginPath();
  for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.62, r = i % 5 === 0 ? 30 : 50; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); g.lineTo(Math.cos(a + 0.31) * 30, Math.sin(a + 0.31) * 30); }
  g.lineTo(0, 22); g.closePath(); g.fillStyle = c; g.fill(); g.lineWidth = 5; g.strokeStyle = "#5a3220"; g.lineJoin = "round"; g.stroke();
  g.beginPath(); g.moveTo(0, 22); g.lineTo(0, -40); g.moveTo(0, 0); g.lineTo(-26, -24); g.moveTo(0, 0); g.lineTo(26, -24); g.lineWidth = 3; g.stroke();
}));
/** a tiny painted picture for the HQ frame: a warm hill + a sun (no text) */
const pictureTex = () => clampT(ctex("itp_picture", 256, 320, (g) => {
  const sk = g.createLinearGradient(0, 0, 0, 320); sk.addColorStop(0, "#ffd9a8"); sk.addColorStop(1, "#ffb8a0"); g.fillStyle = sk; g.fillRect(0, 0, 256, 320);
  g.beginPath(); g.arc(170, 120, 34, 0, TAU); g.fillStyle = "#fff0b0"; g.fill();
  g.beginPath(); g.moveTo(0, 230); g.quadraticCurveTo(110, 150, 256, 220); g.lineTo(256, 320); g.lineTo(0, 320); g.closePath(); g.fillStyle = "#7cc04a"; g.fill(); g.lineWidth = 5; g.strokeStyle = "#241726"; g.stroke();
  g.beginPath(); g.moveTo(0, 280); g.quadraticCurveTo(150, 230, 256, 270); g.lineTo(256, 320); g.lineTo(0, 320); g.closePath(); g.fillStyle = "#4a9a4a"; g.fill(); g.stroke();
}));

/** a ROUND CUTE PIGEON (group origin = its feet on the ground, facing +z): a plump grey-lilac ball, a green-purple neck sheen, a small head
 *  with white eyes + black pupils, a tiny orange beak, pink feet. The head group pecks (loop-safe). */
class Pigeon {
  root = new THREE.Group(); head = new THREE.Group();
  constructor(public ph: number) {
    const B = new Batch(0.16);
    B.add(sph(0.085, 0, 0.1, 0, 1, 0.9, 1.25, 20), "#9a98b0", "paint");                     // the body
    B.add(sph(0.06, 0, 0.12, -0.07, 0.9, 0.8, 1.2, 16), "#7a7896", "paint");                 // the folded wings / tail
    for (const s of [-1, 1]) B.add(sph(0.05, s * 0.06, 0.11, -0.01, 0.5, 0.8, 1.3, 14), "#8a88a6", "paint");
    for (const s of [-1, 1]) { B.add(cylY(0.007, 0.05, s * 0.03, 0.025, 0.01, 6), "#e88a8a", "matte"); B.add(sph(0.016, s * 0.03, 0.006, 0.025, 1, 0.4, 1.4, 8), "#e88a8a", "matte"); }
    B.build(this.root);
    this.head.position.set(0, 0.16, 0.06); this.root.add(this.head);
    const H = new Batch(0.16);
    H.add(sph(0.05, 0, 0.0, 0, 1, 0.95, 1, 16), "#6a8a7a", "gloss");                           // the neck sheen
    H.add(sph(0.042, 0, 0.05, 0.02, 1, 1, 1, 16), "#a8a6bc", "paint");                         // the head
    for (const s of [-1, 1]) { H.add(sph(0.013, s * 0.03, 0.06, 0.04, 1, 1, 1, 10), "#fffaf0", "gloss"); H.add(sph(0.007, s * 0.036, 0.062, 0.048, 1, 1, 1, 8), "#140c12", "gloss"); }
    H.add(new THREE.ConeGeometry(0.011, 0.03, 10).rotateX(Math.PI / 2).translate(0, 0.045, 0.07), "#ff9a3a", "paint");
    H.build(this.head);
  }
  /** a loop-safe peck: two quick dips per base cycle */
  pose(f: number) {
    const u = cyc(f, 2) + this.ph, x = u - Math.floor(u), dip = x < 0.18 ? Math.sin((x / 0.18) * Math.PI) : 0;
    this.head.rotation.x = 0.9 * dip; this.head.position.z = 0.06 + 0.03 * dip; this.root.rotation.z = 0.04 * Math.sin(TAU * (x + 0.3));
  }
}

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), brain: new THREE.Group() };
  private pigeons: Pigeon[] = []; private steam: THREE.Mesh[] = [];
  constructor() {
    const p = this.groups.park, b = this.groups.brain;
    this.root.add(p, b); p.position.set(...PARK); b.position.set(...BRAIN);
    this.buildPark(p); this.buildHQ(b);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }

  private buildPark(p: THREE.Group) {
    const B = new Batch(0.14);
    // THE LITTER BIN (left of bench A): a round green steel bin with vertical ribs, a rolled rim, a dark liner, on a short foot
    const bx = -1.15, bz = -0.05;
    B.add(cylY(0.2, 0.66, bx, 0.39, bz, 28, 0.21), "#2e6a4a", "paint");
    for (let i = 0; i < 14; i++) { const a = (i / 14) * TAU; B.add(boxG(0.022, 0.6, 0.02, bx + Math.cos(a) * 0.21, 0.39, bz + Math.sin(a) * 0.21), "#24583c", "paint"); }
    B.add(put(new THREE.TorusGeometry(0.21, 0.018, 8, 36), bx, 0.72, bz, Math.PI / 2), "#1e4a32", "gloss");
    B.add(cylY(0.19, 0.01, bx, 0.705, bz, 28), "#1a1420", "rubber");
    B.add(cylY(0.12, 0.06, bx, 0.03, bz, 20), "#24583c", "paint");
    // THE COFFEE CUP on bench B's seat (to the stranger's left; plain, no logo): white cup, a kraft sleeve, a white lid
    const yaw = BENCH_B_YAW, lx = 0.5, lz = -0.2, cx = BENCH_B_C[0] + lx * Math.cos(yaw) + lz * Math.sin(yaw), cz = BENCH_B_C[2] - lx * Math.sin(yaw) + lz * Math.cos(yaw);
    B.add(cylY(0.032, 0.11, cx, SEAT_Y + 0.055, cz, 20, 0.042), "#fbf8f0", "paint");
    B.add(cylY(0.038, 0.045, cx, SEAT_Y + 0.06, cz, 20, 0.041), "#c8945a", "matte");
    B.add(cylY(0.044, 0.014, cx, SEAT_Y + 0.115, cz, 20, 0.042), "#f4f0e8", "gloss");
    // THE FLOWER BED (left of the bin): a low brick-edged oval of soil with round blooms + round leaves
    const fx0 = -2.5, fz0 = -0.6;
    B.add(put(new THREE.CylinderGeometry(1, 1, 0.14, 32).scale(0.62, 1, 0.34), fx0, 0.07, fz0), "#b8644a", "matte");
    B.add(put(new THREE.CylinderGeometry(1, 1, 0.02, 32).scale(0.58, 1, 0.3), fx0, 0.145, fz0), "#5a3a2a", "matte");
    const bloom = ["#ff5a7a", "#ffd23a", "#ff8a3a", "#c878e8", "#ffffff"];
    for (let i = 0; i < 26; i++) {
      const a = hs(i, 1) * TAU, r = Math.sqrt(hs(i, 2)), x = fx0 + Math.cos(a) * r * 0.52, z = fz0 + Math.sin(a) * r * 0.26, h = 0.2 + 0.12 * hs(i, 3);
      B.add(sph(0.05, x, 0.16 + h * 0.4, z, 1, 0.7, 1, 10), "#3e8a3a", "paint");
      B.add(sph(0.038, x, 0.16 + h, z, 1, 0.8, 1, 12), bloom[i % 5], "paint");
      B.add(sph(0.015, x, 0.16 + h + 0.02, z + 0.02, 1, 1, 1, 8), "#ffe27a", "paint");
    }
    // THE HANGING FLOWER BASKET on the near lamp post (a short bracket pointing away from bench A)
    const L0 = PARK_LAMPS[0], hy = 1.85, ex = L0[0] - 0.36;
    B.add(rod3([L0[0] - 0.04, hy + 0.12, L0[2]], [ex, hy + 0.12, L0[2]], 0.012), "#2a2a34", "gloss");
    B.add(rod3([L0[0] - 0.04, hy - 0.04, L0[2]], [ex + 0.08, hy + 0.12, L0[2]], 0.01), "#2a2a34", "gloss");
    for (const [dx, dz] of [[-0.09, 0], [0.09, 0], [0, 0.09], [0, -0.09]]) B.add(rod3([ex, hy + 0.12, L0[2]], [ex + dx, hy - 0.08, L0[2] + dz], 0.004, 4), "#2a2a34", "gloss");
    B.add(put(lathe([[0.02, -0.2], [0.1, -0.17], [0.13, -0.1], [0.13, -0.07]], 24), ex, hy, L0[2]), "#7a5236", "matte");
    for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; B.add(sph(0.045, ex + Math.cos(a) * 0.1, hy - 0.06 + 0.03 * hs(i, 5), L0[2] + Math.sin(a) * 0.1, 1, 0.8, 1, 10), i % 3 ? "#3e8a3a" : bloom[i % 5], "paint"); }
    // THE DRINKING FOUNTAIN (far off): a stone pedestal + a round bowl
    const ux = 4.6, uz = -3.6;
    B.add(cylY(0.13, 0.85, ux, 0.425, uz, 20, 0.16), "#c8c0b8", "matte");
    B.add(put(lathe([[0.04, 0], [0.2, 0.06], [0.24, 0.12], [0.22, 0.13]], 24), ux, 0.85, uz), "#d8d0c8", "matte");
    B.add(cylY(0.03, 0.06, ux, 0.98, uz, 10), "#a8acb4", "chrome");
    B.build(p);
    // FALLEN LEAVES (flat painted cards, NOINK: their ink is painted): on the path, clear of the lens + BEAN's sneakers
    for (let i = 0; i < 46; i++) {
      const x = -7.5 + hs(i, 11) * 11, z = 0.3 + hs(i, 12) * 1.5, s = 0.09 + 0.05 * hs(i, 13);
      if (Math.abs(x - 0.12) < 0.55 && z < 0.9) continue;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), new THREE.MeshLambertMaterial({ map: leafTex(i), transparent: true, alphaTest: 0.4 }));
      m.rotation.set(-Math.PI / 2, 0, hs(i, 15) * TAU); m.position.set(x, 0.028 + 0.004 * hs(i, 16), z); m.layers.set(NOINK); m.receiveShadow = true; p.add(m);
    }
    // THE PIGEONS (round + cute): two on the path by bench B (whole in C1bench, out of C1feel / C4meme)
    const spots: [number, number, number, number][] = [[1.0, 0.25, 0.3, 0], [1.55, -0.7, -0.8, 0.45]];
    for (const [x, z, ry, ph] of spots) { const pg = new Pigeon(ph); pg.root.position.set(x, 0.0, z); pg.root.rotation.y = ry; p.add(pg.root); this.pigeons.push(pg); }
  }

  private buildHQ(b: THREE.Group) {
    const B = new Batch(0.13);
    // THE MUG on the console's right end (a fat round mug, a loop handle) + round steam puffs (NOINK)
    const mx = CONSOLE_C[0] + CONSOLE_W / 2 - 0.09, mz = CONSOLE_C[2] + 0.1, my = CONSOLE_TOP;
    B.add(cylY(0.045, 0.1, mx, my + 0.05, mz, 20, 0.048), "#3ab0a0", "gloss");
    B.add(put(new THREE.TorusGeometry(0.03, 0.009, 8, 16), mx + 0.05, my + 0.055, mz), "#3ab0a0", "gloss");
    B.add(cylY(0.042, 0.004, mx, my + 0.096, mz, 20), "#5a3220", "matte");
    for (let i = 0; i < 3; i++) { const s = fxCard(0.07, 0.07, softGlowTex("steam", "255,255,255"), { order: 5 }); s.position.set(mx, my + 0.15, mz); b.add(s); this.steam.push(s); }
    // THE STOOL (right, by the board): a round red seat on three splayed legs + a foot ring
    const sx = 2.2, sz = -0.75;
    B.add(cylY(0.17, 0.05, sx, 0.52, sz, 24), "#e0403a", "gloss");
    for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + 0.4; B.add(rod3([sx + Math.cos(a) * 0.08, 0.5, sz + Math.sin(a) * 0.08], [sx + Math.cos(a) * 0.2, 0.0, sz + Math.sin(a) * 0.2], 0.016, 8), "#3a3f4a", "chrome"); }
    B.add(put(new THREE.TorusGeometry(0.13, 0.01, 6, 24), sx, 0.2, sz, Math.PI / 2), "#3a3f4a", "chrome");
    // THE COAT STAND (right side, between the stool + the cabinet: never behind the detective's head) + his spare brown HAT on a hook
    const cx = 2.36, cz = -1.08;
    B.add(cylY(0.02, 1.72, cx, 0.86, cz, 10), "#6a4a3a", "paint");
    for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; B.add(rod3([cx, 0.12, cz], [cx + Math.cos(a) * 0.26, 0.0, cz + Math.sin(a) * 0.26], 0.016, 8), "#6a4a3a", "paint"); }
    for (let i = 0; i < 4; i++) { const a = (i / 4) * TAU + 0.5; B.add(rod3([cx, 1.6, cz], [cx + Math.cos(a) * 0.12, 1.66, cz + Math.sin(a) * 0.12], 0.012, 6), "#8a6a2a", "brass"); B.add(sph(0.018, cx + Math.cos(a) * 0.12, 1.66, cz + Math.sin(a) * 0.12), "#8a6a2a", "brass"); }
    B.add(sph(0.03, cx, 1.74, cz), "#8a6a2a", "brass");
    B.add(cylY(0.17, 0.014, cx + 0.11, 1.68, cz + 0.06, 24), IT_PAL.detHat, "paint");                          // the hat's brim
    B.add(cylY(0.09, 0.11, cx + 0.11, 1.74, cz + 0.06, 20, 0.1), IT_PAL.detHat, "paint");
    B.add(cylY(0.101, 0.03, cx + 0.11, 1.71, cz + 0.06, 20), "#3a2420", "paint");
    // THE FILING CABINET (right of the switchboard): olive, three drawers with brass pulls + blank card slots, a round-leaf plant on top
    const fx = 2.3, fz = BR_BACK_Z + 0.27;
    B.add(put(rbox(0.44, 1.0, 0.5, 0.025), fx, 0.5, fz), "#6a7a4a", "paint");
    for (let i = 0; i < 3; i++) {
      const y = 0.18 + i * 0.31;
      B.add(put(rbox(0.38, 0.27, 0.02, 0.012), fx, y, fz + 0.255), "#7a8a5a", "paint");
      B.add(put(rbox(0.12, 0.022, 0.03, 0.01), fx, y + 0.02, fz + 0.27), IT_PAL.hqTrim, "brass");
      B.add(put(rbox(0.09, 0.045, 0.006, 0.003), fx, y + 0.085, fz + 0.268), "#fff4dc", "matte");
    }
    B.add(cylY(0.07, 0.11, fx, 1.055, fz, 18, 0.085), "#c8644a", "matte");
    for (let i = 0; i < 9; i++) { const a = (i / 9) * TAU; B.add(sph(0.05, fx + Math.cos(a) * 0.06, 1.15 + 0.06 * hs(i, 7), fz + Math.sin(a) * 0.06, 1, 0.7, 1, 10), i % 2 ? "#3e8a3a" : "#5aa84a", "paint"); }
    B.add(sph(0.06, fx, 1.2, fz, 1, 0.8, 1, 12), "#4a9a4a", "paint");
    // THE FRAMED PICTURE (back wall, right of the board, above the cabinet; no text)
    const px = 2.3, py = 1.75;
    B.add(put(rbox(0.36, 0.44, 0.04, 0.015), px, py, BR_BACK_Z + 0.03), IT_PAL.hqTrim, "brass");
    B.build(b);
    const pic = mk(new THREE.PlaneGeometry(0.29, 0.36), texMat(pictureTex(), 0.18), false); pic.position.set(px, py, BR_BACK_Z + 0.052); b.add(pic);
    // THE CABLE REEL (right side floor by the stool, low): a wooden drum with a coil of teal cable
    const reel = new Batch(0.13);
    for (const s of [-1, 1]) reel.add(put(new THREE.CylinderGeometry(0.2, 0.2, 0.025, 24), 0, 0, s * 0.11, Math.PI / 2), "#b8844a", "matte");
    reel.add(put(new THREE.CylinderGeometry(0.15, 0.15, 0.2, 24), 0, 0, 0, Math.PI / 2), IT_PAL.hqRug, "gloss");
    for (let i = 0; i < 5; i++) reel.add(put(new THREE.TorusGeometry(0.15, 0.012, 6, 28), 0, 0, -0.08 + i * 0.04), "#2a8a80", "gloss");
    const rg = new THREE.Group(); rg.position.set(1.95, 0.2, -0.5); rg.rotation.y = 0.5; reel.build(rg); b.add(rg);
  }

  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place, f = t * FPS;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "park") for (const pg of this.pigeons) pg.pose(f);
    if (place === "brain") {
      const bx = CONSOLE_C[0] + CONSOLE_W / 2 - 0.09, by = CONSOLE_TOP + 0.12, bz = CONSOLE_C[2] + 0.1;
      this.steam.forEach((s, i) => {
        const u = ((f / 40 + i / 3) % 1 + 1) % 1, m = s.material as THREE.MeshBasicMaterial;
        s.position.set(bx + 0.02 * Math.sin(u * 6 + i), by + 0.22 * u, bz); s.scale.setScalar(0.6 + 0.9 * u);
        m.transparent = true; m.opacity = 0.5 * Math.sin(Math.PI * u);
      });
    }
  }
}
