// OWNER: interior agent. INSIDE BEAN's KNUCKLE (shots 2 + 4), JOINT = (1000,0,0): the "SYNOVIAL SPA".
// Layout (JOINT-local metres):
//   The CAPSULE: an egg-shaped pink membrane dome (x radius 7.4, height 6.6, z radius 9.2 toward the cameras (+z) and
//   6.4 behind) so every camera of shots 2 + 4 stands INSIDE it (the wide / pull cameras reach z 7.4). Veins, mottling,
//   the sun outside glowing THROUGH it (strongest overhead), a puckered SKYLIGHT where the fall comes through the roof
//   (found from the shot 2 FALL path at build time), six twisted LIGAMENT pillars holding it up.
//   The POOL: glossy golden-honey synovial fluid (surface y FLUID_Y = 0, CPU-displaced grid so the ink sees its shape):
//   a round pool (r DECK_R0 3.2) plus a channel (|z| < 1.42) along the bones out to the walls. Lazy syrup sheen,
//   caustics, wavelets lapping at the bones, the DIP + whirlpool in the gap on the pull (the pressure drop), the
//   RIPPLE ring on the bubble's birth, the meniscus mound + wet ring where the fluid meets the bubble.
//   The BONES: lathed along x on the axis y AXIS_Y, cross-sections squashed (head y-scale 0.72: the gauge camera at
//   (-1.0, 1.7, 0.7) clears it): the METACARPAL head (-x, dome r HEAD_R) and the PHALANX base (+x, a rimmed cup r
//   BASE_R), glass-smooth blue-white cartilage caps, ivory shafts running into fleshy collars in the capsule wall.
//   They bob, slide apart on gapAt with a small overshoot, and drift back on the refill.
//   The TENDONS: braided pearly ropes from cuffs on the shafts (TENDON_L/R, ride the bones) up over brass PULLEYS
//   hanging from the roof and down into grommets in the wall: slack -> taut (twang) on jointAt.taut.
//   The DECK: pink tissue tiles (r > DECK_R0, y DECK_Y) with a cream coping round the pool; the spa dressing
//   (joint_spa.ts): lifeguard CHAIR at CHAIR_AT, ladder, towels, lounger, ring, signs, candles, palms.
//   The bubble SHELL: a glossy fresnel shell at BUBBLE_AT, radius bubbleR (around the cast's face card, NOINK).
import * as THREE from "three";
import { NOINK } from "../bridge/ink";
import { SHOTS, JOINT, V3, W, jointAt, refillAt, camAt } from "./story";
import { JU, jmat, fluidMat, shellMat, refreshTint, tubeGeo, C, h1, vn, lerp, sm, TAU, softTex } from "./joint_kit";
import { mesh, buildChair, buildLadder, buildTowels, buildLounger, buildSpaSign, buildSlipSign, buildRing, buildPalm, buildCandles, buildPillar, Flame } from "./joint_spa";

const Jo = (x: number, y: number, z: number): V3 => [JOINT[0] + x, JOINT[1] + y, JOINT[2] + z];
// ---------------- CONTRACTS (world metres; LOCAL = relative to JOINT) ----------------
/** the pool surface height (local y) and the bone axis height (local y; the bones lie along x at z 0) */
export const FLUID_Y = 0;
export const AXIS_Y = 0.7;
/** bone-end radii: the metacarpal HEAD (-x, a dome) and the phalanx BASE (+x, a shallow cup) */
export const HEAD_R = 1.5, BASE_R = 1.4;
/** the capsule dome radius (NOMINAL: the real shell is an egg, CAPSULE_RX/RY/RZF/RZB); the deck ring starts at
 *  DECK_R0 (y DECK_Y) */
export const CAPSULE_R = 6.5, DECK_R0 = 3.2, DECK_Y = 0.15;
/** the capsule egg's radii (local): x, height, +z (toward the cameras), -z */
export const CAPSULE_RX = 7.4, CAPSULE_RY = 6.6, CAPSULE_RZF = 9.2, CAPSULE_RZB = 6.4;
/** HALF the gap between the bone faces (m) at (id,t): ~0.12 at rest, opens to ~0.85 on the pull (shot 2), drifts back
 *  as the joint "refills" (shot 4 refillAt.close). The METACARPAL face is at local x = -gapAt, the PHALANX face at +gapAt. */
export const gapAt = (id: number, t: number) => {
  if (id === 2) return 0.12 + 0.73 * jointAt(id, t).pull;
  if (id === 4) return 0.85 - 0.45 * refillAt(id, t).close; // it never fully closes on screen (the bubble is still there)
  return 0.12;
};
/** the bubble's centre (world) and radius (m) at (id,t): born on jointAt.birth, swells on grow (to ~0.62), shrinks on
 *  refillAt.shrink. The cast card (the baby face) is drawn to this size; joint.ts draws the ripple + meniscus. */
export const BUBBLE_AT: V3 = Jo(0, 0.8, 0);
export const bubbleR = (id: number, t: number) => {
  if (id === 2) { const j = jointAt(id, t); return j.birth * (0.18 + 0.44 * j.grow); }
  if (id === 4) return 0.62 * (1 - 0.7 * refillAt(id, t).shrink);
  return 0;
};
/** the lifeguard chair (base centre) and the lifeguard's soles on its seat (cast) */
export const CHAIR_AT: V3 = Jo(-2.95, 0, -2.0);
export const LIFEGUARD_AT: V3 = Jo(-2.95, 1.5, -2.0);
/** the tendon rope anchors on the two bone shafts at REST (they ride the bones: x shifts by -/+(gapAt - 0.12)) */
export const TENDON_L: V3 = Jo(-1.75, AXIS_Y + 1.3, 0), TENDON_R: V3 = Jo(1.75, AXIS_Y + 1.32, 0);
const TEND_S = 1.75 - 0.12; // the cuffs' distance behind each face
/** the bubble's top-surface glow point (for lightfx halos) */
export const bubbleTop = (id: number, t: number): V3 => [BUBBLE_AT[0], BUBBLE_AT[1] + bubbleR(id, t), BUBBLE_AT[2]];

