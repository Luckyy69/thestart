// OWNER: agent c (cast). The supporting characters of "Face Glow" (window cards), built from the smell / six FINAL crew recipe (BEAN's
// skeleton in card units, the SAME 3D-solved arms (cast_tn_kit arm3 / armOnto at fixed lengths) + THE ONE finger-level hand via rlArm, in
// their own skins + sleeves). Every hand sits ON its grip point (the 2D card point of the contract, at a reachable depth: the screen
// position is exact); open hands, grips or fists only, never a single finger; arms never cross; faces never cropped. A gripping hand draws
// IN FRONT of what it grips: the scientist's + WORKER B's arms are drawn on their own card (an exact homothety of the body card) moved in
// front of the switch / the lever knob.
//   THE SCIENTIST (3 only; scientistSoles by the window): a generic tall bean in a long white LAB COAT (no badge text; a chest pocket with
//     two pens), round teal GOGGLES on a strap pushed up on his forehead (down over his eyes 362-368), wild grey hair, a red bow tie, a calm
//     proud face. Revealed by the glide: a little WAVE of his RIGHT open palm (314-328, out at his side). LIGHTS OUT: his LEFT hand reaches
//     OUT + UP his side ON TIPTOE to the blind's pull ring (blindAt.ring) and YANKS it down (336-341, then lets go: the blind runs on down),
//     moves to the wall switch (switchAt.C 343-346) and FLIPS it with his fist on 347, then back down his side. "super camera" 356-372:
//     goggles DOWN, the SHUTTER BULB out of his coat pocket in his RIGHT fist beside his chest (its cable runs to the camera); "camera" 374:
//     SQUEEZE (the fist clenches, the bulb squashes); then a proud look at the screen.
//   THE CELL CREW (2 only): two tiny bean WORKERS in orange overalls + yellow hard hats + sooty cheeks, turned toward the conveyor
//     (screen-left). WORKER A: the LOAD cycle keyed to story foodAt (the next item before it reaches the belt): reach down into the crate,
//     lift the ROUND food in BOTH hands to CHEST height, set it on the belt start exactly where the belt takes it (u = 0), let go. WORKER B:
//     both FISTS on the lever knob (leverAt.grip) from ABOVE, the HEAVE on "real" (104-118: he hangs on it, straining), the ROAR knocks him
//     back (119), both cheer (121-136: B open palms up OUT at his sides + a hop; A hoists his food a little higher), back to work.
//   THE MOTHS (4 only; story mothAt): a fluffy ROUND cartoon moth (a cream fluff-ball body, big soft rounded wings with two brown eye-spots,
//     feathery antennae, tiny happy eyes + rosy cheeks); the wings flap continuously on mothAt.flap. Moth 0 flutters in from screen-right
//     and LANDS on the outer edge of BEAN's LEFT cheek bulb at 618 (its path is retargeted onto the DRAWN cheek: it sits ON the bulb, never
//     over his eye); moth 1 circles in above his head (622-633).
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Stage, blob } from "../bridge/cast";
import {
  V3, FPS, GL_PAL, SCI_SC, WORKER_SC, BEAN_L, BEAN_HEAD_Y, MOTH_LAND, RIG_L, ITEM_GAP, BELT_A, BELT_B, CELL, CRATE_L,
  scientistSoles, workerSoles, superCamAt, cellAt, mothAt, foodAt, keys,
} from "./story";
import { blindAt, switchAt, leverAt } from "./body";
import { CamB, cardOf, unitW, nearer, cardDist, Card } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, Expr, puffPts, glow } from "./cast_kit";
import { UM, LegS, handP, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, L_UP, L_FORE, mixHand, handPt } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, rotP } from "./cast_rl_bean";
import { fkey, sm, arm3, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, BB, bbOf } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
const bump = (f: number, f0: number, d: number) => (f <= f0 || f >= f0 + d ? 0 : Math.sin((Math.PI * (f - f0)) / d));

