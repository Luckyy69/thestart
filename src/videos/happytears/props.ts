// OWNER: agent b (interior / props + overlays). The THINGS in "Happytears"' shelter yard, pure functions of (id, t). The spec (lead):
//   THE SHELTER YARD (every shot, local to YARD; loop-safe):
//     THE WATER BOWL (BOWL_C, radius BOWL_R): a fat round blue pet bowl with a rolled lip + a glossy water disc (a soft loop-safe ripple, a
//       sun glint); beside PAL's spot, never under BEAN's or the puppy's feet.
//     THE BALL TOYS (BALLS: [x, z, r, colour 0..2]): round rubber balls (two-tone with a curved seam stripe) resting on the grass, sunk 6 %.
//     a soft round DOG BED by the kennel door (a fat round cushion ring, plaid-free, one colour) + a round chew ring (a torus) on it.
// Rules: nothing pops on one frame; NO words anywhere; nothing in the watermark corner; nothing tube-, hose-, stick-, straw- or pipe-shaped
// anywhere; nothing at belly height that reads as a stick or knob; no brands; nothing on THE PUPPY's run lane (PUP_START -> PUP_MID ->
// PUP_LEAP0), BEAN's spot or PAL's spot. NO treat jar, NO leash, NO food in anyone's hands (PAL's hands stay free for the claps).
// BUILT (agent b):
//   - THE WATER BOWL: a lathed fat round bowl (a soft belly, a ROLLED round lip torus, a darker inner wall, a low foot ring), the glossy
//     water disc sunk just under the lip, a slow loop-safe RIPPLE (two very soft translucent ring discs breathing on cycSin: no hard lines)
//     and a round sun GLINT (a flattened bright bead) that twinkles softly on the beat.
//   - THE BALLS: glossy round rubber balls, a curved white seam band (a thin torus on a tilted great circle, sunk into the ball: reads as a
//     printed curve, never a hoop); each turned differently; sunk 6 % into the grass. All four stay off the run lane.
//   - THE DOG BED: a fat round periwinkle cushion ring (torus) + a soft sunken pad in front of the kennel's round door (between the door and
//     BALLS[0]; clear of the run lane, BEAN and PAL), a round orange CHEW RING lying flat on the pad + a small round pink squeaky ball.
//     Everything is a lump on the grass (< 0.12 m high): nothing near belly height.
import * as THREE from "three";
import { SHOTS, YARD, HY_PAL, BOWL_C, BOWL_R, BALLS, KENNEL_C, KENNEL_R, cycSin } from "./story";
import { Batch, T, lathe, sph, cylY, ringY } from "./props_kit";

const P = HY_PAL;
/** the dog bed's colours (props-local) */
const BED = { ring: "#8f9ce8", ringDk: "#6a78c8", pad: "#d4dafc", chew: "#ff9a3a", squeak: "#ff6a9a" };
/** the dog bed's centre (in front of the kennel's round door, toward the lens) + its outer radius */
const BED_C: [number, number] = [KENNEL_C[0] + 0.12, KENNEL_C[2] + KENNEL_R + 0.36], BED_R = 0.27;

