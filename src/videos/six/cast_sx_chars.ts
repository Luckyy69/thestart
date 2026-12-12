// OWNER: agent c (cast). The supporting characters of "Foot Six" (window cards, shot 2: THE BRAIN), built from the smell FINAL crew recipe
// (BEAN's skeleton in card units, the SAME 3D-solved arms + THE ONE finger-level hand via rlArm, in their own skins + sleeves). Every hand
// sits ON its grip point; never a single finger; arms never cross; faces never cropped.
//   THE PUPPETEER (2; puppeteerSoles on the gantry, PUPPET_SC): a small old bean: a wild white hair tuft + side puffs round a bald dome, a BIG
//     bushy white mustache that hides his mouth (it wiggles: secondary life), bushy white brows, a burgundy waistcoat over a white shirt
//     with ROLLED sleeves, a pocket-watch chain. His RIGHT fist GRIPS the RED "R" bar (barAt "R".grip: EXACTLY), his LEFT the BLUE "L" bar
//     (no crossing: R bar = screen-left = his right hand). He LEANS over the rail toward the bars (his shoulders solved 0.2 m forward of his
//     card), and his ARMS are drawn on their own card just IN FRONT of the bars (an exact homothety of his body card), so the fists close
//     OVER the bars (QA: the gripping hand draws in front of what it grips). Face beats change behind a BLINK (never a one-frame face swap):
//     busy + proud looking down at the marionette (346) -> the CLICK startle (360) -> glances along the hand string (373) + the foot string
//     (383) -> THE STRAIN (395-424: squeezed eyes, gritted teeth under the mustache, shudder) -> the sheepish shrug at the lens (426-448).
//   THE MARIONETTE (2; marionetteSoles on the stage, MARI_SC): a wooden mini-BEAN on its tiny chair: the striped tee, a painted wooden face
//     (dot eyes, rosy cheeks, a red nose ball, painted messy hair), round PEG joints, wooden MITTS (no fingers), yellow striped socks. Its
//     RIGHT mitt + RIGHT foot sit EXACTLY on marionetteAt.handR / footR (they circle TOGETHER: the gag), its left mitt on handL (the free
//     wave in the pause), its left foot dangling at footL. Limbs solved in 3D world metres at its own (scaled) fixed lengths. A painted "o"
//     mouth on the CLICK; the head bobs a touch with the strings.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import { V3, FPS, SX_PAL, PUPPET_SC, MARI_SC, puppeteerSoles, marionetteSoles, brainAt, barAt, marionetteAt, cycSin, keys } from "./story";
import { CamB, cardOf, unitW, nearer, cardDist, Card } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, Expr, puffPts, glow } from "./cast_kit";
import { TEE, STRIPE } from "./cast_bean";
import { UM, mU, handP, rlArm, BEAN_SC, PALM_C, solveArm, ik3, V3u, LEG_W } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { fkey, sm, ArmX, armKey, windowed, projector, Proj, BB, bbOf, rotH } from "./cast_tn_kit";
import { torso } from "./cast_bean";

const F = (t: number) => Math.round(t * FPS);
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];

