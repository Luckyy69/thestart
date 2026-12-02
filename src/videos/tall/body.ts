// OWNER: agent b (interior). THE SPINE TOWER inside BEAN's back (shot 2; local to SPINE, cavern = sets SPINED):
//   24 VERTEBRAE (story VERT_N, VERT_H tall, VERT_R radius): chunky, cartoon, ivory BONE (TALL_PAL.bone, a warm porous
//     speckle, ink lines): a rounded drum with raised end-plate lips + a pinched waist, flat side WINGS (the puddle ledges),
//     the neural arch + a spinous fin at the back, a slight taper toward the top, seeded variation (body_spine.ts).
//     Placed by story spineStack(id, t).vy(k). A creamy spinal cord runs up behind the drums through the arches.
//   23 CUSHIONS (CUSH_N, between vertebrae i and i+1, spineStack .cy(i) / .ch, CUSH_R x bulge): glossy aqua JELLY water
//     balloons with a visible WATER LEVEL (drops with cushAt.fill: water below, pale frosted jelly above, a bright meniscus),
//     bubbles rising, a cyan rim + a gloss highlight up-left (the front centre stays clean for cast's face cards at
//     cushFace(i) + 3 cm). They squash + bulge (spineStack), wobble on cushAt.jiggle (x only: the face plane never moves),
//     wave a little on cushAt.wave(i), shudder top -> bottom on GRAVITY's plop (gravAt.plop), slosh, go thinner + paler drained.
//   PUDDLES: glossy water blobs spread on the wing ledges under the leaking cushions + a pool round the tower foot (on the
//     pelvis top, TOWER_Y0) as the water leaks (cushAt.fill / leak). The droplets themselves are fx.
//   PORTAL 1 inn face: the hero section (vertebra CUSH_HERO / cushion CUSH_HERO / vertebra CUSH_HERO+1 round SECT_L): all
//     shaders + 96-segment lathes: crisp from ~0.2 m, nothing that aliases at 14 m (fwidth-faded speckle).
import * as THREE from "three";
import { SHOTS, SPINE, V3, VERT_N, CUSH_N, CUSH_R, VERT_H, TOWER_Y0, FPS, BEAT, spineStack, cushAt, gravAt } from "./story";
import { applyDbg } from "./body_kit";
import { vertebraGeo, cushGeo, puddleGeo, boneMat, jellyMat, waterMat, cordMat, JU, CUSH_TUCK, WING, hh } from "./body_spine";

// ---------------- CONTRACTS (world metres) ----------------
/** the tower's base (world: the axis on the pelvis floor) */
export const TOWER_AT: V3 = [SPINE[0], SPINE[1], SPINE[2]];
/** the FRONT centre (world) of cushion i (its face card goes 3 cm in front of this) at (id, t) */
export const cushFace = (id: number, t: number, i: number): V3 => { const S = spineStack(id, t); return [SPINE[0], SPINE[1] + S.cy(i), SPINE[2] + CUSH_R * S.bulge]; };

const cl = (x: number) => Math.max(0, Math.min(1, x));
const smt = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
/** the plop shudder (a decaying ripple running DOWN the tower from GRAVITY's landing) at cushion i */
const shudder = (f: number, i: number) => { const tau = f - BEAT.gravity - (CUSH_N - 1 - i) * 0.35; return tau <= 0 ? 0 : Math.exp(-tau / 7) * Math.sin(tau * 1.15); };

