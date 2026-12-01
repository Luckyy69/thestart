// OWNER: agent c (cast). BEAN for "Jelly Ghosts": SITTING ON THE GROUND on the picnic blanket (legs stretched out toward the
// camera, knees a little up, his sneaker SOLES toward us), a sandwich in his screen-left hand. Same channel BEAN as yawn /
// headrush (cast_bean.ts: the striped tee, the joggers, the green headset round his neck) with a NEW FACE: big round eyes with
// BEAN's own hazel iris (fx_eye drawIrisFace: the SAME picture as the portal EYEPORT card, sets' iris wall and the IrisWipe),
// so his gaze reads at phone size and the 3 portals into his eye dissolve cleanly.
// FOUR cards (cast.ts places them; all drawn in "bean units": seat line y 975 (== story BEAN_L), centre x 300, 1 unit = BU m):
//   BODY  (z 0)      torso, headset, the screen-left arm (+ the sandwich), the screen-right arm when it is away from the face
//   LEGS  (z +0.30)  knees, shins, socks, the two sneaker soles (its bottom edge = the ground: never through the blanket)
//   HEAD  (z +0.05)  head, ears, face, hair, brows (+ BEAN's MEME head at the peak: cast_meme.ts, its own bigger card)
//   FRONT (z +0.09)  the screen-right arm when it crosses / touches the face (the swats, the bonk, the eyelid peer, the tap)
// THE PORTAL EYE: the screen-right eye's iris centre sits EXACTLY on story EYEP_L (head-local (EX, EY) below), radius RI ==
// EYEP_D / 2; nothing tilts or shifts the head while a portal is near (cast.ts keeps tilt 0 + look 0 there).
import { Pen, INK, blobPts, headBlob, thickAngle, mul } from "../bridge/toon";
import { SU } from "../bridge/cast";
import { P2, WHITE, MOUTH, TONGUE, rgba, rrect, limb, local, thru, glow, tapered, ellPts, SH_SKIN, HAND_WRIST, drawHand, HandK, starPts } from "./cast_kit";
import { SKIN_B, JOG, JOG_DK, SHOE, B_A, SIT_HEAD, torso, headset, sleeve, hairCap, ear } from "./cast_bean";
import { sandwich } from "./fx_cards";
import { drawIrisFace } from "./fx_eye";
import { EYEP_L, EYEP_D, HEAD_L, BEAN_L } from "./story";

export const BEAN_SC = 0.95;
/** metres per bean unit */
export const BU = SU * BEAN_SC;
/** head-local position of the screen-right (PORTAL) eye: story EYEP_L relative to HEAD_L, in bean units (y down) */
export const EX = (EYEP_L[0] - HEAD_L[0]) / BU, EY = -(EYEP_L[1] - HEAD_L[1]) / BU;
/** the iris radius (bean units) == EYEP_D / 2; the eye white */
export const RI = EYEP_D / 2 / BU, EWX = 29.5, EWY = 32.5;
/** BEAN's head centre (bean units) == story HEAD_L (the seat line 975 == BEAN_L) */
export const HEAD_P: P2 = [300 + (HEAD_L[0] - BEAN_L[0]) / BU, 975 - (HEAD_L[1] - BEAN_L[1]) / BU];
void SIT_HEAD;

