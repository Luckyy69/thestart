// OWNER: lead (sets). THE WATER of "Bass": one broad calm surface. The inaudible bass is drawn into it as huge rounded SQUARE rings (story waterAt / heightAt: the same function lifts the rafts). The rings are painted analytically with
// screen-space soft edges and melt into the mean colour where they get too narrow, so nothing sparkles. No foam, no spray. By night the rings glow from below.
import * as THREE from "three";
import { twoTone, untone } from "../bridge/shade";
import { WL, RAFTS, raftAt, waterAt, heightAt, beatOf, swellAt, HIP, hookSide, clockOf, BEAT, TOTAL, crowdUp } from "./story";
export type WaterLook = { near: string; far: string; band: string; crest: string; trough: string; glow: number; shade: [number, number, number] };
const NR = RAFTS.length + 1, N = 190;
export class Water {
  mesh: THREE.Mesh; private g: THREE.BufferGeometry; private X: Float32Array;
  u = { uS: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uE: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uR: { value: Array.from({ length: NR }, () => new THREE.Vector4(0, 0, 0, 0)) }, uNear: { value: new THREE.Color() }, uFar: { value: new THREE.Color() }, uBand: { value: new THREE.Color() }, uCrest: { value: new THREE.Color() }, uTrough: { value: new THREE.Color() }, uGlow: { value: 0 }, uWSh: { value: new THREE.Vector3(1, 1, 1) }, uSw: { value: 0 } };
  constructor(parent: THREE.Object3D) {
    this.g = new THREE.BufferGeometry(); const n = (N + 1) * (N + 1), I: number[] = []; this.X = new Float32Array(N + 1);
    for (let i = 0; i <= N; i++) { const u = (i / N) * 2 - 1; this.X[i] = Math.sign(u) * (Math.abs(u) * 19 + Math.pow(Math.abs(u), 7) * 1500); }
    this.g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); this.g.setAttribute("normal", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const q = this.g.getAttribute("normal") as THREE.BufferAttribute; for (let i = 0; i < n; i++) q.setXYZ(i, 0, 1, 0);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; I.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); } this.g.setIndex(I);
    const m = twoTone(new THREE.MeshLambertMaterial({ color: "#ffffff" })), base = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => {
      base.call(m, sh, r); Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vWp;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvWp = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vWp; uniform vec4 uS[2]; uniform vec4 uE[2]; uniform vec4 uR[${NR}]; uniform vec3 uNear, uFar, uBand, uCrest, uTrough, uWSh; uniform float uGlow, uSw;`)
        .replace("#include <color_fragment>", `
  vec2 wq = vWp.xz; float cd = length( vWp - cameraPosition ), k1 = 0.0, k2 = 0.0, k0 = 0.0;
  for ( int i = 0; i < 2; i++ ) { if ( uE[ i ].z > 0.0005 ) {
    vec2 dv = abs( wq - uS[ i ].xy ); vec2 d2 = dv * dv; float dd = sqrt( sqrt( d2.x * d2.x + d2.y * d2.y ) ), t = uS[ i ].w - dd * uS[ i ].z;
    float g = smoothstep( 0.0, 0.12, t - uE[ i ].x ) * ( 1.0 - smoothstep( 0.0, 0.12, t - uE[ i ].y ) ) * clamp( uE[ i ].z * 9.0, 0.0, 1.0 ) * mix( 1.0, 0.55, smoothstep( 20.0, 90.0, dd ) );
    float fr = max( fwidth( t ), 1e-4 ), c = 0.5 - 0.5 * cos( 6.28318 * ( t - uE[ i ].w ) ), e = 2.4 * fr + 0.03, far = smoothstep( 0.16, 0.42, fr );
    k1 = max( k1, g * mix( smoothstep( 0.5 - e, 0.5 + e, c ), 0.45, far ) ); k2 = max( k2, g * mix( smoothstep( 0.86 - e, 0.86 + e, c ), 0.16, far ) ); k0 = max( k0, g * mix( 1.0 - smoothstep( 0.14 - e, 0.14 + e, c ), 0.2, far ) ); } }
  vec3 col = mix( uNear, uFar, smoothstep( 5.0, 110.0, cd ) ); col = mix( col, uTrough, 0.55 * k0 ); col = mix( col, uBand, 0.8 * k1 ); col = mix( col, uCrest, 0.85 * k2 );
  float halo = 0.0; for ( int i = 0; i < ${NR}; i++ ) { if ( uR[ i ].z > 0.0 ) { vec2 q = abs( wq - uR[ i ].xy ) - uR[ i ].zw; float bd = length( max( q, 0.0 ) ) + min( max( q.x, q.y ), 0.0 ) - 0.05, w = fwidth( bd ) + 0.015; halo = max( halo, ( 1.0 - smoothstep( 0.13 - w, 0.13 + w, bd ) ) * ( 1.0 - smoothstep( 14.0, 30.0, cd ) ) ); } }
  col = mix( col, mix( uBand, uCrest, 0.45 ), 0.7 * halo ); diffuseColor.rgb = col; float glowK = uGlow * ( 0.8 * k2 + 0.3 * k1 + 0.25 * halo + 0.55 * uSw * smoothstep( 9.0, 1.0, length( wq ) ) );`)
        .replace("#include <aomap_fragment>", "reflectedLight.directDiffuse = diffuseColor.rgb * mix( uWSh, vec3( 1.0 ), sunVis ); reflectedLight.indirectDiffuse = vec3( 0.0 ); totalEmissiveRadiance += mix( uBand, uCrest, k2 ) * glowK;\n#include <aomap_fragment>");
    }; m.customProgramCacheKey = () => "baWater2";
    this.mesh = new THREE.Mesh(this.g, m); this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.position.y = WL; parent.add(this.mesh);
  }
  update(f: number, cam: THREE.Vector3, look: THREE.Vector3, L: WaterLook) {
    const b = beatOf(f), W0 = waterAt(f), u = this.u, P = this.g.getAttribute("position") as THREE.BufferAttribute, a = P.array as Float32Array;
    W0.forEach((s, i) => { u.uS.value[i].set(s.x, s.z, 1 / s.lam, b + s.ph); u.uE.value[i].set(s.t0, s.t1, s.a, s.t0 > -500 ? s.t0 : 0); });
    RAFTS.forEach((r, i) => { const o = raftAt(r, f), on = o.y > -1 && !(hookSide(f) && clockOf(f) < 4 && crowdUp(r, f) < -0.5); u.uR.value[i].set(r.x, r.z, on ? r.w / 2 : 0, r.d / 2); }); u.uR.value[NR - 1].set(HIP.x, HIP.z + 0.4, 0.74, 0.62); u.uSw.value = Math.min(1, swellAt(f) / 3); void BEAT; void TOTAL;
    untone(L.near, u.uNear.value); untone(L.far, u.uFar.value); untone(L.band, u.uBand.value); untone(L.crest, u.uCrest.value); untone(L.trough, u.uTrough.value); u.uGlow.value = L.glow; u.uWSh.value.set(...L.shade);
    // the grid is finest between the lens and what it looks at; far away the swell flattens out (never a hidden back, never a jumping line)
    const dx = look.x - cam.x, dz = look.z - cam.z, l = Math.hypot(dx, dz) || 1, cx = Math.round((cam.x + (dx / l) * 9) * 2) / 2, cz = Math.round((cam.z + (dz / l) * 9) * 2) / 2, H = Math.max(0.3, cam.y - WL), sw = swellAt(f) > 0; let k = 0;
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++, k++) { const x = cx + this.X[i], z = cz + this.X[j], d = Math.hypot(x - cam.x, z - cam.z); a[k * 3] = x; a[k * 3 + 2] = z; const h = d > 260 ? 0 : heightAt(x, z, f, W0); a[k * 3 + 1] = sw ? h : h * Math.min(1, (3.2 * H) / d); }
    P.needsUpdate = true; if (sw) this.g.computeVertexNormals(); else { const n = this.g.getAttribute("normal") as THREE.BufferAttribute; (n.array as Float32Array).fill(0); for (let i = 1; i < n.array.length; i += 3) (n.array as Float32Array)[i] = 1; n.needsUpdate = true; }
  }
}
