// OWNER: lead (sets). THE BRAIN (BRAIN): MINI's little control room. A wide curved wall of square instruments in petrol and plum, papers pinned up, one HUGE flat square alarm lamp, the long console with square buttons where the
// word ICE crashes down (its lid = ICE_Y - half the word), the square display that shows a cheerful SUN, and his desk in front (one clean edge).
import * as THREE from "three";
import { Bat, TRS } from "./my_bat";
import { cleanMat } from "./my_mat";
import { ramp } from "./my_skit";
import { rbox, extrude, merge, mesh, pmat } from "./my_pkit";
import { NOINK } from "../bridge/ink";
import { BRAIN, DESK, DISP_B, displayAt, alarmAt, hash2, wordAt, BEAT, ring } from "./story";
import { Glows } from "./my_glow";
import { Display } from "./my_room";
type Q = [number, number][];
/** ICE: a slab-serif I (never a bare bar), C, E in a 1 x 1.2 box, (0, 0) = bottom left */
const I: Q = [[0, 0], [0.86, 0], [0.86, 0.36], [0.64, 0.36], [0.64, 0.84], [0.86, 0.84], [0.86, 1.2], [0, 1.2], [0, 0.84], [0.22, 0.84], [0.22, 0.36], [0, 0.36]];
const C: Q = [[0.14, 0], [0.98, 0], [0.98, 0.36], [0.38, 0.36], [0.38, 0.84], [0.98, 0.84], [0.98, 1.2], [0.14, 1.2], [0, 1.06], [0, 0.14]];
const E: Q = [[0, 0], [0.94, 0], [0.94, 0.32], [0.38, 0.32], [0.38, 0.45], [0.82, 0.45], [0.82, 0.75], [0.38, 0.75], [0.38, 0.88], [0.94, 0.88], [0.94, 1.2], [0, 1.2]];
const UL = 0.47, WD = [0.86, 0.98, 0.94];
/** THE WORD: three blocks of clear ice with a snow edge on top */
class Word {
  g = new THREE.Group(); private l: THREE.Group[]; private gl: Glows;
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); let x = -(WD[0] + WD[1] + WD[2] + 0.16) / 2; this.l = [I, C, E].map((q, i) => { const s = new THREE.Shape(); q.forEach(([a, b], j) => (j ? s.lineTo(a * UL, b * UL) : s.moveTo(a * UL, b * UL))); s.closePath(); const e = extrude(s, 0.2, 0.02, 3); e.translate((-WD[i] * UL) / 2, -0.6 * UL, 0);
      const p = e.getAttribute("position"), n = e.getAttribute("normal"), c = new Float32Array(p.count * 3), hi = new THREE.Color("#e8fbff"), lo = new THREE.Color("#4fb4f4"), sd = new THREE.Color("#1f74d8"), sn = new THREE.Color("#ffffff"), t = new THREE.Color(); for (let k = 0; k < p.count; k++) { const f = Math.max(0, Math.min(1, n.getZ(k) * 1.5 - 0.3)), v = Math.max(0, Math.min(1, p.getY(k) / (1.2 * UL) + 0.5)); t.copy(lo).lerp(hi, v * v * 0.9 + 0.12 * Math.sin(p.getX(k) * 40)); t.lerpColors(sd, t, f); if (n.getY(k) > 0.6) t.lerp(sn, 0.85); c.set([t.r, t.g, t.b], k * 3); } e.setAttribute("color", new THREE.BufferAttribute(c, 3));
      const parts: THREE.BufferGeometry[] = [e], cap = (x0: number, x1: number, y: number) => { const w = (x1 - x0) * UL, g = rbox(w + 0.03, 0.055, 0.25, 0.026, 4); const a = g.getAttribute("position"); for (let k = 0; k < a.count; k++) if (a.getY(k) < 0) a.setY(k, a.getY(k) - 0.018 * (0.5 + 0.5 * Math.sin(a.getX(k) * 46 + i))); g.computeVertexNormals(); g.translate(((x0 + x1) / 2 - WD[i] / 2) * UL, (y - 0.6) * UL + 0.02, 0.1); g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(a.count * 3).fill(1), 3)); return g; }; parts.push(cap(i === 1 ? 0.06 : 0, WD[i], 1.2));
      const G = new THREE.Group(), m = mesh(merge(parts, true), pmat("gloss", 0.3), true); G.add(m); G.position.set((x + WD[i] / 2) * UL, 0, 0); x += WD[i] + 0.08; this.g.add(G); return G; });
    this.gl = new Glows(parent, [{ p: new THREE.Vector3(), s: 2.2 }], 0.3, true); (this.gl.mat.uniforms.uOff.value as THREE.Vector3).set(...BRAIN);
  }
  update(f: number) { const w = wordAt(f); this.g.visible = w.on; this.gl.col(0, new THREE.Color("#7fd8ff"), w.on ? 0.3 * w.glow : 0); this.gl.commit(w.on); if (!w.on) return; this.g.position.set(w.p[0] - BRAIN[0], w.p[1], w.p[2]); this.g.rotation.set(...w.r); this.g.scale.set(w.s * (1 - 0.5 * w.sq), w.s * (1 + w.sq), w.s); this.gl.pos(0, new THREE.Vector3(w.p[0] - BRAIN[0], w.p[1], w.p[2] - 0.1)); const e = this.l[2], a = -1.42 * w.tip, W = (WD[2] * UL) / 2, H = 0.6 * UL, k = Math.max(0, Math.min(1, w.tip)); e.rotation.z = a; e.position.x = (WD[0] + WD[1] + 0.16 + WD[2] / 2 - (WD[0] + WD[1] + WD[2] + 0.16) / 2) * UL + 0.11 * k; e.position.y = k <= 0 ? 0 : Math.abs(Math.cos(a)) * H + Math.abs(Math.sin(a)) * W - H; }
}
/** the console's lid: the word stands here */
const LID = 1.7;
export class Brain {
  root = new THREE.Group(); private disp: Display; private word: Word; private lamp = new THREE.MeshBasicMaterial({ color: "#7a2a4a", fog: false }); private g: Glows; private bt: THREE.MeshBasicMaterial[] = []; private pap: { m: THREE.Mesh; x: number; y: number; z: number; r: number }[] = [];
  constructor() {
    this.root.position.set(...BRAIN); const b = new Bat(), n = new Bat(), L = cleanMat(), R = this.root, ZB = -1.6;
    b.add(ramp(new THREE.PlaneGeometry(10, 6, 1, 8), TRS(0, 2.6, ZB), "#1f6a86", "#2c2f7c", 0.8), L); for (const s of [-1, 1]) b.add(ramp(new THREE.PlaneGeometry(6, 6, 1, 6), TRS(s * 2.7, 2.6, 1.2, -s * Math.PI / 2), "#1c5674", "#272a68"), L); b.box(L, -5, -0.1, ZB, 5, 0, 4, "#4a3a7a");
    // the wall: square panels with square dials, slots and little windows
    for (let i = 0; i < 9; i++) for (let j = 0; j < 5; j++) { const x = -2.3 + i * 0.575, y = 1.95 + j * 0.56; if (Math.abs(x) < 0.9 && j > 0 && j < 4) continue; const h = (q: number) => hash2(i * 7 + j, q), c = ["#2f86a4", "#4a4fb0", "#7a4aa8", "#2a6f98"][Math.floor(4 * h(1))]; b.rbox(L, 0.53, 0.51, 0.06, 0.03, TRS(x, y, ZB + 0.03), c, 3); const k = Math.floor(3 * h(2)); if (k === 0) { b.rbox(L, 0.36, 0.34, 0.03, 0.02, TRS(x, y, ZB + 0.07), "#fff1dc"); for (let q = 0; q < 4; q++) b.box(L, x - 0.13, y + 0.1 - q * 0.075, ZB + 0.085, x - 0.13 + 0.26 * (0.4 + 0.6 * h(q + 5)), y + 0.13 - q * 0.075, ZB + 0.09, q % 2 ? "#ff8a5c" : "#2a9fb0"); } else if (k === 1) for (let q = 0; q < 4; q++) b.rbox(L, 0.15, 0.14, 0.05, 0.02, TRS(x + (q % 2 ? 0.1 : -0.1), y + (q > 1 ? 0.09 : -0.09), ZB + 0.07), ["#ffd23a", "#ff7a5c", "#5fe0d0", "#c8a0ff"][(q + i) % 4]); else { b.rbox(L, 0.38, 0.2, 0.04, 0.02, TRS(x, y + 0.08, ZB + 0.07), "#1c2f6a"); b.box(L, x - 0.15, y + 0.03, ZB + 0.09, x + 0.15 * (2 * h(9) - 1), y + 0.12, ZB + 0.095, "#7ff0d0"); b.rbox(L, 0.3, 0.09, 0.04, 0.02, TRS(x, y - 0.13, ZB + 0.07), "#ffb03a"); } }
    // THE ALARM LAMP: huge, flat, square, high over everything
    b.rbox(L, 1.5, 0.74, 0.12, 0.05, TRS(0, 2.98, ZB + 0.08), "#ffc23a", 4); b.rbox(L, 1.36, 0.6, 0.1, 0.03, TRS(0, 2.98, ZB + 0.12), "#4a1f4a", 3); n.add(rbox(1.26, 0.5, 0.1, 0.03, 3), this.lamp, TRS(0, 2.98, ZB + 0.15));
    // the long console: a sloping front with square buttons, a flat lid
    b.add(ramp(rbox(3.9, LID, 0.62, 0.05, 4), TRS(0, LID / 2, -0.98), "#3a2f86", "#4f6fd0", 0.8), L); b.rbox(L, 4.0, 0.07, 0.72, 0.03, TRS(0, LID - 0.035, -0.96), "#ffd9a0", 3); for (let i = 0; i < 16; i++) { const x = -1.7 + i * 0.227, m = new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false }); this.bt.push(m); const q = new THREE.Mesh(rbox(0.15, 0.11, 0.05, 0.02, 2), m); q.position.set(x, LID - 0.2, -0.66); q.frustumCulled = false; q.layers.set(NOINK); R.add(q); b.rbox(L, 0.19, 0.15, 0.03, 0.02, TRS(x, LID - 0.2, -0.675), "#2a2468"); }
    // the desk: a broad calm top, one clean front edge
    { const D = DESK, w = D.x1 - D.x0, cz = (D.z0 + D.z1) / 2, d = D.z1 - D.z0; b.add(ramp(rbox(w, 0.13, d, 0.035, 4), TRS(0, D.top - 0.065, cz), "#d88a5a", "#f0b078"), L); b.add(ramp(rbox(w - 0.06, D.top - 0.12, d - 0.08, 0.02, 2), TRS(0, (D.top - 0.12) / 2, cz), "#5a2f6a", "#9a4a78"), L); for (let i = -3; i <= 3; i++) { b.rbox(L, 0.42, 0.34, 0.04, 0.02, TRS(i * 0.48, D.top - 0.36, D.z1 - 0.03), "#b85a80", 3); b.rbox(L, 0.12, 0.05, 0.04, 0.012, TRS(i * 0.48, D.top - 0.36, D.z1), "#ffd23a"); } }
    // papers: flat square stacks at both ends (boxy)
    for (const [x, m] of [[-0.98, 7], [1.0, 6]]) for (let i = 0; i < m; i++) b.rbox(L, 0.34, 0.03, 0.27, 0.006, TRS(x + 0.02 * (hash2(i, x) - 0.5), DESK.top + 0.016 + i * 0.031, 0.62, 0.3 * (hash2(i, 3 + x) - 0.5)), ["#ffffff", "#fff1dc", "#dff0ff"][i % 3], 1);
    b.build(R, true); n.build(R, false, NOINK); this.disp = new Display(R, 0.8, "#ff8a5c"); this.disp.g.position.set(DISP_B[0] - BRAIN[0], DISP_B[1], DISP_B[2]); this.word = new Word(R); this.g = new Glows(R, [{ p: new THREE.Vector3(0, 2.98, ZB + 0.4), s: 5.2 }, { p: new THREE.Vector3(0, 2.98, ZB + 0.3), s: 2.2 }, { p: new THREE.Vector3(DISP_B[0] - BRAIN[0], DISP_B[1], DISP_B[2] - 0.12), s: 2.8 }], 0.3, true); (this.g.mat.uniforms.uOff.value as THREE.Vector3).set(...BRAIN);
    // loose sheets thrown up by the crash (they lie at the back before and after)
    const pm = new THREE.MeshLambertMaterial({ color: "#ffffff", side: THREE.DoubleSide, emissive: new THREE.Color("#a8b0d0"), emissiveIntensity: 0.6 }); for (let i = 0; i < 14; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.15), pm); m.layers.set(NOINK); m.frustumCulled = false; R.add(m); this.pap.push({ m, x: hash2(i, 1) * 2.4 - 1.2, y: 0, z: -0.62 - 0.2 * hash2(i, 2), r: hash2(i, 3) * 6 }); }
  }
  update(f: number) {
    const o = displayAt(6, f), D = this.disp.g, up = f < 446 ? 0 : 1; D.visible = up > 0; D.position.y = DISP_B[1]; D.rotation.z = ring(f, 455, 0.05, 5, 0.7); this.disp.set(o, f); this.word.update(f); const a = alarmAt(f); this.lamp.color.set("#6a2444").lerp(new THREE.Color("#ff3a3a").multiplyScalar(1.5), Math.min(1, a)); this.g.col(0, new THREE.Color("#ff3a4a"), 0.34 * a); this.g.col(1, new THREE.Color("#ff8a6a"), 0.4 * a); this.g.col(2, new THREE.Color("#ffd05a"), o.joy ? 0.4 : 0); this.g.commit(true);
    this.bt.forEach((m, i) => { const p = f >= BEAT.alarm && f < 448, k = p ? (Math.floor(f / 4 + i) % 3 === 0 ? 1 : 0.35) : 0.6; m.color.set(p ? "#ff5a4a" : ["#ffd23a", "#5fe0d0", "#ff9a7a", "#a8b8ff"][i % 4]).multiplyScalar(0.55 + 0.6 * k); });
    for (const [i, q] of this.pap.entries()) { const g = (f - BEAT.ice) / 30; q.m.visible = f >= BEAT.ice && f < 446 && g >= 0; if (!q.m.visible) continue; const v = 1.5 + 1.0 * hash2(i, 5), s = Math.sign(q.x) || 1; q.m.position.set(q.x * 0.8 + s * 0.9 * (1 - Math.exp(-2 * g)), LID + 0.05 + v * (1 - Math.exp(-2.6 * g)) * 0.75 - 0.75 * g * g, q.z); q.m.rotation.set(g * 5 + q.r, g * 4 + q.r, q.r); const k = Math.min(1, g * 8); q.m.scale.set(k, k, k); }
  }
}
