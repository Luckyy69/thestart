// OWNER: agent b (props). THE SEA OF CUTENESS: lush fluffy pompoms (story pomLevel). They pour in at both sides (365-418), fill the hall to the operators' hips, BURST at 421 into one big round fountain BEHIND
// and BESIDE the two, roll off the stage; a shallow ring stays round it and everything sinks away 565-585. Every pompom = one camera-facing painted ball (soft fur, tufted rim, a clean ink line,
// shaded by a sphere light), instanced; pure functions of f. AIRBORNE ones part round every FACE and keep out of the WATERMARK corner (they swing aside in screen space, then shrink).
import * as THREE from "three";
import { TAU } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { TONE } from "../bridge/shade";
import { CU_PAL as P, ROOM, STAGE_R, METER_P, METER_R, BEAT, FPS, hash2, pomLevel, smooth, clamp01 } from "./story";
import { headScr } from "./cast";
const NV = 4, TS = 512;
/** the fur atlas (NV balls side by side): R = strand light / dark, G = 1 fur, 0 ink, A = the tufted shape */
const atlas = () => {
  const cv = document.createElement("canvas"); cv.width = TS * NV; cv.height = TS; const g = cv.getContext("2d")!; g.lineCap = "round";
  for (let v = 0; v < NV; v++) {
    const c = TS / 2, R = TS * 0.37, h = (i: number, k: number) => hash2(i + v * 97, k), N = 34; g.save(); g.translate(TS * v + c, c);
    // the tufted rim: short fat round tufts, each leaning a little
    const rim = (grow: number, col: string) => { g.fillStyle = g.strokeStyle = col; g.beginPath(); g.arc(0, 0, R + grow, 0, TAU); g.fill(); for (let i = 0; i < N; i++) { const a = (i / N) * TAU + 0.08 * (h(i, 1) - 0.5), b = a + 0.2 * (h(i, 2) - 0.35), l = R * (1.02 + 0.12 * h(i, 3)); g.lineWidth = TS * 0.056 + 2 * grow; g.beginPath(); g.moveTo(Math.cos(a) * R * 0.94, Math.sin(a) * R * 0.94); g.lineTo(Math.cos(b) * l, Math.sin(b) * l); g.stroke(); } };
    rim(TS * 0.0195, "rgb(128,0,0)"); rim(0, "rgb(120,255,0)");
    // the coat: rings of short curved strands, from the rim to the middle
    for (let r = 9; r >= 0; r--) { const q = R * (0.1 + 0.105 * r), n = 5 + r * 6; for (let i = 0; i < n; i++) { const s = r * 71 + i, a = ((i + 0.5 * (r % 2) + 0.5 * h(s, 5)) / n) * TAU, l = TS * (0.045 + 0.03 * h(s, 6)), b = a + 0.5 * (h(s, 7) - 0.5), t = h(s, 8), w = t > 0.62 ? 215 : t > 0.3 ? 128 : 48; g.strokeStyle = `rgba(${w},255,0,0.62)`; g.lineWidth = TS * (0.011 + 0.01 * h(s, 9)); g.beginPath(); g.moveTo(Math.cos(a) * q, Math.sin(a) * q); g.quadraticCurveTo(Math.cos(a) * (q + l * 0.6), Math.sin(a) * (q + l * 0.6), Math.cos(a) * q + Math.cos(b) * l, Math.sin(a) * q + Math.sin(b) * l); g.stroke(); } }
    g.restore();
  }
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 4; return t;
};
const VERT = /* glsl */ `attribute vec4 iP; attribute vec4 iC; attribute vec2 iR; varying vec2 vP; varying vec2 vU; varying vec2 vQ; varying vec4 vC;
void main(){ vP = position.xy * 2.703; float c = cos(iR.x), s = sin(iR.x); vec2 q = vec2(c * position.x - s * position.y, s * position.x + c * position.y); vQ = q; vU = vec2((q.x + 0.5 + iR.y) / ${NV.toFixed(1)}, q.y + 0.5); vC = iC;
  vec4 m = viewMatrix * vec4(iP.xyz, 1.0); m.xy += position.xy * iP.w * 2.703; gl_Position = projectionMatrix * m; }`;
