// OWNER: cast. The little people of "Tiny Bomb" (NEW drawings, folk units: soles y 975, centre x 300):
//   ENZYME (ALLIINASE): a fussy little chemist, lavender lab coat, big round goggles that magnify his eyes, SCISSOR
//   hands (he cuts molecules), a neat comb-over, a name badge. SULFUR: a slouchy yellow guy in a yellow hazmat-ish
//   onesie with an "S" badge, grumpy stubble, stink lines, a "SMELLY & PROUD" mug. Poses: home | plates (pointing at his
//   own nameplate) | yearn (leaning on the dividing wall, a glass to it, longing) | knock | up (looking UP in horror at
//   the blade) | run (arms open, a joyful reunion sprint) ; swirl = the two of them spinning hand in hand (the MIX).
//   NERVES: three wiry yellow "nerve ending" technicians (frizzy dendrite hair, headsets): work | zap | frozen | panic |
//   slam (the chief) | valve | float (rubber rings: plain / duck / snorkel) | cheer.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, limb, glow, local, SH_SKIN, SH_CLOTH, HAND_WRIST, drawHand, HandK, FaceS, face, letter, zig, ellPts, cl01 } from "./cast_kit";

const ENZ_SKIN = "#f2e2ff", COAT = "#b89af0", COAT_DK = "#7a5ab8", GOG = "#4adfff";
const SUL_SKIN = "#fff07a", SUIT = "#ffcc22", SUIT_DK = "#c88a10", STINK = "#8ac43a";
export type FolkPose = "home" | "plates" | "yearn" | "knock" | "up" | "run";
export type FolkS = { pose: FolkPose; face: FaceS; lid: number; light: number; ph: number; green?: number };

// ---------------- shared bits ----------------
const headAt2 = (p: Pen, H: P2, a: number, skin: string, light: number, seed: number, tilt: number, fn: () => void) =>
  local(p, H[0], H[1], tilt, () => { const hp = blobPts(0, 0, headBlob(seed, a, 0)); p.shadedFill(hp, skin, mul(skin, SH_SKIN), light - tilt, a, 0.4); p.inkRing(hp, 5, thickAngle(light), 0.4); fn(); });
/** one arm ending in a hand kind (or a custom tool drawn in the hand frame) */
const arm = (p: Pen, sh: P2, el: P2, wr: P2, col: string, skin: string, hand: HandK | ((p: Pen) => void), mirror = false, hk = 0.3, w = 34) => {
  limb(p, [sh, el, wr], col, w, 5);
  const an = Math.atan2(wr[0] - el[0], -(wr[1] - el[1]));
  local(p, wr[0], wr[1], an, () => { if (typeof hand === "function") hand(p); else local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, skin, mirror)); }, hk);
};
const legs = (p: Pen, hipY: number, col: string, shoe: string, pose: "stand" | "run" | "tip", ph: number, sd = 1) => {
  for (const s of [-1, 1]) {
    const hip: P2 = [300 + s * 38, hipY];
    let knee: P2 = [300 + s * 44, (hipY + 950) / 2], foot: P2 = [300 + s * 48, 950];
    if (pose === "run") { const fw = (s * (ph ? 1 : -1)); knee = [300 + sd * fw * 70, (hipY + 950) / 2 - 20]; foot = [300 + sd * fw * 120 - sd * 30, 930 - (fw > 0 ? 50 : 0)]; }
    limb(p, [hip, knee, foot], col, 44, 5);
    p.ell(foot[0] + sd * 16, foot[1] + 12, 42, 22, shoe, 5);
  }
};
const scissor = (open: number) => (p: Pen) => { // a scissor HAND: two blades + finger loops (local: blades toward -y)
  for (const s of [-1, 1]) {
    local(p, 0, -60, s * (0.08 + 0.32 * open), () => { const bl: P2[] = [[-14, 0], [-4, -230], [10, -230], [16, 0]]; p.poly(bl, "#e4e9f2", 0); p.clip(bl, () => p.poly([[s * 3, 0], [s * 3, -240], [s * 30, -240], [s * 30, 0]], "#bcc4d4", 0)); p.poly(bl, null, 5); });
    p.ell(s * 34, 30, 30, 36, null, 0); p.ell(s * 34, 30, 32, 38, s < 0 ? "#ff6a6a" : "#ff8a5a", 6); p.ell(s * 34, 30, 16, 20, COAT, 4);
  }
  p.dot(0, -60, 12, "#8a90a0"); p.dot(0, -60, 6, WHITE);
};
const flask = (p: Pen, x: number, y: number, tilt: number) => local(p, x, y, tilt, () => {
  const f: P2[] = [[-14, -90], [14, -90], [14, -40], [56, 40], ...thru([56, 40], [0, 70], [-56, 40], 8).slice(1), [-14, -40]];
  p.poly(f, rgba("#e8f8ff", 0.9), 5);
  p.clip(f, () => p.poly([[-70, 0], [70, -10], [70, 80], [-70, 80]], "#7aff9a", 0));
  p.poly(f, null, 5);
  p.dot(10, 10, 6, WHITE); p.dot(-16, 26, 4, WHITE);
});
const glass = (p: Pen, x: number, y: number, sd: number) => local(p, x, y, sd * 1.57, () => { const gl: P2[] = [[-26, -40], [26, -40], [20, 40], [-20, 40]]; p.poly(gl, rgba("#dff4ff", 0.85), 5); p.stroke([[-12, -30], [-9, 26]], 6, rgba(WHITE, 0.9)); });

