// OWNER: agent b (interior / props). The PROPS of "Ghost Colours", pure functions of (id, t) (builders in props_gh.ts):
//   THE CANVAS (shot 7, THE STUDIO; story CANVAS_L, CANVAS_W x CANVAS_H, NOSE_UV, paintAt): a stretched canvas (front face 0.5 mm in front of
//     CANVAS_L, the stretcher 3 cm deep behind it: sets' easel holds it) painted with BEAN head + shoulders in REAL colours (the stare pose:
//     red + cream stripes, peach skin, brown hair + tufts, amber eyes, a calm smile, a gold sky + hills, brush daubs, a red drip). The NOSE
//     spot is bare (a faint dashed pencil circle) until THE LAST STROKE: the wet red nose dab grows on at canvasPt(NOSE_UV) = paintTip()
//     998-1001 (0.96 at "painted" 1000), then a little wet drip runs down from it 1003-1030. Only grows.
//   THE PALETTE TABLE (shot 7): a little round side table at PALTABLE_L (local to STUDIO) with a kidney palette + paint blobs, a jar of
//     brushes and a paint pot (the painter holds his own palette: cast).
//   THE FOLLOW sign, the crew's hats, the painter's palette + brush are CAST's (drawn IN the hand / on the character).
import * as THREE from "three";
import { FPS, SHOTS, STUDIO, V3, Place, CANVAS_L, CANVAS_W, CANVAS_H, paintAt } from "./story";
import { PaintedCanvas, paletteTable } from "./props_gh";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const cl = (x: number) => Math.max(0, Math.min(1, x));
/** the palette side table (local to STUDIO, soles): screen-left of the easel, a step behind it */
export const PALTABLE_L: V3 = [-0.62, 0, 0.2];
// ---------------- CONTRACTS (world metres) ----------------
/** THE CANVAS (7): C its centre, w / h, done (0..1: 1 = the last stroke landed), on */
export const canvasAt = (id: number, t: number) => ({ C: at(STUDIO, ...CANVAS_L), w: CANVAS_W, h: CANVAS_H, done: paintAt(id, t).canvas, on: id === 7 });
/** the nose dab (0..1, grows on 998-1001: 0.96 at "painted" 1000) + its drip (0..1, 1003-1030); only grow */
export const dabAt = (id: number, t: number) => {
  if (id !== 7) return { dab: 0, drip: 0 };
  const f = t * FPS, u = cl((f - 997.5) / 3), v = cl((f - 1003) / 27);
  return { dab: 1 - (1 - u) ** 3, drip: v * v * (3 - 2 * v) };
};

export class Props {
  root = new THREE.Group();
  private groups: Partial<Record<Place, THREE.Group>> = { studio: new THREE.Group() };
  private canvas: PaintedCanvas;
  constructor() {
    const g = this.groups.studio!;
    this.root.add(g);
    const C = canvasAt(7, 0);
    this.canvas = new PaintedCanvas(C.C, C.w, C.h); g.add(this.canvas.root);
    const T = paletteTable(); T.position.set(...at(STUDIO, ...PALTABLE_L)); T.rotation.y = 0.5; g.add(T);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g!.visible = k === place;
    if (place === "studio") { const D = dabAt(id, t); this.canvas.set(D.dab, D.drip); }
  }
}
