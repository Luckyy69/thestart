// OWNER: agent b (interior / props). The GAG MACHINE builders of "Ghost Colours" (body.ts holds the contracts + the Body class):
//   WindowView   THE PUPIL WINDOW's OUTSIDE: one opaque round unlit panel just behind the glass: a warm gold sky, a soft low SUN disc + glow,
//                two layers of soft far hills with thin ink ridges; it eases to a big soft BLUE glow (blue), then plain WHITE (white), and
//                BLAZES warm-white in the flood. No hard edges inside (the iris frame hides the rim).
//   Shutter      THE EYELID SHUTTER: a pink roller blind (ribbed fabric whose pattern is anchored to its hem: it rolls, never slides), a
//                rounded rose hem bar, a row of big curled cartoon LASHES under the hem, a roller with spoked brass end caps that SPINS
//                with the travel, and a pull-ring on a cord that SWINGS after the snap.
//   Dial         a big round analogue DIAL (no numbers, no words): a plum housing drum, a brass bezel, a glowing colour face (ink ticks +
//                a hatched max zone), a glass glint, an ink needle on a brass hub, a soft colour halo behind it, a side crank whose black
//                grip sits EXACTLY on dialAt().knob.
//   YellowBox    THE "YELLOW!" LIGHT-BOX FACE: an unlit cream-grey face (a faint grey word) + the lit face (bright yellow, the word in bold
//                ink with a white rim) faded in on top, a warm halo behind the box.
//   PhoneScreen  THE PHONE SCREEN: a rounded-corner pure WHITE unlit card + the small dark DOT (true geometry: crisp at any push-in).
// Deterministic; frustumCulled = false; alpha / unlit cards on NOINK.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { Batch, flatMat, tmat, glowSprite, cylX, cylY, cylZ, torusZ, sph, boxG } from "./body_mat";
import { rbox } from "./body_kit";
import { GH_PAL } from "./story";

const INK = GH_PAL.ink;
const FONT = "'Arial Black', 'Inter Display', Inter, 'Liberation Sans', 'DejaVu Sans', sans-serif";
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
const hh = (a: number, b: number) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };
const noink = <T extends THREE.Object3D>(o: T) => { o.traverse((c) => c.layers.set(NOINK)); o.frustumCulled = false; return o; };

