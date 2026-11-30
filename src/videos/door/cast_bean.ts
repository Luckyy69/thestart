// OWNER: cast. BEAN for "Off and On Again" (NEW drawing: the channel's BEAN, bean head, messy brown hair, red nose, a
// tomato-and-cream STRIPED tee, grey-green joggers, mismatched socks, a big green over-ear GAMING HEADSET round his neck).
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
import { P2, WHITE, rad, rnd, thru, rgba, rrect, limb, glow, local, SH_SKIN, SH_HAIR, HAND_WRIST, drawHand, HandK, FaceS, face, mixP, zig, cl01 } from "./cast_kit";

export const SKIN_B = "#ffdcc0";
export const HAIR = "#6a3b22", TEE = "#ff6a4a", TEE_DK = "#c8442e", STRIPE = "#fff0d8", JOG = "#6f8a7a", JOG_DK = "#4c6658";
export const SOCK_R = "#ffd23a", SHOE = "#3a7aff", HS = "#2fbf6a", HS_DK = "#1e7a46";
/** head half-width (bean units) */
export const B_A = 114;
export type BeanMode = "game" | "glance" | "meme" | "hop" | "ow" | "freeze" | "listen" | "stare" | "thumbs";
export type BeanS = {
  mode: BeanMode; face: FaceS; lid: number; light: number;
  /** two-drawing phase (thumb mash / meme jitter / hop airborne) */ ph: number;
  /** the held foot's centre (bean units, projected onto BEAN's card) */ foot: P2;
  /** 3/4 head turn toward screen +x (-1..1), shot 5 side-eye */ shift?: number;
};
export const SIT_HEAD: P2 = [300, 575];
export const UP_HEAD: P2 = [300, 342];
export const headOf = (s: BeanS): P2 => (s.mode === "game" || s.mode === "glance" ? SIT_HEAD : UP_HEAD);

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
  // a little bean logo on the chest pocket
  p.poly(rrect(0.25 * RX, -0.45 * RY, 0.62 * RX, -0.12 * RY, 8), mul(TEE, [0.92, 0.9, 0.9]), 4);
  p.ell(0.435 * RX, -0.27 * RY, 0.1 * RX, 0.07 * RY, "#7a4a2a", 2.5);
});
export const headset = (p: Pen, H: P2, a: number) => {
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
export const drawBeanBody = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  const lt = s.light, m = s.mode, ph = s.ph;
  if (m === "game" || m === "glance") {
    const H = SIT_HEAD, tilt = -0.06;
    // the knee-up leg (screen left), sneaker planted on the rug
    leg(p, [[250, 880], [150, 760], [140, 940]], 64);
    p.ell(150, 760, 40, 36, JOG, 5);
    sneaker(p, [128, 972], -1);
    // the TUCKED leg: knee forward-centre, the shin folded back under his seat toward the sleepy foot (screen right)
    leg(p, [[300, 900], [235, 935], [330, 950], [440, 942]], 66);
    p.ell(230, 935, 44, 34, JOG, 5);
    p.stroke(thru([300, 965], [370, 970], [450, 958], 8), 4, rgba(JOG_DK, 0.7));
    // the seat (butt on the folded leg)
    p.ell(312, 892, 108, 48, JOG, 5);
    p.poly(rrect(222, 862, 402, 886, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
    // neck + torso leaning back against the sofa
    p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 690, 14), SKIN_B, 4.5);
    torso(p, [306, 772], 104, 112, lt, tilt);
    headset(p, H, B_A);
    // arms + the controller
    const C: P2 = m === "game" ? [318, 742] : [322, 800];
    const j = m === "game" && ph ? 4 : 0;
    arm(p, [222, 712], [160, 800], [C[0] - 74, C[1] + 10 - j], "pad", false, 0.9);
    arm(p, [394, 712], [452, 808], [C[0] + 74, C[1] + 10 + j], "pad", true, -0.9);
    controller(p, C, m === "game" ? ph : 0);
    if (m === "game") mash(p, C, ph);
  } else {
    const H = UP_HEAD, F = s.foot, air = m === "hop" && ph === 1, crouch = m === "hop" && ph === 0;
    // the lifted LEFT leg (screen right): hip -> knee up in front -> shin down to the foot's ankle (the foot card covers it)
    const ank: P2 = [F[0] - 56, F[1] - 96]; // == the foot card's jogger cuff (foot drawn at x1.35)
    const knee: P2 = [Math.max(388, F[0] - 18), F[1] - 196];
    leg(p, [[336, 656], knee, ank], 62);
    p.ell(knee[0], knee[1], 38, 34, JOG, 5);
    // the standing RIGHT leg (screen left)
    if (air) { leg(p, [[262, 662], [246, 800], [262, 930]], 64); sneaker(p, [256, 958], -1, 0.35); }
    else if (crouch) { leg(p, [[262, 668], [212, 800], [258, 948]], 64); p.ell(212, 800, 38, 34, JOG, 5); sneaker(p, [252, 972], -1); }
    else { const w = m === "ow" ? (ph ? 8 : -8) : 0; leg(p, [[262, 662], [252 + w, 815], [262, 950]], 64); sneaker(p, [256, 972], -1); }
    // hips / joggers waistband
    p.ell(300, 650, 98, 46, JOG, 5);
    p.poly(rrect(212, 612, 388, 636, 8), mul(JOG, [0.85, 0.85, 0.9]), 4);
    p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 462, 14), SKIN_B, 4.5);
    torso(p, [300, 538], 100, 112, lt, m === "ow" ? (ph ? 0.05 : -0.05) : m === "freeze" ? 0.05 : 0);
    headset(p, H, B_A);
    const SR: P2 = [214, 462], SL: P2 = [386, 462];
    const j = ph ? 10 : -10;
    switch (m) {
      case "meme": // arms FLUNG out + up, fingers splayed, jittering; vibration ticks off the body
        arm(p, SR, [124, 400 + j], [70, 300 - j], "splay", false, -0.25);
        arm(p, SL, [476, 400 - j], [530, 300 + j], "splay", true, 0.25);
        for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.stroke([[300 + sd * (128 + 8 * i), 520 + i * 40], [300 + sd * (150 + 8 * i), 512 + i * 40 + (ph ? 6 : -6)]], 6, INK);
        break;
      case "hop": // windmilling for balance
        arm(p, SR, [120, air ? 380 : 470], [56, air ? 300 : 430], "splay", false, -0.3);
        arm(p, SL, [480, air ? 470 : 380], [550, air ? 420 : 300], "splay", true, 0.3);
        break;
      case "ow": case "freeze": // elbows out, hands flapping at the wrist ("ow ow ow"); frozen mid-flap
        arm(p, SR, [130, 540 + j], [90, 470 - j], "splay", false, -0.6);
        arm(p, SL, [470, 540 - j], [520, 470 + j], "splay", true, 0.6);
        break;
      case "listen": case "stare": // cradling the sleepy foot in both hands like a broken gadget
        arm(p, SR, [236, 640], [F[0] - 82, F[1] + 26], "cup", false, 1.2);
        arm(p, SL, [478, 580], [F[0] + 78, F[1] - 34], "grip", true, -0.5);
        break;
      case "thumbs": // the heel stays cupped, the other hand gives the TV (screen right) a slow thumbs-up
        arm(p, SR, [236, 640], [F[0] - 82, F[1] + 26], "cup", false, 1.2);
        arm(p, SL, [470, 520], [496, 440], "thumb", false, 0.0);
        break;
      default: break;
    }
  }
  p.ol = olS;
};

