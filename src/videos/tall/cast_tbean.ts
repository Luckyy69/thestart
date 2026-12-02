// OWNER: cast. BEAN for "Morning Giant" (the channel's BEAN: bean head, messy brown hair, red nose, the tomato-and-cream
// STRIPED tee (his pyjama top), grey-green joggers, mismatched socks, the green headset round his neck).
// Three drawings, all in "bean units" (soles y 975, centre x 300; 1 unit = SU * BEAN_SC m):
//   drawTBody / drawTHead  BEAN STANDING (two cards: body + a sharper head card in front). His HEIGHT: `lift` raises the
//       whole upper body (the legs stretch, never the head) so the head top (hair cap top = H.y - 1.04 a) sits EXACTLY at
//       story beanTopY. Arms are numeric poses (blended by the cast: no snaps). Props drawn IN his hands: the PENCIL (from
//       his chest pocket, flat on his head for the mark) and the TOAST (bite marks after the crunch). Leg modes blend: tuck
//       (the leap), tiptoe, step (stepping aside), plank (stiff for the flop).
//   drawMeme  THE PEAK: BEAN squashed ACCORDION-SHORT: a pancake head (bulging eyes, puffed cheeks, gritted "eeee" teeth,
//       flattened hair), the striped tee folded into bellows pleats, stubby bow legs, arms splayed; two drawings (buzz).
//   drawBedT  BEAN LYING IN BED (one card rolled +90 deg: canvas up = world -x): pillow, head, the duvet (+ his arm over it),
//       the feet popping out past the duvet on the BOING (toes wiggle). Also the empty-bed linen (pillow / duvet only: made,
//       flying, rumpled) from the same function so the hand-offs share one drawing.
import { Pen, INK, blobPts, headBlob, thickAngle, mul, mix } from "../bridge/toon";
import { P2, WHITE, rnd, thru, rgba, rrect, limb, glow, local, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, zig, cl01, tapered, puffPts, starPts, lerp } from "./cast_kit";
import { SKIN_B, HAIR, TEE, TEE_DK, STRIPE, JOG, JOG_DK, SOCK_R, SHOE, B_A, torso, headset, hairCap, ear, sneaker } from "./cast_bean";

