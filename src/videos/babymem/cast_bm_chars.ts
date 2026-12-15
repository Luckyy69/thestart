// OWNER: agent c (cast). The supporting characters of "Baby Memory" (window cards), BUILT on the shared figure kit (cast_bm_kit: long
// sleeves to the wrist + a ribbed cuff, standing legs, the long-sleeved top, crew mouths + hair) + the ONE limb design (arm3, every reach
// clamped by the IK lengths: forearm 0.7-1.0 x the upper arm) + the ONE finger-level hand (cast_tn_hand) + the cute eyes (cast_bm_eye). Every
// hand is OPEN, a SHRUG / CHEER / POP palm (shoulder height), a GRIP (the polaroids, the rattle: chest height or above), a CLAP (the baby, at
// his chest) or a REST (beside the chest); every move blends WRIST TARGETS on paths that never dip (mixUp) + safeT. No hand ever passes in
// front of a lower belly / hips; no hands in laps; nothing stick-shaped below the chest; nobody behind anyone's hips; faces never covered.
//   THE SHRUG ROW (shot 1, rowSoles(i), "f0" / "f1" / "f2"; rowAt + ROW_BLINKS): three GENERIC adult beans (BEAN's proportions; a dark bob, a
//     ginger quiff, a blonde bun; long-sleeved tops folkA..C, trousers), each holding THEIR OWN baby polaroid (cast_bm_photo, a different
//     baby each) in their LEFT hand (screen-right) at chest height, the RIGHT hand resting at the chest; THE SHRUG settled ON 109 (the photo
//     up to SHOULDER height beside the head, the RIGHT an open palm up at shoulder height, shoulders up, brows up, an "eh" mouth); the bounce
//     ON 121; a glance along the row toward BEAN (screen-right) 111-130.
//   BABY BEAN (shot 3, babySoles, BABY_SC; babyAt + babyBlinkAt): THE BABY RULES: a FULL one-piece mint ROMPER (long sleeves to the wrists,
//     covered legs + FEET, a duck patch), ONE hair curl, a tiny red nose, big cute eyes, round cheeks; ALWAYS SITTING on the playmat (legs
//     forward); the RATTLE (a short chunky pink grip + a sky-blue ball) in his RIGHT fist at CHEST height; his LEFT hand open at his chest
//     (the clap pats it onto the rattle fist at his chest): his hands NEVER leave his chest (never in his lap). Faces: look, giggle (happy
//     arcs + a round dark-plum mouth, NO tongue), wow, yawn (a small round mouth), doze (soft closed arcs + a head tilt).
//   THE PUPPY (shot 3): a round caramel puppy SITTING, floppy ears, dot eyes, a round nose, a closed happy "w" mouth (NO tongue), a short round
//     tail that wags, the hop 262-270, curls up + naps from 330.
//   THE NEURON WORKERS (shot 4, "n0".."n3"; workerAt): four tiny round LILAC worker beans (one bean body), a YELLOW HARD HAT with a GLOWING
//     STAR on the front, a brown tool BAND across the CHEST (never at the hips), lilac long sleeves with darker cuffs, little boots; march in
//     (a waddle), the "POP!" (both open hands flung up at SHOULDER height), the "so fast" zip (a lean + quick bob), the SHELF PUSH 516-530
//     (both open palms out to one side at CHEST height, leaning into the slide), cheer (open palms up at shoulder height), look at the bot.
//   THE SQUEEGEE BOT (shot 4; wipeAt): a round pearl-white hover-dome, a dark rounded screen face with two big aqua dot-eyes + a happy arc, a
//     soft hover glow underneath (no propellers, no tubes), two short stubby side arms holding a soft aqua rubber SQUEEGEE BLADE flat across
//     at ITS FACE height (behind its face, against the shelf), tilting into each stroke, a squash on each swish, a proud bounce when done.
import { Pen, INK, mul, blobPts } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import {
  V3, FPS, BM_PAL, BABY_SC, PUPPY_SC, WORKER_SC, ROW_N, NEURON_N, ROW_BLINKS, rowSoles, babySoles, puppySoles, workerSoles, rowAt, babyAt,
  babyBlinkAt, puppyAt, workerAt, wipeAt, cycSin, lidEnv,
} from "./story";
import { CamB, Card, cardOf } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, cl01, lerp } from "./cast_kit";
import { UM, handP, palmOf, BEAN_SC, HandP, handAng } from "./cast_rl_limb";
import { bodyPts, PELVIS0 } from "./cast_rl_bean";
import { B_A } from "./cast_bean";
import { F, fkey, sm, camOf, projector, Proj, arm3, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { Look, sleeveArm, armPts, mixUp, safeT, drawTop, crewMouth, CMouth, standLeg2, drawLegs, hairOn, Hair } from "./cast_bm_kit";
import { cuteEye, EyeO } from "./cast_bm_eye";
import { drawBabyPhoto } from "./cast_bm_photo";

type T3 = [number, number, number];
type Eye2 = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
const LT = -2.3;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const hp = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });
const Wm = (S: P2, dx: number, dy: number, dz: number): T3 => [S[0] + dx * UM, S[1] + dy * UM, dz * UM];
/** a point in figure metres (x right, y UP from the soles) -> card units */
const mU = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
const eyes2 = (lid: number, look: P2, o: { bot?: number; wide?: number } = {}): Eye2 => ({ R: { lid, look, bot: o.bot, wide: o.wide }, L: { lid, look, bot: o.bot, wide: o.wide } });
const blinkF = (f: number, ph: number) => { const c = (((f + ph) % 97) + 97) % 97; return c < 2 ? sm(c / 2) : c < 3 ? 1 : c < 5 ? 1 - sm((c - 3) / 2) : 0; };
/** a closed happy-arc eye (giggle: an upward arc; doze: a soft downward arc) */
const arcEye = (p: Pen, x: number, y: number, r: number, up: boolean, lw: number) =>
  p.stroke(up ? thru([x - r, y + 0.25 * r], [x, y - 0.55 * r], [x + r, y + 0.25 * r], 8) : thru([x - r, y - 0.1 * r], [x, y + 0.45 * r], [x + r, y - 0.1 * r], 8), lw, INK);
const MOUTH_C = "#5a1424";

