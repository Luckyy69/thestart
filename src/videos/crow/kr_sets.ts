// OWNER: lead (sets). The places of "Never annoy a crow" as flat painted layers. Everything is written in metres of the SUBJECT PLANE (z = 0) and pushed back along the lens ray (put()), so a slow push of the lens gives real depth.
// Only the place on screen keeps its textures (the others are thrown away at the cut).
import * as THREE from "three";
import { shotAt, PL, Place, V3, CAMS, SHOTS, TOTAL, seasonAt, SEASONS, WALLY } from "./story";
import { Pt, Mood, MOOD, sky, trees, uni, hedge, lawn, wall, archive, school, tower, ledge, facade, front, FrontK, FRW } from "./kr_paint";
import { NOINK } from "../bridge/ink";
/** one layer: its depth, its painter, a gentle sideways sway (m) */
type Layer = { z: number; d: (p: Pt) => void; sway?: number };
/** w = the visible width (m); pan = how much wider the picture is for a moving lens */
type PD = { w: number; pan?: number; L: Layer[] };
const S = (m: Mood, hz = 0.5, sx = 0.5, top = 2.9): Layer => ({ z: -12, d: (p) => sky(p, m, hz, sx, top) });
const seasonL = (m: Mood): ((p: Pt) => void) => (p) => { sky(p, m, 0.3, 0.5, 2.3); uni(p, m, -0.15, 0.28, 0.72, 0.95, 0.008); trees(p, m, 0.1, [[-0.95, 0.72, 1.25, 0], [1.02, 0.6, 0.95, 1]], 0.009); trees(p, m, 0.05, [[-0.48, 0.5, 0.72, 2]], 0.01); lawn(p, m, -0.2, 0.2); };
const DEF: Record<Place, PD> = {
  hook: { w: 1.2, L: [S("gold", 0.5, 0.3, 1.75), { z: -8, d: (p) => uni(p, "gold", 0.3, 0.5, 0.42, 0.85, 0.006) }, { z: -4, sway: 0.008, d: (p) => trees(p, "gold", 0.45, [[-0.47, 0.42, 0.52, 1], [0.56, 0.34, 0.44, 0]], 0.008) }, { z: -0.6, d: (p) => wall(p, "gold", -1, WALLY, 0.8, 0.055) }] },
  archive: { w: 1.42, L: [{ z: -2, d: (p) => archive(p, 0, 0.1) }] },
  wall: { w: 2.1, L: [{ z: -2, d: (p) => archive(p, 2, 0.1) }] },
  walk: { w: 2.2, pan: 3.6, L: [S("teal", 0.8, -0.4, 3.0), { z: -8, d: (p) => trees(p, "teal", 0.5, [[-1.05, 0.7, 1.5, 1], [2.0, 0.7, 2.1, 1]], 0.008) }, { z: -5, d: (p) => { uni(p, "teal", 0, 0.35, 1.255, 3, 0.009); lawn(p, "teal", -0.25, 0.42); } }, { z: -2.5, sway: 0.008, d: (p) => { hedge(p, "teal", -1.5, -0.86, 0.1, 0.52, 2); hedge(p, "teal", 0.9, 2.2, 0.1, 0.5, 0); } }] },
  mask: { w: 1.2, L: [S("dusk", 0.3, -0.2, 1.9), { z: -8, d: (p) => uni(p, "dusk", -0.1, 0.4, 0.5, -0.8, 0.007) }, { z: -4, sway: 0.008, d: (p) => trees(p, "dusk", 0.3, [[0.52, 0.5, 0.95, 0], [-0.58, 0.4, 0.75, 1]], 0.009) }, { z: -1.5, d: (p) => hedge(p, "dusk", -0.9, 0.9, -0.3, 0.42, 2) }] },
  years: { w: 1.7, L: [] },
  peek: { w: 1.5, L: [S("amber", 0.5, -0.4, 2.0), { z: -8, d: (p) => { uni(p, "amber", 0.1, 0.42, 0.72, 3, 0.008); } }, { z: -4, sway: 0.008, d: (p) => trees(p, "amber", 0.3, [[-0.72, 0.5, 0.75, 0], [0.74, 0.46, 0.7, 1]], 0.009) }, { z: -2, d: (p) => lawn(p, "amber", -0.3, 0.4) }] },
  facade: { w: 1.7, L: [S("amber", 0.9, 0.6, 2.3), { z: -6, sway: 0.01, d: (p) => trees(p, "amber", 0.6, [[-0.85, 0.5, 1.35, 1], [0.86, 0.5, 1.2, 0]], 0.009) }, { z: -0.7, d: (p) => facade(p, "gold", [[-0.4, 0.1], [0.4, 0.1], [-0.4, 0.74], [0.4, 0.74]], 0.64, 0.46, 1.38) }] },
  scream: { w: 1.7, L: [S("dusk", 0.4, 0.2, 2.2), { z: -8, d: (p) => uni(p, "dusk", 0.1, 0.45, 0.72, 0.6, 0.008) }, { z: -4, sway: 0.008, d: (p) => trees(p, "dusk", 0.35, [[-0.78, 0.5, 1.15, 1], [0.84, 0.42, 1.0, 0]], 0.009) }, { z: -0.7, d: (p) => wall(p, "dusk", -0.6, 0.78, 1) }] },
  blown: { w: 1.45, L: [S("dusk", 0.2, 0.3, 1.9), { z: -6, sway: 0.01, d: (p) => trees(p, "dusk", 0.1, [[-0.62, 0.55, 1.15, 0], [0.64, 0.5, 1.05, 1]], 0.009) }, { z: -2, d: (p) => hedge(p, "dusk", -1.1, 1.1, -0.4, 0.46, 2) }] },
  nest: { w: 1.5, L: [S("teal", 0.2, -0.3, 2.0), { z: -6, sway: 0.008, d: (p) => trees(p, "teal", -0.1, [[-0.56, 0.5, 1.12, 0], [-0.16, 0.34, 0.6, 1]], 0.009) }, { z: -1.2, d: (p) => tower(p, "gold", 0.36, 3.4, 0.44) }, { z: -0.5, d: (p) => ledge(p, "teal") }] },
  egg: { w: 1.06, L: [{ z: -1.2, d: (p) => { tower(p, "gold", 0.0, 0.71, 0.27); } }, { z: -0.5, d: (p) => ledge(p, "teal") }] },
  school: { w: 1.8, L: [{ z: -2, d: (p) => school(p, 0) }] },
  chicks: { w: 1.35, L: [{ z: -2, d: (p) => school(p, 1) }] },
  nice: { w: 1.5, L: [S("pink", 0.3, 0.3, 1.9), { z: -8, d: (p) => uni(p, "pink", 0.2, 0.3, 0.62, 0.55, 0.008) }, { z: -4, sway: 0.008, d: (p) => trees(p, "pink", 0.1, [[-0.72, 0.55, 1.15, 1], [0.2, 0.42, 0.62, 2], [0.82, 0.36, 0.7, 0]], 0.009) }, { z: -2, d: (p) => hedge(p, "pink", -1.1, 1.1, -0.3, 0.3, 2) }] },
  feast: { w: 1.25, L: [S("pink", 0.3, -0.3, 1.6), { z: -6, sway: 0.008, d: (p) => trees(p, "pink", 0.5, [[-0.52, 0.45, 0.85, 0], [0.55, 0.4, 0.75, 1]], 0.008) }, { z: -1, d: (p) => wall(p, "pink", -0.6, 0.76, 0.8, 0.06) }] },
  gifts: { w: 1.7, L: [S("pink", 0.9, 0.4, 2.3), { z: -8, d: (p) => uni(p, "pink", -0.1, 0.7, 0.66, 3, 0.008) }, { z: -4, sway: 0.008, d: (p) => trees(p, "pink", 0.5, [[-0.82, 0.52, 1.2, 2], [0.86, 0.46, 1.1, 1]], 0.009) }, { z: -2.5, d: (p) => hedge(p, "spring", -1.2, 1.2, -0.3, 0.72, 2) }, { z: -0.7, d: (p) => wall(p, "pink", -0.6, 0.4, 0.95) }] },
  melt: { w: 1.45, L: [S("pink", 0.2, 0.0, 1.75), { z: -6, sway: 0.008, d: (p) => trees(p, "pink", 0.0, [[-0.56, 0.45, 1.1, 0], [0.58, 0.45, 0.95, 2]], 0.009) }, { z: -2, d: (p) => hedge(p, "spring", -1.0, 1.0, -0.3, 0.26, 2) }] },
  sorry: { w: 1.7, L: [S("teal", 0.5, 0.6, 2.3), { z: -8, d: (p) => uni(p, "teal", 0.1, 0.4, 0.8, 3, 0.008) }, { z: -4, sway: 0.008, d: (p) => trees(p, "teal", 0.25, [[0.86, 0.5, 1.25, 0], [-0.98, 0.5, 1.0, 1]], 0.009) }, { z: -2, d: (p) => { lawn(p, "teal", -0.25, 0.3); hedge(p, "teal", -1.3, -0.5, 0.1, 0.5, 2); } }] },
  bread: { w: 1.35, L: [S("gold", 0.3, -0.3, 1.8), { z: -8, d: (p) => uni(p, "gold", 0.1, 0.3, 0.6, 3, 0.007) }, { z: -4, sway: 0.008, d: (p) => trees(p, "gold", 0.1, [[-0.52, 0.5, 1.22, 2], [0.56, 0.5, 1.12, 1]], 0.009) }, { z: -2.5, d: (p) => hedge(p, "gold", -1.0, 1.0, -0.3, 0.52, 0) }] },
  wrong: { w: 1.35, pan: 3.4, L: [S("amber", 0.4, 0.2, 1.8), { z: -5, sway: 0.008, d: (p) => trees(p, "amber", 0.3, [[-0.6, 0.5, 0.95, 2], [0.62, 0.45, 0.85, 1], [1.2, 0.5, 1.0, 0], [1.75, 0.5, 0.9, 2]], 0.009) }, { z: -1.2, d: (p) => wall(p, "amber", -0.5, 0.47, 0.8, 0.06) }] },
  stare: { w: 1.62, L: [S("amber", 0.6, -0.5, 2.1), { z: -8, d: (p) => uni(p, "amber", 0.0, 0.55, 0.6, 3, 0.007) }, { z: -4, sway: 0.008, d: (p) => trees(p, "amber", 0.5, [[-0.78, 0.42, 0.8, 1], [0.8, 0.4, 0.72, 0]], 0.008) }, { z: -0.7, d: (p) => wall(p, "amber", -1, 0.66, 0.95, 0.06) }] },
  tally: { w: 1.5, L: [S("dusk", 0.3, 0.5, 1.9), { z: -8, d: (p) => uni(p, "dusk", 0.1, 0.35, 0.62, -0.7, 0.007) }, { z: -4, sway: 0.008, d: (p) => trees(p, "dusk", 0.1, [[-0.68, 0.45, 0.9, 1], [0.7, 0.45, 1.0, 2]], 0.009) }, { z: -2, d: (p) => hedge(p, "dusk", -1.1, 1.1, -0.3, 0.3, 0) }] },
};
/** the lens of a place (its first shot), relative to the place */
const lens = (p: Place): V3 => { const c = CAMS[SHOTS.find((s) => s.place === p)!.id].slice(-1)[0].pos, o = PL[p]; return [c[0] - o[0], c[1] - o[1], c[2] - o[2]]; };
const PXW = 1500;
/** a fresh texture of w x h metres, its lower left corner at (x0, y0) */
const paint = (w: number, h: number, x0: number, y0: number, px: number, d: (p: Pt) => void) => { const k = px / w, cv = document.createElement("canvas"); cv.width = px; cv.height = Math.round(h * k); d(new Pt(cv.getContext("2d")!, w, h, k, x0, y0)); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
class SetP {
  root = new THREE.Group(); private sw: [THREE.Mesh, number, number, number][] = []; private tx: THREE.Texture[] = []; private se: THREE.Mesh[] = []; private C: V3; private W: number; private x0: number;
  constructor(private pl: Place) { const D = DEF[pl]; this.C = lens(pl); this.W = (D.pan ?? D.w) * 1.22; this.x0 = -this.W / 2; this.root.position.set(...PL[pl]); D.L.forEach((l, i) => { const m = this.layer(l.d, l.z, i); if (l.sway) this.sw.push([m, m.position.x, l.sway, i * 0.3]); }); if (pl === "years") SEASONS.forEach((m, i) => this.se.push(this.layer(seasonL(m as Mood), -6 + 0.02 * i, i))); }
  private layer(d: (p: Pt) => void, z: number, i: number) { const D = DEF[this.pl], w = this.W, h = D.w * 1.22 * 2.0, y0 = -0.34 * h, r = (this.C[2] - z) / this.C[2], t = paint(w, h, this.x0, y0, Math.round(Math.min(2600, (PXW * (D.pan ?? D.w)) / D.w)), d); this.tx.push(t); const m = new THREE.Mesh(new THREE.PlaneGeometry(w * r, h * r), new THREE.MeshBasicMaterial({ map: t, fog: false, alphaTest: i || this.pl === "years" ? 0.5 : 0 })); m.position.set(this.C[0] + (0 - this.C[0]) * r, this.C[1] + (y0 + h / 2 - this.C[1]) * r, z); m.layers.set(NOINK); m.frustumCulled = false; this.root.add(m); return m; }
  update(f: number) { for (const [m, x, a, ph] of this.sw) m.position.x = x + a * Math.sin(2 * Math.PI * ((f * 7) / TOTAL + ph)); if (this.se.length) { const q = seasonAt(f), r = (this.C[2] + 6) / this.C[2], w = this.W * r; this.se.forEach((m, i) => { const u = Math.max(0, Math.min(1, q - i + 1)); m.visible = u > 0.002; const t = (m.material as THREE.MeshBasicMaterial).map!; t.repeat.x = u; t.offset.x = 1 - u; m.scale.x = u; m.position.x = this.C[0] - this.C[0] * r + (w * (1 - u)) / 2; }); } }
  dispose() { this.tx.forEach((t) => t.dispose()); this.root.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } }); }
}
/** the strip fixed to the lens at the foot of the frame, under the caption */
class Front { m: THREE.Mesh; constructor(k: FrontK) { this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: paint(FRW, 1, 0, 0, 1500, (p) => front(p, k)), fog: false, alphaTest: 0.5 })); this.m.layers.set(NOINK); this.m.frustumCulled = false; }
  /** top = its upper edge as a part of the frame's height */
  put(cam: THREE.PerspectiveCamera, d: number, top: number) { const h = 2 * d * Math.tan((cam.fov * Math.PI) / 360), w = h * 0.5625 * 1.1, H = w / FRW, v = new THREE.Vector3(0, h * (0.5 - top) - H * 0.4, -d); this.m.position.copy(v.applyMatrix4(cam.matrixWorld)); this.m.quaternion.copy(cam.quaternion); this.m.scale.set(w, H, 1); } }
const FRONT: Record<Place, FrontK> = { hook: "brick", archive: "desk", wall: "desk", walk: "copper", mask: "night", years: "brick", peek: "brick", facade: "copper", scream: "night", blown: "night", nest: "copper", egg: "copper", school: "bench", chicks: "bench", nice: "rose", feast: "rose", gifts: "rose", melt: "rose", sorry: "copper", bread: "plum", wrong: "plum", stare: "brick", tally: "night" };
void MOOD;
export class Sets {
  root = new THREE.Group(); private cur: [Place, SetP] | null = null; private fr = new Map<FrontK, Front>();
  update(_id: number, f: number, cam: THREE.PerspectiveCamera) { const k = shotAt(f).place; if (!this.cur || this.cur[0] !== k) { if (this.cur) { this.root.remove(this.cur[1].root); this.cur[1].dispose(); } const s = new SetP(k); this.root.add(s.root); this.cur = [k, s]; } this.cur[1].update(f);
    for (const v of this.fr.values()) v.m.visible = false; const F0 = FRONT[k]; let q = this.fr.get(F0); if (!q) { q = new Front(F0); this.fr.set(F0, q); this.root.add(q.m); } q.m.visible = true; q.put(cam, 1.1, 0.735); }
}
