// OWNER: lead (sets). THE SLEEP LAB (mint + coral, big calm fields): two large square beds with high solid sides, one stands still, one rocks as a whole block. THE SHAFT: the sleeping bed sinks through broad coloured floors down to the darkest blue. THE PICTURE CARDS of the morning.
import * as THREE from "three";
import { Bat, TRS } from "./cd_bat";
import { cleanMat, texMat } from "./cd_mat";
import { canvasTex, rbox } from "./cd_pkit";
import { blk } from "./cd_blk";
import { mixH, ramp } from "./cd_skit";
import { NOINK } from "../bridge/ink";
import { LAB, DEEP, BEDS, bedRock, sinkAt, FLOORS, FLOOR_H, PICS, WRONG, shotAt, whip, smooth, pop, placeOf, RES_Z } from "./story";
type Two = [string, string];
/** one bed: its pivot = the group's origin; the head end stands at the back, the foot end towards us. Only a head ever looks out over the thick flat quilt */
export const bed = (rock: boolean): THREE.Group => {
  const C = cleanMat(), g = new THREE.Group(), b = new Bat(), o = -BEDS.piv, S: Two = rock ? ["#e8505a", "#ff8f78"] : ["#2fae9a", "#8ff0cc"], D = rock ? "#ffd23c" : "#fff0cc", Q: Two = rock ? ["#ff9a5a", "#ffd07a"] : ["#6a8ff0", "#a8ccff"];
  blk(b, -0.44, 0.44, o + 0.1, o + 1.66, -0.64, -0.5, S, 0.05, C, 4); blk(b, -0.47, 0.47, o + 1.6, o + 1.72, -0.67, -0.46, D, 0.04, C, 4);
  for (const s of [-1, 1]) { blk(b, s * 0.44, s * 0.365, o + 0.12, o + 0.99, -0.55, 0.8, S, 0.03, C, 3); blk(b, s * 0.452, s * 0.353, o + 0.96, o + 1.03, -0.5, 0.82, D, 0.025, C, 3); }
  blk(b, -0.44, 0.44, o + 0.12, o + 0.86, 0.74, 0.86, S, 0.04, C, 4); blk(b, -0.46, 0.46, o + 0.82, o + 0.91, 0.72, 0.89, D, 0.03, C, 4); blk(b, -0.3, 0.3, o + 0.3, o + 0.66, 0.84, 0.875, [S[1], mixH(S[1], "#ffffff", 0.3)], 0.03, C, 3);
  blk(b, -0.33, 0.33, o + 0.9, o + 1.54, -0.48, -0.14, ["#dfe4ff", "#ffffff"], 0.13, C, 6);
  // the quilt: one thick flat block, its turned-back edge under the chin
  blk(b, -0.36, 0.36, o + 0.2, o + 0.93, 0.03, 0.74, Q, 0.06, C, 4); blk(b, -0.362, 0.362, o + 0.82, o + 1.005, 0.035, 0.27, ["#ffe6d8", "#ffffff"], 0.07, C, 5);
  if (rock) { const s = new THREE.Shape(), n = 14, y = (x: number) => o + 0.0 + (x * x) / 1.75; s.moveTo(-0.47, y(0.47)); for (let i = 1; i <= n; i++) { const x = -0.47 + (0.94 * i) / n; s.lineTo(x, y(x)); } s.lineTo(0.47, o + 0.2); s.lineTo(-0.47, o + 0.2); s.closePath(); const e = new THREE.ExtrudeGeometry(s, { depth: 1.44, bevelEnabled: false }); b.add(e, C, TRS(0, 0, -0.56), "#ffd23c"); } else blk(b, -0.452, 0.452, o, o + 0.17, -0.6, 0.9, "#fff0cc", 0.03, C, 3);
  b.build(g, true); g.scale.x = 0.9; return g;
};
const card = (kind: string) => canvasTex("cdPic" + kind, 512, 512, (g) => {
  const bg: Record<string, string> = { house: "#ffe27a", star: "#5a4ad8", fish: "#8af0e0", boat: "#ff9ab0", back: "#ff7d6a", blank: "#e8ecff" }; g.fillStyle = "#fffaf0"; g.fillRect(0, 0, 512, 512); g.fillStyle = bg[kind]; g.beginPath(); g.roundRect(34, 34, 444, 444, 40); g.fill(); g.lineJoin = g.lineCap = "round"; g.strokeStyle = "#1c1433"; g.lineWidth = 17; const P = (q: number[][], c: string) => { g.fillStyle = c; g.beginPath(); q.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill(); g.stroke(); };
  if (kind === "house") { P([[136, 250], [376, 250], [376, 420], [136, 420]], "#4a8cf0"); P([[96, 256], [256, 104], [416, 256]], "#e8344e"); P([[206, 316], [306, 316], [306, 420], [206, 420]], "#fff3d0"); }
  if (kind === "star") P(Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 82 : 178; return [256 + Math.cos(a) * r, 272 + Math.sin(a) * r]; }), "#ffd23c");
  if (kind === "fish") { P([[326, 256], [436, 164], [436, 348]], "#ff7a2e"); g.fillStyle = "#ff9a3a"; g.beginPath(); g.ellipse(224, 256, 142, 104, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#1c1433"; g.beginPath(); g.arc(158, 232, 18, 0, 7); g.fill(); }
  if (kind === "boat") { P([[96, 316], [416, 316], [356, 410], [156, 410]], "#7a3adc"); P([[246, 292], [246, 96], [396, 292]], "#ffffff"); P([[216, 292], [216, 140], [116, 292]], "#ffd23c"); }
  if (kind === "back") { g.fillStyle = "#ff9f8a"; for (const [x, y] of [[0, 0], [1, 1]]) g.fillRect(34 + x * 222, 34 + y * 222, 222, 222); }
});
/** a square picture card with two sides; it hangs in the air by itself */
const cardObj = (kind: string, s: number, frame: string): THREE.Group => { const g = new THREE.Group(), b = new Bat(); blk(b, -s / 2 - 0.02, s / 2 + 0.02, -s / 2 - 0.02, s / 2 + 0.02, -0.018, 0.018, frame, 0.017, cleanMat(), 3); b.build(g, true); for (const [k, d] of [[kind, 1], ["back", -1]] as [string, number][]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), texMat(card(k), 0.25)); m.position.z = d * 0.0195; if (d < 0) m.rotation.y = Math.PI; m.layers.set(NOINK); g.add(m); } return g; };
export class Lab {
  root = new THREE.Group(); private bedS = bed(false); private bedR = bed(true); private desk = new THREE.Group(); private nightSky = new THREE.Group(); private sky: THREE.MeshBasicMaterial; private sun: THREE.Mesh; private pics = new THREE.Group(); private cards: THREE.Group[] = []; private one: THREE.Group;
  constructor() {
    const C = cleanMat(), R = this.root, b = new Bat(); R.position.set(...LAB);
    const ft = canvasTex("cdLabFloor", 512, 512, (g) => { g.fillStyle = "#8fe6c8"; g.fillRect(0, 0, 512, 512); g.fillStyle = "#7ad8ba"; g.fillRect(0, 0, 256, 256); g.fillRect(256, 256, 256, 256); }, true), fl = new THREE.PlaneGeometry(9, 8, 6, 6), uv = fl.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 3, uv.getY(i) * 2.7); fl.rotateX(-Math.PI / 2); fl.translate(0, 0, -1.5); const fm = new THREE.Mesh(fl, texMat(ft)); fm.receiveShadow = true; R.add(fm);
    // the back wall round one broad window
    const z = -4.1, W0 = 1.3, y0 = 1.72, y1 = 3.0, wl: Two = ["#5accac", "#a8f4d8"]; blk(b, -4.5, 4.5, 0, y0, z - 0.2, z, ["#ff7d6a", "#ffa890"], 0.02); blk(b, -4.5, 4.5, y1, 5, z - 0.2, z, wl, 0.02); for (const s of [-1, 1]) blk(b, s * W0, s * 4.5, y0 - 0.02, y1 + 0.02, z - 0.2, z, wl, 0.02); for (const [y, h] of [[y0, 0.12], [y1, 0.12]]) blk(b, -W0 - 0.12, W0 + 0.12, y - h / 2, y + h / 2, z - 0.1, z + 0.12, "#fff6e4", 0.03); for (const s of [-1, 1]) blk(b, s * W0 - 0.06, s * W0 + 0.06, y0, y1, z - 0.1, z + 0.12, "#fff6e4", 0.03); b.build(R, true);
    this.sky = new THREE.MeshBasicMaterial({ color: "#2a3a9a", fog: false }); const sp = new THREE.Mesh(new THREE.PlaneGeometry(6, 4), this.sky); sp.position.set(0, 2.4, z - 1.2); sp.layers.set(NOINK); R.add(sp); this.sun = new THREE.Mesh(new THREE.CircleGeometry(0.42, 48), new THREE.MeshBasicMaterial({ color: "#fff2b0", fog: false })); this.sun.position.set(-0.72, 2.1, z - 1.1); this.sun.layers.set(NOINK); R.add(this.sun);
    { const mm = new THREE.MeshBasicMaterial({ color: "#fff2c4", fog: false }), sm = new THREE.MeshBasicMaterial({ color: "#8a9cf4", fog: false }), m = new THREE.Mesh(new THREE.CircleGeometry(0.3, 48), mm); m.position.set(0.62, 2.5, z - 1.1); this.nightSky.add(m); for (const [x, y, s] of [[-0.3, 2.6, 0.13], [0.12, 2.3, 0.09], [1.12, 2.2, 0.11]]) { const q = new THREE.Mesh(new THREE.PlaneGeometry(s, s), sm); q.position.set(x, y, z - 1.1); q.rotation.z = Math.PI / 4; this.nightSky.add(q); } this.nightSky.traverse((o) => o.layers.set(NOINK)); R.add(this.nightSky); }
    this.bedS.position.set(BEDS.still, BEDS.piv, BEDS.z); this.bedR.position.set(BEDS.rock, BEDS.piv, BEDS.z); R.add(this.bedS, this.bedR);
    { const d = new Bat(); blk(d, -2.4, 2.4, 0, 0.72, -0.72, -0.34, ["#1f9c92", "#4fd8bc"], 0.03); blk(d, -2.45, 2.45, 0.7, 0.8, -0.78, -0.28, "#fffaf0", 0.035, C, 4); blk(d, -2.4, 2.4, 0.18, 0.3, -0.4, -0.325, "#ff7d6a", 0.01); d.build(this.desk, true); R.add(this.desk); }
    PICS.forEach((q) => { const g = cardObj(q.k, 0.23, "#1fbf6a"); this.pics.add(g); this.cards.push(g); }); this.one = cardObj("blank", 0.27, "#ff7d6a"); { const m = this.one.children.find((o) => o instanceof THREE.Mesh && (o as THREE.Mesh).position.z > 0.019) as THREE.Mesh; m.material = texMat(card("back"), 0.25); } R.add(this.pics, this.one);
  }
  update(id: number, f: number) {
    const am = id > 10; this.desk.visible = id !== 9; this.desk.position.z = am ? 0 : RES_Z + 1.3; this.desk.position.y = am ? 0.22 : 0.06; this.bedR.rotation.z = -bedRock(f); this.sky.color.set(am ? "#ffc46a" : "#2f3fa8"); this.sun.visible = am; this.nightSky.visible = !am; this.pics.visible = am; this.one.visible = id === 12; if (!am) return; const p = placeOf("gran", f)!;
    PICS.forEach((q, i) => { const g = this.cards[i], u = whip(f, q.f - 6, 8, 0.03, 0.06), c = id === 11 ? 0 : 0.42 + 0.58 * whip(f, 439, 8, 0.04, 0.06), qx = [-0.127, -0.127, 0.127, 0.127][i], qy = [1.86, 2.115, 2.115, 1.86][i]; g.position.set(p[0] - LAB[0] + q.x * 1.06 * (1 - c) + qx * c, (q.y + 0.12) * (1 - c) + (qy + 0.16) * c + 0.01 * Math.sin(f * 0.16 + i), -1.35); g.rotation.set(0, Math.PI * (1 - (f >= q.f + 40 ? 1 : u)), q.rz * (1 - 0.8 * c)); g.scale.setScalar(1 + 0.12 * Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, (f - q.f + 1) / 6))))); });
    if (id === 12) { let a = 0; for (const t of WRONG) a += Math.PI * whip(f, t, 8, 0.02, 0.05); const b0 = placeOf("biz", f)!; this.one.position.set(b0[0] - LAB[0] + 0.0, 2.06 + 0.014 * Math.sin(f * 0.2), -1.35); this.one.rotation.set(0, a, 0.05 * Math.sin(f * 0.2)); }
  }
}
/** THE SHAFT of deep sleep */
export class Shaft {
  root = new THREE.Group(); private bed = bed(true); private floors = new THREE.Group();
  constructor() {
    const C = cleanMat(), b = new Bat(), c: Two[] = [["#ff8f78", "#ffb89a"], ["#e85a86", "#ff8fa8"], ["#a84ac8", "#d07ae8"], ["#5a48d8", "#8a78f4"], ["#2f48c0", "#4a6ae8"], ["#1c2c8c", "#2c48b4"], ["#101a5c", "#18297c"]]; this.root.position.set(...DEEP);
    for (let j = -2; j <= FLOORS; j++) { const q = c[Math.max(0, j)], y1 = -j * FLOOR_H, y0 = y1 - FLOOR_H; b.add(ramp(rbox(9, FLOOR_H + 0.02, 0.3, 0.01, 2), TRS(0, (y0 + y1) / 2, -1.5), q[0], q[1]), C); }
    // one broad band across the wall between two floors, flat sheets: clean lines however fast they pass
    { const fl = new Bat(), sh = (y: number, h: number, dz: number, col: string) => { const g = new THREE.PlaneGeometry(9, h); g.translate(0, y, -1.35 + dz); fl.add(g, C, undefined, col); }; for (let j = -2; j < FLOORS; j++) { const y = -(j + 1) * FLOOR_H; sh(y, 0.5, 0.01, "#160c2c"); sh(y, 0.45, 0.02, mixH(c[Math.max(0, j)][1], "#ffffff", 0.35)); sh(y - 0.13, 0.19, 0.03, mixH(c[Math.max(0, j) + 1][1], "#ffffff", 0.1)); }
      for (const [x, y, r] of [[-0.74, 1.72, 0.1], [0.76, 1.5, 0.12], [-0.8, 0.95, 0.12], [0.8, 0.72, 0.09]]) { const g = new THREE.PlaneGeometry(2 * r, 2 * r); g.rotateZ(Math.PI / 4); g.translate(x, -FLOORS * FLOOR_H + y, -1.3); fl.add(g, C, undefined, "#7a90f4"); } fl.build(this.floors, false, NOINK); }
    // the ground: the broad darkest blue
    const y = -FLOORS * FLOOR_H; void y; blk(b, -4.5, 4.5, -FLOORS * FLOOR_H - 1.5, -FLOORS * FLOOR_H, -1.4, 3, ["#0c1450", "#22389c"], 0.08, C, 4); b.build(this.floors, true); this.root.add(this.floors); this.bed.position.set(0, BEDS.piv, 0); this.root.add(this.bed); void smooth; void pop; void shotAt;
  }
  update(f: number) { this.floors.position.y = sinkAt(f) + BEDS.piv + 0.2; this.bed.rotation.z = -bedRock(f); }
}
