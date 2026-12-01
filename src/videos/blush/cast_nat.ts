// OWNER: cast. THE NATURALIST for "Red Alert": a GENERIC old bearded Victorian naturalist bean (NO portrait likeness, NO name):
// a cream PITH HELMET, round gold spectacles, big bushy brows, a bushy brown-grey (short, rounded) beard + moustache, a tweed
// jacket over a mustard waistcoat with a watch chain, a green cravat; a MAGNIFYING GLASS on a cord round his neck.
//   drawNat  his body card (design units: soles y 975, centre x 300, card NAT_SC; head centre NAT_HEAD), his arms to given
//            grip points, the pencil (in his hand / in his teeth), the magnifier (on his chest / in his hand: its lens centre
//            == story LENS_L from natAt.lift = 1, drawn with fx_port drawLensFace's rim).
//   drawNote the NOTEBOOK card (drawn in MILLIMETRES, y down, origin = the spread centre story NOTE_L): the open spread with
//            the pencil SKETCH of a blushing bean face (its red cheek EXACTLY at story SKETCH_L: drawCheekFace with hatch),
//            "MOST / HUMAN!" written stroke by stroke (natAt.write) + underlined (natAt.underline), doodles on the left page,
//            his hands gripping it; `open` 0 = closed (the cover), tucked at his side.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, thru, mixP, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, puffPts, rnd, cl01, glow } from "./cast_kit";
import { drawCheekFace, drawLensFace } from "./fx_port";
import { HAND as HAND_FONT } from "./fx_draw";

