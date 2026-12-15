// OWNER: agent c (cast). BEAN IN BED for "Dreams" (shots 1 + 3), built on the alarm FINAL cast_al_bean (ONE card in the vertical plane z =
// BEAN_CARD_Z, yaw 0, drawn in BED SPACE: card units = world metres x UM, x = 300 + wx * UM, y = 975 - wy * UM; every drawn point IS its world
// point on that plane). The figure is the name BEAN (rlHead: the same face, messy brown hair, red nose) + the CUTE CARTOON EYES of cast_dm_eye
// (simple lids + 3 lashes; asleep = closed U-lids), in FULL PERIWINKLE STAR PYJAMAS (long sleeves, cream cuffs at both wrists, a cream-piped
// collar, cream buttons), under THE QUILT (a patchwork panel drawn IN his card, cream piping along its top edge) on a big puffy PILLOW.
//   LYING (sit 0): the head on the pillow at BEAN_HEAD_BED (rolled toward the headboard so the face reads 3/4 to the lens), the quilt a FLAT
//     panel from under his chin (QUILT_EDGE_X) to the foot; it only BREATHES as one panel (loop-safe). BOTH FISTS hold the quilt's top edge ON
//     TOP of it at his CHEST (the sleeves go behind the quilt edge; the hands are drawn OVER it): tucked in.
//   SITTING (sit 1): the body frame swings up about the hips (under the quilt) to BEAN_SIT_HEAD; the pyjama torso rises out of the quilt and
//     BOTH FISTS CLUTCH the quilt's top edge, pulled up in front of his CHEST (the quilt drapes from his fists down over his lap: a soft clutch
//     fold, never shaped by anything under it). The FOLLOW fist (his RIGHT = screen-left) rises from the clutch to CHEST height beside him,
//     the pole straight up, the board above-left of his head (never across the face).
// THE BED LAW + THE HAND LAW (cast.ts header): hands ON TOP of the quilt at chest height, never under it, never near the lap; sleeves to
// the wrist; only fists (GRIP) on this card: no fingers to misread, every move travels at chest height.
import { Pen, INK, mul, blobPts } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp, mixP, alpha } from "./cast_kit";
import {
  V3, DM_PAL, BEAN_CARD_Z, BEAN_HEAD_BED, QUILT_EDGE_X, QUILT_Y, BED_X1, BEDROOM, FPS, BUBBLE_IN, FOLLOW_H, FOLLOW_W, pair, hookAt, wakeAt,
  endAt, sleepAt, blinkAt, k1, wob,
} from "./story";
import { Card } from "./fx_cam";
import { UM, handP, mixHand, PALM_C, HandP, solveArm, V3u, mix3u } from "./cast_rl_limb";
import { rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, EYE_X, EYE_Y } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { Proj, ArmX, rotH, lerpAng, sm } from "./cast_tn_kit";
import { dmArm, Dress, safeTurn } from "./cast_dm_arm";
import { cuteEye, EyeO } from "./cast_dm_eye";
import { drawPlate } from "./glyph";

// ---------------- bed space ----------------
export const BED_SC = 0.98;
/** BEAN's bed card (the BEDROOM origin on the plane z = BEAN_CARD_Z) */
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
export type Eyes2 = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
export type Mouth = { kind: "sleep" | "o" | "smirk" | "flat" | "crooked" | "grin" | "smile"; k: number };
export type BeanBed = {
  f: number; lt: number; sit: number; tilt: number; hc: P2; hk: number; hip: P2; phi: number;
  head: NbHeadS; eyes: Eyes2; mouth: Mouth; blush: number;
  armR: BedArm; armL: BedArm; dress: Dress;
  quilt: { x0: number; top: number; lift: number; lx: number };
  meme: { k: number; wide: number; crease: number; hair: number; tuft: number; ph: number; sparkle: number };
  whip: number; sign: { grip: P2; s: number; pf: number } | null;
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
  return arm3z(J, S, ontoW(J, P, M(c[2]), [0, -PALM_C], ha), [s * 0.9, 1, 0.35], handP("grip", s as -1 | 1, false), ha);
};