// ---------------- bone shapes (shared by the mesh + the fluid's waterline) ----------------
/** profile radius at distance s behind the face (s >= 0), and the cross-section y-squash */
const headProf = (s: number) => (s < HEAD_R ? HEAD_R * Math.sqrt(Math.max(0, 1 - (1 - s / HEAD_R) ** 2)) : lerp(HEAD_R, 0.92, sm((s - HEAD_R) / 1.3)) + 0.025 * Math.max(0, s - HEAD_R - 1.3));
const headKy = (s: number) => lerp(0.72, 0.92, sm((s - HEAD_R) / 1.6));
const CUP = 1.18, CUPD = 0.24; // cup rim inner radius + dish depth
const baseProf = (s: number) => (s < 0.32 ? BASE_R - 0.22 * (1 - s / 0.32) ** 2 : lerp(BASE_R, 0.86, Math.pow(sm((s - 0.32) / 2.0), 0.8)) + 0.04 * Math.exp(-(((s - 0.75) / 0.35) ** 2)) + 0.025 * Math.max(0, s - 2.4));
const baseKy = (s: number) => lerp(0.84, 0.92, sm((s - 1.0) / 1.6));
/** visual half-gap (contract gapAt + a small spring overshoot after the pull lands) */
const PULL_END = W.apart + 0.25;
const gapVis = (id: number, t: number) => gapAt(id, t) + (id === 2 && t > PULL_END ? 0.05 * Math.exp(-(t - PULL_END) * 4.5) * Math.sin((t - PULL_END) * 15) : 0);
const bobAt = (id: number, t: number) => (id === 2 || id === 4 ? 0.035 * (jointAt(id, t).bob - 0.5) : 0);
/** the head's top-surface height (WORLD y) above world (x, z) at (id,t), or -1 off the bone (props: the duck's skid) */
export const headTopY = (id: number, t: number, x: number, z: number) => {
  const s = -gapVis(id, t) - (x - JOINT[0]);
  if (s < 0) return -1;
  const r = headProf(s), ky = headKy(s), q = 1 - ((z - JOINT[2]) / Math.max(1e-3, r)) ** 2;
  return q <= 0 ? -1 : JOINT[1] + AXIS_Y + bobAt(id, t) + r * ky * Math.sqrt(q);
};

/** the two bone ENDS as ellipsoids (WORLD centre + radii x/y/z) at (id,t), for lightfx's caustic shells. The head
 *  is a dome squashed to 0.72 in y; the base end's bulb is approximated by an ellipsoid behind its cup face. */
export const boneEndsAt = (id: number, t: number): { head: { c: V3; r: V3 }; base: { c: V3; r: V3 } } => {
  const g = gapVis(id, t), b = bobAt(id, t);
  return {
    head: { c: Jo(-g - HEAD_R, AXIS_Y + b, 0), r: [HEAD_R, HEAD_R * 0.72, HEAD_R] },
    base: { c: Jo(g + 0.95, AXIS_Y - 0.8 * b, 0), r: [0.95, BASE_R * 0.84, BASE_R] },
  };
};

// ---------------- capsule shell ----------------
const rzAt = (sinTh: number) => lerp(CAPSULE_RZB, CAPSULE_RZF, sm(0.5 + 1.2 * sinTh));
const shellPt = (th: number, ph: number, bump = true): THREE.Vector3 => {
  const c = Math.cos(ph), s = Math.sin(ph), st = Math.sin(th);
  let k = 1;
  if (bump) k += 0.022 * vn(th * 4.0 + 3, ph * 5.0) + 0.02 * Math.cos(th * 26 + 1.5 * Math.sin(ph * 3)) * (1 - sm((ph - 0.2) / 0.9));
  return new THREE.Vector3(CAPSULE_RX * c * Math.cos(th) * k, CAPSULE_RY * s * k, rzAt(st) * c * st * k);
};
/** inside-ness of a local point (< 1 inside the egg, approximate) */
const eggQ = (p: THREE.Vector3) => { const rz = p.z > 0 ? rzAt(0.6) : CAPSULE_RZB; return (p.x / CAPSULE_RX) ** 2 + (p.y / CAPSULE_RY) ** 2 + (p.z / rz) ** 2; };
/** the pool edge (|z| of the deck's inner edge at x): the round pool + the bone channel, smoothly united */
const CH = 1.42;
const poolEdge = (x: number) => { const c = Math.abs(x) < DECK_R0 ? Math.sqrt(DECK_R0 * DECK_R0 - x * x) : 0; const d = c - CH; return 0.5 * (c + CH + Math.sqrt(d * d + 0.3 * 0.3)) - 0.15; };

// ---------------- the fluid grid ----------------
const FX0 = -7.6, FX1 = 7.6, FZ = 3.75, FS = 0.08;
const FNX = Math.round((FX1 - FX0) / FS) + 1, FNZ = Math.round((2 * FZ) / FS) + 1;
const Z_AX = new THREE.Vector3(0, 0, 1);
/** TEMP debug camera for stills (MUST be null when reporting): [pos, look, fov] local */
const DEBUG_CAM: [V3, V3, number] | null = null;

type Rope = { mesh: THREE.Mesh; pos: Float32Array; na: number; np: number; rad: number };
export class Joint {
  root = new THREE.Group();
  private head = new THREE.Group(); private base = new THREE.Group();
  private fluid!: THREE.Mesh; private fU!: Record<string, THREE.IUniform>; private fWet!: Float32Array; private fDip!: Float32Array; private lastKey = "";
  private shell!: THREE.Mesh; private shellU!: Record<string, THREE.IUniform>;
  private ropes: Rope[] = []; private wheels: THREE.Group[] = [];
  private ring!: THREE.Mesh; private flames: Flame[] = [];
  private hole = new THREE.Vector3(0, CAPSULE_RY, 0); private holeN = new THREE.Vector3(0, 1, 0);
  private PUL: { hub: THREE.Vector3; exit: THREE.Vector3; side: number }[] = [];

  constructor() {
    const R = this.root;
    R.position.set(...JOINT);
    R.visible = false;
    this.findHole();
    this.buildCapsule();
    this.buildPool();
    this.buildDeck();
    this.buildBones();
    this.buildTendons();
    this.buildDressing();
    this.buildShell();
    R.traverse((o) => { o.frustumCulled = false; });
  }

