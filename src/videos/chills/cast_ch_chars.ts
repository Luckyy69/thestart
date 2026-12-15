// OWNER: agent c (cast). The supporting characters of "Song Chills" (window cards) + BEAN lying in the scanner, on the shared figure kit
// (cast_ch_kit: long sleeves to the wrist, standing legs, crew heads) + the ONE limb design (arm3) + the ONE finger-level hand. Every hand is
// OPEN, a GRIP (the burger, the music note, the popper, the clipboard, the pen), a PRESS (a FLAT palm on the chest-height button), the CHEER
// (open palms up at shoulder height) or a REST. No point anywhere. No hands in laps; arms never cross a face; every transition travels at chest
// height or above (mixUp: a wrist path that never dips); safeT wherever a twist passes edge-on. Nothing stick-shaped below the chest.
//   BRAINY (shots 2 + 4 + 5): a cute PINK BRAIN head (soft rounded folds, a centre groove, a sheen: never anatomical) with a big friendly face
//     on its front (big cartoon eyes, rosy cheeks, a little mouth), on a short bean body in a GOLD WAISTCOAT over a white shirt + a red bow
//     tie, pink arms in WHITE GLOVES (white cuffs), little pink legs + round plum shoes.
//     Shot 2: presses the machine's left button with a FLAT glove (his LEFT: the machine is on his left; press 156-180), pins a gold star
//     MEDAL on his own chest (settled ON 193; his right glove on it), proud (puffed, chin up, both gloves on his lapels), watches the screen
//     (head up, gloves clasped at his chest), CHEERS (open gloves up at shoulder height), holds up the BURGER (right glove) + the MUSIC NOTE
//     (left glove) at chest / shoulder height, both GLOW gold ON 360. Shot 4: gloves clasped, then PARTIES under the disco ball (arms up at
//     his shoulders, a bounce on the beat, a wiggle), the jackpot joy from 568.
//     Shot 5 (on the parapet coping, screen-left of BEAN, a smaller card BR5_SC): the PARTY POPPER (a short FAT striped cone in his RIGHT
//     glove, out at his screen-left side at CHEST height, his left fist pumping, its mouth aimed UP and AWAY from BEAN) while he BOUNCES; POPS it ON 681 (a recoil;
//     fx's confetti from popperAt); the VICTORY DANCE from 692 (gloves up at his shoulders, the empty popper in his right glove, a wiggle +
//     bounce); flops tired (gloves on top of his brain, 740-762); hops DOWN behind the parapet (762-780).
//   THE CREW (shot 4): two tiny worker beans in gold waistcoats (long shirt sleeves), dancing at the room's sides: a bounce on the beat, arms
//     up at shoulder height, a sway.
//   THE SCIENTIST (shot 3): white lab coat, teal top, round glasses, a black curly bun; her RIGHT glove holds a flat CLIPBOARD at her chest the
//     whole shot; her LEFT: rests on its edge, then writes (a small pen fist at the clipboard); looks monitor <-> scanner, leans in ON 429, nods.
//   BEAN LYING (shot 3): on his back on the scanner bed (head toward +x under the dome, the card rolled -90 deg), his head turned to the lens on
//     a white pillow, the WIRELESS headphones on, eyes closed, a blissful smile, a lilac BLANKET up to his chest, BOTH hands resting ON the
//     blanket at his chest (fingers loosely over each other), a gentle head bob + a toe tap under the blanket.
// CONTRACT NOTES (for the lead): Brainy stands BR_DX = 0.25 m nearer the machine than BRAINY_L in shots 2 + 4 (from BRAINY_L his arm cannot
// reach MACHINE_BTN_C); in shot 5 his card scale is BR5_SC (0.55) instead of BRAINY_SC so he reads small + cute beside BEAN and his face stays
// clear of BEAN's; he presses with his LEFT glove (the machine is on his left).
import { Pen, INK, mul } from "../bridge/toon";
import { Stage } from "../bridge/cast";
import { V3, FPS, CH_PAL, BRAINY_SC, CREW_SC, SCI_SC, brainySoles, crewSoles, sciSoles, beanLieHead, brainyAt, partyAt, sciAt, scanAt, cycSin, beatPh } from "./story";
import { CamB, Card, nearer, cardOf, unitW } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, face, Expr, cl01, glow } from "./cast_kit";
import { UM, handP, palmOf, PALM_C, BEAN_SC, HandP } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { F, fkey, sm, camOf, projector, Proj, arm3, armOnto, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { machineButtonAt } from "./body";
import { Look, sleeveArm, armPts, mixUp, safeT, legPts2, legKey, drawLegs, drawTop, standLeg2, headShape, crewMouth, CMouth, hairOn, Hair, roundGlasses } from "./cast_ch_kit";

type L2 = ReturnType<typeof standLeg2>;
type T3 = [number, number, number];
type Layer = "back" | "front" | "top";
const LT = -2.3;
const HEAD_A = 0.235 * UM;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
const hp = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });

// ---------------- shared arm poses ----------------
/** both hands UP at SHOULDER height, open palms to the lens (the cheer / the dance), wiggle w */
const handsUp = (J: Proj, S: P2, sd: -1 | 1, w = 0, up = 0): ArmX => arm3(J, S, Wm(S, sd * 0.17, -0.03 - up + 0.012 * w, 0.12), [sd, 0.8, -0.2], hp("open", sd, true), { ha: sd * (0.35 + 0.1 * w) });
/** hands CLASPED at the chest (gloves together, backs to the lens) */
const clasp = (J: Proj, S: P2, sd: -1 | 1, br = 0): ArmX => arm3(J, S, Wm(S, -sd * 0.115, 0.16 + 0.004 * br, 0.2), [sd, 1, 0.2], hp("rest", sd, false), { ha: -sd * 1.25 });
/** a glove gripping the LAPEL at the chest (proud) */
const lapel = (J: Proj, S: P2, sd: -1 | 1): ArmX => arm3(J, S, Wm(S, -sd * 0.07, 0.13, 0.16), [sd, 1, 0.1], hp("grip", sd, false), { ha: -sd * 0.25 });
/** a glove holding a prop UP at chest / shoulder height out at his side (the burger, the note) */
const holdUp = (J: Proj, S: P2, sd: -1 | 1, lift = 0): ArmX => arm3(J, S, Wm(S, sd < 0 ? -0.11 : 0.0, (sd < 0 ? 0.1 : 0.17) - lift, 0.26), [sd, 0.8, -0.1], hp("grip", sd, true), { ha: sd * 0.15 });

