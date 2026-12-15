// OWNER: agent c (cast). The supporting characters of "Blink Blackout" (window cards) + BEAN's REFLECTION on the cinema screen, on the shared
// figure kit (cast_bl_kit: long sleeves to the wrist) + the ONE limb design (arm3) + the ONE finger-level hand + the cute eyes (cast_bl_eye).
// Every hand is OPEN, a GRIP (the round safety scissors, the tape roll), a PRESS (a FLAT glove on the strip / patting the tape) or a REST (a
// flat glove on the glass). No point anywhere. Every move blends WRIST TARGETS on paths that never dip (mixUp); safeT wherever a twist passes
// edge-on. The editor's hands work ON the chest-height glass top.
//   THE EDITOR (shot 3): a small friendly older bean: a green EYESHADE VISOR, round glasses, a big grey moustache + grey side tufts, a cosy
//     MUSTARD CARDIGAN (open over a white shirt, buttons), WHITE COTTON GLOVES. He stands behind the tall light-box desk (only his shoulders +
//     head rise above its far edge; his sleeves come forward over the glass). 407 looks up at the screen; 458-484 the SLY smile + a shrug
//     (shoulders up, a sideways smirk at the lens, half-lidded); 512-534 the round SAFETY SCISSORS (pink round finger loops, short ROUNDED
//     blades pointing DOWN, never at anyone) rise in his RIGHT glove over the strip and SNIP ON 523 (the blades close at snipAt); 552-586 the
//     clear TAPE ROLL in his LEFT glove lays tape across the joint (his right glove holds the strip flat); 581-598 the PAT (a flat right glove);
//     from 586 a proud grin; 604-612 the SNEAKY WINK (screen-right eye shut with lashes, a cheeky grin).
//   BEAN's REFLECTION (shot 3, on the cinema screen inside the oval mirror rim: head + striped shoulders, BIG, the whole head inside the oval,
//     clipped to it, a soft warm screen glaze, mirrored): fades in with screenAt.mirror 446-458; curious 446-506; THE MEME 508-584 "THE STARING
//     CONTEST" (cheeks PUFFED, lips SEALED in a tiny wobbly pout, brows pushed UP + quivering, eyes round + FIXED, the lids trembling but NEVER
//     closing, a sweat bead sliding down his temple) -> 588-619 "THE SUSPICIOUS SQUINT" (his screen-right eye narrowed (both lids), the other
//     round, the brow on the squint side down, the other up, lips pursed to one side, one cheek still puffed, a slow head tilt). NEVER blinks.
// CONTRACT NOTES (for the lead): (1) THE EDITOR stands ED_DZ = 0.2 m nearer the desk than EDITOR_L (z -0.12, against the desk's back edge) on
// a hidden ED_UP = 0.1 m step: from EDITOR_L his gloves cannot reach the strip (0.62 m away) and the glass top would sit at his chin. His card
// is drawn ED_NEAR m nearer the lens at the same screen footprint (so his gloves + the scissors draw IN FRONT of the desk top); his body is
// clipped at the desk's far edge. (2) THE REFLECTION is drawn at REFL_K = 1.7 x BEAN (not REFL_SC 2.2: at 2.2 his hair + chin leave the
// MIRROR_RX x MIRROR_RY oval), its head centre REFL_DY = -0.04 m below REFL_HEAD; headAt(3, t, "refl") returns the drawn head.
import { Pen, INK, mul } from "../bridge/toon";
import { Stage } from "../bridge/cast";
import { V3, FPS, BL_PAL, EDITOR_SC, REFL_HEAD, EDIT, SCREEN_C, MIRROR_RX, MIRROR_RY, DESK_Y, DESK_C, DESK_D, DARK_IDX, editorSoles, editorAt, screenAt, memeAt, cycSin } from "./story";
import { CamB, Card, nearer, cardOf } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, cl01, mixP } from "./cast_kit";
import { UM, handP, palmOf, PALM_C, BEAN_SC, HandP, L_UP } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, HEAD_K, HEAD_Y_M } from "./cast_rl_bean";
import { headDefaultsNB, nbHead, EYE_X, EYE_Y, NbHeadS } from "./cast_nb";
import { B_A, SKIN_B } from "./cast_bean";
import { F, fkey, sm, camOf, projector, Proj, arm3, armOnto, ArmX, armKey, windowed, bbOf } from "./cast_tn_kit";
import { snipAt, stripFrameAt } from "./body";
import { Look, sleeveArm, armPts, mixUp, safeT, drawTop, headShape, crewMouth, CMouth, roundGlasses } from "./cast_bl_kit";
import { cuteEye, EyeO } from "./cast_bl_eye";