export class Body {
  root = new THREE.Group();
  private verts: THREE.Mesh[] = []; private cush: THREE.Mesh[] = []; private wingP: THREE.Mesh[] = []; private foot: THREE.Mesh[] = []; private cord: THREE.Mesh;
  constructor() {
    const g = this.root;
    g.position.set(...SPINE);
    for (let k = 0; k < VERT_N; k++) { const m = new THREE.Mesh(vertebraGeo(k), boneMat()); g.add(m); this.verts.push(m); }
    const cg = cushGeo();
    for (let i = 0; i < CUSH_N; i++) { const m = new THREE.Mesh(cg, jellyMat()); g.add(m); this.cush.push(m); }
    const pg = puddleGeo();
    // two wing puddles per cushion (under it, on vertebra i's wings): only some get one (seeded)
    for (let i = 0; i < CUSH_N; i++) for (const s of [-1, 1]) { const m = new THREE.Mesh(pg, waterMat()); m.userData = { i, s }; g.add(m); this.wingP.push(m); }
    // the foot pool (a big flat puddle round the base + two satellites)
    for (const [x, z, r] of [[0, 0, 1], [0.95, 0.55, 0.28], [-0.85, 0.7, 0.22]] as const) { const m = new THREE.Mesh(pg, waterMat()); m.userData = { x, z, r }; g.add(m); this.foot.push(m); }
    this.cord = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1, 20), cordMat()); g.add(this.cord);
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; });
    for (const m of [...this.wingP, ...this.foot]) m.castShadow = false;
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    this.root.visible = SHOTS[id - 1].place === "spine";
    if (!this.root.visible) return;
    const S = spineStack(id, t), C = cushAt(id, t), G = gravAt(id, t), tk = (k: number) => 1 - 0.07 * (k / 23);
    this.verts.forEach((m, k) => m.position.set(0, S.vy(k), 0));
    let slosh = Math.abs(C.jiggle);
    this.cush.forEach((m, i) => {
      const sh = id === 2 ? shudder(f, i) : 0, wv = C.wave(i);
      slosh = Math.max(slosh, Math.abs(sh) * 0.8);
      const jx = 1 + 0.06 * C.jiggle * Math.sin(i * 1.7 + 0.6) + 0.09 * sh + 0.045 * wv;
      m.position.set(0, S.cy(i), 0);
      m.scale.set(CUSH_R * S.bulge * jx, S.ch + 2 * CUSH_TUCK, CUSH_R * S.bulge);
    });
    // the water inside (shared uniforms): level in the cushion's unit height (-0.5 .. 0.5)
    JU.uT.value = t; JU.uFill.value = C.fill; JU.uLevel.value = -0.08 + 0.5 * C.fill; JU.uSlosh.value = Math.min(1, slosh + 0.6 * G.plop);
    JU.uCH.value = S.ch; JU.uR.value = CUSH_R * S.bulge;
    // puddles: grow as the water drains (seeded stagger), each an eased spread (no pops)
    const drain = cl((1 - C.fill) / 0.75);
    for (const m of this.wingP) {
      const { i, s } = m.userData as { i: number; s: number }, on = hh(i * 2 + (s > 0 ? 1 : 0), 7) < 0.62;
      const k = on ? smt((drain - hh(i, 3 + s) * 0.45) / 0.3) : 0;
      m.visible = k > 0.01;
      if (!m.visible) continue;
      const x = s * WING.x * tk(i) * 0.98, y = S.vy(i) + WING.top - 0.004;
      m.position.set(x, y, WING.z - 0.02);
      m.rotation.set(0, s * 0.22, s * 0.12);
      m.scale.set(0.15 * k, 0.22 * Math.sqrt(k), 0.075 * k);
    }
    for (const m of this.foot) {
      const { x, z, r } = m.userData as { x: number; z: number; r: number }, k = smt((drain - (r < 1 ? 0.35 : 0.05)) / 0.5);
      m.visible = k > 0.01;
      if (!m.visible) continue;
      const R = r < 1 ? r : 0.55 + 0.75 * k;
      m.position.set(x, TOWER_Y0 + 0.003, z);
      m.scale.set(R * (r < 1 ? k : 1), 0.2, R * (r < 1 ? k : 1) * 0.9);
    }
    // the spinal cord: behind the drums, base to top
    const top = S.top;
    this.cord.position.set(0, (TOWER_Y0 + top) / 2, -0.58); this.cord.scale.set(1, top - TOWER_Y0 - 0.1, 1);
    void FPS; void VERT_H;
  }
}
