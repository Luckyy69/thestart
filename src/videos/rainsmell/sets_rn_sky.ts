// OWNER: agent a (sets). THE SKY of THE GARDEN: THE SUN DISC + THE STORM BANK (a HUGE soft painted cloud wall, three layers).
//   THE BANK is painted ONCE on canvases in ANGULAR space (x = degrees to the right of its leading edge, y = elevation degrees) and mapped onto
//   grids laid on far planes through story's sky geometry (the same bearing / elevation maths as stormSkyPt), so the billows keep their round
//   shapes from every camera. Each layer has a GOLDEN painting (blue-violet bellies, lavender tops, bright GOLD crescents on the sun-side
//   edges: the low sun sits just BEHIND the bank, so every billow facing it glows) and a RAIN painting (soft cool lavender-blue, white-lilac
//   lit edges): the shader blends them on story dusk(t). The leading edge glows GOLD where the hidden sun lights it (sunCoverAt.rim: bright
//   while it crosses the disc 270-284, then a soft glow). The upper leading edge leans back to the right (the watermark corner stays sky).
//     L0 TOWERS  soft round towers behind the wall: they RISE 100-140 (stormAt.rise) and sink again on THE LOOP 766-792
//     L1 WALL    the main wall: its lumpy LEADING EDGE (stormAt.edge) is what slides over THE SUN DISC at 270-284
//     L2 SCUD    low front rolls (a little ahead + faster: they roll in on stormAt.rise)
//   Boil: a gentle loop-safe wobble (stormAt.boil). Never black: the darkest belly is a bright mid violet.
import * as THREE from "three";
import { GARDEN, SUN_B, SUN_EL, SUN_R_DEG, STORM_Z, beanHeadPt, sunDiscPt } from "./story";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

/** a point on a far plane z (world) at bearing bd (deg) + elevation el (deg) seen from BEAN's head (= story skyPt) */
export const angPt = (bd: number, el: number, z: number): THREE.Vector3 => {
  const h = beanHeadPt(), b = (bd * Math.PI) / 180, dz = GARDEN[2] + z - h[2], s = dz / Math.sin(b);
  return new THREE.Vector3(h[0] + Math.cos(b) * s, h[1] + Math.abs(s) * Math.tan((el * Math.PI) / 180), GARDEN[2] + z);
};
const rng = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

type Bil = { x: number; y: number; r: number };
type Pal = { top: string; mid: string; belly: string; warm: string; warmK: number; hi: string; hiK: number; ao: string; lit: string; litB: string; litK: number; litMin: number };
/** golden: the bank lit from BEHIND by the low sun on its left: a lavender top, blue-violet bellies, a warm peach glow toward the sun, soft
 *  gold edges on every billow facing the sun (strongest near the leading edge) */
const GOLD: Pal = { top: "#bcaeea", mid: "#8e84d4", belly: "#6c68bc", warm: "#ffb4a0", warmK: 0.42, hi: "#e8dcff", hiK: 0.42, ao: "rgba(60,46,132,0.42)", lit: "#ffe29a", litB: "#ffbe78", litK: 0.85, litMin: 0.3 };
/** rain: the same billows in a soft cool lavender-blue, white-lilac lit tops (bright, never grey) */
const RAIN: Pal = { top: "#e2e2fa", mid: "#b6b8ec", belly: "#9496d8", warm: "#f0e4ff", warmK: 0.2, hi: "#ffffff", hiK: 0.5, ao: "rgba(84,84,168,0.36)", lit: "#ffffff", litB: "#ece8ff", litK: 0.6, litMin: 0.45 };

/** the layer specs: angular box [x0, x1] x [y0, y1] (deg), the leading-edge lean, the billow generator */
type Spec = { key: string; x0: number; x1: number; y0: number; y1: number; ppd: number; seed: number; edgeX: (y: number) => number; top: (x: number) => number; rMin: number; rMax: number; edgeR: [number, number] };
/** the leading edge's lean: straight up through the sun band, leaning back to the right above ~10 deg (a low rolling front; the upper
 *  sky on the sun side stays open: THE WATERMARK corner is plain sky even once the sun is swallowed) */
