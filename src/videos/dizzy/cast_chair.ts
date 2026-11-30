// OWNER: cast. BEAN in the OFFICE CHAIR for "The Room Keeps Spinning" (shots 1, 3, 6). Drawn in cast_bean's seated units
// (seat line y 975, centre x 300, head centre SIT_HEAD, 1 unit = SU * 0.95 m). Two cards (body + sharper head) as before,
// plus ONE composite "fall" card for the topple (shot 6).
//   VIEWS (the chair SPINS: cards keep yaw 0, the drawings turn): 0 front | 1 3/4 to screen-right | 2 profile right | 3 back
//   3/4 | 4 back | 5 back 3/4 | 6 profile left | 7 3/4 left, picked from chairYaw. At speed only the 4 even views are used
//   (>= 3 frames each) with the previous view ghosted at 35 % behind it (a motion-blur smear, never a strobe).
//   POSES: wheee (arms flung up, hair + headset cable streaming) | tada (arms up wide, "ta-da") | calm (hands on the
//   thighs) | grip (white-knuckled on the armrests: THE MEME) | fold (arms folded: "nailed it") | flail (the topple).
//   THE MEME (shot 3, only there): HUGE mismatched eyes (one a spiral), pupils drifting + snapping back (look), wobbly O.
//   EARMUFFS (shot 6): big fluffy pink-and-white muffs on a lilac band, drawn in every view.
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { P2, rgba, thru, limb, local, FaceS, face, puffPts, SH_SKIN, mixP, zig } from "./cast_kit";
import { SKIN_B, HAIR, JOG, JOG_DK, B_A, SIT_HEAD, DANGLE, hairCap, torso, headset, arm, leg, sneaker } from "./cast_bean";
import { HandK } from "./cast_kit";

export type ChPose = "wheee" | "tada" | "calm" | "grip" | "fold" | "flail";
export type ChS = {
  /** 0..7 view */ v: number; /** ghost view (-1 none) */ gv: number; ghost: number;
  pose: ChPose; face: FaceS; lid: number; light: number; ph: number; k: number;
  muffs: boolean; meme: boolean; speed: number; tilt: number; tuck: boolean;
};

/** the chair-yaw -> view picker: slow = 8 views, fast = the 4 even views + the previous view ghosted */
export const viewsOf = (yaw: number, speed: number): { v: number; gv: number; ghost: number } => {
  const u = (((yaw / (2 * Math.PI)) % 1) + 1) % 1;
  if (speed < 0.22) return { v: Math.round(u * 8) % 8, gv: -1, ghost: 0 };
  const v = (Math.round(u * 4) % 4) * 2;
  return { v, gv: (v + 1) % 8, ghost: 0.35 * Math.min(1, speed * 1.4) };
};
const dirOf = (v: number) => (v >= 1 && v <= 3 ? 1 : v >= 5 ? -1 : 0);
const vk = (v: number) => (v === 0 ? "f" : v === 1 || v === 7 ? "q" : v === 2 || v === 6 ? "s" : v === 4 ? "b" : "bq");

// ---------------- earmuffs ----------------
const FUR = "#ffd6ec", FUR_DK = "#f19ac8", BAND = "#8a6ad8";
export const muffs = (p: Pen, a: number, v: number, dy = 0) => {
  const k = vk(v), d = dirOf(v) || 1, spread = k === "f" || k === "b" ? 1 : k === "s" ? 0 : 0.5;
  const puff = (x: number, r: number) => {
    local(p, x, 0.06 * a + dy, 0, () => {
      const pts = puffPts(0, 0, r, r * 1.08, 12, 7 + (x > 0 ? 3 : 0), 1.1);
      p.poly(pts, FUR, 5);
      p.clip(pts, () => { p.ell(r * 0.18, r * 0.3, r * 0.95, r * 0.8, rgba(FUR_DK, 0.55), 0); });
      p.poly(pts, null, 5);
      p.ell(-r * 0.2, -r * 0.3, r * 0.32, r * 0.18, rgba("#ffffff", 0.85), 0, 0, 360, -30);
    });
  };
  // band over the crown, behind the puffs
  const x0 = (k === "s" ? 0 : 1.04 * a * spread), band = k === "s"
    ? thru([0.0, 0.0 + dy], [-d * 0.1 * a, -1.28 * a + dy], [-d * 0.5 * a, -0.7 * a + dy], 12)
    : thru([-x0, 0.0 + dy], [0, -1.42 * a + dy], [x0, 0.0 + dy], 16);
  p.stroke(band, 0.2 * a + 10, INK); p.stroke(band, 0.2 * a, BAND);
  p.stroke(band.map(([x, y]) => [x, y - 0.04 * a] as P2), 0.05 * a, rgba("#ffffff", 0.5));
  if (k === "s") puff(0, 0.4 * a);
  else if (k === "f" || k === "b") { puff(-x0, 0.4 * a); puff(x0, 0.4 * a); }
  else { puff(-d * 0.98 * a * 0.9, 0.36 * a); puff(d * 0.86 * a * 0.5, 0.28 * a); }
};

