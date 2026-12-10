// OWNER: agent b (interior / props). Shared pieces of the swallow gag machines + props:
//   - painted canvases (red/white crossing stripes, the crossbuck board, wood planks)
//   - THE CROSSING LAMP HEAD (a black backboard, two hooded round lamps + additive glow sprites: red alternation or green)
//   - THE CROSSBUCK (a white X of two boards with a red rim; no words)
//   - THE LIQUID (juice / milk): a closed cylinder clipped by a WORLD-horizontal plane (the surface stays level while the vessel tips;
//     back faces seen through the cut paint the surface colour), with a volume-preserving level solver (level = a CONSTANT fill fraction)
// Everything deterministic; frustumCulled = false.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { Batch, glowSprite, srgb, GLSL_S2L } from "./body_mat";
import { rbox } from "./body_kit";

export const INK = "#241726";
const clampT = <T extends THREE.Texture>(t: T) => { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };

// ---------------- canvases ----------------
/** diagonal red / white barrier stripes with an ink border (for barrier arms, the trapdoor edge, post bands) */
export const stripeTex = (key: string, w: number, h: number, n: number, red = "#e0242a", ink = 10) => clampT(ctex(`sw_stripe_${key}`, w, h, (g) => {
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
  const step = w / n;
  g.fillStyle = red;
  for (let i = -2; i < n + 2; i += 2) { g.beginPath(); g.moveTo(i * step, h); g.lineTo((i + 1) * step, h); g.lineTo((i + 1) * step + h * 0.7, 0); g.lineTo(i * step + h * 0.7, 0); g.closePath(); g.fill(); }
  g.fillStyle = "rgba(255,255,255,0.35)"; g.fillRect(0, h * 0.12, w, h * 0.12);
  g.strokeStyle = INK; g.lineWidth = ink; g.strokeRect(ink / 2, ink / 2, w - ink, h - ink);
}));
/** one crossbuck board: white with a red rim + ink (no words) */
export const buckTex = () => clampT(ctex("sw_buck", 1024, 160, (g) => {
  g.fillStyle = INK; g.fillRect(0, 0, 1024, 160);
  g.fillStyle = "#e0242a"; g.fillRect(9, 9, 1006, 142);
  g.fillStyle = "#ffffff"; g.fillRect(30, 30, 964, 100);
  g.fillStyle = "rgba(40,60,120,0.08)"; g.fillRect(30, 100, 964, 30);
}));
/** painted pink planks (the trapdoor's broad faces) */
export const plankTex = () => ctex("sw_planks", 512, 512, (g, r) => {
  g.fillStyle = "#ee96a2"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4; i++) {
    const y = i * 128;
    g.fillStyle = i % 2 ? "#e88a98" : "#f2a2ad"; g.fillRect(0, y + 4, 512, 120);
    g.strokeStyle = "rgba(150,60,80,0.35)"; g.lineWidth = 3;
    for (let k = 0; k < 5; k++) { g.beginPath(); const yy = y + 20 + r() * 90; g.moveTo(0, yy); g.bezierCurveTo(170, yy + 8 * (r() - 0.5), 340, yy + 8 * (r() - 0.5), 512, yy + 4 * (r() - 0.5)); g.stroke(); }
    g.fillStyle = INK; g.fillRect(0, y, 512, 6);
    for (const x of [40, 472]) { g.beginPath(); g.arc(x, y + 64, 9, 0, Math.PI * 2); g.fill(); g.fillStyle = "#c8c0c8"; g.beginPath(); g.arc(x - 2, y + 62, 4, 0, Math.PI * 2); g.fill(); g.fillStyle = INK; }
  }
});

// ---------------- the crossbuck ----------------
/** the crossbuck X (two boards, white with a red rim), centred at the origin facing +z; arm length L */
export const crossbuck = (L = 0.5) => {
  const g = new THREE.Group(), map = buckTex();
  const mat = new THREE.MeshLambertMaterial({ map, emissive: new THREE.Color(0.32, 0.32, 0.32), emissiveMap: map });
  const side = new THREE.MeshLambertMaterial({ color: "#d8d0d0" });
  for (const s of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.BoxGeometry(L, L * 0.155, 0.018), [side, side, side, side, mat, mat]);
    b.rotation.z = s * Math.PI / 4; b.position.z = s * 0.006; b.castShadow = true; b.frustumCulled = false; g.add(b);
  }
  // the centre bolt
  const bolt = new THREE.Mesh(new THREE.CylinderGeometry(L * 0.035, L * 0.035, 0.03, 12), new THREE.MeshLambertMaterial({ color: "#3a3440" }));
  bolt.rotation.x = Math.PI / 2; bolt.position.z = 0.02; g.add(bolt);
  return g;
};