const LEAN = (y: number) => Math.max(0, y - 10) * 1.9 + Math.max(0, y - 20) * 0.4;
const SPECS: Spec[] = [
  { key: "T", x0: 4, x1: 84, y0: 4, y1: 54, ppd: 24, seed: 31, edgeX: (y) => 7 + LEAN(y) * 0.5, top: (x) => 36 + 8 * Math.sin(x * 0.11 + 0.6) + 5 * Math.sin(x * 0.27 + 2), rMin: 4.4, rMax: 7.6, edgeR: [4.2, 6] },
  { key: "W", x0: -5, x1: 84, y0: -7, y1: 34, ppd: 34, seed: 7, edgeX: (y) => LEAN(y), top: (x) => 21 + 4.5 * Math.sin(x * 0.16 + 1.1) + 3 * Math.sin(x * 0.41), rMin: 3.2, rMax: 6.2, edgeR: [2.7, 4] },
  { key: "S", x0: 1, x1: 84, y0: -7, y1: 12, ppd: 30, seed: 19, edgeX: (y) => 3 + Math.max(0, y - 4) * 0.9, top: (x) => 6.5 + 1.8 * Math.sin(x * 0.3 + 0.4), rMin: 2.3, rMax: 3.8, edgeR: [2.1, 3] },
];
/** the billows of a layer (seeded): a column hugging the leading edge, a top silhouette of big round heads, a jittered fill */
const billows = (S: Spec): Bil[] => {
  const r = rng(S.seed), out: Bil[] = [];
  // fill (behind): a jittered grid under the top line
  for (let y = S.y0 + 1; y < S.y1; y += (S.rMin + S.rMax) * 0.42) {
    for (let x = S.x0 + 2; x < S.x1 + 4; x += (S.rMin + S.rMax) * 0.5) {
      const rr = S.rMin + (S.rMax - S.rMin) * r(), px = x + (r() - 0.5) * 2.4, py = y + (r() - 0.5) * 2;
      if (px - rr * 0.6 < S.edgeX(py) || px - rr * 0.75 < S.edgeX(py + rr * 0.55) || py + rr * 0.5 > S.top(px)) continue;
      out.push({ x: px, y: py, r: rr });
    }
  }
  // the top silhouette: big round heads riding the top line
  for (let x = S.x0 + 3; x < S.x1 + 4; x += S.rMax * 0.95) {
    const rr = S.rMax * (0.75 + 0.45 * r()), ty = S.top(x) - rr * 0.55;
    if (x - rr * 0.7 < S.edgeX(ty) || x - rr * 0.8 < S.edgeX(ty + rr * 0.55)) continue;
    out.push({ x: x + (r() - 0.5) * 1.5, y: ty, r: rr });
  }
  // the leading edge: a column of round lumps (the swallowing edge)
  for (let y = S.y0 + 1; y < S.y1;) {
    const rr = S.edgeR[0] + (S.edgeR[1] - S.edgeR[0]) * r();
    const top = S.top(S.edgeX(y) + rr);
    if (y > top) break;
    out.push({ x: S.edgeX(y) + rr * (0.82 + 0.12 * r()), y, r: rr });
    y += rr * (1.05 + 0.25 * r());
  }
  // draw order: high + far-right first, low + near the edge last (the front lumps overlap the ones behind)
  return out.sort((a, b) => (b.y - a.y) * 1.0 + (b.x - a.x) * 0.05);
};
/** paint a layer with a palette (canvas: x right, y DOWN; 1 deg = ppd px): ONE soft mass first (the union of the billows filled with a
 *  vertical gradient + a warm glow toward the sun), then per billow (back to front) a soft contact shade round its outline, a soft light on
 *  its upper body and a soft lit edge on its sun side */