// ======================================================================================================================
// THE SHRUG ROW
// ======================================================================================================================
type RowDef = { look: Look; hair: Hair | "bob"; hairCol: string; seed: number; v: number };
const rowLook = (top: string, skin: string, pants: string): Look => ({ skin, cloth: top, clothDk: mul(top, [0.78, 0.78, 0.8]), cuff: mul(top, [0.68, 0.68, 0.72]), pants, pantsDk: mul(pants, [0.75, 0.75, 0.78]), shoe: "#f4f0e8", shoeDk: "#b8b4ac", sole: "#d8d4cc" });
const ROW_DEFS: RowDef[] = [
  { look: rowLook(BM_PAL.folkA, "#f2c49a", "#4a4a6a"), hair: "bob", hairCol: BM_PAL.folkHairA, seed: 41, v: 1 },
  { look: rowLook(BM_PAL.folkB, "#c88a62", "#6a4a3a"), hair: "curly", hairCol: BM_PAL.folkHairB, seed: 42, v: 2 },
  { look: rowLook(BM_PAL.folkC, "#ffd9b8", "#3a5a7a"), hair: "bun", hairCol: BM_PAL.folkHairC, seed: 43, v: 3 },
];
const HEAD_A = 0.235 * UM;
type RowS = { pelvis: P2; lean: number; aR: ArmX; aL: ArmX; hdy: number; tilt: number; eyes: Eye2; brow: [number, number]; m: CMouth; photo: { c: P2; w: number; an: number } };
const rowHC = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
const drawRow = (p: Pen, d: RowDef, s: RowS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = d.look;
  drawLegs(p, standLeg2(s.pelvis, -1, -0.1), standLeg2(s.pelvis, 1, 0.1), L);
  local(p, s.pelvis[0], s.pelvis[1], s.lean * 0.5, () => p.ell(0, -0.02 * UM, 0.19 * UM, 0.07 * UM, L.pants, 5));
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(L.skin, [0.95, 0.88, 0.88]), 4.5));
  drawTop(p, B.torso, s.lean, L, LT, { w: 1.06, seed: d.seed, rib: true, neck: true });
  const hc = rowHC(s), a = HEAD_A;
  local(p, hc[0], hc[1], s.tilt, () => {
    if (d.hair === "bob") for (const sd of [-1, 1]) p.ell(sd * 0.86 * a, -0.05 * a, 0.3 * a, 0.62 * a, d.hairCol, 4.5);
    for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, L.skin, 4.5); p.ell(sd * 0.98 * a, 0.09 * a, 0.075 * a, 0.12 * a, rgba("#b8644a", 0.45), 0); }
    const hpz = thru([-0.98 * a, 0.05 * a], [0, -1.02 * a], [0.98 * a, 0.05 * a], 16).concat(thru([0.96 * a, 0.12 * a], [0, 1.0 * a], [-0.96 * a, 0.12 * a], 16));
    p.shadedFill(hpz, L.skin, mul(L.skin, [0.92, 0.8, 0.82]), LT, a, 0.4);
    p.inkRing(hpz, 5.4, 7, 0.4);
    hairOn(p, d.hair === "bob" ? "short" : d.hair, d.hairCol, a);
    const es = (0.8 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.37 * a, -0.02 * a, 0, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: L.skin }), es);
    for (const sd of [-1, 1]) { const by = sd < 0 ? s.brow[0] : s.brow[1]; p.stroke(thru([sd * 0.22 * a, -0.36 * a + by], [sd * 0.37 * a, -0.43 * a + by], [sd * 0.52 * a, -0.38 * a + by * 0.8], 6), 0.06 * a, mul(d.hairCol, [0.8, 0.8, 0.8])); }
    p.ell(0, 0.22 * a, 0.13 * a, 0.1 * a, mul(L.skin, [0.96, 0.82, 0.78]), 3.4);
    for (const sd of [-1, 1]) p.ell(sd * 0.55 * a, 0.32 * a, 0.12 * a, 0.07 * a, rgba(BM_PAL.cheek, 0.35), 0);
    local(p, 0, 0.58 * a, 0, () => crewMouth(p, s.m, 0, 0, a / 50, 1));
  });
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  local(p, s.photo.c[0], s.photo.c[1], s.photo.an, () => drawBabyPhoto(p.g, 0, 0, s.photo.w, 1, 0, 0, d.v));
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};
type RPlan = { s: RowS; J: Proj; K: Card; def: RowDef };
const rowPlan = (id: number, t: number, C: V3, i: number): RPlan => {
  const f = t * FPS, R = rowAt(id, t, i), K = cardOf(rowSoles(i), BEAN_SC, C), J = projector(K, C);
  const br = cycSin(f, 1, 0.2 + 0.3 * i);
  const shrug = cl01(R.shrug), shO = R.shrug, bounce = R.bounce * Math.sin(Math.max(0, f - 121) * 0.9 + 1.2);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.012 * UM * bounce];
  const lean = 0.004 * br;
  const Bp = bodyPts(pelvis, lean), lift = -0.003 * UM * br - 0.035 * UM * shO;
  const shR: P2 = [Bp.shR[0], Bp.shR[1] + lift], shL: P2 = [Bp.shL[0], Bp.shL[1] + lift];
  // the LEFT: their own polaroid (chest -> shoulder height); the RIGHT: a palm-up rest at the chest -> the shrug palm at shoulder height
  let aL = arm3(J, shL, Wm(shL, lerp(0.02, 0.1, shrug), lerp(0.2, -0.03, shrug) + 0.002 * br, lerp(0.22, 0.12, shrug)), [1, 1, lerp(0.1, -0.2, shrug)], hp("grip", 1, false), { ha: lerp(-0.1, 0.15, shrug) });
  const restR = arm3(J, shR, Wm(shR, -0.12, 0.15 + 0.002 * br, 0.14), [-1, 0.8, -0.2], hp("rest", -1, true), { ha: -1.0 });
  const shrugR = arm3(J, shR, Wm(shR, -0.11, -0.04, 0.12), [-1, 0.8, -0.2], hp("open", -1, true), { ha: -0.55 });
  let aR = shrug > 0.001 ? mixUp(J, shR, restR, shrugR, shrug, 0.02) : restR;
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  const pl = palmOf(aL), hk = aL.hk ?? 1, pw = 0.2 * UM * hk;
  const photo = { c: [pl[0] + 0.005 * UM, pl[1] - 0.5 * pw * 1.2 + 0.035 * UM * hk] as P2, w: pw, an: lerp(-0.05, 0.08, shrug) };
  const look: P2 = [0.7 * R.look, 0.05 * R.look];
  const brow: [number, number] = [lerp(-4, -14, shrug), lerp(-4, -10, shrug)];
  const m: CMouth = shrug > 0.5 ? "wobble" : "smile";
  const bl = lidEnv(f, ROW_BLINKS[i]);
  const s: RowS = { pelvis, lean, aR, aL, hdy: 0.003 * br - 0.012 * shO, tilt: (i - 1) * 0.04 * shrug + 0.02 * R.look, eyes: eyes2(bl, look, { bot: 0.1 }), brow, m, photo };
  return { s, J, K, def: ROW_DEFS[i % 3] };
};
const rowPts = (s: RowS): P2[] => {
  const hc = rowHC(s), r = HEAD_A;
  return [[hc[0] - 1.4 * r, hc[1] - 1.6 * r], [hc[0] + 1.4 * r, hc[1] + 1.1 * r], ...armPts([s.aR, s.aL]), [300, 990], [300 - 0.3 * UM, 900], [300 + 0.3 * UM, 900],
    [s.photo.c[0] - s.photo.w * 0.7, s.photo.c[1] - s.photo.w * 0.75], [s.photo.c[0] + s.photo.w * 0.7, s.photo.c[1] + s.photo.w * 0.75]];
};

