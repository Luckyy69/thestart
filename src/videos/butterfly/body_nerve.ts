// OWNER: agent b (interior). THE SECOND BRAIN machines (LOCAL to NERVE: every builder's root is added to the NERVE place group):
//   VagusCable  THE VAGUS CABLE along story cablePt(u): a glowing cyan core (a pulse shader: slow idle pulses, a fast flood of pulses
//               running UP while nerveAt.flood), three dark-teal braided strands twisting round it, pale myelin "bead" collars, plugged
//               into a glowing JUNCTION TOWER at its foot (vent slits, fins, a lightning-bolt sticker: no words) and into a socket
//               collar under the brain.
//   BrainBuilding  THE BRAIN BUILDING: a big friendly pink cartoon brain (squiggly gyri painted + a real fissure groove + bumps), a lit
//               round WINDOW at BRAINWIN_L (a recessed warm interior + a cream frame ring: the officer leans out of it), a tiny
//               balcony ledge, a little antenna with a red ball.
//   Counter     THE MESSAGE COUNTER: a stadium scoreboard on a pole: an UP arrow + countAt.up (warm yellow odometer digits), a DOWN
//               arrow + countAt.down (grey); the digits roll (an eased odometer: the fast units blur like a spinning drum, never a
//               strobe); a Dyn redrawn only when the shown value changes; ends 80 / 20.
import * as THREE from "three";
import { FPS, V3, VAGUS_BASE, VAGUS_TOP, BRAIN_L, BRAIN_W, BRAIN_H, BRAINWIN_L, COUNTER_L, cablePt, nerveAt, smooth, clamp01, BF_PAL, downRoll } from "./story";
import { Batch, tmat, cylY, cylZ, sph, boxG, flatMat, srgb } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { Dyn } from "./props_tex";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { drawCounter, CNTW, CNTH, COUNTERFACE, INK, clampT } from "./body_art";

const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const GLOW = 0.3;

