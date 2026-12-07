// OWNER: agent a (sets + looks). The HOME (shots 1-3, 8, 9) and HEAD (4-7) visible-light layers (see lightfx.ts). All NOINK, additive,
// deterministic (pure functions of t; HOME's of (f mod 936) for THE LOOP); every colour holds >= 4 frames (never a strobe); faces + text
// guarded; backgrounds stay SHARP (glow, never fog out detail).
//   HomeFx: three low SUN BARS pouring over the rail between the posts toward the lens (BEAN guarded: cylinder + head), dust motes in the
//           middle bar, a warm haze lying in the gap between the balcony and the first roofs. Time = tLoop (a 936-frame sine: identical
//           at 935 -> 0, and nearly still through THE PAUSE).
//   HeadFx: the EYE-WINDOW SHAFT (a warm cone from the eye window down across the attic), motes in it; THE TURN: TWO HOT SHAFTS through
//           the studio's back-wall windows (x turnAt.shutters: they GROW as the shutters fly open, never a pop) + their floor pools, motes
//           swirling in them, the hot sky glow beyond the windows (a thin glow through the slits while closed); the ON AIR lamp's red halo
//           (turnAt.onAir); a blue-violet haze in the throat (the singer's stage kept clear); a warm glow under the nostrils.
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { HOME, HEAD, TOTAL, V3, RAIL_Z, VOX_L, turnAt } from "./story";
import { Shaft, Motes, Glows, Mist, Pool, ShadePool } from "./lightfx_kit";
import { headAt, beanAt, NOSEBEAN_AT } from "./cast";
import { ONAIR_AT } from "./props";
import { HEADD, SHUTTER_WIN } from "./sets_layout";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const W = (o: V3, x: number, y: number, z: number) => V(o[0] + x, o[1] + y, o[2] + z);
const C = (h: string) => new THREE.Color(h);
const g4 = (p: V3 | THREE.Vector3, r: number): [number, number, number, number] => (p instanceof THREE.Vector3 ? [p.x, p.y, p.z, r] : [p[0], p[1], p[2], r]);
/** THE LOOP: a periodic clock (seconds-like, slope 1 at f = 0; identical at 935 -> 0) */
const tLoop = (f: number) => { const fl = ((f % TOTAL) + TOTAL) % TOTAL; return ((TOTAL / (2 * Math.PI)) / 30) * Math.sin((2 * Math.PI * fl) / TOTAL); };

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ---------------------------------------------------------------- THE BALCONY
const POSTS = [-1.2, 0, 1.2]; // the bar centres: the gaps between the rail posts in front of the cameras
export class HomeFx extends PlaceFx {
  private bars: Shaft[] = []; private motes: Motes; private haze: Mist;
  private cBar = C("#ffcf90"); private cMote = C("#fff0c8"); private cHaze = C("#ffcf9e"); private cCool = C("#ffd8c0");
  constructor() {
    super();
    const R = this.root;
    for (let i = 0; i < POSTS.length; i++) {
      const s = new Shaft(R, 22);
      s.room([HOME[0] - 3.4, HOME[1] + 0.02, HOME[2] - 1.0], [HOME[0] + 3.8, HOME[1] + 3.2, HOME[2] + 5.0], [HOME[0], 0, 0]);
      s.shape([0.4, 1.0], 0.08, 0.22, 0.55);
      this.bars.push(s);
    }
    this.motes = new Motes(R, this.bars[1], 110, 37, 0.8);
    // the warm haze in the drop between the balcony and the first roofs (planes below the deck, seen over the rail)
    this.haze = new Mist(R, W(HOME, 0, -4.6, -9.5), 26, 9, 0, 3.2, 3);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const tl = tLoop(f), d = sun.clone().negate().normalize(), meme = id === 8;
    const b = beanAt(id, t), hd = headAt(id, t, "bean");
    const guards: [number, number, number, number][] = [g4(hd, 0.36), g4(headAt(id, t, "pigeon"), 0.2)];
    POSTS.forEach((x, i) => {
      const s = this.bars[i];
      s.windows(W(HOME, x + 0.6, 0.62, RAIL_Z - 0.02), V(1, 0, 0), V(0, 1, 0), 0.9, 1.0, 1, 1.2, d, 5.2, 0.7);
      s.guard(guards); s.cyl([[b[0], b[2], 0.32, b[1] + 1.62]]); s.front(0.4);
      s.look(meme ? this.cCool : this.cBar, (i === 1 ? 0.9 : 0.7) * K.sun * (0.8 + 0.4 * K.haze), tl);
    });
    this.motes.follow(this.bars[1]); this.motes.look(this.cMote, 0.6 * K.motes, tl);
    this.haze.look(meme ? this.cCool : this.cHaze, 0.035 * K.haze, tl);
  }
}