  /** the skylight: where the shot 2 FALL path, extended backwards, leaves the egg */
  private findHole() {
    const lp = (c: { pos: V3 }) => new THREE.Vector3(c.pos[0] - JOINT[0], c.pos[1] - JOINT[1], c.pos[2] - JOINT[2]);
    const a = lp(camAt(2, 128)), b = lp(camAt(2, 130));
    const d = a.clone().sub(b).normalize();
    if (!(d.y > 0.2)) d.set(0, 1, -0.4).normalize();
    const p = a.clone();
    for (let i = 0; i < 600 && eggQ(p) < 1; i++) p.addScaledVector(d, 0.02);
    // the shell point in the same direction from the egg centre
    let best = new THREE.Vector3(0, CAPSULE_RY, 0), bd = 1e9, bth = 0, bph = 1.2;
    for (let i = 0; i < 180; i++) for (let k = 0; k <= 40; k++) {
      const th = (i / 180) * TAU, ph = 0.5 + (k / 40) * (Math.PI / 2 - 0.5), q = shellPt(th, ph, false), dd = q.distanceToSquared(p);
      if (dd < bd) { bd = dd; best = q; bth = th; bph = ph; }
    }
    this.hole.copy(best);
    const e = 0.01, p1 = shellPt(bth + e, bph, false).sub(best), p2 = shellPt(bth, Math.min(Math.PI / 2 - 0.02, bph) + e, false).sub(best);
    this.holeN.crossVectors(p1, p2).normalize();
    if (this.holeN.lengthSq() < 0.5 || !isFinite(this.holeN.x)) this.holeN.copy(best).normalize();
    if (this.holeN.dot(best) < 0) this.holeN.negate(); // outward
  }

