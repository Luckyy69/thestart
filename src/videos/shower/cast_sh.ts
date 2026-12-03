// OWNER: cast. "Shower Star" drawings that BEAN's kit (cast_hb) lacks. All in BEAN units unless noted (1 unit = SU * BEAN_SC m;
// x 300 = centre line, y 975 = soles; UP_HEAD = the standing head centre):
//   sBody      BEAN IN THE SHOWER: a plain bare bean body (no anatomy) from the neck to below the suds line, wet + a few foam dabs;
//              chest 0..1 puffs it up proudly ("deep and rich").
//   bareArm    a bare skin arm (shoulder, elbow, palm point) + what the hand holds: the SHAMPOO-BOTTLE MIC (fx_port drawShampoo),
//              the HAIRBRUSH; the held thing is drawn IN the hand (behind the curled fingers).
//   teeArm     the same with the striped tee sleeve (the hall + the studio).
//   hDiva      THE PEAK: the DIVA head (1.15x): head thrown back, eyes squeezed shut in ecstasy, brows sky-high, a HUGE belting
//              mouth (teeth, tongue, a wobbling uvula), flushed cheeks, the pink shower cap with a towering FOAM rock mane.
//   drawCat    THE CAT (its own units: base centre (300, 975)): a round grey tabby sitting; k 0..1 flattens its ears and claps its
//              front paws over them with a pained squint.
//   singer*    the SINGER's extras for cast_folk: big curls behind the head, the shower cap + studio headphones, the duck hand.
//   beard      the ENGINEER's beard (head-local, under the mouth); engArm: his knob-cranking arm (its own card).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, local, alpha, thru, mixP, SH_SKIN, glow, HandK, cl01, limb, tapered, drawHand, HAND_WRIST, rnd, starPts } from "./cast_kit";
import { SKIN_B, B_A, TEE, STRIPE, ear } from "./cast_bean";
import { PALM, capFoam, foamPuffs, wetDrop } from "./cast_hb";
import { drawShampoo, drawDuck } from "./fx_port";

const MOUTH_C = "#5a1424", TONGUE_C = "#ff6f86";
export const MIC_COL = "#ff6aa8";

// ---------------- the SHOWER body ----------------
/** BEAN bare in the shower (no arms): neck + a plain bean torso down past the suds line (the suds + tub hide the rest) */
export const sBody = (p: Pen, light: number, chest = 0, ph = 0) => {
  const olS = p.ol; p.ol = 5;
  const H: P2 = [300, 342];
  p.poly(rrect(H[0] - 0.25 * B_A, H[1] + 0.5 * B_A, H[0] + 0.25 * B_A, 486, 0.22 * B_A), SKIN_B, 4.5);
  const RX = 100 * (1 + 0.14 * chest), RY = 150 * (1 + 0.04 * chest), c: P2 = [300, 600 - 8 * chest];
  const pts = blobPts(c[0], c[1], { a: RX, b: RY, nTop: 2.2, nBot: 2.6, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 41 }, 60);
  p.shadedFill(pts, SKIN_B, mul(SKIN_B, SH_SKIN), light, RX, 0.4);
  p.clip(pts, () => {
    glow(p, c[0] - 0.35 * RX, c[1] - 0.45 * RY, 0.5 * RX, "#ffffff", 0.35);
    if (chest > 0.02) glow(p, c[0], c[1] - 0.3 * RY, 0.7 * RX, "#ffd08a", 0.3 * chest);
  });
  p.inkRing(pts, 5, thickAngle(light), 0.4);
  // a little chest-hair-free "puff" line on the proud chest, water drops, two foam dabs on the shoulders
  if (chest > 0.05) alpha(p, chest, () => p.stroke(thru([c[0] - 0.42 * RX, c[1] - 0.18 * RY], [c[0], c[1] - 0.08 * RY], [c[0] + 0.42 * RX, c[1] - 0.18 * RY], 10), 4, rgba("#c88a6a", 0.7)));
  for (const [x, y, r] of [[-0.55, -0.35, 1], [0.48, -0.1, 0.8], [-0.2, 0.15, 0.7]] as const) wetDrop(p, c[0] + x * RX, c[1] + y * RY, 10 * r);
  // (QA B#12) no foam dab on the screen-right shoulder: the raised arm's joint sits there and the dab read as a knob on the body
  foamPuffs(p, [[c[0] - 0.78 * RX, c[1] - 0.66 * RY, 20], [c[0] - 0.6 * RX, c[1] - 0.74 * RY, 15]], ph, 21);
  p.ol = olS;
};

