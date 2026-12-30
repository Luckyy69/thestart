// OWNER: lead (sets). The places: every one is a stack of painted layers. A layer is written in SUBJECT-PLANE metres and drawn at its own depth along the lens ray (so what the table says is what the picture shows), plus a parallax: it follows the lens by `par`.
// THE RAIL = the front of the long table / the ledge, always at the same height of the picture: it carries the words.
import * as THREE from "three";
import { SHOTS, PL, Place, camPlain, picW, shotAt, wallAt, rowIn, levelAt, ROWS23, ROWS70 } from "./story";
import { NOINK } from "../bridge/ink";
import { skyTex, layTex, LayK, SKW, SKH, LAYH, awnTex, AW_W, AW_H, bunTex, BUN_W, partyTex, PW_W, PW_H, risTex, RIS_W, RIS_H, edgeTex, EDG_W, hillTex, HILL_W, HILL_H, doorWall, doorBack, DW, DH, trioTex, hallTex, pairsTex, HW, HH, pairRowTex, PRW, PRH, levelTex, LEV_W, LEV_H, schoolTex, SC_W, SC_H, classTex, closeTex, railTex, RAIL_W, RAIL_H, RAIL_UP } from "./bd_paint";
type Fn = (f: number) => number;
/** sc = scrolls (m); k = its scale about its own origin (0, 0); rep = how many times it repeats side by side */
type LayO = { t: () => THREE.Texture; w: number; h: number; x: number; y: number; z: number; par?: number; sc?: Fn; clear?: boolean; op?: Fn; dx?: Fn; dy?: Fn; k?: Fn; rep?: number; order?: number };
const sky = (k: string, z = -9, o: Partial<LayO> = {}): LayO => ({ t: () => skyTex(k), w: SKW, h: SKH, x: -SKW / 2, y: -0.1, z, par: 0.9, clear: !!o.op, order: o.op ? 1 : 0, ...o });
const lay = (k: LayK, z: number, o: Partial<LayO> = {}): LayO => ({ t: () => layTex(k), w: SKW, h: LAYH, x: -SKW / 2, y: -0.1, z, par: Math.min(0.85, -z / 9), clear: !!o.op, order: o.op ? 1 : 0, ...o });
const hall = (t: () => THREE.Texture, z = -1.6): LayO => ({ t, w: HW, h: HH, x: -HW / 2, y: -0.1, z, par: 0 });
const awning = (v = 0, foot = 0.075): LayO => ({ t: () => awnTex(v), w: AW_W, h: AW_H, x: -AW_W / 2, y: (0.735 - foot) * 1.7778 * 1.36, z: -0.6, par: 0, k: (f) => picW(shotAt(f).id, f) / 1.36 });
const ris = (y: number, z: number, v: number): LayO => ({ t: () => risTex(v), w: RIS_W, h: RIS_H, x: -RIS_W / 2, y: y - RIS_H + 0.03, z, par: 0 });
const steps = (R: number[], d: number, v0 = 0): LayO[] => R.map((y, r) => ris(y - d, -0.9 - 0.13 * r + 0.05, (r + v0) % 6)).reverse();
const city = (up = 0, c: LayK[] = ["cityA", "sea", "cityB"]): LayO[] => c.map((k, i) => lay(k, -7 + 1.6 * i, { dy: () => up, sc: k === "sea" ? (f: number) => 0.0014 * (f % 624) : undefined }));
const edge = (y = 0): LayO => ({ t: edgeTex, w: EDG_W, h: 0.6, x: -EDG_W / 2, y: y - 0.1, z: -1.9, par: 0 });
const bunt = (y: number, z = -0.8): LayO => ({ t: bunTex, w: BUN_W, h: 0.3, x: -BUN_W / 2, y: y - 0.25, z, par: 0, dy: (f) => 0.006 * Math.sin(f * 0.21) });
const PLACES: Record<Place, LayO[]> = {
  deck: [sky("deck"), ...city(0.5), edge(0.4), ...steps(ROWS23, 0.235), { t: partyTex, w: PW_W, h: PW_H, x: -PW_W / 2, y: -0.1, z: -0.72, par: 0, dy: (f) => -wallAt(f) }, awning()],
  sky: [sky("deck"), ...city(0.1), edge(0.1), awning()],
  hill: [sky("hill"), { t: hillTex, w: HILL_W, h: HILL_H, x: -HILL_W / 2, y: -0.1, z: -1.2, par: 0 }],
  doors: [hall(doorBack, -0.6), { t: doorWall, w: DW, h: DH, x: -DW / 2, y: -0.1, z: 0.3, par: 0 }].map((l, i) => (i ? l : { ...l, w: DW, h: DH, x: -DW / 2 })),
  how: [sky("deck", -9, { dy: () => -0.3 }), ...city(-0.05), edge(0.18), bunt(1.36)],
  stand: [sky("stand"), ...city(0.5, ["cityC", "cityA"]), ...steps(ROWS23, 0.235, 2), awning(1)],
  trio: [hall(trioTex)], hall: [hall(hallTex)],
  pairs: [hall(pairsTex), ...Array.from({ length: 11 }, (_, r): LayO => ({ t: () => pairRowTex(r), w: PRW, h: PRH, x: -PRW / 2, y: 1.05 + r * 0.12, z: -0.6 + 0.004 * r, par: 0, dx: (f) => rowIn(f, r)[0], dy: (f) => rowIn(f, r)[1] }))],
  stairs: [sky("stairs"), ...city(0.9, ["cityC"]), ...steps(ROWS70, 0.158, 1)],
  level: [sky("level"), ...city(0.2, ["cityC"]), { t: levelTex, w: LEV_W, h: LEV_H, x: -LEV_W / 2, y: -LEV_H + 0.05, z: -0.6, par: 0, dy: levelAt }],
  school: [sky("school"), ...city(0.3, ["cityA", "cityB"]), { t: schoolTex, w: SC_W, h: SC_H, x: -SC_W / 2, y: -0.1, z: -0.5, par: 0 }, lay("treeA", -0.2, { par: 0 })],
  class: [hall(classTex), ris(1.05, -0.65, 0)],
  close: [hall(closeTex)],
};
class Layer {
  m: THREE.Mesh; mat: THREE.MeshBasicMaterial;
  constructor(parent: THREE.Object3D, public o: LayO) { const map = o.t().clone(); map.needsUpdate = true; map.wrapS = o.sc || o.rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; map.wrapT = THREE.ClampToEdgeWrapping; if (o.rep) map.repeat.x = o.rep; this.mat = new THREE.MeshBasicMaterial({ map, fog: false, transparent: !!o.clear, depthWrite: !o.clear, alphaTest: o.clear ? 0.02 : 0.5, color: new THREE.Color().setScalar(1.05) }); this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.mat); this.m.layers.set(NOINK); this.m.frustumCulled = false; this.m.renderOrder = o.order ?? 0; parent.add(this.m); }
  update(f: number, O: [number, number, number], C: [number, number, number]) { const o = this.o, r = (C[2] - o.z) / C[2], k = o.k?.(f) ?? 1, w = o.w * k, h = o.h * k, x = O[0] + o.x * k + w / 2 + (o.dx?.(f) ?? 0) + (C[0] - O[0]) * (o.par ?? 0), y = O[1] + o.y * k + (o.dy?.(f) ?? 0) + h / 2; this.m.position.set(C[0] + (x - C[0]) * r, C[1] + (y - C[1]) * r, o.z); this.m.scale.set(w * r, h * r, 1); if (o.sc) this.mat.map!.offset.x = (((o.sc(f) / o.w) % 1) + 1) % 1; if (o.op) { const q = o.op(f); this.mat.opacity = q; this.m.visible = q > 0.01; } }
}
const RAIL_OF: Record<Place, string> = { deck: "deck", sky: "deck", hill: "hill", doors: "doors", how: "how", stand: "stand", trio: "how", hall: "hall", pairs: "deck", stairs: "stairs", level: "stairs", school: "school", class: "how", close: "stand" };
/** THE RAIL: always at the same height of the picture; it slides past with the lens */
class Rail {
  root = new THREE.Group(); private p = new Map<string, THREE.Mesh>();
  private get(k: string) { let q = this.p.get(k); if (!q) { const t = railTex(k).clone(); t.needsUpdate = true; q = new THREE.Mesh(new THREE.PlaneGeometry(RAIL_W, RAIL_H), new THREE.MeshBasicMaterial({ map: t, fog: false, alphaTest: 0.5, color: new THREE.Color().setScalar(1.03) })); q.position.set(0, RAIL_UP - RAIL_H / 2, 0); q.layers.set(NOINK); q.frustumCulled = false; this.root.add(q); this.p.set(k, q); } return q; }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place, c = camPlain(id, f); for (const q of this.p.values()) q.visible = false; const q = this.get(RAIL_OF[pl]); q.visible = true;
    const d = c.pos[2] - c.look[2], w = 2 * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)) * d * 0.5625, x = c.pos[0] - PL[pl][0]; (q.material as THREE.MeshBasicMaterial).map!.offset.x = (x / w / RAIL_W) % 1;
    const th = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), Fw = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion), U = new THREE.Vector3(0, 1, 0).applyQuaternion(cam.quaternion), D = Math.min(1.2, d * 0.5), H = 2 * th * D; this.root.quaternion.copy(cam.quaternion); this.root.scale.setScalar(H * 0.5625); this.root.position.copy(cam.position).addScaledVector(Fw, D).addScaledVector(U, (0.5 - 0.735) * H);
  }
}
export class Sets {
  root = new THREE.Group(); private rail = new Rail(); private on = new Map<Place, { g: THREE.Group; l: Layer[] }>();
  constructor() { this.root.add(this.rail.root); }
  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const pl = SHOTS[id - 1].place; let o = this.on.get(pl); if (!o) { const g = new THREE.Group(); this.root.add(g); o = { g, l: PLACES[pl].map((q) => new Layer(g, q)) }; this.on.set(pl, o); } for (const [q, v] of this.on) v.g.visible = q === pl;
    const C: [number, number, number] = [cam.position.x, cam.position.y, cam.position.z]; o.l.forEach((l) => l.update(f, PL[pl], C)); this.rail.update(id, f, cam);
  }
}
