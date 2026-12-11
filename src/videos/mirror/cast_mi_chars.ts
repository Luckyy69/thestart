// OWNER: agent c (cast). The supporting characters of "Mirror Eyes" (window cards), built on BEAN's skeleton (BEAN units, the SAME
// 3D-solved limbs: cast_tn_kit arm3 / armOnto) with THE SAME finger-level hand (cast_rl_limb rlArm -> cast_tn_hand) in their own skins +
// sleeves (the float FINAL crew recipe, cast_fa_chars). Every hand sits ON its contact point; open hands or grips only, never a single finger;
// no arm ever crosses the chest.
//   THE FRIEND (2): a generic bean: curly GINGER hair, round glasses, freckles, a green hoodie (hood, drawstrings, pouch pocket), jeans. He
//     slides out from behind the near doorway jamb + leans in round it (peek 356-372: friendFigAt = his soles, they travel with the peek),
//     his RIGHT hand (screen-left) ON the jamb edge; curious; his pupils track BEAN's zips like a tennis match (follow); 412 THE SNORT: his
//     LEFT open hand (screen-right, back to the lens, fingers together) clamps over his mouth, cheeks puffed, eyes squeezed; 428+ he cracks
//     up: doubled over (crouched, head down, bouncing on frame pairs), the left hand flat on his own belly, the right still ON the jamb.
//   THE OPERATOR (3): a tiny bean (OP_SC) in a cream lab coat + a little headset (no letters). From 472 BOTH fists ON the switch grip
//     (body switchAt.grip: the right fist on its left side, the left fist on its right side) and his whole body LEANS after the grip (the
//     lever drags him: a lunge to OFF, back on ON), so the hands meet in front of his chest and the arms never cross. Wind-up = a lean back;
//     the FRENZY = sweat + the headset askew; THE PAUSE: he flops over toward the console, x-eyes, panting; stunned by the projector (648+);
//     then he watches the editor, looks UP at the clock (806-816) + squints "huh?" (840-870).
//   THE EDITOR (3): a bean in a green eyeshade visor, white shirt with ROLLED sleeves, a purple vest, a pencil behind his ear. Hands on hips
//     by the projector (smug); THE PAUSE: flexes his splayed open hands; reaches up + YANKS the projector's ON lever with his RIGHT fist
//     (body projectorAt.lever: the fist follows it down), the left hand on his hip; walks to the lightbox; taps the black frame with a flat
//     OPEN hand (700); big steel scissors (red handles) in his LEFT fist, the blades AT the black frame, SNIP (736-742); lifts the cut frame
//     (it follows body filmAt.gapPos) + lets it drop into the bin; guides the copy in with a flat palm (slide); presses the tape with BOTH
//     flat hands (764-774); dusts his hands + hands on hips, proud.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place } from "../bridge/cast";
import {
  V3, MI_PAL, OP_SC, ED_SC, BOOTH, SWITCH_L, SWITCH_PIVOT_Y, SWITCH_FACE, BATH, BATH_X0, DOOR_Z, DOOR_HW, FRIEND_L, EYE_L, CLOCK_L, gazeAt, friendAt, boothAt, projAt, spliceAt, clockAt,
  operatorSoles, editorSoles, editorEnter, ED_ENTER0, FILM_FW, FILM_FH, LIGHTBOX_TILT, pair, FPS,
} from "./story";
import { switchAt, projectorAt, filmAt } from "./body";
import { CamB, cardOf, unitW } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, lerp, cl01, face, Expr, mixP } from "./cast_kit";
import { UM, mU, LegS, handP, mixHand, solveLeg, rlArm, rlLeg, BEAN_SC, SHOE_DY, PALM_C, L_UP, L_FORE, HandP } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY } from "./cast_rl_bean";
import { fkey, at, sm, arm3, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, BB, bbOf } from "./cast_tn_kit";

