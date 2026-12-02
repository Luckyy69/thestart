// OWNER: agent b (interior). THE JUNGLE props (shots 6-8, local to JUNGLE; ONE timeline: everything is a function of the
// GLOBAL t, so the seamless boundaries 695 / 784 never change a thing):
//   THE 4 HERO PEPPERS (PEPPER_AT(i) = the pod's centre): the biggest, glossiest red pods (story CHILI_PAL), each hanging on its
//     own green stem from a little woody twig off the perch branch; a gentle breeze sway; the beak's tug (birdAt.pluck(i)), then
//     the pod is GONE from PICKS[i] (cast draws it in the beak from that frame, at the same spot) and the empty stem bounces.
//   THE SIGN (SIGN_AT = the stake base = the pivot; the board centre SIGN_Y up, SIGN_W x SIGN_H, facing +z): a rustic plank board
//     on a stake, "NO / MAMMALS / ALLOWED" in three BIG hand-painted lines + a round enamel plate nailed on top of the stake
//     (a fat red NO ring + slash over a dark BEAN + mouse silhouette, SIGN_ICON_D across); hidden under the ground until
//     motherAt.hoist, it SHOOTS up out of the bush front (hoist overshoots to 1.12, a damped wobble after 856), then TIPS toward
//     screen-left onto BEAN on motherAt.tip (rotation about the stake base: SIGN_TIP * tip, a judder at the BONK 940).
//   THE SPROUTS (SPROUT_AT(i) on the valley slopes): chunky little chili plants (a stem, big glossy leaves, fat red pods, two
//     white star flowers, ~1.6 m tall so they read from C7valley) that POP up on seedsAt.sprout(i) (a squash-and-stretch spring
//     from 744 + 6 i) with a leaf flutter, then sway in the breeze.
import * as THREE from "three";
import { JUNGLE, V3, PERCH_L, PEPPER_L, PICKS, SIGN_L, SIGN_Y, SIGN_W, SIGN_H, SIGN_TIP, SPROUT_N, SPROUT_L, CHILI_PAL, birdAt, motherAt, FPS } from "./story";
import { Batch, tmat, sweep, sph, rod3 } from "./body_mat";
import { rbox, TAU, spr, wig, hash } from "./body_kit";
import { signBoardTex, signIconTex } from "./props_art";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const T = (f: number) => f / FPS;

// ---------------- a chili pod (local: the calyx top at the origin, the pod hanging along -y, bending toward +x) ----------------
/** pod + calyx + sepals (+ an optional stem up to `stemTo`) as tinted parts for a Batch */
export const addChili = (B: Batch, L: number, R: number, bend: number, o: { stemTo?: THREE.Vector3; red?: string; x?: number; y?: number; z?: number; rotZ?: number } = {}) => {
  const ox = o.x ?? 0, oy = o.y ?? 0, oz = o.z ?? 0, rz = o.rotZ ?? 0;
  const place = (g: THREE.BufferGeometry) => { if (rz) g.rotateZ(rz); g.translate(ox, oy, oz); return g; };
  const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, -R * 0.35, 0), new THREE.Vector3(-bend * 0.25, -L * 0.6, 0), new THREE.Vector3(bend, -L, 0.0));
  const prof: [number, number][] = []; for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; prof.push([Math.cos(a), Math.sin(a)]); }
  const pod = sweep(curve, 22, prof, true, (u) => Math.max(0.0015, R * Math.pow(Math.max(0, 1 - Math.pow(u, 1.7)), 0.55) * (u < 0.08 ? 0.85 + 2 * u : 1)));
  B.add(place(pod), o.red ?? CHILI_PAL.red, "gloss");
  B.add(place(sph(R * 1.05, 0, -R * 0.12, 0, 1, 0.55, 1, 14)), CHILI_PAL.stem, "gloss");
  for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU + 0.3; B.add(place(sph(R * 0.55, Math.cos(a) * R * 0.85, -R * 0.38, Math.sin(a) * R * 0.85, 1.1, 0.35, 0.7, 8).rotateY(-a)), CHILI_PAL.stemDk, "gloss"); }
  if (o.stemTo) {
    const s = o.stemTo, c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, 0, 0), new THREE.Vector3(s.x * 0.2, s.y * 0.75, s.z * 0.5), s);
    B.add(place(new THREE.TubeGeometry(c, 10, R * 0.22, 8, false)), CHILI_PAL.stem, "gloss");
  }
};

