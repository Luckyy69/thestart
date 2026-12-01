// OWNER: agent c (cast). GRANDPA BEAN: a generic, warm old bean in his striped deck chair (GPA_AT): a big round bald head with
// white tufts over the ears, round glasses, white bushy brows, a big white WALRUS moustache, a red bulbous nose, a straw sun
// hat (red band), a green cardigan over a short-sleeve pale-blue shirt, khaki shorts, knobbly knees, white socks + sandals.
// Design units (600 x 1000, centre x 300, soles y 975 = the ground under his sandals; GPA_SC 1 = SU m per unit): the chair's
// sling seat at y GPA_SEAT_Y (story GPA_L.y above the ground), his head centre at GPA_HEAD.
// Poses (one feeling each): "sit" (fond, looking over at BEAN) | "squint" (peering at the swarm of floaters, glasses down
// his nose) | "swat" (a lazy swat beside his cheek: 2 drawings) | "party" (delighted, clapping: 2 drawings) | "photo" (beaming
// for the family photo, TIPPING HIS HAT high with his screen-right hand) | "sleep" (shots 4 + 6: the hat tipped down over his
// eyes, mouth open snoring under the moustache, hands folded on his belly; the belly rises + falls: 2 drawings, slow).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { SU } from "../bridge/cast";
import { P2, WHITE, MOUTH, TONGUE, rgba, rrect, limb, local, thru, glow, tapered, ellPts, puffPts, SH_SKIN, SH_CLOTH, HAND_WRIST, drawHand, HandK } from "./cast_kit";
import { GPA_L } from "./story";

export const GPA_SKIN = "#f4c8a6", CARDI = "#3f8a6e", CARDI_DK = "#2a6450", SHIRT = "#bfe0f4", SHORTS = "#c9a86a", SHORTS_DK = "#9a7e48";
export const HAT = "#f2d27a", HAT_DK = "#c9a24a", HAT_BAND = "#e0483a", TUFT = "#f6f4f0";
/** the chair seat line + the head centre (design units) */
export const GPA_SEAT_Y = 975 - GPA_L[1] / SU;
export const GPA_HEAD: P2 = [300, 528];
export const GPA_A = 112;
export type GpaPose = "sit" | "squint" | "swat" | "party" | "photo" | "sleep";
export type GpaS = { pose: GpaPose; ph: number; lid: number; light: number; k?: number };

const handAt = (p: Pen, W: P2, ang: number, kind: HandK, mirror: boolean) => local(p, W[0], W[1], ang, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, kind, GPA_SKIN, mirror)), 0.4);
/** an arm: shoulder -> elbow -> wrist, the cardigan sleeve (rolled to the elbow) + the hand */
const gArm = (p: Pen, S: P2, E: P2, Wr: P2, kind: HandK, mirror: boolean, ang?: number) => {
  limb(p, [S, E, Wr], GPA_SKIN, 40, 5);
  const m: P2 = [(S[0] + E[0]) / 2, (S[1] + E[1]) / 2];
  limb(p, [S, [m[0] + (E[0] - m[0]) * 0.9, m[1] + (E[1] - m[1]) * 0.9]], CARDI, 60, 5);
  p.stroke([[m[0] + (E[0] - m[0]) * 0.7 - 24, m[1] + (E[1] - m[1]) * 0.7], [m[0] + (E[0] - m[0]) * 0.7 + 24, m[1] + (E[1] - m[1]) * 0.7]], 6, CARDI_DK);
  handAt(p, Wr, ang ?? Math.atan2(Wr[0] - E[0], -(Wr[1] - E[1])), kind, mirror);
};