// ======================================================================================================================
// THE PUPPETEER
// ======================================================================================================================
const PUP = { skin: "#f6c6a4", shirt: SX_PAL.shirt, shirtDk: "#d8cfc4", vest: SX_PAL.waistcoat, vestDk: SX_PAL.waistcoatDk, pants: "#4a3a50", shoe: "#3a2420", hair: SX_PAL.puppetHair, stache: SX_PAL.mustache };
const P_SC = BEAN_SC * PUPPET_SC;
const HEAD_A = 0.235 * UM;
/** his shoulders lean this far toward the bars (card-local units, + = toward the lens) */
const LEANZ = 0.2 * UM;
/** the arm card's plane: this far (m) in front of the bars' plane */
const ARM_FRONT = 0.07;
type PupS = { pelvis: P2; shY: number; headDy: number; tilt: number; armR: ArmX; armL: ArmX; e: Expr; look: P2; lid: number; brow: number; knit: number; stache: number; mouth: "none" | "grit" | "crooked"; ph: number; sway: number };
/** an arm whose fist (palm centre) lands ON the card-local point W3 with the SHOULDER at depth sz (the lean) */
const leanArm = (J: Proj, S2: P2, sz: number, P: V3u, ha: number, sd: -1 | 1, pole: V3u): ArmX => {
  const H = handP("grip", sd, false), hk = J.k(P[2]), r = rotH([0, -PALM_C], ha), W2: P2 = [P[0] - hk * r[0], P[1] - hk * r[1]], Wt = J.un(W2, P[2]);
  const S: V3u = [S2[0], S2[1], sz], [E, W] = solveArm(S, Wt as V3u, pole), pS = J.pr(S), pE = J.pr(E), pW = J.pr(W);
  return { S: [pS[0], pS[1], sz], E: [pE[0], pE[1], E[2]], W: [pW[0], pW[1], W[2]], H, ha, hk: J.k(W[2]), skin: PUP.skin, cloth: PUP.shirt, stripe: PUP.shirtDk, sleeveK: 0.88 };
};
/** the face beats (expression swaps hide behind a 3-frame blink) */
const PUP_FACE: [number, Expr][] = [[346, "intent"], [351, "proud"], [360, "startle"], [369, "curious"], [394, "strain2"], [426, "sheepish"]];
const pupState = (id: number, t: number, J: Proj): PupS => {
  const f = t * FPS, Bn = brainAt(id, t);
  let e: Expr = PUP_FACE[0][1], lid = 0;
  for (const [fs, ex] of PUP_FACE) { if (f >= fs) e = ex; if (fs > 346 && Math.abs(f - fs) <= 1.01) lid = 1; }
  // the eyes: down at the marionette (busy), the lens (startle), along the hand string (373) then the foot string (383), squeezed, sideways
  const lk = keys(f, [[346, 0, 0.62], [357, 0, 0.62], [360, 0, 0.1], [367, 0, 0.1], [370, -0.45, 0.5], [378, -0.45, 0.5], [381, -0.15, 0.72], [392, -0.15, 0.72], [426, 0, 0.3], [432, -0.6, 0.1], [440, 0.1, 0]]);
  const sway = Math.sin(2 * Math.PI * (Bn.turnR + 0.15)) * (1 - Bn.strain) * (1 - Bn.sheepish);
  const shake = Bn.strain * (0.6 * Bn.strainPh + 0.4 * Math.sin(f * 2.3));
  const pelvis: P2 = [PELVIS0[0] + (0.012 * sway + 0.006 * shake) * UM, PELVIS0[1]];
  const shY = -0.035 * UM * Bn.sheepish - 0.01 * UM * Bn.strain;
  const B = bodyPts(pelvis, 0), sR: P2 = [B.shR[0], B.shR[1] + shY], sL: P2 = [B.shL[0], B.shL[1] + shY];
  const gR = J.w3(barAt(id, t, "R").grip) as V3u, gL = J.w3(barAt(id, t, "L").grip) as V3u;
  const armR = leanArm(J, sR, LEANZ, gR, -0.18 - 0.1 * Bn.strain, -1, [-1, 0.6, -0.5]);
  const armL = leanArm(J, sL, LEANZ, gL, 0.18 + 0.4 * barAt(id, t, "L").ang, 1, [1, 0.6, -0.5]);
  const brow = keys(f, [[346, 0], [357, 0], [360, -1], [366, -0.6], [392, -0.3], [395, 0.2], [424, 0.2], [430, -1]])[0];
  const knit = Bn.strain;
  const stache = Math.sin(f * 0.35) * 0.5 + 0.5 * cycSin(f, 2);
  const mouth = Bn.strain > 0.3 ? "grit" : Bn.sheepish > 0.3 ? "crooked" : "none";
  return { pelvis, shY, headDy: 0.02 * UM * Bn.sheepish + 0.012 * UM * (1 - Bn.sheepish) * (1 - Bn.strain), tilt: 0.1 * Bn.sheepish - 0.05 * (1 - Bn.sheepish) + 0.03 * shake, armR, armL, e, look: [lk[0], lk[1]], lid, brow, knit, stache, mouth, ph: Math.floor(f / 2) % 2, sway };
};
const pupHead = (pelvis: P2, s: PupS): P2 => { const B = bodyPts(pelvis, 0); return [B.head[0], B.head[1] + 0.05 * UM + s.headDy + s.shY * 0.6]; };
/** the old man's head: ears, the dome, the face (brows drawn as bushy white tufts), the mustache, the wild hair */
const pupHeadDraw = (p: Pen, s: PupS, lt: number) => {
  const a = HEAD_A, skin = PUP.skin;
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.17 * a, 0.23 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  // the side hair puffs (behind the head outline: over the ears' tops)
  for (const sd of [-1, 1]) p.poly(puffPts(sd * 0.92 * a, -0.28 * a, 0.26 * a, 0.3 * a, 6, 11 + sd, 1.16), PUP.hair, 4.5);
  const hp = blobPts(0, 0, headBlob(47, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.clip(hp, () => { for (const sd of [-1, 1]) glow(p, sd * 0.55 * a, 0.3 * a, 0.25 * a, "#ff7a8a", 0.35); });
  p.inkRing(hp, 5.4, 7, 0.4);
  // the dome's shine + two age wrinkles
  p.ell(-0.3 * a, -0.62 * a, 0.2 * a, 0.09 * a, rgba(WHITE, 0.45), 0, 0, 360, -0.4);
  for (const y of [-0.5, -0.42]) p.stroke(thru([-0.25 * a, y * a], [0, (y - 0.03) * a], [0.25 * a, y * a], 8), 2.6, rgba(INK, 0.35));
  face(p, { e: s.e, look: s.look, k: 1 }, a, skin, s.lid, { noBrow: true, nose: mul(skin, [1.0, 0.74, 0.7]) });
  // the BUSHY WHITE BROWS: raised (brow -1) / knitted (knit 1) continuously
  for (const sd of [-1, 1]) {
    const x = sd * 0.37 * a, y = -0.36 * a + s.brow * 0.12 * a + s.knit * 0.05 * a, rot = sd * (0.12 - 0.35 * s.knit + 0.1 * Math.min(0, s.brow));
    local(p, x, y, rot, () => p.poly(puffPts(0, 0, 0.2 * a, 0.09 * a, 5, 21 + sd, 1.2), PUP.hair, 4));
  }
  // the mouth peeking under the mustache: gritted teeth (strain) / a crooked sheepish grin
  if (s.mouth === "grit") { p.poly(rrect(-0.22 * a, 0.42 * a, 0.22 * a, 0.56 * a, 6), WHITE, 4); for (const x of [-0.11, 0, 0.11]) p.stroke([[x * a, 0.43 * a], [x * a, 0.55 * a]], 2.4, rgba(INK, 0.7)); p.stroke([[-0.21 * a, 0.49 * a], [0.21 * a, 0.49 * a]], 2.4, rgba(INK, 0.6)); }
  if (s.mouth === "crooked") p.stroke(thru([-0.2 * a, 0.5 * a], [0.02 * a, 0.56 * a], [0.24 * a, 0.42 * a], 8), 5.5, INK);
  // THE MUSTACHE: two big bushy wings under the nose (a slow wiggle)
  local(p, 0, 0.36 * a, 0, () => {
    for (const sd of [-1, 1]) local(p, sd * 0.25 * a, 0, sd * (0.18 + 0.05 * s.stache), () => p.poly(puffPts(0, 0, 0.3 * a, 0.14 * a, 6, 31 + sd, 1.18), PUP.stache, 4.5));
    p.ell(0, -0.02 * a, 0.12 * a, 0.09 * a, PUP.stache, 0);
    for (const sd of [-1, 1]) p.stroke(thru([sd * 0.08 * a, 0.0], [sd * 0.25 * a, 0.05 * a], [sd * 0.42 * a, 0.02 * a], 6), 2.2, rgba("#b8b0a8", 0.8));
  });
  // the wild hair TUFT on top
  p.poly(puffPts(0.05 * a, -0.98 * a, 0.26 * a, 0.2 * a, 7, 5, 1.3), PUP.hair, 4.5);
};
const pupBody = (p: Pen, s: PupS, lt: number) => {
  const B = bodyPts(s.pelvis, 0), tc = B.torso;
  p.g.lineCap = "round";
  // the legs (straight, standing on the gantry) + shoes
  for (const sd of [-1, 1]) {
    const H: P2 = [s.pelvis[0] + sd * 0.09 * UM, s.pelvis[1]], A: P2 = [300 + sd * 0.1 * UM, 975 - 0.07 * UM];
    p.stroke([H, A], LEG_W + 10, INK); p.stroke([H, A], LEG_W, PUP.pants);
    local(p, A[0], A[1] + 0.04 * UM, 0, () => { p.poly([[-0.07 * UM * sd, 0.03 * UM], [-0.07 * UM * sd, -0.03 * UM], [0.08 * UM * sd, -0.03 * UM], [0.12 * UM * sd, 0.03 * UM]], PUP.shoe, 4.5); });
  }
  // the neck + the white shirt (the torso blob) + the burgundy waistcoat over it
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.06 * UM + s.shY, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(PUP.skin, [0.92, 0.82, 0.84]), 4.5);
  const tp = blobPts(tc[0], tc[1] + s.shY * 0.5, { a: TORSO_RX * 1.06, b: TORSO_RY * (1 - s.shY / (0.6 * UM)), nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 61 }, 60);
  p.shadedFill(tp, PUP.shirt, PUP.shirtDk, lt, TORSO_RX, 0.4);
  const top = tc[1] - TORSO_RY;
  p.clip(tp, () => {
    for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.07 * UM, top - 0.05 * UM], [tc[0] + sd * 0.4 * UM, top], [tc[0] + sd * 0.4 * UM, tc[1] + TORSO_RY * 1.2], [tc[0] + sd * 0.01 * UM, tc[1] + TORSO_RY * 1.2], [tc[0] + sd * 0.01 * UM, top + 0.2 * UM]], PUP.vest, 4);
    for (let i = 0; i < 3; i++) p.ell(tc[0] + 0.035 * UM, top + (0.26 + i * 0.08) * UM, 0.012 * UM, 0.012 * UM, "#e8c060", 2.2);
    // the pocket-watch chain (a gold swag from a button to the pocket)
    p.stroke(thru([tc[0] + 0.035 * UM, top + 0.34 * UM], [tc[0] + 0.1 * UM, top + 0.4 * UM], [tc[0] + 0.16 * UM, top + 0.33 * UM], 8), 3.2, "#f0c850");
    p.ell(tc[0] + 0.165 * UM, top + 0.31 * UM, 0.022 * UM, 0.016 * UM, "#f0c850", 2.5);
    p.stroke([[tc[0] - 0.4 * UM, tc[1] + 0.06 * UM], [tc[0] + 0.4 * UM, tc[1] + 0.06 * UM]], 0.0 + 3, rgba(PUP.vestDk, 0.0));
  });
  p.poly(tp, null, 5);
  // the collar points
  for (const sd of [-1, 1]) p.poly([[tc[0], top + 0.02 * UM], [tc[0] + sd * 0.08 * UM, top - 0.02 * UM], [tc[0] + sd * 0.05 * UM, top + 0.07 * UM]], PUP.shirt, 3.5);
};
const drawPup = (p: Pen, s: PupS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  pupBody(p, s, lt);
  const hc = pupHead(s.pelvis, s);
  local(p, hc[0], hc[1], s.tilt, () => pupHeadDraw(p, s, lt));
  p.ol = olS;
};
const drawPupArms = (p: Pen, s: PupS) => { const olS = p.ol; p.ol = 5; rlArm(p, s.armR); rlArm(p, s.armL); p.ol = olS; };

