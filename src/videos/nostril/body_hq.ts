// OWNER: agent b (interior). NOSE HQ's MACHINES (builders; each root is LOCAL to the HQ room: body.ts adds them to the HQ group, and a
// second set to the TILTED group). Technique: butterfly's FINAL body_hq (Batch + tmat, the side-on lever fix), blush's body_lever.
//   Bellows      a GIANT forge bellows: a stand, two pear-shaped honey-wood boards, a pleated leather accordion between them (one loft,
//                squashed in y), a brass nozzle into the tunnel (-z), brass studs, a crew-colour stripe, and a wooden GRIP bar on iron
//                straps on its INNER side: the grip is exactly body.ts bellowsHandle. The stroke is UP / DOWN in the picture plane.
//   PunchClock   the round brass factory clock "NOSE SHIFT" (cream face, bold ticks, the red SHIFT MARK at 1 o'clock), hands on
//                clockHands, the "NOSE / SHIFT" marquee plate above it, THE SHIFT WHISTLE piped off its top-right (a brass bell whistle
//                with a valve lever that KICKS up on hqAt.whistle while the whistle trembles).
//   ShiftSign    the lit green "ON SHIFT" box on two wall brackets: it FLIPS over about its horizontal axle (286-294: a flap flip with
//                a small overshoot) from the arrow pointing RIGHT to the arrow pointing LEFT.
//   Pillows      soft pink tufted cushions lining a tunnel (sides + arch, three rows deep): flat pads that INFLATE inward (a squashy
//                overshoot) until the gate is ~85 % closed, then breathe slowly.
//   Blinds       a roller blind over a gate: a brass housing above the arch, deep blue canvas that unrolls (its BOTTOM shows first, as
//                a real blind), a wooden bottom bar + pull ring; a small bounce as it lands.
//   LabLever     THE LAB LEVER: a giant wall KNIFE SWITCH on a hazard-bordered plate (a SUN icon by the up end, a FLASK icon by the
//                thrown end), a brass travel arc, copper jaws at both ends, the blade + a red ball handle swinging IN THE PICTURE PLANE.
//   Neon         "SMELL LAB": dark tubes on a navy board (unreadable) that warm up on frame PAIRS into a steady cyan glow + violet halo.
import * as THREE from "three";
import {
  V3, FPS, HQ_FRONT, CLOCK_L, CLOCK_R, SHIFTSIGN_L, SHIFTSIGN_W, SHIFTSIGN_H, WHISTLE_L, NEON_L, NEON_W, NEON_H, LABLEVER_L, LEVER_LEN,
  GATE_W, GATE_H, labLeverAng, NC_PAL,
} from "./story";
import { Batch, tmat, cylY, cylX, cylZ, sph, boxG, rod3, pmat } from "./body_mat";
import { rbox, TAU, wig, spr } from "./body_kit";
import { NOINK } from "../bridge/ink";
import {
  clockFaceTex, noseShiftTex, NSPLATE, onShiftTex, neonTubeTex, neonHaloTex, neonBoardTex, leverPlateTex, LEVER_PLATE, blindTex,
} from "./body_art";

export const noInk = (ms: THREE.Object3D[]) => { for (const m of ms) m.traverse((o) => o.layers.set(NOINK)); return ms; };
export const plane = (w: number, h: number, map: THREE.Texture, glow = 0.3, k: "matte" | "gloss" | "paint" = "matte", alphaTest = 0, side: THREE.Side = THREE.FrontSide) => {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), tmat(map, k, glow, { alphaTest, side })); m.frustumCulled = false; m.receiveShadow = true; return m;
};
const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
const WALL = HQ_FRONT;

