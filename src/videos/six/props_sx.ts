// OWNER: agent b (interior / props). Prop builders of "Foot Six" (props.ts holds the contracts + the Props class): the side table, THE
// FISHBOWL (glass, water, pebbles, a weed) + THE GOLDFISH, the lamp set (a low cabinet, a lit table lamp, a mug), a plant, the kicked-off
// sneakers (generic, no logos), the attic clutter (a spare marionette on a peg, a toolbox, a coil of string). No words anywhere.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { SX_PAL, SIDE_H, FISH_R, cycSin } from "./story";
import { Batch, cylY, cylX, cylZ, sph, boxG, torusZ, rod3, glassMesh, glassMat } from "./body_mat";
import { rbox, at as place } from "./body_kit";

const INK = "#241726";

// ---------------- THE SIDE TABLE (its top at SIDE_H, centred at the origin) ----------------
export const sideTable = () => {
  const g = new THREE.Group(), B = new Batch(0.12);
  B.add(cylY(0.23, 0.035, 0, SIDE_H - 0.0175, 0, 40), SX_PAL.sideTable);
  B.add(cylY(0.235, 0.012, 0, SIDE_H - 0.03, 0, 40), SX_PAL.floorDk);
  B.add(cylY(0.16, 0.004, 0, SIDE_H + 0.002, 0, 32), "#fff4e4", "matte");                 // a doily
  B.add(cylY(0.03, SIDE_H - 0.08, 0, (SIDE_H - 0.08) / 2 + 0.04, 0, 14, 0.04), SX_PAL.sideTable);
  B.add(sph(0.05, 0, SIDE_H * 0.5, 0, 1, 0.7, 1, 14), SX_PAL.floorDk);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.3; B.add(rod3([0, 0.06, 0], [Math.cos(a) * 0.18, 0.012, Math.sin(a) * 0.18], 0.018, 8, 0.012), SX_PAL.floorDk); }
  B.build(g); return g;
};

// ---------------- THE FISHBOWL (its base centre at the group origin) ----------------
const bowlProfile = (inset = 0): THREE.Vector2[] => {
  const P: THREE.Vector2[] = [];
  for (let i = 0; i <= 24; i++) {
    const y = (i / 24) * 0.27, a = Math.acos(THREE.MathUtils.clamp((y - FISH_R * 0.9) / (FISH_R * 1.0), -1, 1));
    P.push(new THREE.Vector2(Math.max(0.001, Math.sin(a) * FISH_R * 1.02 - inset), y));
  }
  return P;
};
export class Fishbowl {
  root = new THREE.Group(); private bubbles: THREE.Mesh[] = [];
  constructor() {
    const r = this.root, B = new Batch(0.25);
    const water = new THREE.LatheGeometry(bowlProfile(0.006).filter((p) => p.y <= 0.215), 40);
    const wm = new THREE.Mesh(water, glassMat("#2a9cf0", 0.4, 0.2, "water")); wm.layers.set(NOINK); wm.renderOrder = 3; r.add(wm);
    const top = new THREE.Mesh(new THREE.CircleGeometry(bowlProfile(0.006)[19].x, 40), glassMat("#9ad8f8", 0.4, 0.1, "watertop")); top.rotation.x = -Math.PI / 2; top.position.y = 0.215; top.layers.set(NOINK); top.renderOrder = 3; r.add(top);
    const gl = glassMesh(new THREE.LatheGeometry(bowlProfile(), 40), SX_PAL.bowl, 0.12, 0.55); r.add(gl);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(bowlProfile()[24].x, 0.007, 8, 40), new THREE.MeshBasicMaterial({ color: "#e8f6ff", transparent: true, opacity: 0.85 }));
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.27; rim.layers.set(NOINK); r.add(rim);
    const cols = ["#e8d8b8", "#c8a888", "#f0a0a0", "#a0c8e0", "#ffffff"];
    for (let i = 0; i < 26; i++) { const a = i * 2.4, d = 0.02 + 0.07 * ((i * 37) % 11) / 11; B.add(sph(0.013, Math.cos(a) * d, 0.012, Math.sin(a) * d, 1, 0.7, 1, 8), cols[i % cols.length], "gloss"); }
    for (let k = 0; k < 3; k++) { const x = -0.05 + k * 0.03; B.add(rod3([x, 0.01, -0.04], [x + 0.02 * (k - 1), 0.11 + 0.02 * k, -0.05], 0.009, 6, 0.003), "#3e9a4a"); }
    B.build(r, false);
    for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.006, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.8 })); m.layers.set(NOINK); r.add(m); this.bubbles.push(m); }
  }
  update(f: number) {
    this.bubbles.forEach((m, i) => { const u = (((f / 40 + i / 3) % 1) + 1) % 1; m.position.set(0.04 - i * 0.02, 0.06 + u * 0.15, 0.03); m.scale.setScalar(0.6 + u * 0.6); (m.material as THREE.MeshBasicMaterial).opacity = 0.8 * Math.sin(u * Math.PI); });
  }
}

