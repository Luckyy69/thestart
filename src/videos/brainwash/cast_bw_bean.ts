// OWNER: agent c (cast). BEAN IN BED for "Brainwash" (shots 1, 4, 5): ONE card in the vertical plane z = BEAN_CARD_Z (yaw 0, drawn in BED
// SPACE: card units = world metres x UM, x = 300 + wx * UM, y = 975 - wy * UM; every drawn point IS its world point on that plane). From the
// "Hotel" bed card: the name BEAN (rlHead: messy brown hair, red nose) + the CUTE CARTOON EYES, FULL periwinkle star PYJAMAS (long sleeves,
// cream cuffs at both wrists), THE QUILT (honey patchwork) + a big white PILLOW, all drawn IN his card. NEW here: THE HEAD DOOR (a round
// little hatch in the top of his head: a cream rim + a round lid hinged open, the inside a soft deep lilac; never a wound, never anatomical;
// doorAt.open) and THE MUG (in BOTH hands at CHEST height: followAt.mug).
//   shot 1 ASLEEP: both eyes closed U-lids, a content smile, the quilt to his CHEST, both fists ON TOP of it; the door OPEN (Brainy peeks out
//     of it: cast_bw_brainy rides doorPtOf).
//   shot 4 SKIP SLEEP: THE JOLT (awakeAt.sit spring 515-524): lying -> BOLT UPRIGHT, hair on end, eyes WIDE (awakeAt.wide); the quilt drops to
//     his WAIST, both hands ON TOP of it / raised at chest height (never under it); the door POPS open 538-542.
//   shot 5 THE MEME "THE FOGGY STARE": sitting up behind the bed table, the MUG in both hands at chest height, eyes down at the mug -> the slow
//     TURN to the LENS (fogAt.turn: eyes first, the head follows a little), the dead-still deadpan (fogAt.stare: eyes level + round, a flat
//     tiny mouth), the ONE slow blink (fogAt.blink); refreshed after the rinse; the mug set down 698-704; FOLLOW (followAt): the RIGHT fist
//     rises at chest height with the board + pole as ONE piece (board screen-left of his head), a proud grin + nod; the POOF; THE LOOP: he lies
//     back down 768-790 (awakeAt.sit), eyes drift shut = frame 0.
// HAND LAW: only FISTS on this card (resting ON TOP of the quilt / in front of his chest / round the mug / the FOLLOW grip): no fingers to
// misread; every blend re-solves the 3D arm (mixBed) and goes through safeTurn; transitions are lifted (chest height or above).
// THE HEAD DOOR: a round hatch on his crown at DOOR_A0 off the crown line (so lying it faces up-left, sitting up-right; it never slides
// round his head), a cream rim with a gold inner line, a soft deep-lilac inside, the round lid hinged at the BACK (it flips up + back,
// showing its underside: doorAt.open, 2-4 frames). Brainy stands in it on its own card, clipped at this rim (cast_bw_brainy).
// THE MUG (shot 5) is drawn on its own card (mugCard: a homothety of this card at the bed-table depth) and his two FISTS on a nearer card
// (fistsCard) so they always wrap OVER the mug's sides; the mug is set down on the bed table at MUG_REST 698-704 and goes with the table's poof.
import { Pen, INK, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, BW_PAL, BEAN_CARD_Z, BEAN_HEAD_BED, QUILT_EDGE_X, QUILT_Y, BED_X1, BEDROOM, FPS, FOLLOW_H, FOLLOW_W, FOLLOW_C, k1, cycSin,
  blinkAt, awakeAt, fogAt, followAt, beanMoodAt, doorAt,
} from "./story";
import { Card } from "./fx_cam";
import { UM, handP, mixHand, PALM_C, HandP, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y, hairOnEnd } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, ArmX, rotH, lerpAng, sm } from "./cast_tn_kit";
import { dmArm, Dress, safeTurn } from "./cast_dm_arm";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";

const DM_PAL = BW_PAL;
// ---------------- bed space ----------------
export const BED_SC = 0.98;
/** BEAN's bed card (the ROOM origin on the plane z = BEAN_CARD_Z) */
export const BED_K: Card = { O: [BEDROOM[0], BEDROOM[1], BEDROOM[2] + BEAN_CARD_Z], S: BED_SC, yaw: 0, roll: 0 };
/** world metres (x, y) on the card plane -> card units */
export const U = (wx: number, wy: number): P2 => [300 + (wx - BEDROOM[0]) * UM, 975 - (wy - BEDROOM[1]) * UM];
const M = (m: number) => m * UM;

/** the body frame: hip pivot (world) + the spine angle phi (0 = upright, + = the head toward the headboard / -x) */
const HIP_LIE: P2 = [-0.138, 0.597], PHI_LIE = 1.345, HIP_SIT: P2 = [-0.565, 0.575], PHI_SIT = 0.05;
/** the head's canvas tilt lying (rad; - = the crown toward the headboard) */
export const TILT_LIE = -0.85;
const HEAD_UP = 0.73;
const bodyU = (hip: P2, phi: number, bx: number, by: number): P2 => U(hip[0] + bx * Math.cos(phi) - by * Math.sin(phi), hip[1] + bx * Math.sin(phi) + by * Math.cos(phi));

