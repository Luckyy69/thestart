// OWNER: agent a (sets + looks). The BUS (shots 1, 3) and HEAD (shot 2: the mouth garage + BRAIN HQ) visible-light layers.
// All NOINK, additive, deterministic (pure functions of t); every colour holds >= 4 frames (never a strobe); faces + text
// guarded; backgrounds stay SHARP (glow, never fog out detail).
//   BusFx : the low-sun SHAFTS through the 10 left window panes (raking across the aisle onto the right seats), warm dust
//           MOTES drifting in them, a slow breathing of the shafts as the park trees pass (busAt.speed: none once stopped),
//           the PEAK pop-art rim glow behind BEAN (K.peak).
//   HeadFx: the MOUTH: a broad warm shaft pouring in through the open jaw (coolAt.jaw), ICY AIR STREAKS + snow motes
//           rushing toward the camera (coolAt.air), frost GLINTS twinkling under the palate (coolAt.frost); the fresh-blood
//           glow riding body.pipeAt(coolAt.blood); BRAIN HQ: an amber heat haze + the overheated radiator's glow (K.heat),
//           the EYES screen + gauge glows, then an aqua glow off the flooded radiator + a cool mist (coolAt.flood).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { BUS, HEAD, V3, busAt, coolAt, EYES_L, EYES_W, EYES_H, THERMO_L, RAD_L, HQ_FLOOR } from "./story";
import { BUSD, MOUTHD, HQD } from "./sets_layout";
import { PILLARS } from "./sets_bus";
import { headAt } from "./cast";
import { pipeAt, jawGap } from "./body";
import { Shaft, Motes, Glows, Mist, WallWash } from "./lightfx_kit";

type G4 = [number, number, number, number];
const g4 = (p: V3, r: number): G4 => [p[0], p[1], p[2], r];
const v = (p: V3) => new THREE.Vector3(...p);
/** a deterministic hold-twinkle (changes every `hold` frames, smooth-ish): 0..1 */
const tw = (f: number, i: number, hold = 5) => { const k = Math.floor(f / hold); const h = (n: number) => { const x = Math.sin(n * 127.1 + i * 311.7) * 43758.5453; return x - Math.floor(x); }; const a = h(k), b = h(k + 1), u = (f - k * hold) / hold; return a + (b - a) * u * u * (3 - 2 * u); };

