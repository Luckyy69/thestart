// OWNER: agent c (cast). The supporting characters of "Earworm" (window cards), built from the glow FINAL crew recipe (BEAN's skeleton in
// card units, the SAME 3D-solved arms (cast_tn_kit arm3 / armOnto at fixed lengths) + THE ONE finger-level hand via rlArm, in their own skins
// + sleeves). Every hand sits ON its grip point (screen-exact at a reachable depth); open hands, grips or fists only, never a single finger;
// arms never cross the chest or a face; faces never cropped; NO tongue anywhere (every crew mouth is drawn here).
//   THE WORKER (2): blue OVERALLS, a yellow CAP, a spanner in his bib pocket. 103-171 bored foot-tap + nod on the beat; 179 startle hop;
//     worried; 212-247 his RIGHT fist on the cap's NEAR rim (repeatAt.grip[1]; grip[0] is out of his reach / would cross his face) HEAVING,
//     the LEFT arm flung OUT at his side; 247 tumbles onto his bottom (dust puff, dizzy round stars); 283 stares at the 99%; 290-310 flops.
//   THE SINGER (4): sparkly purple jacket, red bow tie, quiff; eyes closed, singing "ah" on the beat, RIGHT hand on the mic (micAt.head), LEFT
//     hand the crooner flourish OUT at his side; 481 uh-oh; 490 gummed; 495-526 tugs; puzzled; 538 CAUGHT; 552 puffed try; 558 blink; shrug.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import { V3, FPS, EW_PAL, WORKER_SC, SINGER_SC, workerSoles, singerSoles, jukeAt, stageAt, beatPh, cycSin } from "./story";
import { repeatAt, micAt } from "./body";
import { CamB, cardOf, unitW, nearer, cardDist, Card } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, face, Expr, puffPts, glow, alpha, ellPts } from "./cast_kit";
import { UM, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, L_UP, L_FORE, mixHand, ArmS } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { fkey, sm, arm3, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, bbOf } from "./cast_tn_kit";

const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));

