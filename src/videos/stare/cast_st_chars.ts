// OWNER: agent c (cast). The supporting characters of "Someone Staring" (window cards), on the shared figure kit (cast_st_kit: long sleeves to
// the wrist, seated 3D legs, standing legs, crew heads) + the ONE limb design (arm3) + the ONE finger-level hand. Every hand is OPEN, a GRIP
// (the sign pole, the clipboard, the card edge), a PRESS (a FLAT palm on a chest-height button cap), a SHADE / SALUTE (flat at the brow / cap
// brim, never across the eyes) or a REST. No point anywhere. No hands in laps; arms never cross a face; every transition travels at chest height
// or above (mixUp: a wrist path that never dips); safeT wherever a twist passes edge-on.
//   THE GUARD (BRAIN, shots 2 + 4): a tiny BEAN-alike (BEAN's nb head + hair, red nose) in a NAVY uniform (long sleeves, a pocket, a plain gold
//     badge) + a peaked navy cap (a plain gold cap badge), behind his desk (it hides him below the chest): puzzled (his LEFT hand flat on his
//     cap, eyes on the dial), PEERING at the left eye window (his RIGHT hand flat at the cap brim, shading: never across his eyes; squinting,
//     leaning), the SHRUG (palms up at chest height), the palm SLAM (his RIGHT palm flat ON buttonTopAt), the GASP (hands up at shoulder
//     height, eyes huge, a round "o"); shot 4 PANIC (sweat, eyes darting to the windows, a palm slam ON each shape, the left hand up).
//   THE GUARD's CAMEO (PLAZA, shot 5): out of a round HATCH in BEAN's hair (the drawn crown: cast beanTopAt), rising to the waist, the "NEVER
//     MISS / A STARE" board on its pole in his LEFT fist at his chest (the board ABOVE-RIGHT of his cap), a SALUTE (his RIGHT hand flat at the
//     brim), sinking back (clipped by the hatch rim: never a pop), the lid closes.
//   THE FAR STRANGER (BRAIN view, shot 2): seated on the far bench, lime track jacket, cream bucket hat, BIG ROUND DARK SUNGLASSES, arms folded
//     HIGH, a calm little smile, the head drifting (farAt.yaw: a 3/4 face shift, never clearly at us, never away).
//   THE SCIENTIST (LAB, shot 3): white lab coat, teal top, purple bun, round glasses; her RIGHT hand holds a flat CLIPBOARD at her chest the
//     whole time; her LEFT: presents the easel (an open palm up at chest height), GRIPS the near card edge for each flip (beside her head on the
//     easel side), nods ON 465, writes (a small pen hand at the clipboard, chest height).
//   THE TESTERS (LAB, shot 3): three generic beans on stools behind their chest-height button pedestals (the pedestal hides the lap): eager
//     (the RIGHT hand hovering palm-down over the cap, the LEFT resting on the pedestal rim), the palm SLAM ON testerButtonAt(i), cheers (both
//     open palms up at shoulder height).
//   THE PIGEONS: round, cute, lilac-grey, a green-purple neck sheen, coral feet, a tiny beak, a dot eye; coo bobs; never looking at BEAN.
// CONTRACT NOTES (for the lead): the guard stands 0.13 m nearer the desk + 0.06 m toward the button than GUARD_L (his arm cannot reach
// BUTTON_C from GUARD_L); the scientist stands 0.25 m nearer the easel than SCI_L and grips the card's NEAR (left) EDGE at her head height for
// the flips (cardsBodyAt.topEdge at y 1.69 is ~1 m from her shoulder: out of reach).
import { Pen, INK, mul } from "../bridge/toon";
import { Stage } from "../bridge/cast";
import { V3, FPS, ST_PAL, GUARD_SC, FAR_SC, SCI_SC, TESTER_SC, VIEW_GROUND_Y, DESK_TOP, GUARD_DESK_C, DESK_D, CARDS_C, CARD_W, CARD_H, CARDS_YAW, LAB,
  guardSoles, farSeatAt, sciSoles, testerSeatAt, pigeonAt, guardAt, guardPopAt, farAt, sciAt, testerAt, pigeonStateAt, cycSin } from "./story";
import { CamB, Card, nearer, cardOf } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, face, Expr } from "./cast_kit";
import { UM, handP, palmOf, PALM_C, BEAN_SC } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, rlHead, HEAD_K, HEAD_R_U } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS } from "./cast_nb";
import { B_A } from "./cast_bean";
import { F, fkey, sm, camOf, projector, Proj, arm3, armOnto, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { buttonTopAt, testerButtonAt } from "./body";
import { Look, sleeveArm, armPts, mixUp, safeT, seatLegs3, projLeg, legPts2, legKey, drawLegs, drawTop, standLeg2, headShape, crewMouth, CMouth,
  hairOn, Hair, roundGlasses } from "./cast_st_kit";
import { drawPlate } from "./glyph";
import { beanTopAt } from "./cast_st_beanplan";

type L2 = ReturnType<typeof projLeg>;
type T3 = [number, number, number];
type Layer = "back" | "front" | "top";
const LT = -2.3;
const HEAD_A = 0.235 * UM;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
/** a wrist target in figure metres off the shoulder S (dx right, dy DOWN, dz toward the lens) */
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];

// ======================================================================================================================
// THE FIGURE (one renderer for every supporting character)
// ======================================================================================================================
type Arm = { A: ArmX; ly: Layer };
type CrewH = { kind: "crew"; a: number; skin: string; seed: number; e: Expr; look: P2; lid: number; m: CMouth; mk: number; hair: Hair; hairCol: string;
  hat?: "bucket"; hatCol?: string; glasses?: "round" | "shades"; shift: number; ph: number };