// ---------------- THE LAMP HEAD ----------------
const LAMP_RED_ON = new THREE.Color(1.9, 0.1, 0.06), LAMP_RED_OFF = new THREE.Color("#5c1a1e"), LAMP_GRN_ON = new THREE.Color(0.5, 2.6, 0.75), LAMP_GRN_OFF = new THREE.Color("#1e4a2a");
/** two hooded round lamps on a black backboard (centre at the origin, facing +z), lamp lens radius r, spacing 2.4 r between centres */
export class LampHead {
  root = new THREE.Group();
  private lens: THREE.MeshBasicMaterial[] = []; private glow: THREE.Sprite[] = []; private glowG: THREE.Sprite[] = [];
  constructor(public r: number, key: string, glowScale = 7) {
    const b = new Batch(0.18), d = 1.3 * r;
    b.add(rbox(5.2 * r, 2.5 * r, 0.6 * r, 0.6 * r), "#26202a");                                     // the backboard
    for (const s of [-1, 1]) {
      const ring = new THREE.TorusGeometry(r * 1.12, r * 0.18, 8, 28); ring.translate(s * d, 0, 0.32 * r); b.add(ring, "#3a3440");
      const hood = new THREE.CylinderGeometry(r * 1.28, r * 1.28, r * 0.9, 24, 1, true, -Math.PI / 2, Math.PI);
      hood.rotateX(Math.PI / 2); hood.translate(s * d, 0, 0.62 * r); b.add(hood, "#1c181e", "paint", THREE.DoubleSide);
    }
    b.build(this.root, true);
    for (const s of [-1, 1]) {
      const m = new THREE.MeshBasicMaterial({ color: LAMP_RED_OFF.clone(), toneMapped: false });
      const lens = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), m);
      lens.rotation.x = Math.PI / 2; lens.scale.set(1, 0.35, 1); lens.position.set(s * d, 0, 0.3 * r); lens.frustumCulled = false; this.root.add(lens);
      // a little painted shine on the lens
      const sh = new THREE.Mesh(new THREE.CircleGeometry(r * 0.22, 12), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.75 }));
      sh.position.set(s * d - r * 0.35, r * 0.35, 0.68 * r); sh.layers.set(NOINK); this.root.add(sh);
      this.lens.push(m);
      const gl = glowSprite(`sw_lampglow_${key}`, "rgba(255,150,120,1)", "rgba(255,40,20,0.6)");
      gl.scale.setScalar(r * glowScale); gl.position.set(s * d, 0, r * 1.4); gl.visible = false; this.root.add(gl); this.glow.push(gl);
      // (cam pass) the GREEN glow has its own green sprite (a green tint over the red sprite multiplied to a dull brown: no glow)
      const gg = glowSprite(`sw_lampglowG_${key}`, "rgba(190,255,200,1)", "rgba(40,255,110,0.6)");
      gg.scale.setScalar(r * glowScale); gg.position.set(s * d, 0, r * 1.4); gg.visible = false; this.root.add(gg); this.glowG.push(gg);
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** lit: -1 = left lamp, +1 = right lamp, 0 = none; green 0..1 (both lamps green) */
  set(lit: number, green = 0) {
    for (let i = 0; i < 2; i++) {
      const on = green > 0.01 ? green : lit === (i ? 1 : -1) ? 1 : 0;
      const OFF = green > 0.01 ? LAMP_GRN_OFF : LAMP_RED_OFF, ON = green > 0.01 ? LAMP_GRN_ON : LAMP_RED_ON;
      this.lens[i].color.copy(OFF).lerp(ON, on);
      const gl = this.glow[i], gg = this.glowG[i], isG = green > 0.01;
      gl.visible = !isG && on > 0.02; (gl.material as THREE.SpriteMaterial).opacity = on;
      gg.visible = isG && on > 0.02; (gg.material as THREE.SpriteMaterial).opacity = on;
    }
  }
}