/** the straw sun hat (head-local), lifted by `lift` (a), tilted rot; down = tipped over the eyes (asleep) */
const strawHat = (p: Pen, a: number, lift: number, rot: number, down: number) => local(p, 0, -0.74 * a - lift * a + down * 0.42 * a, rot, () => {
  // the brim (a wide flat ellipse) + the crown dome + the red band, a woven texture
  const brim = ellPts(0, 0, 1.46 * a, 0.3 * a, 48);
  p.poly(brim, HAT, 5);
  p.clip(brim, () => { for (let i = -8; i <= 8; i++) p.stroke([[i * 0.18 * a, -0.4 * a], [i * 0.18 * a + 0.1 * a, 0.4 * a]], 2.5, rgba(HAT_DK, 0.6)); p.ell(0, 0.12 * a, 1.4 * a, 0.2 * a, rgba(HAT_DK, 0.35), 0); });
  p.poly(brim, null, 5);
  const crown: P2[] = [...thru([-0.78 * a, -0.02 * a], [-0.7 * a, -0.5 * a], [0, -0.62 * a], 10), ...thru([0, -0.62 * a], [0.7 * a, -0.5 * a], [0.78 * a, -0.02 * a], 10).slice(1), ...thru([0.78 * a, -0.02 * a], [0, 0.08 * a], [-0.78 * a, -0.02 * a], 10).slice(1)];
  p.poly(crown, HAT, 5);
  p.clip(crown, () => { for (let i = 0; i < 6; i++) p.stroke([[-a, -0.55 * a + i * 0.1 * a], [a, -0.5 * a + i * 0.1 * a]], 2.5, rgba(HAT_DK, 0.55)); p.ell(-0.3 * a, -0.42 * a, 0.25 * a, 0.08 * a, rgba(WHITE, 0.5), 0); });
  p.poly(crown, null, 5);
  p.poly([...thru([-0.79 * a, -0.06 * a], [0, 0.04 * a], [0.79 * a, -0.06 * a], 10), ...thru([0.77 * a, -0.2 * a], [0, -0.1 * a], [-0.77 * a, -0.2 * a], 10)], HAT_BAND, 4);
  p.ell(0.5 * a, -0.14 * a, 0.12 * a, 0.08 * a, "#ffd23a", 3.5);   // a little flower on the band
});