type NbH = { kind: "nb"; h: NbHeadS; yaw: number; cap?: boolean };
type FigS = {
  L: Look; pelvis: P2; lean: number; seated?: [L2, L2]; stand?: [L2, L2]; arms: Arm[]; head: CrewH | NbH; hdy: number; tilt: number;
  topW?: number; seed?: number; garment?: "uniform" | "track" | "coat" | "jumper" | "hoodie" | "plain"; inner?: string;
};
const skinOf = (s: FigS) => (s.head.kind === "crew" ? s.head.skin : "#ffdcc0");
const headC = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
/** the garment details (torso-local, clipped) */
const garment = (kind: FigS["garment"], L: Look, inner?: string) => (p: Pen) => {
  const dk = L.clothDk;
  if (kind === "uniform") { // a placket with buttons, a chest pocket, a plain gold badge (no text), a belt line
    p.stroke([[0, -TORSO_RY], [0, TORSO_RY]], 3, rgba(dk, 0.9));
    for (let i = 0; i < 4; i++) p.ell(0.06 * TORSO_RX, (-0.62 + i * 0.36) * TORSO_RY, 0.05 * TORSO_RX, 0.05 * TORSO_RX, ST_PAL.badge, 2);
    p.poly(rrect(-0.66 * TORSO_RX, -0.5 * TORSO_RY, -0.24 * TORSO_RX, -0.16 * TORSO_RY, 4), rgba(dk, 0.5), 2.4);
    p.poly([[0.42 * TORSO_RX, -0.58 * TORSO_RY], [0.6 * TORSO_RX, -0.52 * TORSO_RY], [0.58 * TORSO_RX, -0.28 * TORSO_RY], [0.44 * TORSO_RX, -0.16 * TORSO_RY], [0.3 * TORSO_RX, -0.28 * TORSO_RY], [0.28 * TORSO_RX, -0.52 * TORSO_RY]], ST_PAL.badge, 2.6);
    p.poly(rrect(-1.2 * TORSO_RX, 0.6 * TORSO_RY, 1.2 * TORSO_RX, 0.74 * TORSO_RY, 0), rgba("#121a3a", 0.9), 2);
  } else if (kind === "track") { // a zip + two white stripes down the front
    p.stroke([[0.02 * TORSO_RX, -TORSO_RY], [0.02 * TORSO_RX, TORSO_RY]], 3.4, rgba(dk, 0.95));
    for (const sd of [-1, 1]) p.stroke(thru([sd * 0.55 * TORSO_RX, -0.85 * TORSO_RY], [sd * 0.62 * TORSO_RX, 0], [sd * 0.55 * TORSO_RX, 0.85 * TORSO_RY], 8), 5, rgba(WHITE, 0.9));
  } else if (kind === "coat") { // the lab coat: an open front showing the teal top, lapels, a breast pocket with two pens
    const top = inner ?? ST_PAL.sciTop;
    p.poly([[-0.24 * TORSO_RX, -TORSO_RY], [0.24 * TORSO_RX, -TORSO_RY], [0.1 * TORSO_RX, 1.2 * TORSO_RY], [-0.1 * TORSO_RX, 1.2 * TORSO_RY]], top, 3);
    for (const sd of [-1, 1]) p.poly([[sd * 0.24 * TORSO_RX, -TORSO_RY], [sd * 0.5 * TORSO_RX, -0.8 * TORSO_RY], [sd * 0.2 * TORSO_RX, -0.15 * TORSO_RY], [sd * 0.1 * TORSO_RX, -0.2 * TORSO_RY]], mul(L.cloth, [0.94, 0.95, 0.97]), 3);
    p.poly(rrect(0.36 * TORSO_RX, -0.38 * TORSO_RY, 0.72 * TORSO_RX, -0.1 * TORSO_RY, 4), rgba(dk, 0.35), 2.2);
    p.stroke([[0.45 * TORSO_RX, -0.5 * TORSO_RY], [0.45 * TORSO_RX, -0.3 * TORSO_RY]], 4, "#3a6ad8"); p.stroke([[0.58 * TORSO_RX, -0.47 * TORSO_RY], [0.58 * TORSO_RX, -0.3 * TORSO_RY]], 4, "#e0403a");
  } else if (kind === "jumper") {
    for (const cx of [-0.42, 0, 0.42]) for (let i = 0; i < 9; i++) {
      const y = (-0.85 + i * 0.19) * TORSO_RY, x = cx * TORSO_RX;
      p.stroke(thru([x - 0.06 * TORSO_RX, y], [x, y + 0.06 * TORSO_RY], [x + 0.06 * TORSO_RX, y + 0.15 * TORSO_RY], 6), 2.4, rgba(dk, 0.6));
    }
  } else if (kind === "hoodie") {
    p.stroke(thru([-0.5 * TORSO_RX, 0.78 * TORSO_RY], [0, 0.3 * TORSO_RY], [0.5 * TORSO_RX, 0.78 * TORSO_RY], 10), 2.6, rgba(dk, 0.7));
    for (const sd of [-1, 1]) p.stroke([[sd * 0.08 * TORSO_RX, -0.92 * TORSO_RY], [sd * 0.1 * TORSO_RX, -0.45 * TORSO_RY]], 3, rgba(WHITE, 0.85));
  }
};
/** the guard's PEAKED CAP (nb head units, B_A; drawn over his hair; yaw shifts the badge + visor) */
const guardCap = (p: Pen, yaw: number) => {
  const a = B_A, sx = 0.32 * a * Math.sin(yaw);
  const crown = thru([-1.08 * a, -0.6 * a], [-0.2 * a + sx * 0.3, -1.46 * a], [1.08 * a, -0.6 * a], 18);
  p.poly(crown, ST_PAL.guardCap, 5);
  p.clip(crown, () => p.stroke(thru([-0.7 * a, -0.95 * a], [-0.2 * a, -1.25 * a], [0.3 * a, -1.28 * a], 8), 7, rgba(WHITE, 0.14)));
  const band = rrect(-1.06 * a, -0.8 * a, 1.06 * a, -0.58 * a, 6);
  p.poly(band, ST_PAL.guardSuitDk, 4.6);
  p.stroke([[-1.0 * a, -0.69 * a], [1.0 * a, -0.69 * a]], 3, rgba(ST_PAL.badge, 0.9));
  // the plain gold cap badge (a little shield, no text)
  local(p, sx, -0.93 * a, 0, () => p.poly([[-0.13 * a, -0.14 * a], [0.13 * a, -0.14 * a], [0.12 * a, 0.04 * a], [0, 0.16 * a], [-0.12 * a, 0.04 * a]], ST_PAL.badge, 3.6));
  // the visor (a glossy black crescent over the brow line: above the eyes)
  const vis = [...thru([-0.98 * a + sx * 0.2, -0.6 * a], [sx * 0.5, -0.4 * a], [0.98 * a + sx * 0.2, -0.6 * a], 14), ...thru([0.9 * a + sx * 0.2, -0.62 * a], [sx * 0.5, -0.54 * a], [-0.9 * a + sx * 0.2, -0.62 * a], 10).slice(1)];
  p.poly(vis, "#14182a", 4.2);
  p.stroke(thru([-0.5 * a + sx * 0.4, -0.55 * a], [sx * 0.5, -0.47 * a], [0.4 * a + sx * 0.4, -0.55 * a], 8), 3, rgba(WHITE, 0.3));
};
/** a cream BUCKET HAT (crew head units: a = the head half-width) */
const bucketHat = (p: Pen, a: number, col: string, sx: number) => {
  const dk = mul(col, [0.82, 0.8, 0.76]);
  const brim = [...thru([-1.32 * a + sx * 0.3, -0.38 * a], [sx * 0.4, -0.12 * a], [1.32 * a + sx * 0.3, -0.38 * a], 16), ...thru([1.1 * a + sx * 0.3, -0.62 * a], [sx * 0.4, -0.5 * a], [-1.1 * a + sx * 0.3, -0.62 * a], 12).slice(1)];
  p.poly(brim, dk, 4.4);
  const crown = [[-0.86 * a + sx * 0.3, -0.52 * a], ...thru([-0.82 * a + sx * 0.3, -1.0 * a], [sx * 0.35, -1.32 * a], [0.82 * a + sx * 0.3, -1.0 * a], 12), [0.86 * a + sx * 0.3, -0.52 * a]] as P2[];
  p.poly(crown, col, 4.6);
  p.stroke(thru([-0.84 * a + sx * 0.3, -0.66 * a], [sx * 0.35, -0.6 * a], [0.84 * a + sx * 0.3, -0.66 * a], 10), 5, rgba(dk, 0.8));
  p.stroke(thru([-0.5 * a, -1.05 * a], [-0.2 * a, -1.2 * a], [0.1 * a, -1.22 * a], 6), 4, rgba(WHITE, 0.35));
};
/** BIG ROUND DARK SUNGLASSES (crew head units): no eyes visible, a soft sheen */
const shades = (p: Pen, a: number, sx: number, ex: number) => {
  for (const sd of [-1, 1]) {
    p.ell(sx + sd * ex, -0.05 * a, 0.3 * a, 0.28 * a, ST_PAL.shades, 4.6);
    p.arc(sx + sd * ex - 0.08 * a, -0.12 * a, 0.16 * a, 0.12 * a, 200, 290, 3.6, rgba(WHITE, 0.55));
    p.ell(sx + sd * ex + 0.12 * a, 0.06 * a, 0.05 * a, 0.04 * a, rgba(WHITE, 0.35), 0);
  }
  p.stroke(thru([sx - ex + 0.28 * a, -0.1 * a], [sx, -0.16 * a], [sx + ex - 0.28 * a, -0.1 * a], 6), 5, INK);
  for (const sd of [-1, 1]) p.stroke([[sx + sd * (ex + 0.29 * a), -0.1 * a], [sd * 0.96 * a, -0.14 * a]], 4.4, INK);
};
const drawHead = (p: Pen, s: FigS) => {
  const hc = headC(s), H = s.head;
  if (H.kind === "nb") {
    rlHead(p, H.h, hc, H.yaw, s.tilt, 0, 0, HEAD_K, 1);
    if (H.cap) local(p, hc[0], hc[1], s.tilt, () => guardCap(p, H.yaw), HEAD_K);
    return;
  }
  local(p, hc[0], hc[1], s.tilt, () => {
    const a = H.a, u = a / 50, sx = H.shift * a * 0.45;
    headShape(p, a, H.skin, LT, H.seed, true);
    if (H.glasses === "shades") face(p, { e: "calm", look: [0, 0], k: 1 }, a, H.skin, 0, { skipMouth: true, noBrow: true, shift: H.shift, nose: mul(H.skin, [0.92, 0.78, 0.74]) });
    else face(p, { e: H.e, look: H.look, k: 1 }, a, H.skin, H.lid, { skipMouth: true, shift: H.shift, nose: mul(H.skin, [0.92, 0.78, 0.74]) });
    crewMouth(p, H.m, sx * 0.9, 0.45 * a, u, H.mk);
    if (H.glasses === "round") roundGlasses(p, a, sx, 0.37 * a * (1 - 0.2 * Math.abs(H.shift)));
    if (H.glasses === "shades") shades(p, a, sx, 0.37 * a * (1 - 0.2 * Math.abs(H.shift)));
    if (H.hat === "bucket") { hairOn(p, "short", H.hairCol, a * 0.98); bucketHat(p, a, H.hatCol ?? ST_PAL.farHat, sx); }
    else hairOn(p, H.hair, H.hairCol, a);
  });
};
const drawFig = (p: Pen, s: FigS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = s.L;
  const pass = (ly: Layer) => { for (const a of s.arms) if (a.ly === ly) sleeveArm(p, a.A, L, "all", LT); };
  pass("back");
  if (s.stand) drawLegs(p, s.stand[0], s.stand[1], L);
  if (s.garment === "coat") local(p, s.pelvis[0], s.pelvis[1], s.lean, () => {
    // the coat's skirt (to the knees, a centre split)
    const sk: P2[] = [[-0.2 * UM, -0.08 * UM], [0.2 * UM, -0.08 * UM], [0.24 * UM, 0.24 * UM], [-0.24 * UM, 0.24 * UM]];
    p.poly(sk, L.cloth, 5); p.stroke([[0.0, -0.04 * UM], [0.0, 0.24 * UM]], 3, rgba(L.clothDk, 0.9));
  });
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(skinOf(s), [0.95, 0.88, 0.88]), 4.5));
  drawTop(p, B.torso, s.lean, L, LT, { w: s.topW ?? 1.04, seed: s.seed ?? 61, rib: s.garment === "jumper" || s.garment === "plain" || s.garment === "hoodie", extra: garment(s.garment, L, s.inner), neck: s.garment !== "coat" && s.garment !== "track" });
  if (s.garment === "track") local(p, B.torso[0], B.torso[1], s.lean, () => {
    // the stand-up collar
    p.poly([...thru([-0.09 * UM, -TORSO_RY], [0, -TORSO_RY + 0.05 * UM], [0.09 * UM, -TORSO_RY], 8), [0.08 * UM, -TORSO_RY - 0.04 * UM], [-0.08 * UM, -TORSO_RY - 0.04 * UM]], mul(L.cloth, [0.92, 0.95, 0.9]), 4);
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
const figPts = (s: FigS): P2[] => {
  const hc = headC(s), r = HEAD_A;
  const pts: P2[] = [[hc[0] - 1.6 * r, hc[1] - 1.8 * r], [hc[0] + 1.6 * r, hc[1] + r], [s.pelvis[0] - 0.3 * UM, s.pelvis[1] + 0.1 * UM], [s.pelvis[0] + 0.3 * UM, s.pelvis[1]]];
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
    ? arm3(J, S, Wm(S, 0.275, 0.1 + 0.004 * br, 0.17), [-1, 1, 0.45], { ...handP("rest", -1, false), tw: 0.1 }, { ha: 1.45 })
    : arm3(J, S, Wm(S, -0.265, 0.125 + 0.004 * br, 0.12), [1, 1, 0.45], { ...handP("rest", 1, false), tw: 0.1 }, { ha: -1.5 });
/** open palms UP at chest height, out at the sides (the shrug) */
const shrugArm = (J: Proj, S: P2, sd: -1 | 1): ArmX => arm3(J, S, Wm(S, sd * 0.2, 0.12, 0.14), [sd, 0.6, -0.3], { ...handP("open", sd, true), pt: 0.2 }, { ha: sd * 1.25 });
/** both hands UP at SHOULDER height, open palms to the lens (the gasp / the cheer), wiggle w */
const handsUp = (J: Proj, S: P2, sd: -1 | 1, w = 0): ArmX => arm3(J, S, Wm(S, sd * 0.17, -0.03 + 0.01 * w, 0.12), [sd, 0.8, -0.2], { ...handP("open", sd, true) }, { ha: sd * (0.35 + 0.08 * w) });

// ======================================================================================================================
// CARDS
// ======================================================================================================================
/** a seated figure: the body card faces the camera (O on the ground under the hips), the drawn card pulled `pull` m toward the lens */
const seatCard = (seat: V3, ground: number, sc: number, B: CamB, C: V3, pull: number): { J: Proj; K: Card } => {
  const K0: Card = { O: [seat[0], ground, seat[2]], S: BEAN_SC * sc, yaw: Math.atan2(-B.F[0], -B.F[2]), roll: 0 };
  return { J: projector(K0, C), K: nearer(K0, C, pull) };
};
const seatPelvis = (hipH: number, sc: number, hop = 0): P2 => [300, 975 - ((hipH + hop) * UM) / sc];
type Plan = { s: FigS; J: Proj; K: Card; extra?: (p: Pen) => void; xkey?: unknown; pts?: P2[] };

// ======================================================================================================================
// THE GUARD (shots 2 + 4)
// ======================================================================================================================
const GUARD_LOOK: Look = { skin: "#ffdcc0", cloth: ST_PAL.guardSuit, clothDk: ST_PAL.guardSuitDk, cuff: ST_PAL.guardSuitDk, pants: ST_PAL.guardSuitDk, pantsDk: "#10183a", shoe: "#1a1418", shoeDk: "#0a080a", sole: "#4a4048" };
/** (CONTRACT NOTE) his soles: 0.13 m nearer the desk + 0.40 m toward the button than GUARD_L: his palm reaches BUTTON_C on a bent arm AND
 *  his whole head stays inside C2snap (from GUARD_L his face is cropped off the frame's right edge) */
export const GUARD_STAND = (id: number, t: number): V3 => at(guardSoles(id, t), -0.4, 0, 0.13);
const DESK_BACK_Z = GUARD_DESK_C[2] - DESK_D / 2;
const guardPlan = (id: number, t: number, C: V3): Plan => {
  const f = t * FPS, G = guardAt(id, t), soles = GUARD_STAND(id, t), sc = GUARD_SC;
  const K0 = cardOf(soles, BEAN_SC * sc, C), J = projector(K0, C), K = nearer(K0, C, 0.02);
  const br = cycSin(f, 1, 0.3), ph = Math.floor(f / 2) % 2;
  const panicJit = G.panic > 0.05 ? 0.006 * Math.sin(f * 1.9) * G.panic : 0;
  const hop = 0.018 * G.gasp * Math.exp(-Math.max(0, f - 272) / 6) + Math.abs(panicJit);
  const lean = -0.07 * G.peer + 0.04 * G.press + panicJit * 2;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM], Bp = bodyPts(pelvis, lean);
  const legs: [L2, L2] = [standLeg2(pelvis, -1, -0.09), standLeg2(pelvis, 1, 0.09)];
  const hdy = 0.004 * br - 0.02 * G.shrug;
  const hc: P2 = [Bp.head[0], Bp.head[1] + hdy * UM];
  const W = (X: V3) => J.w3(X) as T3;
  // the resting hands: palms flat on the desk's back edge (at his chest line: the desk hides everything below)
  const desk = (sd: -1 | 1): ArmX => {
    const X = soles[0] + sd * 0.13, P = W([X, DESK_TOP + 0.03, DESK_BACK_Z + 0.07]);
    return armOnto(J, sd < 0 ? Bp.shR : Bp.shL, J.pr(P), P[2], [0, -PALM_C], sd * 2.75, handP("rest", sd, false), [sd, 0.7, -0.5]);
  };
  // PUZZLED: his LEFT hand flat on the side of his cap (elbow up + OUT at his side)
  const capHand = armOnto(J, Bp.shL, [hc[0] + 0.86 * HEAD_R_U, hc[1] - 0.95 * HEAD_R_U], 0.02 * UM, [0, -PALM_C], -1.75, handP("flat", 1, false), [1, -0.5, -0.4]);
  // PEERING: his RIGHT hand flat at the cap brim (the window side), fingers in over the brim (above the eyes)
  const shade = armOnto(J, Bp.shR, [hc[0] - 0.98 * HEAD_R_U, hc[1] - 0.55 * HEAD_R_U], 0.05 * UM, [0, -PALM_C], 1.62, handP("flat", -1, false), [-1, 0.2, -0.3]);
  // THE SLAM: his RIGHT palm FLAT on the button cap (fingers forward-down over its front)
  const Bt = W(buttonTopAt(id, t));
  const hover = armOnto(J, Bp.shR, J.pr([Bt[0], Bt[1] - 0.1 * UM, Bt[2]]), Bt[2], [0, -PALM_C], -2.45, handP("flat", -1, false), [-0.8, 0.8, -0.4]);
  const press = armOnto(J, Bp.shR, J.pr(Bt), Bt[2], [0, -PALM_C], -2.45, handP("flat", -1, false), [-0.8, 0.8, -0.4]);
  let aR: ArmX = desk(-1), aL: ArmX = desk(1);
  if (id === 2) {
    aL = mixUp(J, Bp.shL, aL, capHand, G.puzzle, 0.04);
    aR = mixUp(J, Bp.shR, aR, shade, G.peer, 0.04);
    if (G.shrug > 0.001) { aR = mixUp(J, Bp.shR, aR, shrugArm(J, Bp.shR, -1), G.shrug, 0.02); aL = mixUp(J, Bp.shL, aL, shrugArm(J, Bp.shL, 1), G.shrug, 0.02); }
    if (f >= 251 && f < 270) aR = mixUp(J, Bp.shR, f < 258 ? mixUp(J, Bp.shR, shrugArm(J, Bp.shR, -1), hover, k1(f, [[251, 0], [255, 1]]), 0.02) : hover, press, G.press, 0.01);
    if (f >= 270) {
      const g = k1(f, [[270, 0], [274, 1]]), wig = Math.sin(f * 0.8) * Math.exp(-Math.max(0, f - 274) / 10);
      aR = mixUp(J, Bp.shR, hover, handsUp(J, Bp.shR, -1, wig), g, 0.02);
      aL = mixUp(J, Bp.shL, desk(1), handsUp(J, Bp.shL, 1, -wig), g, 0.02);
    }
  } else {
    // PANIC: the right hand hovers over the button + SLAMS on each shape; the left hand up at shoulder height, waving
    const wig = Math.sin(f * 0.9);
    aR = mixUp(J, Bp.shR, hover, press, G.press, 0.01);
    aL = mixUp(J, Bp.shL, desk(1), handsUp(J, Bp.shL, 1, wig), k1(f, [[525, 0], [530, 1]]), 0.02);
  }
  // ---- the face (his nb head: BEAN's face) ----
  const h = headDefaultsNB(LT, ph);
  h.look = [-0.6, -0.12]; h.brow = [-10, 5]; h.mouth = "wobble"; h.blush = 0.15;
  let yaw = -0.3;
  if (G.puzzle > 0.3) { h.look = [-0.75, -0.25]; h.browAsym = 14; h.brow = [-6, 2]; h.mouth = "wobble"; }
  if (G.look > 0.3) { h.look = [-0.9, -0.08]; yaw = -0.45; }
  if (G.peer > 0.3) { h.top = 0.5; h.bot = 0.22; h.brow = [10, 4]; h.mouth = "tight"; }
  if (id === 2 && f >= 210 && f < 243) { h.look = [-0.5, -0.15]; h.brow = [-12, 6]; h.mouth = "wobble"; }
  if (G.shrug > 0.3) { h.look = [0.05, 0.0]; h.brow = [-18, 0]; h.mouth = "wobble"; yaw = -0.1; }
  if (id === 2 && f >= 253 && f < 271) { h.look = [-0.35, 0.3]; h.brow = [14, -2]; h.mouth = "tight"; yaw = -0.25; }
  if (G.gasp > 0.3) { h.look = [-0.4, -0.2]; h.bulge = 0.62; h.brow = [-26, -22]; h.mouth = "ooh"; h.hairUp = 0.4; yaw = -0.2; }
  if (G.panic > 0.3) {
    const dart = Math.floor(f / 5) % 2 ? -0.9 : -0.55;
    h.look = G.press > 0.4 ? [-0.3, 0.35] : [dart, -0.25]; h.bulge = 0.45; h.brow = [-20, -12]; h.mouth = G.press > 0.4 ? "tight" : "wobble"; h.sweat = 0.6; yaw = -0.35;
  }
  const arms: Arm[] = [{ A: safeT(aL, 1), ly: G.puzzle > 0.4 ? "top" : "front" }, { A: safeT(aR, -1), ly: G.peer > 0.4 ? "top" : "front" }];
  const s: FigS = { L: GUARD_LOOK, pelvis, lean, stand: legs, arms, hdy, tilt: 0.08 * G.puzzle - 0.04 * G.peer + 0.03 * G.shrug, garment: "uniform", topW: 1.02, seed: 77,
    head: { kind: "nb", h, yaw, cap: true } };
  return { s, J, K };
};

// ======================================================================================================================
// THE GUARD's CAMEO (shot 5): out of a hatch in BEAN's hair, the "NEVER MISS / A STARE" sign, the salute
// ======================================================================================================================
const CAMEO_SC = GUARD_SC * 0.45;
/** the hatch rim on the cameo card (units): just above his hips (he rises out of it to the waist) */
const HATCH_Y = PELVIS0[1] - 0.1 * UM;
/** the board size (units on the cameo card) + where it sits relative to his LEFT fist: ABOVE-RIGHT of his cap */
const BOARD_W = 1.25 * 1.32 * UM, BOARD_H = 0.66 * 1.32 * UM;   // (QA fix B8) 1.32x: bigger letters
// (QA fix A4) the board sits nearly straight above his cap (x offset -0.04, not 0.5): fully inside the C5meme frame 610-623
const boardC = (grip: P2, k: number): P2 => [grip[0] - 0.04 * UM * k, grip[1] - 1.2 * UM * k];
type CameoS = { s: FigS; rise: number; hatch: number; sign: number; grip?: P2; pts: P2[] };
const cameoPlan = (t: number, J: Proj): CameoS => {
  const f = t * FPS, G = guardPopAt(5, t);
  const rise = G.rise, dy = (1 - rise) * 0.95 * UM;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + dy], Bp = bodyPts(pelvis, 0);
  const hc: P2 = [Bp.head[0], Bp.head[1]];
  // his LEFT fist on the pole at his chest (screen-right), his RIGHT hand: on the hatch rim -> the SALUTE (flat at the cap brim)
  const gripA = arm3(J, Bp.shL, Wm(Bp.shL, 0.13, 0.1, 0.14), [1, 0.8, -0.3], handP("grip", 1, false), { ha: 0.05 });
  const rim = arm3(J, Bp.shR, Wm(Bp.shR, -0.12, 0.2, 0.12), [-1, 0.8, -0.3], handP("rest", -1, false), { ha: -2.6 });
  const salute = armOnto(J, Bp.shR, [hc[0] - 0.78 * HEAD_R_U, hc[1] - 0.9 * HEAD_R_U], 0.06 * UM, [0, -PALM_C], 0.95, handP("flat", -1, false), [-1, 0.1, -0.3]);
  const aR = safeT(mixUp(J, Bp.shR, rim, salute, G.salute, 0.03), -1);
  const h = headDefaultsNB(LT, Math.floor(f / 2) % 2);
  h.look = [-0.05, 0.05]; h.brow = [-14, -16]; h.mouth = G.salute > 0.3 ? "grin" : "smile"; h.blush = 0.4;
  if (f >= 632) { h.look = [-0.3, 0.2]; h.mouth = "smile"; }
  const s: FigS = { L: GUARD_LOOK, pelvis, lean: 0, arms: [{ A: gripA, ly: "front" }, { A: aR, ly: "top" }], hdy: 0, tilt: -0.04 * G.salute, garment: "uniform", topW: 1.02, seed: 77,
    head: { kind: "nb", h, yaw: 0, cap: true } };
  const k = G.sign;
  const grip = k > 0.001 ? palmOf(gripA) : undefined;
  const pts: P2[] = [[300 - 0.75 * UM, HATCH_Y - 1.6 * UM], [300 + 0.75 * UM, HATCH_Y + 0.25 * UM], ...armPts([gripA, aR])];
  if (grip) { const c = boardC(grip, 1); pts.push([c[0] - BOARD_W / 2 - 20, c[1] - BOARD_H / 2 - 20], [c[0] + BOARD_W / 2 + 20, c[1] + BOARD_H / 2 + 20]); }
  return { s, rise, hatch: G.hatch, sign: k, grip, pts };
};
const drawCameo = (p: Pen, c: CameoS) => {
  const g = p.g, hx = 300, rx = 0.34 * UM, ry = 0.1 * UM;
  // the hole in BEAN's hair (dark inside) + the lid hinged open at the back
  if (c.hatch > 0.01) {
    const o = c.hatch;
    p.ell(hx, HATCH_Y - ry * 1.9 * o, rx * 0.92, ry * 1.6 * o, ST_PAL.hair, 4.6);
    p.arc(hx - rx * 0.2, HATCH_Y - ry * 2.2 * o, rx * 0.45, ry * 0.6 * o, 200, 320, 3.5, rgba(WHITE, 0.3));
    p.ell(hx, HATCH_Y, rx, ry * o, "#1a0e14", 4.6);
  }
  // the guard (+ his sign), clipped ABOVE the hatch rim (he rises out of it)
  if (c.rise > 0.005) {
    g.save(); g.beginPath(); g.rect(-4000, -4000, 9000, 4000 + HATCH_Y); g.clip();
    if (c.grip && c.sign > 0.001) {
      const k = c.sign, gr = c.grip, bc = boardC(gr, 1);
      g.save(); g.translate(gr[0], gr[1]); g.scale(k, k); g.translate(-gr[0], -gr[1]);
      const pl: P2[] = [[gr[0], bc[1] + BOARD_H * 0.3], [gr[0], gr[1] + 0.1 * UM]];
      g.lineCap = "butt"; p.stroke(pl, 0.06 * UM + 9, INK); p.stroke(pl, 0.06 * UM, "#c8925a"); g.lineCap = "round";
      p.poly(rrect(bc[0] - BOARD_W / 2 + 12, bc[1] - BOARD_H / 2 + 16, bc[0] + BOARD_W / 2 + 12, bc[1] + BOARD_H / 2 + 16, 0.12 * UM), rgba(INK, 0.25), 0);
      drawPlate(g, "NEVER MISS|A STARE", bc[0], bc[1], BOARD_W, BOARD_H, ST_PAL.sign, ST_PAL.signInk);
      g.restore();
    }
    drawFig(p, c.s);
    g.restore();
  }
  // the hole's FRONT rim over his waist
  if (c.hatch > 0.01) { const o = c.hatch; p.arc(hx, HATCH_Y, rx, ry * o, 0, 180, 10, ST_PAL.hair); p.arc(hx, HATCH_Y, rx + 4, ry * o + 4, 0, 180, 4.5, INK); }
};

// ======================================================================================================================
// THE FAR STRANGER (shot 2)
// ======================================================================================================================
const FAR_LOOK: Look = { skin: "#e8b48a", cloth: ST_PAL.farJacket, clothDk: ST_PAL.farJacketDk, cuff: ST_PAL.farJacketDk, pants: "#3a4a6a", pantsDk: "#26324a", shoe: "#f4f0e8", shoeDk: "#b8b4ac", sole: "#d8d4cc" };
const farPlan = (id: number, t: number, B: CamB, C: V3): Plan => {
  const f = t * FPS, sc = FAR_SC, seat = farSeatAt(id, t), Fa = farAt(id, t);
  const { J, K } = seatCard(seat, VIEW_GROUND_Y, sc, B, C, 0.3);
  const br = cycSin(f, 1, 0.55), pelvis = seatPelvis(seat[1] - VIEW_GROUND_Y, sc), lean = 0.004 * br + 0.02 * Fa.yaw, Bp = bodyPts(pelvis, lean);
  const legs = seatLegs3([seat[0], seat[1], seat[2]], 0, sc, VIEW_GROUND_Y, { spread: 0.12, fwd: 0.28, kneeOut: 0.2, toeOut: 0.3 });
  const arms: Arm[] = [{ A: foldArm(J, Bp.shL, 1, br), ly: "front" }, { A: foldArm(J, Bp.shR, -1, br), ly: "front" }];
  const s: FigS = { L: FAR_LOOK, pelvis, lean, seated: [projLeg(J, legs[0]), projLeg(J, legs[1])], arms, hdy: 0.004 * br, tilt: 0.06 * Fa.yaw, topW: 1.1, seed: 52, garment: "track",
    head: { kind: "crew", a: HEAD_A, skin: FAR_LOOK.skin, seed: 57, e: "calm", look: [0, 0], lid: 0, m: "smile", mk: 1, hair: "short", hairCol: "#3a2418", hat: "bucket", hatCol: ST_PAL.farHat, glasses: "shades", shift: Math.max(-0.75, Math.min(0.75, 1.9 * Fa.yaw)), ph: 0 } };
  return { s, J, K };
};

// ======================================================================================================================
// THE SCIENTIST (shot 3)
// ======================================================================================================================
const SCI_LOOK: Look = { skin: "#f6cba8", cloth: ST_PAL.coat, clothDk: "#c8d4dc", cuff: "#e4ecf0", pants: "#4a4a6a", pantsDk: "#30304a", shoe: "#3a2a3a", shoeDk: "#1a121a", sole: "#8a7a80" };
/** (CONTRACT NOTE) her soles: 0.5 m toward the easel + 0.15 m toward the lens from SCI_L: her hand reaches the card's near edge AND her
 *  face is inside C3cards (from SCI_L she is cropped off the frame's left edge) */
export const SCI_STAND = (id: number, t: number): V3 => at(sciSoles(id, t), 0.5, 0, 0.15);
/** the card's NEAR (left) edge grip point (world): low on the edge, at her CHEST height (a raised grip would cross her face) */
const cardEdge = (lift: number): V3 => {
  const cx = CARDS_C[0] - (CARD_W / 2) * Math.cos(CARDS_YAW), cz = CARDS_C[2] + (CARD_W / 2) * Math.sin(CARDS_YAW);
  return [LAB[0] + cx + 0.16 * Math.cos(CARDS_YAW), LAB[1] + CARDS_C[1] - CARD_H / 2 + 0.03 + lift, LAB[2] + cz - 0.16 * Math.sin(CARDS_YAW) + 0.04];
};
const sciPlan = (id: number, t: number, C: V3): Plan => {
  const f = t * FPS, S = sciAt(id, t), soles = SCI_STAND(id, t), sc = SCI_SC;
  const K0 = cardOf(soles, BEAN_SC * sc, C), J = projector(K0, C), K = nearer(K0, C, 0.03);
  const br = cycSin(f, 1, 0.8), nod = S.nod;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]], lean = 0.004 * br + 0.025 * S.flipHand, Bp = bodyPts(pelvis, lean);
  const legs: [L2, L2] = [standLeg2(pelvis, -1, -0.08), standLeg2(pelvis, 1, 0.08)];
  // her RIGHT: the CLIPBOARD flat at her chest (the board against her forearm, its clip up)
  const clip = arm3(J, Bp.shR, Wm(Bp.shR, 0.12, 0.2, 0.17), [-1, 1, 0.2], handP("grip", -1, false), { ha: 0.9 });
  // her LEFT: rest (on the clipboard edge) -> present (an open palm up toward the easel) -> grip the card edge (the flips) -> write
  const restL = arm3(J, Bp.shL, Wm(Bp.shL, -0.1, 0.24, 0.2), [1, 1, 0.3], handP("rest", 1, false), { ha: -1.2 });
  const present = arm3(J, Bp.shL, Wm(Bp.shL, 0.2, 0.1, 0.16), [1, 0.6, -0.3], { ...handP("open", 1, true), pt: 0.2 }, { ha: 1.35 });
  const lift = 0.12 * Math.max(...[364, 382].map((c) => k1(f, [[c - 8, 0], [c - 4, 1], [c - 2, 0.3], [c + 2, 0]])));
  const E = J.w3(cardEdge(lift));
  const flip = armOnto(J, Bp.shL, J.pr(E), E[2], [0, -PALM_C], 0.25, handP("grip", 1, false), [1, 0.9, -0.3]);
  const wr = Math.sin(f * 0.9) * S.write;
  const write = arm3(J, Bp.shL, Wm(Bp.shL, -0.12 + 0.015 * wr, 0.17 - 0.008 * Math.cos(f * 1.3), 0.21), [1, 1, 0.3], handP("fist", 1, false), { ha: -0.7 });
  let aL = mixUp(J, Bp.shL, restL, present, S.present, 0.03);
  aL = mixUp(J, Bp.shL, aL, flip, S.flipHand, 0.03);
  if (f >= 470) aL = mixUp(J, Bp.shL, restL, write, S.write, 0.02);
  const pen = S.write > 0.3;
  const P = palmOf(clip);
  const e: Expr = S.write > 0.5 ? "read" : S.flipHand > 0.5 ? "curious" : S.present > 0.3 ? "proud" : "jolly";
  const look: P2 = S.write > 0.5 ? [-0.2, 0.6] : [0.75, -0.1];
  const arms: Arm[] = [{ A: clip, ly: "front" }, { A: safeT(aL, 1), ly: S.flipHand > 0.3 ? "top" : "front" }];
  const s: FigS = { L: SCI_LOOK, pelvis, lean, stand: legs, arms, hdy: 0.018 * nod, tilt: 0.07 * nod + 0.006 * br, garment: "coat", inner: ST_PAL.sciTop, topW: 1.08, seed: 63,
    head: { kind: "crew", a: HEAD_A, skin: SCI_LOOK.skin, seed: 66, e, look, lid: 0, m: "smile", mk: 1, hair: "bun", hairCol: ST_PAL.sciHair, glasses: "round", shift: 0.22, ph: 0 } };
  // the clipboard (drawn over her right hand: the hand grips its lower edge, its fingers redrawn on top) + the pen in her left fist (writing)
  const cb: P2 = [P[0] + 0.07 * UM, P[1] - 0.06 * UM];
  const extra = (p: Pen) => {
    local(p, cb[0], cb[1], 0.18, () => {
      const w = 0.2 * UM, hh = 0.26 * UM;
      p.poly(rrect(-w / 2, -hh / 2, w / 2, hh / 2, 8), "#c8945a", 4.6);
      p.poly(rrect(-w / 2 + 10, -hh / 2 + 18, w / 2 - 10, hh / 2 - 8, 4), "#fffaf0", 3);
      for (let i = 0; i < 4; i++) p.stroke([[-w / 2 + 22, -hh / 2 + 44 + i * 26], [w / 2 - 26 - (i % 2) * 22, -hh / 2 + 44 + i * 26]], 3, rgba("#7a8aa0", 0.7));
      p.poly(rrect(-0.04 * UM, -hh / 2 - 8, 0.04 * UM, -hh / 2 + 16, 5), "#b8b8c4", 3.6);
    });
    sleeveArm(p, clip, SCI_LOOK, "hand", LT);
    if (pen) { const Q = palmOf(aL); local(p, Q[0], Q[1], -0.5, () => { p.stroke([[0, -0.07 * UM], [0, 0.03 * UM]], 0.014 * UM + 7, INK); p.stroke([[0, -0.07 * UM], [0, 0.03 * UM]], 0.014 * UM, "#3a6ad8"); }); sleeveArm(p, aL, SCI_LOOK, "hand", LT); }
  };
  return { s, J, K, extra, xkey: [Math.round(cb[0]), Math.round(cb[1]), pen ? 1 : 0], pts: [[cb[0] - 0.2 * UM, cb[1] - 0.2 * UM], [cb[0] + 0.2 * UM, cb[1] + 0.2 * UM]] };
};

