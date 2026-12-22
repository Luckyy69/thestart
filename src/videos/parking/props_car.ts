// OWNER: agent b (props). THE CARS: one chubby round-cornered OPEN box (story CAR: 1.5 wide, 2.2 long, rim .86) in any colour. The front (+ z) faces us: a wide flat bonnet, rounded-SQUARE lamps, a soft wide
// grille, a chunky bumper; a wide soft dashboard hides everybody below the chest; behind the seats a high padded back = the ledge for the boombox. No steering wheel, no wipers, no aerial, no mirror sticks.
import * as THREE from "three";
import { Batch, rbox, T, cylY, hotMat, mesh } from "./props_kit";
import { CAR, CarState, PK_PAL as P } from "./story";
const mulH = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
export class Car3D {
  g = new THREE.Group(); private in = new THREE.Group();
  constructor(parent: THREE.Object3D, col: string, o: { back?: boolean; roof?: boolean } = {}) {
    parent.add(this.g); this.g.add(this.in); this.g.rotation.order = "YXZ"; const b = new Batch(0.3), W = CAR.W, L = CAR.L, dk = mulH(col, 0.62), hi = "#" + new THREE.Color(col).lerp(new THREE.Color("#ffffff"), 0.45).getHexString();
    for (const x of [-1, 1]) for (const z of [-0.68, 0.7]) b.add(T(rbox(0.3, 0.5, 0.5, 0.2), x * (W / 2 - 0.17), CAR.wheelR, z), P.tyre, "matte");
    b.add(T(rbox(W, 0.42, L, 0.18), 0, 0.4, 0), col, "gloss"); b.add(T(rbox(W - 0.02, 0.2, 0.2, 0.09), 0, 0.27, L / 2 - 0.02), P.chrome, "gloss");
    // the nose + the padded dashboard, doors, back
    b.add(T(rbox(W, 0.44, 0.72, 0.17), 0, 0.56, 0.73), col, "gloss"); b.add(T(rbox(W * 0.98, 0.2, 0.3, 0.1), 0, CAR.rim - 0.08, 0.42), hi, "gloss"); b.add(T(rbox(W * 0.86, 0.12, 0.2, 0.06), 0, CAR.rim, 0.3), P.seatDk, "soft");
    // two broad cream stripes over the bonnet + the dashboard, a chrome strip: no empty mint field in the over-the-dash framings
    for (const x of [-1, 1]) { b.add(T(rbox(0.26, 0.03, 0.6, 0.012), x * 0.24, 0.785, 0.74), "#fff3d6", "gloss"); b.add(T(rbox(0.26, 0.215, 0.312, 0.1), x * 0.24, CAR.rim - 0.08, 0.42), "#fff3d6", "gloss"); b.add(T(rbox(0.26, 0.4, 0.03, 0.012), x * 0.24, 0.56, 1.085), "#fff3d6", "gloss"); } b.add(T(rbox(W * 0.99, 0.05, 0.05, 0.02), 0, 0.7, 1.08), P.chrome, "gloss");
    for (const x of [-1, 1]) b.add(T(rbox(0.13, 0.5, 1.6, 0.06), x * (W / 2 - 0.065), CAR.rim - 0.28, -0.3), col, "gloss");
    if (o.back !== false) { b.add(T(rbox(W - 0.06, 0.94, 0.62, 0.16), 0, 0.73, -0.74), P.seatDk, "soft"); for (let i = 0; i < 4; i++) b.add(T(rbox(0.32, 0.5, 0.1, 0.05), -0.51 + i * 0.34, 0.92, -0.42), P.seat, "soft"); }
    if (o.roof) { b.add(T(rbox(W * 0.9, 0.62, 1.2, 0.24), 0, 1.0, -0.25), col, "gloss"); b.add(T(rbox(W * 0.76, 0.36, 0.08, 0.1), 0, 1.02, 0.35), "#3a3a9c", "gloss"); b.add(T(rbox(W * 0.5, 0.05, 0.03, 0.02), -0.1, 1.12, 0.39), "#9ab0ff", "gloss"); }
    // the rear (seen in the cinema): a wide window, rounded-square tail lamps, a bumper
    b.add(T(rbox(0.9, 0.05, 0.05, 0.02), 0, 0.62, -L / 2 - 0.0), P.chrome, "gloss"); for (const x of [-1, 1]) { b.add(T(rbox(0.34, 0.24, 0.1, 0.08), x * 0.5, 0.5, -L / 2), P.chrome, "gloss"); b.add(T(rbox(0.25, 0.16, 0.06, 0.06), x * 0.5, 0.5, -L / 2 - 0.05), "#ff5a5a", "gloss"); } if (o.roof) { b.add(T(rbox(W * 0.72, 0.34, 0.08, 0.1), 0, 1.02, -0.85), "#4a4ac8", "gloss"); b.add(T(rbox(W * 0.42, 0.05, 0.03, 0.02), 0.1, 1.12, -0.895), "#9ab0ff", "gloss"); }
    // the face of the car: a broad grille plate, lamps = rounded squares, a wide plain plate
    b.add(T(rbox(0.62, 0.2, 0.08, 0.08), 0, 0.56, L / 2), dk, "gloss"); for (let i = 0; i < 3; i++) b.add(T(rbox(0.15, 0.12, 0.05, 0.04), -0.18 + i * 0.18, 0.56, L / 2 + 0.03), P.chrome, "gloss");
    for (const x of [-1, 1]) b.add(T(rbox(0.32, 0.26, 0.1, 0.08), x * 0.53, 0.58, L / 2 - 0.01), P.chrome, "gloss"); b.build(this.in);
    const lm = hotMat(P.lamp, 1.15); for (const x of [-1, 1]) this.in.add(mesh(T(rbox(0.23, 0.17, 0.06, 0.06), x * 0.53, 0.58, L / 2 + 0.045), lm, false)); void cylY;
  }
  /** pose from the table (story carAt / lotCarAt) */
  set(on: boolean, s?: CarState) { this.g.visible = on; if (!on || !s) return; this.g.position.set(...s.p); this.g.rotation.set(s.pitch, s.yaw, s.roll); this.in.position.y = s.hop; this.in.scale.set(1 - 0.4 * s.sq, 1 + s.sq, 1 - 0.3 * s.sq); }
}
