// OWNER: agent b (interior). BRAIN HQ props (shot 3; WORLD coords; pure functions of (id, t)):
//   THE FIRE BUTTON (FIRE_AT = the cap's top centre): a heavy dark base plate, a hazard-striped pedestal, a yellow-framed red
//     plate with a big white FLAME pictogram facing the camera (~0.3 m), a chrome collar, a huge glossy red mushroom cap with a
//     shine, a clear safety cover flipped up behind it (NOINK glass); on hqAt.press the cap squashes (wide + flat: its top
//     drops FIRE_SINK) + the pedestal shivers.
//   THE "FIRE" BOX SIGN (FIRESIGN_AT = the face centre): a chunky dark housing on two wall brackets, the face dark ("FIRE"
//     barely visible) until hqAt.sign, then LIT (glowing yellow-orange letters, flame pictograms, marquee bulbs) with a slow
//     throb (12-frame sine, never a strobe).
//   THE TWO SIRENS (SIREN_AT): wall brackets, a dark base, a red glass beacon dome with a chrome reflector + bulb inside that
//     ROTATES on hqAt.spin; the glass glows on hqAt.sirens (lightfx throws the sweeps).
//   THE CONSOLE (the officer's screen-left, clear of his floor area): a slanted desk with three dials (no words), indicator
//     bulbs, toggle switches, a gooseneck microphone and a red phone.
import * as THREE from "three";
import { HQ, V3, FIRE_L, FIRE_Y, FIRESIGN_L, SIREN_L, HQ_FRONT, hqAt, FPS } from "./story";
import { Batch, tmat, glassMesh, cylY, sph, rod3 } from "./body_mat";
import { rbox, TAU, wig } from "./body_kit";
import { hazardTex } from "./body_alarm";
import { firePlateTex, fireSignTex, consoleDialTex, FIRESIGN_W, FIRESIGN_H } from "./props_art";
import { NOINK } from "../bridge/ink";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const plane = (w: number, h: number, map: THREE.Texture, glow = 0.4) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, "matte", glow)); m.frustumCulled = false; m.receiveShadow = true; return m; };
/** how far the FIRE cap's top sinks at press 1 (m) */
export const FIRE_SINK = 0.035;
const CAP_R = 0.19, CAP_H = 0.15;

