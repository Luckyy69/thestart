// OWNER: agent b (interior). THE STAGE props (shot 4): the BRAIN SCAN lightbox (an x-ray-viewer box hung on two wires from the fly
// battens: cold-white picture, a cartoon brain scan with the glowing "SPIN FEELING" blob that SHRINKS on stageAt.shrink) and the flown
// SUN + MOON (two painted plywood cut-outs on wires crossing the cyclorama; they scale in / out in the wings, never pop).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { STAGE, V3, FPS, SCAN_L, SCAN_W, SCAN_H, SCAN_FROM_Y, SUNTRACK  , stageAt } from "./story";
import { Dyn, INK } from "./props_tex";
import { Batch, pmat, tmat } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { drawScan, plaqueTex } from "./props_draw";
import { frameGeo } from "./props_hq";

const FLY = 9.6;
const tint = (g: THREE.BufferGeometry, hex: string) => { const c = new THREE.Color(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); };

/** the sun: a scalloped yellow disc with rays + a smug face; the moon: a crescent with a sleepy face + a nightcap */
const sunTex = () => ctex("dz_sun", 512, 512, (g) => {
  g.translate(256, 256); g.lineJoin = "round";
  g.fillStyle = "#ff9a2a"; g.strokeStyle = INK; g.lineWidth = 12; g.beginPath();
  for (let i = 0; i < 16; i++) { const a0 = (i / 16) * TAU, a1 = ((i + 0.5) / 16) * TAU, a2 = ((i + 1) / 16) * TAU; if (!i) g.moveTo(Math.cos(a0) * 170, Math.sin(a0) * 170); g.lineTo(Math.cos(a1) * 244, Math.sin(a1) * 244); g.lineTo(Math.cos(a2) * 170, Math.sin(a2) * 170); }
  g.closePath(); g.fill(); g.stroke();
  const gr = g.createRadialGradient(-30, -40, 10, 0, 0, 175); gr.addColorStop(0, "#fff6a0"); gr.addColorStop(1, "#ffcc2a");
  g.fillStyle = gr; g.beginPath(); g.arc(0, 0, 168, 0, TAU); g.fill(); g.lineWidth = 12; g.stroke();
  // face: half-lidded smug eyes, a lopsided grin, blush
  g.fillStyle = "#ff8a6a"; g.globalAlpha = 0.55; for (const sx of [-1, 1]) { g.beginPath(); g.ellipse(sx * 100, 30, 28, 18, 0, 0, TAU); g.fill(); } g.globalAlpha = 1;
  for (const sx of [-1, 1]) { g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(sx * 58, -22, 30, 24, 0, 0, TAU); g.fill(); g.lineWidth = 8; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(sx * 58 + 6, -14, 12, 0, TAU); g.fill(); g.fillStyle = "#ffcc2a"; g.fillRect(sx * 58 - 34, -48, 68, 30); g.beginPath(); g.moveTo(sx * 58 - 34, -18); g.lineTo(sx * 58 + 34, -18); g.lineWidth = 8; g.stroke(); }
  g.lineWidth = 11; g.lineCap = "round"; g.beginPath(); g.moveTo(-70, 56); g.quadraticCurveTo(0, 120, 78, 44); g.stroke();
});
const moonTex = () => ctex("dz_moon", 512, 512, (g) => {
  g.translate(256, 256); g.lineJoin = "round";
  g.beginPath(); g.arc(0, 0, 200, 0, TAU); g.fillStyle = "#f4f0d0"; g.fill();
  g.globalCompositeOperation = "destination-out"; g.beginPath(); g.arc(90, -40, 170, 0, TAU); g.fill(); g.globalCompositeOperation = "source-over";
  // the crescent outline: stroke it by drawing the same two arcs
  g.save(); g.beginPath(); g.arc(0, 0, 200, 0, TAU); g.clip(); g.restore();
  g.strokeStyle = INK; g.lineWidth = 12; g.beginPath(); g.arc(0, 0, 200, 0.55, TAU - 0.55 + 0.0); g.stroke();
  g.beginPath(); g.arc(90, -40, 170, Math.PI * 0.62, Math.PI * 1.45); g.stroke();
  // a sleepy face on the thick part: a closed eye, a small mouth, "z z", plus a floppy nightcap
  g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.arc(-100, -10, 22, 0.2, Math.PI - 0.2); g.stroke(); g.beginPath(); g.moveTo(-120, 60); g.quadraticCurveTo(-96, 82, -72, 62); g.stroke();
  g.fillStyle = "#ff8aa8"; g.beginPath(); g.moveTo(-170, -88); g.quadraticCurveTo(-60, -230, 40, -150); g.quadraticCurveTo(-30, -120, -60, -70); g.closePath(); g.fill(); g.lineWidth = 9; g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(46, -146, 20, 0, TAU); g.fill(); g.stroke();
  g.fillStyle = "#6a6aa8"; g.font = "bold 54px 'Arial Black', sans-serif"; g.fillText("z", 20, 100); g.font = "bold 36px 'Arial Black', sans-serif"; g.fillText("z", 62, 66);
});

