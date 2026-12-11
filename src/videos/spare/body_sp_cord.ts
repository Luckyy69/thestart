// OWNER: agent b (interior / props). THE CORD (the spare palmaris as a cartoon character) + THE HAMMOCK pose math (pure functions of
// (id, t)) and the CordRig renderer.
//   POSE (cordPose): in the hammock (lying along the bed, the head end on the pillow, swaying with it) -> grabbed by its two ENDS (708-714)
//     -> lifted (714-724: a rubber-band boing, it STRETCHES thinner between the crew's hands) -> carried (722-740) -> LACED (742-766): the
//     two ends come down to the ankle, then two strands zig-zag over the FRONT of the sock in opposite phase = criss-cross X's (only the
//     front half is ever drawn: the lacing reads the same whatever depth cast's leg card sits at), growing only -> the BOW (766-772): two
//     loops pop out round at the knot + two short tails; the tiny face moves onto the knot and beams.
//   LOOK (CordRig): a THIN bright cord: an ink inverted-hull outline + a yellow-white-to-gold core (a faint twisted braid stripe) + a soft
//     additive glow sleeve + little twinkling sparkles travelling along it + white-gold aglets on both ends (it reads as a shoelace / string,
//     never as a thick rounded skin-coloured shape). The face: a camera-facing gold disc card (body_sp_tex drawCordFace).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import {
  V3, FPS, GARAGE, HAMMOCK_L, HAMMOCK_SPAN, SHELF_YS, ANKLE_L, STOOL_L, STOOL_H, cordStateAt, chiefSoles, nurseSoles, smooth, clamp01, wob, spring,
  camAt,
} from "./story";
import { Dyn } from "./props_tex";
import { drawCordFace, FACE_PX, CordFace, INK } from "./body_sp_tex";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const len = (a: V3) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3): V3 => mul(a, 1 / Math.max(1e-9, len(a)));
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const tri = (x: number) => (2 / Math.PI) * Math.asin(0.97 * Math.sin(2 * Math.PI * x)) / ((2 / Math.PI) * Math.asin(0.97));

// ---------------- THE HAMMOCK (local frame: x along the span, y up, z toward the lens; origin = HAMMOCK_L the sag centre) ----------------
/** the hammock's shape: the bed's end bars sit HAM_END higher than the sag centre; the bed is HAM_W wide; hooks under the shelf above */
export const HAM_END = 0.085, HAM_W = 0.17;
export const HOOK_Y = SHELF_YS[2] - 0.015 - HAMMOCK_L[1];         // the hooks under the 1.3 shelf (local y)
export const HOOK_X = HAMMOCK_SPAN / 2 + 0.05;
/** the bed's surface height (local) at local x, z */
export const hamBed = (x: number, z: number) => HAM_END * Math.pow((2 * x) / HAMMOCK_SPAN, 2) + 0.012 * Math.pow((2 * z) / HAM_W, 2);
/** the hammock's angles: sway (a gentle pendulum about the hook line), tip (a roll about its own long axis: the front edge drops) */
export const hamAngles = (id: number, t: number) => {
  const S = cordStateAt(id, t), f = t * FPS;
  if (id !== 4) return { sway: 0, tip: 0, swayN: 0 };
  const swayN = 0.6 * Math.sin((f / 45) * Math.PI * 2) * (1 - S.lift) + 0.9 * wob(f, 724, 1, 12) * Math.sin(Math.max(0, f - 724) * 0.42);
  return { sway: 0.085 * swayN, tip: 0.5 * smooth(S.lift) * (1 - S.carry), swayN };
};
/** local hammock point -> world (the roll about the bed's long axis, then the sway about the hook line) */
export const hamToWorld = (id: number, t: number, p: V3): V3 => {
  const { sway, tip } = hamAngles(id, t), H = at(GARAGE, ...HAMMOCK_L);
  const yc = 0.04;                                                  // the roll axis: a touch above the sag centre
  let y = p[1] - yc, z = p[2];
  [y, z] = [y * Math.cos(tip) - z * Math.sin(tip), y * Math.sin(tip) + z * Math.cos(tip)];
  y += yc - HOOK_Y;
  [y, z] = [y * Math.cos(sway) - z * Math.sin(sway), y * Math.sin(sway) + z * Math.cos(sway)];
  y += HOOK_Y;
  return [H[0] + p[0], H[1] + y, H[2] + z];
};

