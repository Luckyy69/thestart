// OWNER: agent c (cast + fx). "Own Grey"'s NEW character drawings (Canvas2D, ink outlines). BEAN = the channel's BEAN (cast_nb / cast_hmb /
// cast_bsb: IDENTICAL parts, only re-posed) + the new cast. Units: BEAN units (soles y 975, centre x 300, head centre NB_HEAD).
//   egArm      ONE BEAN arm chain shoulder -> elbow -> wrist -> hand (the soft rubber-hose curve of nArm, the striped tee sleeve), the hand
//              placed by its PALM centre + its rotation (0 = fingers up): every pose (hang, cover, temples, point, sign, curtain grip,
//              shade, tee grip) is one ArmS, so poses blend continuously (no swaps).
//   backHand   the BACK of BEAN's hand (fingers up, nails, knuckle creases, the thumb tucked in): THE PALM CLAMP over his eyes (frame 0),
//              with a tiny FIZZ GAP between the middle + ring fingers and THE PEEK (index + middle part into a V).
//   bigGrin    the HUGE squished grin of the hook (top teeth, a tongue, dimples, the cheeks pushed up).
//   wideEye    THE PORTAL EYE: a wide-open eye whose IRIS is EYEP_D across (story), pupil PUPIL_FR, centred: drawn over the head's eye.
//   memeLid    THE PEAK head: the head outline intact, the jaw dropped, eyes HUGE, both hands on his TEMPLES, and THE HEAD LID (the hair
//              cap + skull dome cut at the brow line) popping up on a hinge at the back: a clean cartoon opening (deep indigo + a warm rim
//              glow, no anatomy), the lid's pink underside showing as it tips back.
//   heroRod    THE HERO LIGHT CATCHER (rod bean: lilac-blue capsule, big dot eyes, a little cap, an orange catcher MITT held up), with a
//              continuous turn to profile (yaw) for the side-on BACKFLIP, blush + sweat, squeeze, the POP face.
//   brainBean  THE BRAIN BEAN (a pink bean whose head IS a cute cartoon brain: folds as ink curves, big eyes, a headset): sleepy, the
//              blip, the jump + "LIGHT!" yell, the paint roller (head + handle), the thumbs-up.
//   sciBean    THE SCIENTIST (a GENERIC lab-coat bean: round glasses, a neat grey side-tuft, a clipboard; no likeness): walk, carry,
//              slap, point, nod.
//   lidsHand   BEAN's own hand in the POV (skin + the striped red sleeve cuff) gripping the chip's stick.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, cl01, lerp, limb, tapered, drawHand, HAND_WRIST, ellPts, HandK, starPts } from "./cast_kit";
import { SKIN_B, B_A, TEE, STRIPE, HAIR, hairCap, ear } from "./cast_bean";
import { NB_HEAD, EYE_X, EYE_Y, NOSE_Y, MOUTH_C, TONGUE_C, mouthN, Mouth } from "./cast_nb";
import { memeHeadPts } from "./cast_bsb";
import { drawEyeFace, drawIris } from "./fx_port";
import { EG_PAL } from "./story";

const TAU = Math.PI * 2;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
const SHD = "#7a3a6a";

