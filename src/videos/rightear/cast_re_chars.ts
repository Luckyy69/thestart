// OWNER: agent c (cast). The supporting characters of "Right Ear" (window cards), BUILT on the shared figure kit (cast_re_kit: long sleeves to
// the wrist, standing legs, the long-sleeved top, crew mouths + hair + round glasses) + the ONE limb design (arm3 / armOnto) + the ONE
// finger-level hand + the cute eyes (cast_re_eye). Every hand is OPEN, THE CUP (beside the mouth at head height, the listener's side), a GRIP
// (the charger, the clipboard, the soda cups, the rubber stamp) or a REST; every move blends WRIST TARGETS on paths that never dip (mixUp);
// safeT wherever a twist passes edge-on. Hands work at CHEST height or above; nobody behind anyone's hips.
//   THE FRIEND (shots 1 + 4): curly black hair (both ears free), a coral sweatshirt, light-blue jeans, yellow sneakers. Listening (head tilted
//     toward BEAN, eyes to the side), the "hmm?" raised brow at the phone, the RIGHT EAR WIGGLE (his screen-left ear flicks), the happy smile,
//     the INSTANT beaming "YES!" (a big open smile, no tongue, happy squint), the charger in his RIGHT hand at chest height held out to the
//     hand-off point (RE_HANDOFF) 592-602, the bop (open palms at chest height).
//   THE SCIENTIST (shot 2): a white lab coat over a pale shirt + a mint bow tie, round glasses, tidy brown hair; a pale-blue CLIPBOARD at chest
//     height below his chin held by ONE hand at its side edge (his RIGHT while he asks A; both hands on it 286-308 as he nods at the board; his
//     LEFT from 297 on), the OTHER hand CUPPED beside his mouth on the LISTENER's side while he leans in (lean +1: A's right ear; -1: B's left).
//   STRANGER A (screen-right: an orange sweater + a lime headband, ears free) + STRANGER B (screen-left: a violet sweater + round glasses):
//     each a SODA CUP (lid + striped straw) in the RIGHT hand at chest height, the other hand bopping open at chest height; A beams + nods, B's
//     "meh" (a lopsided frown, one shoulder up, the free palm turned up at chest height).
//   THE DANCERS (6): bright long sleeves, arms BENT with open palms at chest / shoulder height ("raise the roof" palms up-out, or a chest
//     sway), happy squints, bopping on beatPh with per-dancer phases.
//   THE YES WORKER "lw" (shot 3, LEFT room): red cardigan, behind his tall desk; looks up at the neon, toward the incoming card, lifts the big
//     round-handled RUBBER STAMP (his LEFT hand: the near side to the card) at shoulder height and PRESSES it onto the card's lower-left corner
//     (stampPt) 500-509 (clear of the "YES!" letters), sets it back on his desk, happy dance (open palms at chest height).
//   THE RIGHT WORKER "rw" (shot 3, RIGHT room): grey cardigan + round glasses; glances at the neon, watches the card fly past overhead, the
//     calm "not my department" SHRUG (shoulders up, open palms at chest height).
// CONTRACT NOTES (for the lead): (1) THE WORKERS stand on a hidden WK_UP = 0.25 m step behind their desks (at WORKER_SC 0.85 from the floor the
// desk top 0.92 sat at their shoulders and no stamp could reach the card at REQ_END y 1.3); their hips stay below the desk top. Their cards
// are drawn WK_NEAR m nearer the lens at the same screen footprint (so the stamp draws OVER the request card); the bodies are clipped at the
// desk's far edge. (2) The stamp is in THE YES WORKER's LEFT hand (screen-right, the near side to the card); stampPt = the card's lower-left
// corner (the pad never covers the "YES!" letters ON 506). (3) reCharHead / earAt / reHandAt return the DRAWN points.
import { Pen, INK, mul } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import {
  V3, FPS, RE_PAL, CLUB_SC, WORKER_SC, friendSoles, clubSoles, workerSoles, friendAt, scientistAt, strangerAt, workerAt, pathAt,
  REQ_END, REQ_W, REQ_H, HEAD, cycSin, beatPh, DESK_D,
} from "./story";
import { CamB, Card, cardOf, nearer } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp } from "./cast_kit";
import { UM, handP, palmOf, PALM_C, BEAN_SC, HandP, handAng } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { B_A } from "./cast_bean";
import { F, fkey, sm, camOf, projector, Proj, arm3, armOnto, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { deskTopAt } from "./body";
import { Look, sleeveArm, armPts, mixUp, safeT, drawTop, crewMouth, CMouth, roundGlasses, hairOn, Hair, standLeg2, drawLegs } from "./cast_re_kit";
import { cuteEye, EyeO } from "./cast_re_eye";
import { drawCharger } from "./glyph";
import { RE_HANDOFF, cupHand } from "./cast_re_plan";

type T3 = [number, number, number];
type Eye2 = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
const LT = -2.3;
const HEAD_A = 0.235 * UM;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const hp = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const mkLook = (cloth: string, clothDk: string, pants: string, pantsDk: string, shoe: string, cuff = clothDk, skin = "#ffd9b8"): Look =>
  ({ skin, cloth, clothDk, cuff, pants, pantsDk, shoe, shoeDk: mul(shoe, [0.75, 0.75, 0.75]), sole: "#f4f0e8" });
export const WK_UP = 0.25, WK_NEAR = 0.55;

// ======================================================================================================================
// THE CREW FIGURE (one design for every supporting character)
// ======================================================================================================================
type Prop = { kind: "charger" | "cup" | "clip" | "stamp"; at: P2; an: number; k: number; col?: string };
type CrewDef = { look: Look; hair: Hair; hairCol: string; glasses?: boolean; band?: string; coat?: boolean; cardigan?: boolean; seed: number };
type CrewS = {
  pelvis: P2; lean: number; shR: number; shL: number; aR: ArmX; aL: ArmX; hdy: number; hdx: number; tilt: number; eyes: Eye2;
  brow: [number, number]; m: CMouth; mTilt: number; earWig: number; props: Prop[]; clipY?: number; legs: boolean;
};
const crewHC = (s: { pelvis: P2; lean: number; hdy: number; hdx: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0] + s.hdx * UM, B.head[1] + s.hdy * UM]; };
/** a cute cartoon ear (head-local): sd -1 screen-left; wig rotates it about its root (the WIGGLE) */
const ear = (p: Pen, a: number, sd: -1 | 1, skin: string, wig = 0) => {
  local(p, sd * 0.92 * a, 0.08 * a, sd * wig * 0.5, () => {
    p.ell(sd * 0.06 * a, 0, 0.17 * a, 0.23 * a, skin, 4.5);
    p.ell(sd * 0.07 * a, 0.01 * a, 0.075 * a, 0.12 * a, rgba("#b8644a", 0.45), 0);
  }, 1 + 0.12 * Math.abs(wig));
};
const labCoat = (q: Pen) => {
  q.poly([[-0.26 * TORSO_RX, -1.2 * TORSO_RY], [0.26 * TORSO_RX, -1.2 * TORSO_RY], [0.1 * TORSO_RX, 0.3 * TORSO_RY], [-0.1 * TORSO_RX, 0.3 * TORSO_RY]], "#dff2ff", 3);
  for (const sd of [-1, 1]) q.stroke(thru([sd * 0.26 * TORSO_RX, -1.0 * TORSO_RY], [sd * 0.12 * TORSO_RX, -0.2 * TORSO_RY], [sd * 0.04 * TORSO_RX, 1.3 * TORSO_RY], 8), 3, rgba(INK, 0.55));
  q.poly(rrect(0.36 * TORSO_RX, -0.38 * TORSO_RY, 0.72 * TORSO_RX, -0.1 * TORSO_RY, 4), RE_PAL.coatDk, 2.4);
  q.stroke([[0.46 * TORSO_RX, -0.44 * TORSO_RY], [0.46 * TORSO_RX, -0.2 * TORSO_RY]], 4, "#4a7ad8");
};
const cardiganFront = (col: string) => (q: Pen) => {
  q.poly([[-0.28 * TORSO_RX, -1.2 * TORSO_RY], [0.28 * TORSO_RX, -1.2 * TORSO_RY], [0.12 * TORSO_RX, 1.3 * TORSO_RY], [-0.12 * TORSO_RX, 1.3 * TORSO_RY]], "#fffaf0", 3);
  for (let i = 0; i < 4; i++) q.ell(-0.2 * TORSO_RX, (-0.35 + i * 0.32) * TORSO_RY, 0.055 * TORSO_RX, 0.055 * TORSO_RX, mul(col, [0.6, 0.6, 0.6]), 2.2);
};
const drawProp = (p: Pen, P: Prop, u: number) => {
  if (P.k < 0.005) return;
  local(p, P.at[0], P.at[1], P.an, () => {
    if (P.kind === "charger") drawCharger(p.g, 0, -0.085 * u * 0.28, 0.085 * u);
    else if (P.kind === "cup") {
      // A SODA CUP: a tapered paper cup (colour band), a white dome lid, a striped straw (upright, short)
      const h = 0.15 * u, w0 = 0.075 * u, w1 = 0.058 * u, y0 = -0.11 * u;
      p.stroke([[0.01 * u, y0 - 0.02 * u], [0.03 * u, y0 - 0.1 * u]], 0.016 * u + 8, INK);
      p.stroke([[0.01 * u, y0 - 0.02 * u], [0.03 * u, y0 - 0.1 * u]], 0.016 * u, WHITE);
      for (let i = 0; i < 3; i++) { const v = 0.25 + i * 0.25; p.stroke([[0.01 * u + 0.02 * u * v - 0.007 * u, y0 - 0.02 * u - 0.08 * u * v], [0.01 * u + 0.02 * u * v + 0.007 * u, y0 - 0.02 * u - 0.08 * u * v + 0.004 * u]], 0.012 * u, RE_PAL.straw); }
      p.poly([[-w0 / 2, y0], [w0 / 2, y0], [w1 / 2, y0 + h], [-w1 / 2, y0 + h]], P.col ?? RE_PAL.cup, 4.4);
      p.poly([[-w0 * 0.47, y0 + h * 0.3], [w0 * 0.47, y0 + h * 0.3], [w0 * 0.44, y0 + h * 0.55], [-w0 * 0.44, y0 + h * 0.55]], rgba(WHITE, 0.85), 0);
      p.ell(0, y0 - 0.006 * u, w0 * 0.58, 0.02 * u, RE_PAL.cupLid, 4);
    } else if (P.kind === "clip") {
      // THE CLIPBOARD: a pale-blue board, a white sheet with ink lines + green ticks, a chrome clip at the top
      const w = 0.22 * u, h = 0.28 * u;
      p.poly(rrect(-w / 2, -h / 2, w / 2, h / 2, 0.02 * u), RE_PAL.clipboard, 4.4);
      p.poly(rrect(-w * 0.4, -h * 0.36, w * 0.4, h * 0.44, 2), RE_PAL.paper, 2.4);
      for (let i = 0; i < 4; i++) { const y = -h * 0.2 + i * h * 0.15; p.stroke([[-w * 0.18, y], [w * 0.3, y]], 2.4, rgba(INK, 0.4)); p.stroke([[-w * 0.33, y - 2], [-w * 0.29, y + 3], [-w * 0.23, y - 6]], 2.6, i < 2 ? "#2aa86a" : rgba(INK, 0.25)); }
      p.poly(rrect(-w * 0.16, -h * 0.55, w * 0.16, -h * 0.4, 3), "#c8ccd8", 3.2);
    } else {
      // THE RUBBER STAMP: a round wooden KNOB handle (in the fist), a short neck, a red block with the dark rubber pad at the bottom
      p.poly(rrect(-0.085 * u, 0.05 * u, 0.085 * u, 0.1 * u, 0.012 * u), RE_PAL.stamp, 4);
      p.poly(rrect(-0.08 * u, 0.1 * u, 0.08 * u, 0.118 * u, 0.006 * u), "#5a1a22", 3);
      p.poly(rrect(-0.02 * u, -0.005 * u, 0.02 * u, 0.055 * u, 0.008 * u), RE_PAL.stampHandle, 3.4);
      p.ell(0, -0.012 * u, 0.042 * u, 0.038 * u, RE_PAL.stampHandle, 4);
      p.ell(-0.012 * u, -0.025 * u, 0.014 * u, 0.009 * u, rgba(WHITE, 0.45), 0);
    }
  }, P.k);
};
const drawCrew = (p: Pen, d: CrewDef, s: CrewS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = d.look, g = p.g;
  if (s.clipY !== undefined) { g.save(); g.beginPath(); g.rect(-3000, -3000, 7000, s.clipY + 3000); g.clip(); }
  if (s.legs) {
    drawLegs(p, standLeg2(s.pelvis, -1, -0.1), standLeg2(s.pelvis, 1, 0.1), L);
    local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  }
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(L.skin, [0.95, 0.88, 0.88]), 4.5));
  g.save(); g.translate(0, -0.5 * (s.shR + s.shL) * 0.03 * UM);
  drawTop(p, B.torso, s.lean, L, LT, { w: 1.06, seed: d.seed, rib: !d.coat && !d.cardigan, neck: !d.coat && !d.cardigan,
    extra: d.coat ? labCoat : d.cardigan ? cardiganFront(L.cloth) : undefined });
  if (d.coat) local(p, B.torso[0], B.torso[1] - TORSO_RY * 0.98, s.lean, () => {   // the mint BOW TIE
    for (const sd of [-1, 1]) p.poly([[0, 0], [sd * 0.07 * UM, -0.03 * UM], [sd * 0.07 * UM, 0.03 * UM]], RE_PAL.bowTie, 3.4);
    p.ell(0, 0, 0.018 * UM, 0.018 * UM, mul(RE_PAL.bowTie, [0.8, 0.8, 0.8]), 3);
  });
  g.restore();
  const hc = crewHC(s), a = HEAD_A;
  local(p, hc[0], hc[1], s.tilt, () => {
    ear(p, a, -1, L.skin, s.earWig); ear(p, a, 1, L.skin, 0);
    const hpz = thru([-0.98 * a, 0.05 * a], [0, -1.02 * a], [0.98 * a, 0.05 * a], 16).concat(thru([0.96 * a, 0.12 * a], [0, 1.0 * a], [-0.96 * a, 0.12 * a], 16));
    p.shadedFill(hpz, L.skin, mul(L.skin, [0.92, 0.8, 0.82]), LT, a, 0.4);
    p.inkRing(hpz, 5.4, 7, 0.4);
    if (d.hair !== "none") hairOn(p, d.hair, d.hairCol, a);
    if (d.band) { const bd = [...thru([-0.99 * a, -0.42 * a], [0, -0.86 * a], [0.99 * a, -0.42 * a], 12), ...thru([0.97 * a, -0.26 * a], [0, -0.7 * a], [-0.97 * a, -0.26 * a], 12)]; p.poly(bd, d.band, 4); }
    const es = (0.78 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.37 * a, -0.05 * a, 0, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: L.skin }), es);
    if (d.glasses) roundGlasses(p, a, 0, 0.37 * a);
    for (const sd of [-1, 1]) { const by = sd < 0 ? s.brow[0] : s.brow[1]; p.stroke(thru([sd * 0.22 * a, -0.38 * a + by], [sd * 0.37 * a, -0.45 * a + by], [sd * 0.52 * a, -0.4 * a + by * 0.8], 6), 0.06 * a, d.hairCol); }
    p.ell(0, 0.2 * a, 0.13 * a, 0.1 * a, mul(L.skin, [0.96, 0.82, 0.78]), 3.4);   // a button nose
    for (const sd of [-1, 1]) p.ell(sd * 0.55 * a, 0.3 * a, 0.12 * a, 0.07 * a, rgba(RE_PAL.cheek, 0.35), 0);
    local(p, 0, 0.56 * a, s.mTilt, () => crewMouth(p, s.m, 0, 0, a / 50, 1));
  });
  if (s.clipY !== undefined) g.restore();
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  for (const P of s.props) drawProp(p, P, UM);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};
const crewPts = (s: CrewS): P2[] => {
  const hc = crewHC(s), r = HEAD_A, pts: P2[] = [[hc[0] - 1.35 * r, hc[1] - 1.45 * r], [hc[0] + 1.35 * r, hc[1] + 1.1 * r], ...armPts([s.aR, s.aL])];
  if (s.legs) pts.push([300, 990], [300 - 0.3 * UM, 900], [300 + 0.3 * UM, 900]);
  else pts.push([300, s.clipY ?? 700]);
  for (const P of s.props) pts.push([P.at[0] - 0.16 * UM, P.at[1] - 0.24 * UM], [P.at[0] + 0.16 * UM, P.at[1] + 0.2 * UM]);
  return pts;
};