// ============================================================ THE PUPIL WINDOW's VIEW
export class WindowView {
  mesh: THREE.Mesh;
  private u = { uBlue: { value: 0 }, uWhite: { value: 0 }, uFlood: { value: 0 } };
  constructor(r: number) {
    const mat = flatMat(/* glsl */ `
      uniform float uBlue, uWhite, uFlood;
      float ridge(float d, float w) { return 1.0 - smoothstep(w * 0.5, w, abs(d)); }
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        // the warm gold sky (lighter at the horizon)
        vec3 c = mix(vec3(1.0, 0.9, 0.62), vec3(1.0, 0.66, 0.38), smoothstep(-0.35, 0.95, p.y));
        c += ((iFbm(p * vec2(1.6, 5.0) + 1.7) - 0.5) * 0.05) * vec3(1.0, 0.8, 0.6);
        // the low SUN: a soft glow + a clean disc
        vec2 sp = p - vec2(0.2, -0.1); float d = length(sp);
        c = mix(c, vec3(1.0, 0.95, 0.78), 0.6 * exp(-d * d * 7.0));
        c = mix(c, vec3(1.0, 0.99, 0.9), 1.0 - smoothstep(0.125, 0.14, d));
        // two soft far hills + thin ink ridges
        float h1 = -0.27 + 0.07 * sin(p.x * 3.1 + 0.7) + 0.035 * sin(p.x * 7.3 + 0.3);
        float h2 = -0.46 + 0.06 * sin(p.x * 2.3 + 2.1) + 0.03 * sin(p.x * 6.1 + 1.0);
        vec3 hA = mix(vec3(0.93, 0.62, 0.62), vec3(0.98, 0.76, 0.62), smoothstep(h1 - 0.25, h1, p.y));
        vec3 hB = mix(vec3(0.52, 0.62, 0.36), vec3(0.68, 0.74, 0.42), smoothstep(h2 - 0.3, h2, p.y));
        c = mix(c, hA, smoothstep(0.006, -0.006, p.y - h1));
        c = mix(c, hB, smoothstep(0.006, -0.006, p.y - h2));
        vec3 ink = vec3(0.32, 0.2, 0.26);
        c = mix(c, ink, 0.55 * ridge(p.y - h1, 0.012));
        c = mix(c, ink, 0.7 * ridge(p.y - h2, 0.014));
        // BLUE: a big soft glowing blue fills the view
        float rr = length(p - vec2(0.0, -0.05));
        vec3 blue = mix(vec3(0.55, 0.72, 1.0), vec3(0.16, 0.34, 1.0), smoothstep(0.0, 0.95, rr));
        c = mix(c, blue, uBlue);
        // WHITE ("look at the white"): plain white with the faintest warmth at the rim
        vec3 white = mix(vec3(1.0), vec3(1.0, 0.97, 0.92), smoothstep(0.6, 1.0, rr));
        c = mix(c, white, uWhite);
        // THE FLOOD (QA-B 7): the shutter snaps up and REVEALS a blazing low SUN high in the window (hidden behind the half-down blind until
        // 858): a golden sky, a white-hot disc with a gold corona + soft rays = the visible cause of the golden flood
        vec2 fp = p - vec2(0.0, 0.6); float fd = length(fp), fa = atan(fp.y, fp.x);
        vec3 fl = mix(vec3(1.0, 0.86, 0.5), vec3(1.0, 0.62, 0.26), smoothstep(-1.0, 1.0, p.y));
        fl += vec3(1.0, 0.75, 0.3) * (0.22 * (0.5 + 0.5 * sin(fa * 12.0))) * exp(-fd * 1.6) * smoothstep(0.24, 0.5, fd);
        fl = mix(fl, vec3(1.0, 0.93, 0.62), exp(-fd * fd * 2.2));
        fl = mix(fl, vec3(1.0, 0.99, 0.9), 1.0 - smoothstep(0.24, 0.27, fd));
        c = mix(c, fl, uFlood);
        gl_FragColor = vec4(s2l(c), 1.0);
        #include <colorspace_fragment>
      }`, this.u);
    this.mesh = noink(new THREE.Mesh(new THREE.CircleGeometry(r, 96), mat));
    this.mesh.renderOrder = -0.5;
  }
  set(blue: number, white: number, flood: number) { this.u.uBlue.value = blue; this.u.uWhite.value = white; this.u.uFlood.value = flood; }
}

