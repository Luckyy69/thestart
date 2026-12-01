// OWNER: agent b (interior). INSIDE BEAN'S HEAD: the animated ANATOMY of the MOUTH GARAGE + the BLOOD PIPES (shot 2; local to
// HEAD, shell = sets MOUTHD / HQD). Built in:
//   body_jaw.ts   THE JAW "GARAGE DOORS" on the far wall (story JAW_L, JAW_W): the UPPER TEETH = a roll-up garage door (six
//                 huge glossy incisors on a gum strip, ribbed slats, a "MIND THE GAP" slat) rolling UP behind a drum housing
//                 by JAW_LIFT * coolAt.jaw; the LOWER JAW = a drawbridge (six lower teeth on a gum wall, a floor plate, the
//                 TONGUE runway) tilting DOWN about the hinge pin through JAWHINGE_L by JAW_DROP * coolAt.jaw ("wide" 417: the
//                 1.06 overshoot + a clang shudder); the UVULA punching bag near the front top (blown toward the camera).
//   body_pipe.ts  THE PALATE RADIATOR (serpentine blood coil + fins: maroon -> bright red + frost on coolAt.frost) and THE
//                 BLOOD PIPE (glass, brass collars; pipeAt == the drawn centreline; the fresh-blood front rides coolAt.blood).
// CONTRACT NOTES for sets (mouth shell): at coolAt.jaw 1.06 the lower jaw's far end (gum wall + teeth) swings down to y ~ -0.75
//   at z -3.9..-4.6 (|x| < 2.0): the floor under the jaw must drop away there (a pit); the riser (x 2.6, z -1.6, r 0.12 + collars)
//   passes the palate ceiling + skull band; the upper door's slats ride up to y 6.0 behind the drum (z -4.2..-4.3, |x| < 2):
//   they are hidden above y 4.44, nothing needed.
import * as THREE from "three";
import { SHOTS, HEAD, V3, JAW_L, JAWHINGE_L, JAW_DROP, JAW_LIFT, TONGUE_L, coolAt } from "./story";
import { applyDbg } from "./body_kit";
import { Jaw, LOWER_TIP } from "./body_jaw";
import { Pipes, PIPE_CURVE, PIPE_R as PR } from "./body_pipe";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** the bite-line centre on the far wall (world) */
export const JAW_AT: V3 = at(HEAD, ...JAW_L);
/** the jaw opening at (id, t): top = the upper teeth's bottom edge y (world), bot = the lower teeth's top edge y (world),
 *  open = coolAt.jaw, z = the lower teeth's z (world; they swing about the hinge, so it moves back a little). Matches the
 *  drawn teeth exactly (body_jaw LOWER_TIP). */
export const jawGap = (id: number, t: number) => {
  const j = coolAt(id, t).jaw, a = JAW_DROP * j, [dy, dz] = LOWER_TIP;
  const y = JAWHINGE_L[1] + dy * Math.cos(a) + dz * Math.sin(a), z = JAWHINGE_L[2] + dz * Math.cos(a) - dy * Math.sin(a);
  return { open: j, top: HEAD[1] + JAW_L[1] + JAW_LIFT * j, bot: HEAD[1] + y, z: HEAD[2] + z };
};
/** the tongue's top centre at rest (world; it rides the lower jaw) */
export const TONGUE_AT: V3 = at(HEAD, ...TONGUE_L);
/** the BLOOD PIPE centreline (world), s 0..1 (arc length): from the palate radiator's end (front-left under the palate),
 *  across to the right cheek, up the riser (PIPE_X, PIPE_Z) through the skull band, through HQ's right-wall hole, into the
 *  HQ RADIATOR inlet valve (pipeAt(1)). == the drawn pipe. The fresh-blood front sits at pipeAt(coolAt.blood). */
export const pipeAt = (s: number): V3 => { const p = PIPE_CURVE.getPointAt(Math.max(0, Math.min(1, s))); return [HEAD[0] + p.x, HEAD[1] + p.y, HEAD[2] + p.z]; };
export const PIPE_LEN = PIPE_CURVE.getLength();
export const PIPE_R = PR;

export class Body {
  root = new THREE.Group();
  private jaw = new Jaw(); private pipes = new Pipes();
  constructor() {
    this.root.add(this.jaw.root, this.pipes.root);
    this.root.position.set(...HEAD);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    applyDbg(f, cam);
    this.root.visible = SHOTS[id - 1].place === "head";
    if (!this.root.visible) return;
    this.jaw.root.visible = cam.position.y < 7.4;
    if (this.jaw.root.visible) this.jaw.update(id, t, f);
    this.pipes.update(id, t);
  }
}