// ---------------- THE LIQUID ----------------
/** a liquid volume (closed cylinder of radius r, height h, base at local y 0, axis +y) clipped by the world plane y = uH. NOINK. */
export class Liquid {
  mesh: THREE.Mesh;
  private U: { uH: { value: number }; uCol: { value: THREE.Vector3 }; uTop: { value: THREE.Vector3 }; uDk: { value: THREE.Vector3 }; uFleck: { value: number } };
  private samples: THREE.Vector3[] = [];
  private q = new THREE.Quaternion(); private up = new THREE.Vector3(); private ys: number[] = [];
  constructor(public r: number, public h: number, col: string, top: string, dk: string, fleck = 0) {
    const g = new THREE.CylinderGeometry(r, r * 0.97, h, 32, 6, false); g.translate(0, h / 2, 0);
    this.U = { uH: { value: 1e9 }, uCol: { value: srgb(col) }, uTop: { value: srgb(top) }, uDk: { value: srgb(dk) }, uFleck: { value: fleck } };
    const mat = new THREE.ShaderMaterial({
      uniforms: this.U, side: THREE.DoubleSide, fog: false,
      vertexShader: `varying vec3 vW; varying vec3 vN; varying vec3 vL;
        void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vL = position; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `uniform float uH; uniform vec3 uCol; uniform vec3 uTop; uniform vec3 uDk; uniform float uFleck; varying vec3 vW; varying vec3 vN; varying vec3 vL;
        ${GLSL_S2L}
        float hh(vec3 p){ return fract(sin(dot(floor(p), vec3(127.1, 311.7, 74.7))) * 43758.5453); }
        void main(){
          if (vW.y > uH) discard;
          vec3 c;
          if (!gl_FrontFacing) { c = uTop; }
          else {
            vec3 V = normalize(cameraPosition - vW); vec3 N = normalize(vN);
            float ndv = abs(dot(N, V)); float side = smoothstep(0.0, 0.9, ndv);
            c = mix(uDk, uCol, 0.45 + 0.55 * side);
            c = mix(c, uTop, smoothstep(uH - 0.012, uH, vW.y) * 0.85);              // a bright meniscus line under the surface
            if (uFleck > 0.0) { float k = hh(vL * 90.0); c = mix(c, uDk * 0.92, step(0.965, k) * uFleck); }
            c += vec3(0.35) * pow(1.0 - ndv, 4.0);
          }
          gl_FragColor = vec4(s2l(c), 1.0);
          #include <colorspace_fragment>
        }`,
    });
    this.mesh = new THREE.Mesh(g, mat); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 2;
    // the volume samples (local; area-weighted disc x height)
    for (let a = 0; a < 18; a++) for (let k = 0; k < 24; k++) {
      const rr = r * Math.sqrt((k % 6 + 0.5) / 6), ph = (Math.floor(k / 6) / 4 + (k % 6) * 0.618) * Math.PI * 2;
      this.samples.push(new THREE.Vector3(rr * Math.cos(ph), ((a + 0.5) / 18) * h, rr * Math.sin(ph)));
    }
  }
  /** place the liquid (world position of its base centre + orientation) and set the surface so `fill` of the volume is liquid */
  set(pos: THREE.Vector3, quat: THREE.Quaternion, fill: number) {
    this.mesh.position.copy(pos); this.mesh.quaternion.copy(quat);
    this.q.copy(quat).invert(); this.up.set(0, 1, 0).applyQuaternion(this.q);
    const ys = this.ys; ys.length = 0;
    for (const p of this.samples) ys.push(p.dot(this.up));
    ys.sort((a, b) => a - b);
    const k = Math.max(0, Math.min(ys.length - 1, fill * ys.length)), i = Math.floor(k), lv = ys[i] + (ys[Math.min(ys.length - 1, i + 1)] - ys[i]) * (k - i);
    this.U.uH.value = fill >= 0.999 ? 1e9 : fill <= 0.001 ? -1e9 : pos.y + lv;
  }
  get level() { return this.U.uH.value; }
}
