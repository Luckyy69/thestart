// OWNER: lead (sets). Shared by the study and the library: the patterned cloth + the long block desk (one clean edge hides the bodies, no legs).
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { hm } from "./sets_mat";
import { landMat } from "./sets_ground";
import { mixH } from "./sets_kekit";
import { canvasTex } from "./props_kit";
/** THE CLOTH of the table's front: a small quiet pattern on a deep ground (the captions stand on it) */
export const clothTex = (key: string, ground: string, a: string, b: string) => canvasTex("keCloth" + key, 512, 512, (g) => {
  g.fillStyle = ground; g.fillRect(0, 0, 512, 512); const n = 4, s = 512 / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = (i + 0.5) * s, y = (j + 0.5) * s; g.save(); g.translate(x, y); if ((i + j) % 2) { g.fillStyle = a; for (let k = 0; k < 4; k++) { g.save(); g.rotate((k * Math.PI) / 2); g.beginPath(); g.moveTo(0, -4); g.lineTo(13, -17); g.lineTo(0, -34); g.lineTo(-13, -17); g.closePath(); g.fill(); g.restore(); } } else { g.strokeStyle = b; g.lineWidth = 6; g.lineJoin = "round"; g.strokeRect(-20, -20, 40, 40); g.fillStyle = b; g.fillRect(-6, -6, 12, 12); } g.restore(); }
}, true);
type TB = { x0: number; x1: number; z0: number; z1: number; top: number };
/** a long block table: a thick plank top, a runner, a cloth that hangs down to the floor on the lens side (no legs) */
export const table = (parent: THREE.Object3D, B: TB, cloth: THREE.Texture, wood: [string, string], hem: string, planks = 3) => {
  const b = new Bat(), L = landMat(), W = B.x1 - B.x0, cx = (B.x0 + B.x1) / 2, dz = (B.z1 - B.z0) / planks, cb = new Bat(), t = cloth.clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.needsUpdate = true; const cm = hm("keClothM" + cloth.uuid, { map: t });
  for (let i = 0; i < planks; i++) b.rbox(L, W, 0.06, dz - 0.008, 0.018, TRS(cx, B.top - 0.03, B.z0 + dz * (i + 0.5)), mixH(wood[0], wood[1], (i * 0.618) % 1), 3);
  b.box(L, B.x0 + 0.03, 0, B.z0 + 0.03, B.x1 - 0.03, B.top - 0.06, B.z1 - 0.03, mixH(wood[0], "#3a2050", 0.45)); b.box(L, B.x0 - 0.006, B.top - 0.118, B.z1 - 0.004, B.x1 + 0.006, B.top - 0.094, B.z1 + 0.018, hem);
  // the cloth: a front with soft folds (uv in metres)
  const g = new THREE.PlaneGeometry(W, B.top - 0.06, Math.round(W * 26), 1), p = g.getAttribute("position"), uv = g.getAttribute("uv"); for (let i = 0; i < p.count; i++) { const x = p.getX(i) + cx, y = p.getY(i) + (B.top - 0.06) / 2, k = 1 - y / (B.top - 0.06); p.setXYZ(i, x, y, B.z1 + 0.004 + k * (0.022 + 0.016 * Math.sin(x * 11 + 0.8 * Math.sin(x * 3)))); uv.setXY(i, x / 0.42, y / 0.42); } g.computeVertexNormals(); cb.add(g, cm);
  b.build(parent, true); cb.build(parent, true);
};
