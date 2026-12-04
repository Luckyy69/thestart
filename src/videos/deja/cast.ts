// OWNER: agent c (cast + fx). Every CHARACTER card for "Deja Vu" (Canvas2D cards, ink outlines). Drawings: cast_hb.ts (BEAN's head:
// drawEyeFace eyes, continuous lids + brows, cross-faded mouths; hStand + hArm (the striped tee arm)), cast_dj.ts (BEAN's WALK legs,
// THE OVER-CONFIDENT MEME head, the folk accessories: grandpa's flat cap + stick, the scientist's goggles + clicker, the clerk's
// half-moons + pencil + index cards, the NEW MOMENT's name tag, the fact-checker's round specs + THE MAGNIFIER with his giant eye),
// cast_folk.ts (the NEW MOMENT, the CLERK, the SCIENTIST, the VOLUNTEER, GRANDPA: armsFn / frontFn hooks + the walk stride),
// cast_officer.ts (THE OFFICER + his MUG), cast_editor.ts (THE FACT-CHECKER: the editor's visor + sleeve garters + his STAMP).
// All pure functions of (id, t) keyed off story.ts state. Expressions land 0-3 frames before their word.
// CARDS: BEAN = a body card + an ARMS card 3 mm in front (shifted sideways so no hand meets a canvas edge) + a sharper HEAD card 3.5
// cm in front (THE PEAK: the bigger MEME head card + the JABBING arm on its own card in front of it). Keys start "bean". HELD PROPS
// ARE DRAWN IN THE HAND, on the same card as the hand; a prop that is put down is drawn in exactly the pose it had in the hand at
// that frame (no pops). Arms: every pose is an explicit (elbow, palm) key cross-faded along a path (>= 4-8 frames) or a fixed-side
// 2-bone solve: no elbow flips; two-drawing alternations move ONE small part.
// The FACT-CHECKER's arms + the ticket + the magnifier + the stamp go on a FRONT card projected (from the lens) onto a plane in front
// of the desk, so his hands land ON the desk / the tray / the ticket (central projection: the drawing looks identical from the lens).
import { Pen, INK } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  STREET, HQ, LAB, FRONT, V3, FPS, SHOTS, camAt, BEAN_L, BEAN9_L, OFFICER_L, OFFICER5_L, CLERK_L, CLERK5_L, SCI_L, FC_L, STOOL_Y,
  ARCHDOOR_L, NEWMO_L, GPA_WALK, INTRAY_L, STAMPPAD_L, FCDESK_Y, PAVE_Y, smooth, keys, clamp01,
  streetAt, hqAt, memeAt, labAt, frontAt, newmoAt,
} from "./story";
import { hHead, hStand, hArm, headDefaults, ArmS, UP_HEAD, SH_R, SH_L, HeadS, Mouth } from "./cast_hb";
import { SKIN_B, TEE, STRIPE } from "./cast_bean";
import { djWalk, hMeme, MEME_HEAD, flatCap, goggles, halfMoon, roundSpecs, nameTag, clicker, indexCards, walkStick, magnifier, thumbUpAn } from "./cast_dj";
import { drawFolk, FolkDef, FolkS, FolkArmK, FOLK_SEAT_Y, farm } from "./cast_folk";
import { drawOfficer, OfS, OfArm } from "./cast_officer";
import { drawEditor, EdS, EdArm, ED_HEAD, ED_A, ED_SR, ED_SL, ED_PALM, ED_L1, ED_L2, stamp } from "./cast_editor";
import { P2, Expr, FaceS, mixP, starPts, rgba, local, limb, rrect } from "./cast_kit";
const WHITE_C = "#ffffff";
import { drawerHandle, bedEnd, BTN_AT } from "./body";
import { drawTicket } from "./fx_port";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: unknown) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : typeof v === "function" ? undefined : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const pls = (f: number, f0: number, up: number, hold: number, dn: number) => rmp(f, f0, up) * (1 - rmp(f, f0 + up + hold, dn));

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN: beanAt(id, t) = his SOLES: shot 1 walking round the corner (story streetAt.bean), shot 4 THE PEAK on BEAN_L, shot 9 on
 *  BEAN9_L. BEAN appears ONLY on the street (shots 1, 4, 9). */
export const BEAN_SC = 0.95;
export const beanAt = (id: number, t: number): V3 => {
  // QA fix: the soles stand ON the raised flagstone pavement (story PAVE_Y), never buried in it
  if (id === 1) return at(STREET, ...streetAt(id, t).bean.map((v, i) => (i === 1 ? v + PAVE_Y : v)) as V3);
  if (id === 9) return at(STREET, BEAN9_L[0], BEAN9_L[1] + PAVE_Y, BEAN9_L[2]);
  return at(STREET, BEAN_L[0], BEAN_L[1] + PAVE_Y, BEAN_L[2]);
};
/** THE OFFICER (shots 2, 3 (one HQ timeline), 5): Brain HQ's duty officer (cast_officer: the peaked cap, the hi-vis sash, the MUG):
 *  at OFFICER_L by the console: he lifts his mug for a sip, the mug arm's ELBOW swings out onto the SEEN IT! button (body BTN_AT.seen,
 *  57: hqAt.elbow), "oops"; shot 5 sheepish in the archive doorway at OFFICER5_L (neck rub). Head centre ~1.42 m. */
export const OFFICER_SC = 1.3;
export const officerAt = (id: number): V3 => at(HQ, ...(id === 5 ? OFFICER5_L : OFFICER_L));
/** THE NEW MOMENT (shots 3 + 5): a fresh shiny bean, crisp new shirt, a big red "HELLO, I'M NEW" name tag; soles story newmoAt (he
 *  steps out from behind the doorway's jamb 100-114 first) */
export const NEWMO_SC = 0.95;
/** THE CLERK (shots 3, 5: cardigan, half-moon glasses, a pencil behind the ear): shot 3 on his tall stool (in front of props' stool
 *  by CLERK_DZ) reading index cards, JUMPS down + yells, pointing (lands CLERK_JUMP from the stool); shot 5 at CLERK5_L, his palm ON
 *  body drawerHandle (222-248), then deadpan */
export const CLERK_SC = 0.95;
export const clerkAt = (id: number): V3 => at(HQ, ...(id === 5 ? CLERK5_L : CLERK_L));
const CLERK_DZ = 0.2, CLERK_JUMP: V3 = [-0.34, 0, 0.32];
/** THE SCIENTIST (shots 6, 7: lab coat, goggles up on the forehead, a chunky CLICKER): at SCI_L; talks, clicks on "trigger", aims
 *  the clicker at the board as the cards pop, shakes his head at "SLEEP", yanks the CEILING PULL-CORD (CORD_AT) at the turn */
export const SCI_SC = 0.98;
export const SCI_AT: V3 = at(LAB, ...SCI_L);
/** the blinds' pull cord the scientist yanks (fx draws it: from a ceiling pulley down to its toggle at CORD_AT, pulled down by
 *  cordPull(f) m). CONTRACT NOTE: body's cord at the window's edge is ~2.6 m from SCI_L (out of his reach + out of C6sleep) */
// QA fix: the cord drops near the back wall (z LAB_BACK + 0.15) from a pulley on a ceiling run that goes along the back + side wall
// junctions to the blinds' headrail (body_lab): it is attached to something, and its top stays clear of the watermark corner
export const CORD_AT: V3 = at(LAB, SCI_L[0] + 0.44, 1.5, -2.45);
export const cordPull = (f: number) => 0.2 * pls(f, 427, 5, 3, 6);
/** the cord's spring roller takes the toggle up to the ceiling pulley once it is let go (444-456: out of the scan shots) */
export const cordUp = (f: number) => 1.5 * rmp(f, 441, 9);   // QA-B: retracts fully into the ceiling (no stub hanging by the watermark after 450)   // QA fix: up + out of the scan screen's picture before it lights (444+)
/** THE VOLUNTEER (shots 6, 7: a comfy hoodie, headphones round the neck) sitting on the scanner bed's end (body bedEnd); lies back
 *  (447-459) and slides in with the bed */
export const VOL_SC = 0.92;
/** THE FACT-CHECKER (shot 8: the editor's green visor + sleeve garters + round glasses; behind the desk at FC_L) */
export const FC_SC = 1.32;
export const FC_AT: V3 = at(FRONT, ...FC_L);
/** GRANDPA (shot 9: white tufts, round glasses, a moustache, a rust cardigan, a tweed FLAT CAP, a walking stick): strolls along
 *  story GPA_WALK, humming; tips his cap (streetAt.cap 840-857) */
export const GPA_SC = 0.93;

// ---- units ----
const BU = SU * BEAN_SC, HEAD_S = 0.5, HEAD_CY = 640, MEME_S = 0.66, MEME_CY = 600;
const beanW = (O: V3, P: P2): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];