export const T_HEAD: P2 = [300, 342];
/** the head-top (hair cap top) offset above the head centre (bean units) */
export const TOP_DY = 1.04 * B_A;
export type ArmP = { el: P2; wr: P2; hand: HandK; ex?: number; /** drawn on the head card (in front of the face) */ front?: boolean };
export type PropK = "" | "pencil" | "toast" | "toastBit";
export type TBean = {
  face: FaceS; lid: number; light: number; ph: number;
  /** upper body raised (bean units) */ lift: number;
  /** screen-left arm (his right) / screen-right arm (his left) */ R: ArmP; L: ArmP;
  /** prop in the R hand / the L hand */ propR: PropK; propL: PropK;
  /** the pencil sticks out of his chest pocket */ pocket: boolean;
  /** leg blends 0..1 */ tuck: number; tiptoe: number; plank: number; step: number;
  /** landing squash (knees bend, 0..1), slump (deflate), chest (smug puff) */ squash: number; slump: number; chest: number;
  tilt: number; shift: number; /** smug brow wiggle (0/1 frame pairs) */ brow: number;
  /** the pencil's scribble jiggle (units) */ scrib: number;
  /** headset on (true) */ hs?: boolean;
};
/** (qa) the toast hand (his right, screen-left): forearm UP, the toast held up in the grip at chest height, clear of his face */
const TOAST_R: ArmP = { el: [158, 566], wr: [148, 478], hand: "grip", ex: 0.0 };
export const ARMS: Record<string, [ArmP, ArmP]> = {
  side: [{ el: [192, 566], wr: [184, 660], hand: "rest", ex: 0.15 }, { el: [408, 566], wr: [416, 660], hand: "rest", ex: -0.15 }],
  flat: [{ el: [180, 560], wr: [168, 650], hand: "open", ex: 0.25 }, { el: [420, 560], wr: [432, 650], hand: "open", ex: -0.25 }], // palms flat on the wall
  hips: [{ el: [130, 556], wr: [222, 640], hand: "fist", ex: 0.6 }, { el: [470, 556], wr: [378, 640], hand: "fist", ex: -0.6 }],
  up: [{ el: [146, 352], wr: [132, 228], hand: "fist", ex: -0.1 }, { el: [454, 342], wr: [470, 212], hand: "splay", ex: 0.2 }],
  yawn: [{ el: [150, 330], wr: [206, 196], hand: "fist", ex: 0.5 }, { el: [450, 330], wr: [394, 196], hand: "fist", ex: -0.5 }],
  limp: [{ el: [206, 588], wr: [204, 690], hand: "rest", ex: 0.1 }, { el: [394, 588], wr: [396, 690], hand: "rest", ex: -0.1 }],
  plank: [{ el: [204, 570], wr: [210, 672], hand: "open", ex: 0.05 }, { el: [396, 570], wr: [390, 672], hand: "open", ex: -0.05 }],
  pocketL: [{ el: [192, 566], wr: [184, 660], hand: "rest", ex: 0.15 }, { el: [452, 560], wr: [370, 506], hand: "grip", ex: -0.9 }],
  pencilUp: [{ el: [192, 566], wr: [184, 660], hand: "rest", ex: 0.15 }, { el: [500, 470], wr: [478, 350], hand: "grip", ex: -0.5 }],
  toastPencilUp: [TOAST_R, { el: [500, 470], wr: [478, 350], hand: "grip", ex: -0.5 }],
  pencilL: [{ el: [192, 566], wr: [184, 660], hand: "rest", ex: 0.15 }, { el: [500, 360], wr: [452, 236], hand: "grip", ex: -1.25 }],
  toastSide: [TOAST_R, { el: [408, 566], wr: [416, 660], hand: "rest", ex: -0.15 }],
  toastMouth: [{ el: [126, 560], wr: [182, 478], hand: "grip", ex: 0.3, front: true }, { el: [408, 566], wr: [416, 660], hand: "rest", ex: -0.15 }],
  toastPencil: [TOAST_R, { el: [500, 360], wr: [452, 236], hand: "grip", ex: -1.25 }],
  toastPocket: [TOAST_R, { el: [452, 560], wr: [370, 506], hand: "grip", ex: -0.9 }],
  toastThumb: [TOAST_R, { el: [470, 506], wr: [474, 418], hand: "thumb", ex: 0 }],
};
/** blend two arm poses (hand kind switches at the midpoint) */
export const mixArm = (a: ArmP, b: ArmP, k: number): ArmP => ({ el: mixP(a.el, b.el, k), wr: mixP(a.wr, b.wr, k), hand: k < 0.5 ? a.hand : b.hand, ex: lerp(a.ex ?? 0, b.ex ?? 0, k), front: (k < 0.5 ? a.front : b.front) ?? false });
/** a hand counts as "in front of the head" (drawn on the HEAD card) when its wrist is above the shoulders */
export const frontHand = (A: ArmP) => !!A.front || A.wr[1] < 455;

