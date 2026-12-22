// OWNER: agent a (sets). THE METRO HALL, built in its own frame (x = q across, -z = s along the escalator; story M): a wide barrel vault with fat ribs and coloured arched skylights, a gallery
// wall of terracotta + teal arches under the landing, the giant round window at the end, big round lamps, chunky kiosks (no text) and bushy plants. The vault + walls cast NO shadow.
import * as THREE from "three";
import { Bat, TRS, ramp, mulH } from "./sets_kit";
import { rbox, sph, cylY, ringZ, extrude, T } from "./props_kit";
import { hm, um } from "./sets_mat";
import { archTex, RoundWindow } from "./sets_glass";
import { NOINK } from "../bridge/ink";
import { ESC_DEG, ESC_W, TOP_S, TOP_Y, ES_PAL as P, M, V3, lampAt, hash2 } from "./story";
/** the hall: across q0..q1, along s0..s1, the vault's axis + radius + spring height */
const Q0 = -11, Q1 = 6, S0 = -8, S1 = 12, VC = -2.5, VR = 8.5, VY = 2.6, GS = TOP_S + 0.42, EW = ESC_W / 2 + 0.46;
/** the big round window (s, q, y, r); the lamps (s, q, y, r): agent a's lightfx reads them */
export const ROSE: [number, number, number, number] = [S1 - 0.16, -3.7, 6.4, 2.35];
export const LAMPS: [number, number, number, number][] = [[GS - 0.35, -3.35, 2.52, 0.2], [GS - 0.35, -5.75, 2.52, 0.2], [GS - 0.35, -8.15, 2.52, 0.2], [GS - 0.35, 4.5, 2.52, 0.2], [2.6, -5.9, 8.9, 0.42], [6.4, -5.9, 8.9, 0.42], [2.6, 0.9, 8.9, 0.42], [6.4, 0.9, 8.9, 0.42], [10.2, -7.6, 7.9, 0.42], [10.2, 2.6, 7.9, 0.42]];
export const lampW = (i: number): V3 => M(LAMPS[i][0], LAMPS[i][1], LAMPS[i][2]);
const A = (q: number, y: number, s: number, ry = 0) => TRS(q, y, -s, ry);
/** a round-arched slab with an arched hole (w x h, the hole hw x hh) */
const archSlab = (w: number, h: number, hw: number, hh: number, d: number) => { const s = new THREE.Shape(); s.moveTo(-w / 2, 0); s.lineTo(w / 2, 0); s.lineTo(w / 2, h); s.lineTo(-w / 2, h); s.closePath(); const o = new THREE.Path(); o.moveTo(-hw / 2, 0.001); o.lineTo(-hw / 2, hh - hw / 2); o.absarc(0, hh - hw / 2, hw / 2, Math.PI, 0, true); o.lineTo(hw / 2, 0.001); o.closePath(); s.holes.push(o); return extrude(s, d, 0.03, 3); };
export class HallShell {
  root = new THREE.Group(); private rose = new RoundWindow(); private glass: THREE.MeshBasicMaterial[] = []; private lamp = um("esLamp", { color: "#fff0c0", toneMapped: true });
  constructor() {
    const R = this.root; R.rotation.y = -(ESC_DEG * Math.PI) / 180; const m = hm("esHall", { vertexColors: true }), md = hm("esVault", { vertexColors: true, side: THREE.DoubleSide }), b = new Bat(), wall = new Bat(), nb = new Bat();
    // THE FLOOR: big warm checker tiles with teal diamonds; the gallery floor + its slab edge
    for (let i = 0; i < 17; i++) for (let j = 0; j < 15; j++) { const q = Q0 + 0.5 + i, s = S0 + 0.5 + j; if (s > GS) continue; b.add(rbox(0.985, 0.1, 0.985, 0.014, 2), m, A(q, -0.052, s), mulH((i + j) % 2 ? P.floorA : P.floorB, 0.94 + 0.1 * hash2(i, j))); if ((i + j) % 2) b.add(rbox(0.36, 0.02, 0.36, 0.008, 2), m, A(q, 0.0, s, Math.PI / 4), P.teal); }
    b.add(rbox(17, 0.3, S1 - GS + 0.6, 0.03), m, A((Q0 + Q1) / 2, TOP_Y - 0.16, (GS + S1) / 2 + 0.3), P.floorB);
    // THE GALLERY WALL left + right of the escalator: arches with dark teal niches, a brass band, a solid parapet with round inlays
    const bay = (q: number, w: number, i: number) => {
      wall.add(archSlab(w, TOP_Y, w * 0.66, 2.45, 0.42), m, A(q, 0, GS + 0.25), i % 2 ? P.terra : "#f08a4a"); wall.add(ramp(rbox(w, TOP_Y, 0.1, 0.02), A(q, TOP_Y / 2, GS + 0.62), P.tealDk, P.teal), m); wall.add(ramp(rbox(w * 0.5, 1.5, 0.12, 0.05), A(q, 0.75, GS + 0.55), P.plum, "#8a3a6c"), m);
      wall.add(rbox(w, 0.14, 0.6, 0.05), m, A(q, TOP_Y - 0.02, GS + 0.2), P.brass); wall.add(ramp(rbox(w - 0.04, 0.62, 0.34, 0.05), A(q, TOP_Y + 0.33, GS + 0.24), P.terraDk, P.terra), m); wall.add(sph(0.2, 0, 0, 0, 1, 1, 0.3, 24), m, A(q, TOP_Y + 0.34, GS + 0.05), P.tealHi); wall.add(rbox(w, 0.13, 0.5, 0.06), m, A(q, TOP_Y + 0.7, GS + 0.24), P.cream);
    };
    for (let i = 0; i < 4; i++) bay(-EW - 1.2 - i * 2.4, 2.36, i); bay(EW + 1.2, 2.36, 1); bay(EW + 3.2, 1.6, 0);
    // broad square piers with cream capitals between the bays
    for (const q of [-EW - 0.02, -EW - 2.4, -EW - 4.8, -EW - 7.2, EW + 0.02, EW + 2.4]) { wall.add(ramp(rbox(0.5, TOP_Y, 0.5, 0.06), A(q, TOP_Y / 2, GS + 0.05), P.terraDk, P.terraHi), m); wall.add(rbox(0.62, 0.2, 0.6, 0.06), m, A(q, 2.86, GS + 0.05), P.cream); wall.add(rbox(0.62, 0.3, 0.6, 0.06), m, A(q, 0.15, GS + 0.05), P.tealDk); }
    // THE END WALL: a painted ramp, a teal tile dado, tall coloured windows beside the rose
    wall.add(ramp(rbox(17.4, 11, 0.2, 0.02), A((Q0 + Q1) / 2, 5.5, S1 + 0.1), "#c4472e", "#ffa45c"), m); for (let i = 0; i < 24; i++) wall.add(ramp(rbox(0.68, 0.8, 0.1, 0.05), A(Q0 + 0.4 + i * 0.71, TOP_Y + 0.42, S1 - 0.02), P.tealDk, i % 2 ? P.teal : P.tealHi), m); wall.add(rbox(17.2, 0.14, 0.2, 0.05), m, A((Q0 + Q1) / 2, TOP_Y + 0.92, S1 - 0.05), P.brass);
    const pane = (mat: THREE.Material, w: number, h: number, mx: THREE.Matrix4) => nb.add(new THREE.PlaneGeometry(w, h), mat, mx), gm = [0, 1, 2].map((k) => { const x = um("esGl" + k, { map: archTex(k), alphaTest: 0.5, side: THREE.DoubleSide }); this.glass.push(x); return x; });
    for (const [q, k] of [[-7.6, 0], [-9.5, 1], [3.4, 2], [5.1, 0]] as [number, number][]) { pane(gm[k], 1.35, 3.3, A(q, 6.0, S1 - 0.04)); wall.add(T(archSlab(1.75, 3.75, 1.36, 3.42, 0.2), 0, 0, 0), m, A(q, 4.28, S1 - 0.02), P.cream); }
    // THE ROSE: brass + cream rings round the live window
    { const [s, q, y, r] = ROSE, mt = um("esRose", { map: this.rose.dyn.tex }); this.glass.push(mt); nb.add(new THREE.CircleGeometry(r, 64), mt, A(q, y, s)); b.add(ringZ(r + 0.1, 0.17, 0, 0, 0, 72, 16), m, A(q, y, s), P.cream); b.add(ringZ(r + 0.32, 0.1, 0, 0, 0, 72, 12), m, A(q, y, s), P.brass); b.add(ringZ(r * 0.63, 0.07, 0, 0, 0, 56, 12), m, A(q, y, s), P.brass); for (let i = 0; i < 24; i++) { const a = (i / 24) * 6.2832; b.add(sph(0.085, 0, 0, 0, 1, 1, 0.6, 12), m, A(q + (r + 0.62) * Math.cos(a), y + (r + 0.62) * Math.sin(a), s), i % 2 ? P.tealHi : P.brass); } }
    // THE VAULT: coffered panels between fat ribs; a row of coloured arched skylights on each flank
    const Pt = (a: number, r: number): [number, number] => [VC + r * Math.cos(a), VY + r * Math.sin(a)], NA = 14, NS = 10, ds = (S1 - S0) / NS;
    for (let i = 0; i < NA; i++) for (let j = 0; j < NS; j++) { const a0 = (i / NA) * Math.PI, a1 = ((i + 1) / NA) * Math.PI, am = (a0 + a1) / 2, [x, y] = Pt(am, VR), w = VR * (a1 - a0) + 0.02, mx = new THREE.Matrix4().makeRotationZ(am + Math.PI / 2).setPosition(x, y, -(S0 + (j + 0.5) * ds)); wall.add(new THREE.BoxGeometry(w, 0.12, ds), md, mx, (i + j) % 2 ? "#e8743c" : "#d85f34"); const [x2, y2] = Pt(am, VR - 0.09); wall.add(rbox(w * 0.7, 0.05, ds * 0.72, 0.02, 2), m, new THREE.Matrix4().makeRotationZ(am + Math.PI / 2).setPosition(x2, y2, -(S0 + (j + 0.5) * ds)), (i + j) % 2 ? "#ffa860" : "#f58a4c"); }
    for (let j = 0; j <= NS / 2; j++) { wall.add(T(new THREE.TorusGeometry(VR - 0.12, 0.2, 10, 48, Math.PI), 0, 0, 0), m, TRS(VC, VY, -(S0 + 2 * j * ds)), P.cream); wall.add(T(new THREE.TorusGeometry(VR - 0.3, 0.07, 8, 48, Math.PI), 0, 0, 0), m, TRS(VC, VY, -(S0 + 2 * j * ds)), P.brass); }
    for (let j = 1; j < NS / 2; j++) for (const [sd, a] of [[-1, 2.27], [1, 0.87]] as [number, number][]) {
      const s = S0 + (2 * j + 1) * ds, W = 1.9, L = 0.46, g = new THREE.PlaneGeometry(W, 1, 1, 14), p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) { const an = a - sd * (p.getY(i)) * L, r = VR - 0.17; p.setXYZ(i, VC + r * Math.cos(an), VY + r * Math.sin(an), -(s + p.getX(i))); } g.computeVertexNormals(); nb.add(g, gm[(j + (sd > 0 ? 1 : 0)) % 3]);
      const f = rbox(1, 1, 1, 0.01, 1), fp = f.getAttribute("position"); void fp; }
    // THE SIDE WALLS: tiled dado + round-arched blind windows
    for (const [q, sd] of [[Q0, 1], [Q1, -1]] as [number, number][]) { wall.add(ramp(rbox(0.2, 5.4, S1 - S0, 0.02), A(q - sd * 0.1, 2.7, (S0 + S1) / 2), "#b8402c", "#ff9a56"), m); wall.add(ramp(rbox(0.1, 1.15, S1 - S0, 0.03), A(q + sd * 0.03, 0.58, (S0 + S1) / 2), P.tealDk, P.teal), m); wall.add(rbox(0.2, 0.14, S1 - S0, 0.05), m, A(q + sd * 0.05, 1.2, (S0 + S1) / 2), P.brass); for (let j = 0; j < 6; j++) { const s = S0 + 1.6 + j * 2.4; pane(gm[j % 3], 1.3, 2.5, TRS(q + sd * 0.06, 2.85, -s, (sd * Math.PI) / 2)); } }
    // THE LAMPS: big warm globes in brass cups (under the ribs; in the arches' crowns)
    LAMPS.forEach(([s, q, y, r], i) => { nb.add(sph(r, 0, 0, 0, 1, 1, 1, 28), this.lamp, A(q, y, s)); b.add(cylY(r * 0.95, r * 0.5, 0, 0, 0, 28, r * 0.62), m, A(q, y + r * 0.86, s), P.brass); if (i > 3) b.add(cylY(r * 0.62, r * 1.6, 0, 0, 0, 24, r * 0.9), m, A(q, y + r * 1.8, s), P.cream); });
    // THE KIOSKS: solid chunky round-cornered stands with a scalloped awning, a counter of fruit-coloured round tins, no text
    const kiosk = (q: number, s: number, c: string, c2: string) => { b.add(ramp(rbox(1.7, 0.95, 0.8, 0.12, 5), A(q, 0.48, s), mulH(c, 0.6), c), m); b.add(rbox(1.84, 0.12, 0.95, 0.05), m, A(q, 1.0, s), P.cream); b.add(ramp(rbox(1.6, 1.2, 0.3, 0.05), A(q, 1.6, s + 0.3), P.plum, "#9a3a6c"), m); for (let i = 0; i < 6; i++) { b.add(ramp(sph(0.13, 0, 0, 0, 1, 1, 1, 16), A(q - 0.66 + i * 0.265, 1.17, s - 0.12), mulH(P.glass[i], 0.75), P.glass[i]), m); b.add(ramp(rbox(0.2, 0.24, 0.2, 0.04), A(q - 0.66 + i * 0.265, 1.75, s + 0.12), mulH(P.glass[(i + 3) % 6], 0.75), P.glass[(i + 3) % 6]), m); } b.add(rbox(1.6, 0.05, 0.34, 0.02), m, A(q, 1.6, s + 0.1), P.cream); for (let i = 0; i < 6; i++) { b.add(T(rbox(0.33, 0.1, 1.05, 0.04), 0, 0, 0, 0.32), m, A(q - 0.8 + i * 0.32, 2.3, s - 0.1), i % 2 ? P.cream : c2); b.add(sph(0.165, 0, 0, 0, 1, 0.8, 0.3, 16), m, A(q - 0.8 + i * 0.32, 2.12, s - 0.6), i % 2 ? P.cream : c2); } };
    kiosk(-4.0, 4.5, P.teal, "#ff5f6f"); kiosk(-7.6, 3.6, "#ff7a4a", P.teal);
    // THE PLANTS: broad bushes in wide low pots
    const plant = (q: number, s: number, k: number, y = 0) => { b.add(ramp(rbox(0.9 * k, 0.5 * k, 0.9 * k, 0.16 * k, 5), A(q, y + 0.25 * k, s), mulH(P.pot, 0.6), P.pot), m); b.add(rbox(1.0 * k, 0.12 * k, 1.0 * k, 0.05), m, A(q, y + 0.5 * k, s), P.cream); for (let i = 0; i < 26; i++) { const a = i * 2.4, r = 0.62 * k * Math.sqrt((i + 1) / 26), h = (1.12 - 0.62 * (r / (0.62 * k)) ** 2) * k; b.add(ramp(sph(0.2 * k, 0, 0, 0, 1.25, 0.55, 0.8, 12), TRS(q + r * Math.cos(a), y + h, -s + r * Math.sin(a), -a, 0, -0.5), P.leaf, i % 3 ? "#4cc06a" : P.leafHi), m); } };
    plant(-2.75, 2.7, 0.95); plant(-5.85, 5.0, 1.1); plant(-9.3, 5.0, 1.3); plant(3.4, 4.9, 1.0); plant(-6.6, 8.6, 1.0, TOP_Y); plant(2.2, 8.8, 1.1, TOP_Y);
    b.build(R, true); wall.build(R, false); nb.build(R, false, NOINK);
  }
  update(f: number) { this.rose.update(f); const k = lampAt(f), d = 1.12 - 0.42 * ((k - 0.25) / 0.75); this.glass.forEach((g) => g.color.setRGB(d * (1 - 0.3 * (k - 0.25)), d * (1 - 0.1 * (k - 0.25)), d * 1.05)); this.glass[this.glass.length - 1].color.setRGB(1.08, 1.06, 1.04); this.lamp.color.setRGB(1.0 + 0.75 * k, 0.86 + 0.5 * k, 0.62 + 0.2 * k); }
}
