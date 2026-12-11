// OWNER: agent c (cast). THE TEST HAND of "Spare Part" (THE MOST IMPORTANT VISUAL: the story.ts header "THE TEST HAND"), built on the ONE
// finger-level hand (cast_tn_hand: the same palm, fingers, thumb, inks and skin shading as every other hand in the short).
//   testHandP(pose, side): the PALM TO THE LENS (tw = PI), fingers up.
//     * THE THREE (index + middle + ring) stay UP TOGETHER as one relaxed block: a gentle even fan (small gaps), a soft natural curl, the
//       middle curled a touch MORE than its neighbours so its tip never stands out above the other two (one even arc of fingertips: never a
//       lone finger in any frame).
//     * THE PINKY curls in toward the palm (pose.pinky: MCP + PIP + DIP per joint, a little toward the ring side).
//     * THE THUMB sweeps ACROSS THE FRONT of the palm (pose.thumb): its tip travels on an arc that bulges toward the lens (never through the
//       palm or the fingers), its base rolls across the thenar pad (opposition: thB), and its two segments are solved by a little 2-bone IK
//       at the hand's EXACT thumb lengths, so the tip lands EXACTLY on the CURRENT pinky tip pad (re-solved every frame: the contact holds
//       while the pinky settles). pose.touch = the tap: both pads press in a hair.
//     * pose.flex = the wrist bends up a little: the hand pitches toward the lens (pt): the palm foreshortens, the fingertips come forward.
//     * pose.tremble = a hair of two-drawing shiver in the fingers' spread before the pop (state, never a per-frame strobe).
//   tendonOver(pose, skin, fa): THE TENDON, hand-local (the wrist at 0,0, fingers toward -y): in the MIDDLE of the wrist, from the heel of the
//     palm down the forearm (fa = the forearm's direction in the hand frame, 0 = up, PI = straight down): two faint wrist creases always (the
//     friend's FLAT wrist = only these), then (pose.tendon > 0) a soft RAISED RIDGE in the skin (a lit side + a shade side + a crisp ink edge,
//     tapered ends, its height = pose.tendon incl. the 1.15 overshoot) + a GLOWING GOLD LINE along its crest (SP_PAL.cord / cordHi /
//     cordGlow: a soft outer glow, a warm core, a hot centre; never a hard neon tube). It reads at phone size in C1hand, C2row and C2friend.
import { Pen, INK } from "../bridge/toon";
import { TestPose, SP_PAL } from "./story";
import { TnHandP, tnHandP, Fj, TN_GEO, tnTip3, pinkyJ, tnProj, tnPalm2, tnHull } from "./cast_tn_hand";
import { ArmS, ARM_W, INK_W, handAng, angOf } from "./cast_rl_limb";
import { P2, rgba, lerp, cl01 } from "./cast_kit";

type V3h = [number, number, number];
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };
const l3 = (a: V3h, b: V3h, u: number): V3h => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const add = (a: V3h, b: V3h): V3h => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sub = (a: V3h, b: V3h): V3h => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const mul = (a: V3h, k: number): V3h => [a[0] * k, a[1] * k, a[2] * k];
const len = (a: V3h) => Math.hypot(a[0], a[1], a[2]);
const nrm = (a: V3h): V3h => mul(a, 1 / (len(a) || 1));
const dot = (a: V3h, b: V3h) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

/** THE THREE up together (canonical: + abduction = toward the little side; + flex = toward the palm = toward the lens in the palm view):
 *  a relaxed even fan, the middle curled a touch more so the three tips sit on one even arc */
