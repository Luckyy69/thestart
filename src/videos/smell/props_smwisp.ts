// OWNER: agent b (interior / props). THE HOUSE SMELL = classic cartoon STINK LINES (the ONE smell system of the whole short, shots 1-5).
// Every smell is a GROUP: a small soft PUFF (a semi-transparent pale-green cloud sprite) with 2-3 short PARALLEL WAVY LINES standing upright
// above it (~~~ turned on end), rising and fading. Lines are camera-facing ribbons of CONSTANT width with round caps at BOTH ends (no head,
// no blob, no tapering tail, never long: <= 0.2 m), soft green / yellow-green with a darker green rim, transparent + depth-tested (the
// character cards hide whatever drifts behind them). Small icons (a sock, a fish bone, a garlic bulb) ride INSIDE some puffs and scale with
// them (never a pop). Every motion is a pure function of (id, t, cam); periodic phases are whole cycles per loop (747 flows into 0).
//   RISE    groups rising off the SOCKS on the radiator, THE CAT's back and the CURRY POT (smellAt.sources)
//   DRIFT   groups hanging round BEAN at shoulder height and above, BEHIND his card, out at his sides (smellAt.hug; .scatter blows them wide)
//   TA-DA   THE HOST presents a puff above his open palm (frame 0 == 748); it is inhaled in the lungful and grows back
//   BOOP    "smell" 25: a puff with a sock in it sails in and bumps his nose tip (squash + bounce); he does not notice
//   SNIFF   the proud lungful (58-89): short wavy dashes stream up from his chest sides INTO his nostrils, thinning as they go in
//   WALL    shot 3 (smellAt.wall): a bank of puffs + lines rolls at THE FRIEND, held off his face, then blasts past him on "instantly"
//   RING    THE MEME (smellAt.ring): small puffs + lines orbit in a flat ring ABOVE his head, blown out on the PAH
//   HQ      shot 2: THE SAME SMELL in person (a puff with dot eyes + a smug smile, its lines above) drifts in through the left nostril window
//           toward the bell, ONE at a time (each fades out before the next enters; the last is gone by 398)
// GUARDS (alpha, smooth, never a pop): nothing over a FACE (BEAN, the friend, the cat, the reporter) or a HAND, nothing in screen space
// near anyone's HIPS, nothing in the WATERMARK corner, nothing under the HOOK TEXT (0-75, ramped back in for the loop 720-747).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import {
  V3, HOME, NOSE, SMELL_SRC, BEAN_HEAD_R, smellAt, turnAt, hookAt, endAt, loopF, TOTAL, beanSoles, friendSoles, SM_PAL, clamp01, smooth, keys, HOOK_OUT,
  WISP_IN, WISP_FLY, NOSTRIL_C, BELL_L,
} from "./story";
import { headAt, noseAt, eyesAt, mouthAt, handAt } from "./cast";
import { GLSL_S2L, srgb } from "./body_mat";
import { iconTex, Icon } from "./body_smart";

const TAU = Math.PI * 2;
const NS = 18, MAXL = 150, NPUFF = 40, NICON = 12;
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const fr = (x: number) => x - Math.floor(x);
const ss = (a: number, b: number, x: number) => smooth((x - a) / (b - a));
/** a loop-safe phase: k whole cycles per loop (k integer) + an offset */
const lph = (f: number, k: number, off: number) => fr((loopF(f) * k) / TOTAL + off);
const bez = (P: V3[], u: number): V3 => { let Q = P; while (Q.length > 1) { const R: V3[] = []; for (let i = 0; i < Q.length - 1; i++) R.push(lerp3(Q[i], Q[i + 1], u)); Q = R; } return Q[0]; };

/** a soft puffy cloud (256 x 256): a pale-green lumpy cloud, a soft darker-green rim, a highlight; v = the shape seed; face = dot eyes +
 *  a smug smile (THE SMELL in person, the HQ) */