const F = (t: number) => Math.round(t * FPS);
const rotAbout = (q: P2, c: P2, a: number): P2 => { const x = q[0] - c[0], y = q[1] - c[1]; return [c[0] + x * Math.cos(a) - y * Math.sin(a), c[1] + x * Math.sin(a) + y * Math.cos(a)]; };
/** legs from the pelvis to PLANTED feet (ankle x offsets in bean metres from the card centre), knees out a touch */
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
const HEAD_A = 0.235 * UM;
/** a generic bean head (centre 0,0; radius a): ears, the skin blob, the expression; the hair is the caller's (drawn after) */
const crewHead = (p: Pen, a: number, skin: string, e: Expr, look: P2, lt: number, seed: number, shake = 0) => {
  for (const sd of [-1, 1]) { p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, skin, 4.5); p.ell(sd * 0.97 * a, 0.08 * a, 0.07 * a, 0.12 * a, rgba("#b86a4a", 0.45), 0); }
  const hp = blobPts(0, 0, headBlob(seed, a, 0));
  p.shadedFill(hp, skin, mul(skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
  p.inkRing(hp, 5.4, 7, 0.4);
  face(p, { e, look, k: 1, shake }, a, skin, 0, { nose: mul(skin, [1.0, 0.78, 0.74]), browW: 1.2 });
};
const capHair = (p: Pen, a: number, hair: string) => {
  const cap: P2[] = [...thru([-0.98 * a, -0.18 * a], [-0.78 * a, -1.0 * a], [0.05 * a, -1.06 * a], 12), ...thru([0.05 * a, -1.06 * a], [0.84 * a, -0.92 * a], [0.98 * a, -0.2 * a], 12).slice(1),
    [0.8 * a, -0.5 * a], [0.45 * a, -0.62 * a], [0.12 * a, -0.5 * a], [-0.2 * a, -0.64 * a], [-0.55 * a, -0.55 * a], [-0.82 * a, -0.48 * a]];
  p.poly(cap, hair, 4.5);
  p.stroke(thru([-0.5 * a, -0.8 * a], [-0.2 * a, -0.95 * a], [0.2 * a, -0.92 * a], 8), 0.06 * a, rgba(WHITE, 0.25));
};
const sweatDrops = (p: Pen, a: number, k: number, ph: number) => {
  if (k < 0.05) return;
  for (const [x, yy, r] of [[-1.15, -0.2, -0.6], [1.12, -0.1, 0.6]] as [number, number, number][])
    local(p, x * a, yy * a + (ph ? 2 : 0), r, () => { p.poly([[0, -0.2 * a], [0.1 * a, 0.03 * a], [0, 0.13 * a], [-0.1 * a, 0.03 * a]], "#bfe8ff", 3.4); p.ell(-0.03 * a, 0, 0.025 * a, 0.04 * a, rgba(WHITE, 0.85), 0); }, 0.8 * k);
};
/** a torso blob (the body colour) clipped details by the caller */
const torsoBlob = (p: Pen, tc: P2, col: string, dk: string, lt: number, seed: number, detail?: (top: number) => void) => {
  const tp = blobPts(tc[0], tc[1], { a: TORSO_RX * 1.04, b: TORSO_RY, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed }, 60);
  p.shadedFill(tp, col, dk, lt, TORSO_RX, 0.4);
  if (detail) p.clip(tp, () => detail(tc[1] - TORSO_RY));
  p.poly(tp, null, 5);
};
type Look = { skin: string; pants: string; pantsDk: string; shoe: string; shoeDk: string; cloth: string; clothDk: string; cuff: string; sleeveK: number };
type CrewS = {
  pelvis: P2; lean: number; ax: [number, number]; bend: number; lift?: [number, number];
  armR: ArmX; armL: ArmX; overR?: boolean; overL?: boolean;
  e: Expr; look: P2; headTilt: number; headDy: number; shake?: number; ph: number;
};
/** draw a crew figure: legs, torso (lean about the pelvis), arms (behind / over the head), the head + its dressing */
const drawCrew = (p: Pen, s: CrewS, L: Look, lt: number, seed: number, torsoDetail: (top: number, tc: P2) => void, headDress: (a: number) => void, front?: (p: Pen) => void) => {
  const olS = p.ol; p.ol = 5;
  const legs = legsTo(s.pelvis, s.ax, s.bend, s.lift);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, L.pants, L.pantsDk); shoe(p, Lg.A, sd, L.shoe, L.shoeDk); }
  const dress = (A: ArmX): ArmX => ({ ...A, skin: L.skin, cloth: L.cloth, stripe: L.cuff, sleeveK: L.sleeveK });
  if (!s.overR) rlArm(p, dress(s.armR));
  if (!s.overL) rlArm(p, dress(s.armL));
  p.g.save(); p.g.translate(s.pelvis[0], s.pelvis[1]); p.g.rotate(s.lean); p.g.translate(-s.pelvis[0], -s.pelvis[1]);
  const Bq = bodyPts(s.pelvis, 0), tc = Bq.torso;
  p.poly(rrect(Bq.neck[0] - 0.05 * UM, Bq.neck[1] - 0.08 * UM, Bq.neck[0] + 0.05 * UM, Bq.neck[1] + 0.05 * UM, 10), mul(L.skin, [0.92, 0.82, 0.84]), 4.5);
  torsoBlob(p, tc, L.cloth, L.clothDk, lt, seed, (top) => torsoDetail(top, tc));
  p.g.restore();
  if (front) front(p);
  const hc = crewHc(s);
  local(p, hc[0], hc[1], s.lean * 0.6 + s.headTilt, () => {
    crewHead(p, HEAD_A, L.skin, s.e, s.look, lt, seed, s.shake ?? 0);
    headDress(HEAD_A);
  });
  if (s.overR) rlArm(p, dress(s.armR));
  if (s.overL) rlArm(p, dress(s.armL));
  p.ol = olS;
};
/** the head centre (card units) of a CrewS (= drawCrew's) */
const headC = (pelvis: P2, lean: number): P2 => { const q = mU(0, 1.32); return rotAbout([q[0] + pelvis[0] - PELVIS0[0], q[1] + pelvis[1] - PELVIS0[1]], pelvis, lean); };
const crewHc = (s: CrewS): P2 => { const h = headC(s.pelvis, s.lean); return [h[0], h[1] + s.headDy]; };
/** the shoulders of a CrewS (card units) */
const crewSh = (s: { pelvis: P2; lean: number }) => {
  const B = bodyPts(PELVIS0, 0), d: P2 = [s.pelvis[0] - PELVIS0[0], s.pelvis[1] - PELVIS0[1]];
  const mv = (q: P2) => rotAbout([q[0] + d[0], q[1] + d[1]], s.pelvis, s.lean);
  return { R: mv(B.shR), L: mv(B.shL) };
};
const crewBB = (s: CrewS, extra: P2[] = []): BB => {
  const hc = crewHc(s), pts: P2[] = [[hc[0], hc[1] - 1.5 * HEAD_A], [hc[0] - 1.35 * HEAD_A, hc[1]], [hc[0] + 1.35 * HEAD_A, hc[1]], [300 - 0.3 * UM, 990], [300 + 0.3 * UM, 990], ...extra];
  for (const A of [s.armR, s.armL]) pts.push([A.E[0], A.E[1]], [A.W[0] - 0.16 * UM, A.W[1] - 0.18 * UM], [A.W[0] + 0.16 * UM, A.W[1] + 0.1 * UM]);
  return bbOf(pts, 0.08 * UM);
};
const restArm = (J: Proj, S: P2, sd: -1 | 1, Lr: [number, number], out = 0): ArmX =>
  arm3(J, S, [S[0] + sd * (0.06 + out) * UM, S[1] + 0.47 * UM, 0.03 * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 }, Lr);
/** (QA2 A4) the editor's HANDS ON HIPS: FISTS on his WAIST sides (outside the torso, well above the hip joints), knuckles in, elbows out */
const edHip = (J: Proj, S: P2, sd: -1 | 1, pelvis: P2): ArmX =>
  armOnto(J, S, [pelvis[0] + sd * 0.25 * UM, pelvis[1] - 0.2 * UM], 0.03 * UM, [0, -PALM_C], -sd * Math.PI * 0.5, handP("grip", sd, false), [sd, 0.05, -0.3], {}, EDL);
/** a world point -> card units + depth for card J */
const onCard = (J: Proj, X: V3) => J.w3(X);

// ======================================================================================================================
// THE FRIEND (2)
// ======================================================================================================================
const FR: Look = { skin: "#ffd9bc", pants: "#4a6ab0", pantsDk: "#2e4680", shoe: "#f4f4f4", shoeDk: "#c8c8d0", cloth: MI_PAL.hoodie, clothDk: MI_PAL.hoodieDk, cuff: MI_PAL.hoodieDk, sleeveK: 0.97 };
/** (QA B6) the FAR doorway jamb edge he holds (world): the room-side corner of the jamb on his screen-right in C2friend */
const JAMB: V3 = at(BATH, BATH_X0, 1.02, DOOR_Z - DOOR_HW);
/** THE FRIEND's soles (world, 2): hidden behind the far jamb (the wall hides him from C2friend), then (peek) he slides out round it into
 *  the doorway = FRIEND_L (a step inside the room: clear of both jambs, nearer the camera) */
