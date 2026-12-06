// OWNER: agent b (interior). THE GAG MACHINES of "Puppet Fingers" (pure functions of (id, t); place = SHOTS[id - 1].place). Technique:
// weight's body_mat Batch (vertex-coloured merged painted parts, a self-glow so they read in the dark "spot" look) + nostril's side-on
// lab lever. Everything in WORLD coordinates (the theatre group stays at the origin).
//   THE STRINGS (= the TENDONS, the hero): five ivory strings EXACTLY along story stringPath(i, id, t) (bar -> [knot] -> puppet ring),
//     1.6 cm thick (>= 4 px at 1080 wide in C4wide), NOINK with their own painted ink edge (the ink pass would turn a thin rope into a
//     black line), plus the PALM helper's short string (palmString). No sun shadows (no stripes across faces).
//   THE KNOT (shots 8-9 ONLY): a BIG fat red cartoon BOW (two puffy lobes with dark loop holes, two notched tails, a knot) ~0.3 m wide at
//     knotAt(id, t), jerking + wobbling on tiedAt.tug.
//   THE TANGLE (shot 9: 846-858 winding on, held): a scribbly ball of ivory string loops round the RING puppet (knees -> shoulders, an
//     ellipsoid rx = r, ry = 0.82 r (its centre 4.5 cm below c), rz = 0.72 r at tangleAt.c): it WINDS ON (the tube's draw range grows from the top), never pops;
//     its face (above the shoulders) stays clear.
//   THE BIG LEVER: a riveted iron pivot box on the house floor at LEVER_PIVOT, a toothed brass ratchet QUADRANT (footlights icon at the
//     up end, spotlight icon at the thrown end, a curved throw arrow), a steel arm + a FAT RED KNOB at the grip (LEVER_LEN), swinging in
//     the picture plane on leverAngle; the arm runs 8 cm BEHIND the stagehand's card plane (his hands cover the knob; the shaft never
//     crosses his face); a jolt on the CLUNK (469).
//   THE SPOTLIGHT: a big theatre spot (enamel drum, brass bands, a lens, four barn doors, cooling-vent slits, a yoke on a stem + a pipe
//     clamp back to the proscenium column at SPOT_L) hung 0.3 m in FRONT of the column (SPOT_AT); it pans + tilts onto spotAim; its
//     lens, vents + a halo glow on stageAt.spot (the frame-pair bang-on 469-473 is in stageAt.spot).
//   THE FOOTLIGHTS: nine brass shell hoods along the stage front (x +-1.4) with warm bulbs + halos on stageAt.foot (die 469-475).
// Generic, no logos or brands. frustumCulled = false on everything.
import * as THREE from "three";
import {
  SHOTS, THEATRE, V3, Place, FPS, LEVER_PIVOT, LEVER_LEN, LEVER_UP, LEVER_THROWN, SPOT_L, STAGE_FRONT, STAGE_Y, PUP_X, PUP_Z, PUP_H, RING, N_FINGERS, FG_PAL,
  stageAt, tiedAt, leverAngle, stringPath, palmString, pupSoles, knotAt, inTheatre, inKnot,
} from "./story";
import { applyDbg, rbox, wig } from "./body_kit";
import { Batch, cylY, cylZ, cylX, sph, rod3, tmat, glowSprite, torusZ } from "./body_mat";
import { twoTone } from "../bridge/shade";
import { NOINK } from "../bridge/ink";
import { leverPlateTex } from "./body_fgart";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const TAU = Math.PI * 2;
// ---------------- CONTRACTS (world metres) ----------------
/** THE LEVER: its pivot (world). The arm is drawn through story leverGrip(id, t) (the stagehand's hands), 8 cm behind its plane. */
export const LEVER_AT: V3 = at(THEATRE, ...LEVER_PIVOT);
/** THE SPOTLIGHT drum centre (world): hung 0.3 m IN FRONT of SPOT_L (the clamp on the proscenium column) so the drum never sinks into
 *  the column; spotAim = where its beam lands (the stage centre swinging onto the RING puppet with stageAt.aim); spotLens = the lens
 *  centre (lightfx starts the beam here) */
