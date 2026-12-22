// OWNER: agent a (sets). THE TOWN SQUARE at golden hour (world = TOWN).
//   THE PLAZA     round lilac cobbles in rings with honey bands (a canvas map; it lifts BEAN's red + every crate off the ground), a fat round kerb,
//                 grass, flower tubs, flowering hedges, round blossom trees BEHIND the houses row (their crowns fill the gaps), three ranks of round
//                 hills, soft far clouds that never touch the block row (el 25-37) or the sun.
//   THE GROCERY   (SHOP_X): a deep blue shop front with a lit back wall, a scalloped awning, a recessed top shelf of jars, the big crate SHELF (SHELF_Y,
//                 empty: the crates are props'), a lower plank of fruit, the COUNTER (COUNTER_TOP) and a sloping PRODUCE DISPLAY in front of it.
//   THE HOUSES    are props' blocks (they fall). Sets draws a round-cornered foundation slab per plot + the hedges between them.
// THE MELT (meltAt, shot 1): every part SINKS straight down with a little squash, staggered by distance, and is gone at 1 (the dream is left).
import * as THREE from "three";
import { BEAT, TOTAL, BX_PAL, SHOP_X, SHELF_Y, SHELF_Z, COUNTER_TOP, COUNTER_Z, HOUSES_Z, HOUSE_U, BOARDS, FPS, clamp01, hash2, k1, meltAt } from "./story";
import { Bat, TRS } from "./sets_kit";
import { hm } from "./sets_mat";
import { rbox, sph, cylZ, ringZ, pmat } from "./props_kit";
import { drawStamp } from "./props";
import { cloudMesh } from "./props_bxcloud";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { CloudCards, heap, hedge, jar, mixH, mul, ramp, tree, tub } from "./sets_bxkit";
const P = BX_PAL;
const M = () => hm("bxTown", { color: "#ffffff", vertexColors: true });
const LF: [string, string] = ["#1f7f58", "#7ddc62"], FL = ["#ff72b0", "#ffd23a", "#fff1dc", "#ff6250"];
const HONEY = "#d98f45", HONEY_DK = "#9a5230";
/** round cobbles in rings: lilac stones, every fourth ring honey, deep joints */
const plaza = () => ctex("bxPlaza2", 3072, 3072, (g) => {
  const C = 1536; g.fillStyle = "#5b4796"; g.fillRect(0, 0, 3072, 3072);
  const st = 74; let ring = 0;
  g.fillStyle = "#ffd08a"; g.beginPath(); g.arc(C, C, 60, 0, 7); g.fill();
  for (let r = 104; r < 1536; r += st, ring++) {
    const n = Math.round((2 * Math.PI * r) / (st * 1.32)), band = ring % 4 === 2;
    for (let k = 0; k < n; k++) {
      const a = ((k + (ring % 2) * 0.5) / n) * Math.PI * 2, h = hash2(k + ring * 31, ring + 3), x = C + Math.cos(a) * r, y = C + Math.sin(a) * r, w = (2 * Math.PI * r) / n - 9;
      const c = band ? mixH("#ffb35e", "#ffd796", h) : mixH("#8d78d8", "#b7a2ec", h);
      g.save(); g.translate(x, y); g.rotate(a + Math.PI / 2); g.fillStyle = mul(c, 0.78); g.beginPath(); g.roundRect(-w / 2, -st / 2 + 5, w, st - 10, 26); g.fill();
      g.fillStyle = c; g.beginPath(); g.roundRect(-w / 2 + 3, -st / 2 + 6, w - 6, st - 20, 24); g.fill(); g.fillStyle = "rgba(255,240,220,0.22)"; g.beginPath(); g.ellipse(-w * 0.12, -st * 0.2, w * 0.26, st * 0.1, 0, 0, 7); g.fill(); g.restore();
    }
  }
});
const grass = () => ctex("bxGrass", 1024, 1024, (g) => {
  g.fillStyle = "#4fae52"; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 150; i++) { g.fillStyle = i % 2 ? "rgba(140,225,95,0.4)" : "rgba(24,120,84,0.32)"; g.beginPath(); g.ellipse(hash2(i, 1) * 1024, hash2(i, 2) * 1024, 20 + 46 * hash2(i, 3), 12 + 24 * hash2(i, 4), 0, 0, 7); g.fill(); }
});
/** the shop's lit back wall: a warm-to-deep blue glow with soft round boards */
const backWall = () => ctex("bxShopBack", 1024, 1024, (g) => {
  const gr = g.createRadialGradient(512, 590, 60, 512, 560, 720); gr.addColorStop(0, "#58b8e6"); gr.addColorStop(0.4, "#2f86cc"); gr.addColorStop(1, "#173f86"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 8; i++) { g.fillStyle = "rgba(12,30,90,0.32)"; g.beginPath(); g.roundRect(i * 128 - 5, -20, 10, 1070, 5); g.fill(); g.fillStyle = i % 2 ? "rgba(255,255,255,0.05)" : "rgba(10,20,80,0.06)"; g.fillRect(i * 128 + 5, 0, 118, 1024); }
  for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { g.fillStyle = "rgba(190,235,255,0.14)"; g.beginPath(); g.arc(i * 128 + 64, j * 128 + 64 + (i % 2) * 64, 15, 0, 7); g.fill(); }
});
/** THE SKY AFTER THE POP (190-251): small far block clouds drift in from both sides, a flock of round little birds crosses, and at dusk round stars come out. Nothing enters
 *  the watermark corner; the sun and the dusk crate stay clear. */
