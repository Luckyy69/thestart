// OWNER: lead (sets). THE QUIETEST PLACE: a bowl of broad tea terraces round a still pond, low paper screens in square frames, the flat-topped mountain, mist; THE WARDEN's stone with the turning board; the board LOMBARD; the paper screen of the whale. Everything that moves reads story.ts.
import * as THREE from "three";
import { Bat, TRS } from "./so_bat";
import { cleanMat, glowMat, texMat } from "./so_mat";
import { blk, Rmp } from "./so_blk";
import { ramp } from "./so_skit";
import { canvasTex, Dyn } from "./so_pkit";
import { outline } from "./so_line";
import { sign } from "./so_geo";
import { Glows } from "./so_glow";
import { NOINK } from "../bridge/ink";
import { cloudCard, mistCard, setOp } from "./so_cloud";
import { TER, POND, WARD, SCREENS, onTer, terAt, screenAt, mountAt, mistAt, cloudAt, darkAt, lampsAt, signAt, titleAt, titleOn, camPlain, shotAt, smooth, BEAT, whip, V3, HEDGE, clamp01 } from "./story";

const grp = (p: THREE.Object3D, x = 0, y = 0, z = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); p.add(g); return g; };
/** a ring segment round the pond, open towards the lens: profile [r, y], bottom -> top colours */
const sweep = (B: Bat, pr: [number, number][], c: Rmp, half = 2.3) => { const g = new THREE.LatheGeometry(pr.slice().reverse().map(([r, y]) => new THREE.Vector2(r, y)), 96, Math.PI - half, 2 * half); B.add(ramp(g, TRS(0, 0, POND.z), c[0], c[1]), cleanMat()); };
const cap = (r0: number, r1: number, y0: number, y1: number, q = 0.09): [number, number][] => { const o: [number, number][] = [[r0 + 0.02, y0]]; for (let i = 0; i <= 5; i++) { const a = (i / 5) * Math.PI / 2; o.push([r0 + q - q * Math.cos(a), y1 - q + q * Math.sin(a)]); } for (let i = 0; i <= 5; i++) { const a = (i / 5) * Math.PI / 2; o.push([r1 - q + q * Math.sin(a), y1 - q + q * Math.cos(a)]); } o.push([r1 - 0.02, y0]); return o; };
const RISER: Rmp[] = [["#c8584e", "#ffae84"], ["#b0507e", "#ff9aa0"], ["#9a5aa0", "#ffb8a4"]], TEA: Rmp[] = [["#0c625a", "#38b890"], ["#17746e", "#56c8a0"], ["#2a8488", "#80d8b8"]];
type Lamp = { g: THREE.Group; i: number };

