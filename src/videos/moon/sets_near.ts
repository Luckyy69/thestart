// OWNER: lead (sets). THE NEAR + MIDDLE DESERT: the sand, the photo rock, the ledge, the dune of the last laugh, stepped canyon walls, boulders, flower cushions, low bushes, grass, the oasis pond, the path of square
// lanterns. Round things are always low + wide; nothing thin stands upright near people.
import * as THREE from "three";
import { Bat, TRS } from "./sets_kit";
import { heightGrid, spread, sm, vn } from "./sets_mat";
import { landMat, sandMat, waterMat, POND_U } from "./sets_ground";
import { bush, tuft, blossom, mixH } from "./sets_mokit";
import { rbox } from "./props_kit";
import { NOINK } from "../bridge/ink";
import { A, B, C, ROCK, LEDGE, HILL, POND, MO_PAL as P, terrAt, hash2, nightAt, shotAt, cycSin, hookSide } from "./story";
import { Glows } from "./lightfx_kit";
/** a wide weathered slab: a superellipse plan with stepped strata, a flat top at y = top (its colour bands are baked) */
export const slab = (rx: number, rz: number, top: number, foot: number, seed: number, flare = 0.3) => {
  const nx = 112, bands = Math.max(3, Math.min(5, Math.round(top / 0.2))), c = new THREE.Color(), H = (h: string) => new THREE.Color(h), c0 = H(P.rockLo), c1 = H(P.rock), c2 = H(P.rockHi), cb = H(P.rockBand), pos: number[] = [], cl: number[] = [], idx: number[] = [], e = 0.72;
  // [y, plan scale, colour (0 = rock, 1 = pale band, 2 = top), wobble id]: every layer is its own strip (hard edges between them: crisp sloping ledges, each with its own ink line)
  type Row = [number, number, number, number]; const strips: [Row, Row][] = []; let y = foot, k = 1 + flare;
  for (let j = 0; j < bands; j++) { const last = j === bands - 1, y1 = last ? top * 0.955 : top * Math.pow((j + 1 - 0.32 * vn(seed * 3.1, j)) / bands, 0.92), pale = (j + Math.floor(seed)) % 3 === 1 ? 1 : 0, kb = k - flare * 0.04, k1 = 1 + flare * (1 - (j + 1) / (bands - 1 || 1)); strips.push([[y, k, pale, j], [y1, kb, pale, j]]); if (!last) { strips.push([[y1, kb, 2, j], [y1 + 0.012, k1, 2, j + 1]]); k = k1; y = y1 + 0.012; } else { strips.push([[y1, kb, 0, j], [top, kb - 0.035, 2, j]]); strips.push([[top, kb - 0.035, 2, j], [top + 0.005, 0.5, 2, j]]); strips.push([[top + 0.005, 0.5, 2, j], [top + 0.006, 0.001, 2, j]]); } }
  const wob = (a: number, j: number) => 1 + 0.045 * Math.sin(a * 5 + seed) + 0.02 * Math.sin(a * 11 + seed * 2) + 0.012 * Math.sin(a * 7 + j * 1.7);
  strips.forEach((S, n) => { const o = pos.length / 3; S.forEach(([yy, kk, q, jw], m) => { for (let i = 0; i <= nx; i++) { const a = ((i % nx) / nx) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), w = kk < 0.6 ? 1 : wob(a, jw); pos.push(rx * kk * w * Math.sign(ca) * Math.pow(Math.abs(ca), e), yy + (kk < 0.6 || yy <= foot ? 0 : 0.014 * Math.sin(a * 3 + seed)), rz * kk * w * Math.sign(sa) * Math.pow(Math.abs(sa), e)); const u = Math.max(0, yy / top); if (q === 2) c.copy(c2).lerp(cb, 0.42); else { c.copy(c0).lerp(c1, sm(0.25 + u * 1.3)); c.lerp(cb, q ? 0.55 : 0.0); if (m === 1) c.lerp(c2, 0.4); } c.multiplyScalar(0.9 + 0.2 * vn(i * 0.35 + seed, n)); cl.push(c.r, c.g, c.b); } }); if (n === strips.length - 1) { for (let i = 0; i < nx / 2; i++) { const a = o + i, b = o + nx - i; idx.push(a, b, a + 1, b, b - 1, a + 1); } return; } /* the cap: parallel strips, no needle triangles into the middle (they sparkled) */ for (let i = 0; i < nx; i++) { const a = o + i, b = a + nx + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); } });
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(cl, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
const LAMP: [number, number][] = [[-1.75, -4.4], [1.7, -6.2], [-1.6, -9.2], [1.9, -12.4], [-1.4, -16], [2.0, -20.4], [-1.3, -25], [1.7, -30], [-6.6, -1.6], [-0.9, -3.4]];
const LAMP_C: [number, number][] = [[12.4, -2.4], [20.6, -3.4], [11, 1.2]];
export class Near {
  root = new THREE.Group(); private pond: THREE.Mesh; private front = new THREE.Group(); private g: Glows; private lm = new THREE.MeshBasicMaterial({ color: "#ffd873", fog: false }); private C = new THREE.Color("#ffb45a"); private L: [number, number][];
  constructor() {
    const xs = spread(24, 0.3, 260, 1.09, 14), zs: number[] = []; for (let z = 14; z > -70; z -= z > 6 ? 0.6 : z > -16 ? 0.3 : 0.6) zs.push(z); { let z = -70, s = 0.7; while (z > -260) { s *= 1.12; z -= s; zs.push(z); } } const c0 = new THREE.Color(P.sand), c1 = new THREE.Color(P.sandHi), c2 = new THREE.Color(P.sandLo);
    const grid = heightGrid(xs.map((x) => x + 3), zs, terrAt, (x, z, y, c) => { const dx = terrAt(x + 0.4, z) - terrAt(x - 0.4, z), dz = terrAt(x, z + 0.4) - terrAt(x, z - 0.4); c.copy(c0).lerp(c1, sm(0.35 + 0.35 * y - 0.8 * dx)); c.lerp(c2, sm(0.9 * dx + 0.35 * dz) * 0.45); const p = Math.hypot((x - POND[0]) / (POND[2] * 1.25), (z - POND[1]) / (POND[3] * 1.4)); c.lerp(new THREE.Color("#8f8a4a"), 0.75 * sm((1.12 - p) / 0.3)); c.lerp(c2, 0.35 * sm((-z - 80) / 90)); }, 4);
    const sand = new THREE.Mesh(grid, sandMat()); sand.receiveShadow = true; sand.castShadow = true; sand.frustumCulled = false; this.root.add(sand);
    const b = new Bat(), fb = new Bat(), lb = new Bat(), L = landMat(), G = terrAt; const fm = L;
    const rk = (x: number, z: number, rx: number, rz: number, h: number, s: number, ry = 0) => b.add(slab(rx, rz, h, -0.35, s), L, TRS(x, G(x, z), z, ry));
    // THE PHOTO ROCK (+ small slabs leaning on it), THE LEDGE behind the two-shots
    b.add(slab(ROCK.rx, ROCK.rz, ROCK.top, -0.1, 3, 0.26), L, TRS(ROCK.c[0], ROCK.c[1], ROCK.c[2])); rk(1.65, -0.9, 0.55, 0.42, 0.34, 8, 0.3); rk(-1.5, -1.9, 0.62, 0.42, 0.3, 5, -0.2);
    b.add(slab(LEDGE.rx, LEDGE.rz, LEDGE.top, -0.2, 11, 0.3), L, TRS(B[0] + LEDGE.off[0], 0, B[2] + LEDGE.off[2])); rk(B[0] - 1.75, B[2] - 2.0, 0.85, 0.5, 0.95, 21, 0.2); rk(B[0] + 1.9, B[2] - 2.6, 0.9, 0.55, 0.7, 17, -0.2);
    // the hook only: a low step in front of BEAN, so the rock hides him with one clean edge
    { const h = new Bat(); h.add(slab(0.74, 0.4, 0.665, -0.1, 6, 0.12), L, TRS(-0.44, 0, 0.5, Math.PI)); h.build(this.front, true); this.root.add(this.front); }
    // boulders further out, bigger with the distance (never two alike side by side)
    const RK: number[][] = [[-4.4, -5.6, 1.3, 0.8, 1.0], [3.6, -5.2, 0.9, 0.7, 0.55], [5.2, -8.4, 1.7, 1.0, 1.25], [-6.4, -11, 2.2, 1.2, 1.7], [-3.4, -13.6, 0.9, 0.7, 0.5], [3.4, -15.4, 1.0, 0.7, 0.6], [15.2, -14, 2.2, 1.3, 1.6], [-10.6, -6.4, 2.4, 1.4, 2.1], [-12.5, -17, 3.4, 1.8, 2.7], [4.4, -26.5, 1.8, 1.0, 1.1], [-4.8, -27.5, 2.0, 1.1, 1.2], [10.6, 2.9, 1.0, 0.7, 0.6], [19.9, 3.4, 1.2, 0.8, 0.85], [22.6, -5.5, 1.8, 1.1, 1.4], [8.6, -3.6, 1.6, 1.0, 1.1]];
    RK.forEach(([x, z, rx, rz, h], i) => rk(x, z, rx, rz, h, i * 2.3 + 1, (hash2(i, 4) - 0.5) * 0.8));
    // THE CANYON WALLS left + right (three terraces each), open in the middle
    const wall = (x: number, z: number, rx: number, rz: number, h: number, s: number) => { [[1, 1], [0.78, 1.55], [0.5, 2.05]].forEach(([k, q], j) => b.add(slab(rx * k, rz * k, h * q, -1, s + j * 3, 0.1), L, TRS(x + (x < 0 ? -1 : 1) * j * rx * 0.12, G(x, z) - 0.2, z - j * rz * 0.16, x < 0 ? 0.12 : -0.12))); };
    wall(-15.5, -27, 6.2, 4.4, 3.2, 2); wall(-24, -14, 7, 6, 4.2, 7); wall(20.5, -29, 7, 4.6, 3.4, 13); wall(29, -12, 7, 6, 4.4, 19); wall(-24, -58, 9, 5, 4, 23); wall(25, -60, 9, 5, 4.6, 29);
    // plants: low flower cushions, bushes round the pond, grass between the stones
    const BU: [number, number, number, number][] = [[-2.05, -3.4, 0.62, 0], [2.35, -2.9, 0.55, 1], [-5.9, -7.6, 0.9, 2], [6.9, -6.6, 1.0, 0], [2.9, -9.8, 0.7, 3], [-3.0, -8.6, 0.6, 1], [-7.9, 0.9, 0.62, 3], [-0.9 - 5.3, -2.2 + 3, 0.6, 0], [4.6, -21.5, 1.3, 2], [-5.4, -22, 1.2, 1], [5.4, -33.4, 1.2, 0], [-5.6, -33.8, 1.1, 3], [12.6, 0.2, 0.62, 1], [18.4, 0.6, 0.55, 0], [20.9, -1.8, 0.8, 2], [10.6, -6, 1.0, 3], [23.8, -7.6, 1.2, 0]];
    BU.forEach(([x, z, s, c]) => bush(b, L, x, G(x, z) - 0.05, z, s, P.bushDk, P.bushHi, P.petals[c], fb, fm));
    for (let i = 0; i < 16; i++) { const a = (i / 16) * 6.283, k = 1.12 + 0.12 * hash2(i, 1), x = POND[0] + Math.cos(a) * POND[2] * k, z = POND[1] + Math.sin(a) * POND[3] * k; if (i % 3 !== 1) bush(b, L, x, G(x, z) - 0.05, z, 0.8 + 0.7 * hash2(i, 2), P.bushDk, i % 2 ? P.bushHi : "#6cc77a", i % 4 === 0 ? P.petals[i % 3] : undefined, fb, fm); else tuft(b, L, x, G(x, z), z, 0.9, i, 6); }
    for (let i = 0; i < 74; i++) { const far = i > 40, x = far ? -9 + 18 * hash2(i, 1) : -7.6 + 11.4 * hash2(i, 1), z = far ? -10 - 22 * hash2(i, 2) : 0.5 - 9.5 * hash2(i, 2); if ((Math.abs(x) < 1.7 && z > -1.7) || (Math.abs(x - B[0]) < 1.3 && z > 1) || (Math.abs(x) < 1.2 && z < -5) || Math.hypot((x - POND[0]) / 5.6, (z - POND[1]) / 3) < 1) continue; tuft(b, L, x, G(x, z), z, (far ? 0.34 : 0.17) * (0.8 + 0.6 * hash2(i, 3)), i, 5, "#4d7a48", "#d8d86a"); if (i % 3 === 0) for (let k = 0; k < 3; k++) { const q = x + 0.16 * (k - 1), w = z + 0.1; blossom(fb, fm, [q, G(q, w) + 0.13 + 0.05 * k, w], far ? 0.06 : 0.034, P.petals[(i + k) % 4]); } }
    // on the dune of the last laugh: two flower cushions off the middle, grass along the crest
    for (let i = 0; i < 22; i++) { const x = HILL[0] - 7 + 14 * hash2(i, 11), z = HILL[2] + 0.6 + 2.6 * hash2(i, 12); if (Math.abs(x - C[0]) < 1.5) continue; tuft(b, L, x, G(x, z), z, 0.24 + 0.16 * hash2(i, 13), i + 60, 6, "#4d7a48", "#d8d86a"); if (i % 2) blossom(fb, fm, [x + 0.12, G(x + 0.12, z) + 0.2, z + 0.1], 0.06, P.petals[i % 4]); }
    // pebbles: flat, half buried
    for (let i = 0; i < 130; i++) { const x = -8.5 + 17 * hash2(i, 21), z = 1.6 - 15 * Math.pow(hash2(i, 22), 1.2), s = 0.05 + 0.1 * hash2(i, 23) + (z < -5 ? 0.08 : 0); if (Math.hypot(x, z) < 0.75 || Math.hypot(x - B[0], z - B[2]) < 0.85) continue; b.sph(L, TRS(x, G(x, z) + s * 0.1, z, i, 0, 0, [s * 1.35, s * 0.5, s]), 10, [P.rockHi, P.rock, P.rockBand, "#b86a7a"][i % 4]); }
    for (let i = 0; i < 40; i++) { const x = C[0] - 6 + 12 * hash2(i, 31), z = 6.4 - 8 * hash2(i, 32), s = 0.05 + 0.1 * hash2(i, 33); if (Math.hypot(x - C[0], z - C[2]) < 1 || G(x, z) > 0.62 * HILL[1]) continue; b.sph(L, TRS(x, G(x, z) + s * 0.1, z, i, 0, 0, [s * 1.35, s * 0.5, s]), 10, [P.rockHi, P.rock, P.rockBand, "#b86a7a"][i % 4]); }
    // THE LANTERNS: square clay lanterns along the path to the town
    this.L = [...LAMP, ...LAMP_C]; for (const [x, z] of this.L) { const y = G(x, z); b.rbox(L, 0.5, 0.2, 0.5, 0.06, TRS(x, y + 0.06, z, 0.2), P.wallDk); lb.box(this.lm, -0.14, 0, -0.14, 0.14, 0.26, 0.14, undefined, TRS(x, y + 0.17, z, 0.2)); b.add(rbox(0.44, 0.1, 0.44, 0.03, 2), L, TRS(x, y + 0.47, z, 0.2), "#5a3040"); for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(L, sx * 0.155 - 0.022, 0, sz * 0.155 - 0.022, sx * 0.155 + 0.022, 0.28, sz * 0.155 + 0.022, "#5a3040", TRS(x, y + 0.16, z, 0.2)); }
    b.build(this.root, true); fb.build(this.root, false, NOINK); lb.build(this.root, false, NOINK);
    this.pond = new THREE.Mesh(new THREE.CircleGeometry(1, 72), waterMat()); this.pond.rotation.x = -Math.PI / 2; this.pond.scale.set(POND[2] * 1.18, POND[3] * 1.3, 1); this.pond.position.set(POND[0], -0.1, POND[1]); this.pond.layers.set(NOINK); this.root.add(this.pond);
    this.g = new Glows(this.root, this.L.map(([x, z]) => ({ p: new THREE.Vector3(x, G(x, z) + 0.32, z), s: 1.9, bias: 0.25 })), 0.6, true); void A; void mixH;
  }
  update(f: number) {
    const on = shotAt(f).place === "desert"; this.root.visible = on; if (!on) return; this.front.visible = hookSide(f); const n = nightAt(f); POND_U.uT.value = 2 * cycSin(f, 1 / 32) + 2; POND_U.uN.value = n;
    this.lm.color.set("#ffc95e").multiplyScalar(0.95 + 0.55 * n); this.L.forEach((_q, i) => this.g.col(i, this.C, (0.16 + 0.55 * n) * (1 + 0.08 * cycSin(f, 1, i * 0.37)))); this.g.commit(true);
  }
}