const FRAG = /* glsl */ `uniform sampler2D map; uniform vec3 uLitCol; uniform vec3 uShadeCol; uniform vec3 ink; varying vec2 vP; varying vec2 vU; varying vec2 vQ; varying vec4 vC;
void main(){ if (max(abs(vQ.x), abs(vQ.y)) > 0.492) discard; vec4 t = texture2D(map, vU); float a = clamp((t.a - 0.5) / max(fwidth(t.a), 0.08) + 0.5, 0.0, 1.0); if (a < 0.04) discard;
  vec2 p = vP; float rr = min(dot(p, p), 1.0); vec3 n = vec3(p, sqrt(1.0 - rr)); float d = dot(n, normalize(vec3(-0.42, 0.72, 0.55)));
  float k = smoothstep(-0.55, 0.75, d + 0.35 * (t.r - 0.47)); vec3 base = vC.rgb; float y = dot(base, vec3(0.3, 0.6, 0.1)); vec3 sh = max(mix(vec3(y), base, 1.35), 0.0) * (uShadeCol * 0.62 + 0.24), li = base * (uLitCol * 0.52 + 0.4);
  vec3 c = mix(sh, li, k) * (0.86 + 0.3 * t.r); c += vec3(1.0, 0.94, 0.9) * (0.16 * pow(max(d, 0.0), 5.0) + 0.1 * smoothstep(0.55, 1.0, rr) * max(n.y, 0.0)); c *= mix(0.42, 1.0, vC.a);
  gl_FragColor = vec4(mix(ink, c, smoothstep(0.35, 0.75, t.g)), a); }`;
