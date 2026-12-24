// OWNER: lead (sets). SOLID LINES: long thin edges whose depth step is too small for the ink pass (it would break them into dots) are taken OUT of it (NOINK) and carry their own dark contour: one continuous line at every size.
import * as THREE from "three";
import { Bat, TRS } from "./wf_bat";
import { cleanMat } from "./wf_mat";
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
/** far lines melt into the haze: its colour, from .. to (m) */
export const INKFOG = { c: { value: new THREE.Color("#fff") }, r: { value: new THREE.Vector2(1e4, 2e4) } };
const PXL = new Map<string, THREE.ShaderMaterial>();
const pxMat = (pull: number, k: number) => { const key = `${pull}|${k}`; let m = PXL.get(key); if (!m) { m = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { pull: { value: pull }, k: { value: k }, fc: INKFOG.c, fr: INKFOG.r }, vertexShader: `attribute vec3 hn; uniform float pull; uniform float k; varying float vD;
  void main() { vec4 v = modelViewMatrix * vec4( position, 1.0 ); vec3 n = normalize( normalMatrix * hn ); float d = max( 0.05, -v.z ); vD = d; vec2 e = ( n.xy + v.xy / d * n.z ) * vec2( projectionMatrix[0][0] * 1080.0, projectionMatrix[1][1] * 1920.0 ); float l = length( e );
    vec4 c = projectionMatrix * v; float w = k * mix( 5.0, 2.5, clamp( log( d / 6.0 ) / log( 105.0 / 6.0 ), 0.0, 1.0 ) ); if ( l > 1e-5 ) c.xy += e / l * w * 2.0 / vec2( 1080.0, 1920.0 ) * c.w;
    float z1 = -max( 0.05, d - pull ); c.z = ( projectionMatrix[2][2] * z1 + projectionMatrix[3][2] ) / -z1 * c.w; gl_Position = c; }`, fragmentShader: `uniform vec3 fc; uniform vec2 fr; varying float vD; void main() { gl_FragColor = vec4( mix( vec3( 0.0016, 0.0012, 0.0026 ), fc, smoothstep( fr.x, fr.y, vD ) ), 1.0 ); }` }); PXL.set(key, m); } return m; };
/** a copy without the flat faces that look along d: a pierced plate is cut into long slivers there, and a sliver whose corners are pushed apart turns over and would show as a stray hairline */
const noFace = (g: THREE.BufferGeometry, d: [number, number, number]) => { const q = g.index ? g.toNonIndexed() : g, P = q.getAttribute("position"), N = q.getAttribute("normal"), H = q.getAttribute("hn"), o: Record<string, number[]> = { position: [], normal: [], hn: [] }; for (let i = 0; i < P.count; i += 3) { if ([0, 1, 2].every((j) => N.getX(i + j) * d[0] + N.getY(i + j) * d[1] + N.getZ(i + j) * d[2] > 0.985)) continue; for (let j = 0; j < 3; j++) for (const [k, A] of [["position", P], ["normal", N], ["hn", H]] as [string, THREE.BufferAttribute][]) o[k].push(A.getX(i + j), A.getY(i + j), A.getZ(i + j)); } const r = new THREE.BufferGeometry(); for (const k of Object.keys(o)) r.setAttribute(k, new THREE.Float32BufferAttribute(o[k], 3)); return r; };
/** skip = leave the flat faces that look this way out of the contour */
export const outline = (ms: THREE.Mesh[], pull = 0, k = 1, skip?: [number, number, number]) => { for (const m of ms) {
  const g = m.geometry, p = g.getAttribute("position"), n = g.getAttribute("normal"), S = new Map<string, [number, number, number]>(), key = (i: number) => `${Math.round(p.getX(i) * 2e3)},${Math.round(p.getY(i) * 2e3)},${Math.round(p.getZ(i) * 2e3)}`, hn = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const q = key(i), s = S.get(q) ?? [0, 0, 0]; s[0] += n.getX(i); s[1] += n.getY(i); s[2] += n.getZ(i); S.set(q, s); }
  for (let i = 0; i < p.count; i++) { const s = S.get(key(i))!, l = Math.hypot(...s) || 1; hn[3 * i] = s[0] / l; hn[3 * i + 1] = s[1] / l; hn[3 * i + 2] = s[2] / l; }
  g.setAttribute("hn", new THREE.BufferAttribute(hn, 3)); m.layers.set(NOINK); const h = new THREE.Mesh(skip ? noFace(g, skip) : g, pxMat(pull, k)); h.frustumCulled = false; h.matrixAutoUpdate = false; h.layers.set(NOINK); m.add(h);
} };