// ---------------- the ENZYME ----------------
export const ENZ_HEAD: P2 = [300, 300];
export const drawEnzyme = (p: Pen, s: FolkS, sd = 1) => {
  const olS = p.ol; p.ol = 5;
  const a = 98, lt = s.light, run = s.pose === "run", ph = s.ph;
  const H: P2 = [ENZ_HEAD[0] + (s.pose === "yearn" ? sd * 18 : run ? sd * 20 : 0), ENZ_HEAD[1] + (s.pose === "yearn" ? 18 : 0)], tilt = s.pose === "yearn" ? sd * 0.18 : run ? sd * 0.12 : 0;
  legs(p, 760, "#5a4a8a", "#3a2a4a", run ? "run" : "stand", ph, sd);
  // the lab coat
  const coat: P2[] = [[230, 410], [370, 410], [400, 600], [420, 800], [180, 800], [200, 600]];
  p.gradFill(coat, COAT, COAT_DK, lt, 0.3); p.poly(coat, null, 5);
  p.stroke([[300, 430], [300, 800]], 4, rgba(INK, 0.6)); for (const y of [490, 570, 650]) p.dot(310, y, 7, "#f0e8ff");
  p.poly(rrect(318, 470, 384, 520, 6), WHITE, 3.5); letter(p, "ALLIINASE", 351, 488, 12, "#5a3aa8", 0); letter(p, "(enzyme)", 351, 506, 10, "#5a3aa8", 0);
  p.poly([[262, 410], [300, 470], [338, 410]], WHITE, 4);
  if (s.green) p.clip(coat, () => p.poly(coat, rgba("#8aff6a", 0.35 * s.green!), 0));
  // arms (scissor hands)
  const sh0: P2 = [228, 430], sh1: P2 = [372, 430], snip = ph ? 0.9 : 0.2;
  const R = (x: number) => 300 + (x - 300) * sd; // mirror x about the centre (facing side)
  switch (s.pose) {
    case "home": arm(p, sh0, [200, 560], [250, 620], COAT, ENZ_SKIN, (q) => flask(q, 0, -170, 0.6)); arm(p, sh1, [400, 560], [380, 470], COAT, ENZ_SKIN, scissor(snip)); break;
    case "plates": arm(p, [R(sh0[0]), sh0[1]], [R(180), 330], [R(160), 200], COAT, ENZ_SKIN, scissor(0.1)); arm(p, [R(sh1[0]), sh1[1]], [R(400), 560], [R(360), 610], COAT, ENZ_SKIN, scissor(0.1)); break;
    case "yearn": case "knock": // the glass pressed to the wall, his ear on it; the other hand knocks
      arm(p, [R(372), 430], [R(430), 470], [R(470), 380], COAT, ENZ_SKIN, (q) => glass(q, 0, -140, -sd));
      if (s.pose === "knock") arm(p, [R(228), 430], [R(300), 450], [R(420), ph ? 300 : 330], COAT, ENZ_SKIN, scissor(0)); else arm(p, [R(228), 430], [R(200), 560], [R(270), 600], COAT, ENZ_SKIN, scissor(0.1));
      break;
    case "up": arm(p, sh0, [170, 400], [190, 260], COAT, ENZ_SKIN, scissor(ph ? 0.8 : 0.6)); arm(p, sh1, [430, 400], [410, 260], COAT, ENZ_SKIN, scissor(ph ? 0.6 : 0.8)); break;
    case "run": arm(p, [R(sh1[0]), sh1[1]], [R(470), 400], [R(560), 330 + (ph ? 10 : -10)], COAT, ENZ_SKIN, scissor(0.7)); arm(p, [R(sh0[0]), sh0[1]], [R(160), 470], [R(110), 400 - (ph ? 10 : -10)], COAT, ENZ_SKIN, scissor(0.7)); break;
  }
  // head: comb-over, goggles that MAGNIFY his eyes
  headAt2(p, H, a, ENZ_SKIN, lt, 31, tilt, () => {
    face(p, s.face, a, ENZ_SKIN, s.lid, { nose: "#e8a0d0", shift: run || s.pose === "yearn" || s.pose === "knock" ? sd * 0.45 : 0 });
    const sx = (run || s.pose === "yearn" || s.pose === "knock" ? sd * 0.45 : 0) * a * 0.45;
    for (const k of [-1, 1]) { const x = sx + k * 0.37 * a * (run ? 0.9 : 1), y = -0.08 * a; glow(p, x, y, 0.36 * a, GOG, 0.25); p.ell(x, y, 0.3 * a, 0.3 * a, rgba("#d8f8ff", 0.25), 9); p.ell(x, y, 0.3 * a, 0.3 * a, null, 4); p.stroke(thru([x - 0.18 * a, y - 0.14 * a], [x - 0.08 * a, y - 0.22 * a], [x + 0.04 * a, y - 0.22 * a], 5), 5, rgba(WHITE, 0.85)); }
    p.stroke([[sx - 0.07 * a, -0.08 * a], [sx + 0.07 * a, -0.08 * a]], 7);
    p.stroke([[sx - 0.67 * a, -0.08 * a], [-0.98 * a, -0.15 * a]], 7); p.stroke([[sx + 0.67 * a, -0.08 * a], [0.98 * a, -0.15 * a]], 7);
    // the comb-over (three proud strands) + a tiny fussy moustache
    for (let i = 0; i < 3; i++) { const y = -0.78 * a - i * 0.08 * a; p.stroke(thru([-0.85 * a, y + 0.3 * a], [-0.1 * a, y - 0.22 * a], [0.75 * a, y + 0.15 * a], 10), 9, "#5a4a7a"); }
    p.stroke(thru([sx - 0.2 * a, 0.33 * a], [sx, 0.27 * a], [sx + 0.2 * a, 0.33 * a], 6), 9, "#5a4a7a");
  });
  p.ol = olS;
};