// ---------------------------------------------------------------- THE HEAD HOUSE
export class HeadFx extends PlaceFx {
  private eye: Shaft; private eMotes: Motes; private nose: Shaft; private nMotes: Motes; private pools: Pool[] = [];
  private glows: Glows; private haze: Mist; private dim: ShadePool;
  private cEye = C("#ffd49a"); private cMote = C("#fff2d8"); private cNose = C("#ffd08a"); private cPool = C("#ffb874"); private cSky = C("#ffd08a");
  private cOnAir = C("#ff3a3a"); private cDim = C("#7c80b8"); private cNostril = C("#ffc890"); private cHaze = C("#8a78d8");
  constructor() {
    super();
    const R = this.root, H = HEAD;
    // THE EYE-WINDOW SHAFT: kept inside the attic (it never draws over a floor slab)
    this.eye = new Shaft(R, 22);
    this.eye.room([H[0] - 1.25, H[1] + 3.58, H[2] - 1.19], [H[0] + 1.34, H[1] + 4.75, H[2] + 0.05], [H[0], 0, 0]);
    this.eye.shape([0.55, 1.0], 0.05, 0.45, 0.4);
    this.eMotes = new Motes(R, this.eye, 70, 19, 0.7);
    // THE TURN: the two studio windows' shafts, clipped to the studio
    this.nose = new Shaft(R, 24);
    this.nose.room([H[0] + 1.37, H[1] + 3.33, H[2] - 1.19], [H[0] + 2.22, H[1] + 4.5, H[2] + 0.05], [H[0], 0, 0]);
    this.nose.shape([0.6, 1.0], 0.03, 0.7, 0.3);
    this.nMotes = new Motes(R, this.nose, 90, 61, 0.7);
    for (let i = 0; i < SHUTTER_WIN.length; i++) this.pools.push(new Pool(R));
    // glows: [0, 1] the hot sky beyond the two windows (behind the back wall: seen only through the holes), [2] ON AIR, [3, 4] the nostrils
    this.glows = new Glows(R, [
      ...SHUTTER_WIN.map((w) => ({ p: W(H, w.x, w.y0 + w.h * 0.55, -1.6), s: 1.1, bias: 0 })),
      { p: V(...ONAIR_AT), s: 0.42, bias: 0.06 },
      { p: W(H, HEADD.nostril[0], HEADD.nostril[1] - 0.14, HEADD.nostril[2] - HEADD.nostrilDZ), s: 0.36, bias: -0.08 },
      { p: W(H, HEADD.nostril[0], HEADD.nostril[1] - 0.14, HEADD.nostril[2] + HEADD.nostrilDZ), s: 0.36, bias: -0.08 },
    ], 0.4);
    // THE STUDIO DIMMER: a soft cool MULTIPLY ellipse standing on the cut face over the nose studio: the shuttered studio sits in a dim
    // blue shade until the shutters fly open (it lifts with them: the turn's light change reads even before the shafts)
    this.dim = new ShadePool(R); this.dim.mesh.rotation.x = 0;
    // blue-violet haze in the throat stairwell (planes between the neck + the junction)
    this.haze = new Mist(R, W(H, -0.45, 0, -0.62), 1.3, 1.0, 1.0, 2.0, 3);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const H = HEAD, tr = turnAt(id, t);
    // ---- the eye-window shaft: down + toward the lens across the attic ----
    const E = HEADD.eyeWin, eP = W(H, E[0], E[1], -1.17), eD = V(-0.55, -0.62, 1).normalize();
    this.eye.cone(eP, eD, 1.7, 0.27, 0.6, 0.45);
    this.eye.look(this.cEye, 1.3 * K.eyeShaft, t);
    this.eMotes.follow(this.eye); this.eMotes.look(this.cMote, 0.6 * K.motes, t);
    // ---- THE TURN: the nose shafts grow with the shutters (the 6 % overshoot is clamped: the light never flashes) ----
    const sh = Math.min(1, tr.shutters), open = sh * sh * (3 - 2 * sh), nk = Math.max(K.noseShaft, open);
    const w0 = SHUTTER_WIN[0], w1 = SHUTTER_WIN[SHUTTER_WIN.length - 1], cx = (w0.x + w1.x) / 2, cy = w0.y0 + w0.h * 0.5;
    const nD = V(0.12, -0.5, 1).normalize();
    this.nose.windows(W(H, cx, cy, -1.17), V(1, 0, 0), V(0, 1, 0), w0.w * 0.92, w0.h, SHUTTER_WIN.length, w1.x - w0.x, nD, 1.45, 0.3);
    const nb = headAt(id, t, "nosebean");
    this.nose.guard([g4(nb, 0.14)]); this.nose.cyl([[NOSEBEAN_AT[0], NOSEBEAN_AT[2], 0.2, NOSEBEAN_AT[1] + 0.85]]); this.nose.front(0.3);
    this.nose.look(this.cNose, 3.2 * nk * open, t);
    this.nMotes.follow(this.nose); this.nMotes.look(this.cMote, 0.9 * K.motes * open, t);
    // the floor pools where the shafts land on the studio floor
    const drop = cy - HEADD.studio[1], run = drop * (nD.z / -nD.y);
    SHUTTER_WIN.forEach((w, i) => {
      this.pools[i].set(W(H, w.x + nD.x * (run / nD.z), HEADD.studio[1] + 0.004, -1.17 + run), 0.17, 0.3, this.cPool, 0.5 * nk * open);
    });
    // glows: the hot sky in the windows (a sliver through the slits while closed), ON AIR, the nostrils
    for (let i = 0; i < SHUTTER_WIN.length; i++) this.glows.col(i, this.cSky, 0.12 + 0.75 * open);
    this.glows.col(SHUTTER_WIN.length, this.cOnAir, 0.85 * tr.onAir);
    for (const i of [SHUTTER_WIN.length + 1, SHUTTER_WIN.length + 2]) this.glows.col(i, this.cNostril, 0.2 * K.glow);
    this.glows.commit(true);
    this.dim.set(W(H, 1.78, 3.8, 0.03), 0.7, 0.62, this.cDim, 1.0 - 0.8 * open); // (QA-B A4) a deeper blue dim before the yank
    // the throat haze (the singer's stage kept clear)
    this.haze.holes([[H[0] + VOX_L[0], H[2] + VOX_L[2], 0.45]]);
    this.haze.look(this.cHaze, 0.05 * K.haze, t);
  }
}