export type BedArm = ArmX & { S3: V3u };
type E1 = Omit<EyeO, "sd" | "skin">;
export type Eyes2 = { R: E1; L: E1 };
/** the mouth: a CURVE (head-local points: the split / sleep / flat / droop / meme lines), the "o", or the proud grin */
export type Mouth = { kind: "curve"; pts: P2[]; w: number } | { kind: "o"; k: number } | { kind: "grin"; k: number };
export type BeanBed = {
  id: number; f: number; lt: number; sit: number; tilt: number; hc: P2; hk: number; hip: P2; phi: number;
  head: NbHeadS; eyes: Eyes2; brows: [number, number]; mouth: Mouth; blush: number; glossR: number; glossL: number; hairUp: number;
  armR: BedArm; armL: BedArm; dress: Dress;
  quilt: { x0: number; top: number; lift: number; lx: number };
  sign: { grip: P2; s: number } | null;
  door: number; mug: number;
  /** the meme: under-eye shade (foggy), the head's dip toward the mug (0 = to the lens) */
  bags: number;
};

export const PJ_DRESS: Dress = { skin: SKIN_B, cloth: DM_PAL.pj, clothDk: DM_PAL.pjDk, cuff: DM_PAL.pjCuff, sleeve: 1, fat: 18 };

// ---------------- arms (3D IK at exact lengths, projected; the alarm FINAL bed arms) ----------------
const arm3z = (J: Proj, S: V3u, Wt: V3u, pole: V3u, H: HandP, ha: number): BedArm => {
  const [E, W] = solveArm(S, Wt, pole);
  const pS = J.pr(S), pE = J.pr(E), pW = J.pr(W);
  return { S: [pS[0], pS[1], S[2]], E: [pE[0], pE[1], E[2]], W: [pW[0], pW[1], W[2]], H, ha, hk: J.k(W[2]), W3: Wt, pole, J, S3: S };
};
/** the wrist target that puts hand-local point q exactly ON card point P at depth z (hand angle ha) */
const ontoW = (J: Proj, P: P2, z: number, q: P2, ha: number): V3u => { const hk = J.k(z), r = rotH(q, ha); return J.un([P[0] - hk * r[0], P[1] - hk * r[1]], z); };
/** blend two arms: shoulder + WRIST TARGET + pole + hand per joint + the hand angle on the shortest path, then RE-SOLVED (never a flip);
 *  `lift` raises the wrist mid-way (metres: the transit stays at chest height or above) */
const mixBed = (J: Proj, a: BedArm, b: BedArm, u: number, lift = 0): BedArm => {
  if (u <= 0) return a;
  if (u >= 1) return b;
  const W = mix3u(a.W3!, b.W3!, u), up = lift * Math.sin(Math.PI * u) * UM;
  return arm3z(J, mix3u(a.S3, b.S3, u), [W[0], W[1] - up, W[2]], mix3u(a.pole!, b.pole!, u), mixHand(a.H, b.H, u), lerpAng(a.ha ?? 0, b.ha ?? 0, u));
};
/** LYING: both fists hold the quilt's top edge ON TOP of it at his chest (world, the palm centres; z toward the lens) */
const REST: Record<"R" | "L", V3> = { R: [-0.6, 0.705, 0.05], L: [-0.47, 0.712, 0.02] };
const SH_LIE: Record<"R" | "L", V3> = { R: [-0.5, 0.42, 0.02], L: [-0.42, 0.43, 0.0] };
const restArm = (J: Proj, sd: "R" | "L", br: number): BedArm => {
  const P = REST[sd], Sh = SH_LIE[sd], ha = sd === "R" ? -0.9 : -0.7;
  return arm3z(J, J.un(U(Sh[0], Sh[1]), M(Sh[2])), ontoW(J, U(P[0], P[1] + br), M(P[2]), [0, -PALM_C], ha), [1, 0.7, 0.25], handP("grip", sd === "R" ? -1 : 1, false), ha);
};
/** SITTING: both fists CLUTCH the quilt's edge pulled up in front of his chest (body frame: bx across, by up the spine, metres) */
const CLUTCH: Record<"R" | "L", [number, number, number]> = { R: [-0.1, 0.36, 0.12], L: [0.085, 0.35, 0.12] };
const clutchArm = (J: Proj, sd: "R" | "L", hip: P2, phi: number, dy = 0): BedArm => {
  const s = sd === "R" ? -1 : 1, c = CLUTCH[sd], S = J.un(bodyU(hip, phi, s * 0.15, 0.46), M(0.02));
  const ha = s * 0.35, P = bodyU(hip, phi, c[0], c[1] + dy);
  // (fix) the elbow bends TOWARD THE LENS (not down + out): short bent arms, never long V sleeves
  return arm3z(J, S, ontoW(J, P, M(c[2]), [0, -PALM_C], ha), [s * 0.45, 0.25, 1], handP("grip", s as -1 | 1, false), ha);
};

// ---------------- the mouth curves (head-local, B_A units; u -1 (screen-left = the AWAKE side) .. 1 (screen-right = the SLEEPING side)) ----
const MY = 0.45 * B_A, MN = 13;
const dMeh = (u: number) => 6 + 3 * u * u;
const dSmile = (u: number) => 3 + 9 * (1 - u * u);
const curve = (w: number, d: (u: number) => number): Mouth => {
  const pts: P2[] = [];
  for (let i = 0; i < MN; i++) { const u = (i / (MN - 1)) * 2 - 1; pts.push([u * w, MY + d(u)]); }
  return { kind: "curve", pts, w };
};