// ---------------- SULFUR ----------------
export const SUL_HEAD: P2 = [300, 290];
export const drawSulfur = (p: Pen, s: FolkS, sd = -1) => {
  const olS = p.ol; p.ol = 5;
  const a = 104, lt = s.light, run = s.pose === "run", ph = s.ph, slouch = s.pose === "home" ? 1 : s.pose === "plates" ? 0.5 : 0;
  const H: P2 = [SUL_HEAD[0] + (s.pose === "yearn" ? sd * 18 : run ? sd * 20 : 0), SUL_HEAD[1] + 30 * slouch + (s.pose === "yearn" ? 18 : 0)], tilt = s.pose === "yearn" ? sd * 0.18 : run ? sd * 0.12 : slouch * 0.08;
  const R = (x: number) => 300 + (x - 300) * -sd;
  // stink lines rising off him
  for (let i = 0; i < 3; i++) { const x = 190 + i * 110, pts: P2[] = []; for (let k = 0; k <= 10; k++) pts.push([x + 14 * Math.sin(k * 0.9 + i + (ph ? 0.7 : 0)), 230 - k * 16 - (i % 2) * 20]); p.stroke(pts, 9, rgba(STINK, 0.85)); }
  legs(p, 740, SUIT, "#6a5a2a", run ? "run" : "stand", ph, sd);
  const suit = blobPts(300, 590 + 15 * slouch, { a: 128, b: 190, nTop: 2.0, nBot: 2.6, egg: 0.12, asym: 0, rot: 0, noise: 0.012, seed: 7 }, 60);
  p.shadedFill(suit, SUIT, SUIT_DK, lt, 128, 0.4); p.inkRing(suit, 5, thickAngle(lt), 0.4);
  p.clip(suit, () => { p.stroke([[300, 430], [300, 780]], 5, rgba("#a87a10", 0.8)); for (let y = 470; y < 760; y += 34) p.stroke([[292, y], [308, y + 6]], 3, rgba("#a87a10", 0.8)); if (s.green) p.poly(suit, rgba("#8aff6a", 0.35 * s.green), 0); });
  p.ell(360, 520 + 15 * slouch, 34, 34, "#ff8a2a", 4.5); letter(p, "S", 360, 522 + 15 * slouch, 40, WHITE, 6);
  const sh0: P2 = [196, 470 + 15 * slouch], sh1: P2 = [404, 470 + 15 * slouch];
  const mug = (q: Pen) => local(q, 0, -150, 0, () => { q.poly(rrect(-46, -50, 46, 60, 10), WHITE, 5); q.arc(52, 4, 22, 26, -80, 80, 9); letter(q, "SMELLY", 0, -16, 19, "#5a8a20", 0); letter(q, "& PROUD", 0, 14, 17, "#5a8a20", 0); for (let i = 0; i < 2; i++) q.stroke(thru([-16 + i * 24, -60], [-6 + i * 24, -90], [-16 + i * 24, -120], 5), 6, rgba(STINK, 0.9)); });
  switch (s.pose) {
    case "home": arm(p, sh1, [440, 600], [400, 540], SUIT, SUL_SKIN, mug, true, 0.32, 40); arm(p, sh0, [170, 620], [200, 700], SUIT, SUL_SKIN, "rest", false, 0.3, 40); break;
    case "plates": arm(p, [R(sh1[0]), sh1[1]], [R(440), 560], [R(400), 500], SUIT, SUL_SKIN, mug, true, 0.32, 40); arm(p, [R(sh0[0]), sh0[1]], [R(150), 380], [R(140), 250], SUIT, SUL_SKIN, "point", false, 0.32, 40); break;
    case "yearn": case "knock":
      arm(p, [R(196), 470], [R(150), 470], [R(110), 380], SUIT, SUL_SKIN, (q) => glass(q, 0, -140, sd), false, 0.3, 40);
      if (s.pose === "knock") arm(p, [R(404), 470], [R(300), 480], [R(180), ph ? 300 : 330], SUIT, SUL_SKIN, "fist", true, 0.32, 40); else arm(p, [R(404), 470], [R(430), 600], [R(380), 640], SUIT, SUL_SKIN, "rest", true, 0.3, 40);
      break;
    case "up": arm(p, sh0, [140, 420], [170, 270], SUIT, SUL_SKIN, "splay", false, 0.32, 40); arm(p, sh1, [460, 420], [430, 270], SUIT, SUL_SKIN, "splay", true, 0.32, 40); break;
    case "run": arm(p, [R(sh0[0]), sh0[1]], [R(120), 420], [R(40), 350 + (ph ? 10 : -10)], SUIT, SUL_SKIN, "open", false, 0.32, 40); arm(p, [R(sh1[0]), sh1[1]], [R(450), 480], [R(500), 420 - (ph ? 10 : -10)], SUIT, SUL_SKIN, "open", true, 0.32, 40); break;
  }
  headAt2(p, H, a, SUL_SKIN, lt, 12, tilt, () => {
    const sh = run || s.pose === "yearn" || s.pose === "knock" ? sd * 0.45 : 0;
    // grumpy stubble on the jaw
    for (let i = 0; i < 26; i++) { const an = rad(20 + (i / 25) * 140), r = 0.78 * a + 0.1 * a * rnd(5, i); p.dot(Math.cos(an) * r * 0.95, Math.sin(an) * r * 0.82 + 0.05 * a, 3.2, rgba("#8a6a20", 0.75)); }
    face(p, s.face, a, SUL_SKIN, s.lid, { nose: "#f0b030", shift: sh, browW: 1.5 });
    // a hazmat hood round his face
    const hood = [...ellPts(0, -0.05 * a, 1.18 * a, 1.12 * a, 48)], inner = [...ellPts(0, 0.02 * a, 1.0 * a, 0.98 * a, 48)].reverse();
    const g = p.g; g.save(); p.path(hood, true); p.path(inner, true); g.restore();
    p.arc(0, -0.05 * a, 1.08 * a, 1.04 * a, 160, 380, 0.2 * a, SUIT); p.arc(0, -0.05 * a, 1.18 * a, 1.13 * a, 160, 380, 5); p.arc(0, -0.05 * a, 0.98 * a, 0.95 * a, 165, 375, 4);
  });
  p.ol = olS;
};

