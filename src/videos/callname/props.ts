// OWNER: agent b (interior / props + overlays). The THINGS on "Callname"'s boardwalk, pure functions of (id, t). The spec (lead):
//   THE BOARDWALK (every shot, local to BEACH; loop-safe):
//     THE BEACH BALLS (BALLS: [x, z, r, colour 0..2]): round beach balls with six curved GORES (the colour, white, two more colours, white)
//       and a round white cap, resting on the SAND below the deck (SAND_Y), sunk 6 %; a gentle loop-safe roll-rock of a degree or two.
//     two round striped beach TOWELS on the sand (flat concentric round rings, no text), a round SANDCASTLE mound (a soft dome + short fat
//       round towers with dome tops: no flags, no sticks) far down on the sand, a round-cornered COOL-BOX by the kiosk's far side (rounded
//       block + a white rounded lid, NO logo, no handle).
// Rules: nothing pops on one frame; NO words anywhere; nothing tube-, hose-, stick-, straw- or pipe-shaped; nothing on BEAN's spot, PAL's spots
// or PAL's shot-4 walk (PAL_FAR4 -> PAL_NEAR); nothing in anyone's hands. THE CROWD is sets'; the puffs fx's.
import * as THREE from "three";
import { SHOTS, BEACH, CN_PAL, BALLS, SAND_Y, cycSin } from "./story";
import { Batch, sph, cylY, rbox, T, pmat, mesh } from "./props_kit";

const P = CN_PAL;
/** a beach ball (radius r): six gores in `cols` (per-face colours: crisp seams) + round white caps at both poles */
const ballGeo = (r: number, cols: string[]) => {
  const g = new THREE.SphereGeometry(r, 48, 28).toNonIndexed();
  const pos = g.getAttribute("position"), n = pos.count, col = new Float32Array(n * 3);
  const C = cols.map((c) => new THREE.Color(c)), W = new THREE.Color("#ffffff");
  for (let i = 0; i < n; i += 3) {
    let x = 0, y = 0, z = 0;
    for (let j = 0; j < 3; j++) { x += pos.getX(i + j); y += pos.getY(i + j); z += pos.getZ(i + j); }
    const a = (Math.atan2(z, x) / (Math.PI * 2) + 1) % 1, cap = Math.abs(y / 3) > r * 0.86;
    const c = cap ? W : C[Math.floor(a * 6) % 6];
    for (let j = 0; j < 3; j++) { col[(i + j) * 3] = c.r; col[(i + j) * 3 + 1] = c.g; col[(i + j) * 3 + 2] = c.b; }
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
};
/** flat round geometry lying on the sand (an ellipse disc: radius r, aspect sz, thickness h) */
const disc = (r: number, h: number, x: number, y: number, z: number, sz = 1) => { const g = cylY(r, h, 0, 0, 0, 40); g.scale(1, 1, sz); g.translate(x, y, z); return g; };

export class Props {
  root = new THREE.Group();
  private beach = new THREE.Group();
  private balls: { o: THREE.Object3D; rz: number; rx: number; ph: number }[] = [];
  constructor() {
    this.root.add(this.beach); this.beach.position.set(BEACH[0], BEACH[1], BEACH[2]);
    // THE BEACH BALLS (each its own pivot at the sand contact: a gentle roll-rock)
    const cols = [P.ballA, P.ballB, P.ballC];
    BALLS.forEach(([x, z, br, c], i) => {
      const gores = [cols[c], "#ffffff", cols[(c + 1) % 3], "#ffffff", cols[(c + 2) % 3], "#ffffff"];
      const pivot = new THREE.Group(); pivot.position.set(x, SAND_Y - br * 0.06, z);
      const m = mesh(ballGeo(br, gores), pmat("gloss", 0.25)); m.position.y = br; pivot.add(m);
      const rz = 0.5 + i * 0.7, rx = 0.35 - i * 0.25;
      m.rotation.set(rx, i * 1.3, rz);
      this.beach.add(pivot);
      this.balls.push({ o: pivot, rz: 0, rx: 0, ph: i * 0.31 });
    });
    const B = new Batch(0.25);
    // THE TOWELS: round, concentric stripes (each ring a hair above the last), flat on the sand
    // (QA round 2) no towels: flat discs on the sand read as thin horizontal streaks at the boardwalk's grazing angle
    const towels: [number, number, number, number, string, string][] = [];
    for (const [x, z, R, sz, a, b] of towels) {
      [1, 0.78, 0.56, 0.32].forEach((k, j) => B.add(disc(R * k, 0.012, x, SAND_Y + 0.006 + j * 0.004, z, sz), j % 2 ? b : a, "matte"));
    }
    // THE SANDCASTLE: a soft round mound + three short fat round towers with dome tops (no flags, no sticks), far down on the sand
    const SC: [number, number] = [8.2, -7.4];
    B.add(sph(0.62, SC[0], SAND_Y, SC[1], 1, 0.42, 0.85, 28), P.sand, "matte");
    for (const [dx, dz, tr, th] of [[-0.24, 0.05, 0.15, 0.3], [0.2, -0.08, 0.17, 0.4], [0.02, 0.26, 0.12, 0.22]] as const) {
      const y0 = SAND_Y + 0.18;
      B.add(cylY(tr, th, SC[0] + dx, y0 + th / 2, SC[1] + dz, 20), P.sandDk, "matte");
      B.add(sph(tr * 1.02, SC[0] + dx, y0 + th, SC[1] + dz, 1, 0.75, 1, 18), P.sandDk, "matte");
    }
    B.add(sph(0.16, SC[0] + 0.7, SAND_Y, SC[1] + 0.25, 1, 0.5, 1, 18), P.sandDk, "matte");
    // THE COOL-BOX: by the kiosk's far side on the deck (a rounded block + a white rounded lid; no logo, no handle)
    const CB: [number, number] = [-3.9, -2.45];
    B.add(T(rbox(0.56, 0.3, 0.38, 0.07), CB[0], 0.15, CB[1], 0, 0.35, 0), P.umbC, "paint");
    B.add(T(rbox(0.6, 0.09, 0.42, 0.04), CB[0], 0.33, CB[1], 0, 0.35, 0), "#ffffff", "paint");
    B.build(this.beach);
  }
  update(id: number, _t: number, f: number, _cam?: THREE.Camera) {
    this.beach.visible = SHOTS[id - 1].place === "beach";
    // the gentle roll-rock (loop-safe: 5 cycles per loop)
    for (const b of this.balls) { b.o.rotation.z = 0.03 * cycSin(f, 0.2, b.ph); b.o.rotation.x = 0.015 * cycSin(f, 0.2, b.ph + 0.25); }
  }
}