// ---------------- the state ----------------
/** the FOLLOW grip (world) + the board's offset from the grip (metres): the pole straight up beside his head, the board at FOLLOW_C */
const GRIP_W: P2 = [-0.92, 0.95], BOARD_D: P2 = [FOLLOW_C[0] - -0.95, FOLLOW_C[1] - 0.985];
export const beanBedState = (id: number, t: number, J: Proj, lt: number): BeanBed => {
  const f = Math.round(t * FPS * 1000) / 1000;
  const Bl = blinkAt(t), Md = beanMoodAt(t), Aw = awakeAt(t), Fg = fogAt(t), Fo = followAt(t), Dr = doorAt(t);
  let br = 0.004 * cycSin(f, 1);
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  const sit = id === 1 ? 0 : Aw.sit;
  let mouth: Mouth = curve(18, dSmile), blush = 0.4, glossR = 0, glossL = 0, hairUp = 0, bags = 0;
  const eyes: Eyes2 = { R: { lid: 1, bot: 0.05, look: [0, 0], wide: 0 }, L: { lid: 1, bot: 0.05, look: [0, 0], wide: 0 } };
  const asleep = Md.asleep > 0.5;
  if (!asleep) {
    // AWAKE: shot 4 wide (the jolt), shot 5 down at the mug -> the turn to the LENS, the deadpan stare, the one slow blink, the grin
    const wd = id === 4 ? lerp(0.35, 1.05, Md.wide) : lerp(0.55, 0.8, Fg.turn);
    // shot 5: eyes down at the mug (a sleepy heavy lid) -> the slow turn to the LENS (eyes first, the head follows) -> the deadpan stare
    const tu = sm(Fg.turn), te = sm(cl01(Fg.turn * 1.6)), fogK = id === 5 ? cl01(Fg.fog) * (1 - Md.refreshed) * (1 - Fo.grin) : 0;
    const look: P2 = id === 5 ? [0.35 * (1 - te), 0.62 * (1 - te)] : [0, 0];
    const lid0 = id === 5 ? lerp(0.42, 0.26, tu) * fogK : 0, bot0 = id === 5 ? 0.05 + 0.12 * fogK : 0.05;
    eyes.R = { lid: Math.max(lid0, Bl.any), bot: bot0, look, wide: wd, heavy: 0.8 * fogK }; eyes.L = { lid: Math.max(lid0, Bl.any), bot: bot0, look, wide: wd, heavy: 0.8 * fogK };
    bags = 0.9 * fogK;
    glossR = glossL = 0.8;
    if (id === 4) { hairUp = Md.wide; h.brow = [-14 * Md.wide, -12 * Md.wide]; mouth = { kind: "o", k: 0.6 * Md.wide }; blush = 0.25; }
    else {
      // the foggy meh -> the dead-flat tiny deadpan line
      mouth = curve(lerp(15, 9, Fg.stare), (u) => lerp(dMeh(u), 5, Fg.stare));
      blush = 0.15; glossR = glossL = lerp(0.35, 0.8, Md.refreshed);
      if (Md.refreshed > 0.01) mouth = curve(18, (u) => lerp(6, dSmile(u), Md.refreshed));
      const g = Fo.grin;
      if (g > 0.001) {
        mouth = g > 0.12 ? { kind: "grin", k: g } : curve(20, dSmile);
        for (const e of [eyes.R, eyes.L]) { e.wide = lerp(e.wide!, 0.5, g); e.bot = 0.12 * g; }
        h.brow = [lerp(h.brow[0], -10, g), lerp(h.brow[1], -14, g)]; blush = lerp(0.25, 0.65, g);
      }
    }
  }
  // ---- the body frame (lying -> sitting; the jolt's spring overshoots a hair forward) ----
  const hip = mixP(HIP_LIE, HIP_SIT, Math.min(1, sit)), phi = lerp(PHI_LIE, PHI_SIT, sit);
  const hcLie = U(BEAN_HEAD_BED[0], BEAN_HEAD_BED[1] + br * 0.6), hcBody = bodyU(hip, phi, 0, HEAD_UP);
  const hc: P2 = sit > 0.001 ? mixP(hcLie, hcBody, cl01(sit)) : hcLie;
  // shot 5: the head dips toward the mug (screen-right, down) until the turn brings it to the lens
  const dip = id === 5 ? 0.1 * (1 - sm(cl01((Fg.turn - 0.25) / 0.75))) * cl01(sit) : 0;
  const tilt = lerp(TILT_LIE, 0, cl01(sit)) + (id === 5 ? 0.03 * Fo.nod + dip : 0);
  // ---- the arms (fists only) ----
  let armR = restArm(J, "R", br), armL = restArm(J, "L", br);
  let sign: BeanBed["sign"] = null;
  if (sit > 0.001) {
    const cR = clutchArm(J, "R", hip, phi), cL = clutchArm(J, "L", hip, phi);
    armR = safeTurn(mixBed(J, armR, cR, sm(Math.min(1, sit)), 0.04), 1) as BedArm;
    armL = safeTurn(mixBed(J, armL, cL, sm(Math.min(1, sit)), 0.04), -1) as BedArm;
    // FOLLOW: his RIGHT fist leaves the mug / chest at chest height and rises to GRIP_W beside him, back after the poof
    if (id === 5) {
      const up = k1(f, [[700, 0], [706, 1], [762, 1], [768, 0]]);
      if (up > 0.001) {
        const S = J.un(bodyU(hip, phi, -0.15, 0.46), M(0.02)), ha = 0.05;
        const G = arm3z(J, S, ontoW(J, U(GRIP_W[0], GRIP_W[1] + 0.006 * Fo.nod), M(0.06), [0, -PALM_C], ha), [-0.4, 0.2, 1], handP("grip", -1, false), ha);
        armR = safeTurn(mixBed(J, armR, G, sm(up), 0.03), 1) as BedArm;
      }
      // the board + pole: rising, ONE piece scaling about the grip; THE POOF: board AND pole vanish together ON 760, the frame the poof
      // cloud (fx) bursts over them at full size
      const sgS = Fo.sign > 0.001 ? Math.min(Fo.sign, 1.08) : 0;
      if (sgS > 0.02 && f >= 706 && f < 760) sign = { grip: palmOfB(armR), s: sgS };
    }
  }
  // ---- the quilt: lying to his chest (breathing); sitting, at his WAIST (no lift: his hands stay ON TOP / in front of his chest) ----
  const quilt = { x0: lerp(QUILT_EDGE_X, -0.86, sm(Math.min(1, sit))), top: QUILT_Y + br, lift: 0, lx: (hc[0] - 300) / UM };
  const door = id === 1 ? 1 : Dr.open, mug = id === 5 ? Fo.table : 0;
  return { id, f, lt, sit, tilt, hc, hk: 1, hip, phi, head: h, eyes, brows: [h.brow[0], h.brow[1]], mouth, blush, glossR, glossL, hairUp, armR, armL, dress: PJ_DRESS, quilt, sign, door, mug, bags };
};
/** THE HEAD DOOR (head-local, B_A units): its centre DOOR_D from the head centre at DOOR_A0 (rad, + = toward screen-right) off the crown
 *  line, the rim's half-axes DOOR_RX (along the scalp) x DOOR_RY (seen from the front: the near half covers the forehead top) */