// ===================================================================== THE VAGUS CABLE + THE JUNCTION TOWER
export class VagusCable {
  root = new THREE.Group();
  private core: THREE.ShaderMaterial; private vents: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, N = 48;
    const curve = new THREE.CatmullRomCurve3(Array.from({ length: N + 1 }, (_, k) => v(...cablePt(k / N))));
    this.core = flatMat(/* glsl */ `
      uniform float uT; uniform float uFlood; uniform vec3 cA; uniform vec3 cB; uniform vec3 cHi;
      void main() {
        float s = vUv.x;
        float rim = abs(vUv.y - 0.5) * 2.0;
        vec3 base = mix(cA, cB, 0.5 + 0.5 * sin(s * 40.0 - uT * 2.0));
        float idle = smoothstep(0.82, 1.0, fract(s * 4.0 - uT * 0.7));
        float fl = smoothstep(0.72, 1.0, fract(s * 9.0 - uT * 3.6)) * uFlood;
        vec3 c = s2l(base) * 0.75 + s2l(cHi) * (idle * 0.35 + fl * 0.8);
        gl_FragColor = vec4(min(c, vec3(1.2)), 1.0);
        #include <colorspace_fragment>
      }`, { uT: { value: 0 }, uFlood: { value: 0 }, cA: { value: srgb("#1aa8d8") }, cB: { value: srgb("#3ae0ff") }, cHi: { value: srgb(BF_PAL.nerveHi) } });
    const core = new THREE.Mesh(new THREE.TubeGeometry(curve, 120, 0.062, 14), this.core); core.layers.set(NOINK); core.frustumCulled = false; R.add(core);
    // the braided strands + the myelin bead collars
    const B = new Batch(GLOW), L = curve.getLength(), turns = 2.4 * L, X = v(1, 0, 0);
    for (let s = 0; s < 3; s++) {
      const pts: THREE.Vector3[] = [];
      for (let k = 0; k <= 160; k++) {
        const u = k / 160, c = curve.getPointAt(u), d = curve.getTangentAt(u), a = new THREE.Vector3().crossVectors(d, X).normalize(), b = new THREE.Vector3().crossVectors(d, a);
        const ph = TAU * (s / 3 + turns * u);
        pts.push(c.add(a.multiplyScalar(0.068 * Math.cos(ph))).add(b.multiplyScalar(0.068 * Math.sin(ph))));
      }
      B.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 240, 0.026, 8), "#15607e", "gloss");
    }
    const nb = Math.floor(L / 0.42);
    for (let k = 1; k < nb; k++) {
      const u = k / nb, c = curve.getPointAt(u), d = curve.getTangentAt(u);
      const t = new THREE.TorusGeometry(0.098, 0.03, 10, 24); t.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(v(0, 0, 1), d)); t.translate(c.x, c.y, c.z);
      B.add(t, "#bff4ff", "gloss");
    }
    // the socket collar under the brain
    const top = v(...VAGUS_TOP);
    B.add(cylY(0.15, 0.16, top.x, top.y - 0.02, top.z, 24, 0.12), "#2a3a6a", "gloss");
    B.add(new THREE.TorusGeometry(0.15, 0.025, 8, 24).rotateX(Math.PI / 2).translate(top.x, top.y - 0.1, top.z), "#e2b04a", "brass");
    // ---- THE JUNCTION TOWER at the cable's foot ----
    const [bx, by, bz] = VAGUS_BASE, W = 0.6, H = by - 0.08;
    B.add(rbox(W, H, W, 0.05).translate(bx, H / 2, bz), "#1c2c52", "gloss");
    B.add(rbox(W + 0.06, 0.06, W + 0.06, 0.02).translate(bx, 0.03, bz), "#121c38", "gloss");
    B.add(rbox(W + 0.04, 0.05, W + 0.04, 0.02).translate(bx, H + 0.01, bz), "#2a3a6a", "gloss");
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) B.add(boxG(0.04, H * 0.62, 0.05, bx + s * (W / 2 + 0.02), H * 0.45, bz - 0.18 + k * 0.12), "#2a3a6a", "gloss");
    B.add(cylY(0.13, 0.1, bx, H + 0.08, bz, 24, 0.16), "#2a3a6a", "gloss");
    B.add(new THREE.TorusGeometry(0.12, 0.025, 8, 24).rotateX(Math.PI / 2).translate(bx, H + 0.13, bz), "#e2b04a", "brass");
    for (const s of [-1, 1]) B.add(sph(0.04, bx + s * 0.22, H + 0.06, bz + 0.22, 1, 1, 1, 10), "#ffcc1e", "gloss");
    B.build(R);
    // the glowing vent slits on the front (5 mm off the face) + the bolt sticker
    this.vents = new THREE.MeshBasicMaterial({ color: "#3ae0ff", toneMapped: false, fog: false });
    for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.05, H * 0.5), this.vents); m.position.set(bx - 0.18 + k * 0.12, H * 0.42, bz + W / 2 + 0.005); m.layers.set(NOINK); R.add(m); }
    const bolt = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.18), tmat(boltTex(), "gloss", 0.45, { alphaTest: 0.5 })); bolt.position.set(bx, H * 0.84, bz + W / 2 + 0.006); R.add(bolt);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const N = nerveAt(id, t);
    this.core.uniforms.uT.value = t; this.core.uniforms.uFlood.value = N.flood;
    const k = 0.75 + 0.25 * Math.sin(t * 3.0) + 0.3 * N.flood;
    this.vents.color.set("#3ae0ff").multiplyScalar(Math.min(1.15, 0.6 * k));
  }
}
const boltTex = () => clampT(ctex("bfb_bolt", 256, 232, (g) => {
  g.clearRect(0, 0, 256, 232);
  g.beginPath(); g.moveTo(128, 8); g.lineTo(250, 222); g.lineTo(6, 222); g.closePath(); g.fillStyle = INK; g.fill();
  g.beginPath(); g.moveTo(128, 30); g.lineTo(230, 210); g.lineTo(26, 210); g.closePath(); g.fillStyle = "#ffcc1e"; g.fill();
  g.beginPath(); g.moveTo(140, 70); g.lineTo(100, 150); g.lineTo(130, 150); g.lineTo(112, 200); g.lineTo(160, 124); g.lineTo(130, 124); g.lineTo(148, 70); g.closePath(); g.fillStyle = INK; g.fill();
}));

