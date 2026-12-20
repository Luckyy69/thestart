// OWNER: agent a (sets). THE SKY DRESS of THE COUNTRY ROAD:
//   FAR HILLS   three closed rings of rolling ridges round the valley (300 / 430 / 580 m), bluer + paler with distance (aerial perspective +
//               the look's fog), LOW toward THE SUN in the west (the ridges stay ~1.5-3.2 deg above the horizon there, so THE SUN DISC (7.5 deg,
//               radius 2.2) always floats clear above them with a band of glowing sky between) and taller to the east / north / south.
//   THE SUN     THE SUN DISC (sunDiscPt()): a camera-facing painted card, a hot cream-white core, a crisp warm-orange rim and a soft halo,
//               kept at a constant angular size (SUN_R_DEG) wherever the camera is. lightfx adds the bloom.
//   THE CLOUD   ONE fat round cumulus card (cloudPt(t) / cloudAt(t)): white puffy lobes, lilac belly, a thin violet painted outline; its GOLD
//               LINING (an additive rim card) brightens as it nears + covers the disc (we SEE it drift over 236-252 and off 492-510), the body
//               greys softly to lilac while it covers. Both NOINK, no fog, depth-tested behind every hill.
import * as THREE from "three";
import { sunDiscPt, cloudPt, cloudAt, SUN_R_DEG, SUN_DIST, TB_SUN_BEARING } from "./story";
import { hm } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";

const CEN = [0, -150];
const h21 = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
/** one ring of ridges: radius R, elevation (deg, from the valley) low toward the sun (eLow) .. high away (eHigh) */
const ring = (R: number, eLow: number, eHigh: number, seed: number, top: THREE.Color, foot: THREE.Color) => {
  const N = 360, sunA = (TB_SUN_BEARING * Math.PI) / 180, pos: number[] = [], col: number[] = [], idx: number[] = [];
  const ridge = (a: number) => {
    const w = Math.pow(0.5 + 0.5 * Math.cos(a - sunA), 1.6);
    const wig = 0.55 * Math.sin(a * 5 + seed) + 0.35 * Math.sin(a * 11 + seed * 2.1) + 0.2 * Math.sin(a * 23 + seed * 0.7);
    const e = eHigh + (eLow - eHigh) * w + wig * (0.35 + 0.65 * (1 - w)) * (eHigh * 0.22);
    return R * Math.tan((Math.max(0.6, e) * Math.PI) / 180) + 1.5;
  };
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), hT = ridge(a);
    // bottom (outside, below the ground) -> shoulder -> ridge (leaning in a little so the face tilts up to the sky)
    const rows: [number, number, number][] = [[R + 30, -14, 0], [R + 8, hT * 0.55, 0.45], [R, hT, 1]];
    for (const [r, y, k] of rows) { pos.push(CEN[0] + ca * r, y, CEN[1] + sa * r); const c = foot.clone().lerp(top, k); col.push(c.r, c.g, c.b); }
    if (i > 0) for (let j = 0; j < 2; j++) { const A = (i - 1) * 3 + j, B = A + 1, C = A + 3, D = C + 1; idx.push(A, B, C, B, D, C); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
};

