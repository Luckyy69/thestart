// OWNER: agent b (interior). THE FAT LAB's props (root LOCAL to LAB; props.ts adds it to the lab group).
//   LabProps   THE LAB TABLE (TABLE_L, TABLE_W x TABLE_D, top TABLE_Y: a thick white top on a steel apron, carried by two slim steel
//              PEDESTALS set in from the ends (x -0.7 / +0.2: the trios hop off the front-right corner + the workers stand beside the
//              ends: no leg crosses them) with splayed feet + a low shelf of boxes and a flask); a back BENCH behind the teal worker
//              (beakers, flasks of pink + blue liquid, a microscope, a notepad of squiggles); a coat rack with a spare lab coat; two
//              stools; and the sight gag: a red FIRE EXTINGUISHER (generic, a drawn crossed-out flame tag) right behind the campfire end.
//              The wall behind the blob stays calm. Nothing between the camera and the blob / the workers / TRIO_PATH.
import * as THREE from "three";
import { TABLE_L, TABLE_W, TABLE_D, TABLE_Y, LAB_BACK } from "./story";
import { Batch, tmat, cylY, cylZ, sph, rod3, glassMesh } from "./body_mat";
import { rbox } from "./body_kit";
import { notepadTex, fireTagTex } from "./body_art";