// ======================================================================================================================
// THE CREW KIT (the glow FINAL crew machinery)
// ======================================================================================================================
const HEAD_A = 0.235 * UM;
const MOUTH_C = "#5a1424";
type Look = { skin: string; pants: string; pantsDk: string; shoe: string; shoeDk: string; cloth: string; clothDk: string; cuff: string; sleeveK: number };
const legsTo = (pelvis: P2, ax: [number, number], bend = 0, lift: [number, number] = [0, 0]): [LegS, LegS] => {
  const mk = (sd: number, x: number, up: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + x * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * (0.15 + bend), 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1, ax[0], lift[0]), mk(1, ax[1], lift[1])];
};
const shoe = (p: Pen, A: P2, sd: number, col: string, dk: string, rot = 0) => local(p, A[0], A[1] + SHOE_DY, rot, () => {
  p.poly([[-34 * sd, 4], [-38 * sd, -30], [-4 * sd, -36], [34 * sd, -24], [56 * sd, -8], [56 * sd, 6]], col, 4.6);
  p.poly(rrect(-40, -2, 58, 10, 4).map(([x, y]) => [x * sd, y] as P2), dk, 4);
  p.ell(10 * sd, -26, 11, 5, rgba(WHITE, 0.25), 0);
});
/** a shoe seen SOLE-ON (legs stretched toward the lens while sitting / lying) */
const soleOn = (p: Pen, c: P2, col: string, dk: string, rot = 0) => local(p, c[0], c[1], rot, () => {
  p.ell(0, 0, 0.055 * UM, 0.075 * UM, dk, 4.6);
  p.ell(0, -0.004 * UM, 0.042 * UM, 0.062 * UM, col, 0);
  for (const y of [-0.035, -0.012, 0.012, 0.035]) p.stroke([[-0.026 * UM, y * UM], [0.026 * UM, y * UM]], 3, rgba(INK, 0.35));
});
const headShape = (p: Pen, a: number, skin: string, lt: number, seed: number) => {
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  return hp;
};
const torsoPts = (tc: P2, w = 1.04, seed = 61) => blobPts(tc[0], tc[1], { a: TORSO_RX * w, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
const dress = (A: ArmX, L: Look): ArmX => ({ ...A, skin: L.skin, cloth: L.cloth, stripe: L.cuff, sleeveK: L.sleeveK });
/** the depth at which a hand reaching the card point P from shoulder S is comfortably in reach (the screen point stays exact) */
const reachZ = (J: Proj, S: P2, P: P2, zWant: number, Lr: number, zMin = -0.3 * UM, zMax = 0.4 * UM): number => {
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
/** EVERY crew mouth (head-local at (mx, my); u = a / 50): never a tongue */
type CMouth = "flat" | "o" | "ah" | "smile" | "wobble" | "pressed" | "puffed" | "grit";
const crewMouth = (p: Pen, kind: CMouth, mx: number, my: number, u: number, k = 1, ph = 0) => {
  const g = p.g; g.lineCap = "round"; g.lineJoin = "round";
  switch (kind) {
    case "flat": p.stroke([[mx - 8 * u, my + 1.5 * u], [mx + 8 * u, my + 1.5 * u]], 3.6 * u, INK); break;
    case "o": p.ell(mx, my + 2 * u, 4 * u * (0.8 + 0.2 * k), 5 * u * k, MOUTH_C, 2.8 * u); break;
    case "ah": {
      const w = 7 * u, h = (3 + 9 * k) * u, m = ellPts(mx, my + h * 0.45, w, h * 0.62, 28);
      p.poly(m, MOUTH_C, 0); p.clip(m, () => p.poly(rrect(mx - w, my - 4 * u, mx + w, my + 0.5 * u, 1.5 * u), WHITE, 0)); p.poly(m, null, 2.8 * u); break;
    }
    case "smile": p.stroke(thru([mx - 10 * u, my - 1 * u], [mx, my + 5 * u], [mx + 10 * u, my - 1 * u], 8), 3.4 * u, INK); break;
    case "wobble": { const s: P2[] = []; for (let i = 0; i <= 12; i++) s.push([mx - 10 * u + i * 1.65 * u, my + 2 * u + 1.6 * u * Math.sin(i * 1.6 + ph * 0.9) - 3 * u * Math.sin((i / 12) * Math.PI)]); p.stroke(s, 3.4 * u, INK); break; }
    case "pressed": p.stroke(thru([mx - 9 * u, my + 2 * u], [mx, my + 1 * u], [mx + 9 * u, my + 2.5 * u], 8), 3.6 * u, INK); for (const sd of [-1, 1]) p.stroke([[mx + sd * 10 * u, my], [mx + sd * 12 * u, my + 3.5 * u]], 2 * u, rgba(INK, 0.7)); break;
    case "puffed": p.ell(mx, my + 3 * u, 5 * u, 3.4 * u, "#d8506a", 2.6 * u); break;
    case "grit": { const pts = rrect(mx - 12 * u, my - 3.5 * u, mx + 12 * u, my + 5 * u, 3 * u); p.poly(pts, WHITE, 2.8 * u); p.stroke([[mx - 11 * u, my + 0.8 * u], [mx + 11 * u, my + 0.8 * u]], 1.4 * u, INK); for (let i = -2; i <= 2; i++) p.stroke([[mx + i * 4.6 * u, my - 3 * u], [mx + i * 4.6 * u, my + 4.5 * u]], 1.1 * u, INK); break; }
  }
};
/** sweat drops flying off the head (head-local), two drawings */
const sweatDrops = (p: Pen, a: number, k: number, ph: number) => {
  if (k < 0.05) return;
  const D: [number, number, number][] = ph ? [[-1.12, -0.55, -0.5], [1.15, -0.4, 0.5], [1.05, -0.85, 0.8]] : [[-1.2, -0.35, -0.7], [1.2, -0.6, 0.6], [-1.0, -0.85, -0.3]];
  for (const [x, y, r] of D) local(p, x * a, y * a, r, () => { p.poly([[0, -14], [8, 3], [0, 11], [-8, 3]], "#bfe8ff", 3.2); p.ell(-2, 2, 2, 3, rgba(WHITE, 0.9), 0); }, 0.75 * k);
};
/** a closed polygon with softly rounded corners */
const roundC = (q: P2[]): P2[] => {
  const out: P2[] = [];
  for (let i = 0; i < q.length; i++) {
    const a = q[i], b = q[(i + 1) % q.length];
    out.push([a[0] * 0.78 + b[0] * 0.22, a[1] * 0.78 + b[1] * 0.22], [a[0] * 0.22 + b[0] * 0.78, a[1] * 0.22 + b[1] * 0.78]);
  }
  return out;
};
/** round dizzy stars circling above a head (head-local): soft 5-point stars, rounded tips, no trails */
const dizzy = (p: Pen, a: number, k: number, ph: number) => {
  if (k < 0.03) return;
  for (let i = 0; i < 3; i++) {
    const an = ph * Math.PI * 2 + (i * Math.PI * 2) / 3, x = Math.cos(an) * 0.95 * a, y = -1.25 * a + Math.sin(an) * 0.22 * a, s = (0.85 + 0.25 * Math.sin(an)) * k;
    local(p, x, y, an * 0.3, () => {
      const st: P2[] = [];
      for (let j = 0; j < 10; j++) { const r = j % 2 ? 0.075 * a : 0.17 * a, b = (j / 10) * Math.PI * 2 - Math.PI / 2; st.push([Math.cos(b) * r, Math.sin(b) * r]); }
      p.poly(roundC(st), "#ffe23a", 4);
      p.dot(-0.04 * a, -0.05 * a, 0.03 * a, rgba(WHITE, 0.8));
    }, s);
  }
};
/** a round dust puff cloud at c, k 0..1 (grows + fades) */
const dustPuff = (p: Pen, c: P2, k: number) => {
  if (k <= 0.02 || k >= 0.98) return;
  const r = 0.09 * UM * (0.6 + 0.8 * k);
  alpha(p, 1 - k * k, () => {
    for (const [dx, dy, s] of [[-1.5, 0.1, 0.8], [1.5, 0.15, 0.85], [-0.6, -0.35, 1], [0.7, -0.3, 0.95], [0, 0.2, 1.1]] as [number, number, number][]) p.ell(c[0] + dx * r, c[1] + dy * r, r * s, r * s * 0.8, "#f4ecdc", 3.5);
  });
};

// ======================================================================================================================
// THE WORKER
// ======================================================================================================================
const WK: Look = { skin: "#ffd2ae", pants: EW_PAL.overall, pantsDk: "#243f8a", shoe: "#5a3424", shoeDk: "#2e1a12", cloth: "#fff0d8", clothDk: "#e0cfb0", cuff: "#e0cfb0", sleeveK: 0.5 };
const W_SC = BEAN_SC * WORKER_SC;
const W_LEN: [number, number] = [L_UP, L_FORE];
type WkS = {
  pelvis: P2; lean: number; armR: ArmX; armL: ArmX; e: Expr; m: CMouth; look: P2; tilt: number; hat: number; hop: number; sweat: number; tap: number;
  sit: number; flop: number; stars: number; starPh: number; dust: number; ph: number;
};
const workerState = (id: number, t: number, J: Proj): WkS => {
  const f = t * FPS, Jk = jukeAt(id, t), R = repeatAt(id, t);
  const tug = f >= 212 && f < 249 ? ramp(f, 212, 4) * (1 - ramp(f, 247, 2)) : 0;
  const sit = ramp(f, 247, 6), flop = Jk.flop, stars = ramp(f, 249, 4) * (1 - ramp(f, 286, 10));
  const beat = beatPh(f), nod = f < 171 ? Math.sin(2 * Math.PI * beat) : 0, tap = f < 171 ? Math.max(0, 1 - beat * 3.2) : 0;
  const startle = bump(f, 178, 9);
  const heave = tug * (0.5 + 0.5 * Math.sin((f - 215) * 0.5));
  const pelvisY = lerp(PELVIS0[1], 975 - 0.15 * UM, sit) - 0.035 * startle * UM;
  const lean = (0.1 + 0.08 * heave) * tug - 0.06 * bump(f, 247, 8) * (1 - sit) + 0.02 * nod;
  const pelvis: P2 = [PELVIS0[0] + 0.02 * UM * tug, pelvisY];
  const sh = bodyPts(pelvis, lean);
  const rest = (sd: -1 | 1): ArmX => { const S = sd < 0 ? sh.shR : sh.shL; return arm3(J, S, [S[0] + sd * 0.17 * UM, S[1] + 0.42 * UM, 0.05 * UM], [sd, 0.3, -0.25], handP("rest", sd, false), { ex: -sd * 0.2 }, W_LEN); };
  // THE HEAVE: the RIGHT fist ON the near rim of the cap (riding capUp), from ABOVE, the elbow OUT
  const g3 = J.w3(R.grip[1]), gp = J.pr(g3);
  const zR = reachZ(J, sh.shR, gp, g3[2], W_LEN[0] + W_LEN[1]);
  const onCap = armOnto(J, sh.shR, gp, zR, [0, -PALM_C], -2.2, mixHand(handP("grip", -1, false), handP("fist", -1, false), 0.4), [-1, -0.5, -0.2], {}, W_LEN);
  // the LEFT arm flung up OUT at his side for balance (an open palm, wobbling)
  const wob = Math.sin((f - 212) * 0.7);
  const fling = arm3(J, sh.shL, [sh.shL[0] + 0.24 * UM, sh.shL[1] - (0.12 + 0.03 * wob) * UM, 0.1 * UM], [1, 0.6, -0.3], { ...handP("open", 1, true), pt: 0.4 }, { ha: 0.9 + 0.25 * wob }, W_LEN);
  // sitting: palms flat on the floor OUT at his sides; flopped: spread flat out
  const floor = (sd: -1 | 1): ArmX => {
    const S = sd < 0 ? sh.shR : sh.shL;
    return arm3(J, S, [S[0] + sd * (0.3 + 0.1 * flop) * UM, lerp(S[1] + 0.3 * UM, S[1] + 0.05 * UM, flop), 0.05 * UM], [sd, -0.2, 0.2], { ...handP("open", sd, false), tw: 0.2 }, { ha: sd * lerp(2.4, 1.7, flop) }, W_LEN);
  };
  let armR = mixArmS(rest(-1), onCap, ramp(f, 210, 5) * (1 - ramp(f, 247, 3)));
  let armL = mixArmS(rest(1), fling, ramp(f, 212, 6) * (1 - ramp(f, 247, 4)));
  armR = mixArmS(armR, floor(-1), sit); armL = mixArmS(armL, floor(1), sit);
  if (startle > 0.01) for (const sd of [-1, 1] as const) {
    const S = sd < 0 ? sh.shR : sh.shL, A = arm3(J, S, [S[0] + sd * 0.2 * UM, S[1] + 0.14 * UM, 0.14 * UM], [sd, 0.55, -0.3], { ...handP("open", sd, true), pt: 0.5 }, { ha: sd * 0.6 }, W_LEN);
    if (sd < 0) armR = mixArmS(armR, A, 0.8 * startle); else armL = mixArmS(armL, A, 0.8 * startle);
  }
  let e: Expr = "fine", m: CMouth = "flat", look: P2 = [-0.3, 0.1];
  if (f >= 172 && f < 179) { e = "curious"; m = "o"; look = [-0.8, 0.3]; }
  if (f >= 179 && f < 188) { e = "startle"; m = "o"; look = [-0.6, 0.2]; }
  if (f >= 188 && f < 212) { e = "uhoh"; m = "wobble"; look = [-0.8, 0.3]; }
  if (tug > 0.3) { e = "strain2"; m = "grit"; }
  if (f >= 247) { e = "tumble"; m = "o"; look = [0, 0]; }
  if (f >= 262) { e = "worry"; m = "wobble"; look = [-0.75, -0.6]; }
  if (f >= 292) { e = "deadpan"; m = "flat"; look = [0, -0.4]; }
  return {
    pelvis, lean, armR, armL, e, m, look, tilt: -0.04 + 0.06 * nod + 0.08 * bump(f, 247, 10), hat: 0.06 * UM * startle + 0.05 * UM * bump(f, 247, 8), hop: startle,
    sweat: tug, tap, sit, flop, stars, starPh: Math.round(((f * 0.035) % 1) * 24) / 24, dust: f >= 248 && f < 260 ? (f - 248) / 12 : 0, ph: Math.floor(f / 2) % 2,
  };
};
/** the flop squash: the upper body foreshortens toward the pelvis (lying back, seen from the high camera) */
const flopY = (s: WkS, y: number) => s.pelvis[1] + (y - s.pelvis[1]) * (1 - 0.5 * s.flop);
const wkHead = (s: WkS): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], flopY(s, B.head[1] + 0.03 * UM)]; };
const drawWorker = (p: Pen, s: WkS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  const seated = s.sit > 0.55;
  if (!seated) {
    const legs = legsTo(s.pelvis, [-0.11, 0.1], 0.1 + 0.6 * s.sit, [0.03 * s.hop + 0.035 * s.tap, 0.03 * s.hop]);
    for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, WK.pants, WK.pantsDk); shoe(p, Lg.A, sd, WK.shoe, WK.shoeDk, sd < 0 ? -0.35 * s.tap : 0); }
  }
  g.save(); g.translate(s.pelvis[0], s.pelvis[1]); g.scale(1, 1 - 0.5 * s.flop); g.rotate(s.lean); g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(WK.skin, [0.92, 0.82, 0.84]), 4.5);
  const tp = torsoPts(tc, 1.06, 41);
  p.shadedFill(tp, WK.cloth, WK.clothDk, lt, TORSO_RX, 0.4);
  const top = tc[1] - TORSO_RY;
  p.clip(tp, () => {
    // THE OVERALLS: the bib + straps + brass buttons + the bib pocket with a little spanner (no text)
    p.poly([[tc[0] - 0.4 * UM, tc[1] + 0.02 * UM], [tc[0] - 0.12 * UM, tc[1] + 0.02 * UM], [tc[0] - 0.12 * UM, top + 0.18 * UM], [tc[0] + 0.12 * UM, top + 0.18 * UM], [tc[0] + 0.12 * UM, tc[1] + 0.02 * UM], [tc[0] + 0.4 * UM, tc[1] + 0.02 * UM], [tc[0] + 0.4 * UM, tc[1] + 0.5 * UM], [tc[0] - 0.4 * UM, tc[1] + 0.5 * UM]], EW_PAL.overall, 4);
    for (const sd of [-1, 1]) { p.stroke([[tc[0] + sd * 0.1 * UM, top + 0.19 * UM], [tc[0] + sd * 0.15 * UM, top - 0.02 * UM]], 0.045 * UM, WK.pantsDk); p.ell(tc[0] + sd * 0.09 * UM, top + 0.2 * UM, 0.016 * UM, 0.016 * UM, EW_PAL.brass, 2.5); }
    const px = tc[0] - 0.02 * UM, py = top + 0.26 * UM;
    p.stroke([[px + 0.03 * UM, py], [px + 0.05 * UM, py - 0.06 * UM]], 0.016 * UM, "#9aa0ac");
    p.ell(px + 0.055 * UM, py - 0.07 * UM, 0.02 * UM, 0.016 * UM, "#9aa0ac", 2.5); p.ell(px + 0.06 * UM, py - 0.078 * UM, 0.008 * UM, 0.006 * UM, EW_PAL.overall, 0);
    p.poly(rrect(tc[0] - 0.07 * UM, top + 0.25 * UM, tc[0] + 0.07 * UM, top + 0.34 * UM, 4), WK.pantsDk, 3);
  });
  p.poly(tp, null, 5);
  g.restore();
  if (seated) {
    for (const sd of [-1, 1]) {
      const H: P2 = [s.pelvis[0] + sd * 0.09 * UM, s.pelvis[1]], Ft: P2 = [s.pelvis[0] + sd * 0.17 * UM, 975 - 0.02 * UM];
      p.stroke([H, Ft], 0.118 * UM + 10, INK); p.stroke([H, Ft], 0.118 * UM, WK.pants);
      soleOn(p, [Ft[0], Ft[1] + 0.03 * UM], "#c8a088", WK.shoe, sd * 0.25);
    }
  }
  dustPuff(p, [s.pelvis[0], 975 - 0.02 * UM], s.dust);
  const hc = wkHead(s);
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A, u = a / 50;
    headShape(p, a, WK.skin, lt, 41);
    face(p, { e: s.e, look: s.look, k: 1 }, a, WK.skin, 0, { nose: mul(WK.skin, [1.0, 0.78, 0.74]), skipMouth: true });
    crewMouth(p, s.m, 0, 0.45 * a, u, 1, s.ph);
    if (s.e === "strain2") for (const sd of [-1, 1]) glow(p, sd * 0.6 * a, 0.3 * a, 0.3 * a, "#ff5a5a", 0.5);
    sweatDrops(p, a, s.sweat, s.ph);
    // THE CAP: a yellow baseball cap (dome + front brim + button), it jumps on the startle
    local(p, 0, -s.hat, 0, () => {
      p.poly(thru([-0.98 * a, -0.42 * a], [0, -1.32 * a], [0.98 * a, -0.42 * a], 16), EW_PAL.cap, 5);
      p.stroke(thru([0, -0.45 * a], [0.02 * a, -0.9 * a], [0, -1.28 * a], 8), 3, rgba(INK, 0.35));
      p.ell(0, -1.32 * a, 0.09 * a, 0.06 * a, mul(EW_PAL.cap, [0.9, 0.8, 0.6]), 3);
      p.poly(thru([-1.02 * a, -0.44 * a], [0, -0.22 * a], [1.02 * a, -0.44 * a], 14).concat(thru([1.02 * a, -0.44 * a], [0, -0.5 * a], [-1.02 * a, -0.44 * a], 14).slice(1)), mul(EW_PAL.cap, [0.92, 0.82, 0.55]), 4.5);
      p.ell(-0.42 * a, -0.86 * a, 0.18 * a, 0.08 * a, rgba(WHITE, 0.5), 0, 0, 360, -0.6);
    });
    dizzy(p, a, s.stars, s.starPh);
  });
  p.ol = olS;
};
const drawWorkerArms = (p: Pen, s: WkS) => { const olS = p.ol; p.ol = 5; rlArm(p, dress(s.armL, WK)); rlArm(p, dress(s.armR, WK)); p.ol = olS; };

