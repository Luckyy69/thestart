// OWNER: agent a (sets). THE HALL, a glossy toy spaceport: mirror floor, the three CARPETS (glow = laneAt.go: running light chevrons that travel WITH the line), low flat dividers with a round light chase, leafy planters,
// a quilted barrel vault with broad ribs full of warm bulbs, wide flat ceiling lamps, soft square windows, a gallery with lit kiosks on both sides, the panoramic end window over three luggage hoods.
// RULES: nothing on sticks, no posts, no ropes; planters stand at |x| > 2; nothing tall behind a head; no rings.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { Bat, TRS, V3, MM } from "./sets_kit";
import { hallMat, floorMat, carpetMat, CarpetU, MIRROR, HU, spaceMat, SpaceU } from "./sets_fx";
import { planter } from "./sets_plant";
import { puff } from "./props_kit";
import { Glows } from "./lightfx_kit";
import { LANE_X, LANE_W, LANE_Z0, LANE_Z1, LANE_COL, DIV_X, WIN_Z, WIN_W, WIN_H, Lane, laneAt, nightAt, slowAt, hash2, cycSin } from "./story";
const R0 = 5.4, Y0 = 0.7, BAY = 2.7, NB = 10, ZB = WIN_Z + 1.2, DULL = ["#86673c", "#2c6270", "#80434e"];
const DOT = 0.46, ND = Math.floor((LANE_Z1 - LANE_Z0) / DOT), LAMP = 0.62, NL = Math.floor((LANE_Z1 - LANE_Z0) / LAMP);
const lin = (h: string) => new THREE.Color(h);
/** a soft pillow panel on the vault: angle a0..a1, z0..z1, bulging inward by t; the seam is painted dark, the crown is lit warm by the lamps */
const quilt = (a0: number, a1: number, z0: number, z1: number, col: string, crown: number) => {
  const n = 12, pos: number[] = [], cl: number[] = [], idx: number[] = [], C = lin(col), S = lin("#5a3a9c"), W = lin("#ffd9a0"), c = new THREE.Color();
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) {
    const u = (i / n) * 2 - 1, v = (j / n) * 2 - 1, uu = Math.sign(u) * Math.pow(Math.abs(u), 0.72), vv = Math.sign(v) * Math.pow(Math.abs(v), 0.72), e = Math.max(0, 1 - Math.pow(Math.pow(Math.abs(uu), 9) + Math.pow(Math.abs(vv), 9), 1 / 3)), a = (a0 + a1) / 2 + (uu * (a1 - a0)) / 2, r = R0 - 0.13 * Math.pow(e, 0.6);
    pos.push(Math.cos(a) * r, Y0 + Math.sin(a) * r, (z0 + z1) / 2 + (vv * (z1 - z0)) / 2); const k = Math.pow(e, 0.45), L = Math.exp(-Math.pow((a - Math.PI / 2) / 0.46, 2)) * Math.exp(-Math.pow(vv * 0.9, 2)) * crown;
    c.copy(S).lerp(C, k).multiplyScalar(0.92 + 0.12 * k); c.r += W.r * L * 0.5; c.g += W.g * L * 0.42; c.b += W.b * L * 0.3; cl.push(c.r, c.g, c.b);
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, d = a + n + 1; idx.push(a, b, d, b, d + 1, d); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
const rr = (w: number, h: number, r: number) => { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false); s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false); s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false); s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false); return s; };
const frame = (w: number, h: number, r: number, t: number, d: number) => { const s = rr(w + 2 * t, h + 2 * t, r + t); s.holes.push(rr(w, h, r)); return new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 10 }); };
/** a broad flat arch rib (w along z, t thick) */
const rib = (w: number, t: number) => { const r = R0 - 0.02, s: THREE.Vector2[] = [], q = 0.07; for (const [x, y] of [[r, -w / 2], [r - t + q, -w / 2], [r - t, -w / 2 + q], [r - t, w / 2 - q], [r - t + q, w / 2], [r, w / 2]]) s.push(new THREE.Vector2(x, y)); return new THREE.LatheGeometry(s, 64, 0, Math.PI); };
export class HallShell {
  root = new THREE.Group(); private front = new THREE.Group(); private cu: CarpetU[] = []; private dots: THREE.InstancedMesh; private lamps: THREE.InstancedMesh; private bulbs: THREE.InstancedMesh; private nb = 0; private glow: Glows; private plate: THREE.MeshBasicMaterial; private kio: THREE.MeshBasicMaterial; private haze: Glows; private M = new THREE.Matrix4(); private c = new THREE.Color();
  constructor(space: SpaceU) {
    const b = new Bat(), lb = new Bat(), wall = hallMat("quWall", 0.1), gl = hallMat("quGloss", 0.45), leaf = hallMat("quLeaf", 0.16), sky = spaceMat(space), lampP: THREE.Vector3[] = [];
    // the quilted vault: 7 soft panels per bay, cream crown -> peach -> pink -> violet flanks
    const TONE7 = ["#7a5ae0", "#ff7f9c", "#ffb48c", "#ffe6c8", "#ffb48c", "#ff7f9c", "#7a5ae0"], ALT = ["#6a4ad4", "#f56c92", "#ffa27e", "#fff0da", "#ffa27e", "#f56c92", "#6a4ad4"];
    for (let i = 0; i < NB; i++) for (let k = 0; k < 7; k++) { const z = ZB + (i - 1) * BAY; b.add(quilt((k * Math.PI) / 7, ((k + 1) * Math.PI) / 7, z, z + BAY, (i & 1 ? ALT : TONE7)[k], 1), wall); }
    const RB = rib(0.52, 0.26), bulbM: THREE.Matrix4[] = [];
    for (let i = 0; i < NB; i++) { const z = ZB + i * BAY; b.add(RB, gl, new THREE.Matrix4().makeBasis(V3(0, 1, 0), V3(0, 0, 1), V3(1, 0, 0)).setPosition(0, Y0, z), i & 1 ? "#ff8a5c" : "#6f4fe6"); for (let k = 0; k < 15; k++) { const a = Math.PI * (0.06 + (0.88 * k) / 14), r = R0 - 0.27; bulbM.push(new THREE.Matrix4().makeScale(0.075, 0.075, 0.075).setPosition(Math.cos(a) * r, Y0 + Math.sin(a) * r, z)); } }
    // wide flat ceiling lamps, one per bay, flush under the crown
    const plate = new Bat(), pm = (this.plate = new THREE.MeshBasicMaterial({ color: "#ffffff", vertexColors: true, fog: false })), km = (this.kio = new THREE.MeshBasicMaterial({ color: "#ffffff", vertexColors: true, fog: false }));
    for (let i = 0; i < NB - 1; i++) { const z = ZB + (i + 0.5) * BAY, y = Y0 + R0 - 0.24; b.add(puff(2.2, 0.5, 1.62, 4.5, 8), gl, TRS(0, y + 0.06, z), i & 1 ? "#ff8a5c" : "#8a6af0"); b.add(puff(1.84, 0.5, 1.28, 4.5, 8), gl, TRS(0, y, z), "#fff2e6"); plate.add(puff(1.5, 0.5, 0.96, 4.5, 8), pm, TRS(0, y - 0.045, z), "#fff0d6"); lampP.push(V3(0, y - 0.4, z)); }
    // soft square windows in the flanks (the same sky behind them)
    for (const sd of [-1, 1]) for (let i = 0; i < NB - 1; i++) {
      const a = 0.71, z = ZB + (i + 0.5) * BAY, r = R0 - 0.1, n = V3(-sd * Math.cos(a), -Math.sin(a), 0), up = V3(-sd * Math.sin(a), Math.cos(a), 0), xx = new THREE.Vector3().crossVectors(up, n), W = new THREE.Matrix4().makeBasis(xx, up, n).setPosition(sd * Math.cos(a) * r, Y0 + Math.sin(a) * r, z);
      b.add(frame(1.42, 1.0, 0.3, 0.17, 0.13), gl, W, i & 1 ? "#ffe9cc" : "#ffc23a"); const g = new THREE.Mesh(new THREE.ShapeGeometry(rr(1.5, 1.08, 0.33), 10), sky); g.applyMatrix4(MM(W, TRS(0, 0, 0.07))); g.frustumCulled = false; this.root.add(g);
    }
    // THE GALLERY on both sides: a rounded ledge over lit kiosks with striped awnings; toy blocks on their shelves (no text)
    const KC = ["#16b8c4", "#ff6a7a", "#ffb52a", "#8a6af0"];
    for (const sd of [-1, 1]) {
      b.rbox(gl, 1.5, 0.34, 24, 0.09, TRS(sd * 5.05, 2.42, -5), "#ff9a76", 4); b.rbox(gl, 1.4, 0.26, 24, 0.07, TRS(sd * 5.05, 2.66, -5), "#fff0d8", 4); b.box(wall, sd * 5.3, 0, -17, sd * 5.6, 2.4, 7, "#5a3cc0");
      for (let i = 0; i < 8; i++) {
        const z = -14.6 + i * 2.7, col = KC[(i + (sd > 0 ? 2 : 0)) % 4], x = sd * 4.95, B = TRS(x, 0, z, -sd * Math.PI / 2);
        b.add(puff(2.3, 0.78, 0.9, 8, 8), gl, MM(B, TRS(0, 0.39, 0.1)), col); b.rbox(gl, 2.42, 0.16, 1.04, 0.05, MM(B, TRS(0, 0.8, 0.12)), "#fff0d8", 4); b.add(new THREE.ShapeGeometry(rr(2.1, 1.2, 0.16), 8), km, MM(B, TRS(0, 1.42, -0.27)), "#ffcf7a");
        for (let q = 0; q < 4; q++) b.add(puff(0.34 + 0.1 * hash2(i, q), 0.26 + 0.16 * hash2(q, i), 0.2, 6, 6), gl, MM(B, TRS(-0.72 + q * 0.48, 1.0, -0.1)), KC[(q + i + 1) % 4]);
        for (let q = 0; q < 5; q++) b.add(puff(0.5, 0.42, 0.95, 5, 6), gl, MM(B, TRS(-0.96 + q * 0.48, 1.84, 0.18, 0, 0.42)), q & 1 ? "#fff0d8" : col);
      }
      for (let i = 0; i < 19; i++) bulbM.push(new THREE.Matrix4().makeScale(0.07, 0.07, 0.07).setPosition(sd * 4.33, 2.42, -15.4 + i * 1.12));
    }
    for (const sd of [-1, 1]) for (let i = 0; i < 6; i++) planter(b, lb, gl, leaf, sd * 2.78, 0, -14 + i * 3.1, (i + (sd > 0 ? 1 : 0)) % 3, i * 2 + (sd > 0 ? 1 : 0), i & 1 ? ["#ff7fa6", "#ffe0ea"] : ["#7a5ae8", "#ffe9c8"]);
    // the end wall: the panoramic window with a fat soft rim, a sill of leaves, three lit luggage hoods the carpets come out of
    const w = new THREE.Shape(), hw = WIN_W / 2; w.moveTo(-6, -0.2); w.lineTo(6, -0.2); w.lineTo(6, 7); w.lineTo(-6, 7); w.closePath(); const h = new THREE.Path(), y1 = 1.25; h.moveTo(-hw, y1 - 0.1); h.lineTo(hw, y1 - 0.1); h.lineTo(hw, y1); h.absellipse(0, y1, hw, WIN_H - y1, 0, Math.PI, false); h.lineTo(-hw, y1 - 0.1); w.holes.push(h);
    b.add(new THREE.ExtrudeGeometry(w, { depth: 0.3, bevelEnabled: false, curveSegments: 40 }), wall, TRS(0, 0, WIN_Z), "#6a48d8"); const arc: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI; arc.push(V3(Math.cos(a) * (hw + 0.02), y1 + Math.sin(a) * (WIN_H - y1), WIN_Z + 0.3)); if (i % 2 === 1) bulbM.push(new THREE.Matrix4().makeScale(0.08, 0.08, 0.08).setPosition(arc[i].x * 0.985, arc[i].y - 0.02, WIN_Z + 0.56)); }
    b.tube(gl, arc, 0.24, 80, "#ffb27a", 12); b.add(puff(10.8, 0.34, 0.9, 8), gl, TRS(0, y1 - 0.12, WIN_Z + 0.5), "#fff0d8"); b.add(puff(10.6, 0.16, 0.8, 8), gl, TRS(0, y1 - 0.36, WIN_Z + 0.5), "#ff9a76");
    for (let i = 0; i < 9; i++) b.add(puff(1.16, 0.74, 0.2, 7, 7), wall, TRS(-4.8 + i * 1.2, 0.5, WIN_Z + 0.32), i & 1 ? "#ff8fa8" : "#a07cf4");
    LANE_X.forEach((x, l) => { b.add(puff(0.92, 0.86, 1.5, 7), gl, TRS(x, 0.42, LANE_Z0 + 0.05), LANE_COL[l]); b.add(new THREE.ShapeGeometry(rr(0.68, 0.56, 0.12), 8), km, TRS(x, 0.38, LANE_Z0 + 0.805), "#8a4ad0"); });
    for (const sd of [-1, 1]) planter(b, lb, gl, leaf, sd * 3.6, y1 - 0.3, WIN_Z + 0.75, sd > 0 ? 1 : 0, 4 + sd, ["#ff9a76", "#fff0d8"], 0.62);
    b.build(this.root); lb.build(this.root, false, NOINK); plate.build(this.root);
    // the low flat dividers
    const dv = new Bat(), dF = new Bat(), dg = new THREE.Group(); this.root.add(dg); dg.add(this.front); for (const dx of DIV_X) { dv.rbox(gl, 0.15, 0.08, -LANE_Z0, 0.035, TRS(dx, 0.03, LANE_Z0 / 2), "#f4e2ff", 4); dF.rbox(gl, 0.15, 0.08, LANE_Z1 + 0.1, 0.035, TRS(dx, 0.03, LANE_Z1 / 2 - 0.05), "#f4e2ff", 4); } dv.build(dg, false, NOINK); dF.build(this.front, false, NOINK);
    const fl = new THREE.Mesh(new THREE.PlaneGeometry(15, 32), floorMat("quFloorH", 0.92, "#8f74ea", "#6f52d2")); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0, -4); fl.receiveShadow = true; fl.frustumCulled = false; MIRROR.hook(fl); this.root.add(fl);
    LANE_X.forEach((lx, l) => { const u: CarpetU = { uS: { value: 0 }, uGo: { value: 0 }, uC: { value: lin(LANE_COL[l]) }, uD: { value: lin(DULL[l]) }, uX: { value: lx } }; this.cu.push(u); const g = new THREE.Mesh(new THREE.PlaneGeometry(LANE_W, LANE_Z1 - LANE_Z0).rotateX(-Math.PI / 2), carpetMat(u)); g.layers.set(NOINK); g.position.set(lx, 0.036, (LANE_Z0 + LANE_Z1) / 2); g.receiveShadow = true; g.frustumCulled = false; dg.add(g); });
    const inst = (n: number, geo: THREE.BufferGeometry, p: THREE.Object3D) => { const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ toneMapped: false, fog: false }), n); m.layers.set(NOINK); m.frustumCulled = false; p.add(m); return m; }, disc = (r: number) => new THREE.CircleGeometry(r, 20).rotateX(-Math.PI / 2);
    this.dots = inst(ND * 6, disc(0.03), dg); this.lamps = inst(NL * 4, disc(0.052), dg); this.nb = bulbM.length; this.bulbs = inst(this.nb, new THREE.SphereGeometry(1, 10, 6), this.root); bulbM.forEach((m, i) => { this.bulbs.setMatrixAt(i, m); this.bulbs.setColorAt(i, this.c.set("#ffffff")); });
    MIRROR.hide.push(fl, dg);
    this.glow = new Glows(this.root, lampP.map((p) => ({ p, s: 3.4, bias: 0.2 })), 0.3, true);
    // haze: big soft breaths of light in the depth, in front of the end window (never near the cast)
    this.haze = new Glows(this.root, [{ p: V3(-3.4, 1.7, -14.6), s: 8 }, { p: V3(3.6, 1.9, -14.2), s: 8 }, { p: V3(0, 0.9, -13.4), s: 9 }, { p: V3(-4.2, 1.6, -8), s: 4.6 }, { p: V3(4.2, 1.6, -9.5), s: 4.6 }], 1.2, true);
  }
  update(f: number) {
    const n = nightAt(f), L = ([0, 1, 2] as Lane[]).map((l) => laneAt(l, f)), dim = 1 - 0.62 * slowAt(f), c = this.c, br = 1 + 0.05 * cycSin(f, 0.5);
    (HU.uWinC.value as THREE.Vector3).set(0.95 - 0.4 * n, 0.5 - 0.36 * n, 0.38 + 0.2 * n); [HU.uL0, HU.uL1, HU.uL2].forEach((u, l) => { c.set(LANE_COL[l]).multiplyScalar((0.75 + 0.75 * n) * L[l].go); u.value.set(c.r, c.g, c.b); }); HU.uRimC.value.set(0.42 - 0.12 * n, 0.24 - 0.06 * n, 0.3 + 0.3 * n); HU.uDim.value = dim; HU.uScr.value.w = 0;
    let k = 0, q = 0; const cut = f >= 806 && f < 834; this.front.visible = !cut;   // (the last laugh: her case stands on that spot: no divider may come out from under it)
    L.forEach((s, l) => {
      const u = this.cu[l]; u.uS.value = s.s; u.uGo.value = s.go;
      for (let i = 0; i < ND; i++) for (const sd of [-1, 1]) { const z = LANE_Z0 + 0.2 + ((((i * DOT + s.s) % (ND * DOT)) + ND * DOT) % (ND * DOT)); this.dots.setMatrixAt(k, this.M.makeTranslation(LANE_X[l] + sd * 0.318, 0.043, z)); this.dots.setColorAt(k++, c.set(DULL[l]).multiplyScalar(0.85 * dim).lerp(new THREE.Color("#fff8dc").multiplyScalar(1.25), s.go)); }
    });
    // the floor lights in the dividers: a round chase beside a running line
    DIV_X.forEach((x, d) => { const a = L[d - 1], e = L[d]; for (let i = 0; i < NL; i++) { const z = LANE_Z0 + 0.3 + i * LAMP, ch = (s?: { s: number; go: number }) => (s ? s.go * (0.3 + 0.7 * Math.pow(0.5 + 0.5 * Math.sin((z - 3 * s.s) * 2.6), 3)) : 0), v = Math.max(ch(a), ch(e)); this.lamps.setMatrixAt(q, this.M.makeTranslation(x, cut && z > -0.1 ? -5 : 0.074, z)); this.lamps.setColorAt(q++, c.set("#8f78b8").multiplyScalar(dim).lerp(new THREE.Color("#ffe890").multiplyScalar(1.6), v)); } });
    const bc = new THREE.Color("#ffe6b4").multiplyScalar(1.05).lerp(new THREE.Color("#ffc470").multiplyScalar(1.7), n).multiplyScalar(0.35 + 0.65 * dim); for (let i = 0; i < this.nb; i++) this.bulbs.setColorAt(i, bc);
    this.plate.color.setRGB(1.5, 1.32, 1.3).lerp(new THREE.Color(1.75, 1.4, 1.15), n).multiplyScalar(dim * br); this.kio.color.setRGB(1.0, 0.98, 0.95).lerp(new THREE.Color(1.35, 1.12, 0.95), n).multiplyScalar(dim);
    for (let i = 0; i < this.glow.n; i++) this.glow.col(i, c.set("#ffc27a"), (0.16 + 0.16 * n) * dim * br); this.glow.commit(true);
    ["#ff9a7a", "#ff9ab0", "#ffb48a", "#ffb060", "#ffb060"].forEach((h, i) => this.haze.col(i, c.set(h).lerp(new THREE.Color(["#c03ae0", "#5a5aff", "#e04ab8", "#ff9a50", "#ff9a50"][i]), n), (i > 2 ? 0.07 : 0.2) * dim)); this.haze.commit(true);
    for (const m of [this.dots, this.lamps, this.bulbs]) { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }
  }
}
