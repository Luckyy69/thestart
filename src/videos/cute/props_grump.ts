// OWNER: agent b (props). THE GRUMPY BUTTON: a wide flat red CUSHION on a broad gold + cream step (never a knob, never a tall dome), with a big funny cross face (sulks from the first look, notices at
// 478, glares at PAL, scrunches up at 535, dozes off content once everything is calm), and THE TINY ANGER: one fluffy red cloud with the same little face that floats across the big room and
// pops at 562 (story grumpAt, puffAt).
import * as THREE from "three";
import { Dyn, lathe, tint, pmat, mesh, ringY, sph, TAU } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { CU_PAL as P, GRUMP_P, GRUMP_STEP, GRUMP_H, BEAT, grumpAt, puffAt, lidEnv, hash2, smooth, k1, win } from "./story";
type C2 = CanvasRenderingContext2D;
/** the cushion's radius (wider than story GRUMP_R, the same top height: PAL's shoes stand on GRUMP_H) */
const CR = 0.432, PE = 0.56, PY = 0.8, STEP = 0.215, DH = GRUMP_STEP + GRUMP_H - STEP;   // a higher step, a flatter cushion: its top stays exactly where story puts PAL's shoes
const prof = (a: number): [number, number] => [CR * Math.pow(Math.sin(a), PE), DH * Math.pow(Math.max(0, Math.cos(a)), PY)];
type Face = { lid: number; look: [number, number]; scr: number; wide: number; calm: number; puffy: number };
/** the cross little face (640 x 440 box): big wet eyes cut flat by two heavy sloping brows, a pout. scr = scrunched shut, calm = dozing with a tiny content smile */
const face = (g: C2, o: Face) => {
  g.save(); g.lineCap = g.lineJoin = "round"; g.strokeStyle = P.ink; const E = (x: number, y: number, a: number, b: number, c: string) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU); g.fill(); };
  for (const s of [-1, 1]) {
    g.globalAlpha = 0.5; E(s * 214, 62, 50, 32, "#ff9d9a"); g.globalAlpha = 1;
    const ex = s * 112, ey = 0, rx = 74, ry = 76 + 14 * o.wide, cut = -34 - 22 * o.wide + 30 * o.puffy;   // the brow line cuts the eye: inner end low
    if (o.scr > 0.5) { g.lineWidth = 25; g.beginPath(); g.moveTo(ex + s * 58, -36); g.lineTo(ex - s * 44, 6); g.lineTo(ex + s * 56, 44); g.stroke(); }
    else if (o.lid > 0.75) { g.lineWidth = 22; g.beginPath(); g.moveTo(ex - 56, 14); g.quadraticCurveTo(ex, 52, ex + 56, 14); g.stroke(); }
    else {
      const top = (x: number) => cut + 0.34 * (s * (ex - x)) + o.lid * 90;   // y of the lid at x
      g.save(); g.beginPath(); g.moveTo(ex - 120, top(ex - 120)); g.lineTo(ex + 120, top(ex + 120)); g.lineTo(ex + 120, 200); g.lineTo(ex - 120, 200); g.closePath(); g.clip();
      E(ex, ey, rx, ry, "#ffffff"); const px = ex - s * 12 + o.look[0] * 26, py = ey + 12 + o.look[1] * 24, pr = 43 - 8 * o.wide; E(px, py, pr, pr + 3, P.ink); E(px - 14, py - 17, 14, 15, "#ffffff"); E(px + 15, py + 15, 7, 7, "#ffffff");
      g.lineWidth = 15; g.beginPath(); g.ellipse(ex, ey, rx, ry, 0, 0, TAU); g.stroke(); g.restore();
    }
    // the brows: fat, short, sloping hard toward the nose
    const by = (o.scr > 0.5 ? 8 : 0) - 30 * o.wide + 12 * o.puffy; g.lineWidth = 40; g.beginPath();
    if (o.calm > 0.5) { g.moveTo(ex - s * 60, -62); g.quadraticCurveTo(ex, -86, ex + s * 66, -78); } else { g.moveTo(ex - s * 72, -28 + by); g.quadraticCurveTo(ex + s * 6, -74 + by, ex + s * 78, -104 + by); } g.stroke();
  }
  // the mouth: a small stubborn pout (one line: never open)
  g.lineWidth = 22; g.beginPath(); if (o.calm > 0.5) { g.moveTo(-34, 98); g.quadraticCurveTo(0, 122, 34, 98); } else if (o.scr > 0.5) { g.moveTo(-74, 112); g.quadraticCurveTo(-46, 82, -18, 104); g.quadraticCurveTo(12, 126, 34, 100); g.quadraticCurveTo(54, 84, 76, 108); } else { g.moveTo(-54, 128); g.quadraticCurveTo(0, 74 + 6 * o.wide, 54, 128); } g.stroke(); g.restore();
};
/** THE PUFF's cloud: a round fluffy ball, tufts on the rim, one clean ink line, soft light from above */
const cloud = (g: C2, S: number) => {
  const c = S / 2, R = S * 0.33, N = 13, lob = (grow: number, col: string, dx = 0, dy = 0, k = 1) => { g.fillStyle = col; g.beginPath(); g.arc(c + dx, c + dy, (R + grow) * k, 0, TAU); g.fill(); for (let i = 0; i < N; i++) { const a = (i / N) * TAU + 0.2, r = S * (0.092 + 0.02 * hash2(i, 4)) + grow, q = R * 0.98; g.beginPath(); g.arc(c + dx + Math.cos(a) * q * k, c + dy + Math.sin(a) * q * k, r * k, 0, TAU); g.fill(); } };
  lob(S * 0.021, P.ink); lob(0, "#c51f38"); g.save(); g.beginPath(); g.arc(c, c, R, 0, TAU); for (let i = 0; i < N; i++) { const a = (i / N) * TAU + 0.2, x = c + Math.cos(a) * R * 0.98, y = c + Math.sin(a) * R * 0.98, r = S * (0.092 + 0.02 * hash2(i, 4)); g.moveTo(x + r, y); g.arc(x, y, r, 0, TAU); } g.clip();
  lob(0, "#ff5058", -S * 0.012, -S * 0.03, 0.985); const w = g.createRadialGradient(c - S * 0.08, c - S * 0.16, 0, c - S * 0.05, c - S * 0.1, S * 0.36); w.addColorStop(0, "rgba(255,206,186,0.95)"); w.addColorStop(0.55, "rgba(255,132,126,0.6)"); w.addColorStop(1, "rgba(255,90,100,0)"); g.fillStyle = w; g.fillRect(0, 0, S, S);
  g.lineCap = "round"; for (let i = 0; i < 26; i++) { const a = i * 2.4, r = R * (0.72 + 0.4 * hash2(i, 1)), x = c + Math.cos(a) * r, y = c + Math.sin(a) * r; g.strokeStyle = i % 3 ? "rgba(255,190,180,0.6)" : "rgba(150,10,40,0.35)"; g.lineWidth = S * 0.007; g.beginPath(); g.arc(x, y, S * 0.032, a - 0.7, a + 0.7); g.stroke(); } g.restore();
};
export class Grump {
  private g = new THREE.Group(); private dome = new THREE.Group(); private d = new Dyn(1024, 704); private puff: THREE.Mesh; private pd = new Dyn(768, 768); private bits: THREE.Mesh[] = [];
  constructor(root: THREE.Object3D) {
    root.add(this.g); this.g.position.set(...GRUMP_P); const S = STEP;
    this.g.add(mesh(tint(lathe([[0.001, S], [0.45, S], [0.474, S - 0.02], [0.484, S - 0.06], [0.488, 0.05], [0.49, 0]], 72), P.cream), pmat("paint", 0.2)), mesh(tint(ringY(CR + 0.022, 0.034, 0, S + 0.004, 0, 72), P.gold), pmat("gloss", 0.25)));
    const N = 26, pr = Array.from({ length: N }, (_, i) => prof((i / (N - 1)) * Math.PI * 0.5)); this.dome.add(mesh(tint(lathe(pr, 80), P.grump), pmat("paint", 0.28))); { const cap = new THREE.CircleGeometry(0.075, 32).rotateX(-Math.PI / 2); cap.translate(0, DH + 0.0004, 0); this.dome.add(mesh(tint(cap, P.grump), pmat("paint", 0.28))); }   // (a smooth plate over the lathe's pole: no ink specks)
    this.dome.position.y = S; this.g.add(this.dome);
    // the face hugs the cushion: u = the angle round it, v = up its front and a good way over the edge toward the top
    const nu = 36, nv = 26, g = new THREE.PlaneGeometry(1, 1, nu, nv), p = g.getAttribute("position"), arc: [number, number][] = []; for (let i = 0; i <= 90; i++) arc.push(prof(Math.PI * 0.5 * (1 - i / 90)));
    const len = [0]; for (let i = 1; i < arc.length; i++) len.push(len[i - 1] + Math.hypot(arc[i][0] - arc[i - 1][0], arc[i][1] - arc[i - 1][1]));
    const at = (l: number): [number, number] => { let i = 1; while (i < len.length - 1 && len[i] < l) i++; const u = (l - len[i - 1]) / Math.max(1e-6, len[i] - len[i - 1]); return [arc[i - 1][0] + (arc[i][0] - arc[i - 1][0]) * u, arc[i - 1][1] + (arc[i][1] - arc[i - 1][1]) * u]; };
    for (let i = 0; i < p.count; i++) { const u = p.getX(i), v = p.getY(i) + 0.5, [r, y] = at(0.012 + v * 0.38), th = (u * 0.64) / CR, rr = r + 0.007; p.setXYZ(i, Math.sin(th) * rr, y + 0.006 * v, Math.cos(th) * rr); }
    const fm = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: this.d.tex, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 })); fm.layers.set(NOINK); fm.frustumCulled = false; fm.renderOrder = 3; this.dome.add(fm);
    this.puff = new THREE.Mesh(new THREE.PlaneGeometry(2.36, 2.36), new THREE.MeshBasicMaterial({ map: this.pd.tex, transparent: true, alphaTest: 0.4, fog: false })); this.puff.layers.set(NOINK); this.puff.frustumCulled = false; this.puff.renderOrder = 60; root.add(this.puff);
    for (let i = 0; i < 9; i++) { const m = mesh(tint(sph(1), i % 3 === 2 ? P.grumpHi : P.cream), pmat("soft", 0.35)); this.bits.push(m); root.add(m); }
  }
  update(on: boolean, f: number, cam: THREE.PerspectiveCamera) {
    this.g.visible = on; this.dome.rotation.y = 0.85 * Math.atan2(cam.position.x - GRUMP_P[0], cam.position.z - GRUMP_P[2]); const s = grumpAt(f), look: [number, number] = [k1(f, [[349, 0], [458, 0], [484, -0.5], [496, 0.5], [506, -0.9], [527, -0.7], [534, 0]]), k1(f, [[349, 0.1], [478, 0.1], [484, -0.7], [524, -0.6], [534, -1]])];
    const o: Face = { lid: f >= 552 ? k1(f, [[552, 0.2], [566, 0.3], [574, 1]]) : f >= BEAT.press ? 0.2 : Math.max(lidEnv(f, 362, 2, 1, 2), lidEnv(f, 404, 2, 1, 2), lidEnv(f, 470, 3, 4, 2), lidEnv(f, 491, 1, 1, 2), 0.12 * (1 - s.wake)), look, scr: f >= BEAT.press && f < 552 ? 1 : 0, wide: Math.max(win(f, 478, 492, 3, 5), k1(f, [[526, 0], [533, 1]]) * (f < BEAT.press ? 1 : 0)), calm: f >= 574 ? 1 : 0, puffy: 0 };
    this.d.set([o.lid, ...o.look, o.scr, o.wide, o.calm].map((v) => v.toFixed(2)).join(), (g) => { g.translate(512, 330); g.scale(1.58, 1.58); face(g, o); });
    // it sulks: a tiny breath, one little bounce as it notices; the press bulges it out sideways
    const br = 0.012 * Math.sin(f * 0.19) * (1 - s.press) - 0.07 * Math.exp(-Math.max(0, f - 480) / 4) * Math.cos((f - 480) * 0.8) * (f >= 480 && f < 510 ? 1 : 0); this.dome.scale.set(1 + 0.12 * s.press - br * 0.5, (GRUMP_STEP + GRUMP_H * (1 - 0.42 * s.press) - STEP) / DH + br, 1 + 0.12 * s.press - br * 0.5);
    const q = puffAt(f), pv = this.puff; pv.visible = on && q.k > 0;
    if (pv.visible) {
      const grr = f >= 543 && f < 552 ? 1 : 0, b = Math.max(0, 1 - (f - 541) / 10), w = 0.07 * Math.exp(-(f - 543) / 4) * Math.cos((f - 543) * 1.1), swell = f > 558 ? 0.12 * smooth((f - 558) / 4) : 0, r = q.r * 1.16 * q.k * (1 + swell);
      this.pd.set(`${f < 545 ? 1 : 0}|${grr}|${lidEnv(f, 555, 1, 1, 1).toFixed(1)}|${k1(f, [[552, 0], [557, 1]]).toFixed(1)}`, (g) => { cloud(g, 768); g.translate(384, 372); g.scale(0.86, 0.86); face(g, { lid: lidEnv(f, 555, 1, 1, 1), look: [k1(f, [[552, 0], [557, 0.6]]), 0], scr: f < 545 ? 1 : 0, wide: 0, calm: 0, puffy: 0.35 }); });
      pv.position.set(...q.p); pv.quaternion.copy(cam.quaternion); pv.rotateZ(0.05 * Math.sin(f * 0.45) + (grr ? 0.05 * Math.sin(f * 2.4) : 0)); pv.translateX(grr ? 0.008 * Math.sin(f * 2.1) : 0); pv.scale.set(r * (1 - w + 0.05 * b), r * (1 + w), 1);
    }
    const g = q.pop; this.bits.forEach((m, i) => { m.visible = on && g >= 0 && f < 565; if (!m.visible) return; const u = (g + 1.4) / 9, a = (i / 9) * TAU + 0.3, e = 1 - (1 - u) ** 2.8, k = 0.7 + 0.5 * hash2(i, 2); m.position.set(q.p[0] + Math.cos(a) * 0.42 * e * k, q.p[1] + Math.sin(a) * 0.34 * e * k + 0.05 * e, q.p[2]); m.scale.setScalar(0.085 * (0.6 + 0.7 * hash2(i, 1)) * (1 - smooth((u - 0.35) / 0.65))); });
  }
}
