// OWNER: agent a (sets + looks). ONE WORLD: the painted ground, the forest (instanced round trees, bushes, the far red sea), the glade (stump, ponds, flower bed), DEEP's landmarks, the sky, the
// drifting leaves.
import * as THREE from "three";
import { getInputProps } from "remotion";
import { V3, segAt, airAt, poseAt, FPS, BEAT } from "./story";
import { Crowd, landMat } from "./sets_lokit";
import { leafMat, barkMat, crownAt, boughAt, bushAt, fernGeo, trunkAt } from "./sets_leafy";
import { TREES, BUSHES, FAR, FERNS, BOUGHS, COLOSSI, PILES_UP, visAt } from "./sets_layout";
import { groundMesh, groundAir } from "./sets_ground";
import { NOINK } from "../bridge/ink";
import { Glade } from "./sets_glade";
import { Sky } from "./sets_sky";
import { Leaves } from "./sets_leaves";
import { Shrubs } from "./sets_shrub";
const V3S = [0, 1, 2];
export class Sets {
  root = new THREE.Group(); private glade = new Glade(); private sky: Sky; private leaves: Leaves; private shrubs: Shrubs; private near: Crowd[]; private mid: Crowd[]; private tr: Crowd[]; private bu: Crowd[]; private fe: Crowd; private bo: Crowd; private far: Crowd; private col: Crowd[];
  constructor() {
    const R = this.root, L = leafMat(), K = barkMat(); R.add(groundMesh(), this.glade.root);
    this.near = V3S.map((v) => new Crowd(R, crownAt(v, 2), L, TREES, true)); this.mid = V3S.map((v) => new Crowd(R, crownAt(v, 1), L, TREES, true)); this.tr = [1, 0].map((d) => new Crowd(R, trunkAt(d), K, TREES, true, -1, false)); this.bu = [0, 1].map((v) => new Crowd(R, bushAt(v), L, BUSHES, true)); this.fe = new Crowd(R, fernGeo(), landMat(), FERNS, false, NOINK); this.bo = new Crowd(R, boughAt(), L, BOUGHS, false); this.far = new Crowd(R, crownAt(0, 0), L, FAR, false); this.col = [new Crowd(R, crownAt(0, 2), L, PILES_UP, true), new Crowd(R, trunkAt(1), K, COLOSSI, true, -1, false)]; this.sky = new Sky(R); this.leaves = new Leaves(R); this.shrubs = new Shrubs(R);
  }
  update(_id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    // DEBUG framing (stills only): PROPS='{"dbg":{"300":[px,py,pz,lx,ly,lz,fov]}}' (world). Cards follow the STORY camera.
    const dp = (getInputProps() as { dbg?: Record<string, number[]> }).dbg, d = dp ? dp[String(Math.round(f))] : undefined; if (d && d.length >= 7) { cam.position.set(d[0], d[1], d[2]); cam.lookAt(d[3], d[4], d[5]); cam.fov = d[6]; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); }
    const a = segAt(f).a, key = String(a), v = visAt(f); this.near.forEach((c, k) => c.mask(key, (i) => i % 3 === k && v.near.has(i), v.tint)); this.mid.forEach((c, k) => c.mask(key, (i) => i % 3 === k && v.trees.has(i) && !v.near.has(i), v.tint)); this.tr.forEach((c, k) => c.mask(key, (i) => v.trees.has(i) && v.near.has(i) === (k === 0)));
    this.bu.forEach((c, k) => c.mask(key, (i) => i % 2 === k && v.bushes.has(i))); this.fe.mask(key, (i) => v.ferns.has(i)); this.bo.mask(key, (i) => BOUGHS[i].seg === a); groundAir(f); for (const c of this.col) c.mask(key, () => a === 327);
    this.far.m.visible = airAt(f) > 0 || (f >= 362 && f < 381) || (f >= 431 && f < 457) || (f >= BEAT.noSun && f < BEAT.noMark);
    this.glade.update(f); this.shrubs.update(f); this.sky.update(f, cam); const o = (["bean", "pal", "owl"] as const).map((w) => poseAt(w, t)).find((q) => q.on); this.leaves.update(f, (o ? o.p : [0, 0, 0]) as V3); void FPS;
  }
}