class SkyLife {
  g = new THREE.Group(); private c: { m: THREE.Mesh; az: number; el: number; v: number; s: number }[] = []; private b: THREE.Mesh[] = []; private bt: THREE.Texture[]; private st: THREE.Mesh[] = [];
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.position.set(0, 1, 2.2);
    ([[-11.5, 25.5, 2, "moon", 13.5, 0.03, -1], [2.4, 38.5, 1, "star", 9, 0.028, 1], [14.5, 21.5, 2, "drop", 8.5, -0.03, 1]] as [number, number, number, "moon", number, number, number][]).forEach(([az, el, n, stamp, u, v, s], i) => { const w = new THREE.Group(), m = cloudMesh({ n, c: i + 1, stamp, id: "far" + i } as never, u); w.add(m); m.position.y = 0; this.g.add(w); this.c.push({ m, az, el, v, s }); });
    this.bt = [0, 1].map((k) => ctex("bxBird" + k, 192, 128, (g) => { const P2 = (e: number, c: string) => { g.fillStyle = c; g.strokeStyle = c; g.lineCap = "round"; for (const s of [-1, 1]) { g.save(); g.translate(96, 70); g.rotate(s * (k ? 0.42 : -0.5)); g.beginPath(); g.ellipse(s * 34, 0, 36 + e, 14 + e, 0, 0, 7); g.fill(); g.restore(); } g.beginPath(); g.ellipse(96, 72, 24 + e, 21 + e, 0, 0, 7); g.fill(); }; P2(7, "#2a1836"); P2(0, "#fff3e0"); g.fillStyle = "#ff9a4a"; g.beginPath(); g.arc(114, 74, 7, 0, 7); g.fill(); g.fillStyle = "#2a1836"; g.beginPath(); g.arc(106, 65, 4.5, 0, 7); g.fill(); }));
    for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 4.4), new THREE.MeshBasicMaterial({ map: this.bt[0], alphaTest: 0.5, fog: false })); m.layers.set(NOINK); m.frustumCulled = false; this.b.push(m); this.g.add(m); }
    for (let i = 0; i < 34; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.26 + 0.42 * hash2(i, 3), 20), new THREE.MeshBasicMaterial({ color: ["#fff3c8", "#ffd0ec", "#cfe6ff"][i % 3], fog: false })); m.layers.set(NOINK); this.st.push(m); this.g.add(m); }
  }
  private at(m: THREE.Object3D, az: number, el: number, D: number) { const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180; m.position.set(Math.sin(a) * D, Math.tan(e) * D, -Math.cos(a) * D); m.rotation.set(0, -a, 0); }
  update(id: number, f: number) {
    this.g.visible = id === 2 && f >= 188; if (!this.g.visible) return; const du = k1(f, [[218, 0], [238, 1]]);
    this.c.forEach((q, i) => { const e = k1(f, [[189 + i * 3, 1], [211 + i * 3, 0]]); this.at(q.m.parent!, q.az + q.s * 26 * e + q.v * (f - 215), q.el + 0.25 * Math.sin(f * 0.07 + i * 2), 105); (q.m.material as THREE.MeshBasicMaterial).color.setRGB(1, 1, 1).lerp(new THREE.Color("#9a7ae0"), 0.8 * du); });
    this.b.forEach((m, i) => { const r = Math.ceil(i / 2), s = i % 2 ? 1 : -1; this.at(m, -19 + (f - 196) * 0.74 - r * 3.4, 21.4 + s * r * 1.5 + 0.4 * Math.sin(f * 0.16 + i), 82); (m.material as THREE.MeshBasicMaterial).map = this.bt[(Math.floor(f / 4) + i) % 2]; (m.material as THREE.MeshBasicMaterial).color.setRGB(1, 1, 1).lerp(new THREE.Color("#c0a0f0"), 0.7 * du); });
    this.st.forEach((m, i) => { const el = 19 + 26 * hash2(i, 1), az = -17 + 36 * hash2(i, 2), k = clamp01(du * 2 - hash2(i, 5)) * (1 + 0.25 * Math.sin(f * 0.2 + i)) * (el > 32 && az < 1 ? 0 : 1); m.visible = k > 0.02; this.at(m, az, el, 120); m.scale.setScalar(Math.max(0.01, k)); });
  }
}
export class TownShell {
  private life!: SkyLife;
  root = new THREE.Group();
  private parts: { g: THREE.Group; d: number; h: number }[] = []; private clouds: CloudCards;
  /** d = stagger 0 (first) .. 1 (last), h = metres it must sink */
  private part(d: number, h: number, fn: (b: Bat, g: THREE.Group, fb: Bat) => void, cast = true) { const g = new THREE.Group(), b = new Bat(), fb = new Bat(); fn(b, g, fb); b.build(g, cast); fb.build(g, false, NOINK); this.root.add(g); this.parts.push({ g, d, h }); return g; }
  constructor() {
    const m = M(), gl = pmat("gloss", 0.34), so = pmat("soft", 0.3), fm = pmat("soft", 0.62);
    // ---- ground
    this.part(0.5, 9, (b, g) => {
      const gm = grass(); gm.repeat.set(14, 14);
      const gr = new THREE.Mesh(new THREE.CircleGeometry(95, 72), hm("bxTGrass", { color: "#ffffff", map: gm })); gr.rotation.x = -Math.PI / 2; gr.position.set(0, -0.04, -40); gr.receiveShadow = true;
      const pl = new THREE.Mesh(new THREE.CircleGeometry(8.2, 128), hm("bxTPlaza2", { color: "#ffffff", map: plaza() })); pl.rotation.x = -Math.PI / 2; pl.position.set(-1, 0, 0.6); pl.scale.x = 1.35; pl.receiveShadow = true;
      // THE LOOP keys the parts' scale: the ground keeps its own transforms
      g.add(gr, pl);
      const N = 64; for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; if (Math.sin(a) > 0.75) continue; b.add(ramp(rbox(0.94, 0.2, 0.36, 0.09, 4), TRS(-1 + Math.cos(a) * 11.15, 0.03, 0.6 + Math.sin(a) * 8.28, -Math.atan2(Math.cos(a) * 8.28, -Math.sin(a) * 11.15)), "#c98a78", i % 2 ? "#ffe3b0" : "#ffcf94"), m); }
      // the foundation slab of every plot (THE GAP reads as an empty plot)
      for (let i = 0; i < 5; i++) { const x = (i - 2) * HOUSE_U; b.add(ramp(rbox(HOUSE_U * 0.985, 0.16, 2.9, 0.075, 4), TRS(x, 0.03, HOUSES_Z + 0.1), "#c98a78", "#ffe0ac"), m); for (const dx of [-0.36, 0, 0.36]) b.add(sph(0.34, 0, 0, 0, 1.1, 0.12, 0.6, 20), m, TRS(x + dx * 0.4, 0.0, HOUSES_Z + 1.95 + Math.abs(dx)), "#ffd796"); }
    });
    // ---- hills, far -> near (violet, blue-green, green), with round trees on them
    this.part(0.95, 40, (b) => {
      for (const [x, z, r, h] of [[-44, -92, 34, 33], [-14, -96, 26, 25], [18, -98, 28, 22], [52, -92, 34, 34]]) b.add(ramp(sph(1, 0, 0, 0, 1, 1, 1, 48), TRS(x, -2, z, 0, 0, 0, [r, h, r * 0.5]), "#5a62cc", "#a58cf0", 1.6), m);
      for (const [x, z, r, h] of [[-27, -62, 19, 19], [4, -66, 17, 13], [30, -62, 20, 18.5]]) b.add(ramp(sph(1, 0, 0, 0, 1, 1, 1, 48), TRS(x, -2, z, 0, 0, 0, [r, h, r * 0.6]), "#2f8a9a", "#5fd0b0", 1.6), m);
      for (const [x, y, z, s] of [[-33, 15.4, -58, 1.5], [-21, 15.2, -58, 1.25], [26, 15, -57, 1.35], [35.5, 14.4, -58, 1.5], [-26.5, 16.4, -58, 1.05]]) for (const [dx, dy, r] of [[0, 0.9, 1], [-0.7, 0.3, 0.75], [0.72, 0.35, 0.78]]) b.add(ramp(sph(r * s, 0, 0, 0, 1, 1, 0.8, 20), TRS(x + dx * s, y + dy * s, z), "#1f7a86", "#3fbf98"), m);
    }, false);
    this.part(0.8, 22, (b) => {
      for (const [x, z, r, h] of [[-15, -30, 12, 6.4], [13, -31, 13, 6.8], [-32, -34, 14, 9], [32, -34, 15, 9]]) b.add(ramp(sph(1, 0, 0, 0, 1, 1, 1, 44), TRS(x, -1, z, 0, 0, 0, [r, h, r * 0.6]), "#2c9468", "#86d95e", 1.4), m);
    }, false);
    // ---- blossom trees behind the row: their crowns show in every gap between the roofs + in the empty plot
    this.part(0.45, 13, (b, _g, fb) => {
      for (const [x, z, s, bl] of [[-1.55, -11.4, 1.55, "#ff9cc8"], [1.5, -11.8, 1.7, "#ffe07a"], [-4.3, -11.6, 1.75, "#fff1dc"], [4.25, -11.4, 1.6, "#ff9cc8"], [-7.6, -10.4, 1.6, "#ffe07a"], [7.7, -10.2, 1.7, "#fff1dc"], [0.1, -14.2, 1.45, "#ff9cc8"]] as [number, number, number, string][]) tree(b, m, x, z, s, ...LF, bl, fb, fm);
    });
    // ---- the square: side trees, hedges, tubs
    this.part(0.3, 10, (b, _g, fb) => {
      tree(b, m, -9.6, -3.6, 1.35, ...LF, "#ff9cc8", fb, fm); tree(b, m, 8.9, -4.2, 1.45, ...LF, "#ffe07a", fb, fm); tree(b, m, 6.6, -1.6, 1.1, ...LF, "#ff9cc8", fb, fm);
      for (const [x, w, s] of [[-1.3, 1.15, 2], [1.3, 1.15, 5], [-3.9, 1.1, 7], [3.9, 1.1, 9]]) hedge(b, m, x, HOUSES_Z + 1.72, w, 0.62, ...LF, FL, fb, fm, s);
      tub(b, m, -2.35, -3.9, 1.0, "#ff8a5c", ["#fff1dc", "#ffd23a", "#ff72b0"], LF); tub(b, m, 2.55, -4.0, 1.05, "#4fb8c8", ["#ff6250", "#ffd23a", "#fff1dc"], LF); tub(b, m, -2.62, -1.05, 0.9, "#8a6ae0", ["#ffd23a", "#ff72b0", "#fff1dc"], LF); tub(b, m, 4.2, -2.6, 0.95, "#ff8a5c", ["#ff72b0", "#fff1dc", "#ffd23a"], LF);
    });
    // ---- THE GROCERY
    this.part(0, 9, (b, g) => {
      const X = SHOP_X, q = BOARDS.shelf, w = 5 * q.u + 0.08, bz = SHELF_Z - 0.72;
      // the front: two blue piers, a fascia, the lit recess
      for (const s of [-1, 1]) { b.add(ramp(rbox(1.42, 4.5, 1.5, 0.22, 5), TRS(X + s * 1.72, 2.25, bz + 0.3), "#1d4f96", "#3f97dc"), m); b.add(ramp(rbox(1.1, 2.0, 0.12, 0.06, 4), TRS(X + s * 1.72, 1.98, bz + 1.04), "#2f80cc", "#6cc4f6"), m); b.add(ramp(rbox(1.1, 0.72, 0.12, 0.06, 4), TRS(X + s * 1.72, 0.52, bz + 1.04), "#c8502c", "#ff9a4e"), m);
        (["star", "leaf", "moon"] as const).forEach((k, i) => { const y = 2.62 - i * 0.64, c = ["#ff6250", "#25c79a", "#a85cf0"][i]; b.add(cylZ(0.27, 0.07, 0, 0, 0, 44), m, TRS(X + s * 1.72, y, bz + 1.12), P.awnB); b.add(ringZ(0.27, 0.032, 0, 0, 0), m, TRS(X + s * 1.72, y, bz + 1.15), "#ffc23a"); b.add(rbox(0.29, 0.28, 0.08, 0.036, 4), so, TRS(X + s * 1.72, y, bz + 1.17), c); const e = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.26), new THREE.MeshBasicMaterial({ map: ctex("bxPier" + k, 128, 128, (q2) => drawStamp(q2, k, 64, 64, 34, "#fff3d8")), transparent: true, depthWrite: false })); e.position.set(X + s * 1.72, y, bz + 1.215); e.layers.set(NOINK); g.add(e); }); }
      b.add(ramp(rbox(5.0, 1.5, 1.6, 0.26, 5), TRS(X, 3.85, bz + 0.3), "#2b6cb8", "#4aa4e4"), m); b.add(rbox(5.3, 0.26, 1.9, 0.12, 4), m, TRS(X, 4.66, bz + 0.3), "#ffd08a");
      const bk = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 3.2), hm("bxTBack", { color: "#ffffff", map: backWall(), emissive: new THREE.Color(0.34, 0.34, 0.34), emissiveMap: backWall() })); bk.position.set(X, 1.6, bz + 0.12); bk.receiveShadow = true; g.add(bk);
      // the pier's side (the camera rides past it): panels, round studs, a cream moon disc
      for (const [y, h] of [[0.72, 1.1], [2.1, 1.3], [3.3, 0.8]]) { b.add(ramp(rbox(0.1, h, 1.1, 0.05, 4), TRS(X + 2.44, y, bz + 0.3), "#2f7cc8", "#66bcf2"), m); for (const dz of [-0.42, 0.42]) b.add(sph(0.05, 0, 0, 0, 0.6, 1, 1, 14), m, TRS(X + 2.5, y + h / 2 - 0.13, bz + 0.3 + dz), "#ffd08a"); }
      b.add(sph(0.3, 0, 0, 0, 0.18, 1, 1, 32), m, TRS(X + 2.5, 2.1, bz + 0.3), P.awnB); b.add(sph(0.2, 0, 0, 0, 0.3, 1, 1, 28), m, TRS(X + 2.52, 2.1, bz + 0.3), "#ffc23a");
      // the sign: a round disc with a crate (no words)
      b.add(cylZ(0.62, 0.16, 0, 0, 0, 48), m, TRS(X, 3.95, bz + 1.16), "#ffd23a"); b.add(ringZ(0.62, 0.07, 0, 0, 0), m, TRS(X, 3.95, bz + 1.24), "#c9552e"); b.add(cylZ(0.5, 0.06, 0, 0, 0, 48), m, TRS(X, 3.95, bz + 1.25), P.awnB); b.add(rbox(0.5, 0.48, 0.12, 0.1, 5), so, TRS(X, 3.95, bz + 1.32), "#ff6250");
      const dc = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: ctex("bxSignStar", 128, 128, (c) => drawStamp(c, "star", 64, 66, 38, "#fff3d8")), transparent: true })); dc.position.set(X, 3.95, bz + 1.385); dc.layers.set(NOINK); g.add(dc);
      // the awning (the red scallop sits on the screen-left so the watermark reads)
      for (let i = 0; i < 11; i++) { const c = i % 2 ? P.awnB : "#ff5548", x = X - 2.4 + i * 0.48; b.add(ramp(rbox(0.49, 0.14, 1.62, 0.06, 3), TRS(x, 3.02, -1.16, 0, 0.3), mul(c, 0.8), c), m); b.add(ramp(sph(0.24, 0, 0, 0, 1, 0.82, 0.32, 24), TRS(x, 2.8, -0.42), mul(c, 0.72), c), m); }
      b.add(rbox(5.36, 0.12, 0.16, 0.055, 4), m, TRS(X, 2.82, -0.42), "#ffd08a");
      // shelves: the big crate plank, the recessed jar shelf over it, the fruit plank below, solid side boards
      const plank = (y: number, z: number, d: number, W = w + 0.34) => { b.add(ramp(rbox(W, 0.12, d, 0.05, 4), TRS(X, y - 0.06, z), HONEY_DK, HONEY), m); b.add(rbox(W - 0.06, 0.03, 0.03, 0.012, 2), m, TRS(X, y - 0.035, z + d / 2), "#f0b768"); };
      plank(SHELF_Y, SHELF_Z, 0.52); plank(2.5, SHELF_Z - 0.4, 0.36); plank(0.98, SHELF_Z, 0.56);
      for (const s of [-1, 1]) { b.add(ramp(rbox(0.17, 3.1, 0.66, 0.07, 4), TRS(X + s * (w / 2 + 0.1), 1.55, SHELF_Z - 0.06), "#7a3f2a", "#c07a40"), m); for (const y of [1.3, 2.05, 2.72]) b.add(sph(0.045, 0, 0, 0, 1, 1, 0.5, 14), m, TRS(X + s * (w / 2 + 0.1), y, SHELF_Z + 0.27), "#ffd08a"); }
      const jz = SHELF_Z - 0.4; ([[-0.66, 0.085, 0.2, "#ff6250", "#fff1dc"], [-0.46, 0.075, 0.26, "#25c79a", "#ffd23a"], [-0.27, 0.085, 0.18, "#ffb921", "#ff72b0"], [-0.06, 0.09, 0.24, "#a85cf0", "#fff1dc"], [0.16, 0.08, 0.19, "#3f9cff", "#ffd23a"], [0.36, 0.08, 0.27, "#ff72b0", "#fff1dc"], [0.58, 0.09, 0.2, "#ffb921", "#ff6250"]] as [number, number, number, string, string][]).forEach(([x, r, h, c, l]) => jar(b, gl, X + x, 2.5, jz, r, h, c, l));
      // the lower plank: heaps left + right of PAL's head, jars behind (all well away from his hands)
      const lz = SHELF_Z + 0.02;
      for (const [x, c] of [[-0.55, "#c9552e"], [0.56, "#2f9f9a"]] as [number, string][]) { b.add(ramp(rbox(0.46, 0.12, 0.42, 0.055, 4), TRS(X + x, 1.04, lz), mul(c, 0.6), c), m); b.add(rbox(0.49, 0.035, 0.45, 0.016, 3), m, TRS(X + x, 1.1, lz), mixH(c, "#ffffff", 0.35)); }
      heap(b, gl, X - 0.55, 1.08, lz + 0.02, 4, 0.054, "#ff9226", 3); heap(b, gl, X + 0.56, 1.08, lz + 0.02, 4, 0.054, "#9be03a", 3, "#2f8a4a");
      // ---- the counter: cream top, a scalloped teal front with a star badge
      b.add(ramp(rbox(4.5, COUNTER_TOP - 0.05, 0.56, 0.12, 4), TRS(X, (COUNTER_TOP - 0.05) / 2, COUNTER_Z), "#b8481f", "#ffa034"), m);
      b.add(ramp(rbox(4.7, 0.11, 0.7, 0.05, 4), TRS(X, COUNTER_TOP + 0.002, COUNTER_Z), "#e0a45e", "#ffe6b4"), m);
      for (let i = 0; i < 15; i++) b.add(ramp(sph(0.165, 0, 0, 0, 1, 0.85, 0.22, 22), TRS(X - 2.17 + i * 0.31, COUNTER_TOP - 0.1, COUNTER_Z + 0.3), i % 2 ? "#1c7f80" : "#d8b070", i % 2 ? "#35c0b0" : "#fff3d8"), m);
      // the counter top: honey boards with a round-dot runner, a low tray of berries (left) + of small buns (right), far from the hands
      const ct = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 0.6), hm("bxCTop", { map: ctex("bxCTop", 2048, 272, (c) => { for (let i = 0; i < 4; i++) { c.fillStyle = i % 2 ? "#efb768" : "#e2a457"; c.fillRect(0, i * 68, 2048, 68); c.fillStyle = "rgba(130,60,30,0.4)"; c.fillRect(0, i * 68, 2048, 5); } for (let i = 0; i < 46; i++) { c.fillStyle = "rgba(150,76,36,0.2)"; c.beginPath(); c.ellipse(2048 * hash2(i, 1), 272 * hash2(i, 2), 40 + 50 * hash2(i, 3), 5, 0, 0, 7); c.fill(); } c.fillStyle = "#35b8ac"; c.beginPath(); c.roundRect(-20, 168, 2090, 78, 8); c.fill(); for (let i = 0; i < 50; i++) { c.fillStyle = "#fff1d0"; c.beginPath(); c.arc(20 + i * 41, 207, 11, 0, 7); c.fill(); } }) })); ct.rotation.x = -Math.PI / 2; ct.position.set(X, COUNTER_TOP + 0.0585, COUNTER_Z); ct.receiveShadow = true; g.add(ct);
      // (the produce heaps + the counter fruit are props': props_bxdress)
      b.add(cylZ(0.17, 0.05, 0, 0, 0, 40), so, TRS(X, 0.5, COUNTER_Z + 0.31), "#ffd23a"); b.add(ringZ(0.17, 0.02), m, TRS(X, 0.5, COUNTER_Z + 0.335), "#fff1dc");
      // pots by the door sides + a ball topiary
      tub(b, m, X + 2.5, -0.15, 0.95, "#ff8a5c", ["#ffd23a", "#fff1dc", "#ff72b0"], LF); tub(b, m, X - 2.5, -0.15, 0.95, "#8a6ae0", ["#ffd23a", "#fff1dc", "#ff72b0"], LF);
    });
    // far clouds: [az, el, w] deg. The block row lives in el 25-37, the sun at az 11 / el 31 (shot 2): all of these keep clear of both.
    this.clouds = new CloudCards(this.root, "bxT", [[-14.5, 19.5, 9], [13.5, 18.2, 8], [-1.5, 13.4, 5.5], [5, 20.2, 4.6], [4.2, 44.8, 7.5], [14, 41.6, 6], [-27, 21, 12], [27, 22, 12], [-40, 18, 14], [40, 19, 14]], 210, 1.2, "#fff4e2", "#ffd9c8", "#e6a6c8");
    this.life = new SkyLife(this.root);
  }
  update(id: number, t: number) {
    this.life.update(id, t * FPS);
    const k = meltAt(t), f = t * FPS, du = id === 2 ? k1(f, [[218, 0], [236, 1]]) : 0;
    for (const p of this.parts) { const u = clamp01((k - p.d * 0.25) / (1 - p.d * 0.25)), e = u * u; p.g.visible = u < 0.995; p.g.position.y = -p.h * e; p.g.scale.set(1 + 0.12 * e, 1 - 0.35 * e, 1); }
    const hook = id === 1 || f >= BEAT.loopCut; this.clouds.show(9, !hook); this.clouds.update(f >= 564 ? f - TOTAL : f, new THREE.Color(1, 1, 1).lerp(new THREE.Color("#a070c8"), 0.85 * du), clamp01(1 - 1.6 * k)); this.clouds.g.position.y = -30 * k * k;
  }
}
