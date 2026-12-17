// OWNER: agent c (cast). THE MOSQUITOES + THE LAB SCIENTIST (DOC) + THE HELPER for "Mosquito": camera-facing window cards, pure functions of
// (id, t) keyed off story swarmAt / choiceAt / scoreboardAt / labAt / bubblesAt / crownAt / blobBlinkAt.
//   THE MOSQUITOES  cute ROUND fuzzy cartoon bugs: a grey-lilac FUZZBALL body (bug / bugDk, a soft fuzz rim bugFuzz), BIG cute eyes, a tiny
//                   round PINK NOSE DOT (bugNose: NO needle, NO proboscis, NO stinger), two tiny translucent round WINGS (bugWing) fluttering
//                   (a loop-safe flutter: cyc), little BENT legs (short soft bent strokes, bugLeg). They never bite: they hug + land + show
//                   tiny hearts (fx). Heart eyes while sniffing / swooning. At most 11 on screen (swarmAt.n). Shot 3 "umbrella": each holds a
//                   TINY round UMBRELLA canopy right over its head (umbA / B / C; a stubby handle hidden in its little legs: never a stick).
//                   Shot 4 "crown": six in a little V carry THE TINY GOLDEN CROWN (drawn here until it SEATS on BEAN's hair 686: then
//                   cast_mq_bean draws it on his head), "halo": circling it.
//   DOC             (THE LAB, shot 2) a ROUND WIDE friendly lab blob (doc / docDk) in a white LAB COAT (coat: a soft coat shape with two flat
//                   pockets, no text) + round LAB GOGGLES pushed up on its head (goggle / goggleRim); proud -> presses THE BIG ROUND BUTTON
//                   (labAt.press / swap: its LEFT open mitten at chest height on the button) -> sheepish blush (the socks) -> THE x100 SHOCK
//                   (round eyes, brows way up, the goggles bounce, a tiny CLOSED wavy mouth).
//   THE HELPER      (THE YARD, shot 3, 614-662) a ROUND WIDE pink blob in a sun hat (helper / hat / hatBand) on a little solid round STOOL
//                   (HELPER_STOOL) beside BEAN's chair (screen-left, never behind his hips): it lifts THE BUCKET (bucket / bucketRim: a round
//                   cartoon pail, NO hose) ABOVE its own head with both mittens and TIPS it toward BEAN on "showers" 635 (the bubbles: fx).
// Every blob: short SLEEVED arms bent at the elbow (2-bone IK at fixed lengths, the elbow out + down), round cream MITTENS (no thumb, no
// fingers: nothing can protrude). No tongue, no open mouth showing inside.
// LEAD PLACEHOLDER: agent c BUILDS (the bug flight paths in swarmAt's modes, the lab choice (choiceAt), the pile (scoreboardAt), DOC, the
// helper + bucket, the crown carry).
import { Place } from "../bridge/cast";
import { Pen, INK } from "../bridge/toon";
import { P2, rgba, local, thru, rrect, WHITE, lerp, mixP, cl01 } from "./cast_kit";
import {
  V3, MQ_PAL, FPS, Who, YARD, LAB, SHOTS, DOC_C, HELPER_C, HELPER_STOOL, BUCKET_TIP, CROWN_SEAT, BEAN_HEAD_SIT, swarmAt, choiceAt, scoreboardAt,
  labAt, bubblesAt, crownAt, blobBlinkAt, cyc, k1, hash2, beanNeckPt, podPt, portPt, sleevePt, buttonPt, BEAN_CARD_Z,
} from "./story";
import { CamB, cardOf, unitW, worldU, Card } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { windowed, bbOf, fkey, sm, camOf } from "./cast_tn_kit";
import { cuteEye } from "./cast_dm_eye";
import { drawCrown } from "./cast_mq_bean";

const P = MQ_PAL;
const LT = -2.3;
const u = UM;
const X0 = 300, Y0 = 975;
/** figure metres (y up from the soles) -> card units */
const T = (x: number, y: number): P2 => [X0 + x * u, Y0 - y * u];
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mix3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// ============================================================================ THE MOSQUITOES
/** a bug's body radius (m) */
export const BUG_R = 0.05;
export type Bug = { p: V3; heart: number; umb: number; look: P2; carry: boolean; i: number };
type YMode = "orbit" | "sniff" | "umbrella" | "crown" | "halo";
/** THE YARD's bug choreography: [frame, mode, n] holds, blended over [a, b] windows between neighbours (a bug missing on one side flies
 *  in from / out to AWAY, off-frame upper screen-right). Counts never jump: every bug arrives / leaves by flying. */