// ---------------- the shared arm poses ----------------
const restArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX => arm3(J, S, Wm(S, -sd * 0.03, 0.17 + 0.002 * br, 0.15), [sd, 1, 0.1], hp("rest", sd, false), { ha: -sd * 1.2 });
/** an OPEN palm at chest / shoulder height out to the side (the bop, the shrug, the dance), palm to the lens, fingers up-out */
const palmArm = (J: Proj, S: P2, sd: -1 | 1, dx: number, dy: number, ha: number, dz = 0.16): ArmX => arm3(J, S, Wm(S, sd * dx, dy, dz), [sd, 0.8, -0.2], hp("open", sd, true), { ha: sd * ha });
/** a GRIP in front of the chest (the soda cup, the charger) */
const holdArm = (J: Proj, S: P2, sd: -1 | 1, dx: number, dy: number, dz: number, ha = 0.1): ArmX => arm3(J, S, Wm(S, -sd * dx, dy, dz), [sd, 1, 0.1], hp("grip", sd, false), { ha: -sd * ha });
const gripAt = (A: ArmX): { at: P2; an: number } => ({ at: palmOf(A), an: handAng(A) });
const eyes2 = (lid: number, look: P2, o: { bot?: number; wide?: number } = {}): Eye2 => ({ R: { lid, look, bot: o.bot, wide: o.wide }, L: { lid, look, bot: o.bot, wide: o.wide } });
/** an idle blink (envelope 0..1) every 97 frames at phase ph */
const blinkF = (f: number, ph: number) => { const c = (((f + ph) % 97) + 97) % 97; return c < 2 ? sm(c / 2) : c < 3 ? 1 : c < 5 ? 1 - sm((c - 3) / 2) : 0; };
type Plan = { s: CrewS; J: Proj; K: Card; def: CrewDef };