export const friendSolesAt = (id: number, t: number): V3 => {
  const pk = sm(friendAt(id, t).peek);
  return at(BATH, FRIEND_L[0] - 0.36 * (1 - pk), FRIEND_L[1], FRIEND_L[2] - 0.56 * (1 - pk));
};
const frArmsL: [number, number] = [L_UP, L_FORE];
const friendState = (id: number, t: number, J: Proj) => {
  const f = F(t), Fr = friendAt(id, t), pk = sm(Fr.peek), G = gazeAt(2, t);
  const snort = f >= 410 ? sm((f - 410) / 3) * (1 - sm((f - 426) / 5)) : 0, laugh = sm(Fr.laugh);
  const bob = laugh > 0.05 ? (pair(f) > 0 ? 1 : 0) * 0.012 * laugh : 0;
  const pelvis: P2 = [PELVIS0[0] - 0.03 * UM * pk, PELVIS0[1] + (0.07 * laugh + 0.04 * snort + bob) * UM];
  // (the near jamb is on his screen-RIGHT in C2friend) he leans OUT from behind it toward screen-left, his LEFT hand ON its edge
  const lean = -0.12 * pk - 0.05 * laugh;
  const sh = crewSh({ pelvis, lean });
  const jc = onCard(J, JAMB), jamb = armOnto(J, sh.L, [jc[0] - 0.02 * UM, jc[1]], jc[2], [0, -PALM_C], 0.2, handP("grip", 1, false), [1, 0.6, -0.3], {}, frArmsL);
  const armL = mixArmS(restArm(J, sh.L, 1, frArmsL), jamb, pk);
  // his RIGHT hand: rest -> (412) clamped over his mouth (fingers together, back to the lens) -> (428) flat on his own belly
  let armR = restArm(J, sh.R, -1, frArmsL);
  const hc = headC(pelvis, lean);
  const mouthP: P2 = rotAbout([hc[0], hc[1] + 0.45 * HEAD_A], hc, lean * 0.6);
  if (snort > 0.001) armR = mixArmS(armR, armOnto(J, sh.R, [mouthP[0] - 0.02 * UM, mouthP[1]], 0.12 * UM, [0, -PALM_C], Math.PI * 0.5 - 0.15, handP("flat", -1, false), [-1, 0.7, -0.2], {}, frArmsL), snort);
  if (laugh > 0.001) armR = mixArmS(armR, armOnto(J, sh.R, [pelvis[0] - 0.07 * UM, pelvis[1] - 0.2 * UM], 0.1 * UM, [0, -PALM_C], Math.PI * 0.55, handP("flat", -1, false), [-1, 0.2, -0.4], {}, frArmsL), laugh * (1 - snort));
  // the face: curious -> tennis-match tracking (his pupils follow BEAN's eyes: BEAN is screen-right of him) -> snort -> laugh
  // (QA B6) the TENNIS MATCH: his pupils follow BEAN's zipping eyes with a 2-frame lag, wide (BEAN is screen-left of him)
  const G2 = gazeAt(2, t - 2 / FPS);
  let e: Expr = pk < 0.5 ? "cautious" : "curious", look: P2 = [-0.5 + 0.42 * G2.x * cl01(Fr.follow + 0.6 * pk), 0.08];
  if (f >= 404) e = "eureka";
  if (snort > 0.4) { e = "puff"; look = [0.3, 0]; }
  if (laugh > 0.4) { e = "laugh"; look = [0, 0]; }
  const s: CrewS = {
    pelvis, lean, ax: [-0.1, 0.1], bend: 0.15 * laugh, armR, armL, overR: snort > 0.3, e, look,
    headTilt: (0.05 * G2.x * cl01(Fr.follow)) + (laugh > 0.05 ? -0.12 * laugh + 0.03 * pair(f) * laugh : 0), headDy: 0.06 * UM * laugh, ph: Math.floor(f / 2) % 2,
  };
  return s;
};
/** curly ginger hair + round glasses + freckles (head-local, radius a) */
const friendDress = (a: number) => (p: Pen) => {
  const hair = MI_PAL.friendHair, hairDk = mul(hair, [0.8, 0.72, 0.66]);
  // the curls: a crown of overlapping bobbles (dark ones behind, light ones in front)
  const C: [number, number, number][] = [[-0.85, -0.42, 0.26], [-0.72, -0.75, 0.28], [-0.42, -0.95, 0.3], [-0.05, -1.04, 0.31], [0.32, -0.98, 0.3], [0.65, -0.8, 0.28], [0.86, -0.48, 0.26], [-0.95, -0.12, 0.2], [0.96, -0.15, 0.2]];
  for (const [x, y, r] of C) p.ell(x * a, y * a, r * a, r * a * 0.92, hairDk, 4.2);
  for (const [x, y, r] of [[-0.55, -0.66, 0.24], [-0.2, -0.78, 0.25], [0.15, -0.8, 0.25], [0.5, -0.66, 0.23]] as [number, number, number][]) { p.ell(x * a, y * a, r * a, r * a * 0.9, hair, 4); p.arc(x * a - 0.05 * a, y * a - 0.04 * a, r * a * 0.55, r * a * 0.45, 200, 290, 3, rgba(WHITE, 0.35)); }
  // freckles
  for (const sd of [-1, 1]) for (const [x, y] of [[0.5, 0.22], [0.62, 0.3], [0.45, 0.34]]) p.dot(sd * x * a, y * a, 0.022 * a, rgba("#c8703a", 0.6));
};
const friendGlasses = (a: number) => (p: Pen) => {
  const ex = 0.37 * a, ey = -0.05 * a, r = 0.25 * a;
  for (const sd of [-1, 1]) { p.ell(sd * ex, ey, r, r * 0.95, null, 5.5); p.arc(sd * ex - 0.06 * a, ey - 0.06 * a, r * 0.7, r * 0.65, 205, 250, 3, rgba(WHITE, 0.7)); }
  p.stroke(thru([-ex + r, ey - 0.02 * a], [0, ey - 0.08 * a], [ex - r, ey - 0.02 * a], 6), 5);
  for (const sd of [-1, 1]) p.stroke([[sd * (ex + r), ey - 0.03 * a], [sd * 0.96 * a, ey - 0.06 * a]], 4.5);
};
const friendTorso = (p: Pen) => (top: number, tc: P2) => {
  // the hood bunched behind the neck, two drawstrings, the pouch pocket, a rib hem
  p.poly([...thru([tc[0] - 0.15 * UM, top + 4], [tc[0], top + 0.09 * UM], [tc[0] + 0.15 * UM, top + 4], 10)], null, 4);
  p.stroke(thru([tc[0] - 0.15 * UM, top + 4], [tc[0], top + 0.1 * UM], [tc[0] + 0.15 * UM, top + 4], 10), 0.035 * UM, MI_PAL.hoodieDk);
  for (const sd of [-1, 1]) { p.stroke([[tc[0] + sd * 0.04 * UM, top + 0.07 * UM], [tc[0] + sd * 0.045 * UM, top + 0.2 * UM]], 4, "#f4f4f4"); p.dot(tc[0] + sd * 0.045 * UM, top + 0.21 * UM, 5, "#e0e0e8"); }
  p.poly(rrect(tc[0] - 0.13 * UM, tc[1] + 0.05 * UM, tc[0] + 0.13 * UM, tc[1] + 0.17 * UM, 14), mul(MI_PAL.hoodie, [0.92, 0.92, 0.92]), 3.6);
  p.stroke([[tc[0] - 0.2 * UM, tc[1] + TORSO_RY - 0.03 * UM], [tc[0] + 0.2 * UM, tc[1] + TORSO_RY - 0.03 * UM]], 0.03 * UM, MI_PAL.hoodieDk);
};
const friendCards = (P: Place[], B: CamB, id: number, t: number, C: V3, lt: number) => {
  const O = friendSolesAt(id, t), K = cardOf(O, BEAN_SC, C), J = projector(K, C), s = friendState(id, t, J);
  const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL) });
  windowed(P, B, `friend|${key}|${Math.round(lt * 10)}`, K, crewBB(s), (p) => drawCrew(p, s, FR, lt, 71, friendTorso(p), (a) => { friendDress(a)(p); friendGlasses(a)(p); }), { shadow: true, cap: 1280 });
};

