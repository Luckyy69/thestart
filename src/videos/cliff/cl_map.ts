// OWNER: lead (sets). THE MAP: the whole journey from the side, small enough to be understood without a word: the gate, a long calm stretch over a soft green meadow of clouds, the cliff. END = the big square light goes red; MIDDLE = the big square light goes green.
import * as THREE from "three";
import { Bat } from "./cl_bat";
import { blk } from "./cl_blk";
import { cleanMat } from "./cl_mat";
import { outline } from "./cl_line";
import { NOINK } from "../bridge/ink";
import { Clouds, Plates, Bank } from "./cl_env";
import { RaftModel } from "./cl_raft";
import { Glows } from "./cl_glow";
import { numTex } from "./cl_art";
import { LookDef, keyDir } from "./cl_looks";
import { MAP, MP, mapAt, hash2 } from "./story";
/** a sign's picture, no words: a road that breaks off at an edge / an unbroken road with a square pause in its middle */
const roadTex = (ok: boolean) => {
  const W = 880, H = 800, c = document.createElement("canvas"); c.width = W; c.height = H; const g = c.getContext("2d")!, ink = "#160c2c"; g.fillStyle = ok ? "#1fd070" : "#f02848"; g.fillRect(0, 0, W, H); g.lineJoin = "round";
  const box = (x: number, y: number, w: number, h: number, col: string, r = 0) => { g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(r); g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.fillStyle = col; g.fill(); g.lineWidth = 18; g.strokeStyle = ink; g.stroke(); g.restore(); };
  const x1 = ok ? W + 40 : 500; box(-40, 450, x1 + 40, 100, "#ffffff"); box(-40, 550, x1 + 40, 300, "#3a2390");
  if (ok) { box(230, 120, 170, 250, "#ffffff"); box(480, 120, 170, 250, "#ffffff"); } else { box(585, 520, 150, 100, "#ffffff", 0.35); box(690, 670, 110, 90, "#ffffff", 0.8); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.generateMipmaps = true; return t;
};
export class MapSet {
  root = new THREE.Group(); private raft: RaftModel; private plates: Plates; private red: THREE.MeshBasicMaterial; private green: THREE.MeshBasicMaterial; private gl: Glows; private sea: Clouds;
  constructor() {
    const R = this.root; R.position.set(...MAP); const y = MP.y - 0.16, b = new Bat(), X = MP.edge;
    // the long rock: a green stretch, its end = the cliff
    blk(b, -8, X, -0.62, y - 0.02, -0.62, 0.62, ["#5a34c8", "#8a5af0"], 0.05); blk(b, -8, X - 0.3, -9, -0.5, -0.7, 0.72, ["#2a1a8a", "#6a42dc"], 0.12); blk(b, -8, X - 1.0, -9, -1.5, -0.8, 1.0, ["#22147a", "#5632c0"], 0.12); for (const s of [-1, 1]) blk(b, -8, X, y - 0.05, y + 0.035, s * 0.56, s * 0.64, "#ffd23c", 0.01); outline(b.build(R, true), 0.004);
    this.plates = new Plates(R, 9, 0.54, 0.27); this.plates.mesh.position.set(X - 0.01, y + 0.006, 0);
    // the gate on the left, the next one far on the right, on its own rock
    const g = new THREE.Group(), q = new Bat(); for (const s of [-1, 1]) { blk(q, -0.12, 0.12, 0, 1.55, s * 0.62, s * 0.98, ["#e8344e", "#ff6a5a"], 0.03); blk(q, -0.15, 0.15, 0, 0.18, s * 0.6, s * 1.0, "#ffd23c", 0.02); } blk(q, -0.15, 0.15, 1.5, 1.92, -1.04, 1.04, ["#ffb82e", "#ffe05a"], 0.04); outline(q.build(g, true), 0.004); g.position.set(MP.gate - 0.12, y - 0.02, -0.1); g.rotation.y = -0.5; R.add(g); void numTex;
    // one long low wall behind the track; on it the two square signs: the road that breaks off, the road with the pause in its middle
    { const w = new Bat(); blk(w, -7, X - 0.25, 0, 1.12, -1.16, -0.9, ["#8a62e0", "#a884f0"], 0.04); outline(w.build(R, true), 0.004); }
    const lamp = (x: number, ok: boolean) => { const w = new Bat(); blk(w, x - 0.5, x + 0.5, 1.1, 2.02, -1.14, -0.84, "#ffffff", 0.06, cleanMat(), 4); outline(w.build(R, true), 0.004); const m = new THREE.MeshBasicMaterial({ map: roadTex(ok), fog: false }), o = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 0.8), m); o.position.set(x, 1.56, -0.832); o.layers.set(NOINK); R.add(o); return m; };
    this.red = lamp(MP.end - MP.side, false); this.green = lamp(MP.mid - MP.side, true); this.gl = new Glows(R, [{ p: new THREE.Vector3(), s: 3 }, { p: new THREE.Vector3(), s: 3 }], 0.2, true);
    this.raft = new RaftModel(R); this.raft.g.scale.setScalar(MP.s);
    const bk: Bank[] = []; for (let i = 0; i < 16; i++) bk.push({ p: i < 6 ? [i * 2.1 - 6, 3.1 + 1.2 * hash2(i, 3), -9 - 3 * hash2(i, 4)] : i < 11 ? [(i - 8) * 1.5, -2.5 - 0.3 * hash2(i, 3), 1.6 + 0.3 * (i % 2)] : [(i - 13) * 3.4 + 1.5, -2.4 - 0.7 * hash2(i, 3), -4 - 4 * hash2(i, 4)], w: (i < 6 ? 2.6 : i < 11 ? 2.4 : 5) + 1.2 * hash2(i, 5), s: 200 + i }); this.sea = new Clouds(R, bk, true);
{ const w = new Bat(); blk(w, -8, X - 0.12, -0.24, 0.0, 0.66, 0.86, "#5fcf92", 0.02, cleanMat(), 4); outline(w.build(R, true), 0.004); }   // the calm green verge: one flat strip
  }
  update(f: number, LK: LookDef) {
    const m = mapAt(f), fog = LK.fog[0], fr: [number, number] = [LK.fog[1], LK.fog[2]]; this.raft.update(f); this.raft.g.position.set(m.x, MP.y, 0); this.raft.g.rotation.z = -m.tip; this.plates.look(LK.tr, fog, fr, 0, 0);
    const sun = keyDir({ sunAz: LK.sunAz, sunEl: 46 }); this.sea.look(LK.cl, fog, fr, sun); this.sea.scroll(0, 0, 52, 0.5); 
    const on = (m: THREE.MeshBasicMaterial, k: number) => m.color.setRGB(0.2 + 0.85 * k, 0.17 + 0.88 * k, 0.4 + 0.65 * k); on(this.red, m.red); on(this.green, m.green);
    this.gl.pos(0, new THREE.Vector3(MAP[0] + MP.end - MP.side, 1.56, -1.2)); this.gl.pos(1, new THREE.Vector3(MAP[0] + MP.mid - MP.side, 1.56, -1.2)); this.gl.col(0, new THREE.Color("#ff3a4a"), 0.4 * m.red); this.gl.col(1, new THREE.Color("#3af08a"), 0.32 * m.green); this.gl.commit(true);
  }
}
