// OWNER: agent c (cast). The supporting characters of "Phantom Buzz" (window cards), built from the earworm FINAL crew kit with the ONE limb
// design (cast_rl_limb rlArm) + the ONE finger-level hand (cast_tn_hand). Every hand is OPEN, a GRIP or a FIST (no point, never one finger);
// arms stay on their own side; nothing at the crotch / lap / hip-front; faces never covered.
//   THE QUEUE (1, 3, 4): 8 generic phone-beans of varied shape + colour (shirts / a hoodie / a dress / a cap / glasses), each with a CHEST
//     POCKET on its LEFT chest holding a phone (its top peeking out). The wave (1): a jolt + its LEFT palm FLAT on its pocket, then (190-218)
//     the phone out at chest height: nothing. Shot 3: all scrolling; shot 4: scrolling, phones back into the pockets 662-686 (loop-safe).
//   THE READER (READER_I): cardigan + round glasses, a red PAPER BOOK open at chest height in both hands; turns a page ON 184; a smug glance.
//   THE WORKER (2): a tiny operator in a mint jumpsuit + a HUGE red headset (round cups, a thin short mic boom at his cheek), standing on a
//     hidden STEP STOOL (WK_STOOL: the console top at his belly, the button at his chest) so his fists land EXACTLY on buttonAt.fists (the arms
//     card sits just in front of the button). stare + drum 218-247, BEG (clasped fists under his chin) 247-288, the whip 313, the wind-up
//     (fists high OUT at his sides) 318-328, THE SLAM 330, the cheer (open palms up + out) 346-372.
//   THE PIGEONS (1, 3, 4): 3 round blue-grey pigeons on PIGEON_L, loop-safe bobs; the thief (pigeon 0) flies per cast.ts pigeonFly and
//     carries the burger off in its FEET (never across BEAN's face).
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place, Stage, blob } from "../bridge/cast";
import { V3, FPS, BZ_PAL, WORKER_SC, PIGEON_L, STOP, QUEUE_N, READER_I, workerSoles, queueSoles, ctrlAt, queueAt, buzzAt, cyc } from "./story";
import { buttonAt } from "./body";
import { CamB, cardOf, unitW, nearer, cardDist, Card } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, face, Expr, glow } from "./cast_kit";
import { UM, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, L_UP, L_FORE, mixHand, ArmS, handAng, HandP } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { fkey, sm, arm3, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, bbOf, at } from "./cast_tn_kit";
import { drawPhone, drawBurger } from "./cast_bz_props";
import { pocketC, pocketMouth, POCKET_W } from "./cast_bz_bean";

const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));

// ======================================================================================================================
// THE CREW KIT (earworm FINAL)
// ======================================================================================================================
const HEAD_A = 0.235 * UM;
const MOUTH_C = "#5a1424";
type Look = { skin: string; pants: string; pantsDk: string; shoe: string; shoeDk: string; cloth: string; clothDk: string; cuff: string; sleeveK: number };
const legsTo = (pelvis: P2, ax: [number, number], lift: [number, number] = [0, 0]): [LegS, LegS] => {
  const mk = (sd: number, x: number, up: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + x * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1, ax[0], lift[0]), mk(1, ax[1], lift[1])];
};
const shoe = (p: Pen, A: P2, sd: number, col: string, dk: string) => local(p, A[0], A[1] + SHOE_DY, 0, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});
const headShape = (p: Pen, a: number, skin: string, lt: number, seed: number, ears = true) => {
  if (ears) for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  return hp;
};
const torsoPts = (tc: P2, w = 1.04, seed = 61) => blobPts(tc[0], tc[1], { a: TORSO_RX * w, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
const dress = (A: ArmX, L: Look): ArmX => ({ ...A, skin: L.skin, cloth: L.cloth, stripe: L.cuff, sleeveK: L.sleeveK });
/** the depth at which a hand reaching the card point P from shoulder S is comfortably in reach (the screen point stays exact) */
const reachZ = (J: Proj, S: P2, P: P2, zWant: number, Lr: number, zMin = -0.3 * UM, zMax = 0.5 * UM): number => {
  const ok = (z: number) => { const Q = J.un(P, z); return Math.hypot(Q[0] - S[0], Q[1] - S[1], Q[2]) <= 0.94 * Lr; };
  const z = Math.max(zMin, Math.min(zMax, zWant));
  if (ok(z)) return z;
  for (let i = 1; i <= 12; i++) { const zz = z * (1 - i / 12); if (ok(zz)) return zz; }
  return 0;
};
/** the arms card: the body card moved (homothety about the lens) so its plane passes dzFront m in front of world point X */
const armsCardFor = (K: Card, C: V3, X: V3 | null, dzFront: number): Card => {
  const dK = cardDist(K, C);
  if (!X) return nearer(K, C, 0.015);
  const n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], dX = n[0] * (C[0] - X[0]) + n[2] * (C[2] - X[2]) - dzFront;
  return nearer(K, C, Math.max(0.015, dK - dX));
};
type CMouth = "flat" | "o" | "smile" | "wobble" | "pressed" | "grin" | "smirk";
/** every crew mouth (head-local; u = a / 50): never a tongue */
const crewMouth = (p: Pen, kind: CMouth, mx: number, my: number, u: number, ph = 0) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (kind) {
    case "flat": p.stroke([[mx - 8 * u, my + 1.5 * u], [mx + 8 * u, my + 1.5 * u]], 3.6 * u, INK); break;
    case "o": p.ell(mx, my + 2 * u, 4.2 * u, 5.4 * u, MOUTH_C, 2.8 * u); break;
    case "smile": p.stroke(thru([mx - 10 * u, my - 1 * u], [mx, my + 5 * u], [mx + 10 * u, my - 1 * u], 8), 3.4 * u, INK); break;
    case "smirk": p.stroke(thru([mx - 8 * u, my + 2 * u], [mx + 2 * u, my + 3 * u], [mx + 10 * u, my - 2 * u], 8), 3.4 * u, INK); break;
    case "grin": {
      // a wide open grin: dark mouth, a white top-teeth band (no tongue)
      const m = thru([mx - 12 * u, my - 1 * u], [mx, my + 10 * u], [mx + 12 * u, my - 1 * u], 14);
      p.poly(m, MOUTH_C, 0); p.clip(m, () => p.poly(rrect(mx - 13 * u, my - 3 * u, mx + 13 * u, my + 2.5 * u, 1.5 * u), WHITE, 0)); p.poly(m, null, 2.8 * u); break;
    }
    case "wobble": { const s: P2[] = []; for (let i = 0; i <= 12; i++) s.push([mx - 10 * u + i * 1.65 * u, my + 2 * u + 1.6 * u * Math.sin(i * 1.6 + ph * 0.9) - 3 * u * Math.sin((i / 12) * Math.PI)]); p.stroke(s, 3.4 * u, INK); break; }
    case "pressed": p.stroke(thru([mx - 9 * u, my + 2 * u], [mx, my + 1 * u], [mx + 9 * u, my + 2.5 * u], 8), 3.6 * u, INK); break;
  }
};
const sweatDrops = (p: Pen, a: number, k: number, ph: number) => {
  if (k < 0.05) return;
  const D: [number, number, number][] = ph ? [[-1.12, -0.55, -0.5], [1.15, -0.4, 0.5]] : [[-1.2, -0.35, -0.7], [1.2, -0.6, 0.6]];
  for (const [x, y, r] of D) local(p, x * a, y * a, r, () => { p.poly([[0, -14], [8, 3], [0, 11], [-8, 3]], "#bfe8ff", 3.2); p.ell(-2, 2, 2, 3, rgba(WHITE, 0.9), 0); }, 0.75 * k);
};
const armPts = (L: ArmS[]): P2[] => {
  const pts: P2[] = [];
  for (const A of L) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] - 0.19 * UM, A.W[1] - 0.22 * UM], [A.W[0] + 0.19 * UM, A.W[1] + 0.19 * UM]);
  return pts;
};
/** the in-hand phone (hand-local; clipped above the pocket mouth line clipY (card units) while it slides out / in) */
const phoneIn = (tw: number, screen: "dark" | "feed", scroll: number, glowK: number, clipY?: number): Pick<ArmX, "under" | "over"> => {
  const draw = (p: Pen, A?: ArmS) => {
    const L = { tw, screen, scroll, glow: glowK };
    if (clipY === undefined || !A) { drawPhone(p, L); return; }
    const an = handAng(A), c = Math.cos(an), s = Math.sin(an), k = A.hk ?? 1, W: P2 = [A.W[0], A.W[1]];
    const toL = (q: P2): P2 => { const dx = (q[0] - W[0]) / k, dy = (q[1] - W[1]) / k; return [dx * c + dy * s, -dx * s + dy * c]; };
    p.clip([toL([W[0] - 600, clipY - 900]), toL([W[0] + 600, clipY - 900]), toL([W[0] + 600, clipY]), toL([W[0] - 600, clipY])], () => drawPhone(p, L));
  };
  return tw > Math.PI / 2 ? { over: draw } : { under: draw };
};

