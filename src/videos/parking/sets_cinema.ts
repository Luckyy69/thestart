// OWNER: agent a (sets). THE DRIVE-IN CINEMA. CINE = the wet lot + the screen's wide stage house: a fat frame with square lamps, cloth wings, hedges, city behind (the picture itself: props_screen.ts).
// LOT = what the viewers have behind them: the back row's step, three snack stands, broad trees, a long lantern row, four layers of city under the stars. The same builders + window light as the street.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { nm } from "./sets_night";
import { CINE, LOT, SCREEN_C, SCREEN_SIZE, PK_PAL as P, cityAt, hash2 } from "./story";
import { facade, clump, mulH, lanterns, MATS, WALL, PAVE, Spot } from "./sets_house";
import { Halos, block, roadMesh } from "./sets_street";
export class CinemaShell {
  root = new THREE.Group(); private a = new THREE.Group(); private b = new THREE.Group(); private ha: Halos; private hb: Halos;
  constructor() {
    this.root.add(this.a, this.b); const wall = WALL(), A = new Bat(), B = new Bat(), [w, h] = SCREEN_SIZE, [sx, sy, sz] = SCREEN_C, SA: Spot[] = [], SB: Spot[] = [], cloth = nm("Curtain", { nk: 0.5, warm: 0.5 });
    // ---- the screen house: two stepped fat frames with a row of square lamps between them
    A.rbox(wall, w + 1.9, h + 1.9, 1.2, 0.4, TRS(sx, sy, sz - 1.0), "#4a2ab0"); A.rbox(wall, w + 1.06, h + 1.06, 1.0, 0.3, TRS(sx, sy, sz - 0.62), "#8a4ae0");
    const lamp = (x: number, y: number, i: number) => A.rbox(MATS.N(), 0.2, 0.2, 0.12, 0.05, TRS(x, y, sz - 0.38), ["#ffd86a", "#ff7ab8", "#6ae8ff"][i % 3]); for (let i = 0; i < 19; i++) for (const s of [-1, 1]) lamp(sx - (w + 1.45) / 2 + (i / 18) * (w + 1.45), sy + s * (h / 2 + 0.74), i); for (let i = 1; i < 12; i++) for (const s of [-1, 1]) lamp(sx + s * ((w + 1.45) / 2), sy - h / 2 - 0.74 + (i / 12) * (h + 1.48), i);
    // the stage: panels, a pelmet, hedges with blossoms
    A.rbox(wall, w + 3.4, 0.78, 2.0, 0.14, TRS(sx, 0.39, sz + 0.1), "#7a2a9a"); A.rbox(wall, w + 3.6, 0.12, 2.2, 0.05, TRS(sx, 0.8, sz + 0.1), P.trim); for (let i = 0; i < 12; i++) A.rbox(wall, (w + 3) / 12 - 0.1, 0.46, 0.1, 0.06, TRS(sx - (w + 3) / 2 + ((i + 0.5) * (w + 3)) / 12, 0.42, sz + 1.1), i % 2 ? "#ffb04a" : "#ff5a8a");
    for (let i = 0; i < 7; i++) clump(A, TRS(sx - 4.4 + i * 1.45, 0, sz + 1.75), 1.5, 0.5 + 0.16 * hash2(i, 4), 0.5, 110 + i, ["#ff4f9a", "#ffd83a", "#b070ff"]);
    // the wings: one broad gathered cloth on each side (soft folds), a snack house behind it
    for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(2.6, h + 0.6, 60, 6), p = g.getAttribute("position"), c = new Float32Array(p.count * 3), k0 = new THREE.Color("#e02a6a"); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i) / (h + 0.6) + 0.5, f = Math.sin(x * 11 + Math.sin(y * 3) * 0.6); p.setZ(i, 0.09 * f); p.setX(i, x * (0.82 + 0.18 * Math.abs(y - 0.45) * 2)); const k = 0.72 + 0.28 * f; c.set([k0.r * k, k0.g * k, k0.b * k], i * 3); } g.computeVertexNormals(); g.setAttribute("color", new THREE.BufferAttribute(c, 3)); A.add(g, cloth, TRS(sx + s * (w / 2 + 2.1), sy - 0.15, sz - 0.9)); A.rbox(wall, 3.4, 0.4, 0.7, 0.14, TRS(sx + s * (w / 2 + 2.2), sy + h / 2 + 0.3, sz - 0.9), "#ffb04a"); }
    for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) block(A, sx + (i - 4) * 5.4 + r * 2.2, sz - 10 - r * 8, 4.2 + hash2(i, r + 41), 5.5 + r * 2.4 + 3 * hash2(i, 43 + r), ["#4a48d0", "#b0409a", "#1f86b8", "#7a40cc"][(i + r) % 4], i + r * 9 + 3, 1 + r);
    lanterns(A, TRS(sx, sy + h / 2 + 1.05, sz - 0.4), -w / 2 + 0.2, w / 2 - 0.2, 0, 9, SA, "L", ["#ff7a4a", "#ffd23a", "#ff6fae"], 0.1, 0.13);
    // ---- the lot: the raised back row (a clear step with a light edge and a planted front)
    B.box(PAVE(), LOT[0] - 16, -0.2, LOT[2] - 9.2, LOT[0] + 16, 0.72, LOT[2] - 1.22, "#7a68cc"); B.rbox(wall, 32, 0.14, 0.24, 0.05, TRS(LOT[0], 0.7, LOT[2] - 1.2), "#b8a8f4"); for (let i = 0; i < 20; i++) B.rbox(wall, 1.42, 0.4, 0.1, 0.06, TRS(LOT[0] - 14.4 + i * 1.52, 0.32, LOT[2] - 1.2), i % 2 ? "#5a48c0" : "#6a56d0");
    // three snack stands of different height, a wide lantern row in front, hedges between
    const z = LOT[2] - 8.9, F = (x: number, y: number, ww: number, hh: number, c: string, s: number, k: "snack" | "bakery" | "toy", aw: [string, string, number], roof: "gable" | "tile" | "step", acc: string) => facade(B, TRS(LOT[0] + x, y, z), ww, hh, c, s, x < 0 ? "L" : "R", { spots: SB, units: [{ t: "shop", w: ww - 0.6, k, awn: aw }], roof, acc, lanterns: true, win: "arch" });
    F(-7.9, 0.7, 4.0, 3.75, "#0f8298", 61, "bakery", ["#ffb52a", "#ff6a3a", 0], "tile", "#ff5a8a"); F(-3.0, 0.7, 4.2, 3.75, "#b02a80", 62, "snack", [P.awnA, P.awnB, 12], "gable", "#2fc0b0"); F(2.1, 0.7, 3.9, 3.75, "#3450a8", 63, "toy", ["#36c8e0", P.awnB, 10], "tile", "#ff8a3a"); F(6.8, 0.7, 4.0, 3.75, "#6a34b8", 64, "snack", ["#ff8a3a", "#ffe0a0", 0], "step", "#ff5a8a");
    for (const [x, s] of [[-8.6, 1.2], [-3.45, 0.8], [1.65, 0.8], [6.35, 0.8], [10.6, 1.2]]) clump(B, TRS(LOT[0] + x, 0.72, z + 0.75), 1.1 * s, 0.75 * s, 0.6, Math.round(x * 7) + 200, ["#ff4f9a", "#ffd83a", "#b070ff"]);
    // broad trees behind the stands (wide clouds of leaves, no visible trunks), then the city
    for (let i = 0; i < 7; i++) clump(B, TRS(LOT[0] - 10.5 + i * 3.6 + hash2(i, 3), 2.2, z - 3.4 - 0.8 * (i % 2)), 3.6, 3.0 + 0.9 * hash2(i, 5), 1.6, 220 + i, [], [["#14606a", "#1a7a78", "#2a9a88"], ["#2a4a9a", "#2f6ab0", "#3a86b8"], ["#5a2a92", "#7a3aa8", "#944ab8"]][i % 3], 12);
    for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) block(B, LOT[0] + (i - 4) * (4.7 + r) + r * 2, z - 10 - r * 8, 3.8 + 1.8 * hash2(i, r + 51), 6.6 + r * 3.1 + 3.2 * hash2(i, 53 + r), ["#4a48d0", "#b0409a", "#1f86b8", "#7a40cc", "#d05a8a"][(i + r * 2) % 5], i * 3 + r * 5 + 1, 1 + r);
    void mulH; A.build(this.a, false); this.a.add(roadMesh(40, 26, CINE[0], 6)); B.build(this.b, false); this.b.add(roadMesh(34, 16, LOT[0], LOT[2] + 6.8)); this.ha = new Halos(this.a, SA); this.hb = new Halos(this.b, SB);
  }
  update(f: number, on = true) { const c = cityAt(f), w = new THREE.Color("#ffb060"), lot = f >= 502; this.a.visible = !lot; this.b.visible = lot; this.ha.set(on && !lot, 0, 1, 1, c.pulse, w); this.hb.set(on && lot, 0, 1, 1, c.pulse, w); }
}