const paint = (S: Spec, P: Pal) => {
  const W = Math.round((S.x1 - S.x0) * S.ppd), H = Math.round((S.y1 - S.y0) * S.ppd), B = billows(S);
  return ctex("rnBank" + S.key + (P === GOLD ? "g" : "r"), W, H, (g) => {
    const X = (x: number) => (x - S.x0) * S.ppd, Y = (y: number) => (S.y1 - y) * S.ppd, R = (r: number) => r * S.ppd;
    const rgba = (h: string, a: number) => { const c = new THREE.Color(h); return `rgba(${Math.round(c.r * 255)},${Math.round(c.g * 255)},${Math.round(c.b * 255)},${a})`; };
    const gk = (b: Bil) => P.litMin + (1 - P.litMin) * Math.exp(-Math.max(0, b.x - S.edgeX(b.y)) / 14);
    // 1. the silhouette (feathered round billows)
    for (const b of B) {
      const cx = X(b.x), cy = Y(b.y), rr = R(b.r), gr = g.createRadialGradient(cx, cy, rr * 0.9, cx, cy, rr);
      gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(cx, cy, rr, 0, Math.PI * 2); g.fill();
    }
    // 2. the mass colour: top -> mid -> belly by elevation, + the warm glow on the sun side (low left)
    g.globalCompositeOperation = "source-atop";
    const vg = g.createLinearGradient(0, Y(Math.min(S.y1, 34)), 0, Y(Math.max(S.y0, -4)));
    vg.addColorStop(0, P.top); vg.addColorStop(0.5, P.mid); vg.addColorStop(1, P.belly);
    const wg = g.createRadialGradient(X(0), Y(SUN_EL), 0, X(0), Y(SUN_EL), R(30));
    wg.addColorStop(0, rgba(P.warm, P.warmK)); wg.addColorStop(1, rgba(P.warm, 0));
    const mass = (x0: number, y0: number, w: number, h: number) => { g.fillStyle = vg; g.fillRect(x0, y0, w, h); g.fillStyle = wg; g.fillRect(x0, y0, w, h); };
    mass(0, 0, W, H);
    // 3. per billow (back to front): a soft contact shade just OUTSIDE its outline (on the billows behind), then its own body re-filled with
    //    the mass colour (a clean round front), a soft belly shade low-right, a soft light on its upper body, a soft lit sun-side edge
    for (const b of B) {
      const cx = X(b.x), cy = Y(b.y), rr = R(b.r);
      const ao = g.createRadialGradient(cx + rr * 0.04, cy + rr * 0.07, rr * 0.97, cx + rr * 0.04, cy + rr * 0.07, rr * 1.2);
      ao.addColorStop(0, P.ao); ao.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = ao; g.fillRect(cx - rr * 1.3, cy - rr * 1.3, rr * 2.6, rr * 2.6);
      g.save(); g.beginPath(); g.arc(cx, cy, rr * 0.985, 0, Math.PI * 2); g.clip();
      mass(cx - rr, cy - rr, rr * 2, rr * 2);
      const bs = g.createRadialGradient(cx - rr * 0.3, cy - rr * 0.38, rr * 0.55, cx - rr * 0.3, cy - rr * 0.38, rr * 1.5);
      bs.addColorStop(0, rgba(P.belly, 0)); bs.addColorStop(1, rgba(P.belly, 0.5));
      g.fillStyle = bs; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      const hi = g.createRadialGradient(cx - rr * 0.22, cy - rr * 0.4, 0, cx - rr * 0.22, cy - rr * 0.4, rr * 0.85);
      hi.addColorStop(0, rgba(P.hi, P.hiK)); hi.addColorStop(1, rgba(P.hi, 0));
      g.fillStyle = hi; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      // the lit edge: a soft band on the upper-left rim (a ring gradient round a centre nudged down-right)
      const k = gk(b), ox = cx + rr * 0.16, oy = cy + rr * 0.2;
      const cr = g.createRadialGradient(ox, oy, rr * 0.9, ox, oy, rr * 1.22);
      cr.addColorStop(0, rgba(P.litB, 0)); cr.addColorStop(0.4, rgba(P.litB, 0.5 * P.litK * k)); cr.addColorStop(0.75, rgba(P.lit, P.litK * k)); cr.addColorStop(1, rgba(P.lit, P.litK * k));
      g.fillStyle = cr; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      g.restore();
    }
    g.globalCompositeOperation = "source-over";
  });
};