// ======================================================================================================================
// THE QUEUE + THE READER
// ======================================================================================================================
type Hair = "short" | "bun" | "cap" | "curly" | "bald" | "hood" | "bob" | "side";
type QLook = Look & { hair: Hair; hairCol: string; glasses: boolean; w: number; sc: number; dress?: boolean; seed: number };
const L0 = { pants: "#3a3a4a", pantsDk: "#22222e", shoe: "#5a3424", shoeDk: "#2e1a12", sleeveK: 0.42 };
const QLOOKS: QLook[] = [
  { ...L0, skin: "#ffd2ae", cloth: "#ff8a5a", clothDk: "#c85a34", cuff: "#c85a34", hair: "short", hairCol: "#3a2418", glasses: false, w: 1.0, sc: 1.0, seed: 11 },
  { ...L0, skin: "#e8b08a", cloth: "#8ac0a0", clothDk: "#5a8a70", cuff: "#5a8a70", hair: "bun", hairCol: "#1a1210", glasses: false, w: 0.95, sc: 0.95, seed: 12, pants: "#5a4a3a", pantsDk: "#3a2e24" },
  { ...L0, skin: "#c88a64", cloth: "#b88aff", clothDk: "#7a5ac8", cuff: "#7a5ac8", hair: "cap", hairCol: "#2a1a12", glasses: false, w: 1.1, sc: 1.03, seed: 13, shoe: "#ffffff", shoeDk: "#c8c8d0" },
  { ...L0, skin: "#ffe0c4", cloth: "#ffd23a", clothDk: "#c89a1a", cuff: "#c89a1a", hair: "bob", hairCol: "#c86a2a", glasses: true, w: 0.92, sc: 0.93, seed: 14, dress: true, shoe: "#c8402a", shoeDk: "#7a2418" },
  { ...L0, skin: "#8a5a3e", cloth: "#5a7ad8", clothDk: "#3a52a0", cuff: "#3a52a0", hair: "curly", hairCol: "#1a1210", glasses: false, w: 1.04, sc: 1.02, seed: 15 },
  { ...L0, skin: "#ffd2ae", cloth: "#ff6aa8", clothDk: "#c8407a", cuff: "#c8407a", hair: "hood", hairCol: "#c8407a", glasses: false, w: 1.08, sc: 0.98, seed: 16, sleeveK: 0.97 },
  { ...L0, skin: "#f0c09a", cloth: "#7cc04a", clothDk: "#4a8a2a", cuff: "#4a8a2a", hair: "bald", hairCol: "#8a8a8a", glasses: true, w: 1.12, sc: 1.0, seed: 17 },
  { ...L0, skin: "#d89a74", cloth: "#e8a050", clothDk: "#b06a24", cuff: "#b06a24", hair: "side", hairCol: "#4a2a1a", glasses: false, w: 0.98, sc: 0.97, seed: 18 },
];
const READER: QLook = { ...L0, skin: "#ffd8b8", cloth: BZ_PAL.cardigan, clothDk: "#8a6430", cuff: "#8a6430", hair: "side", hairCol: "#d8d0c8", glasses: true, w: 1.02, sc: 0.98, seed: 19, sleeveK: 0.97, pants: "#5a4a3a", pantsDk: "#3a2e24" };
const qLook = (i: number) => (i === READER_I ? READER : QLOOKS[(i - 1) % QLOOKS.length]);

