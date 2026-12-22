// OWNER: agent a (sets). THE WATER: one calm painted sheet, day = deep turquoise with soft round light dabs that swell under the low sun; night = a frozen lake that mirrors the aurora.
// The dabs live in a (bearing, log-distance) grid, so they keep one calm size near the lens and melt into the haze long before the horizon (never a stack of thin lines).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { ICE, RIDGE, cycSin } from "./story";
/** the aurora bands (shared by the sky and its mirror): colour at (az, el) in degrees */
export const AURORA_GLSL = `vec3 band(float az, float el, float e0, float h, float ph, vec3 lo, vec3 hi){ float c = e0 + 4.5 * sin(az * 0.085 + ph + uT * 0.6) + 2.0 * sin(az * 0.19 - ph + uT); float u = (el - c) / h; float a = smoothstep(-0.16, 0.06, u) * (1.0 - smoothstep(0.05, 1.0, u)); float r = 0.62 + 0.24 * sin(az * 0.55 + ph * 3.0 + uT * 1.7) + 0.14 * sin(az * 1.15 - uT * 1.2); return mix(lo, hi, smoothstep(0.0, 0.7, u)) * a * r; }
  vec3 aurora(float az, float el){ return band(az, el, 9.0, 15.0, 0.4, vec3(0.06, 0.95, 0.42), vec3(0.75, 0.10, 0.80)) + 0.85 * band(az, el, 19.0, 17.0, 2.6, vec3(0.05, 0.80, 0.62), vec3(0.95, 0.12, 0.62)) + 0.6 * band(az, el, 32.0, 20.0, 4.4, vec3(0.10, 0.85, 0.45), vec3(0.75, 0.15, 0.85)); }`;
const C = (h: string) => new THREE.Color(h);
export class Water {
  m: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, y: number) {
    this.mat = new THREE.ShaderMaterial({ fog: false,
      uniforms: { uO: { value: new THREE.Vector2() }, uTint: { value: new THREE.Color(1, 1, 1) }, uN: { value: 0 }, uK: { value: 0 }, uT: { value: 0 }, uD: { value: 0 }, uSun: { value: 13 }, uGold: { value: 0 }, cA: { value: C("#0a7f9c") }, cB: { value: C("#18a9b4") }, cC: { value: C("#7fd6d4") }, cH: { value: C("#ffc4c0") }, cL: { value: C("#46d2d0") }, cS: { value: C("#fff0c4") }, nA: { value: C("#1c2c86") }, nB: { value: C("#3f62c8") } },
      vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
      fragmentShader: `uniform vec2 uO; uniform vec3 uTint, cA, cB, cC, cH, cL, cS, nA, nB; uniform float uN, uK, uT, uD, uSun, uGold; varying vec3 vW;
        ${AURORA_GLSL}
        float hs(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
        float dabs(vec2 q, float th, float sd){ vec2 id = floor(q); float m = 0.0; for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) { vec2 c = id + vec2(float(i), float(j)); float k = hs(c + sd); if (k < th) continue; vec2 o = c + 0.5 + 0.34 * (vec2(hs(c + 3.1 + sd), hs(c + 7.7 + sd)) - 0.5); vec2 d = (q - o) / vec2(0.62 + 0.3 * hs(c + 5.0), 0.3 + 0.12 * hs(c + 9.0)); m = max(m, 1.0 - smoothstep(0.55, 1.0, length(d))); } return m; }
        void main(){ vec2 p = vW.xz - uO; float d = max(0.6, 4.4 - p.y), ld = log(d); vec3 v = vW - cameraPosition; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(-v.y, length(v.xz)));
          float far = smoothstep(9.0, 60.0, d), fade = 1.0 - smoothstep(16.0, 48.0, d);
          vec3 c = mix(cA, cB, smoothstep(3.0, 12.0, d)); c = mix(c, cC, smoothstep(12.0, 70.0, d) * 0.8); c = mix(c, cH, smoothstep(60.0, 320.0, d) * 0.75);
          vec2 q = vec2(p.x / d * 13.0 + uD, ld * 5.0);
          c = mix(c, cL, 0.6 * dabs(q, 0.42, 0.0) * fade); c = mix(c, cA * 0.8, 0.45 * dabs(q * vec2(0.8, 0.9) + 11.3, 0.62, 4.0) * fade);
          float s = exp(-pow((az - uSun) / 5.0, 2.0)); c = mix(c, cS, (0.35 * s * smoothstep(20.0, 90.0, d)) + s * 0.85 * dabs(q * vec2(1.7, 1.5) + 5.0, 0.35, 9.0) * (1.0 - smoothstep(30.0, 90.0, d)));
          c = mix(c, cS, 0.10 * uGold);
          vec3 n = mix(nA, nB, smoothstep(5.0, 90.0, d)); n += uK * 0.8 * aurora(az + 0.6 * sin(el * 2.6 + uD * 3.0), 6.0 + el * 1.9); n = mix(n, vec3(0.62, 0.78, 1.0), 0.16 * dabs(q * 0.7, 0.55, 2.0) * fade);
          gl_FragColor = vec4(mix(c * uTint, n, uN), 1.0); }` });
    this.m = new THREE.Mesh(new THREE.PlaneGeometry(1400, 1400), this.mat); this.m.rotation.x = -Math.PI / 2; this.m.position.y = y; this.m.layers.set(NOINK); this.m.frustumCulled = false; parent.add(this.m);
  }
  update(f: number, night: boolean, tint: THREE.Color, sunAz: number, au: number, gold: number) { const u = this.mat.uniforms, o = night ? RIDGE : ICE; (u.uO.value as THREE.Vector2).set(o[0], o[2]); (u.uTint.value as THREE.Color).copy(tint); u.uN.value = night ? 1 : 0; u.uK.value = au; u.uT.value = f / 30; u.uD.value = 0.16 * cycSin(f, 0.2); u.uSun.value = sunAz; u.uGold.value = gold; }
}