const YSEG: [number, number, YMode, number][] = [
  // [from, to, mode, n] (holds); the gaps between them are the blends
  [361, 470, "sniff", 4], [490, 620, "orbit", 6], [630, 654, "umbrella", 6], [662, 664, "orbit", 6],
  [664, 696, "crown", 6], [704, 740, "halo", 6], [750, 785, "orbit", 7], [797, 815, "orbit", 8], [835, 9999, "orbit", 9],
];
type BugPose = { p: V3; heart: number; umb: number; look: P2; carry: boolean };
/** every visible mosquito's world centre + mood at (id, t) (fx reads them for the hearts + buzz ticks) */
export const bugsAt = (id: number, t: number): Bug[] => {
  const f = t * FPS, S = swarmAt(t), place = SHOTS[id - 1].place, out: Bug[] = [];
  const head: V3 = add(YARD, [BEAN_HEAD_SIT[0], BEAN_HEAD_SIT[1] - 0.01, BEAN_CARD_Z]);
  const bob = (i: number, a = 0.03) => a * Math.sin(2 * Math.PI * cyc(f, 1) + i * 1.7);
  if (place === "lab") {
    // ---- THE LAB: in THE START JAR -> out to the two round windows (socks: both windows love them) -> re-sorted to the sleeves (10 left, 1
    //      right) -> THE MOUNTAIN on the left sleeve + the lonely drifter who leaves. Every bug's window side is a CONTINUOUS weight. ----
    const C = choiceAt(t), Sb = scoreboardAt(t), jar = podPt(), pL = portPt("L"), pR = portPt("R"), sL = sleevePt("L"), sR = sleevePt("R");
    const resort = sm(k1(f, [[224, 0], [246, 1]])), hov = lerp(0.6, 1, C.pick);
    for (let i = 0; i < S.n; i++) {
      const inJar = add(jar, [(hash2(i, 1) - 0.5) * 0.13, (hash2(i, 2) - 0.5) * 0.1 + 0.012 * Math.sin(f * 0.5 + i), 0.0]);
      const wL = lerp(i % 2 === 0 ? 1 : 0, i < 10 ? 1 : 0, resort);
      const win = (P0: V3, S0: V3): V3 => add(mix3(P0, S0, 0.6), [(hash2(i, 3) - 0.5) * 0.36, (hash2(i, 4) - 0.35) * 0.26, 0.05]);
      const atWin = mix3(win(pR, sR), win(pL, sL), wL);
      const midAir = add(mix3(jar, mix3(pL, pR, 0.5), 0.5), [(hash2(i, 5) - 0.5) * 0.7, 0.32 + bob(i, 0.05), 0.25]);
      let p = inJar;
      if (C.fly > 0) p = C.fly < 0.5 ? mix3(inJar, midAir, sm(C.fly * 2)) : mix3(midAir, atWin, sm((C.fly - 0.5) * 2) * hov);
      let heart = 0;
      if (f >= 244) {
        if (i < 10) {
          // the MOUNTAIN: rows of 4-3-2-1 hugging the left sleeve
          const row = i < 4 ? 0 : i < 7 ? 1 : i < 9 ? 2 : 3, k = i - [0, 4, 7, 9][row], cnt = [4, 3, 2, 1][row];
          const slot = add(sL, [(k - (cnt - 1) / 2) * 0.085, -0.08 + row * 0.072, 0.07 + 0.012 * row]);
          p = mix3(p, slot, Sb.pile); heart = Sb.pile;
        } else {
          // the LONELY drifter: sniffs the right sleeve, droops, then flies off screen-right
          p = mix3(p, add(pR, [0.9, 0.45, 0.35]), sm(k1(f, [[298, 0], [318, 1]])));
        }
      } else heart = 0.8 * S.hearts * (i % 3 === 0 ? 1 : 0);
      out.push({ p: add(p, [0, bob(i, Sb.pile > 0.5 && i < 10 ? 0.008 : 0.03), 0]), heart, umb: 0, look: i === 10 && f >= 244 ? [0.4, 0.3] : [0, 0], carry: false, i });
    }
    return out;
  }
  // ---- THE YARD ----
  const away = (i: number): V3 => add(head, [1.5 + 0.12 * (i % 3), 0.95 + 0.1 * (i % 2), 0.35]);
  const pose = (m: YMode, i: number, n: number): BugPose => {
    if (i >= n) return { p: away(i), heart: 0, umb: 0, look: [-0.5, 0.2], carry: false };
    if (m === "sniff") {
      // 4 sniffers hover round the puffs off his collar + mitten: screen-RIGHT of his face + below his chin (never over the face), heart eyes
      const N = beanNeckPt(), SP: [number, number][] = [[0.3, 0.14], [0.4, 0.0], [0.27, -0.06], [0.44, 0.24]];
      const q = SP[i % 4], sw = 0.02 * Math.sin(2 * Math.PI * cyc(f, 1) + i * 2.1);
      return { p: add(N, [q[0] + sw, q[1] + bob(i, 0.02), 0.16]), heart: 1, umb: 0, look: [-0.6, 0.3], carry: false };
    }
    if (m === "umbrella") {
      // 6 bugs wait politely screen-right of BEAN (clear of the bucket + the bubbles), each under a TINY umbrella
      return { p: add(head, [0.42 + (i % 3) * 0.13, -0.12 + Math.floor(i / 3) * 0.2 + bob(i, 0.015), 0.14]), heart: 0, umb: 1, look: [-0.5, 0], carry: false };
    }
    if (m === "crown") {
      // the little V carrying the crown: two carriers hold its rim, four fly in a V above + behind
      const V: [number, number, number][] = [[-0.12, 0.08, 0.03], [0.12, 0.08, 0.03], [-0.22, 0.17, -0.02], [0.22, 0.17, -0.02], [-0.32, 0.26, -0.05], [0.32, 0.26, -0.05]];
      const q = V[i % 6];
      return { p: add(crownPt(t), [q[0], q[1] + bob(i, 0.012), q[2]]), heart: 0, umb: 0, look: [0, 0.5], carry: i < 2 };
    }
    if (m === "halo") {
      // the HALO round the crown: a flat ring ABOVE his hair (the front never dips onto the face)
      const a = 2 * Math.PI * (cyc(f, 1 / 5) + i / n);
      return { p: add(crownPt(t), [0.26 * Math.cos(a), 0.13 + 0.05 * Math.sin(a) + bob(i, 0.012), 0.16 * Math.sin(a)]), heart: 0.6, umb: 0, look: [-Math.cos(a) * 0.4, 0.4], carry: false };
    }
    // "orbit": a tilted HALO-RING round BEAN's head (the front arc rides ABOVE his hair, the back arc passes behind his head, the sides beside
    // his ears: never across the face). Loop-safe: ph = cyc(f, 1 / 5)
    const a = 2 * Math.PI * (S.ph + i / n), R = 0.42 * S.orbit, sn = Math.sin(a);
    let p: V3 = add(head, [R * Math.cos(a), 0.1 + 0.18 * sn + bob(i, 0.025), 0.3 * sn]);
    let heart = 0;
    // shot 1: two of them land on his shoulders + hug
    if (f < 108 && i < 2 && S.land > 0) { p = mix3(p, add(YARD, i === 0 ? [BEAN_HEAD_SIT[0] - 0.27, 1.13, 0.1] : [BEAN_HEAD_SIT[0] + 0.27, 1.13, 0.1]), sm(S.land)); heart = S.land; }
    return { p, heart, umb: 0, look: [-Math.cos(a) * 0.5, 0.2], carry: false };
  };
  let A: [YMode, number] = ["orbit", 9], B: [YMode, number] = ["orbit", 9], u = 0;
  if (f >= 361) {
    let k = YSEG.findIndex((g) => f < g[1]);
    if (k < 0) k = YSEG.length - 1;
    const g = YSEG[k];
    if (f >= g[0] || k === 0) { A = B = [g[2], g[3]]; }
    else { const h = YSEG[k - 1]; A = [h[2], h[3]]; B = [g[2], g[3]]; u = sm((f - h[1]) / (g[0] - h[1])); }
  }
  const n = Math.max(A[1], B[1]);
  for (let i = 0; i < n; i++) {
    const a = pose(A[0], i, A[1]), b = u > 0 ? pose(B[0], i, B[1]) : a;
    // an arc on the way (a little lift mid-flight)
    let p = add(mix3(a.p, b.p, u), [0, 0.12 * Math.sin(Math.PI * u), 0]);
    // never across BEAN's face: a bug in front of his head plane is pushed out to the head's rim + its own radius
    { const dx = p[0] - head[0], dy = p[1] - head[1], dz = p[2] - head[2], R = 0.24 + BUG_R + 0.04, d = Math.hypot(dx, dy);
      if (dz > -0.08 && d < R) { const k = d > 1e-4 ? R / d : 1; p = [head[0] + (d > 1e-4 ? dx * k : R), head[1] + (d > 1e-4 ? dy * k : 0), p[2]]; } }
    out.push({ p, heart: lerp(a.heart, b.heart, u), umb: lerp(a.umb, b.umb, u), look: mixP(a.look, b.look, u), carry: u < 0.5 ? a.carry : b.carry, i });
  }
  return out;
};
/** THE CROWN's world centre (base) while carried / lowered (664-686), then seated on BEAN's hair (CROWN_SEAT) */
export const crownPt = (t: number): V3 => {
  const C = crownAt(t), seat = add(YARD, CROWN_SEAT), above = add(seat, [0, 0.32, 0.02]), start = add(YARD, [0.7, 2.5, 0.1]);
  return C.lower > 0 ? mix3(above, seat, sm(C.lower)) : mix3(start, above, sm(C.carry));
};
const drawBug = (p: Pen, b: Bug, f: number, bl: number) => {
  const r = BUG_R * u, flap = Math.sin(2 * Math.PI * cyc(f, 6) + b.i);
  p.ol = 4;
  // wings (behind)
  for (const sd of [-1, 1]) local(p, sd * r * 0.55, -r * 0.75, sd * (0.5 + 0.25 * flap), () => p.ell(0, -r * 0.35, r * 0.32, r * 0.55, rgba(P.bugWing, 0.75), 3));
  // little bent legs (short soft strokes)
  p.g.lineCap = "round";
  for (const sd of [-1, 1]) p.stroke(thru([sd * r * 0.4, r * 0.75], [sd * r * 0.75, r * 1.0], [sd * r * 0.6, r * 1.25], 6), 4, P.bugLeg);
  // the fuzzball body: a bumpy round rim
  const pts: P2[] = [];
  for (let i = 0; i < 48; i++) { const a = (i / 48) * Math.PI * 2, rr = r * (1 + 0.06 * Math.sin(a * 12)); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
  p.shadedFill(pts, P.bug, P.bugDk, LT, r, 0.4); p.inkRing(pts, 4, 5, 0.4);
  p.ell(-r * 0.3, -r * 0.45, r * 0.3, r * 0.14, rgba(P.bugFuzz, 0.8), 0);
  // the face: big eyes (or hearts), a tiny pink nose dot
  for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * r * 0.36, -r * 0.08, 0, () => {
    if (b.heart > 0.5) { p.g.fillStyle = P.heartFx; p.g.beginPath(); p.g.moveTo(0, 14); p.g.bezierCurveTo(-26, -4, -12, -22, 0, -8); p.g.bezierCurveTo(12, -22, 26, -4, 0, 14); p.g.fill(); }
    else cuteEye(p, 0, 0, { lid: bl, bot: 0.1, look: b.look, wide: 0.5, sd, skin: P.bug, iris: "#2a1a3a" });
  }, r / 70);
  p.ell(0, r * 0.3, r * 0.1, r * 0.09, P.bugNose, 2.5);
  // a tiny umbrella canopy right over its head
  if (b.umb > 0.01) {
    // (opens with umb: a little dome with scalloped segments + a tiny knob on top; its stubby handle hides in the bug's fuzz)
    const cols = [P.umbA, P.umbB, P.umbC], c = cols[b.i % 3], k = Math.min(1, b.umb * 1.15);
    local(p, 0, -r * 1.05, 0, () => {
      p.g.lineCap = "round"; p.stroke([[0, r * 0.1], [0, -r * 0.45]], 4, P.bugLeg);
      const can: P2[] = [];
      for (let i = 0; i <= 18; i++) { const a = Math.PI * (1 + i / 18); can.push([Math.cos(a) * r * 1.45, -r * 0.35 + Math.sin(a) * r * 0.85]); }
      for (let i = 3; i >= 0; i--) { const x0 = r * 1.45 * (-1 + i * 0.5), x1 = x0 + r * 0.725; can.push(...thru([x1, -r * 0.35], [(x0 + x1) / 2, -r * 0.2], [x0, -r * 0.35], 6)); }
      p.poly(can, c, 4);
      p.stroke(thru([-r * 0.72, -r * 0.37], [-r * 0.4, -r * 0.95], [0, -r * 1.2], 6), 3, rgba(WHITE, 0.6));
    }, k);
  }
};