// ---------------- arms + held things ----------------
export type Held = "" | "mic" | "brush";
export type Arm = { sh: P2; el: P2; gp: P2; hand: HandK; mirror: boolean; ex?: number; held?: Held; rot?: number; hk?: number; /** the mic bottle's height (units; default 118) */ big?: number };
/** the held thing in the hand (drawn BEHIND the fingers): the bottle stands up out of the fist, tilted by rot */
const heldThing = (p: Pen, A: Arm) => {
  if (A.held === "mic") {
    const H = A.big ?? 118, r = A.rot ?? 0, off = H * 0.29, cx = A.gp[0] + Math.sin(r) * off, cy = A.gp[1] - Math.cos(r) * off;
    // (QA-B A#7) the diva's BIG bottle gets a PUMP top (a stem + a nozzle toward the mouth): it reads as a stadium mic
    if (A.big) local(p, cx, cy, r, () => {
      p.poly(rrect(-0.05 * H, -0.66 * H, 0.05 * H, -0.48 * H, 4), "#f4f0ea", 4);
      p.poly(rrect(-0.11 * H, -0.74 * H, 0.17 * H, -0.64 * H, 6), "#fffaf2", 4.5);
      p.poly(rrect(0.1 * H, -0.73 * H, 0.26 * H, -0.68 * H, 3), "#fffaf2", 4);
    });
    drawShampoo(p.g, cx, cy, H, MIC_COL, r, true);
  }
  if (A.held === "brush") local(p, A.gp[0], A.gp[1], A.rot ?? 0, () => {
    // a round wooden hairbrush held like a mic: the handle in the fist, the bristle head up
    p.poly(rrect(-10, -30, 10, 70, 9), "#b8743a", 4.5);
    p.ell(0, -78, 40, 46, "#c8844a", 5);
    p.ell(0, -78, 30, 36, "#3a2a3a", 0);
    for (let i = 0; i < 16; i++) { const a2 = (i / 16) * Math.PI * 2, r = 16 + 10 * (i % 2); p.dot(Math.cos(a2) * r * 0.85, -78 + Math.sin(a2) * r, 4, "#f4e8d8"); }
    p.dot(0, -78, 4, "#f4e8d8");
    p.ell(-16, -100, 7, 5, rgba(WHITE, 0.6), 0);
  });
};
const handAt = (p: Pen, A: Arm, skin: string) => {
  const d: P2 = [A.gp[0] - A.el[0], A.gp[1] - A.el[1]], l = Math.hypot(d[0], d[1]) || 1, wr: P2 = [A.gp[0] - (d[0] / l) * PALM, A.gp[1] - (d[1] / l) * PALM];
  // (QA-B A#1) a mirrored thumbs-up turns the other way so the thumb points UP (it read as a thumbs DOWN)
  const an = A.hand === "thumb" ? (A.mirror ? -Math.PI / 2 : Math.PI / 2) + (A.ex ?? 0) : Math.atan2(wr[0] - A.el[0], -(wr[1] - A.el[1])) + (A.ex ?? 0);
  return { wr, draw: () => local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, A.hand, skin, A.mirror)), 0.42 * (A.hk ?? 1)) };
};
/** a bare skin arm (the shower) */
export const bareArm = (p: Pen, A: Arm) => {
  const h = handAt(p, A, SKIN_B);
  if (A.held) heldThing(p, A);
  limb(p, [A.sh, A.el, h.wr], SKIN_B, 40, 5);
  p.dot(A.sh[0], A.sh[1], 22, SKIN_B);   // hides the ink cap where the arm joins the torso
  h.draw();
};
/** an arm in the striped tee sleeve (the hall, the studio) */
export const teeArm = (p: Pen, A: Arm) => {
  const h = handAt(p, A, SKIN_B);
  if (A.held) heldThing(p, A);
  limb(p, [A.sh, A.el, h.wr], SKIN_B, 38, 5);
  const e = mixP(A.sh, A.el, 0.46);
  limb(p, [A.sh, e], TEE, 58, 5);
  const m = mixP(A.sh, e, 0.55), dd: P2 = [e[0] - A.sh[0], e[1] - A.sh[1]], dl = Math.hypot(dd[0], dd[1]) || 1, nn: P2 = [-dd[1] / dl, dd[0] / dl];
  p.stroke([[m[0] + nn[0] * 24, m[1] + nn[1] * 24], [m[0] - nn[0] * 24, m[1] - nn[1] * 24]], 11, rgba(STRIPE, 0.9));
  h.draw();
};
/** a 2-bone arm whose elbow bends on a FIXED side (sd), the palm on gp (clamped to reach): never flips */
export const L_UP = 118, L_FORE = 112;
export const solve = (sh: P2, gp: P2, sd: number, L1 = L_UP, L2 = L_FORE + PALM): { el: P2; gp: P2 } => {
  const dx = gp[0] - sh[0], dy = gp[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.max(Math.abs(L1 - L2) + 4, Math.min(d0, L1 + L2 - 2)), ux = dx / d0, uy = dy / d0;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  return { el: [sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], gp: [sh[0] + ux * d, sh[1] + uy * d] };
};

// ---------------- THE DIVA head (THE PEAK) ----------------
export const DIVA_K = 1.15;
export const DIVA_HEAD: P2 = [300, 330];
export type DivaS = { light: number; sway: number; belt: number; foam: number };
export const hDiva = (p: Pen, s: DivaS) => {
  const olS = p.ol; p.ol = 5.5;
  const a = B_A, lt = s.light, sw = s.sway, B = cl01(s.belt);
  local(p, DIVA_HEAD[0] + (sw ? 3 : -3), DIVA_HEAD[1], 0.1 + (sw ? 0.025 : -0.025), () => local(p, 0, 0, 0, () => {
    // the stretched throat (head thrown back: the neck's front shows under the jaw)
    // (QA-B B#12) a rounded bean neck (it read as a square box / bib)
    p.poly([...thru([-0.4 * a, 0.7 * a], [-0.3 * a, 1.15 * a], [-0.36 * a, 1.6 * a], 8), ...thru([0.36 * a, 1.6 * a], [0.3 * a, 1.15 * a], [0.4 * a, 0.7 * a], 8)], SKIN_B, 4.5);
    p.stroke(thru([-0.2 * a, 1.25 * a], [0, 1.32 * a], [0.2 * a, 1.25 * a], 8), 3.5, rgba("#c88a6a", 0.7));
    for (const sd of [-1, 1]) ear(p, sd, a, SKIN_B);
    // the head: the jaw dropped long for the BELT, the face shifted up (chin up)
    const jaw = 1 + 0.2 * B;
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 1.04, y > 0 ? y * 1.04 * jaw : y * 1.0] as P2);
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a, 0.4);
    p.clip(hp, () => {
      glow(p, 0, -0.7 * a, 0.9 * a, "#fff2c0", 0.35);
      for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.1 * a, 0.34 * a, "#ff4a7a", 0.6);
      // the underside of the chin (head back): a soft shadow band along the jaw
      glow(p, 0, 1.25 * a * jaw, 0.9 * a, "#c86a6a", 0.3);
    });
    p.inkRing(hp, 6, thickAngle(lt), 0.4);
    const T = -0.18 * a; // the face is shifted UP: the head thrown back
    // (QA-B B#10) eyes blissfully SHUT: thick upturned bliss arcs (cast_hb's look, bigger) + three lashes each + crinkles, brows
    // arched high in rapture, all clear of the cap brim (lifted below)
    for (const sd of [-1, 1]) {
      const cx = sd * 0.4 * a, cy = -0.3 * a + T;
      p.arc(cx, cy + 0.06 * a, 0.2 * a, 0.14 * a, 196, 344, 11);
      for (let i = 0; i < 3; i++) { const an = ((sd < 0 ? 196 : 344) * Math.PI) / 180 + sd * (i * 0.16 - 0.08), r = 0.2 * a; p.stroke([[cx + Math.cos(an) * r, cy + 0.06 * a + Math.sin(an) * 0.14 * a], [cx + Math.cos(an) * (r + 0.1 * a) + sd * 3, cy + 0.06 * a + Math.sin(an) * 0.14 * a - 0.07 * a + i * 0.035 * a]], 5, INK); }
      for (let i = 0; i < 2; i++) p.stroke([[cx + sd * 0.25 * a, cy + 0.12 * a + i * 0.07 * a], [cx + sd * 0.36 * a, cy + 0.16 * a + i * 0.1 * a]], 4, INK);
      // brows sky-high, arched in rapture
      tapered(p, [cx - sd * 0.2 * a, cy - 0.2 * a], [cx + sd * 0.2 * a, cy - 0.32 * a + (sw ? 2 : 0)], 13, 8, INK);
    }
    // the little red nose (seen from below: a bit squashed)
    p.ell(0, 0.0 * a + T, 15, 11, "#ff5a4a", 4.5); p.ell(-4, -0.03 * a + T, 4.5, 3, rgba(WHITE, 0.85), 0);
    // THE BELTING MOUTH: a huge tall open oval (top teeth, the tongue, the uvula wobbling on the sway)
    const mx = 0, top = 0.2 * a + T, mh = (0.55 + 0.42 * B) * a, mw = (0.34 + 0.08 * B) * a, cyM = top + mh / 2;
    const mo: P2[] = [];
    for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2, c = Math.cos(t), sn = Math.sin(t); mo.push([mx + c * mw * (sn > 0 ? 0.92 : 1), cyM + sn * mh / 2]); }
    p.poly(mo, "#3a0612", 6);
    p.clip(mo, () => {
      const g = p.g, gr = g.createRadialGradient(mx, cyM + 0.05 * a, 0, mx, cyM, mw * 1.2);
      gr.addColorStop(0, "#1a0208"); gr.addColorStop(0.7, "#5a0a1a"); gr.addColorStop(1, "#7a1424");
      g.fillStyle = gr; g.fillRect(mx - mw * 1.3, top - 0.1 * a, mw * 2.6, mh + 0.3 * a);
      local(p, mx + (sw ? 4 : -4), top + 0.1 * a, sw ? 0.16 : -0.16, () => p.poly([[-0.05 * a, 0], [0.05 * a, 0], [0.045 * a, 0.17 * a], [0, 0.24 * a], [-0.045 * a, 0.17 * a]], "#ff5a78", 3.5));
      p.ell(mx, top + mh * 0.92, mw * 0.78, 0.2 * a, TONGUE_C, 4);
      p.stroke([[mx, top + mh * 0.82], [mx, top + mh * 0.96]], 3.5, rgba("#c8405a", 0.8));
      p.poly(rrect(mx - mw * 0.82, top - 0.05 * a, mx + mw * 0.82, top + 0.1 * a, 6), WHITE, 3.2);
      for (let i = 1; i < 5; i++) { const x = mx - mw * 0.82 + (i * mw * 1.64) / 5; p.stroke([[x, top - 0.02 * a], [x, top + 0.09 * a]], 2.4, INK); }
    });
    p.poly(mo, null, 6.5);
    // the pink shower cap + the FOAM ROCK MANE ((QA-B B#10) lifted 0.36a off the eyes: the brim sat on the nose)
    local(p, 0, -0.36 * a, 0, () => capFoam(p, a, lt, s.foam, 1.35));
  }), DIVA_K);
  p.ol = olS;
};

