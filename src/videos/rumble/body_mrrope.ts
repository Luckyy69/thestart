// OWNER: agent b (interior / props). THE FIBRE ROPES of THE MUSCLE HALL (shot 2): ROPE_COLS braided pink-red ropes from a knotted front end
// (just past the front worker's hands) to the far tendon wall (ARM_FAR_Z). TAUT and dead straight until the twitching; from 482 each rope is
// YANKED by its team (twitchK, its own seeded offset = OUT OF STEP): the whole rope slides +z with the hands (0.06 * yank, exactly
// ropeGrip), sags a touch between the grips while slack and SNAPS straight with a little decaying twang on every yank. CPU-deformed (the ink
// pass re-renders real positions); the hero ropes (|col| <= 3) are finer tubes, the rest cheaper.
import * as THREE from "three";
import { ARM, ROPE_Y, ROPE_R, ROPE_DX, ROPE_HALF, ROPE_Z0, ARM_FAR_Z, TEAM_N, TEAM_DZ, ROPE_P, twitchK, hash2 } from "./story";
import { tmat, Batch, sph, cylZ } from "./body_mat";
import { braidTex } from "./body_mrtex";
import { MR_PAL } from "./story";

const PITCH = 0.3;                     // one braid repeat along the rope (m)
const FRONT = ROPE_Z0 + 0.2;            // (QA fix A1) the whipped front end tucked just past the front worker's fists (hidden behind his card)
const BACK = ARM_FAR_Z + 0.05;
/** the grips in rope-local z (k = 0 .. TEAM_N - 1), before the slide */
const gripZ = (k: number) => ROPE_Z0 + 0.16 - k * TEAM_DZ;
/** sag / twang shape at local z: 0 at every grip, sin bump between grips; the free spans (front end, behind the last team) ride a gentler arc */
const spanShape = (z: number) => {
  if (z > gripZ(0)) return 0;                                                              // the free front end stays straight
  const k = (gripZ(0) - z) / TEAM_DZ;
  if (k < TEAM_N - 1) return Math.sin(Math.PI * (k - Math.floor(k))) * (0.85 + 0.3 * hash2(Math.floor(k), 3));
  const u = (z - BACK) / (gripZ(TEAM_N - 1) - BACK);
  return Math.sin(Math.PI * Math.max(0, Math.min(1, u))) * 2.2;
};
/** the rope's local phase in its yank cycle (same seeded offset as story twitchK) */
const phaseOf = (col: number, f: number) => { const off = Math.floor(hash2(col, 7) * ROPE_P); return (((f - off) % ROPE_P) + ROPE_P) % ROPE_P; };
/** vertical offset amplitude (m) of a rope at frame f: slack sag (eases out on the yank) + a snap twang after it */
export const ropeWave = (col: number, f: number) => {
  if (f < 480 || f >= 548) return 0;
  const on = Math.max(0, Math.min(1, (f - 482) / 8)), y = twitchK(col, 0, f), u = phaseOf(col, f);
  // (QA fix B5) twice the slack + snap: the twitch must read at phone size
  const sag = -0.034 * on * (1 - y);
  const tw = u >= 2 ? 0.028 * on * Math.sin((u - 2) * 2.3) * Math.exp(-(u - 2) / 2.6) : 0;
  return sag + tw;
};

type RopeM = { mesh: THREE.Mesh; base: Float32Array; shape: Float32Array; col: number };
export class Ropes {
  group = new THREE.Group();
  private ropes: RopeM[] = [];
  constructor() {
    const tex = braidTex(); tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    const mat = tmat(tex, "gloss", 0.12);
    for (let col = -ROPE_HALF; col <= ROPE_HALF; col++) {
      const hero = Math.abs(col) <= 3;
      const g = this.tube(hero);
      const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      m.position.set(ARM[0] + col * ROPE_DX, ARM[1] + ROPE_Y, ARM[2]);
      this.group.add(m);
      const P = g.getAttribute("position") as THREE.BufferAttribute, n = P.count, base = new Float32Array(n), shape = new Float32Array(n);
      for (let i = 0; i < n; i++) { base[i] = P.getY(i); shape[i] = spanShape(P.getZ(i)); }
      this.ropes.push({ mesh: m, base, shape, col });
    }
    // the whipped front ends: a cream tendon-cord whipping band + a rounded end cap (slides with the rope)
    for (const R of this.ropes) {
      const B = new Batch(0.14);
      B.add(cylZ(ROPE_R * 1.12, 0.045, 0, 0, FRONT - 0.04, 20), MR_PAL.tendon, "paint");
      B.add(sph(ROPE_R * 0.98, 0, 0, FRONT, 1, 1, 0.55, 16), MR_PAL.fibreDk, "gloss");
      B.build(R.mesh);
    }
  }
  /** a tube along -z (local), radius ROPE_R, uv: u around, v along (PITCH) */
  private tube(hero: boolean) {
    const seg = hero ? 18 : 10, zs: number[] = [];
    if (hero) { for (let z = FRONT; z > -3.2; z -= 0.025) zs.push(z); for (let z = -3.2; z > BACK; z -= 0.09) zs.push(z); }
    else { for (let z = FRONT; z > -1.5; z -= 0.03) zs.push(z); for (let z = -1.5; z > BACK; z -= 0.12) zs.push(z); }
    zs.push(BACK);
    const pos: number[] = [], uv: number[] = [], nor: number[] = [], idx: number[] = [];
    for (let i = 0; i < zs.length; i++) {
      const z = zs[i], v = (FRONT - z) / PITCH;
      for (let j = 0; j <= seg; j++) {
        const th = (j / seg) * Math.PI * 2;
        // a smooth round tube (the braid is painted: a geometric relief would get every ridge inked)
        const r = ROPE_R, c = Math.cos(th), s = Math.sin(th);
        pos.push(c * r, s * r, z); nor.push(c, s, 0); uv.push(j / seg, v);
      }
    }
    const W = seg + 1;
    for (let i = 0; i < zs.length - 1; i++) for (let j = 0; j < seg; j++) {
      const a = i * W + j, b = a + 1, c2 = a + W, d = c2 + 1;
      idx.push(a, b, c2, b, d, c2);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
    return g;
  }
  private last = new Map<number, number>();
  update(f: number) {
    for (const R of this.ropes) {
      const yank = twitchK(R.col, 0, f), A = ropeWave(R.col, f);
      R.mesh.position.z = ARM[2] + 0.06 * yank;                 // the whole rope slides with its team's hands (== ropeGrip)
      const prev = this.last.get(R.col) ?? 0;
      if (A === prev) continue;
      this.last.set(R.col, A);
      const P = R.mesh.geometry.getAttribute("position") as THREE.BufferAttribute, arr = P.array as Float32Array;
      for (let i = 0; i < P.count; i++) arr[i * 3 + 1] = R.base[i] + A * R.shape[i];
      P.needsUpdate = true;
    }
  }
}