// ===================================================================== THE BELLOWS
/** the pear outline of a bellows board (x across, y = toward the NOZZLE: the narrow end): points of a closed curve */
const pearPts = (sc = 1, n = 40): THREE.Vector2[] => {
  const P: THREE.Vector2[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, s = Math.sin(a), narrow = 1 - 0.5 * Math.max(0, s) ** 2;
    P.push(new THREE.Vector2(0.31 * Math.cos(a) * narrow * sc, (0.27 * s + 0.07 * Math.max(0, s) ** 3) * sc));
  }
  return P;
};
/** a flat board (pear) lying in xz, thickness d, its narrow end toward -z */
const boardGeo = (d: number) => {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pearPts()), { depth: d - 0.016, bevelEnabled: true, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2, curveSegments: 4 });
  g.rotateX(-Math.PI / 2); g.translate(0, 0.008, 0); return g;   // shape y -> world -z; spans y 0 .. d
};
/** the leather accordion: a loft of the pear outline over unit height, the pleats alternating out / in */
const accordionGeo = () => {
  const ring = pearPts(1, 40), L = 9, pos: number[] = [], idx: number[] = [];
  for (let k = 0; k < L; k++) {
    const v = k / (L - 1), s = k === 0 || k === L - 1 ? 0.92 : k % 2 ? 0.98 : 0.86;
    for (const p of ring) pos.push(p.x * s, v, -p.y * s);
  }
  const m = ring.length;
  for (let k = 0; k < L - 1; k++) for (let j = 0; j < m; j++) { const a = k * m + j, b = k * m + ((j + 1) % m), c = a + m, d = b + m; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
};
/** the bellows geometry contract (local to its base): bottom board top, the top board's rest + pressed heights, the grip */
// (QA fix A#3) a longer stroke (0.47 m: ~8 % of the wide frame) and a T-bar grip along x (reads side-on, not end-on)
export const BEL = { bot: 0.4, topRest: 0.95, travel: 0.47, board: 0.05, gripDx: 0.25, gripDy: 0.06, gripZ: 0.05 };
export class Bellows {
  root = new THREE.Group();
  private top = new THREE.Group(); private leather: THREE.Mesh;
  /** side: "L" | "R" (the grip on the INNER side: toward x = 0 in HQ) */
  constructor(readonly side: "L" | "R") {
    const R = this.root, sx = side === "L" ? 1 : -1, crew = side === "L" ? NC_PAL.leftCrew : NC_PAL.rightCrew, B = new Batch(0.24);
    // the stand: a low wooden trestle + four stubby legs + iron corner straps
    B.add(rbox(0.7, 0.07, 0.6, 0.02).translate(0, BEL.bot - 0.085, 0), "#7a4a2a", "paint");
    for (const [x, z] of [[-0.28, -0.22], [0.28, -0.22], [-0.28, 0.22], [0.28, 0.22]]) { B.add(rbox(0.07, BEL.bot - 0.12, 0.07, 0.015).translate(x, (BEL.bot - 0.12) / 2, z), "#6a3e22", "paint"); B.add(boxG(0.075, 0.03, 0.075, x, 0.05, z), "#3a3440", "gloss"); }
    B.add(rbox(0.62, 0.04, 0.05, 0.01).translate(0, 0.14, 0.22), "#6a3e22", "paint");
    // the bottom board + the nozzle (brass, out through the narrow end into the tunnel)
    B.add(boardGeo(BEL.board).translate(0, BEL.bot - BEL.board, 0), "#c8844a", "paint");
    B.add(new THREE.CylinderGeometry(0.03, 0.07, 0.32, 20).rotateX(-Math.PI / 2).translate(0, BEL.bot + 0.06, -0.42), "#e2b04a", "brass");
    B.add(new THREE.TorusGeometry(0.072, 0.014, 8, 24).translate(0, BEL.bot + 0.06, -0.27), "#c8923a", "brass");
    B.add(cylZ(0.034, 0.03, 0, BEL.bot + 0.06, -0.575, 16), "#a8782a", "brass");
    for (let k = 0; k < 6; k++) { const a = -Math.PI / 2 + ((k - 2.5) / 5) * 2.4; B.add(sph(0.016, 0.27 * Math.cos(a), BEL.bot + 0.004, -0.25 * Math.sin(a) + 0.02, 1, 0.5, 1, 8), "#f0c860", "brass"); }
    B.build(R);
    // the leather accordion (scaled in y between the boards each frame)
    const lm = new THREE.Mesh(accordionGeo(), pmat("matte", THREE.FrontSide, 0.18)); this.leather = lm;
    const col = new THREE.Color("#b8643e"), n = lm.geometry.getAttribute("position").count, ca = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const y = lm.geometry.getAttribute("position").getY(i), k = Math.round(y * 8) % 2 ? 1.1 : 0.88; ca[i * 3] = col.r * k; ca[i * 3 + 1] = col.g * k; ca[i * 3 + 2] = col.b * k; }
    lm.geometry.setAttribute("color", new THREE.BufferAttribute(ca, 3)); lm.castShadow = true; lm.receiveShadow = true; lm.position.y = BEL.bot; R.add(lm);
    // the top board group (moves): board, studs, crew stripe, the iron straps + THE GRIP
    const T = this.top, Bt = new Batch(0.26); R.add(T);
    Bt.add(boardGeo(BEL.board), "#d8945a", "paint");
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + ((k - 3) / 6) * 2.6; Bt.add(sph(0.017, 0.27 * Math.cos(a), BEL.board + 0.004, -0.25 * Math.sin(a) + 0.02, 1, 0.5, 1, 8), "#f0c860", "brass"); }
    Bt.add(rbox(0.36, 0.02, 0.05, 0.008).translate(0, BEL.board + 0.01, 0.17), crew, "gloss");
    const gx = sx * BEL.gripDx, gy = BEL.board + BEL.gripDy, gz = BEL.gripZ;
    for (const dz of [-0.075, 0.075]) Bt.add(rod3([sx * 0.2, BEL.board - 0.005, gz + dz], [gx, gy, gz + dz], 0.016, 8), "#3a3440", "gloss");
    Bt.add(rod3([sx * 0.12, gy, gz], [gx + sx * 0.02, gy, gz], 0.04, 12), "#ffd23a", "gloss");
    Bt.add(cylZ(0.034, 0.24, gx, gy, gz, 16), "#a8683a", "paint");
    for (const dz of [-0.13, 0.13]) Bt.add(cylZ(0.04, 0.025, gx, gy, gz + dz, 16), "#e2b04a", "brass");
    Bt.add(sph(0.06, gx + sx * 0.03, gy, gz, 1, 1, 1, 12), crew, "gloss");
    Bt.build(T);
    fin(R);
  }
  /** stroke 0 (up) .. 1 (pressed down) */
  update(stroke: number) {
    const yT = BEL.topRest - BEL.travel * stroke;
    this.top.position.y = yT - BEL.board + 0.0;
    this.leather.scale.set(1 + 0.04 * stroke, yT - BEL.board - BEL.bot + 0.0, 1 + 0.04 * stroke);
  }
}
/** the grip centre relative to the bellows base at a stroke (matches body.ts bellowsHandle) */
export const bellowsGripLocal = (side: "L" | "R", stroke: number): V3 => [(side === "L" ? 1 : -1) * BEL.gripDx, BEL.topRest + BEL.gripDy - BEL.travel * stroke, BEL.gripZ];

