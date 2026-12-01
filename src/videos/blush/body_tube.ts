// OWNER: agent b (interior). THE PNEUMATIC TUBE + THE CAPSULE (shot 3; WORLD coords):
//   the INTAKE STATION in Brain HQ (an open brass cradle centred on TUBE_Y1: three back rails, a flared funnel mouth under it,
//     a top ring) -> the clear glass TUBE (brass collars + a chrome backing rail with brackets) down the shaft -> the LANDING
//     CRADLE in the cheek room (the glass ends 0.45 m above TUBE_Y0; open rails, a red rubber bumper the capsule's nose lands on).
//   THE CAPSULE at story capsuleAt.p (centre): clear glass body (very low opacity + a fresnel rim: no milky veil over JOLT, who
//     cast draws at its centre), brass caps + bands, a front glass DOOR hinged on its +x side: open while JOLT boards (340-366),
//     shut for the drop, pops open at the bottom (capsuleAt.open, a springy overshoot). The clear inside = 0.5 m tall x 0.36 m
//     wide round the centre. Steam puffs on the launch (372) + the landing (412).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { HEAD, TUBE_X, TUBE_Z, TUBE_R, TUBE_Y1, TUBE_Y0, HQ_FLOOR, capsuleAt, FPS } from "./story";
import { Batch, glassMat, cylY, sph, boxG, rod3 } from "./body_mat";
import { TAU, sm, wig, spr } from "./body_kit";

/** the capsule's outer radius + half-height of its glass body */
export const CAP_R = 0.19, CAP_H = 0.26;
const GLASS_TOP = TUBE_Y1 - 0.5, GLASS_BOT = TUBE_Y0 + 0.45;
const steamTex = (() => { let t: THREE.Texture | null = null; return () => {
  if (t) return t;
  const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d")!;
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,0.95)"); gr.addColorStop(0.5, "rgba(255,255,255,0.5)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128); t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
}; })();

