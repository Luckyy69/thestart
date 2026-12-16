// OWNER: cast. BEAN for "Off and On Again" (NEW drawing: the channel's BEAN, bean head, messy brown hair, red nose, a
// tomato-and-cream STRIPED tee, grey-green joggers, mismatched socks, a big green over-ear GAMING HEADSET round his neck).
// HEADRUSH rewrite: seated "couch" (dangling legs) + "strain"; standing spring / up / meme / steady / rise / thumbs.
// Two cards (cast.ts): a BODY card (torso, legs, arms, controller) and a sharper HEAD card 1 cm in front (head, face,
// hair, the static spikes), both drawn here in shared "bean units" (soles / seat y 975, centre x 300; 1 unit = SU * 0.95 m).
//   SIT (shot 1, seat on the rug): "game" (tongue out, eyes locked on the TV, thumbs MASHING: 2 drawings) | "glance"
//     (looks down at his foot, puzzled; the controller sags).
//   STAND (shots 3 + 5, on his right leg = screen left; the left leg lifted, its foot = the FOOT card):
//     "meme" (THE PEAK: eyes HUGE, an "EEEE" gritted-teeth grimace, hair standing STRAIGHT UP with static, little
//     lightning crackles, arms flung out, fingers splayed; 2 drawings jitter) | "hop" (airborne / crouch drawings) |
//     "ow" (ow ow ow wobble) | "freeze" (mid-wobble, eyes slide to the camera) | "listen" (cradling the foot like a
//     broken gadget, flat mouth, eyes on the TV) | "stare" (deadpan down at the booting foot, one brow up) | "thumbs"
//     (a slow thumbs-up to the TV, tiny relieved smile).
import { Pen, INK, blobPts, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, thru, rgba, rrect, limb, glow, local, SH_HAIR, HAND_WRIST, drawHand, HandK, FaceS, mixP, cl01, letter } from "./cast_kit";

export const SKIN_B = "#ffdcc0";
export const HAIR = "#6a3b22", TEE = "#ff6a4a", TEE_DK = "#c8442e", STRIPE = "#fff0d8", JOG = "#6f8a7a", JOG_DK = "#4c6658";
export const SOCK_R = "#ffd23a", SHOE = "#3a7aff", HS = "#2fbf6a", HS_DK = "#1e7a46";
/** head half-width (bean units) */
export const B_A = 114;
export type BeanMode = "seat" | "couch" | "spring" | "up" | "meme" | "steady" | "strain" | "rise" | "thumbs";
export type BeanS = {
  mode: BeanMode; face: FaceS; lid: number; light: number;
  /** two-drawing phase (thumb mash / meme jitter / knee knock / hop) */ ph: number;
  /** 0..1: squash / crouch (up: landing kick, rise: knees bent) ; couch: 0/1 = which foot swings */ k: number;
  /** 3/4 head turn toward screen +x (-1..1) */ shift?: number;
  /** "seat" mode: the arm pose */ pose?: SeatPose; /** 0..1 the yawn (yawn face + stretch) */ yawn?: number;
  /** the hazard sign: 0..1 raised */ sign?: number; /** extra head tilt (radians) */ tilt?: number;
};
export type SeatPose = "lap" | "sign" | "point" | "fold" | "stretch" | "stretch1" | "stretch1r" | "tap" | "fists" | "meme" | "slump" | "hips" | "memeDown";
/** the seated head centre (design units): 0.83 m above the seat == story FACE6_L.y - BEAN_SOFA_L.y */
export const SIT_HEAD: P2 = [300, 570.5];
export const UP_HEAD: P2 = [300, 342];
/** how far (design units) the seated drawing's dangling shins hang below the seat line (the card is lowered by this) */
export const DANGLE = 185;
export const seated = (s: BeanS) => s.mode === "couch" || s.mode === "strain" || s.mode === "seat";
export const headOf = (s: BeanS): P2 => (seated(s) ? SIT_HEAD : [UP_HEAD[0], UP_HEAD[1] + 120 * (s.mode === "up" || s.mode === "rise" ? s.k : 0)]);

