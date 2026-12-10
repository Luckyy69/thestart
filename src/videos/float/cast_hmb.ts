// OWNER: agent c (cast + fx). BEAN's NEW pieces for "Nose Hum" (the channel's BEAN from cast_nb / cast_bean / cast_bsb: IDENTICAL parts;
// BEAN units: soles y 975, centre x 300, head centre NB_HEAD):
//   hmHead     his front head = nbHead + the hum extras: BALLOON CHEEKS (they swell OUT past the head outline: cumulative), the RED FACE
//              (flush only grows), strain ticks at the temples, ONE EYE open ("See?": the screen-right eye peeks at the lens while the
//              other stays blissfully shut), the "PAH" mouth. With every extra at 0 it draws exactly nbHead (no pop at the yaw switch).
//   coldHead   THE PEAK: BEAN WITH A COLD (deadpan-miserable): a HUGE swollen glossy RED nose (sore pink halo), a clear-blue DRIP
//              stretching from his screen-left nostril (sniffed back up), heavy droopy lids over WATERY eyes (tear pools + red rims +
//              big wet glints), flat sad brows (inners up), a wobbly flat mouth; the head OUTLINE intact.
//   scarf      the woolly striped SCARF round his neck (a knitted wrap + a hanging tail).
//   tissueArm  his LEFT arm (screen-right) holding a CRUMPLED TISSUE at chest height; dab 0..1 lifts it to his nose.
//   PINCH_POSE the 3D hand's pinch (thumb + crooked index meet across the nostrils, the other fingers curled).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, cl01, lerp, limb, tapered, ellPts } from "./cast_kit";
import { SKIN_B, B_A, ear, hairCap, TEE, STRIPE } from "./cast_bean";
import { EYE_X, EYE_Y, SCLERA, NOSE_Y, NZ, browPair, mouthN, noseDraw, NbHeadS, NB_HEAD, nArm } from "./cast_nb";
import { drawEyeFace } from "./fx_port";
import { HandPose, HAND_K } from "./cast_p3";

const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
const NOSE_R = "#ff5a4a", NOSE_DK = "#c8302a", NOSTRIL = "#5a0e1a";

