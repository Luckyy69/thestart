// OWNER: cast. THE EDITOR for "Invisible Nose": a generic bean FILM EDITOR in Brain HQ's Vision Dept. (a calm deadpan pro):
// a green celluloid EYESHADE visor, a white shirt with ROLLED SLEEVES + red SLEEVE GARTERS, a mustard knit cardigan-vest, a
// pencil behind his (screen-right) ear, big vintage HEADPHONES round his neck, grey-brown hair. Drawn in his card's design
// units (600 x 1000, soles y 975, centre x 300; cast.ts EDITOR_SC: 1 unit = SU * EDITOR_SC m, so the reaching arms (DELETE,
// the INBOX cards, the splicer) stay inside the card: no limb is ever cut by a canvas edge).
// Arms are given as WRIST points (+ an optional elbow) by cast.ts; elbows come from a 2-bone IK that prefers elbows down/out.
// Props are drawn IN the hand (one continuous object): the rubber STAMP (shot 3), the hand-lettered SORRY card (shot 5), the
// giant SCISSORS + the TAPE strip (shot 7).
// Two layers: "body" (legs, torso, head, the arms NOT marked front) and "front" (the arms marked front + their props: cast.ts
// projects that layer onto a card in front of the props they touch, so the hands land ON the plunger / the cards / the splicer).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, mixP, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, puffPts, zig } from "./cast_kit";

export const ED_SKIN = "#f2c29c";
const ED_HAIR = "#857467", VEST = "#d99a36", VEST_DK = "#a86c22", SHIRT = "#f8f6f0", SHIRT_DK = "#d4d2e2", GARTER = "#d0283a", PANTS = "#4a5066", PANTS_DK = "#343a4e";
const SHOE = "#3a2418", VISOR = "#3cc87a", VISOR_DK = "#1e8a50", TIE = "#7a2a3a", PHONES = "#2e2a32", PHONES_HI = "#e8dcc4";
/** head centre + half-width (design units): the head centre sits 1.47 m above his soles at EDITOR_SC 1.35 */
export const ED_HEAD: P2 = [300, 471];
export const ED_A = 69;
export const ED_SR: P2 = [229, 576], ED_SL: P2 = [371, 576];
/** upper arm + forearm lengths, the hand scale (design units) */
export const ED_L1 = 98, ED_L2 = 94, ED_HK = 0.25;
/** palm centre offset from the wrist (design units, along the forearm) */
export const ED_PALM = HAND_WRIST * 0.8 * ED_HK;

export type EdProp = { kind: "stamp" | "scissors" | "tape" | "none"; open?: number; rot?: number; inked?: number };
export type EdArm = { wr: P2; el?: P2; hand: HandK; ex: number; front?: boolean; prop?: EdProp; /** hand scale (1 = ED_HK) */ hk?: number };
export type EdS = {
  R: EdArm; L: EdArm; face: FaceS; lid: number; light: number; ph: number;
  /** 0..1 the visor pushed up (the gasp) */ visor: number; /** visor askew (radians, the mad barber) */ askew: number;
  /** shoulders up (design units, the shrug) */ sh: number; tilt: number;
  walk: number; step: number;
  /** the SORRY card: 0 none .. 1 held up at the chest (cardC = its centre) */ card: number; cardC: P2;
  sweat: number; yawnK: number;
  /** (QA2 B#8) an expression cross-fade: face2 drawn over face at fk (0..1) (the whole head re-drawn: identical but the face) */ face2?: FaceS; fk?: number;
};

/** 2-bone IK: the elbow of an arm shoulder -> wrist, preferring the elbow DOWN + OUT (out = -1 screen-left arm, +1 right) */
export const edIK = (sh: P2, wr: P2, out: number, l1 = ED_L1, l2 = ED_L2): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 0.5), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const w: P2 = [sh[0] + ux * d, sh[1] + uy * d];
  const e1: P2 = [sh[0] + ux * a - uy * h, sh[1] + uy * a + ux * h], e2: P2 = [sh[0] + ux * a + uy * h, sh[1] + uy * a - ux * h];
  const sc = (e: P2) => e[1] + 1.2 * out * e[0];
  return [sc(e1) >= sc(e2) ? e1 : e2, w];
};

