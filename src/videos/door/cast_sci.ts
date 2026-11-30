// OWNER: cast. The two GENERIC cartoon SCIENTISTS of the lab (shot 4): white lab coats, goggles pushed up on the forehead.
//   [0] TALL + thin: sandy swoop, a clipboard under his arm, a stopwatch + a pencil.   [1] SHORT + round: bald with white side
//   tufts, a stopwatch + a mug of coffee ("BRAIN FUEL").  One card each (front view, soles y 975).
// Poses (one feeling each): watch (intent) | click (stopwatch up, thumb presses) | lean (curious, tilting in toward the lanes,
// k = +-1) | nod (happy, thumbs up) | look (watching the door fall) | gasp (hands on cheeks) | scribble (frantic notes).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, SH_SKIN, drawHand, HandK, FaceS, face, mixP, thru, HAND_WRIST, letter } from "./cast_kit";

export type SciPose = "watch" | "click" | "lean" | "nod" | "look" | "gasp" | "scribble";
export type SciS = { who: 0 | 1; pose: SciPose; ph: number; k: number; light: number; lid: number };
const COAT = "#fbfbff", COAT_DK = "#c9d0e8", SHOE = "#3a3550";
type Dim = { skin: string; a: number; H: P2; shoulders: [P2, P2]; chest: P2 };
const DIM: Dim[] = [
  { skin: "#dcaa80", a: 74, H: [300, 178], shoulders: [[226, 296], [374, 296]], chest: [300, 430] },
  { skin: "#f6cba6", a: 108, H: [300, 468], shoulders: [[190, 590], [410, 590]], chest: [300, 690] },
];
const armS = (p: Pen, d: Dim, sh: P2, wr: P2, sd: number, hand: HandK, mirror: boolean, extra = 0, hk = 0.34, w = 34) => {
  const m = mixP(sh, wr, 0.5), el: P2 = [m[0] + sd * 30, m[1] + 40];
  limb(p, [sh, el, wr], d.skin, w, 5);
  limb(p, [sh, mixP(sh, el, 0.95)], COAT, 52, 5);
  p.stroke([mixP(sh, el, 0.85), mixP(sh, el, 0.95)], 54, COAT_DK);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, d.skin, mirror)), hk);
};
const stopwatch = (p: Pen, x: number, y: number, r: number, press: number) => {
  p.poly(rrect(x - 0.12 * r, y - 1.45 * r - 5 * press * 0 + 4 * press, x + 0.12 * r, y - 1.0 * r + 4 * press, 3), "#d0d6e0", 4);
  p.ell(x, y, r, r, "#e6ebf4", 5); p.ell(x, y, r * 0.78, r * 0.78, WHITE, 3);
  p.stroke([[x, y], [x + 0.4 * r, y - 0.42 * r]], 3.5); p.dot(x, y, 0.1 * r);
  p.dot(x + 0.62 * r, y - 0.92 * r, 0.1 * r, "#e8304a");
};
const clipboard = (p: Pen, x: number, y: number, rot: number, sc = 1) => local(p, x, y, rot, () => {
  p.poly(rrect(-52 * sc, -70 * sc, 52 * sc, 70 * sc, 8), "#b07a46", 5);
  p.poly(rrect(-42 * sc, -58 * sc, 42 * sc, 60 * sc, 3), WHITE, 3.5);
  for (let i = 0; i < 5; i++) p.stroke([[-30 * sc, (-30 + i * 17) * sc], [(i % 2 ? 14 : 30) * sc, (-30 + i * 17) * sc]], 3, rgba(INK, 0.4));
  p.poly(rrect(-20 * sc, -80 * sc, 20 * sc, -60 * sc, 4), "#8a8fa0", 4);
});
const pencil = (p: Pen, x: number, y: number, rot: number) => local(p, x, y, rot, () => { p.poly([[-5, -60], [5, -60], [5, 20], [0, 34], [-5, 20]], "#ffd23a", 3.5); p.poly([[-5, 20], [5, 20], [0, 34]], "#f0c898", 2.5); p.poly(rrect(-5, -68, 5, -58, 2), "#ff7a8a", 3); });
const mug = (p: Pen, x: number, y: number, rot: number, tipped = 0) => local(p, x, y, rot, () => {
  p.stroke([[34, -18], [58, -10], [52, 14], [32, 18]], 10, INK); p.stroke([[34, -18], [58, -10], [52, 14], [32, 18]], 5, "#ff8a5a");
  p.poly(rrect(-34, -44, 34, 40, 8), "#ff8a5a", 5); letter(p, "BRAIN", 0, -12, 17, WHITE, 0, 0, 56); letter(p, "FUEL", 0, 10, 17, WHITE, 0, 0, 56);
  p.ell(0, -42, 30, 8, "#6a3a22", 3.5);
  if (tipped) for (let i = 0; i < 3; i++) p.ell(-20 + 22 * i, 56 + 10 * i * tipped, 5, 8, "#6a3a22", 2.5);
});
const shoes = (p: Pen, y: number, w: number) => {
  for (const sd of [-1, 1]) { p.poly(rrect(300 + sd * 42 - w * 0.6, y - 12, 300 + sd * 42 + w * 0.6, y + 18, 14), SHOE, 5); p.poly(rrect(300 + sd * 42 - w * 0.6, y + 8, 300 + sd * 42 + w * 0.6, y + 20, 6), WHITE, 3.5); }
};
const goggles = (p: Pen, a: number) => {
  p.stroke(thru([-1.0 * a, -0.55 * a], [0, -0.78 * a], [1.0 * a, -0.55 * a], 10), 13, INK); p.stroke(thru([-1.0 * a, -0.55 * a], [0, -0.78 * a], [1.0 * a, -0.55 * a], 10), 7, "#2a7a9a");
  for (const sd of [-1, 1]) { p.ell(sd * 0.36 * a, -0.82 * a, 0.3 * a, 0.27 * a, "#8ae0ff", 5.5); p.ell(sd * 0.36 * a - 0.07 * a, -0.9 * a, 0.09 * a, 0.06 * a, rgba(WHITE, 0.9), 0, 0, 360, -30); }
  p.poly(rrect(-0.1 * a, -0.86 * a, 0.1 * a, -0.74 * a, 4), "#2a7a9a", 4);
};

