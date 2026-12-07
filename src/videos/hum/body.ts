// OWNER: agent b (interior). THE GAG MACHINES of THE HEAD HOUSE (shots 4-7; pure functions of (id, t); everything in WORLD coordinates,
// frustumCulled = false; painted Batch parts (body_mat) with a self-glow so they read in every look; NOTHING pops: every change eases;
// every cumulative thing (the pile, the cheek) only GROWS).
//   THE LUNG BELLOWS: two leather-and-wood fireside bellows standing nozzle-up in the basement either side of LUNGS_L (pear boards hinged
//     at the nozzle, a pleated leather fan between them, brass nozzles, handles), pumping (period 18 frames, x houseAt.flow).
//   THE AIR CROWD (body_air.ts): the stream up the throat, past the singer (note hats), tiptoeing through the trapdoor, out of the nostril
//     doors as NOTES; the jam from the CLAMP; THE PILE (only grows, bangs); the cheek overflow; the squash onto the singer.
//   THE SOFT-PALATE TRAPDOOR (velumAt): a pink plank flap hinged at VELUM_L (brass ring pull, hinge barrel): LOWERED (open to the nose)
//     all through shot 4; in 6-7 it flips per letter (coldAt.velum).
//   THE MOUTH DOOR (mouthDoorAt): red LIP doors on the head's front at MOUTH_DOOR_L (the upper lip hinged at its top, the lower at its
//     bottom: they part in PROFILE for the front cameras), a brass hasp + a PADLOCK in shot 4 (it swings on houseAt.rattle frame pairs,
//     the lips shake), a brass knob inside (the hero air bean's hand); in 6-7 they open for the mouth letters (coldAt.mouthOpen).
//   THE CHEEK BALLOON (cheekAt): a translucent pink rubber balloon (fresnel rim + an inked outline ring + a shine that grows) off the mouth
//     room at CHEEK_L: CHEEK_R0 -> CHEEK_R1 on houseAt.cheek (only grows), its skin thinning, air beans pressed inside.
//   THE NOSTRIL DOORS (nostrilDoorsAt): two round porthole doors (brass rims, wooden leaves with a little window) on the nose tower's
//     underside-front (NOSTRIL_L +- NOSTRIL_DZ, facing down-forward), swinging outward while the hum flows / the nasal letters leave /
//     the nose talks; pinched OVAL + shut by the giant peg (365) and the cork (720).
//   THE GIANT CLOTHES-PEG (giantPegAt): the hero peg's design (props_peg PegRig) 1.8 m long, in PROFILE (axis +x, jaws above + below the
//     nose tip): it swings in from the upper right, jaws opening wide (352-363), and CLAMPS the nose tip (363-365, the lower jaw squeezing
//     the nostril doors shut), a damped rock on clampHit.
//   THE LETTERS (letterAt, LETTERS): chunky EXTRUDED 3D letters traced from a heavy font (body_glyph: rounded bevels, ink outline, glossy
//     paint: M / N red letterNose, mouth letters yellow letterMouth, B / D a dizzy red), 0.42 m tall, with stuck-on googly eyes + a smile
//     placed on solid paint (dazed spirals + a wobbly mouth for B / D); they grow out of the voice box, lean into their flight, pop at the
//     exit, take a little BOW outside, shrink away before `gone` (B / D stay, swaying, to the cut 803); squash on the BONK.
//   THE CORK (corkAt): a gooey green-yellow cartoon plug (an oval mushroom cap of goo + a shine + three hanging drips), carried overhead by
//     the germ, rammed into the nostril doors 716-722 (SPLOT 720), plugged; it squashes + jiggles on each BONK.
// Generic, no logos or brands.
import * as THREE from "three";
import {
  SHOTS, HEAD, V3, Place, FPS, LUNGS_L, VELUM_L, MOUTH_DOOR_L, CHEEK_L, CHEEK_R0, CHEEK_R1, NOSTRIL_L, NOSTRIL_DZ, CORK_L, LETTERS, HM_PAL,
  houseAt, coldAt, inTalk, letterAt, germSoles, smooth, clamp01,
} from "./story";
import { applyDbg, tint, rbox, wig } from "./body_kit";
import { Batch, pmat, glassMat, cylY, cylZ, sph, boxG } from "./body_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { PegRig } from "./props_peg";
import { AirCrowd } from "./body_air";
import { glyphGeo, glyphFace } from "./body_glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const W = (l: V3): V3 => at(HEAD, ...l);
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const INK = "#241726";
const pulse = (f: number, f0: number, up: number, hold: number, down: number) => smooth((f - f0) / up) * (1 - smooth((f - f0 - up - hold) / down));
// ---------------- CONTRACTS (world metres) ----------------
/** THE SOFT-PALATE TRAPDOOR: its hinge (world) + open (0..1: 1 = LOWERED, the way to the nose open) */
export const velumAt = (id: number, t: number): { hinge: V3; open: number } => ({ hinge: W(VELUM_L), open: id === 4 ? 1 : inTalk(id) ? coldAt(id, t).velum : 0 });
/** THE MOUTH DOOR: its centre (world), open (0..1), rattle (-1/+1 frame pairs while the hero air bean shakes it) */
export const mouthDoorAt = (id: number, t: number): { c: V3; open: number; rattle: number } =>
  ({ c: W(MOUTH_DOOR_L), open: inTalk(id) ? Math.min(1, coldAt(id, t).mouthOpen) : 0, rattle: houseAt(id, t).rattle });
