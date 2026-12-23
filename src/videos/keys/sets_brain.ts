// OWNER: lead (sets). THE PICTURE LIBRARY in his head (story BRAIN): a plum + indigo wall full of framed square pictures of everyday things, all asleep and grey; in the middle the big gold frame of THE KEYS: the word lands on
// it, it wakes up (colour, eyes, light). Low book shelves, square amber lamps, a long desk with a snow-blue cloth.
import * as THREE from "three";
import { Pen } from "../bridge/toon";
import { Bat, TRS } from "./sets_kit";
import { cleanMat } from "./sets_ground";
import { ramp, mixH } from "./sets_kekit";
import { canvasTex, tmat, Dyn, rbox } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { BRAIN, GAL, GAL_Z, KEYPIC, DESK, BEAT, hash2, cycSin, wakeAt, galWob, ring, Kind, smooth, lidEnv, wordAt } from "./story";
import { Glows } from "./lightfx_kit";
import { table, clothTex } from "./sets_table";
import { drawThing, greyed } from "./cast_ke_things";
import { drawKeys } from "./cast_ke_keys";
import { local, rgba } from "./cast_ke_kit";
const picTex = (k: Kind, i: number) => canvasTex(`kePic${k}${i}`, 300, 300, (g) => { const bg = ["#8f8cc4", "#8390c0", "#9a8cbc", "#8a94b8"][i % 4]; const q = g.createLinearGradient(0, 0, 0, 300); q.addColorStop(0, bg); q.addColorStop(1, greyed("#5a548c", 0.3)); g.fillStyle = q; g.fillRect(0, 0, 300, 300); g.fillStyle = "rgba(50,40,100,0.32)"; g.beginPath(); g.ellipse(150, 246, 96, 17, 0, 0, 7); g.fill(); const p = new Pen(g); local(p, 150, 246, 0.0, () => drawThing(p, k, i, 0.92), 1.9); g.font = "900 30px 'Inter Display', 'Inter', sans-serif"; });
const EXTRA: [number, number, Kind][] = [[-1.92, 2.94, "train"], [1.92, 2.94, "robot"], [-1.94, 2.3, "bag"], [1.94, 2.3, "radio"], [-1.94, 1.66, "plane"], [1.94, 1.66, "apple"], [-1.6, 3.46, "boat"], [-0.98, 3.56, "star"], [-0.34, 3.6, "cake"], [0.34, 3.6, "letter"], [0.98, 3.56, "tv"], [1.6, 3.46, "car"], [-1.3, 4.1, "dice"], [-0.65, 4.2, "flower"], [0, 4.22, "fish"], [0.65, 4.2, "crown"], [1.3, 4.1, "cheese"]];
export class Library {
  root = new THREE.Group(); private f: THREE.Group[]; private key = new THREE.Group(); private dyn = new Dyn(640, 640); private fm = new THREE.MeshBasicMaterial({ color: "#8a7aa8", fog: false }); private g: Glows; private kg: Glows; private lamp = new THREE.MeshBasicMaterial({ color: "#ffcf7a", fog: false });
  constructor() {
    this.root.position.set(...BRAIN); const b = new Bat(), n = new Bat(), L = cleanMat(), ZB = GAL_Z - 0.1;
    b.add(ramp(new THREE.PlaneGeometry(12, 6.4, 1, 8), TRS(0, 2.8, ZB), "#5a2f7c", "#2f2670", 0.9), L); for (const s of [-1, 1]) b.add(ramp(new THREE.PlaneGeometry(6, 6.4, 1, 6), TRS(s * 3.1, 2.8, 1.2, -s * Math.PI / 2), "#54296e", "#2a2060"), L); b.box(L, -6, -0.1, ZB, 6, 0, 4, "#6a3a6a"); for (let i = 0; i < 26; i++) for (let j = 0; j < 14; j++) if ((i + j) % 2 === 0) b.add(new THREE.PlaneGeometry(0.055, 0.055), L, TRS(-3 + i * 0.24, 1.1 + j * 0.26, ZB + 0.004, 0, 0, Math.PI / 4), "#7a4aa8");
    // the low shelves behind him, full of square books
    b.rbox(L, 6, 0.08, 0.34, 0.02, TRS(0, 1.16, ZB + 0.17), "#c97a4a"); b.box(L, -3, 0, ZB, 3, 0.1, ZB + 0.32, "#8c4a5a"); b.rbox(L, 6, 0.06, 0.32, 0.02, TRS(0, 0.62, ZB + 0.17), "#c97a4a"); const bc = ["#c2506a", "#4f6ad0", "#d9964a", "#2f8f96", "#8a5ac0", "#b8637a"]; for (let r = 0; r < 2; r++) { let x = -2.95, k = 0; while (x < 2.9) { const w = 0.07 + 0.07 * hash2(k, r + 3), h = 0.32 + 0.12 * hash2(k, r + 7); b.rbox(L, w - 0.006, h, 0.2, 0.01, TRS(x + w / 2, (r ? 0.65 : 0.1) + h / 2, ZB + 0.17), bc[Math.floor(6 * hash2(k, r))]); b.box(L, x + 0.008, (r ? 0.65 : 0.1) + h * 0.7, ZB + 0.268, x + w - 0.014, (r ? 0.65 : 0.1) + h * 0.76, ZB + 0.273, "#ffd9a0"); x += w; k++; } }
    // the frames
    const frame = (g: THREE.Object3D, s: number, k: Kind, i: number) => { const q = new Bat(); q.rbox(L, s, s, 0.05, 0.025, TRS(0, 0, 0), i % 3 ? "#8a5a7a" : "#6f5fa8", 3); q.rbox(L, s * 0.87, s * 0.87, 0.02, 0.01, TRS(0, 0, 0.026), "#d8cce8"); q.build(g, true); const m = new THREE.Mesh(new THREE.PlaneGeometry(s * 0.76, s * 0.76), tmat(picTex(k, i), 0.1)); m.position.z = 0.04; m.layers.set(NOINK); g.add(m); };
    this.f = GAL.map(([x, y, k], i) => { const g = new THREE.Group(); frame(g, 0.53, k as Kind, i); g.position.set(x, y, GAL_Z); this.root.add(g); return g; }); EXTRA.forEach(([x, y, k], i) => { const g = new THREE.Group(); frame(g, 0.55, k, i + 3); g.position.set(x, y, GAL_Z); g.rotation.z = 0.05 * (hash2(i, 2) - 0.5); this.root.add(g); });
    // THE KEYS' frame
    { const q = new Bat(); q.add(rbox(0.9, 0.9, 0.09, 0.04), L, TRS(0, 0, 0), "#e8a02e"); q.add(rbox(0.8, 0.8, 0.03, 0.02), L, TRS(0, 0, 0.04), "#fff1cc"); for (const x of [-1, 1]) for (const y of [-1, 1]) q.add(rbox(0.17, 0.17, 0.12, 0.03), L, TRS(x * 0.39, y * 0.39, 0.01), "#ffd23a"); q.build(this.key, true); const m = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.72), new THREE.MeshBasicMaterial({ map: this.dyn.tex, fog: false })); m.position.z = 0.062; m.layers.set(NOINK); this.key.add(m); this.root.add(this.key); }
    for (const x of [-1.58, 1.58]) { b.rbox(L, 0.3, 0.05, 0.24, 0.015, TRS(x, 1.24, ZB + 0.2), "#e8a02e"); n.add(rbox(0.22, 0.2, 0.18, 0.02), this.lamp, TRS(x, 1.36, ZB + 0.2)); b.rbox(L, 0.28, 0.04, 0.24, 0.015, TRS(x, 1.48, ZB + 0.2), "#e8a02e"); }
    b.build(this.root, true); n.build(this.root, false, NOINK); table(this.root, DESK, clothTex("B", "#4a2a72", "#a884e8", "#8060c0"), ["#a86a5a", "#d9966a"], "#ffcf5a", 2);
    const t = new Bat(); for (const [x, s] of [[-1.0, 1], [1.02, -1]]) { [["#c2506a", 0.42], ["#ffd23a", 0.38], ["#4f6ad0", 0.4]].forEach(([c, w], i) => t.rbox(L, w as number, 0.065, 0.28, 0.012, TRS(x, DESK.top + 0.034 + i * 0.067, 0.62, s * 0.12 * (i - 1)), c as string)); } t.rbox(L, 0.3, 0.02, 0.2, 0.006, TRS(0.44, DESK.top + 0.01, 0.72, 0.2), "#fff1dc"); t.build(this.root, true); void mixH;
    this.g = new Glows(this.root, [-1.58, 1.58].map((x) => ({ p: new THREE.Vector3(BRAIN[0] + x, 1.36, ZB + 0.3), s: 1.9 })), 0.4, true); this.kg = new Glows(this.root, [{ p: new THREE.Vector3(KEYPIC[0], KEYPIC[1], GAL_Z + 0.03), s: 3.4 }, { p: new THREE.Vector3(KEYPIC[0], KEYPIC[1], GAL_Z + 0.3), s: 1.4 }], 0.4, true);
  }
  update(f: number) {
    const w = new THREE.Color("#ffb45a"), k = wakeAt(f), P = BEAT.picture, wd = wordAt(f); this.g.col(0, w, 0.45 * (1 + 0.05 * cycSin(f, 1))); this.g.col(1, w, 0.45 * (1 + 0.05 * cycSin(f, 1, 0.4))); this.g.commit(true); void wd; void smooth;
    this.f.forEach((g, i) => { const a = galWob(i, f), lk = ring(f, BEAT.wake, 0.05 * (i % 2 ? 1 : -1), 4, 0.8); g.rotation.z = 0.04 * (hash2(i, 9) - 0.5) + a + lk; g.position.z = GAL_Z - 0.03 * Math.abs(a) * 3; });
    const hit = ring(f, BEAT.wake, -0.13, 3, 0.9), pop = ring(f, P, 0.16, 4, 0.75) + 0.1 * k; this.key.position.set(0, KEYPIC[1], KEYPIC[2] + 0.02 + 0.1 * k); this.key.scale.set((1 + pop) * (1 - 0.5 * hit), (1 + pop) * (1 + hit), 1); this.key.rotation.z = ring(f, BEAT.wake, 0.09, 4, 0.8) + 0.035 * Math.sin((f - P) * 0.35) * k;
    const st = f < BEAT.wake ? 0 : f < P - 3 ? Math.min(1, (f - BEAT.wake) / 10) : 1, bl = lidEnv(f, 550, 1, 1, 1), key = [f < P + 8 ? f : 999, k.toFixed(2), bl.toFixed(1), Math.round(6 * Math.sin(f * 0.35)), f % 26].join("|");
    this.dyn.set(key, (g) => { const mix = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), u).getHexString(), q = g.createRadialGradient(320, 300, 20, 320, 320, 460); q.addColorStop(0, mix("#8f8cc4", "#fff6c0", k)); q.addColorStop(0.5, mix("#7f7cb8", "#ffcf4a", k)); q.addColorStop(1, mix("#5a548c", "#ff8f3a", k)); g.fillStyle = q; g.fillRect(0, 0, 640, 640); if (k > 0.05) for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283 + f * 0.006, r = 262 + 16 * Math.sin(f * 0.3 + i); g.fillStyle = rgba("#ffffff", 0.75 * k); g.save(); g.translate(320 + Math.cos(a) * r, 320 + Math.sin(a) * r); g.rotate(a); g.fillRect(-13, -13, 26, 26); g.restore(); }
      const p = new Pen(g); p.ol = 6; const eyes = st > 0.55 ? 0 : 1, bob = 0.05 * Math.sin(f * 0.35) * k; g.save(); if (k < 0.98) g.filter = `saturate(${(0.12 + 0.88 * k).toFixed(2)}) brightness(${(0.82 + 0.18 * k).toFixed(2)})`; local(p, 218, 92, -0.42 + bob, () => drawKeys(p, { L: 470, face: 1, tagA: 0.95 - 0.5 * bob, glint: k > 0.5 ? (f % 26) / 26 : 1, happy: k > 0.6 && f > P + 6 && f < 548 ? 1 : 0, look: [0, k > 0.3 ? 0.5 : -0.4], lid: k > 0.3 ? bl : eyes })); g.restore(); });
    void this.fm; this.kg.col(0, new THREE.Color("#ffb03a"), 0.75 * k + 0.25 * ring(f, P, 1, 5, 0.3)); this.kg.col(1, new THREE.Color("#ffe08a"), 0.2 * k); this.kg.commit(k > 0.01);
  }
}
