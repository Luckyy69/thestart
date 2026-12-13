// OWNER: agent b (interior). THE CELL's gag machines of "Face Glow" (body.ts holds the contracts + the Body class):
//   Furnace    THE POTBELLY FURNACE: a lathed cast-iron belly on four stubby feet, brass bands + rivets, a round glowing MOUTH (the door
//              swung open on its hinge), the fire inside (layered emissive discs: flicker on cellAt.fire, the ROAR puff), a little pressure
//              DIAL whose needle jumps on the roar (no numbers), THE CHIMNEY straight up through the roof hatch to CHIMNEY_TOP (brass collars,
//              a little hat cowl on three struts: the photons puff out under it)
//   Conveyor   THE CONVEYOR: a teal belt (its ribs scroll with cellAt.belt) on end rollers, side rails, four legs (the food HOPS off its
//              end into the mouth: body foodDrawAt)
//   foodMesh   THE FOOD (ROUND, chunky, cute): a red apple (stem + leaf), a golden round bread roll (score marks), a yellow cheese wedge
//              (holes), a green pear. No long shapes.
//   Lever      THE LEVER: an iron pedestal + a brass notched quadrant, a flat iron bar (boxy) with a red T-HANDLE crossbar on top = leverAt.grip
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { V3, GL_PAL, CELL, FURNACE_L, FURNACE_R, FURNACE_H, FURNACE_MOUTH, CHIMNEY_TOP, BELT_A, BELT_B, BELT_H, LEVER_L, LEVER_LEN, CL_CEIL, clamp01 } from "./story";
import { Batch, cylY, cylZ, cylX, sph, boxG, torusZ, rod3 } from "./body_mat";
import { rbox, at as place } from "./body_kit";
import { beltTex } from "./body_glart";

const mk = (g: THREE.BufferGeometry, m: THREE.Material, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; o.frustumCulled = false; return o; };
const C = (x: number, y: number, z: number): V3 => [CELL[0] + x, CELL[1] + y, CELL[2] + z];

