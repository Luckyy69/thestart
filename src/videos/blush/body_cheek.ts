// OWNER: agent b (interior). THE CHEEK ROOM's hero plumbing (shot 3; built in WORLD coords, HEAD offset applied):
//   THE CHEEK WINDOW (CHEEKWIN_L, CHEEKWIN_D, facing +z): a huge round skin MEMBRANE (one unlit procedural shader: crisp at any
//     distance, no texture) in a fleshy rolled RIM held by brass straps: pale backlit peach with pores + fine capillary threads
//     -> FLOODS red from the BOTTOM UP (veinAt.flush: a soft wavy front with a hot band, never a switch), the capillaries dilate,
//     a warm throb at the edges (veinAt.throb). Its blush = fx_port drawCheekFace's gradient scaled to the window (BLUSH_PAL
//     core at the centre, mid at 0.55 R): at full flush the centre (r < 0.4 R) is the CLEAN drawCheekFace colour (the portal 3
//     match: no pores, no throb there).
//   THE MANIFOLD + VALVES (MANIFOLD_L, valvePoint(i)): a glossy artery-red manifold on brass saddles; per valve a brass body
//     with a round SIGHT GLASS (a yellow hazard GATE you see slide up and out on veinAt.open(i), the chamber behind it dark red
//     -> bright blood when its pipe flows) + a bonnet + a rising stem with a big red HANDWHEEL tilted to the camera (it spins
//     2.5 turns and rises as it opens). The manifold crackles yellow while JOLT zaps it (joltAt.zap, frame-pair flicker).
//   THE VEIN PIPES: 8 glassy pipes (the centre valve forks round the window's clear centre) fanning up across the window face
//     (z 0.26 in front of the membrane) into brass plugs in the rim; the blood (a liquid tube, bubbles) climbs them on
//     veinAt.flood (staggered by valve), a glowing bead + halo at each front. The window's centre disc (r < 0.7 m) stays CLEAR
//     of pipes (the portal 3 push).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { HEAD, V3, CHEEKWIN_L, CHEEKWIN_D, MANIFOLD_L, VALVE_N, valvePoint, BLUSH_PAL, veinAt, joltAt, FPS } from "./story";
import { Batch, glassMat, cylY, cylZ, cylX, sph, flatMat, srgb, glowSprite } from "./body_mat";
import { TAU, cl01, sm, hash } from "./body_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** HEAD-local -> world */
const H = (x: number, y: number, z: number) => V(HEAD[0] + x, HEAD[1] + y, HEAD[2] + z);
const WR = CHEEKWIN_D / 2, WC: V3 = CHEEKWIN_L;
/** the vein pipes' plane (local z) and radius */
const PZ = -2.64, PR = 0.056;
/** a polyline with rounded (quadratic) corners as one arc-length CurvePath (yawn body_pipe) */
const fillet = (pts: THREE.Vector3[], rad: number) => {
  const path = new THREE.CurvePath<THREE.Vector3>();
  let cur = pts[0].clone();
  for (let i = 1; i < pts.length - 1; i++) {
    const A = pts[i - 1], P = pts[i], Bp = pts[i + 1], din = P.clone().sub(A), dout = Bp.clone().sub(P);
    const r = Math.min(rad, din.length() * 0.48, dout.length() * 0.48);
    const s = P.clone().addScaledVector(din.normalize(), -r), e = P.clone().addScaledVector(dout.normalize(), r);
    if (cur.distanceTo(s) > 1e-5) path.add(new THREE.LineCurve3(cur.clone(), s));
    path.add(new THREE.QuadraticBezierCurve3(s, P.clone(), e)); cur = e;
  }
  path.add(new THREE.LineCurve3(cur, pts[pts.length - 1].clone()));
  return path;
};
const arc = (rho: number, a0: number, a1: number, n = 14) => { const o: THREE.Vector3[] = []; for (let k = 0; k <= n; k++) { const a = ((a0 + ((a1 - a0) * k) / n) * Math.PI) / 180; o.push(H(WC[0] + rho * Math.cos(a), WC[1] + rho * Math.sin(a), PZ)); } return o; };
const polar = (rho: number, a: number) => H(WC[0] + rho * Math.cos((a * Math.PI) / 180), WC[1] + rho * Math.sin((a * Math.PI) / 180), PZ);
type Pipe = { vi: number; off: number; curve: THREE.CurvePath<THREE.Vector3>; len: number; plug: boolean };
/** the vein pipe routes (valve index, start offset along the flow in metres, points) */
const routes = (): { vi: number; branchOf?: number; pts: THREE.Vector3[]; plug: boolean }[] => {
  const vp = (i: number) => { const p = valvePoint(i); return [V(p[0], p[1] + 0.28, p[2] - 0.12), V(p[0], p[1] + 0.28, HEAD[2] + PZ)]; };
  const X = (i: number) => valvePoint(i)[0] - HEAD[0];
  const R: { vi: number; branchOf?: number; pts: THREE.Vector3[]; plug: boolean }[] = [];
  // the centre valve forks round the clear centre: left branch (stem + left arc + up to the rim), right branch (arc only)
  R.push({ vi: 3, pts: [...vp(3), ...arc(0.8, 270, 90, 18), polar(1.42, 90)], plug: true });
  R.push({ vi: 3, branchOf: 0, pts: arc(0.8, -90, 90, 18), plug: false });
  for (const s of [-1, 1]) {
    const i1 = 3 + s, x1 = X(i1);   // x +-0.7: up to the 1.1 m circle, round it, out to the rim
    const a1 = (Math.atan2(-Math.sqrt(1.1 * 1.1 - x1 * x1), Math.abs(x1)) * 180) / Math.PI;
    R.push({ vi: i1, pts: s > 0 ? [...vp(i1), ...arc(1.1, a1, 52, 12), polar(1.42, 60)] : [...vp(i1), ...arc(1.1, 180 - a1, 128, 12), polar(1.42, 120)], plug: true });
    const i2 = 3 + 2 * s, x2 = X(i2);   // x +-1.4: over the rim's foot, round at 1.3 m, out to the rim
    R.push({ vi: i2, pts: s > 0 ? [...vp(i2), H(x2, 1.55, PZ), ...arc(1.28, -30, 18, 10), polar(1.42, 26)] : [...vp(i2), H(x2, 1.55, PZ), ...arc(1.28, 210, 162, 10), polar(1.42, 154)], plug: true });
    const i3 = 3 + 3 * s, x3 = X(i3);   // x +-2.1: outside the window, up and into the rim's outer side
    R.push({ vi: i3, pts: [...vp(i3), H(x3, 2.15, PZ), polar(1.78, s > 0 ? 8 : 172)], plug: true });
  }
  return R;
};

