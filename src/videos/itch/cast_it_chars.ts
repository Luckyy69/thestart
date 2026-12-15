// OWNER: agent c (cast). The supporting characters of "Contagious Itch" (window cards), on the shared figure kit (cast_it_kit: long sleeves
// to the wrist, THE CLAW, seated 3D legs, crew heads) + the ONE limb design (arm3) + the ONE finger-level hand. Every hand is a REST, a GRIP,
// OPEN, a palm-up SHRUG or THE CLAW (scratching: all four fingers curled together). SCRATCHING ONLY on the back / top of the head, the elbow,
// the upper arm (at chest height), the side / back of the neck or the upper back over the shoulder. No hands in laps; arms never cross a face;
// every transition travels at chest height or above (mixUp).
//   THE STRANGER (shot 1): seated on bench B (mustard cable-knit jumper, brown cords, green beanie, round glasses), forearms along his
//     backrest; THE THREE SCRATCHES (scratchAt): 90 back of the head (his LEFT claw beside the beanie's edge, elbow up + out), 111 his LEFT
//     ELBOW (raised at shoulder height; his RIGHT claw rakes it in front of his upper chest), 130 his upper back OVER his RIGHT shoulder (the
//     elbow up beside his head, screen-left: never across his face); blissful; the sigh.
//   THE ROW (shot 2): five seated beans (arms folded HIGH; the yawner's along the backrest): head / upper arm / neck / head scratches ON
//     DOMINO_F, the yawner's round "O" (no tongue, no hands at the face), 3 catches it.
//   THE OPERATOR (shot 3): a tiny BEAN-alike (his nb head) in an orange boiler suit + a headset, standing on a hidden STEP behind the console
//     (the console hides him below the chest): hands on the console edge, then ONE fist per overhead PULL CORD beside his head (leverKnobAt),
//     frozen; slides to the console's end, picks up the STAMP at STAMP_REST (460), hops down, trots to his CRATE beside the chart, extends the
//     stamp's telescopic handle and SLAMS it onto each stamp spot (scanBodyAt.stampPt); the shrug.
//   THE DETECTIVE (shot 3): trench coat (collar up, belt), fedora, on a CRATE beside the chart; a dark silhouette (eyes glinting) until the
//     lamp; arms folded high -> his LEFT hand raises a long-handled MAGNIFIER whose glass tracks scanBodyAt.armPt on screen (never in front
//     of his face), his RIGHT hand on his lapel; grim nods; the shrug.
//   BRAINY (shot 4): a pink brain blob with big eyes, tiny legs, pink sleeves, whistling (pucker), hands behind its back holding a white
//     feather (plume over its shoulder), the sheepish wave, the hop + the sink into BEAN's hair (its card shrinks uniformly to 0).
// CONTRACT NOTES (story owner): the operator's path after 455 + his crate spot (OP_X) and the detective's spot (DET_X) differ from
// operatorSoles / DET_L so both stay whole in C3scan and reach the chart (see the report).
import { Pen, INK, mul } from "../bridge/toon";
import { Stage } from "../bridge/cast";
import { V3, FPS, IT_PAL, WORKER_SC, STRANGER_SC, ROW_SC, ROW_N, ROW_YAW, BENCH_B_YAW, BRAINY_SC, OP_L, OP_SCAN_L, DET_L, CONSOLE_TOP, CONSOLE_C,
  CONSOLE_D, BRAIN, strangerSeatAt, rowSeatAt, brainySoles, scratchAt, dominoAt, operatorAt, leverAt, detectiveAt, scanAt, brainyAt,
  cycSin } from "./story";
import { CamB, Card, nearer, cardOf } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, face, Expr, cl01 } from "./cast_kit";
import { UM, handP, palmOf, PALM_C, BEAN_SC } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RY, rlHead, HEAD_K } from "./cast_rl_bean";
import { TORSO_RX } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS } from "./cast_nb";
import { B_A } from "./cast_bean";
import { F, fkey, sm, camOf, projector, Proj, arm3, armOnto, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { leverKnobAt, STAMP_REST, scanBodyAt } from "./body";
import { Look, sleeveArm, armPts, clawH, mixUp, safeT, seatLegs3, projLeg, legPts2, legKey, drawLegs, drawTop, standLeg2, headShape, crewMouth, CMouth,
  hairOn, Hair, roundGlasses, beanie } from "./cast_it_kit";
import type { Layer } from "./cast_it_bean";

type L2 = ReturnType<typeof projLeg>;
type T3 = [number, number, number];
const LT = -2.3;
const HIP_J = 0.47;
const HEAD_A = 0.235 * UM;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const lin = (a: number, b: number, u: number) => a + (b - a) * u;
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];

// ======================================================================================================================
// THE FIGURE (one renderer for every crew character)
// ======================================================================================================================
type Arm = { A: ArmX; ly: Layer };
type CrewH = { kind: "crew"; a: number; skin: string; seed: number; e: Expr; look: P2; lid: number; m: CMouth; mk: number; hair: Hair; hairCol: string;
  hat?: "beanie" | "fedora" | "cap"; hatCol?: string; glasses?: boolean; shift: number; ph: number };
