// OWNER: agent c (cast + fx). Every CHARACTER card for "Name Gone" (Canvas2D window cards, ink outlines), pure functions of (id, t) keyed
// off story.ts state (shakeAt, hookAt, samAt, brainAt, memeAt, sayAt, endAt, beanSoles, samSoles, workerSoles, guestSoles) + body contracts.
// BEAN's drawing: cast_nm_bean.ts (the coral polo). Sam / the worker / the guests: cast_nm_chars.ts. THE HANDSHAKE geometry:
// cast_nm_clasp.ts (ONE clasp at SHAKE_C, drawn once on the clasp card built here, in front of both sleeves).
// ===================== THE HAND LAW (binding; CHANNEL SAFETY) =====================
//   ONE limb design (cast_rl_limb rlArm) + ONE finger-level hand (cast_tn_hand) for every hand; THE CLASP is the one joined-hands drawing.
//   Never a lone upright middle finger in ANY frame. THE ONE POINT (BEAN 526-541): "point" in 3/4 (index straight, the others curled, the
//   thumb visible), the arm short + bent, aimed at Sam's CHEST, through safeTurn(keepIndex). Arm moves blend WRIST TARGETS + re-solve
//   (mixArmS / mixSide: the hand angle on the SHORTEST path, the wrist bowing OUT at his side). Resting hands hang OUT at the sides.
// BEAN: 1 frame 0 = mid-handshake + THE FROZEN PANICKED SMILE -> crack/dart/gulp -> polite -> the clasp again -> mumbles his name.
//   3 THE BUFFERING STARE 469-500 (spinner eyes, frozen slack smile, the antenna curl ON 480, retry nudges) -> PING -> blink -> idea -> THE
//   POINT + "SAM!". 5 the warm shake (beaming) -> FOLLOW (the sign high in his LEFT fist, screen-right) -> wink 646 -> POOF -> re-clasp ->
//   the panic slides back = FRAME 0 (THE LOOP).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, prepStage, blob } from "../bridge/cast";
import { V3, FPS, NM_PAL, EAR_OFF, ASK_OFF, SAM_SC, hookAt, memeAt, sayAt, endAt, beanSoles, samSoles, cycSin } from "./story";
import { camB, Card, unitW, ndc, visH } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, NOSE_Y, EYE_Y, IRIS_N, Mouth } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { BEAN_SC as BEAN_SC_L, UM, LegS, ArmS, HandP, handP, solveLeg, PALM_C, palmOf, handAng, angOf } from "./cast_rl_limb";
import { bodyPts, PELVIS0, HEAD_K, HEAD_R_U, rotP, followSignRl } from "./cast_rl_bean";
import { tnHand } from "./cast_tn_hand";
import { F, fkey, at, sm, camOf, lightOf, projector, Proj, arm3, armOnto, mixArmS, ArmX, armKey, windowed, bbOf, BB } from "./cast_tn_kit";
import { NmBeanS, nmBean, drawClasp, XMouth } from "./cast_nm_bean";
import { nmChars, nmCharHead, samRightArm, mixLift } from "./cast_nm_chars";
import { beanCard, claspGeo, claspW, CLASP_ON, toBeanU } from "./cast_nm_clasp";

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's card scale */
export const BEAN_SC = BEAN_SC_L;
/** BEAN's SOLES (world): story beanSoles (standing at BEAN_L, every party shot) */
export const beanAt = (id: number, t: number): V3 => beanSoles(id, t);
export type Who = "bean" | "sam" | "worker" | `guest${number}`;

type T3 = [number, number, number];
const HR = HEAD_R_U;
const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);

const standLegs = (pelvis: P2, spread = 0.11): [LegS, LegS] => {
  const mk = (sd: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + sd * spread * UM, 975 - 0.06 * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "shoe", sd } };
  };
  return [mk(-1), mk(1)];
};

// ======================================================================================================================
// THE ARMS (S = the shoulder (units); sd -1 = his RIGHT (screen-left, toward Sam), +1 = his LEFT (screen-right))
// ======================================================================================================================
/** (CHANNEL SAFETY) near edge-on a hand turns toward HORIZONTAL and its fingers CUP (graded curls: a fanned claw, never one stick). 0 effect
 *  at tw 0 / PI. keepIndex: the POINT keeps its index straight (the others still curl). */