// ======================================================================================================================
// BABY BEAN (sitting; local figure metres: the card is BEAN_SC * BABY_SC, so 1 local m = BABY_SC m)
// ======================================================================================================================
const BABY_LOOK: Look = { skin: BM_PAL.skin, cloth: BM_PAL.romper, clothDk: BM_PAL.romperDk, cuff: mul(BM_PAL.romper, [0.86, 0.9, 0.88]), pants: BM_PAL.romper, pantsDk: BM_PAL.romperDk, shoe: BM_PAL.romper, shoeDk: BM_PAL.romperDk, sole: BM_PAL.romperDk };
const BB_ARM: [number, number] = [0.19 * UM, 0.16 * UM];
const BB_BODY: [number, number, number] = [0.4, 0.33, 0.36];   // centre y, rx, ry
const BB_HEAD_Y = 0.94, BB_HEAD_R = 0.34, BB_SH: [number, number] = [0.25, 0.64];
type BabyS = { hop: number; tilt: number; aR: ArmX; aL: ArmX; look: P2; fdx: number; mood: "smile" | "giggle" | "wow" | "yawn" | "doze"; mk: number; lid: number; rattle: { at: P2; an: number } };
const babyFace = (s: { hop: number; fdx: number }): P2 => mU(s.fdx, BB_HEAD_Y + s.hop);
const drawRattle = (p: Pen, r: { at: P2; an: number }) => {
  local(p, r.at[0], r.at[1], r.an, () => {
    // a short chunky pink grip through the fist + a round sky-blue ball ABOVE it, little dots
    p.poly(rrect(-0.032 * UM, -0.11 * UM, 0.032 * UM, 0.05 * UM, 0.03 * UM), BM_PAL.rattle, 4.2);
    p.ell(0, -0.17 * UM, 0.085 * UM, 0.085 * UM, BM_PAL.rattleHead, 4.6);
    for (const [x, y] of [[-0.035, -0.19], [0.03, -0.15], [0.0, -0.21]]) p.ell(x * UM, y * UM, 0.012 * UM, 0.012 * UM, WHITE, 0);
    p.arc(-0.03 * UM, -0.2 * UM, 0.04 * UM, 0.03 * UM, 200, 300, 3, rgba(WHITE, 0.7));
  });
};
const drawBaby = (p: Pen, s: BabyS) => {
  const olS = p.ol; p.ol = 5;
  const L = BABY_LOOK, dy = s.hop;
  // THE LEGS (in the romper, feet covered): forward, stubby, round feet toward the lens
  for (const sd of [-1, 1]) {
    const H = mU(sd * 0.14, 0.2 + dy), A = mU(sd * 0.24, 0.1 + dy * 0.3);
    p.stroke([H, A], 0.19 * UM + 10, INK); p.stroke([H, A], 0.19 * UM, L.cloth);
    p.ell(A[0] + sd * 0.03 * UM, A[1] + 0.02 * UM, 0.12 * UM, 0.095 * UM, L.cloth, 4.6);
    p.ell(A[0] + sd * 0.03 * UM, A[1] + 0.05 * UM, 0.08 * UM, 0.04 * UM, rgba(L.clothDk, 0.5), 0);
  }
  // THE BODY (the romper: one round bean) + the duck patch
  const c = mU(0, BB_BODY[0] + dy);
  const body = blobPts(c[0], c[1], { a: BB_BODY[1] * UM, b: BB_BODY[2] * UM, nTop: 2.2, nBot: 2.4, egg: 0.08, asym: 0, rot: 0, noise: 0.006, seed: 71 }, 80);
  p.shadedFill(body, L.cloth, L.clothDk, LT, BB_BODY[1] * UM, 0.35);
  p.clip(body, () => {
    p.stroke([[c[0], c[1] - 0.2 * UM], [c[0], c[1] + 0.4 * UM]], 2.6, rgba(INK, 0.25));
    p.stroke(thru([c[0] - 0.3 * UM, c[1] - 0.05 * UM], [c[0] - 0.22 * UM, c[1] - 0.28 * UM], [c[0], c[1] - 0.36 * UM], 8), 6, rgba(WHITE, 0.3));
  });
  p.inkRing(body, 5, 6.5, 0.4);
  local(p, c[0] + 0.12 * UM, c[1] - 0.02 * UM, 0, () => {
    p.ell(0, 0.02 * UM, 0.07 * UM, 0.05 * UM, BM_PAL.duckPatch, 3.4);
    p.ell(0.05 * UM, -0.04 * UM, 0.04 * UM, 0.037 * UM, BM_PAL.duckPatch, 3.2);
    p.poly([[0.085 * UM, -0.04 * UM], [0.12 * UM, -0.03 * UM], [0.085 * UM, -0.02 * UM]], BM_PAL.duckBeak, 2.2);
  });
  // THE HEAD (big, round), the curl, the face
  const fc = babyFace(s), hc = mU(0, BB_HEAD_Y + dy), a = BB_HEAD_R * UM;
  local(p, hc[0], hc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * 0.95 * a, 0.12 * a, 0.14 * a, 0.18 * a, L.skin, 4.5);
    const hd = blobPts(0, 0, { a: a, b: a * 0.95, nTop: 2.1, nBot: 2.3, egg: -0.05, asym: 0, rot: 0, noise: 0.004, seed: 72 }, 80);
    p.shadedFill(hd, L.skin, mul(L.skin, [0.94, 0.82, 0.82]), LT, a, 0.35);
    p.inkRing(hd, 5.2, 6.8, 0.4);
    // THE CURL (one soft brown curl on top)
    const cu = thru([-0.06 * a, -0.94 * a], [0.02 * a, -1.28 * a], [0.22 * a, -1.12 * a], 10);
    p.stroke(cu, 0.11 * a + 9, INK); p.stroke(cu, 0.11 * a, BM_PAL.curl);
    p.arc(0.13 * a, -1.06 * a, 0.08 * a, 0.08 * a, 180, 420, 0.06 * a, BM_PAL.curl);
  });
  local(p, fc[0], fc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * 0.56 * a, 0.3 * a, 0.17 * a, 0.1 * a, rgba(BM_PAL.cheek, 0.5), 0);
    const es = (1.05 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) {
      const ex = sd * 0.36 * a, ey = -0.02 * a;
      if (s.mood === "giggle" && s.mk > 0.5) arcEye(p, ex, ey, 0.16 * a, true, 0.06 * a);
      else if ((s.mood === "doze" || s.mood === "yawn") && s.mk > 0.5) arcEye(p, ex, ey + 0.04 * a, 0.15 * a, false, 0.055 * a);   // (QA B8) the yawn squeezes the eyes into soft closed arcs (no slanted lids: never a scowl)
      else local(p, ex, ey, 0, () => cuteEye(p, 0, 0, { lid: s.lid, look: s.look, sd, skin: L.skin, wide: s.mood === "wow" ? 0.3 * s.mk : 0, iris: "#3a2a20" }), es);
    }
    p.ell(0, 0.2 * a, 0.08 * a, 0.065 * a, "#ff5a4a", 3.4);
    p.ell(-0.025 * a, 0.18 * a, 0.025 * a, 0.02 * a, rgba(WHITE, 0.7), 0);
    const my = 0.44 * a;
    if (s.mood === "giggle" || s.mood === "wow") { const k = s.mood === "wow" ? 0.8 : 1; p.ell(0, my + 0.02 * a, 0.12 * a * k, 0.11 * a * (s.mood === "wow" ? 1.1 : 0.9), MOUTH_C, 3.6); }
    else if (s.mood === "yawn") p.ell(0, my + 0.03 * a, 0.09 * a, (0.06 + 0.08 * s.mk) * a, MOUTH_C, 3.4);
    else if (s.mood === "doze") p.stroke(thru([-0.08 * a, my], [0, my + 0.05 * a], [0.08 * a, my], 6), 0.035 * a, INK);
    else p.stroke(thru([-0.14 * a, my - 0.02 * a], [0, my + 0.08 * a], [0.14 * a, my - 0.02 * a], 8), 0.04 * a, INK);
  });
  // the arms (romper sleeves), the rattle, the hands in front
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  drawRattle(p, s.rattle);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};
type BPlan = { s: BabyS; J: Proj; K: Card };
const babyPlan = (id: number, t: number, C: V3): BPlan => {
  const f = t * FPS, Ba = babyAt(id, t), K = cardOf(babySoles(), BEAN_SC * BABY_SC, C), J = projector(K, C);
  const br = cycSin(f, 2, 0.1);
  const hop = 0.035 * Ba.bounce + 0.004 * br;
  const shR = mU(-BB_SH[0], BB_SH[1] + hop), shL = mU(BB_SH[0], BB_SH[1] + hop);
  // the RIGHT fist holds the rattle at his chest (a little shake); the LEFT an open hand at his chest; the clap: the left pats the right fist
  const sh = Ba.shake, clap = Ba.clap * Math.abs(Math.sin(f * 0.9));
  const doze = Ba.doze;
  let aR = arm3(J, shR, Wm(shR, 0.06 + 0.025 * sh, 0.2 + 0.02 * doze, 0.2), [-1, 1, 0.1], hp("grip", -1, false), { ha: -0.25 + 0.35 * sh }, BB_ARM);
  const lRest = arm3(J, shL, Wm(shL, -0.06, 0.2 + 0.02 * doze, 0.18), [1, 1, 0.1], hp("rest", 1, false), { ha: -1.0 }, BB_ARM);
  const lClap = arm3(J, shL, Wm(shL, -0.2 + 0.05 * clap, 0.17, 0.24), [1, 1, 0.1], hp("flat", 1, false), { ha: -1.3 }, BB_ARM);
  let aL = mixUp(J, shL, lRest, lClap, Ba.clap, 0.02);
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  const g = palmOf(aR);
  const rattle = { at: g, an: handAng(aR) * 0.15 - 0.15 + 0.25 * sh };
  // the face
  const lk = Ba.look;
  const look: P2 = lk <= 1 ? [0.75 * lk, lk < 0 ? 0.35 * -lk : 0.15 * lk] : [0.75 * (2 - lk) + 0.4 * (lk - 1), -0.85 * (lk - 1)];
  const fdx = 0.03 * Math.max(-1, Math.min(1, lk));
  let mood: BabyS["mood"] = "smile", mk = 1;
  if (Ba.giggle > 0.01) { mood = "giggle"; mk = Ba.giggle; }
  if (Ba.wow > 0.3) { mood = "wow"; mk = Ba.wow; }
  if (Ba.yawn > 0.01) { mood = "yawn"; mk = Ba.yawn; }
  if (Ba.doze > 0.01 && Ba.yawn < 0.5) { mood = "doze"; mk = Ba.doze; }
  const tilt = 0.1 * doze + 0.03 * Math.sin(f * 0.12) * (1 - doze) + 0.04 * Ba.giggle * Math.sin(f * 0.8);
  const lid = mood === "doze" ? Math.min(1, doze * 2) : babyBlinkAt(t);
  const s: BabyS = { hop, tilt, aR, aL, look, fdx, mood, mk, lid, rattle };
  return { s, J, K };
};
const babyPts = (s: BabyS): P2[] => [mU(-0.55, 1.5), mU(0.55, 1.5), mU(-0.5, -0.05), mU(0.5, -0.05), ...armPts([s.aR, s.aL]), [s.rattle.at[0] - 0.15 * UM, s.rattle.at[1] - 0.3 * UM], [s.rattle.at[0] + 0.15 * UM, s.rattle.at[1] + 0.1 * UM]];