// ===================================================================== THE 4 HERO PEPPERS
const POD_L = 0.14, POD_R = 0.032;
export class HeroPeppers {
  root = new THREE.Group();
  private p: { g: THREE.Group; pod: THREE.Group; base: V3 }[] = [];
  constructor() {
    const B = new Batch(0.3), J = (x: number, y: number, z: number) => at(JUNGLE, x, y, z);
    const twY = PERCH_L[1] - 0.04, twZ = PEPPER_L(0)[2] - 0.02;
    // the twig: off the perch branch, forward + along x over the peppers, a couple of glossy leaves on it
    const x0 = PEPPER_L(0)[0] - 0.08, x1 = PEPPER_L(3)[0] + 0.08;
    B.add(rod3(J(x0, twY, twZ), J(x1, twY - 0.01, twZ), 0.011, 8, 0.008), "#6a4a2a", "matte");
    for (const x of [x0 + 0.04, x1 - 0.06]) B.add(rod3(J(x, twY, twZ), J(x, PERCH_L[1] - 0.03, PERCH_L[2]), 0.012, 8), "#6a4a2a", "matte");
    for (const [x, a] of [[x0 - 0.02, 0.5], [x1 + 0.03, -0.5], [(x0 + x1) / 2, 0.2]] as [number, number][]) B.add(sph(0.075, 0, 0, 0, 1, 0.16, 0.42, 14).rotateZ(a).rotateX(-0.3).translate(...J(x, twY + 0.02, twZ - 0.01)), "#1f5a2e", "gloss");
    B.build(this.root);
    for (let i = 0; i < 4; i++) {
      const c = PEPPER_L(i), top = J(c[0], c[1] + POD_L * 0.48, c[2]);
      const g = new THREE.Group(); g.position.set(top[0], twY + JUNGLE[1], top[2]); this.root.add(g);   // pivot: the twig
      const dy = top[1] - (twY + JUNGLE[1]);
      const Bs = new Batch(0.3); Bs.add(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(0, dy, 0), new THREE.Vector3(0.012 * (i % 2 ? 1 : -1), dy * 0.4, 0.005), new THREE.Vector3(0, 0, 0)), 8, 0.0065, 6, false), CHILI_PAL.stem, "gloss"); Bs.build(g);
      const pod = new THREE.Group(), Bp = new Batch(0.34);
      addChili(Bp, POD_L, POD_R, (i % 2 ? 1 : -1) * 0.025, { red: i === 2 ? "#f02a1c" : CHILI_PAL.red });
      Bp.add(sph(POD_R * 0.4, -POD_R * 0.45, -POD_L * 0.3, POD_R * 0.75, 0.6, 1.8, 0.5, 8), CHILI_PAL.hi, "gloss");   // the glossy highlight streak
      Bp.build(pod); pod.position.y = dy; g.add(pod);
      this.p.push({ g, pod, base: top });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number) {
    const f = t * FPS, Bd = birdAt(id, t);
    this.p.forEach((p, i) => {
      const gone = f >= PICKS[i], tug = gone ? 0 : Bd.pluck(i);
      p.pod.visible = !gone;
      const sway = 0.045 * Math.sin(t * 1.6 + i * 1.9) + 0.02 * Math.sin(t * 3.1 + i);
      const bounce = gone ? 0.35 * wig(t - T(PICKS[i]), 20, 0.3) : 0;
      p.g.rotation.z = sway + bounce + 0.22 * tug * (i % 2 ? -1 : 1); p.g.rotation.x = -0.25 * tug + 0.5 * bounce * 0.3;
    });
  }
}

// ===================================================================== THE LAST PEPPER (qa B15)
/** the one glossy pepper BEAN sneaks a reach for (926-936): its calyx top (local), hanging on a branch arcing out of the bush
 *  front at his hand height; on from BEAN_SWAP (the camera is out over the valley then) */
export const LAST_PEP_L: V3 = [-0.05, 0.98, 0.36];
export class LastPepper {
  root = new THREE.Group();
  private pod = new THREE.Group();
  constructor() {
    const B = new Batch(0.3), P = at(JUNGLE, ...LAST_PEP_L);
    // the branch: from inside the bush front, up + out, curling down to the stem
    const c = new THREE.CatmullRomCurve3([new THREE.Vector3(0.45, 1.2, -0.45), new THREE.Vector3(0.25, 1.24, -0.1), new THREE.Vector3(0.0, 1.13, 0.24), new THREE.Vector3(-0.04, 0.98, 0.35)].map((v) => v.add(new THREE.Vector3(...JUNGLE))));
    B.add(new THREE.TubeGeometry(c, 16, 0.012, 8, false), "#6a4a2a", "matte");
    for (const [u, a] of [[0.45, 0.6], [0.7, -0.5]] as [number, number][]) { const q = c.getPointAt(u); B.add(sph(0.07, 0, 0, 0, 1, 0.16, 0.42, 14).rotateZ(a).rotateX(-0.3).translate(q.x, q.y + 0.02, q.z), "#2a7a3a", "gloss"); }
    B.build(this.root);
    const Bp = new Batch(0.34);
    addChili(Bp, 0.22, 0.056, -0.03, { stemTo: new THREE.Vector3(0.01, 0.07, -0.01), red: "#f02a1c" });
    Bp.add(sph(0.056 * 0.4, -0.056 * 0.45, -0.22 * 0.3, 0.056 * 0.75, 0.6, 1.8, 0.5, 8), CHILI_PAL.hi, "gloss");
    Bp.build(this.pod); this.pod.position.set(P[0], P[1] - 0.07, P[2]); this.root.add(this.pod);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number) {
    const f = t * FPS;
    this.root.visible = f >= 760;
    this.pod.rotation.z = 0.05 * Math.sin(t * 1.7) + (f >= 940 ? 0.3 * wig(t - T(940), 18, 0.3) : 0);
  }
}