type NbH = { kind: "nb"; h: NbHeadS; yaw: number; headset?: boolean };
type FigS = {
  L: Look; pelvis: P2; lean: number; seated?: [L2, L2]; stand?: [L2, L2]; arms: Arm[]; head: CrewH | NbH; hdy: number; tilt: number;
  topW?: number; seed?: number; garment?: "jumper" | "hoodie" | "suit" | "trench" | "plain"; dark?: number;
};
const skinOf = (s: FigS) => (s.head.kind === "crew" ? s.head.skin : "#ffdcc0");
const headC = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
/** the garment details (torso-local, clipped) */
const garment = (kind: FigS["garment"], L: Look) => (p: Pen) => {
  const dk = L.clothDk;
  if (kind === "jumper") { // cable knit: three twisted cables
    for (const cx of [-0.42, 0, 0.42]) for (let i = 0; i < 9; i++) {
      const y = (-0.85 + i * 0.19) * TORSO_RY, x = cx * TORSO_RX;
      p.stroke(thru([x - 0.06 * TORSO_RX, y], [x, y + 0.06 * TORSO_RY], [x + 0.06 * TORSO_RX, y + 0.15 * TORSO_RY], 6), 2.4, rgba(dk, 0.65));
      p.stroke(thru([x + 0.06 * TORSO_RX, y], [x, y + 0.06 * TORSO_RY], [x - 0.06 * TORSO_RX, y + 0.15 * TORSO_RY], 6), 2.4, rgba(dk, 0.45));
    }
  } else if (kind === "hoodie") { // a kangaroo pocket seam + drawstrings
    p.stroke(thru([-0.5 * TORSO_RX, 0.78 * TORSO_RY], [0, 0.3 * TORSO_RY], [0.5 * TORSO_RX, 0.78 * TORSO_RY], 10), 2.6, rgba(dk, 0.7));
    for (const sd of [-1, 1]) p.stroke([[sd * 0.08 * TORSO_RX, -0.92 * TORSO_RY], [sd * 0.1 * TORSO_RX, -0.45 * TORSO_RY]], 3, rgba(WHITE, 0.85));
  } else if (kind === "suit") { // the boiler suit: a zip line + a chest pocket + a blank name patch
    p.stroke([[0.02 * TORSO_RX, -TORSO_RY], [0.02 * TORSO_RX, TORSO_RY]], 3, rgba(dk, 0.9));
    p.poly(rrect(0.25 * TORSO_RX, -0.55 * TORSO_RY, 0.62 * TORSO_RX, -0.2 * TORSO_RY, 4), rgba(dk, 0.35), 2.4);
    p.poly(rrect(-0.62 * TORSO_RX, -0.5 * TORSO_RY, -0.24 * TORSO_RX, -0.3 * TORSO_RY, 6), "#fff4dc", 2.2);
  } else if (kind === "trench") { // double-breasted buttons + the belt
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) p.ell(sd * 0.28 * TORSO_RX, (-0.45 + i * 0.3) * TORSO_RY, 0.05 * TORSO_RX, 0.05 * TORSO_RX, "#6a4a2a", 2);
    p.poly(rrect(-1.2 * TORSO_RX, 0.42 * TORSO_RY, 1.2 * TORSO_RX, 0.58 * TORSO_RY, 0), L.clothDk, 2.6);
    p.poly(rrect(-0.12 * TORSO_RX, 0.38 * TORSO_RY, 0.12 * TORSO_RX, 0.62 * TORSO_RY, 3), null, 3);
  }
};
const fedora = (p: Pen, a: number, col: string) => {
  const dk = mul(col, [0.7, 0.7, 0.72]);
  p.ell(0, -0.62 * a, 1.32 * a, 0.24 * a, col, 4.6);
  const cr = [...thru([-0.78 * a, -0.62 * a], [-0.82 * a, -1.2 * a], [-0.5 * a, -1.42 * a], 8), ...thru([-0.5 * a, -1.42 * a], [0, -1.24 * a], [0.5 * a, -1.42 * a], 8).slice(1),
    ...thru([0.5 * a, -1.42 * a], [0.82 * a, -1.2 * a], [0.78 * a, -0.62 * a], 8).slice(1)];
  p.poly(cr, col, 4.6);
  p.clip(cr, () => p.poly(rrect(-1 * a, -0.86 * a, 1 * a, -0.66 * a, 0), dk, 0));
  p.poly(cr, null, 4.6);
  p.stroke(thru([-0.4 * a, -1.3 * a], [-0.5 * a, -1.0 * a], [-0.45 * a, -0.9 * a], 6), 3, rgba(WHITE, 0.3));
};
const cap = (p: Pen, a: number, col: string) => {
  const c = thru([-1.0 * a, -0.3 * a], [0, -1.32 * a], [1.0 * a, -0.3 * a], 16);
  p.poly(c, col, 4.6);
  p.poly([[-1.0 * a, -0.34 * a], [-1.55 * a, -0.2 * a], [-1.5 * a, -0.08 * a], [-0.95 * a, -0.2 * a]], mul(col, [0.8, 0.8, 0.85]), 4.2);
  p.dot(0, -1.18 * a, 0.08 * a, mul(col, [0.8, 0.8, 0.85]));
};
/** the headset (nb head units, B_A): a band over the head, ear cups, the mic boom ending beside the mouth (never over it) */
const headset = (p: Pen) => {
  const a = B_A;
  const band = thru([-1.02 * a, 0.0], [0, -1.42 * a], [1.02 * a, 0.0], 18);
  p.stroke(band, 0.1 * a + 9, INK); p.stroke(band, 0.1 * a, IT_PAL.headset);
  p.stroke(band.slice(4, 14).map(([x, y]) => [x, y - 0.02 * a] as P2), 0.025 * a, rgba(WHITE, 0.35));
  const boom = thru([-1.0 * a, 0.12 * a], [-0.9 * a, 0.58 * a], [-0.5 * a, 0.64 * a], 10);
  p.stroke(boom, 0.05 * a + 8, INK); p.stroke(boom, 0.05 * a, "#3a3a44");
  p.ell(-0.47 * a, 0.64 * a, 0.08 * a, 0.07 * a, "#3a3a44", 4);
  for (const sd of [-1, 1]) { p.ell(sd * 1.02 * a, 0.06 * a, 0.2 * a, 0.27 * a, IT_PAL.headset, 4.6); p.ell(sd * 1.02 * a - sd * 0.04 * a, 0.0, 0.07 * a, 0.1 * a, rgba(WHITE, 0.25), 0); }
};
const drawHead = (p: Pen, s: FigS) => {
  const hc = headC(s), H = s.head;
  if (H.kind === "nb") {
    rlHead(p, H.h, hc, H.yaw, s.tilt, 0, 0, HEAD_K, 1);
    if (H.headset) local(p, hc[0], hc[1], s.tilt, () => headset(p), HEAD_K);
    return;
  }
  local(p, hc[0], hc[1], s.tilt, () => {
    const a = H.a, u = a / 50, sx = H.shift * a * 0.45;
    headShape(p, a, H.skin, LT, H.seed, H.hat !== "beanie");
    face(p, { e: H.e, look: H.look, k: 1 }, a, H.skin, H.lid, { skipMouth: true, shift: H.shift, nose: mul(H.skin, [0.92, 0.78, 0.74]) });
    crewMouth(p, H.m, sx * 0.9, 0.45 * a, u, H.mk);
    if (H.glasses) roundGlasses(p, a, sx, 0.37 * a * (1 - 0.2 * Math.abs(H.shift)));
    if (H.hat === "beanie") { hairOn(p, "short", H.hairCol, a * 0.98); beanie(p, a, H.hatCol ?? IT_PAL.strBeanie, H.ph); }
    else if (H.hat === "fedora") { hairOn(p, "short", H.hairCol, a); fedora(p, a, H.hatCol ?? IT_PAL.detHat); }
    else if (H.hat === "cap") { hairOn(p, "short", H.hairCol, a); cap(p, a, H.hatCol ?? IT_PAL.rowHat); }
    else hairOn(p, H.hair, H.hairCol, a);
  });
};
const drawFig = (p: Pen, s: FigS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = s.L;
  const pass = (ly: Layer) => { for (const a of s.arms) if (a.ly === ly) sleeveArm(p, a.A, L, "all", LT); };
  pass("back");
  if (s.stand) drawLegs(p, s.stand[0], s.stand[1], L);
  if (s.garment === "trench") local(p, s.pelvis[0], s.pelvis[1], s.lean, () => {
    // the coat's skirt (to the knees, a back vent)
    const sk: P2[] = [[-0.2 * UM, -0.08 * UM], [0.2 * UM, -0.08 * UM], [0.25 * UM, 0.26 * UM], [-0.25 * UM, 0.26 * UM]];
    p.poly(sk, L.cloth, 5); p.stroke([[0.01 * UM, 0.0], [0.02 * UM, 0.25 * UM]], 3, rgba(L.clothDk, 0.9));
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(skinOf(s), [0.95, 0.88, 0.88]), 4.5));
  drawTop(p, B.torso, s.lean, L, LT, { w: s.topW ?? 1.04, seed: s.seed ?? 61, rib: s.garment !== "trench" && s.garment !== "suit", extra: garment(s.garment, L), neck: s.garment !== "trench" });
  if (s.garment === "trench") local(p, B.torso[0], B.torso[1], s.lean, () => {
    // the collar UP (two flaps standing beside the neck)
    for (const sd of [-1, 1]) p.poly([[sd * 0.02 * UM, -TORSO_RY + 0.1 * UM], [sd * 0.13 * UM, -TORSO_RY - 0.05 * UM], [sd * 0.17 * UM, -TORSO_RY + 0.04 * UM], [sd * 0.09 * UM, -TORSO_RY + 0.14 * UM]], mul(L.cloth, [1.06, 1.04, 1.02]), 4);
  });
  if (s.seated) {
    local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, 0.0, 0.2 * UM, 0.07 * UM, L.pants, 5));
    drawLegs(p, s.seated[0], s.seated[1], L);
  }
  pass("front");
  drawHead(p, s);
  pass("top");
  p.ol = olS;
};
/** a dark silhouette over the whole card (the detective before the lamp): the eyes glint */
const darken = (p: Pen, k: number, eyes?: [P2, P2]) => {
  if (k < 0.01) return;
  const g = p.g;
  g.save(); g.globalCompositeOperation = "source-atop"; g.fillStyle = `rgba(14,10,26,${(0.6 * k).toFixed(3)})`; g.fillRect(-4000, -4000, 9000, 9000); g.restore();
  if (eyes && k > 0.3) for (const e of eyes) p.ell(e[0], e[1], 0.016 * UM, 0.009 * UM, rgba("#fff4c8", 0.9 * k), 0);
};
const figPts = (s: FigS): P2[] => {
  const hc = headC(s), r = HEAD_A;
  const pts: P2[] = [[hc[0] - 1.6 * r, hc[1] - 1.75 * r], [hc[0] + 1.6 * r, hc[1] + r], [s.pelvis[0] - 0.3 * UM, s.pelvis[1] + 0.1 * UM], [s.pelvis[0] + 0.3 * UM, s.pelvis[1]]];
  if (s.seated) pts.push(...legPts2(s.seated[0]), ...legPts2(s.seated[1]));
  if (s.stand) pts.push(...legPts2(s.stand[0]), ...legPts2(s.stand[1]));
  pts.push(...armPts(s.arms.map((a) => a.A)));
  return pts;
};
const figKey = (s: FigS) => fkey({ ...s, arms: s.arms.map((a) => ({ A: armKey(a.A), ly: a.ly })), seated: s.seated?.map(legKey), stand: s.stand?.map(legKey) });

// ---------------- shared arm poses ----------------
/** arms FOLDED HIGH on the chest (R in front) */
const foldArm = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX =>
  sd < 0
    ? arm3(J, S, Wm(S, 0.275, 0.1 + 0.004 * br, 0.17), [-1, 1, 0.45], { ...handP("rest", -1, false), tw: 0.1 }, { ha: 1.45 })   // (QA B1) wrists at the armpit line
    : arm3(J, S, Wm(S, -0.265, 0.125 + 0.004 * br, 0.12), [1, 1, 0.45], { ...handP("rest", 1, false), tw: 0.1 }, { ha: -1.5 });