// ---------------- THE CAT (its own units: base centre 300, 975) ----------------
export type CatS = { light: number; k: number; lid: number; ph: number };
const CAT = "#9a9eac", CAT_DK = "#6a6e7e", CAT_LT = "#e8e4dc", NOSE_P = "#ff8aa0";
export const drawCat = (p: Pen, s: CatS) => {
  const olS = p.ol; p.ol = 5;
  const k = cl01(s.k), lt = s.light;
  // the tail curling round the base (behind the body), striped
  const tail: P2[] = thru([380, 960], [520, 900], [470, 700], 16);
  p.stroke(tail, 64, INK); p.stroke(tail, 52, CAT);
  for (let i = 3; i < 15; i += 3) { const q = tail[i]; p.ell(q[0], q[1], 24, 9, CAT_DK, 0, 0, 360, 0.9); }
  // the body (a round pear) + a cream bib
  const bp = blobPts(300, 790, { a: 160, b: 180, nTop: 2.0, nBot: 2.6, egg: 0.18, asym: 0, rot: 0, noise: 0.01, seed: 61 }, 60);
  p.shadedFill(bp, CAT, CAT_DK, lt, 160, 0.4);
  p.clip(bp, () => { p.ell(300, 830, 82, 130, CAT_LT, 0); for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.poly([[300 + sd * 160, 700 + i * 60], [300 + sd * 100, 712 + i * 60], [300 + sd * 160, 736 + i * 60]], CAT_DK, 0); });
  p.inkRing(bp, 5, thickAngle(lt), 0.4);
  // the hind feet
  for (const sd of [-1, 1]) p.ell(300 + sd * 112, 950, 52, 28, CAT, 5);
  // the head
  const H: P2 = [300, 520];
  // the EARS: up + perky (k 0) -> FLATTENED sideways (k 1)
  for (const sd of [-1, 1]) {
    const base0: P2 = [H[0] + sd * 70, H[1] - 105], base1: P2 = [H[0] + sd * 150, H[1] - 50];
    const tip: P2 = mixP([H[0] + sd * 140, H[1] - 210], [H[0] + sd * 255, H[1] - 30], k), b2: P2 = mixP([H[0] + sd * 150, H[1] - 80], [H[0] + sd * 175, H[1] + 10], k);
    const ep: P2[] = [mixP(base0, [H[0] + sd * 110, H[1] - 105], k), tip, mixP(b2, b2, 0)];
    p.poly(ep, CAT, 5);
    p.poly([mixP(ep[0], ep[1], 0.15), mixP(ep[1], ep[1], 0), mixP(ep[2], ep[1], 0.15)].map(([x, y]) => [x * 0.85 + (ep[0][0] + ep[1][0] + ep[2][0]) / 3 * 0.15, y * 0.85 + (ep[0][1] + ep[1][1] + ep[2][1]) / 3 * 0.15] as P2), "#ffb8c4", 0);
    void base1;
  }
  const hp = blobPts(H[0], H[1], { a: 172, b: 140, nTop: 2.1, nBot: 2.3, egg: -0.06, asym: 0, rot: 0, noise: 0.015, seed: 67 }, 60);
  p.shadedFill(hp, CAT, CAT_DK, lt, 170, 0.4);
  p.clip(hp, () => {
    // tabby forehead stripes + cheek stripes, a pale muzzle
    for (const dx of [-36, 0, 36]) p.poly([[H[0] + dx - 10, H[1] - 140], [H[0] + dx + 10, H[1] - 140], [H[0] + dx * 1.1 + 4, H[1] - 70], [H[0] + dx * 1.1 - 4, H[1] - 70]], CAT_DK, 0);
    for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) p.poly([[H[0] + sd * 172, H[1] + i * 34], [H[0] + sd * 118, H[1] + 8 + i * 34], [H[0] + sd * 172, H[1] + 22 + i * 34]], CAT_DK, 0);
    p.ell(H[0], H[1] + 62, 92, 58, CAT_LT, 0);
    if (k > 0.3) glow(p, H[0], H[1] + 10, 150, "#ff6a8a", 0.25 * k);
  });
  p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
  // the eyes: sleepy half-lidded green (k 0) -> SQUEEZED in pain (k 1)
  for (const sd of [-1, 1]) {
    const cx = H[0] + sd * 66, cy = H[1] - 12;
    if (k < 0.999) alpha(p, 1 - k, () => {
      p.ell(cx, cy, 32, 30, "#d8f07a", 4.5);
      p.ell(cx, cy, 8, 22, INK, 0);
      p.dot(cx - 8, cy - 10, 5, WHITE);
      const lidY = cy - 30 + 36 * s.lid;
      p.clip([[cx - 40, cy - 40], [cx + 40, cy - 40], [cx + 40, lidY], [cx - 40, lidY]], () => p.ell(cx, cy, 33, 31, CAT, 0));
      p.stroke([[cx - 32, lidY], [cx + 32, lidY]], 5, INK);
    });
    if (k > 0.001) alpha(p, k, () => {
      p.stroke([[cx - sd * 30, cy - 18], [cx + sd * 16, cy], [cx - sd * 30, cy + 16]], 9, INK);
      tapered(p, [cx - sd * 28, cy - 44], [cx + sd * 26, cy - 28], 11, 6, INK);
    });
  }
  // nose + mouth: a calm "w" (k 0) -> a pained grimace with fangs (k 1)
  p.poly([[H[0] - 15, H[1] + 34], [H[0] + 15, H[1] + 34], [H[0], H[1] + 50]], NOSE_P, 3.5);
  if (k < 0.999) alpha(p, 1 - k, () => { p.stroke(thru([H[0] - 30, H[1] + 64], [H[0] - 14, H[1] + 74], [H[0], H[1] + 58], 8), 5); p.stroke(thru([H[0], H[1] + 58], [H[0] + 14, H[1] + 74], [H[0] + 30, H[1] + 64], 8), 5); });
  if (k > 0.001) alpha(p, k, () => {
    const m: P2[] = [...thru([H[0] - 44, H[1] + 70], [H[0], H[1] + 58], [H[0] + 44, H[1] + 70], 10), ...thru([H[0] + 44, H[1] + 70], [H[0], H[1] + 96], [H[0] - 44, H[1] + 70], 10).slice(1)];
    p.poly(m, MOUTH_C, 4.5);
    for (const sd of [-1, 1]) p.poly([[H[0] + sd * 30, H[1] + 64], [H[0] + sd * 18, H[1] + 66], [H[0] + sd * 24, H[1] + 82]], WHITE, 2.5);
  });
  // whiskers
  for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.stroke([[H[0] + sd * 70, H[1] + 50 + i * 12], [H[0] + sd * (190 + 6 * i), H[1] + 30 + i * 26 - k * 10]], 3, rgba(INK, 0.8));
  // the FRONT PAWS: on the console (k 0) -> clapped over the flattened ears (k 1), along a smooth arc
  for (const sd of [-1, 1]) {
    const sh: P2 = [300 + sd * 100, 690], rest: P2 = [300 + sd * 58, 955], up: P2 = [H[0] + sd * 168, H[1] - 50];
    const u = k, mid: P2 = [300 + sd * 230, 720];
    const pw: P2 = u < 0.5 ? mixP(rest, mid, u * 2) : mixP(mid, up, (u - 0.5) * 2);
    const el: P2 = [sh[0] + sd * (30 + 60 * u), (sh[1] + pw[1]) / 2 + 30 * (1 - u)];
    limb(p, [sh, el, pw], CAT, 50, 5);
    p.ell(pw[0], pw[1], 40, 34, CAT, 5);
    for (const dx of [-14, 0, 14]) p.stroke([[pw[0] + dx, pw[1] - 30 * (u > 0.5 ? 1 : -1) * 0], [pw[0] + dx, pw[1] + 16]], 3, rgba(INK, 0.6));
  }
  // tension marks over the head (two drawings) once it suffers
  if (k > 0.5) for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { const an = -Math.PI / 2 + sd * (0.35 + 0.28 * i) + (s.ph ? 0.06 : -0.06); p.stroke([[H[0] + Math.cos(an) * 195, H[1] + Math.sin(an) * 170], [H[0] + Math.cos(an) * 235, H[1] + Math.sin(an) * 205]], 6, INK); }
  p.ol = olS;
};