// ======================================================================================================================
// ARMS
// ======================================================================================================================
export type EgHand = HandK | "back" | "backPeek" | "fistV";
/** one arm: the elbow, the PALM centre, the hand rotation (0 = fingers up, + = toward screen-right), the hand, its scale */
export type ArmS = { el: P2; palm: P2; rot: number; hand: EgHand; hk: number; gap?: number; press?: number };
export const mixArmS = (a: ArmS, b: ArmS, u: number): ArmS => {
  if (u <= 0) return a; if (u >= 1) return b;
  return { el: mixP(a.el, b.el, u), palm: mixP(a.palm, b.palm, u), rot: lerp(a.rot, b.rot, u), hand: u < 0.5 ? a.hand : b.hand, hk: lerp(a.hk, b.hk, u), gap: lerp(a.gap ?? 0, b.gap ?? 0, u), press: lerp(a.press ?? 0, b.press ?? 0, u) };
};
/** the wrist of an arm (units) */
export const wristS = (A: ArmS): P2 => [A.palm[0] - Math.sin(A.rot) * HAND_WRIST * 0.8 * A.hk, A.palm[1] + Math.cos(A.rot) * HAND_WRIST * 0.8 * A.hk];
/** the classic hanging arms (= cast_nb POSES.stand, re-expressed by palm + rotation) */
export const HANG_R: ArmS = { el: [194, 566], palm: [204, 700], rot: Math.PI - 0.22, hand: "rest", hk: 0.42 };
export const HANG_L: ArmS = { el: [406, 566], palm: [396, 700], rot: -Math.PI + 0.22, hand: "rest", hk: 0.42 };
/** draw ONE arm (sh = shoulder; mirror = his LEFT arm = screen-right) */
export const egArm = (p: Pen, sh: P2, A: ArmS, mirror: boolean, sleeve = TEE) => {
  const olS = p.ol; p.ol = 5;
  const wr = wristS(A), curve = thru(sh, A.el, wr, 12);
  limb(p, curve, SKIN_B, 42, 5);
  const e = mixP(sh, A.el, 0.42);
  limb(p, [sh, e], sleeve, 58, 5);
  const m = mixP(sh, e, 0.55), dd: P2 = [e[0] - sh[0], e[1] - sh[1]], dl = Math.hypot(dd[0], dd[1]) || 1, nn: P2 = [-dd[1] / dl, dd[0] / dl];
  if (sleeve === TEE) p.stroke([[m[0] + nn[0] * 24, m[1] + nn[1] * 24], [m[0] - nn[0] * 24, m[1] - nn[1] * 24]], 11, rgba(STRIPE, 0.9));
  local(p, wr[0], wr[1], A.rot, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => handOf(p, A, mirror)), A.hk);
  // the forearm flows into the hand (an ink-free skin stroke over the wrist seam)
  // (QA-B 3) on a LONG forearm (the meme's temple arms) the seam stroke stops 60 units short of the wrist: it never paints over the
  // forearm's ink outline
  const v: P2 = [Math.sin(A.rot), -Math.cos(A.rot)], c8 = curve[8], dw = Math.hypot(c8[0] - wr[0], c8[1] - wr[1]), c0: P2 = dw > 60 ? [wr[0] + ((c8[0] - wr[0]) * 60) / dw, wr[1] + ((c8[1] - wr[1]) * 60) / dw] : c8;
  if (A.hand !== "fistV") p.stroke([c0, [wr[0] + v[0] * 22 * A.hk / 0.42, wr[1] + v[1] * 22 * A.hk / 0.42]], 41, SKIN_B);
  p.ol = olS;
};
const handOf = (p: Pen, A: ArmS, mirror: boolean) => {
  if (A.hand === "back" || A.hand === "backPeek") backHand(p, SKIN_B, mirror, A.hand === "backPeek" ? A.gap ?? 0 : 0, A.press ?? 0);
  else if (A.hand === "fistV") fistSide(p, SKIN_B, mirror);
  else drawHand(p, A.hand, SKIN_B, mirror);
};
/** a finger with a NAIL (back of the hand) from base B along angle a */
const nailFinger = (p: Pen, B: P2, a: number, L: number, w: number, skin: string) => {
  const d: P2 = [Math.sin(a), -Math.cos(a)], n: P2 = [Math.cos(a), Math.sin(a)];
  const T: P2 = [B[0] + d[0] * L, B[1] + d[1] * L], C: P2 = [T[0] - d[0] * w / 2, T[1] - d[1] * w / 2];
  const pts: P2[] = [[B[0] + n[0] * w / 2 - d[0] * 8, B[1] + n[1] * w / 2 - d[1] * 8], [C[0] + n[0] * w / 2, C[1] + n[1] * w / 2]];
  for (let i = 1; i < 16; i++) { const th = (i / 16) * Math.PI, r = w / 2; pts.push([C[0] + n[0] * Math.cos(th) * r + d[0] * Math.sin(th) * r, C[1] + n[1] * Math.cos(th) * r + d[1] * Math.sin(th) * r]); }
  pts.push([C[0] - n[0] * w / 2, C[1] - n[1] * w / 2], [B[0] - n[0] * w / 2 - d[0] * 8, B[1] - n[1] * w / 2 - d[1] * 8]);
  p.poly(pts, skin, 0);
  p.clip(pts, () => p.poly([[B[0] - n[0] * w, B[1] - n[1] * w], [B[0] - n[0] * w * 0.15, B[1] - n[1] * w * 0.15], [T[0] - n[0] * w * 0.15 + d[0] * w, T[1] - n[1] * w * 0.15 + d[1] * w], [T[0] - n[0] * w + d[0] * w, T[1] - n[1] * w + d[1] * w]], rgba(SHD, 0.13), 0));
  p.poly(pts, null, 5);
  // the nail + a knuckle crease
  const nc: P2 = [T[0] - d[0] * w * 0.62, T[1] - d[1] * w * 0.62];
  p.ell(nc[0], nc[1], w * 0.3, w * 0.36, "#ffeae0", 3, 0, 360, a);
  p.ell(nc[0] - n[0] * 3 - d[0] * 3, nc[1] - n[1] * 3 - d[1] * 3, w * 0.09, w * 0.13, rgba(WHITE, 0.9), 0, 0, 360, a);
  const k: P2 = [B[0] + d[0] * L * 0.48, B[1] + d[1] * L * 0.48];
  p.stroke(thru([k[0] - n[0] * w * 0.26, k[1] - n[1] * w * 0.26], [k[0] + d[0] * 3, k[1] + d[1] * 3], [k[0] + n[0] * w * 0.26, k[1] + n[1] * w * 0.26], 6), 2.6, rgba(INK, 0.4));
};
/** the BACK of BEAN's hand, fingers up (local: palm centre 0,0, fingers toward -y). Unmirrored = his RIGHT hand (screen-left): the
 *  thumb on the +x side (toward his nose), the index next to it. gap 0..1 = THE PEEK (the index + middle part into a V); press = squish */
export const backHand = (p: Pen, skin: string, mirror: boolean, gap = 0, press = 0) => {
  const g = p.g; g.save(); if (mirror) g.scale(-1, 1);
  limb(p, [[0, 40], [0, HAND_WRIST]], skin, 92, 5);
  const v = sm(gap), sq = 1 - 0.05 * press;
  // pinky, ring | (the fizz gap) | middle, index: base x, angle, length
  const F: [number, number, number][] = [[-50, -0.16, 100], [-19, -0.07, 126], [15, 0.05 - 0.34 * v, 134 * sq], [47, 0.14 + 0.4 * v, 120 * sq]];
  const bx = (x: number, i: number) => x + (i >= 2 ? 4 : 0) + (i === 2 ? -6 * v : i === 3 ? 10 * v : 0);
  F.forEach(([x, a, L], i) => nailFinger(p, [bx(x, i), -36 + Math.abs(x) * 0.12], a, L, 33, skin));
  // the thumb tucked BEHIND the palm (its tip peeks at the inner edge by the index: never across his nose)
  nailFinger(p, [50, 14], 0.62, 44, 34, skin);
  const palm = ellPts(0, 4, 72, 64, 40);
  p.poly(palm, skin, 0);
  p.clip(palm, () => { p.ell(-30, 34, 70, 50, rgba(SHD, 0.12), 0); for (let i = 0; i < 3; i++) p.arc(-32 + i * 33, -24, 10, 6, 200, 340, 2.6, rgba(INK, 0.35)); });
  p.poly(palm, null, 5.5);
  g.restore();
};
/** a fist seen from the thumb side holding a vertical stick (local: the stick runs along y through the fist) */
const fistSide = (p: Pen, skin: string, mirror: boolean) => {
  const g = p.g; g.save(); if (mirror) g.scale(-1, 1);
  limb(p, [[0, 40], [0, HAND_WRIST]], skin, 92, 5);
  p.poly(rrect(-66, -56, 66, 48, 34), skin, 5.5);
  for (let i = 0; i < 4; i++) p.poly(rrect(-60 + i * 4, -52 + i * 25, 30 + i * 2, -26 + i * 25, 12), skin, 4);
  p.poly(rrect(-10, -66, 62, -30, 17), skin, 5);
  p.ell(46, -50, 12, 9, "#ffeae0", 2.6);
  g.restore();
};