// ===================================================================== THE FIRE BUTTON
export class FireButton {
  root = new THREE.Group();
  private cap = new THREE.Group(); private ped = new THREE.Group();
  constructor() {
    const P = at(HQ, FIRE_L[0], 0, FIRE_L[2]), B = new Batch(0.32), TOPY = FIRE_Y - CAP_H;
    this.root.position.set(...P);
    B.add(rbox(0.54, 0.06, 0.54, 0.025).translate(0, 0.03, 0), "#2a2630", "gloss");
    for (const [x, z] of [[-0.21, -0.21], [0.21, -0.21], [-0.21, 0.21], [0.21, 0.21]]) B.add(sph(0.02, x, 0.065, z, 1, 0.5, 1, 10), "#cfd4de", "chrome");
    B.build(this.root);
    const colH = TOPY - 0.12, ht = hazardTex().clone(); ht.needsUpdate = true; ht.wrapS = ht.wrapT = THREE.RepeatWrapping; ht.repeat.set(1.2, colH / 0.3);
    const col = new THREE.Mesh(rbox(0.38, colH, 0.36, 0.04, 3), tmat(ht, "gloss", 0.38)); col.position.y = 0.06 + colH / 2; col.castShadow = true; col.receiveShadow = true;
    this.ped.add(col);
    const Bp = new Batch(0.32);
    Bp.add(rbox(0.44, 0.06, 0.42, 0.02).translate(0, TOPY - 0.04, 0), "#2a2630", "gloss");
    Bp.add(cylY(CAP_R - 0.01, 0.035, 0, TOPY - 0.005, 0, 40), "#dfe4ee", "chrome");
    Bp.build(this.ped);
    // the flame plate on the pedestal's front (big: it reads in the wide)
    const pl = plane(0.31, 0.31, firePlateTex(), 0.5); pl.position.set(0, 0.06 + colH * 0.55, 0.182); this.ped.add(pl);
    // the safety cover, flipped up behind the cap (clear glass, a hinge bar)
    const cover = new THREE.Group(); cover.position.set(0, TOPY + 0.01, -0.2);
    const lid = glassMesh(rbox(0.42, 0.18, 0.4, 0.03, 2).translate(0, 0.09, 0.2), "#cfe8ff", 0.16, 0.6); cover.add(lid);
    cover.rotation.x = -1.72; this.ped.add(cover);
    const Bh = new Batch(0.3); Bh.add(cylY(0.016, 0.4, 0, 0, 0).rotateZ(Math.PI / 2).translate(0, TOPY + 0.01, -0.2), "#cfd4de", "chrome"); Bh.build(this.ped);
    this.root.add(this.ped);
    // the cap: a fat red mushroom dome + a darker rim + a shine (squash about its base)
    const Bc = new Batch(0.38);
    Bc.add(new THREE.SphereGeometry(CAP_R, 44, 22, 0, TAU, 0, Math.PI / 2).scale(1, CAP_H / CAP_R, 1).translate(0, 0.012, 0), "#ff2620", "gloss");
    Bc.add(cylY(CAP_R + 0.004, 0.024, 0, 0.012, 0, 44), "#b8141c", "gloss");
    Bc.add(sph(0.045, -0.07, 0.1, 0.07, 1.3, 0.55, 1, 14), "#ffc8c0", "gloss");
    Bc.build(this.cap); this.cap.position.y = TOPY - 0.012; this.root.add(this.cap);
    this.root.traverse((o) => { o.frustumCulled = false; });
    lid.castShadow = false;
  }
  update(id: number, t: number) {
    const p = hqAt(id, t).press;
    this.cap.scale.set(1 + 0.14 * p, 1 - (FIRE_SINK / CAP_H) * p, 1 + 0.14 * p);
    const sh = id === 3 ? wig(t - 241 / FPS, 42, 0.12) : 0;
    this.ped.position.x = 0.004 * sh; this.cap.position.x = 0.004 * sh;
  }
}

// ===================================================================== THE "FIRE" BOX SIGN
export class FireSign {
  root = new THREE.Group();
  private lit: THREE.Mesh;
  constructor() {
    const C = at(HQ, ...FIRESIGN_L), B = new Batch(0.3), wallZ = HQ[2] + HQ_FRONT, d = C[2] - wallZ;
    this.root.position.set(C[0], C[1], wallZ);
    B.add(rbox(FIRESIGN_W + 0.12, FIRESIGN_H + 0.12, d, 0.04, 3).translate(0, 0, d / 2 - 0.005), "#2a2228", "gloss");
    for (const sx of [-1, 1]) { B.add(rbox(0.06, 0.2, 0.04, 0.01).translate(sx * (FIRESIGN_W / 2 - 0.25), FIRESIGN_H / 2 + 0.12, 0.02), "#4a4250", "chrome"); B.add(rod3([sx * (FIRESIGN_W / 2 - 0.25), FIRESIGN_H / 2 + 0.06, 0.04], [sx * (FIRESIGN_W / 2 - 0.25), FIRESIGN_H / 2 + 0.2, 0.02], 0.012, 8), "#cfd4de", "chrome"); }
    B.build(this.root);
    const off = plane(FIRESIGN_W, FIRESIGN_H, fireSignTex(false), 0.35); off.position.z = d + 0.002; this.root.add(off);
    this.lit = new THREE.Mesh(new THREE.PlaneGeometry(FIRESIGN_W, FIRESIGN_H), new THREE.MeshBasicMaterial({ map: fireSignTex(true), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, fog: false }));
    this.lit.position.z = d + 0.006; this.lit.layers.set(NOINK); this.lit.renderOrder = 3; this.root.add(this.lit);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number) {
    const s = hqAt(id, t).sign, th = 0.88 + 0.12 * Math.sin(((f - 240) / 12) * TAU);
    (this.lit.material as THREE.MeshBasicMaterial).opacity = s * th; this.lit.visible = s > 0.002;
  }
}

