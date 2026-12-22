// OWNER: agent a (sets). THE PLANETARIUM: a round room under a painted starry dome (nebula, soft cloud banks of many sizes, a ringed planet), glossy floor. BEAN's side = the round screen in its fat golden rim over a broad
// console; the viewers' side = the two steps, rows of plush square seats climbing behind them, violet haze, the cool light of the screen on every front. The picture ON the screen belongs to props_traffic.
// RULES: seats are closed blocks (no legs, no armrests), no rails, no light shafts, nothing upright + narrow.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Bat, TRS } from "./sets_kit";
import { hallMat, floorMat, spaceMat, spaceU, planetMat, MIRROR, HU } from "./sets_fx";
import { Glows } from "./lightfx_kit";
import { puff } from "./props_kit";
import { QU_PAL as P, CINE, AUD, SCREEN_C, SCREEN_R, STEP_H, STEP_Z, hash2, cycSin } from "./story";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string, k = 1) => new THREE.Color(h).multiplyScalar(k);
/** one painted cloud bank as ONE strip on a cylinder (radius R round x0, z0): the outline = the top envelope of round puffs of very different sizes, never the same scallop twice */
const bank = (x0: number, z0: number, R: number, y: number, r0: number, seed: number, c0: string, c1: string) => {
  const pf: number[][] = []; let a = -1.75; for (let i = 0; a < 1.75; i++) { const r = r0 * (0.55 + 1.1 * Math.pow(hash2(i, seed), 1.4)); pf.push([a, y + r0 * 0.7 * (hash2(i, seed + 9) - 0.5), r]); a += (r * (0.8 + 0.7 * hash2(i, seed + 4))) / R; }
  const n = 420, pos: number[] = [], cl: number[] = [], nm: number[] = [], idx: number[] = [], A = C(c0), B = C(c1), c = new THREE.Color();
  for (let i = 0; i <= n; i++) { const b = -1.7 + (3.4 * i) / n; let t = y - 0.35 * r0; for (const [q, yy, r] of pf) { const d = (b - q) * R; if (Math.abs(d) < r) t = Math.max(t, yy + Math.sqrt(r * r - d * d) * 0.82); } for (let j = 0; j < 4; j++) { const yy = t - [0, 0.3, 0.9, 3.2][j]; pos.push(x0 + Math.sin(b) * R, yy, z0 - Math.cos(b) * R); nm.push(-Math.sin(b), 0, Math.cos(b)); c.copy(B).lerp(A, [0, 0.45, 0.9, 1][j]); cl.push(c.r, c.g, c.b); } if (i < n) for (let j = 0; j < 3; j++) { const p = i * 4 + j, q = p + 4; idx.push(p, p + 1, q, p + 1, q + 1, q); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nm, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); return g;
};
export class CineShell {
  root = new THREE.Group(); private sp = spaceU(); private glow: Glows; private st: THREE.InstancedMesh; private c = new THREE.Color();
  constructor() {
    const b = new Bat(), m = hallMat("quWall", 0.1), gl = hallMat("quGloss", 0.45), pls = hallMat("quPlush", 0.06), fl = new THREE.Mesh(new THREE.PlaneGeometry(16, 62).rotateX(-Math.PI / 2).translate(200, 0, 20), floorMat("quFloorC", 0.8, "#6a48d0", "#5236b8", 1.3)); fl.receiveShadow = true; fl.frustumCulled = false; MIRROR.hook(fl); MIRROR.hide.push(fl); this.root.add(fl);
    this.sp.uH.value.copy(C("#d84ac8", 0.9)); this.sp.uM.value.copy(C("#6a34d8", 0.9)); this.sp.uT.value.copy(C("#2a2496", 0.95)); this.sp.uN.value.copy(C("#a03ae0", 1.0)); this.sp.uN2.value.copy(C("#3a6af0", 1.0)); this.sp.uSd.value.copy(C("#4a3ad8", 0.95)); this.sp.uE.value.set(0.42, 1.0);
    for (const [Q, wall] of [[CINE, -4.4], [AUD, -4.6]] as [number[], number][]) {
      const zc = Q[2] + wall + 7.4, dm = spaceMat(this.sp, V(Q[0], 1.2, zc)), dome = new THREE.Mesh(new THREE.SphereGeometry(8, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2).translate(Q[0], 3.2, zc), dm), cyl = new THREE.Mesh(new THREE.CylinderGeometry(8, 8, 3.4, 48, 1, true).translate(Q[0], 1.6, zc), dm); for (const o of [dome, cyl]) { o.layers.set(NOINK); o.frustumCulled = false; this.root.add(o); }
      // the padded wainscot + round-cornered light panels
      for (let i = 0; i < 13; i++) { const a = -1.5 + i * 0.25; b.add(puff(1.9, 1.0, 0.4, 6), pls, TRS(Q[0] + Math.sin(a) * 7.6, 0.42, zc - Math.cos(a) * 7.6, -a), i & 1 ? "#8a3ed0" : "#5f3ad0"); b.add(puff(1.94, 0.12, 0.5, 6), gl, TRS(Q[0] + Math.sin(a) * 7.55, 0.94, zc - Math.cos(a) * 7.55, -a), "#ffb86a"); }
    }
    // painted cloud banks, each side its own
    const z1 = CINE[2] + 3, z2 = AUD[2] + 2.8;
    b.add(bank(CINE[0], z1, 7.86, 3.2, 0.8, 3, "#4a30c8", "#7a5af0"), m); b.add(bank(CINE[0], z1, 7.72, 1.95, 0.62, 5, "#8a36cc", "#c86af0"), m); b.add(bank(CINE[0], z1, 7.58, 1.05, 0.5, 8, "#d84aa8", "#ff9ac8"), m);
    b.add(bank(AUD[0], z2, 7.8, 2.72, 0.5, 12, "#3a3ac8", "#5a86f0"), m); b.add(bank(AUD[0], z2, 7.66, 2.2, 0.44, 15, "#7a34cc", "#b266f0"), m); b.add(bank(AUD[0], z2, 7.52, 1.72, 0.36, 19, "#c444b4", "#ff86c4"), m);
    // two painted planets in the dome (banded, ringed) + a small moon: far from every face
    const pu = { uNi: { value: 0.6 }, uRo: { value: 0.3 }, uSun: { value: V(200, 90, 30) }, uHalo: { value: 0 } }, pl = (x: number, y: number, z: number, r: number, cs: string[], rot: number, ring: boolean) => { const g = new THREE.Group(); g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), planetMat(pu, r, cs, 1.8))); if (ring) { const q = new THREE.Mesh(new THREE.RingGeometry(r * 1.3, r * 1.75, 64), new THREE.MeshBasicMaterial({ color: C("#ffe0a8", 0.95), side: THREE.DoubleSide, fog: false })); q.rotation.x = -1.25; g.add(q); } g.rotation.z = rot; g.position.set(x, y, z); this.root.add(g); };
    pl(AUD[0] + 1.5, 4.05, AUD[2] - 4.1, 0.6, ["#ffcf8a", "#ff9a5a", "#ffe6b8", "#ff7f6a", "#ffc48a"], 0.4, true); pl(AUD[0] - 0.7, 4.75, AUD[2] - 4.2, 0.24, ["#8df0e0", "#4ac8d8", "#c8fff0", "#5a9af0"], -0.4, false);
    pl(CINE[0] - 2.75, 3.75, CINE[2] - 3.7, 0.46, ["#8df0e0", "#4ac8d8", "#c8fff0", "#5a9af0"], 0.4, true);
    // the screen: golden rim, a dark inner lip, a broad console with square lights
    b.torus(gl, SCREEN_R + 0.17, 0.2, TRS(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 0.02), P.screenRim, Math.PI * 2, 18); b.add(new THREE.CylinderGeometry(SCREEN_R + 0.3, SCREEN_R + 0.3, 0.3, 64).rotateX(Math.PI / 2), gl, TRS(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] - 0.2), "#5a34c0");
    b.add(puff(4.4, 0.8, 1.2, 7), gl, TRS(SCREEN_C[0], 0.4, SCREEN_C[2] + 0.1), "#8a48dc"); b.add(puff(4.5, 0.12, 1.3, 7), gl, TRS(SCREEN_C[0], 0.8, SCREEN_C[2] + 0.1), "#ffd9a0"); for (let i = 0; i < 6; i++) b.add(puff(0.46, 0.3, 0.1, 6), gl, TRS(SCREEN_C[0] - 1.5 + i * 0.6, 0.44, SCREEN_C[2] + 0.7), ["#ffc928", "#16cfc4", "#ff6a55"][i % 3]);
    // the viewers' steps, then the plush rows: broad square closed seats, higher and higher
    b.add(puff(7.4, STEP_H, 1.45, 9), gl, TRS(AUD[0], STEP_H / 2, AUD[2] + STEP_Z - 0.72), "#8a48d8"); b.add(puff(7.44, 0.08, 1.49, 9), pls, TRS(AUD[0], STEP_H - 0.02, AUD[2] + STEP_Z - 0.72), "#d868ee"); for (let i = -5; i <= 5; i++) for (let j = 0; j < 2; j++) b.add(puff(0.6, 0.03, 0.6, 8, 6), pls, TRS(AUD[0] - 0.1 + i * 0.66, STEP_H + 0.015, AUD[2] + STEP_Z - 0.4 - j * 0.66), (i + j) & 1 ? "#ffa2dc" : "#a050e6");
    for (let i = -3; i <= 3; i++) b.add(puff(0.92, 0.26, 0.08, 6), gl, TRS(AUD[0] + i * 1.04, 0.25, AUD[2] + STEP_Z + 0.0), i & 1 ? "#b45ae8" : "#c86af0");
    for (let r = 0; r < 4; r++) { const z = AUD[2] - 2.72 - r * 0.56, y = STEP_H + 0.02 + r * 0.31, w = 0.98; b.box(m, AUD[0] - 5, 0, z - 0.24, AUD[0] + 5, y, z + 0.36, "#4a2ab0"); for (let i = -4; i <= 4; i++) { const x = AUD[0] + (i + (r & 1 ? 0.5 : 0)) * w; const c = [["#ff5a8c", "#ff86ac"], ["#ff8a4a", "#ffb07a"], ["#e84ab0", "#ff80cc"], ["#a04ae8", "#c88aff"]][r]; b.add(puff(0.92, 0.6, 0.3, 6, 7), pls, TRS(x, y + 0.24, z - 0.06), c[0]); b.add(puff(0.74, 0.4, 0.12, 5, 7), pls, TRS(x, y + 0.27, z + 0.08), c[1]); b.add(puff(0.92, 0.2, 0.46, 6, 7), pls, TRS(x, y + 0.02, z + 0.12), c[0]); } }
    b.build(this.root);
    const N = 230; this.st = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshBasicMaterial({ color: "#ffffff", fog: false }), N); const M = new THREE.Matrix4(); this.st.layers.set(NOINK); this.st.frustumCulled = false; this.root.add(this.st);
    for (let i = 0; i < N; i++) { const Q = i & 1 ? CINE : AUD, zc = Q[2] + (i & 1 ? 3 : 2.8), a = -1.5 + 3 * hash2(i, 1), el = 0.06 + 1.1 * hash2(i, 2), s = 0.014 + 0.03 * Math.pow(hash2(i, 3), 3) * (a < 0 && a > -0.7 && !(i & 1) ? 0 : 1); this.st.setMatrixAt(i, M.makeScale(s, s, s).setPosition(Q[0] + Math.sin(a) * Math.cos(el) * 7.9, 3.2 + Math.sin(el) * 7.9, zc - Math.cos(a) * Math.cos(el) * 7.9)); }
    this.glow = new Glows(this.root, [{ p: V(AUD[0] - 2.2, 2.0, AUD[2] - 3.0), s: 5.4 }, { p: V(AUD[0] + 2.4, 2.1, AUD[2] - 3.2), s: 5.4 }, { p: V(AUD[0], 3.3, AUD[2] - 4), s: 7 }, { p: V(CINE[0] - 2.4, 1.7, CINE[2] - 3), s: 5 }], 0.6, true);
  }
  update(f: number) {
    const scr = f < 455 || (f >= 502 && f < 554), fl = 1 + 0.05 * cycSin(f, 1); this.sp.uA.value = f * 0.0008; for (const u of [HU.uL0, HU.uL1, HU.uL2, HU.uWinC]) u.value.set(0, 0, 0); HU.uDim.value = 1; HU.uRimC.value.set(0.4, 0.24, 0.62);
    if (scr) { HU.uScr.value.set(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 1.6, 0.8 * fl); HU.uScrC.value.set(0.5, 0.62, 1.0); } else { HU.uScr.value.set(AUD[0] + 0.4, 3.0, AUD[2] + 4.5, 1.7 * fl); HU.uScrC.value.set(0.52, 0.72, 1.0); }
    for (let i = 0; i < this.st.count; i++) this.st.setColorAt(i, this.c.set(["#fff0c0", "#ffc8ee", "#c0e0ff"][i % 3]).multiplyScalar(1.1 + 0.3 * cycSin(f, 0.5, hash2(i, 7)))); if (this.st.instanceColor) this.st.instanceColor.needsUpdate = true;
    ["#c04ae0", "#7a5aff", "#8a4aff", "#e05ac0"].forEach((h, i) => this.glow.col(i, this.c.set(h), 0.22)); this.glow.commit(true);
  }
}
