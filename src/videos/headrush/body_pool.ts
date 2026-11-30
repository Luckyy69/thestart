// OWNER: agent b (interior). THE LEG POOL (a municipal water park "LEGS"): tiled basin + coping with "DEEP END: ANKLES", the
// glossy blood-red water (rises with poolLevel, wobbles, cannonball splash crown on bodyAt.splash), the round "LEGS" life-ring
// plaque (the portal 0 landing), the measuring-jug "1 LITER" level gauge, a chrome ladder, inflatable rings + a blood-cell
// rubber duck; and THE WATER SLIDE (an open yellow switchback half-pipe from the heart deck into the pool: SLIDE_CURVE).
// All coordinates LOCAL to BODY (body.ts offsets them).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { twoTone } from "../bridge/shade";
import { rep } from "../bridge/paint";
import { POOL, RING_L, RING_D, W, bodyAt, neckAt, HEART_DECK } from "./story";
import { Batch, tmat, pmat, boxG, cylY, cylZ, torusZ, sph, rod3, sweep } from "./body_mat";
import * as X from "./body_tex";
import { lerp, cl01, TAU } from "./body_kit";

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** the pool water's rest rise (m above POOL.water - 0.3) at (id,t): 0 -> 0.3 on "1 LITER" (id 2), 0.3 (id 4 start) draining to 0.12 on the shoot */
export const poolRise = (id: number, t: number) => (id === 2 ? 0.3 * bodyAt(id, t).pool : id === 4 ? 0.3 * (1 - 0.6 * neckAt(id, t).shoot) : 0.3);
/** the cannonball splash centre (local to BODY, water surface): right under where the slide launches the cells */
export const SPLASH_L: [number, number, number] = [0.35, POOL.water, -1.6];
/** the WATER SLIDE centreline (LOCAL to BODY): from the boarding platform on the heart deck's left edge it runs behind the tube
 *  elevator (z <= -1.95), then COILS 4 loops round a central pole over the pool's left half (a clockwise "stadium" helix,
 *  legs along z at x -1.42 / -0.58, loop apex at the back wall side), and launches the cells HORIZONTALLY (+x) just above the water. */
const COIL = { cx: -1.0, cz: -1.4, a: 0.42, h: 0.22, y0: 4.42, pitch: 0.95, loops: 4 };
const stadium = (w: number) => {
  // w in [0,1): start at the BACK apex heading +x, clockwise seen from above: back arc (right half), right leg (+z), front arc, left leg (-z), back arc (left half)
  const { cx, cz, a, h } = COIL, Ls = 4 * h + 2 * Math.PI * a, d = ((w % 1) + 1) % 1 * Ls, q = Math.PI * a / 2;
  if (d < q) { const th = d / a; return V(cx + a * Math.sin(th), 0, cz - h - a * Math.cos(th)); }                         // back arc, right half: apex -> right leg's back end
  if (d < q + 2 * h) return V(cx + a, 0, cz - h + (d - q));                                                              // right leg toward the camera (+z)
  if (d < q + 2 * h + Math.PI * a) { const th = (d - q - 2 * h) / a; return V(cx + a * Math.cos(th), 0, cz + h + a * Math.sin(th)); } // front arc
  if (d < q + 4 * h + Math.PI * a) return V(cx - a, 0, cz + h - (d - q - 2 * h - Math.PI * a));                          // left leg away (-z)
  const th = (d - q - 4 * h - Math.PI * a) / a; return V(cx - a * Math.cos(th), 0, cz - h - a * Math.sin(th));            // back arc, left half
};
export const SLIDE_PTS: THREE.Vector3[] = (() => {
  const P = [V(-2.42, HEART_DECK + 0.22, -1.9), V(-2.0, 4.8, -1.97), V(-1.55, 4.6, -2.02)];
  const n = Math.round(COIL.loops * 26);
  for (let i = 0; i <= n; i++) { const w = i / 26, p = stadium(w); P.push(V(p.x, COIL.y0 - COIL.pitch * w + 0.0, p.z)); }
  const yEnd = COIL.y0 - COIL.pitch * COIL.loops;
  P.push(V(-0.55, yEnd - 0.08, -2.04), V(-0.1, yEnd - 0.18, -2.04), V(0.3, yEnd - 0.24, -2.04), V(0.52, yEnd - 0.26, -2.04));
  return P;
})();
export const SLIDE_CURVE = new THREE.CatmullRomCurve3(SLIDE_PTS, false, "centripetal");
export const SLIDE_R = 0.25;
export { COIL };

