// OWNER: lead (sets). THE GARDEN PARTY (PARTY): a castle park at golden evening. A mown lawn in squares, wide clipped hedges, rose arches with flat tops, strings of square paper lanterns, clipped cube trees, long buffet tables, a wide pale castle with
// broad flat wings far away, THE CAKE (cr_cake.ts). The pools of light live in cr_mat.ts / cr_light.ts.
import * as THREE from "three";
import { Bat, TRS } from "./cr_bat";
import { cleanMat, landMat } from "./cr_mat";
import { rbox, sph, Dyn } from "./cr_pkit";
import { ramp, mixH, CloudCards } from "./cr_skit";
import { wuv, leafMat, lawnMat, squaresMat, Lanterns } from "./cr_geo";
import { NOINK } from "../bridge/ink";
import { TABLE, OWL_TREE, hash2, cycSin, stareAt, CR_PAL as P, hookSide, HEDGE, MIRROR, loopT, poseAt, FPS } from "./story";
import { Cake } from "./cr_cake";
import { Pen } from "../bridge/toon";
import { drawHead } from "./cr_head";
import { plainHead } from "./cr_things";
import { local, HEAD_K, B_A } from "./cr_kit";
/** a rose: five soft lobes round a heart */
const rose = (b: Bat, x: number, y: number, z: number, s: number, c: string, i: number) => { const L = cleanMat(); b.add(sph(s, 0, 0, 0, 1, 0.92, 0.8, 12), L, TRS(x, y, z), c); for (let k = 0; k < 4; k++) { const a = k * 1.57 + i; b.add(sph(s * 0.55, 0, 0, 0, 1, 1, 0.6, 8), L, TRS(x + Math.cos(a) * s * 0.55, y + Math.sin(a) * s * 0.55, z + s * 0.45), mixH(c, "#ffffff", 0.16)); } b.add(sph(s * 0.36, 0, 0, 0, 1, 1, 0.6, 8), L, TRS(x, y, z + s * 0.72), mixH(c, "#7a0a3a", 0.3)); };
export class Party {
  root = new THREE.Group(); cake = new Cake(); private lan: Lanterns; private clouds: CloudCards; private castle: THREE.MeshBasicMaterial; private front = new THREE.Group(); private mir: Dyn; private sky: THREE.Color = new THREE.Color("#ffffff");
  constructor() {
    const R = this.root, L = cleanMat(), N = landMat(), b = new Bat(), t = new Bat(), far = new Bat(), n = new Bat(); R.add(this.cake.root);
    const lawn = new THREE.PlaneGeometry(160, 90); { const uv = lawn.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 160 / 3.2, uv.getY(i) * 90 / 3.2); } t.add(lawn, lawnMat(), TRS(0, 0, -30, 0, -Math.PI / 2));
    // THE HEDGES: broad walls of clipped green with a lighter cap, a wide way in the middle
    const hedge = (x: number, z: number, w: number, h: number, d: number, tone: 0 | 1 = 0, ry = 0, q = t) => { q.add(wuv(rbox(w, h, d, 0.07, 3), 0.62), leafMat(tone), TRS(x, h / 2, z, ry)); };
    hedge(-4.3, -4.6, 4.6, 1.5, 0.9); hedge(-9.6, -4.9, 5, 2.0, 1.1, 1); hedge(6.6, -5.4, 7.2, 1.7, 0.9); hedge(-7, -9.5, 9, 2.3, 1.2, 1); hedge(8, -9.5, 9.5, 2.3, 1.2, 1); hedge(-3.1, -13.5, 3.4, 1.9, 1.2); hedge(3.4, -13.5, 3.4, 1.9, 1.2); hedge(-14, -17, 16, 3, 1.6, 1); hedge(14, -17, 16, 3, 1.6, 1);
    // clipped cube trees in square tubs
    const cube = (x: number, z: number, s: number, tone: 0 | 1 = 0) => { b.rbox(L, 0.72 * s, 0.4 * s, 0.72 * s, 0.03, TRS(x, 0.2 * s, z), "#ff7a4a", 3); b.rbox(L, 0.8 * s, 0.08 * s, 0.8 * s, 0.02, TRS(x, 0.42 * s, z), "#ffa35e", 3); t.add(wuv(rbox(1.0 * s, 0.84 * s, 1.0 * s, 0.09, 3), 0.8), leafMat(tone), TRS(x, 0.88 * s, z)); t.add(wuv(rbox(0.76 * s, 0.72 * s, 0.76 * s, 0.08, 3), 0.8), leafMat(tone), TRS(x, 1.66 * s, z)); };
    cube(OWL_TREE[0], OWL_TREE[2], OWL_TREE[1] / 2.02); cube(-3.2, -3.1, 0.82, 1); cube(5.6, -3.6, 1.05); cube(-2.2, -9, 1.2, 1); cube(1.6, -9.4, 1.2, 1); cube(-5.2, -7.4, 1.25);
    // ROSE ARCHES: flat-topped green portals full of roses
    const arch = (x: number, z: number, w: number, h: number, sd: number) => { for (const s of [-1, 1]) t.add(wuv(rbox(0.34, h, 0.4, 0.07, 3), 0.8), leafMat(1), TRS(x + (s * w) / 2, h / 2, z)); t.add(wuv(rbox(w + 0.6, 0.42, 0.46, 0.08, 3), 0.8), leafMat(1), TRS(x, h, z)); const C = ["#ff4f86", "#ff8ab0", "#ffd23c", "#ff6a4a"]; for (let i = 0; i < 44; i++) { const u = hash2(i, sd), k = i % 3; const [px, py] = k === 0 ? [x + (u - 0.5) * (w + 0.55), h + 0.2 * (hash2(i, sd + 1) - 0.3)] : [x + ((k === 1 ? -1 : 1) * w) / 2 + 0.24 * (hash2(i, sd + 2) - 0.5), 0.25 + (h - 0.2) * u]; rose(b, px, py, z + 0.22 + 0.03 * hash2(i, 5), 0.055 + 0.035 * hash2(i, sd + 3), C[i % 4], i); } };
    arch(-0.55, -5.0, 2.1, 2.3, 3); arch(0.1, -12.2, 2.6, 2.7, 8);
    // THE CASTLE: broad pale blocks, flat roofs, square windows with the lights on
    const cw = "#ffe0bc", cs = "#f2b69c", rf = "#b05a92", D = -56, wing = (x: number, w: number, h: number, z = D) => { far.add(ramp(new THREE.BoxGeometry(w, h, 7), TRS(x, h / 2 + 1.0, z), cs, cw), L); far.box(L, x - w / 2 - 0.4, h + 0.9, z - 3.5, x + w / 2 + 0.4, h + 1.6, z + 3.9, rf); far.box(L, x - w / 2 - 0.15, h * 0.52 + 1, z + 3.4, x + w / 2 + 0.15, h * 0.52 + 1.22, z + 3.62, "#ffcf9c"); const m = Math.floor(w / 1.9); for (let i = 0; i < m; i++) for (const y of [0.26, 0.76]) { const X = x + (i - (m - 1) / 2) * 1.9; far.box(L, X - 0.62, 1 + h * y - 0.62, z + 3.45, X + 0.62, 1 + h * y + 0.62, z + 3.6, "#c4688a"); n.box(this.castle, X - 0.46, 1 + h * y - 0.46, z + 3.62, X + 0.46, 1 + h * y + 0.46, z + 3.66); } };
    this.castle = new THREE.MeshBasicMaterial({ color: "#ffd66a", fog: false }); wing(0, 15, 6.6, D - 1); wing(-14, 13, 5.0); wing(14, 13, 5.0); wing(-26, 11, 6.0, D + 1); wing(26, 11, 6.0, D + 1); for (const x of [-5.4, 0, 5.4]) far.box(L, x - 1.3, 8.1, D - 2, x + 1.3, 9.0, D + 2, "#c4709c");
    // far woods: long rounded banks
    for (let i = 0; i < 15; i++) { const x = -63 + i * 9 + 4 * hash2(i, 1); far.add(ramp(sph(1, 0, 0, 0, 1, 1, 1, 18), TRS(x, 1.2, -66 - 5 * hash2(i, 2), 0, 0, 0, [8 + 3 * hash2(i, 3), 4 + 2.4 * hash2(i, 4), 4]), "#5a6a9a", "#8ab87a"), L); }
    // THE LONG BUFFET TABLE in front (one clean edge; its cloth is the calm strip under the words)
    const T = TABLE, W = T.x1 - T.x0, cx = (T.x0 + T.x1) / 2, cz = (T.z0 + T.z1) / 2; b.add(ramp(rbox(W, T.top - 0.02, T.z1 - T.z0, 0.03, 3), TRS(cx, (T.top - 0.02) / 2, cz), "#1a2a8c", "#3548c4"), L); b.rbox(L, W + 0.05, 0.05, T.z1 - T.z0 + 0.06, 0.02, TRS(cx, T.top - 0.025, cz), "#4a62e0", 3); b.box(L, T.x0, T.top - 0.17, T.z1 + 0.002, T.x1, T.top - 0.11, T.z1 + 0.014, P.lemon); b.box(L, T.x1, T.top - 0.17, T.z0, T.x1 + 0.012, T.top - 0.11, T.z1, P.lemon);
    // square trays of little square cakes (low and flat)
    const tray = (x: number, z: number, nx: number, nz: number, c: string[]) => { b.rbox(L, nx * 0.115 + 0.05, 0.022, nz * 0.115 + 0.05, 0.01, TRS(x, T.top + 0.012, z), "#ffe08a", 2); for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) { const q = c[(i + k) % c.length], X = x + (i - (nx - 1) / 2) * 0.115, Z = z + (k - (nz - 1) / 2) * 0.115; b.rbox(L, 0.088, 0.05, 0.088, 0.012, TRS(X, T.top + 0.048, Z), "#ffc04a", 2); b.rbox(L, 0.096, 0.028, 0.096, 0.012, TRS(X, T.top + 0.086, Z), q, 2); } }; tray(-0.98, 0.64, 4, 3, [P.rasp, P.turq]); tray(-1.72, 0.62, 5, 3, [P.lemon, P.rasp]); tray(-2.6, 0.64, 4, 3, [P.turq, P.lemon]); tray(-3.4, 0.62, 5, 3, [P.rasp, P.lemon]);
    // a second table far behind with square presents
    b.add(ramp(rbox(3.4, 0.74, 0.8, 0.03, 3), TRS(-3.3, 0.37, -3.75), "#0c6a80", "#19a8a8"), L); for (let i = 0; i < 6; i++) { const s = 0.24 + 0.16 * hash2(i, 3), x = -4.6 + i * 0.52; b.rbox(L, s, s * 0.9, s, 0.015, TRS(x, 0.74 + s * 0.45, -3.7), ["#ff6a8a", "#ffcf3a", "#8a5ae0", "#ff8a3a", "#3ac0e0", "#ff5a96"][i], 2); b.rbox(L, s * 0.24, s * 0.92, s * 1.02, 0.01, TRS(x, 0.74 + s * 0.45, -3.7), i % 2 ? "#ffffff" : "#ffe9a0", 2); }
    void squaresMat; void N; b.build(R, true); t.build(R, true); far.build(R, false); n.build(R, false, NOINK);
    this.lan = new Lanterns(R, [[[-7, 3.0, -4.3], [1.2, 2.9, -3.9], 0.42, 10], [[-6, 3.6, -8], [7, 3.5, -8.2], 0.6, 13], [[1.6, 3.4, -4.4], [8, 3.0, -4.4], 0.4, 8]], 0.24);
    this.clouds = new CloudCards(R, "crGold", [[-17, 13, 22], [12, 19, 26], [30, 9, 20], [-36, 20, 24]], 200, 0, "#fff6d8", "#ffd0a0", "#f49aa0", "#b478c0", -0.5);
    // THE HEDGE IN FRONT of the truth (637 - 677) + the lady's square mirror on it
    const h = new Bat(), a = HEDGE.yaw; h.add(wuv(rbox(6, HEDGE.top, HEDGE.d, 0.05, 3), 0.62), leafMat(0), TRS(HEDGE.x, HEDGE.top / 2, HEDGE.z, a)); h.build(this.front, true); const m = new THREE.Group(), mb = new Bat(); mb.rbox(L, 0.4, 0.4, 0.05, 0.03, TRS(0, 0.215, 0), "#ffb52e", 4); mb.rbox(L, 0.3, 0.05, 0.16, 0.02, TRS(0, 0.022, 0), "#e8246c", 3); for (const x of [-1, 1]) for (const y of [-1, 1]) mb.rbox(L, 0.08, 0.08, 0.03, 0.012, TRS(x * 0.17, 0.215 + y * 0.17, 0.03), "#e8246c", 2); mb.build(m, true); this.mir = new Dyn(384, 384); const mc = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.32), new THREE.MeshBasicMaterial({ map: this.mir.tex, fog: false })); mc.position.set(0, 0.215, 0.031); mc.layers.set(NOINK); m.add(mc); m.position.set(...MIRROR); m.rotation.y = a - 0.32; m.name = "mirror"; this.front.add(m); R.add(this.front);
  }
  update(id: number, f: number) {
    const k = stareAt(f); this.cake.update(id, f); this.lan.update(2 * Math.PI * loopT(f) * 8, 1 - 0.75 * k); this.sky.set("#ffffff").lerp(new THREE.Color("#7a5ab8"), k); this.clouds.update(4 * loopT(f), this.sky, 0.95 * (1 - 0.55 * k)); this.castle.color.set("#ffd66a").lerp(new THREE.Color("#8a5a9a"), k * 0.8); void cycSin;
    const fr = !hookSide(f) && f >= 637 && f < 677; this.front.visible = fr; if (fr) { const mi = this.front.getObjectByName("mirror")!; mi.visible = f < 657; if (f < 657) { const o = poseAt("g2", f / FPS), wk = f > 646 ? 1 : 0; this.mir.set("m" + f, (g) => { const q = g.createLinearGradient(0, 0, 384, 384); q.addColorStop(0, "#bff4ff"); q.addColorStop(1, "#6fc4f0"); g.fillStyle = q; g.fillRect(0, 0, 384, 384); g.fillStyle = "rgba(255,255,255,0.4)"; g.beginPath(); g.moveTo(40, 0); g.lineTo(130, 0); g.lineTo(0, 170); g.lineTo(0, 60); g.fill(); const p = new Pen(g); local(p, 196, 236, 0, () => drawHead(p, plainHead("g2", { mouth: "half", mk: 1, yaw: -0.28, look: [-0.5, 0.1], brow: 12, worry: 0, eyeK: 0.2, lidL: 0.3, lidR: wk ? 1 : 0.3, tilt: -o.tilt, blush: 1.4 }), [0, 0]), 112 / (B_A * HEAD_K)); }); } }
  }
}
