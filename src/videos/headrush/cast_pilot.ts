// OWNER: cast. THE PILOT of "Blood Falls Down" (shot 5): a GENERIC BEAN-style cartoon pilot in a plain olive flight suit (NO
// patches / insignia / flags / marks), a white helmet with the tinted visor pushed UP, an oxygen mask hanging loose so the
// face reads. Two cards like BEAN (cast.ts): the BODY (seated: soles line = the seat) + a sharper HEAD whose centre is exactly
// story PILOT_FACE_L (portal 3 out face). His head is the SAME size + shape as BEAN's, and the strain face is shared with
// BEAN's couch strain (cast_bean.ts strainBehind / strainFlush / strainOn) so portal 3 is face-into-face.
// Moods (one feeling per line): cool (a confident grin, a little salute) | g (9 G: cheeks + eyelids sag DOWN) | out (blacked
// out: X eyes, head lolling) | strain (red-faced, eyes squeezed, cheeks puffed, fists clenched) | toilet (the strain at max:
// brows knotted, lips pressed, a sweat drop, knees squeezed together: funny, NOT gross).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, glow, zig } from "./cast_kit";
import { B_A, SKIN_B, headset as _hs, ear, strainBehind, strainFlush, strainOn } from "./cast_bean";

export type PilotMood = "cool" | "g" | "out" | "strain" | "toilet";
export type PilotS = { mood: PilotMood; k: number; ph: number; light: number; lid: number };
/** the pilot's head centre (design units): 0.86 m above the seat line == story PILOT_FACE_L.y */
export const PILOT_HEAD_Y = 556;
/** the head droops / rises with the mood (design units): the body's neck + the head card both use it */
export const headOff = (M: PilotMood, k: number) => (M === "out" ? 40 : M === "g" ? 14 * k : M === "strain" || M === "toilet" ? -4 : 0);
const SUIT = "#7a8a4a", SUIT_DK = "#56653a", GLOVE = "#c8b48a", HELMET = "#f4f6fa", HELMET_DK = "#b8c2d6";
const gArm = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.36) => {
  limb(p, [sh, el, wr], SUIT, 54, 5); p.stroke([[el[0], el[1]], [el[0] + (wr[0] - el[0]) * 0.1, el[1] + (wr[1] - el[1]) * 0.1]], 2, SUIT_DK);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, GLOVE, mirror)), hk);
};

export const drawPilot = (p: Pen, s: PilotS) => {
  const olS = p.ol; p.ol = 5;
  const M = s.mood, ph = s.ph, lt = s.light, k = s.k, g = p.g;
  const tense = M === "strain" || M === "toilet";
  const sink = M === "g" ? 22 * k : M === "out" ? 30 : tense ? -8 : 0;
  // knees (thighs reach toward the camera; the cockpit tub hides the shins): together + squeezing in the toilet gag
  const kg = M === "toilet" ? 40 : M === "strain" ? 56 : 74;
  for (const sd of [-1, 1]) {
    p.ell(300 + sd * kg, 930 + (M === "toilet" ? (ph ? 2 : -2) : 0), 52, 44, SUIT, 5); p.stroke(thru([300 + sd * (kg - 18), 912], [300 + sd * kg, 920], [300 + sd * (kg + 24), 940], 6), 3, rgba(SUIT_DK, 0.6));
  }
  if (M === "toilet") for (let i = 0; i < 3; i++) p.stroke([[300 + (i - 1) * 16, 884], [300 + (i - 1) * 16 + (ph ? 3 : -3), 904]], 5, INK); // squeeze lines on the thighs
  // torso: plain olive flight suit, a zip, a quilted harness
  g.save(); g.translate(0, sink);
  const tp = blobPts(300, 810, { a: 118, b: 130, nTop: 2.1, nBot: 2.8, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 33 }, 60);
  p.shadedFill(tp, SUIT, SUIT_DK, lt, 118, 0.4);
  p.clip(tp, () => { p.stroke([[300, 700], [300, 950]], 4, rgba(INK, 0.55)); for (const sd of [-1, 1]) { p.stroke([[300 + sd * 66, 690], [300 + sd * 40, 900]], 18, "#c8c0a8"); p.stroke([[300 + sd * 66, 690], [300 + sd * 40, 900]], 6, "#8a8470"); } p.poly(rrect(214, 780, 262, 836, 6), mul(SUIT, [0.9, 0.9, 0.9]), 3.5); });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  const H: P2 = [300, PILOT_HEAD_Y + headOff(M, k)];
  p.poly(rrect(H[0] - 0.26 * B_A, H[1] + 0.95 * B_A, H[0] + 0.26 * B_A, 720, 12), SKIN_B, 4.5);
  p.poly([[236, 690], [364, 690], [300, 730]], SUIT_DK, 4); // the collar
  // arms
  const SRp: P2 = [214, 716], SLp: P2 = [386, 716];
  switch (M) {
    case "cool": gArm(p, SRp, [150, 790], [250, 850], "grip", false, 0.2); gArm(p, SLp, [470, 640], [440, 520], "open", true, 0.3); break; // the salute
    case "g": gArm(p, SRp, [166, 820], [256, 870], "grip", false, 0.2); gArm(p, SLp, [434, 820], [356, 840], "grip", true, -0.2); break;
    case "out": gArm(p, SRp, [160, 830], [150, 930], "rest", false, 0); gArm(p, SLp, [440, 830], [452, 930], "rest", true, 0); break;
    case "strain": gArm(p, SRp, [170, 700], [246, 760 + (ph ? 3 : -3)], "fist", false, 0.6); gArm(p, SLp, [430, 700], [354, 760 - (ph ? 3 : -3)], "fist", true, -0.6); break;
    default: gArm(p, SRp, [150, 800], [236, 900 + (ph ? 3 : 0)], "fist", false, 0.3); gArm(p, SLp, [450, 800], [364, 900 + (ph ? 0 : 3)], "fist", true, -0.3); break;
  }
  g.restore();
  p.ol = olS;
};