export type BEye = "open" | "wide" | "half" | "squint" | "shut" | "happy" | "spiral" | "peer" | "angry" | "sly" | "blink";
export type BMouth = "smile" | "ooh" | "o" | "flat" | "talk" | "gasp" | "pucker" | "pout" | "grit" | "grin" | "smirk" | "wobble";
/** brows: [screen-left [inner, outer], screen-right [inner, outer]] offsets in u (+ = down) */
export type BFace = { eyes: [BEye, BEye]; look: [P2, P2]; brows: [P2, P2]; mouth: BMouth; blush?: number };
export type BExpr = "curious" | "talk" | "glare" | "wince" | "peer" | "wide" | "intent" | "sneaky" | "scowl" | "dizzy" | "gasp" | "brow" | "stare" | "stunned" | "awe" | "smile" | "shy" | "grin" | "happyTalk";
const EX_T: Record<BExpr, { eyes: [BEye, BEye]; brows: [P2, P2]; mouth: BMouth; blush?: number }> = {
  curious: { eyes: ["open", "open"], brows: [[-7, -4], [-7, -4]], mouth: "ooh" },
  talk: { eyes: ["open", "open"], brows: [[-4, -3], [-4, -3]], mouth: "talk", blush: 0.3 },
  happyTalk: { eyes: ["open", "open"], brows: [[-8, -6], [-8, -6]], mouth: "talk", blush: 0.4 },
  glare: { eyes: ["angry", "angry"], brows: [[9, 0], [9, 0]], mouth: "grit" },
  wince: { eyes: ["shut", "shut"], brows: [[9, -4], [9, -4]], mouth: "wobble", blush: 0.3 },
  peer: { eyes: ["squint", "peer"], brows: [[6, 3], [-12, -16]], mouth: "o" },
  wide: { eyes: ["wide", "wide"], brows: [[-14, -12], [-14, -12]], mouth: "o" },
  intent: { eyes: ["open", "open"], brows: [[3, 0], [3, 0]], mouth: "flat" },
  sneaky: { eyes: ["sly", "sly"], brows: [[-9, -12], [-9, -12]], mouth: "pucker" },
  scowl: { eyes: ["angry", "angry"], brows: [[12, 2], [12, 2]], mouth: "pout", blush: 0.25 },
  dizzy: { eyes: ["spiral", "spiral"], brows: [[-6, 5], [-6, 5]], mouth: "wobble" },
  gasp: { eyes: ["wide", "wide"], brows: [[-16, -13], [-16, -13]], mouth: "gasp" },
  brow: { eyes: ["sly", "open"], brows: [[6, 4], [-14, -20]], mouth: "smirk" },
  stare: { eyes: ["wide", "wide"], brows: [[-12, -10], [-12, -10]], mouth: "o" },
  stunned: { eyes: ["wide", "wide"], brows: [[-16, -14], [-16, -14]], mouth: "flat" },
  awe: { eyes: ["wide", "wide"], brows: [[-12, -9], [-12, -9]], mouth: "ooh", blush: 0.45 },
  smile: { eyes: ["open", "open"], brows: [[-7, -6], [-7, -6]], mouth: "smile", blush: 0.45 },
  shy: { eyes: ["open", "open"], brows: [[-9, -4], [-9, -4]], mouth: "smile", blush: 0.85 },
  grin: { eyes: ["happy", "happy"], brows: [[-10, -10], [-10, -10]], mouth: "grin", blush: 0.7 },
};
/** an expression -> a face (look: one gaze for both eyes, or cross = the screen-left eye crosses in) */
export const bface = (e: BExpr, look: P2 = [0, 0], cross = false): BFace => {
  const d = EX_T[e];
  return { eyes: d.eyes, brows: d.brows, mouth: d.mouth, blush: d.blush, look: [cross ? [0.9, 0.25] : look, look] };
};