// ---------------- THE SINGER's extras (cast_folk hooks; head-local units: head centre 0,0, half-width a) ----------------
/** big dark curls round the head (drawn BEHIND the head: in the armsFn hook, translated to the head centre) */
export const singerCurls = (p: Pen, a: number, col: string) => {
  const pts: [number, number, number][] = [];
  for (let i = 0; i < 15; i++) { const an = Math.PI * 0.92 + (i / 14) * Math.PI * 1.16, r = 1.12 * a; pts.push([Math.cos(an) * r, Math.sin(an) * r * 0.95 + 0.08 * a, 0.36 * a * (0.85 + 0.3 * rnd(5, i))]); }
  for (const [x, y, r] of pts) p.ell(x, y, r + 5, r + 5, INK, 0);
  for (const [x, y, r] of pts) p.ell(x, y, r, r, col, 0);
  for (const [x, y, r] of pts) p.arc(x - r * 0.1, y - r * 0.1, r * 0.55, r * 0.5, 200, 330, 4, rgba("#ffffff", 0.3));
};
/** the pink frilly SHOWER CAP (no foam) + big studio HEADPHONES over it (head-local), shown on the singer */
export const singerCap = (p: Pen, a: number, lt: number) => {
  const dome: P2[] = [...thru([-1.1 * a, -0.3 * a], [-1.0 * a, -1.25 * a], [0, -1.36 * a], 12), ...thru([0, -1.36 * a], [1.0 * a, -1.25 * a], [1.1 * a, -0.3 * a], 12).slice(1)];
  p.gradFill(dome, "#ff8ac0", "#e0558f", lt, 0.35); p.poly(dome, null, 5);
  p.clip(dome, () => { for (const [x, y] of [[-0.55, -0.85], [0.2, -1.08], [0.66, -0.62], [-0.15, -0.55]] as const) { p.ell(x * a, y * a, 0.1 * a, 0.08 * a, "#ffd23a", 2.5); p.ell(x * a + 0.08 * a, y * a - 0.07 * a, 0.06 * a, 0.055 * a, "#ffd23a", 2.5); } });
  const fr: P2[] = [];
  for (let i = 0; i <= 22; i++) { const u = i / 22; fr.push([(-1.14 + 2.28 * u) * a, -0.32 * a - 0.2 * a * Math.sin(u * Math.PI) + (i % 2 ? 0.07 * a : -0.03 * a)]); }
  for (let i = 22; i >= 0; i--) { const u = i / 22; fr.push([(-1.1 + 2.2 * u) * a, -0.46 * a - 0.2 * a * Math.sin(u * Math.PI)]); }
  p.poly(fr, "#ffc8e0", 4.5);
  // the headphones: a padded band over the cap + big ear cups
  const band = thru([-1.08 * a, -0.2 * a], [0, -1.62 * a], [1.08 * a, -0.2 * a], 16);
  p.stroke(band, 30, INK); p.stroke(band, 20, "#2a2a34"); p.stroke(band, 6, "#5a5a6a");
  for (const sd of [-1, 1]) local(p, sd * 1.08 * a, 0.02 * a, 0, () => { p.poly(rrect(-0.24 * a, -0.36 * a, 0.24 * a, 0.36 * a, 0.18 * a), "#2a2a34", 5); p.poly(rrect(-0.15 * a, -0.25 * a, 0.15 * a, 0.25 * a, 0.12 * a), "#ff4a8a", 3.5); });
};
/** sequins on the singer's sparkly top (body units; tc = torso centre) */
export const sequins = (p: Pen, tc: P2, ph: number) => {
  for (let i = 0; i < 14; i++) { const x = tc[0] + (rnd(31, i) - 0.5) * 170, y = tc[1] + (rnd(37, i) - 0.5) * 200, on = (i + ph) % 3 === 0; p.poly(starPts(x, y, on ? 11 : 6, 4, 0.4), on ? "#ffffff" : "#ffd8f0", 0); }
};
/** the duck in the singer's hand (body units, palm point) */
export const duckInHand = (p: Pen, gp: P2, h: number, squeak: number) => drawDuck(p.g, gp[0] + 6, gp[1] - h * 0.32, h, -1, squeak);

