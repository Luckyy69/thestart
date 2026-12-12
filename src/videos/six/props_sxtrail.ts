// OWNER: agent b (interior / props + overlays). THE MOTION TRAILS of "Foot Six" (the KEY VISUAL: it must read INSTANTLY at phone size).
// Every trail is a FLAT LIGHT-PEN STROKE lying in story's TRAIL PLANE (never a tube): a ribbon of crisp capsule DASHES (an ink edge, a
// vivid colour body, a white-hot centre line) over a soft additive glow, drawn by one premultiplied shader. All geometry comes from story:
// footAt(id, t).tip / sixAt(id, t).tip are the EXACT points the cast puts BEAN's toe tip / index fingertip on; a trail is the curve of PAST
// tips (tip(f - k)), an arrowhead rides the path just AHEAD of the tip, so nothing ever drifts.
//   THE FOOT (every room shot while footAt.trail > 0): a bold comet over the last ~0.8 revolution (dashes anchored to the circle's angle,
//     so they are "painted" in place), tapering to a faint tail, + a faint dotted ghost of the full circle, + ONE BIG CURVED ARROWHEAD just
//     AHEAD of the toe (clear of the sock), following the circle. THE FLIP (footAt.arrow 288-297): the arrowhead's length squashes through
//     0 at the toe (edge-on) and grows out the other way with a boing overshoot, cyan -> red-pink as it passes 0 (each comet dash keeps the
//     colour of the direction it was painted in); a spark burst on the flip. The stall (236-292): the comet scribbles + warning sparks.
//     "this" 26: the stroke flares; "clockwise" 137: the arrowhead pulses.
//   THE SIX (shot 1 RIGHT hand gold, shot 3 LEFT hand lime): the stem + the first bowl loop stay painted (a steady glow) so the whole "6"
//     reads; the freshest stroke is brighter; a small arrowhead leads the fingertip (CCW on the bowl).
//   THE LINK BEADS (shot 3, twistAt.link 597-640): 9 separate glowing orange beads (flat discs, never a tube) arcing OUTSIDE his right leg
//     from chairAt.gripR to footAt.tip, popping in one after another, with a brass PADLOCK icon in the middle; pulses on 611 + 618.
// Rules kept: NOINK; nothing under the hook text 0-75 (the foot circle is low), nothing in the watermark corner, never over a face; loop-safe
// (a pure function of footAt / hookAt: 752 -> 0).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";
import { SHOTS, FPS, V3, SX_PAL, footAt, sixAt, twistAt, hookAt, FOOT_C, FOOT_R, FOOT_REST, TRAIL_U, clamp01, wob, hash2, smooth, RING_P } from "./story";
import { chairAt } from "./body";

const INK = "#241726";
/** the trail plane's normal (toward the front cameras) */
const NRM = new THREE.Vector3().crossVectors(new THREE.Vector3(...TRAIL_U), new THREE.Vector3(0, 1, 0)).normalize();
/** the glow's geometric half width = core half width x G */
const G = 3.0;