type T3 = [number, number, number];
type Eye2 = { R: Omit<EyeO, "sd" | "skin">; L: Omit<EyeO, "sd" | "skin"> };
const LT = -2.3;
const HEAD_A = 0.235 * UM;
const k1 = (f: number, K: number[][]) => { if (f <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) { const A = K[i], B2 = K[i + 1]; if (f < B2[0]) return A[1] + (B2[1] - A[1]) * sm((f - A[0]) / (B2[0] - A[0])); } return K[K.length - 1][1]; };
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const hp = (n: "rest" | "flat" | "grip" | "open" | "fist", sd: -1 | 1, palm: boolean, o: Partial<HandP> = {}): HandP => ({ ...handP(n, sd, palm), ...o });

// ======================================================================================================================
// THE EDITOR
// ======================================================================================================================
export const ED_DZ = 0.2, ED_UP = 0.1, ED_NEAR = 0.5;
const ED_LOOK: Look = { skin: "#f6f2ea", cloth: BL_PAL.cardigan, clothDk: BL_PAL.cardiganDk, cuff: BL_PAL.cardiganDk, pants: "#4a4a5a", pantsDk: "#30303e", shoe: "#3a2a22", shoeDk: "#1a120e", sole: "#6a5a50" };
const ED_SKIN = "#f6c9a4";
/** metres -> the editor card's units */
const UE = UM / EDITOR_SC;
const edSoles = (id: number, t: number): V3 => at(editorSoles(id, t), 0, ED_UP, ED_DZ);
type Scis = { pivot: P2; tips: P2; open: number; k: number };
type Tape = { roll: P2; from: P2; quad: P2[]; k: number };
type EdS = { pelvis: P2; lean: number; shrug: number; aR: ArmX; aL: ArmX; hdy: number; tilt: number; shift: number; eyes: Eye2; m: CMouth; brow: number; clipY: number; scis?: Scis; tape?: Tape };
type EdPlan = { s: EdS; J: Proj; K: Card };
const edHead = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
/** the strip's joint (world): where the gap of the LAST navy frame closes up, right in front of him (the tape + the pat land here) */
const jointAt = (id: number, t: number): V3 => {
  const k = DARK_IDX[DARK_IDX.length - 1], a = stripFrameAt(id, t, k - 1), b = stripFrameAt(id, t, k + 1);
  return [(a[0] + b[0]) / 2, a[1], a[2]];
};