// ======================================================================================================================
// THE OPERATOR (3)
// ======================================================================================================================
const OP: Look = { skin: "#f2c29c", pants: "#8a6a48", pantsDk: "#5a4430", shoe: "#5a3a2a", shoeDk: "#2a1a12", cloth: MI_PAL.coat, clothDk: "#c8ccd8", cuff: "#c8ccd8", sleeveK: 0.85 };
/** his arms are a cartoon touch long (both fists reach the big grip) */
const OP_ARM = 1.15, OPL: [number, number] = [L_UP * OP_ARM, L_FORE * OP_ARM];
/** his card sits OP_DZ nearer the lens than his contract soles, so his fists draw IN FRONT of the 3D grip ball they wrap (QA A3: 0.07 was
 *  not enough: the ball, the shaft + the pivot boss drew over his fists + coat) */
const OP_DZ = 0.15, opCardO = (): V3 => at(operatorSoles(), 0, 0, OP_DZ);
/** world metres -> his card units */
const opU = UM / OP_SC;
const opState = (id: number, t: number, J: Proj) => {
  const f = F(t), Bo = boothAt(id, t), Pj = projAt(id, t), Ck = clockAt(id, t), Sw = switchAt(id, t), So = operatorSoles();
  // (QA2 A7) after THE COLLAPSE he never re-grips the lever (it stays at OFF by itself): rel 646-658 -> the left palm on the console top, the
  // right arm relaxed; no hand, arm or sleeve near the lever shaft through the clock stall
  const rel = f < 646 ? 0 : sm((f - 646) / 12);
  const grab = sm(Bo.grab) * (1 - rel), flop = sm(Bo.flop), fr = Bo.frenzy;
  // the lean after the grip: the shoulders' midpoint chases the grip (the lever DRAGS him), + the wind-up lean-back
  const d = (Sw.grip[0] - So[0]) * grab * (1 - flop);
  // (QA A3) a small lean only (it was up to 0.41 rad: his head went OVER the grip, the red ball at his chin); the hips carry the reach, the grip always
  // ~0.25 m right of his midline (at ON it went BEHIND his coat: the fists hidden, the arms tangled)
  const ps = Math.max(-0.02, Math.min(0.3, d - 0.25 * grab)), psP = 0.16 * grab * (1 - flop), lean0 = Math.asin(Math.max(-0.17, Math.min(0.17, (d - ps) / 0.33)));
  // (QA2 A3) THE COLLAPSE reads from 604: he SLUMPS over the console (knees buckled, torso folded toward it, head lolling), panting, until the
  // projector's burst jolts him up (646-654)
  const slump = f < 600 ? 0 : sm((f - 600) / 8) * (1 - sm((f - 646) / 7));
  const lean = lean0 - 0.22 * Bo.windup + 0.32 * flop + 0.26 * slump + (fr > 0.3 ? 0.03 * pair(f) * fr : 0);
  const pelvis: P2 = [PELVIS0[0] + ps * opU + (0.03 * flop + 0.03 * slump) * opU, PELVIS0[1] + (0.06 * flop + 0.07 * slump + 0.03 * Bo.windup) * UM + (Bo.pant > 0.2 ? (Math.floor(f / 7) % 2) * 0.008 * UM : 0)];
  const sh = crewSh({ pelvis, lean });
  const gc = onCard(J, Sw.grip), r = 0.038 * opU;
  const onG = (sd: -1 | 1, S: P2) => armOnto(J, S, [gc[0] + sd * r, gc[1] + 0.1 * r], gc[2] + 2, [0, -PALM_C], -sd * Math.PI * 0.5, handP("grip", sd, false), [sd, 0.7, -0.3], {}, OPL);
  const free = (sd: -1 | 1, S: P2) => restArm(J, S, sd, OPL, 0.02);
  const dangle = (sd: -1 | 1, S: P2) => arm3(J, S, [S[0] + (sd * 0.07 - 0.04 + 0.06 * slump) * UM, S[1] + (0.5 - 0.06 * slump) * UM, (0.12 + 0.16 * slump) * UM], [sd, 0.2, -0.2], handP("rest", sd, false), { ex: -sd * 0.1 }, OPL);
  let armR = mixArmS(free(-1, sh.R), onG(-1, sh.R), grab), armL = mixArmS(free(1, sh.L), onG(1, sh.L), grab);
  // THE COLLAPSE: his LEFT forearm flops onto the console top (a flat hand, palm down: never over the ON | OFF plate), the right arm dangles
  const top = onCard(J, at(BOOTH, SWITCH_L[0] - 0.12, SWITCH_PIVOT_Y + 0.14, SWITCH_L[2] + SWITCH_FACE - 0.04));
  const onTop = armOnto(J, sh.L, [top[0], top[1]], top[2], [0, -PALM_C], Math.PI * 0.5, handP("flat", 1, false), [1, 0.3, -0.4], {}, OPL);
  // after the release: the left palm rests on the console top (the turn), then (from 790, off camera in the glide) a fist on his hip, so the
  // clock-shot caption never sits on a hand
  const hipL = armOnto(J, sh.L, [pelvis[0] + 0.25 * UM, pelvis[1] - 0.2 * UM], 0.03 * UM, [0, -PALM_C], -Math.PI * 0.5, handP("grip", 1, false), [1, 0.05, -0.3], {}, OPL);
  if (rel > 0.001) armL = mixArmS(armL, mixArmS(onTop, hipL, sm((f - 790) / 10)), rel);
  if (flop > 0.001) { armR = mixArmS(armR, dangle(-1, sh.R), flop); armL = mixArmS(armL, onTop, flop); }
  // the face
  let e: Expr = "intent", look: P2 = [0.6, 0.5];
  if (grab > 0.2) { e = "determined"; look = [0.6, 0.45]; }
  if (fr > 0.3) e = pair(f) > 0 ? "crackSq" : "strain2";
  if (f >= 586 && f < 594) e = "gasp";
  if (flop > 0.4) { e = f < 604 ? "ko" : "dazed"; look = [0, 0.3]; }
  if (Bo.stunned > 0.3) { e = f < 668 ? "startle" : "curious"; look = f < 668 ? [0.8, -0.6] : [0.9, -0.1]; }
  if (Ck.glance > 0.3) { e = "lookup"; look = [0.5, -0.95]; }
  if (Ck.huh > 0.3) { e = "puzzled"; look = [0.45, -0.9]; }
  void Pj; void EYE_L; void CLOCK_L;
  const s: CrewS = {
    // (QA2) the FEET stay PLANTED (a mid stance between the ON / OFF lunges): only the hips + torso swing with the lever (the frenzy body no
    // longer slides sideways on the rug)
    pelvis, lean, ax: [-0.12 + 0.45 * psP / OP_SC, 0.12 + 0.45 * psP / OP_SC], bend: 0.2 * flop + 0.3 * slump, armR, armL, e, look, headTilt: 0.25 * flop * 0.5 + 0.28 * slump + 0.03 * slump * Math.sin(f * 0.45) + (Ck.huh > 0.3 ? -0.1 * Ck.huh : 0) + (Ck.glance > 0.3 ? -0.06 : 0),
    headDy: 0.04 * UM * flop + 0.05 * UM * slump, ph: Math.floor(f / 2) % 2, shake: fr > 0.3 ? Math.floor(f / 2) % 2 : 0,
  };
  return { s, sweat: Math.max(Bo.sweat, flop), askew: 0.25 * fr + 0.35 * flop };
};
const opTorso = (p: Pen) => (top: number, tc: P2) => {
  p.poly([[tc[0] - 0.08 * UM, top - 10], [tc[0] + 0.08 * UM, top - 10], [tc[0], top + 0.16 * UM]], "#8ab8e8", 3.4);
  for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.02 * UM, top + 0.16 * UM], [tc[0] + sd * 0.1 * UM, top - 6], [tc[0] + sd * 0.16 * UM, top + 0.05 * UM]], mul(MI_PAL.coat, [0.94, 0.94, 0.96]), 3.4);
  p.stroke([[tc[0], top + 0.16 * UM], [tc[0], tc[1] + TORSO_RY]], 3.4, rgba(INK, 0.5));
  for (let i = 0; i < 3; i++) p.ell(tc[0] + 9, top + 0.22 * UM + i * 0.09 * UM, 5, 5, "#c8c8d0", 2.2);
  p.poly(rrect(tc[0] - 0.15 * UM, top + 0.17 * UM, tc[0] - 0.05 * UM, top + 0.25 * UM, 4), mul(MI_PAL.coat, [0.92, 0.92, 0.95]), 3);
  p.stroke([[tc[0] - 0.12 * UM, top + 0.12 * UM], [tc[0] - 0.12 * UM, top + 0.19 * UM]], 7, "#e0303a");
  p.stroke([[tc[0] - 0.085 * UM, top + 0.13 * UM], [tc[0] - 0.085 * UM, top + 0.19 * UM]], 7, "#3a6ad8");
};
/** the operator's hair + HEADSET (a band, one ear cup, a mic boom; no letters); askew rotates it */
/** (QA C15) the operator never reads as a BEAN clone: a shiny BALD dome with two fluffy WHITE side tufts + a curly wisp on top (a little
 *  old boffin), the headset over it */