// ======================================================================================================================
// THE CREW KIT (the smell FINAL crew machinery)
// ======================================================================================================================
const HEAD_A = 0.235 * UM;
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
const headShape = (p: Pen, a: number, skin: string, lt: number, seed: number) => {
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  return hp;
};
const torsoPts = (tc: P2, w = 1.04, seed = 61) => blobPts(tc[0], tc[1], { a: TORSO_RX * w, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
const dress = (A: ArmX, L: Look): ArmX => ({ ...A, skin: L.skin, cloth: L.cloth, stripe: L.cuff, sleeveK: L.sleeveK });
/** the depth (card units) at which a hand reaching the 2D card point P from shoulder S is in comfortable reach (the screen point stays exact) */
const reachZ = (J: Proj, S: P2, P: P2, zWant: number, Lr: number, zMin = -0.25 * UM, zMax = 0.3 * UM): number => {
  const ok = (z: number) => { const Q = J.un(P, z); return Math.hypot(Q[0] - S[0], Q[1] - S[1], Q[2]) <= 0.94 * Lr; };
  const z = Math.max(zMin, Math.min(zMax, zWant));
  if (ok(z)) return z;
  for (let i = 1; i <= 12; i++) { const zz = z * (1 - i / 12); if (ok(zz)) return zz; }
  return 0;
};
/** the arms card: the body card moved (an exact homothety about the lens) so its plane passes dzFront m in front of world point X */
const armsCardFor = (K: Card, C: V3, X: V3 | null, dzFront: number): Card => {
  // never coplanar with the body card (no z-fight where a hand overlaps the coat / torso): at least 1.5 cm in front
  const dK = cardDist(K, C);
  if (!X) return nearer(K, C, 0.015);
  const n: V3 = [Math.sin(K.yaw), 0, Math.cos(K.yaw)], dX = n[0] * (C[0] - X[0]) + n[2] * (C[2] - X[2]) - dzFront;
  return nearer(K, C, Math.max(0.015, dK - dX));
};

// ======================================================================================================================
// THE SCIENTIST
// ======================================================================================================================
const SCI: Look = { skin: "#f6c8a6", pants: "#4a4e5e", pantsDk: "#30323e", shoe: "#5a3424", shoeDk: "#2e1a12", cloth: GL_PAL.coat, clothDk: GL_PAL.coatDk, cuff: GL_PAL.coatDk, sleeveK: 0.98 };
const S_SC = BEAN_SC * SCI_SC;
/** the scientist is a tall lanky bean: his own (longer) arm lengths, fixed */
const SL: [number, number] = [L_UP * 1.12, L_FORE * 1.12];
const SCI_REACH = SL[0] + SL[1];
type SciS = { pelvis: P2; lean: number; armR: ArmX; armL: ArmX; e: Expr; lid: number; look: P2; gog: number; tilt: number; headDy: number; bulb: number; squash: number; tip: number; ph: number };
const SCI_FACE: [number, Expr][] = [[300, "smug"], [314, "hi"], [328, "determined"], [349, "sly"], [362, "intent"], [374, "eureka"], [382, "smug"]];
const sciState = (id: number, t: number, J: Proj): SciS => {
  const f = t * FPS, S = superCamAt(id, t), ring = blindAt(id, t).ring, sw = switchAt(id, t).C;
  let e: Expr = SCI_FACE[0][1], lid = 0;
  for (const [fs, ex] of SCI_FACE) { if (f >= fs) e = ex; if (fs > 300 && Math.abs(f - fs) <= 1.01) lid = 1; }
  // ON TIPTOE up to the ring (326-337), then the yank drags him down + toward the window; settles by 352
  const tip = ramp(f, 326, 6) * (1 - ramp(f, 335, 5));
  const yank = ramp(f, 336, 4) * (1 - ramp(f, 343, 8));
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - (0.05 * tip - 0.035 * yank) * UM];
  const lean = 0.13 * tip + 0.08 * yank + 0.05 * ramp(f, 342, 3) * (1 - ramp(f, 350, 8)) - 0.04 * bump(f, 372, 8);
  const B = bodyPts(pelvis, lean), shL = B.shL, shR = B.shR;
  // ---- the LEFT arm: rest -> the ring (grip 332) -> the yank (to 341) -> lets go -> the switch (343-346, flip 347) -> back down (352-361) ----
  const restL = arm3(J, shL, [shL[0] + 0.09 * UM, shL[1] + 0.5 * UM, 0.04 * UM], [1, 0.25, -0.35], handP("rest", 1, false), { ex: -0.12 }, SL);
  // QA fix A1: the elbow bows OUT to his left (screen-right) on the overhead ring reach, so the arm never hugs his head / face
  const onPt = (X: V3, ha: number, H: ReturnType<typeof handP>, hold = 0, pole: [number, number, number] = [1, 0.6, -0.3]): ArmX => {
    const w = J.w3(X), Pc = J.pr(w), z = reachZ(J, shL, Pc, w[2], SCI_REACH);
    return armOnto(J, shL, [Pc[0], Pc[1] + hold], z, [0, -PALM_C], ha, H, pole, {}, SL);
  };
  const gripH = handP("grip", 1, false), openH = { ...handP("open", 1, false), tw: 0.3 };
  let armL: ArmX = restL;
  if (f >= 324 && f < 362) {
    const relF = 337, ringNow = f < relF ? ring : blindAt(id, relF / FPS).ring;
    const onRing = onPt(ringNow, 0.15 + 0.25 * yank, mixHand(openH, gripH, ramp(f, 330, 3) * (1 - ramp(f, relF, 2))), 0, [1, 0.05, -0.15]);
    const onSw = onPt(sw, 0.35, gripH, 0.012 * UM * ramp(f, 346, 2));
    if (f < relF + 2) armL = mixArmS(restL, onRing, ramp(f, 324, 7));
    else if (f < 352) armL = mixArmS(onRing, onSw, ramp(f, relF + 1, 4));
    else armL = mixArmS(onSw, restL, ramp(f, 352, 9));
  }
  // ---- the RIGHT arm: rest -> the WAVE (312-332) -> the pocket (356-362) -> the BULB beside his chest (365-372) -> SQUEEZE 374 ----
  const restR = arm3(J, shR, [shR[0] - 0.09 * UM, shR[1] + 0.5 * UM, 0.04 * UM], [-1, 0.25, -0.35], handP("rest", -1, false), { ex: 0.12 }, SL);
  // QA fix A1 / B8: the hello wave lands while he scoots in (306-322), short + high: never across BEAN once the glide lands
  const wv = ramp(f, 306, 5) * (1 - ramp(f, 318, 6));
  const wave = arm3(J, shR, [shR[0] - 0.15 * UM, shR[1] - 0.26 * UM, 0.14 * UM], [-0.6, 1, -0.3], { ...handP("open", -1, true), pt: 0.5 }, { ha: -0.25 + 0.38 * Math.sin((f - 306) * 0.85) }, SL);
  const pocket = arm3(J, shR, [shR[0] - 0.12 * UM, shR[1] + 0.52 * UM, 0.1 * UM], [-1, 0.25, -0.35], handP("grip", -1, false), { ha: -0.15 }, SL);
  const bulbUp = arm3(J, shR, [shR[0] - 0.2 * UM, shR[1] + 0.22 * UM, 0.2 * UM], [-1, 0.45, -0.35], mixHand(handP("grip", -1, false), handP("fist", -1, false), sm(S.click)), { ha: -0.3 }, SL);
  let armR = mixArmS(restR, wave, wv);
  if (f >= 356) armR = mixArmS(mixArmS(restR, pocket, ramp(f, 356, 6)), bulbUp, sm(S.bulb));
  const bulb = f >= 362 ? 1 : 0;
  const lk = keys(f, [[300, 0, 0], [326, 0, 0], [330, 0.8, -0.5], [341, 0.6, 0.1], [346, 0.8, 0.05], [352, -0.2, 0], [376, -0.2, 0], [380, -0.6, 0.15], [420, -0.6, 0.15]]);
  return {
    pelvis, lean, armR, armL, e, lid, look: [lk[0], lk[1]], gog: sm(S.goggles), tilt: 0.06 * yank - 0.04 * wv + 0.05 * bump(f, 378, 12), headDy: 0.015 * UM * bump(f, 378, 12),
    bulb, squash: S.click, tip, ph: Math.floor(f / 2) % 2,
  };
};
const sciHead = (s: SciS): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + 0.03 * UM + s.headDy]; };
const goggleDraw = (p: Pen, a: number, gog: number, glint: number, part: "strap" | "lens") => {
  const y = lerp(-0.6 * a, -0.06 * a, gog), r = 0.27 * a;
  if (part === "strap") { const st = thru([-1.0 * a, y + 0.02 * a], [0, y - 0.06 * a], [1.0 * a, y + 0.02 * a], 10); p.stroke(st, 0.11 * a + 8, INK); p.stroke(st, 0.11 * a, "#3a3a4a"); return; }
  for (const sd of [-1, 1]) {
    const x = sd * 0.37 * a;
    p.ell(x, y, r * 1.12, r * 1.08, "#5a5a6a", 5);
    p.ell(x, y, r * 0.86, r * 0.84, rgba(GL_PAL.goggles, 0.55 + 0.25 * gog), 3.5);
    p.arc(x - r * 0.15, y - r * 0.15, r * 0.55, r * 0.5, 200, 255, 0.07 * a, rgba(WHITE, 0.75 + 0.2 * glint));
    if (glint > 0.05) glow(p, x - r * 0.3, y - r * 0.3, r * 0.9, "#bff6ff", 0.6 * glint);
  }
  p.stroke([[-0.37 * a + r * 1.1, y], [0.37 * a - r * 1.1, y]], 0.06 * a, "#5a5a6a");
};
const drawSci = (p: Pen, s: SciS, lt: number, rigP: P2, glint: number) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  // legs + shoes (up on tiptoe for the ring)
  const legs = legsTo(s.pelvis, [-0.1, 0.1], 0, [0.02 * s.tip, 0.02 * s.tip]);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, SCI.pants, SCI.pantsDk); shoe(p, Lg.A, sd, SCI.shoe, SCI.shoeDk, -sd * 0.25 * s.tip); }
  g.save(); g.translate(s.pelvis[0], s.pelvis[1]); g.rotate(s.lean); g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  // the LONG coat tails (open at the front: the trousers show between them), down to the knees
  const hem = s.pelvis[1] + 0.27 * UM;
  for (const sd of [-1, 1]) {
    const tail: P2[] = [[tc[0] + sd * 0.015 * UM, tc[1] + 0.05 * UM], [tc[0] + sd * TORSO_RX * 1.02, tc[1] - 0.02 * UM], [tc[0] + sd * TORSO_RX * 1.18, hem], [tc[0] + sd * 0.045 * UM, hem + 0.012 * UM]];
    p.poly(tail, GL_PAL.coat, 5); p.stroke([[tc[0] + sd * 0.13 * UM, hem - 0.12 * UM], [tc[0] + sd * 0.15 * UM, hem - 0.02 * UM]], 3, rgba(INK, 0.25));
  }
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(SCI.skin, [0.92, 0.82, 0.84]), 4.5);
  const tp = torsoPts(tc, 1.08, 71);
  p.shadedFill(tp, GL_PAL.coat, GL_PAL.coatDk, lt, TORSO_RX, 0.4);
  const top = tc[1] - TORSO_RY;
  p.clip(tp, () => {
    // the pale-blue shirt in the coat's V + the lapels + buttons + the chest pocket with two pens
    p.poly([[tc[0] - 0.09 * UM, top - 0.02 * UM], [tc[0] + 0.09 * UM, top - 0.02 * UM], [tc[0], top + 0.24 * UM]], "#bcd8f4", 3.5);
    for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.09 * UM, top - 0.02 * UM], [tc[0] + sd * 0.02 * UM, top + 0.25 * UM], [tc[0] + sd * 0.15 * UM, top + 0.12 * UM]], mul(GL_PAL.coat, [0.96, 0.97, 1]), 3.5);
    for (let i = 0; i < 3; i++) p.ell(tc[0] - 0.012 * UM, top + (0.3 + i * 0.07) * UM, 0.011 * UM, 0.011 * UM, "#dfe4ee", 2.4);
    const px = tc[0] + 0.09 * UM, py = top + 0.2 * UM;
    p.stroke([[px + 0.005 * UM, py], [px + 0.005 * UM, py - 0.05 * UM]], 0.012 * UM, "#3a6ad8"); p.stroke([[px + 0.03 * UM, py], [px + 0.03 * UM, py - 0.04 * UM]], 0.012 * UM, "#e0303a");
    p.poly(rrect(px - 0.02 * UM, py - 0.01 * UM, px + 0.06 * UM, py + 0.06 * UM, 3), mul(GL_PAL.coat, [0.95, 0.96, 1]), 3);
  });
  p.poly(tp, null, 5);
  // the RED BOW TIE
  local(p, tc[0], top + 0.02 * UM, 0, () => {
    for (const sd of [-1, 1]) p.poly([[0, 0], [sd * 0.06 * UM, -0.03 * UM], [sd * 0.06 * UM, 0.03 * UM]], GL_PAL.bowtie, 3.5);
    p.ell(0, 0, 0.016 * UM, 0.016 * UM, mul(GL_PAL.bowtie, [0.85, 0.8, 0.8]), 3);
  });
  g.restore();
  // the shutter bulb's cable: out of his right coat pocket (or his fist), down + across to the camera on its tripod
  const pk = rotP([tc[0] - 0.13 * UM, s.pelvis[1] + 0.02 * UM], s.pelvis, s.lean);
  const hb: P2 = s.bulb ? handPt(s.armR, [0, -PALM_C]) : pk;
  const mid: P2 = [lerp(hb[0], rigP[0], 0.5), Math.max(hb[1], rigP[1]) + 0.18 * UM];
  p.stroke(thru(hb, mid, rigP, 16), 7, INK); p.stroke(thru(hb, mid, rigP, 16), 3.5, "#3a3a44");
  // the head: the side hair, the face, the goggles' strap, the wild grey hair on top, the goggles' lenses
  const hc = sciHead(s);
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A;
    for (const sd of [-1, 1]) p.poly(puffPts(sd * 0.92 * a, -0.32 * a, 0.3 * a, 0.36 * a, 7, 11 + sd, 1.2), GL_PAL.sciHair, 4.5);
    headShape(p, a, SCI.skin, lt, 37);
    face(p, { e: s.e, look: s.look, k: 1 }, a, SCI.skin, s.lid, { nose: mul(SCI.skin, [1.0, 0.76, 0.72]) });
    goggleDraw(p, a, s.gog, glint, "strap");
    p.poly(puffPts(0.02 * a, -0.92 * a, 0.62 * a, 0.3 * a, 9, 5, 1.28), GL_PAL.sciHair, 4.5);
    p.poly(puffPts(-0.3 * a, -1.12 * a, 0.22 * a, 0.16 * a, 6, 8, 1.3), GL_PAL.sciHair, 4);
    p.poly(puffPts(0.34 * a, -1.1 * a, 0.2 * a, 0.15 * a, 6, 9, 1.3), GL_PAL.sciHair, 4);
    goggleDraw(p, a, s.gog, glint, "lens");
  });
  p.ol = olS;
};
/** the scientist's arms (+ the bulb in his RIGHT fist), on the arms card */
const drawSciArms = (p: Pen, s: SciS) => {
  const olS = p.ol; p.ol = 5;
  const sq = s.squash;
  const bulbDraw = (q: Pen) => {
    if (!s.bulb) return;
    local(q, 0, -PALM_C, 0, () => {
      q.ell(0, 0.005 * UM, 0.045 * UM * (1 + 0.3 * sq), 0.04 * UM * (1 - 0.3 * sq), "#2a2a30", 4.5);
      q.ell(-0.015 * UM, -0.01 * UM, 0.012 * UM, 0.008 * UM, rgba(WHITE, 0.4), 0);
    });
  };
  rlArm(p, dress({ ...s.armR, under: bulbDraw }, SCI)); rlArm(p, dress(s.armL, SCI));
  p.ol = olS;
};