export class StageProps {
  root = new THREE.Group();
  private scan = new THREE.Group(); private pic = new Dyn(2048, 1152); private wires: THREE.Mesh[] = []; private halo: THREE.Mesh;
  private sun: THREE.Group; private moon: THREE.Group; private sunW: THREE.Mesh[] = []; private moonW: THREE.Mesh[] = [];
  constructor() {
    const R = this.root;
    // ---- the scan lightbox (origin = the picture's centre; faces +z) ----
    const bezelG = frameGeo(SCAN_W + 0.2, SCAN_H + 0.2, 0.12, 0.05, [SCAN_W, SCAN_H, 0.02]); tint(bezelG, "#dfe4ee");
    const bezel = new THREE.Mesh(bezelG, pmat("gloss", THREE.FrontSide, 0.25)); bezel.position.z = 0.03; bezel.castShadow = true; this.scan.add(bezel);
    const back = new THREE.Mesh(rbox(SCAN_W + 0.14, SCAN_H + 0.14, 0.16, 0.05), pmat("paint", THREE.FrontSide, 0.2)); tint(back.geometry, "#8a93a8"); back.position.z = -0.12; this.scan.add(back);
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(SCAN_W + 0.01, SCAN_H + 0.01), new THREE.MeshBasicMaterial({ color: "#02131c" })); dark.position.z = -0.004; this.scan.add(dark);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(SCAN_W, SCAN_H), new THREE.MeshBasicMaterial({ map: this.pic.tex, toneMapped: false })); this.scan.add(pic);
    const Bs = new Batch(0.3);
    for (const sx of [-1, 1]) for (const sy of [-1, 1]) Bs.add(new THREE.SphereGeometry(0.025, 10, 8).translate(sx * (SCAN_W / 2 + 0.07), sy * (SCAN_H / 2 + 0.07), 0.045), "#9aa3b6", "chrome");
    for (const sx of [-1, 1]) { Bs.add(new THREE.TorusGeometry(0.035, 0.01, 8, 16).rotateY(Math.PI / 2 * 0).translate(sx * (SCAN_W / 2 - 0.1), SCAN_H / 2 + 0.13, -0.12), "#e8c56a", "brass"); }
    Bs.build(this.scan);
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.09), tmat(plaqueTex("scanbox", "BRAIN SCAN", "#2a3a4a", "#9ff0ff", 512, 128), "paint", 0.6)); tag.position.set(0.0, -SCAN_H / 2 - 0.145, 0.095); this.scan.add(tag);
    this.halo = new THREE.Mesh(new THREE.PlaneGeometry(SCAN_W * 1.9, SCAN_H * 2.0), new THREE.MeshBasicMaterial({ map: haloTex(), transparent: true, depthWrite: false, opacity: 0.5, blending: THREE.AdditiveBlending, fog: false }));
    this.halo.position.z = -0.2; this.halo.layers.set(NOINK); this.halo.renderOrder = 2; this.scan.add(this.halo);
    for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), new THREE.MeshBasicMaterial({ color: "#2a2630" })); w.position.x = sx * (SCAN_W / 2 - 0.1); this.wires.push(w); R.add(w); }
    R.add(this.scan);
    // ---- the flown sun + moon (a plywood cut-out each + two wires) ----
    const mk = (tex: THREE.Texture, size: number, wires: THREE.Mesh[]) => {
      const g = new THREE.Group(), m = new THREE.Mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ map: tex, transparent: true, alphaTest: 0.5, toneMapped: false, side: THREE.DoubleSide })); g.add(m);
      for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 1, 6), new THREE.MeshBasicMaterial({ color: "#2a2630" })); wires.push(w); R.add(w); void sx; }
      R.add(g); return g;
    };
    this.sun = mk(sunTex(), 1.5, this.sunW); this.moon = mk(moonTex(), 1.25, this.moonW);
    R.traverse((o) => { o.frustumCulled = false; });
    void STAGE; void FPS; void SUNTRACK; void SCAN_L; void SCAN_FROM_Y;
  }
  update(id: number, t: number, f: number) {
    const S = stageAt(id, t), d = S.drop, y = SCAN_FROM_Y + (SCAN_L[1] - SCAN_FROM_Y) * d;
    // ---- the scan lightbox ----
    const sh = Math.round(Math.max(0, Math.min(1, S.shrink)) * 40) / 40;
    this.pic.set(`s${sh}`, (g) => drawScan(g, 2048, 1152, sh));
    this.scan.visible = d > 0.001;
    const sw = id === 4 && f > 990 ? 0.028 * Math.exp(-(f - 990) / 14) * Math.sin((f - 990) * 0.5) : 0.012 * (1 - Math.min(1, d)) * Math.sin(f * 0.3);
    this.scan.position.set(STAGE[0] + SCAN_L[0], STAGE[1] + y, STAGE[2] + SCAN_L[2]); this.scan.rotation.z = sw;
    this.wires.forEach((w, i) => { const sx = i ? 1 : -1, topY = STAGE[1] + FLY, botY = STAGE[1] + y + SCAN_H / 2 + 0.13, L = Math.max(0.01, topY - botY); w.visible = this.scan.visible; w.scale.set(1, L, 1); w.position.set(STAGE[0] + SCAN_L[0] + sx * (SCAN_W / 2 - 0.1) + Math.sin(sw) * 0, (topY + botY) / 2, STAGE[2] + SCAN_L[2] - 0.12); });
    this.halo.visible = d > 0.02;
    // ---- the sun + moon ----
    const day = S.day, ss = Math.min(1, day * 2), ms = Math.max(0, day * 2 - 1), ar = (u: number) => [STAGE[0] + SUNTRACK.x0 + (SUNTRACK.x1 - SUNTRACK.x0) * u, STAGE[1] + SUNTRACK.y + 0.8 * Math.sin(Math.PI * u), STAGE[2] + SUNTRACK.z] as V3;
    const sm = (a: number, b: number, x: number) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
    const sunK = id === 4 && day > 0 && day < 0.5 ? sm(0, 0.1, day) * (1 - sm(0.4, 0.5, day)) : 0, moonK = id === 4 && day >= 0.5 && day < 1 ? sm(0.5, 0.6, day) * (1 - sm(0.9, 1, day)) : 0;
    const place = (g: THREE.Group, wires: THREE.Mesh[], p: V3, k: number, size: number, sway: number) => {
      g.visible = k > 0.002; wires.forEach((w) => (w.visible = g.visible));
      g.position.set(...p); g.scale.setScalar(Math.max(0.001, k)); g.rotation.z = sway;
      wires.forEach((w, i) => { const sx = i ? 1 : -1, topY = STAGE[1] + FLY, botY = p[1] + size * 0.4 * k, L = Math.max(0.01, topY - botY); w.scale.set(1, L, 1); w.position.set(p[0] + sx * size * 0.24 * k, (topY + botY) / 2, p[2] - 0.03); });
    };
    place(this.sun, this.sunW, ar(ss), sunK, 1.5, 0.08 * Math.sin(f * 0.11));
    place(this.moon, this.moonW, ar(ms), moonK, 1.25, 0.08 * Math.sin(f * 0.11 + 1.2));
  }
}
const haloTex = () => ctex("dz_scanhalo", 256, 256, (g) => { const gr = g.createRadialGradient(128, 128, 20, 128, 128, 128); gr.addColorStop(0, "rgba(160,235,255,0.9)"); gr.addColorStop(1, "rgba(160,235,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256); });
