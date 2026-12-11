// OWNER: agent b (interior / props). The PROPS of "Home Smell", pure functions of (id, t). BUILT (builders: props_smroom.ts;
// THE HOUSE-SMELL WISPS: props_smwisp.ts; art: body_smart.ts). The spec:
//   THE LIVING ROOM (1, 3, 4, 5; all loop-safe: still, or cyc()-phased):
//     THE SOFA (SOFA_L, SOFA_W x SOFA_D, seat SOFA_SEAT_H, back top SOFA_BACK_H): a chunky blue velvet cartoon sofa with round arms, two orange
//       cushions + a knitted throw; THE CAT lies on its back's right end at CAT_L (cast's: keep that top flat + clear).
//     THE RADIATOR + THE SOCKS (RADIATOR_L, RAD_W x RAD_H, SOCKS_L): a white panel radiator on the back wall with THREE BIG cartoon socks
//       draped over its top (red, green, yellow, stripes, one with a hole: BIG enough to read at phone size in C1hook: each ~0.3 m), a gentle
//       steam shimmer is fx's. The socks are a GAG CARRIER: readable, never cut by the frame edge in C1hook.
//     THE SIDE TABLE + THE CURRY POT (SIDE_TABLE_L, top SIDE_TABLE_H; POT_L, POT_R, POT_H): a round wooden side table with a BIG orange
//       cast-iron pot of curry (lid ajar, a ladle handle sticking UP out of it (short, wooden: never a long rounded shape near anyone's hips),
//       golden curry visible); its lid RATTLES (potAt.lid: loop-safe) and the wisps rise from it (fx).
//     THE FLOOR LAMP (LAMP_L, shade at LAMP_H): a warm lit fabric shade (a visible light source: emissive inside, bloom).
//     Dressing: a coffee table pushed to one side (never on BEAN's spot or between him and the hook cameras), a basket of laundry, a pair of
//       slippers, a dog-eared magazine (no words), a cat bowl; NEVER at BEAN_L, the door's swing, BEAN_DOOR_L -> BEAN_HOST_L,
//       FRIEND_PORCH_L -> FRIEND_IN_L, nothing in the watermark corner, nothing long near anyone's hips.
//   THE NOSE HQ (2): THE REPORTER's swivel chair behind the desk (REPORTER_L, seat REPORTER_SEAT_H), a coffee mug + a neat stack of papers on
//     the desk (clear of the mic, the bell + THE MUTE BUTTON and its "MUTE" plate), a little potted plant, studio cable.
// Rules: nothing pops; no words; nothing in the watermark corner.
import * as THREE from "three";
import { SHOTS, HOME, NOSE, Place, FPS, POT_L, POT_H, V3, cycSin, hqAt, LOOK_RAMPS } from "./story";
import { sofa, Radiator, SideTable, floorLamp, dressing, HqProps } from "./props_smroom";
import { Wisps } from "./props_smwisp";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** THE CURRY POT (1, 3, 4, 5): C (world: the lid centre), lid (0..1 the lid's rattle lift: loop-safe cyc) */
export const potAt = (_id: number, t: number) => ({ C: at(HOME, POT_L[0], POT_L[1] + POT_H, POT_L[2]), lid: Math.max(0, cycSin(t * FPS, 2)) * 0.6 });
/** the wisps' brightness: a touch dimmer in the cool hall before THE TURN (shot 3, 460-479), back to full with the flood */
const wispDim = (id: number, f: number) => {
  if (id !== 3) return 1;
  const r = LOOK_RAMPS[0], u = Math.max(0, Math.min(1, (f - r[2]) / (r[3] - r[2])));
  return 0.78 + 0.22 * u * u * (3 - 2 * u);
};

export class Props {
  root = new THREE.Group();
  private groups: Record<Place, THREE.Group> = { home: new THREE.Group(), nose: new THREE.Group() };
  private rad = new Radiator(); private table = new SideTable(); private hq = new HqProps();
  /** THE HOUSE SMELL (world space: its own group, not offset) */
  wisps = new Wisps();
  constructor() {
    const h = this.groups.home, n = this.groups.nose;
    this.root.add(h, n, this.wisps.root); h.position.set(...HOME); n.position.set(...NOSE);
    sofa(h); h.add(this.rad.root, this.table.root); floorLamp(h); dressing(h);
    n.add(this.hq.root);
    this.root.traverse((m) => { m.frustumCulled = false; });
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g.visible = k === place;
    if (place === "home") { this.rad.update(f); this.table.update(f, potAt(id, t).lid); }
    else { const H = hqAt(id, t); this.hq.update(H.snooze, H.breath); }
    this.wisps.update(id, t, f, cam, wispDim(id, f));
  }
}