// ---------------- props ----------------
/** the rubber stamp, its rubber face centre at (0, 0) of the local frame, handle up: knob, neck, wooden block, red rubber */
export const STAMP_H = 44;
export const stamp = (p: Pen, inked = 1) => {
  p.poly(rrect(-26, -16, 26, -2, 3), "#c83a3a", 3.5);                     // the red rubber
  if (inked > 0.02) p.poly(rrect(-24, -6, 24, -2, 2), rgba("#8a0a1a", 0.8 * inked), 0);
  p.poly(rrect(-24, -30, 24, -15, 3), "#b8844a", 3.5);                    // the wooden block
  p.stroke([[-20, -22], [20, -22]], 2, rgba("#7a4a20", 0.6));
  p.poly(rrect(-6, -40, 6, -29, 2), "#8a5a2a", 3);                         // the neck
  p.ell(0, -48, 14, 11, "#a86a32", 3.5);                                   // the knob
  p.dot(-4, -51, 3, rgba(WHITE, 0.6));
};
/** giant editing SHEARS: pivot at (0, 0), blades along +x (length 150), handles (finger loops) along -x; open = 0..1 */
const scissors = (p: Pen, open: number) => {
  const a = 0.06 + 0.5 * open;
  for (const sd of [1, -1]) {
    local(p, 0, 0, sd * a / 2, () => {
      p.poly([[-6, -sd * 4], [150, -sd * 2], [156, sd * 3], [-6, sd * 13]], "#d8dde6", 3.5);       // a blade
      p.stroke([[10, sd * 3], [140, sd * 1]], 2.5, rgba(WHITE, 0.85));
      p.poly([[-8, -sd * 5], [-40, sd * 4], [-44, sd * 14], [-8, sd * 12]], "#2a2a36", 3.5);        // the shank
      p.ell(-60, sd * 14, 20, 14, null, 0); p.ell(-60, sd * 14, 20, 14, "#e8402a", 3.5); p.ell(-60, sd * 14, 10, 6, "#f2e8dc", 2.5); // the finger loop
    });
  }
  p.dot(0, 0, 7, "#8a8a9a"); p.dot(0, 0, 3, INK);
};
/** a torn strip of clear tape held at one end (local: along +x) */
const tapeStrip = (p: Pen) => {
  const pts: P2[] = [[0, -9], [70, -10], [74, -5], [70, 0], [75, 5], [70, 10], [0, 9]];
  p.poly(pts, rgba("#fff6c8", 0.75), 2.5);
  p.stroke([[6, -5], [64, -6]], 2, rgba(WHITE, 0.8));
};
/** the hand-lettered SORRY card (centre at 0, 0): cream card stock, felt-pen letters with a wobble, a tiny sad doodle */
export const SORRY_W = 206, SORRY_H = 118;
const sorryCard = (p: Pen) => {
  const W = SORRY_W / 2, H = SORRY_H / 2;
  p.poly([[-W, -H + 3], [W - 2, -H], [W, H - 2], [-W + 3, H]], "#fffaf0", 4.5);
  p.poly([[-W, -H + 3], [W - 2, -H], [W - 2, -H + 10], [-W, -H + 13]], rgba("#ffcc88", 0.5), 0);
  const g = p.g;
  g.save(); g.font = "900 60px 'Comic Sans MS', 'Chalkboard SE', 'DejaVu Sans', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.lineJoin = "round";
  const word = "SORRY", xs = [-72, -37, 0, 36, 72], rot = [-0.08, 0.05, -0.04, 0.07, -0.06], dy = [2, -3, 1, -2, 3];
  for (let i = 0; i < 5; i++) {
    g.save(); g.translate(xs[i], -4 + dy[i]); g.rotate(rot[i]);
    g.lineWidth = 3; g.strokeStyle = "#1a1a2a"; g.strokeText(word[i], 0, 0); g.fillStyle = "#1a1a2a"; g.fillText(word[i], 0, 0);
    g.restore();
  }
  g.restore();
  // a small sad face doodle in the corner + an underline
  p.stroke(thru([-70, 40], [0, 46], [64, 38], 8), 3.5, "#1a1a2a");
  p.ell(82, 34, 11, 11, null, 2.5); p.dot(78, 31, 1.8); p.dot(86, 31, 1.8); p.arc(82, 41, 5, 3, 200, 340, 2);
};