/** the MIX: the two spin hand in hand, turning greenish (two drawings, ph) -- design centre (300, 560) */
export const drawSwirl = (p: Pen, s: { light: number; ph: number; green: number }) => {
  const ph = s.ph, rot = ph ? 0.22 : -0.22;
  for (let i = 0; i < 3; i++) p.arc(300, 600, 300 - i * 30, 120 - i * 10, ph ? 190 + i * 10 : 20 + i * 10, ph ? 330 + i * 10 : 160 + i * 10, 14, rgba(i % 2 ? "#c06aff" : "#8aff5a", 0.85));
  local(p, 300, 975, rot, () => {
    local(p, -300 - 115, -975, 0, () => drawEnzyme(p, { pose: "run", face: { e: "wheee" }, lid: 0, light: s.light, ph, green: s.green }, 1), 0.82);
    local(p, -300 + 115 + 600 * 0.18, -975, 0, () => drawSulfur(p, { pose: "run", face: { e: "wheee" }, lid: 0, light: s.light, ph: 1 - ph, green: s.green }, -1), 0.82);
  });
  for (let i = 0; i < 6; i++) { const a = rad(i * 60 + (ph ? 30 : 0)), x = 300 + Math.cos(a) * 260, y = 420 + Math.sin(a) * 120; p.dot(x, y, 10, i % 2 ? "#e8ff6a" : "#ff9aff"); }
};