// ======================================================================================================================
// THE PUPPY (sitting; local metres on a PUPPY_SC card)
// ======================================================================================================================
type PupS = { hop: number; wag: number; look: number; doze: number; f: number };
const drawPuppy = (p: Pen, s: PupS) => {
  const olS = p.ol; p.ol = 5;
  const dy = 0.2 * s.hop, dz = s.doze, col = BM_PAL.puppy, dk = BM_PAL.puppyDk;
  // the TAIL (a short round tail: two round lobes, wagging about its root): behind the body, screen-right
  const tr = mU(0.3, 0.22 + dy * 0.5);
  local(p, tr[0], tr[1], -0.6 + 0.55 * s.wag * (1 - dz), () => { p.ell(0.08 * UM, -0.06 * UM, 0.1 * UM, 0.07 * UM, col, 4.4); p.ell(0.15 * UM, -0.1 * UM, 0.06 * UM, 0.055 * UM, mul(col, [1.08, 1.06, 1.04]), 0); });
  // the body (sitting: a round pear) + the haunches + the front paws
  const c = mU(0, 0.36 + dy - 0.06 * dz);
  const body = blobPts(c[0], c[1], { a: 0.3 * UM * (1 + 0.15 * dz), b: 0.32 * UM * (1 - 0.2 * dz), nTop: 2.2, nBot: 2.4, egg: 0.15, asym: 0, rot: 0, noise: 0.006, seed: 81 }, 80);
  p.shadedFill(body, col, dk, LT, 0.3 * UM, 0.4);
  p.inkRing(body, 5, 6.5, 0.4);
  for (const sd of [-1, 1]) { p.ell(c[0] + sd * 0.22 * UM, c[1] + 0.2 * UM, 0.14 * UM, 0.11 * UM, col, 4.4); p.ell(c[0] + sd * 0.08 * UM, c[1] + 0.27 * UM, 0.075 * UM, 0.05 * UM, mul(col, [1.06, 1.04, 1.02]), 4.2); }
  p.ell(c[0], c[1] + 0.02 * UM, 0.14 * UM, 0.18 * UM, rgba("#fff4e0", 0.55), 0);
  // the head (looks: the features slide; the doze lowers + tilts it)
  const hc = mU(0.04 * s.look - 0.06 * dz, 0.82 + dy - 0.25 * dz), a = 0.26 * UM;
  local(p, hc[0], hc[1], 0.08 * s.look + 0.25 * dz, () => {
    const hd = blobPts(0, 0, { a: a, b: a * 0.9, nTop: 2.1, nBot: 2.2, egg: -0.08, asym: 0, rot: 0, noise: 0.004, seed: 82 }, 70);
    p.shadedFill(hd, col, dk, LT, a, 0.4); p.inkRing(hd, 5, 6.5, 0.4);
    // (QA B7) LONG FLOPPY EARS hanging down OVER the sides of the head (never round teddy ears on top) + a bigger snout
    for (const sd of [-1, 1]) local(p, sd * 0.8 * a, -0.5 * a, -sd * (0.2 + 0.08 * Math.sin(s.f * 0.3) * (1 - dz)), () => { p.ell(0, 0.55 * a, 0.25 * a, 0.62 * a, BM_PAL.puppyEar, 4.4); p.ell(-sd * 0.05 * a, 0.45 * a, 0.08 * a, 0.35 * a, rgba(WHITE, 0.12), 0); });
    p.ell(0.05 * s.look * a, 0.36 * a, 0.46 * a, 0.33 * a, "#fff0d8", 3.4);
    const fx = 0.12 * s.look * a;
    for (const sd of [-1, 1]) {
      if (dz > 0.5) arcEye(p, fx + sd * 0.36 * a, -0.08 * a, 0.12 * a, false, 0.06 * a);
      else { p.ell(fx + sd * 0.36 * a, -0.08 * a, 0.1 * a, 0.12 * a, "#241726", 0); p.ell(fx + sd * 0.36 * a - 0.03 * a, -0.12 * a, 0.035 * a, 0.035 * a, WHITE, 0); }
    }
    p.ell(fx, 0.22 * a, 0.11 * a, 0.08 * a, "#241726", 0);
    p.ell(fx - 0.03 * a, 0.2 * a, 0.03 * a, 0.02 * a, rgba(WHITE, 0.7), 0);
    // the closed happy "w" mouth (NO tongue)
    p.stroke([...thru([fx - 0.16 * a, 0.36 * a], [fx - 0.08 * a, 0.44 * a], [fx, 0.36 * a], 5), ...thru([fx, 0.36 * a], [fx + 0.08 * a, 0.44 * a], [fx + 0.16 * a, 0.36 * a], 5)], 0.04 * a, INK);
  });
  p.ol = olS;
};
const pupPts = (): P2[] => [mU(-0.55, 1.25), mU(0.6, 1.25), mU(-0.55, -0.05), mU(0.6, -0.05)];