// ---------------- props ----------------
/** the PENCIL (yellow, pink eraser, sharpened tip), drawn along +x from its butt at (0,0), length L */
export const pencil = (p: Pen, L = 280, w = 26) => {
  const h = w / 2;
  p.poly([[0, -h], [L - 60, -h], [L - 60, h], [0, h]], "#ffc928", 4.5);
  p.stroke([[6, -h * 0.3], [L - 64, -h * 0.3]], 3, "#ffe680");
  p.poly([[L - 60, -h], [L - 4, -2], [L - 4, 2], [L - 60, h]], "#f4d8a8", 4.5);
  p.poly([[L - 22, -h * 0.4], [L, 0], [L - 22, h * 0.4]], "#3a3540", 2.5);
  p.poly([[-34, -h], [0, -h], [0, h], [-34, h]], "#ff8aa0", 4.5);
  p.poly([[-6, -h - 2], [8, -h - 2], [8, h + 2], [-6, h + 2]], "#c8c8d8", 3.5);
};
/** a slice of TOAST (centre 0,0, ~130 wide): golden crust, a butter pat; bitten = scalloped bite out of the top-right */
export const toast = (p: Pen, bitten: boolean, s = 1) => local(p, 0, 0, 0, () => {
  const W = 66 * s, Hh = 74 * s;
  let pts: P2[] = [...thru([-W, Hh], [-W * 1.06, -Hh * 0.2], [-W * 0.8, -Hh * 0.78], 8), ...thru([-W * 0.8, -Hh * 0.78], [-W * 0.4, -Hh * 1.22], [0, -Hh * 0.95], 8).slice(1),
    ...thru([0, -Hh * 0.95], [W * 0.4, -Hh * 1.22], [W * 0.8, -Hh * 0.78], 8).slice(1), ...thru([W * 0.8, -Hh * 0.78], [W * 1.06, -Hh * 0.2], [W, Hh], 8).slice(1)];
  if (bitten) { // three round bites out of the top-right
    const bites: [number, number, number][] = [[W * 0.15, -Hh * 1.0, 26 * s], [W * 0.55, -Hh * 0.95, 28 * s], [W * 0.92, -Hh * 0.55, 26 * s]];
    pts = pts.filter(([x, y]) => !bites.some(([bx, by, r]) => Math.hypot(x - bx, y - by) < r));
    const out: P2[] = [];
    for (let i = 0; i < pts.length; i++) {
      out.push(pts[i]);
      const a = pts[i], b = pts[(i + 1) % pts.length];
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) > 30 * s) for (const [bx, by, r] of bites) {
        const da = Math.hypot(a[0] - bx, a[1] - by), db = Math.hypot(b[0] - bx, b[1] - by);
        if (da < r * 1.6 && db < r * 1.6) { const a0 = Math.atan2(a[1] - by, a[0] - bx), a1 = Math.atan2(b[1] - by, b[0] - bx); let d = a1 - a0; while (d > 0) d -= Math.PI * 2; for (let k = 1; k < 6; k++) out.push([bx + Math.cos(a0 + (d * k) / 6) * r, by + Math.sin(a0 + (d * k) / 6) * r]); break; }
      }
    }
    pts = out;
  }
  p.poly(pts, "#c8803a", 5);
  const inner = pts.map(([x, y]) => [x * 0.8, y * 0.8 + 4 * s] as P2);
  p.poly(inner, "#ffd890", 0);
  p.clip(inner, () => { for (let i = 0; i < 14; i++) p.dot((rnd(3, i) - 0.5) * W * 1.4, (rnd(5, i) - 0.5) * Hh * 1.4, 3 * s, "rgba(200,140,60,0.55)"); });
  p.poly(rrect(-24 * s, -6 * s, 20 * s, 22 * s, 7 * s), "#fff2a0", 3.5);
  p.stroke([[-16 * s, 0], [8 * s, 0]], 3 * s, "#ffffff");
});
const drawProp = (p: Pen, k: PropK, wr: P2, ang: number, scrib: number, front = false) => {
  if (k === "pencil") { const u = cl01((330 - wr[1]) / 80), a = -Math.PI / 2 - (Math.PI / 2) * u * u * (3 - 2 * u); local(p, wr[0] + scrib, wr[1] - 20, a, () => pencil(p, 300)); }
  else if ((k === "toast" || k === "toastBit") && front) local(p, wr[0] + Math.sin(ang) * 84, wr[1] - Math.cos(ang) * 84, ang * 0.6, () => toast(p, k === "toastBit", 0.8));
  else if (k === "toast" || k === "toastBit") local(p, wr[0] + Math.sin(ang) * 80, wr[1] - Math.cos(ang) * 80, ang * 0.6 - 0.1, () => toast(p, k === "toastBit", 0.8)); // (qa) IN the grip: along the hand, out of the fist
};

// ---------------- limbs ----------------
const sleeveT = (p: Pen, sh: P2, el: P2) => { const e = mixP(sh, el, 0.42); limb(p, [sh, e], TEE, 58, 5); p.stroke([mixP(sh, e, 0.4), mixP(sh, e, 0.6)], 56, rgba(STRIPE, 0.9)); };
const armLimb = (p: Pen, sh: P2, A: ArmP) => { limb(p, [sh, A.el, A.wr], SKIN_B, 38, 5); sleeveT(p, sh, A.el); };
const handAng = (A: ArmP) => (A.hand === "thumb" ? Math.PI / 2 + (A.ex ?? 0) : Math.atan2(A.wr[0] - A.el[0], -(A.wr[1] - A.el[1])) + (A.ex ?? 0));
const armHand = (p: Pen, A: ArmP, mirror: boolean, prop: PropK, scrib: number) => {
  const an = handAng(A);
  if (prop === "pencil") drawProp(p, prop, A.wr, an, scrib);
  local(p, A.wr[0] + (prop === "pencil" ? scrib : 0), A.wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand, SKIN_B, A.hand === "thumb" ? false : mirror)), 0.42);
  if (prop === "toast" || prop === "toastBit") drawProp(p, prop, A.wr, an, 0, !!A.front);
};
const legT = (p: Pen, pts: P2[], w = 62) => { limb(p, pts, JOG, w, 5); p.stroke(thru(pts[0], mixP(pts[0], pts[pts.length - 1], 0.5), pts[pts.length - 1], 8), 3, rgba(JOG_DK, 0.5)); };
const shoulders = (s: TBean): [P2, P2] => { const d = 16 * s.slump - 8 * s.chest; return [[214 + 6 * s.slump, 462 + d], [386 - 6 * s.slump, 462 + d]]; };

