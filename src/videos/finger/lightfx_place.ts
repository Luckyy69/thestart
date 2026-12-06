// OWNER: agent a (sets + looks). The DESK (shots 1-2, 6, 7, 10) and THEATRE (3-5, 8-9) visible-light layers (see lightfx.ts). All NOINK,
// additive, deterministic (pure functions of t); every colour holds >= 4 frames (never a strobe, except the spotlight's frame-PAIR
// bang-on 469-473); faces guarded (cast headAt for the characters in each beam); backgrounds stay SHARP (glow, never fog).
//   DeskFx    the low sun's window shafts (two panes, split by the casement stile) + motes, a soft bloom on the window; the desk lamp's
//             bulb glow + a warm pool on the table round the hand (the trick's "spotlight" echo) + a faint lamp cone; a red dusk window.
//   TheatreFx THE GOBO: an invisible shadow-only screen across the sun (colorWrite off, castShadow on) with a hole cut in it. In
//             "stage" the hole is the stage house (the flood lights the stage, the house stays in blue shade); through THE TURN (the
//             look ramp 469-481 = K.spot) the hole IRISES down to a circle round the spot's aim, so in "spot" the sun IS the spotlight:
//             a real hard-edged pool on the deck with the puppets' shadows in it. On top: the footlights' warm glow + backdrop wash
//             (stageAt.foot), the wing flood's low haze shaft + motes, the lanterns / sconces, and the SPOT BEAM in the haze from
//             spotLens to spotAim (stageAt.spot: its frame-pair flicker), its lens glow and a hot core on the deck.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { Shaft, Motes, Glows, Pool, WallWash } from "./lightfx_kit";
import { NOINK } from "../bridge/ink";
import { THEATRE, V3, PUP_Z, PUP_H, RING, STAGE_Y, STAGE_FRONT, TH_HW, TH_H, TABLE_Y, stageAt, pupSoles } from "./story";
import { DESK_WIN, DESK_WIN_HW, DESK_WIN_HH } from "./sets_desk";
import { TH_LANTERNS, TH_SCONCES, TH_FLOOD, BACKDROP_Z } from "./sets_theatre";
import { LAMP_AT, lampOn } from "./props";
import { headAt, beanAt, handAt } from "./cast";
import { spotAim, spotLens } from "./body";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const W = (o: V3, x: number, y: number, z: number) => V(o[0] + x, o[1] + y, o[2] + z);
const C = (h: string) => new THREE.Color(h);
const g4 = (p: V3 | THREE.Vector3, r: number): [number, number, number, number] =>
  p instanceof THREE.Vector3 ? [p.x, p.y, p.z, r] : [p[0], p[1], p[2], r];

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// =====================================================================================================================================
export class DeskFx extends PlaceFx {
  private sun: Shaft; private motes: Motes; private win: Glows; private lamp: Glows; private pool: Pool; private cone: Shaft;
  private cSun = C("#ffd59a"); private cMote = C("#fff0c8"); private cBloom = C("#ffe2b0"); private cDusk = C("#ff9a6a");
  private cBulb = C("#ffe6b8"); private cPool = C("#ffc98a"); private cCone = C("#ffdcaa");
  constructor() {
    super();
    const R = this.root;
    this.sun = new Shaft(R, 24); this.sun.room([-2.98, 0.01, -2.58], [2.98, 2.68, 3.38], [0, 0, 0]); this.sun.shape([0.4, 1.0], 0.04, 0.12, 0.55);
    this.motes = new Motes(R, this.sun, 150, 11, 0.9);
    this.win = new Glows(R, [{ p: V(DESK_WIN[0], DESK_WIN[1], DESK_WIN[2] + 0.04), s: 2.2, bias: 0.02 }], 0.5);
    this.lamp = new Glows(R, [{ p: V(...LAMP_AT).add(V(0, -0.05, 0)), s: 0.22, bias: 0.04 }, { p: V(...LAMP_AT).add(V(0, -0.08, 0)), s: 0.75, bias: 0.02 }], 0.35);
    this.pool = new Pool(R);
    this.cone = new Shaft(R, 18); this.cone.shape([0.6, 1.0], 0.1, 0.07, 0.3);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const head = V(...headAt(id, t, "bean")), soles = beanAt(id, t), hand = V(...handAt(id, t));
    // ---- the low sun: two panes (the stile between) along the sun's travel ----
    const d = sun.clone().negate();
    this.sun.windows(V(DESK_WIN[0], DESK_WIN[1], DESK_WIN[2] + 0.02), V(1, 0, 0), V(0, 1, 0), DESK_WIN_HW * 0.88, DESK_WIN_HH * 1.85, 2, DESK_WIN_HW, d, 6.5, 0.5);
    this.sun.guard([g4(head, 0.34), g4(hand, 0.16)]);
    // (fix A3) the keep-out runs from BEAN back to the lens (front 3 m): the shaft box faces crossing the camera->BEAN rays were a hard
    // light/dark seam down his face + shirt
    this.sun.cyl([[soles[0], soles[2] + 0.05, 0.5, head.y + 0.3]]); this.sun.front(3.0);
    this.sun.look(this.cSun, 0.5 * K.sun + 0.12 * K.haze * K.sun, t);
    this.motes.follow(this.sun); this.motes.look(this.cMote, 0.75 * K.motes * K.sun, t);
    // ---- the window: a soft bloom (gold by day, red at dusk) ----
    const dusk = K.lamp > K.sun;
    this.win.col(0, dusk ? this.cDusk : this.cBloom, dusk ? 0.07 * K.lamp : 0.1 * K.sun); this.win.commit(K.sun + K.lamp > 0.01);
    // ---- the desk lamp ----
    const on = lampOn(id, t) * K.lamp, hot = id === 7 ? 1.25 : 1;
    this.lamp.col(0, this.cBulb, 0.9 * on * hot); this.lamp.col(1, this.cBulb, 0.16 * on * hot); this.lamp.commit(on > 0.01);
    this.pool.set(V(hand.x - 0.08, TABLE_Y + 0.002, hand.z - 0.04), 0.52, 0.36, this.cPool, 0.3 * on * hot);
    const L0 = V(...LAMP_AT).add(V(0, -0.06, 0)), dir = V(hand.x - 0.05, TABLE_Y + 0.01, hand.z).sub(L0), len = dir.length();
    this.cone.cone(L0, dir.normalize(), len * 0.92, 0.05, 0.3, 0.85);
    this.cone.guard([g4(head, 0.3), g4(hand, 0.12)]);
    this.cone.look(this.cCone, 0.55 * on * hot, t);
  }
}