// ======================================================================================================================
// THE HUM HEAD
// ======================================================================================================================
export type HmHeadS = NbHeadS & {
  /** balloon cheeks 0..1 (swell OUT past the outline) */ balloon?: number;
  /** the red face 0..1 */ red?: number;
  /** strain ticks 0..1 */ strain?: number;
  /** "See?": his screen-right eye opens (0..1) while shut > 0.8 keeps the other one closed */ peek?: number;
  /** the head drawn shifted by (units) so the nose tip lands on story beanNose */ off?: P2;
};
const shutEye = (p: Pen, x: number, ey: number, sd: number) => {
  p.arc(x, ey + 8, 20, 14, 196, 344, 6.5);
  for (const k of [0, 1]) { const an = (sd < 0 ? 200 : 340) * Math.PI / 180 + sd * (k ? 0.18 : -0.1), r = 21; p.stroke([[x + Math.cos(an) * r, ey + 8 + Math.sin(an) * 14], [x + Math.cos(an) * (r + 9) + sd * 3, ey + 8 + Math.sin(an) * 14 - 6]], 4, INK); }
};
/** the cheek balloons (head-local): centre x offset, y, radius */
const cheekB = (b: number): [number, number, number] => [0.66 * B_A + 0.12 * B_A * b, 0.4 * B_A, 0.2 * B_A + 0.26 * B_A * b];
export const hmHead = (p: Pen, s: HmHeadS, at: P2 = NB_HEAD) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, lt = s.light, g = p.g, bl = sm(s.balloon ?? 0), rd = cl01(s.red ?? 0);
  const skin = rd > 0.01 ? mixHex(SKIN_B, "#ff6a5a", 0.55 * rd) : SKIN_B;
  const off = s.off ?? [0, 0];
  local(p, at[0] + off[0], at[1] + off[1], s.tilt, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    // the balloon cheeks swell out of the lower sides (drawn under the head ink, merged by the fill)
    const [cx, cy, cr] = cheekB(bl);
    if (bl > 0.01) for (const sd of [-1, 1]) { const c = ellPts(sd * cx, cy, cr, cr * 0.9, 36); p.poly(c, skin, 5.5); }
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      for (const sd of [-1, 1]) glow(p, sd * 0.6 * a, 0.36 * a, 0.22 * a, "#ff7a8a", 0.3 + 0.35 * s.blush + 0.3 * s.cheeks);
      if (rd > 0.01) glow(p, 0, -0.1 * a, 1.0 * a, "#ff2a3a", 0.35 * rd);
    });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (bl > 0.01) for (const sd of [-1, 1]) {
      // the balloon's front face over the head edge: a fill without ink inside the head, inked outside it + a shine
      const c = ellPts(sd * cx, cy, cr, cr * 0.9, 36);
      p.poly(c, skin, 0);
      p.clip(c, () => { glow(p, sd * cx, cy + 0.1 * cr, cr, "#ff4a5a", 0.25 + 0.4 * rd + 0.2 * bl); });
      g.save(); p.path(hp, true); g.rect(-4000, -4000, 8000, 8000); g.clip("evenodd"); p.poly(c, null, 5.5); g.restore();
      // the inner crease where the balloon meets the face
      p.stroke(thru([sd * (cx - cr * 0.72), cy - cr * 0.62], [sd * (cx - cr * 0.98), cy], [sd * (cx - cr * 0.72), cy + cr * 0.62], 10), 4.5, rgba(INK, 0.8));
      p.ell(sd * cx - sd * cr * 0.25, cy - cr * 0.42, cr * 0.26, cr * 0.14, rgba(WHITE, 0.75), 0, 0, 360, -sd * 0.5);
    }
    if (s.cheeks > 0.02 && bl < 0.01) for (const sd of [-1, 1]) { const r = 0.2 * a * s.cheeks; p.ell(sd * 0.62 * a, 0.46 * a, r, r * 0.85, skin, 4); p.ell(sd * 0.62 * a, 0.48 * a, r * 0.6, r * 0.45, rgba("#ff8a9a", 0.5), 0); }
    // the eyes
    const ex = EYE_X, ey = EYE_Y, bu = s.bulge, scl: [number, number] = [SCLERA[0] * (1 + 0.3 * bu), SCLERA[1] * (1 + 0.34 * bu)];
    const pk = cl01(s.peek ?? 0);
    for (const sd of [-1, 1]) {
      const wk = sd > 0 ? cl01(s.wink) : 0;
      if (wk > 0.3) { p.arc(sd * ex, ey + 6, 18, 12, 200, 340, 6); continue; }
      const shutHere = s.shut >= 0.45 && !(sd > 0 && pk > 0.35);
      if (shutHere) { shutEye(p, sd * ex, ey, sd); continue; }
      const c = s.cross, lx = lerp(s.look[0], -sd * 0.95, cl01(c)), ly = lerp(s.look[1], 0.6, cl01(c));
      const top = sd > 0 && pk > 0.35 ? lerp(0.62, 0.4, sm((pk - 0.35) / 0.65)) : Math.max(s.top, wk, Math.min(0.995, s.shut / 0.8));
      drawEyeFace(g, sd * ex, ey, s.R * (1 - 0.3 * bu), { look: [lx, ly], sclera: scl, top, bot: s.bot, skin, ink: 4.2, pupil: 0.4 - 0.16 * bu });
    }
    browPair(p, ex, ey, s.brow, s.browAsym, 9 * bu);
    // strain ticks at the temples + a pulsing vein
    const st = cl01(s.strain ?? 0);
    if (st > 0.05) alpha(p, st, () => {
      for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const an = (sd < 0 ? Math.PI : 0) + sd * (-0.5 + 0.32 * i); p.stroke([[sd * 0.98 * a + Math.cos(an) * 8, -0.42 * a + Math.sin(an) * 8], [sd * 0.98 * a + Math.cos(an) * 30, -0.42 * a + Math.sin(an) * 30]], 5, INK); }
      local(p, 0.5 * a, -0.62 * a, 0, () => { p.stroke(thru([-10, -8], [0, 4], [10, -8], 6), 4.5, "#c8202a"); p.stroke(thru([-8, 10], [0, 0], [8, 10], 6), 4.5, "#c8202a"); });
    });
    mouthN(p, s.mouth, 0, 0.45 * a, s.ph);
    noseDraw(p, s, 0, NOSE_Y);
    hairCap(p, a, lt);
    if (s.sweat > 0.05) local(p, -0.9 * a, -0.45 * a + (s.ph ? 3 : 0), -0.3, () => p.poly([[0, -18], [9, 3], [0, 12], [-9, 3]], "#bfe8ff", 3.5), 0.6 + 0.5 * s.sweat);
  });
  p.ol = olS;
};
/** hex mix */
export const mixHex = (a: string, b: string, k: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), m = (s: number) => Math.round(((A >> s) & 255) + ((((B >> s) & 255) - ((A >> s) & 255)) * cl01(k)));
  return `#${((1 << 24) + (m(16) << 16) + (m(8) << 8) + m(0)).toString(16).slice(1)}`;
};
/** the drawn nose tip (nostril midpoint) relative to the head centre, units */
export const NOSE_TIP: P2 = [0, NOSE_Y + NZ * 4.5];

