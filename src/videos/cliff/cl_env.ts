// OWNER: lead (sets). THE SEA OF CLOUDS (big smooth lobes with their own two-tone light, no ink) and THE TRACK (its joints are analytic functions blurred along the way of travel: they never flicker, at any speed).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { hash2 } from "./story";
import { untone } from "../bridge/shade";
export type CloudCols = [string, string, string];
/** one bank = a broad low body and round lobes over it; p = its middle, w = its width (m) */
export type Bank = { p: [number, number, number]; w: number; s: number };
export class Clouds {
  mesh: THREE.InstancedMesh; private mat: THREE.ShaderMaterial; private M = new THREE.Matrix4(); private lobes: [number, number, number, number, number, number][][];
  constructor(parent: THREE.Object3D, public banks: Bank[], flat = false) {
    const N = 6; this.mat = new THREE.ShaderMaterial({ uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, c: { value: new THREE.Color() }, fog: { value: new THREE.Color() }, fr: { value: new THREE.Vector2(20, 90) }, sun: { value: new THREE.Vector3(0, 1, 0) } },
      vertexShader: `varying vec3 vN; varying float vD; varying float vH; void main(){ mat3 m = mat3( instanceMatrix ); vec3 s = vec3( dot( m[0], m[0] ), dot( m[1], m[1] ), dot( m[2], m[2] ) ); vN = normalize( m * ( normal / s ) ); vH = position.y; vec4 v = modelViewMatrix * instanceMatrix * vec4( position, 1.0 ); vD = -v.z; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `uniform vec3 a, b, c, fog, sun; uniform vec2 fr; varying vec3 vN; varying float vD; varying float vH; void main(){ float d = dot( normalize( vN ), sun ) * 0.6 + 0.45 * vH; vec3 q = mix( c, b, smoothstep( -0.35, 0.18, d ) ); q = mix( q, a, smoothstep( 0.22, 0.62, d ) ); q = mix( q, fog, smoothstep( fr.x, fr.y, vD ) ); gl_FragColor = vec4( q, 1.0 ); }` });
    this.lobes = banks.map((k) => Array.from({ length: N }, (_, i) => { const h = (n: number) => hash2(k.s * 7.1 + i, n), u = i / (N - 1); return i === 0 ? [0, -0.1, 0, 0.5, 0.13, 0.3] : [(u - 0.58) * 0.86 + 0.05 * (h(1) - 0.5), 0.0 + 0.075 * Math.sin(u * Math.PI) + 0.03 * h(2), 0.12 * (h(3) - 0.5), 0.15 + 0.07 * Math.sin(u * Math.PI) * (0.6 + 0.8 * h(4)), 0.085 + 0.055 * Math.sin(u * Math.PI) * (0.6 + 0.8 * h(4)), 0.16 + 0.06 * h(5)]; }) as [number, number, number, number, number, number][]);
    // (flat: broad layered sheets, one on the other, instead of lobes)
    if (flat) this.lobes = banks.map((k) => Array.from({ length: N }, (_, i) => { const h = (n: number) => hash2(k.s * 5.3 + i, n); return [0.7 * (h(1) - 0.5), 0.062 * (i % 3) - 0.04, 0.1 * (h(2) - 0.5), 0.42 - 0.08 * (i % 3) + 0.08 * h(3), 0.045, 0.2 + 0.05 * h(4)] as [number, number, number, number, number, number]; }));
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 40, 26), this.mat, banks.length * N); this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK); parent.add(this.mesh); this.scroll(0, 0);
  }
  /** the world has run past by D metres; the field repeats every L metres (x from -L * a) */
  scroll(D: number, y: number, L = 170, a = 0.62, k = 1) { let n = 0; this.banks.forEach((b, j) => { let x = b.p[0] - D; x = (((x + L * a) % L) + L) % L - L * a; for (const [lx, ly, lz, rx, ry, rz] of this.lobes[j]) { const w = b.w * k; this.M.makeScale(rx * w, ry * w, rz * w).setPosition(x + lx * w, b.p[1] + y + ly * w, b.p[2] + lz * w); this.mesh.setMatrixAt(n++, this.M); } }); this.mesh.instanceMatrix.needsUpdate = true; }
  look(c: CloudCols, fog: string, fr: [number, number], sun: THREE.Vector3) { const u = this.mat.uniforms; untone(c[0], u.a.value); untone(c[1], u.b.value); untone(c[2], u.c.value); untone(fog, u.fog.value); u.fr.value.set(...fr); u.sun.value.copy(sun); }
}
/** the glowing square plates: y 0, x from -len .. 0 (local), z -+ hz */
export class Plates {
  mesh: THREE.Mesh; mat: THREE.ShaderMaterial;
  constructor(parent: THREE.Object3D, len: number, hz: number, public pitch = (2 * hz) / 3) {
    this.mat = new THREE.ShaderMaterial({ uniforms: { a: { value: new THREE.Color() }, b: { value: new THREE.Color() }, g: { value: new THREE.Color() }, fog: { value: new THREE.Color() }, fr: { value: new THREE.Vector2(20, 90) }, uX: { value: 0 }, uB: { value: 0 }, uP: { value: pitch }, uH: { value: hz } },
      vertexShader: `varying vec2 vW; varying float vD; void main(){ vW = vec2( position.x, position.z ); vec4 v = modelViewMatrix * vec4( position, 1.0 ); vD = -v.z; gl_Position = projectionMatrix * v; }`,
      fragmentShader: `uniform vec3 a, b, g, fog; uniform vec2 fr; uniform float uX, uB, uP, uH; varying vec2 vW; varying float vD;
        float I( float x, float P, float w ){ float k = floor( x / P ); return k * w + min( x - k * P, w ); }
        float box( float x, float P, float w, float L ){ return ( I( x + 0.5 * L, P, w ) - I( x - 0.5 * L, P, w ) ) / L; }
        void main(){ float x = vW.x + uX + 4000.0 * uP, z = vW.y + uH, wx = max( fwidth( vW.x ), 0.004 ), wz = max( fwidth( z ), 0.004 ), L = max( uB, wx * 1.3 ), j = 0.09;
          float jx = box( x + j * 0.5, uP, j, L ), jz = box( z + j * 0.5, uP, j, wz * 1.3 ), lit = box( x, uP * 6.0, uP, L ), chk = box( x, uP * 2.0, uP, L );
          vec3 q = mix( a, b, 0.5 * chk + 0.25 ); q = mix( q, g, lit ); q = mix( q, a * 0.32, clamp( jx + jz - jx * jz, 0.0, 1.0 ) * 0.85 ); q = mix( q, fog, smoothstep( fr.x, fr.y, vD ) ); gl_FragColor = vec4( q, 1.0 ); }`, side: THREE.DoubleSide });
    const geo = new THREE.PlaneGeometry(len, 2 * hz, Math.max(1, Math.round(len / 2)), 1); geo.rotateX(-Math.PI / 2); geo.translate(-len / 2, 0, 0); this.mesh = new THREE.Mesh(geo, this.mat); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; parent.add(this.mesh);
  }
  look(c: [string, string, string], fog: string, fr: [number, number], X: number, blur: number) { const u = this.mat.uniforms; untone(c[0], u.a.value); untone(c[1], u.b.value); untone(c[2], u.g.value); untone(fog, u.fog.value); u.fr.value.set(...fr); u.uX.value = X; u.uB.value = blur; }
}
