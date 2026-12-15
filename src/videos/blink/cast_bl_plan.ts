// OWNER: agent c (cast). BEAN's PLAN for "Blink Blackout" (shots 1, 2, 4, STANDING on the promenade): every pose of his card as a pure function
// of (id, t), keyed off story.ts (blinkAt, hookAt, clockBeanAt, dayAt, endAt). The drawing is cast_bl_bean.ts.
// THE HAND LAW: every hand is the WHOA (flat open palms at CHEST height beside his shoulders), a GRIP (the clicker at shoulder height beside
// his head screen-right; the BLACKOUT / FOLLOW pole in his LEFT fist at chest height, the board ABOVE his head), the PRESENT palm (his RIGHT
// flat palm toward the day clock at chest height), the TA-DA palm (open, out at his side at chest height) or a REST (a loose hand in front of
// his CHEST). Every move blends WRIST TARGETS on paths that never dip (mixUp) and the hands per joint; safeT wherever a twist passes edge-on.
// No hand ever below his chest line; arms never cross his face.
//   SHOT 1: FRAME 0 = mid-blink: his LEFT eye (screen-right) under a HEAVY half lid, his RIGHT eye WIDE + shocked, brows up, a small "o",
//     the WHOA; 14-24 the left hand takes the clicker (it pops 18-24), the right goes to a rest; 26-50 the thumb clicks (the button dips), he
//     glances at it (30-54), "15" impressed; 56-76 the clicker drifts in a little (stays in frame in C1face); 96-104 it shrinks away; 104-122 the
//     left fist rises to the pole grip; "BLACKOUT" pops 132-137 (settled 138) + the TA-DA (right palm out) + a proud grin; the poof 166-174.
//   SHOT 2: beside the day clock: idle; PRESENTS it (226-280, right palm toward it), impressed at "10%"; "closed": eyes droop shut (blinkAt), a
//     sleepy smile, a slow nod, the head sinks a little; THE PAUSE: peeks at the moon with his LEFT eye, then both, "ooh", blinks.
//   SHOT 4: FOLLOW in his LEFT fist (pops 621-627), a proud grin + a smug nod (640-660), blink 652; the POOF 676-684; both hands fly back to
//     the WHOA (684-700), the shocked face (696-706), the heavy lid (701-709) = FRAME 0 (THE LOOP).
import { V3, FPS, hookAt, clockBeanAt, dayAt, endAt, blinkAt, beanSoles, cycSin } from "./story";
import { Card } from "./fx_cam";
import { P2, lerp, cl01 } from "./cast_kit";
import { headDefaultsNB, NbHeadS, Mouth } from "./cast_nb";
import { UM, handP, PALM_C, BEAN_SC, HandP, palmOf } from "./cast_rl_limb";
import { bodyPts, HEAD_R_U, PELVIS0, rotP } from "./cast_rl_bean";
import { F, sm, camOf, projector, Proj, ArmX, arm3, armOnto, bbOf, BB } from "./cast_tn_kit";
import { BlBeanS, Eyes } from "./cast_bl_bean";
import { standLeg2, legPts2, legKey, armPts, mixUp, safeT } from "./cast_bl_kit";

export const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
type T3 = [number, number, number];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hand = (n: "rest" | "flat" | "grip" | "open", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });

// ======================================================================================================================
// THE ARMS (card-local 3D units; S = the shoulder on the card; sd -1 = his RIGHT (screen-left), +1 = his LEFT (screen-right))
// ======================================================================================================================
/** THE WHOA: a flat open palm up at CHEST height beside his shoulder (palm to the lens, fingers together + up, tilted out), elbow bent */
const whoaArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX =>
  arm3(J, S, Wm(S, sd * 0.15, 0.075 + 0.002 * br, 0.2), [sd, 0.75, -0.15], hand("flat", sd, true), { ha: sd * 0.32 });
/** THE REST: a loose hand in front of his CHEST (the back of the hand to the lens, fingers relaxed toward his middle) */
const restArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX =>
  arm3(J, S, Wm(S, -sd * 0.085, 0.165 + 0.002 * br, 0.15), [sd, 1, 0.1], hand("rest", sd, false), { ha: -sd * 1.2 });
/** THE GRIP on the sign pole (his LEFT fist at CHEST height out at his side; the pole runs straight up through the fist) */
const gripArm = (J: Proj, S: P2): ArmX => arm3(J, S, Wm(S, 0.15, 0.06, 0.12), [1, 0.8, -0.3], handP("grip", 1, false), { ha: 0.04 });
/** THE PRESENT palm (his RIGHT, flat, palm to the lens, fingers toward the day clock screen-left, chest height) */
const presentArm = (J: Proj, S: P2): ArmX => arm3(J, S, Wm(S, -0.23, 0.09, 0.14), [-1, 0.6, -0.2], hand("flat", -1, true), { ha: -1.2 });
/** THE TA-DA palm (his RIGHT, open, palm up-out at his side, chest height) */
const tadaArm = (J: Proj, S: P2): ArmX => arm3(J, S, Wm(S, -0.2, 0.07, 0.16), [-1, 0.7, -0.2], hand("open", -1, true), { ha: -0.85 });
// ======================================================================================================================
// THE FACES
// ======================================================================================================================
const mixM = (h: NbHeadS, a: Mouth, b: Mouth, k: number) => { const u = cl01(k); if (u < 0.02 || a === b) { h.mouth = a; } else if (u > 0.98) { h.mouth = b; } else { h.mouth = a; h.mouthB = b; h.mouthK = u; } };

