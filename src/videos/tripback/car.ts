// OWNER: agent c (cast + fx). THE CAR (3D, riding story carAt(t)): BEAN's tiny ROUND open-top car.
//   A round buttercup-yellow TUB (a soft super-ellipse footprint: bubbly, fuller at the corners than an oval), a fat cream RIM at the door
//   line DOOR_Y, a round domed BONNET in front + a round TAIL deck behind the seats, four fat round DONUT tyres (cream hubs) poking out under
//   round yellow FENDER ARCHES, two ROUND headlights on round pods (pale glass OFF -> warm glowing ON: story headlightsAt), soft round cream
//   bumpers front + back, a round spare tyre on the tail, two red round seats, a soft dash hump and THE FAT ROUND STEERING WHEEL sitting on a
//   FAT ROUND HUB (no column / stick showing, no spokes). NO exhaust, NO aerial, NO gear stick, no mirrors on stalks, no plate, no badge, no
//   text. The squash ON "home" 508 + 516 (a small round squash-and-stretch about the ground), the stretch through THE ZIP 480-498, the lean in
//   the U-turns / the zip (carAt.lean). The body HIDES the characters below the door line (cast draws no legs).
// Car-local frame (story): x = the driver's RIGHT, y up, z forward; this module mirrors x into three's group (rotation.y = yaw).
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { SHOTS, TB_PAL, FPS, CAR_L, CAR_W, DOOR_Y, WHEEL_R, WHEEL_X, WHEEL_Z, SEAT_BEAN, SEAT_PAL, STEER_C, STEER_R, STEER_TILT, HEADLIGHTS, carAt, headlightsAt, driveSpeed, boing } from "./story";
import { Batch, sph, T } from "./props_kit";
import { WHEEL_C } from "./car_dims";

const P = TB_PAL;
/** car-local (x = driver's right) -> the group's local (three: +x = the driver's LEFT for rotation.y = yaw) */
const X = (x: number) => -x;
/** the footprint: half width / half length of the tub at its widest + the super-ellipse exponent (2 = an oval; 3.2 = a fat rounded bubble) */
const HW = CAR_W / 2 - 0.07, HL = CAR_L / 2 - 0.03, NSE = 3.2;
const se = (c: number) => Math.sign(c) * Math.pow(Math.abs(c), 2 / NSE);
/** the footprint point at angle th (0 = +x, PI/2 = front) and relative radius r */
const foot = (th: number, r: number): [number, number] => [HW * r * se(Math.cos(th)), HL * r * se(Math.sin(th))];
/** a lathe (profile [r, y], r relative) re-mapped onto the super-ellipse footprint, the seam at the BACK, smooth normals */
const tubLathe = (pts: [number, number][], seg = 96) => {
  let g: THREE.BufferGeometry = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(1e-4, r), y)), seg, Math.PI, Math.PI * 2);
  const a = g.getAttribute("position") as THREE.BufferAttribute;
  for (let i = 0; i < a.count; i++) {
    const x = a.getX(i), z = a.getZ(i), r = Math.hypot(x, z), th = Math.atan2(z, x), [fx, fz] = foot(th, r);
    a.setXYZ(i, fx, a.getY(i), fz);
  }
  g.deleteAttribute("normal"); g.deleteAttribute("uv");
  g = mergeVertices(g, 1e-4); g.computeVertexNormals();
  return g;
};
/** a round tube following the footprint at height y, relative radius r, over angles [a0, a1] (closed if the full turn) + round end caps */
const footTube = (y: number, r: number, rad: number, a0 = 0, a1 = Math.PI * 2, n = 160) => {
  const closed = a1 - a0 >= Math.PI * 2 - 1e-6, pts: THREE.Vector3[] = [];
  for (let i = 0; i < (closed ? n : n + 1); i++) { const th = a0 + ((a1 - a0) * i) / n, [x, z] = foot(th, r); pts.push(new THREE.Vector3(x, y, z)); }
  const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, closed, "centripetal"), n, rad, 14, closed);
  g.deleteAttribute("uv");
  if (closed) return [g];
  return [g, sph(rad, pts[0].x, y, pts[0].z, 1, 1, 1, 14), sph(rad, pts[pts.length - 1].x, y, pts[pts.length - 1].z, 1, 1, 1, 14)];
};

