// OWNER: agent a (sets). THE EYELID VIEW (local to LIDS, sets_layout LIDSD; shot 2 "lids", 48-86: "you don't see black.").
//   What you see with your eyes SHUT (the POV): a big CONCAVE dome (~7 m wide round LIDS_SCREEN_L, facing LIDS_CAM_L: it fills every
//   framing, no edge ever shows) with ONE self-lit shader: a soft FUZZY CHARCOAL GREY (EG_PAL eigen / eigenHi / eigenDk; on-screen
//   targets via untone), slowly drifting cloudy blobs (lidsAt.drift: smooth, never a flicker), a fine grain that CRAWLS (a smooth high-
//   frequency noise translated with t, the clock stepped every 2 frames), a few very faint violet / teal blotches, a faint brighter
//   centre (the "own light"), a soft vignette: clearly GREY, never black (the pure BLACK chip slides in front of it: the difference must
//   be obvious at phone size). THE WARM PINK LID RIMS: two painted planes (upper ~13-19 % of the frame, lower ~10 %, curved edges, a
//   glowing rim where the light comes through the skin, lash silhouettes), breathing slowly (lidsAt.breathe). The upper lid at the
//   watermark corner is a calm soft pink band (the lashes start right of x 40 % and sit below the band).
import * as THREE from "three";
import { LIDS, EG_PAL, lidsAt, FPS } from "./story";
import { LIDSD } from "./sets_layout";
import { ctex } from "../bridge/paint";
import { untone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";

const TAU = Math.PI * 2;
const v3 = (h: string) => { const c = untone(h); return new THREE.Vector3(c.r, c.g, c.b); };
const FS = /* glsl */ `
uniform vec3 uBase; uniform vec3 uHi; uniform vec3 uDk; uniform vec3 uVio; uniform vec3 uTeal; uniform float uT; uniform float uTg;
varying vec2 vP;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.0, w = 0.5; for (int k = 0; k < 5; k++) { a += w * vnz(p); p = p * 2.03 + vec2(3.1, 1.7); w *= 0.5; } return a; }
void main(){
  vec2 p = vP;
  // big slow cloudy blobs (two layers drifting against each other)
  float b1 = fbm(p * 0.9 + vec2(uT * 0.05, -uT * 0.03));
  float b2 = fbm(p * 1.7 + vec2(-uT * 0.07, uT * 0.04) + 5.3);
  float cl = smoothstep(0.25, 0.8, 0.6 * b1 + 0.4 * b2);
  vec3 col = mix(uDk, uHi, cl);
  col = mix(col, uBase, 0.3);
  // faint coloured blotches (very subtle)
  float bv = smoothstep(0.58, 0.82, fbm(p * 0.6 + vec2(uT * 0.04, 2.0)));
  float bt = smoothstep(0.6, 0.85, fbm(p * 0.7 + vec2(7.0, -uT * 0.035)));
  col = mix(col, uVio, 0.22 * bv); col = mix(col, uTeal, 0.16 * bt);
  // the fine crawling grain (smooth noise, translated: never a reseed flicker)
  float gr = vnz(p * 70.0 + vec2(uTg * 2.3, uTg * 1.1)) * 0.6 + vnz(p * 140.0 - vec2(uTg * 1.7, uTg * 2.9)) * 0.4;
  col *= 0.93 + 0.14 * gr;
  // a faint brighter centre (the eye's "own light"), a soft vignette (never black)
  float r = length(p - vec2(0.0, 0.0));
  col *= mix(1.08, 0.78, smoothstep(0.4, 3.0, r));
  // (QA B5) lifted to a soft MID charcoal (on-screen luma ~75-90): it reads GREY next to the BLACK chip, even at phone size in dark mode
  col *= 2.1;
  gl_FragColor = vec4(col, 1.0);
}`;

/** a lid plane's painted texture: top (upper lid) or bottom (lower lid). The canvas is the whole plane; transparent below / above the edge */
const lidTex = (upper: boolean) => ctex(upper ? "egLidU" : "egLidL", 1024, 1024, (g, r) => {
  g.clearRect(0, 0, 1024, 1024);
  // the lid edge: a curve (in canvas px: y of the edge at x), the lid skin on the outer side
  const edge = (x: number) => { const u = (x - 512) / 512; return upper ? 560 + 130 * u * u - 18 * u : 470 - 100 * u * u; };
  const skin = g.createLinearGradient(0, upper ? 0 : 1024, 0, upper ? 720 : 300);
  skin.addColorStop(0, EG_PAL.lidDk); skin.addColorStop(0.55, "#d8828c"); skin.addColorStop(1, EG_PAL.lid);
  g.fillStyle = skin; g.beginPath(); g.moveTo(0, upper ? 0 : 1024);
  for (let x = 0; x <= 1024; x += 8) g.lineTo(x, edge(x));
  g.lineTo(1024, upper ? 0 : 1024); g.closePath(); g.fill();
  // soft warm blood-glow blobs in the skin (light through the lid)
  for (let i = 0; i < 9; i++) { const x = r() * 1024, y = upper ? 120 + r() * 300 : 700 + r() * 250, rr = 80 + 120 * r(); const gl = g.createRadialGradient(x, y, 0, x, y, rr); gl.addColorStop(0, "rgba(255,190,170,0.35)"); gl.addColorStop(1, "rgba(255,190,170,0)"); g.fillStyle = gl; g.globalCompositeOperation = "source-atop"; g.fillRect(x - rr, y - rr, 2 * rr, 2 * rr); g.globalCompositeOperation = "source-over"; }
  // the glowing rim along the edge (light coming through the thin lid edge), then the ink line
  g.lineCap = "round"; g.lineJoin = "round";
  const stroke = (w: number, c: string, dy: number) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let x = 0; x <= 1024; x += 8) { const y = edge(x) + dy; if (x) g.lineTo(x, y); else g.moveTo(x, y); } g.stroke(); };
  stroke(46, "rgba(255,200,190,0.35)", upper ? -14 : 14); stroke(22, "rgba(255,226,214,0.75)", upper ? -6 : 6); stroke(9, EG_PAL.lash, 0);
  // lash silhouettes: curved strokes pointing INTO the frame (upper: down; lower: up); the upper set starts right of x 40 %
  g.strokeStyle = EG_PAL.lash;
  const n = upper ? 26 : 22;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, x = upper ? 400 + u * 600 : 60 + u * 904, y0 = edge(x), L = (upper ? 52 : 30) * (0.75 + 0.5 * r()) * (upper ? 0.6 + 0.6 * Math.sin(u * Math.PI) : 0.5 + 0.5 * Math.sin(u * Math.PI));
    const lean = (x - 512) / 512 * 0.7, dir = upper ? 1 : -1;
    g.lineWidth = upper ? 7 : 5; g.beginPath(); g.moveTo(x, y0);
    g.quadraticCurveTo(x + lean * L * 0.4, y0 + dir * L * 0.7, x + lean * L * 0.9 + 6, y0 + dir * L); g.stroke();
  }
  // (QA C19) the upper lid's LEFT part: short, sparse lashes pointing down INTO the frame (below the lid line: under the watermark band)
  if (upper) for (let i = 0; i < 9; i++) {
    const x = 70 + i * 36 + 8 * r(), y0 = edge(x), L = 22 + 10 * r() + i * 1.5, lean = (x - 512) / 512 * 0.7;
    g.lineWidth = 6; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + lean * L * 0.4, y0 + L * 0.7, x + lean * L * 0.9 + 5, y0 + L); g.stroke();
  }
});

