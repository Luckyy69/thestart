// OWNER: agent b (interior / props). THE CLOTHES-PEG RIG shared by the balcony's HERO PEG (props pegSt, ~0.18 m) and THE GIANT PEG of the
// head house (body giantPegAt, the same design x10): a chunky cartoon wooden clothes-peg in UNIT coordinates (the jaw tips at the origin,
// the peg's axis = local +x to the tail at x = 1, the two jaws separated along local y, the spring coil's axis = local z), scaled by the
// caller. Two pale-wood jaws (extruded side profiles with a gripping notch + a spring seat, painted grain), a steel spring coil at the
// pivot with its two arms lying on the jaws. set(open): the jaws pivot about the spring (open 0 = closed, 1 = wide open: the tips part).
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { twoTone } from "../bridge/shade";
import { HM_PAL } from "./story";

/** the spring pivot along the axis (unit) */
export const PEG_PIVOT = 0.52;
/** the jaws' maximum opening angle (rad, each jaw) */
const OPEN_MAX = 0.34;

const woodTex = () => {
  const t = ctex("hm_pegwood", 512, 512, (g, r) => {
    g.fillStyle = HM_PAL.peg; g.fillRect(0, 0, 512, 512);
    // long soft grain streaks along u (the peg's axis), a few darker knots' rings
    for (let i = 0; i < 46; i++) {
      const y = r() * 512, a = 0.08 + 0.14 * r(), w = 2 + 5 * r();
      g.strokeStyle = r() < 0.5 ? `rgba(168,120,58,${a})` : `rgba(255,236,196,${a * 1.2})`; g.lineWidth = w;
      g.beginPath(); g.moveTo(0, y);
      for (let x = 0; x <= 512; x += 32) g.lineTo(x, y + 6 * Math.sin(x / 70 + i) + 3 * Math.sin(x / 23 + i * 2));
      g.stroke();
    }
    for (let k = 0; k < 2; k++) {
      const cx = 120 + 260 * k, cy = 140 + 220 * k;
      for (let j = 1; j < 5; j++) { g.strokeStyle = `rgba(150,100,46,${0.28 - j * 0.04})`; g.lineWidth = 3; g.beginPath(); g.ellipse(cx, cy, 10 * j, 4 * j, 0, 0, Math.PI * 2); g.stroke(); }
    }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
};
const MATS = new Map<string, THREE.Material>();
const woodMat = (glow: number) => {
  const k = "w" + glow;
  let m = MATS.get(k);
  if (!m) {
    const map = woodTex();
    m = twoTone(new THREE.MeshPhongMaterial({ color: "#ffffff", map, specular: new THREE.Color(0.16, 0.15, 0.13), shininess: 26, emissive: new THREE.Color(glow, glow, glow), emissiveMap: map }));
    MATS.set(k, m);
  }
  return m;
};
const steelMat = () => {
  let m = MATS.get("s");
  if (!m) { m = twoTone(new THREE.MeshPhongMaterial({ color: HM_PAL.pegSpring, specular: new THREE.Color(1, 1, 1), shininess: 120, emissive: new THREE.Color("#3a4048") })); MATS.set("s", m); }
  return m;
};

/** the UPPER jaw's side profile (unit, closed pose; the lower jaw is its mirror): tip at x 0, tail at x 1 */
const jawShape = () => {
  const s = new THREE.Shape(), P = PEG_PIVOT;
  s.moveTo(0.0, 0.012);
  // the outer (top) edge: a rising nose, the flat back, the spring seat dip, the flared tail
  s.bezierCurveTo(0.0, 0.07, 0.05, 0.105, 0.13, 0.11);
  s.lineTo(P - 0.1, 0.112);
  s.quadraticCurveTo(P - 0.06, 0.112, P - 0.05, 0.088);
  s.quadraticCurveTo(P, 0.07, P + 0.05, 0.088);
  s.quadraticCurveTo(P + 0.06, 0.112, P + 0.1, 0.13);
  s.bezierCurveTo(0.8, 0.19, 0.93, 0.29, 0.985, 0.29);
  s.quadraticCurveTo(1.02, 0.27, 0.99, 0.22);
  // the inner edge: the tail gap (the levers flare apart behind the spring), the pivot hump, the gripping notch, the tip
  s.lineTo(P + 0.1, 0.035);
  s.quadraticCurveTo(P, 0.0, P - 0.1, 0.022);
  s.lineTo(0.3, 0.022);
  s.absarc(0.24, 0.014, 0.05, 0.1, Math.PI - 0.1, false);
  s.lineTo(0.06, 0.018);
  s.quadraticCurveTo(0.02, 0.006, 0.0, 0.012);
  return s;
};
let JAW: THREE.BufferGeometry | null = null;
const jawGeo = () => {
  if (JAW) return JAW;
  const W = 0.23;
  const g = new THREE.ExtrudeGeometry(jawShape(), { depth: W, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.014, bevelOffset: -0.014, bevelSegments: 3, curveSegments: 10 });
  g.translate(0, 0, -W / 2);
  // the grain along the axis: uv = (x, y) on the caps, (x|y, z) on the walls -> stretch along x
  const uv = g.getAttribute("uv") as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 1.1, uv.getY(i) * 2.2);
  g.computeVertexNormals();
  JAW = g; return g;
};
let COIL: THREE.BufferGeometry | null = null;
const coilGeo = () => {
  if (COIL) return COIL;
  const pts: THREE.Vector3[] = [], turns = 4, R = 0.086, Z = 0.1;
  for (let i = 0; i <= 120; i++) { const u = i / 120, a = u * turns * Math.PI * 2; pts.push(new THREE.Vector3(PEG_PIVOT + R * Math.cos(a), R * Math.sin(a), -Z + 2 * Z * u)); }
  COIL = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.018, 8, false);
  return COIL;
};
let ARM: THREE.BufferGeometry | null = null;
/** a spring arm lying on the upper jaw's back (from the coil toward the tip) */
const armGeo = () => {
  if (ARM) return ARM;
  const c = new THREE.CatmullRomCurve3([new THREE.Vector3(PEG_PIVOT, 0.086, 0.09), new THREE.Vector3(PEG_PIVOT - 0.07, 0.112, 0.06), new THREE.Vector3(PEG_PIVOT - 0.2, 0.122, 0.0), new THREE.Vector3(PEG_PIVOT - 0.27, 0.118, -0.02)]);
  ARM = new THREE.TubeGeometry(c, 24, 0.015, 8, false);
  return ARM;
};

