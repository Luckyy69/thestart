// OWNER: agent a (sets). THE GLADE (inside the ring): the owl's STUMP (very wide, low, mossy), the two round PONDS (the smiley's eyes; the right one winks), the curved bed of red FLOWERS (its
// mouth) + the three LANDMARKS of DEEP (a mossy boulder pair, a pink tree, a wide round stone arch).
import * as THREE from "three";
import { Bat, TRS, ramp, landMat, stone, Crowd, blossomGeo } from "./sets_lokit";
import { leafMat, barkMat, rockMat, crownAt, bushAt, trunkAt, mossDrip } from "./sets_leafy";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { hm } from "./sets_mat";
import type { Item } from "./sets_lokit";
import { STUMP_P, STUMP_R, STUMP_TOP, PONDS, DEEP, LANDMARKS, LO_PAL as P, hash2, terrAt, smileAt, bedAt, MOUTH } from "./story";
import { FLOWERS, MOSS } from "./sets_layout";
export class Glade {
  private bed: Crowd; private bk = "";
  root = new THREE.Group(); private water: { g: THREE.BufferGeometry; x0: Float32Array }[] = []; private lid: THREE.Mesh[] = [];
  constructor() {
    const m = landMat(), rk = rockMat(), b = new Bat(), nb = new Bat(), fm = hm("loFl", { vertexColors: true }), [sx, , sz] = STUMP_P;
    // THE STUMP: a very wide low cake; fat roots run out to the back + left (the walkers' side stays short), thick moss hangs over its rim, daisies in the moss
    { const H: [number, number][] = [[1.4, -0.14], [1.26, 0], [1.14, 0.07], [1.06, 0.15], [1.02, 0.24], [1.0, 0.3], [1.0, 0.34], [1.0, 0.38], [1.0, 0.42], [0.99, 0.455], [0.965, 0.485], [0.92, STUMP_TOP], [0.8, STUMP_TOP + 0.004], [0, STUMP_TOP]], g = new THREE.LatheGeometry(H.map(([r, y]) => new THREE.Vector2(r, y)), 144), p = g.getAttribute("position"), C = new Float32Array(p.count * 3), c0 = new THREE.Color("#5a3258"), c1 = new THREE.Color("#c9805a"), c = new THREE.Color();
      for (let i = 0; i < p.count; i++) { const a = Math.atan2(p.getZ(i), p.getX(i)), y = p.getY(i), out = 0.13 + 0.6 * Math.max(0, -Math.cos(a)) * (1 - 0.75 * Math.max(0, Math.sin(a))) + 0.3 * Math.max(0, -Math.sin(a)) * Math.max(0, Math.cos(a) * -1 + 0.4), k = 1 + out * Math.pow(0.5 + 0.5 * Math.cos(a * 7 + 0.4), 1.6) * Math.pow(Math.max(0, 1 - y / 0.36), 1.5) + 0.018 * Math.sin(a * 11) * (y < 0.45 ? 1 : 0) + (y > 0.05 && y < 0.5 && y > STUMP_TOP - mossDrip(a) ? 0.04 : 0); p.setXYZ(i, p.getX(i) * STUMP_R[0] * k, y, p.getZ(i) * STUMP_R[1] * k); c.copy(c0).lerp(c1, Math.min(1, Math.max(0, y / 0.34))); C.set([c.r, c.g, c.b], i * 3); }
      g.computeVertexNormals(); g.setAttribute("color", new THREE.BufferAttribute(C, 3)); const me = new THREE.Mesh(g, barkMat(STUMP_TOP)); me.position.set(sx, 0, sz); me.castShadow = me.receiveShadow = true; me.frustumCulled = false; this.root.add(me);
      const D: Item[] = Array.from({ length: 26 }, (_, i) => { const a = -0.5 + i * 0.52 + 0.3 * hash2(i, 5), q = 0.05 + 0.75 * hash2(i, 6) * mossDrip(a); return { a, y: STUMP_TOP - q, k: 1.05, i }; }).filter((q) => Math.sin(q.a) < 0.2 || Math.cos(q.a) < 0.75).map((q) => ({ x: sx + Math.cos(q.a) * STUMP_R[0] * q.k, y: q.y, z: sz + Math.sin(q.a) * STUMP_R[1] * q.k, s: 0.026 + 0.012 * hash2(q.i, 7), ry: q.a, c: ["#ffffff", "#ffd84a", "#ffb0d0"][q.i % 3] })); D.forEach((q) => nb.add(blossomGeo(), fm, TRS(q.x, q.y, q.z, 0, 0, 0, 1).multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0.9 * Math.sin(q.ry), 0, -0.9 * Math.cos(q.ry)))).multiply(TRS(0, 0, 0, 0, 0, 0, q.s)))); }
    { const map = ctex("loRings", 512, 512, (c) => { const q = c.createRadialGradient(256, 256, 10, 256, 256, 256); q.addColorStop(0, "#ffdca0"); q.addColorStop(0.7, "#f4bf82"); q.addColorStop(1, "#d8925a"); c.fillStyle = q; c.fillRect(0, 0, 512, 512); for (const [R, w, o] of [[232, 12, 0.55], [196, 7, 0.4], [160, 14, 0.5], [124, 7, 0.35], [92, 12, 0.5], [56, 8, 0.4], [26, 10, 0.5]]) { c.strokeStyle = `rgba(176,96,52,${o})`; c.lineWidth = w; c.beginPath(); for (let i = 0; i <= 72; i++) { const a = (i / 72) * 6.2832, k = R + 4 * Math.sin(a * 3 + R) + 2.5 * Math.sin(a * 7 + R * 2); c.lineTo(256 + k * Math.cos(a), 256 + k * Math.sin(a)); } c.closePath(); c.stroke(); } }), d = new THREE.Mesh(new THREE.CircleGeometry(1, 64).rotateX(-Math.PI / 2), twoTone(new THREE.MeshLambertMaterial({ map }))); d.position.set(sx, STUMP_TOP + 0.012, sz); d.scale.set(STUMP_R[0] * 0.88, 1, STUMP_R[1] * 0.88); d.receiveShadow = true; d.frustumCulled = false; this.root.add(d); }
    new Crowd(this.root, bushAt(0), leafMat(), MOSS, true);
    // THE PONDS: water discs lying on the slope, a ring of round stones + moss
    for (const [x, z, r] of PONDS) {
      const y = terrAt(x, z), n = new THREE.Vector3(-(terrAt(x + 1, z) - terrAt(x - 1, z)) / 2, 1, -(terrAt(x, z + 1) - terrAt(x, z - 1)) / 2).normalize(), g = new THREE.Group(); g.position.set(x, y + 0.05, z); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
      const map = ctex("loWater2", 1024, 1024, (c) => {
        const q = c.createRadialGradient(470, 440, 40, 512, 512, 510); q.addColorStop(0, "#7af0ff"); q.addColorStop(0.3, "#35c4f6"); q.addColorStop(0.62, "#1c8ce0"); q.addColorStop(0.86, "#1457b8"); q.addColorStop(0.95, "#0f3c8c"); q.addColorStop(1, "#123060"); c.fillStyle = q; c.fillRect(0, 0, 1024, 1024);
        c.lineCap = "round"; for (const [R, a, w, o] of [[430, 0.2, 1.1, 0.5], [430, 2.7, 0.8, 0.35], [350, 1.5, 0.9, 0.42], [350, 3.9, 0.7, 0.3], [265, 0.5, 0.8, 0.4], [265, 2.6, 1.0, 0.3], [180, 1.3, 1.1, 0.3]]) { c.strokeStyle = `rgba(170,240,255,${o})`; c.lineWidth = 15; c.beginPath(); c.arc(512, 512, R, a, a + w); c.stroke(); }
        c.fillStyle = "rgba(255,255,255,0.97)"; c.beginPath(); c.ellipse(345, 320, 135, 96, -0.6, 0, 7); c.fill(); c.beginPath(); c.arc(520, 236, 34, 0, 7); c.fill(); c.fillStyle = "rgba(235,252,255,0.85)"; c.beginPath(); c.ellipse(690, 700, 62, 44, -0.6, 0, 7); c.fill();
        for (let i = 0; i < 26; i++) { const a = 6.283 * hash2(i, 71), r = 440 * Math.sqrt(hash2(i, 72)); c.fillStyle = `rgba(230,252,255,${0.4 + 0.5 * hash2(i, 73)})`; c.beginPath(); c.arc(512 + r * Math.cos(a), 512 + r * Math.sin(a), 5 + 9 * hash2(i, 74), 0, 7); c.fill(); }
      });
      const wg = new THREE.RingGeometry(0.0001, 1, 64, 10).rotateX(-Math.PI / 2), w = new THREE.Mesh(wg, twoTone(new THREE.MeshLambertMaterial({ map, emissive: "#ffffff", emissiveMap: map, emissiveIntensity: 0.4 }))); w.scale.set(r, 1, r); w.receiveShadow = true; w.frustumCulled = false; g.add(w); this.root.add(g); this.water.push({ g: wg, x0: Float32Array.from(wg.getAttribute("position").array) });
      // (the closed eyelid of the wink: a warm golden disc under the water, soft and round, never a dark hole)
      const lm = ctex("loLid", 256, 256, (c) => { const q = c.createRadialGradient(128, 104, 10, 128, 128, 127); q.addColorStop(0, "#ffd458"); q.addColorStop(0.6, "#ffba30"); q.addColorStop(0.9, "#f0932a"); q.addColorStop(1, "#c8642a"); c.fillStyle = q; c.fillRect(0, 0, 256, 256); }), l = new THREE.Mesh(new THREE.CircleGeometry(r * 1.0, 48).rotateX(-Math.PI / 2), twoTone(new THREE.MeshLambertMaterial({ map: lm, emissive: "#ffffff", emissiveMap: lm, emissiveIntensity: 0.25 }))); l.position.y = -0.02; l.visible = false; g.add(l); this.lid.push(l);
      const inv = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), g.quaternion, new THREE.Vector3(1, 1, 1)); for (let i = 0; i < 22; i++) { const a = (i / 22) * 6.283, q = 0.2 + 0.14 * hash2(i, x), M = inv.clone().multiply(TRS(Math.cos(a) * (r + 0.08), 0.02, Math.sin(a) * (r + 0.08), a)); b.add(ramp(stone(q * 1.25, q * 0.75, q, 0.9, i), M, i % 4 ? "#4a4478" : P.mossDk, i % 4 ? "#b4b0d4" : P.mossHi), m); }
    }
    // THE LANDMARKS
    for (const L of LANDMARKS) {
      const x = DEEP[0] + L.x, z = DEEP[2] + L.z, y = DEEP[1];
      if (L.kind === "stones") { b.add(ramp(stone(1.15, 0.95, 0.75, 0.86, 1), TRS(x + 0.1, y, z), "#4a3f86", "#a59cd4"), rk); b.add(ramp(stone(0.7, 0.62, 0.6, 0.56, 5), TRS(x - 1.05, y, z + 0.42), "#54498e", "#b4abdc"), rk); b.add(ramp(stone(0.42, 0.34, 0.4, 0.32, 8), TRS(x + 1.15, y, z + 0.5), "#54498e", "#b4abdc"), rk); const it = [[0, 0.8, 0, 0.62, "#8fd048"], [0.52, 0.78, 0.1, 0.5, "#3fa06a"], [-0.5, 0.78, 0.12, 0.46, "#ffc01e"], [-1.05, 0.5, 0.42, 0.42, "#4fae58"]].map(([a1, a2, a3, q, c]) => ({ x: x + (a1 as number), y: y + (a2 as number), z: z + (a3 as number), s: q as number, ry: (a1 as number) * 5, c: c as string })); new Crowd(this.root, bushAt(1), leafMat(), it, true); }
      if (L.kind === "pink") { const g = crownAt(2, 2), c = new THREE.Color("#ff62b0"), q = g.getAttribute("color"); for (let i = 0; i < q.count; i++) q.setXYZ(i, q.getX(i) * c.r, q.getY(i) * c.g, q.getZ(i) * c.b); const tk = new THREE.Group(), cr = new THREE.Mesh(g, leafMat()), tr = new THREE.Mesh(trunkAt(1), barkMat()); tk.add(cr, tr); tk.position.set(x, y, z); tk.rotation.y = 0.4; tk.scale.setScalar(L.s); for (const o of [cr, tr]) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; } this.root.add(tk); }
      if (L.kind === "arch") for (let i = 0; i <= 8; i++) { const a = (i / 8) * Math.PI, q = 0.42 + 0.08 * hash2(i, 9); b.add(ramp(stone(q * 1.1, q, q, 9, i), TRS(x + Math.cos(a) * 1.35, y + 0.2 + Math.sin(a) * 1.6, z, 0, 0, a), "#46568a", "#9ab4da"), rk); }
    }
    b.build(this.root, true); nb.build(this.root, false, NOINK); this.bed = new Crowd(this.root, blossomGeo(), fm, FLOWERS, false, NOINK);
  }
  /** the wink: the right pond closes to a happy bow (its middle up, like a laughing eye) over a golden lid and opens again */
  private w0 = -1;
  update(f: number) {
    // the bed opens like a smile from the middle outwards (story bedAt)
    const bk = [0, 0.25, 0.5, 0.75, 1].map((u) => bedAt(f, u).toFixed(3)).join(); if (bk !== this.bk) { this.bk = bk; const A = (MOUTH.a * 1.07 * Math.PI) / 180; FLOWERS.forEach((q, i) => { const k = bedAt(f, Math.min(1, Math.abs(Math.atan2(q.x - MOUTH.x, q.z - MOUTH.z)) / A)); this.bed.m.setMatrixAt(i, TRS(q.x, q.y - 0.3 * (1 - k), q.z, q.ry, 0, 0, Math.max(1e-4, q.s * k))); }); this.bed.m.instanceMatrix.needsUpdate = true; this.bed.m.visible = bedAt(f, 0) > 0; }
    const w = Math.min(1, smileAt(f).wink); if (w === this.w0) return; this.w0 = w; const { g, x0 } = this.water[1], p = g.getAttribute("position"), k = 1 - 0.8 * w;
    for (let i = 0; i < p.count; i++) { const x = x0[i * 3], z = x0[i * 3 + 2]; p.setXYZ(i, x * (1 - 0.04 * w), 0, z * k + w * (0.16 - 0.42 * (1 - x * x))); } p.needsUpdate = true; this.lid[1].visible = w > 0.01;
  }
}