const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
/** a lab flask / beaker: glass shell + liquid inside (opaque, inked) */
const flask = (R: THREE.Object3D, B: Batch, x: number, y: number, z: number, kind: 0 | 1 | 2, liquid: string, s = 1) => {
  if (kind === 0) {   // beaker
    R.add(glassMesh(cylY(0.055 * s, 0.14 * s, x, y + 0.07 * s, z, 18), "#e0f4ff", 0.2, 0.6));
    B.add(cylY(0.048 * s, 0.07 * s, x, y + 0.037 * s, z, 18), liquid, "gloss");
  } else if (kind === 1) {   // round flask with a neck
    R.add(glassMesh(new THREE.SphereGeometry(0.075 * s, 18, 12).translate(x, y + 0.075 * s, z), "#e0f4ff", 0.2, 0.6));
    R.add(glassMesh(cylY(0.02 * s, 0.1 * s, x, y + 0.18 * s, z, 12), "#e0f4ff", 0.2, 0.6));
    B.add(new THREE.SphereGeometry(0.065 * s, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55).translate(x, y + 0.075 * s, z), liquid, "gloss");
    B.add(cylY(0.022 * s, 0.02 * s, x, y + 0.235 * s, z, 10), "#c8884a", "matte");
  } else {   // conical flask
    R.add(glassMesh(cylY(0.07 * s, 0.16 * s, x, y + 0.08 * s, z, 18, 0.022 * s), "#e0f4ff", 0.2, 0.6));
    B.add(cylY(0.062 * s, 0.07 * s, x, y + 0.036 * s, z, 18, 0.042 * s), liquid, "gloss");
  }
};
export class LabProps {
  root = new THREE.Group();
  constructor() {
    const R = this.root, B = new Batch(0.3), [tx, , tz] = TABLE_L, hw = TABLE_W / 2, hd = TABLE_D / 2, Y = TABLE_Y;
    // ---- THE LAB TABLE ----
    B.add(rbox(TABLE_W, 0.06, TABLE_D, 0.02).translate(tx, Y - 0.03, tz), "#fbfaf6", "gloss");
    B.add(rbox(TABLE_W - 0.08, 0.08, TABLE_D - 0.08, 0.01).translate(tx, Y - 0.1, tz), "#b8bcc8", "chrome");
    for (const px of [tx - 0.45, tx + 0.45]) {
      B.add(rbox(0.09, Y - 0.16, 0.09, 0.015).translate(px, (Y - 0.16) / 2 + 0.03, tz), "#c8ccd8", "chrome");
      B.add(rbox(0.08, 0.05, TABLE_D - 0.1, 0.02).translate(px, 0.025, tz), "#8a8ea0", "gloss");
      for (const s of [-1, 1]) B.add(cylY(0.03, 0.02, px, 0.01, tz + s * (hd - 0.08), 12), "#3a3440", "rubber");
    }
    // the low shelf between the pedestals (boxes + a flask)
    B.add(rbox(0.9, 0.03, TABLE_D - 0.2, 0.01).translate(tx, 0.26, tz), "#c8ccd8", "chrome");
    B.add(rbox(0.22, 0.14, 0.2, 0.01).translate(tx - 0.2, 0.345, tz - 0.05), "#ffd27a", "paint");
    B.add(rbox(0.18, 0.1, 0.18, 0.01).translate(tx + 0.03, 0.325, tz + 0.04), "#8ad0ff", "paint");
    // ---- the back bench (behind the teal worker, screen-left) ----
    const bx = -2.0, bz = LAB_BACK + 0.35;
    B.add(rbox(1.5, 0.06, 0.6, 0.015).translate(bx, 0.88, bz), "#fbfaf6", "gloss");
    B.add(rbox(1.44, 0.82, 0.54, 0.02).translate(bx, 0.42, bz - 0.01), "#e8a0b0", "paint");
    for (let k = 0; k < 3; k++) { B.add(rbox(0.42, 0.3, 0.012, 0.01).translate(bx - 0.47 + k * 0.47, 0.56, bz + 0.265), "#f2b8c4", "paint"); B.add(sph(0.018, bx - 0.47 + k * 0.47, 0.66, bz + 0.28, 1, 1, 1, 8), "#e2b04a", "brass"); }
    flask(R, B, bx - 0.55, 0.91, bz + 0.05, 0, "#ff8ab0"); flask(R, B, bx - 0.35, 0.91, bz - 0.1, 1, "#7ad0ff"); flask(R, B, bx + 0.05, 0.91, bz + 0.08, 2, "#b8e08a");
    flask(R, B, bx + 0.3, 0.91, bz - 0.12, 0, "#ffd84a", 0.8);
    // a microscope (generic): base, arm, tube, stage
    const mx = bx + 0.55, mz = bz - 0.02, my = 0.91;
    B.add(rbox(0.16, 0.03, 0.2, 0.01).translate(mx, my + 0.015, mz), "#3a3a4a", "gloss");
    B.add(rbox(0.04, 0.26, 0.05, 0.01).rotateZ(0.12).translate(mx + 0.05, my + 0.16, mz - 0.05), "#f4f0e8", "gloss");
    B.add(cylY(0.026, 0.2, mx - 0.01, my + 0.26, mz + 0.02, 14).rotateZ(-0.0), "#3a3a4a", "gloss");
    B.add(rbox(0.12, 0.015, 0.12, 0.004).translate(mx - 0.01, my + 0.12, mz + 0.02), "#3a3a4a", "gloss");
    B.add(cylY(0.016, 0.04, mx - 0.01, my + 0.38, mz + 0.02, 10), "#e2b04a", "brass");
    // ---- the coat rack (far left) with a spare lab coat ----
    const cx = -3.3, cz = LAB_BACK + 0.5;
    B.add(cylY(0.025, 1.8, cx, 0.9, cz, 10), "#a86a3a", "paint");
    B.add(cylY(0.2, 0.04, cx, 0.02, cz, 18), "#8a5432", "paint");
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2 + 0.4; B.add(rod3([cx, 1.72, cz], [cx + Math.cos(a) * 0.14, 1.8, cz + Math.sin(a) * 0.14], 0.012, 6), "#8a5432", "paint"); }
    B.add(cylY(0.2, 0.8, cx + 0.06, 1.3, cz + 0.12, 16, 0.12), "#f8f8ff", "matte");
    B.add(sph(0.12, cx + 0.06, 1.72, cz + 0.12, 1.2, 0.6, 1, 12), "#f8f8ff", "matte");
    // ---- a stool (QA-B fix A3/C18: the second stool, in front of the windpipe door on the trios' lane, is gone) ----
    for (const [sx, sz] of [[-2.6, -1.3]] as [number, number][]) {
      B.add(cylY(0.17, 0.05, sx, 0.62, sz, 20), "#ff8a3a", "gloss");
      for (let k = 0; k < 3; k++) { const a = (k / 3) * Math.PI * 2; B.add(rod3([sx, 0.6, sz], [sx + Math.cos(a) * 0.16, 0, sz + Math.sin(a) * 0.16], 0.014, 6), "#c8ccd8", "chrome"); }
      B.add(new THREE.TorusGeometry(0.1, 0.008, 6, 20).rotateX(Math.PI / 2).translate(sx, 0.25, sz), "#c8ccd8", "chrome");
    }
    // ---- (QA-B fix B9) a wall shelf of glowing flasks behind the blob (above its head): the first lab frame reads as a LAB ----
    const shx = tx - 0.1, shz = LAB_BACK + 0.14;
    for (const [sy, sw] of [[1.98, 1.5], [2.5, 0.9]] as [number, number][]) {
      B.add(rbox(sw, 0.045, 0.26, 0.012).translate(shx, sy, shz), "#a8683a", "paint");
      for (const k of [-1, 1]) B.add(rbox(0.03, 0.12, 0.2, 0.01).translate(shx + k * (sw / 2 - 0.12), sy - 0.08, shz - 0.02), "#7a4a2a", "paint");
    }
    const fl: [number, number, 0 | 1 | 2, string, number][] = [
      [-0.62, 2.0, 1, "#7ad0ff", 1.3], [-0.38, 2.0, 0, "#ff8ab0", 1.4], [-0.15, 2.0, 2, "#b8e08a", 1.4], [0.12, 2.0, 1, "#ffd84a", 1.2], [0.4, 2.0, 0, "#c8a0ff", 1.3], [0.62, 2.0, 2, "#ff9a5a", 1.1],
      [-0.28, 2.52, 2, "#ff8ab0", 1.1], [0.0, 2.52, 1, "#7ad0ff", 1.2], [0.26, 2.52, 0, "#b8e08a", 1.3],
    ];
    for (const [dx, y, k, c, sc] of fl) flask(R, B, shx + dx, y + 0.022, shz + 0.02, k, c, sc);
    // ---- THE FIRE EXTINGUISHER (behind the campfire end of the table: the sight gag) ----
    const ex = 0.62, ez = -2.3;
    B.add(cylY(0.085, 0.5, ex, 0.27, ez, 20), "#e0242a", "gloss");
    B.add(sph(0.085, ex, 0.52, ez, 1, 0.6, 1, 20), "#e0242a", "gloss");
    B.add(cylY(0.03, 0.08, ex, 0.6, ez, 12), "#3a3a4a", "gloss");
    B.add(rbox(0.12, 0.025, 0.03, 0.008).rotateZ(-0.25).translate(ex + 0.04, 0.66, ez), "#3a3a4a", "gloss");
    B.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(ex - 0.02, 0.62, ez + 0.02), new THREE.Vector3(ex - 0.1, 0.55, ez + 0.06), new THREE.Vector3(ex - 0.11, 0.3, ez + 0.07)]), 16, 0.012, 6), "#2a2a34", "rubber");
    B.build(R);
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.11), tmat(fireTagTex(), "matte", 0.35)); tag.position.set(ex, 0.3, ez + 0.092); R.add(tag);
    const pad = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.25), tmat(notepadTex(), "matte", 0.35)); pad.rotation.set(-Math.PI / 2, 0, 0.2); pad.position.set(bx + 0.25, 0.917, bz + 0.15); R.add(pad);
    fin(R);
    void cylZ;
  }
}