export class PegRig {
  root = new THREE.Group();
  private up = new THREE.Group(); private lo = new THREE.Group();
  /** scale = the peg's length (m); glow = self-glow of the paint */
  constructor(scale: number, glow = 0.12, shadow = true) {
    const wood = woodMat(glow), steel = steelMat();
    for (const [g, sy] of [[this.up, 1], [this.lo, -1]] as [THREE.Group, number][]) {
      const j = new THREE.Mesh(jawGeo(), wood); j.scale.y = sy; j.castShadow = shadow; j.receiveShadow = true; g.add(j);
      const a = new THREE.Mesh(armGeo(), steel); a.scale.y = sy; a.castShadow = shadow; g.add(a);
      const a2 = a.clone(); a2.scale.z = -1; g.add(a2);
      g.position.x = PEG_PIVOT; for (const c of g.children) c.position.x = -PEG_PIVOT; // pivot at the spring
      this.root.add(g);
    }
    const coil = new THREE.Mesh(coilGeo(), steel); coil.castShadow = shadow; this.root.add(coil);
    this.root.scale.setScalar(scale);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  /** open 0..1 (the tips part); bite = an extra closed-pose angle (rad: something thick held in the jaws) */
  set(open: number, bite = 0) {
    const a = bite + OPEN_MAX * Math.max(-0.1, open);
    this.up.rotation.z = -a; this.lo.rotation.z = a;
  }
}
