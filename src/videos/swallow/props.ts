// OWNER: agent b (interior / props). The PROPS of "Trapdoor Throat" (pure functions of (id, t); world coordinates; frustumCulled = false).
// Technique: hum's FINAL props.ts + props_draw / props_tex (crisp painted canvases), body_mat Batch (merged vertex-coloured parts), hum
// props_peg.ts (a small articulated rig: the model for THE MINI CROSSING's barrier arm). Copy what you reuse under props_sw*.ts.
//   THE PICNIC (1-2, 7):
//     THE JUICE GLASS (glassAt): a HUGE generic tumbler (glass: a clear, slightly blue rim + highlights, ink outline) of bright ORANGE juice
//       (SW_PAL juice: a glossy surface, a few pulp flecks; no straw: he drinks from the rim). level is CONSTANT (0.7:
//       never drains, never refills: QA cumulative rule) except the tip angle (the juice surface stays level in the world while the glass
//       tips). Hook: its rim AT his mouth (cast mouthAt), tipped up (sip, tilt), his LEFT hand ON glassAt().grip; it comes down to his side
//       (lower 30-40) and stays in his hand (the point uses the OTHER arm); the try sip (sip2 102-120); FOLLOW (7): on the table at
//       GLASS_REST_L until he picks it up (pick 1014-1024), then to his lips (tip 1022-1034) = frame 0.
//     THE MINI LEVEL CROSSING (miniCrossingAt): a TINY cartoon level crossing (a white post with red bands, a white X crossbuck (no words),
//       two round red lamps alternating on lampAt (period 16), a red-and-white striped BARRIER ARM) that springs OUT OF HIS SHIRT COLLAR
//       (crossing: scale + a spring overshoot, the post rising from the collar at his screen-right shoulder) and whose barrier arm DROPS
//       across in front of his NOSE (barrier: the arm horizontal, its middle 3-4 cm in front of beanNose, never touching his face, never
//       hiding his eyes); lifts with a ding (33-38, 252-258); folds back into the collar (44-52, 258-266). Big enough to READ at frame 0
//       (the arm ~0.3 m long, the lamps ~4 cm). THE LOOP: endAt.crossing / barrier at 1040 == homeAt at 0.
//     dressing (sets may own the table; props owns what's ON it): the juice JUG (JUG_L: a generic jug, same orange), a plate of triangle
//       sandwiches, an acorn for the squirrel (SQUIRREL_L).
//   THE NURSERY (4, 6):
//     BABY BEAN's BOTTLE (bottleAt): a generic baby bottle (clear body with measuring ticks (no numbers, no brand), white milk at
//       turnAt.milk (only DROPS), a pastel cap ring, a peach teat), held in both his hands (cast draws the hands ON bottleAt().grip), the teat
//       IN his mouth (cast mouthAt) while drinking, tipped up 20-30 deg; in 6 THE PEAK the same bottle, held in one hand (the other arm
//       flexes), level 0.55, bubbles rising on each suck (memeAt.suck).
//   OVERLAYS (screen space, Swallow.tsx composes them): ov_prompt.tsx (THE PROMPT "SWALLOW + / BREATHE IN": story PROMPT / popAt).
// Signs + overlays: spelled right, >= 6 % of the frame height; never in the watermark corner (top-left). Generic, no brands or logos.
// BUILT (agent b): props_sw.ts (JuiceGlass, Jug, plate of sandwiches, acorns, MiniCrossing, Bottle) on body_swkit.ts (Liquid, LampHead).
import * as THREE from "three";
import {
  SHOTS, HOME, V3, Place, FPS, GLASS_REST_L, JUG_L, homeAt, turnAt, endAt, memeAt, inHome, beanNose, barDropAt, lampAt, clamp01, smooth, glugAt,
} from "./story";
import { mouthAt, beanAt, babySoles } from "./cast";
import { JuiceGlass, Jug, plateOfSandwiches, acornPile, MiniCrossing, Bottle } from "./props_sw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const lerp3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
// ---------------- CONTRACTS (world metres) ----------------
/** the glass: height + radius (m): a HUGE tumbler */
export const GLASS_H = 0.3, GLASS_R = 0.088;
/** the drinking tilt (rad): the rim at his lips, the base lower-right (the juice reaches the rim) */
const SIP_TILT = 1.72; // (cam pass) the base UP: the juice runs to the rim at his lips (1.0 read as sipping air)
/** the glass's unit axis (base -> rim) at tilt (rad about +z: + = the rim tipped toward screen-LEFT = toward his mouth in profile) */
const axisAt = (tilt: number): V3 => [-Math.sin(tilt), Math.cos(tilt), 0];
/** THE JUICE GLASS (picnic): P = its base centre (world), tilt (rad about +z; 0 upright, + = the rim tipped toward his mouth (screen-left),
 *  the base lower-right: rotation.z = +tilt), level (the juice fill: CONSTANT 0.7), grip (world: where his LEFT hand holds it: on its
 *  underside, mid-height, a little toward the camera), rim (world: the rim centre = at his mouth while sipping), on (drawn).
 *  Hook: at his lips (sip 1, tilt 1.0, a tiny glug rock on the 13-frame cycle); lowered to his side 30-40 (upright); the try sip 102-120;
 *  FOLLOW: on the table at GLASS_REST_L until the pick (1014-1024), then to his lips (tip 1022-1034) = frame 0. */