export const SPOT_AT: V3 = at(THEATRE, SPOT_L[0], SPOT_L[1], SPOT_L[2] + 0.3);
export const SPOT_DRUM = { r: 0.17, len: 0.44 };
export const spotAim = (id: number, t: number): V3 => {
  const a = stageAt(id, t).aim, x = PUP_X[RING] * a;
  return at(THEATRE, x, STAGE_Y + 0.5, PUP_Z); // (QA fix A8) the ring puppet's CHEST (below the TENDONS board)
};
export const spotLens = (id: number, t: number): V3 => {
  const A = spotAim(id, t), S = SPOT_AT, d = Math.hypot(A[0] - S[0], A[1] - S[1], A[2] - S[2]), k = SPOT_DRUM.len / 2 + 0.008;
  return [S[0] + ((A[0] - S[0]) / d) * k, S[1] + ((A[1] - S[1]) / d) * k, S[2] + ((A[2] - S[2]) / d) * k];
};
/** THE FOOTLIGHTS row centre (world, along the stage front) */
export const FOOT_AT: V3 = at(THEATRE, 0, STAGE_Y + 0.04, STAGE_FRONT - 0.06);
/** THE TANGLE (shot 9): its centre (world: the RING puppet's middle), r (m: its half-width; it whips in from 0.55 to 1 of full size),
 *  k (0..1 wound on) at (id, t). Its top is at about c.y + 0.68 r (the shoulders): the face stays clear. */
export const TANGLE_R = 0.27 * 1.3; // (QA-B) scaled with the 1.3x puppets
export const tangleAt = (id: number, t: number): { c: V3; r: number; k: number } => {
  const k = tiedAt(id, t).tangle, S = pupSoles(RING, id, t);
  return { c: at(S, 0, PUP_H[RING] * 0.42, 0.02), r: k > 0 ? TANGLE_R * (0.55 + 0.45 * k) : 0, k };
};

// ---------------- materials ----------------
/** the STRING material: ivory, lit two-tone, a self-glow (reads in the dark spot look), a painted ink EDGE (fresnel), NOINK */
const SMC = new Map<string, THREE.MeshPhongMaterial>();
const stringMat = (hex: string) => {
  const hit = SMC.get(hex);
  if (hit) return hit;
  const m = twoTone(new THREE.MeshPhongMaterial({ color: hex, specular: new THREE.Color(0.3, 0.29, 0.27), shininess: 40, emissive: new THREE.Color(hex).multiplyScalar(0.3) }));
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    sh.fragmentShader = sh.fragmentShader.replace("#include <dithering_fragment>", `#include <dithering_fragment>
      { float nv = abs(dot(normalize(normal), normalize(vViewPosition)));
        float e = 1.0 - smoothstep(0.5, 0.72, nv);
        gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.012, 0.008, 0.012), e * 0.95); }`);
  };
  m.customProgramCacheKey = () => "fgString1";
  SMC.set(hex, m); return m;
};
const emiMat = (hex: string) => twoTone(new THREE.MeshPhongMaterial({ color: hex, emissive: new THREE.Color(hex), emissiveIntensity: 0, specular: new THREE.Color(0.6, 0.6, 0.6), shininess: 80 }));
const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });

