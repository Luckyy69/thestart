// OWNER: agent b (props). THE TWO GIANT NEON SIGNS + THE POWER BOX on the roof, all light from ONE store (story powerAt: eye + ear = the store).
//   EYE: a wide almond with a round turquoise-blue iris (its lid closes as the light goes). EAR: a turquoise ear with a fat golden shell line + ONE open C fold; a little note sails into it while it hears.
//   FOUR STATES of a sign: ON (hot neon, a glow in the panel, the square lamps run round the rim) / DIM (colour without heat) / FLICKER (the table) / ASLEEP (the ear droops and breathes slowly under a moon).
//   THE BOX: one wide glass JAR of golden light. An eye cap on the left, an ear cap on the right, three lamps on each side: ONE LIGHT, TWO CUSTOMERS. What slides to one side is gone from the other.
// RULES: neon = painted flat soft shapes on wide panels (never single upright rods); no pink rings; no cables: panels and box stand on ONE broad chunky base.
import * as THREE from "three";
import { Batch, Dyn, rbox, puff, T, mesh, hotMat, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { SIGN_W, SIGN_H, BOX, Power, powerAt, signAt, signScale, hookSide, PK_PAL as P, cycSin, clamp01, smooth } from "./story";
type G = CanvasRenderingContext2D;
const mixC = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp01(k)).getHexString();
const rgba = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };
/** one NEON TUBE along the current path: a soft halo, the fat coloured tube, a darker rim, the hot core */
const tube = (g: G, path: () => void, w: number, c: string, core: string, k: number, on: (c: string) => string) => {
  if (k > 0.04) { g.save(); g.shadowColor = rgba(c, 0.9 * k); g.shadowBlur = 60; path(); g.lineWidth = w * 0.9; g.strokeStyle = rgba(c, 0.55 * k); g.stroke(); g.restore(); }
  path(); g.lineWidth = w + 10; g.strokeStyle = "rgba(14,8,52,0.85)"; g.stroke(); path(); g.lineWidth = w; g.strokeStyle = on(c); g.stroke(); path(); g.lineWidth = w * 0.3; g.strokeStyle = on(core); g.stroke();
};
const almond = (g: G, w: number, h: number) => { g.beginPath(); g.moveTo(-w, 0); g.bezierCurveTo(-w * 0.55, -h * 1.25, w * 0.55, -h * 1.25, w, 0); g.bezierCurveTo(w * 0.55, h * 1.25, -w * 0.55, h * 1.25, -w, 0); g.closePath(); };
const drawEye = (g: G, q: Power) => {
  const k = clamp01(q.eye * 1.25 + 0.4 * q.popEye), on = (c: string) => mixC("#3a3f9c", c, 0.2 + 0.8 * k), op = 0.42 + 0.58 * clamp01(k * 1.8); g.save(); g.translate(512, 340); g.lineJoin = "round"; g.lineCap = "round";
  g.save(); g.scale(1, op); almond(g, 400, 215); g.fillStyle = on("#e8fffb"); g.fill(); g.save(); g.clip(); g.scale(1, 1 / op); const r = 130 + 26 * k;
  const sh = g.createLinearGradient(0, -215, 0, 60); sh.addColorStop(0, rgba("#2a5ad0", 0.4)); sh.addColorStop(1, rgba("#2a5ad0", 0)); g.fillStyle = sh; g.fillRect(-420, -230, 840, 300);
  for (const [R, c] of [[r + 10, "#1c2a8c"], [r, P.eyeIris], [r * 0.8, "#59d0ff"], [r * 0.5, "#1c1a5a"]] as [number, string][]) { g.fillStyle = on(c); g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); }
  g.fillStyle = on("#ffffff"); g.beginPath(); g.arc(-r * 0.36, -r * 0.4, r * 0.25, 0, 7); g.fill(); g.beginPath(); g.arc(r * 0.34, r * 0.36, r * 0.12, 0, 7); g.fill(); g.restore(); g.restore();
  g.save(); g.scale(1, op); tube(g, () => almond(g, 412, 224), 46, P.eyeNeon, "#eafffc", k, on); g.restore();
  tube(g, () => { g.beginPath(); g.moveTo(-300, -200 - 26 * k); g.quadraticCurveTo(0, -326 - 26 * k, 300, -200 - 26 * k); }, 40, P.eyeNeon, "#eafffc", k, on); g.restore();
};
/** THE EAR (half size about 1): the outer shell opens to the RIGHT (its fold is a true C, so it never reads as a question mark): crown, back, a round lobe below, the little flap in front */
const shell = (g: G) => { g.beginPath(); g.moveTo(148, -62); g.bezierCurveTo(158, -205, 44, -268, -52, -256); g.bezierCurveTo(-190, -240, -236, -116, -212, 2); g.bezierCurveTo(-196, 92, -132, 122, -106, 186); g.bezierCurveTo(-78, 262, 34, 282, 76, 212); g.bezierCurveTo(104, 164, 84, 120, 112, 78); g.bezierCurveTo(140, 40, 144, -10, 148, -62); g.closePath(); };
const fold = (g: G) => { g.beginPath(); g.moveTo(78, -132); g.bezierCurveTo(24, -196, -92, -178, -128, -84); g.bezierCurveTo(-152, -10, -112, 54, -46, 96); };
const concha = (g: G) => { g.beginPath(); g.moveTo(96, -58); g.bezierCurveTo(40, -112, -44, -84, -56, -20); g.bezierCurveTo(-62, 40, 0, 74, 46, 62); g.bezierCurveTo(74, 52, 58, 24, 84, 6); g.bezierCurveTo(104, -10, 112, -36, 96, -58); g.closePath(); };
const note = (g: G, x: number, y: number, s: number, r: number, c: string, core: string) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); for (const [w, q] of [[16, "rgba(14,8,52,0.85)"], [0, c]] as [number, string][]) { g.fillStyle = q; g.strokeStyle = q; g.lineWidth = w; g.beginPath(); g.ellipse(-22, 44, 38, 29, -0.3, 0, 7); g.fill(); if (w) g.stroke(); g.beginPath(); g.roundRect(-6, -56, 22, 104, 10); g.fill(); if (w) g.stroke(); g.beginPath(); g.roundRect(-6, -58, 66, 36, 16); g.fill(); if (w) g.stroke(); } g.fillStyle = core; g.beginPath(); g.ellipse(-32, 36, 11, 7, -0.4, 0, 7); g.fill(); g.restore(); };
const drawEar = (g: G, q: Power, f: number) => {
  const s = q.sleep, br = 0.5 + 0.5 * Math.sin(f * 0.21), k0 = clamp01(q.ear * 1.25 + 0.4 * q.popEar), k = Math.max(k0, s * (0.1 + 0.2 * br)), on = (c: string) => mixC("#3a3a9c", c, 0.24 + 0.76 * k);
  g.save(); g.translate(420 + 24 * s, 312 + 44 * s); g.rotate(-0.06 + 0.3 * s); g.scale(0.99, 0.99 * (1 - 0.1 * s + 0.035 * s * br)); g.lineJoin = "round"; g.lineCap = "round";
  shell(g); const fl = g.createLinearGradient(-200, -240, 90, 240); fl.addColorStop(0, on("#5af4ea")); fl.addColorStop(0.55, on("#1fc2d4")); fl.addColorStop(1, on("#1292c4")); g.fillStyle = fl; g.fill();
  g.save(); shell(g); g.clip(); g.translate(-26, -22); concha(g); g.translate(26, 22); g.fillStyle = on("#0b4a8c"); g.fill(); g.restore();
  tube(g, () => shell(g), 48, P.earNeon, "#fff6d8", k, on); tube(g, () => fold(g), 34, P.earIn, "#fffbe8", k, on); g.restore();
  // what it hears: two notes sail into it; when it sleeps they are gone and a small moon stands by
  const h = (f >= 92 && f < 256) || (f >= 617 && f < 698) ? 0 : clamp01((k0 - 0.27) * 5) * (1 - s); if (h > 0.02) { const u = 0.5 + 0.5 * Math.sin(f * 0.215); g.globalAlpha = h; note(g, 742 - 16 * u, 262 + 14 * u, 1.35, 0.12 * Math.sin(f * 0.215), "#ffd23a", "#fffbe0"); note(g, 872 - 10 * u, 430 - 12 * u, 1.0, -0.16 * Math.sin(f * 0.215), "#7dffea", "#ffffff"); g.globalAlpha = 1; }
  if (s > 0.02) { g.globalAlpha = s; const c = mixC("#6a78e0", "#fff0b0", 0.45 + 0.4 * br); g.save(); g.translate(800, 210); g.rotate(-0.35); g.shadowColor = rgba("#ffe9a0", 0.6); g.shadowBlur = 40; g.fillStyle = c; g.beginPath(); g.arc(0, 0, 78, 0.75, 2 * Math.PI - 0.75); g.arc(53, 0, 53.3, -1.49, 1.49, true); g.closePath(); g.fill(); g.restore(); for (const [x, y, r] of [[690, 130, 13], [900, 350, 15], [760, 400, 10]]) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283, R = (i % 2 ? 0.42 : 1.25) * r * (0.85 + 0.3 * br); g.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } g.fill(); } g.globalAlpha = 1; }
};
const panelTex = (g: G, k: number, c: string, draw: () => void) => {
  g.scale(1.5, 1.5); g.fillStyle = "#1a1250"; g.fillRect(0, 0, 1024, 660); const b = g.createLinearGradient(0, 0, 0, 660); b.addColorStop(0, "#231a70"); b.addColorStop(1, "#33228a"); g.fillStyle = b; g.beginPath(); g.roundRect(26, 26, 972, 608, 84); g.fill();
  const q = g.createRadialGradient(512, 340, 60, 512, 340, 560); q.addColorStop(0, rgba(c, 0.5 * k)); q.addColorStop(0.5, rgba(c, 0.2 * k)); q.addColorStop(1, rgba(c, 0)); g.save(); g.clip(); g.fillStyle = q; g.fillRect(0, 0, 1024, 660); g.restore(); draw();
};
const NX = 13, NY = 7;
class Sign {
  g = new THREE.Group(); private d = new Dyn(1536, 990); private m: THREE.MeshBasicMaterial; private bulbs: THREE.InstancedMesh; private C = new THREE.Color(); private D = new THREE.Color("#5a4ab0");
  constructor(parent: THREE.Object3D, private who: "eye" | "ear") {
    parent.add(this.g); const b = new Batch(0.3), w = SIGN_W + 0.28, h = SIGN_H + 0.28; b.add(puff(w, h, 0.4, 12, 18), P.panelRim, "car"); b.add(T(rbox(SIGN_W * 0.78, 3.6, 0.3, 0.1), 0, -SIGN_H / 2 - 1.7, -0.12), "#4a34a8", "paint"); b.build(this.g);
    this.m = new THREE.MeshBasicMaterial({ map: this.d.tex, fog: false }); const f = mesh(rbox(SIGN_W - 0.06, SIGN_H - 0.06, 0.04, 0.02), this.m, false), uv = f.geometry.getAttribute("uv"), p = f.geometry.getAttribute("position"); for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) / (SIGN_W - 0.06) + 0.5, p.getY(i) / (SIGN_H - 0.06) + 0.5); f.position.z = 0.2; this.g.add(f);
    const q: [number, number][] = []; for (let i = 0; i < NX; i++) q.push([-SIGN_W / 2 + 0.06 + (i * (SIGN_W - 0.12)) / (NX - 1), SIGN_H / 2 + 0.052]); for (let i = 0; i < NY; i++) q.push([SIGN_W / 2 + 0.052, SIGN_H / 2 - 0.16 - (i * (SIGN_H - 0.32)) / (NY - 1)]); for (let i = NX - 1; i >= 0; i--) q.push([-SIGN_W / 2 + 0.06 + (i * (SIGN_W - 0.12)) / (NX - 1), -SIGN_H / 2 - 0.052]); for (let i = NY - 1; i >= 0; i--) q.push([-SIGN_W / 2 - 0.052, SIGN_H / 2 - 0.16 - (i * (SIGN_H - 0.32)) / (NY - 1)]);
    this.bulbs = new THREE.InstancedMesh(puff(0.085, 0.085, 0.06, 4.5, 4), new THREE.MeshBasicMaterial({ toneMapped: false, fog: false }), q.length); const M = new THREE.Matrix4(); q.forEach(([x, y], i) => { this.bulbs.setMatrixAt(i, M.makeTranslation(x, y, 0.195)); this.bulbs.setColorAt(i, this.C.set("#ffffff")); }); this.bulbs.frustumCulled = false; this.bulbs.layers.set(NOINK); this.g.add(this.bulbs);
  }
  set(f: number, q: Power) {
    const p = signAt(this.who, f), eye = this.who === "eye", v = eye ? q.eye : q.ear, pop = eye ? q.popEye : q.popEar, hk = hookSide(f), sl = eye ? 0 : q.sleep, br = Math.sin(f * 0.21), k = clamp01(v * 1.25 + 0.4 * pop);
    const s = signScale(f) * (1 + (eye && !hk && f < 477 ? 0.16 * Math.max(0, q.k) : 0) + (eye && f >= 351 && f < 409 ? 0.15 * smooth((f - 362) / 22) : 0) + 0.1 * pop + 0.008 * sl * br), out = eye ? -0.5 * SIGN_W * Math.max(0, s - signScale(f)) : 0;   // (the growing eye grows away from the ear: they never cut into each other)
    this.g.position.set(p[0] + out, p[1] + 0.03 * cycSin(f, 0.5, eye ? 0 : 0.3) - 0.12 * sl, p[2] - (eye ? 0 : 0.03)); this.g.scale.setScalar(s); this.g.rotation.z = eye ? 0 : -0.07 * sl;
    this.d.set([v, pop, sl].map((x) => x.toFixed(2)).join("|") + (eye || (v < 0.05 && sl < 0.02) ? "" : "|" + (f % 818)), (g) => panelTex(g, k, eye ? "#1a7ad8" : "#6a3ae0", () => (eye ? drawEye(g, q) : drawEar(g, q, f)))); this.m.color.setScalar(0.92 + 0.42 * Math.max(0, v - 0.3) + 0.3 * pop);
    const n = this.bulbs.count, step = Math.floor(f / 4), base = this.C.clone().set(eye ? P.eyeNeon : P.earNeon); for (let i = 0; i < n; i++) { const run = (i + step * (eye ? 1 : -1) + 400) % 4 === 0 ? 1.5 : 0.62; this.bulbs.setColorAt(i, this.C.copy(this.D).lerp(base, Math.max(k, 0.12 * sl * (0.5 + 0.5 * br))).multiplyScalar(0.55 + (0.75 * run + 0.4 * pop) * k)); } this.bulbs.instanceColor!.needsUpdate = true;
  }
}
/** the small picture on each end cap: who drinks here */
const capIcon = (who: "eye" | "ear") => canvasTex("pkCap" + who, 256, 320, (g) => { g.clearRect(0, 0, 256, 320); g.fillStyle = "#1a1250"; g.beginPath(); g.roundRect(6, 6, 244, 308, 70); g.fill(); g.translate(128, 160); g.lineJoin = g.lineCap = "round"; if (who === "eye") { almond(g, 98, 70); g.fillStyle = "#e8fffb"; g.fill(); g.lineWidth = 16; g.strokeStyle = P.eyeNeon; g.stroke(); g.fillStyle = P.eyeIris; g.beginPath(); g.arc(0, 0, 42, 0, 7); g.fill(); g.fillStyle = "#1c1a5a"; g.beginPath(); g.arc(0, 0, 22, 0, 7); g.fill(); g.fillStyle = "#ffffff"; g.beginPath(); g.arc(-14, -15, 11, 0, 7); g.fill(); } else { g.scale(0.42, 0.42); g.translate(30, 0); shell(g); g.fillStyle = "#1fc2d4"; g.fill(); g.lineWidth = 48; g.strokeStyle = P.earNeon; g.stroke(); fold(g); g.lineWidth = 34; g.strokeStyle = P.earIn; g.stroke(); } });
const JW = 2.62, JH = 1.06;
/** the jar's inside: a dark glassy hollow and ONE soft body of golden light (round ends, light bubbles, a warm glow around it) */
const jarMat = () => new THREE.ShaderMaterial({
  uniforms: { uX: { value: 0 }, uSt: { value: 1 }, uK: { value: 1 }, uT: { value: 0 }, uV: { value: 0 } },
  vertexShader: "varying vec2 q; void main(){ q = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
  fragmentShader: `varying vec2 q; uniform float uX, uSt, uK, uT, uV;
    float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
    float rb(vec2 p, vec2 b, float r){ vec2 d = abs(p) - b + r; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0) - r; }
    void main(){
      vec2 half2 = vec2(${(JW / 2).toFixed(3)}, ${(JH / 2).toFixed(3)}); float e = -rb(q, half2, 0.4);
      vec2 p = q - vec2(uX, -0.015 + 0.012 * sin(uT)); float ph = q.x * 5.0 - uT;
      float d = rb(p, vec2(0.67 * uSt, 0.415 / sqrt(uSt)), 0.33 / sqrt(uSt)) + 0.018 * sin(ph) * sin(p.y * 7.0 + uT);
      d -= uV * 0.1 * exp(-pow((p.y - 0.05) / 0.2, 2.0)) * smoothstep(0.2, 1.0, abs(p.x));                                     // (sliding: it leaves a soft tail)
      vec3 side = mix(vec3(0.012, 0.075, 0.17), vec3(0.1, 0.035, 0.09), smoothstep(-0.5, 0.5, q.x));
      vec3 c = side * (0.55 + 0.45 * smoothstep(0.0, 0.3, e)); float g = exp(-max(d, 0.0) * 4.2); c += vec3(1.0, 0.42, 0.06) * g * 0.62 * uK;
      float in1 = smoothstep(0.012, -0.012, d), dep = clamp(-d / 0.36, 0.0, 1.0);
      vec3 au = mix(vec3(1.0, 0.36, 0.02), vec3(1.18, 0.72, 0.1), smoothstep(0.0, 0.35, dep)); au = mix(au, vec3(1.5, 1.18, 0.55), smoothstep(0.35, 1.0, dep) * (0.8 + 0.2 * sin(uT * 0.5)));
      au += vec3(0.5, 0.36, 0.12) * smoothstep(0.05, 0.0, abs(d + 0.05)) * smoothstep(-0.1, 0.35, p.y);
      c = mix(c, au * (0.22 + 0.78 * uK), in1);
      for (int j = 0; j < 2; j++) { float s = j == 0 ? 2.7 : 4.4; vec2 u = p * s + vec2(3.0 * float(j), -uT * (0.32 + 0.2 * float(j))); vec2 id = floor(u); float r = h1(id + 7.0 * float(j)); vec2 o = vec2(0.5 + 0.24 * (h1(id + 3.1) - 0.5) + 0.05 * sin(uT + r * 9.0), 0.5 + 0.2 * (h1(id + 5.7) - 0.5)); float R = 0.13 + 0.13 * h1(id + 1.3), l = length(fract(u) - o), a = step(0.5, r) * smoothstep(0.0, 0.1, -d);
        c += vec3(0.75, 0.62, 0.34) * a * uK * (0.5 * smoothstep(R, R - 0.05, l) * smoothstep(R - 0.16, R, l) + 0.75 * smoothstep(0.06, 0.02, length(fract(u) - o + vec2(R * 0.38, -R * 0.38)))); }
      c *= 0.5 + 0.5 * smoothstep(-0.01, 0.1, e); gl_FragColor = vec4(c, 1.0); }`,
});
const shine = () => canvasTex("pkJarShine", 1024, 416, (g) => { g.clearRect(0, 0, 1024, 416); const a = g.createLinearGradient(0, 24, 0, 150); a.addColorStop(0, "rgba(255,255,255,0.62)"); a.addColorStop(1, "rgba(255,255,255,0.05)"); g.fillStyle = a; g.beginPath(); g.roundRect(86, 28, 852, 74, 37); g.fill(); g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.roundRect(112, 40, 150, 30, 15); g.fill(); g.beginPath(); g.roundRect(284, 40, 46, 30, 15); g.fill(); const b = g.createLinearGradient(0, 330, 0, 396); b.addColorStop(0, "rgba(150,190,255,0)"); b.addColorStop(1, "rgba(170,210,255,0.4)"); g.fillStyle = b; g.beginPath(); g.roundRect(96, 330, 832, 62, 31); g.fill(); });
export class Signs {
  g = new THREE.Group(); private box = new THREE.Group(); private eye: Sign; private ear: Sign; private jar = jarMat(); private lamps: THREE.Mesh[] = []; private caps: THREE.MeshBasicMaterial[] = [];
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.eye = new Sign(this.g, "eye"); this.ear = new Sign(this.g, "ear"); this.g.add(this.box); this.box.position.set(BOX[0], BOX[1] - 0.1, BOX[2]); const b = new Batch(0.32);
    b.add(T(puff(3.86, 0.42, 1.26, 7, 16), 0, -0.79, -0.04), P.boxDk, "car"); b.add(T(puff(3.5, 0.12, 1.12, 6, 10), 0, -0.585, 0), P.gold, "gloss"); b.add(T(rbox(2.9, 1.3, 0.3, 0.1), 0, -0.02, -0.3), P.boxDk, "paint");
    b.add(T(puff(2.9, 0.3, 1.02, 6, 14), 0, 0.62, 0), P.box, "car"); for (const x of [-1, 1]) { b.add(T(puff(0.62, 1.46, 1.12, 5, 14), x * 1.55, -0.02, 0), x < 0 ? "#1c9ed0" : "#f0901e", "car"); b.add(T(puff(0.1, 1.24, 0.94, 6, 8), x * 1.25, -0.02, 0.08), P.goldHi, "chrome"); }
    b.build(this.box); const sh = new THREE.Shape(), w = JW / 2, h = JH / 2, r = 0.4; sh.moveTo(-w + r, -h); sh.lineTo(w - r, -h); sh.absarc(w - r, -h + r, r, -Math.PI / 2, 0, false); sh.lineTo(w, h - r); sh.absarc(w - r, h - r, r, 0, Math.PI / 2, false); sh.lineTo(-w + r, h); sh.absarc(-w + r, h - r, r, Math.PI / 2, Math.PI, false); sh.lineTo(-w, -h + r); sh.absarc(-w + r, -h + r, r, Math.PI, Math.PI * 1.5, false);
    const back = mesh(rbox(2.6, 1.12, 0.1, 0.04), hotMat("#120c40"), false); back.position.set(0, -0.02, 0.3); const jr = mesh(new THREE.ShapeGeometry(sh, 16), this.jar, false); jr.position.set(0, -0.02, 0.37); this.box.add(back, jr);
    const gl = new THREE.Mesh(new THREE.PlaneGeometry(JW, JH), new THREE.MeshBasicMaterial({ map: shine(), transparent: true, depthWrite: false, toneMapped: false, fog: false, opacity: 0.62 })); gl.position.set(0, -0.02, 0.5); gl.layers.set(NOINK); gl.renderOrder = 6; gl.frustumCulled = false; this.box.add(gl);
    for (const s of [-1, 1]) { const m = new THREE.MeshBasicMaterial({ map: capIcon(s < 0 ? "eye" : "ear"), transparent: true, depthWrite: false, fog: false }), c = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.5), m); c.position.set(s * 1.55, 0.02, 0.575); c.layers.set(NOINK); c.renderOrder = 5; c.frustumCulled = false; this.box.add(c); this.caps.push(m); for (let i = 0; i < 3; i++) { const l = mesh(puff(0.3, 0.15, 0.1, 5, 8), hotMat("#ffffff"), false); l.position.set(s * (0.3 + i * 0.37), 0.63, 0.52); l.userData = { s, i }; this.box.add(l); this.lamps.push(l); } }
  }
  set(on: boolean, f: number) {
    this.g.visible = on; if (!on) return; const q = powerAt(f), k = q.k, dk = powerAt(Math.min(817, f + 1)).k - powerAt(Math.max(0, f - 1)).k, sl = Math.min(0.16, Math.abs(dk)); this.eye.set(f, q); this.ear.set(f, q);
    const u = this.jar.uniforms; u.uX.value = -0.58 * k; u.uSt.value = 1 + 2.2 * sl; u.uV.value = Math.min(1, sl * 9); u.uK.value = 0.12 + 0.88 * q.store; u.uT.value = 2 * Math.PI * ((f * 14) / 818);
    for (const m of this.lamps) { const { s, i } = m.userData as { s: number; i: number }, v = s < 0 ? q.eye : q.ear, l = smooth(v * 3.6 - i); (m.material as THREE.MeshBasicMaterial).color.set(s < 0 ? P.eyeNeon : P.earNeon).multiplyScalar(0.2 + 1.0 * l); m.scale.setScalar(1 + 0.08 * l); }
    this.caps.forEach((m, i) => { const v = i ? q.ear : q.eye; m.color.setScalar(0.3 + 0.85 * clamp01(v * 1.4)); });
  }
}