// ======================================================================================================================
// THE GENERIC FIGURE (the crew, the scientist)
// ======================================================================================================================
type Arm = { A: ArmX; ly: Layer };
type CrewH = { a: number; skin: string; seed: number; e: Expr; look: P2; m: CMouth; hair: Hair; hairCol: string; glasses?: boolean; shift: number };
type FigS = { L: Look; pelvis: P2; lean: number; stand: [L2, L2]; arms: Arm[]; head: CrewH; hdy: number; tilt: number; topW?: number; seed?: number; garment: "coat" | "vest"; inner?: string };
const headC = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
/** a GOLD WAISTCOAT over a shirt (torso-local): the V opening (the shirt), three buttons, a welt pocket */
const waistcoat = (p: Pen, shirt: string, vest: string, vestDk: string) => {
  p.poly([[-0.36 * TORSO_RX, -TORSO_RY * 1.05], [0.36 * TORSO_RX, -TORSO_RY * 1.05], [0, 0.05 * TORSO_RY]], shirt, 3.4);
  p.stroke([[0, 0.05 * TORSO_RY], [0, 1.2 * TORSO_RY]], 3, rgba(vestDk, 0.9));
  for (let i = 0; i < 3; i++) p.ell(0.07 * TORSO_RX, (0.22 + i * 0.24) * TORSO_RY, 0.06 * TORSO_RX, 0.06 * TORSO_RX, mul(vest, [1.1, 1.05, 0.9]), 2.4);
  p.stroke([[0.32 * TORSO_RX, 0.3 * TORSO_RY], [0.68 * TORSO_RX, 0.25 * TORSO_RY]], 3.4, rgba(vestDk, 0.85));
  p.poly([[-0.2 * TORSO_RX, 0.92 * TORSO_RY], [0, 1.25 * TORSO_RY], [0.2 * TORSO_RX, 0.92 * TORSO_RY], [0.2 * TORSO_RX, 1.4 * TORSO_RY], [-0.2 * TORSO_RX, 1.4 * TORSO_RY]], shirt, 0);
};
const VEST_DK = mul(CH_PAL.vest, [0.78, 0.72, 0.6]);
const garment = (s: FigS) => (p: Pen) => {
  const L = s.L, dk = L.clothDk;
  if (s.garment === "coat") { // the lab coat: an open front showing the teal top, lapels, a breast pocket with two pens
    p.poly([[-0.24 * TORSO_RX, -TORSO_RY], [0.24 * TORSO_RX, -TORSO_RY], [0.1 * TORSO_RX, 1.2 * TORSO_RY], [-0.1 * TORSO_RX, 1.2 * TORSO_RY]], s.inner ?? CH_PAL.sciTop, 3);
    for (const sd of [-1, 1]) p.poly([[sd * 0.24 * TORSO_RX, -TORSO_RY], [sd * 0.5 * TORSO_RX, -0.8 * TORSO_RY], [sd * 0.2 * TORSO_RX, -0.15 * TORSO_RY], [sd * 0.1 * TORSO_RX, -0.2 * TORSO_RY]], mul(L.cloth, [0.94, 0.95, 0.97]), 3);
    p.poly(rrect(0.36 * TORSO_RX, -0.38 * TORSO_RY, 0.72 * TORSO_RX, -0.1 * TORSO_RY, 4), rgba(dk, 0.35), 2.2);
    p.stroke([[0.45 * TORSO_RX, -0.5 * TORSO_RY], [0.45 * TORSO_RX, -0.3 * TORSO_RY]], 4, "#3a6ad8"); p.stroke([[0.58 * TORSO_RX, -0.47 * TORSO_RY], [0.58 * TORSO_RX, -0.3 * TORSO_RY]], 4, "#e0403a");
  } else waistcoat(p, "#fff8ee", CH_PAL.vest, VEST_DK);
};
const bowTie = (p: Pen, c: P2, k = 1) => local(p, c[0], c[1], 0, () => {
  for (const sd of [-1, 1]) p.poly([[0, 0], [sd * 0.075 * UM, -0.04 * UM], [sd * 0.08 * UM, 0.04 * UM]], CH_PAL.bow, 3.6);
  p.ell(0, 0, 0.022 * UM, 0.025 * UM, mul(CH_PAL.bow, [0.85, 0.8, 0.8]), 3.4);
}, k);
const drawCrewHead = (p: Pen, s: FigS) => {
  const hc = headC(s), H = s.head;
  local(p, hc[0], hc[1], s.tilt, () => {
    const a = H.a, u = a / 50, sx = H.shift * a * 0.45;
    headShape(p, a, H.skin, LT, H.seed, true);
    face(p, { e: H.e, look: H.look, k: 1 }, a, H.skin, 0, { skipMouth: true, shift: H.shift, nose: mul(H.skin, [0.92, 0.78, 0.74]) });
    crewMouth(p, H.m, sx * 0.9, 0.45 * a, u, 1);
    if (H.glasses) roundGlasses(p, a, sx, 0.37 * a * (1 - 0.2 * Math.abs(H.shift)));
    hairOn(p, H.hair, H.hairCol, a);
  });
};
const drawFig = (p: Pen, s: FigS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = s.L;
  const pass = (ly: Layer) => { for (const a of s.arms) if (a.ly === ly) sleeveArm(p, a.A, L, "all", LT); };
  pass("back");
  drawLegs(p, s.stand[0], s.stand[1], L);
  if (s.garment === "coat") local(p, s.pelvis[0], s.pelvis[1], s.lean, () => {
    const sk: P2[] = [[-0.2 * UM, -0.08 * UM], [0.2 * UM, -0.08 * UM], [0.24 * UM, 0.24 * UM], [-0.24 * UM, 0.24 * UM]];
    p.poly(sk, L.cloth, 5); p.stroke([[0.0, -0.04 * UM], [0.0, 0.24 * UM]], 3, rgba(L.clothDk, 0.9));
  });
  else local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(s.head.skin, [0.95, 0.88, 0.88]), 4.5));
  const L2 = s.garment === "vest" ? { ...L, cloth: CH_PAL.vest, clothDk: VEST_DK } : L;
  drawTop(p, B.torso, s.lean, L2, LT, { w: s.topW ?? 1.04, seed: s.seed ?? 61, rib: false, extra: garment(s), neck: false });
  if (s.garment === "vest") bowTie(p, [B.neck[0], B.neck[1] + 0.03 * UM]);
  pass("front");
  drawCrewHead(p, s);
  pass("top");
  p.ol = olS;
};
const figPts = (s: FigS): P2[] => {
  const hc = headC(s), r = HEAD_A;
  return [[hc[0] - 1.6 * r, hc[1] - 1.8 * r], [hc[0] + 1.6 * r, hc[1] + r], [s.pelvis[0] - 0.3 * UM, s.pelvis[1] + 0.1 * UM], [s.pelvis[0] + 0.3 * UM, s.pelvis[1]],
    ...legPts2(s.stand[0]), ...legPts2(s.stand[1]), ...armPts(s.arms.map((a) => a.A)), [300, 990]];
};
const figKey = (s: FigS) => fkey({ ...s, arms: s.arms.map((a) => ({ A: armKey(a.A), ly: a.ly })), stand: s.stand.map(legKey) });
type Plan = { s: FigS; J: Proj; K: Card; extra?: (p: Pen) => void; xkey?: unknown; pts?: P2[] };