// ---------------- THE ANKLE (the lacing frame) ----------------
/** the patient's shin axis at the ankle (world, unit: from the knee toward the foot); cast: draw the sock + shin along this */
export const ANKLE_AXIS: V3 = nrm([ANKLE_L[0] - STOOL_L[0], ANKLE_L[1] - (STOOL_H + 0.05), ANKLE_L[2] - STOOL_L[2]]);
/** the sock's radius the lacing wraps (m) */
export const ANKLE_R = 0.06;
const LACE_S0 = 0.05, LACE_S1 = -0.16, LACE_CELLS = 2.5, LACE_AMP = (76 * Math.PI) / 180;
/** the lacing frame: A (the ankle centre, world), ax (the shin axis laid in the C4fix SCREEN plane: the friend is a 2D card, so his shin is
 *  drawn across the screen; this keeps the lacing a side-on sleeve with clear X's), fr (toward the C4fix lens), up (screen-up-ish) */
export const laceFrame = () => {
  const A = at(GARAGE, ...ANKLE_L), C = camAt(4, 770), d = nrm(sub(A, C.pos));
  const ax = nrm(sub(ANKLE_AXIS, mul(d, dot(ANKLE_AXIS, d)))), fr = mul(d, -1), up = nrm(cross(ax, fr));
  return { A, ax, fr, up: up[1] < 0 ? mul(up, -1) : up };
};
/** a point on the front of the sock: s along the axis (m), th around (0 = facing the lens, +-90 deg = the silhouette edges) */
// (QA2-A3) the lacing lies FLAT on the sock's front (a shallow bulge toward the lens): the patient is a 2D card, so a round helix read
// as a coiled spring in the close-up; flat, the strands read as clean shoelace X's over the drawn sock
const onSock = (L: ReturnType<typeof laceFrame>, s: number, th: number, lift = 0): V3 =>
  add(add(L.A, mul(L.ax, s)), add(mul(L.fr, 0.03 + lift + 0.012 * Math.cos(th)), mul(L.up, (ANKLE_R + lift) * Math.sin(th))));
/** strand k (0 = end 0's, 1 = end 1's) at progress q (0 = the distal start .. 1 = the knot): shoelace diagonals that cross in the middle of
 *  every cell (the X's) with short runs along the silhouette edges between them (the "eyelets"), both meeting at the front at the knot */
const strand = (L: ReturnType<typeof laceFrame>, k: 0 | 1, q: number) => {
  const s = LACE_S0 + (LACE_S1 - LACE_S0) * q, x = q * LACE_CELLS, c = Math.max(-1, Math.min(1, 1.3 * Math.cos(Math.PI * x)));
  return onSock(L, s, (k ? -1 : 1) * LACE_AMP * c, 0.004);
};
/** the knot (world) */
export const knotAt = () => { const L = laceFrame(); return onSock(L, LACE_S1, 0, 0.012); };

