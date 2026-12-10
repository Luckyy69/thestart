// OWNER: agent b (interior / props). THE PUSH LEVER + THE GOO (shots 2 + 4, THE CONTROL ROOM, local to BRAIN at LEVER_L):
//   - the BASE: a chunky brass block on a dark brass plinth; its FRONT face carries the cream "PUSH" plate (body_fa_tex leverPlateTex, cap
//     0.14 m: >= 6 % in C2lever / C2stuck; the texture sits ON the plate box's own front face: no coplanar quad, no z-fight); two cheek plates
//     on top hold the brass pivot hub at LEVER_PIVOT_Y; a little dome LAMP on the top-right corner lights GREEN once the lever is ON.
//   - the ARM: a steel rod from the pivot (a brass collar) to the big glossy red KNOB (LEVER_KNOB_R) at leverKnob(k): the operator's grip.
//     It swings in the screen plane (rotation.z = -angle). Heat glow: the knob + rod warm up with brainAt.glow and throb as each pulse
//     leaves the base.
//   - THE GOO: thick AMBER honey (never skin-toned): ONE smooth metaball surface (three MarchingCubes, analytic-field normals: no seams /
//     crease lines between blobs) that oozes out of the pivot (397), runs over the cheeks + the top, wraps the lower arm, drips over the
//     edges (fat short drips, never over the "PUSH" letters) and puddles on the floor (466). Every blob only GROWS. "stuck" (466): the goo
//     SETS: a squelch wobble (squash + stretch, 6-frame decay) + a glossy warm flash. The vain tug (470-508): the goo jiggles on each heave.
//     The field is rebuilt only when its content key changes (shot 4 = one static build).
import * as THREE from "three";
import { MarchingCubes } from "three/examples/jsm/objects/MarchingCubes.js";
import { BRAIN, FPS, FA_PAL, LEVER_L, LEVER_PIVOT_Y, LEVER_LEN, LEVER_KNOB_R, LEVER_A_OFF, LEVER_A_ON, brainAt, pulsesAt } from "./story";
import { twoTone } from "../bridge/shade";
import { Batch, cylY, cylZ, sph, torusZ, glowSprite, tmat, pmat } from "./body_mat";
import { rbox, tint } from "./body_kit";
import { cl, sm, ring } from "./body_fa_kit";
import { leverPlateTex, PLATE } from "./body_fa_tex";

/** the base block (local to LEVER_L): half-width, top, half-depth */
export const LBASE = { hw: 0.32, y0: 0.04, y1: 0.38, hd: 0.18 };
const PLATE_Y = 0.2;
// goo blobs (local to LEVER_L): centre, kernel radii (the visible radius is ~0.54 x), grow window [t0, t1], kind (1 = jiggles on the tug)
type Blob = [number, number, number, number, number, number, number, number, number];
const AX = Math.sin(LEVER_A_ON), AY = Math.cos(LEVER_A_ON);
const onArm = (s: number): [number, number, number] => [AX * s, LEVER_PIVOT_Y + AY * s, 0];
const BLOBS: Blob[] = [
  [0, LEVER_PIVOT_Y, 0, 0.2, 0.2, 0.25, 397, 414, 1],                 // oozing out of the pivot
  [0.03, 0.37, 0, 0.26, 0.14, 0.26, 404, 424, 1],                     // over the cheeks
  [-0.18, 0.39, 0.01, 0.32, 0.1, 0.34, 410, 436, 1],                  // the honey layer over the top (left / right / front lip / back)
  [0.18, 0.39, -0.01, 0.32, 0.1, 0.34, 414, 440, 1],
  [0, 0.385, 0.15, 0.5, 0.09, 0.12, 420, 444, 1],
  [-0.05, 0.38, -0.16, 0.4, 0.11, 0.12, 418, 446, 0],
  [-0.21, 0.35, 0.19, 0.075, 0.1, 0.07, 428, 450, 0],                 // short fat drops over the front lip (above the plate)
  [0.06, 0.352, 0.19, 0.07, 0.09, 0.065, 433, 455, 0],
  [0.25, 0.345, 0.19, 0.08, 0.11, 0.07, 438, 460, 0],
  [0.335, 0.26, -0.02, 0.08, 0.26, 0.1, 432, 458, 0],                 // the right side run down to the floor
  [0.345, 0.1, -0.02, 0.07, 0.18, 0.09, 444, 466, 0],
  [-0.335, 0.3, -0.1, 0.085, 0.18, 0.12, 430, 456, 0],                // a left side drip (back half)
  [...onArm(0.08), 0.14, 0.14, 0.14, 418, 440, 1],                     // a collar of goo round the lower arm
  [...onArm(0.17), 0.1, 0.1, 0.1, 426, 452, 1],
  [onArm(0.15)[0] - 0.01, 0.5, 0, 0.06, 0.12, 0.06, 440, 464, 1],     // a drop hanging under the arm
  [0.4, -0.03, 0.02, 0.22, 0.12, 0.26, 438, 466, 0],                  // floor puddles
  [-0.4, -0.03, 0.0, 0.2, 0.12, 0.2, 436, 466, 0],
  [0.28, -0.03, 0.25, 0.18, 0.1, 0.14, 446, 466, 0],
];
const MC_RES = 64, MC_H = 0.7, MC_C: [number, number, number] = [0, 0.42, 0], ISO = 0.35;