// ======================================================================================================================
// THE SINGER
// ======================================================================================================================
const SG: Look = { skin: "#f6c8a6", pants: "#2a2434", pantsDk: "#16121e", shoe: "#2a2030", shoeDk: "#100c14", cloth: EW_PAL.jacket, clothDk: "#5a2aa8", cuff: "#ffffff", sleeveK: 0.97 };
const S_SC = BEAN_SC * SINGER_SC;
const S_LEN: [number, number] = [L_UP, L_FORE];
type SgS = { pelvis: P2; lean: number; armR: ArmX; armL: ArmX; e: Expr; m: CMouth; mk: number; look: P2; tilt: number; shrug: number; ph: number; sparkle: number; blink: number };
const singerState = (id: number, t: number, J: Proj): SgS => {
  const f = t * FPS, S = stageAt(id, t), M = micAt(id, t);
  const beat = beatPh(f), sway = S.sway, tug = S.tug;
  const shrug = Math.max(S.shrug, 0.7 * S.caught);
  const lean = 0.06 * sway + 0.12 * tug * (0.75 + 0.25 * Math.sin((f - 495) * 0.6)) - 0.03 * bump(f, 490, 6);
  const pelvis: P2 = [PELVIS0[0] + 0.02 * UM * tug, PELVIS0[1]];
  const sh0 = bodyPts(pelvis, lean), up = 0.045 * UM * shrug;
  const shR: P2 = [sh0.shR[0], sh0.shR[1] - up], shL: P2 = [sh0.shL[0], sh0.shL[1] - up];
  // the RIGHT hand ON the mic head (screen-exact)
  const m3 = J.w3(M.head), mp = J.pr(m3), zR = reachZ(J, shR, mp, m3[2], S_LEN[0] + S_LEN[1]);
  const armR = armOnto(J, shR, mp, zR, [0, -PALM_C], -0.35, handP("grip", -1, false), [-1, 0.5, -0.35], {}, S_LEN);
  // the LEFT hand: crooner flourish -> flail (tug) -> shrug palm
  const flourish = arm3(J, shL, [shL[0] + 0.22 * UM, shL[1] + (0.06 - 0.05 * sway) * UM, 0.14 * UM], [1, 0.5, -0.3], { ...handP("open", 1, true), pt: 0.45 }, { ha: 0.95 + 0.2 * sway }, S_LEN);
  const fw = Math.sin((f - 495) * 0.8);
  const flail = arm3(J, shL, [shL[0] + 0.25 * UM, shL[1] - (0.08 + 0.04 * fw) * UM, 0.1 * UM], [1, 0.6, -0.3], { ...handP("open", 1, true), pt: 0.4 }, { ha: 0.8 + 0.3 * fw }, S_LEN);
  const shrugA = arm3(J, shL, [shL[0] + 0.2 * UM, shL[1] + 0.1 * UM, 0.18 * UM], [1, 0.4, -0.3], { ...handP("open", 1, true), pt: 0.6 }, { ha: 1.35 }, S_LEN);
  const calm = arm3(J, shL, [shL[0] + 0.17 * UM, shL[1] + 0.4 * UM, 0.05 * UM], [1, 0.3, -0.25], handP("rest", 1, false), { ex: -0.2 }, S_LEN);
  let armL = mixArmS(flourish, calm, ramp(f, 486, 5));
  armL = mixArmS(armL, flail, tug);
  armL = mixArmS(armL, shrugA, shrug);
  let e: Expr = "bliss", m: CMouth = "ah", mk = S.sing * (0.35 + 0.65 * Math.max(0, 1 - beat * 1.6)), look: P2 = [0, 0];
  if (f >= 480) { e = "uhoh"; m = "o"; mk = 1; look = [-0.3, -1]; }
  if (f >= 490) { e = "startle"; m = "o"; look = [-0.9, 0.1]; }
  if (f >= 495) { e = "strain2"; m = "pressed"; }
  if (f >= 512) { e = "puzzled"; m = "wobble"; look = [-0.9, 0.2]; }
  if (f >= 539) { e = "freeze"; m = "wobble"; look = [Math.floor((f - 539) / 3) % 2 ? 0.7 : -0.5, 0]; }
  if (f >= 550) { e = "puff"; m = "puffed"; look = [-0.6, 0]; }
  if (f >= 560) { e = "sheepish"; m = "smile"; look = [0.2, 0]; }
  return {
    pelvis, lean, armR, armL, e, m, mk, look, tilt: 0.05 * sway - 0.06 * tug + 0.07 * shrug * Math.sin(Math.max(0, f - 562) * 0.12), shrug, ph: Math.floor(f / 2) % 2,
    sparkle: Math.round(cycSin(f, 4) * 8) / 8, blink: bump(f, 558, 5),
  };
};
const sgHead = (s: SgS): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + 0.03 * UM - 0.02 * UM * s.shrug]; };
const drawSinger = (p: Pen, s: SgS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  const legs = legsTo(s.pelvis, [-0.1, 0.1], 0.05);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, SG.pants, SG.pantsDk); shoe(p, Lg.A, sd, SG.shoe, SG.shoeDk); }
  g.save(); g.translate(s.pelvis[0], s.pelvis[1]); g.rotate(s.lean); g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(SG.skin, [0.92, 0.82, 0.84]), 4.5);
  const tp = torsoPts(tc, 1.06, 77);
  p.shadedFill(tp, SG.cloth, SG.clothDk, lt, TORSO_RX, 0.4);
  const top = tc[1] - TORSO_RY;
  p.clip(tp, () => {
    p.poly([[tc[0] - 0.08 * UM, top - 0.02 * UM], [tc[0] + 0.08 * UM, top - 0.02 * UM], [tc[0], top + 0.22 * UM]], "#fffaf2", 3.5);
    for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.08 * UM, top - 0.02 * UM], [tc[0] + sd * 0.015 * UM, top + 0.24 * UM], [tc[0] + sd * 0.14 * UM, top + 0.1 * UM]], "#6a34c0", 3.5);
    const SP: [number, number, number][] = [[-0.12, 0.3, 0], [0.13, 0.22, 1], [-0.06, 0.42, 2], [0.1, 0.4, 3], [-0.15, 0.12, 4], [0.03, 0.33, 5]];
    for (const [x, y, i] of SP) {
      const k = 0.55 + 0.45 * Math.sin(s.sparkle * 2 + i * 1.7), c: P2 = [tc[0] + x * UM, top + y * UM], r = 0.016 * UM * k;
      p.poly([[c[0], c[1] - r * 2], [c[0] + r * 0.45, c[1] - r * 0.45], [c[0] + r * 2, c[1]], [c[0] + r * 0.45, c[1] + r * 0.45], [c[0], c[1] + r * 2], [c[0] - r * 0.45, c[1] + r * 0.45], [c[0] - r * 2, c[1]], [c[0] - r * 0.45, c[1] - r * 0.45]], EW_PAL.jacketHi, 0);
    }
  });
  p.poly(tp, null, 5);
  local(p, tc[0], top + 0.02 * UM, 0, () => {
    for (const sd of [-1, 1]) p.poly([[0, 0], [sd * 0.065 * UM, -0.034 * UM], [sd * 0.065 * UM, 0.034 * UM]], EW_PAL.bowtie, 3.5);
    p.ell(0, 0, 0.018 * UM, 0.018 * UM, mul(EW_PAL.bowtie, [0.85, 0.8, 0.8]), 3);
  });
  g.restore();
  const hc = sgHead(s);
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A, u = a / 50, hair = "#3a2418";
    for (const sd of [-1, 1]) p.poly(puffPts(sd * 0.86 * a, -0.38 * a, 0.24 * a, 0.3 * a, 6, 21 + sd, 1.1), hair, 4.5);
    headShape(p, a, SG.skin, lt, 29);
    const e: Expr = s.blink > 0.4 ? "wince" : s.e;
    face(p, { e, look: s.look, k: 1 }, a, SG.skin, 0, { nose: mul(SG.skin, [1.0, 0.76, 0.72]), skipMouth: true });
    crewMouth(p, s.m, 0, 0.45 * a, u, s.mk, s.ph);
    const q: P2[] = [...thru([-0.95 * a, -0.42 * a], [-0.7 * a, -1.05 * a], [0.1 * a, -1.32 * a], 12), ...thru([0.1 * a, -1.32 * a], [0.75 * a, -1.38 * a], [0.62 * a, -1.0 * a], 10).slice(1), ...thru([0.62 * a, -1.0 * a], [0.95 * a, -0.85 * a], [0.96 * a, -0.42 * a], 10).slice(1), ...thru([0.96 * a, -0.42 * a], [0, -0.68 * a], [-0.95 * a, -0.42 * a], 12).slice(1)];
    p.poly(q, hair, 5);
    p.stroke(thru([-0.5 * a, -0.95 * a], [0.05 * a, -1.18 * a], [0.55 * a, -1.15 * a], 10), 0.07 * a, rgba(WHITE, 0.35));
    p.stroke(thru([-0.6 * a, -0.62 * a], [-0.2 * a, -0.85 * a], [0.3 * a, -0.86 * a], 10), 0.035 * a, rgba(WHITE, 0.22));
  });
  p.ol = olS;
};
const drawSingerArms = (p: Pen, s: SgS) => { const olS = p.ol; p.ol = 5; rlArm(p, dress(s.armL, SG) as ArmS); rlArm(p, dress(s.armR, SG)); p.ol = olS; };