export const DOOR_A0 = 0.3, DOOR_D = 0.75, DOOR_RX = 0.66, DOOR_RY = 0.21;
/** the door in card units: centre c, the world-ish angle of its normal (ang: 0 = straight up, + = toward screen-right), the rim's major
 *  half-axis vector ax, its OUTSIDE ("up") minor half-axis vector up, the rim band width lip */
export type DoorG = { c: P2; ang: number; ax: P2; up: P2; lip: number; tilt: number };
export const doorPtOf = (s: BeanBed): DoorG => {
  const ang = s.tilt + DOOR_A0, k = B_A * HEAD_K * s.hk, un: P2 = [Math.sin(ang), -Math.cos(ang)], av: P2 = [Math.cos(ang), Math.sin(ang)];
  return { c: [s.hc[0] + un[0] * DOOR_D * k, s.hc[1] + un[1] * DOOR_D * k], ang, ax: [av[0] * DOOR_RX * k, av[1] * DOOR_RX * k], up: [un[0] * DOOR_RY * k, un[1] * DOOR_RY * k], lip: 0.13 * DOOR_RX * k, tilt: ang };
};
/** the palm centre of an arm (card units) */
export const palmOfB = (A: ArmX): P2 => { const an = A.ha ?? 0, k = A.hk ?? 1, r = rotH([0, -PALM_C], an); return [A.W[0] + k * r[0], A.W[1] + k * r[1]]; };
/** the FOLLOW board centre (card units) for a grip + scale */
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
/** the board centre of a sign state (rising: scales about the grip) */
export const signC = (sg: { grip: P2; s: number }): P2 => signCenter(sg.grip, sg.s);

// ---------------- drawing ----------------
const DUV = DM_PAL.quilt, DUV_DK = DM_PAL.quiltDk;
/** the duvet's top edge y (card units) at card x (the clutch fold lifts it round his fists) */
const quiltTopAt = (q: BeanBed["quilt"], x: number): number => {
  const base = U(0, q.top)[1];
  if (q.lift < 0.001) return base;
  const cx = U(q.lx, 0)[0], d = (x - cx) / M(x < cx ? 0.2 : 0.5), k = Math.exp(-d * d * 2.2);
  return base - M(q.lift) * k;
};
/** THE WHITE HOTEL DUVET: a puffy white panel (rounded top corners, a straight hem), a folded TURN-DOWN band along its top with a teal piping
 *  line, soft quilting puffs, a soft lilac shade toward the hem */
