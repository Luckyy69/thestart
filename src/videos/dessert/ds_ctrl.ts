// OWNER: lead (sets). THE CONTROL ROOM: deep blue walls, one big window past which four giant tastes thunder (red, green, blue, yellow), the gauge above it, and on the broad dais the giant square red button: RESET. A cake falls on it.
import * as THREE from "three";
import { Bat, TRS } from "./ds_bat";
import { cleanMat, glowMat } from "./ds_mat";
import { rbox, canvasTex } from "./ds_pkit";
import { ramp } from "./ds_skit";
import { NOINK } from "../bridge/ink";
import { Glows } from "./ds_glow";
import { Cake, dish, DishK } from "./ds_food";
import { Gauge } from "./ds_gauge";
import { sign } from "./ds_geo";
import { CTRL, DAIS, BUTTON, TASTES, tasteX, flashAt, buttonAt, BEAT, ring } from "./story";
export class Ctrl {
  root = new THREE.Group(); private win: THREE.MeshBasicMaterial; private tastes: THREE.Group[] = []; private btn = new THREE.Group(); private cake: Cake; private gauge: Gauge; private lamps: THREE.InstancedMesh; private lp: [number, number][] = []; private gl: Glows;
  constructor() {
    const R = this.root, C = cleanMat(), b = new Bat(); R.position.set(...CTRL); const ZW = -1.5, y0 = 1.32, y1 = 2.12, w = 2.5;
    b.add(ramp(rbox(9, y0 + 1, 0.2, 0.01), TRS(0, (y0 - 1) / 2, ZW), "#1c2a90", "#2a44c0"), C); b.add(ramp(rbox(9, 2.4, 0.2, 0.01), TRS(0, y1 + 1.2, ZW), "#2a44c0", "#1c2a90"), C); for (const s of [-1, 1]) { b.rbox(C, 2, y1 - y0 + 0.2, 0.2, 0.01, TRS(s * (w / 2 + 1), (y0 + y1) / 2, ZW), "#2a44c0", 2); b.rbox(C, 0.12, y1 - y0 + 0.24, 0.24, 0.04, TRS(s * (w / 2 + 0.05), (y0 + y1) / 2, ZW + 0.06), "#ffc23a", 4); } for (const y of [y0 - 0.05, y1 + 0.05]) b.rbox(C, w + 0.24, 0.12, 0.24, 0.04, TRS(0, y, ZW + 0.06), y > 2 ? "#ffc23a" : "#d8862a", 4);
    // the dais: a broad violet block with a gold edge (its plain front = the calm strip)
    b.add(ramp(rbox(5, DAIS.top + 0.6, DAIS.z1 - DAIS.z0, 0.03, 3), TRS(0, (DAIS.top - 0.6) / 2, (DAIS.z0 + DAIS.z1) / 2), "#5a1fa8", "#9048ec"), C); b.rbox(C, 5.1, 0.06, DAIS.z1 - DAIS.z0 + 0.1, 0.025, TRS(0, DAIS.top - 0.02, (DAIS.z0 + DAIS.z1) / 2), "#ffc23a", 4); b.rbox(C, BUTTON.w + 0.2, 0.09, BUTTON.d + 0.16, 0.03, TRS(BUTTON.x, DAIS.top + 0.03, BUTTON.z), "#3a2a7a", 4); for (let i = -5; i <= 5; i++) { b.rbox(C, 0.36, 0.3, 0.06, 0.04, TRS(i * 0.48, DAIS.top - 0.56, DAIS.z1 + 0.005), "#ffc23a", 4); b.rbox(C, 0.26, 0.2, 0.06, 0.03, TRS(i * 0.48, DAIS.top - 0.56, DAIS.z1 + 0.02), "#7a3ad0", 4); } b.build(R, true);
    this.win = new THREE.MeshBasicMaterial({ color: "#1a1450", fog: false }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, y1 - y0), this.win); m.position.set(0, (y0 + y1) / 2, ZW - 0.9); m.scale.set(1.9, 1.9, 1); m.layers.set(NOINK); R.add(m);
    (["layer", "jelly", "berry", "wedge"] as DishK[]).forEach((k, i) => { const g = new THREE.Group(), c = TASTES[i][1], q = new Bat(), G = glowMat(0.3); void k; void dish; /* one huge square taste in ONE colour */ q.add(ramp(rbox(0.96, 0.78, 0.5, 0.1, 6), TRS(0, 0.39, 0), c, c), G); q.rbox(G, 1.02, 0.17, 0.56, 0.07, TRS(0, 0.72, 0), "#ffffff", 5); for (const [x, y, s] of [[-0.28, 0.4, 0.16], [0.18, 0.24, 0.13], [0.3, 0.48, 0.12], [-0.1, 0.16, 0.1]]) q.rbox(G, s, s, 0.03, 0.02, TRS(x, y, 0.25), ["#ffd0d8", "#c8ffd8", "#cfe4ff", "#fff6c0"][i], 2); q.build(g, true); g.position.set(0, y0 + 0.1, ZW - 0.5); g.scale.setScalar(0.84); R.add(g); this.tastes.push(g); });
    // THE BUTTON
    const q = new Bat(), B = BUTTON; q.add(ramp(rbox(B.w, B.h, B.d, 0.07, 6), TRS(0, B.h / 2, 0), "#c8102e", "#ff3b4a"), glowMat(0.16)); q.rbox(C, B.w - 0.14, 0.02, B.d - 0.14, 0.008, TRS(0, B.h, 0), "#ff6a70", 2); q.build(this.btn, true); const f = new THREE.Mesh(new THREE.PlaneGeometry(B.w - 0.06, 0.2), new THREE.MeshBasicMaterial({ map: canvasTex("dsReset", 1024, 325, (g) => { g.clearRect(0, 0, 1024, 325); sign(g, "RESET", 512, 176, 292, "#ffffff", "#7a0a2a", 0.13, 960); }), transparent: true, depthWrite: false, fog: false })); f.position.set(0, B.h - 0.135, B.d / 2 + 0.006); f.layers.set(NOINK); f.renderOrder = 3; this.btn.add(f); this.btn.position.set(B.x, DAIS.top + 0.05, B.z); R.add(this.btn);
    this.cake = new Cake(R); this.gauge = new Gauge(R, [0.36, 2.53, ZW + 0.2], 1.12);
    for (const s of [-1, 1]) for (let j = 0; j < 4; j++) this.lp.push([s * 1.58, 1.05 + j * 0.62]); this.lamps = new THREE.InstancedMesh(rbox(0.3, 0.3, 0.1, 0.05, 4), new THREE.MeshBasicMaterial({ fog: false }), this.lp.length); this.lamps.setColorAt(0, new THREE.Color("#fff")); this.lp.forEach(([x, y], i) => this.lamps.setMatrixAt(i, TRS(x, y, ZW + 0.16))); this.lamps.frustumCulled = false; R.add(this.lamps);
    this.gl = new Glows(R, [{ p: new THREE.Vector3(0, 2.05, ZW + 0.3), s: 4.2 }, { p: new THREE.Vector3(B.x, 1.1, B.z + 0.2), s: 2.2 }], 0.2, true); this.gl.mat.uniforms.uOff.value.set(...CTRL);
  }
  update(id: number, f: number) {
    const [col, k] = flashAt(f), c = new THREE.Color("#241a6a").lerp(new THREE.Color(col), 0.62 * k); this.win.color.copy(c); this.tastes.forEach((g, i) => { const x = tasteX(i, f); g.visible = x !== undefined && id === 15; if (x !== undefined) { g.position.x = x * 1.25; g.rotation.z = -0.1 * Math.sign(x) * Math.min(1, Math.abs(x)); } });
    const b = buttonAt(f); this.btn.position.y = DAIS.top + 0.05 - b.down; this.btn.visible = true; const s = 0.33, on = id === 16 && f >= BEAT.reset - 14; this.cake.update({ on, p: [BUTTON.x, DAIS.top + 0.05 + BUTTON.h - b.down + b.cake - 0.1, BUTTON.z - 0.02], s, sq: b.sq, rot: f < BEAT.reset ? 0.04 * Math.sin(f) : ring(f, BEAT.reset, 0.03, 4, 0.8), glow: 1, n: 6 }, [0, 0, 0], 0.5); 
    this.gauge.update(f); const L = new THREE.Color(); this.lp.forEach((_, i) => { const on2 = f >= BEAT.reset ? 1 : k; this.lamps.setColorAt(i, L.set("#4a4ad0").lerp(new THREE.Color(f >= BEAT.reset ? ["#ff3b4e", "#ffd02e", "#2fd45a", "#38c8f0"][(i + Math.floor((f - BEAT.reset) / 8)) % 4] : col), 0.85 * on2)); }); if (this.lamps.instanceColor) this.lamps.instanceColor.needsUpdate = true;
    this.gl.col(0, new THREE.Color(col), 0.22 * k); this.gl.col(1, new THREE.Color("#ff5a4a"), 0.12 + (f >= BEAT.reset ? 0.2 * Math.exp(-(f - BEAT.reset) / 8) : 0)); this.gl.commit(true);
  }
}
