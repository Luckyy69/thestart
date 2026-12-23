// OWNER: lead (sets). THE BRAIN: a warm coral SORTING OFFICE (mint pigeonholes full of square parcels). A picture of the puppy slides in on its rail ... the PRESS comes down by itself ... BABY! ... and a frilly square bonnet pops round the picture. Four square lamps ask "?".
import * as THREE from "three";
import { Bat, TRS } from "./pv_bat";
import { landMat, cleanMat } from "./pv_mat";
import { ramp } from "./pv_skit";
import { rbox, canvasTex } from "./pv_pkit";
import { card, sign } from "./pv_geo";
import { Pen } from "../bridge/toon";
import { NOINK } from "../bridge/ink";
import { BRAIN, DESK, PIC, pictureAt, pressAt, labelAt, lampAt, hash2, clamp01, BeastSt, ring, BEAT } from "./story";
import { drawPup } from "./pv_things";
import { Glows } from "./pv_glow";
const LP: [number, number][] = [[-0.56, 1.62], [0.56, 1.62], [-0.62, 2.12], [0.62, 2.12]];
export class Brain {
  root = new THREE.Group(); private pic = new THREE.Group(); private bon = new THREE.Group(); private press = new THREE.Group(); private lab: THREE.Mesh; private labG = new THREE.Group(); private lamps: { q: THREE.Mesh; m: THREE.MeshBasicMaterial; g: THREE.Group }[] = []; private gl: Glows; private belt = new THREE.Group();
  constructor() {
    const R = this.root, G = cleanMat(), L = landMat(), b = new Bat(), n = new Bat(); R.position.set(...BRAIN); const ZB = -2.3;
    // the wall of pigeonholes
    b.box(G, -4, 0, ZB - 0.6, 4, 5, ZB - 0.5, "#8c2f52"); const S0 = 0.62, col = ["#ffd23c", "#ff8fb0", "#7fe0f0", "#ffffff", "#ffa24a", "#b59aff", "#8fe89a"];
    for (let i = -5; i <= 5; i++) b.rbox(G, 0.09, 4.8, 0.52, 0.02, TRS((i + 0.5) * S0, 2.4, ZB - 0.24), "#ffb39a", 2); for (let j = 0; j <= 7; j++) b.rbox(G, 7.4, 0.09, 0.52, 0.02, TRS(0, 0.34 + j * S0, ZB - 0.24), "#ffc4a8", 2);
    for (let i = -5; i <= 5; i++) for (let j = 0; j < 7; j++) { const x = i * S0, y = 0.385 + j * S0, h = hash2(i + 9, j); if (h < 0.22) continue; const k = h > 0.62 ? 2 : 1; for (let q = 0; q < k; q++) { const w = 0.2 + 0.2 * hash2(i, j + q * 5) * (k === 1 ? 1 : 0.4), hh = 0.16 + 0.24 * hash2(i + q, j + 3), xx = x + (k === 1 ? 0 : (q ? 0.13 : -0.13)); b.rbox(G, w, hh, 0.26, 0.02, TRS(xx, y + hh / 2, ZB - 0.2), col[Math.floor(7 * hash2(i + q * 3, j + 8))], 3); b.rbox(G, w * 0.3, hh + 0.006, 0.265, 0.008, TRS(xx, y + hh / 2, ZB - 0.2), col[Math.floor(7 * hash2(i + q * 3, j + 19))], 2); } }
    b.box(L, -4, -0.1, -3, 4, 0, 2, "#c84a5e"); for (const s of [-1, 1]) b.add(ramp(new THREE.PlaneGeometry(5, 5.4, 1, 4), TRS(s * 2.5, 2.6, 0, -s * Math.PI / 2), "#a83a5c", "#ff8f7a"), G);
    // the desk: mint, broad
    const D = DESK, zc = (D.z0 + D.z1) / 2, d = D.z1 - D.z0; b.rbox(G, D.x1 - D.x0 + 0.1, 0.09, d + 0.06, 0.03, TRS(0, D.top - 0.045, zc), "#36b89c", 4); b.add(ramp(rbox(D.x1 - D.x0, D.top - 0.09, d - 0.04, 0.03, 3), TRS(0, (D.top - 0.09) / 2, zc), "#14806e", "#2aa88c"), G); for (let i = 0; i < 7; i++) b.rbox(G, 0.4, 0.4, 0.05, 0.03, TRS(-1.44 + i * 0.48, 0.3, D.z1 - 0.01), i % 2 ? "#ffd23c" : "#fff0dc", 3);
    for (const [x, c, h] of [[-0.68, "#ffd23c", 0.13], [0.7, "#ff8fb0", 0.1], [1.15, "#7fe0f0", 0.16], [-1.18, "#b59aff", 0.11]] as [number, string, number][]) { b.rbox(G, 0.26, h, 0.24, 0.02, TRS(x, D.top + h / 2, 0.5, 0.15 * x), c, 3); b.rbox(G, 0.07, h + 0.008, 0.248, 0.008, TRS(x, D.top + h / 2, 0.5, 0.15 * x), "#ffffff", 2); }
    // THE RAIL across the room + the machine's housing
    const ry = PIC.y + PIC.s / 2 + 0.1; b.rbox(G, 7.4, 0.1, 0.16, 0.025, TRS(0, ry, PIC.z - 0.06), "#2a7f9c", 3); b.rbox(G, 7.4, 0.035, 0.18, 0.012, TRS(0, ry + 0.055, PIC.z - 0.06), "#8ff0e0", 2); for (const s of [-1, 1]) { b.rbox(G, 0.24, 3.4, 0.3, 0.03, TRS(s * 1.16, 2.9, PIC.z - 0.25), "#2a7f9c", 3); for (let i = 0; i < 7; i++) b.rbox(G, 0.12, 0.12, 0.04, 0.02, TRS(s * 1.16, 1.55 + i * 0.3, PIC.z - 0.09), ["#ffd23c", "#ff6f8a", "#8ff0e0"][i % 3], 3); }
    b.build(R, true); void n;
    // THE PICTURE
    const s = PIC.s, p = new Bat(); p.rbox(G, s, s, 0.05, 0.05, TRS(0, 0, 0), "#fff6e4", 4); for (const x of [-0.2, 0.2]) p.rbox(G, 0.1, 0.14, 0.09, 0.02, TRS(x, s / 2 + 0.07, 0), "#ffd23c", 3); p.build(this.pic, true); const st: BeastSt = { w: "puppy", p: [0, 0, 0], s: 1, ear: 0.15, eyeK: 0.75, lid: 0, look: [0, 0], happy: 0, tilt: -0.08, sq: 0, hop: 0, turn: 0, hat: null, jig: 0, k: 0 };
    const c = card(s * 0.88, s * 0.88, canvasTex("pvPic", 640, 640, (g) => { const q = g.createLinearGradient(0, 0, 0, 640); q.addColorStop(0, "#8fe8ff"); q.addColorStop(1, "#4fb4f0"); g.fillStyle = q; g.fillRect(0, 0, 640, 640); g.fillStyle = "rgba(255,255,255,0.35)"; for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if ((i + j) % 2) g.fillRect(i * 107 + 30, j * 107 + 30, 46, 46); g.fillStyle = "#ff5f8f"; g.strokeStyle = "#1c1433"; g.lineWidth = 11; g.beginPath(); g.roundRect(70, 548, 500, 130, 40); g.fill(); g.stroke(); g.save(); g.translate(320, 566); g.scale(5.5, 5.5); const P = new Pen(g); drawPup(P, st); g.restore(); })); c.position.z = 0.03; this.pic.add(c); R.add(this.pic);
    // THE BONNET: a frilly square frame of soft squares + one flat square bow
    const F = new Bat(), m = 7, r = s / 2 + 0.055; for (let i = 0; i < m; i++) { const u = -r + (2 * r * i) / (m - 1); for (const [x, y] of [[u, r], [u, -r], [-r, u], [r, u]]) F.rbox(G, 0.17, 0.17, 0.05, 0.045, TRS(x, y, 0.01, 0, 0, 0.12 * (i % 2 ? 1 : -1)), i % 2 ? "#ffffff" : "#ff8fc0", 4); } for (const [x, y, w, h] of [[0, r - 0.055, 2 * r, 0.06], [0, -r + 0.055, 2 * r, 0.06], [-r + 0.055, 0, 0.06, 2 * r], [r - 0.055, 0, 0.06, 2 * r]]) F.rbox(G, w, h, 0.06, 0.02, TRS(x, y, 0.025), "#e8246c", 3); F.build(this.bon, true); this.pic.add(this.bon);
    // THE PRESS: one broad flat plate
    const q = new Bat(); q.rbox(G, 1.2, 0.36, 0.12, 0.05, TRS(0, 0, 0), "#ff6d42", 4); q.rbox(G, 1.06, 0.22, 0.05, 0.03, TRS(0, 0, 0.055), "#ffd23c", 4); for (const x of [-0.36, 0, 0.36]) q.rbox(G, 0.13, 0.13, 0.04, 0.02, TRS(x, 0, 0.085), "#e8246c", 3); q.rbox(G, 0.72, 2.4, 0.09, 0.03, TRS(0, 1.36, -0.03), "#3aa8b8", 3); for (let i = 0; i < 6; i++) q.rbox(G, 0.6, 0.05, 0.03, 0.01, TRS(0, 0.4 + i * 0.3, 0.02), "#8ff0e0", 2); q.build(this.press, true); R.add(this.press);
    // THE LABEL
    this.lab = card(1.28, 0.44, canvasTex("pvBaby", 1280, 440, (g) => { g.fillStyle = "rgba(36,23,54,0.35)"; g.beginPath(); g.roundRect(30, 48, 1230, 380, 60); g.fill(); g.fillStyle = "#ffd23c"; g.strokeStyle = "#241736"; g.lineWidth = 20; g.beginPath(); g.roundRect(20, 20, 1230, 380, 60); g.fill(); g.stroke(); g.strokeStyle = "#ff8a3a"; g.lineWidth = 10; g.beginPath(); g.roundRect(48, 48, 1174, 324, 40); g.stroke(); sign(g, "BABY!", 635, 222, 300, "#e8246c", "#ffffff", 0.12); }), true); const lb = new Bat(); lb.rbox(G, 1.22, 0.375, 0.05, 0.05, TRS(-0.005, 0.01, -0.035), "#ffd23c", 4); lb.build(this.labG, false); this.lab.renderOrder = 5; this.labG.add(this.lab); R.add(this.labG);
    // THE LAMPS
    LP.forEach(([x, y]) => { const g = new THREE.Group(), k = new Bat(); k.rbox(G, 0.32, 0.32, 0.08, 0.05, TRS(0, 0, 0), "#2a7f9c", 4); k.build(g, true); const mm = new THREE.MeshBasicMaterial({ map: canvasTex("pvQ", 256, 256, (c2) => { c2.fillStyle = "#ffffff"; c2.fillRect(0, 0, 256, 256); sign(c2, "?", 128, 140, 210, "#241736", "#ffffff", 0.02); }), fog: false }), qd = new THREE.Mesh(new THREE.PlaneGeometry(0.25, 0.25), mm); qd.position.z = 0.043; qd.layers.set(NOINK); qd.frustumCulled = false; g.add(qd); g.position.set(x, y, -0.62); R.add(g); this.lamps.push({ q: qd, m: mm, g }); });
    this.gl = new Glows(R, LP.map(([x, y]) => ({ p: new THREE.Vector3(BRAIN[0] + x, y, -0.5), s: 0.95 })), 0.3, true); R.add(this.belt);
  }
  update(f: number) {
    const P = pictureAt(f), ry = PIC.y + PIC.s / 2 + 0.1; this.pic.position.set(P.x + Math.sin(P.rot) * (ry - PIC.y), PIC.y + (1 - Math.cos(P.rot)) * 0.4, PIC.z); this.pic.rotation.z = P.rot; this.pic.scale.set(1 - 0.6 * P.sq, 1 + P.sq, 1); this.pic.visible = f >= BEAT.picIn; const bk = Math.max(0, P.bonnet); this.bon.visible = bk > 0.02; this.bon.scale.setScalar(Math.max(0.6, 0.72 + 0.28 * bk)); this.bon.position.z = bk < 0.5 ? -0.03 : 0;
    const u = pressAt(f), LY = PIC.y - 0.32; this.press.position.set(0, LY + 1.35 * u, PIC.z + 0.12); this.press.visible = f >= 600 && u < 0.99 || f >= 600; const k = labelAt(f); this.labG.visible = k > 0.01 && f >= BEAT.pressUp - 5; this.labG.position.set(0, LY, PIC.z + 0.075 + 0.12); this.labG.scale.setScalar(Math.max(0.01, k)); this.labG.rotation.z = -0.045 + ring(f, BEAT.baby, 0.03, 4, 0.8);
    this.lamps.forEach((l, i) => { const a = clamp01(lampAt(Math.min(2, i), f)), on = lampAt(Math.min(2, i), f); l.m.color.set("#4a5a94").lerp(new THREE.Color("#ffdc58"), a); l.g.scale.setScalar(1 + 0.14 * Math.max(0, on - 1) * 3); this.gl.col(i, new THREE.Color("#ffc040"), 0.5 * a); }); this.gl.commit(f >= 574);
  }
}
