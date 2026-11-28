// OWNER: cast. The DOCTOR (a generic cartoon doctor: NO likeness of any real person, no name) + his two HANDS + the
// PRESENTER, for "Bubble Pop" (NEW drawings, 600 x 1000 design space, soles y 975).
//   drawDoc       seated behind his desk (shot 5): white coat, bow tie, round glasses, tidy side parting, stethoscope.
//                 AGES continuously on `age` 0..1 (1938 -> 1998): dark hair -> grey temples + a moustache growing in ->
//                 white receding hair, a big white moustache, wrinkles, BIFOCALS. (cast.ts quantises age to 1/24 steps:
//                 tiny changes per redraw, never a pop.) His forearms reach down to where his hand cards sit.
//   drawHand      the hand cards: the LEFT hand (HAPPY: a little face on the back of the hand, grinning; rest / CRACK
//                 at the lens / pop squash-stretch / fist-bump) and the RIGHT hand (BORED -> SULKING in its glass case:
//                 drooping fingers, a pout; fist-bump through the glass).
//   drawDocStage  old, in a TUX: proud tears, receives the trophy (left hand reaching across), raises it HIGH with his
//                 LEFT hand, then cradles it in his right arm and gives a LEFT-hand thumbs up.
//   drawPresenter a sparkly professor: sequinned purple jacket, a huge gold medal, polka-dot bow tie, wild white hair,
//                 half-moon specs: offers the trophy with both hands, then applauds.
import { Pen, INK, blobPts, headBlob, thickAngle, mul, mix } from "../bridge/toon";
import { P2, WHITE, thru, ellPts, rgba, rrect, limb, glow, local, puffPts, starPts, SH_SKIN, SH_CLOTH, HandK, HAND_WRIST, drawHand, FaceS, face, mixP, tapered } from "./cast_kit";

const SKIN_D = "#f6caa6";
const armTo = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, skin: string, sleeve: string | null, w: number, mirror: boolean, hk = 0.3, extra = 0) => {
  limb(p, [sh, el, wr], skin, w, 5);
  if (sleeve) limb(p, [sh, el, mixP(el, wr, 0.82)], sleeve, w + 18, 5);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};
