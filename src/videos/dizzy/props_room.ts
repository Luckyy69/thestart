// OWNER: agent b (interior). THE ROOM's OFFICE CHAIR (shots 1, 3, 6): a chunky red cartoon swivel chair on the rug (5-star base with
// casters, gas lift with a rubber boot, a fat red seat + back with piping, armrests with black pads, a "10 SPINS MAX" sticker).
// It spins on story chairYaw (casters blur: a faint motion disc under the base), rocks on the dead stop's jolt, and after the topple
// rolls away + keeps turning (chairPose).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { CHAIR_SEAT, hookAt, endAt, FPS } from "./story";
import { Batch, tmat } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { plaqueTex } from "./props_draw";

export class OfficeChair {
  root = new THREE.Group();
  private spin = new THREE.Group(); private blur: THREE.Mesh; private blurMat: THREE.MeshBasicMaterial;
  constructor() {
    const B = new Batch(0.28), g = this.spin;
    // 5-star base: legs radiating out, casters (black wheels with yellow hubs)
    for (let k = 0; k < 5; k++) {
      const a = (k / 5) * TAU + 0.31, x = Math.cos(a), z = Math.sin(a), L = 0.32;
      const leg = new THREE.CylinderGeometry(0.026, 0.038, L, 8); leg.rotateZ(Math.PI / 2); leg.translate(L / 2, 0.095, 0); leg.rotateY(-a); B.add(leg, "#4a4658", "paint");
      B.add(new THREE.CylinderGeometry(0.026, 0.026, 0.07, 10).translate(x * L, 0.092, z * L), "#6a6678", "chrome");
      const wheel = new THREE.CylinderGeometry(0.045, 0.045, 0.034, 14); wheel.rotateX(Math.PI / 2); wheel.rotateY(-a + Math.PI / 2); wheel.translate(x * (L + 0.01), 0.046, z * (L + 0.01)); B.add(wheel, "#2a2630", "rubber");
      B.add(new THREE.CylinderGeometry(0.018, 0.018, 0.042, 8).rotateX(Math.PI / 2).rotateY(-a + Math.PI / 2).translate(x * (L + 0.01), 0.046, z * (L + 0.01)), "#ffd23a", "gloss");
    }
    B.add(new THREE.CylinderGeometry(0.075, 0.1, 0.07, 14).translate(0, 0.12, 0), "#4a4658", "paint");
    B.add(new THREE.CylinderGeometry(0.036, 0.036, 0.26, 12).translate(0, 0.27, 0), "#e4e8f0", "chrome");
    B.add(new THREE.CylinderGeometry(0.06, 0.048, 0.13, 12).translate(0, 0.19, 0), "#2a2630", "rubber");            // the rubber boot on the gas lift
    B.add(rbox(0.3, 0.07, 0.3, 0.03).translate(0, CHAIR_SEAT - 0.12, 0), "#2a2630", "rubber");                       // the seat mechanism
    B.add(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6).rotateZ(Math.PI / 2).translate(0.22, CHAIR_SEAT - 0.13, 0.04), "#e4e8f0", "chrome");   // a height lever
    B.add(new THREE.SphereGeometry(0.026, 10, 8).translate(0.31, CHAIR_SEAT - 0.13, 0.04), "#ff5a4a", "gloss");
    // the seat (fat red cushion + a darker piping band) + the back (curved, with a lumbar bulge)
    B.add(rbox(0.54, 0.1, 0.5, 0.045).translate(0, CHAIR_SEAT - 0.05, 0), "#e8463a", "gloss");
    B.add(rbox(0.56, 0.018, 0.52, 0.009).translate(0, CHAIR_SEAT - 0.095, 0), "#a82a22", "gloss");
    B.add(rbox(0.5, 0.64, 0.09, 0.05).rotateX(-0.1).translate(0, CHAIR_SEAT + 0.38, -0.27), "#e8463a", "gloss");
    B.add(rbox(0.52, 0.66, 0.025, 0.012).rotateX(-0.1).translate(0, CHAIR_SEAT + 0.38, -0.32), "#a82a22", "gloss");
    B.add(new THREE.SphereGeometry(0.1, 14, 10).scale(1.6, 0.8, 0.5).translate(0, CHAIR_SEAT + 0.2, -0.22), "#ff6a58", "gloss");
    B.add(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8).rotateX(0.1).translate(0, CHAIR_SEAT + 0.12, -0.26), "#4a4658", "paint");
    // armrests: a chrome post + a black pad
    for (const sx of [-1, 1]) {
      B.add(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8).translate(sx * 0.3, CHAIR_SEAT + 0.12, -0.02), "#e4e8f0", "chrome");
      B.add(rbox(0.075, 0.04, 0.32, 0.02).translate(sx * 0.3, CHAIR_SEAT + 0.24, -0.04), "#2a2630", "rubber");
      B.add(new THREE.SphereGeometry(0.026, 10, 8).translate(sx * 0.3, CHAIR_SEAT + 0.015, -0.02), "#e4e8f0", "chrome");
    }
    B.build(g);
    // a sticker on the back: "10 SPINS MAX" (faces -z: seen when the chair turns away)
    const st = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.075), tmat(plaqueTex("spinsmax", "10 SPINS MAX", "#ffd23a", "#3a2412", 512, 128), "paint", 0.4)); st.position.set(0, CHAIR_SEAT + 0.42, -0.325); st.rotation.set(-0.1, Math.PI, 0); g.add(st);
    this.root.add(g);
    // the caster blur: a faint ring on the rug under the base
    this.blurMat = new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, depthWrite: false });
    this.blur = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.4, 36), this.blurMat); this.blur.rotation.x = -Math.PI / 2; this.blur.position.y = 0.012; this.blur.layers.set(NOINK); this.blur.renderOrder = 3; this.root.add(this.blur);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** pos = the chair's floor centre now; yaw about +y */
  update(id: number, t: number, pos: [number, number, number], yaw: number) {
    this.root.position.set(...pos);
    this.spin.rotation.y = yaw;
    const f = t * FPS;
    // the dead-stop jolt rocks the chair (decaying), the topple kicks it
    let rx = 0, rz = 0;
    if (id === 1) { const j = hookAt(id, t).jolt; rz = 0.05 * j * Math.sin(f * 1.3); rx = 0.025 * j; }
    if (id === 6) { const E = endAt(id, t); rz = -0.09 * Math.sin(Math.PI * Math.min(1, E.topple)) * (1 - E.slide); }
    this.root.rotation.set(rx, 0, rz);
    const sp = id === 1 ? hookAt(id, t).speed : id === 6 ? Math.max(0, Math.min(1, (1138 - f) / 6)) : 0;
    this.blur.visible = sp > 0.05; this.blurMat.opacity = 0.28 * sp;
  }
}
