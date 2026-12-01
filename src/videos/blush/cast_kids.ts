// OWNER: cast. THE KIDS for "Red Alert" (generic bean kids, design units: soles y 975, centre x 300):
//   THE TEASER (a cheeky kid: freckles, a red cap on BACKWARDS, a green hoodie, jeans): shot 4 seen 3/4 FROM BEHIND in the front
//     row (back = true: the back of the hoodie, the cap's brim toward us, a lost-profile cheek + the laughing mouth corner),
//     hops up, POINTS up at BEAN, cackles (shoulders shaking); shot 6 slides in, scribbles red MARKER circles on his cheeks
//     (the marker in his hand), BATS HIS LASHES, sulks.
//   PIP (a bright confident classmate: two braids with yellow bobbles, round purple glasses, a white lab smock over a pink jumper):
//     carries her science-fair VOLCANO (the volcano is its own card: drawVolcano; her hands are drawn on it while she holds it),
//     the oops, GLARES (arms folded, a foot tapping), MELTS ("aww", hands clasped), pats BEAN's shoulder, DEADPAN, slides on her
//     SUNGLASSES (in her hand, then on her face).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, mixP, SH_SKIN, SH_CLOTH, HAND_WRIST, drawHand, HandK, FaceS, face, cl01, glow, rnd, ellPts } from "./cast_kit";

