// OWNER: agent a (sets). LEAD PLACEHOLDER helpers for the skeleton (grey boxes + labels). Replace freely (body / props placeholders use them
// too: each builder keeps a local copy if it removes its dependency on this file).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";

export const phMat = (c: string, o: THREE.MeshLambertMaterialParameters = {}) => twoTone(new THREE.MeshLambertMaterial({ color: c, ...o }));
export const phBox = (g: THREE.Object3D, c: string, cx: number, cy: number, cz: number, w: number, h: number, d: number) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), phMat(c)); m.position.set(cx, cy, cz); m.castShadow = m.receiveShadow = true; g.add(m); return m;
};
export const phLabel = (g: THREE.Object3D, key: string, text: string, cx: number, cy: number, cz: number, w: number, h = w / 3.2, bg = "#f4ecd8", fg = "#241726") => {
  const tex = ctex(`fgph_${key}`, 512, 160, (c) => {
    c.fillStyle = bg; c.fillRect(0, 0, 512, 160); c.strokeStyle = "#241726"; c.lineWidth = 10; c.strokeRect(5, 5, 502, 150);
    c.fillStyle = fg; c.font = `bold ${Math.round(Math.min(58, 820 / Math.max(4, text.length)))}px sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 256, 84);
  });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), phMat("#ffffff", { map: tex })); m.position.set(cx, cy, cz); g.add(m); return m;
};