// ===================================================================== THE STRINGS
const STR_R = 0.013; // (QA fix B14, GLOBAL) thicker strings: >= 4 px at 1080 wide in the wides, ink edges readable
class Strings {
  root = new THREE.Group();
  private segs: THREE.Mesh[] = []; private joints: THREE.Mesh[] = [];
  private unit = new THREE.CylinderGeometry(1, 1, 1, 10, 1, true); private ball = new THREE.SphereGeometry(1, 10, 8);
  private up = new THREE.Vector3(0, 1, 0); private d = new THREE.Vector3();
  constructor() {
    const m = stringMat(FG_PAL.string);
    for (let i = 0; i < 2 * N_FINGERS + 1; i++) { const s = new THREE.Mesh(this.unit, m); s.layers.set(NOINK); this.root.add(s); this.segs.push(s); }
    for (let i = 0; i < N_FINGERS; i++) { const j = new THREE.Mesh(this.ball, m); j.layers.set(NOINK); this.root.add(j); this.joints.push(j); }
    fin(this.root);
  }
  private seg(m: THREE.Mesh, a: V3, b: V3, r: number) {
    this.d.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); const l = this.d.length();
    m.visible = l > 1e-4; if (!m.visible) return;
    m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.scale.set(r, l, r);
    m.quaternion.setFromUnitVectors(this.up, this.d.normalize());
  }
  update(id: number, t: number) {
    let n = 0, nj = 0;
    for (let i = 0; i < N_FINGERS; i++) {
      const P = stringPath(i, id, t);
      for (let j = 0; j + 1 < P.length; j++) this.seg(this.segs[n++], P[j], P[j + 1], STR_R);
      for (let j = 1; j + 1 < P.length; j++) { const J = this.joints[nj++]; J.visible = true; J.position.set(...P[j]); J.scale.setScalar(STR_R); }
    }
    if (!inKnot(id)) { const [pa, pb] = palmString(id, t); this.seg(this.segs[n++], pa, pb, STR_R * 0.75); } // (QA-B fix C20) the helper is out of shots 8-9
    for (; n < this.segs.length; n++) this.segs[n].visible = false;
    for (; nj < this.joints.length; nj++) this.joints[nj].visible = false;
  }
}

// ===================================================================== THE KNOT (the big red bow)
class Bow {
  root = new THREE.Group();
  constructor() {
    const B = new Batch(0.38), red = FG_PAL.knot, dk = "#8a0c1c";
    const ex = (s: THREE.Shape, depth: number, bev: number) => {
      const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bev, bevelSize: bev * 0.85, bevelSegments: 3, curveSegments: 18 });
      g.translate(0, 0, -depth / 2); g.computeVertexNormals(); return g;
    };
    for (const sx of [-1, 1]) {
      // a puffy lobe (the loop), pinched at the knot
      const L = new THREE.Shape();
      L.moveTo(sx * 0.02, 0.005);
      L.bezierCurveTo(sx * 0.05, 0.1, sx * 0.15, 0.115, sx * 0.148, 0.035);
      L.bezierCurveTo(sx * 0.145, -0.04, sx * 0.07, -0.06, sx * 0.02, -0.01);
      L.lineTo(sx * 0.02, 0.005);
      B.add(ex(L, 0.04, 0.016), red, "gloss");
      // the loop's dark opening + a fold crease
      B.add(sph(1, sx * 0.083, 0.03, 0.037, 0.034, 0.022, 0.006, 14), dk, "gloss");
      B.add(rod3([sx * 0.03, 0.0, 0.035], [sx * 0.1, -0.03, 0.03], 0.005, 6), dk, "paint");
      // a notched tail
      const T = new THREE.Shape();
      T.moveTo(sx * 0.004, -0.012); T.lineTo(sx * 0.04, -0.018); T.lineTo(sx * 0.115, -0.175); T.lineTo(sx * 0.085, -0.158);
      T.lineTo(sx * 0.062, -0.19); T.lineTo(sx * -0.004, -0.035); T.lineTo(sx * 0.004, -0.012);
      B.add(ex(T, 0.014, 0.007).translate(0, 0, -0.008), red, "gloss");
      // a shine on the lobe
      B.add(sph(1, sx * 0.115, 0.07, 0.04, 0.018, 0.01, 0.004, 10), "#ffb8b8", "gloss");
    }
    B.add(rbox(0.062, 0.072, 0.07, 0.024), "#c8182a", "gloss");          // the knot itself
    B.add(sph(1, -0.012, 0.016, 0.036, 0.012, 0.008, 0.003, 10), "#ffc8c8", "gloss");
    B.build(this.root, true);
    fin(this.root);
  }
}