const boffinHair = (p: Pen, a: number) => {
  const W = "#f6f3ee", Wd = "#d8d4cc";
  const C: [number, number, number][] = [[0.97, -0.3, 0.26], [1.07, -0.06, 0.19], [0.8, -0.56, 0.2], [0.93, 0.14, 0.14]];
  for (const pass of [0, 1]) for (const sd of [-1, 1]) for (const [x, y, r] of C) p.ell(sd * x * a, y * a, r * a, r * a * 0.92, W, pass ? 0 : 4.5);
  for (const sd of [-1, 1]) p.arc(sd * 0.98 * a, -0.28 * a, 0.14 * a, 0.11 * a, 200, 300, 3, Wd);
  // the wisp on top + the dome's shine
  p.stroke(thru([-0.06 * a, -0.98 * a], [0.08 * a, -1.2 * a], [0.22 * a, -1.08 * a], 8), 0.07 * a + 8, INK);
  p.stroke(thru([-0.06 * a, -0.98 * a], [0.08 * a, -1.2 * a], [0.22 * a, -1.08 * a], 8), 0.07 * a, W);
  p.ell(-0.32 * a, -0.66 * a, 0.2 * a, 0.09 * a, rgba(WHITE, 0.5), 0);
};
const opDress = (p: Pen, a: number, askew: number, sweat: number, ph: number) => {
  boffinHair(p, a);
  local(p, 0, 0, askew, () => {
    const band = thru([-1.0 * a, -0.1 * a], [0, -1.08 * a], [1.0 * a, -0.1 * a], 14);
    p.stroke(band, 0.1 * a + 9, INK); p.stroke(band, 0.1 * a, MI_PAL.headset);
    p.ell(1.0 * a, 0.05 * a, 0.2 * a, 0.27 * a, MI_PAL.headset, 4.5); p.ell(1.0 * a, 0.05 * a, 0.1 * a, 0.14 * a, "#5a5a7a", 0);
    const boom = thru([1.05 * a, 0.25 * a], [0.9 * a, 0.62 * a], [0.4 * a, 0.62 * a], 8);
    p.stroke(boom, 9, INK); p.stroke(boom, 4, MI_PAL.headset);
    p.ell(0.36 * a, 0.62 * a, 0.08 * a, 0.07 * a, "#e0303a", 3);
  });
  sweatDrops(p, a, sweat, ph);
};
const operatorCards = (P: Place[], B: CamB, id: number, t: number, C: V3, lt: number) => {
  const K = cardOf(opCardO(), BEAN_SC * OP_SC, C), J = projector(K, C), { s, sweat, askew } = opState(id, t, J);
  const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), sweat, askew });
  windowed(P, B, `operator|${key}|${Math.round(lt * 10)}`, K, crewBB(s), (p) => drawCrew(p, s, OP, lt, 43, opTorso(p), (a) => opDress(p, a, askew, sweat, s.ph)), { shadow: true, cap: 1280 });
};

