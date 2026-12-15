// OWNER: agent c (cast + fx). (copied from blind cast_bsc.ts for "Nose Hum": the singer + the nose bean; + phones / tux / quiff)
// The supporting cast of "Blind Spot" (Canvas2D, ink outlines; one parametric little bean in the crew style
// (cast_crew: round head, BIG eyes, cast_kit face() expressions) so the fixer, the projectionist, the crew and the painter share ONE
// drawing language, + the tiny SENSOR BEANS):
//   mini       a little bean: hat ("hard" hard hat | "cap" | "visor" eyeshade | "beret" | "none"), outfit ("overalls" + optional TOOL BELT
//              | "cardigan" over a shirt | "smock" with paint splats), standing / tiptoe / wind-up / flying KICK / hop / SEATED, a lean,
//              a 3/4 turn, a BACK view (seen from behind over the seat backs), two arms (wrist + elbow from mArm: the palm lands EXACTLY
//              on a target, the hand axis aimed so a held prop's tip lands EXACTLY on its target) with held props drawn IN the hand.
//   props      the NO SENSORS cardboard sign (held overhead), a popcorn tub, the GIANT EYEDROPPER (glass fills with the awning stripes
//              then sky blue), the big BRUSH (paint on its bristles), the PALETTE (paint blobs, the thumb through its hole).
//   sensorBean a tiny light-sensor bean: ROD (slim, violet) or CONE (round, red / green / blue overalls) holding up its light DISH on a
//              stick, idle dish wobble, the PEEK (leans in, curious).
// Design units: 600 x 1000, centre x 300, soles y 975 (cast.ts scales the card; `kz` draws the figure kz x smaller inside a kz x bigger
// card so big props / reaches never touch the canvas edge).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, alpha, thru, mixP, SH_SKIN, SH_HAIR, HAND_WRIST, drawHand, HandK, FaceS, face, cl01, lerp, glow, ellPts, rnd } from "./cast_kit";
import { letter as fxLetter, HAND as HANDFONT } from "./fx_draw";
const BS_PAL = {
  awningA: "#e0303a", awningB: "#fff4dc", sky: "#8ac0f0", skyHi: "#c8e4ff", rod: "#7a6ad8", coneR: "#ff6a5a", coneG: "#5ad06a", coneB: "#5a8aff",
  dish: "#f4f0e8", palette: "#d8a868",
};

const TAU = Math.PI * 2;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
export const MINI_HEAD: P2 = [300, 466];
export const MINI_A = 106;
export const MINI_SR: P2 = [212, 608], MINI_SL: P2 = [388, 608];
export const M_L1 = 96, M_L2 = 92, M_HK = 0.34, M_PALM = HAND_WRIST * 0.8 * 0.34;
export const MINI_SKIN = "#ffd2b8";
const TEE_W = "#f8f4ee", BOOT = "#6a3a22", BOOT_DK = "#2a1a12";

// ---------------- arms ----------------
/** a held prop: drawn at the palm in the hand's frame (fingers toward -y); `front` = over the hand (else under it) */
export type Prop = { draw: (p: Pen) => void; front?: boolean; /** the prop's draw state (for the card key) */ id?: string };
export type MArm = { wr: P2; el: P2; hand: HandK; ex: number; prop?: Prop; k?: number };
export const ik2 = (sh: P2, wr: P2, sd: number, l1 = M_L1, l2 = M_L2): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 0.5), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [[sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], [sh[0] + ux * d, sh[1] + uy * d]];
};
/** an arm whose PALM lands EXACTLY on `palm` with the hand axis at angle `an` (0 = fingers up, + = toward screen-right); the arm
 *  stretches (cartoon) if the wrist is out of reach; sd = the elbow's bend side; k = the hand scale (x M_HK) */
export const mArm = (sh: P2, palm: P2, an: number, sd: number, hand: HandK, prop?: Prop, k = 1): MArm => {
  const pl = M_PALM * k, wr: P2 = [palm[0] - Math.sin(an) * pl, palm[1] + Math.cos(an) * pl];
  const d = Math.hypot(wr[0] - sh[0], wr[1] - sh[1]), st = Math.max(1, d / (M_L1 + M_L2 - 1));
  const [el] = ik2(sh, wr, sd, M_L1 * st, M_L2 * st);
  return { el, wr, hand, ex: an - Math.atan2(wr[0] - el[0], -(wr[1] - el[1])), prop, k };
};
export const palmOf = (A: MArm): P2 => { const an = Math.atan2(A.wr[0] - A.el[0], -(A.wr[1] - A.el[1])) + A.ex, pl = M_PALM * (A.k ?? 1); return [A.wr[0] + Math.sin(an) * pl, A.wr[1] - Math.cos(an) * pl]; };
export const armDraw = (p: Pen, sh: P2, A: MArm, mirror: boolean, skin: string, sleeve: string, sleeveLen = 0.5) => {
  limb(p, [sh, A.el, A.wr], skin, 34, 5);
  if (sleeveLen > 0) limb(p, [sh, mixP(sh, A.el, sleeveLen)], sleeve, 50, 5);
  const an = Math.atan2(A.wr[0] - A.el[0], -(A.wr[1] - A.el[1])) + A.ex, pl = M_PALM * (A.k ?? 1), palm: P2 = [A.wr[0] + Math.sin(an) * pl, A.wr[1] - Math.cos(an) * pl];
  if (A.prop && !A.prop.front) local(p, palm[0], palm[1], an, () => A.prop!.draw(p));
  local(p, A.wr[0], A.wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand, skin, mirror)), M_HK * (A.k ?? 1));
  if (A.prop && A.prop.front) local(p, palm[0], palm[1], an, () => A.prop!.draw(p));
};

