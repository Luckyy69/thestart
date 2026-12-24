// OWNER: lead (sets). THE TRAIN FROM OUTSIDE on its viaduct: long emerald carriages with gold bands and big warm square windows; the dining car hangs down at BEAN's end, its other wheels in the air.
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat } from "./ds_mat";
import { rbox } from "./ds_pkit";
import { ramp } from "./ds_skit";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ds_glow";
import { Pano } from "./ds_pano";
import { OUT, TRAIN, trainAt, DS_PAL as P, wayOf } from "./story";
const WX = [-1.24, 0, 1.24], WW = 0.98, WY0 = 1.16, WY1 = 2.12;
export class Train {
  root = new THREE.Group(); private pano: Pano; private car = new THREE.Group(); private sides: THREE.Group[] = []; private warm: THREE.MeshBasicMaterial; private gl: Glows; private arches = new THREE.Group();
  constructor() {
    const R = this.root; R.position.set(...OUT); this.pano = new Pano(R, -14, -0.6, 1.25); this.warm = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
    const inner = new THREE.Group(); inner.position.x = -TRAIN.px; this.carriage(inner, true); this.car.add(inner); this.car.position.x = TRAIN.px; R.add(this.car); for (const s of [-1, 1]) { const g = new THREE.Group(); this.carriage(g, false); g.position.x = s * (TRAIN.L + 0.34); R.add(g); this.sides.push(g); }
    // the viaduct: a calm stone wall with broad square openings far below, a gold-lit rail
    const b = new Bat(), C = cleanMat(); b.add(ramp(rbox(24, 0.3, 2.2, 0.03, 3), TRS(0, -0.17, -0.3), "#6a5ac8", "#8a7ae8"), C); b.rbox(C, 24, 0.07, 0.12, 0.02, TRS(0, 0.02, 0.36), "#c8c0f8", 3); b.add(ramp(rbox(24, 5, 1.6, 0.02), TRS(0, -2.8, -0.5), "#2a2478", "#5a4ab8"), C); b.build(R, true); const a = new Bat(); for (let i = -5; i <= 5; i++) { a.add(ramp(rbox(0.42, 5, 0.3, 0.03, 3), TRS(i * 3.2, -2.8, 0.42), "#342c8a", "#6e5ed0"), C); } for (let i = -5; i <= 5; i++) { a.rbox(C, 2.3, 4, 0.1, 0.05, TRS((i + 0.5) * 3.2, -3.05, 0.32), "#b0a4f4", 4); a.rbox(C, 2.1, 4, 0.1, 0.04, TRS((i + 0.5) * 3.2, -3.17, 0.345), "#1a1658", 4); } a.build(this.arches, true); R.add(this.arches);
    this.gl = new Glows(R, [0, 1, 2, 3, 4].map(() => ({ p: new THREE.Vector3(), s: 2 })), 0.2, true); this.gl.mat.uniforms.uOff.value.set(...OUT);
  }
  private carriage(g: THREE.Group, hero: boolean) {
    const C = cleanMat(), b = new Bat(), n = new Bat(), L = TRAIN.L, y0 = TRAIN.y0, y1 = TRAIN.y1, D = 1.3, z = 0;
    b.add(ramp(rbox(L, WY0 - y0, 0.12, 0.03, 3), TRS(0, (y0 + WY0) / 2, z), "#0a5a50", "#12886a"), C); b.add(ramp(rbox(L, y1 - WY1, 0.12, 0.03, 3), TRS(0, (y1 + WY1) / 2, z), "#12886a", "#1a9c78"), C);
    const xs = [-L / 2, ...WX.flatMap((x) => [x - WW / 2, x + WW / 2]), L / 2]; for (let i = 0; i < xs.length; i += 2) b.rbox(C, xs[i + 1] - xs[i] + 0.01, WY1 - WY0 + 0.04, 0.12, 0.01, TRS((xs[i] + xs[i + 1]) / 2, (WY0 + WY1) / 2, z), "#12886a", 2);
    for (const x of WX) { const t = 0.07; for (const s of [-1, 1]) { b.rbox(C, t, WY1 - WY0 + t, 0.16, 0.02, TRS(x + s * (WW / 2), (WY0 + WY1) / 2, z + 0.01), P.gold, 3); b.rbox(C, WW + t, t, 0.16, 0.02, TRS(x, (WY0 + WY1) / 2 + s * ((WY1 - WY0) / 2), z + 0.01), P.gold, 3); } }
    b.rbox(C, L + 0.04, 0.09, 0.16, 0.025, TRS(0, y0 + 0.4, z + 0.01), P.gold, 3); b.rbox(C, L + 0.04, 0.07, 0.16, 0.025, TRS(0, y1 - 0.06, z + 0.01), P.gold, 3); b.add(ramp(rbox(L + 0.14, 0.34, D + 0.3, 0.15, 6), TRS(0, y1 + 0.14, z - D / 2), "#c81e52", "#ff4f7e"), C); for (const s of [-1, 1]) b.rbox(C, 0.1, y1 - y0, D, 0.02, TRS(s * (L / 2 - 0.05), (y0 + y1) / 2, z - D / 2), "#0a5a50", 2); b.box(C, -L / 2, y0, z - D, L / 2, y0 + 0.08, z, "#0a4a48");
    n.add(ramp(rbox(L - 0.1, y1 - y0, 0.04, 0.01), TRS(0, (y0 + y1) / 2, z - D + 0.1), "#ff9a3a", "#ffd870"), this.warm); n.build(g, false, NOINK);
    // the bogies: broad dark blocks, two flat wheels each, half hidden
    for (const s of [-1, 1]) { b.rbox(C, 1.16, 0.26, 0.3, 0.05, TRS(s * 1.24, y0 - 0.1, z - 0.1), "#2c2350", 4); for (const q of [-1, 1]) { const w = new THREE.CylinderGeometry(0.23, 0.23, 0.12, 40); w.rotateX(Math.PI / 2); b.add(w, C, TRS(s * 1.24 + q * 0.34, 0.27, z - 0.02), "#4a3a80"); const h = new THREE.CylinderGeometry(0.1, 0.1, 0.14, 28); h.rotateX(Math.PI / 2); b.add(h, C, TRS(s * 1.24 + q * 0.34, 0.27, z - 0.015), P.gold); } }
    if (hero) b.rbox(C, 0.9, 0.2, 0.06, 0.03, TRS(0, y0 + 0.19, z + 0.06), P.gold, 3); b.build(g, true);
  }
  update(f: number, cam: THREE.PerspectiveCamera, pal: string[]) {
    const t = trainAt(f); this.pano.update(f, cam, pal, { x: 1.7, y: 5.4, r: 0.95, stars: 1, dx: OUT[0] }); this.car.position.y = t.y; this.car.rotation.z = t.tilt; this.arches.position.x = -((wayOf(120, f) * 3.2) % 3.2); const k = 0.16 + 0.84 * Math.min(1, t.light); this.warm.color.setScalar(k * (t.light > 1.1 ? 1.22 : 1)); this.sides.forEach((s, i) => (s.position.y = f >= 836 ? 0.05 * Math.abs(Math.sin(((f - 837 - i) / 5) * Math.PI)) : 0.008 * Math.sin(f * 0.8 + i * 2)));
    const c = new THREE.Color("#ffb040"); WX.forEach((x, i) => { const X = x - TRAIN.px, Y = 1.65, cs = Math.cos(t.tilt), sn = Math.sin(t.tilt); this.gl.pos(i, new THREE.Vector3(TRAIN.px + X * cs - Y * sn, t.y + X * sn + Y * cs, 0.25), 2.0); this.gl.col(i, c, 0.3 * t.light); }); this.gl.pos(3, new THREE.Vector3(-3.2, 1.65, 0.25), 2.2); this.gl.pos(4, new THREE.Vector3(3.2, 1.65, 0.25), 2.2); this.gl.col(3, c, 0.3 * t.light); this.gl.col(4, c, 0.3 * t.light); this.gl.commit(true);
  }
}