// ======================================================================================================================
// BRAINY
// ======================================================================================================================
/** (CONTRACT NOTE) shots 2 + 4: 0.25 m nearer the machine than BRAINY_L (his glove reaches the button); shot 5: the smaller card scale */
export const BR_DX = 0.25, BR5_SC = 0.55;
const BR_LOOK: Look = { skin: CH_PAL.glove, cloth: CH_PAL.brainy, clothDk: CH_PAL.brainyDk, cuff: "#ffffff", pants: CH_PAL.brainyDk, pantsDk: "#b84a7a", shoe: "#5a2a4a", shoeDk: "#2a1222", sole: "#f4dce8" };
const BR_RX = 0.3 * UM, BR_RY = 0.255 * UM;
type Prop = { kind: "burger" | "note" | "popper"; c: P2; rot: number; k: number; glow: number; pop?: number };
type BrS = { pelvis: P2; lean: number; stand: [L2, L2]; aR: ArmX; aL: ArmX; rTop: boolean; e: Expr; look: P2; m: CMouth; hdy: number; tilt: number; puff: number; medal: number; props: Prop[] };
const brHead = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + 0.01 * UM + s.hdy * UM]; };
const brainyScale = (id: number) => (id === 5 ? BR5_SC : BRAINY_SC);
const brainySolesX = (id: number, t: number): V3 => { const S = brainySoles(id, t); return id === 5 ? S : at(S, BR_DX, 0, 0); };