type QS = {
  i: number; pelvis: P2; lean: number; armR: ArmX; armL: ArmX; e: Expr; m: CMouth; look: P2; tilt: number; hop: number; hairUp: number;
  pocketPhone: number; book: number; page: number; ph: number; glowK: number;
};
/** the reader's book centre (card units: chest height) */
const bookC = (pelvis: P2, lean: number): P2 => { const B = bodyPts(pelvis, lean); return [B.torso[0], B.torso[1] + 0.01 * UM]; };
/** the page turn ON 184: 0 -> 1 over 181-189 (a page lifts off the right half and lands on the left) */
const pageU = (f: number) => sm((f - 181) / 8);
const qState = (id: number, t: number, i: number, J: Proj): QS => {
  const f = t * FPS, Q = queueAt(id, t, i), rd = i === READER_I;
  const hop = Q.flinch, lean = 0.012 * Q.sway - 0.03 * Q.flinch, pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.012 * UM * hop], B = bodyPts(pelvis, lean);
  const rest = (sd: -1 | 1): ArmX => { const S = sd < 0 ? B.shR : B.shL; return arm3(J, S, [S[0] + sd * 0.09 * UM, S[1] + 0.4 * UM, 0.07 * UM], [sd, 0.2, -0.3], handP("rest", sd, false), { ex: -sd * 0.15 }); };
  const ph = Math.floor(f / 2) % 2;
  if (rd) {
    // THE BOOK at chest height, both hands gripping its outer edges (each hand on its own side)
    const bc = bookC(pelvis, lean), grab = (sd: -1 | 1) => armOnto(J, sd < 0 ? B.shR : B.shL, [bc[0] + sd * 0.17 * UM, bc[1] + 0.02 * UM], 0.2 * UM, [0, -PALM_C], sd * 0.35, handP("grip", sd, false), [sd, 0.45, -0.3]);
    const smug = Q.smug;
    return {
      i, pelvis, lean, armR: grab(-1), armL: grab(1), e: smug > 0.5 ? "smug" : "read", m: smug > 0.5 ? "smirk" : "pressed", look: smug > 0.5 ? [-0.75, -0.1] : [0, 0.75],
      tilt: 0.04 - 0.08 * smug, hop: 0, hairUp: 0, pocketPhone: 0, book: 1, page: id === 1 ? pageU(f) : 0, ph, glowK: 0,
    };
  }
  const restR = rest(-1), restL = rest(1);
  // the slap: the LEFT palm FLAT on its own chest pocket (fingers toward its centre line, the elbow OUT)
  const pc = pocketC(pelvis, lean), mo = pocketMouth(pelvis, lean);
  const slapL = armOnto(J, B.shL, [pc[0] + 0.004 * UM, pc[1] + 0.004 * UM], 0.09 * UM, [0, -PALM_C], -1.0, handP("flat", 1, false), [1, 0.35, -0.3]);
  const grabL = armOnto(J, B.shL, [mo[0] + 0.006 * UM, mo[1] + 0.012 * UM], 0.08 * UM, [0, -PALM_C - 0.02 * UM], -2.7, mixHand(handP("flat", 1, false), handP("grip", 1, false), 0.75), [1, 0.3, -0.3]);
  const holdL = arm3(J, B.shL, [B.shL[0] + 0.02 * UM, B.shL[1] + 0.09 * UM, 0.27 * UM], [1, 0.45, -0.35], handP("grip", 1, false), { ha: -0.28 });
  const fling = arm3(J, B.shR, [B.shR[0] - 0.2 * UM, B.shR[1] + 0.08 * UM, 0.12 * UM], [-1, 0.55, -0.3], { ...handP("flat", -1, true), pt: 0.35 }, { ha: -0.6 });
  // the phone: pocket -> grab (u 0..0.45) -> hold (0.45..1)
  const u = Q.scroll;
  let L = u < 0.45 ? mixArmS(restL, grabL, sm(u / 0.45)) : mixArmS(grabL, holdL, sm((u - 0.45) / 0.55));
  L = mixArmS(L, slapL, Q.slap);
  const inHand = u > 0.4;
  if (inHand) L = { ...L, ...phoneIn(0, id === 1 ? "dark" : "feed", id === 1 ? 0 : cyc(f, 2), id === 3 ? 0.8 : 0.3, u < 0.62 ? mo[1] : undefined) };
  const R = mixArmS(restR, fling, 0.8 * Q.flinch);
  let e: Expr = "fine", m: CMouth = "flat", look: P2 = [0, 0.1];
  if (u > 0.5) { e = id === 1 ? "puzzled" : "gamer"; m = id === 1 ? "wobble" : "flat"; look = [0.55, 0.45]; }
  if (Q.flinch > 0.25) { e = "startle"; m = "o"; look = [0.3, 0.6]; }
  else if (Q.slap > 0.5) { e = "suspect"; m = "pressed"; look = [0.45, 0.75]; }
  return {
    i, pelvis, lean, armR: R, armL: L, e, m, look, tilt: 0.03 * Q.sway + (i % 2 ? 0.03 : -0.03), hop, hairUp: Q.flinch, pocketPhone: inHand ? 0 : 1, book: 0, page: 0, ph,
    glowK: inHand && id !== 1 ? 0.6 : 0,
  };
};
const drawBook = (p: Pen, c: P2, pu: number) => local(p, c[0], c[1], 0, () => {
  const w = 0.17 * UM, h = 0.23 * UM; // (QA A5) a big hardback: >= 3 % of the frame in C1queue
  // the open book seen from the back: pages peek at the top edge, the red cover (two boards) + the spine ridge
  p.poly([[-w, -h / 2 + 4], [0, -h / 2 - 6], [w, -h / 2 + 4], [w, h / 2], [0, h / 2 - 8], [-w, h / 2]], BZ_PAL.page, 4);
  p.poly([[-w - 3, -h / 2 + 14], [0, -h / 2 + 4], [w + 3, -h / 2 + 14], [w + 3, h / 2 + 6], [0, h / 2 - 2], [-w - 3, h / 2 + 6]], BZ_PAL.book, 4.5);
  p.stroke([[0, -h / 2 + 6], [0, h / 2 - 2]], 4, mul(BZ_PAL.book, [0.7, 0.6, 0.6]));
  for (const sd of [-1, 1]) p.stroke([[sd * 0.3 * w, -0.18 * h], [sd * 0.75 * w, -0.2 * h]], 3, rgba("#ffd27a", 0.8));
  // the turning page: rises over the top edge, arcs from right to left
  if (pu > 0.02 && pu < 0.98) {
    const an = Math.PI * pu, x = Math.cos(an) * w, y = -h / 2 - Math.sin(an) * 0.11 * UM;
    p.poly([[0, -h / 2 - 4], [x, y], [x, y + 0.06 * UM * (0.4 + 0.6 * Math.abs(Math.cos(an)))], [0, -h / 2 + 0.05 * UM]], BZ_PAL.page, 3.5);
  }
});
const hairOn = (p: Pen, kind: Hair, col: string, a: number, up: number, ph: number) => {
  const dk = mul(col, [0.75, 0.75, 0.75]);
  const spikes = (n: number) => { for (let j = 0; j < n; j++) { const x = (j / (n - 1) - 0.5) * 1.2 * a; local(p, x, -0.95 * a, (j / (n - 1) - 0.5) * 0.9 + (ph ? 0.05 : -0.05), () => p.poly([[-0.07 * a, 0], [0, -0.3 * a * up], [0.07 * a, 0]], col, 3.5)); } };
  switch (kind) {
    case "short": if (up > 0.1) spikes(5); p.poly(thru([-0.95 * a, -0.25 * a], [0, -1.22 * a], [0.95 * a, -0.25 * a], 14).concat(thru([0.9 * a, -0.4 * a], [0, -0.82 * a], [-0.9 * a, -0.4 * a], 10)), col, 4.5); break;
    case "bun": p.ell(0, -1.2 * a, 0.3 * a, 0.26 * a, col, 4.5); p.poly(thru([-0.97 * a, -0.15 * a], [0, -1.15 * a], [0.97 * a, -0.15 * a], 14).concat(thru([0.92 * a, -0.35 * a], [0.1 * a, -0.75 * a], [-0.92 * a, -0.35 * a], 10)), col, 4.5); break;
    case "cap":
      p.poly(thru([-0.98 * a, -0.42 * a], [0, -1.3 * a], [0.98 * a, -0.42 * a], 16), "#2a6ac8", 5);
      p.poly(thru([-1.02 * a, -0.44 * a], [0, -0.24 * a], [1.02 * a, -0.44 * a], 14).concat(thru([1.02 * a, -0.44 * a], [0, -0.5 * a], [-1.02 * a, -0.44 * a], 14).slice(1)), "#1a4a98", 4.5);
      p.ell(0, -1.3 * a, 0.08 * a, 0.05 * a, "#1a4a98", 3); break;
    case "curly": if (up > 0.1) spikes(4); for (let j = 0; j < 9; j++) { const an = Math.PI * (1.08 + (j / 8) * 0.84); p.ell(Math.cos(an) * 0.88 * a, -0.2 * a + Math.sin(an) * 0.95 * a, 0.26 * a, 0.24 * a, col, 4); } break;
    case "bald": p.ell(-0.3 * a, -0.7 * a, 0.22 * a, 0.1 * a, rgba(WHITE, 0.35), 0, 0, 360, -0.5); for (const sd of [-1, 1]) p.ell(sd * 0.9 * a, -0.2 * a, 0.14 * a, 0.28 * a, col, 4); break;
    case "hood": p.poly(thru([-1.15 * a, 0.5 * a], [0, -1.55 * a], [1.15 * a, 0.5 * a], 18).concat(thru([0.95 * a, 0.3 * a], [0, -1.05 * a], [-0.95 * a, 0.3 * a], 14)), col, 5); break;
    case "bob": p.poly(thru([-1.12 * a, 0.45 * a], [0, -1.28 * a], [1.12 * a, 0.45 * a], 18).concat([[0.98 * a, 0.48 * a], [0.9 * a, -0.3 * a]], thru([0.6 * a, -0.55 * a], [0, -0.75 * a], [-0.6 * a, -0.55 * a], 8), [[-0.9 * a, -0.3 * a], [-0.98 * a, 0.48 * a]]), col, 4.5); break;
    case "side": p.poly(thru([-0.95 * a, -0.2 * a], [-0.2 * a, -1.22 * a], [0.95 * a, -0.3 * a], 14).concat(thru([0.85 * a, -0.5 * a], [-0.3 * a, -0.78 * a], [-0.9 * a, -0.35 * a], 10)), col, 4.5); p.stroke(thru([-0.2 * a, -1.15 * a], [0.2 * a, -0.95 * a], [0.6 * a, -0.75 * a], 8), 3, dk); break;
  }
};
const glasses = (p: Pen, a: number) => {
  for (const sd of [-1, 1]) p.ell(sd * 0.37 * a, -0.05 * a, 0.2 * a, 0.18 * a, rgba("#dff0ff", 0.25), 4);
  p.stroke(thru([-0.17 * a, -0.08 * a], [0, -0.13 * a], [0.17 * a, -0.08 * a], 6), 4, INK);
};
const drawQBean = (p: Pen, s: QS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  const Lk = qLook(s.i), B = bodyPts(s.pelvis, s.lean);
  const legs = legsTo(s.pelvis, [-0.11, 0.1], [0.02 * s.hop, 0.02 * s.hop]);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, Lk.dress ? Lk.skin : Lk.pants, Lk.dress ? mul(Lk.skin, [0.9, 0.8, 0.8]) : Lk.pantsDk); shoe(p, Lg.A, sd, Lk.shoe, Lk.shoeDk); }
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(Lk.skin, [0.92, 0.82, 0.84]), 4.5);
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tp = torsoPts([0, 0], Lk.w, Lk.seed);
    if (Lk.dress) p.poly([[-0.2 * UM * Lk.w, 0.1 * UM], [0.2 * UM * Lk.w, 0.1 * UM], [0.27 * UM, 0.42 * UM], [-0.27 * UM, 0.42 * UM]], Lk.cloth, 4.5);
    p.shadedFill(tp, Lk.cloth, Lk.clothDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => {
      if (s.book) { for (let j = -2; j <= 2; j++) p.stroke([[j * 0.07 * UM, -TORSO_RY], [j * 0.07 * UM, TORSO_RY]], 2.2, rgba(Lk.clothDk, 0.5)); p.stroke([[0.012 * UM, -TORSO_RY], [0.04 * UM, TORSO_RY]], 3, rgba(INK, 0.6)); for (let j = 0; j < 3; j++) p.ell(0.03 * UM, -0.06 * UM + j * 0.09 * UM, 0.012 * UM, 0.012 * UM, "#5a3a1a", 2); }
      else if (Lk.hair === "hood") p.poly(rrect(-0.12 * UM, 0.04 * UM, 0.12 * UM, 0.16 * UM, 0.03 * UM), Lk.clothDk, 3.5);
      else p.stroke(thru([-0.06 * UM, -TORSO_RY + 4], [0, -TORSO_RY + 0.05 * UM], [0.06 * UM, -TORSO_RY + 4], 8), 3.2, rgba(Lk.clothDk, 0.9));
      p.stroke(thru([-TORSO_RX, 0.86 * TORSO_RY], [0, 0.98 * TORSO_RY], [TORSO_RX, 0.86 * TORSO_RY], 12), 3, rgba(Lk.clothDk, 0.6));
    });
    p.poly(tp, null, 5);
  });
  // the CHEST POCKET (its LEFT chest = screen-right) with the phone top peeking out (not on the reader's cardigan)
  if (!s.book) {
    const pc = pocketC(s.pelvis, s.lean), w = POCKET_W, h = 0.1 * UM;
    local(p, pc[0], pc[1], s.lean, () => {
      if (s.pocketPhone > 0.01) { const pw = 0.07 * UM; p.poly(rrect(-pw / 2 + 2, -h / 2 - 0.026 * UM, pw / 2 + 2, -h / 2 + 0.03 * UM, 0.012 * UM), BZ_PAL.phone, 4); }
      const pk: P2[] = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2 - 0.022 * UM], [0, h / 2], [-w / 2, h / 2 - 0.022 * UM]];
      p.poly(pk, mul(Lk.cloth, [0.93, 0.93, 0.93]), 4);
      p.clip(pk, () => p.stroke([[-w / 2, -h / 2 + 0.018 * UM], [w / 2, -h / 2 + 0.018 * UM]], 2.2, rgba(Lk.clothDk, 0.9)));
      p.poly(pk, null, 4);
    });
  }
  if (s.book) drawBook(p, bookC(s.pelvis, s.lean), s.page);
  rlArm(p, dress(s.armR, Lk)); rlArm(p, dress(s.armL, Lk));
  const hc: P2 = [B.head[0], B.head[1] + 0.03 * UM];
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A, u = a / 50;
    if (Lk.hair === "hood") hairOn(p, "hood", Lk.cloth, a, 0, s.ph);
    headShape(p, a, Lk.skin, lt, Lk.seed, Lk.hair !== "hood");
    if (s.glowK > 0.01) glow(p, 0.2 * a, 0.5 * a, 0.7 * a, BZ_PAL.phoneGlow, 0.35 * s.glowK);
    face(p, { e: s.e, look: s.look, k: 1 }, a, Lk.skin, 0, { nose: mul(Lk.skin, [1.0, 0.8, 0.76]), skipMouth: true });
    crewMouth(p, s.m, 0, 0.45 * a, u, s.ph);
    if (Lk.glasses) glasses(p, a);
    if (Lk.hair !== "hood") hairOn(p, Lk.hair, Lk.hairCol, a, s.hairUp, s.ph);
  });
  p.ol = olS;
};