// ---------------- props (palm-local: fingers toward -y) ----------------
/** THE NO SENSORS SIGN (centred on 0,0; w x h units): hand-lettered cardboard, two lines */
export const noSensorsSign = (p: Pen, w: number, h: number) => {
  const pts: P2[] = [];
  const n = 36;
  for (let i = 0; i < n; i++) {
    const t = i / n, j = (rnd(17, i) - 0.5) * 6;
    if (t < 0.25) pts.push([-w / 2 + w * t * 4, -h / 2 + j]); else if (t < 0.5) pts.push([w / 2 + j, -h / 2 + h * (t - 0.25) * 4]);
    else if (t < 0.75) pts.push([w / 2 - w * (t - 0.5) * 4, h / 2 + j]); else pts.push([-w / 2 + j, h / 2 - h * (t - 0.75) * 4]);
  }
  p.poly(pts.map(([x, y]) => [x + 8, y + 10] as P2), rgba(INK, 0.25), 0);
  p.poly(pts, "#e0b878", 7);
  p.clip(pts, () => { for (let i = 0; i < 7; i++) p.stroke([[-w / 2, -h / 2 + (i + 0.5) * h / 7], [w / 2, -h / 2 + (i + 0.5) * h / 7 + 4]], 2.5, rgba("#a8783a", 0.35)); p.poly(rrect(-w / 2 + 6, -h / 2 + 4, w / 2 - 6, -h / 2 + 18, 4), rgba(WHITE, 0.22), 0); });
  // (QA-B fix 4) bigger lettering: both lines >= 6 % of the frame height in C5wall (the board grew to 780 x 360 in cast.ts)
  fxLetter(p, "NO", 0, -h * 0.24, h * 0.44, "#e0242a", h * 0.05, 0, w * 0.9, HANDFONT);
  fxLetter(p, "SENSORS", 0, h * 0.21, h * 0.46, INK, 0, 0, w * 0.95, HANDFONT);
};
/** a popcorn tub (palm at the tub's side) */
export const popcorn = (p: Pen, eat = 0) => {
  const tub: P2[] = [[-46, -70], [46, -70], [36, 40], [-36, 40]];
  for (let i = 0; i < 9; i++) p.ell(-40 + i * 10, -74 - 10 * Math.sin(i * 1.7) - 6 * (1 - eat), 13, 11, i % 3 ? "#fff6d8" : "#ffe8a0", 2.5);
  p.poly(tub, WHITE, 4.5);
  p.clip(tub, () => { for (let i = 0; i < 4; i++) p.poly([[-46 + i * 26, -72], [-34 + i * 26, -72], [-28 + i * 22, 42], [-40 + i * 22, 42]], "#e0303a", 0); });
  p.poly(tub, null, 4.5);
};
/** THE GIANT EYEDROPPER: held by its red bulb (the palm), the glass tube runs `len` units along -y to the tip; fill = [stripes 0..1,
 *  sky 0..1] (the stripes enter first, from the tip), squeeze 0..1 squashes the bulb */