export const safeTurn = (A: ArmX, dir: number, keepIndex = false): ArmX => {
  const e = Math.abs(Math.sin(A.H.tw)), b = sm(Math.max(0, Math.min(1, (e - 0.4) / 0.4)));
  if (b < 0.001) return A;
  const sd = A.H.side, fi = A.H.fi.map((q, j) => (keepIndex && j === 0 ? [...q] : [q[0] + (j - 1.5) * 0.14 * b, q[1] + (0.45 + 0.2 * j) * b, q[2] + (0.55 + 0.15 * j) * b, q[3] + 0.35 * b])) as typeof A.H.fi;
  return { ...A, H: { ...A.H, fi }, ha: (A.ha ?? handAng(A)) + dir * sd * 1.2 * b };
};
/** the resting arm OUT at his side, the elbow bent out, the hand outside the hip line (never toward the lap) */
const restArm = (J: Proj, S: P2, sd: -1 | 1, dy = 0): ArmX =>
  arm3(J, S, [S[0] + sd * 0.16 * UM, S[1] + (0.25 + dy) * UM, 0.12 * UM], [sd * 0.5, 0.3, -1], handP("rest", sd, false), { ex: -sd * 0.3 });
/** the OFFERED hand (his RIGHT, reaching for the clasp): palm to the lens, fingers together toward Sam, thumb up */
const offerArm = (J: Proj, S: P2, W3: T3): ArmX => arm3(J, S, W3, [-0.45, 1, -0.15], handP("flat", -1, true), { ha: -Math.PI / 2 + 0.1 });
/** THE POINT (his RIGHT): a CLEAR 3/4 INDEX at Sam's CHEST, the arm short + bent (elbow down at his side), never upright, never at a face */
const pointArm = (J: Proj, S: P2, id: number, t: number, jab: number): ArmX => {
  // (QA A1) aim at Sam's UPPER CHEST (1.12 x his scale: 0.98 landed at his navel from C3say)
  const chest = J.w3(at(samSoles(id, t), 0.06, 1.12 * SAM_SC, 0.12));
  // (QA A1) the wrist at SHOULDER height, close in + forward (toward the lens): a SHORT bent arm, the elbow folded DOWN at his side
  const W: T3 = [S[0] - (0.14 + 0.03 * jab) * UM, S[1] - 0.06 * UM, (0.24 + 0.02 * jab) * UM];
  const ha = angOf(J.pr(W), J.pr(chest));
  const H: HandP = { ...handP("point", -1, false), tw: 0.62 };
  return arm3(J, S, W, [-0.3, 1, -0.4], H, { ha });
};
/** THE FOLLOW grip (his LEFT fist beside his head, above the ear, screen-right) */
// (cam pass) the fist LOWER + closer (cheek height, out at his side): a SHORT bent arm, the longer pole lifts the board above his hair
const SIGN_G = (hc: P2): P2 => [hc[0] + 1.62 * HR, hc[1] + 0.3 * HR];
const signArm = (J: Proj, S: P2, hc: P2): ArmX => armOnto(J, S, SIGN_G(hc), 0.08 * UM, [0, -PALM_C], 0.12, handP("grip", 1, false), [1, 0.6, -0.4]);
/** the FOLLOW sign about his fist (s = the whole sign's scale: the pop-in, THE POOF) */
const SIGN_K = 0.64, SIGN_DX = -0.06, SIGN_DY = 0.56;
const drawSign = (p: Pen, grip: P2, s: number) => {
  if (s < 0.08) return; // (QA B8) never a sliver / stray line as it POOFs away
  const g = p.g, c: P2 = [grip[0] + SIGN_DX * UM, grip[1] - SIGN_DY * UM];
  g.save(); g.translate(grip[0], grip[1]); g.scale(s, s); g.rotate(0.06); g.translate(-grip[0], -grip[1]);
  followSignRl(p, c, grip, SIGN_K);
  g.restore();
};
const signCenter = (grip: P2, s: number): P2 => [grip[0] + SIGN_DX * UM * s, grip[1] - SIGN_DY * UM * s];
/** a wrist target travelling A -> B on a curve bowing OUT at his side (never across his body or face) */
const viaSide = (S: P2, sd: -1 | 1, A: T3, B: T3, v: number, out: number): T3 => {
  const mx = 0.5 * (A[0] + B[0]), wx = S[0] + sd * out * UM;
  const cx = sd * (wx - mx) > 0 ? 2 * wx - mx : mx;
  const ctl: T3 = [cx, 0.5 * (A[1] + B[1]), 0.5 * (A[2] + B[2])];
  return [0, 1, 2].map((i) => (1 - v) * (1 - v) * A[i] + 2 * (1 - v) * v * ctl[i] + v * v * B[i]) as T3;
};
const mixSide = (J: Proj, S: P2, sd: -1 | 1, a: ArmX, b: ArmX, u: number, out = 0.3): ArmX => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const m = mixArmS(a, b, u);
  if (!a.W3 || !b.W3 || !m.pole) return m;
  return arm3(J, S, viaSide(S, sd, a.W3 as T3, b.W3 as T3, u, out), m.pole, m.H, { ha: m.ha, ex: m.ex, under: m.under, over: m.over });
};

