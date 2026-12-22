// OWNER: agent b (props). THE LETTERS: our own chunky pillowy shapes (glyphs.ts outlines -> a round-bevelled extrusion), glossy, each with a living face painted on its own strokes.
//   Letter3D = one big letter (EGG, the giant THE): posed from an IState; THE DRAIN washes its colour + face per vertex (the round wave, story drainR) while a smooth blank lump swells out of it.
//   CopySet  = the 26 small THEs (78 letters) as three instanced meshes + their faces.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Ch, GLYPH_W, FACE_AT, outline } from "./glyphs";
import { extrude, merge, mesh, Dyn, canvasTex, cl01, sm } from "./props_kit";
import { candy, pillow, glossTex, sheet, rub, rubKey, rubAt, RUB0, Rub, LUMPS, lumpGeo, traceMesh, traceK } from "./props_candy";
import { EG_PAL as P, IState, LFace, DRAIN_C, drainR, k1 } from "./story";
export const DEPTH = 0.36, BEV = 0.075;
const GEO = new Map<Ch, THREE.BufferGeometry>();
/** the unit letter (height 1, base centre at 0, front +z) */
export const letterGeo = (c: Ch) => {
  let g = GEO.get(c); if (g) return g;
  const s = new THREE.Shape(outline(c, BEV, 0.05).map(([x, y]) => new THREE.Vector2(x - GLYPH_W[c] / 2, y))); g = pillow(merge([extrude(s, DEPTH, BEV, 6)])); g.computeBoundingBox(); GEO.set(c, g); return g;
};
/** draw a letter's face on a canvas whose full size = the unit box (w x 1), k = px per unit. back = the face on a turned letter's BACK (mirrored places, half-shut side-eye) */
export const drawFace = (g: CanvasRenderingContext2D, c: Ch, F: LFace, k: number, lidCol = "#ffe2c8", back = false) => {
  const A = FACE_AT[c], r = A.r * k, X0 = (x: number) => (back ? GLYPH_W[c] - x : x) * k, Y = (y: number) => (1 - y) * k, disc = (x: number, y: number, rx: number, ry: number, col: string) => { g.fillStyle = col; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, 7); g.fill(); };
  g.globalAlpha = cl01(F.k); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = P.ink;
  for (const [x, y] of A.e) { const X = X0(x), YY = Y(y), lid = cl01(F.lid);
    if (lid > 0.85) { g.lineWidth = r * 0.3; g.beginPath(); g.moveTo(X - r * 0.8, YY); g.quadraticCurveTo(X, YY + r * 0.7, X + r * 0.8, YY); g.stroke(); continue; }
    disc(X, YY, r * 1.08, r * 1.18, P.ink); disc(X, YY, r * 0.9, r, "#ffffff"); g.save(); g.beginPath(); g.ellipse(X, YY, r * 0.9, r, 0, 0, 7); g.clip(); const px = X + F.look[0] * r * 0.36, py = YY + F.look[1] * r * 0.4;
    disc(px, py, r * 0.57, r * 0.63, P.pupil); disc(px, py + r * 0.22, r * 0.36, r * 0.3, "#6a3a4a"); disc(px - r * 0.19, py - r * 0.24, r * 0.21, r * 0.21, "#ffffff"); disc(px + r * 0.2, py + r * 0.24, r * 0.1, r * 0.1, "#ffffff");
    if (lid > 0.04) { const yl = YY - r + 2 * r * lid; g.fillStyle = lidCol; g.fillRect(X - r * 1.2, YY - r * 1.3, r * 2.4, yl - YY + r * 1.3); g.lineWidth = r * 0.22; g.beginPath(); g.moveTo(X - r, yl); g.lineTo(X + r, yl); g.stroke(); } g.restore(); }
  const mx = X0(A.m[0]), my = Y(A.m[1]), w = 0.062 * k; g.lineWidth = 0.028 * k;
  for (const sd of [-1, 1]) disc(mx + sd * 0.118 * k, my - 0.01 * k, 0.03 * k, 0.021 * k, "rgba(255,150,165,0.85)");
  if (F.o > 0.15) disc(mx, my, 0.03 * k * (0.6 + F.o), 0.036 * k * (0.6 + F.o), P.oMouth); else { g.beginPath(); g.moveTo(mx - w, my - 0.018 * k * F.mk); g.quadraticCurveTo(mx, my + 0.055 * k * F.mk, mx + w, my - 0.018 * k * F.mk); g.stroke(); }
  g.globalAlpha = 1;
};
const FZ = DEPTH / 2 + 0.004, facePlane = (c: Ch, map: THREE.Texture) => { const g = new THREE.PlaneGeometry(GLYPH_W[c], 1); g.translate(0, 0.5, FZ); const m = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }); return { g, m }; };
const v3 = new THREE.Vector3(), v4 = new THREE.Vector3(), cA = new THREE.Color(), cB = new THREE.Color();
/** the turned G's side-eye: it looks away, peeks back once per word, looks away again */
const sulk = (f: number) => k1(f, [[116, 0.9], [125, 0.9], [128, -0.7], [133, -0.7], [139, 0.9], [148, 0.9], [151, -0.7], [156, -0.7], [161, 0.85], [170, 0.85], [173, -0.6], [180, -0.6]]);
export class Letter3D {
  g = new THREE.Group(); private body: THREE.Mesh; private face: THREE.Mesh; private gloss: THREE.Mesh; private back: THREE.Mesh | null = null; private dyn: Dyn; private dynB: Dyn | null = null; private P0: Float32Array; private lump: THREE.Mesh | null = null; private trace: THREE.Mesh | null = null; private state = ""; private flat: { m: THREE.Mesh; p: Float32Array }[] = []; private lid: string; private rubber = RUB0;
  /** id = the farm letter (E, G1, G2): it bends (rubAt), drains into its lump and has a face on its back; without id = a plain letter (THE) */
  constructor(parent: THREE.Object3D, public ch: Ch, public h: number, public col: string, public id = "") {
    const geo = letterGeo(ch).clone(), n = geo.getAttribute("position").count, W = Math.round(960 * GLYPH_W[ch]); this.P0 = (geo.getAttribute("position").array as Float32Array).slice(); geo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 3), 3)); this.lid = "#" + new THREE.Color(col).multiplyScalar(0.8).getHexString();
    this.body = mesh(geo, candy()); this.dyn = new Dyn(W, 960); this.face = sheet(ch, this.dyn.tex, FZ, 3); this.gloss = sheet(ch, glossTex(ch), FZ - 0.002, 2); this.g.add(this.body, this.gloss, this.face); const S = [this.face, this.gloss];
    if (id) { this.dynB = new Dyn(W, 960); this.back = sheet(ch, this.dynB.tex, FZ, 3, true); S.push(this.back); const L = LUMPS[id]; this.lump = mesh(lumpGeo(L), candy(0.2, 0.3, 0.16)); this.trace = traceMesh(ch, L, col); this.g.add(this.back, this.lump, this.trace); }
    this.flat = S.map((m) => ({ m, p: (m.geometry.getAttribute("position").array as Float32Array).slice() })); parent.add(this.g);
  }
  /** f = the frame (the wave), drain = is the drain live here */
  set(S: IState, f: number, drain: boolean) {
    this.g.visible = S.on; if (!S.on) return; this.g.matrixAutoUpdate = true; const h = this.h * S.s, b = drain && this.id ? S.blank : 0, L = this.id ? LUMPS[this.id] : null, R0: Rub = this.id && !S.fall ? rubAt(this.id, f) : RUB0;
    this.g.position.set(...S.p); this.g.rotation.set(S.rx, S.ry, S.rz, "ZXY"); this.g.scale.set(h * S.sx, h * S.sy, h * (S.sx + S.sy) / 2);
    // the tipped lump rolls over its own FOOT EDGE (never sinks into the knoll)
    if (L && b > 0.9 && S.rz > 0.02) { const w = 0.5 * L.w * (1 + L.sag) * h, a = Math.min(S.rz, 1.5); this.g.position.x -= w * (1 - Math.cos(a)); this.g.position.y += w * Math.sin(a) * 0.86; }
    this.g.updateMatrixWorld(); const swell = sm((b - 0.25) / 0.75);
    if (this.lump && this.trace) { const q = 0.4 + 0.6 * swell; for (const m of [this.lump, this.trace]) { m.visible = swell > 0.02; m.scale.setScalar(q); m.position.y = 0.42 * (1 - q); m.rotation.y = S.ry > 1.5 ? Math.PI : 0; } const k = swell * traceK(f); this.trace.visible = k > 0.01; (this.trace.material as THREE.MeshBasicMaterial).opacity = 0.62 * k; }
    this.body.visible = b < 0.995; const rk = rubKey(R0), key = b <= 0 ? "full" + rk : `d${f}`;
    if (key !== this.state) { this.state = key; this.rubber = R0; const pa = this.body.geometry.getAttribute("position") as THREE.BufferAttribute, ca = this.body.geometry.getAttribute("color") as THREE.BufferAttribute, R = drainR(f), W2 = GLYPH_W[this.ch] / 2, m = this.g.matrixWorld; cA.set(this.col); cB.set(L ? L.col : "#fff");
      for (let i = 0; i < pa.count; i++) { const x = this.P0[i * 3], y = this.P0[i * 3 + 1], z = this.P0[i * 3 + 2]; let k = 0; if (b > 0) { v3.set(x, y, z).applyMatrix4(m); k = sm((R - Math.hypot(v3.x - DRAIN_C[0], v3.y - DRAIN_C[1])) / 1.9 + 0.12); }
        rub(R0, x, y, z, v4); if (L && k > 0) { const q = sm(k * 1.1 - 0.1) * sm(b * 1.6 - 0.2), u = y; v3.set((x / W2) * L.w * 0.34 * (S.ry > 1.5 ? -1 : 1) + L.lean * u * u * 0.6, L.h * (0.09 + 0.74 * u), z * 0.55); if (S.ry > 1.5) { v3.x = -v3.x; } v4.lerp(v3, q); } pa.setXYZ(i, v4.x, v4.y, v4.z);
        const top = 0.84 + 0.24 * y; ca.setXYZ(i, (cA.r + (cB.r - cA.r) * k) * top, (cA.g + (cB.g - cA.g) * k) * top, (cA.b + (cB.b - cA.b) * k) * top); }
      pa.needsUpdate = ca.needsUpdate = true; for (const { m: q, p } of this.flat) { const a = q.geometry.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < a.count; i++) { rub(R0, p[i * 3], p[i * 3 + 1], p[i * 3 + 2], v4); a.setXYZ(i, v4.x, v4.y, v4.z); } a.needsUpdate = true; } }
    const F = S.face, fk = F.k * (1 - sm(b * 2)), q = (v: number) => Math.round(v * 16) / 16; this.gloss.visible = b < 0.4; (this.gloss.material as THREE.MeshBasicMaterial).opacity = 1 - sm(b * 2.5);
    this.face.visible = fk > 0.03; if (this.face.visible) { const G: LFace = { lid: q(F.lid), look: [q(F.look[0]), q(F.look[1])], mk: q(F.mk), o: q(F.o), k: q(fk) }; this.dyn.set(JSON.stringify(G), (g) => drawFace(g, this.ch, G, 960, this.lid)); }
    if (this.back && this.dynB) { this.back.visible = fk > 0.03 && S.ry > 0.2; if (this.back.visible) { const G: LFace = { lid: q(Math.max(F.lid, 0.36)), look: [q(f < 180 ? sulk(f) : F.look[0]), q(0.1 + F.look[1] * 0.5)], mk: f < 158 ? -0.15 : -0.6, o: 0, k: q(fk) }; this.dynB.set(JSON.stringify(G), (g) => drawFace(g, this.ch, G, 960, this.lid, true)); } }
  }
  /** a tumbling piece (THE FALL): c = its centre, sq < 0 = squashed on the ground */
  piece(c: readonly number[], r: readonly number[], h: number, sq: number, o: number) {
    this.set({ on: true, p: [0, 0, 0], s: 1, sx: 1, sy: 1, rz: 0, ry: 0, rx: 0, fall: 1, blank: 0, face: { lid: sq < -0.12 ? 1 : 0, look: [0, 0.2], mk: 0, o, k: 1 } }, 0, false); placePiece(this.g, c, r, h, sq);
  }
}
const o3 = new THREE.Object3D(), mA = new THREE.Matrix4();
/** the matrix of a tumbling piece: spun in its own plane first (rz), then tilted (ry, rx); the squash is always WORLD-vertical, about its middle */
const placePiece = (o: THREE.Object3D, c: readonly number[], r: readonly number[], h: number, sq: number) => {
  o.rotation.set(r[0], r[1], r[2], "XYZ"); o.position.set(0, 0, 0); o.scale.setScalar(h); o.updateMatrix(); const S = mA.makeScale(1 - 0.6 * sq, 1 + sq, 1 - 0.6 * sq); v3.set(0, 0.5, 0).applyMatrix4(o.matrix).applyMatrix4(S); o.matrix.premultiply(S); o.matrix.setPosition(c[0] - v3.x, c[1] - v3.y, c[2] - v3.z); o.matrixAutoUpdate = false; o.matrixWorldNeedsUpdate = true;
};
/** instanced small letters with their little faces. ink = the world's fat ink (THE FALL's big pieces); without: their own THIN outline (the stack of copies: bright + readable far away) */
export class CopySet {
  private sets: Record<string, THREE.InstancedMesh[]> = {}; private n: Record<string, number> = {};
  constructor(parent: THREE.Object3D, public max: number, ink = false) {
    for (const c of ["T", "H", "E"] as Ch[]) {
      const g = letterGeo(c).clone(), p = g.getAttribute("position"), nn = g.getAttribute("normal"), a = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) a.fill(0.86 + 0.22 * p.getY(i), i * 3, i * 3 + 3); g.setAttribute("color", new THREE.BufferAttribute(a, 3));
      const b = new THREE.InstancedMesh(g, candy(ink ? 0.26 : 0.46, 0.4), max); b.castShadow = b.receiveShadow = ink; b.setColorAt(0, new THREE.Color("#fff")); const S: THREE.InstancedMesh[] = [b];
      const tex = canvasTex(`egCopyFace${c}${ink}`, Math.round(384 * GLYPH_W[c]), 384, (q) => drawFace(q, c, { lid: 0, look: [0, ink ? 0 : 0.2], mk: 0.8, o: ink ? 0.7 : 0, k: 1 }, 384)); for (const [t, d, o] of [[glossTex(c), 0.002, 4], [tex, 0, 5]] as [THREE.Texture, number, number][]) { const F = facePlane(c, t), m = new THREE.InstancedMesh(F.g, F.m, max); m.position.z = -d; m.layers.set(NOINK); m.renderOrder = o; S.push(m); }
      if (!ink) { b.layers.set(NOINK); const hg = g.clone(), hp = hg.getAttribute("position"); for (let i = 0; i < hp.count; i++) hp.setXYZ(i, p.getX(i) + 0.034 * nn.getX(i), p.getY(i) + 0.034 * nn.getY(i), p.getZ(i) * 0.7); const m = new THREE.InstancedMesh(hg, new THREE.MeshBasicMaterial({ color: "#2a1030", side: THREE.BackSide, fog: false }), max); m.layers.set(NOINK); S.push(m); }
      for (const m of S) { m.frustumCulled = false; parent.add(m); } this.sets[c] = S;
    }
  }
  begin() { for (const c of ["T", "H", "E"]) this.n[c] = 0; }
  private put(c: Ch, col: string) { const i = this.n[c]++; if (i >= this.max) return; for (const m of this.sets[c]) m.setMatrixAt(i, o3.matrix); this.sets[c][0].setColorAt(i, cA.set(col)); }
  /** one standing letter: its BASE centre p, lean rz, scale */
  add(c: Ch, p: readonly number[], rz: number, h: number, sx: number, sy: number, col: string) { o3.rotation.set(0, 0, rz, "XYZ"); o3.scale.set(h * sx, h * sy, h); o3.position.set(p[0], p[1], p[2]); o3.updateMatrix(); this.put(c, col); }
  /** one tumbling piece: its CENTRE c, euler r, height h, squash sq */
  tumble(ch: Ch, c: readonly number[], r: readonly number[], h: number, sq: number, col: string) { placePiece(o3, c, r, h, sq); this.put(ch, col); }
  end() { for (const c of ["T", "H", "E"]) for (const m of this.sets[c]) { m.count = Math.min(this.max, this.n[c]); m.visible = this.n[c] > 0; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; } }
}