export const drawSci = (p: Pen, s: SciS) => {
  const olS = p.ol; p.ol = 5;
  const d = DIM[s.who], pose = s.pose, ph = s.ph, lt = s.light, j = ph ? 1 : -1, a = d.a;
  const lean = pose === "lean" ? 0.1 * s.k : pose === "gasp" ? -0.06 : 0;
  const hop = pose === "gasp" ? (ph ? -16 : -4) : pose === "nod" ? (ph ? -6 : 0) : 0;
  const tall = s.who === 0;
  p.g.save(); p.g.translate(0, hop); // the whole body hops (gasp)
  // legs + shoes
  if (tall) { limb(p, [[262, 800], [260, 880], [262, 950]], "#4a4468", 44, 5); limb(p, [[338, 800], [340, 880], [338, 950]], "#4a4468", 44, 5); shoes(p, 962, 56); }
  else { limb(p, [[250, 880], [250, 925], [252, 952]], "#4a4468", 56, 5); limb(p, [[350, 880], [350, 925], [348, 952]], "#4a4468", 56, 5); shoes(p, 962, 64); }
  // the lab coat (long: to the knees) + lapels + a tie
  local(p, d.chest[0], tall ? 560 : 730, lean, () => {
    const pts = tall ? blobPts(0, 0, { a: 100, b: 280, nTop: 2.6, nBot: 3.4, egg: -0.05, asym: 0, rot: 0, noise: 0.008, seed: 5 }, 60) : blobPts(0, 0, { a: 160, b: 190, nTop: 2.0, nBot: 2.2, egg: 0.1, asym: 0, rot: 0, noise: 0.01, seed: 8 }, 60);
    p.shadedFill(pts, COAT, COAT_DK, lt, tall ? 100 : 160, 0.4);
    p.clip(pts, () => {
      const top = tall ? -280 : -190;
      p.poly([[-26, top], [26, top], [0, top + (tall ? 150 : 110)]], tall ? "#7ab0e8" : "#ffd870", 0);
      p.poly([[-26, top + 6], [0, top + (tall ? 150 : 110)], [-62, top + 80]], "#e8ecf8", 3); p.poly([[26, top + 6], [0, top + (tall ? 150 : 110)], [62, top + 80]], "#e8ecf8", 3);
      p.stroke([[0, top + (tall ? 150 : 110)], [0, tall ? 280 : 190]], 4, INK);
      p.poly(rrect(tall ? 40 : 70, tall ? 20 : 20, tall ? 84 : 128, tall ? 70 : 76, 5), COAT_DK, 3.5); // a pocket
      if (tall) p.stroke([[-80, 70], [-60, 130]], 5, rgba(INK, 0.3));
      else { p.stroke([[-60, 70], [-60, 150]], 5, rgba(INK, 0.28)); p.dot(0, 20, 7, "#c9d0e8"); p.dot(0, 70, 7, "#c9d0e8"); p.dot(0, 120, 7, "#c9d0e8"); }
    });
    p.inkRing(pts, 5, thickAngle(lt), 0.4);
  });
  p.poly(rrect(d.H[0] - 0.24 * a, d.H[1] + 0.5 * a, d.H[0] + 0.24 * a, d.shoulders[0][1] + 6, 10), d.skin, 4.5);
  // ---- arms + props by pose ----
  const [SRp, SLp] = d.shoulders, c = d.chest, wp: P2 = [c[0] - 56, c[1]], lp: P2 = [c[0] + 100, c[1] + 70];
  const sw = (x: number, y: number, press = 0) => stopwatch(p, x, y, tall ? 30 : 34, press);
  if (tall) { // the clipboard under his left arm (screen right) in every pose but gasp / scribble
    if (pose !== "gasp" && pose !== "scribble") { armS(p, d, SLp, lp, 1, "grip", true, 0, 0.3); clipboard(p, lp[0] + 14, lp[1] - 14, 0.2, 0.9); }
  } else if (pose !== "gasp") { armS(p, d, SLp, [c[0] + 94, c[1] + 40], 1, "grip", true, 0, 0.34); mug(p, c[0] + 104, c[1] + 6, 0.1 * (pose === "scribble" ? j : 0), pose === "scribble" ? 1 : 0); }
  switch (pose) {
    case "watch": case "lean": armS(p, d, SRp, wp, -1, "grip", false, 0, 0.3); sw(wp[0] - 6, wp[1] - 24); break;
    case "click": { const up: P2 = [c[0] - 40, c[1] - 90]; armS(p, d, SRp, up, -1, "grip", false, 0, 0.3); sw(up[0] - 2, up[1] - 28, s.k); break; }
    case "nod": { const up: P2 = [c[0] - 90, c[1] - 120]; armS(p, d, SRp, up, -1, "fist", false, 0, 0.34); break; }
    case "look": armS(p, d, SRp, [c[0] - 70, c[1] + 40], -1, "grip", false, 0, 0.3); sw(c[0] - 76, c[1] + 12); break;
    case "gasp": { // both hands on the cheeks
      armS(p, d, SRp, [d.H[0] - 1.25 * a, d.H[1] + 0.35 * a], -1, "splay", false, 0.9, 0.3); armS(p, d, SLp, [d.H[0] + 1.25 * a, d.H[1] + 0.35 * a], 1, "splay", true, -0.9, 0.3); break;
    }
    case "scribble": { // the clipboard up on his left (screen right), the pencil flying
      const tp: P2 = [c[0] + 40, c[1] - 30];
      if (tall) { armS(p, d, SLp, [c[0] + 60, c[1] + 10], 1, "grip", true, 0, 0.3); clipboard(p, c[0] + 56, c[1] - 30, -0.1, 0.95); }
      armS(p, d, SRp, [tp[0] + 14 * j - 10, tp[1] + 20 + 12 * j], -1, "grip", false, 0, 0.3); pencil(p, tp[0] + 14 * j - 4, tp[1] + 6 + 10 * j, 0.5);
      break;
    }
  }
  p.g.restore();
  // ---- the HEAD ----
  const H: P2 = [d.H[0], d.H[1] + hop];
  const tilt = pose === "nod" ? (ph ? 0.12 : -0.04) : pose === "look" ? -0.1 : pose === "lean" ? 0.1 * s.k : pose === "gasp" ? (ph ? 0.07 : -0.07) : pose === "scribble" ? (ph ? 0.06 : -0.06) : 0;
  local(p, H[0], H[1], tilt, () => {
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.08 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.23 * a, d.skin, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55)); });
    if (!tall) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.poly([[sd * 0.88 * a, (-0.45 + 0.28 * i) * a], [sd * (1.38 - 0.06 * i) * a, (-0.62 + 0.3 * i) * a], [sd * 0.9 * a, (-0.2 + 0.28 * i) * a]], "#f4f4fa", 3.5); // white side tufts
    const hp = blobPts(0, 0, headBlob(tall ? 52 : 63, a, 0));
    p.shadedFill(hp, d.skin, mul(d.skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    const e: FaceS["e"] = pose === "gasp" ? "gasp" : pose === "nod" ? "happy" : pose === "look" ? "lookup" : pose === "lean" ? "curious" : pose === "scribble" ? "worry" : pose === "click" ? "intent" : "intent";
    face(p, { e, look: pose === "click" ? [-0.2, 0.7] : pose === "watch" && s.who === 0 ? [-0.6, 0.6] : [0, 0], shake: ph }, a, d.skin, s.lid, { nose: tall ? "#e8806a" : "#ff8a7a", browCol: tall ? INK : "#f4f4fa", browW: tall ? 1 : 1.6 });
    if (tall) { // sandy swoop hair + a pencil behind the ear
      const hair: P2[] = [...thru([-1.02 * a, -0.05 * a], [-0.9 * a, -0.95 * a], [0.1 * a, -1.1 * a], 10), ...thru([0.1 * a, -1.1 * a], [0.9 * a, -1.02 * a], [1.04 * a, -0.2 * a], 10).slice(1), [0.7 * a, -0.5 * a], [0.2 * a, -0.74 * a], [-0.4 * a, -0.56 * a], [-0.9 * a, -0.3 * a]];
      p.gradFill(hair, "#d8b06a", "#a8804a", lt, 0.3); p.poly(hair, null, 5);
      p.poly([[0.1 * a, -1.08 * a], [0.5 * a, -1.5 * a], [0.62 * a, -1.04 * a]], "#d8b06a", 4.5);
    } else { p.poly([[-0.5 * a, -0.95 * a], [0, -1.04 * a], [0.5 * a, -0.95 * a], [0, -0.9 * a]], rgba("#ffffff", 0), 0); }
    goggles(p, a);
    if (!tall) p.poly([[-0.5 * a, 0.36 * a], [-0.05 * a, 0.3 * a], [0, 0.4 * a], [0.05 * a, 0.3 * a], [0.5 * a, 0.36 * a], [0.22 * a, 0.5 * a], [-0.22 * a, 0.5 * a]], "#f4f4fa", 3.5); // a big white mustache
  });
  p.ol = olS;
};
