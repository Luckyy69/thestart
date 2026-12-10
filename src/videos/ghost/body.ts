// OWNER: agent b (interior / props). The GAG MACHINES of "Ghost Colours", pure functions of (id, t) keyed off story sensorAt / turnAt /
// screenAt (the builders live in body_gh.ts):
//   THE PUPIL WINDOW's VIEW (3, 4): one opaque round unlit panel 1 cm behind WIN_L (radius WIN_R): gold sky + the low SUN + soft far hills;
//     eases to a big soft BLUE glow (blueWin 682-690), then plain WHITE (whiteWin 785-792), blazing warm-white in the flood (turnAt.flood).
//     (sets: the iris frame + glass sit in front of it; sets need NOT build an outside behind it.)
//   THE EYELID SHUTTER (3, 4): a pink roller blind SHUTTER_DZ in front of the window plane, its hem (+ a row of curled LASHES) at
//     windowAt().shutterY (LID_Y0 half down -> snaps to LID_Y1 858-864 with the overshoot + bounce); the roller (top = window top + 0.24)
//     spins with the travel, the pull-ring swings after the snap.
//   THE DIALS (3, 4): three big analogue dials at dialAt(who).C (tilted 0.2 rad up to the cameras), no numbers / words: lit R/G/B 591-605,
//     BLUE pinned + buzzing + overdriven on the blast 686-726 then DARK 760-776, RED + GREEN cranked to max 795-815 (glowing); the crank grip
//     is EXACTLY at dialAt(who).knob.
//   THE "YELLOW!" LIGHT-BOX FACE (3, 4): at yellowAt().C + YELLOW_DZ: unlit cream-grey (a faint grey word) until 827, SLAMS on bright yellow
//     (ink word + white rim, spelled exactly), a brighter overshoot at 831, held; a warm halo behind the box.
//   THE PHONE SCREEN (5, 6): a rounded pure-WHITE unlit card 2 mm in front of PHONE_L + the small dark DOT (3.6 mm, true geometry); nothing else.
// Rules: nothing pops (scale / ease in); only-grow things only grow; text spelled exactly; nothing in the watermark corner; no fx over faces.
import * as THREE from "three";
import { FPS, SHOTS, EYE, DEN, V3, Place, GH_PAL, sensorAt, turnAt, screenAt, WIN_L, WIN_R, LID_Y0, LID_Y1, RED_L, GREEN_L, BLUE_L, dialOf, DIAL_D, YELLOW_L, YELLOW_W, YELLOW_H, PHONE_L, PHONE_W, PHONE_H } from "./story";
import { WindowView, Shutter, Dial, YellowBox, PhoneScreen } from "./body_gh";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** the blind's plane in front of the window plane (clears a chunky iris frame); the YELLOW! face in front of the sign centre (metres) */
export const SHUTTER_DZ = 0.16, YELLOW_DZ = 0.045;
// ---------------- CONTRACTS (world metres) ----------------
/** THE PUPIL WINDOW (3, 4): C its centre, r its radius, view (0 sun .. "blue" .. "white": blue / white 0..1), shutter (the blind's bottom
 *  edge, world y), on */
export const windowAt = (id: number, t: number) => {
  const S = sensorAt(id, t), Tn = turnAt(id, t);
  return { C: at(EYE, ...WIN_L), r: WIN_R, blue: S.blueWin, white: S.whiteWin, flood: Tn.flood, shutterY: EYE[1] + LID_Y0 + (LID_Y1 - LID_Y0) * Tn.shutter, on: id === 3 || id === 4 };
};
/** a crew DIAL (3, 4): C its face centre (world), d its diameter, lit (0..1), needle (radians from straight up: -2.2 = zero .. +2.2 = max),
 *  knob (world: the crank knob a hand may grip) */
