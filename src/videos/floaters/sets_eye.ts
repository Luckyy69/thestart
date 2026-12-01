// OWNER: agent a (sets). INSIDE BEAN'S EYE (local to EYE, sets_layout EYED; shots 2 jelly, 5 eyenoon): THE JELLY CATHEDRAL.
//   OUTSIDE (z > 0, the portal 1 + 3 IN face): the IRIS wall = fx_eye drawIrisFace (hole + catch-light: the SAME picture as
//     fx's EYEPORT card, unlit like it) round the pupil HOLE (nothing in the hole), the white sclera round it.
//   INSIDE: the dome = the eyeball's inner sphere (story EYE_C, EYE_R) up to the iris plane, one self-lit shader:
//     the RETINA cinema screen at the back: warm orange-pink with a fine cell mosaic + faint painted capillary webs, the
//       round PICTURE of the outside projected on it (IMG_D at RETINA_L: the golden hillside in shot 2, the plain blue noon
//       sky with a few sparkles in shot 5), glowing; the FOVEA bullseye at its centre (portal 2's OUT face: a golden glow,
//       inked rings, procedural = crisp at any distance);
//     THE GHOSTS' SHADOWS: per pixel, the ray from the pupil centre (the light source) through the screen point is cut with
//       each ghost's card plane and samples a soft silhouette atlas built from cast_ghost drawGhostSil (drift / wave / watch /
//       puppet; the puppet shapes cross-fade in with eyeAt.puppet): dark plum (never black), magnified like a real shadow;
//     the pale pink-white wet walls toward the front, a warm (jelly) / cool (eyenoon) scattered glow round the picture,
//       seamless triplanar gel CAUSTICS rippling on the walls (they jiggle on "jelly"), a gentle projector shimmer during the
//       puppets (a slow sine, never a strobe).
//   GEL: faint wavy strata shells + a forest of fibre strands near the walls (NOINK, additive, off the camera corridor).
//   The whole dome JIGGLES with eyeAt.wobble (scale 1 + 0.03 * wobble about EYE_C). Nothing here casts a shadow.
import * as THREE from "three";
import { EYE, EYE_C, EYE_R, IMG_D, FOVEA_D, SHOTS, GHOSTS, ghostAt, eyeAt, jigAt, Look } from "./story";
import { EYED, rigAt } from "./sets_layout";
import { fkAt } from "./lightfx";
import { irisTex, scleraTex, picGoldTex, picNoonTex, silAtlas, SIL_POSES } from "./sets_etex";
import { SU } from "../bridge/cast";
import { GHOST_SC } from "./cast";
import { NOINK } from "../bridge/ink";

type C3 = [number, number, number];
type EyeRig = { lc: C3; ret: C3; wall: C3; amb: C3; picI: number; caus: C3; gel: C3; rim: C3; ghK: number };
const RIGS: Partial<Record<Look, EyeRig>> = {
  // inside at golden hour: amber light through the pupil, a warm glowing gel, plum shade toward the front
  jelly: { lc: [1.25, 0.72, 0.36], ret: [0.95, 0.34, 0.24], wall: [0.98, 0.7, 0.74], amb: [0.24, 0.13, 0.19], picI: 1.36, caus: [0.7, 0.46, 0.24], gel: [0.16, 0.11, 0.08], rim: [1.6, 0.95, 0.45], ghK: 0.86 },
  // inside at noon: cool blue light, aqua gel, the retina still warm-pink but cooled
  eyenoon: { lc: [0.55, 0.8, 1.25], ret: [0.88, 0.36, 0.36], wall: [0.74, 0.8, 0.96], amb: [0.16, 0.2, 0.34], picI: 1.3, caus: [0.26, 0.42, 0.66], gel: [0.06, 0.1, 0.16], rim: [0.6, 0.9, 1.5], ghK: 0.6 },
};