// ---------------- THE CORD's pose ----------------
const N = 56, REST_LEN = 0.33, R0 = 0.0062;
/** the crew's carry point (world): their soles + chest height + a step toward each other + a touch toward the lens */
const holdOf = (self: V3, other: V3): V3 => {
  const d = sub(other, self); d[1] = 0; const u = nrm(d);
  return [self[0] + 0.22 * u[0], 0.95, self[2] + 0.22 * u[2] + 0.12];
};
const resample = (P: V3[], n: number): V3[] => {
  const cum = [0]; for (let i = 1; i < P.length; i++) cum.push(cum[i - 1] + len(sub(P[i], P[i - 1])));
  const T = cum[cum.length - 1], out: V3[] = []; let j = 0;
  for (let i = 0; i < n; i++) {
    const d = (T * i) / (n - 1);
    while (j < P.length - 2 && cum[j + 1] < d) j++;
    const seg = Math.max(1e-9, cum[j + 1] - cum[j]); out.push(mixV(P[j], P[j + 1], Math.min(1, Math.max(0, (d - cum[j]) / seg))));
  }
  return out;
};
export const polyLen = (P: V3[]) => { let s = 0; for (let i = 1; i < P.length; i++) s += len(sub(P[i], P[i - 1])); return s; };
/** the point at arc length d from the start of P */
const alongLen = (P: V3[], d: number): V3 => {
  let acc = 0;
  for (let i = 1; i < P.length; i++) { const l = len(sub(P[i], P[i - 1])); if (acc + l >= d) return mixV(P[i - 1], P[i], (d - acc) / Math.max(1e-9, l)); acc += l; }
  return P[P.length - 1];
};
export type CordPose = { pts: V3[]; ends: [V3, V3]; face: V3; r: number; loops: V3[][]; laced: number; bow: number; show: boolean; face01: CordFace; flat: boolean };
/** (QA2-A3) from this lace progress on (the ends are down at the sock) cast draws the cord FLAT on the patient's sock card (crisp shoelace
 *  X's + the bow + the two tails to the crew's hands + the face) and the 3D cord hides */
