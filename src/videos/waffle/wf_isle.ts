// OWNER: lead (sets). THE WAFFLE ISLAND: the floor = one colossal waffle; the giant square WAFFLES that fall on it, each with the word on top of it as six letter tiles; the bison's podium and his card; the lid in front of the sun; the butter-yellow tables of rock; the sea of clouds.
import * as THREE from "three";
import { Bat, TRS } from "./wf_bat";
import { cleanMat, dynMat, glowMat, PALE } from "./wf_mat";
import { blk } from "./wf_blk";
import { ramp } from "./wf_skit";
import { outline, card, INKFOG } from "./wf_line";
import { NOINK } from "../bridge/ink";
import { Dyn, rbox, canvasTex } from "./wf_pkit";
import { sign, FONT } from "./wf_geo";
import { untone } from "../bridge/shade";
import { Pen } from "../bridge/toon";
import { eye } from "./wf_head";
import { Clouds, Bank } from "./wf_env";
import { LookDef, keyDir } from "./wf_looks";
import { Glows } from "./wf_glow";
import { Sticker, BLANK_Z } from "./wf_stick";
import { WF_PAL as P, WORD, SLABS, SIGN, TH, FLOOR, POD, CARD, BOARD, SUN, Slab, SlabS, Face, hash2, shotAt, slabAt, lyingAt, tilesAt, fadeAt, stickerAt, blankAt, paleAt, waveAt, lampAt, lidAt, cardAt, clamp01, camAt } from "./story";
const RAD = Math.PI / 180, INK = "#160c2c";
const rsq = (s: THREE.Path, x0: number, y0: number, x1: number, y1: number, r: number) => { s.moveTo(x0 + r, y0); s.lineTo(x1 - r, y0); s.quadraticCurveTo(x1, y0, x1, y0 + r); s.lineTo(x1, y1 - r); s.quadraticCurveTo(x1, y1, x1 - r, y1); s.lineTo(x0 + r, y1); s.quadraticCurveTo(x0, y1, x0, y1 - r); s.lineTo(x0, y0 + r); s.quadraticCurveTo(x0, y0, x0 + r, y0); return s; };
/** the ridges of a waffle: a plate q x q (x -q/2 .. q/2, y 0 .. q) with n x n soft square windows, d thick; its front lies at z = 0 */
export const lattice = (q: number, n: number, m: number, g: number, d: number, r: number, b: number) => {
  const s = rsq(new THREE.Shape(), -q / 2, 0, q / 2, q, r) as THREE.Shape, a = (q - 2 * m - (n - 1) * g) / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const x = -q / 2 + m + i * (a + g), y = m + j * (a + g); s.holes.push(rsq(new THREE.Path(), x, y, x + a, y + a, Math.min(a * 0.14, 0.25))); }
  const G = new THREE.ExtrudeGeometry(s, { depth: d - 2 * b, bevelEnabled: true, bevelSize: b, bevelThickness: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 9 }); G.translate(0, 0, -d + b); return G;
};
/** the same ridges once more as plain strips just under the surface: where the rasteriser leaves a hairline between two long triangles there is gold behind it, never ink */
const strips = (b: Bat, q: number, n: number, m: number, g: number, z: number, M: THREE.Material, T: THREE.Matrix4, c: string) => { const a = (q - 2 * m - (n - 1) * g) / n, e = 0.03; for (let i = 0; i <= n; i++) { const w = i === 0 || i === n ? m : g, x = i === 0 ? m / 2 : i === n ? q - m / 2 : m + i * a + (i - 0.5) * g, u = w - 2 * e; b.add(new THREE.PlaneGeometry(u, q - 0.2, 1, n * 2), M, T.clone().multiply(TRS(x - q / 2, q / 2, z)), c); b.add(new THREE.PlaneGeometry(q - 0.2, u, n * 2, 1), M, T.clone().multiply(TRS(0, x, z)), c); } };
const GOLD: [string, string] = [P.gold, P.goldHi], CORE: [string, string] = ["#c8600f", "#ec9420"];
/** the fields: their light comes on when the sun is gone (one material for every waffle) */
const FIELD = dynMat(P.field), FIELD_F = dynMat(P.field);
/** one giant waffle; origin = the middle of its lower edge, its face towards +z */
const waffle = (parent: THREE.Object3D, s: Slab) => {
  const q = s.q, t = TH * q, b = new Bat(), M = cleanMat(), m = 0.085 * q * (3 / s.n), g = 0.075 * q * (3 / s.n), d = 0.3 * t; b.add(ramp(lattice(q, s.n, m, g, d, 0.05 * q, Math.min(0.045, 0.014 * q)), TRS(0, 0, 0), ...GOLD), M);
  const core = rbox(q * 1.02, q * 1.01, 0.46 * t, 0.1 * t, 3); b.add(ramp(core, TRS(0, q / 2, -d - 0.23 * t + 0.001), ...CORE), M); b.add(ramp(rbox(q, q, 0.3 * t, 0.04 * q, 3), TRS(0, q / 2, -0.88 * t), ...GOLD), M);
  outline(b.build(parent, true), 0.004, 1, [0, 0, 1]); { const s2 = new Bat(); strips(s2, q, s.n, m, g, -0.006, M, new THREE.Matrix4(), "#ffc940"); s2.build(parent, false, NOINK); } const f = new THREE.Mesh(new THREE.PlaneGeometry(q * 0.95, q * 0.95), FIELD); f.position.set(0, q / 2, -d + 0.006); f.receiveShadow = true; f.layers.set(NOINK); parent.add(f);
};
/** a letter tile: three drawings (crisp, pale, grey) are mixed on one canvas; eyes only in the close-up */
const TPX = 300;
const mixC = (a: string, b: string, c: string, k: number) => "#" + (k < 0.5 ? new THREE.Color(a).lerp(new THREE.Color(b), k * 2) : new THREE.Color(b).lerp(new THREE.Color(c), k * 2 - 1)).getHexString();
class Tiles {
  g = new THREE.Group(); private t: { g: THREE.Group; d: Dyn; side: THREE.MeshLambertMaterial }[] = [];
  constructor(parent: THREE.Object3D) { for (const ch of WORD) { const g = new THREE.Group(), d = new Dyn(TPX, Math.round(TPX * 1.3)), side = dynMat("#d98a1a"), z = SIGN.tile, w = z * 1.0, bx = new THREE.Mesh(rbox(z, z, 0.12, 0.05, 3), side); bx.castShadow = true; outline([bx], 0.002, 0.9); const f = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 1.3), new THREE.MeshBasicMaterial({ map: d.tex, transparent: true, fog: false })); f.position.set(0, w * 0.15, 0.064); f.layers.set(NOINK); f.renderOrder = 2; g.add(bx, f); this.g.add(g); this.t.push({ g, d, side }); void ch; } parent.add(this.g); }
  update(f: number, LK: LookDef) {
    const k = Math.round(fadeAt(f) * 24) / 24, T = tilesAt(f); this.t.forEach((q, i) => {
      const t = T[i]; q.g.position.set(t.x, t.y + SIGN.tile * 0.5 * t.sq, 0.16 + t.z); q.g.rotation.z = -t.r; q.g.scale.set(1 - 0.7 * t.sq, 1 + t.sq, 1);
      const ck = 1 - 0.55 * k, bg = mixC("#ffc62a", "#ffeab0", "#aab2cc", k), hi = mixC("#ffe684", "#fff6da", "#c4cbe0", k), ink = mixC("#3a1052", "#6a4a7a", "#6e7596", k); q.side.color.set(mixC("#d9811a", "#d8b478", "#7f88a8", k)); void ck; ((q.g.children[1] as THREE.Mesh).material as THREE.MeshBasicMaterial).color.setRGB(...LK.sign);
      q.d.set(`${k}|${t.eyes ? [t.look[0].toFixed(2), t.look[1].toFixed(2), t.lid.toFixed(2)].join() : ""}`, (g) => { const W = TPX, y0 = W * 0.3, r = W * 0.1; g.beginPath(); g.roundRect(2, y0 + 2, W - 4, W - 4, r); g.fillStyle = bg; g.fill(); g.save(); g.clip(); g.fillStyle = hi; g.fillRect(0, y0, W, W * 0.13); g.restore();
        g.font = `900 ${W * 0.86}px ${FONT}`; g.textAlign = "center"; g.textBaseline = "alphabetic"; g.fillStyle = ink; const ch = WORD[i], wd = Math.min(1, (W * 0.8) / g.measureText(ch).width); g.save(); g.translate(W / 2, y0 + W * 0.815); g.scale(wd, 1); g.fillText(ch, 0, 0); g.restore();
        if (t.eyes) { const p = new Pen(g); for (const s of [-1, 1]) { g.save(); g.translate(W / 2 + s * W * 0.17, y0 - W * 0.05); g.scale(1.9, 1.9); eye(p, { wide: 1, happy: 0, look: t.look, wet: 0 }, t.lid, 0, bg, 1); g.restore(); } } });
    });
  }
}
class WaffleM {
  g = new THREE.Group(); private body = new THREE.Group(); private blank?: THREE.Group; private sg = new THREE.Group(); private tiles?: Tiles; stick?: Sticker;
  constructor(parent: THREE.Object3D, public s: Slab, public i: number) {
    waffle(this.body, s); this.g.add(this.body);
    if (s.sign) { const y = s.q + SIGN.h / 2 - 0.03, b = new Bat(); blk(b, -SIGN.w / 2, SIGN.w / 2, y - SIGN.h / 2, y + SIGN.h / 2, -0.34, 0.06, [P.plumDk, P.plum], 0.1, cleanMat(), 4); outline(b.build(this.sg, true), 0.004); const c = new Bat(); blk(c, -SIGN.w / 2 + 0.07, SIGN.w / 2 - 0.07, y - SIGN.h / 2 + 0.07, y + SIGN.h / 2 - 0.07, 0.0, 0.075, "#7a34a0", 0.03); c.build(this.sg, false, NOINK); this.tiles = new Tiles(this.sg); this.tiles.g.position.y = y; this.g.add(this.sg); }
    if (i === BOARD) { // the board without its meaning
      const B = (this.blank = new THREE.Group()), q = s.q, t = TH * q, b = new Bat(); b.add(ramp(rbox(q * 1.02, q * 1.01, t * 0.9, 0.06, 4), TRS(0, q / 2, -t * 0.45), "#8f97b6", "#c0c7de"), cleanMat()); outline(b.build(B, true), 0.004);
      const T = canvasTex("wfBlank", 1024, 1024, (g) => { const G = g.createLinearGradient(0, 0, 0, 1024); G.addColorStop(0, "#ccd3e6"); G.addColorStop(1, "#aeb6d0"); g.fillStyle = G; g.fillRect(0, 0, 1024, 1024); g.lineWidth = 16; g.strokeStyle = "#8d96b6"; g.beginPath(); g.roundRect(46, 46, 932, 932, 60); g.stroke(); g.fillStyle = "#4a4f74"; for (let k = 0; k < 3; k++) { g.beginPath(); g.roundRect(104 + k * 98, 336, 70, 70, 18); g.fill(); } sign(g, "?", 490, 292, 320, "#4a4f74", "#4a4f74", 0); }); const m = new THREE.Mesh(card(q * 0.97, q * 0.97, 0.12), dynMat("#ffffff", cardUV(T, q * 0.97))); m.position.set(0, q / 2, BLANK_Z - 0.004); m.receiveShadow = true; m.layers.set(NOINK); fixUV(m.geometry, q * 0.97); B.add(m); this.g.add(B); this.stick = new Sticker(this.g, q); }
    this.g.position.set(s.p[0], 0, s.p[1]); this.g.rotation.order = "YXZ"; parent.add(this.g);
  }
  set(o: SlabS, f: number, LK: LookDef) {
    this.g.visible = o.on; if (!o.on) return; const s = this.s, t = TH * s.q, a = s.yaw * RAD, bl = this.i === BOARD && blankAt(f); this.g.rotation.set(o.tip - (Math.PI / 2) * o.open, a, o.rock); this.g.scale.set(1 - 0.45 * o.sq, 1 + o.sq, 1);
    // (it turns about its lower front edge when it tips forward, about its lower back edge when it falls open)
    const dz = o.open > 0 ? -t * (1 - Math.cos((o.open * Math.PI) / 2)) : 0, dy = o.open > 0 ? t * Math.sin((o.open * Math.PI) / 2) * 0.86 : 0; this.g.position.set(s.p[0] + Math.sin(a) * dz, o.y + dy - 0.02, s.p[1] + Math.cos(a) * dz); this.body.visible = !bl; if (this.blank) this.blank.visible = bl; this.tiles?.update(f, LK);
    if (this.stick) { const q = stickerAt(f); this.stick.set(q.on && q.space === "board" ? q : null, LK); }
  }
}
const cardUV = (t: THREE.Texture, _q: number) => t;
const fixUV = (g: THREE.BufferGeometry, q: number) => { const p = g.getAttribute("position"), uv = g.getAttribute("uv") as THREE.BufferAttribute; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / q + 0.5, p.getY(i) / q + 0.5); };
/** the six pictures of the card */
const faceTex = (k: Face) => canvasTex("wfCard" + k, 640, 640, (g) => {
  g.fillStyle = "#fff6e0"; g.fillRect(0, 0, 640, 640); g.fillStyle = "#ff6f5e"; g.fillRect(0, 0, 640, 640); g.beginPath(); g.roundRect(44, 44, 552, 552, 50); g.fillStyle = "#fff6e0"; g.fill(); g.lineWidth = 12; g.strokeStyle = INK; g.stroke();
  if (k !== "pillow") { sign(g, k, 320, 344, 470, "#5a2378", INK, 0.05); return; }
  // THE NEW PICTURE: a square pillow, four soft corners, one seam
  const c = (r: number, d: number) => { g.beginPath(); const A = [[-r, -r], [r, -r], [r, r], [-r, r]]; g.moveTo(-r * 0.96, -r * 1.0); for (let i = 0; i < 4; i++) { const [x0, y0] = A[i], [x1, y1] = A[(i + 1) % 4], mx = (x0 + x1) / 2, my = (y0 + y1) / 2; g.quadraticCurveTo(mx * d, my * d, x1, y1); } g.closePath(); };
  g.save(); g.translate(320, 322); g.lineJoin = "round"; c(212, 0.8); g.fillStyle = "#4aa8f4"; g.fill(); g.save(); g.clip(); g.fillStyle = "#86ccff"; g.beginPath(); g.ellipse(-60, -90, 190, 130, -0.5, 0, 7); g.fill(); g.fillStyle = "#2c78d8"; g.fillRect(-230, 128, 460, 120); g.restore(); c(212, 0.8); g.lineWidth = 18; g.strokeStyle = INK; g.stroke(); g.lineWidth = 9; g.lineCap = "round"; g.strokeStyle = INK; for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { g.beginPath(); g.moveTo(sx * 176, sy * 176); g.quadraticCurveTo(sx * 146, sy * 138, sx * 112, sy * 124); g.stroke(); } g.restore();
});
export class Isle {
  root = new THREE.Group(); private w: WaffleM[]; private low: WaffleM; private lid = new THREE.Group(); private cardG = new THREE.Group(); private face: THREE.MeshLambertMaterial; private rocks: THREE.Mesh[]; private sea: Clouds; private rim: Glows; private stick: Sticker; private pod = new THREE.Group();
  constructor() {
    const R = this.root, F = FLOOR, M = cleanMat();
    // ---- the floor
    { const b = new Bat(), g = new THREE.Group(), L = lattice(F.q, F.n, F.m, F.g, F.d + 0.03, 0.5, 0.035); L.translate(0, -F.q / 2, 0); L.rotateX(-Math.PI / 2); b.add(ramp(L, new THREE.Matrix4(), P.gold, P.gold), M); outline(b.build(g, true), 0.004, 1, [0, 1, 0]); { const s2 = new Bat(); strips(s2, F.q, F.n, F.m, F.g, -0.006, M, new THREE.Matrix4().makeRotationX(-Math.PI / 2).multiply(TRS(0, -F.q / 2, 0)), P.gold); s2.build(g, false, NOINK); } const c = new Bat(); blk(c, -F.q / 2 - 0.12, F.q / 2 + 0.12, -F.th * 0.62, -F.d - 0.028, -F.q / 2 - 0.12, F.q / 2 + 0.12, CORE, 0.4, M, 4); blk(c, -F.q / 2, F.q / 2, -F.th, -F.th * 0.5, -F.q / 2, F.q / 2, [P.goldDk, P.gold], 0.5, M, 4); outline(c.build(g, false), 0.01); const f = new THREE.Mesh(new THREE.PlaneGeometry(F.q * 0.985, F.q * 0.985, 24, 24), FIELD_F); f.rotation.x = -Math.PI / 2; f.position.y = -F.d - 0.012; f.receiveShadow = true; f.layers.set(NOINK); g.add(f); R.add(g); }
    this.w = SLABS.map((s, i) => new WaffleM(R, s, i)); this.low = new WaffleM(R, SLABS[0], 0);
    // ---- the podium: broad square steps in mint and coral
    { const b = new Bat(), p = POD, g = this.pod; blk(b, -p.w - 0.1, p.w + 0.1, -0.2, 0.2, -p.d - 0.1, p.d + 0.1, ["#d8483c", P.coral], 0.05, M, 4); blk(b, -p.w, p.w, 0.12, p.h - 0.08, -p.d, p.d, ["#1f9c96", P.mint], 0.05, M, 4); blk(b, -p.w - 0.06, p.w + 0.06, p.h - 0.12, p.h, -p.d - 0.06, p.d + 0.06, "#fff2cc", 0.04, M, 4); outline(b.build(g, true), 0.004); g.position.set(p.x, 0, p.z); R.add(g); }
    // ---- the card
    { const b = new Bat(), s = CARD.s, g = this.cardG; b.add(ramp(rbox(s, s, 0.09, 0.04, 4), TRS(0, 0, 0), "#e8503e", "#ff7a66"), M); outline(b.build(g, true), 0.003); this.face = dynMat("#ffffff", faceTex("1")); for (const k of [1, -1]) { const m = new THREE.Mesh(card(s * 0.93, s * 0.93, 0.05), this.face); fixUV(m.geometry, s * 0.93); m.position.z = 0.0475 * k; if (k < 0) m.rotation.x = Math.PI; m.layers.set(NOINK); g.add(m); } R.add(g); }
    // ---- the lid
    { waffle(this.lid, { p: [0, 0], yaw: 0, q: 1, n: 3, sign: false, F: 0 }); this.lid.traverse((o) => { (o as THREE.Mesh).castShadow = false; }); R.add(this.lid); this.rim = new Glows(R, [{ p: new THREE.Vector3(), s: 1 }], 0.2, true); }
    // ---- far tables of rock, the clouds
    { const b = new Bat(); for (const [az, d, w, y, h, dp] of [[-150, 120, 34, 2.5, 26, 24], [-172, 170, 46, 8, 40, 30], [165, 95, 26, -3, 20, 20], [150, 180, 60, 11, 46, 30], [128, 110, 36, 0.5, 24, 24], [104, 150, 52, 7, 40, 34], [84, 100, 30, -2, 22, 22], [-48, 190, 60, 3, 40, 30], [-88, 120, 34, -1, 26, 24], [-18, 170, 50, 4, 36, 30], [30, 130, 40, 0, 30, 26]] as number[][]) { const x = Math.sin(az * RAD) * d, z = Math.cos(az * RAD) * d, bb = new Bat(); void bb; b.add(ramp(rbox(w, h, dp, 1.6, 4), TRS(x, y - h / 2, z, az * RAD), "#e8965a", P.butter), M); b.add(ramp(rbox(w * 0.6, h * 0.24, dp * 0.6, 1.4, 4), TRS(x + w * 0.1, y + h * 0.05, z, az * RAD), "#f4b05c", "#ffe89a"), M); } this.rocks = b.build(R, false); outline(this.rocks, 0.05, 0.8); }
    const bk: Bank[] = []; for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2 + 0.3 * hash2(i, 5), d = 20 + (i % 4) * 22 + 12 * hash2(i, 6); bk.push({ p: [Math.sin(a) * d, -5.4 - 0.075 * d - 1.5 * hash2(i, 7), Math.cos(a) * d], w: 14 + 0.3 * d + 6 * hash2(i, 8), s: i }); } this.sea = new Clouds(R, bk); this.stick = new Sticker(R, SLABS[BOARD].q);
  }
  update(f: number, LK: LookDef) {
    const id = shotAt(f).id; untone(LK.fog[0], INKFOG.c.value); INKFOG.r.value.set(LK.inkFog[0], LK.inkFog[1]); PALE.uPale.value = paleAt(f); const B = SLABS[BOARD], W = waveAt(f); PALE.uWv.value.set(B.p[0], B.p[1], W, W > 0 ? 1 - clamp01((W - 24) / 14) : 0);
    this.w.forEach((w, i) => w.set(slabAt(i, f), f, LK)); this.low.set({ on: lyingAt(f), y: 0, sq: 0, tip: 0, rock: 0, open: 1 }, f, LK);
    const l = lampAt(f), day = new THREE.Color(P.field), hot = new THREE.Color("#ffc45a"); for (const [m, k] of [[FIELD, 1], [FIELD_F, 0.0]] as [THREE.MeshLambertMaterial, number][]) { m.color.copy(day); m.emissive.copy(hot).multiplyScalar(1.05 * l * k); }
    const c = cardAt(f); this.cardG.position.set(POD.x, CARD.y + c.bob, POD.z); this.cardG.rotation.set(c.ry, id === 3 ? 38 * RAD : id === 5 ? 45 * RAD : 0, 0, "YXZ"); this.face.map = faceTex(c.face); this.cardG.visible = id === 1 || id === 3 || id === 5 || id === 21;
    // the lid stands in front of the sun, whatever the lens does
    const L = lidAt(f); this.lid.visible = L.on; if (L.on) { const C = camAt(id, f).pos, D = 90, a = (SUN.az + L.x) * RAD * -1, az = SUN.az * RAD - (L.x * RAD), el = (SUN.el + L.y) * RAD, s = 2 * D * Math.tan(8.2 * RAD), v = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)); void a; this.lid.position.set(C[0] + v.x * D, C[1] + v.y * D, C[2] + v.z * D); this.lid.lookAt(C[0], C[1], C[2]); this.lid.rotateZ(L.r); this.lid.translateY(-s / 2); this.lid.scale.set(s, s, s); }
    if (L.on) { const n = lampAt(f); this.rim.pos(0, this.lid.localToWorld(new THREE.Vector3(0, 0.5, -0.6)), this.lid.scale.x * 2.5); this.rim.col(0, new THREE.Color("#ff9a40"), 0.75 * n); this.rim.commit(n > 0.02); } else this.rim.commit(false);
    const st = stickerAt(f); this.stick.set(st.on && st.space === "world" ? st : null, LK);
    this.sea.look(LK.cl, LK.fog[0], [LK.fog[1], LK.fog[2]], keyDir({ sunAz: LK.sunAz, sunEl: Math.max(30, LK.sunEl) })); this.sea.lamp(new THREE.Vector3(), 1, 0); void glowMat;
  }
}