// ======================================================================================================================
// THE PEAK: BEAN WITH A COLD
// ======================================================================================================================
export type ColdS = { light: number; ph: number; drip: number; sniff: number; blink: number; tear: number; shiver: number };
/** the giant cold nose (head-local) centre + radii */
export const COLD_NOSE: P2 = [0, 0.2 * B_A], COLD_NR: P2 = [0.36 * B_A, 0.29 * B_A];
export const coldHead = (p: Pen, s: ColdS, at: P2 = NB_HEAD) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, lt = s.light, g = p.g, skin = mixHex(SKIN_B, "#f4e4d8", 0.4);
  local(p, at[0] + 1.2 * s.shiver, at[1], 0, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, mixHex(skin, "#ff8a8a", 0.3));
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      glow(p, 0, 0.2 * a, 0.8 * a, "#ff6a7a", 0.3);                                   // the sore flush round the nose
      for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.38 * a, 0.24 * a, "#ff5a6a", 0.55);
      glow(p, 0, -0.62 * a, 0.7 * a, "#c8e0d8", 0.25);                                 // a faint peaky pallor on the brow
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    // ---- the eyes: heavy droopy lids over WATERY eyes (red rims, tear pools, big wet glints) ----
    const ex = EYE_X, ey = EYE_Y + 4, top = lerp(0.56, 1, s.blink);
    for (const sd of [-1, 1]) {
      drawEyeFace(g, sd * ex, ey, 12, { look: [0, 0.35], sclera: [SCLERA[0] * 1.05, SCLERA[1]], top, bot: 0.16, skin, ink: 4.6, pupil: 0.42 });
      if (s.blink < 0.6) {
        // the red rims + the brimming tear pool on the lower lid (grows with tear)
        p.arc(sd * ex, ey + 4, SCLERA[0] * 1.08, SCLERA[1] * 0.95, 20, 160, 4.5, rgba("#e04a5a", 0.85));
        const tw = 0.4 + 0.6 * s.tear;
        local(p, sd * ex, ey + SCLERA[1] * 0.62, 0, () => { p.ell(0, 0, SCLERA[0] * 0.95 * tw, 7 * tw, rgba("#9ad8ff", 0.75), 2.5, 0, 180); p.ell(-sd * 8, -1, 6 * tw, 2.5, rgba(WHITE, 0.9), 0); });
        p.ell(sd * ex + 7, ey - 7, 6, 5, rgba(WHITE, 0.95), 0); p.ell(sd * ex - 6, ey + 6, 3, 2.5, rgba(WHITE, 0.85), 0);
        // the heavy lid line (droopy, sagging at the outer corner)
        p.stroke(thru([sd * (ex - 26), ey - 4], [sd * ex, ey - 10 + 22 * (top - 0.56)], [sd * (ex + 28), ey + 2], 10), 6.5, INK);
      }
      // a single TEAR rolling down from the outer corner (screen-right eye only, from 812)
      if (sd > 0 && s.tear > 0.6) local(p, sd * (ex + 24), ey + 18 + 40 * sm((s.tear - 0.6) / 0.4), 0, () => { p.poly([[0, -12], [7, 2], [0, 9], [-7, 2]], "#9ad8ff", 3); p.ell(-2, 0, 2, 3, WHITE, 0); });
    }
    // flat SAD brows (inner ends up, a little pinch)
    for (const sd of [-1, 1]) tapered(p, [sd * (ex - 22), ey - SCLERA[1] - 22], [sd * (ex + 22), ey - SCLERA[1] - 6], 11, 7, INK);
    // ---- the wobbly flat mouth (drawn under the big nose) ----
    mouthN(p, "wobble", 0, 0.58 * a, s.ph);
    // ---- the drip (screen-left nostril): a clear-blue drop stretching down, sniffed back up ----
    const dk = cl01(s.drip), nL: P2 = [-0.13 * a, COLD_NOSE[1] + COLD_NR[1] * 0.62];
    if (dk > 0.02) {
      const L = 6 + 74 * dk, w = 7 + 5 * dk, bx = nL[0], by = nL[1] + L, pts: P2[] = [[bx - w * 0.45, nL[1] - 4]];
      for (let i = 1; i <= 8; i++) { const u = i / 8; pts.push([bx - w * (0.45 + 0.45 * u * u), nL[1] + (L - w * 0.3) * u]); }
      for (let i = 0; i <= 16; i++) { const th = Math.PI - (i / 16) * Math.PI; pts.push([bx + Math.cos(th) * w, by - w * 0.3 + Math.sin(th) * w * 1.15]); }
      for (let i = 8; i >= 1; i--) { const u = i / 8; pts.push([bx + w * (0.45 + 0.45 * u * u), nL[1] + (L - w * 0.3) * u]); }
      pts.push([bx + w * 0.45, nL[1] - 4]);
      p.poly(pts, rgba("#9ad8ff", 0.85), 3.5);
      p.ell(bx - w * 0.35, by - w * 0.1, w * 0.3, w * 0.45, rgba(WHITE, 0.95), 0);
    }
    // ---- the HUGE swollen glossy red nose ----
    const sn = s.sniff, nrx = COLD_NR[0] * (1 - 0.08 * sn), nry = COLD_NR[1] * (1 + 0.05 * sn);
    local(p, COLD_NOSE[0], COLD_NOSE[1] - 3 * sn, 0, () => {
      glow(p, 0, 0, nrx * 1.5, "#ff4a5a", 0.35);
      for (const sd of [-1, 1]) p.ell(sd * nrx * 0.78, nry * 0.42, nrx * 0.36, nry * 0.36, mixHex(NOSE_R, "#ff2a3a", 0.5), 5);
      const np = ellPts(0, 0, nrx, nry, 48);
      p.poly(np, "#ff3a3a", 0);
      p.clip(np, () => { glow(p, nrx * 0.25, nry * 0.35, nrx * 1.1, "#b8102a", 0.55); glow(p, -nrx * 0.3, -nry * 0.35, nrx * 0.6, "#ff8a7a", 0.6); });
      p.poly(np, null, 5.5);
      p.ell(-nrx * 0.32, -nry * 0.42, nrx * 0.26, nry * 0.16, rgba(WHITE, 0.9), 0, 0, 360, -0.4);
      p.ell(nrx * 0.18, -nry * 0.5, nrx * 0.08, nry * 0.06, rgba(WHITE, 0.8), 0);
      // the two nostrils (squeezed on the sniff)
      for (const sd of [-1, 1]) { const k = 1 - 0.6 * sn; p.ell(sd * nrx * 0.3, nry * 0.66, 9 * k + 2, 6 * k + 1.5, NOSTRIL, 2.5, 0, 360, sd * 0.35); }
      // sore little scuff lines
      for (const sd of [-1, 1]) p.stroke(thru([sd * nrx * 0.98, -nry * 0.2], [sd * nrx * 1.08, 0], [sd * nrx * 0.98, nry * 0.2], 6), 3, rgba(NOSE_DK, 0.7));
    });
    hairCap(p, a, lt);
    // a damp shiver drop of sweat (frame pairs)
    local(p, -0.94 * a, -0.38 * a + (s.ph ? 2 : 0), -0.3, () => p.poly([[0, -16], [8, 3], [0, 11], [-8, 3]], "#bfe8ff", 3.5), 0.7);
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE SCARF + THE TISSUE
// ======================================================================================================================
const SC_A = "#3a6ac8", SC_B = "#ffd84a";
export const scarf = (p: Pen, ph: number) => {
  const band: P2[] = [...thru([200, 452], [300, 486], [400, 452], 16), ...thru([404, 500], [300, 540], [196, 500], 16)];
  p.poly(band, SC_A, 5.5);
  p.clip(band, () => { for (let i = 0; i < 9; i++) p.stroke([[190 + i * 26, 440], [176 + i * 26, 560]], 9, i % 2 ? SC_B : rgba("#2a4a9a", 0.6)); for (let i = 0; i < 2; i++) p.stroke(thru([196, 470 + i * 24], [300, 504 + i * 24], [404, 470 + i * 24], 10), 3, rgba(WHITE, 0.35)); });
  p.poly(band, null, 5.5);
  // the hanging tail (a knitted strip + fringe), a tiny sway
  const sw = ph ? 2 : -2;
  const tail: P2[] = [[236, 500], [272, 506], [262 + sw, 650], [222 + sw, 646]];
  p.poly(tail, SC_A, 5);
  p.clip(tail, () => { for (let i = 0; i < 5; i++) p.stroke([[200, 520 + i * 30], [290, 530 + i * 30]], 11, i % 2 ? SC_B : SC_A); });
  p.poly(tail, null, 5);
  for (let i = 0; i < 5; i++) p.stroke([[226 + sw + i * 9, 648], [224 + sw + i * 9, 672]], 4, SC_B);
  // (QA-B B11) the WRAP: a second short end crossing over + a chunky knot where both ends leave the loop round his neck
  const end2: P2[] = [[262, 504], [300, 512], [318 + sw, 590], [286 + sw, 598]];
  p.poly(end2, SC_A, 5);
  p.clip(end2, () => { for (let i = 0; i < 4; i++) p.stroke([[250, 520 + i * 26], [340, 528 + i * 26]], 10, i % 2 ? SC_B : SC_A); });
  p.poly(end2, null, 5);
  const knot = rrect(234, 482, 296, 530, 20, 6);
  p.poly(knot, SC_A, 5.5);
  p.clip(knot, () => { for (let i = 0; i < 4; i++) p.stroke([[226 + i * 20, 476], [244 + i * 20, 536]], 8, i % 2 ? SC_B : rgba("#2a4a9a", 0.6)); });
  p.poly(knot, null, 5.5);
  for (const sd of [-1, 1]) p.stroke(thru([300 + sd * 70, 470], [300 + sd * 40, 492], [300 + sd * 8, 500], 6), 3.5, rgba(INK, 0.45));
};
/** a crumpled tissue (centred on 0,0; ~130 units): (QA-B B11) a soft LUMPY round wad (a union of puffs, one ink outline), crumple
 *  creases + a soft blue-grey shade; no paper corners */