// ---------------- hair ----------------
export const hairCap = (p: Pen, a: number, light: number, col = HAIR) => {
  const hd = mul(col, SH_HAIR);
  const cap: P2[] = [...thru([-1.0 * a, 0.0 * a], [-0.8 * a, -0.9 * a], [0.02 * a, -1.04 * a], 10), ...thru([0.02 * a, -1.04 * a], [0.8 * a, -0.9 * a], [1.0 * a, -0.05 * a], 10).slice(1),
    ...thru([1.0 * a, -0.05 * a], [0.86 * a, -0.42 * a], [0.56 * a, -0.5 * a], 6).slice(1), [0.42 * a, -0.34 * a], [0.3 * a, -0.5 * a],
    ...thru([0.3 * a, -0.5 * a], [0.06 * a, -0.32 * a], [-0.16 * a, -0.46 * a], 8).slice(1), [-0.3 * a, -0.3 * a], [-0.46 * a, -0.48 * a],
    ...thru([-0.46 * a, -0.48 * a], [-0.82 * a, -0.32 * a], [-1.0 * a, 0.0 * a], 6).slice(1)];
  p.gradFill(cap, col, hd, light, 0.3); p.poly(cap, null, 5);
  // two cowlick tufts on top
  p.poly([[-0.1 * a, -1.0 * a], [-0.26 * a, -1.32 * a], [0.06 * a, -1.04 * a]], col, 4.5);
  p.poly([[0.08 * a, -1.02 * a], [0.22 * a, -1.26 * a], [0.24 * a, -0.98 * a]], col, 4.5);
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
export const ear = (p: Pen, sd: number, a: number, skin: string) => {
  local(p, sd * 0.98 * a, 0.08 * a, 0, () => {
    p.ell(0, 0, 0.17 * a, 0.23 * a, skin, 4.5);
    p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55));
  });
};