// ---------------- the folk designs ----------------
const NEWMO_D: FolkDef = { seed: 141, skin: "#ffe2c8", hair: "kid", hairCol: "#ffc83a", top: "#2ec8c0", bottom: "#4a5ad8", shoe: "#ffffff", a: 100, build: 0.95, hy: 330, collar: "#ffffff" };
const CLERK_D: FolkDef = { seed: 149, skin: "#f0c8a8", hair: "part", hairCol: "#b8b0b8", top: "#e8e0cc", bottom: "#4a4a5a", shoe: "#3a2a22", a: 98, build: 1.06, hy: 330, cardigan: "#9a7a3a", collar: "#f4f0e0" };
const SCI_D: FolkDef = { seed: 157, skin: "#c98a5e", hair: "buzz", hairCol: "#2a1a12", top: "#8ac8f0", bottom: "#3a3e52", shoe: "#2a2a30", a: 100, build: 1.0, hy: 330, coat: "#fbfbff", tie: "#e8402a", collar: "#ffffff" };
const VOL_D: FolkDef = { seed: 163, skin: "#ffd6bc", hair: "bob", hairCol: "#5a2a1a", top: "#ff8a3a", bottom: "#4a5a7a", shoe: "#ffffff", a: 98, build: 0.95, hy: 330, headphones: "#3a3a46" };
const GPA_D: FolkDef = { seed: 171, skin: "#ffe0cc", hair: "bald", hairCol: "#f4f4f8", top: "#f4f0e0", bottom: "#5a5048", shoe: "#4a2a1a", a: 98, build: 1.02, hy: 335, glasses: "round", moustache: "#f4f4f8", cardigan: "#c8643a", collar: "#f4f0e0" };
/** a seated folk card's origin for a SEAT point (the seat line FOLK_SEAT_Y on it) */
const folkO = (seat: V3, sc: number): V3 => [seat[0], seat[1] - (975 - FOLK_SEAT_Y) * SU * sc, seat[2]];
/** the folk standing head centre (units) */
const FOLK_HEAD_Y = 300;
const folkSh = (d: FolkDef, seated: boolean): { SR: P2; SL: P2 } => {
  const HY = seated ? d.hy : 300, shY = HY + 0.9 * d.a + 52, RX = 110 * d.build;
  return { SR: [300 - (RX - 16), shY], SL: [300 + (RX - 16), shY] };
};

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
type CardM = { O: V3; S: number };
const onPlane = (cam: CamInfo, P: V3, zPlane: number): V3 => {
  const c: V3 = [cam.pos.x, cam.pos.y, cam.pos.z], dz = P[2] - c[2];
  if (Math.abs(dz) < 1e-6) return P;
  const u = (zPlane - c[2]) / dz;
  return [c[0] + (P[0] - c[0]) * u, c[1] + (P[1] - c[1]) * u, zPlane];
};
/** a world point in a (yaw 0) card's units, as the lens sees it */
const uOf = (cam: CamInfo, M: CardM, P: V3): P2 => { const Q = onPlane(cam, P, M.O[2]), k = SU * M.S; return [300 + (Q[0] - M.O[0]) / k, 975 - (Q[1] - M.O[1]) / k]; };
/** a card's twin on the plane z = zF, scaled so it looks identical from the lens (null if the lens is too close) */
const project = (cam: CamInfo, O: V3, S: number, zF: number): { O: V3; S: number } | null => {
  const C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  if (C[2] - O[2] < 0.3 || C[2] - zF < 0.25) return null;
  const k = (zF - C[2]) / (O[2] - C[2]);
  return { O: [C[0] + (O[0] - C[0]) * k, C[1] + (O[1] - C[1]) * k, zF], S: S * k };
};
/** the elbow of a 2-bone arm on a FIXED side (sd), the wrist clamped to the reach */
const elbowOf = (sh: P2, wr: P2, l1: number, l2: number, sd: number): { el: P2; wr: P2 } => {
  const dx = wr[0] - sh[0], dy = wr[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.max(Math.abs(l1 - l2) + 4, Math.min(d0, l1 + l2 - 2)), ux = dx / d0, uy = dy / d0;
  const a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  return { el: [sh[0] + ux * a - uy * h * sd, sh[1] + uy * a + ux * h * sd], wr: [sh[0] + ux * d, sh[1] + uy * d] };
};
/** a FORESHORTENED arm for a reach toward / away from the lens (hands on a desk or a drawer in front): the elbow sits a little off
 *  the shoulder -> target line (bend 0.22 of the distance, on the side scored "down + out"), the target clamped to the reach L */
const softElbow = (sh: P2, P: P2, L: number, out: number): { el: P2; P: P2 } => {
  const dx = P[0] - sh[0], dy = P[1] - sh[1], d0 = Math.hypot(dx, dy) || 1, d = Math.min(d0, L), ux = dx / d0, uy = dy / d0;
  const Q: P2 = [sh[0] + ux * d, sh[1] + uy * d], b = 0.22 * d * Math.sqrt(Math.max(0, 1 - (d / L) ** 2)) + 6;
  const e1: P2 = [sh[0] + ux * d * 0.5 - uy * b, sh[1] + uy * d * 0.5 + ux * b], e2: P2 = [sh[0] + ux * d * 0.5 + uy * b, sh[1] + uy * d * 0.5 - ux * b];
  const sc = (e: P2) => e[1] + 0.6 * out * e[0];
  return { el: sc(e1) >= sc(e2) ? e1 : e2, P: Q };
};
/** an arm pose key: elbow + palm (or wrist) + hand */
type PK = { el: P2; gp: P2; hand: ArmS["hand"]; ex?: number; k?: number };
/** eased pose keys [frame, pose]: elbow + palm move together along the cross-fade (the hand kind switches at the midpoint) */
const poseAt = (f: number, K: [number, PK][]): PK => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) {
    const [fa, A] = K[i], [fb, B] = K[i + 1];
    if (f < fb) { const u = smooth((f - fa) / (fb - fa)); return { el: mixP(A.el, B.el, u), gp: mixP(A.gp, B.gp, u), hand: u < 0.5 ? A.hand : B.hand, ex: (A.ex ?? 0) + ((B.ex ?? 0) - (A.ex ?? 0)) * u, k: (A.k ?? 1) + ((B.k ?? 1) - (A.k ?? 1)) * u }; }
  }
  return K[K.length - 1][1];
};
/** a face sequence [frame, expr] with a short cross-fade (returns the face at f + the incoming one + its weight) */
const faceSeq = (f: number, seq: [number, Expr][], d = 4): { a: Expr; b?: Expr; k: number } => {
  let i = 0;
  while (i < seq.length - 1 && f >= seq[i + 1][0]) i++;
  if (i > 0 && f - seq[i][0] < d) return { a: seq[i - 1][1], b: seq[i][1], k: smooth((f - seq[i][0]) / d) };
  return { a: seq[i][1], k: 0 };
};
const exprAt = (f: number, seq: [number, Expr][]): Expr => { let i = 0; while (i < seq.length - 1 && f >= seq[i + 1][0]) i++; return seq[i][1]; };
/** a numeric face track for BEAN: [frame, lookX, lookY, browIn, browOut, top, bulge, asym, tilt] */
const beanTrack = (s: HeadS, f: number, K: number[][]) => {
  const [lx, ly, bi, bo, top, bu, as, tl] = keys(f, K);
  s.look = [lx, ly]; s.brow = [bi, bo]; s.top = top; s.bulge = bu; s.asym = as; s.tilt = tl;
};
const mouthSeq = (s: HeadS, f: number, seq: [number, Mouth][], d = 5) => {
  let i = 0;
  while (i < seq.length - 1 && f >= seq[i + 1][0]) i++;
  s.mouth = seq[i][1];
  if (i > 0) { const k = (f - seq[i][0]) / d; if (k < 1) { s.mouth = seq[i - 1][1]; s.mouthB = seq[i][1]; s.mouthK = smooth(k); } }
};