/** THE CHEEK ROOM: centre (world) + radius (m) */
export const cheekAt = (id: number, t: number): { c: V3; r: number } => ({ c: W(CHEEK_L), r: CHEEK_R0 + (CHEEK_R1 - CHEEK_R0) * houseAt(id, t).cheek });
/** THE NOSTRIL DOORS: the two door centres (world), open (0..1 swung out), shut (0..1 squeezed shut by the peg / plugged by the cork) */
export const nostrilDoorsAt = (id: number, t: number): { c: [V3, V3]; open: number; shut: number } => {
  const H = houseAt(id, t), C = coldAt(id, t), f = t * FPS;
  const nas = id === 6 ? Math.max(C.speak, ...LETTERS.filter((L) => L.to === "nose").map((L) => pulse(f, L.f1 - 7, 4, 8, 5))) : 0;
  const open = id === 4 ? H.sneak : clamp01(nas);
  return { c: [W(at(NOSTRIL_L, 0, 0, -NOSTRIL_DZ)), W(at(NOSTRIL_L, 0, 0, NOSTRIL_DZ))], open, shut: id === 4 ? H.clamp : id === 7 ? C.plug : 0 };
};
/** THE AIR PILE behind the nostril doors (world): the front of the heap (where the hero banger stands) + the count of piled beans */
export const PILE_FRONT: V3 = W([1.7, 3.05, -0.35]);
export const pileAt = (id: number, t: number): { front: V3; n: number } => ({ front: PILE_FRONT, n: Math.floor(28 * houseAt(id, t).pile) });
/** THE GIANT PEG: its length (m) + the clamped jaw-tip centre (world, on the nose tip) */
export const GIANT_LEN = 1.05;
const GIANT_TIP: V3 = W([2.08, 3.1, -0.45]);
const GIANT_BITE = 0.27;
/** THE GIANT PEG (world): its jaw tip centre (on the nose tower when clamped), open (0..1 jaws), on (drawn); rot = its tilt (rad) */
export const giantPegAt = (id: number, t: number): { tip: V3; open: number; on: boolean; rot: number } => {
  const H = houseAt(id, t), f = t * FPS, u = H.pegIn;
  if (id !== 4 || f < 351) return { tip: at(GIANT_TIP, 2.2, 1.4, 0), open: 0.35, on: false, rot: 0.5 };
  const tip = at(GIANT_TIP, 2.2 * (1 - u), 1.4 * (1 - u) * (1 - u), 0);
  const open = f < 363 ? 0.35 * smooth((f - 351) / 7) : f < 365 ? 0.35 * (1 - smooth((f - 363) / 2)) : 0;
  const rot = 0.5 * (1 - u) * (1 - u) + (H.clamp ? 0.05 * wig((f - 365) / FPS, 22, 0.18) : 0);
  return { tip, open, on: true, rot };
};
/** THE CORK (world): centre, squash (0..1), plugged (0..1) */
export const corkAt = (id: number, t: number): { c: V3; squash: number; plugged: number } => {
  const C = coldAt(id, t), G = germSoles(id, t), held = at(G, 0, 0.75, 0), u = C.plug;
  const c: V3 = u <= 0 ? held : [held[0] + (W(CORK_L)[0] - held[0]) * u, held[1] + (W(CORK_L)[1] - held[1]) * u, held[2] + (W(CORK_L)[2] - held[2]) * u];
  return { c, squash: Math.min(1, C.splot + C.bonk), plugged: u };
};

