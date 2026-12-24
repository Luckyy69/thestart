// OWNER: lead (sets). THE SQUARE in late golden sun: warm paving, one long low verdigris wall (the partner stands on it), four broad rose steps full of pigeons, a rose house (with the poster wall), a cream house, a hazy clock house far away. Large calm colour shapes, square ends everywhere.
import * as THREE from "three";
import { Bat, TRS } from "./pi_bat";
import { cleanMat, texMat, tintMat } from "./pi_mat";
import { canvasTex } from "./pi_pkit";
import { outline } from "./pi_line";
import { blk } from "./pi_blk";
import { ramp } from "./pi_skit";
import { FONT } from "./pi_geo";
import { NOINK } from "../bridge/ink";
import { WALL, STEPS, POSTER, posterAt } from "./story";
/** a big square window: frame, pane, one broad sill */
export const windowB = (b: Bat, x: number, y: number, w: number, h: number, z: number, frame: string, pane: [string, string], m: THREE.Material = cleanMat(), sill = true) => { const C = cleanMat(); blk(b, x - w / 2 - 0.1, x + w / 2 + 0.1, y - 0.1, y + h + 0.1, z - 0.05, z + 0.07, frame, 0.03, C, 2); blk(b, x - w / 2, x + w / 2, y, y + h, z, z + 0.1, pane, 0.02, m, 2); if (sill) blk(b, x - w / 2 - 0.2, x + w / 2 + 0.2, y - 0.24, y - 0.08, z - 0.05, z + 0.24, frame, 0.03, C, 2); };
/** the clock house: broad, square, a flat roof, one square clock */
export const clockHouse = (R: THREE.Object3D, x: number, y0: number, z: number, w: number, h: number, c: [string, string], roof: string, face = 0.36, cast = false) => {
  const b = new Bat(), C = cleanMat(); b.add(ramp(new THREE.BoxGeometry(w, h, w * 0.7), TRS(x, y0 + h / 2, z), c[0], c[1]), C); b.add(ramp(new THREE.BoxGeometry(w * 1.1, h * 0.07, w * 0.8), TRS(x, y0 + h, z), roof, roof), C); outline(b.build(R, cast), 0.05);
  const map = canvasTex("piClock", 512, 512, (g) => { g.beginPath(); g.roundRect(14, 14, 484, 484, 60); g.fillStyle = "#fff4d0"; g.fill(); g.lineWidth = 26; g.strokeStyle = "#2a1c4a"; g.stroke(); g.lineCap = "square"; g.strokeStyle = "#2a1c4a"; for (let i = 0; i < 4; i++) { g.save(); g.translate(256, 256); g.rotate((i * Math.PI) / 2); g.lineWidth = 34; g.beginPath(); g.moveTo(0, -196); g.lineTo(0, -176); g.stroke(); g.restore(); } g.lineCap = "round"; g.lineWidth = 34; g.beginPath(); g.moveTo(256, 256); g.lineTo(256, 130); g.stroke(); g.lineWidth = 40; g.beginPath(); g.moveTo(256, 256); g.lineTo(338, 306); g.stroke(); });
  const q = new THREE.Mesh(new THREE.PlaneGeometry(w * face, w * face), new THREE.MeshBasicMaterial({ map, transparent: true, fog: true })); q.position.set(x, y0 + h * 0.72, z + w * 0.351); q.layers.set(NOINK); q.renderOrder = 1; R.add(q); return q;
};
const posterMap = () => canvasTex("piPoster", 1160, 1100, (g) => {
  g.fillStyle = "#fff1c9"; g.fillRect(0, 0, 1160, 1100); g.lineWidth = 26; g.strokeStyle = "#2a1c4a"; g.strokeRect(38, 38, 1084, 1024); g.fillStyle = "#e0344e"; g.fillRect(51, 51, 1058, 262); g.font = `900 206px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = "#ffffff"; g.fillText("MISSING", 580, 192, 960);
  // the outline of a small square pigeon (its tuft is there for everybody to see) and one big question mark
  g.save(); g.translate(580, 1010); g.fillStyle = "#5b6fa6"; g.strokeStyle = "#2a1c4a"; g.lineWidth = 22; g.lineJoin = "round"; const rr = (x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke(); g.fill(); };
  for (const s of [-1, 1]) rr(s * 110 - 58, -40, 116, 40, 12); for (const [x, y, h, a] of [[-34, -585, 60, -0.5], [34, -585, 60, 0.5], [0, -590, 76, 0]]) { g.save(); g.translate(x, y); g.rotate(a); g.beginPath(); g.roundRect(-24, -h, 48, h + 30, 8); g.stroke(); g.fill(); g.restore(); }
  rr(-270, -400, 540, 372, 110); rr(-205, -585, 410, 270, 90); g.fillRect(-190, -400, 380, 120); g.fillStyle = "#ffd23a"; g.font = `900 400px ${FONT}`; g.lineWidth = 46; g.strokeText("?", 0, -290); g.fillText("?", 0, -290); g.restore();
});
export class Square {
  root = new THREE.Group(); private poster = new THREE.Group(); private pm: THREE.Mesh;
  constructor() {
    const R = this.root, C = cleanMat(); R.add(this.poster);
    // the paving: one calm warm field of very broad slabs
    { const m = texMat(canvasTex("piPave", 512, 512, (g) => { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = (i + j) % 2 ? "#f2b06e" : "#f8bd7c"; g.fillRect(i * 256, j * 256, 256, 256); } }, true)), g = new THREE.PlaneGeometry(36, 24), uv = g.getAttribute("uv"); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 5.6 + 0.3, uv.getY(i) * 3.8 + 0.2); const o = new THREE.Mesh(g, m); o.rotation.x = -Math.PI / 2; o.position.set(0, 0, 3); o.receiveShadow = true; o.frustumCulled = false; R.add(o); }
    // THE WALL
    { const b = new Bat(); blk(b, -7, 7, 0, WALL.y - 0.1, WALL.z0 + 0.06, WALL.z1 - 0.05, ["#1f8f84", "#3fb8a0"], 0.02, C, 2); blk(b, -7.05, 7.05, WALL.y - 0.12, WALL.y, WALL.z0, WALL.z1, ["#ffe2a8", "#fff0c4"], 0.035, C, 3); outline(b.build(R, true), 0.004); }
    // THE STEPS
    { const b = new Bat(), col: [string, string][] = [["#d89a70", "#f4c08c"], ["#cc8c68", "#ecb484"], ["#d89a70", "#f4c08c"], ["#cc8c68", "#ecb484"]]; STEPS.forEach(([y, z1, z0, w], i) => { blk(b, -w, w, 0, y - 0.08, z0, z1, col[i], 0.02, C, 2); blk(b, -w - 0.04, w + 0.04, y - 0.1, y, z0 - 0.05, z1 + 0.05, ["#ffb892", "#ffc8a0"], 0.03, C, 3); }); outline(b.build(R, true), 0.004); }
    // THE ROSE HOUSE (left) with one plain wall for the poster, THE CREAM HOUSE (right)
    { const b = new Bat(), z = POSTER.z - 0.05; blk(b, -13, -2.15, 0, 7.0, z - 5, z, ["#c4485e", "#ec7f72"], 0.03, C, 2); blk(b, -13.3, -1.95, 7.0, 7.5, z - 5.2, z + 0.25, ["#ffd8a0", "#ffe8b8"], 0.05, C, 3); windowB(b, -7.2, 3.4, 1.5, 1.7, z, "#ffe0a8", ["#2f6a8a", "#4a94a8"]); blk(b, -13.1, -2.05, 5.42, 5.72, z - 0.2, z + 0.12, ["#ffd8a0", "#ffe8b8"], 0.04, C, 3); blk(b, -4.9, -4.0, 7.45, 8.0, z - 3, z - 1.8, ["#8a3458", "#b84a64"], 0.05, C, 2); outline(b.build(R, true), 0.03);
      const q = new Bat(); blk(q, 2.35, 13, 0, 5.6, z - 5, z, ["#f0b86a", "#ffe0a0"], 0.03, C, 2); blk(q, 2.15, 13.3, 5.6, 6.1, z - 5.2, z + 0.25, ["#2f9a8a", "#54bca2"], 0.05, C, 3); for (const x of [4.2, 7.0]) windowB(q, x, 3.0, 1.5, 1.6, z, "#ffffff", ["#3a7a94", "#5aa4b0"]); blk(q, 5.2, 6.8, 6.05, 6.8, z - 3.2, z - 1.8, ["#c85a52", "#e8806a"], 0.05, C, 2); outline(q.build(R, true), 0.03); }
    // far away: two low hazy sheets of roofs, the clock house between them
    { const b = new Bat(); b.add(ramp(new THREE.BoxGeometry(60, 7, 10), TRS(-34, 2.2, -62), "#e88a78", "#ffb088"), C); b.add(ramp(new THREE.BoxGeometry(60, 5, 10), TRS(36, 2.2, -58), "#e88a78", "#ffb48c"), C); b.build(R).forEach((m) => m.layers.set(NOINK)); clockHouse(R, 17.5, 0, -66, 10, 13, ["#e07e7a", "#f8a080"], "#c86a7c"); }
    // THE POSTER: a flat sheet that slides down flat on the wall from behind the eaves
    this.pm = new THREE.Mesh(new THREE.PlaneGeometry(POSTER.w, POSTER.h), tintMat(posterMap())); this.pm.layers.set(NOINK); this.pm.receiveShadow = true;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(POSTER.w + 0.09, POSTER.h + 0.09), new THREE.MeshBasicMaterial({ color: "#1c1433" })); back.position.z = -0.015; back.layers.set(NOINK); this.poster.add(this.pm, back);
  }
  update(f: number) { const p = posterAt(f), H = POSTER.h; this.poster.visible = p.k > 0.001; this.poster.position.set(POSTER.x, POSTER.y + (1 - Math.min(1.03, p.k)) * (H + 0.6), POSTER.z + 0.05); this.poster.rotation.z = p.sw; this.poster.scale.setScalar(1 + 0.05 * p.big); }
}