export class Garden {
  root = new THREE.Group(); private ter: THREE.Group[] = []; private scr: { g: THREE.Group; i: number; t: number }[] = []; private mount: THREE.Group; private mist: { m: THREE.Mesh; x: number; k: number }[] = []; private clouds: { m: THREE.Mesh; x: number; y: number; d: number }[] = []; private dark: THREE.Mesh; private lamps: Lamp[] = []; private lampG: Glows; private lampM: THREE.MeshBasicMaterial[] = []; private lampP: THREE.Vector3[] = [];
  private turn: THREE.Group; private ward: THREE.Group; private kite: THREE.Group; private letters: THREE.Mesh; private faceA: THREE.Mesh; private faceB: THREE.Mesh; private title: THREE.Group; private titleY = 0; private big: THREE.Group; private shadow = new Dyn(1024, 1088); private water: THREE.Mesh;
  constructor() {
    const R = this.root, B = new Bat();
    // ---- the front: a deck of warm stone, the broad tea hedge in soft square cushions, a low wall with big flat stones
    blk(B, -7, 7, -0.25, 0, -0.62, 3.2, ["#c87a6a", "#ffd2a8"], 0.02); 
    for (let i = -6; i <= 6; i++) { const w = 0.98, x = i * w + 0.3, h = 0.03 * Math.sin(i * 2.3); blk(B, x - w / 2 + 0.006, x + w / 2 - 0.006, 0.5, HEDGE.y + h, HEDGE.z0, HEDGE.z1, i % 2 ? ["#0a5450", "#2aa886"] : ["#0a5c52", "#36b68e"], 0.11, cleanMat(), 5); }
    for (let i = -5; i <= 5; i++) { const w = 1.22, x = i * w - 0.18; blk(B, x - w / 2 + 0.008, x + w / 2 - 0.008, -0.12, 0.53, HEDGE.z0 + 0.06, HEDGE.z1 + 0.12, i % 2 ? ["#b85a68", "#ff9c8c"] : ["#c0685e", "#ffb08a"], 0.06, cleanMat(), 4); }
    outline(B.build(R, true), 0.004);
    // the flat rim stones of the pond
    const S = new Bat(); for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2 + 0.17, x = Math.sin(a) * (POND.rx + 0.06), z = POND.cz + Math.cos(a) * (POND.rz + 0.06); if (z > -0.75 && Math.abs(x) < 0.4) continue; S.add(ramp(new THREE.CylinderGeometry(0.43, 0.46, 0.1, 28), TRS(x, 0.045, z), i % 2 ? "#a878a8" : "#b080a0", i % 2 ? "#ffd8c8" : "#ffe6cc"), cleanMat()); } outline(S.build(R, true), 0.004);
    // ---- the pond: the morning sky in it, wide calm bands
    this.water = new THREE.Mesh(new THREE.PlaneGeometry(2 * POND.rx, 2 * POND.rz), new THREE.MeshBasicMaterial({ map: canvasTex("soPond", 1024, 652, (g) => { const q = g.createLinearGradient(0, 0, 0, 652); q.addColorStop(0, "#2a9a9a"); q.addColorStop(0.35, "#5accc0"); q.addColorStop(0.7, "#ffcfb4"); q.addColorStop(1, "#ffb49c"); g.save(); g.beginPath(); g.ellipse(512, 326, 512, 326, 0, 0, 7); g.clip(); g.fillStyle = q; g.fillRect(0, 0, 1024, 652); for (const [x, y, w, h, a] of [[120, 130, 420, 22, 0.35], [560, 210, 380, 20, 0.4], [90, 330, 330, 24, 0.5], [600, 400, 300, 22, 0.5], [260, 500, 420, 22, 0.5]] as number[][]) { g.fillStyle = `rgba(255,255,255,${a})`; g.beginPath(); g.roundRect(x, y, w, h, 11); g.fill(); } g.restore(); }), transparent: true, fog: true })); this.water.rotation.x = -Math.PI / 2; this.water.position.set(0, 0.03, POND.cz); this.water.layers.set(NOINK); this.water.frustumCulled = false; R.add(this.water);
    // ---- the terraces: each its own group (they hop)
    TER.forEach(([r, y, h], i) => { const g = grp(R), T = new Bat(), r2 = i < 2 ? TER[i + 1][0] + 0.05 : 9.4; sweep(T, [[r, -0.3], [r, y - 0.05], [r + 0.04, y], [r2, y]], RISER[i]); sweep(T, cap(r - 0.05, r + 0.44, y - 0.03, h), TEA[i]); outline(T.build(g, true), 0.004); this.ter.push(g); });
    { const T = new Bat(); sweep(T, [[9.2, 1], [9.2, 2.35], [9.3, 2.45], [16, 2.6]], ["#a878b0", "#ffc8b0"]); sweep(T, cap(9.1, 9.9, 2.35, 2.95, 0.16), ["#4aa09a", "#a4f0cc"]); sweep(T, [[15.5, 1], [15.5, 3.6], [15.7, 3.75], [26, 4]], ["#b48cc0", "#ffd0bc"]); sweep(T, cap(15.4, 16.6, 3.6, 4.4, 0.25), ["#6ab8ac", "#bcf4d8"]); outline(T.build(R, false), 0.004); }
    // ---- the low screens in square frames: they fall backwards
    for (let i = 0; i < SCREENS; i++) { const a = (i - 2) * 17.5, p = onTer(2, a, 0.95), g = grp(R, p[0], TER[2][1], p[2]); g.rotation.y = (-a * Math.PI) / 180; const h = grp(g), T = new Bat(), G = new Bat(), W = 0.94, H = 1.12; blk(T, -W, W, 0, H, -0.05, 0.03, ["#0e4a5a", "#1c7a80"], 0.03); outline(T.build(h, true), 0.004); for (const [x0, x1] of [[-W + 0.09, -0.045], [0.045, W - 0.09]]) for (const [y0, y1] of [[0.09, H / 2 - 0.035], [H / 2 + 0.035, H - 0.09]]) blk(G, x0, x1, y0, y1, 0.0, 0.045, ["#ffd8b0", "#fff6e0"], 0.02, glowMat(0.12)); outline(G.build(h, false), 0.004); this.scr.push({ g: h, i, t: 2 }); }
    // ---- THE MOUNTAIN: one broad block of rock with a flat white top
    { const g = (this.mount = grp(R, 0, 0, -38)), T = new Bat(), M = (w0: number, w1: number, y0: number, y1: number, c: Rmp, z = 0) => T.add(ramp(new THREE.CylinderGeometry(w1, w0, y1 - y0, 10, 1).toNonIndexed(), TRS(0, (y0 + y1) / 2, z, 0.31, 0, 0, [1, 1, 0.4]), c[0], c[1]), cleanMat()); M(25, 12.2, -2, 12.4, ["#a88ac8", "#7a6ac0"]); M(12.9, 10.2, 11.7, 15.6, ["#ffe6f0", "#ffffff"]); M(31, 22, -3, 4.6, ["#9ac8c0", "#8aa8d0"], 3); outline(T.build(g, false), 0); }
    // ---- mist + clouds
    for (const [x, y, z, w, h, k] of [[0.2, 0.3, -3.7, 3.6, 0.5, 0.6], [-0.2, 1.12, -4.75, 7, 0.95, 0.8], [0.3, 1.8, -6.28, 11, 1.1, 0.9], [-1, 2.75, -9.4, 20, 1.7, 0.95], [2, 3.0, -13, 24, 3.0, 1], [-2, 4.4, -27, 50, 6, 1]]) { const m = mistCard(w, h); m.position.set(x, y, z); R.add(m); this.mist.push({ m, x, k }); }
    for (const [x, y, z, w, s] of [[-13, 21, -44, 17, 1], [13, 24.5, -45, 19, 2], [-4, 30.5, -46, 15, 3], [-16, 13, -43, 15, 4], [17, 14.5, -43, 14, 5]]) { const m = cloudCard("w", ["#ffffff", "#ffeef0", "#f0b0c8"], s, w); m.position.set(x, y, z); R.add(m); this.clouds.push({ m, x, y, d: Math.sign(x) }); }
    this.dark = cloudCard("d", ["#5a62b0", "#3c4492", "#1c2064"], 6, 34, 1); this.dark.position.set(0, 13, -36); R.add(this.dark);
    // ---- the wide square lanterns on the hedges
    this.lampP = []; for (const [t, a] of [[0, -46], [0, 44], [1, -29], [1, 24]] as [number, number][]) { const p = onTer(t, a, 0.2), g = grp(this.ter[t], p[0], TER[t][2] - 0.02, p[2]), T = new Bat(); g.rotation.y = (-a * Math.PI) / 180; blk(T, -0.27, 0.27, 0, 0.07, -0.2, 0.2, ["#1c3a6a", "#2a5a8a"], 0.02); blk(T, -0.31, 0.31, 0.38, 0.46, -0.24, 0.24, ["#1c3a6a", "#2a5a8a"], 0.03); outline(T.build(g, true), 0.004); const mt = new THREE.MeshBasicMaterial({ color: "#ffe8c8" }); this.lampM.push(mt); const Q = new Bat(); blk(Q, -0.23, 0.23, 0.06, 0.39, -0.17, 0.17, "#ffffff", 0.03, mt); outline(Q.build(g, false), 0.004); this.lamps.push({ g, i: this.lamps.length }); this.lampP.push(new THREE.Vector3(p[0], TER[t][2] + 0.22, p[2])); }
    this.lampG = new Glows(R, this.lampP.map((p) => ({ p, s: 1.9, bias: 0.3 })), 0.3, true);
    // ---- THE WARDEN's stone + his board
    { const g = (this.ward = grp(R, WARD.x, 0, WARD.z)), T = new Bat(); blk(T, -WARD.w, WARD.w, -0.2, WARD.y, -0.24, 0.26, ["#8a5a9a", "#ffd0c0"], 0.05); blk(T, -WARD.w - 0.05, WARD.w + 0.05, WARD.y - 0.11, WARD.y - 0.002, -0.28, 0.31, ["#d890a8", "#ffe6d0"], 0.03); blk(T, -0.27, 0.27, WARD.y - 0.02, WARD.y + 0.62, -0.19, -0.11, ["#0e5a5e", "#1f8a84"], 0.03); outline(T.build(g, true), 0.004);
      this.turn = grp(g, 0, WARD.y + 0.6, -0.15); { const P = new Bat(); blk(P, -0.2, 0.2, -0.24, 0.02, -0.03, 0.03, ["#0e5a5e", "#1f8a84"], 0.02); outline(P.build(this.turn, true), 0.004); } const mk = () => { const G = grp(this.turn), Q = new Bat(); blk(Q, -0.5, 0.5, 0, 0.5, -0.035, 0.035, ["#0e4a5a", "#1c7a80"], 0.03); outline(Q.build(G, true), 0.004); const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.4), texMat(quiet(0), 0.12)); pl.position.set(0, 0.25, 0.041); pl.receiveShadow = true; pl.layers.set(NOINK); pl.frustumCulled = false; G.add(pl); return G as unknown as THREE.Mesh; }; this.faceA = mk(); this.faceB = mk(); }
    // ---- LOMBARD: a broad flat stage piece, squarely facing the lens of its shot
    { const c = camPlain(10, 405), d = 9.2, F = new THREE.Vector3(c.look[0] - c.pos[0], 0, c.look[2] - c.pos[2]).normalize(), W = 2 * d * Math.tan((c.fov * Math.PI) / 360) * 0.5625 * 0.84, H = W * 0.29; const g = (this.title = grp(R, c.pos[0] + F.x * d, 0, c.pos[2] + F.z * d)); g.rotation.y = Math.atan2(-F.x, -F.z); this.titleY = c.pos[1] + d * 0.3; const T = new Bat(); blk(T, -W / 2, W / 2, -H / 2, H / 2, -0.12, 0.0, ["#a81e5e", "#ff4f7e"], 0.12); blk(T, -W * 0.36, W * 0.36, -H * 0.5 - 1.7, -H * 0.4, -0.2, -0.13, ["#0e4a5a", "#1c7a80"], 0.05); outline(T.build(g, true), 0.004);
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(W * 0.95, H * 0.84), texMat(canvasTex("soLomb", 2048, 552, (q) => { sign(q, "LOMBARD", 1024, 292, 386, "#ffe04a", "#1c1433", 0.12, 1900); }), 0.5)); pl.position.z = 0.012; pl.layers.set(NOINK); pl.frustumCulled = false; (pl.material as THREE.MeshLambertMaterial).transparent = true; g.add(pl); this.letters = pl; const Q = new Bat(); blk(Q, -W * 0.475, W * 0.475, -H * 0.4, H * 0.4, -0.05, 0.006, ["#0c4a68", "#14708a"], 0.05); outline(Q.build(g, false), 0.004); }
    // ---- one more paper screen sails through the evening like a kite
    { const g = (this.kite = grp(R)), T = new Bat(), G = new Bat(); blk(T, -0.94, 0.94, -0.56, 0.56, -0.05, 0.03, ["#0e4a5a", "#1c7a80"], 0.03); outline(T.build(g, false), 0.004); for (const [x0, x1] of [[-0.85, -0.045], [0.045, 0.85]]) for (const [y0, y1] of [[-0.47, -0.035], [0.035, 0.47]]) blk(G, x0, x1, y0, y1, 0.0, 0.045, ["#ffd8b0", "#fff6e0"], 0.02, glowMat(0.12)); outline(G.build(g, false), 0.004); }
    // ---- THE GREAT PAPER SCREEN behind him; his shadow on it
    { const g = (this.big = grp(R, 0, 0.02, -0.95)), T = new Bat(), W = 1.08, H = 2.38; blk(T, -W - 0.09, W + 0.09, 0, H + 0.09, -0.07, 0.0, ["#0e4a5a", "#1c7a80"], 0.03); outline(T.build(g, true), 0.004); const pl = new THREE.Mesh(new THREE.PlaneGeometry(2 * W, H - 0.1), new THREE.MeshBasicMaterial({ map: this.shadow.tex })); pl.position.set(0, H / 2 + 0.05, 0.006); pl.layers.set(NOINK); pl.frustumCulled = false; g.add(pl); }
  }
  update(id: number, f: number) {
    this.ter.forEach((g, i) => (g.position.y = terAt(f, i)));
    for (const s of this.scr) { s.g.rotation.x = -screenAt(f, s.i); (s.g.parent as THREE.Group).position.y = TER[2][1] + terAt(f, 2); }
    const m = mountAt(f); this.mount.position.set(m.x, m.y, -38);
    const mk = mistAt(f), drift = Math.sin((2 * Math.PI * f) / 834); this.mist.forEach((q, i) => { setOp(q.m, q.k * mk); q.m.position.x = q.x + 0.5 * drift * (i % 2 ? 1 : -1) + (i % 2 ? 1 : -1) * 6 * (1 - mk); });
    const ck = cloudAt(f); this.clouds.forEach((c) => { c.m.position.set(c.x + c.d * 34 * ck + 0.8 * drift, c.y, c.m.position.z); c.m.visible = ck < 0.99; });
    const dk = darkAt(f); this.dark.visible = id === 4 && dk < 0.999; this.dark.position.set(2.6 - 38 * dk, 15.6, -36);
    this.lamps.forEach((l) => { const k = lampsAt(f, l.i); this.lampM[l.i].color.set("#ffe6c4").lerp(new THREE.Color("#ffd05a"), Math.min(1, k)).multiplyScalar(1 + 0.45 * k); this.lampG.col(l.i, new THREE.Color("#ffb040"), 0.6 * k); this.lampG.pos(l.i, this.lampP[l.i]); }); this.lampG.commit(id === 4);
    // the board turns about its upright axis: the new size comes round from behind
    const s = signAt(f), mt = (q: THREE.Mesh, n: number) => { const l = q.children[q.children.length - 1] as THREE.Mesh; l.material = texMat(quiet(n), 0.12); l.visible = id !== 17; /* (the great screen swings up in front of it: no half-covered word) */ }; mt(this.faceA, s.a); mt(this.faceB, s.b); const a = clamp01(s.k), over = s.k - a, ang = a * Math.PI + (s.k < 0 ? s.k * 2 : over * 2), q0 = id === 3 || id === 16 ? 0.6 : 0.66, SZ = [q0, q0, q0, id === 4 ? 1.04 : q0], yaw0 = ({ 3: -0.74, 16: -0.78, 18: -0.05 } as Record<number, number>)[id] ?? 0; const front = Math.cos(ang) > 0; this.faceA.visible = front; this.faceB.visible = !front; this.faceA.scale.setScalar(SZ[s.a]); this.faceB.scale.setScalar(SZ[s.b]); this.faceB.rotation.y = Math.PI; this.turn.rotation.y = ang; this.ward.rotation.y = yaw0; this.turn.position.y = WARD.y + 0.6 + (id === 3 ? 0.13 : 0);
    { const u = (f - 89) / 33; this.kite.visible = id === 3 && u > 0 && u < 1; if (this.kite.visible) { const c = camPlain(3, f), F = new THREE.Vector3(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]).normalize(), Rr = new THREE.Vector3(-F.z, 0, F.x).normalize(), D = 7.2, hw = D * Math.tan((c.fov * Math.PI) / 360) * 0.5625; this.kite.position.set(...c.pos).addScaledVector(F, D).addScaledVector(Rr, hw * (-1.75 + 3.5 * u)); this.kite.position.y += hw * (1.12 + 0.16 * Math.sin(u * 7)); this.kite.rotation.set(0.25 * Math.sin(u * 8), Math.atan2(-F.x, -F.z) + 0.5 * Math.sin(u * 6), 0.35 * Math.sin(u * 7 + 0.6)); } }
    const t = titleAt(f); this.title.visible = t.on && t.up > 0.01; this.title.position.y = this.titleY - 3.6 * (1 - t.up); this.title.rotation.z = t.tilt; { const k = titleOn(f); this.letters.visible = k > 0.02; this.letters.scale.set(0.9 + 0.1 * k, Math.max(0.02, k), 1); }
    const bk = id === 17 ? whip(f, BEAT.screenUp, 7, 0, 0.05) : 0; this.big.visible = id === 17; this.big.rotation.x = -1.45 * (1 - bk);
    if (id === 17) { const g = smooth((f - BEAT.grow) / 12), nod = f > BEAT.whale + 3 ? Math.sin((f - BEAT.whale - 3) * 0.52) * Math.exp(-(f - BEAT.whale - 3) / 9) : 0, sw = 0.02 * Math.sin(f * 0.22); this.shadow.set(`${g.toFixed(3)}|${nod.toFixed(2)}|${sw.toFixed(3)}`, (c) => whaleShadow(c, g, nod, sw)); }
    void shotAt;
  }
}
const quiet = (n: number) => canvasTex("soQuiet" + n, 1024, 456, (g) => { g.fillStyle = "#fff4dc"; g.fillRect(0, 0, 1024, 456); sign(g, "QUIET", 512, 242, [128, 200, 286, 300][n], "#1c5ad8", "#1c5ad8", 0.02, 930); });
/** 1024 x 1088 = 2.16 x 2.28 m of glowing paper: first his own round shadow with the headphones; it swells into a broad, boxy whale with the same headphones, a back fin and the short tail at its side */
const whaleShadow = (g: CanvasRenderingContext2D, k: number, nod: number, sw: number) => {
  const q = g.createRadialGradient(512, 460, 80, 512, 560, 820); q.addColorStop(0, "#fff6d0"); q.addColorStop(0.5, "#ffd89a"); q.addColorStop(1, "#ff9e7a"); g.fillStyle = q; g.fillRect(0, 0, 1024, 1088);
  const C = "#7a3f96", L = (a: number, b: number) => a + (b - a) * k, U = 474; g.save(); g.translate(512, 1088); g.rotate(sw * 0.6); g.scale(1 - 0.02 * nod, 1 + 0.03 * nod); g.fillStyle = C; g.strokeStyle = C; g.lineJoin = "round";
  const w = L(0.27, 0.74) * U, top = L(1.62, 1.98) * U, r = L(0.24, 0.5) * U; // the body / head
  g.beginPath(); g.moveTo(-w, 40); g.lineTo(-w, -top + r); g.bezierCurveTo(-w, -top + r * 0.35, -w + r * 0.45, -top, -w + r, -top); g.lineTo(w - r, -top); g.bezierCurveTo(w - r * 0.45, -top, w, -top + r * 0.35, w, -top + r); g.lineTo(w, 40); g.closePath(); g.fill();
  if (k > 0.05) { // broad flippers at both sides; the low back fin; the short tail behind it
    for (const sd of [-1, 1]) { g.save(); g.translate(sd * w * 0.9, -0.86 * U); g.rotate(sd * (-0.1 + 0.14 * nod)); g.beginPath(); g.roundRect(sd > 0 ? -20 : -0.24 * U * k + 20 - 20, -30, 0.24 * U * k + 20, 0.3 * U, 34); g.fill(); g.restore(); }
  }
  if (k > 0.35) { g.globalAlpha = smooth((k - 0.35) / 0.5); g.fillStyle = "#c184b4"; g.beginPath(); g.moveTo(-0.5 * U, 40); g.lineTo(-0.54 * U, -0.75 * U); g.quadraticCurveTo(-0.54 * U, -1.08 * U, -0.3 * U, -1.1 * U); g.lineTo(0.3 * U, -1.1 * U); g.quadraticCurveTo(0.54 * U, -1.08 * U, 0.54 * U, -0.75 * U); g.lineTo(0.5 * U, 40); g.closePath(); g.fill(); g.globalAlpha = 1; g.fillStyle = C; }
  if (k > 0.2) { const a = smooth((k - 0.2) / 0.7); g.save(); g.translate(w * 0.9, -0.95 * U); g.rotate(-0.25 + 0.05 * nod); g.beginPath(); g.moveTo(-20, 40); g.quadraticCurveTo(0.14 * U * a, 10, 0.2 * U * a, -0.12 * U * a); g.lineTo(0.02 * U * a, -0.3 * U * a); g.quadraticCurveTo(0.2 * U * a, -0.36 * U * a, 0.27 * U * a, -0.24 * U * a); g.quadraticCurveTo(0.36 * U * a, -0.34 * U * a, 0.5 * U * a, -0.26 * U * a); g.lineTo(0.33 * U * a, -0.1 * U * a); g.quadraticCurveTo(0.27 * U * a, 0.14 * U * a, -10, 0.22 * U * a); g.closePath(); g.fill(); g.restore(); }
  // the headphones: a square band, two square plates
  const R = L(0.235, 0.52) * U, cy = -L(1.36, 1.5) * U, X = L(0.29, 0.78) * U, tb = L(0.07, 0.11) * U, tp = -L(1.7, 2.1) * U; g.lineWidth = tb; g.beginPath(); g.moveTo(-X, cy); g.lineTo(-X, tp + 60 * L(0.5, 1)); g.quadraticCurveTo(-X, tp, -X + 60 * L(0.5, 1), tp); g.lineTo(X - 60 * L(0.5, 1), tp); g.quadraticCurveTo(X, tp, X, tp + 60 * L(0.5, 1)); g.lineTo(X, cy); g.stroke(); for (const sd of [-1, 1]) { g.beginPath(); g.roundRect(sd * X - R * 0.24, cy - R * 0.42, R * 0.48, R * 0.84, R * 0.1); g.fill(); }
  // the light patches of the whale: paper shines through
  if (k > 0.3) { const a = smooth((k - 0.3) / 0.6); g.fillStyle = "#ffe2a4"; for (const sd of [-1, 1]) { g.save(); g.translate(sd * 0.47 * U, -1.74 * U); g.rotate(sd * 0.24); g.beginPath(); g.roundRect(-0.19 * U * a, -0.085 * U * a, 0.38 * U * a, 0.17 * U * a, 0.07 * U * a); g.fill(); g.restore(); } }
  g.restore();
};
export type { V3 };