const sunTex = () => ctex("tbSunDisc2", 512, 512, (g) => {
  const c = 256, R = 128;
  let gr = g.createRadialGradient(c, c, R * 0.95, c, c, 256);
  gr.addColorStop(0, "rgba(255,214,140,0.55)"); gr.addColorStop(0.25, "rgba(255,190,120,0.22)"); gr.addColorStop(1, "rgba(255,170,110,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 512, 512);
  g.fillStyle = "#ffb24a"; g.beginPath(); g.arc(c, c, R, 0, Math.PI * 2); g.fill();
  gr = g.createRadialGradient(c - 18, c - 22, 6, c, c, R - 7);
  gr.addColorStop(0, "#fffff8"); gr.addColorStop(0.6, "#fff6d0"); gr.addColorStop(1, "#ffe08a");
  g.fillStyle = gr; g.beginPath(); g.arc(c, c, R - 7, 0, Math.PI * 2); g.fill();
});
/** the cloud's lobes in canvas px (1 R = 100 px; the card centre (500, 320) = cloudPt; the sun sits at (500, 340) when covered) */
const LOBES: [number, number, number][] = [
  // a fat round cumulus ~4 R wide x 3 R tall round the card centre: clear of the disc when it waits 3.2 R beside it, covering it fully at 0
  [500, 318, 100], [398, 358, 68], [604, 352, 72], [452, 282, 74], [556, 270, 80], [348, 392, 46], [650, 392, 50], [500, 384, 92],
];
const lobePath = (g: CanvasRenderingContext2D, grow: number) => {
  g.beginPath();
  for (const [x, y, r] of LOBES) { g.moveTo(x + r + grow, y); g.arc(x, y, r + grow, 0, Math.PI * 2); }
};
const clipBottom = (g: CanvasRenderingContext2D) => { g.save(); g.beginPath(); g.rect(0, 0, 1000, 446); g.clip(); };
const cloudTex = () => ctex("tbCloud2", 1000, 640, (g) => {
  clipBottom(g);
  // the painted outline (a violet rim drawn under the fill)
  g.fillStyle = "rgba(96,76,150,0.85)"; lobePath(g, 6); g.fill();
  g.fillRect(345, 432, 310, 14);
  // the body: lilac base, then white lobes lit from above
  g.fillStyle = "#d4c8f0"; lobePath(g, 0); g.fill();
  for (const [x, y, r] of LOBES) {
    const gr = g.createRadialGradient(x - r * 0.25, y - r * 0.45, r * 0.1, x, y, r);
    gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.62, "rgba(250,248,255,0.95)"); gr.addColorStop(1, "rgba(214,204,240,0.0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  // the lilac belly
  const bg = g.createLinearGradient(0, 340, 0, 446); bg.addColorStop(0, "rgba(200,188,236,0)"); bg.addColorStop(1, "rgba(184,170,226,0.9)");
  g.globalCompositeOperation = "source-atop"; g.fillStyle = bg; g.fillRect(0, 300, 1000, 200); g.globalCompositeOperation = "source-over";
  g.restore();
});
const liningTex = () => ctex("tbCloudLining", 1000, 640, (g) => {
  clipBottom(g);
  g.filter = "blur(7px)"; g.strokeStyle = "rgba(255,214,140,1)"; g.lineWidth = 18; lobePath(g, 4); g.stroke(); g.filter = "none";
  g.globalCompositeOperation = "destination-out"; g.fillStyle = "rgba(0,0,0,0.75)"; lobePath(g, -10); g.fill();
  g.globalCompositeOperation = "source-over";
  g.restore();
});

export class SkySet {
  root = new THREE.Group();
  private sun: THREE.Mesh; private cloud: THREE.Mesh; private lining: THREE.Mesh;
  private cloudMat: THREE.MeshBasicMaterial; private liningMat: THREE.MeshBasicMaterial;
  private cp = new THREE.Vector3();
  constructor() {
    const R = this.root;
    // ---- FAR HILLS (inked silhouettes against the sky; the fog does the aerial perspective) ----
    const farM = hm("tbFarHills", { color: "#ffffff", vertexColors: true, side: THREE.DoubleSide });
    const L: [number, number, number, string, string][] = [
      [330, 2.3, 5.6, "#5e9452", "#4c7a48"], [540, 3.6, 7.8, "#7c86c0", "#7078b4"],
    ];
    L.forEach(([r, lo, hi, top, foot], i) => {
      const m = new THREE.Mesh(ring(r, lo, hi, 1.7 + i * 2.3, new THREE.Color(top), new THREE.Color(foot)), farM);
      m.frustumCulled = false; m.receiveShadow = false; R.add(m);
    });
    // ---- THE SUN DISC + THE CLOUD (camera-facing; constant angular size) ----
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: sunTex(), color: new THREE.Color(1.22, 1.12, 1.0), transparent: true, depthWrite: false, fog: false, toneMapped: false }));
    this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; R.add(this.sun);
    this.cloudMat = new THREE.MeshBasicMaterial({ map: cloudTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false });
    this.cloud = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.cloudMat);
    this.cloud.layers.set(NOINK); this.cloud.renderOrder = 2; this.cloud.frustumCulled = false; R.add(this.cloud);
    this.liningMat = new THREE.MeshBasicMaterial({ map: liningTex(), transparent: true, depthWrite: false, fog: false, toneMapped: false, blending: THREE.AdditiveBlending });
    this.lining = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.liningMat);
    this.lining.layers.set(NOINK); this.lining.renderOrder = 3; this.lining.frustumCulled = false; R.add(this.lining);
  }
  update(t: number, cam?: THREE.Camera) {
    const s = sunDiscPt(), ck = cloudAt(t), Rr = Math.tan((SUN_R_DEG * Math.PI) / 180), f = t * 30;
    // THE DRAWN OFFSET (disc radii) is keyed on cloudAt.k, so the cover we SEE is exactly 236-252 (and the uncover 492-510): waiting
    // 3.6 -> 3.2 R beside the disc (clear of it) until 236, covering with k, gone past with 1 - k, then drifting on. (cloudPt's x reaches
    // the disc too early for a cloud this size; the lead may align cloudAt.x to this.)
    // (the lead aligned cloudAt.x to this drawn offset: cloudPt IS the drawn centre; off shots 3-4 it is parked far off-frame + hidden)
    const xd = ck.x, c = cloudPt(t);
    this.cloud.visible = this.lining.visible = Math.abs(xd) < 10; void f;
    this.sun.position.set(...s); this.cloud.position.set(...c); this.lining.position.set(...c);
    if (cam) {
      this.cp.copy(cam.position).sub(this.root.getWorldPosition(new THREE.Vector3()));
      const ds = this.cp.distanceTo(this.sun.position), dc = this.cp.distanceTo(this.cloud.position);
      this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(4 * Rr * ds);
      // the card is 10 R x 6.4 R; the cloud sits a hair nearer than the disc so it always draws over it
      for (const m of [this.cloud, this.lining]) { m.quaternion.copy(cam.quaternion); m.scale.set(10 * Rr * dc, 6.4 * Rr * dc, 1); }
      this.cloud.position.lerp(this.cp, 0.002); this.lining.position.copy(this.cloud.position);
    }
    // the body greys to lilac while it covers; the gold lining brightens as it nears + covers the disc
    this.cloudMat.color.setRGB(1, 1, 1).lerp(new THREE.Color("#d8d0f4"), 0.4 * ck.k);
    const near = Math.exp(-(xd * xd) / 4.5);
    this.liningMat.color.setRGB(1, 0.92, 0.78).multiplyScalar(0.25 + 0.95 * near);
  }
}