/** hair colour across the 60 years */
const hairCol = (age: number) => (age < 0.45 ? mix("#3a2416", "#8a8a92", age / 0.45) : mix("#8a8a92", "#f6f6f8", Math.min(1, (age - 0.45) / 0.45)));
/** the doctor's head (local: head centre 0,0, half-width a) */
const docHead = (p: Pen, a: number, age: number, fe: FaceS, lid: number, light: number) => {
  const hc = hairCol(age), skin = mix(SKIN_D, "#f0c0a4", age);
  for (const sd of [-1, 1]) p.ell(sd * 0.98 * a, 0.08 * a, 0.15 * a, 0.21 * a, skin, 4.5);
  const hp = blobPts(0, 0, headBlob(19, a, 0));
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, a, 0.4);
  p.clip(hp, () => { // wrinkles fade in with the years
    if (age > 0.3) { const k = Math.min(1, (age - 0.3) / 0.5); for (let i = 0; i < 3; i++) p.arc(0, -0.5 * a + i * 0.1 * a, 0.36 * a - i * 0.04 * a, 0.06 * a, 200, 340, 3, rgba("#a8705a", 0.55 * k)); for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) p.stroke([[sd * 0.68 * a, -0.04 * a + i * 0.08 * a], [sd * 0.8 * a, -0.08 * a + i * 0.12 * a]], 3, rgba("#a8705a", 0.6 * k)); }
  });
  p.inkRing(hp, 5.5, thickAngle(light), 0.4);
  face(p, fe, a, skin, lid, { nose: mul(skin, [0.95, 0.78, 0.76]), browCol: age > 0.5 ? mul(hc, [0.75, 0.75, 0.78]) : INK, browW: 1 + 0.5 * age, skipMouth: age > 0.55 && fe.e !== "laugh" && fe.e !== "happy" && fe.e !== "beam" && fe.e !== "tears" && fe.e !== "grin" });
  // the moustache grows in from 1960 (age 0.33) and whitens with the hair
  const m = Math.max(0, Math.min(1, (age - 0.3) / 0.35));
  if (m > 0.01) for (const sd of [-1, 1]) {
    const pts = [...thru([0, 0.3 * a], [sd * 0.25 * a * (0.6 + 0.4 * m), 0.24 * a], [sd * (0.18 + 0.32 * m) * a, (0.36 + 0.08 * m) * a], 8), ...thru([sd * (0.18 + 0.32 * m) * a, (0.36 + 0.08 * m) * a], [sd * 0.2 * a, (0.4 + 0.06 * m) * a], [0, (0.38 + 0.02 * m) * a], 8).slice(1)];
    p.poly(pts, hc, 4);
  }
  // round glasses (bifocal line in the 90s)
  for (const sd of [-1, 1]) { p.arc(sd * 0.37 * a, -0.06 * a, 0.25 * a, 0.25 * a, 0, 360, 0.05 * a, "#3a2a1a"); p.arc(sd * 0.37 * a - 0.08 * a, -0.14 * a, 0.12 * a, 0.12 * a, 200, 260, 0.03 * a, rgba(WHITE, 0.85)); if (age > 0.7) p.stroke([[sd * 0.37 * a - 0.22 * a, 0.06 * a], [sd * 0.37 * a + 0.22 * a, 0.06 * a]], 0.022 * a, "#3a2a1a"); }
  p.stroke(thru([-0.13 * a, -0.08 * a], [0, -0.14 * a], [0.13 * a, -0.08 * a], 5), 0.04 * a, "#3a2a1a");
  // HAIR: a tidy side parting (young) -> the top thins and recedes (old), side tufts stay
  const top = Math.max(0, 1 - Math.max(0, (age - 0.5) / 0.4));
  const side = [...thru([-1.0 * a, 0.05 * a], [-1.04 * a, -0.5 * a], [-0.78 * a, -0.78 * a], 8), ...thru([-0.78 * a, -0.78 * a], [-0.72 * a, -0.4 * a], [-0.84 * a, 0.05 * a], 8).slice(1)];
  for (const sd of [-1, 1]) { p.poly(side.map(([x, y]) => [sd * x, y] as P2), hc, 4.5); }
  if (top > 0.02) {
    const yt = -1.02 * a, yb = -0.5 * a - 0.25 * a * (1 - top);
    const cap: P2[] = [...thru([-0.96 * a, -0.3 * a], [-0.82 * a, yt + 0.05 * a], [0.05 * a, yt], 10), ...thru([0.05 * a, yt], [0.86 * a, yt + 0.1 * a], [0.97 * a, -0.3 * a], 10).slice(1),
      ...thru([0.97 * a, -0.3 * a], [0.55 * a, yb - 0.05 * a], [-0.3 * a, yb], 8).slice(1), ...thru([-0.3 * a, yb], [-0.5 * a, yb + 0.02 * a], [-0.96 * a, -0.3 * a], 6).slice(1)];
    const g = p.g; g.save(); g.globalAlpha = Math.min(1, top * 1.5); p.poly(cap, hc, 5); g.restore();
    p.stroke(thru([-0.3 * a, yt + 0.05 * a], [-0.32 * a, (yt + yb) / 2], [-0.3 * a, yb], 6), 4, rgba(INK, 0.5 * top)); // the parting
    p.stroke(thru([0.0 * a, yt + 0.1 * a], [0.4 * a, yt + 0.12 * a], [0.7 * a, -0.62 * a], 6), 0.05 * a, rgba(WHITE, 0.4 * top));
  } else for (let i = 0; i < 3; i++) p.stroke(thru([(-0.2 + i * 0.15) * a, -0.95 * a], [(-0.15 + i * 0.15) * a, -1.12 * a], [(-0.05 + i * 0.15) * a, -1.1 * a], 5), 3, hc); // a few wisps
};