// ======================================================================================================================
// THE FACE TRACKS
// ======================================================================================================================
type Face = {
  lx: number; ly: number; top: number; bot: number; brow: [number, number]; asym: number; mouth: Mouth; bulge: number; iris: number;
  sweat: number; blush: number; tilt: number; glisten: number; xm: XMouth["kind"] | null;
};
const BASE: Face = { lx: 0, ly: 0, top: 0, bot: 0, brow: [0, 0], asym: 0, mouth: "smile", bulge: 0, iris: 1, sweat: 0, blush: 0, tilt: 0, glisten: 0, xm: null };
const fc = (o: Partial<Face>): Face => ({ ...BASE, ...o });
/** FRAME 0 (== 695): THE FROZEN PANICKED SMILE: a huge clenched forced grin, eyes wide + glassy (tiny irises), brows up, a sweat bead */
const PANIC = fc({ bulge: 0.55, iris: 0.66, brow: [-21, -24], mouth: "forced", sweat: 1, glisten: 0.9, tilt: 0.025, blush: 0.2 });
const CRACK = fc({ bulge: 0.32, iris: 0.8, brow: [-17, 5], asym: 4, mouth: "wobble", sweat: 1, tilt: -0.02 });
const POLITE = fc({ lx: -0.5, ly: 0.05, brow: [-7, -8], mouth: "smile", top: 0.06 });
const MUMBLE = fc({ lx: -0.62, ly: -0.78, brow: [-6, -15], top: 0.04, mouth: "meh", xm: "mumble", tilt: -0.04 });
const STARE = fc({ brow: [-3, -3], mouth: "meh", xm: "slack", tilt: 0.05 });
const IDEA = fc({ lx: -0.35, ly: -0.05, bulge: 0.22, brow: [-20, -22], mouth: "smile", xm: "beam", tilt: -0.03 });
const SHOUT = fc({ lx: -0.6, ly: 0.12, bulge: 0.15, brow: [-14, -22], mouth: "meh", xm: "shout", tilt: -0.05 });
const WARM = fc({ lx: -0.5, ly: 0, top: 0.1, brow: [-15, -17], bulge: 0.1, mouth: "smile", xm: "beam", blush: 0.55, tilt: -0.03 });
const PROUD = fc({ top: 0.04, brow: [-12, -15], mouth: "smile", xm: "beam", blush: 0.4, tilt: -0.04 });
const PLEASED = fc({ lx: -0.45, ly: 0.02, top: 0.12, brow: [-8, -8], mouth: "content", blush: 0.3 });
/** [arrival frame, face, transition frames (default 6)] */
type FK = [number, Face, number?];
const TRACKS: Record<number, FK[]> = {
  1: [[0, POLITE], [64, POLITE], [70, CRACK, 5], [102, CRACK], [111, POLITE, 9], [148, POLITE], [154, MUMBLE, 6]],
  3: [[469, STARE], [500, STARE], [507, IDEA, 5], [526, IDEA], [531, SHOUT, 4]],
  5: [[572, WARM], [604, WARM], [612, PROUD, 6], [650, PROUD], [662, PLEASED, 9]],
};
const faceAt = (id: number, f: number): { a: Face; b: Face; u: number } => {
  const K = TRACKS[id];
  if (!K) return { a: BASE, b: BASE, u: 0 };
  let a = K[0][1];
  for (let i = 1; i < K.length; i++) {
    const [fk, b, d0] = K[i], d = d0 ?? 6, f0 = Math.max(K[i - 1][0], fk - d);
    if (f < f0) return { a, b: a, u: 0 };
    if (f < fk) return { a, b, u: sm((f - f0) / Math.max(1, fk - f0)) };
    a = b;
  }
  return { a, b: a, u: 0 };
};
/** blend two faces (the mouths SWAP at the midpoint: never a double-exposed crossfade) */
const mixFace = (a: Face, b: Face, u: number): Face => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const L = (k: "lx" | "ly" | "top" | "bot" | "asym" | "bulge" | "iris" | "sweat" | "blush" | "tilt" | "glisten") => lerp(a[k], b[k], u);
  const mb = u >= 0.5;
  return {
    lx: L("lx"), ly: L("ly"), top: L("top"), bot: L("bot"), brow: [lerp(a.brow[0], b.brow[0], u), lerp(a.brow[1], b.brow[1], u)], asym: L("asym"),
    mouth: mb ? b.mouth : a.mouth, bulge: L("bulge"), iris: L("iris"), sweat: L("sweat"), blush: L("blush"), tilt: L("tilt"),
    glisten: L("glisten"), xm: mb ? b.xm : a.xm,
  };
};
const applyFace = (h: NbHeadS, F0: Face) => {
  h.look = [F0.lx, F0.ly]; h.top = F0.top; h.bot = F0.bot; h.brow = [F0.brow[0], F0.brow[1]]; h.browAsym = F0.asym; h.mouth = F0.mouth; h.mouthB = undefined;
  h.bulge = F0.bulge; h.R = IRIS_N * F0.iris; h.sweat = F0.sweat; h.blush = F0.blush;
};

