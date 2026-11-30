// OWNER: cast. THE BALLERINA (shot 4) and THE DANCER'S OPERATOR (shot 5) for "The Room Keeps Spinning". Design units 600 x 1000,
// soles y 975. Both are GENERIC (no real dancer, no company, no brand).
//   THE DANCER: a pastel bean, a ballet bun with a little flower, a lilac bodice, a pink tutu, pink tights, satin POINTE shoes with
//     ribbons. Two cards (body + head) so the head can SPOT: during a pirouette the BODY turns through its views (or, when it is
//     whirling too fast to read, a symmetric smeared drawing: never a strobe) while the HEAD holds on us and whips round last
//     (headWhip = a stretched, ghosted head for ~1-2 frames per turn). Poses: idle (poised, 1st position) | pointe (rises, 5th
//     position arms) | twirl (passe leg, 1st arms) | finish (the perfect pose, deadpan) | flick (swats the lonely birdie) |
//     look (glances up at the scan) | shrug.
//   THE DANCER'S OPERATOR (one card, body + head): a bun, a cosy cardigan, a headset round her neck and big fluffy EARMUFFS, seated
//     in the swivel chair with her slippers UP on the desk, sipping TEA; taps an earmuff (smug); then spins in her chair (views).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, thru, limb, local, FaceS, face, puffPts, SH_SKIN, rrect, zig, mixP } from "./cast_kit";
import { HandK, drawHand, HAND_WRIST } from "./cast_kit";
import { muffs } from "./cast_chair";

const arm3 = (p: Pen, skin: string, sl: string, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.3, w = 32, slW = 44) => {
  limb(p, [sh, el, wr], skin, w, 5);
  if (sl) limb(p, [sh, mixP(sh, el, 0.5)], sl, slW, 5);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};
const DSKIN = "#ffdcc6", DHAIR = "#3a2a3e", TUTU = "#ffb6d8", TUTU_DK = "#e88ab8", BODICE = "#b79bf0", TIGHT = "#ffc6d6", SATIN = "#ffd0dc";