// ---------------- THE GOLDFISH (faces +x) ----------------
export class Goldfish {
  root = new THREE.Group(); private tail = new THREE.Group(); private body = new THREE.Group();
  constructor() {
    const B = new Batch(0.3), orange = SX_PAL.fish;
    B.add(sph(0.03, 0, 0, 0, 1.45, 1, 0.7, 18), orange, "gloss");
    B.add(sph(0.018, 0.028, -0.004, 0, 1, 0.9, 0.75, 12), "#ffa040", "gloss");
    B.add(place(new THREE.ConeGeometry(0.018, 0.035, 3), -0.005, 0.034, 0, 0, 0, 0.5), "#ff7010");           // the dorsal fin
    for (const s of [-1, 1]) {
      B.add(sph(0.011, 0.024, 0.008, s * 0.016, 1, 1, 0.5, 12), "#ffffff", "gloss");                      // the googly eyes
      B.add(sph(0.0065, 0.028, 0.008, s * 0.0215, 1, 1, 0.5, 10), INK, "gloss");
      B.add(place(new THREE.ConeGeometry(0.009, 0.022, 3), 0.0, -0.015, s * 0.018, s * 1.2, 0, -0.6), "#ff7010"); // the side fins
    }
    B.build(this.body, false);
    const T = new Batch(0.3), sh = new THREE.Shape();
    sh.moveTo(0, 0); sh.quadraticCurveTo(-0.03, 0.04, -0.05, 0.035); sh.quadraticCurveTo(-0.035, 0, -0.05, -0.035); sh.quadraticCurveTo(-0.03, -0.04, 0, 0);
    const tg = new THREE.ExtrudeGeometry(sh, { depth: 0.004, bevelEnabled: false }); tg.translate(0, 0, -0.002);
    T.add(tg, "#ff6a10", "gloss", THREE.DoubleSide); T.build(this.tail, false);
    this.tail.position.x = -0.038; this.body.add(this.tail);
    this.root.add(this.body); this.body.scale.setScalar(1.7); // (QA fix B11) a BIG goldfish (it must read at phone size)
  }
  update(C: [number, number, number], heading: number, f: number, shake: number) {
    this.root.position.set(...C); this.root.rotation.y = heading;
    this.tail.rotation.y = 0.45 * cycSin(f, 8) + shake; this.body.rotation.z = 0.06 * cycSin(f, 2);
  }
}