// ======================================================================================================================
// THE EDITOR (3)
// ======================================================================================================================
const ED: Look = { skin: "#e8b48a", pants: "#3a3a4a", pantsDk: "#24242e", shoe: "#4a2a1a", shoeDk: "#24140c", cloth: "#f8f6f0", clothDk: "#c8c8d0", cuff: "#d8d8e0", sleeveK: 0.62 };
/** (QA2 A4) 1.32 -> 1.2: the long noodle arms looped into hoops (hands converging at his crotch) */
const ED_ARM = 1.2, EDL: [number, number] = [L_UP * ED_ARM, L_FORE * ED_ARM];
const edU = UM / ED_SC;
/** the scissors in his LEFT fist (hand-local; fist centre (0, -PALM_C), the blades along -y past the knuckles); open 0..1 */
const scissorsDraw = (open: number, k: number) => (p: Pen) => {
  if (k < 0.02) return;
  local(p, 0, -PALM_C, 0, () => {
    const L = 0.2 * UM, a = 0.05 + 0.28 * open;
    // the red finger loops (under the fist), the two steel blades out past the knuckles
    for (const sd of [-1, 1]) p.ell(sd * 0.025 * UM, 0.035 * UM, 0.022 * UM, 0.028 * UM, MI_PAL.grip, 4);
    for (const sd of [-1, 1]) local(p, 0, 0, sd * a, () => p.poly([[-0.013 * UM, 0], [0.013 * UM, 0], [0.006 * UM, -L], [-0.002 * UM, -L - 0.012 * UM]], "#d8dce4", 3.6));
    p.dot(0, -0.01 * UM, 0.009 * UM, "#5a5a6a");
  }, k);
};
type EdX = { s: CrewS; scis: number; open: number; bb: BB };
const edState = (id: number, t: number, J: Proj): EdX => {
  const f = F(t), Pj = projAt(id, t), Sp = spliceAt(id, t), Pr = projectorAt(id, t), Fm = filmAt(id, t);
  const walk = Sp.walk, ent = editorEnter(t), entering = ent > 0.001 && ent < 0.999, walking = (walk > 0.001 && walk < 0.999) || entering;
  const ph = Math.floor(f / 2) % 2;
  // the walk (the entrance 596-620 + the walk to the lightbox 662-690): a small bob + alternating steps
  const stepPh = ((f - (f < 640 ? ED_ENTER0 : 662)) / 14) * Math.PI * 2, bob = walking ? 0.015 * Math.abs(Math.sin(stepPh)) : 0;
  // (QA2 B9) THE YANK: a wind-up lean back (638-644), the yank's follow-through down + toward the lever (644-652), settle by 660
  const wind = f >= 636 && f < 644 ? sm((f - 636) / 6) : 0, thr = f >= 644 ? sm((f - 644) / 2) * (1 - sm((f - 650) / 10)) : 0;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] + (-bob + 0.05 * thr) * UM];
  const leanAt = walking ? 0.04 * Math.sin(stepPh) : f >= 690 && f < 776 ? 0.12 : 0.06 * wind - 0.1 * thr;   // leans in over the lightbox while working
  const lean = leanAt;
  const sh = crewSh({ pelvis, lean });
  const hipR = edHip(J, sh.R, -1, pelvis), hipL = edHip(J, sh.L, 1, pelvis);
  const flat = (sd: -1 | 1, X: V3, ha: number, lift = 0) => { const c = onCard(J, X); return armOnto(J, sd < 0 ? sh.R : sh.L, [c[0], c[1] - lift * edU], c[2], [0, -PALM_C], ha, handP("flat", sd, false), [sd, 0.6, -0.35], {}, EDL); };
  let armR = hipR, armL = hipL, scis = 0, open = 0;
  let e: Expr = "smug", look: P2 = [0.8, 0.2];
  if (f < 662) {
    // (QA2) the ENTRANCE (596-620): he strolls in from camera-left, arms swinging
    if (entering || f < ED_ENTER0) {
      const sw = entering ? Math.sin(stepPh) : 0;
      const swing = (sd: -1 | 1, S: P2, z: number) => arm3(J, S, [S[0] + sd * 0.17 * UM, S[1] + 0.4 * UM, z * UM], [sd, 0.25, -0.35], handP("rest", sd, false), { ex: -sd * 0.12 }, EDL);
      armR = mixArmS(swing(-1, sh.R, 0.08 * sw), hipR, sm((f - 612) / 8)); armL = mixArmS(swing(1, sh.L, -0.08 * sw), hipL, sm((f - 612) / 8));
      e = "smug"; look = [0.6, 0.1];
    }
    // (QA2 B8) THE PAUSE: he limbers up his fingers BESIDE his face (forearms upright, elbows down, each hand on its own side: nothing ever
    // crosses the chest), wiggling open <-> fist, then reaches the lever
    const flex = sm((f - 618) / 6) * (1 - sm((f - 630) / 4));
    if (flex > 0.001) {
      const wg = 0.5 + 0.5 * Math.sin((f - 618) * 1.4);
      const fx = (sd: -1 | 1, S: P2) => arm3(J, S, [S[0] + sd * 0.1 * UM, S[1] - (0.1 + 0.015 * (sd < 0 ? wg : 1 - wg)) * UM, 0.22 * UM], [sd * 0.6, 1, -0.2], mixHand(handP("open", sd, true), handP("grip", sd, true), 0.7 * wg), { ha: sd * 0.15 }, EDL);
      armR = mixArmS(armR, fx(-1, sh.R), flex); armL = mixArmS(armL, fx(1, sh.L), flex);
      e = "sly"; look = [-0.3, 0];
    }
    // the LEVER: his RIGHT fist (screen-left) ON projectorAt.lever (it follows the lever down on the yank), the left hand stays on the hip
    const rk = f < 644 ? sm(Pj.reach) : 1 - sm((f - 654) / 8);
    if (rk > 0.001) {
      const lc = onCard(J, Pr.lever), lev = armOnto(J, sh.R, [lc[0], lc[1]], lc[2], [0, -PALM_C], -Math.PI * 0.5, handP("grip", -1, false), [-1, 0.5, -0.4], {}, EDL);
      armR = mixArmS(armR, lev, rk);
      e = f < 644 ? "determined" : "grin"; look = f < 644 ? [-0.7, -0.6] : [0.6, -0.4];
    }
    if (f >= 644 && f < 662) { e = "grin"; }
  } else if (f < 690) {
    // the walk to the lightbox: arms swinging (rest hands)
    const sw = walking ? Math.sin(stepPh) : 0;
    // (QA2 A4) the swinging hands hang OUT beside his belly (never curling in under it toward the crotch)
    armR = arm3(J, sh.R, [sh.R[0] - 0.17 * UM, sh.R[1] + 0.4 * UM, (0.08 * sw) * UM], [-1, 0.25, -0.35], handP("rest", -1, false), { ex: 0.12 }, EDL);
    armL = arm3(J, sh.L, [sh.L[0] + 0.17 * UM, sh.L[1] + 0.4 * UM, (-0.08 * sw) * UM], [1, 0.25, -0.35], handP("rest", 1, false), { ex: -0.12 }, EDL);
    const k = sm((f - 684) / 6);
    if (k > 0.001) { armR = mixArmS(armR, flat(-1, stripEnd(Fm.frames[0]), -0.3), k); }
    e = "proud"; look = [0.7, 0.3];
  } else {
    // AT THE LIGHTBOX: the right hand holds the strip at frame 0; the left one taps / snips / lifts / guides / tapes
    // (QA2 B10) the right hand holds the strip by its LEFT LEADER (never over the eyes-left picture)
    armR = flat(-1, stripEnd(Fm.frames[0]), -0.3);
    e = "intent"; look = [0.6, 0.7];
    const tapLift = f < 700 ? 0.07 * sm((f - 690) / 5) : 0.012 * Math.exp(-(f - 700) / 3);
    let L = flat(1, Fm.frames[1], 0.3, tapLift);
    // (QA2) after the tap the hand slides down off the black frame onto the strip's lower edge: the GAP reads clear on "gap" (707)
    const off = sm((f - 701) / 5) * (1 - sm((f - 716) / 4));
    if (off > 0.001) { const T = LIGHTBOX_TILT, g = Fm.frames[1]; L = mixArmS(L, flat(1, [g[0] + 0.1, g[1] - Math.cos(T) * (FILM_FH / 2 + 0.1), g[2] + Math.sin(T) * (FILM_FH / 2 + 0.1)], 0.3), off); }
    if (f >= 718) {
      // the scissors: in from 722 (scaled up from 0), blades AT the black frame, open 728-736, SNIP 736-742, away 744-750
      scis = sm((f - 722) / 6) * (1 - sm((f - 742) / 4));
      open = f < 736 ? sm((f - 728) / 6) : 1 - Sp.snip;
      const g = Fm.frames[1], c = onCard(J, [g[0] + 0.02, g[1] + 0.13, g[2] + 0.06]);
      const S = armOnto(J, sh.L, [c[0], c[1]], c[2], [0, -PALM_C], Math.PI * 0.92, handP("grip", 1, false), [1, 0.5, -0.4], { under: scissorsDraw(open, scis) }, EDL);
      L = mixArmS(L, S, sm((f - 718) / 6));
      if (scis > 0.5) { e = "smirk"; look = [0.5, 0.8]; }
    }
    if (f >= 742) {
      // the lift: his fist pinches the cut frame (gapPos) and carries it over the bin, opening at lift 0.6 (it drops)
      // (QA2 A5) he pinches the frame by its TOP EDGE: the fist sits above the frame, fingers over the sprocket border (never inside the black)
      const c = onCard(J, Fm.gapTop), carry = armOnto(J, sh.L, [c[0], c[1] - 0.03 * edU], c[2], [0, -PALM_C], Math.PI * 0.95, handP("grip", 1, false), [1, 0.5, -0.4], {}, EDL);
      const hold = sm((f - 742) / 3) * (1 - sm((Sp.lift - 0.55) / 0.15));
      L = mixArmS(L, carry, hold);
      // the copy: a flat palm guides it home (it is within reach from slide ~0.55)
      const gd = sm((Sp.slide - 0.5) / 0.25) * (1 - sm((f - 764) / 3));
      if (gd > 0.001) L = mixArmS(L, flat(1, [Fm.copyPos[0] + 0.15, Fm.copyPos[1], Fm.copyPos[2]], 0.6), gd);
      e = "intent"; look = [0.3, 0.9];
    }
    if (f >= 762) {
      // the TAPE: both flat hands press on the two joins
      const tk = sm((f - 762) / 4) * (1 - sm((f - 776) / 5));
      const j0: V3 = mixV(Fm.frames[0], Fm.frames[1], 0.5), j1: V3 = mixV(Fm.frames[1], Fm.frames[2], 0.5);
      armR = mixArmS(armR, flat(-1, j0, -0.2, 0.01 * (1 - Sp.tape)), tk); L = mixArmS(L, flat(1, j1, 0.2, 0.01 * (1 - Sp.tape)), tk);
      if (Sp.tape > 0.5) { e = "proud"; look = [0.4, 0.7]; }
    }
    armL = L;
    if (f >= 774) {
      // proud: dusts his hands (in front of his own shoulders, a quick two-drawing rub) then hands on hips, beaming
      const dust = sm((f - 774) / 5) * (1 - sm((f - 790) / 6)), hips = sm((f - 790) / 8);
      // (QA2 A6) the dusting hands stay HIGH (chest height, above the lightbox top), the forearms whole
      const du = (sd: -1 | 1, S: P2) => arm3(J, S, [S[0] + sd * 0.09 * UM, S[1] + (0.1 + (sd < 0 ? 1 : -1) * 0.015 * pair(f)) * UM, 0.25 * UM], [sd, 0.8, -0.3], handP("flat", sd, true), { ha: -sd * 0.3 }, EDL);
      if (dust > 0.001) { armR = mixArmS(armR, du(-1, sh.R), dust); armL = mixArmS(armL, du(1, sh.L), dust); }
      if (hips > 0.001) { armR = mixArmS(armR, hipR, hips); armL = mixArmS(armL, hipL, hips); }
      e = Sp.proud > 0.5 ? "beam" : "proud"; look = [0, 0];
    }
  }
  const legPh = walking ? Math.sin(stepPh) : 0;
  const s: CrewS = { pelvis, lean, ax: [-0.1 + 0.05 * legPh, 0.1 - 0.05 * legPh], bend: 0, lift: walking ? [0.03 * Math.max(0, legPh), 0.03 * Math.max(0, -legPh)] : [0, 0], armR, armL, e, look, headTilt: f >= 644 && f < 652 ? -0.08 : 0, headDy: 0, ph };
  return { s, scis, open, bb: crewBB(s, [[s.armL.W[0] + 0.25 * UM, s.armL.W[1] - 0.25 * UM], [s.armL.W[0] - 0.25 * UM, s.armL.W[1] + 0.2 * UM]]) };
};
/** the strip's left leader beside a frame (world) */
const stripEnd = (X: V3): V3 => [X[0] - FILM_FW / 2 - 0.08, X[1], X[2]];
const mixV = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
const edTorso = (p: Pen) => (top: number, tc: P2) => {
  // the white shirt collar + a purple VEST (two front panels, buttons)
  for (const sd of [-1, 1]) p.poly([[tc[0] + sd * 0.012 * UM, top + 0.2 * UM], [tc[0] + sd * 0.25 * UM, top + 0.02 * UM], [tc[0] + sd * 0.25 * UM, tc[1] + TORSO_RY], [tc[0] + sd * 0.012 * UM, tc[1] + TORSO_RY]], MI_PAL.vest, 4);
  for (let i = 0; i < 3; i++) p.ell(tc[0] + 0.03 * UM, top + 0.27 * UM + i * 0.08 * UM, 5, 5, "#d8a83a", 2.2);
  for (const sd of [-1, 1]) p.poly([[tc[0], top + 0.06 * UM], [tc[0] + sd * 0.08 * UM, top - 6], [tc[0] + sd * 0.1 * UM, top + 0.05 * UM]], WHITE, 3);
};
/** the editor's hair, the green EYESHADE VISOR (a band + a see-through green brim over the brows: the eyes stay clear) + the pencil behind his
 *  LEFT ear (screen-right) */