export class Lever {
  root = new THREE.Group();
  private arm = new THREE.Group();
  private knobMat = twoTone(new THREE.MeshPhongMaterial({ color: FA_PAL.knob, specular: new THREE.Color(0.9, 0.85, 0.8), shininess: 90, emissive: new THREE.Color(0, 0, 0) }));
  private rodMat = twoTone(new THREE.MeshPhongMaterial({ color: "#5e6c84", specular: new THREE.Color(1, 1, 1), shininess: 120, emissive: new THREE.Color(0, 0, 0) }));
  private lampMat = new THREE.MeshPhongMaterial({ color: "#3a5a44", specular: new THREE.Color(1, 1, 1), shininess: 100, emissive: new THREE.Color(0, 0, 0) });
  private lampGlow = glowSprite("fa_leverlamp", "rgba(220,255,210,1)", "rgba(80,230,120,0.45)");
  private heatGlow = glowSprite("fa_leverheat", "rgba(255,220,150,0.8)", "rgba(255,120,40,0.3)");
  private gooMat = twoTone(new THREE.MeshPhongMaterial({ color: "#c85a00", specular: new THREE.Color(1, 0.92, 0.7), shininess: 130, emissive: new THREE.Color(0, 0, 0) }));
  private goo: MarchingCubes;
  private gooKey = "";
  constructor() {
    this.root.position.set(BRAIN[0] + LEVER_L[0], BRAIN[1] + LEVER_L[1], BRAIN[2] + LEVER_L[2]);
    const B = new Batch(0.2), b = LBASE;
    const plinth = rbox(2 * b.hw + 0.08, 0.05, 2 * b.hd + 0.08, 0.02); plinth.translate(0, 0.025, 0); B.add(plinth, FA_PAL.brassDk, "brass");
    const blk = rbox(2 * b.hw, b.y1 - b.y0, 2 * b.hd, 0.035); blk.translate(0, (b.y0 + b.y1) / 2, 0); B.add(blk, FA_PAL.brass, "brass");
    const band = rbox(2 * b.hw + 0.012, 0.03, 2 * b.hd + 0.012, 0.012); band.translate(0, b.y1 - 0.03, 0); B.add(band, FA_PAL.brassDk, "brass");
    for (const z of [-0.07, 0.07]) { const ch = rbox(0.17, 0.15, 0.03, 0.012); ch.translate(0, LEVER_PIVOT_Y, z); B.add(ch, FA_PAL.brassDk, "brass"); }
    B.add(cylZ(0.034, 0.2, 0, LEVER_PIVOT_Y, 0, 20), "#d8a83a", "brass");                            // the axle
    for (const z of [-0.1, 0.1]) B.add(cylZ(0.05, 0.02, 0, LEVER_PIVOT_Y, z, 24), "#ffd23a", "brass"); // the hub caps
    B.add(cylY(0.042, 0.03, 0.23, b.y1 + 0.015, -0.08, 20), "#2a2a3a", "matte");                       // the lamp housing
    B.add(cylZ(0.07, 0.03, 0.39, 0.06, 0, 20), "#d8a83a", "brass");                                     // the cable grommet (right face)
    B.build(this.root);
    // the "PUSH" plate: its texture on the box's OWN front face
    const pg = new THREE.BoxGeometry(PLATE.w, PLATE.h, 0.014); tint(pg, FA_PAL.brass);
    const pm = pmat("brass", THREE.FrontSide, 0.2), side: THREE.Material[] = [pm, pm, pm, pm, tmat(leverPlateTex(), "paint", 0.34), pm];
    const plate = new THREE.Mesh(pg, side); plate.position.set(0, PLATE_Y, b.hd + 0.007); plate.castShadow = false; plate.receiveShadow = true; this.root.add(plate);
    // the lamp dome
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.038, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), this.lampMat);
    lamp.position.set(0.23, b.y1 + 0.03, -0.08); this.root.add(lamp);
    this.lampGlow.position.set(0.23, b.y1 + 0.06, -0.08); this.lampGlow.scale.setScalar(0.24); this.root.add(this.lampGlow);
    // the ARM (pivot origin, along +y)
    const ba = new Batch(0.2);
    ba.add(torusZ(0.04, 0.014, 0, 0, 0, 24, 8), "#ffd23a", "brass");
    ba.build(this.arm);
    const rod = new THREE.Mesh(cylY(0.027, LEVER_LEN - LEVER_KNOB_R * 0.6, 0, (LEVER_LEN - LEVER_KNOB_R * 0.6) / 2, 0, 16), this.rodMat); rod.castShadow = true; this.arm.add(rod);
    const collar = new THREE.Mesh(cylY(0.036, 0.05, 0, LEVER_LEN - LEVER_KNOB_R - 0.02, 0, 16), this.rodMat); this.arm.add(collar);
    const knob = new THREE.Mesh(sph(LEVER_KNOB_R, 0, LEVER_LEN, 0, 1, 1, 1, 32), this.knobMat); knob.castShadow = true; this.arm.add(knob);
    this.arm.position.set(0, LEVER_PIVOT_Y, 0); this.root.add(this.arm);
    this.heatGlow.position.set(0, LEVER_PIVOT_Y, 0.12); this.heatGlow.visible = false; this.root.add(this.heatGlow);
    // THE GOO
    this.goo = new MarchingCubes(MC_RES, this.gooMat, false, false, 60000);
    this.goo.isolation = ISO; this.goo.position.set(...MC_C); this.goo.scale.setScalar(MC_H);
    this.goo.castShadow = true; this.goo.receiveShadow = true; this.goo.visible = false; this.root.add(this.goo);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  private buildGoo(g: number[], sq: number, jig: number) {
    const mc = this.goo, N = MC_RES, half = N / 2, F = mc.field as Float32Array;
    mc.reset();
    const toG = (v: number, c: number) => ((v - c) / MC_H) * half + half;
    BLOBS.forEach((bl, i) => {
      const k = g[i]; if (k <= 0.001) return;
      const j = bl[8] ? 1 + jig : 1;
      const rx = bl[3] * k * j * (1 + 0.5 * sq), ry = bl[4] * k * j * (1 - sq), rz = bl[5] * k * j * (1 + 0.5 * sq);
      const x0 = Math.max(1, Math.floor(toG(bl[0] - rx, MC_C[0]))), x1 = Math.min(N - 2, Math.ceil(toG(bl[0] + rx, MC_C[0])));
      const y0 = Math.max(1, Math.floor(toG(bl[1] - ry, MC_C[1]))), y1 = Math.min(N - 2, Math.ceil(toG(bl[1] + ry, MC_C[1])));
      const z0 = Math.max(1, Math.floor(toG(bl[2] - rz, MC_C[2]))), z1 = Math.min(N - 2, Math.ceil(toG(bl[2] + rz, MC_C[2])));
      for (let z = z0; z <= z1; z++) {
        const dz = (MC_C[2] + ((z - half) / half) * MC_H - bl[2]) / rz, dz2 = dz * dz;
        if (dz2 >= 1) continue;
        for (let y = y0; y <= y1; y++) {
          const dy = (MC_C[1] + ((y - half) / half) * MC_H - bl[1]) / ry, dyz = dy * dy + dz2;
          if (dyz >= 1) continue;
          const row = z * N * N + y * N;
          for (let x = x0; x <= x1; x++) {
            const dx = (MC_C[0] + ((x - half) / half) * MC_H - bl[0]) / rx, s = dx * dx + dyz;
            if (s < 1) { const u = 1 - s; F[row + x] += u * u * u; }
          }
        }
      }
    });
    mc.update();
  }
  update(id: number, t: number) {
    const f = t * FPS, B = brainAt(id, t);
    this.arm.rotation.z = -(LEVER_A_OFF + (LEVER_A_ON - LEVER_A_OFF) * B.lever);
    // pulses leaving the base: a throb of the heat glow
    const P = pulsesAt(id, t);
    let fire = 0; for (const u of P) fire = Math.max(fire, Math.exp(-u * 9));
    const heat = B.glow, hot = cl(heat * (0.85 + 0.35 * fire));
    this.knobMat.emissive.setRGB(0.55 * hot + 0.08, 0.16 * hot, 0.02 * hot);
    this.rodMat.emissive.setRGB(0.2 * hot, 0.07 * hot, 0.01 * hot);   // (QA C5) steel grey, never pink
    this.heatGlow.visible = hot > 0.02; this.heatGlow.scale.setScalar(0.55 * (0.7 + 0.3 * hot)); (this.heatGlow.material as THREE.SpriteMaterial).opacity = 0.45 * hot;
    const lit = id === 4 ? 1 : cl((B.lever - 0.8) / 0.2);
    this.lampMat.color.lerpColors(new THREE.Color("#3a5a44"), new THREE.Color("#8affa0"), lit);
    this.lampMat.emissive.setRGB(0.25 * lit, 0.9 * lit, 0.35 * lit);
    this.lampGlow.visible = lit > 0.02; (this.lampGlow.material as THREE.SpriteMaterial).opacity = 0.85 * lit;
    // THE GOO
    const on = B.goo > 0.0005 || id === 4;
    this.goo.visible = on;
    if (!on) return;
    const g = BLOBS.map((bl) => (id === 4 ? 1 : sm((f - bl[6]) / (bl[7] - bl[6]))));
    const sq = id === 2 ? 0.09 * ring(f, 466, 1.25, 6) : 0;
    const jig = id === 2 ? 0.035 * B.tug : 0;
    const key = g.map((v) => v.toFixed(3)).join(",") + "|" + sq.toFixed(3) + "|" + jig.toFixed(3);
    if (key !== this.gooKey) { this.gooKey = key; this.buildGoo(g, sq, jig); }
    const flash = id === 2 ? (f < 463 ? 0 : sm((f - 463) / 2) * Math.exp(-Math.max(0, f - 466) / 7)) : 0;   // (QA C4) ON the word
    this.gooMat.emissive.setRGB(0.34 + 0.45 * flash + 0.06 * hot, 0.14 + 0.24 * flash + 0.02 * hot, 0.0);   // (QA C4) less self-light: the gloss reads
  }
}
