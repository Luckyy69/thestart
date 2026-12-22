// OWNER: agent b (props). THE GATES = the comic partners: one broad toy portal per line (arch opening GATE.open x GATE.openH), a huge glossy FACE block over it. YELLOW = the cheerful one, TURQUOISE = the lazy one
// (lids never quite up, a soft flat nightcap that rises out of his head when he sleeps), CORAL = the vain one (lashes, violet lids, a small crown). Story gateAt drives them (eye, lit, door, pop); here on top:
// heavy lids before the sleep, a small "o" yawn (a LINE, never a dark hole), a nod + a sigh, square lamps that go out one after the other (LAMPS), the glass (light tint, two soft round reflections).
// RULES: chunky square pillars, nothing on sticks; no lamp near a face; the glass has no hard edge glow.
import * as THREE from "three";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { rbox, puff, extrude, T, merge, Dyn, canvasTex, sm, cl01, Batch } from "./props_kit";
import { QU_PAL as P, GATE, LANE_X, LANE_COL, Lane, gateAt, hookSide, k1, cycSin } from "./story";
const DULL = ["#916a1c", "#23708a", "#7c2c48"], TRIM_OFF = "#a78fb0", BAND = ["#5a34b8", "#4a34c0", "#6a2c9c"], LAMP_ON = ["#fff0a0", "#c8fff4", "#ffe0d0"], LAMP_OFF = ["#b08a50", "#4e93a6", "#a8607c"];
const LID = [["#ffb41e", "#ffd764"], ["#0fa2a6", "#46dcd4"], ["#8a4ae0", "#b98aff"]], IRIS = ["#ff8a2a", "#3a7cff", "#a04af0"];
const LIDD = [["#8a5c1c", "#a87428"], ["#287a94", "#3a94ac"], ["#6a3a98", "#8450b4"]], mixH = (a: string, b: string, k: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), k).getHexString();
/** the two sleeps we SEE [lane, first lamp out] */
const SLEEPS: [Lane, number, number, number][] = [[1, 150.5, 123, 160], [0, 811, 806, 834]];
const sleepOf = (l: Lane, f: number) => SLEEPS.find((s) => s[0] === l && f >= s[2] && f < s[3]);
/** how far the lids are UP (0..1): the lazy one fights his sleep first (heavy ... a start ... gone) */
const lidAt = (l: Lane, f: number, e: number): number => {
  if (l === 1 && f >= 123 && f < 160) return k1(f, [[123, 0.62], [136, 0.6], [142, 0.26], [144.5, 0.24], [146.5, 0.8], [148.5, 0.74], [151, 0.42], [152, 0.44], [155, 0]]);
  if (l === 0 && f >= 806 && f < 834) return k1(f, [[806, 1], [809.5, 1], [811.5, 0.55], [812.5, 0.6], [816, 0]]);
  return e * [1, 0.7, 0.88][l];
};
type FaceS = { up: number; lx: number; ly: number; yawn: number; joy: number; lit: number };
/** the face, 512 x 384 units */
const drawFace = (g: CanvasRenderingContext2D, l: Lane, s: FaceS) => {
  g.setTransform(2, 0, 0, 2, 0, 0); g.lineCap = g.lineJoin = "round"; g.strokeStyle = P.ink; const awake = s.up > 0.1, rx = 60, ry = l === 0 ? 72 : 64, ey = 152;
  for (const sd of [-1, 1]) {
    const x = 256 + sd * 96, cut = ey - ry + 2 * ry * (1 - s.up) + (s.up > 0.97 ? -20 : 0), bow = 16 * (1 - 1.3 * s.up), lid = g.createLinearGradient(0, ey - ry, 0, ey + ry); lid.addColorStop(0, mixH(LIDD[l][1], LID[l][1], s.lit)); lid.addColorStop(1, mixH(LIDD[l][0], LID[l][0], s.lit));
    // cheeks
    g.save(); g.translate(256 + sd * 172, 246); g.scale(1.45, 1); const bg = g.createRadialGradient(0, 0, 2, 0, 0, 29); bg.addColorStop(0, `rgba(255,86,126,${0.5 + 0.3 * s.lit})`); bg.addColorStop(0.72, `rgba(255,86,126,${0.42 + 0.28 * s.lit})`); bg.addColorStop(1, "rgba(255,86,126,0)"); g.fillStyle = bg; g.beginPath(); g.arc(0, 0, 29, 0, 7); g.fill(); g.restore();
    const eye = () => { g.beginPath(); g.ellipse(x, ey, rx, ry, 0, 0, 7); };
    g.save(); eye(); g.clip(); const w = g.createLinearGradient(0, ey - ry, 0, ey + ry); w.addColorStop(0, "#d4d2f4"); w.addColorStop(0.45, "#ffffff"); g.fillStyle = w; g.fillRect(x - 80, ey - 90, 160, 180);
    const px = x + s.lx * 17 - sd * 5, py = ey + 6 + s.ly * 20, pr = 37 + 3 * s.joy; g.fillStyle = "#24123c"; g.beginPath(); g.arc(px, py, pr, 0, 7); g.fill(); g.fillStyle = IRIS[l]; g.beginPath(); g.arc(px, py, pr * 0.84, 0.25, Math.PI - 0.25); g.quadraticCurveTo(px, py + pr * 0.42, px + pr * 0.81, py + pr * 0.2); g.fill();
    g.fillStyle = "#ffffff"; g.beginPath(); g.arc(px - 13, py - 13, 13.5, 0, 7); g.arc(px + 14, py + 13, 5.5, 0, 7); g.fill();
    if (s.up < 0.97 || l === 2) { const c = l === 2 ? Math.max(cut, ey - ry + 20) : cut; g.beginPath(); g.moveTo(x - 80, ey - 100); g.lineTo(x + 80, ey - 100); g.lineTo(x + 66, c - bow); g.quadraticCurveTo(x, c + bow * 1.6, x - 66, c - bow); g.closePath(); g.fillStyle = "rgba(30,16,60,0.25)"; g.translate(0, 9); g.fill(); g.translate(0, -9); g.fillStyle = lid; g.fill(); g.lineWidth = 11; g.stroke(); }
    g.restore(); if (awake) { g.lineWidth = 13; eye(); g.stroke(); } else { g.lineWidth = 6; g.strokeStyle = "rgba(28,20,51,0.45)"; g.beginPath(); g.ellipse(x, ey, rx, ry, 0, Math.PI + 0.35, 2 * Math.PI - 0.35); g.stroke(); g.strokeStyle = P.ink; g.lineWidth = 19; g.beginPath(); g.ellipse(x, ey, rx, ry, 0, 0.1, Math.PI - 0.1); g.stroke(); }
    if (l === 2) { g.lineWidth = 12; const ly = awake ? ey - ry * 0.52 : ey + ry * 0.5, up = awake ? -1 : 1; for (let i = 0; i < 3; i++) { const a = 0.25 + i * 0.36, X = x + sd * rx * Math.cos(a) * 0.98, Y = awake ? ey - ry * Math.sin(a) : ey + ry * Math.sin(a); g.beginPath(); g.moveTo(X, Y); g.quadraticCurveTo(X + sd * 12, Y + up * 4, X + sd * (17 - 4 * i), Y + up * (12 + 4 * i)); g.stroke(); } void ly; }
    // brows: high + round / flat + heavy / one proud arch
    g.lineWidth = 14; const by = 54 - 12 * s.joy + (awake ? 0 : 12); if (l !== 2) { g.beginPath(); if (l === 0) { g.moveTo(x - 27, by + 9); g.quadraticCurveTo(x, by - 13, x + 27, by + 9); } else { g.moveTo(x - 30, by + 14 - sd * 5); g.quadraticCurveTo(x, by + 6, x + 30, by + 14 + sd * 5); } g.stroke(); } else { g.beginPath(); g.moveTo(x - sd * 24, by + 6); g.quadraticCurveTo(x + sd * 8, by - 16, x + sd * 34, by + 6); g.stroke(); }
  }
  g.lineWidth = 14; const o = Math.max(s.yawn, awake ? 0 : 0.55);
  if (o > 0.5) { const k = 0.95 + 0.4 * s.yawn; g.beginPath(); g.ellipse(256, 282, 17 * k, 18 * k, 0, 0, 7); g.fillStyle = "#ff9aa8"; g.fill(); g.lineWidth = 12; g.stroke(); }
  else { const j = s.joy * 6; g.beginPath(); if (l === 0) { g.arc(256, 226 - j, 66 + j, 0.32, Math.PI - 0.32); g.moveTo(183, 238); g.quadraticCurveTo(188, 250, 199, 246); g.moveTo(329, 238); g.quadraticCurveTo(324, 250, 313, 246); } else if (l === 1) { g.moveTo(218, 272); g.quadraticCurveTo(258, 294 + j, 300, 262 - j); } else { g.moveTo(222, 266); g.quadraticCurveTo(240, 288 + j, 256, 274); g.quadraticCurveTo(272, 288 + j, 292, 262); } g.stroke(); }
  if (l === 2) { g.fillStyle = P.ink; g.beginPath(); g.arc(330, 290, 6.5, 0, 7); g.fill(); }
};
/** the lazy one's NIGHTCAP: one broad soft fold that lies over the corner of his head (flat, no tip, no pompom) */
const capGeo = (root: THREE.Object3D) => {
  const s = new THREE.Shape(); s.moveTo(-0.27, 0.02); s.bezierCurveTo(-0.25, 0.13, -0.1, 0.19, 0.04, 0.17); s.bezierCurveTo(0.2, 0.15, 0.34, 0.09, 0.385, -0.03); s.bezierCurveTo(0.42, -0.13, 0.3, -0.17, 0.255, -0.1); s.bezierCurveTo(0.235, -0.06, 0.235, -0.02, 0.2, 0.0); s.closePath();
  const b = new Batch(0.3); b.add(extrude(s, 0.52, 0.045, 4), "#7a5af0", "soft"); b.add(T(puff(0.56, 0.1, 0.68, 4.5, 14), -0.03, -0.005, 0), "#fff0d8", "soft");
  for (const [x, y] of [[-0.13, 0.095], [0.04, 0.115], [0.2, 0.07]]) { const st = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + (i * Math.PI) / 5, r = i & 1 ? 0.016 : 0.031; st[i ? "lineTo" : "moveTo"](Math.cos(a) * r, Math.sin(a) * r); } b.add(T(extrude(st, 0.02, 0.003, 1), x, y, 0.265), P.tStar, "paint"); }
  b.build(root);
};
type G = { g: THREE.Group; head: THREE.Group; m: THREE.MeshPhongMaterial; trim: THREE.MeshPhongMaterial; face: Dyn; glass: THREE.Mesh; lamps: THREE.InstancedMesh; cap?: THREE.Group };
const ROWS = 5, NLP = ROWS * 2 + 5;
/** lamp i is on 0..1: bottom to top, then the five over the arch from the outside in: one after the other */
const lampK = (l: Lane, f: number, i: number, lit: number) => { const s = sleepOf(l, f), o = i < ROWS * 2 ? i >> 1 : ROWS + 2 - Math.abs(i - ROWS * 2 - 2); return s ? 1 - sm((f - s[1] - o * 0.75) / 1.6) : sm(lit * 2.2 - (o / 9) * 1.2); };
export class Gates {
  root = new THREE.Group(); private gs: G[] = []; private c = new THREE.Color();
  constructor() {
    LANE_X.forEach((x, l) => {
      const g = new THREE.Group(), head = new THREE.Group(), m = twoTone(new THREE.MeshPhongMaterial({ color: LANE_COL[l], shininess: 90, specular: "#9a9a9a" })), trim = twoTone(new THREE.MeshPhongMaterial({ color: P.gateWhite, shininess: 50, specular: "#666666" })), face = new Dyn(1024, 768), band = twoTone(new THREE.MeshPhongMaterial({ color: BAND[l], shininess: 60, specular: "#666666", emissive: new THREE.Color(BAND[l]).multiplyScalar(0.25) })); g.position.set(x, 0, GATE.z); this.root.add(g); g.add(head);
      const put = (p: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material) => { const o = new THREE.Mesh(geo, mat); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; p.add(o); return o; };
      // the portal: one piece, the opening with round upper corners
      const W = GATE.w / 2 - 0.022, O = GATE.open / 2 + 0.018, H = GATE.openH, r = 0.13, s = new THREE.Shape(); s.moveTo(-W, 0); s.lineTo(-W, H + 0.12); s.lineTo(W, H + 0.12); s.lineTo(W, 0); s.lineTo(O, 0); s.lineTo(O, H - r); s.quadraticCurveTo(O, H, O - r, H); s.lineTo(-O + r, H); s.quadraticCurveTo(-O, H, -O, H - r); s.lineTo(-O, 0); s.closePath();
      put(g, merge([extrude(s, GATE.d, 0.018, 3), ...[-1, 1].map((q) => T(rbox(0.155, 0.22, GATE.d + 0.08, 0.03), q * (GATE.w / 2 - 0.078), 0.11, 0))]), m);
      put(g, T(puff(GATE.w * 0.9, 0.135, GATE.d + 0.1, 7, 14), 0, H + 0.062, 0), band);
      head.position.y = H + 0.1; put(head, T(puff(GATE.w * 0.995, GATE.faceH, GATE.d + 0.16, 5, 24), 0, GATE.faceH / 2, 0), m);
      if (l === 0) put(head, merge([T(puff(0.56, 0.1, 0.36, 5), 0, GATE.faceH - 0.005, 0), T(puff(0.3, 0.12, 0.3, 4), 0, GATE.faceH + 0.045, 0)]), trim);
      if (l === 2) put(head, merge([-1, 0, 1].map((q) => T(puff(0.19, q ? 0.13 : 0.19, 0.3, 5), q * 0.175, GATE.faceH + 0.01 + (q ? 0 : 0.02), 0))), trim);
      let cap: THREE.Group | undefined; if (l === 1) { cap = new THREE.Group(); capGeo(cap); head.add(cap); put(head, T(puff(0.5, 0.07, 0.34, 5), -0.08, GATE.faceH - 0.005, 0), trim); }
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.66), new THREE.MeshBasicMaterial({ map: face.tex, transparent: true, depthWrite: false })); p.layers.set(NOINK); p.position.set(0, GATE.faceH / 2 + 0.015, GATE.d / 2 + 0.086); p.renderOrder = 2; p.frustumCulled = false; head.add(p);
      const lamps = new THREE.InstancedMesh(new THREE.SphereGeometry(0.5, 24, 14), new THREE.MeshBasicMaterial({ toneMapped: false }), NLP), M = new THREE.Matrix4(); lamps.frustumCulled = false; lamps.layers.set(NOINK); g.add(lamps);
      for (let i = 0; i < NLP; i++) { const side = i < ROWS * 2; M.makeScale(0.086, 0.086, 0.06); if (side) M.setPosition((i & 1 ? 1 : -1) * (O + W) / 2, 0.42 + (i >> 1) * 0.27, GATE.d / 2 + 0.004); else M.setPosition((i - ROWS * 2 - 2) * 0.152, H + 0.062, GATE.d / 2 + 0.045); lamps.setMatrixAt(i, M); }
      // the glass: a light tint, a soft rim, two soft round reflections (upper corner + foot, off the face)
      const tex = canvasTex("quGlass2", 512, 1024, (c) => { const q = c.createLinearGradient(0, 0, 0, 1024); q.addColorStop(0, "rgba(150,232,255,0.05)"); q.addColorStop(1, "rgba(150,232,255,0.10)"); c.fillStyle = q; c.beginPath(); c.roundRect(8, 8, 496, 1008, [90, 90, 24, 24]); c.fill(); for (const [lw, a] of [[34, 0.12], [20, 0.18], [9, 0.45]]) { c.strokeStyle = `rgba(235,253,255,${a})`; c.lineWidth = lw; c.stroke(); }
        const soft = (x: number, y: number, a: number, b: number, k: number, ro: number) => { c.save(); c.translate(x, y); c.rotate(ro); c.scale(a, b); const e = c.createRadialGradient(0, 0, 0, 0, 0, 1); e.addColorStop(0, `rgba(255,255,255,${k})`); e.addColorStop(0.7, `rgba(255,255,255,${k * 0.8})`); e.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = e; c.beginPath(); c.arc(0, 0, 1, 0, 7); c.fill(); c.restore(); }; soft(420, 84, 58, 36, 0.55, 0.5); soft(96, 880, 58, 40, 0.4, 0.5); });
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(GATE.open + 0.02, GATE.openH), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); glass.layers.set(NOINK); glass.renderOrder = 6; glass.frustumCulled = false; g.add(glass);
      this.gs.push({ g, head, m, trim, face, glass, lamps, cap });
    });
  }
  update(f: number) {
    this.gs.forEach((q, l0) => {
      const l = l0 as Lane, s = gateAt(l, f), z = sleepOf(l, f); q.g.visible = !hookSide(f); if (!q.g.visible) return; const col = LANE_COL[l];
      q.m.color.set(DULL[l]).lerp(this.c.set(col), s.lit); q.m.emissive.set(col).multiplyScalar(0.03 + 0.4 * s.lit); q.trim.color.set(TRIM_OFF).lerp(this.c.set(P.gateWhite), s.lit); q.trim.emissive.set(LAMP_ON[l]).multiplyScalar(0.03 + 0.42 * s.lit);
      for (let i = 0; i < NLP; i++) { const k = lampK(l, f, i, s.lit); q.lamps.setColorAt(i, this.c.set(LAMP_OFF[l]).lerp(new THREE.Color(LAMP_ON[l]).multiplyScalar(1.35), k)); } q.lamps.instanceColor!.needsUpdate = true;
      const Q = (v: number, n: number) => Math.round(v * n) / n, up = lidAt(l, f, s.eye), t0 = z ? z[1] : 0, yawn = z ? sm((f - t0 - 1) / 2) * (1 - 0.75 * sm((f - t0 - 5) / 3)) : 0;
      const fs: FaceS = { up: Q(up < 0.04 ? 0 : up, 40), lx: Q(l === 1 && f < 160 ? 0 : [0.25, -0.15, -0.25][l] * (f < 323 ? 1 : 0.6), 10), ly: 0.6, yawn: Q(yawn, 12), joy: Q(cl01(0.7 * s.pop) + (l === 0 && f >= 806 && up > 0.9 ? 0.6 : 0), 8), lit: Q(s.lit, 8) }; q.face.set(JSON.stringify(fs), (g) => drawFace(g, l, fs));
      // the head: a happy squash when it wakes; asleep it nods toward the lens, sighs and breathes slowly
      const as = z ? sm((f - t0 - 1) / 4) : 1 - sm(up * 2), ring = z && f > t0 + 5 ? Math.exp(-(f - t0 - 5) / 3) * Math.cos((f - t0 - 5) * 0.9) : 0, br = as * (0.012 * cycSin(f, 0.5, l * 0.3)), sigh = z ? Math.sin(Math.PI * cl01((f - t0) / 6)) : 0;
      q.head.scale.set(1 + 0.045 * s.pop - 0.012 * sigh - br * 0.4, 1 - 0.12 * s.pop + 0.05 * sigh - 0.035 * as + br - 0.02 * ring, 1); q.head.rotation.x = 0.075 * as + 0.05 * ring * as;
      if (q.cap) { const k = z ? k1(f, [[t0 + 2, 0], [t0 + 5, 1.12], [t0 + 7, 0.95], [t0 + 8.5, 1]]) : f >= 299 && f < 323 ? 0 : 1 - sm(s.eye * 1.3); q.cap.visible = k > 0.02; q.cap.position.set(0.2, GATE.faceH - 0.015 - 0.34 * (1 - k), 0); q.cap.rotation.z = -0.13 + 0.13 * (1 - Math.min(1, k)); q.cap.scale.set(0.92, 0.95, 0.8 + 0.2 * sm((k - 0.75) / 0.25)); }
      q.glass.visible = s.door > 0.01; if (q.glass.visible) { q.glass.scale.y = s.door; q.glass.position.y = 0.01 + GATE.openH * (1 - s.door / 2); (q.glass.material as THREE.MeshBasicMaterial).map!.repeat.y = s.door; }   // (it slides out of the arch: never seen above it)
    });
  }
}
