// OWNER: lead (sets). THE BRAIN: a colossal hall whose back wall is one bright mural of flat square tiles, complete ... except for ONE tile (the sun's own eye). Square light runs over it ring after ring, away from the hole.
import * as THREE from "three";
import { Bat } from "./cl_bat";
import { blk } from "./cl_blk";
import { outline } from "./cl_line";
import { NOINK } from "../bridge/ink";
import { muralTex, cell } from "./cl_art";
import { Glows } from "./cl_glow";
import { HALL, MUR, HOLE, WAVES, WAVE_V, LASTS, BEAT, smooth, clamp01 } from "./story";
const INK = new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false }), DEEP = new THREE.MeshBasicMaterial({ color: "#150a3c", fog: false });
const flat = (w: number, h: number, m: THREE.Material) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.layers.set(NOINK); return o; };
export class Hall {
  root = new THREE.Group(); private mu: THREE.ShaderMaterial; private last: { t: THREE.Group; d: THREE.Mesh; F: number; y: number }[] = []; private lampM: THREE.MeshBasicMaterial[] = []; private glow: Glows; private gl: THREE.ShaderMaterial;
  constructor() {
    const R = this.root, t = MUR.t, W = MUR.nx * t, H = MUR.ny * t, z = MUR.z; R.position.set(...HALL);
    // the mural: the painted tiles, each tile lit by itself (the light is constant over a tile: calm squares)
    this.mu = new THREE.ShaderMaterial({ uniforms: { m: { value: muralTex() }, n: { value: new THREE.Vector2(MUR.nx, MUR.ny) }, c: { value: new THREE.Vector2(MUR.cx, MUR.cy) }, w: { value: WAVES.map(() => -9) }, base: { value: 1 } },
      vertexShader: "varying vec2 q; void main(){ q = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
      fragmentShader: `uniform sampler2D m; uniform vec2 n, c; uniform float w[${WAVES.length}]; uniform float base; varying vec2 q; void main(){ vec2 i = floor( q * n ); vec2 d2 = abs( i - c ); float d = max( d2.x, d2.y ), g = 0.0; for ( int k = 0; k < ${WAVES.length}; k++ ) { float x = w[k] - d; g = max( g, step( -8.0, w[k] ) * smoothstep( -0.6, 0.1, x ) * exp( -max( 0.0, x ) * 0.95 ) ); } vec3 col = texture2D( m, q ).rgb; gl_FragColor = vec4( col * ( base + 0.75 * g ) + vec3( 1.0, 0.82, 0.35 ) * 0.2 * g, 1.0 ); }` });
    const M = new THREE.Mesh(new THREE.PlaneGeometry(W, H), this.mu); M.position.set(0, H / 2, z); M.layers.set(NOINK); R.add(M);
    // THE HOLE: a deep square box, a hot dark frame
    { const g = new THREE.Group(), k = flat(t + 0.07, t + 0.07, INK), a = flat(t - 0.02, t - 0.02, DEEP), b = flat(t - 0.2, t - 0.2, new THREE.MeshBasicMaterial({ color: "#080318", fog: false })); a.position.z = 0.006; b.position.set(0.05, -0.05, 0.01); g.add(k, a, b); g.position.set(HOLE[0], HOLE[1], z + 0.01); R.add(g); }
    const map = new THREE.MeshBasicMaterial({ map: muralTex(), fog: false }); for (const [c, r, F] of LASTS) { const x = (c - (MUR.nx - 1) / 2) * t, y = (r + 0.5) * t, g = new THREE.Group(), k = flat(t + 0.05, t + 0.05, INK), f = new THREE.Mesh(cell(t, t, c, r, MUR.nx, MUR.ny), map), d = flat(t, t, DEEP); f.layers.set(NOINK); f.position.z = 0.01; g.add(k, f); g.position.set(x, y, z + 0.04); d.position.set(x, y, z + 0.006); R.add(d, g); this.last.push({ t: g, d, F, y }); }
    // the frame, the side walls with broad square lamps, the floor of big quiet squares, a broad step
    const b = new Bat(); for (const s of [-1, 1]) { blk(b, s * (W / 2), s * (W / 2 + 0.5), 0, H + 1, z - 0.2, z + 0.4, ["#5a24c0", "#9a5af0"], 0.05); blk(b, s * (W / 2 + 0.4), s * (W / 2 + 0.9), 0, H + 1, z - 0.2, 8, ["#2a1478", "#4a2ab8"], 0.02); } blk(b, -W / 2 - 0.5, W / 2 + 0.5, -0.2, 0.2, z - 0.1, z + 0.55, "#ffc62e", 0.05); outline(b.build(R, true), 0.004);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const m = new THREE.MeshBasicMaterial({ color: "#ffd98a", fog: false }), o = flat(0.95, 0.95, m); o.position.set(s * (W / 2 + 0.39), 1.3 + j * 1.8, z + 1.3 + i * 1.7); o.rotation.y = (-s * Math.PI) / 2; R.add(o); this.lampM.push(m); }
    this.gl = new THREE.ShaderMaterial({ uniforms: { m: { value: muralTex() }, k: { value: 1 } }, vertexShader: "varying vec2 p; varying float vz; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
      fragmentShader: `varying vec2 p; uniform float k; float ln( float x, float w ){ float a = fwidth( x ) * 1.2 + 0.0005, f = abs( fract( x + 0.5 ) - 0.5 ); return 1.0 - smoothstep( w, w + a, f ); } void main(){ vec2 u = p / 1.4; vec2 i = floor( u + 0.5 ); float ch = mod( i.x + i.y, 2.0 ); vec3 a = mix( vec3( 0.085, 0.05, 0.36 ), vec3( 0.12, 0.075, 0.47 ), ch ); float g = exp( -max( 0.0, 4.6 - p.y ) * 0.55 ); a += vec3( 0.5, 0.34, 0.1 ) * g * 0.7 * k * exp( -p.x * p.x * 0.16 ); a *= 1.0 - 0.55 * max( ln( u.x + 0.5, 0.012 ), ln( u.y + 0.5, 0.012 ) ); gl_FragColor = vec4( a, 1.0 ); }` });
    { const o = new THREE.Mesh(new THREE.PlaneGeometry(W + 2, 12), this.gl); o.rotation.x = -Math.PI / 2; o.position.set(0, 0, 3.6); o.layers.set(NOINK); R.add(o); const sh = new THREE.Mesh(new THREE.PlaneGeometry(W + 2, 12), new THREE.ShadowMaterial({ opacity: 0.55, color: "#0a0428" })); sh.rotation.x = -Math.PI / 2; sh.position.set(0, 0.004, 3.6); sh.receiveShadow = true; sh.layers.set(NOINK); R.add(sh); }
    this.glow = new Glows(R, [{ p: new THREE.Vector3(HOLE[0] + HALL[0] - HALL[0], HOLE[1], z), s: 3.4, bias: 0.2 }], 0.2, true);
  }
  update(_id: number, f: number) {
    this.mu.uniforms.w.value = WAVES.map((F) => (f < F ? -9 : (f - F) * WAVE_V)); this.mu.uniforms.base.value = 0.96;
    for (const q of this.last) { const u = clamp01((f - q.F + 11) / 11), y = 3.4 * (1 - Math.pow(u, 1.5)); q.t.position.y = q.y + y; q.d.visible = f < q.F; (q.t.children[1] as THREE.Mesh).visible = q.t.visible = f < q.F + 40; const k = f >= q.F ? 1 + 0.5 * Math.exp(-(f - q.F) / 3) : 1; void k; }
    this.lampM.forEach((m, i) => { const row = (i % 12) / 3 | 0, w = Math.max(...WAVES.map((F) => (f < F ? 0 : Math.exp(-Math.abs(f - F - 3 - 3 * (3 - row)) / 3.5)))); m.color.set("#7a3ad0").lerp(new THREE.Color("#ffe08a"), 0.25 + 0.75 * w); });
    const v = Math.max(...WAVES.map((F) => (f < F ? 0 : Math.exp(-(f - F) / 5)))); this.gl.uniforms.k.value = 0.8 + 0.5 * v; this.glow.pos(0, new THREE.Vector3(HALL[0] + HOLE[0], HOLE[1], MUR.z)); this.glow.col(0, new THREE.Color("#ff5a2a"), 0.3 * v * smooth((f - BEAT.hates) / 3)); this.glow.commit(true); this.glow.mesh.matrixAutoUpdate = false;
  }
}
