// OWNER: agent a (sets). THE FAR VALLEY's painters (all NOINK, self-lit): structured faceted MOUNTAINS (spurs + gullies: a crisp lit / shade split, jagged golden snow, haze at the foot, warm air round the sun),
// the LAKE sheet (teal, sun glitter, over the mirrored mountains), BILLOWS (layered fog / cloud banks with a lit rim and a violet body) and the SKY GLOW dome. Angles in degrees seen from the lens (EYE).
import * as THREE from "three";
import { hash2 } from "./story";
import { NOINK } from "../bridge/ink";
export const LAKE_Y = -14, EYE_Y = 2;
const ONE = new THREE.Color(1, 1, 1), T = (d: number) => Math.tan((d * Math.PI) / 180), col = (h: string) => new THREE.Color(h);
export const NOISE = /* glsl */ `
float h1( float n ){ return fract( sin( n * 127.1 + 3.7 ) * 4375.5453 ); }
float h2( vec2 p ){ p = fract( p * vec2( 0.1031, 0.1130 ) ); p += dot( p, p.yx + 33.33 ); return fract( ( p.x + p.y ) * p.x * 7.31 + p.y ); }
float n2( vec2 p ){ vec2 i = floor( p ), f = fract( p ); f = f * f * ( 3.0 - 2.0 * f ); return mix( mix( h2( i ), h2( i + vec2( 1.0, 0.0 ) ), f.x ), mix( h2( i + vec2( 0.0, 1.0 ) ), h2( i + vec2( 1.0, 1.0 ) ), f.x ), f.y ); }`;
/** shared by everything far: the visible sun's direction, the look's tint, the clock */
export const FAR = { uSun: { value: new THREE.Vector3(0.2, 0.2, -1) }, uSide: { value: 1 }, uTint: { value: new THREE.Color(1, 1, 1) }, uAir: { value: new THREE.Color("#ffc890") }, uAirK: { value: 1 }, uT: { value: 0 } };
export const noink = (m: THREE.Mesh, order = 0) => { m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; return m; };

