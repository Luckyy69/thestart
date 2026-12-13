// OWNER: agent b (interior / props). The PROP builders of "Face Glow" (props.ts holds the Props class):
//   bed()          THE BED: a honey-wood kid's bed (round-topped headboard with a cut-out star, a low footboard, ball finials), a white
//                  mattress, the patchwork QUILT (painted), two plump pillows, a plush BEAR sitting against the pillows
//   nightstand()   THE NIGHTSTAND (drawer + knob, little feet) with a book stack + a glass of water
//   Lamp           THE BEDSIDE LAMP: a round ceramic base, a brass neck, a glowing shade + bulb glow (a visible light source; dies over 3
//                  frames on the CLICK 347 = lightsOutAt.lamp)
//   FairyLights    THE FAIRY LIGHTS: two swags of thin wire along the back wall above the bed, 16 ROUND warm bulbs (+ soft additive glows),
//                  a loop-safe twinkle (cycSin(f, 2, k)), off with the lamp
//   rug() / toys() the mint oval rug (striped border), a stack of toy blocks (dot + star pictures, NO letters), a beach ball, slippers
//   crate() / sack() / stool()   THE CELL's food crate heaped with ROUND food, a lumpy sack, a little stool
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { ctex } from "../bridge/paint";
import { V3, GL_PAL, BED_L, BED_W, BED_D, BED_H, LAMP_L, NIGHTSTAND_H, LAMP_H, FAIRY_Y, ROOM_BACK_Z, CRATE_L } from "./story";
import { Batch, cylY, cylZ, sph, boxG, rod3, glassMesh } from "./body_mat";
import { rbox, at as place } from "./body_kit";
import { foodMesh } from "./body_glcell";

const INK = GL_PAL.ink;
const mk = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const texMat = (map: THREE.Texture, glow = 0.18) => twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(0.04, 0.04, 0.04), shininess: 8, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map }), 0);
const TAU = Math.PI * 2;