export const NAT_HEAD: P2 = [300, 229];
export const NAT_A = 112.5;
const SKIN = "#ffd6b8", BEARD = "#8f7e6e", BEARD_DK = "#6a5a4e", JACKET = "#7a5a3e", JACKET_DK = "#4e3826", VEST = "#d09a3a", CRAVAT = "#2a7a5a", HELMET = "#efe2b8", HELMET_DK = "#c8b482", GOLD = "#e8c050";
export type NatArm = { gp: P2; hand: HandK; ex: number; el?: P2; /** the hand is drawn elsewhere (on the notebook card) */ noHand?: boolean };
export type NatS = {
  face: FaceS; lid: number; light: number; ph: number; beam: number;
  L: NatArm | null; R: NatArm | null;
  /** where the pencil is */ pencil: "hand" | "mouth" | "none";
  /** the magnifier: lens centre (design units), in his hand or hanging on his chest */ lens: P2; lensHeld: boolean; lensEye: number; blink: number;
};
const ik = (sh: P2, wr: P2, l1: number, l2: number, sd: number): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [[sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], [sh[0] + ux * d, sh[1] + uy * d]];
};
export const NAT_SH_L: P2 = [172, 400], NAT_SH_R: P2 = [428, 400];
/** a tweed arm from the shoulder to a grip point (the palm lands ON the grip point), bending down/out */
export const natArm = (p: Pen, sh: P2, A0: NatArm, mirror: boolean, sd: number, skin = SKIN, handK = 0.36) => {
  const back = HAND_WRIST * 0.8 * handK;
  const el0 = A0.el ?? ik(sh, A0.gp, 150, 150, sd)[0];
  if (A0.noHand) { limb(p, [sh, el0, A0.gp], JACKET, 52, 5); return; }
  const d: P2 = [A0.gp[0] - el0[0], A0.gp[1] - el0[1]], l = Math.hypot(d[0], d[1]) || 1;
  const wr: P2 = [A0.gp[0] - (d[0] / l) * back, A0.gp[1] - (d[1] / l) * back];
  limb(p, [sh, el0, wr], JACKET, 52, 5);
  p.stroke([mixP(el0, wr, 0.82), wr], 58, INK); p.stroke([mixP(el0, wr, 0.84), wr], 48, "#fffaf0"); // the shirt cuff
  const an = Math.atan2(wr[0] - el0[0], -(wr[1] - el0[1])) + A0.ex;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A0.hand, skin, mirror)), handK);
};
const pencilAt = (p: Pen, tip: P2, rot: number, L = 120) => local(p, tip[0], tip[1], rot, () => {
  p.poly([[0, 0], [-7, -18], [-9, -L], [9, -L], [7, -18]], "#ffcf3a", 4);
  p.poly([[0, 0], [-7, -18], [7, -18]], "#f2d2a8", 3.5); p.dot(0, -3, 3, INK);
  p.poly(rrect(-9, -L - 14, 9, -L, 2), "#ff8a9a", 3.5);
});
export const drawNat = (p: Pen, s: NatS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, a = NAT_A, H = NAT_HEAD;
  // legs (mostly behind the desk)
  for (const sd of [-1, 1]) { limb(p, [[300 + sd * 54, 700], [300 + sd * 58, 940]], "#5a4a3e", 72, 5); p.ell(300 + sd * 66, 960, 52, 20, INK, 0); }
  // the tweed jacket body + mustard waistcoat + watch chain
  const tp = blobPts(300, 560, { a: 150, b: 200, nTop: 2.3, nBot: 2.4, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 44 }, 60);
  p.shadedFill(tp, JACKET, JACKET_DK, lt, 160, 0.4);
  p.clip(tp, () => {
    for (let i = 0; i < 14; i++) p.stroke([[160 + i * 20, 360], [150 + i * 20, 780]], 2.5, rgba("#4a3020", 0.25));
    const vest: P2[] = [[236, 380], [364, 380], [352, 740], [300, 770], [248, 740]];
    p.poly(vest, VEST, 4.5);
    for (let k = 0; k < 4; k++) p.dot(300, 470 + k * 60, 8, "#7a4a1a");
    p.stroke(thru([300, 560], [340, 600], [356, 560], 8), 4, GOLD);
    // lapels
    p.poly([[236, 380], [270, 380], [256, 560], [214, 470]], mul(JACKET, [1.08, 1.05, 1.05]), 4);
    p.poly([[364, 380], [330, 380], [344, 560], [386, 470]], mul(JACKET, [1.08, 1.05, 1.05]), 4);
  });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  // shirt collar + cravat
  p.poly(rrect(268, H[1] + 0.8 * a, 332, 400, 12), SKIN, 4.5);
  p.poly([[262, 374], [300, 396], [338, 374], [334, 404], [266, 404]], "#fffaf0", 4);
  p.poly([[284, 398], [316, 398], [324, 452], [300, 470], [276, 452]], CRAVAT, 4.5); p.ell(300, 400, 18, 12, mul(CRAVAT, [0.8, 0.8, 0.8]), 4);
  // the magnifier cord round his neck to the lens
  p.stroke(thru([262, 390], [s.lens[0] - 60, (390 + s.lens[1]) / 2], [s.lens[0] - 10, s.lens[1] + 0.9 * 34], 8), 3.5, "#3a2a20");
  const lensOnChest = !s.lensHeld;
  const lensR = 0.075 / 0.00216; // == story LENS_D / 2 at NAT_SC 1
  const drawLens = () => {
    // the handle (dark wood + brass ferrule) down-right from the rim
    local(p, s.lens[0], s.lens[1], 0.55, () => { p.poly(rrect(-11, lensR * 1.1, 11, lensR * 1.1 + 26, 3), GOLD, 4); p.poly(rrect(-13, lensR * 1.1 + 24, 13, lensR * 1.1 + 110, 12), "#5a3020", 4.5); });
    const g = p.g; g.save(); drawLensFace(g, s.lens[0], s.lens[1], lensR, { eye: s.lensEye, blink: s.blink }); g.restore();
  };
  if (lensOnChest) drawLens();
  // arms (holding: drawn with grips; null = hanging at his side)
  const side = (sd: number): NatArm => ({ gp: [300 + sd * 150, 700], hand: "rest", ex: -sd * 0.2, el: [300 + sd * 170, 560] });
  natArm(p, NAT_SH_L, s.L ?? side(-1), false, 1);
  // (qa) "mouth" = the pencil TUCKED BEHIND his screen-right ear (drawn under the head; it poked out of his beard in his teeth)
  if (s.pencil === "mouth") pencilAt(p, [H[0] + 0.86 * a, H[1] + 0.3 * a], 0.5, 118);
  // ---- the head ----
  local(p, H[0], H[1], 0, () => {
    for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.08 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.23 * a, SKIN, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55)); });
    const hp = blobPts(0, 0, headBlob(61, a, 0));
    p.shadedFill(hp, SKIN, mul(SKIN, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => { glow(p, 0.6 * a, 0.25 * a, 0.25 * a, "#ff8a8a", 0.35); glow(p, -0.6 * a, 0.25 * a, 0.25 * a, "#ff8a8a", 0.35); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, SKIN, s.lid, { nose: "#f29a8a", skipMouth: true, noBrow: true, noBlush: true });
    // the bushy, rounded brown-grey beard (short: jaw + chin) + a walrus moustache
    const beard = puffPts(0, 0.62 * a, 0.92 * a, 0.5 * a, 11, 17, 1.12);
    p.poly(beard, BEARD, 4.5);
    p.clip(beard, () => { for (let i = 0; i < 18; i++) p.stroke([[-0.8 * a + rnd(3, i) * 1.6 * a, 0.4 * a + rnd(4, i) * 0.5 * a], [-0.8 * a + rnd(3, i) * 1.6 * a + 6, 0.48 * a + rnd(4, i) * 0.5 * a]], 3, rgba(BEARD_DK, 0.6)); });
    // the mouth: a smile / a BEAMING open grin in the beard
    const bm = cl01(s.beam);
    if (bm > 0.5) { const m: P2[] = [...thru([-0.3 * a, 0.46 * a], [0, 0.48 * a], [0.3 * a, 0.46 * a], 8), ...thru([0.3 * a, 0.46 * a], [0, 0.78 * a], [-0.3 * a, 0.46 * a], 10).slice(1)]; p.poly(m, "#6a1a2a", 4); p.clip(m, () => p.poly([[-0.4 * a, 0.4 * a], [0.4 * a, 0.4 * a], [0.4 * a, 0.53 * a], [-0.4 * a, 0.53 * a]], WHITE, 0)); }
    else p.stroke(thru([-0.24 * a, 0.5 * a], [0, 0.6 * a], [0.24 * a, 0.5 * a], 6), 5);
    for (const sd of [-1, 1]) p.poly([[sd * 0.02 * a, 0.34 * a], [sd * 0.3 * a, 0.33 * a], [sd * 0.46 * a, 0.5 * a], [sd * 0.36 * a, 0.48 * a], [sd * 0.12 * a, 0.44 * a]], BEARD, 4);
    // the nose over the moustache
    p.ell(0, 0.22 * a, 0.14 * a, 0.12 * a, "#f29a8a", 4); p.dot(-0.04 * a, 0.18 * a, 3, rgba(WHITE, 0.8));
    // round gold spectacles
    for (const sd of [-1, 1]) p.ell(sd * 0.37 * a, -0.05 * a, 0.25 * a, 0.25 * a, rgba("#ffffff", 0.16), 0), p.arc(sd * 0.37 * a, -0.05 * a, 0.25 * a, 0.25 * a, 0, 360, 5, GOLD);
    p.stroke(thru([-0.12 * a, -0.06 * a], [0, -0.1 * a], [0.12 * a, -0.06 * a], 6), 4.5, GOLD);
    // big bushy brows (they climb when he beams)
    for (const sd of [-1, 1]) { const by = -0.4 * a - 0.08 * a * bm; p.poly(puffPts(sd * 0.38 * a, by, 0.24 * a, 0.08 * a, 7, 20 + sd, 1.15), "#a89888", 3.5); }
    // the pith helmet
    const dome: P2[] = [...thru([-0.98 * a, -0.42 * a], [-0.72 * a, -1.28 * a], [0, -1.42 * a], 10), ...thru([0, -1.42 * a], [0.72 * a, -1.28 * a], [0.98 * a, -0.42 * a], 10).slice(1)];
    p.ell(0, -0.42 * a, 1.32 * a, 0.2 * a, HELMET_DK, 5);
    p.poly(dome, HELMET, 5);
    p.clip(dome, () => { p.poly([[-1.1 * a, -0.62 * a], [1.1 * a, -0.62 * a], [1.1 * a, -0.48 * a], [-1.1 * a, -0.48 * a]], "#8a6a3a", 0); p.ell(-0.4 * a, -1.0 * a, 0.22 * a, 0.12 * a, rgba(WHITE, 0.55), 0); for (const x of [-0.5, 0, 0.5]) p.stroke(thru([x * a, -0.62 * a], [x * a * 0.8, -1.1 * a], [0, -1.42 * a], 8), 2.5, rgba(HELMET_DK, 0.8)); });
    p.ell(0, -1.44 * a, 0.09 * a, 0.05 * a, HELMET_DK, 3.5);
  });
  // the right arm (the writing / tapping / magnifier hand) over everything on this card
  natArm(p, NAT_SH_R, s.R ?? side(1), true, -1);
  if (s.pencil === "hand" && s.R) pencilAt(p, [s.R.gp[0] - 18, s.R.gp[1] + 22], -0.5, 110);
  if (!lensOnChest) { drawLens(); if (s.R) local(p, s.R.gp[0], s.R.gp[1], 0, () => p.ell(0, 0, 24, 20, SKIN, 4)); }
  p.ol = olS;
};

