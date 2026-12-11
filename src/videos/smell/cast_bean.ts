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
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { yawnHeadPts, yawnFace, memeHead, tearDrop } from "./cast_yawn";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, limb, glow, local, SH_SKIN, SH_HAIR, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, zig, cl01, letter } from "./cast_kit";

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
const controller = (p: Pen, c: P2, ph: number) => local(p, c[0], c[1], -0.06, () => {
  const body: P2[] = [...thru([-92, -18], [0, -40], [92, -18], 12), ...thru([92, -18], [112, 40], [74, 52], 6).slice(1), ...thru([74, 52], [0, 22], [-74, 52], 10).slice(1), ...thru([-74, 52], [-112, 40], [-92, -18], 6).slice(1)];
  p.poly(body, "#3a3550", 5);
  p.clip(body, () => p.ell(10, -26, 90, 20, rgba(WHITE, 0.18), 0));
  // d-pad + buttons (red/green/blue/yellow) + glowing centre
  p.poly([[-62, -6], [-50, -6], [-50, -18], [-40, -18], [-40, -6], [-28, -6], [-28, 4], [-40, 4], [-40, 16], [-50, 16], [-50, 4], [-62, 4]], "#1a1828", 2);
  for (const [x, y, col] of [[46, -10, "#ff4a5a"], [60, 2, "#3aff8a"], [46, 14, "#4ab0ff"], [32, 2, "#ffd23a"]] as const) p.dot(x, y + (ph && x === 46 && y < 0 ? 2 : 0), 7, col);
  glow(p, 0, -6, 20, "#7affff", 0.8);
  // the cable down to the console (off the card, screen right)
  p.stroke(thru([0, -38], [40, -70], [120, -40], 8), 5, "#2a2838");
});
/** thumb-mash motion ticks */
const mash = (p: Pen, c: P2, ph: number) => {
  for (const [x, y] of [[-60, -40], [56, -36]] as const) for (let i = 0; i < 3; i++) {
    const a0 = rad(-130 + i * 40 + (ph ? 12 : -12));
    p.stroke([[c[0] + x + Math.cos(a0) * 34, c[1] + y + Math.sin(a0) * 34], [c[0] + x + Math.cos(a0) * 50, c[1] + y + Math.sin(a0) * 50]], 4.5, INK);
  }
};