// ============================================================================ DOC + THE HELPER
type Geo = { rx: number; ry: number; cy: number; eyeX: number; eyeY: number; eyeR: number; mouthY: number; sh: P2; l1: number; l2: number; aw: number; mr: number };
const GEO: Record<"doc" | "helper", Geo> = {
  doc: { rx: 0.47, ry: 0.44, cy: 0.44, eyeX: 0.15, eyeY: 0.62, eyeR: 0.085, mouthY: 0.47, sh: [0.4, 0.52], l1: 0.22, l2: 0.22, aw: 0.09, mr: 0.072 },
  // (the helper's arms: SHORT (0.12 + 0.12), from the upper sides of its round body, bent with the elbows out + down)
  helper: { rx: 0.42, ry: 0.36, cy: 0.37, eyeX: 0.14, eyeY: 0.47, eyeR: 0.08, mouthY: 0.33, sh: [0.24, 0.66], l1: 0.12, l2: 0.12, aw: 0.085, mr: 0.07 },
};
type BlobS = { who: "doc" | "helper"; lid: number; look: P2; wide: number; brows: [number, number]; m: "smile" | "grin" | "o" | "wobble"; blush: number; R: P2; L: P2; rot: number; gog: number };
const ik2 = (S: P2, W: P2, L1: number, L2: number, sd: number): [P2, P2] => {
  const dx = W[0] - S[0], dy = W[1] - S[1], d0 = Math.hypot(dx, dy) || 1e-6, d = Math.min(Math.max(d0, Math.abs(L1 - L2) + 1e-3), (L1 + L2) * 0.995);
  const ux = dx / d0, uy = dy / d0, Wc: P2 = [S[0] + ux * d, S[1] + uy * d];
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), mx = S[0] + ux * a, my = S[1] + uy * a;
  const e1: P2 = [mx - uy * h, my + ux * h], e2: P2 = [mx + uy * h, my - ux * h];
  const score = (e: P2) => sd * (e[0] - S[0]) - 0.7 * (e[1] - S[1]);
  return [score(e1) >= score(e2) ? e1 : e2, Wc];
};
type Bucket = { c: P2; tip: number };
/** THE BUCKET (figure metres, relative to the bucket centre): a wide round cartoon pail, no hose; it tips toward BEAN (screen-right) about
 *  its centre. Returns the corner points rotated (the grips + the LIP the bubbles pour from). */
