// OWNER: agent c (cast). The supporting characters of "Name Gone" (window cards), built from the buzz FINAL crew kit with the ONE limb design
// (cast_rl_limb rlArm) + the ONE finger-level hand (cast_tn_hand). Every hand is OPEN, a GRIP or a REST (the only point is BEAN's); arms stay
// on their own side; nothing at the crotch / lap / hip-front (resting hands hang OUT at the sides); faces never covered.
//   SAM (YARD 1, 3, 5): a generic friendly bean, a little taller (BEAN_SC x SAM_SC): TEAL short-sleeved shirt (a camp collar, 3 buttons),
//     grey trousers, white sneakers, warm brown skin, dark CURLY hair, round glasses, a BIG beaming smile; his face 3/4 toward BEAN (screen-
//     right). His RIGHT arm reaches across in front of his chest to THE CLASP (cast_nm_clasp: the forearm ends ON the clasp drawing's wrist;
//     the hands are drawn on the clasp card); his LEFT hand rests OUT at his side or WAVES (palm to the lens, fingers up, beside his head
//     screen-right: never across a face).
//   THE WORKER (HEAD 2, 4): a tiny BEAN (his nb head: the same face, hair, red nose) in a MUSTARD jumpsuit with FLUFFY PINK EARMUFFS, THE CUE
//     CARD "I'M BEAN! / I'M BEAN!" in both hands at CHEST height (punched toward the lens 245-250), his REFLECTION in the dressing mirror (a
//     mirrored, cooler copy on the glass plane, the card's BACK blank: no mirror text), the trot, the ticket + the jitter + the gulp, the earmuffs
//     popping off + the startle + the cheer (shot 4).
//   THE GUESTS (YARD): 2 small generic party beans far back (a striped tee / a sundress), a paper cup at chest height, loop-safe nods.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import { V3, FPS, NM_PAL, WORKER_SC, SAM_SC, GUEST_L, HEAD, MIRROR_C, MIRROR_W, MIRROR_H, samSoles, workerSoles, guestSoles, brainAt, samAt, cyc, cycSin, wob } from "./story";
import { CamB, cardOf, unitW, nearer, cardDist, Card, worldU } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, face, Expr, puffPts } from "./cast_kit";
import { V3u, UM, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, ArmS, palmOf } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, IRIS_N } from "./cast_nb";
import { B_A } from "./cast_bean";
import { fkey, sm, arm3, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, bbOf, at } from "./cast_tn_kit";
import { claspGeo, CLASP_ON } from "./cast_nm_clasp";
import { drawXMouth } from "./cast_nm_bean";

const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
/** (CHANNEL SAFETY) near edge-on a flat hand turns toward horizontal + its fingers cup (graded curls: never one upright stick) */
const safeT = (A: ArmX, dir: number): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001 || A.H.curl > 0.85) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b]) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? 0) + dir * sd * 1.2 * b };
};

/** (QA A3) a wrist path that LIFTS at his side first, then swings in at chest height (quadratic: the control = the LOW pose's x, the HIGH
 *  pose's y, the front-most z): the hand never crosses his belly / hip-front. Symmetric (release = the reverse). */
export const liftVia = (A: V3u, B: V3u, v: number): V3u => {
  const [lo, hi] = A[1] >= B[1] ? [A, B] : [B, A];
  const ctl: V3u = [lo[0], hi[1] - 0.08 * UM, Math.max(A[2], B[2]) + 0.04 * UM];
  return [0, 1, 2].map((i) => (1 - v) * (1 - v) * A[i] + 2 * (1 - v) * v * ctl[i] + v * v * B[i]) as V3u;
};
/** blend two arms along liftVia (the hand pose stays the LOW pose's until the wrist is up near the chest) */
export const mixLift = (J: Proj, S: P2, a: ArmX, b: ArmX, u: number): ArmX => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const m = mixArmS(a, b, u);
  if (!a.W3 || !b.W3 || !m.pole) return m;
  const hiB = b.W3[1] <= a.W3[1], hu = hiB ? sm((u - 0.12) / 0.38) : 1 - sm((0.88 - u) / 0.38);
  const mh = mixArmS(a, b, hu);
  return arm3(J, S, liftVia(a.W3, b.W3, u), m.pole, mh.H, { ha: mh.ha, ex: mh.ex, under: m.under, over: m.over }, m.L1 ? [m.L1, m.L2!] : undefined);
};

