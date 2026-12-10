// OWNER: agent b (interior / props). THE SEISMOGRAPH of THE HUM LAB (shot 3), local to LAB: a brass-and-wood drum recorder on the desk.
// A walnut plinth on brass bun feet, two brass cradle posts holding the paper DRUM (axis x, DRUM_R, DRUM_W), a clockwork gear wheel on the
// right post turning (drumAt.spin), the paper scrolling LEFT under the pen; the needle ARM pivots on a brass post at the right and its pen
// tip rides penAt(f) EXACTLY; the INK LINE = the PAST pen positions carried left by the paper (PAPER_V m/s): a dense jagged scribble, ~20
// peaks a second, from the pen to the drum's left end. A tiny red pilot lamp on the plinth.
import * as THREE from "three";
import { LAB, DRUM_L, DRUM_R, DRUM_W, LAB_DESK_H, penAt, MR_PAL } from "./story";
import { Batch, cylX, cylY, cylZ, sph, rod3, boxG, tmat, glowSprite } from "./body_mat";
import { rbox } from "./body_kit";
import { paperTex, PAPER_TILE } from "./body_mrtex";
import { NOINK } from "../bridge/ink";

/** the paper speed (m per second, leftwards) */
export const PAPER_V = 0.27;
const SUB = 3;                                         // trace samples per frame (straight segments: a jagged line)
const BRASS = "#d8a640", BRASS_DK = "#a8742a", WALNUT = "#7a4a2a", WALNUT_HI = "#9a6238";
const [DX, DY, DZ] = DRUM_L;
const XL = DX - DRUM_W / 2, XR = DX + DRUM_W / 2;
const PIV: [number, number, number] = [XR + 0.12, DY + 0.005, DZ + DRUM_R + 0.03];   // the needle arm's pivot (local)

