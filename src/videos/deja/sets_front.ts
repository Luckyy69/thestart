// OWNER: agent a (sets). THE FACT-CHECK OFFICE at the front of Brain HQ (local to FRONT, sets_layout FRONTD; shot 8 "front").
// ANOTHER ROOM OF BRAIN HQ (sets_hq's honey wainscot + pink brain-fold ceiling), own imat rig: a small tidy newsroom-style office
// (a pinboard with string + cards (no words), a filing shelf with box files, a clock, a hat stand, a rug).
// THE BACK WALL (z FRONT_BACK) = THE FRONTAL PANELS: 5 x 3 frosted-glass panes in steel mullions with brain FOLDS glowing HOT
// orange / gold behind them (emissive <= 1.2, never white); the pane right behind the fact-checker's head is calmer + dimmer so his
// silhouette + face read. Rig "front": deep navy shade, the panels' hot orange back-rim, a cool key from the desk side; the panels
// pulse warm on frontAt.glow. FRONTD's camera space EMPTY.
import * as THREE from "three";
import { FRONT, FC_L, frontAt } from "./story";
import { ctex, rng } from "../bridge/paint";
import { FRONTD } from "./sets_layout";
import { Bat, TRS, V3 as v3, flat, wallZ, wallX, lset, imat, setLights, setAperture, LDef, rrect } from "./sets_kit";
import { dzPal } from "./sets_dzkit";
import { gyriTex } from "./sets_hq";

const D = FRONTD, X0 = -D.halfW, X1 = D.halfW, BZ = D.back, FZ = 4.2, CEIL = D.h, TAU = Math.PI * 2;
const W = (x: number, y: number, z: number): THREE.Vector3 => v3(FRONT[0] + x, FRONT[1] + y, FRONT[2] + z);
const COLS = 5, ROWS = 3, PY0 = 0.28, PY1 = 2.86, PW = (X1 - X0) / COLS, PH = (PY1 - PY0) / ROWS;
/** the calm pane: the one behind the fact-checker's head */
const CI = Math.floor((FC_L[0] - X0) / PW), CJ = 1;

