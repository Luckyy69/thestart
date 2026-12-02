// OWNER: agent b (interior). The SPACE STATION's floating clutter (local to SPACE; shot 5; generic, no text, no logos):
//   a clipboard (a scribbled page, no words), a pen, a foil drink pouch with a straw, a toothbrush: each drifts + turns slowly
//   (pure functions of t) at the module's edges, never in SPACED's camera space, never near the astronaut's face line; and
//   GRAVITY's EMPTY little desk chair (a squat iron-grey swivel chair with a red cushion) tumbling slowly across the low part
//   of the frame behind the OUT OF OFFICE sign (728-800: it drifts in from screen-left with the sign, below the porthole).
import * as THREE from "three";
import { SPACE, FPS, ASTRO_L } from "./story";
import { Batch, tmat, cylY, sph, rod3 } from "./body_mat";
import { rbox, mesh } from "./body_kit";
import * as D from "./props_draw";
import { signPose } from "./fx";

const cl = (x: number) => Math.max(0, Math.min(1, x));
const at = (g: THREE.BufferGeometry, x: number, y: number, z: number, ry = 0, rx = 0, rz = 0) => { if (rx || ry || rz) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz))); g.translate(x, y, z); return g; };

/** (qa) GRAVITY's chair, a bit bigger so it reads as HIS chair carrying the sign */
const CHAIR_SC = 1.25;
type Float = { g: THREE.Group; p: [number, number, number]; a: [number, number, number]; w: [number, number, number]; ph: number };