export const THREE: [Fj, Fj, Fj] = [[-0.11, 0.1, 0.13, 0.07], [-0.015, 0.2, 0.2, 0.09], [0.085, 0.12, 0.14, 0.07]];
/** the curled pinky at the contact (toward the ring side + deep MCP / PIP: its pad comes forward over the palm) */
export const PINKY: Fj = [-0.3, 0.9, 0.75, 0.3];
/** (QA-A 5) the curled pinky's designed joints (canonical: root, PIP, DIP, tip; -z = the palm side = toward the lens in the palm view) */
export const PK_DES: [V3h, V3h, V3h, V3h] = [[14, -28.25, 1.2], [13.5, -39.4, -2.6], [11.6, -37.2, -8.6], [9.8, -33.4, -11.4]];
/** the thumb base rolled across the thenar pad in opposition (canonical; THUMB_B = [-12.5, -7, -3.2]) */
export const THB_OPP: V3h = [-11.4, -7.8, -5];
/** the thumb's sweep arc control: lifted toward the lens (canonical -z = the palm side) so it travels IN FRONT of the palm + finger roots */
const ARC_LIFT = -9;

/** 2-bone IK (canonical units): the knuckle for base B -> tip T at lengths l1, l2 bending toward `pole`; T clamped to the reach */
const ik = (B: V3h, T: V3h, l1: number, l2: number, pole: V3h): [V3h, V3h] => {
  const D = sub(T, B), d0 = len(D) || 1e-6, d = Math.max(Math.abs(l1 - l2) + 0.5, Math.min(d0, l1 + l2 - 0.05)), u = mul(D, 1 / d0);
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  let b = sub(pole, mul(u, dot(pole, u)));
  b = len(b) > 1e-6 ? nrm(b) : [0, 0, -1];
  return [add(add(B, mul(u, a)), mul(b, h)), add(B, mul(u, d))];
};

/** THE TEST HAND pose (side -1 = a RIGHT hand: BEAN's, the row's, the friend's) for a story TestPose */
export const testHandP = (P: TestPose, side: -1 | 1): TnHandP => {
  const H = tnHandP("open", side, true);
  const k = sm(P.thumb), q = sm(P.pinky), rel = sm(Math.max(P.thumb, P.pinky, 0.35 * P.present));
  // THE THREE: open -> the relaxed even block (+ the tremble: a hair of spread, state-driven)
  for (let j = 0; j < 3; j++) {
    const o = H.fi[j], T = THREE[j];
    H.fi[j] = [lerp(o[0], T[0], rel) + 0.012 * P.tremble * (j - 1), lerp(o[1], T[1], rel), lerp(o[2], T[2], rel), lerp(o[3], T[3], rel)];
  }
  // THE PINKY curls in per joint
  const o4 = H.fi[3];
  H.fi[3] = [lerp(o4[0], PINKY[0], q), lerp(o4[1], PINKY[1], q) - 0.25 * q * cl01(P.flex), lerp(o4[2], PINKY[2], q), lerp(o4[3], PINKY[3], q)];
  // (QA-A 5) THE PINKY hooks IN toward the thumb along a DESIGNED path (explicit joints: the proximal up + a little forward, the tip folded
  // down + in, its pad facing the thumb): its bend reads as a bent little finger in the palm view (never a foreshortened nub)
  { const N = pinkyJ(H); H.pkJ = [0, 1, 2, 3].map((i) => l3(N[i], PK_DES[i], q)) as [V3h, V3h, V3h, V3h]; }
  // THE THUMB: base rolls into opposition; the tip sweeps on a lifted arc onto the CURRENT pinky pad (pads touching), IK at exact lengths
  const B = l3(TN_GEO.THUMB_B as V3h, THB_OPP, k), tip0 = H.thT as V3h;
  const pk = tnTip3(H, 4), towards = nrm(sub(B, pk));
  const gap = (TN_GEO.RAD[3] * 0.86 + TN_GEO.TH_R[2]) * (1.0 - 0.1 * cl01(P.touch));
  const tip1 = add(pk, mul(towards, gap));
  const ctl: V3h = [lerp(tip0[0], tip1[0], 0.5), lerp(tip0[1], tip1[1], 0.5) - 4, Math.min(tip0[2], tip1[2]) + ARC_LIFT];
  const s = 1 - k, tip: V3h = add(add(mul(tip0, s * s), mul(ctl, 2 * s * k)), mul(tip1, k * k));
  H.thB = B;
  if (k > 0.001) { const [M, T] = ik(B, tip, TN_GEO.TH_L[0], TN_GEO.TH_L[1], [0.05, 0.3, -1]); H.thM = M; H.thT = T; }
  // THE FLEX: the hand pitches toward the lens
  H.pt = 0.62 * sm(P.flex);
  H.curl = 0.2 * q;
  // the draw order: the thumb over the palm + THE THREE, the curled pinky over the thumb tip (its whole curl + the pad contact read)
  H.zb = [0, 0, 0, 60 * q, 40];
  return H;
};