// ======================================================================================================================
// THE WORKER
// ======================================================================================================================
const WK: Look = { skin: "#ffd2ae", pants: BZ_PAL.jumpsuit, pantsDk: BZ_PAL.jumpsuitDk, shoe: "#5a3424", shoeDk: "#2e1a12", cloth: BZ_PAL.jumpsuit, clothDk: BZ_PAL.jumpsuitDk, cuff: BZ_PAL.jumpsuitDk, sleeveK: 0.97 };
const W_SC = BEAN_SC * WORKER_SC;
const W_LEN: [number, number] = [L_UP, L_FORE];
/** (contract note) the worker stands on a hidden STEP STOOL behind the console: his soles WK_STOOL m above workerSoles */
export const WK_STOOL = 0.22; // (QA A3) lower: the button cap sits at his CHEST, so the slam lands overhead-to-chest, never at his hips
const wkSoles = (id: number, t: number): V3 => at(workerSoles(id, t), 0, WK_STOOL, 0);
type WkS = { pelvis: P2; lean: number; armR: ArmX; armL: ArmX; e: Expr; m: CMouth; look: P2; tilt: number; sweat: number; ph: number; hop: number; reach: number };
const wkHeadOf = (pelvis: P2, lean: number): P2 => { const B = bodyPts(pelvis, lean); return [B.head[0], B.head[1] + 0.03 * UM]; };
const workerState = (id: number, t: number, J: Proj): WkS => {
  const f = t * FPS, K = ctrlAt(id, t), Bt = buttonAt(id, t), ph = Math.floor(f / 2) % 2;
  const hop = 0.03 * K.wind + 0.02 * bump(f, 344, 10);
  const lean = 0.05 * K.beg - 0.04 * K.wind + 0.06 * K.slam;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM + 0.02 * UM * K.slam];
  const B = bodyPts(pelvis, lean), hc = wkHeadOf(pelvis, lean);
  const sideS = (sd: -1 | 1) => (sd < 0 ? B.shR : B.shL);
  // the console top (card units) under his hands
  const top = J.pr(J.w3(at(workerSoles(id, t), 0, 0.82, 0.2)));
  // DRUM: both hands resting on the console top in front of him, the fingers tapping (two drawings: alternate hands lift)
  const drum = (sd: -1 | 1): ArmX => {
    const S = sideS(sd), up = (ph ? sd > 0 : sd < 0) ? 1 : 0;
    const H: HandP = mixHand(handP("rest", sd, false), handP("flat", sd, false), up ? 0.2 : 0.75);
    return armOnto(J, S, [S[0] + sd * 0.13 * UM, top[1] - 0.03 * UM], 0.22 * UM, [0, -PALM_C], sd * 1.9, H, [sd, 0.3, -0.4], {}, W_LEN);
  };
  // BEG: both fists clasped together under his chin (never over his face)
  const beg = (sd: -1 | 1): ArmX => arm3(J, sideS(sd), [hc[0] + sd * 0.085 * UM, hc[1] + 0.22 * UM, 0.24 * UM], [sd, 0.6, -0.2], handP("fist", sd, false), { ha: -sd * 0.55 }, W_LEN);
  // WIND: both fists high, OUT at his sides above his shoulders
  const wind = (sd: -1 | 1): ArmX => { const S = sideS(sd); return arm3(J, S, [S[0] + sd * 0.27 * UM, S[1] - 0.32 * UM, 0.08 * UM], [sd, 0.2, -0.5], handP("fist", sd, false), { ha: sd * 0.35 }, W_LEN); };
  // SLAM: the fists ON buttonAt.fists (screen-exact; reached at a comfortable depth; the arms card sits in front of the button)
  const slam = (sd: -1 | 1): ArmX => {
    const S = sideS(sd), g3 = J.w3(Bt.fists[sd < 0 ? 0 : 1]), gp = J.pr(g3), z = reachZ(J, S, gp, g3[2], W_LEN[0] + W_LEN[1]);
    return armOnto(J, S, gp, z, [0, -PALM_C], sd * 2.75, handP("fist", sd, false), [sd, 0.4, -0.4], {}, W_LEN);
  };
  // CHEER: both open palms UP and OUT at his sides, fingers together
  const cheer = (sd: -1 | 1): ArmX => { const S = sideS(sd), w = Math.sin(f * 0.6) * 0.02; return arm3(J, S, [S[0] + sd * 0.3 * UM, S[1] - (0.24 + w) * UM, 0.1 * UM], [sd, 0.3, -0.4], { ...handP("open", sd, true), pt: 0.3 }, { ha: sd * 0.45 }, W_LEN); };
  const arm = (sd: -1 | 1): ArmX => {
    let A = mixArmS(drum(sd), beg(sd), K.beg);
    if (f >= 313) A = mixArmS(drum(sd), wind(sd), ramp(f, 318, 7));
    if (f >= 326) {
      // the slam path bows OUT at his side (never across his face): via an outside waypoint
      const u = ramp(f, 327.5, 2.5), Wv = wind(sd), Sl = slam(sd), S = sideS(sd);
      const Wo: [number, number, number] = [S[0] + sd * 0.34 * UM, (Wv.W3![1] + Sl.W3![1]) / 2, (Wv.W3![2] + Sl.W3![2]) / 2];
      const midO = arm3(J, S, Wo, [sd, 0.15, -0.4], handP("fist", sd, false), { ha: sd * 1.6 }, W_LEN);
      A = u < 0.5 ? mixArmS(Wv, midO, sm(u * 2)) : mixArmS(midO, Sl, sm(u * 2 - 1));
    }
    if (f >= 338) A = mixArmS(slam(sd), cheer(sd), ramp(f, 346, 8));
    return A;
  };
  let e: Expr = "gulp", m: CMouth = "wobble", look: P2 = [-0.75, -0.7];
  if (K.beg > 0.4) { e = "worry"; m = "wobble"; look = [-0.7, -0.75]; }
  if (f >= 290) { e = "worry"; m = "pressed"; look = [-0.75, -0.6]; }
  if (f >= 313) { e = "startle"; m = "o"; look = [-0.95, -0.35]; }
  if (f >= 318) { e = "determined"; m = "pressed"; look = [0, 0.6]; }
  if (f >= 329) { e = "blast"; m = "o"; look = [0, 0.7]; }
  if (f >= 334) { e = "eureka"; m = "o"; look = [-0.75, -0.7]; }
  if (f >= 346) { e = "jolly"; m = "grin"; look = [0, -0.5]; }
  return {
    pelvis, lean, armR: arm(-1), armL: arm(1), e, m, look, tilt: f >= 313 && f < 318 ? -0.12 * ramp(f, 313, 3) : 0.04 * K.beg, sweat: K.sweat, ph, hop,
    reach: f >= 326 && f < 352 ? 1 : 0,
  };
};
const drawWorker = (p: Pen, s: WkS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  const legs = legsTo(s.pelvis, [-0.11, 0.1], [s.hop, s.hop]);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, WK.pants, WK.pantsDk); shoe(p, Lg.A, sd, WK.shoe, WK.shoeDk); }
  const B = bodyPts(s.pelvis, s.lean);
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(WK.skin, [0.92, 0.82, 0.84]), 4.5);
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tp = torsoPts([0, 0], 1.06, 41);
    p.shadedFill(tp, WK.cloth, WK.clothDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => {
      // the jumpsuit: a zip down the middle, a chest pocket with a pen, a belt
      p.stroke([[0, -TORSO_RY], [0, TORSO_RY]], 3.4, rgba(WK.clothDk, 0.95));
      p.ell(0, -TORSO_RY + 0.09 * UM, 0.012 * UM, 0.018 * UM, "#c8c8d0", 2.5);
      p.poly(rrect(0.05 * UM, -0.08 * UM, 0.15 * UM, 0.02 * UM, 4), mul(WK.cloth, [0.92, 0.92, 0.92]), 3.5);
      p.stroke([[0.08 * UM, -0.1 * UM], [0.08 * UM, -0.05 * UM]], 0.012 * UM, "#3a5ad8");
      p.poly(rrect(-TORSO_RX, 0.2 * UM, TORSO_RX, 0.25 * UM, 0), WK.clothDk, 3);
    });
    p.poly(tp, null, 5);
    for (const sd of [-1, 1]) p.poly([[sd * 0.004 * UM, -TORSO_RY + 0.07 * UM], [sd * 0.08 * UM, -TORSO_RY], [sd * 0.095 * UM, -TORSO_RY + 0.04 * UM], [sd * 0.035 * UM, -TORSO_RY + 0.1 * UM]], mul(WK.cloth, [1.05, 1.03, 1.02]), 4);
  });
  const hc = wkHeadOf(s.pelvis, s.lean);
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A, u = a / 50;
    // THE HEADSET band over the head top (drawn behind the head)
    const band = thru([-1.02 * a, -0.05 * a], [0, -1.32 * a], [1.02 * a, -0.05 * a], 18);
    p.stroke(band, 0.16 * a + 10, INK); p.stroke(band, 0.16 * a, BZ_PAL.headset);
    headShape(p, a, WK.skin, lt, 41, false);
    face(p, { e: s.e, look: s.look, k: 1 }, a, WK.skin, 0, { nose: mul(WK.skin, [1.0, 0.78, 0.74]), skipMouth: true });
    crewMouth(p, s.m, 0, 0.45 * a, u, s.ph);
    p.poly(thru([-0.5 * a, -0.86 * a], [0, -1.08 * a], [0.5 * a, -0.86 * a], 10).concat(thru([0.4 * a, -0.78 * a], [0, -0.9 * a], [-0.4 * a, -0.78 * a], 8)), "#5a3a24", 4);
    // THE HUGE CUPS + the thin short mic boom from his LEFT cup (screen-right) to his cheek
    for (const sd of [-1, 1]) { p.ell(sd * 1.02 * a, 0.02 * a, 0.3 * a, 0.36 * a, BZ_PAL.headset, 5); p.ell(sd * 1.02 * a, 0.02 * a, 0.17 * a, 0.22 * a, BZ_PAL.headsetDk, 3); p.ell(sd * 1.02 * a - 0.1 * a, -0.14 * a, 0.08 * a, 0.05 * a, rgba(WHITE, 0.5), 0, 0, 360, -0.5); }
    const boom = thru([1.0 * a, 0.25 * a], [0.85 * a, 0.5 * a], [0.58 * a, 0.56 * a], 8);
    p.stroke(boom, 0.035 * a + 8, INK); p.stroke(boom, 0.035 * a, "#3a3a44");
    p.ell(0.55 * a, 0.56 * a, 0.07 * a, 0.06 * a, "#2a2a34", 3.5);
    sweatDrops(p, a, s.sweat, s.ph);
  });
  p.ol = olS;
};
const drawWorkerArms = (p: Pen, s: WkS) => { const olS = p.ol; p.ol = 5; rlArm(p, dress(s.armL, WK)); rlArm(p, dress(s.armR, WK)); p.ol = olS; };