// ======================================================================================================================
// THE NEURON WORKERS (a lilac bean body; local metres on a WORKER_SC card)
// ======================================================================================================================
// (QA A2) a WIDE ROUND little bean (wider than tall, a kidney bean / ball), WARM toasty-orange, a yellow HARD HAT + a lime HI-VIS VEST
const W_LOOK: Look = { skin: BM_PAL.worker, cloth: BM_PAL.worker, clothDk: BM_PAL.workerDk, cuff: BM_PAL.workerDk, pants: BM_PAL.worker, pantsDk: BM_PAL.workerDk, shoe: "#7a4a2a", shoeDk: "#4a2a18", sole: "#3a2214" };
const W_ARM: [number, number] = [0.2 * UM, 0.18 * UM];
const W_BODY_Y = 0.72, W_RX = 0.5, W_RY = 0.42, W_FACE_Y = 0.84, W_SH_Y = 0.76, W_SH_X = 0.4, W_HAT_Y = W_BODY_Y + 0.8 * W_RY;
type WorkerS = { hop: number; lean: number; tilt: number; aR: ArmX; aL: ArmX; fdx: number; fdy: number; eyes: Eye2; brow: [number, number]; m: CMouth; legs: [number, number]; star: number };
const wBody = (s: { hop: number; lean: number }) => (q: P2): P2 => { const y = q[1] - s.hop * UM; const c = Math.cos(s.lean), sn = Math.sin(s.lean), dx = q[0] - 300, dyy = y - 975; return [300 + dx * c - dyy * sn, 975 + dx * sn + dyy * c]; };
const workerFace = (s: { hop: number; lean: number; fdx: number; fdy: number }): P2 => wBody(s)(mU(s.fdx, W_FACE_Y + s.fdy));
const drawWorker = (p: Pen, s: WorkerS, i: number) => {
  const olS = p.ol; p.ol = 5;
  const L = W_LOOK, T = wBody(s);
  // the short sturdy legs + WIDE boots
  for (const sd of [-1, 1] as (-1 | 1)[]) {
    const lg = s.legs[sd < 0 ? 0 : 1], H = T(mU(sd * 0.2, 0.4)), A = mU(sd * 0.22 + lg, 0.1 + Math.max(0, lg) * 0.6);
    p.stroke([H, A], 0.15 * UM + 10, INK); p.stroke([H, A], 0.15 * UM, L.pants);
    p.ell(A[0] + sd * 0.03 * UM, A[1] + 0.035 * UM, 0.13 * UM, 0.068 * UM, L.shoe, 4.6);
    p.stroke([[A[0] - 0.09 * UM + sd * 0.03 * UM, A[1] + 0.08 * UM], [A[0] + 0.12 * UM + sd * 0.03 * UM, A[1] + 0.08 * UM]], 6, L.sole);
  }
  // THE ROUND BEAN BODY + THE HI-VIS VEST (lime, an open V front, two reflective stripes, a pocket: nothing sticking out)
  const c = T(mU(0, W_BODY_Y));
  const body = blobPts(c[0], c[1], { a: W_RX * UM, b: W_RY * UM, nTop: 2.2, nBot: 2.4, egg: 0.06, asym: 0, rot: s.lean, noise: 0.006, seed: 90 + i }, 90);
  p.shadedFill(body, L.skin, L.pantsDk, LT, W_RX * UM, 0.4);
  p.clip(body, () => {
    const vt = T(mU(0, 0.66)), vb = T(mU(0, 0.2));
    const vest: P2[] = [[c[0] - 2 * UM, vt[1]], [vt[0] - 0.16 * UM, vt[1]], [vt[0], vt[1] + 0.1 * UM], [vt[0] + 0.16 * UM, vt[1]], [c[0] + 2 * UM, vt[1]], [c[0] + 2 * UM, vb[1]], [c[0] - 2 * UM, vb[1]]];
    p.poly(vest, BM_PAL.wVest, 4);
    for (const y of [0.5, 0.4]) { const yy = T(mU(0, y))[1]; p.poly(rrect(c[0] - 2 * UM, yy - 0.022 * UM, c[0] + 2 * UM, yy + 0.022 * UM, 0), BM_PAL.wVestStripe, 0); p.stroke([[c[0] - 2 * UM, yy - 0.022 * UM], [c[0] + 2 * UM, yy - 0.022 * UM]], 2, rgba(INK, 0.45)); p.stroke([[c[0] - 2 * UM, yy + 0.022 * UM], [c[0] + 2 * UM, yy + 0.022 * UM]], 2, rgba(INK, 0.45)); }
    p.stroke([[vt[0], vt[1] + 0.1 * UM], [vt[0], vb[1]]], 3, rgba(INK, 0.35));
    p.poly(rrect(c[0] + 0.18 * UM, vt[1] + 0.02 * UM, c[0] + 0.3 * UM, vt[1] + 0.1 * UM, 4), mul(BM_PAL.wVest, [0.88, 0.9, 0.8]), 3);
    p.stroke(thru([c[0] - 0.95 * W_RX * UM, c[1] - 0.02 * UM], [c[0] - 0.75 * W_RX * UM, c[1] - 0.6 * W_RY * UM], [c[0] - 0.1 * W_RX * UM, c[1] - 0.95 * W_RY * UM], 10), 7, rgba("#fff4e0", 0.35));
  });
  p.inkRing(body, 5.4, 7, 0.4);
  // THE FACE (big)
  const fc = workerFace(s), a = 0.27 * UM;
  local(p, fc[0], fc[1], s.tilt, () => {
    for (const sd of [-1, 1]) p.ell(sd * 0.62 * a, 0.3 * a, 0.16 * a, 0.09 * a, rgba(BM_PAL.cheek, 0.5), 0);
    const es = (0.95 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * 0.36 * a, -0.1 * a, 0, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: BM_PAL.worker, iris: "#3a2418" }), es);
    for (const sd of [-1, 1]) { const by = sd < 0 ? s.brow[0] : s.brow[1]; p.stroke(thru([sd * 0.2 * a, -0.44 * a + by], [sd * 0.36 * a, -0.52 * a + by], [sd * 0.52 * a, -0.47 * a + by * 0.8], 6), 0.065 * a, "#6a3418"); }
    local(p, 0, 0.26 * a, 0, () => crewMouth(p, s.m, 0, 0, a / 44, 1));
  });
  // THE HARD HAT (sits down over the top of the bean) + its GLOWING STAR
  const top = T(mU(s.fdx * 0.4, W_HAT_Y));
  local(p, top[0], top[1], s.tilt * 0.6, () => local(p, 0, 0, 0, () => {
    const dome = thru([-0.25 * UM, 0.02 * UM], [0, -0.21 * UM], [0.25 * UM, 0.02 * UM], 18);
    p.poly(dome, BM_PAL.hardHat, 4.6);
    p.clip(dome, () => { p.poly(rrect(-0.04 * UM, -0.3 * UM, 0.04 * UM, 0.05 * UM, 0.02 * UM), BM_PAL.hardHatDk, 0); p.stroke(thru([-0.18 * UM, -0.06 * UM], [-0.12 * UM, -0.15 * UM], [-0.03 * UM, -0.18 * UM], 6), 6, rgba(WHITE, 0.5)); });
    p.poly(dome, null, 4.6);
    p.poly(rrect(-0.31 * UM, -0.005 * UM, 0.31 * UM, 0.045 * UM, 0.022 * UM), BM_PAL.hardHat, 4.4);
    // the star: a soft glow + a 5-point star with an ink rim
    const sc = 0.07 * UM * (1 + 0.08 * s.star), sy = -0.09 * UM, g = p.g;
    const gr = g.createRadialGradient(0, sy, 0, 0, sy, sc * 2.4); gr.addColorStop(0, "rgba(255,250,200,0.75)"); gr.addColorStop(1, "rgba(255,240,160,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(0, sy, sc * 2.4, 0, Math.PI * 2); g.fill();
    const st: P2[] = []; for (let k = 0; k < 10; k++) { const an = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? sc * 0.45 : sc; st.push([Math.cos(an) * r, sy + Math.sin(an) * r]); }
    p.poly(st, "#fff8c8", 3.4);
  }, 1.3));
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};
type WPlan = { s: WorkerS; J: Proj; K: Card };
const workerPlan = (id: number, t: number, C: V3, i: number): WPlan => {
  const f = t * FPS, W = workerAt(id, t, i), K = cardOf(workerSoles(id, t, i), BEAN_SC * WORKER_SC, C), J = projector(K, C);
  const br = cycSin(f, 2, 0.17 * i);
  const walking = !Number.isNaN(W.walk), wph = walking ? ((W.walk + 3 * i) / 5) * Math.PI : 0;
  const zipB = W.zip > 0.01 ? Math.abs(Math.sin(((f + 2 * i) / 3) * Math.PI)) * W.zip : 0;
  // THE SHELF PUSH (the rewire 516-530): leaning into the slide, both palms out to one side at chest height
  const push = k1(f, [[514, 0], [519, 1], [527, 1], [532, 0]]), pdir = i < 2 ? 1 : -1;
  const hop = (walking ? 0.03 * Math.abs(Math.sin(wph)) : 0) + 0.03 * zipB + 0.05 * W.pop * W.pop + 0.03 * W.cheer * Math.abs(Math.sin(f * 0.5)) + 0.004 * br;
  const lean = (walking ? 0.05 * Math.sin(wph) : 0) + 0.06 * W.zip * (i % 2 ? 1 : -1) + 0.12 * push * pdir;
  const Tb = wBody({ hop, lean });
  const shR = Tb(mU(-W_SH_X, W_SH_Y + 0.03 * W.pop)), shL = Tb(mU(W_SH_X, W_SH_Y + 0.03 * W.pop));
  const rest = (S: P2, sd: -1 | 1, sw = 0) => arm3(J, S, Wm(S, sd * 0.1, 0.1 + 0.004 * br + sw, 0.14), [sd, 1, 0.2], hp("rest", sd, false), { ha: sd * 2.4 }, W_ARM);
  const palmUp = (S: P2, sd: -1 | 1, dx: number, dy: number, ha: number) => arm3(J, S, Wm(S, sd * dx, dy, 0.12), [sd, 0.8, -0.2], hp("open", sd, true), { ha: sd * ha }, W_ARM);
  const pushA = (S: P2, sd: -1 | 1) => arm3(J, S, Wm(S, pdir * 0.2 + sd * 0.02, 0.06, 0.1), [sd, 0.9, -0.1], hp("open", sd, true), { ha: pdir * 1.35 }, W_ARM);
  // walking: the arms swing a little at chest height (never below it)
  let aR = rest(shR, -1, walking ? -0.03 * Math.sin(wph) : 0), aL = rest(shL, 1, walking ? 0.03 * Math.sin(wph) : 0);
  const popK = Math.max(W.pop, 0.75 * W.zip * (0.5 + 0.5 * Math.sin(f * 0.9 + i)));
  if (popK > 0.001) { aR = mixUp(J, shR, aR, palmUp(shR, -1, 0.13, -0.06, 0.4), cl01(popK), 0.03); aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.13, -0.06, 0.4), cl01(popK), 0.03); }
  if (push > 0.001) { aR = mixUp(J, shR, aR, pushA(shR, -1), push, 0.03); aL = mixUp(J, shL, aL, pushA(shL, 1), push, 0.03); }
  if (W.cheer > 0.001) { aR = mixUp(J, shR, aR, palmUp(shR, -1, 0.12, -0.08, 0.35), W.cheer, 0.03); aL = mixUp(J, shL, aL, palmUp(shL, 1, 0.12, -0.08, 0.35), W.cheer, 0.03); }
  aR = safeT(aR, -1); aL = safeT(aL, 1);
  // the face: look -1 = up / back at the shelves, 0 = the lens, 1 = the bot
  const lk = W.look;
  let look: P2 = lk < 0 ? [0.25 * (i < 2 ? 1 : -1) * -lk, -0.8 * -lk] : [0.7 * lk, -0.2 * lk];
  const fdx = lk >= 0 ? 0.04 * lk : 0, fdy = lk < 0 ? 0.02 * -lk : 0;
  let brow: [number, number] = [-5, -5], m: CMouth = "smile", bot = 0.1, wide = 0;
  if (walking) { m = "grin"; brow = [-8, -8]; }
  if (W.pop > 0.2) { m = "o"; wide = 0.4 * W.pop; brow = [-16, -16]; look = [0.5 * (i % 2 ? -1 : 1), -0.3]; }
  if (W.zip > 0.3) { m = "grin"; brow = [-6, -12]; bot = 0.2; }
  if (push > 0.3) { m = "tight"; brow = [2, 2]; bot = 0.25; look = [0.6 * pdir, 0]; }
  if (W.cheer > 0.01) { m = "bliss"; brow = [-12, -12]; bot = 0.35 * W.cheer; }
  const legs: [number, number] = walking ? [0.06 * Math.sin(wph), -0.06 * Math.sin(wph)] : [0, 0];
  const s: WorkerS = { hop, lean, tilt: walking ? 0.04 * Math.sin(wph) : 0.03 * zipB, aR, aL, fdx, fdy, eyes: eyes2(blinkF(f, 11 + 29 * i), look, { bot, wide }), brow, m, legs, star: Math.sin(f * 0.2 + i) };
  return { s, J, K };
};
const workerPts = (s: WorkerS): P2[] => { const T = wBody(s); return [T(mU(-0.6, 1.6)), T(mU(0.6, 1.6)), mU(-0.6, 0), mU(0.6, -0.02), ...armPts([s.aR, s.aL])]; };

