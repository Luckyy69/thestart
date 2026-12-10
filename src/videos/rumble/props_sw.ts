// OWNER: agent b (props). The PROP MESHES of "Trapdoor Throat" (props.ts holds the contracts + the Props class):
//   JuiceGlass   a HUGE generic tumbler: clear blue-tinted glass walls (NOINK, fresnel rim), an inked glass lip ring + a thick inked base,
//                ORANGE juice with pulp flecks whose surface stays level in the world while the glass tips (Liquid, constant fill 0.7).
//   Jug          a generic glass jug of the same juice (handle, spout, juice at 0.6).
//   Plate        a white plate (blue rim) of three triangle sandwiches; Acorns: a tiny pile of acorns by the squirrel's spot.
//   MiniCrossing THE MINI LEVEL CROSSING: a coiled spring stalk out of BEAN's collar (behind his body card), a striped post, a white X
//                crossbuck (no words), two hooded round red lamps (LampHead, alternating on lampAt), a red/white striped BARRIER ARM on
//                an axle in front of his nose (rotating in the picture plane: side-on). Everything scales about the collar point (out).
//   Bottle       baby BEAN's generic bottle: a peach teat, a mint cap ring, a clear body with measuring ticks (NO numbers, no brand),
//                cream milk (Liquid, only drops) + little bubbles rising on each suck.
import * as THREE from "three";
import { ctex } from "../bridge/paint";
import { NOINK } from "../bridge/ink";
import { V3, SW_PAL } from "./story";
import { Batch, pmat, glassMat, cylY, sph } from "./body_mat";
import { tint, rbox } from "./body_kit";
import { Liquid, LampHead, crossbuck, stripeTex, INK } from "./body_swkit";

const UP = new THREE.Vector3(0, 1, 0);
const glassWalls = (r0: number, r1: number, h: number) => {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, 40, 1, true), glassMat("#dff2ff", 0.16, 0.62, "sw"));
  m.geometry.translate(0, h / 2, 0); m.layers.set(NOINK); m.renderOrder = 4; m.frustumCulled = false; return m;
};

// ---------------- THE JUICE GLASS ----------------
export class JuiceGlass {
  root = new THREE.Group(); juice: Liquid;
  constructor(public H: number, public R: number) {
    this.root.add(glassWalls(R * 0.9, R, H));
    const b = new Batch(0.3);
    const lip = new THREE.TorusGeometry(R, 0.0075, 8, 40); lip.rotateX(Math.PI / 2); lip.translate(0, H, 0); b.add(lip, "#cfeaff", "gloss");
    b.add(cylY(R * 0.9, 0.022, 0, 0.011, 0, 40, R * 0.92), "#cfeaff", "gloss");
    b.build(this.root, true);
    this.juice = new Liquid(R * 0.84, H * 0.92, SW_PAL.juice, SW_PAL.juiceHi, SW_PAL.juiceDk, 0.9);
    this.juice.mesh.position.y = 0.024; this.root.add(this.juice.mesh);
    // a painted highlight streak on the glass
    const hl = new THREE.Mesh(new THREE.PlaneGeometry(R * 0.22, H * 0.7), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55, depthWrite: false }));
    hl.position.set(-R * 0.55, H * 0.5, R * 0.86); hl.layers.set(NOINK); hl.renderOrder = 5; this.root.add(hl);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private v = new THREE.Vector3(); private q = new THREE.Quaternion();
  /** base centre (world), tilt (rad about +z), juice fill */
  set(P: V3, tilt: number, fill: number) {
    this.root.position.set(...P); this.root.rotation.set(0, 0, tilt); this.root.updateMatrixWorld();
    this.juice.mesh.updateMatrixWorld();
    this.juice.mesh.getWorldPosition(this.v); this.juice.mesh.getWorldQuaternion(this.q);
    this.juice.set(this.v, this.q, fill);
    // the Liquid set() writes its own transform: restore the local one under the root
    this.juice.mesh.position.set(0, 0.024, 0); this.juice.mesh.quaternion.identity();
  }
}

