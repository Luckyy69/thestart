// OWNER: agent a (sets + looks). The STREET (shots 1-4, 10), EYE (5) and CINEMA (6-9) visible-light layers (see lightfx.ts). All NOINK,
// additive, deterministic (pure functions of t; the STREET's of (f mod 960) for THE LOOP); every colour holds >= 4 frames (never a strobe,
// except the projector's frame-PAIR bang-on 540-544); faces + text guarded; backgrounds stay SHARP (glow, never fog out detail).
//   StreetFx: two low SUN BARS through the left alleys (the first lands across BEAN's spot), dust motes in the near bar, a warm haze
//             receding down the street (holes round BEAN). Time = tLoop (a 960-frame sine: identical at 959 -> 0).
//   EyeFx:    THE PUPIL SHAFT (a broad warm cone from PUPIL_L onto the patch + the tiers round it), jelly motes in it, a faint
//             blue-violet haze in the depths, slow glints on the gold tier nosings (NONE on the patch).
//   CinemaFx: house: sconce + globe glows and warm wall washes, a warm haze under the ceiling (all x cinemaAt.house: they DIE 540-548);
//             THE PROJECTOR BEAM (cone from projLens to the screen, x cinemaAt.proj: the frame-pair bang-on), motes in it, the lens
//             flare, the screen's cool spill round its frame. In 9 the beam + motes fade out 773-795 (C9full: nothing over the picture).
import * as THREE from "three";
import { LookDef } from "./looks";
import type { FK } from "./lightfx";
import { STREET, EYE, CINEMA, PUPIL_L, OPTIC_L, PATCH_R, TIER_Y0, TIER_DY, CN_HW, CN_BACK, SCREEN_C, SCREEN_W, SCREEN_H, cinemaAt, painterSoles, SHOTS, V3 } from "./story";
import { Shaft, Motes, Glows, Mist, WallWash } from "./lightfx_kit";
import { headAt, beanAt, FIXER_AT } from "./cast";
import { HOLE_AT, HERO_SENSORS, projLens } from "./body";
import { BSSIGN_AT } from "./props";
import { CN_SCONCES, retWallZ, ledgeOpen, TIER_N, TIER_D, TIER_X0, TIER_X1 } from "./sets_layout";
import { ALLEYS } from "./sets_street";

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const W = (o: V3, x: number, y: number, z: number) => V(o[0] + x, o[1] + y, o[2] + z);
const C = (h: string) => new THREE.Color(h);
const g4 = (p: V3 | THREE.Vector3, r: number): [number, number, number, number] => (p instanceof THREE.Vector3 ? [p.x, p.y, p.z, r] : [p[0], p[1], p[2], r]);
const sm = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };

class PlaceFx {
  root = new THREE.Group();
  update(_id: number, _t: number, _f: number, _cam: THREE.PerspectiveCamera, _sun: THREE.Vector3, _look: LookDef, _K: FK) { this.root.visible = true; }
  hide() { this.root.visible = false; }
}

// ---------------------------------------------------------------- THE STREET
export class StreetFx extends PlaceFx {
  private bars: Shaft[] = []; private motes: Motes; private haze: Mist;
  private cBar = C("#ffcf8e"); private cMote = C("#fff0c8"); private cHaze = C("#ffcf9a"); private cHot = C("#ffb878");
  constructor() {
    super();
    const R = this.root, O = STREET;
    for (let i = 0; i < ALLEYS.length; i++) {
      const s = new Shaft(R, 24);
      s.room([O[0] - 4.3, O[1] + 0.02, O[2] - 60], [O[0] + 4.3, O[1] + 7, O[2] + 16], [O[0], 0, 0]);
      s.shape([0.45, 1.0], 0.06, 0.14, 0.55);
      this.bars.push(s);
    }
    this.motes = new Motes(R, this.bars[0], 130, 71, 0.8);
    this.haze = new Mist(R, W(O, 0, 0, -24), 8.4, 44, 0.3, 4.3, 3);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const O = STREET, fl = ((f % 960) + 960) % 960, tl = 5.093 * Math.sin((2 * Math.PI * fl) / 960);   // THE LOOP: periodic time
    const d = sun.clone().negate().normalize(), meme = SHOTS[id - 1].look === "meme";
    const head = headAt(id, t, "bean"), b = beanAt(id, t);
    const guards: [number, number, number, number][] = [g4(HOLE_AT, 0.32), g4(head, 0.3)];
    ALLEYS.forEach(([z0, z1], i) => {
      const s = this.bars[i];
      // the entry face = the alley mouth in the left house line (x = -4.3), the light travels along the sun across the street
      s.windows(W(O, -4.3, 2.6, (z0 + z1) / 2), V(0, 0, 1), V(0, 1, 0), z1 - z0, 5.2, 1, z1 - z0, d, 16, 0.6);
      s.guard(guards); s.cyl([[b[0], b[2], 0.38, b[1] + 1.6]]); s.front(0.25);
      s.look(meme ? this.cHot : this.cBar, (i === 0 ? 0.34 : 0.28) * K.sun * (0.8 + 0.4 * K.haze), tl);
    });
    this.motes.follow(this.bars[0]); this.motes.look(this.cMote, 0.75 * K.motes, tl);
    this.haze.holes([[b[0], b[2], 0.8], [HOLE_AT[0], HOLE_AT[2] - 0.4, 0.5]]);
    this.haze.look(meme ? this.cHot : this.cHaze, (meme ? 0.018 : 0.045) * K.haze, tl); // (QA fix B11) THE PEAK: less milky haze
  }
}