// ===================================================================== THE SIRENS
type Siren = { rotor: THREE.Group; glass: THREE.MeshPhongMaterial; bulb: THREE.MeshBasicMaterial };
export class Sirens {
  root = new THREE.Group();
  private s: Siren[] = [];
  constructor() {
    const wallZ = HQ[2] + HQ_FRONT;
    for (const L of SIREN_L) {
      const c = at(HQ, ...L), g = new THREE.Group(); g.position.set(...c); this.root.add(g);
      const B = new Batch(0.3), dz = wallZ - c[2];
      // the bracket: a wall plate + an arm under the beacon
      B.add(rbox(0.22, 0.3, 0.03, 0.01).translate(0, -0.12, dz + 0.015), "#3a3440", "gloss");
      B.add(rbox(0.07, 0.05, -dz, 0.012).translate(0, -0.205, dz / 2), "#4a4250", "chrome");
      B.add(cylY(0.15, 0.08, 0, -0.16, 0, 32), "#2a2630", "gloss");
      B.add(cylY(0.158, 0.02, 0, -0.115, 0, 32), "#cfd4de", "chrome");
      B.build(g);
      const glass = new THREE.MeshPhongMaterial({ color: "#ff2a1a", transparent: true, opacity: 0.72, emissive: new THREE.Color("#7a0806"), shininess: 120, specular: new THREE.Color(1, 1, 1), depthWrite: false });
      const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.135, 0.2, 40).translate(0, -0.005, 0), glass);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.13, 40, 14, 0, TAU, 0, Math.PI / 2).scale(1, 0.7, 1).translate(0, 0.095, 0), glass);
      for (const m of [dome, cap]) { m.layers.set(NOINK); m.renderOrder = 4; g.add(m); }
      // the rotor: a chrome half-cylinder reflector + a bulb
      const rotor = new THREE.Group(), Br = new Batch(0.5);
      Br.add(new THREE.CylinderGeometry(0.085, 0.085, 0.15, 24, 1, true, 0, Math.PI), "#eef2f8", "chrome");
      Br.add(cylY(0.012, 0.16, 0, 0, 0, 8), "#9aa0aa", "chrome");
      Br.build(rotor);
      const bulb = new THREE.MeshBasicMaterial({ color: "#ffd0a0", toneMapped: false });
      const bm = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 10), bulb); bm.position.z = 0.03; rotor.add(bm);
      g.add(rotor);
      this.s.push({ rotor, glass, bulb });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const H = hqAt(id, t);
    this.s.forEach((s, i) => {
      s.rotor.rotation.y = H.spin * (i ? -1 : 1) + i * 1.3;
      // (qa) a SATURATED red when lit (an overdriven channel tone-maps to pink-white glass): capped emissive, denser glass, a red-hot bulb
      s.glass.emissive.setRGB(0.48 + 0.62 * H.sirens, 0.03 + 0.01 * H.sirens, 0.02);
      s.glass.opacity = 0.72 + 0.2 * H.sirens;
      s.bulb.color.setRGB(0.5 + 1.6 * H.sirens, 0.35 + 0.1 * H.sirens, 0.25 - 0.1 * H.sirens);
    });
  }
}