const BK_W = 0.3, BK_H = 0.24, BK_TIP = 0.5;
const bucketPt = (bk: Bucket, x: number, y: number): P2 => { const a = -BK_TIP * bk.tip, c = Math.cos(a), sn = Math.sin(a); return [bk.c[0] + x * c - y * sn, bk.c[1] + x * sn + y * c]; };
const drawStool = (p: Pen) => { const st = rrect(T(-0.2, 0)[0], T(0, HELPER_STOOL)[1], T(0.2, 0)[0], T(0, 0)[1], 0.05 * u); p.shadedFill(st, P.drum, P.drumDk, LT, 0.2 * u, 0.4); p.poly(st, null, 4.6); p.ell(T(0, HELPER_STOOL)[0], T(0, HELPER_STOOL)[1], 0.2 * u, 0.045 * u, P.drum, 4.2); };
const drawBlob = (p: Pen, s: BlobS, up: number, bucket: Bucket | null) => {
  const olS = p.ol; p.ol = 5;
  const G = GEO[s.who], [c0, c1] = s.who === "doc" ? [P.doc, P.docDk] : [P.helper, P.helperDk];
  const TF = (x: number, y: number) => T(x, y + up);
  const arm = (sd: number, W: P2): [P2[], P2, P2] => { const S: P2 = [sd * G.sh[0], G.sh[1] + up], [E, Wq] = ik2(S, [W[0], W[1] + up], G.l1, G.l2, sd); return [thru(T(S[0], S[1]), T(E[0], E[1]), T(Wq[0], Wq[1]), 14), T(Wq[0], Wq[1]), T(E[0], E[1])]; };
  const [pR, WR, ER] = arm(-1, s.R), [pL, WL, EL] = arm(1, s.L);
  const body: P2[] = [];
  for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2; body.push(TF(G.rx * Math.cos(a), G.cy + G.ry * Math.sin(a))); }
  const sleeveCol = s.who === "doc" ? P.coat : c0;
  if (s.who === "doc") for (const pts of [pR, pL]) { p.g.lineCap = "round"; p.stroke(pts, G.aw * u + 9, INK); p.stroke(pts, G.aw * u, sleeveCol); }
  p.shadedFill(body, c0, c1, LT, G.rx * u, 0.42);
  if (s.who === "doc") p.clip(body, () => { p.poly(rrect(TF(-G.rx, 0)[0], TF(0, G.cy + 0.08)[1], TF(G.rx, 0)[0], TF(0, 0)[1], 0), P.coat, 0); for (const sd of [-1, 1]) p.poly(rrect(TF(sd * 0.2 - 0.07, 0)[0], TF(0, 0.32)[1], TF(sd * 0.2 + 0.07, 0)[0], TF(0, 0.22)[1], 0.02 * u), P.coatDk, 3); });
  p.inkRing(body, 5.4, 7, 0.4);
  if (s.who === "doc") { for (const sd of [-1, 1]) { const q = TF(sd * 0.12, G.cy + G.ry * 0.86 + 0.06 * s.gog); p.ell(q[0], q[1], 0.08 * u, 0.065 * u, rgba(P.goggle, 0.85), 5); } }
  else { const q = TF(0, G.cy + G.ry * 0.95); p.ell(q[0], q[1] - 0.05 * u, 0.18 * u, 0.075 * u, P.hat, 4.6); p.poly(rrect(q[0] - 0.18 * u, q[1] - 0.045 * u, q[0] + 0.18 * u, q[1] - 0.005 * u, 4), P.hatBand, 3); p.ell(q[0], q[1], 0.37 * u, 0.06 * u, P.hat, 4.6); }
  // the helper's SHORT bent sleeved arms (from its upper sides, elbows out): drawn over the brim, up to the pail resting on its hat
  // the face
  const fc = TF(0, G.eyeY);
  local(p, fc[0], fc[1], s.rot, () => {
    const ex = G.eyeX * u, er = G.eyeR * u;
    for (const sd of [-1, 1]) p.ell(sd * ex * 1.5, er * 1.15, er * 0.55, er * 0.32, rgba("#ff7a9a", 0.25 + 0.5 * s.blush), 0);
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sd * ex, 0, 0, () => {
      cuteEye(p, 0, 0, { lid: s.lid, bot: 0.1, look: s.look, wide: s.wide, sd, skin: c0, iris: "#2a1a3a" });
      const bw = sd < 0 ? s.brows[0] : s.brows[1], by = -40 - 8 * s.wide;
      p.g.lineCap = "round"; p.stroke(thru([-sd * 17, by - bw], [0, by - 5 - bw * 0.3], [sd * 17, by + bw * 0.3], 8), 6);
    }, er / 28);
    const my = (G.eyeY - G.mouthY) * u, mw = 0.075 * u;
    if (s.m === "wobble") { const pts: P2[] = []; for (let i = 0; i <= 12; i++) { const q = i / 12; pts.push([-mw * 0.6 + 1.2 * mw * q, my + 0.01 * u * Math.sin(q * Math.PI * 4)]); } p.stroke(pts, 5.5); }
    else if (s.m === "o") p.ell(0, my + 0.01 * u, 0.03 * u, 0.035 * u, "#5a1e2a", 4);
    else p.stroke(thru([-mw, my - 0.012 * u], [0, my + (s.m === "grin" ? 0.05 : 0.035) * u], [mw, my - 0.012 * u], 10), 6);
  });
  // THE BUCKET (resting on the helper's hat = head height, tipping toward BEAN = screen-right), held by both short arms
  if (bucket) {
    for (const pts of [pR, pL]) { p.g.lineCap = "round"; p.stroke(pts, G.aw * u + 9, INK); p.stroke(pts, G.aw * u, sleeveCol); }
    const q = (x: number, y: number) => { const b = bucketPt(bucket, x, y); return TF(b[0], b[1]); };
    const body: P2[] = [q(-BK_W / 2, BK_H / 2), q(BK_W / 2, BK_H / 2), q(BK_W * 0.4, -BK_H / 2), q(-BK_W * 0.4, -BK_H / 2)];
    p.shadedFill(body, P.bucket, P.bucketDk, LT, BK_W * u, 0.4); p.poly(body, null, 5);
    const rimC = q(0, BK_H / 2), a = -BK_TIP * bucket.tip;
    local(p, rimC[0], rimC[1], -a, () => { p.ell(0, 0, BK_W * 0.5 * u, 0.035 * u, P.bucketRim, 4.2); p.ell(0, 0, BK_W * 0.4 * u, 0.02 * u, "#bfe4ff", 0); });
    p.stroke([q(-BK_W * 0.42, 0.02), q(BK_W * 0.42, 0.02)], 4, rgba(P.bucketDk, 0.6));
  }
  if (s.who === "doc") for (const [W, a] of [[WR, Math.PI + 0.6], [WL, -0.6]] as [P2, number][]) local(p, W[0], W[1], a, () => { p.ell(G.mr * u * 0.55, 0, G.mr * u * 1.12, G.mr * u * 0.92, "#fff4e4", 4.6); });
  // the helper's OPEN PALMS flat on the pail's sides (along the forearm: a soft oval palm + four equal round finger lobes; never a knob)
  else for (const [W, E] of [[WR, ER], [WL, EL]] as [P2, P2][]) {
    const a = Math.atan2(W[1] - E[1], W[0] - E[0]), r = G.mr * u;
    local(p, W[0], W[1], a, () => {
      const pts: P2[] = [];
      for (let i = 0; i <= 40; i++) {
        const th = -Math.PI / 2 + (i / 40) * Math.PI * 2, c = Math.cos(th), sn = Math.sin(th);
        const lobe = c > 0 ? 0.3 * r * Math.abs(Math.sin(2 * Math.PI * (sn + 1))) * Math.sqrt(c) : 0;
        pts.push([r * 0.3 + c * (r * 0.95 + lobe), sn * r * 0.78]);
      }
      p.poly(pts, "#fff4e4", 4.6);
    });
  }
  p.ol = olS;
};
const docState = (t: number, K: Card, C: V3): BlobS => {
  const L = labAt(t), G = GEO.doc, bl = blobBlinkAt(t, "doc"), s: BlobS = { who: "doc", lid: bl, look: [0.3, 0], wide: 0.4, brows: [0, 0], m: "smile", blush: 0.4, R: [-G.sh[0] - 0.1, G.sh[1] - 0.16], L: [G.sh[0] + 0.1, G.sh[1] - 0.16], rot: 0, gog: 0 };
  const btn = worldU(K, buttonPt(), C), bf: P2 = [(btn[0] - X0) / u, (Y0 - btn[1]) / u];
  const push = Math.max(L.press, L.swap);
  if (push > 0.001) s.L = mixP(s.L, [bf[0] - 0.05, Math.max(bf[1], G.sh[1] - 0.1)], sm(push));
  if (L.proud > 0.01) { s.m = "grin"; s.look = [0, 0]; }
  if (L.blush > 0.01) { s.blush = 0.4 + 0.5 * L.blush; s.look = [0, 0]; s.m = "grin"; s.brows = [6 * L.blush, 6 * L.blush]; }
  if (L.shock > 0.01) { s.wide = 0.4 + 0.5 * L.shock; s.brows = [-14 * L.shock, -14 * L.shock]; s.m = "wobble"; s.gog = L.shock * (1 + 0.3 * Math.sin(t * 30)); s.look = [0.4, -0.2]; }
  return s;
};
/** THE HELPER's moves (local timing inside bubblesAt's windows): waddles in with the bucket balanced ON its hat (both mittens on the pail's
 *  lower corners: short bent arms, elbows out), hops onto its stool, raises the bucket a little, TIPS it toward BEAN ON "showers", hops down
 *  + waddles off */