/** the tapered ridge outline along a path (hand-local), half-width w(u) */
const ribbon = (pts: P2[], w: (u: number) => number): P2[] => {
  const L: P2[] = [], R: P2[] = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], dl = Math.hypot(dx, dy) || 1;
    const nx = -dy / dl, ny = dx / dl, ww = w(i / (pts.length - 1));
    L.push([pts[i][0] + nx * ww, pts[i][1] + ny * ww]); R.push([pts[i][0] - nx * ww, pts[i][1] - ny * ww]);
  }
  return [...L, ...R.reverse()];
};
const pathOf = (g: CanvasRenderingContext2D, pts: P2[], close = false) => { g.beginPath(); pts.forEach((q, i) => (i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]))); if (close) g.closePath(); };
const fillPoly = (g: CanvasRenderingContext2D, pts: P2[], col: string) => { pathOf(g, pts, true); g.fillStyle = col; g.fill(); };
const strokePath = (g: CanvasRenderingContext2D, pts: P2[], col: string, w: number) => { pathOf(g, pts); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };

/** (QA-A 2/4) THE WRIST + THE TENDON (hand-local, drawn OVER the hand + arm; A = the arm actually drawn: its blended hand, its scale + its
 *  forearm direction, so a blend never mismatches):
 *   1. THE WRIST JOINT: a tapered skin waist from the palm heel (the projected palm outline) into the forearm, inked on both sides: the
 *      silhouette flows heel -> forearm with ONE continuous outline (no stepped notch, no seam).
 *   2. two faint wrist creases across it (the friend's FLAT wrist = only these).
 *   3. (tendon > 0) THE CORD: a thin raised RIDGE in the skin down the MIDDLE of the inner wrist (heel -> the lower third of the forearm),
 *      tapered, lit side + shade side + a soft ink edge, and a GOLD line glowing UNDER the skin along its crest (a soft halo, a warm core, a
 *      hot centre). Its height = pose.tendon (the spring with the overshoot): it rises with a boing. */
/** the wrist frame of a drawn test arm (hand-local): d = down the forearm, n = across, the heel's mid + half width, THE JOINT = the convex
 *  hull of the palm silhouette + the forearm's end (palm heel -> forearm in one smooth taper) */
const wristFrame = (A: ArmS | undefined, fa0: number) => {
  const hk = A?.hk ?? 1, an = A ? handAng(A) : 0, fa = A ? angOf([A.W[0], A.W[1]], [A.E[0], A.E[1]]) - an : fa0;
  const d: P2 = [Math.sin(fa), -Math.cos(fa)], n: P2 = [-d[1], d[0]];
  const o = (s2: number, t2: number): P2 => [d[0] * s2 + n[0] * t2, d[1] * s2 + n[1] * t2];
  let m: P2 = [0, 0], half = 14, hull: P2[] = [], cut: P2[] = [], keep: P2[] = [];
  const hw = ARM_W / 2 / hk, L = 18;
  if (A) {
    const pr = (x: number, y: number): P2 => { const q = tnProj(A.H, [x, y, 0]); return [q[0], q[1]]; };
    const a = pr(-15.6, 0.5), b = pr(15.9, 0.5);
    m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; half = Math.hypot(a[0] - b[0], a[1] - b[1]) / 2;
    hull = tnHull([...tnPalm2(A.H), o(L, hw), o(L, -hw), o(L + 8, hw), o(L + 8, -hw)], 2);
    // the cover's upper edge: a line across the heel just above the palm rim's heel line (below the thumb's base)
    const c0 = pr(-40, -1.2), c1 = pr(40, -1.2), dn: P2 = [d[0] * 200, d[1] * 200];
    cut = [c0, c1, [c1[0] + dn[0], c1[1] + dn[1]], [c0[0] + dn[0], c0[1] + dn[1]]];
    keep = [o(L + 1, -200), o(L + 1, 200), o(-300, 200), o(-300, -200)];
  }
  return { hk, d, n, o, m, half, hull, cut, keep, hw, L };
};
/** (QA-A 2) THE WRIST JOINT, drawn UNDER the test hand (over the forearm): the palm + forearm-end hull, inked (its outer half = the arm's
 *  ink band) + skin: the silhouette flows palm heel -> forearm in ONE continuous outline (no stepped notch at the pinky side) */