/** GRANDPA's head (head-local): bald dome, white tufts, ears, face (glasses, brows, moustache), the hat */
const gpaHead = (p: Pen, s: GpaS) => {
  const a = GPA_A, lt = s.light, ph = s.ph, P = s.pose, u = a / 50, sleep = P === "sleep";
  // ears + white tufts over them
  for (const sd of [-1, 1]) {
    p.ell(sd * 0.98 * a, 0.1 * a, 0.2 * a, 0.27 * a, GPA_SKIN, 4.5);
    p.poly(puffPts(sd * 0.86 * a, -0.28 * a, 0.3 * a, 0.22 * a, 6, 3 + sd), TUFT, 4);
  }
  const hp = blobPts(0, 0, { ...headBlob(41, a, 0), nBot: 2.9 });
  p.shadedFill(hp, GPA_SKIN, mul(GPA_SKIN, SH_SKIN), lt, a, 0.4);
  p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
  // forehead wrinkles + rosy cheeks
  for (let i = 0; i < 2; i++) p.arc(0, -0.5 * a - i * 0.1 * a, 0.36 * a, 0.08 * a, 200, 340, 1.8 * u, rgba("#a06a5a", 0.7));
  for (const sd of [-1, 1]) glow(p, sd * 0.58 * a, 0.28 * a, 0.26 * a, "#ff6a6a", P === "party" || P === "photo" ? 0.6 : 0.35);
  // the eyes behind round glasses
  const gy = (P === "squint" ? 0.02 : -0.08) * a, gx = 0.4 * a, gr = 0.27 * a;
  for (const sd of [-1, 1]) {
    const x = sd * gx;
    if (!sleep) p.ell(x, gy, gr, gr, rgba("#eaf6ff", 0.9), 0);
    const ey = gy + 0.02 * a;
    if (sleep) { /* under the hat brim */ }
    else if (P === "party" || P === "photo") p.arc(x, ey + 6, 0.13 * a, 0.1 * a, 200, 340, 3.6 * u);
    else if (P === "squint") {
      if (sd < 0) p.stroke([[x - 0.12 * a, ey], [x + 0.12 * a, ey + 2]], 3.4 * u);
      else { p.ell(x, ey, 0.09 * a, 0.08 * a, INK, 0); p.stroke([[x - 0.14 * a, ey - 0.07 * a], [x + 0.14 * a, ey - 0.1 * a]], 3.4 * u); }
    } else if (s.lid >= 1) p.stroke([[x - 0.1 * a, ey + 2], [x + 0.1 * a, ey + 2]], 3.2 * u);
    else { p.ell(x - 0.03 * a, ey, 0.075 * a, 0.09 * a, INK, 0); p.dot(x - 0.05 * a, ey - 0.03 * a, 2.2 * u, WHITE); }
    if (!sleep) {
      p.ell(x, gy, gr, gr, null, 2.6 * u);
      p.stroke(thru([x - 0.62 * gr, gy - 0.3 * gr], [x - 0.45 * gr, gy - 0.62 * gr], [x - 0.12 * gr, gy - 0.74 * gr], 6), 2.2 * u, rgba(WHITE, 0.95));
    }
  }
  if (!sleep) { p.stroke(thru([-gx + gr, gy - 0.05 * a], [0, gy - 0.12 * a], [gx - gr, gy - 0.05 * a], 6), 2.4 * u); for (const sd of [-1, 1]) p.stroke([[sd * (gx + gr), gy - 0.05 * a], [sd * 0.98 * a, gy - 0.02 * a]], 2.2 * u); }
  // white bushy brows (over the glasses' rims)
  if (!sleep) for (const sd of [-1, 1]) {
    const x = sd * gx, by = gy - gr - 0.06 * a, knit = P === "squint" ? (sd < 0 ? 0.06 : -0.02) * a : P === "party" || P === "photo" ? -0.06 * a : 0;
    p.poly(puffPts(x + sd * 0.04 * a, by + knit, 0.24 * a, 0.08 * a, 5, 7 + sd), TUFT, 3.5);
  }
  // the nose: red + bulbous
  p.ell(0, 0.2 * a, 0.17 * a, 0.14 * a, "#f08070", 2.4 * u); p.dot(-0.05 * a, 0.15 * a, 2.6 * u, "rgba(255,255,255,0.8)");
  // the mouth (under the moustache)
  const my = 0.56 * a;
  if (sleep) { const o = ph ? 1 : 0.7; p.ell(0, my, 0.13 * a, 0.12 * a * o, MOUTH, 2.6 * u); }
  else if (P === "party" || P === "photo") { p.ell(0, my - 0.04 * a, 0.3 * a, 0.2 * a, MOUTH, 0, 0, 180); p.ell(0.03 * a, my + 0.06 * a, 0.13 * a, 0.06 * a, TONGUE, 0); p.ell(0, my - 0.04 * a, 0.3 * a, 0.2 * a, null, 2.8 * u, 0, 180); }
  else if (P === "squint") p.ell(0.04 * a, my, 0.06 * a, 0.05 * a, MOUTH, 2.4 * u);
  else p.arc(0, my - 0.06 * a, 0.16 * a, 0.08 * a, 20, 160, 3 * u);
  // the WALRUS moustache (two big drooping white sweeps)
  for (const sd of [-1, 1]) {
    const m: P2[] = [...thru([0, 0.3 * a], [sd * 0.3 * a, 0.26 * a], [sd * 0.5 * a, 0.42 * a + (sleep && ph ? 0.03 * a : 0)], 8), ...thru([sd * 0.5 * a, 0.42 * a + (sleep && ph ? 0.03 * a : 0)], [sd * 0.4 * a, 0.52 * a], [sd * 0.3 * a, 0.47 * a], 6).slice(1), ...thru([sd * 0.3 * a, 0.47 * a], [sd * 0.14 * a, 0.44 * a], [0, 0.46 * a], 6).slice(1)];
    p.poly(m, TUFT, 4.5);
    p.stroke(thru([sd * 0.06 * a, 0.36 * a], [sd * 0.22 * a, 0.36 * a], [sd * 0.36 * a, 0.44 * a], 6), 1.8 * u, rgba("#a8a8b8", 0.8));
  }
  // THE HAT: on his head / lifted high (photo) / tipped down over his eyes (asleep)
  const k = s.k ?? 0;
  if (P === "photo") strawHat(p, a, 0.24 * k, -0.22 * k, 0);   // (fixB #4) a modest tip, held by the brim (never floating)
  else if (sleep) strawHat(p, a * 1.15, 0, -0.1, 1.3);   // (fixB #5) tipped right down over his eyes: he reads ASLEEP
  else strawHat(p, a, 0, -0.04, 0);
};