// =====================================================================================================================================
/** the convex hull (monotone chain) of 2D points, counter-clockwise */
const hull = (P: THREE.Vector2[]) => {
  const p = P.slice().sort((a, b) => a.x - b.x || a.y - b.y);
  const cr = (o: THREE.Vector2, a: THREE.Vector2, b: THREE.Vector2) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x);
  const lo: THREE.Vector2[] = [], up: THREE.Vector2[] = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
};

/** THE GOBO: an invisible screen across the sun (drawn in the shadow pass only) with a convex hole */
class Gobo {
  mesh: THREE.Mesh; private key = "";
  constructor(parent: THREE.Object3D) {
    const m = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: THREE.DoubleSide });
    this.mesh = new THREE.Mesh(new THREE.BufferGeometry(), m);
    this.mesh.castShadow = true; this.mesh.receiveShadow = false; this.mesh.frustumCulled = false; this.mesh.layers.set(NOINK);
    this.mesh.matrixAutoUpdate = false; parent.add(this.mesh);
  }
  /** sun: unit toward the sun; ctr: the spot's aim (world); bmin / bmax: the lit stage house (world); g: 0 house .. 1 the spot circle */
  set(sun: THREE.Vector3, ctr: THREE.Vector3, bmin: THREE.Vector3, bmax: THREE.Vector3, g: number, rad: number) {
    const key = [sun.x, sun.y, sun.z, ctr.x, ctr.y, ctr.z, g].map((v) => v.toFixed(4)).join(",");
    if (key === this.key) return;
    this.key = key;
    const n = sun.clone().normalize(), U = V().crossVectors(V(0, 1, 0), n).normalize(), Vv = V().crossVectors(n, U).normalize();
    const O = ctr.clone().addScaledVector(n, 10.5);
    const pr = (p: THREE.Vector3) => { const q = p.clone().sub(O); return new THREE.Vector2(q.dot(U), q.dot(Vv)); };
    const c2 = pr(ctr), pts: THREE.Vector2[] = [];
    if (g < 0.999)
      for (const x of [bmin.x, bmax.x]) for (const y of [bmin.y, bmax.y]) for (const z of [bmin.z, bmax.z])
        pts.push(pr(V(x, y, z)).sub(c2).multiplyScalar(1 - g).add(c2));
    for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; pts.push(new THREE.Vector2(c2.x + Math.cos(a) * rad, c2.y + Math.sin(a) * rad)); }
    const S = 90, sh = new THREE.Shape([new THREE.Vector2(-S, -S), new THREE.Vector2(S, -S), new THREE.Vector2(S, S), new THREE.Vector2(-S, S)]);
    sh.holes.push(new THREE.Path(hull(pts).reverse()));
    this.mesh.geometry.dispose();
    this.mesh.geometry = new THREE.ShapeGeometry(sh, 1);
    this.mesh.matrix.makeBasis(U, Vv, n).setPosition(O); this.mesh.matrixWorldNeedsUpdate = true;
  }
}

