// OWNER: agent b (props). THE TWO GIANT NEON SIGNS + THE POWER BOX on the roof, all light from ONE store (story powerAt: eye + ear = the store; the golden glow slides in a low wide jar).
//   EYE: a wide almond with a round turquoise-blue iris on a wide panel (its lid closes as the light goes). EAR: a simple cartoon outer ear on a wide panel (its light droops asleep).
// RULES: neon = painted flat soft shapes on wide panels (never single upright rods); no pink rings; no cables: panels and box stand on ONE broad chunky base.
import * as THREE from "three";
import { Batch, Dyn, rbox, T, mesh, hotMat } from "./props_kit";
import { SIGN_W, SIGN_H, BOX, BOX_SIZE, Power, powerAt, signAt, signScale, hookSide, PK_PAL as P, cycSin, clamp01 } from "./story";
type G = CanvasRenderingContext2D;
const mixC = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp01(k)).getHexString();
const almond = (g: G, w: number, h: number) => { g.beginPath(); g.moveTo(-w, 0); g.bezierCurveTo(-w * 0.55, -h * 1.25, w * 0.55, -h * 1.25, w, 0); g.bezierCurveTo(w * 0.55, h * 1.25, -w * 0.55, h * 1.25, -w, 0); g.closePath(); };
const drawEye = (g: G, q: Power) => {
  const k = clamp01(q.eye * 1.25 + 0.4 * q.popEye), on = (c: string) => mixC("#3a3f8c", c, 0.12 + 0.88 * k); g.save(); g.translate(512, 330); g.lineJoin = "round"; g.lineCap = "round";
  const op = 0.42 + 0.58 * clamp01(k * 1.8); g.save(); g.scale(1, op); almond(g, 400, 215); g.fillStyle = on("#e8fffb"); g.fill(); g.save(); g.clip(); g.scale(1, 1 / op); const r = 130 + 26 * k; for (const [R, c] of [[r, P.eyeIris], [r * 0.8, "#59d0ff"], [r * 0.5, "#1c1a5a"]] as [number, string][]) { g.fillStyle = on(c); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); } g.fillStyle = on("#ffffff"); g.beginPath(); g.arc(-r * 0.36, -r * 0.4, r * 0.24, 0, 7); g.fill(); g.beginPath(); g.arc(r * 0.34, r * 0.36, r * 0.12, 0, 7); g.fill(); g.restore(); g.restore();
  g.save(); g.scale(1, op); almond(g, 412, 224); g.lineWidth = 46; g.strokeStyle = on(P.eyeNeon); g.stroke(); g.lineWidth = 14; g.strokeStyle = on("#eafffc"); g.stroke(); g.restore();
  g.lineWidth = 44; g.strokeStyle = on(P.eyeNeon); g.beginPath(); g.moveTo(-300, -200 - 26 * k); g.quadraticCurveTo(0, -330 - 26 * k, 300, -200 - 26 * k); g.stroke(); g.lineWidth = 13; g.strokeStyle = on("#eafffc"); g.stroke(); g.restore();
};
const drawEar = (g: G, q: Power) => {
  const k = clamp01(q.ear * 1.25 + 0.4 * q.popEar), on = (c: string) => mixC("#4a3a7a", c, 0.12 + 0.88 * k), s = q.sleep; g.save(); g.translate(512, 330 + 26 * s); g.rotate(0.12 * s); g.lineJoin = "round"; g.lineCap = "round"; g.scale(1.12, 1 - 0.1 * s);
  // the outer ear: one broad round shell with a soft lobe at the lower left, one open fold inside
  g.beginPath(); g.moveTo(-150, -40); g.bezierCurveTo(-190, -300, 235, -300, 205, -30); g.bezierCurveTo(195, 90, 80, 95, 40, 185); g.bezierCurveTo(5, 270, -140, 250, -130, 150); g.bezierCurveTo(-125, 90, -145, 30, -150, -40); g.closePath(); g.fillStyle = on(P.earIn); g.fill(); g.lineWidth = 46; g.strokeStyle = on(P.earNeon); g.stroke(); g.lineWidth = 14; g.strokeStyle = on("#fff6d8"); g.stroke();
  g.beginPath(); g.moveTo(-60, -70); g.bezierCurveTo(-40, -190, 130, -170, 100, -40); g.bezierCurveTo(85, 20, 0, 20, -10, 80); g.lineWidth = 40; g.strokeStyle = on("#ff8a2a"); g.stroke(); g.restore();
};
const panelTex = (g: G, draw: () => void) => { g.fillStyle = "#1f1658"; g.fillRect(0, 0, 1024, 660); g.fillStyle = "#2c2078"; g.beginPath(); g.roundRect(34, 34, 956, 592, 90); g.fill(); draw(); };
class Sign { g = new THREE.Group(); private d = new Dyn(1024, 660); private m: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D, private who: "eye" | "ear") { parent.add(this.g); const b = new Batch(0.3); b.add(rbox(SIGN_W + 0.24, SIGN_H + 0.24, 0.34, 0.2), P.panelRim, "gloss"); b.add(T(rbox(SIGN_W * 0.78, 3.6, 0.3, 0.1), 0, -SIGN_H / 2 - 1.7, -0.12), "#4a34a8", "paint"); b.build(this.g); this.m = new THREE.MeshBasicMaterial({ map: this.d.tex, fog: false }); const f = mesh(new THREE.PlaneGeometry(SIGN_W, SIGN_H), this.m, false); f.position.z = 0.185; this.g.add(f); }
  set(f: number, q: Power) { const p = signAt(this.who, f), eye = this.who === "eye", v = eye ? q.eye : q.ear, pop = eye ? q.popEye : q.popEar; this.g.position.set(p[0], p[1] + 0.03 * cycSin(f, 0.5, eye ? 0 : 0.3) - (eye ? 0 : 0.12 * q.sleep), p[2]); const s = signScale(f) * (1 + (eye && !hookSide(f) && f < 477 ? 0.16 * Math.max(0, q.k) : 0) + 0.1 * pop); this.g.scale.setScalar(s); this.g.rotation.z = eye ? 0 : -0.07 * q.sleep;
    this.d.set([v, pop, q.sleep].map((x) => x.toFixed(2)).join("|"), (g) => panelTex(g, () => (eye ? drawEye : drawEar)(g, q))); this.m.color.setScalar(0.92 + 0.45 * Math.max(0, v - 0.3) + 0.3 * pop); } }