// ======================================================================= THE FURNACE
/** the belly radius at height y (0 .. FURNACE_H) */
const bellyR = (y: number) => {
  const u = y / FURNACE_H;
  return FURNACE_R * (0.62 + 0.38 * Math.sin(Math.PI * Math.min(1, (u - 0.06) / 0.86)) ** 0.8);
};
/** the furnace front surface z (local to the furnace centre) at height y */
export const MOUTH_R = 0.19;
const glowDisc = (r: number, inner: string, outer: string) => {
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, inner); gr.addColorStop(0.55, outer); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.CircleGeometry(r, 40), new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
};
export class Furnace {
  root = new THREE.Group();
  private fireBack: THREE.MeshBasicMaterial; private flames: THREE.Mesh[] = []; private halo: THREE.Mesh; private dial = new THREE.Group();
  constructor() {
    const r = this.root, base = C(FURNACE_L[0], 0, FURNACE_L[2]); r.position.set(...base);
    const B = new Batch(0.12), iron = GL_PAL.furnace, hi = GL_PAL.furnaceHi, brass = GL_PAL.brass;
    // the belly (lathe)
    const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0.1)];
    for (let i = 0; i <= 24; i++) { const y = 0.1 + (FURNACE_H - 0.16) * (i / 24); pts.push(new THREE.Vector2(bellyR(y), y)); }
    pts.push(new THREE.Vector2(FURNACE_R * 0.66, FURNACE_H - 0.04), new THREE.Vector2(FURNACE_R * 0.7, FURNACE_H), new THREE.Vector2(0, FURNACE_H));
    B.add(new THREE.LatheGeometry(pts, 40), iron, "gloss");
    B.add(cylY(FURNACE_R * 0.74, 0.06, 0, 0.11, 0, 40), hi, "gloss");                                           // the base ring
    B.add(cylY(FURNACE_R * 0.74, 0.04, 0, FURNACE_H + 0.01, 0, 40, FURNACE_R * 0.66), hi, "gloss");             // the top plate
    for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; B.add(sph(0.075, Math.sin(a) * FURNACE_R * 0.6, 0.06, Math.cos(a) * FURNACE_R * 0.6, 1, 0.85, 1, 14), iron, "gloss"); }
    for (const y of [0.3, 0.95]) {                                                                                // brass bands + rivets
      B.add(torusZ(bellyR(y) + 0.008, 0.02, 0, 0, 0, 56, 8).rotateX(Math.PI / 2).translate(0, y, 0), brass, "brass");
      for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; if (Math.abs(Math.sin(a / 2)) < 0.12) continue; B.add(sph(0.014, Math.sin(a) * (bellyR(y) + 0.026), y, Math.cos(a) * (bellyR(y) + 0.026), 1, 1, 1, 8), "#f0d890", "brass"); }
    }
    // THE MOUTH: a brass collar round the opening + the open door on its hinge (screen-right)
    const my = FURNACE_MOUTH[1], mz = bellyR(my) - 0.02;
    B.add(torusZ(MOUTH_R + 0.02, 0.028, 0, my, mz + 0.01, 48, 10), brass, "brass");
    const hx = MOUTH_R + 0.05, door = new THREE.Group();
    const Bd = new Batch(0.12); Bd.add(cylZ(MOUTH_R + 0.03, 0.035, -(MOUTH_R + 0.05), 0, 0, 40), iron, "gloss"); Bd.add(torusZ(MOUTH_R + 0.02, 0.015, -(MOUTH_R + 0.05), 0, 0.02, 40, 8), brass, "brass");
    for (let i = 0; i < 4; i++) Bd.add(boxG(0.012, (MOUTH_R + 0.0) * 1.4, 0.01, -(MOUTH_R + 0.05) - 0.09 + i * 0.06, 0, 0.02), hi, "gloss");   // vent slots
    Bd.add(place(rbox(0.05, 0.03, 0.05, 0.01), -(MOUTH_R + 0.05) - (MOUTH_R + 0.02), 0, 0.045), brass, "brass");  // the latch knob
    Bd.build(door); door.position.set(hx, my, mz + 0.02); door.rotation.y = 1.95; r.add(door);
    B.add(cylY(0.02, 0.2, hx, my, mz + 0.02, 12), brass, "brass");                                                // the hinge pin
    // the little pressure dial (upper left of the belly; its needle jumps on the roar)
    const dy = 0.98, dx = -0.2, dz = Math.sqrt(Math.max(0, bellyR(dy) ** 2 - dx * dx)) + 0.01;
    B.add(cylZ(0.075, 0.04, dx, dy, dz, 32), brass, "brass");
    B.build(r);
    const dialFace = mk(new THREE.CircleGeometry(0.062, 32), new THREE.MeshBasicMaterial({ map: dialTex(), toneMapped: false }), false); dialFace.position.set(dx, dy, dz + 0.021); r.add(dialFace);
    const Bn = new Batch(0.2); Bn.add(boxG(0.008, 0.05, 0.004, 0, 0.022, 0), GL_PAL.needle, "gloss"); Bn.add(cylZ(0.009, 0.006, 0, 0, 0, 12), "#241726", "gloss"); Bn.build(this.dial, false);
    this.dial.position.set(dx, dy, dz + 0.026); r.add(this.dial);
    // THE FIRE inside the mouth: the painted firebox (coals + flame tongues; two drawings cross-fade on the flicker) + a soft glow
    this.fireBack = new THREE.MeshBasicMaterial({ map: fireTex(0), toneMapped: false });
    const fb = mk(new THREE.CircleGeometry(MOUTH_R, 40), this.fireBack, false); fb.position.set(0, my, mz + 0.005); r.add(fb);
    const f2 = mk(new THREE.CircleGeometry(MOUTH_R, 40), new THREE.MeshBasicMaterial({ map: fireTex(1), toneMapped: false, transparent: true, depthWrite: false }), false);
    f2.position.set(0, my, mz + 0.007); f2.layers.set(NOINK); r.add(f2); this.flames.push(f2);
    const core = glowDisc(MOUTH_R * 0.8, "rgba(255,250,210,0.9)", "rgba(255,190,80,0.35)"); core.position.set(0, my - 0.03, mz + 0.009); core.layers.set(NOINK); core.renderOrder = 4; r.add(core); this.flames.push(core);
    this.halo = glowDisc(MOUTH_R * 2.1, "rgba(255,180,90,0.55)", "rgba(255,120,40,0.18)"); this.halo.position.set(0, my, mz + 0.06); this.halo.layers.set(NOINK); this.halo.renderOrder = 5; r.add(this.halo);
    // THE CHIMNEY (straight up through the roof hatch) + its cowl
    const Bc = new Batch(0.1), top = CHIMNEY_TOP[1];
    Bc.add(cylY(0.105, top - FURNACE_H, 0, (FURNACE_H + top) / 2, 0, 24), iron, "gloss");
    Bc.add(cylY(0.14, 0.08, 0, FURNACE_H + 0.06, 0, 24, 0.12), brass, "brass");                                  // the base collar
    for (let y = FURNACE_H + 0.7; y < top - 0.2; y += 0.75) Bc.add(cylY(0.125, 0.045, 0, y, 0, 24), brass, "brass");
    Bc.add(cylY(0.125, 0.05, 0, top - 0.02, 0, 24), brass, "brass");                                             // the lip
    for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2; Bc.add(boxG(0.014, 0.16, 0.014, Math.sin(a) * 0.1, top + 0.08, Math.cos(a) * 0.1), iron, "gloss"); }
    Bc.add(cylY(0.2, 0.09, 0, top + 0.2, 0, 32, 0.04), iron, "gloss");                                          // the hat cowl (a flat cone)
    Bc.add(sph(0.03, 0, top + 0.26, 0, 1, 1, 1, 10), brass, "brass");
    Bc.build(r);
    void CL_CEIL;
    r.traverse((m) => { m.frustumCulled = false; });
  }
  /** fire (0.6 idle .. 2+), roar (envelope), flick (-1..1 a seeded flicker) */
  update(fire: number, roar: number, flick: number) {
    const k = clamp01((fire - 0.4) / 1.4);
    this.fireBack.color.setScalar(1.0 + 0.5 * k + 0.06 * flick);
    const m2 = this.flames[0].material as THREE.MeshBasicMaterial; m2.opacity = 0.5 + 0.5 * flick; m2.color.setScalar(1.0 + 0.5 * k);
    this.flames[1].scale.setScalar(0.9 + 0.06 * flick + 0.4 * roar); (this.flames[1].material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.45 * k;
    this.halo.scale.setScalar(1 + 0.6 * roar); (this.halo.material as THREE.MeshBasicMaterial).opacity = 0.55 + 0.45 * roar + 0.08 * flick;
    this.dial.rotation.z = 1.2 - 2.2 * clamp01(0.25 + 0.6 * k + 0.25 * roar) + 0.04 * flick;
  }
}
/** the painted firebox (k: two flame drawings) */
const fireT: THREE.CanvasTexture[] = [];
const fireTex = (k: 0 | 1) => {
  if (fireT[k]) return fireT[k];
  const cv = document.createElement("canvas"); cv.width = cv.height = 512; const g = cv.getContext("2d")!;
  if (k === 0) { const gr = g.createRadialGradient(256, 330, 20, 256, 260, 300); gr.addColorStop(0, "#ffd070"); gr.addColorStop(0.45, "#ff7a1a"); gr.addColorStop(1, "#8a1a10"); g.fillStyle = gr; g.fillRect(0, 0, 512, 512); }
  const tongue = (x: number, w: number, h: number, c0: string, c1: string, lean: number) => {
    const y0 = 420, gr = g.createLinearGradient(0, y0, 0, y0 - h); gr.addColorStop(0, c0); gr.addColorStop(1, c1);
    g.beginPath(); g.moveTo(x - w, y0); g.bezierCurveTo(x - w, y0 - h * 0.45, x + lean - w * 0.3, y0 - h * 0.7, x + lean, y0 - h);
    g.bezierCurveTo(x + lean + w * 0.3, y0 - h * 0.7, x + w, y0 - h * 0.45, x + w, y0); g.closePath(); g.fillStyle = gr; g.fill();
  };
  const L = k === 0 ? [[150, 70, 230, -20], [256, 95, 320, 15], [360, 72, 250, 25], [205, 50, 170, -10], [312, 50, 190, 10]] : [[170, 75, 260, 18], [270, 90, 290, -18], [350, 65, 220, -10], [225, 45, 150, 12], [300, 55, 200, 5]];
  for (const [x, w, h, l] of L) tongue(x, w, h, "rgba(255,150,40,0.95)", "rgba(255,90,20,0)", l);
  for (const [x, w, h, l] of L) tongue(x, w * 0.55, h * 0.7, "rgba(255,240,160,1)", "rgba(255,220,120,0)", l * 0.7);
  for (let i = 0; i < 9; i++) { const x = 90 + i * 42, y = 430 + (i % 2) * 18; const gr = g.createRadialGradient(x, y, 4, x, y, 34); gr.addColorStop(0, k ? "#fff0a0" : "#ffd060"); gr.addColorStop(1, "#c8301a"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 32, 0, Math.PI * 2); g.fill(); }
  const v = g.createRadialGradient(256, 256, 170, 256, 256, 256); v.addColorStop(0, "rgba(60,0,0,0)"); v.addColorStop(1, "rgba(60,8,4,0.85)"); g.fillStyle = v; g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; fireT[k] = t; return t;
};
let dialT: THREE.CanvasTexture | null = null;
const dialTex = () => {
  if (dialT) return dialT;
  const cv = document.createElement("canvas"); cv.width = cv.height = 256; const g = cv.getContext("2d")!;
  g.fillStyle = "#fff4dc"; g.beginPath(); g.arc(128, 128, 128, 0, Math.PI * 2); g.fill();
  const arc = (a0: number, a1: number, c: string) => { g.strokeStyle = c; g.lineWidth = 26; g.beginPath(); g.arc(128, 128, 92, a0, a1); g.stroke(); };
  arc(Math.PI * 0.75, Math.PI * 1.5, "#7fd18a"); arc(Math.PI * 1.5, Math.PI * 1.95, "#ffd23a"); arc(Math.PI * 1.95, Math.PI * 2.25, "#ee5a4a");
  g.fillStyle = "#241726"; for (let i = 0; i <= 8; i++) { const a = Math.PI * 0.75 + (i / 8) * Math.PI * 1.5; g.save(); g.translate(128, 128); g.rotate(a); g.fillRect(70, -4, 26, 8); g.restore(); }
  g.lineWidth = 10; g.strokeStyle = "#241726"; g.beginPath(); g.arc(128, 128, 122, 0, Math.PI * 2); g.stroke();
  dialT = new THREE.CanvasTexture(cv); dialT.colorSpace = THREE.SRGBColorSpace; return dialT;
};