  // ---------------- the capsule membrane ----------------
  private buildCapsule() {
    const R = this.root, NT = 180, NP = 64, PH0 = -0.13, PH1 = Math.PI / 2;
    const P: number[] = [], Cc: number[] = [], Gl: number[] = [], idx: number[] = [];
    const base = C("#e8607a"), top = C("#ff9aa0"), low = C("#b83a5a"), tc = new THREE.Color();
    const HR = 1.25;
    const inHole: boolean[] = [];
    for (let j = 0; j <= NP; j++) {
      const ph = PH0 + (PH1 - PH0) * (j / NP) ** 0.85;
      for (let i = 0; i <= NT; i++) {
        const th = (i / NT) * TAU, p = shellPt(th, ph);
        P.push(p.x, p.y, p.z);
        const hk = sm((p.y - 0.5) / 5.6), dh = p.distanceTo(this.hole);
        tc.copy(low).lerp(base, sm((p.y + 0.3) / 1.6)).lerp(top, hk * 0.7).multiplyScalar(0.95 + 0.1 * h1(i * 7 + j * 13));
        Cc.push(tc.r, tc.g, tc.b);
        Gl.push(0.1 + 0.85 * hk * hk + 0.9 * Math.exp(-((dh / 2.4) ** 2)));
        inHole.push(dh < HR);
      }
    }
    const row = NT + 1;
    for (let j = 0; j < NP; j++) for (let i = 0; i < NT; i++) {
      const a = j * row + i, b = a + 1, c = a + row, d = c + 1;
      if (inHole[a] || inHole[b] || inHole[c] || inHole[d]) continue;
      idx.push(a, b, c, b, d, c);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(Cc, 3));
    g.setAttribute("aGlow", new THREE.Float32BufferAttribute(Gl, 1));
    g.setIndex(idx); g.computeVertexNormals();
    // normals must point INTO the capsule
    const n = g.getAttribute("normal") as THREE.BufferAttribute, vi = 20 * row + 30;
    const px = P[vi * 3], py = P[vi * 3 + 1], pz = P[vi * 3 + 2];
    if (n.getX(vi) * px + n.getY(vi) * (py - 1) + n.getZ(vi) * pz > 0) {
      for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; }
      g.setIndex(idx); g.computeVertexNormals();
    }
    R.add(mesh(g, jmat("memb", { vc: true, spec: 0.5, shin: 34, rim: [0.45, 0.16, 0.2], caus: 0.9 }), 0, 0, 0, false));
    // the skylight: a puckered fleshy lip + the warm glow of the sun outside
    const t1 = new THREE.Vector3().crossVectors(this.holeN, new THREE.Vector3(1, 0, 0)).normalize(), t2 = new THREE.Vector3().crossVectors(this.holeN, t1).normalize();
    const lip: V3[] = [];
    for (let k = 0; k <= 72; k++) { const a = (k / 72) * TAU, q = this.hole.clone().addScaledVector(t1, Math.cos(a) * (HR + 0.05)).addScaledVector(t2, Math.sin(a) * (HR + 0.05)); lip.push([q.x, q.y, q.z]); }
    R.add(mesh(tubeGeo(lip, (_u, a) => 0.24 * (1 + 0.1 * Math.cos(3 * a)), 16, (u) => C("#d04a68").lerp(C("#ff9a9a"), 0.5 + 0.5 * Math.sin(u * TAU * 9))), jmat("flesh", { vc: true, spec: 0.5, shin: 40, rim: [0.5, 0.2, 0.2] }), 0, 0, 0, false));
    const sky = new THREE.Mesh(new THREE.CircleGeometry(HR * 2.2, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.05, 0.7), fog: false }));
    sky.position.copy(this.hole).addScaledVector(this.holeN, 0.9); sky.quaternion.setFromUnitVectors(Z_AX, this.holeN.clone().negate()); sky.layers.set(NOINK); R.add(sky);
    // ligament pillars round the wall (none where the bones run in, none in front of the cameras)
    [140, 203, 285, 325, 38].forEach((deg, k) => {
      const th = (deg * Math.PI) / 180, pts: V3[] = [];
      for (const [y, f] of [[-0.2, 0.84], [1.4, 0.87], [2.8, 0.9], [4.0, 0.96], [5.0, 1.08]] as [number, number][]) {
        const ph = Math.asin(Math.min(0.99, y / CAPSULE_RY)), p = shellPt(th, ph, false).multiplyScalar(f); pts.push([p.x, y, p.z]);
      }
      buildPillar(R, pts, k * 1.7);
    });
  }

  // ---------------- the golden pool ----------------
  private buildPool() {
    const R = this.root, n = FNX * FNZ;
    const P = new Float32Array(n * 3), idx: number[] = [];
    for (let j = 0; j < FNZ; j++) for (let i = 0; i < FNX; i++) { const k = (j * FNX + i) * 3; P[k] = FX0 + i * FS; P[k + 1] = FLUID_Y; P[k + 2] = -FZ + j * FS; }
    for (let j = 0; j < FNZ - 1; j++) for (let i = 0; i < FNX - 1; i++) { const a = j * FNX + i, b = a + 1, c = a + FNX, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(P, 3));
    this.fWet = new Float32Array(n); this.fDip = new Float32Array(n);
    g.setAttribute("aWet", new THREE.BufferAttribute(this.fWet, 1)); g.setAttribute("aDip", new THREE.BufferAttribute(this.fDip, 1));
    g.setIndex(idx); g.computeVertexNormals();
    const m = fluidMat(); this.fU = m.uniforms;
    this.fluid = mesh(g, m, 0, 0, 0, false); this.fluid.receiveShadow = false; R.add(this.fluid);
  }

  // ---------------- deck, coping, pool walls ----------------
  private buildDeck() {
    const R = this.root, mat = jmat("deck", { color: "#ffffff", spec: 0.55, shin: 60, rim: [0.35, 0.2, 0.22], caus: 1.0 });
    const NX = 200, NV = 24;
    for (const side of [1, -1]) {
      const P: number[] = [], idx: number[] = [];
      for (let i = 0; i <= NX; i++) {
        const x = -8.0 + (16.0 * i) / NX, e = poolEdge(x);
        const rz = side > 0 ? CAPSULE_RZF : CAPSULE_RZB, Wd = Math.max(e + 0.02, 1.04 * rz * Math.sqrt(Math.max(0, 1 - (x / (CAPSULE_RX * 1.03)) ** 2)));
        for (let j = 0; j <= NV; j++) { const v = (j / NV) ** 1.4; P.push(x, DECK_Y, side * (e + v * (Wd - e))); }
      }
      for (let i = 0; i < NX; i++) for (let j = 0; j < NV; j++) { const a = i * (NV + 1) + j, b = a + 1, c = a + NV + 1, d = c + 1; if (side > 0) idx.push(a, b, c, b, d, c); else idx.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setIndex(idx); g.computeVertexNormals();
      const nrm = g.getAttribute("normal") as THREE.BufferAttribute;
      for (let k = 0; k < nrm.count; k++) nrm.setXYZ(k, 0, 1, 0);
      R.add(mesh(g, mat, 0, 0, 0, false));
      // coping (rounded cream lip) + the inner pool wall
      const edge: V3[] = [], wall: number[] = [], widx: number[] = [];
      for (let i = 0; i <= 190; i++) { const x = -7.6 + (15.2 * i) / 190, e = poolEdge(x); edge.push([x, DECK_Y + 0.02, side * (e + 0.04)]); wall.push(x, DECK_Y, side * e, x, -0.95, side * e); }
      for (let i = 0; i < 190; i++) { const a = i * 2, b = a + 1, c = a + 2, d = a + 3; if (side > 0) widx.push(a, c, b, b, c, d); else widx.push(a, b, c, b, d, c); }
      R.add(mesh(tubeGeo(edge, () => 0.1, 12, () => C("#fff1e2")), jmat("plain", { vc: true, spec: 0.6, shin: 60, rim: [0.3, 0.25, 0.22], caus: 1.2 }), 0, 0, 0, false));
      const wg = new THREE.BufferGeometry(); wg.setAttribute("position", new THREE.Float32BufferAttribute(wall, 3)); wg.setIndex(widx); wg.computeVertexNormals();
      R.add(mesh(wg, jmat("deck", { color: "#f4c8b0", spec: 0.5, shin: 50, caus: 1.4, side: THREE.DoubleSide }), 0, 0, 0, false));
    }
  }

  // ---------------- the bone ends ----------------
  private lathe(prof: (s: number) => number, ky: (s: number) => number, sAt: number[], dir: number, cart: (s: number) => number, cup: boolean) {
    const NA = 72, P: number[] = [], Cc: number[] = [], Ca: number[] = [], idx: number[] = [];
    const ivory = C("#f4dfb0"), ivoryD = C("#d8b880"), cartC = C("#dcecff"), cartE = C("#a8c8ee");
    const rows: { s: number; r: number; k: number; dish: number }[] = [];
    if (cup) for (let q = 0; q < 8; q++) { const rr = (CUP * q) / 8; rows.push({ s: CUPD * (1 - (rr / CUP) ** 2) - 0.0, r: rr, k: ky(0), dish: 1 }); }
    for (const s of sAt) rows.push({ s, r: prof(s), k: ky(s), dish: 0 });
    rows.forEach((rw, i) => {
      for (let j = 0; j <= NA; j++) {
        const a = (j / NA) * TAU, bump = 1 + (rw.s > 1.6 && !rw.dish ? 0.025 * vn(rw.s * 2.0 + dir * 7, a * 3) : 0);
        P.push(dir * rw.s, rw.r * rw.k * Math.sin(a) * bump, rw.r * Math.cos(a) * bump);
        const ck = rw.dish ? 1 : cart(rw.s);
        const ic = ivory.clone().lerp(ivoryD, 0.35 * sm((rw.s - 2) / 4) + 0.2 * (0.5 + 0.5 * vn(rw.s * 3, a * 4)));
        const cc = cartC.clone().lerp(cartE, 0.2 * (1 - Math.sin(a)));
        const col = ic.lerp(cc, ck); Cc.push(col.r, col.g, col.b); Ca.push(ck);
      }
      if (i < rows.length - 1) for (let j = 0; j < NA; j++) { const A = i * (NA + 1) + j, B = A + 1, Cn = A + NA + 1, D = Cn + 1; idx.push(A, Cn, B, B, Cn, D); }
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(Cc, 3)); g.setAttribute("aCart", new THREE.Float32BufferAttribute(Ca, 1));
    g.setIndex(idx); g.computeVertexNormals();
    // outward check (a shaft vertex at a = 90 deg: +y)
    const nn = g.getAttribute("normal") as THREE.BufferAttribute, vi = (rows.length - 4) * (NA + 1) + NA / 4;
    if (nn.getY(vi) < 0) { for (let k = 0; k < idx.length; k += 3) { const t = idx[k + 1]; idx[k + 1] = idx[k + 2]; idx[k + 2] = t; } g.setIndex(idx); g.computeVertexNormals(); }
    return g;
  }
  private buildBones() {
    const R = this.root, mat = jmat("bone", { vc: true, spec: 0.85, shin: 90, rim: [0.32, 0.36, 0.42], caus: 1.3 });
    const sH: number[] = []; for (let s = 0; s <= 10.0 + 1e-6;) { sH.push(s); s += s < 0.3 ? 0.03 : s < 2 ? 0.06 : 0.25; }
    this.head.add(mesh(this.lathe(headProf, headKy, sH, -1, (s) => 1 - sm((s - 0.85) / 0.4), false), mat)); R.add(this.head);
    const sB: number[] = []; for (let s = 0; s <= 10.0 + 1e-6;) { sB.push(s); s += s < 0.4 ? 0.03 : s < 2 ? 0.06 : 0.25; }
    this.base.add(mesh(this.lathe(baseProf, baseKy, sB, 1, (s) => 1 - sm((s - 0.22) / 0.25), true), mat)); R.add(this.base);
    // fleshy collars where the shafts enter the capsule wall (static: the shafts slide through them)
    for (const sx of [-1, 1]) {
      const x = sx * 6.95, s = 6.95 - 0.5, r = (sx < 0 ? headProf(s) : baseProf(s)) + 0.12, ky = sx < 0 ? headKy(s) : baseKy(s);
      const pts: V3[] = []; for (let k = 0; k <= 64; k++) { const a = (k / 64) * TAU; pts.push([x, AXIS_Y + r * ky * Math.sin(a), r * Math.cos(a)]); }
      R.add(mesh(tubeGeo(pts, (u) => 0.34 + 0.06 * Math.sin(u * TAU * 7), 18, (u) => C("#c8405a").lerp(C("#ff9a9a"), 0.5 + 0.5 * Math.sin(u * TAU * 7))), jmat("flesh", { vc: true, spec: 0.45, shin: 40, rim: [0.45, 0.18, 0.18] }), 0, 0, 0, false));
    }
  }

  // ---------------- tendons, cuffs, pulleys ----------------
  private buildTendons() {
    const R = this.root, brass = jmat("chrome", { color: "#e0a83a", spec: 1.0, shin: 90, rim: [0.4, 0.3, 0.1], caus: 0.3 }), dark = jmat("plain", { color: "#5a3a2a", spec: 0.4, shin: 40 });
    const tendonM = jmat("tendon", { vc: true, spec: 0.7, shin: 60, rim: [0.4, 0.38, 0.42], caus: 0.8 });
    for (const side of [-1, 1]) {
      const hub = new THREE.Vector3(side * 2.7, 3.75, 0), exit = new THREE.Vector3(side * 6.3, 3.3, 0);
      this.PUL.push({ hub, exit, side });
      // the pulley: brass wheel on a yoke hanging from a fleshy mount in the roof
      const Wg = new THREE.Group(); Wg.position.copy(hub); R.add(Wg);
      const wheel = new THREE.Group(); Wg.add(wheel); this.wheels.push(wheel);
      wheel.add(mesh(new THREE.TorusGeometry(0.3, 0.07, 12, 36), brass));
      wheel.add(mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.06, 28).rotateX(Math.PI / 2), brass));
      for (let k = 0; k < 3; k++) { const sp = mesh(new THREE.BoxGeometry(0.05, 0.46, 0.1), dark); sp.rotation.z = (k / 3) * Math.PI; wheel.add(sp); }
      Wg.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.34, 14).rotateX(Math.PI / 2), dark));
      for (const z of [-0.15, 0.15]) Wg.add(mesh(new THREE.BoxGeometry(0.08, 0.62, 0.04), brass, 0, 0.3, z));
      Wg.add(mesh(new THREE.BoxGeometry(0.1, 0.06, 0.36), brass, 0, 0.6, 0));
      const roofY = CAPSULE_RY * Math.sqrt(Math.max(0, 1 - (hub.x / CAPSULE_RX) ** 2));
      Wg.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, roofY - hub.y - 0.55, 10), brass, 0, (roofY - hub.y + 0.6) / 2, 0));
      Wg.add(mesh(new THREE.SphereGeometry(0.42, 18, 12).scale(1, 0.55, 1), jmat("flesh", { color: "#e86a80", spec: 0.4 }), 0, roofY - hub.y - 0.05, 0));
      // the wall grommet the rope disappears into
      const gr = mesh(new THREE.TorusGeometry(0.17, 0.08, 10, 24), jmat("flesh", { color: "#d04a68", spec: 0.5 }), exit.x, exit.y, exit.z);
      gr.quaternion.setFromUnitVectors(Z_AX, new THREE.Vector3(side, 0.4, 0).normalize()); R.add(gr);
      // the rope (geometry rebuilt in place per frame)
      const np = 56, na = 10, rad = 0.075;
      const nv = (np + 1) * (na + 1), pos = new Float32Array(nv * 3), col = new Float32Array(nv * 3), idx: number[] = [];
      for (let i = 0; i <= np; i++) for (let j = 0; j <= na; j++) {
        const v = i * (na + 1) + j, b = Math.sin(TAU * (j / na) * 2 + i * 1.1) > 0;
        const c = b ? C("#fdf6ee") : C("#d8cfd8"); col[v * 3] = c.r; col[v * 3 + 1] = c.g; col[v * 3 + 2] = c.b;
      }
      for (let i = 0; i < np; i++) for (let j = 0; j < na; j++) { const a = i * (na + 1) + j, b = a + 1, c = a + na + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
      const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.setIndex(idx);
      const rm = mesh(g, tendonM); R.add(rm);
      this.ropes.push({ mesh: rm, pos, na, np, rad });
      // the cuff on the shaft + the brass tie ring (ride the bone)
      const cuff = new THREE.Group(); (side < 0 ? this.head : this.base).add(cuff);
      const s = TEND_S, r = (side < 0 ? headProf(s) : baseProf(s)) + 0.04, ky = side < 0 ? headKy(s) : baseKy(s), cx = side * s;
      for (const dx of [-0.12, 0.12]) {
        const pts: V3[] = []; for (let k = 0; k <= 48; k++) { const a = (k / 48) * TAU; pts.push([cx + dx, AXIS_Y + r * ky * Math.sin(a), r * Math.cos(a)]); }
        cuff.add(mesh(tubeGeo(pts, () => 0.06, 8, () => C("#fdf6ee")), tendonM));
      }
      const anchorY = side < 0 ? TENDON_L[1] : TENDON_R[1], topY = AXIS_Y + r * ky + 0.04;
      cuff.add(mesh(new THREE.TorusGeometry(0.13, 0.035, 10, 24), brass, cx, anchorY, 0));
      cuff.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, Math.max(0.05, anchorY - 0.13 - topY + 0.04), 8), brass, cx, (anchorY - 0.13 + topY) / 2, 0));
    }
  }
  /** rebuild a rope through pts (tube positions in place) */
  private ropeInto(rp: Rope, pts: THREE.Vector3[]) {
    const { pos, na, np, rad } = rp, N = new THREE.Vector3(), B = new THREE.Vector3(), T = new THREE.Vector3(), q = new THREE.Vector3();
    for (let i = 0; i <= np; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(np, i + 1)];
      T.copy(b).sub(a).normalize();
      N.set(0, 0, 1).addScaledVector(T, -T.z).normalize();
      B.crossVectors(T, N);
      for (let j = 0; j <= na; j++) {
        const an = (j / na) * TAU, rr = rad * (1 + 0.12 * Math.cos(an * 2 + i * 1.1)), k = (i * (na + 1) + j) * 3;
        q.copy(pts[i]).addScaledVector(N, Math.cos(an) * rr).addScaledVector(B, Math.sin(an) * rr);
        pos[k] = q.x; pos[k + 1] = q.y; pos[k + 2] = q.z;
      }
    }
    const g = rp.mesh.geometry; (g.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true; g.computeVertexNormals();
  }

  // ---------------- spa dressing ----------------
  private buildDressing() {
    const R = this.root;
    buildChair(R, CHAIR_AT[0] - JOINT[0], CHAIR_AT[2] - JOINT[2], DECK_Y, LIFEGUARD_AT[1] - JOINT[1], 0.72);
    buildLadder(R, DECK_R0, (52 * Math.PI) / 180, DECK_Y);
    buildTowels(R, 4.55, -2.75, DECK_Y, -0.35);
    buildLounger(R, 4.3, 3.1, DECK_Y, -0.65);
    const sg = buildSpaSign(R, 1.3, -4.25, DECK_Y, -0.18);
    const sm4 = new THREE.Matrix4().compose(sg.S.position, sg.S.quaternion, new THREE.Vector3(1, 1, 1));
    const bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.1, 0.55) });
    for (const b of sg.bulbs) {
      const w = b.clone().applyMatrix4(sm4);
      R.add(mesh(new THREE.SphereGeometry(0.045, 8, 6), bulbM, w.x, w.y, w.z, false));
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: new THREE.Color(1.0, 0.7, 0.35), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.6 }));
      s.position.copy(w); s.scale.setScalar(0.32); s.layers.set(NOINK); s.renderOrder = 5; R.add(s);
    }
    buildSlipSign(R, -3.55, 2.35, DECK_Y, 0.55);
    // fairy-light garlands draped across the dome (warm bulbs, NOINK halos)
    {
      const cable: THREE.BufferGeometry[] = [], bulbs: THREE.Vector3[] = [];
      const runs: [V3, V3, number][] = [[[-3.95, 4.2, -3.45], [3.95, 4.2, -3.45], 1.0], [[-3.95, 4.2, -3.45], [-2.7, 4.95, 0], 0.55], [[3.95, 4.2, -3.45], [2.7, 4.95, 0], 0.55],
        [[-6.0, 3.3, 1.6], [-2.7, 4.95, 0], 0.5], [[6.0, 3.3, 1.6], [2.7, 4.95, 0], 0.5]];
      runs.forEach(([a, b, sag]) => {
        const pts: V3[] = [];
        for (let i = 0; i <= 40; i++) { const u = i / 40; pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) - sag * 4 * u * (1 - u), lerp(a[2], b[2], u)]); }
        cable.push(tubeGeo(pts, () => 0.018, 6));
        for (let i = 2; i <= 38; i += 3) bulbs.push(new THREE.Vector3(...pts[i]).add(new THREE.Vector3(0, -0.07, 0)));
        for (const e of [a, b]) cable.push(new THREE.SphereGeometry(0.14, 12, 8).translate(...e));
      });
      for (const g of cable) R.add(mesh(g, jmat("plain", { color: "#5a2a3a", spec: 0.3 }), 0, 0, 0, false));
      const cols = [new THREE.Color(1.6, 1.15, 0.5), new THREE.Color(1.6, 0.7, 0.8), new THREE.Color(0.9, 1.3, 1.5)];
      const im = new THREE.InstancedMesh(new THREE.SphereGeometry(0.05, 10, 8).scale(1, 1.3, 1), new THREE.MeshBasicMaterial({ color: 0xffffff }), bulbs.length);
      const m4 = new THREE.Matrix4();
      bulbs.forEach((b, i) => {
        m4.makeTranslation(b.x, b.y, b.z); im.setMatrixAt(i, m4); im.setColorAt(i, cols[i % 3]);
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: softTex(), color: cols[i % 3].clone().multiplyScalar(0.55), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, opacity: 0.7 }));
        s.position.copy(b); s.scale.setScalar(0.36); s.layers.set(NOINK); s.renderOrder = 5; R.add(s);
      });
      im.castShadow = false; R.add(im);
    }
    this.ring = buildRing(R);
    buildPalm(R, -5.1, -3.2, DECK_Y, 1.3, 1.1);
    buildPalm(R, 5.6, -1.95, DECK_Y, 4.1, 0.95);
    buildPalm(R, -5.3, 2.6, DECK_Y, 2.2, 1.0);
    buildCandles(R, [[0.05, DECK_Y, -3.55], [0.32, DECK_Y, -3.7], [-0.2, DECK_Y, -3.85], [2.6, DECK_Y, -3.55], [2.85, DECK_Y, -3.75],
      [-4.4, DECK_Y, 1.85], [-4.2, DECK_Y, 2.05], [3.6, DECK_Y, 2.1], [3.85, DECK_Y, 1.95]], this.flames);
  }

  // ---------------- the bubble's 3D shell ----------------
  private buildShell() {
    const m = shellMat(); this.shellU = m.uniforms;
    this.shell = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), m);
    this.shell.position.set(BUBBLE_AT[0] - JOINT[0], BUBBLE_AT[1] - JOINT[1], BUBBLE_AT[2] - JOINT[2]);
    this.shell.layers.set(NOINK); this.shell.renderOrder = 6; this.shell.frustumCulled = false; this.shell.visible = false;
    this.root.add(this.shell);
  }

  // ============================== per frame ==============================
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const R = this.root;
    R.visible = SHOTS[id - 1].place === "joint";
    if (!R.visible) return;
    if (DEBUG_CAM) { const [p, l, fv] = DEBUG_CAM; _cam.position.set(JOINT[0] + p[0], p[1], p[2]); _cam.lookAt(JOINT[0] + l[0], l[1], l[2]); _cam.fov = fv; _cam.updateProjectionMatrix(); _cam.updateMatrixWorld(); }
    const j = jointAt(id, t), rf = refillAt(id, t);
    JU.uT.value = t; refreshTint();
    const gv = gapVis(id, t), bob = bobAt(id, t), bR = bubbleR(id, t);
    // ---------- bones ----------
    this.head.position.set(-gv, bob, 0);
    this.base.position.set(gv, -bob * 0.8, 0);
    // ---------- tendons: slack -> taut (twang) ----------
    const taut = id === 2 ? j.taut : 0;
    const tw = id === 2 && t > W.pull ? Math.exp(-(t - W.pull) / 0.32) * Math.sin((t - W.pull) * 34) : 0;
    this.PUL.forEach((P, k) => {
      const side = P.side, hub = P.hub, rr = 0.37;
      const anchor = new THREE.Vector3(side * (TEND_S + gv), (side < 0 ? TENDON_L[1] + bob : TENDON_R[1] - bob * 0.8) + 0.13, 0);
      // tangent angle on the wheel for a line from p (cw: which side)
      const tangent = (p: THREE.Vector3, cw: number) => { const d = p.clone().sub(hub), L = d.length(); return Math.atan2(d.y, d.x) + cw * Math.acos(Math.min(1, rr / L)); };
      const aIn = tangent(anchor, side), aOut = tangent(P.exit, -side);
      const tIn = new THREE.Vector3(hub.x + rr * Math.cos(aIn), hub.y + rr * Math.sin(aIn), 0);
      const tOut = new THREE.Vector3(hub.x + rr * Math.cos(aOut), hub.y + rr * Math.sin(aOut), 0);
      const pts: THREE.Vector3[] = [];
      const n1 = 28, n2 = 12, n3 = 16;
      const sag = 0.5 * (1 - taut) + 0.03;
      const dir = tIn.clone().sub(anchor), Lr = dir.length(); dir.normalize();
      const perp = new THREE.Vector3(-dir.y, dir.x, 0); if (perp.y > 0) perp.negate(); // hangs down
      for (let i = 0; i <= n1; i++) {
        const u = i / n1, s = Math.sin(Math.PI * u);
        const p = anchor.clone().addScaledVector(dir, u * Lr).addScaledVector(perp, sag * 4 * u * (1 - u));
        p.addScaledVector(perp, 0.09 * tw * s); p.z += 0.05 * tw * s * (k ? 1 : -1);
        pts.push(p);
      }
      const a0 = aIn; let a1 = aOut;
      // wrap OVER the top of the wheel (through +y)
      if (side < 0) { while (a1 < a0) a1 += TAU; while (a1 - a0 > TAU) a1 -= TAU; } else { while (a1 > a0) a1 -= TAU; while (a0 - a1 > TAU) a1 += TAU; }
      for (let i = 1; i <= n2; i++) { const a = lerp(a0, a1, i / n2); pts.push(new THREE.Vector3(hub.x + rr * Math.cos(a), hub.y + rr * Math.sin(a), 0)); }
      const d2 = P.exit.clone().sub(tOut), L2 = d2.length(); d2.normalize();
      const p2 = new THREE.Vector3(-d2.y, d2.x, 0); if (p2.y > 0) p2.negate();
      for (let i = 1; i <= n3; i++) { const u = i / n3; pts.push(tOut.clone().addScaledVector(d2, u * L2).addScaledVector(p2, 0.14 * (1 - taut * 0.8) * 4 * u * (1 - u))); }
      this.ropeInto(this.ropes[k], pts);
      this.wheels[k].rotation.z = side * ((gv - 0.12) / rr) + side * 0.5 * (1 - taut);
    });
    // ---------- the fluid ----------
    const tB = W.pops - 0.2; // ~ the birth (BEAT.birth)
    const dipK = id === 2 ? sm(j.pull * 1.15) * (1 - 0.9 * sm((t - (W.pops - 0.25)) / 0.45)) : 0;
    const swirl = id === 2 ? sm(j.pull) * (1 - sm((t - (W.pops - 0.25)) / 0.5)) : 0;
    const tau = id === 2 ? t - tB : -1;
    const ripA = tau > 0 ? 0.11 * Math.exp(-tau / 0.7) * sm(tau / 0.08) : 0, ripR = tau > 0 ? 0.35 + 3.0 * tau : 0;
    const colK = id === 2 ? sm(j.grow * 1.3) : id === 4 ? 1 : 0;
    // (cam pass) the mound's half-width grows with its height so its flanks stay gentler (max slope ~0.33) than the
    // cameras' ~26 deg downward view: no silhouette, so the ink pass no longer draws its edges as "whiskers" under the bubble
    const contactY = AXIS_Y + 0.1 - 0.92 * bR, rc = 0.39 * bR, cw = 0.3 + 1.3 * Math.max(0, contactY);
    const key = `${id}|${f}`;
    if (key !== this.lastKey) {
      this.lastKey = key;
      const g = this.fluid.geometry, P = (g.getAttribute("position") as THREE.BufferAttribute).array as Float32Array;
      const bobV = Math.abs(Math.cos(t * 2.2));
      const hy = [AXIS_Y + bob, AXIS_Y - bob * 0.8];
      for (let jz = 0; jz < FNZ; jz++) {
        const z = -FZ + jz * FS;
        for (let ix = 0; ix < FNX; ix++) {
          const x = FX0 + ix * FS, v = jz * FNX + ix;
          let h = 0.012 * Math.sin(1.1 * x + 0.9 * t) * Math.cos(0.8 * z - 0.7 * t) + 0.008 * Math.sin(2.3 * z + 1.7 * x - 1.4 * t);
          // the waterline round each bone: wavelets lapping + a wet bright rim
          let wet = 0, dmin = 9;
          for (let b = 0; b < 2; b++) {
            const s = b === 0 ? -gv - x : x - gv;
            let d = Math.hypot(Math.min(0, s), z) + 0.3;
            if (s >= 0) {
              const pr = b === 0 ? headProf(s) : baseProf(s), ky = b === 0 ? headKy(s) : baseKy(s), yy = hy[b] / (pr * ky);
              if (Math.abs(yy) < 1) d = Math.abs(z) - pr * Math.sqrt(1 - yy * yy);
            }
            if (d < dmin) dmin = d;
          }
          if (dmin < 1.3) { const dd = Math.max(0, dmin); h += 0.022 * Math.sin(13 * dd - 5.5 * t) * Math.exp(-dd / 0.45) * (0.5 + 0.5 * bobV); wet = Math.exp(-dd / 0.07); }
          // the dip + swirl in the gap (the pressure drop)
          const dk = Math.exp(-((x / (gv + 0.5)) ** 2) - (z / 1.15) ** 2);
          h -= 0.42 * dipK * dk;
          this.fDip[v] = dipK * dk;
          // the birth ripple ring (from the bubble's foot)
          const rb = Math.hypot(x, z);
          if (ripA > 0.0005) { const q = rb - ripR; h += ripA * (Math.exp(-((q / 0.16) ** 2)) - 0.55 * Math.exp(-(((q + 0.34) / 0.18) ** 2))); }
          // the meniscus mound under the bubble
          if (colK > 0.001 && bR > 0.01) {
            const w = Math.exp(-((Math.max(0, rb - rc) / cw) ** 2)) * colK;
            h += (contactY - h) * w * 0.92;
            wet = Math.max(wet, Math.exp(-(((rb - rc - 0.03) / 0.07) ** 2)) * colK);
          }
          P[v * 3 + 1] = h; this.fWet[v] = wet;
        }
      }
      (g.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
      (g.getAttribute("aWet") as THREE.BufferAttribute).needsUpdate = true; (g.getAttribute("aDip") as THREE.BufferAttribute).needsUpdate = true;
      g.computeVertexNormals();
    }
    const pearl = id === 2 ? j.birth * (0.6 + 0.9 * Math.exp(-Math.max(0, t - tB) / 0.4)) : id === 4 ? 0.5 * (1 - 0.6 * rf.shrink) : 0;
    this.fU.uT.value = t; (this.fU.uTint.value as THREE.Vector3).set(1, 1, 1).lerp(JU.uTint.value, 0.5);
    (this.fU.uBub.value as THREE.Vector4).set(0, 0.8, 0, bR);
    (this.fU.uSw.value as THREE.Vector4).set(0, 0, swirl, 0);
    (this.fU.uRip.value as THREE.Vector4).set(ripR, ripA * 6, 0, 0);
    this.fU.uPearl.value = pearl * 0.35;
    JU.uBub.value.set(0, 0.8, 0, bR);
    // ---------- the bubble shell (scales in with bubbleR, never pops) ----------
    this.shell.visible = bR > 0.01;
    if (this.shell.visible) { this.shell.scale.setScalar(bR * 1.01); this.shellU.uT.value = t; this.shellU.uA.value = sm(bR / 0.12) * 0.85; }
    // ---------- dressing ----------
    {
      const rx = -1.0, rz = 2.45;
      this.ring.position.set(rx + 0.03 * Math.sin(t * 0.7), 0.04 + 0.025 * Math.sin(t * 2.0 + 1), rz + 0.02 * Math.cos(t * 0.6));
      this.ring.rotation.set(-Math.PI / 2 + 0.06 * Math.sin(t * 1.7), 0.05 * Math.cos(t * 1.3), t * 0.12);
      const q = Math.hypot(rx, rz) - ripR; if (ripA > 0) this.ring.position.y += ripA * Math.exp(-((q / 0.3) ** 2)) * 0.8; // the ripple lifts it
    }
    this.flames.forEach((F, i) => {
      const fl = 0.85 + 0.15 * Math.sin(t * 9 + F.ph) * Math.sin(t * 5.3 + F.ph * 2);
      F.core.scale.set(1, fl, 1); F.core.position.set(F.base.x + 0.006 * Math.sin(t * 7 + i), F.base.y, F.base.z);
      F.s.scale.setScalar(0.34 * fl); (F.s.material as THREE.SpriteMaterial).opacity = 0.55 * fl;
    });
    // ---------- fake lights (JOINT-local) ----------
    {
      const P = JU.uPLp.value, Cc = JU.uPLc.value, Rr = JU.uPLr.value;
      P[0].set(0, -0.25, 0.4); Cc[0].set(1.0, 0.62, 0.18).multiplyScalar(0.55); Rr[0] = 4.2;                       // the gold pool bounce
      P[1].copy(this.hole).addScaledVector(this.holeN, -1.2); Cc[1].set(1.0, 0.78, 0.6).multiplyScalar(0.7); Rr[1] = 5.0; // the skylight
      const gk = id === 2 ? j.birth * (0.8 + 1.6 * Math.exp(-Math.max(0, t - tB) / 0.35)) + 0.3 * j.grow : id === 4 ? 0.9 * (1 - 0.7 * rf.shrink) : 0;
      P[2].set(0, 0.8, 0.15); Cc[2].set(0.75, 0.95, 1.25).multiplyScalar(gk); Rr[2] = 2.0 + 0.8 * bR;                // the bubble's pearly birth glow
      P[3].set(1.3, 0.8, -3.6); Cc[3].set(1.0, 0.6, 0.25).multiplyScalar(0.5); Rr[3] = 1.6;                          // candles
    }
  }
}