// ---------------- THE ENGINEER's extras ----------------
/** his beard (head-local, drawn after the face: it stays UNDER the mouth) */
export const beard = (p: Pen, a: number, col: string) => {
  const b: P2[] = [...thru([-0.98 * a, 0.05 * a], [-0.86 * a, 0.9 * a], [0, 1.22 * a], 12), ...thru([0, 1.22 * a], [0.86 * a, 0.9 * a], [0.98 * a, 0.05 * a], 12).slice(1),
    [0.84 * a, 0.3 * a], ...thru([0.6 * a, 0.62 * a], [0, 0.82 * a], [-0.6 * a, 0.62 * a], 10), [-0.84 * a, 0.3 * a]];
  p.poly(b, col, 4.5);
  p.clip(b, () => { for (let i = 0; i < 10; i++) p.stroke([[(-0.7 + 0.15 * i) * a, 0.62 * a + 0.1 * a * Math.sin(i)], [(-0.68 + 0.15 * i) * a, 0.86 * a + 0.1 * a * Math.sin(i)]], 3, rgba("#ffffff", 0.18)); });
  // the moustache over the top lip (the mouth shows under it)
  for (const sd of [-1, 1]) p.poly([[sd * 0.04 * a, 0.26 * a], [sd * 0.42 * a, 0.3 * a], [sd * 0.5 * a, 0.44 * a], [sd * 0.1 * a, 0.36 * a]], col, 3.5);
};
/** a beanie (head-local, over the hair) */
export const beanie = (p: Pen, a: number, col: string, lt: number) => {
  const d: P2[] = [...thru([-1.06 * a, -0.38 * a], [-0.96 * a, -1.25 * a], [0, -1.34 * a], 12), ...thru([0, -1.34 * a], [0.96 * a, -1.25 * a], [1.06 * a, -0.38 * a], 12).slice(1)];
  p.gradFill(d, col, mul(col, [0.7, 0.7, 0.8]), lt, 0.35); p.poly(d, null, 5);
  p.clip(d, () => { for (let i = -5; i <= 5; i++) p.stroke([[i * 0.18 * a, -1.4 * a], [i * 0.18 * a, -0.4 * a]], 4, rgba(INK, 0.2)); });
  p.poly(rrect(-1.1 * a, -0.62 * a, 1.1 * a, -0.34 * a, 0.1 * a), mul(col, [0.85, 0.85, 0.9]), 5);
  p.ell(0, -1.38 * a, 0.16 * a, 0.14 * a, "#ffd23a", 4);
};
/** the engineer's knob-cranking arm on its own card: the palm at P (units) reaching in from dir (unit vector toward his shoulder,
 *  pointing off the frame); sleeve = his cardigan colour; the hand grips the knob cap */