export class Props {
  root = new THREE.Group();
  private yard = new THREE.Group();
  private ripA: THREE.Mesh; private ripB: THREE.Mesh; private glint: THREE.Mesh;
  constructor() {
    this.root.add(this.yard); this.yard.position.set(YARD[0], YARD[1], YARD[2]);
    const B = new Batch(0.25), r = BOWL_R, [bx, , bz] = BOWL_C;
    // ---- THE WATER BOWL: a fat belly, a low foot, a rolled round lip ----
    B.add(T(lathe([[0, 0.004], [r * 0.7, 0.004], [r * 0.78, r * 0.06], [r * 0.95, r * 0.22], [r * 1.04, r * 0.4], [r * 1.02, r * 0.5], [r * 0.9, r * 0.5], [r * 0.82, r * 0.3], [r * 0.7, r * 0.2], [0, r * 0.2]], 44), bx, 0, bz), P.bowl, "gloss");
    B.add(ringY(r * 0.97, r * 0.075, bx, r * 0.52, bz, 48, 12), P.bowl, "gloss");
    B.add(ringY(r * 0.74, r * 0.05, bx, r * 0.03, bz, 40, 10), P.bowlDk, "paint");
    // the darker inner wall band just under the lip
    B.add(T(lathe([[r * 0.9, r * 0.5], [r * 0.86, r * 0.36], [r * 0.84, r * 0.34]], 40), bx, 0.001, bz), P.bowlDk, "paint");
    // the water
    B.add(cylY(r * 0.86, 0.006, bx, r * 0.4, bz, 40), P.water, "gloss");
    // ---- THE BALL TOYS: glossy, a curved white seam band ----
    const cols = [P.ballA, P.ballB, P.ballC];
    BALLS.forEach(([x, z, br, c], i) => {
      const y = br * 0.94;
      B.add(sph(br, x, y, z, 1, 1, 1, 24), cols[c], "gloss");
      const seam = new THREE.TorusGeometry(br * 0.985, br * 0.07, 8, 40);
      seam.rotateX(Math.PI / 2 + 0.5 + 0.4 * i); seam.rotateY(0.9 * i + 0.3); seam.translate(x, y, z);
      B.add(seam, "#fffaf0", "gloss");
    });
    // ---- THE DOG BED + the chew ring + a small round squeaky ball ----
    const [dx, dz] = BED_C;
    B.add(ringY(BED_R * 0.7, BED_R * 0.3, dx, BED_R * 0.26, dz, 40, 16), BED.ring, "soft");
    B.add(cylY(BED_R * 0.72, BED_R * 0.2, dx, BED_R * 0.1, dz, 36), BED.ringDk, "soft");
    B.add(T(lathe([[0, BED_R * 0.22], [BED_R * 0.5, BED_R * 0.2], [BED_R * 0.7, BED_R * 0.26], [BED_R * 0.72, BED_R * 0.18], [0, BED_R * 0.18]], 36), dx, 0, dz), BED.pad, "soft");
    B.add(ringY(BED_R * 0.24, BED_R * 0.085, dx + BED_R * 0.12, BED_R * 0.29, dz - BED_R * 0.06, 32, 12), BED.chew, "gloss");
    B.add(sph(BED_R * 0.13, dx - BED_R * 0.3, BED_R * 0.34, dz + BED_R * 0.18, 1, 1, 1, 16), BED.squeak, "gloss");
    B.build(this.yard);
    // ---- THE RIPPLE + THE GLINT (dynamic, loop-safe) ----
    const ripM = () => new THREE.MeshBasicMaterial({ color: "#e8f8ff", transparent: true, opacity: 0.3, depthWrite: false });
    const ring = (rin: number, rout: number) => { const g = new THREE.RingGeometry(rin, rout, 40); g.rotateX(-Math.PI / 2); return g; };
    this.ripA = new THREE.Mesh(ring(r * 0.36, r * 0.44), ripM()); this.ripA.position.set(bx, r * 0.4 + 0.004, bz);
    this.ripB = new THREE.Mesh(ring(r * 0.58, r * 0.65), ripM()); this.ripB.position.set(bx, r * 0.4 + 0.004, bz);
    this.glint = new THREE.Mesh(sph(r * 0.12, 0, 0, 0, 1.6, 0.35, 1, 12), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.9, toneMapped: false }));
    this.glint.position.set(bx - r * 0.32, r * 0.4 + 0.006, bz + r * 0.2);
    for (const m of [this.ripA, this.ripB, this.glint]) { m.frustumCulled = false; this.yard.add(m); }
  }
  update(id: number, _t: number, f: number, _cam?: THREE.Camera) {
    this.yard.visible = SHOTS[id - 1].place === "yard";
    // the ripple breathes (two soft rings out of phase), the glint twinkles: all on the loop-safe cycle
    const a = 0.5 + 0.5 * cycSin(f, 1), b = 0.5 + 0.5 * cycSin(f, 1, 0.5);
    this.ripA.scale.setScalar(0.85 + 0.3 * a); (this.ripA.material as THREE.MeshBasicMaterial).opacity = 0.1 + 0.2 * (1 - a);
    this.ripB.scale.setScalar(0.9 + 0.16 * b); (this.ripB.material as THREE.MeshBasicMaterial).opacity = 0.08 + 0.16 * (1 - b);
    this.glint.scale.setScalar(0.8 + 0.3 * (0.5 + 0.5 * cycSin(f, 2, 0.2)));
  }
}