// ---------------- the membrane shader ----------------
const MEMBRANE = /* glsl */ `
uniform float uFlush, uFront, uThrob, uT, uR;
uniform vec3 cCore, cMid, cDeep, cSkin, cSkin2;
void main() {
  vec2 q = vP.xy / uR; float r = length(q);
  // backlit skin: pale peach, warmer + deeper toward the rim, a soft mottle
  vec3 skin = mix(cSkin, cSkin2, smoothstep(0.15, 1.0, r));
  skin *= 0.95 + 0.08 * iFbm(vP.xy * 2.2 + 4.0);
  // pores (jittered dots)
  vec2 pc = vP.xy * 26.0, pi = floor(pc), pf = fract(pc) - 0.5; vec2 jo = vec2(iH(pi), iH(pi + 7.1)) - 0.5;
  float pore = (1.0 - smoothstep(0.07, 0.13, length(pf - jo * 0.55))) * step(0.42, iH(pi + 3.3));
  // the blush (drawCheekFace scaled to the window: core -> mid at 0.55, then deeper red to the rim)
  vec3 bl = r < 0.55 ? mix(cCore, cMid, r / 0.55) : mix(cMid, cDeep, smoothstep(0.55, 1.0, r));
  // the flood front, from the bottom up (a wavy liquid line)
  float yf = uFront + 0.045 * sin(q.x * 7.0 + uT * 4.2) + 0.022 * sin(q.x * 15.0 - uT * 6.5);
  float beh = 1.0 - smoothstep(yf - 0.04, yf + 0.04, q.y);
  // capillaries: ridged noise threads, dilating + reddening as the blood arrives
  float wv = 0.011 + 0.016 * beh * uFlush;
  float c1 = abs(iFbm(vP.xy * 1.25 + vec2(2.0, 9.0)) - 0.5), c2 = abs(iFbm(vP.xy * 3.0 + vec2(7.0, 1.0)) - 0.5);
  float cap = (1.0 - smoothstep(wv * 0.45, wv, c1)) + 0.55 * (1.0 - smoothstep(wv * 0.3, wv * 0.65, c2));
  // detail fades out of the CENTRE once flushed (the portal 3 face = the clean drawCheekFace disc)
  float det = 1.0 - 0.45 * beh * uFlush * (1.0 - smoothstep(0.24, 0.5, r));   // (qa) keep the capillaries (portal 3 is never a flat red field)
  vec3 col = mix(skin, bl, beh * (0.6 + 0.4 * uFlush));
  col = mix(col, col * vec3(0.9, 0.82, 0.82), pore * 0.55 * det);
  vec3 capC = mix(vec3(0.93, 0.5, 0.5), vec3(0.7, 0.07, 0.14), beh);
  col = mix(col, capC, clamp(cap, 0.0, 1.0) * mix(0.3, 0.55, beh) * det);
  // the hot band riding the front (gone once the window is full)
  float band = exp(-pow((q.y - yf) / 0.07, 2.0)) * (1.0 - smoothstep(0.8, 1.0, uFlush)) * step(0.001, uFlush);
  col += vec3(0.35, 0.22, 0.14) * band;
  // the warm throb (edges only: the centre stays the exact portal colour)
  col *= 1.0 + uThrob * 0.08 * smoothstep(0.35, 0.85, r) * beh;
  // the rim's shade + a wet sheen up-left
  col *= 1.0 - 0.24 * smoothstep(0.84, 1.0, r);
  vec2 sq = q - vec2(-0.45, 0.52);
  col += vec3(0.16, 0.13, 0.12) * exp(-dot(sq, sq) / 0.02) * (1.0 - 0.5 * beh);
  gl_FragColor = vec4(s2l(col), 1.0);
  #include <colorspace_fragment>
}`;
// ---------------- the valve sight glass: a yellow hazard gate sliding up out of a round window ----------------
const SIGHT = /* glsl */ `
uniform float uOpen, uBlood, uT;
void main() {
  vec2 q = vUv * 2.0 - 1.0; float r = length(q);
  float gy = -1.0 + 2.15 * uOpen;                      // the gate's bottom edge rises with the opening
  vec3 ch = mix(vec3(0.62, 0.08, 0.12), vec3(1.0, 0.16, 0.2), max(uBlood, 0.3 * uOpen));   // (qa) a lit RED chamber behind the gate (black read as "off")
  float bub = smoothstep(0.7, 0.9, sin(q.x * 9.0 + 3.0 * sin(q.y * 5.0 - uT * 9.0)) * sin(q.y * 11.0 + uT * 16.0)) * uBlood;
  ch = mix(ch, vec3(1.0, 0.72, 0.7), bub * 0.6);
  float st = step(0.5, fract((q.x + q.y) * 1.6));
  vec3 gate = mix(vec3(1.0, 0.8, 0.12), vec3(0.12, 0.09, 0.12), st);
  float inG = smoothstep(gy - 0.02, gy + 0.02, q.y);
  vec3 col = mix(ch, gate, inG);
  col = mix(col, vec3(0.1, 0.07, 0.1), exp(-pow((q.y - gy) / 0.05, 2.0)) * 0.9 * step(0.01, uOpen) * step(uOpen, 0.99));
  col *= 1.0 - 0.45 * smoothstep(0.75, 1.0, r);
  vec2 gq = q - vec2(-0.38, 0.42); col += vec3(0.5) * exp(-dot(gq, gq) / 0.03);
  gl_FragColor = vec4(s2l(col), 1.0);
  #include <colorspace_fragment>
}`;
/** the blood liquid (twoTone phong): absent ahead of the front, bright red + bubbles behind, a hot glow at the head */
const liquidMat = (len: number) => {
  const U = { uFront: { value: 0 }, uT: { value: 0 }, uLen: { value: len } };
  const m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", specular: new THREE.Color(0.9, 0.8, 0.8), shininess: 90 }));
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r); Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vUv2;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvUv2 = uv;");
    sh.fragmentShader = sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying vec2 vUv2; uniform float uFront, uT, uLen;")
      .replace("#include <color_fragment>", `#include <color_fragment>
        float sM = vUv2.x * uLen;
        if (sM > uFront) discard;
        vec3 fresh = vec3(0.78, 0.035, 0.06);
        float bub = smoothstep(0.62, 0.8, sin(sM * 20.0 - uT * 26.0 + 6.0 * sin(vUv2.y * 6.2832)) * sin(vUv2.y * 25.0 + sM * 3.0));
        fresh = mix(fresh, vec3(0.95, 0.42, 0.4), bub * 0.55);
        float head = exp(-pow((sM - uFront) / 0.16, 2.0));
        diffuseColor.rgb = fresh + vec3(0.6, 0.35, 0.2) * head;`)
      .replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
        totalEmissiveRadiance += diffuseColor.rgb * 0.22 + vec3(1.0, 0.45, 0.25) * head * 0.8;`);
  };
  m.customProgramCacheKey = () => "blLiquid1";
  return { m, U };
};
/** a colour-animatable painted material (twoTone phong; self-glow follows the colour) */
export const cmat = (hex: string, spec = 0.7, shin = 80, glow = 0.3) => {
  const m = twoTone(new THREE.MeshPhongMaterial({ color: hex, specular: new THREE.Color(spec, spec * 0.95, spec * 0.9), shininess: shin, emissive: new THREE.Color(hex).multiplyScalar(glow) }));
  m.userData.glow = glow; return m;
};

export class CheekRoom {
  root = new THREE.Group();
  private mem: THREE.ShaderMaterial;
  private sights: THREE.ShaderMaterial[] = []; private wheels: THREE.Group[] = []; private spins: THREE.Group[] = [];
  private pipes: Pipe[] = []; private liq: ReturnType<typeof liquidMat>[] = []; private beads: THREE.Sprite[] = [];
  private manM = cmat("#c8243a", 0.8, 90, 0.28); private zapC = new THREE.Color("#fff07a"); private redC = new THREE.Color("#c8243a");
  constructor() {
    const R = this.root, B = new Batch(0.3), Wc = H(...WC);
    // ================= THE CHEEK WINDOW =================
    this.mem = flatMat(MEMBRANE, {
      uFlush: { value: 0 }, uFront: { value: -1.3 }, uThrob: { value: 0 }, uT: { value: 0 }, uR: { value: WR },
      cCore: { value: srgb(BLUSH_PAL.core) }, cMid: { value: srgb(BLUSH_PAL.mid) }, cDeep: { value: srgb("#d81f36") },
      cSkin: { value: srgb(BLUSH_PAL.skin) }, cSkin2: { value: srgb("#f4b294") },
    });
    const disc = new THREE.Mesh(new THREE.CircleGeometry(WR + 0.02, 160), this.mem); disc.position.copy(Wc); disc.frustumCulled = false; R.add(disc);
    // the fleshy rolled rim: a torus with an organic wobble
    const rim = new THREE.TorusGeometry(WR + 0.04, 0.16, 24, 160), P = rim.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = Math.atan2(y, x), k = 1 + 0.12 * Math.sin(a * 7 + 1.3) * Math.sin(a * 3 + 0.4) + 0.05 * Math.sin(a * 19);
      const rx = Math.cos(a) * (WR + 0.04), ry = Math.sin(a) * (WR + 0.04);
      P.setXYZ(i, rx + (x - rx) * k, ry + (y - ry) * k, z * k);
    }
    rim.computeVertexNormals(); rim.translate(Wc.x, Wc.y, Wc.z); B.add(rim, "#e98f88", "gloss");
    // a deeper inner lip where the membrane meets the rim
    B.add(new THREE.TorusGeometry(WR - 0.06, 0.035, 10, 160).translate(Wc.x, Wc.y, Wc.z + 0.005), "#c9645f", "gloss");
    // brass straps over the rim + their bolts
    for (let k = 0; k < 10; k++) {
      const a = ((k + 0.5) / 10) * TAU, rh = V(Math.cos(a), Math.sin(a), 0), zh = V(0, 0, 1), c = Wc.clone().addScaledVector(rh, WR + 0.04);
      const g = new THREE.TorusGeometry(0.205, 0.024, 8, 20, Math.PI);
      g.applyMatrix4(new THREE.Matrix4().makeBasis(rh.clone().negate(), zh, rh.clone().negate().cross(zh))); g.translate(c.x, c.y, c.z); B.add(g, "#d9a63a", "brass");
      for (const s of [-1, 1]) B.add(sph(0.034, c.x + rh.x * 0.205 * s, c.y + rh.y * 0.205 * s, c.z + 0.012, 1, 1, 0.6, 10), "#f2d27a", "brass");
    }
    // ================= THE MANIFOLD (glossy artery red on brass saddles) =================
    const M = H(...MANIFOLD_L), x0 = M.x - 2.62, x1 = M.x + 2.62;
    const man = new THREE.Mesh(cylX(0.13, x1 - x0, M.x, M.y, M.z, 28), this.manM); man.castShadow = man.receiveShadow = true; man.frustumCulled = false; R.add(man);
    for (const x of [x0, x1]) { B.add(cylX(0.165, 0.09, x, M.y, M.z, 28), "#d9a63a", "brass"); B.add(sph(0.13, x + Math.sign(x - M.x) * 0.06, M.y, M.z, 0.6, 1, 1, 20), "#e2b04a", "brass"); }
    for (const dx of [-2.45, -1.05, 1.05]) {
      B.add(cylX(0.16, 0.12, M.x + dx, M.y, M.z, 28), "#d9a63a", "brass");
      B.add(cylY(0.05, M.y - 0.12, M.x + dx, (M.y - 0.12) / 2, M.z, 14), "#9aa0ac", "chrome");
      B.add(cylY(0.14, 0.05, M.x + dx, 0.025, M.z, 22, 0.16), "#a8782a", "brass");
    }
    // the feed: the right end drops into the floor (blood from the heart)
    B.add(cylY(0.1, M.y, M.x + 2.45, M.y / 2, M.z, 22), "#a81c30", "gloss"); B.add(cylY(0.13, 0.06, M.x + 2.45, 0.03, M.z, 22), "#a8782a", "brass");
    // ================= THE VALVES =================
    for (let i = 0; i < VALVE_N; i++) {
      const p = valvePoint(i), cx = p[0], cy = p[1] + 0.28, cz = p[2];
      B.add(cylY(0.075, 0.16, cx, p[1] + 0.13, cz, 18), "#c9922e", "brass");                                 // neck off the manifold
      B.add(cylX(0.155, 0.065, cx, p[1], cz, 26), "#e2b04a", "brass");                                         // the collar on the manifold
      B.add(cylZ(0.15, 0.24, cx, cy, cz, 32), "#d9a63a", "brass");                                             // the body
      for (const s of [-1, 1]) B.add(cylZ(0.163, 0.03, cx, cy, cz + s * 0.105, 32), "#f2d27a", "brass");      // flanges
      for (let b = 0; b < 6; b++) { const a = (b / 6) * TAU + 0.5; B.add(sph(0.014, cx + Math.cos(a) * 0.145, cy + Math.sin(a) * 0.145, cz + 0.124, 1, 1, 0.7, 8), "#fff0b8", "chrome"); }
      B.add(new THREE.TorusGeometry(0.117, 0.017, 10, 36).translate(cx, cy, cz + 0.13), "#f6d27a", "brass");    // the sight glass bezel
      B.add(cylZ(0.07, 0.14, cx, cy, cz - 0.17, 18), "#c9922e", "brass");                                      // the spout to the vein pipe
      B.add(rbox2(0.14, 0.13, 0.14, cx, cy + 0.2, cz), "#c9922e", "brass");                                    // the bonnet
      B.add(cylY(0.09, 0.03, cx, cy + 0.27, cz, 20), "#f2d27a", "brass");
      const sm2 = flatMat(SIGHT, { uOpen: { value: 0 }, uBlood: { value: 0 }, uT: { value: 0 } }); this.sights.push(sm2);
      const sg = new THREE.Mesh(new THREE.CircleGeometry(0.113, 48), sm2); sg.position.set(cx, cy, cz + 0.128); sg.frustumCulled = false; R.add(sg);
      // the rising stem + the handwheel (tilted 50 deg toward the camera)
      const wg = new THREE.Group(), spin = new THREE.Group(), Bw = new Batch(0.32);
      Bw.add(new THREE.TorusGeometry(0.13, 0.024, 12, 40), "#e8302a", "gloss");
      for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; Bw.add(new THREE.CylinderGeometry(0.012, 0.012, 0.13, 8).rotateZ(-a).translate(Math.sin(a) * 0.065, Math.cos(a) * 0.065, 0), "#e8302a", "gloss"); }
      Bw.add(cylZ(0.035, 0.05, 0, 0, 0, 16), "#f2d27a", "brass");
      Bw.add(sph(0.022, 0.13, 0, 0.02, 1, 1, 1, 10), "#ffd23a", "gloss");                                      // a grip knob (shows the spin)
      Bw.build(spin); wg.add(spin);
      const stem = new THREE.Mesh(cylY(0.016, 0.3, 0, -0.15, 0, 10), new THREE.MeshPhongMaterial({ color: "#dfe4ee", specular: "#ffffff", shininess: 120 }));
      stem.position.set(0, 0, 0); wg.add(stem);
      wg.position.set(cx, cy + 0.36, cz + 0.02); wg.rotation.x = -0.9; R.add(wg); this.wheels.push(wg); this.spins.push(spin);
      stem.rotation.x = 0.9;   // the stem stays vertical under the tilted wheel
    }
    // ================= THE VEIN PIPES =================
    const RT = routes();
    RT.forEach((rt) => {
      const curve = fillet(rt.pts, 0.12), len = curve.getLength();
      let off = 0;
      if (rt.branchOf !== undefined) { const P0 = this.pipes[rt.branchOf], n = 800; let best = 1e9; for (let k = 0; k <= n; k++) { const d = P0.curve.getPointAt(k / n).distanceTo(rt.pts[0]); if (d < best) { best = d; off = (k / n) * P0.len; } } }
      this.pipes.push({ vi: rt.vi, off, curve, len, plug: rt.plug });
      const glass = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.ceil(len * 60), PR, 18), glassMat("#ffe4e0", 0.1, 0.5, "blvein")); glass.layers.set(NOINK); glass.renderOrder = 4; glass.frustumCulled = false; R.add(glass);
      const L = liquidMat(len); this.liq.push(L);
      const lq = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.ceil(len * 60), PR * 0.8, 12), L.m); lq.frustumCulled = false; R.add(lq);
      const bead = glowSprite("blveinbead", "rgba(255,240,220,1)", "rgba(255,70,70,0.55)"); bead.scale.set(0.42, 0.42, 1); bead.visible = false; R.add(bead); this.beads.push(bead);
      // brass collars at both ends + one mid-way, the plug into the rim
      for (const s of [0.004, 0.5, 0.996]) {
        if (s === 0.5 && len < 1.2) continue;
        const p = curve.getPointAt(s), T = curve.getTangentAt(s), g = new THREE.CylinderGeometry(PR * 1.35, PR * 1.35, 0.06, 18);
        g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), T)); g.translate(p.x, p.y, p.z); B.add(g, "#e2b04a", "brass");
      }
      if (rt.plug) { const e = curve.getPointAt(1); B.add(sph(PR * 1.4, e.x, e.y, e.z, 1, 1, 1, 14), "#e2b04a", "brass"); B.add(cylZ(PR * 0.9, 0.2, e.x, e.y, e.z - 0.1, 14), "#c9922e", "brass"); }
    });
    B.build(R);
    R.traverse((o) => { o.frustumCulled = false; });
    void hash; void FPS;
  }
  update(id: number, t: number, f: number) {
    const Vn = veinAt(id, t), J = joltAt(id, t);
    // ---- the membrane ----
    const U = this.mem.uniforms; U.uFlush.value = Vn.flush; U.uFront.value = -1.2 + 2.5 * sm(Vn.flush * 1.05); U.uThrob.value = Vn.throb; U.uT.value = t;
    // ---- the valves: gate + wheel; the chamber goes red when its pipe flows ----
    const fl = this.floodOf(Vn.flood);
    for (let i = 0; i < VALVE_N; i++) {
      const o = Vn.open(i), S = this.sights[i].uniforms;
      S.uOpen.value = o; S.uBlood.value = sm(fl[i] * 8); S.uT.value = t;
      this.spins[i].rotation.z = -o * TAU * 2.5;
      const w = this.wheels[i], p = valvePoint(i); w.position.y = p[1] + 0.64 + 0.09 * o;
    }
    // ---- the blood up the vein pipes ----
    this.pipes.forEach((pp, k) => {
      const Lmax = Math.max(...this.pipes.filter((q) => q.vi === pp.vi).map((q) => q.off + q.len));
      const F = fl[pp.vi] * Lmax - pp.off, L = this.liq[k].U;
      L.uFront.value = F; L.uT.value = t;
      // the glowing bead at the front: fades in off the valve and out into the rim plug (never pops)
      const b = this.beads[k], op = sm(F / 0.2) * sm((pp.len - F) / 0.3);
      b.visible = op > 0.004;
      if (b.visible) { b.position.copy(pp.curve.getPointAt(cl01(F / pp.len))); b.position.z += 0.03; const s = 0.4 * (0.9 + 0.1 * Math.sin(t * 30 + k)); b.scale.set(s, s, 1); (b.material as THREE.SpriteMaterial).opacity = op; }
    });
    // ---- JOLT's zap: the manifold crackles (frame pairs, never a per-frame strobe) ----
    const zp = J.zap * (Math.floor(f / 2) % 2 ? 1 : 0.55);
    this.manM.color.copy(this.redC).lerp(this.zapC, 0.55 * zp); this.manM.emissive.copy(this.manM.color).multiplyScalar(0.28 + 0.9 * zp);
  }
  /** per-valve flood progress 0..1 (staggered left to right, never before its valve is open) */
  private floodOf(flood: number) { const o: number[] = []; for (let i = 0; i < VALVE_N; i++) o.push(cl01((flood - 0.035 * i) / (1 - 0.035 * (VALVE_N - 1)))); return o; }
}
const rbox2 = (w: number, h: number, d: number, x: number, y: number, z: number) => { const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g; };
