// OWNER: agent b (props). THE PHOTO PRINT (story printAt) and its look, shared with portrait P: warm paper with a broad lower margin, slightly CURVED (the middle comes forward), a glossy
// streak across paper + picture, a thin soft shadow behind, a pastel star back. In the air (102-114) it banks like a falling leaf, so it slips BETWEEN BEAN and the raccoon.
import * as THREE from "three";
import { canvasTex, merge, tint, pmat, mesh, sm } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { PicTex } from "./props_pic";
import { PRINT, BEAT, EG_PAL as P, printAt, picAt, shotAt, STAND_PIER, PIER, BOOTH, SLOT, LIE, STAND2, camAt, clamp01 } from "./story";
/** a curved round-cornered sheet facing +z (or -z: back), its uv = 0..1 over w x h */
export const sheet = (w: number, h: number, r: number, bend: number, z = 0, back = false, cy = 0, H = h) => {
  const ys: number[] = []; for (let i = 0; i <= 6; i++) ys.push(-h / 2 + r * (1 - Math.cos((i / 6) * Math.PI * 0.5))); for (let i = 1; i < 14; i++) ys.push(-h / 2 + r + ((h - 2 * r) * i) / 14); for (let i = 6; i >= 0; i--) ys.push(h / 2 - r * (1 - Math.cos((i / 6) * Math.PI * 0.5)));
  const p: number[] = [], u: number[] = [], ix: number[] = []; ys.forEach((y, j) => { const d = Math.max(0, Math.abs(y) - (h / 2 - r)), hw = w / 2 - r + Math.sqrt(Math.max(0, r * r - d * d)), v = (y + cy) / (H / 2); for (const x of [-hw, hw]) { p.push(x, y + cy, z - bend * v * v); u.push(back ? 0.5 - x / w : x / w + 0.5, y / h + 0.5); } if (j) { const a = 2 * j - 2; ix.push(...(back ? [a, a + 2, a + 1, a + 1, a + 2, a + 3] : [a, a + 1, a + 2, a + 1, a + 3, a + 2])); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(u, 2)); g.setIndex(ix); g.computeVertexNormals(); return g;
};
/** the paper: front, back and its round edge */
const paperGeo = (w: number, h: number, r: number, d: number, bend: number) => {
  const F = sheet(w, h, r, bend, d / 2), B = sheet(w, h, r, bend, -d / 2, true), n = F.getAttribute("position").count / 2, at = (g: THREE.BufferGeometry, i: number) => new THREE.Vector3().fromBufferAttribute(g.getAttribute("position"), i), loop = [...Array.from({ length: n }, (_, i) => 2 * i + 1), ...Array.from({ length: n }, (_, i) => 2 * (n - 1 - i))], p: number[] = [], ix: number[] = [];
  loop.forEach((i) => { const a = at(F, i), b = at(B, i); p.push(a.x, a.y, a.z, b.x, b.y, b.z); }); for (let i = 0; i < loop.length; i++) { const a = 2 * i, b = 2 * ((i + 1) % loop.length); ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const S = new THREE.BufferGeometry(); S.setAttribute("position", new THREE.Float32BufferAttribute(p, 3)); S.setIndex(ix); S.computeVertexNormals(); return merge([tint(F, P.paper), tint(B, P.paper), tint(S, "#e8cfa8")], true);
};
const glossTex = () => canvasTex("phGloss", 512, 640, (g) => {
  const band = (s: number, w: number, a: number) => { const q = g.createLinearGradient(0, 0, 512, 400); q.addColorStop(s - w, "rgba(255,255,255,0)"); q.addColorStop(s, `rgba(255,255,255,${a})`); q.addColorStop(s + w, "rgba(255,255,255,0)"); g.fillStyle = q; g.fillRect(0, 0, 512, 640); };
  const v = g.createLinearGradient(0, 0, 0, 640); v.addColorStop(0, "rgba(255,190,130,0.0)"); v.addColorStop(0.7, "rgba(226,150,110,0.0)"); v.addColorStop(1, "rgba(206,120,100,0.3)"); g.fillStyle = v; g.fillRect(0, 0, 512, 640); band(0.14, 0.08, 0.4);
});
const shadeTex = () => canvasTex("phPaperShade", 256, 320, (g) => { g.filter = "blur(11px)"; g.fillStyle = "rgba(44,10,56,1)"; g.beginPath(); g.roundRect(28, 28, 200, 264, 16); g.fill(); });
/** a complete paper photo around an image iw x ih whose centre sits iy above the paper's centre. Returns the shadow's material (fade it when the paper lies flat) */
export const paperPhoto = (parent: THREE.Object3D, w: number, h: number, iw: number, ih: number, iy: number, pic: THREE.Material, bend = 0.035, d = 0.016) => {
  const flat = (geo: THREE.BufferGeometry, m: THREE.Material, order = 0) => { const o = new THREE.Mesh(geo, m); o.layers.set(NOINK); o.frustumCulled = false; o.renderOrder = order; parent.add(o); return o; }, r = 0.035;
  parent.add(mesh(paperGeo(w, h, r, d, bend), pmat("paint", 0.36)));
  // the picture lies a hair deep in the paper: a warm shade line round it, then the picture
  const e = 0.012, ln = new THREE.Mesh(sheet(iw + 2 * e, ih + 2 * e, r + e, bend, d / 2 + 0.0015, false, iy, h), new THREE.MeshBasicMaterial({ color: "#c99a7c", fog: false })); ln.frustumCulled = false; parent.add(ln);
  const im = new THREE.Mesh(sheet(iw, ih, r, bend, d / 2 + 0.003, false, iy, h), pic); im.frustumCulled = false; parent.add(im);
  flat(sheet(w - 0.006, h - 0.006, r, bend, d / 2 + 0.006, false, 0, h), new THREE.MeshBasicMaterial({ map: glossTex(), transparent: true, depthWrite: false, fog: false }), 2);
  const sm0 = new THREE.MeshBasicMaterial({ map: shadeTex(), transparent: true, depthWrite: false, fog: false, opacity: 0.42 }), S = flat(new THREE.PlaneGeometry((w * 256) / 200, (h * 320) / 264), sm0, 1); S.position.set(0.028, -0.026, -bend - 0.03); return sm0;
};
export class Print3D {
  g = new THREE.Group(); private bank = new THREE.Group(); private pic = new PicTex(PRINT.iw, PRINT.ih, 1500); private sh: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.rotation.order = "YXZ"; this.g.add(this.bank); this.sh = paperPhoto(this.bank, PRINT.w, PRINT.h, PRINT.iw, PRINT.ih, PRINT.iy, this.pic.mat);
    const bk = new THREE.Mesh(sheet(PRINT.w - 0.06, PRINT.h - 0.06, 0.03, 0.031, -0.0105, true), new THREE.MeshBasicMaterial({ fog: false, map: canvasTex("phPrintBack", 512, 620, (g) => {
      g.fillStyle = "#ffcfa6"; g.fillRect(0, 0, 512, 620); const star = (x: number, y: number, r: number, c: string) => { g.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.56 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.closePath(); g.lineJoin = "round"; g.lineWidth = r * 0.4; g.strokeStyle = g.fillStyle = c; g.stroke(); g.fill(); };
      for (let r = 0; r < 8; r++) for (let i = 0; i < 7; i++) { const x = 20 + i * 86 + (r % 2) * 43, y = 40 + r * 78; if ((r + i) % 2) star(x, y, 15, "#ff8aa6"); else { g.fillStyle = "#6fd0c4"; g.beginPath(); g.arc(x, y, 15, 0, 7); g.fill(); } }
      g.lineWidth = 14; g.strokeStyle = "#ff8aa6"; g.beginPath(); g.roundRect(18, 18, 476, 584, 26); g.stroke(); }) })); this.bank.add(bk);
  }
  update(f: number) {
    const q = printAt(f); this.g.visible = q.on; if (!q.on) return; let s = q.s; this.g.position.set(...q.c); this.g.rotation.set(q.rx, q.ry, q.rz);
    // the falling leaf: on edge while it passes between the two of them, flat again just before the tap
    const u = f >= BEAT.slot1 && f < BEAT.printLand ? (f - BEAT.slot1) / (BEAT.printLand - BEAT.slot1) : 0; this.bank.rotation.y = -1.36 * sm(u / 0.22) * (1 - sm((u - 0.8) / 0.2));
    if (u > 0) this.g.position.x = BOOTH[0] + SLOT[0] + (0.5 - SLOT[0]) * sm(u / 0.45) + (LIE[0] - 0.5) * sm((u - 0.76) / 0.24);
    if (shotAt(f).id === 3) { s = 0.88; const w = clamp01((f - BEAT.photoJump) / (BEAT.photoRight - BEAT.photoJump)), y0 = STAND2[1] + (PRINT.h / 2) * s; this.g.position.x -= 0.13 + 0.12 * (1 - sm(w)); this.g.position.z += 0.17; this.g.position.y = Math.max(y0 - 0.012, this.g.position.y + (PRINT.h / 2) * (s - q.s) + 0.16 * (1 - w)); }   // (whole in the frame, raccoon included; it hops on its own display block, props_booth)
    if (shotAt(f).id === 6) { s = 0.96; this.g.position.x += PIER[0] + 0.373 - (PIER[0] + STAND_PIER[0]); this.g.position.y += (PRINT.h / 2) * (s - q.s); }   // (the photo larger beside him)
    // beside somebody: slid along the lens ray (the picture on screen stays the same) so the paper lies clean in front of the neighbour's mitten
    if ((f >= BEAT.silent0 && f < BEAT.silent1 + 1) || f >= BEAT.groupCut) { const C = new THREE.Vector3(...camAt(shotAt(f).id, f).pos), k = 0.4 / C.distanceTo(this.g.position); this.g.position.lerp(C, k); s *= 1 - k; }
    this.g.scale.setScalar(s); this.sh.opacity = 0.42 * clamp01(1 - Math.abs(q.rx) * 1.4); this.pic.set(picAt(q.pic, f), f, 1.04);
  }
}