// ---------------- the NOTEBOOK (millimetres, y down, origin = the spread centre) ----------------
export type NoteS = { open: number; write: number; underline: number; tap: number; ph: number; light: number;
  /** the holding hand (left edge) + the writing hand's pencil tip (mm), or null */ holdL: P2 | null; tip: P2 | null };
/** the sketch's face centre + half-width (mm, relative to the spread centre): its screen-right cheek lands on story SKETCH_L */
export const SKETCH_FACE: P2 = [52, -72];
export const SKETCH_A = 65;
export const LABEL_Y: [number, number] = [52, 108];
const PAPER = "#fbf3dc", PAPER_DK = "#e8d8b0", LEATHER = "#7a3a22";
const graphite = "rgba(58,50,64,0.88)";
const wavy = (p: Pen, x0: number, x1: number, y: number, seed: number) => { const pts: P2[] = []; for (let x = x0; x <= x1; x += 6) pts.push([x, y + 1.6 * Math.sin(x * 0.2 + seed)]); p.stroke(pts, 2.2, "rgba(70,60,80,0.45)"); };
const sketch = (p: Pen) => {
  const [cx, cy] = SKETCH_FACE, a = SKETCH_A, g = p.g;
  // a pencil drawing of a blushing bean face (sketchy double lines), its red cheek = THE portal disc
  const hp = blobPts(cx, cy, headBlob(23, a, 0));
  for (const sd of [-1, 1]) p.ell(cx + sd * 0.98 * a, cy + 0.08 * a, 0.17 * a, 0.23 * a, null, 0), p.arc(cx + sd * 0.98 * a, cy + 0.08 * a, 0.17 * a, 0.23 * a, 0, 360, 2.4, graphite);
  drawCheekFace(g, cx + 0.427 * a, cy + 0.342 * a, 0.235 * a, { hatch: true });
  drawCheekFace(g, cx - 0.427 * a, cy + 0.342 * a, 0.235 * a, { hatch: true });
  p.stroke([...hp, hp[0]], 2.6, graphite);
  p.stroke(hp.map(([x, y]) => [cx + (x - cx) * 1.02 + 1.5, cy + (y - cy) * 1.02] as P2).slice(10, 40), 1.4, "rgba(58,50,64,0.45)");
  // hair scribble, closed happy-shy eyes, nose, a tiny wobbly smile
  const hair: P2[] = []; for (let i = 0; i <= 16; i++) { const u = i / 16; hair.push([cx - 0.95 * a + 1.9 * a * u, cy - 0.55 * a - 0.42 * a * Math.sin(u * Math.PI) + (i % 2 ? 6 : -4)]); }
  p.stroke(hair, 2.4, graphite);
  for (const sd of [-1, 1]) p.arc(cx + sd * 0.37 * a, cy - 0.02 * a, 0.14 * a, 0.1 * a, 200, 340, 2.6, graphite);
  p.arc(cx, cy + 0.2 * a, 0.08 * a, 0.06 * a, 0, 360, 2.2, graphite);
  p.stroke(thru([cx - 0.12 * a, cy + 0.5 * a], [cx, cy + 0.55 * a], [cx + 0.12 * a, cy + 0.48 * a], 6), 2.4, graphite);
  // little "heat" ticks round the cheeks
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) p.stroke([[cx + sd * (0.9 + 0.12 * i) * a, cy + (0.1 + 0.2 * i) * a], [cx + sd * (1.05 + 0.12 * i) * a, cy + (0.05 + 0.2 * i) * a]], 2, graphite);
};
const label = (p: Pen, wr: number) => {
  const g = p.g, lines: [string, number, number, number][] = [["MOST", LABEL_Y[0], 0, 0.42], ["HUMAN!", LABEL_Y[1], 0.48, 1]];
  g.save(); g.font = `bold 72px ${HAND_FONT}`; g.textAlign = "center"; g.textBaseline = "middle";
  for (const [txt, y, u0, u1] of lines) {
    const k = cl01((wr - u0) / (u1 - u0));
    if (k <= 0) continue;
    const w = g.measureText(txt).width;
    g.save(); g.beginPath(); g.rect(-w / 2 - 10, y - 50, (w + 20) * k, 100); g.clip();
    g.fillStyle = "rgba(48,36,56,0.95)"; g.fillText(txt, 0, y);
    g.lineWidth = 2.4; g.strokeStyle = "rgba(48,36,56,0.95)"; g.strokeText(txt, 0, y);
    g.restore();
  }
  g.restore();
};
/** the writing front (mm) at write progress w: where the pencil tip is */
export const writeTip = (w: number): P2 => {
  if (w < 0.45) { const k = cl01(w / 0.42); return [-80 + 160 * k, LABEL_Y[0] + 14 + (k * 20 % 10) - 5]; }
  const k = cl01((w - 0.48) / 0.52); return [-115 + 230 * k, LABEL_Y[1] + 14 + (k * 26 % 10) - 5];
};
export const underTip = (u: number): P2 => [-120 + 240 * (u < 0.5 ? u * 2 : (u - 0.5) * 2), LABEL_Y[1] + 38 + (u < 0.5 ? 0 : 9)];
export const drawNote = (p: Pen, s: NoteS) => {
  const olS = p.ol; p.ol = 3; const g = p.g, o = cl01(s.open);
  if (o < 0.5) {
    // closed: the leather cover (the right half folded over), a strap
    const w = 210, h = 300;
    p.poly(rrect(-w / 2, -h / 2, w / 2, h / 2, 10), LEATHER, 5);
    p.poly(rrect(-w / 2 + 12, -h / 2 + 12, w / 2 - 12, h / 2 - 12, 6), null, 2);
    p.poly(rrect(w / 2 - 40, -12, w / 2 + 6, 12, 4), "#4a2010", 3.5);
    p.ell(-30, -40, 50, 18, rgba(WHITE, 0.15), 0);
  } else {
    const W = 420 * (0.5 + 0.5 * cl01((o - 0.5) * 2)), H = 300, L = -W / 2, R = W / 2;
    p.poly(rrect(L - 10, -H / 2 - 10, R + 10, H / 2 + 10, 10), LEATHER, 5);
    // the two pages (a soft curl toward the gutter)
    const pg = (x0: number, x1: number) => { const pts = rrect(x0, -H / 2, x1, H / 2, 4); p.poly(pts, PAPER, 3); p.clip(pts, () => { const gr = g.createLinearGradient(x0 < 0 ? x1 - 30 : x0, 0, x0 < 0 ? x1 : x0 + 30, 0); gr.addColorStop(x0 < 0 ? 0 : 1, "rgba(200,170,120,0)"); gr.addColorStop(x0 < 0 ? 1 : 0, "rgba(200,170,120,0.45)"); g.fillStyle = gr; g.fillRect(x0, -H / 2, x1 - x0, H); for (let i = 0; i < 9; i++) p.stroke([[x0, -H / 2 + 30 + i * 30], [x1, -H / 2 + 30 + i * 30]], 1.2, "rgba(120,150,200,0.22)"); }); };
    pg(L, 0); pg(0, R);
    p.stroke([[0, -H / 2], [0, H / 2]], 3, PAPER_DK);
    if (o > 0.98) {
      // the left page: notes (wavy lines) + a beetle doodle + a tiny dog and chimp crossed out
      for (let i = 0; i < 3; i++) wavy(p, L + 22, -20, -120 + i * 20, i);
      local(p, L + 36, -118, 0, () => { p.ell(0, 0, 18, 24, null, 0); p.arc(0, 0, 18, 24, 0, 360, 2.2, graphite); p.stroke([[0, -24], [0, 24]], 1.8, graphite); for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) p.stroke([[sd * 16, -12 + k * 12], [sd * 30, -18 + k * 14]], 1.8, graphite); });
      for (const [x, lab] of [[-110, 0], [-60, 1]] as [number, number][]) local(p, x - 55, -50, 0, () => { p.arc(0, 0, 18, 16, 0, 360, 2.2, graphite); if (lab === 0) { p.arc(-16, 4, 6, 12, 0, 360, 2, graphite); p.arc(16, 4, 6, 12, 0, 360, 2, graphite); } else { p.arc(-19, 0, 7, 7, 0, 360, 2, graphite); p.arc(19, 0, 7, 7, 0, 360, 2, graphite); } p.stroke([[-24, -22], [24, 22]], 3, "rgba(190,30,40,0.8)"); p.stroke([[24, -22], [-24, 22]], 3, "rgba(190,30,40,0.8)"); });
      sketch(p);
      label(p, s.write);
      if (s.underline > 0.01) {
        const u = cl01(s.underline);
        p.stroke([[-120, LABEL_Y[1] + 38], [-120 + 240 * cl01(u * 2), LABEL_Y[1] + 38 + 2]], 6.5, "rgba(48,36,56,0.9)");   // (qa) thicker
        if (u > 0.5) p.stroke([[-114, LABEL_Y[1] + 49], [-114 + 232 * cl01((u - 0.5) * 2), LABEL_Y[1] + 48]], 6, "rgba(48,36,56,0.9)");
      }
    }
  }
  // the holding hand: fingers behind the page, the thumb over the left edge
  if (s.holdL) local(p, s.holdL[0], s.holdL[1], 0, () => { p.poly(rrect(-26, -40, 20, 40, 18), SKIN, 4); p.poly(rrect(4, -30, 44, -6, 12), SKIN, 4); });
  // the writing hand: a fist round the pencil, the tip ON the page (two drawings while writing: the tip jiggles)
  if (s.tip) {
    const t = s.tip, j = s.ph ? 1.5 : -1.5;
    local(p, t[0] + j, t[1], 0, () => {
      p.poly([[0, 0], [5, -12], [70, -82], [82, -70], [12, 6]], "#ffcf3a", 3); p.poly([[0, 0], [5, -12], [12, 6]], "#f2d2a8", 2.5); p.dot(1, 0, 2.2, INK);
      p.poly(rrect(32, -56, 112, 20, 30), SKIN, 4);
      for (let i = 0; i < 3; i++) p.arc(52 + i * 20, -6, 10, 8, 200, 340, 2.4, rgba(INK, 0.55));
      p.poly([[100, -46], [190, 40], [150, 90], [80, 10]], "#fffaf0", 4);
      p.poly([[130, -10], [260, 120], [200, 180], [100, 40]], JACKET, 4);
    });
  }
  p.ol = olS;
};
/** the paper + the pencil sketch round the sketch's cheek (millimetres, notebook coords): fx's crisp SKETCHPORT card */
export const sketchPatch = (p: Pen, x0: number, y0: number, x1: number, y1: number) => {
  const olS = p.ol; p.ol = 3;
  p.poly([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], PAPER, 0);
  for (let i = 0; i < 9; i++) { const y = -120 + i * 30; if (y > y0 && y < y1) p.stroke([[x0, y], [x1, y]], 1.2, "rgba(120,150,200,0.22)"); }
  sketch(p);
  p.ol = olS;
};