/** (QA A2) the editor's arms are SHORT + bent: upper 0.78 x BEAN's, forearm 0.85 x his upper (0.7 <= fore/upper <= 1.0) */
const ED_L: [number, number] = [0.78 * L_UP, 0.78 * 0.85 * L_UP];
const editorPlan = (id: number, t: number, C: V3): EdPlan => {
  const f = t * FPS, E = editorAt(id, t);
  const K0 = cardOf(edSoles(id, t), BEAN_SC * EDITOR_SC, C), J = projector(K0, C), K = nearer(K0, C, ED_NEAR);
  const W = (X: V3) => J.w3(X) as T3;
  const br = cycSin(f, 1, 0.3);
  const shrug = k1(f, [[462, 0], [467, 1], [473, 1], [480, 0]]);
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1]], lean = 0.003 * br, Bp = bodyPts(pelvis, lean);
  const lift = (0.035 * shrug - 0.004 * br) * UM;
  const shR: P2 = [Bp.shR[0], Bp.shR[1] - lift], shL: P2 = [Bp.shL[0], Bp.shL[1] - lift];
  // the gloves REST flat on the glass at the strip's back edge (R at frame 2, L at frame 5), fingers toward the lens
  const backZ = -0.075;
  const onGlass = (S: P2, sd: -1 | 1, X: V3, up = 0, flat = false): ArmX => {
    const P = W(at(X, 0, 0.012 + up, 0));
    return armOnto(J, S, [P[0], P[1]], P[2], [0, -PALM_C], sd * 2.75, hp(flat ? "flat" : "rest", sd, false), [sd, 0.35, -0.35], {}, ED_L);
  };
  // (QA A2) the gloves REST on the glass just in front of HIS OWN shoulders (a short bent arm), never reaching across the desk
  const glassY = stripFrameAt(id, t, 2)[1];
  const inFront = (S: P2, sd: -1 | 1): V3 => { const Sw = J.world([S[0], S[1], 0]); return [Sw[0] + sd * 0.03, glassY, Sw[2] + 0.17]; };
  void backZ;
  const restR = onGlass(shR, -1, inFront(shR, -1)), restL = onGlass(shL, 1, inFront(shL, 1));
  let aR = restR, aL = restL, scis: Scis | undefined, tape: Tape | undefined;
  // THE SCISSORS (his RIGHT glove: the finger loops in the fist, the blades DOWN, the tips ON the strip at snipAt ON 523)
  if (E.scissors > 0.001) {
    const tipsW = at(snipAt(id, t), 0, 0.004, -0.01), dip = 0.012 * E.snip;
    const raise = 0.06 * (1 - k1(f, [[514, 0], [521, 1]]));
    const P = W(at(tipsW, 0, 0.15 + raise - dip, 0));
    const up = arm3(J, shR, [P[0] - 0.015 * UE, P[1] + PALM_C * 0.9, P[2] - 0.03 * UE], [-1, 0.7, -0.6], hp("grip", -1, false), { ha: 0.25 }, ED_L);
    aR = mixUp(J, shR, restR, up, E.scissors, 0.03);
    const q = palmOf(aR), T = J.pr(W(at(tipsW, 0, raise - dip * 0, 0)));
    const ln = Math.hypot(T[0] - q[0], T[1] - q[1]), len = Math.max(0.12 * UE, Math.min(0.17 * UE, ln));
    const dir: P2 = ln > 1 ? [(T[0] - q[0]) / ln, (T[1] - q[1]) / ln] : [0, 1];
    scis = { pivot: q, tips: [q[0] + dir[0] * len, q[1] + dir[1] * len], open: f < 523 ? 1 : cl01((f - 525) / 6), k: Math.min(1, E.scissors * 1.6) };
  }
  // THE TAPE (552-586): his LEFT glove draws the clear roll across the closing joint (back edge -> front edge), his RIGHT glove holds the strip
  const joint = jointAt(id, t);
  if (E.tape > 0.001) {
    const pr = k1(f, [[560, 0], [580, 1]]);
    // (QA A2) the strip's joint is out of his short reach: the roll glove draws across the glass just in front of him (chest height,
    // below his chin, never across his face)
    const Ft = inFront(shL, 1), P = W([Ft[0] - 0.05 - 0.04 * pr, Ft[1] + 0.03, Ft[2] - 0.02 + 0.05 * pr]);
    const hold = armOnto(J, shL, [P[0], P[1]], P[2], [0, -PALM_C], 1.15, hp("grip", 1, false), [1, 0.35, -0.35], {}, ED_L);
    aL = mixUp(J, shL, restL, hold, E.tape, 0.03);
    if (E.scissors < 0.001) aR = mixUp(J, shR, restR, onGlass(shR, -1, at(stripFrameAt(id, t, DARK_IDX[DARK_IDX.length - 1] - 2), 0, 0, -0.02)), E.tape, 0.03);
    // the LAID tape: a FLAT clear piece lying ON the strip (back edge -> under the roll), never a ribbon up to his hand
    const z1 = -0.085 + 0.17 * Math.max(0.04, pr), qd = (dx: number, z: number) => J.pr(W(at(joint, dx, 0.004, z)));
    tape = { roll: palmOf(aL), from: qd(0, -0.085), quad: [qd(-0.04, -0.085), qd(0.04, -0.085), qd(0.04, z1), qd(-0.04, z1)], k: Math.min(1, E.tape * 1.5) };
  }
  // THE PAT (581-598): a flat right glove pats the taped joint (up-down twice)
  if (E.pat > 0.001) {
    const bounce = f > 583 && f < 595 ? Math.abs(Math.sin(((f - 583) / 6) * Math.PI)) : 0;
    aR = mixUp(J, shR, aR, onGlass(shR, -1, joint, 0.05 * bounce, true), E.pat, 0.04);
  }
  // ---- the face ----
  let lk: P2 = E.look > 0.2 ? [0.05, -0.85 * E.look] : [0.1, 0.55];
  let m: CMouth = "smile", brow = 0, lidR = 0.08, lidL = 0.08, shift = 0, tilt = 0.004 * br;
  const hdy = 0.003 * br - 0.012 * E.look;
  if (E.scissors > 0.3 || E.tape > 0.3) { m = "tight"; lk = [0.05, 0.75]; lidR = lidL = 0.25; }
  if (E.sly > 0.01) { lk = [0.25, 0]; lidR = lidL = 0.08 + 0.35 * E.sly; if (E.sly > 0.4) m = "smile"; shift = 0.15 * E.sly; tilt += 0.08 * E.sly; brow = 6 * E.sly; }
  if (E.proud > 0.01 && E.wink < 0.01 && f >= 586) { m = "grin"; lk = [0, -0.1]; }
  if (E.wink > 0.001) { lk = [0, 0]; lidL = Math.max(lidL, E.wink); m = "grin"; tilt += 0.07 * E.wink; shift = 0.1 * E.wink; brow = -4 * E.wink; }
  if (f >= 407 && f < 418) { lk = [0, -0.9]; m = "o"; }
  // the desk's far edge on his card (units): his body is clipped above it
  const edge = J.pr(W([EDIT[0] + DESK_C[0], DESK_Y, EDIT[2] + DESK_C[2] - DESK_D / 2]));
  const s: EdS = { pelvis, lean, shrug, aR: safeT(aR, -1), aL: safeT(aL, 1), hdy, tilt, shift, eyes: { R: { lid: lidR, look: lk }, L: { lid: lidL, look: lk } }, m, brow, clipY: edge[1], scis, tape };
  return { s, J, K };
};