export const drawPilotHead = (p: Pen, s: PilotS) => {
  const olS = p.ol; p.ol = 5;
  const M = s.mood, ph = s.ph, lt = s.light, k = s.k, a = B_A, skin = SKIN_B, tense = M === "strain" || M === "toilet", g = p.g;
  const tilt = M === "out" ? 0.32 : M === "g" ? 0.04 * (ph ? 1 : -1) : tense ? (ph ? 0.02 : -0.02) : M === "cool" ? 0.05 : 0;
  local(p, 300, PILOT_HEAD_Y + headOff(M, k), tilt, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    if (tense) strainBehind(p, a, skin, M === "toilet" ? 1.1 : 1);
    if (M === "g") for (const sd of [-1, 1]) p.ell(sd * 0.74 * a, (0.52 + 0.4 * k) * a, 0.34 * a * k + 1, 0.4 * a * k + 1, skin, 5); // the jowls SAG
    let hp = blobPts(0, 0, headBlob(23, a, 0));
    if (M === "g") hp = hp.map(([x, y]) => [x * (1 - 0.03 * k), y * (1 + 0.09 * k)] as P2);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (tense) strainFlush(p, a, hp, M === "toilet" ? 1.15 : 1);
    if (M === "g") p.clip(hp, () => { glow(p, 0, 0.1 * a, 1.1 * a, "#8a9ab8", 0.22 * k); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    const fe: FaceS = M === "cool" ? { e: "smug" } : M === "g" ? { e: "gsag", shake: ph } : M === "out" ? { e: "ko" } : { e: "strain2", shake: ph };
    face(p, fe, a, skin, s.lid, { nose: tense ? "#ff3a3a" : "#ff6a5a", browW: 1.15 });
    if (M === "g") { for (const sd of [-1, 1]) { p.arc(sd * 0.37 * a, 0.12 * a, 0.2 * a, 0.07 * a, 20, 160, 3.4, rgba(INK, 0.65)); p.stroke([[sd * 0.9 * a, 0.5 * a], [sd * 1.0 * a, 0.5 * a + 0.3 * a * k]], 3.2, rgba(INK, 0.5)); } }
    if (tense) strainOn(p, a, ph, 1);
    if (M === "toilet") { for (let i = 0; i < 2; i++) { const x = (-0.9 + i * 1.8) * a; p.stroke(thru([x, -0.1 * a], [x + (i ? 0.1 : -0.1) * a, 0.1 * a], [x, 0.3 * a], 4), 3.4, rgba(INK, 0.55)); } local(p, 1.1 * a, 0.05 * a + (ph ? 6 : 0), 0.3, () => p.poly([[0, -0.22 * a], [0.11 * a, 0.02 * a], [0, 0.14 * a], [-0.11 * a, 0.02 * a]], "#bfe8ff", 3.5)); }
    if (M === "out") for (let i = 0; i < 3; i++) { const z = zig([(-0.7 + i * 0.7) * a, -1.55 * a], [(-0.5 + i * 0.7) * a, -1.9 * a], 3, 0.06 * a, i + (ph ? 1 : 0)); p.stroke(z, 10, INK); p.stroke(z, 4, "#fff27a"); }
    // ---- the white helmet, visor pushed UP on top, ear cups + a chin strap ----
    const shell: P2[] = [...thru([-1.1 * a, 0.0 * a], [-0.98 * a, -1.0 * a], [0, -1.34 * a], 14), ...thru([0, -1.34 * a], [0.98 * a, -1.0 * a], [1.1 * a, 0.0 * a], 14).slice(1),
      [1.04 * a, -0.2 * a], ...thru([0.98 * a, -0.44 * a], [0.4 * a, -0.62 * a], [0, -0.58 * a], 6), ...thru([0, -0.58 * a], [-0.4 * a, -0.62 * a], [-0.98 * a, -0.44 * a], 6).slice(1), [-1.04 * a, -0.2 * a]];
    p.gradFill(shell, HELMET, HELMET_DK, lt, 0.3); p.poly(shell, null, 5);
    p.clip(shell, () => { p.stroke(thru([-0.2 * a, -1.34 * a], [0, -1.0 * a], [0.2 * a, -0.62 * a], 8), 0.2 * a, "#ff8a2a"); p.ell(-0.5 * a, -1.05 * a, 0.3 * a, 0.12 * a, rgba(WHITE, 0.8), 0, 0, 360, -35); });
    // the tinted visor flipped up over the crown (a dark glassy shell with a glint)
    const vis: P2[] = [...thru([-0.82 * a, -0.86 * a], [0, -1.5 * a], [0.82 * a, -0.86 * a], 12), ...thru([0.82 * a, -0.86 * a], [0, -1.02 * a], [-0.82 * a, -0.86 * a], 10).slice(1)];
    p.poly(vis, "#5a3a22", 5); p.clip(vis, () => { p.stroke(thru([-0.6 * a, -1.1 * a], [-0.2 * a, -1.3 * a], [0.2 * a, -1.35 * a], 6), 5, rgba(WHITE, 0.7)); });
    for (const sd of [-1, 1]) local(p, sd * 1.06 * a, 0.12 * a, sd * 0.1, () => { p.ell(0, 0, 0.22 * a, 0.34 * a, HELMET, 5); p.ell(0, 0, 0.13 * a, 0.22 * a, HELMET_DK, 3.5); });
    p.stroke(thru([1.05 * a, 0.4 * a], [0.8 * a, 1.0 * a], [0.2 * a, 1.04 * a], 8), 6, INK); p.stroke(thru([1.05 * a, 0.4 * a], [0.8 * a, 1.0 * a], [0.2 * a, 1.04 * a], 8), 3, "#8a6a4a"); // the chin strap
    // ---- the oxygen mask hanging loose off one side, swinging ----
    const sw = ph ? 8 : -8;
    p.stroke(thru([-1.04 * a, 0.35 * a], [-1.1 * a + sw * 0.4, 0.9 * a], [-0.7 * a + sw, 1.32 * a], 12), 11, INK); p.stroke(thru([-1.04 * a, 0.35 * a], [-1.1 * a + sw * 0.4, 0.9 * a], [-0.7 * a + sw, 1.32 * a], 12), 6, "#3a3a46");
    local(p, -0.52 * a + sw, 1.36 * a, 0.3 + sw * 0.01, () => { p.poly([[-0.34 * a, -0.18 * a], [0.34 * a, -0.18 * a], [0.24 * a, 0.22 * a], [0, 0.34 * a], [-0.24 * a, 0.22 * a]], "#2e4a4a", 5); p.ell(0, 0.02 * a, 0.1 * a, 0.08 * a, "#1a2a2a", 3.5); p.dot(-0.2 * a, -0.06 * a, 4, rgba(WHITE, 0.6)); });
  });
  void g; void _hs;
  p.ol = olS;
};