// ================= BEAN =================
const REST_R: PK = { el: [176, 566], gp: [196, 668], hand: "rest" };
const REST_L: PK = { el: [424, 566], gp: [404, 668], hand: "rest" };
/** shot 1: the walk (arms swing opposite the legs, all of it fading out as he stops) + the "huh, familiar" squint */
const walkPose = (id: number, t: number, lt: number) => {
  const f = F(t), S = streetAt(id, t), w = 1 - rmp(f, 14, 12), ph2 = S.step * Math.PI * 2;
  const h = headDefaults(lt, Math.floor(f / 2) % 2);
  beanTrack(h, f, [[0, -0.3, 0, -6, -6, 0, 0, 0, 0], [16, -0.3, 0, -6, -6, 0, 0, 0, 0], [25, 0.05, 0, -4, -4, 0, 0, 0, 0], [33, 0.3, -0.25, 6, -4, 0.34, 0, 12, 0.07]]);
  h.top = Math.max(h.top, f < 22 ? blinkAt(t, 3) : 0);
  mouthSeq(h, f, [[0, "smile"], [26, "tight"]]);
  const sw = w * Math.sin(ph2), fw = Math.max(0, sw), bk = Math.max(0, -sw), fw2 = bk, bk2 = fw;
  const R: PK = { el: [176 + 6 * fw, 566 - 6 * fw + 4 * bk], gp: [196 + 18 * fw - 6 * bk, 668 - 40 * fw + 10 * bk], hand: "rest", ex: 0.2 * fw };
  const L: PK = { el: [424 - 6 * fw2, 566 - 6 * fw2 + 4 * bk2], gp: [404 - 18 * fw2 + 6 * bk2, 668 - 40 * fw2 + 10 * bk2], hand: "rest", ex: -0.2 * fw2 };
  const bob = q(w * 6 * Math.abs(Math.sin(ph2)), 2);
  return { h, R, L, step: S.step, w, bob };
};
/** shot 9: the deja-vu frown, then THE DOUBLE TAKE (story take: -1 at grandpa, +1 back to the lens), baffled + a head scratch */
const duskPose = (id: number, t: number, lt: number) => {
  const f = F(t), S = streetAt(id, t), h = headDefaults(lt, Math.floor(f / 2) % 2);
  const tk = S.take, toG = Math.max(0, -tk), toC = Math.max(0, tk);
  const glance = 0.3 * rmp(f, 770, 10) * (1 - rmp(f, 788, 6));
  h.look = [0.85 * toG - 0.05 * toC + glance, 0.1 * toG];
  const big = rmp(f, 810, 4);
  h.bulge = 0.75 * big * (1 - 0.6 * rmp(f, 826, 10));
  h.brow = [-4 + 10 * (1 - rmp(f, 790, 6)) - 22 * big + 8 * S.baffled, -2 - 20 * big + 2 * S.baffled];
  h.asym = 16 * S.baffled;
  h.tilt = 0.06 * toG - 0.05 * toC + 0.05 * S.baffled;
  h.top = big > 0.05 ? 0 : Math.max(f < 790 ? 0.18 : 0, blinkAt(t, 9));
  mouthSeq(h, f, [[743, "tight"], [796, "ooh"], [806, "flat"], [812, "ooh"], [818, "squiggle"]]);
  // the screen-left hand comes up to SCRATCH his head (818-828), a small scratch on frame pairs; the other stays down
  const sc = Math.floor(f / 3) % 2;
  // QA-B: the hand travels up his side BEHIND the head card, onto the top of his hair (816-829); the elbow is SOLVED from the hand on a
  // fixed side (down when the arm is level, out when it is raised): the old el/gp lerp collapsed the forearm (the arm flew out
  // of the frame at 820-821) and swept the open palm over his eye (823)
  const [gx, gy] = keys(f, [[816, REST_R.gp[0], REST_R.gp[1]], [821, 178, 480], [825, 196, 340], [829, 204, 252]]);
  const gp: P2 = [gx, gy + (sc && f >= 829 ? 8 : 0)], ik = elbowOf(SH_R, gp, 112, 112, -1), bl = rmp(f, 816, 4);
  const R: PK = f < 816 ? REST_R : { el: mixP(REST_R.el, ik.el, bl), gp, hand: f < 819 ? "rest" : "open", ex: -0.5 * rmp(f, 818, 8) };
  return { h, R, L: REST_L, scratch: f >= 816 };
};

/** THE PEAK's jab at the lens (BEAN body units): the sleeve off the screen-right shoulder, a fist with its knuckles to camera, the
 *  index finger foreshortened straight at the lens (a big round fingertip + nail); jb (frame pair) = the thrust drawing */
const lensJab = (p: Pen, jb: number) => {
  const k = 1 + 0.08 * jb, C: P2 = [438 - 3 * jb, 552 - 5 * jb], R = 56 * k;
  limb(p, [SH_L, [SH_L[0] + 14, SH_L[1] + 30], [C[0] + 6, C[1] + 0.2 * R]], TEE, 64, 5);
  p.stroke([[SH_L[0] - 22, SH_L[1] + 28], [SH_L[0] + 40, SH_L[1] + 22]], 11, rgba(STRIPE, 0.9));
  // the fist: the back of the curled fingers (four knuckle bumps on top), the thumb across the front
  p.ell(C[0], C[1], 1.08 * R, 0.92 * R, SKIN_B, 5);
  for (let i = 1; i < 4; i++) { const x = C[0] + (-0.66 + 0.44 * i) * R; p.ell(x, C[1] - 0.6 * R, 0.25 * R, 0.21 * R, SKIN_B, 4); }
  for (let i = 1; i < 4; i++) { const x = C[0] + (-0.44 + 0.44 * (i - 1)) * R + 0.22 * R; p.stroke([[x, C[1] - 0.42 * R], [x - 0.02 * R, C[1] + 0.05 * R]], 4, rgba(INK, 0.7)); }
  p.poly(rrect(C[0] - 0.9 * R, C[1] + 0.22 * R, C[0] + 0.5 * R, C[1] + 0.68 * R, 0.22 * R), SKIN_B, 4.5);
  p.stroke([[C[0] + 0.2 * R, C[1] + 0.3 * R], [C[0] + 0.36 * R, C[1] + 0.3 * R]], 3, rgba(INK, 0.6));
  // THE INDEX FINGER aimed at the lens: a fat short tube from its knuckle out to a big round fingertip
  const B: P2 = [C[0] - 0.64 * R, C[1] - 0.52 * R], T: P2 = [C[0] - 0.98 * R - 6 * jb, C[1] - 0.9 * R - 6 * jb], r = 0.5 * R * (1 + 0.1 * jb);
  limb(p, [B, T], SKIN_B, 1.75 * r, 5);
  p.ell(T[0], T[1], r, 0.96 * r, SKIN_B, 5);
  p.ell(T[0] + 0.04 * r, T[1] - 0.22 * r, 0.52 * r, 0.44 * r, "#ffe2d6", 3.5);
  p.ell(T[0] - 0.1 * r, T[1] - 0.32 * r, 0.16 * r, 0.1 * r, rgba(WHITE_C, 0.8), 0);
  // thrust lines round the fingertip on the jab drawing
  if (jb) for (const an of [-2.4, -1.6, -0.8]) p.stroke([[T[0] + Math.cos(an) * r * 1.35, T[1] + Math.sin(an) * r * 1.35], [T[0] + Math.cos(an) * r * 1.85, T[1] + Math.sin(an) * r * 1.85]], 7, INK);
};

// ================= THE OFFICER =================
const OF_REST_R: OfArm = { wr: [258, 716], el: [208, 662], hand: "grip", ex: 0.1, mug: { tilt: 0, slosh: 0 } };
/** shots 2 + 3 (one timeline): the sip that becomes the elbow press; oops; sheepish; shot 5: the doorway neck rub */
const officerState = (id: number, t: number, lt: number, cam: CamInfo, M: CardM): OfS => {
  const f = F(t), H = hqAt(id, t), ph = Math.floor(f / 2) % 2, lid = blinkAt(t, 7);
  const restL: OfArm = { wr: [352, 726], el: [384, 650], hand: "rest", ex: -0.1 };
  if (id === 5) {
    const sp = H.sheep, rub = sp > 0.95 && Math.floor(f / 4) % 2 ? 5 : 0;
    const nk: OfArm = { wr: [238, 502 + rub], el: [186, 512], hand: "open", ex: 2.6 };   // QA fix: the elbow tucked in (was clipped by the frame edge)
    const R: OfArm = { wr: mixP(OF_REST_R.wr, nk.wr, sp), el: mixP(OF_REST_R.el!, nk.el!, sp), hand: sp > 0.5 ? "open" : "rest", ex: 0.1 + 2.5 * sp };
    const L: OfArm = { wr: [346, 716], el: [392, 662], hand: "grip", ex: -0.1, mug: { tilt: 0, slosh: 0 } };
    const e: Expr = f >= 274 ? "sheepish" : "worry";
    return { R, L, face: { e, look: e === "sheepish" ? [0.6, 0.3] : [0.8, -0.2] }, lid: e === "sheepish" ? 0 : lid, light: lt, ph, sh: 6 * sp, tilt: -0.06 * sp, capUp: 0, askew: -0.05, sweat: f >= 280 ? 1 : 0, yell: 0 };
  }
  // the SIP arm (screen-left, the mug hand): rest -> up to the mouth side (the elbow swings out) -> the elbow ON the button
  const btn = uOf(cam, M, BTN_AT.seen);
  // QA fix: the mug rides BESIDE his cheek (screen-left of the face, never over the nose / mouth), and drops to chest height
  // right after the press (60-66) so the "oops" face reads clean (62-74)
  const SIP: OfArm = { wr: [146, 548], el: [132, 628], hand: "grip", ex: 0.3, mug: { tilt: 0.28, slosh: 0 } };
  const ON: OfArm = { wr: [150, 544], el: [btn[0] + 4, btn[1] - 6], hand: "grip", ex: 0.3, mug: { tilt: 0.25, slosh: 0 } };
  const lean = H.lean, eb = H.elbow, low = pls(f, 59, 6, 7, 10);
  const lerpA = (A: OfArm, B: OfArm, u: number): OfArm => ({ ...A, wr: mixP(A.wr, B.wr, u), el: mixP(A.el!, B.el!, u), ex: A.ex + (B.ex - A.ex) * u, mug: { tilt: A.mug!.tilt + (B.mug!.tilt - A.mug!.tilt) * u, slosh: 0 } });
  let R = lerpA(OF_REST_R, SIP, lean);
  R = lerpA(R, ON, eb);
  R = { ...R, wr: mixP(R.wr, [R.el![0] + 52, R.el![1] + 46], low), ex: R.ex + (0.9 - R.ex) * low, mug: { tilt: R.mug!.tilt * (1 - low), slosh: 0 } };
  R.mug = { tilt: R.mug!.tilt, slosh: pls(f, 57, 2, 2, 6) };
  const jolt = pls(f, 57, 1, 2, 5);
  // the face: the sip (eyes shut, lips on the rim) -> the BOOP (eyes wide) -> oops at the button -> sheepish
  const e = exprAt(f, [[0, "calm"], [47, "sip"], [57, "startle"], [62, "uhoh"], [86, "sheepish"]]);
  const look: P2 = e === "uhoh" ? [-0.9, 0.5] : e === "startle" ? [-0.4, 0.2] : [0.3, 0.2];
  return { R, L: restL, face: { e, look }, lid: e === "sip" || e === "startle" || e === "uhoh" ? 0 : lid, light: lt, ph, sh: 7 * jolt, tilt: 0.03 * lean, capUp: 0.35 * jolt, askew: 0.12 * jolt, sweat: H.oops, yell: 0 };
};