/** a forearm along the backrest (out + back at shoulder height, the hand draped over the rail) */
const railArm = (J: Proj, S: P2, sd: -1 | 1, br = 0, out = 0.28): ArmX =>
  arm3(J, S, Wm(S, sd * out, 0.1 + 0.003 * br, -0.3), [sd * 0.4, 0.3, -1], handP("rest", sd, false), { ha: sd * 2.85 });
/** THE BACK-OF-THE-HEAD claw (his LEFT, screen-right): elbow up + out, the claw beside the upper back of the head, fingertips tucked behind
 *  the hair (drawn under the head) */
const headScratch = (J: Proj, hc: P2, S: P2, st: number, sd: -1 | 1 = 1): ArmX =>
  arm3(J, S, [hc[0] + sd * (0.255 + 0.012 * st) * UM, hc[1] - (0.05 + 0.025 * st) * UM, -0.06 * UM], [sd, -0.55, -0.35], clawH(sd, false, st), { ha: -sd * (0.75 + 0.12 * st) });
/** the NECK claw (his LEFT): fingertips on the side / back of the neck under the jaw */
const neckScratch = (J: Proj, B: ReturnType<typeof bodyPts>, st: number, sd: -1 | 1 = 1): ArmX =>
  arm3(J, sd < 0 ? B.shR : B.shL, [B.neck[0] + sd * (0.15 + 0.01 * st) * UM, B.neck[1] - (0.0 + 0.02 * st) * UM, -0.02 * UM], [sd, 0.3, -0.35], clawH(sd, false, st), { ha: -sd * (1.15 + 0.1 * st) });
/** a claw raking the card point P at depth z (the hand-local fingertip point lands on P; fingers toward ha) */
const rakeAt = (J: Proj, S: P2, P: P2, z: number, ha: number, sd: -1 | 1, st: number, pole: T3): ArmX =>
  armOnto(J, S, P, z, [0, -0.085 * UM], ha, clawH(sd, false, st), pole);

// ======================================================================================================================
// SEATED CARDS (the body card faces the camera; the drawn card sits in front of the seat's front edge)
// ======================================================================================================================
const seatCard = (seat: V3, sc: number, B: CamB, C: V3): { J: Proj; K: Card; K0: Card } => {
  const K0: Card = { O: [seat[0], 0, seat[2]], S: BEAN_SC * sc, yaw: Math.atan2(-B.F[0], -B.F[2]), roll: 0 };
  return { K0, J: projector(K0, C), K: nearer(K0, C, 0.34) };
};
const seatPelvis = (sc: number, hop = 0): P2 => [300, 975 - ((HIP_J + hop) * UM) / sc];
const seatLegsOf = (J: Proj, seat: V3, yaw: number, sc: number): [L2, L2] => {
  const L = seatLegs3([seat[0], HIP_J, seat[2]], yaw, sc, 0, { spread: 0.1, fwd: 0.25, kneeOut: 0.18, toeOut: 0.25 });
  return [projLeg(J, L[0]), projLeg(J, L[1])];
};

type Plan = { s: FigS; J: Proj; K: Card; spot?: T3; extra?: (p: Pen) => void; xkey?: unknown; pts?: P2[] };

// ======================================================================================================================
// THE STRANGER (shot 1)
// ======================================================================================================================
const STR_LOOK: Look = { skin: "#f6c9a4", cloth: IT_PAL.strJumper, clothDk: IT_PAL.strJumperDk, cuff: IT_PAL.strJumperDk, pants: IT_PAL.strCords, pantsDk: "#5e3a22", shoe: "#6a3a24", shoeDk: "#3a1e12", sole: "#e8dcc8" };
const strangerPlan = (id: number, t: number, B: CamB, C: V3): Plan => {
  const f = t * FPS, sc = STRANGER_SC, seat = strangerSeatAt(id, t), { J, K } = seatCard(seat, sc, B, C);
  const Sx = scratchAt(id, t);
  const kh = k1(f, [[86, 0], [90, 1], [104, 1], [108, 0]]), ke = k1(f, [[107, 0], [111, 1], [124, 1], [128, 0]]), kb = k1(f, [[125, 0], [129, 1], [135, 1], [140, 0]]);
  const st = Sx.stroke, br = cycSin(f, 1, 0.4), shimmy = 0.018 * kb * Math.sin(f * 0.9);
  const pelvis = seatPelvis(sc), lean = shimmy - 0.01 * ke, Bp = bodyPts(pelvis, lean);
  const hdy = 0.004 * br, hc: P2 = [Bp.head[0], Bp.head[1] + hdy * UM];
  // his LEFT (screen-right): the backrest -> the head claw -> the raised elbow
  let aL = railArm(J, Bp.shL, 1, br);
  aL = mixUp(J, Bp.shL, aL, headScratch(J, hc, Bp.shL, st), kh, 0.03);
  // (QA B5) the LEFT elbow UP + OUT at shoulder height, its hand tucked behind his head (drawn under the head); the right claw rakes the elbow
  const elbowUp = arm3(J, Bp.shL, [hc[0] + 0.1 * UM, hc[1] + 0.13 * UM, -0.1 * UM], [1, 0.1, -0.3], { ...handP("rest", 1, false), tw: 0.1 }, { ha: -0.9 });
  aL = mixUp(J, Bp.shL, aL, elbowUp, ke, 0.03);
  // his RIGHT (screen-left): the backrest -> the claw on the raised left elbow -> over the right shoulder
  let aR = railArm(J, Bp.shR, -1, br);
  const E: P2 = [aL.E[0], aL.E[1]];
  aR = mixUp(J, Bp.shR, aR, rakeAt(J, Bp.shR, [E[0] - (0.02 - 0.012 * st) * UM, E[1] - 0.01 * UM], 0.12 * UM, 1.5, -1, st, [-0.6, 1, 0.35]), ke, 0.03);
  // (QA A3) the BACK OF THE NECK: a short bent arm, the elbow OUT at shoulder height, the claw on the side / back of his neck under the jaw
  const back = neckScratch(J, Bp, st, -1);
  aR = mixUp(J, Bp.shR, aR, back, kb, 0.03);
  const arms: Arm[] = [
    { A: safeT(aL, 1), ly: "back" },
    { A: safeT(aR, -1), ly: kb > 0.5 ? "front" : ke > 0.4 ? "top" : "back" },
  ];
  // the face: sunny + relaxed -> blissful -> the sigh
  const bliss = Sx.bliss > 0.5 && kh + ke + kb > 0.05;
  const e: Expr = bliss ? "bliss" : "calm", m: CMouth = Sx.sigh > 0.5 ? "sigh" : bliss ? "bliss" : "smile";
  const tilt = 0.13 * kh - 0.05 * ke - 0.1 * kb + 0.012 * br;
  const s: FigS = { L: STR_LOOK, pelvis, lean, seated: seatLegsOf(J, seat, BENCH_B_YAW, sc), arms, hdy, tilt, topW: 1.2, seed: 44, garment: "jumper",
    head: { kind: "crew", a: HEAD_A, skin: STR_LOOK.skin, seed: 47, e, look: [-0.2, 0], lid: 0, m, mk: 1, hair: "short", hairCol: "#6a4228", hat: "beanie", hatCol: IT_PAL.strBeanie, glasses: true, shift: -0.15, ph: 0.6 * Math.sin(f * 0.3) } };
  // the scratch spot (card units + depth): the claw's palm
  const spotA = Sx.part === "back" || Sx.part === "elbow" ? aR : aL, q = palmOf(spotA);
  return { s, J, K, spot: [q[0], q[1], spotA.W[2]] };
};

// ======================================================================================================================
// THE ROW (shot 2)
// ======================================================================================================================
const rowLook = (skin: string, col: string, pants: string, pantsDk: string, shoe: string, shoeDk: string, sole: string): Look =>
  ({ skin, cloth: col, clothDk: mul(col, [0.72, 0.72, 0.78]), cuff: mul(col, [0.8, 0.8, 0.85]), pants, pantsDk, shoe, shoeDk, sole });