const brainyPlan = (id: number, t: number, C: V3): { s: BrS; K: Card; J: Proj } => {
  const f = t * FPS, Bz = brainyAt(id, t), sc = brainyScale(id);
  const soles = brainySolesX(id, t), K0 = cardOf(soles, BEAN_SC * sc, C), J = projector(K0, C), K = nearer(K0, C, 0.02);
  const br = cycSin(f, 1, 0.4);
  let lean = 0.004 * br, hdy = 0.004 * br, tilt = 0, puff = 0, up = 0;
  let e: Expr = "jolly", look: P2 = [0, 0], m: CMouth = "smile";
  const props: Prop[] = [];
  let pelvis: P2 = [PELVIS0[0], PELVIS0[1]];
  let Bp = bodyPts(pelvis, lean);
  let aR: ArmX = clasp(J, Bp.shR, -1, br), aL: ArmX = clasp(J, Bp.shL, 1, br), rTop = false;
  const W = (X: V3) => J.w3(X) as T3;
  if (id === 2) {
    // THE PRESS (his LEFT glove flat ON the left button), THE MEDAL (his right glove on it), PROUD (lapels), WATCH (clasped), CHEER, HOLD
    lean = 0.004 * br + 0.04 * Bz.press - 0.03 * Bz.proud; Bp = bodyPts(pelvis, lean);
    aR = clasp(J, Bp.shR, -1, br); aL = clasp(J, Bp.shL, 1, br);
    const Bt = W(machineButtonAt(id, t, 0));
    const press = armOnto(J, Bp.shL, J.pr(Bt), Bt[2], [0, -PALM_C], 0.35, hp("flat", 1, false), [1, 0.9, -0.2]);
    const hover = armOnto(J, Bp.shL, J.pr([Bt[0] - 0.03 * UM, Bt[1] - 0.06 * UM, Bt[2] + 0.06 * UM]), Bt[2] + 0.06 * UM, [0, -PALM_C], 0.35, hp("flat", 1, false), [1, 0.9, -0.2]);
    const pu = k1(f, [[150, 0], [156, 1], [180, 1], [186, 0]]);
    aL = mixUp(J, Bp.shL, aL, mixUp(J, Bp.shL, hover, press, Bz.press, 0.0), pu, 0.03);
    // the medal: his right glove pins it (182-196) on his RIGHT chest (screen-left)
    const mc: P2 = [Bp.torso[0] - 0.32 * TORSO_RX, Bp.torso[1] - 0.42 * TORSO_RY];
    const pin = armOnto(J, Bp.shR, [mc[0] + 0.02 * UM, mc[1] - 0.005 * UM], 0.16 * UM, [0, -PALM_C], 1.2, hp("rest", -1, false), [-1, 1, 0.2]);
    aR = mixUp(J, Bp.shR, aR, pin, k1(f, [[182, 0], [188, 1], [196, 1], [202, 0]]), 0.03);
    if (Bz.proud > 0.001) { aR = mixUp(J, Bp.shR, aR, lapel(J, Bp.shR, -1), Bz.proud * k1(f, [[194, 0], [200, 1]]), 0.02); aL = mixUp(J, Bp.shL, aL, lapel(J, Bp.shL, 1), Bz.proud, 0.02); }
    if (Bz.cheer > 0.001) { const w = Math.sin((f - 284) * 0.7); aR = mixUp(J, Bp.shR, aR, handsUp(J, Bp.shR, -1, w), Bz.cheer, 0.03); aL = mixUp(J, Bp.shL, aL, handsUp(J, Bp.shL, 1, -w), Bz.cheer, 0.03); }
    if (Bz.hold > 0.001) { const cmp = Math.sin((f - 318) * 0.12) * (1 - Bz.glow); aR = mixUp(J, Bp.shR, aR, holdUp(J, Bp.shR, -1, 0.02 * cmp + 0.03 * Bz.glow), Bz.hold, 0.03); aL = mixUp(J, Bp.shL, aL, holdUp(J, Bp.shL, 1, -0.02 * cmp + 0.03 * Bz.glow), Bz.hold, 0.03); }
    puff = Bz.proud; tilt = -0.05 * Bz.proud;
    hdy = 0.004 * br - 0.01 * Bz.proud;
    if (Bz.press > 0.3) { e = "intent"; look = [0.7, 0.3]; m = "tight"; }
    if (f >= 182 && f < 196) { e = "happy"; look = [-0.4, 0.4]; m = "grin"; }
    if (Bz.proud > 0.4) { e = "proud"; look = [0.1, -0.1]; m = "smile"; }
    if (Bz.watch > 0.4) { e = "lookup"; look = [0.25, -0.9]; m = f > 240 ? "o" : "smile"; }
    if (Bz.cheer > 0.4) { e = "happy"; look = [0, -0.2]; m = "bliss"; }
    if (Bz.hold > 0.4) { e = Bz.glow > 0.4 ? "hi" : "curious"; look = Bz.glow > 0.4 ? [0, 0] : [Math.sin((f - 318) * 0.12) > 0 ? -0.6 : 0.6, -0.3]; m = Bz.glow > 0.4 ? "grin" : "smile"; }
    if (Bz.hold > 0.01) {
      const qR = palmOf(aR), qL = palmOf(aL), g = cl01(Bz.glow);
      props.push({ kind: "burger", c: [qR[0], qR[1] - 0.075 * UM], rot: 0, k: Bz.hold, glow: g }, { kind: "note", c: [qL[0] + 0.01 * UM, qL[1] - 0.06 * UM], rot: 0.12, k: Bz.hold, glow: g });
    }
  } else if (id === 4) {
    // gloves clasped, then THE PARTY: a bounce on the beat, arms up at his shoulders, a wiggle; the jackpot joy from 568
    const ph4 = beatPh(f), on = k1(f, [[514, 0], [522, 1]]), bounce = 0.025 * Math.abs(Math.sin(ph4 * Math.PI)) * on, w = Math.sin(ph4 * Math.PI * 2);
    pelvis = [PELVIS0[0] + 0.01 * UM * w * on, PELVIS0[1]]; lean = 0.05 * w * on; Bp = bodyPts(pelvis, lean);
    const k = k1(f, [[512, 0], [520, 1]]);
    aR = mixUp(J, Bp.shR, clasp(J, Bp.shR, -1, br), handsUp(J, Bp.shR, -1, w, 0.04 * Bz.early), k, 0.03);
    aL = mixUp(J, Bp.shL, clasp(J, Bp.shL, 1, br), handsUp(J, Bp.shL, 1, -w, 0.04 * Bz.early), k, 0.03);
    tilt = 0.06 * w * on; e = Bz.early > 0.5 ? "wheee" : "happy"; m = Bz.early > 0.5 ? "bliss" : "grin"; look = [0.3 * w, -0.2];
    up = bounce;
  } else {
    // shot 5: THE POPPER at CHEST height aimed UP + AWAY from BEAN, the bounce, THE POP, the victory dance, the flop
    const w = Math.sin((f - 692) * 0.55) * Bz.dance;
    pelvis = [PELVIS0[0] + 0.03 * UM * w, PELVIS0[1]]; // QA B14: a side-to-side shimmy
    lean = 0.004 * br + 0.12 * w + 0.06 * Bz.tired; Bp = bodyPts(pelvis, lean);
    const popK = 1 - k1(f, [[736, 0], [744, 1]]);
    const recoil = Bz.pop;
    // the popper in his RIGHT glove (screen-left: away from BEAN), held out at his side at CHEST height, its mouth aimed UP-LEFT (never at a face)
    const rot = -0.95 + 0.1 * recoil;
    const hold = arm3(J, Bp.shR, Wm(Bp.shR, -0.07 - 0.05 * Bz.raise, 0.1 - 0.3 * Bz.raise + 0.02 * recoil, 0.2), [-1, 0.9, 0], hp("grip", -1, false), { ha: -0.25 + 0.1 * recoil });
    const pumpL = arm3(J, Bp.shL, Wm(Bp.shL, 0.05, 0.08 - 0.06 * Bz.raise, 0.2), [1, 1, 0.1], hp("fist", 1, false), { ha: 0.4 });
    aR = hold; aL = mixUp(J, Bp.shL, clasp(J, Bp.shL, 1, br), pumpL, Math.max(Bz.raise, Bz.jump), 0.03);
    if (Bz.dance > 0.001) {
      aR = mixUp(J, Bp.shR, hold, arm3(J, Bp.shR, Wm(Bp.shR, -0.15, -0.01 - 0.07 * (0.5 - 0.5 * w), 0.14), [-1, 0.8, -0.2], hp("grip", -1, false), { ha: -0.2 }), Bz.dance, 0.03);
      aL = mixUp(J, Bp.shL, aL, handsUp(J, Bp.shL, 1, -w, 0.03 + 0.07 * (0.5 + 0.5 * w)), Bz.dance, 0.03); // QA B14: alternating arm pumps
    }
    if (Bz.tired > 0.001) {
      const hc = brHead({ pelvis, lean, hdy: 0 });
      const onTop = (S: P2, sd: -1 | 1) => armOnto(J, S, [hc[0] + sd * 0.12 * UM, hc[1] - 0.82 * BR_RY], 0.04 * UM, [0, -PALM_C], -sd * 2.4, hp("rest", sd, false), [sd, -0.3, -0.4]);
      aR = mixUp(J, Bp.shR, aR, onTop(Bp.shR, -1), Bz.tired, 0.04); aL = mixUp(J, Bp.shL, aL, onTop(Bp.shL, 1), Bz.tired, 0.04);
    }
    const qR = palmOf(aR);
    const prot = rot * (1 - Bz.dance) - 0.6 * Bz.dance;
    props.push({ kind: "popper", c: [qR[0] + 0.01 * UM, qR[1] + 0.03 * UM], rot: prot, k: popK, glow: 0, pop: k1(f, [[680, 0], [682, 1]]) });
    up = Bz.hop * (0.06 + 0.05 * Bz.dance) / BR5_SC; // QA B14: the hop restored hdy = 0.004 * br + 0.02 * Bz.tired; tilt = 0.14 * w + 0.12 * Bz.tired;
    e = Bz.jump > 0.3 ? "innocent" : "happy"; m = "grin"; look = [0.2, -0.5]; // QA A1: cute sparkle eyes, never veined/pin-pupil
    if (Bz.raise > 0.3) { e = "intent"; m = "tight"; look = [-0.3, -0.7]; }
    if (Bz.pop > 0.25) { e = "eureka"; m = "O"; look = [-0.4, -0.8]; }
    if (Bz.dance > 0.3) { e = "wheee"; m = "bliss"; look = [0.3 * w, -0.1]; }
    if (Bz.tired > 0.4) { e = "relieved"; m = "sigh"; look = [0, 0.2]; }
  }
  const legs: [L2, L2] = [standLeg2(pelvis, -1, -0.09, up), standLeg2(pelvis, 1, 0.09, up)];
  const s: BrS = { pelvis: [pelvis[0], pelvis[1] - up * UM], lean, stand: legs, aR: safeT(aR, -1), aL: safeT(aL, 1), rTop, e, look, m, hdy, tilt, puff, medal: Math.max(0, Bz.medal), props };
  return { s, K, J };
};
const lerpP = (a: P2, b: P2, u: number): P2 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
const drawBrainy = (p: Pen, s: BrS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = BR_LOOK, g = p.g;
  drawLegs(p, s.stand[0], s.stand[1], L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.17 * UM, 0.065 * UM, L.pants, 5));
  // the waistcoat torso (puffed when proud)
  g.save(); g.translate(B.torso[0], B.torso[1]); g.scale(1 + 0.06 * s.puff, 1 + 0.03 * s.puff); g.translate(-B.torso[0], -B.torso[1]);
  drawTop(p, B.torso, s.lean, { ...L, cloth: CH_PAL.vest, clothDk: VEST_DK }, LT, { w: 0.98, seed: 44, rib: false, neck: false, extra: (q) => waistcoat(q, "#fff8ee", CH_PAL.vest, VEST_DK) });
  g.restore();
  sleeveArm(p, s.aR, L, "arm", LT);
  sleeveArm(p, s.aL, L, "arm", LT);
  // THE BRAIN HEAD (soft rounded lobes, a centre groove, curvy darker folds, a sheen; the face on its front lower half)
  const hc = brHead(s);
  local(p, hc[0], hc[1], s.tilt, () => {
    const o: P2[] = [];
    for (let i = 0; i < 72; i++) {
      const a = (i / 72) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      const dip = 1 - 0.07 * Math.exp(-((a - 1.5 * Math.PI) ** 2) / 0.02), lob = 1 + 0.035 * Math.sin(a * 7);
      o.push([c * BR_RX * lob, sn * BR_RY * (sn < 0 ? dip * lob : 0.95)]);
    }
    p.shadedFill(o, CH_PAL.brainy, CH_PAL.brainyDk, LT, BR_RX, 0.4);
    p.clip(o, () => {
      const dk = rgba(CH_PAL.brainyDk, 0.85);
      p.stroke(thru([0, -BR_RY * 0.98], [0.02 * UM, -BR_RY * 0.75], [0, -BR_RY * 0.52], 8), 3.4, dk);
      for (const sd of [-1, 1]) {
        p.stroke(thru([sd * 0.12 * BR_RX, -0.8 * BR_RY], [sd * 0.4 * BR_RX, -0.62 * BR_RY], [sd * 0.3 * BR_RX, -0.4 * BR_RY], 8), 3, dk);
        p.stroke(thru([sd * 0.55 * BR_RX, -0.74 * BR_RY], [sd * 0.78 * BR_RX, -0.46 * BR_RY], [sd * 0.66 * BR_RX, -0.2 * BR_RY], 8), 3, dk);
        p.stroke(thru([sd * 0.8 * BR_RX, 0.12 * BR_RY], [sd * 0.92 * BR_RX, 0.32 * BR_RY], [sd * 0.78 * BR_RX, 0.55 * BR_RY], 8), 3, dk);
      }
      p.ell(-0.45 * BR_RX, -0.62 * BR_RY, 0.2 * BR_RX, 0.1 * BR_RY, rgba(WHITE, 0.35), 0, 0, 360, -0.4);
    });
    p.inkRing(o, 5.4, 7, 0.4);
    const a = 0.205 * UM;
    local(p, 0, 0.2 * BR_RY, 0, () => {
      face(p, { e: s.e, look: s.look, k: 1 }, a, CH_PAL.brainy, 0, { skipMouth: true, noNose: true });
      crewMouth(p, s.m, 0, 0.52 * a, a / 50, 1);
    });
  });
  bowTie(p, [B.neck[0], B.neck[1] + 0.035 * UM]);
  // (the burger, the note, the medal + the popper are drawn by interior props.ts at foodAt / medalAt / popperAt: only the gloves here)
  sleeveArm(p, s.aL, L, "hand", LT);
  sleeveArm(p, s.aR, L, "hand", LT);
  p.ol = olS;
};
const brPts = (s: BrS): P2[] => {
  const hc = brHead(s);
  const pts: P2[] = [[hc[0] - BR_RX - 0.06 * UM, hc[1] - BR_RY - 0.06 * UM], [hc[0] + BR_RX + 0.06 * UM, hc[1] + BR_RY], [300 - 0.3 * UM, 990], [300 + 0.3 * UM, 990], ...legPts2(s.stand[0]), ...legPts2(s.stand[1]), ...armPts([s.aR, s.aL])];
  for (const q of s.props) pts.push([q.c[0] - 0.3 * UM, q.c[1] - 0.32 * UM], [q.c[0] + 0.3 * UM, q.c[1] + 0.12 * UM]);
  return pts;
};