const puffTex = (v: number, face = false) => ctex(`sm_puff_${v % 3}_${face ? 1 : 0}`, 256, 256, (g) => {
  const L: [number, number, number][][] = [
    [[128, 150, 64], [76, 148, 44], [182, 146, 46], [104, 104, 48], [156, 100, 46]],
    [[128, 146, 62], [80, 156, 40], [178, 154, 42], [96, 110, 42], [140, 92, 52], [186, 118, 34]],
    [[126, 152, 60], [74, 140, 46], [178, 140, 50], [120, 98, 52], [168, 108, 36]],
  ];
  const C = L[v % 3];
  const blob = (k: number, col: string | CanvasGradient) => { g.fillStyle = col; g.beginPath(); for (const [x, y, r] of C) { g.moveTo(x + r + k, y); g.arc(x, y, r + k, 0, TAU); } g.fill(); };
  blob(7, "rgba(78,143,42,0.9)");
  const gr = g.createRadialGradient(110, 100, 10, 128, 135, 120); gr.addColorStop(0, "#eefcc8"); gr.addColorStop(0.55, "#cbec88"); gr.addColorStop(1, "#a8d860");
  blob(0, gr);
  g.fillStyle = "rgba(255,255,255,0.55)"; g.beginPath(); g.ellipse(100, 96, 24, 14, -0.4, 0, TAU); g.fill();
  if (face) {
    g.fillStyle = SM_PAL.ink;
    for (const x of [108, 152]) { g.beginPath(); g.ellipse(x, 134, 9, 12, 0, 0, TAU); g.fill(); }
    g.fillStyle = "#ffffff"; for (const x of [105, 149]) { g.beginPath(); g.arc(x, 129, 3.2, 0, TAU); g.fill(); }
    g.strokeStyle = SM_PAL.ink; g.lineCap = "round"; g.lineWidth = 6;
    for (const x of [108, 152]) { g.beginPath(); g.moveTo(x - 12, 122); g.lineTo(x + 12, 120); g.stroke(); }   // smug half-lids
    g.beginPath(); g.moveTo(106, 162); g.quadraticCurveTo(132, 176, 160, 156); g.stroke();                   // the smug smile
  }
});

/** one smell GROUP: C = the puff centre (or the lines' base when there is no puff), s = size, a = opacity, ph = wiggle phase (cycles),
 *  n = lines (0, 2, 3), dir = the lines' "up", sq = puff squash, ex = guard exemptions (1 BEAN's face, 2 BEAN's hands), face = the HQ face */
type Grp = { C: V3; s: number; a: number; ph: number; n: number; puff: boolean; icon?: Icon; tone: number; dir?: V3; sq?: [number, number]; ex?: number; face?: boolean; v?: number };
type Zone = { C: V3; rx: number; ry: number; front: boolean };
type Quad = THREE.Mesh<THREE.PlaneGeometry, THREE.MeshBasicMaterial>;