export const DROPPER_BULB = 34;
export const eyedropper = (p: Pen, len: number, fillS: number, fillK: number, squeeze: number, ph: number) => {
  // a TELESCOPING glass pipette: the wide barrel (fixed) + a slimmer inner tube that slides out to the tip (chrome collar between)
  const gw = 26, g0 = -DROPPER_BULB - 6, bar = Math.min(len - 90, 300), g1 = g0 - bar, iw = 17, tipY = -len;
  p.ell(0, 0, 40 * (1 + 0.25 * squeeze), 52 * (1 - 0.3 * squeeze), "#e0303a", 5); p.ell(-12, -14, 10, 14, rgba(WHITE, 0.5), 0);
  p.poly(rrect(-30, g0 - 14, 30, g0 + 6, 6), "#b8b8c8", 4);
  const inner: P2[] = [[-iw, g1 + 10], [iw, g1 + 10], [iw, tipY + 60], [6, tipY + 4], [-6, tipY + 4], [-iw, tipY + 60]];
  const barrel: P2[] = rrect(-gw, g1, gw, g0, 6);
  // contents (from the tip upward): stripes (red / cream bands) then sky; drawn through both tubes
  const fill = (shape: P2[]) => p.clip(shape, () => {
    const total = g0 - tipY, sH = 0.5 * total * cl01(fillS), kH = 0.42 * total * cl01(fillK), y0 = tipY + 4;
    if (sH > 1) for (let i = 0; i * 22 < sH + 22; i++) p.poly(rrect(-gw - 2, y0 + i * 22, gw + 2, Math.min(y0 + sH, y0 + i * 22 + 22), 0), i % 2 ? BS_PAL.awningB : BS_PAL.awningA, 0);
    if (kH > 1) { p.poly(rrect(-gw - 2, y0 + sH, gw + 2, y0 + sH + kH, 0), BS_PAL.sky, 0); p.poly(rrect(-gw - 2, y0 + sH, gw + 2, y0 + sH + 8, 0), BS_PAL.skyHi, 0); }
  });
  for (const [shape, w] of [[inner, iw], [barrel, gw]] as [P2[], number][]) {
    p.poly(shape, rgba("#e8f8ff", 0.7), 0); fill(shape);
    p.clip(shape, () => p.poly(rrect(-w + 5, Math.min(g0, tipY + 60), -w + 12, g0, 4), rgba(WHITE, 0.7), 0));
    p.poly(shape, null, 5);
  }
  for (let i = 1; i < 5; i++) p.stroke([[gw - 12, g0 - bar * i / 5], [gw, g0 - bar * i / 5]], 2.4, rgba(INK, 0.5));
  p.poly(rrect(-gw - 4, g1 - 6, gw + 4, g1 + 14, 5), "#c8ccd8", 4); p.stroke([[-gw + 2, g1 + 4], [gw - 2, g1 + 4]], 2.5, rgba(WHITE, 0.7));
  void ph;
};
/** THE BRUSH: held at the palm, the handle runs `len` units along -y; bristles at the tip loaded with `col` (tip point = (0,-len)) */
export const bigBrush = (p: Pen, len: number, col: string, wet = 1, bend = 0) => {
  p.poly(rrect(-11, -len + 120, 11, 60, 10), "#c8925a", 4.5);
  p.poly(rrect(-15, -len + 84, 15, -len + 128, 4), "#c8ccd8", 4.5);
  p.stroke([[-15, -len + 100], [15, -len + 100]], 3, rgba(INK, 0.5));
  const br: P2[] = [[-17, -len + 86], [17, -len + 86], [16 + bend * 10, -len + 34], [6 + bend * 18, -len + 4], [-6 + bend * 18, -len + 4], [-16 + bend * 10, -len + 34]];
  p.poly(br, "#e8d8b8", 4.5);
  if (wet > 0.02) p.clip(br, () => p.poly(rrect(-30, -len - 10, 40, -len + 52, 6), col, 0));
  p.poly(br, null, 4.5);
};
/** THE PALETTE (centre ~ the palm, the thumb through its hole): wood + paint blobs (+ the mixed sky / stripe blobs from the dropper) */
export const palette = (p: Pen, mixK: number, ph: number) => {
  const pts: P2[] = [];
  for (let i = 0; i < 40; i++) { const t = (i / 40) * TAU, r = 1 + 0.12 * Math.cos(2 * t + 0.5); pts.push([Math.cos(t) * 118 * r, -30 + Math.sin(t) * 78 * r]); }
  p.poly(pts, BS_PAL.palette, 5);
  p.ell(-58, -8, 18, 14, mul(BS_PAL.palette, [0.6, 0.55, 0.5]), 3.5);
  const blobs: [number, number, string][] = [[-10, -78, "#e0303a"], [40, -80, "#fff4dc"], [82, -48, "#6aaee8"], [70, 8, "#ffd23a"], [20, 20, "#7ad08a"]];
  for (const [x, y, c] of blobs) p.ell(x, y, 17, 13, c, 3);
  if (mixK > 0.02) local(p, -30, -40, 0, () => {
    p.ell(0, 0, 26, 18, BS_PAL.sky, 3); p.ell(-34, 26, 22, 15, BS_PAL.awningA, 3); p.ell(-14, 30, 10, 8, BS_PAL.awningB, 2);
    p.stroke(thru([-40, 10], [-10, ph ? 16 : 4], [20, 4], 8), 4, rgba(WHITE, 0.6));
  }, mixK);
};

