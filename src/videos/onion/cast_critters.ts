// OWNER: cast. The GAS cloud + the RABBIT of "Tiny Bomb" (NEW drawings).
//   GAS: a sneaky little yellow-green tear-gas cloud: a lumpy puff with stubby arms + tiptoe legs, a black BURGLAR'S EYE
//   MASK, a cheeky grin. rise (rubbing its hands) | tiptoe (finger to its lips: shh) | poke (two fingers jabbed out at
//   given targets: the Three Stooges eye poke) | squish (its face squashed flat on the eye window from outside) | blow
//   (puffing wisps through the window seal) | washed (drenched, spun away by the hoses, shaking a tiny fist).
//   Local frame: cloud centre (0,0), radius r.
//   RABBIT: a cute fluffy grey-white bunny facing RIGHT: hop | sniff | dig | chomp | cry (eyes squeezed, mouth wide
//   "WAAAH", running off on its hind legs, arms flailing). Local frame: soles (0,0), up = -y, ~460 units to the head top.
import { Pen, INK } from "../bridge/toon";
import { P2, WHITE, rad, rnd, thru, rgba, rrect, glow, local, FaceS, face, puffPts, ellPts, drawHand } from "./cast_kit";

const GAS = "#d8f060", GAS_DK = "#94b830", GAS_HI = "#f6ffb0";
export type GasMode = "rise" | "tiptoe" | "poke" | "squish" | "blow" | "washed";
export type GasS = { mode: GasMode; ph: number; light: number; tgt?: [P2, P2]; lid?: number };
const stubArm = (p: Pen, from: P2, to: P2, w: number, fist: "fist" | "open" | "point" | "splay" | "rub" | "v", ph = 0) => {
  p.stroke(thru(from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - w * 0.4], to, 8), w + 10, INK);
  p.stroke(thru(from, [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - w * 0.4], to, 8), w, GAS);
  const an = Math.atan2(to[0] - from[0], -(to[1] - from[1]));
  if (fist === "v") { // two fingers jabbed out
    for (const s of [-1, 1]) { const a2 = an + s * 0.22, L = w * 2.2; const e: P2 = [to[0] + Math.sin(a2) * L, to[1] - Math.cos(a2) * L]; p.stroke([to, e], w * 0.55 + 10, INK); p.stroke([to, e], w * 0.55, GAS); }
    p.dot(to[0], to[1], w * 0.75, GAS); p.ell(to[0], to[1], w * 0.75, w * 0.75, null, 5);
    return;
  }
  local(p, to[0], to[1], an, () => drawHand(p, fist === "rub" ? "fist" : fist, GAS, false), w / 150);
  void ph;
};
export const drawGas = (p: Pen, s: GasS, r: number) => {
  const olS = p.ol; p.ol = 5;
  const ph = s.ph, m = s.mode, w = r * 0.28;
  const sq = m === "squish" ? 1 : 0;
  // little legs (tiptoe) / wisps trailing below
  if (m === "tiptoe" || m === "rise") for (const sd of [-1, 1]) { const lift = m === "tiptoe" ? (sd * (ph ? 1 : -1) > 0 ? 0.25 * r : 0) : 0; const knee: P2 = [sd * 0.35 * r, 0.95 * r - lift], foot: P2 = [sd * 0.42 * r + (m === "tiptoe" ? 0.15 * r : 0), 1.3 * r - lift]; p.stroke([[sd * 0.3 * r, 0.6 * r], knee, foot], w * 0.6 + 10, INK); p.stroke([[sd * 0.3 * r, 0.6 * r], knee, foot], w * 0.6, GAS); p.ell(foot[0] + 0.08 * r, foot[1], 0.16 * r, 0.08 * r, GAS, 5); }
  if (m === "blow" || m === "washed" || m === "poke") for (let i = 0; i < 3; i++) { const pts: P2[] = []; for (let k = 0; k <= 10; k++) pts.push([(-0.4 + i * 0.4) * r + 0.08 * r * Math.sin(k + i + ph), 0.7 * r + k * 0.06 * r]); p.stroke(pts, 0.14 * r, rgba(GAS, 0.8)); }
  // arms behind the body for some poses
  const arms = () => {
    if (m === "rise") { stubArm(p, [-0.6 * r, 0.2 * r], [-0.08 * r + (ph ? 0.06 * r : 0), 0.42 * r], w, "rub"); stubArm(p, [0.6 * r, 0.2 * r], [0.12 * r - (ph ? 0.06 * r : 0), 0.4 * r], w, "rub"); }
    else if (m === "tiptoe") { stubArm(p, [0.55 * r, 0.1 * r], [0.25 * r, 0.12 * r], w, "point"); stubArm(p, [-0.7 * r, 0.1 * r], [-1.15 * r, -0.2 * r + (ph ? 0.05 * r : 0)], w, "open"); }
    else if (m === "poke" && s.tgt) { stubArm(p, [-0.5 * r, -0.05 * r], s.tgt[0], w, "v"); stubArm(p, [0.5 * r, -0.05 * r], s.tgt[1], w, "v"); }
    else if (m === "squish") { stubArm(p, [-0.8 * r, 0.1 * r], [-1.25 * r, -0.4 * r], w * 1.2, "splay"); stubArm(p, [0.8 * r, 0.1 * r], [1.25 * r, -0.4 * r], w * 1.2, "splay"); }
    else if (m === "blow") { stubArm(p, [-0.75 * r, 0.2 * r], [-1.1 * r, 0.55 * r], w, "open"); stubArm(p, [0.75 * r, 0.2 * r], [1.1 * r, 0.55 * r], w, "open"); }
    else if (m === "washed") { stubArm(p, [0.7 * r, 0], [1.2 * r, -0.55 * r + (ph ? -0.08 * r : 0.05 * r)], w, "fist"); stubArm(p, [-0.7 * r, 0.1 * r], [-1.15 * r, 0.3 * r], w, "splay"); }
  };
  const body = puffPts(0, 0, r * (1 + 0.25 * sq), r * (0.82 - 0.12 * sq), 9, 17 + ph, 1.14);
  if (m !== "squish") arms();
  p.poly(body, GAS, 0);
  p.clip(body, () => { p.ell(0.3 * r, 0.45 * r, 1.0 * r, 0.55 * r, rgba(GAS_DK, 0.45), 0); p.ell(-0.35 * r, -0.4 * r, 0.45 * r, 0.25 * r, rgba(GAS_HI, 0.8), 0); for (let i = 0; i < 5; i++) p.dot((-0.6 + 0.3 * i) * r, (0.2 + 0.25 * rnd(3, i)) * r, 0.05 * r, rgba(GAS_DK, 0.6)); });
  p.poly(body, null, 6);
  if (m === "squish") { arms(); p.clip(body, () => { const g = p.g; g.save(); g.globalAlpha = 0.35; p.ell(0, 0.1 * r, 0.85 * r, 0.55 * r, WHITE, 0); g.restore(); }); }
  // the burglar's eye mask + the face
  const a = r * 0.62;
  local(p, 0, -0.08 * r, 0, () => {
    const fe: FaceS = m === "rise" ? { e: "sneaky", look: [0.4, -0.2] } : m === "tiptoe" ? { e: "sly", look: [-0.5, -0.4] } : m === "poke" ? { e: "laugh", shake: ph } : m === "squish" ? { e: "smushed", shake: ph } : m === "blow" ? { e: "puff", shake: ph } : { e: "furious", shake: ph };
    const mask: P2[] = [...thru([-1.0 * a, -0.15 * a], [0, -0.4 * a], [1.0 * a, -0.15 * a], 10), ...thru([1.0 * a, -0.15 * a], [0.95 * a, 0.2 * a], [0.55 * a, 0.18 * a], 6).slice(1), ...thru([0.55 * a, 0.18 * a], [0, 0.02 * a], [-0.55 * a, 0.18 * a], 8).slice(1), ...thru([-0.55 * a, 0.18 * a], [-0.95 * a, 0.2 * a], [-1.0 * a, -0.15 * a], 6).slice(1)];
    p.poly(mask, "#1a1a2a", 4);
    for (const sd of [-1, 1]) p.stroke(thru([sd * 1.0 * a, -0.1 * a], [sd * 1.2 * a, -0.05 * a + (ph ? 6 : -6)], [sd * 1.35 * a, 0.15 * a], 5), 9, "#1a1a2a");
    face(p, fe, a, GAS, s.lid ?? 0, { noNose: true, mouthDy: 6 });
    if (m === "squish") { p.ell(0, 0.24 * a, 0.3 * a, 0.15 * a, rgba(WHITE, 0.5), 0); }
  });
  if (m === "washed") for (let i = 0; i < 6; i++) { const an = rad(200 + i * 28), x = Math.cos(an) * 1.1 * r, y = Math.sin(an) * 0.95 * r; p.poly([[x, y - 0.1 * r], [x + 0.05 * r, y], [x, y + 0.05 * r], [x - 0.05 * r, y]], "#bfeaff", 3); }
  p.ol = olS;
};