// ======================================================================================================================
// THE FRIEND (shots 1 + 4)
// ======================================================================================================================
const FRIEND_DEF: CrewDef = { look: mkLook(RE_PAL.friendTop, RE_PAL.friendTopDk, RE_PAL.friendJeans, "#5a86c0", RE_PAL.friendSneaker, RE_PAL.friendTopDk, "#e8b48a"), hair: "curly", hairCol: RE_PAL.friendHair, seed: 44 };
const friendPlan = (id: number, t: number, C: V3): Plan => {
  const f = t * FPS, Fr = friendAt(id, t), K = cardOf(friendSoles(id, t), BEAN_SC, C), J = projector(K, C);
  const br = cycSin(f, 1, 0.37);
  const bop = Fr.bop, li = Fr.listen, bopOn = id === 4 ? k1(f, [[619, 0], [626, 1], [670, 1], [680, 0]]) : 0;
  const sw = Math.sin(((f - 619) / 22.15625) * Math.PI) * bopOn;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.012 * UM * bop], lean = -0.035 * li + 0.003 * br + 0.03 * sw, Bp = bodyPts(pelvis, lean);
  const shR: P2 = [Bp.shR[0], Bp.shR[1] - 0.003 * UM * br], shL: P2 = [Bp.shL[0], Bp.shL[1] - 0.003 * UM * br];
  // RIGHT hand (screen-left, toward BEAN): rest -> the charger at chest (580-586) -> out to the hand-off (592-602) -> back (602-612)
  const rR = restArm(J, shR, -1, br), rL = restArm(J, shL, 1, br);
  const chg = holdArm(J, shR, -1, -0.02, 0.13, 0.22, 0.3);
  const off = J.w3(RE_HANDOFF) as T3;
  const give = armOnto(J, shR, [off[0], off[1]], off[2], [0, -PALM_C], -0.35, hp("grip", -1, false), [-1, 0.9, -0.2]);
  const holdK = id === 4 ? k1(f, [[580, 0], [586, 1], [602, 1], [612, 0]]) : 0;
  let aR = mixUp(J, shR, rR, chg, holdK, 0.03);
  aR = mixUp(J, shR, aR, give, Fr.give, 0.02);
  let aL = rL;
  if (bopOn > 0.001) {
    aR = mixUp(J, shR, aR, palmArm(J, shR, -1, 0.14, 0.1 - 0.03 * bop, 0.3), bopOn, 0.03);
    aL = mixUp(J, shL, aL, palmArm(J, shL, 1, 0.14, 0.1 - 0.03 * bop, 0.3), bopOn, 0.03);
  }
  const props: Prop[] = [];
  if (Fr.charger > 0.005 && f < 602) { const g = gripAt(aR); props.push({ kind: "charger", at: g.at, an: lerp(0, 0.5, Fr.give), k: Fr.charger }); }
  // ---- the face ----
  let look: P2 = [lerp(0, -0.65, li), lerp(0, 0.05, li)], brow: [number, number] = [-2, -2], m: CMouth = "smile", mTilt = 0, lid = 0.05, bot = 0, wide = 0;
  if (Fr.look > 0.01) look = [lerp(look[0], -0.75, Fr.look), lerp(look[1], id === 1 ? 0.35 : 0, Fr.look)];
  if (Fr.skeptic > 0.01) { brow = [lerp(brow[0], 4, Fr.skeptic), lerp(brow[1], -16, Fr.skeptic)]; if (Fr.skeptic > 0.5) { m = "tight"; mTilt = -0.12; } }
  if (Fr.perk > 0.01) { wide = 0.4 * Fr.perk; brow = [brow[0] - 8 * Fr.perk, brow[1] - 8 * Fr.perk]; }
  if (Fr.happy > 0.01) { bot = 0.3 * Fr.happy; m = Fr.happy > 0.5 ? "grin" : "smile"; brow = [lerp(brow[0], -8, Fr.happy), lerp(brow[1], -8, Fr.happy)]; }
  if (Fr.yes > 0.01) { bot = lerp(bot, 0.3, Fr.yes); lid = lerp(lid, 0, Fr.yes); wide = Math.max(wide, 0.25 * Fr.yes); m = Fr.yes > 0.35 ? "bliss" : "grin"; brow = [lerp(brow[0], -18, Fr.yes), lerp(brow[1], -18, Fr.yes)]; look = [lerp(look[0], -0.3, Fr.yes), lerp(look[1], 0, Fr.yes)]; }
  const bl = Fr.yes > 0.3 || Fr.perk > 0.01 ? 0 : blinkF(f, 41);
  const tilt = -0.09 * li + 0.05 * sw + 0.002 * br;
  const hdy = 0.004 * br + 0.012 * Math.abs(sw), hdx = -0.02 * li;
  const earWig = Fr.perk * Math.sin((f - (id === 1 ? 71 : 572)) * 1.4) * 0.9;
  const s: CrewS = { pelvis, lean, shR: 0, shL: 0, aR: safeT(aR, -1), aL: safeT(aL, 1), hdy, hdx, tilt, eyes: eyes2(Math.max(lid, bl), look, { bot, wide }), brow, m, mTilt, earWig, props, legs: true };
  return { s, J, K, def: FRIEND_DEF };
};