// ======================================================================================================================
// THE MARIONETTE (world-metre limbs at its own scale, projected)
// ======================================================================================================================
const M_SC = BEAN_SC * MARI_SC;
/** its pelvis slid forward on its tiny chair (m): the circling foot string is in reach */
const M_SCOOT = 0.15;
const mariO = (id: number, t: number): V3 => at(marionetteSoles(id, t), 0, 0, M_SCOOT);
type MarS = { J: Proj; pelvis: P2; bob: number; o: number; shR: P2; shL: P2; E: P2[]; Hn: P2[]; hipR: P2; hipL: P2; K: P2[]; A: P2[]; dA: P2[]; tilt: number };
const marState = (id: number, t: number, K: Card, C: V3): MarS => {
  const f = t * FPS, J = projector(K, C), M = marionetteAt(id, t), Bn = brainAt(id, t);
  const bob = 0.01 * Math.sin(2 * Math.PI * Bn.turnR) * (1 - Bn.strain) + 0.006 * Bn.strain * Bn.strainPh;
  const pelvis = mU(0, 0.51 + bob * 0.5), B = bodyPts(pelvis, 0), sc = MARI_SC;
  const w = (q: P2): V3 => J.world([q[0], q[1], 0]);
  const sh = [B.shR, B.shL], hd: V3[] = [M.handR, M.handL];
  const E: P2[] = [], Hn: P2[] = [];
  for (let i = 0; i < 2; i++) {
    const sd = i === 0 ? -1 : 1, S = w(sh[i]);
    const [Ew] = ik3(S as V3u, hd[i] as V3u, 0.26 * sc, 0.3 * sc, [sd, -0.6, 0.4]);
    E.push(J.pr(J.w3(Ew as V3))); Hn.push(J.pr(J.w3(hd[i])));
  }
  const hipR = w([pelvis[0] - 0.085 * UM, pelvis[1] + 0.03 * UM]), hipL = w([pelvis[0] + 0.085 * UM, pelvis[1] + 0.03 * UM]);
  const ftR = M.footR, ftL: V3 = at(M.footL, 0, 0, 0);
  const [KR] = ik3(hipR as V3u, ftR as V3u, 0.25 * sc, 0.25 * sc, [-0.3, 1, 0.6]);
  const [KL] = ik3(hipL as V3u, ftL as V3u, 0.25 * sc, 0.25 * sc, [0.2, 0.4, 1]);
  const pr = (X: V3) => J.pr(J.w3(X));
  // the foot direction on screen (toes forward + down)
  const toe = (A: V3): P2 => pr(at(A, 0, -0.02, 0.07));
  void f;
  return { J, pelvis, bob, o: Bn.lock > 0.5 && f < 372 ? 1 : 0, shR: B.shR, shL: B.shL, E, Hn, hipR: pr(hipR), hipL: pr(hipL), K: [pr(KR as V3), pr(KL as V3)], A: [pr(ftR), pr(ftL)], dA: [toe(ftR), toe(ftL)], tilt: 0.04 * Math.sin(2 * Math.PI * Bn.turnR + 1) * (1 - Bn.strain) };
};
const peg = (p: Pen, c: P2, r: number) => { p.ell(c[0], c[1], r, r, SX_PAL.woodDk, 3.5); p.dot(c[0] - r * 0.3, c[1] - r * 0.3, r * 0.3, rgba(WHITE, 0.5)); };
const woodLimb = (p: Pen, a: P2, b: P2, w: number) => { p.stroke([a, b], w + 9, INK); p.stroke([a, b], w, SX_PAL.wood); p.stroke([a, b].map(([x, y]) => [x - w * 0.2, y - w * 0.15] as P2), w * 0.22, rgba(WHITE, 0.3)); };
const mitt = (p: Pen, c: P2, from: P2, r: number) => {
  const an = Math.atan2(c[1] - from[1], c[0] - from[0]);
  local(p, c[0], c[1], an, () => { p.ell(0, 0, r * 1.15, r, SX_PAL.wood, 4.5); p.ell(-r * 0.25, -r * 0.75, r * 0.42, r * 0.3, SX_PAL.wood, 4); p.stroke([[r * 0.3, -r * 0.5], [r * 0.3, r * 0.5]], 2.5, rgba(INK, 0.4)); });
};
const drawMar = (p: Pen, s: MarS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const W = 0.1 * UM, g = p.g; g.lineCap = "round";
  // the legs: wooden thighs + shins, peg knees, the yellow striped sock-feet
  for (let i = 1; i >= 0; i--) {
    const H = i === 0 ? s.hipR : s.hipL, Kp = s.K[i], A = s.A[i], T = s.dA[i];
    woodLimb(p, H, Kp, W * 1.15); woodLimb(p, Kp, A, W);
    const d: P2 = [T[0] - A[0], T[1] - A[1]], dl = Math.hypot(d[0], d[1]) || 1;
    local(p, A[0], A[1], Math.atan2(d[1], d[0]), () => {
      p.poly(rrect(-0.05 * UM, -0.045 * UM, Math.max(0.09 * UM, dl + 0.04 * UM), 0.045 * UM, 0.045 * UM), SX_PAL.sock, 4.5);
      p.stroke([[0.0, -0.045 * UM], [0.0, 0.045 * UM]], 0.022 * UM, SX_PAL.sockStripe);
      p.stroke([[0.05 * UM, -0.045 * UM], [0.05 * UM, 0.045 * UM]], 0.018 * UM, SX_PAL.sockStripe);
    });
    peg(p, Kp, W * 0.62);
  }
  // the torso: the striped tee (BEAN's) + the wooden neck peg
  const B = bodyPts(s.pelvis, 0);
  p.poly(rrect(B.neck[0] - 0.04 * UM, B.neck[1] - 0.06 * UM, B.neck[0] + 0.04 * UM, B.neck[1] + 0.05 * UM, 8), SX_PAL.wood, 4);
  torso(p, B.torso, TORSO_RX * 0.95, TORSO_RY * 0.95, lt);
  // the head: a polished wooden ball with a painted face + painted messy hair
  const hc: P2 = [B.head[0], B.head[1] + 0.04 * UM], a = 0.2 * UM;
  local(p, hc[0], hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * 0.95 * a, 0.08 * a, 0.16 * a, 0.2 * a, SX_PAL.wood, 4);
    p.ell(0, 0, a, a * 0.96, SX_PAL.wood, 5.5);
    p.ell(-0.35 * a, -0.4 * a, 0.25 * a, 0.14 * a, rgba(WHITE, 0.4), 0, 0, 360, -0.5);
    // grain lines
    p.stroke(thru([0.5 * a, -0.6 * a], [0.72 * a, 0], [0.5 * a, 0.62 * a], 8), 2.5, rgba(SX_PAL.woodDk, 0.5));
    // the painted hair (BEAN's messy brown, three tufts)
    const hair: P2[] = [...thru([-0.98 * a, -0.05 * a], [-0.8 * a, -0.86 * a], [0, -1.02 * a], 10), [0.1 * a, -1.25 * a], [0.22 * a, -0.98 * a], [0.34 * a, -1.2 * a], [0.42 * a, -0.94 * a],
      ...thru([0.42 * a, -0.94 * a], [0.86 * a, -0.72 * a], [0.98 * a, -0.05 * a], 8).slice(1), ...thru([0.98 * a, -0.05 * a], [0.4 * a, -0.6 * a], [-0.98 * a, -0.05 * a], 10).slice(1)];
    p.poly(hair, SX_PAL.hair, 4.5);
    for (const sd of [-1, 1]) { p.ell(sd * 0.36 * a, 0.02 * a, 0.1 * a, 0.13 * a, INK, 0); p.dot(sd * 0.36 * a - 0.03 * a, -0.03 * a, 0.035 * a, WHITE); glow(p, sd * 0.6 * a, 0.35 * a, 0.2 * a, "#ff6a7a", 0.55); }
    p.ell(0, 0.24 * a, 0.15 * a, 0.14 * a, "#e8302a", 4); p.dot(-0.05 * a, 0.19 * a, 0.04 * a, rgba(WHITE, 0.85));
    if (s.o) p.ell(0, 0.6 * a, 0.09 * a, 0.11 * a, "#6a1a2a", 3.5); else p.stroke(thru([-0.22 * a, 0.52 * a], [0, 0.66 * a], [0.22 * a, 0.52 * a], 8), 4.5, INK);
  });
  // the arms: wooden pegs up to the mitts ON the string ends
  for (let i = 0; i < 2; i++) {
    const S = i === 0 ? s.shR : s.shL, E = s.E[i], H = s.Hn[i];
    woodLimb(p, S, E, W); woodLimb(p, E, H, W * 0.9);
    peg(p, S, W * 0.66); peg(p, E, W * 0.58);
    mitt(p, H, E, 0.07 * UM);
  }
  p.ol = olS;
};