const duvet = (p: Pen, q: BeanBed["quilt"], x0: number, x1: number, yBot: number, rl: number, rr: number) => {
  const top: P2[] = [];
  for (let i = 0; i <= 40; i++) { const x = x0 + rl + ((x1 - rr - x0 - rl) * i) / 40; top.push([x, quiltTopAt(q, x)]); }
  const yl = top[0][1], yr = top[top.length - 1][1];
  const pts: P2[] = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * (Math.PI / 2); pts.push([x0 + rl + Math.cos(a) * rl, yl + rl + Math.sin(a) * rl]); }
  pts.push(...top.slice(1, -1));
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); pts.push([x1 - rr + Math.cos(a) * rr, yr + rr + Math.sin(a) * rr]); }
  pts.push([x1, yBot], [x0, yBot]);
  p.poly(pts, DUV, 0);
  const g = p.g, band = M(0.075);
  p.clip(pts, () => {
    const yTop = Math.min(...top.map((v) => v[1]));
    // soft quilting: gentle wavy seams across the body of the duvet (below the turn-down band)
    for (let j = 1; j <= 4; j++) {
      const ln: P2[] = top.map(([x, y]) => [x, y + band + j * M(0.07) + 5 * Math.sin((x - 300) / M(0.16))] as P2);
      p.stroke(ln, 3, rgba(DUV_DK, 0.55));
    }
    for (let i = Math.floor((x0 - 300) / M(0.2)); i <= Math.ceil((x1 - 300) / M(0.2)); i++) {
      const X = 300 + i * M(0.2);
      p.stroke(thru([X, yTop + band + 6], [X + 6, (yTop + yBot) / 2], [X - 2, yBot + 10], 8), 2.6, rgba(DUV_DK, 0.4));
    }
    // the turn-down band: a soft shade under its fold + the teal piping line
    p.stroke(top.map(([x, y]) => [x, y + band + 4] as P2), 9, rgba(DUV_DK, 0.75));
    p.stroke(top.map(([x, y]) => [x, y + band - 8] as P2), 7, DM_PAL.quiltB);
    p.stroke(top.map(([x, y]) => [x, y + 12] as P2), 14, rgba(WHITE, 0.7));
    const gr = g.createLinearGradient(0, yTop, 0, yBot); gr.addColorStop(0, "rgba(60,40,90,0)"); gr.addColorStop(1, "rgba(60,40,90,0.22)");
    g.fillStyle = gr; g.fillRect(x0 - 10, yTop - 10, x1 - x0 + 20, yBot - yTop + 20);
  });
  p.poly(pts, null, 5);
};
/** the big white hotel pillow under his head (card units) */
const pillow = (p: Pen, lt: number) => {
  const c = U(-0.97, 0.585), rx = M(0.35), ry = M(0.115);
  const pts = blobPts(c[0], c[1], { a: rx, b: ry, nTop: 2.6, nBot: 3.2, egg: 0, asym: 0, rot: 0, noise: 0.012, seed: 7 }, 60);
  p.shadedFill(pts, DM_PAL.pillow, DM_PAL.pillowDk, lt, rx, 0.35);
  p.clip(pts, () => {
    p.stroke(thru([c[0] - rx * 0.8, c[1] + ry * 0.2], [c[0], c[1] + ry * 0.45], [c[0] + rx * 0.8, c[1] + ry * 0.2], 10), 3, rgba(DM_PAL.pillowDk, 0.8));
    p.ell(c[0] - rx * 0.4, c[1] - ry * 0.45, rx * 0.35, ry * 0.18, rgba(WHITE, 0.7), 0);
  });
  p.inkRing(pts, 5, 6, 0.4);
  for (const sd of [-1, 1]) p.stroke(thru([c[0] + sd * rx * 0.97, c[1] - ry * 0.5], [c[0] + sd * rx * 1.06, c[1]], [c[0] + sd * rx * 0.97, c[1] + ry * 0.55], 6), 4, INK);
};
/** little cream stars scattered on the pyjama cloth (clipped by the caller) */
const pjStars = (p: Pen, x0: number, y0: number, x1: number, y1: number) => {
  const st = M(0.085);
  for (let i = Math.floor(x0 / st) - 1; i <= Math.ceil(x1 / st) + 1; i++) for (let j = Math.floor(y0 / st) - 1; j <= Math.ceil(y1 / st) + 1; j++) {
    const x = i * st + (j % 2 ? st * 0.5 : 0), y = j * st;
    local(p, x, y, 0.3 * ((i + j) % 3), () => { const s: P2[] = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 4.5 : 10.5; s.push([Math.cos(a) * r, Math.sin(a) * r]); } p.poly(s, DM_PAL.pjStar, 0); });
  }
};
/** the periwinkle STAR PYJAMA TORSO (body frame): cream-piped collar, cream buttons */
const pjTorso = (p: Pen, s: BeanBed) => {
  const c = bodyU(s.hip, s.phi, 0, 0.25), RX = M(0.19), RY = M(0.255);
  local(p, c[0], c[1], -s.phi, () => {
    const pts = blobPts(0, 0, { a: RX, b: RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 33 }, 60);
    p.shadedFill(pts, DM_PAL.pj, DM_PAL.pjDk, s.lt, RX, 0.4);
    p.clip(pts, () => {
      pjStars(p, -RX, -RY, RX, RY);
      p.stroke([[-6, -RY], [-6, RY]], 5, DM_PAL.pjCuff);
      for (let i = 0; i < 4; i++) p.ell(8, -RY * 0.55 + i * RY * 0.36, 7.5, 7.5, DM_PAL.pjCuff, 2.6);
    });
    p.inkRing(pts, 5, 6, 0.4);
    for (const sd of [-1, 1]) { p.poly([[sd * 6, -RY * 0.98], [sd * 56, -RY * 1.04], [sd * 40, -RY * 0.68]], DM_PAL.pj, 4); p.stroke([[sd * 56, -RY * 1.04], [sd * 40, -RY * 0.68]], 4, DM_PAL.pjCuff); }
  });
  const nk = bodyU(s.hip, s.phi, 0, 0.52);
  local(p, nk[0], nk[1], -s.phi, () => p.poly(rrect(-M(0.055), -M(0.05), M(0.055), M(0.06), 12), SKIN_B, 4.5));
};
/** the pyjama collar + shoulder peeking above the quilt under his chin (lying) */
const pjCollar = (p: Pen, k: number) => {
  if (k < 0.01) return;
  alpha(p, k, () => {
    const c = U(-0.6, 0.66);
    const pts = blobPts(c[0], c[1], { a: M(0.1), b: M(0.075), nTop: 2.2, nBot: 2.4, egg: 0, asym: 0, rot: 0.3, noise: 0.01, seed: 12 }, 40);
    p.poly(pts, DM_PAL.pj, 0); p.clip(pts, () => pjStars(p, c[0] - M(0.12), c[1] - M(0.1), c[0] + M(0.12), c[1] + M(0.1))); p.poly(pts, null, 5);
    p.stroke(thru([c[0] - M(0.08), c[1] - M(0.045)], [c[0] - M(0.04), c[1] - M(0.066)], [c[0] + M(0.01), c[1] - M(0.07)], 6), 4.4, DM_PAL.pjCuff);
  });
};


