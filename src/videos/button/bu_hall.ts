// OWNER: lead (sets). THE CONTROL HALL: three big square machines with calm square eyes turn huge light tiles: red, green, red. Nobody looks at the small cabinet whose lamp blinks and blinks.
import * as THREE from "three";
import { Bat, TRS } from "./bu_bat";
import { cleanMat, glowMat } from "./bu_mat";
import { rbox } from "./bu_pkit";
import { blk } from "./bu_blk";
import { outline, card } from "./bu_line";
import { NOINK } from "../bridge/ink";
import { Cab, sheet } from "./bu_cab";
import { strip, fieldTex } from "./bu_city";
import { Glows, Pool } from "./bu_glow";
import { HALL, TILE_F, tilesAt, ring, win, lidEnv, cycSin } from "./story";
type Mach = { g: THREE.Group; head: THREE.Group; eyes: THREE.Group[]; lids: THREE.Mesh[]; s: number };
export class Hall {
  root = new THREE.Group(); private M: Mach[] = []; private tiles: THREE.Group[] = []; private cab: Cab; private gl: Glows; private fl: Pool;
  constructor() {
    const R = this.root, C = cleanMat(), G = glowMat(0.22), f = new Bat(), b = new Bat(); R.position.set(...HALL);
    strip(f, -6, 6, -4, 5, 0, "#1c7a94"); for (let i = 0; i < 3; i++) strip(f, -6, 6, 0.55 + i * 1.1, 0.95 + i * 1.1, 0.002, "#2690a6"); { const w = new THREE.PlaneGeometry(12, 7, 8, 5); w.translate(0, 3.5, -2.6); f.add(w, C, undefined, "#17657e"); } f.build(R, false, NOINK);
    for (const x of [-2.45, 2.45]) blk(b, x - 0.75, x + 0.75, 0, 6, -2.7, -2.2, ["#125068", "#1f86a0"], 0.08, C, 3); blk(b, -6, 6, 1.72, 1.86, -2.7, -2.0, ["#1f86a0", "#35b0bc"], 0.04, C, 3); outline(b.build(R, true), 0.01, 1);
    // the tiles: red on one side, green on the other
    for (let i = 0; i < 3; i++) { const g = new THREE.Group(), q = new Bat(); q.add(rbox(0.86, 0.86, 0.14, 0.05, 4), C, TRS(0, 0, 0), "#1a1850"); outline(q.build(g, true), 0.006); for (const s of [0, 1]) { const m = new THREE.Mesh(card(0.74, 0.74, 0.05), new THREE.MeshBasicMaterial({ map: fieldTex(!!s, true), fog: false })), uv = m.geometry.getAttribute("uv"), p = m.geometry.getAttribute("position"); for (let k = 0; k < uv.count; k++) uv.setXY(k, p.getX(k) / 0.74 + 0.5, p.getY(k) / 0.74 + 0.5); m.layers.set(NOINK); if (s) m.rotation.x = Math.PI; m.position.z = s ? -0.073 : 0.073; g.add(m); } g.position.set((i - 1) * 0.93, 2.52, -1.55); R.add(g); this.tiles.push(g); }
    for (const [x, z, s] of [[0, 0, 1], [-0.86, -0.75, 0.94], [0.86, -0.75, 0.94]] as [number, number, number][]) this.M.push(this.mach(x, z, s, G));
    this.cab = new Cab(R); this.cab.root.position.set(-0.52, 0, 0.95); this.cab.root.scale.setScalar(0.52); this.cab.root.rotation.y = 0.35;
    this.gl = new Glows(R, [0, 1, 2].map((i) => ({ p: new THREE.Vector3((i - 1) * 0.93, 2.52, -1.4), s: 1.9 })), 0.2, true); this.fl = new Pool(R);
  }
  private mach(x: number, z: number, s: number, G: THREE.Material): Mach {
    const g = new THREE.Group(), head = new THREE.Group(), b = new Bat(), h = new Bat(), fl = new Bat(), hf = new Bat(), W: [string, string] = ["#a8c8dc", "#f4fcff"]; blk(b, -0.36, 0.36, 0.06, 0.98, -0.28, 0.28, W, 0.07, G, 5); blk(b, -0.4, 0.4, 0, 0.12, -0.32, 0.32, ["#2a4a8c", "#3a6ab8"], 0.04, G, 4); blk(b, -0.2, 0.2, 0.94, 1.1, -0.18, 0.18, "#3a6ab8", 0.03, G, 3); outline(b.build(g, true), 0.005);
    sheet(fl, 0.5, 0.42, 0.06, 0, 0.6, 0.282, "#2ac4b8", 0.012, G); for (let i = 0; i < 3; i++) sheet(fl, 0.105, 0.105, 0.02, -0.14 + i * 0.14, 0.67, 0.29, ["#ffd23c", "#ff6a5a", "#ffffff"][i], 0.006, G); sheet(fl, 0.385, 0.09, 0.02, 0, 0.51, 0.29, "#1a7a90", 0.006, G); fl.build(g, false, NOINK);
    blk(h, -0.35, 0.35, -0.27, 0.27, -0.26, 0.26, W, 0.08, G, 5); blk(h, -0.24, 0.24, 0.25, 0.33, -0.16, 0.16, "#3a6ab8", 0.03, G, 3); outline(h.build(head, true), 0.005); sheet(hf, 0.6, 0.42, 0.07, 0, 0.01, 0.262, "#173a5c", 0.01, G); hf.build(head, false, NOINK); const m0 = new Bat(); m0.add(card(0.16, 0.024, 0.01), G, TRS(0, -0.142, 0.268), "#a8f4ff"); m0.build(head, false, NOINK);
    const eyes: THREE.Group[] = [], lids: THREE.Mesh[] = []; for (const e of [-1, 1]) { const w = new THREE.Mesh(card(0.19, 0.19, 0.04), new THREE.MeshBasicMaterial({ color: "#e8ffff", fog: false })); w.position.set(e * 0.135, 0.035, 0.268); w.layers.set(NOINK); head.add(w); const p = new THREE.Group(), k = new THREE.Mesh(card(0.09, 0.09, 0.02), new THREE.MeshBasicMaterial({ color: "#12203c", fog: false })); k.layers.set(NOINK); p.add(k); p.position.set(e * 0.135, 0.035, 0.27); head.add(p); eyes.push(p); const l = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.2), new THREE.MeshBasicMaterial({ color: "#2a6a90", fog: false })); l.layers.set(NOINK); l.position.set(e * 0.135, 0.13, 0.272); l.geometry.translate(0, -0.1, 0); head.add(l); lids.push(l); }
    head.position.y = 1.36; head.rotation.order = "YXZ"; g.add(head); g.position.set(x, 0, z); g.scale.setScalar(s); this.root.add(g); return { g, head, eyes, lids, s };
  }
  update(f: number) {
    this.tiles.forEach((g, i) => { g.rotation.x = Math.PI * tilesAt(f, i - 1); let k = 0; for (const t of TILE_F) k += ring(f, t + 1 + i, 0.05, 3, 0.9); g.scale.setScalar(1 + k); }); const green = Math.round(tilesAt(f)) % 2 === 1; for (let i = 0; i < 3; i++) this.gl.col(i, new THREE.Color(green ? "#20ff90" : "#ff3040"), 0.3); this.gl.commit(true); this.fl.set(new THREE.Vector3(0, 0.01, 0.9), 1.4, 1.2, new THREE.Color(green ? "#20ff90" : "#ff3040"), 0.14);
    this.M.forEach((m, i) => { let up = 0, nod = 0, sq = 0; for (const t of TILE_F) { up += win(f, t - 9, t + 5, 4, 4); nod += 0.13 * win(f, t - 3, t + 1, 3, 4); sq += ring(f, t - 1 + (i ? 1 : 0), -0.05, 3, 0.85); } up = Math.min(1, up); m.g.scale.set(m.s * (1 - 0.5 * sq), m.s * (1 + sq), m.s); m.head.rotation.set(-0.1 * up + nod, [0, 0.2, -0.2][i] * (1 - up) + 0.03 * cycSin(f, 8, i * 0.3), 0); for (const e of [0, 1]) { m.eyes[e].position.x = (e ? 0.135 : -0.135) + [0, 0.02, -0.02][i]; m.eyes[e].position.y = 0.035 + 0.045 * up - 0.01; const l = Math.max(0.24, lidEnv(f, 389 + i * 2, 1, 1, 2), lidEnv(f, 419 + i, 1, 1, 2)); m.lids[e].scale.y = l; } });
    const on = Math.floor((f - 383) / 5) % 2 === 0 ? 1 : 0.15; this.cab.update({ press: 0, rock: 0, sq: 0.03 * (Math.floor((f - 383) / 5) % 2 === 0 ? 1 : 0), lamp: 0 }, 1, on);
  }
}