// ---------------- the arm ----------------
const armE = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra: number, prop?: EdProp, hk = 1) => {
  // the shirt sleeve (upper arm, puffy) with the red garter, the rolled cuff at the elbow, the bare forearm, the hand
  const cuff = mixP(el, wr, 0.16);
  limb(p, [cuff, wr], ED_SKIN, 27, 4.5);
  limb(p, [sh, mixP(sh, el, 0.5), el], SHIRT, 40, 4.5);
  const gm = mixP(sh, el, 0.55), d: P2 = [el[0] - sh[0], el[1] - sh[1]], l = Math.hypot(d[0], d[1]) || 1, n: P2 = [-d[1] / l, d[0] / l];
  p.stroke([[gm[0] + n[0] * 25, gm[1] + n[1] * 25], [gm[0] - n[0] * 25, gm[1] - n[1] * 25]], 9, GARTER);
  p.stroke([[gm[0] + n[0] * 25, gm[1] + n[1] * 25], [gm[0] - n[0] * 25, gm[1] - n[1] * 25]], 2, rgba(INK, 0.6));
  const fd: P2 = [wr[0] - el[0], wr[1] - el[1]], fl = Math.hypot(fd[0], fd[1]) || 1, fn: P2 = [-fd[1] / fl, fd[0] / fl];
  // the rolled-up cuff: a fat soft roll round the elbow end of the forearm
  const c0: P2 = mixP(el, wr, 0.02), c1: P2 = cuff;
  p.stroke([c0, c1], 40, INK); p.stroke([c0, c1], 31, SHIRT);
  p.stroke([[c1[0] + fn[0] * 14, c1[1] + fn[1] * 14], [c1[0] - fn[0] * 14, c1[1] - fn[1] * 14]], 2.5, rgba(INK, 0.45));
  void fl;
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  const palm: P2 = [wr[0] + Math.sin(an) * ED_PALM, wr[1] - Math.cos(an) * ED_PALM];
  // props behind the fingers
  if (prop?.kind === "stamp") local(p, palm[0], palm[1] + (STAMP_H + 4) * 1.5, 0, () => stamp(p, prop.inked ?? 1), 1.5);
  if (prop?.kind === "scissors") local(p, palm[0], palm[1], prop.rot ?? 0, () => local(p, 46, 0, 0, () => scissors(p, prop.open ?? 0), 0.72));
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, ED_SKIN, mirror)), ED_HK * hk);
  if (prop?.kind === "tape") local(p, palm[0], palm[1], prop.rot ?? 0, () => tapeStrip(p));
};
/** the wrist for a PALM target (the palm centre lands on the target, the hand along the forearm) */
export const wristFor = (sh: P2, palm: P2, out: number): { el: P2; wr: P2 } => {
  const [el, w] = edIK(sh, palm, out, ED_L1, ED_L2 + ED_PALM);
  const d: P2 = [w[0] - el[0], w[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1;
  return { el, wr: [w[0] - (d[0] / l) * ED_PALM, w[1] - (d[1] / l) * ED_PALM] };
};

// ---------------- head ----------------
const edHead = (p: Pen, s: EdS) => {
  edHead1(p, s);
  if (s.face2 && (s.fk ?? 0) > 0.01) { const g = p.g, a0 = g.globalAlpha; g.globalAlpha = a0 * Math.min(1, s.fk ?? 0); edHead1(p, { ...s, face: s.face2 }); g.globalAlpha = a0; }
};
const edHead1 = (p: Pen, s: EdS) => {
  const a = ED_A, lt = s.light, ph = s.ph;
  local(p, ED_HEAD[0], ED_HEAD[1] - s.sh * 0.4, s.tilt, () => {
    // ears
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.1 * a, 0, () => { p.ell(0, 0, 0.18 * a, 0.25 * a, ED_SKIN, 4.5); p.arc(0, 0, 0.08 * a, 0.13 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3, rgba(INK, 0.55)); });
    // the pencil tucked behind the screen-right ear (behind the head: drawn before it)
    local(p, 0.95 * a, -0.3 * a, 0.55, () => {
      p.poly([[-6, -44], [6, -44], [6, 34], [-6, 34]], "#ffcc33", 3.5);
      p.poly([[-6, -44], [6, -44], [6, -54], [-6, -54]], "#ff8aa0", 3); p.poly([[-6, -44], [6, -44], [6, -40], [-6, -40]], "#c0c4cc", 0);
      p.poly([[-6, 34], [6, 34], [0, 50]], "#f2d2a0", 3); p.poly([[-2.5, 44], [2.5, 44], [0, 50]], INK, 0);
    });
    const hp = blobPts(0, 0, headBlob(50, a, 0));
    p.shadedFill(hp, ED_SKIN, mul(ED_SKIN, SH_SKIN), lt, a, 0.4);
    // short grey-brown hair round the sides + back (a thin top under the visor)
    p.clip(hp, () => {
      p.poly([...thru([-1.1 * a, 0.1 * a], [-0.95 * a, -0.5 * a], [-0.55 * a, -0.95 * a], 8), [-0.2 * a, -1.2 * a], [0.2 * a, -1.2 * a], ...thru([0.55 * a, -0.95 * a], [0.95 * a, -0.5 * a], [1.1 * a, 0.1 * a], 8), [0.86 * a, 0.0 * a], [0.8 * a, -0.38 * a], [0.4 * a, -0.68 * a], [-0.4 * a, -0.68 * a], [-0.8 * a, -0.38 * a], [-0.86 * a, 0.0 * a]], ED_HAIR, 0);
      for (let i = 0; i < 6; i++) p.stroke([[(-0.9 + i * 0.36) * a, -0.62 * a], [(-0.85 + i * 0.36) * a, -0.86 * a]], 2.5, rgba(INK, 0.3));
    });
    p.inkRing(hp, 5, thickAngle(lt), 0.4);
    face(p, s.face, a, ED_SKIN, s.lid, { nose: "#e88a6a" });
    // a deadpan pro's faint stubble shadow
    p.clip(hp, () => p.ell(0, 0.62 * a, 0.62 * a, 0.32 * a, rgba("#6a5a7a", 0.1), 0));
    // the green celluloid EYESHADE: a strap round the head + a translucent brim over the brow (pushed up on the gasp)
    const vu = s.visor, vy = -0.62 * a - 0.42 * a * vu;
    local(p, 0, vy, s.askew - 0.1 * vu, () => {
      p.stroke(thru([-1.04 * a, 0.16 * a], [0, -0.06 * a], [1.04 * a, 0.16 * a], 12), 14, INK);
      p.stroke(thru([-1.04 * a, 0.16 * a], [0, -0.06 * a], [1.04 * a, 0.16 * a], 12), 8, VISOR_DK);
      const brim: P2[] = [...thru([-0.98 * a, 0.08 * a], [0, -0.04 * a], [0.98 * a, 0.08 * a], 10), ...thru([1.12 * a, 0.5 * a], [0, 0.6 * a - 0.12 * a * vu], [-1.12 * a, 0.5 * a], 12)];
      p.poly(brim, rgba(VISOR, 0.62), 4.5);
      p.clip(brim, () => { p.stroke(thru([-0.9 * a, 0.18 * a], [0, 0.08 * a], [0.9 * a, 0.18 * a], 8), 6, rgba(WHITE, 0.45)); p.stroke(thru([-1.1 * a, 0.48 * a], [0, 0.56 * a], [1.1 * a, 0.48 * a], 10), 8, rgba(VISOR_DK, 0.6)); });
    });
    // the visor's green light on the brow (only while it is down)
    if (vu < 0.5) p.clip(hp, () => { const g = p.g, gr = g.createLinearGradient(0, -0.6 * a, 0, -0.05 * a); gr.addColorStop(0, rgba("#3cc87a", 0.28 * (1 - 2 * vu))); gr.addColorStop(1, rgba("#3cc87a", 0)); g.fillStyle = gr; g.fillRect(-a, -0.6 * a, 2 * a, 0.55 * a); });
    if (s.sweat > 0.05) for (const [x, y, r] of (ph ? [[-1.25, -0.2, -0.6], [1.3, -0.05, 0.6]] : [[-1.35, 0.0, -0.7], [1.22, -0.3, 0.5]]) as [number, number, number][])
      local(p, x * a, y * a, r, () => p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.14 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5), 0.5 + 0.5 * s.sweat);
    if (s.yawnK > 0.5) for (let k = 0; k < 2; k++) p.arc(0.62 * a, 0.05 * a + k * 9, 0.12 * a, 0.05 * a, 200, 340, 2.5, rgba(INK, 0.6)); // sleepy tear-crinkles
  });
};

