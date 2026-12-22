// OWNER: agent a (light). Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the gates' + the carpets' glow, contact shadows under everybody, THE SPOTLIGHT EYES' two round pools (beamAt), the
// turtle's round spot in slow motion (slowAt), the screen's glow.
import * as THREE from "three";
import { LookDef } from "./looks";
import { ALL, LANE_X, LANE_COL, GATE, SCREEN_C, SCREEN_R, FPS, Lane, SIZE, Folk, shotAt, hookSide, gateAt, laneAt, beamAt, slowAt, poseAt, placeOf, T_CASE } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private g: Glows; private sh: ShadePool[]; private pl: Pool[];
  constructor() { this.g = new Glows(this.root, Array.from({ length: 5 }, () => ({ p: V(0, 0, 0), s: 1, bias: -0.3 })), 0.3, true); this.sh = ALL.map(() => new ShadePool(this.root)); this.pl = Array.from({ length: 5 }, () => new Pool(this.root)); }
  update(_id: number, _t: number, f: number, _cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const hall = shotAt(f).place === "hall", g = this.g; ([0, 1, 2] as Lane[]).forEach((l) => { const q = gateAt(l, f); g.pos(l, V(LANE_X[l], GATE.faceY, GATE.z - 0.4), 2.3); g.col(l, C(LANE_COL[l]), hall && !hookSide(f) ? 0.4 * q.lit : 0); });
    g.pos(3, V(SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] - 0.6), SCREEN_R * 3.6); g.col(3, C("#8a7aff"), hall ? 0 : 0.35); const tq = placeOf("turtle", f), sl = slowAt(f); g.pos(4, tq ? V(tq[0], tq[1] + 0.3, tq[2] - 0.3) : V(0, 0, 0), 2.6); g.col(4, C("#ffcf80"), tq ? 0.42 * sl : 0); g.commit(true);   // (slow motion: a warm halo behind the turtle)
    const night = C("#1a0c48"); ALL.forEach((w, i) => { const o = poseAt(w, f / FPS), t = w === "turtle", y = o.on ? (t ? o.p[1] - T_CASE[1] : o.p[1]) : 0; this.sh[i].set(V(o.p[0], y + 0.05, o.p[2] + 0.02), t ? 0.56 : 0.36 * (SIZE[w as Folk] ?? 0.95), t ? 0.42 : 0.24, night, o.on ? 0.62 * (1 - 1.3 * Math.min(0.5, o.hop)) : 0); });
    ([0, 1, 2] as Lane[]).forEach((l) => this.pl[l].set(V(LANE_X[l], 0.05, -5.4), 0.6, 4.4, C(LANE_COL[l]), hall ? 0.2 * laneAt(l, f).go : 0));
    const b = beamAt(f), s = slowAt(f), tp = placeOf("turtle", f); this.pl[3].set(V(0.9 * b.x, 0.055, -6.9), 0.95, 1.15, C("#fff2b0"), 1.15 * b.k); this.pl[4].set(tp ? V(tp[0], 0.055, tp[2]) : V(0, 0, 0), 1.35, 1.15, C("#ffc86a"), tp ? 0.8 * s : 0);
  }
}