// ---------------- THE JUG ----------------
export class Jug {
  root = new THREE.Group(); juice: Liquid;
  constructor() {
    const H = 0.25, R = 0.075;
    const prof: [number, number][] = [[R * 0.85, 0], [R, 0.03], [R * 1.02, 0.12], [R * 0.86, 0.2], [R * 0.9, H]];
    const wall = new THREE.Mesh(new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 40), glassMat("#dff2ff", 0.16, 0.62, "sw"));
    wall.layers.set(NOINK); wall.renderOrder = 4; this.root.add(wall);
    const b = new Batch(0.3);
    const lip = new THREE.TorusGeometry(R * 0.9, 0.007, 8, 40); lip.rotateX(Math.PI / 2); lip.translate(0, H, 0); b.add(lip, "#cfeaff", "gloss");
    b.add(cylY(R * 0.85, 0.02, 0, 0.01, 0, 40), "#cfeaff", "gloss");
    const hd = new THREE.TorusGeometry(0.06, 0.013, 10, 24, Math.PI * 1.1); hd.rotateZ(-Math.PI * 0.55); hd.translate(-R - 0.02, 0.14, 0); b.add(hd, "#cfeaff", "gloss");
    const sp = new THREE.ConeGeometry(0.03, 0.05, 16, 1, true); sp.rotateZ(Math.PI / 2 + 0.6); sp.translate(R * 0.95, H - 0.01, 0); b.add(sp, "#cfeaff", "gloss", THREE.DoubleSide);
    b.build(this.root, true);
    this.juice = new Liquid(R * 0.8, 0.2, SW_PAL.juice, SW_PAL.juiceHi, SW_PAL.juiceDk, 0.9); this.juice.mesh.position.y = 0.022; this.root.add(this.juice.mesh);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  place(P: V3) {
    this.root.position.set(...P); this.root.rotation.y = -0.5; this.root.updateMatrixWorld();
    const v = new THREE.Vector3(), q = new THREE.Quaternion(); this.juice.mesh.getWorldPosition(v); this.juice.mesh.getWorldQuaternion(q);
    this.juice.set(v, q, 0.62); this.juice.mesh.position.set(0, 0.022, 0); this.juice.mesh.quaternion.identity();
  }
}

// ---------------- THE PLATE OF SANDWICHES + THE ACORNS ----------------
export const plateOfSandwiches = () => {
  const g = new THREE.Group(), b = new Batch(0.3);
  b.add(cylY(0.12, 0.014, 0, 0.007, 0, 40, 0.13), "#fbf8f0", "gloss");
  const rim = new THREE.TorusGeometry(0.115, 0.006, 6, 40); rim.rotateX(Math.PI / 2); rim.translate(0, 0.015, 0); b.add(rim, "#5a8ad8");
  const tri = (s: number) => { const sh = new THREE.Shape(); sh.moveTo(-s, -s * 0.6); sh.lineTo(s, -s * 0.6); sh.lineTo(0, s * 0.9); sh.closePath(); return sh; };
  const layer = (s: number, d: number, y: number, rot: number, x: number, z: number, hex: string) => {
    const e = new THREE.ExtrudeGeometry(tri(s), { depth: d, bevelEnabled: true, bevelSize: 0.004, bevelThickness: 0.003, bevelSegments: 2 });
    e.rotateX(-Math.PI / 2); e.rotateY(rot); e.translate(x, y, z); b.add(e, hex);
  };
  const S: [number, number, number, number][] = [[-0.035, 0.02, 0.4, 0], [0.04, 0.015, 2.5, 0], [0.0, -0.04, 4.4, 0.035]];
  for (const [x, z, rot, lift] of S) {
    layer(0.055, 0.014, 0.016 + lift, rot, x, z, "#f4dca8");
    layer(0.057, 0.006, 0.033 + lift, rot, x, z, "#7cc04a");
    layer(0.053, 0.006, 0.039 + lift, rot, x, z, "#f49ab0");
    layer(0.055, 0.014, 0.046 + lift, rot, x, z, "#f4dca8");
  }
  b.build(g, true); g.traverse((o) => { o.frustumCulled = false; }); return g;
};
export const acornPile = () => {
  const g = new THREE.Group(), b = new Batch(0.3);
  const one = (x: number, z: number, ry: number, lie: number) => {
    const nut = sph(0.018, 0, 0.02, 0, 0.85, 1.15, 0.85, 14), cap = sph(0.019, 0, 0.036, 0, 1.05, 0.55, 1.05, 14), st = cylY(0.0035, 0.014, 0, 0.05, 0, 6);
    for (const [geo, hex] of [[nut, "#c8783a"], [cap, "#7a5030"], [st, "#5a3a20"]] as [THREE.BufferGeometry, string][]) {
      geo.rotateZ(lie); geo.rotateY(ry); geo.translate(x, lie ? 0.003 : 0, z); b.add(geo, hex);
    }
  };
  one(0, 0, 0, 0); one(0.04, 0.012, 1.2, Math.PI / 2); one(-0.02, 0.035, 2.2, Math.PI / 2 + 0.2);
  b.build(g, true); g.traverse((o) => { o.frustumCulled = false; }); return g;
};

