// OWNER: agent b (interior / props). THE VINE (shot 3, JUNGLE): a thick leafy liana from the mossy branch at VINE_PIVOT straight down to
// swingAt.grip (THE APE's hands), two twisted green strands round a core, a slight bow that trails the motion (never detached from the hands),
// leaves along it (a few pairs, flutter with the speed), and a SHORT leafy tuft below the hands that curls back BEHIND the ape's card
// (never a long dangling end at his hips; never over his face). Rebuilt every frame (pure function of (id, t)).
import * as THREE from "three";
import { V3, FPS, swingAt, SP_PAL } from "./story";
import { sweep } from "./body_mat";
import { tint, merge } from "./body_kit";
import { pmat } from "./body_mat";

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const V = (p: V3) => new THREE.Vector3(...p);

/** the vine's centre line (world): pivot -> grip with a bow that trails the swing (vel), + the tuft below the grip */
export const vineLine = (id: number, t: number, pivot: V3, grip: V3) => {
  const S = swingAt(id, t), d = nrm(sub(grip, pivot)), side: V3 = [d[1], -d[0], 0];       // side = the screen-plane normal to the vine
  const bow = Math.max(-0.12, Math.min(0.12, -S.vel * 1.6)), pts: V3[] = [];
  for (let i = 0; i <= 14; i++) {
    const u = i / 14, b = bow * Math.sin(Math.PI * u) * (1 - 0.35 * u);
    pts.push(add(add(pivot, mul(sub(grip, pivot), u)), add(mul(side, b), [0, 0, -0.035 * u])));
  }
  // the tuft: 0.15 m past the hands, curling back (z -) behind the ape's card + flicking with the speed
  const tuft: V3[] = [];
  for (let i = 0; i <= 6; i++) {
    const u = i / 6;
    tuft.push(add(grip, add(mul(d, 0.15 * u), add(mul(side, (0.05 * u * u) * (S.vel >= 0 ? -1 : 1) * Math.min(1, Math.abs(S.vel) * 25 + 0.4)), [0, 0, -0.035 - 0.09 * u]))));
  }
  return { pts, tuft, side, d };
};
/** a leaf (flat, double-sided): tip direction dir, the blade's flat normal ~nrm, length L */
const leafGeo = (base: V3, dir: V3, n: V3, L: number) => {
  const shape = new THREE.Shape(); shape.moveTo(0, 0); shape.quadraticCurveTo(0.42 * L, 0.32 * L, 0, L); shape.quadraticCurveTo(-0.42 * L, 0.32 * L, 0, 0);
  const g = new THREE.ShapeGeometry(shape, 6);
  const Y = V(nrm(dir)), Z = V(nrm(n)), X = new THREE.Vector3().crossVectors(Y, Z).normalize(); Z.crossVectors(X, Y).normalize();
  g.applyMatrix4(new THREE.Matrix4().makeBasis(X, Y, Z)); g.translate(...base);
  return g;
};

export class VineRig {
  root = new THREE.Group();
  private mesh: THREE.Mesh | null = null; private leaves: THREE.Mesh | null = null;
  update(id: number, t: number, pivot: V3, grip: V3) {
    for (const m of [this.mesh, this.leaves]) if (m) { this.root.remove(m); m.geometry.dispose(); }
    const f = t * FPS, S = swingAt(id, t), Ln = vineLine(id, t, pivot, grip);
    const all = [...Ln.pts, ...Ln.tuft.slice(1)];
    const curve = new THREE.CatmullRomCurve3(all.map(V), false, "centripetal");
    const n = 90, tw = 9 * Math.PI * 2, gs: THREE.BufferGeometry[] = [];
    const core: [number, number][] = Array.from({ length: 10 }, (_, j) => { const a = (j / 10) * Math.PI * 2; return [0.03 * Math.cos(a), 0.03 * Math.sin(a)]; });
    const taper = (u: number) => (u < 0.86 ? 1 : 1 - 0.55 * ((u - 0.86) / 0.14));
    gs.push(tint(sweep(curve, n, core, true, taper), SP_PAL.vine));
    // two twisted strands spiralling round the core (the liana's rope look)
    for (const ph of [0, Math.PI]) {
      const sc = new THREE.CatmullRomCurve3(Array.from({ length: 120 }, (_, i) => {
        const u = i / 119, p = curve.getPointAt(u), T = curve.getTangentAt(u);
        const R = new THREE.Vector3().crossVectors(T, new THREE.Vector3(0, 0, 1)).normalize(), U = new THREE.Vector3().crossVectors(R, T).normalize(), a = u * tw + ph, rr = 0.027 * taper(u);
        return p.clone().addScaledVector(R, Math.cos(a) * rr).addScaledVector(U, Math.sin(a) * rr);
      }));
      const prof: [number, number][] = Array.from({ length: 6 }, (_, j) => { const a = (j / 6) * Math.PI * 2; return [0.012 * Math.cos(a), 0.012 * Math.sin(a)]; });
      gs.push(tint(sweep(sc, 160, prof, true, taper), ph ? SP_PAL.vineDk : "#6aa040"));
    }
    if (!this.mesh) { /* first build */ }
    this.mesh = new THREE.Mesh(merge(gs, true), pmat("paint")); this.mesh.castShadow = true; this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.root.add(this.mesh);
    // leaves: pairs along the vine (alternating sides), fluttering with the swing speed; a little bunch at the tuft
    const lg: THREE.BufferGeometry[] = [], flut = Math.min(1, Math.abs(S.vel) * 30);
    const spots = [0.16, 0.3, 0.44, 0.58, 0.7];
    spots.forEach((u, i) => {
      const p = curve.getPointAt(u * 0.86), T = curve.getTangentAt(u * 0.86), sd = i % 2 ? 1 : -1;
      const R = new THREE.Vector3().crossVectors(T, new THREE.Vector3(0, 0, 1)).normalize().multiplyScalar(sd);
      const tilt = 0.55 + 0.25 * Math.sin(f * 0.5 + i * 1.7) * flut;
      const dir = R.clone().multiplyScalar(Math.cos(tilt)).addScaledVector(T, Math.sin(tilt)), base = p.clone().addScaledVector(R, 0.024);
      lg.push(tint(leafGeo([base.x, base.y, base.z + 0.01], [dir.x, dir.y, dir.z], [0.15 * sd, 0.2, 1], 0.17 + 0.04 * ((i * 7) % 3)), i % 2 ? SP_PAL.leafA : "#5cbc5a"));
    });
    const tipP = Ln.tuft[Ln.tuft.length - 1];
    for (let k = 0; k < 4; k++) {
      const a = -1.2 + k * 0.8 + 0.3 * Math.sin(f * 0.4 + k) * flut, dir: V3 = add(mul(Ln.d, Math.cos(a)), mul(Ln.side, Math.sin(a)));
      lg.push(tint(leafGeo([tipP[0], tipP[1], tipP[2] - 0.01 * k], dir, [0, 0.1, 1], 0.11), k % 2 ? SP_PAL.leafB : SP_PAL.leafA));
    }
    this.leaves = new THREE.Mesh(merge(lg, true), pmat("paint", THREE.DoubleSide)); this.leaves.frustumCulled = false; this.leaves.castShadow = true; this.root.add(this.leaves);
  }
}
