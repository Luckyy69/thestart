// OWNER: agent a (sets + looks). THE SKY's light you can see (shot 5; world coords at SKY = (4000,0,0)): parallel GOD-RAYS
// (a row of soft beams) from the low sun ahead-left, slanting over the cloud sea, with a few drifting motes; a big soft SUN
// BLOOM that follows the sun's direction (camera-relative, so it sits at the sun disc however the camera banks); the HUD's
// faint green glow on the pilot's face. NOINK, additive, deterministic.
import * as THREE from "three";
import { SKY, PILOT_FACE_L, turnAt, V3 as P3 } from "./story";
import { LookDef } from "./looks";
import { Glows } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

/** the radial sun-ray streaks (a painted fan of soft wedges + a bright core): the cartoon god-rays round the low sun */
const rayTex = () => ctex("hrSkyRays", 1024, 1024, (g, r) => {
  g.clearRect(0, 0, 1024, 1024); g.translate(512, 512);
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2 + (r() - 0.5) * 0.12, w = 0.025 + r() * 0.06, L = 330 + r() * 180, al = 0.12 + r() * 0.3;
    const gr = g.createRadialGradient(0, 0, 10, 0, 0, L); gr.addColorStop(0, `rgba(255,236,190,${al})`); gr.addColorStop(0.55, `rgba(255,220,160,${al * 0.45})`); gr.addColorStop(1, "rgba(255,210,150,0)");
    g.fillStyle = gr; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, L, a - w, a + w); g.closePath(); g.fill();
  }
  const core = g.createRadialGradient(0, 0, 0, 0, 0, 200); core.addColorStop(0, "rgba(255,246,214,0.9)"); core.addColorStop(0.3, "rgba(255,226,170,0.35)"); core.addColorStop(1, "rgba(255,210,150,0)");
  g.fillStyle = core; g.fillRect(-512, -512, 1024, 1024);
});

export class SkyFx {
  root = new THREE.Group();
  private board: THREE.Mesh; private G: Glows;
  private c = new THREE.Color(); private p = new THREE.Vector3();
  constructor() {
    const R = this.root;
    this.board = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: rayTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, color: new THREE.Color(1, 1, 1) }));
    this.board.layers.set(NOINK); this.board.frustumCulled = false; this.board.renderOrder = 2; R.add(this.board);
    this.G = new Glows(R, [{ p: new THREE.Vector3(), s: 520, bias: 0 }, { p: new THREE.Vector3(), s: 150, bias: 0 }, { p: new THREE.Vector3(SKY[0], 1.0, -0.5), s: 0.55, bias: 0 }], 4, false);
  }
  update(id: number, t: number, cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, _look: LookDef, rays: number, bloom: number) {
    const c = this.c;
    // the ray fan: a camera-facing board on the sun line (it banks with the camera, like the real sun would), turning very slowly
    const sp = this.p.copy(cam.position).addScaledVector(sunDir, 860);
    this.board.position.copy(sp); this.board.quaternion.copy(cam.quaternion); this.board.rotateZ(t * 0.012);
    this.board.scale.setScalar(2000); (this.board.material as THREE.MeshBasicMaterial).color.setRGB(0.62 * rays, 0.56 * rays, 0.42 * rays); this.board.visible = rays > 0.003;
    // the sun bloom: two soft billboards on the sun line
    this.G.pos(0, sp, 640); this.G.pos(1, sp, 190);
    this.G.col(0, c.setRGB(1.0, 0.72, 0.45), 0.2 * bloom); this.G.col(1, c.setRGB(1.0, 0.86, 0.6), 0.3 * bloom);
    // the HUD's green on the pilot's face (faint, grows a touch with the G load)
    const g = turnAt(id, t).g, f0: P3 = [SKY[0] + PILOT_FACE_L[0], PILOT_FACE_L[1] + 0.06, PILOT_FACE_L[2] - 0.28];
    this.G.pos(2, this.p.set(...f0), 0.6);
    this.G.col(2, c.setRGB(0.3, 1.0, 0.5), 0.07 * (1 + 0.1 * (g - 1)) * (bloom > 0 ? 1 : 0));
    this.G.commit(true);
  }
  hide() { this.board.visible = false; this.G.commit(false); }
}