// ======================================================================================================================
// THE CREW (shot 4)
// ======================================================================================================================
const crewLook = (skin: string, shirt: string): Look => ({ skin, cloth: shirt, clothDk: mul(shirt, [0.75, 0.75, 0.8]), cuff: mul(shirt, [0.85, 0.85, 0.9]), pants: "#3a3a52", pantsDk: "#24243a", shoe: "#3a2a22", shoeDk: "#1a120e", sole: "#6a5a50" });
const CREW: { L: Look; hair: Hair; hairCol: string; seed: number }[] = [
  { L: crewLook("#8a5a3a", CH_PAL.crewA), hair: "curly", hairCol: "#1e1410", seed: 23 },
  { L: crewLook("#ffd8b8", CH_PAL.crewB), hair: "tuft", hairCol: "#e8a040", seed: 35 },
];
const crewPlan = (i: number, t: number, C: V3): Plan => {
  const f = t * FPS, Pa = partyAt(4, t), R = CREW[i], sc = CREW_SC;
  const K0 = cardOf(crewSoles(i, t), BEAN_SC * sc, C), J = projector(K0, C), K = nearer(K0, C, 0.02);
  const ph = beatPh(f + i * 6), on = Pa.crew, w = Math.sin(ph * Math.PI * 2 + i);
  const bounce = 0.03 * Math.abs(Math.sin(ph * Math.PI)) * on;
  const pelvis: P2 = [PELVIS0[0] + 0.012 * UM * w * on, PELVIS0[1] - bounce * UM], lean = 0.06 * w * on, Bp = bodyPts(pelvis, lean);
  const legs: [L2, L2] = [standLeg2(pelvis, -1, -0.1, bounce), standLeg2(pelvis, 1, 0.1, bounce)];
  const aR = mixUp(J, Bp.shR, clasp(J, Bp.shR, -1), handsUp(J, Bp.shR, -1, w), on, 0.03), aL = mixUp(J, Bp.shL, clasp(J, Bp.shL, 1), handsUp(J, Bp.shL, 1, -w), on, 0.03);
  const s: FigS = { L: R.L, pelvis, lean, stand: legs, arms: [{ A: safeT(aR, -1), ly: "front" }, { A: safeT(aL, 1), ly: "front" }], hdy: 0, tilt: 0.07 * w * on, topW: 1.02, seed: R.seed, garment: "vest", inner: R.L.cloth,
    head: { a: HEAD_A, skin: R.L.skin, seed: R.seed + 3, e: on > 0.5 ? "wheee" : "curious", look: [0.2 * w, -0.2], m: on > 0.5 ? "bliss" : "o", hair: R.hair, hairCol: R.hairCol, shift: 0.1 * w } };
  return { s, J, K };
};