// ---------------- a generic head in 8 views (bun, optional glasses + earmuffs) ----------------
export type HeadO = { skin: string; hair: string; face: FaceS; lid: number; light: number; muffs: boolean; glasses: boolean; flower: boolean; ph: number; stretch: number; ghost: number };
const vk = (v: number) => (v === 0 ? "f" : v === 1 || v === 7 ? "q" : v === 2 || v === 6 ? "s" : v === 4 ? "b" : "bq");
const dirOf = (v: number) => (v >= 1 && v <= 3 ? 1 : v >= 5 ? -1 : 0);
const bun = (p: Pen, a: number, hair: string, x: number, y: number) => { p.dot(x, y, 0.36 * a, INK); p.dot(x, y, 0.3 * a, hair); p.arc(x, y, 0.2 * a, 0.2 * a, 200, 330, 4, rgba(INK, 0.35)); p.ell(x - 0.08 * a, y - 0.1 * a, 0.1 * a, 0.06 * a, rgba("#ffffff", 0.25), 0); };
const glassesF = (p: Pen, a: number, dx = 0) => { const gy = -0.06 * a; for (const e of [-1, 1]) p.ell(dx + e * 0.38 * a, gy, 0.26 * a, 0.22 * a, null, 5); p.stroke([[dx - 0.12 * a, gy], [dx + 0.12 * a, gy]], 5); };
export const headG = (p: Pen, a: number, v: number, o: HeadO) => {
  const k = vk(v), d = dirOf(v), lt = o.light, skin = o.skin;
  const g = p.g;
  const ear = (x: number) => local(p, x, 0.08 * a, 0, () => p.ell(0, 0, 0.17 * a, 0.23 * a, skin, 4.5));
  const flower = (x: number, y: number) => { for (let i = 0; i < 5; i++) { const an = (i / 5) * Math.PI * 2; p.ell(x + Math.cos(an) * 0.12 * a, y + Math.sin(an) * 0.12 * a, 0.09 * a, 0.09 * a, "#ff7ab0", 3); } p.dot(x, y, 0.07 * a, "#ffe36a"); };
  const hairCap = (cx: number, big: number) => {
    const pts = puffPts(cx, -0.1 * a, 1.0 * a * big, 1.0 * a * big, 10, 9, 1.03);
    p.gradFill(pts, o.hair, mul(o.hair, [0.7, 0.66, 0.8]), lt, 0.3); p.poly(pts, null, 5);
  };
  g.save();
  if (o.stretch !== 1) g.scale(o.stretch, 1);
  if (k === "f" || k === "q") {
    ear(-0.98 * a); ear(0.98 * a);
    const hp = blobPts(0, 0, headBlob(71, a, 0)); p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, o.face, a, skin, o.lid, { shift: k === "q" ? d * 0.62 : 0, nose: "#ff8a8a" });
    if (o.glasses) glassesF(p, a, k === "q" ? d * 0.28 * a : 0);
    // hair: a smooth parting cap, the bun on top
    const cap: P2[] = [...thru([-1.0 * a, 0.02 * a], [-0.8 * a, -0.92 * a], [0, -1.04 * a], 10), ...thru([0, -1.04 * a], [0.8 * a, -0.92 * a], [1.0 * a, 0.02 * a], 10).slice(1), ...thru([1.0 * a, 0.02 * a], [0.7 * a, -0.5 * a], [0.0 * a, -0.62 * a], 8).slice(1), ...thru([0, -0.62 * a], [-0.7 * a, -0.5 * a], [-1.0 * a, 0.02 * a], 8).slice(1)];
    p.gradFill(cap, o.hair, mul(o.hair, [0.7, 0.66, 0.8]), lt, 0.3); p.poly(cap, null, 5);
    p.stroke(thru([0, -1.02 * a], [0.02 * a, -0.82 * a], [0, -0.62 * a], 4), 3.5, rgba("#ffffff", 0.25));
    if (!o.muffs) bun(p, a, o.hair, 0, -1.28 * a); else bun(p, a, o.hair, 0, -1.34 * a);
    if (o.flower) flower(0.3 * a, -1.22 * a);
    if (o.muffs) muffs(p, a, v);
  } else if (k === "s") {
    ear(-d * 0.08 * a);
    const hp = blobPts(0, 0, headBlob(71, a, 0)).map(([x, y]) => [x * 0.92, y] as P2); p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    p.ell(d * 0.96 * a, 0.17 * a, 0.15 * a, 0.12 * a, "#ff8a8a", 4.5);
    p.ell(d * 0.52 * a, -0.06 * a, 0.16 * a, 0.19 * a, "#ffffff", 3.5); p.dot(d * 0.6 * a, -0.04 * a, 0.07 * a, INK);
    p.stroke([[d * 0.34 * a, -0.34 * a], [d * 0.72 * a, -0.38 * a]], 6, INK);
    p.stroke(thru([d * 0.5 * a, 0.5 * a], [d * 0.68 * a, 0.5 * a], [d * 0.82 * a, 0.44 * a], 6), 5);
    if (o.glasses) { p.ell(d * 0.52 * a, -0.06 * a, 0.26 * a, 0.22 * a, null, 5); p.stroke([[d * 0.26 * a, -0.06 * a], [-d * 0.2 * a, -0.04 * a]], 4); }
    hairCap(-d * 0.24 * a, 0.86); bun(p, a, o.hair, -d * 0.5 * a, -1.05 * a);
    if (o.flower) flower(-d * 0.36 * a, -1.12 * a);
    if (o.muffs) muffs(p, a, v);
  } else {
    ear(d * -0.9 * a);
    const hp = blobPts(0, 0, headBlob(71, a, 0)); p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    hairCap(k === "bq" ? d * 0.12 * a : 0, 1.0);
    bun(p, a, o.hair, k === "bq" ? d * 0.1 * a : 0, -0.7 * a);
    if (o.flower) flower(0.28 * a, -0.62 * a);
    if (o.muffs) muffs(p, a, v);
  }
  g.restore();
};
/** head with an optional whip smear (stretched + two soft ghosts) */
const headSmear = (p: Pen, a: number, v: number, o: HeadO) => {
  const g = p.g;
  if (o.ghost > 0.02) for (const sx of [-1, 1]) { g.save(); g.globalAlpha = 0.28 * o.ghost; g.translate(sx * 0.42 * a, 0); headG(p, a, v, { ...o, ghost: 0 }); g.restore(); }
  headG(p, a, v, o);
};