export const dialAt = (id: number, t: number, who: "R" | "G" | "B") => {
  const S = sensorAt(id, t), P = who === "R" ? RED_L : who === "G" ? GREEN_L : BLUE_L, C = at(EYE, ...dialOf(P));
  const lit = who === "R" ? S.litR : who === "G" ? S.litG : S.litB;
  const lvl = who === "B" ? Math.max(0, lit * 0.5 + 0.5 * S.blast - S.dim) : lit * 0.5 + 0.5 * S.crank;
  return { C, d: DIAL_D, lit: who === "B" ? lit * (1 - S.dim) : lit, needle: -2.2 + 4.4 * Math.min(1, lvl), knob: at(C, DIAL_D * 0.62, -DIAL_D * 0.25, 0.04) };
};
/** the "YELLOW!" light-box (3, 4): C its face centre, w / h, on (0..1.1) */
export const yellowAt = (id: number, t: number) => ({ C: at(EYE, ...YELLOW_L), w: YELLOW_W, h: YELLOW_H, on: sensorAt(id, t).yellow });
/** THE PHONE SCREEN (5, 6): C its centre (world), w / h, on */
export const phoneAt = (id: number, t: number) => ({ C: at(DEN, ...PHONE_L), w: PHONE_W, h: PHONE_H, on: screenAt(id, t).glow });

export class Body {
  root = new THREE.Group();
  private groups: Partial<Record<Place, THREE.Group>> = { eye: new THREE.Group(), den: new THREE.Group() };
  private view: WindowView; private shutter: Shutter; private dials: Dial[] = []; private yellow: YellowBox; private phone: PhoneScreen;
  constructor() {
    const g = this.groups.eye!, d = this.groups.den!;
    this.root.add(g, d);
    const W = at(EYE, ...WIN_L);
    this.view = new WindowView(WIN_R); this.view.mesh.position.set(W[0], W[1], W[2] - 0.01); g.add(this.view.mesh);
    this.shutter = new Shutter(W, WIN_R, W[2] + SHUTTER_DZ); g.add(this.shutter.root);
    const cols = { R: GH_PAL.dialR, G: GH_PAL.dialG, B: GH_PAL.dialB };
    for (const w of ["R", "G", "B"] as const) { const D = dialAt(3, 0, w); const dl = new Dial(D.C, D.d, D.knob, cols[w]); this.dials.push(dl); g.add(dl.root); }
    const Y = yellowAt(3, 0); this.yellow = new YellowBox([Y.C[0], Y.C[1], Y.C[2] + YELLOW_DZ], Y.w, Y.h); g.add(this.yellow.root);
    const P = phoneAt(5, 0); this.phone = new PhoneScreen([P.C[0], P.C[1], P.C[2] + 0.002], P.w, P.h); d.add(this.phone.root);
    this.root.traverse((o) => { o.frustumCulled = false; });
  }
  update(id: number, t: number, _f: number, _cam: THREE.PerspectiveCamera) {
    const place = SHOTS[id - 1].place;
    for (const [k, g] of Object.entries(this.groups)) g!.visible = k === place;
    if (place === "eye") {
      const f = t * FPS, Wn = windowAt(id, t), S = sensorAt(id, t);
      this.view.set(Wn.blue, Wn.white, Wn.flood);
      // the pull-ring swings after the snap (858-864): a damped pendulum (shot 4 only; still in shot 3)
      const swing = id === 4 && f > 859 ? 0.55 * Math.sin((f - 859) * 0.42) * Math.exp(-(f - 859) / 14) : 0;
      this.shutter.set(Wn.shutterY, swing);
      (["R", "G", "B"] as const).forEach((w, i) => {
        const D = dialAt(id, t, w), boost = w === "B" ? S.blast : S.crank * 0.6;
        const jit = w === "B" ? 0.045 * Math.sin(f * 2.3) * S.blast : 0;   // the pinned blue needle buzzes on the blast
        this.dials[i].set(D.lit, D.needle + jit, boost);
      });
      // (QA-B 7/17) the sign hangs low now and sits at the top of C3crew / the 608-634 glide: its faint unlit word fades in only on the glide
      // to C3win (772-790), so no cropped letters ever show; it is still seen (unlit) for 40 frames before the 829 slam
      this.yellow.set(yellowAt(id, t).on, id === 4 ? 1 : Math.min(1, Math.max(0, (f - 788) / 16)));
    }
    if (place === "den") this.phone.root.visible = phoneAt(id, t).on > 0;
  }
}