// ======================================================================================================================
// THE CLUB (shot 2): THE SCIENTIST, STRANGERS A + B, THE DANCERS
// ======================================================================================================================
const SCI_DEF: CrewDef = { look: mkLook(RE_PAL.coat, RE_PAL.coatDk, "#5a6078", "#3a4058", "#6a4a3a", RE_PAL.coatDk), hair: "short", hairCol: RE_PAL.hair, glasses: true, coat: true, seed: 23 };
const A_DEF: CrewDef = { look: mkLook(RE_PAL.strA, "#d88a1a", "#3a4a7a", "#28345a", "#ff6a8a", "#d88a1a", "#c88a62"), hair: "curly", hairCol: "#3a2418", band: RE_PAL.neonLime, seed: 57 };
const B_DEF: CrewDef = { look: mkLook(RE_PAL.strB, "#5a4ad8", "#4a4a5a", "#30303e", "#3ad8ff", "#5a4ad8", "#ffd9b8"), hair: "bun", hairCol: "#8a5a2a", glasses: true, seed: 66 };
const DANCER_DEFS: CrewDef[] = [
  { look: mkLook(RE_PAL.dancerA, "#d84a6a", "#2a3a6a", "#1c2848", "#ffffff", "#d84a6a", "#f2c49a"), hair: "tuft", hairCol: "#3a2418", seed: 11 },
  { look: mkLook(RE_PAL.dancerB, "#2a98d8", "#4a3a6a", "#30244a", "#ffd23a", "#2a98d8", "#a8704a"), hair: "curly", hairCol: "#1a1214", seed: 12 },
  { look: mkLook(RE_PAL.dancerC, "#98c02a", "#5a3a2a", "#3a2418", "#ff6a8a", "#98c02a", "#ffd9b8"), hair: "bun", hairCol: "#c86a2a", seed: 13 },
  { look: mkLook(RE_PAL.dancerA, "#d84a6a", "#3a3a4a", "#24242e", "#3ad8ff", "#d84a6a", "#e8b48a"), hair: "short", hairCol: "#2a1e24", seed: 14 },
  { look: mkLook(RE_PAL.dancerC, "#98c02a", "#2a3a6a", "#1c2848", "#ffffff", "#98c02a", "#c88a62"), hair: "tuft", hairCol: "#5a3a2a", seed: 15 },
  { look: mkLook(RE_PAL.dancerB, "#2a98d8", "#5a3a2a", "#3a2418", "#ffd23a", "#2a98d8", "#ffd9b8"), hair: "curly", hairCol: "#8a5a2a", seed: 16 },
];
const clubCard = (who: string, C: V3, sc: number): Card => cardOf(clubSoles(who), BEAN_SC * sc, C);
const sciPlan = (id: number, t: number, C: V3): Plan => {
  const f = t * FPS, S = scientistAt(id, t), K = clubCard("sci", C, CLUB_SC), J = projector(K, C);
  const br = cycSin(f, 1, 0.21), ln = S.lean;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]], lean = 0.1 * ln + 0.003 * br, Bp = bodyPts(pelvis, lean);
  const shR: P2 = [Bp.shR[0], Bp.shR[1]], shL: P2 = [Bp.shL[0], Bp.shL[1]];
  const tilt = 0.12 * ln, hdx = 0.045 * ln, hdy = 0.01 * Math.abs(ln) + 0.012 * S.nod + 0.003 * br;
  const hc = crewHC({ pelvis, lean, hdx, hdy });
  // THE CLIPBOARD: a fixed spot in front of his chest below his chin (follows the torso); held at its side edge by ONE hand (R before 297, L after)
  const bc: P2 = [Bp.torso[0] - 0.01 * UM, Bp.torso[1] - 0.1 * UM], bw = 0.22 * UM;
  const edge = (sd: -1 | 1): ArmX => armOnto(J, sd < 0 ? shR : shL, [bc[0] + sd * bw * 0.5, bc[1] + 0.02 * UM], 0.2 * UM, [0, -PALM_C], -sd * 0.35, hp("grip", sd, false), [sd, 1, 0.1]);
  const rR = restArm(J, shR, -1, br), rL = restArm(J, shL, 1, br);
  // THE CUP (the listener's side): his LEFT for A (lean +), his RIGHT for B (lean -)
  const cupOf = (sd: -1 | 1): ArmX => {
    const P: P2 = [hc[0] + sd * 0.25 * UM, hc[1] + 0.06 * UM];
    return armOnto(J, sd < 0 ? shR : shL, P, 0.12 * UM, [0, -PALM_C], -sd * 0.3 + tilt, cupHand(sd), [sd, 1, -0.2]);
  };
  const both = k1(f, [[286, 0], [292, 1], [302, 1], [308, 0]]);
  let aR: ArmX, aL: ArmX;
  if (f < 297) { aR = edge(-1); aL = mixUp(J, shL, rL, edge(1), both, 0.02); }
  else { aL = edge(1); aR = mixUp(J, shR, rR, edge(-1), both, 0.02); }
  if (ln > 0.001) aL = mixUp(J, shL, aL, cupOf(1), S.cup, 0.03);
  if (ln < -0.001) aR = mixUp(J, shR, aR, cupOf(-1), S.cup, 0.03);
  const props: Prop[] = [{ kind: "clip", at: bc, an: -0.06 + 0.5 * lean, k: 1 }];
  const lk = S.look;
  const look: P2 = lk > 1 ? [lerp(0.75, 0, lk - 1), lerp(0.05, -0.9, lk - 1)] : [0.75 * lk, 0.05];
  const imp = k1(f, [[294, 0], [298, 1], [308, 1], [312, 0]]);
  const m: CMouth = Math.abs(ln) > 0.5 || imp > 0.5 ? "o" : "smile";
  const brow: [number, number] = [-4 - 10 * imp, -4 - 10 * imp];
  const s: CrewS = { pelvis, lean, shR: 0, shL: 0, aR: safeT(aR, -1), aL: safeT(aL, 1), hdy, hdx, tilt, eyes: eyes2(blinkF(f, 13), look, { wide: 0.3 * imp }), brow, m, mTilt: 0, earWig: 0, props, legs: true };
  return { s, J, K, def: SCI_DEF };
};
const strangerPlan = (id: number, t: number, C: V3, who: "a" | "b"): Plan => {
  const f = t * FPS, St = strangerAt(id, t), K = clubCard(who, C, CLUB_SC), J = projector(K, C);
  const A = who === "a", bop = St.bop, ph = beatPh(f);
  const meh = A ? 0 : St.bMeh, yes = A ? St.aYes : 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.012 * UM * bop * (1 - 0.6 * meh)];
  const lean = (A ? 1 : -1) * 0.025 * Math.sin(ph * Math.PI * 2) * (1 - meh) + (A ? -0.03 : 0.02), Bp = bodyPts(pelvis, lean);
  const shR: P2 = [Bp.shR[0], Bp.shR[1]], shL: P2 = [Bp.shL[0], Bp.shL[1] - 0.035 * meh * UM];
  // the SODA CUP in the RIGHT hand at chest height; the LEFT hand bops open at chest height (B: the palm-up "meh")
  const aR = holdArm(J, shR, -1, -0.03, 0.13 + 0.01 * bop, 0.2, 0.05);
  let aL = palmArm(J, shL, 1, 0.13, 0.12 - 0.03 * bop, 0.35);
  if (meh > 0.001) aL = mixUp(J, shL, aL, arm3(J, shL, Wm(shL, 0.15, 0.13, 0.2), [1, 0.8, -0.2], hp("open", 1, true), { ha: 1.1 }), meh, 0.02);
  if (yes > 0.001) aL = mixUp(J, shL, aL, palmArm(J, shL, 1, 0.16, 0.02 - 0.03 * bop, 0.25), yes, 0.02);
  const g = gripAt(aR);
  const props: Prop[] = [{ kind: "cup", at: g.at, an: 0, k: 1, col: A ? RE_PAL.cup : RE_PAL.cupB }];
  const nod = St.aNod * yes;
  let m: CMouth = "smile", brow: [number, number] = [-4, -4], bot = 0.15 * bop, mTilt = 0;
  if (yes > 0.01) { m = yes > 0.4 ? "bliss" : "grin"; bot = lerp(bot, 0.5, yes); brow = [-12, -12]; }
  if (meh > 0.01) { m = meh > 0.4 ? "flat" : "smile"; mTilt = 0.22 * meh; brow = [lerp(-4, 4, meh), lerp(-4, -10, meh)]; }
  const look: P2 = A ? [-0.5 * (1 - yes) - 0.1, 0] : [0.5 * (1 - meh), 0.05 + 0.25 * meh];
  const tilt = (A ? -0.06 : 0.06) + 0.05 * Math.sin(ph * Math.PI * 2) * (1 - meh) + 0.08 * meh;
  const s: CrewS = { pelvis, lean, shR: 0, shL: meh, aR: safeT(aR, -1), aL: safeT(aL, 1), hdy: 0.015 * nod + 0.006 * bop, hdx: 0, tilt, eyes: eyes2(blinkF(f, A ? 29 : 61), look, { bot }), brow, m, mTilt, earWig: 0, props, legs: true };
  return { s, J, K, def: A ? A_DEF : B_DEF };
};
const dancerPlan = (id: number, t: number, C: V3, i: number): Plan => {
  const f = t * FPS, who = `d${i}`, K = clubCard(who, C, CLUB_SC * 0.95), J = projector(K, C);
  const ph = (beatPh(f) + i * 0.27) % 1, b = Math.sin(ph * Math.PI) ** 2, sw = Math.sin(ph * Math.PI * 2);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.02 * UM * b], lean = 0.06 * sw, Bp = bodyPts(pelvis, lean);
  const shR: P2 = [Bp.shR[0], Bp.shR[1]], shL: P2 = [Bp.shL[0], Bp.shL[1]];
  let aR: ArmX, aL: ArmX;
  if (i % 2 === 0) {   // RAISE THE ROOF: palms up-out above the shoulders, elbows bent, bouncing
    aR = palmArm(J, shR, -1, 0.17, -0.1 - 0.04 * b, 0.35, 0.1); aL = palmArm(J, shL, 1, 0.17, -0.1 - 0.04 * b, 0.35, 0.1);
  } else {            // THE CHEST SWAY: open palms at chest height swinging side to side
    aR = palmArm(J, shR, -1, 0.1 + 0.05 * sw, 0.1, 0.5, 0.18); aL = palmArm(J, shL, 1, 0.1 - 0.05 * sw, 0.1, 0.5, 0.18);
  }
  void id;
  const s: CrewS = { pelvis, lean, shR: 0, shL: 0, aR: safeT(aR, -1), aL: safeT(aL, 1), hdy: 0.01 * b, hdx: 0, tilt: 0.08 * sw, eyes: eyes2(0.08, [0.2 * sw, 0], { bot: 0.45 }), brow: [-8, -8], m: i % 3 === 0 ? "bliss" : "grin", mTilt: 0, earWig: 0, props: [], legs: true };
  return { s, J, K, def: DANCER_DEFS[i % DANCER_DEFS.length] };
};