// ======================================================================================================================
// exports
// ======================================================================================================================
/** the head centre (world) of a supporting character */
export const sxCharHead = (id: number, t: number, who: string): V3 => {
  const C: V3 = [1000, 1.5, 2.7];
  if (who === "puppeteer") { const O = puppeteerSoles(id, t), K = cardOf(O, P_SC, C), J = projector(K, C), s = pupState(id, t, J); return unitW(K, pupHead(s.pelvis, s)); }
  const K = cardOf(mariO(id, t), M_SC, C), B = bodyPts(mU(0, 0.51), 0);
  return unitW(K, [B.head[0], B.head[1] + 0.04 * UM]);
};
export const sxChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  if (id !== 2) return;
  const P = out.places, lt = -2.3;
  // THE PUPPETEER: the body card on the gantry + the arms card just in front of the bars
  const O = puppeteerSoles(id, t), K = cardOf(O, P_SC, C), J = projector(K, C), s = pupState(id, t, J);
  const hc = pupHead(s.pelvis, s);
  const bbB: BB = bbOf([[hc[0], hc[1] - 1.5 * HEAD_A], [hc[0] - 1.45 * HEAD_A, hc[1]], [hc[0] + 1.45 * HEAD_A, hc[1] + HEAD_A], [300 - 0.32 * UM, 990], [300 + 0.32 * UM, 990]], 0.06 * UM);
  const sk = fkey({ ...s, armR: 0, armL: 0 });
  windowed(P, B, `puppeteer|${sk}`, K, bbB, (p) => drawPup(p, s, lt), { shadow: true, cap: 1280 });
  const barZ = barAt(id, t, "R").C[2] + ARM_FRONT, n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], dP = n[0] * (C[0] - O[0]) + n[2] * (C[2] - (barZ)), dz = cardDist(K, C) - dP;
  const Ka = dz > 0.001 ? nearer(K, C, dz) : K;
  const apts: P2[] = [];
  for (const A of [s.armR, s.armL]) apts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] - 0.14 * UM, A.W[1] - 0.16 * UM], [A.W[0] + 0.14 * UM, A.W[1] + 0.1 * UM]);
  windowed(P, B, `puppeteerArms|${fkey({ r: armKey(s.armR), l: armKey(s.armL) })}`, Ka, bbOf(apts, 0.08 * UM), (p) => drawPupArms(p, s), { cap: 1280 });
  // THE MARIONETTE
  const Km = cardOf(mariO(id, t), M_SC, C), m = marState(id, t, Km, C);
  const mk = fkey({ E: m.E, H: m.Hn, K: m.K, A: m.A, o: m.o, b: m.bob, tl: m.tilt });
  const mpts: P2[] = [...m.E, ...m.Hn, ...m.K, ...m.A, ...m.dA, [300 - 0.3 * UM, 975 - 1.45 * UM], [300 + 0.3 * UM, 980]];
  windowed(P, B, `marionette|${mk}`, Km, bbOf(mpts, 0.1 * UM), (p) => drawMar(p, m, lt), { shadow: true, cap: 1024 });
  blob(out, O[0], O[1], O[2], PUPPET_SC, 0.7);
  void STRIPE; void TEE; void lerp; void cl01; void sm; void F;
};