export const tissue = (p: Pen, ph: number) => {
  const P: [number, number, number][] = [[0, -6, 46], [-34, -26, 34], [4, -50, 36], [38, -24, 34], [-40, 16, 32], [36, 20, 34], [0, 30, 36], [-14, -40, 26], [22, -44, 26]];
  for (const [x, y, r] of P) p.ell(x, y, r + 4.5, r * 0.94 + 4.5, INK, 0);
  for (const [x, y, r] of P) p.ell(x, y, r, r * 0.94, "#fbfaf4", 0);
  const clipP: P2[] = [];
  for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2; let best = 0; for (const [x, y, r] of P) { const d = x * Math.cos(t) + y * Math.sin(t), q = r * r - (x * Math.sin(t) - y * Math.cos(t)) ** 2; if (q > 0) best = Math.max(best, d + Math.sqrt(q)); } clipP.push([Math.cos(t) * best, Math.sin(t) * best]); }
  p.clip(clipP, () => {
    glow(p, 22, 26, 60, "#b8c8dc", 0.55);
    const w = ph ? 2 : 0;
    for (const [a, b, c] of [[[-30, -30], [-12, -18 + w], [-20, 2]], [[8, -40], [18, -22], [10, -8 + w]], [[20, 4], [34, 14 + w], [26, 34]], [[-30, 18], [-14, 22], [-4, 40]], [[-6, -8], [4, 2 + w], [-2, 16]]] as [P2, P2, P2][])
      p.stroke(thru(a, b, c, 6), 3.2, rgba("#7a8aa0", 0.75));
  });
};
/** his LEFT arm (screen-right) holding the tissue: dab 0 = at his chest, 1 = dabbing his nose (gp in BEAN units) */
export const tissueArm = (p: Pen, dab: number, ph: number, sh: P2 = [386, 462]) => {
  const d = sm(dab), gp: P2 = mixP([352, 560], [338, NB_HEAD[1] + COLD_NOSE[1] + 34], d), el: P2 = mixP([440, 600], [430, 520], d);
  // the tissue in the hand (drawn behind the curled fingers)
  local(p, gp[0] - 18, gp[1] - 30, -0.3, () => tissue(p, ph), 1.05);
  nArm(p, sh, el, [gp[0] + (el[0] - gp[0]) * 0.28, gp[1] + (el[1] - gp[1]) * 0.28], "grip", true, 0.2, false);
};

// ======================================================================================================================
// THE 3D PINCH HAND POSE
// ======================================================================================================================
/** thumb + index meet (the index crooked over, the thumb opposed), middle..little curled */
export const PINCH_POSE = (): HandPose => ({
  flex: [[0.55, 0.85, 0.45], [1.25, 1.5, 0.9], [1.4, 1.6, 0.9], [1.45, 1.6, 0.9]], spread: [-0.05, 0, 0.04, 0.08],
  thumb: [0.55, 0.32, 0.22, 0.22], k: HAND_K,
});
export { TEE, STRIPE, rrect, limb, WHITE };
