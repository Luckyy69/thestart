// OWNER: agent b (props). THE LEAF PILES + their round BURSTS (story PILES): a heap of small layered leaves (props_leaf) on a soft mound. The mound is one height function (surf), so the heap
// can rustle, take BEAN's dent, slump and shrink away without any leaf blinking. THE BURST: leaves are thrown out in low round arcs to the sides and settle on the ground or on the heap; every
// leaf's whole flight is checked on screen first: one that would cross a face or the watermark corner is never thrown.
import * as THREE from "three";
import { hsh as h2 } from "./props_kit";
import { leafGeom, leafMat, LEAF_COLS, LEAF_UNDER } from "./props_leaf";
import { hm, vn } from "./sets_mat";
import { NOINK } from "../bridge/ink";
import { Pile, smooth, V3, wrapF, hookSide, shotAt, pathAt, walkS, WALKS, inShot, FPS } from "./story";
import { camB, ndc, visH } from "./fx_cam";
import { headScr, headAt } from "./cast";

const N = 2100, CR = 12, CS = 44, UP = new THREE.Vector3(0, 1, 0);
/** the heap's state: how high / wide it still is, BEAN's dent, the rustle */
type St = { sy: number; sx: number; dent: number; rus: number };
type Fly = { a: V3; b: V3; up: number; life: number; r: number; spin: V3; s: number; ok: boolean; c: number };
export class LeafPile {
  g = new THREE.Group(); private skin: THREE.InstancedMesh; private fly: THREE.InstancedMesh; private core: THREE.Mesh; private o = new THREE.Object3D();
  private seed: { r: number; a: number; lift: number; yaw: number; tip: number; s: number }[] = []; private fl: Fly[] | null = null; private nF: number;
  private hero: [number, number]; private n = new THREE.Vector3(); private q1 = new THREE.Quaternion(); private q2 = new THREE.Quaternion(); private e = new THREE.Euler();
  constructor(parent: THREE.Object3D, private q: Pile) {
    parent.add(this.g); this.g.position.set(...q.p); const c = new THREE.Color(), sd = q.id === "pile2" ? 50 : 0; this.nF = q.n * 3;
    this.skin = new THREE.InstancedMesh(leafGeom(), leafMat(), N); this.fly = new THREE.InstancedMesh(leafGeom(), leafMat(), this.nF);
    for (let i = 0; i < N; i++) {
      const under = i < N * 0.36, skirt = i > N * 0.93; this.seed.push({ r: skirt ? 0.98 + 0.34 * h2(i, 1 + sd) : Math.pow(h2(i, 1 + sd), 0.44), a: h2(i, 2 + sd) * 6.2832, lift: skirt ? 0.004 : under ? 0.004 : 0.012 + 0.03 * h2(i, 3 + sd), yaw: 6.2832 * h2(i, 4 + sd), tip: (h2(i, 5 + sd) - 0.4) * (under ? 0.2 : 0.4), s: (under ? 0.19 : 0.135) + 0.055 * h2(i, 6 + sd) });
      const u = under ? LEAF_UNDER : LEAF_COLS; this.skin.setColorAt(i, c.set(u[Math.floor(h2(i, 7 + sd) * u.length)]).multiplyScalar(under ? 0.9 : 0.95 + 0.25 * h2(i, 8 + sd)));
    }
    for (let i = 0; i < this.nF; i++) this.fly.setColorAt(i, c.set(LEAF_COLS[Math.floor(h2(i, 9 + sd) * LEAF_COLS.length)]).multiplyScalar(1.2));
    for (const m of [this.skin, this.fly]) { m.frustumCulled = false; m.receiveShadow = true; m.castShadow = true; m.layers.set(NOINK); this.g.add(m); }
    const pos = new Float32Array((CR + 1) * CS * 3), ix: number[] = []; for (let i = 0; i < CR; i++) for (let j = 0; j < CS; j++) { const a = i * CS + j, b = i * CS + ((j + 1) % CS), d = a + CS, k = b + CS; ix.push(a, b, d, b, k, d); }
    const cg = new THREE.BufferGeometry(); cg.setAttribute("position", new THREE.BufferAttribute(pos, 3)); cg.setIndex(ix); this.core = new THREE.Mesh(cg, hm("loPileCore2", { color: "#8e2436", side: THREE.DoubleSide })); this.core.frustumCulled = false; this.core.castShadow = true; this.core.receiveShadow = true; this.g.add(this.core);
    const hero = q.id === "pile1" ? pathAt("ring", walkS(WALKS[0], 68)).p : [q.p[0] - 0.1, 0, q.p[2] - 0.03]; this.hero = [hero[0] - q.p[0], hero[2] - q.p[2]];
  }
  private state(w: number): St {
    const q = this.q, d = w - q.burst, two = q.id === "pile2"; if (d < 0) return { sy: 1, sx: 1, dent: 0, rus: two ? smooth((w - 134) / 2) * 0.035 * Math.sin((w - 135) * 2.2) : 0 };
    const hit = d === 0 ? 0.35 : 1 + 0.35 * Math.exp(-d / 2.6) * Math.cos(d * 0.95) - 0.35 * Math.exp(-d / 1.2);
    return two ? { sy: 1 - 0.965 * smooth((d + 0.5) / 12), sx: 1 + 0.42 * smooth((d + 0.5) / 12), dent: 0.2 * hit * (1 - smooth(d / 9)), rus: 0 } : { sy: 1 - 0.13 * hit, sx: 1 + 0.1 * hit, dent: 0.3 * hit, rus: 0 };
  }
  /** the mound's height (m) at a place (x, z from the pile's centre) */
  private surf(x: number, z: number, S: St) {
    const q = this.q, R = q.r * S.sx, r = Math.hypot(x, z) / R; if (r >= 1) return 0.004; const e = Math.pow(1 - Math.pow(r, 2.1), 0.8), bump = (vn(x * 3.1 + 9 + q.p[0], z * 3.1 + 4) - 0.5) * 0.13 * e + S.rus * Math.sin(x * 5 + z * 3) * e;
    const dx = x - this.hero[0], dz = z - this.hero[1], g = Math.exp(-(dx * dx + dz * dz) / 0.16), rim = Math.exp(-Math.pow((Math.hypot(dx, dz) - 0.62) / 0.2, 2)); return Math.max(0.004, (q.h * e + bump) * S.sy - S.dent * g * e + 0.2 * S.dent * rim * e);
  }
  private flight(k: Fly, u: number): V3 { const e = 1 - Math.pow(1 - u, 2.3); return [k.a[0] + (k.b[0] - k.a[0]) * e, k.a[1] * (1 - u) + k.b[1] * u + 4 * k.up * u * (1 - u), k.a[2] + (k.b[2] - k.a[2]) * e]; }
  /** throw the leaves once: aim them round the hero, then drop every one whose flight crosses a face or the watermark corner */
  private build(): Fly[] {
    const q = this.q, f0 = q.burst, B0 = camB(shotAt(f0).id, f0), v: [number, number] = [B0.C[0] - q.p[0], B0.C[2] - q.p[2]], L = Math.hypot(...v), T: [number, number] = [v[0] / L, v[1] / L], R: [number, number] = [T[1], -T[0]], end = this.state(f0 + 30), sd = q.id === "pile2" ? 70 : 20, out: Fly[] = [];
    const NF = 34, cams = Array.from({ length: NF }, (_, d) => { const f = f0 + d, id = shotAt(f).id, B = camB(id, f); return { B, heads: inShot(id).map((w) => ({ s: headScr(id, f / FPS, w), d: ndc(B, headAt(id, f / FPS, w))[2] })).filter((h) => isFinite(h.s[0])) }; });
    for (let i = 0; i < this.nF; i++) {
      const th = 6.2832 * h2(i, 1 + sd), side = Math.cos(th), dep = Math.sin(th), r0 = 0.2 + 0.2 * h2(i, 2 + sd), r1 = 0.45 + 1.25 * Math.pow(h2(i, 3 + sd), 0.8), at = (r: number, y: number): V3 => { const x = this.hero[0] + (R[0] * side + T[0] * dep * 0.85) * r, z = this.hero[1] + (R[1] * side + T[1] * dep * 0.85) * r; return [x, y, z]; };
      const a = at(r0, q.h * (0.6 + 0.25 * h2(i, 4 + sd))), b = at(r1, 0); b[1] = this.surf(b[0], b[2], end) + 0.02;
      const k: Fly = { a, b, up: 0.28 + 0.78 * Math.pow(h2(i, 5 + sd), 1.3) * (0.45 + 0.55 * Math.abs(side)), life: 14 + 12 * h2(i, 6 + sd), r: 6.2832 * h2(i, 7 + sd), spin: [7 * (h2(i, 8 + sd) - 0.5), 6 * (h2(i, 9 + sd) - 0.5), 7 * (h2(i, 10 + sd) - 0.5)], s: 0.13 + 0.07 * h2(i, 11 + sd), ok: true, c: i };
      for (let d = 0; d < NF && k.ok; d++) { const C = cams[d], p = this.flight(k, Math.min(1, (d + 1.7) / k.life)), [x, y, z] = ndc(C.B, [p[0] + q.p[0], p[1] + q.p[1], p[2] + q.p[2]]), X = (x + 1) * 720, Y = (1 - y) * 1280, rr = (0.6 * k.s / visH(C.B, z)) * 2560; if (z < 0.75 && Math.abs(x) < 1.3 && Math.abs(y) < 1.3) k.ok = false; if (X - rr < 0.48 * 1440 && Y - rr < 0.15 * 2560) k.ok = false; for (const h of C.heads) if (z < h.d + 0.25 && Math.hypot(X - h.s[0], Y - h.s[1]) < h.s[2] * 1.28 + rr) k.ok = false; const over = p[1] - this.surf(p[0], p[2], end); for (const h of C.heads) if (d > 1 && over > 0.07 && z < h.d + 0.1 && Math.abs(X - h.s[0]) < h.s[2] * 1.45 + rr && Y > h.s[1]) k.ok = false; }
      out.push(k);
    }
    return out;
  }
  update(f: number) {
    const q = this.q, w = hookSide(f) ? wrapF(f) : f, on = w >= q.on[0] && w < q.on[1]; this.g.visible = on; if (!on) return; const S = this.state(w), d = w - q.burst, o = this.o, h = 0.03;
    this.seed.forEach((k, i) => {
      const r = k.r * q.r * S.sx, x = Math.cos(k.a) * r, z = Math.sin(k.a) * r, y = this.surf(x, z, S), flat = smooth((1 - S.sy) / 0.9); this.n.set(this.surf(x - h, z, S) - this.surf(x + h, z, S), 2 * h, this.surf(x, z - h, S) - this.surf(x, z + h, S)).normalize();
      o.position.set(x, y + k.lift * (1 - 0.6 * flat), z); o.quaternion.setFromUnitVectors(UP, this.n).multiply(this.q1.setFromEuler(this.e.set(k.tip * (1 - 0.8 * flat), k.yaw, 0, "YXZ"))); o.scale.setScalar(k.s * (1 - 0.35 * flat)); o.updateMatrix(); this.skin.setMatrixAt(i, o.matrix);
    }); this.skin.instanceMatrix.needsUpdate = true;
    const P = this.core.geometry.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i <= CR; i++) for (let j = 0; j < CS; j++) { const r = (0.995 * i) / CR * q.r * S.sx, a = (j / CS) * 6.2832, x = Math.cos(a) * r, z = Math.sin(a) * r; P.setXYZ(i * CS + j, x, this.surf(x, z, S) * 0.97 - 0.006, z); } P.needsUpdate = true; this.core.geometry.computeVertexNormals(); this.core.visible = S.sy > 0.2;
    this.fly.visible = d >= 0; if (d < 0) return; if (!this.fl) this.fl = this.build(); const c = camB(shotAt(f).id, f), vx = c.C[0] - q.p[0], vz = c.C[2] - q.p[2], T = [vx / Math.hypot(vx, vz), vz / Math.hypot(vx, vz)];
    this.fl.forEach((k, i) => { const u = Math.min(1, (d + 1.7) / k.life), p = this.flight(k, u), e = Math.pow(1 - u, 1.4); o.position.set(...p); o.quaternion.setFromEuler(this.e.set(0, k.r, 0)).slerp(this.q1.setFromUnitVectors(UP, this.n.set(T[0], 0.35, T[1]).normalize()).multiply(this.q2.setFromEuler(this.e.set(k.spin[0] * 0.2, k.r + k.spin[1] * e, k.spin[2] * 0.2))), smooth(e * 1.6)); o.scale.setScalar(k.ok ? k.s * (0.7 + 0.3 * smooth(d / 2)) : 1e-4); o.updateMatrix(); this.fly.setMatrixAt(i, o.matrix); }); this.fly.instanceMatrix.needsUpdate = true;
  }
}
