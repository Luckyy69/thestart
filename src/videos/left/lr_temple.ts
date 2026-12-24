// OWNER: lead (sets). THE TEMPLE: BEAN's stone parapet with the five tiles, the court with two square turquoise pools and the sloth's causeway, and across it ONE GIANT WALL: two giant square gates (gold on the viewer's left, green pudding on the right), the stone face over them.
// It turns round as a whole on its base over the seam of the film (story wallAt).
import * as THREE from "three";
import { Bat, TRS } from "./lr_bat";
import { landMat, cleanMat, texMat } from "./lr_mat";
import { rbox, canvasTex, sm } from "./lr_pkit";
import { ramp, mixH, CloudCards } from "./lr_skit";
import { NOINK } from "../bridge/ink";
import { blk, courses, clump, leaf } from "./lr_blk";
import { Pudding, gold, goldBack } from "./lr_riches";
import { COURT, WALLZ, GATE, WAY, PARA, gateAt, faceAt, tileAt, wallAt, liftAt, pudAt, hookSide, clockOf, FPS, shotAt } from "./story";
const HON: [string, string] = ["#c9793f", "#f2bf6c"], HOT: [string, string] = ["#e09a50", "#ffd98e"], DEEP: [string, string] = ["#a8586a", "#d88a5c"], TQ = "#28b8a8";
const D = 5.2;   // the depth of the giant wall
export class Temple {
  root = new THREE.Group(); private wall = new THREE.Group(); private doors: THREE.Group[] = []; private pud: Pudding; private face = new THREE.Group(); private brow: THREE.Group[] = []; private lids: THREE.Mesh[] = []; private pup: THREE.Mesh[] = [];
  private tiles: { m: THREE.Mesh; mat: THREE.MeshLambertMaterial }[] = []; private lift = new THREE.Group(); private clouds: CloudCards; private water: THREE.MeshBasicMaterial; private inside: THREE.Object3D[] = [];
  constructor() {
    const L = landMat(), C = cleanMat(), R = this.root;
    // ---------------- the giant wall (local: the court floor = 0, its front face = z 0)
    const W = this.wall, piv = new THREE.Group(); W.position.set(0, COURT, WALLZ - D / 2); piv.position.set(0, 0, D / 2); W.add(piv); R.add(W);
    const B = new Bat(), gx0 = GATE.x - GATE.w / 2, gx1 = GATE.x + GATE.w / 2, H = GATE.h;
    for (const s of [-1, 1]) {
      const X = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a]);
      courses(B, ...X(gx1, 7.1), 0, 5.0, -D, 0.35, 4, 1, HON, { gap: 0.05, r: 0.09, seed: 3 + s });
      blk(B, ...X(6.2, 8.4), 0, 3.4, -D + 0.6, 0.0, HON, 0.1); blk(B, ...X(8.0, 9.9), 0, 2.0, -D + 0.9, -0.2, HON, 0.1);
      // the frame of the gate: one wide turquoise band
      for (const [a, b, y0, y1] of [[gx0 - 0.02, gx0 + 0.18, 0, H], [gx1 - 0.18, gx1 + 0.02, 0, H], [gx0, gx1, H - 0.2, H + 0.02]] as number[][]) blk(B, ...X(a, b), y0, y1, -0.3, 0.42, [mixH(TQ, "#1a6a90", 0.4), TQ], 0.04);
      // shoulders and the two smaller tiers
      courses(B, ...X(1.98, 5.5), 5.5, 7.5, -D + 0.3, 0.1, 2, 2, [HON[0], HOT[1]], { gap: 0.05, r: 0.1, seed: 8 + s }); blk(B, ...X(3.4, 4.3), 6.05, 6.95, 0, 0.26, [mixH(TQ, "#1a6a90", 0.3), "#5ad8c0"], 0.06);
      // the chamber: walls, floor
      B.box(L, ...((q) => [q[0], 0, -3.6, q[1], H, -3.5] as const)(X(gx0 - 0.3, gx1 + 0.3)), s < 0 ? "#ffb52e" : "#1f8a6a"); B.box(L, ...((q) => [q[0], -0.02, -3.6, q[1], 0.05, 0.2] as const)(X(gx0, gx1)), "#e0a060");
      for (const x of [gx0 - 0.05, gx1 + 0.05]) B.box(L, s * x - 0.05, 0, -3.6, s * x + 0.05, H, -0.2, s < 0 ? "#f0962a" : "#1a7a66"); B.box(L, ...((q) => [q[0], H, -3.6, q[1], H + 0.1, -0.2] as const)(X(gx0, gx1)), s < 0 ? "#d8822a" : "#14685a");
    }
    courses(B, -gx0, gx0, 0, H, -D, 0.25, 3, 1, HON, { gap: 0.05, r: 0.09, seed: 12 });
    blk(B, -7.4, 7.4, H, 5.02, -D, 0.62, HOT, 0.1); blk(B, -7.0, 7.0, 5.0, 5.5, -D, 0.4, [HON[1], HOT[1]], 0.1);
    blk(B, -4.2, 4.2, 7.5, 8.9, -D + 0.6, -0.1, HOT, 0.12); blk(B, -2.9, 2.9, 8.9, 10.1, -D + 0.9, -0.4, HOT, 0.12); blk(B, -1.6, 1.6, 10.1, 11, -D + 1.2, -0.7, ["#ffc870", "#ffe4a0"], 0.12);
    // its back (it is seen while it turns): one plain wall of big blocks with one turquoise square
    courses(B, -7.1, 7.1, 0, 5.0, -D - 0.1, -3.7, 3, 4, DEEP, { gap: 0.05, r: 0.1, seed: 21 }); blk(B, -1.9, 1.9, 5.5, 7.7, -D - 0.05, -0.2, HOT, 0.1); blk(B, -1.2, 1.2, 1.4, 3.8, -D - 0.4, -D, ["#1a8a98", "#5ad8c0"], 0.1);
    B.build(piv, true);
    // the doors: one slab each with a big square relief (they shoot up into the lintel)
    for (const s of [-1, 1]) { const g = new THREE.Group(), b = new Bat(); blk(b, -GATE.w / 2 + 0.1, GATE.w / 2 - 0.1, -H, 0, -0.5, -0.12, ["#b8643e", "#e8a45a"], 0.06); blk(b, -1.35, 1.35, -3.65, -0.95, -0.2, 0.06, ["#1c8a96", "#3cc8b4"], 0.08); blk(b, -0.72, 0.72, -3.02, -1.58, 0, 0.2, ["#e8a45a", "#ffdc90"], 0.08); b.build(g, true); g.position.set(s * GATE.x, H, 0); piv.add(g); this.doors.push(g); }
    // the riches
    const gg = new THREE.Group(); gold(gg, GATE.w - 0.3, H); gg.position.set(-GATE.x, 0.03, -0.6); piv.add(gg); this.inside.push(gg, goldBack(piv, -GATE.x, H * 0.62, -3.45, GATE.w + 0.3, H + 0.6));
    const pg = new THREE.Group(); pg.position.set(GATE.x, 0.03, -1.75); piv.add(pg); this.inside.push(pg); const bw = new Bat(); blk(bw, -1.85, 1.85, 0, 0.45, -1.1, 1.3, ["#d88a4a", "#ffc878"], 0.08); blk(bw, -1.95, 1.95, 0.42, 1.12, -1.3, 1.5, ["#c23a72", "#ff6a9a"], 0.16); blk(bw, -2.0, 2.0, 1.05, 1.3, -1.35, 1.56, ["#ff8ab0", "#ffc0d0"], 0.1); bw.build(pg, true);
    this.pud = new Pudding(3.45, 2.75, 2.2); this.pud.mesh.position.set(0, 1.2, 0.08); pg.add(this.pud.mesh);
    // ---------------- the stone face
    const F = this.face; F.position.set(0, 6.55, 0.1); piv.add(F); const fb = new Bat(); blk(fb, -1.95, 1.95, -1.28, 1.26, -0.6, 0.85, ["#d08a4c", "#ffd488"], 0.2);
    for (const s of [-1, 1]) { blk(fb, s * 0.92 - 0.56, s * 0.92 + 0.56, -0.16, 0.6, 0.7, 0.93, ["#fff0d0", "#fffbe8"], 0.1, C); blk(fb, s * 1.42 - 0.34, s * 1.42 + 0.34, -0.82, -0.34, 0.6, 0.94, ["#ff9a7a", "#ffb48a"], 0.09, C); }
    blk(fb, -0.42, 0.42, -0.52, 0.2, 0.7, 1.16, ["#d88a50", "#ffd088"], 0.14); blk(fb, -0.95, 0.95, -0.98, -0.82, 0.82, 0.9, ["#6a2a3a", "#6a2a3a"], 0.05, C); blk(fb, -0.8, 0.8, -1.2, -1.03, 0.7, 1.0, ["#d88a50", "#eeb068"], 0.06); fb.build(F, true);
    for (const s of [-1, 1]) {
      const p = new Bat(); blk(p, -0.2, 0.2, -0.2, 0.2, -0.02, 0.06, ["#3a1a34", "#4a2440"], 0.05, C); p.box(C, -0.13, 0.03, 0.06, -0.02, 0.14, 0.075, "#ffffff"); const pg2 = new THREE.Group(); p.build(pg2); F.add(pg2); this.pup.push(pg2 as unknown as THREE.Mesh);
      const l = new Bat(); blk(l, -0.6, 0.6, -0.8, 0, -0.04, 0.12, ["#e8a860", "#f4bc70"], 0.06); const lg = new THREE.Group(); l.build(lg); lg.position.set(s * 0.92, 0.62, 0.95); F.add(lg); this.lids.push(lg as unknown as THREE.Mesh);
      const br = new Bat(); blk(br, -0.78, 0.78, -0.17, 0.19, -0.3, 0.36, ["#b8603c", "#e89a52"], 0.12); const bg = new THREE.Group(); br.build(bg, true); F.add(bg); this.brow.push(bg);
    }
    // ---------------- the court
    const G = new Bat(); G.box(L, -40, COURT - 0.5, -60, 40, COURT, 1, "#eab068"); for (let i = -3; i <= 3; i++) for (let j = 0; j < 6; j++) blk(G, i * 3 - 1.46, i * 3 + 1.46, COURT - 0.2, COURT + 0.05, -20 + j * 3 + 0.04, -17 + j * 3 - 0.04, ["#e0a05c", (i + j) % 2 ? "#f4c47c" : "#fad08a"], 0.05);
    blk(G, -6.4, 6.4, COURT, COURT + 0.3, -20.3, -18.4, HOT, 0.06); blk(G, -5.9, 5.9, COURT + 0.28, COURT + 0.58, -20.3, -19.1, HOT, 0.06);
    for (const s of [-1, 1]) for (const [x0, x1, z0, z1] of [[1.5, 1.8, -17.6, -12], [4.9, 5.2, -17.6, -12], [1.5, 5.2, -17.6, -17.3], [1.5, 5.2, -12.3, -12]] as number[][]) blk(G, s * x0, s * x1, COURT, COURT + 0.34, z0, z1, HOT, 0.05);
    // the causeway: a broad low wall right across the court, seen a hair from above
    courses(G, -8, 8, COURT, WAY.y - 0.16, WAY.z - 0.8, WAY.z + 0.3, 2, 7, DEEP, { gap: 0.04, r: 0.07, seed: 5 }); blk(G, -8.2, 8.2, WAY.y - 0.18, WAY.y, WAY.z - 0.9, WAY.z + 0.42, ["#d8925a", "#ffdc98"], 0.06); for (let i = -7; i <= 7; i++) blk(G, i * 0.98 + 0.5 - 0.3, i * 0.98 + 0.5 + 0.3, WAY.y - 0.86, WAY.y - 0.3, WAY.z + 0.2, WAY.z + 0.38, ["#1c8a96", "#3cc8b4"], 0.05);
    // far terraces and green hills behind
    for (const [x, z, w, h, c] of [[-14, -34, 9, 5.4, "#d8a868"], [-16, -34, 5, 7.2, "#e8bc78"], [15, -38, 10, 4.6, "#d8a868"], [17, -38, 6, 6.6, "#e8bc78"]] as [number, number, number, number, string][]) blk(G, x - w / 2, x + w / 2, COURT, COURT + h, z - 4, z, [mixH(c, "#a05a6a", 0.3), c], 0.12);
    G.build(R, true);
    this.water = new THREE.MeshBasicMaterial({ map: canvasTex("lrPool", 256, 256, (g) => { const q = g.createLinearGradient(0, 0, 0, 256); q.addColorStop(0, "#8af0dc"); q.addColorStop(0.35, "#2cc8c0"); q.addColorStop(1, "#1494ac"); g.fillStyle = q; g.fillRect(0, 0, 256, 256); g.fillStyle = "rgba(255,240,180,.5)"; g.fillRect(30, 40, 120, 14); g.fillRect(70, 92, 90, 10); }), fog: true });
    for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 5), this.water); w.rotation.x = -Math.PI / 2; w.position.set(s * 3.35, COURT + 0.22, -14.8); w.receiveShadow = true; w.layers.enable(NOINK); R.add(w); }
    // broad leaves: big clumps at both ends of the court, low corners at the terrace
    const Lf = new Bat(); for (const s of [-1, 1]) { clump(Lf, [s * 6.4, COURT + 0.6, -18.2], 2.6, 7, s * 20 - 60, s * 20 + 60, 40, 40 + s); clump(Lf, [s * 5.3, WAY.y - 0.4, WAY.z - 1.2], 1.7, 6, s * -30 - 50, s * -30 + 50, 46, 50 + s); clump(Lf, [s * 8.8, COURT + 2, -22], 3.6, 7, s * -10 - 70, s * -10 + 70, 48, 60 + s); clump(Lf, [s * 3.1, COURT + 0.9, -5.6], 1.5, 6, s * -20 - 60, s * -20 + 60, 40, 70 + s); }
    Lf.build(R, true);
    // ---------------- BEAN's terrace: the parapet with five square tiles in its top, big reliefs on its front
    const P = new Bat(); blk(P, -3, 3, 0.1, PARA.top - 0.1, PARA.z0 + 0.1, PARA.z1 - 0.06, ["#b0603c", "#e09a54"], 0.03); blk(P, -3.05, 3.05, PARA.top - 0.13, PARA.top, PARA.z0, PARA.z1, ["#d88e50", "#f8cc86"], 0.03);
    blk(P, -3, 3, PARA.top - 0.1, PARA.top + 0.006, 0.54, 0.98, ["#14607a", "#1a7a8c"], 0.004);
    for (let i = -3; i <= 3; i++) blk(P, i * 0.62 - 0.27, i * 0.62 + 0.27, 0.16, 0.66, PARA.z1 - 0.1, PARA.z1 - 0.01, i % 2 ? ["#1c8a96", "#3cc8b4"] : ["#c87446", "#f0b466"], 0.03);
    B.m.clear(); P.box(L, -3, -0.1, -1.4, -0.62, 0, 0.36, "#e8ac66"); P.box(L, 0.62, -0.1, -1.4, 3, 0, 0.36, "#e8ac66"); P.box(L, -0.62, -0.1, -1.4, 0.62, 0, -0.55, "#e8ac66");
    blk(P, -3, 3, COURT, -0.02, -1.5, -1.3, DEEP, 0.05); P.build(R, true);
    const Lc = new Bat(); for (const s of [-1, 1]) { clump(Lc, [s * 1.22, 0.8, -0.55], 0.5, 5, s * -40 - 45, s * -40 + 45, 34, 80 + s); clump(Lc, [s * 1.72, 0.82, -0.8], 0.66, 5, s * -30 - 50, s * -30 + 50, 44, 90 + s); } void leaf; Lc.build(R, true);
    const lb = new Bat(); blk(lb, -0.6, 0.6, -1.4, 0, -0.52, 0.31, ["#c86a4a", "#ffc878"], 0.05); blk(lb, -0.42, 0.42, -1.2, -0.3, 0.27, 0.33, ["#1c8a96", "#3cc8b4"], 0.03); lb.build(this.lift, true); R.add(this.lift);
    for (let i = 0; i < 5; i++) { const mat = new THREE.MeshLambertMaterial({ color: "#ffffff" }), m = new THREE.Mesh(rbox(0.14, 0.06, 0.3, 0.02), mat); m.position.set((i - 2) * 0.162, PARA.top, 0.76); m.receiveShadow = true; m.frustumCulled = false; R.add(m); this.tiles.push({ m, mat }); }
    this.clouds = new CloudCards(R, "lrT", [[-17, 25, 22], [16, 22, 20], [2, 33, 26], [-34, 18, 22], [34, 20, 22]], 380, 0, "#fff8e0", "#ffe4b8", "#ffb888", "#e88a80", -1); void sm; void ramp; void rbox; void TRS; void texMat;
  }
  update(id: number, f: number) {
    const o = gateAt(f), hk = hookSide(f), c = clockOf(f), spin = f >= 843, fa = faceAt(f), yaw = wallAt(f);
    this.wall.rotation.y = yaw; for (const d of this.doors) { d.scale.y = Math.max(0.05, 1 - 0.95 * Math.min(1.02, o)); d.visible = o < 1.2; } for (const q of this.inside) q.visible = o > 0.01;
    this.face.position.z = 0.1 + fa.out; for (const i of [0, 1]) { const s = i ? 1 : -1, b = fa.brow; this.brow[i].position.set(s * 0.98, 0.98 - 0.36 * b, 0.86 + 0.06 * b); this.brow[i].rotation.z = s * (0.2 * b - 0.04); this.lids[i].scale.y = Math.max(0.02, 0.3 + 0.75 * fa.lid - 0.15 * Math.max(0, 1 - b)); this.pup[i].position.set(s * 0.92 + 0.26 * fa.look[0], 0.2 - 0.2 * fa.look[1], 0.94); }
    if (o > 0.01) { const p = pudAt(f); this.pud.set(p.a * 0.55, p.ph, p.dent); }
    const l = liftAt(f); this.lift.position.y = l; this.lift.visible = true;
    this.tiles.forEach(({ m, mat }, i) => { const { k, red } = tileAt(i, f), u = Math.min(1, k); mat.color.set("#2aa49a").lerp(new THREE.Color("#ffd000"), Math.min(1, u * 3)).lerp(new THREE.Color("#ff3a4a"), red * u); mat.emissive.set("#000000").lerp(new THREE.Color("#a87400"), Math.min(1, u * 3)).lerp(new THREE.Color("#e01a34"), red * u * 0.9); m.position.y = PARA.top - 0.006 + 0.045 * k; });
    const s = shotAt(f).look === "sunset" && !hk; this.clouds.update((spin ? c : f) / FPS, new THREE.Color(s ? "#ffb8a0" : "#ffffff"), id === 4 ? 0.4 : s ? 0.85 : 0.95);
  }
}
