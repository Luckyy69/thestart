// OWNER: agent b (interior / props). "Bones" geometry kit: THE BONE BRICK (ONE design for the living brick, the site's old + new bricks and
// the pallet stack: a chunky rounded block (an extruded rounded rectangle with soft bevels) + round honey PORES on its front + top; the OLD
// bricks are the same shape, dull grey with tiny speckles; a "bitten" variant has a cute two-scallop cartoon BITE out of its top edge), THE
// DEAD ROCK (a lumpy cartoon rock), and small placement helpers. Pure geometry (vertex-coloured, merged), deterministic (seeded).
import * as THREE from "three";
import { BN_PAL } from "./story";
import { merge, tint } from "./body_kit";
import { sph } from "./body_mat";

/** the dead rock's warm dull grey (BN_PAL.rock reads violet in the blue golden-hour shade) */
const ROCK_COL = "#a39d94", ROCK_DK = "#6e6862";
const hs = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

/** the front outline of a brick (w x h, corner radius r), centred; bite = a two-scallop bite out of the top edge (right of centre) */
const brickShape = (w: number, h: number, r: number, bite: boolean) => {
  const s = new THREE.Shape(), x0 = -w / 2, x1 = w / 2, y0 = -h / 2, y1 = h / 2;
  s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1);
  if (bite) {
    const br = h * 0.44, bx = w * 0.12;
    s.lineTo(bx + br * 1.95, y1);
    s.absarc(bx + br * 0.95, y1, br, 0, Math.PI * 0.94, true);
    s.absarc(bx - br * 0.95, y1, br, Math.PI * 0.06, Math.PI, true);
  }
  s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0);
  return s;
};
const SHAPES = new Map<string, THREE.BufferGeometry>();
/** the bare brick body (w x h x d, centred, front = +z), cached per size + bite */
export const brickBodyGeo = (w: number, h: number, d: number, bite = false) => {
  const key = `${w.toFixed(3)}_${h.toFixed(3)}_${d.toFixed(3)}_${bite}`;
  let g = SHAPES.get(key);
  if (!g) {
    const bv = Math.min(w, h) * 0.13;
    g = new THREE.ExtrudeGeometry(brickShape(w - 2 * bv, h - 2 * bv, Math.min(w, h) * 0.16, bite), {
      depth: d - 2 * bv, bevelEnabled: true, bevelThickness: bv, bevelSize: bv, bevelSegments: 3, curveSegments: 10,
    });
    g.translate(0, 0, -(d - 2 * bv) / 2);
    g.computeVertexNormals();
    SHAPES.set(key, g);
  }
  return g.clone();
};
export type BrickKind = "new" | "old";
/** a full BONE BRICK (vertex-coloured: body + round pores on the front + the top; old bricks: grey + speckles), centred, front = +z.
 *  seed varies the pore layout; bite = the bitten variant (no pores in the bite). */
export const brickGeo = (w: number, h: number, d: number, kind: BrickKind, seed: number, bite = false, pores?: [number, number, number][]) => {
  const body = tint(brickBodyGeo(w, h, d, bite), kind === "new" ? BN_PAL.brickNew : BN_PAL.brickOld);
  const parts: THREE.BufferGeometry[] = [body];
  const pore = kind === "new" ? BN_PAL.pore : "#6e6a66";
  // front pores: 3-4 round honey pores in a loose honeycomb row
  const n = pores ? 0 : 3 + Math.floor(hs(seed, 1) * 2);
  if (pores) for (const [x, y, r] of pores) parts.push(tint(sph(r, x, y, d / 2 - r * 0.2, 1, 1, 0.42, 14), pore));
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n - 0.5 + (hs(seed, i + 3) - 0.5) * 0.1, v = (i % 2 ? 0.2 : -0.18) + (hs(seed, i + 7) - 0.5) * 0.12;
    const x = u * w * 0.78, y = v * h * 0.9, r = Math.min(w, h) * (0.11 + 0.06 * hs(seed, i + 11));
    if (bite && x > -w * 0.2 && y > -h * 0.1) continue;
    parts.push(tint(sph(r, x, y, d / 2 - r * 0.2, 1, 1, 0.42, 14), pore));
  }
  // top pores (seen from above on the top course)
  if (!bite) for (let i = 0; i < 2; i++) {
    const x = (i ? 0.22 : -0.2) * w + (hs(seed, i + 21) - 0.5) * w * 0.1, z = (hs(seed, i + 25) - 0.5) * d * 0.4, r = Math.min(w, h) * 0.12;
    parts.push(tint(sph(r, x, h / 2 - r * 0.2, z, 1, 0.42, 1, 14), pore));
  }
  // old: tiny dark speckles (dull, never cracks)
  if (kind === "old") for (let i = 0; i < 5; i++) {
    const x = (hs(seed, i + 31) - 0.5) * w * 0.8, y = (hs(seed, i + 41) - 0.5) * h * 0.7, r = Math.min(w, h) * 0.035;
    if (bite && x > -w * 0.2 && y > -h * 0.1) continue;
    parts.push(tint(sph(r, x, y, d / 2 - r * 0.1, 1, 1, 0.4, 8), BN_PAL.brickOldDk));
  }
  return merge(parts, true);
};
/** THE DEAD ROCK: a lumpy grey cartoon rock (radius r, flattened), centred on its bottom at the origin, + a few darker speckles */
export const rockGeo = (r: number) => {
  const g = new THREE.IcosahedronGeometry(r, 3), p = g.getAttribute("position"), v = new THREE.Vector3();
  const surf = (n: THREE.Vector3, out: THREE.Vector3) => {
    const k = 1 + 0.09 * Math.sin(n.x * 4.1 + 1.3) * Math.cos(n.y * 3.3 + 0.4) + 0.07 * Math.sin(n.z * 5.2 + n.x * 2.1) + 0.04 * Math.cos(n.y * 7.1 + n.z * 3.0);
    out.copy(n).multiplyScalar(r * k); out.y *= 0.78; out.x *= 1.08; return out;
  };
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); surf(v.clone().normalize(), v); p.setXYZ(i, v.x, v.y, v.z); }
  g.computeVertexNormals();
  let ymin = Infinity; for (let i = 0; i < p.count; i++) ymin = Math.min(ymin, p.getY(i));
  const off = -ymin - r * 0.04;
  g.translate(0, off, 0);
  const parts: THREE.BufferGeometry[] = [tint(g, ROCK_COL)];
  const sp: [number, number, number][] = [[-0.4, 0.3, 0.86], [0.32, 0.45, 0.84], [0.05, -0.05, 1], [0.6, 0.0, 0.8], [-0.62, -0.2, 0.76], [-0.1, 0.6, 0.78]];
  for (const [x, y, z] of sp) { surf(new THREE.Vector3(x, y, z).normalize(), v); v.multiplyScalar(0.985); parts.push(tint(sph(r * 0.075, v.x, v.y + off, v.z, 1, 0.8, 0.5, 8), ROCK_DK)); }
  return merge(parts, true);
};
