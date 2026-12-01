// OWNER: agent b (interior). INSIDE BEAN'S EYE: the animated ANATOMY on the RETINA (shots 2, 5; local to EYE, shell = sets EYED):
//   THE CAPILLARY (story CAP_L / CAP_DIR / CAP_R / CAP_LEN / capPoint): a glassy pink-red tube crossing in front of the retina
//     just above the fovea, the cells (cast) riding inside it: wall thickness ~2 cm, wet highlights, a faint inner glow; a
//     couple of branch stubs where it joins the bigger vessels at both ends (they disappear behind the picture's rim). It must
//     READ from C5cap (0.75 m, fov 44): the cells clearly INSIDE it (the near wall transparent-glossy, never a milky veil
//     over the faces), the bright GAP behind the white cell visible (lightfx blooms it).
//     Shown in shot 5 only (in shot 2 a glass tube across the cinema screen would clutter the shadow puppets).
//   THE RETINA VESSELS: the big red arteries + darker veins branching from the OPTIC DISC (story OPTIC_L) across the screen
//     (raised half-tubes on the wall, painted ink contours), thinning toward the fovea, NEVER across the fovea bullseye or the
//     centre of the projected picture (the ghosts' shadows play there); the optic disc: a pale glowing round plug where
//     they gather. They jiggle with story eyeAt.wobble (scale 1 + 0.03 * wobble about EYE_C, like the shell).
// Build: body_eye.ts.
import * as THREE from "three";
import { SHOTS, EYE, V3, OPTIC_L, capPoint, jigAt } from "./story";
import { applyDbg } from "./body_kit";
import { SHELL_C, buildVessels, buildCapillary } from "./body_eye";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the capillary's centre (world) == capPoint(0); its drawn centreline MUST be capPoint(s), s in [-CAP_LEN/2, CAP_LEN/2] */
export const CAP_AT: V3 = capPoint(0);
/** the optic disc centre (world) */
export const OPTIC_AT: V3 = at(EYE, ...OPTIC_L);

export class Body {
  root = new THREE.Group();
  /** pivot at the shell centre: the jiggle scales about it */
  private wob = new THREE.Group();
  private vessels = new THREE.Group();
  private cap = new THREE.Group();
  constructor() {
    this.wob.position.copy(SHELL_C); this.root.add(this.wob);
    this.vessels.position.copy(SHELL_C).multiplyScalar(-1); this.cap.position.copy(this.vessels.position);
    this.wob.add(this.vessels, this.cap);
    buildVessels(this.vessels);
    buildCapillary(this.cap);
    this.root.traverse((o) => { o.frustumCulled = false; o.castShadow = false; o.receiveShadow = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    const on = SHOTS[id - 1].place === "eye";
    this.root.visible = on;
    if (!on) return;
    this.wob.scale.set(...jigAt(id, t));   // (fixA #5) squash-stretch with the shell
    this.cap.visible = id === 5;
  }
}