// ======================================================================================================================
// THE SQUEEGEE BOT (local metres on a BOT_SC card; the dome centre at local y BOT_Y = wipeAt.bot)
// ======================================================================================================================
const BOT_SC = 0.5, BOT_Y = 0.6;
type BotS = { tilt: number; sq: number; bob: number; beam: number; blade: number };
const drawBot = (p: Pen, s: BotS) => {
  const olS = p.ol; p.ol = 5;
  const c = mU(0, BOT_Y + s.bob), R = 0.42 * UM, g = p.g;
  // the hover glow underneath (soft + round: no beams)
  const gr = g.createRadialGradient(c[0], c[1] + R * 1.15, 0, c[0], c[1] + R * 1.15, R * 0.9);
  gr.addColorStop(0, "rgba(160,250,255,0.75)"); gr.addColorStop(1, "rgba(160,250,255,0)");
  g.fillStyle = gr; g.beginPath(); g.ellipse(c[0], c[1] + R * 1.15, R * 0.9, R * 0.45, 0, 0, Math.PI * 2); g.fill();
  local(p, c[0], c[1], s.tilt, () => {
    // THE BLADE (behind the body, against the shelf: flat across at face height) + the stubby arms to its ends
    local(p, 0, -0.02 * UM, s.blade * 0.6, () => {
      for (const sd of [-1, 1]) { p.stroke([[sd * 0.3 * UM, 0.02 * UM], [sd * 0.62 * UM, -0.02 * UM]], 0.1 * UM + 9, INK); p.stroke([[sd * 0.3 * UM, 0.02 * UM], [sd * 0.62 * UM, -0.02 * UM]], 0.1 * UM, BM_PAL.botDk); }
      p.poly(rrect(-0.78 * UM, -0.1 * UM, 0.78 * UM, 0.02 * UM, 0.04 * UM), BM_PAL.squeegee, 4.6);
      p.poly(rrect(-0.8 * UM, 0.0 * UM, 0.8 * UM, 0.07 * UM, 0.035 * UM), BM_PAL.squeegeeDk, 4.4);
      p.stroke([[-0.7 * UM, -0.07 * UM], [0.7 * UM, -0.07 * UM]], 4, rgba(WHITE, 0.55));
      for (const sd of [-1, 1]) p.ell(sd * 0.62 * UM, -0.02 * UM, 0.08 * UM, 0.08 * UM, BM_PAL.bot, 4.2);
    });
    // THE DOME BODY (a squash on each swish)
    const body = blobPts(0, 0, { a: R * (1 + 0.08 * s.sq), b: R * (1 - 0.08 * s.sq), nTop: 2.1, nBot: 2.3, egg: 0.06, asym: 0, rot: 0, noise: 0.003, seed: 99 }, 80);
    p.shadedFill(body, BM_PAL.bot, BM_PAL.botDk, LT, R, 0.4);
    p.clip(body, () => { p.poly(rrect(-2 * R, 0.55 * R, 2 * R, 2 * R, 0), rgba(BM_PAL.botDk, 0.35), 0); p.stroke(thru([-0.7 * R, -0.3 * R], [-0.5 * R, -0.75 * R], [-0.05 * R, -0.92 * R], 8), 8, rgba(WHITE, 0.8)); });
    p.inkRing(body, 5.4, 7, 0.4);
    // THE SCREEN FACE: two big aqua dot-eyes + a happy arc (happy arcs when done)
    p.poly(rrect(-0.58 * R, -0.42 * R, 0.58 * R, 0.3 * R, 0.25 * R), BM_PAL.botFace, 4.2);
    for (const sd of [-1, 1]) {
      if (s.beam > 0.5) p.stroke(thru([sd * 0.26 * R - 0.11 * R, -0.08 * R], [sd * 0.26 * R, -0.2 * R], [sd * 0.26 * R + 0.11 * R, -0.08 * R], 6), 0.06 * R, BM_PAL.botEye);
      else { p.ell(sd * 0.26 * R, -0.12 * R, 0.1 * R, 0.13 * R, BM_PAL.botEye, 0); p.ell(sd * 0.26 * R - 0.03 * R, -0.16 * R, 0.03 * R, 0.03 * R, WHITE, 0); }
    }
    p.stroke(thru([-0.16 * R, 0.08 * R], [0, 0.18 * R], [0.16 * R, 0.08 * R], 6), 0.05 * R, BM_PAL.botEye);
    p.ell(0, -0.98 * R, 0.07 * R, 0.07 * R, BM_PAL.botEye, 3.4);
  });
  p.ol = olS;
};
const botPts = (): P2[] => [mU(-0.9, BOT_Y + 0.6), mU(0.9, BOT_Y + 0.6), mU(-0.9, BOT_Y - 0.75), mU(0.9, BOT_Y - 0.75)];
const botPlan = (id: number, t: number, C: V3) => {
  const f = t * FPS, Wp = wipeAt(id, t);
  const O = at(Wp.bot, 0, -BOT_Y * BOT_SC, 0), K = cardOf(O, BEAN_SC * BOT_SC, C);
  const beam = k1(f, [[596, 0], [598, 1]]);
  const s: BotS = { tilt: -Wp.blade * 0.5, sq: Wp.swish, bob: 0.03 * Math.sin(f * 0.4) + 0.05 * beam * Math.abs(Math.sin((f - 596) * 0.7)), beam, blade: Wp.blade };
  return { s, K };
};

