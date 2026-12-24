// OWNER: lead (sets). THE WORLD OF GIANT CUBES: a few huge soft-coloured cubes under a bright sky. UP: everything hangs in the air ... and falls. FRONT: a square turntable with BEAN on it.
import * as THREE from "three";
import { Bat, TRS } from "./lr_bat";
import { cleanMat } from "./lr_mat";
import { canvasTex, rbox } from "./lr_pkit";
import { ramp, CloudCards } from "./lr_skit";
import { NOINK } from "../bridge/ink";
import { word } from "./lr_geo";
import { blk } from "./lr_blk";
import { CUBES, FALL, fallAt, upAt, spinAt, frontAt, FPS, DESK, SHOTS } from "./story";
const COL: [string, string][] = [["#e8344a", "#ff7a6a"], ["#2a5ae0", "#58a0ff"], ["#f09a1a", "#ffdc4a"], ["#e84a9a", "#ffa0c8"]];
export const signTex = (key: string, w: number, h: number, s: string, bg: string, fg: string, edge: string) => canvasTex("lrSign" + key, w, h, (g) => { g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = edge; g.lineWidth = h * 0.07; g.strokeRect(h * 0.07, h * 0.07, w - h * 0.14, h * 0.86); word(g, s, w / 2, h / 2, w - h * 0.42, h * 0.62, fg, "#241736", 0.13); });
export class Cubes {
  root = new THREE.Group(); private up = new THREE.Group(); private things: THREE.Group[] = []; private sky = new THREE.Group(); private pink = new THREE.Group(); private table = new THREE.Group(); private front = new THREE.Group(); private cl: CloudCards; private cl2: CloudCards;
  constructor() {
    const C = cleanMat(), R = this.root; R.position.set(...CUBES);
    const world = (g: THREE.Group, a: [string, string], b: [string, string], c: [string, string], fl: string, led: [string, string], ins: [string, string], up = 0) => {
      const B = new Bat(); B.box(C, -40, -0.6, -60, 40, -0.4, 6, fl); blk(B, -6.6, -2.4, -0.5, 3.4, -9.4, -5.2, a, 0.2, C); blk(B, 1.9, 5.7, -0.5, 2.3, -8.6, -4.8, b, 0.2, C); blk(B, 3.0, 6.0, 2.32, 5.0, -8.4, -5.4, c, 0.2, C); blk(B, -9, -3.6, -0.5, 7.4, -17, -11.6, c, 0.24, C); blk(B, 5.5, 11, -0.5, 9, -20, -14.6, a, 0.24, C); blk(B, -1.6, 2.2, -0.5, 1.4, -14, -10.2, b, 0.2, C);
      blk(B, -3, 3, 0, DESK.top + up, DESK.z0, DESK.z1, led, 0.06, C); for (let i = -2; i <= 2; i++) blk(B, i * 0.8 - 0.34, i * 0.8 + 0.34, 0.06, 0.56, DESK.z1 - 0.1, DESK.z1 + 0.012, i & 1 ? ins : led, 0.04, C); B.build(g, true); R.add(g);
    };
    world(this.sky, ["#58b0e8", "#a0e8f8"], ["#f08ab8", "#ffc8dc"], ["#ffc04a", "#ffe89a"], "#8ae0d0", ["#e88a3a", "#ffd45a"], ["#e0588a", "#ff9ac0"]); world(this.pink, ["#a878f0", "#d8b8ff"], ["#ffb04a", "#ffe08a"], ["#4ac0d8", "#a0f0f0"], "#ff9ac0", ["#6a4ad8", "#b08aff"], ["#ffb83a", "#ffe07a"], 0.05);
    // blocks the things land on
    const S = new Bat(); blk(S, -1.02, -0.36, 0, 0.62, -1.08, -0.42, ["#1ea090", "#6ae8c8"], 0.05, C); blk(S, 0.36, 1.02, 0, 0.5, -1.86, -1.14, ["#8a5ae0", "#c8a0ff"], 0.05, C); S.build(this.sky, true);
    // UP
    const u = new Bat(); blk(u, -0.46, 0.46, -0.27, 0.27, -0.46, 0.44, ["#d81f5a", "#ff5a7a"], 0.07, C); u.build(this.up, true); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.46), new THREE.MeshBasicMaterial({ map: signTex("UP", 768, 420, "UP", "#ff3f6e", "#ffffff", "#ffe04a"), fog: false })); s.position.z = 0.446; s.layers.set(NOINK); this.up.add(s); this.sky.add(this.up);
    for (const q of FALL) { const g = new THREE.Group(), b = new Bat(); if (q.kind) { const p = rbox(1, 0.62, 1, 0.28, 6); b.add(ramp(p, TRS(0, 0.29, 0, 0, 0, 0, [q.s * 1.25, q.s, q.s]), "#e8a8d8", "#fff0ff"), C); } else { blk(b, -q.s / 2, q.s / 2, 0, q.s, -q.s / 2, q.s / 2, COL[q.c], 0.05, C); blk(b, -q.s * 0.28, q.s * 0.28, q.s * 0.22, q.s * 0.78, q.s / 2 - 0.05, q.s / 2 + 0.02, [COL[(q.c + 2) % 4][0], COL[(q.c + 2) % 4][1]], 0.03, C); } b.build(g, true); this.sky.add(g); this.things.push(g); }
    // the turntable: a broad square plate of two tones, it turns with him; it stands higher than the ledge's far edge
    const T = new Bat(); blk(T, -0.62, 0.62, 0.42, 0.62, -0.62, 0.62, ["#c83a7a", "#ff7ab0"], 0.05, C); blk(T, -0.48, 0.48, 0.6, 0.66, -0.48, 0.48, ["#ffe07a", "#fff0b0"], 0.02, C); T.build(this.table, true); this.table.position.set(0, -0.62, 0); this.pink.add(this.table);
    const fr = new Bat(); blk(fr, -0.95, 0.95, -0.3, 0.3, -0.12, 0.1, ["#1f8ad0", "#5ac8ff"], 0.06, C); fr.build(this.front, true); const fs = new THREE.Mesh(new THREE.PlaneGeometry(1.78, 0.52), new THREE.MeshBasicMaterial({ map: signTex("FRONT", 1200, 350, "FRONT", "#2f9ae8", "#ffffff", "#ffe04a"), fog: false })); fs.position.z = 0.106; fs.layers.set(NOINK); this.front.add(fs); this.pink.add(this.front);
    this.cl = new CloudCards(this.sky, "lrC", [[-15, 26, 24], [13, 18, 22], [30, 30, 24]], 380, 0, "#ffffff", "#f4fbff", "#c8e8ff", "#98c8f0", -1); this.cl2 = new CloudCards(this.pink, "lrP", [[-13, 20, 24], [16, 28, 24]], 380, 0, "#fffaf0", "#ffeef4", "#ffc8e0", "#f09ac8", -1);
  }
  update(id: number, f: number) {
    const pk = SHOTS[id - 1].look === "pinkCubes"; this.pink.visible = pk; this.sky.visible = !pk;
    if (!pk) { const y = upAt(f); this.up.position.set(0.09, y + 0.02, -0.62); this.up.scale.setScalar(0.86); FALL.forEach((q, i) => { const o = fallAt(i, f), g = this.things[i]; g.position.set(q.x, q.y + o.dy, q.z); g.rotation.z = o.rot; const k = 1 + o.sq; g.scale.set(1 / Math.sqrt(k), k, 1 / Math.sqrt(k)); }); }
    else { this.table.rotation.y = -spinAt(f); const k = frontAt(f); this.front.visible = k > 0.01; if (id === 8) { this.front.position.set(0, 3.2 - 1.12 * k, -0.62); this.front.scale.setScalar(0.72); } else { this.front.position.set(0, 1.95, -0.62); this.front.scale.setScalar(0.53 * k); }; }
    this.cl.update(f / FPS, new THREE.Color("#ffffff"), 0.95); this.cl2.update(f / FPS, new THREE.Color("#ffffff"), 0.95);
  }
}