// ======================================================================================================================
// THE SCIENTIST (shot 3)
// ======================================================================================================================
const SCI_LOOK: Look = { skin: "#f6cba8", cloth: CH_PAL.coat, clothDk: "#c8d4dc", cuff: "#e4ecf0", pants: "#4a4a6a", pantsDk: "#30304a", shoe: "#3a2a3a", shoeDk: "#1a121a", sole: "#8a7a80" };
const sciPlan = (id: number, t: number, C: V3): Plan => {
  const f = t * FPS, S = sciAt(id, t), soles = sciSoles(id, t), sc = SCI_SC;
  const K0 = cardOf(soles, BEAN_SC * sc, C), J = projector(K0, C), K = nearer(K0, C, 0.03);
  const br = cycSin(f, 1, 0.8), nod = S.nod;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]], lean = 0.004 * br + 0.06 * S.lean, Bp = bodyPts(pelvis, lean);
  const legs: [L2, L2] = [standLeg2(pelvis, -1, -0.08), standLeg2(pelvis, 1, 0.08)];
  // her RIGHT: the CLIPBOARD flat at her chest; her LEFT: rests on the clipboard edge -> writes (a small pen fist at chest height)
  const clip = arm3(J, Bp.shR, Wm(Bp.shR, 0.12, 0.2, 0.17), [-1, 1, 0.2], hp("grip", -1, false), { ha: 0.9 });
  const restL = arm3(J, Bp.shL, Wm(Bp.shL, -0.1, 0.22, 0.2), [1, 1, 0.3], hp("rest", 1, false), { ha: -1.2 });
  const wr = Math.sin(f * 0.9) * S.note;
  const write = arm3(J, Bp.shL, Wm(Bp.shL, -0.12 + 0.015 * wr, 0.17 - 0.008 * Math.cos(f * 1.3), 0.21), [1, 1, 0.3], hp("fist", 1, false), { ha: -0.7 });
  const aL = mixUp(J, Bp.shL, restL, write, S.note, 0.02);
  const pen = S.note > 0.3;
  const P = palmOf(clip);
  const e: Expr = S.note > 0.5 ? "read" : S.lean > 0.5 ? "startle" : "curious";
  const look: P2 = S.note > 0.5 ? [-0.2, 0.6] : S.look > 0.5 ? [0.85, 0.15] : [-0.3, -0.35];
  const arms: Arm[] = [{ A: clip, ly: "front" }, { A: safeT(aL, 1), ly: "front" }];
  const s: FigS = { L: SCI_LOOK, pelvis, lean, stand: legs, arms, hdy: 0.018 * nod, tilt: 0.07 * nod + 0.006 * br + 0.05 * S.lean, garment: "coat", inner: CH_PAL.sciTop, topW: 1.08, seed: 63,
    head: { a: HEAD_A, skin: SCI_LOOK.skin, seed: 66, e, look, m: S.lean > 0.5 ? "o" : "smile", hair: "bun", hairCol: CH_PAL.sciHair, glasses: true, shift: S.look > 0.5 ? 0.25 : -0.2 } };
  const cb: P2 = [P[0] + 0.07 * UM, P[1] - 0.06 * UM];
  const extra = (p: Pen) => {
    local(p, cb[0], cb[1], 0.18, () => {
      const w = 0.2 * UM, hh = 0.26 * UM;
      p.poly(rrect(-w / 2, -hh / 2, w / 2, hh / 2, 8), CH_PAL.clip, 4.6);
      p.poly(rrect(-w / 2 + 10, -hh / 2 + 18, w / 2 - 10, hh / 2 - 8, 4), CH_PAL.paper, 3);
      for (let i = 0; i < 4; i++) p.stroke([[-w / 2 + 22, -hh / 2 + 44 + i * 26], [w / 2 - 26 - (i % 2) * 22, -hh / 2 + 44 + i * 26]], 3, rgba("#7a8aa0", 0.7));
      p.poly(rrect(-0.04 * UM, -hh / 2 - 8, 0.04 * UM, -hh / 2 + 16, 5), "#b8b8c4", 3.6);
    });
    sleeveArm(p, clip, SCI_LOOK, "hand", LT);
    if (pen) { const Q = palmOf(aL); local(p, Q[0], Q[1], -0.5, () => { p.stroke([[0, -0.07 * UM], [0, 0.03 * UM]], 0.014 * UM + 7, INK); p.stroke([[0, -0.07 * UM], [0, 0.03 * UM]], 0.014 * UM, "#3a6ad8"); }); }
    sleeveArm(p, aL, SCI_LOOK, "hand", LT);
  };
  return { s, J, K, extra, xkey: [Math.round(cb[0]), Math.round(cb[1]), pen ? 1 : 0], pts: [[cb[0] - 0.2 * UM, cb[1] - 0.2 * UM], [cb[0] + 0.2 * UM, cb[1] + 0.2 * UM]] };
};