// ================= THE NEW MOMENT =================
/** his soles: out from behind the doorway's jamb (100-114, inside the corridor), then story newmoAt (114-138) */
const newmoPos = (id: number, t: number): V3 => {
  const f = F(t);
  if (id === 3 && f < 114) { const u = clamp01((f - 92) / 22); return at(HQ, ARCHDOOR_L[0] + 0.75 * (1 - u), 0, ARCHDOOR_L[2] - 0.45); }
  const N = at(HQ, ...newmoAt(id, t));
  // shot 5 (hard cut, the wide): he stands 0.45 m further screen-right, so the officer's sheepish rub in the doorway stays clear
  return id === 5 ? at(N, 0.45, 0, 0) : N;
};
const NEWMO_PATH = 0.75 + Math.hypot(NEWMO_L[0] - ARCHDOOR_L[0], NEWMO_L[2] - ARCHDOOR_L[2] + 0.45);
const newmoWalk = (id: number, t: number) => {
  const f = F(t);
  if (id !== 3 || f < 92 || f >= 140) return { stride: 0, k: 0 };
  const side = 0.75 * clamp01((f - 92) / 22), kk = hqAt(id, t).newmo, d = f < 114 ? side : 0.75 + kk * (NEWMO_PATH - 0.75);
  const k = f < 114 ? 1 : Math.min(1, 1.6 * Math.sqrt(Math.max(0, 1 - kk)) * (kk > 0.6 ? (1 - kk) / 0.4 : 1));
  return { stride: (d / 0.62) % 1, k };
};

// ================= GRANDPA's stroll (stride from the distance walked along GPA_WALK) =================
const gpaDist = (f: number) => {
  let d = 0;
  const K = GPA_WALK;
  if (f <= K[0][0]) return 0;
  for (let i = 0; i < K.length - 1; i++) {
    const A = K[i], B = K[i + 1], L = Math.hypot(B[1] - A[1], B[3] - A[3]);
    if (f < B[0]) return d + L * ((f - A[0]) / (B[0] - A[0]));
    d += L;
  }
  return d;
};
const gpaWalk = (f: number) => {
  const d = gpaDist(f), v = gpaDist(f + 1) - gpaDist(f - 1);
  return { stride: (d / 0.58) % 1, k: Math.min(1, v / 0.04) };
};

// ================= the stage =================
export type Who = "bean" | "officer" | "newmo" | "clerk" | "sci" | "vol" | "fc" | "gpa";
/** the clerk's card origin + whether he is seated (shot 3: on the stool, the jump 166-173, landed) */
const clerkPose = (id: number, t: number): { O: V3; seated: boolean } => {
  const f = F(t), C = clerkAt(id);
  if (id === 5) return { O: C, seated: false };
  const seat = at(C, 0, STOOL_Y, CLERK_DZ);
  if (f < 169) {
    const up = 0.1 * rmp(f, 166, 3), sx = 0.5 * rmp(f, 166, 3);
    const O = folkO(seat, CLERK_SC);
    return { O: [O[0] + CLERK_JUMP[0] * sx, O[1] + up, O[2] + CLERK_JUMP[2] * sx], seated: true };
  }
  // standing: the soles 0.28 m up at 169 (the head where the seated one's was) dropping to the floor by 173
  const u = rmp(f, 169, 4), x = 0.5 + 0.5 * u, y = 0.28 * (1 - u) * (1 - u);
  return { O: [C[0] + CLERK_JUMP[0] * x, y, C[2] + CLERK_DZ + CLERK_JUMP[2] * x], seated: false };
};
/** grandpa's soles: story GPA_WALK as is (cam pass: CORNER_L moved to the built block at x 1.25: the walk is clear of it) */
const gpaAt = (id: number, t: number): V3 => at(STREET, streetAt(id, t).gpa[0], PAVE_Y, streetAt(id, t).gpa[2]);
/** the head centre of a character at (id, t) (for fx / lightfx placement) */
export const headAt = (id: number, t: number, who: Who = "bean"): V3 => {
  switch (who) {
    case "officer": return at(officerAt(id), 0, (975 - 471) * SU * OFFICER_SC, 0.02);
    case "newmo": return at(newmoPos(id, t), 0, (975 - FOLK_HEAD_Y) * SU * NEWMO_SC, 0.02);
    case "clerk": { const c = clerkPose(id, t); return at(c.O, 0, (975 - (c.seated ? CLERK_D.hy : FOLK_HEAD_Y)) * SU * CLERK_SC, 0.02); }
    case "sci": return at(SCI_AT, 0, (975 - FOLK_HEAD_Y) * SU * SCI_SC, 0.02);
    case "vol": { const O = folkO(bedEnd(id, t), VOL_SC); return at(O, 0, (975 - VOL_D.hy) * SU * VOL_SC, 0.02); }
    case "fc": return at(FC_AT, 0, (975 - ED_HEAD[1]) * SU * FC_SC, 0.02);
    case "gpa": return at(gpaAt(id, t), 0, (975 - FOLK_HEAD_Y) * SU * GPA_SC, 0.02);
    default: {
      const O = beanAt(id, t);
      if (id === 4) { const w = beanW(O, MEME_HEAD); return [w[0], w[1], O[2] + 0.035]; }
      const w = beanW(O, UP_HEAD); return [w[0], w[1], O[2] + 0.035];
    }
  }
};
/** where the fact-checker lays the SEEN IT! ticket on the desk for the STAMP (local to FRONT) */
const FC_TICKET_DESK: V3 = [0.1, FCDESK_Y, -0.86];   // QA-B: on the STAMP side (screen-centre, left of the magnifier stand): the slam is a straight drop, no cross-body jump
/** a hand point for fx / props / body (world): "officer" = his ELBOW on the SEEN IT! button 54-72 (shot 2), else his mug;
 *  "clerk" = his palm ON the drawer handle (shot 5) / his pointing hand (shot 3 yell); "sci" = the clicker; "fc" = the ticket on the
 *  desk (636-660: the STAMP lands there at 646) / the thumbs-up fist (706+) / his ticket hand; "bean" = his pointing fingertip at
 *  the peak; "gpa" = his cap hand */