// ===================================================================== THE TANGLE (a ball of string loops)
class Tangle {
  root = new THREE.Group(); private mesh: THREE.Mesh; private segs = 2600; private radial = 6;
  constructor() {
    // a smooth random walk of a direction on the sphere (rotating about a drifting axis): a scribbly ball of yarn, ~20 loops
    const pts: THREE.Vector3[] = [], N = 1100, h = (k: number) => { const x = Math.sin(k * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x) - 0.5; };
    const d = new THREE.Vector3(0.15, 1, 0.35).normalize(), ax = new THREE.Vector3(1, 0.1, 0.2).normalize(), q = new THREE.Quaternion();
    for (let i = 0; i <= N; i++) {
      const s = i / N, rad = 0.86 + 0.1 * Math.sin(s * 37 + 0.5) + 0.06 * Math.sin(s * 91);
      pts.push(new THREE.Vector3(d.x * TANGLE_R * rad, d.y * TANGLE_R * 0.82 * rad - 0.045, d.z * TANGLE_R * 0.72 * rad));
      ax.x += 0.35 * h(i * 1.3); ax.y += 0.35 * h(i * 2.7 + 5); ax.z += 0.35 * h(i * 0.9 + 11); ax.sub(d.clone().multiplyScalar(ax.dot(d))).normalize();
      q.setFromAxisAngle(ax, 0.115); d.applyQuaternion(q).normalize();
    }
    // it starts near the top (where the ring string comes down) and winds on from there
    const g = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), this.segs, 0.0075, this.radial, false);
    this.mesh = new THREE.Mesh(g, stringMat(FG_PAL.string)); this.mesh.layers.set(NOINK); this.root.add(this.mesh);
    fin(this.root);
  }
  update(c: V3, r: number, k: number) {
    this.root.visible = k > 0.003; if (!this.root.visible) return;
    this.root.position.set(...c); this.root.scale.setScalar(r / TANGLE_R);
    this.mesh.geometry.setDrawRange(0, Math.max(1, Math.floor(this.segs * Math.min(1, k * 1.04))) * this.radial * 6);
  }
}

// ===================================================================== THE BIG LEVER
const ARM_DZ = -0.08;                                   // the arm plane, behind the stagehand's card (LEVER_PIVOT z)
const QA0 = -1.08, QA1 = 0.72;                          // the quadrant's fan (rad from vertical)
class Lever {
  root = new THREE.Group(); private arm = new THREE.Group(); private all = new THREE.Group();
  constructor() {
    const [px, py, pz] = LEVER_AT, az = pz + ARM_DZ, A = this.all; this.root.add(A);
    const B = new Batch(0.32), iron = "#3e5262", ironDk = "#2a3844";
    // the riveted pivot box on the floor (its front 6 cm behind the arm)
    const bz = az - 0.06, bd = 0.3, bzc = bz - bd / 2;
    B.add(rbox(0.56, py + 0.05, bd, 0.035).translate(px, (py + 0.05) / 2, bzc), iron, "paint");
    B.add(rbox(0.64, 0.06, bd + 0.08, 0.02).translate(px, 0.03, bzc), ironDk, "paint");                  // its foot plate
    for (const sx of [-1, 1]) for (const yy of [0.09, 0.2, 0.31, 0.42]) B.add(sph(0.014, px + sx * 0.235, yy, bz + 0.004, 1, 1, 0.6, 8), "#e2b04a", "brass");
    for (const xx of [-0.12, 0, 0.12]) B.add(sph(0.014, px + xx, 0.08, bz + 0.004, 1, 1, 0.6, 8), "#e2b04a", "brass");
    B.add(rbox(0.3, 0.12, 0.012, 0.02).translate(px, 0.22, bz + 0.004), "#f0c84a", "paint");            // a hazard plate
    for (const xx of [-0.1, -0.03, 0.04, 0.11]) B.add(rbox(0.03, 0.12, 0.004, 0.002).rotateZ(0.6).translate(px + xx, 0.22, bz + 0.011), "#241726", "paint");
    // the quadrant: an iron sector backing + the painted plate in front of it
    const S = new THREE.Shape(), R = 0.56, ang = (a: number) => Math.PI / 2 - a;
    S.moveTo(0, 0); S.absarc(0, 0, R, ang(QA1), ang(QA0), false); S.lineTo(0, 0);
    const back = new THREE.ExtrudeGeometry(S, { depth: 0.022, bevelEnabled: false, curveSegments: 40 });
    B.add(back.translate(px, py, bz + 0.005), ironDk, "paint");
    const plate = new THREE.Mesh(new THREE.CircleGeometry(R, 64, ang(QA1), QA1 - QA0), tmat(leverPlateTex(QA0, QA1, LEVER_UP, LEVER_THROWN), "gloss", 0.32));
    plate.position.set(px, py, bz + 0.033); plate.receiveShadow = true; A.add(plate);
    // the hub through the plate
    B.add(cylZ(0.08, az + 0.04 - bz, px, py, (az + 0.04 + bz) / 2, 28), "#c8923a", "brass");
    B.add(cylZ(0.045, 0.02, px, py, az + 0.05, 18), "#f0c860", "brass");
    B.build(A);
    // the arm: a steel shaft, a collar, a ratchet release rod, THE FAT RED KNOB (its centre exactly at LEVER_LEN)
    const M = this.arm; M.position.set(px, py, az); A.add(M);
    const Ba = new Batch(0.34), KR = 0.088;
    Ba.add(cylY(0.03, LEVER_LEN - 0.08, 0, (LEVER_LEN - 0.08) / 2, 0, 16, 0.024), "#b8c4cc", "chrome");
    Ba.add(cylY(0.04, 0.05, 0, LEVER_LEN - 0.17, 0, 16), "#2a3844", "paint");
    Ba.add(rod3([0.045, 0.2, 0], [0.045, LEVER_LEN - 0.2, 0], 0.011, 8), "#8a969e", "chrome");
    Ba.add(rbox(0.05, 0.03, 0.04, 0.01).translate(0.035, LEVER_LEN - 0.2, 0), "#2a3844", "paint");
    Ba.add(rbox(0.05, 0.05, 0.04, 0.012).translate(0.03, 0.2, 0), "#2a3844", "paint");
    Ba.add(sph(KR, 0, LEVER_LEN, 0, 1, 1, 1, 28), FG_PAL.lever, "gloss");
    Ba.add(sph(0.026, -0.03, LEVER_LEN + 0.032, 0.06, 1, 0.7, 0.5, 10), "#ffd0d0", "gloss");
    Ba.build(M);
    fin(this.root);
  }
  update(id: number, t: number) {
    this.arm.rotation.z = -leverAngle(id, t);
    const f = t * FPS, j = id === 5 && f >= 469 && f < 490 ? wig((f - 469) / FPS, 34, 0.09) : 0;
    this.all.position.set(0.006 * j, 0.004 * Math.abs(j), 0);
  }
}