// ======================================================================================================================
// THE CREW KIT (buzz FINAL)
// ======================================================================================================================
const HEAD_A = 0.235 * UM;
type Look = { skin: string; pants: string; pantsDk: string; shoe: string; shoeDk: string; cloth: string; clothDk: string; cuff: string; sleeveK: number };
const legsTo = (pelvis: P2, ax: [number, number], lift: [number, number] = [0, 0]): [LegS, LegS] => {
  const mk = (sd: number, x: number, up: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + x * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1, ax[0], lift[0]), mk(1, ax[1], lift[1])];
};
const shoe = (p: Pen, A: P2, sd: number, col: string, dk: string) => local(p, A[0], A[1] + SHOE_DY, 0, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});
const headShape = (p: Pen, a: number, skin: string, lt: number, seed: number, ears = true) => {
  if (ears) for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#8a4a2a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  return hp;
};
const torsoPts = (tc: P2, w = 1.04, seed = 61) => blobPts(tc[0], tc[1], { a: TORSO_RX * w, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
const dress = (A: ArmS, L: Look): ArmS => ({ ...A, skin: L.skin, cloth: L.cloth, stripe: L.cuff, sleeveK: L.sleeveK });
type CMouth = "flat" | "o" | "smile" | "grin" | "talk";
const MOUTH_C = "#5a1424";
/** every crew mouth (head-local; u = a / 50): NEVER a tongue */
const crewMouth = (p: Pen, kind: CMouth, mx: number, my: number, u: number) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (kind) {
    case "flat": p.stroke([[mx - 8 * u, my + 1.5 * u], [mx + 8 * u, my + 1.5 * u]], 3.6 * u, INK); break;
    case "o": p.ell(mx, my + 2 * u, 4.6 * u, 5.8 * u, MOUTH_C, 2.8 * u); break;
    case "smile": p.stroke(thru([mx - 10 * u, my - 1 * u], [mx, my + 5 * u], [mx + 10 * u, my - 1 * u], 8), 3.4 * u, INK); break;
    case "talk": case "grin": {
      // a wide open beaming grin: dark mouth, a white top-teeth band (no tongue); "talk" a little rounder
      const d = kind === "talk" ? 12 : 10, w = kind === "talk" ? 10 : 13;
      const m = thru([mx - w * u, my - 1 * u], [mx, my + d * u], [mx + w * u, my - 1 * u], 14);
      p.poly(m, MOUTH_C, 0); p.clip(m, () => p.poly(rrect(mx - 14 * u, my - 3 * u, mx + 14 * u, my + 2.5 * u, 1.5 * u), WHITE, 0)); p.poly(m, null, 2.8 * u); break;
    }
  }
};
const armPts = (L: ArmS[]): P2[] => {
  const pts: P2[] = [];
  for (const A of L) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] - 0.19 * UM, A.W[1] - 0.22 * UM], [A.W[0] + 0.19 * UM, A.W[1] + 0.19 * UM]);
  return pts;
};
type Hair = "curly" | "short" | "bun";
const hairOn = (p: Pen, kind: Hair, col: string, a: number) => {
  const hi = mul(col, [1.9, 1.8, 1.7]);
  switch (kind) {
    case "short": p.poly(thru([-0.95 * a, -0.25 * a], [0, -1.22 * a], [0.95 * a, -0.25 * a], 14).concat(thru([0.9 * a, -0.4 * a], [0, -0.82 * a], [-0.9 * a, -0.4 * a], 10)), col, 4.5); break;
    case "bun": p.ell(0, -1.2 * a, 0.3 * a, 0.26 * a, col, 4.5); p.poly(thru([-0.97 * a, -0.15 * a], [0, -1.15 * a], [0.97 * a, -0.15 * a], 14).concat(thru([0.92 * a, -0.35 * a], [0.1 * a, -0.75 * a], [-0.92 * a, -0.35 * a], 10)), col, 4.5); break;
    case "curly": {
      // a full cloud of tight curls over the crown + down the sides (each curl a round bump with a highlight swirl)
      const C: [number, number, number][] = [];
      for (let j = 0; j < 11; j++) { const an = Math.PI * (1.02 + (j / 10) * 0.96); C.push([Math.cos(an) * 0.9 * a, -0.22 * a + Math.sin(an) * 0.98 * a, 0.25]); }
      for (let j = 0; j < 5; j++) C.push([(-0.5 + j * 0.25) * a, -0.86 * a - 0.08 * a * Math.sin(j * 1.3), 0.22]);
      for (const [x, y, r] of C) p.ell(x, y, r * a, r * 0.94 * a, col, 4);
      for (const [x, y, r] of C) p.arc(x - 0.03 * a, y - 0.02 * a, r * 0.5 * a, r * 0.42 * a, 200, 330, 2.6, rgba(hi, 0.8));
      break;
    }
  }
};
const roundGlasses = (p: Pen, a: number, sx: number, ex: number) => {
  for (const sd of [-1, 1]) p.ell(sx + sd * ex, -0.05 * a, 0.23 * a, 0.22 * a, rgba("#e8f6ff", 0.22), 4.2);
  p.stroke(thru([sx - ex + 0.22 * a, -0.08 * a], [sx, -0.14 * a], [sx + ex - 0.22 * a, -0.08 * a], 6), 4, INK);
  for (const sd of [-1, 1]) p.stroke([[sx + sd * (ex + 0.23 * a), -0.1 * a], [sd * 0.95 * a, -0.14 * a]], 3.6, INK);
  for (const sd of [-1, 1]) p.stroke(thru([sx + sd * ex - 0.12 * a, -0.17 * a], [sx + sd * ex - 0.06 * a, -0.2 * a], [sx + sd * ex, -0.2 * a], 5), 2.6, rgba(WHITE, 0.75));
};

