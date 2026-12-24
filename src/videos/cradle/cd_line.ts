// OWNER: lead (sets). SOLID LINES: long thin edges whose depth step is too small for the ink pass (it would break them into dots) are taken OUT of it (NOINK) and carry their own dark contour: one continuous line at every size.
import * as THREE from "three";
import { Bat, TRS } from "./cd_bat";
import { cleanMat } from "./cd_mat";
export const LINE = new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false });
/** the back side of a slightly larger copy = the contour of a free-standing thing */
export const HULL = new THREE.MeshBasicMaterial({ color: "#0c0714", fog: false, side: THREE.BackSide });
/** a flat rounded card */
const card = (w: number, h: number, r0: number) => { const r = Math.min(r0, w * 0.49, h * 0.49), s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.quadraticCurveTo(x, -y, x, -y + r); s.lineTo(x, y - r); s.quadraticCurveTo(x, y, x - r, y); s.lineTo(-x + r, y); s.quadraticCurveTo(-x, y, -x, y - r); s.lineTo(-x, -y + r); s.quadraticCurveTo(-x, -y, -x + r, -y); return new THREE.ShapeGeometry(s, 5); };
/** a LONG bar along x, cut into short pieces: ten-metre triangles let the rasteriser leave hairline gaps in single frames */
export const longBar = (w: number, h: number, d: number, r: number) => { const s = card(d, h, r).parameters.shapes as THREE.Shape, g = new THREE.ExtrudeGeometry(s, { depth: w, steps: Math.max(1, Math.round(w / 0.4)), bevelEnabled: false, curveSegments: 4 }); g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2); return g; };
/** a box with its own contour (t = its width, m); nb is built on the NOINK layer */
export const lined = (nb: Bat, w: number, h: number, d: number, r: number, x: number, y: number, z: number, c: string, t = 0.011, m: THREE.Material = cleanMat(), rz = 0, front = 0.004) => { if (w > 2.5) { nb.add(longBar(w, h, d, r), m, TRS(x, y, z, 0, 0, rz), c); for (const s of [-1, 1]) nb.add(new THREE.PlaneGeometry(w, t * 1.6, Math.round(w / 0.4), 1), LINE, TRS(x, y + s * (h / 2 + t * 0.2), z + d / 2 - Math.max(front, r * 0.6), 0, 0, rz)); return; }
  nb.rbox(m, w, h, d, r, TRS(x, y, z, 0, 0, rz), c, 4); nb.add(card(w + 2 * t, h + 2 * t, r + t * 0.7), LINE, TRS(x, y, z + d / 2 - Math.max(front, r * 0.6), 0, 0, rz)); };