const ROW_LOOK: { L: Look; hair: Hair; hairCol: string; hat?: "cap"; garment: FigS["garment"]; seed: number }[] = [
  { L: rowLook("#ffd8b8", IT_PAL.rowA, "#4a4a5a", "#2a2a36", "#f4f0e8", "#b8b4ac", "#d8d4cc"), hair: "bun", hairCol: "#3a2418", garment: "plain", seed: 11 },
  { L: rowLook("#8a5a3a", IT_PAL.rowB, "#c8b08a", "#8a7458", "#3a3a44", "#1a1a22", "#e8e4dc"), hair: "curly", hairCol: "#1e1410", garment: "hoodie", seed: 23 },
  { L: rowLook("#f4c8a0", IT_PAL.rowC, IT_PAL.jeans, "#26406e", "#e05a3a", "#8a2a1a", "#f4f0e8"), hair: "tuft", hairCol: "#e8c060", garment: "plain", seed: 35 },
  { L: rowLook("#c88a5a", IT_PAL.rowD, "#5a4a3a", "#3a2e22", "#f4f0e8", "#b8b4ac", "#d8d4cc"), hair: "short", hairCol: "#2a1a12", hat: "cap", garment: "hoodie", seed: 57 },
  { L: rowLook("#ffe0c4", IT_PAL.rowE, "#3a5a4a", "#1e3a2e", "#5a3424", "#2e1a12", "#e8dcc8"), hair: "short", hairCol: "#8a4a22", garment: "jumper", seed: 69 },
];
const ROW_REST: Expr[] = ["calm", "read", "fine", "calm", "fine"];
const rowPlan = (i: number, t: number, B: CamB, C: V3): Plan => {
  const f = t * FPS, sc = ROW_SC, seat = rowSeatAt(i), { J, K } = seatCard(seat, sc, B, C), D = dominoAt(i, t), R = ROW_LOOK[i];
  const br = cycSin(f, 1, 0.17 * i), st = D.stroke, sk = D.scratch, yw = D.yawn;
  const hop = 0.012 * D.startle, pelvis = seatPelvis(sc, hop), lean = 0.006 * br, Bp = bodyPts(pelvis, lean);
  const hdy = 0.004 * br - 0.022 * yw - 0.01 * D.startle, hc: P2 = [Bp.head[0], Bp.head[1] + hdy * UM];
  const yawner = D.part === "yawn";
  let aR: ArmX = yawner ? railArm(J, Bp.shR, -1, br, 0.3) : foldArm(J, Bp.shR, -1, br);
  let aL: ArmX = yawner ? railArm(J, Bp.shL, 1, br, 0.22) : foldArm(J, Bp.shL, 1, br);
  let lyR: Layer = yawner ? "back" : "front";
  const lyL: Layer = yawner ? "back" : "front";
  // (heads never crossed) the head / neck claws are his RIGHT hand: the elbow rises on the NEAR side (screen-left), never over the farther
  // neighbour's face
  if (D.part === "head") aR = mixUp(J, Bp.shR, aR, headScratch(J, hc, Bp.shR, st, -1), sk, 0.03);
  else if (D.part === "neck") aR = mixUp(J, Bp.shR, aR, neckScratch(J, Bp, st, -1), sk, 0.03);
  else if (D.part === "arm") {
    // his RIGHT claw on his LEFT upper arm (chest / shoulder height); the left arm stays folded under it
    const P: P2 = [Bp.shL[0] + (0.03 + 0.012 * st) * UM, Bp.shL[1] + (0.12 - 0.015 * st) * UM];
    aR = mixUp(J, Bp.shR, aR, rakeAt(J, Bp.shR, P, 0.14 * UM, 1.65, -1, st, [-0.5, 1, 0.5]), sk, 0.03);
    lyR = "top";
  }
  const arms: Arm[] = D.part === "arm" || D.part === "head" || D.part === "neck" ? [{ A: aL, ly: lyL }, { A: safeT(aR, -1), ly: lyR }] : [{ A: aR, ly: lyR }, { A: safeT(aL, 1), ly: lyL }];
  // the face
  let e: Expr = ROW_REST[i], m: CMouth = i === 2 ? "flat" : "smile", mk = 1;
  if (D.startle > 0.25) { e = "startle"; m = "o"; }
  if (sk > 0.3 && D.startle < 0.5) { e = "bliss"; m = "bliss"; }
  if (yw > 0.15) { e = "yawn"; m = "O"; mk = yw; }
  const tilt = (D.part === "head" ? -0.1 : D.part === "neck" ? 0.08 : 0) * sk - 0.06 * yw + 0.01 * br;
  const s: FigS = { L: R.L, pelvis, lean, seated: seatLegsOf(J, seat, ROW_YAW, sc), arms, hdy, tilt, topW: 1.02 + 0.04 * (i % 2), seed: R.seed, garment: R.garment,
    head: { kind: "crew", a: HEAD_A, skin: R.L.skin, seed: R.seed + 3, e, look: [0.1, 0], lid: 0, m, mk, hair: R.hair, hairCol: R.hairCol, hat: R.hat, hatCol: IT_PAL.rowHat, shift: 0.18, ph: 0 } };
  return { s, J, K };
};

// ======================================================================================================================
// SHOT 3: THE OPERATOR + THE DETECTIVE + their crates
// ======================================================================================================================
/** the step behind the console (hidden) + the crates beside the chart (world m) */
const OP_STEP = 0.33, CRATE_H = 0.34, OP_X = -0.9, DET_X = -1.9;
const OP_BEHIND_Z = CONSOLE_C[2] - CONSOLE_D / 2 - 0.08;
export const OP_CRATE: V3 = [BRAIN[0] + OP_X, 0, BRAIN[2] + OP_SCAN_L[2] - 0.03];
export const DET_CRATE: V3 = [BRAIN[0] + DET_X, 0, BRAIN[2] + DET_L[2] - 0.03];
/** the operator's soles (world): behind the console on the step -> slides to the console's end, picks up the stamp (460) -> hops down ->
 *  trots to the crate -> hops up onto it */