// ---------------- textures ----------------
const eyeTex = (dazed: boolean) => ctex(`hm_leye_${dazed ? 1 : 0}`, 128, 128, (g) => {
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(64, 64, 54, 0, Math.PI * 2); g.fill();
  g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  if (dazed) {
    g.lineWidth = 7; g.beginPath();
    for (let a = 0; a < Math.PI * 5; a += 0.2) { const r = 4 + a * 2.6; g.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); }
    g.stroke();
  } else { g.fillStyle = INK; g.beginPath(); g.arc(74, 56, 24, 0, Math.PI * 2); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(82, 47, 7, 0, Math.PI * 2); g.fill(); }
});
const mouthTex = (dazed: boolean) => ctex(`hm_lmouth_${dazed ? 1 : 0}`, 128, 64, (g) => {
  g.lineCap = "round"; g.strokeStyle = INK; g.lineWidth = 10; g.beginPath();
  if (dazed) { g.moveTo(14, 34); for (let x = 14; x <= 114; x += 4) g.lineTo(x, 34 + 9 * Math.sin((x - 14) / 9)); }
  else { g.moveTo(18, 20); g.quadraticCurveTo(64, 62, 110, 20); }
  g.stroke();
});
const ringTex = () => { const t = ctex("hm_cheekring", 512, 512, (g) => { g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(256, 256, 244, 0, Math.PI * 2); g.stroke(); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const shineTex = () => { const t = ctex("hm_cheekshine", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(0.45, "rgba(255,255,255,0.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); }); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

// ---------------- geometry builders ----------------
/** a pear-shaped bellows board (shape in the y-z plane hanging DOWN from the hinge at the origin), extruded along x */
const pearShape = (s = 1) => {
  const p = new THREE.Shape();
  p.moveTo(-0.04 * s, 0); p.bezierCurveTo(-0.07 * s, -0.1 * s, -0.2 * s, -0.17 * s, -0.18 * s, -0.31 * s);
  p.bezierCurveTo(-0.16 * s, -0.45 * s, 0.16 * s, -0.45 * s, 0.18 * s, -0.31 * s);
  p.bezierCurveTo(0.2 * s, -0.17 * s, 0.07 * s, -0.1 * s, 0.04 * s, 0);
  return p;
};
const extrudeX = (sh: THREE.Shape, depth: number, bevel = 0.006) => {
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 2, curveSegments: 12 });
  g.translate(0, 0, -depth / 2); g.rotateY(Math.PI / 2); return g;
};
const extrudeZ = (sh: THREE.Shape, depth: number, bevel = 0.02) => {
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel * 0.8, bevelOffset: -bevel * 0.8, bevelSegments: 3, curveSegments: 14 });
  g.translate(0, 0, -depth / 2); return g;
};
const meshOf = (b: Batch, parent: THREE.Object3D) => { b.build(parent); return parent; };

class Bellows {
  root = new THREE.Group(); private boards: THREE.Group[] = []; private pleats: THREE.Group[] = [];
  constructor(x: number, y: number, z: number) {
    this.root.position.set(x, y, z);
    for (const s of [-1, 1]) {
      const g = new THREE.Group(), B = new Batch(0.25);
      B.add(extrudeX(pearShape(), 0.03).translate(s * 0.03, 0, 0), "#f4b878", "paint"); // (QA-B B3) brighter
      B.add(extrudeX(pearShape(0.72), 0.012).translate(s * 0.05, -0.04, 0), "#ffd890", "paint");                 // an inlaid panel
      for (const k of [-1, 1]) B.add(sph(0.012, s * 0.058, -0.3, k * 0.1, 1, 1, 1, 8), HM_PAL.brass, "brass");      // studs
      B.add(rbox(0.035, 0.2, 0.06, 0.015).translate(s * 0.03, -0.52, 0), "#8a5a2a", "paint");                        // the handle
      meshOf(B, g); this.root.add(g); this.boards.push(g);
    }
    for (let k = 0; k < 5; k++) {
      const g = new THREE.Group(), B = new Batch(0.2);
      B.add(extrudeX(pearShape(0.98 + 0.03 * (k % 2)), 0.01, 0.004), k % 2 ? "#e85a48" : "#ff8a68", "rubber");
      meshOf(B, g); this.root.add(g); this.pleats.push(g);
    }
    const N = new Batch(0.25);
    N.add(cylY(0.03, 0.1, 0, 0.05, 0, 14, 0.016), HM_PAL.brass, "brass");
    N.add(cylY(0.042, 0.03, 0, 0.0, 0, 14), "#8a5a2a", "paint");
    meshOf(N, this.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  set(a: number) {
    this.boards[0].rotation.z = -a; this.boards[1].rotation.z = a;
    this.pleats.forEach((g, k) => { g.rotation.z = -a + (2 * a * (k + 0.5)) / 5; g.scale.set(1, 1 + 0.03 * Math.sin(k * 2.1), 1); });
  }
}

class Letter {
  root = new THREE.Group(); glyphs = new Map<string, THREE.Group>();
  constructor(chs: string[], col: (ch: string) => string, dazedFor: (ch: string) => boolean) {
    const S = 0.42;
    for (const ch of chs) {
      if (this.glyphs.has(ch)) continue;
      const g = new THREE.Group();
      const m = new THREE.Mesh(tint(glyphGeo(ch).clone(), col(ch)), pmat("gloss", THREE.FrontSide, 0.3)); m.castShadow = true; m.receiveShadow = true;
      g.add(m);
      const F = glyphFace(ch), dz = dazedFor(ch), zf = 0.2 + 0.03;
      for (const s of [-1, 1]) {
        const e = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.17), new THREE.MeshLambertMaterial({ map: eyeTex(dz), alphaTest: 0.5, emissive: new THREE.Color(0.35, 0.35, 0.35), emissiveMap: eyeTex(dz) }));
        e.position.set(F.cx + s * F.sp, F.cy, zf); e.layers.set(NOINK); g.add(e);
      }
      const mo = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.08), new THREE.MeshBasicMaterial({ map: mouthTex(dz), transparent: true, alphaTest: 0.3 }));
      mo.position.set(F.cx, F.cy - 0.15, zf); mo.layers.set(NOINK); g.add(mo);
      g.position.y = -0.5; g.scale.setScalar(1);
      const holder = new THREE.Group(); holder.add(g); holder.scale.setScalar(S);
      this.root.add(holder); this.glyphs.set(ch, holder);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), head: new THREE.Group() };
  private bellows: Bellows[] = [];
  private air = new AirCrowd();
  private velum = new THREE.Group();
  private lipUp = new THREE.Group(); private lipLo = new THREE.Group(); private lock = new THREE.Group(); private hasp = new THREE.Group();
  private cheek: THREE.Mesh; private ring: THREE.Mesh; private shine: THREE.Mesh; private cheekMat: THREE.MeshPhongMaterial;
  private doors: { frame: THREE.Group; leaf: THREE.Group }[] = [];
  private peg = new PegRig(GIANT_LEN, 0.03); // less glow: darker wood against the pale sky (QA B13)
  private cork = new THREE.Group(); private drips: THREE.Mesh[] = [];
  private letters: Letter[] = [];
  constructor() {
    const G = this.groups.head;
    for (const k of Object.keys(this.groups) as Place[]) this.root.add(this.groups[k]);
    // ---- THE LUNG BELLOWS ----
    const L = W(LUNGS_L);
    for (const dx of [-0.27, 0.27]) { const b = new Bellows(L[0] + dx, 0.72, L[2]); b.root.scale.setScalar(1.55); this.bellows.push(b); G.add(b.root); } // 1.3x + warmer leather (QA B11)
    G.add(this.air.mesh);
    // ---- THE TRAPDOOR (hinged on its right edge, the flap toward -x) ----
    const Vh = W(VELUM_L), Bv = new Batch(0.28);
    Bv.add(rbox(0.46, 0.045, 0.6, 0.015).translate(-0.24, 0, 0), HM_PAL.velum, "paint");
    for (let i = 0; i < 3; i++) Bv.add(boxG(0.008, 0.048, 0.56, -0.1 - i * 0.12, 0.001, 0), "#c86a7a", "paint");
    Bv.add(new THREE.TorusGeometry(0.035, 0.009, 8, 18).rotateX(Math.PI / 2).translate(-0.4, 0.03, 0.12), HM_PAL.brass, "brass");
    Bv.add(cylZ(0.022, 0.6, 0.0, 0.0, 0, 14), HM_PAL.brass, "brass");
    for (const z of [-0.2, 0.2]) Bv.add(boxG(0.16, 0.05, 0.05, -0.08, 0.004, z), "#8a6a5a", "chrome");
    Bv.build(this.velum); this.velum.position.set(...Vh); G.add(this.velum);
    // ---- THE MOUTH DOOR: the two lips (profile shapes extruded along z) + the hasp + padlock + an inside knob ----
    const M = W(MOUTH_DOOR_L), DW = 0.56;
    const up = new THREE.Shape(); up.moveTo(-0.03, 0); up.lineTo(0.05, 0); up.bezierCurveTo(0.13, -0.02, 0.18, -0.1, 0.155, -0.17); up.bezierCurveTo(0.14, -0.225, 0.06, -0.245, 0.0, -0.24); up.lineTo(-0.03, -0.24); up.closePath();
    const lo = new THREE.Shape(); lo.moveTo(-0.03, 0); lo.lineTo(0.05, 0); lo.bezierCurveTo(0.15, 0.02, 0.19, 0.1, 0.16, 0.17); lo.bezierCurveTo(0.13, 0.225, 0.05, 0.245, 0.0, 0.24); lo.lineTo(-0.03, 0.24); lo.closePath();
    for (const [g, sh, y, hi] of [[this.lipUp, up, 0.24, -0.06], [this.lipLo, lo, -0.24, 0.06]] as [THREE.Group, THREE.Shape, number, number][]) {
      const B = new Batch(0.3);
      B.add(extrudeZ(sh, DW, 0.025), HM_PAL.lips, "gloss");
      B.add(sph(0.03, 0.15, hi * 1.9, 0, 0.9, 0.35, DW * 14, 12), "#ff8a8a", "gloss");                                   // a lip shine stripe
      B.build(g); g.position.set(M[0], M[1] + y, M[2]); G.add(g);
    }
    const Bh = new Batch(0.3);
    Bh.add(boxG(0.012, 0.2, 0.05, 0.0, 0, 0), HM_PAL.brass, "brass");
    Bh.add(new THREE.TorusGeometry(0.022, 0.007, 6, 14).rotateY(Math.PI / 2).translate(0.015, 0, 0), HM_PAL.brass, "brass");
    Bh.build(this.hasp); this.hasp.position.set(M[0] + 0.165, M[1], M[2] + DW / 2 - 0.07); G.add(this.hasp);
    const Bl = new Batch(0.32);
    Bl.add(new THREE.TorusGeometry(0.03, 0.009, 8, 18, Math.PI).translate(0, -0.012, 0), "#c8ccd8", "chrome");
    Bl.add(rbox(0.085, 0.07, 0.035, 0.012).translate(0, -0.05, 0), "#e0b84a", "brass");
    Bl.add(cylZ(0.009, 0.01, 0, -0.055, 0.019, 10), INK, "matte");
    Bl.add(boxG(0.006, 0.016, 0.01, 0, -0.066, 0.019), INK, "matte");
    Bl.build(this.lock); this.lock.position.set(M[0] + 0.18, M[1] - 0.005, M[2] + DW / 2 - 0.07); G.add(this.lock);
    const Bk = new Batch(0.3); Bk.add(sph(0.022, M[0] - 0.05, M[1] + 0.03, M[2], 1, 1, 1, 10), HM_PAL.brass, "brass"); Bk.add(cylY(0.007, 0.03, M[0] - 0.035, M[1] + 0.03, M[2], 8).rotateZ(0), HM_PAL.brass, "brass"); Bk.build(G);
    // ---- THE CHEEK BALLOON (translucent rubber + an inked outline ring + a shine) ----
    this.cheekMat = glassMat(HM_PAL.cheek, 0.42, 0.55, "hmCheek");
    this.cheek = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), this.cheekMat); this.cheek.layers.set(NOINK); this.cheek.renderOrder = 4; G.add(this.cheek);
    this.ring = new THREE.Mesh(new THREE.PlaneGeometry(2.05, 2.05), new THREE.MeshBasicMaterial({ map: ringTex(), transparent: true, depthWrite: false })); this.ring.layers.set(NOINK); this.ring.renderOrder = 5; G.add(this.ring);
    this.shine = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: shineTex(), transparent: true, depthWrite: false, opacity: 0.8 })); this.shine.layers.set(NOINK); this.shine.renderOrder = 6; G.add(this.shine);
    // ---- THE NOSTRIL DOORS (local: z = the door normal (down-forward), x = up-forward in its plane, y = world z) ----
    const n = V(0.6, -0.8, 0), tx = V(0.8, 0.6, 0), qd = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(tx, V(0, 0, 1), n));
    for (const s of [-1, 1]) {
      const frame = new THREE.Group(), leaf = new THREE.Group(), F = new Batch(0.3), Lf = new Batch(0.3), R = 0.13;
      F.add(new THREE.TorusGeometry(R, 0.03, 10, 36), HM_PAL.brass, "brass");
      F.add(new THREE.TorusGeometry(R + 0.035, 0.018, 8, 36).translate(0, 0, -0.02), HM_PAL.headDk, "paint");
      for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; F.add(sph(0.011, (R + 0.0) * Math.cos(a), R * Math.sin(a), 0.028, 1, 1, 1, 8), "#fff0c8", "brass"); }
      Lf.add(cylZ(R - 0.01, 0.025, -(R - 0.01), 0, 0.0, 30), "#b8844a", "paint");
      Lf.add(cylZ(0.045, 0.03, -(R - 0.01), 0, 0.004, 20), "#2a3a5a", "gloss");
      Lf.add(new THREE.TorusGeometry(0.048, 0.01, 8, 20).translate(-(R - 0.01), 0, 0.016), HM_PAL.brass, "brass");
      Lf.add(cylY(0.012, 0.08, 0, 0, 0, 10), "#8a6a5a", "chrome");
      F.build(frame); Lf.build(leaf); leaf.position.set(R - 0.01, 0, 0.0); frame.add(leaf);
      const c = W(at(NOSTRIL_L, 0, 0, s * NOSTRIL_DZ)); frame.position.set(...c); frame.quaternion.copy(qd); G.add(frame);
      this.doors.push({ frame, leaf });
    }
    // ---- THE GIANT PEG ----
    G.add(this.peg.root);
    // ---- THE CORK (local +y = out of the nose; an oval plug: scale z) ----
    const Ck = new Batch(0.32);
    // (QA-B B8) a LUMPY GLOSSY GOO plug (merged blobs, long along z to cover both doors), not a turned cup
    for (const [r, x, y, z, sx, sy, sz] of [[0.15, 0, 0, 0, 1.05, 0.9, 1.75], [0.09, 0.07, 0.09, 0.14, 1, 0.9, 1], [0.085, -0.06, 0.1, -0.12, 1, 0.85, 1.1], [0.08, 0.02, 0.12, 0.0, 1.2, 0.8, 1.2],
      [0.075, 0.09, -0.05, -0.2, 1, 1, 1], [0.07, -0.08, -0.06, 0.2, 1, 1, 1], [0.06, 0.0, -0.13, 0.05, 1.3, 0.9, 1.6]] as number[][])
      Ck.add(sph(r, x, y, z, sx, sy, sz, 20), HM_PAL.cork, "gloss");
    Ck.build(this.cork);
    const sh = new THREE.Mesh(sph(0.04, -0.05, 0.12, 0.08, 1.4, 0.4, 2.2, 12), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.7, depthWrite: false })); sh.layers.set(NOINK); this.cork.add(sh);
    for (let k = 0; k < 3; k++) {
      const d = new THREE.Mesh(tint(sph(0.03, 0, -0.03, 0, 0.8, 1.6, 0.8, 12), HM_PAL.cork), pmat("gloss", THREE.FrontSide, 0.32));
      d.position.set(0.13 * Math.cos(2.4 + k * 0.5), 0.05, 0.24 * Math.sin(2.4 + k * 0.9) - 0.05 * k); this.cork.add(d); this.drips.push(d);
    }
    G.add(this.cork);
    // ---- THE LETTERS ----
    LETTERS.forEach((Ld) => {
      const chs = [Ld.ch, ...(Ld.as ? [Ld.as] : [])];
      const col = (ch: string) => (Ld.to === "mouth" ? HM_PAL.letterMouth : ch === "B" || ch === "D" ? "#6a7af0" : HM_PAL.letterNose);
      const l = new Letter(chs, col, (ch) => ch === "B" || ch === "D"); G.add(l.root); this.letters.push(l);
    });
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place !== "head") return;
    const H = houseAt(id, t), C = coldAt(id, t);
    // the bellows: a pumping squash (period 18; x flow), resting half-open outside shot 4
    const pump = id === 4 ? H.flow : 0, a = 0.14 + 0.2 * (0.5 + 0.5 * Math.cos((Math.PI * 2 * f) / 18)) * pump;
    this.bellows.forEach((b) => b.set(a));
    // the crowd
    const Ch = cheekAt(id, t);
    this.air.update(id, t, id === 4 ? Ch : null);
    // the trapdoor
    this.velum.rotation.z = 1.35 * velumAt(id, t).open;
    // the mouth door: the lips part (upper up, lower down), the padlock in shot 4 swings on the rattle
    const D = mouthDoorAt(id, t), sh = 0.012 * D.rattle, op = smooth(D.open);
    this.lipUp.rotation.z = 1.05 * op; this.lipLo.rotation.z = -1.0 * op;
    const M = W(MOUTH_DOOR_L);
    this.lipUp.position.x = M[0] + sh; this.lipLo.position.x = M[0] + sh;
    this.lock.visible = this.hasp.visible = id === 4;
    this.lock.rotation.z = 0.35 * D.rattle + 0.12 * wig((f - 336) / FPS, 14, 0.25); this.hasp.position.x = M[0] + 0.165 + sh;
    // the cheek balloon (shot 4 grows; 6-7 sits at rest), skin thinning + the shine growing, a camera-facing outline ring
    const r = Ch.r, ry = Math.min(r, 0.41), k = (r - CHEEK_R0) / (CHEEK_R1 - CHEEK_R0);
    const cz = Ch.c[2];
    this.cheek.position.set(Ch.c[0], Ch.c[1], cz); this.cheek.scale.set(r, ry, r);
    this.cheekMat.opacity = 0.56 - 0.08 * k; // (QA-B 460-480) a skin balloon, not glass: the crowd reads as shapes inside this.cheekMat.color.set(HM_PAL.cheek).lerp(new THREE.Color("#ffd0d8"), 0.4 * k);
    const cpos = new THREE.Vector3(Ch.c[0], Ch.c[1], cz + r * 0.2);
    this.ring.position.copy(cpos); this.ring.quaternion.copy(cam.quaternion); this.ring.scale.set(r, ry, 1);
    this.shine.position.set(Ch.c[0] - r * 0.42, Ch.c[1] + ry * 0.45, cz + r * 0.85); this.shine.quaternion.copy(cam.quaternion);
    this.shine.scale.set(r * (0.35 + 0.25 * k), ry * (0.22 + 0.12 * k), 1); (this.shine.material as THREE.MeshBasicMaterial).opacity = 0.5 + 0.4 * k;
    // the nostril doors: swing out (open), pinched oval + shut
    const N = nostrilDoorsAt(id, t), sq = smooth(N.shut);
    this.doors.forEach((d, i) => {
      d.frame.scale.set(1 - 0.45 * sq, 1, 1);
      d.leaf.rotation.y = -1.7 * smooth(N.open) * (1 - sq) * (i ? 1 : 0.96);
    });
    // the giant peg (profile: axis +x, jaws above + below the nose tip)
    const P = giantPegAt(id, t);
    this.peg.root.visible = P.on;
    if (P.on) { this.peg.root.position.set(...P.tip); this.peg.root.rotation.set(0, 0, P.rot); this.peg.set(P.open, GIANT_BITE); }
    // the cork
    const K = corkAt(id, t), on = id === 7 && C.germIn > 0.01;
    this.cork.visible = on;
    if (on) {
      const qPlug = new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), V(0.6, -0.8, 0)), q = new THREE.Quaternion().slerp(qPlug, smooth(K.plugged));
      this.cork.position.set(...K.c); this.cork.quaternion.copy(q);
      const s = K.squash, jig = K.plugged > 0.5 ? 0.06 * wig((f - 720) / FPS, 24, 0.2) : 0;
      const CK = 1.4; // (QA-B B8) a BIG goo cork
      this.cork.scale.set(CK * (1 + 0.25 * s + jig), CK * (1 - 0.35 * s - jig), CK * (1 + 0.2 * s));
      this.drips.forEach((d, i) => { d.scale.set(1, 1 + 0.35 * Math.sin(f * 0.11 + i * 2) * 0.5 + 0.4 * s, 1); });
    }
    // the letters
    this.letters.forEach((l, i) => {
      const S = letterAt(id, t, i), Ld = LETTERS[i];
      l.root.visible = S.on;
      if (!S.on) return;
      const S2 = letterAt(id, t + 1 / FPS, i), vx = S2.P[0] - S.P[0], vy = S2.P[1] - S.P[1];
      // (QA-B B6 / B7) the bow is a dip + a z-roll (the glyph face stays toward the lens); no shrink-fade (letters leave the frame instead)
      const grow = smooth((f - Ld.f0) / 5);
      const bow = Ld.to === "nose" ? pulse(f, 668, 5, 6, 5) * (Ld.ch === "M" ? 1 : -1) : 0;
      l.root.position.set(S.P[0], S.P[1] - 0.12 * Math.abs(bow), S.P[2]);
      const sway = S.dazed ? 0.16 * Math.sin((f - 760) * 0.22 + i) : 0;
      l.root.rotation.set(0, 0, clamp01(Math.hypot(vx, vy) * 8) * -0.3 * Math.sign(vx || 1) + sway + 0.32 * bow);
      const s = Math.max(0.001, S.s * grow), b = S.bonk;
      l.root.scale.set(s * (1 + 0.35 * b), s * (1 - 0.3 * b), s);
      for (const [ch, g] of l.glyphs) g.visible = ch === S.ch;
    });
  }
}