// ======================================================================================================================
// BEAN LYING IN THE SCANNER (shot 3): drawn UPRIGHT in his own units, the card rolled -90 deg (head toward +x)
// ======================================================================================================================
const LIE_ROLL = -Math.PI / 2;
/** the head turns back toward the lens on the pillow (net ~ -40 deg from upright on screen) */
const LIE_HEAD_TILT = 0.88;
type LieS = { bob: number; ph: number; aR: ArmX; aL: ArmX; tap: number };
const LIE_HC = (): P2 => { const B = bodyPts(PELVIS0, 0); return [B.head[0] - 0.03 * UM, B.head[1] + 0.02 * UM]; };
const liePlan = (id: number, t: number, C: V3): { s: LieS; K: Card; J: Proj } => {
  const f = t * FPS, Sc = scanAt(id, t), H = beanLieHead(id, t);
  const yaw = Math.atan2(C[0] - H[0], C[2] - H[2]);
  const K0: Card = { O: [0, 0, 0], S: BEAN_SC, yaw, roll: LIE_ROLL }, w0 = unitW(K0, LIE_HC());
  const Kc: Card = { O: [H[0] - w0[0], H[1] - w0[1], H[2] - w0[2]], S: BEAN_SC, yaw, roll: LIE_ROLL };
  const J = projector(Kc, C), K = nearer(Kc, C, 0.06);
  const Bp = bodyPts(PELVIS0, 0);
  // both hands resting ON the blanket at his chest (fingers loosely over each other)
  const chest: P2 = [Bp.torso[0], Bp.torso[1] + 0.0 * UM];
  const aR = armOnto(J, Bp.shR, [chest[0] - 0.035 * UM, chest[1] + 0.03 * UM], 0.16 * UM, [0, -PALM_C], 1.45, hp("rest", -1, false), [-0.35, 1, -0.4]);
  const aL = armOnto(J, Bp.shL, [chest[0] + 0.045 * UM, chest[1] + 0.01 * UM], 0.17 * UM, [0, -PALM_C], -1.5, hp("rest", 1, false), [0.35, 1, -0.4]);
  return { s: { bob: Sc.bob, ph: Math.floor(f / 2) % 2, aR, aL, tap: Math.sin(((f - 392) / 12.72) * Math.PI) }, K, J };
};
const LIE_LOOK: Look = { skin: SKIN_B, cloth: CH_PAL.hoodie, clothDk: CH_PAL.hoodieDk, cuff: CH_PAL.cuff, pants: CH_PAL.jeans, pantsDk: CH_PAL.jeansDk, shoe: CH_PAL.sneaker, shoeDk: "#b8b4ac", sole: "#d8d0c4" };
const drawLie = (p: Pen, s: LieS) => {
  const olS = p.ol; p.ol = 5;
  const Bp = bodyPts(PELVIS0, 0), L = LIE_LOOK;
  const hc = LIE_HC();
  // the PILLOW (under his head: the card's -x side = toward the bed after the roll)
  p.ell(hc[0] - 0.2 * UM, hc[1] + 0.02 * UM, 0.11 * UM, 0.24 * UM, CH_PAL.pillow, 5);
  p.stroke(thru([hc[0] - 0.14 * UM, hc[1] - 0.16 * UM], [hc[0] - 0.12 * UM, hc[1]], [hc[0] - 0.14 * UM, hc[1] + 0.18 * UM], 8), 3, rgba("#c8c8d8", 0.8));
  // the hoodie torso
  drawTop(p, Bp.torso, 0, L, LT, { w: 1.06, seed: 31 });
  // THE BLANKET (lilac, from his chest to past his feet: hides his hips + legs; a turned-down hem, fold lines, a toe-tap bump)
  const yT = Bp.torso[1] - 0.02 * UM, xw = 0.27 * UM, tap = 0.012 * UM * s.tap;
  const bl: P2[] = [[300 - xw, yT], ...thru([300 - xw, yT], [300, yT - 0.03 * UM], [300 + xw, yT], 10).slice(1), [300 + xw * 1.02, 975 - 0.2 * UM], [300 + 0.22 * UM, 975 + 0.04 * UM - tap], [300 - 0.22 * UM, 975 + 0.04 * UM + tap], [300 - xw * 1.02, 975 - 0.2 * UM]];
  p.poly(bl, CH_PAL.blanket, 5.5);
  p.clip(bl, () => {
    p.poly(rrect(300 - xw * 1.3, yT - 0.05 * UM, 300 + xw * 1.3, yT + 0.06 * UM, 0), mul(CH_PAL.blanket, [1.1, 1.08, 1.05]), 0);
    p.stroke([[300 - xw * 1.3, yT + 0.06 * UM], [300 + xw * 1.3, yT + 0.06 * UM]], 3, rgba(INK, 0.35));
    for (const x of [-0.1, 0.12]) p.stroke(thru([300 + x * UM, yT + 0.2 * UM], [300 + (x + 0.02) * UM, yT + 0.5 * UM], [300 + x * UM, 975 - 0.1 * UM], 10), 3, rgba("#7a60a8", 0.5));
  });
  // the arms (sleeves) lying ON the blanket, the hands at his chest
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  // THE HEAD (turned to the lens on the pillow: eyes closed, a blissful smile, a gentle bob) + THE HEADPHONES
  const h = headDefaultsNB(LT, s.ph); h.shut = 1; h.mouth = "content"; h.blush = 0.45; h.brow = [-8, -10];
  const tilt = LIE_HEAD_TILT + 0.07 * s.bob;
  rlHead(p, h, hc, 0, tilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], tilt, () => {
    const a = B_A, g = p.g; g.lineCap = "round";
    const band = thru([-1.02 * a, -0.12 * a], [0, -1.3 * a], [1.02 * a, -0.12 * a], 24);
    p.stroke(band, 0.2 * a + 10, INK); p.stroke(band, 0.2 * a, CH_PAL.band);
    for (const sd of [-1, 1]) { p.ell(sd * 1.0 * a, 0.04 * a, 0.27 * a, 0.37 * a, CH_PAL.phones, 5.5); p.ell(sd * 1.06 * a, 0.04 * a, 0.15 * a, 0.22 * a, CH_PAL.phonesDk, 0); }
  }, HEAD_K);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};