const edDress = (p: Pen, a: number) => {
  // the pencil (behind the ear: drawn first, the ear + hair overlap its middle)
  local(p, 0.98 * a, -0.28 * a, 0.55, () => {
    p.poly([[-0.05 * a, -0.42 * a], [0.05 * a, -0.42 * a], [0.05 * a, 0.3 * a], [-0.05 * a, 0.3 * a]], "#ffcc3a", 3.4);
    p.poly([[-0.05 * a, 0.3 * a], [0.05 * a, 0.3 * a], [0, 0.44 * a]], "#f4d8a8", 3); p.dot(0, 0.41 * a, 0.02 * a, INK);
    p.poly(rrect(-0.05 * a, -0.52 * a, 0.05 * a, -0.42 * a, 3), "#ff8aa0", 3);
  });
  capHair(p, a, "#4a2e22");
  p.ell(0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, ED.skin, 4.5);
  // the visor: a band round the crown + the brim
  const band = thru([-1.0 * a, -0.42 * a], [0, -0.62 * a], [1.0 * a, -0.42 * a], 14);
  p.stroke(band, 0.12 * a + 9, INK); p.stroke(band, 0.12 * a, MI_PAL.visorDk);
  const brim: P2[] = [...thru([-0.95 * a, -0.44 * a], [0, -0.64 * a], [0.95 * a, -0.44 * a], 14), ...thru([1.18 * a, -0.2 * a], [0, -0.3 * a], [-1.18 * a, -0.2 * a], 14)];
  p.poly(brim, rgba(MI_PAL.visor, 0.62), 4.5);
  p.stroke(thru([-0.7 * a, -0.4 * a], [0, -0.53 * a], [0.7 * a, -0.4 * a], 10), 3, rgba(WHITE, 0.45));
};
const editorCards = (P: Place[], B: CamB, id: number, t: number, C: V3, lt: number) => {
  const K = cardOf(editorSoles(t), BEAN_SC * ED_SC, C), J = projector(K, C), X = edState(id, t, J), s = X.s;
  const key = fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL), sc: X.scis, op: X.open });
  windowed(P, B, `editor|${key}|${Math.round(lt * 10)}`, K, X.bb, (p) => drawCrew(p, s, ED, lt, 53, edTorso(p), (a) => edDress(p, a)), { shadow: true, cap: 1280 });
};

