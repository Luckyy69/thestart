// OWNER: agent b (interior). THE HALLWAY props (local to HALL; shot 5 "Bad singer?"): the CONSOLE table (CONSOLE_L, top exactly
// CONSOLE_Y: a small honey-oak hall table, tapered legs, a drawer with a brass knob), on it the CAT's flat round cushion under
// CAT_L (2.5 cm: the cat card sits IN it), a little table lamp (off: the hall is flat daylight) at the screen-right end, a
// ceramic key bowl with two keys at the screen-left end (low: clear of BEAN + the cat's face); on the back wall screen-right a
// COAT HOOK rail with a coat + a scarf, and a low SHOE RACK with two pairs under it. All static, generic.
import * as THREE from "three";
import { HALL, CONSOLE_L, CONSOLE_Y, CAT_L, HALL_BACK } from "./story";
import { Batch, cylY, sph, rod3 } from "./body_mat";
import { rbox, TAU } from "./body_kit";

export class HallProps {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.28), C = CONSOLE_L, T = CONSOLE_Y, W = 0.84, D = 0.36, oak = "#c88a4a", oakDk = "#9a6230";
    R.position.set(...HALL);
    // ---- the console table ----
    B.add(rbox(W, 0.034, D, 0.012).translate(C[0], T - 0.017, C[2]), oak, "gloss");
    B.add(rbox(W - 0.06, 0.1, D - 0.05, 0.008).translate(C[0], T - 0.084, C[2]), oak, "paint");                    // the apron
    B.add(rbox(W * 0.42, 0.07, 0.012, 0.006).translate(C[0], T - 0.084, C[2] + D / 2 - 0.02), oakDk, "gloss");   // the drawer
    B.add(sph(0.016, C[0], T - 0.084, C[2] + D / 2 - 0.006, 1, 1, 0.8, 12), "#e2b04a", "brass");
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.add(cylY(0.016, T - 0.13, C[0] + sx * (W / 2 - 0.05), (T - 0.13) / 2, C[2] + sz * (D / 2 - 0.05), 10, 0.024), oak, "gloss");
    // the cat's cushion (flat, round, a piped edge)
    B.add(cylY(0.17, 0.024, CAT_L[0], T + 0.012, CAT_L[2], 40, 0.16), "#8a6ad8", "matte");
    B.add(new THREE.TorusGeometry(0.163, 0.008, 8, 48).rotateX(Math.PI / 2).translate(CAT_L[0], T + 0.022, CAT_L[2]), "#ffd23a", "matte");
    // the table lamp (screen-right end): a turned base, a brass stem, a fabric drum shade
    const lx = C[0] + W / 2 - 0.09, lz = C[2] - 0.04;
    B.add(sph(0.06, lx, T + 0.05, lz, 1, 0.85, 1, 24), "#5ab8b0", "gloss");
    B.add(cylY(0.008, 0.2, lx, T + 0.18, lz, 8), "#e2b04a", "brass");
    B.add(cylY(0.1, 0.13, lx, T + 0.33, lz, 32, 0.075), "#fff0d8", "matte");
    // the key bowl (screen-left end) + two keys
    const kx = C[0] - W / 2 + 0.1, kz = C[2] + 0.05;
    B.add(sph(0.07, kx, T + 0.006, kz, 1, 0.42, 1, 24), "#e8453c", "gloss");
    B.add(new THREE.TorusGeometry(0.018, 0.004, 6, 16).rotateX(-1.2).translate(kx - 0.01, T + 0.035, kz), "#e2b04a", "brass");
    B.add(rbox(0.05, 0.006, 0.014, 0.003).rotateY(0.4).translate(kx + 0.025, T + 0.034, kz - 0.01), "#cfd4de", "chrome");
    // ---- the coat hooks + a coat + a scarf (back wall, screen-right) ----
    const hx = 2.02, hz = HALL_BACK, hy = 1.72;   // (QA-B C#22 / fixer-1 note) out past the frame's right edge (the blue coat sat cut there)
    B.add(rbox(0.6, 0.07, 0.025, 0.008).translate(hx, hy, hz + 0.013), oakDk, "gloss");
    for (const dx of [-0.2, 0, 0.2]) B.add(rod3([hx + dx, hy, hz + 0.02], [hx + dx, hy + 0.03, hz + 0.09], 0.008, 8), "#e2b04a", "brass");
    // the coat: a soft hanging lump (a shoulder hump, a long body, a sleeve)
    B.add(sph(0.12, hx - 0.2, hy - 0.08, hz + 0.1, 1.1, 0.6, 0.55, 20), "#3a6ae8", "matte");
    B.add(rbox(0.3, 0.72, 0.12, 0.05, 3).translate(hx - 0.2, hy - 0.46, hz + 0.08), "#3a6ae8", "matte");
    B.add(rbox(0.08, 0.5, 0.08, 0.035, 2).rotateZ(0.08).translate(hx - 0.06, hy - 0.4, hz + 0.13), "#2e58c8", "matte");
    // the scarf (striped: alternate boxes) on the right hook
    for (let k = 0; k < 7; k++) B.add(rbox(0.07, 0.07, 0.02, 0.015).translate(hx + 0.2 + 0.01 * Math.sin(k), hy - 0.04 - k * 0.068, hz + 0.06), k % 2 ? "#ffd23a" : "#e8453c", "matte");
    // ---- the shoe rack + two pairs of shoes ----
    const sx0 = hx, sy = 0.24;
    B.add(rbox(0.62, 0.025, 0.28, 0.006).translate(sx0, sy, hz + 0.16), oak, "gloss");
    B.add(rbox(0.62, 0.025, 0.28, 0.006).translate(sx0, 0.06, hz + 0.16), oak, "gloss");
    for (const sx of [-1, 1]) B.add(rbox(0.025, sy + 0.02, 0.28, 0.006).translate(sx0 + sx * 0.3, sy / 2 + 0.02, hz + 0.16), oak, "gloss");
    const shoe = (x: number, y: number, col: string, sole: string) => { B.add(sph(0.06, x, y + 0.04, hz + 0.17, 0.75, 0.55, 1.7, 16), col, "gloss"); B.add(rbox(0.08, 0.02, 0.21, 0.01).translate(x, y + 0.012, hz + 0.17), sole, "paint"); };
    for (const dx of [-0.2, -0.11]) shoe(sx0 + dx, sy + 0.012, "#e8453c", "#ffffff");
    for (const dx of [0.1, 0.19]) shoe(sx0 + dx, 0.072, "#58c27a", "#f4f0ea");
    B.build(R);
    R.traverse((o) => { o.frustumCulled = false; });
    void TAU;
  }
  update() { /* static */ }
}
