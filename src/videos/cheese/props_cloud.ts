// OWNER: agent b (props). THE THOUGHT CLOUD: a wide soft card in the world (story cloudAt: one fixed place per framing, always BEHIND the heads; it writes DEPTH so the ink of the things behind it never shows through) + small round puffs that lead to BEAN's hair, and THE MEANING in it (props_pics).
//   229-246: the lens pushes in: a soft round opening grows in the empty cloud and we fly down a tunnel of glowing crystal plates (THE CAVE's own colours), drawn by a shader so that it stays sharp however near the lens comes.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Dyn, canvasTex } from "./props_kit";
import { CE_PAL as P, cloudAt, camAt, cutAt, shotAt, letterAt, LETTERS, LET_H, BANK_Z, BEAT, PUSH, smooth } from "./story";
import { DRAW, LIVE } from "./props_pics";
const W = 1280, H = 800, SS = 1.4;   // (design units; SS = canvas px per unit)
const LOBES: [number, number, number][] = [[232, 462, 172], [392, 300, 186], [648, 236, 214], [902, 304, 192], [1062, 470, 164], [902, 584, 176], [650, 612, 178], [398, 588, 180]], CORE: [number, number, number, number] = [320, 270, 640, 350];
const VS = "varying vec2 vQ; void main(){ vQ = vec2(uv.x * 1280.0, (1.0 - uv.y) * 800.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
/** the crystal tunnel: voronoi plates in (angle, log radius) around the cloud's middle; uV = design units per frame width at the lens, uT = 0..1 through the push */
const FS = `uniform float uV, uT; uniform vec3 uL[8]; varying vec2 vQ;
vec2 h2(vec2 p){ p.x = mod(p.x, 11.0); return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
void main(){
  float d = max(abs(vQ.x - 640.0) - 320.0, abs(vQ.y - 445.0) - 175.0); for (int i = 0; i < 8; i++) d = min(d, length(vQ - uL[i].xy) - uL[i].z + 15.0);
  vec2 q = (vQ - vec2(640.0, 418.0)) / uV; float r = length(q), op = 1.9 * uT * uT + 0.16 * smoothstep(0.0, 0.12, uT) + 0.35 * uT;
  float edge = r + 0.03 * sin(atan(q.y, q.x) * 5.0 + 1.0) + 0.02 * sin(atan(q.y, q.x) * 9.0), a = 1.0 - smoothstep(op * 0.72, op, edge); a *= smoothstep(1.0, -3.0, d); if (a < 0.004) discard;
  vec2 g = vec2(atan(q.y, q.x) / 6.28318 * 11.0 + 5.5 + 0.35 * uT, log(r + 0.012) * 2.1 - uT * 3.4), c = floor(g), f = fract(g), m1 = vec2(9.0), id = vec2(0.0), dv = vec2(0.0);
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { vec2 o = vec2(float(x), float(y)), k = h2(c + o) * 0.84 + 0.08, w = o + k - f; float l = dot(w, w); if (l < m1.x) { m1 = vec2(l, m1.x); id = c + o; dv = w; } else if (l < m1.y) m1.y = l; }
  float e = 9.0; for (int y = -2; y <= 2; y++) for (int x = -2; x <= 2; x++) { vec2 o = vec2(float(x), float(y)), w = o + h2(c + o) * 0.84 + 0.08 - f; if (dot(w - dv, w - dv) > 1e-4) e = min(e, dot(0.5 * (dv + w), normalize(w - dv))); }
  vec2 hs = h2(id + 3.7); float t = hs.x; vec3 col = t < 0.42 ? vec3(0.20, 0.045, 0.72) : t < 0.68 ? vec3(0.42, 0.10, 0.88) : t < 0.88 ? vec3(0.015, 0.46, 0.50) : vec3(1.0, 0.40, 0.05);
  float face = dot(normalize(vec2(cos(hs.y * 6.28), sin(hs.y * 6.28))), dv); col *= (face > 0.0 ? 1.28 : 0.74) * (0.72 + 0.5 * hs.y) * (1.0 - 0.35 * dv.y);   // (two facets per plate)
  float depth = smoothstep(0.04, 0.62, r); col *= mix(0.95, 0.62, smoothstep(0.35, 1.1, r)); col += vec3(0.62, 0.30, 0.85) * pow(1.0 - depth, 2.0) * 0.9 + vec3(1.15, 0.62, 0.22) * exp(-r * r * 60.0);
  float w = 0.022 + 0.012 * smoothstep(0.1, 0.8, r); col = mix(vec3(0.03, 0.012, 0.07), col, mix(1.0, smoothstep(w, w + 0.02, e), smoothstep(0.05, 0.16, r)));
  col += vec3(0.5, 0.42, 0.7) * smoothstep(0.10, 0.055, e) * smoothstep(0.03, 0.06, e) * 0.5 * smoothstep(0.08, 0.2, r);   // (a lit edge beside the line)
  gl_FragColor = vec4(col, a); }`;