// ===================================================================== THE SIGN
export const SIGN_ICON_D = 0.46;
const STAKE_W = 0.085;
/** the drop below ground before the hoist (everything hidden under the ridge floor) */
export const SIGN_DROP = SIGN_Y + SIGN_H / 2 + SIGN_ICON_D + 0.25;
export class Sign {
  root = new THREE.Group();
  private piv = new THREE.Group();
  constructor() {
    const S = at(JUNGLE, ...SIGN_L);
    this.piv.position.set(...S); this.root.add(this.piv);
    const B = new Batch(0.3), top = SIGN_Y + SIGN_H / 2 + SIGN_ICON_D * 0.85;
    // the stake (rough-sawn, pointed foot underground) behind the board
    B.add(rbox(STAKE_W, top + 0.3, 0.07, 0.012, 2).translate(0, (top - 0.3) / 2, -0.045), "#8a5a32", "paint");
    // the board: a thick plank slab, a darker edge, cross-battens behind
    B.add(rbox(SIGN_W, SIGN_H, 0.045, 0.014, 2).translate(0, SIGN_Y, 0), "#b07a42", "paint");
    for (const y of [SIGN_Y - SIGN_H * 0.3, SIGN_Y + SIGN_H * 0.3]) B.add(rbox(SIGN_W * 0.9, 0.07, 0.025, 0.008).translate(0, y, -0.035), "#7a4a24", "paint");
    // the round plate's wooden backing + two nails
    const iy = SIGN_Y + SIGN_H / 2 + SIGN_ICON_D / 2 - 0.05;
    B.add(new THREE.CylinderGeometry(SIGN_ICON_D / 2 + 0.018, SIGN_ICON_D / 2 + 0.018, 0.03, 64).rotateX(Math.PI / 2).translate(0, iy, 0.032), "#7a4a24", "paint");
    B.build(this.piv);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(SIGN_W - 0.01, SIGN_H - 0.01), tmat(signBoardTex(), "matte", 0.4)); face.position.set(0, SIGN_Y, 0.0245); face.receiveShadow = true; this.piv.add(face);
    const icon = new THREE.Mesh(new THREE.CircleGeometry(SIGN_ICON_D / 2, 72), tmat(signIconTex(), "matte", 0.42)); icon.position.set(0, iy, 0.0485); icon.receiveShadow = true; this.piv.add(icon);
    const Bn = new Batch(0.3); for (const dx of [-0.12, 0.12]) Bn.add(sph(0.012, dx, iy + 0.13, 0.052, 1, 1, 0.5, 8), "#6a6a72", "chrome"); Bn.build(this.piv);
    this.root.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh) (o as THREE.Mesh).castShadow = true; });
  }
  update(id: number, t: number) {
    const M = motherAt(id, t), f = t * FPS;
    this.root.visible = M.hoist > 0.0005;
    if (!this.root.visible) return;
    this.piv.position.y = SIGN_L[1] + JUNGLE[1] - SIGN_DROP * (1 - M.hoist);
    const wob = f >= 856 ? 0.05 * wig(t - T(856), 13, 0.28) : 0, jud = f >= 940 ? 0.035 * wig(t - T(940), 30, 0.12) : 0;
    this.piv.rotation.z = SIGN_TIP * M.tip + wob + jud;
  }
}