// ---------------- the editor's drawing ----------------
const cardiganFront = (p: Pen) => {
  p.poly([[-0.3 * TORSO_RX, -TORSO_RY * 1.05], [0.3 * TORSO_RX, -TORSO_RY * 1.05], [0.12 * TORSO_RX, 1.2 * TORSO_RY], [-0.12 * TORSO_RX, 1.2 * TORSO_RY]], BL_PAL.shirt, 3.2);
  for (let i = 0; i < 4; i++) p.ell(-0.2 * TORSO_RX, (-0.35 + i * 0.32) * TORSO_RY, 0.055 * TORSO_RX, 0.055 * TORSO_RX, "#8a5a2a", 2.2);
  for (let i = -8; i <= 8; i++) p.stroke([[i * 0.13 * TORSO_RX, -1.1 * TORSO_RY], [i * 0.13 * TORSO_RX + 2, 1.2 * TORSO_RY]], 1.4, rgba(BL_PAL.cardiganDk, 0.25));
};
const visor = (p: Pen, a: number) => {
  const band = [...thru([-1.0 * a, -0.42 * a], [0, -0.6 * a], [1.0 * a, -0.42 * a], 12), ...thru([0.98 * a, -0.28 * a], [0, -0.45 * a], [-0.98 * a, -0.28 * a], 12)];
  p.poly(band, mul(BL_PAL.visor, [0.75, 0.8, 0.75]), 4);
  const brim: P2[] = [...thru([-0.92 * a, -0.42 * a], [0, -0.62 * a], [0.92 * a, -0.42 * a], 12), ...thru([1.12 * a, -0.62 * a], [0, -0.92 * a], [-1.12 * a, -0.62 * a], 12)];
  p.poly(brim, rgba(BL_PAL.visor, 0.9), 4.4);
  p.stroke(thru([-0.8 * a, -0.7 * a], [0, -0.85 * a], [0.8 * a, -0.7 * a], 10), 3, rgba(WHITE, 0.45));
};
/** THE SAFETY SCISSORS: two round PINK finger loops in the glove, a short pivot, two short ROUNDED grey blades down to the tips */
const drawScissors = (p: Pen, S: Scis) => {
  const d: P2 = [S.tips[0] - S.pivot[0], S.tips[1] - S.pivot[1]], L = Math.hypot(d[0], d[1]) || 1, an = Math.atan2(d[1], d[0]) - Math.PI / 2;
  local(p, S.pivot[0], S.pivot[1], an, () => {
    const op = 0.3 * S.open, piv = L * 0.4, bl = L - piv;
    for (const sd of [-1, 1]) { p.ell(sd * 0.04 * UE, 0.01 * UE, 0.042 * UE, 0.036 * UE, BL_PAL.scissors, 4.4); p.ell(sd * 0.04 * UE, 0.01 * UE, 0.02 * UE, 0.016 * UE, "#fff4f8", 2.6); }
    p.poly([[-0.02 * UE, 0.03 * UE], [0.02 * UE, 0.03 * UE], [0.012 * UE, piv], [-0.012 * UE, piv]], BL_PAL.scissors, 3.6);
    for (const sd of [-1, 1]) local(p, 0, piv, sd * op, () => {
      p.poly([[-0.016 * UE, 0], [0.016 * UE, 0], [0.015 * UE, bl * 0.75], [0.006 * UE, bl], [-0.006 * UE, bl], [-0.015 * UE, bl * 0.75]], BL_PAL.scissorsBlade, 3.6);
    });
    p.ell(0, piv, 0.014 * UE, 0.014 * UE, "#8a90a0", 2.6);
  }, S.k);
};
const drawEditor = (p: Pen, s: EdS) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, s.lean), L = ED_LOOK, g = p.g;
  // THE BODY + HEAD, clipped above the desk's far edge (the desk hides the rest)
  g.save(); g.beginPath(); g.rect(-3000, -3000, 7000, s.clipY + 3000); g.clip();
  local(p, B.neck[0], B.neck[1], s.lean, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), mul(ED_SKIN, [0.95, 0.88, 0.88]), 4.5));
  g.save(); g.translate(0, -s.shrug * 0.03 * UM);
  drawTop(p, B.torso, s.lean, L, LT, { w: 1.08, seed: 52, rib: false, neck: false, extra: cardiganFront });
  g.restore();
  const hc = edHead(s);
  local(p, hc[0], hc[1], s.tilt, () => {
    const a = HEAD_A, sx = s.shift * a * 0.45;
    for (const sd of [-1, 1]) p.ell(sd * 0.86 * a, -0.18 * a, 0.2 * a, 0.22 * a, BL_PAL.moustache, 4);   // the grey side tufts
    headShape(p, a, ED_SKIN, LT, 71, true);
    const es = (0.78 * a) / B_A;
    for (const sd of [-1, 1] as (-1 | 1)[]) local(p, sx + sd * 0.37 * a, -0.05 * a, 0, () => cuteEye(p, 0, 0, { ...(sd < 0 ? s.eyes.R : s.eyes.L), sd, skin: ED_SKIN }), es);
    roundGlasses(p, a, sx, 0.37 * a);
    for (const sd of [-1, 1]) p.stroke(thru([sx + sd * 0.2 * a, -0.36 * a + s.brow], [sx + sd * 0.37 * a, -0.43 * a + s.brow * 0.8], [sx + sd * 0.54 * a, -0.37 * a + s.brow * 0.6], 6), 0.07 * a, BL_PAL.moustache);
    p.ell(sx, 0.2 * a, 0.15 * a, 0.12 * a, mul(ED_SKIN, [0.95, 0.8, 0.76]), 3.6);   // the nose
    crewMouth(p, s.m, sx + 0.02 * a, 0.58 * a, a / 50, 1);
    const mo: P2[] = [...thru([sx - 0.42 * a, 0.44 * a], [sx - 0.22 * a, 0.26 * a], [sx, 0.33 * a], 8), ...thru([sx, 0.33 * a], [sx + 0.22 * a, 0.26 * a], [sx + 0.42 * a, 0.44 * a], 8).slice(1), ...thru([sx + 0.42 * a, 0.44 * a], [sx, 0.49 * a], [sx - 0.42 * a, 0.44 * a], 10).slice(1)];
    p.poly(mo, BL_PAL.moustache, 4);
    for (const sd of [-1, 1]) p.stroke(thru([sx + sd * 0.08 * a, 0.35 * a], [sx + sd * 0.2 * a, 0.38 * a], [sx + sd * 0.32 * a, 0.43 * a], 5), 2, rgba("#8a8a98", 0.7));
    visor(p, a);
  });
  g.restore();
  // THE ARMS (sleeves forward over the glass) + THE PROPS + THE GLOVES
  sleeveArm(p, s.aR, L, "arm", LT); sleeveArm(p, s.aL, L, "arm", LT);
  if (s.tape && s.tape.k > 0.01) {
    const T = s.tape, Q = T.quad;
    p.poly(Q, rgba(BL_PAL.tape, 0.6 * T.k), 3);
    p.stroke([mixP(Q[0], Q[3], 0.15), mixP(Q[1], Q[2], 0.15)], 3, rgba(WHITE, 0.7 * T.k));
    local(p, T.roll[0], T.roll[1] - 0.03 * UE, 0, () => { p.ell(0, 0, 0.05 * UE, 0.045 * UE, rgba(BL_PAL.tapeRoll, 0.95), 4); p.ell(0, 0, 0.026 * UE, 0.023 * UE, "#c8b89a", 3); p.ell(-0.018 * UE, -0.022 * UE, 0.016 * UE, 0.006 * UE, rgba(WHITE, 0.9), 0); }, T.k);
  }
  if (s.scis && s.scis.k > 0.01) drawScissors(p, s.scis);
  sleeveArm(p, s.aR, L, "hand", LT); sleeveArm(p, s.aL, L, "hand", LT);
  p.ol = olS;
};
const edPts = (s: EdS): P2[] => {
  const hc = edHead(s), r = HEAD_A, pts: P2[] = [[hc[0] - 1.4 * r, hc[1] - 1.3 * r], [hc[0] + 1.4 * r, hc[1] + r], ...armPts([s.aR, s.aL])];
  if (s.scis) pts.push([s.scis.pivot[0] - 0.1 * UE, s.scis.pivot[1] - 0.1 * UE], [s.scis.tips[0] + 0.1 * UE, s.scis.tips[1] + 0.05 * UE]);
  if (s.tape) pts.push([s.tape.from[0] - 0.06 * UE, s.tape.from[1] - 0.06 * UE], [s.tape.roll[0] + 0.08 * UE, s.tape.roll[1] + 0.08 * UE], [s.tape.roll[0] - 0.08 * UE, s.tape.roll[1] - 0.12 * UE], ...s.tape.quad);
  return pts;
};