// ======================================================================= THE CONVEYOR (+ the chute into the mouth)
export const MOUTH_IN: V3 = C(FURNACE_MOUTH[0] - 0.02, FURNACE_MOUTH[1] - 0.01, FURNACE_L[2] + bellyR(FURNACE_MOUTH[1]) - 0.1);
export class Conveyor {
  root = new THREE.Group();
  private map: THREE.Texture;
  constructor() {
    const r = this.root, A = BELT_A, Bp = BELT_B, dx = Bp[0] - A[0], dz = Bp[2] - A[2], L = Math.hypot(dx, dz), yaw = Math.atan2(dx, dz);
    const g = new THREE.Group(); g.position.set(...C((A[0] + Bp[0]) / 2, 0, (A[2] + Bp[2]) / 2)); g.rotation.y = yaw; r.add(g);    // local +z = toward the mouth
    const B = new Batch(0.14), W = 0.32, top = BELT_H, frame = GL_PAL.beltDk;
    for (const s of [-1, 1]) {
      B.add(place(rbox(0.035, 0.09, L + 0.08, 0.01), s * (W / 2 + 0.02), top - 0.035, 0), frame, "gloss");      // side rails
      for (const z of [-L / 2 + 0.08, L / 2 - 0.08]) B.add(place(rbox(0.04, top - 0.08, 0.04, 0.01), s * (W / 2 - 0.01), (top - 0.08) / 2, z), "#3a3e48", "gloss"); // legs
      for (const z of [-L / 2 + 0.08, L / 2 - 0.08]) B.add(place(rbox(0.07, 0.03, 0.07, 0.01), s * (W / 2 - 0.01), 0.015, z), "#241726", "rubber");
      for (let i = 0; i < 5; i++) B.add(cylX(0.012, 0.012, s * (W / 2 + 0.04), top - 0.035, -L / 2 + 0.1 + (i * (L - 0.2)) / 4, 10), GL_PAL.brass, "brass"); // bolts
    }
    for (const z of [-L / 2, L / 2]) B.add(cylX(0.04, W + 0.02, 0, top - 0.04, z, 20), "#c8ccd4", "chrome");      // end rollers
    B.add(place(rbox(W + 0.02, 0.02, L - 0.1, 0.006), 0, 0.25, 0), frame, "gloss");                               // the lower shelf
    B.build(g);
    this.map = beltTex().clone(); this.map.needsUpdate = true; this.map.wrapS = this.map.wrapT = THREE.RepeatWrapping; this.map.repeat.set(1, L / 0.3);
    const bm = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map: this.map, emissive: new THREE.Color(0.12, 0.12, 0.12), emissiveMap: this.map, shininess: 10 }));
    const belt = mk(new THREE.PlaneGeometry(W, L).rotateX(-Math.PI / 2), bm); belt.position.y = top - 0.001; g.add(belt);
    r.traverse((m) => { m.frustumCulled = false; });
  }
  update(belt: number) { this.map.offset.y = -belt / 0.3; }
}

