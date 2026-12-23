// OWNER: lead (sets). THE ISLAND: one low warm rock with a flat top in an endless sea, a boxy hut made of crates, one clump of big broad leaves; far away a flat strip of coral sand. And everything the world does to show 11:11 there: the whale, the square clouds, the stars, the shells on the beach, the sun.
import * as THREE from "three";
import { Bat, TRS } from "./el_bat";
import { cleanMat, landMat, NOISE } from "./el_mat";
import { extrude, rbox, canvasTex } from "./el_pkit";
import { ramp, mixH } from "./el_skit";
import { NOINK } from "../bridge/ink";
import { untone } from "../bridge/shade";
import { camB, fromNdc } from "./el_cam";
import { Glows } from "./el_glow";
import { Sea, HeroWave } from "./el_sea";
import { Clocks } from "./el_clocks";
import { layTime, drawTime } from "./el_digits";
import { lookAtC } from "./el_ship";
import { hookSide, SEA, ROCK, LEDGE, EL_PAL as P, boxAt, boxesAt, whaleAt, cloudsAt, starsAt, sunAt, beachAt, hash2, shotAt, smooth, V3, loopT } from "./story";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
const H = hash2;
/** a flat-topped rock: the outline [x, z], its top and its foot; light on top, deep raspberry at the foot */
const rock = (b: Bat, pts: [number, number][], y0: number, y1: number, top: string, side: string, foot: string, hole?: [number, number, number, number], bev = 0.05) => {
  const s = new THREE.Shape(), n = pts.length, md = (a: [number, number], c: [number, number]) => [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2]; const m0 = md(pts[n - 1], pts[0]); s.moveTo(m0[0], -m0[1]);
  pts.forEach((p, i) => { const q = pts[(i + 1) % n], a = pts[(i + n - 1) % n], k = 0.72, e0 = [p[0] + (a[0] - p[0]) * (1 - k) * 0.5, p[1] + (a[1] - p[1]) * (1 - k) * 0.5], e1 = [p[0] + (q[0] - p[0]) * (1 - k) * 0.5, p[1] + (q[1] - p[1]) * (1 - k) * 0.5]; s.lineTo(e0[0], -e0[1]); s.quadraticCurveTo(p[0], -p[1], e1[0], -e1[1]); });
  if (hole) { const h = new THREE.Path(); h.moveTo(hole[0], -hole[2]); h.lineTo(hole[0], -hole[3]); h.lineTo(hole[1], -hole[3]); h.lineTo(hole[1], -hole[2]); h.closePath(); s.holes.push(h); }
  const g = extrude(s, y1 - y0, bev, 3); g.rotateX(-Math.PI / 2); g.translate(0, (y0 + y1) / 2, 0); g.computeVertexNormals();
  const N = g.getAttribute("normal"), Q = g.getAttribute("position"), A = new Float32Array(Q.count * 3), T = new THREE.Color(top), S = new THREE.Color(side), F = new THREE.Color(foot), c = new THREE.Color();
  for (let i = 0; i < Q.count; i++) { const u = Math.max(0, Math.min(1, (Q.getY(i) - y0) / (y1 - y0))), up = Math.max(0, N.getY(i)); c.copy(F).lerp(S, Math.min(1, u * 1.35)).lerp(T, up * up); A.set([c.r, c.g, c.b], i * 3); }
  g.setAttribute("color", new THREE.BufferAttribute(A, 3)); b.add(g, landMat());
};
/** ONE BIG BROAD LEAF: a wide blade that fans out of the rock (no trunk, no stalk), turned to the lens; a = its lean (rad from the vertical), curl = how far its end hangs */
const leaf = (b: Bat, at: V3, a: number, len: number, w: number, curl: number, c0: string, c1: string) => {
  const NU = 18, pos: number[] = [], col: number[] = [], idx: number[] = [], A = new THREE.Color(c0), B = new THREE.Color(c1), c = new THREE.Color(); let x = at[0], y = at[1];
  for (let i = 0; i <= NU; i++) { const u = i / NU, th = a + curl * u * u, dx = Math.sin(th), dy = Math.cos(th), W = w * Math.min(1, 0.42 + 2.6 * u) * Math.pow(Math.max(0, 1 - Math.pow(u, 5)), 0.5); for (let j = 0; j <= 4; j++) { const v = j / 2 - 1; pos.push(x + dy * v * W, y - dx * v * W, at[2] + 0.12 * u - 0.05 * Math.abs(v)); c.copy(A).lerp(B, Math.abs(v) < 0.1 ? 1 : v < 0 ? 0.62 : 0.3).lerp(B, 0.3 * u); col.push(c.r, c.g, c.b); } x += (dx * len) / NU; y += (dy * len) / NU; }
  for (let i = 0; i < NU; i++) for (let j = 0; j < 4; j++) { const p = i * 5 + j, e = p + 5; idx.push(p, p + 1, e, e, p + 1, e + 1); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals(); b.add(g, cleanMat());
};
/** the island (used for the real one and nothing else) */
export const buildRock = (b: Bat) => {
  const { x0, x1, z1, zb } = LEDGE;
  rock(b, [[x0 - 0.12, 0.5], [x0 + 0.1, z1 + 0.16], [-0.6, z1 + 0.1], [0.5, z1 + 0.2], [x1 - 0.1, z1 + 0.1], [x1 + 0.16, 0.2], [x1 + 0.06, zb + 0.4], [0.9, zb - 0.1], [-0.5, zb - 0.04], [x0 - 0.06, zb + 0.2]], SEA - 0.5, ROCK - 0.15, "#e07a72", "#b84a70", "#7c2a66", [-0.4, 0.4, -0.32, 0.34], 0.06);
  rock(b, [[x0 + 0.06, 0.4], [x0 + 0.3, z1 - 0.02], [-0.5, z1], [0.7, z1 + 0.02], [x1 - 0.24, z1 - 0.06], [x1, 0.1], [x1 - 0.1, zb + 0.5], [0.8, zb + 0.08], [-0.5, zb + 0.12], [x0 + 0.1, zb + 0.4]], ROCK - 0.17, ROCK, "#ffa48c", "#d05e74", "#a43e70", [-0.38, 0.38, -0.3, LEDGE.z0], 0.035);
};
export class Isle {
  root = new THREE.Group(); private set = new THREE.Group(); private lid = new THREE.Group(); private sea: Sea; private wave: HeroWave; private clocks: Clocks; private hero: Clocks;
  private whale = new THREE.Group(); private whaleEye: THREE.Mesh; private clouds: { m: THREE.Mesh; hx: number; hy: number; w: number; h: number; i: number }[] = []; private cloudG = new THREE.Group(); private stars: THREE.InstancedMesh; private small: THREE.InstancedMesh; private starGlow: Glows; private cells: { x: number; y: number; r: number; hx: number; hy: number }[] = [];
  private sun: THREE.Mesh; private sunGlow: Glows; private beach = new THREE.Group(); private beachU = { uE: { value: 0 }, uT: { value: 0 } }; private far = new THREE.Group(); private leaves = new THREE.Group(); private hut = new THREE.Group();
  constructor() {
    const R = this.root; R.add(this.set, this.whale, this.cloudG, this.beach, this.far); this.sea = new Sea(R); this.wave = new HeroWave(R); this.clocks = new Clocks(R, 40); this.hero = new Clocks(R, 2);
    // ---- the rock, its lid (only for the wide picture in which he stands on top)
    const b = new Bat(); buildRock(b); b.build(this.set, true);
    const l = new Bat(); rock(l, [[-0.6, -0.5], [-0.6, 0.45], [0.6, 0.45], [0.6, -0.5]], ROCK - 0.12, ROCK + 0.004, "#ffa48c", "#d05e74", "#a43e70", undefined, 0.01); l.build(this.lid, true); this.set.add(this.lid);
    // ---- THE HUT: five big crates and a slab of a roof
    const C = cleanMat(), h = new Bat(), crate = (x: number, y: number, z: number, w: number, hh: number, d: number, c: string, ry = 0) => { const m = TRS(x, y + hh / 2, z, ry); h.add(ramp(rbox(w, hh, d, 0.03, 3), m, mixH(c, "#5a2a6a", 0.28), c), C); for (const k of [-0.5, 0.5]) h.rbox(C, w * 0.94, 0.07, 0.03, 0.01, TRS(0, 0, 0).premultiply(TRS(0, k * (hh - 0.12), d / 2 + 0.004)).premultiply(m), mixH(c, "#fff0c0", 0.35), 2); };
    crate(-1.42, ROCK - 0.02, -1.42, 0.52, 0.5, 0.6, "#f0b04a", 0.04); crate(-0.88, ROCK - 0.02, -1.46, 0.5, 0.5, 0.6, "#e8923a", -0.05); crate(-1.44, ROCK + 0.48, -1.44, 0.5, 0.46, 0.56, "#35b6b0", -0.05); crate(-0.9, ROCK + 0.48, -1.46, 0.5, 0.46, 0.56, "#f2c25a", 0.06);
    h.add(ramp(rbox(1.36, 0.13, 0.86, 0.04, 3), TRS(-1.16, ROCK + 1.01, -1.42, 0, 0, 0.035), "#8a3a78", "#c8559a"), C); h.build(this.hut, true); this.set.add(this.hut);
    // ---- THE LEAVES: one clump of broad blades straight out of the rock
    const lf = new Bat(), O: V3 = [1.34, ROCK - 0.04, -1.3], G = ["#1c9a62", "#35b85c", "#189080", "#62cc55"];
    ([[-1.25, 0.62, 0.15, 0.5, 2, -0.1], [1.2, 0.62, 0.15, 0.5, 0, -0.08], [-0.72, 0.8, 0.17, 0.4, 0, 0], [0.72, 0.8, 0.17, 0.4, 2, 0.02], [-0.2, 0.9, 0.18, -0.25, 1, 0.08], [0.3, 0.84, 0.17, 0.3, 3, 0.14]] as number[][]).forEach(([a, len, w, cu, c, dz]) => leaf(lf, [O[0] + 0.1 * a, O[1], O[2] + dz], a, len, w, cu * Math.sign(a || 1), mixH(G[c], "#0c4a5a", 0.3), G[c])); lf.build(this.leaves, true); this.set.add(this.leaves);
    // ---- far away: two flat strips of coral sand with a low green hill of leaves
    const fb = new Bat(), isl = (x: number, z: number, w: number) => { fb.add(ramp(rbox(w, 1.6, 9, 0.7, 4), TRS(x, SEA + 0.1, z), "#ff7f7a", "#ffb49a"), C); fb.add(ramp(rbox(w * 0.52, 3.4, 6, 1.5, 4), TRS(x - w * 0.08, SEA + 1.2, z - 1), "#1f9a7a", "#52c46a"), C); fb.add(ramp(rbox(w * 0.26, 2.2, 6, 1, 4), TRS(x + w * 0.24, SEA + 0.9, z - 1), "#1c8a78", "#3fb566"), C); }; isl(-24, -120, 20); isl(58, -210, 34); fb.build(this.far);
    // ---- THE WHALE: a wide flat loaf of a whale, 11:11 painted on its side
    const ws = new THREE.Shape(); ws.moveTo(-3.0, -1.4); ws.lineTo(-3.0, 2.3); ws.bezierCurveTo(-3.0, 3.7, -2.1, 4.02, 0, 4.05); ws.bezierCurveTo(2.0, 4.08, 3.02, 3.7, 3.05, 2.3); ws.lineTo(3.05, -1.4); ws.closePath();
    const wb = new Bat(); wb.add(ramp(extrude(ws, 2.2, 0.34, 6), TRS(0, 0, 0), "#3a5ae0", "#5aa0f6"), C); const bl = new THREE.Shape(); bl.moveTo(-2.9, -1.4); bl.lineTo(-2.9, -0.06); bl.bezierCurveTo(-1.2, -0.32, 1.0, -0.3, 1.9, -0.02); bl.bezierCurveTo(2.3, 0.1, 2.75, 0.12, 3.2, 0.04); bl.lineTo(3.2, -1.4); bl.closePath(); wb.add(ramp(extrude(bl, 0.1, 0.03, 3), TRS(0, 0, 1.44), "#a8d8ff", "#dff2ff"), C); wb.build(this.whale, false);
    const pt = canvasTex("elWhale", 1400, 760, (g) => { drawTime(g, "11:11", 700, 380, { h: 640, w: 1290, on: "#fff3c4", ink: "#241f70", inkW: 24 }); }), pm = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.44), new THREE.MeshBasicMaterial({ map: pt, transparent: true, depthWrite: false, fog: false })); pm.position.set(0, 2.62, 1.46); pm.layers.set(NOINK); this.whale.add(pm);
    const ey = canvasTex("elWEye", 512, 512, (g) => { g.lineCap = "round"; g.fillStyle = "#fff"; g.strokeStyle = P.ink; g.lineWidth = 20; g.beginPath(); g.ellipse(256, 210, 118, 130, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#1c1433"; g.beginPath(); g.arc(224, 236, 72, 0, 7); g.fill(); g.fillStyle = "#fff"; g.beginPath(); g.arc(198, 204, 25, 0, 7); g.fill(); g.lineWidth = 24; g.beginPath(); g.moveTo(130, 60); g.quadraticCurveTo(250, 6, 370, 70); g.stroke(); g.lineWidth = 22; g.beginPath(); g.moveTo(120, 420); g.quadraticCurveTo(250, 500, 400, 410); g.stroke(); g.fillStyle = "rgba(255,130,180,0.7)"; g.beginPath(); g.ellipse(430, 350, 50, 34, 0, 0, 7); g.fill(); });
    this.whaleEye = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({ map: ey, transparent: true, depthWrite: false, fog: false })); this.whaleEye.position.set(2.12, 0.86, 1.47); this.whaleEye.layers.set(NOINK); this.whale.add(this.whaleEye);
    // ---- THE SQUARE CLOUDS (one card per piece of the digits)
    const L = layTime("11:11"); L.forEach(({ r }, i) => { const w = r[2] - r[0], hh = r[3] - r[1], big = hh > 0.3, map = canvasTex(`elCl${big ? "b" : "s"}${i % 3}`, 320, big ? 560 : 320, (g) => { const Wd = 320, Hh = big ? 560 : 320, q: [number, number, number, number][] = [[34, 34, Wd - 34, Hh - 34]]; const n = big ? 5 : 2; for (let k = 0; k < n; k++) { const y = 54 + ((Hh - 180) * k) / Math.max(1, n - 1), a = 14 + 12 * H(k, i), z = 80 + 22 * H(k, i + 3); q.push([12 + a * 0.4, y, 90, y + z], [Wd - 90, y + 16, Wd - 12 - a * 0.4, y + z + 12]); } q.push([70, 12, 190, 80], [150, 22, 270, 90], [60, Hh - 90, 200, Hh - 14], [170, Hh - 96, 280, Hh - 20]); const all = (dx: number, dy: number, c: string | CanvasGradient) => { g.fillStyle = c; for (const [a, b0, c0, d] of q) { g.beginPath(); g.roundRect(a + dx, b0 + dy, c0 - a, d - b0, 40); g.fill(); } }; all(0, 0, "#8a9cf0"); g.globalCompositeOperation = "source-atop"; const gr = g.createLinearGradient(0, 0, 0, Hh); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.7, "#fff6f2"); gr.addColorStop(1, "#ffdfe6"); all(-14, -26, gr); g.globalCompositeOperation = "source-over"; }); const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, fog: false })); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; this.cloudG.add(m); this.clouds.push({ m, hx: (r[0] + r[2]) / 2 - L.w / 2, hy: 0.5 - (r[1] + r[3]) / 2, w, h: hh, i }); });
    // ---- THE STARS: 11:11 = chunky square stars, plus a quiet sprinkle that stays where it is
    for (const { r } of L) { const w = r[2] - r[0], hh = r[3] - r[1], nx = 2, ny = hh > 0.3 ? 4 : 2; for (let a = 0; a < nx; a++) for (let c = 0; c < ny; c++) { const k = this.cells.length; this.cells.push({ x: r[0] + ((a + 0.5) * w) / nx - L.w / 2, y: 0.5 - r[1] - ((c + 0.5) * hh) / ny, r: w / nx, hx: (H(k, 1) - 0.5) * 2.0, hy: 0.62 - H(k, 2) * 0.95 }); } }
    const sg = new THREE.ShapeGeometry(((): THREE.Shape => { const s = new THREE.Shape(), a = 0.5, q = 0.2; s.moveTo(-a + q, -a); s.lineTo(a - q, -a); s.quadraticCurveTo(a, -a, a, -a + q); s.lineTo(a, a - q); s.quadraticCurveTo(a, a, a - q, a); s.lineTo(-a + q, a); s.quadraticCurveTo(-a, a, -a, a - q); s.lineTo(-a, -a + q); s.quadraticCurveTo(-a, -a, -a + q, -a); return s; })());
    const im = (n: number) => { const m = new THREE.InstancedMesh(sg, new THREE.MeshBasicMaterial({ fog: false, transparent: true, depthWrite: false }), n); m.setColorAt(0, new THREE.Color("#fff")); m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 1; R.add(m); return m; }; this.stars = im(this.cells.length); this.small = im(46);
    this.starGlow = new Glows(R, Array.from({ length: 6 }, () => ({ p: V(0, 0, 0), s: 1 })), 0.3, true);
    // ---- THE SUN: one plain disc, one soft glow
    this.sun = new THREE.Mesh(new THREE.CircleGeometry(1, 72), new THREE.MeshBasicMaterial({ fog: false, toneMapped: false })); this.sun.layers.set(NOINK); this.sun.frustumCulled = false; R.add(this.sun); this.sunGlow = new Glows(R, [{ p: V(0, 0, 0), s: 1 }], 0.3, true);
    // ---- THE BEACH of shot 2 (30 m along): coral sand, the sheet of water that draws back, 11:11 laid out in flat square shells
    const bm = new THREE.ShaderMaterial({ uniforms: { ...this.beachU, s0: { value: untone("#ff9c86", new THREE.Color()) }, s1: { value: untone("#ffbd9c", new THREE.Color()) }, wt: { value: untone("#d8646e", new THREE.Color()) }, a0: { value: untone("#58ded2", new THREE.Color()) }, a1: { value: untone("#18a8bc", new THREE.Color()) }, lp: { value: untone("#f4fffa", new THREE.Color()) } }, vertexShader: "varying vec3 w; void main(){ vec4 q = modelMatrix * vec4( position, 1.0 ); w = q.xyz; gl_Position = projectionMatrix * viewMatrix * q; }", fragmentShader: `uniform vec3 s0, s1, wt, a0, a1, lp; uniform float uE, uT; varying vec3 w; ${NOISE}
void main(){ vec2 p = w.xz - vec2( 30.0, 0.0 ); float n = gn( p * vec2( 1.5, 1.0 ) + 4.0 ), e = uE + 0.16 * ( n - 0.5 ) + 0.05 * sin( p.x * 3.0 + uT ), d = p.y - e;
  vec3 c = mix( s0, s1, smoothstep( 0.35, 0.65, gn( p * vec2( 0.8, 2.6 ) + 11.0 ) ) * 0.8 ); float wet = 1.0 - smoothstep( 0.5, 0.62, p.y + 0.1 * n ); c = mix( c, mix( c, wt, 0.42 ), wet );
  float f = 0.012; vec3 aq = mix( a0, a1, smoothstep( 0.0, -1.7, d + 0.2 * n ) ); aq = mix( aq, lp, 0.35 * smoothstep( 0.52, 0.6, gn( p * vec2( 2.2, 4.0 ) + uT * 0.3 ) ) ); c = mix( c, c * vec3( 0.72, 0.62, 0.78 ), ( 1.0 - smoothstep( 0.0, 0.05, d - 0.03 ) ) * step( 0.0, d ) ); c = mix( aq, c, smoothstep( -f, f, d ) ); c = mix( c, lp, smoothstep( -0.1 - f, -0.1 + f, d ) * ( 1.0 - smoothstep( -f, f, d ) ) ); gl_FragColor = vec4( c, 1.0 ); }` });
    const sp = new THREE.Mesh(new THREE.PlaneGeometry(40, 60), bm); sp.rotation.x = -Math.PI / 2; sp.position.set(30, 0, -14); sp.layers.set(NOINK); sp.frustumCulled = false; this.beach.add(sp);
    const sb = new Bat(), kx = 0.82, kz = 1.3, SC = ["#fff8e8", "#ffffff", "#fff0cc", "#fff8e8"]; L.forEach(({ r }, i) => { const w = (r[2] - r[0]) * kx, hh = (r[3] - r[1]) * kz, ny = hh > 0.3 * kz ? 3 : 2; for (let a = 0; a < 2; a++) for (let c = 0; c < (ny === 3 ? 3 : 1); c++) { const rows = ny === 3 ? 3 : 1, sw = w / 2, sh = hh / rows, k = i * 7 + a * 3 + c; sb.add(ramp(rbox(sw * 0.96, 0.05, sh * 0.96, 0.02, 3), TRS(30 + ((r[0] - L.w / 2) * kx) + (a + 0.5) * sw, 0.022, -0.02 + (r[1] - 0.5) * kz + (c + 0.5) * sh, 0.05 * (H(k, 2) - 0.5)), mixH(SC[k % 4], "#e0a0a0", 0.25), SC[k % 4]), C); } }); sb.build(this.beach, true);
  }
  update(id: number, f: number, cam: THREE.PerspectiveCamera, sea: string[]) {
    const hk = hookSide(f), sid = hk ? 1 : id, s2 = sid === 2, M = new THREE.Matrix4(), q = cam.quaternion, col = new THREE.Color(), night = sid === 5 || sid === 6; void shotAt;
    this.set.visible = !s2; this.far.visible = !s2; this.beach.visible = s2; this.sea.mesh.visible = !s2; this.lid.visible = sid === 5; this.hut.visible = !(sid === 20 || sid === 21);
    this.leaves.rotation.z = 0.02 * Math.sin(2 * Math.PI * loopT(f) * 12); this.leaves.position.set(0, 0, 0);
    const S = sunAt(f), B = camB(hk ? 1 : id, f); this.sun.visible = !!S; if (S) { const D = 2400, p = fromNdc(B, S.x * 2 - 1, 1 - 2 * S.y, D), r = S.r * D * B.th * 0.5625; this.sun.position.set(...p); this.sun.quaternion.copy(q); this.sun.scale.setScalar(r); const k = sid === 7 ? smooth((f - 160) / 12) : 0; (this.sun.material as THREE.MeshBasicMaterial).color.set("#fff0a0").lerp(col.set("#ffd05a"), sid === 7 ? 0.5 + 0.5 * k : 0).multiplyScalar(1.02); this.sunGlow.pos(0, V(p[0], p[1], p[2]).lerp(V(...B.C), 0.02), r * (sid === 7 ? 4.2 : 5)); this.sunGlow.col(0, col.set(k > 0.5 ? "#ff6a8a" : "#ffc060"), sid === 7 ? 0.42 : 0.5); } this.sunGlow.commit(!!S);
    const gl: [number, number, number] = sid === 7 ? [0, 0.17, 0.95] : night ? [0, 0.1, 0.34] : S ? [(S.x * 2 - 1) * B.th * 0.5625, 0.09, 0.5] : [0.3, 0.12, 0.25];
    if (!s2) this.sea.update(f, sea, cam.position, gl, [(LEDGE.x0 + LEDGE.x1) / 2, (LEDGE.zb + LEDGE.z1 + 0.1) / 2, 1.8, 1.56]); this.wave.update(f);
    // ---- the boxes
    this.clocks.begin(); if (!s2) for (const o of boxesAt(f)) this.clocks.put({ p: o.p, e: [0, o.yaw, o.rot], s: o.s, sq: o.sq, col: P.shells[o.col], time: "11:11" }); this.clocks.end();
    const o = boxAt(f); this.hero.begin(); if (o.on) this.hero.put({ p: o.p, e: [0, o.yaw, o.rot], s: o.s, sq: o.sq, col: "#ff5a5f", time: "11:11", glow: 0.75 + 0.35 * o.glow }); this.hero.end();
    // ---- the whale
    const w = whaleAt(f); this.whale.visible = w.on; if (w.on) { this.whale.position.set(0.0, SEA + 0.5 - 2.9 * (1 - w.up), -5.2); this.whale.scale.setScalar(0.62); this.whale.rotation.z = w.tilt; this.whaleEye.scale.y = 1; const W = 3.86; void W; }
    // ---- the clouds
    const ck = cloudsAt(f); this.cloudG.visible = ck > 0; if (ck > 0) { const cb = camB(4, f), D = 500, hh = 0.232, K = hh * 2 * D * cb.th, cy = 0.262; for (const c of this.clouds) { const d = 1 - ck, side = c.hx < 0 ? -1 : 1, px = c.hx * K + side * d * K * (0.8 + 0.7 * H(c.i, 1)), py = c.hy * K + d * K * 0.5 * (H(c.i, 2) - 0.4), p = fromNdc(cb, px / (D * cb.th * 0.5625), 1 - 2 * cy + py / (D * cb.th), D); c.m.position.set(...p); c.m.quaternion.copy(q); c.m.scale.set(c.w * K * 1.2, c.h * K * 1.1, 1); } const tint = lookAtC(f); for (const c of this.clouds) (c.m.material as THREE.MeshBasicMaterial).color.set(tint); }
    // ---- the stars
    const st = starsAt(f); this.stars.visible = this.small.visible = night; if (night) {
      const sb = camB(id, id === 5 ? 128 : f), D = 900, hh = id === 5 ? 0.25 : 0.222, cy = id === 5 ? 0.275 : 0.262, K = hh * 2 * D * sb.th, W2 = D * sb.th * 0.5625, at = (x: number, y: number) => V(...fromNdc(sb, x / W2, 1 - 2 * cy + y / (D * sb.th), D));
      this.cells.forEach((c, i) => { const h = H(i, 5), k = smooth((st.k - 0.35 * h) / 0.65), bow = Math.sin(Math.PI * k) * K * 0.14 * (h - 0.5), p = at(c.x * K * k + c.hx * W2 * 0.95 * (1 - k) + bow, c.y * K * k + (c.hy - (1 - 2 * cy)) * D * sb.th * (1 - k) + bow), z = c.r * K * (0.24 + 0.68 * k); M.compose(p, q, V(z, z, z)); this.stars.setMatrixAt(i, M); this.stars.setColorAt(i, col.set("#fff2a8").lerp(new THREE.Color("#ffe04a"), k * 0.7).multiplyScalar(0.9 + 0.22 * (st.shine - 1) + 0.06 * Math.sin(f * 0.2 + i))); }); this.stars.instanceMatrix.needsUpdate = true; this.stars.instanceColor!.needsUpdate = true;
      for (let i = 0; i < 46; i++) { const x = (H(i, 21) - 0.5) * 2.2 * W2, y = (0.98 - 1.02 * H(i, 22)) * D * sb.th - (1 - 2 * cy) * D * sb.th, z = D * sb.th * (0.006 + 0.007 * H(i, 23)), away = Math.max(Math.abs(x) / (1.02 * K), Math.abs(y) / (0.62 * K)); const k = away < 1 ? 1 - st.k : 1; M.compose(at(x, y), q, V(z * k, z * k, z * k)); this.small.setMatrixAt(i, M); this.small.setColorAt(i, col.set(i % 4 ? "#cfe0ff" : "#ffd0ea").multiplyScalar(0.72)); } this.small.instanceMatrix.needsUpdate = true; this.small.instanceColor!.needsUpdate = true;
      const X = [-0.82, -0.42, 0.42, 0.82, 0, 0]; for (let i = 0; i < 6; i++) { this.starGlow.pos(i, i < 4 ? at(X[i] * K, 0) : at(0, (i === 4 ? 0.25 : -0.25) * K), K * (i < 4 ? 1.5 : 0.8)); this.starGlow.col(i, col.set("#ffb84a"), 0.3 * st.k * st.shine); }
    } this.starGlow.commit(night);
    if (s2) { const b = beachAt(f); this.beachU.uE.value = b.edge; this.beachU.uT.value = f * 0.2; }
  }
}