// ---------------- the body ----------------
const torsoE = (p: Pen, lt: number, sh: number) => {
  const c: P2 = [300, 650 - sh * 0.5];
  const tp = blobPts(c[0], c[1], { a: 80, b: 100, nTop: 2.2, nBot: 2.8, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 61 }, 60);
  p.shadedFill(tp, SHIRT, SHIRT_DK, lt, 80, 0.4);
  // the knit cardigan-vest over the shirt, a V-neck showing the shirt + a tie
  p.clip(tp, () => {
    const v: P2[] = [[c[0] - 90, c[1] - 120], [c[0] - 22, c[1] - 120], [c[0], c[1] - 30], [c[0] + 22, c[1] - 120], [c[0] + 90, c[1] - 120], [c[0] + 90, c[1] + 120], [c[0] - 90, c[1] + 120]];
    p.gradFill(v, VEST, VEST_DK, lt, 0.25); p.poly(v, null, 4);
    for (let i = 0; i < 9; i++) p.stroke([[c[0] - 80 + i * 20, c[1] + 78], [c[0] - 80 + i * 20, c[1] + 100]], 2.5, rgba(VEST_DK, 0.8));
    for (let i = 0; i < 4; i++) { p.dot(c[0] + 2, c[1] - 14 + i * 26, 5.5, "#7a4a1a"); p.dot(c[0] + 1, c[1] - 15 + i * 26, 2, rgba(WHITE, 0.5)); }
    p.poly([[c[0] - 8, c[1] - 104], [c[0] + 8, c[1] - 104], [c[0] + 5, c[1] - 58], [c[0], c[1] - 50], [c[0] - 5, c[1] - 58]], TIE, 3);
    // a pocket with a second pencil + a grease marker
    p.poly(rrect(c[0] - 66, c[1] - 52, c[0] - 30, c[1] - 26, 4), mul(VEST, [0.9, 0.88, 0.85]), 3);
    p.poly(rrect(c[0] - 58, c[1] - 74, c[0] - 52, c[1] - 48, 2), "#2a6ae8", 2.5); p.poly(rrect(c[0] - 46, c[1] - 70, c[0] - 40, c[1] - 48, 2), "#ffcc33", 2.5);
  });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  // collar points
  for (const sd of [-1, 1]) p.poly([[c[0] + sd * 4, c[1] - 104], [c[0] + sd * 34, c[1] - 110], [c[0] + sd * 24, c[1] - 86]], SHIRT, 3.5);
};
const phones = (p: Pen, sh: number) => {
  const y = 560 - sh * 0.5, a = ED_A;
  p.stroke(thru([300 - 0.72 * a, y - 8], [300, y + 34], [300 + 0.72 * a, y - 8], 12), 16, INK);
  p.stroke(thru([300 - 0.72 * a, y - 8], [300, y + 34], [300 + 0.72 * a, y - 8], 12), 8, "#5a5462");
  for (const sd of [-1, 1]) local(p, 300 + sd * 0.74 * a, y + 2, sd * 0.4, () => {
    p.ell(0, 0, 24, 28, PHONES, 4.5); p.ell(0, 0, 15, 18, PHONES_HI, 3); p.dot(-4, -6, 3.5, rgba(WHITE, 0.6));
  });
};
const legsE = (p: Pen, s: EdS) => {
  const w = s.walk, st = s.step;
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 34, 716];
    const fw = w * (st === 0 ? sd : st === 2 ? -sd : 0), up = w * ((st === 1 && sd > 0) || (st === 3 && sd < 0) ? 1 : 0);
    const knee: P2 = [300 + sd * 38 + fw * 10, 842 - 40 * up], foot: P2 = [300 + sd * 40 + fw * 22, 952 - 52 * up - 5 * Math.abs(fw)];
    limb(p, [hip, knee, foot], PANTS, 50, 4.5);
    p.stroke(thru(hip, mixP(hip, foot, 0.5), foot, 8), 2.5, rgba(PANTS_DK, 0.6));
    local(p, foot[0] + sd * 8, foot[1] + 18, 0, () => { p.poly([[-34, 4], [-30, -18], [24, -18], [40, -6], [40, 6]].map(([x, y]) => [x * sd, y] as P2), SHOE, 4.5); p.stroke([[-24 * sd, -12], [20 * sd, -12]], 2.5, rgba(WHITE, 0.25)); });
  }
  p.poly(rrect(222, 690, 378, 726, 14), PANTS, 4.5);
  p.poly(rrect(224, 690, 376, 704, 4), "#3a2a22", 3); p.poly(rrect(290, 688, 310, 706, 3), "#c8a84a", 2.5);   // a belt + buckle
};
/** draw one layer of the editor: "body" or "front" (the arms marked front + their props) */
export const drawEditor = (p: Pen, s: EdS, layer: "body" | "front") => {
  const olS = p.ol; p.ol = 5;
  const sh = s.sh, SR: P2 = [ED_SR[0], ED_SR[1] - sh], SL: P2 = [ED_SL[0], ED_SL[1] - sh];
  const arm = (A: EdArm, S0: P2, out: number) => {
    const el = A.el ?? edIK(S0, A.wr, out)[0];
    armE(p, S0, el, A.wr, A.hand, out > 0, A.ex, A.prop, A.hk ?? 1);
  };
  if (layer === "body") {
    legsE(p, s);
    torsoE(p, s.light, sh);
    p.poly(rrect(ED_HEAD[0] - 24, ED_HEAD[1] + 0.6 * ED_A, ED_HEAD[0] + 24, 556 - sh * 0.5, 10), ED_SKIN, 4.5);
    phones(p, sh);
    edHead(p, s);
    if (!s.R.front) arm(s.R, SR, -1);
    if (!s.L.front) arm(s.L, SL, 1);
    if (s.card > 0.01 && !(s.R.front || s.L.front)) local(p, s.cardC[0], s.cardC[1], 0.03, () => sorryCard(p));
    if (s.card > 0.01 && !(s.R.front || s.L.front)) { // the thumbs over the card's top corners (it is held, not floating)
      for (const sd of [-1, 1]) p.ell(s.cardC[0] + sd * (SORRY_W / 2 - 8), s.cardC[1] - SORRY_H / 2 + 12, 9, 13, ED_SKIN, 3.5);
    }
  } else {
    if (s.R.front) arm(s.R, SR, -1);
    if (s.L.front) arm(s.L, SL, 1);
    if (s.card > 0.01 && (s.R.front || s.L.front)) local(p, s.cardC[0], s.cardC[1], 0.03, () => sorryCard(p));
  }
  p.ol = olS;
};
/** fast-snip speed arcs round the scissors hand (the mad barber; two drawings) */
export const barberArcs = (p: Pen, c: P2, ph: number) => {
  for (let i = 0; i < 3; i++) { const r = 70 + i * 16, a0 = ph ? -0.4 : 0.6; p.arc(c[0], c[1], r, r * 0.8, (a0 + i * 0.2) * 57.3, (a0 + 1.0 + i * 0.2) * 57.3, 5, INK); }
};
void puffPts; void zig;
