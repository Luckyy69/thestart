// OWNER: agent b (interior). THE GYM's machine (root LOCAL to GYM; body.ts adds it to the gym group).
//   Treadmill   a GENERIC cartoon treadmill seen square (BEAN faces the camera): a low cream deck on rubber feet, a motor hood BEHIND
//               him, chrome rollers with coloured end caps, side foot-boards a touch above the BELT (dark ribbed rubber, two wide ribs
//               per 0.5 m so the scroll never strobes) that scrolls TOWARD the camera on the integral of gymAt.belt (it eases to a stop
//               852-860), and TWO bent chrome HANDRAILS at hip height (x +-RAIL_X, rubber grips) that FLANK him front-to-back (never
//               across his body: no front console bar). The console is a box on its own POST at screen-right (a little screen with a
//               drawn heart + squiggles) carrying the big red mushroom STOP button (STOPBTN_L: it presses in 30 mm on gymAt.stop).
import * as THREE from "three";
import { TREAD_L, TREAD_Y, STOPBTN_L, gymAt } from "./story";
import { Batch, tmat, cylY, cylX, cylZ, sph } from "./body_mat";
import { rbox } from "./body_kit";
import { beltTex, consoleTex, stopTex } from "./body_art";

const fin = (g: THREE.Object3D) => g.traverse((o) => { o.frustumCulled = false; });
export const RAIL_X = 0.5, RAIL_Y = 0.92;
const BTN_K = 1.75;
const BELT = { hw: 0.33, z0: -2.32, z1: -0.68, tile: 0.5 };
/** the belt's travel (m) at shot-11 frame f: the integral of gymAt.belt (pure: a short sum from the cut) */
export const beltTravel = (f: number) => {
  let s = 0;
  const v = 1.75 / 30;
  for (let k = 751; k < Math.min(f, 950); k++) s += v * gymAt(11, k / 30).belt;
  const fr = Math.max(0, Math.min(1, f - Math.floor(f)));
  return s + (f >= 751 ? fr * v * gymAt(11, Math.floor(f) / 30).belt : 0);
};
export class Treadmill {
  root = new THREE.Group();
  private belt: THREE.Mesh; private beltMap: THREE.Texture; private cap: THREE.Group;
  constructor() {
    const R = this.root, B = new Batch(0.3), [tx, , tz] = TREAD_L, Y = TREAD_Y, zc = (BELT.z0 + BELT.z1) / 2, L = BELT.z1 - BELT.z0;
    // the deck frame, feet, side foot-boards (2 cm above the belt), rollers + end caps, the motor hood behind
    B.add(rbox(0.9, 0.13, L + 0.12, 0.03).translate(tx, 0.085, tz + zc - TREAD_L[2] + 0), "#f2ece0", "gloss");
    for (const sx of [-1, 1]) {
      B.add(rbox(0.1, 0.04, L + 0.1, 0.012).translate(tx + sx * 0.39, Y + 0.01, tz + zc - TREAD_L[2]), "#3a5ad8", "gloss");
      for (const z of [BELT.z0 - 0.02, BELT.z1 + 0.02]) {
        B.add(cylY(0.03, 0.03, tx + sx * 0.38, 0.015, z, 12), "#2a2a34", "rubber");
        B.add(cylX(0.05, 0.03, tx + sx * 0.355, Y - 0.06, z, 18), "#ff6a5a", "gloss");
      }
    }
    for (const z of [BELT.z0 - 0.02, BELT.z1 + 0.02]) B.add(cylX(0.05, BELT.hw * 2 + 0.02, tx, Y - 0.06, z, 20), "#c8ccd8", "chrome");
    B.add(rbox(0.94, 0.3, 0.34, 0.08, 4).translate(tx, 0.15, BELT.z0 - 0.2), "#f2ece0", "gloss");
    B.add(rbox(0.95, 0.06, 0.35, 0.02).translate(tx, 0.2, BELT.z0 - 0.2), "#3a5ad8", "gloss");
    // the HANDRAILS: a bent chrome tube each side (up from the deck behind him, along at hip height, down in front), rubber grips
    for (const sx of [-1, 1]) {
      const x = tx + sx * RAIL_X;
      const c = new THREE.CatmullRomCurve3([
        new THREE.Vector3(x, Y, BELT.z0 + 0.12), new THREE.Vector3(x, RAIL_Y - 0.12, BELT.z0 + 0.16), new THREE.Vector3(x, RAIL_Y, BELT.z0 + 0.32),
        new THREE.Vector3(x, RAIL_Y, BELT.z1 - 0.42), new THREE.Vector3(x, RAIL_Y - 0.1, BELT.z1 - 0.24), new THREE.Vector3(x, Y, BELT.z1 - 0.18),
      ], false, "catmullrom", 0.2);
      B.add(new THREE.TubeGeometry(c, 64, 0.022, 10, false), "#e0e4ec", "chrome");
      B.add(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 12).rotateX(Math.PI / 2).translate(x, RAIL_Y, BELT.z1 - 0.72), "#2a2a34", "rubber");
      for (const z of [BELT.z0 + 0.12, BELT.z1 - 0.18]) B.add(rbox(0.07, 0.03, 0.09, 0.01).translate(x, Y + 0.015, z), "#c8ccd8", "chrome");
    }
    // the console POST (screen-right, beside the deck) + the console box (a little screen) + the STOP button collar
    // (QA-B fix B12) a BIG gag button: the cap ~0.3 m across on a wider console (BTN_K)
    const [bx, by, bz] = STOPBTN_L, cx = bx + 0.02, top = by + 0.44, bot = by - 0.21, cfz = bz - 0.018;
    B.add(cylY(0.12, 0.03, bx, 0.015, bz - 0.04, 20), "#3a3440", "rubber");
    B.add(cylY(0.04, bot, bx, bot / 2, bz - 0.04, 14), "#e0e4ec", "chrome");
    B.add(rbox(0.4, top - bot, 0.09, 0.03, 4).translate(cx, (top + bot) / 2, cfz - 0.045), "#f2ece0", "gloss");
    B.add(rbox(0.41, 0.045, 0.095, 0.015).translate(cx, top - 0.02, cfz - 0.045), "#3a5ad8", "gloss");
    B.add(cylZ(0.095 * BTN_K, 0.006, bx, by, cfz + 0.003, 32), "#ffd84a", "gloss");   // a thin collar: the pressed cap stays in front of it
    B.build(R);
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.15), new THREE.MeshBasicMaterial({ map: consoleTex() }));
    scr.position.set(cx, by + 0.31, cfz + 0.006); R.add(scr);
    // the STOP mushroom cap (moves as one group)
    this.cap = new THREE.Group(); R.add(this.cap);
    const Bc = new Batch(0.35);
    Bc.add(cylZ(0.082 * BTN_K, 0.04, bx, by, -0.02, 36), "#e0242a", "gloss");
    Bc.add(cylZ(0.06 * BTN_K, 0.03, bx, by, -0.05, 24), "#a81a20", "paint");
    Bc.build(this.cap);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.078 * BTN_K, 48), tmat(stopTex(), "gloss", 0.35)); face.position.set(bx, by, 0.0015); this.cap.add(face);
    this.cap.position.z = bz;
    // THE BELT (a scrolling texture)
    this.beltMap = beltTex().clone(); this.beltMap.wrapS = this.beltMap.wrapT = THREE.RepeatWrapping; this.beltMap.repeat.set(1, L / BELT.tile); this.beltMap.needsUpdate = true;
    this.belt = new THREE.Mesh(new THREE.PlaneGeometry(BELT.hw * 2, L), tmat(this.beltMap, "rubber", 0.12));
    this.belt.rotation.x = -Math.PI / 2; this.belt.position.set(tx, Y, tz + zc - TREAD_L[2]); this.belt.receiveShadow = true; R.add(this.belt);
    fin(R);
    void sph;
  }
  update(f: number, stop: number) {
    this.beltMap.offset.y = (beltTravel(f) / BELT.tile) % 1;
    this.cap.position.z = STOPBTN_L[2] - 0.009 * stop;
  }
}
