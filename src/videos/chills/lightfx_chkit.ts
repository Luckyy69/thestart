// OWNER: agent a (looks). "Song Chills" light kit addition: THE PARTY LIGHT (THE TURN, shot 4). One soft additive overlay laid on the
// reward room's surfaces (thin planes just in front of the floor + the walls; depth-tested, so the screen, the machine, the signs and every
// character simply hide it: it never veils a face or a label) lit by:
//   THE DISCO BALL: a field of small SOFT round sparkle dots on a rotating spherical grid round the ball centre (uDotSpin: slow, ~0.1 rev/s,
//     each dot crosses a point over many frames; a per-dot slow twinkle (> 1 s period): never a strobe), facing the ball (Lambert), falling off
//     with distance, zero right round the ball + inside the eye-window holes.
//   FOUR STAGE SPOTS: wide FEATHERED coloured cones (magenta / cyan / amber / violet: a FIXED colour per spot) from the spot cans, aimed at
//     slowly sweeping floor targets: soft pools on the floor + soft spill on the walls (smoothstep over ~12 deg: never a hard edge).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";

export type PartyPlane = { c: THREE.Vector3; U: THREE.Vector3; V: THREE.Vector3; w: number; h: number };
export class PartyLights {
  mat: THREE.ShaderMaterial; meshes: THREE.Mesh[] = [];
  constructor(parent: THREE.Object3D, planes: PartyPlane[], holes: [number, number, number, number][] = []) {
    this.mat = new THREE.ShaderMaterial({
      uniforms: {
        uBall: { value: new THREE.Vector3() }, uDotSpin: { value: 0 }, uDotK: { value: 0 }, uT: { value: 0 },
        uSpP: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) }, uSpD: { value: [0, 1, 2, 3].map(() => new THREE.Vector3(0, -1, 0)) },
        uSpC: { value: [0, 1, 2, 3].map(() => new THREE.Vector3()) }, uSpK: { value: 0 },
        uHole: { value: [0, 1, 2].map((i) => new THREE.Vector4(...(holes[i] ?? [0, 0, 0, 0]))) },
      },
      vertexShader: `varying vec3 vW; varying vec3 vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: /* glsl */ `uniform vec3 uBall; uniform float uDotSpin; uniform float uDotK; uniform float uT;
        uniform vec3 uSpP[4]; uniform vec3 uSpD[4]; uniform vec3 uSpC[4]; uniform float uSpK; uniform vec4 uHole[3];
        varying vec3 vW; varying vec3 vN;
        float h1(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        void main(){
          float hole = 1.0;
          for (int i = 0; i < 3; i++) { if (uHole[i].z > 0.0) { vec3 q = vec3(uHole[i].xy, uHole[i].w); if (abs(vW.z - q.z) < 0.08) hole *= smoothstep(uHole[i].z, uHole[i].z + 0.1, length(vW.xy - q.xy)); } }
          vec3 N = normalize(vN);
          vec3 col = vec3(0.0);
          // ---- THE DISCO BALL's sparkle dots ----
          if (uDotK > 0.001) {
            vec3 d = vW - uBall; float L = length(d); vec3 dir = d / max(L, 1e-4);
            float lam = max(0.0, dot(N, -dir));
            float cs = cos(uDotSpin), sn = sin(uDotSpin);
            vec3 r = vec3(cs * dir.x - sn * dir.z, dir.y, sn * dir.x + cs * dir.z);
            float lat = asin(clamp(r.y, -1.0, 1.0)), lon = atan(r.z, r.x);
            float NLAT = 30.0, cl = cos(lat);
            float NLON = max(6.0, floor(60.0 * cl + 0.5));
            vec2 g = vec2((lon / 6.28318 + 0.5) * NLON, (lat / 3.14159 + 0.5) * NLAT);
            vec2 cell = floor(g), fr = fract(g) - 0.5;
            float pres = step(0.4, h1(cell + 3.1));
            vec2 jit = (vec2(h1(cell + 7.7), h1(cell + 1.3)) - 0.5) * 0.4;
            vec2 q = (fr - jit) * vec2(6.28318 * cl / NLON, 3.14159 / NLAT);
            float rad = 0.011 + 0.008 * h1(cell + 9.2);
            float dot1 = 1.0 - smoothstep(rad * 0.3, rad, length(q));
            float tw = 0.6 + 0.4 * sin(uT * (1.6 + 1.6 * h1(cell + 4.4)) + 6.28 * h1(cell));
            float hc = h1(cell + 5.5); vec3 tint = hc < 0.4 ? vec3(1.0, 0.97, 1.0) : hc < 0.6 ? vec3(1.0, 0.6, 0.9) : hc < 0.8 ? vec3(0.55, 0.9, 1.0) : vec3(1.0, 0.85, 0.5);
            float fall = 1.0 / (1.0 + 0.12 * L * L);
            col += tint * (uDotK * pres * dot1 * tw * lam * fall * smoothstep(0.35, 0.9, L));
          }
          // ---- THE FOUR STAGE SPOTS: feathered coloured cones ----
          if (uSpK > 0.001) {
            for (int i = 0; i < 4; i++) {
              vec3 v = vW - uSpP[i]; float L = length(v); vec3 vd = v / max(L, 1e-4);
              float c = dot(vd, uSpD[i]);
              float cone = smoothstep(0.945, 0.992, c);          // ~19 deg soft edge -> ~7 deg core
              float lam = max(0.0, dot(N, -vd));
              col += uSpC[i] * (uSpK * cone * (0.35 + 0.65 * lam) / (1.0 + 0.06 * L * L));
            }
          }
          gl_FragColor = vec4(col * hole, 1.0);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    });
    for (const P of planes) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(P.w, P.h), this.mat);
      const N = new THREE.Vector3().crossVectors(P.U, P.V).normalize();
      m.matrixAutoUpdate = false; m.matrix.makeBasis(P.U, P.V, N).setPosition(P.c); m.matrixWorldNeedsUpdate = true;
      m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 4; parent.add(m); this.meshes.push(m);
    }
  }
  /** ball = the disco ball centre (world), spin = the dot field's rotation (rad), dotK = the dots' strength, t = seconds (twinkle) */
  dots(ball: THREE.Vector3, spin: number, dotK: number, t: number) {
    const u = this.mat.uniforms; (u.uBall.value as THREE.Vector3).copy(ball); u.uDotSpin.value = spin; u.uDotK.value = dotK; u.uT.value = t;
  }
  /** the four spots: positions (world), aim directions (unit), colours (x strength), k = the overall strength */
  spots(p: THREE.Vector3[], d: THREE.Vector3[], c: THREE.Color[], k: number) {
    const u = this.mat.uniforms;
    for (let i = 0; i < 4; i++) { (u.uSpP.value as THREE.Vector3[])[i].copy(p[i]); (u.uSpD.value as THREE.Vector3[])[i].copy(d[i]).normalize(); (u.uSpC.value as THREE.Vector3[])[i].set(c[i].r, c[i].g, c[i].b); }
    u.uSpK.value = k;
    const vis = k > 0.003 || (u.uDotK.value as number) > 0.003;
    for (const m of this.meshes) m.visible = vis;
  }
}