export class Seismograph {
  group = new THREE.Group();
  private gear = new THREE.Group();
  private arm = new THREE.Group();
  private paper: THREE.Texture;
  private trace: THREE.Mesh;
  private tpos: Float32Array;
  private NT: number;
  constructor() {
    this.group.position.set(LAB[0], LAB[1], LAB[2]);
    const B = new Batch(0.22), top = LAB_DESK_H;
    // the plinth (walnut, a brass trim) on bun feet
    const pw = DRUM_W + 0.36, pd = 0.44, pcx = DX + 0.07, pcz = DZ - 0.02, py = top + 0.016;
    for (const [sx, sz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) B.add(sph(0.018, pcx + sx * (pw / 2 - 0.04), top + 0.012, pcz + sz * (pd / 2 - 0.04), 1, 0.7, 1, 12), BRASS, "brass");
    B.add(rbox(pw, 0.05, pd, 0.012).translate(pcx, py + 0.025, pcz), WALNUT, "gloss");
    B.add(rbox(pw - 0.05, 0.02, pd - 0.05, 0.008).translate(pcx, py + 0.058, pcz), WALNUT_HI, "gloss");
    B.add(boxG(pw - 0.02, 0.012, 0.012, pcx, py + 0.03, pcz + pd / 2 + 0.002), BRASS, "brass");
    const deck = py + 0.068;
    // the cradle posts + bearings
    for (const x of [XL - 0.04, XR + 0.04]) {
      B.add(rbox(0.05, DY - deck + 0.02, 0.09, 0.012).translate(x, (deck + DY) / 2 - 0.01, DZ), BRASS, "brass");
      B.add(cylX(0.036, 0.07, x, DY, DZ, 22), BRASS_DK, "brass");
    }
    B.add(cylX(0.012, DRUM_W + 0.16, DX, DY, DZ, 12), "#c8c8d0", "chrome");             // the axle
    // the drum's end rims (brass)
    for (const x of [XL, XR]) B.add(cylX(DRUM_R + 0.012, 0.016, x, DY, DZ, 40), BRASS, "brass");
    // the needle arm's pivot post + a little base
    B.add(cylY(0.03, 0.02, PIV[0], deck + 0.01, PIV[2], 18), BRASS_DK, "brass");
    B.add(cylY(0.013, PIV[1] - deck, PIV[0], (PIV[1] + deck) / 2, PIV[2], 12), BRASS, "brass");
    B.add(sph(0.022, PIV[0], PIV[1], PIV[2], 1, 1, 1, 14), BRASS_DK, "brass");
    // the pilot lamp's chrome bezel (front-left of the plinth)
    const lamp: [number, number, number] = [XL - 0.02, deck + 0.006, pcz + pd / 2 - 0.05];
    B.add(cylY(0.022, 0.012, lamp[0], lamp[1], lamp[2], 16), "#d0d0d8", "chrome");
    B.build(this.group);
    const LB = new Batch(0.9); LB.add(sph(0.016, lamp[0], lamp[1] + 0.008, lamp[2], 1, 0.9, 1, 14), "#ff4a3a", "gloss"); LB.build(this.group);
    const halo = glowSprite("mr_seislamp", "rgba(255,140,110,0.9)", "rgba(255,60,40,0.25)"); halo.position.set(lamp[0], lamp[1] + 0.01, lamp[2]); halo.scale.setScalar(0.07); this.group.add(halo);

    // the paper drum (scrolls: texture offset along the axis)
    this.paper = paperTex().clone(); this.paper.needsUpdate = true; this.paper.wrapS = this.paper.wrapT = THREE.RepeatWrapping;
    this.paper.repeat.set(2, DRUM_W / PAPER_TILE);
    const dg = new THREE.CylinderGeometry(DRUM_R, DRUM_R, DRUM_W - 0.004, 64, 1, true); dg.rotateZ(Math.PI / 2); dg.translate(DX, DY, DZ);
    // (QA fix B6) cream paper, not blown out
    const dm = new THREE.Mesh(dg, tmat(this.paper, "paint", 0.17)); dm.castShadow = dm.receiveShadow = true; dm.frustumCulled = false; this.group.add(dm);
    // inner end discs (so the drum is closed)
    const EB = new Batch(0.25);
    for (const x of [XL + 0.002, XR - 0.002]) EB.add(cylX(DRUM_R - 0.002, 0.004, x, DY, DZ, 40), MR_PAL.paper, "paint");
    EB.build(this.group);

    // the clockwork gear on the right post's outer face (turns)
    const GB = new Batch(0.25), gx = XR + 0.075, teeth = 14, gr = 0.075;
    GB.add(cylX(gr, 0.014, 0, 0, 0, 36), BRASS, "brass");
    for (let i = 0; i < teeth; i++) { const a = (i / teeth) * Math.PI * 2; GB.add(boxG(0.014, 0.02, 0.016, 0, Math.cos(a) * (gr + 0.006), Math.sin(a) * (gr + 0.006)).rotateX(-a), BRASS, "brass"); }
    for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2 + 0.4; GB.add(boxG(0.008, 0.012, gr * 1.6, 0.009, 0, 0).rotateX(a), BRASS_DK, "brass"); }
    GB.add(cylX(0.02, 0.03, 0.01, 0, 0, 16), "#c8c8d0", "chrome");
    GB.build(this.gear); this.gear.position.set(gx, DY, DZ); this.group.add(this.gear);

    // the needle arm (pivots in the xy plane round PIV): a slim brass bar, a counterweight, the ink well + the pen nib at the tip
    const P0 = penAt(0), L = Math.hypot(PIV[0] - P0[0], PIV[1] - P0[1]);
    const AB = new Batch(0.25);
    AB.add(rod3([0, 0, 0], [-L + 0.004, 0, -0.012], 0.008, 10, 0.005), BRASS, "brass");
    AB.add(sph(0.026, 0.07, 0, 0, 1, 1, 1, 14), "#5a5a68", "chrome");
    AB.add(rod3([0, 0, 0], [0.07, 0, 0], 0.006, 8), BRASS, "brass");
    AB.add(cylY(0.009, 0.026, -L + 0.04, 0.01, -0.012, 12), "#3a2450", "gloss");                          // the little ink well
    AB.add(new THREE.ConeGeometry(0.006, 0.018, 10).rotateX(-Math.PI / 2).translate(-L, 0, -0.017), "#303038", "chrome");  // the nib, into the paper
    AB.build(this.arm);
    this.arm.position.set(PIV[0], PIV[1], PIV[2]); this.group.add(this.arm);
    this.armL = L;

    // THE INK LINE (a thin ribbon hugging the paper, NOINK: it IS ink)
    const span = (P0[0] - (XL + 0.006)), nFrames = span / (PAPER_V / 30);
    this.NT = Math.ceil(nFrames * SUB) + 2;
    this.tpos = new Float32Array(this.NT * 2 * 3);
    const tg = new THREE.BufferGeometry(); tg.setAttribute("position", new THREE.BufferAttribute(this.tpos, 3));
    const idx: number[] = []; for (let i = 0; i < this.NT - 1; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } tg.setIndex(idx);
    this.trace = new THREE.Mesh(tg, new THREE.MeshBasicMaterial({ color: "#140a1c", side: THREE.DoubleSide }));
    this.trace.layers.set(NOINK); this.trace.frustumCulled = false; this.trace.renderOrder = 2; this.group.add(this.trace);
  }
  private armL = 0.3;
  update(f: number, spin: number) {
    this.gear.rotation.x = -spin;
    this.paper.offset.y = -((((f / 30) * PAPER_V) / PAPER_TILE) % 1);   // the paper slides left (v runs along +x after the rotate)
    const P = penAt(f);
    // the arm aims at the pen tip exactly (rotation about z at the pivot)
    this.arm.rotation.z = Math.atan2(P[1] - PIV[1], -(P[0] - PIV[0])) * -1;
    // the trace: sample times on a fixed grid (no shimmer), newest = the live pen point
    const v = PAPER_V / 30, half = 0.0075, R = DRUM_R + 0.0012, xMin = XL + 0.006;   // (QA fix B6) a bold black ink line
    const pts: [number, number][] = [[P[0], P[1]]];
    const g0 = Math.floor(f * SUB) / SUB;
    for (let j = 0; pts.length < this.NT; j++) {
      const fp = g0 - j / SUB; const x = P[0] - (f - fp) * v;
      if (x < xMin) { pts.push([xMin, penAt(f - (P[0] - xMin) / v)[1]]); break; }
      if (fp < f - 1e-6) pts.push([x, penAt(fp)[1]]);
    }
    while (pts.length < this.NT) pts.push(pts[pts.length - 1]);
    for (let i = 0; i < this.NT; i++) {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(this.NT - 1, i + 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1]; const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const nx = -ty * half, ny = tx * half;
      for (let s = 0; s < 2; s++) {
        const x = pts[i][0] + (s ? nx : -nx), y = pts[i][1] + (s ? ny : -ny), dy = y - DY, z = DZ + Math.sqrt(Math.max(0, R * R - dy * dy));
        const o = (2 * i + s) * 3; this.tpos[o] = x; this.tpos[o + 1] = y; this.tpos[o + 2] = z;
      }
    }
    (this.trace.geometry.getAttribute("position") as THREE.BufferAttribute).needsUpdate = true;
  }
}
// silence unused (kept for future dressing)
void cylZ;