// ---------------- the head (one view) ----------------
const hairBlob = (p: Pen, a: number, lt: number, cx = 0, big = 1) => {
  const pts = puffPts(cx, -0.04 * a, 1.0 * a * big, 1.04 * a * big, 10, 5, 1.05);
  p.gradFill(pts, HAIR, mul(HAIR, [0.62, 0.6, 0.74]), lt, 0.3); p.poly(pts, null, 5);
  p.poly([[cx - 0.1 * a, -0.98 * a], [cx - 0.26 * a, -1.3 * a], [cx + 0.06 * a, -1.02 * a]], HAIR, 4.5);
  p.poly([[cx + 0.08 * a, -1.0 * a], [cx + 0.22 * a, -1.24 * a], [cx + 0.24 * a, -0.96 * a]], HAIR, 4.5);
  p.arc(cx, 0.0, 0.5 * a, 0.46 * a, 200, 330, 4, rgba(INK, 0.4));
  p.arc(cx, 0.0, 0.3 * a, 0.28 * a, 210, 320, 3.5, rgba(INK, 0.35));
};
const headView = (p: Pen, s: ChS, v: number) => {
  const a = B_A, skin = SKIN_B, lt = s.light, k = vk(v), d = dirOf(v);
  const ear = (x: number, big = 1) => local(p, x, 0.08 * a, 0, () => { p.ell(0, 0, 0.17 * a * big, 0.23 * a * big, skin, 4.5); p.arc(0, 0, 0.08 * a * big, 0.12 * a * big, x > 0 ? 120 : -60, x > 0 ? 240 : 60, 3.5, rgba(INK, 0.55)); });
  // streaming hair wisps behind the head, trailing away from the spin (toward +x)
  if (s.speed > 0.25) for (let i = 0; i < 4; i++) {
    const y = (-0.95 + i * 0.28) * a, L = (0.55 + 0.4 * s.speed + (i % 2) * 0.2) * a, x0 = 0.8 * a - 0.05 * a * i;
    const pts = thru([x0, y], [x0 + L * 0.55, y - 0.1 * a + (s.ph ? 0.06 : -0.06) * a], [x0 + L, y + 0.04 * a], 8);
    p.stroke(pts, 15, INK); p.stroke(pts, 8, i % 2 ? HAIR : mul(HAIR, [1.25, 1.1, 1.05]));
  }
  if (k === "f" || k === "q") {
    ear(-0.98 * a); ear(0.98 * a);
    let hp = blobPts(0, 0, headBlob(23, a, 0));
    if (s.meme) hp = hp.map(([x, y]) => [x * (1 + (s.ph ? 0.012 : -0.012)), y * 1.04] as P2);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4);
    if (s.meme) p.clip(hp, () => { for (const sd of [-1, 1]) { const g = p.g, gr = g.createRadialGradient(sd * 0.62 * a, 0.34 * a, 0, sd * 0.62 * a, 0.34 * a, 0.3 * a); gr.addColorStop(0, "rgba(255,90,122,0.5)"); gr.addColorStop(1, "rgba(255,90,122,0)"); g.fillStyle = gr; g.fillRect(sd * 0.62 * a - 0.3 * a, 0.04 * a, 0.6 * a, 0.6 * a); } });
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    face(p, s.face, a, skin, s.lid, { nose: "#ff5a4a", shift: k === "q" ? d * 0.62 : 0, mouthDy: s.meme ? 4 : 0 });
    if (s.meme) { // the hair is wild: tufts flung out in the spin, two drawings
      hairCap(p, a, lt);
      for (const [x, y, r] of [[-0.9, -0.55, -1.1], [0.95, -0.5, 1.15], [0.0, -1.05, 0.15]] as const)
        local(p, x * a, y * a, r + (s.ph ? 0.12 : -0.12), () => p.poly([[-0.1 * a, 0], [0, -0.55 * a], [0.12 * a, 0]], HAIR, 4.5));
    } else hairCap(p, a, lt);
    if (s.muffs) muffs(p, a, v);
  } else if (k === "s") {
    // PROFILE (facing d): a narrower head, a nose bump, one eye, the ear in the middle, hair swept back
    ear(-d * 0.1 * a, 1.2);
    const hp = blobPts(0, 0, headBlob(23, a, 0)).map(([x, y]) => [x * 0.92, y] as P2);
    p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    p.ell(d * 0.96 * a, 0.17 * a, 0.17 * a, 0.14 * a, "#ff5a4a", 4.5);
    p.ell(d * 0.52 * a, -0.06 * a, 0.17 * a, 0.2 * a, "#ffffff", 3.5); p.dot(d * 0.6 * a, -0.04 * a, 0.075 * a, INK);
    p.stroke([[d * 0.34 * a, -0.34 * a], [d * 0.72 * a, -0.4 * a]], 7, INK);
    const open = s.face.e === "wheee" || s.face.e === "laugh";
    if (open) { p.arc(d * 0.7 * a, 0.46 * a, 0.2 * a, 0.17 * a, 20, 160, 5); } else p.stroke(thru([d * 0.5 * a, 0.52 * a], [d * 0.7 * a, 0.5 * a], [d * 0.84 * a, 0.44 * a], 6), 5);
    hairBlob(p, a, lt, -d * 0.24 * a, 0.86);
    if (s.muffs) muffs(p, a, v);
  } else if (k === "bq") {
    ear(d * -0.9 * a, 1.05);
    const hp = blobPts(0, 0, headBlob(23, a, 0)); p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    p.ell(-d * 0.7 * a, 0.28 * a, 0.14 * a, 0.1 * a, "#ff5a7a", 0); // a cheek peeking round
    hairBlob(p, a, lt, d * 0.12 * a, 1.0);
    if (s.muffs) muffs(p, a, v);
  } else {
    ear(-0.98 * a); ear(0.98 * a);
    const hp = blobPts(0, 0, headBlob(23, a, 0)); p.shadedFill(hp, skin, mul(skin, SH_SKIN), lt, a, 0.4); p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    hairBlob(p, a, lt, 0, 1.0);
    if (s.muffs) muffs(p, a, v);
  }
};
/** the head drawing in bean units (centre SIT_HEAD): ghost view first, then the main view */
export const headCore = (p: Pen, s: ChS, H: P2 = SIT_HEAD) => {
  const olS = p.ol; p.ol = 5; const g = p.g;
  const tilt = s.tilt + (s.meme ? (s.ph ? 0.05 : -0.05) : 0);
  local(p, H[0], H[1], tilt, () => {
    if (s.gv >= 0 && s.ghost > 0.02) { g.save(); g.globalAlpha = s.ghost; headView(p, { ...s, speed: 0 }, s.gv); g.restore(); }
    headView(p, s, s.v);
  });
  p.ol = olS;
};
export const drawChairHead = (p: Pen, s: ChS) => headCore(p, s);