// ======================================================================================================================
// THE CELL CREW
// ======================================================================================================================
const WK: Look = { skin: "#ffd2ae", pants: GL_PAL.overall, pantsDk: GL_PAL.overallDk, shoe: "#5a3424", shoeDk: "#2e1a12", cloth: "#3a5ab8", clothDk: "#24387a", cuff: "#24387a", sleeveK: 0.5 };
const W_SC = BEAN_SC * WORKER_SC;
type WkS = {
  pelvis: P2; lean: number; armR: ArmX; armL: ArmX; e: Expr; look: P2; tilt: number; hat: number; hop: number;
  food: { c: P2; k: number; kind: string; r: number } | null;
};
/** the food's radius on a worker card (card units: 0.07 m at the world scale) */
const FOOD_RU = (0.07 / WORKER_SC) * UM;
const foodDraw = (p: Pen, c: P2, r: number, kind: string, k: number) => {
  if (k < 0.02) return;
  local(p, c[0], c[1], 0, () => {
    if (kind === "apple") {
      p.stroke([[0, -r * 0.8], [r * 0.12, -r * 1.2]], r * 0.16, "#6a3a1a");
      p.ell(0, 0, r, r * 0.92, GL_PAL.apple, 4.5); p.ell(-r * 0.35, -r * 0.35, r * 0.25, r * 0.16, rgba(WHITE, 0.6), 0, 0, 360, -0.6);
      local(p, r * 0.3, -r * 1.05, -0.5, () => p.ell(0, 0, r * 0.3, r * 0.14, "#5ab83a", 3));
    } else if (kind === "pear") {
      p.poly(blobPts(0, 0, { a: r * 0.9, b: r * 1.05, nTop: 1.6, nBot: 2.2, egg: 0.35, asym: 0, rot: 0, noise: 0, seed: 3 }, 40), GL_PAL.pear, 4.5);
      p.stroke([[0, -r * 0.9], [r * 0.1, -r * 1.25]], r * 0.14, "#6a3a1a"); p.ell(-r * 0.3, -r * 0.1, r * 0.2, r * 0.3, rgba(WHITE, 0.45), 0);
    } else if (kind === "cheese") {
      p.poly(blobPts(0, 0, { a: r * 1.0, b: r * 0.8, nTop: 2.6, nBot: 2.6, egg: 0, asym: 0, rot: 0, noise: 0, seed: 4 }, 40), GL_PAL.cheese, 4.5);
      for (const [x, y, q] of [[-0.4, -0.15, 0.18], [0.3, 0.2, 0.14], [0.35, -0.3, 0.1]] as [number, number, number][]) p.ell(x * r, y * r, q * r, q * r, "#e8b830", 2);
    } else {
      p.ell(0, 0, r * 1.12, r * 0.86, GL_PAL.roll, 4.5);
      for (const x of [-0.35, 0, 0.35]) p.stroke(thru([x * r - r * 0.15, -r * 0.45], [x * r, -r * 0.3], [x * r + r * 0.15, -r * 0.45], 6), 3, rgba("#a8642a", 0.8));
      p.ell(-r * 0.4, -r * 0.35, r * 0.28, r * 0.12, rgba(WHITE, 0.45), 0);
    }
  }, k);
};
/** WORKER A at (id, t) */
const workerA = (id: number, t: number, J: Proj): WkS => {
  const f = t * FPS, L = Math.hypot(BELT_B[0] - BELT_A[0], BELT_B[2] - BELT_A[2]), gq = ITEM_GAP / L;
  // the item in his hands: the one just before the belt (u in [-gap, 0))
  let k = 0;
  for (let i = 0; i < 60; i++) { if (foodAt(id, t, i).u < 0) { k = i; break; } }
  const Fd = foodAt(id, t, k), q = cl01((Fd.u + gq) / gq), rf = FOOD_RU;
  // key points on his card: the crate top, his chest, the belt start (u = 0)
  const pr = (X: V3): P2 => J.pr(J.w3(X));
  const crate = pr(at(CELL, CRATE_L[0] + 0.12, 0.42, CRATE_L[2] + 0.05)), belt = pr(at(CELL, BELT_A[0], BELT_A[1] + 0.06, BELT_A[2]));
  const chest: P2 = [300 - 0.1 * UM, 975 - 0.86 * UM];
  const cheer = ramp(f, 121, 4) * (1 - ramp(f, 131, 6));
  const bend = q < 0.3 ? sm(q / 0.12) * (1 - sm((q - 0.24) / 0.06)) : 0;
  let fc: P2;
  if (q < 0.3) fc = [lerp(chest[0], crate[0], sm(q / 0.18)), lerp(chest[1], crate[1], sm(q / 0.18))];
  else if (q < 0.62) { const v = sm((q - 0.3) / 0.32); fc = [lerp(crate[0], chest[0], v), lerp(crate[1], chest[1], v)]; }
  else { const v = sm((q - 0.62) / 0.33); fc = [lerp(chest[0], belt[0], v), lerp(chest[1], belt[1], v) - 0.06 * UM * Math.sin(Math.PI * v)]; }
  fc = [fc[0], fc[1] - 0.05 * UM * cheer];
  const held = q >= 0.2 && q < 0.97, fk = sm((q - 0.2) / 0.08);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + 0.07 * UM * bend - 0.05 * UM * bump(f, 121, 10)];
  const lean = -0.32 * bend - 0.05 * sm(cl01((q - 0.62) / 0.3));
  const sh = bodyPts(pelvis, lean);
  // both hands ON the food's sides (palms in), or open just apart when empty (reaching into the crate / letting go)
  const gap = held ? rf * 1.05 : rf * 1.45;
  const hand = (sd: -1 | 1): ArmX => {
    const S = sd < 0 ? sh.shR : sh.shL, P: P2 = [fc[0] + sd * gap, fc[1] + 0.01 * UM];
    const z = reachZ(J, S, P, 0.18 * UM, L_UP + L_FORE);
    const H = mixHand({ ...handP("open", sd, false), tw: 0.4 }, handP("grip", sd, false), held ? 0.55 : 0);
    return armOnto(J, S, P, z, [0, -PALM_C], -sd * Math.PI * 0.5, H, [sd, 0.5, -0.4]);
  };
  const e: Expr = cheer > 0.3 ? "beam" : bend > 0.4 ? "strain2" : "jolly";
  return {
    pelvis, lean, armR: hand(-1), armL: hand(1), e, look: [-0.6, 0.15 + 0.4 * bend], tilt: -0.06, hat: 0.03 * UM * bump(f, 121, 10), hop: bump(f, 121, 10),
    food: held ? { c: fc, k: fk, kind: Fd.kind, r: rf } : q >= 0.97 ? { c: belt, k: 1, kind: Fd.kind, r: rf } : null,
  };
};
/** WORKER B at (id, t) */
const workerB = (id: number, t: number, J: Proj): WkS => {
  const f = t * FPS, Cl = cellAt(id, t), G = leverAt(id, t).grip;
  const heave = ramp(f, 104, 4) * (1 - ramp(f, 119, 3)), knock = bump(f, 119, 10), cheer = ramp(f, 121, 4) * (1 - ramp(f, 136, 6));
  const pelvis: P2 = [PELVIS0[0] + 0.02 * UM * knock, PELVIS0[1] + (0.07 * Cl.lever * (1 - cheer) - 0.06 * bump(f, 123, 10)) * UM];
  // he leans INTO the lever (screen-left); ONE hand (his right, the near one) works it: the grip is above + left of his head, so the far
  // arm would cross his face. The far hand rests in a fist on his hip (elbow out) = the "heave-ho" pose.
  const onLever = 1 - cheer;
  const lean = (-0.1 * heave - 0.08) * onLever + 0.16 * knock - 0.04 * cheer;
  const sh = bodyPts(pelvis, lean);
  const kp = J.pr(J.w3(G)), WL: [number, number] = [L_UP * 1.15, L_FORE * 1.15];
  const fist = (): ArmX => {
    const S = sh.shR, P: P2 = [kp[0], kp[1] - 0.01 * UM];
    const z = reachZ(J, S, P, 0.12 * UM, WL[0] + WL[1]);
    return armOnto(J, S, P, z, [0, -PALM_C], -0.6, handP("grip", -1, false), [-1, 0.5, -0.4], {}, WL);
  };
  const hip = (): ArmX => {
    const S = sh.shL;
    // QA fix B7: the elbow bends OUT in the card plane (it went back into depth: a foreshortened upper arm + a long noodle forearm)
    return arm3(J, S, [S[0] + 0.17 * UM, S[1] + 0.38 * UM, 0.0], [1, -0.05, 0.05], handP("fist", 1, false), { ha: 2.3 }, WL);
  };
  const cheerArm = (sd: -1 | 1): ArmX => {
    const S = sd < 0 ? sh.shR : sh.shL;
    return arm3(J, S, [S[0] + sd * 0.22 * UM, S[1] - 0.04 * UM, 0.14 * UM], [sd, 0.6, -0.3], { ...handP("open", sd, true), pt: 0.5 }, { ha: sd * 0.4 }, WL);
  };
  const armR = mixArmS(cheerArm(-1), fist(), onLever), armL = mixArmS(cheerArm(1), hip(), onLever);
  const e: Expr = cheer > 0.3 ? "laugh" : knock > 0.3 ? "startle" : heave > 0.3 ? "strain2" : "determined";
  return { pelvis, lean, armR, armL, e, look: [-0.5, -0.5 * onLever], tilt: -0.05 + 0.1 * knock, hat: 0.05 * UM * knock + 0.03 * UM * bump(f, 123, 10), hop: bump(f, 123, 10), food: null };
};
const wkHead = (s: WkS): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + 0.03 * UM]; };
const drawWorker = (p: Pen, s: WkS, lt: number, seed: number, arms: boolean) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  const legs = legsTo(s.pelvis, [-0.11, 0.1], 0.1, [0.03 * s.hop, 0.03 * s.hop]);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, WK.pants, WK.pantsDk); shoe(p, Lg.A, sd, WK.shoe, WK.shoeDk); }
  g.save(); g.translate(s.pelvis[0], s.pelvis[1]); g.rotate(s.lean); g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(WK.skin, [0.92, 0.82, 0.84]), 4.5);
  const tp = torsoPts(tc, 1.06, seed);
  p.shadedFill(tp, WK.cloth, WK.clothDk, lt, TORSO_RX, 0.4);
  const top = tc[1] - TORSO_RY;
  p.clip(tp, () => {
    // THE OVERALLS: the bib + the straps + a front pocket + two brass buttons + a soot smudge
    p.poly([[tc[0] - 0.4 * UM, tc[1] + 0.02 * UM], [tc[0] - 0.12 * UM, tc[1] + 0.02 * UM], [tc[0] - 0.12 * UM, top + 0.18 * UM], [tc[0] + 0.12 * UM, top + 0.18 * UM], [tc[0] + 0.12 * UM, tc[1] + 0.02 * UM], [tc[0] + 0.4 * UM, tc[1] + 0.02 * UM], [tc[0] + 0.4 * UM, tc[1] + 0.5 * UM], [tc[0] - 0.4 * UM, tc[1] + 0.5 * UM]], GL_PAL.overall, 4);
    for (const sd of [-1, 1]) { p.stroke([[tc[0] + sd * 0.1 * UM, top + 0.19 * UM], [tc[0] + sd * 0.15 * UM, top - 0.02 * UM]], 0.045 * UM, GL_PAL.overallDk); p.ell(tc[0] + sd * 0.09 * UM, top + 0.2 * UM, 0.016 * UM, 0.016 * UM, GL_PAL.brass, 2.5); }
    p.poly(rrect(tc[0] - 0.07 * UM, top + 0.25 * UM, tc[0] + 0.07 * UM, top + 0.34 * UM, 4), GL_PAL.overallDk, 3);
    glow(p, tc[0] + 0.1 * UM, tc[1] + 0.12 * UM, 0.07 * UM, GL_PAL.soot, 0.45);
  });
  p.poly(tp, null, 5);
  g.restore();
  const hc = wkHead(s);
  local(p, hc[0], hc[1], s.tilt + s.lean * 0.6, () => {
    const a = HEAD_A;
    headShape(p, a, WK.skin, lt, seed);
    face(p, { e: s.e, look: s.look, k: 1 }, a, WK.skin, 0, { nose: mul(WK.skin, [1.0, 0.78, 0.74]), shift: -0.35 });
    // sooty cheeks (soft grey smudges + a dab on the brow)
    for (const [x, y, r] of [[-0.62, 0.32, 0.2], [0.5, 0.36, 0.16], [0.1, -0.5, 0.1]] as [number, number, number][]) glow(p, x * a, y * a, r * a, GL_PAL.soot, 0.55);
    // THE HARD HAT (a yellow dome + brim + ridge; it pops up on the hop / the ROAR)
    local(p, 0, -s.hat, 0, () => {
      p.poly(thru([-0.95 * a, -0.48 * a], [0, -1.45 * a], [0.95 * a, -0.48 * a], 16), GL_PAL.hardhat, 5);
      p.poly(rrect(-1.12 * a, -0.56 * a, 1.12 * a, -0.42 * a, 0.07 * a), mul(GL_PAL.hardhat, [0.92, 0.85, 0.7]), 5);
      p.stroke(thru([0, -0.5 * a], [0.05 * a, -1.0 * a], [0, -1.2 * a], 8), 0.12 * a, mul(GL_PAL.hardhat, [0.9, 0.82, 0.6]));
      p.ell(-0.42 * a, -0.86 * a, 0.18 * a, 0.08 * a, rgba(WHITE, 0.5), 0, 0, 360, -0.6);
    });
  });
  if (arms) drawWorkerArms(p, s);
  p.ol = olS;
};
const drawWorkerArms = (p: Pen, s: WkS) => {
  const olS = p.ol; p.ol = 5;
  // the far hand (his LEFT = screen-right side) first, the food between them, the near hand over it: both palms ON the food's sides
  rlArm(p, dress(s.armL, WK));
  if (s.food && s.food.k > 0.02) foodDraw(p, s.food.c, s.food.r, s.food.kind, s.food.k);
  rlArm(p, dress(s.armR, WK));
  p.ol = olS;
};