// ======================================================================================================================
// THE HEAD EXTRAS (head-local: drawn inside local(H, tilt))
// ======================================================================================================================
/** the HUGE squished grin (k 0..1.3: 1 = the hook grin; the squish widens it) */
export const bigGrin = (p: Pen, k: number, ph: number) => {
  if (k < 0.02) return;
  const a = B_A, my = 0.45 * a, w = (30 + 20 * k), dp = 18 + 18 * k, top = my - 6 - 4 * k;
  const m: P2[] = [...thru([-w, top], [0, top + 6], [w, top], 12), ...thru([w, top], [0, top + dp * 1.55], [-w, top], 16).slice(1)];
  p.poly(m, MOUTH_C, 5.5);
  p.clip(m, () => {
    p.poly(rrect(-w, top - 8, w, top + 9 + 2 * k, 4), WHITE, 0);
    for (let i = -2; i <= 2; i++) p.stroke([[i * w * 0.3, top + 1], [i * w * 0.3, top + 8 + 2 * k]], 2, rgba(INK, 0.3));
    p.ell(4, top + dp * 1.35, w * 0.5, dp * 0.55, TONGUE_C, 0);
    p.stroke([[4, top + dp * 1.0], [4, top + dp * 1.3]], 2.4, rgba("#c8405a", 0.7));
  });
  p.poly(m, null, 5.5);
  // dimples + the pushed-up cheek arcs (the squish)
  for (const sd of [-1, 1]) {
    p.arc(sd * (w + 6), top + 3, 5, 7, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3.5);
    p.stroke(thru([sd * (w - 2), top - 22 - 6 * k], [sd * (w + 16), top - 14 - 6 * k], [sd * (w + 20), top + 2], 8), 3.5 + (ph ? 0.3 : 0), rgba(INK, 0.55));
  }
};
/** THE PORTAL EYE (head-local eye centre ex, ey): iris radius R (units), wide sclera, pupil fraction pf, centred, no lids */
export const wideEye = (p: Pen, ex: number, ey: number, R: number, pf: number, lid = 0) => {
  drawEyeFace(p.g, ex, ey, R, { look: [0, 0], sclera: [R * 1.4, R * 1.56], top: lid, bot: 0, skin: SKIN_B, ink: 4.6, pupil: pf });
};

