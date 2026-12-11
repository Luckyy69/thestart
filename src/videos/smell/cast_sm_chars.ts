// OWNER: agent c (cast). The supporting characters of "Home Smell" (window cards), built on BEAN's skeleton (BEAN units, the SAME 3D-solved
// limbs: cast_tn_kit arm3 / armOnto) with THE SAME finger-level hand (cast_rl_limb rlArm -> cast_tn_hand) in their own skins + sleeves (the
// spare FINAL crew recipe). Every hand sits ON its contact point; open hands, fists or grips only, never a single finger; arms never cross
// the chest; nothing skin-coloured + long at hip level; NO hand at a face or nose; faces never cropped.
//   THE CAT (1, 3, 4, 5; catPos = its body centre on the sofa back): a round grey-blue house cat loafing on the sofa back, white chest +
//     paws tucked, lazy half-lid eyes, a lazy tail swish (catAt.tail, loop-safe); catAt.look: the head turns from a sleepy side glance to a
//     DEADPAN stare at the lens; catAt.peg: a big blue CLOTHES-PEG simply ON its nose (no paw at its face) + a slow blink.
//   THE REPORTER (2; reporterSoles; seated behind the desk): a small news-anchor bean (slick dark side-parted hair with a shine, mustard
//     blazer, white collar, red bow tie, BIG brows). hqAt: excite (springs up, open palms up beside his shoulders) / talk (into the mic) /
//     meh / bored (slumped) / yawn / reach (his LEFT open hand = the one nearest the button, HIGH above it) / SLAM (the flat palm ON
//     muteAt.C, the body jolts) / mask (the sleep mask slides down by itself) / snooze (hands BEHIND his head, elbows out, feet up on the
//     desk, the soles to the lens, a slow breathing bob). The arms always draw between his torso and his head (no layer switches).
//   THE FRIEND (3; friendSoles): curly ginger hair, round glasses, freckles, a green hoodie with drawstrings, navy trousers, white sneakers;
//     a terracotta pot with a big DAISY held in BOTH hands at CHEST height (the flower leans out beside his face, never over it); the step-in
//     walk, a hopeful sniff, THE BLAST on "instantly" (hair + drawstrings streaming back, glasses knocked crooked, squeezed watering eyes, a
//     wavy grimace, knees buckling); the daisy WILTS (the stem flops, the petals drop away, the head greys).
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import { V3, SM_PAL, FPS, catPos, reporterSoles, friendSoles, catAt, hqAt, turnAt, SOFA_BACK_H, cycSin } from "./story";
import { muteAt } from "./body";
import { CamB, cardOf, unitW } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, Expr, mixP, ellPts, alpha } from "./cast_kit";
import { UM, mU, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, L_UP, L_FORE, palmOf } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { fkey, at, sm, arm3, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, BB, bbOf } from "./cast_tn_kit";

