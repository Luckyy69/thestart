// OWNER: lead (sets). SOLID LINES: long thin edges whose depth step is too small for the ink pass (it would break them into dots) are taken OUT of it (NOINK) and carry their own dark contour: one continuous line at every size.
import * as THREE from "three";
import { Bat, TRS } from "./cb_bat";
import { cleanMat } from "./cb_mat";
import { NOINK } from "../bridge/ink";
export const LINE = new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false });
/** the back side of a slightly larger copy = the contour of a free-standing thing */
export const HULL = new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false, side: THREE.BackSide });
/** a flat rounded card */
export const card = (w: number, h: number, r0: number) => { const r = Math.min(r0, w * 0.49, h * 0.49), s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return new THREE.ShapeGeometry(s, 5); };
/** a LONG bar along x, cut into short pieces: ten-metre triangles let the rasteriser leave hairline gaps in single frames */
export const longBar = (w: number, h: number, d: number, r: number) => { const s = card(d, h, r).parameters.shapes as THREE.Shape, g = new THREE.ExtrudeGeometry(s, { depth: w, steps: Math.max(1, Math.round(w / 0.4)), bevelEnabled: false, curveSegments: 4 }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2); return g; };
/** a box with its own contour (t = its width, m); nb is built on the NOINK layer */
export const lined = (nb: Bat, w: number, h: number, d: number, r: number, x: number, y: number, z: number, c: string, t = 0.011, m: THREE.Material = cleanMat(), rz = 0, front = 0.004) => { if (w > 2.5) { nb.add(longBar(w, h, d, r), m, TRS(x, y, z, 0, 0, rz), c); for (const s of [-1, 1]) nb.add(new THREE.PlaneGeometry(w, t * 1.6, Math.round(w / 0.4), 1), LINE, TRS(x, y + s * (h / 2 + t * 0.2), z + d / 2 - Math.max(front, r * 0.6), 0, 0, rz)); return; }
  nb.rbox(m, w, h, d, r, TRS(x, y, z, 0, 0, rz), c, 4); nb.add(card(w + 2 * t, h + 2 * t, r + t * 0.7), LINE, TRS(x, y, z + d / 2 - Math.max(front, r * 0.6), 0, 0, rz)); };
/** A CONTOUR FOR EVERY BLOCK: the back faces of every part, pushed out by a few pixels ON THE SCREEN (the same width as the ink pass at that distance). Each block of a batch keeps its own closed line, also where it lies in front of the next one;
 *  no depth step is measured, so nothing can break into dots. The things themselves leave the ink pass (NOINK). pull = metres the line is lifted towards the lens. */
const PXL = new Map<string, THREE.ShaderMaterial>();
const pxMat = (pull: number, k: number) => { const key = `${pull}|${k}`; let m = PXL.get(key); if (!m) { m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { pull: { value: pull }, k: { value: k } }, vertexShader: `attribute vec3 hn; uniform float pull; uniform float k;
  void main() { vec4 v = modelViewMatrix * vec4( position, 1.0 ); vec3 n = normalize( normalMatrix * hn ); float d = max( 0.05, -v.z ); vec2 e = ( n.xy + v.xy / d * n.z ) * vec2( projectionMatrix[0][0] * 1080.0, projectionMatrix[1][1] * 1920.0 ); float l = length( e );
    vec4 c = projectionMatrix * v; float w = k * mix( 5.0, 2.5, clamp( log( d / 6.0 ) / log( 105.0 / 6.0 ), 0.0, 1.0 ) ); if ( l > 1e-5 ) c.xy += e / l * w * 2.0 / vec2( 1080.0, 1920.0 ) * c.w;
    float z1 = -max( 0.05, d - pull ); c.z = ( projectionMatrix[2][2] * z1 + projectionMatrix[3][2] ) / -z1 * c.w; gl_Position = c; }`, fragmentShader: `void main() { gl_FragColor = vec4( 0.0016, 0.0012, 0.0026, 1.0 ); }` }); PXL.set(key, m); } return m; };
export const outline = (ms: THREE.Mesh[], pull = 0, k = 1, flatFront = false) => { for (const m of ms) {
  const g = m.geometry, p = g.getAttribute("position"), n = g.getAttribute("normal"), S = new Map<string, [number, number, number]>(), key = (i: number) => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`, hn = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const q = key(i), s = S.get(q) ?? [0, 0, 0]; s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i); S.set(q, s); }
  for (let i = 0; i < p.count; i++) { const s = S.get(key(i))!, l = Math.hypot(...s) || 1; hn[3 * i] = s[0] / l; hn[3 * i + 1] = s[1] / l; hn[3 * i + 2] = s[2] / l; }
  g.setAttribute("hn", new THREE.BufferAttribute(hn, 3)); m.layers.set(NOINK); let hg = g; if (flatFront) { // a wide flat front with a hole has needle-thin triangles: they turn over when pushed out, so the front never belongs to the contour
    hg = g.clone(); const ix = g.index, N = ix ? ix.count : p.count, at = (i: number) => (ix ? ix.getX(i) : i), keep: number[] = []; for (let i = 0; i < N; i += 3) { const t = [at(i), at(i + 1), at(i + 2)]; if (n.getZ(t[0]) + n.getZ(t[1]) + n.getZ(t[2]) > 0.75) continue; /* the front with its rounded rim */ /* a triangle that turns over when its corners are pushed out would leave a little speck */ const ar = (k: number) => { const X = t.map((v) => p.getX(v) + hn[3 * v] * k), Y = t.map((v) => p.getY(v) + hn[3 * v + 1] * k); return (X[1] - X[0]) * (Y[2] - Y[0]) - (Y[1] - Y[0]) * (X[2] - X[0]); }, a0 = ar(0); if (Math.abs(a0) > 1e-12 && [0.004, 0.008, 0.014].some((k) => ar(k) * a0 <= 0)) continue; keep.push(...t); } hg.setIndex(keep); }
  const h = new THREE.Mesh(hg, pxMat(pull, k)); h.frustumCulled = false; h.matrixAutoUpdate = false; h.layers.set(NOINK); m.add(h);
} };