export const LACE_FLAT = 0.16;
/** THE CORD's full pose (pure) */
export const cordPose = (id: number, t: number): CordPose => {
  const S = cordStateAt(id, t), f = t * FPS;
  // 1 lying in the hammock: along the bed's sag line, a lazy curl near the foot end
  const rest: V3[] = [];
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1), x = -0.165 + 0.33 * u, z = 0.018 * Math.sin(u * Math.PI * 2.2 + 0.4) - 0.01;
    rest.push(hamToWorld(id, t, [x, hamBed(x, z) + 0.02 + (u < 0.14 ? 0.026 * (1 - u / 0.14) : 0), z]));
  }
  // 2 held at their two ends by the crew (the chief end 0, the nurse end 1), sagging + a rubber-band boing after the lift
  const C = chiefSoles(4, t), Nu = nurseSoles(4, t), h0 = holdOf(C, Nu), h1 = holdOf(Nu, C);
  const k = smooth(S.lift);
  const e0 = mixV(rest[0], h0, k), e1 = mixV(rest[N - 1], h1, k);
  const span = len(sub(e1, e0)), boing = 0.05 * wob(f, 722, 1, 7) * Math.sin(Math.max(0, f - 722) * 0.9);
  const sag = Math.max(0.015, 0.09 - 0.08 * clamp01((span - REST_LEN) / 0.5)) + boing;
  let pts: V3[] = [];
  for (let i = 0; i < N; i++) {
    const u = i / (N - 1), line = mixV(e0, e1, u), held: V3 = [line[0], line[1] - sag * 4 * u * (1 - u), line[2]];
    pts.push(mixV(rest[i], held, k));
  }
  let ends: [V3, V3] = [pts[0], pts[N - 1]];
  const loops: V3[][] = [];
  const L = laceFrame();
  const la = S.lace, bw = S.bow;
  if (la > 0) {
    // 3a the hands bring both ends down to the start of the lacing (the distal front of the sock)
    const dsc = smooth(la / 0.16), g = clamp01((la - 0.16) / 0.84);
    const tipA = strand(L, 0, g), tipB = strand(L, 1, g);
    // the free ends run a little beyond the tips (the crew's hands hold them there: never on the lacing itself)
    const dirOf = (k2: 0 | 1, q: number) => nrm(sub(strand(L, k2, Math.min(1, q + 0.02)), strand(L, k2, Math.max(0, q - 0.02))));
    const offA = add(mul(dirOf(0, g), 0.05), mul(L.fr, 0.03)), offB = add(mul(dirOf(1, g), 0.05), mul(L.fr, 0.03));
    void offA; void offB;
    // (QA2-A2) the crew's hands work the two ends just ABOVE the leg (the chief's over the shin, the nurse's over the shoe), tugging in
    // rhythm as the lacing climbs: always low at the ankle, never near his lap, never hidden behind his leg (cast draws the lacing flat
    // on the sock: LACE_FLAT)
    const tug = Math.sin(g * Math.PI * 6);
    let hA = add(L.A, add(mul(L.up, 0.15 + 0.02 * tug), mul(L.ax, -0.04 - 0.1 * g))), hB = add(L.A, add(mul(L.up, 0.13 - 0.02 * tug), mul(L.ax, 0.07 - 0.04 * g)));
    void tipA; void tipB;
    // 4 the bow: the hands pull the two tails UP + apart, then let go (the tails drop to short dangles)
    const knot = onSock(L, LACE_S1, 0, 0.012);
    if (bw > 0) {
      const pull = Math.sin(Math.PI * Math.min(1, bw)) * 0.04;
      const tA = add(L.A, add(mul(L.ax, -0.2 - pull), mul(L.up, 0.2))), tB = add(L.A, add(mul(L.ax, 0.02 + pull), mul(L.up, 0.19)));
      hA = mixV(hA, tA, smooth(bw * 1.6)); hB = mixV(hB, tB, smooth(bw * 1.6));
    }
    const drop = smooth((f - 773) / 5);
    if (drop > 0) { hA = mixV(hA, add(knot, add(mul(L.ax, -0.05), mul(L.up, -0.08))), drop); hB = mixV(hB, add(knot, add(mul(L.ax, 0.03), mul(L.up, -0.09))), drop); }
    const eA = mixV(pts[0], hA, dsc), eB = mixV(pts[N - 1], hB, dsc);
    const M = 40, sa: V3[] = [], sb: V3[] = [];
    for (let i = 0; i <= M; i++) { sa.push(strand(L, 0, (g * i) / M)); sb.push(strand(L, 1, (g * i) / M)); }
    const bar: V3[] = []; for (let i = 1; i < 12; i++) bar.push(onSock(L, LACE_S0, LACE_AMP * (1 - (2 * i) / 12), 0.004));
    const laced: V3[] = [eA, ...sa.slice().reverse(), ...bar, ...sb, eB];
    if (dsc < 1) {
      // still coming down: the cord between the moving ends with its middle drawn to the start point
      const m0 = pts[(N / 2) | 0];
      pts = resample([eA, mixV(m0, sa[0], dsc), mixV(m0, onSock(L, LACE_S0, 0, 0.004), dsc), mixV(m0, sb[0], dsc), eB], N);
    } else pts = resample(laced, Math.max(N, 120));
    ends = [eA, eB];
    if (bw > 0) {
      const sc = Math.max(0, spring(f, 766, 0.55, 3)), Lp = 0.1 * sc, Wp = 0.058 * sc;   // (QA2-A3) big bunny loops
      for (const sd of [1, -1]) {
        const dir = nrm(add(mul(L.ax, sd), mul(L.up, 0.42))), perp = nrm(cross(L.fr, dir)), lp: V3[] = [];
        for (let i = 0; i <= 28; i++) {
          const ph = (i / 28) * Math.PI * 2, s2 = Math.sin(ph / 2);
          lp.push(add(knot, add(add(mul(dir, Lp * s2 * s2), mul(perp, Wp * Math.sin(ph) * s2 * 0.9)), mul(L.fr, 0.01 * s2))));
        }
        if (Lp > 0.004) loops.push(lp);
      }
    }
  }
  // stretch thins it (a rubber band), never thicker than R0
  // (QA2-A3) on the ankle it fattens to a chunky shoelace (reads at phone size in C4ankle)
  const r = R0 * Math.max(0.6, Math.min(1, Math.sqrt(REST_LEN / Math.max(REST_LEN, polyLen(pts) * (la > 0 ? 0.55 : 1))))) * (1 + 0.9 * smooth((f - 740) / 10));
  // the face: near end 0 (a few cm in along the cord, so the chief's hand never covers it) -> onto the knot for the bow
  let face = add(alongLen(pts, k > 0.01 || la > 0 ? 0.075 : 0.02), [0, 0.034, 0.012]);
  if (bw > 0) face = mixV(face, add(knotAt(), mul(L.fr, 0.02)), smooth(bw * 1.4));
  const face01: CordFace = {
    sleepy: 1 - S.grab, shades: S.shades, shadesUp: S.grab, sip: S.sip, yawn: S.yawn, doze: S.doze, startle: S.grab * (1 - smooth((f - 726) / 10)),
    happy: Math.max(S.happy, smooth((f - 768) / 4)), blink: 0,
  };
  // two slow sleepy blinks before the yawn (628-660), never during the key reads
  for (const b of [618, 650]) if (f >= b && f < b + 6) face01.blink = Math.sin(((f - b) / 6) * Math.PI);
  return { pts, ends, face, r, loops, laced: la, bow: bw, show: id === 4, face01, flat: la >= LACE_FLAT };
};