/** the helper's card scale (it is a touch smaller than the friends) */
const HS = 0.8;
const helperMove = (t: number) => {
  const f = t * FPS, B = bubblesAt(t);
  // it POPS up on its stool (springy grow from the seat, under a soft poof 614-622) and shrinks away there again (652-657): it never walks
  // through the frame edge
  const pop = f < 614 || f >= 657 ? 0 : f < 640 ? k1(f, [[614, 0], [619, 1.08], [621, 1]]) : 1 - k1(f, [[652, 0], [657, 1]]);
  return { x: HELPER_C[0], up: 0, walking: 0, pop, lift: B.lift, tip: B.tip, on: pop > 0.01 };
};
/** (fx) the helper's poof centre (world: just BEHIND its body on the stool, so the cloud never covers its face) */
export const helperPoofPt = (): V3 => add(YARD, [HELPER_C[0], HELPER_STOOL + HS * 0.5, HELPER_C[2] - 0.2]);
const helperState = (t: number): [BlobS, Bucket] => {
  const f = t * FPS, M = helperMove(t), G = GEO.helper, bl = blobBlinkAt(t, "helper");
  const s: BlobS = { who: "helper", lid: bl, look: [0.55, -0.35], wide: 0.45, brows: [-4, -4], m: "grin", blush: 0.6, R: [0, 0], L: [0, 0], rot: M.walking * 0.07 * Math.sin(f * 0.9), gog: 0 };
  // the bucket sits on the hat (its bottom just above the hat crown), raised 0.1 m on the lift
  // (the pail rests ON its hat: head height; a little lift, then a gentle tip toward BEAN; both short arms bent, open palms on its sides)
  const bk: Bucket = { c: [0, G.cy + G.ry + 0.11 + 0.02 * sm(M.lift)], tip: sm(M.tip) };
  s.R = bucketPt(bk, -BK_W * 0.5, -BK_H * 0.3); s.L = bucketPt(bk, BK_W * 0.5, -BK_H * 0.3);
  if (M.tip > 0.3) s.m = "grin";
  return [s, bk];
};
/** a blob's card (soles O) or null */
const blobCard = (id: number, t: number, who: "doc" | "helper", C: V3): Card | null => {
  if (who === "doc") return SHOTS[id - 1].place === "lab" ? cardOf(add(LAB, DOC_C), 1, C) : null;
  const M = helperMove(t);
  if (SHOTS[id - 1].place !== "yard" || !M.on) return null;
  return cardOf(add(YARD, [M.x, HELPER_STOOL, HELPER_C[2]]), HS * Math.max(0.02, M.pop), C);
};
/** (fx / overlays) a blob's head centre (world) or null */
export const blobHeadAt = (id: number, t: number, who: Who, C: V3): V3 | null => {
  if (who === "bug") return null;
  const K = blobCard(id, t, who, C);
  return K ? unitW(K, T(0, GEO[who].eyeY + (who === "helper" ? helperMove(t).up : 0))) : null;
};
/** (fx) THE BUCKET's lip (world: the pail's screen-right rim corner, tipped) while tipping: the bubbles gush from there (BUCKET_TIP until the
 *  helper is in) */
