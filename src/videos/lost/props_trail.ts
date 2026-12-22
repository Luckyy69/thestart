// OWNER: agent b (props). THE TRAIL: glowing round FOOTPRINT dots (story RING_DOTS / dotAt, LINE_DOTS): each print = a round pad + a small round heel, cream-hot inside with an amber rim, in a soft
// halo on the moss, pulsing softly on the beat. ONE table drives them (picture = sound). As the lens climbs (674-692) neighbouring prints slide together in pairs into fewer, bigger round dots, so
// the circle still reads as separate dots at phone size; 696-703 the light runs round and each dot flares as it passes. The smiley's face itself = props_smile.ts.
import * as THREE from "three";
import { canvasTex } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { RING_DOTS, RING_L, RING_R, RING_C, DOT_N, DOT_GAP, dotAt, LINE_DOTS, CROSS_PHI, pathAt, terrAt, smooth, V3, BEAT, BEAT_P } from "./story";
import { Smile } from "./props_smile";

const N = DOT_N + LINE_DOTS.length, UP = new THREE.Vector3(0, 1, 0), RAD = Math.PI / 180, SEG = 144;
type P = { p: V3; yaw: number };
const flat = (w: number) => new THREE.PlaneGeometry(w, w).rotateX(-Math.PI / 2);
/** the same dot seen from high above: a pair of prints merged into one, set a hair left / right in turn */
const PAIR: P[] = Array.from({ length: DOT_N / 2 }, (_, j) => { const s = (2 * j + 0.5) * DOT_GAP, q = pathAt("ring", s), phi = s / RING_R, r = j % 2 ? 0.13 : -0.13; return { p: [q.p[0] + r * Math.sin(phi), q.p[1], q.p[2] + r * Math.cos(phi)], yaw: q.yaw * RAD }; });
const LINE_YAW = LINE_DOTS.map((d) => (d.p[0] > 50 ? 90 : CROSS_PHI) * RAD), RING_YAW = RING_DOTS.map((d) => pathAt("ring", d.s).yaw * RAD);
const runAt = (f: number, s: number) => { const phi = Math.min(s, RING_L - s) / (RING_L / 2), g = f - 696 - 6 * phi; return f < 690 || f >= BEAT.cutEnd ? { k: 0, pop: 0 } : { k: smooth(g / 1.6), pop: g > 0 ? Math.exp(-Math.max(0, g - 1.2) / 2.2) * smooth(g / 1.2) : 0 }; };
export class Trail {
  g = new THREE.Group(); private pad: THREE.InstancedMesh; private heel: THREE.InstancedMesh; private halo: THREE.InstancedMesh; private o = new THREE.Object3D(); private c = new THREE.Color(); private n = new THREE.Vector3(); private q1 = new THREE.Quaternion();
  private aura: THREE.Mesh; private auraC: THREE.BufferAttribute; private smile: Smile;
  constructor(parent: THREE.Object3D) {
    parent.add(this.g);
    const disc = canvasTex("loPrint", 128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 62); for (const [s, c] of [[0, "#fffef0"], [0.5, "#fff3b4"], [0.72, "#ffd75a"], [0.86, "#f79a28"], [0.95, "rgba(214,96,24,0.95)"], [1, "rgba(180,70,20,0)"]] as [number, string][]) r.addColorStop(s, c); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
    const soft = canvasTex("loHalo2", 128, 128, (g) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 63); r.addColorStop(0, "rgba(255,255,255,0.9)"); r.addColorStop(0.3, "rgba(255,255,255,0.5)"); r.addColorStop(0.65, "rgba(255,255,255,0.13)"); r.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = r; g.fillRect(0, 0, 128, 128); });
    const mat = (k: number, o: THREE.MeshBasicMaterialParameters) => new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -k, polygonOffsetUnits: -k, ...o });
    this.halo = new THREE.InstancedMesh(flat(2), mat(2, { map: soft, blending: THREE.AdditiveBlending, fog: false }), N); const pm = mat(3, { map: disc, fog: false }); this.pad = new THREE.InstancedMesh(flat(2), pm, N); this.heel = new THREE.InstancedMesh(flat(2), pm, N);
    [this.halo, this.heel, this.pad].forEach((m, i) => { m.layers.set(NOINK); m.frustumCulled = false; m.renderOrder = 5 + i * 0.1; m.setColorAt(0, this.c); this.g.add(m); });
    // THE AURA: one soft warm band under the whole ring; it lights up as the light runs by
    const W = [-2.1, -1.2, -0.5, 0, 0.5, 1.2, 2.1], pos: number[] = [], ix: number[] = []; for (let i = 0; i <= SEG; i++) { const a = (i / SEG) * 6.28318; W.forEach((w, j) => { const x = RING_C[0] + (RING_R + w) * Math.sin(a), z = RING_C[1] + (RING_R + w) * Math.cos(a); pos.push(x, terrAt(x, z) + 0.12, z); if (i < SEG && j < 6) { const k = i * 7 + j; ix.push(k, k + 1, k + 7, k + 1, k + 8, k + 7); } }); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); this.auraC = new THREE.BufferAttribute(new Float32Array(pos.length), 3); g.setAttribute("color", this.auraC); g.setIndex(ix);
    this.aura = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, side: THREE.DoubleSide, toneMapped: false })); this.aura.layers.set(NOINK); this.aura.frustumCulled = false; this.aura.renderOrder = 4; this.g.add(this.aura);
    this.smile = new Smile(this.g);
  }
  update(f: number) {
    // up: 0 = prints on the ground, 1 = merged round dots for the view from above; beat: a soft pulse, highest as a foot lands
    const up = f >= 674 && f < BEAT.cutEnd ? smooth((f - 674) / 18) : 0, beat = Math.exp(-(((f % BEAT_P) + BEAT_P) % BEAT_P) / 3.2), o = this.o;
    const put = (i: number, p: V3, yaw: number, k: number, glow: number, r: number, hot: number, m: number) => {
      this.n.set(terrAt(p[0] - 0.4, p[2]) - terrAt(p[0] + 0.4, p[2]), 0.8, terrAt(p[0], p[2] - 0.4) - terrAt(p[0], p[2] + 0.4)).normalize(); const q = this.q1.setFromUnitVectors(UP, this.n), y = terrAt(p[0], p[2]) + (f >= 150 && f < 229 && Math.hypot(p[0] - 0.46, p[2]) < 1.4 ? 0.075 : 0.03), S = Math.max(1e-4, r * k), fx = Math.sin(yaw), fz = Math.cos(yaw), e = 1 - up; o.quaternion.copy(q); o.rotateY(yaw);
      const set = (M: THREE.InstancedMesh, d: number, s: number, l: number) => { o.position.set(p[0] + fx * d * r, y, p[2] + fz * d * r); o.scale.set(Math.max(1e-4, S * s), 1, Math.max(1e-4, S * s * l)); o.updateMatrix(); M.setMatrixAt(i, o.matrix); };
      set(this.pad, 0.45 * e, 1, 1 + 0.12 * e); set(this.heel, -1.15 * e, 0.62 * e, 1); set(this.halo, 0, 2.7 - 0.9 * up, 1 + 0.15 * e);
      const b = glow * (0.86 + 0.3 * beat); this.c.setRGB(1, 1, 1).multiplyScalar((0.92 + 0.42 * b + 0.75 * hot) * m); this.pad.setColorAt(i, this.c); this.heel.setColorAt(i, this.c); this.halo.setColorAt(i, this.c.set("#ff9c2e").multiplyScalar((0.2 + 0.62 * b + 0.7 * hot) * m));
    };
    // 208-229 he sees his own trail: the far prints swell a little so that the bend reads at phone size
    const see = f >= 208 && f < 229 ? 1 : 0;
    RING_DOTS.forEach((d, i) => {
      const q = dotAt(i, f), j = (i >> 1) % (DOT_N / 2), T = PAIR[j], R = runAt(f, d.s), p: V3 = [d.p[0] + (T.p[0] - d.p[0]) * up, 0, d.p[2] + (T.p[2] - d.p[2]) * up], second = i % 2 ? 1 - smooth(up / 0.55) : 1;
      put(i, p, RING_YAW[i], q.k * second, (f >= BEAT.cutEnd ? 0.3 : 0.6) + 0.3 * R.k, (0.125 + 0.255 * up + see * Math.min(0.15, 0.022 * Math.hypot(d.p[0], d.p[2]))) * (1 + 0.1 * R.k + 0.38 * R.pop), 0.35 * R.k + 0.8 * R.pop + 0.5 * see, 1);
    });
    LINE_DOTS.forEach((d, j) => { const u = f - d.f0, on = u >= 0 && f < d.f1, k = !on ? 0 : u < 5 && d.f0 > 0 ? smooth((u + 1) / 2.5) * (1 + 0.3 * Math.sin(Math.PI * Math.min(1, u / 5))) : 1; put(DOT_N + j, d.p, LINE_YAW[j], k, 0.75, 0.125, 0.4 * Math.exp(-Math.max(0, u) / 4), 1); });
    for (const m of [this.pad, this.heel, this.halo]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
    this.aura.visible = up > 0.01; if (this.aura.visible) { const PR = [0, 0.16, 0.7, 1, 0.7, 0.16, 0]; this.c.set("#ff8a24"); for (let i = 0; i <= SEG; i++) { const R = runAt(f, (i / SEG) * RING_L), k = 0.1 * up + 0.24 * R.k + 0.42 * R.pop; for (let j = 0; j < 7; j++) this.auraC.setXYZ(i * 7 + j, this.c.r * k * PR[j], this.c.g * k * PR[j], this.c.b * k * PR[j]); } this.auraC.needsUpdate = true; }
    this.smile.update(f);
  }
}