// ---------------- the NERVES ----------------
export type NerveMode = "work" | "zap" | "frozen" | "panic" | "slam" | "valve" | "float" | "cheer";
export type NerveS = { i: number; mode: NerveMode; lid: number; light: number; ph: number; sd?: number };
const NERVE_SKIN = "#ffe27a", SHIRT = ["#3ac0c8", "#4a9ae8", "#5ac88a"];
export const NERVE_HEAD: P2 = [300, 310];
const dendrites = (p: Pen, a: number, up: number, ph: number, seed: number) => {
  const tree = (x: number, y: number, an: number, L: number, d: number, k: number) => {
    const ex = x + Math.sin(an) * L, ey = y - Math.cos(an) * L;
    p.stroke([[x, y], [ex, ey]], 3 + d * 2.6, d === 3 ? INK : "#e88a2a");
    if (d === 3) p.stroke([[x, y], [ex, ey]], 3 + d * 1.4, "#ffb84a");
    if (d > 0) for (const s of [-1, 1]) tree(ex, ey, an + s * (0.45 + 0.25 * rnd(seed, k + s)) * (1 - 0.6 * up) + (up ? 0 : (ph ? 0.05 : -0.05)), L * 0.68, d - 1, k * 2 + (s > 0 ? 1 : 0));
    else p.dot(ex, ey, 4, "#ffd06a");
  };
  for (let i = 0; i < 5; i++) { const u = i / 4 - 0.5, an = u * (up ? 0.7 : 1.9); tree(u * 1.3 * a, -0.75 * a + Math.abs(u) * 0.4 * a, an, a * (up ? 0.5 : 0.38), 3, i + 1); }
  if (up) for (let i = 0; i < 4; i++) p.stroke(zig([(-0.9 + i * 0.6) * a, -1.6 * a], [(-0.95 + i * 0.6) * a, -2.0 * a], 4, 10, i + ph), 5, "#fff27a");
};
export const drawNerve = (p: Pen, s: NerveS) => {
  const olS = p.ol; p.ol = 5;
  const a = 100, lt = s.light, ph = s.ph, m = s.mode, sd = s.sd ?? 1, shirt = SHIRT[s.i % 3];
  const float = m === "float" || m === "cheer";
  const H: P2 = [NERVE_HEAD[0], NERVE_HEAD[1] + (m === "slam" ? 30 : m === "valve" ? 20 : 0)];
  if (!float) legs(p, 720, "#3a4a6a", "#2a2a3a", m === "panic" ? "run" : "stand", ph, sd);
  const body = blobPts(300, 560, { a: 92, b: 170, nTop: 2.0, nBot: 2.4, egg: 0.06, asym: 0, rot: 0, noise: 0.01, seed: 40 + s.i }, 56);
  p.shadedFill(body, shirt, mul(shirt, SH_CLOTH), lt, 92, 0.4); p.inkRing(body, 5, thickAngle(lt), 0.4);
  p.poly(rrect(320, 480, 360, 540, 5), rgba(WHITE, 0.85), 3.5); for (let k = 0; k < 3; k++) p.stroke([[328 + k * 11, 470], [328 + k * 11, 500]], 4, ["#ff4a4a", "#2a6aff", "#2ac04a"][k]);
  if (s.i === 0) { p.ell(270, 470, 18, 18, "#ffd84a", 4); letter(p, "★", 270, 471, 22, "#a86a00", 0); }
  const sh0: P2 = [222, 450], sh1: P2 = [378, 450], R = (x: number) => 300 + (x - 300) * sd;
  const coffee = (q: Pen) => local(q, 0, -150, 0, () => { q.poly(rrect(-40, -46, 40, 50, 8), "#ff8a6a", 5); q.arc(46, 2, 18, 22, -80, 80, 8); q.ell(0, -44, 36, 8, "#6a3a1a", 3); });
  const clip = (q: Pen) => local(q, 0, -150, 0.2, () => { q.poly(rrect(-60, -80, 60, 80, 6), "#c89a5a", 5); q.poly(rrect(-48, -62, 48, 72, 3), WHITE, 3); for (let k = 0; k < 4; k++) q.stroke([[-36, -40 + k * 26], [30, -40 + k * 26]], 4, rgba("#4a6ac8", 0.8)); q.poly(rrect(-20, -90, 20, -70, 4), "#8a8a9a", 4); });
  switch (m) {
    case "work": arm(p, sh0, [200, 580], [240, 520], shirt, NERVE_SKIN, s.i === 1 ? clip : "rest", false, 0.3, 32); arm(p, sh1, [400, 580], [370, 500], shirt, NERVE_SKIN, s.i === 1 ? "point" : coffee, true, 0.3, 32); break;
    case "zap": arm(p, sh0, [150, 380], [120, 250 + (ph ? 8 : -8)], shirt, NERVE_SKIN, "splay", false, 0.32, 32); arm(p, sh1, [450, 380], [480, 250 - (ph ? 8 : -8)], shirt, NERVE_SKIN, "splay", true, 0.32, 32);
      if (s.i !== 1) for (let k = 0; k < 4; k++) p.dot(500 + k * 18, 190 - k * 40 + (ph ? 6 : 0), 12 - k * 2, "#8a4a1a"); // coffee flying
      break;
    case "frozen": arm(p, sh0, [190, 600], [210, 690], shirt, NERVE_SKIN, "open", false, 0.3, 32); arm(p, sh1, [410, 600], [390, 690], shirt, NERVE_SKIN, "open", true, 0.3, 32); break;
    case "panic": arm(p, sh0, [160, 360], [150 + (ph ? 20 : -10), 230], shirt, NERVE_SKIN, "splay", false, 0.32, 32); arm(p, sh1, [440, 360], [450 + (ph ? -10 : 20), 230], shirt, NERVE_SKIN, "splay", true, 0.32, 32); break;
    case "slam": arm(p, [R(378), 450], ph ? [R(505), 360] : [R(450), 300], ph ? [R(585), 300] : [R(510), 150], shirt, NERVE_SKIN, "fist", sd < 0, 0.4, 32); // (qa2) the fist lands ON the (lowered) PANIC dome arm(p, [R(222), 450], [R(170), 360], [R(150), 260], shirt, NERVE_SKIN, "splay", sd > 0, 0.32, 32); break;
    case "valve": arm(p, [R(222), 450], [R(175), 430], [R(150), ph ? 250 : 370], shirt, NERVE_SKIN, "grip", sd > 0, 0.32, 32); arm(p, [R(378), 450], [R(255), 400], [R(130), ph ? 370 : 250], shirt, NERVE_SKIN, "grip", sd > 0, 0.32, 32); break; // (qa2) hand over hand ON the wheel rim
    case "float": arm(p, sh0, [160, 600], [130, 640], shirt, NERVE_SKIN, "open", false, 0.3, 32); arm(p, sh1, [440, 600], [470, 640], shirt, NERVE_SKIN, "open", true, 0.3, 32); break;
    case "cheer": arm(p, sh0, [170, 380], [160, 220 + (ph ? 10 : 0)], shirt, NERVE_SKIN, "fist", false, 0.32, 32); arm(p, sh1, [430, 380], [440, 220 + (ph ? 0 : 10)], shirt, NERVE_SKIN, "fist", true, 0.32, 32); break;
  }
  if (float) { // the rubber ring round the waist (0 red-white, 1 a yellow DUCK ring, 2 green + a snorkel)
    const ry = 690;
    const ring = (back: boolean) => { const pts: P2[] = []; for (let k = 0; k <= 24; k++) { const an = rad((back ? 180 : 0) + (k / 24) * 180); pts.push([300 + Math.cos(an) * 150, ry + Math.sin(an) * 40]); } const col = s.i === 0 ? "#ff4a4a" : s.i === 1 ? "#ffd02a" : "#3ad07a"; p.stroke(pts, 70, INK); p.stroke(pts, 58, col); if (s.i === 0) for (let k = 2; k < 24; k += 6) p.stroke([pts[k], pts[k + 2]], 58, WHITE); p.stroke(pts.map(([x, y]) => [x, y - 14] as P2), 10, rgba(WHITE, 0.6)); };
    ring(false);
    if (s.i === 1) { local(p, 450, 640, 0, () => { p.ell(0, 0, 50, 46, "#ffd02a", 5); p.dot(14, -10, 7); p.poly([[40, 4], [86, -2], [44, 22]], "#ff8a2a", 4.5); }); }
  }
  // head: headset + dendrite hair
  local(p, H[0], H[1], m === "panic" ? (ph ? 0.1 : -0.1) : 0, () => {
    dendrites(p, a, m === "zap" ? 1 : 0, ph, s.i);
    const hp = blobPts(0, 0, headBlob(50 + s.i, a, 0)); p.shadedFill(hp, NERVE_SKIN, mul(NERVE_SKIN, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5, thickAngle(lt), 0.4);
    const fe: FaceS = m === "work" ? { e: s.i === 1 ? "read" : s.i === 0 ? "proud" : "sip", look: [0, 0] } : m === "zap" ? { e: "zap", shake: ph } : m === "frozen" ? { e: "duck", k: 1, shake: ph } : m === "panic" || m === "slam" ? { e: "scream", k: 1, shake: ph } : m === "valve" ? { e: "strain", shake: ph } : m === "float" ? { e: s.i === 2 ? "deadpan" : "fine" } : { e: "laugh", shake: ph };
    face(p, fe, a, NERVE_SKIN, m === "work" || m === "float" ? s.lid : 0, { nose: "#f0a040" });
    if (s.i === 2 && (m === "float" || m === "cheer")) { // the snorkel mask
      p.poly(rrect(-0.75 * a, -0.4 * a, 0.75 * a, 0.2 * a, 0.25 * a), rgba("#bff0ff", 0.45), 7);
      p.stroke(thru([0.75 * a, 0.1 * a], [1.05 * a, -0.1 * a], [1.0 * a, -1.1 * a], 8), 22, INK); p.stroke(thru([0.75 * a, 0.1 * a], [1.05 * a, -0.1 * a], [1.0 * a, -1.1 * a], 8), 13, "#ff8a2a");
    }
    // the headset
    p.arc(0, -0.1 * a, 1.04 * a, 1.0 * a, 190, 350, 12, INK); p.arc(0, -0.1 * a, 1.04 * a, 1.0 * a, 190, 350, 6, "#5a5a6a");
    p.ell(-1.0 * a, 0.02 * a, 0.16 * a, 0.22 * a, "#3a3a4a", 4.5); p.ell(1.0 * a, 0.02 * a, 0.16 * a, 0.22 * a, "#3a3a4a", 4.5);
    p.stroke(thru([-1.0 * a, 0.15 * a], [-0.8 * a, 0.55 * a], [-0.35 * a, 0.62 * a], 6), 6); p.ell(-0.33 * a, 0.62 * a, 0.07 * a, 0.06 * a, "#3a3a4a", 3);
  });
  p.ol = olS;
};
void cl01;