// ===================================================================== THE SPOTLIGHT
class Spot {
  root = new THREE.Group(); private yoke = new THREE.Group(); private drum = new THREE.Group();
  private lens: THREE.MeshPhongMaterial; private vent: THREE.MeshPhongMaterial; private halo: THREE.Sprite; private halo2: THREE.Sprite;
  constructor() {
    const [sx, sy, sz] = SPOT_AT, R = SPOT_DRUM.r, Lh = SPOT_DRUM.len / 2;
    // the mount: a stem up from the yoke, a pipe back to a clamp plate on the proscenium column (SPOT_L)
    const B = new Batch(0.3), enamel = "#2a5a6e", brass = "#e2b04a", blk = "#2a2630";
    const top = sy + 0.38;
    B.add(cylY(0.026, top - (sy + 0.27), sx, (top + sy + 0.27) / 2, sz, 12), blk, "paint");
    B.add(rod3([sx, top, sz], [sx, top, SPOT_L[2] - 0.02], 0.03, 12), "#8a969e", "chrome");
    B.add(sph(0.045, sx, top, sz, 1, 1, 1, 14), blk, "paint");
    B.add(rbox(0.2, 0.24, 0.04, 0.015).translate(sx, top, SPOT_L[2] - 0.01), blk, "paint");
    for (const dy of [-0.07, 0.07]) B.add(sph(0.016, sx, top + dy, SPOT_L[2] + 0.012, 1, 1, 0.6, 8), brass, "brass");
    B.build(this.root);
    // the yoke (pans about y): a U bracket hanging from the stem
    const Y = this.yoke; Y.position.set(sx, sy, sz); this.root.add(Y);
    const By = new Batch(0.3), yw = R + 0.045;
    By.add(rbox(2 * yw + 0.05, 0.035, 0.07, 0.012).translate(0, R + 0.09, 0), blk, "paint");
    for (const s of [-1, 1]) {
      By.add(rbox(0.03, R + 0.1, 0.07, 0.012).translate(s * yw, (R + 0.09) / 2, 0), blk, "paint");
      By.add(cylX(0.045, 0.03, s * (yw + 0.03), 0, 0, 18), brass, "brass");
    }
    By.add(cylY(0.024, 0.06, 0, R + 0.13, 0, 12), blk, "paint");
    By.build(Y);
    // the drum (tilts about x inside the yoke; its axis = local +z)
    const D = this.drum; Y.add(D);
    const Bd = new Batch(0.36);
    Bd.add(cylZ(R, 2 * Lh - 0.04, 0, 0, -0.01, 32), enamel, "gloss");
    Bd.add(sph(R, 0, 0, -Lh + 0.03, 1, 1, 0.55, 28), enamel, "gloss");                                   // the rounded back
    for (const z of [-Lh + 0.06, Lh - 0.05]) Bd.add(torusZ(R + 0.004, 0.014, 0, 0, z, 40, 10), brass, "brass");
    Bd.add(torusZ(R - 0.018, 0.026, 0, 0, Lh - 0.012, 40, 12), brass, "brass");                         // the lens bezel
    Bd.add(rod3([0, -R - 0.075, -Lh + 0.02], [0, -R - 0.075, -Lh + 0.16], 0.016, 10), blk, "paint");     // the back handle
    for (const z of [-Lh + 0.03, -Lh + 0.15]) Bd.add(rod3([0, -R + 0.01, z], [0, -R - 0.075, z], 0.012, 8), blk, "paint");
    // four barn doors hinged on the front rim, opened outward
    const doorL = 0.15;
    for (let k = 0; k < 4; k++) {
      const g = rbox(2 * R * 0.95, doorL, 0.01, 0.004);
      g.translate(0, doorL / 2, 0).rotateX(-0.62).translate(0, R + 0.005, Lh + 0.005).rotateZ((k * Math.PI) / 2);
      Bd.add(g, blk, "paint");
    }
    // the vent fins on top (their slits glow)
    for (const z of [-0.1, -0.02, 0.06]) Bd.add(rbox(0.16, 0.035, 0.02, 0.006).translate(0, R + 0.012, z), blk, "paint");
    Bd.build(D);
    this.vent = emiMat("#fff0c0");
    for (const z of [-0.06, 0.02]) { const v = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.012, 0.018), this.vent); v.position.set(0, R + 0.004, z); D.add(v); }
    this.lens = emiMat(FG_PAL.spot); this.lens.color.set("#d8e4e8");
    const ln = new THREE.Mesh(new THREE.CircleGeometry(R - 0.03, 32), this.lens); ln.position.set(0, 0, Lh + 0.006); D.add(ln);
    this.halo = glowSprite("fg_spothalo", "rgba(255,250,225,1)", "rgba(255,226,160,0.45)"); this.halo.position.set(0, 0, Lh + 0.06); D.add(this.halo);
    this.halo2 = glowSprite("fg_spothalo2", "rgba(255,240,200,0.7)", "rgba(255,210,140,0.2)"); this.halo2.position.set(0, 0, Lh + 0.02); D.add(this.halo2);
    // (QA fix A8) the fixture sits ON the spot sun's axis (the light comes out of it): it must not shadow its own pool
    this.root.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = false; });
    fin(this.root);
  }
  update(id: number, t: number) {
    const S = stageAt(id, t), A = spotAim(id, t), [sx, sy, sz] = SPOT_AT;
    const dx = A[0] - sx, dy = A[1] - sy, dz = A[2] - sz, l = Math.hypot(dx, dy, dz);
    this.yoke.rotation.y = Math.atan2(dx, dz); this.drum.rotation.x = -Math.asin(dy / l);
    const on = S.spot;
    this.lens.emissiveIntensity = 2.6 * on; this.vent.emissiveIntensity = 2.2 * on;
    (this.halo.material as THREE.SpriteMaterial).opacity = on; this.halo.visible = on > 0.01; this.halo.scale.setScalar(0.62 + 0.08 * on);
    (this.halo2.material as THREE.SpriteMaterial).opacity = 0.8 * on; this.halo2.visible = on > 0.01; this.halo2.scale.setScalar(1.2);
  }
}

