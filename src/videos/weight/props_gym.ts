// OWNER: agent b (interior). THE GYM's props (root LOCAL to GYM; props.ts adds it to the gym group).
//   GymSign    the big painted wall SIGN (GYMSIGN_L, GYMSIGN_W x GYMSIGN_H): a blue enamel board (3 cm off the wall, its face 6 mm off the
//              board), "GYM" in huge white letters + a dumbbell. Generic: no chain's look.
//   Banner     THE BANNER (BANNER_W x BANNER_H cream cloth, "FANCY" / "BREATHING" / "CLUB"): rolled up on two brass pegs ABOVE the sign
//              (unreadable: only the roll's cream back shows) until gymAt.banner; then its top edge rides bannerCorners (the trios carry
//              the two top corners down) while the cloth UNROLLS DOWN over the sign: the roll (shrinking as it pays out) sits at the
//              hem, the texture reveals top-first (FANCY, then BREATHING, then CLUB), a soft ripple that settles. 6 cm in front of the
//              sign (never coplanar).
//   GymDress   generic dressing: a dumbbell rack (screen-left), a punch bag on a chain, two gym balls + a stack of mats (screen-right),
//              a water cooler. Low + at the sides: the back wall round the sign + the top-centre / right (the FOLLOW badge) stay calm.
import * as THREE from "three";
import { GYMSIGN_L, GYMSIGN_W, GYMSIGN_H, GYM_BACK } from "./story";
import { Batch, tmat, cylY, cylX, cylZ, sph, rod3, glassMesh } from "./body_mat";
import { rbox, TAU } from "./body_kit";
import { gymSignTex, bannerTex, BANNER_PX } from "./body_art";
import { twoTone } from "../bridge/shade";

const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

export class GymSign {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), [sx, sy, sz] = GYMSIGN_L;
    B.add(rbox(GYMSIGN_W + 0.04, GYMSIGN_H + 0.04, sz - 0.006 - GYM_BACK, 0.06).translate(sx, sy, (GYM_BACK + sz - 0.006) / 2), "#1a2a7a", "paint");
    B.build(R);
    const p = new THREE.Mesh(new THREE.PlaneGeometry(GYMSIGN_W, GYMSIGN_H), tmat(gymSignTex(), "gloss", 0.38, { alphaTest: 0.5 })); p.position.set(sx, sy, sz); p.receiveShadow = true; R.add(p);
    fin(R);
  }
}

export const BANNER_W = 2.6, BANNER_H = (BANNER_W * BANNER_PX.h) / BANNER_PX.w;
const NX = 24, NY = 24;
export class Banner {
  root = new THREE.Group();
  private cloth: THREE.Mesh; private pos: Float32Array; private uv: Float32Array; private roll: THREE.Mesh; private key = "";
  constructor() {
    const R = this.root, B = new Batch(0.3), [sx, , sz] = GYMSIGN_L, top = GYMSIGN_L[1] + GYMSIGN_H / 2 + 0.05 + 0.25;
    // the two brass pegs the rolled banner rests on (above the sign)
    for (const s of [-1, 1]) { B.add(cylZ(0.022, 0.12, sx + s * (BANNER_W / 2 - 0.12), top - 0.1, sz + 0.0, 10), "#e2b04a", "brass"); B.add(sph(0.03, sx + s * (BANNER_W / 2 - 0.12), top - 0.1, sz + 0.065, 1, 1, 1, 10), "#e2b04a", "brass"); }
    B.build(R);
    const n = (NX + 1) * (NY + 1), idx: number[] = [];
    this.pos = new Float32Array(n * 3); this.uv = new Float32Array(n * 2);
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const a = j * (NX + 1) + i, b = a + 1, c = a + NX + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(this.pos, 3)); g.setAttribute("uv", new THREE.BufferAttribute(this.uv, 2)); g.setIndex(idx);
    this.cloth = new THREE.Mesh(g, tmat(bannerTex(), "matte", 0.36, { side: THREE.DoubleSide })); this.cloth.castShadow = true; this.cloth.receiveShadow = true; R.add(this.cloth);
    // the roll: the cloth's cream BACK + the red band edge (no letters: unreadable when rolled)
    const pm = (c: string) => twoTone(new THREE.MeshPhongMaterial({ color: c, shininess: 8, emissive: new THREE.Color(c).multiplyScalar(0.3) }));
    const rm = [pm("#fbecc8"), pm("#ff4a6a"), pm("#ff4a6a")];
    this.roll = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, BANNER_W + 0.02, 24).rotateZ(Math.PI / 2), rm); this.roll.castShadow = true; R.add(this.roll);
    fin(R);
  }
  /** corners = bannerCorners (world), drop = bannerDrop 0..1, ox = the place's world x offset, t (s) for the ripple */
  update(cy: number, cz: number, drop: number, t: number) {
    const d = Math.max(0, Math.min(1, drop)), [sx] = GYMSIGN_L, L = BANNER_H * d;
    const r = 0.05 + 0.065 * (1 - d), rip = 0.018 * (1 - sm((d - 0.85) / 0.15) * 0.6) * (d > 0 ? 1 : 0);
    this.cloth.visible = L > 0.004;
    const key = `${cy.toFixed(4)}|${d.toFixed(4)}|${(t * 30).toFixed(0)}`;
    if (this.cloth.visible && key !== this.key) {
      this.key = key;
      for (let j = 0; j <= NY; j++) for (let i = 0; i <= NX; i++) {
        const u = i / NX, v = j / NY, k = j * (NX + 1) + i, x = sx + (u - 0.5) * BANNER_W, y = cy - L * v;
        const wave = rip * v * Math.sin(u * TAU * 1.5 + t * 5 + v * 2) + 0.006 * Math.sin(u * TAU * 4 + 1);
        this.pos[k * 3] = x; this.pos[k * 3 + 1] = y; this.pos[k * 3 + 2] = cz + 0.01 + wave;
        this.uv[k * 2] = u; this.uv[k * 2 + 1] = 1 - d * v;
      }
      const g = this.cloth.geometry; g.attributes.position.needsUpdate = true; g.attributes.uv.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
    }
    this.roll.scale.set(1, r, r);
    this.roll.position.set(sx, cy - L - r * 0.6, cz + r * 0.9);
  }
}

