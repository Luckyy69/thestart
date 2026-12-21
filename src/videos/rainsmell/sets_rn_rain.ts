// OWNER: agent a (sets). THE RAIN + THE DUST of THE GARDEN (all NOINK, deterministic per frame, ROUND shapes only: never a streak or a line).
//   RainField    ROUND teardrop drops (a round body, a soft point on top, a darker blue rim + a white shine) falling in a box round the
//                characters + the lens's view at story rainAt(t).k; they fade right at the lens + far away
//   Splashes     on the soil: a ROUND ring opening flat on the ground + a little crown of round droplets hopping up (billboard), at rainAt.k
//   FirstDrops   story dropsAt(t) (C3turn 270-300): a BIG round drop falls (age -8..0) and PLOPS into the dust: a round crown of droplets, a
//                ring, a soft round DUST PUFF cluster rising + a dark round damp spot that stays (fading out as the whole soil darkens)
//   DustPuffs    story dustAt(t): soft round painted dust clusters drifting low across the dry soil on loop-safe phases (fade in / out)
import * as THREE from "three";
import { FIRST_DROPS, RN_PAL, RAISED_BEDS } from "./story";
import { NOINK } from "../bridge/ink";
import { ctex } from "../bridge/paint";

const P = RN_PAL;
const rng = (seed: number) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const quadGeo = (n: number, attrs: Record<string, [Float32Array, number]>) => {
  const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry();
  g.index = q.index; g.setAttribute("position", q.getAttribute("position")); g.setAttribute("uv", q.getAttribute("uv"));
  for (const [k, [a, s]] of Object.entries(attrs)) g.setAttribute(k, new THREE.InstancedBufferAttribute(a, s));
  g.instanceCount = n;
  return g;
};
const BILL = /* glsl */ `vec3 right = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), up = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);`;
/** the teardrop SDF in quad space q (x -1..1, y -1..1): a round body low, a soft point at the top; returns (inside 0..1, rim 0..1, shine) */
const DROP_FS = /* glsl */ `
  vec3 dropShape(vec2 q){
    vec2 b = q - vec2(0.0, -0.28); float r = 0.62;
    float d = length(b) - r;                                   // the round body
    float yt = clamp((q.y + 0.28) / 1.18, 0.0, 1.0);           // the point: a cone narrowing to the top
    float w = r * (1.0 - yt) * (1.0 - 0.25 * yt);
    float dc = (q.y > -0.28) ? (abs(q.x) - w) * 0.8 : 1.0;
    if (q.y > 0.9) dc = max(dc, (q.y - 0.9) * 2.0);
    float dd = min(d, dc);
    float aa = 0.06;
    float inside = 1.0 - smoothstep(-aa, aa, dd);
    float rim = smoothstep(-0.22, -0.1, dd);
    float sh = 1.0 - smoothstep(0.0, 0.17, length((q - vec2(-0.2, -0.12)) * vec2(1.3, 0.8)));
    return vec3(inside, rim, sh);
  }`;