// ---------------- canvases ----------------
const quiltTex = () => ctex("gl_quilt", 1024, 1024, (g, r) => {
  const cols = [GL_PAL.quilt, GL_PAL.quiltB, "#9ad8c8", "#c8a8f0", "#ffc8a0", "#a8d0ff"];
  const n = 6, s = 1024 / n;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    g.fillStyle = cols[(i * 2 + j * 3) % cols.length]; g.fillRect(i * s, j * s, s, s);
    const k = (i + j) % 3; g.fillStyle = "rgba(255,255,255,0.45)";
    if (k === 0) for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { g.beginPath(); g.arc(i * s + s * (0.2 + 0.3 * a), j * s + s * (0.2 + 0.3 * b), 9, 0, TAU); g.fill(); }
    else if (k === 1) { for (let a = 0; a < 4; a++) g.fillRect(i * s, j * s + s * (0.1 + a * 0.25), s, 12); }
    else { g.beginPath(); for (let q = 0; q < 10; q++) { const ang = -Math.PI / 2 + (q * Math.PI) / 5, rr = q % 2 ? 22 : 50; g.lineTo(i * s + s / 2 + rr * Math.cos(ang), j * s + s / 2 + rr * Math.sin(ang)); } g.closePath(); g.fill(); }
    g.strokeStyle = "rgba(90,60,80,0.5)"; g.lineWidth = 4; g.setLineDash([14, 10]); g.strokeRect(i * s + 8, j * s + 8, s - 16, s - 16); g.setLineDash([]);
  }
  for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(0,0,0,${0.03 * r()})`; g.fillRect(r() * 1024, r() * 1024, 2, 2); }
});
const rugTex = () => ctex("gl_rug", 1024, 1024, (g) => {
  g.fillStyle = GL_PAL.rug; g.beginPath(); g.arc(512, 512, 510, 0, TAU); g.fill();
  for (const [R, c] of [[480, "#fff4e4"], [455, "#5ab89a"], [430, GL_PAL.rug], [300, "#a8e8d0"]] as const) { g.beginPath(); g.arc(512, 512, R, 0, TAU); g.fillStyle = c; g.fill(); }
  g.fillStyle = "#fff4e4"; for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU; g.beginPath(); g.arc(512 + Math.cos(a) * 367, 512 + Math.sin(a) * 367, 16, 0, TAU); g.fill(); }
  g.fillStyle = GL_PAL.rug; g.beginPath(); g.arc(512, 512, 190, 0, TAU); g.fill();
});
const blockTex = (k: number) => ctex(`gl_block${k}`, 256, 256, (g) => {
  const cols = ["#ff6a5a", "#ffd23a", "#5ab8ff", "#7ad86a"]; g.fillStyle = cols[k % 4]; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#fff4e4"; g.fillRect(24, 24, 208, 208); g.fillStyle = cols[(k + 2) % 4];
  if (k % 2) { g.beginPath(); for (let q = 0; q < 10; q++) { const a = -Math.PI / 2 + (q * Math.PI) / 5, rr = q % 2 ? 36 : 84; g.lineTo(128 + rr * Math.cos(a), 132 + rr * Math.sin(a)); } g.closePath(); g.fill(); }
  else { for (const [x, y] of [[80, 80], [176, 176], [128, 128], [176, 80], [80, 176]]) { g.beginPath(); g.arc(x, y, 22, 0, TAU); g.fill(); } }
  g.strokeStyle = INK; g.lineWidth = 8; g.strokeRect(4, 4, 248, 248);
});
const ballTex = () => ctex("gl_ball", 512, 256, (g) => { const c = ["#ff5a5a", "#fff4e4", "#3aa8ff", "#fff4e4", "#ffd23a", "#fff4e4"]; c.forEach((col, i) => { g.fillStyle = col; g.fillRect((i * 512) / 6, 0, 512 / 6 + 1, 256); }); });
const crateTex = () => ctex("gl_crate", 512, 512, (g, r) => {
  for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? "#c8945a" : "#d8a86a"; g.fillRect(0, i * 128, 512, 120); for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(110,60,20,${0.1 + 0.1 * r()})`; g.fillRect(0, i * 128 + r() * 118, 512, 2); } }
  g.fillStyle = "#6a4020"; for (let i = 0; i < 4; i++) g.fillRect(0, i * 128 + 120, 512, 8);
  g.fillStyle = "#3a2a20"; for (const x of [30, 482]) for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(x, i * 128 + 60, 8, 0, TAU); g.fill(); }
});