export const handAt = (id: number, t: number, who: Who = "bean"): V3 => {
  const f = F(t);
  if (who === "officer") return (id === 2 || id === 3) && f >= 54 && f < 72 ? BTN_AT.seen : at(officerAt(id), -0.15, 1.0, 0.1);
  if (who === "clerk") return id === 5 && f >= 222 && f < 248 ? drawerHandle(id, t) : at(clerkPose(id, t).O, -0.75, 1.35, 0.05);
  if (who === "sci") return at(SCI_AT, (166 - 300) * SU * SCI_SC, (975 - 448) * SU * SCI_SC, 0.08);   // the clicker (CLICK pose)
  if (who === "fc") {
    if (f >= 636 && f < 660) return [FRONT[0] + FC_TICKET_DESK[0], FCDESK_Y + 0.01, FRONT[2] + FC_TICKET_DESK[2]];
    if (f >= 700) return at(FC_AT, (215 - 300) * SU * FC_SC, (975 - 600) * SU * FC_SC, 0);   // QA-B: the lower thumbs-up fist             // the thumbs-up fist (body plane: fx moves it along the ray)
    return at(FC_AT, (266 - 300) * SU * FC_SC, (975 - 628) * SU * FC_SC, 0);                          // the held ticket (show)
  }
  if (who === "gpa") return at(headAt(id, t, "gpa"), 0.15, 0.25, 0.02);
  const O = beanAt(id, t);
  if (id === 4) return at(beanW(O, [440, 380]), 0, 0, 0.1);
  return at(beanW(O, [196, 668]), 0, 0, 0.01);
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), place = SHOTS[id - 1].place, f = F(t), ph = Math.floor(f / 2) % 2;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  /** a BEAN arms card: the body card's units, shifted sideways (10-unit steps) so every hand sits inside the canvas */
  const armsCard = (key: string, O: V3, arms: ArmS[], size: [number, number, number], dz = 0.003) => {
    const xs: number[] = [];
    for (const A of arms) xs.push(A.sh[0], A.el[0] - 40, A.el[0] + 40, A.gp[0] - 95 * (A.k ?? 1), A.gp[0] + 95 * (A.k ?? 1));
    const shf = Math.round(((Math.min(...xs) + Math.max(...xs)) / 2 - 300) / 10) * 10;
    push(`${key}|${shf}|${fkey(arms)}`, (p) => { p.g.save(); p.g.translate(-shf, 0); for (const A of arms) hArm(p, A); p.g.restore(); }, [O[0] + shf * BU, O[1], O[2] + dz], BEAN_SC, { yaw: 0, size });
  };
  /** a folk card shifted sideways by shf units (the drawing moves -shf: a long reach stays inside the canvas); xk = the state
   *  the hooks read (part of the key) */
  const folkCard = (key: string, fs: FolkS, O: V3, S: number, shf: number, xk: unknown, o: { roll?: number; yaw?: number } = {}) =>
    push(`${key}|${shf}|${fkey({ ...fs, d: fs.d.seed })}|${fkey(xk)}`, (p) => { p.g.save(); p.g.translate(-shf, 0); drawFolk(p, fs); p.g.restore(); }, [O[0] + shf * SU * S, O[1], O[2]], S, { yaw: o.yaw ?? 0, roll: o.roll, cap: 1280 });
  const folkS = (d: FolkDef, seated: boolean, face: FaceS, lid: number, o: Partial<FolkS> = {}): FolkS =>
    ({ d, seated, prop: "", arms: "lap", face, yawn: 0, ph, lid, light: lt, shift: 0, tilt: 0, suck: 0, perk: 0, ...o });

  // ---------------- BEAN (the street: shots 1, 4, 9) ----------------
  if (place === "street") {
    const O0 = beanAt(id, t), size = tierOf(id, t, cam, at(O0, 0, 1.0, 0), 2.0);
    if (id === 1) {
      const s = walkPose(id, t, lt), O: V3 = [O0[0], O0[1] + s.bob * BU, O0[2]], st = q(s.step, 40), w = q(s.w, 20);
      push(`beanB|walk|${st}|${w}`, (p) => djWalk(p, lt, st, w), O, BEAN_SC, { yaw: 0, size });
      armsCard(`beanA|walk`, O, [{ sh: SH_R, ...s.R, ex: s.R.ex ?? 0, mirror: false }, { sh: SH_L, ...s.L, ex: s.L.ex ?? 0, mirror: true }], size);
      const HW = beanW(O, UP_HEAD), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(s.h)}`, view(BU, O, HEAD_S, HO, (p) => hHead(p, s.h, UP_HEAD)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.2) });
    } else if (id === 4) {
      // THE PEAK: THE OVER-CONFIDENT MEME (fully on at 186, held to the hard cut at 224: never fades)
      const M = memeAt(id, t), O = O0, jb = M.jab;
      push(`beanB|meme`, (p) => hStand(p, lt, 0.15, 0), O, BEAN_SC, { yaw: 0, size });
      // the screen-left fist ON HIS HIP, elbow out
      armsCard(`beanA|hip`, O, [{ sh: SH_R, el: [128, 586], gp: [206, 640], hand: "fist", ex: 2.2, mirror: false }], size);
      // THE JAB: the screen-right arm thrust at the lens, a BIG forced-perspective hand (only the forearm + finger move on the jab)
      // QA fix: a BIG foreshortened fist at centre-right below the chin, the index finger aimed straight down the lens (fingertip +
      // nail to camera, knuckles visible), the arm hidden behind it; the jab pair only thrusts the hand a touch nearer (scale + nudge)
      push(`beanA|jab|${jb}`, (p) => lensJab(p, jb), [O[0], O[1], O[2] + 0.06], BEAN_SC, { yaw: 0, size });
      const DW = beanW(O, MEME_HEAD), DO: V3 = [DW[0], DW[1] - (975 - MEME_CY) * SU * MEME_S, O[2] + 0.035];
      const ms = { light: lt, sparkle: M.sparkle, jab: jb };
      push(`beanMeme|${fkey(ms)}`, view(BU, O, MEME_S, DO, (p) => hMeme(p, ms)), DO, MEME_S, { yaw: 0, size: tierOf(id, t, cam, DW, 1.5) });
    } else {
      const s = duskPose(id, t, lt), O = O0;
      push(`beanB|dusk`, (p) => hStand(p, lt, 0, 0), O, BEAN_SC, { yaw: 0, size });
      const R: ArmS = { sh: SH_R, ...s.R, ex: s.R.ex ?? 0, mirror: false }, L: ArmS = { sh: SH_L, ...s.L, ex: s.L.ex ?? 0, mirror: true };
      armsCard(`beanA|dusk`, O, [L], size);
      // the scratching arm goes IN FRONT of the head card (its hand on the hair); at rest (before 816) it is clear of the head
      armsCard(`beanA|duskR`, O, [R], size, 0.003);   // QA-B: always BEHIND the head card (the palm crossed his eye at 823; BEAN stands too near the frame edge to go round the head)
      const HW = beanW(O, UP_HEAD), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(s.h)}`, view(BU, O, HEAD_S, HO, (p) => hHead(p, s.h, UP_HEAD)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 1.2) });
      // ---- GRANDPA: strolls round the corner, humming; tips his cap ----
      const G = gpaAt(id, t), gw = gpaWalk(f), cap = streetAt(id, t).cap, d = GPA_D, a = d.a;
      const lift = gw.k * Math.max(0, Math.sin(gw.stride * Math.PI * 2));
      const { SL } = folkSh(d, false);
      // the cap hand (screen-right): at his side; up to the cap's brim 831-839, lifts it on story cap, back down 858-866
      const reach = rmp(f, 831, 8) * (1 - rmp(f, 858, 8));
      const swing = 10 * gw.k * Math.sin(gw.stride * Math.PI * 2);
      const restW: P2 = [SL[0] + 10, SL[1] + 214 + swing];
      const cx = 0.35 * a * cap, cy = -0.75 * a * cap;
      const brim: P2 = [300 + 0.95 * a + cx * 1.1, FOLK_HEAD_Y - 0.5 * a + cy];
      // QA-B: the hand arcs OUT round the side (a quadratic path through a waypoint out + level with the chest) instead of a straight
      // lerp past the shoulder (the arm snapped into a horizontal bar off the frame at 858-866); the elbow on the DOWN + out side
      const mid: P2 = [SL[0] + 86, SL[1] + 70], r1 = 1 - reach;
      const capW: P2 = [r1 * r1 * restW[0] + 2 * reach * r1 * mid[0] + reach * reach * brim[0], r1 * r1 * restW[1] + 2 * reach * r1 * mid[1] + reach * reach * brim[1]];
      const capE = elbowOf(SL, capW, 112, 112, 1);
      const fsG = folkS(d, false, { e: f >= 836 && f < 862 ? "jolly" : "calm", look: [-0.3, 0.1] }, 0, {
        stride: gw.stride, strideK: gw.k,
        armsFn: (p: Pen, K: FolkArmK) => {
          // the stick hand (screen-left): the crook in the fist, the tip on the pavement beside his foot
          // QA-B: the stick hand close by his hip, the elbow bent OUTWARD (it folded in across his belly: a ">" boomerang)
          const gp: P2 = [K.SR[0] - 12, K.SR[1] + 236 - 10 * lift];
          walkStick(p, gp, [gp[0] - 30 + 30 * lift, 975 - 8 * lift]);
          const e1 = elbowOf(K.SR, gp, 150, 150, 1);
          K.arm(K.SR, e1.el, e1.wr, "grip", false, 0.2);
          // cam pass: the cap arm stays BEHIND the head card on the way up + down (it crossed his cheek at 852-862); the cap rides in front
          K.arm(K.SL, capE.el, capE.wr, reach > 0.6 ? "grip" : "rest", true, reach > 0.6 ? -0.9 : -0.15);
        },
        frontFn: (p: Pen) => {
          // the cap: on the head, or lifted off in his hand (never over his face); the lifting arm drawn here, over the head's edge
          local(p, cx, cy, 0.35 * cap, () => flatCap(p, a, lt));

        },
      });
      const OG: V3 = [G[0], G[1] + q(0.012 * gw.k * Math.abs(Math.sin(gw.stride * Math.PI * 2)), 500), G[2]];
      if (f >= 743) folkCard(`gpa`, fsG, OG, GPA_SC, 0, { lift: q(lift, 20), reach: q(reach, 20), cap: q(cap, 20), swing: q(swing, 4) });
    }
  }

  // ---------------- Brain HQ (shots 2, 3 one timeline; 5) ----------------
  if (place === "hq") {
    const H = hqAt(id, t);
    // ---- THE OFFICER ----
    {
      const O = officerAt(id), M: CardM = { O, S: OFFICER_SC };
      const s = officerState(id, t, lt, cam, M), size = tierOf(id, t, cam, at(O, 0, 1.2, 0), 2.6);
      push(`officer|${fkey(s)}`, (p) => drawOfficer(p, s, "body"), O, OFFICER_SC, { yaw: 0, size });
    }
    // ---- THE NEW MOMENT (from 100: out from behind the jamb) ----
    if ((id === 3 && f >= 92) || id === 5) {
      const N = newmoPos(id, t), wk = newmoWalk(id, t), d = NEWMO_D;
      const wave = id === 3 ? rmp(f, 133, 7) * (1 - rmp(f, 163, 8)) : 0, wv = H.wave;
      const startle = id === 3 ? rmp(f, 167, 3) : 0;
      const e: Expr = id === 5 ? (f >= 271 ? "sheepish" : "cautious") : startle > 0.5 ? "startle" : f >= 128 ? "hi" : "beam";
      const sw = 12 * wk.k * Math.sin(wk.stride * Math.PI * 2);
      const fsN = folkS(d, false, { e, look: id === 5 ? [0.5, -0.1] : startle > 0.5 ? [0.85, 0] : [0, 0] }, e === "hi" || e === "startle" ? 0 : blinkAt(t, 11), {
        stride: wk.stride, strideK: wk.k, tilt: startle * -0.05,
        armsFn: (p: Pen, K: FolkArmK) => {
          // crisp fold creases on the brand-new shirt + THE NAME TAG
          for (const dy of [-40, 40]) p.stroke([[K.tc[0] - 90, K.tc[1] + dy], [K.tc[0] + 90, K.tc[1] + dy]], 3, rgba("#1a8a84", 0.5));
          p.stroke([[K.tc[0] - 50, K.tc[1] - 120], [K.tc[0] - 50, K.tc[1] + 110]], 3, rgba("#1a8a84", 0.4));
          nameTag(p, [K.tc[0] + 4, K.tc[1] - 14], 214);   // QA fix: 9 % wider (the text fits)
          // screen-left arm: swings while he walks
          K.arm(K.SR, [K.SR[0] - 24, K.SR[1] + 110 + sw * 0.3], [K.SR[0] - 16 + sw, K.SR[1] + 214 - Math.abs(sw)], "rest", false, 0.15);
          // screen-right arm: swings, then the cheery "hi!" WAVE (up 133-140, the forearm rocks on frame pairs, down 163-171)
          const rest: PK = { el: [K.SL[0] + 24, K.SL[1] + 110 - sw * 0.3], gp: [K.SL[0] + 16 - sw, K.SL[1] + 214 - Math.abs(sw)], hand: "rest", ex: -0.15 };
          const up: PK = { el: [K.SL[0] + 120, K.SL[1] + 40], gp: [K.SL[0] + 150, K.SL[1] - 110], hand: "open", ex: 0 };
          const A = poseAt(wave, [[0, rest], [1, up]]);
          K.arm(K.SL, A.el, A.gp, A.hand, true, (A.ex ?? 0) + (wave > 0.9 ? (wv ? 0.32 : -0.12) : 0));
        },
        frontFn: (p: Pen) => { p.poly(starPts(-0.45 * d.a, -0.78 * d.a, ph ? 0.13 * d.a : 0.09 * d.a, 4, 0.22), rgba("#ffffff", 0.95), 0); },
      });
      const bob = q(0.01 * wk.k * Math.abs(Math.sin(wk.stride * Math.PI * 2)), 500);
      folkCard(`newmo`, fsN, [N[0], N[1] + bob, N[2]], NEWMO_SC, 0, { wave: q(wave, 20), wv, sw: q(sw, 4) });
    }
    // ---- THE CLERK ----
    {
      const c = clerkPose(id, t), d = CLERK_D;
      if (id !== 5 && c.seated) {
        // on the stool, head down over his index cards; looks up (156-162), launches (166-169)
        const lk = H.look, launch = rmp(f, 165, 3);
        const e: Expr = launch > 0.5 ? "scream" : lk > 0.5 ? "startle" : "read";
        const fsC = folkS(d, true, { e, look: lk > 0.5 ? [-0.6, -0.1] : [0, 0.4] }, e === "read" ? 0 : blinkAt(t, 5), {
          tilt: 0.06 * (1 - lk),
          armsFn: (p: Pen, K: FolkArmK) => {
            const cards: P2 = [300, K.tc[1] - 40 + lk * 40];
            K.arm(K.SR, [K.SR[0] - 18, K.SR[1] + 100], [cards[0] - 70, cards[1] + 20], "grip", false, 0.5);
            local(p, cards[0], cards[1], 0, () => indexCards(p, -0.05 + 0.1 * lk));
            K.arm(K.SL, [K.SL[0] + 18, K.SL[1] + 100], [cards[0] + 70, cards[1] + 20], "grip", true, -0.5);
          },
          frontFn: (p: Pen) => halfMoon(p, d.a),
        });
        folkCard(`clerk|seat`, fsC, c.O, CLERK_SC, 0, { lk: q(lk, 20) });
      } else if (id !== 5) {
        // THE YELL: standing, pointing hard at the new moment (screen-left), the other fist shaking; held to the cut
        const sh = f >= 172 ? Math.floor(f / 2) % 2 : 0, fu = q(smooth((f - 169) / 14), 20);
        const fsC = folkS(d, false, { e: "scream", look: [-0.7, 0], shake: sh }, 0, {
          tilt: -0.05 + (sh ? 0.015 : -0.015),
          armsFn: (p: Pen, K: FolkArmK) => {
            // QA fix: a big clear POINTING hand (was reading as a fist) + his index cards fly up out of his hand (no vanish at 169)
            farm(p, K.sk, K.sl, K.SR, [K.SR[0] - 128, K.SR[1] + 8], [K.SR[0] - 236, K.SR[1] - 26], "point", true, 0.08, 0.52);
            K.arm(K.SL, [K.SL[0] + 74, K.SL[1] + 30], [K.SL[0] + 60, K.SL[1] - 120 + (sh ? -8 : 0)], "fist", true, 0.1);
          },
          // the flying index cards ride IN FRONT of his head (front layer: head-relative units), up + off to screen-right
          frontFn: (p: Pen, K: FolkArmK) => { halfMoon(p, d.a); if (fu > 0.001) local(p, K.tc[0] + 150 * fu, K.tc[1] - 40 - 330 * fu, 0.9 * fu, () => indexCards(p, 0.2 + 0.5 * fu), 1 - 0.15 * fu); },
        });
        folkCard(`clerk|yell`, fsC, c.O, CLERK_SC, -130, { sh, fu });
      } else {
        // shot 5: the hand ON the drawer handle (the yank), peers in, deadpan at the lens, the eyes follow the moth up
        const O = c.O, M: CardM = { O, S: CLERK_SC };
        const hd = uOf(cam, M, drawerHandle(id, t)), hold = 1 - rmp(f, 248, 10);
        const { SR } = folkSh(d, false);
        const rest: P2 = [SR[0] - 16, SR[1] + 214];
        const target = mixP(rest, hd, hold * rmp(f, 214, 8));
        const e: Expr = f >= 240 ? "deadpan" : f >= 234 ? "curious" : "intent";
        const look: P2 = f >= 252 ? [-0.55, -0.75 * rmp(f, 252, 8)] : f >= 240 ? [0, 0] : [-0.8, 0.3];
        const gripped = hold > 0.5 && f >= 220;
        const fsC = folkS(d, false, { e, look }, f >= 240 && f < 252 ? blinkAt(t, 5) : 0, {
          tilt: f < 240 ? -0.06 : 0,
          armsFn: (p: Pen, K: FolkArmK) => {
            // QA fix: the elbow tucked down at his side, the forearm up to the handle, the wrist a palm back so the FIST closes ON the
            // handle (the old soft reach folded the wrist back past the elbow: an open palm floating beside the drawer)
            const el: P2 = [K.SR[0] - 8, K.SR[1] + 96], fd: P2 = [target[0] - el[0], target[1] - el[1]], fl = Math.max(70, Math.hypot(fd[0], fd[1]));
            K.arm(K.SR, el, [target[0] - (fd[0] / fl) * 46, target[1] - (fd[1] / fl) * 46], gripped ? "fist" : "rest", false, gripped ? 0 : 0.15);
            K.arm(K.SL, [K.SL[0] + 24, K.SL[1] + 110], [K.SL[0] + 14, K.SL[1] + 214], "rest", true, -0.15);
          },
          frontFn: (p: Pen) => halfMoon(p, d.a),
        });
        const reachX = Math.min(target[0] - 110, SR[0] - 60);
        folkCard(`clerk|drawer`, fsC, O, CLERK_SC, reachX < 0 ? Math.floor(reachX / 20) * 20 : 0, { tg: [Math.round(target[0]), Math.round(target[1])], gripped });
      }
    }
  }

  // ---------------- the lab (shots 6, 7: one timeline) ----------------
  if (place === "lab") {
    const L = labAt(id, t);
    // ---- THE SCIENTIST ----
    {
      const d = SCI_D, { SR, SL } = folkSh(d, false);
      // the clicker hand (screen-left): at his waist; raised + clicked on "trigger" (328-356); aimed at the board as the cards pop
      // (370-416: a click on each card)
      let cp = 0;
      for (const cf of [338, 381, 387, 393, 399, 405]) cp = Math.max(cp, pls(f, cf - 1, 1, 1, 2));
      const WAIST: PK = { el: [SR[0] - 20, SR[1] + 108], gp: [SR[0] + 10, SR[1] + 206], hand: "fist", ex: 0.3 };
      const CLICK: PK = { el: [SR[0] - 54, SR[1] + 90], gp: [SR[0] - 40, SR[1] + 6], hand: "fist", ex: 0.1 };
      // QA fix: aimed from the hip (waist height, below the board's lowest card): the fist never covers a word card
      const AIM: PK = { el: [SR[0] - 40, SR[1] + 112], gp: [SR[0] - 136, SR[1] + 176], hand: "fist", ex: -1.0 };
      const Rk = poseAt(f, [[326, WAIST], [336, CLICK], [346, CLICK], [356, WAIST], [370, WAIST], [380, AIM], [406, AIM], [416, WAIST]]);
      // the free hand (screen-right): talking gestures (a slow continuous sway), then up to the CORD toggle (419-427), the yank (427-
      // 441: the fist rides the toggle down + back up), released down to his side (441-453)
      const sway = 10 * Math.sin((f / 26) * Math.PI * 2) * (1 - rmp(f, 366, 8));
      const TALK: PK = { el: [SL[0] + 60, SL[1] + 100], gp: [SL[0] + 96 + sway, SL[1] + 30 - sway * 0.5], hand: "open", ex: -0.4 };
      const SIDE: PK = { el: [SL[0] + 24, SL[1] + 110], gp: [SL[0] + 14, SL[1] + 214], hand: "rest", ex: -0.15 };
      const M: CardM = { O: SCI_AT, S: SCI_SC };
      const cordK = (pull: number): PK => { const g = uOf(cam, M, at(CORD_AT, 0, -pull - 0.05, 0)); return { el: elbowOf(SL, g, 150, 150, 1).el, gp: g, hand: "fist", ex: 0 }; };
      let Lk = poseAt(f, [[308, TALK], [372, TALK], [384, SIDE], [419, SIDE], [427, cordK(0)]]);
      if (f >= 427 && f < 441) Lk = cordK(cordPull(f));
      if (f >= 441) Lk = poseAt(f, [[441, cordK(0)], [453, SIDE]]);
      const tk = L.talk;
      const e: Expr = f >= 433 ? (f >= 440 ? "curious" : "determined") : f >= 416 ? "tsk" : f >= 376 && f < 412 ? "intent" : f >= 308 && f < 372 ? (tk ? "talk" : "curious") : "calm";
      const shake = f >= 418 && f < 432 ? 0.07 * Math.sin(((f - 418) / 7) * Math.PI * 2) * L.shake : 0;
      const look: P2 = f >= 440 ? [0.6, -0.5] : f >= 416 ? [-0.6, -0.2] : f >= 376 && f < 412 ? [-0.8, -0.1] : [0.2, 0];
      const fsS = folkS(d, false, { e, look }, e === "calm" ? blinkAt(t, 17) : 0, {
        tilt: shake,
        armsFn: (p: Pen, K: FolkArmK) => {
          // the clicker IN the fist (behind the curled fingers)
          const ca = (Rk.ex ?? 0) + Math.atan2(Rk.gp[0] - Rk.el[0], -(Rk.gp[1] - Rk.el[1]));
          local(p, Rk.gp[0] + Math.sin(ca) * 30, Rk.gp[1] - Math.cos(ca) * 30, ca, () => clicker(p, cp), 1.0);
          K.arm(K.SR, Rk.el, Rk.gp, Rk.hand, false, Rk.ex ?? 0);
          K.arm(K.SL, Lk.el, Lk.gp, Lk.hand, true, Lk.ex ?? 0);
        },
        frontFn: (p: Pen) => goggles(p, d.a),
      });
      const shf = f >= 366 && f < 418 ? -60 : f >= 418 && f < 460 ? 60 : 0;
      folkCard(`sci`, fsS, SCI_AT, SCI_SC, shf, { R: Rk, L: Lk, cp: q(cp, 10) });
    }
    // ---- THE VOLUNTEER ----
    {
      const d = VOL_D, B = bedEnd(id, t), lie = rmp(f, 447, 12);
      const nod = f >= 381 && f < 412 ? 0.06 * Math.max(...[381, 387, 393, 399, 405].map((c) => pls(f, c, 2, 1, 3))) : 0.02 * Math.sin((f / 40) * Math.PI * 2);
      const sure = L.sure;
      const e: Expr = f >= 440 ? "relieved" : sure > 0.3 ? "proudPt" : f >= 376 && f < 410 ? "listen" : "calm";
      const PT: PK = { el: [-30, 70], gp: [-120, -40], hand: "point", ex: 0 };
      const LAP: PK = { el: [-34, 100], gp: [30, 190], hand: "rest", ex: -1.2 };
      // QA fix: the point comes down along a path over 14 frames (via a forward open hand), never a 3-frame snap
      const MID: PK = { el: [-56, 96], gp: [-96, 92], hand: "open", ex: -0.4 };
      const A = poseAt(f, [[404, LAP], [411, PT], [426, PT], [433, MID], [441, LAP]]);
      const fsV = folkS(d, true, { e, look: sure > 0.3 ? [-0.6, -0.3] : [0, 0] }, e === "calm" || e === "listen" ? blinkAt(t, 23) : 0, {
        tilt: nod,
        armsFn: (p: Pen, K: FolkArmK) => {
          K.arm(K.SR, [K.SR[0] + A.el[0], K.SR[1] + A.el[1]], [K.SR[0] + A.gp[0], K.SR[1] + A.gp[1]], A.hand, false, A.ex ?? 0);
          K.arm(K.SL, [K.SL[0] + 34, K.SL[1] + 100], [K.SL[0] - 30, K.SL[1] + 190], "rest", true, 1.2);
        },
      });
      // lying back (447-459): the card rolls about the SEAT point (clockwise: his head toward the bore), riding the bed in
      const roll = -1.42 * lie, hS = (975 - FOLK_SEAT_Y) * SU * VOL_SC;
      const seat: V3 = [B[0], B[1] + 0.13 * lie, B[2]];
      const yaw = Math.atan2(cam.pos.x - seat[0], cam.pos.z - seat[2]);
      const off: V3 = [-hS * Math.sin(roll) * Math.cos(yaw), hS * Math.cos(roll), hS * Math.sin(roll) * Math.sin(yaw)];
      const O: V3 = [seat[0] - off[0], seat[1] - off[1], seat[2] - off[2]];
      folkCard(`vol`, fsV, O, VOL_SC, 0, { A, lie: q(lie, 40) }, { roll, yaw });
    }
  }

  // ---------------- the fact-check office (shot 8) ----------------
  if (place === "front") {
    const s = fcState(id, t, lt, cam), O = FC_AT, size = tierOf(id, t, cam, at(O, 0, 1.2, 0), 2.6);
    push(`fc|${fkey(s.ed)}`, (p) => { drawEditor(p, s.ed, "body"); local(p, ED_HEAD[0], ED_HEAD[1] - s.ed.sh * 0.4, s.ed.tilt, () => roundSpecs(p, ED_A)); }, O, FC_SC, { yaw: 0, size });
    // the arms + the ticket + the magnifier + the stamp on the FRONT card (in front of the desk)
    const Pj = project(cam, O, FC_SC, FRONT[2] + FC_FRONT_Z);
    if (Pj) push(`fcFront|${fkey(s.key)}`, (p) => s.front(p), Pj.O, Pj.S, { yaw: 0, size });   // the twin: the same units, seen identically from the lens
  }
  return out;
};