export class PoolProp {
  root = new THREE.Group();
  private water: THREE.Mesh; private wg: THREE.PlaneGeometry; private wmap: THREE.Texture; private wbase: Float32Array;
  private drops: THREE.InstancedMesh; private crown: THREE.Mesh[] = []; private rings: THREE.Mesh[] = [];
  private floaters: THREE.Object3D[] = []; private crownM: THREE.Mesh;
  private jugFill: THREE.Mesh; private jugFlag: THREE.Object3D; private m4 = new THREE.Matrix4(); private q = new THREE.Quaternion(); private e = new THREE.Euler();
  constructor() {
    const R = this.root, B = new Batch(), P = POOL, cx = (P.x0 + P.x1) / 2, cz = (P.z0 + P.z1) / 2, w = P.x1 - P.x0, d = P.z1 - P.z0;
    // ---- the tiled basin (5 inward faces, DoubleSide: the ink pass sees both) ----
    const tile = (rx: number, ry: number) => tmat(rep(X.poolTileTex(), rx, ry), "gloss", 0.18, { side: THREE.DoubleSide });
    const wall = (gw: number, gh: number, x: number, y: number, z: number, rotY: number, rotX = 0) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(gw, gh), tile(gw / 0.96, gh / 0.96)); m.position.set(x, y, z); m.rotation.set(rotX, rotY, 0); m.receiveShadow = true; m.frustumCulled = false; R.add(m); return m;
    };
    const hDeep = 0 - P.deep;
    wall(w, hDeep, cx, P.deep + hDeep / 2, P.z0, 0);                      // back wall (faces +z)
    wall(d, hDeep, P.x0, P.deep + hDeep / 2, cz, Math.PI / 2);            // left wall (faces +x)
    wall(d, hDeep, P.x1, P.deep + hDeep / 2, cz, -Math.PI / 2);           // right wall (faces -x)
    wall(w, hDeep, cx, P.deep + hDeep / 2, P.z1, Math.PI);                // front wall (faces -z)
    wall(w, d, cx, P.deep, cz, 0, -Math.PI / 2);                          // floor
    // ---- the coping: a raised tiled lip all round (so it stays visible whether or not the deck is cut), with the painted front strip ----
    const lip = 0.06, cw = 0.16;
    B.add(boxG(w + cw * 2, lip, cw, cx, lip / 2, P.z0 - cw / 2), "#f6e8cc", "gloss");
    B.add(boxG(cw, lip, d, P.x0 - cw / 2, lip / 2, cz), "#f6e8cc", "gloss"); B.add(boxG(cw, lip, d, P.x1 + cw / 2, lip / 2, cz), "#f6e8cc", "gloss");
    const front = new THREE.Mesh(new THREE.BoxGeometry(w + cw * 2, lip, cw * 1.25), [pmat("gloss"), pmat("gloss"), tmat(X.copingTex(), "gloss", 0.12), pmat("gloss"), pmat("gloss"), pmat("gloss")].map((m, i) => (i === 2 ? m : m)));
    (front.geometry as THREE.BufferGeometry).setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array((front.geometry.getAttribute("position").count) * 3).fill(0.97), 3));
    front.position.set(cx, lip / 2, P.z1 + cw * 0.62); front.castShadow = front.receiveShadow = true; front.frustumCulled = false; R.add(front);
    // ---- the water ----
    this.wmap = rep(X.waterRedTex(), 3.4, 1.6);
    this.wg = new THREE.PlaneGeometry(w - 0.02, d - 0.02, 34, 16); this.wg.rotateX(-Math.PI / 2);
    this.wbase = new Float32Array(this.wg.getAttribute("position").array as ArrayLike<number> as Float32Array);
    this.water = new THREE.Mesh(this.wg, twoTone(new THREE.MeshPhongMaterial({ map: this.wmap, color: "#ffd8dc", specular: new THREE.Color(1, 0.9, 0.9), shininess: 110, emissive: new THREE.Color(0.2, 0.02, 0.05) })));
    this.water.position.set(cx, P.water - 0.3, cz); this.water.receiveShadow = true; this.water.frustumCulled = false; R.add(this.water);
    // ---- the "LEGS" life-ring plaque (centre == RING_L, facing +z) + the real life ring in front ----
    const [rx, ry, rz] = RING_L, pr = RING_D / 2;
    const plaque = new THREE.Mesh(new THREE.CircleGeometry(pr, 64), tmat(X.ringPlaqueTex(), "gloss", 0.2)); plaque.position.set(rx, ry, rz); plaque.frustumCulled = false; R.add(plaque);
    const tor = torusZ(pr * 0.82, pr * 0.14, rx, ry, rz + 0.045, 96, 20), pc = tor.getAttribute("position"), cols = new Float32Array(pc.count * 3), nT = 96 + 1;
    for (let k = 0; k < pc.count; k++) { const i = k % nT, red = Math.floor((i / 96) * 16) % 2 === 0; cols[k * 3] = red ? 0.93 : 0.98; cols[k * 3 + 1] = red ? 0.2 : 0.96; cols[k * 3 + 2] = red ? 0.2 : 0.9; }
    tor.setAttribute("color", new THREE.BufferAttribute(cols, 3));
    const torM = new THREE.Mesh(tor, pmat("gloss")); torM.castShadow = true; torM.frustumCulled = false; R.add(torM);
    for (let k = 0; k < 4; k++) { const a = (k * TAU) / 4 + Math.PI / 4, hx = rx + Math.cos(a) * pr * 0.82, hy = ry + Math.sin(a) * pr * 0.82; B.add(torusZ(pr * 0.09, pr * 0.016, hx, hy, rz + 0.045 + pr * 0.15, 20, 6), "#2a2a30", "rubber"); }
    for (const [dx, dy] of [[-0.19, 0.19], [0.19, 0.19], [-0.19, -0.19], [0.19, -0.19]]) B.add(cylZ(0.012, 0.03, rx + dx, ry + dy, rz + 0.018, 8), "#d9a63a", "brass");
    // ---- the measuring-jug level gauge (a tall glass jug on the front-right deck): scale + red column + a "1 LITER" flag ----
    const jx = 1.5, jz = -0.26, jy0 = 0.02, jh = 1.0;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(0.2, jh + 0.18), tmat(X.jugScaleTex(), "paint", 0.3)); back.position.set(jx, jy0 + (jh + 0.18) / 2, jz - 0.05); back.frustumCulled = false; R.add(back);
    B.add(rbox2(0.26, 0.06, 0.2, jx, jy0 + 0.03, jz - 0.05), "#8a5a3a", "paint"); B.add(rbox2(0.26, 0.05, 0.2, jx, jy0 + jh + 0.19, jz - 0.05), "#8a5a3a", "paint");
    B.add(rod3([jx - 0.115, jy0, jz + 0.04], [jx - 0.115, jy0 + jh + 0.2, jz + 0.04], 0.012, 8), "#d9a63a", "brass"); B.add(rod3([jx + 0.115, jy0, jz + 0.04], [jx + 0.115, jy0 + jh + 0.2, jz + 0.04], 0.012, 8), "#d9a63a", "brass");
    this.jugFill = new THREE.Mesh(new THREE.BoxGeometry(0.13, 1, 0.05), twoTone(new THREE.MeshPhongMaterial({ color: "#e0283e", specular: new THREE.Color(0.8, 0.7, 0.7), shininess: 90, emissive: new THREE.Color(0.2, 0.0, 0.03) })));
    this.jugFill.position.set(jx, jy0, jz - 0.0); this.jugFill.frustumCulled = false; R.add(this.jugFill);
    this.jugFlag = new THREE.Group();
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.094), tmat(X.jugLabelTex(), "paint", 0.3, { side: THREE.DoubleSide })); flag.position.set(-0.2, 0, 0); this.jugFlag.add(flag);
    const arrow = new THREE.Mesh(tintG(new THREE.ConeGeometry(0.04, 0.08, 3), "#ffffff"), pmat("paint")); arrow.rotation.z = Math.PI / 2; this.jugFlag.add(arrow);
    this.jugFlag.position.set(jx - 0.1, jy0, jz + 0.07); this.jugFlag.children.forEach((c) => { c.frustumCulled = false; }); R.add(this.jugFlag);
    // ---- a chrome ladder at the front-right rim ----
    for (const lx of [0.9, 1.12]) {
      const c = new THREE.CatmullRomCurve3([V(lx, -0.85, -0.75), V(lx, -0.3, -0.74), V(lx, 0.35, -0.7), V(lx, 0.62, -0.6), V(lx, 0.62, -0.44), V(lx, 0.36, -0.38), V(lx, 0.07, -0.38)]);
      B.add(new THREE.TubeGeometry(c, 40, 0.018, 8), "#e8eef4", "chrome");
    }
    for (const y of [-0.55, -0.25, 0.08, 0.3]) B.add(rod3([0.9, y, y > 0 ? -0.71 : -0.74], [1.12, y, y > 0 ? -0.71 : -0.74], 0.012, 6), "#e8eef4", "chrome");
    // ---- floaters: two inflatable rings + a blood-cell rubber duck ----
    const ringG = (R0: number, c0: string, c1: string) => { const t = new THREE.TorusGeometry(R0, R0 * 0.34, 14, 40); t.rotateX(Math.PI / 2); const p = t.getAttribute("position"), cc = new Float32Array(p.count * 3), co0 = new THREE.Color(c0), co1 = new THREE.Color(c1); for (let k = 0; k < p.count; k++) { const i = k % 41, cc2 = Math.floor((i / 40) * 12) % 2 ? co1 : co0; cc[k * 3] = cc2.r; cc[k * 3 + 1] = cc2.g; cc[k * 3 + 2] = cc2.b; } t.setAttribute("color", new THREE.BufferAttribute(cc, 3)); return t; };
    const fl = (g: THREE.BufferGeometry, x: number, z: number) => { const o = new THREE.Group(); const m = new THREE.Mesh(g, pmat("gloss")); m.castShadow = true; m.frustumCulled = false; o.add(m); o.position.set(x, P.water, z); R.add(o); this.floaters.push(o); return o; };
    fl(ringG(0.26, "#ff7ab0", "#fff4f8"), -0.9, -1.9); fl(ringG(0.22, "#44d6a8", "#f2fff9"), 0.62, -1.96);
    const duck = fl(sph(0.0001), 1.22, -1.74);
    const body = new THREE.LatheGeometry(Array.from({ length: 22 }, (_, i) => { const r = (0.24 * i) / 21, u = r / 0.24; return new THREE.Vector2(r, 0.03 + 0.1 * Math.sqrt(Math.max(0, 1 - u * u)) * (0.4 + 0.6 * Math.pow(u, 0.9))); }).concat(Array.from({ length: 22 }, (_, i) => { const r = 0.24 - (0.24 * i) / 21, u = r / 0.24; return new THREE.Vector2(r, -(0.03 + 0.1 * Math.sqrt(Math.max(0, 1 - u * u)) * (0.4 + 0.6 * Math.pow(u, 0.9)))); })), 28);
    const dB = new Batch();
    dB.add(body, "#ee2f44", "gloss"); dB.add(sph(0.1, 0, 0.17, 0.1), "#ee2f44", "gloss"); dB.add(sph(0.035, 0, 0.19, 0.2, 1.5, 0.7, 1.2, 8), "#ffb52e", "gloss");
    for (const sx of [-1, 1]) { dB.add(sph(0.028, sx * 0.05, 0.22, 0.17, 1, 1, 0.6, 8), "#ffffff", "gloss"); dB.add(sph(0.013, sx * 0.05, 0.225, 0.19, 1, 1, 0.6, 6), "#1a1a22", "gloss"); }
    dB.add(sph(0.05, 0, 0.1, -0.22, 0.8, 1.2, 1.5, 8), "#ee2f44", "gloss");
    dB.build(duck);
    B.build(R);
    // ---- splash: a crown of red droplets (instanced) + 2 expanding NOINK ripple rings ----
    this.drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), twoTone(new THREE.MeshPhongMaterial({ color: "#ff4458", specular: new THREE.Color(1, 0.9, 0.9), shininess: 90, emissive: new THREE.Color(0.25, 0.02, 0.05) })), 42);
    this.drops.frustumCulled = false; this.drops.visible = false; R.add(this.drops);
    const cp = [[0.5, 0], [0.62, 0.0], [0.7, 0.22], [0.86, 0.55], [1.0, 1.0], [0.9, 1.0], [0.78, 0.6], [0.62, 0.3], [0.5, 0.06]].map(([r, y]) => new THREE.Vector2(r, y));
    const lg = new THREE.LatheGeometry(cp, 30), lp = lg.getAttribute("position"), NP = cp.length;
    for (let k = 0; k < lp.count; k++) { const i = Math.floor(k / NP), sp = 0.55 + 0.9 * ((i * 7) % 5 === 0 ? 1 : 0.35 + 0.4 * ((i * 13) % 7) / 7); if (lp.getY(k) > 0.9) lp.setY(k, lp.getY(k) * sp); }
    lg.computeVertexNormals();
    this.crownM = new THREE.Mesh(lg, twoTone(new THREE.MeshPhongMaterial({ color: "#ff3c52", specular: new THREE.Color(1, 0.85, 0.85), shininess: 100, emissive: new THREE.Color(0.28, 0.02, 0.06), side: THREE.DoubleSide })));
    this.crownM.frustumCulled = false; this.crownM.visible = false; R.add(this.crownM);
    for (let i = 0; i < 2; i++) {
      const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 56), new THREE.MeshBasicMaterial({ color: "#ffd8dc", transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide }));
      m.rotation.x = -Math.PI / 2; m.layers.set(NOINK); m.frustumCulled = false; m.visible = false; R.add(m); this.rings.push(m);
    }
    void lerp; void cl01;
  }
  update(id: number, t: number, f: number) {
    const lvl = poolRise(id, t), P = POOL, wy = P.water - 0.3 + lvl;
    this.water.position.y = wy;
    // gentle wobble (vertex y) + scrolling ripples; bigger right after the splash
    const tau = id === 2 ? t - (W.legs - 0.02) : -1, amp = 0.012 + (tau > 0 ? 0.05 * Math.exp(-tau * 2.2) : 0);
    const p = this.wg.getAttribute("position") as THREE.BufferAttribute, b = this.wbase;
    const sx = SPLASH_L[0] - (P.x0 + P.x1) / 2, sz = SPLASH_L[2] - (P.z0 + P.z1) / 2;
    for (let i = 0; i < p.count; i++) {
      const x = b[i * 3], z = b[i * 3 + 2];
      let y = Math.sin(x * 3.1 + t * 2.4) * Math.cos(z * 2.6 - t * 1.9) * amp;
      if (tau > 0) { const r = Math.hypot(x - sx, z - sz); y += 0.07 * Math.exp(-tau * 1.8) * Math.sin(r * 11 - tau * 9) * Math.exp(-r * 0.9) * (tau < 0.15 ? tau / 0.15 : 1); }
      p.setY(i, y);
    }
    p.needsUpdate = true; this.wg.computeVertexNormals();
    this.wmap.offset.set((t * 0.02) % 1, (t * 0.012) % 1);
    // the jug gauge column
    const fh = Math.max(0.02, 0.06 + 0.9 * ((lvl + 0.3 - 0.0) / 0.6) * 0.0 + 0.9 * (lvl / 0.3)); // 0.06 .. 0.96
    this.jugFill.scale.y = fh; this.jugFill.position.y = 0.02 + fh / 2 + 0.02;
    this.jugFlag.position.y = 0.04 + fh + 0.02 + 0.0;
    // floaters bob
    this.floaters.forEach((o, i) => { o.position.y = wy + 0.045 + Math.sin(t * 1.7 + i * 2.1) * 0.012; o.rotation.set(Math.sin(t * 1.3 + i) * 0.04, Math.sin(t * 0.5 + i * 3) * 0.3, Math.cos(t * 1.1 + i) * 0.04); });
    // splash crown
    const vis = tau > 0 && tau < 1.2;
    this.drops.visible = vis; this.rings.forEach((r) => (r.visible = vis));
    { const u = cl01(tau / 0.55), on = tau > 0 && tau < 0.55; this.crownM.visible = on; if (on) { const rad = 0.16 + 0.5 * Math.sqrt(u), h = 0.3 * Math.sin(Math.PI * Math.min(1, u * 1.05)) ** 0.8; this.crownM.position.set(SPLASH_L[0], wy - 0.02, SPLASH_L[2]); this.crownM.scale.set(rad, Math.max(0.001, h), rad * 0.9); } }
    if (vis) {
      for (let i = 0; i < 42; i++) {
        const a = (i / 42) * TAU + (i % 3) * 0.4, sp = 0.5 + 0.5 * ((i * 37) % 11) / 11, k = i % 6 === 0 ? 1 : 0, ud = 1.9 + 1.4 * sp + 0.5 * k, lat = 0.35 + 0.8 * sp;
        const x = SPLASH_L[0] + Math.cos(a) * lat * tau * 0.9, z = SPLASH_L[2] + Math.sin(a) * lat * tau * 0.55, y = wy + ud * tau - 4.6 * tau * tau, s = (0.028 + 0.02 * ((i * 13) % 5) / 5) * cl01(1.1 - tau) * (y > wy - 0.02 ? 1 : 0);
        this.e.set(0, 0, 0); this.q.setFromEuler(this.e); this.m4.compose(new THREE.Vector3(x, y, z), this.q, new THREE.Vector3(s, s * (1.2 + 0.35 * Math.abs(ud - 9.2 * tau) * 0.5), s)); this.drops.setMatrixAt(i, this.m4);
      }
      this.drops.instanceMatrix.needsUpdate = true;
      this.rings.forEach((r, i) => { const u = cl01((tau - i * 0.18) / 0.9); r.visible = u > 0 && u < 1; r.position.set(SPLASH_L[0], wy + 0.012, SPLASH_L[2]); r.scale.set(0.15 + 1.2 * u, 0.15 + 0.8 * u, 1); r.scale.y = r.scale.x; (r.material as THREE.MeshBasicMaterial).opacity = 0.7 * (1 - u); });
    }
    void f;
  }
}
const tintG = (g: THREE.BufferGeometry, hex: string) => { const c = new THREE.Color(hex), n = g.getAttribute("position").count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; } g.setAttribute("color", new THREE.BufferAttribute(a, 3)); return g; };
const rbox2 = (w: number, h: number, d: number, x: number, y: number, z: number) => boxG(w, h, d, x, y, z);