// ======================================================================================================================
// THE MEME: THE HEAD LID (shot 7)
// ======================================================================================================================
export type MemeLidS = {
  light: number; ph: number; bulge: number; jaw: number; lid: number; lidWob: number; blink: number; shake: number;
  /** the gap glow (the ring BLAZES on "next to light": the rim inside the open skull warms) */ glow: number;
};
/** the cut line (head-local y) where the lid separates: just above the brows */
export const LID_Y = -0.7 * B_A;
/** the lid's lift (units, up) at lid 1 */
export const LID_UP = 0.74 * B_A;
export const memeLid = (p: Pen, s: MemeLidS, H: P2) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, lt = s.light, g = p.g, skin = SKIN_B, jaw = s.jaw;
  const lid = s.lid, open = sm(Math.max(0, lid) / 0.5), squash = Math.max(0, -lid) * 0.9;
  local(p, H[0], H[1], 0.01 * s.shake, () => {
    g.save(); g.translate(0, 0.5 * a); g.scale(1 + 0.6 * squash, 1 - squash); g.translate(0, -0.5 * a);
    const hp = memeHeadPts(a, jaw);
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    // the skull below the cut (when open); the whole head when shut
    const cut: P2[] = [[-2 * a, LID_Y], [2 * a, LID_Y], [2 * a, 3 * a], [-2 * a, 3 * a]];
    const body = () => {
      p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
      p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.5 * a, 0.22 * a, "#ff7a8a", 0.45); glow(p, 0, LID_Y, 0.8 * a, "#ffd27a", 0.25 * open + 0.3 * s.glow * open); });
      p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    };
    if (open > 0.001) p.clip(cut, body); else body();
    // the hair below the cut (the fringe + the temples) stays on his head; the lid carries the rest
    p.clip(cut, () => hairCap(p, a, lt));
    // THE OPENING: a clean cartoon hole (deep indigo, a warm golden rim glow, tiny stars) with the cut edge inked
    const hw = 0.86 * a, oy = LID_Y;
    if (open > 0.001) {
      const ry = 0.2 * a * open, O = ellPts(0, oy, hw, ry, 44);
      p.poly(O, "#1a1030", 5.5);
      p.clip(O, () => {
        glow(p, 0, oy + ry * 0.5, hw * 1.1, "#ffb84a", 0.35 + 0.35 * s.glow);
        p.ell(0, oy + ry * 0.25, hw * 0.75, ry * 0.6, "#0a0614", 0);
        for (let i = 0; i < 5; i++) p.dot(-hw * 0.6 + i * hw * 0.3, oy + ry * (0.1 + 0.3 * ((i * 7) % 3) / 2), 2.4, rgba("#fff6c0", 0.85));
      });
      p.poly(O, null, 5.5);
      // the skin rim (a thin lip of skin around the opening: the head outline stays intact)
      p.arc(0, oy, hw, ry, 0, 180, 6, mul(skin, [0.92, 0.84, 0.84]));
      p.arc(0, oy, hw, ry, 0, 180, 3, INK);
    }
    // THE FACE: eyes HUGE (small pupils), brows high + arched, the red nose, the jaw dropped
    const ex = EYE_X + 0.02 * a, ey = EYE_Y + 0.02 * a, b = s.bulge, rx = (0.27 + 0.1 * b) * a, ry2 = (0.31 + 0.12 * b) * a;
    for (const sd of [-1, 1]) {
      drawEyeFace(g, sd * ex, ey, 0.12 * a, { look: [0, 0.05], sclera: [rx, ry2], top: s.blink, bot: 0, skin, ink: 5.5, pupil: 0.32 });
      // (QA-B 18) SHOCKED brows: the inner ends HIGH (raised + worried-arched), never an angry V
      tapered(p, [sd * (ex - 0.2 * a), ey - ry2 - 0.19 * a], [sd * (ex + 0.22 * a), ey - ry2 - 0.1 * a], 13, 8, INK);
    }
    const my0 = 0.3 * a, my1 = my0 + (0.3 + 0.9 * jaw) * a, mw = 0.3 * a * (0.8 + 0.2 * jaw);
    const m: P2[] = [];
    for (let i = 0; i < 48; i++) { const t = (i / 48) * TAU, c = Math.cos(t), sn = Math.sin(t); m.push([c * mw * (sn > 0 ? 0.86 : 1), (my0 + my1) / 2 + sn * (my1 - my0) / 2]); }
    if (jaw > 0.05) {
      p.poly(m, MOUTH_C, 6);
      p.clip(m, () => {
        p.ell(0, my1 + 0.02 * a, mw * 0.95, 0.4 * a, "#3a0614", 0);
        p.poly(rrect(-mw, my0 - 0.1 * a, mw, my0 + 0.12 * a, 0.05 * a), WHITE, 3);
        p.ell(0, my1 - 0.08 * a, mw * 0.72, 0.22 * a, TONGUE_C, 4);
      });
      p.poly(m, null, 6);
    } else mouthN(p, "tight", 0, 0.45 * a, s.ph);
    p.ell(0, NOSE_Y + 0.02 * a, 18, 15, "#ff5a4a", 4.5); p.ell(-5, NOSE_Y - 3, 5.4, 3.6, rgba(WHITE, 0.85), 0);
    for (const sd of [-1, 1]) p.ell(sd * 7.5, NOSE_Y + 0.02 * a + 7.5, 4.8, 3.6, "#5a0e1a", 0);
    g.restore();
    // THE LID (the skull dome + the hair cap above the cut), lifted + tipped back on its hinge
    const up = LID_UP * Math.max(0, lid), tip = 0.42 * Math.min(1, Math.max(0, lid)), wob = s.lidWob;
    local(p, 0, LID_Y - up, wob, () => {
      // the underside (seen as it tips back), then the dome
      if (tip > 0.01) { p.ell(0, 0, hw, 0.22 * a * tip, mul(skin, [0.86, 0.7, 0.72]), 5.5); p.ell(0, 0, hw * 0.72, 0.13 * a * tip, mul(skin, [0.78, 0.6, 0.64]), 0); }
      g.save(); g.scale(1, 1 - 0.28 * tip);
      const dome: P2[] = [[-2 * a, -3 * a], [2 * a, -3 * a], [2 * a, 0], [-2 * a, 0]];
      local(p, 0, -LID_Y, 0, () => {
        const hp0 = blobPts(0, 0, headBlob(23, a, 0));
        p.clip(dome.map(([x, y]) => [x, y + LID_Y] as P2), () => {
          p.shadedFill(hp0, skin, mul(skin, SH_SKIN), lt, a, 0.4);
          p.inkRing(hp0, 5.5, thickAngle(lt), 0.4);
          hairCap(p, a, lt);
        });
        if (lid > 0.01) p.stroke([[-hw - 4, LID_Y], [hw + 4, LID_Y]], 5, INK);
      });
      g.restore();
    });
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE HERO LIGHT CATCHER (units on its own card: soles y 975; ROD_H tall = the card's top ~y 50; the mitt at MITT_U)
// ======================================================================================================================
export const MITT_U: P2 = [578, 128];
export type HeroS = {
  light: number; ph: number; yaw: number; flip: number; hop: number; squash: number;
  warm: number; sweat: number; eyes: "open" | "wide" | "squeeze" | "half"; look: P2; mouth: "smile" | "o" | "wobble" | "grin" | "open";
  mitt: number; /** the other arm: 0 rest, 1 shrug palm up */ shrug: number; lid: number;
};
const ROD_C = EG_PAL.rod, ROD_D = EG_PAL.rodDk, HERO_C = "#bcc4ff", HERO_D = "#8890e6", MITT = EG_PAL.mitt, MITT_D = EG_PAL.mittDk;
/** a catcher MITT (centre 0,0, ~r units): a fat padded pocket, the thumb lobe, the lacing web, facing us */
export const mittDraw = (p: Pen, r: number) => {
  const pts = blobPts(0, 0, { a: r * 0.92, b: r, nTop: 2.2, nBot: 2.4, egg: -0.1, asym: 0, rot: 0, noise: 0.02, seed: 9 }, 48);
  p.shadedFill(pts, MITT, MITT_D, -2.3, r, 0.4);
  p.inkRing(pts, 6, thickAngle(-2.3), 0.4);
  p.ell(-0.85 * r, 0.2 * r, 0.36 * r, 0.52 * r, MITT, 5.5, 0, 360, 0.3);
  p.ell(0.05 * r, 0.05 * r, 0.55 * r, 0.6 * r, mul(MITT, [0.86, 0.78, 0.72]), 4);
  for (let i = 0; i < 4; i++) p.stroke([[-0.6 * r + i * 0.36 * r, -0.92 * r], [-0.55 * r + i * 0.36 * r, -0.62 * r]], 4, rgba(INK, 0.5));
  for (let i = 0; i < 3; i++) p.stroke([[-0.66 * r, -0.2 * r + i * 0.22 * r], [-0.42 * r, -0.12 * r + i * 0.22 * r]], 4, "#6a3410");
  p.ell(-0.25 * r, -0.45 * r, 0.16 * r, 0.1 * r, rgba(WHITE, 0.5), 0, 0, 360, -0.5);
};
export const heroRod = (p: Pen, s: HeroS) => {
  const olS = p.ol; p.ol = 6;
  const g = p.g, yw = cl01(s.yaw), sq = s.squash;
  const piv: P2 = [300, 620];
  g.save();
  g.translate(0, -s.hop);
  g.translate(piv[0], piv[1]); g.rotate(s.flip * TAU); g.translate(-piv[0], -piv[1]);
  // squash + stretch about the soles
  g.translate(300, 975); g.scale(1 + 0.22 * sq, 1 - 0.22 * sq); g.translate(-300, -975);
  // the legs + tiny shoes
  for (const sd of [-1, 1]) {
    const x = 300 + sd * 46 * (1 - 0.6 * yw);
    limb(p, [[x, 880], [x, 948]], ROD_D, 34, 5);
    p.ell(x - 10 * yw + sd * 6 * (1 - yw), 954, 34, 18, "#3a3a5a", 5);
  }
  // the free arm (screen-left): rest at his side, or the shrug palm up
  const shL: P2 = [192 + 40 * yw, 540], hL: P2 = mixP([150 + 50 * yw, 700], [96, 520], sm(s.shrug));
  limb(p, thru(shL, mixP(shL, hL, 0.5), hL, 8), HERO_C, 30, 5);
  p.ell(hL[0], hL[1], 24, 22, HERO_C, 5);
  // the body capsule: (QA B15) the CROWD's design (drawCatcher): the light lilac bean, the pale belly patch, the dark-blue knit BEANIE + pom;
  // set apart only by a little gold star on his beanie
  const body = blobPts(300, 600, { a: 150 * (1 - 0.12 * yw), b: 330, nTop: 2.0, nBot: 2.6, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 5 }, 64);
  p.shadedFill(body, HERO_C, HERO_D, -2.3, 160, 0.4);
  p.clip(body, () => {
    p.ell(300 - 30 * yw, 770, 96 * (1 - 0.3 * yw), 130, rgba("#eef0ff", 0.62), 0);
    glow(p, 300 - 60 * yw, 520, 120, "#ff5a8a", 0.2 + 0.55 * s.warm); glow(p, 300, 940, 140, HERO_D, 0.3);
    // the beanie (inside the head outline: never a brim) + its ribbed knit band
    p.poly(rrect(100, 200, 500, 352, 0), ROD_D, 0);
    for (let i = -4; i <= 4; i++) p.stroke(thru([300 - 30 * yw + i * 30, 352], [300 - 30 * yw + i * 24, 320], [300 - 30 * yw + i * 12, 290], 6), 5, rgba(WHITE, 0.13));
    p.poly(rrect(100, 340, 500, 384, 0), "#4a54b0", 0);
    for (let i = -8; i <= 8; i++) p.stroke([[300 - 30 * yw + i * 22, 344], [300 - 30 * yw + i * 22, 380]], 4, rgba("#14143c", 0.45));
    p.stroke([[100, 384], [500, 384]], 6, INK);
    local(p, 300 - 70 * yw, 300, 0, () => p.poly(starPts(0, 0, 30, 5, 0.45), "#ffd84a", 4));
  });
  p.inkRing(body, 6, thickAngle(-2.3), 0.4);
  // the fluffy pom on top
  local(p, 300 - 30 * yw, 262, 0, () => { for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU; p.ell(Math.cos(a) * 18, Math.sin(a) * 18, 24, 24, "#e8ecff", 5); } p.ell(0, 0, 26, 26, "#e8ecff", 0); });
  // the face: big dot eyes (they slide to the facing side in profile), blush, mouth
  const fx = -110 * yw, ex = 54 * (1 - 0.55 * yw), eyY = 440;
  for (const sd of [-1, 1]) {
    const x = 300 + fx + sd * ex, k = sd > 0 ? 1 - 0.45 * yw : 1;
    local(p, x, eyY, 0, () => {
      if (s.eyes === "squeeze") { p.stroke([[-26, -12], [10, 0], [-26, 12]].map(([a, b]) => [a * sd, b] as P2), 9, INK); return; }
      const ry = s.eyes === "wide" ? 46 : 40, rx = s.eyes === "wide" ? 36 : 31;
      p.ell(0, 0, rx, ry, WHITE, 5.5);
      const pr = s.eyes === "wide" ? 15 : 19;
      p.dot(s.look[0] * (rx - pr - 3), s.look[1] * (ry - pr - 3), pr, INK);
      p.dot(s.look[0] * (rx - pr - 3) - pr * 0.35, s.look[1] * (ry - pr - 3) - pr * 0.4, pr * 0.35, WHITE);
      if (s.eyes === "half" || s.lid > 0.02) { const l = s.eyes === "half" ? 0.45 : s.lid; p.clip(ellPts(0, 0, rx, ry), () => p.poly(rrect(-rx - 4, -ry - 4, rx + 4, -ry + 2 * ry * l, 2), mul(HERO_C, [0.92, 0.92, 0.95]), 0)); p.stroke([[-rx, -ry + 2 * ry * l], [rx, -ry + 2 * ry * l]], 5, INK); }
    }, k, 1);
  }
  for (const sd of [-1, 1]) glow(p, 300 + fx + sd * (ex + 30), 520, 34, "#ff5a7a", 0.35 + 0.6 * s.warm);
  local(p, 300 + fx * 0.9, 540, 0, () => {
    switch (s.mouth) {
      case "smile": p.stroke(thru([-26, -4], [0, 12], [26, -4], 8), 7); break;
      case "grin": { const m: P2[] = [...thru([-34, -6], [0, 0], [34, -6], 8), ...thru([34, -6], [0, 36], [-34, -6], 10).slice(1)]; p.poly(m, MOUTH_C, 6); p.clip(m, () => p.ell(0, 28, 18, 10, TONGUE_C, 0)); break; }
      case "o": p.ell(0, 4, 11, 13, MOUTH_C, 5); break;
      case "open": p.ell(0, 8, 24, 30, MOUTH_C, 6); p.clip(ellPts(0, 8, 24, 30), () => p.ell(0, 30, 16, 10, TONGUE_C, 0)); break;
      case "wobble": { const q: P2[] = []; for (let i = 0; i <= 10; i++) q.push([-24 + i * 4.8, 4 * Math.sin(i * 1.7 + (s.ph ? 1 : 0))]); p.stroke(q, 7); break; }
    }
  }, 1 - 0.3 * yw, 1);
  // sweat drops (warm)
  if (s.sweat > 0.05) for (const [x, y, r] of [[170, 360, 1], [440, 400, 0.8]] as [number, number, number][]) local(p, x - 60 * yw, y + (s.ph ? 4 : 0), 0, () => { p.poly([[0, -26], [16, 6], [0, 20], [-16, 6]], "#bfe8ff", 4.5); p.ell(-4, 4, 4, 7, rgba(WHITE, 0.9), 0); }, r * (0.6 + 0.4 * s.sweat));
  // THE MITT ARM (screen-right): the mitt held up at MITT_U (thrust higher on the POP)
  const shR: P2 = [416 - 70 * yw, 520], M: P2 = [MITT_U[0] - 120 * yw, MITT_U[1] - 40 * s.mitt], el: P2 = [shR[0] + 90 - 40 * yw, 380];
  limb(p, thru(shR, el, [M[0] - 10, M[1] + 80], 10), HERO_C, 30, 5);
  local(p, M[0], M[1], 0.15 - 0.1 * yw, () => mittDraw(p, 84));
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE BRAIN BEAN (units: soles 975; brain head centre BRAIN_H; mouth BRAIN_M)
// ======================================================================================================================
export const BRAIN_H: P2 = [300, 242], BRAIN_M: P2 = [300, 304];
export type BrainS = {
  light: number; ph: number; eyes: "sleepy" | "open" | "wide" | "happy"; look: P2; mouth: "flat" | "yell" | "grin" | "o" | "smile";
  armR: P2 | null; armL: P2 | null; handR: HandK; handL: HandK; tuck: number;
  roller: { head: P2; grip: P2; on: boolean; paint: number } | null;
};
const BR = EG_PAL.brain, BR_D = EG_PAL.brainDk;
const brainHead = (p: Pen, s: BrainS) => {
  const [cx, cy] = BRAIN_H, g = p.g;
  const pts = blobPts(cx, cy - 6, { a: 150, b: 124, nTop: 2.2, nBot: 2.0, egg: -0.06, asym: 0, rot: 0, noise: 0.05, seed: 41 }, 72).map(([x, y], i) => [x + (i % 2 ? 0 : 0), y - Math.max(0, Math.sin(i * 0.52) * 5)] as P2);
  p.shadedFill(pts, BR, BR_D, -2.3, 150, 0.4);
  p.clip(pts, () => {
    // the folds (simple ink curves) + the centre fissure on the upper half (the face sits below)
    p.stroke(thru([cx, cy - 128], [cx - 8, cy - 80], [cx, cy - 36], 10), 5, rgba(INK, 0.7));
    const folds: [P2, P2, P2][] = [[[cx - 120, cy - 70], [cx - 80, cy - 100], [cx - 40, cy - 74]], [[cx - 120, cy - 20], [cx - 90, cy - 46], [cx - 60, cy - 26]],
      [[cx + 120, cy - 70], [cx + 80, cy - 100], [cx + 40, cy - 74]], [[cx + 120, cy - 20], [cx + 90, cy - 46], [cx + 60, cy - 26]], [[cx - 60, cy - 116], [cx - 36, cy - 96], [cx - 46, cy - 64]], [[cx + 60, cy - 116], [cx + 36, cy - 96], [cx + 46, cy - 64]]];
    for (const [a, b, c] of folds) p.stroke(thru(a, b, c, 8), 4.5, rgba(INK, 0.55));
    for (const sd of [-1, 1]) glow(p, cx + sd * 92, cy + 52, 34, "#ff5a7a", 0.45);
    p.ell(cx - 60, cy - 96, 26, 12, rgba(WHITE, 0.4), 0, 0, 360, -0.4);
  });
  p.inkRing(pts, 6, thickAngle(-2.3), 0.4);
  // the eyes
  for (const sd of [-1, 1]) {
    const ex = cx + sd * 48, ey = cy + 6;
    if (s.eyes === "happy") { p.arc(ex, ey + 6, 22, 16, 200, 340, 7); continue; }
    const rx = s.eyes === "wide" ? 32 : 26, ry = s.eyes === "wide" ? 38 : 30;
    p.ell(ex, ey, rx, ry, WHITE, 5.5);
    const pr = s.eyes === "wide" ? 11 : 14;
    p.dot(ex + s.look[0] * (rx - pr - 4), ey + s.look[1] * (ry - pr - 4), pr, INK);
    p.dot(ex + s.look[0] * (rx - pr - 4) - 4, ey + s.look[1] * (ry - pr - 4) - 5, 4.5, WHITE);
    if (s.eyes === "sleepy") { p.clip(ellPts(ex, ey, rx, ry), () => p.poly(rrect(ex - rx - 4, ey - ry - 4, ex + rx + 4, ey + 2, 2), BR, 0)); p.stroke([[ex - rx, ey + 2], [ex + rx, ey + 2]], 5, INK); }
  }
  // the mouth
  const [mx, my] = BRAIN_M;
  switch (s.mouth) {
    case "flat": p.stroke([[mx - 18, my + 2], [mx + 18, my + 4]], 6); break;
    case "smile": p.stroke(thru([mx - 24, my - 4], [mx, my + 10], [mx + 24, my - 4], 8), 6.5); break;
    case "o": p.ell(mx, my + 4, 10, 12, MOUTH_C, 5); break;
    case "grin": { const m: P2[] = [...thru([mx - 30, my - 4], [mx, my], [mx + 30, my - 4], 8), ...thru([mx + 30, my - 4], [mx, my + 30], [mx - 30, my - 4], 10).slice(1)]; p.poly(m, MOUTH_C, 5.5); p.clip(m, () => { p.poly(rrect(mx - 30, my - 10, mx + 30, my + 4, 3), WHITE, 0); p.ell(mx, my + 26, 14, 8, TONGUE_C, 0); }); p.poly(m, null, 5.5); break; }
    case "yell": { const m = ellPts(mx, my + 18, 34, 40, 36); p.poly(m, MOUTH_C, 6); p.clip(m, () => { p.poly(rrect(mx - 34, my - 26, mx + 34, my - 10, 3), WHITE, 0); p.ell(mx, my + 50, 22, 14, TONGUE_C, 0); }); p.poly(m, null, 6); break; }
  }
  // the headset (band over the brain, cups at the sides, a little mic)
  p.stroke(thru([cx - 150, cy + 10], [cx, cy - 150], [cx + 150, cy + 10], 16), 14, INK);
  p.stroke(thru([cx - 150, cy + 10], [cx, cy - 150], [cx + 150, cy + 10], 16), 7, "#4a4a5a");
  for (const sd of [-1, 1]) p.poly(rrect(cx + sd * 150 - 20, cy - 10, cx + sd * 150 + 20, cy + 40, 12), "#3a8ad8", 5);
  p.stroke(thru([cx + 158, cy + 30], [cx + 130, cy + 80], [cx + 64, cy + 74], 8), 6, INK);
  p.ell(cx + 60, cy + 74, 10, 8, "#3a3a4a", 3.5);
  void g;
};
export const brainBean = (p: Pen, s: BrainS) => {
  const olS = p.ol; p.ol = 6;
  // the roller (head + handle) is BEHIND him (it is on the monitor face, behind his card)
  if (s.roller && s.roller.on) {
    const R = s.roller;
    limb(p, [R.grip, R.head], "#c8945a", 14, 4.5);
    local(p, R.head[0], R.head[1], 0, () => {
      p.poly(rrect(-100, -30, 100, 30, 26), EG_PAL.paint, 5.5);
      p.poly(rrect(-100, -30, 100, -8, 14), mul(EG_PAL.paint, [1.2, 1.2, 1.2]), 0);
      p.poly(rrect(-104, -34, -88, 34, 6), EG_PAL.roller, 4.5); p.poly(rrect(88, -34, 104, 34, 6), EG_PAL.roller, 4.5);
    });
  }
  const tk = s.tuck;
  // legs (tucked up on the jump)
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 50, 860], foot: P2 = [300 + sd * (56 + 30 * tk), 950 - 90 * tk];
    limb(p, [hip, mixP(hip, foot, 0.5), foot], BR_D, 40, 5);
    p.ell(foot[0] + sd * 6, foot[1] + 14, 40, 20, "#3a3a5a", 5);
  }
  // the arms (behind the body when down)
  const sh = { R: [190, 470] as P2, L: [410, 470] as P2 };
  const arm = (sd: number, P: P2 | null, hand: HandK) => {
    const S = sd < 0 ? sh.R : sh.L, T: P2 = P ?? [S[0] + sd * 40, 700];
    const el: P2 = [lerp(S[0], T[0], 0.5) + sd * 40, lerp(S[1], T[1], 0.5) + 20];
    limb(p, thru(S, el, T, 10), BR, 40, 5);
    const an = Math.atan2(T[0] - el[0], -(T[1] - el[1]));
    local(p, T[0], T[1], an, () => local(p, 0, -HAND_WRIST * 0.5, 0, () => drawHand(p, hand, BR, sd > 0)), 0.36);
  };
  const body = blobPts(300, 660, { a: 140, b: 260, nTop: 2.2, nBot: 2.6, egg: 0.1, asym: 0, rot: 0, noise: 0.008, seed: 7 }, 64);
  p.shadedFill(body, BR, BR_D, -2.3, 150, 0.4);
  p.clip(body, () => { p.poly(rrect(230, 560, 370, 760, 30), "#fff4f8", 4.5); p.dot(300, 610, 10, "#ff4a6a"); });
  p.inkRing(body, 6, thickAngle(-2.3), 0.4);
  arm(-1, s.armR, s.handR); arm(1, s.armL, s.handL);
  brainHead(p, s);
  p.ol = olS;
};