// ======================================================================================================================
// THE CONTRACT HELPERS + chChars
// ======================================================================================================================
const CACHE = new Map<string, unknown>();
const planOf = <T,>(key: string, mk: () => T): T => { let P = CACHE.get(key) as T | undefined; if (!P) { P = mk(); if (CACHE.size > 96) CACHE.clear(); CACHE.set(key, P); } return P; };
const camC = (id: number, t: number) => camOf(id, F(t)).C;
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
const brP = (id: number, t: number, C?: V3) => { const Cc = C ?? camC(id, t); return planOf(`b${id}|${t.toFixed(4)}|${ck(Cc)}`, () => brainyPlan(id, t, Cc)); };
const crewP = (i: number, t: number, C?: V3) => { const Cc = C ?? camC(4, t); return planOf(`c${i}|${t.toFixed(4)}|${ck(Cc)}`, () => crewPlan(i, t, Cc)); };
const sciP = (t: number, C?: V3) => { const Cc = C ?? camC(3, t); return planOf(`s|${t.toFixed(4)}|${ck(Cc)}`, () => sciPlan(3, t, Cc)); };
const lieP = (t: number, C?: V3) => { const Cc = C ?? camC(3, t); return planOf(`l|${t.toFixed(4)}|${ck(Cc)}`, () => liePlan(3, t, Cc)); };
const headW = (P: Plan): V3 => { const hc = headC(P.s); return P.J.world([hc[0], hc[1], 0]); };
const brId = (id: number) => (id === 5 ? 5 : id === 4 ? 4 : 2);

/** the head centre (world) of a supporting character */
export const chCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "brainy") { const P = brP(brId(id), t), hc = brHead(P.s); return P.J.world([hc[0], hc[1], 0]); }
  if (who.startsWith("crew")) return headW(crewP(Math.max(0, Math.min(1, Number(who.slice(4)) || 0)), t));
  if (who === "scientist") return headW(sciP(t));
  return beanLieHead(id, t);
};
/** (fx / body) Brainy's glove (world, the palm centre): R = his RIGHT (the medal pin, the burger, the popper's body), L = his LEFT (the button
 *  press, the music note, the popper's base) */
export const brainyHandAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  const P = brP(brId(id), t), A = side === "R" ? P.s.aR : P.s.aL, q = palmOf(A);
  return P.J.world(P.J.un(q, A.W[2]));
};
/** (fx + interior props) the burger + the note CARD centres (world; shot 2 while brainyAt.hold): just above his gripping gloves
 *  (interior: burger card 0.27 m, note card 0.3 m, centred here) */
export const foodAt = (id: number, t: number) => {
  void id;
  const R = brainyHandAt(2, t, "R"), L = brainyHandAt(2, t, "L");
  return { burger: at(R, 0, 0.085, 0.03), note: at(L, 0.01, 0.07, 0.03) };
};
/** (fx + interior props) the gold medal's coin centre on Brainy's RIGHT chest (world; shots 2 + 4 + 5) */
export const medalAt = (id: number, t: number): V3 => {
  const P = brP(brId(id), t), B = bodyPts(P.s.pelvis, P.s.lean);
  return P.J.world(P.J.un([B.torso[0] - 0.32 * TORSO_RX, B.torso[1] - 0.42 * TORSO_RY + 0.035 * UM], 0.15 * UM));
};
/** (fx + interior props) the party popper's MOUTH (world; shot 5): the popper stands UPRIGHT in his RIGHT glove (screen-left, away from
 *  BEAN), the mouth 0.19 m above the grip; the confetti bursts from here ON 681 */
export const popperAt = (id: number, t: number): V3 => {
  void id;
  return at(brainyHandAt(5, t, "R"), -0.01, 0.14, 0.03);   // (cam pass) sized for Brainy's 0.55 roof scale: clear of his face
};

const pushFig = (out: Stage, B: CamB, key: string, P: Plan, cap = 1024) => {
  const pts = [...figPts(P.s), ...(P.pts ?? [])], ex = P.extra;
  windowed(out.places, B, `${key}|${figKey(P.s)}|${fkey(P.xkey ?? 0)}`, P.K, bbOf(pts, 0.08 * UM), (p) => { drawFig(p, P.s); if (ex) ex(p); }, { shadow: true, cap });
};

export const chChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  if (id === 2 || id === 4 || id === 5) {
    const Bz = brainyAt(id, t);
    if (Bz.gone < 0.999) {
      const P = brP(id, t, C), s = P.s;
      windowed(out.places, B, `chBrainy${id}|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL), stand: s.stand.map(legKey) })}`, P.K, bbOf(brPts(s), 0.06 * UM), (p) => drawBrainy(p, s), { shadow: id !== 5, cap: 1024 });
    }
  }
  if (id === 4) for (let i = 0; i < 2; i++) pushFig(out, B, `chCrew${i}`, crewP(i, t, C), 768);
  if (id === 3) {
    pushFig(out, B, "chSci", sciP(t, C));
    const L = lieP(t, C), s = L.s, Bp = bodyPts(PELVIS0, 0), hc = LIE_HC();
    const pts: P2[] = [[hc[0] - 0.42 * UM, hc[1] - 0.42 * UM], [hc[0] + 0.42 * UM, hc[1] + 0.35 * UM], [300 - 0.36 * UM, Bp.torso[1]], [300 + 0.36 * UM, 990], ...armPts([s.aR, s.aL])];
    windowed(out.places, B, `chLie|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, L.K, bbOf(pts, 0.05 * UM), (p) => drawLie(p, s), { shadow: false, cap: 1024 });
  }
};