const opPath = (t: number): { P: V3; run: number; air: number } => {
  const f = t * FPS;
  const x = k1(f, [[455, OP_L[0]], [460, 0.12], [467, -0.22], [476, OP_X]]);
  const z = k1(f, [[460, OP_BEHIND_Z], [476, OP_SCAN_L[2]]]);
  let y = OP_STEP, air = 0;
  if (f >= 462 && f < 468) { const u = (f - 462) / 6; y = OP_STEP * (1 - u * u) + 0.06 * Math.sin(Math.PI * u); air = 1; }
  else if (f >= 468 && f < 474) y = 0;
  else if (f >= 474 && f < 480) { const u = (f - 474) / 6; y = CRATE_H * sm(u) + 0.1 * Math.sin(Math.PI * u); air = 1; }
  else if (f >= 480) y = CRATE_H;
  const run = f >= 467 && f < 475 ? 1 : 0;
  return { P: [BRAIN[0] + x, y, BRAIN[2] + z], run, air };
};
const OP_LOOK: Look = { skin: "#ffdcc0", cloth: IT_PAL.opSuit, clothDk: IT_PAL.opSuitDk, cuff: IT_PAL.opSuitDk, pants: IT_PAL.opSuit, pantsDk: IT_PAL.opSuitDk, shoe: "#3a2a22", shoeDk: "#1a120e", sole: "#c8b8a0" };
const DET_LOOK: Look = { skin: "#f0c8a8", cloth: IT_PAL.detCoat, clothDk: IT_PAL.detCoatDk, cuff: IT_PAL.detCoatDk, pants: "#5a4a3e", pantsDk: "#3a2e26", shoe: "#3a2418", shoeDk: "#1e120a", sole: "#8a7060" };
const W_SC = BEAN_SC * WORKER_SC;
/** world metres -> units on a worker card */
const MU = UM / WORKER_SC;
const add3 = (a: T3, b: T3): T3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const nrm3 = (a: T3): T3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const sc3 = (a: T3, k: number): T3 => [a[0] * k, a[1] * k, a[2] * k];
/** a long-handled prop (stamp / magnifier) led by its HEAD (world): the hand grips the handle end toward the shoulder S (units) */
const ledArm = (J: Proj, S: P2, head: V3, len: number, sd: -1 | 1, pole: T3, bias: T3 = [0, 0, 0]) => {
  const Hd = J.w3(head) as T3, dir = nrm3(add3(nrm3([S[0] - Hd[0], S[1] - Hd[1], 0 - Hd[2]]), bias)), Pm = add3(Hd, sc3(dir, len * MU));
  const P2d = J.pr(Pm), H2 = J.pr(Hd), ha = Math.atan2(H2[0] - P2d[0], -(H2[1] - P2d[1]));
  const A = armOnto(J, S, P2d, Pm[2], [0, -PALM_C], ha, handP("grip", sd, false), pole);
  return { A, Hd };
};
/** the operator's stamp: a telescopic handle + the wooden block + the red rubber pad (from the palm `a` to the pad centre `b`) */
const drawStampProp = (p: Pen, a: P2, b: P2) => {
  const d: P2 = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / L, d[1] / L], n: P2 = [-u[1], u[0]];
  const w = 0.022 * MU;
  p.stroke([a, b], w + 9, INK); p.stroke([a, b], w, "#b8b8c4"); p.stroke([a, [a[0] + u[0] * Math.min(L, 0.08 * MU), a[1] + u[1] * Math.min(L, 0.08 * MU)]], w * 1.3, "#c8925a");
  p.stroke([[a[0] + n[0] * w * 0.3, a[1] + n[1] * w * 0.3], [b[0] + n[0] * w * 0.3, b[1] + n[1] * w * 0.3]], w * 0.25, rgba(WHITE, 0.4));
  local(p, b[0], b[1], Math.atan2(u[1], u[0]) - Math.PI / 2, () => {
    const W = 0.11 * MU, H = 0.06 * MU;
    p.poly(rrect(-W / 2, -H * 0.2, W / 2, H * 0.55, H * 0.12), "#8a5a32", 4.4);
    p.poly(rrect(-W / 2 - 0.006 * MU, H * 0.5, W / 2 + 0.006 * MU, H * 0.95, H * 0.1), IT_PAL.stamp, 4.4);
    p.stroke([[-W * 0.4, H * 0.05], [W * 0.3, H * 0.05]], 3, rgba(WHITE, 0.35));
  });
};
/** the detective's magnifier: brass rim + glass + a wooden handle (from the palm `a` to the glass centre `c`, glass radius r) */
const drawLens = (p: Pen, a: P2, c: P2, r: number) => {
  const d: P2 = [c[0] - a[0], c[1] - a[1]], L = Math.hypot(d[0], d[1]) || 1, u: P2 = [d[0] / L, d[1] / L], e: P2 = [c[0] - u[0] * r, c[1] - u[1] * r];
  const w = 0.026 * MU, a0: P2 = [a[0] - u[0] * 0.015 * MU, a[1] - u[1] * 0.015 * MU];
  p.stroke([a0, e], w + 9, INK); p.stroke([a0, e], w, "#6a3e22");
  p.stroke([[e[0] - u[0] * 0.03 * MU, e[1] - u[1] * 0.03 * MU], e], w * 1.3, IT_PAL.lensRim);
  p.ell(c[0], c[1], r, r, rgba(IT_PAL.lensGlass, 0.38), 0);
  p.arc(c[0] - r * 0.2, c[1] - r * 0.2, r * 0.6, r * 0.6, 200, 280, 0.12 * r, rgba(WHITE, 0.8));
  p.arc(c[0], c[1], r, r, 0, 360, 0.16 * r + 8, INK);
  p.arc(c[0], c[1], r, r, 0, 360, 0.16 * r, IT_PAL.lensRim);
  p.arc(c[0], c[1], r, r, 200, 260, 0.05 * r, rgba(WHITE, 0.6));
};
/** the stamp pad's world centre (head-led from 476; the slam envelope brings it ON the spot) */
const STAMP_LEN = 0.26;
const stampHead = (id: number, t: number): V3 => {
  const f = t * FPS, O = operatorAt(id, t), Sb = scanBodyAt(id, t);
  const y = k1(f, [[505, Sb.stampPt.bug[1]], [511, Sb.stampPt.rash[1]], [528, Sb.stampPt.rash[1]], [534, Sb.stampPt.nothing[1]]]);
  const sp: V3 = [Sb.stampPt.bug[0], y, Sb.stampPt.bug[2] + 0.04];
  // (QA A4) between slams the stamp is held UP on a SHORT handle beside his head (right of the drawn bust's face, clear of every imprint), the
  // fist at his shoulder line; the telescopic handle shoots out on each slam (never over an imprint)
  const hv: V3 = [Sb.C[0] + 0.4, Sb.C[1] + 0.0, Sb.C[2] + 0.05], up = 1 - O.slam;
  return [lin(sp[0], hv[0], up), lin(sp[1], hv[1], up), lin(sp[2], hv[2], up)];
};
const operatorPlan = (id: number, t: number, C: V3): Plan => {
  const f = t * FPS, O = operatorAt(id, t), Lv = leverAt(id, t), path = opPath(t);
  const K0 = cardOf(path.P, W_SC, C), J = projector(K0, C), K = nearer(K0, C, 0.03);
  const ph = Math.floor(f / 2) % 2;
  // the body: the frantic bounce on each yank, the gasp hop, the run
  const bounce = O.pull > 0.5 && !Lv.frozen ? 0.02 * Math.abs(Math.sin(f * 0.7)) * Lv.frantic : 0;
  const hop = bounce + 0.025 * O.gasp + (path.run ? 0.03 * (Math.floor(f / 3) % 2) : 0);
  const lean = (path.run ? 0.1 : 0) + (O.pull > 0.5 ? -0.03 * Math.max(...Lv.pull) : 0);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM], Bp = bodyPts(pelvis, lean);
  const legs: [L2, L2] = path.run
    ? (Math.floor(f / 3) % 2 ? [standLeg2(pelvis, -1, -0.2, 0.06), standLeg2(pelvis, 1, 0.06)] : [standLeg2(pelvis, -1, -0.06), standLeg2(pelvis, 1, 0.16, 0.06)])
    : path.air ? [standLeg2(pelvis, -1, -0.12, 0.05), standLeg2(pelvis, 1, 0.12, 0.05)] : [standLeg2(pelvis, -1, -0.1), standLeg2(pelvis, 1, 0.1)];
  // ---- the arms ----
  const W = (X: V3) => J.w3(X) as T3, Cz = BRAIN[2] + OP_BEHIND_Z + 0.09;
  const edge = (sd: -1 | 1): ArmX => {
    const X = path.P[0] + sd * 0.11, gy = 0.03 * O.gasp;
    return arm3(J, sd < 0 ? Bp.shR : Bp.shL, W([X, BRAIN[1] + CONSOLE_TOP + 0.03 + gy, Cz]), [sd, 0.6, -0.4], handP("rest", sd, false), { ha: sd * (Math.PI - 0.35) });
  };
  // (QA A1) ONE HAND PER CORD: his RIGHT (screen-left) on cord 0, his LEFT on cord 2, fists round the T-bars beside his head; the yanked one
  // comes DOWN to the shoulder line (never a stick in front of his body)
  const grip = (sd: -1 | 1): ArmX => {
    const S = sd < 0 ? Bp.shR : Bp.shL, Kn = leverKnobAt(id, t, sd < 0 ? 0 : 2), X = W([Kn[0], Kn[1] + 0.005, Kn[2] + 0.06]);
    return armOnto(J, S, J.pr(X), X[2], [0, -PALM_C], -sd * 0.15, handP("grip", sd, false), [sd, 0.9, -0.2]);
  };
  // the carry (trot): fists pumping at chest height
  const carry = (sd: -1 | 1): ArmX => { const S = sd < 0 ? Bp.shR : Bp.shL, sw = path.run ? (Math.floor(f / 3) % 2 ? 1 : -1) * sd * 0.04 : 0; return arm3(J, S, Wm(S, sd * 0.06, 0.2 - sw, 0.16), [sd, 0.8, -0.2], handP("fist", sd, false), { ha: -sd * 0.3 }); };
  let aR: ArmX = edge(-1), aL: ArmX = edge(1);
  if (O.pull > 0.001) { aR = mixUp(J, Bp.shR, aR, grip(-1), O.pull, 0.02); aL = mixUp(J, Bp.shL, aL, grip(1), O.pull, 0.02); }
  let stamp: { a: P2; b: P2 } | null = null;
  if (f >= 452) {
    aL = mixUp(J, Bp.shL, grip(1), carry(1), k1(f, [[452, 0], [457, 1]]), 0.02);
    // his RIGHT: reaches the STAMP at STAMP_REST (452-459), carries it at chest height (hand-led), then head-led from 476
    const pick = arm3(J, Bp.shR, W([STAMP_REST[0] + 0.02, STAMP_REST[1] + 0.06, STAMP_REST[2]]), [-1, 0.6, -0.3], handP("grip", -1, false), { ha: 0.3 });
    const hold = arm3(J, Bp.shR, Wm(Bp.shR, -0.08, 0.12, 0.16), [-1, 0.8, -0.2], handP("grip", -1, false), { ha: -0.15 });
    aR = mixUp(J, Bp.shR, grip(-1), pick, k1(f, [[452, 0], [459, 1]]), 0.02);
    if (f >= 460) aR = mixUp(J, Bp.shR, pick, hold, k1(f, [[460, 0], [465, 1]]), 0.02);
    // the telescopic handle extends 470-478
    const len = 0.1 + (STAMP_LEN - 0.1) * k1(f, [[470, 0], [478, 1], [543, 1], [549, 0]]) * (0.45 + 0.55 * O.slam);
    let headU: P2;
    if (f >= 476) {
      const led = ledArm(J, Bp.shR, stampHead(id, t), len, -1, [-1, 0.8, -0.3], [-0.1, 0, 0]), u = k1(f, [[476, 0], [482, 1], [543, 1], [549, 0]]);
      // (QA B11) after NOTHING the handle collapses + the stamp comes back to a short hold OUT beside his shoulder (never across his face)
      const hold2 = arm3(J, Bp.shR, Wm(Bp.shR, -0.16, 0.13, 0.14), [-1, 0.8, -0.2], handP("grip", -1, false), { ha: -0.25 });
      aR = mixUp(J, Bp.shR, f >= 543 ? hold2 : hold, led.A, u, 0.02);
      const P = palmOf(aR), Hd = J.pr(led.Hd);
      headU = [lin(P[0] - 0.05 * MU, Hd[0], u), lin(P[1] - len * MU, Hd[1], u)];
    } else { const P = palmOf(aR); headU = [P[0] - 0.02 * MU, P[1] - len * MU]; }
    if (f >= 460) stamp = { a: palmOf(aR), b: headU };
    // the shrug: his LEFT palm up OUT at chest height
    if (O.shrug > 0.001) aL = mixUp(J, Bp.shL, aL, arm3(J, Bp.shL, Wm(Bp.shL, 0.2, 0.12, 0.14), [1, 0.6, -0.3], { ...handP("open", 1, true), pt: 0.2 }, { ha: 1.25 }), O.shrug, 0.02);
  }
  // ---- the face (his nb head: BEAN's face) ----
  const h = headDefaultsNB(LT, ph);
  h.look = [0.05, -0.25]; h.brow = [-6, -8]; h.mouth = "smile";
  if (O.watch > 0.3) { h.look = [-0.15, -0.85]; h.bulge = 0.3; h.mouth = "ooh"; h.brow = [-14, -16]; }
  if (O.gasp > 0.3) { h.bulge = 0.55; h.mouth = "ooh"; h.brow = [-20, -22]; h.hairUp = 0.5 * O.gasp; }
  if (f >= 378 && O.pull > 0.3) { h.look = [0.1, -0.15]; h.mouth = "tight"; h.brow = [12, -6]; h.sweat = 0.7 * Lv.frantic; h.bulge = 0.25; }
  if (O.frozen > 0.3) { h.look = [-0.9, -0.5]; h.bulge = 0.6; h.mouth = "ooh"; h.brow = [-22, -22]; h.hairUp = 0.6; h.sweat = 0.3; }
  if (f >= 456 && O.frozen < 0.3) { h.look = [-0.6, 0.0]; h.mouth = "tight"; h.brow = [8, -4]; }
  if (f >= 482) { h.look = [-0.85, -0.1]; h.brow = [14, 0]; h.mouth = O.slam > 0.5 ? "tight" : "smile"; }
  if (O.shrug > 0.3) { h.look = [0.1, 0.05]; h.brow = [-14, 2]; h.mouth = "wobble"; h.bulge = 0.1; }
  const arms: Arm[] = [{ A: safeT(aL, 1), ly: "front" }, { A: safeT(aR, -1), ly: "top" }];
  const s: FigS = { L: OP_LOOK, pelvis, lean, stand: legs, arms, hdy: 0, tilt: 0.02 * Math.sin(f * 0.6) * Lv.frantic, garment: "suit", topW: 1.0, seed: 77,
    head: { kind: "nb", h, yaw: f >= 456 && f < 548 ? -0.25 : 0, headset: true } };
  const st = stamp;
  return { s, J, K, extra: st ? (p) => drawStampProp(p, st.a, st.b) : undefined, xkey: st ? [st.a, st.b].map(([x, y]) => [Math.round(x), Math.round(y)]) : 0,
    pts: st ? [[st.b[0] - 0.1 * MU, st.b[1] - 0.1 * MU], [st.b[0] + 0.1 * MU, st.b[1] + 0.1 * MU]] : [] };
};
/** the magnifier's glass target (world): on the camera ray to the chart's arm point, just in front of the detective */
const LENS_R = 0.085, LENS_H = 0.07;
const lensTarget = (id: number, t: number, C: V3): V3 => {
  const Sb = scanBodyAt(id, t), P = Sb.armPt(scanAt(id, t).lens), zg = BRAIN[2] + DET_L[2] - 0.2, s = (zg - C[2]) / (P[2] - C[2] || 1e-6);
  return [C[0] + (P[0] - C[0]) * s, C[1] + (P[1] - C[1]) * s, zg];
};
const detPlan = (id: number, t: number, C: V3): Plan => {
  const f = t * FPS, D = detectiveAt(id, t), soles: V3 = [DET_CRATE[0], CRATE_H, DET_CRATE[2] + 0.03];
  const K0 = cardOf(soles, W_SC, C), J = projector(K0, C), K = nearer(K0, C, 0.03);
  const br = cycSin(f, 1, 0.6), nod = D.nod;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]], lean = 0.004 * br, Bp = bodyPts(pelvis, lean);
  const legs: [L2, L2] = [standLeg2(pelvis, -1, -0.09), standLeg2(pelvis, 1, 0.09)];
  const foldR = foldArm(J, Bp.shR, -1, br), foldL = foldArm(J, Bp.shL, 1, br);
  const lapel = arm3(J, Bp.shR, Wm(Bp.shR, 0.16, 0.2, 0.15), [-1, 1, 0.4], handP("grip", -1, false), { ha: 0.25 });
  const uF = 1 - D.folded;
  let aR = mixUp(J, Bp.shR, foldR, lapel, uF, 0.02);
  // (QA A2) the LEFT holds a SHORT-handled magnifier UP at shoulder height on a short bent arm (elbow down), the glass up-out of the fist on
  // the chart side of his face (never in front of it); a small sweep follows the scan; pocketed (scaled to 0) before the palms-up shrug
  const low = arm3(J, Bp.shL, Wm(Bp.shL, 0.13, 0.17, 0.14), [1, 0.9, -0.2], handP("grip", 1, false), { ha: 0.35 });
  const sw = scanAt(id, t).lens, sweep = (0.95 - sw) / 0.35;   // 0 .. 1 down the drawn arm
  const up = arm3(J, Bp.shL, Wm(Bp.shL, 0.2 + 0.03 * sweep, 0.06 + 0.04 * sweep, 0.16), [1, 1, -0.2], handP("grip", 1, false), { ha: 0.45 });
  const shrugL = arm3(J, Bp.shL, Wm(Bp.shL, 0.19, 0.1, 0.14), [1, 0.6, -0.3], { ...handP("open", 1, true), pt: 0.2 }, { ha: 1.25 });
  let aL = mixUp(J, Bp.shL, foldL, low, uF, 0.02);
  const trackK = k1(f, [[464, 0], [474, 1], [541, 1], [547, 0]]);
  aL = mixUp(J, Bp.shL, aL, up, trackK, 0.02);
  if (D.shrug > 0.001) {
    aL = mixUp(J, Bp.shL, aL, shrugL, D.shrug, 0.02);
    aR = mixUp(J, Bp.shR, aR, arm3(J, Bp.shR, Wm(Bp.shR, -0.19, 0.1, 0.14), [-1, 0.6, -0.3], { ...handP("open", -1, true), pt: 0.2 }, { ha: -1.25 }), D.shrug, 0.02);
  }
  // the magnifier: drawn from the palm along a SHORT handle (out of the coat 455-461; back in 546-552)
  let lens: { a: P2; c: P2; r: number; z: number } | null = null;
  const lk = sm(cl01((f - 455) / 6)) * (1 - sm(cl01((f - 541) / 5)));   // (QA B10) off NOTHING right after its slam
  if (lk > 0.01) {
    const P = palmOf(aL), dir: P2 = [0.42 - 0.12 * sweep, -0.91], dl = Math.hypot(dir[0], dir[1]);
    const kk = J.k(aL.W[2]), L = (LENS_H + LENS_R) * MU * lk * kk, r = LENS_R * MU * lk * kk;
    lens = { a: P, c: [P[0] + (dir[0] / dl) * L, P[1] + (dir[1] / dl) * L], r, z: aL.W[2] };
  }
  const e: Expr = D.shrug > 0.3 ? "shrug" : D.squint > 0.3 ? "glare" : "stern";
  const m: CMouth = D.shrug > 0.3 ? "wobble" : "flat";
  const look: P2 = D.squint > 0.3 ? [0.8, -0.2] : D.dark > 0.5 ? [0.6, 0] : [0.4, -0.1];
  const arms: Arm[] = uF < 0.5 ? [{ A: aR, ly: "front" }, { A: aL, ly: "front" }] : [{ A: aL, ly: "front" }, { A: aR, ly: "front" }];
  const s: FigS = { L: DET_LOOK, pelvis, lean, stand: legs, arms, hdy: 0.018 * nod, tilt: 0.06 * nod + 0.008 * br, garment: "trench", topW: 1.08, seed: 88, dark: D.dark,
    head: { kind: "crew", a: HEAD_A, skin: DET_LOOK.skin, seed: 91, e, look, lid: 0, m, mk: 1, hair: "short", hairCol: "#3a2418", hat: "fedora", hatCol: IT_PAL.detHat, shift: 0.15, ph: 0 } };
  const ln = lens;
  return { s, J, K, spot: ln ? [ln.c[0], ln.c[1], ln.z] : undefined, extra: ln ? (p) => drawLens(p, ln.a, ln.c, ln.r) : undefined, xkey: ln ? [ln.a[0], ln.a[1], ln.c[0], ln.c[1], ln.r].map((v) => Math.round(v)) : 0,
    pts: ln ? [[ln.c[0] - ln.r * 1.2, ln.c[1] - ln.r * 1.2], [ln.c[0] + ln.r * 1.2, ln.c[1] + ln.r * 1.2]] : [] };
};
/** a wooden crate card (world soles O) */
const crateCard = (out: Stage, B: CamB, C: V3, O: V3, key: string) => {
  const K = cardOf(O, BEAN_SC, C), w = 0.42 * UM, h = CRATE_H * UM, top = 0.07 * UM;
  windowed(out.places, B, `crate|${key}`, K, [300 - w / 2 - 20, 975 - h - top - 20, 300 + w / 2 + 20, 990], (p) => {
    p.g.lineJoin = "round";
    p.poly([[300 - w / 2, 975 - h], [300 - w / 2 + 0.05 * UM, 975 - h - top], [300 + w / 2 - 0.05 * UM, 975 - h - top], [300 + w / 2, 975 - h]], "#d8a868", 5);
    const fr = rrect(300 - w / 2, 975 - h, 300 + w / 2, 975, 4);
    p.poly(fr, "#c08a4a", 5);
    p.clip(fr, () => {
      for (let i = 1; i < 3; i++) p.stroke([[300 - w / 2, 975 - h + (i * h) / 3], [300 + w / 2, 975 - h + (i * h) / 3]], 3, rgba("#6a4220", 0.7));
      p.stroke([[300 - w / 2 + 10, 975 - 8], [300 + w / 2 - 10, 975 - h + 8]], 9, rgba("#8a5a2a", 0.9));
    });
    p.poly(fr, null, 5);
  }, { shadow: true, cap: 512 });
};