// ---------------- THE MINI LEVEL CROSSING ----------------
const springGeo = () => {
  class Helix extends THREE.Curve<THREE.Vector3> {
    constructor() { super(); }
    // (QA-A fix 9b) a FAT golden coil (4.5 big loops, a chunky wire): it reads as a spring at phone size, never a pen scribble
    getPoint(u: number, o = new THREE.Vector3()) { const a = u * Math.PI * 2 * 4.5, r = 0.05 * Math.min(1, u / 0.06 + 0.35, (1 - u) / 0.06 + 0.35); return o.set(u, r * Math.cos(a), r * Math.sin(a)); }
  }
  return new THREE.TubeGeometry(new Helix(), 300, 0.016, 10, false);
};
export class MiniCrossing {
  root = new THREE.Group();
  private spring: THREE.Mesh; private foot: THREE.Mesh; private post: THREE.Mesh; private top = new THREE.Group(); private arm = new THREE.Group(); private axle: THREE.Mesh; private lamps: LampHead;
  constructor() {
    this.spring = new THREE.Mesh(springGeo(), new THREE.MeshPhongMaterial({ color: "#ffc83a", emissive: new THREE.Color(0.32, 0.2, 0.02), shininess: 90, specular: new THREE.Color(1, 0.95, 0.8) })); this.root.add(this.spring);
    // the post's foot cap: the post visibly stands ON the spring's end
    this.foot = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, 0.04, 16), new THREE.MeshLambertMaterial({ color: "#3a3440" })); this.root.add(this.foot);
    const pg = new THREE.CylinderGeometry(0.011, 0.013, 1, 12); pg.translate(0, 0.5, 0);
    this.post = new THREE.Mesh(pg, new THREE.MeshLambertMaterial({ map: stripeTex("minipost", 128, 512, 3), emissive: new THREE.Color(0.3, 0.3, 0.3) })); this.root.add(this.post);
    // the top: the crossbuck over the lamp head (local origin = the lamp head centre)
    const X = crossbuck(0.17); X.position.set(0, 0.1, 0.004); this.top.add(X);
    this.lamps = new LampHead(0.026, "mini", 8); this.top.add(this.lamps.root);
    this.root.add(this.top);
    // the barrier arm (local origin = the pivot; DOWN = along -x)
    const ab = new Batch(0.3);
    ab.add(rbox(0.075, 0.05, 0.03, 0.008).translate(0.045, 0, 0), "#26202a");                        // the counterweight
    ab.add(cylY(0.016, 0.04, 0, 0, 0, 16).rotateX(Math.PI / 2), "#3a3440");                          // the hub
    ab.build(this.arm, true);
    const bar = new THREE.Mesh(new THREE.BoxGeometry(1, 0.03, 0.012), new THREE.MeshLambertMaterial({ map: stripeTex("miniarm", 1024, 64, 11, "#e0242a", 6), emissive: new THREE.Color(0.32, 0.32, 0.32), emissiveMap: stripeTex("miniarm", 1024, 64, 11, "#e0242a", 6) }));
    bar.name = "bar"; this.arm.add(bar);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 0.4, 0.3), toneMapped: false })); tip.name = "tip"; this.arm.add(tip);
    this.root.add(this.arm);
    this.axle = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 1, 8), pmat("chrome", THREE.FrontSide, 0.25)); this.root.add(this.axle);
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = false; });
  }
  private a = new THREE.Vector3(); private b = new THREE.Vector3();
  /** base (collar), foot (post foot), lampC (the lamp head centre), pivot (the arm hub, in front of the nose plane), armLen, arm (rad),
   *  lamp (-1/+1), s (the spring-out scale about the base) */
  set(base: V3, foot: V3, lampC: V3, pivot: V3, armLen: number, arm: number, lamp: number, s: number, swingBack = false) {
    this.root.visible = s > 0.003;
    if (!this.root.visible) return;
    const B = new THREE.Vector3(...base), S = (p: V3) => new THREE.Vector3(...p).sub(B).multiplyScalar(s).add(B);
    const Fp = S(foot), Lc = S(lampC), Pv = S(pivot);
    // the spring: base -> foot
    this.a.copy(Fp).sub(B); const len = this.a.length();
    this.spring.position.copy(B); this.spring.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), this.a.clone().normalize()); this.spring.scale.set(len, s, s);
    this.foot.position.copy(Fp); this.foot.scale.setScalar(s);
    // the post: foot -> just above the lamp head
    this.b.set(Fp.x, Fp.y, Fp.z); const ph = Lc.y - Fp.y + 0.02 * s;
    this.post.position.copy(this.b); this.post.scale.set(s, Math.max(0.001, ph), s);
    this.top.position.copy(Lc); this.top.scale.setScalar(s); this.lamps.set(lamp, 0);
    // the axle from the post (at the pivot height) to the arm hub
    const Ax = new THREE.Vector3(Fp.x, Pv.y, Fp.z), d = Pv.clone().sub(Ax), dl = d.length();
    this.axle.position.copy(Ax).addScaledVector(d, 0.5); this.axle.quaternion.setFromUnitVectors(UP, d.clone().normalize()); this.axle.scale.set(s, Math.max(0.001, dl), s);
    // the arm
    // (QA-A B22) facing the lens the arm swings BACK (about the vertical) instead of up: it never sweeps across his face + hair
    this.arm.position.copy(Pv); if (swingBack) this.arm.rotation.set(0, -arm, 0); else this.arm.rotation.set(0, 0, -arm); this.arm.scale.setScalar(s);
    const bar = this.arm.getObjectByName("bar")!, tip = this.arm.getObjectByName("tip")!;
    bar.scale.x = armLen; bar.position.x = -armLen / 2; tip.position.x = -armLen;
  }
}