// ===================================================================== THE SPROUTS
const SPROUT_H = 1.6, SPROUT_SC = 1.6;   // (qa B6) bigger   // ~2.1 m tall in the world: they read from C7valley
const plantB = (seed: number) => {
  const B = new Batch(0.5), r = (k: number) => hash(seed * 7.3 + k, seed * 1.7 + k * 3.1);
  // the stem + three side branches
  const stem = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, SPROUT_H * 0.4, 0), new THREE.Vector3(-0.04, SPROUT_H * 0.75, 0.02), new THREE.Vector3(0.02, SPROUT_H, 0)]);
  B.add(new THREE.TubeGeometry(stem, 16, 0.035, 8, false), "#3f8a32", "gloss");
  const tips: THREE.Vector3[] = [new THREE.Vector3(0.02, SPROUT_H, 0)];
  for (let k = 0; k < 3; k++) {
    const y = SPROUT_H * (0.42 + 0.17 * k), sd = k % 2 ? 1 : -1, a = stem.getPointAt(0.42 + 0.17 * k);
    const tip = new THREE.Vector3(a.x + sd * (0.38 - 0.06 * k), y + 0.25, (r(k) - 0.5) * 0.2);
    B.add(rod3([a.x, a.y, a.z], [tip.x, tip.y, tip.z], 0.026, 8, 0.016), "#3f8a32", "gloss"); tips.push(tip);
  }
  // big glossy leaves at every tip + along the stem
  const leaf = (p: THREE.Vector3, rot: number, s: number, col: string) => B.add(sph(0.26 * s, 0, 0, 0, 1, 0.14, 0.55, 14).translate(0.22 * s, 0, 0).rotateZ(rot).rotateY((r(p.y * 10) - 0.5) * 1.2).translate(p.x, p.y, p.z), col, "gloss");
  tips.forEach((p, k) => { leaf(p, 0.5, 1.15, "#3aa83e"); leaf(p, Math.PI - 0.5, 1.05, "#4ab84a"); if (k) leaf(p, 1.4, 0.9, "#2f9a3a"); });
  for (let k = 0; k < 4; k++) { const p = stem.getPointAt(0.2 + 0.18 * k); leaf(p, k % 2 ? 0.2 : Math.PI - 0.2, 0.95, "#3aa83e"); }
  // fat red pods hanging under the branches + two white star flowers
  tips.slice(1).forEach((p, k) => { addChili(B, 0.36, 0.075, (k % 2 ? 1 : -1) * 0.05, { x: p.x - 0.05 * (k % 2 ? 1 : -1), y: p.y - 0.04, z: p.z + 0.08, red: k === 1 ? "#ff5a1a" : CHILI_PAL.red }); addChili(B, 0.3, 0.065, 0.04, { x: p.x * 0.6, y: p.y - 0.12, z: p.z + 0.1 }); });
  addChili(B, 0.34, 0.07, -0.04, { x: 0.05, y: SPROUT_H - 0.06, z: 0.1, red: "#e8241e" });
  for (const p of [tips[0], tips[2]]) { for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; B.add(sph(0.045, Math.cos(a) * 0.05, Math.sin(a) * 0.05, 0, 1, 0.6, 0.4, 8).translate(p.x + 0.12, p.y + 0.05, p.z + 0.1), "#fffaf0", "gloss"); } B.add(sph(0.025, p.x + 0.12, p.y + 0.05, p.z + 0.12, 1, 1, 0.6, 8), "#ffd23a", "gloss"); }
  // a little mound of fresh earth at the foot
  B.add(sph(0.3, 0, 0, 0, 1, 0.28, 1, 16), "#6a4a2e", "matte");
  return B;
};
export class Sprouts {
  root = new THREE.Group();
  private s: { g: THREE.Group; leaves: THREE.Group }[] = [];
  constructor() {
    for (let i = 0; i < SPROUT_N; i++) {
      const g = new THREE.Group(), p = at(JUNGLE, ...SPROUT_L(i)); g.position.set(...p); g.rotation.y = (i % 2 ? 0.4 : -0.3);
      const inner = new THREE.Group(); inner.scale.setScalar(SPROUT_SC); g.add(inner);
      const leaves = new THREE.Group(); plantB(i + 1).build(leaves); inner.add(leaves);
      this.root.add(g); this.s.push({ g, leaves });
    }
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(_id: number, t: number) {
    const f = t * FPS;
    this.s.forEach((s, i) => {
      const f0 = 744 + 6 * i, tau = (f - f0) / FPS;
      if (tau <= 0) { s.g.visible = false; return; }
      s.g.visible = true;
      const k = spr(tau, 6.5, 17), w = wig(tau, 16, 0.25);
      s.g.scale.set(Math.max(0.001, k * (1 - 0.12 * w)), Math.max(0.001, k * (1 + 0.18 * w)), Math.max(0.001, k * (1 - 0.12 * w)));
      s.leaves.rotation.z = 0.12 * wig(tau - 0.05, 22, 0.3) + 0.03 * Math.sin(t * 1.3 + i * 2.1);
    });
  }
}