export const wristUnder = (skin: string = SP_PAL.skin, fa0 = Math.PI) => (p: Pen, A?: ArmS) => {
  if (!A) return;
  const g = p.g, W = wristFrame(A, fa0);
  g.save(); g.lineJoin = "round";
  // the rim inked only above the forearm's end (its far end lies ON the forearm: skin on skin, no line across the arm)
  g.save(); pathOf(g, W.keep, true); g.clip();
  pathOf(g, W.hull, true); g.strokeStyle = INK; g.lineWidth = (2 * INK_W) / W.hk; g.stroke();
  g.restore();
  fillPoly(g, W.hull, skin);
  g.restore();
};
/** (QA-A 2/4) THE WRIST SEAM COVER + THE CREASES + THE TENDON (hand-local, drawn OVER the hand; A = the arm actually drawn: its blended
 *  hand, scale + forearm direction, so a blend never mismatches). THE CORD: a thin raised RIDGE in the skin down the MIDDLE of the inner
 *  wrist (the heel -> the lower third of the forearm), tapered, lit side + shade side + a soft ink edge, and a GOLD line glowing UNDER the
 *  skin along its crest (a soft halo, a warm core, a hot centre). Its height = pose.tendon (the spring with the overshoot): a boing. */
/** (QA-A 1/12) the lineup's raised test hands are drawn this much bigger than life (cartoon emphasis: the cord reads at phone size) */
export const ROW_HK = 1.65;
export const tendonOver = (P: TestPose, skin: string = SP_PAL.skin, fa0 = Math.PI) => (p: Pen, A?: ArmS) => {
  const g = p.g, Wf = wristFrame(A, fa0), { d, n, m, half } = Wf;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  if (A) {
    // the seam cover: inside the joint hull, below the heel line: the palm rim's heel line + the arm's end cap vanish into one wrist
    g.save(); pathOf(g, Wf.hull, true); g.clip(); pathOf(g, Wf.cut, true); g.clip();
    g.fillStyle = skin; g.fillRect(-400, -400, 800, 800);
    g.restore();
  }
  const at = (s2: number, o2 = 0): P2 => [m[0] + d[0] * s2 + n[0] * o2, m[1] + d[1] * s2 + n[1] * o2];
  // the two faint wrist creases (always: the friend's flat wrist shows only these)
  const crK = 1 - 0.75 * (P.buzz ? P.buzz[0] : 0);
  for (const [s2, w, al] of [[3.2, 0.72, 0.32], [8, 0.62, 0.22]] as [number, number, number][]) {
    if (crK < 0.05) continue;
    const c: P2[] = [];
    for (let i = 0; i <= 8; i++) { const u = i / 8 - 0.5; c.push(at(s2 + 1.4 * (1 - 4 * u * u), u * 2 * w * half)); }
    strokePath(g, c, rgba(INK, al * crK), 1.4);
  }
  const h = Math.max(0, P.tendon);
  if (h > 0.02) {
    const hk2 = Math.min(1.25, h), gl = cl01(P.glow), L0 = -6, L1 = 28, N = 20;
    // the crest path: down the MIDDLE of the wrist, a gentle bow (the cord lifts the skin most just below the heel)
    const crest: P2[] = [];
    const bz = P.buzz ? P.buzz[0] : 0;
    const sway = P.buzz ? 1.3 * P.buzz[0] * P.buzz[1] : 0;
    for (let i = 0; i <= N; i++) { const u = i / N; crest.push(at(lerp(L0, L1, u), (-1.1 * hk2 + sway) * Math.sin(Math.PI * u))); }
    const prof = (u: number) => Math.pow(Math.max(0, Math.sin(Math.PI * Math.min(1, u * 1.04 + 0.01))), 0.7);
    const off = (o2: number) => crest.map(([x, y]) => [x + n[0] * o2, y + n[1] * o2] as P2);
    // THE GLOW through the skin (soft, wide, under everything of the ridge)
    if (gl > 0.01) {
      strokePath(g, crest.slice(1, -1), rgba(SP_PAL.cordGlow, 0.16 * gl), 16 * hk2);
      strokePath(g, crest.slice(2, -2), rgba(SP_PAL.cordGlow, 0.26 * gl), 9 * hk2);
    }
    // the soft shade beside the ridge (the light is up-left) + the ridge body (skin) with its lit + shade sides: a RAISED cord in the skin
    fillPoly(g, ribbon(off(2.4 * hk2), (u) => 3 * hk2 * prof(u)), rgba("#8a3a4a", 0.2 * Math.min(1, hk2)));
    const body = ribbon(crest, (u) => 2.7 * hk2 * prof(u));
    fillPoly(g, body, skin);
    g.save(); pathOf(g, body, true); g.clip();
    strokePath(g, off(-1.8 * hk2), rgba("#ffffff", 0.4), 1.6 * hk2);
    strokePath(g, off(2.2 * hk2), rgba("#c87a6a", 0.5), 2 * hk2);
    g.restore();
    // a soft ink edge on the shade side (fades in with the height)
    const edge: P2[] = [];
    for (let i = 3; i <= N - 3; i++) { const w = 2.7 * hk2 * prof(i / N); edge.push([crest[i][0] + n[0] * w, crest[i][1] + n[1] * w]); }
    strokePath(g, edge, rgba(INK, 0.5 * Math.min(1, h * 1.4)), 1.1);
    // THE GOLD LINE under the skin along the crest: thin, tapered (a warm core + a hot centre), never a rod
    const gold = crest.slice(3, -3);
    strokePath(g, gold, rgba(SP_PAL.cordDk, (0.3 + 0.3 * gl) * Math.min(1, h * 1.5)), 2.4 * hk2);
    strokePath(g, gold, rgba(SP_PAL.cord, (0.5 + 0.5 * gl) * Math.min(1, h * 1.5)), 1.6 * hk2);
    strokePath(g, gold.slice(2, -2), rgba(SP_PAL.cordHi, 0.25 + 0.75 * gl), 0.7 * hk2);
    // (QA-A 11) THE BOING: twanged-string vibration lines hugging the cord on both sides (no coils off in the air)
    if (bz > 0.02) {
      for (const sd of [-1, 1]) for (let j = 0; j < 2; j++) {
        const o2 = sd * (7.5 + 3.6 * j + 0.9 * bz * P.buzz![1] * sd), c: P2[] = [], a0 = j ? 8 : 5, a1 = j ? 17 : 20;
        for (let i = 0; i <= 10; i++) { const u = i / 10, s2 = lerp(a0, a1, u); c.push(at(s2, o2 * (0.8 + 0.2 * Math.sin(Math.PI * u)) - 1.1 * hk2 * Math.sin((Math.PI * (s2 - L0)) / (L1 - L0)))); }
        strokePath(g, c, rgba(INK, (j ? 0.4 : 0.6) * bz), 1.2);
      }
    }
  }
  g.restore();
};