// ===================================================================== THE PUNCH CLOCK + THE WHISTLE
export const NSPLATE_C: V3 = [0, 3.565, WALL + 0.024];
export class PunchClock {
  root = new THREE.Group();
  private hour = new THREE.Group(); private minute = new THREE.Group(); private valve = new THREE.Group(); private whistle = new THREE.Group();
  constructor(withPlate = true, withWhistle = true) {
    const R = this.root, [cx, cy] = CLOCK_L, fz = CLOCK_L[2], B = new Batch(0.3);
    B.add(cylZ(CLOCK_R + 0.05, fz - WALL - 0.004, cx, cy, (WALL + fz) / 2 - 0.002, 48), "#c8923a", "brass");
    B.add(new THREE.TorusGeometry(CLOCK_R + 0.022, 0.032, 12, 64).translate(cx, cy, fz + 0.004), "#e2b04a", "brass");
    for (let k = 0; k < 4; k++) { const a = (k / 4) * TAU + TAU / 8; B.add(sph(0.016, cx + Math.cos(a) * (CLOCK_R + 0.022), cy + Math.sin(a) * (CLOCK_R + 0.022), fz + 0.034, 1, 1, 0.6, 8), "#fff0b0", "brass"); }
    if (withPlate) {
      const [px, py, pz] = NSPLATE_C;
      B.add(rbox(NSPLATE.w + 0.04, NSPLATE.h + 0.04, pz - WALL - 0.006, 0.02).translate(px, py, (WALL + pz) / 2 - 0.004), "#a8782a", "brass");
      const p = plane(NSPLATE.w, NSPLATE.h, noseShiftTex(), 0.36, "gloss", 0.5); p.position.set(px, py, pz); R.add(p);
    }
    if (withWhistle) {
      // the steam pipe off the clock's top-right shoulder, an elbow, up to the whistle
      const [wx, wy, wz] = WHISTLE_L;
      B.add(rod3([cx + 0.38, 3.1, WALL + 0.03], [cx + 0.42, 3.07, wz], 0.026, 10), "#c8923a", "brass");
      B.add(rod3([cx + 0.42, 3.07, wz], [wx, 3.07, wz], 0.026, 10), "#c8923a", "brass");
      B.add(sph(0.034, cx + 0.42, 3.07, wz, 1, 1, 1, 10), "#e2b04a", "brass"); B.add(sph(0.034, wx, 3.07, wz, 1, 1, 1, 10), "#e2b04a", "brass");
      B.add(rbox(0.06, 0.05, wz - WALL, 0.01).translate(cx + 0.42, 3.07, (WALL + wz) / 2), "#7a6a5a", "gloss");
      const W = this.whistle; W.position.set(wx, 0, wz); R.add(W);
      const Bw = new Batch(0.32);
      Bw.add(cylY(0.026, wy - 0.04 - 3.07, 0, (3.07 + wy - 0.04) / 2, 0, 12), "#c8923a", "brass");
      Bw.add(cylY(0.05, 0.03, 0, wy - 0.045, 0, 18), "#e2b04a", "brass");
      Bw.add(cylY(0.036, 0.05, 0, wy, 0, 16), "#2a1e22", "matte");                 // the MOUTH slot (fx's steam comes out here)
      Bw.add(cylY(0.066, 0.27, 0, wy + 0.16, 0, 24), "#e8b84a", "brass");
      Bw.add(new THREE.SphereGeometry(0.066, 24, 10, 0, TAU, 0, Math.PI / 2).translate(0, wy + 0.295, 0), "#e8b84a", "brass");
      Bw.add(sph(0.018, 0, wy + 0.375, 0, 1, 1, 1, 8), "#f0c860", "brass");
      for (const y of [wy + 0.06, wy + 0.26]) Bw.add(new THREE.TorusGeometry(0.068, 0.008, 6, 24).rotateX(Math.PI / 2).translate(0, y, 0), "#a8782a", "brass");
      Bw.build(W);
      const V = this.valve; V.position.set(0.03, 3.15, 0); W.add(V);
      const Bv = new Batch(0.34);
      Bv.add(cylZ(0.018, 0.05, 0, 0, 0, 10), "#3a3440", "gloss");
      Bv.add(rod3([0, 0, 0.02], [0.17, 0, 0.02], 0.011, 8), "#3a3440", "gloss");
      Bv.add(sph(0.028, 0.18, 0, 0.02, 1, 1, 1, 12), "#e0343a", "gloss");
      Bv.build(V);
    }
    B.build(R);
    const face = new THREE.Mesh(new THREE.CircleGeometry(CLOCK_R, 64), tmat(clockFaceTex(), "matte", 0.34)); face.position.set(cx, cy, fz); face.receiveShadow = true; R.add(face);
    // the hands (meshes, 6 + 12 mm off the face) + a brass cap
    const Bh = new Batch(0.3);
    // (QA fix C#24) a shorter hour hand: its tip stops inside the numeral ring (no "9" blob at 9:00)
    Bh.add(rbox(0.05, 0.2, 0.008, 0.003).translate(0, 0.07, 0), NC_PAL.ink, "gloss"); Bh.add(sph(0.032, 0, 0.165, 0, 1, 1.3, 0.25, 12), NC_PAL.ink, "gloss");
    Bh.build(this.hour);
    const Bm = new Batch(0.3);
    Bm.add(rbox(0.03, 0.4, 0.008, 0.003).translate(0, 0.15, 0), NC_PAL.ink, "gloss"); Bm.add(boxG(0.016, 0.1, 0.006, 0, -0.06, 0), "#e0343a", "gloss");
    Bm.build(this.minute);
    this.hour.position.set(cx, cy, fz + 0.012); this.minute.position.set(cx, cy, fz + 0.025); R.add(this.hour, this.minute);
    const Bc = new Batch(0.3); Bc.add(cylZ(0.035, 0.012, cx, cy, fz + 0.038, 18), "#e2b04a", "brass"); Bc.build(R);
    fin(R);
  }
  update(hour: number, minute: number, whistle = 0, f = 0) {
    this.hour.rotation.z = -hour; this.minute.rotation.z = -minute;
    this.valve.rotation.z = 0.75 * Math.min(1, whistle * 1.6);
    this.whistle.position.x = WHISTLE_L[0] + (whistle > 0.05 ? 0.004 * whistle * (Math.floor(f / 2) % 2 ? 1 : -1) : 0);
  }
}