// ---------------- the state ----------------
/** the FOLLOW grip (world) + the board's offset from the grip (metres): the pole straight up beside his head, the board above-left of it */
const GRIP_W: P2 = [-0.95, 0.985], BOARD_D: P2 = [0.06, 0.89]; // (QA fix B1) the big board rides ABOVE his head (the pole beside it)
export const beanBedState = (id: number, t: number, J: Proj, lt: number): BeanBed => {
  const f = Math.round(t * FPS * 1000) / 1000, ph = Math.floor(f / 2) % 2;
  const S = sleepAt(id, t), Bl = blinkAt(t), br = 0.004 * S.breath;
  const h = headDefaultsNB(lt, 0);
  h.mouth = "flat"; h.mouthS = 0.0001; h.look = [0, 0]; h.brow = [0, 0];
  const eyeO = (): Omit<EyeO, "sd" | "skin"> => ({ lid: 0, bot: 0.08, look: [0, 0], wide: 0 });
  const eyes: Eyes2 = { R: eyeO(), L: eyeO() };
  const both = (fn: (e: Omit<EyeO, "sd" | "skin">) => void) => { fn(eyes.R); fn(eyes.L); };
  let mouth: Mouth = { kind: "sleep", k: 0 }, sit = 0, jolt = 0, blush = 0.25, tiltX = 0, dx = 0, dy = 0, hk = 1, whip = 0;
  const meme = { k: 0, wide: 0, crease: 0, hair: 0, tuft: 0, ph, sparkle: 0 };
  let sign: BeanBed["sign"] = null, followK = 0, signK = 0;
  // ---- asleep: closed U-lids, a soft sleep smile (it widens on "night" + on each count bubble), slow breathing ----
  const asleep = S.asleep;
  if (id === 1) {
    const H = hookAt(id, t);
    sit = H.sit;
    let cnt = 0;
    for (const b of BUBBLE_IN) cnt = Math.max(cnt, wob(f, b + 1, 1, 6) * sm((f - b + 2) / 3));
    const bliss = Math.max(H.bliss, 0.55 * cnt);
    mouth = { kind: "sleep", k: bliss };
    both((e) => { e.lid = asleep; });
    h.brow = [-10 * bliss, -6 * bliss]; blush = 0.25 + 0.45 * bliss;
    // ---- 52: the eyes POP open, the bubble pops: "huh?" -> the eyes dart up to where it was -> sit up ----
    if (asleep < 0.999) {
      const aw = 1 - asleep, wake = H.wake, huh = k1(f, [[52, 0], [55, 1], [64, 1], [68, 0]]);
      both((e) => { e.wide = Math.max(e.wide ?? 0, 0.9 * wake); e.look = [0.45 * huh, -0.55 * huh]; });
      h.brow = [lerp(h.brow[0], -16 * huh, aw), lerp(h.brow[1], -14 * huh, aw)];
      dy += 0.025 * wake;
      if (huh > 0.3 && H.smug < 0.3) mouth = { kind: "o", k: 0.6 + 0.4 * wake };
      // ---- SMUG "nope, I never dream": chin up, brows high, a cocky smirk, a little squint of certainty ----
      if (H.smug > 0.001) {
        const u = H.smug;
        both((e) => { e.bot = lerp(0.08, 0.38, u); e.look = mixP(e.look ?? [0, 0], [0.05, -0.05], u * H.look); });
        h.brow = [lerp(h.brow[0], -16, u), lerp(h.brow[1], -20, u)]; h.browAsym = 10 * u;
        tiltX += 0.07 * u; dy += 0.012 * u; mouth = { kind: "smirk", k: u };
      }
      // ---- THE NOPE SHAKE ON "don't" 81: eyes squeezed shut in smug certainty, the head whips side to side, the hair flops after ----
      if (Math.abs(H.shake) > 0.001 || (f > 79 && f < 93)) {
        const sq = k1(f, [[78, 0], [80, 1], [91, 1], [94, 0]]);
        both((e) => { e.lid = Math.max(e.lid, 0.97 * sq); });
        dx += 0.04 * H.shake; tiltX += 0.1 * H.shake; whip = H.shake;
        mouth = { kind: "smirk", k: 1 };
      }
      // ---- "Seriously." DEADPAN: level eyes into the lens, a flat mouth, the head leans IN to the lens (bigger), one slow blink 116 ----
      if (H.deadpan > 0.001) {
        const u = H.deadpan;
        both((e) => { e.bot = lerp(e.bot ?? 0, 0.16, u); e.look = mixP(e.look ?? [0, 0], [0, 0], u); });
        h.brow = [lerp(h.brow[0], 4, u), lerp(h.brow[1], 2, u)]; h.browAsym = lerp(h.browAsym, 0, u);
        tiltX = lerp(tiltX, 0, u); dy = lerp(dy, -0.01, u); hk = 1 + 0.07 * u; blush = lerp(blush, 0.2, u);
        if (u > 0.5) mouth = { kind: "flat", k: 1 };
      }
      // ---- the flop back (118-130): a sleepy sigh, the eyes shut (sleepAt), the smile back ----
      const fl = k1(f, [[118, 0], [124, 1]]);
      if (fl > 0.001 && asleep < 0.5) mouth = { kind: "smile", k: 0.5 };
      // the idle blinks while awake
      both((e) => { e.lid = Math.max(e.lid, Bl.any * aw); });
    }
    // the snuggle into the pillow (a transient nuzzle: 0 at its plateau, so the next night == frame 0)
    const sn = Math.sin(Math.PI * H.snug);
    tiltX -= 0.06 * sn; dx -= 0.01 * sn; if (sn > 0.05) { mouth = { kind: "sleep", k: Math.max(mouth.k, 0.7 * sn) }; blush = Math.max(blush, 0.25 + 0.4 * sn); }
  } else if (id === 3) {
    const W = wakeAt(t), E = endAt(id, t);
    sit = W.sit; jolt = W.jolt;
    // asleep at dawn, dreaming the pancake: the sleep smile; the ALARM 530-539: the sleepy brows knit, the smile wobbles
    const ann = k1(f, [[530, 0], [534, 1], [539, 1], [541, 0]]);
    mouth = { kind: "sleep", k: 0.6 * (1 - ann) };
    both((e) => { e.lid = asleep; });
    h.brow = [10 * ann, -4 * ann]; tiltX += 0.03 * ann * pair(f);
    if (asleep < 0.999 && f < 646 + 12) {
      const aw = 1 - asleep;
      // ---- THE MEME "THE PILLOW-CREASE STARE" (541-589) ----
      meme.k = cl01(sit * 1.5); meme.crease = W.crease; meme.hair = W.hair; meme.tuft = W.hair; meme.wide = W.eyeWide; h.wiltH = cl01(W.hair);
      // his LEFT eye (screen-right) WIDE + round + glossy; his RIGHT eye a normal open eye under a LOW puzzled brow
      eyes.L.wide = 0; eyes.L.lid = 0; eyes.L.bot = 0; eyes.L.look = [0, 0];
      eyes.R.lid = 0.12 * W.brow; eyes.R.bot = 0.22 * W.brow; eyes.R.look = [0.08, 0.04];
      h.brow = [-24 * W.brow - 6 * W.eyeWide, -30 * W.brow]; h.browAsym = -36 * W.brow;
      tiltX += 0.2 * W.tilt + 0.05 * (1 - W.stare) * (jolt > 1 ? jolt - 1 : 0);
      mouth = { kind: "crooked", k: W.stare };
      // the jolt itself (540-543): both eyes pop, a tiny "o"
      const jo = k1(f, [[539, 0], [541, 1], [543, 1], [546, 0]]);
      if (jo > 0.01) { both((e) => { e.wide = Math.max(e.wide ?? 0, 0.8 * jo); e.lid = Math.min(e.lid, 1 - jo); }); mouth = { kind: "o", k: jo }; }
      // ---- THE REALISE (566-596): "wait... I was riding a PANCAKE?": the low brow lifts, the wide eye sparkles, a delighted smile ----
      const re = W.realise;
      if (re > 0.001) {
        eyes.R.lid = lerp(eyes.R.lid, 0, re); eyes.R.bot = lerp(eyes.R.bot ?? 0, 0.3, re); eyes.L.bot = 0.18 * re;
        h.brow = [lerp(h.brow[0], -18, re), lerp(h.brow[1], -16, re)]; h.browAsym = lerp(h.browAsym, 0, re);
        blush = 0.25 + 0.55 * re; meme.sparkle = re;
        if (re > 0.35) mouth = { kind: "grin", k: sm((re - 0.35) / 0.5) };
        dy += 0.012 * re;
      }
      // ---- FOLLOW (590-640): a proud grin + a nod; the RIGHT fist up at chest height with the sign ----
      if (E.grin2 > 0.001) {
        const u = E.grin2;
        mouth = { kind: "grin", k: Math.max(mouth.kind === "grin" ? mouth.k : 0, u) };
        both((e) => { e.bot = lerp(e.bot ?? 0, 0.35, u); e.look = mixP(e.look ?? [0, 0], [0, 0], u); });
        h.brow = [lerp(h.brow[0], -12, u), lerp(h.brow[1], -10, u)]; h.browAsym = lerp(h.browAsym, 0, u);
        dy += 0.018 * E.nod; tiltX += 0.03 * E.nod;
      }
      followK = E.sign > 0.001 || (f >= 586 && f < 652) ? 1 : 0;
      signK = E.sign;
      // the meme eyes relax back to a normal pair after the stare
      const back = k1(f, [[590, 0], [598, 1]]);
      if (back > 0.001) { eyes.L.wide = lerp(eyes.L.wide ?? 0, 0, back); }
      // the flop back (646-658): eyes shut, the sleep smile
      const fl = E.flop;
      if (fl > 0.001) { mouth = fl > 0.4 ? { kind: "sleep", k: 0.5 * (1 - E.sleep) } : mouth; }
      both((e) => { e.lid = Math.max(e.lid, Bl.any * aw * (f > 594 ? 1 : 0)); });
      void aw;
    }
    if (f >= 650) { both((e) => { e.lid = Math.max(e.lid, E.sleep > 0.001 ? 1 : 0); e.wide = 0; }); } // (QA fix C6) the eyes shut cleanly on the flop
    const sn = Math.sin(Math.PI * E.snug);
    tiltX -= 0.06 * sn; dx -= 0.01 * sn; if (sn > 0.05) { mouth = { kind: "sleep", k: Math.max(mouth.kind === "sleep" ? mouth.k : 0, 0.7 * sn) }; blush = Math.max(blush, 0.25 + 0.4 * sn); }
  }
  // ---- the body frame (lying -> sitting; the jolt's spring overshoots a hair forward) ----
  const hip = mixP(HIP_LIE, HIP_SIT, sit), phi = lerp(PHI_LIE, PHI_SIT, id === 3 && f < 600 ? Math.min(1.06, Math.max(sit, jolt * (sit > 0.5 ? 1 : sit))) : sit);
  const hcLie = U(BEAN_HEAD_BED[0], BEAN_HEAD_BED[1] + br * 0.6), hcBody = bodyU(hip, phi, 0, HEAD_UP);
  const hc0 = sit > 0.001 ? mixP(hcLie, hcBody, cl01(sit)) : hcLie;
  const hc: P2 = [hc0[0] + M(dx), hc0[1] - M(dy)];
  const tilt = lerp(TILT_LIE, 0, sit) + tiltX;
  // ---- the arms ----
  let armR = restArm(J, "R", br), armL = restArm(J, "L", br);
  if (sit > 0.001) {
    const cR = clutchArm(J, "R", hip, phi), cL = clutchArm(J, "L", hip, phi);
    armR = safeTurn(mixBed(J, armR, cR, sm(sit), 0.04), 1) as BedArm;
    armL = safeTurn(mixBed(J, armL, cL, sm(sit), 0.04), -1) as BedArm;
    // FOLLOW: his RIGHT fist leaves the clutch at chest height and rises to GRIP_W beside him (590-596), back to the clutch after the poof
    if (followK > 0) {
      const E = endAt(id, t), up = k1(f, [[586, 0], [592, 1], [646, 1], [652, 0]]);
      if (up > 0.001) {
        const S = J.un(bodyU(hip, phi, -0.15, 0.46), M(0.02)), ha = 0.05;
        const G = arm3z(J, S, ontoW(J, U(GRIP_W[0], GRIP_W[1] + 0.006 * E.nod), M(0.06), [0, -PALM_C], ha), [-0.7, 1, 0.3], handP("grip", -1, false), ha);
        armR = safeTurn(mixBed(J, armR, G, sm(up), 0.03), 1) as BedArm;
      }
      const sgS = signK > 0.001 ? Math.min(signK, 1.08) : 0;
      if (sgS > 0.02) sign = { grip: palmOfB(armR), s: sgS, pf: E.poof };
    }
  }
  // ---- the quilt: flat lying; sitting, its edge pulled up to his chest fists (the clutch fold), sliding out behind his back ----
  const clutchY = sit > 0.001 ? 975 - (palmOfB(armL)[1] + palmOfB(armR)[1]) / 2 : 0;
  const lift = sit > 0.001 ? Math.max(0, (clutchY / UM - 0.02) - QUILT_Y) * sm(sit) : 0;
  const quilt = { x0: lerp(QUILT_EDGE_X, -0.86, sm(sit)), top: QUILT_Y + br, lift, lx: (hc[0] - 300) / UM + 0.0 };
  return { f, lt, sit, tilt, hc, hk, hip, phi, head: h, eyes, mouth, blush, armR, armL, dress: PJ_DRESS, quilt, meme, whip, sign };
};
/** the palm centre of an arm (card units) */
export const palmOfB = (A: ArmX): P2 => { const an = A.ha ?? 0, k = A.hk ?? 1, r = rotH([0, -PALM_C], an); return [A.W[0] + k * r[0], A.W[1] + k * r[1]]; };
/** the FOLLOW board centre (card units) for a grip + scale */
export const signCenter = (grip: P2, s: number): P2 => [grip[0] + M(BOARD_D[0]) * s, grip[1] - M(BOARD_D[1]) * s];
/** the board centre of a sign state (rising: scales about the grip; the POOF: shrinks uniformly about its own centre, in the puffs) */
export const signC = (sg: { grip: P2; s: number; pf: number }): P2 => signCenter(sg.grip, sg.pf > 0 ? 1 : sg.s);