// ===================================================================== THE BRAIN BUILDING
/** the brain's semi-axes (local) + the window (relative to BRAIN_L) */
const AX: V3 = [BRAIN_W / 2, BRAIN_H / 2, 0.75];
const WIN: V3 = [BRAINWIN_L[0] - BRAIN_L[0], BRAINWIN_L[1] - BRAIN_L[1], 0];
export const WIN_R = 0.3, WIN_Z = 0.56;
const brainTex = () => ctex("bfb_brain", 2048, 1024, (g, rnd) => {
  const W = 2048, H = 1024;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#ffb4cc"); bg.addColorStop(0.55, "#ff9ab8"); bg.addColorStop(1, "#f07ea2"); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  // meandering gyri lines (seeded random walks with smooth turns), a dark groove + a pale highlight beside it
  const walks: [number, number][][] = [];
  for (let n = 0; n < 120; n++) {
    let x = rnd() * W, y = 60 + rnd() * (H - 120), a = rnd() * TAU, da = 0;
    const P: [number, number][] = [[x, y]];
    const len = 18 + Math.floor(rnd() * 26);
    for (let k = 0; k < len; k++) { da = da * 0.6 + (rnd() - 0.5) * 1.3; a += da; x += Math.cos(a) * 16; y += Math.sin(a) * 16 * 0.8; y = Math.max(30, Math.min(H - 30, y)); P.push([x, y]); }
    walks.push(P);
  }
  const stroke = (P: [number, number][], w: number, col: string, dx = 0, dy = 0) => {
    for (const ox of [-W, 0, W]) { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x + ox + dx, y + dy) : g.moveTo(x + ox + dx, y + dy))); g.strokeStyle = col; g.lineWidth = w; g.lineCap = "round"; g.lineJoin = "round"; g.stroke(); }
  };
  for (const P of walks) stroke(P, 16, "rgba(255,226,236,0.55)", -5, -6);
  for (const P of walks) stroke(P, 11, "#c8507a");
  // the longitudinal fissure over the top (front u .25 + back u .75)
  for (const u of [0.25, 0.75]) { g.strokeStyle = "#a83a62"; g.lineWidth = 20; g.beginPath(); g.moveTo(u * W, 0); g.bezierCurveTo(u * W + 14, H * 0.2, u * W - 14, H * 0.38, u * W, H * 0.5); g.stroke(); }
});
export class BrainBuilding {
  root = new THREE.Group();
  constructor() {
    const R = this.root, [cx, cy, cz] = BRAIN_L;
    const geo = new THREE.SphereGeometry(1, 128, 80), P = geo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < P.count; i++) {
      const nx = P.getX(i), ny = P.getY(i), nz = P.getZ(i);
      // soft lobes + bumps, the fissure groove over the top, a flatter underside
      let d = 1 + 0.025 * Math.sin(nx * 9 + ny * 4) * Math.sin(nz * 8 - ny * 5) + 0.02 * Math.sin(nx * 17 + nz * 13);
      d -= 0.07 * Math.exp(-(nx * nx) / 0.0025) * smooth((ny + 0.1) / 0.5);
      let x = nx * d * AX[0], y = ny * d * AX[1] * (ny < 0 ? 0.88 : 1), z = nz * d * AX[2];
      // the window: a flat recess (the lit interior disc covers it)
      if (z > 0 && Math.hypot(x - WIN[0], y - WIN[1]) < WIN_R + 0.02) z = Math.min(z, WIN_Z);
      P.setXYZ(i, x, y, z);
    }
    geo.computeVertexNormals();
    const brain = new THREE.Mesh(geo, tmat(brainTex(), "gloss", 0.42)); brain.position.set(cx, cy, cz); brain.castShadow = brain.receiveShadow = true; R.add(brain);
    // the window: a warm lit interior disc (1 cm in front of the recess), a cream frame ring, a tiny balcony ledge
    const g = new THREE.Group(); g.position.set(cx, cy, cz); R.add(g);
    const inner = new THREE.Mesh(new THREE.CircleGeometry(WIN_R + 0.01, 40), new THREE.MeshBasicMaterial({ map: windowTex(), toneMapped: false, fog: false }));
    inner.position.set(WIN[0], WIN[1], WIN_Z + 0.01); g.add(inner);
    const B = new Batch(GLOW + 0.1);
    B.add(new THREE.TorusGeometry(WIN_R + 0.02, 0.045, 12, 40).translate(WIN[0], WIN[1], WIN_Z + 0.04), "#fff0d8", "gloss");
    const ledgeY = WIN[1] - WIN_R - 0.06;
    B.add(new THREE.CylinderGeometry(0.34, 0.3, 0.05, 32, 1, false, -Math.PI / 2, Math.PI).translate(WIN[0], ledgeY, WIN_Z + 0.02), "#e8d0b8", "gloss");
    // the antenna (tilted a little), a red ball on top
    const top = v(cx - 0.35, cy + AX[1] * 0.93, cz + 0.05).sub(v(cx, cy, cz));
    B.add(new THREE.CylinderGeometry(0.012, 0.02, 0.5, 8).translate(0, 0.25, 0).rotateZ(0.2).translate(top.x, top.y, top.z), "#cfd4de", "chrome");
    B.add(sph(0.05, top.x - 0.5 * Math.sin(0.2), top.y + 0.5 * Math.cos(0.2), top.z, 1, 1, 1, 14), "#ef2a2a", "gloss");
    B.build(g);
    // QA-B B#8: a night-sky HAZE VEIL in front of the brain (+ the officer's window): the brain stays lost in the haze through shot 9
    // (no early reveal above the label) and comes out of it during the rise (606-630, seamless at 616)
    const vt = ctex("bfb_brainveil", 64, 256, (vg) => {
      const gr = vg.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.7, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      vg.fillStyle = gr; vg.fillRect(0, 0, 64, 256);
      const sx = vg.createLinearGradient(0, 0, 64, 0); sx.addColorStop(0, "rgba(0,0,0,1)"); sx.addColorStop(0.12, "rgba(0,0,0,0)"); sx.addColorStop(0.88, "rgba(0,0,0,0)"); sx.addColorStop(1, "rgba(0,0,0,1)");
      vg.globalCompositeOperation = "destination-out"; vg.fillStyle = sx; vg.fillRect(0, 0, 64, 256);
    });
    this.veilM = new THREE.MeshBasicMaterial({ map: vt, color: new THREE.Color("#0d0a1d"), transparent: true, depthWrite: false, toneMapped: false, fog: false });
    const veil = new THREE.Mesh(new THREE.PlaneGeometry(3.6, 2.9), this.veilM); veil.position.set(cx, cy - 0.45, cz + 1.45); veil.renderOrder = 6; R.add(veil);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private veilM: THREE.MeshBasicMaterial;
  update(f = 0) { const k = 1 - smooth((f - 600) / 18); this.veilM.opacity = k; this.veilM.visible = k > 0.003; }
}
const windowTex = () => clampT(ctex("bfb_brainwin", 256, 256, (g) => {
  const rg = g.createRadialGradient(128, 110, 10, 128, 128, 140); rg.addColorStop(0, "#fff0c8"); rg.addColorStop(0.6, "#ffcf88"); rg.addColorStop(1, "#e8955a");
  g.fillStyle = rg; g.fillRect(0, 0, 256, 256);
  // a hint of the HQ inside: the monitor's cool rectangle + a lamp
  g.fillStyle = "rgba(90,120,200,0.45)"; g.fillRect(40, 70, 70, 46); g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(190, 64, 14, 0, TAU); g.fill();
}));