// ======================================================================================================================
// THE TESTERS (shot 3)
// ======================================================================================================================
const tLook = (skin: string, col: string, pants: string, pantsDk: string): Look =>
  ({ skin, cloth: col, clothDk: mul(col, [0.72, 0.72, 0.78]), cuff: mul(col, [0.8, 0.8, 0.85]), pants, pantsDk, shoe: "#f4f0e8", shoeDk: "#b8b4ac", sole: "#d8d4cc" });
const TESTERS: { L: Look; hair: Hair; hairCol: string; garment: FigS["garment"]; seed: number; glasses?: "round" }[] = [
  { L: tLook("#8a5a3a", ST_PAL.testerA, "#3a3a4a", "#22222e"), hair: "curly", hairCol: "#1e1410", garment: "hoodie", seed: 23 },
  { L: tLook("#ffd8b8", ST_PAL.testerB, "#5a4a3a", "#3a2e22"), hair: "tuft", hairCol: "#e8c060", garment: "jumper", seed: 35, glasses: "round" },
  { L: tLook("#f0c09a", ST_PAL.testerC, "#3a5a4a", "#1e3a2e"), hair: "bun", hairCol: "#a83a2a", garment: "plain", seed: 57 },
];
const testerPlan = (i: number, t: number, B: CamB, C: V3): Plan => {
  const f = t * FPS, sc = TESTER_SC, seat = testerSeatAt(i), T = testerAt(i, t), R = TESTERS[i];
  const { J, K } = seatCard(seat, 0, sc, B, C, 0.14);
  const br = cycSin(f, 1, 0.21 * i);
  const bounce = T.cheer > 0.3 ? 0.012 * Math.abs(Math.sin((f - 475) * 0.33 + i)) * T.cheer : 0;
  const pelvis = seatPelvis(seat[1], sc, bounce), lean = 0.006 * br - 0.03 * T.eager * (1 - T.cheer) + 0.03 * T.press, Bp = bodyPts(pelvis, lean);
  const legs = seatLegs3([seat[0], seat[1], seat[2]], 0, sc, 0, { spread: 0.1, fwd: 0.26, kneeOut: 0.16, toeOut: 0.22 });
  const W = (X: V3) => J.w3(X) as T3;
  const Bt = W(testerButtonAt(i, t));
  const hover = armOnto(J, Bp.shR, J.pr([Bt[0] - 0.01 * UM, Bt[1] - 0.12 * UM, Bt[2] - 0.02 * UM]), Bt[2] - 0.02 * UM, [0, -PALM_C], -2.6, handP("flat", -1, false), [-0.8, 0.9, -0.3]);
  const press = armOnto(J, Bp.shR, J.pr(Bt), Bt[2], [0, -PALM_C], -2.6, handP("flat", -1, false), [-0.8, 0.9, -0.3]);
  const rimP = W([seat[0] + 0.1 * sc, testerButtonAt(i, t)[1] - 0.05, seat[2] + 0.3]);
  const rimL = armOnto(J, Bp.shL, J.pr(rimP), rimP[2], [0, -PALM_C], 2.5, handP("rest", 1, false), [0.8, 0.9, -0.3]);
  const restR = arm3(J, Bp.shR, Wm(Bp.shR, 0.08, 0.2, 0.2), [-1, 1, 0.2], handP("rest", -1, false), { ha: 1.6 });
  let aR = mixUp(J, Bp.shR, restR, hover, k1(f, [[392, 0], [400, 1]]), 0.02);
  aR = mixUp(J, Bp.shR, aR, press, T.press, 0.01);
  let aL: ArmX = rimL;
  const wig = Math.sin((f - 475) * 0.45 + i * 1.7);
  if (T.cheer > 0.001) { aR = mixUp(J, Bp.shR, aR, handsUp(J, Bp.shR, -1, wig), T.cheer, 0.03); aL = mixUp(J, Bp.shL, aL, handsUp(J, Bp.shL, 1, -wig), T.cheer, 0.03); }
  let e: Expr = "curious", m: CMouth = "smile", look: P2 = [-0.8, -0.1];
  if (T.eager > 0.5) { e = "intent"; m = "tight"; look = [-0.85, -0.15]; }
  if (T.press > 0.3) { e = "determined"; m = "grin"; look = [-0.3, 0.35]; }
  if (T.cheer > 0.4) { e = "happy"; m = "bliss"; look = [0, 0]; }
  const arms: Arm[] = [{ A: safeT(aL, 1), ly: "front" }, { A: safeT(aR, -1), ly: "front" }];
  const s: FigS = { L: R.L, pelvis, lean, seated: [projLeg(J, legs[0]), projLeg(J, legs[1])], arms, hdy: 0.004 * br - 0.01 * T.press, tilt: 0.012 * br + 0.05 * T.cheer * Math.sin((f - 475) * 0.2 + i), topW: 1.04 + 0.03 * (i % 2), seed: R.seed, garment: R.garment,
    head: { kind: "crew", a: HEAD_A, skin: R.L.skin, seed: R.seed + 3, e, look, lid: 0, m, mk: 1, hair: R.hair, hairCol: R.hairCol, glasses: R.glasses, shift: -0.12, ph: 0 } };
  return { s, J, K };
};