// ======================================================================================================================
// THE PIGEONS
// ======================================================================================================================
export type PigeonFly = { pos: V3; dir: number; flap: boolean; burger: V3 | null };
/** pigeon card scale (big units: crisp); PU card units per metre; the card origin = the feet (perched) / the body bottom (flying) */
const PG_S = 0.3, PU = 1 / (0.00216 * PG_S), PG_BODY = 0.11;
const drawPigeon = (p: Pen, dir: number, bob: number, look: number, fly: number, ph: number) => {
  const olS = p.ol; p.ol = 4.5;
  const r = 0.085 * PU, cy = 975 - PG_BODY * PU, g = p.g;
  g.save(); g.translate(300, cy); g.scale(dir, 1);
  if (fly < 0.5) for (const x of [-0.25, 0.2]) { p.stroke([[x * r, 0.8 * r], [x * r, 1.25 * r]], 5, "#e8743a"); p.stroke([[x * r - 8, 1.28 * r], [x * r + 10, 1.28 * r]], 5, "#e8743a"); }
  // the tail, the body, the wing
  p.poly([[0.7 * r, 0.1 * r], [1.55 * r, 0.25 * r], [1.5 * r, 0.55 * r], [0.7 * r, 0.5 * r]], BZ_PAL.pigeonDk, 4);
  p.ell(0, 0.2 * r, 1.0 * r, 0.78 * r, BZ_PAL.pigeon, 4.5);
  p.ell(-0.25 * r, 0.45 * r, 0.6 * r, 0.32 * r, rgba(WHITE, 0.2), 0);
  if (fly < 0.5) { p.ell(0.25 * r, 0.12 * r, 0.62 * r, 0.42 * r, BZ_PAL.pigeonDk, 3.5); for (const j of [0, 1]) p.stroke([[0.15 * r + j * 0.25 * r, 0.3 * r], [0.35 * r + j * 0.25 * r, 0.42 * r]], 3, rgba(INK, 0.5)); }
  else {
    const up = ph ? 1 : -0.6;
    p.poly([[-0.2 * r, -0.1 * r], [0.5 * r, -0.05 * r], [0.9 * r, -1.1 * r * up], [0.1 * r, -0.9 * r * up]], BZ_PAL.pigeonDk, 4);
    for (const j of [0, 1, 2]) p.stroke([[0.15 * r + j * 0.22 * r, -0.08 * r], [0.25 * r + j * 0.25 * r, -0.85 * r * up]], 2.5, rgba(INK, 0.4));
  }
  // the head + the green-purple neck sheen + the beak + the eye
  const hx = -0.78 * r + look * 0.06 * r, hy = -0.45 * r + bob * 0.12 * r;
  p.ell(hx + 0.22 * r, hy + 0.35 * r, 0.32 * r, 0.3 * r, BZ_PAL.pigeonNeck, 3.5);
  p.ell(hx + 0.26 * r, hy + 0.42 * r, 0.18 * r, 0.12 * r, rgba("#b07ad8", 0.7), 0);
  p.ell(hx, hy, 0.38 * r, 0.36 * r, BZ_PAL.pigeon, 4.5);
  p.poly([[hx - 0.32 * r, hy - 0.04 * r], [hx - 0.62 * r, hy + 0.06 * r], [hx - 0.32 * r, hy + 0.13 * r]], BZ_PAL.beak, 3.5);
  p.ell(hx - 0.12 * r, hy - 0.08 * r, 0.1 * r, 0.1 * r, "#ff9a3a", 3); p.dot(hx - 0.14 * r, hy - 0.08 * r, 0.05 * r, INK); p.dot(hx - 0.16 * r, hy - 0.11 * r, 0.018 * r, WHITE);
  g.restore();
  p.ol = olS;
};
/** the burger hanging in the thief's feet (the burger centre 0.06 m behind + 0.12 m below the body centre: cast.ts pigeonFly) */
const drawCarried = (p: Pen, dir: number) => {
  const bx = 300 + dir * 0.06 * PU, by = 975 - PG_BODY * PU + 0.12 * PU, g = p.g;
  for (const x of [-0.02, 0.02]) p.stroke([[300 + x * PU, 975 - PG_BODY * PU + 0.06 * PU], [bx + x * PU, by - 0.05 * PU]], 5, "#e8743a");
  g.save(); g.translate(bx, by); g.scale(PU / UM, PU / UM); drawBurger(p, 1, 0); g.restore();
};
export const pigeonCards = (P: Place[], B: CamB, id: number, t: number, C: V3, fly: PigeonFly | null) => {
  const f = t * FPS, Bz = buzzAt(id, t), ph = Math.floor(f / 3) % 2;
  for (let j = 0; j < PIGEON_L.length; j++) {
    const fl = j === 0 ? fly : null;
    const O: V3 = fl ? [fl.pos[0], fl.pos[1] - PG_BODY, fl.pos[2]] : at(STOP, ...PIGEON_L[j]);
    const K = cardOf(O, PG_S, C);
    // dir +1 = the head toward screen-left (the drawing's default); perched pigeons face BEAN (screen-left) except the middle one
    const dir = fl ? (fl.dir < 0 ? 1 : -1) : j === 2 ? -1 : 1;
    const bob = fl ? 0 : Math.sin(2 * Math.PI * cyc(f, 2) + j * 1.7) > 0.5 ? 1 : 0;
    const look = id === 4 && Bz.phantom > 0.2 ? 1 : 0;
    const carry = !!(fl && fl.burger);
    const r = 0.085 * PU, bb: [number, number, number, number] = [300 - 1.9 * r, 975 - PG_BODY * PU - 1.5 * r, 300 + 1.9 * r, 975 + (carry ? 0.1 * PU : 0.02 * PU)];
    windowed(P, B, `pigeon|${j}|${fkey({ dir, bob, look, fly: fl ? 1 : 0, ph: fl ? ph : 0, carry })}`, K, bb, (p) => { drawPigeon(p, dir, bob, look, fl ? 1 : 0, ph); if (carry) drawCarried(p, dir); }, { cap: 512 });
  }
};