// ============================================================ mountains
export type Mt = [az: number, el: number, half: number, seed: number];   // degrees; el = the summit's elevation
export type Range = { D: number; list: Mt[]; lit: string; shade: string; snow: number; haze: string; hz: number; foot: number; wood?: number };
export const range = (parent: THREE.Object3D, o: Range) => {
  const pos: number[] = [], nor: number[] = [], hh: number[] = [], N = 28, R = 9, a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
  for (const [az, el, half, sd] of o.list) {
    // every column is one rib from the crest line down to the foot: ribs fan out of the summit, spur / gully alternate, side ribs branch off in the lower half
    const X = o.D * T(az), W = o.D * T(half), Y0 = LAKE_Y - 1, H = EYE_Y + o.D * T(el) - Y0, r = (k: number) => hash2(k + 0.31, sd * 1.7), V: THREE.Vector3[][] = [], c0 = 0.24 * (r(1) - 0.5), cw = 0.5 + 0.08 * r(2), s0 = r(3) > 0.5 ? 1 : -1;
    for (let i = 0; i <= N; i++) {
      const u = (i / N) * 2 - 1, k = i % 4, spur = k === 2 ? 1 : k === 0 ? -1 : 0.15 * (hash2(i, sd) - 0.5), big = 0.35 + 1.1 * hash2(Math.floor(i / 4), sd + 3), au = Math.abs(u), shoulder = 0.2 * Math.exp(-(((u - s0 * 0.62) / 0.17) ** 2)), h = Math.min(1, 1 - 0.7 * Math.pow(au, 1.05) + shoulder + (au > 0.1 ? 0.07 * (hash2(i, sd + 5) - 0.5) : 0)) * (au > 0.985 ? 0.6 : 1), xc = c0 + u * cw; V.push([]);
      for (let j = 0; j <= R; j++) { const v = j / R, d = 1 - v, wob = j < R ? hash2(i * 3 + j, sd) - 0.5 : 0, w = Math.pow(v, 1.05), side = (i % 2 ? 1 : -0.4) * 0.3 * smooth01((d - 0.4) / 0.3) * hash2(i, sd + 8); V[i].push(new THREE.Vector3(X + W * (u + (xc - u) * w + (wob * 1.1) / N + 0.035 * Math.sin(d * 5 + Math.floor(i / 4) * 2.1 + sd) * d), Y0 + H * h * (v + 0.05 * (j > 0 && j < R ? hash2(i, j + sd * 3) - 0.5 : 0)), -o.D + W * (0.5 * Math.pow(d, 1.15) + 0.105 * big * (spur + side) * smooth01(d * 1.5 - 0.08) - 0.62 * Math.abs(u - c0) * (0.5 + 0.5 * d)))); }
    }
    const tri = (p: THREE.Vector3, q: THREE.Vector3, s: THREE.Vector3) => { n.crossVectors(a.subVectors(q, p), b.subVectors(s, p)).normalize(); if (n.z < 0) n.negate(); for (const w of [p, q, s]) { pos.push(w.x, w.y, w.z); nor.push(n.x, n.y, n.z); hh.push((w.y - Y0) / H, hash2(p.x, q.y)); } };
    for (let i = 0; i < N; i++) for (let j = 0; j < R; j++) { const p = V[i][j], q = V[i + 1][j], s = V[i][j + 1], t = V[i + 1][j + 1]; if ((i + j) % 2) { tri(p, q, s); tri(q, t, s); } else { tri(p, q, t); tri(p, t, s); } }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute("aH", new THREE.Float32BufferAttribute(hh, 2));
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, fog: false, uniforms: { ...FAR, uLit: { value: col(o.lit) }, uSh: { value: col(o.shade) }, uHz: { value: col(o.haze) }, uP: { value: new THREE.Vector4(o.snow, o.hz, o.foot, o.wood ?? 0) }, uFog: { value: 0 }, uVeil: { value: 0 }, uVc: { value: col("#ecd6f0") }, uFc: { value: new THREE.Color() } },
    vertexShader: `attribute vec2 aH; varying vec3 vN, vW; varying vec2 vH; varying float vM; void main(){ vN = normal; vH = aH; vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; vM = step( modelMatrix[1][1], 0.0 ); vW.y = ${LAKE_Y.toFixed(1)} + abs( w.y - ${LAKE_Y.toFixed(1)} ); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `varying vec3 vN, vW; varying vec2 vH; varying float vM; uniform vec3 uSun, uTint, uAir, uLit, uSh, uHz, uFc, uVc; uniform vec4 uP; uniform float uSide, uAirK, uFog, uVeil; ${NOISE}
      void main(){
        float D = -vW.z, s = 9.0 / D * 57.0; vec2 q = vec2( vW.x + vW.z * 0.4, vW.y ) * s * 0.02;
        vec3 key = normalize( vec3( uSide * 0.78, 0.5, 0.42 ) ); float d = dot( vN, key ), lit = smoothstep( 0.4, 0.47, d + 0.12 * ( n2( q * 3.0 ) - 0.5 ) );
        vec3 sh = uSh * ( 0.86 + 0.3 * vH.y + 0.22 * vN.y ), li = uLit * ( 0.84 + 0.22 * vH.y ) * ( 0.82 + 0.3 * smoothstep( 0.4, 0.95, d ) );
        float rock = n2( vec2( q.x * 3.0 + q.y * 1.2, q.y * 9.0 ) ); sh *= 0.93 + 0.14 * step( 0.55, rock ); li *= 0.95 + 0.1 * step( 0.5, rock );
        if ( uP.w > 0.0 ){ vec2 t = vec2( vW.x + vW.z * 0.3, vW.y * 1.7 + vW.z * 0.25 ) * s * 0.075, i = floor( t ), f = fract( t ) - 0.5; f -= ( vec2( h2( i + 1.3 ), h2( i + 8.1 ) ) - 0.5 ) * 0.4; float w = step( 0.52, n2( t * 0.16 + 4.0 ) ) * uP.w, c = ( 1.0 - smoothstep( 0.34, 0.42, length( f ) ) ) * w; sh = mix( sh, sh * vec3( 0.55, 0.72, 0.7 ), c ); li = mix( li, li * vec3( 0.5, 0.68, 0.5 ) * ( 1.0 + 0.7 * clamp( f.y * 2.0 + f.x * uSide, 0.0, 1.0 ) ), c ); }
        vec3 c = mix( sh, li, lit );
        float line = uP.x + 0.16 * ( n2( vec2( q.x * 4.0, q.y * 1.2 ) ) - 0.5 ) + 0.05 * ( n2( q * 9.0 ) - 0.5 ), sn = smoothstep( line - 0.012, line + 0.012, vH.x );
        c = mix( c, mix( vec3( 0.52, 0.5, 0.86 ) * ( 0.92 + 0.2 * vH.y ), vec3( 1.06, 0.9, 0.66 ), lit ), sn );
        float foot = exp( - max( 0.0, vW.y - ${LAKE_Y.toFixed(1)} ) / ( uP.z * D ) ), hz = uP.y + ( 1.0 - uP.y ) * 0.86 * foot; vec3 dir = normalize( vW - vec3( 0.0, ${EYE_Y.toFixed(1)}, 0.0 ) ); float air = pow( max( 0.0, dot( dir, uSun ) ), 60.0 );
        vec3 H = mix( uHz, uAir, 0.75 * air * uAirK ); c = mix( c, H, clamp( hz + 0.2 * air * uAirK * ( 0.4 + uP.y ), 0.0, 0.95 ) );
        if ( vM > 0.5 ){ vec3 av = mix( mix( uSh, uLit, 0.45 ), vec3( 0.95, 0.85, 0.85 ), smoothstep( line - 0.2, line + 0.2, vH.x ) ); c = mix( c, mix( av, uHz, 0.35 ), 0.78 ); }
        c = mix( c * uTint, uFc, uFog * ( 0.35 + 0.65 * foot ) );
        c = mix( c, uVc, uVeil * ( 0.9 + 0.1 * smoothstep( 0.55, 0.1, vH.x ) ) );   // (the thick fog: lit side, shade side and snow sink into ONE pale tone together, the foot first: never a lone blue splinter)
        gl_FragColor = vec4( c, 1.0 ); }`,
  });
  const m = noink(new THREE.Mesh(g, mat)); parent.add(m); const r = noink(new THREE.Mesh(g, mat)); r.scale.y = -1; r.position.y = 2 * LAKE_Y; parent.add(r); return mat;
};
function smooth01(x: number) { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); }

// ============================================================ the lake
/** the sheet over the mirrored world: clear + glassy far away, deep teal near; broad ripples, a glitter field under the sun, small sparkles */
export const lakeMesh = (parent: THREE.Object3D) => {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, uniforms: { ...FAR, uC0: { value: col("#0a7fa8") }, uC1: { value: col("#22cfcb") }, uC2: { value: col("#bff2dc") }, uGl: { value: 1 }, uFog: { value: 0 }, uFc: { value: new THREE.Color() } },
    vertexShader: "varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4( position, 1.0 ); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
    fragmentShader: `varying vec3 vW; uniform vec3 uSun, uTint, uAir, uC0, uC1, uC2, uFc; uniform float uT, uGl, uFog, uAirK; ${NOISE}
      void main(){ vec3 e = vW - cameraPosition; float D = length( e.xz ), az = atan( e.x, -e.z ), sa = atan( uSun.x, -uSun.z ), y = log( D ), near = 1.0 - smoothstep( 90.0, 420.0, D );
        vec3 c = mix( mix( uC1, uC2, smoothstep( 260.0, 620.0, D ) ), uC0, near * 0.75 ); float a = mix( 0.62, 0.92, near );
        float r = n2( vec2( az * 26.0 + 0.05 * uT, y * 17.0 - 0.12 * uT ) ), r2 = n2( vec2( az * 60.0 - 0.1 * uT, y * 44.0 + 0.2 * uT ) ); c = mix( c, uC2, 0.42 * smoothstep( 0.6, 0.72, r * 0.6 + r2 * 0.4 ) ); c = mix( c, uC0, 0.4 * smoothstep( 0.6, 0.7, 1.0 - r * 0.55 - r2 * 0.45 ) );
        float w = 0.07 + 0.09 * near, g = exp( - pow( ( az - sa ) / w, 2.0 ) ); float on = 0.0, sp = 0.0;
        for ( float k = 0.0; k < 2.0; k += 1.0 ){ vec2 p = vec2( az * ( 74.0 + 50.0 * k ), y * ( 46.0 + 31.0 * k ) ); p.x += 7.3 * h1( floor( p.y ) + k * 9.0 ); vec2 i = floor( p ), f = fract( p ) - 0.5; f -= ( vec2( h2( i + 11.0 ), h2( i + 23.0 ) ) - 0.5 ) * 0.5; float z = 0.12 + 0.2 * h2( i + 31.0 ), tw = 0.5 + 0.5 * sin( uT * ( 1.6 + 2.6 * h2( i + 5.0 ) ) + 40.0 * h2( i ) ), dab = 1.0 - smoothstep( z * 0.55, z, length( f * vec2( 0.8, 1.7 ) ) );
          on = max( on, step( 1.0 - 0.8 * g, h2( i + 2.2 ) ) * ( 0.25 + 0.75 * tw ) * dab ); sp = max( sp, step( 0.94, h2( i + 7.7 ) ) * smoothstep( 0.5, 1.0, tw ) * dab ); }
        c = mix( c, uAir * 1.05, 0.55 * g * uGl ); c *= uTint; a = max( a, 0.6 * g ); float gl = clamp( on * uGl + 0.8 * sp * ( 0.3 + 0.7 * uGl ), 0.0, 1.0 ); c = mix( c, vec3( 1.5, 1.3, 0.9 ), gl ); a = max( a, gl );
        gl_FragColor = vec4( mix( c, uFc, uFog ), max( a, uFog ) ); }` });
  const m = noink(new THREE.Mesh(new THREE.PlaneGeometry(2600, 1100), mat), 0.2); m.rotation.x = -Math.PI / 2; m.position.set(0, LAKE_Y, -560); parent.add(m); return mat;
};

// ============================================================ billows
/** a bank of piled round billows standing at distance D: top / amp / slope / s (lobe size) in degrees; four rows, each lit on its rim, violet below */
export class Billow {
  mesh: THREE.Mesh; u: Record<string, { value: unknown }>;
  constructor(parent: THREE.Object3D, private D: number, seed: number, order: number, soft = 0.12) {
    this.u = { ...FAR, uTint: { value: new THREE.Color(1, 1, 1) }, uTop: { value: 0 }, uAmp: { value: 1 }, uSl: { value: 0 }, uS: { value: 4 }, uSh: { value: 0 }, uA: { value: 1 }, uSeed: { value: seed }, uSoft: { value: soft }, uFade: { value: new THREE.Vector2(6, 16) }, uGap: { value: 0.75 }, uR: { value: new THREE.Color() }, uM: { value: new THREE.Color() }, uL: { value: new THREE.Color() }, uD: { value: D } };
    const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, uniforms: this.u as THREE.ShaderMaterialParameters["uniforms"], vertexShader: `varying vec2 vQ; uniform float uD; void main(){ vQ = vec2( position.x, position.y - ${EYE_Y.toFixed(1)} ) / uD * 57.3; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }`,
      fragmentShader: `varying vec2 vQ; uniform float uTop, uAmp, uSl, uS, uSh, uA, uSeed, uSoft, uGap; uniform vec2 uFade; uniform vec3 uR, uM, uL, uSun, uTint, uAir; uniform float uAirK; ${NOISE}
        void main(){ float a = 0.0; vec3 c = uM; vec2 q = vQ; vec2 sun = vec2( uSun.x / -uSun.z, uSun.y / -uSun.z ) * 57.3; float prox = exp( - dot( q - sun, q - sun ) / 260.0 ), top0 = uTop + uSl * q.x; vec2 L = normalize( vec2( clamp( ( sun.x - q.x ) * 0.12, -0.9, 0.9 ), 1.0 ) );
          for ( float k = 0.0; k < 5.0; k += 1.0 ){ float odd = mod( k, 2.0 ), s = uS * ( odd > 0.5 ? 0.66 : 1.12 ) * ( 1.0 + 0.1 * k ), sh = uSh * ( 1.0 + 0.2 * k ) + k * 13.7, x = q.x + sh, i = floor( x / s ), cov = 0.0, hi = 0.0, ed = 0.0;
            for ( float j = -1.0; j <= 1.0; j += 1.0 ){ float n = i + j, cx = ( n + 0.5 + 0.44 * ( h1( n + uSeed + k * 17.0 ) - 0.5 ) ) * s, r = s * ( 0.58 + 0.3 * h1( n * 1.7 + uSeed + k * 5.0 ) ), wx = cx - sh, cy = uTop + uSl * wx - k * uGap * uS * 0.72 + uAmp * ( sin( cx * 0.21 + uSeed ) + 0.7 * sin( cx * 0.47 + uSeed * 2.1 + k ) ) + s * 0.55 * ( h1( n * 2.3 + uSeed + k ) - 0.6 );
              vec2 p = vec2( x - cx, q.y - cy ) / r; float R = length( p ), co = smoothstep( 1.0 + uSoft, 1.0 - uSoft, R ); float below = smoothstep( 0.0, -0.4, p.y ) * smoothstep( 1.25, 0.8, abs( p.x ) ); cov = max( cov, max( co, below ) ); hi = max( hi, co * clamp( 1.0 - length( p - 0.42 * L ) / 1.05, 0.0, 1.0 ) ); ed = max( ed, co * smoothstep( 0.62, 1.0, R ) * clamp( dot( p, L ), 0.0, 1.0 ) ); }
            float t = clamp( ( uTop + uSl * q.x - k * uGap * uS * 0.72 - q.y ) / ( uS * 1.6 ), 0.0, 1.0 ); vec3 rim = mix( uR, uAir * 1.12, 0.65 * prox * uAirK ), z = mix( uM, uL, t * ( 0.9 - 0.4 * prox ) ); z = mix( z, rim, clamp( smoothstep( 0.05, 0.75, hi ) * 0.8 + 0.28 * ed, 0.0, 1.0 ) ); z = mix( z, mix( uM, uL, 0.5 ), 0.06 * k ); c = mix( c, z, cov ); a = max( a, cov ); }
          a *= uA * ( 1.0 - smoothstep( uFade.x, uFade.y, top0 - q.y ) ); if ( a < 0.004 ) discard; gl_FragColor = vec4( c * uTint, a ); }` });
    const W = D * 1.3, m = (this.mesh = noink(new THREE.Mesh(new THREE.PlaneGeometry(2 * W, D * 1.1), mat), order)); m.geometry.translate(0, D * 0.33, 0); m.position.set(0, 0, -D); parent.add(m); void this.D;
  }
  set(top: number, amp: number, s: number, shift: number, a: number, R: THREE.Color, M: THREE.Color, L: THREE.Color, o: { slope?: number; fade?: [number, number]; gap?: number } = {}) {
    const u = this.u, S = (k: string, v: number) => { u[k].value = v; }; this.mesh.visible = a > 0.005; S("uTop", top); S("uAmp", amp); S("uS", s); S("uSh", shift); S("uA", a); S("uSl", o.slope ?? 0); S("uGap", o.gap ?? 0.75); (u.uFade.value as THREE.Vector2).set(...(o.fade ?? [6, 16])); (u.uTint.value as THREE.Color).copy(FAR.uTint.value).lerp(ONE, 0.55); (u.uR.value as THREE.Color).copy(R); (u.uM.value as THREE.Color).copy(M); (u.uL.value as THREE.Color).copy(L);
  }
}

// ============================================================ the sky's glow + high painted wisps (a clear dome over the lead's gradient)
export const skyGlow = (parent: THREE.Object3D) => {
  const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, fog: false, side: THREE.BackSide, uniforms: { ...FAR, uK: { value: 1 }, uW: { value: 1 }, uWc: { value: col("#ffe0cc") } }, vertexShader: "varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }",
    fragmentShader: `varying vec3 vP; uniform vec3 uSun, uAir, uTint, uWc; uniform float uK, uW, uT; ${NOISE}
      void main(){ vec3 d = normalize( vP ); float c = max( 0.0, dot( d, uSun ) ), g = 0.6 * pow( c, 260.0 ) + 0.36 * pow( c, 44.0 ) + 0.16 * pow( c, 9.0 );
        vec2 q = vec2( atan( d.x, -d.z ), asin( d.y ) ) * 57.3; float m = 0.55 * n2( vec2( q.x * 0.09 + 0.02 * uT + q.y * 0.05, q.y * 0.34 ) ) + 0.3 * n2( vec2( q.x * 0.22 + 0.03 * uT + 7.0, q.y * 0.8 ) ) + 0.15 * n2( q * vec2( 0.6, 1.9 ) ), w = smoothstep( 0.5, 0.74, m ) * smoothstep( 5.0, 14.0, q.y ) * uW;
        vec3 col = mix( uWc * uTint, uAir * 1.15, clamp( g * 1.4, 0.0, 1.0 ) ); float a = clamp( g * uK + w * 0.55, 0.0, 0.95 ); col = mix( col, vec3( 1.25, 1.12, 0.8 ), pow( c, 420.0 ) * uK ); gl_FragColor = vec4( col, a ); }` });
  const m = noink(new THREE.Mesh(new THREE.SphereGeometry(1050, 48, 24), mat), -0.9); parent.add(m); return { m, mat };
};