/** one FROSTED pane: hot folds blurred behind glass, a hotter centre, a cooler frame-side falloff */
const paneTex = (key: string, hot: string, mid: string, deep: string) => ctex("djFrPane" + key, 256, 256, (g, r) => {
  const bg = g.createRadialGradient(128, 128, 10, 128, 128, 190); bg.addColorStop(0, hot); bg.addColorStop(0.6, mid); bg.addColorStop(1, deep);
  g.fillStyle = bg; g.fillRect(0, 0, 256, 256);
  g.filter = "blur(5px)"; g.lineCap = "round"; g.lineJoin = "round";
  for (let i = 0; i < 16; i++) {
    let x = r() * 256, y = r() * 256, a = r() * TAU; g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 9; k++) { a += (r() - 0.5) * 1.7; x += Math.cos(a) * 20; y += Math.sin(a) * 20; g.lineTo(x, y); }
    g.strokeStyle = "rgba(90,20,10,0.4)"; g.lineWidth = 16; g.stroke(); g.strokeStyle = "rgba(255,230,160,0.35)"; g.lineWidth = 6; g.stroke();
  }
  g.filter = "none";
  const fr = g.createLinearGradient(0, 0, 0, 256); fr.addColorStop(0, "rgba(255,255,255,0.08)"); fr.addColorStop(0.5, "rgba(255,255,255,0)"); fr.addColorStop(1, "rgba(0,0,0,0.12)");
  g.fillStyle = fr; g.fillRect(0, 0, 256, 256);
});
const navyTex = () => ctex("djFrNavy", 256, 256, (g, r) => {
  g.fillStyle = "#2a3050"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "200,210,255" : "0,0,20"},${0.04 * r()})`; g.fillRect(r() * 256, r() * 256, 3, 3); }
});
const wainTex = () => ctex("djFrWain", 512, 256, (g, r) => {
  g.fillStyle = "#a86a36"; g.fillRect(0, 0, 512, 256);
  for (const x of [16, 272]) { const gr = g.createLinearGradient(x, 20, x + 224, 236); gr.addColorStop(0, "#c88a4a"); gr.addColorStop(1, "#9a5e2e"); g.fillStyle = gr; rrect(g, x, 20, 224, 216, 8); g.fill(); g.strokeStyle = "rgba(50,24,8,0.7)"; g.lineWidth = 5; rrect(g, x, 20, 224, 216, 8); g.stroke(); }
  for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(80,40,10,0.15)"; g.lineWidth = 2; const x = r() * 512; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 6, 256); g.stroke(); }
});
const floorTex = () => ctex("djFrFloor", 256, 256, (g, r) => {
  for (let i = 0; i < 4; i++) { g.fillStyle = ["#5a4038", "#4e3830", "#624640", "#54403a"][i]; g.fillRect(i * 64, 0, 64, 256); g.fillStyle = "rgba(20,10,10,0.7)"; g.fillRect(i * 64, 0, 2, 256); g.fillRect(i * 64, r() * 256, 64, 2); }
});
const rugTex = () => ctex("djFrRug", 512, 384, (g, r) => {
  g.fillStyle = "#3a3a6a"; g.fillRect(0, 0, 512, 384);
  g.strokeStyle = "#c8923a"; g.lineWidth = 10; g.strokeRect(20, 20, 472, 344); g.strokeStyle = "#8a3a4a"; g.lineWidth = 6; g.strokeRect(44, 44, 424, 296);
  for (let i = 0; i < 5; i++) { g.fillStyle = "#8a3a4a"; g.beginPath(); g.arc(96 + i * 80, 192, 22, 0, TAU); g.fill(); g.fillStyle = "#c8923a"; g.beginPath(); g.arc(96 + i * 80, 192, 8, 0, TAU); g.fill(); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "255,240,220" : "0,0,20"},${0.05 * r()})`; g.fillRect(r() * 512, r() * 384, 2, 2); }
});
/** the PINBOARD: cork, index cards (scribble lines, no words), photos, red string between pins */
const pinTex = () => ctex("djFrPin", 512, 384, (g, r) => {
  g.fillStyle = "#c8945a"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 2500; i++) { g.fillStyle = `rgba(${r() < 0.5 ? "120,70,30" : "240,200,150"},${0.25 * r()})`; g.fillRect(r() * 512, r() * 384, 2, 2); }
  const pins: [number, number][] = [];
  for (let i = 0; i < 9; i++) {
    const x = 40 + (i % 3) * 160 + r() * 30, y = 40 + Math.floor(i / 3) * 115 + r() * 20, w = 96, h = 66, photo = i % 4 === 1;
    g.save(); g.translate(x + w / 2, y + h / 2); g.rotate((r() - 0.5) * 0.2);
    g.fillStyle = photo ? "#f8f4ea" : ["#fff6e2", "#fff0a8", "#d8f0ff"][i % 3]; g.fillRect(-w / 2, -h / 2, w, h);
    if (photo) { g.fillStyle = "#6a8ab8"; g.fillRect(-w / 2 + 6, -h / 2 + 6, w - 12, h - 18); g.fillStyle = "#e8c08a"; g.beginPath(); g.arc(0, 0, 14, 0, TAU); g.fill(); }
    else for (let k = 0; k < 4; k++) { g.strokeStyle = "rgba(40,40,80,0.55)"; g.lineWidth = 3; g.beginPath(); g.moveTo(-w / 2 + 10, -h / 2 + 16 + k * 13); for (let s = 0; s < 6; s++) g.lineTo(-w / 2 + 10 + s * 13, -h / 2 + 16 + k * 13 + (r() - 0.5) * 4); g.stroke(); }
    g.restore();
    pins.push([x + w / 2, y + 8]);
  }
  g.strokeStyle = "#d42a2a"; g.lineWidth = 3;
  for (const [a, b] of [[0, 4], [4, 8], [1, 4], [2, 4], [3, 7], [6, 4]]) { g.beginPath(); g.moveTo(...pins[a]); g.lineTo(...pins[b]); g.stroke(); }
  for (const [x, y] of pins) { g.fillStyle = "#e83a3a"; g.beginPath(); g.arc(x, y, 7, 0, TAU); g.fill(); g.fillStyle = "rgba(255,255,255,0.6)"; g.beginPath(); g.arc(x - 2, y - 2, 2.5, 0, TAU); g.fill(); }
  g.strokeStyle = "#7a4a22"; g.lineWidth = 16; g.strokeRect(0, 0, 512, 384);
});
const clockTex = () => ctex("djFrClock", 256, 256, (g) => {
  g.fillStyle = "#fbf3dc"; g.beginPath(); g.arc(128, 128, 124, 0, TAU); g.fill();
  for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU; g.fillStyle = "#2a1c24"; g.beginPath(); g.arc(128 + Math.cos(a) * 100, 128 + Math.sin(a) * 100, i % 3 ? 5 : 9, 0, TAU); g.fill(); }
  g.lineCap = "round"; g.strokeStyle = "#2a1c24"; g.lineWidth = 10; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 - 30, 128 + 46); g.stroke();
  g.lineWidth = 6; g.beginPath(); g.moveTo(128, 128); g.lineTo(128 + 70, 128 - 40); g.stroke();
});

