// OWNER: agent a (sets). THE STREET: the square (three wide houses, the bays, the pavement), the hook's CANYON, the ROOFS + the skyline. ONE facade builder. Wet reflections = a mirrored copy of the
// house fronts (scale y -1, NOINK) under a partly transparent road with puddles. Windows live in separate self-lit materials: L (eye side), R (ear side), X (normally dark: all on at 772).
// RULES: lanterns in rows of 3+ on wide flat brackets (never a pair, no ropes, no posts); no lamp posts; no towers with a round top; everything wide + chunky.
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { hm, um } from "./sets_mat";
import { sph } from "./props_kit";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { PK_PAL as P, hash2, cityAt, pulseAt, powerAt, hookSide, KERB_Z, KERB_H, FRONT_Z, ROOF_Y, CAN_X, CAN_Z0, CAN_Z1, ROW_X, BAY_DX } from "./story";
type M4 = THREE.Matrix4;
const mulH = (h: string, k: number) => "#" + new THREE.Color(h).multiplyScalar(k).getHexString();
const WALL = () => hm("pkWall", { vertexColors: true, emissive: "#ffffff", emissiveIntensity: 0.0 });
const lit = (k: string) => um("pkLit" + k, { vertexColors: true, fog: true });
export const MATS = { L: () => lit("L"), R: () => lit("R"), X: () => lit("X"), S: () => lit("S"), N: () => lit("N") };
/** A WIDE HOUSE FRONT in its own frame (x along the street 0..w, y up, front face z = 0): shop floor with a big glowing window + scalloped awning + a row of lanterns, window rows above */
export const facade = (b: Bat, mx: M4, w: number, h: number, col: string, seed: number, side: "L" | "R", o: { shop?: boolean; awn?: string } = {}) => {
  const A = (x: number, y: number, z: number, rx = 0, ry = 0, rz = 0, s: number | [number, number, number] = 1) => MM(mx, TRS(x, y, z, ry, rx, rz, s)), wall = WALL(), W = MATS[side](), X = MATS.X(), S = MATS.S();
  b.rbox(wall, w, h, 1.6, 0.12, A(w / 2, h / 2, -0.8), col); b.rbox(wall, w + 0.3, 0.42, 1.0, 0.16, A(w / 2, h, -0.35), mulH(col, 1.35)); b.rbox(wall, w + 0.1, 0.24, 0.3, 0.1, A(w / 2, 3.05, 0.02), P.trim); b.rbox(wall, w, 0.5, 0.24, 0.08, A(w / 2, 0.25, 0.02), mulH(col, 0.55));
  const n = Math.max(1, Math.round(w / 1.5)), dx = w / n;
  for (let y = 4.15, r = 0; y < h - 0.8; y += 1.75, r++) for (let i = 0; i < n; i++) {
    const x = (i + 0.5) * dx, q = hash2(seed * 13 + i, r + 3), on = q < 0.68, m = on ? W : X, gl = q < 0.25 ? P.winHot : q < 0.5 ? P.win : "#ffe6a8";
    b.rbox(wall, 1.06, 1.24, 0.2, 0.2, A(x, y, 0.02), P.trim); b.rbox(m, 0.84, 1.02, 0.06, 0.16, A(x, y, 0.1), on ? gl : "#fff0d0"); b.rbox(wall, 0.86, 0.07, 0.07, 0.03, A(x, y + 0.12, 0.14), P.trim); b.rbox(wall, 1.2, 0.2, 0.34, 0.08, A(x, y - 0.7, 0.12), q > 0.4 ? mulH(P.awnA, 0.9) : P.trim);
    if (q < 0.4) { b.rbox(m, 0.3, 0.7, 0.03, 0.1, A(x - 0.26, y - 0.05, 0.13), "#ff8a5c"); b.rbox(m, 0.3, 0.7, 0.03, 0.1, A(x + 0.26, y - 0.05, 0.13), "#ff8a5c"); }
    if (q > 0.4) for (let k = 0; k < 4; k++) b.sph(wall, A(x - 0.42 + k * 0.28, y - 0.52, 0.18, 0, 0, 0, [0.17, 0.14, 0.14]), 12, k % 2 ? "#3fc46a" : "#ff6fae");
  }
  if (o.shop !== false) {
    b.rbox(wall, w * 0.9, 2.1, 0.2, 0.2, A(w / 2, 1.4, 0.04), P.trim); b.rbox(S, w * 0.9 - 0.3, 1.8, 0.06, 0.14, A(w / 2, 1.4, 0.13), "#ffc46a");
    const g = Math.max(3, Math.round(w / 0.62)); for (let i = 0; i < g; i++) { const q = hash2(seed, i + 40), x = w * 0.07 + ((i + 0.5) / g) * w * 0.86; b.rbox(S, 0.42, 0.34 + 0.4 * q, 0.05, 0.09, A(x, 0.72 + 0.2 * q, 0.17), ["#ff5a8a", "#36c8e0", "#ffef9a", "#9a5cff", "#ff8a3a"][(i + seed) % 5]); b.rbox(S, 0.34, 0.26 + 0.2 * hash2(i, seed), 0.05, 0.09, A(x + 0.05, 1.72, 0.17), ["#36c8e0", "#ff8a3a", "#ff5a8a", "#ffef9a"][(i + seed) % 4]); }
    b.rbox(S, w * 0.9 - 0.3, 0.09, 0.09, 0.03, A(w / 2, 1.42, 0.19), P.trim);
    const s = Math.max(4, Math.round(w / 0.5)), sw = (w * 0.96) / s, ac = o.awn ?? P.awnA; for (let i = 0; i < s; i++) { const x = w * 0.02 + (i + 0.5) * sw, c = i % 2 ? P.awnB : ac; b.rbox(wall, sw * 1.0, 0.1, 1.0, 0.04, A(x, 2.68, 0.52, 0.42), c); b.sph(wall, A(x, 2.46, 0.97, 0, 0, 0, [sw / 2, 0.16, 0.06]), 14, c); }
    const ln = Math.max(3, Math.round(w / 0.85)); b.rbox(wall, w * 0.96, 0.12, 0.2, 0.05, A(w / 2, 3.36, 0.22), mulH(P.trim, 0.7)); for (let i = 0; i < ln; i++) { const x = ((i + 0.5) / ln) * w; b.sph(MATS.N(), A(x, 3.16, 0.26, 0, 0, 0, [0.2, 0.17, 0.2]), 18, i % 2 ? P.lantern2 : P.lantern); }
  }
};
/** the wet road: dark violet stones with see-through puddles */
const roadTex = () => ctex("pkRoad", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024); g.fillStyle = "rgba(58,48,138,0.86)"; g.fillRect(0, 0, 1024, 1024);
  for (let r = 0; r < 16; r++) for (let i = 0; i < 9; i++) { const q = hash2(r * 9 + i, 5), x = i * 128 - (r % 2) * 64; g.fillStyle = `rgba(${74 + 40 * q},${56 + 26 * q},${156 + 50 * q},0.5)`; g.beginPath(); g.roundRect(x + 5, r * 64 + 5, 118, 54, 20); g.fill(); }
  g.globalCompositeOperation = "destination-out"; for (let i = 0; i < 9; i++) { const x = 1024 * hash2(i, 11), y = 1024 * hash2(i, 12), r = 70 + 90 * hash2(i, 13); for (const [ox, oy] of [[0, 0], [1024, 0], [-1024, 0], [0, 1024], [0, -1024]]) { const q = g.createRadialGradient(x + ox, y + oy, r * 0.8, x + ox, y + oy, r); q.addColorStop(0, "rgba(0,0,0,0.62)"); q.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = q; g.save(); g.translate(0, 0); g.beginPath(); g.ellipse(x + ox, y + oy, r, r * 0.72, 0.2, 0, 7); g.fill(); g.restore(); } }
});
const mirror = (parent: THREE.Object3D, ms: THREE.Mesh[]) => { const g = new THREE.Group(); g.scale.y = -1; for (const m of ms) { const c = new THREE.Mesh(m.geometry, m.material); c.layers.set(NOINK); c.frustumCulled = false; g.add(c); } parent.add(g); return g; };
export const roadMesh = (w: number, d: number, x: number, z: number) => {
  const t = roadTex().clone(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(w / 4, d / 4); t.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), hm(`pkRoad${w}|${d}`, { map: t, transparent: true })); m.rotation.x = -Math.PI / 2; m.position.set(x, 0, z); m.receiveShadow = true; m.frustumCulled = false; m.renderOrder = 1; m.layers.set(NOINK); return m;
};
export class StreetShell {
  root = new THREE.Group(); private square = new THREE.Group(); private canyon = new THREE.Group(); private roofs = new THREE.Group();
  constructor() {
    this.root.add(this.square, this.canyon, this.roofs); const mag = new Bat(), sq = new Bat(), cn = new Bat(), rf = new Bat(), wall = WALL();
    // ---- the magenta house (it carries the signs) stands in both; its neighbours in the square
    facade(mag, TRS(-3.7, 0, FRONT_Z), 7.4, ROOF_Y, P.magWall, 2, "L"); facade(sq, TRS(-11.4, 0, FRONT_Z + 0.2), 7.6, 7.4, P.blueWall, 5, "L", { awn: "#ffb52a" }); facade(sq, TRS(3.8, 0, FRONT_Z + 0.2), 7.6, 7.8, P.turqWall, 7, "R", { awn: "#8a5cff" });
    // the pavement + a chunky kerb, planters under the shop windows
    sq.rbox(wall, 30, KERB_H * 2, 2.4, 0.06, TRS(0, 0, KERB_Z - 1.2), P.pave); sq.rbox(wall, 30, KERB_H * 2 + 0.04, 0.26, 0.06, TRS(0, 0, KERB_Z), P.kerb);
    for (let i = 0; i < 7; i++) { const x = -7.2 + i * 2.4; sq.rbox(wall, 1.5, 0.42, 0.44, 0.1, TRS(x, KERB_H + 0.21, FRONT_Z + 0.55), i % 2 ? "#ff8a5c" : "#ffd23a"); for (let k = 0; k < 5; k++) sq.sph(wall, TRS(x - 0.56 + k * 0.28, KERB_H + 0.5, FRONT_Z + 0.55, 0, 0, 0, [0.22, 0.19, 0.2]), 14, k % 2 ? "#36b86a" : "#5fe07a"); }
    // painted bay marks: wide soft rounded blocks
    for (const x of [...ROW_X, 0]) for (const s of [-1, 1]) sq.rbox(wall, 0.16, 0.012, 0.6, 0.005, TRS(x + s * BAY_DX / 2, 0.006, -1.75), "#fff0d8");
    // ---- the canyon
    const cols = [P.blueWall, P.turqWall, P.violWall, P.magWall, P.blueWall, P.turqWall], aw = [P.awnA, "#ffb52a", "#36c8e0", "#8a5cff"], L = 5.4;
    for (let z = CAN_Z0, i = 0; z < CAN_Z1; z += L, i++) { facade(cn, TRS(-CAN_X, 0, z + L, Math.PI / 2), L - 0.05, 6.4 + 1.4 * hash2(i, 1), cols[i % 6], 20 + i, "L", { awn: aw[i % 4] }); facade(cn, TRS(CAN_X, 0, z, -Math.PI / 2), L - 0.05, 6.4 + 1.4 * hash2(i, 2), cols[(i + 2) % 6], 40 + i, "R", { awn: aw[(i + 2) % 4] }); }
    for (const s of [-1, 1]) cn.rbox(wall, 0.9, KERB_H * 2, CAN_Z1 - CAN_Z0, 0.06, TRS(s * (CAN_X - 0.3), 0, (CAN_Z0 + CAN_Z1) / 2), P.pave);
    // ---- the roofs + the skyline (wide stepped blocks with warm windows; flat tops only)
    rf.rbox(wall, 7.6, 0.3, 5, 0.1, TRS(0, ROOF_Y, FRONT_Z - 2.3), P.roof); for (let i = 0; i < 6; i++) rf.rbox(wall, 1.16, 0.5, 0.3, 0.12, TRS(-3.05 + i * 1.22, ROOF_Y + 0.02, FRONT_Z + 0.05), i % 2 ? "#ff7ab8" : P.magWall);
    for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) {
      const q = hash2(r * 17 + i, 3), w = 4.2 + 2.2 * q, hgt = 7.2 + r * 2.9 + 4.6 * hash2(i, r + 8), x = (i - 4) * (5.2 + r * 1.2) + 1.6 * q, z = -15 - r * 9, c = ["#3a3ac8", "#a83aa8", "#1f8ab8", "#6a3cc4", "#d0508a"][(i + r * 2) % 5], sd = x < 0 ? MATS.L() : MATS.R();
      rf.rbox(wall, w, hgt, 4, 0.2, TRS(x, hgt / 2, z), c); rf.rbox(wall, w * 0.62, 1.5, 3, 0.18, TRS(x + 0.3 * w * (q - 0.5), hgt + 0.7, z), mulH(c, 1.25)); rf.rbox(wall, w + 0.24, 0.3, 4.2, 0.1, TRS(x, hgt, z), mulH(c, 1.5));
      for (let u = 0; u < 4; u++) for (let v = 0; v < 8; v++) { const k = hash2(i * 31 + u + r * 7, v + r), y = hgt - 0.95 - v * 1.15; if (y < 0.6 || k < 0.16) continue; rf.rbox(k > 0.62 ? MATS.X() : sd, 0.62, 0.62, 0.08, 0.1, TRS(x + (u - 1.5) * (w / 4.3), y, z + 2.03), k < 0.4 ? P.winHot : "#ffe09a"); }
    }
    mirror(this.root, mag.build(this.root, false)); mirror(this.square, sq.build(this.square, false)); mirror(this.canyon, cn.build(this.canyon, false)); rf.build(this.roofs, false);
    this.root.add(roadMesh(40, 48, 0, 16));
    const bed = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), um("pkBed", { color: "#241c6a" })); bed.rotation.x = -Math.PI / 2; bed.position.y = -14; bed.layers.set(NOINK); this.root.add(bed);
  }
  update(f: number) { const hk = hookSide(f); this.square.visible = !hk; this.canyon.visible = hk; this.roofs.visible = true; }
}
const C = new THREE.Color(), D = new THREE.Color("#4a4ac0"), W1 = new THREE.Color("#ffffff");
/** the window light of the whole city from THE TABLE (story cityAt) */
export const cityLight = (f: number) => {
  const c = cityAt(f), p = 1 + 0.45 * c.pulse; void powerAt; void pulseAt;
  for (const [k, v] of [["L", c.L], ["R", c.R]] as const) (MATS[k]() as THREE.MeshBasicMaterial).color.copy(D).lerp(W1, Math.min(1, v)).multiplyScalar(Math.max(1, v) * p * 0.98);
  (MATS.X() as THREE.MeshBasicMaterial).color.copy(C.copy(D).multiplyScalar(0.9)).lerp(W1, c.extra).multiplyScalar(1 + 0.5 * c.extra * c.pulse); (MATS.S() as THREE.MeshBasicMaterial).color.setScalar((0.6 + 0.4 * c.R) * (0.9 + 0.35 * c.pulse)); (MATS.N() as THREE.MeshBasicMaterial).color.setScalar((0.6 + 0.4 * c.R) * (1.15 + 0.5 * c.pulse));
};