// ======================================================================================================================
// THE DOCTOR at his desk (DOC_SC; head centre design (300, 216), desk top ~ y 486)
// ======================================================================================================================
export type DocS = { age: number; face: FaceS; lid: number; light: number; lx: number; rx: number; look?: number };
export const DOC_HEAD: P2 = [300, 216];
export const drawDoc = (p: Pen, s: DocS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, a = 108, skin = mix(SKIN_D, "#f0c0a4", s.age), COAT = "#fafaf6", COAT_DK = "#c8d0e0";
  // the white coat (lapels, pockets, a pen) over a pale blue shirt + the red bow tie
  const bd = blobPts(300, 520, { a: 175, b: 250, nTop: 2.0, nBot: 3.0, egg: 0.05, asym: 0, rot: 0, noise: 0.008, seed: 91 }, 60);
  p.shadedFill(bd, COAT, COAT_DK, lt, 175, 0.4);
  p.clip(bd, () => {
    p.poly([[262, 300], [338, 300], [318, 520], [282, 520]], "#cfe2ff", 4);
    for (const sd of [-1, 1]) p.poly([[300 + sd * 40, 300], [300 + sd * 100, 330], [300 + sd * 50, 480], [300 + sd * 12, 390]], COAT, 4);
    p.poly(rrect(380, 400, 440, 470, 6), COAT, 3.5); p.stroke([[400, 380], [400, 420]], 8, "#2a5ad8");
    // stethoscope round the neck
    p.stroke(thru([240, 300], [220, 420], [262, 470], 10), 8, "#3a3a4a"); p.stroke(thru([360, 300], [380, 420], [338, 470], 10), 8, "#3a3a4a");
    p.ell(300, 482, 22, 22, "#c8ccd8", 4);
  });
  p.inkRing(bd, 5.5, thickAngle(lt), 0.4);
  p.poly(rrect(300 - 26, DOC_HEAD[1] + 70, 300 + 26, 300, 10), skin, 0);
  for (const sd of [-1, 1]) p.poly([[300, 302], [300 + sd * 40, 284], [300 + sd * 44, 322], [300, 306]], "#d82a3a", 3.5);
  p.ell(300, 304, 11, 10, "#b81a2a", 3);
  // the forearms reaching down to the hand cards (the desk hides their ends): lx / rx = the hands' design x
  armTo(p, [140, 360], [60 + 40 * Math.max(0, (s.rx - 60) / 200), 470], [s.rx, 520], "rest", skin, COAT, 50, false, 0.001);
  armTo(p, [460, 360], [540 - 60 * Math.max(0, (540 - s.lx) / 300), 470], [s.lx, 520], "rest", skin, COAT, 50, true, 0.001);
  local(p, DOC_HEAD[0], DOC_HEAD[1], 0.04 * (s.look ?? 0), () => docHead(p, a, s.age, s.face, s.lid, lt));
  p.ol = olS;
};