// ---------------- the little bean ----------------
export type MiniS = {
  light: number; ph: number; lid: number; face: FaceS; skin?: string;
  hat: "hard" | "cap" | "visor" | "beret" | "none"; hatCol: string; hatDk: string; hair?: string;
  outfit: "overalls" | "cardigan" | "smock" | "tux"; col: string; dk: string; belt?: boolean;
  /** (hum) big radio HEADPHONES over the head 0/1, a slicked QUIFF on top 0/1, a tiny red SCARF (the germ's style) */ phones?: number; quiff?: number;
  /** whole-body lean about the soles (rad, + = top toward screen-right) */ lean: number; bob: number; squash: number; tilt: number;
  /** -1..1 a 3/4 turn of the face toward screen +-x */ turn: number; /** 0/1 seen from behind */ back: number;
  legs: "stand" | "tiptoe" | "wind" | "kick" | "seat"; /** 0..1 the pose amount for wind / kick */ legK: number;
  R: MArm; L: MArm; /** draw these arms behind the body (a back view) */ armsBehind?: boolean;
  sweat: number; kz?: number; dx?: number;
  /** an overhead prop drawn BEHIND the head (the NO SENSORS sign): centre (units) + scale */ over?: { c: P2; k: number; w: number; h: number; front?: boolean };
};
const boot = (p: Pen, c: P2, sd: number, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.poly(rrect(-40 + sd * 8, -34, 40 + sd * 8, 4, 16), BOOT, 5);
  p.poly(rrect(-42 + sd * 8, -4, 42 + sd * 8, 10, 5), BOOT_DK, 4);
});
const hat = (p: Pen, s: MiniS, a: number, sh: number) => {
  const lt = s.light;
  if (s.hat === "hard") {
    const hh: P2[] = [...thru([-1.0 * a, -0.46 * a], [-0.92 * a, -1.38 * a], [0, -1.46 * a], 10), ...thru([0, -1.46 * a], [0.92 * a, -1.38 * a], [1.0 * a, -0.46 * a], 10).slice(1)];
    p.gradFill(hh, s.hatCol, s.hatDk, lt, 0.35); p.poly(hh, null, 5);
    p.poly(rrect(-1.2 * a + sh * 0.2 * a, -0.56 * a, 1.2 * a + sh * 0.2 * a, -0.4 * a, 0.08 * a), s.hatCol, 5);
    p.stroke([[0, -1.44 * a], [0, -0.56 * a]], 5, rgba(INK, 0.45));
    p.ell(-0.45 * a, -1.08 * a, 0.18 * a, 0.08 * a, rgba(WHITE, 0.6), 0, 0, 360, -0.5);
  } else if (s.hat === "cap") {
    const cp: P2[] = [...thru([-0.98 * a, -0.4 * a], [-0.9 * a, -1.3 * a], [0, -1.36 * a], 10), ...thru([0, -1.36 * a], [0.9 * a, -1.3 * a], [0.98 * a, -0.4 * a], 10).slice(1)];
    p.gradFill(cp, s.hatCol, s.hatDk, lt, 0.35); p.poly(cp, null, 5);
    if (!s.back) { const bx = sh * 0.5 * a; p.poly([[bx - 0.7 * a, -0.46 * a], [bx + 0.7 * a, -0.46 * a], [bx + 0.62 * a, -0.22 * a], [bx - 0.62 * a, -0.22 * a]], s.hatDk, 5); }
    p.dot(0, -1.3 * a, 0.08 * a, s.hatDk);
    p.ell(0, -0.95 * a, 0.2 * a, 0.16 * a, WHITE, 3.5); p.poly(rrect(-0.08 * a, -1.0 * a, 0.08 * a, -0.9 * a, 0.03 * a), s.hatCol, 0);   // a little wrench badge (generic)
  } else if (s.hat === "visor") {
    const hr = s.hair ?? "#5a4a3a";
    const top: P2[] = [...thru([-0.98 * a, -0.3 * a], [-0.86 * a, -1.06 * a], [0, -1.12 * a], 10), ...thru([0, -1.12 * a], [0.86 * a, -1.06 * a], [0.98 * a, -0.3 * a], 10).slice(1), [0.7 * a, -0.6 * a], [-0.7 * a, -0.6 * a]];
    p.gradFill(top, hr, mul(hr, SH_HAIR), lt, 0.3); p.poly(top, null, 5);
    p.poly(rrect(-1.02 * a, -0.74 * a, 1.02 * a, -0.6 * a, 0.05 * a), "#2a2a3a", 4.5);
    if (!s.back) { const bx = sh * 0.45 * a; const vz: P2[] = [[bx - 0.78 * a, -0.66 * a], [bx + 0.78 * a, -0.66 * a], [bx + 0.98 * a, -0.34 * a], [bx - 0.98 * a, -0.34 * a]]; p.poly(vz, rgba("#3ac87a", 0.85), 5); p.stroke([[bx - 0.8 * a, -0.4 * a], [bx + 0.8 * a, -0.4 * a]], 3, rgba(WHITE, 0.35)); }
  } else if (s.hat === "beret") {
    const hr = s.hair ?? "#3a2a22";
    p.poly([...thru([-0.96 * a, -0.2 * a], [-0.9 * a, -0.8 * a], [-0.5 * a, -0.86 * a], 8), [0.5 * a, -0.86 * a], ...thru([0.5 * a, -0.86 * a], [0.9 * a, -0.8 * a], [0.96 * a, -0.2 * a], 8).slice(1)], hr, 4.5);
    const b: P2[] = ellPts(0.12 * a, -1.0 * a, 1.08 * a, 0.36 * a, 40, -0.18);
    p.gradFill(b, s.hatCol, s.hatDk, lt, 0.35); p.poly(b, null, 5);
    p.stroke([[0.1 * a, -1.34 * a], [0.16 * a, -1.5 * a]], 7, INK); p.stroke([[0.1 * a, -1.34 * a], [0.16 * a, -1.5 * a]], 3, s.hatCol);
  } else {
    const hr = s.hair ?? "#5a3a2a";
    p.poly([...thru([-0.98 * a, -0.2 * a], [-0.86 * a, -1.06 * a], [0, -1.1 * a], 10), ...thru([0, -1.1 * a], [0.86 * a, -1.06 * a], [0.98 * a, -0.2 * a], 10).slice(1), [0.5 * a, -0.56 * a], [-0.5 * a, -0.56 * a]], hr, 5);
  }
};
const miniHead = (p: Pen, s: MiniS) => {
  const a = MINI_A, lt = s.light, skin = s.skin ?? MINI_SKIN, sh = s.back ? 0 : 0.55 * s.turn;
  local(p, MINI_HEAD[0], MINI_HEAD[1] + s.bob * 0.6 + 14 * s.squash, s.tilt, () => {
    for (const sd of [-1, 1]) { if (!s.back && sd * s.turn < -0.5) continue; local(p, sd * 0.97 * a - 0.25 * sh * a, 0.1 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.22 * a, skin, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3, rgba(INK, 0.5)); }); }
    const hp = blobPts(0, 0, headBlob(41, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (s.back) {
      const hr = s.hat === "beret" ? (s.hair ?? "#3a2a22") : s.hat === "visor" ? (s.hair ?? "#5a4a3a") : (s.hair ?? "#5a3a2a");
      p.clip(hp, () => { p.poly([[-1.2 * a, -1.4 * a], [1.2 * a, -1.4 * a], [1.2 * a, 0.25 * a], ...thru([1.0 * a, 0.25 * a], [0, 0.42 * a], [-1.0 * a, 0.25 * a], 10), [-1.2 * a, 0.25 * a]], hr, 0); p.stroke(thru([-1.0 * a, 0.25 * a], [0, 0.42 * a], [1.0 * a, 0.25 * a], 10), 4.5, INK); });
    }
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (!s.back) face(p, s.face, a, skin, s.lid, { nose: "#ff8a9a", shift: sh, browW: 1.2 });
    hat(p, s, a, sh);
    if (s.quiff && s.hat === "none" && !s.back) {
      const hr = s.hair ?? "#5a3a2a";
      const qf: P2[] = [...thru([-0.62 * a + sh * 0.3 * a, -0.86 * a], [-0.1 * a, -1.42 * a], [0.78 * a + sh * 0.3 * a, -1.22 * a], 12), ...thru([0.78 * a + sh * 0.3 * a, -1.22 * a], [0.3 * a, -1.02 * a], [0.5 * a, -0.8 * a], 8).slice(1)];
      p.gradFill(qf, hr, mul(hr, SH_HAIR), lt, 0.3); p.poly(qf, null, 5);
      p.stroke(thru([-0.3 * a, -1.0 * a], [0.1 * a, -1.26 * a], [0.56 * a, -1.16 * a], 8), 3.5, rgba(WHITE, 0.35));
    }
    if (s.phones) {
      p.stroke(thru([-1.02 * a, -0.1 * a], [0, -1.36 * a], [1.02 * a, -0.1 * a], 16), 26, INK);
      p.stroke(thru([-1.02 * a, -0.1 * a], [0, -1.36 * a], [1.02 * a, -0.1 * a], 16), 15, "#3a3a4a");
      for (const sd of [-1, 1]) {
        if (!s.back && sd * s.turn < -0.6) continue;
        local(p, sd * 1.02 * a - 0.25 * sh * a, 0.06 * a, 0, () => { p.poly(rrect(-0.22 * a, -0.3 * a, 0.22 * a, 0.3 * a, 0.12 * a), "#e0303a", 5); p.ell(0, 0, 0.1 * a, 0.18 * a, mul("#e0303a", [0.7, 0.6, 0.6]), 0); });
      }
    }
    if (s.sweat > 0.05 && !s.back) for (const [x, y, r] of (s.ph ? [[-1.22, -0.3, -0.6], [1.26, -0.12, 0.6]] : [[-1.3, -0.1, -0.7], [1.18, -0.36, 0.5]]) as [number, number, number][])
      local(p, x * a, y * a, r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.13 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, s.sweat);
  });
};
const outfit = (p: Pen, s: MiniS, ty: number) => {
  const lt = s.light, sq = s.squash, bx = 300 + 30 * s.turn * (s.back ? 0 : 1);
  const tp = blobPts(300, ty, { a: 104 * (1 + 0.12 * sq) * (1 - 0.12 * Math.abs(s.turn)), b: 116 * (1 - 0.1 * sq), nTop: 2.1, nBot: 2.5, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 63 }, 60);
  if (s.outfit === "overalls") {
    p.shadedFill(tp, s.col, s.dk, lt, 110, 0.4);
    p.clip(tp, () => {
      if (!s.back) { p.poly(rrect(bx - 58, ty - 104, bx + 58, ty + 10, 12), mul(s.col, [1.08, 1.06, 1.06]), 4.5); p.poly(rrect(bx - 30, ty - 70, bx + 30, ty - 26, 8), mul(s.col, [0.9, 0.9, 0.92]), 3.5); }
      else for (const sd of [-1, 1]) p.stroke([[300 + sd * 40, ty - 110], [300 + sd * 20, ty + 10]], 16, mul(s.col, [0.9, 0.9, 0.92]));
      p.stroke([[300, ty + 20], [300, ty + 130]], 4, rgba(INK, 0.3));
    });
    p.inkRing(tp, 5, thickAngle(lt), 0.4);
    for (const sd of [-1, 1]) { p.poly([[300 + sd * 50, ty - 100], [300 + sd * 30, ty - 100], [300 + sd * 78, ty - 150], [300 + sd * 102, ty - 140]], s.col, 4.5); if (!s.back) p.dot(300 + sd * 48, ty - 92, 8, "#ffd23a"); }
    if (s.belt) {
      p.poly(rrect(190, ty + 28, 410, ty + 52, 6), "#6a4a2a", 4.5); p.poly(rrect(286, ty + 26, 314, ty + 54, 4), "#ffd23a", 3.5);
      if (!s.back) { p.poly(rrect(206, ty + 40, 246, ty + 86, 6), "#8a5a2a", 4); p.poly(rrect(214, ty + 18, 222, ty + 46, 2), "#c8ccd8", 3); p.ell(218, ty + 16, 9, 7, "#c8ccd8", 3);
        p.poly(rrect(352, ty + 40, 392, ty + 84, 6), "#8a5a2a", 4); p.poly(rrect(366, ty + 8, 376, ty + 46, 2), "#e0303a", 3); }
    }
  } else if (s.outfit === "cardigan") {
    p.shadedFill(tp, s.col, s.dk, lt, 110, 0.4);
    p.clip(tp, () => {
      if (!s.back) {
        p.poly([[bx - 34, ty - 120], [bx + 34, ty - 120], [bx + 10, ty + 140], [bx - 10, ty + 140]], "#f4f0e6", 4);
        p.poly([[bx - 18, ty - 118], [bx + 18, ty - 118], [bx, ty - 70]], "#3a5ab8", 3);   // a little bow tie stand-in: a navy tie knot
        p.poly([[bx - 8, ty - 80], [bx + 8, ty - 80], [bx + 12, ty - 10], [bx, ty + 4], [bx - 12, ty - 10]], "#3a5ab8", 3);
        for (let i = 0; i < 3; i++) p.dot(bx + 44, ty - 50 + i * 40, 6, "#f4e0b0");
      }
      for (let i = 0; i < 5; i++) p.stroke([[190, ty - 60 + i * 34], [410, ty - 60 + i * 34]], 2.5, rgba(INK, 0.12));
    });
    p.inkRing(tp, 5, thickAngle(lt), 0.4);
  } else if (s.outfit === "tux") {
    // the SINGER's little concert tux: a dark jacket, the white shirt front, a big red BOW TIE
    p.shadedFill(tp, s.col, s.dk, lt, 110, 0.4);
    p.clip(tp, () => {
      if (!s.back) {
        p.poly([[bx - 46, ty - 120], [bx + 46, ty - 120], [bx + 14, ty + 150], [bx - 14, ty + 150]], "#fbf8f2", 4);
        for (let i = 0; i < 3; i++) p.dot(bx, ty - 40 + i * 36, 6, INK);
        for (const sd of [-1, 1]) p.poly([[bx + sd * 46, ty - 120], [bx + sd * 20, ty + 40], [bx + sd * 64, ty - 100]], mul(s.col, [1.25, 1.25, 1.3]), 3.5);
      }
    });
    p.inkRing(tp, 5, thickAngle(lt), 0.4);
    if (!s.back) { for (const sd of [-1, 1]) p.poly([[bx, ty - 110], [bx + sd * 44, ty - 134], [bx + sd * 44, ty - 84]], "#e0243a", 4.5); p.ell(bx, ty - 109, 12, 11, "#b81a2a", 3.5); }
  } else {
    // the painter's cream SMOCK (paint splats), a big floppy collar bow
    p.shadedFill(tp, s.col, s.dk, lt, 110, 0.4);
    p.clip(tp, () => { const sp: [number, number, number, string][] = [[240, -40, 14, "#e0303a"], [350, 10, 11, "#6aaee8"], [280, 60, 9, "#ffd23a"], [370, -70, 8, "#7ad08a"], [230, 40, 7, "#6aaee8"]]; for (const [x, y, r, c] of sp) { p.ell(x, ty + y, r, r * 0.8, c, 0); p.dot(x + r * 1.3, ty + y - r, r * 0.35, c); } p.stroke([[300, ty - 60], [300, ty + 130]], 3, rgba(INK, 0.2)); });
    p.inkRing(tp, 5, thickAngle(lt), 0.4);
    if (!s.back) { for (const sd of [-1, 1]) p.poly([[bx, ty - 108], [bx + sd * 50, ty - 130], [bx + sd * 46, ty - 82]], "#e0303a", 4); p.ell(bx, ty - 106, 13, 11, "#c81e2a", 3.5); }
  }
};
export const miniDraw = (p: Pen, s: MiniS) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g, kz = s.kz ?? 1, skin = s.skin ?? MINI_SKIN, sq = s.squash;
  g.save();
  if (kz !== 1) { g.translate(300, 975); g.scale(1 / kz, 1 / kz); g.translate(-300, -975); }
  g.translate(s.dx ?? 0, 0); g.translate(300, 975); g.rotate(s.lean); g.translate(-300, -975);
  const seat = s.legs === "seat";
  const hipY = seat ? 760 : 800 + 30 * sq + s.bob;
  // ---- legs ----
  if (seat) {
    // seated: the thighs come toward the lens (round knees), the shins hang to the floor
    for (const sd of [-1, 1]) {
      if (!s.back) { limb(p, [[300 + sd * 46, hipY], [300 + sd * 58, 900], [300 + sd * 60, 942]], s.outfit === "overalls" ? s.col : "#4a4a6a", 70, 5); p.ell(300 + sd * 54, hipY + 40, 44, 40, s.outfit === "overalls" ? s.col : "#4a4a6a", 5); boot(p, [300 + sd * 60, 966], sd); }
    }
  } else for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 42, hipY];
    let knee: P2 = [300 + sd * 46 * (1 + 0.3 * sq), hipY + 80 * (1 - 0.3 * sq)], foot: P2 = [300 + sd * 46 * (1 + 0.3 * sq), 940], rot = 0;
    const lc = s.outfit === "overalls" ? s.col : s.outfit === "smock" ? "#4a5a8a" : "#5a5a70";
    if (s.legs === "tiptoe") { foot = [foot[0], 930]; rot = sd * 0.1; }
    if (s.legs === "wind" && sd > 0) { const k = sm(s.legK); knee = mixP(knee, [300 + 30, hipY + 70], k); foot = mixP(foot, [300 - 40, 900], k); rot = 0.5 * k; }
    if (s.legs === "kick" && sd > 0) { const k = sm(s.legK); knee = mixP(knee, [300 + 120, hipY - 30], k); foot = mixP(foot, [300 + 200, hipY - 90], k); rot = -1.4 * k; }
    if (s.legs === "kick" && sd < 0) { const k = sm(s.legK); knee = mixP(knee, [300 - 70, hipY + 64], k); foot = mixP(foot, [300 - 60, 930], k); rot = 0.3 * k; }
    limb(p, [hip, knee, foot], lc, 74, 5);
    boot(p, [foot[0], foot[1] + 28], sd, rot);
  }
  // ---- the overhead prop (behind the head + body) ----
  const drawOver = () => { if (s.over && s.over.k > 0.01) local(p, s.over.c[0], s.over.c[1], 0, () => noSensorsSign(p, s.over!.w, s.over!.h), s.over.k); };
  if (!s.over?.front) drawOver();
  // ---- torso, arms, head ----
  const ty = (seat ? 660 : 700 + 22 * sq) + s.bob;
  for (const sd of [-1, 1]) p.ell(300 + sd * 82 + 10 * s.turn, (seat ? 572 : 612) + s.bob + 14 * sq, 46, 34, s.outfit === "overalls" ? TEE_W : s.col, 5);
  const sr: P2 = [MINI_SR[0] + 10 * s.turn, MINI_SR[1] + s.bob + 14 * sq - (seat ? 40 : 0)], sl: P2 = [MINI_SL[0] + 10 * s.turn, MINI_SL[1] + s.bob + 14 * sq - (seat ? 40 : 0)];
  const sleeve = s.outfit === "overalls" ? TEE_W : s.col, sleeveLen = s.outfit === "overalls" ? 0.5 : 0.9;
  if (s.armsBehind) { armDraw(p, sr, s.R, false, skin, sleeve, sleeveLen); armDraw(p, sl, s.L, true, skin, sleeve, sleeveLen); }
  g.save(); if (seat) g.translate(0, -40);
  outfit(p, s, ty + (seat ? 40 : 0) - (seat ? 40 : 0));
  miniHead(p, s);
  g.restore();
  if (s.over?.front) drawOver(); // (QA fix B12) a sign held IN FRONT of the chest (under the chin, the hands on its top corners)
  if (!s.armsBehind) { armDraw(p, sr, s.R, false, skin, sleeve, sleeveLen); armDraw(p, sl, s.L, true, skin, sleeve, sleeveLen); }
  g.restore();
  p.ol = olS;
};
/** the resting arms (hands at the hips) */
export const restR = (): MArm => ({ el: [176, 700], wr: [196, 780], hand: "rest", ex: 0.25 });
export const restL = (): MArm => ({ el: [424, 700], wr: [404, 780], hand: "rest", ex: -0.25 });
/** a design point on the drawn figure (after kz / dx / lean) -> card units */
export const miniPt = (s: { kz?: number; dx?: number; lean: number }, q: P2): P2 => {
  const kz = s.kz ?? 1, c = Math.cos(s.lean), sn = Math.sin(s.lean), x = q[0] - 300, y = q[1] - 975;
  const rx = x * c - y * sn + (s.dx ?? 0), ry = x * sn + y * c;
  return [300 + rx / kz, 975 + ry / kz];
};
/** the inverse of miniPt: card units -> the figure's design units */
export const miniInv = (s: { kz?: number; dx?: number; lean: number }, u: P2): P2 => {
  const kz = s.kz ?? 1, rx = (u[0] - 300) * kz - (s.dx ?? 0), ry = (u[1] - 975) * kz, c = Math.cos(-s.lean), sn = Math.sin(-s.lean);
  return [300 + rx * c - ry * sn, 975 + rx * sn + ry * c];
};