// ======================================================================================================================
// THE HEAD (shot 3): THE YES WORKER + THE RIGHT WORKER behind their tall desks
// ======================================================================================================================
const LW_DEF: CrewDef = { look: mkLook(RE_PAL.cardigan, RE_PAL.cardiganDk, "#4a4a5a", "#30303e", "#3a2a22", RE_PAL.cardiganDk), hair: "tuft", hairCol: "#5a3a2a", cardigan: true, seed: 71 };
const RW_DEF: CrewDef = { look: mkLook(RE_PAL.cardiganGrey, "#6a7080", "#4a4a5a", "#30303e", "#3a2a22", "#6a7080", "#f2c49a"), hair: "short", hairCol: "#2a1e24", glasses: true, cardigan: true, seed: 72 };
const wkSoles = (w: "l" | "r"): V3 => at(workerSoles(w), 0, WK_UP, 0);
/** THE YES WORKER's stamp pad contact (world): the card's LOWER-LEFT corner (clear of the "YES!" letters), a touch in front of its face */
export const stampPt = (_id: number, _t: number): V3 => at(HEAD, REQ_END[0] - REQ_W * 0.4, REQ_END[1] - REQ_H * 0.34, REQ_END[2] + 0.02);
const workerPlan = (id: number, t: number, C: V3, w: "l" | "r"): Plan => {
  const f = t * FPS, Wk = workerAt(id, t), K0 = cardOf(wkSoles(w), BEAN_SC * WORKER_SC, C), J = projector(K0, C), K = nearer(K0, C, WK_NEAR);
  const W = (X: V3) => J.w3(X) as T3;
  const br = cycSin(f, 1, w === "l" ? 0.1 : 0.6);
  const D = deskTopAt(w), edge = J.pr(W([D[0], D[1], D[2] - DESK_D / 2]));
  let look: P2 = [0, 0.1], m: CMouth = "smile", brow: [number, number] = [-3, -3], bot = 0, lean = 0.003 * br, tilt = 0, hdy = 0.003 * br, wide = 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  if (w === "l") {
    const hap = Wk.happy, ph = Math.sin(((f - 512) / 7.4) * Math.PI);
    lean += 0.06 * ph * hap; hdy += 0.015 * Math.abs(ph) * hap; tilt = 0.08 * ph * hap;
    const Bp = bodyPts(pelvis, lean), shR: P2 = [Bp.shR[0], Bp.shR[1]], shL: P2 = [Bp.shL[0], Bp.shL[1]];
    // the stamp stands on the desk top in front of his LEFT shoulder (chest height); his LEFT hand rests on its knob, lifts it (494-500) to
    // shoulder height, PRESSES it onto the card's corner (500-509), lifts, sets it back down (514-520), then the happy dance
    const desk = W([D[0] + 0.16, D[1] + 0.135, D[2] + 0.02]);
    const onDesk = arm3(J, shL, [desk[0], desk[1], desk[2]], [1, 1, 0.1], hp("grip", 1, false), { ha: 0 });
    const up = arm3(J, shL, Wm(shL, 0.16, -0.04, 0.2), [1, 0.9, -0.2], hp("grip", 1, false), { ha: -0.35 });
    const sp = W(stampPt(id, t));
    const press = armOnto(J, shL, [sp[0], sp[1]], sp[2], [0, -PALM_C + 0.109 * UM], -0.8, hp("grip", 1, false), [1, 0.9, -0.2]);
    const rR = restArm(J, shR, -1, br);
    const put = k1(f, [[514, 0], [520, 1]]), dz = k1(f, [[520, 0], [526, 1]]);
    let aL = mixUp(J, shL, onDesk, up, Wk.ready * (1 - put), 0.03);
    aL = mixUp(J, shL, aL, press, Wk.slam, 0.01);
    let aR = rR;
    if (hap > 0.001) {
      aL = mixUp(J, shL, aL, palmArm(J, shL, 1, 0.15, 0.06 - 0.03 * Math.abs(ph), 0.3), dz, 0.03);
      aR = mixUp(J, shR, rR, palmArm(J, shR, -1, 0.15, 0.06 - 0.03 * Math.abs(ph), 0.3), hap, 0.03);
    }
    // the stamp: in the fist (its knob in the palm) until it is set down, then standing on the desk
    const deskP = J.pr(desk) as P2, ga = gripAt(aL);
    const props: Prop[] = [dz > 0.001 || (Wk.ready < 0.001 && Wk.slam < 0.001) ? { kind: "stamp", at: [deskP[0], deskP[1] - PALM_C * 0.3], an: 0, k: 1 } : { kind: "stamp", at: ga.at, an: ga.an, k: 1 }];
    // the face: waiting -> up at the neon (oh!) -> toward the card (eager) -> STAMP (determined) -> happy
    const lk = Wk.lLook;
    look = lk <= 1 ? [0.35 * lk, lerp(0.1, -0.9, lk)] : [lerp(0.35, 0.85, lk - 1), lerp(-0.9, -0.2, lk - 1)];
    if (f >= 389 && f < 404) { m = "o"; wide = 0.4 * k1(f, [[389, 0], [392, 1], [400, 1], [404, 0]]); }
    if (lk > 1.2) { m = "grin"; brow = [-8, -8]; }
    if (Wk.slam > 0.3 || Wk.ready > 0.3) { m = "grin"; brow = [-10, -10]; look = [0.9, 0.2]; }
    if (hap > 0.01) { m = "bliss"; bot = 0.5 * hap; brow = [-12, -12]; look = [0, 0]; }
    const s: CrewS = { pelvis, lean, shR: 0, shL: 0, aR: safeT(aR, -1), aL: safeT(aL, 1), hdy, hdx: 0, tilt, eyes: eyes2(hap > 0.5 ? 0.08 : blinkF(f, 7), look, { bot, wide }), brow, m, mTilt: 0, earWig: 0, props, clipY: edge[1], legs: false };
    return { s, J, K, def: LW_DEF };
  }
  // THE RIGHT WORKER: glances at the neon (389-406), watches the card fly over (rLook, following it), THE SHRUG (476-494)
  const sh = Wk.shrug;
  const Bp = bodyPts(pelvis, lean), shR: P2 = [Bp.shR[0], Bp.shR[1] - 0.035 * UM * sh], shL: P2 = [Bp.shL[0], Bp.shL[1] - 0.035 * UM * sh];
  const rR = restArm(J, shR, -1, br), rL = restArm(J, shL, 1, br);
  const aR = mixUp(J, shR, rR, palmArm(J, shR, -1, 0.17, 0.1, 1.0, 0.18), sh, 0.03);
  const aL = mixUp(J, shL, rL, palmArm(J, shL, 1, 0.17, 0.1, 1.0, 0.18), sh, 0.03);
  const neon = k1(f, [[389, 0], [393, 1], [400, 1], [406, 0]]), Pa = pathAt(id, t);
  look = [lerp(0, -0.85, neon), lerp(0.15, -0.5, neon)];
  if (Wk.rLook > 0.01) look = [lerp(look[0], lerp(0.8, -0.8, cl01(Pa.u * 1.3)), Wk.rLook), lerp(look[1], -0.85, Wk.rLook)];
  if (sh > 0.01) { m = "flat"; brow = [lerp(-3, -12, sh), lerp(-3, -12, sh)]; look = [lerp(look[0], -0.3, sh), lerp(look[1], 0, sh)]; tilt = 0.08 * sh; }
  const s: CrewS = { pelvis, lean, shR: sh, shL: sh, aR: safeT(aR, -1), aL: safeT(aL, 1), hdy, hdx: 0, tilt, eyes: eyes2(Math.max(blinkF(f, 53) * (sh > 0.3 ? 0 : 1), 0.06 + 0.25 * sh), look), brow, m, mTilt: 0, earWig: 0, props: [], clipY: edge[1], legs: false };
  return { s, J, K, def: RW_DEF };
};