// ======================================================================================================================
// BEAN's PLAN per shot
// ======================================================================================================================
type Plan = { K: Card; J: Proj; s: NmBeanS; bb: BB; hc: P2; tilt: number; signC?: P2; key: unknown[] };
const finish = (K: Card, J: Proj, st: NmBeanS, key: unknown[], extra: P2[] = [], o: { signC?: P2 } = {}): Plan => {
  const Bp = bodyPts(st.pelvis, st.lean), hc: P2 = [Bp.head[0], Bp.head[1] + (st.headDy ?? 0)];
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.75 * HR], [hc[0] - 1.45 * HR, hc[1]], [hc[0] + 1.45 * HR, hc[1] + 0.9 * HR], st.legR.A, st.legL.A, st.legR.K, st.legL.K, [300, 990], ...extra];
  for (const A of [st.armR, st.armL]) pts.push([A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] + 0.2 * UM, A.W[1]], [A.W[0] - 0.2 * UM, A.W[1]], [A.W[0], A.W[1] - 0.24 * UM], [A.W[0], A.W[1] + 0.12 * UM]);
  return { K, J, s: st, bb: bbOf(pts, 0.14 * UM), hc, tilt: st.headTilt, key, ...o };
};
/** his RIGHT arm in the party shots: rest <-> the offered hand <-> THE CLASP (the forearm ends ON the clasp drawing's wrist) */
const claspRight = (id: number, t: number, J: Proj, S: P2, restR: ArmX, C: V3): { A: ArmX; c: number } => {
  const G = claspGeo(id, t, C);
  if (G.c < 0.001) return { A: restR, c: 0 };
  return { A: mixLift(J, S, restR, offerArm(J, S, G.WB3 as T3), sm(cl01((G.c - 0.15) / (CLASP_ON - 0.15)))), c: G.c };
};
/** his POLO sleeves (coral, a darker hem band) reach well down the upper arm: the bare forearm stays short */
const sleeved = (A: ArmS): ArmS => ({ ...A, cloth: NM_PAL.shirt, stripe: NM_PAL.shirtDk, sleeveK: 0.72, skin: SKIN_B });