/** the slide mesh (open half-pipe, yellow, banked into the coil), the central pole + arms, the top platform + WHEEE sign */
export const buildSlide = (R: THREE.Object3D) => {
  const B = new Batch(), r0 = SLIDE_R, r1 = SLIDE_R + 0.03, prof: [number, number][] = [];
  for (let i = 0; i <= 14; i++) { const a = Math.PI + (Math.PI * i) / 14; prof.push([Math.cos(a) * r0, Math.sin(a) * r0 * 0.92 + 0.03]); }
  for (let i = 14; i >= 0; i--) { const a = Math.PI + (Math.PI * i) / 14; prof.push([Math.cos(a) * r1, Math.sin(a) * r1 * 0.95 + 0.015]); }
  const ctr = V(COIL.cx, 0, COIL.cz), tmp = new THREE.Vector3();
  const upFn = (p: THREE.Vector3) => { tmp.set(ctr.x - p.x, 0, ctr.z - p.z); const k = p.y < 4.5 && p.x > -1.9 ? 0.0 : 0; tmp.setLength(0.24 * (p.y < 4.5 && Math.hypot(p.x - ctr.x, p.z - ctr.z) < 0.9 ? 1 : 0)); void k; return new THREE.Vector3(tmp.x, 1, tmp.z).normalize(); };
  const NSEG = 560, g = sweep(SLIDE_CURVE, NSEG, prof, true, undefined, upFn);
  const pc = g.getAttribute("position"), cc = new Float32Array(pc.count * 3), m = prof.length, L = SLIDE_CURVE.getLength();
  for (let k = 0; k < pc.count; k++) { const i = Math.floor(k / m), inner = (k % m) < 15, band = Math.floor((i / NSEG) * L / 0.42) % 2 === 0; const c = inner ? (band ? [1, 0.86, 0.22] : [1, 0.76, 0.1]) : band ? [1, 0.8, 0.16] : [0.98, 0.5, 0.18]; cc[k * 3] = c[0]; cc[k * 3 + 1] = c[1]; cc[k * 3 + 2] = c[2]; }
  g.setAttribute("color", new THREE.BufferAttribute(cc, 3));
  const sm = new THREE.Mesh(g, pmat("gloss", THREE.DoubleSide)); sm.castShadow = sm.receiveShadow = true; sm.frustumCulled = false; R.add(sm);
  // central pole (pool floor -> heart deck underside) + a collar + radial arms to the trough at each loop
  B.add(cylY(0.07, 4.7 + 0.9, COIL.cx, (4.65 - 0.9) / 2, COIL.cz, 14), "#9aa0ac", "chrome"); B.add(cylY(0.2, 0.06, COIL.cx, -0.86, COIL.cz, 18), "#8a6a3a", "brass");
  for (let k = 0; k < COIL.loops * 2; k++) for (const sx of [-1, 1]) {
    const y = COIL.y0 - COIL.pitch * (k * 0.5 + 0.25 * (sx > 0 ? 1 : 3) * 0.5) - 0.05; if (y < 0.5) continue;
    const q = sx > 0 ? COIL.cx + COIL.a : COIL.cx - COIL.a; B.add(rod3([COIL.cx, y, COIL.cz], [q, y - 0.16, COIL.cz + sx * 0.0], 0.022, 6), "#d9a63a", "brass");
  }
  // the top: a boarding platform on the heart deck + rails + the WHEEE sign
  const top = SLIDE_PTS[0];
  B.add(boxG(0.8, 0.07, 0.62, top.x - 0.12, HEART_DECK + 0.1, top.z + 0.05), "#e8c27a", "paint");
  for (const dz of [-0.22, 0.3]) B.add(boxG(0.05, 0.5, 0.05, top.x - 0.5, HEART_DECK + 0.38, top.z + dz), "#d9a63a", "brass");
  B.add(rod3([top.x - 0.5, HEART_DECK + 0.6, top.z - 0.22], [top.x - 0.5, HEART_DECK + 0.6, top.z + 0.3], 0.02, 6), "#d9a63a", "brass");
  B.build(R);
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.45), tmat(X.wheeeTex(), "paint", 0.25, { side: THREE.DoubleSide })); sg.position.set(top.x + 0.15, HEART_DECK + 0.98, top.z + 0.32); sg.rotation.y = 0.12; sg.frustumCulled = false; R.add(sg);
  for (const dx of [-0.38, 0.38]) { const pg = cylY(0.02, 0.72, sg.position.x + dx, HEART_DECK + 0.62, sg.position.z - 0.03, 6); const pb = new Batch(); pb.add(pg, "#d9a63a", "brass"); pb.build(R); }
};