// ---------------- the EYE ----------------
const LID = mul(SKIN_B, [0.93, 0.84, 0.86]);
/** one eye, head-local centre (x, y); side -1 screen-left / +1 screen-right; look -1..1; ph = two-drawing phase */
const beanEye = (p: Pen, kind: BEye, x: number, y: number, side: number, look: P2, ph: number) => {
  const g = p.g, u = B_A / 50;
  const white = (rx: number, ry: number, dy = 0) => ellPts(x, y + dy, rx, ry, 44);
  const iris = (wp: P2[], lx = look[0], ly = look[1]) => p.clip(wp, () => {
    drawIrisFace(g, x + lx * 12, y + ly * 11, RI, { shine: true });
  });
  switch (kind) {
    case "shut": { const o = side * 14; p.stroke([[x - o, y - 11], [x + o * 0.6, y], [x - o, y + 11]], 4.6 * u); return; }
    case "happy": p.arc(x, y + 8, 20, 17, 200, 340, 4.6 * u); return;
    case "blink": p.stroke(thru([x - 24, y + 2], [x, y + 7], [x + 24, y + 2], 8), 4 * u); return;
    case "spiral": {
      const wp = white(EWX, EWY);
      p.poly(wp, WHITE, 0);
      const pts: P2[] = [];
      for (let i = 0; i <= 46; i++) { const a = i * 0.42 * side + ph * 1.6, r = 2 + i * 0.58; pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r * 1.05]); }
      p.stroke(pts, 2.6 * u);
      p.poly(wp, null, 2.6 * u);
      return;
    }
    default: break;
  }
  const k = kind === "wide" ? 1.12 : 1, rx = EWX * k, ry = EWY * k;
  const wp = kind === "peer" ? [...ellPts(x, y - 2, rx, ry, 44).filter(([, yy]) => yy <= y), ...ellPts(x, y + 4, rx * 1.02, ry + 10, 44).filter(([, yy]) => yy > y)].sort((a, b) => Math.atan2(a[1] - y, a[0] - x) - Math.atan2(b[1] - y, b[0] - x)) : white(rx, ry);
  p.poly(wp, WHITE, 0);
  if (kind === "peer") p.clip(wp, () => { p.ell(x, y + ry + 8, rx * 0.95, 13, "#ff8a9a", 0); p.ell(x, y + ry + 12, rx * 0.8, 7, "#ff5a78", 0); });   // the pulled-down lower lid's pink rim
  iris(wp);
  // lids
  if (kind === "half" || kind === "sly" || kind === "angry" || kind === "squint") p.clip(wp, () => {
    const top = y - ry - 4, cut = kind === "half" ? y - 4 : kind === "sly" ? y + 2 : kind === "squint" ? y - 6 : y - 12;
    const tl = kind === "angry" ? side * -14 : kind === "sly" ? side * 5 : 0;   // angry: lower on the inner side
    p.poly([[x - rx - 4, top], [x + rx + 4, top], [x + rx + 4, cut - tl], [x - rx - 4, cut + tl]], LID, 0);
    p.stroke([[x - rx - 4, cut + tl], [x + rx + 4, cut - tl]], 4 * u);
    if (kind === "squint") { p.poly([[x - rx - 4, y + ry + 4], [x + rx + 4, y + ry + 4], [x + rx + 4, y + 14], [x - rx - 4, y + 14]], LID, 0); p.stroke([[x - rx, y + 14], [x + rx, y + 14]], 3 * u); }
  });
  p.poly(wp, null, 2.4 * u);
  // a bold upper lash line (reads at phone size)
  if (kind !== "angry" && kind !== "half" && kind !== "sly" && kind !== "squint") p.stroke(ellPts(x, y, rx, ry, 44).filter(([xx, yy]) => yy < y - ry * 0.35 && Math.abs(xx - x) < rx * 0.95).sort((a, b) => a[0] - b[0]), 3.6 * u);
  if (kind === "peer") for (let i = 0; i < 3; i++) p.stroke([[x - 16 + i * 16, y + ry + 18], [x - 18 + i * 18, y + ry + 26]], 2 * u);   // little strain ticks under the pulled lid
};

// ---------------- the MOUTH (head-local, centre x 0, y my) ----------------
const beanMouth = (p: Pen, kind: BMouth, my: number, ph: number) => {
  const u = B_A / 50;
  switch (kind) {
    case "smile": p.arc(0, my - 9, 22, 12, 18, 162, 4.2 * u); break;
    case "ooh": p.ell(0, my + 2, 10, 13, MOUTH, 3 * u); p.ell(0, my + 8, 6, 3.5, TONGUE, 0); break;
    case "o": p.ell(0, my, 7, 8.5, MOUTH, 2.8 * u); break;
    case "flat": p.stroke([[-18, my + 2], [18, my + 2]], 3.8 * u); break;
    case "talk": { const o = ph ? 1 : 0.5; p.ell(0, my - 5, 21, 17 * o, MOUTH, 0, 0, 180); if (o > 0.6) p.ell(2, my + 6, 10, 5, TONGUE, 0); p.ell(0, my - 5, 21, 17 * o, null, 3 * u, 0, 180); p.stroke([[-21, my - 5], [21, my - 5]], 3 * u); break; }
    case "gasp": {
      const box = ellPts(0, my + 16, 21, 34, 36);
      p.poly(box, MOUTH, 0);
      p.clip(box, () => { p.poly(rrect(-24, my - 22, 24, my - 10, 4), WHITE, 0); p.ell(0, my + 44, 16, 11, TONGUE, 0); });
      p.poly(box, null, 3.2 * u);
      break;
    }
    case "pucker": p.ell(8, my + 2, 9, 9, "#ff7a8a", 2.6 * u); p.dot(8, my + 2, 3.5, MOUTH); break;
    case "pout": p.arc(0, my + 8, 16, 9, 200, 340, 4 * u); p.stroke([[-6, my + 12], [6, my + 12]], 2.2 * u, rgba(INK, 0.6)); break;
    case "grit": { const r = rrect(-28, my - 9, 28, my + 11, 7); p.poly(r, WHITE, 3 * u); p.stroke([[-26, my + 1], [26, my + 1]], 1.4 * u); for (let i = -2; i <= 2; i++) p.stroke([[i * 11, my - 8], [i * 11, my + 10]], 1.2 * u); break; }
    case "grin": {
      p.ell(0, my - 8, 30, 24, MOUTH, 0, 0, 180);
      p.clip(ellPts(0, my - 8, 30, 24, 40).filter(([, y]) => y >= my - 8.01), () => { p.poly(rrect(-32, my - 10, 32, my - 1, 3), WHITE, 0); p.ell(4, my + 12, 14, 8, TONGUE, 0); });
      p.ell(0, my - 8, 30, 24, null, 3.2 * u, 0, 180); p.stroke([[-30, my - 8], [30, my - 8]], 3.2 * u);
      break;
    }
    case "smirk": p.stroke(thru([-16, my + 2], [4, my + 4], [22, my - 8], 10), 4 * u); break;
    case "wobble": { const s: P2[] = []; for (let i = 0; i <= 12; i++) s.push([-22 + i * 3.7, my + 3.5 * Math.sin(i * 1.5 + ph * 0.9)]); p.stroke(s, 3.4 * u); break; }
  }
};