// ===================================================================== THE ON SHIFT SIGN (a flap flip about its horizontal axle)
export const SIGN_Z = WALL + 0.24;
export class ShiftSign {
  root = new THREE.Group();
  private box = new THREE.Group();
  constructor() {
    const R = this.root, [sx, sy] = SHIFTSIGN_L, B = new Batch(0.3), hw = SHIFTSIGN_W / 2 + 0.035;
    for (const s of [-1, 1]) {
      B.add(rbox(0.05, 0.12, 0.03, 0.01).translate(sx + s * hw, sy, WALL + 0.015), "#7a8090", "gloss");
      B.add(rbox(0.03, 0.05, SIGN_Z - WALL, 0.01).translate(sx + s * hw, sy, (WALL + SIGN_Z) / 2), "#9aa0ac", "chrome");
      B.add(cylX(0.026, 0.04, sx + s * (hw - 0.01), sy, SIGN_Z, 14), "#e2b04a", "brass");
    }
    B.build(R);
    const X = this.box; X.position.set(sx, sy, SIGN_Z); R.add(X);
    const Bb = new Batch(0.4);
    Bb.add(rbox(SHIFTSIGN_W, SHIFTSIGN_H, 0.07, 0.03), "#1e7a3a", "gloss");
    Bb.build(X);
    const fr = plane(SHIFTSIGN_W - 0.01, SHIFTSIGN_H - 0.01, onShiftTex("R"), 0.62, "gloss", 0.5); fr.position.z = 0.0365; X.add(fr);
    const bk = plane(SHIFTSIGN_W - 0.01, SHIFTSIGN_H - 0.01, onShiftTex("L"), 0.62, "gloss", 0.5); bk.rotation.x = Math.PI; bk.position.z = -0.0365; X.add(bk);
    fin(R);
  }
  /** flip 0 (arrow RIGHT) .. 1 (arrow LEFT); the top edge tips toward the camera */
  update(flip: number) { this.box.rotation.x = -Math.PI * flip; }
}

