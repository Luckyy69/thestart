// OWNER: agent a (sets). THE SUN DISC (sunDeg(id): degrees from the lens, so it always sits where the framing wants it) for the town shots, NOINK,
// behind everything. The block clouds (props) really cover it: it stands behind them (SUN_D m from the lens).
import * as THREE from "three";
import { BEAT, FPS, BX_PAL, sunDeg, meltAt, dreamAt } from "./story";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
export const SUN_D = 240;
/** after THE LOOP cut the sun already stands where the hook wants it (no jump on 653 -> 0) */
export const sunId = (id: number, t: number) => (t * FPS >= BEAT.loopCut ? 1 : id);
/** the sun centre (world) for the lens at p + its radius (m) */
export const sunNow = (id: number, p: THREE.Vector3) => {
  const [az, el, r] = sunDeg(id).map((v) => (v * Math.PI) / 180), d = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
  return { p: p.clone().addScaledVector(d, SUN_D), r: SUN_D * Math.tan(r) };
};
export class SunDisc {
  mesh: THREE.Mesh; mat: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D) {
    const map = ctex("bxSun", 256, 256, (g) => {
      const gr = g.createRadialGradient(118, 116, 0, 128, 128, 127);
      gr.addColorStop(0, "#ffffee"); gr.addColorStop(0.5, BX_PAL.sunCore); gr.addColorStop(0.84, "#ffdc6a"); gr.addColorStop(0.955, "#ffb446"); gr.addColorStop(0.985, BX_PAL.sunRim); gr.addColorStop(1, "rgba(255,154,58,0)");
      g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
    });
    this.mat = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.5, 1.35, 1.1) });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.mat); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; parent.add(this.mesh);
  }
  update(id: number, t: number, cam: THREE.Camera) {
    const S = sunNow(sunId(id, t), cam.position), k = 1 - meltAt(t);
    this.mesh.visible = (id === 1 || id === 2 || id === 6) && dreamAt(t) < 0.98;
    this.mesh.position.copy(S.p); this.mesh.position.y -= (1 - k) * 60; this.mesh.quaternion.copy(cam.quaternion); this.mesh.scale.setScalar(S.r); this.mat.opacity = k;
  }
}