// ---------------- drawing ----------------
const PATCH = [DM_PAL.quilt, DM_PAL.quiltB, DM_PAL.quiltC, "#fff0d8"];
/** the quilt's top edge y (card units) at card x (the clutch fold lifts it round his fists) */
const quiltTopAt = (q: BeanBed["quilt"], x: number): number => {
  const base = U(0, q.top)[1];
  if (q.lift < 0.001) return base;
  const cx = U(q.lx, 0)[0], d = (x - cx) / M(x < cx ? 0.2 : 0.5), k = Math.exp(-d * d * 2.2);
  return base - M(q.lift) * k;
};
/** THE QUILT: a patchwork panel (rounded top corners, a straight hem), cream piping along its top edge; the patches stay put */
const patchwork = (p: Pen, q: BeanBed["quilt"], x0: number, x1: number, yBot: number, rl: number, rr: number, sit: number, clutch: P2[]) => {
  const top: P2[] = [];
  for (let i = 0; i <= 40; i++) { const x = x0 + rl + ((x1 - rr - x0 - rl) * i) / 40; top.push([x, quiltTopAt(q, x)]); }
  const yl = top[0][1], yr = top[top.length - 1][1];
  const pts: P2[] = [];
  for (let i = 0; i <= 8; i++) { const a = Math.PI + (i / 8) * (Math.PI / 2); pts.push([x0 + rl + Math.cos(a) * rl, yl + rl + Math.sin(a) * rl]); }
  pts.push(...top.slice(1, -1));
  for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + (i / 8) * (Math.PI / 2); pts.push([x1 - rr + Math.cos(a) * rr, yr + rr + Math.sin(a) * rr]); }
  pts.push([x1, yBot], [x0, yBot]);
  p.poly(pts, PATCH[0], 0);
  const P = M(0.17), g = p.g;
  p.clip(pts, () => {
    const i0 = Math.floor((x0 - 300) / P) - 1, i1 = Math.ceil((x1 - 300) / P) + 1, yTop = Math.min(...top.map((v) => v[1])), j0 = Math.floor((yTop - 975) / P) - 1, j1 = Math.ceil((yBot - 975) / P) + 1;
    for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) {
      const c = PATCH[(((i * 3 + j * 5) % 4) + 4) % 4], X = 300 + i * P, Y = 975 + j * P;
      p.poly(rrect(X, Y, X + P, Y + P, 3), c, 0);
      if (c === PATCH[3]) for (let k = 0; k < 3; k++) p.dot(X + P * (0.25 + 0.25 * k), Y + P * (0.3 + 0.2 * (k % 2)), 5, rgba(DM_PAL.quiltB, 0.75));
      else if (c === PATCH[2]) { // a little cream star on the teal patches
        local(p, X + P * 0.5, Y + P * 0.5, 0.2, () => { const s: P2[] = []; for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, r = k % 2 ? 7 : 16; s.push([Math.cos(a) * r, Math.sin(a) * r]); } p.poly(s, rgba(DM_PAL.pjStar, 0.85), 0); });
      } else p.stroke(thru([X + P * 0.2, Y + P * 0.5], [X + P * 0.5, Y + P * 0.38], [X + P * 0.8, Y + P * 0.5], 8), 3, rgba(WHITE, 0.35));
    }
    g.save(); g.setLineDash([9, 7]); g.lineCap = "butt";
    for (let i = i0; i <= i1; i++) p.stroke([[300 + i * P, yTop - 20], [300 + i * P, yBot + 20]], 2.4, rgba("#7a4a3a", 0.4));
    for (let j = j0; j <= j1; j++) p.stroke([[x0 - 20, 975 + j * P], [x1 + 20, 975 + j * P]], 2.4, rgba("#7a4a3a", 0.4));
    g.restore();
    // the puffy top: a soft highlight roll along the edge + a shade toward the hem
    p.stroke(top.map(([x, y]) => [x, y + 18] as P2), 22, rgba(WHITE, 0.2));
    const gr = g.createLinearGradient(0, yTop, 0, yBot); gr.addColorStop(0, "rgba(40,20,60,0)"); gr.addColorStop(1, "rgba(40,20,60,0.26)");
    g.fillStyle = gr; g.fillRect(x0 - 10, yTop - 10, x1 - x0 + 20, yBot - yTop + 20);
  });
  // the cream PIPING along the top edge (it reads as the quilt's hem line at phone size)
  p.stroke(pts.slice(0, pts.length - 2), 11, DM_PAL.quiltEdge);
  p.poly(pts, null, 5);
};
/** the big puffy pillow under his head (card units) */
const pillow = (p: Pen, lt: number) => {
  const c = U(-0.97, 0.585), rx = M(0.34), ry = M(0.11);
  const pts = blobPts(c[0], c[1], { a: rx, b: ry, nTop: 2.6, nBot: 3.2, egg: 0, asym: 0, rot: 0, noise: 0.015, seed: 7 }, 60);
  p.shadedFill(pts, DM_PAL.pillow, DM_PAL.pillowDk, lt, rx, 0.35);
  p.clip(pts, () => {
    p.stroke(thru([c[0] - rx * 0.8, c[1] + ry * 0.2], [c[0], c[1] + ry * 0.45], [c[0] + rx * 0.8, c[1] + ry * 0.2], 10), 3, rgba(DM_PAL.pillowDk, 0.8));
    p.ell(c[0] - rx * 0.4, c[1] - ry * 0.45, rx * 0.35, ry * 0.18, rgba(WHITE, 0.6), 0);
    for (let i = 0; i < 9; i++) p.dot(c[0] - rx * 0.75 + i * rx * 0.19, c[1] + ry * 0.62, 3.2, rgba(DM_PAL.bubbleRim, 0.55));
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
const MOUTH_C = "#5a1424", MY = 0.45 * B_A;
const drawMouth = (p: Pen, m: Mouth) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  const k = cl01(m.k);
  switch (m.kind) {
    case "sleep": { const w = 16 + 10 * k, d = 6 + 7 * k; p.stroke(thru([-w, MY + 2], [0, MY + 2 + d], [w, MY + 2], 10), 6.5); break; }
    case "smile": p.stroke(thru([-20, MY], [0, MY + 12], [20, MY], 10), 6.5); break;
    case "o": p.ell(0, MY + 8, 9 + 3 * k, 11 + 4 * k, MOUTH_C, 5); break;
    case "flat": p.stroke([[-17, MY + 6], [17, MY + 6]], 7); break;
    case "smirk": p.stroke(thru([-20, MY + 6], [4, MY + 9], [26, MY - 4 - 3 * k], 8), 7); p.arc(29, MY - 2 - 3 * k, 5, 6, 270, 450, 3.5); break;
    case "crooked": {
      // THE MEME: a tiny crooked mouth, pushed to one side, a wobbly little squiggle
      const w = 1 - 0.3 * k;
      p.stroke([[-6 * w + 10, MY + 9], [2 + 10, MY + 5], [9 + 10, MY + 8], [16 * w + 10, MY + 3]], 6.5); break;
    }
    case "grin": {
      const w = 26 + 8 * k, lo = 6 + 18 * k;
      const m2: P2[] = [...thru([-w, MY - 2], [0, MY + 4], [w, MY - 2], 12), ...thru([w, MY - 2], [0, MY + lo + 6], [-w, MY - 2], 12).slice(1)];
      if (k < 0.1) { p.stroke(thru([-w, MY], [0, MY + 14], [w, MY], 10), 6.5); break; }
      p.poly(m2, MOUTH_C, 0); p.clip(m2, () => p.poly(rrect(-w - 4, MY - 8, w + 4, MY + 6 + 2 * k, 3), WHITE, 0)); p.poly(m2, null, 5);
      for (const sd of [-1, 1]) p.arc(sd * (w + 3), MY - 3, 4, 5, sd < 0 ? 90 : 270, sd < 0 ? 270 : 450, 3); break;
    }
  }
};
/** THE MEME overlays (head-local): the PILLOW CREASE across the screen-left cheek, the hair slept FLAT on the screen-left side, ONE TUFT straight up */
const memeHair = (p: Pen, s: BeanBed) => {
  const a = B_A, m = s.meme;
  if (m.crease > 0.01) alpha(p, Math.min(1, m.crease * 1.4), () => {
    // ONE red pillow-case crease pressed across the screen-left cheek (a soft pink imprint band + a wavy red seam line)
    const ln = thru([-0.88 * a, 0.12 * a], [-0.64 * a, 0.3 * a], [-0.34 * a, 0.25 * a], 16).map(([x, y], i) => [x, y + 4 * Math.sin(i * 0.9)] as P2);
    p.stroke(ln, 18, rgba(DM_PAL.crease, 0.2));
    p.stroke(ln, 4, rgba(DM_PAL.crease, 0.6));
    // a second, shorter parallel pillow line just below (reads as a pillow imprint, never a scratch)
    p.stroke(ln.slice(3, 13).map(([x, y]) => [x + 2, y + 11] as P2), 3, rgba(DM_PAL.crease, 0.45));
  });
  const hk = cl01(m.hair);
  if (hk > 0.01) alpha(p, Math.min(1, hk * 1.5), () => {
    // the flat side: a sleek pressed hair slab hugging the screen-left top of the head (the spikes there pressed down)
    const sl: P2[] = [...thru([-1.02 * a, -0.05 * a], [-0.92 * a, -0.78 * a], [-0.1 * a, -1.06 * a], 16), ...thru([0.05 * a, -0.98 * a], [-0.6 * a, -0.62 * a], [-0.86 * a, 0.02 * a], 14)];
    p.poly(sl, DM_PAL.hair, 5);
    p.stroke(thru([-0.88 * a, -0.2 * a], [-0.72 * a, -0.72 * a], [-0.25 * a, -0.95 * a], 10), 4, rgba(WHITE, 0.25));
  });
  // ONE TUFT sticking straight up out of his crown (a wavy lock with a curled tip; springs up, quivers on frame pairs)
  const tk = Math.max(0, m.tuft);
  if (tk > 0.01) {
    const q = (m.ph ? 1 : -1) * 0.035 * Math.min(1, tk), L = 0.9 * a * tk, w = 0.1 * a;
    local(p, 0.0 * a, -0.96 * a, 0.06 + q, () => {
      const sp: P2[] = [[0, 0.1 * a], [-0.05 * a, -L * 0.3], [0.05 * a, -L * 0.6], [-0.02 * a, -L * 0.88], [0.1 * a, -L]];
      const C = thru(sp[0], sp[1], sp[2], 8).concat(thru(sp[2], sp[3], sp[4], 8).slice(1));
      const lp: P2[] = C.map(([x, y], i) => { const u = i / (C.length - 1), ww = w * (1 - 0.75 * u); return [x - ww, y]; });
      const rp: P2[] = C.map(([x, y], i) => { const u = i / (C.length - 1), ww = w * (1 - 0.75 * u); return [x + ww, y] as P2; }).reverse();
      p.poly([...lp, ...rp], mul(DM_PAL.hair, [1.1, 1.06, 1]), 5);
      // the curled tip
      p.arc(0.16 * a, -L + 0.02 * a, 0.07 * a, 0.07 * a, 180, 420, 9, INK); p.arc(0.16 * a, -L + 0.02 * a, 0.07 * a, 0.07 * a, 180, 420, 4.5, mul(DM_PAL.hair, [1.1, 1.06, 1]));
      p.stroke(C.slice(2, -3).map(([x, y]) => [x - 0.02 * a, y] as P2), 3.2, rgba(WHITE, 0.3));
    });
  }
};

/** draw BEAN in bed (card units) */
export const drawBeanBed = (p: Pen, s: BeanBed) => {
  const olS = p.ol; p.ol = 5;
  pillow(p, s.lt);
  if (s.sit > 0.08) pjTorso(p, s);
  pjCollar(p, 1 - cl01(s.sit * 3));
  // the sleeves go BEFORE the quilt (they tuck behind its edge); the fists are drawn OVER it
  dmArm(p, s.armL, s.dress, "arm"); dmArm(p, s.armR, s.dress, "arm");
  const yBot = U(0, 0.4)[1], x0 = U(s.quilt.x0, 0)[0], x1 = U(BED_X1 - 0.02, 0)[0];
  patchwork(p, s.quilt, x0, x1, yBot, M(0.07), M(0.05), s.sit, [palmOfB(s.armR), palmOfB(s.armL)]);
  // a sleeve that rises ABOVE the quilt edge (the FOLLOW arm) is drawn again over it
  if (s.sign || (s.armR.W[1] < quiltTopAt(s.quilt, s.armR.W[0]) - M(0.12))) dmArm(p, s.armR, s.dress, "arm");
  const head = () => {
    rlHead(p, s.head, s.hc, 0, s.tilt, 0, 0, HEAD_K * s.hk);
    local(p, s.hc[0], s.hc[1], s.tilt, () => {
      // rosy sleepy cheeks
      for (const sd of [-1, 1]) p.ell(sd * 0.58 * B_A, 0.3 * B_A, 0.17 * B_A, 0.1 * B_A, rgba("#ff8a9a", 0.2 + 0.4 * s.blush), 0);
      const wide = s.meme.wide;
      cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B, iris: "#3a2214" });
      // his LEFT eye (screen-right): THE MEME's WIDE round glossy eye (bigger, a normal round pupil, two big highlights)
      local(p, EYE_X, EYE_Y, 0, () => {
        cuteEye(p, 0, 0, { ...s.eyes.L, wide: Math.max(s.eyes.L.wide ?? 0, Math.min(1, wide)), sd: 1, skin: SKIN_B, iris: "#3a2214" });
        if (wide > 0.05) alpha(p, Math.min(1, wide * 1.5), () => { p.dot(-9, -12, 7, rgba(WHITE, 0.95)); p.dot(8, 9, 3.2, rgba(WHITE, 0.9)); });
        if (s.meme.sparkle > 0.05) alpha(p, s.meme.sparkle, () => { p.dot(-6, -9, 9, rgba(WHITE, 1)); p.dot(10, 6, 4.5, rgba(WHITE, 1)); });
      }, 1 + 0.28 * Math.min(1.15, wide));
      drawMouth(p, s.mouth);
      memeHair(p, s);
    }, HEAD_K * s.hk);
  };
  head();
  if (s.sign) drawSignAt(p, s.sign.grip, s.sign.s, s.sign.pf);
  dmArm(p, s.armL, s.dress, "hand"); dmArm(p, s.armR, s.dress, "hand");
  p.ol = olS;
};
/** THE FOLLOW SIGN: the pink pill board ("FOLLOW") on a short cream pole straight up out of his fist: ONE piece scaling about the grip */
const drawSignAt = (p: Pen, grip: P2, s: number, pf: number) => {
  const c = signCenter(grip, 1), w = M(FOLLOW_W), h = M(FOLLOW_H), o: P2 = pf > 0 ? c : grip;
  // board + pole ONE piece: rising it scales about the grip; in the poof it shrinks uniformly about the board centre
  local(p, o[0], o[1], 0, () => { p.g.translate(grip[0] - o[0], grip[1] - o[1]);
    const top: P2 = [c[0] - grip[0] + M(0.02), c[1] - grip[1] + h * 0.45], b0: P2 = [0, M(0.03)];
    p.g.lineCap = "butt"; p.stroke([b0, top], M(0.026) + 9, INK); p.stroke([b0, top], M(0.026), "#fff4e4"); p.g.lineCap = "round";
    p.stroke([[b0[0] - M(0.006), b0[1]], [top[0] - M(0.006), top[1]]], 3, rgba(WHITE, 0.8));
    p.poly(rrect(c[0] - grip[0] - w / 2 + 6, c[1] - grip[1] - h / 2 + 8, c[0] - grip[0] + w / 2 + 6, c[1] - grip[1] + h / 2 + 8, h / 2, 10), rgba(INK, 0.22), 0);
    drawPlate(p.g, "FOLLOW", c[0] - grip[0], c[1] - grip[1], w, h, DM_PAL.follow, DM_PAL.followText);
  }, s);
};
/** the card-unit bbox points of BEAN in bed */
export const bedPts = (s: BeanBed): P2[] => {
  const a = HEAD_K * B_A * 1.75 * s.hk, pts: P2[] = [U(-1.34, 0.45), U(BED_X1, 0.38), U(BED_X1, s.quilt.top + s.quilt.lift + 0.04), [s.hc[0] - a, s.hc[1] - a], [s.hc[0] + a, s.hc[1] + a], [s.hc[0] - a, s.hc[1] + a], [s.hc[0] + a, s.hc[1] - a]];
  if (s.meme.tuft > 0.01) pts.push([s.hc[0], s.hc[1] - a * 1.5]);
  for (const A of [s.armR, s.armL]) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0] - M(0.16), A.W[1] - M(0.16)], [A.W[0] + M(0.16), A.W[1] + M(0.16)]);
  if (s.sign) { const c = signC(s.sign); pts.push([c[0] - M(0.48), c[1] - M(0.24)], [c[0] + M(0.48), c[1] + M(0.24)]); }
  return pts;
};