// ======================================================================================================================
// exports
// ======================================================================================================================
/** the head centre (world) of a supporting character */
export const bzCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "worker") { const O = wkSoles(id, t), C: V3 = [O[0], O[1] + 1.2, O[2] + 3], K = cardOf(O, W_SC, C), J = projector(K, C), s = workerState(id, t, J); return unitW(K, wkHeadOf(s.pelvis, s.lean)); }
  if (who === "pigeon") return at(STOP, PIGEON_L[0][0], PIGEON_L[0][1] + 0.13, PIGEON_L[0][2]);
  const i = Number(who.replace("queue", "")) || 1, Lk = qLook(i), O = queueSoles(id, t, i);
  const C: V3 = [O[0], O[1] + 1.3, O[2] + 4], K = cardOf(O, BEAN_SC * Lk.sc, C), J = projector(K, C), s = qState(id, t, i, J), Bp = bodyPts(s.pelvis, s.lean);
  return unitW(K, [Bp.head[0], Bp.head[1] + 0.03 * UM]);
};
/** (fx) queue bean i's chest pocket (world) */
export const qPocketAt = (id: number, t: number, i: number): V3 => {
  const Lk = qLook(i), O = queueSoles(id, t, i), C: V3 = [O[0], O[1] + 1.3, O[2] + 4], K = cardOf(O, BEAN_SC * Lk.sc, C), J = projector(K, C), s = qState(id, t, i, J);
  return unitW(K, pocketC(s.pelvis, s.lean));
};
/** (QA) shot 1: the first frame the queue is drawn (C1felt still holds; the pull-back to C1queue starts here) */
export const QUEUE_FROM = 98;
export const bzChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  const P = out.places, lt = -2.3, f = t * FPS;
  if (id === 2) {
    const O = wkSoles(id, t), K = cardOf(O, W_SC, C), J = projector(K, C), s = workerState(id, t, J);
    const hc = wkHeadOf(s.pelvis, s.lean), a = HEAD_A;
    const pts: P2[] = [[hc[0], hc[1] - 1.55 * a], [hc[0] - 1.45 * a, hc[1]], [hc[0] + 1.45 * a, hc[1]], [300 - 0.42 * UM, 1000], [300 + 0.42 * UM, 1000]];
    windowed(P, B, `bzWorker|${fkey({ ...s, armR: 0, armL: 0 })}`, K, bbOf(pts, 0.08 * UM), (p) => drawWorker(p, s, lt), { shadow: false, cap: 1280 });
    // the arms card: just in front of the console top / the button (the hands land ON the console + the cap)
    const Ka = armsCardFor(K, C, s.reach ? buttonAt(id, t).C : at(workerSoles(id, t), 0, 0.8, 0.18), 0.06);
    windowed(P, B, `bzWorkerArms|${fkey({ r: armKey(s.armR), l: armKey(s.armL), pv: s.pelvis })}|${Ka.S.toFixed(4)}`, Ka, bbOf(armPts([s.armR, s.armL]), 0.08 * UM), (p) => drawWorkerArms(p, s), { cap: 1024 });
    return;
  }
  if (id !== 1 && id !== 3) return;
  // (QA A4) the queue is drawn only once the pull-back reveals it (shot 1 from 98) + in shot 3; never in shot 4 / the hook / the loop
  if (id === 1 && f < QUEUE_FROM) return;
  for (let i = 1; i < QUEUE_N; i++) {
    const Lk = qLook(i), O = queueSoles(id, t, i), K = cardOf(O, BEAN_SC * Lk.sc, C), J = projector(K, C), s = qState(id, t, i, J);
    const Bp = bodyPts(s.pelvis, s.lean), hc: P2 = [Bp.head[0], Bp.head[1] + 0.03 * UM], a = HEAD_A;
    const pts: P2[] = [[hc[0], hc[1] - 1.7 * a], [hc[0] - 1.4 * a, hc[1]], [hc[0] + 1.4 * a, hc[1]], [300 - 0.36 * UM, 1000], [300 + 0.36 * UM, 1000], ...armPts([s.armR, s.armL])];
    const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), ft: id === 1 ? 0 : Math.round(cyc(f, 2) * 12) });
    windowed(P, B, `bzQ|${i}|${key}`, K, bbOf(pts, 0.06 * UM), (p) => drawQBean(p, s, lt), { shadow: true, cap: 768 });
    blob(out, O[0], O[1], O[2], Lk.sc, 0.6);
  }
};