// ======================================================================================================================
// THE HAND CARDS (soles y 975 = the desk / case floor; back of the hand toward the lens, a face on it)
// ======================================================================================================================
export type HandS = { side: "L" | "R"; pose: "rest" | "crack" | "pop" | "bump" | "sulk" | "bored"; sq: number; face: FaceS; lid: number; light: number; dx: number };
export const drawHandCard = (p: Pen, s: HandS) => {
  const olS = p.ol; p.ol = 5;
  const sk = SKIN_D, lt = s.light, L = s.side === "L";
  const g = p.g; g.save(); g.translate(300 + s.dx, 975); g.scale(1 + 0.35 * s.sq, 1 - 0.3 * s.sq); g.translate(-300, -975);
  // the white coat cuff + wrist coming in from the back edge (toward the doctor)
  const cx = 300, mir = L ? 1 : -1;
  if (s.pose === "bump") {
    // a FIST punched sideways toward the glass (L punches screen-left, R punches screen-right)
    const dir = L ? -1 : 1, fc: P2 = [cx + dir * 30, 760];
    limb(p, [[cx - dir * 200, 900], [fc[0] - dir * 80, 790]], sk, 110, 5);
    // (qa2) the LEFT fist's forearm runs on as a white coat SLEEVE to the card edge (toward the doctor's own sleeve): the
    // old cuff box was cut square by the card edge and read as a floating white block on the desk
    if (L) limb(p, [[cx - dir * 205, 880], [cx - dir * 310, 930]], "#fafaf6", 140, 5);
    else p.poly(rrect(cx - dir * 260 - 70, 860, cx - dir * 260 + 70, 960, 20), "#fafaf6", 5);
    const fist = rrect(fc[0] - 120, fc[1] - 110, fc[0] + 120, fc[1] + 110, 70); p.shadedFill(fist, sk, mul(sk, SH_SKIN), lt, 120, 0.35); p.poly(fist, null, 5.5);
    for (let i = 0; i < 4; i++) { const y = fc[1] - 80 + i * 52; p.ell(fc[0] + dir * 112, y, 30, 24, sk, 4); }
    local(p, fc[0] - dir * 20, fc[1] - 10, 0, () => face(p, s.face, 70, sk, s.lid, { noNose: true }));
  } else {
    // the back of the hand: a palm-pad blob with 4 fingers + thumb; droop = sulk (fingers hang limp over the floor)
    const droop = s.pose === "sulk" || s.pose === "bored" ? 1 : 0, crack = s.pose === "crack" ? 1 : 0;
    p.poly(rrect(cx - 90, 860, cx + 90, 980, 30), "#fafaf6", 5); // the cuff
    p.stroke([[cx - 80, 900], [cx + 80, 900]], 4, rgba("#8a9ab8", 0.6));
    const pc: P2 = [cx, crack ? 640 : 720 + 30 * droop];
    const fingers: [number, number][] = [[-105, 0.25], [-36, 0.08], [36, -0.08], [105, -0.25]];
    fingers.forEach(([fx, fa], i) => {
      const base: P2 = [pc[0] + fx, pc[1] - 120], ln2 = [170, 200, 190, 150][i];
      let tip: P2 = [base[0] - Math.sin(fa) * ln2, base[1] - Math.cos(fa) * ln2];
      if (droop) tip = [base[0] + (fx > 0 ? 1 : -1) * 40 + mir * 20, base[1] + 30 + 25 * i % 2];
      if (crack) tip = [base[0] - Math.sin(fa) * 60, base[1] - 60];
      const pts = thru(base, mixP(base, tip, 0.5).map((v, k) => v + (k === 0 && droop ? -fx * 0.15 : 0)) as P2, tip, 8);
      limb(p, pts, sk, 62, 5);
      p.ell(tip[0], tip[1], 22, 18, "#ffe8ee", 3); // nail
      if (crack) for (const k of [0.4, 0.8]) p.arc(mixP(base, tip, k)[0], mixP(base, tip, k)[1], 18, 8, 200, 340, 3, rgba("#a85a5a", 0.7));
    });
    // thumb off the inner side
    const tb: P2 = [pc[0] - mir * 150, pc[1] - 10], tt: P2 = [pc[0] - mir * (droop ? 210 : 250), pc[1] - (droop ? -40 : 110)];
    limb(p, [tb, tt], sk, 66, 5); p.ell(tt[0], tt[1], 22, 18, "#ffe8ee", 3);
    const pad = ellPts(pc[0], pc[1], 165, 145, 48);
    p.shadedFill(pad, sk, mul(sk, SH_SKIN), lt, 165, 0.35); p.inkRing(pad, 5.5, thickAngle(lt), 0.4);
    // the knuckle bumps along the top edge (the cracking ones)
    for (const [fx] of fingers) { p.arc(pc[0] + fx, pc[1] - 118, 24, 14, 200, 340, 4, rgba("#a85a5a", 0.6)); p.dot(pc[0] + fx - 8, pc[1] - 124, 5, rgba(WHITE, 0.7)); }
    if (crack) for (let i = 0; i < 4; i++) p.poly(starPts(pc[0] - 105 + i * 70, pc[1] - 230, 22, 4, 0.3), "#ffffff", 3);
    local(p, pc[0], pc[1] + 10, 0, () => face(p, s.face, 92, sk, s.lid, { noNose: true }));
  }
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE DOCTOR ON STAGE (old, tux; standing, inner design: soles y 975, head centre (300, 139))
// ======================================================================================================================
export type DocStageS = { face: FaceS; lid: number; light: number; grip: P2 | null; raise: number; thumbs: number; cradle: number; bow: number };
export const DS_HEAD: P2 = [300, 139];
export const drawDocStage = (p: Pen, s: DocStageS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, a = 108, skin = "#f0c0a4", TUX = "#22222e";
  // legs + shoes
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 44, 620], [300 + sd * 50, 940]], TUX, 58, 5); p.ell(300 + sd * 60, 952, 56, 22, "#0e0e14", 5); p.dot(300 + sd * 50, 946, 8, rgba(WHITE, 0.5)); }
  const bd = blobPts(300, 440, { a: 150, b: 210, nTop: 2.0, nBot: 2.8, egg: 0.06, asym: 0, rot: 0, noise: 0.008, seed: 93 }, 60);
  p.shadedFill(bd, TUX, "#0e0e16", lt, 150, 0.4);
  p.clip(bd, () => {
    p.poly([[255, 236], [345, 236], [325, 600], [275, 600]], "#ffffff", 4);
    for (let i = 0; i < 4; i++) p.dot(300, 300 + i * 60, 7, "#2a2a3a");
    for (const sd of [-1, 1]) p.poly([[300 + sd * 48, 236], [300 + sd * 120, 270], [300 + sd * 60, 520], [300 + sd * 30, 420]], "#3a3a4e", 4);
    p.poly(rrect(160, 330, 210, 350, 3), "#ffffff", 0); // pocket square
    p.poly([[160, 330], [175, 312], [190, 330], [205, 314], [210, 330]], "#ffffff", 3);
  });
  p.inkRing(bd, 5.5, thickAngle(lt), 0.4);
  p.poly(rrect(300 - 24, DS_HEAD[1] + 70, 300 + 24, 240, 10), skin, 0);
  for (const sd of [-1, 1]) p.poly([[300, 244], [300 + sd * 44, 224], [300 + sd * 48, 266], [300, 250]], "#14141c", 3.5);
  p.ell(300, 246, 12, 11, "#14141c", 3);
  // RIGHT arm (screen-left): at his side, or cradling the trophy at the chest after the thumbs up
  const shR: P2 = [178, 290], shL: P2 = [422, 290];
  if (s.cradle > 0.5) armTo(p, shR, [150, 470], [236, 512], "grip", skin, TUX, 46, false); // (qa2) cradle at belly height (cast P_CRADLE y 0.72)
  else armTo(p, shR, [150, 420], [160, 560], "rest", skin, TUX, 46, false);
  // LEFT arm (screen-right): the grip point (trophy) or the thumbs up
  if (s.thumbs > 0.5) {
    armTo(p, shL, [500, 380], [470, 250], "fist", skin, TUX, 46, true);
    local(p, 470, 250 - HAND_WRIST * 0.8 * 0.36, 0, () => { p.poly(rrect(-24, -120, 22, -10, 20), skin, 5); p.ell(-2, -112, 14, 10, "#ffe8ee", 2.5); }, 1);
  } else if (s.grip) {
    const g2 = s.grip, el: P2 = [Math.max(g2[0], 380) + 80, (shL[1] + g2[1]) / 2 + 60];
    armTo(p, shL, el, [g2[0], g2[1] + 60], "grip", skin, TUX, 46, true, 0.36);
  } else armTo(p, shL, [450, 420], [440, 560], "rest", skin, TUX, 46, true);
  // the head: white receding hair, the white moustache, bifocals, proud tears
  local(p, DS_HEAD[0], DS_HEAD[1] + 12 * s.bow, -0.05 * s.raise, () => {
    docHead(p, a, 1, s.face, s.lid, lt);
    if (s.face.e === "tears") for (const sd of [-1, 1]) { p.stroke(thru([sd * 0.42 * a, 0.12 * a], [sd * 0.5 * a, 0.35 * a], [sd * 0.46 * a, 0.62 * a], 8), 9, "#9ae0ff"); p.ell(sd * 0.46 * a, 0.66 * a, 9, 12, "#bff0ff", 2.5); }
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE PRESENTER (standing; inner design head (300, 150))
// ======================================================================================================================
export type PresS = { mode: "offer" | "clap"; ph: number; lid: number; light: number; offer: P2 };
export const PR_HEAD: P2 = [300, 150];
export const drawPresenter = (p: Pen, s: PresS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, a = 104, skin = "#e8b48e", JK = "#7a3ad8";
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 44, 620], [300 + sd * 48, 940]], "#22222e", 56, 5); p.ell(300 + sd * 58, 952, 54, 22, "#0e0e14", 5); }
  const bd = blobPts(300, 440, { a: 155, b: 205, nTop: 2.0, nBot: 2.8, egg: 0.06, asym: 0, rot: 0, noise: 0.008, seed: 97 }, 60);
  p.shadedFill(bd, JK, mul(JK, SH_CLOTH), lt, 155, 0.4);
  p.clip(bd, () => {
    for (let i = 0; i < 46; i++) { const x = 150 + ((i * 67) % 300), y = 250 + ((i * 113) % 400); p.dot(x, y, 6, i % 3 ? "#e8c8ff" : "#ffffff"); } // sequins
    p.poly([[260, 236], [340, 236], [322, 600], [278, 600]], "#ffffff", 4);
  });
  p.inkRing(bd, 5.5, thickAngle(lt), 0.4);
  p.poly(rrect(300 - 24, PR_HEAD[1] + 70, 300 + 24, 240, 10), skin, 0);
  // the polka-dot bow tie + the HUGE gold medal on a ribbon
  for (const sd of [-1, 1]) { const bw: P2[] = [[300, 250], [300 + sd * 50, 226], [300 + sd * 54, 276], [300, 256]]; p.poly(bw, "#ffd23a", 3.5); p.dot(300 + sd * 32, 244, 6, "#d82a3a"); }
  p.stroke([[262, 250], [300, 380], [338, 250]], 16, "#d82a3a"); p.stroke([[262, 250], [300, 380], [338, 250]], 3, INK);
  glow(p, 300, 420, 90, "#fff2a0", 0.6);
  p.ell(300, 420, 56, 56, "#ffcf3a", 5); p.ell(300, 420, 38, 38, "#ffe27a", 3); p.poly(starPts(300, 420, 26, 5, 0.45), "#d8a01a", 2.5); p.dot(282, 400, 7, WHITE);
  const shR: P2 = [172, 300], shL: P2 = [428, 300];
  if (s.mode === "offer") { // both hands forward under the trophy (screen-right, toward the doctor)
    armTo(p, shR, [200, 440], [s.offer[0] - 40, s.offer[1] + 60], "cup", skin, JK, 44, false, 0.32, 0.6);
    armTo(p, shL, [470, 420], [s.offer[0] + 30, s.offer[1] + 60], "cup", skin, JK, 44, true, 0.32, -0.6);
  } else { const o = s.ph < 0.5 ? 22 : 64; armTo(p, shR, [180, 450], [300 - o, 380], "open", skin, JK, 44, false, 0.32, 0.9); armTo(p, shL, [420, 450], [300 + o, 380], "open", skin, JK, 44, true, 0.32, -0.9); }
  local(p, PR_HEAD[0], PR_HEAD[1], 0.05, () => {
    const wild = puffPts(0, -0.3 * a, 1.35 * a, 0.95 * a, 13, 21, 1.22); p.poly(wild, "#f4f4f8", 5);
    for (let i = 0; i < 6; i++) p.arc((-0.9 + i * 0.36) * a, -0.9 * a, 0.12 * a, 0.08 * a, 200, 340, 4, rgba("#a8a8c0", 0.6));
    const hp = blobPts(0, 0, headBlob(29, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, { e: s.mode === "clap" ? "laugh" : "jolly", shake: Math.floor(s.ph * 2) }, a, skin, s.lid, { nose: mul(skin, [0.95, 0.78, 0.76]), browCol: "#d8d8e0", browW: 1.6 });
    for (const sd of [-1, 1]) { p.poly([[sd * 0.12 * a, 0.0], [sd * 0.62 * a, 0.0], [sd * 0.58 * a, 0.18 * a], [sd * 0.16 * a, 0.18 * a]], rgba(WHITE, 0.2), 3.5); }
  });
  p.ol = olS;
};
void tapered; void ellPts;