// ======================================================================= THE FOOD (round + chunky)
export const foodMesh = (kind: string) => {
  const g = new THREE.Group(), B = new Batch(0.22);
  if (kind === "apple") {
    B.add(sph(0.075, 0, 0, 0, 1.05, 0.92, 1.05, 20), GL_PAL.apple, "gloss"); B.add(sph(0.03, -0.025, 0.035, 0.05, 1, 0.6, 0.6, 10), "#ff7a7a", "gloss");
    B.add(cylY(0.007, 0.05, 0.004, 0.08, 0, 6), "#6a3a1a"); B.add(sph(0.026, 0.028, 0.085, 0, 1.4, 0.35, 0.8, 10), "#5ab83a", "paint");
  } else if (kind === "roll") {
    B.add(sph(0.08, 0, 0, 0, 1.1, 0.72, 1.0, 20), GL_PAL.roll, "paint");
    for (const x of [-0.035, 0, 0.035]) B.add(place(rbox(0.012, 0.012, 0.09, 0.005), x, 0.055, 0, 0, 0, 0.0), "#b8742a", "paint");
    B.add(sph(0.05, -0.02, 0.025, 0.02, 1.2, 0.5, 1, 12), "#f8c870", "paint");
  } else if (kind === "cheese") {
    const s = new THREE.Shape(); s.moveTo(-0.08, -0.05); s.lineTo(0.08, -0.05); s.lineTo(-0.08, 0.06); s.closePath();
    const eg = new THREE.ExtrudeGeometry(s, { depth: 0.11, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.01, bevelSegments: 2 }); eg.translate(0, 0, -0.055);
    B.add(eg, GL_PAL.cheese, "paint");
    for (const [x, y] of [[-0.05, -0.02], [-0.02, 0.0], [-0.055, 0.025]]) B.add(sph(0.012, x, y, 0.066, 1, 1, 0.4, 10), "#e0a820", "matte");
  } else {
    B.add(sph(0.07, 0, -0.01, 0, 1, 0.95, 1, 20), GL_PAL.pear, "gloss"); B.add(sph(0.045, 0, 0.06, 0, 1, 1.1, 1, 16), GL_PAL.pear, "gloss");
    B.add(cylY(0.007, 0.045, 0.006, 0.12, 0, 6), "#6a3a1a"); B.add(sph(0.025, -0.025, 0.0, 0.05, 1, 0.7, 0.6, 10), "#c8f07a", "gloss");
  }
  B.build(g); g.traverse((m) => { m.frustumCulled = false; }); return g;
};