export class GymDress {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), wz = GYM_BACK;
    // ---- a dumbbell rack (screen-left): a two-tier steel rack, pairs of coloured dumbbells ----
    // (QA-B fix C20) the rack + the balls sit fully OUT of C11gym (they were cut by the frame edges)
    const rx = -2.4, rz = wz + 0.45, cols = ["#ff6a5a", "#ffd84a", "#5ab8a8", "#8a7ad8"];
    for (const s of [-1, 1]) B.add(rbox(0.05, 0.75, 0.42, 0.01).translate(rx + s * 0.55, 0.375, rz), "#3a3a4a", "gloss");
    for (const [y, dz] of [[0.35, 0.08], [0.68, -0.06]] as [number, number][]) {
      B.add(rbox(1.12, 0.03, 0.2, 0.01).rotateX(-0.25).translate(rx, y, rz + dz), "#c8ccd8", "chrome");
      for (let k = 0; k < 4; k++) {
        const x = rx - 0.39 + k * 0.26, c = cols[(k + (y > 0.5 ? 2 : 0)) % 4], yy = y + 0.07;
        B.add(cylX(0.012, 0.2, x, yy, rz + dz, 8), "#c8ccd8", "chrome");
        for (const e of [-1, 1]) B.add(cylX(0.055 - (y > 0.5 ? 0.012 : 0), 0.05, x + e * 0.085, yy, rz + dz, 16), c, "gloss");
      }
    }
    // ---- a punch bag on a chain (screen-left, nearer) ----
    const px = -2.45, pz = -2.1;
    B.add(cylY(0.19, 0.85, px, 1.45, pz, 24), "#e0404a", "gloss");
    B.add(sph(0.19, px, 1.875, pz, 1, 0.35, 1, 20), "#e0404a", "gloss"); B.add(sph(0.19, px, 1.025, pz, 1, 0.35, 1, 20), "#e0404a", "gloss");
    B.add(cylY(0.195, 0.08, px, 1.45, pz, 24), "#241726", "gloss");
    for (let k = 0; k < 3; k++) { const a = (k / 3) * TAU; B.add(rod3([px + Math.cos(a) * 0.15, 1.92, pz + Math.sin(a) * 0.15], [px, 2.12, pz], 0.008, 5), "#8a8ea0", "chrome"); }
    for (let k = 0; k < 16; k++) B.add(new THREE.TorusGeometry(0.022, 0.006, 5, 10).rotateY(k % 2 ? Math.PI / 2 : 0).translate(px, 2.15 + k * 0.04, pz), "#8a8ea0", "chrome");
    // ---- two gym balls + a stack of mats (screen-right) ----
    B.add(sph(0.33, 2.35, 0.33, wz + 0.6, 1, 1, 1, 28), "#ff8ab0", "gloss");
    B.add(sph(0.27, 2.9, 0.27, wz + 0.95, 1, 1, 1, 28), "#5ab8e8", "gloss");
    for (let k = 0; k < 4; k++) B.add(rbox(0.9, 0.07, 0.55, 0.03).rotateY(0.06 * (k % 2 ? 1 : -1)).translate(2.05, 0.035 + k * 0.072, -1.9), ["#3a5ad8", "#5ab8a8", "#ffd84a", "#ff6a5a"][k], "paint");
    // ---- a water cooler (generic) ----
    const qx = 3.0, qz = wz + 0.35;
    B.add(rbox(0.36, 0.95, 0.34, 0.04).translate(qx, 0.475, qz), "#f4f0e8", "gloss");
    B.add(rbox(0.2, 0.1, 0.03, 0.01).translate(qx, 0.75, qz + 0.17), "#c8ccd8", "chrome");
    for (const s of [-1, 1]) B.add(rbox(0.04, 0.05, 0.05, 0.01).translate(qx + s * 0.05, 0.73, qz + 0.19), s < 0 ? "#3a8ad8" : "#e0404a", "gloss");
    B.build(R);
    R.add(glassMesh(cylY(0.15, 0.4, qx, 1.15, qz, 24, 0.15), "#8ad0ff", 0.55, 0.5));
    fin(R);
    void cylZ;
  }
}
