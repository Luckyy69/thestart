// OWNER: lead (sets). INSIDE THE HEAD: a tidy cockpit: one big calm sky ahead, one broad desk, one sign: AUTOPILOT. Then the alarm lamps, and a big square wheel panel comes down in front of him by itself.
import * as THREE from "three";
import { Bat, TRS } from "./wa_bat";
import { cleanMat, texMat } from "./wa_mat";
import { canvasTex, Dyn, rbox } from "./wa_pkit";
import { ramp } from "./wa_skit";
import { sign } from "./wa_geo";
import { lined } from "./wa_line";
import { NOINK } from "../bridge/ink";
import { COCK, DESK, WINDOW as W, alarmAt, autoAt, wheelAt, worldTilt, skyX } from "./story";
export class Cockpit {
  root = new THREE.Group(); private sky = new THREE.Group(); private al: THREE.MeshBasicMaterial; private bt: THREE.MeshBasicMaterial[] = []; private wheel = new THREE.Group(); private rot = new THREE.Group(); private dyn = new Dyn(1200, 260); private skyM: THREE.MeshBasicMaterial;
  constructor() {
    const C = cleanMat(); this.root.position.set(...COCK); const b = new Bat(), nb = new Bat(), z = W.z, wl = "#2a3fa8", hi = "#4866dc";
    // the wall round the window
    b.add(ramp(rbox(8, 1.3, 0.3, 0.02), TRS(0, W.y0 - 0.65, z), "#1f2c80", wl), C); b.add(ramp(rbox(8, 1.7, 0.3, 0.02), TRS(0, W.y1 + 0.85, z), hi, wl), C); for (const s of [-1, 1]) b.add(ramp(rbox(2.4, 2, 0.3, 0.02), TRS(s * (W.w / 2 + 1.2), 1.8, z), "#24358f", hi), C);
    lined(nb, W.w + 0.3, 0.12, 0.36, 0.03, 0, W.y0 - 0.02, z + 0.08, "#ffd23c"); lined(nb, W.w + 0.3, 0.12, 0.36, 0.03, 0, W.y1 + 0.02, z + 0.08, "#ffd23c");
    // the desk: one broad block
    b.rbox(C, 5.4, 0.11, DESK.z1 - DESK.z0 + 0.04, 0.035, TRS(0, DESK.top - 0.055, (DESK.z0 + DESK.z1) / 2), "#fff0d0", 4); b.add(ramp(rbox(5.3, 1.3, 0.6, 0.03, 3), TRS(0, 0.06, (DESK.z0 + DESK.z1) / 2), "#4a1f9a", "#7a3fdc"), C);
    // two consoles left and right, square lamps in calm rows (their glass = LightMaterial per side)
    for (const s of [-1, 1]) { b.rbox(C, 0.4, 0.36, 0.3, 0.05, TRS(s * 0.86, DESK.top + 0.16, 0.5), "#ff7a4a", 4); b.rbox(C, 0.3, 0.25, 0.06, 0.03, TRS(s * 0.86, DESK.top + 0.17, 0.645), "#241736", 3); }
    b.build(this.root, true); nb.build(this.root, false, NOINK);
    for (const s of [-1, 1]) for (let i = 0; i < 2; i++) { const m = new THREE.MeshBasicMaterial({ color: "#5af0b0", fog: false }), o = new THREE.Mesh(rbox(0.11, 0.14, 0.04, 0.025, 3), m); o.position.set(s * 0.86 + (i - 0.5) * 0.135, DESK.top + 0.17, 0.675); this.root.add(o); this.bt.push(m); }
    // the alarm lamps: two broad square lamps over the window's corners
    this.al = new THREE.MeshBasicMaterial({ color: "#ff5a3a", fog: false }); for (const s of [-1, 1]) { const o = new THREE.Mesh(rbox(0.34, 0.2, 0.16, 0.05, 4), this.al); o.position.set(s * 1.12, W.y1 + 0.24, z + 0.22); this.root.add(o); }
    // the sky: calm bands + big soft square clouds
    const st = canvasTex("waSky", 64, 512, (g) => { const q = g.createLinearGradient(0, 0, 0, 512); q.addColorStop(0, "#38b0ff"); q.addColorStop(0.5, "#86dcff"); q.addColorStop(0.68, "#e4f8ff"); q.addColorStop(0.7, "#9aeac0"); q.addColorStop(1, "#4ac890"); g.fillStyle = q; g.fillRect(0, 0, 64, 512); }); this.skyM = new THREE.MeshBasicMaterial({ map: st, fog: false }); const sp = new THREE.Mesh(new THREE.PlaneGeometry(26, 12), this.skyM); sp.position.set(0, 0, -9); sp.layers.set(NOINK); this.sky.add(sp); this.sky.position.set(0, 1.9, 0);
    const c = new Bat(); for (const [x, y, w, h] of [[-5.2, 1.4, 2.6, 0.7], [-4.4, 1.85, 1.2, 0.7], [-0.6, 2.3, 2.2, 0.6], [3.2, 1.2, 2.8, 0.75], [4.0, 1.7, 1.3, 0.7], [-9, 2.1, 2.4, 0.7]]) c.add(ramp(rbox(w, h, 0.5, 0.26, 5), TRS(x, y - 0.6, -7), "#d0ecff", "#ffffff"), C); const cg = new THREE.Group(); cg.name = "cl"; c.build(cg, false); this.sky.add(cg); this.root.add(this.sky);
    // the sign
    { const s0 = new Bat(); s0.rbox(C, 1.72, 0.42, 0.14, 0.05, TRS(0, W.y1 + 0.3, z + 0.24), "#ffd23c", 4); s0.build(this.root, true); const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.3467), texMat(this.dyn.tex, 0.5)); m.position.set(0, W.y1 + 0.3, z + 0.314); this.root.add(m); }
    // THE WHEEL: a big square frame on a square plate, four broad spokes, a square middle
    { const q = new Bat(), w = 0.66, h = 0.38, t = 0.085; for (const s of [-1, 1]) { q.rbox(C, w, t, 0.1, 0.035, TRS(0, s * (h - t) / 2, 0), "#ff4a3a", 4); q.rbox(C, t, h, 0.1, 0.035, TRS(s * (w - t) / 2, 0, 0), "#ff4a3a", 4); } q.rbox(C, w - 0.1, 0.075, 0.06, 0.02, TRS(0, 0, -0.01), "#ffd23c", 3); q.rbox(C, 0.2, 0.17, 0.12, 0.035, TRS(0, 0, 0), "#fff0d0", 4); q.rbox(C, w - 0.06, h - 0.06, 0.04, 0.02, TRS(0, 0, -0.045), "#3a1f86", 3); q.build(this.rot, true); const p = new Bat(); p.rbox(C, 0.5, 0.1, 0.3, 0.035, TRS(0, -0.17, 0), "#4a2a9c", 4); p.build(this.wheel, true); this.wheel.add(this.rot); this.root.add(this.wheel); }
  }
  update(_id: number, f: number) {
    const a = alarmAt(f), t = worldTilt(f), au = autoAt(f), w = wheelAt(f); this.al.color.set("#7a2a4a").lerp(new THREE.Color("#ff6a3a"), a).multiplyScalar(1 + 0.3 * a); this.bt.forEach((m, i) => m.color.set(i % 2 ? "#ffd23c" : "#5af0b0").lerp(new THREE.Color("#ff5a3a"), a)); this.skyM.color.set("#ffffff").lerp(new THREE.Color("#ffc0d4"), a);
    this.sky.rotation.z = -1.5 * t; const cg = this.sky.getObjectByName("cl")!; cg.position.x = skyX(f) * 1.4;
    this.dyn.set(String(Math.round(au * 10)), (g) => { const k = Math.min(1, au); g.fillStyle = k > 0.05 ? "#0f6a4a" : "#241a5c"; g.fillRect(0, 0, 1200, 260); const c = new THREE.Color("#5a50a0").lerp(new THREE.Color("#8affc0"), k); sign(g, "AUTOPILOT", 600, 140, 186, "#" + c.getHexString(), "#1a1040", 0.1, 1120); });
    this.wheel.visible = w.on; this.wheel.position.set(0, DESK.top + 0.2 + w.y, 0.5); this.wheel.scale.set(1 - 0.6 * w.sq, 1 + w.sq, 1); this.rot.rotation.z = w.rot;
  }
}