// ======================================================================================================================
// SAM
// ======================================================================================================================
const SAM: Look = { skin: NM_PAL.samSkin, pants: NM_PAL.samTrouser, pantsDk: "#3a3a48", shoe: NM_PAL.samShoe, shoeDk: "#b8b4ac", cloth: NM_PAL.samShirt, clothDk: NM_PAL.samShirtDk, cuff: NM_PAL.samShirtDk, sleeveK: 0.82 };
export const S_SC = BEAN_SC * SAM_SC;
type SamS = { pelvis: P2; lean: number; armR: ArmX; armL: ArmX; handR: boolean; lBack: boolean; lHide: boolean; e: Expr; m: CMouth; look: P2; tilt: number; ph: number; hdy: number };
/** Sam's card: facing the camera (his face 3/4 toward BEAN is drawn, not turned) */
export const samCard = (id: number, t: number, C: V3): Card => cardOf(samSoles(id, t), S_SC, C);
/** his RIGHT shoulder pulled in toward his centre (3/4 toward BEAN: the near shoulder) */
const samShR = (B: ReturnType<typeof bodyPts>): P2 => [B.shR[0] + 0.035 * UM, B.shR[1] + 0.004 * UM];
const samState = (id: number, t: number, C: V3, J: Proj): SamS => {
  const f = t * FPS, S = samAt(id, t), loopy = id === 1 || id === 5;
  const br = loopy ? cycSin(f, 1, 0.3) : Math.sin((f / 86.875) * 2 * Math.PI);
  const lean = -0.012 + 0.006 * br, pelvis: P2 = [PELVIS0[0], PELVIS0[1]], B = bodyPts(pelvis, lean);
  const SR = samShR(B), SL = B.shL;
  // ---- the RIGHT arm: rest OUT at his side <-> THE CLASP (the offered hand approaches, then its forearm ends ON the clasp's wrist) ----
  const restR = arm3(J, SR, [SR[0] - 0.16 * UM, SR[1] + 0.25 * UM, 0.12 * UM], [-0.5, 0.3, -1], handP("rest", -1, false), { ex: 0.2 });
  const G = claspGeo(id, t, C);
  let armR = restR, handR = true;
  if (G.c > 0.001) {
    const W3 = J.w3(G.WSw);
    const offer = arm3(J, SR, W3, [-0.55, 1, 0.25], handP("flat", -1, false), { ha: Math.PI / 2 - 0.08 });
    armR = mixLift(J, SR, restR, offer, sm(Math.max(0, Math.min(1, (G.c - 0.15) / (CLASP_ON - 0.15)))));
    handR = false;
  }
  // ---- the LEFT arm: rest OUT at his side (screen-right, short of BEAN) / THE WAVE (palm to the lens, fingers up, beside his head) ----
  // (QA A2) the far arm at rest tucks fully INSIDE his torso silhouette (behind it): no forearm / fingertips at his hip between the two bodies
  const restL = arm3(J, SL, [SL[0] - 0.04 * UM, SL[1] + 0.26 * UM, -0.2 * UM], [-0.2, 0.6, -1], handP("rest", 1, false), { ex: -0.2 });
  const wv = S.wave, wag = 0.32 * Math.sin((f - 124) * 0.62);
  const wave = arm3(J, SL, [SL[0] + 0.2 * UM, SL[1] - 0.14 * UM, 0.1 * UM], [1, 0.7, -0.3], { ...handP("open", 1, true), pt: 0.15 }, { ha: 0.12 + wag });
  const armL = safeT(mixArmS(restL, wave, wv), 1);
  // ---- the face ----
  let e: Expr = "beam", m: CMouth = "grin", look: P2 = [0.45, 0.05];
  const talk = S.talk > 0.5;
  if (id === 1) {
    if (talk) { e = "hi"; m = f < 30 ? "talk" : Math.floor(f / 3) % 2 ? "talk" : "grin"; look = [0.5, 0.0]; }
    if (f >= 152) look = [0.62, 0.02];
  } else if (id === 3) {
    if (S.wait > 0.5) { e = "curious"; m = "smile"; look = [0.55, 0.05]; }
    if (S.delight > 0.5) { e = "jolly"; m = "grin"; look = [0.5, 0.1]; }
  } else if (id === 5) {
    e = S.delight > 0.5 ? "jolly" : "beam"; m = "grin"; look = [0.4, 0.0];
  }
  const hdy = (id === 1 && talk ? (Math.floor(f / 3) % 2 ? -0.004 : 0) : 0) + 0.004 * br;
  return { pelvis, lean, armR: safeT(armR, 1), armL, handR, lBack: wv < 0.3, lHide: wv < 0.002, e, m, look, tilt: 0.05 + 0.01 * br, ph: Math.floor(f / 2) % 2, hdy };
};
const samHeadOf = (s: SamS): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + 0.03 * UM + s.hdy * UM]; };
const drawSam = (p: Pen, s: SamS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  const Lk = SAM, B = bodyPts(s.pelvis, s.lean);
  const legs = legsTo(s.pelvis, [-0.12, 0.1]);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, Lk.pants, Lk.pantsDk); shoe(p, Lg.A, sd, Lk.shoe, Lk.shoeDk); }
  // his LEFT arm is on the FAR side (3/4 toward BEAN): it hangs BEHIND his torso unless it waves
  if (s.lBack && !s.lHide) rlArm(p, dress(s.armL, Lk));
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(Lk.skin, [0.92, 0.82, 0.84]), 4.5);
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tp = torsoPts([0, 0], 1.0, 71);
    p.shadedFill(tp, Lk.cloth, Lk.clothDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => {
      // the camp shirt: an off-centre button line (3/4: toward BEAN), 3 cream buttons, the hem, a soft rim of warm sun
      const bx = 0.03 * UM;
      p.stroke([[bx, -TORSO_RY], [bx + 0.01 * UM, TORSO_RY]], 3, rgba(Lk.clothDk, 0.9));
      for (let i = 0; i < 3; i++) p.ell(bx + 0.018 * UM, -0.55 * TORSO_RY + i * 0.38 * TORSO_RY, 0.011 * UM, 0.011 * UM, "#f4ecd8", 2.2);
      p.stroke(thru([-TORSO_RX, 0.86 * TORSO_RY], [0, 0.98 * TORSO_RY], [TORSO_RX, 0.86 * TORSO_RY], 12), 3, rgba(Lk.clothDk, 0.6));
      for (const sd of [-1, 1]) p.stroke(thru([sd * 0.62 * TORSO_RX, 0.25 * TORSO_RY], [sd * 0.7 * TORSO_RX, 0.5 * TORSO_RY], [sd * 0.6 * TORSO_RX, 0.78 * TORSO_RY], 6), 2.6, rgba(Lk.clothDk, 0.45));
      p.stroke(thru([-0.96 * TORSO_RX, 0.1 * TORSO_RY], [-0.7 * TORSO_RX, -0.75 * TORSO_RY], [0, -TORSO_RY], 10), 6, rgba("#ffe0b0", 0.3));
    });
    p.poly(tp, null, 5);
    for (const sd of [-1, 1]) p.poly([[sd * 0.01 * UM, -TORSO_RY + 0.07 * UM], [sd * 0.075 * UM, -TORSO_RY - 0.005 * UM], [sd * 0.1 * UM, -TORSO_RY + 0.035 * UM], [sd * 0.04 * UM, -TORSO_RY + 0.1 * UM]], mul(Lk.cloth, [1.12, 1.06, 1.04]), 4);
  });
  if (!s.lBack) rlArm(p, dress(s.armL, Lk));
  rlArm(p, dress(s.armR, Lk), s.handR ? "all" : "arm");
  const hc = samHeadOf(s);
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A * 1.02, u = a / 50, sx = 0.12 * a;
    headShape(p, a, Lk.skin, lt, 52);
    face(p, { e: s.e, look: s.look, k: 1 }, a, Lk.skin, 0, { nose: mul(Lk.skin, [0.92, 0.78, 0.74]), skipMouth: true, shift: 0.27 });
    crewMouth(p, s.m, sx + 0.02 * a, 0.47 * a, u);
    roundGlasses(p, a, sx, 0.37 * a * (1 - 0.2 * 0.27));
    hairOn(p, "curly", NM_PAL.samHair, a);
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE WORKER (a tiny BEAN: his nb head) + THE CUE CARD + his REFLECTION
// ======================================================================================================================
const WK: Look = { skin: "#ffdcc0", pants: NM_PAL.jumpsuit, pantsDk: NM_PAL.jumpsuitDk, shoe: "#5a3424", shoeDk: "#2e1a12", cloth: NM_PAL.jumpsuit, clothDk: NM_PAL.jumpsuitDk, cuff: NM_PAL.jumpsuitDk, sleeveK: 0.7 };
export const W_SC = BEAN_SC * WORKER_SC;
type WkS = {
  pelvis: P2; lean: number; legs: [LegS, LegS]; armR: ArmX; armL: ArmX; head: NbHeadS; tilt: number; hdy: number; beam: number;
  card: { c: P2; k: number; one: boolean } | null; ticket: P2 | null; muffs: number; muffFly: number; ph: number;
};
const CARD_W = 0.44 * UM, CARD_H = 0.3 * UM;
const wkHeadOf = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
const workerState = (id: number, t: number, J: Proj): WkS => {
  const f = t * FPS, K = brainAt(id, t), ph = Math.floor(f / 2) % 2;
  // the body: the bounce on his toes (the deli line: a 2-drawing jitter), the trot hop, the gulp dip, the startle hop
  const trotting = id === 2 && f >= 284 && f < 300, tph = Math.floor((f - 284) / 3) % 2;
  const jit = id === 2 && f >= 302 ? K.jitter : 0, eager = id === 2 && f < 284 ? Math.abs(Math.sin(f * 0.42)) : 0;
  const hop = 0.012 * (jit > 0 ? 1 : 0) + 0.018 * eager + (trotting ? 0.03 * (tph ? 1 : 0.3) : 0) + 0.04 * K.startle + (id === 4 ? 0.025 * Math.abs(Math.sin((f - 558) * 0.5)) * K.cheer : 0);
  const lean = (trotting ? -0.08 : 0) + 0.02 * K.punch - 0.04 * K.startle;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM], B = bodyPts(pelvis, lean);
  const legs = trotting ? legsTo(pelvis, tph ? [-0.17, 0.06] : [-0.08, 0.16], tph ? [0.08, 0] : [0, 0.08]) : legsTo(pelvis, [-0.11, 0.1], [0.012 * (jit > 0 ? 1 : 0), 0.012 * (jit > 0 ? 1 : 0)]);
  const hdy = 0.02 * wob(f, 326, 1, 5) * (id === 2 ? 1 : 0);
  // the head (BEAN's face): eager rehearsing / the gulp / the startle / the cheer
  const h = headDefaultsNB(-2.3, ph);
  h.look = [0.15, -0.1]; h.brow = [-8, -10]; h.mouth = "smile";
  let beam = 0;
  if (id === 2) {
    h.mouth = K.mouth > 0.7 ? "ooh" : "smile";
    if (K.punch > 0.3) { beam = 1; h.brow = [-16, -18]; h.bulge = 0.2; }
    if (f >= 302) { h.look = [-0.35, -0.55]; h.brow = [-14, 4]; h.sweat = 0.6; }
    if (K.gulp > 0.15) { h.bulge = 0.5 * K.gulp; h.R = IRIS_N * 0.8; h.mouth = "tight"; h.brow = [-20, -14]; }
    if (f >= 380) { h.look = [0.2, 0.1]; h.sweat = 0.4; }
  } else if (id === 4) {
    h.mouth = "ooh"; h.bulge = 0.6 * Math.max(K.startle, f < 556 ? 0.6 : 0); h.R = IRIS_N * 0.75; h.brow = [-22, -22]; h.hairUp = 0.6 * Math.max(K.startle, 0.3);
    h.look = [0.6, -0.1];
    if (f >= 556) { beam = 1; h.top = 0.06; h.bulge = 0; h.R = IRIS_N; h.brow = [-14, -16]; h.hairUp = 0; h.look = [0, 0]; h.blush = 0.5; }
  }
  const sideS = (sd: -1 | 1) => (sd < 0 ? B.shR : B.shL);
  const rest = (sd: -1 | 1): ArmX => { const S = sideS(sd); return arm3(J, S, [S[0] + sd * 0.12 * UM, S[1] + 0.3 * UM, 0.12 * UM], [sd * 0.4, 0.3, -1], handP("rest", sd, false), { ex: -sd * 0.15 }); };
  let armR = rest(-1), armL = rest(1), card: WkS["card"] = null, ticket: P2 | null = null;
  if (id === 2) {
    // THE CUE CARD at CHEST height (both hands on its outer edges; punched toward the lens ON "own name")
    const pz = (0.16 + 0.24 * K.punch) * UM, cy = B.torso[1] - (0.12 + 0.04 * K.punch) * UM;
    const inLine = f >= 300, cx = B.torso[0] + (inLine ? -0.06 * UM : 0);
    const kc = J.k(pz), cc: P2 = J.pr([cx, cy, pz]);
    const grip = (sd: -1 | 1): ArmX => armOnto(J, sideS(sd), [cc[0] + sd * (CARD_W / 2 - 0.012 * UM) * kc, cc[1] + 0.03 * UM * kc], pz, [0, -PALM_C], sd * 0.32, handP("grip", sd, false), [sd, 0.5, -0.3]);
    armR = grip(-1);
    armL = inLine ? arm3(J, B.shL, [B.shL[0] + 0.17 * UM, B.shL[1] + 0.16 * UM, 0.16 * UM], [1, 0.6, -0.3], handP("grip", 1, false), { ha: 0.25 }) : grip(1);
    if (f >= 296 && f < 304) armL = mixArmS(grip(1), armL, ramp(f, 296, 8));
    card = { c: cc, k: kc, one: inLine };
    if (K.ticket > 0.02) { const P = palmOf(armL); ticket = [P[0] + 0.01 * UM, P[1] - 0.045 * UM]; }
  } else if (id === 4) {
    // the startle (arms flung OUT, open palms) -> THE CHEER (both open palms UP + OUT at his sides)
    const startle = (sd: -1 | 1): ArmX => { const S = sideS(sd); return arm3(J, S, [S[0] + sd * 0.24 * UM, S[1] + 0.04 * UM, 0.14 * UM], [sd, 0.5, -0.3], { ...handP("open", sd, true), pt: 0.25 }, { ha: sd * 0.7 }); };
    const cheer = (sd: -1 | 1): ArmX => { const S = sideS(sd), w = Math.sin((f - 557) * 0.55) * 0.025; return arm3(J, S, [S[0] + sd * 0.15 * UM, S[1] - (0.13 + w) * UM, 0.14 * UM], [sd, 0.2, -0.5], { ...handP("open", sd, true), pt: 0.3 }, { ha: sd * 0.45 }); };
    const st = Math.min(1, 1.2 * ramp(f, 541, 3));
    armR = safeT(mixArmS(mixArmS(rest(-1), startle(-1), st), cheer(-1), K.cheer), 1);
    armL = safeT(mixArmS(mixArmS(rest(1), startle(1), st), cheer(1), K.cheer), 1);
  }
  const muffFly = id === 4 ? 1 - K.muffs : 0;
  return { pelvis, lean, legs, armR, armL, head: h, tilt: 0.04 * jit + (eager > 0 ? 0.02 * Math.sin(f * 0.21) : 0), hdy, beam, card, ticket, muffs: id === 4 ? (f < 547 ? 1 : 0) : K.muffs, muffFly, ph };
};
/** THE FLUFFY PINK EARMUFFS (head-local, B_A units): a pink band over the hair + two fluffy round cups over the ears; fly 0..1 = popped off
 *  (they shoot up + out, spinning, shrinking: never a 1-frame vanish) */