// ============================================================ THE EYELID SHUTTER (roller blind + lashes)
const BLIND_P = 0.36;   // metres per fabric pattern repeat
const blindTex = () => ctex("gh_blind", 512, 512, (g) => {
  g.fillStyle = GH_PAL.lid; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) {      // soft horizontal ribs (4 per repeat)
    const y = i * 128;
    const gr = g.createLinearGradient(0, y, 0, y + 128);
    gr.addColorStop(0, "rgba(255,240,230,0.35)"); gr.addColorStop(0.55, "rgba(255,255,255,0)"); gr.addColorStop(0.92, "rgba(150,70,70,0.22)"); gr.addColorStop(1, "rgba(120,50,60,0.4)");
    g.fillStyle = gr; g.fillRect(0, y, 512, 128);
  }
  for (let i = 0; i < 1400; i++) { g.fillStyle = hh(i, 3) > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(140,60,60,0.05)"; g.fillRect(hh(i, 1) * 512, hh(i, 2) * 512, 3 + hh(i, 4) * 10, 2); }
});
const LASH_PX = { w: 2048, h: 256 };
const lashTex = () => clampT(ctex("gh_lashes", LASH_PX.w, LASH_PX.h, (g) => {
  const n = 13;
  g.lineCap = "round"; g.lineJoin = "round";
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, x = 70 + u * (LASH_PX.w - 140), s = (u - 0.5) * 2;            // -1 .. 1 across
    const len = 190 - Math.abs(s) * 40, curl = Math.sign(s || 1) * (40 + Math.abs(s) * 70);
    // a tapered curled lash: a filled crescent from the hem down, flicking outward at the tip
    const x0 = x, y0 = 0, x1 = x + curl * 0.35, y1 = len * 0.62, x2 = x + curl, y2 = len * 0.72 - 12;
    g.beginPath(); g.moveTo(x0 - 16, y0); g.quadraticCurveTo(x1 - 14, y1 + 6, x2, y2);
    g.quadraticCurveTo(x1 + 12, y1 - 12, x0 + 16, y0); g.closePath(); g.fillStyle = INK; g.fill();
    g.beginPath(); g.arc(x2, y2, 7, 0, Math.PI * 2); g.fill();
  }
}));
export class Shutter {
  root = new THREE.Group();
  private blind: THREE.Mesh; private tex: THREE.Texture; private hem = new THREE.Group(); private roller = new THREE.Group(); private ring = new THREE.Group();
  readonly top: number; readonly w: number;
  /** C = the window centre (world), r = its radius, z = the blind's plane (world) */
  constructor(C: [number, number, number], r: number, z: number) {
    this.w = 2 * r + 0.36; this.top = C[1] + r + 0.24;
    this.tex = blindTex().clone(); this.tex.wrapS = this.tex.wrapT = THREE.RepeatWrapping; this.tex.repeat.set(3, 1); this.tex.needsUpdate = true;
    this.blind = new THREE.Mesh(new THREE.PlaneGeometry(this.w, 1).translate(0, 0.5, 0), tmat(this.tex, "matte", 0.18));
    this.blind.position.set(C[0], 0, z); this.blind.castShadow = true; this.blind.receiveShadow = true; this.root.add(this.blind);
    // the hem bar + its piping + the lashes (all ride with the hem)
    const B = new Batch(0.2);
    B.add(rbox(this.w + 0.04, 0.075, 0.06, 0.03), "#d87c84", "paint");
    B.add(boxG(this.w + 0.02, 0.012, 0.004, 0, 0.012, 0.031), "#fff0e0", "paint");
    for (const s of [-1, 1]) B.add(sph(0.032, s * (this.w / 2 + 0.03), 0, 0, 1, 1, 1, 14), "#c8a050", "brass");
    B.build(this.hem);
    const lash = new THREE.Mesh(new THREE.PlaneGeometry(this.w - 0.06, (this.w - 0.06) * LASH_PX.h / LASH_PX.w), new THREE.MeshBasicMaterial({ map: lashTex(), transparent: true, alphaTest: 0.35, depthWrite: true, side: THREE.DoubleSide }));
    lash.position.set(0, -((this.w - 0.06) * LASH_PX.h / LASH_PX.w) / 2 - 0.02, 0.012); this.hem.add(noink(lash));
    // the pull-ring on its cord (a pendulum at the hem centre)
    const R = new Batch(0.2);
    R.add(cylY(0.004, 0.13, 0, -0.065, 0), "#5a3a2a", "matte");
    R.add(torusZ(0.032, 0.009, 0, -0.16, 0, 28, 10), "#c8a050", "brass");
    R.build(this.ring); this.ring.position.set(0, -0.03, 0.045); this.hem.add(this.ring);
    this.hem.position.set(C[0], 0, z + 0.03); this.root.add(this.hem);
    // the roller (rolled fabric + spoked brass end caps): it spins with the travel
    const Rl = new Batch(0.2);
    Rl.add(cylX(0.075, this.w, 0, 0, 0, 28), GH_PAL.lid, "matte");
    Rl.add(boxG(this.w + 0.002, 0.008, 0.02, 0, 0.07, 0), "#d88a86", "matte");   // the fabric's seam line (shows the spin)
    for (const s of [-1, 1]) {
      Rl.add(cylX(0.085, 0.025, s * (this.w / 2 + 0.012), 0, 0, 28), "#c8a050", "brass");
      Rl.add(boxG(0.03, 0.15, 0.022, s * (this.w / 2 + 0.02), 0, 0), "#8a6a2a", "brass");
      Rl.add(boxG(0.03, 0.022, 0.15, s * (this.w / 2 + 0.02), 0, 0), "#8a6a2a", "brass");
    }
    Rl.build(this.roller); this.roller.position.set(C[0], this.top, z + 0.01); this.root.add(this.roller);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** y = the blind's bottom edge (world), swing = the pull-ring angle (rad) */
  set(y: number, swing: number) {
    const h = Math.max(0.02, this.top - y);
    this.blind.scale.set(1, h, 1); this.blind.position.y = y;
    this.tex.repeat.y = h / BLIND_P; this.tex.offset.y = 0;          // the pattern is anchored to the hem
    this.hem.position.y = y; this.ring.rotation.z = swing;
    this.roller.rotation.x = -(y - this.top) / 0.075;
  }
}

// ============================================================ THE DIALS
const DIAL_A = 2.2;
const dialFaceTex = () => clampT(ctex("gh_dialface", 1024, 1024, (g) => {
  const c = 512, R = 500;
  const gr = g.createRadialGradient(c, c - 80, 40, c, c, R);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.75, "#f2f2f2"); gr.addColorStop(1, "#c8c8c8");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  const pt = (a: number, rr: number): [number, number] => [c + Math.sin(a) * rr, c - Math.cos(a) * rr];
  // the hatched MAX zone (darker band)
  g.save(); g.beginPath(); g.arc(c, c, 410, -Math.PI / 2 + 1.35, -Math.PI / 2 + DIAL_A); g.arc(c, c, 330, -Math.PI / 2 + DIAL_A, -Math.PI / 2 + 1.35, true); g.closePath();
  g.fillStyle = "rgba(40,20,40,0.28)"; g.fill(); g.clip(); g.strokeStyle = "rgba(40,20,40,0.35)"; g.lineWidth = 14;
  for (let i = -20; i < 40; i++) { g.beginPath(); g.moveTo(i * 40, 0); g.lineTo(i * 40 + 1024, 1024); g.stroke(); }
  g.restore();
  // the scale arc + ticks
  g.strokeStyle = INK; g.lineCap = "round";
  g.lineWidth = 16; g.beginPath(); g.arc(c, c, 420, -Math.PI / 2 - DIAL_A, -Math.PI / 2 + DIAL_A); g.stroke();
  for (let i = 0; i <= 20; i++) {
    const a = -DIAL_A + (2 * DIAL_A * i) / 20, major = i % 4 === 0;
    const [x0, y0] = pt(a, 420), [x1, y1] = pt(a, major ? 300 : 360);
    g.lineWidth = major ? 26 : 13; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  }
  g.lineWidth = 10; g.beginPath(); g.arc(c, c, 130, 0, Math.PI * 2); g.globalAlpha = 0.35; g.stroke(); g.globalAlpha = 1;
}));
const glintTex = () => clampT(ctex("gh_dialglint", 256, 256, (g) => {
  g.beginPath(); g.arc(128, 128, 112, Math.PI * 1.08, Math.PI * 1.62); g.arc(128, 150, 96, Math.PI * 1.6, Math.PI * 1.1, true); g.closePath();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.fill();
  g.beginPath(); g.arc(190, 70, 9, 0, Math.PI * 2); g.fill();
}));
const _dark = new THREE.Color("#4a4250"), _c = new THREE.Color();
export class Dial {
  root = new THREE.Group();
  private face: THREE.MeshBasicMaterial; private needle = new THREE.Group(); private halo: THREE.Sprite; private col: THREE.Color;
  /** C = the face centre (world), d = the diameter, knob = the crank grip (world), col = the lit colour */
  constructor(C: [number, number, number], d: number, knob: [number, number, number], col: string, tilt = -0.2) {
    const r = d / 2; this.col = new THREE.Color(col);
    const g = new THREE.Group(); g.position.set(...C); g.rotation.x = tilt; this.root.add(g);
    const B = new Batch(0.22);
    B.add(cylZ(r * 1.17, 0.1, 0, 0, -0.05, 40), "#5a3a62", "paint");                  // the housing drum
    B.add(torusZ(r * 1.05, r * 0.14, 0, 0, 0.004, 48, 12), "#d8aa48", "brass");       // the bezel
    B.add(cylZ(r * 0.12, 0.016, 0, 0, 0.018, 20), "#d8aa48", "brass");                // the hub cap
    B.build(g);
    this.face = new THREE.MeshBasicMaterial({ map: dialFaceTex(), color: _dark.clone() });
    const face = new THREE.Mesh(new THREE.CircleGeometry(r * 0.99, 64), this.face); face.position.z = 0.001; g.add(noink(face));
    const glint = new THREE.Mesh(new THREE.PlaneGeometry(d * 0.92, d * 0.92), new THREE.MeshBasicMaterial({ map: glintTex(), transparent: true, opacity: 0.32, depthWrite: false, blending: THREE.AdditiveBlending }));
    glint.position.z = 0.03; glint.renderOrder = 5; g.add(noink(glint));
    // the needle (ink, a counterweight tail) on the hub
    const sh = new THREE.Shape(); const L = r * 0.8, w = r * 0.075;
    sh.moveTo(-w, -r * 0.22); sh.lineTo(w, -r * 0.22); sh.lineTo(w * 0.25, L); sh.lineTo(-w * 0.25, L); sh.closePath();
    const N = new Batch(0.1);
    N.add(new THREE.ExtrudeGeometry(sh, { depth: 0.005, bevelEnabled: false }), INK, "paint");
    N.add(cylZ(r * 0.11, 0.008, 0, -r * 0.22, 0.0025, 18), INK, "paint");
    N.build(this.needle, false); this.needle.position.z = 0.008; g.add(this.needle);
    this.halo = glowSprite("gh_dialhalo_" + col, "rgba(255,255,255,0.9)", col); this.halo.position.set(0, 0, -0.06); this.halo.scale.setScalar(d * 2.1);
    (this.halo.material as THREE.SpriteMaterial).opacity = 0; g.add(this.halo);
    // the side crank (untilted, in world terms): an arm from the housing to the black grip ON knob
    const K = new Batch(0.2), kl = new THREE.Vector3(knob[0] - C[0], knob[1] - C[1], knob[2] - C[2]);
    const base = new THREE.Vector3(r * 0.95, -r * 0.2, -0.03);
    const arm = new THREE.Vector3().subVectors(kl, base);
    const armG = new THREE.CylinderGeometry(0.011, 0.011, arm.length(), 10);
    armG.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), arm.clone().normalize()));
    armG.translate((kl.x + base.x) / 2, (kl.y + base.y) / 2, (kl.z + base.z) / 2);
    K.add(armG, "#b8b8c0", "chrome");
    K.add(sph(0.02, base.x, base.y, base.z, 1, 1, 1, 12), "#d8aa48", "brass");
    K.add(cylZ(0.022, 0.05, kl.x, kl.y, kl.z, 18), "#2a2430", "rubber");
    K.add(sph(0.022, kl.x, kl.y, kl.z + 0.025, 1, 1, 0.6, 14), "#2a2430", "rubber");
    const kg = new THREE.Group(); kg.position.set(...C); K.build(kg); this.root.add(kg);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** lit 0..1, needle (rad from straight up, + = clockwise), boost (0..1 extra overdrive glow) */
  set(lit: number, needle: number, boost = 0) {
    _c.copy(_dark).lerp(this.col, lit).multiplyScalar(1 + 0.35 * boost);
    this.face.color.copy(_c);
    this.needle.rotation.z = -needle;
    (this.halo.material as THREE.SpriteMaterial).opacity = 0.55 * lit + 0.35 * boost;
    this.halo.visible = lit > 0.002 || boost > 0.002;
  }
}