const beanPlan = (id: number, t: number, C: V3, lt: number): Plan => {
  const f = t * FPS, fi = F(t);
  const K = beanCard(id, fi), J = projector(K, C);
  const Hk = hookAt(id, t), Me = memeAt(id, t), Sy = sayAt(id, t), E = endAt(id, t);
  // the body: breathing (loop-safe; FROZEN in the meme), the gulp, the nod, the "retry" nudges
  const frozen = id === 3 ? cl01(Me.meme * 1.5) : 0;
  const br = cycSin(f) * (1 - frozen);
  const retry = id === 3 && f >= 472 && f < 500 ? Math.exp(-(((f - 469) % 18) / 3)) * 0.6 : 0;
  const lean = (id === 3 ? -0.025 * Sy.point : 0) + 0.004 * br;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]], B = bodyPts(pelvis, lean), legs = standLegs(pelvis);
  const headDy = 0.005 * UM * br + 0.012 * UM * Hk.gulp + 0.008 * UM * Hk.nod + 0.006 * UM * retry;
  const h = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  const restR = restArm(J, B.shR, -1, 0.006 * br), restL = restArm(J, B.shL, 1, 0.006 * br);
  const s: NmBeanS = {
    light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR: legs[0], legL: legs[1], armR: restR, armL: restL,
    layerR: "front", layerL: "front", head: h, headTilt: 0, headDy,
  };
  let signC: P2 | undefined;
  const extra: P2[] = [], key: unknown[] = [];
  const fa = faceAt(id, fi);
  let face = mixFace(fa.a, fa.b, fa.u);

  if (id === 1 || id === 5) {
    const CR = claspRight(id, t, J, B.shR, restR, C);
    s.armR = safeTurn(CR.A, 1);
    if (CR.c > 0.001) s.handR = false;
  }
  if (id === 1) {
    // "why": the eyes DART (a 4-frame two-drawing), the gulp (a pressed mouth + the head dip)
    if (Hk.worry > 0.01) face = { ...face, lx: lerp(face.lx, 0.7 * Hk.dart, Hk.worry), ly: lerp(face.ly, -0.1, Hk.worry) };
    if (Hk.gulp > 0.25) face = { ...face, mouth: "tight", xm: null, bulge: Math.max(face.bulge, 0.45), iris: 0.75 };
  } else if (id === 3) {
    let R: ArmX = restR;
    if (Sy.point > 0.001) {
      const jab = f >= 531 ? Math.max(0, Math.sin(Math.min(1, (f - 531) / 5) * Math.PI)) : 0;
      R = mixLift(J, B.shR, restR, pointArm(J, B.shR, id, t, jab), Sy.point);
    }
    s.armR = safeTurn(R, 1, true);
    if (Me.meme > 0.01) {
      s.spin = { k: Math.min(1, Me.meme * 1.4), angle: Me.spin, ping: f >= 499.5 ? ramp(f, 499.5, 2.5) : 0 };
      s.antenna = { up: Me.sproing, wob: 0.22 * Math.exp(-Math.max(0, f - 480) / 6) * Math.sin(Math.max(0, f - 480) * 0.9) };
      key.push("sp", Math.round(((((Me.spin / (Math.PI * 2)) % 1) + 1) % 1) * 64), Math.round(s.spin.k * 20), Math.round(s.spin.ping * 10), Math.round(s.antenna.up * 30), Math.round(s.antenna.wob * 60));
    } else if (f >= 500 && f < 512) {
      // the antenna curl settles back into his hair after the reboot
      const u = 1 - ramp(f, 500, 10);
      if (u > 0.01) { s.antenna = { up: u, wob: 0 }; key.push("an", Math.round(u * 30)); }
    }
    if (Me.blink > 0.01) face = { ...face, top: Math.max(face.top, Me.blink) };
  } else if (id === 5) {
    const hc0: P2 = [B.head[0], B.head[1] + headDy];
    const sg = signArm(J, B.shL, hc0);
    let L = mixSide(J, B.shL, 1, restL, sg, ramp(f, 600, 8), 0.16);
    L = mixSide(J, B.shL, 1, L, restL, ramp(f, 660, 8), 0);
    s.armL = safeTurn(L, 1);
    s.layerL = f >= 600 && f < 673 ? "top" : "front";
    const sc = f < 607 || f >= 660 ? 0 : Math.min(E.sign, 1.06) * (1 - sm(cl01((f - 652) / 7.5)));
    if (sc > 0.001) {
      const G = palmOf(s.armL);
      s.preL = { kind: "draw", draw: (p) => drawSign(p, G, sc) };
      signC = signCenter(G, sc);
      extra.push([G[0] + 0.32 * UM, G[1] - 0.62 * UM], [G[0] - 0.45 * UM, G[1] - 0.62 * UM]);
      key.push("sg", Math.round(sc * 80));
    }
    if (E.wink > 0.02) h.wink = Math.min(1, 1.5 * Math.sin(Math.PI * cl01((f - 644) / 13)));
  }
  // THE PANIC overlay (frame 0 == 695)
  const pk = id === 1 ? Hk.panic : id === 5 ? E.panic : 0;
  if (pk > 0.001) face = mixFace(face, PANIC, pk);
  applyFace(h, face);
  s.headTilt = face.tilt + 0.03 * retry;
  s.glisten = face.glisten;
  if (face.xm === "mumble") s.xm = { kind: "mumble", k: 1, ph: Math.floor(f / 4) % 2 };
  else if (face.xm) s.xm = { kind: face.xm, k: 1 };
  s.armR = sleeved(s.armR); s.armL = sleeved(s.armL);
  return finish(K, J, s, key, extra, { signC });
};

