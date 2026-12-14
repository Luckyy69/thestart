// OWNER: cast. The BODY CITY's crew for "Blood Falls Down" (flat bean-head cards, ink outlines, design space 600 x 1000, soles
// y 975):
//   THE HEART WORKER (burly little cardiac-muscle guy: red overalls, a sweatband, a heart tattoo): crank (hums, cranks) |
//     huh (peers into the RETURNS chute, scratching his head) | turbo (cranking like mad: ghost arms, sweat, steam) | thumbs.
//   THE BOUNCERS (two generic club bouncers: black tees "SECURITY", shades, earpieces, arms folded; [0] tall + bald, [1] short +
//     wide): read (one newspaper each) | idle | badge (flip the "PRESSURE SENSOR" badge) | alarm (shades slide down, eyes snap
//     to the gauge) | yell (megaphone) | point (down the shaft).
//   THE OPERATOR (asleep's switchboard lady: beehive, cat-eye glasses on a chain, mint cardigan, headset): sleepy | eeny (finger
//     hovers over the plugs) | yank | gasp | plug (proud) | watch (stopwatch "3 SEC") | bored.
// Everything is drawn in the card's own design units; the cast.ts wrappers compute reach points (hands) in those units.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rgba, rrect, limb, local, alpha, thru, mixP, SH_SKIN, HAND_WRIST, drawHand, HandK, FaceS, face, puffPts, zig, letter, ellPts, rnd } from "./cast_kit";

/** a telephone receiver (a curved handle + two cups), centre (x, y), rotated, in colour col (moved in from dizzy cast_ear.ts) */
export const handset = (p: Pen, x: number, y: number, rot: number, col: string, k = 1) => local(p, x, y, rot, () => {
  const body: P2[] = [...thru([-70, -34], [0, -14], [70, -34], 10), ...thru([70, -34], [76, 6], [60, 14], 6).slice(1), ...thru([60, 14], [0, -2], [-60, 14], 10).slice(1), ...thru([-60, 14], [-76, 6], [-70, -34], 6).slice(1)];
  p.poly(body, col, 5);
  p.clip(body, () => p.ell(0, -22, 60, 8, rgba("#ffffff", 0.4), 0));
  for (const sd of [-1, 1]) p.ell(sd * 62, 0, 24, 30, mul(col, [0.82, 0.8, 0.8]), 5);
}, k);

const armK = (p: Pen, skin: string, sl: string, sh: P2, el: P2, wr: P2, hand: HandK, mirror: boolean, extra = 0, hk = 0.34, w = 34, slW = 52) => {
  limb(p, [sh, el, wr], skin, w, 5);
  if (sl) limb(p, [sh, mixP(sh, el, 0.9)], sl, slW, 5);
  const an = hand === "thumb" ? Math.PI / 2 + extra : Math.atan2(wr[0] - el[0], -(wr[1] - el[1])) + extra;
  local(p, wr[0], wr[1], an, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)), hk);
};
/** the elbow of a 2-segment arm reaching shoulder -> wrist (bend side sd = +-1); also returns the (clamped) wrist */
const ik = (sh: P2, wr: P2, l1: number, l2: number, sd: number): [P2, P2] => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, l1 + l2 - 1), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return [[sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], [sh[0] + ux * d, sh[1] + uy * d]];
};
const earBump = (p: Pen, a: number, skin: string) => { for (const sd of [-1, 1]) local(p, sd * 0.98 * a, 0.08 * a, 0, () => { p.ell(0, 0, 0.17 * a, 0.23 * a, skin, 4.5); p.arc(0, 0, 0.08 * a, 0.12 * a, sd > 0 ? 120 : -60, sd > 0 ? 240 : 60, 3.5, rgba(INK, 0.55)); }); };
const headShape = (p: Pen, a: number, skin: string, lt: number, seed: number) => {
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
  return hp;
};
const drop = (p: Pen, x: number, y: number, r: number, s = 1) => local(p, x, y, r, () => p.poly([[0, -22 * s], [11 * s, 3 * s], [0, 14 * s], [-11 * s, 3 * s]], "#bfe8ff", 3.5));

// ======================================================================================================================
// THE HEART WORKER (card WORKER_SC * ZW, drawn 1/ZW smaller so his reach to the crank fits the card: see cast.ts)
// ======================================================================================================================
export type WorkerPose = "crank" | "huh" | "turbo" | "thumbs" | "idle" | "hang" | "stagger" | "stare" | "shrug";
export type WorkerS = { pose: WorkerPose; ph: number; hand: P2; ghosts: P2[]; light: number; lid: number; look: P2; crew?: boolean; hatOff?: number;
  /** body lean about the soles (radians) */ lean?: number; /** draw the BROKEN lever handle in his hands at `hand` */ handle?: boolean; /** feet dangling (hanging off the lever) */ dangle?: number; /** the broken handle's rotation (radians; cast.ts workerAt) */ hr?: number };