export type KidArm = { gp: P2; hand: HandK; ex: number; el?: P2 };
export type KidWho = "teaser" | "pip";
export type KidS = {
  who: KidWho; back: boolean; face: FaceS; lid: number; light: number; ph: number;
  L: KidArm; R: KidArm; /** head tilt */ tilt: number; /** body bob (design units, + = down) */ bob: number;
  /** walk 0/1 + its frame-pair phase; foot tap (0/1 drawing) */ walk: number; step: number; tap: number;
  /** teaser: 0..1 red marker circles on his cheeks; a marker in his R hand; lash bat 0/1 */ marks: number; marker: boolean; lashes: number;
  /** pip: sunglasses: 0 none, 0..1 held up in the R hand moving to the face, 1 = on */ shades: number; shadesOn: number;
};
const D = {
  teaser: { skin: "#f6cba6", hair: "#d8742a", top: "#3fae5a", top2: "#2a8a44", bottom: "#3a5a9a", shoe: "#ff5a3a", a: 100, cap: "#e8302a" },
  pip: { skin: "#c48a5c", hair: "#2a1a18", top: "#ffffff", top2: "#ff7ab0", bottom: "#5a4a8a", shoe: "#ffd23a", a: 100, cap: "" },
};
export const KID_HEAD: P2 = [300, 292];
export const KID_SH: Record<"L" | "R", P2> = { R: [208, 452], L: [392, 452] };
const ik = (sh: P2, wr: P2, l1: number, l2: number, sd: number): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [[sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], [sh[0] + ux * d, sh[1] + uy * d]];
};
const kidArm = (p: Pen, sh: P2, A0: KidArm, mirror: boolean, sd: number, skin: string, sleeve: string, cuff: string) => {
  const back = HAND_WRIST * 0.8 * 0.36;
  const el = A0.el ?? ik(sh, A0.gp, 140, 140, sd)[0];
  const d: P2 = [A0.gp[0] - el[0], A0.gp[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1;
  const wr: P2 = [A0.gp[0] - (d[0] / l) * back, A0.gp[1] - (d[1] / l) * back];
  limb(p, [sh, el, wr], skin, 32, 5);
  limb(p, [sh, el, mixP(el, wr, 0.72)], sleeve, 50, 5);
  p.stroke([mixP(el, wr, 0.66), mixP(el, wr, 0.72)], 50, cuff);
  const an = A0.hand === "thumb" ? Math.PI / 2 + A0.ex : Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + A0.ex;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A0.hand, skin, mirror)), 0.36);
};
/** a chunky red marker (cap off), the tip at t pointing along rot */
export const marker = (p: Pen, t: P2, rot: number) => local(p, t[0], t[1], rot, () => {
  p.poly([[-6, 0], [6, 0], [12, 22], [-12, 22]], "#e8202a", 3.5);
  p.poly(rrect(-15, 22, 15, 120, 8), "#f4f4f8", 4); p.poly(rrect(-15, 40, 15, 62, 2), "#e8202a", 3);
});
/** sunglasses (centre c, half-width w) */
export const shadesDraw = (p: Pen, c: P2, w: number, rot = 0) => local(p, c[0], c[1], rot, () => {
  for (const sd of [-1, 1]) { const lens = rrect(sd * 0.08 * w - (sd < 0 ? 0.84 * w : 0), -0.3 * w, sd * 0.08 * w + (sd > 0 ? 0.84 * w : 0), 0.3 * w, 0.18 * w); p.poly(lens, "#1a1426", 5); p.clip(lens, () => p.poly([[sd * 0.3 * w, -0.4 * w], [sd * 0.5 * w, -0.4 * w], [sd * 0.2 * w, 0.4 * w], [sd * 0.0 * w, 0.4 * w]], rgba("#ffffff", 0.35), 0)); }
  p.stroke([[-0.12 * w, -0.16 * w], [0.12 * w, -0.16 * w]], 6);
});
export const drawKid = (p: Pen, s: KidS) => {
  const olS = p.ol; p.ol = 5;
  const d = D[s.who], a = d.a, lt = s.light, ph = s.ph, g = p.g, H: P2 = [KID_HEAD[0], KID_HEAD[1] + s.bob];
  // ---- legs: stand / walk (4 drawings on frame pairs) / one foot tapping ----
  for (const sd of [-1, 1]) {
    const st = s.step, fw = s.walk * (st === 0 ? sd : st === 2 ? -sd : 0), tapUp = sd > 0 && s.tap > 0.5 ? 1 : 0;
    const lift = s.walk * ((st === 1 && sd > 0) || (st === 3 && sd < 0) ? 1 : 0);   // (qa B) a visible step: the passing foot lifts
    const hip: P2 = [300 + sd * 40, 680], foot: P2 = [300 + sd * 46 + fw * 30, 948 - 26 * tapUp - 36 * lift];
    limb(p, [hip, mixP(hip, foot, 0.5), foot], d.bottom, 58, 5);
    local(p, foot[0] + sd * 6, foot[1] + 8, tapUp * -0.25 * sd, () => { p.poly([[-38 * sd, 18], [-36 * sd, -14], [12 * sd, -18], [46 * sd, -4], [48 * sd, 18]], d.shoe, 5); p.poly(rrect(-40, 12, 50, 22, 4), WHITE, 3.5); });
  }
  g.save(); g.translate(0, s.bob * 0.6);
  // ---- torso ----
  const tp = blobPts(300, 580, { a: 118, b: 150, nTop: 2.2, nBot: 2.7, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: s.who === "pip" ? 71 : 73 }, 60);
  p.gradFill(tp, d.top, mul(d.top, SH_CLOTH), lt, 0.3);
  p.clip(tp, () => {
    if (s.who === "pip") {
      // the white lab smock open over a pink jumper, a pocket with pens, a little volcano badge
      p.poly([[262, 430], [338, 430], [326, 760], [274, 760]], d.top2, 4);
      for (let i = 0; i < 4; i++) p.stroke([[266, 470 + i * 60], [334, 470 + i * 60]], 3, rgba("#d84a8a", 0.6));
      p.poly(rrect(196, 560, 250, 610, 6), mul(d.top, [0.92, 0.94, 0.96]), 3.5); p.stroke([[210, 548], [210, 576]], 6, "#3a8ae8"); p.stroke([[226, 544], [226, 576]], 6, "#e8302a");
    } else if (s.back) {
      // the back of the hoodie: the hood bunched at the neck, a seam
      p.poly(puffPtsLocal(300, 456, 96, 46), mul(d.top, [0.9, 0.9, 0.9]), 4.5);
      p.stroke([[300, 500], [300, 720]], 3, rgba(INK, 0.3));
    } else {
      // the hoodie front: a pocket, drawstrings
      p.poly(rrect(232, 610, 368, 690, 20), mul(d.top, [0.92, 0.92, 0.92]), 4);
      for (const sd of [-1, 1]) { p.stroke([[300 + sd * 24, 450], [300 + sd * 28, 530]], 4, WHITE); p.dot(300 + sd * 28, 534, 6, WHITE); }
    }
  });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  // neck
  p.poly(rrect(300 - 0.24 * a, H[1] + 0.55 * a, 300 + 0.24 * a, 452, 12), d.skin, 4.5);
  // ---- arms (behind the head for the teaser's back view; in front otherwise) ----
  const arms = () => {
    kidArm(p, KID_SH.R, s.R, false, 1, d.skin, s.who === "pip" ? d.top : d.top, s.who === "pip" ? d.top2 : mul(d.top, [0.85, 0.85, 0.85]));
    kidArm(p, KID_SH.L, s.L, true, -1, d.skin, d.top, s.who === "pip" ? d.top2 : mul(d.top, [0.85, 0.85, 0.85]));
    if (s.marker) marker(p, [s.R.gp[0] + 16, s.R.gp[1] - 30], 0.6 + (ph ? 0.12 : -0.12));
    if (s.shades > 0.01 && s.shades < 1 && s.shadesOn < 0.5) shadesDraw(p, [s.R.gp[0] + 6, s.R.gp[1] - 40], 70, -0.2);
  };
  g.restore();
  // ---- the head ----
  const head = () => local(p, H[0], H[1], s.tilt, () => {
    if (s.who === "pip") {
      // braids (behind) with yellow bobbles
      for (const sd of [-1, 1]) { const bx = sd * 1.02 * a; for (let k = 0; k < 4; k++) p.ell(bx + sd * 4 * k, 0.2 * a + k * 0.26 * a, 0.17 * a, 0.16 * a, d.hair, 4); p.ell(bx + sd * 16, 1.2 * a, 0.12 * a, 0.12 * a, "#ffd23a", 4); }
    }
    // ears
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.08 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.23 * a, d.skin, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55)); });
    const hp = blobPts(0, 0, headBlob(s.who === "pip" ? 37 : 53, a, 0));
    p.shadedFill(hp, d.skin, mul(d.skin, SH_SKIN), lt, a, 0.4);
    if (s.back) {
      // the BACK of the head: ginger hair over most of it, a lost-profile cheek sliver on screen-left with the laughing mouth corner
      p.clip(hp, () => {
        p.poly([[-0.5 * a, -1.2 * a], [1.2 * a, -1.2 * a], [1.2 * a, 1.2 * a], [-0.1 * a, 0.9 * a], [-0.42 * a, 0.2 * a], [-0.6 * a, -0.4 * a]], d.hair, 0);
        for (let k = 0; k < 6; k++) p.stroke(thru([(-0.3 + 0.2 * k) * a, -0.9 * a], [(-0.1 + 0.2 * k) * a, 0], [(0.0 + 0.2 * k) * a, 0.8 * a], 8), 3, rgba("#9a4a1a", 0.5));
        for (let k = 0; k < 5; k++) p.dot(-0.72 * a + rnd(7, k) * 0.2 * a, 0.1 * a + rnd(8, k) * 0.3 * a, 3, "#d87a4a");
      });
      p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
      // the laughing mouth corner on the cheek edge (open in the cackle: two drawings)
      const op = s.face.e === "laugh" ? (ph ? 1 : 0.7) : 0.3;
      p.poly([[-0.98 * a, 0.36 * a], [-0.72 * a, 0.32 * a], [-0.76 * a, (0.36 + 0.22 * op) * a], [-0.98 * a, (0.42 + 0.16 * op) * a]], "#6a1a2a", 4);
      // the cap on BACKWARDS: from behind we see its front panel + the brim sticking out toward us (down)
      p.poly([...thru([-0.98 * a, -0.4 * a], [-0.6 * a, -1.15 * a], [0.1 * a, -1.15 * a], 10), ...thru([0.1 * a, -1.15 * a], [0.8 * a, -1.1 * a], [1.0 * a, -0.4 * a], 10).slice(1)], d.cap, 5);
      p.ell(0.05 * a, -0.38 * a, 0.74 * a, 0.16 * a, mul(d.cap, [0.8, 0.8, 0.8]), 5, 0, 180);
      p.ell(0.05 * a, -0.82 * a, 0.14 * a, 0.12 * a, "#ffffff", 3.5);
      return;
    }
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (s.who === "teaser") for (let k = 0; k < 10; k++) p.dot((k < 5 ? -1 : 1) * (0.4 + 0.22 * rnd(53, k)) * a, (0.12 + 0.16 * rnd(53, k + 9)) * a, 3.2, "#d87a4a");
    // the faker's red MARKER circles (scribbled on, k: how much of the spiral is drawn)
    if (s.marks > 0.01) for (const sd of [-1, 1]) {
      const pts: P2[] = [], n = Math.max(2, Math.round(40 * s.marks));   // (qa B) ~2x bigger, thicker: they read at phone size
      for (let i = 0; i < n; i++) { const an = i * 0.55, r = (0.08 + 0.26 * (i / 40)) * a; pts.push([sd * 0.56 * a + Math.cos(an) * r, 0.3 * a + Math.sin(an) * r * 0.9]); }
      p.stroke(pts, 11, "#ff1a2a");
    }
    face(p, s.face, a, d.skin, s.lid, { nose: s.who === "pip" ? "#a86a4a" : "#f2a08a", noBlush: s.marks > 0.01 });
    // the faker BATS his lashes: three lashes per eye flick up / down
    if (s.lashes > 0.01) for (const sd of [-1, 1]) {
      // (qa B) long cartoon lashes + two flutter ticks
      for (let k = 0; k < 3; k++) { const x = sd * 0.37 * a + (k - 1) * 0.11 * a, y = -0.24 * a; p.stroke([[x, y], [x + (k - 1) * 0.1 * a, y - (s.ph ? 0.34 : 0.2) * a]], 7); }
      for (let k = 0; k < 2; k++) p.stroke([[sd * (0.62 + 0.1 * k) * a, (-0.42 - 0.12 * k) * a], [sd * (0.76 + 0.12 * k) * a, (-0.5 - 0.14 * k) * a + (s.ph ? -6 : 6)]], 5);
    }
    if (s.who === "pip") {
      // round purple glasses (under the sunglasses once those are on)
      if (s.shadesOn < 0.5) { for (const sd of [-1, 1]) p.arc(sd * 0.37 * a, -0.05 * a, 0.25 * a, 0.25 * a, 0, 360, 5, "#8a3ad8"); p.stroke([[-0.12 * a, -0.08 * a], [0.12 * a, -0.08 * a]], 4.5, "#8a3ad8"); }
      // hair: a centre parting, swept to the braids
      const cap: P2[] = [...thru([-1.02 * a, 0.1 * a], [-0.85 * a, -0.92 * a], [0, -1.04 * a], 10), ...thru([0, -1.04 * a], [0.85 * a, -0.92 * a], [1.02 * a, 0.1 * a], 10).slice(1), ...thru([1.02 * a, 0.1 * a], [0.7 * a, -0.5 * a], [0.02 * a, -0.72 * a], 8).slice(1), ...thru([0.02 * a, -0.72 * a], [-0.7 * a, -0.5 * a], [-1.02 * a, 0.1 * a], 8).slice(1)];
      p.poly(cap, d.hair, 5); p.stroke([[0, -1.02 * a], [0.02 * a, -0.74 * a]], 3, rgba("#5a3a30", 0.8));
      if (s.shadesOn > 0.01) shadesDraw(p, [0, -0.06 * a - (1 - s.shadesOn) * 0.6 * a], 0.72 * a);
    } else {
      // ginger fringe under the backwards cap
      const fr: P2[] = []; for (let i = 0; i <= 8; i++) fr.push([-0.86 * a + i * 0.215 * a, -0.48 * a + (i % 2 ? 0.14 : 0) * a]);
      p.poly([[-0.98 * a, -0.3 * a], ...fr, [0.98 * a, -0.3 * a], [0.8 * a, -0.8 * a], [-0.8 * a, -0.8 * a]], d.hair, 4.5);
      p.poly([...thru([-0.98 * a, -0.5 * a], [-0.7 * a, -1.15 * a], [0, -1.18 * a], 10), ...thru([0, -1.18 * a], [0.7 * a, -1.15 * a], [0.98 * a, -0.5 * a], 10).slice(1)], d.cap, 5);
      p.poly([[0.6 * a, -0.82 * a], [1.25 * a, -0.95 * a], [1.3 * a, -0.78 * a], [0.8 * a, -0.62 * a]], mul(d.cap, [0.8, 0.8, 0.8]), 4.5); // the brim behind, poking out to the side
      p.ell(0, -1.16 * a, 0.12 * a, 0.08 * a, "#ffffff", 3.5);
    }
  });
  if (s.back) { arms(); head(); } else { head(); arms(); }
  p.ol = olS;
  void glow; void ellPts; void cl01;
};
const puffPtsLocal = (cx: number, cy: number, rx: number, ry: number): P2[] => { const o: P2[] = []; for (let i = 0; i < 24; i++) { const an = (i / 24) * Math.PI * 2; o.push([cx + Math.cos(an) * rx * (1 + 0.06 * Math.cos(an * 5)), cy + Math.sin(an) * ry]); } return o; };