// ======================================================================= THE LEVER
export class Lever {
  root = new THREE.Group();
  private arm = new THREE.Group();
  constructor() {
    const r = this.root, P = C(...LEVER_L); r.position.set(...P);
    const B = new Batch(0.14), iron = GL_PAL.furnace;
    B.add(place(rbox(0.14, LEVER_L[1] - 0.02, 0.14, 0.02), 0, -(LEVER_L[1] - 0.02) / 2 - 0.02, 0), iron, "gloss");   // the pedestal
    B.add(place(rbox(0.22, 0.04, 0.22, 0.012), 0, -LEVER_L[1] + 0.02, 0), GL_PAL.furnaceHi, "gloss");
    // the brass quadrant (a half-disc on the pedestal's side, notched teeth)
    const q = new THREE.Shape(); q.moveTo(0, 0); for (let i = 0; i <= 24; i++) { const a = -0.5 + (i / 24) * 1.7, rr = i % 3 === 0 ? 0.2 : 0.185; q.lineTo(Math.cos(a - Math.PI / 2 + Math.PI) * 0 + Math.sin(a) * rr, Math.cos(a) * rr); } q.closePath();
    const qg = new THREE.ExtrudeGeometry(q, { depth: 0.014, bevelEnabled: false }); qg.rotateY(-Math.PI / 2); qg.translate(-0.075, 0, 0);
    B.add(qg, GL_PAL.brass, "brass");
    B.add(cylX(0.035, 0.2, 0, 0, 0, 18), GL_PAL.brass, "brass");                                                     // the pivot boss
    B.build(r);
    const Ba = new Batch(0.2);
    Ba.add(place(rbox(0.06, LEVER_LEN, 0.028, 0.008), 0, LEVER_LEN / 2, 0), "#4a3a3e", "gloss");                      // the flat iron bar
    Ba.add(place(rbox(0.22, 0.05, 0.05, 0.02), 0, LEVER_LEN, 0), GL_PAL.lever, "gloss");                              // THE RED T-HANDLE
    for (const s of [-1, 1]) Ba.add(cylX(0.03, 0.02, s * 0.115, LEVER_LEN, 0, 14), GL_PAL.lever, "gloss");
    Ba.build(this.arm); r.add(this.arm);
    r.traverse((m) => { m.frustumCulled = false; });
  }
  update(ang: number) { this.arm.rotation.x = ang; }
}
void rod3;
