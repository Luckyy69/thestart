// OWNER: agent b (interior). The MEASURING GAGS as solid, lit 3D props (the brief lists the "23" counter, the OUT OF OFFICE
// sign and the "+5 cm" tape under fx (agent c) as camera-facing cards; these are the PROP versions: exactly one of each must
// survive the merge: flip GAGS_3D off to keep fx's cards):
//   shot 2  the "23" COUNTER board beside the tower (screen right, off the cushion faces + the watermark): counts the waving
//           cushions bottom -> top (cushAt.wave timing: 222 + i x 1.1), lands on a yellow "23!" with a little bounce, gone by
//           266 (before the glide up). THE TOWER STAFF: a giant measuring staff (the bedroom chart's twin: cream, ticks every
//           10 cm, a red band every metre) standing beside the tower to its top; from 380 a GREEN tab marks the morning height
//           and a big RED ARROW rides spineStack.top DOWN as the tower sinks (the gap opening = "you literally shrink").
//   shot 5  GRAVITY's "OUT OF OFFICE" door-hanger (signAt: p, rot (a slow roll) + a gentle yaw sway that never shows its
//           edge, scaled in/out by k; letters >= 5 % of the frame height) and the yellow MEASURING TAPE beside the astronaut
//           (tapeAt: the case at his feet, the blade unrolls up to his head top (astroAt.top: it grows WITH his stretch), a
//           readout flag "+N cm" climbing to "+5 cm" on cm). Screen words: NOINK, depthTest off, high renderOrder.
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SPINE, SPACE, FPS, CUSH_N, spineStack, signAt, tapeAt, astroAt } from "./story";
import { Batch, tmat, cylZ, torusZ } from "./body_mat";
import { rbox, mesh } from "./body_kit";
import * as D from "./props_draw";

/** build the 3D gag props (false = fx's cards carry them) */
export const GAGS_3D = true;
/** (cam) the merge keeps ONE of each gag: the 3D tower STAFF + the red arrow stay (prop); the "23" counter, the OUT OF OFFICE sign
 *  and the "+5 cm" tape are fx's SCREEN-SAFE cards (always whole in frame): their 3D twins are off */
const COUNTER_3D = false, SPACE_3D = false;

const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => { if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(x, y, z); return g; };
/** a screen word panel: unlit (keeps the painted colours), NOINK, always on top */
const wordMat = (map: THREE.Texture) => new THREE.MeshBasicMaterial({ map, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
const word = (w: number, h: number, map: THREE.Texture) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), wordMat(map)); m.layers.set(NOINK); m.renderOrder = 20; m.frustumCulled = false; return m; };

/** the counter's local spot (SPINE local) + its staff */
export const COUNTER_L: [number, number, number] = [-2.3, 4.3, 0.9];
export const STAFF_L: [number, number, number] = [1.18, 0, 0.38];
/** how many cushions have waved by frame f (shot 2) */
export const countAt = (f: number) => Math.max(0, Math.min(CUSH_N, Math.floor((f - 222) / 1.1) + 1));