export class Tube {
  root = new THREE.Group();
  private cap = new THREE.Group(); private door = new THREE.Group(); private puffs: THREE.Sprite[] = []; private bumper = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), x = HEAD[0] + TUBE_X, z = HEAD[2] + TUBE_Z, r = TUBE_R;
    // ---- the glass tube ----
    const L = GLASS_TOP - GLASS_BOT;
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 40, 1, true), glassMat("#cdeeff", 0.1, 0.62, "bltube")); glass.position.set(x, GLASS_BOT + L / 2, z); glass.layers.set(NOINK); glass.renderOrder = 4; R.add(glass);
    for (const y of [GLASS_BOT + 0.05, 2.7, 3.9, 4.48, HQ_FLOOR + 0.12, GLASS_TOP - 0.05]) {
      B.add(cylY(r * 1.14, 0.11, x, y, z, 32), "#d9a63a", "brass"); B.add(cylY(r * 1.2, 0.03, x, y + 0.06, z, 32), "#f2d27a", "brass"); B.add(cylY(r * 1.2, 0.03, x, y - 0.06, z, 32), "#a8782a", "brass");
      B.add(boxG(0.08, 0.06, 0.26, x, y, z - r - 0.1), "#6a6f7c", "paint");
    }
    B.add(boxG(0.09, GLASS_TOP + 0.95 - 0.02, 0.04, x, (GLASS_TOP + 0.95) / 2, z - r - 0.25), "#8a90a2", "chrome");
    // ---- the INTAKE STATION (HQ): a flared funnel mouth + three back rails + a top ring ----
    B.add(cylY(r * 1.6, 0.16, x, GLASS_TOP + 0.06, z, 36, r * 1.15), "#d9a63a", "brass");
    B.add(new THREE.TorusGeometry(r * 1.6, 0.03, 10, 40).rotateX(Math.PI / 2).translate(x, GLASS_TOP + 0.14, z), "#f6d27a", "brass");
    const RR = r * 1.55, yTop = TUBE_Y1 + 0.48;
    for (const a of [Math.PI, Math.PI * 0.68, Math.PI * 1.32]) B.add(rod3([x + RR * Math.sin(a), GLASS_TOP + 0.14, z + RR * Math.cos(a)], [x + RR * Math.sin(a), yTop, z + RR * Math.cos(a)], 0.022, 10), "#e2b04a", "brass");
    B.add(new THREE.TorusGeometry(RR, 0.028, 10, 40, Math.PI * 0.72).rotateX(Math.PI / 2).rotateY(Math.PI * 0.86).translate(x, yTop, z), "#e2b04a", "brass");
    // a little brass loading step + a pull-chain bell (cosy)
    B.add(cylY(0.05, 0.42, x + RR, yTop + 0.21, z - 0.12, 12), "#9aa0ac", "chrome");
    B.add(new THREE.SphereGeometry(0.08, 16, 10, 0, TAU, 0, Math.PI * 0.6).translate(x + RR - 0.06, yTop + 0.42, z - 0.12), "#f2d27a", "brass");
    // ---- the LANDING CRADLE (cheek room): rails from the glass end to the bumper plate, a pedestal to the floor ----
    const yb = TUBE_Y0 - 0.46;  // the bumper base: its dome top meets the capsule nose (0.44 below the centre) at s = 1
    for (const a of [Math.PI, Math.PI * 0.68, Math.PI * 1.32]) B.add(rod3([x + RR * Math.sin(a), yb - 0.04, z + RR * Math.cos(a)], [x + RR * Math.sin(a), GLASS_BOT + 0.05, z + RR * Math.cos(a)], 0.024, 10), "#e2b04a", "brass");
    B.add(cylY(r * 1.75, 0.07, x, yb - 0.075, z, 36), "#d9a63a", "brass");
    B.add(cylY(0.09, yb - 0.11, x, (yb - 0.11) / 2, z, 18), "#8a90a2", "chrome");
    B.add(cylY(0.3, 0.06, x, 0.03, z, 30, 0.34), "#a8782a", "brass");
    B.build(R);
    const Bb = new Batch(0.32); Bb.add(cylY(0.13, 0.04, 0, -0.02, 0, 24), "#e8302a", "gloss"); Bb.add(sph(0.1, 0, 0, 0, 1, 0.25, 1, 18), "#e8302a", "gloss"); Bb.build(this.bumper);
    this.bumper.position.set(x, yb, z); R.add(this.bumper);
    // ---- THE CAPSULE ----
    const Bc = new Batch(0.32), h = CAP_H, cr = CAP_R;
    const back = new THREE.Mesh(new THREE.CylinderGeometry(cr, cr, 2 * h, 32, 1, true, Math.PI / 2, Math.PI), glassMat("#e8f8ff", 0.06, 0.45, "blcap")); back.layers.set(NOINK); back.renderOrder = 4; this.cap.add(back);
    Bc.add(cylY(cr * 1.04, 0.06, 0, h + 0.02, 0, 32), "#d9a63a", "brass"); Bc.add(sph(cr * 1.0, 0, h + 0.05, 0, 1, 0.42, 1, 28).translate(0, 0, 0), "#e2b04a", "brass");
    Bc.add(new THREE.TorusGeometry(0.045, 0.012, 8, 18).translate(0, h + 0.14, 0), "#f6d27a", "brass");
    Bc.add(cylY(cr * 1.04, 0.06, 0, -h - 0.02, 0, 32), "#d9a63a", "brass"); Bc.add(cylY(cr * 0.98, 0.1, 0, -h - 0.1, 0, 32, cr * 0.55), "#e2b04a", "brass");
    Bc.add(cylY(cr * 0.55, 0.03, 0, -h - 0.165, 0, 24), "#2a2630", "rubber");
    for (const y of [h, -h]) Bc.add(new THREE.TorusGeometry(cr * 1.02, 0.014, 8, 40).rotateX(Math.PI / 2).translate(0, y, 0), "#f6d27a", "brass");
    Bc.add(boxG(0.03, 2 * h, 0.018, cr * 0.98, 0, 0.0), "#c9922e", "brass");   // the hinge strip
    Bc.build(this.cap);
    // the door: the front glass half, hinged on the +x side (pivot at x = cr)
    const dg = new THREE.Mesh(new THREE.CylinderGeometry(cr, cr, 2 * h - 0.01, 32, 1, true, -Math.PI / 2, Math.PI), glassMat("#e8f8ff", 0.06, 0.45, "blcap")); dg.layers.set(NOINK); dg.renderOrder = 4;
    dg.position.x = -cr; this.door.add(dg);
    const Bd = new Batch(0.32);
    Bd.add(cylY(0.013, 2 * h - 0.02, -2 * cr, 0, 0, 8), "#e2b04a", "brass");
    for (const y of [h - 0.01, -h + 0.01]) Bd.add(new THREE.TorusGeometry(cr, 0.011, 6, 24, Math.PI).rotateX(Math.PI / 2).rotateY(0).translate(-cr, y, 0).rotateY(0), "#e2b04a", "brass");
    Bd.add(sph(0.022, -cr - 0.02, 0, cr + 0.012, 1, 1, 1, 10), "#e8302a", "gloss");   // the latch knob
    Bd.build(this.door);
    this.door.position.set(cr, 0, 0); this.cap.add(this.door); R.add(this.cap);
    // steam puffs
    for (let i = 0; i < 16; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: steamTex(), color: "#ffffff", transparent: true, opacity: 0, depthWrite: false, fog: false })); s.layers.set(NOINK); s.frustumCulled = false; s.visible = false; s.renderOrder = 5; R.add(s); this.puffs.push(s); }
    R.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const C = capsuleAt(id, t), f = t * FPS;
    this.cap.position.set(...C.p);
    // the door: open for boarding, shut for the drop, POPS at the bottom
    const board = sm((f - 340) / 6) * (1 - sm((f - 361) / 6)), tp = t - 412 / FPS;
    const pop = C.open > 0 ? Math.min(1.15, spr(tp, 6, 15)) : 0;
    this.door.rotation.y = 1.5 * board + 1.75 * pop;
    // the bumper squashes as the nose lands (412) and springs back
    const tl = t - 411 / FPS; this.bumper.scale.y = id === 3 && tl > 0 ? 1 - 0.45 * Math.exp(-tl * 10) * Math.abs(Math.cos(tl * 18)) : 1;
    // steam: the launch at the funnel (372), the landing at the cradle (412)
    const xs = HEAD[0] + TUBE_X, zs = HEAD[2] + TUBE_Z;
    this.puffs.forEach((sp, i) => {
      const launch = i < 8, k = i % 8, u = (t - (launch ? 371 : 411) / FPS - k * 0.015) / 0.75, on = id === 3 && u > 0 && u < 1;
      sp.visible = on; if (!on) return;
      const a = (k / 8) * TAU + 0.4, d = 0.22 + 0.55 * sm(u);
      const y = launch ? GLASS_TOP + 0.2 + 0.25 * u : TUBE_Y0 - CAP_H - 0.1 + 0.18 * u;
      sp.position.set(xs + Math.cos(a) * d, y, zs + Math.sin(a) * d * 0.8 + 0.12);
      const s = 0.22 + 0.5 * u; sp.scale.set(s, s, 1); (sp.material as THREE.SpriteMaterial).opacity = 0.7 * Math.pow(1 - u, 1.3);
    });
    void wig;
  }
}