// ===================================================================== THE COUNTER
/** the counter's face centre (local to NERVE): moved right of COUNTER_L so the chat bubbles beside the cable never pass over it */
// QA-B B#7/#10: +0.3 m right (never cut by the frame's left edge in the glide to the brain) + 0.3 m nearer the lens (bigger digits)
export const COUNTER_C: V3 = [COUNTER_L[0] + 0.53, COUNTER_L[1], COUNTER_L[2] + 0.3];
const CBOX = { w: COUNTERFACE.w + 0.12, h: COUNTERFACE.h + 0.12, d: 0.16 };
export const COUNTER_FACE_Z = COUNTER_C[2] + 0.006;
/** the continuous counts shown (the odometer value) + their speeds; they land exactly on story countAt (80 / 20) */
export const countRoll = (f: number) => {
  const U = (x: number) => 80 * smooth((x - 628) / 72), D = downRoll;
  return { up: U(f), down: D(f), su: Math.abs(U(f + 0.5) - U(f - 0.5)), sd: Math.abs(D(f + 0.5) - D(f - 0.5)) };
};
export const COUNTER_S = 0.88;
export class Counter {
  root = new THREE.Group();
  private dyn = new Dyn(CNTW, CNTH);
  private faceM!: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, [x, y, z] = COUNTER_C, B = new Batch(GLOW);
    B.add(rbox(CBOX.w, CBOX.h, CBOX.d, 0.07).translate(x, y, z - CBOX.d / 2 - 0.002), "#3a3e5a", "gloss");
    B.add(rbox(CBOX.w + 0.06, 0.08, CBOX.d + 0.04, 0.03).translate(x, y + CBOX.h / 2 + 0.03, z - CBOX.d / 2), "#ffcc1e", "gloss");
    const py0 = y - CBOX.h / 2, pz = z - CBOX.d - 0.06;
    B.add(cylY(0.07, py0 + 0.05, x, (py0 + 0.05) / 2, pz, 16), "#5a5e7a", "gloss");
    B.add(cylY(0.2, 0.08, x, 0.04, pz, 20), "#2a2e48", "gloss");
    B.add(boxG(0.5, 0.06, 0.06, x, py0 + 0.02, pz + 0.04), "#5a5e7a", "gloss");
    for (const s of [-1, 1]) B.add(cylZ(0.04, 0.05, x + s * (CBOX.w / 2 - 0.1), y + CBOX.h / 2 + 0.09, z - 0.06, 12), "#ffe6a8", "gloss");
    B.build(R);
    this.dyn.set("init", (g) => drawCounter(g, 0, 0, 0, 0));
    this.faceM = new THREE.MeshBasicMaterial({ map: this.dyn.tex, color: new THREE.Color(0.96, 0.96, 0.96), fog: false });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(COUNTERFACE.w, COUNTERFACE.h), this.faceM);
    face.position.set(x, y, COUNTER_FACE_Z); face.layers.set(NOINK); R.add(face);
    // cam pass: 0.85 scale about the face centre (it sits in the left column above the SECOND BRAIN sign; COUNTER_AT unchanged)
    this.place(COUNTER_S);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** scale about the face centre */
  private place(k: number) { const [x, y] = COUNTER_C, R = this.root; R.scale.setScalar(Math.max(1e-4, k)); R.position.set(x * (1 - k), y * (1 - k), COUNTER_FACE_Z * (1 - k)); R.visible = k > 0.002; }
  update(_id: number, _t: number, f: number) {
    // QA-B B#6: hidden through shot 9 (no dark box by the watermark), it POPS UP (scale, a small overshoot) as the rise begins 612-624
    const u = clamp01((f - 612) / 12); this.place(COUNTER_S * (u >= 1 ? 1 : Math.sin(u * Math.PI * 0.5) * (1 + 0.15 * Math.sin(u * Math.PI))));
    // the board is OFF (dark glass) in shot 9 + powers up as the flood starts (616-628): nothing readable near the watermark before
    const on = smooth((f - 616) / 12), v = 0.03 + 0.93 * on; this.faceM.color.setRGB(v, v, v);
    const c = countRoll(f), q = (n: number) => Math.round(n * 40) / 40;
    const up = q(c.up), dn = q(c.down), su = Math.round(c.su * 10) / 10, sd = Math.round(c.sd * 10) / 10;
    this.dyn.set(`${up}|${dn}|${su}|${sd}`, (g) => drawCounter(g, up, dn, su, sd));
  }
}
void FPS; void clamp01;