// ---- the mouths (head-local, B_A units; NEVER a tongue: open mouths are dark plum with a white top-teeth band) ----
const MOUTH_C = "#5a1424";
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (m.kind) {
    case "curve": p.stroke(m.pts, 6.5); break;
    case "o": { const k = cl01(m.k); p.ell(0, MY + 8, 5 + 8 * k, 6 + 10 * k, MOUTH_C, 5); break; }
    case "grin": {
      const k = cl01(m.k), w = 24 + 8 * k, lo = 6 + 16 * k;
      if (k < 0.12) { p.stroke(thru([-w, MY + 2], [0, MY + 13], [w, MY + 2], 10), 6.5); break; }
      const m2: P2[] = [...thru([-w, MY - 2], [0, MY + 5], [w, MY - 2], 12), ...thru([w, MY - 2], [0, MY + lo + 8], [-w, MY - 2], 12).slice(1)];
      p.poly(m2, MOUTH_C, 0); p.clip(m2, () => p.poly(rrect(-w - 4, MY - 8, w + 4, MY + 6 + 2 * k, 3), WHITE, 0)); p.poly(m2, null, 5);
      for (const sd of [-1, 1]) p.arc(sd * (w + 3), MY - 4, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
    }
  }
};

/** draw BEAN in bed (card units) */
export const drawBeanBed = (p: Pen, s: BeanBed) => {
  const olS = p.ol; p.ol = 5;
  pillow(p, s.lt);
  // the pyjama torso (sitting): it fades as he lies down / sits up so it never shows as a loose blob beside the head mid-move
  // (fix B10) fully opaque as soon as he sits (the duvet hides the lower part; no ghost body)
  if (s.sit > 0.06) pjTorso(p, s);
  pjCollar(p, 1 - cl01(s.sit * 3));
  // the sleeves go BEFORE the duvet (they tuck behind its edge); the fists are drawn OVER it
  dmArm(p, s.armL, s.dress, "arm"); dmArm(p, s.armR, s.dress, "arm");
  const yBot = U(0, 0.4)[1], x0 = U(s.quilt.x0, 0)[0], x1 = U(BED_X1 - 0.02, 0)[0];
  duvet(p, s.quilt, x0, x1, yBot, M(0.07), M(0.05));
  // a sleeve that rises ABOVE the duvet edge (the FOLLOW arm) is drawn again over it
  if (s.sign || (s.armR.W[1] < quiltTopAt(s.quilt, s.armR.W[0]) - M(0.12))) dmArm(p, s.armR, s.dress, "arm");
  // THE JOLT's hair ON END (behind the head)
  if (s.hairUp > 0.02) local(p, s.hc[0], s.hc[1], s.tilt, () => hairOnEnd(p, B_A, Math.min(1.1, s.hairUp), s.head.ph), HEAD_K * s.hk);
  rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hk);
  local(p, s.hc[0], s.hc[1], s.tilt, () => {
    // rosy cheeks
    for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
    // the foggy morning: soft lilac shade arcs under both eyes (never dark rings)
    if (s.bags > 0.02) for (const sd of [-1, 1]) p.stroke(thru([sd * EYE_X - 20, EYE_Y + 33], [sd * EYE_X, EYE_Y + 41], [sd * EYE_X + 20, EYE_Y + 33], 8), 5, rgba("#9a7ab8", 0.55 * s.bags));
    const eye = (sd: -1 | 1, e: E1, gl: number) => {
      const w = cl01((e.wide ?? 0) - 0.35) / 0.7;
      local(p, sd * EYE_X, EYE_Y, 0, () => {
        if (e.lid >= 0.92) {
          // ASLEEP: a clean closed happy U-lid (one smooth ink arc + two little lashes at the outer end)
          const rx = 26, ry = 30;
          p.ell(0, 0, rx * 1.18, ry * 1.18, SKIN_B, 0);
          p.stroke(thru([-0.82 * rx, 0.34 * ry], [0, 0.78 * ry], [0.82 * rx, 0.34 * ry], 12), 6.5);
          for (let k = 0; k < 2; k++) { const x0 = sd * (0.8 - 0.16 * k) * rx, y0 = (0.33 + 0.1 * k) * ry; p.stroke([[x0, y0], [x0 + sd * 9, y0 + 7 - 5 * k]], 4); }
        } else cuteEye(p, 0, 0, { ...e, wide: Math.min(1, e.wide ?? 0), sd, skin: SKIN_B, iris: "#3a2214" });
        // the GLOSS: two extra round highlights on an OPEN eye (round + glossy, never a pinprick)
        const k = gl * cl01(1 - e.lid * 1.6);
        if (k > 0.02) alpha(p, k, () => { p.dot(-10, -11, 6.5, rgba(WHITE, 0.95)); p.dot(9, 9, 3, rgba(WHITE, 0.9)); });
      }, (1 + 0.22 * w) * (sd < 0 && s.eyes.L.lid >= 0.92 && e.lid < 0.5 ? 1.12 : 1)); // (fix A3) the ONE open eye a touch bigger still
    };
    eye(-1, s.eyes.R, s.glossR);
    eye(1, s.eyes.L, s.glossL);
    // THE BROWS (drawn here, over the fringe: the face's feeling reads through them): [inner, outer] dy (- = up)
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const e = sd < 0 ? s.eyes.R : s.eyes.L, w = 1 + 0.22 * cl01(((e.wide ?? 0) - 0.35) / 0.7), by = EYE_Y - 30 * w - 12 + (e.lid >= 0.92 ? 5 : 0);
      const b = s.brows, a: P2 = [sd * (EYE_X - 21), by + b[0]], c: P2 = [sd * (EYE_X + 21), by + b[1]], m: P2 = [sd * EYE_X, (a[1] + c[1]) / 2 - 4];
      p.g.lineCap = "round"; p.stroke(thru(a, m, c, 10), 8.5);
    }
    drawMouth(p, s.mouth);
  }, HEAD_K * s.hk);
  drawDoor(p, s);
  if (s.sign) drawSignAt(p, s.sign.grip, s.sign.s);
  // the fists (shot 5: on the nearer fists card, over the mug)
  if (!fistsOwnCard(s)) { dmArm(p, s.armL, s.dress, "hand"); dmArm(p, s.armR, s.dress, "hand"); }
  p.ol = olS;
};
/** shot 5 draws the fists on their own nearer card (over the mug card) */
export const fistsOwnCard = (s: BeanBed) => s.id === 5;
/** BEAN's two fists alone (the fists card: a homothety of this card nearer the lens) */
export const drawFists = (p: Pen, s: BeanBed) => { const olS = p.ol; p.ol = 5; dmArm(p, s.armL, s.dress, "hand"); dmArm(p, s.armR, s.dress, "hand"); p.ol = olS; };
/** THE HEAD DOOR: the soft deep-lilac hole, the cream rim (gold inner line), the round lid hinged at the back (closed: its cream top over the
 *  hole; flipping up + back it shows its lilac-cream underside) */