// ======================================================================= THE BED
export const bed = () => {
  const g = new THREE.Group(); g.position.set(BED_L[0], 0, BED_L[2]);
  const B = new Batch(0.16), wood = GL_PAL.bedWood, dk = "#8a5428", hw = BED_W / 2, hd = BED_D / 2;
  for (const x of [-hw, hw]) {
    B.add(place(rbox(0.07, 0.95, 0.07, 0.02), x, 0.475, -hd + 0.04), wood); B.add(sph(0.05, x, 0.97, -hd + 0.04, 1, 1, 1, 14), dk);       // head posts
    B.add(place(rbox(0.07, 0.6, 0.07, 0.02), x, 0.3, hd - 0.04), wood); B.add(sph(0.045, x, 0.62, hd - 0.04, 1, 1, 1, 14), dk);            // foot posts
    B.add(place(rbox(0.04, 0.14, BED_D - 0.1, 0.012), x, 0.22, 0), wood);                                                                   // side rails
  }
  // the headboard: a round-topped panel with a star cut-out
  const hb = new THREE.Shape(); hb.moveTo(-hw + 0.04, 0.3); hb.lineTo(hw - 0.04, 0.3); hb.lineTo(hw - 0.04, 0.72); hb.absarc(0, 0.72, hw - 0.04, 0, Math.PI, false); hb.closePath();
  const st = new THREE.Path(); for (let q = 0; q < 10; q++) { const a = Math.PI / 2 + (q * Math.PI) / 5, rr = q % 2 ? 0.05 : 0.11; const p: [number, number] = [rr * Math.cos(a), 0.78 + rr * Math.sin(a)]; if (q) st.lineTo(...p); else st.moveTo(...p); } st.closePath(); hb.holes.push(st);
  const hg = new THREE.ExtrudeGeometry(hb, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 2, curveSegments: 32 }); hg.translate(0, 0, -hd + 0.02);
  B.add(hg, wood, "gloss");
  B.add(place(rbox(BED_W - 0.08, 0.26, 0.035, 0.012), 0, 0.42, hd - 0.04), wood);                                                          // the footboard
  B.add(place(rbox(BED_W - 0.04, 0.16, BED_D - 0.06, 0.05), 0, BED_H - 0.12, 0), "#fff8f0", "matte");                                         // the mattress
  for (const x of [-0.24, 0.24]) B.add(place(rbox(0.42, 0.12, 0.28, 0.06), x, BED_H + 0.03, -hd + 0.24, 0.25, 0, 0), "#fff4e4", "matte");  // pillows
  B.build(g);
  // the quilt (painted top + a hanging edge)
  const qm = texMat(quiltTex(), 0.2);
  const qt = mk(place(rbox(BED_W + 0.04, 0.06, BED_D * 0.72, 0.03), 0, BED_H - 0.01, hd - BED_D * 0.36 - 0.02), qm); g.add(qt);
  // the plush bear (round parts only), sitting against the pillows
  const Bb = new Batch(0.22), fur = "#c8884a", lt = "#f0c890", bx = 0.18, bz = -hd + 0.42, by = BED_H + 0.05;
  Bb.add(sph(0.11, bx, by + 0.1, bz, 1, 1.05, 0.9, 18), fur); Bb.add(sph(0.065, bx, by + 0.08, bz + 0.07, 1, 1, 0.6, 14), lt);              // body + tummy
  Bb.add(sph(0.085, bx, by + 0.27, bz + 0.01, 1, 0.95, 0.95, 18), fur);                                                                     // head
  for (const s of [-1, 1]) { Bb.add(sph(0.034, bx + s * 0.07, by + 0.34, bz, 1, 1, 0.6, 12), fur); Bb.add(sph(0.018, bx + s * 0.07, by + 0.34, bz + 0.015, 1, 1, 0.5, 10), lt); }
  Bb.add(sph(0.036, bx, by + 0.25, bz + 0.075, 1, 0.8, 0.8, 12), lt); Bb.add(sph(0.012, bx, by + 0.265, bz + 0.105, 1, 0.8, 0.8, 8), INK);
  for (const s of [-1, 1]) Bb.add(sph(0.011, bx + s * 0.032, by + 0.295, bz + 0.072, 1, 1, 0.6, 8), INK);
  for (const s of [-1, 1]) { Bb.add(sph(0.04, bx + s * 0.1, by + 0.12, bz + 0.05, 1, 1.2, 1, 12), fur); Bb.add(sph(0.045, bx + s * 0.06, by + 0.02, bz + 0.1, 1, 0.8, 1.2, 12), fur); }
  Bb.add(sph(0.03, bx + 0.0, by + 0.21, bz + 0.07, 1.6, 0.6, 0.6, 10), "#e0303a");                                                          // a red bow
  Bb.build(g);
  g.traverse((m) => { m.frustumCulled = false; });
  return g;
};