export const engArm = (p: Pen, P: P2, dir: P2, sleeve: string, skin: string, turn: number) => {
  const olS = p.ol; p.ol = 5;
  // (QA-B A#5) P = the FINGERTIPS (on the cap's rim): a real-size hand (k 0.3) behind them, below the cap, the cardigan cuff INTO the frame
  // (~0.25 m from the fingertips), a ribbed cuff band
  const k = 0.3, wr: P2 = [P[0] + dir[0] * 92, P[1] + dir[1] * 92], el: P2 = [P[0] + dir[0] * 250, P[1] + dir[1] * 250], sh: P2 = [P[0] + dir[0] * 900, P[1] + dir[1] * 900];
  const cuff = mixP(el, wr, 0.75);
  limb(p, [sh, el, wr], skin, 40, 5);
  limb(p, [sh, el, cuff], sleeve, 58, 5);
  { const n: P2 = [-dir[1], dir[0]], c0 = mixP(el, wr, 0.66); p.poly([[c0[0] + n[0] * 33, c0[1] + n[1] * 33], [cuff[0] + n[0] * 33, cuff[1] + n[1] * 33], [cuff[0] - n[0] * 33, cuff[1] - n[1] * 33], [c0[0] - n[0] * 33, c0[1] - n[1] * 33]], mul(sleeve, [0.82, 0.82, 0.86]), 4.5);
    for (let i = 1; i < 5; i++) { const c = mixP(c0, cuff, i / 5); p.stroke([[c[0] + n[0] * 30, c[1] + n[1] * 30], [c[0] - n[0] * 30, c[1] - n[1] * 30]], 2.5, rgba(INK, 0.4)); } }
  const an = Math.atan2(-dir[0], dir[1]) + 0.2 * turn;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, "grip", skin, false)), k);
  p.ol = olS;
};
void alpha;
