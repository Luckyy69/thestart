// OWNER: agent a. Light you can SEE (NOINK, soft, round: no shafts, no veil over a face): the sun's bloom, soft light pools on the moss, round MIST banks between the trees under the clouds,
// CONTACT SHADOWS under everybody.
import * as THREE from "three";
import { LookDef } from "./looks";
import { poseAt, sunDeg, cloudDeg, mistAt, airAt, segAt, camAt, V3, hash2, cycSin, TOTAL, terrAt, BEAT, k1, PONDS, smileAt } from "./story";
import { Glows, Pool, ShadePool } from "./lightfx_kit";
import { sunNow } from "./sets_sky";
const V = (p: readonly number[]) => new THREE.Vector3(p[0], p[1], p[2]), C = (h: string) => new THREE.Color(h);
export class LightFx {
  root = new THREE.Group(); private g: Glows; private mist: Glows; private tw: { g: Glows; pos: THREE.Vector3[] }; private who: ShadePool[]; private pools: Pool[];
  constructor() { this.g = new Glows(this.root, [{ p: V([0, 0, 0]), s: 1 }], 0.3, true); this.mist = new Glows(this.root, Array.from({ length: 22 }, () => ({ p: V([0, 0, 0]), s: 1 })), 0.6, true); { const pos = Array.from({ length: 16 }, (_, i) => { const [x, z, r] = PONDS[i % 2], a = 6.283 * hash2(i, 6), q = r * 0.75 * Math.sqrt(hash2(i, 7)), X = x + q * Math.cos(a), Z = z + q * Math.sin(a); return V([X, terrAt(X, Z) + 0.12, Z]); }); this.tw = { g: new Glows(this.root, pos.map((p) => ({ p, s: 0.4 })), 0.3, true), pos }; } this.who = [0, 1, 2].map(() => new ShadePool(this.root)); this.pools = [0, 1, 2].map(() => new Pool(this.root)); }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera, _s: THREE.Vector3, _l: LookDef) {
    const S = sunNow(f, cam.position), cd = cloudDeg(f), cover = cd.k ? Math.max(0, 1 - Math.abs(cd.az - sunDeg(f)[0]) / 16) : 0, k = mistAt(f), air = airAt(f);
    this.g.pos(0, S.p, S.r * 9); this.g.col(0, C("#ffb45a"), ((f >= BEAT.lift && f < 268) || (f >= 362 && f < 457) ? 0.5 : 0) * (1 - 0.9 * cover)); this.g.commit(f < 457);
    const seg = segAt(f), c = camAt(0, seg.a < 0 ? TOTAL + seg.a : seg.a), h = (["bean", "pal", "owl"] as const).map((w) => poseAt(w, t)).find((o) => o.on)?.p ?? ([0, 0, 0] as V3), dx = h[0] - c.pos[0], dz = h[2] - c.pos[2], L = Math.hypot(dx, dz) || 1, bx = dx / L, bz = dz / L;
    // round mist banks between the trunk layers: thick + violet under the cloud, a thin warm haze in the gold
    const gold = 1 - k, mc = C("#9a90ff").lerp(C("#ffa868"), gold); for (let i = 0; i < 22; i++) { const b = 3.4 + 17 * Math.pow(hash2(i, 1), 1.2), x = (hash2(i, 2) * 2 - 1) * 0.42 * (L + b) + 0.6 * cycSin(f, 0.12, hash2(i, 3)), z: V3 = [h[0] + bx * b - bz * x, 0, h[2] + bz * b + bx * x]; this.mist.pos(i, V([z[0], terrAt(z[0], z[2]) + 0.5 + 1.1 * hash2(i, 4), z[2]]), 3.2 + 0.2 * b + 2.6 * hash2(i, 5)); this.mist.col(i, mc, (0.21 * k + 0.05 * gold) * (1 - air)); } this.mist.commit(air < 0.9);
    // sparkles on the two eyes: round twinkles, brighter when the smiley laughs
    const sm = smileAt(f); this.tw.pos.forEach((q, i) => { const s = Math.pow(0.5 + 0.5 * cycSin(f, 0.5 + 0.25 * (i % 3), hash2(i, 8)), 4) * (i % 2 ? 1 - sm.wink : 1); this.tw.g.pos(i, q, 0.35 + 0.5 * sm.eyes); this.tw.g.col(i, C("#d8f8ff"), s * (0.5 + 0.9 * sm.eyes) * (1 - 0.5 * k)); }); this.tw.g.commit(f < 268 || f >= 647);
    this.pools.forEach((p, i) => { const x = h[0] + (i - 1) * 1.5 + 0.3, z = h[2] + 0.5 - 0.7 * (i % 2); p.set(V([x, terrAt(x, z) + 0.03, z]), 0.75, 0.5, C("#ffc060"), 0.22 * (1 - k) * (1 - air)); });
    const sc = C(k > 0.5 ? "#221f60" : "#2e2454"); (["bean", "pal", "owl"] as const).forEach((n, i) => { const o = poseAt(n, t), q = o.on && !(n === "bean" && f >= 135 && f < 150) ? Math.max(0, 1 - o.hop / 0.9) * (1 - air) : 0; this.who[i].set(V([o.p[0] + 0.02, o.p[1] + 0.02, o.p[2] + 0.03]), n === "owl" ? 0.4 : 0.38, n === "owl" ? 0.24 : 0.24, sc, 0.66 * q); }); void k1;
  }
}