// ---------------- the HEAD card ----------------
export const drawBeanHead = (p: Pen, s: BeanS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, skin = SKIN_B, m = s.mode, lt = s.light, ph = s.ph, meme = m === "meme", H = headOf(s);
  const zap = meme || m === "hop"; // the static hair stays up while hopping; it droops back for "ow"
  const tilt = m === "game" ? 0.08 : m === "glance" ? -0.1 : meme ? (ph ? 0.03 : -0.03) : m === "ow" ? (ph ? 0.07 : -0.07) : m === "freeze" ? 0.07 : m === "stare" ? -0.12 : m === "thumbs" ? 0.06 : 0;
  local(p, H[0], H[1], tilt, () => {
    if (zap) staticHair(p, a, ph, meme ? 1 : 0.8);
    for (const sd of [-1, 1]) ear(p, sd, a, skin);
    let hp = blobPts(0, 0, headBlob(23, a, 0));
    if (meme) hp = hp.map(([x, y]) => [x * (1 + (ph ? 0.012 : -0.012)), y * 1.05] as P2); // stretched TALL by the jolt
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (meme) p.clip(hp, () => { glow(p, 0, 0.4 * a, 0.9 * a, "#fff4a0", 0.25); for (const sd of [-1, 1]) glow(p, sd * 0.62 * a, 0.32 * a, 0.3 * a, "#ff5a7a", 0.5); });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    // the face
    face(p, s.face, a, skin, s.lid, { nose: "#ff5a4a", mouthDy: meme ? 4 : 0, shift: s.shift });
    if (meme) { // sweat drops flying off + a vein throb on the temple
      for (const [x, y, r] of [[-1.18, -0.5, -0.7], [1.22, -0.35, 0.7], [-1.25, 0.2, -1.0]] as const) local(p, x * a + (ph ? 5 : -5), y * a, r, () => p.poly([[0, -0.14 * a], [0.07 * a, 0.02 * a], [0, 0.08 * a], [-0.07 * a, 0.02 * a]], "#bfe8ff", 3.5));
      local(p, 0.62 * a, -0.62 * a, 0.3, () => { const k = ph ? 1.12 : 1; for (const r of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) local(p, 0, 0, r, () => p.stroke(thru([4 * k, -16 * k], [9 * k, -9 * k], [16 * k, -4 * k], 5), 5, "#e8304a")); });
    }
    if (meme) for (const sd of [-1, 1]) { // electric crackles jumping off the ears + vibration ticks round the head
      const z = zig([sd * 1.12 * a, 0.0], [sd * 1.55 * a, -0.25 * a + (ph ? 10 : -10)], 4, 0.08 * a, sd + 3 + ph); p.stroke(z, 13, INK); p.stroke(z, 6, "#fff27a");
      for (let i = 0; i < 3; i++) p.stroke([[sd * (1.3 + 0.05 * i) * a, (0.25 + 0.2 * i) * a], [sd * (1.48 + 0.05 * i) * a, (0.2 + 0.2 * i) * a]], 6, INK);
    }
    if (m === "ow") for (const sd of [-1, 1]) p.ell(sd * 0.55 * a, 0.12 * a, 7, 11, "#bfe8ff", 3); // tears squeezed out
    // hair
    if (!zap) hairCap(p, a, lt);
    else { const band = [...thru([-0.95 * a, -0.3 * a], [0, -1.12 * a], [0.95 * a, -0.3 * a], 12), ...thru([0.95 * a, -0.3 * a], [0, -0.82 * a], [-0.95 * a, -0.3 * a], 12).slice(1)]; p.poly(band, HAIR, 4.5); }
  });
  p.ol = olS;
};
void cl01;