export class FrontShell {
  root = new THREE.Group();
  private S = lset();
  private paneM: THREE.ShaderMaterial; private calmM: THREE.ShaderMaterial;
  constructor() {
    const G = this.root, S = this.S, P = dzPal(S), b = new Bat(), c = new Bat();
    G.position.set(...FRONT);
    const navyM = imat(S, { map: navyTex(), rep: [0.6, 0.6], rim: 0.06 });
    const wainM = imat(S, { map: wainTex(), rep: [1 / 1.2, 1 / 0.95], spec: 26, specK: 0.18 });
    const floorM = imat(S, { map: floorTex(), rep: [0.8, 0.8], spec: 40, specK: 0.25 });
    const pinkM = imat(S, { map: gyriTex("pinkD", ["#c87888", "#e09aa6", "#8a4058", "#ffd0d0"]), rep: [1 / 1.6, 1 / 1.6], rim: 0.1 });
    // ================================================== THE SHELL
    b.add(flat(X0, BZ, X1, FZ, 0), floorM);
    b.add(flat(X0, BZ, X1, FZ, CEIL), pinkM);
    for (const x of [X0, X1]) { b.add(wallX(x, BZ, FZ, 0.95, CEIL), navyM); b.add(wallX(x, BZ, FZ, 0, 0.95), wainM); }
    b.add(wallZ(X0, X1, 0, PY0, BZ), wainM); b.add(wallZ(X0, X1, PY1, CEIL, BZ), pinkM);
    for (let i = 0; i < 6; i++) c.add(new THREE.SphereGeometry(0.45, 14, 8, 0, TAU, 0, Math.PI / 2), pinkM, TRS(-2 + i * 0.8, CEIL + 0.02, BZ + 0.6 + (i % 2) * 1.4, 0, Math.PI, 0, [1.3, 0.4, 1.1]), "#ffffff");
    for (const x of [X0, X1]) { const s = Math.sign(x); c.box(P.wood, x, 0.93, BZ, x - s * 0.05, 0.99, FZ, "#8a5228"); c.box(P.wood, x, 0, BZ, x - s * 0.04, 0.12, FZ, "#5a3418"); }
    // ================================================== THE FRONTAL PANELS: frosted panes + steel mullions + a deep steel surround
    this.paneM = imat(S, { map: paneTex("hot", "#ffe08a", "#ff9a2a", "#c8401a"), emap: true, em: [1, 1, 1] });
    this.calmM = imat(S, { map: paneTex("calm", "#ffb070", "#e07030", "#8a2a18"), emap: true, em: [1, 1, 1] });
    for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++)
      c.add(new THREE.PlaneGeometry(PW, PH), i === CI && j === CJ ? this.calmM : this.paneM, TRS(X0 + (i + 0.5) * PW, PY0 + (j + 0.5) * PH, BZ + 0.01, j * 0 + (i % 2) * 0), "#ffffff");
    for (let i = 0; i <= COLS; i++) { const x = X0 + i * PW; c.box(P.metal, x - 0.035, PY0, BZ, x + 0.035, PY1, BZ + 0.07, "#3a3e4a"); }
    for (let j = 0; j <= ROWS; j++) { const y = PY0 + j * PH; c.box(P.metal, X0, y - 0.035, BZ, X1, y + 0.035, BZ + 0.07, "#3a3e4a"); }
    for (let i = 0; i <= COLS; i++) for (let j = 0; j <= ROWS; j++) c.sph(P.brass, TRS(X0 + i * PW, PY0 + j * PH, BZ + 0.075, 0, 0, 0, 0.03), 8, "#d8a83a");
    // ================================================== DRESSING (side walls only: camera space empty)
    // left wall: the PINBOARD + the clock
    c.box(P.wood, X0, 1.25, 0.1, X0 + 0.04, 2.25, 1.5, "#7a4a22");
    c.add(new THREE.PlaneGeometry(1.36, 0.96), imat(S, { map: pinTex(), self: [0.08, 0.07, 0.07], rim: 0.04 }), TRS(X0 + 0.045, 1.75, 0.8, Math.PI / 2), "#ffffff");
    c.cyl(P.paint, 0.22, 0.22, 0.05, 32, TRS(X0 + 0.025, 2.55, -0.9, 0, 0, Math.PI / 2), "#2a2a3a");
    c.add(new THREE.CircleGeometry(0.19, 32), imat(S, { map: clockTex(), self: [0.1, 0.1, 0.1] }), TRS(X0 + 0.052, 2.55, -0.9, Math.PI / 2), "#ffffff");
    // right wall: a filing shelf with box files + a hat stand in the corner
    const q = rng(97);
    for (const y of [1.3, 1.75, 2.2]) {
      c.box(P.wood, X1 - 0.34, y - 0.03, -1.3, X1, y, 0.6, "#8a5228");
      let z = -1.25;
      while (z < 0.52) { const w = 0.07 + q() * 0.04, h = 0.28 + q() * 0.1; c.box(P.paint, X1 - 0.3, y, z, X1 - 0.04, y + h, z + w - 0.01, ["#3a6aa8", "#c84a3a", "#e8b84a", "#4a8a5a", "#e8e0d0"][Math.floor(q() * 5)]); z += w; }
    }
    const hx = X1 - 0.45, hz = 1.6;
    c.rod(P.wood, v3(hx, 0.04, hz), v3(hx, 1.85, hz), 0.025, 8, "#6a3c1a");
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; c.rod(P.wood, v3(hx, 0.3, hz), v3(hx + Math.cos(a) * 0.3, 0.02, hz + Math.sin(a) * 0.3), 0.02, 6, "#6a3c1a"); c.rod(P.wood, v3(hx, 1.7, hz), v3(hx + Math.cos(a + 0.5) * 0.18, 1.82, hz + Math.sin(a + 0.5) * 0.18), 0.014, 6, "#6a3c1a"); }
    c.lathe(P.cloth, [[0.001, 0.1], [0.11, 0.1], [0.12, 0.02], [0.2, 0.01], [0.21, 0], [0.001, 0]], TRS(hx + 0.12, 1.84, hz, 0, 0, -0.3), 20, "#3a2e2a");
    // the rug under the desk area
    c.add(new THREE.PlaneGeometry(3.0, 2.2), imat(S, { map: rugTex(), spec: 10, specK: 0.05 }), TRS(0, 0.004, -0.3, 0, -Math.PI / 2), "#ffffff");
    b.build(G, false); c.build(G, true);
    G.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number) {
    const S = this.S, st = frontAt(id, t), gl = st.glow;
    S.u.uMapK.value = 0; S.u.uOpen.value = 0; S.u.uTT.value = t; S.u.uFogCap.value = 0.15; S.u.uSpSh.value = 0; S.u.uDK.value = 0;
    (S.u.uSD.value as THREE.Vector3).set(0, 1, 0); (S.u.uSC.value as THREE.Vector3).set(0, 0, 0);
    setAperture(S, 0, null); setAperture(S, 1, null);
    (S.u.uO.value as THREE.Vector3).set(...FRONT);
    (S.u.uBA0.value as THREE.Vector3).set(X0, 0, BZ); (S.u.uBA1.value as THREE.Vector3).set(X1, CEIL, FZ);
    (S.u.uBB0.value as THREE.Vector3).set(0, 0, 0); (S.u.uBB1.value as THREE.Vector3).set(0, 0, 0);
    S.u.uAO.value = 0.5; (S.u.uSpC.value as THREE.Vector3).set(0, 0, 0);
    // the panels breathe very slowly (never a flicker) + pulse warm on frontAt.glow
    const br = 0.92 + 0.05 * Math.sin(t * 1.3) + 0.2 * gl, hot: [number, number, number] = [1.4 * br, 0.62 * br, 0.16 * br];
    const L: LDef[] = [
      { p: W(-1.4, 1.6, BZ + 0.45), c: hot, r: 1.8 },                                                    // the panels' hot back-light
      { p: W(1.4, 1.6, BZ + 0.45), c: hot, r: 1.8 },
      { p: W(0, 0.4, BZ + 0.6), c: [hot[0] * 0.5, hot[1] * 0.5, hot[2] * 0.5], r: 1.6 },               // ... their warm floor spill
      { p: W(0, 2.6, BZ + 0.6), c: [hot[0] * 0.4, hot[1] * 0.4, hot[2] * 0.4], r: 1.4 },               // ... on the ceiling folds
      { p: W(-0.9, 1.4, 0.2), c: [0.3, 0.4, 0.62], r: 1.8 },                                           // the desk lamp's cool key
      { p: W(0.2, 2.2, 3.4), c: [0.12, 0.14, 0.28], r: 4.5 },                                          // the cool camera-side fill
      { p: W(X0 + 0.6, 2.0, 0.8), c: [0.16, 0.16, 0.26], r: 1.6 },                                     // the pinboard
      { p: W(X1 - 0.6, 2.0, -0.3), c: [0.16, 0.16, 0.26], r: 1.6 },                                    // the shelf
    ];
    setLights(S, L, [0.07, 0.09, 0.2], [0.035, 0.035, 0.08]);
    const k = Math.min(1.2, 0.82 * br);
    (this.paneM.uniforms.uEm.value as THREE.Vector3).set(k, k * 0.96, k * 0.9);
    (this.calmM.uniforms.uEm.value as THREE.Vector3).set(0.62 * br, 0.58 * br, 0.56 * br);
  }
}