type Pm = { x: number; z: number; r: number; dy: number; s: number };
const SEA: Pm[] = []; for (let j = 0; j < 17; j++) for (let i = -13; i <= 13; i++) for (let l = 0; l < 2; l++) { const s = i * 91 + j * 17 + l * 7, x = i * 0.25 + (j % 2) * 0.125 + (hash2(s, 1) - 0.5) * 0.12, z0 = -2.4 + j * 0.2 + (hash2(s, 2) - 0.5) * 0.1, z = Math.abs(z0) < 0.13 ? (z0 < 0 ? -0.13 : 0.13) : z0, t = hash2(s, 3);   /* (off the cast's card plane) */ if (Math.abs(x) < 3.1) SEA.push({ x, z, r: 0.1 + 0.07 * t + (t > 0.86 ? 0.06 : 0), dy: l ? -0.22 : 0.09 * (hash2(s, 4) - 0.5), s }); }
/** THE POUR (N1) and THE FOUNTAIN (N2: behind + beside; every ball flies one round arc) */
const N1 = 150, N2 = 210, N = SEA.length + N1 + N2;
export class PomSea {
  private m: THREE.Mesh; private g = new THREE.InstancedBufferGeometry(); private P = new Float32Array(N * 4); private C = new Float32Array(N * 4); private R = new Float32Array(N * 2); private col = P.pom.map((c) => new THREE.Color(c)); private n = 0;
  private aP = new THREE.InstancedBufferAttribute(this.P, 4); private aC = new THREE.InstancedBufferAttribute(this.C, 4); private aR = new THREE.InstancedBufferAttribute(this.R, 2);
  constructor(root: THREE.Object3D) {
    const q = new THREE.PlaneGeometry(1, 1); this.g.index = q.index; this.g.setAttribute("position", q.getAttribute("position")); this.g.setAttribute("iP", this.aP); this.g.setAttribute("iC", this.aC); this.g.setAttribute("iR", this.aR);
    const mat = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: { map: { value: atlas() }, uLitCol: TONE.uLitCol, uShadeCol: TONE.uShadeCol, ink: { value: new THREE.Color("#2a1030") } } }); mat.alphaToCoverage = true;
    this.m = new THREE.Mesh(this.g, mat); this.m.frustumCulled = false; this.m.layers.set(NOINK); root.add(this.m);
  }
  private put(x: number, y: number, z: number, r: number, s: number, rot: number, ao: number) { if (r <= 0.006) return; const i = this.n++, c = this.col[Math.floor(hash2(s, 5) * this.col.length) % this.col.length]; this.P.set([ROOM[0] + x, y, ROOM[2] + z, r], i * 4); this.C.set([c.r, c.g, c.b, ao], i * 4); this.R.set([rot, Math.floor(hash2(s, 11) * NV) % NV], i * 2); }
  update(on: boolean, f: number, id: number, cam: THREE.PerspectiveCamera) {
    const L = pomLevel(f), T = f - BEAT.overload; this.m.visible = on && L > -0.88; if (!this.m.visible) return; this.n = 0;
    // the two faces on screen (1440 x 2560 px), for everything that flies
    const heads = (["bean", "pal"] as const).map((w) => headScr(id, f / FPS, w)), RT = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion), UP = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), FW = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), th = Math.tan((cam.fov * Math.PI) / 360), v = new THREE.Vector3();
    const fly: { x: number; y: number; z: number; r: number; s: number; rot: number; px: number; X0: number; Y0: number; X: number; Y: number; R: number }[] = [];
    const air = (x: number, y: number, z: number, r: number, s: number, rot: number) => { v.set(ROOM[0] + x, y, ROOM[2] + z).sub(cam.position); const d = v.dot(FW); if (d < 0.35) return; const px = 1280 / (th * d), X = 720 + v.dot(RT) * px, Y = 1280 - v.dot(UP) * px; fly.push({ x, y, z, r, s, rot, px, X0: X, Y0: Y, X, Y, R: r * px * 1.2 }); };
    const mv0 = new THREE.Vector3(...METER_P).sub(cam.position), md = mv0.dot(FW), mpx = 1280 / (th * Math.max(0.5, md)), MT = [720 + mv0.dot(RT) * mpx, 1280 - mv0.dot(UP) * mpx, METER_R * 1.16 * mpx];   // (the meter keeps a clear zone while it fills)
    const guard = ({ x, y, z, r, s, rot, px, X0, Y0, X: X1, Y: Y1, R }: (typeof fly)[number]) => {
      let X = X1, Y = Y1, k = 1;
      for (const h of heads) { const need = h[2] * 1.38 + R, dx = X - h[0], dy = Y - (h[1] - 0.12 * h[2]), q = Math.hypot(dx, dy); if (q < need) { const o = Math.max(1, q); X = h[0] + (dx / o) * need; Y = h[1] - 0.12 * h[2] + (dy / o) * need; k = Math.min(k, smooth((q / need - 0.25) / 0.45)); } }
      if (T < 0) { const dx = X - MT[0], dy = Y - MT[1], q = Math.hypot(dx, dy), need = MT[2] + R; if (q < need) { const sd = dx > -0.4 * MT[2] ? 1 : -1; X = MT[0] + sd * Math.sqrt(Math.max(0, need * need - dy * dy)); } }
      for (const h of heads) k = Math.min(k, clamp01((Math.hypot(X - h[0], Y - h[1]) - h[2] * 1.3) / R));          // (pushed off one face it must not cross the other)
      k = Math.min(k, clamp01((Math.hypot(Math.max(0, X - 0.47 * 1440), Math.max(0, Y - 0.14 * 2560)) - 8) / R));    // the watermark corner
      this.put(x + (RT.x * (X - X0) - UP.x * (Y - Y0)) / px, y + (RT.y * (X - X0) - UP.y * (Y - Y0)) / px, z + (RT.z * (X - X0) - UP.z * (Y - Y0)) / px, r * k, s, rot, 1);
    };
    for (const p of SEA) {
      const R = Math.hypot(p.x, p.z), inn = R < STAGE_R + p.r, wave = 0.045 * Math.sin(f * 0.22 + p.x * 2.2 + p.z * 1.7) * smooth((L + 0.3) / 0.6), edge = Math.max(0, p.z - 0.35) * 0.62; let x = p.x, z = p.z, r = p.r, y = L + p.dy + wave - r * 0.7 - edge - (inn ? 0.3 * (1 - R / STAGE_R) * (1 - smooth((L - 0.1) / 0.5)) : 0);
      if (T >= 0 && inn) { const u = smooth((T - 15 - 3 * hash2(p.s, 6)) / 10), R1 = STAGE_R + 0.12 + 0.5 * hash2(p.s, 7), q = R < 0.05 ? 1 : (R + (R1 - R) * u) / R; x *= q; z *= q; r *= hash2(p.s, 8) > 0.45 || p.z > 0.2 ? 1 - smooth((u - 0.35) / 0.6) : 1; y += 0.12 * Math.sin(Math.PI * u) - (p.r - r) * 1.6; if (T > 28) { y = L + p.dy - r * 0.7; if (hash2(p.s, 8) > 0.45 || p.z > 0.2) r = 0; } }
      if (T >= 10 && inn) { const Rn = Math.hypot(x, z), on = smooth((STAGE_R + 0.12 - Rn) / 0.14); y = Math.max(y, y + (r * 0.92 - y) * on); if (T > 26) r *= 1 - on; }   // (on the stage they roll on the floor, never sliced by it)
      if (y < -1.05) r = 0; this.put(x, y, z, r, p.s, p.s + (T >= 0 && T < 30 && inn ? T * 0.12 : 0), p.dy < -0.15 ? 0.45 : 0.86 + 0.14 * clamp01((p.dy + 0.045) / 0.09));
    }
    // THE POUR: two broad falls, left + right, behind the operators
    if (f >= 360 && f < 424) for (let i = 0; i < N1; i++) { const sd = i % 2 ? 1 : -1, per = 16, g = f - 361 - ((i * 0.36) % 54), k = Math.floor(g / per), c = g - k * per, u = c / per; if (g < 0 || f - c >= 409) continue; const x = sd * (1.5 - 0.42 * u + 0.75 * (hash2(i, 1) - 0.4)), y = 4.4 + 0.7 * u - 4.7 * u * u; if (y < L - 0.2) continue; const t = hash2(i, 3); air(x, y, -1.75 + 1.35 * hash2(i, 2), 0.1 + 0.09 * t + (t > 0.85 ? 0.05 : 0), i + 500, i + f * 0.11); }
    // THE FOUNTAIN: 421. A round crown thrown up behind and beside them, big + small, the last ones just before 450
    if (T >= 0 && T < 36) for (let i = 0; i < N2; i++) {
      const h = (k: number) => hash2(i * 3 + 11, k), side = i % 5 === 0, sd = i % 2 ? 1 : -1, t0 = side ? 1 + 6 * h(1) : 9 * h(1) * h(1), dur = 19 + 8 * h(2), g = T - t0 + 0.5; if (g < 0 || g >= dur) continue;
      const u = Math.pow(g / dur, 0.84), x0 = side ? sd * (1.15 + 0.35 * h(3)) : (h(3) - 0.5) * 2.6, x = x0 + (side ? sd * 0.55 : x0 * 0.85 + (h(4) - 0.5) * 1.5) * u, z = side ? 0.15 + 0.6 * h(5) : -0.7 - 1.5 * h(5), H = side ? 0.35 + 0.9 * h(6) : 1.0 + 5.2 * Math.pow(h(6), 0.75), y = 0.75 - 0.75 * u + 4 * H * u * (1 - u), t = h(7), r = (side ? 0.14 : 0.12) + 0.1 * t + (t > 0.85 ? 0.05 : 0);
      if (y < L - 0.25) continue; air(x, y, z, r * smooth((g + 1.2) / 3) * (1 - smooth((g / dur - 0.88) / 0.12)), i + 900, i + f * (0.06 + 0.08 * h(8)) * sd);
    }
    // they elbow each other apart on screen: never a small ball in the middle of a big one
    for (let q = 0; q < 4; q++) for (let i = 0; i < fly.length; i++) for (let j = i + 1; j < fly.length; j++) { const a = fly[i], b = fly[j], need = 0.36 * (a.R + b.R) + 0.42 * Math.max(a.R, b.R), dx = b.X - a.X, dy = b.Y - a.Y; if (Math.abs(dx) > need || Math.abs(dy) > need) continue; const l = Math.hypot(dx, dy); if (l >= need) continue; const o = (0.5 * (need - l)) / Math.max(1, l), wa = b.R / (a.R + b.R); a.X -= dx * o * 2 * wa; a.Y -= dy * o * 2 * wa; b.X += dx * o * 2 * (1 - wa); b.Y += dy * o * 2 * (1 - wa); }
    fly.forEach(guard);
    // (the painted alpha is tested, the depth buffer sorts)
    this.g.instanceCount = this.n; this.aP.needsUpdate = this.aC.needsUpdate = this.aR.needsUpdate = true;
  }
}
