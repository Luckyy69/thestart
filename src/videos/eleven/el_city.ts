// OWNER: lead (sets). THE ORDINARY DAY: four little poster stages, 6 m apart, each two or three huge calm shapes, one square display over his head and one wide solid front (the calm strip for the captions): the bus stop 8:26, the lift 9:05, the wall clock 10:42, the oven 3:17.
import * as THREE from "three";
import { Bat, TRS } from "./el_bat";
import { cleanMat, texMat } from "./el_mat";
import { rbox, canvasTex } from "./el_pkit";
import { ramp, mixH } from "./el_skit";
import { NOINK } from "../bridge/ink";
import { Glows } from "./el_glow";
import { timeTex } from "./el_clocks";
import { CITY, STAGE_D, boardAt, busAt, doorAt } from "./story";
type Disp = { g: THREE.Group; y: number };
export class City {
  root = new THREE.Group(); private st: THREE.Group[] = []; private disp: Disp[] = []; private bus = new THREE.Group(); private doors: THREE.Mesh[] = []; private gl: Glows;
  constructor() {
    const C = cleanMat(); this.root.position.set(...CITY); for (let i = 0; i < 4; i++) { const g = new THREE.Group(); g.position.x = i * STAGE_D; this.root.add(g); this.st.push(g); }
    /** the wide solid front: a top slab + one plain panel */
    const front = (b: Bat, top: string, c0: string, c1: string) => { b.add(ramp(rbox(3.2, 0.8, 0.6, 0.03, 3), TRS(0, 0.2, 0.66), c0, c1), C); b.rbox(C, 3.3, 0.09, 0.72, 0.035, TRS(0, 0.63, 0.66), top, 4); };
    /** a display: a fat square frame, dark glass, digits */
    const display = (g: THREE.Object3D, t: string, x: number, y: number, z: number, w: number, frame: string, hot: string): Disp => { const G = new THREE.Group(), h = w * 0.5, b = new Bat(); b.add(ramp(rbox(w, h, 0.2, 0.06, 4), TRS(0, 0, 0), mixH(frame, "#3a1a5a", 0.25), frame), C); b.rbox(C, w - 0.13, h - 0.13, 0.05, 0.03, TRS(0, 0, 0.09), hot, 3); b.build(G, true); const m = new THREE.Mesh(new THREE.PlaneGeometry(w - 0.2, h - 0.2), new THREE.MeshBasicMaterial({ map: timeTex(t), fog: false })); m.position.z = 0.118; m.layers.set(NOINK); G.add(m); G.position.set(x, y, z); g.add(G); return { g: G, y }; };
    // ---- 0 THE BUS STOP: big sunny blocks; the bus carries the clock
    { const g = this.st[0], b = new Bat(), bl = (x: number, w: number, h: number, z: number, c: string, k: string) => b.add(ramp(rbox(w, h, 1.6, 0.05, 3), TRS(x, h / 2 - 0.5, z), mixH(c, "#ff9ac0", 0.2), k), C); bl(-3.2, 3.2, 5.4, -8, "#ffb04a", "#ffc868"); bl(0.4, 2.8, 4.2, -8.6, "#ff7a8a", "#ff98a4"); bl(3.4, 3, 6.2, -8, "#3fc8c0", "#6adccf"); b.rbox(C, 80, 0.2, 60, 0.02, TRS(0, -0.1, -29), "#8a86d8"); front(b, "#ffe08a", "#1a8a8a", "#2ab8ac"); b.build(g, true);
      const q = new Bat(); q.add(ramp(rbox(4.9, 2.75, 1.4, 0.16, 5), TRS(0, 1.62, -0.7), "#d81f58", "#ff4f6e"), C); q.rbox(C, 4.92, 0.12, 1.42, 0.04, TRS(0, 0.98, -0.69), "#ffd23c", 3); for (const x of [-1.62, 0, 1.62]) q.add(ramp(rbox(1.42, 0.88, 0.06, 0.06, 4), TRS(x, 1.58, 0.0), "#7fd0f4", "#c8f2ff"), C); for (const x of [-1.5, 1.5]) q.rbox(C, 0.7, 0.62, 0.3, 0.2, TRS(x, 0.34, -0.1), "#2c2350", 6); q.build(this.bus, true); this.bus.position.z = -1.7; g.add(this.bus); this.disp.push(display(this.bus, "8:26", 0, 2.42, 0.06, 1.6, "#ffd23c", "#ff8a2e")); }
    // ---- 1 THE LIFT
    { const g = this.st[1], b = new Bat(); b.add(ramp(rbox(9, 5, 0.2, 0.02), TRS(0, 2, -1.75), "#8a4ad8", "#b07af4"), C); b.rbox(C, 2.05, 2.3, 0.24, 0.05, TRS(0, 0.85, -1.66), "#ffc23a", 3); b.box(new THREE.MeshBasicMaterial({ color: "#7af0c0", fog: false }), -0.9, -0.3, -1.56, 0.9, 1.88, -1.53); front(b, "#ffe9c8", "#e85a7a", "#ff7a90"); b.build(g, true);
      for (const s of [-1, 1]) { const m = new THREE.Mesh(ramp(rbox(0.92, 2.2, 0.08, 0.02), TRS(0, 0, 0), "#58c4e8", "#a8e8fa"), C); m.position.set(s * 0.46, 0.79, -1.47); m.receiveShadow = true; m.frustumCulled = false; g.add(m); this.doors.push(m); } this.disp.push(display(g, "9:05", 0, 2.36, -1.5, 1.62, "#22c4c0", "#ffe08a")); }
    // ---- 2 THE WALL CLOCK
    { const g = this.st[2], b = new Bat(); b.add(ramp(rbox(9, 5, 0.2, 0.02), TRS(0, 2, -1.45), "#2f9cf0", "#6cc8ff"), C); b.rbox(C, 1.3, 2.6, 0.1, 0.05, TRS(-1.35, 0.7, -1.34), "#2a6ae0", 3); b.rbox(C, 1.3, 1.9, 0.1, 0.05, TRS(1.35, 0.4, -1.34), "#ff6f7e", 3); front(b, "#fff2d4", "#e8366e", "#ff5a86"); b.build(g, true); this.disp.push(display(g, "10:42", 0, 2.24, -1.2, 1.68, "#e8246c", "#ffe9c8")); }
    // ---- 3 THE OVEN
    { const g = this.st[3], b = new Bat(); const tile = canvasTex("elKTile", 256, 256, (q) => { q.fillStyle = "#4fd0b4"; q.fillRect(0, 0, 256, 256); q.fillStyle = "#5edcc0"; q.fillRect(5, 5, 246, 246); }, true); tile.repeat.set(1, 1); const wl = new THREE.PlaneGeometry(9, 5), uv = wl.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 15, uv.getY(i) * 8.4); b.add(wl, texMat(tile), TRS(0, 2, -1.6)); b.add(ramp(rbox(2.0, 3.3, 0.5, 0.08, 4), TRS(0, 1.3, -1.5), "#ff6a4a", "#ff8a5e"), C); b.rbox(C, 1.52, 1.27, 0.12, 0.06, TRS(0, 1.185, -1.22), "#fff0d8", 4); b.box(new THREE.MeshBasicMaterial({ color: "#ffb03a", fog: false }), -0.6, 0.7, -1.15, 0.6, 1.66, -1.14); front(b, "#fff2d4", "#7a3ad0", "#a05cf0"); b.build(g, true); this.disp.push(display(g, "3:17", 0, 2.24, -1.2, 1.56, "#fff0d8", "#ff4f7a")); }
    this.gl = new Glows(this.root, [0, 1, 2, 3].map((i) => ({ p: new THREE.Vector3(CITY[0] * 0 + i * STAGE_D, 2.38, -1.0), s: 2.6 })), 0.3, true); this.gl.mat.uniforms.uOff.value.set(...CITY);
  }
  update(id: number, f: number) { const n = id - 8; this.st.forEach((g, i) => (g.visible = i === n)); this.bus.position.x = busAt(f); const o = doorAt(f); this.doors.forEach((d, i) => (d.position.x = (i ? 1 : -1) * (0.46 + 0.84 * o)));
    this.disp.forEach((d, i) => { const q = boardAt(i, f); d.g.scale.set(1 - 0.75 * q.sq, 1 + q.sq, 1); d.g.rotation.z = -0.25 * q.sq; this.gl.col(i, new THREE.Color("#ffb84a"), i === n ? 0.16 : 0); }); this.gl.commit(true); }
}