// ---------------------------------------------------------------- THE EYE
export class EyeFx extends PlaceFx {
  private shaft: Shaft; private motes: Motes; private haze: Mist; private glints: Glows; private gp: THREE.Vector3[] = []; private gph: number[] = [];
  private cShaft = C("#ffd49a"); private cMote = C("#fff2d8"); private cHaze = C("#8a70d0"); private cGlint = C("#fff0c0");
  constructor() {
    super();
    const R = this.root, O = EYE;
    this.shaft = new Shaft(R, 26);
    this.shaft.room([O[0] - 9, O[1] + 0.02, O[2] - 8], [O[0] + 11, O[1] + 9.5, O[2] + 7], [O[0], 0, 0]);
    this.shaft.shape([0.82, 1.0], 0.05, 0.16, 0.5);
    this.motes = new Motes(R, this.shaft, 150, 53, 0.75);
    this.haze = new Mist(R, W(O, 1.4, 0, -1.6), 5.2, 5.0, 0.4, 3.4, 3);
    // glints on the gold nosings near the patch (in the pupil's pool), never on the patch itself
    let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 400 && this.gp.length < 36; i++) {
      const k = Math.floor(r() * TIER_N), x = TIER_X0 + r() * (TIER_X1 - TIER_X0), y = TIER_Y0 + k * TIER_DY;
      const dx = x - OPTIC_L[0], dy = y - OPTIC_L[1], dd = Math.hypot(dx, dy);
      if (dd < PATCH_R + 0.35 || dd > 3.4 || !ledgeOpen(x, k)) continue;
      this.gp.push(W(O, x, y + 0.01, retWallZ(x, y) + TIER_D + 0.012)); this.gph.push(r() * 6.283);
    }
    this.glints = new Glows(R, this.gp.map((p) => ({ p, s: 0.07, bias: 0.02 })), 0.4);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const P = W(EYE, ...PUPIL_L), A = W(EYE, OPTIC_L[0] - 0.2, OPTIC_L[1] - 0.15, OPTIC_L[2]), d = A.clone().sub(P), L = d.length();
    this.shaft.cone(P, d.normalize(), L * 1.02, 1.0, 3.0, 0.75);
    const fx = headAt(id, t, "fixer");
    this.shaft.guard([g4(fx, 0.28), g4(headAt(id, t, "sensor", 0), 0.2), g4(headAt(id, t, "sensor", 1), 0.2), g4(BSSIGN_AT, 0.5)]);
    this.shaft.cyl([[FIXER_AT[0], FIXER_AT[2], 0.36, FIXER_AT[1] + 1.1], [HERO_SENSORS[2][0], HERO_SENSORS[2][2], 0.3, HERO_SENSORS[2][1] + 0.5]]); this.shaft.front(0.2);
    this.shaft.look(this.cShaft, 0.3 * K.pupil, t);
    this.motes.follow(this.shaft); this.motes.look(this.cMote, 0.8 * K.motes, t);
    this.haze.look(this.cHaze, 0.06 * K.haze, t);
    for (let i = 0; i < this.gp.length; i++) {
      const w = 0.5 + 0.5 * Math.sin(t * 1.6 + this.gph[i]);
      this.glints.col(i, this.cGlint, 0.5 * K.pupil * w * w * w);
    }
    this.glints.commit(K.pupil > 0.01);
  }
}