// ======================================================================= THE NIGHTSTAND
export const nightstand = () => {
  const g = new THREE.Group(); g.position.set(LAMP_L[0], 0, LAMP_L[2]);
  const B = new Batch(0.16), wood = GL_PAL.bedWood, H = NIGHTSTAND_H;
  B.add(place(rbox(0.4, H - 0.06, 0.34, 0.02), 0, 0.06 + (H - 0.06) / 2, 0), wood);
  B.add(place(rbox(0.43, 0.03, 0.37, 0.01), 0, H - 0.01, 0), "#8a5428");                                                                    // the top
  B.add(place(rbox(0.33, 0.16, 0.02, 0.012), 0, H - 0.15, 0.17), "#e8b070"); B.add(sph(0.022, 0, H - 0.15, 0.19, 1, 1, 0.7, 12), GL_PAL.brass, "brass");   // drawer + knob
  for (const x of [-0.16, 0.16]) for (const z of [-0.13, 0.13]) B.add(cylY(0.022, 0.06, x, 0.03, z, 10, 0.016), "#8a5428");
  B.add(place(rbox(0.16, 0.03, 0.12, 0.006), 0.1, H + 0.015, 0.06), "#3a8ae8"); B.add(place(rbox(0.14, 0.025, 0.11, 0.006), 0.1, H + 0.042, 0.06, 0, 0.3, 0), "#ff8a3a"); // books
  B.build(g);
  const gl = glassMesh(cylY(0.03, 0.1, -0.12, H + 0.05, 0.08, 16, 0.034), "#d8f0ff", 0.3); g.add(gl);
  const wt = new THREE.Mesh(cylY(0.027, 0.065, -0.12, H + 0.035, 0.08, 16, 0.029), new THREE.MeshLambertMaterial({ color: "#8ad0ff", transparent: true, opacity: 0.5, depthWrite: false }));
  wt.layers.set(NOINK); wt.renderOrder = 3; g.add(wt);
  g.traverse((m) => { m.frustumCulled = false; });
  return g;
};

// ======================================================================= THE BEDSIDE LAMP
const glowSpr = () => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,236,190,1)"); gr.addColorStop(0.25, "rgba(255,200,120,0.5)"); gr.addColorStop(1, "rgba(255,170,90,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
};
let GLOW_T: THREE.CanvasTexture | null = null;
const glowSprite = (c: THREE.ColorRepresentation) => { GLOW_T ??= glowSpr(); const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: GLOW_T, color: c, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false })); s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 6; return s; };
export class Lamp {
  root = new THREE.Group();
  private shade: THREE.MeshPhongMaterial; private bulb: THREE.Sprite; private halo: THREE.Sprite;
  constructor() {
    const r = this.root; r.position.set(LAMP_L[0] - 0.02, 0, LAMP_L[2] - 0.04);
    const B = new Batch(0.2), y0 = NIGHTSTAND_H;
    B.add(sph(0.085, 0, y0 + 0.08, 0, 1, 0.95, 1, 20), "#5ab8a8", "gloss"); B.add(cylY(0.06, 0.02, 0, y0 + 0.01, 0, 20), "#3a8a80", "gloss");   // the ceramic base
    B.add(cylY(0.012, LAMP_H - y0 - 0.2, 0, (y0 + 0.16 + LAMP_H - 0.07) / 2, 0, 10), GL_PAL.brass, "brass");                               // the brass neck
    B.build(r);
    this.shade = twoTone(new THREE.MeshPhongMaterial({ color: GL_PAL.lampShade, emissive: new THREE.Color(GL_PAL.lamp), side: THREE.DoubleSide, shininess: 5 }));
    const sh = mk(new THREE.CylinderGeometry(0.1, 0.16, 0.2, 32, 1, true), this.shade, false); sh.position.y = LAMP_H; r.add(sh);
    const rimB = new Batch(0.2); rimB.add(new THREE.TorusGeometry(0.16, 0.008, 6, 32).rotateX(Math.PI / 2).translate(0, LAMP_H - 0.1, 0), "#ff8a5a"); rimB.add(new THREE.TorusGeometry(0.1, 0.007, 6, 32).rotateX(Math.PI / 2).translate(0, LAMP_H + 0.1, 0), "#ff8a5a"); rimB.build(r);
    this.bulb = glowSprite(new THREE.Color(2.2, 1.7, 1.1)); this.bulb.position.set(0, LAMP_H - 0.06, 0); this.bulb.scale.setScalar(0.22); r.add(this.bulb);
    this.halo = glowSprite(new THREE.Color(1.0, 0.75, 0.45)); this.halo.position.set(0, LAMP_H, 0.05); this.halo.scale.setScalar(0.75); r.add(this.halo);
    r.traverse((m) => { m.frustumCulled = false; });
  }
  update(on: number) {
    this.shade.emissive.set("#000000").lerp(new THREE.Color(GL_PAL.lamp).multiplyScalar(1.15), on);
    this.bulb.visible = this.halo.visible = on > 0.01; (this.bulb.material as THREE.SpriteMaterial).opacity = on; (this.halo.material as THREE.SpriteMaterial).opacity = 0.7 * on;
  }
}