export class LidsShell {
  root = new THREE.Group();
  private mat: THREE.ShaderMaterial;
  private upper: THREE.Mesh; private lower: THREE.Mesh;
  constructor() {
    const g = this.root, D = LIDSD;
    g.position.set(...LIDS);
    // THE FUZZ DOME: a bent plane, concave toward the lens (its edges curl toward the camera)
    const geo = new THREE.PlaneGeometry(9, 9, 48, 48), p = geo.getAttribute("position") as THREE.BufferAttribute;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, 0.07 * (x * x + y * y)); }
    geo.computeVertexNormals();
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uBase: { value: v3(EG_PAL.eigen) }, uHi: { value: v3(EG_PAL.eigenHi) }, uDk: { value: v3(EG_PAL.eigenDk) }, uVio: { value: v3("#56506e") }, uTeal: { value: v3("#4a5a60") }, uT: { value: 0 }, uTg: { value: 0 } },
      vertexShader: "varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: FS, fog: false,
    });
    const dome = new THREE.Mesh(geo, this.mat); dome.position.set(...D.screen); dome.layers.set(NOINK); g.add(dome);   // (no ink: the fuzz has no edges)
    // THE LID RIMS: painted planes 2.1 m in front of the lens (the frame is ~1.1 x 1.96 m there)
    const LZ = -0.5, PW = 1.9, PH = 1.9;
    const mk = (upper: boolean) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(PW, PH), new THREE.MeshBasicMaterial({ map: lidTex(upper), transparent: true, depthWrite: false, fog: false }));
      m.position.set(D.cam[0], D.cam[1] + (upper ? 0.813 : -0.861), LZ); m.renderOrder = 3; m.layers.set(NOINK); g.add(m); return m;
    };
    this.upper = mk(true); this.lower = mk(false);
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = false; o.receiveShadow = false; });
  }
  update(id: number, t: number, f: number) {
    const L = lidsAt(id, t), D = LIDSD;
    this.mat.uniforms.uT.value = L.drift; this.mat.uniforms.uTg.value = Math.floor(f / 2) * (2 / FPS) * 6;
    const b = L.breathe;
    this.upper.position.y = D.cam[1] + 0.813 - 0.018 * b; this.lower.position.y = D.cam[1] - 0.861 + 0.012 * b;
  }
}
export const LIDS_TAU = TAU;