// ======================================================================================================================
// THE CONTRACT HELPERS + reChars
// ======================================================================================================================
const CACHE = new Map<string, Plan>();
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
type Other = "friend" | "sci" | "a" | "b" | "lw" | "rw";
const planFor = (id: number, t: number, who: string, C?: V3): Plan => {
  const Cc = C ?? camOf(id, F(t)).C, key = `${id}|${who}|${t.toFixed(4)}|${ck(Cc)}`;
  let P = CACHE.get(key);
  if (!P) {
    P = who === "friend" ? friendPlan(id, t, Cc) : who === "sci" ? sciPlan(id, t, Cc) : who === "a" || who === "b" ? strangerPlan(id, t, Cc, who)
      : who === "lw" ? workerPlan(id, t, Cc, "l") : who === "rw" ? workerPlan(id, t, Cc, "r") : dancerPlan(id, t, Cc, Number(who.slice(1)) || 0);
    if (CACHE.size > 160) CACHE.clear();
    CACHE.set(key, P);
  }
  return P;
};
/** the drawn head centre (world) of a supporting character */
export const reCharHead = (id: number, t: number, who: Other | string): V3 => { const P = planFor(id, t, who), hc = crewHC(P.s); return P.J.world([hc[0], hc[1], 0]); };
/** a supporting character's hand (world, the palm centre). side R = his RIGHT (screen-left), L = his LEFT. THE FRIEND's RIGHT holds the
 *  charger; THE SCIENTIST's clipboard hand: R before 297, L after (the other cups); the strangers' RIGHT the soda cup; THE YES WORKER's LEFT
 *  the stamp */