// ======================================================================================================================
// THE MOTHS
// ======================================================================================================================
/** the moth (design units: the body centre at (300, 500), wingspan ~360): flap -1..1 (continuous), sit 0..1 (landed: the wings settle) */
const mothDraw = (p: Pen, flap: number, sit: number) => {
  const W = 150, g = p.g; g.lineCap = "round";
  const sy = lerp(0.45 + 0.55 * (0.5 + 0.5 * flap), 0.88 + 0.1 * flap, sit);
  // the wings (behind the body): big rounded fore-wings + smaller hind-wings, each with a brown eye-spot
  for (const sd of [-1, 1]) {
    local(p, 300 + sd * 18, 490, sd * (0.18 - 0.12 * sit), () => {
      p.ell(sd * W * 0.55, -22, W * 0.58, W * 0.42, GL_PAL.mothWing, 6);
      p.ell(sd * W * 0.6, -26, W * 0.17, W * 0.15, GL_PAL.mothSpot, 3.5); p.ell(sd * W * 0.6, -26, W * 0.07, W * 0.065, "#fff4dc", 0);
      p.arc(sd * W * 0.5, -30, W * 0.38, W * 0.26, sd < 0 ? 200 : 300, sd < 0 ? 240 : 340, 4, rgba(WHITE, 0.55));
      p.ell(sd * W * 0.38, 46, W * 0.36, W * 0.28, mul(GL_PAL.mothWing, [1.04, 1.02, 0.98]), 5.5);
      p.ell(sd * W * 0.42, 50, W * 0.09, W * 0.08, GL_PAL.mothSpot, 3);
    }, 1, sy);
  }
  // the feathery antennae (two soft curls with fluffy tips)
  for (const sd of [-1, 1]) {
    const a: P2 = [300 + sd * 14, 440], b: P2 = [300 + sd * 58, 372], c: P2 = [300 + sd * 44, 402];
    p.stroke(thru(a, c, b, 10), 5, INK);
    for (let i = 1; i < 5; i++) { const u = i / 5, q: P2 = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)]; p.stroke([q, [q[0] + sd * 10, q[1] - 5]], 3.2, INK); }
    p.ell(b[0], b[1], 10, 10, GL_PAL.moth, 3.5);
  }
  // the round FLUFF-BALL body + the fluffy collar + the tiny happy face
  p.poly(puffPts(300, 500, 62, 66, 11, 7, 1.12), GL_PAL.moth, 6);
  p.poly(puffPts(300, 452, 46, 24, 8, 3, 1.18), "#fffaf0", 4);
  p.ell(282, 490, 8, 9.5, INK, 0); p.ell(318, 490, 8, 9.5, INK, 0); p.dot(279, 486, 3, WHITE); p.dot(315, 486, 3, WHITE);
  p.stroke(thru([290, 512], [300, 519], [310, 512], 6), 3.8, INK);
  glow(p, 268, 510, 14, "#ff8a9a", 0.55); glow(p, 332, 510, 14, "#ff8a9a", 0.55);
};
const MOTH_BB: BB = [90, 330, 510, 600];
/** the moth's card scale: the 360-unit wingspan = ~0.09 m (>= 5 % of the C4meme frame width) */
const M_SC = 0.09 / (360 * 0.00216);