export class ThoughtCloud {
  private m: THREE.Mesh; private d = new Dyn(W * SS, H * SS); private puffs: THREE.Mesh[]; private B = new THREE.Matrix4(); private inn: THREE.Mesh; private u = { uV: { value: 1280 }, uT: { value: 0 }, uL: { value: LOBES.map((l) => new THREE.Vector3(...l)) } };
  constructor(parent: THREE.Object3D) {
    this.d.tex.generateMipmaps = true; this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: this.d.tex, alphaTest: 0.5, alphaToCoverage: true, fog: false })); this.inn = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: this.u, transparent: true, depthWrite: false }));
    for (const [m, o] of [[this.m, 4], [this.inn, 6]] as [THREE.Mesh, number][]) { m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = o; m.matrixAutoUpdate = false; parent.add(m); }
    const t = canvasTex("cePuff", 256, 256, (g) => { const c = (x: number, y: number, r: number, f: string | CanvasGradient) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }; c(128, 128, 122, P.ink); const q = g.createRadialGradient(108, 96, 20, 128, 128, 108); q.addColorStop(0, "#ffffff"); q.addColorStop(0.62, "#fbfaff"); q.addColorStop(1, P.cloudDk); c(128, 128, 103, q); });
    this.puffs = [0, 1, 2].map(() => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: t, alphaTest: 0.5, alphaToCoverage: true, fog: false })); p.layers.set(NOINK); p.frustumCulled = false; p.renderOrder = 3; parent.add(p); return p; });
  }
  private H = new Map<string, boolean>();
  /** a puff that would lie over the letters is left out (decided once per framing: no flicker) */
  private hid(f: number, i: number, q: THREE.Vector3, w: number): boolean {
    const [a, b] = cutAt(f), a1 = a >= BEAT.loopCut ? 0 : a, key = `${a1}|${i}`; let v = this.H.get(key); if (v !== undefined) return v;
    const f1 = a1 === 0 ? 20 : Math.round((a + b) / 2), C = camAt(shotAt(f1).id, f1).pos, L = LETTERS.map((l) => letterAt(l, f1)).filter((s) => s.on), k = (BANK_Z - C[2]) / (q.z - C[2]), x = C[0] + (q.x - C[0]) * k, y = C[1] + (q.y - C[1]) * k, r = 0.045 * w * Math.abs(k);
    v = L.some((s) => Math.abs(x - s.p[0]) < 0.34 + r && y > s.p[1] - r && y < s.p[1] + LET_H + r); this.H.set(key, v); return v;
  }
  update(f: number, cam: THREE.PerspectiveCamera) {
    const S = cloudAt(f), push = f >= PUSH[0] && f < PUSH[1]; this.m.visible = S.on; this.inn.visible = S.on && push; this.puffs.forEach((p) => { p.visible = S.on && !push; }); if (!S.on) return;
    const up = new THREE.Vector3(...S.up), ri = new THREE.Vector3(...S.right), n = ri.clone().cross(up), C = new THREE.Vector3(...S.c), w = S.w * S.k * (W / (W - 180)), h = w * (H / W);
    this.B.makeBasis(ri.clone().multiplyScalar(w), up.clone().multiplyScalar(h), n).setPosition(C); this.m.matrix.copy(this.B); this.m.matrixWorldNeedsUpdate = true;
    if (push) { const c = camAt(2, f), D = Math.abs(new THREE.Vector3(...c.pos).sub(C).dot(n)); this.inn.matrix.copy(this.B).setPosition(C.addScaledVector(n, 0.004)); C.set(...S.c); this.inn.matrixWorldNeedsUpdate = true; this.u.uV.value = ((2 * D * Math.tan((c.fov * Math.PI) / 360)) / w) * W * 0.62; this.u.uT.value = (f - PUSH[0] + 0.5) / (PUSH[1] - PUSH[0]); }
    const live = LIVE[S.pic] ? Math.floor(S.since / 2) * 2 : 0, pop = S.since < 6 ? 0.7 + 0.42 * smooth(S.since / 3) - 0.12 * smooth((S.since - 3) / 3) : 1;
    this.d.set(`${S.pic}|${live}|${pop.toFixed(2)}`, (g) => {
      g.scale(SS, SS); const all = (dx: number, dy: number, dr: number) => { g.beginPath(); for (const [x, y, r] of LOBES) { g.moveTo(x + dx + r + dr, y + dy); g.arc(x + dx, y + dy, r + dr, 0, 7); } g.rect(CORE[0] + dx, CORE[1] + dy, CORE[2], CORE[3]); };
      g.fillStyle = P.ink; all(0, 0, 0); g.fill(); g.save(); all(0, 0, -15); g.clip(); g.fillStyle = "#b4bdf0"; g.fillRect(0, 0, W, H);
      g.filter = "blur(7px)"; g.fillStyle = "#dfe2fb"; all(-4, -20, -20); g.fill(); g.filter = "blur(12px)"; g.fillStyle = "#ffffff"; all(-10, -44, -26); g.fill(); g.filter = "blur(16px)";
      // a warm light from the upper left, every lobe a soft ball, a cool breath in the lower middle
      for (const [x, y, r] of LOBES) { const q = g.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r); q.addColorStop(0, "rgba(255,250,236,0.9)"); q.addColorStop(0.7, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
      const v = g.createRadialGradient(640, 440, 40, 640, 440, 480); v.addColorStop(0, S.pic === "empty" ? "rgba(232,230,250,0.6)" : "rgba(255,255,255,0.9)"); v.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = v; g.fillRect(180, 60, 920, 700); g.filter = "none";
      g.translate(640, 420); g.scale(pop * 1.14, pop * 1.14); DRAW[S.pic](g, live); g.restore();
    });
    // the puffs: one under the cloud, one small, one at the crown of his head (small + apart: the word behind them stays readable)
    const a = C.clone().addScaledVector(up, -S.h * 0.47).addScaledVector(ri, 0.3 * (S.to[0] - C.x)), z = new THREE.Vector3(...S.to), small = S.w < 0.7; this.puffs.forEach((p, i) => { p.position.lerpVectors(a, z, [0.1, 0.42, 0.72][i]); p.quaternion.copy(cam.quaternion); p.scale.setScalar(S.w * S.k * [0.105, 0.075, 0.05][i] * (small ? 0.92 : 1)); if (this.hid(f, i, p.position, S.w) || (i > 0 && f >= BEAT.laugh && f < BEAT.loopCut)) p.visible = false; });
  }
}