// ===================================================================== THE PILLOWS (one tunnel)
/** a tufted pillow: a squircle-ish blob (unit box) with a dimple in the middle of its +x (inward) face */
const pillowGeo = (() => {
  let G: THREE.BufferGeometry | null = null;
  return () => {
    if (G) return G;
    const g = new THREE.SphereGeometry(0.5, 28, 20), p = g.getAttribute("position"), v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).multiplyScalar(2);
      const s = (c: number) => Math.sign(c) * Math.abs(c) ** 0.55;
      let x = s(v.x) * 0.5, y = s(v.y) * 0.5, z = s(v.z) * 0.5;
      if (v.x > 0) x -= 0.16 * Math.exp(-(v.y * v.y + v.z * v.z) / 0.06) * v.x;
      x = x * (0.55 + 0.45 * Math.max(0, 1 - (v.y * v.y + v.z * v.z) * 0.3)) + 0.0;
      p.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    const c = new THREE.Color(NC_PAL.pillow), dk = new THREE.Color(NC_PAL.wallDk), ca = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), k = THREE.MathUtils.clamp(0.25 - x, 0, 1); const cc = c.clone().lerp(dk, k * 0.5); ca[i * 3] = cc.r; ca[i * 3 + 1] = cc.g; ca[i * 3 + 2] = cc.b; }
    g.setAttribute("color", new THREE.BufferAttribute(ca, 3));
    G = g; return g;
  };
})();
type Cush = { m: THREE.Mesh; ax: number; ay: number; nx: number; ny: number; z: number; max: number; h: number; d: number; ph: number };
/** the tunnel profile anchors (gate-local x, y, inward normal): sides low + mid, the arch at 30 / 62 deg, the crown */
const ANCH: [number, number, number, number, number][] = (() => {
  const hw = GATE_W / 2, cyA = GATE_H - hw, out: [number, number, number, number, number][] = [];
  for (const s of [-1, 1]) {
    out.push([s * hw, 0.42, -s, 0, 0.56], [s * hw, 1.12, -s, 0, 0.56]);
    for (const deg of [28, 62]) { const a = (deg * Math.PI) / 180; out.push([s * hw * Math.cos(a), cyA + hw * Math.sin(a), -s * Math.cos(a), -Math.sin(a), 0.5]); }
  }
  out.push([0, GATE_H, 0, -1, 0.44]);
  return out;
})();
export class Pillows {
  root = new THREE.Group();
  private cs: Cush[] = [];
  constructor(gx: number) {
    const R = this.root, mat = pmat("paint", THREE.FrontSide, 0.2);
    [-0.36, -0.92, -1.48].forEach((dz, row) => {
      ANCH.forEach(([ax, ay, nx, ny, max], k) => {
        const m = new THREE.Mesh(pillowGeo(), mat); m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
        m.rotation.z = Math.atan2(ny, nx); R.add(m);
        this.cs.push({ m, ax: gx + ax, ay, nx, ny, z: WALL + dz, max: max - row * 0.03, h: k === ANCH.length - 1 ? 0.62 : 0.56, d: 0.6, ph: row * 1.3 + k * 0.7 });
      });
    });
    this.update(0, 0);
  }
  /** g 0 (flat pads) .. 1 (swollen: ~85 % shut); t for the slow breathing wobble once swollen */
  update(g: number, t: number) {
    for (const c of this.cs) {
      const br = g > 0.95 ? 1 + 0.035 * Math.sin(t * 2.4 + c.ph) : 1;
      const th = (0.07 + (c.max - 0.07) * g) * br, bulge = 1 + 0.14 * g;
      c.m.scale.set(th, c.h * bulge, c.d * (1 + 0.08 * g));
      c.m.position.set(c.ax + c.nx * th * 0.5, c.ay + c.ny * th * 0.5, c.z);
    }
  }
}
/** the inflation with a squashy overshoot (0..~1.09..1) */
export const squashy = (s: number) => (s <= 0 ? 0 : s >= 1 ? 1 : s + 0.22 * Math.sin(Math.PI * s) * s * s);