// ===================================================================== THE CONSOLE (officer's screen-left)
export const CONSOLE_L: V3 = [-1.1, 0, -1.45];
export class Console {
  root = new THREE.Group();
  constructor() {
    const C = at(HQ, ...CONSOLE_L), B = new Batch(0.32);
    this.root.position.set(...C);
    // the desk body + a slanted top panel
    B.add(rbox(0.82, 0.78, 0.52, 0.04, 3).translate(0, 0.39, 0), "#5a4a6a", "gloss");
    B.add(rbox(0.86, 0.03, 0.56, 0.012).translate(0, 0.03, 0), "#2a2630", "gloss");
    const top = new THREE.Group(); top.position.set(0, 0.84, 0.02); top.rotation.x = 0.42; this.root.add(top);
    const Bt = new Batch(0.34);
    Bt.add(rbox(0.86, 0.06, 0.5, 0.025, 3), "#3a3048", "gloss");
    Bt.add(rbox(0.88, 0.02, 0.52, 0.008).translate(0, -0.03, 0), "#e2b04a", "brass");
    // indicator bulbs + toggles along the front edge
    const cols = ["#5ad06a", "#ffcc1e", "#ff3a2a", "#5ad06a", "#ffcc1e"];
    cols.forEach((c, k) => Bt.add(sph(0.022, -0.28 + k * 0.14, 0.04, 0.17, 1, 0.8, 1, 12), c, "gloss"));
    for (let k = 0; k < 4; k++) { Bt.add(cylY(0.016, 0.02, -0.21 + k * 0.14, 0.035, 0.07, 10), "#cfd4de", "chrome"); Bt.add(rod3([-0.21 + k * 0.14, 0.04, 0.07], [-0.21 + k * 0.14 + 0.01, 0.1, 0.05], 0.007, 6), "#eef2f8", "chrome"); }
    Bt.build(top);
    for (let k = 0; k < 3; k++) {
      const x = -0.27 + k * 0.27;
      const Bd = new Batch(0.3); Bd.add(new THREE.TorusGeometry(0.085, 0.013, 10, 32).rotateX(-Math.PI / 2).translate(x, 0.035, -0.09), "#e2b04a", "brass"); Bd.build(top);
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.083, 32), tmat(consoleDialTex(k), "matte", 0.4)); face.rotation.x = -Math.PI / 2; face.position.set(x, 0.032, -0.09); top.add(face);
    }
    // the gooseneck microphone (back-left) + the red phone (back-right) on the desk's back shelf
    const Bm = new Batch(0.34);
    Bm.add(rbox(0.84, 0.05, 0.16, 0.02).translate(0, 0.86, -0.22), "#2a2630", "gloss");
    Bm.add(cylY(0.05, 0.03, -0.3, 0.9, -0.22, 20), "#2a2630", "gloss");
    const neck = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.3, 0.9, -0.22), new THREE.Vector3(-0.3, 1.08, -0.2), new THREE.Vector3(-0.22, 1.2, -0.1), new THREE.Vector3(-0.12, 1.22, 0.0)]);
    Bm.add(new THREE.TubeGeometry(neck, 24, 0.012, 8, false), "#9aa0aa", "chrome");
    Bm.add(sph(0.04, -0.1, 1.22, 0.02, 1.2, 1, 1.3, 14), "#2a2630", "gloss");
    Bm.add(rbox(0.2, 0.08, 0.14, 0.03, 3).translate(0.26, 0.92, -0.22), "#e8242c", "gloss");
    Bm.add(sph(0.03, 0.18, 0.99, -0.22, 1.2, 1, 1, 12), "#e8242c", "gloss"); Bm.add(sph(0.03, 0.34, 0.99, -0.22, 1.2, 1, 1, 12), "#e8242c", "gloss");
    Bm.add(rod3([0.18, 1.0, -0.22], [0.34, 1.0, -0.22], 0.022, 10), "#e8242c", "gloss");
    Bm.add(cylY(0.03, 0.012, 0.26, 0.966, -0.15, 16), "#fffaf0", "paint");
    Bm.build(this.root);
    B.build(this.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}