export class Wisps {
  root = new THREE.Group();
  private geo = new THREE.BufferGeometry(); private mesh: THREE.Mesh; private mat: THREE.ShaderMaterial;
  private pos = new Float32Array(MAXL * NS * 2 * 3); private uv = new Float32Array(MAXL * NS * 2 * 2); private tn = new Float32Array(MAXL * NS * 2); private al = new Float32Array(MAXL * NS * 2);
  private puffs: Quad[] = [];
  private icons: { m: Quad; k: Icon }[] = [];
  private cam!: THREE.PerspectiveCamera; private camP: V3 = [0, 0, 0]; private camR: V3 = [1, 0, 0]; private camU: V3 = [0, 1, 0]; private camF: V3 = [0, 0, -1];
  private vInv = new THREE.Matrix4();
  private faces: Zone[] = []; private hands: Zone[] = []; private hips: Zone[] = []; private soft: Zone[] = []; private hook = 0;
  private nl = 0; private np = 0; private dim = 1;
  constructor() {
    const idx: number[] = [];
    for (let r = 0; r < MAXL; r++) for (let i = 0; i < NS - 1; i++) { const a = (r * NS + i) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    this.geo.setIndex(idx);
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("uv", new THREE.BufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("tone", new THREE.BufferAttribute(this.tn, 1).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("alpha", new THREE.BufferAttribute(this.al, 1).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({
      uniforms: { cA: { value: srgb("#9fd84a") }, cB: { value: srgb("#dcec5a") }, cH: { value: srgb("#f2ffc8") }, cD: { value: srgb("#4e8f2a") }, uB: { value: 1 } },
      vertexShader: `attribute float tone; attribute float alpha; varying vec2 vUv; varying float vT; varying float vA;
        void main(){ vUv = uv; vT = tone; vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `uniform vec3 cA, cB, cH, cD; uniform float uB; varying vec2 vUv; varying float vT; varying float vA;
        ${GLSL_S2L}
        void main(){
          float a = abs(vUv.x - 0.5) * 2.0;                       // 0 = the spine .. 1 = the edge
          float e = max(fwidth(a), 1e-3);
          vec3 fill = mix(cA, cB, vT);
          fill = mix(fill, cH, 0.45 * (1.0 - smoothstep(0.0, 0.45, a)));      // a light core
          float rim = smoothstep(0.62 - e, 0.62 + e, a);
          vec3 c = mix(fill, cD, rim) * uB;
          float k = vA * (1.0 - smoothstep(1.0 - 1.5 * e, 1.0, a));
          if (k < 0.004) discard;
          gl_FragColor = vec4(s2l(c), k);
          #include <colorspace_fragment>
        }`,
      side: THREE.DoubleSide, fog: false, transparent: true, depthWrite: false,
    });
    this.mat.extensions = { ...(this.mat.extensions ?? {}), derivatives: true } as THREE.ShaderMaterial["extensions"];
    this.mesh = new THREE.Mesh(this.geo, this.mat); this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); this.mesh.renderOrder = 3;
    this.root.add(this.mesh);
    const pg = new THREE.PlaneGeometry(1, 1);
    for (let i = 0; i < NPUFF; i++) {
      const m = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: puffTex(i % 3), transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false }));
      m.layers.set(NOINK); m.frustumCulled = false; m.visible = false; m.renderOrder = 2; this.root.add(m); this.puffs.push(m);
    }
    for (let i = 0; i < NICON; i++) {
      const k = (["sock", "fish", "garlic"] as Icon[])[i % 3];
      const m = new THREE.Mesh(pg, new THREE.MeshBasicMaterial({ map: iconTex(k), transparent: true, depthWrite: false, alphaTest: 0.02, side: THREE.DoubleSide, fog: false }));
      m.layers.set(NOINK); m.frustumCulled = false; m.visible = false; m.renderOrder = 4; this.root.add(m); this.icons.push({ m, k });
    }
  }

  // ---------------- screen-space guards (alpha factors) ----------------
  private cs(P: V3) { return new THREE.Vector3(...P).applyMatrix4(this.vInv); }
  private zone(q: THREE.Vector3, Z: Zone, a: number, b: number) {
    const c = this.cs(Z.C);
    if (c.z > -0.05) return 1;
    if (Z.front && -q.z > -c.z + 0.06) return 1;               // behind that thing's card: it hides the smell anyway
    const ux = q.x / -q.z - c.x / -c.z, uy = q.y / -q.z - c.y / -c.z, d = Math.hypot(ux / (Z.rx / -c.z), uy / (Z.ry / -c.z));
    return ss(a, b, d);
  }
  private guard(P: V3, ex = 0): number {
    const q = this.cs(P);
    if (q.z > -0.08) return 0;
    let k = 1;
    this.faces.forEach((Z, i) => { if (!(ex & 1 && i === 0)) k *= this.zone(q, Z, 1.0, 1.3); });
    if (ex & 1) for (const Z of this.soft) k *= this.zone(q, Z, 0.95, 1.15);
    if (!(ex & 2)) for (const Z of this.hands) k *= this.zone(q, Z, 1.0, 1.4);
    for (const Z of this.hips) k *= this.zone(q, Z, 1.0, 1.35);
    // NDC: the watermark corner (x < 600 px, y 140-350 px of 1440 x 2560) + the hook band
    const p = new THREE.Vector3(...P).project(this.cam), px = (p.x + 1) * 720, py = (1 - p.y) * 1280;
    const wx = ss(600, 690, px), wy = Math.max(ss(140, 80, py), ss(350, 430, py));
    k *= 1 - (1 - wx) * (1 - wy);
    if (this.hook > 0) k *= 1 - this.hook * (1 - ss(700, 790, py));
    return k;
  }

  // ---------------- drawing ----------------
  /** write one ribbon from its spine points (constant width w with round caps at both ends; taper narrows it toward the end) */
  private ribbon(pts: V3[], w: number, a: number, tone: number, ex: number, taper = 0) {
    if (a < 0.01 || w < 1e-4 || this.nl >= MAXL) return;
    let Lm = 0; for (let i = 1; i < NS; i++) Lm += len(sub(pts[i], pts[i - 1]));
    const r = this.nl++, cap = Math.min(0.45, (w * 0.5) / Math.max(Lm, 1e-3));
    for (let i = 0; i < NS; i++) {
      const u = i / (NS - 1), P = pts[i], T = nrm(sub(pts[Math.min(NS - 1, i + 1)], pts[Math.max(0, i - 1)])), Sd = nrm(cross(T, nrm(sub(this.camP, P))));
      const ed = Math.min(u, 1 - u), env = ed >= cap ? 1 : Math.sqrt(Math.max(0, 1 - Math.pow(1 - ed / cap, 2)));
      const hw = (w * env * (1 - taper * u)) / 2, o = (r * NS + i) * 2;
      this.pos.set([P[0] - Sd[0] * hw, P[1] - Sd[1] * hw, P[2] - Sd[2] * hw, P[0] + Sd[0] * hw, P[1] + Sd[1] * hw, P[2] + Sd[2] * hw], o * 3);
      this.uv.set([0, u, 1, u], o * 2); this.tn[o] = this.tn[o + 1] = tone;
      this.al[o] = this.al[o + 1] = a * this.guard(P, ex);
    }
  }
  /** one short upright wavy line: from B along D for L metres, waves across (amp, cyc cycles along its length) */
  private line(B: V3, D: V3, L: number, w: number, amp: number, cyc: number, ph: number, a: number, tone: number, ex: number) {
    const S = nrm(cross(D, nrm(sub(this.camP, B)))), pts: V3[] = [];
    for (let i = 0; i < NS; i++) { const u = i / (NS - 1); pts.push(add(add(B, D, u * L), S, amp * Math.sin(TAU * (cyc * u - ph)))); }
    this.ribbon(pts, w, a, tone, ex);
  }
  /** a short wavy DASH along a path segment [u0, u1] (the sniff streams) */
  private dash(path: (u: number) => V3, u0: number, u1: number, w: number, amp: number, ph: number, a: number, tone: number, ex: number) {
    if (u1 <= u0) return;
    const Bs: V3[] = []; for (let i = 0; i < NS; i++) Bs.push(path(u0 + ((u1 - u0) * i) / (NS - 1)));
    const pts = Bs.map((P, i) => { const T = nrm(sub(Bs[Math.min(NS - 1, i + 1)], Bs[Math.max(0, i - 1)])), S0 = nrm(cross(T, nrm(sub(this.camP, P)))); return add(P, S0, amp * Math.sin(TAU * (1.5 * (i / (NS - 1)) - ph))); });
    this.ribbon(pts, w, a, tone, ex, 0.35);
  }
  private puff(C: V3, size: number, a: number, v: number, face: boolean, sq: [number, number], ex: number) {
    if (this.np >= NPUFF) return;
    const k = a * this.guard(C, ex);
    if (k < 0.01 || size < 0.005) return;
    const m = this.puffs[this.np++];
    m.material.map = puffTex(v, face); m.material.opacity = face ? 0.95 * k : 0.82 * k; m.material.color.setScalar(this.dim);
    m.visible = true; m.position.set(...C); m.quaternion.copy(this.cam.quaternion); m.scale.set(size * sq[0], size * sq[1], 1);
  }
  private icon(k: Icon, C: V3, size: number, a: number, ex: number) {
    const I = this.icons.find((x) => x.k === k && !x.m.visible)?.m;
    if (!I) return;
    const g = a * this.guard(C, ex);
    if (g < 0.01 || size < 0.005) return;
    I.visible = true; I.material.opacity = g; I.material.color.setScalar(0.95 * this.dim);
    I.position.set(...add(C, nrm(sub(this.camP, C)), 0.01)); I.quaternion.copy(this.cam.quaternion); I.scale.setScalar(size);
  }
  private group(G: Grp) {
    if (G.a < 0.01 || G.s < 0.01) return;
    const s = G.s, ex = G.ex ?? 0, D = G.dir ?? this.camU;
    if (G.puff) {
      this.puff(G.C, 0.2 * s, G.a, G.v ?? 0, !!G.face, G.sq ?? [1, 1], ex);
      if (G.icon) this.icon(G.icon, add(G.C, D, -0.005 * s), 0.155 * s, G.a, ex);
    }
    const base = G.puff ? add(G.C, D, 0.085 * s) : G.C, S = nrm(cross(D, nrm(sub(this.camP, G.C))));
    for (let k = 0; k < G.n; k++) {
      const off = (k - (G.n - 1) / 2) * 0.052 * s, mid = G.n === 3 && k === 1;
      const B = add(add(base, S, off), D, mid ? 0.012 * s : 0);
      this.line(B, D, (mid ? 0.17 : 0.14) * s, 0.02 * s, 0.014 * s, 1.25, G.ph + 0.12 * k, G.a, G.tone, ex);
    }
  }

  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, dim = 1) {
    this.cam = cam; this.camP = [cam.position.x, cam.position.y, cam.position.z]; this.vInv.copy(cam.matrixWorldInverse);
    const e = cam.matrixWorld.elements;
    this.camR = nrm([e[0], 0, e[2]]); this.camU = [0, 1, 0]; this.camF = nrm([-e[8], 0, -e[10]]);
    this.dim = dim; this.mat.uniforms.uB.value = dim;
    this.nl = 0; this.np = 0;
    for (const p of this.puffs) p.visible = false;
    for (const I of this.icons) I.m.visible = false;
    if (id === 2) this.hq(id, t, f); else this.home(id, t, f);
    this.geo.setDrawRange(0, this.nl * (NS - 1) * 6);
    for (const n of ["position", "uv", "tone", "alpha"]) (this.geo.getAttribute(n) as THREE.BufferAttribute).needsUpdate = true;
  }

  // ---------------- THE NOSE HQ (2): THE SMELL in person, one at a time ----------------
  private hq(id: number, t: number, f: number) {
    const rep = headAt(id, t, "reporter");
    this.faces = [{ C: rep, rx: 0.24, ry: 0.27, front: true }]; this.hands = []; this.hips = []; this.soft = []; this.hook = 0;
    const W0 = add(NOSE, add(NOSTRIL_C[0], [0, -0.05, 0.08]));
    const P: V3[] = [W0, add(NOSE, [-0.62, 1.62, -1.55]), add(NOSE, [-0.6, 1.34, -0.95]), add(NOSE, [BELL_L[0] - 0.14, BELL_L[1] + 0.52, BELL_L[2] + 0.05])];
    WISP_IN.forEach((f0, i) => {
      const f1 = Math.min(f0 + WISP_FLY, i + 1 < WISP_IN.length ? WISP_IN[i + 1] - 1 : 398);
      if (f < f0 || f > f1) return;
      const u = smooth(clamp01(((f - f0) / WISP_FLY) * 1.15)), a = ss(f0, f0 + 4, f) * (1 - ss(f1 - 7, f1, f));
      const C = add(bez(P, u), [0, 0.025 * Math.sin((f - f0) * 0.22), 0]);
      const s = 0.85 + 0.45 * ss(f0, f0 + 8, f);
      this.group({ C, s: s * 1.35, a, ph: (f - f0) / 14, n: 3, puff: true, face: true, tone: 0.35, v: 0 });
    });
  }

  // ---------------- THE LIVING ROOM (1, 3, 4, 5) ----------------
  private home(id: number, t: number, f: number) {
    const S = smellAt(id, t), bean = beanSoles(id, t), H = headAt(id, t), up: V3 = [0, 1, 0], R = this.camR;
    // ---- the guards ----
    this.faces = [{ C: H, rx: BEAN_HEAD_R * 1.25, ry: BEAN_HEAD_R * 1.32, front: true }, { C: headAt(id, t, "cat"), rx: 0.16, ry: 0.15, front: true }];
    if (id === 3) this.faces.push({ C: headAt(id, t, "friend"), rx: 0.25, ry: 0.27, front: true });
    const E = eyesAt(id, t), M = mouthAt(id, t);
    this.soft = [{ C: E, rx: 0.17, ry: 0.06, front: true }, { C: M, rx: 0.07, ry: 0.035, front: true }];
    this.hands = [{ C: handAt(id, t, "R"), rx: 0.13, ry: 0.13, front: false }, { C: handAt(id, t, "L"), rx: 0.13, ry: 0.13, front: false }];
    this.hips = [{ C: add(bean, [0, 0.52, 0]), rx: 0.3, ry: 0.32, front: false }];
    if (id === 3) { const fs = friendSoles(id, t); this.hips.push({ C: add(fs, [0, 0.52, 0]), rx: 0.3, ry: 0.32, front: false }); }
    this.hook = id === 1 ? 1 - ss(HOOK_OUT - 4, HOOK_OUT + 14, f) : id === 5 ? ss(720, 747, f) : 0;
    const wig = (off: number) => lph(f, 34, off);   // the lines' wiggle (34 cycles per loop: loop-safe)

    // ---- RISE: groups rising off each source ----
    const ICONS: Icon[] = ["sock", "fish", "garlic"];
    SMELL_SRC.forEach((src0, i) => {
      const O = add(add(HOME, src0), i === 1 ? [0.2, 0, 0] : [0, 0, 0]);
      const toB = nrm([bean[0] - O[0], 0, bean[2] - O[2]]);
      for (let j = 0; j < 2; j++) {
        const p = lph(f, 8, i * 0.37 + j * 0.5), sc = S.sources * (1 - 0.6 * S.scatter);
        const C = add(add(add(O, up, 0.1 + 0.62 * p), toB, 0.12 * p), R, 0.05 * Math.sin(TAU * (p + i * 0.3)));
        const a = sc * ss(0, 0.16, p) * (1 - ss(0.72, 1, p)), s = (0.55 + 0.5 * smooth(p / 0.4)) * (i === 0 ? 1.1 : 1);
        this.group({ C, s, a, ph: wig(i * 0.2 + j * 0.5), n: 3, puff: true, icon: j === 0 ? ICONS[i] : undefined, tone: [0.1, 0.6, 0.9][i], v: i + j });
      }
    });

    // ---- DRIFT: groups hanging round BEAN, BEHIND his card, at shoulder height and above, out at his sides ----
    const spread = (1 + 0.55 * (1 - S.hug)) * (1 + 1.6 * S.scatter), behind = 0.28;
    const SLOTS: [number, number, number][] = [[-0.62, 1.36, 0], [0.64, 1.12, 0.35], [-0.5, 1.02, 0.6], [0.52, 1.42, 0.8], [-0.72, 1.18, 0.15], [0.74, 1.3, 0.55]];
    SLOTS.forEach(([lx, hy, off], n) => {
      const kk = n < 4 ? 1 : ss(0.9, 1, S.hug);
      if (kk < 0.01) return;
      const p = lph(f, 6, off + n * 0.13), C = add(add(add(bean, R, lx * spread), up, hy + 0.22 * p + 0.25 * S.scatter * (n % 2 ? 1 : -0.4)), this.camF, behind);
      const a = kk * S.sources * (1 - 0.5 * S.scatter) * ss(0, 0.2, p) * (1 - ss(0.7, 1, p));
      this.group({ C, s: 0.75 + 0.25 * p, a, ph: wig(n * 0.29), n: n % 3 ? 3 : 2, puff: n % 2 === 0, tone: n % 2 ? 0.75 : 0.25, v: n });
    });

    // ---- TA-DA (1 + the loop in 5): THE HOST presents a puff above his open palm; it is inhaled in the lungful, then grows back ----
    if (id === 1 || id === 5) {
      const host = id === 1 ? hookAt(id, t).host : endAt(id, t).host;
      const sk = id === 1 ? ss(62, 78, f) * (1 - ss(96, 112, f)) : 0;
      if (host > 0.01) {
        const Hp = handAt(id, t, "R"), Nn = noseAt(id, t);
        const C0 = add(add(Hp, up, 0.15), R, -0.01), C = lerp3(C0, add(Nn, this.camF, -0.05), smooth(sk) * 0.85);
        this.group({ C, s: 1.05 * (1 - sk), a: smooth(host) * (1 - ss(0.6, 0.95, sk)), ph: wig(0.66), n: 3, puff: true, icon: "garlic", tone: 0.85, v: 1, ex: 2 });
      }
    }

    // ---- BOOP (1): a puff with a sock in it sails in and bumps his nose tip on "smell" 25 ----
    if (id === 1 && f >= 2 && f < 60) {
      const Nb = noseAt(id, t), tc = this.camF, T: V3 = add(add(add(Nb, R, -0.078), up, -0.05), tc, -0.03);
      const A0: V3 = add(HOME, add(SMELL_SRC[0], [0, 0.25, 0])), A1: V3 = add(add(bean, R, -0.7), [0, 0.95, 0]), A2: V3 = add(add(bean, R, -0.45), [0, 1.05, 0.25]);
      const u = ss(2, 24, f), bounce = f < 25 ? 0 : ss(25, 50, f);
      let C = bez([A0, A1, A2, T], u);
      if (f >= 25) C = add(add(T, R, -0.34 * bounce - 0.02 * Math.sin(Math.min(1, (f - 25) / 5) * Math.PI)), up, 0.06 * bounce);
      const hit = f >= 24 && f < 32 ? Math.sin(((f - 24) / 8) * Math.PI) : 0;
      const a = ss(2, 7, f) * (1 - ss(46, 59, f));
      this.group({ C, s: 0.66, a, ph: f / 12, n: 2, puff: true, icon: "sock", tone: 0.2, v: 2, sq: [1 - 0.22 * hit, 1 + 0.18 * hit], ex: 1 });
    }

    // ---- SNIFF (1): the proud lungful pulls the presented puff's smell as 3 converging wavy lanes INTO his nostril (58-89; ONE side only:
    // from the puff above his palm, screen-left; thinning as they go in, ending AT the nostril: never a two-sided mustache) ----
    if (id === 1 && f >= 58 && f < 90) {
      const Ns = noseAt(id, t), Hp = handAt(id, t, "R"), env = ss(58, 64, f) * (1 - ss(80, 89, f));
      const A0 = add(add(Hp, up, 0.17), R, -0.02), Nt = add(add(add(Ns, R, -0.035), up, -0.012), this.camF, -0.04);
      for (let lane = -1; lane <= 1; lane++) {
        const Mid = add(add(lerp3(A0, Nt, 0.5), up, -0.045 + 0.03 * lane), R, 0);
        const Pl: V3[] = [add(A0, up, 0.045 * lane), Mid, Nt], path = (u: number) => bez(Pl, u);
        for (let k = 0; k < 3; k++) {
          const u = fr((f - 58) / 12 + k / 3 + lane * 0.11), w = 0.026 * (1 - 0.55 * u), a = env * ss(0, 0.1, u) * (1 - ss(0.86, 0.99, u));
          this.dash(path, Math.max(0, u - 0.24), u, w, 0.01, f / 6 + k * 0.3, a, lane === 0 ? 0.7 : 0.2, 1 | 2);
        }
      }
    }

    // ---- WALL (3): a bank of puffs + lines rolls in from behind BEAN (screen-right), arcs OVER both heads and wraps round THE FRIEND's free
    // side (screen-left), HELD a hand's width off his face; on "instantly" it blasts past him to screen-left (out of the door) ----
    if (id === 3 && S.wall > 1e-3) {
      const Fh = headAt(id, t, "friend"), front = keys(f, [[538, 0], [560, 0.94], [568, 1], [580, 1.9]])[0], bl = turnAt(id, t).blast, F = this.camF;
      const TG: [number, number][] = [[-0.38, 0.02], [-0.35, 0.27], [-0.38, -0.24], [-0.14, 0.4], [0.13, 0.42], [-0.6, 0.12], [-0.58, -0.14], [0.38, 0.36], [0.62, 0.3]];
      TG.forEach(([tx, ty], m) => {
        const T = add(add(add(Fh, R, tx), up, ty), F, -0.12), S0 = add(add(add(Fh, R, 1.15 + 0.12 * (m % 3)), up, 0.25 + 0.5 * ty), F, 0.35);
        const Out = add(add(add(Fh, R, tx - 1.35), up, ty + 0.18), F, 0.25);
        const lag = (m % 4) * 0.06, u = clamp01((front - lag) / (1 - lag));
        let C = bez([S0, add(lerp3(S0, T, 0.5), up, 0.25), T], smooth(u));
        if (front > 1) C = lerp3(T, Out, smooth(clamp01((front - 1 - lag) / 0.7)));
        C = add(C, [0, 0.025 * Math.sin(f * 0.21 + m * 1.7), 0]);
        const a = S.wall * ss(0, 0.2, u) * (1 - ss(1.3, 1.75, front - lag));
        this.group({ C, s: 1.1 + 0.15 * (m % 2) + 0.2 * bl, a, ph: f / 11 + m * 0.3, n: m % 3 === 1 ? 2 : 3, puff: m % 3 !== 2, icon: m === 3 ? "sock" : m === 6 ? "garlic" : undefined, tone: m % 2 ? 0.8 : 0.2, v: m });
      });
    }

    // ---- RING (4 + the start of 5): small puffs + lines orbit in a flat ring ABOVE his head ----
    if ((id === 4 || id === 5) && S.ring > 1e-3) {
      const Hl = headAt(id, Math.max(0, t - 0.17)), Rr = (0.36 + 0.4 * (1 - S.ring)) * (id === 5 ? 1 + 1.5 * S.scatter : 1), cy = Hl[1] + BEAN_HEAD_R * 1.45;
      for (let m = 0; m < 6; m++) {
        const ang = f * 0.075 + (m / 6) * TAU, C: V3 = [Hl[0] + Math.cos(ang) * Rr, cy + 0.02 * Math.sin(ang * 2 + f * 0.1), Hl[2] + Math.sin(ang) * Rr * 0.8];
        const depth = 0.75 + 0.25 * Math.sin(ang);   // (the back of the ring a touch smaller: reads as a ring)
        this.group({ C, s: 0.62 * depth * S.ring + 0.02, a: S.ring, ph: f / 10 + m * 0.4, n: 2, puff: m % 2 === 0, tone: m % 2 ? 0.85 : 0.15, v: m });
      }
    }
  }
}
