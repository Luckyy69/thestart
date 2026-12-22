// OWNER: agent a (sets). THE TEST HALL: a bright yellow + mint gym. Two calm rows of round-cornered mint wall pads, a sunny wall with big tone-on-tone circles, two portholes, a seamless floor
// with wide curved court bands (no tile lines), a start mat, fat gym balls; at the right end ONE big round soft CUSHION that PAL bumps into (story padAt: it truly dents where he hits + springs back).
// The sled and the wall sign are props'.
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { Bat, TRS, ramp, mulH } from "./sets_kit";
import { rbox, sph, ringZ, cylY } from "./props_kit";
import { um } from "./sets_mat";
import { ctex } from "../bridge/paint";
import { fin, softBlock, vgrad, halo, disc, cloud, TAU } from "./sets_fin";
import { NOINK } from "../bridge/ink";
import { TEST, PAD_X, padAt, poseAt, FPS, ES_PAL as P } from "./story";
export const PORTS: [number, number][] = [[-3.3, 3.0], [2.95, 3.0]];
/** the gym balls [x, z, r, colour] (lightfx lays their contact shadows) */
export const BALLS: [number, number, number, string][] = [[-2.55, -2.45, 0.56, "#5a7bff"], [-3.65, -1.9, 0.66, "#ff6f5c"]];
const PW = 0.72, PH = 2.34, PD = 1.95, PZ = -0.52;
export class TestShell {
  root = new THREE.Group(); private pad: THREE.Mesh; private base: Float32Array; private tint: Float32Array; private last = -9;
  constructor() {
    this.root.position.set(...TEST); const m = fin("esSet"), gl = fin("esGloss", { spec: 0.55, shin: 60, rim: 0.4 }), b = new Bat(), w = new Bat(), nb = new Bat(), flat = new Bat(), Z = -3.5, X0 = -4.6, X1 = 3.7, cx = (X0 + X1) / 2;
    // THE FLOOR: one seamless mint floor, wide curved court bands
    { const t = ctex("esGymFloor", 2048, 2048, (g) => { const k = 2048 / 9, X = (x: number) => (x + 4.8) * k, Y = (z: number) => (z + 3.9) * k; g.fillStyle = vgrad(g, 0, 2048, [[0, "#6fe0b8"], [0.6, "#7ceac4"], [1, "#58d2ac"]]); g.fillRect(0, 0, 2048, 2048); disc(g, X(-0.35), Y(0.1), 1.5 * k, "#a4f6d6"); g.lineWidth = 0.13 * k; for (const [x, z, r, c] of [[-0.35, 0.1, 1.5, "#ffffff"], [-0.35, 0.1, 2.6, "#ffd23a"], [4.6, 0.3, 2.9, "#ff8a6c"], [-5, 1.6, 2.2, "#3cbf9c"]] as [number, number, number, string][]) { g.strokeStyle = c; g.beginPath(); g.arc(X(x), Y(z), r * k, 0, TAU); g.stroke(); } }); flat.add(new THREE.PlaneGeometry(9, 9), fin("esGymF", { map: t, spec: 0.3, shin: 30, rim: 0.25 }), new THREE.Matrix4().makeRotationX(-Math.PI / 2).setPosition(-0.3, 0, 0.6), "#ffffff"); }
    // THE BACK WALL: sunny yellow with huge soft circles, two rows of fat mint pads, a white rail-free ledge, a deep mint cornice with calm light panels
    { const t = ctex("esGymWall", 2048, 1366, (g) => { const k = 2048 / 9.6, X = (x: number) => (x - cx + 4.8) * k, Y = (y: number) => 1366 - y * k; g.fillStyle = vgrad(g, 0, 1366, [[0, "#ffcf2a"], [0.55, "#ffdc48"], [1, "#ffb62a"]]); g.fillRect(0, 0, 2048, 1366); for (const [x, y, r, c] of [[-0.1, 3.2, 2.35, "#ffe878"], [-0.1, 3.2, 1.86, "#fff0a0"], [-3.3, 3.0, 1.35, "#ffc21e"], [2.95, 3.0, 1.35, "#ffc21e"]] as [number, number, number, string][]) disc(g, X(x), Y(y), r * k, c); }); w.add(new THREE.PlaneGeometry(9.6, 6.4), fin("esGymW", { map: t, spec: 0.05, rim: 0 }), TRS(cx, 3.2, Z), "#ffffff"); }
    for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++) w.add(ramp(rbox(1.34, 0.84, 0.26, 0.15, 6), TRS(X0 + 0.72 + i * 1.385, 0.47 + j * 0.88, Z + 0.1), (i + j) % 2 ? "#23988c" : "#3cb89c", (i + j) % 2 ? "#58d4b4" : "#9cf0d0"), m);
    w.add(rbox(X1 - X0 + 1, 0.17, 0.34, 0.08), m, TRS(cx, 1.9, Z + 0.1), P.white); w.add(ramp(rbox(X1 - X0 + 1, 2.4, 0.5, 0.12), TRS(cx, 5.75, Z + 0.15), "#2aa690", "#157a78"), m); w.add(rbox(X1 - X0 + 1, 0.14, 0.62, 0.06), m, TRS(cx, 4.55, Z + 0.15), "#ff8a6c"); for (let i = 0; i < 4; i++) w.add(ramp(rbox(1.5, 0.62, 0.1, 0.28, 6), TRS(-3.35 + i * 2.17, 5.3, Z + 0.4), "#7ce8c8", "#c8ffe4"), m);
    const sky = ctex("esPortB", 512, 512, (g) => { g.fillStyle = vgrad(g, 0, 512, [[0, "#1f8cf0"], [0.7, "#a8e4ff"], [1, "#fff0c8"]]); g.fillRect(0, 0, 512, 512); cloud(g, 200, 250, 74, ["#a8c8f4", "#dcecff", "#ffffff"]); cloud(g, 420, 150, 40, ["#a8c8f4", "#dcecff", "#ffffff"]); g.fillStyle = "#2f9a5c"; g.beginPath(); g.ellipse(390, 520, 240, 120, 0, 0, TAU); g.fill(); g.fillStyle = "#6fd06a"; g.beginPath(); g.ellipse(120, 530, 260, 110, 0, 0, TAU); g.fill(); halo(g, 256, 200, 300, "255,250,220", 0.3); });
    for (const [x, y] of PORTS) { nb.add(new THREE.CircleGeometry(0.7, 56), um("esPortM2", { map: sky, color: new THREE.Color(1.08, 1.06, 1.02), fog: false }), TRS(x, y, Z + 0.04)); w.add(ringZ(0.76, 0.14, 0, 0, 0, 64, 16), m, TRS(x, y, Z + 0.06), P.white); w.add(ringZ(0.95, 0.07, 0, 0, 0, 64, 12), gl, TRS(x, y, Z + 0.05), "#ff8a6c"); }
    // side walls: plain soft mint left with one big round window ring; the right one is calm honey with two fat mint pads
    w.add(ramp(rbox(0.2, 7, 8, 0.02), TRS(X0 - 0.1, 3.5, 0), P.mintLo, P.mint), m); w.add(ramp(rbox(0.2, 7, 8, 0.02), TRS(X1 + 0.1, 3.5, 0), "#ffb62a", "#ffe04a"), m); for (let j = 0; j < 4; j++) w.add(ramp(rbox(0.24, 1.72, 1.4, 0.12, 5), TRS(X0 + 0.1, 0.92, Z + 1.0 + j * 1.46), "#f0a01e", P.sun), m); for (let j = 0; j < 3; j++) w.add(ramp(rbox(0.24, 1.72, 1.5, 0.12, 5), TRS(X1 - 0.06, 0.92, Z + 1.0 + j * 1.56), "#23988c", "#7ce4c4"), m);
    // the start mat (PAL) + BEAN's mat
    b.add(cylY(0.38, 0.03, 0, 0, 0, 56), m, TRS(0.0, 0.01, 0.02), P.white); b.add(cylY(0.32, 0.02, 0, 0, 0, 56), m, TRS(0.0, 0.024, 0.02), P.mat); b.add(rbox(0.64, 0.03, 0.62, 0.012), m, TRS(-0.72, 0.01, -0.03), P.sun);
    // gym things at the back: fat balls with a broad band, two wide foam blocks
    for (const [x, z, r, c] of BALLS) { b.add(ramp(sph(r, 0, 0, 0, 1, 1, 1, 40), TRS(x, r, z), mulH(c, 0.55), c), gl); b.add(ringZ(r * 0.985, r * 0.075, 0, 0, 0, 56, 10), m, TRS(x, r, z, 0.35, 1.35), c === "#ffffff" ? "#ff8a6c" : P.white); }
    for (const [x, y, wd, h, c] of [[1.72, 0, 2.1, 0.5, "#ffc82e"], [1.42, 0.5, 1.2, 0.4, "#ff8a6c"]] as [number, number, number, number, string][]) b.add(ramp(rbox(wd, h, 0.9, 0.13, 5), TRS(x, y + h / 2, -2.72), mulH(c, 0.6), c), gl);
    // THE CUSHION: one huge round-edged coral block with a broad sunny belt, on a mint backing
    { const g = mergeVertices(softBlock(PW, PH, PD, 0.3), 1e-4), p = g.getAttribute("position"), c = new Float32Array(p.count * 3), a = new THREE.Color("#e84a50"), a2 = new THREE.Color("#ff8a78"), y1 = new THREE.Color("#ffc42e"), y2 = new THREE.Color("#ffe27a"), o = new THREE.Color(); for (let i = 0; i < p.count; i++) { const u = p.getY(i) / PH, belt = u > 0.36 && u < 0.7; o.copy(belt ? y1 : a).lerp(belt ? y2 : a2, belt ? (u - 0.36) / 0.34 : u); c.set([o.r, o.g, o.b], i * 3); } g.setAttribute("color", new THREE.BufferAttribute(c, 3)); g.computeVertexNormals(); this.tint = c.slice(); this.base = Float32Array.from(p.array as Float32Array); this.pad = new THREE.Mesh(g, fin("esPad", { spec: 0.3, shin: 26, rim: 0.4 })); this.pad.castShadow = this.pad.receiveShadow = true; this.pad.frustumCulled = false; this.pad.position.set(PAD_X, 0, PZ); this.root.add(this.pad); b.add(rbox(0.3, PH + 0.3, PD + 0.24, 0.13, 5), m, TRS(PAD_X + PW + 0.12, (PH + 0.3) / 2, PZ), P.mintLo); }
    b.build(this.root, true); w.build(this.root, false); nb.build(this.root, false, NOINK); flat.build(this.root, false, NOINK);
  }
  /** the dent: at least as deep as PAL's cheek goes (poseAt: his head's edge past the face of the cushion), a clear round hollow open toward the lens, shaded inside; it eases back slowly (story padAt) */
  update(f: number) {
    const o = poseAt("pal", f / FPS), k0 = padAt(f), hx = o.p[0] - TEST[0] + o.top + o.lean * 1.3 + 0.27, need = f > 665 && f < 674 ? Math.max(0, hx - PAD_X) : 0, k = Math.max(need, 0.3 * k0); if (k === this.last) return; this.last = k;
    const g = this.pad.geometry, p = g.getAttribute("position") as THREE.BufferAttribute, c = g.getAttribute("color") as THREE.BufferAttribute, B = this.base, z0 = 0.16 - PZ, hy = 1.36;
    for (let i = 0; i < p.count; i++) { const x = B[i * 3], y = B[i * 3 + 1], z = B[i * 3 + 2], front = Math.pow(Math.max(0, 1 - x / PW), 0.8), r2 = ((y - hy) / 0.46) ** 2 + ((z - z0) / 0.6) ** 2, h = Math.exp(-r2), d = 1 - Math.min(1, k / 0.3) * 0.5 * Math.pow(h, 1.4) * front; p.setXYZ(i, x + k * front * h, y, z); c.setXYZ(i, this.tint[i * 3] * d, this.tint[i * 3 + 1] * d * d, this.tint[i * 3 + 2] * d); } p.needsUpdate = c.needsUpdate = true; g.computeVertexNormals();
  }
}