/** fast streaks (icy air) or soft flakes (snow) flowing along +z through a box, wrapping; billboarded along the flow */
class Streaks {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, n: number, seed: number, lo: THREE.Vector3, hi: THREE.Vector3, o: { len: [number, number]; wid: [number, number]; speed: number; swirl: number }) {
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
    g.index = q.index; g.setAttribute("position", q.getAttribute("position"));
    let s = seed; const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
    const A = new Float32Array(n * 4), B = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { A.set([r(), r(), r(), r()], i * 4); B.set([o.len[0] + r() * (o.len[1] - o.len[0]), o.wid[0] + r() * (o.wid[1] - o.wid[0]), 0.7 + 0.6 * r(), r()], i * 4); }
    g.setAttribute("iA", new THREE.InstancedBufferAttribute(A, 4)); g.setAttribute("iB", new THREE.InstancedBufferAttribute(B, 4));
    g.instanceCount = n;
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uLo: { value: lo.clone() }, uHi: { value: hi.clone() }, uT: { value: 0 }, uK: { value: 0 }, uC: { value: new THREE.Vector3(1, 1, 1) }, uSp: { value: o.speed }, uSw: { value: o.swirl } },
      vertexShader: /* glsl */ `attribute vec4 iA; attribute vec4 iB; uniform vec3 uLo; uniform vec3 uHi; uniform float uT; uniform float uSp; uniform float uSw; varying vec2 vQ; varying float vA;
        void main(){
          vec3 S = uHi - uLo;
          float zz = fract(iA.z + uT * uSp * iB.z / S.z);
          vec3 p = uLo + vec3(iA.x, iA.y, zz) * S;
          p.x += sin(uT * 2.1 + iA.w * 6.28) * uSw; p.y += cos(uT * 1.7 + iA.x * 9.0) * uSw * 0.6 - zz * 0.25;
          vec3 ax = vec3(0.0, -0.08, 1.0); vec3 toC = normalize(cameraPosition - p); vec3 sd = normalize(cross(ax, toC));
          vec3 w = p + ax * position.y * iB.x + sd * position.x * iB.y;
          vQ = position.xy * 2.0;
          float dc = length(cameraPosition - p);
          vA = smoothstep(0.0, 0.12, zz) * (1.0 - smoothstep(0.85, 1.0, zz)) * smoothstep(0.8, 2.2, dc);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vQ; varying float vA; void main(){ float a = (1.0 - smoothstep(0.2, 1.0, abs(vQ.x))) * (1.0 - smoothstep(0.3, 1.0, abs(vQ.y))); gl_FragColor = vec4(uC * a * vA * uK, 1.0); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; parent.add(this.mesh);
  }
  look(c: THREE.Color, k: number, t: number) { (this.mat.uniforms.uC.value as THREE.Vector3).set(c.r, c.g, c.b); this.mat.uniforms.uK.value = k; this.mat.uniforms.uT.value = t; this.mesh.visible = k > 0.003; }
}

// ============================================================================================ BUS
export class BusFx {
  root = new THREE.Group();
  private sh: Shaft; private motes: Motes; private rim: Glows; private c = new THREE.Color();
  constructor() {
    const R = this.root;
    this.sh = new Shaft(R, 26);
    this.sh.room([BUS[0] - BUSD.x1, 0.02, BUS[2] + BUSD.rearZ], [BUS[0] + BUSD.x1, BUSD.ceilY, BUS[2] + BUSD.frontZ], [BUS[0], 0, BUS[2]]);
    this.sh.shape([0.55, 1.0], 0.04, 0.16, 0.5);
    this.motes = new Motes(R, this.sh, 70, 911, 1.1);
    this.rim = new Glows(R, [{ p: new THREE.Vector3(), s: 1.6, bias: -0.35 }, { p: new THREE.Vector3(), s: 0.9, bias: -0.3 }], 0.4);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, look: LookDef, K: FK) {
    this.root.visible = true;
    const W = BUSD.win, n = PILLARS.length - 1, zc = (PILLARS[0] + PILLARS[n]) / 2;
    const d = sunDir.clone().negate().normalize();
    this.sh.windows(new THREE.Vector3(BUS[0] - BUSD.x1 + 0.01, BUS[1] + (W.y0 + W.y1) / 2, BUS[2] + zc), new THREE.Vector3(0, 0, -1), new THREE.Vector3(0, 1, 0), W.pitch - 0.1, W.y1 - W.y0, n, W.pitch, d, 2.9 / Math.max(0.3, d.x), 0.45);
    this.motes.follow(this.sh);
    // guard the faces in play (4 at most)
    const who = id === 1 ? (f < 172 ? ["bean", "mom", "friend", "commB"] : f < 276 ? ["commB", "commA", "commC", "commD"] : ["bean", "mom", "commA", "commB"]) : ["bean", "mom", "friend", "stranger"];
    this.sh.guard(who.map((w) => g4(headAt(id, t, w), 0.26)));
    const b = busAt(id, t), breathe = 1 - 0.3 * b.speed * (0.5 + 0.5 * Math.sin(b.drive * 0.55));
    this.c.set(look.light.sunCol);
    this.sh.look(this.c, 0.42 * K.sun * breathe, t);
    this.motes.look(this.c, 0.9 * K.motes * breathe, t);
    // THE PEAK: a hot pop-art rim behind BEAN (magenta + yellow)
    const h = v(headAt(id, t, "bean"));
    this.rim.pos(0, h, 1.7); this.rim.pos(1, h.clone().add(new THREE.Vector3(0, 0.1, 0)), 0.95);
    this.rim.col(0, this.c.setRGB(1.0, 0.25, 0.7), 0.55 * K.peak); this.rim.col(1, this.c.setRGB(1.0, 0.9, 0.3), 0.5 * K.peak);
    this.rim.commit(K.peak > 0.01);
  }
  hide() { this.root.visible = false; }
}

// ============================================================================================ HEAD
const H = (x: number, y: number, z: number): V3 => [HEAD[0] + x, HEAD[1] + y, HEAD[2] + z];
const GL = 14;   // frost glints
export class HeadFx {
  root = new THREE.Group();
  private jaw: Shaft; private air: Streaks; private snow: Streaks; private glint: Glows; private blood: Glows; private hq: Glows;
  private heatMist: Mist; private coolMist: Mist; private eyesW: WallWash;
  private c = new THREE.Color();
  constructor() {
    const R = this.root, M = MOUTHD;
    this.jaw = new Shaft(R, 24);
    this.jaw.room(H(M.x0, 0.0, M.backZ - 0.2), H(M.x1, M.ceilY, 3.0), H(0, 0, 0));
    this.jaw.shape([0.5, 1.0], 0.05, 0.2, 0.55);
    const lo = v(H(-2.0, 1.0, M.backZ + 0.1)), hi = v(H(2.0, 3.9, 0.3));
    // (qa) a real BLAST: denser, fatter streaks + bigger flakes rushing at the lens
    this.air = new Streaks(R, 180, 77, lo, hi, { len: [0.5, 1.4], wid: [0.016, 0.04], speed: 10, swirl: 0.14 });
    this.snow = new Streaks(R, 150, 91, lo, hi, { len: [0.05, 0.09], wid: [0.05, 0.09], speed: 4.5, swirl: 0.32 });
    const gl: { p: THREE.Vector3; s: number; bias?: number }[] = [];
    for (let i = 0; i < GL; i++) gl.push({ p: v(H(-2.1 + (i / (GL - 1)) * 4.6, 4.16 - (i % 3) * 0.05, -1.6 + ((i * 7) % 5 - 2) * 0.12)), s: 0.14 + (i % 3) * 0.04, bias: 0.12 });
    this.glint = new Glows(R, gl, 0.5);
    this.blood = new Glows(R, [0, 1, 2].map(() => ({ p: new THREE.Vector3(), s: 0.5, bias: 0.15 })), 0.4);
    this.hq = new Glows(R, [
      { p: v(H(RAD_L[0], RAD_L[1], RAD_L[2] + 0.1)), s: 1.9, bias: 0.05 },      // 0 the radiator: amber (hot)
      { p: v(H(RAD_L[0], RAD_L[1], RAD_L[2] + 0.1)), s: 1.7, bias: 0.05 },      // 1 the radiator: aqua (flooded)
      { p: v(H(THERMO_L[0], THERMO_L[1], THERMO_L[2])), s: 1.0, bias: -0.04 },  // 2 the gauge halo
      { p: v(H(0, HQ_FLOOR + 1.0, -1.2)), s: 3.4, bias: 0 },                    // 3 the room's heat bloom
    ], 0.5);
    this.heatMist = new Mist(R, v(H(0, HQ_FLOOR, -0.8)), HQD.x1 - HQD.x0, 2.6, 0.2, 1.5, 3);
    this.coolMist = new Mist(R, v(H(0, HQ_FLOOR, -0.8)), HQD.x1 - HQD.x0, 2.6, 0.05, 0.5, 2);
    this.eyesW = new WallWash(R, v(H(EYES_L[0], EYES_L[1], EYES_L[2])), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), EYES_W + 0.12, EYES_H + 0.12, 0.35);
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, sunDir: THREE.Vector3, _look: LookDef, K: FK) {
    this.root.visible = true;
    const C = coolAt(id, t), J = jawGap(id, t), M = MOUTHD;
    // the warm outside light pouring in through the open jaw
    const top = J.top, bot = Math.max(HEAD[1] + 0.42, J.bot), h = Math.max(0.05, top - bot), open = Math.min(1, C.jaw);
    const d = sunDir.clone().negate().normalize();
    this.jaw.windows(new THREE.Vector3(HEAD[0], (top + bot) / 2, HEAD[2] + M.backZ + 0.03), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 3.9, h, 1, 4.0, d, 5.5, 0.5);
    this.jaw.guard([g4(headAt(id, t, "crew"), 0.3)]);
    const warm = this.c.setRGB(1.0, 0.8, 0.5).lerp(new THREE.Color(0.62, 0.86, 1.15), C.air * 0.95);   // (qa) the shaft turns icy blue in the blast
    this.jaw.look(warm, 0.22 * open * Math.max(K.key, 0.4), t);
    // the icy blast: streaks + snow toward the camera
    this.air.look(this.c.setRGB(0.75, 0.95, 1.1), 0.85 * C.air * K.air, t);
    this.snow.look(this.c.setRGB(0.95, 1.0, 1.1), 1.0 * C.air * K.air, t);
    // frost glints under the palate (hold-twinkles, never a strobe)
    for (let i = 0; i < GL; i++) this.glint.col(i, this.c.setRGB(0.85, 0.97, 1.1), 0.7 * C.frost * K.frost * (0.25 + 0.75 * tw(f, i, 5)));
    this.glint.commit(C.frost > 0.01);
    // the fresh-blood front racing up the pipe (a bright head + a fading trail)
    const bk = C.blood > 0.001 && C.blood < 0.999 ? 1 : 0;
    [0, 0.02, 0.045].forEach((o, i) => { this.blood.pos(i, v(pipeAt(Math.max(0, C.blood - o))), 0.55 - i * 0.12); this.blood.col(i, this.c.setRGB(1.0, 0.18, 0.15), bk * (0.8 - i * 0.22) * K.glow); });
    this.blood.commit(bk > 0);
    // BRAIN HQ: hot radiator + bloom (amber), flooded radiator (aqua), the gauge halo (red -> blue)
    this.hq.col(0, this.c.setRGB(1.0, 0.45, 0.15), 0.42 * K.heat * K.glow);
    this.hq.col(1, this.c.setRGB(0.35, 0.85, 1.0), 0.4 * C.flood * K.glow);
    this.hq.col(2, this.c.setRGB(1.0, 0.25, 0.15).lerp(new THREE.Color(0.3, 0.7, 1.0), C.flood), 0.25 * K.glow);
    this.hq.col(3, this.c.setRGB(1.0, 0.45, 0.15), 0.2 * K.heat);
    this.hq.commit(true);
    this.heatMist.holes([]); this.heatMist.look(this.c.setRGB(1.0, 0.55, 0.25), 0.1 * K.heat * K.mist / 0.3, t);
    this.coolMist.look(this.c.setRGB(0.5, 0.85, 1.0), 0.12 * C.flood * K.mist / 0.35, t);
    this.eyesW.look(this.c.setRGB(1.0, 0.78, 0.45).lerp(new THREE.Color(0.6, 0.85, 1.0), C.flood), 0.16 * K.glow);
  }
  hide() { this.root.visible = false; }
}