/** the whole face (head-local): eyes, nose, mouth, blush (brows are drawn after the hair: beanBrows) */
export const beanFace = (p: Pen, f: BFace, lid: number, ph: number) => {
  const a = B_A;
  if (f.blush) for (const s of [-1, 1]) glow(p, s * 0.62 * a, 0.36 * a, 0.27 * a, "#ff5a7a", 0.55 * f.blush);
  for (const s of [-1, 1]) {
    let k = f.eyes[s < 0 ? 0 : 1];
    if (lid >= 1 && (k === "open" || k === "wide" || k === "half" || k === "sly" || k === "angry")) k = "blink";
    else if (lid > 0 && (k === "open" || k === "wide")) k = "half";
    beanEye(p, k, s * EX, EY, s, f.look[s < 0 ? 0 : 1], ph);
  }
  const ny = 0.32 * a;
  p.ell(0, ny, 15, 12, "#ff5a4a", 2.2 * a / 50); p.dot(-4.5, ny - 4, 3.4, "rgba(255,255,255,0.85)");
  beanMouth(p, f.mouth, 0.6 * a, ph);
};
export const beanBrows = (p: Pen, f: BFace, ph: number) => {
  const u = B_A / 50;
  for (const s of [-1, 1]) {
    const x = s * EX, wide = f.eyes[s < 0 ? 0 : 1] === "wide", by = EY - EWY * (wide ? 1.12 : 1) - 11, [bi, bo] = f.brows[s < 0 ? 0 : 1];
    const b0: P2 = [x - s * 17, by + bi * u + (ph && f.eyes[0] === "spiral" ? 2 : 0)], b1: P2 = [x + s * 24, by + bo * u];
    tapered(p, b0, b1, 5 * u, 2.8 * u);
  }
};

// ---------------- the HEAD card ----------------
/** an arm pose: wrist (bean units), hand kind, hand angle (0 = fingers up, + clockwise) */
export type ArmP = { w: P2; hand: HandK; ang: number };
export type SitS = {
  face: BFace; lid: number; ph: number; light: number;
  /** the screen-left arm (+ sand: the sandwich in that hand) */
  L: ArmP & { sand: boolean };
  /** the screen-right arm; front: drawn on the FRONT card (crossing / touching the face) */
  R: ArmP & { front: boolean };
  /** head tilt (radians, about the head centre; 0 whenever a portal is near) */
  tilt?: number;
  /** 0..1 the meme legs kick (soles up) */
  kick?: number;
};
/** BEAN's head (head card): ears, skull, face, hair, brows */
export const drawSitHead = (p: Pen, s: SitS) => {
  const olS = p.ol; p.ol = 5;
  const a = B_A, lt = s.light;
  local(p, HEAD_P[0], HEAD_P[1], s.tilt ?? 0, () => {
    for (const sd of [-1, 1]) ear(p, sd, a, SKIN_B);
    const hp = blobPts(0, 0, headBlob(23, a, 0));
    p.shadedFill(hp, SKIN_B, mul(SKIN_B, SH_SKIN), lt, a, 0.4);
    p.inkRing(hp, 5.5, thickAngle(lt), 0.4);
    beanFace(p, s.face, s.lid, s.ph);
    local(p, 0, -0.2 * a, 0, () => hairCap(p, a, lt), 1.05, 1.0);
    beanBrows(p, s.face, s.ph);
  });
  p.ol = olS;
};