// ---------------------------------------------------------------- the falling round drops
export class RainField {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, n = 900) {
    const r = rng(77), S = new Float32Array(n * 4), D = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) { S.set([-5.5 + 12 * r(), -8 + 15 * r(), r(), i / n], i * 4); D.set([0.8 + 0.4 * r(), 0.75 + 0.5 * r(), r(), r()], i * 4); }
    this.mat = new THREE.ShaderMaterial({
      uniforms: { uF: { value: 0 }, uK: { value: 0 }, uH: { value: 5.2 }, uSize: { value: 0.062 }, uFace0: { value: new THREE.Vector4(0, -99, 0, 0) }, uFace1: { value: new THREE.Vector4(0, -99, 0, 0) }, uFill: { value: new THREE.Color(P.rain) }, uRim: { value: new THREE.Color("#5a78c8") } },
      vertexShader: /* glsl */ `attribute vec4 iS; attribute vec4 iD; uniform float uF; uniform float uK; uniform float uH; uniform float uSize; uniform vec4 uFace0; uniform vec4 uFace1; varying vec2 vQ; varying float vA;
        // (QA fix A1) THE BODY GUARD: no drop is ever drawn IN FRONT OF a character (it would read as a wet patch on the shorts / belly or as a
        // tear): in the lens's view space, a drop that lies inside the character's on-screen silhouette capsule (from the shoes to above the hat,
        // + a margin) and is not at least 0.6 m BEHIND that character is not drawn. F = the head centre (world), F.w > 0 = on.
        float bodyHide(vec3 p, vec4 F, float s){
          if (F.w <= 0.0) return 1.0;
          vec3 v = (viewMatrix * vec4(p, 1.0)).xyz;
          vec3 h = (viewMatrix * vec4(F.xyz + vec3(0.0, 0.3, 0.0), 1.0)).xyz, b = (viewMatrix * vec4(F.x, -0.1, F.z, 1.0)).xyz;
          float dz = -h.z;
          if (dz < 0.05 || -v.z > dz + 0.6) return 1.0;
          if (-v.z < 0.05) return 0.0;
          vec2 q = v.xy / -v.z, A = h.xy / -h.z, B = b.xy / -b.z, ab = B - A;
          float t = clamp(dot(q - A, ab) / dot(ab, ab), 0.0, 1.0);
          float d = length(q - (A + ab * t)), R = (0.5 + s * 1.5) / dz + 0.01;
          return smoothstep(R, R * 1.15, d);
        }
        void main(){
          ${BILL}
          float on = step(iS.w, uK);
          float y = uH - mod(uF * 0.14 * iD.x + iS.z * uH, uH);
          vec3 p = vec3(iS.x, y, iS.y);
          float dist = length(cameraPosition - p);
          // (QA fix A2) the size is capped near the lens (no giant blurred drop) and nothing is drawn closer than 1.6 m
          float s = min(uSize * iD.y * max(1.0, dist * 0.09), 0.018 * dist);
          vA = bodyHide(p, uFace0, s) * bodyHide(p, uFace1, s) * on * smoothstep(1.6, 2.6, dist) * (1.0 - smoothstep(13.0, 18.0, dist)) * smoothstep(0.0, 0.15, y);
          vQ = position.xy * 2.0;
          vec3 w = p + (right * position.x * s + up * position.y * s * 1.45);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
          // (QA fix A2) the watermark corner (top-left) stays clear of drops
          vec4 c0 = projectionMatrix * viewMatrix * vec4(p, 1.0);
          vec2 nd = c0.xy / max(c0.w, 1e-4);
          if (nd.x < -0.3 && nd.y > 0.72) vA = 0.0;
          if (vA < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
        }`,
      fragmentShader: `uniform vec3 uFill; uniform vec3 uRim; varying vec2 vQ; varying float vA; ${DROP_FS}
        void main(){ vec3 d = dropShape(vQ); if (d.x < 0.01) discard;
          vec3 c = mix(uFill, uRim, d.y * 0.85); c = mix(c, vec3(1.0), d.z * 0.95);
          gl_FragColor = vec4(c, d.x * vA * 0.92); }`,
      transparent: true, depthWrite: false, fog: false,
    });
    this.mesh = new THREE.Mesh(quadGeo(n, { iS: [S, 4], iD: [D, 4] }), this.mat);
    this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; this.mesh.renderOrder = 8; parent.add(this.mesh);
  }
  /** faces: [centre (local, = world: GARDEN is the origin), guard radius m] per character (radius 0 = off) */
  set(f: number, k: number, cool: number, faces: [number[], number][] = []) {
    const u = this.mat.uniforms; u.uF.value = f; u.uK.value = k; this.mesh.visible = k > 0.002;
    [u.uFace0, u.uFace1].forEach((U, i) => { const F = faces[i]; (U.value as THREE.Vector4).set(F ? F[0][0] : 0, F ? F[0][1] : -99, F ? F[0][2] : 0, F ? F[1] : 0); });
    (u.uFill.value as THREE.Color).set(P.rain).lerp(new THREE.Color("#e4f2ff"), 0.3 * cool);
  }
}