// ======================================================================================================================
// THE CONTRACT HELPERS + bmChars
// ======================================================================================================================
export type BmWho = "f0" | "f1" | "f2" | "baby" | "puppy" | "n0" | "n1" | "n2" | "n3" | "bot";
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
type AnyP = { kind: "r"; P: RPlan } | { kind: "b"; P: BPlan } | { kind: "w"; P: WPlan };
const CACHE = new Map<string, AnyP>();
const planFor = (id: number, t: number, who: string, C?: V3): AnyP => {
  const Cc = C ?? camOf(id, F(t)).C, key = `${id}|${who}|${t.toFixed(4)}|${ck(Cc)}`;
  let P = CACHE.get(key);
  if (!P) {
    P = who === "baby" ? { kind: "b", P: babyPlan(id, t, Cc) } : who[0] === "f" ? { kind: "r", P: rowPlan(id, t, Cc, Number(who.slice(1)) || 0) } : { kind: "w", P: workerPlan(id, t, Cc, Number(who.slice(1)) || 0) };
    if (CACHE.size > 160) CACHE.clear();
    CACHE.set(key, P);
  }
  return P;
};
/** the drawn head centre (world) of a supporting character */
export const bmCharHead = (id: number, t: number, who: BmWho | string): V3 => {
  if (who === "puppy") return at(puppySoles(), 0, 0.82 * PUPPY_SC, 0.02);
  if (who === "bot") return wipeAt(id, t).bot;
  const A = planFor(id, t, who);
  if (A.kind === "r") { const hc = rowHC(A.P.s); return A.P.J.world([hc[0], hc[1], 0]); }
  if (A.kind === "b") { const hc = babyFace(A.P.s); return A.P.J.world([hc[0], hc[1], 0]); }
  const fc = workerFace(A.P.s); return A.P.J.world([fc[0], fc[1], 0]);
};
/** a supporting character's hand (world, the palm centre). side R = his RIGHT (screen-left), L = his LEFT. THE SHRUG ROW: L holds their
 *  polaroid; BABY BEAN: R holds the rattle; the bot: the squeegee's centre (both); the puppy: its front paws */
