// OWNER: agent a (sets). "Pitbull" light-fx parts: THE SNOW (deterministic soft flakes in two sizes falling in a box round the camera's look
// point, density snowAt.k, a gentle loop-safe sideways sway; on THE ISLE the fall phase is a whole number of cycles per loop) and a painted
// SUN SPRITE (MIAMI: the golden look has no world disc, so the terrace gets its own low warm sun over the open sea).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { snowAt, hash2, cyc, cycSin } from "./story";
import { ctex } from "../bridge/paint";

const N = 1500, BX = 16, BY = 9, BZ = 16;
const flakeTex = () => {
  const c = document.createElement("canvas"); c.width = c.height = 64;
  const g = c.getContext("2d")!, gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.5, "rgba(255,255,255,0.95)"); gr.addColorStop(0.7, "rgba(255,255,255,0.35)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
};
class Flakes {
  pts: THREE.Points; pos: Float32Array;
  constructor(parent: THREE.Object3D, n: number, size: number, tex: THREE.Texture) {
    this.pos = new Float32Array(n * 3);
    const geo = new THREE.BufferGeometry(); geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3));
    const mat = new THREE.PointsMaterial({ size, map: tex, transparent: true, depthWrite: false, color: "#ffffff", sizeAttenuation: true, fog: false });
    this.pts = new THREE.Points(geo, mat); this.pts.frustumCulled = false; this.pts.layers.set(NOINK); parent.add(this.pts);
  }
}
export class SnowFx {
  root = new THREE.Group();
  private L: Flakes[];
  constructor() { const t = flakeTex(); this.L = [new Flakes(this.root, N, 0.045, t), new Flakes(this.root, Math.round(N * 0.35), 0.085, t)]; }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const S = snowAt(t);
    this.root.visible = S.k > 0.01;
    if (!this.root.visible) return;
    const c = cam.position, fw = new THREE.Vector3(); cam.getWorldDirection(fw);
    const cx = c.x + fw.x * BZ * 0.5, cy = c.y + fw.y * BZ * 0.3, cz = c.z + fw.z * BZ * 0.5;
    this.L.forEach((Lr, li) => {
      const n = Lr.pos.length / 3, on = Math.round(n * S.k);
      for (let i = 0; i < n; i++) {
        const k = i + li * 7919;
        // whole falls per loop (loop-safe): each flake its own speed class, phase + column; a soft sway (cycSin: loop-safe)
        const ph = cyc(f, 0.16 * (1 + Math.floor(hash2(k, 9) * 3))) + hash2(k, 1), y = BY * (1 - (ph - Math.floor(ph))) - BY * 0.45;
        const x = (hash2(k, 2) - 0.5) * BX + 0.35 * cycSin(f, 0.5 + Math.floor(hash2(k, 4) * 3) * 0.5, hash2(k, 5)) + 0.4 * S.wind;
        const z = (hash2(k, 3) - 0.5) * BZ;
        Lr.pos[i * 3] = i < on ? cx + x : 1e6; Lr.pos[i * 3 + 1] = cy + y; Lr.pos[i * 3 + 2] = cz + z;
      }
      (Lr.pts.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
    });
  }
}
/** a READABLE cartoon sun sprite (hot core, crisp warm rim, soft halo) */
export const sunTex = () => ctex("pbSunDisc", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,255,236,1)"); gr.addColorStop(0.42, "rgba(255,244,186,1)"); gr.addColorStop(0.5, "rgba(255,190,90,1)");
  gr.addColorStop(0.56, "rgba(255,160,70,0.85)"); gr.addColorStop(0.7, "rgba(255,170,90,0.3)"); gr.addColorStop(1, "rgba(255,190,120,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
});
export class SunSprite {
  sp: THREE.Sprite;
  constructor(parent: THREE.Object3D) {
    this.sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex(), color: new THREE.Color(2.2, 1.7, 1.0), fog: false, depthWrite: false, transparent: true }));
    this.sp.frustumCulled = false; this.sp.layers.set(NOINK); this.sp.renderOrder = 1; parent.add(this.sp);
  }
  /** at bearing (deg, atan2(z, x)) + elevation (deg), angular radius r (deg), 900 m out from the camera */
  set(cam: THREE.Camera, bearing: number, el: number, r: number, k: number) {
    this.sp.visible = k > 0.01;
    if (!this.sp.visible) return;
    const b = (bearing * Math.PI) / 180, e = (el * Math.PI) / 180;
    this.sp.position.copy(cam.position).add(new THREE.Vector3(Math.cos(b) * Math.cos(e), Math.sin(e), Math.sin(b) * Math.cos(e)).multiplyScalar(900));
    this.sp.scale.setScalar(2 * 900 * Math.tan((r * Math.PI) / 180)); (this.sp.material as THREE.SpriteMaterial).opacity = Math.min(1, k);
  }
}
