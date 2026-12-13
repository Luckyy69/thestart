// OWNER: agent b (interior). THE KITCHEN's gag machine: THE PANTRY (body.ts holds the contracts + the Body class). Coordinates LOCAL TO HOME.
//   PantryDoor    the honey-wood door (raised upper + lower panels with dark grooves, both faces), a round BRASS KNOB on a rosette (its ball
//                 centre = pantryAt.handle), two brass barrel hinges on its RIGHT edge; inside face: a striped tea towel on a brass hook
//   PantryInside  3 honey shelves (front lips) of chunky, colourful, ROUND things (jars, tins, a honey pot, a cereal box with a sun disc, a
//                 basket of oranges, a round loaf; NO words / logos, nothing long), THE BULB (socket, cord, a bead pull-chain: dark while
//                 shut, hot + bloom + a soft glow as the door opens), THE GUM PACK on the middle shelf's front edge (mint-green, a white
//                 stripe, a window of pink pellets: generic) + its treasure GLINT (358-366)
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { EW_PAL, PANTRY_L, PANTRY_W, PANTRY_D, PANTRY_H, PANTRY_FRONT_Z, PANTRY_HINGE_X, PANTRY_HANDLE, PANTRY_SHELF_Y, PANTRY_BULB, GUM_L, GUM_PACK } from "./story";
import { Batch, cylY, cylZ, sph, torusZ } from "./body_mat";
import { rbox, at as place } from "./body_kit";
import { mk, texMat, hotMat, glintSprite, glowDot } from "./body_ewkit";
import { woodTex, packTex, INK } from "./body_ewart";

/** the door slab thickness + the knob ball's centre (door-local: x from the hinge, z from the carcass front plane) */
export const DOOR_T = 0.04, KNOB_LOCAL: [number, number, number] = [PANTRY_HANDLE[0] - PANTRY_HINGE_X, PANTRY_HANDLE[1], DOOR_T + 0.045];

const towelTex = () => ctex("ew_towel", 256, 384, (g) => {
  g.fillStyle = "#fff8ee"; g.fillRect(0, 0, 256, 384);
  for (const y of [40, 300]) { g.fillStyle = "#e0303a"; g.fillRect(0, y, 256, 26); g.fillStyle = "#3a6ad8"; g.fillRect(0, y + 34, 256, 10); }
  g.strokeStyle = "rgba(200,180,160,0.4)"; g.lineWidth = 2; for (let x = 8; x < 256; x += 12) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 384); g.stroke(); }
  g.strokeStyle = INK; g.lineWidth = 10; g.strokeRect(5, 5, 246, 374);
});

export class PantryDoor {
  root = new THREE.Group();
  constructor() {
    const r = this.root, W = PANTRY_W, H = PANTRY_H - 0.03;
    r.position.set(PANTRY_HINGE_X, 0, PANTRY_FRONT_Z);
    const slab = mk(place(rbox(W - 0.006, H, DOOR_T, 0.012), -W / 2, 0.015 + H / 2, DOOR_T / 2), texMat(woodTex("door", EW_PAL.pantry, EW_PAL.pantryDk), 0.12));
    r.add(slab);
    const B = new Batch(0.14);
    // the raised panels (both faces): a dark groove frame, then the lighter raised field
    for (const face of [1, -1]) {
      const z = face > 0 ? DOOR_T : 0;
      for (const [cy, ph] of [[1.43, 1.02], [0.5, 0.62]] as [number, number][]) {
        B.add(place(rbox(W - 0.17, ph + 0.03, 0.01, 0.006), -W / 2, cy, z + face * 0.003), EW_PAL.pantryDk, "paint");
        B.add(place(rbox(W - 0.21, ph - 0.01, 0.016, 0.008), -W / 2, cy, z + face * 0.007), "#d8a46a", "paint");
      }
    }
    // the knob: a rosette, a stem, the brass ball
    const [kx, ky, kz] = KNOB_LOCAL;
    B.add(cylZ(0.034, 0.008, kx, ky, DOOR_T + 0.004, 24), EW_PAL.brass, "brass");
    B.add(cylZ(0.011, 0.035, kx, ky, DOOR_T + 0.02, 12), EW_PAL.brassDk, "brass");
    B.add(sph(0.03, kx, ky, kz, 1, 1, 0.9, 20), EW_PAL.brass, "brass");
    // the barrel hinges on the right edge
    for (const y of [0.32, 1.78]) { B.add(cylY(0.013, 0.11, 0.004, y, DOOR_T / 2, 12), EW_PAL.brass, "brass"); B.add(sph(0.014, 0.004, y + 0.06, DOOR_T / 2, 1, 1, 1, 10), EW_PAL.brass, "brass"); }
    // inside: the towel hook
    B.add(sph(0.012, -W / 2, 1.5, -0.022, 1, 1, 1, 10), EW_PAL.brass, "brass");
    B.build(r);
    const towel = mk(new THREE.PlaneGeometry(0.2, 0.3), texMat(towelTex(), 0.18, { side: THREE.DoubleSide }), false);
    towel.position.set(-W / 2, 1.35, -0.024); towel.rotation.y = Math.PI; r.add(towel);
    r.traverse((o) => { o.frustumCulled = false; });
  }
  update(ang: number) { this.root.rotation.y = ang; }
}

