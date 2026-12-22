// OWNER: agent b (props). THE LETTERS: our own chunky shapes (glyphs.ts outlines, with the goat's real bites cut out) -> a round-bevelled extrusion like a slab of real cheese: warm gold body, amber rind around it, deep square-ish dents,
//   a glossy light on every stroke, a crumbly cream-coloured crumb where the goat has been.
//   CheeseLetter = one valley letter (the letter + its faceted nonsense twin, props_shapes), posed by story letterAt; `fresh` takes the colour out in five clear steps.
//   WordLetter   = one letter of the golden word in the cave, with a friendly face, posed by story wordAt (+ the small local re-fit wordFit).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Ch, GLYPH_W, BITE_AT, DENTS, Q2, biteOutline } from "./glyphs";
import { extrude, merge, mesh, Dyn, canvasTex, cl01, hsh } from "./props_kit";
import { candy, freshBasic, freshCandy, pillow } from "./props_candy";
import { lumpGeo } from "./props_shapes";
import { CE_PAL as P, Letter, LState, WState, WORD_C, LETTER_C, LET_W, LET_H, V3 } from "./story";
export const DEPTH = 0.36, BEV = 0.07;
const GEO = new Map<string, THREE.BufferGeometry>(), isN = (c: Ch) => c[0] === "N";
const BODY = new THREE.Color("#ffd02c"), EDGE = new THREE.Color("#ffe066"), RIND = new THREE.Color("#f59a16"), CRUMB = new THREE.Color("#fff0b4");
const bitesOf = (c: Ch, stage: number) => BITE_AT[c].slice(0, stage);
/** the unit letter (height 1, base centre at 0, front +z) after `stage` bites */
export const letterGeo = (c: Ch, stage = 0) => {
  const key = c + stage; let g = GEO.get(key); if (g) return g; if (isN(c)) { g = lumpGeo(c, stage, DEPTH); GEO.set(key, g); return g; }
  const s = new THREE.Shape(biteOutline(c, stage, BEV, 0.05).map(([x, y]) => new THREE.Vector2(x - GLYPH_W[c] / 2, y))); g = pillow(merge([extrude(s, DEPTH, BEV, 5)]));
  const p = g.getAttribute("position"), a = new Float32Array(p.count * 3), q = new THREE.Color(), B = bitesOf(c, stage);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i) + GLYPH_W[c] / 2, y = p.getY(i), z = p.getZ(i), side = cl01((DEPTH / 2 - 0.02 - Math.abs(z)) / 0.05); q.copy(Math.abs(z) > DEPTH / 2 - 1e-3 ? BODY : EDGE).lerp(RIND, side);
    for (const [bx, by, r] of B) if (Math.hypot(x - bx, y - by) < r + 0.045) q.copy(CRUMB).multiplyScalar(0.86 + 0.14 * hsh(Math.round(x * 60), Math.round(y * 60 + z * 90)));
    const k = 0.84 + 0.2 * y; a.set([q.r * k, q.g * k, q.b * k], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(a, 3)); GEO.set(key, g); return g;
};
/** the painted front (full size = the unit box), cut to the bitten outline: a warm light from the top, the amber rind line, deep dents (dark hollow, lit lower lip), fine pores, a glossy light along every stroke, crumbs at the bites */
export const cheeseTex = (c: Ch, stage: number, dents = true) => canvasTex(`ceFront${c}${stage}${dents}`, Math.round(768 * GLYPH_W[c]), 768, (g) => {
  const k = 768, O = biteOutline(c, stage, 0.058, 0.05), path = (o: Q2[] = O, dx = 0, dy = 0) => { g.beginPath(); o.forEach(([x, y], i) => (i ? g.lineTo((x + dx) * k, (1 - y + dy) * k) : g.moveTo((x + dx) * k, (1 - y + dy) * k))); g.closePath(); }, W = g.canvas.width;
  g.save(); path(); g.clip(); g.lineJoin = "round"; g.lineCap = "round";
  const v = g.createLinearGradient(0, 0, 0, k); v.addColorStop(0, "rgba(255,242,150,0.6)"); v.addColorStop(0.45, "rgba(255,222,80,0.25)"); v.addColorStop(1, "rgba(250,170,20,0.3)"); g.fillStyle = v; g.fillRect(0, 0, W, k);
  // (the rind: soft amber inside the rim, a finer line on the rim itself)
  g.filter = "blur(12px)"; g.strokeStyle = "rgba(232,120,0,0.5)"; g.lineWidth = 30; path(O, -0.006, -0.008); g.stroke(); g.filter = "blur(2px)"; g.strokeStyle = "rgba(236,124,6,0.75)"; g.lineWidth = 11; path(); g.stroke(); g.filter = "none";
  if (dents) {
    for (let i = 0; i < 46; i++) { const x = hsh(i, 1) * W, y = hsh(i, 2) * k, r = 2 + 3.5 * hsh(i, 3); g.fillStyle = "rgba(196,92,0,0.32)"; g.beginPath(); g.ellipse(x, y, r * 1.3, r, hsh(i, 4) * 3, 0, 7); g.fill(); g.fillStyle = "rgba(255,244,190,0.5)"; g.beginPath(); g.ellipse(x + 1, y + r * 0.9, r, r * 0.4, 0, 0, 7); g.fill(); }
    for (const [x, y, w, h, r] of DENTS[c]) {
      const Wd = w * k * 1.12, H = h * k * 1.12, box = (m: number, ox: number, oy: number) => { g.beginPath(); g.roundRect(-Wd / 2 + m + ox, -H / 2 + m + oy, Wd - 2 * m, H - 2 * m, [Math.min(Wd, H) * 0.34, Math.min(Wd, H) * 0.22, Math.min(Wd, H) * 0.38, Math.min(Wd, H) * 0.26]); };
      g.save(); g.translate(x * k, (1 - y) * k); g.rotate(r); g.fillStyle = "rgba(255,248,205,0.95)"; box(-3, 3, 7); g.fill(); g.fillStyle = "#a94a00"; box(0, 0, 0); g.fill(); box(0, 0, 0); g.clip(); const q = g.createLinearGradient(0, -H / 2, 0, H / 2); q.addColorStop(0, "#b85400"); q.addColorStop(1, "#f29a1e"); g.filter = "blur(3px)"; g.fillStyle = q; box(5, 4, 11); g.fill(); g.filter = "none"; g.restore();
    }
  }
  // (the crumb: a cream band around every bite, broken up by small square-ish crumbs)
  for (const [bx, by, r] of bitesOf(c, stage)) { const X = bx * k, Y = (1 - by) * k, R = (r + 0.058) * k, q = g.createRadialGradient(X, Y, R * 0.96, X, Y, R + 62); q.addColorStop(0, "rgba(255,243,190,1)"); q.addColorStop(0.55, "rgba(255,236,164,0.85)"); q.addColorStop(1, "rgba(255,230,140,0)"); g.fillStyle = q; g.beginPath(); g.arc(X, Y, R + 62, 0, 7); g.fill(); for (let i = 0; i < 70; i++) { const a = 6.283 * hsh(i, 7), d = R + 6 + 60 * Math.pow(hsh(i, 8), 1.4), s = 4 + 7 * hsh(i, 9); g.save(); g.translate(X + Math.cos(a) * d, Y + Math.sin(a) * d); g.rotate(a * 3); g.fillStyle = i % 2 ? "rgba(238,150,30,0.7)" : "rgba(255,252,226,0.95)"; g.fillRect(-s / 2, -s / 2, s, s * 0.8); g.restore(); } }
  // (the gloss: the outline's own upper-left edge, moved inwards, only where it looks up or left)
  g.filter = "blur(1.6px)"; for (let i = 0; i < O.length; i++) { const A = O[i], B = O[(i + 1) % O.length], l = Math.hypot(B[0] - A[0], B[1] - A[1]); if (l < 0.1) continue; const nx = (B[1] - A[1]) / l, ny = -(B[0] - A[0]) / l; if (ny < 0.8 && nx > -0.8) continue; if (bitesOf(c, stage).some(([x, y, r]) => Math.min(Math.hypot(A[0] - x, A[1] - y), Math.hypot(B[0] - x, B[1] - y)) < r + 0.07)) continue; const m = 0.055, a = Math.min(0.06, l * 0.2) / l, e = l > 0.3 ? 0.62 : 0.8, q = (u: number): Q2 => [(A[0] + (B[0] - A[0]) * u - nx * m) * k, (1 - (A[1] + (B[1] - A[1]) * u - ny * m)) * k], [u0, u1] = ny > 0.8 ? [1 - a, 1 - e] : [a, e]; g.strokeStyle = "rgba(255,255,240,0.9)"; g.lineWidth = 17; g.beginPath(); g.moveTo(...q(u0)); g.lineTo(...q(u1)); g.stroke(); if (l > 0.3) { const u2 = u1 + (u1 - u0) * 0.2; g.beginPath(); g.moveTo(...q(u2)); g.lineTo(...q(u2 + (u1 - u0) * 0.04)); g.stroke(); } }
  g.filter = "none"; g.restore();
});
/** a flat sheet over the front (h = its height in letter heights: the face sheet reaches a little over the top) */
const sheet = (c: Ch, map: THREE.Texture, z: number, order: number) => { const g = new THREE.PlaneGeometry(GLYPH_W[c], 1); g.translate(0, 0.5, z); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -order, polygonOffsetUnits: -order })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = order; return m; };
const FZ = DEPTH / 2 + 0.004;
/** five clear steps on the phone: 1 gold, .82 pale gold, .6 butter, .38 washed-out straw, .18 stone (0 = nonsense grey) */
const LOSS: [number, number][] = [[0, 0], [0.18, 0.1], [0.38, 0.3], [0.6, 0.52], [0.82, 0.77], [1, 1]];
const lossOf = (v: number) => { for (let i = 1; i < LOSS.length; i++) if (v <= LOSS[i][0]) { const [a, x] = LOSS[i - 1], [b, y] = LOSS[i]; return x + ((y - x) * (v - a)) / (b - a); } return 1; };
type Two = { b: THREE.Mesh; f: THREE.Mesh | null };
export class CheeseLetter {
  g = new THREE.Group(); private v = new Map<string, Two>(); private u = { value: 1 }; private mat: THREE.MeshPhongMaterial;
  constructor(parent: THREE.Object3D, public q: Letter) { this.mat = freshCandy(this.u, "L" + q.i); this.u = this.mat.userData.fr as { value: number }; parent.add(this.g); }
  private get(ch: Ch, stage: number) { const k = ch + stage; let e = this.v.get(k); if (!e) { e = { b: mesh(letterGeo(ch, stage), this.mat), f: isN(ch) ? null : sheet(ch, cheeseTex(ch, stage), FZ, 2) }; if (e.f) { freshBasic(e.f.material as THREE.MeshBasicMaterial, this.u); this.g.add(e.f); } this.g.add(e.b); this.v.set(k, e); } return e; }
  set(S: LState) {
    this.g.visible = S.on; if (!S.on) return; const e = this.get(S.ch, S.stage); this.v.forEach((o) => { o.b.visible = o === e; if (o.f) o.f.visible = o === e; }); this.u.value = lossOf(S.fresh);
    this.g.position.set(...S.p); this.g.rotation.set(0, S.ry, S.rz, "ZXY"); this.g.scale.set(LET_W * S.sx * (isN(S.ch) ? 0.86 : 1), LET_H * S.sy, LET_W);   // (the lumps are a little wider than a letter: air between neighbours)
  }
}
/** THE FACES (cave): big close-set eyes on the top stroke, the mouth right under them on the spine; H wears one eye per post */
const FACE: Partial<Record<Ch, { e: [Q2, Q2]; m: Q2; r: number }>> = { C: { e: [[0.185, 0.852], [0.43, 0.852]], m: [0.185, 0.62], r: 0.112 }, H: { e: [[0.152, 0.82], [0.688, 0.82]], m: [0.42, 0.51], r: 0.118 }, E: { e: [[0.175, 0.868], [0.405, 0.868]], m: [0.17, 0.655], r: 0.105 }, S: { e: [[0.19, 0.868], [0.42, 0.868]], m: [0.175, 0.655], r: 0.105 } };
/** draw a letter's face on a canvas whose full size = the unit box (w x 1), k = px per unit. worry 0..1 = the lids slant (inner ends up): "is nobody listening?" */
export const drawFace = (g: CanvasRenderingContext2D, c: Ch, F: Pick<WState, "lid" | "look" | "mk" | "o">, k: number, lidCol = "#ffc832") => {
  const A = FACE[c]!, r = A.r * k, worry = cl01((-F.mk - 0.05) * 4), Y = (y: number) => (1 - y) * k, disc = (x: number, y: number, rx: number, ry: number, col: string) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); }; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = P.ink;
  const mx = A.m[0] * k, my = Y(A.m[1]);
  if (c !== "H") for (const s of [-1, 1]) disc(mx + s * 0.105 * k, my - 0.012 * k, 0.034 * k, 0.026 * k, "rgba(255,92,60,0.5)"); else for (const s of [-1, 1]) disc(mx + s * 0.27 * k, my + 0.1 * k, 0.05 * k, 0.034 * k, "rgba(255,92,60,0.45)");
  A.e.forEach(([x, y], n) => { const X = x * k, YY = Y(y), lid = cl01(F.lid), sd = n ? 1 : -1;
    if (lid > 0.85) { g.lineWidth = r * 0.26; g.beginPath(); g.moveTo(X - r * 0.78, YY); g.quadraticCurveTo(X, YY + r * 0.75, X + r * 0.78, YY); g.stroke(); return; }
    disc(X, YY, r * 1.07, r * 1.17, P.ink); disc(X, YY, r * 0.91, r * 1.01, "#ffffff"); g.save(); g.beginPath(); g.ellipse(X, YY, r * 0.91, r * 1.01, 0, 0, 7); g.clip(); const px = X + F.look[0] * r * 0.36 - sd * r * 0.06, py = YY + F.look[1] * r * 0.4; disc(px, py, r * 0.62, r * 0.7, P.pupil); disc(px, py + r * 0.26, r * 0.42, r * 0.34, "#7a4a2a"); disc(px, py - r * 0.02, r * 0.36, r * 0.42, P.pupil); disc(px - r * 0.2, py - r * 0.27, r * 0.24, r * 0.25, "#ffffff"); disc(px + r * 0.23, py + r * 0.28, r * 0.11, r * 0.11, "#ffffff");
    if (lid > 0.04 || worry > 0.02) { const yl = YY - r * 1.05 + 2 * r * lid, a = YY - r * 1.05 + 2 * r * Math.max(lid, 0.02) + worry * r * (sd > 0 ? -0.25 : 0.62), b = yl + worry * r * (sd > 0 ? 0.62 : -0.25); g.fillStyle = lidCol; g.beginPath(); g.moveTo(X - r * 1.2, YY - r * 1.6); g.lineTo(X + r * 1.2, YY - r * 1.6); g.lineTo(X + r * 1.2, b); g.lineTo(X - r * 1.2, a); g.closePath(); g.fill(); g.lineWidth = r * 0.2; g.beginPath(); g.moveTo(X - r * 1.2, a); g.lineTo(X + r * 1.2, b); g.stroke(); } g.restore(); });
  const w = 0.066 * k; g.lineWidth = 0.027 * k; if (F.o > 0.15) disc(mx, my + 0.01 * k, 0.03 * k * (0.6 + F.o), 0.036 * k * (0.6 + F.o), P.oMouth); else { g.beginPath(); g.moveTo(mx - w, my - 0.018 * k * F.mk); g.quadraticCurveTo(mx, my + 0.062 * k * F.mk, mx + w, my - 0.018 * k * F.mk); g.stroke(); }
};
/** THE LOCAL RE-FIT of the cave word (story wordAt stays the pose): 246-333 the one C a little smaller + further right (clear air to the goat); 366-443 + 708-724 the word a little smaller + higher (the two outer cells stay visible); 485-501 a little smaller + left (the last E stays whole in the frame after the bump); 501-518 unchanged */
export const wordFit = (S: WState, f: number): { p: V3; h: number } => {
  if (f < 333) return { p: [LETTER_C[0] + (S.p[0] - LETTER_C[0]) + 0.1, S.p[1], S.p[2]], h: S.h * 0.9 };
  if (f >= 501 && f < 518) return { p: S.p, h: S.h }; if (f >= 485 && f < 501) return { p: [WORD_C[0] + (S.p[0] - WORD_C[0]) * 0.9 - 0.12, S.p[1], S.p[2]], h: S.h * 0.9 }; const k = 0.86, up = f < 416 ? 0.13 : f < 443 ? 0 : 0.06;
  return { p: [WORD_C[0] + (S.p[0] - WORD_C[0]) * k, WORD_C[1] + (S.p[1] - WORD_C[1]) * k + up, S.p[2]], h: S.h * k };
};
export class WordLetter {
  g = new THREE.Group(); private dyn: Dyn;
  constructor(parent: THREE.Object3D, public ch: Ch) { this.dyn = new Dyn(Math.round(768 * GLYPH_W[ch]), 768); this.g.add(mesh(letterGeo(ch), candy(0.42, 0.6, 0.7, "W")), sheet(ch, cheeseTex(ch, 0, false), FZ - 0.002, 2), sheet(ch, this.dyn.tex, FZ, 3)); parent.add(this.g); }
  set(S: WState, f: number) {
    this.g.visible = S.on; if (!S.on) return; const Q = wordFit(S, f); this.g.position.set(...Q.p); this.g.rotation.set(0, S.ry, S.rz, "ZXY"); this.g.scale.set(Q.h * S.sx, Q.h * S.sy, Q.h); const q = (v: number) => Math.round(v * 24) / 24, F = { lid: q(S.lid), look: [q(S.look[0]), q(S.look[1])] as [number, number], mk: q(S.mk), o: q(S.o) }; this.dyn.set(JSON.stringify(F), (g) => drawFace(g, this.ch, F, 768));
  }
}