// ======================================================================================================================
// BRAINY (shot 4)
// ======================================================================================================================
const BR_LOOK: Look = { skin: IT_PAL.brainy, cloth: IT_PAL.brainy, clothDk: IT_PAL.brainyDk, cuff: IT_PAL.brainyDk, pants: IT_PAL.brainyDk, pantsDk: "#b84a7a", shoe: "#5a2a4a", shoeDk: "#2a1222", sole: "#f4dce8" };
const BR_C: P2 = [300, 975 - 0.62 * UM], BR_RX = 0.42 * UM, BR_RY = 0.36 * UM;
type BrS = { lean: number; aR: ArmX; aL: ArmX; wave: boolean; e: Expr; look: P2; m: CMouth; fth: number; fk: number; legs: number };
const brainyPlan = (id: number, t: number, C: V3, front: number): { s: BrS; K: Card; J: Proj; sink: number } => {
  const f = t * FPS, Bz = brainyAt(id, t), sc = BRAINY_SC * (1 - Bz.sink);
  const soles = brainySoles(id, t), K0 = cardOf(soles, BEAN_SC * Math.max(0.001, sc), C), J = projector(cardOf(soles, BEAN_SC * BRAINY_SC, C), C);
  const K = front > 0 ? nearer(K0, C, Math.max(0, front - soles[2])) : K0;
  const lean = 0.07 * Math.sin((f - 589) * 0.2) * Bz.whistle + (Bz.hop > 0.01 && Bz.hop < 1 ? -0.08 * Math.sin(Math.PI * Bz.hop) : 0);
  const shR: P2 = [BR_C[0] - 0.34 * UM, BR_C[1] + 0.02 * UM], shL: P2 = [BR_C[0] + 0.34 * UM, BR_C[1] + 0.02 * UM];
  const behind = (S: P2, sd: -1 | 1): ArmX => arm3(J, S, Wm(S, -sd * 0.2, 0.2, -0.22), [sd, 0.6, -0.6], handP("rest", sd, false), { ha: -sd * 2.4 });
  // the wave: its RIGHT hand (screen-left, toward BEAN but well below + right of his face: the frame's right edge stays clear)
  const waveA = arm3(J, shR, Wm(shR, -0.16, -0.18, 0.1), [-1, 0.6, -0.3], { ...handP("open", -1, true), pt: 0.15 }, { ha: -0.15 - 0.3 * Math.sin((f - 646) * 0.6) });
  const aR = safeT(mixUp(J, shR, behind(shR, -1), waveA, Bz.wave, 0.02), -1);
  let e: Expr = "lookup", look: P2 = [0.25, -0.85], m: CMouth = "pucker";
  if (Bz.whistle < 0.5 && f >= 638) { e = "hi"; look = [-0.4, 0]; m = "smile"; }
  if (Bz.sweat > 0.5) look = [-0.55, -0.6];
  if (Bz.hop > 0.05) { e = "happy"; m = "o"; }
  return { s: { lean, aR, aL: behind(shL, 1), wave: Bz.wave > 0.4, e, look, m, fth: Math.sin(f * 0.55), fk: Bz.feather, legs: Bz.hop > 0.05 && Bz.hop < 0.95 ? 1 : 0 }, K, J, sink: Bz.sink };
};
/** the feather tip (card units): over its screen-left shoulder (the side in frame), wiggling */
const FEATHER_TIP = (w: number): P2 => [BR_C[0] - 0.5 * UM + 0.03 * UM * w, BR_C[1] - 0.5 * UM - 0.02 * UM * w];
const drawBrainy = (p: Pen, s: BrS) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // tiny legs + shoes
  for (const sd of [-1, 1]) {
    const hip: P2 = [300 + sd * 0.13 * UM, BR_C[1] + 0.25 * UM], ank: P2 = [300 + sd * (0.16 + 0.04 * s.legs) * UM, 975 - (0.05 + 0.06 * s.legs) * UM];
    p.stroke([hip, ank], 0.07 * UM + 10, INK); p.stroke([hip, ank], 0.07 * UM, BR_LOOK.pantsDk);
    p.ell(ank[0] + sd * 0.04 * UM, ank[1] + 0.025 * UM, 0.075 * UM, 0.042 * UM, BR_LOOK.shoe, 4.5);
    p.ell(ank[0] + sd * 0.06 * UM, ank[1] + 0.012 * UM, 0.025 * UM, 0.012 * UM, rgba(WHITE, 0.45), 0);
  }
  // the feather (behind)
  if (s.fk > 0.02) {
    const tip = FEATHER_TIP(s.fth), base: P2 = [BR_C[0] - 0.12 * UM, BR_C[1] + 0.12 * UM], k = s.fk;
    const tp: P2 = [base[0] + (tip[0] - base[0]) * k, base[1] + (tip[1] - base[1]) * k];
    // (cam pass) a FLUFFY plume, never a blade: a strongly curved quill, a broad rounded vane (wider on the outer side) with soft scalloped
    // barb edges + two notches, a downy tuft at the base, a rounded tip, pale pink tint + barb lines
    const q = thru(base, [(base[0] + tp[0]) / 2 - 0.13 * UM * k, (base[1] + tp[1]) / 2 + 0.02 * UM * k], tp, 16);
    const n = q.length, vane: P2[] = [];
    const wAt = (i: number, side: number) => {
      const u = (i - 2) / (n - 3), env = Math.pow(Math.sin(Math.PI * Math.min(1, u * 0.92 + 0.08)), 0.6), sc = 1 + 0.16 * Math.sin(i * 2.3 + side);
      const notch = (side > 0 && i === 7) || (side < 0 && i === 10) ? 0.45 : 1;
      return (side > 0 ? 0.095 : 0.07) * UM * k * env * sc * notch;
    };
    const nrm = (i: number): P2 => { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l, dx / l]; };
    for (let i = 2; i < n; i++) { const w = wAt(i, 1), m = nrm(i); vane.push([q[i][0] + m[0] * w, q[i][1] + m[1] * w]); }
    for (let i = n - 1; i >= 2; i--) { const w = wAt(i, -1), m = nrm(i); vane.push([q[i][0] - m[0] * w, q[i][1] - m[1] * w]); }
    if (vane.length > 4) {
      p.poly(vane, "#fff4fa", 4);
      for (let i = 3; i < n - 1; i++) { const m = nrm(i), w1 = wAt(i, 1) * 0.8, w2 = wAt(i, -1) * 0.8, tl = 0.03 * UM * k;
        const d: P2 = [(q[i + 1][0] - q[i][0]), (q[i + 1][1] - q[i][1])], dl = Math.hypot(d[0], d[1]) || 1;
        p.stroke([q[i], [q[i][0] + m[0] * w1 + (d[0] / dl) * tl, q[i][1] + m[1] * w1 + (d[1] / dl) * tl]], 1.6, rgba("#e8a8c8", 0.8));
        p.stroke([q[i], [q[i][0] - m[0] * w2 + (d[0] / dl) * tl, q[i][1] - m[1] * w2 + (d[1] / dl) * tl]], 1.6, rgba("#e8a8c8", 0.8)); }
      for (let j = 0; j < 4; j++) { const a = (j / 4) * Math.PI * 2 + 0.4; p.ell(q[2][0] + Math.cos(a) * 0.022 * UM * k, q[2][1] + Math.sin(a) * 0.022 * UM * k, 0.028 * UM * k, 0.024 * UM * k, "#fff0f7", 2.5); }
    }
    p.stroke(q.slice(1), 3, "#d890b0");
  }
  sleeveArm(p, s.aL, BR_LOOK, "all", LT);
  if (!s.wave) sleeveArm(p, s.aR, BR_LOOK, "all", LT);
  // the brain blob (soft, rounded; a centre dip; a few curvy darker-pink grooves)
  local(p, BR_C[0], BR_C[1], s.lean, () => {
    const o: P2[] = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      const dip = 1 - 0.07 * Math.exp(-((a - 1.5 * Math.PI) ** 2) / 0.02), lob = 1 + 0.035 * Math.sin(a * 7);
      o.push([c * BR_RX * lob, sn * BR_RY * (sn < 0 ? dip * lob : 0.92)]);
    }
    p.shadedFill(o, IT_PAL.brainy, IT_PAL.brainyDk, LT, BR_RX, 0.4);
    p.clip(o, () => {
      const dk = rgba(IT_PAL.brainyDk, 0.85);
      p.stroke(thru([0, -BR_RY * 0.95], [0.03 * UM, -BR_RY * 0.7], [0, -BR_RY * 0.45], 8), 3.4, dk);
      for (const sd of [-1, 1]) {
        p.stroke(thru([sd * 0.1 * BR_RX, -0.75 * BR_RY], [sd * 0.38 * BR_RX, -0.55 * BR_RY], [sd * 0.3 * BR_RX, -0.3 * BR_RY], 8), 3, dk);
        p.stroke(thru([sd * 0.55 * BR_RX, -0.7 * BR_RY], [sd * 0.75 * BR_RX, -0.4 * BR_RY], [sd * 0.62 * BR_RX, -0.1 * BR_RY], 8), 3, dk);
        p.stroke(thru([sd * 0.72 * BR_RX, 0.25 * BR_RY], [sd * 0.88 * BR_RX, 0.4 * BR_RY], [sd * 0.7 * BR_RX, 0.6 * BR_RY], 8), 3, dk);
      }
      p.ell(-0.45 * BR_RX, -0.62 * BR_RY, 0.2 * BR_RX, 0.1 * BR_RY, rgba(WHITE, 0.35), 0, 0, 360, -0.4);
    });
    p.inkRing(o, 5.4, 7, 0.4);
    const a = 0.3 * UM;
    local(p, 0, 0.12 * BR_RY, 0, () => {
      face(p, { e: s.e, look: s.look, k: 1 }, a, IT_PAL.brainy, 0, { skipMouth: true, noNose: true });
      crewMouth(p, s.m, 0, 0.5 * a, a / 50, 1);
    });
  });
  if (s.wave) sleeveArm(p, s.aR, BR_LOOK, "all", LT);
  p.ol = olS;
};

