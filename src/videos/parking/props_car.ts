// OWNER: agent b (props). THE CARS: chubby, glossy OPEN toy cars (story CAR: 1.5 wide, 2.2 long, rim .86) in any colour, built from PUFFY boxes so the city's lights run over them in long clean reflections.
// The front (+ z) faces us: a domed bonnet with two broad cream stripes, round fenders, big rounded-SQUARE lamps, a soft bumper; a wide padded dashboard roll hides everybody below the chest; behind the
// seats a quilted back = the ledge for the boombox. No steering wheel, no wipers, no aerial, no mirror sticks, no handles that stick out.
import * as THREE from "three";
import { Batch, rbox, puff, T, lathe, hotMat, mesh } from "./props_kit";
import { CAR, CarState, PK_PAL as P } from "./story";
const mulH = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString(), mixH = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
const CHR = "#bcc0f0", CREAM = "#fff0cc", GLASS = "#2c2f9a";
const wheel = (r: number, w: number) => { const g = lathe([[0, -w / 2], [r * 0.7, -w / 2], [r * 0.9, -w * 0.42], [r, -w * 0.22], [r, w * 0.22], [r * 0.9, w * 0.42], [r * 0.7, w / 2], [0, w / 2]], 32); g.computeVertexNormals(); return g; };
export class Car3D {
  g = new THREE.Group(); private in = new THREE.Group(); private lamp: THREE.MeshBasicMaterial; private core: THREE.MeshBasicMaterial; private tail: THREE.MeshBasicMaterial; private tail2 = hotMat("#ff9a2a", 0.95);
  constructor(parent: THREE.Object3D, col: string, o: { back?: boolean; roof?: boolean } = {}) {
    parent.add(this.g); this.g.add(this.in); this.g.rotation.order = "YXZ"; { const h = { h: 0, s: 0, l: 0 }, c = new THREE.Color(col); c.getHSL(h); col = "#" + c.setHSL(h.h, Math.min(1, h.s * 1.15), h.l * 0.86).getHexString(); } const b = new Batch(0.3), W = CAR.W, L = CAR.L, dk = mulH(col, 0.5), hi = mixH(col, "#ffffff", 0.35), ZF = L / 2;
    for (const x of [-1, 1]) for (const z of [-0.68, 0.7]) { b.add(T(wheel(0.27, 0.28), x * (W / 2 - 0.145), 0.27, z, 0, 0, Math.PI / 2), P.tyre, "paint"); b.add(T(puff(0.05, 0.27, 0.27, 4, 6), x * (W / 2 - 0.012), 0.27, z), CREAM, "gloss"); }
    // the body: one low belly, four round fenders, the doors
    b.add(T(puff(1.38, 0.52, L - 0.06, 7), 0, 0.42, 0), col, "car"); b.add(T(rbox(1.3, 0.14, 1.5, 0.06), 0, 0.17, 0), dk, "paint");
    for (const x of [-1, 1]) { for (const z of [-0.68, 0.7]) b.add(T(puff(0.4, 0.46, 0.8, 3.4), x * (W / 2 - 0.2), 0.57, z), col, "car"); b.add(T(puff(0.17, 0.62, 1.74, 6), x * (W / 2 - 0.085), CAR.rim - 0.31, -0.28), col, "car"); b.add(T(puff(0.06, 0.05, 1.64, 4), x * (W / 2 - 0.085), CAR.rim + 0.002, -0.3), CREAM, "gloss"); b.add(T(puff(0.03, 0.055, 0.24, 4, 6), x * (W / 2 + 0.004), 0.68, -0.2), CHR, "chrome"); }
    // the domed bonnet with its two stripes, the nose
    b.add(T(puff(1.16, 0.46, 1.06, 3.2, 18), 0, 0.615, 0.62), col, "carS"); b.add(T(puff(1.34, 0.44, 0.34, 4.5), 0, 0.53, ZF - 0.17), col, "carS");
    // the soft dashboard: a glossy cowl + a wide padded roll with a cream piping (calm: no dials)
    b.add(T(puff(W * 0.97, 0.24, 0.34, 5, 14), 0, CAR.rim - 0.09, 0.4), hi, "carS"); b.add(T(puff(W * 0.9, 0.17, 0.28, 3.6, 14), 0, CAR.rim + 0.0, 0.27), P.seatDk, "soft"); b.add(T(puff(W * 0.86, 0.035, 0.035, 3, 8), 0, CAR.rim + 0.035, 0.392), CREAM, "gloss");
    if (o.back !== false) { // the quilted back seat: rows of soft square pillows, a cream piping, a padded ledge
      b.add(T(puff(W - 0.06, 0.94, 0.66, 8, 14), 0, 0.73, -0.74), P.seatDk, "soft"); for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) b.add(T(puff(0.335, 0.29, 0.13, 3.8, 8), -0.504 + i * 0.336, 1.0 - r * 0.29, -0.42), r ? mixH(P.seat, P.seatDk, 0.3) : P.seat, "soft"); b.add(T(puff(W - 0.16, 0.05, 0.05, 3.4, 8), 0, 1.175, -0.44), CREAM, "gloss");
    }
    if (o.roof) { b.add(T(puff(1.2, 0.56, 1.22, 5.5), 0, 0.98, -0.26), GLASS, "glass"); b.add(T(puff(1.3, 0.24, 1.32, 4), 0, 1.25, -0.26), col, "car"); for (const x of [-1, 1]) for (const z of [-0.2, 0.32]) b.add(T(puff(0.12, 0.5, 0.15, 5, 6), x * 0.56, 1.0, z, z > 0 ? -0.2 : 0), col, "car"); b.add(T(puff(1.28, 0.6, 0.36, 5, 14), 0, 0.99, -0.76), col, "car"); b.add(T(puff(0.98, 0.32, 0.1, 6, 10), 0, 1.03, -0.93), GLASS, "glass"); b.add(T(puff(1.0, 0.03, 0.7, 4, 6), 0, 1.368, -0.26), hi, "car"); }
    // the rear (seen in the cinema)
    b.add(T(puff(1.34, 0.44, 0.3, 4.5), 0, 0.55, -ZF + 0.15), col, "car"); b.add(T(puff(1.42, 0.16, 0.22, 4.5), 0, 0.28, -ZF + 0.04), CHR, "chrome"); for (const x of [-1, 1]) b.add(T(puff(0.36, 0.25, 0.12, 5, 8), x * 0.48, 0.56, -ZF + 0.0), CHR, "chrome"); b.add(T(puff(0.42, 0.14, 0.05, 6, 8), 0, 0.5, -ZF - 0.01), CREAM, "gloss");
    // the face: a wide soft bumper, a friendly wide grille, two big rounded-square lamps in puffy pods
    b.add(T(puff(W - 0.06, 0.18, 0.28, 4.5, 14), 0, 0.27, ZF - 0.04), CHR, "chrome"); b.add(T(puff(0.56, 0.19, 0.08, 5, 10), 0, 0.5, ZF), CHR, "chrome"); b.add(T(puff(0.49, 0.125, 0.08, 5, 10), 0, 0.5, ZF + 0.02), dk, "gloss"); for (let i = 0; i < 4; i++) b.add(T(puff(0.085, 0.085, 0.05, 5, 6), -0.165 + i * 0.11, 0.5, ZF + 0.05), CHR, "chrome");
    // two big frog-eye lamps sit ON the bonnet (wide, low, rounded squares, tipped up a little: they shine in every framing); amber side lights on the nose
    for (const x of [-1, 1]) { b.add(T(puff(0.4, 0.27, 0.56, 4.4, 14), x * 0.5, 0.755, 0.57), col, "car"); b.add(T(puff(0.345, 0.235, 0.1, 5, 10), x * 0.5, 0.765, 0.815, -0.42), CHR, "chrome"); b.add(T(puff(0.2, 0.13, 0.08, 5, 8), x * 0.53, 0.53, ZF), CHR, "chrome"); }
    b.build(this.in);
    this.lamp = hotMat("#ffd868", 1.2); this.core = hotMat("#fffbe6", 1.35); this.tail = hotMat("#ff4a5c", 1.0);
    for (const x of [-1, 1]) { this.in.add(mesh(T(puff(0.275, 0.17, 0.08, 5, 10), x * 0.5, 0.778, 0.846, -0.42), this.lamp, false), mesh(T(puff(0.16, 0.085, 0.04, 5, 8), x * 0.5, 0.8, 0.872, -0.42), this.core, false), mesh(T(puff(0.145, 0.08, 0.05, 5, 8), x * 0.53, 0.53, ZF + 0.035), this.tail2, false), mesh(T(puff(0.27, 0.165, 0.07, 5, 8), x * 0.48, 0.56, -ZF - 0.05), this.tail, false)); }
  }
  /** pose from the table (story carAt / lotCarAt); lamp = the head lamps' light 0 .. 1.4 */
  set(on: boolean, s?: CarState, lamp = 1) { this.g.visible = on; if (!on || !s) return; this.g.position.set(...s.p); this.g.rotation.set(s.pitch, s.yaw, s.roll); this.in.position.y = s.hop; this.in.scale.set(1 - 0.4 * s.sq, 1 + s.sq, 1 - 0.3 * s.sq); this.lamp.color.set("#ffd868").multiplyScalar(0.5 + 0.85 * lamp); this.core.color.set("#fffbe6").multiplyScalar(0.4 + 0.95 * lamp); this.tail.color.set("#ff4a5c").multiplyScalar(0.7 + 0.5 * lamp); }
}
