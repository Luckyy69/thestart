// OWNER: agent b (interior / props + overlays). The PROPS of "Foot Six", pure functions of (id, t) (builders in props_sx.ts):
//   THE ROOM (1, 3, 4; loop-safe: still, or footAt / cyc phased):
//     THE SIDE TABLE + THE FISHBOWL (SIDE_L, SIDE_H; FISH_L, FISH_R): a round wooden pedestal table behind BEAN on his left with a glass
//       FISHBOWL (water, pebbles, a weed) and ONE orange GOLDFISH swimming round the bowl IN STEP WITH HIS FOOT (fishAt: the same turns as
//       footAt); at the switch (288-297) it does a comic double-take U-turn (a head shake, then it swings round, never a 1-frame flip) and
//       swims the other way with the foot; clockwise again in 3 + 4.
//     THE LAMP (LAMP_L, LAMP_H): a warm lit table lamp (emissive shade + bulb) on a low cabinet with a mug.
//     Dressing: his two kicked-off sneakers (generic, no logos) on the floor on his left, a potted plant by the cabinet.
//   THE BRAIN (2): a spare marionette hanging on a wall peg, a toolbox, a coil of spare string.
//   THE TRAILS (props_sxtrail.ts: the KEY VISUAL).
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, HOME, BRAIN, Place, FPS, SIDE_L, SIDE_H, FISH_L, FISH_R, LAMP_L, LAMP_H, V3, footAt, cycSin, smooth } from "./story";
import { Trails } from "./props_sxtrail";
import { sideTable, Fishbowl, Goldfish, lampSet, sneaker, plant, spareMarionette, toolbox, stringCoil } from "./props_sx";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the fish's U-turn (0 = swimming with a CW foot, 1 = turned round) + its double-take shake, from footAt.arrow */
const fishTurn = (id: number, t: number) => {
  const F = footAt(id, t), f = t * FPS, u = (1 - F.arrow) / 2;
  const shake = id === 1 && f >= 284 && f < 294 ? 0.45 * Math.sin(((f - 284) / 10) * Math.PI * 4) * Math.sin(((f - 284) / 10) * Math.PI) : 0;
  return { u: smooth(u), shake, F };
};
/** THE GOLDFISH (1, 3, 4): C (world: its body centre), heading (rad about +y: the way it faces; +x model axis), turns (= footAt.turns: it
 *  swims in step with his foot and switches with it at 288-297) */
export const fishAt = (id: number, t: number) => {
  const { u, shake, F } = fishTurn(id, t), f = t * FPS, th = Math.PI / 2 - 2 * Math.PI * F.turns, r = FISH_R * 0.5;
  const heading = th - Math.PI / 2 + Math.PI * u + shake;
  return { C: at(HOME, FISH_L[0] + r * Math.cos(th), FISH_L[1] + FISH_R * 0.85 + 0.012 * cycSin(f, 3), FISH_L[2] - r * Math.sin(th)), heading, turns: F.turns };
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), brain: new THREE.Group() };
  private fish = new Goldfish(); private trails = new Trails(); private bowl = new Fishbowl(); private spare: THREE.Group;
  constructor() {
    const h = this.groups.home, b = this.groups.brain;
    this.root.add(h, b, this.trails.root); b.position.set(...BRAIN);
    const tb = sideTable(); tb.position.set(SIDE_L[0], 0, SIDE_L[2]); h.add(tb);
    this.bowl.root.position.set(...FISH_L); h.add(this.bowl.root);
    h.add(this.fish.root);
    const lp = lampSet(LAMP_H); lp.position.set(LAMP_L[0], 0, LAMP_L[2]); h.add(lp);
    const pl = plant(); pl.position.set(LAMP_L[0] + 0.42, 0, LAMP_L[2] + 0.05); h.add(pl);
    const s1 = sneaker("#e8603a"); s1.position.set(0.4, 0, 0.12); s1.rotation.y = 0.9; s1.scale.setScalar(0.85); h.add(s1);
    const s2 = sneaker("#e8603a"); s2.position.set(0.5, 0, -0.12); s2.rotation.y = -2.4; s2.scale.setScalar(0.85); h.add(s2);
    this.spare = spareMarionette(); this.spare.position.set(1.15, 1.55, -1.93); b.add(this.spare);
    const tx = toolbox(); tx.position.set(-0.98, 0, -0.45); tx.rotation.y = 0.35; b.add(tx);
    const sc = stringCoil(); sc.position.set(0.9, 0, -0.35); b.add(sc);
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") { const Fi = fishAt(id, t); this.fish.update(Fi.C, Fi.heading, f, fishTurn(id, t).shake); this.bowl.update(f); }
    if (place === "brain") this.spare.rotation.z = 0.04 * Math.sin(f * 0.09);
    this.trails.update(id, t, f);
  }
}