// ======================================================================================================================
// THE SCIENTIST (units: soles 975, head SCI_H; a GENERIC lab-coat bean)
// ======================================================================================================================
export const SCI_H: P2 = [300, 234];
export type SciS = {
  light: number; ph: number; step: number; walk: number; look: P2; mouth: Mouth; brow: number; nod: number; lid: number;
  armL: ArmS; armR: ArmS; clip: boolean;
};
const SCI_SKIN = "#f2c8a4", COAT = EG_PAL.coat, PANTS = "#3a3a52";
const sciArm = (p: Pen, sh: P2, A: ArmS, mirror: boolean) => {
  const wr = wristS(A), curve = thru(sh, A.el, wr, 12);
  limb(p, curve, COAT, 52, 5);
  p.ell(wr[0], wr[1], 24, 22, COAT, 4.5);
  local(p, wr[0], wr[1], A.rot, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand as HandK, SCI_SKIN, mirror)), A.hk);
};
export const sciBean = (p: Pen, s: SciS) => {
  const olS = p.ol; p.ol = 5;
  const nod = s.nod;
  // legs (the walk on frame pairs)
  for (const sd of [-1, 1]) {
    const sw = s.walk * (s.step ? sd : -sd), hip: P2 = [300 + sd * 40, 760], foot: P2 = [300 + sd * 42 + 30 * sw, 948 - (sw > 0 ? 16 * s.walk : 0)];
    limb(p, [hip, mixP(hip, foot, 0.5), foot], PANTS, 56, 5);
    p.ell(foot[0] + sd * 8, foot[1] + 16, 44, 20, "#4a2a1a", 5);
  }
  const shR: P2 = [212, 430], shL: P2 = [388, 430];
  // the coat (long, open at the bottom), the shirt + a little tie, the pocket with pens
  const coat = blobPts(300, 590, { a: 120, b: 220, nTop: 2.4, nBot: 3.4, egg: 0.1, asym: 0, rot: 0, noise: 0.006, seed: 3 }, 64);
  p.shadedFill(coat, COAT, "#c8cce0", -2.3, 130, 0.4);
  p.clip(coat, () => {
    p.poly([[262, 380], [338, 380], [318, 560], [282, 560]], "#a8c8ff", 4);
    p.poly([[292, 400], [308, 400], [312, 500], [300, 520], [288, 500]], "#e0403a", 3.5);
    p.stroke([[300, 560], [300, 820]], 4, rgba(INK, 0.5));
    p.poly(rrect(340, 520, 392, 572, 6), mul(COAT, [0.92, 0.92, 0.96]), 3.5);
    p.stroke([[352, 500], [352, 530]], 6, "#3a6ad8"); p.stroke([[368, 504], [368, 530]], 6, "#e0403a");
  });
  p.inkRing(coat, 5.5, thickAngle(-2.3), 0.4);
  for (const sd of [-1, 1]) p.poly([[300 + sd * 40, 380], [300 + sd * 4, 470], [300 + sd * 70, 470]], mul(COAT, [0.94, 0.94, 0.98]), 4);
  // the clipboard under his right arm (screen-left)
  if (s.clip) local(p, 168, 600, -0.12, () => { p.poly(rrect(-46, -70, 46, 70, 6), "#c8945a", 5); p.poly(rrect(-36, -56, 36, 62, 3), WHITE, 3.5); for (let i = 0; i < 4; i++) p.stroke([[-26, -30 + i * 20], [26, -30 + i * 20]], 3, rgba(INK, 0.5)); p.poly(rrect(-16, -78, 16, -62, 4), "#8a8a9a", 3.5); });
  sciArm(p, shR, s.armR, false);
  sciArm(p, shL, s.armL, true);
  // the head (a bean head, round glasses, a neat grey tuft at the sides + a curl on top)
  local(p, SCI_H[0], SCI_H[1] + 6 * nod, 0.05 * nod, () => {
    const a = 112, hp = blobPts(0, 0, headBlob(17, a, 0));
    for (const sd of [-1, 1]) ear(p, sd, a, SCI_SKIN);
    p.shadedFill(hp, SCI_SKIN, mul(SCI_SKIN, SH_SKIN), -2.3, a, 0.4);
    p.clip(hp, () => { for (const sd of [-1, 1]) { glow(p, sd * 0.6 * a, 0.36 * a, 0.2 * a, "#ff8a8a", 0.3); p.poly(blobPts(sd * 0.98 * a, -0.2 * a, { a: 0.3 * a, b: 0.44 * a, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0.15, seed: 11 + sd }, 24), "#c8c8d4", 4); } });
    p.inkRing(hp, 5.5, thickAngle(-2.3), 0.4);
    p.stroke(thru([-0.1 * a, -0.98 * a], [0.12 * a, -1.22 * a], [0.22 * a, -1.0 * a], 8), 9, INK);
    p.stroke(thru([-0.1 * a, -0.98 * a], [0.12 * a, -1.22 * a], [0.22 * a, -1.0 * a], 8), 4.5, "#c8c8d4");
    // eyes behind round glasses
    for (const sd of [-1, 1]) {
      const ex = sd * 0.38 * a, ey = -0.06 * a;
      p.ell(ex + s.look[0] * 6, ey + s.look[1] * 5, 9, 11, INK, 0);
      p.dot(ex + s.look[0] * 6 - 3, ey + s.look[1] * 5 - 4, 3, WHITE);
      if (s.lid > 0.02) p.clip(ellPts(ex, ey, 30, 30), () => p.poly(rrect(ex - 32, ey - 32, ex + 32, ey - 32 + 50 * s.lid, 2), SCI_SKIN, 0));
      p.ell(ex, ey, 30, 30, rgba("#e8f6ff", 0.35), 5.5);
      p.ell(ex - 10, ey - 12, 8, 5, rgba(WHITE, 0.7), 0, 0, 360, -0.6);
      tapered(p, [ex - sd * 22, ey - 44 + s.brow], [ex + sd * 24, ey - 50 + s.brow * 0.5], 13, 8, "#8a8a98");
    }
    p.stroke([[-0.14 * a, -0.06 * a], [0.14 * a, -0.06 * a]], 5, INK);
    p.ell(0, 0.17 * a, 15, 12, "#f0a090", 4);
    mouthN(p, s.mouth, 0, 0.45 * a, s.ph);
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE LIDS HAND (POV): the fist on the stick, the forearm running out to the bottom-right, the red striped cuff
// ======================================================================================================================
export const lidsHand = (p: Pen) => {
  const olS = p.ol; p.ol = 5;
  const F: P2 = [300, 500];
  const arm: P2[] = thru([F[0] + 20, F[1] + 40], [F[0] + 150, F[1] + 260], [F[0] + 330, F[1] + 560], 10);
  limb(p, arm, SKIN_B, 96, 5.5);
  const cuff = thru([F[0] + 230, F[1] + 380], [F[0] + 290, F[1] + 480], [F[0] + 350, F[1] + 600], 8);
  limb(p, cuff, TEE, 140, 5.5);
  p.stroke(thru([F[0] + 236, F[1] + 404], [F[0] + 270, F[1] + 470], [F[0] + 304, F[1] + 540], 6), 30, rgba(STRIPE, 0.9));
  local(p, F[0], F[1], -0.35, () => {
    p.poly(rrect(-72, -66, 72, 58, 38), SKIN_B, 6);
    for (let i = 0; i < 4; i++) p.poly(rrect(-78, -54 + i * 27, -18, -28 + i * 27, 13), SKIN_B, 4.5);
    p.poly(rrect(-40, -82, 40, -46, 18), SKIN_B, 5);
    p.ell(26, -66, 12, 9, "#ffeae0", 3);
  });
  p.ol = olS;
};
void starPts; void alpha; void drawIris; void STRIPE; void TAU;