export class Car {
  root = new THREE.Group();
  private body = new THREE.Group();
  private shell = new THREE.Group();
  private wheels: THREE.Group[] = [];
  private lamps: THREE.MeshBasicMaterial[] = [];
  constructor() {
    this.root.add(this.body);
    this.body.add(this.shell);
    this.body.rotation.order = "YXZ";
    const B = new Batch(0.3), R0 = DOOR_Y - 0.015;
    // ---- the round TUB: the outer wall (a fat round belly) + the inner wall down to the cockpit floor (a warmer shade) ----
    B.add(tubLathe([[0, 0.27], [0.55, 0.275], [0.8, 0.3], [0.93, 0.36], [0.99, 0.45], [1.0, 0.53], [0.985, 0.62], [0.955, 0.7], [0.925, R0]]), P.car, "gloss");
    B.add(tubLathe([[0.9, R0], [0.875, 0.68], [0.85, 0.55], [0.8, 0.46], [0, 0.46]]), P.carDk, "paint");
    // ---- the fat cream RIM at the door line ----
    for (const g of footTube(R0 + 0.01, 0.915, 0.055)) B.add(g, P.trim, "paint");
    // ---- the round domed BONNET (front) + the round TAIL deck (behind the seats) ----
    B.add(sph(1, 0, R0 - 0.12, 0.66, HW * 0.86, 0.16, 0.5, 40), P.car, "gloss");
    B.add(sph(1, 0, R0 - 0.1, -0.74, HW * 0.84, 0.17, 0.4, 40), P.car, "gloss");
    // ---- the round FENDER ARCHES over the four wheels (yellow half-donuts with round ends) ----
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const g = new THREE.TorusGeometry(WHEEL_R + 0.07, 0.075, 14, 32, Math.PI);
      g.rotateY(Math.PI / 2); g.translate(X(sx * (WHEEL_X - 0.02)), WHEEL_R, sz * WHEEL_Z);
      B.add(g, P.car, "gloss");
      for (const e of [-1, 1]) B.add(sph(0.075, X(sx * (WHEEL_X - 0.02)), WHEEL_R, sz * WHEEL_Z + e * (WHEEL_R + 0.07), 1, 1, 1, 14), P.car, "gloss");
    }
    // ---- soft round cream BUMPERS (front + back arcs low on the belly) ----
    for (const g of footTube(0.36, 1.02, 0.05, Math.PI / 2 - 0.8, Math.PI / 2 + 0.8, 60)) B.add(g, P.trim, "paint");
    for (const g of footTube(0.36, 1.02, 0.05, -Math.PI / 2 - 0.8, -Math.PI / 2 + 0.8, 60)) B.add(g, P.trim, "paint");
    // ---- the round headlight PODS (body colour; the glass is added below) ----
    for (const H of HEADLIGHTS) B.add(sph(0.135, X(H[0]), H[1], H[2] - 0.08, 1, 1, 0.9, 24), P.car, "gloss");
    // ---- a round SPARE TYRE on the tail (a donut + a cream hub) ----
    {
      const z = -HL - 0.03, y = 0.56;
      B.add(T(new THREE.TorusGeometry(0.15, 0.065, 14, 32), 0, y, z), P.tyre, "matte");
      B.add(sph(0.1, 0, y, z, 1, 1, 0.35, 20), P.hub, "paint");
    }
    // ---- the SEATS: round red cushions + round backrests ----
    for (const S of [SEAT_BEAN, SEAT_PAL]) {
      B.add(sph(0.24, X(S[0]), S[1] + 0.06, S[2] + 0.02, 1, 0.38, 1, 24), P.seatRed, "soft");
      // (QA A3) a LOW, round BOLSTER backrest, deep (never a thin plate: seen edge-on from the high shot-3 cams that read as a tall upright
      // red pill beside BEAN's belly), its top well below the rim
      B.add(sph(0.22, X(S[0]), S[1] + 0.14, S[2] - 0.24, 1.1, 0.45, 0.75, 24), P.seatRed, "soft");
    }
    // ---- the DASH (a soft round hump across the front of the cockpit) + THE FAT ROUND STEERING WHEEL on its FAT ROUND HUB ----
    B.add(sph(1, 0, R0 - 0.05, WHEEL_C[2] + 0.22, HW * 0.84, 0.1, 0.15, 32), P.carDk, "paint");
    {
      const n = new THREE.Vector3(0, -Math.sin(STEER_TILT), Math.cos(STEER_TILT));
      const w = new THREE.TorusGeometry(STEER_R, 0.05, 14, 48); w.rotateX(STEER_TILT); w.translate(X(WHEEL_C[0]), WHEEL_C[1], WHEEL_C[2]);
      B.add(w, P.steer, "paint");
      // the hub: a fat round cap in the middle + a FAT short round cone into the dash (reads as one round boss, never a stick)
      const cap = new THREE.SphereGeometry(0.08, 20, 12); cap.scale(1, 1, 0.55); cap.rotateX(STEER_TILT); cap.translate(X(WHEEL_C[0]), WHEEL_C[1], WHEEL_C[2]);
      B.add(cap, P.steer, "paint");
      const hub = new THREE.CylinderGeometry(0.075, 0.11, 0.17, 24);
      hub.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n));
      hub.translate(X(WHEEL_C[0]) + n.x * 0.085, WHEEL_C[1] + n.y * 0.085, WHEEL_C[2] + n.z * 0.085);
      B.add(hub, P.steer, "paint");
    }
    B.build(this.shell);
    // ---- the 4 wheels (each its own group: they turn): a fat round DONUT tyre + a cream hub + a small round cap ----
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const g = new THREE.Group(), WB = new Batch(0.3);
      g.position.set(X(sx * WHEEL_X), WHEEL_R, sz * WHEEL_Z);
      WB.add(new THREE.TorusGeometry(WHEEL_R * 0.66, WHEEL_R * 0.34, 16, 36).rotateY(Math.PI / 2), P.tyre, "matte");
      WB.add(sph(WHEEL_R * 0.5, 0, 0, 0, 0.42, 1, 1, 24), P.hub, "paint");
      WB.add(sph(WHEEL_R * 0.2, X(sx * 0.07), 0, 0, 0.6, 1, 1, 16), P.car, "gloss");
      WB.build(g); this.body.add(g); this.wheels.push(g);
    }
    // ---- the 2 round headlights (glowing glass in a cream ring) ----
    for (const H of HEADLIGHTS) {
      const m = new THREE.MeshBasicMaterial({ color: P.lampOff, toneMapped: false });
      const l = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 14), m); l.position.set(X(H[0]), H[1], H[2] - 0.01); l.scale.set(1, 1, 0.55);
      this.shell.add(l); this.lamps.push(m);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.102, 0.024, 10, 28), new THREE.MeshLambertMaterial({ color: P.trim }));
      ring.position.copy(l.position); this.shell.add(ring);
    }
  }
  update(id: number, t: number, _f: number, _cam?: THREE.Camera) {
    this.root.visible = SHOTS[id - 1].place === "farm";
    const c = carAt(t), f = t * FPS;
    this.body.position.set(c.p[0], c.p[1] + c.bounce, c.p[2]);
    this.body.rotation.set(0, c.yaw, -c.lean);
    for (const w of this.wheels) w.rotation.x = c.wheel;
    // the round squash ON 508 + 516 (the same envelopes as carAt's bounce) + the zip stretch: the SHELL scales about the ground, small (<= 6 %)
    // so the riding cards never clip the rim
    const sq = f >= 496 && f < 540 ? 0.6 * boing(f, 508, 0.8, 5) + 0.7 * boing(f, 516, 0.9, 5) : 0;
    const zip = driveSpeed(t).zip, sy = 1 + 0.06 * sq - 0.02 * zip, sxz = 1 - 0.04 * sq;
    this.shell.scale.set(sxz, sy, sxz * (1 + 0.05 * zip));
    const h = headlightsAt(t);
    for (const m of this.lamps) m.color.set(P.lampOff).lerp(new THREE.Color(P.lampOn), Math.min(1, h)).multiplyScalar(1 + 0.5 * h);
  }
}