export class GagProps {
  spine = new THREE.Group(); space = new THREE.Group();
  private counter: THREE.Mesh; private arrow = new THREE.Group(); private tab = new THREE.Group();
  private sign = new THREE.Group(); private tape = new THREE.Group(); private blade: THREE.Mesh; private bladeMap: THREE.Texture; private hook: THREE.Mesh; private flag: THREE.Mesh; private flagMat: THREE.MeshBasicMaterial;
  constructor() {
    // ================= shot 2 =================
    const S = this.spine; S.position.set(...SPINE);
    this.counter = word(1.7, 1.275, D.counterTex(1)); this.counter.position.set(...COUNTER_L); S.add(this.counter);
    const H = 13.2, staffTex = D.staffTex().clone(); staffTex.repeat.set(1, H); staffTex.needsUpdate = true;
    S.add(mesh(rbox(0.17, H, 0.05, 0.02), tmat(staffTex, "paint", 0.12), STAFF_L[0], H / 2, STAFF_L[2]));
    const Bs = new Batch(0.12);
    Bs.add(at(rbox(0.32, 0.06, 0.24, 0.02), STAFF_L[0], 0.03, STAFF_L[2]), "#c8884a");                   // its foot
    Bs.add(at(rbox(0.22, 0.05, 0.08, 0.02), STAFF_L[0], H + 0.02, STAFF_L[2]), "#e0443a");
    Bs.build(S);
    // the red arrow (points -x at the tower top) + the green morning tab
    const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(0.26, 0.17); sh.lineTo(0.26, 0.065); sh.lineTo(0.5, 0.065); sh.lineTo(0.5, -0.065); sh.lineTo(0.26, -0.065); sh.lineTo(0.26, -0.17); sh.closePath();
    const ag = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 });
    const Ba = new Batch(0.35); Ba.add(ag.toNonIndexed(), "#ff3a2a", "gloss"); Ba.build(this.arrow);
    const Bt = new Batch(0.35); Bt.add(at(rbox(0.36, 0.07, 0.06, 0.02), 0, 0, 0), "#3ad86a", "gloss"); Bt.build(this.tab);
    S.add(this.arrow, this.tab);
    // ================= shot 5 =================
    const P = this.space; P.position.set(...SPACE);
    // the sign: a wooden board, the painted front, a rope loop on top
    const Bg = new Batch(0.12);
    Bg.add(rbox(0.96, 0.6, 0.035, 0.04), "#c98a46");
    Bg.add(at(torusZ(0.16, 0.012, 0, 0, 0, 24, 8, ), 0, 0.3, 0, 0, 0, 0).applyMatrix4(new THREE.Matrix4().makeScale(1, 1.1, 1)), "#e8d2a0", "matte");
    Bg.build(this.sign);
    const front = mesh(new THREE.PlaneGeometry(0.93, 0.58), tmat(D.signTex(), "paint", 0.35), 0, 0, 0.0185, false); this.sign.add(front);
    P.add(this.sign);
    // the tape: a chunky yellow case, the blade, the red hook, the readout flag
    const Bc = new Batch(0.2);
    Bc.add(rbox(0.17, 0.17, 0.075, 0.035), "#ffcf1e", "gloss"); Bc.add(cylZ(0.05, 0.08, 0, 0, 0.002, 28), "#2a2832", "rubber"); Bc.add(at(rbox(0.05, 0.03, 0.08, 0.01), 0.06, 0.085, 0), "#2a2832");
    Bc.build(this.tape);
    this.bladeMap = D.tapeTex().clone(); this.bladeMap.needsUpdate = true;
    const bg = new THREE.PlaneGeometry(0.05, 1); bg.translate(0, 0.5, 0);
    this.blade = mesh(bg, tmat(this.bladeMap, "gloss", 0.3, { side: THREE.DoubleSide }), 0.06, 0.085, 0.0, false); this.tape.add(this.blade);
    this.hook = mesh(at(rbox(0.07, 0.025, 0.04, 0.008), 0, 0, 0.01), new THREE.MeshPhongMaterial({ color: "#d42a20" }), 0.06, 1, 0); this.tape.add(this.hook);
    this.flagMat = wordMat(D.tapeFlagTex(0)); this.flag = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.21), this.flagMat); this.flag.layers.set(NOINK); this.flag.renderOrder = 20; this.flag.frustumCulled = false; this.tape.add(this.flag);
    P.add(this.tape);
    for (const g of [S, P]) g.traverse((o) => { o.frustumCulled = false; });
    this.spine.visible = GAGS_3D; this.space.visible = GAGS_3D && SPACE_3D;
  }
  update(id: number, t: number) {
    if (!GAGS_3D) return;
    const f = t * FPS;
    // ---- shot 2: the counter ----
    const n = countAt(f), land = f - (222 + (CUSH_N - 1) * 1.1);
    const k = sm((f - 219) / 6) * (1 - sm((f - 260) / 6)), bounce = land > 0 ? 0.14 * Math.exp(-land / 4) * Math.sin(land * 0.9) : 0;
    this.counter.visible = COUNTER_3D && id === 2 && k > 0.01;
    if (this.counter.visible) { (this.counter.material as THREE.MeshBasicMaterial).map = D.counterTex(Math.max(1, n)); this.counter.scale.setScalar(k * (1 + bounce)); }
    // ---- shot 2: the arrow + tab ----
    const S = spineStack(id, t), top0 = spineStack(2, 300 / FPS).top, ka = sm((f - 380) / 10);
    this.arrow.visible = this.tab.visible = id === 2 && ka > 0.01;
    this.arrow.position.set(STAFF_L[0] - 0.62, S.top, STAFF_L[2] + 0.05); this.arrow.scale.setScalar(ka);
    this.tab.position.set(STAFF_L[0], top0, STAFF_L[2] + 0.04); this.tab.scale.set(ka, 1, 1);
    // ---- shot 5: the sign ----
    const G = signAt(id, t);
    this.sign.visible = id === 5 && G.k > 0.01;
    if (this.sign.visible) { this.sign.position.set(G.p[0] - SPACE[0], G.p[1] - SPACE[1], G.p[2] - SPACE[2]); this.sign.rotation.set(0.12 * Math.sin(t * 0.9), 0.28 * Math.sin(t * 1.15), G.rot); this.sign.scale.setScalar(G.k); }
    // ---- shot 5: the tape ----
    const T = tapeAt(id, t), A = astroAt(id, t);
    this.tape.visible = id === 5 && T.k > 0.01;
    if (this.tape.visible) {
      const base = A.p[1] - 0.82, L = Math.max(0.02, (A.top - base - 0.085) * sm((f - 816) / 10));
      this.tape.position.set(A.p[0] - SPACE[0] + 0.5, base - SPACE[1], A.p[2] - SPACE[2] + 0.1); this.tape.rotation.set(0, -0.15, 0); this.tape.scale.setScalar(T.k);
      const Lk = L / T.k;
      this.blade.scale.y = Lk; this.bladeMap.repeat.set(1, Lk); this.hook.position.y = 0.085 + Lk;
      const cm = Math.min(5, Math.floor(T.cm + 0.02));
      this.flagMat.map = D.tapeFlagTex(cm); this.flag.position.set(0.06, 0.085 + Lk + 0.16, 0.03); this.flag.scale.setScalar(cm >= 5 ? 1.08 : 1);
    }
  }
}