/** the broken STOP-lever handle: a glossy red ball grip on a short snapped rod (jagged end), centred on the grip c */
export const brokenHandle = (p: Pen, c: P2, rot: number) => local(p, c[0], c[1], rot, () => {
  // (cam) matched to the interior's handle (body_lever.ts) in WORKER units (SU * 0.85 m): ball r 0.09 m = 49, black rubber
  // collar r 0.045 x 0.075 m = 24.5 x 41 (from 45 below the ball centre), chrome stub r 0.032 = 17 to a jagged break at ~100
  p.poly([[-17, 84], [17, 84], [17, 100], [10, 94], [4, 106], [-3, 95], [-10, 103], [-17, 96]], "#d4d9e2", 4);
  p.stroke([[-8, 88], [-8, 98]], 3, rgba(WHITE, 0.7));
  p.poly([[-24.5, 45], [24.5, 45], [24.5, 86], [-24.5, 86]], "#2a2630", 4);
  p.ell(0, 0, 49, 49, "#ef2a2a", 5); p.ell(-16, -19, 15, 9, rgba("#ffd0d0", 0.85), 0);
});
const WSKIN = "#f2a58c", OV = "#d8323a", OV_DK = "#8e1c2c", WTEE = "#f6f0e6", BOOT = "#6a3a22";
/** head centre of the worker (design units) */
export const WORKER_HEAD: P2 = [300, 358];
const heartTat = (p: Pen, x: number, y: number, r: number, k = 1) => local(p, x, y, r, () => {
  p.ell(-9 * k, -7 * k, 11 * k, 11 * k, "#e0203a", 2.8); p.ell(9 * k, -7 * k, 11 * k, 11 * k, "#e0203a", 2.8);
  p.poly([[-19 * k, -1 * k], [19 * k, -1 * k], [0, 24 * k]], "#e0203a", 2.8); p.ell(-9 * k, -7 * k, 10 * k, 10 * k, "#e0203a", 0); p.ell(9 * k, -7 * k, 10 * k, 10 * k, "#e0203a", 0);
});
export const drawWorker = (p: Pen, s: WorkerS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, ph = s.ph, lt = s.light, g = p.g, ov = s.crew ? "#2f6fd8" : OV, ovd = s.crew ? "#1c3f8a" : OV_DK;
  const bob = P === "turbo" || P === "hang" ? (ph ? -9 : 9) : P === "crank" ? (ph ? -3 : 3) : 0, shake = P === "turbo" ? (ph ? 5 : -5) : 0;
  g.save(); g.translate(300, 975); g.rotate(s.lean ?? 0); g.translate(-300, -975); g.translate(shake, 0);
  const dg = s.dangle ?? 0;
  // legs (overall trousers) + boots
  for (const sd of [-1, 1]) {
    if (dg > 0.01) { const kk = (ph ? 1 : -1) * sd * 18 * dg; g.save(); g.translate(300 + sd * 66, 800); g.rotate(kk * 0.01); g.translate(-(300 + sd * 66), -800); }
    limb(p, [[300 + sd * 66, 800], [300 + sd * 72, 936]], ov, 100, 5);
    p.stroke([[300 + sd * 66, 840], [300 + sd * 74, 920]], 4, rgba(ovd, 0.55));
    p.poly(rrect(300 + sd * 72 - 56, 928, 300 + sd * 72 + 56, 968, 18), BOOT, 5); p.poly(rrect(300 + sd * 72 - 58, 958, 300 + sd * 72 + 58, 975, 6), "#2a1a12", 4);
    if (dg > 0.01) g.restore();
  }
  // the torso: a burly barrel in red overalls
  const ty = 640 + bob;
  const tp = blobPts(300, ty, { a: 172, b: 150, nTop: 2.1, nBot: 2.4, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 61 }, 60);
  p.shadedFill(tp, ov, ovd, lt, 172, 0.4);
  p.clip(tp, () => {
    p.poly(rrect(232, ty - 100, 368, ty + 40, 14), mul(ov, [1.08, 1.05, 1.05]), 4.5); // the bib
    p.poly(rrect(262, ty - 30, 338, ty + 30, 8), mul(ov, [0.92, 0.9, 0.92]), 4); p.stroke([[262, ty - 22], [338, ty - 22]], 3, rgba(INK, 0.4));
    p.stroke([[300, ty + 40], [300, ty + 160]], 4, rgba(INK, 0.35));
    if (s.crew) { p.poly(rrect(240, ty - 92, 360, ty - 44, 8), "#ffd23a", 3.5); letter(p, "JAW", 300, ty - 79, 22, INK, 0, 0, 110); letter(p, "CREW", 300, ty - 57, 22, INK, 0, 0, 110); }
  });
  p.inkRing(tp, 5, thickAngle(lt), 0.4);
  // the straps over the white vest, buttons
  for (const sd of [-1, 1]) { p.poly([[300 + sd * 62, ty - 100], [300 + sd * 40, ty - 100], [300 + sd * 92, ty - 160], [300 + sd * 120, ty - 150]], ov, 4.5); p.dot(300 + sd * 62, ty - 92, 9, "#ffd23a"); }
  // the white vest at the shoulders + neck
  const SR: P2 = [158, 540 + bob], SL: P2 = [442, 540 + bob];
  for (const sd of [-1, 1]) p.ell(300 + sd * 128, 526 + bob, 62, 44, WTEE, 5);
  p.poly(rrect(262, 450, 338, 530 + bob, 14), WSKIN, 4.5);
  p.poly([[262, 520 + bob], [338, 520 + bob], [300, 566 + bob]], WTEE, 4);
  // ---- arms (ghost arms first when cranking like mad) ----
  const arms = (hand: P2, k: number) => alpha(p, k, () => {
    const hs: [P2, P2, number][] = [[SR, [hand[0] - 12, hand[1] + 6], -1], [SL, [hand[0] + 12, hand[1] + 6], 1]];
    for (const [sh, wr0, sd] of hs) {
      if (P === "huh" && sd < 0) continue;
      // (qa) elbows always bend DOWN (the lower of the two solutions): a cranking arm never swings up across his face
      const A1 = ik(sh, wr0, 190, 190, sd), A2 = ik(sh, wr0, 190, 190, -sd), [el, wr] = A1[0][1] >= A2[0][1] ? A1 : A2;
      armK(p, WSKIN, "", sh, el, wr, "grip", sd > 0, sd * 0.2, 0.34, 58, 0);
      if (sd < 0) heartTat(p, mixP(sh, el, 0.5)[0], mixP(sh, el, 0.5)[1], 0.3, 0.8);
    }
  });
  if (P === "turbo") s.ghosts.forEach((h, i) => arms(h, 0.32 - 0.1 * i));
  // (cam) at the snap the handle hangs straight down the arm like the prop it replaces, then tilts as he staggers (no 1-frame turn)
  const handleR = s.hr !== undefined ? s.hr : P === "stare" ? 0.6 - 1.1 * Math.min(1, Math.max(0, 1 - (s.lean ?? 0) / 0.1)) : P === "shrug" ? 2.6 : P === "stagger" ? Math.min(0.6, Math.max(0, ((s.lean ?? 0.1) - 0.1) * 1.9)) : 0.6;
  if (P === "idle") {
    armK(p, WSKIN, "", SR, [110, 640], [196, 700], "fist", false, 0.5, 0.34, 58, 0);
    armK(p, WSKIN, "", SL, [490, 640], [404, 700], "fist", true, -0.5, 0.34, 58, 0);
    heartTat(p, mixP(SR, [110, 640], 0.5)[0], mixP(SR, [110, 640], 0.5)[1], 0.3, 0.8);
  } else if (P === "hang" || P === "stagger" || P === "stare") {
    // the fists round the rod, the red ball grip (== the contract handle point s.hand) just above them
    arms(s.handle ? [s.hand[0] - Math.sin(handleR) * 64, s.hand[1] + Math.cos(handleR) * 64] : s.hand, 1);
    if (s.handle) brokenHandle(p, s.hand, handleR);
  } else if (P === "shrug") {
    const [el, wr] = ik(SR, [s.hand[0] - 12, s.hand[1] + 6], 190, 190, -1); armK(p, WSKIN, "", SR, el, wr, "grip", false, 0.2, 0.34, 58, 0);
    if (s.handle) brokenHandle(p, [s.hand[0] + Math.sin(handleR) * 64, s.hand[1] - Math.cos(handleR) * 64], handleR);
    armK(p, WSKIN, "", SL, [520, 520], [540, 420 + (ph ? 4 : -4)], "open", true, 1.4, 0.34, 58, 0);
    heartTat(p, mixP(SR, el, 0.5)[0], mixP(SR, el, 0.5)[1], 0.3, 0.8);
  } else if (P === "thumbs") {
    armK(p, WSKIN, "", SL, [520, 520], [538, 400], "thumb", false, 0, 0.36, 58, 0);
    armK(p, WSKIN, "", SR, [110, 640], [196, 700], "fist", false, 0.5, 0.34, 58, 0);
    heartTat(p, 330, 466 + bob, 0.1, 0.8);
  } else if (P === "huh") {
    // one hand stays on the crank, the other scratches the back of the sweatband
    const [el, wr] = ik(SL, [s.hand[0] + 12, s.hand[1] + 6], 190, 190, 1); armK(p, WSKIN, "", SL, el, wr, "grip", true, 0.2, 0.34, 58, 0);
    armK(p, WSKIN, "", SR, [100, 420], [190, 280 + (ph ? 8 : -8)], "open", false, -0.4, 0.34, 58, 0);
    heartTat(p, mixP(SR, [100, 420], 0.5)[0], mixP(SR, [100, 420], 0.5)[1], 0.3, 0.8);
  } else arms(s.hand, 1);
  // ---- the head ----
  const H: P2 = [WORKER_HEAD[0] + (P === "huh" ? 22 : 0), WORKER_HEAD[1] + bob * 0.7], a = 90;
  local(p, H[0], H[1], P === "huh" ? 0.12 : P === "turbo" ? (ph ? 0.05 : -0.05) : P === "thumbs" ? 0.06 : ph ? 0.025 : -0.025, () => {
    earBump(p, a, WSKIN);
    const hp = headShape(p, a, WSKIN, lt, 77);
    p.clip(hp, () => { for (let k = 0; k < 26; k++) p.dot(-0.62 * a + rnd(5, k) * 1.24 * a, 0.42 * a + rnd(6, k) * 0.5 * a, 2.2, rgba("#6a3a30", 0.4)); }); // stubble
    // the cowlick of brown hair above the sweatband
    p.poly([[-0.9 * a, -0.5 * a], [-0.7 * a, -1.0 * a], [-0.3 * a, -1.12 * a], [0.05 * a, -1.3 * a], [0.3 * a, -1.1 * a], [0.8 * a, -0.95 * a], [0.95 * a, -0.5 * a]], "#6a3a22", 4.5);
    const fe: FaceS = P === "idle" ? { e: "hum", look: s.look } : P === "hang" ? { e: "crackSq", shake: ph } : P === "stagger" ? { e: "pop", shake: ph, k: 1 } : P === "stare" ? { e: "puzzled", look: s.look } : P === "shrug" ? { e: "sheepish" } : s.crew && (s.hatOff ?? 0) > 0.5 ? { e: "brr", shake: ph } : P === "turbo" ? { e: "scream", shake: ph, look: s.look, k: 1 } : P === "huh" ? { e: "puzzled", look: [1, -0.2] } : P === "thumbs" ? { e: "happy" } : { e: "hum", look: s.look };
    face(p, fe, a, WSKIN, s.lid, { nose: "#e8806a", browW: 1.25 });
    // the SWEATBAND (white + two red stripes), knotted on the side; the JAW CREW wears a yellow HARD HAT instead
    if (s.crew) {
      if ((s.hatOff ?? 0) < 0.5) { const hh: P2[] = [...thru([-1.0 * a, -0.42 * a], [-0.9 * a, -1.42 * a], [0, -1.5 * a], 10), ...thru([0, -1.5 * a], [0.9 * a, -1.42 * a], [1.0 * a, -0.42 * a], 10).slice(1)]; p.poly(hh, "#ffcf1a", 5); p.poly(rrect(-1.25 * a, -0.5 * a, 1.25 * a, -0.34 * a, 0.08 * a), "#ffcf1a", 5); p.stroke([[0, -1.48 * a], [0, -0.5 * a]], 5, rgba(INK, 0.5)); p.ell(-0.45 * a, -1.1 * a, 0.18 * a, 0.08 * a, rgba(WHITE, 0.6), 0, 0, 360, -30); }
      else for (let k = 0; k < 3; k++) p.stroke([[(0.95 + 0.1 * k) * a, (-1.0 + 0.22 * k) * a], [(1.35 + 0.1 * k) * a, (-1.08 + 0.22 * k) * a]], 4, INK);   // (qa) hat gone: the SAME brown cowlick (drawn above), just wind lines
    } else p.poly(rrect(-1.02 * a, -0.62 * a, 1.02 * a, -0.38 * a, 6), WHITE, 4.5); if (!s.crew) { p.stroke([[-1.0 * a, -0.55 * a], [1.0 * a, -0.55 * a]], 4, "#e83a4a"); p.stroke([[-1.0 * a, -0.45 * a], [1.0 * a, -0.45 * a]], 4, "#e83a4a");
    p.poly([[0.98 * a, -0.5 * a], [1.3 * a, -0.62 * a], [1.22 * a, -0.4 * a]], WHITE, 3.5); }
    if (P === "hang" || P === "stagger") { drop(p, -1.3 * a, -0.2 * a + (ph ? 8 : 0), -0.6, 1.1); drop(p, 1.35 * a, -0.5 * a + (ph ? 0 : 8), 0.7, 1.1); }
    if (P === "turbo") { drop(p, -1.3 * a, -0.2 * a + (ph ? 8 : 0), -0.6, 1.2); drop(p, 1.35 * a, -0.5 * a + (ph ? 0 : 8), 0.7, 1.2); drop(p, -1.15 * a, 0.5 * a, -0.4); }
    if (P === "crank" && !ph) drop(p, 1.1 * a, -0.35 * a, 0.5, 0.9);
  });
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE BOUNCERS (card BOUNCER_SC). [0] tall, bald, dark skin. [1] short + wide, buzz cut.
// ======================================================================================================================
export type BouncerPose = "read" | "idle" | "badge" | "alarm" | "yell" | "point";
export type BouncerS = { who: 0 | 1; pose: BouncerPose; ph: number; k: number; light: number; lid: number; look: P2 };
const BSKIN = ["#8a5636", "#f2c4a0"], TEEB = "#26242e", TEEB_DK = "#100e16", PANTS = "#1c1a24";
/** head centres (design units) */
export const BOUNCER_HEAD: P2[] = [[300, 205], [300, 345]];
const shades = (p: Pen, a: number, down: number) => {
  const y = -0.06 * a + down * 0.55 * a;
  p.poly([[-1.0 * a, y - 0.1 * a], [-0.96 * a, y - 0.12 * a], [-1.04 * a, y + 0.14 * a]], INK, 3);
  for (const sd of [-1, 1]) {
    const pts = [...ellPts(sd * 0.42 * a, y, 0.42 * a, 0.28 * a, 30)];
    p.poly(pts, "#14121c", 5); p.ell(sd * 0.55 * a, y - 0.1 * a, 0.14 * a, 0.05 * a, "rgba(255,255,255,0.6)", 0, 0, 360, -20);
    p.stroke([[sd * 0.84 * a, y - 0.05 * a], [sd * 1.04 * a, y - 0.08 * a]], 6);
  }
  p.stroke([[-0.12 * a, y - 0.1 * a], [0.12 * a, y - 0.1 * a]], 7);
};
const paper = (p: Pen, x0: number, y0: number, x1: number, y1: number, ph: number, title: string) => {
  const j = ph ? 3 : -3;
  p.poly([[x0, y0 + j], [x1, y0 - j], [x1 + 6, y1], [x0 - 6, y1 + 4]], "#f1ead8", 5);
  p.poly(rrect(x0 + 20, y0 + 12 + j, x1 - 20, y0 + 54 + j, 3), rgba("#1a1a24", 0.1), 0);
  letter(p, title, (x0 + x1) / 2, y0 + 33 + j, 38, INK, 0, 0, x1 - x0 - 50);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) { const xx = x0 + 24 + c * ((x1 - x0 - 48) / 2 + 4); p.stroke([[xx, y0 + 76 + r * 22], [xx + (x1 - x0 - 60) / 2 - (r % 2) * 18, y0 + 76 + r * 22]], 4, rgba(INK, 0.4)); }
  p.poly(rrect(x1 - 96, y0 + 140, x1 - 26, y0 + 190, 3), rgba("#6a8ac8", 0.55), 2.5);
};
const megaphone = (p: Pen, mouth: P2, ph: number) => {
  const dir: P2 = [-0.88, 0.47], n: P2 = [-dir[1], dir[0]], L = 210, R0 = 24, R1 = 74;
  const e: P2 = [mouth[0] + dir[0] * L, mouth[1] + dir[1] * L];
  p.poly([[mouth[0] + n[0] * R0, mouth[1] + n[1] * R0], [e[0] + n[0] * R1, e[1] + n[1] * R1], [e[0] - n[0] * R1, e[1] - n[1] * R1], [mouth[0] - n[0] * R0, mouth[1] - n[1] * R0]], "#f2f0ea", 5);
  p.poly([[e[0] + n[0] * R1, e[1] + n[1] * R1], [e[0] - n[0] * R1, e[1] - n[1] * R1], [e[0] - n[0] * (R1 - 14) - dir[0] * 30, e[1] - n[1] * (R1 - 14) - dir[1] * 30], [e[0] + n[0] * (R1 - 14) - dir[0] * 30, e[1] + n[1] * (R1 - 14) - dir[1] * 30]], "#e8303a", 4.5);
  p.ell(e[0], e[1], 22, R1, "#3a1018", 5, 0, 360, (Math.atan2(dir[1], dir[0]) * 180) / Math.PI);
  p.stroke([[mouth[0] + dir[0] * 80, mouth[1] + dir[1] * 80 + 20], [mouth[0] + dir[0] * 80 + 10, mouth[1] + dir[1] * 80 + 70]], 20, INK); p.stroke([[mouth[0] + dir[0] * 80, mouth[1] + dir[1] * 80 + 20], [mouth[0] + dir[0] * 80 + 10, mouth[1] + dir[1] * 80 + 70]], 11, "#3a3a46");
  void ph;
};
export const drawBouncer = (p: Pen, s: BouncerS) => {
  const olS = p.ol; p.ol = 5;
  const tall = s.who === 0, skin = BSKIN[s.who], lt = s.light, P = s.pose, ph = s.ph, g = p.g;
  const H = BOUNCER_HEAD[s.who], a = tall ? 80 : 106, hop = P === "alarm" ? (ph ? -14 : -6) : 0;
  const ty = tall ? 530 : 650, RX = tall ? 172 : 222, RY = tall ? 200 : 150, legTop = tall ? 700 : 780;
  g.save(); g.translate(0, hop);
  // legs + shoes
  for (const sd of [-1, 1]) {
    limb(p, [[300 + sd * (tall ? 62 : 84), legTop], [300 + sd * (tall ? 66 : 90), 950]], PANTS, tall ? 92 : 112, 5);
    p.poly(rrect(300 + sd * (tall ? 66 : 90) - 58, 936, 300 + sd * (tall ? 66 : 90) + 58, 974, 16), "#0e0c14", 5); p.ell(300 + sd * (tall ? 66 : 90) - 18, 944, 20, 5, rgba(WHITE, 0.4), 0);
  }
  // the torso (black tee) + "SECURITY"
  const tp = blobPts(300, ty, { a: RX, b: RY, nTop: 2.2, nBot: 2.6, egg: 0.04, asym: 0, rot: 0, noise: 0.008, seed: 90 + s.who }, 60);
  p.shadedFill(tp, TEEB, TEEB_DK, lt, RX, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
  const cy = ty + 6;
  letter(p, "SECURITY", 300, cy + (tall ? 20 : 8), tall ? 46 : 56, "#ffd23a", 0, 0, RX * 1.5);
  // neck + collar
  p.poly(rrect(300 - 0.4 * a, H[1] + 0.5 * a, 300 + 0.4 * a, ty - RY + 24, 12), skin, 4.5);
  p.poly([[300 - 0.4 * a - 8, ty - RY + 10], [300 + 0.4 * a + 8, ty - RY + 10], [300, ty - RY + 56]], TEEB, 4);
  // ---- arms ----
  const sY = ty - RY * 0.55, sX = RX * 0.98, SR: P2 = [300 - sX, sY + 20], SL: P2 = [300 + sX, sY + 20];
  const fold = () => { // arms folded across the chest: two forearms + fists tucked, big biceps
    const y = cy - (tall ? 10 : 6);
    p.ell(300 - sX - 6, sY + 50, tall ? 50 : 62, tall ? 70 : 74, skin, 5); p.ell(300 + sX + 6, sY + 50, tall ? 50 : 62, tall ? 70 : 74, skin, 5);
    for (const sd of [-1, 1]) p.poly([[300 + sd * (sX - 40), sY], [300 + sd * (sX + 58), sY], [300 + sd * (sX + 56), sY + 46], [300 + sd * (sX - 44), sY + 50]], TEEB, 4.5);
    limb(p, [[300 - sX + 16, y + 34], [300, y + 22], [300 + sX - 30, y + 10]], skin, tall ? 50 : 62, 5);
    limb(p, [[300 + sX - 16, y + 60], [300, y + 50], [300 - sX + 40, y + 34]], skin, tall ? 46 : 58, 5);
    p.ell(300 - sX + 30, y + 42, 28, 24, skin, 5); p.ell(300 + sX - 36, y + 18, 28, 24, skin, 5);
    for (let i = 0; i < 3; i++) p.stroke([[300 - sX + 52 + i * 10, y + 28], [300 - sX + 56 + i * 10, y + 56]], 3, rgba(INK, 0.5));
  };
  const hold = (hand: P2, sd: number) => { const [el, wr] = ik(sd < 0 ? SR : SL, hand, tall ? 150 : 130, tall ? 150 : 130, -sd); armK(p, skin, TEEB, sd < 0 ? SR : SL, el, wr, "grip", sd > 0, 0, 0.36, tall ? 46 : 58, tall ? 66 : 80); };
  if (P === "read") {
    const top = H[1] + 0.62 * a, hw = tall ? 150 : 190;
    hold([300 - hw + 10, top + 130], -1); hold([300 + hw - 10, top + 130], 1);
    paper(p, 300 - hw, top, 300 + hw, top + 280, ph, tall ? "DAILY CLOT" : "THE CLOT TIMES");
  } else if (P === "badge") {
    fold();
    // one arm unfolds: the badge wallet flips open at his chest (k 0..1: the flip)
    const fl = Math.abs(Math.cos(Math.PI * s.k)), front = s.k > 0.5, bx = 300 + (tall ? 70 : 90), by = cy - 44;
    const [el, wr] = ik(SL, [bx + 10, by + 62], 150, 150, -1); armK(p, skin, TEEB, SL, el, wr, "grip", true, 0, 0.36, tall ? 46 : 58, tall ? 66 : 80);
    local(p, bx, by, -0.05, () => local(p, 0, 0, 0, () => {
      p.g.save(); p.g.scale(Math.max(0.06, fl), 1);
      p.poly(rrect(-92, -66, 92, 66, 10), front ? "#f4f0e0" : "#4a2a1a", 5);
      if (front) { p.poly(rrect(-92, -66, 92, -34, 8), "#e8303a", 4.5); letter(p, "PRESSURE", 0, -50, 22, WHITE, 0, 0, 160); letter(p, "SENSOR", 0, -6, 34, INK, 0, 0, 165); p.poly([[0, 18], [8, 36], [28, 38], [12, 50], [18, 66], [0, 56], [-18, 66], [-12, 50], [-28, 38], [-8, 36]].map(([x, y]) => [x * 0.75, y * 0.78 + 4] as P2), "#ffd23a", 3.5); }
      p.g.restore();
    }));
    if (front && ph) p.poly([[bx + 70, by - 70], [bx + 78, by - 52], [bx + 96, by - 46], [bx + 78, by - 40], [bx + 70, by - 22], [bx + 62, by - 40], [bx + 44, by - 46], [bx + 62, by - 52]], WHITE, 3.5); // the glint
  } else if (P === "yell" && s.who === 1) {
    // the short one: megaphone to his mouth, the other fist raised
    const mouth: P2 = [H[0] - 8, H[1] + 0.5 * a];
    const [el, wr] = ik(SR, [mouth[0] - 70, mouth[1] + 70], 140, 140, -1); armK(p, skin, TEEB, SR, el, wr, "grip", false, 0, 0.36, 58, 80);
    armK(p, skin, TEEB, SL, [500, 640], [520, 540], "fist", true, 0, 0.36, 58, 80);
    megaphone(p, mouth, ph);
  } else if (P === "point" || (P === "yell" && s.who === 0)) {
    // pointing DOWN the shaft (screen left-down)
    const [el, wr] = ik(SR, [SR[0] - 170, SR[1] + 250], 150, 150, 1); armK(p, skin, TEEB, SR, el, wr, "point", false, 0, 0.38, tall ? 46 : 58, tall ? 66 : 80);
    p.ell(300 + sX + 6, sY + 50, tall ? 50 : 62, tall ? 70 : 74, skin, 5); armK(p, skin, TEEB, SL, [SL[0] + 40, SL[1] + 90], [SL[0] - 70, cy + 40], "fist", true, 0.3, 0.36, tall ? 46 : 58, tall ? 66 : 80);
    if (P === "yell") { // the tall one cups a hand to his mouth, hollering with him
      const [el2, wr2] = ik(SL, [H[0] + 0.7 * a, H[1] + 0.35 * a], 150, 150, 1); armK(p, skin, TEEB, SL, el2, wr2, "cup", true, -0.5, 0.36, 46, 66);
    }
  } else fold();
  // ---- the head ----
  local(p, H[0], H[1], P === "alarm" ? (ph ? 0.1 : 0.04) * (tall ? 1 : -1) : P === "read" ? (ph ? 0.025 : -0.015) : P === "yell" ? -0.08 : 0, () => {
    earBump(p, a, skin);
    const hp = headShape(p, a, skin, lt, tall ? 40 : 83);
    if (!tall) p.clip(hp, () => { p.poly([[-1.1 * a, -0.4 * a], [-0.7 * a, -1.0 * a], [0, -1.12 * a], [0.7 * a, -1.0 * a], [1.1 * a, -0.4 * a], [0.95 * a, -0.3 * a], [0, -0.55 * a], [-0.95 * a, -0.3 * a]], "#2a1e22", 0); for (let k = 0; k < 34; k++) p.dot(-0.8 * a + rnd(8, k) * 1.6 * a, 0.35 * a + rnd(9, k) * 0.55 * a, 2.1, rgba("#4a3030", 0.5)); });
    else p.clip(hp, () => p.ell(-0.3 * a, -0.68 * a, 0.3 * a, 0.12 * a, rgba(WHITE, 0.4), 0)); // a bald shine
    const e: FaceS["e"] = P === "alarm" ? "startle" : P === "yell" ? "scream" : P === "badge" ? "smug" : "deadpan";
    const down = P === "alarm" ? Math.min(1, s.k) : 0;
    face(p, { e, look: s.look, shake: ph, k: 1 }, a, skin, P === "alarm" ? 0 : s.lid, { nose: tall ? "#7a4626" : "#e08a74", noBrow: P !== "alarm", mouthDy: P === "yell" ? 8 : 0 });
    if (P === "alarm") { p.stroke(thru([-0.8 * a, -0.55 * a], [-0.4 * a, -0.78 * a], [-0.1 * a, -0.6 * a], 6), 6); p.stroke(thru([0.1 * a, -0.6 * a], [0.4 * a, -0.78 * a], [0.8 * a, -0.55 * a], 6), 6); }
    if (P !== "alarm" || down < 0.5) shades(p, a, 0); else shades(p, a, 0.5);
    // the earpiece + a curly cord down into the collar
    local(p, -1.0 * a, 0.1 * a, 0, () => { p.ell(0, 0, 0.1 * a, 0.14 * a, "#2a2a36", 3.5); p.dot(0, 0, 0.04 * a, "#7aeaff"); });
    const cord: P2[] = []; for (let i = 0; i <= 30; i++) { const u = i / 30; cord.push([-1.0 * a - 0.08 * a * Math.sin(u * 40) - 0.1 * a * u, 0.2 * a + u * 1.05 * a]); }
    p.stroke(cord, 5);
    if (P === "read" || P === "idle") p.stroke([[-0.16 * a, 0.5 * a], [0.16 * a, 0.5 * a]], 3.8); // the stern mouth is drawn by the face; extra brow
  });
  // a little sweat when it all goes wrong
  if (P === "alarm") { drop(p, H[0] + 1.35 * a, H[1] - 0.2 * a + (ph ? 6 : 0), 0.5, 1.1); }
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE OPERATOR (asleep's switchboard lady, standing on the floor now; drawn in the old "step-top" units scaled OPK)
// ======================================================================================================================
export type OpPose = "hot" | "read" | "wait" | "bliss" | "bored" | "sleepy" | "eeny" | "yank" | "gasp" | "plug" | "watch" | "cheer" | "pa" | "phew" | "listen" | "panic" | "flail" | "slam";
export type OpS = { pose: OpPose; ph: number; hand: P2; light: number; lid: number; look: P2; k: number; sweat?: number; fog?: number;
  /** (qa) arm MORPH: when set, the arms are blended armA -> armB by armU (each one of wait | gasp | flail | slam | phew), so a
   *  pose change never snaps; the face / hair still follow `pose` */ armA?: OpPose; armB?: OpPose; armU?: number };
/** the operator's drawing scale vs asleep's units (the head centre ends ~0.9 m above the floor at OP_SC)
 *  (qa) 1.75 -> 1.0 with OP_SC 0.8 -> 1.4 (same world size): the flung-up hands now fit inside the 600 x 1000 card */
export const OPK = 1.0;
const OSKIN = "#ffd8c0", CARD = "#7adcb8", CARD_DK = "#4aa888", OHAIR = "#b03a6a", SKIRT = "#5a4a8a";
export const OP_HEAD_D: P2 = [300, 975 - 405 * OPK];
export const drawOp = (p: Pen, s: OpS) => {
  const olS = p.ol; p.ol = 5;
  const P = s.pose, ph = s.ph, lt = s.light, g = p.g, j = ph ? 8 : -8, a = 80;
  g.save(); g.translate(300, 975); g.scale(OPK, OPK);
  const toL = (d: P2): P2 => [(d[0] - 300) / OPK, (d[1] - 975) / OPK];
  const lean = P === "yank" ? 0.16 : P === "sleepy" ? (ph ? 0.03 : -0.03) : P === "gasp" ? -0.06 : P === "eeny" ? -0.05 : 0;
  // legs + shoes (a bit of ankle under the skirt)
  for (const x of [-38, 38]) { limb(p, [[x, -150], [x, -18]], "#7a5a9a", 36, 5); p.ell(x + (x < 0 ? -8 : 8), -12, 30, 14, INK, 0); }
  p.poly([[-90, -250], [90, -250], [104, -110], [-104, -110]], SKIRT, 5);
  g.save(); g.translate(0, -180); g.rotate(lean);
  const tp = blobPts(0, -120, { a: 112, b: 120, nTop: 2.2, nBot: 2.6, egg: 0.1, asym: 0, rot: 0, noise: 0.01, seed: 40 }, 50);
  p.shadedFill(tp, CARD, CARD_DK, lt, 112, 0.4); p.inkRing(tp, 5, thickAngle(lt), 0.4);
  for (let k = 0; k < 4; k++) p.dot(0, -200 + k * 36, 7, WHITE); p.stroke([[0, -230], [0, -10]], 3, rgba(INK, 0.5));
  const Hy = -225, H: P2 = [0, Hy];
  p.poly(rrect(-30, Hy + 0.6 * a, 30, -220, 12), OSKIN, 4.5);
  const SR: P2 = [-96, -200], SL: P2 = [96, -200];
  // the glasses chain draped on the cardigan
  p.stroke(thru([-0.7 * a, Hy + 0.15 * a], [-70, -170], [-14, -150], 8), 3.5, "#ffd23a"); p.stroke(thru([0.7 * a, Hy + 0.15 * a], [70, -170], [14, -150], 8), 3.5, "#ffd23a");
  // arms (local units; reach targets arrive in design units: toL)
  const rest = (sd: number) => { const sh = sd < 0 ? SR : SL; armK(p, OSKIN, CARD, sh, [sd * 120, -100], [sd * 70, -40], "rest", sd > 0, -sd * 1.4); };
  // (qa) reach targets arrive in design units: map them into the torso frame (translate (0, -180) + the lean), not the card frame
  const toT = (d: P2): P2 => { const l = toL(d), x = l[0], y = l[1] + 180, c = Math.cos(-lean), sn = Math.sin(-lean); return [x * c - y * sn, x * sn + y * c]; };
  const reach = (sd: number, tgt: P2, hand: HandK, extra = 0) => { const sh = sd < 0 ? SR : SL, [el, wr] = ik(sh, toT(tgt), 130, 130, sd); armK(p, OSKIN, CARD, sh, el, wr, hand, sd > 0, extra, 0.34, 34, 52); };
  type OArm = { el: P2; wr: P2; hand: HandK; ex: number };
  const armsOf = (Q: OpPose): [OArm, OArm] => {
    const rs = (sd: number): OArm => ({ el: [sd * 120, -100], wr: [sd * 70, -40], hand: "rest", ex: -sd * 1.4 });
    switch (Q) {
      case "gasp": return [{ el: [-120, -240], wr: [-96, Hy + 0.45 * a], hand: "splay", ex: 0.9 }, { el: [120, -240], wr: [96, Hy + 0.45 * a], hand: "splay", ex: -0.9 }];
      case "flail": return [{ el: [-170 - j, -250], wr: [-196 + 2 * j, -392 + j], hand: "splay", ex: -0.3 + (ph ? 0.2 : -0.1) }, { el: [170 - j, -250], wr: [204 + 2 * j, -380 - j], hand: "splay", ex: 0.3 + (ph ? -0.1 : 0.2) }];
      case "slam": { const [el, wr] = ik(SL, toT(s.hand), 130, 130, -1); return [{ el: [-160, -250], wr: [-186, -360], hand: "splay", ex: -0.25 }, { el, wr, hand: "fist", ex: -0.2 }]; }
      case "phew": return [rs(-1), { el: [150, -280], wr: [78, Hy - 0.55 * a + (ph ? 6 : -2)], hand: "open", ex: 1.1 }];
      default: return [rs(-1), rs(1)];
    }
  };
  const memo = (c: P2, rot: number) => local(p, c[0], c[1], rot, () => {
    p.poly([[-70, -52], [70, -56], [74, 50], [-66, 54]], "#fffaf0", 4); p.poly(rrect(-70, -52, 70, -34, 2), "#ff6a5a", 0);
    letter(p, "SCIENTISTS SAY:", 0, -12, 15, INK, 0, 0, 128); letter(p, "TRY A", 0, 10, 20, INK, 0, 0, 120); letter(p, "YAWN!", 0, 34, 26, "#e8302a", 4, 0, 120);
  });
  const clip = (c: P2, rot: number) => local(p, c[0], c[1], rot, () => {
    p.poly(rrect(-58, -76, 58, 76, 8), "#c8945a", 4.5); p.poly(rrect(-46, -60, 46, 66, 3), "#fffaf0", 3);
    for (let k = 0; k < 5; k++) p.stroke([[-34, -34 + k * 20], [34, -34 + k * 20]], 3, rgba(INK, 0.35)); p.poly(rrect(-22, -84, 22, -64, 5), "#9aa4b8", 3.5);
  });
  if (s.armA && s.armB) {
    const A = armsOf(s.armA), B = armsOf(s.armB), u = s.armU ?? 1;
    for (let i = 0; i < 2; i++) {
      const m = (x: P2, y: P2): P2 => [x[0] + (y[0] - x[0]) * u, x[1] + (y[1] - x[1]) * u];
      armK(p, OSKIN, CARD, i ? SL : SR, m(A[i].el, B[i].el), m(A[i].wr, B[i].wr), u < 0.5 ? A[i].hand : B[i].hand, i === 1, A[i].ex + (B[i].ex - A[i].ex) * u);
    }
  } else switch (P) {
    case "hot": { // fanning herself hard with a clipboard (two drawings), the other hand tugging her collar
      const fy = Hy + 0.1 * a + (ph ? -16 : 16), fr = ph ? -0.5 : -0.1;
      armK(p, OSKIN, CARD, SR, [-160, -190], [-128, fy + 40], "grip", false, 0.2);
      clip([-140, fy - 20], fr);
      armK(p, OSKIN, CARD, SL, [120, -160], [34, -210], "pat", true, -1.4);
      for (let k = 0; k < 3; k++) p.stroke([[-210 - 8 * k, fy - 60 + 30 * k], [-232 - 8 * k, fy - 64 + 34 * k + (ph ? 8 : -8)]], 5, INK);
      break;
    }
    case "read": { // the memo held up in both hands (s.k > 0.5: the penny drops, eyes up)
      const M: P2 = [0, -88 - 10 * s.k];
      armK(p, OSKIN, CARD, SR, [-130, -120], [M[0] - 66, M[1] + 30], "grip", false, 0.6);
      armK(p, OSKIN, CARD, SL, [130, -120], [M[0] + 66, M[1] + 30], "grip", true, -0.6);
      memo(M, s.k > 0.5 ? -0.08 : 0.04);
      break;
    }
    case "wait": rest(-1); rest(1); break;
    case "bliss": { // melted: arms hanging limp, swaying gently
      const sw = ph ? 6 : -6;
      armK(p, OSKIN, CARD, SR, [-128 + sw, -110], [-96 + sw, -20], "rest", false, 0.2);
      armK(p, OSKIN, CARD, SL, [128 + sw, -110], [96 + sw, -20], "rest", true, -0.2);
      break;
    }
    case "bored": rest(-1); armK(p, OSKIN, CARD, SL, [150, -140], [100, -210 + (ph ? 4 : 0)], "grip", true, 0); break; // tapping the console
    case "sleepy": rest(-1); rest(1); break;
    case "eeny": reach(-1, s.hand, "point", 0.2); rest(1); break;
    case "yank": if (s.hand[0] > 300) { reach(1, s.hand, "grip", -0.3); armK(p, OSKIN, CARD, SR, [-150, -270], [-176, -380 + j * 0.6], "fist", false, -0.15); } else { reach(-1, s.hand, "grip", 0.3); armK(p, OSKIN, CARD, SL, [140, -100], [100, -30], "fist", true, -0.5); } break;
    case "gasp": armK(p, OSKIN, CARD, SR, [-120, -240], [-96, Hy + 0.45 * a], "splay", false, 0.9); armK(p, OSKIN, CARD, SL, [120, -240], [96, Hy + 0.45 * a], "splay", true, -0.9); break;
    case "plug": reach(-1, s.hand, "grip", 0.3); armK(p, OSKIN, CARD, SL, [160, -150], [200, -90], "fist", true, -0.6); break;
    case "watch": {
      armK(p, OSKIN, CARD, SR, [-130, -170], [-70, -90], "rest", false, 1.4);
      armK(p, OSKIN, CARD, SL, [150, -240], [110, -330], "grip", true, 0);
      local(p, 112, -352, 0.1, () => { p.poly(rrect(-8, -50, 8, -34, 3), "#d0d6e0", 3.5); p.ell(0, 0, 36, 36, "#e6ebf4", 5); p.ell(0, 0, 28, 28, WHITE, 3); p.stroke([[0, 0], [14, -18]], 3.5); p.dot(0, 0, 4); p.dot(22, -34, 4, "#e8304a"); });
      break;
    }
    case "pa": { // on the PA mic: a desk mic in front of her mouth, one fist pumped, proud
      p.stroke([[34, -30], [34, -150]], 11, INK); p.stroke([[34, -30], [34, -150]], 5, "#9aa4b8");
      p.ell(40, -198, 17, 24, "#4a4a5a", 5); p.stroke([[28, -208], [52, -208]], 3, rgba(WHITE, 0.6));
      armK(p, OSKIN, CARD, SL, [130, -150], [60, -150], "grip", true, 0);
      armK(p, OSKIN, CARD, SR, [-150, -270], [-176, -380 + j * 0.6], "fist", false, -0.15);
      break;
    }
    case "phew": // wiping her brow, the other hand on her chest
      rest(-1); armK(p, OSKIN, CARD, SL, [150, -280], [78, Hy - 0.55 * a + (ph ? 6 : -2)], "open", true, 1.1);
      break;
    case "listen": // a hand cupped round her headset ear
      rest(-1); armK(p, OSKIN, CARD, SL, [150, -280], [104, Hy + 0.1 * a], "cup", true, 0.6);
      break;
    case "panic": // a receiver at EACH ear (red EARS left, blue EYES right), both arms up
      armK(p, OSKIN, CARD, SR, [-150, -250], [-112, Hy + 0.3 * a], "grip", false, 0.3);
      armK(p, OSKIN, CARD, SL, [150, -250], [112, Hy + 0.3 * a], "grip", true, -0.3);
      break;
    case "cheer": armK(p, OSKIN, CARD, SR, [-150, -260], [-170, -370 + j], "splay", false, -0.2); armK(p, OSKIN, CARD, SL, [150, -260], [170, -370 - j], "splay", true, 0.2); break;
    case "flail": // RED ALERT: both arms flung up, waving wildly (two drawings)
      armK(p, OSKIN, CARD, SR, [-170 - j, -250], [-196 + 2 * j, -392 + j], "splay", false, -0.3 + (ph ? 0.2 : -0.1));
      armK(p, OSKIN, CARD, SL, [170 - j, -250], [204 + 2 * j, -380 - j], "splay", true, 0.3 + (ph ? -0.1 : 0.2));
      break;
    case "slam": // the big FIRE button: the screen-right fist comes down ON it (s.hand), the other arm up for balance
      reach(1, s.hand, "fist", -0.2);
      armK(p, OSKIN, CARD, SR, [-160, -250], [-186, -360], "splay", false, -0.25);
      break;
  }
  // the head
  local(p, H[0], H[1], P === "bliss" ? (ph ? 0.12 : 0.08) : P === "hot" ? (ph ? 0.05 : 0.02) : P === "read" ? (s.k > 0.5 ? -0.08 : 0.08) : P === "sleepy" ? (ph ? 0.05 : 0.12) : P === "eeny" ? 0.1 : P === "yank" ? -0.12 : P === "gasp" ? (ph ? 0.05 : -0.05) : P === "plug" ? 0.06 : P === "panic" || P === "flail" ? (ph ? 0.07 : -0.07) : P === "slam" ? 0.1 : P === "pa" ? -0.05 : P === "phew" ? 0.1 : 0, () => {
    const bh = puffPts(0, -1.15 * a, 0.92 * a, 0.95 * a, 9, 12, 1.06); p.poly(bh, OHAIR, 5);
    p.clip(bh, () => { for (let k = 0; k < 4; k++) p.arc(0, -1.15 * a, (0.3 + k * 0.17) * a, (0.32 + k * 0.17) * a, 200, 320, 4, rgba(INK, 0.35)); });
    earBump(p, a, OSKIN);
    headShape(p, a, OSKIN, lt, 50);
    const fe: FaceS = P === "hot" ? { e: "gsag", shake: ph } : P === "read" ? (s.k > 0.5 ? { e: "eureka" } : { e: "read" }) : P === "wait" ? { e: "intent", look: [0.3, 0.6] } : P === "bliss" ? { e: "bliss" } : P === "sleepy" ? { e: "yawn" } : P === "eeny" ? { e: "ponder", look: s.look } : P === "yank" ? { e: "determined", shake: ph } : P === "gasp" ? { e: "gasp", shake: ph } : P === "plug" ? { e: "proudPt" } : P === "watch" ? { e: "calm" } : P === "cheer" ? { e: "beam" } : P === "pa" ? { e: "talk", shake: ph } : P === "phew" ? { e: "relieved" } : P === "listen" ? { e: "intent", look: [-0.5, -0.2] } : P === "panic" ? { e: "gulp", shake: ph, look: s.look } : P === "flail" ? { e: "scream", shake: ph, k: 1 } : P === "slam" ? { e: "determined", shake: ph } : { e: "fine", look: [0.4, 0] };
    face(p, fe, a, OSKIN, s.lid, {});
    const gy = -0.08 * a;
    for (const e of [-1, 1]) p.poly([[e * 0.12 * a, gy - 0.12 * a], [e * 0.6 * a, gy - 0.26 * a], [e * 0.66 * a, gy + 0.12 * a], [e * 0.2 * a, gy + 0.18 * a]], (s.fog ?? 0) > 0.05 ? rgba("#f4f8ff", 0.82 * (s.fog ?? 0)) : P === "gasp" ? rgba("#ffffff", 0.35) : null, 5); // cat-eye glasses (fogged up in the heat)
    if ((s.fog ?? 0) > 0.3) for (const e of [-1, 1]) p.stroke([[e * 0.28 * a, gy - 0.08 * a], [e * 0.46 * a, gy - 0.14 * a]], 3, rgba("#ffffff", 0.9));
    p.stroke([[-0.12 * a, gy - 0.05 * a], [0.12 * a, gy - 0.05 * a]], 5);
    p.stroke(thru([-1.02 * a, 0.05 * a], [0, -1.25 * a], [1.02 * a, 0.05 * a], 12), 12, INK); p.stroke(thru([-1.02 * a, 0.05 * a], [0, -1.25 * a], [1.02 * a, 0.05 * a], 12), 6, "#4a4a5a");
    p.ell(-1.02 * a, 0.08 * a, 0.2 * a, 0.26 * a, "#3a3a4a", 4.5);
    p.stroke(thru([-1.0 * a, 0.25 * a], [-0.8 * a, 0.6 * a], [-0.3 * a, 0.62 * a], 8), 6, INK); p.ell(-0.28 * a, 0.62 * a, 0.08 * a, 0.06 * a, "#3a3a4a", 3);
    if (P === "panic" || P === "flail") {
      for (let k = 0; k < 7; k++) { const x0 = (-0.7 + k * 0.23) * a, z = zig([x0, -2.0 * a], [x0 + (k % 2 ? 0.3 : -0.3) * a + (ph ? 8 : -8), -2.6 * a - 0.2 * a * (k % 3)], 3, 0.1 * a, k + (ph ? 1 : 0)); p.stroke(z, 11, INK); p.stroke(z, 5, OHAIR); }
      for (const sd of [-1, 1]) { local(p, sd * 1.5 * a + (ph ? 4 : -4), (-0.25 + 0.45 * (ph ? 1 : 0)) * a, 0, () => p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.14 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5)); }
      p.poly([[-0.5 * a, -0.46 * a], [-0.42 * a, -0.34 * a], [-0.58 * a, -0.34 * a]], "#bfe8ff", 3);
    }
    const sw = s.sweat ?? 0;
    if (sw > 0.05) { // sweating BUCKETS: drops flying off both sides (two drawings) + a shiny forehead
      p.ell(-0.2 * a, -0.62 * a, 0.3 * a, 0.08 * a, rgba("#ffffff", 0.5 * sw), 0);
      const D: [number, number, number][] = ph ? [[-1.3, -0.5, -0.6], [1.35, -0.2, 0.6], [-1.2, 0.35, -0.9], [1.25, 0.6, 0.9]] : [[-1.45, -0.25, -0.7], [1.3, -0.55, 0.5], [-1.3, 0.62, -1.0], [1.4, 0.3, 0.8]];
      for (const [x, yy, r] of D) local(p, x * a, yy * a, r, () => p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.14 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5), 0.6 + 0.5 * sw);
      for (const x of [-0.5, 0.42]) local(p, x * a, -0.52 * a + (ph ? 0.06 * a : 0), 0, () => p.poly([[0, -0.1 * a], [0.06 * a, 0.02 * a], [0, 0.08 * a], [-0.06 * a, 0.02 * a]], "#bfe8ff", 2.5));
    }
    if (P === "phew") { local(p, 1.4 * a, -0.1 * a, 0.3, () => p.poly([[0, -0.2 * a], [0.1 * a, 0.02 * a], [0, 0.14 * a], [-0.1 * a, 0.02 * a]], "#bfe8ff", 3.5)); }
    if (P === "gasp" || P === "yank") for (let k = 0; k < 3; k++) { const z = zig([(-0.6 + 0.6 * k) * a, -1.5 * a], [(-0.5 + 0.6 * k) * a, -1.9 * a], 3, 0.06 * a, k + (ph ? 1 : 0)); p.stroke(z, 10, INK); p.stroke(z, 4, "#fff27a"); }
  });
  if (P === "panic") { handset(p, -96, Hy + 0.45 * a, 1.5708, "#e8302a", 0.62); handset(p, 96, Hy + 0.45 * a, -1.5708, "#2a6ae8", 0.62); }
  g.restore(); g.restore();
  p.ol = olS;
};