// ======================================================================================================================
// exports
// ======================================================================================================================
/** the head centre (world) of a supporting character (the head does not depend on the camera) */
export const ewCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "worker") { const O = workerSoles(id, t), C: V3 = [O[0], O[1] + 1.4, O[2] + 3], K = cardOf(O, W_SC, C), J = projector(K, C); return unitW(K, wkHead(workerState(id, t, J))); }
  const O = singerSoles(id, t), C: V3 = [O[0], O[1] + 1.0, O[2] + 2.5], K = cardOf(O, S_SC, C), J = projector(K, C);
  return unitW(K, sgHead(singerState(id, t, J)));
};
const armPts = (L: ArmX[]): P2[] => {
  const pts: P2[] = [];
  for (const A of L) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] - 0.17 * UM, A.W[1] - 0.2 * UM], [A.W[0] + 0.17 * UM, A.W[1] + 0.17 * UM]);
  return pts;
};
export const ewChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  const P = out.places, lt = -2.3, f = t * FPS;
  if (id === 2) {
    const O = workerSoles(id, t), K = cardOf(O, W_SC, C), J = projector(K, C), s = workerState(id, t, J);
    const hc = wkHead(s), pts: P2[] = [[hc[0], hc[1] - 1.75 * HEAD_A - s.hat], [hc[0] - 1.7 * HEAD_A, hc[1]], [hc[0] + 1.7 * HEAD_A, hc[1]], [300 - 0.42 * UM, 1000], [300 + 0.42 * UM, 1000]];
    windowed(P, B, `ewWorker|${fkey({ ...s, armR: 0, armL: 0 })}`, K, bbOf(pts, 0.08 * UM), (p) => drawWorker(p, s, lt), { shadow: true, cap: 1280 });
    // the arms card: in front of the REPEAT cap while he grips it (the fist closes OVER the rim)
    const Ka = armsCardFor(K, C, f >= 205 && f < 250 ? repeatAt(id, t).grip[1] : null, 0.05);
    windowed(P, B, `ewWorkerArms|${fkey({ r: armKey(s.armR), l: armKey(s.armL), fl: s.flop, pv: s.pelvis })}|${Ka.S.toFixed(4)}`, Ka, bbOf(armPts([s.armR, s.armL]).map(([x, y]) => [x, flopY(s, y)] as P2), 0.08 * UM), (p) => {
      const g = p.g; g.save(); g.translate(s.pelvis[0], s.pelvis[1]); g.scale(1, 1 - 0.5 * s.flop); g.translate(-s.pelvis[0], -s.pelvis[1]);
      drawWorkerArms(p, s); g.restore();
    }, { cap: 1024 });
    blob(out, O[0], O[1], O[2], WORKER_SC * (1 + 0.5 * s.flop), 0.75);
  }
  if (id === 4) {
    const O = singerSoles(id, t), K = cardOf(O, S_SC, C), J = projector(K, C), s = singerState(id, t, J);
    const hc = sgHead(s), pts: P2[] = [[hc[0], hc[1] - 1.7 * HEAD_A], [hc[0] - 1.5 * HEAD_A, hc[1]], [hc[0] + 1.5 * HEAD_A, hc[1]], [300 - 0.34 * UM, 1000], [300 + 0.34 * UM, 1000]];
    windowed(P, B, `ewSinger|${fkey({ ...s, armR: 0, armL: 0 })}`, K, bbOf(pts, 0.08 * UM), (p) => drawSinger(p, s, lt), { shadow: true, cap: 1280 });
    // the arms card: in front of the mic (the gripping hand draws OVER the mic head)
    const Ka = armsCardFor(K, C, micAt(id, t).head, 0.1);
    windowed(P, B, `ewSingerArms|${fkey({ r: armKey(s.armR), l: armKey(s.armL) })}|${Ka.S.toFixed(4)}`, Ka, bbOf(armPts([s.armR, s.armL]), 0.08 * UM), (p) => drawSingerArms(p, s), { cap: 1024 });
    blob(out, O[0], O[1], O[2], SINGER_SC, 0.75);
  }
};
