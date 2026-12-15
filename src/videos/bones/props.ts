// OWNER: agent b (interior / props + overlays). The PROPS of "Bones", pure functions of (id, t). LEAD PLACEHOLDER. The spec:
//   THE PARK (1, 4; loop-safe: still, or cyc()-phased):
//     THE PLANTER (PLANTER_C, PLANTER_W x PLANTER_D, top PLANTER_H): a warm sandstone flower box (soft bevels, ink lines) filled with soil +
//     a row of cheerful round red + yellow flowers and round leaves (flower tops ~0.12 m above the rim, never covering the buddy's face or its
//     "10" badge); THE BONE BUDDY stands behind it (cast's): the planter hides everything below its shirt hem, in EVERY park camera (keep the
//     front face tall enough for C1hook's slightly high view). A few daisies + clover on the lawn round BEAN (world-fixed). A park bench far
//     off (behind, out of the faces' way), a little lamp-free lawn: nothing near BEAN, nothing between the lens and any face / the puff / the
//     FOLLOW board / the exhibit; nothing in the watermark corner; nothing long + rounded near anyone.
//   THE BONE SITE (2, 3): THE PALLET of fresh white bricks (PALLET_C, stack top PALLET_H = the crew's chest: the builders lift from it), a few
//     chunky BOX TRESTLES with thick planks along the walls (a little bucket of honey-cream "mortar" on a plank, a spare hard hat, a coffee
//     flask (a round thermos, short and fat) + a stack of mugs on a crate (the crew's coffee break 288-366)), a wheel-free little brick cart (a
//     box on short legs), chalk "X" marks on the floor (no words). Clear of every camera, the crew (0.6 m), the walls, the watermark corner.
//     NO scaffold poles, no ladders with long rails near anyone, nothing stick-shaped near anyone's hips; NO pipes / hoses / cables.
//   OVERLAYS (yours, ov_*.tsx): THE DIVE WIPE (ov_dive.tsx, story diveAt; wired in Bones.tsx under the hook text). No other overlay planned.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, PARK, BONE, Place, BN_PAL, PLANTER_C, PLANTER_W, PLANTER_D, PLANTER_H, PALLET_C, PALLET_H, BN_X0, BN_X1, BN_BACK_Z } from "./story";
import { phBox } from "./sets_ph";

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { park: new THREE.Group(), bone: new THREE.Group() };
  constructor() {
    const p = this.groups.park, b = this.groups.bone;
    this.root.add(p, b); p.position.set(...PARK); b.position.set(...BONE);
    phBox(p, BN_PAL.planter, PLANTER_C[0], PLANTER_H / 2, PLANTER_C[2], PLANTER_W, PLANTER_H, PLANTER_D);                   // placeholder: the planter
    phBox(p, BN_PAL.flowerRed, PLANTER_C[0], PLANTER_H + 0.05, PLANTER_C[2], PLANTER_W * 0.9, 0.1, PLANTER_D * 0.8);         // placeholder: the flowers
    phBox(b, BN_PAL.pallet, PALLET_C[0], PALLET_H / 2, PALLET_C[2], 0.6, PALLET_H, 0.45);                                   // placeholder: the pallet + bricks
    for (const x of [BN_X0 + 0.5, BN_X1 - 0.5]) phBox(b, BN_PAL.plank, x, 0.45, BN_BACK_Z + 0.5, 0.8, 0.08, 0.4);           // placeholder: the trestle planks
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
  }
}
