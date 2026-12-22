// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the sun's bloom (muffled by the cloud, 230-262), the snow house's warm glow, the window light in the brain,
// the hot sea's glow, the grumpy puff's glow, the aurora's soft pools on the snow, CONTACT SHADOWS under everything that stands or lands.
import * as THREE from "three";
import { LookDef } from "./looks";
import { SNOW, snowAt, shotAt, BEAT, ROOM, RIDGE, WINS, WALL_Z, MOUND_TOP, GRUMP_P, puffAt, pomLevel, auroraAt, k1, clamp01, cycSin, V3 } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { actAt } from "./cast_cu_act";
import { sunNow } from "./sets_sky";
import { houseAt } from "./sets_house";
import { GLINTS } from "./sets_mound";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h), RM = (x: number, y: number, z: number): V3 => [ROOM[0] + x, y, ROOM[2] + z];
export class LightFx {
  root = new THREE.Group(); private g: Glows; private let: ShadePool[]; private who: ShadePool[]; private wp: Pool[]; private tw: Glows;
  constructor() {
    this.g = new Glows(this.root, [{ p: V([0, 0, 0]), s: 80 }, { p: V([0, 0, 0]), s: 2.4 }, { p: V(RM(WINS[0][0], WINS[0][1], WALL_Z + 0.2)), s: 4.4 }, { p: V(RM(0, 0.9, -1.4)), s: 5 }, { p: V(GRUMP_P), s: 1.2 }], 0.5, true);
    this.let = SNOW.map(() => new ShadePool(this.root)); this.who = [0, 1, 2].map(() => new ShadePool(this.root)); this.wp = [0, 1, 2].map(() => new Pool(this.root)); this.tw = new Glows(this.root, GLINTS.map(([x, y, z, s]) => ({ p: V([x, y, z]), s, bias: 0.02 })), 0.2, true);
  }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const pl = shotAt(f).place, ice = pl === "ice", ridge = pl === "ridge", room = pl === "room", S = sunNow(f, cam.position), g = this.g, muff = f >= 230 && f < 269 ? k1(f, [[230, 0.12], [240, 0.2], [BEAT.cloud1, 1]]) : 1;
    g.pos(0, S.p, S.r * 9); g.col(0, C("#ffb07a"), ice ? 0.4 * muff : 0); const hs = houseAt(f); if (hs) g.pos(1, hs.p.clone().add(cam.position.clone().sub(hs.p).setY(0).normalize().multiplyScalar(2.2)).setY(hs.p.y + 0.25), 3.4); g.col(1, C("#ffa040"), hs && !room ? (ridge ? 0.6 : 0.36) : 0); g.col(2, C("#ffc4d8"), room ? 0.1 : 0);
    g.col(3, C("#ff4a90"), room ? 0.3 * clamp01((pomLevel(f) - 0.3) / 0.8) : 0); const q = puffAt(f); g.pos(4, V(q.k > 0 ? q.p : GRUMP_P), 1.1); g.col(4, C("#ff3a3a"), room ? (q.k > 0 ? 0.3 : 0) : 0); g.commit(true);
    // the snow's round twinkles (low on the front of the mound)
    const tc = C(ridge ? "#a8f0ff" : "#ffffff"); this.tw.mesh.position.set(0, 0, 0); GLINTS.forEach(([x, y, z, s, ph], i) => { const u = Math.max(0, cycSin(f, [0.5, 0.7, 0.9, 1.1][i % 4], ph)); this.tw.pos(i, V([(ridge ? RIDGE[0] : 0) + x, y, z]), s * (0.5 + 0.6 * u)); this.tw.col(i, tc, room ? 0 : 1.5 * u * u * u); }); this.tw.commit(!room);
    const au = auroraAt(f); this.wp.forEach((p, i) => (room ? p.set(V(RM([-0.8, 0.8, 0][i], 0.012, [0.2, 0.3, 0.8][i])), 0.8, 0.5, C("#ffc890"), 0.16) : p.set(V([RIDGE[0] + [-1.9, 1.9, 0][i], 0.03, [-2.4, -2.6, -3.4][i]]), 1.8, 1.0, C(["#30e8a0", "#c050f0", "#30d0c0"][i]), ridge ? 0.3 * au : 0)));
    const shC = C(room ? "#5a1c4a" : ridge ? "#2a3490" : "#7a6ac0");
    SNOW.forEach((s, i) => { const o = snowAt(s, f), up = Math.abs(o.p[1] - s.p[1]) / s.h; this.let[i].set(V([s.p[0], s.p[1] + 0.02, s.p[2] + 0.12]), (s.row ? 0.42 : 0.5) * s.h, 0.12 * s.h, shC, o.on ? 0.6 * Math.max(0, 1 - up) : 0); });
    // (outdoors BEAN + PAL stand behind the mound: their soft shadow is painted into its back edge, sets_mound)
    (["bean", "pal", "chick"] as const).forEach((n, i) => { const o = actAt(n, t), gi = room && n === "chick", k = o.on && !gi && (room || n === "chick") ? Math.max(0, 1 - o.hop / 0.7) : 0, wet = room && pomLevel(f) > 0.05 && f < BEAT.landBack ? 0 : 1; this.who[i].set(V([o.p[0] + 0.02, (n === "chick" ? MOUND_TOP : o.p[1]) + 0.012, o.p[2] + 0.03]), n === "chick" ? 0.27 : 0.4, n === "chick" ? 0.13 : 0.23, shC, 0.62 * k * wet); });
  }
}