// ======================================================================================================================
// THE CONTRACT HELPERS + itChars
// ======================================================================================================================
const CACHE = new Map<string, Plan>();
const planOf = (key: string, mk: () => Plan) => { let P = CACHE.get(key); if (!P) { P = mk(); if (CACHE.size > 96) CACHE.clear(); CACHE.set(key, P); } return P; };
const camC = (id: number, t: number) => camOf(id, F(t)).C;
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
const strP = (t: number, C?: V3) => { const Cc = C ?? camC(1, t), B = camOf(1, F(t)); return planOf(`s|${t.toFixed(4)}|${ck(Cc)}`, () => strangerPlan(1, t, B, Cc)); };
const rowP = (i: number, t: number, C?: V3) => { const Cc = C ?? camC(2, t), B = camOf(2, F(t)); return planOf(`r${i}|${t.toFixed(4)}|${ck(Cc)}`, () => rowPlan(i, t, B, Cc)); };
const opP = (t: number, C?: V3) => { const Cc = C ?? camC(3, t); return planOf(`o|${t.toFixed(4)}|${ck(Cc)}`, () => operatorPlan(3, t, Cc)); };
const detP = (t: number, C?: V3) => { const Cc = C ?? camC(3, t); return planOf(`d|${t.toFixed(4)}|${ck(Cc)}`, () => detPlan(3, t, Cc)); };
const headW = (P: Plan): V3 => { const hc = headC(P.s); return P.J.world([hc[0], hc[1], 0]); };