// ======================================================================================================================
// THE PIGEONS (shots 4 + 5)
// ======================================================================================================================
const PIG_SC = 0.42;   // the pigeon card scale (x BEAN_SC)
type PigS = { turn: number; coo: number; face: -1 | 1; step: number };
const PU = (UM / PIG_SC) * 0.32;
/** feet at (300, 975); the body ~0.3 m long */
const drawPigeon = (p: Pen, s: PigS) => {
  const olS = p.ol; p.ol = 5;
  const U = PU, sd = s.face, puff = 1 + 0.1 * s.coo, bob = -0.04 * U * s.coo;
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  // coral feet
  for (const k of [-1, 1]) { const x = 300 + k * 0.12 * U + 0.03 * U * s.step * k; p.stroke([[x, 975 - 0.12 * U], [x, 975]], 9, INK); p.stroke([[x, 975 - 0.12 * U], [x, 975]], 4.5, ST_PAL.pigeonFoot); p.stroke([[x - 0.06 * U, 975], [x + 0.08 * U * sd, 975]], 8, ST_PAL.pigeonFoot); }
  // the tail (behind)
  p.poly([[300 - sd * 0.32 * U, 975 - 0.42 * U], [300 - sd * 0.75 * U, 975 - 0.34 * U], [300 - sd * 0.72 * U, 975 - 0.22 * U], [300 - sd * 0.3 * U, 975 - 0.26 * U]], ST_PAL.pigeonDk, 4.5);
  // the round body + a wing
  const bc: P2 = [300, 975 - 0.42 * U];
  p.ell(bc[0], bc[1], 0.46 * U * puff, 0.32 * U * puff, ST_PAL.pigeon, 5);
  p.ell(bc[0] - sd * 0.08 * U, bc[1] - 0.02 * U, 0.3 * U, 0.18 * U, mul(ST_PAL.pigeon, [0.86, 0.86, 0.9]), 3.5);
  for (const k of [0, 1]) p.stroke([[bc[0] - sd * (0.2 + 0.1 * k) * U, bc[1] - 0.04 * U], [bc[0] - sd * (0.05 + 0.1 * k) * U, bc[1] + 0.06 * U]], 4, rgba(ST_PAL.pigeonDk, 0.8));
  // the neck sheen + the head (turned by `turn`: the beak never toward BEAN)
  const hcp: P2 = [300 + sd * 0.3 * U, 975 - 0.78 * U + bob];
  p.ell(300 + sd * 0.22 * U, 975 - 0.6 * U + bob * 0.5, 0.2 * U * puff, 0.22 * U * puff, ST_PAL.pigeonNeck, 4.2);
  p.ell(hcp[0], hcp[1], 0.17 * U, 0.16 * U, mul(ST_PAL.pigeon, [0.95, 0.95, 1.0]), 4.6);
  const bx = sd * (0.16 + 0.04 * Math.cos(s.turn)) * U;
  p.poly([[hcp[0] + bx, hcp[1] - 0.02 * U], [hcp[0] + bx + sd * 0.1 * U, hcp[1] + 0.02 * U], [hcp[0] + bx, hcp[1] + 0.05 * U]], "#f0b8a0", 3);
  const ex = hcp[0] + sd * 0.06 * U + 0.02 * U * Math.sin(s.turn);
  p.dot(ex, hcp[1] - 0.03 * U, 0.032 * U, INK);
  p.dot(ex - 0.01 * U, hcp[1] - 0.04 * U, 0.01 * U, rgba(WHITE, 0.9));
  p.ell(hcp[0] - sd * 0.05 * U, hcp[1] - 0.08 * U, 0.06 * U, 0.03 * U, rgba(WHITE, 0.35), 0);
  p.ol = olS;
};
const PIG_BB: [number, number, number, number] = [300 - 0.95 * PU, 975 - 1.05 * PU, 300 + 0.95 * PU, 990];
/** a pigeon's head point (units on its card) */
const pigHead = (face: -1 | 1): P2 => [300 + face * 0.3 * PU, 975 - 0.78 * PU];
/** the pigeon ignores BEAN: in the plaza it faces screen-left (BEAN is screen-right of the statue) */
const pigeonFace = (id: number): -1 | 1 => (id === 5 ? -1 : 1);