const earmuffs = (p: Pen, fly: number, ph: number) => {
  const a = B_A, u = sm(fly), k = 1 - sm((fly - 0.45) / 0.55);
  if (k < 0.02) return;
  local(p, 0, -1.6 * a * u, 0, () => {
    const band = thru([-1.0 * a, -0.05 * a], [0, -1.42 * a], [1.0 * a, -0.05 * a], 18);
    p.stroke(band, 0.13 * a + 10, INK); p.stroke(band, 0.13 * a, NM_PAL.muffs);
    p.stroke(band.slice(3, 15).map(([x, y]) => [x, y - 0.03 * a] as P2), 0.035 * a, rgba(WHITE, 0.5));
    for (const sd of [-1, 1]) local(p, sd * (1.0 * a + 0.5 * a * u), 0.06 * a, sd * 2.2 * u, () => {
      const fz = puffPts(0, 0, 0.3 * a, 0.33 * a, 11, sd > 0 ? 7 : 9, 1.12);
      p.poly(fz, NM_PAL.muffs, 5);
      p.poly(puffPts(-0.04 * a, -0.05 * a, 0.17 * a, 0.19 * a, 8, 3, 1.1), mul(NM_PAL.muffs, [1.06, 1.1, 1.08]), 0);
      p.ell(-0.1 * a, -0.14 * a, 0.07 * a, 0.045 * a, rgba(WHITE, 0.6), 0, 0, 360, -0.5);
      for (let j = 0; j < 4; j++) p.arc(Math.cos(j * 1.6 + ph) * 0.18 * a, Math.sin(j * 1.6) * 0.2 * a, 0.05 * a, 0.04 * a, 200, 340, 2.4, rgba(NM_PAL.muffsDk, 0.7));
    }, k);
  });
};
/** THE CUE CARD (centred c, scale k): cream, a bold ink frame, "I'M BEAN!" on two lines; back = its blank back (the reflection) */
const cueCard = (p: Pen, c: P2, k: number, back: boolean, one: boolean) => local(p, c[0], c[1], one ? -0.06 : 0, () => {
  const w = CARD_W, h = CARD_H, r = 0.02 * UM;
  p.poly(rrect(-w / 2 + 5, -h / 2 + 7, w / 2 + 5, h / 2 + 7, r), rgba(INK, 0.2), 0);
  p.poly(rrect(-w / 2, -h / 2, w / 2, h / 2, r), back ? "#e8dcc8" : NM_PAL.card, 5.5);
  if (back) { p.stroke([[-w * 0.3, -h * 0.1], [w * 0.3, -h * 0.1]], 3, rgba("#b8a888", 0.6)); return; }
  const g = p.g, px = h * 0.34;
  g.save(); g.font = `900 ${px}px 'Inter Display', 'Inter', Arial, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle";
  for (const [i, y] of [[0, -h * 0.2], [1, h * 0.22]] as [number, number][]) {
    const txt = "I'M BEAN!", tw = g.measureText(txt).width, sc = Math.min(1, (w * 0.86) / tw);
    g.save(); g.translate(0, y); g.scale(sc, 1);
    g.fillStyle = i ? NM_PAL.cardInk : "#e04a3a"; g.fillText(txt, 0, 0);
    g.restore();
  }
  g.restore();
  p.stroke([[-w * 0.42, 0.01 * h], [w * 0.42, 0.01 * h]], 2.4, rgba(INK, 0.2));
}, k);
/** the TICKET (a small blank paper stub with a torn edge) in his LEFT hand */
const ticketDraw = (p: Pen, c: P2) => local(p, c[0], c[1], 0.12, () => {
  const w = 0.075 * UM, h = 0.05 * UM;
  const T: P2[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], ...Array.from({ length: 6 }, (_, i) => [w / 2 - (i + 1) * (w / 6), h / 2 + (i % 2 ? 0 : 4)] as P2)];
  p.poly(T, NM_PAL.ticket, 3.6);
  p.stroke([[-w * 0.3, -h * 0.1], [w * 0.25, -h * 0.1]], 3, rgba("#e0303a", 0.8));
  p.stroke([[-w * 0.3, h * 0.15], [w * 0.1, h * 0.15]], 2.4, rgba(INK, 0.3));
});
const drawWorker = (p: Pen, s: WkS, lt: number, back = false) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  for (const [Lg, sd] of [[s.legs[1], 1], [s.legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, WK.pants, WK.pantsDk); shoe(p, Lg.A, sd, WK.shoe, WK.shoeDk); }
  const B = bodyPts(s.pelvis, s.lean);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(WK.skin, [0.92, 0.82, 0.84]), 4.5);
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tp = torsoPts([0, 0], 1.06, 41);
    p.shadedFill(tp, WK.cloth, WK.clothDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => {
      p.stroke([[0, -TORSO_RY], [0, TORSO_RY]], 3.4, rgba(WK.clothDk, 0.95));
      p.ell(0, -TORSO_RY + 0.09 * UM, 0.012 * UM, 0.018 * UM, "#c8c8d0", 2.5);
      p.poly(rrect(0.05 * UM, -0.08 * UM, 0.15 * UM, 0.02 * UM, 4), mul(WK.cloth, [0.92, 0.92, 0.92]), 3.5);
      p.poly(rrect(-TORSO_RX, 0.2 * UM, TORSO_RX, 0.25 * UM, 0), WK.clothDk, 3);
    });
    p.poly(tp, null, 5);
    for (const sd of [-1, 1]) p.poly([[sd * 0.004 * UM, -TORSO_RY + 0.07 * UM], [sd * 0.08 * UM, -TORSO_RY], [sd * 0.095 * UM, -TORSO_RY + 0.04 * UM], [sd * 0.035 * UM, -TORSO_RY + 0.1 * UM]], mul(WK.cloth, [1.05, 1.03, 1.02]), 4);
  });
  const hc = wkHeadOf(s);
  const h: NbHeadS = s.beam > 0.5 ? { ...s.head, mouthS: 0.0001 } : s.head;
  rlHead(p, h, hc, 0, s.tilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.tilt, () => {
    if (s.beam > 0.5) drawXMouth(p, { kind: "beam", k: 1 });
    if (s.muffs > 0.01) earmuffs(p, s.muffFly, s.ph);
  }, HEAD_K);
  // the arms over the body; the card between the arms and the hands (the fingers wrap its edges)
  rlArm(p, dress(s.armR, WK), "arm"); rlArm(p, dress(s.armL, WK), "arm");
  if (s.card) cueCard(p, s.card.c, s.card.k, back, s.card.one);
  if (s.ticket) ticketDraw(p, s.ticket);
  rlArm(p, dress(s.armR, WK), "hand"); rlArm(p, dress(s.armL, WK), "hand");
  p.ol = olS;
};
const wkBB = (s: WkS): [number, number, number, number] => {
  const hc = wkHeadOf(s), a = 1.6 * HEAD_K * B_A;
  const pts: P2[] = [[hc[0], hc[1] - 1.1 * a - (s.muffFly > 0 ? 1.8 * a : 0)], [hc[0] - 1.25 * a - (s.muffFly > 0 ? a : 0), hc[1]], [hc[0] + 1.25 * a + (s.muffFly > 0 ? a : 0), hc[1]], [300 - 0.42 * UM, 1000], [300 + 0.42 * UM, 1000], ...armPts([s.armR, s.armL])];
  if (s.card) pts.push([s.card.c[0] - CARD_W * s.card.k, s.card.c[1] - CARD_H * s.card.k], [s.card.c[0] + CARD_W * s.card.k, s.card.c[1] + CARD_H * s.card.k]);
  return bbOf(pts, 0.06 * UM);
};
const wkKey = (s: WkS) => fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL) });

// ======================================================================================================================
// THE GUESTS
// ======================================================================================================================
type GLook = Look & { hair: Hair; hairCol: string; stripes: boolean; dressK: boolean; seed: number };
const GUESTS: GLook[] = [
  { skin: "#e8b08a", pants: "#3a4a6a", pantsDk: "#22304a", shoe: "#f4f0e8", shoeDk: "#b8b4ac", cloth: "#5a8ad8", clothDk: "#3a5aa8", cuff: "#3a5aa8", sleeveK: 0.5, hair: "short", hairCol: "#3a2418", stripes: true, dressK: false, seed: 11 },
  { skin: "#ffd8b8", pants: "#ffd8b8", pantsDk: "#e0a888", shoe: "#c8402a", shoeDk: "#7a2418", cloth: "#ffd23a", clothDk: "#c89a1a", cuff: "#c89a1a", sleeveK: 0.4, hair: "bun", hairCol: "#8a4a2a", stripes: false, dressK: true, seed: 14 },
];
const G_SC = BEAN_SC * 0.95;
type GS = { i: number; pelvis: P2; lean: number; armR: ArmX; armL: ArmX; look: P2; tilt: number; m: CMouth };
const guestState = (t: number, i: number, J: Proj): GS => {
  const f = t * FPS, nod = cycSin(f, 2, i * 0.37);
  const lean = 0.012 * nod * (i ? -1 : 1), pelvis: P2 = [PELVIS0[0], PELVIS0[1]], B = bodyPts(pelvis, lean);
  const restR = arm3(J, B.shR, [B.shR[0] - 0.12 * UM, B.shR[1] + 0.3 * UM, 0.12 * UM], [-0.4, 0.3, -1], handP("rest", -1, false), { ex: 0.15 });
  // the paper cup at CHEST height in the LEFT hand (out at the side)
  const cupL = arm3(J, B.shL, [B.shL[0] + 0.13 * UM, B.shL[1] + 0.17 * UM, 0.15 * UM], [1, 0.6, -0.3], handP("grip", 1, false), { ha: 0.1 });
  const talk = (cyc(f, 2) < 0.5) === (i === 0);
  return { i, pelvis, lean, armR: restR, armL: cupL, look: [i ? 0.6 : -0.6, 0.1], tilt: 0.05 * nod, m: talk ? "talk" : "smile" };
};
const drawGuest = (p: Pen, s: GS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const Lk = GUESTS[s.i], B = bodyPts(s.pelvis, s.lean);
  const legs = legsTo(s.pelvis, [-0.11, 0.1]);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, Lk.pants, Lk.pantsDk); shoe(p, Lg.A, sd, Lk.shoe, Lk.shoeDk); }
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(Lk.skin, [0.92, 0.82, 0.84]), 4.5);
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tp = torsoPts([0, 0], 0.98, Lk.seed);
    if (Lk.dressK) p.poly([[-0.2 * UM, 0.1 * UM], [0.2 * UM, 0.1 * UM], [0.3 * UM, 0.44 * UM], [-0.3 * UM, 0.44 * UM]], Lk.cloth, 4.5);
    p.shadedFill(tp, Lk.cloth, Lk.clothDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => { if (Lk.stripes) for (let j = -3; j <= 3; j++) p.stroke([[-TORSO_RX, j * 0.075 * UM], [TORSO_RX, j * 0.075 * UM]], 0.03 * UM, rgba(WHITE, 0.85)); else for (let j = 0; j < 8; j++) p.dot(-0.12 * UM + (j % 4) * 0.08 * UM, -0.05 * UM + Math.floor(j / 4) * 0.12 * UM, 5, rgba(WHITE, 0.8)); });
    p.poly(tp, null, 5);
  });
  rlArm(p, dress(s.armR, Lk));
  // the cup (white paper, a red band) held in the left grip, the fingers over it
  const A = s.armL, P = palmOf(A);
  rlArm(p, dress(A, Lk), "arm");
  local(p, P[0], P[1] - 0.03 * UM, 0, () => { const w = 0.035 * UM, hh = 0.1 * UM; p.poly([[-w, -hh / 2], [w, -hh / 2], [w * 0.75, hh / 2], [-w * 0.75, hh / 2]], WHITE, 3.5); p.poly([[-w * 0.95, -hh * 0.15], [w * 0.95, -hh * 0.15], [w * 0.9, hh * 0.05], [-w * 0.9, hh * 0.05]], "#e8404a", 0); });
  rlArm(p, dress(A, Lk), "hand");
  const hc: P2 = [B.head[0], B.head[1] + 0.03 * UM];
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A, u = a / 50;
    headShape(p, a, Lk.skin, lt, Lk.seed);
    face(p, { e: "beam", look: s.look, k: 1 }, a, Lk.skin, 0, { nose: mul(Lk.skin, [1.0, 0.8, 0.76]), skipMouth: true });
    crewMouth(p, s.m, 0, 0.45 * a, u);
    hairOn(p, Lk.hair, Lk.hairCol, a);
  });
  p.ol = olS;
};

// ======================================================================================================================
// exports
// ======================================================================================================================
/** the head centre (world) of a supporting character */
export const nmCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "worker") { const O = workerSoles(id, t), C: V3 = [O[0], O[1] + 1.0, O[2] + 3], K = cardOf(O, W_SC, C), J = projector(K, C), s = workerState(id, t, J); return unitW(K, wkHeadOf(s)); }
  if (who === "sam") { const O = samSoles(id, t), C: V3 = [O[0] + 0.4, O[1] + 1.25, O[2] + 3], K = cardOf(O, S_SC, C), J = projector(K, C), s = samState(id, t, C, J); return unitW(K, samHeadOf(s)); }
  const i = Number(who.replace("guest", "")) || 0;
  return at(guestSoles(id, t, i), 0, 1.25 * 0.95, 0.02);
};
/** (cast.ts THE CLASP card) Sam's right arm (its card + the arm: the offered hand is drawn on the clasp card) */
export const samRightArm = (id: number, t: number, C: V3): { Ks: Card; A: ArmX } => {
  const Ks = samCard(id, t, C), J = projector(Ks, C);
  return { Ks, A: samState(id, t, C, J).armR };
};
/** (fx) the worker's head + chest (world) + his head radius (m) */
export const workerPts = (id: number, t: number, C: V3): { head: V3; chest: V3; r: number } => {
  const O = workerSoles(id, t), K = cardOf(O, W_SC, C), J = projector(K, C), s = workerState(id, t, J), B = bodyPts(s.pelvis, s.lean);
  return { head: unitW(K, wkHeadOf(s)), chest: unitW(K, B.torso), r: 0.25 * WORKER_SC };
};
export const nmChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  const P = out.places, lt = -2.3, f = t * FPS;
  if (id === 2 || id === 4) {
    const O = workerSoles(id, t), K = cardOf(O, W_SC, C), J = projector(K, C), s = workerState(id, t, J);
    windowed(P, B, `nmWorker|${id}|${wkKey(s)}`, K, wkBB(s), (p) => drawWorker(p, s, lt), { shadow: true, cap: 1280 });
    blob(out, O[0], O[1], O[2], WORKER_SC, 0.6);
    // HIS REFLECTION in the dressing mirror (shot 2 while he is near it): mirrored about the glass plane, cooler + dimmer, the card's back
    if (id === 2 && f < 304) {
      const gz = HEAD[2] + MIRROR_C[2], Or: V3 = [O[0], O[1], 2 * gz - O[2]], Kr0 = cardOf(Or, W_SC, C);
      const n: V3 = [Math.sin(Kr0.yaw), 0, Math.cos(Kr0.yaw)], Gc: V3 = [HEAD[0] + MIRROR_C[0], MIRROR_C[1], gz];
      const dX = n[0] * (C[0] - Gc[0]) + n[2] * (C[2] - Gc[2]), Kr = nearer(Kr0, C, Math.max(0.01, cardDist(Kr0, C) - dX + 0.035));
      const Jr = projector(Kr, C), sr = workerState(id, t, Jr);
      const hw = MIRROR_W / 2 - 0.04, hh = MIRROR_H / 2 - 0.04;
      const glass: P2[] = [[-hw, hh], [hw, hh], [hw, -hh], [-hw, -hh]].map(([x, y]) => worldU(Kr, [Gc[0] + x, Gc[1] + y, gz], C));
      const bb = wkBB(sr), m: [number, number, number, number] = [600 - bb[2], bb[1], 600 - bb[0], bb[3]];
      windowed(P, B, `nmWkRefl|${wkKey(sr)}|${glass.map((q) => q.map(Math.round).join(",")).join(";")}`, Kr, m, (p) => {
        p.clip(glass, () => {
          const g = p.g; g.save(); g.translate(600, 0); g.scale(-1, 1);
          drawWorker(p, sr, lt, true);
          g.restore();
          g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(120,150,210,0.32)"; g.fillRect(-2000, -2000, 5000, 5000); g.restore();
        });
      }, { shadow: false, cap: 1024 });
    }
    return;
  }
  // SAM (party shots)
  const Ks = samCard(id, t, C), Js = projector(Ks, C), s = samState(id, t, C, Js);
  const hc = samHeadOf(s), a = HEAD_A * 1.02;
  const pts: P2[] = [[hc[0], hc[1] - 1.45 * a], [hc[0] - 1.4 * a, hc[1]], [hc[0] + 1.4 * a, hc[1]], [300 - 0.36 * UM, 1000], [300 + 0.36 * UM, 1000], ...armPts([s.armR, s.armL])];
  windowed(P, B, `nmSam|${id}|${fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL) })}`, Ks, bbOf(pts, 0.06 * UM), (p) => drawSam(p, s, lt), { shadow: true, cap: 2048 });
  blob(out, Ks.O[0], Ks.O[1], Ks.O[2], SAM_SC, 0.75);
  // THE GUESTS (far back: never on a sight line behind BEAN / Sam; drawn small)
  GUEST_L.forEach((_, i) => {
    const O = guestSoles(id, t, i), K = cardOf(O, G_SC, C), J = projector(K, C), g = guestState(t, i, J), Bp = bodyPts(g.pelvis, g.lean);
    const pp: P2[] = [[Bp.head[0], Bp.head[1] - 1.6 * HEAD_A], [Bp.head[0] - 1.4 * HEAD_A, Bp.head[1]], [Bp.head[0] + 1.4 * HEAD_A, Bp.head[1]], [300 - 0.36 * UM, 1000], [300 + 0.36 * UM, 1000], ...armPts([g.armR, g.armL])];
    windowed(P, B, `nmGuest|${i}|${fkey({ ...g, armR: armKey(g.armR), armL: armKey(g.armL) })}`, K, bbOf(pp, 0.06 * UM), (p) => drawGuest(p, g, lt), { shadow: true, cap: 512 });
    blob(out, O[0], O[1], O[2], 0.95, 0.6);
  });
};