// ---------------- BEAN standing: the BODY card ----------------
export const drawTBody = (p: Pen, s: TBean) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g, L = s.lift, lt = s.light, sq = s.squash;
  const hipY = 662 - L + 40 * sq;
  // ---- legs (blended: stand / tuck / tiptoe / step / plank) ----
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, hipY];
    const st = s.step * (sd < 0 ? 1 : -0.6);
    let knee: P2 = [300 + sd * (44 + 40 * sq) + 30 * st, lerp(hipY, 950, 0.5) + 10 * sq];
    let foot: P2 = [300 + sd * 44 + 52 * st, 950 - Math.max(0, st) * 40];
    // the leap: knees up (a cannonball tuck)
    knee = mixP(knee, sd < 0 ? [196, hipY + 90] : [404, hipY + 70], s.tuck); foot = mixP(foot, sd < 0 ? [222, hipY + 230] : [380, hipY + 200], s.tuck);
    // stiff plank: legs together, straight
    knee = mixP(knee, [300 + sd * 30, lerp(hipY, 950, 0.5)], s.plank); foot = mixP(foot, [300 + sd * 32, 950], s.plank);
    foot = [foot[0], foot[1] - 30 * s.tiptoe];
    legT(p, [hip, knee, foot], 64);
    if (s.tuck > 0.2 || sq > 0.15) p.ell(knee[0], knee[1], 38, 34, JOG, 5);
    // sneaker / slipper: tiptoe tips the shoe up on its toe
    sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, sd * (0.5 * s.tuck + 0.55 * s.tiptoe) + st * 0.3);
  }
  g.save(); g.translate(0, -L);
  const [SR, SL] = shoulders(s);
  p.ell(300, 650 + 40 * sq + 8 * s.slump, 98, 46, JOG, 5);
  p.poly(rrect(212, 612 + 40 * sq, 388, 636 + 40 * sq, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  p.poly(rrect(300 - 0.24 * B_A, T_HEAD[1] + 0.5 * B_A, 300 + 0.24 * B_A, 462, 14), SKIN_B, 4.5);
  const RX = 100 + 10 * s.chest - 4 * s.slump, RY = 112 + 6 * s.chest;
  torso(p, [300, 538 + 20 * sq + 10 * s.slump - 6 * s.chest], RX, RY, lt, s.tilt * 0.3);
  // the pencil in the chest pocket
  if (s.pocket) local(p, 343, 492 + 20 * sq, -Math.PI / 2 - 0.08, () => pencil(p, 110, 20));
  if (!s.hs) headset(p, [300, T_HEAD[1]], B_A);
  for (const [sh, A, mir, pr] of [[SR, s.R, false, s.propR], [SL, s.L, true, s.propL]] as const) {
    armLimb(p, sh, A);
    if (!frontHand(A)) armHand(p, A, mir, pr, s.scrib);
  }
  g.restore();
  p.ol = olS;
};

// ---------------- BEAN standing: the HEAD card (+ the hands in front of / above the head) ----------------
export const drawTHead = (p: Pen, s: TBean) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, g = p.g;
  g.save(); g.translate(0, -s.lift);
  local(p, T_HEAD[0], T_HEAD[1], s.tilt, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, skin, s.lid, { nose: "#ff5a4a", shift: s.shift, noBrow: s.brow !== 0 });
    if (s.brow !== 0) { // the smug eyebrow WIGGLE (own brows: up/down on frame pairs)
      const u = a / 50, sx = s.shift * a * 0.45, ex = 0.37 * a * (1 - 0.2 * Math.abs(s.shift)), by = -0.05 * a - 18 * u - (s.brow > 0 ? 9 * u : 0);
      for (const sd of [-1, 1]) { const x = sx + sd * ex; tapered(p, [x - sd * 8 * u, by - 10 * u], [x + sd * 9 * u, by - 14 * u], 6 * u, 3.4 * u); }
    }
    hairCap(p, a, lt);
  });
  // hands raised above the shoulders (the pencil on his head, the yawn stretch, the toast at his mouth)
  const [SR, SL] = shoulders(s); void SR; void SL;
  for (const [A, mir, pr] of [[s.R, false, s.propR], [s.L, true, s.propL]] as const) if (frontHand(A)) armHand(p, A, mir, pr, s.scrib);
  g.restore();
  p.ol = olS;
};