// ---------------- THE LAMP SET (the low cabinet + the lit lamp + a mug; footprint centre at the origin) ----------------
export const lampSet = (lampH: number) => {
  const g = new THREE.Group(), B = new Batch(0.12), cabH = 0.5;
  B.add(place(rbox(0.46, cabH, 0.36, 0.02), 0, cabH / 2, 0), SX_PAL.chairDk);
  B.add(place(rbox(0.48, 0.03, 0.38, 0.01), 0, cabH + 0.005, 0), SX_PAL.chair);
  for (const x of [-0.11, 0.11]) { B.add(place(rbox(0.2, 0.36, 0.01, 0.01), x, 0.24, 0.18), SX_PAL.chair); B.add(sph(0.012, x + (x < 0 ? 0.07 : -0.07), 0.26, 0.19, 1, 1, 1, 8), "#d8a83a", "brass"); }
  B.add(sph(0.075, -0.06, cabH + 0.1, -0.02, 1, 1.25, 1, 18), "#4aa0a0", "gloss");                               // the ceramic base
  B.add(cylY(0.012, lampH - 0.12 - cabH - 0.18, -0.06, cabH + 0.18 + (lampH - 0.12 - cabH - 0.18) / 2, -0.02, 8), "#d8a83a", "brass");
  B.add(cylY(0.04, 0.1, 0.13, cabH + 0.065, 0.05, 16), "#f4f0e8", "gloss");                                     // the mug
  B.add(torusZ(0.025, 0.007, 0.175, cabH + 0.065, 0.05, 16, 8), "#f4f0e8", "gloss");
  B.add(cylY(0.034, 0.004, 0.13, cabH + 0.113, 0.05, 16), "#6a3a1a", "matte");
  B.build(g);
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.22, 32, 1, true), twoTone(new THREE.MeshLambertMaterial({ color: SX_PAL.lampShade, emissive: new THREE.Color(SX_PAL.lamp).multiplyScalar(0.9), side: THREE.DoubleSide })));
  shade.position.set(-0.06, lampH, -0.02); shade.castShadow = true; g.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 10), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.1, 1.3), toneMapped: false }));
  bulb.position.set(-0.06, lampH - 0.06, -0.02); bulb.layers.set(NOINK); g.add(bulb);
  return g;
};
export const plant = () => {
  const g = new THREE.Group(), B = new Batch(0.12);
  B.add(cylY(0.09, 0.2, 0, 0.1, 0, 18, 0.11), "#d0643a"); B.add(cylY(0.115, 0.03, 0, 0.2, 0, 18), "#e07a4a");
  for (let i = 0; i < 9; i++) { const a = i * 2.3, L = 0.22 + 0.08 * ((i * 7) % 5) / 5; B.add(place(sph(0.05, 0, 0, 0, 0.45, 1.5, 0.22, 10), Math.cos(a) * L * 0.45, 0.22 + L * 0.7, Math.sin(a) * L * 0.45, 0, -a, 0.55), i % 2 ? "#3e9a4a" : "#5ab85a"); }
  B.build(g);
  return g;
};
// ---------------- a kicked-off SNEAKER (generic: no logo; lying on its sole, toe toward +x) ----------------
export const sneaker = (col: string) => {
  const g = new THREE.Group(), B = new Batch(0.15);
  B.add(place(rbox(0.26, 0.028, 0.1, 0.013), 0, 0.014, 0), "#f8f4ec");                                     // the sole
  B.add(sph(0.06, 0.04, 0.04, 0, 1.5, 0.55, 0.82, 16), col);                                                 // the toe box
  B.add(place(rbox(0.13, 0.07, 0.092, 0.03), -0.055, 0.058, 0), col);                                       // the heel
  B.add(sph(0.034, -0.05, 0.092, 0, 1.3, 0.35, 0.9, 14), INK, "matte");                                     // the opening
  for (let i = 0; i < 3; i++) B.add(boxG(0.008, 0.006, 0.055, 0.02 + i * 0.024, 0.072 - i * 0.006, 0), "#ffffff", "matte");
  B.add(boxG(0.2, 0.012, 0.103, 0.0, 0.03, 0), "#e8e0d0", "matte");                                        // the foxing stripe
  B.build(g); return g;
};

// ---------------- THE ATTIC CLUTTER ----------------
export const spareMarionette = () => {
  const g = new THREE.Group(), B = new Batch(0.18), w = SX_PAL.wood;
  B.add(cylZ(0.015, 0.05, 0, 0.02, -0.02, 8), SX_PAL.woodDk);                                  // the wall peg
  B.add(rod3([0, 0.02, 0.01], [0, -0.12, 0.02], 0.003), SX_PAL.string, "matte");
  B.add(sph(0.06, 0, -0.18, 0.03, 1, 1, 1, 14), w);
  B.add(sph(0.016, 0, -0.18, 0.09, 1, 1, 1, 10), "#e0303a", "gloss");                            // its red nose
  for (const s of [-1, 1]) B.add(sph(0.009, s * 0.022, -0.165, 0.083, 1, 1, 0.5, 8), INK, "gloss");
  B.add(place(rbox(0.11, 0.15, 0.07, 0.03), 0, -0.32, 0.03), SX_PAL.stripeRed);
  for (const s of [-1, 1]) { B.add(rod3([s * 0.06, -0.26, 0.03], [s * 0.09, -0.42, 0.04], 0.012), w); B.add(rod3([s * 0.03, -0.4, 0.03], [s * 0.035, -0.6, 0.05], 0.014), w); }
  B.build(g); return g;
};
export const toolbox = () => {
  const g = new THREE.Group(), B = new Batch(0.15);
  B.add(place(rbox(0.36, 0.16, 0.18, 0.02), 0, 0.08, 0), "#d84a3a", "gloss");
  B.add(place(rbox(0.37, 0.03, 0.19, 0.01), 0, 0.155, 0), "#a8302a", "gloss");
  B.add(rod3([-0.08, 0.17, 0], [-0.08, 0.22, 0], 0.008), "#c0c0c0", "chrome"); B.add(rod3([0.08, 0.17, 0], [0.08, 0.22, 0], 0.008), "#c0c0c0", "chrome");
  B.add(cylX(0.012, 0.18, 0, 0.225, 0, 10), INK, "rubber");
  B.build(g); return g;
};
export const stringCoil = () => {
  const g = new THREE.Group(), B = new Batch(0.15);
  for (let i = 0; i < 5; i++) B.add(place(new THREE.TorusGeometry(0.09 - i * 0.004, 0.006, 6, 32), 0, 0.006 + i * 0.009, 0, Math.PI / 2, 0, 0), SX_PAL.string, "matte");
  B.build(g); return g;
};
