// OWNER: agent a (sets). THE STREET: the square (five wide houses with different shops, pavement, bays), the hook's CANYON, the ROOFS + the layered skyline, the wet mirror road.
// Windows live in self-lit materials: L (eye side), R (ear side), X (normally dark: they light up in a wave at 772). `rowX` slides the house row across HARD CUTS only: every shot sees another shop.
// RULES: lanterns in rows of 3+ (never a pair, no ropes, no posts); no lamp posts; no towers with a round top; everything wide + chunky.
import * as THREE from "three";
import { Bat, TRS, MM } from "./sets_kit";
import { NIGHT, WetRoad, nm, litU } from "./sets_night";
import { facade, card, clump, mulH, MATS, WALL, PAVE, Spot, House } from "./sets_house";
import { winUv } from "./sets_tex";
import { Glows } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
import { PK_PAL as P, hash2, cityAt, hookSide, smooth, BEAT, KERB_Z, KERB_H, FRONT_Z, ROOF_Y, CAN_X, CAN_Z0, CAN_Z1, ROW_X, BAY_DX } from "./story";
export { facade, MATS };
/** the house row's slide (m) per shot: 0 wherever the roof signs or the lift are in the picture (215-351, 409-440, 617-698, 780-800) */
export const rowX = (f: number) => (hookSide(f) ? 0 : f < 92 ? 0 : f < 118 ? 0.9 : f < 172 ? 4.1 : f < 194 ? -6.4 : f < 215 ? -4.6 : f < 440 ? 0 : f < 477 ? 5.6 : f < 681 ? 0 : f < 698 ? -2.2 : f < 729 ? -5.9 : f < 757 ? -5.9 : f < 780 ? 7.4 : 0);
export const roadMesh = (w: number, d: number, x: number, z: number) => new WetRoad(w, d, x, z);
const FAR = (k: number) => nm("Far" + k, { nk: 0.85, warm: 0, far: [0.35, 0.55, 0.72, 0.84][k] });
/** soft halos round the lanterns, windows and shop fronts (world positions; `off` = the row's slide) */
export class Halos {
  g: Glows; constructor(parent: THREE.Object3D, private sp: Spot[]) { this.g = new Glows(parent, sp.map((s) => ({ p: s.kind === "S" ? s.p.clone().setY(1.3) : s.p, s: s.kind === "S" ? s.s * 1.5 : s.s, bias: s.kind === "S" ? 0.1 : 0.12 })), 0.6, true); }
  set(on: boolean, off: number, L: number, R: number, pulse: number, warm: THREE.Color, full = 0) { if (!on) { this.g.commit(false); return; } (this.g.mat.uniforms.uOff.value as THREE.Vector3).set(off, 0, 0); const c = new THREE.Color(); this.sp.forEach((s, i) => { c.set(s.col).lerp(warm, s.kind === "N" ? 0.15 : 0.35); this.g.col(i, c, (1 + 0.9 * full) * (s.side === "R" ? R : L) * (s.kind === "N" ? 0.42 + 0.34 * pulse : s.kind === "S" ? 0.09 + 0.05 * pulse : 0.19 + 0.09 * pulse)); }); this.g.commit(true); }
}
/** one far block: broad, stepped, with roof boxes, gardens and warm windows. No round tops, nothing thin */
export const block = (rf: Bat, x: number, z: number, w: number, h: number, c: string, seed: number, k: number, wall = FAR(k)) => {
  rf.rbox(wall, w, h, 4, 0.1, TRS(x, h / 2, z), c); rf.rbox(wall, w + 0.26, 0.26, 4.2, 0.08, TRS(x, h, z), mulH(c, 1.55)); const t = seed % 4, q = hash2(seed, 71);
  if (t === 0) { rf.rbox(wall, w * 0.62, 1.4, 3, 0.1, TRS(x + 0.2 * w * (q - 0.5), h + 0.7, z), mulH(c, 1.2)); rf.rbox(wall, w * 0.66, 0.2, 3.2, 0.07, TRS(x + 0.2 * w * (q - 0.5), h + 1.4, z), mulH(c, 1.6)); }
  else if (t === 1) for (let i = 0; i < 3; i++) { const s = new THREE.Shape(), u = w / 3; s.moveTo(0, 0); s.lineTo(u, 0); s.lineTo(u, 0.95); s.closePath(); rf.add(new THREE.ExtrudeGeometry(s, { depth: 3, bevelEnabled: false }), wall, TRS(x - w / 2 + i * u, h + 0.1, z - 1.2), mulH(c, 1.3)); }
  else if (t === 2) { rf.rbox(wall, w * 0.86, 0.34, 2.4, 0.08, TRS(x, h + 0.26, z), mulH(c, 0.8)); clump(rf, TRS(x, h + 0.4, z + 0.6), w * 0.8, 0.8, 1.2, seed, [], ["#1f6a78", "#2a8a80", "#3aa88a"], 9); }
  else { const s = new THREE.Shape(); s.moveTo(-w / 2 - 0.1, 0); s.lineTo(w / 2 + 0.1, 0); s.lineTo(w * 0.24, 1.35); s.lineTo(-w * 0.24, 1.35); s.closePath(); rf.add(new THREE.ExtrudeGeometry(s, { depth: 4, bevelEnabled: false }), wall, TRS(x, h + 0.1, z - 2), mulH(c, 0.72)); }
  const n = Math.max(3, Math.round(w / 1.15)); for (let u = 0; u < n; u++) for (let v = 0; v < 9; v++) { const g = hash2(seed * 31 + u, v + k * 5), y = h - 0.95 - v * 1.2; if (y < 0.6 || g < 0.14) continue; const on = g < 0.6; card(rf, on ? (x < 0 ? MATS.L() : MATS.R()) : MATS.X(), 0.56, 0.72, winUv(7), TRS(x + (u - (n - 1) / 2) * (w / (n + 0.3)), y, z + 2.02), g < 0.35 ? "#ffd0b0" : "#ffffff"); }
};
export class StreetShell {
  root = new THREE.Group(); private square = new THREE.Group(); private canyon = new THREE.Group(); private roofs = new THREE.Group(); private mag = new THREE.Group(); private hs: Halos; private hc: Halos; private hm2: Halos; private mist: Glows;
  constructor() {
    this.root.add(this.square, this.canyon, this.roofs, this.mag); const mag = new Bat(), sq = new Bat(), st = new Bat(), cn = new Bat(), rf = new Bat(), wall = WALL(), Sq: Spot[] = [], Sm: Spot[] = [], Sc: Spot[] = [];
    // ---- THE ROW: [violet: cosy + lamps] [blue, stepped gable: toys + door + flowers] [MAGENTA, tiles: flowers + door + bakery] [turquoise, round gable: lamps + door + toys] [plum: snacks]
    facade(mag, TRS(-3.7, 0, FRONT_Z), 7.4, ROOF_Y, "#b02a90", 2, "L", { split: 3.7, spots: Sm, win: "shutter", roof: "tile", acc: "#1f8fa8", off: [3], units: [{ t: "shop", w: 2.55, k: "flower", awn: ["#2fb8a0", P.awnB, 8] }, { t: "door", w: 1 }, { t: "shop", w: 3.1, k: "bakery", awn: [P.awnA, P.awnB, 10] }] });
    const Z = FRONT_Z + 0.2, H = (x: number, w: number, h: number, c: string, s: number, side: "L" | "R", o: House) => facade(sq, TRS(x, 0, Z), w, h, c, s, side, { spots: Sq, ...o });
    H(-11.4, 7.6, 7.1, "#3450a8", 5, "L", { win: "arch", roof: "step", acc: "#ff7a4a", units: [{ t: "shop", w: 3.0, k: "toy", awn: ["#ffb52a", "#ff6a3a", 0] }, { t: "door", w: 1 }, { t: "shop", w: 2.7, k: "cosy", awn: ["#ff7ab0", P.awnB, 8] }] });
    H(3.8, 7.6, 7.6, "#0f8298", 7, "R", { win: "bay", roof: "gable", acc: "#ff5a8a", units: [{ t: "shop", w: 2.7, k: "lamp", awn: ["#7a4cf0", "#ffd87a", 8] }, { t: "door", w: 1 }, { t: "shop", w: 3.0, k: "toy", awn: ["#ff8a3a", P.awnB, 10] }] });
    H(-18.6, 7.1, 6.6, "#5a34b0", 9, "L", { win: "shutter", roof: "flat", acc: "#2fc0b0", units: [{ t: "shop", w: 3, k: "lamp", awn: ["#36c8e0", P.awnB, 10] }, { t: "shop", w: 3, k: "snack", awn: [P.awnA, "#ffd87a", 0] }] });
    H(11.5, 7.1, 6.8, "#a8344a", 11, "R", { win: "arch", roof: "step", acc: "#3a5af0", units: [{ t: "shop", w: 3, k: "snack", awn: ["#ffb52a", P.awnB, 10] }, { t: "shop", w: 3, k: "flower", awn: ["#e84a9a", P.awnB, 0] }] });
    // the pavement (broad slabs) + a chunky kerb with a light top edge; planters + flower crates in front of the shops
    st.box(PAVE(), -26, -0.2, FRONT_Z - 0.5, 26, KERB_H, KERB_Z, "#8a78d8"); st.rbox(wall, 52, KERB_H * 2 + 0.05, 0.28, 0.07, TRS(0, 0, KERB_Z), "#a898ec");
    for (let i = 0; i < 13; i++) { const x = -18 + i * 2.95 + 0.4 * hash2(i, 3), w = 1.2 + 0.5 * hash2(i, 4), h = 0.34 + 0.08 * (i % 2); sq.rbox(wall, w, h, 0.42, 0.09, TRS(x, KERB_H + h / 2, FRONT_Z + 0.72), ["#ff8a5c", "#36b8c8", "#ffd23a", "#c86aff"][i % 4]); sq.rbox(wall, w + 0.08, 0.08, 0.48, 0.035, TRS(x, KERB_H + h, FRONT_Z + 0.72), P.trim); clump(sq, TRS(x, KERB_H + h, FRONT_Z + 0.72), w * 0.95, 0.42 + 0.16 * hash2(i, 8), 0.3, i + 30, [["#ff4f9a", "#ffd83a", "#b070ff"], ["#ffd23a", "#ff8a4a"], ["#a868ff", "#ff5aa8", "#d8b0ff"]][i % 3]); }
    // painted bay marks: wide soft rounded blocks
    for (const x of [...ROW_X, 0]) for (const s of [-1, 1]) st.rbox(wall, 0.15, 0.012, 1.15, 0.005, TRS(x + s * BAY_DX / 2, 0.006, -1.5), "#e6dcff");
    // ---- the canyon: rows of different houses, different roofs
    const cols = ["#3450a8", "#0f8298", "#6a34b8", "#b02a80", "#2a55c0", "#16808a"], aw = [P.awnA, "#ffb52a", "#36c8e0", "#8a5cff"], L = 5.4, rk = ["flat", "step", "gable", "tile"] as const, wk = ["shutter", "arch", "bay"] as const;
    for (let z = CAN_Z0, i = 0; z < CAN_Z1; z += L, i++) for (const s of [0, 1]) { const j = i * 2 + s, h = 5.5 + 1.7 * hash2(j, 1); facade(cn, s ? TRS(CAN_X, 0, z, -Math.PI / 2) : TRS(-CAN_X, 0, z + L, Math.PI / 2), L - 0.05, h, cols[(i + s * 2) % 6], 20 + j, s ? "R" : "L", { spots: Sc, lite: true, roof: rk[(i + s * 2) % 4], win: wk[(i + s) % 3], acc: ["#ff7a4a", "#2fc0b0", "#ff5a8a"][j % 3], awn: aw[(i + s * 2) % 4] }); }
    for (const s of [-1, 1]) { cn.box(PAVE(), s < 0 ? -CAN_X - 0.2 : CAN_X - 0.75, -0.2, CAN_Z0, s < 0 ? -CAN_X + 0.75 : CAN_X + 0.2, KERB_H, CAN_Z1, "#8a78d8"); cn.rbox(wall, 0.2, KERB_H * 2 + 0.04, CAN_Z1 - CAN_Z0, 0.06, TRS(s * (CAN_X - 0.78), 0, (CAN_Z0 + CAN_Z1) / 2), "#a898ec"); for (let i = 0; i < 9; i++) { const z = CAN_Z0 + 1.9 + i * 3.4; cn.rbox(wall, 0.36, 0.34, 1.2, 0.08, TRS(s * (CAN_X - 0.36), KERB_H + 0.17, z), ["#ff8a5c", "#36b8c8", "#ffd23a"][i % 3]); clump(cn, TRS(s * (CAN_X - 0.36), KERB_H + 0.34, z, Math.PI / 2), 1.15, 0.42, 0.26, i + 60, ["#ff4f9a", "#ffd83a", "#b070ff"]); } }
    // ---- the roofs: a tiled terrace with gardens left + right of the signs; then five layers of city, each one hazier
    rf.rbox(wall, 7.4, 0.24, 4.6, 0.08, TRS(0, ROOF_Y - 0.02, FRONT_Z - 2.4), "#4a38b0"); for (const s of [-1, 1]) { rf.rbox(wall, 1.5, 0.5, 0.6, 0.1, TRS(s * 2.85, ROOF_Y + 0.3, FRONT_Z - 0.35), s < 0 ? "#ff8a5c" : "#36b8c8"); clump(rf, TRS(s * 2.85, ROOF_Y + 0.52, FRONT_Z - 0.35), 1.5, 0.62, 0.4, 90 + s, ["#ff4f9a", "#ffd83a", "#b070ff"]); }
    const pal = ["#4a48d0", "#b0409a", "#1f86b8", "#7a40cc", "#d05a8a", "#2f5ad0"];
    for (let r = 0; r < 4; r++) for (let i = 0; i < 11; i++) { const q = hash2(r * 17 + i, 3), w = 3.8 + 2.4 * q, x = (i - 5) * (4.9 + r * 1.3) + 1.8 * q + (r % 2) * 1.6, hgt = 8.2 + r * 3.5 + 3.6 * hash2(i, r + 8) + Math.min(3.5, Math.abs(x) * 0.17); block(rf, x, -14 - r * 8.5, w, hgt, pal[(i + r * 2) % 6], i * 7 + r * 13, r); }
    mag.build(this.mag, true); sq.build(this.square, true); st.build(this.root, false); cn.build(this.canyon, false); rf.build(this.roofs, false);
    this.hs = new Halos(this.root, Sq); this.hm2 = new Halos(this.root, Sm); this.hc = new Halos(this.root, Sc);
    // low mist between the houses and over the far roofs (round, very soft, never in front of a person)
    this.mist = new Glows(this.root, [...Array.from({ length: 9 }, (_, i) => ({ p: new THREE.Vector3(-14 + i * 3.5, 0.7 + 0.4 * (i % 2), -5.3), s: 5.2, bias: 0 })), ...Array.from({ length: 10 }, (_, i) => ({ p: new THREE.Vector3(-27 + i * 6, 5 + 1.5 * (i % 2), -11.4 - (i % 3) * 8), s: 15, bias: 0 }))], 0.6, true); this.mist.mesh.renderOrder = 2;
    this.root.add(roadMesh(56, 48, 0, 16 + KERB_Z + 4.4));
    const bed = new THREE.Mesh(new THREE.PlaneGeometry(260, 160), nm("Bed", { warm: 0 })); bed.geometry.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(12).fill(0.12), 3)); bed.rotation.x = -Math.PI / 2; bed.position.set(0, -0.4, -60); bed.layers.set(NOINK); this.root.add(bed);
  }
  update(f: number, on = true) {
    const hk = hookSide(f), x = rowX(f), c = cityAt(f), wm = new THREE.Color("#ffb060"), fu = f >= BEAT.knob && f < BEAT.loopCut ? smooth((f - BEAT.knob) / 4) : 0; this.square.visible = !hk; this.canyon.visible = hk; this.square.position.x = this.mag.position.x = x;
    this.hs.set(on && !hk, x, c.L, c.R, c.pulse, wm, fu); this.hm2.set(on, x, c.L, c.R, c.pulse, wm, fu); this.hc.set(on && hk, 0, c.L, c.R, c.pulse, wm);
    const h = NIGHT.uHaze.value, col = new THREE.Color(); for (let i = 0; i < 19; i++) { col.setRGB(h.x, h.y, h.z); this.mist.col(i, col, i < 9 ? 0.13 : 0.2); } this.mist.commit(on);
  }
}
/** the window light of the whole city from THE TABLE (story cityAt). 772: the light runs through the street and up the hills of windows as one wave */
export const cityLight = (f: number) => {
  const c = cityAt(f), p = c.pulse, full = f >= BEAT.knob && f < BEAT.loopCut, set = (k: string, on: number, g: number, w = 999) => { const u = litU(k); u.uOn.value = Math.max(0, Math.min(1, on)); u.uGain.value = g; u.uWave.value = w; }, boost = full ? 0.42 * smooth((f - BEAT.knob) / 3) : 0;
  set("L", c.L, Math.max(1, c.L) * (0.96 + 0.32 * p + boost)); set("R", c.R, 0.96 + 0.32 * p + boost); set("X", full ? 1 : c.extra, 0.98 + 0.4 * p + boost, full ? 2 + (f - BEAT.knob + 1) * 6.5 : 999);
  for (const s of ["L", "R"] as const) { const v = s === "L" ? 1 : c.R; set("S" + s, 0.12 + 0.88 * v, 0.9 + 0.22 * p + 0.6 * boost); set("P" + s, 0.1 + 0.9 * v, 1.02 + 0.3 * p + boost); set("N" + s, 0.1 + 0.9 * v, 1.22 + 0.5 * p + boost); }
  NIGHT.uLR.value.set(Math.min(1.15, c.L) + 0.35 * p + boost, c.R + 0.35 * p + boost);
};
void MM;
