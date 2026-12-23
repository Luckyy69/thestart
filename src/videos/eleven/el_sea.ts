// OWNER: lead (sets). THE SEA: one endless painted surface. Broad calm wave bands that keep their size on the screen at every distance (they are laid out in log depth, so nothing ever sparkles at the horizon), a bright ring where the water touches the rocks, a soft road of light under the sun.
//   HeroWave = the one round glossy wave that carries the clock box along the rock (story waveAt).
import { smoothRock } from "./el_isle";
import * as THREE from "three";
import { untone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { NOISE, cleanMat } from "./el_mat";
import { Bat, TRS } from "./el_bat";
import { extrude } from "./el_pkit";
import { ramp } from "./el_skit";
import { SEA, ROCK, loopT, waveAt } from "./story";
const V = () => ({ value: new THREE.Color() });
export class Sea {
  mesh: THREE.Mesh; private u = { c0: V(), c1: V(), c2: V(), c3: V(), c4: V(), uT: { value: 0 }, uCam: { value: new THREE.Vector3() }, uG: { value: new THREE.Vector4(0, 0.1, 0, 0) }, uR: { value: new THREE.Vector4(0, 0, 1, 1) } };
  constructor(parent: THREE.Object3D) {
    const m = new THREE.ShaderMaterial({ uniforms: this.u, fog: false,
      vertexShader: "varying vec3 w; void main(){ vec4 q = modelMatrix * vec4( position, 1.0 ); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }",
      fragmentShader: `uniform vec3 c0, c1, c2, c3, c4, uCam; uniform float uT; uniform vec4 uG, uR; varying vec3 w; ${NOISE}
float band( float v, float a, float b, float d ){ float f = d * 0.8 + 0.02; return smoothstep( a - f, a + f, v ) * ( 1.0 - smoothstep( b - f, b + f, v ) ); }
void main(){ float d = max( 0.25, uCam.z - w.z ), sx = ( w.x - uCam.x ) / d, p = log( d ), far = smoothstep( 3.2, 5.6, p );
  vec3 c = mix( c0, c1, smoothstep( 0.5, 2.0, p ) ); c = mix( c, c2, smoothstep( 1.9, 4.6, p ) );
  float n = gn( vec2( sx * 2.6 + 3.0, p * 2.2 ) ), n2 = gn( vec2( sx * 5.0 - 7.0, p * 3.0 + 20.0 ) ), ph = p * 2.4 + 0.7 * n + 0.12 * sin( sx * 7.0 + 6.2831 * uT * 6.0 ) + uT * 9.0, s = fract( ph ), i = floor( ph ), dp = fwidth( ph );
  float len = smoothstep( 0.42, 0.5, gn( vec2( sx * 1.7 + i * 5.3, i * 2.1 ) ) );
  c = mix( c, c3, 0.55 * band( s, 0.3, 0.46, dp ) * len * ( 1.0 - far ) ); c = mix( c, c1 * 0.86, 0.5 * band( s, 0.62, 0.86, dp ) * ( 1.0 - far ) * ( 0.4 + 0.6 * n2 ) );
  vec2 q = abs( w.xz - uR.xy ) - uR.zw; float sd = length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) + 0.07 * ( gn( w.xz * 2.2 ) - 0.5 ), br = 0.05 * sin( 6.2831 * uT * 10.0 );
  c = mix( c, c3, 0.8 * ( 1.0 - smoothstep( 0.0, 0.5, sd ) ) * 0.7 ); c = mix( c, mix( c3, vec3( 1.0 ), 0.55 ), band( sd, 0.13 + br, 0.2 + br, 0.0 ) * 0.85 );
  float gx = ( sx - uG.x ) / ( uG.y * ( 0.7 + 0.5 * n ) ), g = exp( -gx * gx ); c = mix( c, c4, uG.z * g * ( 0.35 + 0.65 * band( fract( p * 5.0 + 0.9 * n2 + uT * 9.0 ), 0.2, 0.7, 5.0 * dp / 2.4 ) ) );
  gl_FragColor = vec4( c, 1.0 ); }` });
    this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000), m); this.mesh.rotation.x = -Math.PI / 2; this.mesh.position.set(0, SEA, -1480); this.mesh.layers.set(NOINK); this.mesh.frustumCulled = false; parent.add(this.mesh);
  }
  /** c = the look's five colours; g = the road of light [direction (x / depth), width, strength]; r = the rock's box [x, z, half w, half d] */
  update(f: number, c: string[], cam: THREE.Vector3, g: [number, number, number], r: [number, number, number, number]) { const U = this.u; [U.c0, U.c1, U.c2, U.c3, U.c4].forEach((q, i) => untone(c[i], q.value)); U.uT.value = loopT(f); U.uCam.value.copy(cam); U.uG.value.set(g[0], g[1], g[2], 0); U.uR.value.set(...r); }
}
/** THE WAVE: one big cartoon curl (a solid shape with painted bands), it runs along the front of the rock and sinks away */
export class HeroWave {
  g = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); const C = cleanMat(), b = new Bat(), top = new THREE.Path(); top.moveTo(-0.275, 0.135); top.bezierCurveTo(-0.3, 0.25, -0.18, 0.345, -0.02, 0.34); top.bezierCurveTo(0.2, 0.33, 0.36, 0.15, 0.72, 0.1); top.bezierCurveTo(1.15, 0.04, 1.7, 0.07, 3.6, 0.05);
    const s = new THREE.Shape(); s.moveTo(-0.95, -0.8); s.bezierCurveTo(-0.8, -0.35, -0.62, -0.03, -0.36, -0.01); s.bezierCurveTo(-0.17, 0.0, -0.1, 0.09, -0.13, 0.16); s.bezierCurveTo(-0.155, 0.205, -0.23, 0.2, -0.275, 0.135); s.bezierCurveTo(-0.3, 0.25, -0.18, 0.345, -0.02, 0.34); s.bezierCurveTo(0.2, 0.33, 0.36, 0.15, 0.72, 0.1); s.bezierCurveTo(1.15, 0.04, 1.7, 0.07, 3.6, 0.05); s.lineTo(3.6, -0.8); s.closePath();
    b.add(ramp(smoothRock(extrude(s, 0.1, 0.018, 3)), TRS(0, 0, 0), "#0a7fa8", "#25cfc8"), C); b.add(ramp(smoothRock(extrude(s, 0.1, 0.018, 3)), TRS(0, 0, -0.003), "#0a7fa8", "#25cfc8"), C);
    const P = top.getSpacedPoints(480), band = (off: number, w: number, a: number, e: number, c: string) => { const pos: number[] = [], idx: number[] = [], n = e - a; for (let i = a; i <= e; i++) { const p = P[i], q = P[Math.min(480, i + 1)], r = P[Math.max(0, i - 1)], dx = q.x - r.x, dy = q.y - r.y, l = Math.hypot(dx, dy) || 1, nx = dy / l, ny = -dx / l, W = w * Math.pow(Math.sin(Math.PI * Math.min(1, (i - a) / n * 0.96)), 0.5); pos.push(p.x + nx * off, p.y + ny * off, 0.053, p.x + nx * (off + W), p.y + ny * (off + W), 0.053); } for (let i = 0; i < n; i++) idx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 2, 2 * i + 1, 2 * i + 3); const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, k) => (k % 3 === 2 ? 1 : 0)), 3)); const f = new Bat(); f.add(g, new THREE.MeshBasicMaterial({ color: c, side: THREE.DoubleSide, fog: false })); f.build(this.g, false, NOINK); };
    band(0.004, 0.036, 6, 200, "#effff8"); band(0.085, 0.026, 28, 260, "#7deedd"); band(0.15, 0.02, 52, 230, "#4fdcd4"); b.build(this.g, false);
  }
  update(f: number) { const w = waveAt(f); this.g.visible = w.on; if (!w.on) return; this.g.position.set(w.x, ROCK - w.film, 0.8); this.g.scale.set(1 + 0.02 * Math.sin(f * 0.4), w.h / 0.34, 1); }
}