// ---------------- the science-fair VOLCANO (its own card; design units: the board's bottom centre at (300, 975)) ----------------
export type VolcS = { squash: number; foam: number; hands: boolean; skin: string; ph: number };
export const drawVolcano = (p: Pen, s: VolcS) => {
  const olS = p.ol; p.ol = 5; const g = p.g, sq = s.squash;
  g.save(); g.translate(300, 975); g.scale(1 + 0.12 * sq, 1 - 0.16 * sq);
  // the board
  p.poly(rrect(-190, -40, 190, 0, 8), "#c8945a", 5); p.stroke([[-180, -22], [180, -22]], 3, rgba("#7a5030", 0.5));
  // the cone: papier-mache brown-green, painted lava drips, the crater
  const cone: P2[] = [[-160, -40], [-60, -300], [60, -300], [160, -40]];
  p.poly(cone, "#8a6a4a", 5);
  p.clip(cone, () => {
    p.poly([[-160, -40], [-110, -170], [-60, -150], [-20, -40]], "#6a9a4a", 0);
    p.poly([[40, -40], [90, -160], [160, -40]], "#6a9a4a", 0);
    for (const [x, h] of [[-36, 130], [10, 170], [44, 110]] as P2[]) { p.poly([[x - 14, -300], [x + 14, -300], [x + 10, -300 + h], [x, -300 + h + 18], [x - 10, -300 + h]], "#ff4a2a", 3.5); }
    p.ell(-50, -220, 18, 60, rgba(WHITE, 0.15), 0);
  });
  p.poly(cone, null, 5);
  p.ell(0, -300, 62, 16, "#3a2018", 5);
  if (s.foam < 0.02) p.ell(0, -304, 40, 8, "#ff7ab0", 0);
  // her hands under the board's sides while she carries it
  if (s.hands) for (const sd of [-1, 1]) { p.poly(rrect(sd * 190 - 28, -46, sd * 190 + 28, 10, 22), s.skin, 4.5); p.stroke([[sd * 190 - sd * 10, -40], [sd * 190 - sd * 10, -8]], 3, rgba(INK, 0.4)); }
  g.restore();
  p.ol = olS;
};