const VS = /* glsl */ `varying vec3 vL; varying vec3 vW; void main(){ vL = position; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FS = /* glsl */ `
uniform sampler2D uPicA; uniform sampler2D uPicB; uniform float uPicK; uniform sampler2D uSil;
uniform vec4 uGh[5]; uniform vec4 uGc[5]; uniform float uGhK;
uniform vec3 uLC; uniform vec3 uRet; uniform vec3 uWall; uniform vec3 uAmb; uniform float uPicI; uniform vec3 uCausC; uniform float uCaus;
uniform float uT; uniform float uShim; uniform float uSpark; uniform float uFov; uniform float uShK; uniform float uRingK;
varying vec3 vW;
varying vec3 vL;
const vec3 C = vec3(0.0, 0.0, ${EYE_C[2].toFixed(4)});
const float IMGR = ${(IMG_D / 2).toFixed(4)}; const float FR = ${(FOVEA_D / 2).toFixed(4)};
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec2 h22(vec2 p){ return fract(sin(vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)))) * 43758.5453); }
float vnz(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ return 0.55 * vnz(p) + 0.3 * vnz(p * 2.1 + 3.7) + 0.15 * vnz(p * 4.3 + 9.1); }
// voronoi: x = distance to the nearest centre, y = border (f2 - f1), z = cell hash
vec3 vor(vec2 p){
  vec2 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0; float id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)); vec2 o = 0.5 + 0.38 * sin(6.2831 * h22(i + g)); float d = length(g + o - f);
    if (d < d1) { d2 = d1; d1 = d; id = h21(i + g); } else if (d < d2) d2 = d;
  }
  return vec3(d1, d2 - d1, id);
}
float caus(vec2 p, float t){
  vec2 i = p; float c = 1.0; float inten = 0.006;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0; c = 1.17 - pow(c, 1.4); return clamp(pow(abs(c), 7.0), 0.0, 1.5);
}
void main(){
  vec3 d = normalize(vL - C); float ca = -d.z;                // 1 at the retina centre, -0.94 at the iris
  vec2 xy = vL.xy; float rr = length(xy) / IMGR;
  float back = smoothstep(-0.15, 0.45, ca);
  // ---- the retina: a fine cell mosaic + faint painted capillary webs
  vec3 v = vor(xy * 24.0);
  float cell = 0.88 + 0.16 * v.z, edge = smoothstep(0.0, 0.09, v.y);
  vec3 ret = uRet * cell * mix(0.78, 1.0, edge);
  vec3 v2 = vor(xy * 7.0 + 11.0); ret *= 0.94 + 0.08 * v2.z;
  float web = 1.0 - smoothstep(0.0, 0.03, abs(fbm(xy * 0.8 + 4.0) - 0.5)); web = max(web, 1.0 - smoothstep(0.0, 0.022, abs(fbm(xy * 1.7 - 2.0) - 0.5)));
  ret = mix(ret, vec3(0.5, 0.08, 0.12), web * 0.75 * smoothstep(0.75, 1.15, rr));
  // ---- the front walls: pale wet pink-white, darker + plummier toward the iris
  float wn = fbm(vec2(atan(d.y, d.x) * 3.0, d.z * 6.0));
  vec3 wall = uWall * (0.86 + 0.16 * wn) * mix(0.55, 1.0, smoothstep(-0.95, -0.4, ca));
  vec3 base = mix(wall, ret, back);
  // ---- light: scattered gel glow, strongest round the picture
  float ring = exp(-max(rr - 1.0, 0.0) * uRingK) * back;   // (fixA #5) shot 2: a dim hall round a glowing screen
  vec3 L = uAmb * (0.45 + 0.55 * back) * (0.75 + 0.25 * smoothstep(-0.6, 0.6, d.y)) + uLC * 0.7 * ring;
  vec3 col = base * L;
  // (fixA #5) the dome reads ROUND: walls seen at a grazing angle sink into plum shade, a warm sheen where they turn to the lens
  float fc = dot(normalize(vec3(${EYE[0].toFixed(1)}, ${EYE[1].toFixed(1)}, ${(EYE[2] + EYE_C[2]).toFixed(3)}) - vW), normalize(cameraPosition - vW));
  col *= mix(vec3(0.42, 0.26, 0.4), vec3(1.0), smoothstep(0.05, 0.62, fc));
  col += uLC * 0.12 * exp(-pow((fc - 0.32) / 0.12, 2.0)) * (1.0 - back);
  // (fixA #5) depth: the walls near the lens are deep plum, the far ones glow through the gel (a huge space, not a flat wall)
  float dd = length(cameraPosition - vW);
  col = mix(col * vec3(0.5, 0.33, 0.45), col, smoothstep(1.5, 8.5, dd));
  col += uLC * 0.09 * smoothstep(6.0, 13.0, dd);
  // ---- caustics (triplanar, seamless), on the walls only (never over the picture)
  vec3 w3 = pow(abs(d), vec3(4.0)); w3 /= (w3.x + w3.y + w3.z);
  float tt = uT;
  float cs = caus(vL.yz * 0.55 + 3.0, tt) * w3.x + caus(vL.xz * 0.55 + 7.0, tt * 0.93) * w3.y + caus(vL.xy * 0.55 + 1.0, tt * 1.07) * w3.z;
  cs = pow(clamp(cs / 1.5, 0.0, 1.0), 2.5);
  col += uCausC * uCaus * 0.5 * cs * smoothstep(0.98, 1.25, rr) * (0.4 + 0.6 * smoothstep(-0.9, 0.2, ca));
  // ---- the projected PICTURE
  if (ca > 0.0) {
    vec2 puv = xy / (2.0 * IMGR) + 0.5;
    vec3 pic = mix(texture2D(uPicA, puv).rgb, texture2D(uPicB, puv).rgb, uPicK);
    float shim = 1.0 + uShim * (0.035 * sin(uT * 6.2831 * 1.7) + 0.02 * sin(uT * 6.2831 * 0.9 + 1.3));
    vec3 P = pic * uPicI * shim * mix(0.9, 1.0, edge) * (0.95 + 0.07 * v.z);
    P *= mix(vec3(1.0), uLC, 0.18);
    // sparkles zipping in the noon picture (shot 5)
    if (uSpark > 0.0) for (int k = 0; k < 6; k++) {
      float fk = float(k), a = fk * 1.047 + uT * (0.6 + 0.13 * fk), rad = 1.5 + 0.9 * sin(fk * 2.3 + uT * 0.7);
      vec2 sp = vec2(cos(a), sin(a)) * rad + 0.25 * vec2(sin(uT * 5.0 + fk), cos(uT * 4.3 + fk * 1.7));
      float dd = length(xy - sp); P += vec3(1.4, 1.7, 2.0) * uSpark * (exp(-dd * dd / 0.0018) + 0.25 * exp(-dd * dd / 0.02));
    }
    // the ghosts' shadows (projected from the pupil centre = the local origin through this point onto each card plane)
    float sh = 0.0;
    for (int i = 0; i < 5; i++) {
      vec4 G = uGh[i]; if (G.w <= 0.0) continue;
      vec2 X = vL.xy * (G.z / vL.z);
      vec4 Cc = uGc[i];
      vec2 q = (X - G.xy) / (G.w * uShK * (1.0 + 0.08 * Cc.w)); vec2 cu = vec2(0.5 + q.x, 0.6 - q.y);   // (fixA #2) the cinema shadows: crisp, a touch under true size so the five never merge
      if (cu.x < 0.01 || cu.y < 0.01 || cu.x > 0.99 || cu.y > 0.99) continue;
      float s0 = texture2D(uSil, vec2((Cc.x + cu.x) / 5.0, 1.0 - (Cc.y + cu.y) / 4.0)).r;
      float s1 = texture2D(uSil, vec2((Cc.x + cu.x) / 5.0, 1.0 - (Cc.z + cu.y) / 4.0)).r;
      sh = max(sh, smoothstep(0.22, 0.62, mix(s0, s1, Cc.w)));
    }
    vec3 plum = vec3(0.36, 0.17, 0.38);
    P = mix(P, P * plum * 0.42 + plum * 0.04, sh * uGhK);
    // (fixA #7) portal 2: the picture's details fade out round the fovea into a soft warm skin-peach glow (the dissolve
    // lands on BEAN's face: no birds / hills ghosting over his brow)
    float fz = uFov * (1.0 - smoothstep(FR * 2.2, FR * 4.6, length(xy)));
    P = mix(P, vec3(1.32, 0.86, 0.66), fz);
    float pm = 1.0 - smoothstep(0.955, 1.0, rr);
    col = mix(col, P, pm);
    // a thin warm rim where the picture meets the screen
    col += uLC * 0.35 * exp(-pow((rr - 0.985) / 0.02, 2.0));
  }
  // ---- the FOVEA bullseye (centre of the picture): a golden glow, an inked ring, a bright gold ring, an outer ink ring
  float fr = length(xy);
  if (fr < FR * 1.7 && ca > 0.0) {
    vec3 gold = vec3(1.9, 1.35, 0.55);
    float aa = 0.006;
    float core = 1.0 - smoothstep(FR * 0.36 - aa, FR * 0.36 + aa, fr);
    float glow = exp(-fr * fr / (FR * FR * 0.22));
    col = mix(col, col * 0.6 + gold * 0.7, 0.7 * glow);
    col = mix(col, gold * 1.25, core);
    float ink1 = 1.0 - smoothstep(0.014 - aa, 0.014 + aa, abs(fr - FR * 0.42));
    float band = 1.0 - smoothstep(0.05 - aa, 0.05 + aa, abs(fr - FR * 0.7));
    float ink2 = 1.0 - smoothstep(0.018 - aa, 0.018 + aa, abs(fr - FR));
    col = mix(col, gold * 1.05, band);
    col = mix(col, vec3(0.04, 0.02, 0.04), max(ink1, ink2));
    // (fixA #7) on the push the bullseye turns into BEAN's pupil (dark core) + iris rim (brown ink ring)
    float pup = 1.0 - smoothstep(FR * 0.52 - aa, FR * 0.52 + aa, fr);
    col = mix(col, vec3(0.03, 0.02, 0.03), uFov * pup);
  }
  gl_FragColor = vec4(col, 1.0);
}`;

export class EyeShell {
  root = new THREE.Group();
  /** everything that jiggles (scaled about EYE_C) */
  private jig = new THREE.Group();
  private mat: THREE.ShaderMaterial;
  private shine: THREE.MeshBasicMaterial;
  private gel: THREE.ShaderMaterial; private fib: THREE.MeshBasicMaterial; private lens: THREE.MeshBasicMaterial;
  constructor() {
    const R = this.root, D = EYED;
    R.position.set(...EYE);
    R.add(this.jig);
    // ---------------- the iris wall (outside): drawIrisFace, unlit like fx's EYEPORT card; the sclera round it
    const iris = new THREE.Mesh(new THREE.CircleGeometry(D.irisR * (1024 / 1000), 160), new THREE.MeshBasicMaterial({ map: irisTex(), alphaTest: 0.5, fog: false }));
    iris.position.z = 0.004; this.jig.add(iris);
    // (fixA #11) the iris catch-light (drawIrisFace's shine, same spot + size) as an overlay that fades out once the portal
    // dissolve is done: a catch-light is a reflection, it must not stay painted on the wall as the camera flies past it
    {
      this.shine = new THREE.MeshBasicMaterial({ color: new THREE.Color(1, 1, 1), transparent: true, opacity: 0.92, depthWrite: false, fog: false });
      const m = new THREE.Mesh(new THREE.CircleGeometry(1, 64), this.shine);
      m.scale.set(0.16 * D.irisR, 0.12 * D.irisR, 1); m.rotation.z = 0.5; m.position.set(-0.32 * D.irisR, 0.34 * D.irisR, 0.007); this.jig.add(m);
    }
    {
      const g = new THREE.RingGeometry(D.irisR * 0.97, D.sclR, 160, 2), p = g.getAttribute("position") as THREE.BufferAttribute, uv = g.getAttribute("uv") as THREE.BufferAttribute;
      for (let i = 0; i < p.count; i++) uv.setXY(i, 0.5 + p.getX(i) / (2 * D.sclR), 0.5 + p.getY(i) / (2 * D.sclR));
      const scl = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: scleraTex(D.irisR / D.sclR), fog: false }));
      scl.position.z = 0.002; this.jig.add(scl);
    }
    // the inside of the iris: dark pigment + a glowing glassy lens rim round the pupil (nothing IN the hole)
    {
      const back = new THREE.Mesh(new THREE.RingGeometry(D.pupilR, D.sclR, 160, 1), new THREE.MeshBasicMaterial({ color: "#2a1422", fog: false }));
      back.rotation.y = Math.PI; back.position.z = -0.004; this.jig.add(back);
      this.lens = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 0.9, 0.5), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide });
      const rim = new THREE.Mesh(new THREE.RingGeometry(D.pupilR * 1.005, D.pupilR * 1.22, 160, 1), this.lens);
      rim.position.z = -0.012; rim.layers.set(NOINK); this.jig.add(rim);
    }
    // ---------------- the dome (the eyeball's inner sphere up to the iris plane)
    {
      const aMax = Math.PI - Math.acos(Math.min(1, -EYE_C[2] / EYE_R));   // where z = 0
      const NA = 200, NP = 220, pos: number[] = [], idx: number[] = [];
      for (let i = 0; i <= NA; i++) {
        const a = (aMax * i) / NA;
        for (let j = 0; j <= NP; j++) { const ph = (2 * Math.PI * j) / NP; pos.push(EYE_R * Math.sin(a) * Math.cos(ph), EYE_R * Math.sin(a) * Math.sin(ph), EYE_C[2] - EYE_R * Math.cos(a)); }
      }
      for (let i = 0; i < NA; i++) for (let j = 0; j < NP; j++) { const a = i * (NP + 1) + j, b = a + 1, c = a + NP + 1, d = c + 1; idx.push(a, b, c, b, d, c); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      const sil = silAtlas(), pa = picGoldTex(), pb = picNoonTex();
      for (const t of [pa, pb]) { t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.anisotropy = 8; t.needsUpdate = true; }
      this.mat = new THREE.ShaderMaterial({
        uniforms: {
          uPicA: { value: pa }, uPicB: { value: pb }, uPicK: { value: 0 }, uSil: { value: sil },
          uGh: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4()) }, uGc: { value: [0, 1, 2, 3, 4].map(() => new THREE.Vector4()) }, uGhK: { value: 0.85 }, uFov: { value: 0 }, uShK: { value: 1 }, uRingK: { value: 1.5 },
          uLC: { value: new THREE.Vector3() }, uRet: { value: new THREE.Vector3() }, uWall: { value: new THREE.Vector3() }, uAmb: { value: new THREE.Vector3() },
          uPicI: { value: 1 }, uCausC: { value: new THREE.Vector3() }, uCaus: { value: 1 }, uT: { value: 0 }, uShim: { value: 0 }, uSpark: { value: 0 },
        },
        vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide, fog: false,
      });
      this.jig.add(new THREE.Mesh(g, this.mat));
    }
    // ---------------- GEL: faint wavy strata shells + fibre strands near the walls (NOINK, additive, off the corridor)
    {
      this.gel = new THREE.ShaderMaterial({
        uniforms: { uC: { value: new THREE.Vector3(0.1, 0.08, 0.06) }, uT: { value: 0 } },
        vertexShader: `varying vec3 vL; varying vec3 vW; void main(){ vL = position; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
        fragmentShader: /* glsl */ `uniform vec3 uC; uniform float uT; varying vec3 vL; varying vec3 vW;
          void main(){
            vec3 d = normalize(vL);
            float w = sin(d.y * 26.0 + sin(atan(d.z, d.x) * 5.0 + uT * 0.3) * 1.4 + uT * 0.2);
            float band = smoothstep(0.9, 1.0, w) * 0.7 + smoothstep(0.6, 1.0, w) * 0.12;
            float dc = length(cameraPosition - vW);
            gl_FragColor = vec4(uC * band * smoothstep(0.8, 2.6, dc) * smoothstep(0.58, 0.4, abs(d.y)), 1.0);
          }`,
        transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      });
      // shells about EYE_C, their open caps toward the iris (+z) and the retina (-z): only the side walls carry strata
      for (const rad of [5.6, 6.3, 6.8]) {
        const s = new THREE.Mesh(new THREE.SphereGeometry(rad, 96, 48, 0, Math.PI * 2, Math.PI * 0.3, Math.PI * 0.4), this.gel);
        s.rotation.x = Math.PI / 2; s.position.set(0, 0, EYE_C[2]); s.layers.set(NOINK); s.renderOrder = 2; this.jig.add(s);
      }
      this.fib = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 0.18, 0.16), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      let s = 77;
      const r = () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
      for (let i = 0; i < 60; i++) {
        const ph = r() * Math.PI * 2, a0 = 0.7 + r() * 1.5, rad = 5.9 + r() * 0.8, pts: THREE.Vector3[] = [];
        for (let k = 0; k <= 10; k++) {
          const a = a0 + (k / 10) * (0.35 + 0.4 * r()) * (i % 2 ? 1 : -1), p2 = ph + 0.12 * Math.sin(k * 1.3 + i);
          const rr = rad - 0.25 * Math.sin(k * 0.9 + i);
          pts.push(new THREE.Vector3(rr * Math.sin(a) * Math.cos(p2), rr * Math.sin(a) * Math.sin(p2), EYE_C[2] - rr * Math.cos(a)));
        }
        if (pts.some((p) => Math.hypot(p.x, p.y) < 3.0 || p.z > -1.0)) continue;
        const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.012 + 0.01 * r(), 5, false), this.fib);
        m.layers.set(NOINK); m.renderOrder = 2; this.jig.add(m);
      }
    }
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = false; o.receiveShadow = false; });
  }
  update(id: number, t: number, f: number) {
    const E = eyeAt(id, t), K = fkAt(id, f), rg = rigAt(RIGS, id, f), u = this.mat.uniforms;
    // the jiggle: scale about EYE_C
    const J = jigAt(id, t);
    this.jig.scale.set(...J); this.jig.position.set(0, 0, EYE_C[2] * (1 - J[2]));
    this.shine.opacity = 0.92 * (1 - THREE.MathUtils.smoothstep(f, SHOTS[id - 1].a, SHOTS[id - 1].a + 6));
    u.uFov.value = id === 2 ? THREE.MathUtils.smoothstep(f, 372, 384) : 0;
    u.uRingK.value = id === 2 ? 2.8 : 1.5;
    u.uShK.value = id === 2 ? 1 - 0.36 * THREE.MathUtils.smoothstep(f, 298, 324) : 1;
    (u.uLC.value as THREE.Vector3).set(...rg.lc); (u.uRet.value as THREE.Vector3).set(...rg.ret); (u.uWall.value as THREE.Vector3).set(...rg.wall);
    (u.uAmb.value as THREE.Vector3).set(...rg.amb); (u.uCausC.value as THREE.Vector3).set(...rg.caus);
    u.uPicI.value = rg.picI * (0.6 + 0.4 * K.screen); u.uCaus.value = K.caus * (id === 2 ? 0.5 : 1);   // (fixA #22) softer caustic lines: no scratches on the lens u.uT.value = t + 0.5 * E.wobble;
    u.uPicK.value = SHOTS[id - 1].look === "eyenoon" ? 1 : 0; u.uSpark.value = id === 5 ? 0.9 : 0; u.uShim.value = E.puppet;
    u.uGhK.value = rg.ghK;
    // the ghosts' shadows: card plane z + centre (local), size, atlas cells (base pose -> puppet cross-fade)
    const gh = u.uGh.value as THREE.Vector4[], gc = u.uGc.value as THREE.Vector4[];
    GHOSTS.forEach((_G, i) => {
      const g = ghostAt(id, t, i), S = 1000 * SU * GHOST_SC * g.sc;
      gh[i].set(g.p[0] - EYE[0], g.p[1] - EYE[1], g.p[2] - EYE[2], S);
      const basePose = g.wave > 0.5 ? "wave" : g.look > 0.5 ? "watch" : "drift";
      gc[i].set(i, SIL_POSES.indexOf(basePose), SIL_POSES.indexOf("puppet"), g.puppet);   // (fixA #1) the morph follows eyeAt.puppet 1:1 (9 frames in, 8 out), same as the cards
    });
    (this.gel.uniforms.uC.value as THREE.Vector3).set(...rg.gel).multiplyScalar((id === 2 ? 1.0 : 0.45) * K.gel);   // (fixA #5) the gel strata read in the cathedral this.gel.uniforms.uT.value = t;
    this.fib.color.setRGB(rg.gel[0] * 1.6 * K.gel, rg.gel[1] * 1.6 * K.gel, rg.gel[2] * 1.6 * K.gel);
    this.lens.color.setRGB(...rg.rim);
  }
}