// ======================================================================================================================
// THE CONTRACT HELPERS + stChars
// ======================================================================================================================
const CACHE = new Map<string, Plan>();
const planOf = (key: string, mk: () => Plan) => { let P = CACHE.get(key); if (!P) { P = mk(); if (CACHE.size > 96) CACHE.clear(); CACHE.set(key, P); } return P; };
const camC = (id: number, t: number) => camOf(id, F(t)).C;
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
const guardP = (id: number, t: number, C?: V3) => { const Cc = C ?? camC(id, t); return planOf(`g${id}|${t.toFixed(4)}|${ck(Cc)}`, () => guardPlan(id, t, Cc)); };
const farP = (t: number, C?: V3) => { const Cc = C ?? camC(2, t), B = camOf(2, F(t)); return planOf(`f|${t.toFixed(4)}|${ck(Cc)}`, () => farPlan(2, t, B, Cc)); };
const sciP = (t: number, C?: V3) => { const Cc = C ?? camC(3, t); return planOf(`s|${t.toFixed(4)}|${ck(Cc)}`, () => sciPlan(3, t, Cc)); };
const testerP = (i: number, t: number, C?: V3) => { const Cc = C ?? camC(3, t), B = camOf(3, F(t)); return planOf(`t${i}|${t.toFixed(4)}|${ck(Cc)}`, () => testerPlan(i, t, B, Cc)); };
const headW = (P: Plan): V3 => { const hc = headC(P.s); return P.J.world([hc[0], hc[1], 0]); };
/** the cameo card (shot 5): the hatch rim (HATCH_Y) sits ON BEAN's drawn crown */
const cameoCard = (t: number, C: V3): { K: Card; J: Proj } => {
  const T = beanTopAt(5, t), O: V3 = [T[0], T[1] - ((975 - HATCH_Y) * CAMEO_SC) / UM, T[2]];
  const K0 = cardOf(O, BEAN_SC * CAMEO_SC, C);
  return { J: projector(K0, C), K: nearer(K0, C, 0.08) };
};