const F = (t: number) => Math.round(t * FPS);
const rotAbout = (q: P2, c: P2, a: number): P2 => { const x = q[0] - c[0], y = q[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; };

// ======================================================================================================================
// THE CREW KIT (the spare FINAL machinery)
// ======================================================================================================================
const legsTo = (pelvis: P2, ax: [number, number], bend = 0, lift: [number, number] = [0, 0]): [LegS, LegS] => {
  const mk = (sd: number, x: number, up: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + x * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * (0.15 + bend), 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1, ax[0], lift[0]), mk(1, ax[1], lift[1])];
};
const shoe = (p: Pen, A: P2, sd: number, col: string, dk: string, rot = 0) => local(p, A[0], A[1] + SHOE_DY, rot, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});
const HEAD_A = 0.235 * UM;
const crewHead = (p: Pen, a: number, skin: string, e: Expr, look: P2, lt: number, seed: number, browW = 1.2, noFace = false) => {
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  if (!noFace) face(p, { e, look, k: 1 }, a, skin, 0, { nose: mul(skin, [1.0, 0.78, 0.74]), browW });
};
const torsoBlob = (p: Pen, tc: P2, col: string, dk: string, lt: number, seed: number, detail?: (top: number) => void, w = 1.04) => {
  const tp = blobPts(tc[0], tc[1], { a: TORSO_RX * w, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
  p.shadedFill(tp, col, dk, lt, TORSO_RX, 0.4);
  if (detail) p.clip(tp, () => detail(tc[1] - TORSO_RY));
  p.poly(tp, null, 5);
};
type Look = { skin: string; pants: string; pantsDk: string; shoe: string; shoeDk: string; cloth: string; clothDk: string; cuff: string; sleeveK: number };
type CrewS = {
  pelvis: P2; lean: number; ax: [number, number]; bend: number; lift?: [number, number];
  armR: ArmX; armL: ArmX; e: Expr; look: P2; headTilt: number; headDy: number; ph: number;
};
const headC = (pelvis: P2, lean: number): P2 => { const q = mU(0, 1.32); return rotAbout([q[0] + pelvis[0] - PELVIS0[0], q[1] + pelvis[1] - PELVIS0[1]], pelvis, lean); };
const crewHc = (s: CrewS): P2 => { const h = headC(s.pelvis, s.lean); return [h[0], h[1] + s.headDy]; };
const crewSh = (s: { pelvis: P2; lean: number }) => {
  const B = bodyPts(PELVIS0, 0), d: P2 = [s.pelvis[0] - PELVIS0[0], s.pelvis[1] - PELVIS0[1]];
  const mv = (q: P2) => rotAbout([q[0] + d[0], q[1] + d[1]], s.pelvis, s.lean);
  return { R: mv(B.shR), L: mv(B.shL) };
};
const crewBB = (s: CrewS, extra: P2[] = []): BB => {
  const hc = crewHc(s), pts: P2[] = [[hc[0], hc[1] - 1.75 * HEAD_A], [hc[0] - 1.55 * HEAD_A, hc[1]], [hc[0] + 1.55 * HEAD_A, hc[1]], [300 - 0.3 * UM, 990], [300 + 0.3 * UM, 990], ...extra];
  for (const A of [s.armR, s.armL]) pts.push([A.E[0], A.E[1]], [A.W[0] - 0.17 * UM, A.W[1] - 0.2 * UM], [A.W[0] + 0.17 * UM, A.W[1] + 0.12 * UM]);
  return bbOf(pts, 0.08 * UM);
};
const LB: [number, number] = [L_UP, L_FORE];
const restArm = (J: Proj, S: P2, sd: -1 | 1, out = 0, swing = 0): ArmX =>
  arm3(J, S, [S[0] + sd * (0.06 + out) * UM, S[1] + 0.47 * UM, (0.03 + swing) * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 }, LB);
const gripOn = (J: Proj, S: P2, sd: -1 | 1, P: P2, z: number, ha: number, pole?: [number, number, number]): ArmX =>
  armOnto(J, S, P, z, [0, -PALM_C], ha, handP("grip", sd, false), pole ?? [sd, 0.6, -0.3], {}, LB);
const dress = (A: ArmX, L: Look): ArmX => ({ ...A, skin: A.skin ?? L.skin, cloth: L.cloth, stripe: L.cuff, sleeveK: L.sleeveK });
const glasses = (p: Pen, a: number, rot = 0, dy = 0) => local(p, 0, dy, rot, () => {
  const ex = 0.37 * a, ey = -0.05 * a, r = 0.25 * a;
  for (const sd of [-1, 1]) { p.ell(sd * ex, ey, r, r * 0.95, null, 5.5); p.arc(sd * ex - 0.06 * a, ey - 0.06 * a, r * 0.7, r * 0.65, 205, 250, 3, rgba(WHITE, 0.7)); }
  p.stroke(thru([-ex + r, ey - 0.02 * a], [0, ey - 0.08 * a], [ex - r, ey - 0.02 * a], 6), 5);
  for (const sd of [-1, 1]) p.stroke([[sd * (ex + r), ey - 0.03 * a], [sd * 0.96 * a, ey - 0.06 * a]], 4.5);
});
const freckles = (p: Pen, a: number) => { for (const sd of [-1, 1]) for (const [x, y] of [[0.5, 0.22], [0.62, 0.3], [0.45, 0.34]]) p.dot(sd * x * a, y * a, 0.022 * a, rgba("#c8703a", 0.6)); };

// ======================================================================================================================
// THE CAT
// ======================================================================================================================
const CAT_SC = BEAN_SC;
/** the cat card's base (world): the sofa back top under its body centre */
const catBase = (id: number, t: number): V3 => { const c = catPos(id, t); return [c[0], c[1] - (CAT_BODY_Y - 0) - (c[1] - SOFA_BACK_H - CAT_BODY_Y) * 0, c[2]]; };
const CAT_BODY_Y = 0.08;
/** the cat's head (card units, relative to the base point (300, 975)) */
const CAT_HEAD: P2 = [300 + 0.13 * UM, 975 - 0.27 * UM], CAT_HA = 0.105 * UM;
const catDraw = (p: Pen, look: number, tail: number, peg: number, blink: number) => {
  const a = CAT_HA, c = SM_PAL.cat, dk = SM_PAL.catDk, wh = SM_PAL.catWhite;
  // the tail (behind the body, curling up off the screen-left end, swishing)
  const tb: P2 = [300 - 0.2 * UM, 975 - 0.06 * UM], tw = tail * 0.07 * UM;
  const tp = thru(tb, [300 - 0.33 * UM + tw * 0.4, 975 - 0.1 * UM], [300 - 0.36 * UM + tw, 975 - 0.27 * UM], 14);
  p.g.lineCap = "round"; p.stroke(tp, 0.05 * UM + 10, INK); p.stroke(tp, 0.05 * UM, c);
  p.stroke(tp.slice(-4), 0.05 * UM, dk);
  // the loaf body
  const body = ellPts(300 - 0.02 * UM, 975 - 0.1 * UM, 0.24 * UM, 0.12 * UM, 48);
  p.shadedFill(body, c, dk, -2.3, 0.24 * UM, 0.4);
  p.clip(body, () => { for (const x of [-0.12, -0.04, 0.04]) p.stroke(thru([300 + x * UM, 975 - 0.215 * UM], [300 + (x + 0.015) * UM, 975 - 0.17 * UM], [300 + x * UM, 975 - 0.13 * UM], 6), 0.018 * UM, rgba(dk, 0.75)); });
  p.poly(body, null, 5);
  // the tucked white paws at the front
  for (const x of [0.06, 0.16]) p.ell(300 + x * UM, 975 - 0.012 * UM, 0.045 * UM, 0.026 * UM, wh, 4);
  // the head (turns from a side glance (look 0) to the lens (1))
  local(p, CAT_HEAD[0], CAT_HEAD[1], 0.08 * (1 - look), () => {
    const sx = 0.16 * a * (1 - look);
    for (const sd of [-1, 1]) {
      const ex = sd * 0.62 * a + sx * 0.6;
      p.poly([[ex - 0.3 * a, -0.55 * a], [ex + sd * 0.12 * a, -1.15 * a], [ex + 0.3 * a, -0.5 * a]], c, 4.5);
      p.poly([[ex - 0.15 * a, -0.6 * a], [ex + sd * 0.09 * a, -0.97 * a], [ex + 0.14 * a, -0.58 * a]], "#f0a8b8", 0);
    }
    const hp = ellPts(0, 0, 1.0 * a, 0.86 * a, 48);
    p.shadedFill(hp, c, dk, -2.3, a, 0.4);
    p.clip(hp, () => { p.ell(sx, 0.42 * a, 0.62 * a, 0.42 * a, wh, 0); for (const sd of [-1, 1]) p.stroke([[sd * 0.18 * a + sx, -0.8 * a], [sd * 0.12 * a + sx, -0.5 * a]], 0.07 * a, rgba(dk, 0.7)); });
    p.poly(hp, null, 5);
    // the eyes: lazy HALF-LIDS (a flat lid line across a yellow-green eye), the pupils to the side (look 0) or straight at us (1)
    const lid = 0.52 + 0.48 * cl01(blink);
    for (const sd of [-1, 1]) {
      const x = sd * 0.4 * a + sx, y = -0.05 * a, rx = 0.22 * a, ry = 0.2 * a;
      p.ell(x, y, rx, ry, "#d8e86a", 0);
      p.clip(ellPts(x, y, rx, ry, 24), () => { p.ell(x + 0.12 * a * (1 - look), y + 0.03 * a, 0.065 * a, 0.15 * a, INK, 0); p.poly([[x - rx, y - ry - 2], [x + rx, y - ry - 2], [x + rx, y - ry + 2 * ry * lid], [x - rx, y - ry + 2 * ry * lid]], mul(c, [0.92, 0.92, 0.95]), 0); });
      p.ell(x, y, rx, ry, null, 4);
      p.stroke([[x - rx - 2, y - ry + 2 * ry * lid], [x + rx + 2, y - ry + 2 * ry * lid]], 5, INK);
    }
    // the muzzle: a little pink nose + a flat "w" mouth, whiskers
    const nx = sx * 1.2, ny = 0.25 * a;
    p.poly([[nx - 0.08 * a, ny - 0.04 * a], [nx + 0.08 * a, ny - 0.04 * a], [nx, ny + 0.05 * a]], "#f08aa0", 3);
    p.stroke([[nx - 0.13 * a, ny + 0.16 * a], [nx - 0.06 * a, ny + 0.12 * a], [nx, ny + 0.07 * a], [nx + 0.06 * a, ny + 0.12 * a], [nx + 0.13 * a, ny + 0.16 * a]], 3.5);
    for (const sd of [-1, 1]) for (const k of [-1, 1]) p.stroke([[nx + sd * 0.3 * a, ny + 0.06 * a + k * 0.04 * a], [nx + sd * 0.78 * a, ny + k * 0.1 * a]], 2.4, rgba(INK, 0.7));
    // THE CLOTHES-PEG: simply ON its nose (a big blue wooden peg clamped on, its spring coil + the two jaws sticking up-out)
    if (peg > 0.01) local(p, nx, ny - 0.02 * a, -0.55, () => {
      p.poly(rrect(-0.06 * a, -0.62 * a, 0.06 * a, 0.12 * a, 0.04 * a), SM_PAL.peg, 4);
      p.poly(rrect(0.06 * a, -0.62 * a, 0.18 * a, 0.12 * a, 0.04 * a), SM_PAL.pegDk, 4);
      p.ell(0.06 * a, -0.2 * a, 0.09 * a, 0.09 * a, "#c8ccd4", 3.5); p.ell(0.06 * a, -0.2 * a, 0.035 * a, 0.035 * a, "#8a8e98", 0);
      p.stroke([[-0.04 * a, -0.55 * a], [-0.04 * a, -0.3 * a]], 3, rgba(WHITE, 0.45));
    }, peg);
  });
};

// ======================================================================================================================
// THE REPORTER
// ======================================================================================================================
const REP: Look = { skin: "#f2c8a2", pants: "#3a3a4a", pantsDk: "#24242e", shoe: "#2a2228", shoeDk: "#14101a", cloth: SM_PAL.blazer, clothDk: SM_PAL.blazerDk, cuff: SM_PAL.blazerDk, sleeveK: 0.97 };
const REP_SC = 0.92;
const repTorso = (p: Pen) => (top: number, tc: P2) => {
  // the white shirt V + the RED BOW TIE + the blazer lapels + a breast pocket square
  p.poly([[tc[0] - 0.08 * UM, top], [tc[0] + 0.08 * UM, top], [tc[0], top + 0.26 * UM]], "#fffaf2", 3.5);
  for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.085 * UM, top - 2], [tc[0] + sd * 0.02 * UM, top + 0.26 * UM], [tc[0] + sd * 0.15 * UM, top + 0.1 * UM]], mul(SM_PAL.blazer, [0.9, 0.88, 0.85]), 3.5);
  local(p, tc[0], top + 0.05 * UM, 0, () => {
    for (const sd of [-1, 1]) p.poly([[0, 0], [sd * 0.075 * UM, -0.04 * UM], [sd * 0.075 * UM, 0.04 * UM]], SM_PAL.bowtie, 4);
    p.ell(0, 0, 0.022 * UM, 0.022 * UM, mul(SM_PAL.bowtie, [0.85, 0.8, 0.8]), 3.5);
  });
  p.poly(rrect(tc[0] + 0.07 * UM, top + 0.16 * UM, tc[0] + 0.14 * UM, top + 0.2 * UM, 3), "#fff4dc", 2.5);
  p.poly([[tc[0] + 0.08 * UM, top + 0.16 * UM], [tc[0] + 0.1 * UM, top + 0.12 * UM], [tc[0] + 0.12 * UM, top + 0.16 * UM]], "#e0303a", 2);
};
/** the slick side-parted anchor hair (+ a glossy shine streak) */
const repHair = (p: Pen, a: number) => {
  const hair = SM_PAL.anchorHair;
  const cap: P2[] = [...thru([-1.0 * a, -0.1 * a], [-0.85 * a, -0.95 * a], [0.1 * a, -1.08 * a], 12), ...thru([0.1 * a, -1.08 * a], [0.9 * a, -0.92 * a], [1.0 * a, -0.15 * a], 12).slice(1),
    [0.82 * a, -0.45 * a], ...thru([0.82 * a, -0.45 * a], [0.1 * a, -0.62 * a], [-0.38 * a, -0.78 * a], 10).slice(1), [-0.5 * a, -0.55 * a], [-0.82 * a, -0.42 * a]];
  p.poly(cap, hair, 4.5);
  // the side PART (a crisp line) + the swoop + the gloss
  p.stroke(thru([-0.38 * a, -0.78 * a], [-0.42 * a, -0.92 * a], [-0.36 * a, -1.04 * a], 6), 4, rgba("#f8e8e0", 0.85));
  p.stroke(thru([-0.1 * a, -0.92 * a], [0.35 * a, -0.95 * a], [0.75 * a, -0.6 * a], 10), 0.07 * a, rgba(WHITE, 0.35));
};
/** the sleep mask: a blue band round the head + the eye mask; m 0 = up on his forehead .. 1 = down over his eyes */
const sleepMask = (p: Pen, a: number, m: number) => {
  const y = lerp(-0.62 * a, -0.06 * a, m);
  p.stroke(thru([-1.0 * a, y - 0.05 * a], [0, y - 0.12 * a], [1.0 * a, y - 0.05 * a], 10), 0.07 * a + 8, INK);
  p.stroke(thru([-1.0 * a, y - 0.05 * a], [0, y - 0.12 * a], [1.0 * a, y - 0.05 * a], 10), 0.07 * a, SM_PAL.maskDk);
  const mk: P2[] = [...thru([-0.82 * a, y - 0.08 * a], [0, y - 0.28 * a], [0.82 * a, y - 0.08 * a], 12), ...thru([0.82 * a, y + 0.06 * a], [0.62 * a, y + 0.28 * a], [0.1 * a, y + 0.14 * a], 8).slice(1), ...thru([-0.1 * a, y + 0.14 * a], [-0.62 * a, y + 0.28 * a], [-0.82 * a, y + 0.06 * a], 8)];
  p.poly(mk, SM_PAL.mask, 5);
  // two sleepy closed-eye arcs embroidered on it
  for (const sd of [-1, 1]) p.arc(sd * 0.4 * a, y - 0.04 * a, 0.17 * a, 0.1 * a, 20, 160, 4, rgba(WHITE, 0.85));
};
const repState = (t: number, J: Proj) => {
  const f = F(t), H = hqAt(2, t), M = muteAt(2, t);
  const up = sm(H.excite) * (1 + 0.15 * Math.exp(-Math.max(0, f - 256) / 4) * Math.sin(Math.max(0, f - 256) * 0.9));
  const slump = sm(H.bored), snooze = sm(H.snooze), jolt = H.slam;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - (0.08 * up - 0.04 * slump + 0.015 * jolt) * UM + 0.012 * UM * H.breath * snooze];
  const lean = 0.07 * slump * (1 - snooze) - 0.03 * snooze;
  const sh = crewSh({ pelvis, lean });
  sh.R[1] += 0.03 * UM * slump; sh.L[1] += 0.03 * UM * slump;
  const hc = headC(pelvis, lean);
  // the DESK hands: relaxed, fingers toward his middle, resting on the desk top (in front of him)
  const desk = (sd: -1 | 1) => { const W = J.w3([sd * 0.2, 0.8, -0.8].map((v, i) => v + [1000, 0, 0][i]) as V3); return armOnto(J, sd < 0 ? sh.R : sh.L, [W[0], W[1]], W[2], [0, -PALM_C], -sd * 1.35, handP("rest", sd, false), [sd, 0.3, -0.3], {}, LB); };
  // "BREAKING!": open palms UP beside his shoulders (never near his face); they bob with the talk
  const tada = (sd: -1 | 1, S: P2) => arm3(J, S, [S[0] + sd * 0.2 * UM, S[1] - (0.08 + 0.025 * H.talkPh * H.talk) * UM, 0.12 * UM], [sd, 0.5, -0.3], { ...handP("open", sd, true), pt: 0.15 }, { ha: sd * 0.45 }, LB);
  let armR = desk(-1), armL = desk(1);
  if (up > 0.001) { armR = mixArmS(armR, tada(-1, sh.R), Math.min(1, up)); armL = mixArmS(armL, tada(1, sh.L), Math.min(1, up)); }
  // THE MUTE: his LEFT hand (screen-right, nearest the button) winds up HIGH (401-415), then WHACKS the cap flat (419), stays a beat
  const mw = J.w3(M.C), mP: P2 = [mw[0], mw[1]];
  const flatOn = (dy: number, dz: number) => armOnto(J, sh.L, [mP[0] + 0.01 * UM, mP[1] - dy * UM], mw[2] + dz * UM, [0, -PALM_C], 1.3, handP("flat", 1, false), [1, 0.2, -0.5], {}, LB);
  const hover = armOnto(J, sh.L, [mP[0] + 0.05 * UM, mP[1] - (0.24 + 0.04 * sm((f - 405) / 8)) * UM], mw[2] + 0.1 * UM, [0, -PALM_C], 1.3, handP("flat", 1, false), [1, 0.2, -0.5], {}, LB);
  const press = flatOn(-0.085, 0.02);   // (QA-B #9) the palm lands FLAT ON the cap (it read ~0.1 m above it)
  if (f >= 399 && f < 430) {
    let A = mixArmS(armL, hover, sm((f - 399) / 8));
    if (f >= 415) A = mixArmS(hover, press, f >= 419 ? 1 : sm((f - 415) / 4));
    if (f >= 425) A = mixArmS(press, hover, 0.35 * sm((f - 425) / 4));   // held flat ON the cap 419-425, then a small lift
    armL = A;
  }
  // THE SNOOZE: both hands BEHIND his head, elbows out + up (the arms rise out through his sides)
  const behind = (sd: -1 | 1, S: P2) => arm3(J, S, [hc[0] + sd * 0.1 * UM, hc[1] - 0.02 * UM, -0.14 * UM], [sd, -1, -0.1], handP("rest", sd, false), { ha: -sd * 1.9 }, LB);
  if (f >= 426) {
    const u = sm((f - 426) / 10);
    const sideR = arm3(J, sh.R, [sh.R[0] - 0.3 * UM, sh.R[1] - 0.05 * UM, 0], [-1, 0.2, -0.3], handP("rest", -1, false), { ha: -2.2 }, LB);
    const sideL = arm3(J, sh.L, [sh.L[0] + 0.3 * UM, sh.L[1] - 0.05 * UM, 0], [1, 0.2, -0.3], handP("rest", 1, false), { ha: 2.2 }, LB);
    const via = (A0: ArmX, Mw: ArmX, B0: ArmX) => (u < 0.5 ? mixArmS(A0, Mw, sm(u * 2)) : mixArmS(Mw, B0, sm(u * 2 - 1)));
    armR = via(desk(-1), sideR, behind(-1, sh.R)); armL = via(f < 430 ? press : desk(1), sideL, behind(1, sh.L));
  }
  // the face
  let e: Expr = "listen", look: P2 = [-0.3, -0.4];
  if (f < 262) { e = "intent"; look = [-0.5, -0.5]; }   // (QA C#19) neutral until the jump-up: no half-lid flicker before "nose"
  if (H.excite > 0.3) { e = "eureka"; look = [0, 0]; }
  if (H.talk > 0.3) { e = H.talkPh > 0.15 ? "talk" : "eureka"; look = [0, 0.05]; }
  if (H.meh > 0.3) { e = "itMeh"; look = [-0.5, -0.4]; }
  if (H.bored > 0.3) { e = "gsag"; look = [0, 0.3]; }
  if (H.yawn > 0.3) e = "yawn";
  if (f >= 392 && f < 417) { e = "glare"; look = [0.7, 0.5]; }
  // (QA fix A#5) no "determined" switch at 400 (a face snap): the narrowed GLARE holds through the wind-up to the slam
  if (f >= 417 && f < 426) { e = "furious"; look = [0.6, 0.6]; }
  if (f >= 426) { e = "relieved"; look = [0, 0]; }
  if (f >= 434) { e = "snore"; look = [0, 0]; }
  const s: CrewS = { pelvis, lean, ax: [-0.1, 0.1], bend: 0, armR, armL, e, look, headTilt: 0.1 * slump * (1 - snooze) + (H.yawn > 0.01 ? -0.08 * H.yawn : 0) - 0.06 * snooze, headDy: 0.02 * UM * slump, ph: Math.floor(f / 2) % 2 };
  return { s, mask: H.mask, snooze, f };
};
const drawReporter = (p: Pen, R: ReturnType<typeof repState>, J: Proj, lt: number) => {
  const s = R.s, olS = p.ol; p.ol = 5;
  // feet UP on the desk (snooze): the trouser legs rise from behind the desk to two big sneakers, soles to the lens
  if (R.snooze > 0.01) {
    for (const sd of [-1, 1]) {
      const Fw = J.w3([1000 + sd * 0.14, lerp(0.55, 0.88, R.snooze), -0.72]), Ft: P2 = [Fw[0], Fw[1]], H: P2 = [s.pelvis[0] + sd * 0.1 * UM, s.pelvis[1]];
      p.g.lineCap = "round"; p.stroke([H, Ft], 0.118 * UM + 10, INK); p.stroke([H, Ft], 0.118 * UM, REP.pants);
      local(p, Ft[0], Ft[1] - 0.05 * UM, sd * 0.12, () => {
        p.ell(0, 0, 0.07 * UM, 0.11 * UM, REP.shoe, 5); p.ell(0, 0.01 * UM, 0.05 * UM, 0.085 * UM, "#e8e4dc", 3.5);
        for (let i = 0; i < 4; i++) p.stroke([[-0.035 * UM, (-0.05 + i * 0.03) * UM], [0.035 * UM, (-0.05 + i * 0.03) * UM]], 2.4, rgba(INK, 0.45));
      }, J.k(Fw[2]));
    }
  }
  p.g.save(); p.g.translate(s.pelvis[0], s.pelvis[1]); p.g.rotate(s.lean); p.g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(REP.skin, [0.92, 0.82, 0.84]), 4.5);
  torsoBlob(p, tc, REP.cloth, REP.clothDk, lt, 53, (top) => repTorso(p)(top, tc), 1.06);
  p.g.restore();
  // the arms (between his torso and his head: hands on the desk show, hands BEHIND his head hide)
  rlArm(p, dress(s.armR, REP)); rlArm(p, dress(s.armL, REP));
  const hc = crewHc(s);
  local(p, hc[0], hc[1], s.lean * 0.6 + s.headTilt, () => {
    crewHead(p, HEAD_A, REP.skin, s.e, s.look, lt, 41, 1.7);
    repHair(p, HEAD_A);
    sleepMask(p, HEAD_A, sm(R.mask));   // (worn up on his forehead all along: it only slides down 426-434)
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE FRIEND (+ the potted daisy)
// ======================================================================================================================
const FR: Look = { skin: "#ffd9bc", pants: SM_PAL.pants, pantsDk: "#1e2848", shoe: "#f4f4f4", shoeDk: "#c8c8d0", cloth: SM_PAL.hoodie, clothDk: SM_PAL.hoodieDk, cuff: SM_PAL.hoodieDk, sleeveK: 0.97 };
const friendHair = (p: Pen, a: number, blast: number, gl: number) => {
  const hair = SM_PAL.friendHair, hairDk = mul(hair, [0.8, 0.72, 0.66]), b = Math.max(0, blast);
  // THE BLAST (the smell hits from screen-right): soft curly hair tufts SWEPT back to the screen-left, wavy, rounded (never spikes)
  if (b > 0.01) for (let i = 0; i < 6; i++) {
    const r0: P2 = [(0.55 - 0.3 * i) * a, (-0.95 + 0.06 * Math.abs(i - 2.2)) * a], L = a * (0.55 + 0.9 * Math.min(1.3, b)) * (0.85 + 0.2 * Math.sin(i * 2.1)), an = Math.PI + 0.55 - 0.1 * i;
    const d: P2 = [Math.cos(an), Math.sin(an)], n: P2 = [-d[1] * 0.15 * a, d[0] * 0.15 * a], wv = 0.08 * a * (i % 2 ? 1 : -1);
    const tip: P2 = [r0[0] + d[0] * L, r0[1] + d[1] * L], mid: P2 = [r0[0] + d[0] * L * 0.5 - n[0] * 0.6 + wv, r0[1] + d[1] * L * 0.5 - n[1] * 0.6];
    const side1 = thru([r0[0] + n[0], r0[1] + n[1]], [mid[0] + n[0] * 0.7, mid[1] + n[1] * 0.7], tip, 8), side2 = thru(tip, [mid[0] - n[0] * 0.7, mid[1] - n[1] * 0.7], [r0[0] - n[0], r0[1] - n[1]], 8);
    p.poly([...side1, ...side2.slice(1)], i % 2 ? hair : hairDk, 4);
  }
  const C: [number, number, number][] = [[-0.85, -0.42, 0.26], [-0.72, -0.75, 0.28], [-0.42, -0.95, 0.3], [-0.05, -1.04, 0.31], [0.32, -0.98, 0.3], [0.65, -0.8, 0.28], [0.86, -0.48, 0.26], [-0.95, -0.12, 0.2], [0.96, -0.15, 0.2]];
  const up = 0.18 * a * b;
  for (const [x, y, r] of C) p.ell(x * a, y * a - up * (1 + y), r * a, r * a * 0.92 * (1 + 0.25 * b), hairDk, 4.2);
  for (const [x, y, r] of [[-0.55, -0.66, 0.24], [-0.2, -0.78, 0.25], [0.15, -0.8, 0.25], [0.5, -0.66, 0.23]] as [number, number, number][]) { p.ell(x * a, y * a - up * (1 + y), r * a, r * a * 0.9, hair, 4); p.arc(x * a - 0.05 * a, y * a - 0.04 * a - up * (1 + y), r * a * 0.55, r * a * 0.45, 200, 290, 3, rgba(WHITE, 0.35)); }
  freckles(p, a);
  // the glasses: knocked CROOKED by the blast (tilted + slid up one side)
  glasses(p, a, -0.42 * gl, -0.12 * a * gl);
};
const friendTorso = (p: Pen, blast: number) => (top: number, tc: P2) => {
  p.stroke(thru([tc[0] - 0.15 * UM, top + 4], [tc[0], top + 0.1 * UM], [tc[0] + 0.15 * UM, top + 4], 10), 0.035 * UM, SM_PAL.hoodieDk);
  p.poly(rrect(tc[0] - 0.13 * UM, tc[1] + 0.05 * UM, tc[0] + 0.13 * UM, tc[1] + 0.17 * UM, 14), mul(SM_PAL.hoodie, [0.92, 0.92, 0.92]), 3.6);
  p.stroke([[tc[0] - 0.2 * UM, tc[1] + TORSO_RY - 0.03 * UM], [tc[0] + 0.2 * UM, tc[1] + TORSO_RY - 0.03 * UM]], 0.03 * UM, SM_PAL.hoodieDk);
  void blast;
};
/** the hoodie DRAWSTRINGS (drawn over the torso): hanging, or streaming straight out + up in the blast */
const drawstrings = (p: Pen, tc: P2, blast: number) => {
  const top = tc[1] - TORSO_RY, b = cl01(blast);
  for (const sd of [-1, 1]) {
    const r: P2 = [tc[0] + sd * 0.045 * UM, top + 0.07 * UM];
    const tip: P2 = [r[0] + sd * 0.17 * UM * b + sd * 0.005 * UM, r[1] + 0.14 * UM * (1 - b) - 0.1 * UM * b];
    const mid: P2 = [lerp((r[0] + tip[0]) / 2, (r[0] + tip[0]) / 2, 0), (r[1] + tip[1]) / 2 + 0.02 * UM * b * Math.sin(sd)];
    p.stroke(thru(r, mid, tip, 8), 7, INK); p.stroke(thru(r, mid, tip, 8), 4, "#f4f4f4"); p.dot(tip[0], tip[1], 5.5, "#e0e0e8");
  }
};
/** THE DAISY POT (held at chest height): the pot centre c (card units), k the perspective scale; wilt 0..1 */
const POT_W = 0.15, POT_H = 0.13;
const daisyDraw = (p: Pen, c: P2, k: number, wilt: number, blast: number, part: "stem" | "head" = "stem") => {
  const w = POT_W * UM * k, h = POT_H * UM * k, top = c[1] - h / 2;
  // (QA-B #10) the stem stands up out of the pot; the HEAD flops over to screen-right in 3 readable drops and hangs OVER the rim (never hidden)
  const lean = 0.55 + 1.95 * wilt + 0.25 * Math.min(1.3, blast) * (1 - wilt);
  const L = 0.27 * UM * k, base: P2 = [c[0] + 0.01 * UM * k, top + 2];
  const midA = 0.3 + 0.25 * wilt, mid: P2 = [base[0] + Math.sin(midA) * L * 0.55, base[1] - Math.cos(midA) * L * 0.55];
  const head: P2 = [mid[0] + Math.sin(lean) * L * 0.5, mid[1] - Math.cos(lean) * L * 0.5];
  if (part === "stem") {
    const stem = thru(base, mid, head, 10);
    p.g.lineCap = "round"; p.stroke(stem, 0.016 * UM * k + 8, INK); p.stroke(stem, 0.016 * UM * k, mul(SM_PAL.daisyStem, [1 - 0.15 * wilt, 1 - 0.25 * wilt, 1 - 0.1 * wilt]));
    for (const sd of [-1, 1]) local(p, mid[0] - sd * 2, mid[1] + 0.05 * UM * k, sd * (1.0 + 0.9 * wilt) + midA * 0.5, () => p.poly([[0, 0], [0.03 * UM, -0.024 * UM], [0.07 * UM, 0], [0.03 * UM, 0.022 * UM]], SM_PAL.daisyStem, 3.5), k);
    // the terracotta pot (a rim + a tapered body + soil)
    p.poly([[c[0] - w * 0.42, top + h * 0.18], [c[0] + w * 0.42, top + h * 0.18], [c[0] + w * 0.32, top + h], [c[0] - w * 0.32, top + h]], SM_PAL.flowerPot, 4.5);
    p.poly(rrect(c[0] - w * 0.5, top, c[0] + w * 0.5, top + h * 0.24, 4), mul(SM_PAL.flowerPot, [1.08, 1.05, 1.02]), 4.5);
    p.ell(c[0], top + 2, w * 0.4, h * 0.06, "#5a3a24", 0);
    p.stroke([[c[0] - w * 0.25, top + h * 0.35], [c[0] - w * 0.2, top + h * 0.85]], 0.09 * w, rgba(WHITE, 0.3));
    return;
  }
  // the flower head (2x BIG): petals drop away with the wilt (fx draws the tumbling ones), the petals droop + the centre greys
  const R = 0.13 * UM * k, n = 12, keep = Math.round(n * (1 - 0.6 * wilt));
  local(p, head[0], head[1], lean * 0.8, () => {
    for (let i = 0; i < n; i++) {
      if (i % 12 >= keep) continue;
      const an = (i / n) * Math.PI * 2 + 0.2, droop = 0.4 * wilt;
      local(p, 0, 0, an + droop * Math.sin(an) * 0.6, () => p.ell(0, -R * (0.62 - 0.1 * droop), R * 0.2, R * (0.45 - 0.08 * droop), mul(SM_PAL.daisy, [1 - 0.12 * wilt, 1 - 0.1 * wilt, 1 - 0.25 * wilt]), 3.5));
    }
    p.ell(0, 0, R * 0.34, R * 0.34, mul(SM_PAL.daisyEye, [1 - 0.35 * wilt, 1 - 0.4 * wilt, 1]), 4);
    p.ell(-R * 0.1, -R * 0.1, R * 0.1, R * 0.08, rgba(WHITE, 0.6 * (1 - wilt)), 0);
  });
};
const friendState = (t: number, J: Proj) => {
  const f = F(t), Tn = turnAt(3, t);
  const walking = Tn.step > 0.001 && Tn.step < 0.999;
  const bl = Math.max(0, Tn.blast), b1 = Math.min(1, bl);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.06 * UM * b1 + 0.012 * UM * (walking ? Math.abs(Math.sin(Tn.walkPh * Math.PI * 2)) : 0)];
  // (QA-B #10) a BIG lean-back recoil (away from the smell, screen-left) with one foot kicked up
  const lean = -0.2 * bl + 0.06 * b1;
  const sh = crewSh({ pelvis, lean });
  // THE DAISY POT in BOTH hands at CHEST height (in front of him); the hands grip its sides
  const pot3: [number, number, number] = [300 + 0.0 * UM, 975 - (0.84 - 0.02 * b1) * UM, 0.2 * UM], potP = J.pr(pot3), pk = J.k(pot3[2]);
  const side = (sd: -1 | 1) => gripOn(J, sd < 0 ? sh.R : sh.L, sd, [potP[0] + sd * POT_W * 0.42 * UM * pk, potP[1] + 0.01 * UM], pot3[2] + 4, -sd * Math.PI * 0.5, [sd, 0.5, -0.4]);
  const armR = side(-1), armL = side(1);
  let e: Expr = "beam", look: P2 = [0.25, 0];
  if (Tn.step > 0.05) { e = "hi"; look = [0.4, 0]; }
  if (Tn.sniff > 0.2) { e = "calm"; look = [0, -0.3]; }
  if (f >= 566) { e = "owow"; look = [0, 0]; }
  if (f >= 590) e = "sting";
  const lift: [number, number] = walking ? [0.05 * Math.max(0, Math.sin(Tn.walkPh * Math.PI * 2)), 0.05 * Math.max(0, -Math.sin(Tn.walkPh * Math.PI * 2))] : [0, 0.13 * Math.min(1.2, bl) * (1 - sm((f - 584) / 8))];
  const s: CrewS = { pelvis, lean, ax: [-0.11, 0.11], bend: 0.35 * b1, lift, armR, armL, e, look, headTilt: -0.12 * Tn.sniff - 0.08 * (bl - 0.6 * b1) + 0.04 * b1, headDy: -0.015 * UM * Tn.sniff, ph: Math.floor(f / 2) % 2 };
  // the wilt in 3 readable DROPS (571, 577, 583), each a quick flop with a tiny bounce
  const drop = (f0: number) => { const u = (f - f0) / 3; return u <= 0 ? 0 : u >= 1 ? 1 + 0.08 * Math.exp(-(f - f0 - 3) / 2) * Math.sin((f - f0 - 3) * 1.3) : sm(u); };
  const wilt = (drop(571) + drop(577) + drop(583)) / 3;
  return { s, potP, pk, wilt, blast: bl, water: Tn.water, gl: b1 };
};
const drawFriend = (p: Pen, R: ReturnType<typeof friendState>, lt: number) => {
  const s = R.s, olS = p.ol; p.ol = 5;
  const legs = legsTo(s.pelvis, s.ax, s.bend, s.lift);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, FR.pants, FR.pantsDk); shoe(p, Lg.A, sd, FR.shoe, FR.shoeDk, sd * 0.12 * R.gl); }
  p.g.save(); p.g.translate(s.pelvis[0], s.pelvis[1]); p.g.rotate(s.lean); p.g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(FR.skin, [0.92, 0.82, 0.84]), 4.5);
  torsoBlob(p, tc, FR.cloth, FR.clothDk, lt, 71, (top) => friendTorso(p, R.blast)(top, tc));
  drawstrings(p, tc, R.blast);
  p.g.restore();
  const hc = crewHc(s);
  local(p, hc[0], hc[1], s.lean * 0.6 + s.headTilt, () => {
    crewHead(p, HEAD_A, FR.skin, s.e, s.look, lt, 71);
    friendHair(p, HEAD_A, R.blast, R.gl);
    // watering eyes: fat drops squeezed out sideways (570+)
    if (R.water > 0.02) for (const sd of [-1, 1]) local(p, sd * 0.6 * HEAD_A, -0.02 * HEAD_A + 0.06 * HEAD_A * R.water, sd * 0.5, () => { p.poly([[0, -14], [9, 3], [8, 9], [0, 14], [-8, 9], [-9, 3]], "#bfe8ff", 3.5); p.ell(-3, 2, 2.5, 4, rgba(WHITE, 0.9), 0); }, 0.8 + 0.6 * R.water);
  });
  // the pot + the daisy in front of him, the gripping hands over the pot
  daisyDraw(p, R.potP, R.pk, R.wilt, R.blast, "stem");
  rlArm(p, dress(s.armR, FR)); rlArm(p, dress(s.armL, FR));
  daisyDraw(p, R.potP, R.pk, R.wilt, R.blast, "head");
  p.ol = olS;
};