export class Signs {
  g = new THREE.Group(); private box = new THREE.Group(); private eye: Sign; private ear: Sign; private store: THREE.Mesh; private hi: THREE.Mesh; private lamps: THREE.Mesh[] = [];
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.eye = new Sign(this.g, "eye"); this.ear = new Sign(this.g, "ear"); this.g.add(this.box); this.box.position.set(...BOX); const [w, h, d] = BOX_SIZE, b = new Batch(0.3);
    b.add(T(rbox(w + 0.36, 0.34, d + 0.2, 0.12), 0, -h / 2 - 0.1, 0), P.boxDk, "gloss"); b.add(T(rbox(w + 0.2, 0.26, d + 0.1, 0.12), 0, h / 2 + 0.06, 0), P.box, "gloss"); b.add(T(rbox(w, h, 0.3, 0.1), 0, 0, -0.3), P.boxDk, "paint"); for (const x of [-1, 1]) b.add(T(rbox(0.3, h, d, 0.12), x * (w / 2 - 0.05), 0, 0), P.box, "gloss"); b.build(this.box);
    // THE STORE: one low broad golden glow (a soft round-cornered block) that slides in the jar; eye + ear + store always add up
    this.store = mesh(rbox(1.45, 0.92, 0.42, 0.2), hotMat(P.gold, 1.15), false); this.hi = mesh(rbox(0.34, 0.16, 0.08, 0.04), hotMat(P.goldHi, 1.2), false); this.box.add(this.store, this.hi);
    const gl = new THREE.Mesh(rbox(w - 0.4, h - 0.14, 0.62, 0.24), new THREE.MeshPhongMaterial({ color: "#bfe8ff", transparent: true, opacity: 0.2, shininess: 120, specular: "#ffffff", depthWrite: false })); gl.renderOrder = 5; gl.layers.set(3); this.box.add(gl);
    for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const m = mesh(rbox(0.26, 0.15, 0.1, 0.05), hotMat("#ffffff"), false); m.position.set(s * (0.45 + i * 0.36), h / 2 + 0.06, d / 2 + 0.06); m.userData = { s, i }; this.box.add(m); this.lamps.push(m); }
  }
  set(on: boolean, f: number) {
    this.g.visible = on; if (!on) return; const q = powerAt(f), k = q.k, sl = Math.abs(powerAt(Math.min(817, f + 1)).k - powerAt(Math.max(0, f - 1)).k); this.eye.set(f, q); this.ear.set(f, q);
    const st = 1 + 3.2 * sl, x = -0.7 * k; this.store.position.set(x, -0.05 + 0.02 * cycSin(f, 1), 0); this.store.scale.set(st, (1 / Math.sqrt(st)) * (0.35 + 0.65 * q.store), 1); this.hi.position.set(x - 0.42, 0.24 + 0.02 * cycSin(f, 1), 0.2); this.hi.scale.set(st, 0.35 + 0.65 * q.store, 1); (this.store.material as THREE.MeshBasicMaterial).color.set(P.gold).multiplyScalar(0.3 + 0.85 * q.store);
    for (const m of this.lamps) { const { s, i } = m.userData as { s: number; i: number }, v = s < 0 ? q.eye : q.ear; (m.material as THREE.MeshBasicMaterial).color.set(s < 0 ? P.eyeNeon : P.earNeon).multiplyScalar(0.25 + 0.95 * clamp01(v * 3.2 - i)); }
  }
}