// ======================================================================================================================
// THE REFLECTION (on the cinema screen, inside the oval mirror)
// ======================================================================================================================
export const REFL_K = 1.7, REFL_DY = -0.04;
type RefS = { h: NbHeadS; tilt: number; eyes: Eye2; cheek: number; sweat: number; alpha: number };
const reflHeadW = (): V3 => at(EDIT, REFL_HEAD[0], REFL_HEAD[1] + REFL_DY, REFL_HEAD[2]);
const reflCard = (): Card => { const H = reflHeadW(); return { O: [H[0], H[1] - HEAD_Y_M * REFL_K, H[2]], S: BEAN_SC * REFL_K, yaw: 0, roll: 0 }; };
const reflPlan = (id: number, t: number): RefS => {
  const f = t * FPS, Sc = screenAt(id, t), M = memeAt(id, t);
  const h = headDefaultsNB(LT, Math.floor(f / 2) % 2);
  const tr = M.tremble, c = M.contest, q = M.squint;
  h.brow = [-6 - 22 * c + 3 * tr * c + 4 * q, -8 - 4 * c + 3 * tr * c + 2 * q]; h.browAsym = 13 * q; h.blush = 0.3 + 0.25 * c;
  h.puff = 0.42 * c * (1 - q);
  h.mouth = "smile";
  if (c > 0.5) { h.mouth = "sealed"; h.mouthDx = -1.5 * tr; }
  else if (q > 0.5) { h.mouth = "pucker"; h.mouthDx = -16; }
  else if (c > 0.01 || q > 0.01) { h.mouth = c >= q ? "sealed" : "pucker"; h.mouthDx = c >= q ? 0 : -16; }
  const lidT = 0.07 + 0.05 * (0.5 + 0.5 * tr) * c;
  const eyes: Eye2 = { R: { lid: lidT * (1 - q), look: [0, 0], wide: 0.25 * c + 0.3 * q }, L: { lid: lidT + (0.46 - lidT) * q, bot: 0.5 * q, look: [-0.15 * q, 0], wide: 0.25 * c * (1 - q) } };
  return { h, tilt: 0.13 * M.tilt, eyes, cheek: q, sweat: M.sweat, alpha: Sc.mirror };
};
const REFL_TOP = (): NbHeadS["light"] => LT;
const drawRefl = (p: Pen, s: RefS) => {
  const g = p.g, olS = p.ol; p.ol = 5;
  const B = bodyPts(PELVIS0, 0), hc: P2 = [B.head[0], B.head[1]];
  const ou = UM / REFL_K, oc: P2 = [hc[0], hc[1] - (SCREEN_C[1] - (REFL_HEAD[1] + REFL_DY)) * ou], orx = MIRROR_RX * ou * 0.97, ory = MIRROR_RY * ou * 0.97;
  g.save(); g.globalAlpha *= cl01(s.alpha);
  g.beginPath(); g.ellipse(oc[0], oc[1], orx, ory, 0, 0, Math.PI * 2); g.clip();
  // the striped shoulders
  local(p, B.neck[0], B.neck[1], 0, () => p.poly(rrect(-0.055 * UM, -0.05 * UM, 0.055 * UM, 0.06 * UM, 12), SKIN_B, 4.5));
  drawTop(p, B.torso, 0, { skin: SKIN_B, cloth: BL_PAL.top, clothDk: BL_PAL.topDk, cuff: BL_PAL.topDk, pants: BL_PAL.chinos, pantsDk: BL_PAL.chinosDk, shoe: BL_PAL.sneaker, shoeDk: "#a82a2a", sole: "#ffffff" }, REFL_TOP(),
    { w: 1.06, seed: 31, rib: false, neck: false, extra: (q) => { for (let i = 0; i < 9; i++) { const y = (-0.78 + i * 0.22) * TORSO_RY; q.stroke([[-1.3 * TORSO_RX, y], [1.3 * TORSO_RX, y]], 0.03 * UM, rgba(BL_PAL.topStripe, 0.95)); } } });
  // the head (mirrored: the hair parting flips) + the cute eyes + the one puffed cheek + the sweat bead
  local(p, hc[0], hc[1], s.tilt, () => {
    local(p, 0, 0, 0, () => nbHead(p, s.h, [0, 0]), -HEAD_K, HEAD_K);
    local(p, 0, 0, 0, () => {
      if (s.cheek > 0.01) { const r = 0.24 * B_A * s.cheek; p.ell(-0.66 * B_A, 0.46 * B_A, r, r * 0.9, SKIN_B, 4.5); p.ell(-0.7 * B_A, 0.4 * B_A, r * 0.35, r * 0.18, rgba(WHITE, 0.5), 0); }
      cuteEye(p, -EYE_X, EYE_Y, { ...s.eyes.R, sd: -1, skin: SKIN_B });
      cuteEye(p, EYE_X, EYE_Y, { ...s.eyes.L, sd: 1, skin: SKIN_B });
      if (s.sweat > 0.02) local(p, -0.84 * B_A + 0.06 * B_A * s.sweat, -0.5 * B_A + 0.62 * B_A * s.sweat, -0.2, () => { p.poly([[0, -16], [9, 3], [7, 9], [0, 12], [-7, 9], [-9, 3]], BL_PAL.sweat, 3.4); p.ell(-2.5, 2, 2.4, 3.6, rgba(WHITE, 0.95), 0); }, 0.9 * Math.min(1, s.sweat * 4));
    }, HEAD_K);
  });
  // the projected-image softness: a faint warm screen glaze over the figure only
  g.globalCompositeOperation = "source-atop"; g.fillStyle = "rgba(255,226,180,0.12)"; g.fillRect(oc[0] - orx, oc[1] - ory, 2 * orx, 2 * ory);
  g.restore();
  p.ol = olS;
};