const VS = /* glsl */ `attribute vec2 aAng; varying vec2 vUv; varying vec2 vAng;
  void main(){ vUv = uv; vAng = aAng; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FS = /* glsl */ `uniform sampler2D uG; uniform sampler2D uR; uniform float uD; uniform float uGold; uniform float uRim; uniform vec2 uSun; uniform float uBoil;
  uniform vec2 uTex; uniform float uOp; uniform vec3 uGoldC; uniform vec3 uCoolC; varying vec2 vUv; varying vec2 vAng;
  void main(){
    float ph = 6.2832 * uBoil;
    vec2 uv = vUv + vec2(sin(vUv.y * 37.0 + ph) * 0.0012, sin(vUv.x * 29.0 + ph) * 0.0016 + sin(vUv.x * 11.0 - ph) * 0.001);
    vec4 a = texture2D(uG, uv), b = texture2D(uR, uv);
    float al = a.a;
    if (al < 0.004) discard;
    vec3 c = mix(a.rgb, b.rgb, uD);
    // the silhouette band (inside, near the outline): sample the alpha round about
    float s = 0.0;
    for (int i = 0; i < 8; i++) { float t = float(i) * 0.7854; s += texture2D(uG, uv + vec2(cos(t), sin(t)) * uTex).a; }
    float edge = al * clamp((1.0 - s / 8.0) * 3.0, 0.0, 1.0);
    // the hidden / low sun lights the bank's sun-side edge GOLD (the rim) + a soft glow through the body near the sun
    vec2 d = vAng - uSun; float d2 = dot(d, d);
    float prox = exp(-d2 / 90.0), near = exp(-d2 / 10.0);
    c += uGoldC * (edge * (0.35 * uGold * (1.0 - uD) + 2.8 * uRim) * prox + al * near * 0.55 * uRim);
    c += uCoolC * edge * uD * 0.25;
    gl_FragColor = vec4(c, al * uOp);
  }`;

class Layer {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial; private nx = 48; private ny = 26;
  constructor(parent: THREE.Object3D, public S: Spec, public z: number, order: number) {
    const g = new THREE.PlaneGeometry(1, 1, this.nx - 1, this.ny - 1);
    g.setAttribute("aAng", new THREE.BufferAttribute(new Float32Array(this.nx * this.ny * 2), 2));
    const tg = paint(S, GOLD), tr = paint(S, RAIN);
    for (const t of [tg, tr]) { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.needsUpdate = true; }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uG: { value: tg }, uR: { value: tr }, uD: { value: 0 }, uGold: { value: 1 }, uRim: { value: 0 }, uSun: { value: new THREE.Vector2() }, uBoil: { value: 0 },
        uTex: { value: new THREE.Vector2(1.1 / (S.x1 - S.x0), 1.1 / (S.y1 - S.y0)) }, uOp: { value: 1 }, uGoldC: { value: new THREE.Color("#ffb860") }, uCoolC: { value: new THREE.Color("#f0f0ff") } },
      vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, fog: false,
    });
    this.mesh = new THREE.Mesh(g, this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = order; parent.add(this.mesh);
  }
  /** lay the grid: the layer's x = 0 at bearing SUN_B + dx0, raised by dy (deg) */
  place(origin: THREE.Vector3, dx0: number, dy: number) {
    const P = this.mesh.geometry.getAttribute("position") as THREE.BufferAttribute, A = this.mesh.geometry.getAttribute("aAng") as THREE.BufferAttribute, S = this.S;
    for (let j = 0; j < this.ny; j++) for (let i = 0; i < this.nx; i++) {
      const k = j * this.nx + i, u = i / (this.nx - 1), v = 1 - j / (this.ny - 1);   // PlaneGeometry rows run top -> bottom
      const x = S.x0 + (S.x1 - S.x0) * u, y = S.y0 + (S.y1 - S.y0) * v + dy, p = angPt(SUN_B + dx0 + x, y, this.z).sub(origin);
      P.setXYZ(k, p.x, p.y, p.z); A.setXY(k, dx0 + x, y);
    }
    P.needsUpdate = true; A.needsUpdate = true;
  }
}

const sunTex = () => ctex("rnSunDisc2", 256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(255,255,250,1)"); gr.addColorStop(0.55, "rgba(255,250,222,1)"); gr.addColorStop(0.8, "rgba(255,226,150,1)");
  gr.addColorStop(0.9, "rgba(255,190,100,1)"); gr.addColorStop(0.955, "rgba(255,170,80,0.9)"); gr.addColorStop(1, "rgba(255,170,80,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

export type SkyState = { edge: number; rise: number; boil: number; gold: number; rim: number; cover: number; dusk: number };
/** THE SUN DISC + THE STORM BANK */
export class GardenSky {
  root = new THREE.Group();
  private layers: Layer[]; private sun: THREE.Mesh; private sunMat: THREE.MeshBasicMaterial;
  constructor() {
    this.layers = [new Layer(this.root, SPECS[0], STORM_Z - 12, 2), new Layer(this.root, SPECS[1], STORM_Z, 3), new Layer(this.root, SPECS[2], STORM_Z + 14, 4)];
    this.sunMat = new THREE.MeshBasicMaterial({ map: sunTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1.45, 1.3, 1.08) });
    this.sun = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.sunMat);
    this.sun.layers.set(NOINK); this.sun.renderOrder = 1; this.sun.frustumCulled = false; this.root.add(this.sun);
  }
  update(origin: THREE.Vector3, cam: THREE.Camera | undefined, S: SkyState) {
    // THE SUN DISC (camera-facing; hidden once the bank covers it entirely)
    const sp = new THREE.Vector3(...sunDiscPt(0)).sub(origin);
    this.sun.position.copy(sp); this.sun.visible = S.cover < 0.999;
    if (cam) { this.sun.quaternion.copy(cam.quaternion); this.sun.scale.setScalar(cam.position.clone().sub(origin).distanceTo(sp) * Math.tan((SUN_R_DEG * Math.PI) / 180)); }
    // THE BANK: towers rise behind, the wall's leading edge = stormAt.edge, the scud rolls in a little faster
    const [T, Wl, Sc] = this.layers;
    T.place(origin, S.edge + 2.5 * (1 - S.rise), -9 * (1 - S.rise));
    Wl.place(origin, S.edge, 0);
    Sc.place(origin, S.edge + 4 * (1 - S.rise), -1.5 * (1 - S.rise));
    for (const L of this.layers) {
      const u = L.mat.uniforms;
      u.uD.value = S.dusk; u.uGold.value = S.gold; u.uRim.value = S.rim * (1 - 0.7 * THREE.MathUtils.smoothstep(S.dusk, 0.5, 1)); u.uBoil.value = S.boil;
      (u.uSun.value as THREE.Vector2).set(0, SUN_EL);
    }
  }
}
