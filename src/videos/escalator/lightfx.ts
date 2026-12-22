// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the lamps' glow + the warm pools they lay on the wall behind them (story lampAt: they bloom under the
// cloud), the window's bloom ON the wall plane, its coloured rosette lying on the floor, dust in the light, CONTACT SHADOWS under every shoe, the hedgehog, its case and the gym things.
import * as THREE from "three";
import { LookDef } from "./looks";
import { poseAt, footAt, hogAt, caseAt, lampAt, cloudAt, shotAt, casePos, M, hash2, cycSin, TEST, ESC_DEG } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { LAMPS, lampW, ROSE } from "./sets_hall";
import { roseLight } from "./sets_glass";
import { PORTS, BALLS } from "./sets_test";
import { NOINK } from "../bridge/ink";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
/** soft dust hanging in the hall's light [s, q, y, size] */
const DUST = Array.from({ length: 26 }, (_, i): [number, number, number, number] => [2.5 + 7 * hash2(i, 1), -7 + 9 * hash2(i, 2), 1.6 + 5.5 * hash2(i, 3), 0.07 + 0.09 * hash2(i, 4)]);
/** warm pools in front of the kiosks + lamps [s, q, radius] */
const FLOOR: [number, number, number][] = [[3.4, -4.2, 1.9], [2.6, -7.6, 1.7]];
export class LightFx {
  root = new THREE.Group(); private g: Glows; private dust: Glows; private sh: ShadePool[]; private wall: Pool[]; private warm: ShadePool[]; private bloom: Pool; private floor: Pool[]; private rose: THREE.Mesh; private gym: ShadePool[];
  constructor() {
    this.g = new Glows(this.root, [...LAMPS.map((q, i) => ({ p: V(lampW(i)), s: q[3] * 7.5, bias: 0 })), ...PORTS.map(([x, y]) => ({ p: V([TEST[0] + x, y, -3.2]), s: 2.6 }))], 0.3, true);
    this.dust = new Glows(this.root, DUST.map((q) => ({ p: V(M(q[0], q[1], q[2])), s: q[3] })), 0.3, true); this.sh = Array.from({ length: 6 }, () => new ShadePool(this.root)); this.floor = FLOOR.map(() => new Pool(this.root));
    const face = (p: Pool) => { p.mesh.rotation.set(0, -(ESC_DEG * Math.PI) / 180, 0); return p; }; this.wall = LAMPS.slice(0, 6).map(() => face(new Pool(this.root))); this.warm = this.wall.map(() => { const q = new ShadePool(this.root); q.mesh.rotation.set(0, -(ESC_DEG * Math.PI) / 180, 0); return q; }); this.bloom = face(new Pool(this.root));
    this.rose = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: roseLight(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.rose.rotation.set(-Math.PI / 2, 0, -(ESC_DEG * Math.PI) / 180); this.rose.layers.set(NOINK); this.rose.frustumCulled = false; this.rose.renderOrder = 4; this.rose.position.set(...M(-1.35, -0.25, 0.022)); this.rose.scale.set(3.3, 3.9, 1); this.root.add(this.rose);
    this.gym = BALLS.map(([x, z, r]) => { const s = new ShadePool(this.root); s.set(V([TEST[0] + x, 0.012, z + 0.05]), r * 1.05, r * 0.7, C("#1f6a6a"), 0.7); return s; });
  }
  update(_id: number, t: number, f: number, _cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const pl = shotAt(f).place, metro = pl === "metro", k = lampAt(f), u = (k - 0.25) / 0.75, g = this.g, n = LAMPS.length, cov = Math.max(0, 1 - Math.abs(cloudAt(f)) / 1.7);
    for (let i = 0; i < n; i++) g.col(i, C("#ff9c3a"), metro ? 0.08 + 0.34 * u : 0); PORTS.forEach((_, i) => g.col(n + i, C("#fff4c0"), pl === "test" ? 0.14 : 0)); g.commit(true);
    this.wall.forEach((p, i) => { const [, q, y, r] = LAMPS[i]; p.set(V(M(i < 3 ? 11.97 : LAMPS[i][0] + 0.2, q, y)), r * 5.4, 1, C("#ff8a34"), metro ? 0.1 + 0.62 * u : 0); p.mesh.scale.set(r * 10.8, r * 10.8, 1); const W = this.warm[i]; W.set(p.mesh.position, 1, 1, C("#ffb84a"), metro ? 0.95 * u : 0); W.mesh.scale.set(r * 11, r * 11, 1); });
    this.bloom.set(V(M(ROSE[0] - 0.03, ROSE[1], ROSE[2])), 1, 1, C(cov > 0.5 ? "#6a90ff" : "#ffc070"), metro ? 0.16 * (1 - cov) + 0.1 * cov : 0); this.bloom.mesh.scale.set(11, 11, 1);
    const rm = this.rose.material as THREE.MeshBasicMaterial, rk = metro ? 0.2 * (1 - cov) : 0; rm.color.setScalar(rk); this.rose.visible = rk > 0.01;
    if (metro) DUST.forEach((q, i) => { this.dust.pos(i, V(M(q[0] + 0.2 * cycSin(f, 0.25, hash2(i, 5)), q[1], q[2] + 0.12 * cycSin(f, 0.25, hash2(i, 6))))); this.dust.col(i, C(cov > 0.5 ? "#ffd8a0" : "#fff0c0"), 0.22 * (0.6 + 0.4 * cycSin(f, 0.5, hash2(i, 7)))); }); this.dust.commit(metro);
    this.floor.forEach((p, i) => p.set(V(M(FLOOR[i][0], FLOOR[i][1], 0.02)), FLOOR[i][2], FLOOR[i][2] * 0.8, C("#ffb050"), metro ? 0.22 + 0.3 * u : 0));
    this.gym.forEach((s) => { s.mesh.visible = pl === "test"; });
    // ---- contact shadows: a tight dark core per shoe (it widens + thins as the shoe lifts), the hedgehog, its case
    const col = C(metro ? (cov > 0.5 ? "#101a5c" : "#3c1c4a") : pl === "ride" ? "#4a1a5a" : "#17595c");
    (["bean", "pal"] as const).forEach((w, i) => { const o = poseAt(w, t); for (const sd of [-1, 1] as const) { const q = footAt(w, sd, f), S = this.sh[i * 2 + (sd > 0 ? 1 : 0)], up = Math.max(0, q.lift + o.hop - 0.02); S.mesh.rotation.z = metro ? -(ESC_DEG * Math.PI) / 180 : 0; const on = metro && q.w[1] > 0.05; S.set(V([q.w[0] + sd * 0.1, q.w[1] + 0.012, q.w[2] + (on ? 0 : 0.04)]), (on ? 0.17 : 0.2) + 0.25 * up, (on ? 0.12 : 0.13) + 0.15 * up, col, o.on ? 0.82 * Math.max(0, 1 - up / 0.35) : 0); } });
    const h = hogAt(f), c = caseAt(f); this.sh[4].set(V([h.p[0], h.p[1] + 0.012, h.p[2] + 0.03]), 0.23 + 0.05 * h.air, 0.13, col, metro ? 0.8 * (1 - 0.7 * h.air) : 0); this.sh[5].set(V([casePos(f)[0], c.p[1] + 0.012, casePos(f)[2] + 0.02]), 0.17, 0.1, col, metro ? 0.75 * (1 - 0.7 * c.air) : 0);
  }
}