// ---------------------------------------------------------------- THE CINEMA
export class CinemaFx extends PlaceFx {
  private lamps: Glows; private washes: WallWash[] = []; private haze: Mist;
  private beam: Shaft; private bMotes: Motes; private lens: Glows; private spill: WallWash;
  private cLamp = C("#ffc880"); private cWash = C("#ff9a5a"); private cHaze = C("#ffb880");
  private cBeam = C("#dceeff"); private cMote = C("#eef6ff"); private cLens = C("#f4faff"); private cSpill = C("#8ab0ff");
  constructor() {
    super();
    const R = this.root, O = CINEMA, BK = CN_BACK, HW = CN_HW;
    const items: { p: THREE.Vector3; s: number; bias: number }[] = [];
    for (const [x, y, z] of CN_SCONCES) {
      const back = Math.abs(z - (BK - 0.2)) < 0.01;
      const glass = back ? W(O, x, y + 0.04, BK - 0.22) : W(O, Math.sign(x) * (HW - 0.22), y + 0.04, z);
      items.push({ p: glass, s: 0.5, bias: 0.05 });
      const U = back ? V(-1, 0, 0) : x < 0 ? V(0, 0, -1) : V(0, 0, 1);
      const c = back ? W(O, x, y + 0.22, BK) : W(O, Math.sign(x) * HW, y + 0.22, z);
      this.washes.push(new WallWash(R, c, U, V(0, 1, 0), 0.06, 0.1, 0.75, 0.012));
    }
    for (const [x, z] of [[-2.4, 1.6], [2.4, 1.6], [0, -0.6]]) items.push({ p: W(O, x, 6.28, z), s: 0.9, bias: 0.1 });
    this.lamps = new Glows(R, items, 0.5);
    this.haze = new Mist(R, W(O, 0, 0, -0.7), 9.6, 13, 5.0, 6.8, 3);
    this.beam = new Shaft(R, 28);
    this.beam.room([O[0] - HW, O[1] + 0.02, O[2] + SCREEN_C[2] + 0.05], [O[0] + HW, O[1] + 7.45, O[2] + BK - 0.05], [O[0], 0, 0]);
    this.beam.shape([0.5, 0.86], 0.02, 0.26, 0.45);
    this.bMotes = new Motes(R, this.beam, 160, 91, 0.8);
    this.lens = new Glows(R, [{ p: V(), s: 0.75, bias: 0.08 }, { p: V(), s: 1.8, bias: 0.05 }], 0.4);
    this.spill = new WallWash(R, W(O, SCREEN_C[0], SCREEN_C[1], SCREEN_C[2] + 0.09), V(1, 0, 0), V(0, 1, 0), SCREEN_W + 0.4, SCREEN_H + 0.4, 1.1, 0.0);
  }
  update(id: number, t: number, f: number, cam: THREE.PerspectiveCamera, sun: THREE.Vector3, look: LookDef, K: FK) {
    super.update(id, t, f, cam, sun, look, K);
    const cn = cinemaAt(id, t), hk = K.sconce * cn.house;
    // ---- house: sconce + globe glows, wall washes, warm haze (all die with the house dimmer) ----
    for (let i = 0; i < this.lamps.n; i++) this.lamps.col(i, this.cLamp, (i < CN_SCONCES.length ? 0.55 : 0.45) * hk);
    this.lamps.commit(hk > 0.01);
    for (const w of this.washes) w.look(this.cWash, 0.42 * hk);
    this.haze.look(this.cHaze, 0.05 * hk * (0.6 + K.haze), t);
    // ---- THE PROJECTOR ----
    const L = projLens(id, t), lp = V(...L.c), aim = W(CINEMA, SCREEN_C[0], SCREEN_C[1], SCREEN_C[2]);
    const out = id === 9 ? 1 - sm((f - 773) / 22) : 1;                                           // C9full: nothing over the picture
    const bk = K.beam * L.on * out, dv = aim.clone().sub(lp), dl = dv.length();
    // the haze box starts 0.75 m out of the port + ends 0.9 m short of the screen: its end caps must never sit behind the booth wall or
    // the screen (a depth-failed cap would cut the beam with a hard edge); the lens glow fills the port, the fall fades it before the screen
    const d0 = 0.75, dn = dv.normalize();
    // (QA-B fixes 7 + 8) THE TURN: a CRISP-edged cone (soft edge 0.7 -> 0.3) that stays a beam (no milky veil over the ceiling + booth wall:
    // a lower saturation cap + intensity below)
    this.beam.cone(lp.clone().addScaledVector(dn, d0), dn, dl - d0 - 0.9, 0.36, id === 6 ? 2.0 : 2.5, id === 6 ? 0.3 : 0.7);
    this.beam.shape([0.55, 0.97], 0.02, id === 6 ? 0.26 : 0.24, 0.45);
    const crew0 = headAt(id, t, "crew", 0), crew1 = headAt(id, t, "crew", 1), pj = headAt(id, t, "projectionist"), pt = headAt(id, t, "painter");
    // (in 7-9 the picture itself is guarded instead of the booth: the hole + the paint on the screen stay crisp, the beam reads above them)
    this.beam.guard([g4(crew0, 0.26), g4(crew1, 0.26), id === 6 ? g4(pj, 0.28) : g4(aim, 1.15), g4(pt, 0.3)]);
    const ps = painterSoles(id, t);
    this.beam.cyl([[ps[0], ps[2], 0.45, ps[1] + 1.3], [CINEMA[0] - 2.0, CINEMA[2] + 5.55, 0.45, CINEMA[1] + 5.2]]); this.beam.front(0.2);
    this.beam.look(this.cBeam, (id === 6 ? 1.7 : 0.34) * bk, t);
    this.bMotes.follow(this.beam); this.bMotes.look(this.cMote, 0.9 * K.motes * bk, t);
    this.lens.pos(0, lp); this.lens.pos(1, lp);
    this.lens.col(0, this.cLens, 1.2 * L.on * K.beam); this.lens.col(1, this.cLens, 0.16 * L.on * K.beam); this.lens.commit(L.on * K.beam > 0.01);
    this.spill.look(this.cSpill, 0.16 * K.spill * L.on);
  }
}