// ============================================================ THE "YELLOW!" LIGHT-BOX FACE
const YB_PX = { w: 1536, h: 512 };
const yellowTex = (lit: boolean, word = true) => clampT(ctex(`gh_yellow_${lit ? 1 : 0}${word ? "" : "_blank"}`, YB_PX.w, YB_PX.h, (g) => {
  const W = YB_PX.w, H = YB_PX.h;
  if (lit) {
    const gr = g.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, W * 0.6);
    gr.addColorStop(0, "#fffbd0"); gr.addColorStop(0.45, "#fff060"); gr.addColorStop(1, "#ffd21a");
    g.fillStyle = gr;
  } else {
    // (QA-A 10) UNLIT: a pale cream-grey frosted panel with the word just legible in faint grey (the 829 slam lights a sign we already saw)
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#e2dace"); gr.addColorStop(1, "#c4bcb0");
    g.fillStyle = gr;
  }
  g.fillRect(0, 0, W, H);
  g.lineWidth = 22; g.strokeStyle = lit ? "#c89010" : "#8a8078"; g.strokeRect(11, 11, W - 22, H - 22);
  if (!lit) { g.fillStyle = "rgba(255,255,255,0.22)"; g.beginPath(); g.moveTo(60, 40); g.lineTo(420, 40); g.lineTo(250, H - 40); g.lineTo(-110, H - 40); g.fill(); }
  g.font = `900 400px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic";
  const m = g.measureText("YELLOW!"), tw = m.width, sx = Math.min(1, (W - 150) / tw);
  const capH = m.actualBoundingBoxAscent, y = H / 2 + capH / 2;
  g.save(); g.translate(W / 2, y); g.scale(sx, 1); g.lineJoin = "round";
  if (lit) {
    g.lineWidth = 46; g.strokeStyle = "#ffffff"; g.strokeText("YELLOW!", 0, 0);
    g.lineWidth = 16; g.strokeStyle = INK; g.strokeText("YELLOW!", 0, 0);
    g.fillStyle = INK; g.fillText("YELLOW!", 0, 0);
  } else if (word) {
    g.fillStyle = "rgba(96,86,92,0.3)"; g.fillText("YELLOW!", 0, 0);
  }
  g.restore();
}));
export class YellowBox {
  root = new THREE.Group();
  private lit: THREE.MeshBasicMaterial; private halo: THREE.Sprite; private blank: THREE.Mesh;
  constructor(C: [number, number, number], w: number, h: number) {
    this.root.position.set(...C);
    const off = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(yellowTex(false), "matte", 0.25)); this.root.add(off);
    // the blank frosted panel (no word) laid over the unlit face while the word is hidden (shot 3 before the C3win glide)
    this.blank = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(yellowTex(false, false), "matte", 0.25)); this.blank.position.z = 0.0015; this.root.add(this.blank);
    this.lit = new THREE.MeshBasicMaterial({ map: yellowTex(true), transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    const on = new THREE.Mesh(new THREE.PlaneGeometry(w, h), this.lit); on.position.z = 0.003; on.renderOrder = 3; this.root.add(noink(on));
    this.halo = glowSprite("gh_yellowhalo", "rgba(255,250,200,0.95)", "rgba(255,214,40,0.55)"); this.halo.position.set(0, 0, -0.08); this.halo.scale.set(w * 1.9, h * 3.2, 1);
    (this.halo.material as THREE.SpriteMaterial).opacity = 0; this.root.add(this.halo);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** on 0..1.1 (the slam overshoots a touch brighter, then holds) */
  set(on: number, word = 1) {
    this.blank.visible = word < 0.999;
    const bm = this.blank.material as THREE.Material & { opacity: number }; bm.transparent = true; bm.opacity = 1 - word;
    const k = Math.min(1, Math.max(0, on)), over = Math.max(0, on - 1);
    this.lit.opacity = k; this.lit.color.setScalar(1 + over * 1.5);
    (this.halo.material as THREE.SpriteMaterial).opacity = 0.7 * k + over * 2; this.halo.visible = k > 0.002;
  }
}

// ============================================================ THE PHONE SCREEN
export class PhoneScreen {
  root = new THREE.Group();
  constructor(C: [number, number, number], w: number, h: number, dotD = 0.0036) {
    const r = Math.min(w, h) * 0.1, s = new THREE.Shape();
    s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r);
    s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
    s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
    // (QA-B 21) PURE WHITE on screen: the post chain (NEUTRAL tone map + the warm grade) turned #ffffff into a cream (245, 243, 231); the
    // screen is pre-compensated (a touch cooler + brighter in linear light), kept at luminance ~1.02 so the bloom threshold (1.0) never fires
    const scrM = new THREE.MeshBasicMaterial({ color: GH_PAL.screen, toneMapped: false, fog: false });
    scrM.color.setRGB(1.0, 1.015, 1.16);
    const scr = new THREE.Mesh(new THREE.ShapeGeometry(s, 16), scrM);
    // (QA-B 2) the DOT never loses a depth / sort fight (it vanished at 936-937 under the C5screen drift): 2 mm proud of the screen + a
    // polygon offset, drawn after the screen + the wall wash
    const dot = new THREE.Mesh(new THREE.CircleGeometry(dotD / 2, 64), new THREE.MeshBasicMaterial({ color: GH_PAL.dot, toneMapped: false, fog: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -8 }));
    dot.position.z = 0.002; dot.renderOrder = 20;
    this.root.add(scr, dot); this.root.position.set(...C); noink(this.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
}