// ---------------- THE BABY BOTTLE ----------------
const tickTex = () => { const t = ctex("sw_bottleticks", 256, 512, (g) => {
  g.clearRect(0, 0, 256, 512); g.strokeStyle = "rgba(60,110,190,0.85)"; g.lineCap = "round";
  g.strokeStyle = "rgba(90,150,220,0.8)";
  for (let i = 0; i < 4; i++) { const y = 110 + i * 90; g.lineWidth = 12; g.beginPath(); g.moveTo(40, y); g.lineTo(i % 2 ? 80 : 100, y); g.stroke(); }
  // a little yellow star decal (generic, no brand)
  g.save(); g.translate(170, 260); g.beginPath();
  for (let k = 0; k < 10; k++) { const r = k % 2 ? 22 : 52, a = -Math.PI / 2 + (k * Math.PI) / 5; g.lineTo(r * Math.cos(a), r * Math.sin(a)); }
  g.closePath(); g.fillStyle = "#ffd83a"; g.fill(); g.lineWidth = 8; g.strokeStyle = "#241726"; g.stroke(); g.restore();
}); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; };
export class Bottle {
  root = new THREE.Group(); milk: Liquid; private bubbles: THREE.InstancedMesh;
  static TEAT = 0.05; static COLLAR = 0.03; static BODY = 0.12; static R = 0.042;
  constructor() {
    const T = Bottle.TEAT, Cl = Bottle.COLLAR, Bd = Bottle.BODY, R = Bottle.R;
    // the teat (tip at the origin, the bottle along +y)
    const tp: [number, number][] = [[0, 0], [0.008, 0.0015], [0.0125, 0.008], [0.013, 0.016], [0.012, 0.021], [0.017, 0.027], [0.03, 0.035], [0.04, 0.043], [0.044, T]];
    const tg = new THREE.LatheGeometry(tp.map(([r, y]) => new THREE.Vector2(r, y)), 28); tint(tg, SW_PAL.teat);
    const tm = new THREE.Mesh(tg, pmat("gloss", THREE.FrontSide, 0.3)); this.root.add(tm);
    const b = new Batch(0.32);
    b.add(cylY(R * 1.14, Cl, 0, T + Cl / 2, 0, 32), "#9ad8d0", "gloss");
    const ring = new THREE.TorusGeometry(R * 1.12, 0.005, 8, 32); ring.rotateX(Math.PI / 2); ring.translate(0, T + Cl * 0.5, 0); b.add(ring, "#7ac0b8", "gloss");
    b.add(cylY(R * 1.02, 0.012, 0, T + Cl + Bd + 0.006, 0, 32), "#f4f8ff", "gloss");          // the base
    b.build(this.root, true);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(R, R, Bd, 40, 1, true), glassMat("#cfe8ff", 0.3, 0.7, "swb"));
    wall.geometry.translate(0, Bd / 2, 0); wall.layers.set(NOINK); wall.renderOrder = 4; wall.position.y = T + Cl; this.root.add(wall);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(R * 0.25, Bd * 0.75), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.6, depthWrite: false }));
    sh.position.set(-R * 0.5, T + Cl + Bd * 0.5, R * 0.87); sh.layers.set(NOINK); sh.renderOrder = 6; this.root.add(sh);
    const ticks = new THREE.Mesh(new THREE.CylinderGeometry(R * 1.015, R * 1.015, Bd * 0.86, 24, 1, true, -1.1, 2.2), new THREE.MeshBasicMaterial({ map: tickTex(), transparent: true, depthWrite: false, toneMapped: false }));
    ticks.position.y = T + Cl + Bd * 0.5; ticks.layers.set(NOINK); ticks.renderOrder = 5; this.root.add(ticks);
    this.milk = new Liquid(R * 0.88, Bd * 0.96, SW_PAL.milk, "#ffffff", "#e6dccb", 0);
    this.root.add(this.milk.mesh);
    this.bubbles = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.85, toneMapped: false }), 6);
    this.bubbles.layers.set(NOINK); this.bubbles.renderOrder = 5; this.root.add(this.bubbles);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private v = new THREE.Vector3(); private q = new THREE.Quaternion(); private m4 = new THREE.Matrix4();
  /** tip (world), dir (unit, tip -> base), level (the milk fill), bub (0..1 bubble phase per suck, < 0 = none) */
  set(tip: V3, dir: THREE.Vector3, level: number, f: number, bubbling: boolean) {
    this.root.position.set(...tip); this.root.quaternion.setFromUnitVectors(UP, dir); this.root.updateMatrixWorld();
    const y0 = Bottle.TEAT + Bottle.COLLAR + 0.002;
    this.milk.mesh.position.set(0, y0, 0); this.milk.mesh.quaternion.identity(); this.milk.mesh.updateMatrixWorld();
    this.milk.mesh.getWorldPosition(this.v); this.milk.mesh.getWorldQuaternion(this.q); this.milk.set(this.v, this.q, level);
    this.milk.mesh.position.set(0, y0, 0); this.milk.mesh.quaternion.identity();
    // bubbles: born at the teat end on each suck (period 10), rising along the bottle; only below the milk surface
    for (let k = 0; k < 6; k++) {
      const age = (((f + k * 5) % 30) + 30) % 30 / 30, along = y0 + 0.01 + age * Bottle.BODY * 0.8, side = 0.012 * Math.sin(k * 2.1 + age * 6);
      this.v.set(side, along, 0.012 * Math.cos(k * 1.7)).applyMatrix4(this.root.matrixWorld);
      const r = bubbling && this.v.y < this.milk.level - 0.006 ? 0.0035 + 0.003 * (k % 3) / 2 : 0;
      this.m4.makeScale(r, r, r).setPosition(side, along, 0.012 * Math.cos(k * 1.7)); this.bubbles.setMatrixAt(k, this.m4);
    }
    this.bubbles.instanceMatrix.needsUpdate = true;
  }
}
export { INK };