// ======================================================================= THE FAIRY LIGHTS
export class FairyLights {
  root = new THREE.Group();
  private bulbs: { m: THREE.MeshBasicMaterial; s: THREE.Sprite; c: THREE.Color }[] = [];
  constructor() {
    const r = this.root, z = ROOM_BACK_Z + 0.03, x0 = BED_L[0] - BED_W / 2 - 0.15, x1 = LAMP_L[0] + 0.15, xm = (x0 + x1) / 2;
    const yAt = (x: number) => { const sw = x < xm ? (x - x0) / (xm - x0) : (x - xm) / (x1 - xm); return FAIRY_Y - 0.13 * Math.sin(Math.PI * sw); };
    const B = new Batch(0.1), pts: V3[] = [];
    for (let i = 0; i <= 48; i++) { const x = x0 + ((x1 - x0) * i) / 48; pts.push([x, yAt(x), z]); }
    for (let i = 1; i < pts.length; i++) B.add(rod3(pts[i - 1], pts[i], 0.0035, 5), "#3a5a3a");
    for (const x of [x0, xm, x1]) B.add(sph(0.014, x, FAIRY_Y + 0.005, z - 0.005, 1, 1, 0.6, 8), GL_PAL.brass, "brass");                 // the little hooks
    B.build(r);
    const cols = ["#fff0c0", "#ffc070", "#ffa8b8", "#ffe090"];
    for (let i = 0; i < 16; i++) {
      const x = x0 + ((x1 - x0) * (i + 0.5)) / 16, y = yAt(x) - 0.035, c = new THREE.Color(cols[i % 4]);
      const m = new THREE.MeshBasicMaterial({ color: c.clone(), toneMapped: false });
      const b = mk(sph(0.022, 0, 0, 0, 1, 1.15, 1, 12), m, false); b.position.set(x, y, z + 0.015); r.add(b);
      const cap = mk(cylY(0.01, 0.014, 0, 0.026, 0, 8), twoTone(new THREE.MeshLambertMaterial({ color: "#3a5a3a" })), false); cap.position.copy(b.position); r.add(cap);
      const s = glowSprite(c.clone()); s.position.set(x, y, z + 0.04); s.scale.setScalar(0.16); r.add(s);
      this.bulbs.push({ m, s, c });
    }
    r.traverse((m) => { m.frustumCulled = false; });
  }
  /** on (1..0 with the lamp), tw(i) the loop-safe twinkle -1..1 */
  update(on: number, tw: (i: number) => number) {
    this.bulbs.forEach((B, i) => {
      const k = 1.25 + 0.35 * tw(i);
      B.m.color.set("#4a3a40").lerp(B.c.clone().multiplyScalar(k), on);
      B.s.visible = on > 0.01; (B.s.material as THREE.SpriteMaterial).opacity = on * (0.55 + 0.3 * tw(i));
    });
  }
}

// ======================================================================= RUG + TOYS
export const rug = () => { const m = mk(new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2), texMat(rugTex(), 0.12), false); m.scale.set(0.95, 1, 0.68); m.position.set(0.05, 0.006, 0.35); m.castShadow = false; return m; };
export const toys = () => {
  const g = new THREE.Group();
  const blk = (k: number, x: number, y: number, z: number, ry: number) => { const m = mk(new THREE.BoxGeometry(0.12, 0.12, 0.12), texMat(blockTex(k), 0.2)); m.position.set(x, y + 0.06, z); m.rotation.y = ry; g.add(m); };
  blk(0, -1.15, 0, 1.05, 0.3); blk(1, -1.0, 0, 1.12, -0.2); blk(2, -1.08, 0.12, 1.08, 0.5); blk(3, -1.3, 0, 1.3, 0.8);
  const ball = mk(new THREE.SphereGeometry(0.11, 24, 16), texMat(ballTex(), 0.2)); ball.position.set(-1.45, 0.11, 0.85); ball.rotation.set(0.4, 0.3, 0.6); g.add(ball);
  const B = new Batch(0.18);
  for (const [x, ry] of [[-1.28, 0.25], [-1.12, 0.05]] as const) {                                                                            // the slippers (by the bed)
    B.add(place(rbox(0.09, 0.04, 0.22, 0.03), x, 0.02, 0.58, 0, ry, 0), "#ff8aa8", "matte");
    B.add(sph(0.035, x + Math.sin(ry) * 0.07, 0.05, 0.58 + Math.cos(ry) * 0.07, 1, 0.8, 1, 10), "#fff4e4", "matte");                         // pompoms
  }
  B.build(g);
  g.traverse((m) => { m.frustumCulled = false; });
  return g;
};