// ===================================================================== THE ROLLER BLINDS (one gate)
export const BLIND_Z = WALL + 0.055, BLIND_TOP = GATE_H + 0.005;
export class Blinds {
  root = new THREE.Group();
  private cloth: THREE.Mesh; private bar = new THREE.Group(); private tex: THREE.Texture;
  constructor(gx: number, private withCloth = true) {
    const R = this.root, W = GATE_W + 0.08, B = new Batch(0.3), hy = BLIND_TOP + 0.075;
    B.add(cylX(0.07, W + 0.06, gx, hy, BLIND_Z + 0.02, 24), "#3a4ca8", "paint");
    for (const s of [-1, 1]) B.add(rbox(0.03, 0.14, 0.16, 0.01).translate(gx + s * (W / 2 + 0.05), hy, WALL + 0.08), "#e2b04a", "brass");
    B.build(R);
    this.tex = blindTex().clone(); this.tex.needsUpdate = true; this.tex.wrapS = this.tex.wrapT = THREE.ClampToEdgeWrapping;
    const cg = new THREE.PlaneGeometry(W, 1); cg.translate(0, -0.5, 0);
    this.cloth = new THREE.Mesh(cg, tmat(this.tex, "matte", 0.16)); this.cloth.position.set(gx, BLIND_TOP + 0.01, BLIND_Z); this.cloth.castShadow = true; this.cloth.receiveShadow = true; R.add(this.cloth);
    const Bb = new Batch(0.3);
    Bb.add(cylX(0.022, W + 0.03, 0, 0, 0, 14), "#a8683a", "paint");
    for (const s of [-1, 1]) Bb.add(sph(0.03, s * (W / 2 + 0.02), 0, 0, 1, 1, 1, 10), "#e2b04a", "brass");
    Bb.add(new THREE.TorusGeometry(0.035, 0.009, 8, 20).translate(0, -0.055, 0.004), "#e2b04a", "brass");
    Bb.add(rod3([0, -0.02, 0.004], [0, -0.03, 0.004], 0.006, 6), "#e2b04a", "brass");
    Bb.build(this.bar); this.bar.position.set(gx, BLIND_TOP, BLIND_Z + 0.004); R.add(this.bar);
    fin(R); this.update(0, 0);
  }
  /** drop 0 (rolled up) .. 1 (down to the floor); f for the landing bounce */
  update(drop: number, f: number) {
    const full = BLIND_TOP - 0.035, b = f >= 492 && f < 506 ? 0.05 * Math.abs(Math.sin((f - 492) * 0.85)) * Math.exp(-(f - 492) / 3.2) : 0;
    const L = this.withCloth ? Math.max(0.0, full * drop - (drop > 0.99 ? b : 0)) : 0;
    this.cloth.visible = L > 0.004; this.cloth.scale.y = Math.max(0.004, L);
    this.tex.repeat.set(1, Math.max(0.004, L) / full); this.tex.offset.set(0, 0);
    this.bar.position.y = BLIND_TOP - L;
  }
}