// ======================================================================================================================
// THE CONTRACT HELPERS + blChars
// ======================================================================================================================
const CACHE = new Map<string, unknown>();
const planOf = <T,>(key: string, mk: () => T): T => { let P = CACHE.get(key) as T | undefined; if (!P) { P = mk(); if (CACHE.size > 96) CACHE.clear(); CACHE.set(key, P); } return P; };
const ck = (C: V3) => C.map((v) => v.toFixed(4)).join(",");
const edP = (t: number, C?: V3) => { const Cc = C ?? camOf(3, F(t)).C; return planOf(`e|${t.toFixed(4)}|${ck(Cc)}`, () => editorPlan(3, t, Cc)); };

/** the head centre (world) of a supporting character: "editor" (his drawn head) or "refl" (the reflection's drawn head on the screen) */
export const blCharHead = (id: number, t: number, who: string): V3 => {
  void id;
  if (who === "editor") { const P = edP(t), hc = edHead(P.s); return P.J.world([hc[0], hc[1], 0]); }
  return reflHeadW();
};
/** (fx / body) the editor's glove (world, the palm centre): R = his RIGHT (the scissors, the pat), L = his LEFT (the tape roll) */
export const editorHandAt = (id: number, t: number, side: "R" | "L" = "R"): V3 => {
  void id;
  const P = edP(t), A = side === "R" ? P.s.aR : P.s.aL, q = palmOf(A);
  return P.J.world(P.J.un(q, A.W[2]));
};
/** (fx) the safety scissors' blade tips (world; shot 3 while editorAt.scissors): the snip ticks ON 523 = snipAt */
export const scissorsAt = (id: number, t: number): V3 => at(snipAt(id, t), 0, 0.01, 0);
/** (fx) the tape's joint on the strip (world; shot 3): the tape shine */
export const tapeJointAt = (id: number, t: number): V3 => at(jointAt(id, t), 0, 0.006, 0);

export const blChars = (out: Stage, B: CamB, id: number, t: number, C: V3) => {
  if (id !== 3) return;
  const P = edP(t, C), s = P.s;
  windowed(out.places, B, `blEd|${fkey({ ...s, aR: armKey(s.aR), aL: armKey(s.aL) })}`, P.K, bbOf(edPts(s), 0.06 * UM), (p) => drawEditor(p, s), { shadow: false, cap: 1024 });
  const Sc = screenAt(id, t);
  if (Sc.mirror > 0.005) {
    const R = reflPlan(id, t), hc = bodyPts(PELVIS0, 0).head, ou = UM / REFL_K;
    const bb = bbOf([[hc[0] - MIRROR_RX * ou, hc[1] - 0.66 * ou], [hc[0] + MIRROR_RX * ou, hc[1] + 0.56 * ou]], 4);
    windowed(out.places, B, `blRefl|${fkey(R)}`, reflCard(), bb, (p) => drawRefl(p, R), { shadow: false, cap: 1536 });
  }
};
void FPS;