export const glassAt = (id: number, t: number): { P: V3; tilt: number; level: number; grip: V3; rim: V3; on: boolean } => {
  const f = t * FPS, rest = at(HOME, ...GLASS_REST_L);
  if (!inHome(id) && id !== 7) return { P: rest, tilt: 0, level: 0.7, grip: at(rest, -GLASS_R, 0.45 * GLASS_H, 0.03), rim: at(rest, 0, GLASS_H, 0), on: false };
  const side = at(beanAt(id, t), 0.31, 0.6, 0.14);
  let sip = 0, P0 = side, glug = 0;
  if (inHome(id)) { const H = homeAt(id, t); sip = Math.max(H.sip, H.sip2); glug = f < 28 ? glugAt(f) : 0; }
  else { const E = endAt(id, t); P0 = lerp3(rest, side, E.pick); sip = E.tip; glug = E.glug > 0 ? glugAt(f) : 0; }
  const s = smooth(clamp01(sip)), tilt = SIP_TILT * s + 0.035 * Math.sin(glug * Math.PI * 2) * s;
  const A = axisAt(tilt), rimLip = at(mouthAt(id, t), 0.012, -0.035, 0.01);
  const Plip: V3 = [rimLip[0] - A[0] * GLASS_H, rimLip[1] - A[1] * GLASS_H, rimLip[2]];
  const P = lerp3(P0, Plip, s), rim: V3 = [P[0] + A[0] * GLASS_H, P[1] + A[1] * GLASS_H, P[2]];
  const dn: V3 = [-Math.cos(tilt), -Math.sin(tilt), 0];                       // the glass's lower side (perpendicular, downward)
  const grip: V3 = [P[0] + A[0] * GLASS_H * 0.42 + dn[0] * GLASS_R * 0.85, P[1] + A[1] * GLASS_H * 0.42 + dn[1] * GLASS_R * 0.85, P[2] + 0.035];
  return { P, tilt, level: 0.7, grip, rim, on: true };
};
/** THE MINI LEVEL CROSSING (picnic): base (world: the collar point it springs out of, behind his body card), foot (the post's foot: right
 *  of his shoulder, behind the glass), lampC (the lamp head centre), armPivot (world: the arm hub, 4 cm in front of his nose plane, 0.5 m
 *  right of the nose tip), armLen (m: the arm reaches 7 cm past the nose tip), arm (rad: 0 = DOWN horizontal across in front of his nose,
 *  PI/2 = lifted straight up), lamp (-1 / +1 which lamp is lit: lampAt, period 16), out (0..1 the spring out of the collar: the whole rig
 *  scales about base, with a boing on the 160 pop), on. THE LOOP: endAt.crossing / barrier at 1040 == homeAt at 0. */
export const miniCrossingAt = (id: number, t: number): { base: V3; foot: V3; lampC: V3; armPivot: V3; armLen: number; arm: number; lamp: number; out: number; on: boolean; swingBack: boolean } => {
  const f = t * FPS;
  let out = 0, bar = 0, prof = 0;
  if (inHome(id)) { const H = homeAt(id, t); out = clamp01(H.crossing); bar = clamp01(H.barrier); prof = 1 - H.turn; }
  else if (id === 7) { const E = endAt(id, t); out = E.crossing; bar = E.barrier; prof = E.turnBack; }
  const boing = inHome(id) && f >= 164 && f < 190 ? 0.14 * Math.sin((f - 164) * 0.75) * Math.exp(-(f - 164) / 5) : 0;
  const O = beanAt(id, t), N = beanNose(id, t), PX = 0.5;
  const base = at(O, 0.08 + 0.05 * prof, 1.04, -0.07), foot = at(O, N[0] - O[0] + PX, 1.08, -0.07);
  const dy = barDropAt(id, t); // facing the lens: the whole arm + lamp head drop to his neck (never across his face)
  const armPivot: V3 = [N[0] + PX, N[1] - dy, N[2] + 0.045], lampC: V3 = [foot[0], Math.max(N[1] + 0.075 - dy, foot[1] + 0.2), foot[2] + 0.02];
  return { base, foot, lampC, armPivot, armLen: PX + 0.07, arm: (Math.PI / 2) * (1 - bar), lamp: lampAt(f), out: out * (1 + boing), on: out > 0.003, swingBack: prof < 0.5 };
};
/** BABY BEAN's BOTTLE (nursery 4, 6): P = the TEAT tip (world: at baby BEAN's mouth while drinking), dir (unit: tip -> base: out to
 *  screen-right, a little toward the lens, tipped up ~17 deg so the milk sits at the teat), tilt (rad: its elevation), level (milk fill
 *  0..1: only drops), grip (world: the middle of the bottle body: his hands), on. Before 596 it lies on the mattress beside him; he picks
 *  it up 596-604 (drinking from 604); shot 6: drinking (level 0.55) with bubbles on each suck. */