export const sleeve = (p: Pen, sh: P2, el: P2) => {
  const e = mixP(sh, el, 0.42);
  limb(p, [sh, e], TEE, 58, 5);
  p.stroke([mixP(sh, e, 0.4), mixP(sh, e, 0.6)], 56, rgba(STRIPE, 0.9));
};
export const arm = (p: Pen, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.42) => {
  limb(p, [sh, el, wr], SKIN_B, 38, 5); sleeve(p, sh, el);
  const an = hand === "thumb" ? Math.PI / 2 + extra : Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra; // a thumbs-up always points UP
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN_B, mirror)), hk);
};
/** a jogger leg (hip -> knee -> ankle) */
export const leg = (p: Pen, pts: P2[], w = 62) => { limb(p, pts, JOG, w, 5); p.stroke(thru(pts[0], mixP(pts[0], pts[pts.length - 1], 0.5), pts[pts.length - 1], 8), 3, rgba(JOG_DK, 0.5)); };
/** a sneaker (sole centre, pointing sd) */
export const sneaker = (p: Pen, c: P2, sd: number, rot = 0) => local(p, c[0], c[1], rot, () => {
  const sh: P2[] = [[-38 * sd, 0], [-40 * sd, -30], [-10 * sd, -36], [30 * sd, -26], [58 * sd, -14], [60 * sd, 4], [-38 * sd, 4]];
  p.poly(sh, SHOE, 5); p.poly([[-40 * sd, -2], [62 * sd, -2], [62 * sd, 10], [-40 * sd, 10]], WHITE, 4.5);
  p.stroke([[0, -30], [14 * sd, -20]], 3, WHITE); p.stroke([[10 * sd, -33], [24 * sd, -22]], 3, WHITE);
  p.ell(-30 * sd, -42, 16, 9, SOCK_R, 4);
});

// ---------------- the torso (striped tee) + the gaming headset round the neck ----------------
export const torso = (p: Pen, c: P2, RX: number, RY: number, light: number, tilt = 0) => local(p, c[0], c[1], tilt, () => {
  const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 31 }, 60);
  p.shadedFill(pts, TEE, TEE_DK, light, RX, 0.4);
  p.clip(pts, () => { for (let i = 0; i < 6; i++) { const y = -0.7 * RY + i * 0.3 * RY; p.poly(rrect(-2 * RX, y, 2 * RX, y + 0.12 * RY, 2), rgba(STRIPE, 0.9), 0); } });
  p.inkRing(pts, 5, thickAngle(light), 0.4);
  // a little bean logo on the chest pocket ((QA-A A4) off in this short: it read as a badge / button)
  if (POCKET_ON.v) p.poly(rrect(0.25 * RX, -0.45 * RY, 0.62 * RX, -0.12 * RY, 8), mul(TEE, [0.92, 0.9, 0.9]), 4);
  if (POCKET_ON.v) p.ell(0.435 * RX, -0.27 * RY, 0.1 * RX, 0.07 * RY, "#7a4a2a", 2.5);
});
/** (QA-A A4) the chest pocket + bean logo: off in this short */
export const POCKET_ON = { v: false };
/** (QA fix C18) off in this short: the strap + cup read as an unknown device on his chest */
export const HEADSET_ON = { v: false };
export const headset = (p: Pen, H: P2, a: number) => {
  if (!HEADSET_ON.v) return;
  const y = H[1] + 1.02 * a;
  p.stroke(thru([H[0] - 0.62 * a, y - 0.05 * a], [H[0], y + 0.32 * a], [H[0] + 0.62 * a, y - 0.05 * a], 12), 20, INK);
  p.stroke(thru([H[0] - 0.62 * a, y - 0.05 * a], [H[0], y + 0.32 * a], [H[0] + 0.62 * a, y - 0.05 * a], 12), 11, "#3a3a46");
  for (const sd of [-1, 1]) local(p, H[0] + sd * 0.66 * a, y + 0.04 * a, sd * 0.35, () => {
    p.poly(rrect(-0.24 * a, -0.3 * a, 0.24 * a, 0.3 * a, 0.16 * a), HS, 5);
    p.poly(rrect(-0.15 * a, -0.2 * a, 0.15 * a, 0.2 * a, 0.1 * a), HS_DK, 3.5);
    p.dot(0, 0, 0.06 * a, "#9affc8");
  });
  // the mic boom flopping
  p.stroke(thru([H[0] + 0.7 * a, y + 0.2 * a], [H[0] + 0.62 * a, y + 0.55 * a], [H[0] + 0.32 * a, y + 0.62 * a], 8), 9, INK);
  p.dot(H[0] + 0.3 * a, y + 0.62 * a, 12, "#3a3a46");
};
// ---------------- the game controller ----------------

// ---------------- the BODY card ----------------