// ---------------- the contract helpers other modules read ----------------
const beanShot = (id: number) => id === 1 || id === 3 || id === 5;
const PLAN_CACHE = new Map<string, Plan>();
const planAt = (id: number, t: number) => {
  const k = `${id}|${t.toFixed(5)}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, camOf(id, F(t)).C, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
const hpt = (hc: P2, tilt: number, v: P2): P2 => rotP([hc[0] + v[0] * HEAD_K, hc[1] + v[1] * HEAD_K], hc, tilt);
/** the head centre of a character at (id, t) (world, on the card that is drawn: fx / lightfx placement + guards) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  if (who !== "bean") return nmCharHead(id, t, who);
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.28, 0);
  const P = planAt(id, t);
  return unitW(P.K, P.hc);
};
/** BEAN's NOSE (world: the centre of the drawn red nose ball) */
export const noseAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.25, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, NOSE_Y]));
};
/** BEAN's eyes' midpoint (world) */
export const eyesAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.32, 0.02);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, EYE_Y]));
};
/** BEAN's MOUTH (world: fx's "SAM!" bubble anchor + lightfx guards) */
export const mouthAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 1.2, 0.05);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [0, 0.47 * B_A]));
};
/** BEAN's RIGHT EAR (world: the "SAM" tag sails past it; the "HI, I'M SAM!" bubble drifts into it) */
export const earAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), EAR_OFF[0], EAR_OFF[1], EAR_OFF[2]);
  const P = planAt(id, t);
  return unitW(P.K, hpt(P.hc, P.tilt, [-1.0 * B_A, 0.05 * B_A]));
};
/** THE "?" anchor over BEAN's crown (world: fx draws it here; below HOOK_CLEAR_Y in C1hook) */
export const askAt = (id: number, t: number): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), ASK_OFF[0], ASK_OFF[1], ASK_OFF[2]);
  const P = planAt(id, t);
  return unitW(P.K, [P.hc[0] + ASK_OFF[0] * UM, P.hc[1] - (ASK_OFF[1] - 1.28) * UM]);
};
/** BEAN's hand (world, the palm centre): R = his RIGHT (screen-left), L = his LEFT (screen-right: the FOLLOW pole) */
export const handAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  if (!beanShot(id)) return at(beanSoles(1, 0), 0, 0.5, 0);
  const P = planAt(id, t), A = side === "R" ? P.s.armR : P.s.armL;
  return unitW(P.K, palmOf(A));
};
/** THE CLASP (world: where the two right hands meet; fx's sparkle on "Sam" 590) = story SHAKE_C (+ the pump) */
export const claspAt = (id: number, t: number): V3 => claspW(id, t);
/** (fx) BEAN's head centre + radius on screen: [x, y, r] in 1440 x 2560 px for the shot camera */
export const headScr = (id: number, t: number): [number, number, number] => {
  const B = camB(id, Math.max(0, F(t))), H = headAt(id, t), [x, y, d] = ndc(B, H), r = (0.25 / visH(B, d)) * 2560;
  return [(x + 1) * 720, (1 - y) * 1280, r];
};
/** (fx) the held FOLLOW sign board centre (world, 5); null when not held */
export const signAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const P = planAt(id, t);
  return P.signC ? unitW(P.K, P.signC) : null;
};

// ======================================================================================================================
// THE CLASP CARD: both right hands, drawn ONCE in front of both sleeves (the offered hands while they approach, then the joined clasp)
// ======================================================================================================================
const claspCard = (out: Stage, B: ReturnType<typeof camOf>, id: number, t: number, C: V3, Pl: Plan) => {
  const G = claspGeo(id, t, C);
  if (G.c < 0.001) return;
  const pts: P2[] = [];
  let draw: (p: Pen) => void, key: string;
  if (G.c >= CLASP_ON) {
    const sc = G.k;
    pts.push([G.cU[0] - 75 * sc, G.cU[1] - 50 * sc], [G.cU[0] + 75 * sc, G.cU[1] + 45 * sc]);
    draw = (p) => { const g = p.g; g.save(); g.translate(G.cU[0], G.cU[1]); g.rotate(G.rot); g.scale(sc, sc); drawClasp(p, SKIN_B, NM_PAL.samSkin); g.restore(); };
    key = `clasp|${G.cU.map((v) => Math.round(v * 2)).join(",")}|${Math.round(G.rot * 300)}|${Math.round(sc * 100)}`;
  } else {
    // the two offered hands (the ONE finger-level hand): BEAN's (palm to the lens, from the right) behind Sam's (its back, from the left)
    const Ab = Pl.s.armR, Sa = samRightArm(id, t, C), As = Sa.A;
    const tb = toBeanU(Sa.Ks, G.Kb, C, [As.W[0], As.W[1]]);
    const hb = { W: [Ab.W[0], Ab.W[1]] as P2, an: handAng(Ab), k: Ab.hk ?? 1, H: Ab.H };
    const hs = { W: tb.U, an: handAng(As), k: (As.hk ?? 1) * tb.s, H: As.H };
    for (const q of [hb, hs]) pts.push([q.W[0] - 70 * q.k, q.W[1] - 70 * q.k], [q.W[0] + 70 * q.k, q.W[1] + 70 * q.k]);
    draw = (p) => {
      const g = p.g;
      for (const [q, skin] of [[hb, SKIN_B], [hs, NM_PAL.samSkin]] as [typeof hb, string][]) { g.save(); g.translate(q.W[0], q.W[1]); g.rotate(q.an); g.scale(q.k, q.k); tnHand(p, q.H, { skin }); g.restore(); }
    };
    key = `offer|${fkey({ hb, hs })}`;
  }
  // the clasp card is a homothety of BEAN's card: its units = BEAN units on screen (the Kc card shares Kb's frame)
  windowed(out.places, B, `nmClasp|${id}|${key}`, G.Kc, bbOf(pts, 6), draw, { cap: 1024 });
};

// ======================================================================================================================
// castAt
// ======================================================================================================================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), B = camOf(id, f, cam), C = B.C;
  if (beanShot(id)) {
    const Pl = beanPlan(id, t, C, lt), s = Pl.s;
    const st = { ...s, armR: armKey(s.armR), armL: armKey(s.armL), preL: s.preL ? 1 : 0, overHead: s.overHead ? 1 : 0, mid: s.mid ? 1 : 0, x: Pl.key };
    windowed(out.places, B, `beanN|${id}|${fkey(st)}`, Pl.K, Pl.bb, (p: Pen) => nmBean(p, s), { shadow: true });
    const O = beanAt(id, t);
    blob(out, O[0], O[1], O[2], 1, 0.75);
    if (id === 1 || id === 5) claspCard(out, B, id, t, C, Pl);
  }
  nmChars(out, B, id, t, C);
  return out;
};