/** the head centre (world) of a supporting character */
export const itCharHead = (id: number, t: number, who: string): V3 => {
  void id;
  if (who === "stranger") return headW(strP(t));
  if (who.startsWith("row")) return headW(rowP(Math.max(0, Math.min(ROW_N - 1, Number(who.slice(3)) || 0)), t));
  if (who === "operator") return headW(opP(t));
  if (who === "detective") return headW(detP(t));
  const Bp = brainyPlan(4, t, camC(4, t), 0);
  return Bp.J.world([BR_C[0], BR_C[1], 0]);
};
/** (fx) the world point the stranger is scratching (shot 1; the ripple launch point): the claw's palm */
export const strangerSpotAt = (id: number, t: number): V3 => { void id; const P = strP(t); return P.J.world(P.spot ?? [300, 400, 0]); };
/** (fx / lightfx) the detective's MAGNIFIER glass centre (world; shot 3) */
export const magnifierAt = (id: number, t: number): V3 => { void id; const P = detP(t); return P.spot ? P.J.world(P.spot) : lensTarget(3, t, camC(3, t)); };
/** (fx) the operator's STAMP pad centre (world; shot 3 from 460) */
export const stampHandAt = (id: number, t: number): V3 => {
  void id;
  if (t * FPS >= 482) return stampHead(3, t);
  const P = opP(t), A = P.s.arms[1].A, q = palmOf(A);
  return P.J.world([q[0], q[1] - 0.12 * MU, A.W[2]]);
};
/** (fx) Brainy's whistling MOUTH (world; shot 4) + the FEATHER plume tip */
export const brainyMouthAt = (id: number, t: number): V3 => { void id; const B = brainyPlan(4, t, camC(4, t), 0); return B.J.world([BR_C[0], BR_C[1] + 0.12 * BR_RY + 0.15 * UM, 0.05 * UM]); };
export const featherAt = (id: number, t: number): V3 => { void id; const B = brainyPlan(4, t, camC(4, t), 0), q = FEATHER_TIP(B.s.fth); return B.J.world([q[0], q[1], -0.05 * UM]); };

const pushFig = (out: Stage, B: CamB, key: string, P: Plan, cap = 1024) => {
  const pts = [...figPts(P.s), ...(P.pts ?? [])], ex = P.extra, dk = P.s.dark ?? 0;
  windowed(out.places, B, `${key}|${figKey(P.s)}|${fkey(P.xkey ?? 0)}`, P.K, bbOf(pts, 0.08 * UM), (p) => {
    drawFig(p, P.s);
    if (ex) ex(p);
    if (dk > 0.01) { const hc = headC(P.s); darken(p, dk, [[hc[0] - 0.07 * UM, hc[1] - 0.02 * UM], [hc[0] + 0.1 * UM, hc[1] - 0.02 * UM]]); }
  }, { shadow: true, cap });
};

export const itChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  if (id === 1) { pushFig(out, B, "itStr", strP(t, C)); return; }
  if (id === 2) { for (let i = 0; i < ROW_N; i++) pushFig(out, B, `itRow${i}`, rowP(i, t, C), i >= 3 ? 1024 : 768); return; }
  if (id === 3) {
    crateCard(out, B, C, OP_CRATE, "op");
    crateCard(out, B, C, DET_CRATE, "det");
    pushFig(out, B, "itOp", opP(t, C));
    pushFig(out, B, "itDet", detP(t, C));
    return;
  }
  if (id === 4) {
    const Bz = brainyPlan(id, t, C, 0.52);
    if (Bz.sink > 0.995) return;
    const s = Bz.s, pts: P2[] = [[BR_C[0] - BR_RX - 0.35 * UM, BR_C[1] - BR_RY - 0.35 * UM], [BR_C[0] + BR_RX + 0.3 * UM, 990], ...armPts([s.aR, s.aL])];
    windowed(out.places, B, `itBrainy|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, Bz.K, bbOf(pts, 0.05 * UM), (p) => drawBrainy(p, s), { shadow: Bz.sink < 0.05, cap: 768 });
  }
};