// ---------------------------------------------------------------- splash rings (flat) + crowns (billboards) on the soil
export class Splashes {
  rings: THREE.Mesh; crowns: THREE.Mesh; rmat: THREE.ShaderMaterial; cmat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, n = 110) {
    const r = rng(91), S = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) S.set([14 + 12 * r(), r() * 40, i / n, r()], i * 4);
    const cell = /* glsl */ `
      float per = iS.x; float tt = uF + iS.y; float cyc = floor(tt / per); float age = tt - cyc * per;
      float h1 = fract(sin(cyc * 12.9898 + iS.w * 78.233) * 43758.5453), h2 = fract(sin(cyc * 39.346 + iS.w * 11.135) * 24634.6345);
      vec3 c = vec3(-4.8 + 10.5 * h1, 0.0, -6.2 + 11.6 * h2);`;
    // keep the splashes off the raised beds (a cheap shader test: the landing spot changes every cycle)
    const bedTest = /* glsl */ `
      float inBed(vec2 p){ float k = 0.0;
        ${(() => { const s: string[] = []; for (const [x, z, w, d] of RAISED_BEDS) s.push(`if (abs(p.x - (${x.toFixed(2)})) < ${(w / 2 + 0.05).toFixed(3)} && abs(p.y - (${z.toFixed(2)})) < ${(d / 2 + 0.05).toFixed(3)}) k = 1.0;`); return s.join("\n"); })()}
        return k; }`;
    this.rmat = new THREE.ShaderMaterial({
      uniforms: { uF: { value: 0 }, uK: { value: 0 }, uC: { value: new THREE.Color(P.splashRing) } },
      vertexShader: /* glsl */ `attribute vec4 iS; uniform float uF; uniform float uK; varying vec2 vQ; varying float vA; varying float vR; ${bedTest}
        void main(){ ${cell}
          float on = step(iS.z, uK) * (1.0 - inBed(c.xz));
          float u = clamp(age / 11.0, 0.0, 1.0);
          vR = 0.25 + 0.75 * u; vA = on * (1.0 - u) * step(age, 11.0);
          float s = 0.26;
          vec3 w = c + vec3(position.x * s, 0.012, -position.y * s);
          vQ = position.xy * 2.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
          if (vA < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
      fragmentShader: `uniform vec3 uC; varying vec2 vQ; varying float vA; varying float vR;
        void main(){ float d = abs(length(vQ) - vR); float a = 1.0 - smoothstep(0.05, 0.12, d); if (a < 0.01) discard; gl_FragColor = vec4(uC, a * vA * 0.85); }`,
      transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    this.rings = new THREE.Mesh(quadGeo(n, { iS: [S, 4] }), this.rmat);
    this.cmat = new THREE.ShaderMaterial({
      uniforms: { uF: { value: 0 }, uK: { value: 0 }, uC: { value: new THREE.Color(P.rain) }, uRim: { value: new THREE.Color("#5a78c8") } },
      vertexShader: /* glsl */ `attribute vec4 iS; uniform float uF; uniform float uK; varying vec2 vQ; varying float vA; varying float vAge; ${bedTest}
        void main(){ ${cell} ${BILL}
          float on = step(iS.z, uK) * (1.0 - inBed(c.xz));
          vAge = age; vA = on * step(age, 8.0);
          float s = 0.16;
          vec3 w = c + vec3(0.0, s * 0.5, 0.0) + right * position.x * s + up * position.y * s;
          vQ = position.xy * 2.0;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
          if (vA < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
      // three round droplets hopping out of the impact on little arcs
      fragmentShader: `uniform vec3 uC; uniform vec3 uRim; varying vec2 vQ; varying float vA; varying float vAge;
        void main(){ float u = vAge / 8.0; float a = 0.0; float rim = 0.0;
          for (int i = 0; i < 3; i++) { float sx = (float(i) - 1.0) * 0.55 * u * 1.4; float sy = -1.0 + 0.16 + 1.5 * (u * 1.5 - u * u * 1.4) * (i == 1 ? 1.2 : 0.85);
            float r = 0.13 * (1.0 - 0.45 * u); float d = length(vQ - vec2(sx, sy)) - r; a = max(a, 1.0 - smoothstep(-0.03, 0.03, d)); rim = max(rim, smoothstep(-0.07, 0.0, d) * (1.0 - smoothstep(0.0, 0.03, d))); }
          if (a < 0.01) discard; gl_FragColor = vec4(mix(uC, uRim, rim * 0.8), a * vA * 0.9); }`,
      transparent: true, depthWrite: false, fog: false,
    });
    this.crowns = new THREE.Mesh(quadGeo(n, { iS: [S, 4] }), this.cmat);
    for (const m of [this.rings, this.crowns]) { m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 5; parent.add(m); }
  }
  set(f: number, k: number) {
    for (const m of [this.rmat, this.cmat]) { m.uniforms.uF.value = f; m.uniforms.uK.value = k; }
    this.rings.visible = this.crowns.visible = k > 0.002;
  }
}