// ---------------- the RABBIT ----------------
const FUR = "#e9e6ee", FUR_DK = "#b4aec4", FUR_IN = "#ffc8dc";
export type RabbitMode = "hop" | "sniff" | "dig" | "chomp" | "cry";
export type RabbitS = { mode: RabbitMode; ph: number; light: number; lid: number };
export const RAB_HEAD: Record<RabbitMode, P2> = { hop: [70, -300], sniff: [30, -390], dig: [90, -250], chomp: [95, -470], cry: [20, -420] };
export const drawRabbit = (p: Pen, s: RabbitS) => {
  const olS = p.ol; p.ol = 5;
  const m = s.mode, ph = s.ph, H = RAB_HEAD[m];
  const fluff = (cx: number, cy: number, rx: number, ry: number, seed: number) => { const pts = puffPts(cx, cy, rx, ry, 14, seed, 1.06); p.shadedFill(pts, FUR, FUR_DK, s.light, Math.max(rx, ry), 0.45); p.poly(pts, null, 5); return pts; };
  // the body + legs
  const leg = (from: P2, to: P2, foot: P2) => { p.stroke([from, to, foot], 54, INK); p.stroke([from, to, foot], 44, FUR); p.ell(foot[0] + 26, foot[1] - 8, 50, 22, FUR, 5); };
  if (m === "cry" || m === "chomp") { // up on its hind legs: running off right, arms flailing (cry) / stretched up, paws grabbing the onion (chomp)
    if (m === "cry") { leg([-20, -150], [-60 + (ph ? 40 : -30), -80], [-70 + (ph ? 80 : -40), -14]); leg([20, -150], [30 + (ph ? -40 : 50), -80], [40 + (ph ? -60 : 90), -14]); }
    else { leg([-30, -150], [-50, -80], [-40, -14]); leg([10, -150], [20, -80], [30, -14]); }
    fluff(-60, -150, 34, 34, 3);
    fluff(m === "chomp" ? 15 : 0, -260, 100, 135, 8);
    for (const sd of [-1, 1]) { const sh: P2 = [sd * 60 + (m === "chomp" ? 20 : 0), -320], hand: P2 = m === "chomp" ? [150 + sd * 25, -400 + sd * 30] : [sd * 150 + (ph ? 10 : -10) * sd, -440 + (ph ? 20 : -10)]; p.stroke([sh, hand], 40, INK); p.stroke([sh, hand], 30, FUR); p.ell(hand[0], hand[1], 22, 22, FUR, 4.5); }
  } else {
    const crouch = m === "hop" ? 0 : 1, stretch = m === "hop" ? (ph ? 1 : 0) : 0;
    fluff(-130 - 30 * stretch, -150 - 20 * stretch, 36, 36, 3); // the cotton tail
    const bp = fluff(-40, -150 - 30 * stretch, 140 + 30 * stretch, 110 - 10 * stretch, 9);
    p.clip(bp, () => p.ell(10, -110, 90, 60, rgba(WHITE, 0.6), 0));
    p.ell(-90 - 40 * stretch, -40 - 30 * stretch, 80, 40, FUR, 5); // the big hind foot
    if (m === "sniff") { leg([50, -180], [70, -230], [80, -250]); }
    else if (m === "dig") { const k = ph ? 1 : -1; leg([60, -150], [110 + 20 * k, -100], [140 + 30 * k, -40]); leg([30, -150], [80 - 20 * k, -90], [110 - 30 * k, -30]); for (let i = 0; i < 6; i++) p.dot(-20 - i * 40, -60 - (i * 37 % 90) - (ph ? 20 : 0), 9 + (i % 3) * 3, "#6a4a2a"); }
    else { leg([60, -130], [120 + 40 * stretch, -60], [160 + 60 * stretch, -20]); }
    void crouch;
  }
  // the head + ears
  local(p, H[0], H[1], m === "chomp" ? 0.25 : m === "dig" ? 0.3 : m === "cry" ? (ph ? -0.08 : 0.08) : m === "sniff" ? -0.08 : 0.05, () => {
    for (const [dx, tilt, k] of [[-28, -0.18, 0], [22, 0.12, 1]] as const) {
      const droop = m === "cry" ? (k ? 0.9 : -0.9) + (ph ? 0.1 : -0.1) : m === "sniff" ? (ph ? 0.08 : -0.04) : 0;
      local(p, dx, -70, tilt + droop, () => { const ear = ellPts(0, -120, 42, 130, 30); p.shadedFill(ear, FUR, FUR_DK, s.light, 130, 0.4); p.ell(0, -112, 22, 100, FUR_IN, 0); p.poly(ear, null, 5); });
    }
    const hp = puffPts(0, 0, 105, 92, 12, 21, 1.05);
    p.shadedFill(hp, FUR, FUR_DK, s.light, 105, 0.4); p.poly(hp, null, 5.5);
    // cheeks + muzzle + nose + buck teeth
    for (const sd of [-1, 1]) p.ell(sd * 52 + 22, 30, 40, 30, rgba(FUR_IN, 0.6), 0);
    const fe: FaceS = m === "cry" ? { e: "sobbing", shake: ph } : m === "chomp" ? { e: "squash", shake: ph } : m === "dig" ? { e: "intent", look: [1, 0.6] } : m === "sniff" ? { e: "curious", look: [1, 0.3] } : { e: "happy" };
    local(p, 22, 0, 0, () => face(p, fe, 70, FUR, m === "hop" || m === "sniff" ? s.lid : 0, { noNose: true, skipMouth: m === "chomp", mouthDy: 4 }));
    p.ell(30 + (m === "sniff" && ph ? 4 : 0), 14, 14, 10, "#ff8aa8", 3.5);
    for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) p.stroke([[30 + sd * 30, 18 + k * 8], [30 + sd * (90 + (m === "sniff" && ph ? 8 : 0)), 8 + k * 12]], 2.5, rgba(INK, 0.7));
    if (m === "chomp") { // the CHOMP: a huge open mouth, two buck teeth snapping
      const mo: P2[] = ellPts(40, 50, 46, ph ? 36 : 22, 30); p.poly(mo, "#5a1424", 4); p.poly(rrect(22, 34, 38, 66, 4), WHITE, 3); p.poly(rrect(40, 34, 56, 66, 4), WHITE, 3);
    } else if (m !== "cry") { p.poly(rrect(20, 30, 32, 48, 3), WHITE, 3); p.poly(rrect(33, 30, 45, 48, 3), WHITE, 3); }
    if (m === "cry") glow(p, 22, 0, 120, "#8ad8ff", 0.25);
  });
  p.ol = olS;
};
void rad; void glow;