// ======================================================================================================================
// THE CONTRACT HELPERS + smChars
// ======================================================================================================================
/** the head centre (world) of a supporting character */
export const smCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "cat") { const b = catBase(id, t), C: V3 = [b[0], b[1], b[2] + 4], K = cardOf(b, CAT_SC, C); return unitW(K, CAT_HEAD); }
  if (who === "reporter") { const O = reporterSoles(id, t), K = cardOf(O, BEAN_SC * REP_SC, [O[0], 1.4, O[2] + 3]), J = projector(K, [O[0], 1.4, O[2] + 3]); return unitW(K, crewHc(repState(t, J).s)); }
  return at(friendSoles(id, t), 0, 1.32, 0.02);
};
/** (fx) the daisy head (world, 3): the falling petals start here */
export const daisyAt = (id: number, t: number): V3 => at(friendSoles(id, t), 0.1, 1.05, 0.22);

export const smChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  const P = out.places, f = F(t), lt = -2.3;
  if (id === 1 || id === 3 || id === 4 || id === 5) {
    const Ct = catAt(id, t), b = catBase(id, t), K = cardOf(b, CAT_SC, C);
    const look = sm(Ct.look), tail = Ct.tail, peg = Ct.peg, blink = Ct.blink;
    const bb: BB = [300 - 0.48 * UM, 975 - 0.45 * UM, 300 + 0.3 * UM, 985];
    windowed(P, B, `cat|${Math.round(look * 40)}|${Math.round(tail * 30)}|${peg}|${Math.round(blink * 20)}`, K, bb, (p) => catDraw(p, look, tail, peg, blink), { cap: 1024 });
  }
  if (id === 2) {
    const O = reporterSoles(id, t), K = cardOf(O, BEAN_SC * REP_SC, C), J = projector(K, C), R = repState(t, J), s = R.s;
    const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), m: R.mask, z: R.snooze });
    const extra: P2[] = R.snooze > 0.01 ? [J.pr(J.w3([1000 - 0.25, 0.98, -0.72])), J.pr(J.w3([1000 + 0.25, 0.98, -0.72]))] : [];
    windowed(P, B, `reporter|${key}`, K, crewBB(s, extra), (p) => drawReporter(p, R, J, lt), { cap: 1280 });
  }
  if (id === 3) {
    const O = friendSoles(id, t), K = cardOf(O, BEAN_SC, C), J = projector(K, C), R = friendState(t, J), s = R.s;
    const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), w: R.wilt, b: R.blast, wa: R.water });
    const extra: P2[] = [[R.potP[0] + 0.42 * UM, R.potP[1] - 0.45 * UM], [R.potP[0] - 0.14 * UM, R.potP[1] + 0.12 * UM], [crewHc(s)[0] - 2.4 * HEAD_A, crewHc(s)[1]]];
    windowed(P, B, `friend|${key}`, K, crewBB(s, extra), (p) => drawFriend(p, R, lt), { shadow: true, cap: 1280 });
    blob(out, O[0], O[1], O[2], 1, 0.75);
  }
  void f; void mixP; void alpha; void cycSin; void palmOf; void lerp;
};