// ---------------- arms ----------------
const L1 = 118, L2 = 112;
export const SH_L: P2 = [214, 714], SH_R: P2 = [386, 714];
/** the elbow poles: each arm's elbow bends toward its pole (out + down: continuous, no flips) */
export const POLE_L: P2 = [40, 880], POLE_R: P2 = [560, 880];
/** a two-bone arm from shoulder S to wrist W: of the two elbow solutions, the one nearer the pole */
export const elbowOf = (S: P2, Wr: P2, pole: P2): P2 => {
  const dx = Wr[0] - S[0], dy = Wr[1] - S[1], dd = Math.hypot(dx, dy) || 1e-6, d = Math.max(1, Math.min(L1 + L2 - 2, dd)), a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const ux = dx / dd, uy = dy / dd, A: P2 = [S[0] + ux * a - uy * h, S[1] + uy * a + ux * h], B: P2 = [S[0] + ux * a + uy * h, S[1] + uy * a - ux * h];
  return Math.hypot(A[0] - pole[0], A[1] - pole[1]) < Math.hypot(B[0] - pole[0], B[1] - pole[1]) ? A : B;
};
/** draw an arm to the wrist with a hand (ang: the fingers' direction, 0 = up, + clockwise) */
export const armTo = (p: Pen, S: P2, Wr: P2, hand: HandK, mirror: boolean, pole: P2, ang: number, hk = 0.42) => {
  const E = elbowOf(S, Wr, pole);
  limb(p, [S, E, Wr], SKIN_B, 38, 5); sleeve(p, S, E);
  local(p, Wr[0], Wr[1], ang, () => local(p, 0, -HAND_WRIST * 0.8, 0, () => drawHand(p, hand, SKIN_B, mirror)), hk);
};
/** the fingertip of a "point" hand at wrist W, angle ang (for fx: the finger-trace trail) */
export const pointTip = (Wr: P2, ang: number, mirror: boolean): P2 => {
  const lx = (mirror ? 46 : -46) * 0.42, ly = -(HAND_WRIST * 0.8 + 36 + 150) * 0.42;
  return [Wr[0] + lx * Math.cos(ang) - ly * Math.sin(ang), Wr[1] + lx * Math.sin(ang) + ly * Math.cos(ang)];
};
/** the FRONT card's area (bean units): x 90..510, y 150..860 (cast.ts: scale 0.7, bottom edge 870) */
export const FRONT_BOX = { x0: 90, x1: 510, y0: 150, y1: 860 };
/** is the screen-right arm inside the FRONT card's area */
export const frontFits = (Wr: P2) => {
  const E = elbowOf(SH_R, Wr, POLE_R), B = FRONT_BOX, ok = (q: P2, m: number) => q[0] > B.x0 + m && q[0] < B.x1 - m && q[1] > B.y0 + m && q[1] < B.y1 - m;
  return ok(Wr, 60) && ok(E, 26);
};
const rightArm = (p: Pen, s: SitS) => armTo(p, SH_R, s.R.w, s.R.hand, true, POLE_R, s.R.ang);
/** the sandwich held in a hand at wrist W, angle ang (centre, rotation) */
export const sandAt = (Wr: P2, ang: number): [P2, number] => [[Wr[0] + 24 * Math.cos(ang) + 74 * Math.sin(ang), Wr[1] + 24 * Math.sin(ang) - 74 * Math.cos(ang)], ang - 0.67];
const leftArm = (p: Pen, s: SitS) => {
  armTo(p, SH_L, s.L.w, s.L.hand, false, POLE_L, s.L.ang);
  if (s.L.sand) {
    const [c, r] = sandAt(s.L.w, s.L.ang);
    sandwich(p, c[0], c[1] + 12, 118, r);
    local(p, c[0] - 44, c[1] + 16, 0.5, () => p.poly(rrect(-12, -22, 12, 18, 11), SKIN_B, 4.5));   // the thumb over the bread
  }
};