export const bucketLipAt = (id: number, t: number): V3 => {
  const K = SHOTS[id - 1].place === "yard" ? blobCard(id, t, "helper", camOf(id, Math.round(t * FPS)).C) : null;
  if (!K) return add(YARD, BUCKET_TIP);
  const [, bk] = helperState(t), q = bucketPt(bk, BK_W / 2, BK_H / 2);
  return unitW(K, T(q[0], q[1] + helperMove(t).up));
};

export const bugCards = (out: Place[], B: CamB, id: number, t: number, C: V3) => {
  const f = t * FPS;
  // DOC / THE HELPER
  const Kd = blobCard(id, t, "doc", C);
  if (Kd) { const s = docState(t, Kd, C), G = GEO.doc, m = (G.rx + 0.6) * u; windowed(out, B, `mqDoc|${id}|${fkey(s)}`, Kd, bbOf([[X0 - m, Y0 - (G.cy + G.ry + 0.3) * u], [X0 + m, Y0 + 10]], 20), (p) => drawBlob(p, s, 0, null), { shadow: true, cap: 1600 }); }
  const Kh = blobCard(id, t, "helper", C);
  if (Kh) { const [s, bk] = helperState(t), up = helperMove(t).up, G = GEO.helper, m = (G.rx + 0.5) * u; windowed(out, B, `mqHelper|${fkey({ s, bk, up })}`, Kh, bbOf([[X0 - m, Y0 - (G.cy + G.ry + up + 0.75) * u], [X0 + m, Y0 + 10]], 20), (p) => drawBlob(p, s, up, bk), { shadow: true, cap: 1600 }); }
  // the helper's little round STOOL: part of the yard all through shot 3 (beside BEAN's chair, screen-left, never behind his hips)
  if (id === 3) { const Ks = cardOf(add(YARD, [HELPER_C[0], 0, HELPER_C[2] - 0.02]), 1, C); windowed(out, B, `mqStool`, Ks, bbOf([T(-0.25, HELPER_STOOL + 0.08), T(0.25, -0.02)], 10), (p) => drawStool(p), { shadow: true, cap: 800 }); }
  // THE MOSQUITOES
  for (const b of bugsAt(id, t)) {
    const K = cardOf([b.p[0], b.p[1] - 0.1, b.p[2]], 1, C), bl = blobBlinkAt(t, "bug", b.i);
    const st = { h: b.heart > 0.5 ? 1 : 0, u: b.umb, l: b.look, ph: Math.round(cyc(f, 6) * 8), bl };
    windowed(out, B, `mqBug|${b.i}|${fkey(st)}`, K, bbOf([T(-0.12, 0.25), T(0.12, 0.02)], 8), (p) => { const g = p.g; g.save(); g.translate(...T(0, 0.1)); drawBug(p, b, f, bl); g.restore(); }, { shadow: false, cap: 512 });
  }
  // THE CROWN while carried (664-686: before it seats on BEAN's hair)
  const Cr = crownAt(t);
  if (SHOTS[id - 1].place === "yard" && Cr.on > 0 && Cr.seat === 0) {
    const c = crownPt(t), K = cardOf([c[0], c[1] - 0.05, c[2]], 1, C);
    windowed(out, B, `mqCrown|${Math.round(f)}`, K, bbOf([T(-0.15, 0.25), T(0.15, 0)], 8), (p) => drawCrown(p, T(0, 0.05)[0], T(0, 0.05)[1], 1), { shadow: false, cap: 512 });
  }
  void k1; void cl01; void WHITE;
};