// ---------------------------------------------------------------- dust puffs (painted round clusters)
export const dustTex = () => ctex("rnDustCl", 256, 192, (g) => {
  const blob = (x: number, y: number, r: number) => {
    const gr = g.createRadialGradient(x - r * 0.25, y - r * 0.35, r * 0.1, x, y, r);
    gr.addColorStop(0, "rgba(255,244,222,0.95)"); gr.addColorStop(0.55, "rgba(246,222,182,0.85)"); gr.addColorStop(0.85, "rgba(226,192,146,0.55)"); gr.addColorStop(1, "rgba(226,192,146,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  };
  blob(84, 118, 58); blob(170, 122, 52); blob(128, 86, 64);
});
/** n soft dust clusters drifting low over the soil (x -5..5, z -3.5..3.5), loop-safe (the caller passes a cyc() phase) */
export class DustPuffs {
  list: THREE.Mesh[] = []; mat: THREE.MeshBasicMaterial; private seeds: number[][] = [];
  constructor(parent: THREE.Object3D, n = 12) {
    this.mat = new THREE.MeshBasicMaterial({ map: dustTex(), transparent: true, depthWrite: false, fog: false, color: new THREE.Color(1, 1, 1) });
    const r = rng(55);
    for (let i = 0; i < n; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.75), this.mat.clone());
      m.layers.set(NOINK); m.renderOrder = 4; m.frustumCulled = false; parent.add(m); this.list.push(m);
      this.seeds.push([r(), -3.4 + 6.4 * r(), 0.32 + 0.3 * r(), r()]);
    }
  }
  set(cam: THREE.Camera | undefined, k: number, ph: number, tint: THREE.Color) {
    this.list.forEach((m, i) => {
      const [a, z, s, b] = this.seeds[i], u = (ph + a) % 1, life = Math.sin(Math.PI * u), x = -5.2 + 10.4 * ((b + u * 0.35) % 1);
      const op = k * life * (i / this.list.length < k * 1.4 ? 1 : 0);
      m.visible = op > 0.01;
      if (!m.visible) return;
      m.position.set(x, s * 0.36 + 0.06 + 0.12 * u, z);
      if (cam) m.quaternion.copy(cam.quaternion);
      m.scale.setScalar(s * (0.7 + 0.6 * u));
      const mm = m.material as THREE.MeshBasicMaterial; mm.opacity = Math.min(1, op) * 0.8; mm.color.copy(tint);
    });
  }
}