// ===================================================================== THE LAB LEVER (the knife switch, in the picture plane)
export const LEVER_PLATE_CY = 1.08;   // (QA-B fix A2) follows the lower pivot (LABLEVER_L y 0.95)
/** the blade + handle sit 6 cm in front of the pivot plane (clear of the blind cloth when thrown over the RIGHT gate's edge) */
export const LEVER_DZ = 0.06;
export const GRIP_R = 0.072;
const SUN_A = labLeverAng(0) - 0.4, FLASK_A = labLeverAng(1) + 0.32;
export class LabLever {
  root = new THREE.Group();
  private arm = new THREE.Group(); private all = new THREE.Group();
  constructor() {
    const R = this.root, A = this.all, [px, py, pz] = LABLEVER_L; R.add(A);
    const B = new Batch(0.3), pzF = WALL + 0.026;
    B.add(rbox(LEVER_PLATE.w + 0.03, LEVER_PLATE.h + 0.03, pzF - WALL - 0.004, 0.04).translate(px, LEVER_PLATE_CY, (WALL + pzF) / 2 - 0.002), "#3a3440", "gloss");
    const pivotPx: [number, number] = [400, 500 + (LEVER_PLATE_CY - py) * 1000];
    const pl = plane(LEVER_PLATE.w, LEVER_PLATE.h, leverPlateTex(pivotPx, SUN_A, FLASK_A), 0.3, "gloss", 0.5); pl.position.set(px, LEVER_PLATE_CY, pzF + 0.001); A.add(pl);
    // the brass travel arc (a ring sector from the up position over to the thrown one) with tick studs
    const a0 = labLeverAng(0), a1 = labLeverAng(1), th0 = Math.PI / 2 - a1;
    B.add(new THREE.RingGeometry(0.2, 0.25, 40, 1, th0, a1 - a0).translate(px, py, pzF + 0.012), "#e2b04a", "brass", THREE.DoubleSide);
    for (let k = 0; k <= 6; k++) { const a = a0 + ((a1 - a0) * k) / 6; B.add(sph(0.013, px + 0.225 * Math.sin(a), py + 0.225 * Math.cos(a), pzF + 0.018, 1, 1, 0.5, 8), k === 6 ? "#ff3a2a" : "#3a2a20", "gloss"); }
    // the copper JAWS at both ends (two prongs straddling the blade's plane) on insulator blocks
    for (const a of [a0, a1]) {
      const r = 0.39, jx = px + r * Math.sin(a), jy = py + r * Math.cos(a), bz = pz + LEVER_DZ;
      B.add(rbox(0.11, 0.11, bz - 0.035 - pzF, 0.015).rotateZ(-a).translate(jx, jy, (pzF + bz - 0.035) / 2), "#2a2630", "gloss");
      for (const dz of [-0.026, 0.026]) B.add(rbox(0.07, 0.1, 0.012, 0.004).rotateZ(-a).translate(jx, jy, bz + dz), "#e07a4a", "brass");
    }
    // the hub (the pivot) through the plate
    B.add(cylZ(0.07, pz + LEVER_DZ + 0.03 - pzF, px, py, (pzF + pz + LEVER_DZ + 0.03) / 2, 28), "#c8923a", "brass");
    B.add(cylZ(0.04, 0.02, px, py, pz + LEVER_DZ + 0.04, 18), "#f0c860", "brass");
    B.build(A);
    // the arm: twin copper blades + an ink insulator crossbar + a neck + THE RED BALL (exactly at LEVER_LEN)
    const M = this.arm; M.position.set(px, py, pz + LEVER_DZ); A.add(M);
    const Ba = new Batch(0.34), bl = LEVER_LEN - GRIP_R - 0.1;
    for (const dz of [-0.012, 0.012]) Ba.add(rbox(0.06, bl, 0.01, 0.004).translate(0, bl / 2 + 0.02, dz), "#e8844a", "brass");
    Ba.add(rbox(0.16, 0.05, 0.05, 0.015).translate(0, bl + 0.02, 0), "#2a2630", "gloss");
    Ba.add(cylY(0.026, 0.1, 0, bl + 0.08, 0, 14), "#2a2630", "rubber");
    Ba.add(sph(GRIP_R, 0, LEVER_LEN, 0, 1, 1, 1, 28), "#ef2a2a", "gloss");
    Ba.add(sph(0.022, -0.026, LEVER_LEN + 0.03, 0.05, 1, 0.7, 0.5, 10), "#ffd0d0", "gloss");
    Ba.build(M);
    fin(R);
  }
  update(lever: number, f: number) {
    this.arm.rotation.z = -labLeverAng(lever);
    const j = f >= 483 && f < 500 ? wig((f - 483) / FPS, 32, 0.1) : 0;
    this.all.position.set(0.004 * j, 0.003 * Math.abs(j), 0);
  }
}