// ---------------- the BODY card ----------------
export const drawSitBody = (p: Pen, s: SitS) => {
  const olS = p.ol; p.ol = 5;
  const H = HEAD_P, lt = s.light;
  // the seat: joggers bum + hips on the blanket (the thighs come toward us on the LEGS card)
  p.ell(300, 936, 124, 44, JOG, 5);
  p.poly(rrect(196, 896, 404, 920, 9), mul(JOG, [0.85, 0.85, 0.9]), 4);
  if (s.L.w[1] > 840) leftArm(p, s);   // a propped arm sits behind the torso
  if (!s.R.front && s.R.w[1] > 840) rightArm(p, s);
  // neck + torso + the headset
  p.poly(rrect(H[0] - 0.24 * B_A, H[1] + 0.5 * B_A, H[0] + 0.24 * B_A, 700, 14), SKIN_B, 4.5);
  torso(p, [304, 790], 106, 116, lt, s.kick ? (s.ph ? 0.03 : -0.03) : -0.03);
  headset(p, [H[0], H[1]], B_A);
  if (s.L.w[1] <= 840) leftArm(p, s);
  if (!s.R.front && s.R.w[1] <= 840) rightArm(p, s);
  p.ol = olS;
};
/** the FRONT card: the screen-right arm over his face */
export const drawSitFront = (p: Pen, s: SitS) => { const olS = p.ol; p.ol = 5; rightArm(p, s); p.ol = olS; };

// ---------------- the LEGS card (its own design space: x 300 centre, y 975 = the ground under his heels) ----------------
const SOLE = "#f4f1ea", TREAD = "#c9c2b6";
/** a sneaker seen from the SOLE (toes up, the sole facing the camera), centre c, rot */
const sole = (p: Pen, c: P2, sd: number, rot: number) => local(p, c[0], c[1], rot, () => {
  // the blue upper peeking round the sole, then the sole: a fat rounded footprint (toe on top, heel below)
  const fp: P2[] = [...thru([-34, 46], [-44, -6], [-30, -56], 10), ...thru([-30, -56], [0, -76], [32, -54], 10).slice(1), ...thru([32, -54], [44, -4], [32, 46], 10).slice(1), ...thru([32, 46], [0, 62], [-34, 46], 10).slice(1)];
  p.poly(fp.map(([x, y]) => [x * 1.16, y * 1.06 - 4] as P2), SHOE, 5);
  p.poly(fp, SOLE, 5);
  p.clip(fp, () => {
    for (let i = 0; i < 6; i++) p.stroke([[-40, -50 + i * 14], [-20, -56 + i * 14], [0, -50 + i * 14], [20, -56 + i * 14], [40, -50 + i * 14]], 4, TREAD);
    p.poly(rrect(-26, 22, 26, 54, 12), TREAD, 0);
    p.ell(0, 38, 12, 8, SOLE, 0);
  });
  p.poly(fp, null, 5);
  p.ell(-14 * sd, -40, 6, 6, "rgba(255,255,255,0.8)", 0);
});
export const drawSitLegs = (p: Pen, s: SitS) => {
  const olS = p.ol; p.ol = 5;
  const kick = s.kick ?? 0, j = s.ph ? 1 : -1;
  for (const sd of [-1, 1]) {
    const up = kick * (60 + 14 * j * sd), kx = 300 + sd * 74, ky = 842 - up * 0.5, ax = 300 + sd * 102, ay = 898 - up;
    // the knee + the foreshortened shin toward us
    limb(p, [[kx, ky], [ax, ay]], JOG, 66, 5);
    p.ell(kx, ky, 50, 40, JOG, 5);
    p.stroke(thru([kx - sd * 20, ky - 6], [kx, ky - 16], [kx + sd * 24, ky - 4], 6), 3, rgba(JOG_DK, 0.6));
    // the sock cuff (mismatched: yellow / red stripes)
    p.ell(ax, ay + 4, 34, 15, sd < 0 ? "#ffd23a" : "#ffffff", 4.5);
    if (sd > 0) p.clip(ellPts(ax, ay + 4, 34, 15, 30), () => { p.stroke([[ax - 40, ay], [ax + 40, ay]], 5, "#e8302a"); p.stroke([[ax - 40, ay + 10], [ax + 40, ay + 10]], 5, "#e8302a"); });
    local(p, ax + sd * 6, 928 - up, 0, () => sole(p, [0, 0], sd, sd * 0.2 + kick * sd * 0.25 * j), 0.82);
  }
  p.ol = olS;
};

/** the falling SANDWICH (an fx card, 512 x 512): spinning, its filling flying */
export const drawSandwichFall = (p: Pen, rot: number) => {
  sandwich(p, 256, 270, 300, rot);
  const k = Math.round(rot * 2) % 2;
  p.poly(starPts(110, 140, 22, 4, 0.3), k ? "#fff27a" : WHITE, 4);
};