// ---------------------------------------------------------------- THE FIRST DROPS (C3turn)
const bigDropTex = () => ctex("rnBigDrop", 96, 128, (g) => {
  g.fillStyle = "#b8dcff"; g.beginPath(); g.moveTo(48, 6); g.bezierCurveTo(64, 40, 84, 60, 84, 82); g.arc(48, 82, 36, 0, Math.PI); g.bezierCurveTo(12, 60, 32, 40, 48, 6); g.fill();
  g.lineWidth = 6; g.strokeStyle = "#4a68b8"; g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(36, 80, 8, 13, -0.35, 0, Math.PI * 2); g.fill();
  g.beginPath(); g.arc(58, 102, 4, 0, Math.PI * 2); g.fill();
});
const roundTex = () => ctex("rnDroplet", 64, 64, (g) => {
  g.fillStyle = "#c8e6ff"; g.beginPath(); g.arc(32, 32, 24, 0, Math.PI * 2); g.fill();
  g.lineWidth = 5; g.strokeStyle = "#4a68b8"; g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.arc(25, 25, 7, 0, Math.PI * 2); g.fill();
});
const ringTex = () => ctex("rnRing", 128, 128, (g) => {
  g.strokeStyle = "rgba(220,238,255,0.95)"; g.lineWidth = 9; g.beginPath(); g.arc(64, 64, 52, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "rgba(90,110,180,0.35)"; g.lineWidth = 4; g.beginPath(); g.arc(64, 64, 58, 0, Math.PI * 2); g.stroke();
});
const spotTex = () => ctex("rnWetSpot", 128, 128, (g) => {
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 62);
  gr.addColorStop(0, "rgba(70,40,30,0.75)"); gr.addColorStop(0.7, "rgba(80,48,34,0.6)"); gr.addColorStop(1, "rgba(80,48,34,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(64, 64, 62, 0, Math.PI * 2); g.fill();
});
type FD = { drop: THREE.Mesh; crown: THREE.Mesh[]; ring: THREE.Mesh; puffs: THREE.Mesh[]; spot: THREE.Mesh };
export class FirstDrops {
  private ds: FD[] = [];
  constructor(parent: THREE.Object3D) {
    const bd = new THREE.MeshBasicMaterial({ map: bigDropTex(), transparent: true, depthWrite: false, fog: false });
    const dl = new THREE.MeshBasicMaterial({ map: roundTex(), transparent: true, depthWrite: false, fog: false });
    const mk = (geo: THREE.BufferGeometry, mat: THREE.Material, order: number) => { const m = new THREE.Mesh(geo, mat); m.layers.set(NOINK); m.renderOrder = order; m.frustumCulled = false; parent.add(m); return m; };
    for (let i = 0; i < FIRST_DROPS.length; i++) {
      const ring = mk(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: ringTex(), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 5);
      ring.rotation.x = -Math.PI / 2;
      const spot = mk(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: spotTex(), transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 4);
      spot.rotation.x = -Math.PI / 2;
      this.ds.push({
        drop: mk(new THREE.PlaneGeometry(0.075, 0.1), bd, 8), crown: Array.from({ length: 6 }, () => mk(new THREE.PlaneGeometry(1, 1), dl, 8)), ring, spot,
        puffs: Array.from({ length: 3 }, () => mk(new THREE.PlaneGeometry(1, 0.75), new THREE.MeshBasicMaterial({ map: dustTex(), transparent: true, depthWrite: false, fog: false }), 6)),
      });
    }
  }
  /** f = the frame; on = shot 3; damp = rainAt.damp; tint = the dust tint */
  set(cam: THREE.Camera | undefined, f: number, on: boolean, damp: number, tint: THREE.Color) {
    FIRST_DROPS.forEach(([lf, x, z], i) => {
      const D = this.ds[i], age = f - lf, q = cam?.quaternion;
      const all = [D.drop, D.ring, D.spot, ...D.crown, ...D.puffs];
      if (!on || age < -8) { for (const m of all) m.visible = false; return; }
      // the falling drop
      D.drop.visible = age < 0;
      if (age < 0) { const u = -age / 8; D.drop.position.set(x, 0.05 + 2.6 * u * u, z); if (q) D.drop.quaternion.copy(q); D.drop.scale.setScalar(1.25); }
      // the crown of droplets (round, on arcs)
      D.crown.forEach((m, j) => {
        m.visible = age >= 0 && age < 11;
        if (!m.visible) return;
        const a = (j / 6) * Math.PI * 2 + i, u = age / 11, rr = 0.05 + 0.22 * u, hy = 0.02 + 0.34 * (u * 1.6 - u * u * 1.5);
        m.position.set(x + Math.cos(a) * rr, Math.max(0.02, hy), z + Math.sin(a) * rr * 0.8); if (q) m.quaternion.copy(q);
        m.scale.setScalar(0.04 * (1 - 0.4 * u));
      });
      // the ring
      D.ring.visible = age >= 0 && age < 16;
      if (D.ring.visible) { const u = age / 16; D.ring.position.set(x, 0.014, z); D.ring.scale.setScalar(0.1 + 0.42 * u); (D.ring.material as THREE.MeshBasicMaterial).opacity = 1 - u; }
      // the dark damp spot (stays until the whole soil is damp)
      D.spot.visible = age >= 0 && damp < 0.75;
      if (D.spot.visible) { D.spot.position.set(x, 0.011, z); D.spot.scale.setScalar(0.22 + 0.1 * Math.min(1, age / 8)); (D.spot.material as THREE.MeshBasicMaterial).opacity = Math.min(1, age / 3) * (1 - damp / 0.75); }
      // the round dust puffs (a soft cluster rising + spreading)
      D.puffs.forEach((m, j) => {
        m.visible = age >= 0 && age < 24;
        if (!m.visible) return;
        const u = age / 24, a = j * 2.1 + i, s = 0.16 + 0.32 * Math.sqrt(u);
        m.position.set(x + Math.cos(a) * 0.1 * (0.5 + u), 0.06 + 0.2 * u + s * 0.25, z + Math.sin(a) * 0.08); if (q) m.quaternion.copy(q);
        m.scale.setScalar(s);
        const mm = m.material as THREE.MeshBasicMaterial; mm.opacity = 0.85 * Math.min(1, age / 2) * (1 - u * u); mm.color.copy(tint);
      });
    });
  }
}