// ---------------- THE SENSOR BEANS ----------------
export type SensorKind = "rod" | "coneR" | "coneG" | "coneB";
export type SensorS = { kind: SensorKind; light: number; ph: number; /** dish wobble -1..1 */ wob: number; /** 0..1 lean + peek (dir = +-1 screen side) */ peek: number; dir: number; lid: number };
/** a sensor bean (units: soles 975, centre 300; ~460 units tall + the dish above) */
export const sensorBean = (p: Pen, s: SensorS) => {
  const olS = p.ol; p.ol = 5;
  const rod = s.kind === "rod", col = rod ? BS_PAL.rod : s.kind === "coneR" ? BS_PAL.coneR : s.kind === "coneG" ? BS_PAL.coneG : BS_PAL.coneB;
  const lean = 0.32 * sm(s.peek) * s.dir;
  local(p, 300, 975, lean, () => {
    const W = rod ? 62 : 104, H = rod ? 300 : 230, cy = -H / 2 - 40;
    // little legs + feet
    for (const sd of [-1, 1]) { limb(p, [[sd * 18, -46], [sd * 22, -12]], mul(col, [0.7, 0.7, 0.8]), 22, 4); p.ell(sd * 26, -6, 22, 12, "#3a3a4a", 4); }
    const body = blobPts(0, cy, { a: W, b: H / 2, nTop: 2.2, nBot: 2.4, egg: -0.06, asym: 0, rot: 0, noise: 0.01, seed: rod ? 71 : 73 }, 50);
    p.shadedFill(body, rod ? col : "#ffe0c8", mul(rod ? col : "#ffe0c8", SH_SKIN), s.light, W, 0.4);
    if (!rod) p.clip(body, () => { p.poly(rrect(-W - 4, cy + 0.05 * H, W + 4, cy + H, 10), col, 4.5); for (const sd of [-1, 1]) p.stroke([[sd * 34, cy + 0.06 * H], [sd * 30, cy - 0.2 * H]], 10, col); });
    p.inkRing(body, 5, thickAngle(s.light), 0.4);
    // the face: big round eyes, a tiny mouth (peek: eyes slide toward the patch, an "o")
    const ex = rod ? 20 : 30, ey = cy - H * (rod ? 0.22 : 0.14), lk = s.peek * s.dir;
    for (const sd of [-1, 1]) {
      p.ell(sd * ex, ey, rod ? 17 : 22, rod ? 20 : 25, WHITE, 4);
      if (s.lid > 0.5) p.stroke([[sd * ex - 14, ey], [sd * ex + 14, ey]], 4, INK);
      else { p.dot(sd * ex + 7 * lk, ey + 3 - 3 * s.peek, rod ? 8 : 10, INK); p.dot(sd * ex + 7 * lk - 3, ey - 3 - 3 * s.peek, 3, WHITE); }
    }
    if (s.peek > 0.4) p.ell(4 * s.dir, ey + (rod ? 36 : 44), 6, 8, "#5a1424", 3); else p.stroke(thru([-10, ey + 38], [0, ey + 44], [10, ey + 38], 6), 4);
    // the arms up + the DISH on its stick (tilting toward the pupil light, wobbling)
    const top: P2 = [0, cy - H / 2 - 70];
    for (const sd of [-1, 1]) limb(p, rod ? [[sd * (W - 8), cy - 0.05 * H], [sd * 30, top[1] + 60]] : [[sd * (W - 14), cy - 0.3 * H], [sd * (W + 6), cy - 0.5 * H], [sd * 14, top[1] + 64]], rod ? col : "#ffe0c8", 18, 4);
    local(p, top[0], top[1], -0.35 + 0.12 * s.wob - 0.2 * lean, () => {
      p.stroke([[0, 70], [0, 0]], 10, INK); p.stroke([[0, 70], [0, 0]], 5, "#c8ccd8");
      const R = rod ? 52 : 70;
      p.ell(0, -10, R, R * 0.36, BS_PAL.dish, 5);
      p.ell(0, -14, R * 0.72, R * 0.22, mul(BS_PAL.dish, [0.86, 0.86, 0.9]), 0);
      p.dot(0, -12, 6, "#ffd23a");
      p.ell(-R * 0.4, -18, R * 0.18, R * 0.05, rgba(WHITE, 0.8), 0);
    });
  });
  p.ol = olS;
};
void glow; void alpha; void lerp; void ellPts;