// ======================================================================================================================
// THE RENDERER
// ======================================================================================================================
const CORE_V = /* glsl */ `varying vec3 vN; varying vec3 vV; varying vec2 vUv;
void main() { vUv = uv; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }`;
const coreMat = () => new THREE.ShaderMaterial({
  uniforms: { uLen: { value: 0.33 }, uGlow: { value: 1 } },
  vertexShader: CORE_V,
  fragmentShader: /* glsl */ `varying vec3 vN; varying vec3 vV; varying vec2 vUv; uniform float uLen; uniform float uGlow;
  void main() {
    float fc = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0);
    vec3 gold = vec3(1.0, 0.5, 0.04), pale = vec3(1.0, 0.95, 0.62);
    float braid = smoothstep(0.35, 0.5, abs(fract(vUv.x * uLen / 0.014 + vUv.y * 2.0) - 0.5));
    vec3 c = mix(gold, pale, smoothstep(0.55, 0.95, fc));
    c *= mix(1.0, 0.78, braid * (1.0 - fc * 0.6));
    gl_FragColor = vec4(c * (1.05 + 0.25 * uGlow), 1.0);
    #include <colorspace_fragment>
  }`,
});
const glowMat = () => new THREE.ShaderMaterial({
  uniforms: { uA: { value: 0.5 } }, vertexShader: CORE_V, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  fragmentShader: /* glsl */ `varying vec3 vN; varying vec3 vV; varying vec2 vUv; uniform float uA;
  void main() { float fc = clamp(dot(normalize(vN), normalize(vV)), 0.0, 1.0); float a = pow(fc, 2.2) * uA;
    gl_FragColor = vec4(vec3(1.0, 0.78, 0.32) * a, 1.0);
    #include <colorspace_fragment>
  }`,
});
const sparkTex = (() => {
  let t: THREE.CanvasTexture | null = null;
  return () => {
    if (t) return t;
    const cv = document.createElement("canvas"); cv.width = cv.height = 128; const g = cv.getContext("2d")!;
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,240,1)"); gr.addColorStop(0.18, "rgba(255,236,170,0.8)"); gr.addColorStop(1, "rgba(255,200,80,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
    g.fillStyle = "rgba(255,255,245,1)";
    for (const [w, h] of [[6, 60], [60, 6]]) { g.beginPath(); g.ellipse(64, 64, w / 2, h / 2, 0, 0, Math.PI * 2); g.fill(); }
    t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; return t;
  };
})();
const tubeGeo = (P: V3[], r: number, radial = 8, closed = false) => {
  const c = new THREE.CatmullRomCurve3(P.map((p) => new THREE.Vector3(...p)), closed, "centripetal");
  return new THREE.TubeGeometry(c, Math.max(8, Math.min(320, P.length * 3)), r, radial, closed);
};