export const reHandAt = (id: number, t: number, who: Other | string, side: "R" | "L" = "R"): V3 => {
  const P = planFor(id, t, who), A = side === "R" ? P.s.aR : P.s.aL, q = palmOf(A);
  return P.J.world(P.J.un(q, A.W[2]));
};
/** the ASKED EAR (world, the drawn ear): "friend" = his RIGHT ear (screen-left), "a" = STRANGER A's RIGHT ear (screen-left), "b" = STRANGER
 *  B's LEFT ear (screen-right) */
export const earAt = (id: number, t: number, who: "friend" | "a" | "b"): V3 => {
  const P = planFor(id, t, who), hc = crewHC(P.s), sd = who === "b" ? 1 : -1, tl = P.s.tilt;
  const v: P2 = [sd * 0.98 * HEAD_A, 0.08 * HEAD_A], q: P2 = [hc[0] + v[0] * Math.cos(tl) - v[1] * Math.sin(tl), hc[1] + v[0] * Math.sin(tl) + v[1] * Math.cos(tl)];
  return P.J.world([q[0], q[1], 0]);
};

export const reChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  const draw = (who: string) => {
    const P = planFor(id, t, who, C), s = P.s;
    windowed(out.places, B, `re|${who}|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, P.K, bbOf(crewPts(s), 0.06 * UM), (p) => drawCrew(p, P.def, s), { shadow: s.legs, cap: 1024 });
    if (s.legs) { const O = P.K.O; blob(out, O[0], 0, O[2] + 0.05, P.K.S / BEAN_SC, 0.45); }
  };
  if (id === 1 || id === 4) draw("friend");
  else if (id === 2) { for (let i = 0; i < 6; i++) draw(`d${i}`); draw("b"); draw("a"); draw("sci"); }
  else if (id === 3) { draw("rw"); draw("lw"); }
};
