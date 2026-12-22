// OWNER: agent b (props). THE LETTERS: our own chunky shapes (glyphs.ts outlines, with the goat's real bites cut out) -> a round-bevelled extrusion, golden, glossy, shallow square-ish DENTS painted on the front.
//   CheeseLetter = one valley letter (six stages x two shapes: the letter + its nonsense twin), posed by story letterAt; loses its colour with `fresh`.
//   WordLetter   = one letter of the golden word in the cave, with a friendly face, posed by story wordAt.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Ch, GLYPH_W, FACE_AT, DENTS, biteOutline } from "./glyphs";
import { extrude, merge, mesh, Dyn, canvasTex, cl01 } from "./props_kit";
import { candy, pillow } from "./props_candy";
import { CE_PAL as P, Letter, LState, WState, LET_W, LET_H } from "./story";
export const DEPTH = 0.36, BEV = 0.07;
const GEO = new Map<string, THREE.BufferGeometry>();
/** the unit letter (height 1, base centre at 0, front +z) after `stage` bites */
export const letterGeo = (c: Ch, stage = 0) => {
  const key = c + stage; let g = GEO.get(key); if (g) return g;
  const s = new THREE.Shape(biteOutline(c, stage, BEV, 0.05).map(([x, y]) => new THREE.Vector2(x - GLYPH_W[c] / 2, y))); g = pillow(merge([extrude(s, DEPTH, BEV, 5)]));
  const p = g.getAttribute("position"), a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) a.fill(0.82 + 0.26 * p.getY(i), i * 3, i * 3 + 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3)); GEO.set(key, g); return g;
};
/** the front sheet (full size = the unit box): dents (a dark upper lip, a light lower lip), a soft inner shade, a round highlight along the upper left; cut to the bitten outline */
export const cheeseTex = (c: Ch, stage: number, dents = true) => canvasTex(`ceFront${c}${stage}${dents}`, Math.round(512 * GLYPH_W[c]), 512, (g) => {
  const k = 512, O = biteOutline(c, stage, 0.05, 0.05), path = (dx = 0, dy = 0) => { g.beginPath(); O.forEach(([x, y], i) => (i ? g.lineTo((x + dx) * k, (1 - y + dy) * k) : g.moveTo((x + dx) * k, (1 - y + dy) * k))); g.closePath(); };
  g.save(); path(); g.clip(); g.filter = "blur(9px)"; g.lineJoin = "round"; g.strokeStyle = "rgba(110,30,0,0.32)"; g.lineWidth = 34; path(0.014, 0.016); g.stroke(); g.strokeStyle = "rgba(255,255,255,0.5)"; g.lineWidth = 12; path(0.03, 0.03); g.stroke(); g.filter = "none";
  if (dents) for (const [x, y, w, h, r] of DENTS[c]) { g.save(); g.translate(x * k, (1 - y) * k); g.rotate(r); const W = w * k, H = h * k, box = (m: number, ox: number, oy: number) => { g.beginPath(); g.roundRect(-W / 2 + m + ox, -H / 2 + m + oy, W - 2 * m, H - 2 * m, Math.min(W, H) * 0.28); }; g.fillStyle = "rgba(255,244,190,0.85)"; box(-1, 3, 5); g.fill(); g.fillStyle = "rgba(150,62,0,0.62)"; box(0, 0, 0); g.fill(); g.fillStyle = "rgba(226,128,16,0.95)"; box(3, 3, 6); g.fill(); g.restore(); }
  g.restore();
});
const sheet = (c: Ch, map: THREE.Texture, z: number, order: number) => { const g = new THREE.PlaneGeometry(GLYPH_W[c], 1); g.translate(0, 0.5, z); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -order, polygonOffsetUnits: -order })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; return m; };
const FZ = DEPTH / 2 + 0.004, GOLD = new THREE.Color(P.cheese), GREY = new THREE.Color(P.grey), PALE = new THREE.Color("#e9d58a");
/** gold -> pale -> grey */
export const wordCol = (fresh: number, out: THREE.Color) => (fresh > 0.5 ? out.copy(PALE).lerp(GOLD, (fresh - 0.5) * 2) : out.copy(GREY).lerp(PALE, fresh * 2));
export class CheeseLetter {
  g = new THREE.Group(); private v = new Map<string, { b: THREE.Mesh; f: THREE.Mesh }>(); private mat: THREE.MeshPhongMaterial;
  constructor(parent: THREE.Object3D, public q: Letter) { this.mat = candy(0.24, 0.5, 0.62, "L" + q.i); parent.add(this.g); }
  private get(ch: Ch, stage: number) { const k = ch + stage; let e = this.v.get(k); if (!e) { e = { b: mesh(letterGeo(ch, stage), this.mat), f: sheet(ch, cheeseTex(ch, stage), FZ, 2) }; this.g.add(e.b, e.f); this.v.set(k, e); } return e; }
  set(S: LState) {
    this.g.visible = S.on; if (!S.on) return; const e = this.get(S.ch, S.stage); this.v.forEach((o) => { o.b.visible = o.f.visible = o === e; }); wordCol(S.fresh, this.mat.color); (e.f.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.65 * S.fresh;
    this.g.position.set(...S.p); this.g.rotation.set(0, S.ry, S.rz, "ZXY"); this.g.scale.set(LET_W * S.sx, LET_H * S.sy, LET_W);
  }
}
/** draw a letter's face on a canvas whose full size = the unit box (w x 1), k = px per unit */
export const drawFace = (g: CanvasRenderingContext2D, c: Ch, F: Pick<WState, "lid" | "look" | "mk" | "o">, k: number, lidCol = "#e8a21c") => {
  const A = FACE_AT[c], r = A.r * k, Y = (y: number) => (1 - y) * k, disc = (x: number, y: number, rx: number, ry: number, col: string) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = P.ink;
  for (const [x, y] of A.e) { const X = x * k, YY = Y(y), lid = cl01(F.lid);
    if (lid > 0.85) { g.lineWidth = r * 0.3; g.beginPath(); g.moveTo(X - r * 0.8, YY); g.quadraticCurveTo(X, YY + r * 0.7, X + r * 0.8, YY); g.stroke(); continue; }
    disc(X, YY, r * 1.08, r * 1.18, P.ink); disc(X, YY, r * 0.9, r, "#ffffff"); g.save(); g.beginPath(); g.ellipse(X, YY, r * 0.9, r, 0, 0, 7); g.clip(); const px = X + F.look[0] * r * 0.36, py = YY + F.look[1] * r * 0.4; disc(px, py, r * 0.57, r * 0.63, P.pupil); disc(px - r * 0.19, py - r * 0.24, r * 0.21, r * 0.21, "#ffffff"); disc(px + r * 0.2, py + r * 0.24, r * 0.1, r * 0.1, "#ffffff");
    if (lid > 0.04) { const yl = YY - r + 2 * r * lid; g.fillStyle = lidCol; g.fillRect(X - r * 1.2, YY - r * 1.3, r * 2.4, yl - YY + r * 1.3); g.lineWidth = r * 0.22; g.beginPath(); g.moveTo(X - r, yl); g.lineTo(X + r, yl); g.stroke(); } g.restore(); }
  const mx = A.m[0] * k, my = Y(A.m[1]), w = 0.062 * k; g.lineWidth = 0.028 * k; if (F.o > 0.15) disc(mx, my, 0.03 * k * (0.6 + F.o), 0.036 * k * (0.6 + F.o), P.oMouth); else { g.beginPath(); g.moveTo(mx - w, my - 0.018 * k * F.mk); g.quadraticCurveTo(mx, my + 0.055 * k * F.mk, mx + w, my - 0.018 * k * F.mk); g.stroke(); }
};
export class WordLetter {
  g = new THREE.Group(); private dyn: Dyn; private face: THREE.Mesh;
  constructor(parent: THREE.Object3D, public ch: Ch) { const W = Math.round(640 * GLYPH_W[ch]); this.dyn = new Dyn(W, 640); this.face = sheet(ch, this.dyn.tex, FZ, 3); const m = candy(0.4, 0.6, 0.62, "W"); m.color.copy(GOLD); this.g.add(mesh(letterGeo(ch), m), sheet(ch, cheeseTex(ch, 0, false), FZ - 0.002, 2), this.face); parent.add(this.g); }
  set(S: WState) {
    this.g.visible = S.on; if (!S.on) return; this.g.position.set(...S.p); this.g.rotation.set(0, S.ry, S.rz, "ZXY"); this.g.scale.set(S.h * S.sx, S.h * S.sy, S.h); const q = (v: number) => Math.round(v * 16) / 16, F = { lid: q(S.lid), look: [q(S.look[0]), q(S.look[1])] as [number, number], mk: q(S.mk), o: q(S.o) }; this.dyn.set(JSON.stringify(F), (g) => drawFace(g, this.ch, F, 640));
  }
}