export class TheatreFx extends PlaceFx {
  private gobo: Gobo;
  private foot: Glows; private back: WallWash; private flood: Shaft; private fMotes: Motes; private lamps: Glows;
  private beam: Shaft; private sMotes: Motes; private lens: Glows; private core: Pool;
  private cFoot = C("#ffc27a"); private cFlood = C("#ffd29a"); private cMote = C("#fff0cc"); private cLamp = C("#ffd9a0");
  private cBeam = C("#fff3dc"); private cLens = C("#fffaf0"); private cCore = C("#fff1d6");
  private bmin = W(THEATRE, -TH_HW, -0.1, -3.7); private bmax = W(THEATRE, TH_HW, TH_H + 0.1, -0.5);
  constructor() {
    super();
    const R = this.root, O = THEATRE;
    this.gobo = new Gobo(R);
    // footlights: a soft warm band along the stage front (not pinned to bulbs: body owns the lamps)
    this.foot = new Glows(R, [-1.2, -0.6, 0, 0.6, 1.2].map((x) => ({ p: W(O, x, STAGE_Y + 0.1, STAGE_FRONT - 0.02), s: 0.42, bias: 0.05 })), 0.5);
    this.back = new WallWash(R, W(O, 0, STAGE_Y + 0.02, BACKDROP_Z + 0.02), V(1, 0, 0), V(0, 1, 0), 2.6, 0.02, 0.5, 0.01);
    // the wing flood: a low warm shaft from stage-left that fades before the thumb puppet
    this.flood = new Shaft(R, 22);
    this.flood.room([O[0] - TH_HW + 0.02, STAGE_Y + 0.01, -3.5], [O[0] + TH_HW - 0.02, TH_H - 0.05, 0.5], [O[0], 0, 0]);
    this.flood.shape([0.35, 0.8], 0.06, 0.12, 0.6);
    this.fMotes = new Motes(R, this.flood, 90, 23, 0.9);
    this.lamps = new Glows(R, [
      ...TH_LANTERNS.map((p) => ({ p: W(O, ...p), s: 0.5, bias: 0.06 })),
      ...TH_SCONCES.map((p) => ({ p: W(O, p[0], p[1] + 0.12, p[2]), s: 0.55, bias: 0.04 })),
      { p: W(O, ...TH_FLOOD).add(V(0.12, 0.02, 0)), s: 0.55, bias: 0.06 },
    ], 0.5);
    // THE SPOT BEAM
    this.beam = new Shaft(R, 26);
    this.beam.room([O[0] - TH_HW, STAGE_Y + 0.005, -3.5], [O[0] + TH_HW, TH_H, 1.0], [O[0], 0, 0]);
    this.beam.shape([0.82, 1.0], 0.03, 0.2, 0.35);
    this.sMotes = new Motes(R, this.beam, 110, 37, 0.8);
    this.lens = new Glows(R, [{ p: V(), s: 0.32, bias: 0.06 }, { p: V(), s: 0.26, bias: 0.03 }], 0.4); // (QA-B fix B14) the wide halo no longer slices the left column
    this.core = new Pool(R);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const O = THEATRE, st = stageAt(id, t), aim = V(...spotAim(id, t)), lensP = V(...spotLens(id, t));
    const ph = (i: number) => V(...headAt(id, t, "puppet", i));
    // ---- THE GOBO (the spot circle round the axis through the aim: the ring puppet + its shadow in the pool) ----
    // (cards take no shadows, so the pool only shows on the set: a wide circle round the puppet's middle spills past it onto the deck
    // AND up the backdrop behind it, where the front cameras can read it, with the puppet's own shadow in it)
    // (QA-B fix A6) the hole shrinks to the spot circle within ~2 frames of the bang-on (a half-shrunk hole lit the whole house red)
    // (QA fix A8) a tighter circle in THE TURN: the pool lands on the ring puppet, not the TENDONS board behind it
    this.gobo.set(sun, V(aim.x, O[1] + STAGE_Y + 0.5, aim.z), this.bmin, this.bmax, THREE.MathUtils.clamp(K.spot * 6, 0, 1), id === 5 ? 0.5 : 0.62);
    // ---- footlights ----
    const fk = K.foot * st.foot;
    for (let i = 0; i < 5; i++) this.foot.col(i, this.cFoot, 0.13 * fk);
    this.foot.commit(fk > 0.01);
    this.back.look(this.cFoot, 0.16 * fk);
    // ---- the wing flood ----
    const F0 = W(O, ...TH_FLOOD).add(V(0.15, 0, 0)), Ft = W(O, -0.7, STAGE_Y + 0.35, -1.45), fd = Ft.clone().sub(F0), fl = fd.length();
    this.flood.cone(F0, fd.normalize(), fl * 1.25, 0.14, 0.85, 0.85);
    this.flood.guard([g4(ph(0), 0.24), g4(ph(1), 0.24), g4(headAt(id, t, "stagehand"), 0.3), g4(headAt(id, t, "puppeteer", 0), 0.28)]);
    const s0 = pupSoles(0, id, t), s1 = pupSoles(1, id, t);
    this.flood.cyl([[s0[0], s0[2], 0.24, s0[1] + PUP_H[0] + 0.1], [s1[0], s1[2], 0.24, s1[1] + PUP_H[1] + 0.1]]); this.flood.front(0.3);
    this.flood.look(this.cFlood, (0.42 + 0.1 * K.haze) * K.flood, t);
    this.fMotes.follow(this.flood); this.fMotes.look(this.cMote, 0.6 * K.motes * K.flood, t);
    // ---- practicals (always on; a touch dimmer once the spot takes over) ----
    const pk = 1 - 0.35 * K.spot;
    for (let i = 0; i < this.lamps.n; i++) this.lamps.col(i, this.cLamp, (i === this.lamps.n - 1 ? 0.22 * K.flood : 0.14) * pk);
    this.lamps.commit(true);
    // ---- THE SPOT BEAM (its flicker = stageAt.spot) ----
    const sk = K.spot * st.spot, bd = aim.clone().sub(lensP), bl = bd.length();
    this.beam.cone(lensP, bd.normalize(), bl * 1.04, 0.1, 0.5, 0.55);
    this.beam.guard([g4(ph(RING), 0.2), g4(ph(2), 0.2), g4(ph(4), 0.2), g4(headAt(id, t, "puppeteer", RING), 0.25)]);
    const sr = pupSoles(RING, id, t);
    this.beam.cyl([[sr[0], sr[2], 0.26, sr[1] + PUP_H[RING] + 0.12]]); this.beam.front(0.15);
    this.beam.look(this.cBeam, (id === 5 ? 0.85 : 0.55) * sk, t); // (QA fix A8) the beam READS in THE TURN: the cause -> the effect
    this.sMotes.follow(this.beam); this.sMotes.look(this.cMote, 0.9 * K.motes * sk, t);
    this.lens.pos(0, lensP); this.lens.pos(1, lensP);
    this.lens.col(0, this.cLens, 1.3 * st.spot); this.lens.col(1, this.cLens, 0.22 * st.spot); this.lens.commit(st.spot > 0.01);
    this.core.set(V(aim.x + 0.12, O[1] + STAGE_Y + 0.004, PUP_Z - 0.05), 0.55, 0.36, this.cCore, 0.16 * sk);
  }
}