// ======================================================================= THE CELL: crate, sack, stool
export const crate = () => {
  const g = new THREE.Group(); g.position.set(CRATE_L[0], 0, CRATE_L[2]);
  const cm = texMat(crateTex(), 0.16), W = 0.5, H = 0.36, D = 0.4;
  for (const [w, d, x, z, ry] of [[W, 0.03, 0, D / 2, 0], [W, 0.03, 0, -D / 2, 0], [D, 0.03, W / 2, 0, Math.PI / 2], [D, 0.03, -W / 2, 0, Math.PI / 2]] as const) {
    const m = mk(new THREE.BoxGeometry(w, H, d), cm); m.position.set(x, H / 2 + 0.02, z); m.rotation.y = ry; g.add(m);
  }
  const B = new Batch(0.14); B.add(boxG(W - 0.02, 0.03, D - 0.02, 0, 0.2, 0), "#8a5a32"); for (const x of [-W / 2, W / 2]) for (const z of [-D / 2, D / 2]) B.add(boxG(0.05, H + 0.04, 0.05, x, H / 2 + 0.02, z), "#8a5a32"); B.build(g);
  const kinds = ["apple", "roll", "pear", "apple", "cheese", "roll", "apple", "pear"];
  kinds.forEach((k, i) => { const f = foodMesh(k); f.position.set(-0.15 + (i % 4) * 0.1, H + 0.02 + (i < 4 ? 0 : 0.08), -0.1 + (i < 4 ? 0 : 0.12) + (i % 2) * 0.05); f.rotation.y = i * 1.3; g.add(f); });
  g.traverse((m) => { m.frustumCulled = false; });
  return g;
};
export const sack = () => {
  const g = new THREE.Group(), B = new Batch(0.14), c = "#d8b888";
  B.add(sph(0.22, 0, 0.2, 0, 1, 0.95, 0.9, 20), c, "matte"); B.add(sph(0.12, 0, 0.42, 0, 1, 0.7, 1, 14), c, "matte");
  B.add(cylY(0.06, 0.06, 0, 0.5, 0, 12, 0.08), "#b89058", "matte"); B.add(sph(0.06, 0.04, 0.56, 0.0, 1.4, 0.6, 1, 10), c, "matte");
  B.add(sph(0.07, 0.17, 0.08, 0.15, 1, 1, 1, 14), GL_PAL.apple, "gloss");                                                                    // a spilled apple
  B.build(g); g.position.set(CRATE_L[0] - 0.35, 0, CRATE_L[2] - 0.55);
  g.traverse((m) => { m.frustumCulled = false; });
  return g;
};
export const stool = () => {
  const g = new THREE.Group(), B = new Batch(0.16);
  B.add(cylY(0.17, 0.05, 0, 0.42, 0, 24), "#e0403a", "gloss");
  for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU; B.add(rod3([Math.sin(a) * 0.1, 0.4, Math.cos(a) * 0.1], [Math.sin(a) * 0.17, 0.0, Math.cos(a) * 0.17], 0.018, 8), "#8a5a32"); }
  B.add(new THREE.TorusGeometry(0.13, 0.01, 6, 24).rotateX(Math.PI / 2).translate(0, 0.16, 0), "#8a5a32");
  B.build(g); g.position.set(1.85, 0, -0.75);
  g.traverse((m) => { m.frustumCulled = false; });
  return g;
};
void cylZ;