// ---------------- the body ----------------
const POSES: Record<ChPose, { L: [P2, P2, P2, HandK, number]; R: [P2, P2, P2, HandK, number] }> = {
  wheee: { L: [[222, 712], [150, 600], [112, 470], "splay", -0.1], R: [[394, 712], [462, 600], [500, 440], "splay", 0.15] },
  tada: { L: [[222, 712], [120, 640], [64, 500], "open", -0.35], R: [[394, 712], [484, 640], [540, 500], "open", 0.35] },
  calm: { L: [[222, 712], [170, 820], [214, 934], "rest", 0.5], R: [[394, 712], [440, 820], [386, 934], "rest", -0.5] },
  grip: { L: [[222, 716], [130, 800], [172, 872], "fist", 0.3], R: [[394, 716], [470, 800], [428, 872], "fist", -0.3] },
  fold: { L: [[222, 712], [250, 790], [390, 770], "fist", 1.6], R: [[394, 712], [360, 804], [214, 790], "fist", -1.6] },
  flail: { L: [[222, 712], [130, 620], [90, 500], "splay", -0.3], R: [[394, 712], [470, 640], [520, 760], "splay", 0.9] },
};
/** the seated body in bean units (seat line 975). The legs dangle; a tucked version (the topple) folds the shins up. */
export const bodyCore = (p: Pen, s: ChS) => {
  const H = SIT_HEAD, lt = s.light, g = p.g, kk = vk(s.v);
  const sx = kk === "f" ? 1 : kk === "b" ? 0.97 : kk === "s" ? 0.62 : 0.82;
  g.save(); g.translate(300, 0); g.scale(sx, 1); g.translate(-300, 0);
  const sw = s.k ? 16 : -16;
  for (const sd of [-1, 1]) {
    const kick = (sd === -1 ? sw : -sw) * (s.speed > 0.2 ? 1.6 : 1), kx = 300 + sd * 82, fx = kx + sd * 6 + kick * 0.9, fy = s.tuck ? 1052 : 1140 + (kick > 0 ? -10 : 0);
    leg(p, s.tuck ? [[kx, 950], [kx + sd * 40, 1000], [fx + sd * 30, fy - 30]] : [[kx, 950], [kx + kick * 0.4, 1040], [fx, fy - 40]], 58);
    sneaker(p, [fx - sd * 6 + (s.tuck ? sd * 30 : 0), fy + 2], sd, sd * 0.1 + kick * 0.004);
  }
  p.ell(306, 934, 112, 44, JOG, 5);
  p.poly([[214, 892], [398, 892], [398, 914], [214, 914]], mul(JOG, [0.85, 0.85, 0.9]), 4);
  for (const sd of [-1, 1]) { p.ell(300 + sd * 84, 948, 46, 40, JOG, 5); p.stroke(thru([300 + sd * 62, 934], [300 + sd * 88, 944], [300 + sd * 106, 960], 6), 3, rgba(JOG_DK, 0.5)); }
  p.poly([[H[0] - 0.24 * B_A, H[1] + 0.5 * B_A], [H[0] + 0.24 * B_A, H[1] + 0.5 * B_A], [H[0] + 0.24 * B_A, 690], [H[0] - 0.24 * B_A, 690]], SKIN_B, 4.5);
  torso(p, [306, 772], 104, 112, lt, s.pose === "grip" ? 0.03 : -0.06);
  headset(p, H, B_A);
  // the headset cable streaming off the neck in the spin
  if (s.speed > 0.25) { const L = 70 + 120 * s.speed, pts = thru([H[0] + 0.7 * B_A, H[1] + 1.15 * B_A], [H[0] + 0.7 * B_A + L * 0.5, H[1] + 1.4 * B_A + (s.ph ? 12 : -12)], [H[0] + 0.7 * B_A + L, H[1] + 1.2 * B_A], 8); p.stroke(pts, 12, INK); p.stroke(pts, 6, "#3a3a46"); }
  const Pz = POSES[s.pose], ph = s.ph ? 8 : -8;
  const L = Pz.L, R = Pz.R;
  if (s.pose === "fold") { // arms folded across the chest: the sleeves, then two stacked forearms, fists tucked in
    for (const [sh, el] of [[L[0], [196, 792]], [R[0], [404, 792]]] as [P2, P2][]) { limb(p, [sh, mixP(sh, el, 0.85)], "#ff6a4a", 58, 5); p.stroke([mixP(sh, el, 0.35), mixP(sh, el, 0.5)], 56, rgba("#fff0d8", 0.9)); }
    limb(p, thru([196, 800], [300, 826], [398, 800], 8), SKIN_B, 40, 5); p.ell(402, 796, 30, 28, SKIN_B, 5); p.stroke([[392, 786], [414, 790]], 3, rgba(INK, 0.5));
    limb(p, thru([404, 780], [300, 760], [204, 784], 8), SKIN_B, 40, 5); p.ell(200, 786, 30, 28, SKIN_B, 5); p.stroke([[190, 778], [212, 782]], 3, rgba(INK, 0.5));
  } else {
    const jit = s.pose === "wheee" || s.pose === "flail" ? ph : 0;
    arm(p, L[0], L[1], [L[2][0], L[2][1] + jit], L[3], false, L[4]);
    arm(p, R[0], R[1], [R[2][0], R[2][1] - jit], R[3], true, R[4]);
  }
  void mixP; void zig;
  g.restore();
};
/** the body card (lowered by DANGLE: the dangling shins fit the card) */
export const drawChairBody = (p: Pen, s: ChS) => {
  const olS = p.ol; p.ol = 5; const g = p.g;
  g.save(); g.translate(0, -DANGLE);
  if (s.gv >= 0 && s.ghost > 0.02) { g.save(); g.globalAlpha = s.ghost; bodyCore(p, { ...s, v: s.gv, speed: 0 }); g.restore(); }
  bodyCore(p, s);
  g.restore(); p.ol = olS;
};
/** the FALL card (shot 6 topple): body + head in ONE card whose pivot (design y 975) is 100 units below the hip, so the roll
 *  tips him over his chair base. */
export const FALL_PIVOT = 100;
export const drawChairFall = (p: Pen, s: ChS) => {
  const olS = p.ol; p.ol = 5; const g = p.g;
  g.save(); g.translate(0, -FALL_PIVOT);
  bodyCore(p, { ...s, tuck: true });
  headCore(p, s);
  g.restore(); p.ol = olS;
};