// ---------------- the stroke shader (premultiplied: the core over, the glow added) ----------------
const strokeMat = () => new THREE.ShaderMaterial({
  uniforms: { uInk: { value: new THREE.Color(INK) }, uInkW: { value: 0.0 }, uGlow: { value: 0.8 } },
  vertexShader: /* glsl */ `attribute vec4 aC; attribute vec4 aD; varying vec4 vC; varying vec4 vD;
    void main() { vC = aC; vD = aD; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
  fragmentShader: /* glsl */ `uniform vec3 uInk; uniform float uInkW; uniform float uGlow; varying vec4 vC; varying vec4 vD;
    void main() {
      float hw = max(vD.z, 1e-5), x = abs(vD.y) * hw * ${G.toFixed(1)}, per = vD.w, field;
      if (per > 0.0) {
        float duty = fract(per * 1000.0), P = floor(per * 1000.0) / 1000000.0;   // packed: period (um) + duty
        float a = fract(vD.x / P) * P, dl = duty * P;
        float da = a < dl ? min(a, dl - a) : -min(a - dl, P - a);
        field = hw - length(vec2(max(hw - da, 0.0), x));
      } else field = hw - x;
      float aa = max(fwidth(field), 1e-6);
      float body = smoothstep(-aa, aa, field);
      float inkW = min(uInkW, hw * 0.45);
      float ink = inkW > 0.0 ? 1.0 - smoothstep(inkW - aa, inkW + aa, field) : 0.0;
      float hot = smoothstep(hw * 0.6 - aa, hw * 0.6 + aa, field);
      vec3 col = vC.rgb;
      vec3 c = mix(col, vec3(1.0) * max(1.2, max(col.r, max(col.g, col.b))), hot * 0.75);
      c = mix(c, uInk, ink * 0.9);
      float gw = hw * ${G.toFixed(1)} * 0.42;
      float glow = exp(-pow(max(-field, 0.0) / gw, 2.0)) * (1.0 - body) * uGlow;
      float A = vC.a;
      gl_FragColor = vec4(c * body * A + col * glow * A * 0.9, body * A);
    }`,
  transparent: true, depthWrite: false, depthTest: false, blending: THREE.CustomBlending,
  blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
  side: THREE.DoubleSide, fog: false, toneMapped: false,
});
/** pack a dash period (m) + duty (0..1) into one float (0 = solid) */
const dash = (per: number, duty: number) => Math.round(per * 1e6) / 1000 + Math.min(0.99, duty) / 1000;

type SP = { p: V3; hw: number; c: THREE.Color; a: number; s: number };
/** a flat ribbon mesh in the trail plane, rebuilt per frame from strips of points */
class Ribbon {
  mesh: THREE.Mesh; private pos: Float32Array; private ac: Float32Array; private ad: Float32Array; private idx: Uint32Array;
  private nv = 0; private ni = 0; private geo = new THREE.BufferGeometry();
  private T = new THREE.Vector3(); private P = new THREE.Vector3();
  constructor(private maxV: number, order: number) {
    this.pos = new Float32Array(maxV * 3); this.ac = new Float32Array(maxV * 4); this.ad = new Float32Array(maxV * 4); this.idx = new Uint32Array(maxV * 3);
    this.geo.setAttribute("position", new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("aC", new THREE.BufferAttribute(this.ac, 4).setUsage(THREE.DynamicDrawUsage));
    this.geo.setAttribute("aD", new THREE.BufferAttribute(this.ad, 4).setUsage(THREE.DynamicDrawUsage));
    this.geo.setIndex(new THREE.BufferAttribute(this.idx, 1).setUsage(THREE.DynamicDrawUsage));
    this.mesh = new THREE.Mesh(this.geo, strokeMat()); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = order;
  }
  begin() { this.nv = 0; this.ni = 0; }
  /** one connected strip; per = a packed dash (0 = solid) */
  strip(pts: SP[], per: number) {
    const n = pts.length;
    if (n < 2 || this.nv + 2 * n > this.maxV) return;
    const v0 = this.nv;
    for (let i = 0; i < n; i++) {
      const a = pts[Math.max(0, i - 1)].p, b = pts[Math.min(n - 1, i + 1)].p, q = pts[i];
      this.T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
      if (this.T.lengthSq() < 1e-14) this.T.set(0, 1, 0);
      this.P.crossVectors(NRM, this.T).normalize();
      const w = q.hw * G;
      for (const sg of [1, -1]) {
        const k = this.nv++;
        this.pos[k * 3] = q.p[0] + this.P.x * w * sg; this.pos[k * 3 + 1] = q.p[1] + this.P.y * w * sg; this.pos[k * 3 + 2] = q.p[2] + this.P.z * w * sg;
        this.ac[k * 4] = q.c.r; this.ac[k * 4 + 1] = q.c.g; this.ac[k * 4 + 2] = q.c.b; this.ac[k * 4 + 3] = q.a;
        this.ad[k * 4] = q.s; this.ad[k * 4 + 1] = sg; this.ad[k * 4 + 2] = q.hw; this.ad[k * 4 + 3] = per;
      }
    }
    for (let i = 0; i < n - 1; i++) { const a = v0 + 2 * i; this.idx.set([a, a + 2, a + 1, a + 1, a + 2, a + 3], this.ni); this.ni += 6; }
  }
  end() {
    for (const k of ["position", "aC", "aD"]) (this.geo.getAttribute(k) as THREE.BufferAttribute).needsUpdate = true;
    this.geo.index!.needsUpdate = true; this.geo.setDrawRange(0, this.ni);
    this.mesh.visible = this.ni > 0;
  }
}

/** a flat filled ARROWHEAD in the trail plane: three stacked polygons (ink rim, colour, white-hot core), rebuilt per frame */
class Head {
  root = new THREE.Group(); private layers: { m: THREE.Mesh; mat: THREE.MeshBasicMaterial }[] = [];
  constructor(order: number, depth = false) {
    for (let i = 0; i < 3; i++) {
      const mat = new THREE.MeshBasicMaterial({ color: INK, transparent: true, depthWrite: false, depthTest: depth, side: THREE.DoubleSide, fog: false, toneMapped: i === 0 });
      const m = new THREE.Mesh(new THREE.BufferGeometry(), mat); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order + i;
      this.layers.push({ m, mat }); this.root.add(m);
    }
    this.root.visible = false;
  }
  private P = new THREE.Vector3(); private T = new THREE.Vector3();
  /** the outline of a centre line C (base -> tip) with half widths w, inflated by e (the ends extended too) */
  private outline(C: V3[], w: number[], e: number): V3[] {
    const n = C.length, L: V3[] = [], R: V3[] = [];
    const side = (i: number) => {
      const a = C[Math.max(0, i - 1)], b = C[Math.min(n - 1, i + 1)];
      this.T.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(); this.P.crossVectors(NRM, this.T).normalize();
      return { P: this.P.clone(), T: this.T.clone() };
    };
    for (let i = 0; i < n; i++) {
      const { P, T } = side(i), k = w[i] + e, ext = i === 0 ? -e : i === n - 1 ? e * 1.8 : 0, c: V3 = [C[i][0] + T.x * ext, C[i][1] + T.y * ext, C[i][2] + T.z * ext];
      L.push([c[0] + P.x * k, c[1] + P.y * k, c[2] + P.z * k]); R.push([c[0] - P.x * k, c[1] - P.y * k, c[2] - P.z * k]);
    }
    return [...L, ...R.reverse()];
  }
  set(C: V3[], w: number[], c: THREE.Color, a: number) {
    if (C.length < 3 || a < 0.01) { this.root.visible = false; return; }
    this.root.visible = true;
    const specs: [number, number, THREE.Color][] = [[0.0045, 1, new THREE.Color(INK)], [0, 1, c], [-1, 1, new THREE.Color(1.3, 1.3, 1.3)]];
    specs.forEach(([e, , cc], i) => {
      const ww = e >= 0 ? w : w.map((x) => x * 0.2), CC = e >= 0 ? C : C.slice(0, Math.max(3, Math.round(C.length * 0.8)));
      const O = this.outline(CC, ww.slice(0, CC.length), Math.max(0, e));
      const o0 = O[0], U = TRAIL_U;
      const v2 = O.map((p) => new THREE.Vector2((p[0] - o0[0]) * U[0] + (p[2] - o0[2]) * U[2], p[1] - o0[1]));
      const tri = THREE.ShapeUtils.triangulateShape(v2, []);
      const pos = new Float32Array(O.flat()), idx = tri.flat();
      const g = this.layers[i].m.geometry; g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setIndex(idx);
      this.layers[i].mat.color.copy(cc); this.layers[i].mat.opacity = Math.min(1, a) * (i === 2 ? 0.45 : 1);
    });
  }
}

// ---------------- colours (linear; the cores a touch HDR so they bloom) ----------------
const col = (hex: string, k = 1) => new THREE.Color(hex).multiplyScalar(k);
const C_CW = col(SX_PAL.footTrail, 1.15), C_CCW = col(SX_PAL.arrowFlip, 1.15), C_SIX = col(SX_PAL.sixTrail, 1.15), C_SIXL = col(SX_PAL.sixTrailL, 1.1);
const C_HALO = new THREE.Color(0x120a18), C_SPARK = col("#fff6d0", 2.2), C_WARN = col("#ff7a3a", 2.0), C_FLIP = col(SX_PAL.arrowFlip, 2.2);

// ---------------- sprites (sparkles, beads, the padlock icon) ----------------
const rrp = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
const starTex = () => ctex("sx_star", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.18, "rgba(255,255,255,0.6)"); gr.addColorStop(0.5, "rgba(255,255,255,0.06)"); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "#ffffff"; g.beginPath();
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, r = i % 2 ? 8 : 60; g.lineTo(64 + r * Math.cos(a), 64 + r * Math.sin(a)); }
  g.closePath(); g.fill();
});
const beadTex = () => ctex("sx_bead", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 60, 128, 128, 128); gr.addColorStop(0, "rgba(255,170,70,0.65)"); gr.addColorStop(1, "rgba(255,150,50,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = INK; g.beginPath(); g.arc(128, 128, 72, 0, Math.PI * 2); g.fill();
  const b = g.createRadialGradient(110, 108, 4, 128, 128, 60); b.addColorStop(0, "#fff4d0"); b.addColorStop(0.35, "#ffb24a"); b.addColorStop(1, "#ff7a1a");
  g.fillStyle = b; g.beginPath(); g.arc(128, 128, 60, 0, Math.PI * 2); g.fill();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.ellipse(106, 104, 16, 11, -0.6, 0, Math.PI * 2); g.fill();
});
const lockIconTex = () => ctex("sx_lockicon", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 150, 60, 128, 150, 128); gr.addColorStop(0, "rgba(255,190,90,0.6)"); gr.addColorStop(1, "rgba(255,170,60,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.lineCap = "round"; g.lineWidth = 34; g.strokeStyle = INK; g.beginPath(); g.moveTo(86, 140); g.lineTo(86, 104); g.arc(128, 104, 42, Math.PI, 0); g.lineTo(170, 140); g.stroke();
  g.lineWidth = 17; g.strokeStyle = "#e8e0d0"; g.beginPath(); g.moveTo(86, 136); g.lineTo(86, 104); g.arc(128, 104, 42, Math.PI, 0); g.lineTo(170, 136); g.stroke();
  rrp(g, 50, 122, 156, 114, 24); g.fillStyle = INK; g.fill();
  rrp(g, 61, 133, 134, 92, 16); const b = g.createLinearGradient(0, 133, 0, 225); b.addColorStop(0, "#ffe07a"); b.addColorStop(1, "#d89a2a"); g.fillStyle = b; g.fill();
  g.fillStyle = INK; g.beginPath(); g.arc(128, 168, 13, 0, Math.PI * 2); g.fill(); g.fillRect(122, 172, 12, 30);
});
const sprite = (map: THREE.Texture, additive: boolean) => {
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: true, depthWrite: false, depthTest: false, fog: false, toneMapped: !additive, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }));
  s.layers.set(NOINK); s.frustumCulled = false; s.renderOrder = 10; s.visible = false; return s;
};

// ---------------- path helpers ----------------
const V = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const dist = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
/** the foot circle's centre + radius (exactly story footAt's) */
const footCircle = (id: number, t: number) => {
  const F = footAt(id, t), l = clamp01(F.lift) + Math.max(0, F.lift - 1), a = F.amp * clamp01(F.lift);
  return { c: V(FOOT_REST, FOOT_C, l), r: FOOT_R * a, F };
};
/** a point on a foot circle (centre c, radius r) at story's angle th */
const onCircle = (c: V3, r: number, th: number): V3 => [c[0] + r * Math.cos(th) * TRAIL_U[0], c[1] + r * Math.sin(th), c[2] + r * Math.cos(th) * TRAIL_U[2]];
/** points along a path fn(frame) AHEAD of frame f, from arc length d0 to d1 (n samples) */
const ahead = (fn: (fk: number) => V3, f: number, d0: number, d1: number, n: number): V3[] => {
  const out: V3[] = [];
  let prev = fn(f), L = 0, want = 0;
  const tgt = (i: number) => d0 + ((d1 - d0) * i) / (n - 1);
  for (let step = 1; step < 600 && want < n; step++) {
    const q = fn(f + step * 0.25), dl = dist(prev, q);
    while (want < n && L + dl >= tgt(want)) { out.push(V(prev, q, dl > 0 ? (tgt(want) - L) / dl : 0)); want++; }
    L += dl; prev = q;
  }
  return out;
};
const inPlane = (p: V3, dx: number, dy: number): V3 => [p[0] + dx * TRAIL_U[0], p[1] + dy, p[2] + dx * TRAIL_U[2]];

const N_SPARK = 20, N_LINK = 9;
type Spark = (p: V3, size: number, c: THREE.Color, a: number) => void;

export class Trails {
  root = new THREE.Group();
  private rib = new Ribbon(3200, 7); private ribHi = new Ribbon(1200, 9); private footHead = new Head(12); private sixHead = new Head(12, true); private flipHead = new Head(12); // (QA fix B6) the six's head stays BEHIND the drawing hand
  private sparks: THREE.Sprite[] = []; private beads: THREE.Sprite[] = []; private lock = sprite(lockIconTex(), false);
  constructor() {
    this.root.add(this.rib.mesh, this.ribHi.mesh, this.lock, this.footHead.root, this.sixHead.root, this.flipHead.root);
    for (let i = 0; i < N_SPARK; i++) { const s = sprite(starTex(), true); this.sparks.push(s); this.root.add(s); }
    for (let i = 0; i < N_LINK; i++) { const s = sprite(beadTex(), false); this.beads.push(s); this.root.add(s); }
  }
  update(id: number, t: number, f: number) {
    const home = SHOTS[id - 1].place === "home";
    this.root.visible = home;
    if (!home) return;
    this.rib.begin(); this.ribHi.begin(); this.footHead.root.visible = false; this.sixHead.root.visible = false; this.flipHead.root.visible = false;
    let ns = 0;
    const spark: Spark = (p, size, c, a) => {
      if (ns >= N_SPARK || a <= 0.01 || size <= 0.002) return;
      const s = this.sparks[ns++]; s.visible = true; s.position.set(...p); s.scale.setScalar(size);
      const m = s.material as THREE.SpriteMaterial; m.color.copy(c); m.opacity = Math.min(1, a); m.rotation = (p[0] * 37 + p[1] * 53) % 6.28;
    };
    this.foot(id, t, f, spark);
    this.six(id, t, f, spark);
    this.links(id, t, f);
    for (let i = ns; i < N_SPARK; i++) this.sparks[i].visible = false;
    this.rib.end(); this.ribHi.end();
  }

  // ---------------- THE FOOT: the comet + the ghost circle + THE BIG ARROWHEAD ----------------
  private foot(id: number, t: number, f: number, spark: Spark) {
    const { c, r, F } = footCircle(id, t);
    if (F.trail <= 0.01 || r < 0.004) return;
    const H = hookAt(id, t), flare = H.flare, pulse = H.proud;
    const TR = F.trail, hw0 = 0.0115 * (1 + 0.4 * flare), circ = 2 * Math.PI * FOOT_R, DASH = dash(0.034, 0.56), SOLID_K = 12;
    // the comet: the past tips over ~34 frames (0.5-frame steps), head -> tail
    const NK = 68, pts: SP[] = [], ccw: boolean[] = [];
    for (let k = 0; k <= NK; k++) {
      const fk = f - k * 0.5, Fk = footAt(id, fk / FPS), u = k / NK;
      const back = ccw.length ? ccw[ccw.length - 1] : false;
      const v = Fk.turns - footAt(id, (fk - 0.5) / FPS).turns, isCcw = Math.abs(v) < 1e-6 ? back : v < 0;
      let p = Fk.tip;
      if (Fk.stall > 0.01 && k > 0) { // the scribble: a wobble painted at fk, growing with age
        const w = Fk.stall * 0.009 * smooth(k / 8) * Math.sin(fk * 0.95 + Math.sin(fk * 0.37) * 2.0);
        const dc: V3 = [p[0] - c[0], p[1] - c[1], p[2] - c[2]], L = Math.hypot(...dc) || 1;
        p = [p[0] + (dc[0] / L) * w, p[1] + (dc[1] / L) * w, p[2] + (dc[2] / L) * w];
      }
      ccw.push(isCcw);
      pts.push({ p, hw: hw0 * (1 - 0.45 * u), c: isCcw ? C_CCW : C_CW, a: TR * Math.min(1, 1.6 * Math.pow(1 - u, 1.2)) * Math.pow(clamp01(Fk.amp * clamp01(Fk.lift)), 4), s: Fk.turns * circ });
    }
    // (QA fix A3) a DASHED light-pen stroke (never a solid tube): the freshest ~6 frames solid, the rest dashes painted in place; split where the
    // painted direction changes (no colour smear across the switch)
    const flush = (run: SP[], k0: number) => {
      if (run.length < 2) return;
      if (k0 >= SOLID_K) { this.rib.strip(run, DASH); return; }
      const cut = Math.min(run.length, SOLID_K - k0 + 1);
      this.rib.strip(run.slice(0, cut), 0);
      if (cut < run.length) this.rib.strip(run.slice(cut - 1), DASH);
    };
    let run: SP[] = [pts[0]], k0 = 0;
    for (let i = 1; i < pts.length; i++) {
      if (ccw[i] !== ccw[i - 1]) { run.push({ ...pts[i], c: run[0].c }); flush(run, k0); run = [{ ...pts[i - 1], c: pts[i].c }]; k0 = i - 1; }
      run.push(pts[i]);
    }
    flush(run, k0);
    // the faint dotted ghost of the full circle
    const ghost: SP[] = [], gc = F.arrow < 0 ? C_CCW : C_CW;
    for (let i = 0; i <= 96; i++) { const th = (i / 96) * Math.PI * 2; ghost.push({ p: onCircle(c, r, th), hw: 0.005, c: gc, a: 0.5 * TR, s: (th / (2 * Math.PI)) * circ }); }
    this.rib.strip(ghost, dash(circ / 30, 0.45));
    // (QA fix A3 / B8) THE ARROWHEAD: a BIG, crisp, classic STRAIGHT triangle on the tangent, just ahead of the toe (clear of the sock); its
    // length scale g = footAt.arrow: THE FLIP squashes it flat (edge-on: a bar across the path) and it grows out the other way, 1.4x big
    // after the flip (297-320) with a boing
    let g = F.arrow;
    if (id === 1 && f >= 297) g *= 1 + 0.32 * Math.exp(-(f - 297) / 5) * Math.sin((f - 297) * 0.85);
    const big = id === 1 ? 1 + 0.4 * Math.max(0, Math.min(1, (f - 292) / 5)) * (1 - smooth((f - 312) / 14)) : 1;
    const amp = r / FOOT_R, pk = (1 + 0.35 * pulse + 0.25 * flare) * big;
    const gap = 0.07 * amp, len = 0.12 * amp * pk, Hb = 0.058 * amp * pk;
    const ac = (g >= 0 ? C_CW : C_CCW).clone().multiplyScalar(1.1);
    if (TR > 0.01 && amp > 0.05) {
      const rr = Math.max(r, 1e-3), sg = g >= 0 ? 1 : -1, thB = F.th - (sg * gap * Math.min(1, 1.5 * Math.abs(g))) / rr, B0 = onCircle(c, r, thB); // (the base slides onto the toe as it squashes: no jump at the flip)
      // the direction of motion at the base (CW = th decreasing), in the trail plane
      const B1 = onCircle(c, r, thB - sg * 0.02), tl = dist(B0, B1) || 1, T: V3 = [(B1[0] - B0[0]) / tl, (B1[1] - B0[1]) / tl, (B1[2] - B0[2]) / tl];
      const L = len * Math.max(0.04, Math.abs(g)), C: V3[] = [], w: number[] = [], nA = 6;
      for (let i = 0; i <= nA; i++) { const u = i / nA; C.push([B0[0] + T[0] * L * u, B0[1] + T[1] * L * u, B0[2] + T[2] * L * u]); w.push(Math.max(0.0008, Hb * (1 - u))); }
      this.footHead.set(C, w, ac, TR);
      // the short neck joining the toe to the arrowhead (the stroke runs on through the toe into the head)
      const neck: SP[] = [];
      for (let i = 0; i <= 6; i++) { const th = F.th + (thB - F.th) * (i / 6) * 1.02; neck.push({ p: onCircle(c, r, th), hw: hw0, c: ac, a: TR, s: 0 }); }
      this.rib.strip(neck, 0);
    }
    // THE FLIP "↺" (290-318): a big dashed red-pink sweep round the OUTSIDE of the circle, counter-clockwise, with its own arrowhead
    if (id === 1 && f >= 290 && f < 320) {
      const k = smooth((f - 290) / 9), fade = 1 - smooth((f - 308) / 12), R2 = r * 1.42, th0 = F.th + 0.5, sweep = 4.2 * k;
      const arc: SP[] = [];
      for (let i = 0; i <= 40; i++) { const th = th0 + (sweep * i) / 40; arc.push({ p: onCircle(c, R2, th), hw: 0.012 * (0.5 + 0.5 * i / 40), c: C_CCW, a: fade * (0.35 + 0.65 * i / 40), s: (th * R2) }); }
      if (sweep > 0.05) this.rib.strip(arc, dash(0.04, 0.6));
      const thE = th0 + sweep, E0 = onCircle(c, R2, thE), E1 = onCircle(c, R2, thE + 0.02), el = dist(E0, E1) || 1, Te: V3 = [(E1[0] - E0[0]) / el, (E1[1] - E0[1]) / el, (E1[2] - E0[2]) / el];
      const Ce: V3[] = [], we: number[] = [], Lh = 0.1 * k;
      for (let i = 0; i <= 6; i++) { const u = i / 6; Ce.push([E0[0] + Te[0] * Lh * u, E0[1] + Te[1] * Lh * u, E0[2] + Te[2] * Lh * u]); we.push(Math.max(0.0008, 0.05 * k * (1 - u))); }
      if (k > 0.05) this.flipHead.set(Ce, we, C_CCW.clone().multiplyScalar(1.1), fade);
    }
    // sparkles off the head (seeded per 3-frame birth bucket: a pure function of f)
    for (let j = 0; j < 4; j++) {
      const b = Math.floor(f / 3) * 3 - 3 * j, age = f - b, h1 = hash2(b, 7.1 + id), h2 = hash2(b, 3.3);
      const p0 = footAt(id, b / FPS).tip;
      spark(inPlane(p0, ((h1 - 0.5) * 0.06 * age) / 12, ((h2 - 0.3) * 0.05 * age) / 12), (0.045 + 0.03 * h2) * (1 - age / 13) * (1 + flare), C_SPARK, TR * (1 - age / 13));
    }
    if (F.stall > 0.05) for (let j = 0; j < 3; j++) { // warning sparks flying off the stalling foot
      const b = Math.floor(f / 2) * 2 - 2 * j, age = f - b, a = hash2(b, 11.7) * Math.PI * 2, d = 0.012 * age;
      spark(inPlane(footAt(id, b / FPS).tip, Math.cos(a) * d, Math.sin(a) * d), 0.05 * (1 - age / 7), C_WARN, F.stall * (1 - age / 7));
    }
    const burst = flare > 0.05 ? flare : id === 1 && f >= 290 && f < 306 ? wob(f, 290, 1, 5) : 0;
    if (burst > 0.05) { // the "this" flare / the flip burst
      const R0 = 0.06 + 0.16 * (1 - burst), nb = flare > 0.05 ? 6 : 8;
      for (let j = 0; j < nb; j++) { const a = (j / nb) * Math.PI * 2 + 0.4; spark(inPlane(F.tip, Math.cos(a) * R0, Math.sin(a) * R0), (flare > 0.05 ? 0.075 : 0.11) * burst, flare > 0.05 ? C_SPARK : C_FLIP, burst); }
    }
  }

  // ---------------- THE SIX ----------------
  private six(id: number, t: number, f: number, spark: Spark) {
    if (id !== 1 && id !== 3) return;
    const S = sixAt(id, t), s0 = id === 1 ? 221 : 527;
    if (S.trail <= 0.01 || f <= s0) return;
    const TA = S.trail;
    const base = S.side === "L" ? C_SIXL : C_SIX, hot = base.clone().multiplyScalar(1.2), tipAt = (fk: number) => sixAt(id, Math.max(s0, fk) / FPS).tip;
    const grow = smooth((f - s0) / 3);
    // the painted 6: the stem + one full bowl loop (then held); (QA fix A3 / A5) BIG, DASHED light-pen dashes (arc-length anchored) over a
    // soft dark halo (contrast on any background)
    const fEnd = Math.min(f, s0 + 14 + RING_P + 1.5), pts: SP[] = [];
    let s = 0, prev = tipAt(s0);
    for (let fk = s0; ; fk = Math.min(fk + 0.5, fEnd)) {
      const p = tipAt(fk); s += dist(prev, p); prev = p;
      pts.push({ p, hw: 0.017, c: base, a: 0.97 * TA, s });
      if (fk >= fEnd) break;
    }
    // (QA fix B6) the light-pen trail lies OVER his arm (it reads as a whole "6"), but it clears away round the drawing hand so the
    // INDEX + thumb always read ON the 6
    const now = S.tip, clr = (p: V3) => (S.up > 0.05 ? 0.12 + 0.88 * smooth((dist(p, now) - 0.03) / 0.1) : 1);
    const D6 = dash(0.036, 0.62);
    this.rib.strip(pts.map((q) => ({ ...q, hw: 0.027, c: C_HALO, a: 0.3 * TA * clr(q.p) })), D6);
    this.rib.strip(pts.map((q) => ({ ...q, a: q.a * clr(q.p) })), D6);
    // the arrowhead just ahead of the fingertip, along the path it is about to draw
    const A = ahead(tipAt, f, 0.04, 0.13, 8);
    if (A.length > 2) {
      this.sixHead.set(A, A.map((_, i) => Math.max(0.0008, 0.048 * (1 - i / (A.length - 1)) * grow)), hot, grow * TA);
      const neck: SP[] = [tipAt(f), ...ahead(tipAt, f, 0.004, 0.04, 4)].map((p) => ({ p, hw: 0.018, c: hot, a: grow * TA, s: 0 }));
      this.ribHi.strip(neck, 0);
    }
    for (let j = 0; j < 2; j++) {
      const b = Math.floor(f / 4) * 4 - 4 * j, age = f - b, h1 = hash2(b, 21.3 + id);
      if (b < s0) continue;
      spark(inPlane(tipAt(b), (h1 - 0.5) * 0.04, (-0.01 * age) / 8), 0.04 * (1 - age / 9), C_SPARK, 1 - age / 9);
    }
  }

  // ---------------- THE LINK BEADS (3) ----------------
  private links(id: number, t: number, f: number) {
    for (const b of this.beads) b.visible = false;
    this.lock.visible = false;
    const Tw = twistAt(id, t);
    if (id !== 3 || Tw.link <= 0.01) return;
    const A = chairAt(id, t).gripR, B = footAt(id, t).tip;
    // a quadratic arc bowing OUT past his right leg (screen-left) and a touch forward
    const M: V3 = [(A[0] + B[0]) / 2 + 0.03, (A[1] + B[1]) / 2 + 0.05, (A[2] + B[2]) / 2 + 0.22];
    const q = (u: number): V3 => {
      const a = (1 - u) * (1 - u), b = 2 * (1 - u) * u, c = u * u;
      return [a * A[0] + b * M[0] + c * B[0], a * A[1] + b * M[1] + c * B[1], a * A[2] + b * M[2] + c * B[2]];
    };
    const fade = Math.min(1, Tw.link), pulse = wob(f, 611, 1, 5) + wob(f, 618, 1, 5) + wob(f, 599, 0.6, 6);
    const popS = (x: number) => { const p = Math.max(0, Math.min(1.15, x)); return p > 1 ? 2.15 - p : p; };
    for (let k = 0; k < N_LINK; k++) {
      const u = (k + 0.5) / N_LINK;
      if (Math.abs(u - 0.5) < 0.12) { this.beads[k].visible = false; continue; } // the padlock icon sits in the middle
      const sc = popS((f - (597 + k * 0.9)) / 3) * fade, wave = f < 640 ? 0.15 * Math.max(0, Math.sin((f - 597) * 0.45 - k * 0.9)) : 0;
      const s = this.beads[k]; s.visible = sc > 0.01; s.position.set(...q(u));
      s.scale.setScalar(0.115 * sc * (1 + 0.35 * pulse + wave));
      (s.material as THREE.SpriteMaterial).opacity = Math.min(1, sc * 1.4);
    }
    const ls = popS((f - 599) / 3) * fade;
    this.lock.visible = ls > 0.01; this.lock.position.set(...q(0.5)); this.lock.scale.setScalar(0.3 * ls * (1 + 0.3 * pulse));
    (this.lock.material as THREE.SpriteMaterial).opacity = Math.min(1, ls * 1.4);
  }
}