export class PantryInside {
  root = new THREE.Group();
  private bulbMat: THREE.MeshBasicMaterial; private glow: THREE.Sprite; private gum = new THREE.Group(); private glints: THREE.Sprite[] = [];
  private packMat: THREE.MeshPhongMaterial; private halo: THREE.Sprite;
  constructor() {
    const r = this.root, B = new Batch(0.26), x0 = PANTRY_L[0], zb = PANTRY_FRONT_Z - PANTRY_D + 0.02, zf = PANTRY_FRONT_Z - 0.02, zc = (zb + zf) / 2, sw = PANTRY_W - 0.06;
    for (const y of PANTRY_SHELF_Y) {
      B.add(place(rbox(sw, 0.03, zf - zb, 0.008), x0, y, zc), EW_PAL.pantry, "paint");
      B.add(place(rbox(sw, 0.045, 0.016, 0.006), x0, y + 0.004, zf - 0.006), EW_PAL.pantryDk, "paint");
    }
    const top = (i: number) => PANTRY_SHELF_Y[i] + 0.015;
    // a chunky jar: a rounded body (the contents' colour), a pale glass shoulder band, a lid
    const jar = (x: number, z: number, y: number, rr: number, h: number, body: string, lid: string) => {
      B.add(place(rbox(rr * 2, h, rr * 2, rr * 0.7, 4), x, y + h / 2, z), body, "gloss");
      B.add(cylY(rr * 0.92, 0.02, x, y + h - 0.012, z, 20), "#e8f4ff", "gloss");
      B.add(cylY(rr * 0.85, 0.035, x, y + h + 0.012, z, 20), lid, "paint");
    };
    // TOP shelf: two jars + a round tin + a little box
    jar(0.66, -0.6, top(2), 0.06, 0.15, "#ff9a3a", "#e0303a");
    jar(0.82, -0.64, top(2), 0.055, 0.17, "#e8d8b0", "#ffd23a");
    B.add(cylY(0.07, 0.12, 1.0, top(2) + 0.06, -0.58, 24), "#3a6ad8", "gloss"); B.add(torusZ(0.07, 0.008, 0, 0, 0, 24, 6).rotateX(Math.PI / 2).translate(1.0, top(2) + 0.12, -0.58), "#ffd23a", "brass");
    B.add(place(rbox(0.12, 0.1, 0.1, 0.012), 1.09, top(2) + 0.05, -0.7), "#8ae03a", "paint");
    // MIDDLE shelf (the gum pack's front-left corner stays clear: the grab path): a honey pot, a cereal box (a sun disc, no words), tins
    B.add(sph(0.075, 0.97, top(1) + 0.07, -0.5, 1, 0.92, 1, 20), "#ffc23a", "gloss"); B.add(cylY(0.05, 0.03, 0.97, top(1) + 0.14, -0.5, 18), "#c8784a", "paint");
    B.add(sph(0.018, 0.97, top(1) + 0.165, -0.5, 1, 1, 1, 10), "#c8784a", "paint");
    B.add(place(rbox(0.2, 0.3, 0.07, 0.012), 0.8, top(1) + 0.15, -0.7), "#e0403a", "paint"); B.add(cylZ(0.055, 0.01, 0.8, top(1) + 0.18, -0.663, 24), "#ffd23a", "paint");
    B.add(cylY(0.055, 0.08, 1.08, top(1) + 0.04, -0.56, 20), "#2aa8a0", "gloss"); B.add(cylY(0.05, 0.07, 1.08, top(1) + 0.115, -0.56, 20), "#ff8aa8", "gloss");
    // BOTTOM shelf: a basket of oranges, a round loaf, a jar of pickles
    B.add(cylY(0.13, 0.07, 0.76, top(0) + 0.035, -0.55, 24, 0.1), "#c8945a", "matte");
    for (let k = 0; k < 5; k++) { const a = k * 1.26; B.add(sph(0.05, 0.76 + 0.06 * Math.cos(a), top(0) + 0.09 + (k === 4 ? 0.04 : 0), -0.55 + 0.06 * Math.sin(a), 1, 1, 1, 14), "#ff8a1e", "gloss"); }
    B.add(sph(0.11, 1.02, top(0) + 0.07, -0.52, 1, 0.62, 0.8, 20), "#d89a4a", "paint");
    jar(0.6, -0.68, top(0), 0.06, 0.16, "#6ac04a", "#d8dce4");
    // THE BULB: a cord + socket from the carcass top, the glass bulb, a bead pull-chain
    const [bx, by, bz] = PANTRY_BULB;
    B.add(cylY(0.006, 0.12, bx, by + 0.13, bz, 8), "#3a2a3e", "rubber");
    B.add(cylY(0.024, 0.055, bx, by + 0.068, bz, 16), "#f4ece0", "paint");
    for (let k = 0; k < 7; k++) B.add(sph(0.007, bx + 0.04, by + 0.02 - k * 0.028, bz + 0.01, 1, 1, 1, 8), EW_PAL.brass, "brass");
    B.add(cylY(0.012, 0.03, bx + 0.04, by + 0.035, bz + 0.01, 8), EW_PAL.brass, "brass");
    B.build(r);
    this.bulbMat = hotMat("#9a948a", 1);
    const bulb = mk(new THREE.SphereGeometry(0.045, 20, 14).scale(1, 1.12, 1), this.bulbMat, false); bulb.position.set(bx, by, bz); r.add(bulb);
    const neck = mk(cylY(0.02, 0.03, 0, 0, 0, 14), hotMat("#c8c0b0", 1), false); neck.position.set(bx, by + 0.045, bz); r.add(neck);
    this.glow = glowDot("pbulb", "rgba(255,240,190,0.9)", "rgba(255,190,90,0.35)"); this.glow.position.set(bx, by, bz + 0.02); r.add(this.glow);
    // THE GUM PACK
    this.gum.position.set(...GUM_L); r.add(this.gum);
    const Bg = new Batch(0.3); Bg.add(rbox(GUM_PACK[0], GUM_PACK[1], GUM_PACK[2], 0.006), EW_PAL.gumPack, "gloss"); Bg.build(this.gum);
    this.packMat = texMat(packTex(), 0.3) as THREE.MeshPhongMaterial;
    const face = mk(new THREE.PlaneGeometry(GUM_PACK[0] - 0.004, GUM_PACK[1] - 0.004), this.packMat, false); face.position.z = GUM_PACK[2] / 2 + 0.0008; this.gum.add(face);
    this.halo = glowDot("packhalo", "rgba(255,236,170,0.75)", "rgba(255,200,110,0.28)"); this.halo.position.set(GUM_L[0], GUM_L[1], GUM_L[2] - 0.02); this.halo.renderOrder = 2; r.add(this.halo);
    for (let k = 0; k < 2; k++) { const s = glintSprite(); s.position.set(GUM_L[0] + (k ? -0.045 : 0.05), GUM_L[1] + (k ? -0.02 : 0.03), GUM_L[2] + 0.03); r.add(s); this.glints.push(s); }
    r.traverse((o) => { o.frustumCulled = false; });
  }
  /** glow 0..1 the bulb on; gumOn the pack on the shelf; glint [0..1, 0..1] the two treasure sparkles; spin (rad) */
  update(glow: number, gumOn: boolean, glint: [number, number], spin: number) {
    this.bulbMat.color.set("#9a948a").lerp(new THREE.Color(EW_PAL.bulb).multiplyScalar(3.2), glow);
    this.glow.visible = glow > 0.01; this.glow.scale.setScalar(0.42 * glow); (this.glow.material as THREE.SpriteMaterial).opacity = 0.75 * glow;
    this.gum.visible = gumOn; this.packMat.emissive.setScalar(0.3 + 0.35 * glow);
    this.halo.visible = gumOn && glow > 0.01; this.halo.scale.setScalar(0.3 * glow); (this.halo.material as THREE.SpriteMaterial).opacity = 0.7 * glow;
    this.glints.forEach((s, k) => { const v = glint[k]; s.visible = gumOn && v > 0.01; s.scale.setScalar(0.19 * v * (k ? 0.7 : 1)); (s.material as THREE.SpriteMaterial).rotation = spin * (k ? -1 : 1); });
  }
}