// ======================================================================================================================
// exports
// ======================================================================================================================
/** the head centre (world) of a supporting character */
export const glCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "scientist") { const O = scientistSoles(id, t), C: V3 = [O[0], 1.4, O[2] + 3], K = cardOf(O, S_SC, C), J = projector(K, C); return unitW(K, sciHead(sciState(id, t, J))); }
  if (who === "workerA" || who === "workerB") { const O = workerSoles(id, t, who === "workerA" ? "A" : "B"); return at(O, 0, 1.28 * WORKER_SC, 0.02); }
  return mothAt(id, t, 0).C;
};
/** headPt: a head-local point of BEAN (head units, B_A the radius) -> world, on his drawn card (the moth lands on the DRAWN cheek bulb) */
export const glChars = (out: Stage, B: CamB, id: number, t: number, C: V3, headPt: (v: P2) => V3, bulbR: number) => {
  const P = out.places, lt = -2.3, f = t * FPS;
  if (id === 3) {
    const O = scientistSoles(id, t), K = cardOf(O, S_SC, C), J = projector(K, C), s = sciState(id, t, J);
    const rigP = J.pr(J.w3(at(RIG_L, 0, 1.08, 0)));
    const glint = superCamAt(id, t).goggles * (f >= 347 ? 1 : 0);
    const hc = sciHead(s), bb = bbOf([[hc[0], hc[1] - 1.6 * HEAD_A], [hc[0] - 1.5 * HEAD_A, hc[1]], [hc[0] + 1.5 * HEAD_A, hc[1]], [300 - 0.34 * UM, 995], [300 + 0.34 * UM, 995], rigP], 0.08 * UM);
    windowed(P, B, `sci|${fkey({ ...s, armR: 0, armL: 0 })}|${fkey(handPt(s.armR, [0, 0]))}|${Math.round(glint * 10)}`, K, bb, (p) => drawSci(p, s, lt, rigP, glint), { shadow: true, cap: 1280 });
    // the arms card: in front of the wall switch while he reaches along the wall (the fist draws over the ring / the toggle)
    const Ka = armsCardFor(K, C, f >= 324 && f < 362 ? switchAt(id, t).C : null, 0.25);       // cam pass: 0.1 let the toggle's outline show through the fist
    const apts: P2[] = [];
    for (const A of [s.armR, s.armL]) apts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] - 0.16 * UM, A.W[1] - 0.18 * UM], [A.W[0] + 0.16 * UM, A.W[1] + 0.12 * UM]);
    windowed(P, B, `sciArms|${fkey({ r: armKey(s.armR), l: armKey(s.armL), b: s.bulb, q: Math.round(s.squash * 10) })}|${Ka.S.toFixed(4)}`, Ka, bbOf(apts, 0.08 * UM), (p) => drawSciArms(p, s), { cap: 1280 });
    blob(out, O[0], O[1], O[2], SCI_SC, 0.75);
  }
  if (id === 2) {
    for (const w of ["A", "B"] as const) {
      const O = workerSoles(id, t, w), K = cardOf(O, W_SC, C), J = projector(K, C), s = w === "A" ? workerA(id, t, J) : workerB(id, t, J);
      const hc = wkHead(s), pts: P2[] = [[hc[0], hc[1] - 1.75 * HEAD_A], [hc[0] - 1.6 * HEAD_A, hc[1]], [hc[0] + 1.6 * HEAD_A, hc[1]], [300 - 0.32 * UM, 995], [300 + 0.32 * UM, 995]];
      for (const A of [s.armR, s.armL]) pts.push([A.E[0], A.E[1]], [A.W[0] - 0.17 * UM, A.W[1] - 0.2 * UM], [A.W[0] + 0.17 * UM, A.W[1] + 0.12 * UM]);
      if (s.food) pts.push([s.food.c[0] - 2 * s.food.r, s.food.c[1] - 2 * s.food.r], [s.food.c[0] + 2 * s.food.r, s.food.c[1] + 2 * s.food.r]);
      const sk = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL) });
      if (w === "A") windowed(P, B, `workerA|${sk}`, K, bbOf(pts, 0.08 * UM), (p) => drawWorker(p, s, lt, 41, true), { shadow: true, cap: 1280 });
      else {
        // WORKER B: the body card + the arms on a card in front of the lever knob (the fists close OVER the knob)
        windowed(P, B, `workerB|${fkey({ ...s, armR: 0, armL: 0 })}`, K, bbOf(pts, 0.08 * UM), (p) => drawWorker(p, s, lt, 53, false), { shadow: true, cap: 1280 });
        const Ka = armsCardFor(K, C, leverAt(id, t).grip, 0.06);
        const apts: P2[] = [];
        for (const A of [s.armR, s.armL]) apts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0], A.W[1]], [A.W[0] - 0.16 * UM, A.W[1] - 0.18 * UM], [A.W[0] + 0.16 * UM, A.W[1] + 0.12 * UM]);
        windowed(P, B, `workerBArms|${fkey({ r: armKey(s.armR), l: armKey(s.armL) })}|${Ka.S.toFixed(4)}`, Ka, bbOf(apts, 0.08 * UM), (p) => drawWorkerArms(p, s), { cap: 1024 });
      }
      blob(out, O[0], O[1], O[2], WORKER_SC, 0.75);
    }
  }
  if (id === 4) {
    const Hs: V3 = at(BEAN_L, 0, BEAN_HEAD_Y, 0.02), landS = at(Hs, MOTH_LAND[0], MOTH_LAND[1], MOTH_LAND[2]);
    // the DRAWN head + the outer-lower edge of the LEFT cheek bulb (head-local), pulled a touch toward the lens (in front of his card)
    const H = headPt([0, 0]);
    const toC = (X: V3, d: number): V3 => { const v: V3 = [C[0] - X[0], C[1] - X[1], C[2] - X[2]], n = Math.hypot(v[0], v[1], v[2]) || 1; return [X[0] + (v[0] / n) * d, X[1] + (v[1] / n) * d, X[2] + (v[2] / n) * d]; };
    const land = toC(headPt([0.86 * 114, 0.5 * 114]), 0.06 + 0.4 * bulbR);
    for (const i of [0, 1] as const) {
      const M = mothAt(id, t, i);
      if (M.on < 0.5) continue;
      let X: V3;
      if (i === 0) {
        const u = sm((f - 590) / 28);
        X = [M.C[0] + (land[0] - landS[0]) * u + (H[0] - Hs[0]) * (1 - u), M.C[1] + (land[1] - landS[1]) * u + (H[1] - Hs[1]) * (1 - u), M.C[2] + (land[2] - landS[2]) * u + (H[2] - Hs[2]) * (1 - u)];
        if (f >= 618) X = land;
      } else X = toC([M.C[0] + H[0] - Hs[0], M.C[1] + H[1] - Hs[1], M.C[2] + H[2] - Hs[2]], 0.04);
      const sit = i === 0 ? sm((f - 615) / 5) : 0, fl = Math.round((i === 0 && f >= 618 ? 0.45 * Math.sin(f * 0.35) : M.flap) * 8) / 8;
      // the card: its design point (300, 500) (the fluff-ball's centre) sits exactly ON X
      const K0 = cardOf(X, M_SC, C), c0 = unitW(K0, [300, 500]), K: Card = { ...K0, O: [2 * X[0] - c0[0], 2 * X[1] - c0[1], 2 * X[2] - c0[2]] };
      windowed(P, B, `moth${i}|${fl}|${Math.round(sit * 10)}`, K, MOTH_BB, (p) => mothDraw(p, fl, sit), { cap: 1024 });
    }
  }
};