// ======================================================================================================================
// BEAN's PLAN
// ======================================================================================================================
export type BeanPlan = { K: Card; J: Proj; s: BlBeanS; bb: BB; hc: P2; tilt: number; top: P2; key: unknown[] };
const bodyCard = (id: number, t: number, f: number): Card => {
  const S = beanSoles(id, t), Fw = camOf(id, f).F;
  return { O: [S[0], 0, S[2]], S: BEAN_SC, yaw: Math.atan2(-Fw[0], -Fw[2]), roll: 0 };
};
export const beanPlan = (id: number, t: number, C: V3, lt: number): BeanPlan => {
  const f = t * FPS, fi = F(t);
  const K = bodyCard(id, t, fi), J = projector(K, C);
  const Hk = hookAt(id, t), Cb = clockBeanAt(id, t), Dy = dayAt(id, t), E = endAt(id, t), Bl = blinkAt(t);
  const br = cycSin(f);
  // ---- the body (breathing; a little hop of pride; the sleepy sag) ----
  const sleepy = id === 2 ? Cb.sleepy : 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  const lean = 0.004 * br;
  const B = bodyPts(pelvis, lean);
  const lift = -0.003 * UM * br + 0.012 * UM * sleepy;
  const shR: P2 = [B.shR[0], B.shR[1] + lift], shL: P2 = [B.shL[0], B.shL[1] + lift];
  // ---- the arms ----
  let aR: ArmX, aL: ArmX;
  const wR = whoaArm(J, shR, -1, br), wL = whoaArm(J, shL, 1, br), rR = restArm(J, shR, -1, br), rL = restArm(J, shL, 1, br), gL = gripArm(J, shL);
  if (id === 1) {
    // THE CLICKER fist (interior draws the clicker at heldClickerC = handAt L + 0.2 m up): his LEFT fist out at SHOULDER height
    // screen-right so the clicker sits up beside his head (never over it), drifting a touch inward 56-76 as it shrinks (C1face frame)
    const dr = k1(f, [[56, 0], [76, 1]]);
    const cA = arm3(J, shL, Wm(shL, lerp(0.3, 0.24, dr), -0.02 + 0.002 * br, 0.12), [0.4, 1, -0.3], handP("grip", 1, false), { ha: 0.04 });
    // LEFT: whoa -> the clicker (14-22) -> hold -> the pole grip (102-120)
    aL = mixUp(J, shL, wL, cA, k1(f, [[14, 0], [22, 1]]), 0.03);
    if (f >= 100) aL = mixUp(J, shL, cA, gL, k1(f, [[102, 0], [120, 1]]), 0.03);
    // RIGHT: whoa -> rest (14-26) -> the ta-da (130-137) -> rest (164-172)
    aR = mixUp(J, shR, wR, rR, k1(f, [[14, 0], [26, 1]]), 0.03);
    if (f >= 126) aR = mixUp(J, shR, rR, tadaArm(J, shR), k1(f, [[128, 0], [136, 1], [164, 1], [172, 0]]), 0.03);
  } else if (id === 2) {
    aL = rL;
    aR = mixUp(J, shR, rR, presentArm(J, shR), Cb.present, 0.03);
  } else {
    // shot 4: FOLLOW grip (from the cut) -> THE POOF -> the WHOA (684-700); right: rest -> whoa
    aL = mixUp(J, shL, gL, wL, E.whoa, 0.03);
    aR = mixUp(J, shR, rR, wR, E.whoa, 0.03);
  }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // ---- the legs ----
  const legR = standLeg2(pelvis, -1, -0.1), legL = standLeg2(pelvis, 1, 0.1);
  // ---- the face + the head ----
  const h: NbHeadS = headDefaultsNB(lt, Math.floor(f / 2) % 2);
  let brow: [number, number] = [-4, -4], asym = 0, blush = 0.25, tilt = 0, headDy = 0.004 * UM * br, headDx = 0;
  let mA: Mouth = "smile", mB: Mouth = "smile", mk = 0;
  let wideR = 0, wideL = 0, heavyL = 0, look: P2 = [0, 0];
  let lidR = Bl.r, lidL = Bl.l, botR = 0, botL = 0;
  const loopLid = f < 10 || f > 690;
  if (id === 1 || id === 4) {
    const shock = id === 1 ? Hk.shock : E.shock, proud = id === 1 ? Hk.proud : E.grin * (1 - E.shock);
    const lk = id === 1 ? Hk.look : 0;
    wideR = shock; wideL = 0.35 * shock;
    heavyL = loopLid ? 1 : 0;
    brow = [lerp(-4, -24, shock), lerp(-4, -19, shock)]; asym = 9 * shock;
    if (proud > 0.01) { brow = [lerp(brow[0], -13, proud), lerp(brow[1], -15, proud)]; blush = 0.25 + 0.2 * proud; }
    look = [0.85 * lk, -0.35 * lk];
    // mouths: the small shocked "o" -> a smile (impressed "o" at the clicker's "15") -> the proud grin
    const imp = id === 1 ? k1(f, [[44, 0], [50, 1], [62, 1], [68, 0]]) : 0;
    if (shock > 0.5) { mA = "ooh"; mB = "ooh"; }
    else if (imp > 0.01) { mA = "smile"; mB = "ooh"; mk = imp; }
    else if (proud > 0.01) { mA = "smile"; mB = "grin"; mk = proud; }
    if (id === 1 && shock <= 0.5 && shock > 0.38) { mA = "smile"; mB = "ooh"; mk = (shock - 0.38) / 0.12; }
    if (id === 4 && shock > 0.01 && shock <= 0.5) { mA = E.grin > 0.5 ? "grin" : "smile"; mB = "ooh"; mk = shock / 0.5; }
    tilt = -0.03 * proud + 0.035 * lk;
    headDy += -0.008 * UM * shock - 0.006 * UM * proud;
    if (id === 4) { tilt += 0.05 * E.nod; headDy += 0.012 * UM * Math.max(0, E.nod); }
  } else {
    // shot 2: idle smile -> PRESENT (look at the clock, impressed "o" at "10%") -> sleepy (a soft smile, the nod) -> the peek + "ooh"
    const pr = Cb.present, imp = k1(f, [[236, 0], [240, 1], [252, 1], [260, 0]]) * Dy.label;
    look = [-0.75 * pr, -0.15 * pr];
    brow = [lerp(-4, -14, imp), lerp(-4, -16, imp)];
    if (imp > 0.01) { mA = "smile"; mB = "ooh"; mk = imp; }
    if (sleepy > 0.01) { mA = "smile"; mB = "content"; mk = sleepy; brow = [lerp(brow[0], 5, sleepy), lerp(brow[1], 3, sleepy)]; blush = 0.25 + 0.2 * sleepy; }
    tilt = 0.09 * sleepy + 0.05 * Cb.nod - 0.02 * pr;
    headDy += 0.03 * UM * sleepy + 0.012 * UM * Math.max(0, Cb.nod);
    if (Cb.peek > 0.01) {
      const pk = Cb.peek, ooh = k1(f, [[362, 0], [366, 1], [396, 1], [404, 0]]);
      look = [lerp(look[0], -0.55, pk), lerp(look[1], -0.65, pk)];
      brow = [lerp(brow[0], -16, ooh), lerp(brow[1], -18, ooh)];
      if (ooh > 0.01) { mA = "content"; mB = "ooh"; mk = ooh; }
      tilt += -0.04 * pk;
    }
  }
  h.brow = brow; h.browAsym = asym; h.blush = blush;
  mixM(h, mA, mB, mk);
  const eyes: Eyes = { R: { lid: lidR, bot: botR, wide: wideR * (1 - lidR), look }, L: { lid: lidL, bot: botL, wide: wideL * (1 - lidL), look, heavy: heavyL } };
  const s: BlBeanS = { light: lt, ph: Math.floor(f / 2) % 2, pelvis, lean, legR, legL, armR: aR, armL: aL, head: h, headTilt: tilt, headDy, headDx, eyes };
  const hc: P2 = [B.head[0] + headDx, B.head[1] + headDy];
  const top: P2 = rotP([hc[0], hc[1] - 1.3 * HEAD_R_U], hc, tilt);
  const pts: P2[] = [hc, [hc[0], hc[1] - 1.5 * HEAD_R_U], [hc[0] - 1.6 * HEAD_R_U, hc[1]], [hc[0] + 1.6 * HEAD_R_U, hc[1] + 0.9 * HEAD_R_U], ...legPts2(legR), ...legPts2(legL), ...armPts([aR, aL]), [300, 990]];
  void lidL; void botL;
  return { K, J, s, bb: bbOf(pts, 0.1 * UM), hc, tilt, top, key: [legKey(legR), legKey(legL)] };
};

// ---------------- the plan cache ----------------
const PLAN_CACHE = new Map<string, BeanPlan>();
export const beanShot = (id: number) => id === 1 || id === 2 || id === 4;
export const planAt = (id: number, t: number, C?: V3): BeanPlan => {
  const Cc = C ?? camOf(id, F(t)).C, k = `${id}|${t.toFixed(5)}|${Cc.map((v) => v.toFixed(4)).join(",")}`;
  let P = PLAN_CACHE.get(k);
  if (!P) { P = beanPlan(id, t, Cc, -2.3); if (PLAN_CACHE.size > 64) PLAN_CACHE.clear(); PLAN_CACHE.set(k, P); }
  return P;
};