// ===================================================================== THE FOOTLIGHTS
const FOOT_N = 9, FOOT_HW = 1.4;
class Foot {
  root = new THREE.Group(); private bulb: THREE.MeshPhongMaterial; private halos: THREE.Sprite[] = []; private haloMat: THREE.SpriteMaterial;
  constructor() {
    const B = new Batch(0.3), fz = FOOT_AT[2], y0 = STAGE_Y, gold = "#e8b84a";
    const bulbs: THREE.BufferGeometry[] = [];
    const proto = glowSprite("fg_foothalo", "rgba(255,236,190,1)", "rgba(255,190,110,0.35)");
    this.haloMat = proto.material as THREE.SpriteMaterial;
    for (let k = 0; k < FOOT_N; k++) {
      const x = THEATRE[0] - FOOT_HW + (2 * FOOT_HW * k) / (FOOT_N - 1);
      // a brass shell hood (a quarter sphere: its convex back to the house, open toward the stage), on a little base
      const sh = new THREE.SphereGeometry(0.075, 9, 6, 0, Math.PI, 0, Math.PI / 2); sh.scale(1, 0.85, 0.9); sh.translate(x, y0 + 0.004, fz - 0.02);
      B.add(sh, gold, "brass", THREE.DoubleSide);
      B.add(rbox(0.17, 0.014, 0.08, 0.005).translate(x, y0 + 0.007, fz - 0.028), "#7a5a2a", "paint");
      bulbs.push(new THREE.SphereGeometry(0.026, 12, 8).translate(x, y0 + 0.03, fz - 0.045));
      const h = new THREE.Sprite(this.haloMat); h.layers.set(NOINK); h.renderOrder = 6; h.position.set(x, y0 + 0.035, fz - 0.06); this.root.add(h); this.halos.push(h);
    }
    B.build(this.root);
    this.bulb = emiMat(FG_PAL.foot); this.bulb.color.set("#fff0d0");
    this.root.add(new THREE.Mesh(merge3(bulbs), this.bulb));
    fin(this.root);
  }
  update(id: number, t: number) {
    const k = stageAt(id, t).foot;
    this.bulb.emissiveIntensity = 1.8 * k; this.haloMat.opacity = 0.85 * k;
    for (const h of this.halos) { h.visible = k > 0.01; h.scale.setScalar(0.3); }
  }
}
const merge3 = (gs: THREE.BufferGeometry[]) => {
  const P: number[] = [], N: number[] = [], I: number[] = [];
  let off = 0;
  for (const g of gs) {
    const p = g.getAttribute("position"), n = g.getAttribute("normal");
    for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); N.push(n.getX(i), n.getY(i), n.getZ(i)); }
    for (let i = 0; i < g.index!.count; i++) I.push(g.index!.getX(i) + off);
    off += p.count;
  }
  const o = new THREE.BufferGeometry(); o.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); o.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); o.setIndex(I); return o;
};

export class Body {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { desk: new THREE.Group(), theatre: new THREE.Group() };
  private strings = new Strings(); private bow = new Bow(); private tangle = new Tangle(); private lever = new Lever(); private spot = new Spot(); private foot = new Foot();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.theatre.add(this.strings.root, this.bow.root, this.tangle.root, this.lever.root, this.spot.root, this.foot.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (!inTheatre(id)) return;
    this.strings.update(id, t);
    const K = tiedAt(id, t);
    this.bow.root.visible = inKnot(id) && K.knot > 0.5;
    if (this.bow.root.visible) {
      this.bow.root.position.set(...knotAt(id, t));
      this.bow.root.rotation.z = 0.1 * K.tug * Math.sin(K.heave * TAU * 2) + 0.03 * Math.sin(t * 2.1);
      this.bow.root.scale.setScalar(1 + 0.06 * K.tug);
    }
    const Tg = tangleAt(id, t); this.tangle.update(Tg.c, Tg.r, Tg.k);
    this.lever.update(id, t); this.spot.update(id, t); this.foot.update(id, t);
  }
}