// ================= THE FACT-CHECKER =================
/** the front card's plane (local z, FRONT): just in front of the desk's back half (desk-top points behind it project ABOVE the top) */
const FC_FRONT_Z = -0.62;
/** where his magnifier stands (in a little desk stand) + the ticket's grip offset from the palm (units) */
const FC_MAGSTAND: V3 = [0.27, FCDESK_Y, -1.0];   // QA-B: a touch in (the pad moved in)
const TOFF: P2 = [64, -26];   // QA-B: the fist holds the ticket's LEFT corner (it covered "SEE" / "ER")
const fcState = (id: number, t: number, lt: number, cam: CamInfo) => {
  const f = F(t), R = frontAt(id, t), ph = Math.floor(f / 2) % 2, O = FC_AT, M: CardM = { O, S: FC_SC };
  const U = (P: V3) => uOf(cam, M, P), W = (x: number, y: number, z: number): V3 => [FRONT[0] + x, y, FRONT[2] + z];
  const tray = U(W(INTRAY_L[0], FCDESK_Y + 0.04, INTRAY_L[2])), tdesk = U(W(FC_TICKET_DESK[0], FCDESK_Y + 0.01, FC_TICKET_DESK[2]));
  const pad = U(W(STAMPPAD_L[0], FCDESK_Y + 0.02, STAMPPAD_L[2])), stand = U(W(FC_MAGSTAND[0], FCDESK_Y, FC_MAGSTAND[2]));
  const edge = (x: number): P2 => { const e = U(W(x, FCDESK_Y + 0.01, -1.08)); return [e[0], e[1] - 25]; };   // QA-B: resting ON the desk top (the palms hung over its front)
  const a = ED_A, lensR = 0.4 * a, eyeC: P2 = [ED_HEAD[0] + 0.55 * a, ED_HEAD[1] - 0.12 * a], HA = -0.62, ML = 1.62 * lensR;
  const STAMP_DY = 72;   // the stamp's rubber face sits this far below the palm (cast_editor's stamp prop)
  // ---- the TICKET / STAMP hand (screen-left, R) ----
  const deskT: P2 = [tdesk[0], tdesk[1] - 6];
  const restR: PK = { el: [190, 660], gp: edge(-0.34), hand: "rest", ex: 0.3 };
  const trayK: PK = { el: [170, 690], gp: [tray[0] - TOFF[0], tray[1] - TOFF[1] * 0.4], hand: "grip", ex: 0 };
  const chinK: PK = { el: [190, 690], gp: [236, 648], hand: "grip", ex: 0.8 };
  const putK: PK = { el: [180, 690], gp: [deskT[0] - TOFF[0], deskT[1] - TOFF[1] * 0.4], hand: "grip", ex: 0 };
  const asideK: PK = { el: [170, 680], gp: edge(-0.24), hand: "rest", ex: 0.3 };   // QA-B: inside the frame (was cut at the left edge)
  const showK: PK = { el: [180, 680], gp: [204, 652], hand: "grip", ex: 0.8 };   // QA-B: a touch higher, the ticket centred on him, below the chin
  const thumbK: PK = { el: [198, 702], gp: [186, 640], hand: "thumb", ex: 0, k: 1.6 };   // QA-B: a DRAWN pose (el + WRIST): the sleeved upper arm down + out, the forearm up toward the lens, the fist at chest height
  const Rk = poseAt(f, [[586, restR], [587, restR], [592, trayK], [594, trayK], [604, chinK], [626, chinK], [634, putK], [637, putK], [643, asideK], [646, asideK],
    [652, putK], [654, putK], [666, showK], [690, showK], [699, putK], [701, putK], [708, thumbK]]);
  // the ticket: in the tray (props) until 593 -> in his hand 593-634 (lifting out of flat 593-599) -> flat on the desk 634-654 ->
  // in his hand for the SHOW 654-701 -> flat on the desk after
  const inHand = (f >= 593 && f < 634) || (f >= 654 && f < 701);
  // 0 = lying flat (squashed, exactly the desk drawing), 1 = upright: it lifts out of flat after each pick-up + lays back flat before each put-down
  const flatK = f < 627 ? rmp(f, 593, 6) : f < 654 ? 1 - rmp(f, 628, 6) : f < 693 ? rmp(f, 654, 6) : 1 - rmp(f, 694, 6);
  const big = f >= 654 ? 1 + 0.6 * rmp(f, 656, 10) * (1 - rmp(f, 690, 9)) : 1;   // QA-B: shown bigger (1.6)
  // ---- the MAGNIFIER + STAMP hand (screen-right, L) ----
  const standG: P2 = [stand[0], stand[1] - 8];
  const restL: PK = { el: [410, 660], gp: edge(0.4), hand: "rest", ex: -0.3 };
  const gripEye: P2 = [eyeC[0] - Math.sin(HA) * ML, eyeC[1] + Math.cos(HA) * ML];
  const standK: PK = { el: [430, 680], gp: standG, hand: "grip", ex: 0 };
  const magK: PK = { el: [450, 596], gp: gripEye, hand: "grip", ex: -0.3 };
  // QA-B: a waypoint beside his cheek, OUTSIDE the face: the lens arrives at the eye from the side (it crossed his mouth at 614)
  const cheekK: PK = { el: [470, 640], gp: [eyeC[0] + 100, eyeC[1] + 40 + ML], hand: "grip", ex: -0.15 };
  const padK: PK = { el: [430, 670], gp: [pad[0], pad[1] - STAMP_DY], hand: "grip", ex: 0 };
  const upK: PK = { el: [470, 640], gp: [440, 566], hand: "grip", ex: 0 };   // raised beside him, the stamp below the chin line + clear of the face
  const overK: PK = { el: [400, 620], gp: [deskT[0] + 8, deskT[1] - STAMP_DY - 45], hand: "grip", ex: 0 };   // QA-B: raised right ABOVE the ticket
  const slamK: PK = { el: [400, 650], gp: [deskT[0] + 8, deskT[1] - STAMP_DY], hand: "grip", ex: 0 };
  const Lk = poseAt(f, [[586, restL], [603, restL], [609, standK], [610, standK], [613, cheekK], [617, magK], [632, magK], [637, standK], [638, standK], [640, padK], [641, padK],
    [643, overK], [644, overK], [646, slamK], [650, slamK], [655, overK], [661, padK], [662, padK], [670, restL]]);   // QA-B: pad -> above the ticket (641-643) -> a straight drop (644-646)
  const magIn = f >= 610 && f < 637;
  const hAn = HA * (f < 624 ? rmp(f, 610, 7) : 1 - rmp(f, 632, 5));
  const stampIn = f >= 641 && f < 662;
  // ---- the face (cross-faded) ----
  const fs = faceSeq(f, [[586, "read"], [598, "intent"], [604, "suspect"], [627, "startle"], [638, "determined"], [652, "proud"], [702, "sly"]]);
  const look: P2 = f < 598 ? [-0.5, 0.7] : f < 627 ? [-0.25, 0.7] : f < 652 ? [-0.2, 0.6] : [0, 0];
  const lid = fs.a === "proud" || fs.a === "sly" ? blinkAt(t, 19) : 0;
  const jolt = pls(f, 646, 1, 2, 5);
  const armOf = (k: PK, sh: P2, out: number): EdArm => {
    // the palm target reached with a foreshortened arm (the desk is in FRONT of him: no chicken-wing elbows), the wrist ED_PALM back
    const S0 = softElbow(sh, k.gp, ED_L1 + ED_L2 + ED_PALM - 2, out), fd: P2 = [S0.P[0] - S0.el[0], S0.P[1] - S0.el[1]], fl = Math.hypot(fd[0], fd[1]) || 1;
    let w = { el: S0.el, wr: [S0.P[0] - (fd[0] / fl) * ED_PALM, S0.P[1] - (fd[1] / fl) * ED_PALM] as P2 };
    // QA-B: the THUMBS UP (701-708 on) blends to a full 2-bone arm (the sleeved upper arm down + out, the forearm up to the fist)
    const tk = out < 0 ? rmp(f, 701, 7) : 0;
    if (tk > 0) w = { el: mixP(w.el, k.el, tk), wr: mixP(w.wr, k.gp, tk) };
    let ex = k.ex ?? 0;
    if (k.hand === "thumb") ex = thumbUpAn(out > 0) - Math.atan2(w.wr[0] - w.el[0], -(w.wr[1] - w.el[1]));
    return { wr: w.wr, el: w.el, hand: k.hand, ex, front: true, hk: k.k };
  };
  const RA = armOf(Rk, ED_SR, -1), LA = armOf(Lk, ED_SL, 1);
  const ed: EdS = {
    R: RA, L: LA, face: { e: fs.a, look }, lid, light: lt, ph, visor: 0, askew: 0, sh: -6 * jolt, tilt: f >= 612 && f < 634 ? 0.04 : 0, walk: 0, step: 0, card: 0, cardC: [0, 0], sweat: 0, yawnK: 0,
    face2: undefined, fk: 0,   // hard expression swaps (a mid cross-fade reads as a ghosted double face)
  };
  const palmOf = (A: EdArm): P2 => { const an = Math.atan2(A.wr[0] - A.el![0], -(A.wr[1] - A.el![1])) + A.ex; return [A.wr[0] + Math.sin(an) * ED_PALM, A.wr[1] - Math.cos(an) * ED_PALM]; };   // as cast_editor armE (the hand turned by ex)
  const pr = palmOf(RA), pl = palmOf(LA);
  const tw = 92;
  const ticketC: P2 = inHand ? [pr[0] + TOFF[0] * big, pr[1] + TOFF[1] * big * (0.4 + 0.6 * flatK)] : deskT;
  const tRot = inHand ? -0.05 * flatK + 0.04 * (1 - flatK) : 0.04;
  const magC: P2 = magIn ? [pl[0] + Math.sin(hAn) * ML, pl[1] - Math.cos(hAn) * ML] : [standG[0], standG[1] - ML];
  const key = { R: RA, L: LA, inHand, fk: q(flatK, 20), big: q(big, 40), err: q(R.err, 10), magIn, hAn: q(hAn, 40), stampIn, catch: q(R.catch, 10), sh: q(ed.sh, 4), show: f >= 586 && f < 593 };
  const front = (p: Pen) => {
    const g = p.g;
    // the magnifier's little brass desk stand + the stamp standing on the pad (when not in his hands)
    p.ell(stand[0], stand[1], 26, 8, "#b8904a", 4);
    if (!stampIn) local(p, pad[0], pad[1], 0, () => stamp(p, 1), 1.5);
    // the ticket (behind the fingers that hold it): upright in the hand, squashed flat when lying on the desk
    if (f >= 593) { g.save(); g.translate(ticketC[0], ticketC[1]); g.scale(1, inHand ? 0.4 + 0.6 * flatK : 0.4); drawTicket(g, 0, 0, tw * big, tRot, { err: R.err }); g.restore(); }
    drawEditor(p, { ...ed, L: { ...LA, front: false } }, "front");
    // THE MAGNIFIER (in the stand, or IN his fist: at the eye the lens sits ON his screen-right eye, the eye HUGE inside it)
    const atEye = magIn ? rmp(f, 612, 5) * (1 - rmp(f, 631, 4)) : 0;
    magnifier(p, [magC[0], magC[1] - ed.sh * 0.4 * atEye], lensR, { at: [magC[0] - 2, magC[1] + 2], R: atEye < 0.05 ? 0 : 0.24 * atEye * a, look: R.catch > 0.5 ? [0, 0] : [-0.45, 0.65], lid: R.catch > 0.5 ? 0 : 0.35 * atEye, bulge: R.catch * atEye }, hAn, pls(f, 616, 3, 3, 4) + pls(f, 628, 2, 3, 4));
    drawEditor(p, { ...ed, R: { ...RA, front: false }, L: { ...LA, prop: stampIn ? { kind: "stamp", inked: 1 } : undefined } }, "front");
  };
  return { ed, front, key };
};
void FC_L; void OFFICER_L; void CLERK5_L;