// ===================================================================== THE "SMELL LAB" NEON
export class Neon {
  root = new THREE.Group();
  private tube: THREE.MeshBasicMaterial; private halo: THREE.MeshBasicMaterial;
  private dim = new THREE.Color("#221f30"); private lit = new THREE.Color(0.62, 1.55, 1.75);
  constructor() {
    const R = this.root, [nx, ny, nz] = NEON_L, B = new Batch(0.2);
    B.add(rbox(NEON_W + 0.04, NEON_H + 0.04, nz - WALL - 0.006, 0.03).translate(nx, ny, (WALL + nz) / 2 - 0.004), "#4a2837", "gloss");
    B.build(R);
    const bd = plane(NEON_W, NEON_H, neonBoardTex(), 0.05, "matte"); bd.position.set(nx, ny, nz); R.add(bd);
    this.tube = new THREE.MeshBasicMaterial({ map: neonTubeTex(), color: this.dim.clone(), transparent: true, depthWrite: false, toneMapped: false, fog: false });
    const tm = new THREE.Mesh(new THREE.PlaneGeometry(NEON_W, NEON_H), this.tube); tm.position.set(nx, ny, nz + 0.012); tm.renderOrder = 3; R.add(tm);
    this.halo = new THREE.MeshBasicMaterial({ map: neonHaloTex(), color: new THREE.Color("#b88aff"), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, fog: false });
    const hm = new THREE.Mesh(new THREE.PlaneGeometry(NEON_W, NEON_H), this.halo); hm.position.set(nx, ny, nz + 0.006); hm.renderOrder = 2; R.add(hm);
    // little glass standoffs (static)
    const Bs = new Batch(0.3);
    for (const x of [-0.75, -0.25, 0.25, 0.75]) for (const y of [-0.15, 0.15]) Bs.add(cylZ(0.008, 0.012, nx + x, ny + y, nz + 0.006, 6), "#9aa0ac", "chrome");
    Bs.build(R);
    noInk([tm, hm]); fin(R);
  }
  /** lab 0..1 (story hqAt.lab), f: the warm-up flicker on frame PAIRS (486-494), then steady */
  update(lab: number, f: number) {
    const fl = f >= 486 && f < 494 ? [0.85, 0.12, 1, 0.3][Math.floor((f - 486) / 2)] : 1, k = Math.min(1, lab * 1.6) * fl;
    this.tube.color.copy(this.dim).lerp(this.lit, k);
    this.halo.opacity = 0.75 * k; this.tube.opacity = Math.min(1, k * 3);   // (QA fix B#7) unlit = no tube at all: unreadable before 486
  }
}
void spr; void cylY;