// ---------------- head positions (world) for fx / lightfx ----------------
export const crewHeadW = (id: number, t: number, who: "friend" | "operator" | "editor", C: V3): V3 => {
  if (who === "friend") { const K = cardOf(friendSolesAt(id, t), BEAN_SC, C); return unitW(K, crewHc(friendState(id, t, projector(K, C)))); }
  if (who === "operator") { const K = cardOf(opCardO(), BEAN_SC * OP_SC, C); return unitW(K, crewHc(opState(id, t, projector(K, C)).s)); }
  const K = cardOf(editorSoles(t), BEAN_SC * ED_SC, C); return unitW(K, crewHc(edState(id, t, projector(K, C)).s));
};
/** the operator's / editor's hand (world palm), for fx (the clunk / snip stars) */
export const crewHandW = (id: number, t: number, who: "operator" | "editor", side: "R" | "L", C: V3): V3 => {
  const K = who === "operator" ? cardOf(opCardO(), BEAN_SC * OP_SC, C) : cardOf(editorSoles(t), BEAN_SC * ED_SC, C), J = projector(K, C);
  const s = who === "operator" ? opState(id, t, J).s : edState(id, t, J).s, A = side === "R" ? s.armR : s.armL;
  const an = A.ha ?? 0, k = A.hk ?? 1;
  return unitW(K, [A.W[0] + k * PALM_C * Math.sin(an), A.W[1] - k * PALM_C * Math.cos(an)]);
};

export const miChars = (P: Place[], B: CamB, id: number, t: number, C: V3, lt = -2.3) => {
  if (id === 2) friendCards(P, B, id, t, C, lt);
  if (id === 3) { operatorCards(P, B, id, t, C, lt); editorCards(P, B, id, t, C, lt); }
};
void mixHand; void mixP; void lerp; void BOOTH;
export type { HandP };