// ---------------- the BODY card ----------------
const seatedBody = (p: Pen, s: BeanS) => {
  const H = SIT_HEAD, ph = s.ph, strain = s.mode === "strain", lt = s.light, g = p.g;
  g.save(); g.translate(0, -DANGLE); // the card is lowered by DANGLE: the shins hang below the seat line
  const sw = strain ? 0 : s.k ? 16 : -16; // the dangling feet kick, one then the other
  // the dangling shins + sneakers (behind the knees)
  for (const sd of [-1, 1]) {
    const kick = sd === -1 ? sw : -sw, kx = 300 + sd * 82, fx = kx + sd * 6 + kick * 0.9, fy = 1140 + (kick > 0 ? -10 : 0);
    leg(p, [[kx, 950], [kx + kick * 0.4, 1040], [fx, fy - 40]], 58);
    sneaker(p, [fx - sd * 6, fy + 2], sd, sd * 0.1 + kick * 0.004);
  }
  // seat + thighs reaching toward the camera (knees = the two caps)
  p.ell(306, 934, 112, 44, JOG, 5);
  p.poly(rrect(214, 892, 398, 914, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  for (const sd of [-1, 1]) { p.ell(300 + sd * 84, 948, 46, 40, JOG, 5); p.stroke(thru([300 + sd * 62, 934], [300 + sd * 88, 944], [300 + sd * 106, 960], 6), 3, rgba(JOG_DK, 0.5)); }
  // neck + torso leaning back against the sofa (hunched in the strain)
  const hunch = strain ? 14 : 0;
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 690 + hunch, 14), SKIN_B, 4.5);
  torso(p, [306, 772 + hunch], 104, 112, lt, strain ? 0.02 : -0.06);
  headset(p, [H[0], H[1] + hunch * 0.5], B_A);
  if (strain) {
    // fists planted on the knees, elbows out, shoulders up round the ears
    arm(p, [222, 718], [140, 800], [214, 934], "fist", false, 0.2);
    arm(p, [390, 718], [470, 800], [386, 934], "fist", true, -0.2);
  } else {
    const C: P2 = [318, 742], j = ph ? 4 : 0;
    arm(p, [222, 712], [160, 800], [C[0] - 74, C[1] + 10 - j], "pad", false, 0.9);
    arm(p, [394, 712], [452, 808], [C[0] + 74, C[1] + 10 + j], "pad", true, -0.9);
    controller(p, C, ph);
    mash(p, C, ph);
  }
  g.restore();
};
/** the standing BEAN (spring / up / meme / steady / rise / thumbs); k = squash / crouch */
const standBody = (p: Pen, s: BeanS) => {
  const H = headOf(s), m = s.mode, ph = s.ph, lt = s.light, g = p.g, k = s.k;
  const drop = m === "up" || m === "rise" ? 120 * k : 0, j = ph ? 10 : -10;
  const air = m === "spring";
  // ---- legs ----
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 38, 662 + drop];
    let knee: P2, foot: P2;
    if (air) { knee = sd < 0 ? [212, 790] : [388, 748]; foot = sd < 0 ? [236, 888] : [356, 842]; }
    else if (m === "meme") { const kn = (ph ? 1 : -1) * sd; knee = [300 + sd * (30 + 10 * kn), 810]; foot = [300 + sd * (62 + 10 * kn), 950]; }
    else { const bend = (m === "up" || m === "rise") ? k : 0; knee = [300 + sd * (46 + 52 * bend), 806 + 8 * bend - drop * 0.1]; foot = [300 + sd * 44, 950]; }
    leg(p, [hip, knee, foot], 64);
    if (air || k > 0.1) p.ell(knee[0], knee[1], 38, 34, JOG, 5);
    sneaker(p, [foot[0] - sd * 6, foot[1] + 22], sd, air ? sd * 0.5 : 0);
  }
  g.save(); g.translate(0, drop);
  p.ell(300, 650, 98, 46, JOG, 5);
  p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] - drop + 0.5 * B_A, H[0] + 0.24 * B_A, 462, 14), SKIN_B, 4.5);
  torso(p, [300, 538], 100, 112, lt, m === "meme" ? (ph ? 0.04 : -0.04) : m === "steady" ? -0.03 : 0);
  headset(p, [H[0], H[1] - drop], B_A);
  const SR: P2 = [214, 462], SL: P2 = [386, 462];
  switch (m) {
    case "up": // fists on his hips, elbows out, bouncing on his toes (keeps the tummy clear for the x-ray)
      arm(p, SR, [132, 560], [226, 646], "fist", false, 0.6);
      arm(p, SL, [468, 560], [374, 646], "fist", true, -0.6);
      break;
    case "spring": { // both arms THROWN up, the controller flung away
      arm(p, SR, [138, 360], [112, 230 + j], "fist", false, -0.1);
      arm(p, SL, [462, 340], [490, 190 - j], "splay", true, 0.2);
      break;
    }
    case "meme": // arms flung out for balance, fingers splayed, jittering
      arm(p, SR, [124, 400 + j], [70, 300 - j], "splay", false, -0.25);
      arm(p, SL, [476, 400 - j], [530, 300 + j], "splay", true, 0.25);
      for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.stroke([[300 + sd * (128 + 8 * i), 520 + i * 40], [300 + sd * (150 + 8 * i), 512 + i * 40 + (ph ? 6 : -6)]], 6, INK);
      break;
    case "steady": // a sheepish scratch of the back of the head, the other hand on his hip
      arm(p, SR, [150, 560], [214, 640], "fist", false, 0.6);
      arm(p, SL, [490, 380], [420, 250 + (ph ? 6 : -6)], "open", true, -0.5);
      break;
    case "rise": // cautious: arms out like a tightrope walker
      arm(p, SR, [120, 470], [50, 430 + j * 0.4], "open", false, -0.9);
      arm(p, SL, [480, 470], [550, 430 - j * 0.4], "open", true, 0.9);
      break;
    case "thumbs": // a tiny proud thumbs-up, the other fist on his hip
      arm(p, SR, [150, 560], [214, 640], "fist", false, 0.6);
      arm(p, SL, [474, 500], [500, 408], "thumb", false, 0);
      break;
    default: break;
  }
  g.restore();
  if (air) { // the game controller, flung off screen-right on its cable, spinning
    local(p, 520, 150 + (ph ? 8 : -8), (ph ? 0.5 : 0.8), () => { controller(p, [0, 0], 0); });
    for (let i = 0; i < 3; i++) p.stroke([[470 - i * 22, 560 + i * 36], [470 - i * 22 + 14, 500 + i * 36]], 6, INK);
  }
};
export const drawBeanBody = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  if (s.mode === "seat") seatBody(p, s); else if (seated(s)) seatedBody(p, s); else standBody(p, s);
  p.ol = olS;
};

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
/** THE MEME hair: every strand standing STRAIGHT UP with static, crackling, two drawings */
export const staticHair = (p: Pen, a: number, ph: number, k = 1) => {
  const n = 19;
  for (let i = 0; i < n; i++) {
    const u = i / (n - 1), bx = (u - 0.5) * 1.9 * a, by = -0.3 * a - 0.66 * a * Math.sin(u * Math.PI);
    const L = a * (0.7 + 0.95 * Math.sin(u * Math.PI) + 0.3 * rnd(9, i)) * k, lean = (u - 0.5) * 0.45 + (ph ? 0.05 : -0.05) * ((i % 2) * 2 - 1);
    const w = 0.09 * a, d: P2 = [Math.sin(lean), -Math.cos(lean)], nn: P2 = [-d[1], d[0]];
    const kink = (ph ? 1 : -1) * ((i % 2) * 2 - 1) * 0.06 * a;
    const tip: P2 = [bx + d[0] * L, by + d[1] * L];
    const mid: P2 = [bx + d[0] * L * 0.5 + nn[0] * kink, by + d[1] * L * 0.5 + nn[1] * kink];
    const pts: P2[] = [[bx + nn[0] * w, by + nn[1] * w], [mid[0] + nn[0] * w * 0.6, mid[1] + nn[1] * w * 0.6], tip, [mid[0] - nn[0] * w * 0.6, mid[1] - nn[1] * w * 0.6], [bx - nn[0] * w, by - nn[1] * w]];
    p.poly(pts, i % 2 ? HAIR : mul(HAIR, [1.25, 1.12, 1.05]), 4.5);
  }
  // static crackles jumping between the spikes
  for (let i = 0; i < 5; i++) {
    const x0 = (-0.85 + i * 0.4) * a + (ph ? 8 : -8), y0 = -1.5 * a - 0.35 * a * Math.sin((i / 4) * Math.PI) + (i % 2 ? 0.25 * a : 0);
    const pts = zig([x0, y0], [x0 + 0.38 * a, y0 - 0.08 * a + (ph ? -10 : 10)], 4, 0.07 * a, i * 7 + ph);
    p.stroke(pts, 13, INK); p.stroke(pts, 6, "#fff27a");
  }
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
/** the SHARED strain face (BEAN on the couch == the pilot): puffed cheeks behind the head, the red flush over it, the temple
 *  vein + a sweat drop on top. k 0..1 = how hard he squeezes */
export const strainBehind = (p: Pen, a: number, skin: string, k = 1) => { for (const sd of [-1, 1]) p.ell(sd * (0.7 + 0.16 * k) * a, 0.34 * a, 0.3 * a * k, 0.28 * a * k, skin, 5); };
export const strainFlush = (p: Pen, a: number, hp: P2[], k = 1) => p.clip(hp, () => { glow(p, 0, 0.15 * a, 1.2 * a, "#ff2a3a", 0.62 * k); glow(p, 0, 0.5 * a, 0.7 * a, "#ff1a2a", 0.3 * k); });
export const strainOn = (p: Pen, a: number, ph: number, k = 1, brow = false) => {
  local(p, 0.62 * a, -0.58 * a, 0.3, () => { const kk = (ph ? 1.14 : 1) * k; for (const r of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) local(p, 0, 0, r, () => p.stroke(thru([4 * kk, -16 * kk], [9 * kk, -9 * kk], [16 * kk, -4 * kk], 5), 5.5, "#c8102e")); });
  local(p, brow ? -0.7 * a : -1.05 * a, (brow ? -0.36 : -0.15) * a + (ph ? 4 : 0), -0.2, () => p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.12 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5));
};
export const drawBeanHead = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, m = s.mode, lt = s.light, ph = s.ph, meme = m === "meme", H = headOf(s), strain = m === "strain";
  const tilt = m === "couch" ? 0.08 : meme ? (ph ? 0.03 : -0.03) : m === "strain" ? (ph ? 0.015 : -0.015) : m === "steady" ? 0.08 : m === "spring" ? -0.06 : m === "rise" ? 0 : m === "thumbs" ? 0.06 : 0;
  local(p, H[0], H[1], tilt, () => {
    if (meme) staticHair(p, a, ph, 0.8);
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    if (strain) strainBehind(p, a, skin);
    let hp = blobPts(0, 0, headBlob(23, a, 0));
    if (meme) hp = hp.map(([x, y]) => [x * (1 + (ph ? 0.012 : -0.012)), y * 1.05] as P2); // stretched TALL by the jolt
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (meme) p.clip(hp, () => { glow(p, 0, 0.4 * a, 0.9 * a, "#fff4a0", 0.25); for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.32 * a, 0.3 * a, "#ff5a7a", 0.5); });
    if (strain) strainFlush(p, a, hp);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, skin, s.lid, { nose: strain ? "#ff3a3a" : "#ff5a4a", mouthDy: meme ? 4 : 0, shift: s.shift });
    if (strain) strainOn(p, a, ph);
    if (meme) { // sweat drops flying off + a vein throb on the temple
      for (const [x, y, r] of [[-1.18, -0.5, -0.7], [1.22, -0.35, 0.7], [-1.25, 0.2, -1.0]] as const) local(p, x * a + (ph ? 5 : -5), y * a, r, () => p.poly([[0, -0.14 * a], [0.07 * a, 0.02 * a], [0, 0.08 * a], [-0.07 * a, 0.02 * a]], "#bfe8ff", 3.5));
      for (const sd of [-1, 1]) {
        const z = zig([sd * 1.12 * a, 0.0], [sd * 1.55 * a, -0.25 * a + (ph ? 10 : -10)], 4, 0.08 * a, sd + 3 + ph); p.stroke(z, 13, INK); p.stroke(z, 6, "#fff27a");
      }
    }
    // hair
    if (!meme) hairCap(p, a, lt);
    else { const band = [...thru([-0.95 * a, -0.3 * a], [0, -1.12 * a], [0.95 * a, -0.3 * a], 12), ...thru([0.95 * a, -0.3 * a], [0, -0.82 * a], [-0.95 * a, -0.3 * a], 12).slice(1)]; p.poly(band, HAIR, 4.5); }
  });
  p.ol = olS;
};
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
/** the pointing-at-you hand (foreshortened: knuckles + the index fingertip aimed at the lens) */
const pointAtYou = (p: Pen, c: P2, k: number) => local(p, c[0], c[1], -0.1, () => {
  p.poly(rrect(-66, -40, 62, 52, 30), SKIN_B, 5);
  for (let i = 0; i < 3; i++) p.arc(-34 + i * 30, 30, 15, 10, 200, 340, 3.5, rgba(INK, 0.6));
  p.poly(rrect(-84, -10, -50, 40, 14), SKIN_B, 4.5); // the thumb
  p.ell(10, -28, 40, 40, SKIN_B, 5); // the index finger coming AT us (its pad + nail)
  p.ell(10, -38, 22, 16, "#ffeee4", 3.5); p.dot(4, -42, 5, "rgba(255,255,255,0.9)");
  for (let i = 0; i < 3; i++) { const an = -2.4 + i * 0.5; p.stroke([[10 + Math.cos(an) * 56, -28 + Math.sin(an) * 56], [10 + Math.cos(an) * 74, -28 + Math.sin(an) * 74]], 5, INK); }
}, k);
const smooth01 = (x: number) => { const u = Math.max(0, Math.min(1, x)); return u * u * (3 - 2 * u); };
const seatBody = (p: Pen, s: BeanS) => {
  const H = SIT_HEAD, ph = s.ph, lt = s.light, g = p.g, P = s.pose ?? "lap", y = s.yawn ?? 0, j = ph ? 5 : -5;
  g.save(); g.translate(0, -DANGLE);
  const kick = P === "meme" ? 1 : 0;
  for (const sd of [-1, 1]) {
    const kx = 300 + sd * 82, fx = kx + sd * (6 + 70 * kick), fy = 1140 - 90 * kick + (kick && ph ? -8 * sd : 0);
    leg(p, [[kx, 950], [kx + sd * 30 * kick, 1040 - 20 * kick], [fx, fy - 40]], 58);
    sneaker(p, [fx - sd * 6, fy + 2], sd, sd * (0.1 + 0.8 * kick));
  }
  p.ell(306, 934, 112, 44, JOG, 5);
  p.poly(rrect(214, 892, 398, 914, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
  for (const sd of [-1, 1]) { p.ell(300 + sd * 84, 948, 46, 40, JOG, 5); p.stroke(thru([300 + sd * 62, 934], [300 + sd * 88, 944], [300 + sd * 106, 960], 6), 3, rgba(JOG_DK, 0.5)); }
  const slump = P === "slump" ? 16 : 0, arch = P === "meme" || P === "stretch" ? -8 * Math.max(y, P === "meme" ? 1 : 0) : 0;
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 690 + slump, 14), SKIN_B, 4.5);
  torso(p, [306, 772 + slump + arch], 104, 112 - arch, lt, P === "slump" ? 0.04 : -0.04);
  headset(p, [H[0], H[1] + slump * 0.5], B_A);
  const SR: P2 = [222, 712 + slump], SL: P2 = [390, 712 + slump];
  const lap = (sd: number) => (sd < 0 ? arm(p, SR, [176, 830], [236, 920], "rest", false, 1.0) : arm(p, SL, [436, 830], [376, 920], "rest", true, -1.0));
  const up = (sd: number, k = 1) => {
    // the big yawn stretch: elbows out, fists up over the head (k: how far up)
    const sh = sd < 0 ? SR : SL, kk = Math.max(k, 0.4), w: P2 = [300 + sd * (60 + 30 * (1 - kk)), H[1] - (150 + 120 * kk) + (sd < 0 ? j : -j) * kk], el: P2 = [300 + sd * (170 + 10 * kk), H[1] - 30 * kk + 60 * (1 - kk)];
    // (qa) below k 0.4 the arms come DOWN to the lap pose (out round the face): no snap from fists-up to lap as the yawn closes
    if (k < 0.4) {
      const m = smooth01(k / 0.4), lw: P2 = sd < 0 ? [236, 920] : [376, 920], le: P2 = sd < 0 ? [176, 830] : [436, 830];
      const w2: P2 = [lw[0] + (w[0] - lw[0]) * m + sd * 90 * Math.sin(m * Math.PI), lw[1] + (w[1] - lw[1]) * m], e2: P2 = [le[0] + (el[0] - le[0]) * m, le[1] + (el[1] - le[1]) * m];
      arm(p, sh, e2, w2, m > 0.5 ? "fist" : "rest", sd > 0, sd * (m > 0.5 ? 0.25 : -1.0));
      return;
    }
    arm(p, sh, el, w, "fist", sd > 0, sd * 0.25);
  };
  switch (P) {
    case "sign": case "point": {
      const r = s.sign ?? 1, one = P === "point", dy = (1 - r) * 330, SC: P2 = [one ? 262 : 300, 332 + dy];
      hazardSign(p, SC, one ? -0.09 : (ph ? 0.015 : -0.015), ph);
      arm(p, SR, [128, 610 + dy * 0.5], [SC[0] - 150, SC[1] + 128], "grip", false, 0.1);   // (qa) held by its bottom CORNERS: "YAWN ZONE" stays clear
      if (one) { arm(p, SL, [450, 800], [396, 730], "fist", true, -0.2, 0.01); pointAtYou(p, [392, 700], 0.82); }
      else arm(p, SL, [472, 610 + dy * 0.5], [SC[0] + 150, SC[1] + 128], "grip", true, -0.1);
      break;
    }
    case "fold": // arms folded (the deadpan "Seriously." / smug)
      arm(p, SR, [180, 800], [352, 790], "rest", false, 1.6);
      arm(p, SL, [430, 800], [262, 800], "rest", true, -1.6);
      break;
    case "stretch": up(-1, y); up(1, y); break;
    case "stretch1": up(-1, y); lap(1); break;
    case "stretch1r": lap(-1); up(1, y); break;   // (qa) only the window-side (screen-right) arm: never across Mom's face beside him
    case "memeDown": { // (qa) 548-556 out of the meme pose with the closing jaw: the Mom-side arm comes straight DOWN behind his head
      const m = smooth01(y), w: P2 = [236 - 4 * m, 920 - 590 * m], e: P2 = [176 + 60 * m, 830 - 270 * m];
      arm(p, SR, e, w, m > 0.5 ? "fist" : "rest", false, m > 0.5 ? 0.05 : 1.0);
      up(1, y);
      break;
    }
    case "hips": // (qa) the smug button: fists on his hips, elbows out (the folded arms read as one plank in the close-up)
      arm(p, SR, [116, 792], [192, 884], "fist", false, -0.35);
      arm(p, SL, [494, 792], [418, 884], "fist", true, 0.35);
      break;
    case "meme": { // arms flung straight UP, fingers splayed (two drawings)
      arm(p, SR, [196, 520 + j], [214, 318 - j], "splay", false, 0.05);   // (qa) the screen-left arm straight up (clear of Mom's face beside him)
      arm(p, SL, [454, 500 - j], [464, 330 + j], "splay", true, 0.15);
      break;
    }
    case "tap": // proud: a hand patting his chest, chin up
      arm(p, SR, [190, 830], [300, 760 + (ph ? -6 : 6)], "pat", false, 1.2);
      lap(1);
      break;
    case "fists": // the fight: fists clenched on his knees, shoulders up
      arm(p, SR, [150, 800], [214, 924], "fist", false, 0.2);
      arm(p, SL, [460, 800], [390, 924], "fist", true, -0.2);
      break;
    case "slump": lap(-1); lap(1); break;
    default: lap(-1); lap(1); break;
  }
  g.restore();
};
/** BEAN's seated head (mode "seat"): kit faces, or the YAWN face (s.yawn) on a stretched head */
export const drawBeanSeatHead = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, lt = s.light, y = s.yawn ?? 0, H = SIT_HEAD, slump = s.pose === "slump" ? 16 : 0;
  local(p, H[0], H[1] + slump * 0.5, (s.tilt ?? 0.04) - 0.1 * y, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    const hp = y > 0.02 ? yawnHeadPts(23, a, y) : blobPts(0, 0, headBlob(23, a, 0));
    if (s.face.e === "puff") strainBehind(p, a, skin, 1.15); // cheeks PUFFED round a held-in yawn
    if (s.face.e === "strain2") strainBehind(p, a, skin, 0.55); // (qa) the button fight: the puffed cheeks stay INSIDE the head outline (they read as giant ears)
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (s.face.e === "puff" || s.face.e === "strain2") p.clip(hp, () => glow(p, 0, 0.25 * a, 1.1 * a, "#ff3a4a", 0.45));
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    if (y > 0.02) yawnFace(p, a, { open: y, skin, ph: s.ph, shift: s.shift, nose: "#ff5a4a" });
    else face(p, s.face, a, skin, s.lid, { nose: "#ff5a4a", shift: s.shift });
    if (s.face.e === "strain2") for (const sd of [-1, 1]) tearDrop(p, sd * 0.62 * a, 0.02 * a + (s.ph ? 4 : 0), 8, sd * 0.3);
    hairCap(p, a, lt);
    // (qa) the strain marks + the sweat drop OVER the hair, the drop on his brow (it was clipped by the hair)
    if (s.face.e === "strain2") { strainOn(p, a, s.ph, 0.8, true); }
  });
  p.ol = olS;
};
/** THE PEAK: BEAN's MEME head (the jaw down to his belly), head centre at SIT_HEAD (design units) */
export const drawBeanMemeHead = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  local(p, SIT_HEAD[0], SIT_HEAD[1], s.ph ? 0.02 : -0.02, () => memeHead(p, B_A, SKIN_B, s.light, s.ph, (pp) => local(pp, 0, -0.06 * B_A, 0, () => hairCap(pp, B_A, s.light)), (pp, sd) => ear(pp, sd, B_A, SKIN_B), s.ph ? 1.02 : 1));
  p.ol = olS;
};