// ---------------- THE PEAK: the ACCORDION MEME (one card, bean units, soles 975) ----------------
/** the meme's head-top y (design units): story PEAK_TOP_Y (1.0 m) above the soles */
export const MEME_TOP = 975 - 1.0 / (0.00216 * 0.95);
export const drawMeme = (p: Pen, ph: number, squeak: number, lt: number) => {
  const olS = p.ol; p.ol = 6;
  const g = p.g, j = ph ? 1 : -1, top = MEME_TOP;
  // head: a PANCAKE (wide, flat), head top pinned at `top` (GRAVITY sits there)
  const hw = 176 * (1 + 0.05 * squeak) + 3 * j, hh = 86 * (1 - 0.06 * squeak), hc: P2 = [300, top + 6 + hh];
  // ---- the bellows body: the striped tee folded into pleats
  const bodyTop = hc[1] + hh * 0.72, hipY = 846 + 10 * squeak, n = 5;
  const pleat = (i: number) => bodyTop + ((hipY - bodyTop) * i) / n;
  // stubby bow legs (knees out), big shoes
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 60, hipY - 10], knee: P2 = [300 + sd * (128 + 6 * j * sd), 902], foot: P2 = [300 + sd * 112, 950];
    legT(p, [hip, knee, foot], 66);
    p.ell(knee[0], knee[1], 40, 34, JOG, 5);
    sneaker(p, [foot[0] + sd * 10, foot[1] + 22], sd, sd * 0.12);
  }
  // arms flung out sideways (fingers splayed), shaking
  for (const sd of [-1, 1]) {
    const sh: P2 = [300 + sd * 150, bodyTop + 40], el: P2 = [300 + sd * 222, bodyTop + 30 + 10 * j * sd], wr: P2 = [300 + sd * 236, bodyTop - 50 - 8 * j * sd];
    limb(p, [sh, el, wr], SKIN_B, 40, 5); sleeveT(p, sh, el);
    local(p, wr[0], wr[1], Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + sd * 0.2, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, "splay", SKIN_B, sd > 0)), 0.42);
  }
  // the pleated body (zigzag sides: wide at each fold, pinched between)
  const sideX = (i: number, fold: boolean) => (fold ? 176 + 10 * squeak : 136) + 2 * j * ((i % 2) * 2 - 1);
  const right: P2[] = [], left: P2[] = [];
  for (let i = 0; i <= 2 * n; i++) { const y = bodyTop + ((hipY - bodyTop) * i) / (2 * n), fold = i % 2 === 1; right.push([300 + sideX(i, fold), y]); left.push([300 - sideX(i, fold), y]); }
  const body: P2[] = [...right, ...left.reverse()];
  p.gradFill(body, TEE, TEE_DK, lt, 0.3);
  p.clip(body, () => {
    for (let i = 0; i < n; i++) { // each pleat: a cream stripe + the shaded fold line
      const y0 = pleat(i), y1 = pleat(i + 1), ym = (y0 + y1) / 2;
      p.poly([[60, ym - 9], [540, ym - 9], [540, ym + 9], [60, ym + 9]], rgba(STRIPE, 0.92), 0);
      p.poly([[60, y1 - 12], [540, y1 - 12], [540, y1], [60, y1]], rgba(TEE_DK, 0.55), 0);
    }
  });
  p.poly(body, null, 6);
  for (let i = 1; i < n; i++) { const y = pleat(i); p.stroke([[300 - 134, y], [300 + 134, y]], 4.5, INK); }
  // squeeze lines either side of the bellows
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const y = bodyTop + 30 + i * 38, x = 300 + sd * (206 + 10 * squeak); p.stroke([[x, y], [x + sd * (30 + 6 * j), y + 4]], 7, INK); }
  // ---- the head
  local(p, hc[0], hc[1], 0.02 * j, () => {
    // cheeks puffed out past the jaw
    for (const sd of [-1, 1]) p.ell(sd * hw * 0.86, hh * 0.28, hw * 0.3, hh * 0.52, SKIN_B, 5.5);
    for (const sd of [-1, 1]) local(p, sd * hw * 1.0, 0, 0, () => { p.ell(0, 0, 20, 34, SKIN_B, 5); });
    const hp = blobPts(0, 0, { a: hw, b: hh, nTop: 2.6, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0.012, seed: 23 }, 72);
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, hw, 0.4);
    p.clip(hp, () => { glow(p, -hw * 0.62, hh * 0.3, hw * 0.3, "#ff4a6a", 0.7); glow(p, hw * 0.62, hh * 0.3, hw * 0.3, "#ff4a6a", 0.7); glow(p, 0, -hh * 0.2, hw * 0.8, "#ff7a5a", 0.25); });
    p.inkRing(hp, 6.5, thickAngle(lt), 0.4);
    // eyes BULGING out of the squashed head (huge, bloodshot, tiny pupils), squeezed brows
    for (const sd of [-1, 1]) {
      const ex = sd * hw * 0.38, ey = -hh * 0.24, R = 50 + 4 * squeak;
      p.ell(ex, ey, R * 1.02, R, WHITE, 6);
      for (let k = 0; k < 4; k++) { const an = (k / 4) * Math.PI * 2 + 0.4 + sd; p.stroke(zig([ex + Math.cos(an) * R * 0.95, ey + Math.sin(an) * R * 0.92], [ex + Math.cos(an) * R * 0.55, ey + Math.sin(an) * R * 0.5], 3, 4, k + sd), 2.6, "#ff5a6a"); }
      p.dot(ex + sd * 4 + 2 * j, ey + 2, 13, INK); p.dot(ex + sd * 4 - 3 + 2 * j, ey - 3, 4.5, WHITE);
      tapered(p, [ex - sd * 46, ey - R - 6 + 6], [ex + sd * 40, ey - R - 18], 15, 8);
    }
    // the nose squashed flat
    p.ell(0, hh * 0.12, 22, 13, "#ff5a4a", 4); p.dot(-6, hh * 0.08, 4, "rgba(255,255,255,0.85)");
    // gritted "EEEE" teeth: a wide flat grimace
    const mw = hw * 0.5, my = hh * 0.52, mh = 24;
    const mo: P2[] = [...thru([-mw, my - 6], [0, my - mh * 0.9], [mw, my - 6], 10), ...thru([mw, my - 6], [0, my + mh * 1.1], [-mw, my - 6], 10).slice(1)];
    p.poly(mo, "#5a1424", 0);
    p.clip(mo, () => { p.poly([[-mw, my - mh], [mw, my - mh], [mw, my + mh], [-mw, my + mh]], WHITE, 0); p.stroke([[-mw, my + 2], [mw, my + 2]], 3.5, INK); for (let i = -4; i <= 4; i++) p.stroke([[i * mw * 0.22, my - mh], [i * mw * 0.22, my + mh]], 3, INK); });
    p.poly(mo, null, 5.5);
    // sweat drops flying off the temples
    for (const [x, y, r] of [[-1.12, -0.6, -0.6], [1.14, -0.5, 0.6], [-1.22, 0.2, -1.0], [1.2, 0.3, 1.0]] as const) local(p, x * hw + j * 4, y * hh, r, () => p.poly([[0, -22], [11, 3], [0, 13], [-11, 3]], "#bfe8ff", 4));
    // flattened hair: a squashed cap with the tufts pressed flat sideways
    const cap: P2[] = [...thru([-hw * 0.98, -hh * 0.1], [-hw * 0.7, -hh * 1.06], [0, -hh * 1.07], 12), ...thru([0, -hh * 1.07], [hw * 0.7, -hh * 1.06], [hw * 0.98, -hh * 0.1], 12).slice(1),
      ...thru([hw * 0.98, -hh * 0.1], [hw * 0.6, -hh * 0.6], [hw * 0.2, -hh * 0.55], 8).slice(1), ...thru([hw * 0.2, -hh * 0.55], [-hw * 0.3, -hh * 0.66], [-hw * 0.98, -hh * 0.1], 8).slice(1)];
    p.gradFill(cap, HAIR, mul(HAIR, [0.62, 0.6, 0.74]), lt, 0.3); p.poly(cap, null, 5.5);
    for (const sd of [-1, 1]) p.poly([[sd * hw * 0.5, -hh * 1.0], [sd * hw * 1.18, -hh * 0.92 + 4 * j], [sd * hw * 0.62, -hh * 0.8]], HAIR, 4.5);
  });
  p.ol = olS;
};

