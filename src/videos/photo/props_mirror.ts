// OWNER: agent b (props). MIRRORS + PORTRAITS. Frame = one ornate gold frame (a broad band with round pearls, coral inner ring, a big shell crown) around an outline. HookMirror (WALK), SideMirror,
// SpinMirror (BOOTH M2: a double-sided coin inside its frame: front = the mirror image, back = the true one; story m2Spin turns it), Portrait M (ornate mirror frame) + P (white photo paper).
import * as THREE from "three";
import { Batch, extrude, rbox, sph, T, hotMat, canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { drawSpark } from "./cast_pic";
import { paperPhoto } from "./props_print";
import { PicTex, picEdge, picGeo } from "./props_pic";
import { WALK, BOOTH, STAGE, M_HOOK, M_SIDE, M2, PORT, PLINTH_TOP, EG_PAL as P, Pic, picAt, m2Spin, litAt, portJolt, shotAt, k1, clamp01, COUNTER, BEAT } from "./story";
const HOT = new THREE.Color("#ffd36a");
/** crown: "both" = shells at the top + bottom; "low" = none at the top (the hook text sits there): the bottom one + two on the lower flanks */
export const ornate = (parent: THREE.Object3D, shape: Pic["shape"], w: number, h: number, u: number, col = P.gold, inner = P.coral, crown: "both" | "low" = "both") => {
  const b = new Batch(0.3), band = (g0: number, g1: number, d: number, z: number, c: string, k: "paint" | "gloss", bv = 0.012) => { const s = new THREE.Shape(picEdge(shape, w, h, g1)); s.holes.push(new THREE.Path(picEdge(shape, w, h, g0).reverse())); b.add(T(extrude(s, d, bv), 0, 0, z), c, k); };
  // the carved moulding: dark undercut, broad gold band, a raised inner bead, the coral ring, a thin bright lip on the glass
  band(0.2 * u, 0.232 * u, 0.09, -0.02, P.goldDk, "paint"); band(0.05 * u, 0.205 * u, 0.11, 0, col, "gloss", 0.022); band(0.062 * u, 0.082 * u, 0.14, 0.006, P.goldHi, "gloss", 0.008); band(0.004, 0.056 * u, 0.15, 0.008, inner, "gloss", 0.014); band(-0.006, 0.01, 0.15, 0.0, P.goldHi, "gloss", 0.004);
  // carved flowers + leaves: a round pearl, then two leaves that lean toward each other, all the way round; round scallops on the outer rim
  const E = picEdge(shape, w, h, 0.142 * u, 720); let L = 0; for (let i = 0; i < E.length; i++) L += E[i].distanceTo(E[(i + 1) % E.length]);
  const walk = (E0: THREE.Vector2[], tot: number, n: number, off: number, fn: (x: number, y: number, a: number, i: number) => void) => { const st = tot / n; let acc = -off * st, k = 0; for (let i = 0; i < E0.length && k < n; i++) { const p = E0[i], q = E0[(i + 1) % E0.length], l = p.distanceTo(q); while (acc + l >= k * st && k < n) { const v = l > 0 ? Math.max(0, (k * st - acc) / l) : 0; fn(p.x + (q.x - p.x) * v, p.y + (q.y - p.y) * v, Math.atan2(q.y - p.y, q.x - p.x), k); k++; } acc += l; } };
  const n = Math.round(L / (0.235 * u)); walk(E, L, n, 0, (x, y) => { b.add(sph(0.046 * u, x, y, 0.045, 1, 1, 0.45, 16), P.goldDk, "paint"); b.add(sph(0.035 * u, x, y, 0.064, 1, 1, 0.7, 16), "#fff6d8", "gloss"); });
  walk(E, L, n, 0.5, (x, y, a) => { for (const s of [-1, 1]) b.add(T(sph(0.05 * u, 0, 0, 0, 1, 0.42, 0.42, 14), x + Math.cos(a) * s * 0.032 * u, y + Math.sin(a) * s * 0.032 * u, 0.052, 0, 0, a + s * 0.62), P.goldHi, "gloss"); });
  const O = picEdge(shape, w, h, 0.212 * u, 720); let LO = 0; for (let i = 0; i < O.length; i++) LO += O[i].distanceTo(O[(i + 1) % O.length]); walk(O, LO, Math.round(LO / (0.105 * u)), 0.25, (x, y) => b.add(sph(0.049 * u, x, y, 0.0, 1, 1, 0.85, 14), col, "gloss"));
  const shell = (x: number, y: number, rot: number, s: number) => { const c = Math.cos(rot), q = Math.sin(rot), P2 = (dx: number, dy: number): [number, number] => [x + dx * c - dy * q, y + dx * q + dy * c]; for (const i of [-3, 3, -2, 2, -1, 1, 0]) { const a = i * 0.37, [X, Y] = P2(Math.sin(a) * 0.19 * s, Math.cos(a) * 0.12 * s); b.add(T(sph(0.12 * s, 0, 0, 0, 0.72, 1.3, 0.42, 20), X, Y, 0.045 + 0.011 * (3 - Math.abs(i)), 0, 0, rot - a), i % 2 ? P.pink : col, "gloss"); } const [X, Y] = P2(0, -0.03 * s); b.add(sph(0.075 * s, X, Y, 0.12, 1.25, 0.8, 0.6, 20), P.goldHi, "gloss"); b.add(sph(0.048 * s, X, Y, 0.16, 1, 1, 0.7, 18), P.coral, "gloss"); };
  if (crown === "both") { shell(0, h / 2 + 0.18 * u, 0, u); shell(0, -h / 2 - 0.17 * u, Math.PI, 0.72 * u); }
  else { shell(0, -h / 2 - 0.17 * u, Math.PI, 0.95 * u); for (const s of [-1, 1]) { const a = -Math.PI / 2 + s * 0.98, q = picEdge(shape, w, h, 0.16 * u, 720).reduce((m, p) => (Math.abs(Math.atan2(p.y, p.x) - a) < Math.abs(Math.atan2(m.y, m.x) - a) ? p : m)); shell(q.x, q.y, a - Math.PI / 2, 0.62 * u); } }
  b.build(parent);
};
export class HookMirror {
  g = new THREE.Group(); private pic = new PicTex(M_HOOK.w, M_HOOK.h, 840); private side: PicTex[] = [];
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.position.set(...WALK); const m = new THREE.Group(); m.position.set(...M_HOOK.c); this.g.add(m); m.add(new THREE.Mesh(picGeo("oval", M_HOOK.w, M_HOOK.h), this.pic.mat)); ornate(m, "oval", M_HOOK.w, M_HOOK.h, 1, P.gold, P.coral, "low");
    for (const q of M_SIDE) { const s = new THREE.Group(); s.position.set(...q.c); this.g.add(s); const t = new PicTex(q.w, q.h, 200); s.add(new THREE.Mesh(picGeo(q.shape, q.w, q.h), t.mat)); ornate(s, q.shape, q.w, q.h, 0.9, P.mint, P.gold); this.side.push(t); }
  }
  update(f: number) { this.g.visible = shotAt(f).place === "walk"; if (!this.g.visible) return; const p0 = picAt("hook", f), p = p0;   // (the raccoon stays whole inside the glass)
    this.pic.set(p, f, 1.02); this.side.forEach((t) => t.set({ ...p0, id: "m2", actors: [] }, 0, 0.95)); }
}
/** soft round light (additive, NOINK) */
const glow = (parent: THREE.Object3D, hex: string, flat = false) => { const map = canvasTex("phSoft", 256, 256, (g) => { const q = g.createRadialGradient(128, 128, 0, 128, 128, 128); for (let i = 0; i <= 12; i++) { const u = i / 12; q.addColorStop(u, `rgba(255,255,255,${(0.5 + 0.5 * Math.cos(u * Math.PI)) ** 1.6})`); } g.fillStyle = q; g.fillRect(0, 0, 256, 256); }), m = new THREE.MeshBasicMaterial({ map, color: hex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false, opacity: 0 }), o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); if (flat) o.rotation.x = -Math.PI / 2; o.layers.set(NOINK); o.frustumCulled = false; o.renderOrder = 6; parent.add(o); return { o, m }; };
/** star sparkles round the frame when the turned world clicks in: [x, y (from the mirror's centre), frame, size] */
const STARS: [number, number, number, number][] = [[0.42, 0.93, 294, 0.34], [-0.42, -0.86, 296, 0.3], [0.66, 0.42, 298, 0.24], [0.16, -0.92, 300, 0.24], [0.7, -0.1, 303, 0.2]];
export class SpinMirror {
  g = new THREE.Group(); private coin = new THREE.Group(); private a = new PicTex(M2.w, M2.h, 800); private b = new PicTex(M2.w, M2.h, 800); private rim = hotMat("#d8fbff", 0.7); private halo; private core; private edge; private sweep; private floor; private pool; private st: { o: THREE.Mesh; m: THREE.MeshBasicMaterial }[]; private lights = new THREE.Group();
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.position.set(BOOTH[0] + M2.c[0], BOOTH[1] + M2.c[1], BOOTH[2] + M2.c[2]); ornate(this.g, "round", M2.w + 0.05, M2.h + 0.05, 0.9); this.g.add(this.coin);
    // THE COIN: thick glass (a glowing polished edge between two thin gold lips), a world on each side
    const TH = 0.1, G = picGeo("round", M2.w, M2.h), A = new THREE.Mesh(G, this.a.mat), B = new THREE.Mesh(G, this.b.mat); A.position.z = TH / 2 + 0.004; B.position.z = -TH / 2 - 0.004; B.rotation.y = Math.PI; this.coin.add(A, B);
    const rg = extrude(new THREE.Shape(picEdge("round", M2.w, M2.h, -0.002)), TH - 0.02, 0.012), rim = new THREE.Mesh(rg, this.rim); rim.frustumCulled = false; this.coin.add(rim);
    const r = new Batch(0.4); for (const s of [-1, 1]) { const S = new THREE.Shape(picEdge("round", M2.w, M2.h, 0.012)); S.holes.push(new THREE.Path(picEdge("round", M2.w, M2.h, -0.014).reverse())); r.add(T(extrude(S, 0.022, 0.006), 0, 0, (s * TH) / 2), P.goldHi, "gloss"); } r.build(this.coin);
    const s = new Batch(0.25); s.add(rbox(0.8, 0.74, 0.5, 0.05, 5), P.violet); s.add(T(rbox(0.86, 0.1, 0.56, 0.03, 4), 0, 0.36, 0), P.gold, "gloss"); for (let i = 0; i < 4; i++) { const x = -0.285 + i * 0.19, c = i % 2 ? P.teal : P.pink; s.add(T(rbox(0.172, 0.5, 0.04, 0.09, 5), x, -0.02, 0.25), P.gold, "gloss"); s.add(T(rbox(0.14, 0.46, 0.05, 0.08, 5), x, -0.02, 0.262), i % 2 ? "#8a6cf0" : "#b08cff"); s.add(T(rbox(0.09, 0.09, 0.05, 0.025, 5), x, -0.03, 0.285, 0, 0, Math.PI / 4), c, "gloss"); s.add(sph(0.034, x, -0.03, 0.315, 1, 1, 0.5, 16), P.goldHi, "gloss"); } for (let i = 0; i < 6; i++) s.add(sph(0.068, -0.34 + i * 0.136, 0.3, 0.262, 1, 0.85, 0.3, 18), i % 2 ? P.cream : P.coral); const S = s.build(this.g); S.forEach((o) => { o.position.y = 0.36 - M2.c[1]; o.position.x = -0.1; });   // (its solid foot, mostly behind the counter)
    this.halo = glow(this.g, "#ffa040"); this.halo.o.position.set(0, 0, -0.42); this.core = glow(this.g, "#ffe6b0"); this.edge = glow(this.g, "#ffb040"); this.core.o.position.set(0, 0, -0.2);
    parent.add(this.lights); this.lights.position.set(...BOOTH); this.sweep = glow(this.lights, "#ffae50"); this.floor = glow(this.lights, "#ffd890", true); this.pool = glow(this.lights, "#ffb870", true);
    const map = canvasTex("phStar", 256, 256, (g) => drawSpark(g, 118, 118, 96, 1)); this.st = STARS.map(([x, y]) => { const m = new THREE.MeshBasicMaterial({ map, transparent: true, alphaTest: 0.35, fog: false, toneMapped: false }), o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); o.layers.set(NOINK); o.renderOrder = 8; o.position.set(x, y, 0.3); this.g.add(o); return { o, m }; });
  }
  update(f: number) {
    const on = shotAt(f).place === "booth"; this.g.visible = this.lights.visible = on; if (!on) return; const a = m2Spin(f); this.coin.rotation.y = a; this.a.set(picAt("m2", f), f, 1.02); if (f >= BEAT.spin0 && f < 311) this.b.set(picAt("m2true", f), f, 1.02);
    const w = f - BEAT.spin1; this.g.rotation.z = w > -3 && w < 14 ? 0.022 * Math.exp(-Math.max(0, w) / 4) * Math.sin((w + 3) * 0.9) : 0;
    // THE FLIP: the glass edge heats up, a warm halo opens behind the frame (peak ON 290), one soft round light sweeps from the mirror over BEAN and along the counter + the boards
    const k = f >= 270 && f < 311 ? k1(f, [[279, 0], [286, 0.55], [BEAT.flip, 1], [294, 0.8], [306, 0.12], [311, 0]]) : 0; this.rim.color.set("#c8f6ff").lerp(HOT, k).multiplyScalar(0.72 + 2.6 * k);
    this.halo.m.opacity = 0.8 * k; this.halo.o.scale.set(1.7 + 0.8 * k, 2.3 + 0.9 * k, 1); this.core.m.opacity = 0.8 * k * Math.abs(Math.sin(a)); this.core.o.position.x = 0.1 * Math.cos(a); this.core.o.scale.set(0.95, 2.4, 1); this.edge.m.opacity = 1.0 * k * Math.abs(Math.sin(a)); this.edge.o.position.set(-0.5 * M2.w * Math.cos(a), 0, 0.5 * M2.w * Math.sin(a) + 0.07); this.edge.o.scale.set(0.95, 2.35, 1);
    const u = clamp01((f - 287) / 17), e = 1 - (1 - u) * (1 - u), s = f >= 287 && f < 305 ? Math.sin(Math.PI * Math.pow(u, 0.75)) : 0; this.sweep.m.opacity = 0.17 * s; this.sweep.o.position.set(-0.7 + 1.75 * e, 1.35 - 0.25 * e, -0.7); this.sweep.o.scale.set(1.25, 1.9, 1);
    this.floor.m.opacity = 0.42 * s; this.floor.o.position.set(-0.75 + 1.7 * e, COUNTER.top + 0.012, 0.42); this.floor.o.scale.set(1.3, 0.62, 1); this.pool.m.opacity = 0.75 * k; this.pool.o.position.set(M2.c[0] + 0.25, 0.02, -0.75); this.pool.o.scale.set(2.4, 1.3, 1);
    this.st.forEach(({ o, m }, i) => { const [, , f0, z] = STARS[i], d = (f - f0) / 9, q = d > 0 && d < 1 && f < 311 ? Math.sin(Math.PI * Math.pow(d, 0.7)) : 0; o.visible = q > 0.02; m.opacity = 1; o.scale.setScalar(Math.max(0.001, z * q)); o.rotation.z = 0.35 * (1 - d); });
  }
}
export class Portraits {
  g = new THREE.Group(); private P = (["M", "P"] as const).map((side) => ({ side, n: new THREE.Group(), pic: new PicTex(PORT.w, PORT.h, 720) }));
  constructor(parent: THREE.Object3D) {
    parent.add(this.g); this.g.position.set(...STAGE);
    for (const q of this.P) { this.g.add(q.n); const M = q.side === "M", im = new THREE.Mesh(picGeo("oval", PORT.w, PORT.h), q.pic.mat); const b = new Batch(0.3), foot = PORT.y - PORT.h / 2 - PLINTH_TOP;
      if (M) { q.n.add(im); ornate(q.n, "oval", PORT.w, PORT.h, 0.78); b.add(rbox(0.9, 0.16, 0.4, 0.07, 4), P.goldDk).translate(0, -PORT.h / 2 - foot + 0.08, 0); }
      else { const m = 0.1, H = PORT.h + m + foot - 0.02, n = new THREE.Group(); n.position.set(0, (m - foot + 0.02) / 2, 0.05); q.n.add(n); paperPhoto(n, PORT.w + 2 * m, H, PORT.w, PORT.h, -(m - foot + 0.02) / 2, q.pic.mat, 0.05, 0.03); }   // (the SAME paper photo as the print)
      b.build(q.n); }
  }
  update(f: number) { this.g.visible = shotAt(f).place === "stage"; if (!this.g.visible) return; for (const q of this.P) { const M = q.side === "M", j = portJolt(q.side, f); q.n.position.set(M ? PORT.xM : PORT.xP, PORT.y - 0.5 * j, PORT.z); q.n.scale.set(1 - 0.5 * j, 1 + j, 1); q.pic.set(picAt(M ? "portM" : "portP", f), f, 0.36 + 0.68 * Math.min(1.12, litAt(q.side, f))); } }
}
