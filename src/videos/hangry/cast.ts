// OWNER: cast. Every CHARACTER card for "Hangry" (Canvas2D cards, ink outlines). Drawings: cast_hb.ts (BEAN: head, seated +
// standing bodies, arms + held fork / sandwich, the RAGE meme head), cast_officer.ts (THE OFFICER), cast_brain.ts (THE BRAIN),
// cast_sloth.ts (THE SLOTH WAITER), cast_folk.ts (the SCIENTIST, the COUPLE, the PARTNER via the armsFn hook), fx_port.ts (the
// felt DOLLS, the PINS, the SANDWICH). All pure functions of (id, t) keyed off story.ts state.
// CARDS: a body card per character; BEAN adds a sharper head card 3.5 cm in front (shot 5: the RAGE head card + a fists card).
// Arms that reach over a table (BEAN shots 1 + 9, the partner, the couple's pin + doll arms) or grab the lever (the officer) go on
// a FRONT card: the exact central projection of the body card onto a plane in front of the table / lever (it covers the very
// same pixels, so the arm joins its shoulder, but the table top never hides it). Hand targets are WORLD points (projected into
// the card's units each frame), so a prop passed between two hands (the sandwich, the doll) sits on ONE world point. HELD PROPS
// ARE DRAWN IN THE HAND, on the hand's card. Two-drawing alternations move ONE small part.
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  CAFE, HQ, LAB, V3, FPS, SHOTS, camAt, BEAN_L, HEADP_L, BEANUP_L, PAL_L, OFFICER_L, BRAIN_L, WIFE_L, HUSB_L, PLATE_L,
  PICK_F, HAND_F, GIVE_F, hookAt, hqAt, memeAt, nobearAt, slothAt, labAt, buttonAt, smooth, keys, CUSHION_L, LTABLE_Y,
} from "./story";
import { DANGLE } from "./cast_bean";
import { ArmS, HeadS, Mouth, headDefaults, hHead, hSeat, hStand, hArm, hRage, solveArm, SIT_HEAD, UP_HEAD, SEAT_SH_R, SEAT_SH_L, SH_R, SH_L, RAGE_HEAD } from "./cast_hb";
import { drawOfficer, OfS, OfArm, ofWrist, OF_SR, OF_SL, OF_HEAD } from "./cast_officer";
import { drawBrain, BrainS, BR_FORK_REST, BR_FORK_EAT, BR_KNIFE_REST, BR_MOUTH } from "./cast_brain";
import { drawSloth } from "./cast_sloth";
import { drawFolk, FolkDef, FolkS, farm, FOLK_SEAT_Y } from "./cast_folk";
import { P2, Expr, HandK, HAND_WRIST, mixP, local } from "./cast_kit";
import { drawDoll, drawPin, drawSandwich } from "./fx_port";
import { leverKnobAt } from "./props";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pls = (f: number, f0: number, up: number, hold: number, dn: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, dn));
const mix3 = (a: V3, b: V3, u: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
/** eased world-point keys [frame, point] (holds outside) */
const kv = (f: number, K: [number, V3][]): V3 => { const r = keys(f, K.map(([k, v]) => [k, ...v])); return [r[0], r[1], r[2]]; };

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: SEATED at the café table (shots 1, 9: seat point CAFE + BEAN_L, head centre CAFE + HEADP_L = seat + 0.83) or STANDING
 *  beside it (shots 5, 6: soles CAFE + BEANUP_L; shot 5's RAGE head sits lower (hunched): use headAt) */
export const BEAN_SC = 0.95;
export const BEAN_AT: V3 = at(CAFE, ...BEAN_L);
export const beanUp = (id: number) => id === 5 || id === 6;
export const beanAt = (id: number, _t: number): V3 => at(CAFE, ...(beanUp(id) ? BEANUP_L : BEAN_L));
/** THE OFFICER (shots 2-4): soles OFFICER_L for the panic (shot 2); while the camera is on the brain (166-198, out of frame) he
 *  moves OFFICER_STEP to screen-right, so in shot 4 he stands at the lever (his screen-right palm ON leverKnobAt from the grab) */
export const OFFICER_SC = 1.3;
export const OFFICER_STEP = 0.36;   // QA B14: closer to the lever, so his palm reaches the knob from the grab
export const OFFICER_AT: V3 = at(HQ, ...OFFICER_L);
/** (QA A4: after the CLUNK he lets go and steps back screen-left 264-282, out of the STRESS-pour framing) */
const officerAt = (t: number): V3 => at(OFFICER_AT, OFFICER_STEP * rmp(F(t), 166, 32) - 0.75 * rmp(F(t), 264, 18), 0, 0);
/** THE BRAIN (shots 2-4): base BRAIN_L (its bib bottom is hidden by its dining table), ~1.6 m of brain + bib */
export const BRAIN_SC = 1.25;
export const BRAIN_AT: V3 = at(HQ, ...BRAIN_L);
/** QA B12: the brain hides behind its table cloth until the glide to it (so the 112-128 tank -> officer glide does not spoil the
 *  "hungriest organ" reveal), then POPS UP 146-157 with a little overshoot as the camera arrives (global time: seamless at 153) */
const brainAt = (t: number): V3 => at(BRAIN_AT, 0, keys(F(t), [[144, -2.3], [154, 0.07], [158, 0]])[0], 0);
/** THE SLOTH WAITER (shots 6, 9): soles at story slothAt(id, t).pos; ~1.35 m */
export const SLOTH_SC = 0.85;
export const slothWorld = (id: number, t: number): V3 => { const s = slothAt(id, t); return at(CAFE, ...s.pos); };
/** THE SCIENTIST (shots 7, 8). CONTRACT CHANGE: story SCI_L (-0.95, 0, -0.45) is outside C7wide and inside the bench's footprint:
 *  he stands at LAB + (-0.5, 0, 0.05) (in front of the bench's screen-left end) */
export const SCI_SC = 0.92;
export const SCI_AT: V3 = at(LAB, -0.5, 0, 0.05);
/** THE COUPLE (shots 7, 8: seated behind the bench, wedding rings): seat points WIFE_L (screen-left) + HUSB_L */
export const COUPLE_SC = 0.9;
export const WIFE_AT: V3 = at(LAB, ...WIFE_L);
export const HUSB_AT: V3 = at(LAB, ...HUSB_L);
/** THE PARTNER (shot 9): seat point PAL_L */
export const PAL_SC = 0.92;
export const PAL_AT: V3 = at(CAFE, ...PAL_L);

// ---- units ----
const BU = SU * BEAN_SC, HEAD_S = 0.5, HEAD_CY = 640, RAGE_S = 0.62, RAGE_CY = 600;
/** world point of a BEAN-units point (origin O = seat point / soles) */
const beanW = (O: V3, P: P2): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];

// ---------------- the folk designs ----------------
const SCI_D: FolkDef = { seed: 71, skin: "#f1c7a0", hair: "part", hairCol: "#c8c8d4", top: "#a8d8d0", bottom: "#4a4a5a", shoe: "#2a2a30", a: 100, build: 0.95, hy: 330, glasses: "round", coat: "#fbfcff", tie: "#3a6ae8" };
const WIFE_D: FolkDef = { seed: 83, skin: "#ffd2b4", hair: "bob", hairCol: "#6a3a22", top: "#ff8ab0", bottom: "#5a4a7a", shoe: "#7a2a3a", a: 98, build: 0.9, hy: 330, ring: true, collar: "#fff4f8" };
const HUSB_D: FolkDef = { seed: 97, skin: "#e8b088", hair: "part", hairCol: "#3a2a1a", top: "#6ab0ff", bottom: "#3a4a6a", shoe: "#2a1a10", a: 102, build: 1.0, hy: 326, ring: true, moustache: "#3a2a1a" };
const PAL_D: FolkDef = { seed: 59, skin: "#f6c8a8", hair: "long", hairCol: "#c8642a", top: "#7ad08a", bottom: "#3a4a6a", shoe: "#5a3a2a", a: 100, build: 0.92, hy: 330, freckles: true };
const folkSh = (d: FolkDef, seated: boolean): [P2, P2] => {
  const HY = seated ? d.hy : 300, shY = HY + 0.9 * d.a + 52, RX = 110 * d.build;
  return [[300 - (RX - 16), shY], [300 + (RX - 16), shY]];
};
/** a seated folk card's origin (the drawing's y 975 line) from the seat point */
const folkO = (seat: V3, sc: number): V3 => [seat[0], seat[1] - (975 - FOLK_SEAT_Y) * SU * sc, seat[2]];
const folkHeadW = (d: FolkDef, seat: V3, sc: number): V3 => [seat[0], seat[1] + (FOLK_SEAT_Y - d.hy) * SU * sc, seat[2] + 0.02];

// ---------------- helpers ----------------
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number, cap = 2048): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.2, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = Math.min(cap, px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048);
  return [Math.round(h * 0.6), h, h / 1000];
};
/** map a drawing made in another card's units (unit k0 m, origin A0) onto this card (scale S, origin O) */
const view = (k0: number, A0: V3, S: number, O: V3, fn: (p: Pen) => void) => (p: Pen) => {
  const s1 = SU * S, r = k0 / s1, X0 = 300 + (A0[0] - O[0]) / s1, Y0 = 975 - (A0[1] - O[1]) / s1, g = p.g;
  g.save(); g.translate(X0 - 300 * r, Y0 - 975 * r); g.scale(r, r); fn(p); g.restore();
};
const toUnits = (P: V3, O: V3, S: number): P2 => [300 + (P[0] - O[0]) / (SU * S), 975 - (P[1] - O[1]) / (SU * S)];
const onPlane = (cam: CamInfo, P: V3, zPlane: number): V3 => {
  const c: V3 = [cam.pos.x, cam.pos.y, cam.pos.z], dz = P[2] - c[2];
  if (Math.abs(dz) < 1e-6) return P;
  const u = (zPlane - c[2]) / dz;
  return [c[0] + (P[0] - c[0]) * u, c[1] + (P[1] - c[1]) * u, zPlane];
};
const project = (cam: CamInfo, O: V3, S: number, zF: number): { O: V3; S: number } | null => {
  const C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  if (C[2] - O[2] < 0.3 || C[2] - zF < 0.25) return null;
  const k = (zF - C[2]) / (O[2] - C[2]);
  return { O: [C[0] + (O[0] - C[0]) * k, C[1] + (O[1] - C[1]) * k, zF], S: S * k };
};
type CardM = { O: V3; S: number };
/** a world point in a card's units (as the lens sees it), and the size in units of a thing L metres big at P */
const uOf = (cam: CamInfo, M: CardM, P: V3): P2 => toUnits(onPlane(cam, P, M.O[2]), M.O, M.S);
const lenU = (cam: CamInfo, M: CardM, P: V3, L: number) => (L * (cam.pos.z - M.O[2])) / Math.max(0.2, cam.pos.z - P[2]) / (SU * M.S);
/** 2-bone reach, the bend on a fixed side; the palm (PL past the wrist along the forearm) lands on `palm` (clamped to reach) */
const reach = (sh: P2, palm: P2, L1: number, L2: number, PL: number, sd: number): { el: P2; wr: P2; palm: P2 } => {
  const dx = palm[0] - sh[0], dy = palm[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, l2 = L2 + PL, d = Math.min(d0, L1 + l2 - 2), ux = dx / d0, uy = dy / d0;
  const a = (L1 * L1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  const el: P2 = [sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], pm: P2 = [sh[0] + ux * d, sh[1] + uy * d];
  const fx = pm[0] - el[0], fy = pm[1] - el[1], fl = Math.hypot(fx, fy) || 1;
  return { el, wr: [pm[0] - (fx / fl) * PL, pm[1] - (fy / fl) * PL], palm: pm };
};
const FOLK_PL = HAND_WRIST * 0.8 * 0.38 * 0.75;
/** a folk arm with a NATURAL elbow: tucked down by the side for near targets, a 2-bone reach (elbow on the lower side) for far
 *  ones, blended continuously; `out` = -1 for the screen-left arm, +1 the screen-right one */
const natReach = (sh: P2, palm: P2, out: number): { el: P2; wr: P2; palm: P2 } => {
  const elT: P2 = [sh[0] + out * 24, sh[1] + 126], dT = Math.hypot(palm[0] - elT[0], palm[1] - elT[1]);
  const A = reach(sh, palm, 150, 150, FOLK_PL, 1), B = reach(sh, palm, 150, 150, FOLK_PL, -1), ik = A.el[1] >= B.el[1] ? A : B;
  const el = mixP(elT, ik.el, smooth((dT - 150) / 90));
  const fx = palm[0] - el[0], fy = palm[1] - el[1], fl = Math.hypot(fx, fy) || 1, k = Math.min(1, (150 + FOLK_PL) / fl);
  const pm: P2 = [el[0] + fx * k, el[1] + fy * k];
  return { el, wr: [pm[0] - (fx / fl) * FOLK_PL, pm[1] - (fy / fl) * FOLK_PL], palm: pm };
};
/** mouth cross-fade keys [frame, mouth] (each change fades over d frames) */
const mouthSeq = (s: HeadS, f: number, seq: [number, Mouth][], d = 6) => {
  let i = 0;
  while (i < seq.length - 1 && f >= seq[i + 1][0]) i++;
  s.mouth = seq[i][1];
  if (i > 0) { const k = (f - seq[i][0]) / d; if (k < 1) { s.mouth = seq[i - 1][1]; s.mouthB = seq[i][1]; s.mouthK = smooth(k); } }
};
/** a numeric face track: [frame, lookX, lookY, browIn, browOut, top, bulge, flush, sweat] */
const faceTrack = (s: HeadS, f: number, K: number[][]) => {
  const [lx, ly, bi, bo, top, bu, fl, sw] = keys(f, K);
  s.look = [lx, ly]; s.brow = [bi, bo]; s.top = top; s.bulge = bu; s.flush = fl; s.sweat = sw;
};

// ================= world hand paths =================
const PLATE_W: V3 = at(CAFE, PLATE_L[0], PLATE_L[1] + 0.012, PLATE_L[2]);
const R_REST: V3 = at(CAFE, -0.1, 0.765, 0.5);          // BEAN's screen-left hand resting on the table, left of the plate (QA B6)
/** the fork's tip on the plate (shot 1): the plate's right half (QA B6; fx's tap ticks anchor here too) */
export const FORK_TIP: V3 = at(PLATE_W, 0.055, 0, 0.01);
// QA-B #5: both resting hands stay LEFT of the meter, low by his plate (the elbows tuck down: nothing crosses the dial)
const L_REST9: V3 = at(CAFE, 0.2, 0.765, 0.7), R_REST9: V3 = at(CAFE, -0.12, 0.765, 0.66);        // his resting hands (shot 9)
/** THE HAND-OVER point (shot 9): under the meter's dial, in front of it */
export const HANDOVER: V3 = at(CAFE, 0.5, 0.82, 0.88);
const SANDW_W = 0.27, SANDW_ROT = -0.06;          // cam pass: 0.2 -> 0.27 (the hand-off reads big)
const ZF1 = 0.8, ZF9 = 0.92, ZFP = 0.94;                // BEAN's front planes (shots 1, 9), the partner's
/** BEAN's screen-right hand (world) in shot 9 + what it holds */
const bean9Hand = (f: number): { P: V3; hand: HandK; sand: boolean } => {
  const PG: V3 = at(PLATE_W, 0, 0.05, 0);
  if (f < 816) return { P: L_REST9, hand: "rest", sand: false };
  if (f < PICK_F) return { P: mix3(L_REST9, PG, smooth((f - 816) / 14)), hand: f < 824 ? "rest" : "open", sand: false };
  // QA-B #5 / #6: the hand-over runs LOW, under + in front of the dial (a small lift only)
  if (f < HAND_F) { const u = smooth((f - PICK_F) / (HAND_F - PICK_F)); const P = mix3(PG, HANDOVER, u); return { P: [P[0], P[1] + 0.03 * Math.sin(Math.PI * u), P[2]], hand: "grip", sand: true }; }
  if (f < 852) return { P: HANDOVER, hand: "open", sand: false };
  return { P: mix3(HANDOVER, L_REST9, smooth((f - 852) / 14)), hand: f < 860 ? "open" : "rest", sand: false };
};
/** the partner's screen-left hand (world): the PIN (raised on the snap, left on the table at 812), then the SANDWICH */
const PAL_MOUTH: V3 = at(CAFE, 0.88, 1.11, 0.34);
// QA-B #15 / #5: on the snap the screen-left (inner) hand SHOWS the tiny BEAN doll toward BEAN, low + right of the dial (then
// sets it down on the table 802-810); the screen-right (outer) hand RAISES the pin above her outer shoulder (then lays it on the
// table 806-814 and rests). QA-B #16: the sandwich touches her mouth only on the chomp (853-858), then she holds it at chin
// level, down + out toward BEAN, while she chews.
const PAL_REST_R: V3 = at(CAFE, 0.8, 0.79, 0.44), PAL_REST_L: V3 = at(CAFE, 1.14, 0.8, 0.36), PAL_HOLD_R: V3 = at(CAFE, 0.96, 0.78, 0.44);
// the doll + the pin are set down in her LAP (the café table is too small: nothing lands on the meter's stand)
const DOLL_SHOW: V3 = at(CAFE, 0.94, 0.88, 0.5), DOLL_DOWN: V3 = at(CAFE, 0.97, 0.55, 0.42);
const PIN_UP: V3 = at(CAFE, 1.17, 1.03, 0.42), PIN_REST: V3 = at(CAFE, 1.1, 0.55, 0.4);
const palRHand = (f: number): V3 => {
  const chew: V3 = at(CAFE, 0.79, 0.88, 0.46);
  if (f < 836) return kv(f, [[760, PAL_HOLD_R], [769, DOLL_SHOW], [800, DOLL_SHOW], [808, at(DOLL_DOWN, 0, 0.1, 0)], [818, PAL_REST_R]]);
  if (f < HAND_F) return mix3(PAL_REST_R, HANDOVER, smooth((f - 836) / (HAND_F - 836)));
  if (f < 853) return mix3(HANDOVER, PAL_MOUTH, smooth((f - HAND_F) / 4));
  return kv(f, [[858, PAL_MOUTH], [866, chew]]);
};
/** the partner's screen-right hand (world): the raised PIN */
const palLHand = (f: number): V3 => kv(f, [[760, PAL_REST_L], [769, PIN_UP], [800, PIN_UP], [806, at(CAFE, 1.2, 0.92, 0.34)], [812, at(PIN_REST, 0.04, 0.05, 0)], [822, PAL_REST_L]]);
const palBite = (f: number) => (f >= 853 ? 0.5 : 0);

// ---- the lab ----
// QA-B #10: the hand-over point is low (chest height, out from her face) and screen-left of her
const MEET: V3 = at(LAB, -0.24, 0.86, -0.42);                // the wife takes her doll from the scientist's hand here (GIVE_F)
// QA-B #9: an UNDERHAND lob from his chest (544 -> GIVE_F: 14 frames), low in FRONT of the wife's chest, caught at chest height
const DOLL_H = 0.34, TOSS0 = 544;
// QA-B #12: the wife's doll rests in clear view in front of her (like the husband's)
const wifeDollRest: V3 = at(LAB, 0.08, 0.8, -0.52), husbDollRest: V3 = at(LAB, 0.8, 0.8, -0.6);
// QA-B #3 / #11: each partner shows their doll on their OWN outer side (no reach across a face or into the other's card)
const wifeShow: V3 = at(LAB, 0.14, 0.84, -0.56), husbShow: V3 = at(LAB, 0.98, 1.08, -0.66);
const CUSH_W: V3 = at(LAB, CUSHION_L[0], LTABLE_Y + 0.2, CUSHION_L[2]);
/** QA-B #1 ("the MORE PINS went IN"): the dolls are brought forward over the table edge, low (their tops under the chins), one
 *  each side of the cushion: these are the doll CENTRES; the fist grips the legs (palm = centre - 0.42 h) */
const JAB_DOLL: [V3, V3] = [at(LAB, 0.05, 0.86, -0.36), at(LAB, 0.67, 0.86, -0.36)];
const JAB_PALM = (i: number): V3 => at(JAB_DOLL[i], 0, -0.42 * DOLL_H, 0);
/** the doll hand (the outer hand) + the pin hand of partner i (0 = wife, 1 = husband), world */
const coupleHands = (i: number, f: number): { doll: V3; pin: V3; dollIn: boolean; pinIn: boolean } => {
  const sd = i === 0 ? -1 : 1, seat = i === 0 ? WIFE_AT : HUSB_AT;
  const rest = i === 0 ? wifeDollRest : husbDollRest, show = i === 0 ? wifeShow : husbShow;
  const lap: V3 = at(seat, sd * 0.12, 0.38, 0.3), wave: V3 = at(seat, sd * (i === 0 ? 0.27 : 0.22), i === 0 ? 0.78 : 0.68, 0.12), catchP: V3 = at(seat, 0.04, 0.36, 0.32);
  const take: V3 = i === 0 ? MEET : catchP;
  // QA-B #11: the show move goes OUT and round (a mid key low on the outer side), never across the face
  const outLow: V3 = i === 0 ? at(rest, 0, 0.02, 0) : at(seat, sd * 0.3, 0.5, 0.32);
  const doll = kv(f, [[518, lap], [524, wave], [532, wave], [540, lap], [547, lap], [i === 0 ? 554 : 552, take], [560, take], [570, rest], [572, rest], [576, outLow], [580, show], [592, show], [596, outLow], [602, rest], [682, rest], [692, JAB_PALM(i)]]);
  // the pin hand: on the bench (off the cushion: QA-B #13) -> plucks a pin from the cushion (674-686) -> poised BESIDE the doll's
  // inner side at its middle (the jabs: castAt), never over its face
  const pinRest: V3 = at(seat, -sd * 0.05, 0.37, 0.34), cush = at(CUSH_W, -sd * 0.06, 0, 0);
  const pose: V3 = at(JAB_DOLL[i], -sd * 0.22, 0.0, 0.03);
  // (the hand first rises to chest height in front of its own body 664-670, where it is clear of the table edge + the cushion:
  // the arm hops from the body card to the front card there with no visible change)
  const pinUp: V3 = i === 0 ? at(seat, 0.21, 0.55, 0.34) : at(seat, -0.08, 0.5, 0.34);   // beside (never behind) the doll, above the cushion
  const pin = kv(f, [[664, pinRest], [670, pinUp], [671, pinUp], [682, cush], [686, cush], [694, pose]]);
  return { doll, pin, dollIn: f >= GIVE_F, pinIn: f >= 684 };
};
/** the scientist's soles. QA-B #2: once the wife holds her doll he WALKS off screen-left (560-574, a bobbing stride) while the
 *  camera starts its glide, so he leaves the frame by walking out of it. QA-B #8: 0.08 m nearer the centre */
const SCI_X0 = -0.42;
const sciWalk = (f: number) => rmp(f, 560, 14);
const sciAt = (f: number): V3 => { const w = sciWalk(f), ph = Math.max(0, f - 560) / 3.5; return at(SCI_AT, (SCI_X0 + 0.5) - 1.15 * w, w > 0 && w < 1 ? 0.025 * Math.abs(Math.sin(ph * Math.PI / 2)) : 0, 0); };
/** the scientist's hands (world): presenting both dolls (low + inward: QA-B #8) -> hands the wife hers at MEET -> lobs the husband's */
const sciHands = (f: number): { R: V3; L: V3 } => {
  const S = sciAt(f), lowR = at(S, -0.2, 0.86, 0.12), lowL = at(S, 0.2, 0.86, 0.12), upR = at(S, -0.1, 0.8, 0.24), upL = at(S, 0.2, 0.82, 0.24);   // both dolls up in front of his chest, under his chin
  const swing = (k: number) => at(S, -0.22 + 0.02 * k, 0.78, 0.14);
  const R = kv(f, [[500, lowR], [512, upR], [528, upR], [536, lowR], [540, swing(0)], [TOSS0, at(S, 0.02, 0.9, 0.24)], [552, lowR]]);
  const L = kv(f, [[500, lowL], [512, upL], [528, upL], [536, lowL], [552, MEET], [558, MEET], [563, at(S, 0.18, 0.8, 0.12)]]);
  return { R, L };
};
/** the tossed doll (the wife's likeness, to the husband): a low lob from the scientist's hand to the husband's chest catch, in
 *  FRONT of the wife (z + 0.25 at mid flight), under her chin */
const tossAt = (f: number): V3 | null => {
  if (f < TOSS0 || f >= GIVE_F) return null;
  const u = (f - TOSS0) / (GIVE_F - TOSS0), A = sciHands(TOSS0).R, B = coupleHands(1, GIVE_F).doll;
  const P = mix3(A, B, u), s = Math.sin(Math.PI * u); return [P[0], P[1] + 0.05 * s, P[2] + 0.25 * s];
};

/** the world hand points (contracts for fx) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  const f = F(t);
  if (who === "officer") return hqAt(id, t).grab > 0.5 ? leverKnobAt(id, t) : at(officerAt(t), 0.28, 1.0, 0.1);
  if (who === "sloth") return at(slothWorld(id, t), (452 - 300) * SU * SLOTH_SC, (975 - 262) * SU * SLOTH_SC, 0.02);
  if (who === "wife") return coupleHands(0, f).doll;
  if (who === "husb") return coupleHands(1, f).doll;
  if (who === "wifePin") return coupleHands(0, f).pin;
  if (who === "husbPin") return coupleHands(1, f).pin;
  if (who === "pal") return palRHand(f);
  if (who === "palDoll") return palLHand(f);
  if (id === 9) return bean9Hand(f).P;
  if (id === 1) return at(FORK_TIP, 0, 0.08, 0);
  const b = beanAt(id, t); return [b[0] + 0.25, b[1] + 1.0, b[2] + 0.05];
};
/** the sandwich's world centre while it is in a hand (shot 9: BEAN's from PICK_F, the partner's from HAND_F), else null */
export const sandwichAt = (id: number, t: number): V3 | null => {
  const f = F(t);
  if (id !== 9 || f < PICK_F) return null;
  const P = f < HAND_F ? bean9Hand(f).P : palRHand(f);
  return [P[0], P[1] + 0.05, P[2]];
};
/** the head centre of a character at (id, t): "bean" | "officer" | "brain" | "sloth" | "sci" | "wife" | "husb" | "pal" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "officer") return at(officerAt(t), 0, (975 - OF_HEAD[1]) * SU * OFFICER_SC, 0.02);
  if (who === "brain") return at(brainAt(t), 0, (975 - 410) * SU * BRAIN_SC, 0.02);
  if (who === "sloth") return at(slothWorld(id, t), 0, (975 - 372) * SU * SLOTH_SC, 0.02);
  if (who === "sci") return at(sciAt(F(t)), 0, (975 - 300) * SU * SCI_SC, 0.02);
  if (who === "wife") return folkHeadW(WIFE_D, WIFE_AT, COUPLE_SC);
  if (who === "husb") return folkHeadW(HUSB_D, HUSB_AT, COUPLE_SC);
  if (who === "pal") return folkHeadW(PAL_D, PAL_AT, PAL_SC);
  if (beanUp(id)) { const b = beanAt(id, t), w = beanW(b, id === 5 ? RAGE_HEAD : UP_HEAD); return [w[0], w[1], b[2] + 0.035]; }
  return at(CAFE, ...HEADP_L);
};

// ================= BEAN =================
const armTo = (sh: P2, gp: P2, sd: number, hand: HandK, ex: number, mirror: boolean, held?: ArmS["held"]): ArmS => { const s = solveArm(sh, gp, sd); return { sh, el: s.el, gp: s.gp, hand, ex, mirror, held }; };
/** BEAN seated (shots 1, 9): the head state + the two arms (body units, from world targets) */
const beanSeat = (id: number, t: number, lt: number, cam: CamInfo, M: CardM) => {
  const f = F(t), ph = Math.floor(f / 2) % 2, h = headDefaults(lt, ph), lid = blinkAt(t, 3);
  let R: ArmS, L: ArmS, plateSand: { u: P2; w: number } | null = null;
  if (id === 1) {
    const H = hookAt(id, t);
    // bored tap -> GLARE at the meter ("hangry") -> the GROWL (worried, sweating, clutching) -> a glare at the café door
    faceTrack(h, f, [[0, 0.35, 0.6, 4, -2, 0.28, 0, 0, 0], [8, 0.35, 0.6, 4, -2, 0.28, 0, 0, 0], [16, 0.85, 0.2, 17, -8, 0.3, 0, 0.35, 0], [24, 0.85, 0.2, 17, -8, 0.3, 0, 0.35, 0],
      [31, -0.1, 0.85, 15, -7, 0.22, 0.1, 0.45, 0.6], [44, -0.1, 0.85, 15, -7, 0.22, 0.1, 0.45, 0.6], [54, -0.9, -0.1, 19, -9, 0.34, 0, 0.7, 0.2], [72, -0.9, -0.1, 19, -9, 0.34, 0, 0.7, 0.2]]);
    mouthSeq(h, f, [[0, "tight"], [11, "grit"], [26, "ouch"], [46, "grit"]]);
    h.cross = rmp(f, 12, 6) * (1 - rmp(f, 26, 6)) + rmp(f, 50, 6);
    h.tilt = -0.04 * rmp(f, 48, 8);
    // QA C20: one deliberate blink before the portal push (45-51), none after: the push lands on an open glare
    h.top = Math.max(h.top, f < 60 ? q(pls(f, 45, 2, 1, 3), 2) : lid);
    // the screen-right fist + FORK on the plate: the tap = two drawings where ONLY the fork's angle changes; still from 40
    // QA B6: the fork lands on the plate's RIGHT half (FORK_TIP), the other hand rests on the table LEFT of the plate: no X
    const pu = uOf(cam, M, FORK_TIP), forkL = lenU(cam, M, FORK_TIP, 0.17);
    L = armTo(SEAT_SH_L, [pu[0], pu[1] - forkL * 0.98], -1, "fist", -0.3, true, { kind: "fork", rot: f < 40 ? (H.tap ? 0.06 : 0.42) : 0.22 });
    // the screen-left hand: on the table -> clutching his growling stomach (23-53) -> back
    const cl = pls(f, 23, 8, 13, 9), tum: P2 = [286, 770];
    R = armTo(SEAT_SH_R, mixP(uOf(cam, M, R_REST), tum, cl), 1, cl > 0.5 ? "splay" : "rest", cl > 0.5 ? 0.9 : 0.5, false);
  } else {
    // fed + calm (crumbs) -> the partner SNAPS (brows up, "ooh") -> a knowing calm -> the sandwich -> a WINK after the chomp
    faceTrack(h, f, [[739, 0.55, 0.05, -3, 2, 0.38, 0, 0, 0], [762, 0.55, 0.05, -3, 2, 0.38, 0, 0, 0], [768, 0.85, 0, -12, -8, 0, 0.25, 0, 0.6], [788, 0.85, 0, -12, -8, 0, 0.25, 0, 0.6],
      [797, 0.8, 0.05, -4, 3, 0.45, 0, 0, 0], [816, 0.8, 0.05, -4, 3, 0.45, 0, 0, 0], [824, 0.25, 0.75, -4, 3, 0.3, 0, 0, 0], [832, 0.35, 0.5, -4, 3, 0.3, 0, 0, 0], [842, 0.85, 0.1, -4, 3, 0.35, 0, 0, 0], [900, 0.85, 0.1, -4, 3, 0.35, 0, 0, 0]]);
    mouthSeq(h, f, [[739, "content"], [765, "ooh"], [792, "smirk"], [818, "smile"], [856, "grin"]]);
    h.crumbs = 1; h.tilt = 0.06 * pls(f, 792, 8, 20, 10);
    h.wink = pls(f, 858, 3, 6, 3);
    h.top = Math.max(h.top, f >= 856 && f < 874 ? 0 : lid);
    R = armTo(SEAT_SH_R, uOf(cam, M, R_REST9), 1, "rest", 0.5, false);
    const hd = bean9Hand(f);
    L = armTo(SEAT_SH_L, uOf(cam, M, hd.P), 1, hd.hand,   /* QA-B #5/#6: the elbow bends DOWN, never up over the dial */ hd.hand === "grip" ? -0.6 : -0.3, true, hd.sand ? { kind: "sandwich", rot: SANDW_ROT, bite: 0, w: lenU(cam, M, hd.P, SANDW_W) } : undefined);
    if (f < PICK_F) { const sp: V3 = at(PLATE_W, 0, 0.045, 0); plateSand = { u: uOf(cam, M, sp), w: lenU(cam, M, sp, SANDW_W) }; }
  }
  return { head: h, R, L, plateSand };
};
/** BEAN standing: the rage body (shot 5) / the deadpan (shot 6): arms in body units */
const beanStand = (id: number, t: number, lt: number) => {
  const f = F(t), ph = Math.floor(f / 2) % 2, h = headDefaults(lt, ph);
  // the fists: the screen-left one HIGH beside the jaw (it pumps: two drawings, only this fist moves), the other a low guard
  const fistR: P2 = [115, 418], fistL: P2 = [376, 588];
  let pump = 0, lower = 0, stance = 1, buzz = 0;
  if (id === 5) { const Mm = memeAt(id, t); pump = Mm.fists ? -12 : 0; buzz = Mm.buzz; }
  else {
    const N = nobearAt(id, t);
    lower = rmp(f, 396, 14); stance = 1 - 0.75 * rmp(f, 362, 16);
    faceTrack(h, f, [[361, -0.85, 0, 20, -10, 0.1, 0.45, 1, 0.4], [366, -0.85, 0, 20, -10, 0.1, 0.45, 1, 0.4], [378, -0.6, 0.02, 5, 0, 0.46, 0, 0.15, 0], [404, -0.6, 0.02, 5, 0, 0.46, 0, 0.1, 0],
      [414, -0.75, -0.1, 9, -3, 0.5, 0, 0.15, 0], [446, -0.75, -0.1, 9, -3, 0.5, 0, 0.15, 0]]);
    mouthSeq(h, f, [[361, "grit"], [370, "flat"], [414, "squiggle"]]);
    h.top = Math.max(h.top, N.blink);
    h.twitch = N.twitch;
  }
  // QA A2: the fists sink along a POLAR path round each shoulder (the screen-left fist sweeps OUT + down, never through the
  // chest), ending on arms hanging almost straight; ONE elbow side throughout (no flip), the fist opens only once it is low
  const polar = (sh: P2, A: P2, B: P2, u: number): P2 => {
    const a0 = Math.atan2(A[1] - sh[1], A[0] - sh[0]), a1 = Math.atan2(B[1] - sh[1], B[0] - sh[0]), r0 = Math.hypot(A[0] - sh[0], A[1] - sh[1]), r1 = Math.hypot(B[0] - sh[0], B[1] - sh[1]);
    let da = a1 - a0; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
    // the reach runs out to BEYOND arm's length by mid-way (solveArm clamps: the arm is STRAIGHT), so the elbow side can swap
    // there with no visible change, and the arms end hanging straight down
    const a = a0 + da * u, r = r0 + (r1 - r0) * smooth(u / 0.55); return [sh[0] + Math.cos(a) * r, sh[1] + Math.sin(a) * r];
  };
  const lowR: P2 = [SH_R[0] - 50, SH_R[1] + 400], lowL: P2 = [SH_L[0] + 50, SH_L[1] + 400];
  const gR = polar(SH_R, [fistR[0], fistR[1] + pump], lowR, lower), gL = polar(SH_L, fistL, lowL, lower);
  const hk: HandK = lower < 0.75 ? "fist" : "rest", sw = lower > 0.65;
  const R = armTo(SH_R, gR, sw ? 1 : -1, hk, 0.2 + 0.1 * lower, false), L = armTo(SH_L, gL, sw ? -1 : 1, hk, -0.4 + 0.1 * lower, true);
  return { head: h, R, L, stance, buzz };
};

// ================= THE OFFICER =================
const officerState = (id: number, t: number, lt: number, cam: CamInfo, M: CardM): OfS => {
  const f = F(t), ph = Math.floor(f / 2) % 2, lid = blinkAt(t, 7);
  const pan = pls(f, 125, 8, 16, 10), grab = rmp(f, 222, 8), heave = rmp(f, 238, 12), clunk = pls(f, 249, 2, 6, 10);
  const sh = 14 * pan + 6 * clunk;
  const SR: P2 = [OF_SR[0], OF_SR[1] - sh], SL: P2 = [OF_SL[0], OF_SL[1] - sh];
  // the screen-left hand holds his MUG all the way (it sloshes on the panic + the clunk)
  const mugRest: P2 = [OF_SR[0] - 30, 700], mugUp: P2 = [OF_SR[0] - 70, 420 + (ph && pan > 0.5 ? 8 : 0)];
  const rw = ofWrist(SR, mixP(mugRest, mugUp, pan), -1);
  const R: OfArm = { wr: rw.wr, el: rw.el, hand: "grip", ex: 0.2, mug: { tilt: -0.15 * pan + 0.2 * clunk, slosh: Math.max(pan, clunk) } };
  // the screen-right hand: at his side -> ON HIS HEAD (the panic) -> (shot 4) the LEVER knob, then down with it
  const rest: P2 = [OF_SL[0] + 34, 700], head: P2 = [OF_HEAD[0] + 70, OF_HEAD[1] - 44];
  let palm = mixP(rest, head, pan), hand: HandK = pan > 0.5 ? "splay" : "rest", front = false;
  if (id === 4) {
    const knob = uOf(cam, M, leverKnobAt(id, t));
    // QA B14: the palm ON the knob
    const rel = rmp(f, 262, 8);
    palm = mixP(mixP(rest, [knob[0] - 2, knob[1] - 10], grab), rest, rel); hand = rel > 0.5 ? "rest" : grab > 0.6 ? "grip" : "open"; front = rel < 0.5;
  }
  const lw = ofWrist(SL, palm, 1);
  const L: OfArm = { wr: lw.wr, el: lw.el, hand, ex: hand === "grip" ? -0.4 : 0, front };
  const e: Expr = f < 104 ? "hum" : f < 125 ? "worry" : pan > 0.4 ? "scream" : f < 216 ? "worry" : grab < 0.5 ? "determined" : f < 248 ? "strain" : f < 262 ? "scream" : "worry";
  return {
    R, L, face: { e, shake: pan > 0.4 || (f >= 238 && f < 250) ? ph : 0, look: f >= 216 && f < 262 ? [0.7, 0.2] : [0, 0] }, lid: pan > 0.4 ? 0 : lid, light: lt, ph,
    sh, tilt: 0.04 * pan * (ph ? 1 : -1) - 0.15 * heave * (1 - rmp(f, 256, 10)), capUp: Math.max(pan, clunk), askew: 0.1 * pan,
    sweat: Math.max(pan, rmp(f, 230, 8) * (1 - rmp(f, 290, 20))), yell: Math.max(pan, clunk),
  };
};

// ================= THE BRAIN =================
const brainState = (id: number, t: number, lt: number): BrainS => {
  const f = F(t), H = hqAt(id, t);
  const eatK = rmp(f, 152, 10) * (1 - rmp(f, 212, 10));
  const up = pls(f, 174, 6, 8, 8), sliceK = rmp(f, 186, 3), toM = rmp(f, 192, 9);
  const knifeUp: P2 = [520, 300], knifeM: P2 = [BR_MOUTH[0] + 178, BR_MOUTH[1] + 72];
  return {
    light: lt, chomp: H.chomp, eat: H.eat, fork: mixP(BR_FORK_REST, BR_FORK_EAT, eatK), cube: H.eat > 0.05 ? !H.chomp : eatK < 0.3,
    knife: mixP(mixP(BR_KNIFE_REST, knifeUp, rmp(f, 176, 9)), knifeM, toM), slice: sliceK, sliceBite: f >= 201 ? 0.5 : 0,
    look: f < 150 ? [-0.6, 0.25] : up > 0.3 ? [0.1, -0.95] : [0, 0.1],
    sparkle: Math.max(up, 0.6 * pls(f, 158, 6, 40, 8)), top: blinkAt(t, 11), sway: 0.035 * Math.sin(f / 7) * eatK, crumbs: rmp(f, 165, 30),
  };
};

// ================= the stage =================
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), place = SHOTS[id - 1].place, ph = Math.floor(f / 2) % 2;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: 0, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  /** a FRONT card: the body card M projected onto the plane zF, shifted `shift` units sideways (reaching hands never meet its edge) */
  const front = (key: string, M: CardM, zF: number, shift: number, size: [number, number, number], draw: (p: Pen) => void) => {
    const Pj = project(cam, M.O, M.S, zF);
    if (!Pj) return;
    push(key, (p) => { p.g.save(); p.g.translate(-shift, 0); draw(p); p.g.restore(); }, [Pj.O[0] + shift * SU * Pj.S, Pj.O[1], Pj.O[2]], Pj.S, { size });
  };
  if (place === "cafe") {
    const O = beanAt(id, t);
    if (id === 1 || id === 9) {
      // ---- BEAN seated: body (lowered by DANGLE) + head card + both arms on a front card over the table ----
      const M: CardM = { O, S: BEAN_SC }, s = beanSeat(id, t, lt, cam, M), size = tierOf(id, t, cam, at(O, 0, 0.5, 0), 1.6);
      push(`beanB|seat`, (p) => { p.g.save(); p.g.translate(0, -DANGLE); hSeat(p, lt, 0); p.g.restore(); }, [O[0], O[1] - DANGLE * BU, O[2]], BEAN_SC, { size });
      const HW = beanW(O, SIT_HEAD), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(s.head)}`, view(BU, O, HEAD_S, HO, (p) => hHead(p, s.head, SIT_HEAD)), HO, HEAD_S, { size: tierOf(id, t, cam, HW, 1.0) });
      front(`beanF|${id}|${fkey([s.R, s.L, s.plateSand])}`, M, id === 1 ? ZF1 : ZF9, 150, size, (p) => {
        if (s.plateSand) drawSandwich(p.g, s.plateSand.u[0], s.plateSand.u[1], s.plateSand.w, -0.04, {});
        hArm(p, s.R); hArm(p, s.L);
      });
    } else if (id === 5) {
      // ---- THE PEAK: the rage body + the RAGE head card + the fists on a card in front (never fades: shot 5 = 324-361) ----
      const s = beanStand(id, t, lt), Mm = memeAt(id, t), size = tierOf(id, t, cam, at(O, 0, 1.0, 0), 2.0);
      push(`beanB|rage|${s.buzz}|${fkey([s.R, s.L])}`, (p) => { hStand(p, lt, s.stance, s.buzz); hArm(p, s.R); hArm(p, s.L); }, O, BEAN_SC, { size });
      const RW = beanW(O, RAGE_HEAD), RO: V3 = [RW[0], RW[1] - (975 - RAGE_CY) * SU * RAGE_S, O[2] + 0.035], rs = { light: lt, buzz: Mm.buzz, veins: Mm.veins, roar: q(Mm.roar, 20) };
      push(`beanRage|${fkey(rs)}`, view(BU, O, RAGE_S, RO, (p) => hRage(p, rs)), RO, RAGE_S, { size: tierOf(id, t, cam, RW, 1.3) });
    } else if (id === 6) {
      // ---- NO BEAR: BEAN standing, deadpan (fists still up -> lowered), the head card ----
      const s = beanStand(id, t, lt), size = tierOf(id, t, cam, at(O, 0, 1.0, 0), 2.0);
      push(`beanB|up|${fkey([s.R, s.L, s.stance])}`, (p) => { hStand(p, lt, s.stance, 0); hArm(p, s.R); hArm(p, s.L); }, O, BEAN_SC, { size });
      const HW = beanW(O, UP_HEAD), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(s.head)}`, view(BU, O, HEAD_S, HO, (p) => hHead(p, s.head, UP_HEAD)), HO, HEAD_S, { size: tierOf(id, t, cam, HW, 1.0) });
    }
    // ---- THE SLOTH WAITER (shots 6, 9): a slow continuous stride only while it moves ----
    if (id === 6 || id === 9) {
      const Sl = slothAt(id, t), sp = id === 6 ? Math.max(0, f - 400) / 40 : (f - 739) / 40;
      const ss = { light: lt, step: q(sp % 1, 40), plate: Sl.plate ? 1 : 0, dir: id === 6 ? 1 : -1, lid: q(0.55 + 0.45 * pls(f % 90, 40, 6, 4, 6), 10) };
      if (Sl.on) push(`sloth|${fkey(ss)}`, (p) => drawSloth(p, ss), slothWorld(id, t), SLOTH_SC, { cap: 1280 });
    }
    // ---- THE PARTNER (shot 9): body card + both arms (the doll, the pin, then the sandwich) on a front card ----
    if (id === 9) {
      const B = buttonAt(id, t), PO = folkO(PAL_AT, PAL_SC), M: CardM = { O: PO, S: PAL_SC };
      const snap = B.snap > 0.3, e: Expr = f >= 853 && f < 860 ? "snack" : B.bliss > 0.5 ? "bliss" : f >= 840 ? "yearn" : snap ? "furious" : "sulk";
      const fs: FolkS = {
        d: PAL_D, seated: true, prop: "", arms: "lap", face: { e, look: [-0.8, 0], shake: snap ? ph : 0 }, yawn: 0, ph, lid: B.bliss > 0.5 ? 0 : blinkAt(t, 13), light: lt,
        shift: -0.35, tilt: snap ? -0.05 : B.bliss > 0.5 ? q(0.06 * Math.sin(f / 9), 50) : 0, suck: 0, perk: 0,
        flush: q(Math.max(0.35 * (1 - B.bliss), B.snap), 10), cheeks: f >= 856 ? (B.chew ? 0.75 : 1) : 0, armsFn: () => undefined,
      };
      const size = tierOf(id, t, cam, at(PAL_AT, 0, 0.6, 0), 1.7);
      push(`pal|${fkey({ ...fs, d: 0 })}`, (p) => drawFolk(p, fs), PO, PAL_SC, { size });
      const [SR, SL] = folkSh(PAL_D, true), rP = palRHand(f), lP = palLHand(f);
      // QA-B #15: a BIG tiny-BEAN doll (0.3 m) in the inner hand, a 0.2 m pin with a big candy head in the raised outer hand
      const rU = uOf(cam, M, rP), lU = uOf(cam, M, lP), pinL = lenU(cam, M, lP, 0.2), dollH = lenU(cam, M, rP, 0.3);
      const jab = snap && ph ? 8 : 0;
      const ra = natReach(SR, rU, -1), la = natReach(SL, [lU[0] + jab * 0.3, lU[1] - jab], 1);
      const holdDoll = f < 808, holdPin = f < 812, sand = f >= HAND_F, bite = palBite(f), sw = lenU(cam, M, rP, SANDW_W);
      const pr = uOf(cam, M, PIN_REST), prL = lenU(cam, M, PIN_REST, 0.2), dd = uOf(cam, M, DOLL_DOWN), ddH = lenU(cam, M, DOLL_DOWN, 0.3);
      const rh: HandK = sand ? "grip" : f >= 836 ? "open" : holdDoll ? "grip" : "rest", lh: HandK = holdPin ? "grip" : "rest";
      // the pin points UP + toward BEAN from her raised fist (a tiny lance, its head well clear of her face)
      const pa = -1.75, pinTip: P2 = [la.palm[0] - Math.cos(pa) * pinL * 0.25, la.palm[1] - Math.sin(pa) * pinL * 0.25];
      const xs = [SR[0], SL[0], ra.el[0], la.el[0], ra.palm[0] - sw * 0.6, ra.palm[0] + sw * 0.6, la.palm[0] + 60, pinTip[0] + Math.cos(pa) * pinL - 40, pr[0] - prL, dd[0] - ddH * 0.6];
      const shf = Math.round(((Math.min(...xs) + Math.max(...xs)) / 2 - 300) / 10) * 10;
      front(`palF|${shf}|${fkey([ra, la, holdPin, holdDoll, sand, bite, pr, rh, snap])}`, M, ZFP, shf, size, (p) => {
        if (!holdPin) drawPin(p.g, pr[0] - prL * 0.5, pr[1], -0.08, prL, prL * 0.16);
        if (!holdDoll) local(p, dd[0], dd[1], -1.45, () => drawDoll(p.g, 0, 0, ddH, { who: "bean" }));
        if (holdPin) drawPin(p.g, pinTip[0], pinTip[1], pa, pinL, pinL * 0.16);
        farm(p, PAL_D.skin, PAL_D.top, SL, la.el, la.wr, lh, true, -0.3);
        farm(p, PAL_D.skin, PAL_D.top, SR, ra.el, ra.wr, rh, false, sand ? 0.6 : 0.3);
        if (holdDoll) drawDoll(p.g, ra.palm[0], ra.palm[1] - dollH * 0.42, dollH, { who: "bean", pins: 0, eep: snap ? 1 : 0 });
        if (sand) drawSandwich(p.g, ra.palm[0], ra.palm[1] - sw * 0.22, sw, SANDW_ROT, { bite });
      });
    }
  }
  if (place === "hq") {
    // ---- THE OFFICER: body card (+ the lever arm on a card just in front of the knob) ----
    const O = officerAt(t), M: CardM = { O, S: OFFICER_SC }, s = officerState(id, t, lt, cam, M), ek = fkey(s);
    const size = tierOf(id, t, cam, at(O, 0, 1.0, 0), 1.9);
    push(`officer|${ek}`, (p) => drawOfficer(p, s, "body"), O, OFFICER_SC, { size });
    if (s.L.front) front(`ofFront|${ek}`, M, leverKnobAt(id, t)[2] + 0.08, 200, size, (p) => drawOfficer(p, s, "front"));
    // ---- THE BRAIN ----
    const bs = brainState(id, t, lt);
    push(`brain|${fkey(bs)}`, (p) => drawBrain(p, bs), brainAt(t), BRAIN_SC, { size: tierOf(id, t, cam, at(BRAIN_AT, 0, 1.4, 0), 1.8) });
  }
  if (place === "lab") {
    const L = labAt(id, t);
    // ---- THE SCIENTIST (standing; both dolls in his hands until he hands / tosses them) ----
    {
      const SO = sciAt(f), sh = sciHands(f), M: CardM = { O: SO, S: SCI_SC }, [SR, SL] = folkSh(SCI_D, false);
      const rU = uOf(cam, M, sh.R), lU = uOf(cam, M, sh.L), dh = lenU(cam, M, sh.L, DOLL_H);
      const ra = natReach(SR, rU, -1), la = natReach(SL, lU, 1);
      const holdR = f < TOSS0, holdL = f < GIVE_F, e: Expr = f < 500 ? "proud" : f < 548 ? "beam" : f < 560 ? "grin" : "happy";
      const w = sciWalk(f), walking = w > 0 && w < 1, wph = Math.max(0, f - 560) / 3.5;
      const fs: FolkS = {
        d: SCI_D, seated: false, prop: "", arms: "lap", face: { e, look: f >= 560 ? [-0.7, 0] : [0.6, 0.1] }, yawn: 0, ph, lid: blinkAt(t, 17), light: lt,
        shift: f >= 560 ? -0.3 : 0.3, tilt: walking ? q(0.05 * Math.sin(wph * Math.PI), 20) : 0, suck: 0, perk: 0,
        // QA-B #7: each doll is drawn AFTER its arm, standing up out of a visible fist (the palm grips its legs)
        armsFn: (p) => {
          farm(p, SCI_D.skin, SCI_D.coat!, SR, ra.el, ra.wr, holdR ? "grip" : "open", false, 0.2);
          if (holdR) drawDoll(p.g, ra.palm[0], ra.palm[1] - dh * 0.42, dh, { who: "wife" });
          farm(p, SCI_D.skin, SCI_D.coat!, SL, la.el, la.wr, holdL ? "grip" : "open", true, -0.2);
          if (holdL) drawDoll(p.g, la.palm[0], la.palm[1] - dh * 0.42, dh, { who: "husb" });
          // QA-B #10: just after the hand-over the wife's doll is ALSO drawn here (the same lens position as on her own card), so
          // his letting-go hand (this card is nearer the lens) never covers it on "doll" (559)
          if (f >= GIVE_F && f < 563) { const wd = coupleHands(0, f).doll, wu = uOf(cam, M, wd), wh = lenU(cam, M, wd, DOLL_H); drawDoll(p.g, wu[0], wu[1] - wh * 0.42, wh, { who: "husb" }); }
        },
      };
      push(`sci|${f >= GIVE_F && f < 563 ? f : 0}|${fkey({ ...fs, d: 0, ra, la, holdR, holdL })}`, (p) => drawFolk(p, fs), SO, SCI_SC, { cap: 1280 });
      const tp = tossAt(f);
      if (tp) {
        const TS = DOLL_H / (280 * SU), spin = (f - TOSS0) * 0.9;
        push(`toss|${f}`, (p) => local(p, 300, 500, spin, () => drawDoll(p.g, 0, 0, 280, { who: "wife", eep: 1 })), [tp[0], tp[1] - 475 * SU * TS, tp[2]], TS, { cap: 800 });
      }
    }
    // ---- THE COUPLE (seated; the doll + pin arms on a front card in front of the cushion) ----
    for (const i of [0, 1]) {
      const D = i === 0 ? WIFE_D : HUSB_D, seat = i === 0 ? WIFE_AT : HUSB_AT, sd = i === 0 ? -1 : 1, FO = folkO(seat, COUPLE_SC), M: CardM = { O: FO, S: COUPLE_SC };
      const hd = coupleHands(i, f), hunger = L.hunger, pins = L.pinsIn(i), stab = L.stab;
      const e: Expr = f < 520 ? "curious" : f < 538 ? "hi" : f < 574 ? "happy" : f < 598 ? "laugh" : f < 645 ? "smirk" : f < 649 ? "curious" : hunger < 0.45 ? "worry" : L.growl > 0.5 ? "ouch" : f < 694 ? "glare" : "furious";
      const fs: FolkS = {
        d: D, seated: true, prop: "", arms: "lap", face: { e, look: f >= 574 && f < 598 ? [-sd * 0.8, 0] : f >= 694 ? [-sd * 0.3, 0.7] : [-sd * 0.4, 0], shake: f >= 694 && f < 726 ? stab : 0 },
        yawn: 0, ph, lid: f >= 645 && f < 648 ? 1 : blinkAt(t, 19 + i), light: lt, shift: -sd * 0.3, tilt: 0, suck: 0, perk: 0, flush: q(hunger * 0.9, 10), armsFn: () => undefined,
      };
      const size = tierOf(id, t, cam, at(seat, 0, 0.5, 0), 1.7);
      const [SR, SL] = folkSh(D, true), shDoll = sd < 0 ? SR : SL, shPin = sd < 0 ? SL : SR;
      // the doll stands up OUT of the fist (the palm grips its legs: QA-B #1), drawn AFTER the arm so no hand covers it
      const dU = uOf(cam, M, hd.doll), dh = lenU(cam, M, hd.doll, DOLL_H), dollC: P2 = [dU[0], dU[1] - dh * 0.42];
      // the JAB: only the pin hand darts in from the doll's INNER side (frame pairs) while the pins go in: a "boop" at its middle
      const pinPose = uOf(cam, M, hd.pin), jab = f >= 694 && f < 726 && stab;
      const pinTarget: P2 = jab ? [pinPose[0] + sd * dh * 0.12, pinPose[1]] : pinPose;
      const da = natReach(shDoll, dU, sd), pa = natReach(shPin, pinTarget, -sd);
      const pinLen = lenU(cam, M, hd.pin, 0.12), eep = q(L.eep, 10), waving = f >= 518 && f < 536;
      // the pin points AT the doll: level, its candy head toward the pin hand's own side (QA-B #1: never up at a chin)
      const aim = f >= 688 ? (sd < 0 ? -0.25 : Math.PI + 0.25) : sd < 0 ? -0.8 : -2.34;
      const tipX = f >= 688 ? pa.palm[0] - Math.cos(aim) * pinLen * 0.55 : pa.palm[0] + sd * pinLen * 0.45;
      const tipY = f >= 688 ? pa.palm[1] - Math.sin(aim) * pinLen * 0.55 - 10 : pa.palm[1] + pinLen * 0.55;
      // QA-B #3: the front card follows its arms (a sideways shift centred on everything drawn), so no reach meets its edge
      const xs = [shDoll[0], shPin[0], da.el[0], pa.el[0], da.palm[0], pa.palm[0], tipX, dollC[0] - dh * 0.6, dollC[0] + dh * 0.6];
      const shf = Math.round(((Math.min(...xs) + Math.max(...xs)) / 2 - 300) / 10) * 10;
      // QA-B #13: until 671 (hand up at chest height) the RESTING pin arm is drawn on the BODY card, so the cushion (in front of the couple)
      // covers it as it should (the C7dolls parallax puts the cushion over the wife's side): no arm in front of / into it
      const pinOnBody = f < 671;
      fs.armsFn = pinOnBody ? (p) => farm(p, D.skin, D.top, shPin, pa.el, pa.wr, "rest", sd < 0, -sd * 0.4, 0.38, 30, true) : () => undefined;
      push(`cpl${i}|${pinOnBody ? fkey(pa) : ""}|${fkey({ ...fs, d: 0 })}`, (p) => drawFolk(p, fs), FO, COUPLE_SC, { size });
      front(`cplF${i}|${shf}|${pinOnBody ? 1 : 0}|${fkey([da, pa, hd.dollIn, hd.pinIn, pins, eep, waving, aim])}`, M, -0.15 + 0.01 * i, shf, size, (p) => {
        farm(p, D.skin, D.top, shDoll, da.el, da.wr, hd.dollIn ? "grip" : waving ? "open" : "rest", sd > 0, sd * 0.3, 0.38, 30, true);
        if (hd.dollIn) drawDoll(p.g, dollC[0], dollC[1], dh, { who: i === 0 ? "husb" : "wife", pins, eep });
        if (hd.pinIn) drawPin(p.g, tipX, tipY, aim, pinLen, pinLen * 0.2, i === 0 ? "#e8241e" : "#ffd23a");
        if (!pinOnBody) farm(p, D.skin, D.top, shPin, pa.el, pa.wr, hd.pinIn ? "grip" : "rest", sd < 0, -sd * 0.4, 0.38, 30, true);
      });
    }
  }
  return out;
};
