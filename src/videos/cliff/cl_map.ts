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
export class MapSet {
  root = new THREE.Group(); private raft: RaftModel; private plates: Plates; private red: THREE.MeshBasicMaterial; private green: THREE.MeshBasicMaterial; private gl: Glows; private sea: Clouds; private mead: Clouds;
  constructor() {
    const R = this.root; R.position.set(...MAP); const y = MP.y - 0.16, b = new Bat(), X = MP.edge;
    // the long rock: a green stretch, its end = the cliff
    blk(b, -6, X, -0.62, y - 0.02, -0.62, 0.62, ["#5a34c8", "#8a5af0"], 0.05); blk(b, -6, X - 0.3, -9, -0.5, -0.7, 0.72, ["#2a1a8a", "#6a42dc"], 0.12); blk(b, -6, X - 1.0, -9, -1.5, -0.8, 1.0, ["#22147a", "#5632c0"], 0.12); for (const s of [-1, 1]) blk(b, -6, X, y - 0.05, y + 0.035, s * 0.56, s * 0.64, "#ffd23c", 0.01); outline(b.build(R, true), 0.004);
    this.plates = new Plates(R, 7, 0.54, 0.27); this.plates.mesh.position.set(X - 0.01, y + 0.006, 0);
    // the gate on the left, the next one far on the right, on its own rock
    const g = new THREE.Group(), q = new Bat(); for (const s of [-1, 1]) { blk(q, -0.12, 0.12, 0, 1.55, s * 0.62, s * 0.98, ["#e8344e", "#ff6a5a"], 0.03); blk(q, -0.15, 0.15, 0, 0.18, s * 0.6, s * 1.0, "#ffd23c", 0.02); } blk(q, -0.15, 0.15, 1.5, 1.92, -1.04, 1.04, ["#ffb82e", "#ffe05a"], 0.04); outline(q.build(g, true), 0.004); g.position.set(MP.gate - 0.12, y - 0.02, -0.1); g.rotation.y = -0.5; R.add(g); void numTex;
    // the two square lights on broad boards behind the track
    const lamp = (x: number, c: string) => { const w = new Bat(); blk(w, x - 0.4, x + 0.4, 0.0, 1.4, -1.12, -0.86, ["#2a1a7a", "#4a34c0"], 0.03); blk(w, x - 0.5, x + 0.5, 1.24, 2.24, -1.14, -0.84, "#ffffff", 0.06, cleanMat(), 4); blk(w, x - 0.42, x + 0.42, 1.32, 2.16, -0.9, -0.825, "#1c1248", 0.04, cleanMat(), 4); outline(w.build(R, true), 0.004); const m = new THREE.MeshBasicMaterial({ color: c, fog: false }), o = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), m); o.position.set(x, 1.74, -0.82); o.layers.set(NOINK); R.add(o); return m; };
    this.red = lamp(X - 0.36, "#ff2a4a"); this.green = lamp(MP.mid - 0.02, "#2ae07a"); this.gl = new Glows(R, [{ p: new THREE.Vector3(), s: 3.4 }, { p: new THREE.Vector3(), s: 3.4 }], 0.2, true);
    this.raft = new RaftModel(R); this.raft.g.scale.setScalar(MP.s);
    const bk: Bank[] = []; for (let i = 0; i < 16; i++) bk.push({ p: i < 6 ? [i * 2.1 - 6, 3.1 + 1.2 * hash2(i, 3), -9 - 3 * hash2(i, 4)] : i < 11 ? [(i - 8) * 1.5, -2.5 - 0.3 * hash2(i, 3), 1.6 + 0.3 * (i % 2)] : [(i - 13) * 3.4 + 1.5, -2.4 - 0.7 * hash2(i, 3), -4 - 4 * hash2(i, 4)], w: (i < 6 ? 2.6 : i < 11 ? 2.4 : 5) + 1.2 * hash2(i, 5), s: 200 + i }); this.sea = new Clouds(R, bk);
    this.mead = new Clouds(R, Array.from({ length: 7 }, (_, i): Bank => ({ p: [-1.02 + i * 0.27, -0.1 - 0.05 * hash2(i, 6), 0.78 + 0.16 * (i % 2)], w: 0.85 + 0.25 * hash2(i, 7), s: 240 + i })));
  }
  update(f: number, LK: LookDef) {
    const m = mapAt(f), fog = LK.fog[0], fr: [number, number] = [LK.fog[1], LK.fog[2]]; this.raft.update(f); this.raft.g.position.set(m.x, MP.y, 0); this.raft.g.rotation.z = -m.tip; this.plates.look(LK.tr, fog, fr, 0, 0);
    const sun = keyDir({ sunAz: LK.sunAz, sunEl: 46 }); this.sea.look(LK.cl, fog, fr, sun); this.sea.scroll(0, 0, 52, 0.5); this.mead.look(["#b4f2b0", "#84e2a4", "#4cc096"], fog, fr, sun); this.mead.scroll(0, 0, 400, 0.5);
    this.red.color.set("#4a2a78").lerp(new THREE.Color("#ff2a4a"), Math.min(1, m.red)).multiplyScalar(1 + 0.25 * m.red); this.green.color.set("#4a2a78").lerp(new THREE.Color("#22e078"), Math.min(1, m.green)).multiplyScalar(1 + 0.2 * m.green);
    this.gl.pos(0, new THREE.Vector3(MAP[0] + MP.edge - 0.36, 1.74, -0.6)); this.gl.pos(1, new THREE.Vector3(MAP[0] + MP.mid, 1.74, -0.6)); this.gl.col(0, new THREE.Color("#ff3a4a"), 0.4 * m.red); this.gl.col(1, new THREE.Color("#3af08a"), 0.32 * m.green); this.gl.commit(true);
  }
}
