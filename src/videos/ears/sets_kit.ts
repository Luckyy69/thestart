// OWNER: agent a (sets). Tiny shared helpers for the place shells (on top of body_dm_kit's mk / colMat / hotMat): a wall slab with
// rectangular HOLES (windows / the mirror opening), a box at a floor point, a ctex-painted sky / gradient card. Extend freely (prefix new
// set files sets_ea*).
import * as THREE from "three";
import { colMat, mk } from "./body_dm_kit";

/** a flat wall in the XY plane (normal +z) from (x0, y0) to (x1, y1) with rectangular holes [cx, cy, w, h] */
export const holedWall = (x0: number, y0: number, x1: number, y1: number, holes: [number, number, number, number][]) => {
  const s = new THREE.Shape();
  s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.lineTo(x0, y0);
  for (const [cx, cy, w, h] of holes) {
    const p = new THREE.Path();
    p.moveTo(cx - w / 2, cy - h / 2); p.lineTo(cx - w / 2, cy + h / 2); p.lineTo(cx + w / 2, cy + h / 2); p.lineTo(cx + w / 2, cy - h / 2); p.lineTo(cx - w / 2, cy - h / 2);
    s.holes.push(p);
  }
  return new THREE.ShapeGeometry(s);
};
/** a box w x h x d standing on (x, y, z) (y = its bottom) */
export const boxAt = (parent: THREE.Object3D, hex: string, x: number, y: number, z: number, w: number, h: number, d: number, shadow = true) => {
  const m = mk(new THREE.BoxGeometry(w, h, d), colMat(hex), shadow);
  m.position.set(x, y + h / 2, z); parent.add(m); return m;
};
/** a frame (4 bars) round a rectangle [cx, cy, w, h] at depth z, bar width b, depth d */
export const frameAt = (parent: THREE.Object3D, hex: string, cx: number, cy: number, z: number, w: number, h: number, b = 0.06, d = 0.05) => {
  boxAt(parent, hex, cx, cy + h / 2, z, w + 2 * b, b, d, false);
  boxAt(parent, hex, cx, cy - h / 2 - b, z, w + 2 * b, b, d, false);
  boxAt(parent, hex, cx - w / 2 - b / 2, cy - h / 2, z, b, h, d, false);
  boxAt(parent, hex, cx + w / 2 + b / 2, cy - h / 2, z, b, h, d, false);
};