const drawDoor = (p: Pen, s: BeanBed) => {
  const d = doorPtOf(s), k = B_A * HEAD_K * s.hk, rx = DOOR_RX * k, ry = DOOR_RY * k, lip = d.lip;
  const th = Math.max(0, s.door) * 2.7, f = ry / rx; // (QA B3) the lid flips farther back: a smaller disc behind Brainy
  local(p, d.c[0], d.c[1], d.ang, () => {
    const g = p.g;
    // the hole: deep lilac, lighter on its far inner wall, two tiny bubbles
    if (s.door > 0.02) {
      const hole: P2[] = []; for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2; hole.push([Math.cos(a) * rx, Math.sin(a) * ry]); }
      p.poly(hole, DM_PAL.doorIn, 0);
      p.clip(hole, () => {
        const gr = g.createRadialGradient(0, ry * 0.5, 0, 0, ry * 0.5, rx); gr.addColorStop(0, "#2a1e44"); gr.addColorStop(1, "rgba(42,30,68,0)");
        g.fillStyle = gr; g.fillRect(-rx, -ry, 2 * rx, 2 * ry);
        p.ell(0, -ry * 0.55, rx * 0.95, ry * 0.75, rgba("#8a78b8", 0.55), 0);
        p.dot(-rx * 0.45, ry * 0.1, ry * 0.16, rgba(DM_PAL.bubble, 0.8)); p.dot(rx * 0.3, -ry * 0.15, ry * 0.11, rgba(DM_PAL.bubble, 0.7));
      });
    }
    // the rim: a cream band + ink both sides + a gold inner line
    const ring: P2[] = []; for (let i = 0; i <= 48; i++) { const a = (i / 48) * Math.PI * 2; ring.push([Math.cos(a) * rx, Math.sin(a) * ry]); }
    g.lineJoin = "round";
    p.stroke(ring, lip + 10, INK); p.stroke(ring, lip, DM_PAL.doorRim);
    p.stroke(ring.slice(4, 25).map(([x, y]) => [x, y - lip * 0.22] as P2), lip * 0.3, rgba("#fff4dc", 0.75));
    // the lid: a flat disc of radius rx hinged at the back point (0, -ry); a point at depth D (0..2rx toward the front) of the disc lifted by th
    const lid: P2[] = [];
    for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, X = Math.cos(a) * rx * 1.04, D = rx * 1.04 * (1 + Math.sin(a)); lid.push([X, -ry + D * (f * Math.cos(th) - Math.sin(th))]); }
    const under = th > 0.25;
    {
      // the hinge (a small gold tab at the back)
      p.poly(rrect(-rx * 0.18, -ry - lip * 0.5, rx * 0.18, -ry + lip * 0.5, lip * 0.3), DM_PAL.doorRim, 3.5);
      p.poly(lid, under ? DM_PAL.doorDk : DM_PAL.door, 0);
      p.clip(lid, () => {
        const cy = -ry + rx * 1.04 * (f * Math.cos(th) - Math.sin(th));
        if (under) { p.ell(0, cy, rx * 0.8, Math.abs(cy + ry) * 0.8 + 2, rgba("#c8b0d8", 0.6), 0); }
        else { p.ell(-rx * 0.3, cy - ry * 0.3, rx * 0.4, ry * 0.25, rgba(WHITE, 0.7), 0); p.stroke(lid.map(([x, y]) => [x * 0.8, cy + (y - cy) * 0.8] as P2).concat([[lid[0][0] * 0.8, cy + (lid[0][1] - cy) * 0.8]]), lip * 0.25, DM_PAL.doorRim); }
      });
      p.poly(lid, null, 5);
    }
  });
};
/** THE FOLLOW SIGN: the pink pill board ("FOLLOW") on a short cream pole straight up out of his fist: ONE piece scaling about the grip */
const drawSignAt = (p: Pen, grip: P2, s: number) => {
  const c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H);
  if (s <= 0.01) return;
  // board + pole ONE piece scaling about the grip (THE POOF removes both on the same frame: beanBedState)
  local(p, grip[0], grip[1], 0, () => {
    // (cam pass) the pole stays STRAIGHT UP from the fist (beside his head, never slanting across it), meeting the board's left third
    const top: P2 = [0, c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.042) + 9, INK); p.stroke([b0, top], M(0.042), "#c8925a"); // (QA C3) a wider wood pole that reads on the pale wall p.g.lineCap = "round";
    p.stroke([[b0[0] - M(0.006), b0[1]], [top[0] - M(0.006), top[1]]], 3, rgba(WHITE, 0.8));
    p.poly(rrect(c[0] - grip[0] - w / 2 + 6, c[1] - grip[1] - h / 2 + 8, c[0] - grip[0] + w / 2 + 6, c[1] - grip[1] + h / 2 + 8, h / 2, 10), rgba(INK, 0.22), 0);
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, DM_PAL.follow, DM_PAL.followText);
  }, s);
};
/** the card-unit bbox points of BEAN in bed */
export const bedPts = (s: BeanBed): P2[] => {
  const a = HEAD_K * B_A * 1.75 * s.hk, pts: P2[] = [U(-1.34, 0.45), U(BED_X1, 0.38), U(BED_X1, s.quilt.top + s.quilt.lift + 0.04), [s.hc[0] - a, s.hc[1] - a], [s.hc[0] + a, s.hc[1] + a], [s.hc[0] - a, s.hc[1] + a], [s.hc[0] + a, s.hc[1] - a]];
  if (s.hairUp > 0.02) pts.push([s.hc[0] - a * 1.3, s.hc[1] - a * 1.45], [s.hc[0] + a * 1.3, s.hc[1] - a * 1.45]);
  for (const A of [s.armR, s.armL]) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0] - M(0.16), A.W[1] - M(0.16)], [A.W[0] + M(0.16), A.W[1] + M(0.16)]);
  if (s.sign) { const c = signC(s.sign); pts.push([c[0] - M(FOLLOW_W / 2 + 0.08), c[1] - M(FOLLOW_H / 2 + 0.08)], [c[0] + M(FOLLOW_W / 2 + 0.08), c[1] + M(FOLLOW_H / 2 + 0.08)]); }
  return pts;
};

