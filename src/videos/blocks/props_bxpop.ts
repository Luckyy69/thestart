// OWNER: agent b (props). THE ROW POPS (story POPS; the director's note): a flash ring per block + crisp glossy round confetti in 3 sizes with real gravity, gone within ~20
// frames. Replaces the POPS cards of fx.ts. GUARDS (every piece shrinks away before it gets there): the watermark corner, every face, the body column under a face.
import * as THREE from "three";
import { POPS, GAP_C, BC, FPS, V3, shotAt, hash2, clamp01, smooth, Who, inShot } from "./story";
import { camB, ndc, fromNdc, visH } from "./fx_cam";
import { headScr, castOn } from "./cast";
import { rimMat } from "./props_bxcrate";
import { NOINK } from "../bridge/ink";
const N = 420, LIFE = 20;
type Q = (typeof POPS)[number];
const COLS = [BC.pink, BC.sun, "#fff6de", BC.mint, BC.coral, BC.sky, BC.plum], wall0 = POPS.findIndex((q) => q.row === "wall");
const SIZES = [0.062, 0.095, 0.135];
export class Pops {
  root = new THREE.Group(); private im: THREE.InstancedMesh; private rings: THREE.Mesh[] = []; private o = new THREE.Object3D(); private c = new THREE.Color();
  constructor() {
    const g = new THREE.SphereGeometry(1, 22, 14); g.scale(1, 1, 0.55); const n = g.getAttribute("position").count; g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(n * 3).fill(1), 3));
    this.im = new THREE.InstancedMesh(g, rimMat("gloss", 0.45, 0.4), N); this.im.frustumCulled = false; for (let i = 0; i < N; i++) this.im.setColorAt(i, this.c.set("#ffffff")); this.root.add(this.im);
    for (let i = 0; i < 9; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(0.8, 1, 56), new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff0b8").multiplyScalar(1.25), toneMapped: false, fog: false })); r.layers.set(NOINK); r.frustumCulled = false; this.rings.push(r); this.root.add(r); }
  }
  /** 0..1: how free a world point (radius r m) is on screen (0 = it would touch a face, a body or the watermark) */
  static clear(id: number, f: number, p: V3, r: number, body = true) {
    const B = camB(id, f), [x, y, d] = ndc(B, p), X = (x + 1) * 720, Y = (1 - y) * 1280, R = (r / visH(B, d)) * 2560; let k = 1;
    const away = (dist: number, soft: number) => { k = Math.min(k, clamp01(dist / soft)); };
    away(Math.max(X - 0.45 * 1440, Y - 0.13 * 2560) - R, 90);
    for (const w of inShot(id) as Who[]) { if (!castOn(id, f / FPS, w)) continue; const [hx, hy, hr] = headScr(id, f / FPS, w); if (!isFinite(hx)) continue; away(Math.hypot(X - hx, Y - hy) - hr * 1.45 - R, 60); if (body && Y > hy) away(Math.abs(X - hx) - hr * 1.6 - R, 60); }
    return k;
  }
  update(id: number, f: number, cam: THREE.Camera) {
    let n = 0, m = 0; this.root.visible = POPS.some((q) => shotAt(q.f).id === id && f > q.f && f < q.f + LIFE + 2); if (!this.root.visible) return;
    POPS.forEach((q: Q, i) => {
      const g = f - q.f - 1; if (shotAt(q.f).id !== id || g < 0 || g > LIFE) return;
      const cells = Math.max(1, Math.round(q.w / q.u)), per = Math.round(7 + 6 * q.amp), cols = [q.col, q.col, "#fff6de", ...Object.values(BC)], wall = q.row === "wall", far = q.row === "clouds";
      // away from PAL on the wall: each side throws outward
      const side = wall ? (q.p[0] < GAP_C[0] ? -1 : 1) : 0, pw = far ? 0.85 : wall ? 1.05 : 0.8;
      for (let j = 0; j < cells * per && n < N; j++) {
        // a round burst out of every cell (golden-angle fan, faster ones farther out), then gravity takes it
        const h = (k: number) => hash2(i * 53 + j * 1.7 + 3, k), life = 12 + 8 * h(3); if (g >= life) continue;
        const a = j * 2.39996 + i, v = pw * (0.45 + 0.75 * h(2)), e = 6 * (1 - Math.exp(-(g + 1) / 6)) / 6, c0 = q.p[0] + ((j % cells) - (cells - 1) / 2) * q.u;
        const x = c0 + Math.cos(a) * q.u * (0.22 + v * e) + side * q.u * 0.45 * e, y = q.p[1] + Math.sin(a) * q.u * (0.22 + v * e) + q.u * (0.075 * pw * g + 0.3 * e - 0.0082 * g * g), z = q.p[2] + q.u * (0.55 + 0.25 * h(7));
        const r0 = SIZES[j % 3] * q.u * (far ? 0.9 : wall ? 1.15 : 1.1) * (0.92 + 0.16 * h(8)), k = Math.min(1, 0.8 + g * 0.2) * (1 - smooth((g - life + 6) / 6)), r = r0 * k * Pops.clear(id, f, [x, y, z], r0) * (wall && x < GAP_C[0] - 0.3 ? (1 - smooth((f - 551) / 5)) * clamp01((1.6 - y) / 0.25) : 1);   // (clear of the last crate's face as it lands, 557)
        if (r < r0 * 0.22) continue;
        this.o.position.set(x, y, z); this.o.rotation.set(0.5 * Math.sin(g * 0.5 + 6 * h(9)), 0.5 * Math.cos(g * 0.43 + 6 * h(4)), 0); this.o.scale.setScalar(r); this.o.updateMatrix(); this.im.setMatrixAt(n, this.o.matrix); this.im.setColorAt(n, this.c.set(cols[(j * 5 + i) % cols.length])); n++;
      }
      if (wall && i === wall0) {
        // THE BIG ONE: the whole row bursts AT the lens: glossy balls in three sizes shoot out of the row on both sides and over the top, grow as they fly past the camera, then fall
        const B = camB(id, f);
        for (let j = 0; j < 180 && n < N; j++) {
          const h = (k: number) => hash2(j * 1.31 + 7, k), top = j % 3 === 0, sd = j % 2 ? 1 : -1, big = j % 5 === 0 ? 2 : j % 5 < 3 ? 1 : 0, sp = 0.55 + 0.75 * h(2), life = 10 + 9 * h(3), G = g + 1.2; if (G >= life) continue;
          const e = 1 - Math.exp(-G * 0.38 * sp), a = top ? 0.95 + 0.5 * h(1) : -0.75 + 1.7 * h(1);   // the angle off level: a little down .. nearly straight up
          const sx = sd * ((top ? 0.05 : 0.28) + 0.3 * h(4) + 1.15 * e * Math.cos(a)), sy = -0.1 + 0.5 * (h(5) - 0.5) + 1.3 * e * Math.sin(a) + 0.02 * G - 0.0062 * G * G, d = 3.7 - (big === 2 ? 2.5 : big === 1 ? 1.7 : 1) * e;
          const p = fromNdc(B, sx, sy, d), r0 = [0.034, 0.056, 0.085][big] * (0.85 + 0.3 * h(8)), left = sx < 0 ? 1 - smooth((f - (sy < 0.1 ? 552 : 553.5)) / 4) : 1, r = r0 * (1 - smooth((G - life + 4) / 4)) * Pops.clear(id, f, p, r0) * left;
          if (r < r0 * 0.2) continue;
          this.o.position.set(...p); this.o.rotation.set(0.4 * Math.sin(g * 0.5 + 6 * h(9)), 0.4 * Math.cos(g * 0.4 + 6 * h(6)), 0); this.o.scale.setScalar(r); this.o.updateMatrix(); this.im.setMatrixAt(n, this.o.matrix); this.im.setColorAt(n, this.c.set(COLS[j % COLS.length])); n++;
        }
      }
      // the flash ring: a fat round ring springs out of the crate and thins to nothing in 5 frames (one per run, clear of the ground, of PAL and of the watermark)
      if (g < 5 && !wall && m < this.rings.length) {
        const R = q.u * (0.34 + 0.34 * (1 - Math.pow(1 - (g + 1) / 5, 2))), th = q.u * (far ? 0.12 : 0.17) * Math.pow(1 - g / 5, 1.2), p: V3 = [q.p[0], Math.max(q.p[1], (far ? -99 : wall ? 0 : 1.72) + R * 1.05), q.p[2] + q.u * 0.56], ring = this.rings[m];
        if (Pops.clear(id, f, p, R) > 0.3) { ring.geometry.dispose(); ring.geometry = new THREE.RingGeometry(R - th, R, 64); ring.position.set(...p); ring.quaternion.copy(cam.quaternion); ring.visible = true; m++; }
      }
    });
    for (let i = m; i < this.rings.length; i++) this.rings[i].visible = false;
    this.im.count = n; this.im.instanceMatrix.needsUpdate = true; if (this.im.instanceColor) this.im.instanceColor.needsUpdate = true;
  }
}