// ---------------- THE DANCER ----------------
export type DancerPose = "idle" | "pointe" | "twirl" | "finish" | "flick" | "look" | "shrug";
export type DancerS = { pose: DancerPose; /** 0..1 on pointe */ rise: number; /** body view 0..7 */ v: number; /** whirl 0 slow .. 1 blur */ blur: number; ghostV: number; light: number; ph: number };
export const DANCER_HEAD: P2 = [300, 175];
const DA = 100;
const tutu = (p: Pen, y: number, flare: number, lt: number) => {
  const w = 190 * flare;
  // layered petals: back disc, middle, front rim with scalloped edge
  p.ell(300, y + 10, w, 36, mul(TUTU, [0.95, 0.9, 1.0]), 5);
  p.ell(300, y, w * 0.95, 34, TUTU, 5);
  const sc: P2[] = []; for (let i = 0; i <= 16; i++) { const x = 300 - w + (i / 16) * 2 * w; sc.push([x, y + 8 + 26 * Math.sin((i / 16) * Math.PI) + (i % 2 ? 6 : 0)]); }
  p.stroke(sc, 4, rgba(INK, 0.55)); p.ell(300, y - 8, w * 0.7, 20, rgba("#ffffff", 0.22), 0);
  void lt; void TUTU_DK;
};
const dancerBody = (p: Pen, s: DancerS, v: number, alpha = 1) => {
  const g = p.g, lt = s.light, up = s.pose === "idle" ? 0 : 46 * s.rise, k = vk(v), P = s.pose;
  // (qa) twirling, the far half of the turn is drawn MIRRORED (the passe knee swings to the other side) so the turn reads
  const sx = (k === "f" ? 1 : k === "b" ? 0.97 : k === "s" ? 0.66 : 0.84) * (P === "twirl" && v >= 4 ? -1 : 1);
  const flare = P === "twirl" ? 1.12 + 0.35 * s.blur : 1.0;
  g.save(); g.globalAlpha *= alpha; g.translate(300, 975); g.scale(sx, 1); g.translate(-300, -975 - up);
  const hipY = 640;
  // legs (standing leg + the working leg tucked in passe during a twirl)
  const toe = s.rise > 0.5;
  const standX = 300 - (P === "twirl" ? 14 : 0), lx = P === "twirl" ? 300 - 14 : 300 - 36, rx = 300 + 36;
  if (P === "twirl") {
    limb(p, [[standX, hipY], [standX, 800], [standX, 960 - 6]], TIGHT, 50, 5);
    limb(p, [[322, hipY + 10], [385, 760], [standX + 18, 806]], TIGHT, 46, 5); // passe: the foot at the knee
    p.poly([[standX + 4, 806], [standX + 30, 790], [standX + 38, 822], [standX + 10, 830]], SATIN, 4);
  } else {
    for (const x of [lx, rx]) limb(p, [[x, hipY], [x + (x < 300 ? -2 : 2), 800], [x, 958 - (toe ? 6 : 0)]], TIGHT, 48, 5);
  }
  // pointe shoes + ribbons
  const shoe = (x: number, y: number, rot = 0) => local(p, x, y, rot, () => {
    if (toe) { p.poly([[-20, -34], [20, -34], [18, 26], [0, 44], [-18, 26]], SATIN, 5); p.poly([[-14, 22], [14, 22], [0, 44]], mul(SATIN, [0.9, 0.85, 0.9]), 3); }
    else { p.poly([[-24, -30], [24, -30], [30, 10], [0, 18], [-30, 10]], SATIN, 5); p.ell(0, 14, 32, 10, mul(SATIN, [0.9, 0.85, 0.9]), 4); }
    p.stroke([[-18, -30], [18, -12]], 4, "#ff7ab0"); p.stroke([[18, -30], [-18, -12]], 4, "#ff7ab0");
  });
  if (P === "twirl") shoe(standX, 962 - (toe ? 4 : 0)); else { shoe(lx, 960 - (toe ? 4 : 0)); shoe(rx, 960 - (toe ? 4 : 0)); }
  // bodice
  const tp = blobPts(300, 520, { a: 94, b: 130, nTop: 2.2, nBot: 2.4, egg: 0.06, asym: 0, rot: 0, noise: 0.008, seed: 81 }, 48);
  p.shadedFill(tp, BODICE, mul(BODICE, [0.78, 0.74, 0.92]), lt, 94, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
  for (let i = 0; i < 3; i++) p.dot(300 + (i - 1) * 24, 470 + i * 6, 5, rgba("#ffffff", 0.85));
  p.poly([[240, 430], [300, 456], [360, 430], [344, 410], [300, 430], [256, 410]], "#ffe9fa", 4);
  tutu(p, 640, flare, lt);
  // neck
  p.poly(rrect(282, 322, 318, 405, 12), DSKIN, 4.5);
  // arms
  const SR: P2 = [212, 440], SL: P2 = [388, 440];
  const rnd1 = (sh: P2, sd: number) => { const el: P2 = [sh[0] + sd * 56, sh[1] + 110], wr: P2 = [300 + sd * 36, 560]; arm3(p, DSKIN, "", sh, el, wr, "open", sd > 0, sd * 0.6, 0.26); };
  const fifth = (sh: P2, sd: number) => { const el: P2 = [sh[0] + sd * 56, sh[1] - 70], wr: P2 = [300 + sd * 30, 150]; arm3(p, DSKIN, "", sh, el, wr, "open", sd > 0, -sd * 1.3, 0.26); };
  const second = (sh: P2, sd: number) => { const el: P2 = [sh[0] + sd * 100, sh[1] + 20], wr: P2 = [sh[0] + sd * 200, sh[1] + 70]; arm3(p, DSKIN, "", sh, el, wr, "open", sd > 0, sd * 1.2, 0.26); };
  if (P === "pointe" || P === "finish" || P === "flick" || P === "look" || P === "shrug") { // 5th (a round halo overhead) except the flick / shrug
    if (P === "flick") { fifth(SR, -1); arm3(p, DSKIN, "", SL, [470, 380], [500, 270 + (s.ph ? -14 : 8)], "splay", true, 0.3, 0.26); }
    else if (P === "shrug") { arm3(p, DSKIN, "", SR, [150, 470], [110, 400], "open", false, -0.4, 0.26); arm3(p, DSKIN, "", SL, [450, 470], [490, 400], "open", true, 0.4, 0.26); }
    else { fifth(SR, -1); fifth(SL, 1); }
  } else if (P === "twirl") { rnd1(SR, -1); rnd1(SL, 1); }
  else { second(SR, -1); second(SL, 1); }
  g.restore();
};
/** a speed smear for the whirl: hem arcs + translucent ghost discs at the skirt (drawn on the BODY card) */
const whirlSmear = (p: Pen, s: DancerS) => {
  if (s.blur < 0.12) return;
  const g = p.g, up = 46 * s.rise;
  g.save(); g.translate(0, -up);
  for (let i = 0; i < 3; i++) { const w = 215 + 22 * i; p.arc(300, 652 + i * 6, w, 40 + 6 * i, i % 2 ? 190 : 20, i % 2 ? 330 : 160, 6, rgba("#ffffff", 0.7 * s.blur)); }
  g.restore();
};
export const drawDancerBody = (p: Pen, s: DancerS) => {
  const olS = p.ol; p.ol = 5;
  if (s.ghostV >= 0) dancerBody(p, s, s.ghostV, 0.35);
  dancerBody(p, s, s.v);
  whirlSmear(p, s);
  p.ol = olS;
};
export type DancerHeadS = { face: FaceS; lid: number; light: number; ph: number; /** body view for the head on the back half (head fixed front when spotting) */ v: number; whip: number; rise: number; tilt: number; ghostHead: boolean };
/** the head card: a head view (front while spotting, a smeared whip each turn) at DANCER_HEAD (+ the pointe lift) */
export const drawDancerHead = (p: Pen, s: DancerHeadS, H: P2 = DANCER_HEAD) => {
  const olS = p.ol; p.ol = 5; const lift = 46 * s.rise;
  const o: HeadO = { skin: DSKIN, hair: DHAIR, face: s.face, lid: s.lid, light: s.light, muffs: false, glasses: false, flower: true, ph: s.ph, stretch: s.whip > 0 ? 1.12 : 1, ghost: s.whip };
  local(p, H[0], H[1] - lift, s.tilt, () => headSmear(p, DA, s.whip > 0 ? 6 : s.v, o));
  p.ol = olS;
};

// ---------------- THE DANCER'S OPERATOR ----------------
export type DopPose = "sip" | "tap" | "chill" | "spin";
export type DopS = { pose: DopPose; v: number; gv: number; ghost: number; light: number; lid: number; ph: number; sip: number; face: FaceS };
/** head centre (design) of the seated operator: seat +0.7 m (see cast.ts) */
export const DOP_HEAD: P2 = [300, 280];
const CARDI = "#e8a86a", CARDI_DK = "#b8743a", SLIPPER = "#ff8fb8", TEA = "#8a5a3a";
const cup = (p: Pen, x: number, y: number, rot = 0) => local(p, x, y, rot, () => {
  p.poly([[-30, -26], [30, -26], [26, 20], [-26, 20]], "#ffffff", 5); p.ell(0, -26, 30, 9, TEA, 4);
  p.arc(36, -4, 15, 15, -90, 90, 7, INK); p.arc(36, -4, 15, 15, -90, 90, 3, "#ffffff");
  p.stroke([[-30, -4], [-8, -2], [-30, 8]], 2.5, "#ff7ab0");
});
const dopBody = (p: Pen, s: DopS, v: number, alpha: number) => {
  const g = p.g, lt = s.light, k = vk(v), sx = k === "f" ? 1 : k === "b" ? 0.97 : k === "s" ? 0.62 : 0.82, P = s.pose, j = s.ph ? 5 : -5;
  g.save(); g.globalAlpha *= alpha; g.translate(300, 0); g.scale(sx, 1); g.translate(-300, 0);
  const spin = P === "spin";
  // the lazy slouch: leaning back, knees up under the desk edge, slippers UP (soles facing us), crossed at the ankles
  if (!spin) {
    // (qa) legs DOWN, ankles crossed, cosy socks (the slippers are kicked off on the rug): the soles-up pose read as two pink
    // circles on her chest
    for (const sd of [1, -1]) { limb(p, [[300 + sd * 64, 700], [300 + sd * 84, 772], [300 - sd * 24, 884]], "#9a8ad8", 56, 5); local(p, 300 - sd * 30, 906, -sd * 0.25, () => { p.ell(0, 0, 44, 24, "#fff0dc", 5); p.stroke([[-30, -8], [30, -8]], 6, "#c898ec"); }); }
  } else for (const sd of [-1, 1]) { limb(p, [[300 + sd * 64, 700], [300 + sd * 84, 770], [300 + sd * 80, 880]], "#9a8ad8", 56, 5); p.ell(300 + sd * 90, 905, 46, 24, SLIPPER, 5); }
  // seat
  p.ell(300, 690, 112, 40, "#9a8ad8", 5);
  // torso: the cosy cardigan (open, a cream top inside), headset round the neck
  const tp = blobPts(300, 560, { a: 108, b: 124, nTop: 2.2, nBot: 2.6, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 93 }, 50);
  p.shadedFill(tp, CARDI, CARDI_DK, lt, 108, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
  if (k === "f" || k === "q") { p.poly([[262, 440], [338, 440], [326, 640], [274, 640]], "#fff0dc", 4); for (let i = 0; i < 3; i++) p.dot(300, 500 + i * 46, 6, "#7a4a2a"); }
  p.poly(rrect(276, 392, 324, 450, 12), DSKIN, 4.5);
  const hs = thru([232, 440], [300, 486], [368, 440], 10); p.stroke(hs, 18, INK); p.stroke(hs, 10, "#3a3a46");
  for (const sd of [-1, 1]) p.ell(300 + sd * 74, 452, 16, 22, "#e8402a", 4);
  // the slippers UP (soles facing us), crossed at the ankles, in front of her belly
  if (false) for (const sd of [-1, 1]) { local(p, 300 + sd * 30, 560 + sd * 6, sd * 0.3, () => { p.ell(0, 0, 46, 54, SLIPPER, 5); p.ell(0, 10, 30, 32, mul(SLIPPER, [1.12, 1.0, 1.05]), 3); p.stroke([[-16, -20], [16, -24]], 4, rgba("#ffffff", 0.7)); p.dot(-10, 18, 5, rgba("#ffffff", 0.7)); p.dot(10, 22, 5, rgba("#ffffff", 0.7)); }); }
  // arms
  const SR: P2 = [204, 470], SL: P2 = [396, 470];
  if (spin) { arm3(p, DSKIN, CARDI, SR, [140, 440], [90, 330 + j], "splay", false, -0.4, 0.3, 32, 50); arm3(p, DSKIN, CARDI, SL, [460, 440], [510, 330 - j], "splay", true, 0.4, 0.3, 32, 50); }
  else if (P === "tap") { arm3(p, DSKIN, CARDI, SR, [150, 540], [190, 600], "rest", false, 0.5, 0.3, 32, 50); arm3(p, DSKIN, CARDI, SL, [440, 400], [420, 305], "point", true, -0.2, 0.28, 32, 50); }
  else { // holding the teacup (right hand), the saucer hand in the lap
    arm3(p, DSKIN, CARDI, SR, [150, 560], [230, 610], "cup", false, 0.9, 0.28, 32, 50);
    const hx = 410 - 90 * s.sip, hy = 560 - 230 * s.sip;
    arm3(p, DSKIN, CARDI, SL, [452, 520], [hx, hy + 20], "grip", true, -0.3, 0.28, 32, 50);
    cup(p, hx - 10, hy - 4, -0.3 * s.sip);
    p.poly([[hx - 44, hy + 26], [hx + 40, hy + 26], [hx + 28, hy + 36], [hx - 32, hy + 36]], "#ffffff", 3);
  }
  g.restore();
};
export const drawDop = (p: Pen, s: DopS) => {
  const olS = p.ol; p.ol = 5; const g = p.g;
  const body = (v: number, a: number) => {
    dopBody(p, s, v, a);
    const k = vk(v), sx = k === "f" ? 1 : k === "b" ? 0.97 : k === "s" ? 0.62 : 0.82;
    g.save(); g.globalAlpha *= a;
    local(p, DOP_HEAD[0], DOP_HEAD[1], s.pose === "spin" ? 0 : s.pose === "tap" ? 0.05 : -0.04 + 0.1 * s.sip, () => {
      void sx;
      const o: HeadO = { skin: DSKIN, hair: "#6a4a6a", face: s.face, lid: s.lid, light: s.light, muffs: true, glasses: true, flower: false, ph: s.ph, stretch: 1, ghost: 0 };
      headG(p, 118, v, o);
    });
    g.restore();
  };
  if (s.gv >= 0 && s.ghost > 0.02) body(s.gv, s.ghost);
  body(s.v, 1);
  p.ol = olS; void zig;
};