export class CordRig {
  root = new THREE.Group();
  private ink = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide });
  private core = coreMat(); private glow = glowMat();
  private meshes: THREE.Mesh[] = [];
  private face: THREE.Sprite; private dyn = new Dyn(FACE_PX, FACE_PX);
  private sparks: THREE.Sprite[] = [];
  private aglets: THREE.Mesh[] = []; private glowK = 2.6;
  constructor() {
    this.root.layers.set(NOINK);
    this.face = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.dyn.tex, transparent: true, depthWrite: false, toneMapped: false, fog: false }));
    this.face.layers.set(NOINK); this.face.renderOrder = 8; this.root.add(this.face);
    for (let i = 0; i < 4; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: sparkTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false }));
      s.layers.set(NOINK); s.renderOrder = 9; this.sparks.push(s); this.root.add(s);
    }
    const ag = new THREE.CylinderGeometry(1, 1, 1, 10), agm = new THREE.MeshBasicMaterial({ color: "#fff6d8" });
    for (let i = 0; i < 2; i++) {
      const m = new THREE.Mesh(ag, agm); m.layers.set(NOINK); this.aglets.push(m); this.root.add(m);
      const o = new THREE.Mesh(ag, this.ink); o.layers.set(NOINK); m.add(o); o.scale.set(1.45, 1.12, 1.45);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private clear() { for (const m of this.meshes) { this.root.remove(m); m.geometry.dispose(); } this.meshes = []; }
  private tube(P: V3[], r: number, closed = false) {
    const add2 = (g: THREE.BufferGeometry, m: THREE.Material, ro: number) => { const o = new THREE.Mesh(g, m); o.layers.set(NOINK); o.frustumCulled = false; o.renderOrder = ro; this.root.add(o); this.meshes.push(o); };
    add2(tubeGeo(P, r + 0.0034, 8, closed), this.ink, 2);
    add2(tubeGeo(P, r, 10, closed), this.core, 3);
    add2(tubeGeo(P, r * this.glowK, 10, closed), this.glow, 7);
  }
  update(id: number, t: number) {
    this.clear();
    const P = cordPose(id, t), f = t * FPS;
    this.root.visible = P.show && !P.flat;
    if (!this.root.visible) return;
    const L = polyLen(P.pts);
    this.core.uniforms.uLen.value = L;
    this.glowK = 2.6 - 1.0 * P.laced; this.glow.uniforms.uA.value = (0.34 + 0.08 * Math.sin(f * 0.21)) * (1 - 0.75 * P.laced) + 0.9 * wob(f, 766, 1, 8);   // (QA2-A3) the "fwip" glow pulse
    this.tube(P.pts, P.r);
    for (const lp of P.loops) this.tube(lp, P.r * 0.95, false);
    // aglets: short white-gold tips on both ends, along the cord's end direction
    const ends: [V3, V3][] = [[P.pts[0], P.pts[2]], [P.pts[P.pts.length - 1], P.pts[P.pts.length - 3]]];
    ends.forEach(([a, b], i) => {
      const m = this.aglets[i], d = nrm(sub(a, b)), c = add(a, mul(d, 0.006));
      m.position.set(...c); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...d)); m.scale.set(P.r * 1.15, 0.016, P.r * 1.15);
    });
    // the face card
    const F = P.face01, key = Object.values(F).map((v) => Math.round(v * 24)).join(",");
    this.dyn.set(key, (g) => drawCordFace(g, F));
    this.face.position.set(...P.face); const fs = 0.135 * (1 + 0.12 * F.yawn + 0.1 * F.startle) * (1 + 0.55 * smooth((f - 606) / 16) * (1 - smooth((f - 680) / 16))); this.face.scale.set(fs, fs, 1);   // (QA2-A5) bigger in the wide hammock shot
    // sparkles: travel along the cord, twinkling (a deterministic phase per sparkle)
    this.sparks.forEach((s, i) => {
      const ph = (f / 38 + i * 0.27) % 1, tw = Math.sin(ph * Math.PI), p = alongLen(P.pts, L * (0.08 + 0.84 * ((ph + i * 0.31) % 1)));
      s.position.set(p[0], p[1] + 0.004, p[2] + 0.006); const sz = 0.045 * tw * (0.7 + 0.3 * Math.sin(f * 0.7 + i * 2)); s.scale.set(sz, sz, 1);
      s.material.rotation = f * 0.05 + i;
      s.visible = sz > 0.004;
    });
  }
}