/** the head centre (world) of a supporting character */
export const stCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "guard") {
    if (id === 5) { const { J } = cameoCard(t, camC(5, t)), c = cameoPlan(t, J), hc = headC(c.s); return J.world([hc[0], hc[1], 0]); }
    return headW(guardP(id === 4 ? 4 : 2, t));
  }
  if (who === "far") return headW(farP(t));
  if (who === "scientist") return headW(sciP(t));
  if (who.startsWith("tester")) return headW(testerP(Math.max(0, Math.min(2, Number(who.slice(6)) || 0)), t));
  const C = camC(id, t), K = cardOf(pigeonAt(id, t), BEAN_SC * PIG_SC, C), q = pigHead(pigeonFace(id));
  return projector(K, C).world([q[0], q[1], 0]);
};
/** (fx) the far stranger's SUNGLASSES (world; shot 2: the glint on the screen-right lens) */
export const farGlassesAt = (id: number, t: number): V3 => {
  void id;
  const P = farP(t), hc = headC(P.s), H = P.s.head as CrewH, sx = H.shift * H.a * 0.45, ex = 0.37 * H.a * (1 - 0.2 * Math.abs(H.shift));
  return P.J.world([hc[0] + sx + ex - 0.06 * H.a, hc[1] - 0.1 * H.a, 0.02 * UM]);
};
/** (fx) a pigeon's HEAD (world; shots 4 + 5: the coo puffs' origin) */
export const pigeonHeadAt = (id: number, t: number): V3 => stCharHead(id, t, "pigeon");
/** (fx / the cam pass) the guard's "NEVER MISS / A STARE" board centre (world; shot 5); null when not up */
export const guardSignAt = (id: number, t: number): V3 | null => {
  if (id !== 5) return null;
  const { J } = cameoCard(t, camC(5, t)), c = cameoPlan(t, J);
  if (!c.grip || c.sign < 0.001) return null;
  const b = boardC(c.grip, c.sign);
  return J.world([b[0], b[1], 0.02 * UM]);
};
/** (fx) the guard's CAP top (world; shot 4: the sweat flicks) */
export const guardCapAt = (id: number, t: number): V3 => { const P = guardP(id === 4 ? 4 : 2, t), hc = headC(P.s); return P.J.world([hc[0], hc[1] - 1.2 * HEAD_R_U, 0]); };
/** (fx) the hatch rim centre (world; shot 5: the hatch puffs) */
export const hatchAt = (id: number, t: number): V3 => { void id; const { J } = cameoCard(t, camC(5, t)); return J.world([300, HATCH_Y, 0]); };