// ---------------- hair ----------------
export const hairCap = (p: Pen, a: number, light: number, col = HAIR, wilt = 0) => {
  const hd = mul(col, SH_HAIR);
  const cap: P2[] = [...thru([-1.0 * a, 0.0 * a], [-0.8 * a, -0.9 * a], [0.02 * a, -1.04 * a], 10), ...thru([0.02 * a, -1.04 * a], [0.8 * a, -0.9 * a], [1.0 * a, -0.05 * a], 10).slice(1),
    ...thru([1.0 * a, -0.05 * a], [0.86 * a, -0.42 * a], [0.56 * a, -0.5 * a], 6).slice(1), [0.42 * a, -0.34 * a], [0.3 * a, -0.5 * a],
    ...thru([0.3 * a, -0.5 * a], [0.06 * a, -0.32 * a], [-0.16 * a, -0.46 * a], 8).slice(1), [-0.3 * a, -0.3 * a], [-0.46 * a, -0.48 * a],
    ...thru([-0.46 * a, -0.48 * a], [-0.82 * a, -0.32 * a], [-1.0 * a, 0.0 * a], 6).slice(1)];
  p.gradFill(cap, col, hd, light, 0.3); p.poly(cap, null, 5);
  // two cowlick tufts on top ((Home Smell) wilt 0..1: they flop over sideways, drooping like a sad plant)
  const rt = (q: P2[], c: P2, an: number): P2[] => q.map(([x, y]) => [c[0] + (x - c[0]) * Math.cos(an) - (y - c[1]) * Math.sin(an), c[1] + (x - c[0]) * Math.sin(an) + (y - c[1]) * Math.cos(an)] as P2);
  const w = Math.max(0, Math.min(1, wilt));
  p.poly(rt([[-0.1 * a, -1.0 * a], [-0.26 * a, -1.32 * a], [0.06 * a, -1.04 * a]], [-0.02 * a, -1.02 * a], -1.75 * w), col, 4.5);
  p.poly(rt([[0.08 * a, -1.02 * a], [0.22 * a, -1.26 * a], [0.24 * a, -0.98 * a]], [0.16 * a, -1.0 * a], 1.6 * w), col, 4.5);
};
/** (QA fix A2) BEAN's head blob (headBlob seed 23) bulges ~10 % to screen-LEFT (its outline at x -1.10 a vs +0.90 a at ear height), so a
 *  symmetric ear at -0.98 a hid behind the head: each ear sits 0.08 a OUTSIDE its own side of the outline (head-local, units of a) */
export const EAR_XK = (sd: number) => (sd < 0 ? -1.18 : 0.98);
export const ear = (p: Pen, sd: number, a: number, skin: string) => {
  local(p, EAR_XK(sd) * a, 0.08 * a, 0, () => {
    p.ell(0, 0, 0.17 * a, 0.23 * a, skin, 4.5);
    p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
  });
};

// ---------------- the HEAD card ----------------
void cl01;

// ======================================================================================================================
// "Catch This Yawn": BEAN SEATED (the bus seat / the sofa) with a pose per beat (s.mode "seat", s.pose). Drawn in the same
// bean units as "couch" (the card is lowered by DANGLE: the shins hang below the seat line).
// ======================================================================================================================
/** the yellow hazard sign "WARNING: / YAWN ZONE" with a little orange beacon on top (centre c, w x h) */
export const hazardSign = (p: Pen, c: P2, rot: number, ph: number, w = 340, h = 160) => local(p, c[0], c[1], rot, () => {
  const W = w / 2, Hh = h / 2;
  // the beacon (two drawings: the light sweeps left / right)
  p.poly(rrect(-22, -Hh - 14, 22, -Hh + 2, 4), "#4a4a5a", 4);
  p.ell(0, -Hh - 30, 18, 20, "#ff8a1a", 4.5, 180, 360); p.poly(rrect(-19, -Hh - 31, 19, -Hh - 14, 3), "#ff8a1a", 4.5);
  glow(p, 0, -Hh - 26, 36, "#ffb03a", 0.55);
  for (const sd of [-1, 1]) if ((sd > 0) === (ph === 1)) p.poly([[sd * 14, -Hh - 32], [sd * 70, -Hh - 56], [sd * 74, -Hh - 6], [sd * 14, -Hh - 20]], rgba("#ffd23a", 0.75), 0);
  p.dot(-5, -Hh - 34, 4, "rgba(255,255,255,0.9)");
  // the board: hazard-striped rim, yellow face
  const bd = rrect(-W, -Hh, W, Hh, 14);
  p.poly(bd, "#ffd21a", 0);
  p.clip(bd, () => { for (let i = -8; i < 9; i++) p.poly([[i * 44, -Hh - 10], [i * 44 + 22, -Hh - 10], [i * 44 + 22 + 2 * Hh + 20, Hh + 10], [i * 44 + 2 * Hh + 20, Hh + 10]], INK, 0); p.poly(rrect(-W + 16, -Hh + 16, W - 16, Hh - 16, 8), "#ffd21a", 3.5); });
  p.poly(bd, null, 5.5);
  // a sleepy yawning triangle icon + the words
  local(p, -W + 62, 4, 0, () => { p.poly([[0, -40], [38, 30], [-38, 30]], "#ffd21a", 6); p.ell(0, 8, 9, 12, INK, 0); p.stroke([[-12, -6], [-4, -8]], 3); p.stroke([[4, -8], [12, -6]], 3); });
  letter(p, "WARNING:", 34, -26, 46, INK, 0, 0, w - 140);
  letter(p, "YAWN ZONE", 34, 26, 46, "#e8302a", 7, 0, w - 140);
});