export const bmHandAt = (id: number, t: number, who: BmWho | string, side: "R" | "L" = "R"): V3 => {
  if (who === "bot") return wipeAt(id, t).bot;
  if (who === "puppy") return at(puppySoles(), 0, 0.1 * PUPPY_SC, 0.1);
  const A = planFor(id, t, who), arm = side === "R" ? A.P.s.aR : A.P.s.aL, J = A.P.J;
  return J.world(J.un(palmOf(arm), arm.W[2]));
};

export const bmChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  const f = t * FPS;
  if (id === 1) {
    for (let i = 0; i < ROW_N; i++) {
      if (!rowAt(id, t, i).on) continue;
      const A = planFor(id, t, `f${i}`, C);
      if (A.kind !== "r") continue;
      const { s, K, def } = A.P;
      windowed(out.places, B, `bmRow${i}|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, K, bbOf(rowPts(s), 0.06 * UM), (p) => drawRow(p, def, s), { shadow: true, cap: 1280 });
      blob(out, K.O[0], 0, K.O[2] + 0.05, 1, 0.5);
    }
  }
  if (id === 3) {
    const A = planFor(id, t, "baby", C);
    if (A.kind === "b") {
      const { s, K } = A.P;
      windowed(out.places, B, `bmBaby|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, K, bbOf(babyPts(s), 0.06 * UM), (p) => drawBaby(p, s), { shadow: true, cap: 1280 });
      blob(out, K.O[0], 0, K.O[2] + 0.05, BABY_SC * 1.3, 0.45);
    }
    const Pu = puppyAt(id, t), ps: PupS = { hop: Pu.hop, wag: Pu.wag, look: Pu.look, doze: Pu.doze, f };
    const Kp = cardOf(puppySoles(), BEAN_SC * PUPPY_SC, C);
    windowed(out.places, B, `bmPup|${fkey(ps)}`, Kp, bbOf(pupPts(), 0.06 * UM), (p) => drawPuppy(p, ps), { shadow: true, cap: 1024 });
    blob(out, Kp.O[0], 0, Kp.O[2] + 0.05, PUPPY_SC * 1.2, 0.45);
  }
  if (id === 4) {
    for (let i = 0; i < NEURON_N; i++) {
      if (!workerAt(id, t, i).on) continue;
      const A = planFor(id, t, `n${i}`, C);
      if (A.kind !== "w") continue;
      const { s, K } = A.P;
      windowed(out.places, B, `bmWk${i}|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, K, bbOf(workerPts(s), 0.06 * UM), (p) => drawWorker(p, s, i), { shadow: true, cap: 1024 });
      blob(out, K.O[0], 0, K.O[2] + 0.05, WORKER_SC * 1.1, 0.45);
    }
    if (wipeAt(id, t).on) {
      const { s, K } = botPlan(id, t, C);
      windowed(out.places, B, `bmBot|${fkey(s)}`, K, bbOf(botPts(), 0.06 * UM), (p) => drawBot(p, s), { shadow: false, cap: 1024 });
    }
  }
};
