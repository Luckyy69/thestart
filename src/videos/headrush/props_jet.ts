// OWNER: agent b (interior). THE GENERIC CARTOON FIGHTER JET + COCKPIT (shot 5; local to SKY, the jet fixed at the origin, flying
// -z). A chunky toy-like jet in our own paint (pale blue-grey, a BEAN-orange stripe, a cartoon bean doodle on the nose: NO
// insignia / roundels / flags / numbers / real types): lofted fuselage, swept wings, twin canted tails, tailplanes, engine pods,
// a glowing nozzle + flame, wingtip vapour (on the bank), the open COCKPIT TUB (padded coaming, a fluffy pastel "toilet-seat
// cover" seat cushion, a seat back + a hazard-stripe handle, stick + throttle), the DASH (chunky dials, a VACANT / OCCUPIED
// door sign that flips on the squeeze), the HUD (a green combiner: horizon, pitch ladder, the G METER "x.x G", a "G!" warning;
// a 2048 texture redrawn on change only, NOINK) and a bubble CANOPY (thin glass, NOINK, inked frame ribs) with the toilet-paper
// roll dangling from its rail like a car air-freshener (swings with the bank).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { JET, HUD_L, HUD_W, W, turnAt, beat2, canopyAt } from "./story";
import { Batch, pmat, tmat, glassMat, boxG, cylY, cylZ, cylX, torusZ, sph, rod3 } from "./body_mat";
import { Dyn } from "./props_tex";
import { txt, roundRect as rr, INK } from "./body_tex";
import { hash, TAU, cl01, sm, rbox } from "./body_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const PAINT = "#a9c0e6", STRIPE = "#ff8a1f", BELLY = "#f6f1e6", DARK = "#3a4256", TIP = "#ff8a1f";
type St = { z: number; hw: number; t: number; b: number };
const NOSE: St[] = [{ z: -6.5, hw: 0.03, t: 0.47, b: 0.41 }, { z: -6.2, hw: 0.17, t: 0.6, b: 0.27 }, { z: -5.6, hw: 0.36, t: 0.7, b: 0.06 }, { z: -4.5, hw: 0.5, t: 0.75, b: -0.16 }, { z: -3.0, hw: 0.64, t: 0.8, b: -0.36 }, { z: -1.8, hw: 0.7, t: 0.8, b: -0.42 }, { z: -0.9, hw: 0.7, t: 0.8, b: -0.44 }];
const TAIL: St[] = [{ z: 0.95, hw: 0.7, t: 0.74, b: -0.44 }, { z: 2.0, hw: 0.72, t: 0.8, b: -0.42 }, { z: 3.0, hw: 0.62, t: 0.72, b: -0.32 }, { z: 4.0, hw: 0.47, t: 0.6, b: -0.18 }, { z: 4.8, hw: 0.37, t: 0.48, b: -0.05 }, { z: 5.0, hw: 0.35, t: 0.44, b: 0 }];
const SEG = 2.7;
const sg = (v: number) => (v < 0 ? -1 : 1);
const ring = (s: St, j: number, nr: number): [number, number] => { const a = (j / nr) * TAU, c = Math.cos(a), si = Math.sin(a), yc = (s.t + s.b) / 2, hh = (s.t - s.b) / 2; return [s.hw * sg(c) * Math.abs(c) ** (2 / SEG), yc + hh * sg(si) * Math.abs(si) ** (2 / SEG)]; };
const stAt = (S: St[], z: number): St => { let i = 0; while (i < S.length - 2 && z > S[i + 1].z) i++; const a = S[i], b = S[i + 1], u = cl01((z - a.z) / (b.z - a.z)), k = u * u * (3 - 2 * u); return { z, hw: a.hw + (b.hw - a.hw) * k, t: a.t + (b.t - a.t) * k, b: a.b + (b.b - a.b) * k }; };
/** a lofted superellipse fuselage between z0..z1, vertex-painted (pale top, orange side stripe, white belly, orange nose tip) */
const loft = (S: St[], z0: number, z1: number, nz: number, nr = 32) => {
  const P: number[] = [], C: number[] = [], I: number[] = [], col = new THREE.Color();
  for (let i = 0; i <= nz; i++) {
    const z = z0 + ((z1 - z0) * i) / nz, s = stAt(S, z);
    for (let j = 0; j <= nr; j++) {
      const [x, y] = ring(s, j % nr, nr), a = ((j % nr) / nr) * TAU, sn = Math.sin(a), yc = (s.t + s.b) / 2;
      P.push(x, y, z);
      const side = Math.abs(y - yc) < 0.16 * (s.t - s.b) / 2 * 1.6 && Math.abs(Math.cos(a)) > 0.5;
      col.set(z < -6.0 ? TIP : side ? STRIPE : sn < -0.45 ? BELLY : PAINT); C.push(col.r, col.g, col.b);
    }
  }
  for (let i = 0; i < nz; i++) for (let j = 0; j < nr; j++) { const a = i * (nr + 1) + j, b = a + 1, c = a + nr + 1, d = c + 1; I.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
};
/** a flat swept surface from a polygon in the xz plane (thickness th, bevelled), painted by normal + a stripe band */
const slab = (pts: [number, number][], th: number, stripe: [number, number] | null, tip = 99) => {
  const sh = new THREE.Shape(); pts.forEach(([x, zz], i) => (i ? sh.lineTo(x, -zz) : sh.moveTo(x, -zz)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.05, bevelSegments: 3, curveSegments: 4 });
  g.rotateX(-Math.PI / 2); g.translate(0, -th / 2, 0);
  const p = g.getAttribute("position"), n = g.getAttribute("normal"), C = new Float32Array(p.count * 3), col = new THREE.Color();
  for (let i = 0; i < p.count; i++) { const ny = n.getY(i), x = Math.abs(p.getX(i)); col.set(x > tip ? TIP : ny > 0.55 ? (stripe && x > stripe[0] && x < stripe[1] ? STRIPE : PAINT) : ny < -0.55 ? BELLY : "#e8edf5"); C[i * 3] = col.r; C[i * 3 + 1] = col.g; C[i * 3 + 2] = col.b; }
  g.setAttribute("color", new THREE.BufferAttribute(C, 3)); return g;
};
/** a vertical fin from a polygon in (z, y), thickness th along x */
const fin = (pts: [number, number][], th: number) => {
  const sh = new THREE.Shape(); pts.forEach(([zz, y], i) => (i ? sh.lineTo(-zz, y) : sh.moveTo(-zz, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.04, bevelSegments: 3 });
  g.rotateY(Math.PI / 2); g.translate(-th / 2, 0, 0);
  const p = g.getAttribute("position"), C = new Float32Array(p.count * 3), col = new THREE.Color();
  for (let i = 0; i < p.count; i++) { col.set(p.getY(i) > 1.1 ? TIP : PAINT); C[i * 3] = col.r; C[i * 3 + 1] = col.g; C[i * 3 + 2] = col.b; }
  g.setAttribute("color", new THREE.BufferAttribute(C, 3)); return g;
};
const dashTex = () => ctex("hr_jetdash", 1024, 1024, (g) => {
  // the whole nose-end face (y -0.36..0.8 over 1.16 m): below y 0.3 hidden in the tub; the visible dash is the top 0.5 m
  g.fillStyle = "#2c3446"; g.fillRect(0, 0, 1024, 1024);
  const gr = g.createLinearGradient(0, 0, 0, 450); gr.addColorStop(0, "#3d475e"); gr.addColorStop(1, "#262d3d"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 450);
  const dial = (x: number, y: number, r: number, label: string, needle: number, col = "#fbf6e6") => {
    g.fillStyle = "#14161e"; g.beginPath(); g.arc(x, y, r * 1.12, 0, TAU); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill();
    g.strokeStyle = INK; g.lineWidth = r * 0.05; for (let i = 0; i <= 10; i++) { const a = -2.3 + (i / 10) * 4.6; g.beginPath(); g.moveTo(x + Math.sin(a) * r * 0.72, y - Math.cos(a) * r * 0.72); g.lineTo(x + Math.sin(a) * r * 0.88, y - Math.cos(a) * r * 0.88); g.stroke(); }
    g.fillStyle = "#e8302a"; g.beginPath(); g.arc(x, y, r, -Math.PI / 2 + 1.6, -Math.PI / 2 + 2.4); g.lineTo(x, y); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(x, y, r * 0.8, 0, TAU); g.fill();
    g.strokeStyle = "#1a1018"; g.lineWidth = r * 0.07; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(needle) * r * 0.66, y - Math.cos(needle) * r * 0.66); g.stroke();
    txt(g, label, x, y + r * 0.45, r * 0.26, INK, { w: 800 });
  };
  dial(150, 245, 96, "SPEED", -0.7); dial(330, 215, 78, "ALT", 0.9); dial(700, 215, 78, "FUEL", -1.5); dial(880, 245, 96, "G", 1.7);
  // warning lights + a chunky switch row
  [["#ff4a3a", "G!"], ["#ffd23a", "SNACK"], ["#3acf5a", "OK"], ["#4ab0ff", "AIR"]].forEach(([c, l], i) => { const x = 380 + i * 90; g.fillStyle = "#14161e"; rr(g, x - 34, 340, 68, 54, 10); g.fill(); g.fillStyle = c; rr(g, x - 28, 346, 56, 28, 8); g.fill(); txt(g, l, x, 382, 18, "#e8e8f0", { w: 800 }); });
  for (let i = 0; i < 6; i++) { const x = 90 + i * 38; g.fillStyle = "#14161e"; g.fillRect(x - 5, 360, 10, 40); g.fillStyle = i % 2 ? "#ff6a4a" : "#f2d27a"; g.fillRect(x - 8, i % 2 ? 350 : 372, 16, 18); }
  // a taped note: PLEASE DO NOT SQUEEZE THE ... STICK  (generic)
  g.save(); g.translate(180, 140); g.rotate(-0.05); g.fillStyle = "#fff3a8"; g.fillRect(-0, -0, 0, 0); g.restore();
  txt(g, "HOLD ON", 512, 120, 34, "#8a93aa", { w: 800 });
});
const sunDecal = (kind: "bean") => ctex("hr_beandoodle_" + kind, 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256); g.fillStyle = "#ffdcae"; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.ellipse(128, 128, 98, 108, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#6a4a2e"; g.beginPath(); g.ellipse(120, 52, 54, 26, 0, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = INK; for (const x of [96, 160]) { g.beginPath(); g.ellipse(x, 118, 9, 14, 0, 0, TAU); g.fill(); }
  g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = "round"; g.beginPath(); g.arc(128, 150, 32, 0.2, Math.PI - 0.2); g.stroke();
  g.fillStyle = "#ff8a1f"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(128, 128, 118, Math.PI * 1.02, Math.PI * 1.98); g.stroke();
});
const roll = () => ctex("hr_tproll", 128, 128, (g) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, 128, 128); g.strokeStyle = "#cfd8e6"; g.lineWidth = 6; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(0, 18 + i * 22); g.lineTo(128, 18 + i * 22); g.stroke(); } });
const vacancy = (g: CanvasRenderingContext2D, occ: boolean) => {
  g.clearRect(0, 0, 256, 128); rr(g, 6, 6, 244, 116, 18); g.fillStyle = "#1c1f2a"; g.fill(); rr(g, 14, 14, 228, 100, 12); g.fillStyle = occ ? "#e8302a" : "#3acf5a"; g.fill();
  txt(g, occ ? "OCCUPIED" : "VACANT", 128, 66, occ ? 44 : 54, "#ffffff", { w: 900, stroke: 6, sc: "rgba(0,0,0,0.35)" });
};
export const HUD_PX: [number, number] = [2048, 1432];
/** the HUD drawing (green, on transparent): horizon + pitch ladder tilted by the bank, G meter, "x.x G", "G!" warning */
const drawHud = (g: CanvasRenderingContext2D, gq: number, bank: number, warn: boolean) => {
  const [w, h] = HUD_PX, c = "rgba(110,255,150,0.98)", c2 = "rgba(110,255,150,0.5)";
  g.clearRect(0, 0, w, h); g.save(); g.translate(w / 2, h / 2); g.strokeStyle = c; g.fillStyle = c; g.lineCap = "round";
  // frame corners
  g.lineWidth = 14; for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { g.beginPath(); g.moveTo(sx * 940, sy * 560 - sy * 130); g.lineTo(sx * 940, sy * 560); g.lineTo(sx * 940 - sx * 130, sy * 560); g.stroke(); }
  // horizon + pitch ladder (rolled)
  g.save(); g.rotate(-bank * 0.5); g.lineWidth = 12;
  g.beginPath(); g.moveTo(-760, 0); g.lineTo(-220, 0); g.moveTo(220, 0); g.lineTo(760, 0); g.stroke();
  g.lineWidth = 9; g.strokeStyle = c2; for (const k of [-2, -1, 1, 2]) { const y = -k * 150; g.beginPath(); g.moveTo(-170, y); g.lineTo(-60, y); g.lineTo(-60, y + (k > 0 ? 24 : -24)); g.moveTo(170, y); g.lineTo(60, y); g.lineTo(60, y + (k > 0 ? 24 : -24)); g.stroke(); txt(g, `${k * 10}`, -250, y, 50, c2, { w: 800 }); }
  g.restore();
  // boresight cross
  g.strokeStyle = c; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 56, 0, TAU); g.stroke(); g.beginPath(); g.moveTo(-130, 0); g.lineTo(-56, 0); g.moveTo(130, 0); g.lineTo(56, 0); g.moveTo(0, -56); g.lineTo(0, -120); g.stroke();
  // the G METER (right): a vertical bar 1..9 with a red zone >= 7 + the readout
  const bx = 700, by0 = -400, by1 = 400; g.lineWidth = 10; g.beginPath(); g.rect(bx - 42, by0, 84, by1 - by0); g.stroke();
  const fy = by1 - ((gq - 1) / 8) * (by1 - by0); g.fillStyle = gq >= 7 ? "rgba(255,90,70,0.95)" : c; g.fillRect(bx - 34, fy, 68, by1 - fy - 6);
  g.fillStyle = "rgba(255,90,70,0.6)"; g.fillRect(bx - 42, by0, 84, (by1 - by0) * (2 / 8)); g.fillStyle = c; g.font = "800 44px 'Arial Black', Arial, sans-serif"; g.textAlign = "right"; g.textBaseline = "middle";
  for (const v of [1, 3, 5, 7, 9]) g.fillText(`${v}`, bx - 62, by1 - ((v - 1) / 8) * (by1 - by0));
  g.textAlign = "center"; g.font = "900 250px 'Arial Black', Arial, sans-serif"; g.fillStyle = gq >= 7 ? "rgba(255,110,90,0.98)" : c; g.fillText(gq.toFixed(1), -230, -330);
  g.font = "900 120px 'Arial Black', Arial, sans-serif"; g.fillText("G", 130, -300);
  if (warn) { g.font = "900 230px 'Arial Black', Arial, sans-serif"; g.fillStyle = "rgba(255,90,70,0.98)"; g.fillText("G!", 0, 330); g.strokeStyle = "rgba(255,90,70,0.98)"; g.lineWidth = 14; g.strokeRect(-250, 210, 500, 240); }
  g.font = "800 56px 'Arial Black', Arial, sans-serif"; g.fillStyle = c2; g.textAlign = "left"; g.fillText("M .92", -900, 480); g.textAlign = "right"; g.fillText("ALT 31 000", 520, 480);
  g.restore();
};
const vaporTex = () => ctex("hr_vapor", 128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 2, 64, 64, 62); gr.addColorStop(0, "rgba(255,255,255,0.9)"); gr.addColorStop(0.5, "rgba(255,255,255,0.4)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });

export class JetProp {
  root = new THREE.Group();
  private canopyK = { value: 1 };
  private hud = new Dyn(HUD_PX[0], HUD_PX[1]); private sign = new Dyn(256, 128); private tp: THREE.Group; private flame: THREE.Mesh; private glow: THREE.Sprite; private trail: THREE.Sprite[] = [];
  constructor() {
    const R = this.root, B = new Batch();
    const mp = pmat("gloss", THREE.DoubleSide);
    for (const [S, a, b, nz] of [[NOSE, -6.5, -0.9, 60], [TAIL, 0.95, 5.0, 44]] as [St[], number, number, number][]) { const m = new THREE.Mesh(loft(S, a, b, nz), mp); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; R.add(m); }
    // the dash end of the nose loft: a textured superellipse cap facing +z
    { const s = stAt(NOSE, -0.9), sh = new THREE.Shape(); for (let j = 0; j < 32; j++) { const [x, y] = ring(s, j, 32); j ? sh.lineTo(x, y) : sh.moveTo(x, y); }
      const g = new THREE.ShapeGeometry(sh); const p = g.getAttribute("position"), uv = new Float32Array(p.count * 2); for (let i = 0; i < p.count; i++) { uv[i * 2] = (p.getX(i) + 0.64) / 1.28; uv[i * 2 + 1] = 1 - (0.8 - p.getY(i)) / 1.16; }
      g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); const d = new THREE.Mesh(g, tmat(dashTex(), "gloss", 0.18)); d.position.z = -0.9; d.frustumCulled = false; R.add(d); }
    { const s = stAt(TAIL, 0.95), sh = new THREE.Shape(); for (let j = 0; j < 32; j++) { const [x, y] = ring(s, j, 32); j ? sh.lineTo(x, y) : sh.moveTo(x, y); } const g = new THREE.ShapeGeometry(sh); g.rotateY(Math.PI); const bk = new Batch(); bk.add(g, PAINT, "gloss", THREE.DoubleSide); const m = bk.build(R)[0]; m.position.z = 0.95; }
    // ---- wings, tailplanes, twin fins ----
    const wing = (sx: number) => { const m = slab([[-0.5, -1.4], [-4.5, 1.15], [-4.5, 2.0], [-3.6, 2.25], [-0.5, 3.0]].map(([x, z]) => [sx * -x, z] as [number, number]), 0.17, [1.25, 1.75], 4.0); if (sx > 0) { /* mirrored winding */ } B.add(m, "#ffffff", "gloss", THREE.DoubleSide); };
    wing(-1); wing(1);
    const tailplane = (sx: number) => B.add(slab([[-0.4, 3.6], [-2.0, 4.5], [-2.0, 5.0], [-0.4, 5.0]].map(([x, z]) => [sx * -x, z] as [number, number]), 0.08, null, 1.7), "#ffffff", "gloss", THREE.DoubleSide);
    tailplane(-1); tailplane(1);
    for (const sx of [-1, 1]) { const f = fin([[2.4, 0.3], [3.0, 1.55], [3.6, 1.55], [4.7, 0.3]], 0.07); f.rotateZ(sx * -0.2); f.translate(sx * 0.52, 0.3, 0); B.add(f, "#ffffff", "gloss", THREE.DoubleSide); }
    // engine pods + nozzle + pitot + antenna
    for (const sx of [-1, 1]) { B.add(cylZ(0.24, 1.9, sx * 0.86, 0.04, 1.0, 24), PAINT, "gloss"); B.add(cylZ(0.255, 0.2, sx * 0.86, 0.04, 0.12, 24), STRIPE, "gloss"); B.add(cylZ(0.17, 0.05, sx * 0.86, 0.04, 0.02, 20), "#1a1c26", "matte"); B.add(cylZ(0.2, 0.5, sx * 0.86, 0.04, 2.15, 20, 0.14), "#7a8294", "chrome"); }
    B.add(cylZ(0.34, 0.6, 0, 0.22, 5.2, 28, 0.27), "#6a7288", "chrome"); B.add(cylZ(0.27, 0.05, 0, 0.22, 5.52, 28), "#ff9a2a", "gloss");
    B.add(rod3([0, 0.45, -6.5], [0, 0.45, -7.5], 0.018, 8), "#e8eef4", "chrome"); B.add(sph(0.03, 0, 0.45, -7.52, 1, 1, 1, 8), "#e8302a", "gloss"); B.add(rod3([0.02, 0.78, 2.0], [0.02, 1.3, 2.3], 0.014, 6), "#e8eef4", "chrome");
    // ---- the cockpit tub: floor, side walls, the padded coaming, a seat back + headrest + the hazard handle, stick + throttle ----
    B.add(boxG(1.3, 0.08, 1.85, 0, -0.38, 0.03), "#4a5268", "paint");
    B.build(R);
    const cb = new Batch();
    for (const sx of [-1, 1]) { cb.add(shift(rbox(0.09, 0.8, 1.85, 0.03, 2), sx * 0.66, 0.0, 0.03), PAINT, "gloss"); cb.add(shift(rbox(0.13, 0.08, 1.9, 0.04, 3), sx * 0.66, 0.4, 0.03), "#2b3040", "rubber"); cb.add(shift(rbox(0.1, 0.03, 1.7, 0.012, 2), sx * 0.66, 0.45, 0.03), STRIPE, "gloss"); }
    cb.add(boxG(1.2, 0.5, 0.09, 0, -0.1, 0.4), "#2b3040", "rubber"); cb.add(shift(rbox(0.42, 1.05, 0.12, 0.05, 3), 0, 0.42, 0.45), "#44506a", "gloss");                // seat back
    cb.add(shift(rbox(0.3, 0.26, 0.14, 0.06, 3), 0, 1.04, 0.5), "#44506a", "gloss"); cb.add(shift(rbox(0.28, 0.18, 0.06, 0.03, 3), 0, 1.04, 0.43), "#2b3040", "rubber");
    for (let k = 0; k < 6; k++) cb.add(shift(rbox(0.07, 0.04, 0.045, 0.01, 2), -0.17 + k * 0.068, 0.7, 0.34), k % 2 ? "#ffd23a" : "#1a1c26", "gloss");      // the hazard-stripe handle bar
    cb.add(rod3([0, -0.12, -0.45], [0.0, 0.34, -0.34], 0.022, 8), "#9aa0ac", "chrome"); cb.add(sph(0.05, 0, 0.36, -0.33, 1, 1.3, 1, 10), "#e8302a", "gloss"); cb.add(cylY(0.07, 0.05, 0, -0.12, -0.45, 14), "#2b3040", "rubber");
    cb.add(shift(rbox(0.1, 0.1, 0.3, 0.03, 2), -0.52, 0.0, -0.1), "#2b3040", "gloss"); cb.add(rod3([-0.52, 0.05, -0.2], [-0.5, 0.26, -0.28], 0.018, 8), "#9aa0ac", "chrome"); cb.add(sph(0.04, -0.5, 0.28, -0.28, 1, 1, 1, 8), "#ffd23a", "gloss"); // throttle
    cb.build(R);
    // the toilet-seat-cover cushion (fluffy pastel pink horseshoe + white pompoms + a bow), lying on the seat pan
    const cush = new Batch(), ct = new THREE.TorusGeometry(0.27, 0.085, 14, 40, TAU - 0.9); ct.rotateX(Math.PI / 2); ct.rotateY(Math.PI / 2 + 0.45); ct.scale(0.92, 0.65, 1.1); ct.translate(0, -0.07, 0.07); cush.add(ct, "#ffb6d2", "rubber");
    for (let i = 0; i < 16; i++) { const a = 0.45 + (i / 15) * (TAU - 0.9) + 0, px = Math.cos(a + Math.PI / 2) * 0.27 * 0.92, pz = Math.sin(a + Math.PI / 2) * 0.27 * 1.1 + 0.07; cush.add(sph(0.034, px, -0.0, pz, 1, 0.9, 1, 8), "#ffffff", "rubber"); }
    cush.add(sph(0.05, 0, -0.01, 0.37, 1.6, 1, 0.8, 8), "#ff7ab0", "rubber"); cush.add(sph(0.022, 0, 0.0, 0.37, 1, 1, 1, 6), "#ffd0e4", "rubber"); cush.build(R);
    // the HUD projector box + frame + the glass (NOINK)
    const hb = new Batch(); hb.add(boxG(0.13, 0.04, 0.12, 0, 0.82, -0.76), "#1a1c26", "gloss"); hb.add(cylY(0.022, 0.02, 0, 0.848, -0.76, 10), "#6a7288", "chrome");
    const hx = HUD_W / 2, hy = HUD_W * 0.35; for (const [dx, dy, ww, hh] of [[0, hy, HUD_W + 0.012, 0.006], [0, -hy, HUD_W + 0.012, 0.006], [-hx, 0, 0.006, HUD_W * 0.7], [hx, 0, 0.006, HUD_W * 0.7]] as number[][]) hb.add(boxG(ww, hh, 0.012, HUD_L[0] + dx, HUD_L[1] + dy, HUD_L[2] - 0.012), "#1a1c26", "gloss");
    hb.add(rod3([-hx, HUD_L[1] - hy, HUD_L[2] - 0.012], [-hx * 0.4, 0.84, -0.76], 0.004, 5), "#1a1c26", "gloss"); hb.add(rod3([hx, HUD_L[1] - hy, HUD_L[2] - 0.012], [hx * 0.4, 0.84, -0.76], 0.006, 5), "#1a1c26", "gloss"); hb.build(R);
    const hm = new THREE.Mesh(new THREE.PlaneGeometry(HUD_W, HUD_W * 0.7), new THREE.MeshBasicMaterial({ map: this.hud.tex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); hm.position.set(...HUD_L); hm.layers.set(NOINK); hm.renderOrder = 6; hm.frustumCulled = false; R.add(hm);
    // the VACANT / OCCUPIED door sign on the dash
    const sm2 = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.08), new THREE.MeshBasicMaterial({ map: this.sign.tex, transparent: true, depthWrite: false })); sm2.position.set(0.4, 0.62, -0.885); sm2.layers.set(NOINK); sm2.renderOrder = 6; sm2.frustumCulled = false; R.add(sm2);
    // the bean doodles on the nose (alpha cut-outs), both sides
    for (const sx of [-1, 1]) { const s = stAt(NOSE, -3.9), d = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), tmat(sunDecal("bean"), "gloss", 0.1, { alphaTest: 0.5 })); d.position.set(sx * (s.hw + 0.035), (s.t + s.b) / 2 + 0.03, -3.9); d.rotation.y = sx * (Math.PI / 2 + 0.1); d.frustumCulled = false; R.add(d); }
    // ---- the canopy: thin NOINK glass + inked ribs ----
    // (cam) the canopy glass has its own fade uniform (story canopyAt): it fades out before portal 3 dives through it to the face
    const cgm = new THREE.MeshPhongMaterial({ color: "#cfeaff", transparent: true, opacity: 0.13, specular: new THREE.Color(1, 1, 1), shininess: 110, depthWrite: false, side: THREE.DoubleSide, emissive: new THREE.Color("#cfeaff").multiplyScalar(0.28) });
    cgm.onBeforeCompile = (sh) => {
      sh.uniforms.uK = this.canopyK;
      sh.fragmentShader = "uniform float uK;\n" + sh.fragmentShader.replace("#include <dithering_fragment>", `#include <dithering_fragment>
      { float fr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.2);
        gl_FragColor.a = clamp(gl_FragColor.a + fr * 0.55, 0.0, 1.0) * uK; gl_FragColor.rgb = mix(gl_FragColor.rgb, gl_FragColor.rgb * 0.45, fr * 0.6); }`);
    };
    cgm.customProgramCacheKey = () => "hrCanopy";
    const cg = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 20, 0, TAU, 0, Math.PI / 2), cgm); cg.scale.set(0.62, 1.12, 1.12); cg.position.set(0, 0.34, -0.12); cg.layers.set(NOINK); cg.renderOrder = 5; cg.frustumCulled = false; R.add(cg);
    const rb = new Batch(); const ribs: number[] = [-0.12, 0.84];
    for (const z of ribs) { const zz = (z + 0.12) / 1.12, k = Math.sqrt(Math.max(0, 1 - zz * zz)); const t = new THREE.TorusGeometry(1, 0.016 / 0.62, 8, 40, Math.PI); t.scale(0.62 * k, 1.12 * k, 1); t.translate(0, 0.34, z); rb.add(t, "#eaf1fa", "gloss"); }
    rb.build(R);
    // longitudinal top rail + the base rim (a tube along the sill)
    const rail = new THREE.CatmullRomCurve3(Array.from({ length: 21 }, (_, i) => { const z = -0.3 + (i / 20) * 1.3, zz = (z + 0.12) / 1.12; return V(0, 0.34 + 1.12 * Math.sqrt(Math.max(0, 1 - zz * zz)) + 0.01, z); }));
    const rb2 = new Batch(); rb2.add(new THREE.TubeGeometry(rail, 40, 0.016, 8), "#eaf1fa", "gloss"); rb2.build(R);
    // ---- the toilet-paper roll on a string from the canopy's right front rail ----
    this.tp = new THREE.Group(); this.tp.position.set(0.45, 1.1, 0.0); R.add(this.tp);   // (cam) hung further out on the canopy rail: beside his face, not over it
    { const hk = new Batch(); hk.add(sph(0.025, 0.45, 1.11, 0.0, 1, 1, 1, 8), "#d9a63a", "brass"); hk.build(R); }
    const tb = new Batch(); tb.add(rod3([0, 0, 0], [0, -0.2, 0], 0.005, 5), "#e8e8ee", "matte"); tb.build(this.tp);
    const rl = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.11, 22), [tmat(roll(), "matte", 0.1), pmat("matte"), pmat("matte")].map((m, i) => (i === 0 ? m : m))); const gcol = rl.geometry; gcol.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(gcol.getAttribute("position").count * 3).fill(1), 3));
    rl.position.set(0, -0.27, 0); rl.rotation.z = Math.PI / 2; this.tp.add(rl);
    const tail = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.22, 1, 6), tmat(roll(), "matte", 0.1, { side: THREE.DoubleSide })); tail.position.set(0.0, -0.4, 0.078); tail.userData.tail = true; this.tp.add(tail);
    this.tp.traverse((o) => { o.frustumCulled = false; });
    // ---- engine flame + glow (NOINK) + wingtip vapour sprites ----
    this.flame = new THREE.Mesh(new THREE.ConeGeometry(0.22, 2.2, 14, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.8, 0.9, 0.3), transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); this.flame.rotation.x = Math.PI / 2; this.flame.position.set(0, 0.22, 6.6); this.flame.layers.set(NOINK); this.flame.frustumCulled = false; R.add(this.flame);
    this.glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: vaporTex(), color: new THREE.Color(2.2, 1.1, 0.4), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending })); this.glow.layers.set(NOINK); this.glow.position.set(0, 0.22, 5.6); this.glow.scale.set(1.5, 1.5, 1); R.add(this.glow);
    for (let i = 0; i < 64; i++) { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: vaporTex(), color: "#ffffff", transparent: true, opacity: 0, depthWrite: false, fog: false })); sp.layers.set(NOINK); sp.frustumCulled = false; sp.visible = false; R.add(sp); this.trail.push(sp); }
    this.root.traverse((o) => { o.frustumCulled = false; });
    void twoTone; void torusZ; void cylX; void sm; void hash; void W; void beat2; void DARK;
  }
  update(id: number, t: number) {
    this.canopyK.value = canopyAt(id, t);
    const T = turnAt(id, t), gq = Math.round(T.g * 10) / 10, warn = T.g >= 7 && Math.floor(t * 6) % 2 === 0, bq = Math.round(T.bank * 20) / 20;
    this.hud.set(`g${gq}|${warn ? 1 : 0}|${bq}`, (g) => drawHud(g, gq, bq, warn));
    const occ = t > W.train - 0.05 ? 1 : 0; this.sign.set(`o${occ}`, (g) => vacancy(g, !!occ));
    // the toilet-paper pendulum: leans under the bank, wobbles under G, damped swing on the squeeze; its paper tail flutters
    const sw = -0.55 * T.bank + 0.05 * Math.sin(t * 3.1) + 0.04 * T.g * 0.2 * Math.sin(t * 9) + (t > W.squeeze2 - 0.05 ? 0.1 * Math.exp(-(t - W.squeeze2) * 2) * Math.sin((t - W.squeeze2) * 10) : 0);
    this.tp.rotation.z = sw; this.tp.rotation.x = 0.1 * Math.sin(t * 2.3);
    this.tp.children.forEach((o) => { if (o.userData.tail) o.rotation.z = 0.25 * Math.sin(t * 7 + 1) + sw * 0.3; });
    // flame flicker (deterministic per frame)
    const f = Math.floor(t * 30), fl = 0.85 + 0.3 * hash(f, 3); this.flame.scale.set(fl, 1, fl); this.flame.position.z = 5.52 + 1.1 * fl; this.glow.scale.setScalar(1.3 + 0.5 * hash(f, 5));
    // wingtip vapour: ribbons of sprites streaming +z (in the jet frame) once the bank starts
    const on = cl01(T.bank * 1.6);
    this.trail.forEach((sp, i) => {
      const side = i % 2 ? 1 : -1, k = Math.floor(i / 2), u = ((k / 32 + t * 60 / 40) % 1), z = 2.1 + u * 40, vis = on * (1 - u) ** 0.8 > 0.01;
      sp.visible = vis; if (!vis) return;
      sp.position.set(side * (4.45 + 0.35 * u), 0.02 + 0.3 * u * u * 0.0, z); const sc = 0.22 + 0.9 * u; sp.scale.set(sc, sc, 1); (sp.material as THREE.SpriteMaterial).opacity = 0.7 * on * (1 - u) ** 0.9 * Math.min(1, u * 14);
    });
  }
}
const shift = (g: THREE.BufferGeometry, x: number, y: number, z: number) => { g.translate(x, y, z); return g; };
void JET;