export const BOTTLE_DIR: V3 = [0.75, 0.3, 0.58];
export const bottleAt = (id: number, t: number): { P: V3; dir: V3; tilt: number; level: number; grip: V3; on: boolean } => {
  if (SHOTS[id - 1].place !== "nursery") return { P: [0, 0, 0], dir: [1, 0, 0], tilt: 0, level: 0, grip: [0, 0, 0], on: false };
  const f = t * FPS, Tn = turnAt(id, t), pick = id === 6 ? 1 : smooth((f - 596) / 8);
  const n = Math.hypot(...BOTTLE_DIR), D: V3 = [BOTTLE_DIR[0] / n, BOTTLE_DIR[1] / n, BOTTLE_DIR[2] / n];
  const restP = at(babySoles(id, t), 0.12, 0.035, 0.16), restD: V3 = [1, 0, 0];
  const M = at(mouthAt(id, t), 0.006, -0.004, 0.012);
  const P = lerp3(restP, M, pick), dv = lerp3(restD, D, pick), dl = Math.hypot(...dv), dir: V3 = [dv[0] / dl, dv[1] / dl, dv[2] / dl];
  const g = Bottle.TEAT + Bottle.COLLAR + Bottle.BODY * 0.45;
  return { P, dir, tilt: Math.asin(dir[1]), level: Tn.milk, grip: [P[0] + dir[0] * g, P[1] + dir[1] * g, P[2] + dir[2] * g], on: true };
};
export const JUG_AT: V3 = at(HOME, ...JUG_L);
/** the dressing on the table (world): the plate of sandwiches + the acorns by the squirrel's spot */
export const PLATE_AT: V3 = at(HOME, 0.93, 0.721, -0.12), ACORNS_AT: V3 = at(HOME, 0.86, 0.721, -0.47); // (cam pass) beside the squirrel, never under its own acorn

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), throat: new THREE.Group(), nursery: new THREE.Group(), baby: new THREE.Group() };
  private glass = new JuiceGlass(GLASS_H, GLASS_R); private jug = new Jug(); private mini = new MiniCrossing(); private bottle = new Bottle();
  private dv = new THREE.Vector3();
  constructor() {
    const G = this.groups;
    for (const k of Object.keys(G) as Place[]) this.root.add(G[k]);
    G.home.add(this.glass.root, this.jug.root, this.mini.root);
    const plate = plateOfSandwiches(); plate.position.set(...PLATE_AT); plate.rotation.y = 0.4; G.home.add(plate);
    const ac = acornPile(); ac.position.set(...ACORNS_AT); G.home.add(ac);
    this.jug.place(JUG_AT);
    G.nursery.add(this.bottle.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const k of Object.keys(this.groups) as Place[]) this.groups[k].visible = k === place;
    if (place === "home") {
      const Gl = glassAt(id, t); this.glass.root.visible = Gl.on; if (Gl.on) this.glass.set(Gl.P, Gl.tilt, Gl.level);
      const C = miniCrossingAt(id, t); this.mini.root.visible = C.on;
      if (C.on) this.mini.set(C.base, C.foot, C.lampC, C.armPivot, C.armLen, C.arm, C.lamp, C.out, C.swingBack);
    }
    if (place === "nursery") {
      const B = bottleAt(id, t), Tn = turnAt(id, t);
      this.bottle.root.visible = B.on;
      const sucking = id === 6 ? memeAt(id, t).meme > 0 : Tn.drink > 0 && f >= 604;
      if (B.on) this.bottle.set(B.P, this.dv.set(...B.dir), B.level, f, sucking);
    }
  }
}
