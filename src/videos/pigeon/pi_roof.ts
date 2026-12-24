// OWNER: lead (sets). THE ROOFTOPS: a broad flat roof, one low wide chimney block (the partner stands on it), calm house blocks to the horizon, the big square clock house. The sun slips behind it, the city turns blue, square windows light up row by row.
import * as THREE from "three";
import { Bat, TRS } from "./pi_bat";
import { cleanMat, tintMat } from "./pi_mat";
import { rbox } from "./pi_pkit";
import { outline } from "./pi_line";
import { blk } from "./pi_blk";
import { ramp } from "./pi_skit";
import { Glows } from "./pi_glow";
import { clockHouse } from "./pi_square";
import { WALL, ROOF, rowAt, lampAt } from "./story";
export class Roof {
  root = new THREE.Group(); private rows: THREE.MeshLambertMaterial[] = []; private lamp = tintMat(); private gl: Glows; private rg: Glows; private n: number[] = [];
  constructor() {
    const R = this.root, C = cleanMat(); R.position.set(...ROOF);
    { const b = new Bat(); blk(b, -9, 9, -1.2, 0, -4.2, 6, ["#c85a6a", "#f0a070"], 0.03, C, 2); blk(b, -9, 9, 0, 0.42, -4.2, -3.8, ["#f8c070", "#ffe0a0"], 0.04, C, 3); outline(b.build(R, true), 0.004);
      const q = new Bat(); blk(q, -0.12, 1.9, 0, WALL.y - 0.1, WALL.z0 + 0.04, WALL.z1 - 0.05, ["#1f8f84", "#3fb8a0"], 0.03, C, 2); blk(q, -0.2, 1.98, WALL.y - 0.12, WALL.y, WALL.z0 - 0.03, WALL.z1, ["#ffe2a8", "#fff0c4"], 0.035, C, 3); outline(q.build(R, true), 0.004);
      // the lamp: a broad square lantern on a low block
      const l = new Bat(); blk(l, -1.55, -0.95, 0, 0.72, -2.3, -1.7, ["#8a3458", "#b84a64"], 0.04, C, 3); outline(l.build(R, true), 0.004); const k = new Bat(); k.add(rbox(0.5, 0.42, 0.42, 0.06, 4), this.lamp, TRS(-1.25, 0.94, -2)); outline(k.build(R), 0.004); }
    this.gl = new Glows(R, [{ p: new THREE.Vector3(-1.25, 0.94, -1.7), s: 2.6 }], 0.3, true);
    // the city: calm broad blocks with flat roofs, colder and paler with the distance
    const H = (x: number, y1: number, z: number, w: number, d: number, c: [string, string], roof: string, k = 0.04) => { const b = new Bat(); b.add(ramp(new THREE.BoxGeometry(w, y1 + 16, d), TRS(x, (y1 - 16) / 2, z), c[0], c[1]), C); b.add(ramp(new THREE.BoxGeometry(w * 1.05, 0.5 + 0.02 * w, d * 1.05), TRS(x, y1, z), roof, roof), C); outline(b.build(R, true), k); };
    H(-6.8, 1.15, -15, 8.4, 6, ["#c4485e", "#e87a70"], "#ffd8a0"); H(6.9, 1.7, -17, 8.6, 6, ["#e8a860", "#ffd898"], "#4ab09a"); H(0.4, -1.0, -21, 6.4, 6, ["#2f8f8a", "#5ab8a0"], "#ffe0a8");
    H(-17, 3.4, -44, 18, 8, ["#d86a70", "#f09078"], "#ffcf98", 0.06); H(17.5, 2.6, -48, 17, 8, ["#c86478", "#f08c7c"], "#ffd09a", 0.06); H(0, 0.6, -40, 14, 6, ["#e8907a", "#ffb890"], "#e8788a", 0.06);
    clockHouse(R, 2.6, -12, -70, 19, 33, ["#c8607c", "#f08c80"], "#ffd09a", 0.3);
    // the windows: big squares in rows, one material per row (0 = the lowest)
    for (let i = 0; i < 4; i++) { this.rows.push(tintMat()); }
    const W = (x: number, y: number, z: number, s: number, r: number) => { const b = new Bat(); b.add(new THREE.BoxGeometry(s, s, 0.08), this.rows[r], TRS(x, y, z)); outline(b.build(R), 0.02, 0.8); pts.push({ p: new THREE.Vector3(x, y, z + 0.4), s: s * 3 }); this.n.push(r); }; const pts: { p: THREE.Vector3; s: number }[] = [];
    [[-9.4, 0], [-7.4, 0], [-5.4, 0], [-3.7, 0]].forEach(([x]) => { W(x, -2.6, -11.9, 1.0, 0); W(x, -0.55, -11.9, 1.0, 1); }); [[4.0, 0], [6.0, 0], [8.0, 0]].forEach(([x]) => { W(x, -2.2, -13.9, 1.0, 0); W(x, -0.1, -13.9, 1.0, 1); });
    for (const x of [-14.5, -11, 11.6, 15.2]) { W(x, 0.4, x < 0 ? -39.9 : -43.9, 1.9, 2); } for (const x of [-4, 0, 4]) W(x, -1.4, -36.9, 1.7, 2); [-0.4, 3.6, 7.6].forEach((r, i) => { for (const x of [-3.7, 0.5, 4.7, 8.9]) W(x, r, -63.2, 2.3, i + 1); }); for (const x of [-3.7, 8.9]) W(x, 11.8, -63.2, 2.3, 3);
    this.rg = new Glows(R, pts, 0.3, true);
  }
  update(f: number) {
    const dk = new THREE.Color("#8a5a78"), hot = new THREE.Color("#ffcf6a"); this.rows.forEach((m, i) => { const k = rowAt(f, i), u = Math.min(1, k); m.color.copy(dk).lerp(hot, u); m.emissive.set("#ffb040").multiplyScalar(0.62 * k); }); this.n.forEach((r, i) => this.rg.col(i, new THREE.Color("#ff9a40"), 0.2 * rowAt(f, r))); this.rg.commit(rowAt(f, 0) > 0);
    const k = lampAt(f), u = Math.min(1, k); this.lamp.color.set("#e8a080").lerp(new THREE.Color("#ffe08a"), u); this.lamp.emissive.set("#ffc050").multiplyScalar(0.8 * k); this.gl.col(0, new THREE.Color("#ffa040"), 0.5 * k); this.gl.commit(k > 0.01);
  }
}