export class SpaceProps {
  root = new THREE.Group();
  private items: Float[] = []; private chair = new THREE.Group();
  constructor() {
    const R = this.root;
    R.position.set(...SPACE);
    const add = (build: (g: THREE.Group) => void, p: [number, number, number], a: [number, number, number], w: [number, number, number], ph: number) => {
      const g = new THREE.Group(); build(g); R.add(g); this.items.push({ g, p, a, w, ph });
    };
    // the clipboard (upper right, near the right wall)
    add((g) => {
      const B = new Batch(0.12); B.add(rbox(0.24, 0.32, 0.012, 0.012), "#c88a4a"); B.add(at(rbox(0.09, 0.03, 0.02, 0.006), 0, 0.155, 0.01), "#b8b8c4", "chrome"); B.build(g);
      g.add(mesh(new THREE.PlaneGeometry(0.2, 0.25), tmat(D.pageTex(), "paint", 0.15), 0, -0.01, 0.0075, false));
    }, [0.92, 2.05, -1.25], [0.3, 0.9, 0.2], [0.11, 0.17, 0.07], 0.4);
    // the pen (drifting near the clipboard)
    add((g) => { const B = new Batch(0.12); B.add(rod3([-0.07, 0, 0], [0.07, 0, 0], 0.007), "#2f6ad8", "gloss"); B.add(rod3([0.07, 0, 0], [0.085, 0, 0], 0.007, 8, 0.001), "#d8d8e0", "chrome"); B.add(rod3([-0.075, 0, 0], [-0.06, 0, 0], 0.0085), "#e0443a", "gloss"); B.build(g); },
      [0.62, 2.28, -1.2], [0.1, 0.3, 1.2], [0.2, 0.13, 0.31], 1.7);
    // the drink pouch with its straw (low right)
    add((g) => { const B = new Batch(0.14); B.add(rbox(0.12, 0.16, 0.035, 0.03), "#c8ccd8", "chrome"); B.add(rbox(0.1, 0.05, 0.037, 0.01), "#ff8a2a"); B.add(rod3([0.03, 0.07, 0], [0.04, 0.16, 0.01], 0.006), "#ff5a8a", "gloss"); B.build(g); },
      [0.86, 0.95, -1.1], [0.2, -0.6, 0.3], [0.09, 0.12, 0.15], 2.9);
    // the toothbrush (top left, high: well above the astronaut's head line)
    add((g) => { const B = new Batch(0.14); B.add(rod3([-0.09, 0, 0], [0.07, 0, 0], 0.008), "#3ac8a8", "gloss"); B.add(at(rbox(0.035, 0.022, 0.016, 0.005), 0.08, 0.012, 0), "#ffffff", "matte"); B.build(g); },
      [-1.35, 2.3, -1.1], [0.4, 0.2, 0.5], [0.15, 0.22, 0.12], 4.1);
    // GRAVITY's empty little chair
    const B = new Batch(0.1), IRON = "#4a4852";
    B.add(at(rbox(0.36, 0.07, 0.34, 0.03), 0, 0.3, 0), IRON); B.add(at(rbox(0.32, 0.05, 0.3, 0.025), 0, 0.355, 0), "#d8443a");
    B.add(at(rbox(0.34, 0.3, 0.06, 0.03), 0, 0.5, -0.16, 0, -0.12), IRON); B.add(at(rbox(0.28, 0.22, 0.03, 0.02), 0, 0.5, -0.125, 0, -0.12), "#d8443a");
    B.add(cylY(0.025, 0.22, 0, 0.17, 0, 12), "#9a9aa4", "chrome");
    for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; B.add(rod3([0, 0.06, 0], [Math.sin(a) * 0.2, 0.04, Math.cos(a) * 0.2], 0.016), IRON); B.add(sph(0.028, Math.sin(a) * 0.2, 0.02, Math.cos(a) * 0.2, 1, 1, 1, 10), "#241726", "rubber"); }
    B.build(this.chair); R.add(this.chair);
    R.traverse((o) => { o.frustumCulled = false; });
    void ASTRO_L;
  }
  update(id: number, t: number) {
    for (const it of this.items) {
      const { g, p, a, w, ph } = it;
      g.position.set(p[0] + 0.05 * Math.sin(t * 0.37 + ph), p[1] + 0.06 * Math.sin(t * 0.29 + ph * 1.3), p[2] + 0.03 * Math.sin(t * 0.23 + ph * 0.7));
      g.rotation.set(a[0] + w[0] * t, a[1] + w[1] * t, a[2] + w[2] * t);
    }
    // (qa) the chair CARRIES the "OUT OF OFFICE" sign (fx signPose): its backrest's top-left corner holds the sign's rope, the
    // chair tumbling beside it (rolled ~75 deg past the sign's roll: it leads, to the sign's right), across the upper frame
    const f = Math.round(t * FPS), SG = id === 5 ? signPose(f) : null;
    this.chair.visible = !!SG;
    if (SG) {
      const th = SG.rot + 1.32, c = Math.cos(th), s = Math.sin(th), cx = -0.17, cy = 0.65, cz = -0.16;
      // the corner in the screen plane (ex, ey of the sign's UNrolled frame = rolled by th from right/up)
      const rx = cx * c - cy * s, ry = cx * s + cy * c, R0 = SG.ex, U0 = SG.ey, c0 = Math.cos(-SG.rot), s0 = Math.sin(-SG.rot);
      const right = [R0[0] * c0 + U0[0] * s0, R0[1] * c0 + U0[1] * s0, R0[2] * c0 + U0[2] * s0], up = [-R0[0] * s0 + U0[0] * c0, -R0[1] * s0 + U0[1] * c0, -R0[2] * s0 + U0[2] * c0];
      const fw = SG.fwd, O = [0, 1, 2].map((k) => SG.tie[k] - right[k] * rx - up[k] * ry + fw[k] * cz);
      this.chair.position.set(O[0] - SPACE[0], O[1] - SPACE[1], O[2] - SPACE[2]);
      // orient: chair +x = screen right, +y = screen up, +z = toward the camera; then roll th about the view axis
      const m = new THREE.Matrix4().makeBasis(new THREE.Vector3(...(right as [number, number, number])), new THREE.Vector3(...(up as [number, number, number])), new THREE.Vector3(-fw[0], -fw[1], -fw[2]));
      this.chair.quaternion.setFromRotationMatrix(m).multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), th));
      this.chair.scale.setScalar(CHAIR_SC);
    }
    void cl;
  }
}
