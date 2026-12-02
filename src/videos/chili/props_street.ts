// OWNER: agent b (interior). THE MARKET STREET hero dressing near BEAN (shots 1, 4, 5; local to STREET; sets owns the stalls):
//   screen-left behind BEAN: a stack of two slatted wooden crates HEAPED with glossy chilies (red / orange / green) + a woven
//     basket of red chilies on top (its top ~0.95 m: below his face line);
//   screen-right behind the thermometer: an A-frame CHALKBOARD with a chalk chili picture (no words), angled to the camera, its
//     top below the "21°C" badge line, plus a single crate of green chilies at its foot.
// All of it at z -1.1 .. -1.8 (behind BEAN_L / THERMO_L by >= 1 m, in front of the tumbleweed lane z -2.4), outside STREETD's
// camera space. Static (no per-frame work).
import * as THREE from "three";
import { STREET, V3, CHILI_PAL } from "./story";
import { Batch, tmat, sph, boxG, cylY } from "./body_mat";
import { hash } from "./body_kit";
import { addChili } from "./props_jungle";
import { chalkboardTex } from "./props_art";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const WOOD = ["#b7834a", "#a8743e", "#c38f56"];
/** a slatted crate (open top), base centre (0,0,0), w x h x d */
const crate = (B: Batch, w: number, h: number, d: number, seed: number) => {
  const n = 3, sh = h / n - 0.012;
  for (let k = 0; k < n; k++) {
    const y = 0.006 + k * (h / n) + sh / 2, c = WOOD[(seed + k) % 3];
    B.add(boxG(w, sh, 0.018, 0, y, d / 2 - 0.009), c, "paint"); B.add(boxG(w, sh, 0.018, 0, y, -d / 2 + 0.009), c, "paint");
    B.add(boxG(0.018, sh, d, w / 2 - 0.009, y, 0), c, "paint"); B.add(boxG(0.018, sh, d, -w / 2 + 0.009, y, 0), c, "paint");
  }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add(boxG(0.04, h, 0.04, sx * (w / 2 - 0.02), h / 2, sz * (d / 2 - 0.02)), "#8a5a2e", "paint");
  B.add(boxG(w - 0.03, 0.015, d - 0.03, 0, 0.0075, 0), "#7a4a24", "paint");
};
/** a heap of chilies filling a w x d box top at height y (a mound), palette by seed */
const heap = (B: Batch, w: number, d: number, y: number, n: number, seed: number, cols: string[]) => {
  B.add(sph(1, 0, 0, 0, w * 0.48, 0.07, d * 0.46, 18).translate(0, y, 0), "#6a1a14", "matte");
  for (let i = 0; i < n; i++) {
    const u = hash(seed, i) - 0.5, v = hash(seed + 1, i * 1.3) - 0.5, r = Math.hypot(u * 2, v * 2);
    const yy = y + 0.07 * Math.max(0, 1 - r * r) + 0.02 * hash(seed + 2, i);
    addChili(B, 0.11 + 0.03 * hash(seed + 3, i), 0.022, 0.02, { x: u * w * 0.85, y: yy + 0.02, z: v * d * 0.85, rotZ: Math.PI / 2 + (hash(seed + 4, i) - 0.5) * 2.4, red: cols[i % cols.length] });
  }
};
export class StreetProps {
  root = new THREE.Group();
  constructor() {
    const B = new Batch(0.3);
    // ---- screen-left: two crates stacked (the top one offset), a basket on top ----
    const L = at(STREET, -1.05, 0, -1.45);
    const g1 = new THREE.Group(); g1.position.set(...L); g1.rotation.y = 0.25; this.root.add(g1);
    const B1 = new Batch(0.3);
    crate(B1, 0.56, 0.34, 0.4, 0);
    heap(B1, 0.5, 0.34, 0.32, 26, 3, [CHILI_PAL.red, "#ff7a1a", CHILI_PAL.red, "#3a9a32"]);
    B1.build(g1);
    const g2 = new THREE.Group(); g2.position.set(L[0] + 0.05, 0.36, L[2] - 0.02); g2.rotation.y = 0.12; this.root.add(g2);
    const B2 = new Batch(0.3);
    crate(B2, 0.52, 0.3, 0.38, 1);
    heap(B2, 0.46, 0.32, 0.28, 22, 7, [CHILI_PAL.red, CHILI_PAL.red, "#ff7a1a"]);
    // the woven basket (a flared tub with weave bands + a handle) of red chilies on the upper crate
    const bx = -0.1, by = 0.4, bz = 0.02;
    B2.add(cylY(0.17, 0.16, bx, by + 0.08, bz, 28, 0.21), "#c89a52", "paint");
    for (let k = 0; k < 4; k++) B2.add(new THREE.TorusGeometry(0.175 + 0.01 * k, 0.012, 6, 32).rotateX(Math.PI / 2).translate(bx, by + 0.02 + k * 0.04, bz), k % 2 ? "#a8743e" : "#dcb064", "paint");
    B2.add(new THREE.TorusGeometry(0.2, 0.014, 8, 32, Math.PI).translate(bx, by + 0.16, bz), "#a8743e", "paint");
    heap(B2, 0.34, 0.34, by + 0.15, 14, 11, [CHILI_PAL.red, "#d01c16"]);
    B2.build(g2);
    // ---- screen-right: the A-frame chalkboard + a crate of green chilies ----
    const R = at(STREET, 1.32, 0, -1.25);
    const gb = new THREE.Group(); gb.position.set(...R); gb.rotation.y = -0.32; this.root.add(gb);
    const Bb = new Batch(0.3), H = 0.86, lean = 0.2;
    for (const sz of [-1, 1]) {
      const leg = new THREE.Group(); leg.position.z = sz * 0.17; leg.rotation.x = -sz * lean; gb.add(leg);
      const Bl = new Batch(0.3);
      for (const sx of [-1, 1]) Bl.add(boxG(0.04, H, 0.03, sx * 0.27, H / 2, 0), "#8a5a2e", "paint");
      Bl.add(boxG(0.58, 0.04, 0.03, 0, H - 0.02, 0), "#8a5a2e", "paint");
      Bl.add(boxG(0.5, 0.66, 0.012, 0, H * 0.52, 0), "#24302c", "matte");
      Bl.build(leg);
      if (sz > 0) { const face = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.66), tmat(chalkboardTex(), "matte", 0.4)); face.position.set(0, H * 0.52, 0.0075); leg.add(face); }
    }
    Bb.add(boxG(0.2, 0.01, 0.01, 0, H * 0.45, 0), "#cfd4de", "chrome");
    Bb.build(gb);
    const gc = new THREE.Group(); gc.position.set(R[0] + 0.36, 0, R[2] - 0.22); gc.rotation.y = -0.5; this.root.add(gc);
    const Bc = new Batch(0.3); crate(Bc, 0.46, 0.28, 0.36, 2); heap(Bc, 0.4, 0.3, 0.26, 18, 17, ["#3a9a32", "#4aa83a", "#2f8a2e", CHILI_PAL.red]); Bc.build(gc);
    B.build(this.root);
    this.root.traverse((o) => { o.frustumCulled = false; if ((o as THREE.Mesh).isMesh) { (o as THREE.Mesh).castShadow = true; (o as THREE.Mesh).receiveShadow = true; } });
  }
}
