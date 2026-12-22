// OWNER: agent a (sets). THE VOTE STAGE (shot 5): a small show stage: warm boards, a deep plum back wall with soft round stars of light, a broad lamp-lit arch, the solid PLINTH the two
// portraits stand on, THE CURTAIN (story curtainAt: two soft-folded halves that slide to the sides), the drum the raccoon stands on. The portraits: agent b.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { rbox, sph, cylY, ringY } from "./props_kit";
import { hm, wetMat } from "./sets_mat";
import { stageDrape, scaleTile } from "./sets_paint";
import { ramp, mul, mixH } from "./sets_phkit";
import { Bulbs, BulbItem } from "./lightfx_kit";
import { STAGE, PLINTH_TOP, CURTAIN_Z, EG_PAL as P, curtainAt, cycSin, smooth } from "./story";
const CW = 2.35, CH = 4.4;
export class StageShell {
  root = new THREE.Group(); private drum = new THREE.Group(); private lamps: Bulbs; private cur: THREE.Mesh[] = [];
  constructor(parent: THREE.Object3D) {
    parent.add(this.root); this.root.position.set(...STAGE); const m = hm("phStage", { vertexColors: true }), gl = wetMat("phWet"), b = new Bat(), it: BulbItem[] = [];
    for (let i = 0; i < 22; i++) for (let j = 0; j < 3; j++) { const k = (i * 2 + j * 3 + (i % 5)) % 3, z0 = 3.6 + (i % 2 ? 1.2 : 0) - j * 3; b.add(ramp(rbox(0.44, 0.1, 2.98, 0.03, 2), TRS(-4.8 + i * 0.46, -0.05, z0 - 1.5), P.plankDk, [P.plankHi, "#d08a5c", "#c87c54"][k]), gl); }
    // the back: a painted drape in warm light (sets_paint), three nested round arches stepping toward us, lamps on the middle one
    b.add(rbox(9, 6.5, 0.2, 0.05), m, TRS(0, 3.2, -3.42), "#5a1f6a"); const dr = new THREE.Mesh(new THREE.PlaneGeometry(4.8, 4.2), hm("phDrape", { map: stageDrape(4.8, 4.2, (4.95 - 2.5) / 4.2) })); dr.position.set(0, 2.85, -3.3); dr.receiveShadow = true; dr.frustumCulled = false; this.root.add(dr);
    const SP = 2.35; for (const [hw, rise, z, c0, c1] of [[1.74, 1.42, -3.2, "#7a1f7a", "#d85ab0"], [1.93, 1.66, -3.11, "#c9762a", "#ffc85a"], [2.12, 1.92, -3.02, "#6a1648", "#ff5a70"]] as [number, number, number, string, string][]) { const sh = new THREE.Shape(); sh.moveTo(-4.4, 0.6); sh.lineTo(4.4, 0.6); sh.lineTo(4.4, 5.6); sh.lineTo(-4.4, 5.6); sh.closePath(); const ho = new THREE.Path(); ho.moveTo(hw, 0.7); ho.lineTo(-hw, 0.7); ho.lineTo(-hw, SP); ho.absellipse(0, SP, hw, rise, Math.PI, 0, true, 0); ho.lineTo(hw, 0.7); sh.holes.push(ho); b.add(ramp(new THREE.ExtrudeGeometry(sh, { depth: 0.07, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 48 }), TRS(0, 0, z), c0, c1, 1.4), z > -3.05 ? hm("phArchPaint", { vertexColors: true, map: scaleTile() }) : m); }
    for (let i = 0; i < 25; i++) { const a = Math.PI * (0.06 + (0.88 * i) / 24); it.push({ p: [Math.cos(a) * 2.03, SP + Math.sin(a) * 1.79, -2.98], r: 0.05, u: i / 25, col: i % 2 ? "#ffd070" : "#fff0c0" }); }
    // draped swags high on the front arch
    for (let i = -2; i <= 2; i++) { const c = i % 2 ? "#ff8a6a" : P.violet; for (let j = 0; j < 3; j++) b.add(ramp(sph(0.5 - 0.1 * j, 0, 0, 0, 1, 0.62, 0.16, 28), TRS(i * 0.94, 4.76, -2.86 + 0.035 * j), mul(c, 0.55 + 0.1 * j), mixH(c, "#ffffff", 0.06 * j)), m); }
    // the plinth: one solid stepped block, round-topped double tiles on its front, a gold rail
    b.add(ramp(rbox(4.1, PLINTH_TOP - 0.1, 0.72, 0.1, 4), TRS(0, (PLINTH_TOP - 0.1) / 2, -2.72), mul(P.teal, 0.42), P.teal), m); b.add(ramp(rbox(4.3, 0.14, 0.84, 0.06, 4), TRS(0, PLINTH_TOP - 0.06, -2.72), P.goldDk, P.gold), m); b.add(ramp(rbox(4.24, 0.12, 0.84, 0.05, 4), TRS(0, 0.06, -2.68), P.goldDk, P.gold), m);
    for (let i = 0; i < 9; i++) { const x = -1.88 + i * 0.47, c = i % 2 ? "#7a5cd8" : "#ef4f6c"; b.add(ramp(rbox(0.41, 0.78, 0.1, 0.17, 6), TRS(x, 0.58, -2.36), mul(c, 0.42), c), m); b.add(ramp(rbox(0.27, 0.6, 0.06, 0.12, 6), TRS(x, 0.58, -2.31), mul(mixH(c, "#ffd0a0", 0.35), 0.55), mixH(c, "#ffd0a0", 0.35)), m); }
    // the proscenium: two WIDE flat side panels + a scalloped top with lamps
    for (const sd of [-1, 1]) { b.add(ramp(rbox(1.3, 5, 0.4, 0.16, 5), TRS(sd * 2.95, 2.4, -1.75), "#a8285a", P.coral), m); for (let i = 0; i < 9; i++) it.push({ p: [sd * 2.42, 0.4 + i * 0.44, -1.5], r: 0.06, u: i / 9 }); }
    b.add(ramp(rbox(7.4, 0.7, 0.5, 0.2, 5), TRS(0, 4.75, -1.8), P.goldDk, P.gold), m); for (let i = 0; i < 13; i++) { const x = -3 + i * 0.5; b.add(ramp(sph(0.3, 0, 0, 0, 1, 1, 0.4, 28), TRS(x, 4.36, -1.72), mul(i % 2 ? P.cream : P.coral, 0.72), i % 2 ? P.cream : P.coral), m); it.push({ p: [x, 4.28, -1.55], r: 0.06, u: i / 13 }); }
    this.root.add(this.drum); const dr2 = new Bat();
    dr2.add(ramp(cylY(0.44, 0.4, 0, 0, 0, 40), TRS(0.52, 0.2, -0.02), mul(P.violet, 0.55), P.violet), m); for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, c = i % 2 ? P.cream : P.gold; dr2.add(ramp(rbox(0.19, 0.27, 0.05, 0.07, 5), TRS(0.52 + Math.sin(a) * 0.43, 0.2, -0.02 + Math.cos(a) * 0.43, a), mul(c, 0.6), c), m); } dr2.add(ringY(0.42, 0.07, 0.52, 0.42, -0.02, 48, 12), m, undefined, P.gold); dr2.add(cylY(0.41, 0.1, 0.52, 0.45, -0.02, 40), m, undefined, P.cream);
    dr2.build(this.drum, true);
    b.build(this.root, true); this.lamps = new Bulbs(this.root, it, 6, 0.4);
    // the curtain halves: a folded sheet, origin at its OUTER edge
    for (const sd of [-1, 1]) {
      const g = new THREE.PlaneGeometry(CW, CH, 180, 88), p = g.getAttribute("position"), c = new Float32Array(p.count * 3), D = new THREE.Color("#7a1030"), A = new THREE.Color(P.curtain), Z = new THREE.Color("#ff6a62"), H = new THREE.Color(P.gold), q = new THREE.Color();
      for (let i = 0; i < p.count; i++) { const u = (p.getX(i) + CW / 2) / CW, v = (p.getY(i) + CH / 2) / CH, ph = u * Math.PI * 14 + 0.9 * Math.sin(u * 9 + sd) + 0.35 * Math.sin(v * 4 + u * 5), w = Math.sin(ph); p.setZ(i, (0.07 + 0.045 * (1 - v)) * w); p.setX(i, -sd * u * CW); q.copy(D).lerp(A, smooth((w + 0.95) / 1.1)).lerp(Z, 0.75 * smooth((w - 0.45) / 0.55)); const e = v - 0.022 * Math.abs(Math.sin(u * Math.PI * 7)), dm = Math.abs(((u * 7) % 1) - 0.5) / 0.3 + Math.abs(v - 0.62) / 0.075;   // (gold embroidery: two scalloped bands, diamonds between them)
        if ((e > 0.485 && e < 0.515) || (e > 0.71 && e < 0.735)) q.lerp(H, 0.88).multiplyScalar(0.74 + 0.26 * w); else if (dm < 1) q.lerp(dm < 0.5 ? Z : H, 0.85).multiplyScalar(0.76 + 0.24 * w); if (v < 0.062) q.lerp(H, 0.9).multiplyScalar(0.72 + 0.28 * w); q.multiplyScalar(1 - 0.5 * smooth((v - 0.8) / 0.2) - 0.18 * (1 - smooth(v / 0.4))); c.set([q.r, q.g, q.b], i * 3); }
      g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); const me = new THREE.Mesh(g, hm("phCurtain", { vertexColors: true, side: THREE.DoubleSide })); me.position.set(sd * 2.3, CH / 2, CURTAIN_Z); me.frustumCulled = false; me.receiveShadow = false; this.root.add(me); this.cur.push(me);
    }
  }
  update(f: number, on: boolean) { this.drum.visible = f < 487; const k = curtainAt(f); this.cur.forEach((c) => { c.scale.x = 1 - 0.84 * k + 0.006 * cycSin(f, 0.5); c.scale.z = 1 + 0.8 * k; }); this.lamps.update((u) => 0.9 + 0.15 * cycSin(f, 1, u), on); }
}