/** GRANDPA (one card: design units, soles at the ground) */
export const drawGpa = (p: Pen, s: GpaS) => {
  const olS = p.ol; p.ol = 5;
  const H = GPA_HEAD, P = s.pose, ph = s.ph, lt = s.light, seat = GPA_SEAT_Y, a = GPA_A, j = ph ? 1 : -1;
  const breathe = P === "sleep" ? (ph ? 6 : 0) : 0;
  // ---- legs: shins down to the sandals (white socks), knobbly knees ----
  for (const sd of [-1, 1]) {
    const kx = 300 + sd * 78, ax = 300 + sd * 82;
    limb(p, [[kx, seat - 8], [ax, 934]], GPA_SKIN, 50, 5);
    p.ell(kx, seat - 6, 30, 26, GPA_SKIN, 4.5); p.arc(kx, seat - 4, 14, 8, 200, 340, 2.4, rgba("#a06a5a", 0.7));
    p.poly(rrect(ax - 27, 900, ax + 27, 944, 10), WHITE, 4.5);
    p.stroke([[ax - 25, 910], [ax + 25, 910]], 4, "#8ab8e0");
    // the sandal: a brown sole + two straps
    p.poly(rrect(ax - 36 + sd * 6, 944, ax + 36 + sd * 6, 975, 12), "#7a4a2a", 4.5);
    p.poly(rrect(ax - 30 + sd * 6, 938, ax + 30 + sd * 6, 952, 6), "#a86a3a", 3.5);
  }
  // ---- the lap: khaki shorts ----
  p.poly(rrect(176, seat - 64, 424, seat + 6, 30), SHORTS, 5);
  p.stroke([[300, seat - 60], [300, seat + 2]], 3, rgba(SHORTS_DK, 0.8));
  for (const sd of [-1, 1]) p.poly(rrect(300 + sd * 78 - 46, seat - 30, 300 + sd * 78 + 46, seat + 8, 14), SHORTS, 4.5);
  // ---- the torso: a round belly, the shirt, the open cardigan ----
  const bc: P2 = [300, 690 - breathe * 0.4], RX = 134 + breathe * 0.5, RY = 124 + breathe;
  const body = blobPts(bc[0], bc[1], { a: RX, b: RY, nTop: 2.2, nBot: 2.4, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 61 }, 60);
  p.shadedFill(body, CARDI, mul(CARDI, SH_CLOTH), lt, RX, 0.4);
  p.clip(body, () => {
    const shirt: P2[] = [[268, 560], [332, 560], [356, 700], [348, 830], [252, 830], [244, 700]];
    p.poly(shirt, SHIRT, 4);
    for (let i = 0; i < 9; i++) p.dot(262 + (i % 3) * 36 + (Math.floor(i / 3) % 2) * 18, 610 + Math.floor(i / 3) * 60, 6, "#7ab0d8");
    for (let i = 0; i < 4; i++) p.dot(244 - 8, 620 + i * 52, 7, "#e8d8a8");
    for (let i = 0; i < 6; i++) p.stroke([[170 + i * 5, 560 + i * 50], [190 + i * 5, 560 + i * 50 + 30]], 3, rgba(CARDI_DK, 0.7));
  });
  p.inkRing(body, 5, thickAngle(lt), 0.4);
  // collar
  for (const sd of [-1, 1]) p.poly([[300, 600], [300 + sd * 40, 566], [300 + sd * 72, 584], [300 + sd * 30, 626]], SHIRT, 4);
  // ---- arms ----
  const SL: P2 = [192, 618], SR: P2 = [408, 618];
  switch (P) {
    case "swat": // a lazy swat beside his cheek (screen-left hand), the other on the armrest
      gArm(p, SL, [150, 700], [190 + 22 * j, 560], "open", false, -0.2 + 0.25 * j);
      gArm(p, SR, [470, 720], [452, 800], "rest", true, 2.9);
      break;
    case "party": // delighted: clapping above his belly (2 drawings)
      gArm(p, SL, [150, 720], [268 - 18 * j, 690], "open", false, 1.1);
      gArm(p, SR, [450, 720], [332 + 18 * j, 690], "open", true, -1.1);
      break;
    case "photo": { // tipping his hat high with the screen-right hand, the other a thumbs-up
      const k = s.k ?? 0;
      gArm(p, SL, [148, 720], [196, 656], "thumb", false, 0);
      const r = 0.22 * k, ex = 300 + 1.3 * a * Math.cos(r), ey = H[1] - 0.74 * a - 0.24 * a * k - 1.3 * a * Math.sin(r);   // (fixB #4) the brim near its right end
      gArm(p, SR, [470 + 10 * k, 640 - 50 * k], [ex - 4, ey + 40], "grip", true, -0.15);
      break;
    }
    case "sleep": // hands folded on the belly
      gArm(p, SL, [180, 740], [278, 744 - breathe], "rest", false, 1.7);
      gArm(p, SR, [420, 740], [322, 748 - breathe], "rest", true, -1.7);
      break;
    default: // hands on the armrests
      gArm(p, SL, [130, 720], [148, 800], "rest", false, -2.9);
      gArm(p, SR, [470, 720], [452, 800], "rest", true, 2.9);
  }
  // ---- the head ----
  p.poly(rrect(H[0] - 40, H[1] + 0.6 * a, H[0] + 40, 610, 16), GPA_SKIN, 4.5);
  local(p, H[0], H[1] + (P === "sleep" ? 6 + breathe * 0.3 : 0), P === "sleep" ? 0.07 : P === "squint" ? -0.06 : P === "party" ? 0.04 * j : 0, () => gpaHead(p, s));
  p.ol = olS;
};
void tapered;