// ---------------- THE MUG (shot 5; its own card: cast.ts mugCard) ----------------
/** the mug's size (card units) */
export const MUG_W = M(0.105), MUG_H = M(0.12);
/** THE MUG: a round teal mug (two cream bands, no text), cocoa + one marshmallow on top (no steam), a chunky round handle on the
 *  screen-right side; c = its centre (card units), k = scale */
export const drawMug = (p: Pen, c: P2, k: number) => {
  if (k <= 0.01) return;
  local(p, c[0], c[1], 0, () => {
    const olS = p.ol; p.ol = 5;
    const w = MUG_W / 2, h = MUG_H / 2, ry = w * 0.3;
    // the handle (a fat round loop, behind the body's edge)
    p.g.lineCap = "round";
    const hd = thru([w * 0.8, -h * 0.45], [w * 1.62, -h * 0.05], [w * 0.8, h * 0.45], 12);
    p.stroke(hd, w * 0.34 + 10, INK); p.stroke(hd, w * 0.34, DM_PAL.mug);
    const body: P2[] = [[-w, -h], ...thru([-w, h - ry], [0, h + ry], [w, h - ry], 14).map(([x, y]) => [x, y] as P2), [w, -h]];
    body.splice(1, 0, [-w, h - ry]);
    p.shadedFill(body, DM_PAL.mug, DM_PAL.mugDk, -2.3, w, 0.4);
    p.clip(body, () => {
      for (const y of [-h * 0.35, h * 0.25]) p.stroke(thru([-w, y], [0, y + ry * 0.8], [w, y], 10), M(0.012), DM_PAL.pjCuff);
      p.ell(-w * 0.55, 0, w * 0.14, h * 0.6, rgba(WHITE, 0.35), 0);
    });
    p.poly(body, null, 5);
    // the top: the rim + the cocoa + a marshmallow
    p.ell(0, -h, w, ry, DM_PAL.mugDk, 4.5);
    p.ell(0, -h + ry * 0.12, w * 0.84, ry * 0.7, DM_PAL.cocoa, 0);
    p.ell(w * 0.2, -h - ry * 0.05, w * 0.22, ry * 0.42, "#fff8ec", 3);
    p.ell(-w * 0.35, -h + ry * 0.1, w * 0.18, ry * 0.15, rgba(WHITE, 0.3), 0);
    p.ol = olS;
  }, k);
};
/** the mug's centre in BEAN-card units while held (between his palms, a touch up) */
export const mugHeldC = (s: BeanBed): P2 => { const a = palmOfB(s.armR), b = palmOfB(s.armL); return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - M(0.01)]; };