// ---------------- BEAN IN BED + the linen (rolled card, bed space) ----------------
/** bed space: X (bean units) along world +x from the card origin, Y (bean units) DOWN from it. The cast places the card
 *  origin (canvas 300, 975) at BED_O; canvas cx = 300 - Y r, cy = 975 + X r (r = BEAN_SC / BED_SC). */
export const BED_SC = 1.2;
export type BedT = {
  /** what is in the card */ who: boolean; pillow: boolean; duvet: "" | "on" | "made"; /** 0..1 the duvet crumples (thrown off) */ rumple: number;
  head: P2; feet: P2; /** head lift (jolt up on the wake, bean units) */ lift: number;
  face: FaceS; lid: number; light: number; ph: number;
  /** duvet puff (0..1: billowed up), flap wave, foot end X */ puff: number; flap: number; duvEnd: number; mattY: number;
  /** feet out past the duvet (0..1), toe wiggle phase */ feetOut: number; toe: number; /** the arm over the duvet */ arm: boolean;
  /** an offset of the duvet (the throw) */ dx: number; dy: number; rot: number;
};
const DUV = "#ffbe3d", DUV2 = "#fff6d8", PILLOW = "#eef0ff", PJ = TEE;
export const drawBedT = (p: Pen, s: BedT) => {
  const g = p.g, r = 0.95 / BED_SC, olS = p.ol;
  g.save();
  g.transform(0, r, -r, 0, 300, 975); // bed space -> canvas
  p.ol = 5;
  const lt = s.light, a = B_A, M = s.mattY, H: P2 = [s.head[0], s.head[1] - s.lift];
  // ---- the pillow (at the head end on the mattress)
  if (s.pillow) {
    const px = s.head[0] - 10, pil = rrect(px - 190, M - 120, px + 170, M + 6, 56, 8).map(([x, y]) => [x + 5 * Math.sin(y * 0.05), y] as P2);
    p.gradFill(pil, PILLOW, mul(PILLOW, [0.76, 0.78, 0.92]), lt, 0.35); p.inkRing(pil, 5, thickAngle(lt), 0.4);
    p.stroke(thru([px - 160, M - 60], [px, M - 76 - 10 * cl01(s.lift / 60)], [px + 140, M - 60], 10), 3, mul(PILLOW, [0.72, 0.75, 0.9]));
  }
  // ---- the body under the duvet (only the parts that show: shoulders + collar, the feet when out)
  if (s.who) {
    const chest = rrect(H[0] + 60, H[1] - 30, H[0] + 330, M + 40, 60, 8), legs = rrect(s.duvEnd - 120, s.feet[1] - 44, s.feet[0] - 30, s.feet[1] + 44, 30, 6);
    for (const body of [legs, chest]) {
      p.gradFill(body, PJ, TEE_DK, lt, 0.3);
      p.clip(body, () => { for (let X = H[0] + 80; X < s.feet[0]; X += 66) p.poly([[X, H[1] - 90], [X + 24, H[1] - 90], [X + 24, M + 40], [X, M + 40]], rgba(STRIPE, 0.9), 0); });
      p.poly(body, null, 5);
    }
    // the feet (socks: mismatched yellow / blue), toes wiggling once they pop out
    for (const k of [0, 1]) {
      const fx = s.feet[0] + (k ? 8 : -6), fy = s.feet[1] + (k ? 22 : -26), w = s.feetOut > 0.5 ? (s.toe ? 1 : -1) * (k ? 1 : -1) * 0.18 : 0;
      // (qa) the popped feet are BIG (they READ at phone size), the toes wiggling hard
      const fs = 1 + 0.45 * cl01(s.feetOut), w2 = w * 1.6;
      local(p, fx + 20 * cl01(s.feetOut), fy * 1 + (k ? 12 : -12) * cl01(s.feetOut), w2, () => { p.g.scale(fs, fs);
        p.poly(rrect(-60, -30, 30, 30, 26), k ? SOCK_R : "#7ac8ff", 5);
        p.stroke([[-30, -30], [-30, 30]], 6, WHITE);
        for (let i = 0; i < 3; i++) p.ell(26, -18 + i * 18, 12, 9, k ? SOCK_R : "#7ac8ff", 3.5);
      });
    }
  }
  // ---- the head on the pillow (bed space IS screen space: the head is drawn upright, tilted into the pillow)
  if (s.who) local(p, H[0], H[1], -0.3 + 0.24 * cl01(s.lift / 80), () => {
    for (const sd of [-1, 1]) ear(p, sd, a, SKIN_B);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a, 0.4);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, SKIN_B, s.lid, { nose: "#ff5a4a" });
    hairCap(p, a, lt);
  });
  // ---- the duvet
  if (s.duvet) {
    g.save(); g.translate(s.dx, s.dy); if (s.rot) { g.translate(-400, M); g.rotate(s.rot); g.translate(400, -M); }
    const made = s.duvet === "made", ru = made ? 0 : s.rumple, rump = ru > 0.5;
    const X0 = made ? -1150 : lerp(s.head[0] + 96, -900, ru), X1 = made ? -150 : lerp(s.duvEnd, -260, ru);
    const top: P2[] = [], bot: P2[] = [];
    const prof = (X: number) => {
      const u = cl01((X - X0) / (X1 - X0)), env = Math.sin(Math.PI * u);
      let h: number;
      if (made) h = 70 + 14 * Math.sin(X * 0.01);
      else {
        // over his body: chest bump, a dip at the hips, the knees, the toes | crumpled heap
        const T = (x: number, c: number, w: number) => Math.exp(-(((x - c) / w) ** 2)), len = X1 - X0;
        const hOn = (96 + 74 * T(X, X0 + 0.16 * len, 0.16 * len) + 40 * T(X, X0 + 0.55 * len, 0.14 * len) + 60 * T(X, X0 + 0.92 * len, 0.08 * len)) * (0.6 + 0.4 * Math.pow(env, 0.3));
        const hR = 40 + 150 * Math.pow(env, 0.7) + 36 * Math.sin(X * 0.03 + 1) * env + 20 * Math.sin(X * 0.071) * env;
        h = lerp(hOn, hR, ru);
      }
      h += s.puff * 150 * Math.pow(env, 0.6) + s.flap * 40 * Math.sin(X / 90 - s.ph * 2.2) * env;
      return M - h;
    };
    for (let X = X0; X <= X1 + 0.1; X += 10) top.push([X, prof(X)]);
    for (let X = X1; X >= X0 - 0.1; X -= 10) bot.push([X, M + 60 + 12 * Math.sin(X * 0.05) + 16 * ru * Math.sin(X * 0.02)]);
    const duv = [...top, ...bot];
    p.gradFill(duv, DUV, mul(DUV, [0.78, 0.74, 0.86]), lt, 0.32);
    p.clip(duv, () => {
      for (let X = X0 - 40, i = 0; X < X1 + 60; X += 92, i++) for (let Y = M - 420 + (i % 2) * 44, j = 0; Y < M + 80; Y += 88, j++) p.poly(starPts(X + (rnd(4, i * 13 + j) - 0.5) * 26, Y, 17, 5, 0.45, -Math.PI / 2 + rnd(7, i + j * 5)), DUV2, 0);
      if (!made && ru < 0.5) p.poly([[X0 - 20, M - 600], [X0 + 46, M - 600], [X0 + 40, M + 80], [X0 - 20, M + 80]], "#f6f4fc", 0); // the folded sheet at the chin
      for (const X of [X0 + 0.38 * (X1 - X0), X0 + 0.7 * (X1 - X0)]) p.stroke(thru([X - 30, prof(X - 30) + 10], [X, prof(X) + 50], [X + 24, M + 20], 6), 4, mul(DUV, [0.7, 0.64, 0.74]));
    });
    p.inkRing(duv, 5.5, thickAngle(lt), 0.4);
    // his arm resting on the duvet (a striped sleeve + hand)
    if (s.who && s.arm && !made && ru < 0.05) {
      // (qa) the arm BENT over the duvet (elbow up, the hand resting back on his tummy), not a stiff plank
      const A: P2 = [X0 + 70, prof(X0 + 70) + 30], E: P2 = [X0 + 200, prof(X0 + 200) - 46], W: P2 = [X0 + 300, prof(X0 + 300) + 4];
      limb(p, [A, E], TEE, 54, 5); p.stroke([mixP(A, E, 0.45), mixP(A, E, 0.6)], 52, rgba(STRIPE, 0.9));
      limb(p, [E, W], SKIN_B, 36, 5);
      local(p, W[0] + 6, W[1] + 2, Math.PI / 2 + 0.1, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, "rest", SKIN_B, false)), 0.4);
    }
    g.restore();
  }
  g.restore();
  p.ol = olS;
};
void mix; void zig; void puffPts; void INK; void SHOE;