const pushFig = (out: Stage, B: CamB, key: string, P: Plan, cap = 1024) => {
  const pts = [...figPts(P.s), ...(P.pts ?? [])], ex = P.extra;
  windowed(out.places, B, `${key}|${figKey(P.s)}|${fkey(P.xkey ?? 0)}`, P.K, bbOf(pts, 0.08 * UM), (p) => { drawFig(p, P.s); if (ex) ex(p); }, { shadow: true, cap });
};

export const stChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  const f = t * FPS;
  if (id === 2 || id === 4) {
    pushFig(out, B, `stGuard${id}`, guardP(id, t, C));
    if (id === 2) pushFig(out, B, "stFar", farP(t, C), 768);
    else {
      const Pg = pigeonStateAt(id, t), s: PigS = { turn: Pg.turn, coo: Pg.coo, face: pigeonFace(id), step: Math.sin(f * 0.6) * 0.5 };
      windowed(out.places, B, `stPig4|${fkey(s)}`, cardOf(pigeonAt(id, t), BEAN_SC * PIG_SC, C), PIG_BB, (p) => drawPigeon(p, s), { shadow: false, cap: 512 });
    }
    return;
  }
  if (id === 3) {
    pushFig(out, B, "stSci", sciP(t, C));
    for (let i = 0; i < 3; i++) pushFig(out, B, `stTester${i}`, testerP(i, t, C), 768);
    return;
  }
  if (id === 5) {
    const Pg = pigeonStateAt(id, t), s: PigS = { turn: Pg.turn, coo: Pg.coo, face: pigeonFace(id), step: 0 };
    windowed(out.places, B, `stPig5|${fkey(s)}`, cardOf(pigeonAt(id, t), BEAN_SC * PIG_SC, C), PIG_BB, (p) => drawPigeon(p, s), { shadow: false, cap: 512 });
    const G = guardPopAt(id, t);
    if (G.hatch > 0.005 || G.rise > 0.005) {
      const { K, J } = cameoCard(t, C), c = cameoPlan(t, J);
      windowed(out.places, B, `stCameo|${figKey(c.s)}|${c.rise.toFixed(3)}|${c.hatch.toFixed(3)}|${c.sign.toFixed(3)}`, K, bbOf(c.pts, 0.06 * UM), (p) => drawCameo(p, c), { shadow: false, cap: 1024 });
    }
  }
};
void TORSO_RX;
