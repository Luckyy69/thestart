// OWNER: agent c (cast + fx). Every CHARACTER card for "Red Alert" (Canvas2D cards, ink outlines). All pure functions of (id, t)
// keyed off story.ts state (blushAt, hookAt, actsAt, natAt, hqAt, joltAt, leverAt / leverHandleAt, teaseAt, peakAt, turnAt,
// meterAt, endAt). Expressions land 0-3 frames before their word; expression swaps hide under a blink (exprTL).
//   BEAN (cast_red.ts): a BODY card + a sharper HEAD card 3.5 cm in front + (when his arms cross his face: shot 4 hiding
//     behind the recorder, shot 5 clutching it, shot 6 the snicker) a FRONT card 6 cm in front. Keys start "bean" (world.ts
//     never near-culls them: the portals push into his cheek). The head card draws the screen-right blush disc EXACTLY at
//     CHEEKPORT_AT (story CHEEKP_L), CHEEKP_D across; his head never tilts in the portal spans (shot 1 from 140, shot 4 to 654).
//     THE MEME (shot 5) is an alpha layer inside the SAME head silhouette: fully on at 691 (peakAt.meme is a step), fades 714-722.
//   THE DOG (cast_dog.ts drawSitDog), THE CHIMP (cast_chimp.ts) on the acts' bench.
//   THE NATURALIST (cast_nat.ts): his card plane at NAT_PLANE_Z (just behind the held notebook: his hands, pencil and magnifier
//     sit on it); the NOTEBOOK is its own card ("beanNote": exempt from the near-cull, the portal pulls back out of its sketch)
//     in the page plane z == story SKETCH_L z; the magnifier's lens centre == story LENS_L from natAt.lift = 1.
//   THE OPERATOR + THE WORKER (cast_body.ts), JOLT (cast_jolt.ts: "jolt*" keys cast no shadow), THE TEASER + PIP + the VOLCANO
//     (cast_kids.ts).
// NO character card receives sun shadows (world.ts).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  HALL, STUDY, HEAD, CORR, V3, FPS, SHOTS, camAt, BEAN_L, HEAD_L, CHEEKP_L, CHEEKP_D, DOG_L, CHIMP_L, TEASER_L, NAT_L, LENS_L, NOTE_L, SKETCH_L, OP_L, WORKER_L, FIRE_L,
  BEAN6_L, PIP_L, TEASER6_L, VOLC_L, BEAT, blushAt, hookAt, actsAt, natAt, hqAt, joltAt, leverAt, leverHandleAt, teaseAt, peakAt, turnAt, endAt, smooth, clamp01,
} from "./story";
import { RED_HEAD, CHEEK_OFF, CHEEK_R, POSES, Pose, mixPose, jitter, redBody, redFront, redHead, RedS, RedHeadS } from "./cast_red";
import { Expr, P2 } from "./cast_kit";
import { SitDogS, drawSitDog, SITDOG_HEAD } from "./cast_dog";
import { ChimpS, drawChimp, CHIMP_HEAD } from "./cast_chimp";
import { NatS, NatArm, drawNat, NoteS, drawNote, NAT_HEAD, writeTip, underTip, LABEL_Y, SKETCH_FACE, SKETCH_A } from "./cast_nat";
import { drawOp, OpS, OPK, drawWorker, WorkerS, WORKER_HEAD } from "./cast_body";
import { JoltS, JoltPose, drawJolt, JOLT_C } from "./cast_jolt";
import { KidS, KidArm, drawKid, KID_HEAD, drawVolcano, VolcS } from "./cast_kids";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const mix3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
const mix2 = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
/** eased piecewise path through [frame, point] keys */
const path2 = (f: number, K: [number, P2][]): P2 => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return mix2(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / (K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
/** an expression timeline: the expression at f + a blink lid across every swap (the shut frames hide the swap) */
const exprTL = (f: number, K: [number, Expr][]): { e: Expr; lid: number } => {
  let e = K[0][1], lid = 0;
  for (let i = 0; i < K.length; i++) {
    if (f >= K[i][0]) e = K[i][1];
    if (i > 0) { const d = f - K[i][0]; if (d >= -2 && d <= 1) lid = Math.max(lid, [0.5, 1, 1, 0.5][d + 2]); }
  }
  return { e, lid };
};

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (standing, facing +z): soles == BEAN_AT (HALL + story BEAN_L) in shots 1, 4, 5; beanAt(6, t) walks to CORR + BEAN6_L.
 *  His SCREEN-RIGHT CHEEK is the portal face: the blush disc centre == CHEEKPORT_AT (story CHEEKP_L), CHEEKP_D across. */
export const BEAN_SC = 0.95;
export const BEAN_AT: V3 = at(HALL, ...BEAN_L);
export const CHEEKPORT_AT: V3 = at(HALL, ...CHEEKP_L);
export const beanAt = (id: number, t: number): V3 => (id === 6 ? at(CORR, BEAN6_L[0], BEAN6_L[1], BEAN6_L[2] + turnAt(id, t).beanZ) : BEAN_AT);
/** the other cast: scales (card scale; ~2.16 m of card per 1.0) + soles / seat points (world) */
export const DOG_SC = 0.62, CHIMP_SC = 0.62, NAT_SC = 1.0, OP_SC = 1.4, WORKER_SC = 0.85, JOLT_SC = 0.32, TEASER_SC = 0.82, PIP_SC = 0.84;
export const DOG_AT: V3 = at(HALL, ...DOG_L);
export const CHIMP_AT: V3 = at(HALL, ...CHIMP_L);
export const NAT_AT: V3 = at(STUDY, ...NAT_L);
export const OP_AT: V3 = at(HEAD, ...OP_L);
export const WORKER_AT: V3 = at(HEAD, ...WORKER_L);
export const TEASER_AT: V3 = at(HALL, ...TEASER_L);
/** the naturalist's card plane (just behind the held notebook: his hands, pencil and magnifier sit on it) */
export const NAT_PLANE_Z = NOTE_L[2] - 0.035;
/** the TEASER's soles in shot 6 (he slides in from the right: turnAt.fakeIn) */
export const teaserAt = (id: number, t: number): V3 => (id === 6 ? at(CORR, TEASER6_L[0] + 2.0 * (1 - turnAt(id, t).fakeIn), TEASER6_L[1], TEASER6_L[2]) : TEASER_AT);
/** the teaser's lift in shot 4: sitting low in the front row, then he hops UP onto his chair (teaseAt.stand) */
const teaserLift = (id: number, t: number) => { const s = teaseAt(id, t).stand; return -0.42 + 0.84 * s + 0.12 * Math.sin(Math.PI * s); };
/** PIP's soles (shot 6: she steps out of her classroom door: turnAt.pipX) */
export const pipAt = (id: number, t: number): V3 => at(CORR, PIP_L[0] + turnAt(id, t).pipX, PIP_L[1], PIP_L[2]);
/** the VOLCANO board's bottom centre (world) + roll + squash: in PIP's hands, then it tips out and lands on VOLC_L */
export const VOLC_SC = 0.44;
export const volcAt = (id: number, t: number): { p: V3; roll: number; squash: number; held: boolean } => {
  const f = t * FPS, P = pipAt(id, t), held: V3 = at(P, 0.0, 0.6, 0.12), land: V3 = at(CORR, ...VOLC_L);
  // (qa A) her hands stay ON the tray through the contact (to 767), then it leaves them in a little toss arc
  const T0 = BEAT.bump + 1;
  if (f < T0) return { p: held, roll: 0, squash: 0, held: true };
  const u = clamp01((f - T0) / 11), e = u * u; // tossed up first, then falls (accelerating)
  const p = mix3(held, land, smooth(u));
  p[1] = lerp(held[1], land[1], e) + 0.3 * Math.sin(Math.PI * Math.min(1, u * 1.3)) * (1 - u);
  const sq = f >= T0 + 11 ? Math.max(0, 1 - (f - T0 - 11) / 5) * Math.cos((f - T0 - 11) * 1.2) : 0;
  return { p, roll: 0.9 * Math.sin(Math.PI * u), squash: sq, held: false };
};

// ---- drawing units ----
const BU = SU * BEAN_SC;
const HEAD_S = 0.5, HEAD_CY = 640, FRONT_S = 0.75, FRONT_CY = 640;
/** the head centre of a character at (id, t) (for fx / lightfx placement) */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  switch (who) {
    case "dog": return at(DOG_AT, 0, (975 - SITDOG_HEAD[1]) * SU * DOG_SC, 0.02);
    case "chimp": return at(CHIMP_AT, 0, (975 - CHIMP_HEAD[1]) * SU * CHIMP_SC, 0.02);
    case "nat": return [STUDY[0] + NAT_L[0], STUDY[1] + (975 - NAT_HEAD[1]) * SU * NAT_SC, STUDY[2] + NAT_PLANE_Z + 0.02];
    case "op": return at(OP_AT, 0, 405 * OPK * SU * OP_SC, 0.02);
    case "worker": { const w = workerAt(id, t); return at(w.p, 0, (975 - WORKER_HEAD[1]) * SU * WORKER_SC, 0.02); }
    case "jolt": return at(joltAt(id, t).p, 0, 0.12, 0.02);
    case "teaser": return id === 6 ? at(teaserAt(id, t), 0, (975 - KID_HEAD[1]) * SU * TEASER_SC, 0.02) : at(TEASER_AT, 0, (975 - KID_HEAD[1]) * SU * TEASER_SC + teaserLift(id, t), 0.02);
    case "pip": return at(pipAt(id, t), 0, (975 - KID_HEAD[1]) * SU * PIP_SC, 0.02);
  }
  const b = beanAt(id, t);
  return [b[0] + (HEAD_L[0] - BEAN_L[0]), b[1] + (HEAD_L[1] - BEAN_L[1]), b[2] + (HEAD_L[2] - BEAN_L[2])];
};
/** a hand point for fx / props: "bean" (his recorder hand), "nat" (the magnifier hand when raised, else the notebook), "worker"
 *  (the lever handle), "teaser" (his pointing hand) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "nat") return natAt(id, t).lift > 0.5 ? at(STUDY, LENS_L[0] + 0.12, LENS_L[1] - 0.2, LENS_L[2]) : at(STUDY, ...NOTE_L);
  if (who === "worker") return leverHandleAt(id, t).p;
  if (who === "teaser") { const h = headAt(id, t, "teaser"); return at(h, -0.35, 0.4, 0); }
  return at(beanAt(id, t), 0.12, 1.0, 0.1);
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
/** world point -> design units of a card at origin O, scale S */
const toUnits = (P: V3, O: V3, S: number): P2 => [300 + (P[0] - O[0]) / (SU * S), 975 - (P[1] - O[1]) / (SU * S)];
/** the point where the ray camera -> P meets the plane z = zPlane (so a hand drawn there covers P from the lens) */
const onPlane = (cam: CamInfo, P: V3, zPlane: number): V3 => {
  const c: V3 = [cam.pos.x, cam.pos.y, cam.pos.z], dz = P[2] - c[2];
  if (Math.abs(dz) < 1e-6) return P;
  const u = (zPlane - c[2]) / dz;
  return [c[0] + (P[0] - c[0]) * u, c[1] + (P[1] - c[1]) * u, zPlane];
};
const qp = (P: Pose): object => ({ R: [P.R.el, P.R.gp, P.R.hand, P.R.ex], L: [P.L.el, P.L.gp, P.L.hand, P.L.ex], rec: P.rec, sh: P.sh, ch: P.chest });

// ---------------- BEAN ----------------
type BeanFrame = { body: RedS; head: RedHeadS; front: boolean; bob: number };
const P0 = POSES;
const beanFrame = (id: number, t: number, lt: number): BeanFrame => {
  const f = F(t), B = blushAt(id, t), ph = Math.floor(f / 2) % 2, blink = blinkAt(t, 3);
  const head: RedHeadS = { face: { e: "fine" }, lid: blink, light: lt, ph, flush: B.flush, ears: B.ears, meme: 0, harder: 0, tilt: 0, shift: 0, blow: 0, sweat: 0, glowK: B.glow };
  const body: RedS = { pose: P0.hold, light: lt, ph, armsFront: false, walk: 0, step: 0, lean: 0 };
  let front = false, bob = 0;
  if (id === 1) {
    const H = hookAt(id, t);
    let P: Pose = mixPose(P0.hold, P0.breath, H.breath);
    P = mixPose(P, P0.play, H.play);
    P = mixPose(P, P0.squeak, H.squeak);
    P = mixPose(P, P0.cringe, H.cringe * (1 - H.wave));
    if (H.wave > 0) { const w = P0.wave; P = mixPose(P, { ...w, R: { ...w.R, gp: [w.R.gp[0] + (Math.floor(f / 3) % 2 ? 12 : -12), w.R.gp[1]] } }, H.wave); }
    body.pose = P;
    const X = exprTL(f, [[0, "gulp"], [14, "intent"], [35, "gasp"], [51, "gulp"], [62, "sting"], [135, "sheepish"]]);
    head.face = { e: X.e, look: X.e === "sheepish" ? [0.2, 0.3] : [0, 0], shake: ph, k: 1 };
    head.lid = Math.max(blink, X.lid);
    head.blow = H.play > 0.5 ? 1 : 0;
    head.tilt = -0.06 * H.squeak;
    head.sweat = clamp01(H.cringe) * (1 - H.wave);
  } else if (id === 4) {
    const E = teaseAt(id, t);
    body.pose = mixPose(P0.hold, P0.hide, E.cringe);
    front = true;
    const X = exprTL(f, [[628, "sheepish"], [651, "uhoh"], [677, "owow"]]);
    head.face = { e: X.e, look: X.e === "uhoh" ? [0.8, 0.5] : [0, 0], shake: ph };
    head.lid = Math.max(blink, X.lid);
    head.sweat = E.cringe;
  } else if (id === 5) {
    const P = peakAt(id, t);
    body.pose = jitter(P0.clutch, P.buzz, 5 + 5 * P.harder);
    front = true;
    head.face = { e: "dazed", shake: P.buzz };
    head.meme = P.meme; head.harder = P.harder; head.ph = P.buzz;
    head.tilt = P.meme > 0.5 ? (P.buzz ? 0.025 : -0.025) * (1 + P.harder) : 0;
    head.sweat = 1;
  } else if (id === 6) {
    const U = turnAt(id, t), E = endAt(id, t);
    const wk = 1 - rmp(f, 758, 6), step = Math.floor(f / 2) % 4;
    let P: Pose = P0.stand;
    P = mixPose(P, mixPose(P0.walkA, P0.walkB, [0, 0.5, 1, 0.5][step]), wk);
    P = mixPose(P, P0.startle, U.bump);
    // (qa B) the sheepish head-scratch fidgets (frame pairs of 4), then blends over 12 frames into the honest clasp (no 3-drawing pop)
    const S = P0.scratch, fj = Math.floor(f / 4) % 2 ? 1 : -1;
    P = mixPose(P, { ...S, R: { ...S.R, gp: [S.R.gp[0] + 9 * fj, S.R.gp[1] - 7 * fj] } }, rmp(f, 782, 8) * (1 - rmp(f, 826, 12)));
    P = mixPose(P, P0.honest, rmp(f, 827, 12) * (1 - rmp(f, 862, 8)));
    P = mixPose(P, P0.snicker, U.snicker);
    P = mixPose(P, P0.shrug, E.shrug);
    P = mixPose(P, P0.proud, E.proud);
    body.pose = P; body.walk = wk; body.step = step;
    front = U.snicker > 0.01;
    bob = wk * (step % 2 ? 0.018 : 0);
    const X = exprTL(f, [[731, "fine"], [762, "startle"], [778, "uhoh"], [835, "sheepish"], [866, "happy"], [905, "laugh"], [934, "shrug"], [957, "smug"]]);
    const back = 1 - rmp(f, 756, 7);
    head.face = { e: X.e, look: X.e === "fine" ? [-1 * back, -0.1] : X.e === "uhoh" ? [-0.7, 0.1] : [0, 0], wink: E.wink > 0.5 ? -1 : undefined };
    head.shift = -0.42 * back;
    head.lid = Math.max(blink, X.lid);
    head.sweat = U.glare > 0.5 ? 1 : 0;
  }
  body.armsFront = front;
  return { body, head, front, bob };
};

// ---------------- the naturalist (shot 2) ----------------
const NOTE_SC = 0.45;
const natFrame = (id: number, t: number, lt: number, cam: CamInfo) => {
  const f = F(t), N = natAt(id, t), O: V3 = [STUDY[0] + NAT_L[0], STUDY[1], STUDY[2] + NAT_PLANE_Z], ph = Math.floor(f / 2) % 2;
  const nU = (P: V3) => toUnits(onPlane(cam, P, O[2]), O, NAT_SC);
  const book = N.book;
  // the notebook card centre: in front of his chest, then closed + tucked at his side
  const nc: V3 = mix3(at(STUDY, ...NOTE_L), at(STUDY, -0.3, 0.98, NOTE_L[2]), 1 - book);
  const mm = (x: number, y: number): V3 => [nc[0] + x / 1000, nc[1] - y / 1000, nc[2]];
  // the writing tip (mm on the page) by phase
  let tip: P2 | null = null;
  if (f >= 204 && f < 262) {
    if (f < 208) tip = mix2([60, 220], writeTip(0), smooth((f - 204) / 4));
    else if (f < 229) tip = writeTip(N.write);
    else if (f < 231) tip = mix2(writeTip(1), underTip(0), smooth((f - 229) / 2));
    else if (f < 240) tip = underTip(N.underline);
    else { const tp = N.tap > 0.5 ? (Math.floor(f / 3) % 2 ? -18 : 0) : 0; tip = mix2(underTip(1), [136, LABEL_Y[1] + 44 + tp], smooth((f - 240) / 4)); }   // (qa) taps the underline's END: his fist stays off "HUMAN!"
  }
  const holdL: P2 = book > 0.5 ? [-200, 20] : [0, 140];
  const note: NoteS = { open: book, write: N.write, underline: N.underline, tap: N.tap, ph, light: lt, holdL, tip };
  // his arms: L to the notebook's holding point; R: at his side -> behind the writing hand -> mouth -> chest lens -> LENS_L
  const L: NatArm = { gp: nU(mm(holdL[0], holdL[1])), hand: "grip", ex: 0.3 };
  const lensR = 0.075 / (SU * NAT_SC), handOff: P2 = [-Math.sin(0.55) * (lensR * 1.1 + 70), Math.cos(0.55) * (lensR * 1.1 + 70)];
  const chestLens = nU(at(STUDY, 0.14, 1.2, NAT_PLANE_Z));
  const lensUp = nU(at(STUDY, ...LENS_L));
  const mouth: P2 = [NAT_HEAD[0] + 0.95 * 112, NAT_HEAD[1] + 0.05 * 112];   // (qa) his ear: the pencil goes behind it
  let R: NatArm | null = null, pencil: NatS["pencil"] = "hand", lens = chestLens, lensHeld = false;
  if (f < 204) { R = null; pencil = "none"; }
  else if (f < 262) { const w = tip ?? [0, 0]; R = { gp: nU(mm(w[0] + 230, w[1] + 160)), el: nU(mm(w[0] + 300, w[1] + 330)), hand: "fist", ex: 0, noHand: true }; pencil = "none"; }
  else {
    const tapPt = nU(mm(136, LABEL_Y[1] + 44));
    const gp = path2(f, [[262, tapPt], [266, mouth], [270, [chestLens[0] + handOff[0], chestLens[1] + handOff[1]]], [280, [lensUp[0] + handOff[0], lensUp[1] + handOff[1]]]]);
    R = { gp, hand: f >= 268 ? "grip" : "fist", ex: 0 };
    pencil = f < 266 ? "hand" : "mouth";
    if (f >= 270) { lensHeld = true; lens = [gp[0] - handOff[0], gp[1] - handOff[1]]; }
  }
  const X = exprTL(f, [[176, "jolly"], [206, "read"], [240, "happy"], [263, "curious"]]);
  const s: NatS = { face: { e: X.e, look: X.e === "read" ? [0.3, 0.8] : [0, 0] }, lid: Math.max(blinkAt(t, 17), X.lid), light: lt, ph, beam: X.e === "jolly" || X.e === "happy" ? 1 : 0, L, R, pencil, lens, lensHeld, lensEye: N.peer, blink: N.blink };
  return { s, note, nc, O };
};

// ---------------- the worker (shot 3) ----------------
export const workerAt = (id: number, t: number): { p: V3; s: Omit<WorkerS, "light" | "lid"> } => {
  const f = F(t), L = leverAt(id, t), Hd = leverHandleAt(id, t).p, W0 = at(HEAD, ...WORKER_L), ph = Math.floor(f / 2) % 2;
  // (qa B) his body hangs BESIDE the shaft (on its screen-LEFT, DX), both fists on the knob above his head: from C3lever (right of
  // the lever) the shaft + the STOP sign stay clear of him; his card stands just BEHIND the knob (the prop ball sits over his
  // fists); after the snap he staggers back WITH the handle (leverHandleAt), on screen. |DX| <= 0.48 keeps the fists on his card.
  const DX = -0.46, DZ = -0.03, hangP: V3 = [Hd[0] + DX, Math.max(0, Hd[1] - 1.31), Hd[2] + DZ];
  let p: V3 = mix3(W0, hangP, L.reach);
  p[1] += 0.16 * Math.sin(Math.PI * L.reach) * (L.snap ? 0 : 1);
  if (L.snap) p = [Hd[0] + DX, 0, Hd[2] + DZ];
  const unit = SU * WORKER_SC;
  let hand: P2 = [300 + (Hd[0] - p[0]) / unit, 975 - (Hd[1] - p[1]) / unit];
  let pose: WorkerS["pose"] = "idle", lean = 0, hr = 0;
  const STARE: P2 = [176, 330];
  // (he leans AWAY from the shaft: negative = toward screen-left)
  if (!L.snap) { if (L.reach > 0.5) { pose = "hang"; lean = -0.14 * L.pull; } }
  else if (f < 611) { pose = "stagger"; lean = -(0.14 * L.stumble + 0.14); hr = 0.6 * L.stumble; }
  else if (f < 617) { pose = "stare"; lean = -(0.14 * (1 - L.stare) + 0.14 * L.stumble); hand = mix2(hand, STARE, L.stare); hr = 0.6 * L.stumble * (1 - L.stare) - 0.5 * L.stare; }   // continuous with the stagger at 611
  else { const u = smooth((f - 617) / 5); pose = "shrug"; hand = mix2([STARE[0] + 31, STARE[1] + 56], [208, 640], u); hr = -0.5 + 3.1 * u; }   // starts where the stare's fists are (the ball stays put)
  return { p, s: { pose, ph, hand, ghosts: [], look: pose === "stare" ? [-0.6, 0.2] : pose === "hang" || pose === "stagger" ? [0.8, -0.2] : [-0.8, -0.2], lean, handle: !!L.snap, hr, dangle: pose === "hang" && p[1] > 0.02 ? 1 : 0 } };
};

// ---------------- the kids (shots 4 + 6) ----------------
const kidBase = (who: KidS["who"]): KidS => ({ who, back: false, face: { e: "fine" }, lid: 0, light: -2.3, ph: 0, L: { gp: [392, 690], hand: "rest", ex: -0.2 }, R: { gp: [208, 690], hand: "rest", ex: 0.2 }, tilt: 0, bob: 0, walk: 0, step: 0, tap: 0, marks: 0, marker: false, lashes: 0, shades: 0, shadesOn: 0 });
const mixArm = (a: KidArm, b: KidArm, u: number): KidArm => ({ gp: mix2(a.gp, b.gp, u), hand: u < 0.5 ? a.hand : b.hand, ex: lerp(a.ex, b.ex, u), el: a.el && b.el ? mix2(a.el, b.el, u) : u < 0.5 ? a.el : b.el });
const FOLD: [KidArm, KidArm] = [{ gp: [376, 566], hand: "rest", ex: 1.5, el: [226, 610] }, { gp: [228, 586], hand: "rest", ex: -1.5, el: [374, 620] }];
const teaserFrame = (id: number, t: number, lt: number): KidS => {
  const f = F(t), s = kidBase("teaser"), ph = Math.floor(f / 2) % 2;
  s.light = lt; s.ph = ph; s.lid = blinkAt(t, 41);
  if (id === 4 || id === 5) {
    const E = teaseAt(id, t);
    s.back = true;
    const point: KidArm = { gp: [96, 150], hand: "point", ex: 0.05, el: [150, 330] }, belly: KidArm = { gp: [352, 640], hand: "fist", ex: -0.8 };
    s.R = mixArm(s.R, point, E.point); s.L = mixArm(s.L, belly, E.laugh);
    s.face = { e: E.laugh > 0.5 ? "laugh" : "grin" };
    s.bob = E.laugh > 0.5 ? (ph ? -6 : 6) : 0;
    s.tilt = -0.12 * E.laugh;
  } else {
    const U = turnAt(id, t), M = U.fake;
    const scrib: KidArm = { gp: [214 + (ph ? 8 : -8), 340 + (ph ? -6 : 6)], hand: "grip", ex: 0.4 }, clasp: [KidArm, KidArm] = [{ gp: [292, 430], hand: "fist", ex: 0.4 }, { gp: [308, 430], hand: "fist", ex: -0.4 }];
    const sc = rmp(f, 886, 4) * (1 - rmp(f, 899, 4)), cl = rmp(f, 899, 4) * (1 - rmp(f, 908, 5)), sulk = rmp(f, 908, 6);
    s.R = mixArm(mixArm(mixArm(s.R, scrib, sc), clasp[0], cl), FOLD[0], sulk);
    s.L = mixArm(mixArm(s.L, clasp[1], cl), FOLD[1], sulk);
    s.marker = sc > 0.5;
    s.marks = M;
    s.lashes = cl > 0.5 ? 1 : 0;
    const X = exprTL(f, [[878, "sneaky"], [889, "smirk"], [899, "innocent"], [908, "sulk"]]);
    s.face = { e: X.e }; s.lid = Math.max(s.lid, X.lid);
    s.walk = U.fakeIn < 0.95 ? 1 : 0; s.step = Math.floor(f / 2) % 4;
  }
  return s;
};
const pipFrame = (id: number, t: number, lt: number, cam: CamInfo): KidS => {
  const f = F(t), s = kidBase("pip"), U = turnAt(id, t), E = endAt(id, t), ph = Math.floor(f / 2) % 2;
  s.light = lt; s.ph = ph; s.lid = blinkAt(t, 43);
  const carry: [KidArm, KidArm] = [{ gp: [203, 612], hand: "grip", ex: 0.4 }, { gp: [397, 612], hand: "grip", ex: -0.4 }];
  const oops: [KidArm, KidArm] = [{ gp: [96, 236], hand: "splay", ex: -0.3, el: [120, 420] }, { gp: [504, 236], hand: "splay", ex: 0.3, el: [480, 420] }];
  const melt: [KidArm, KidArm] = [{ gp: [292, 404], hand: "fist", ex: 0.5 }, { gp: [308, 404], hand: "fist", ex: -0.5 }];
  const held = 1 - rmp(f, 778, 8), oo = clamp01(rmp(f, BEAT.bump + 1, 3) * (1 - rmp(f, 778, 5)));   // (qa) hands on the tray to 767, then splay
  const gl = Math.max(U.glare, rmp(f, 904, 6) * (1 - rmp(f, 934, 8)));
  // the pat: her screen-right hand ON BEAN's screen-left shoulder (projected onto her card plane)
  const O = pipAt(id, t), bb = beanAt(id, t), sh: V3 = [bb[0] + (214 - 300) * BU, bb[1] + (975 - 470) * BU, bb[2]];
  const patGp = toUnits(onPlane(cam, sh, O[2]), O, PIP_SC), pat = U.forgive * (1 - rmp(f, 900, 6));
  let R = mixArm(s.R, carry[0], held), L = mixArm(s.L, carry[1], held);
  R = mixArm(R, oops[0], oo); L = mixArm(L, oops[1], oo);
  R = mixArm(R, FOLD[0], gl); L = mixArm(L, FOLD[1], gl);
  R = mixArm(R, melt[0], U.melt * (1 - U.forgive)); L = mixArm(L, melt[1], U.melt * (1 - U.forgive));
  L = mixArm(L, { gp: [patGp[0], patGp[1] + (Math.floor(f / 4) % 2 ? 6 : -6) * (pat > 0.9 ? 1 : 0)], hand: "open", ex: 1.6 }, pat);
  // the sunglasses: out of her smock pocket (960-966), slid on (970-976)
  const sg = rmp(f, 960, 6);
  R = mixArm(R, { gp: mix2([226, 560], [212, 330], E.shades), hand: "grip", ex: 0.3 }, sg * (1 - rmp(f, 980, 8)));   // (qa C) the hand drops off her face once the shades are on
  s.R = R; s.L = L;
  s.shades = sg; s.shadesOn = E.shades;
  s.walk = f < 766 && f >= 745 ? 1 - rmp(f, 762, 4) : 0; s.step = Math.floor(f / 2) % 4; s.bob = s.walk > 0.5 && s.step % 2 ? -7 : 0;
  s.tap = U.glare > 0.5 ? Math.floor(f / 4) % 2 : 0;
  const X = exprTL(f, [[731, "hum"], [764, "gasp"], [780, "glare"], [840, "innocent"], [866, "jolly"], [903, "deadpan"], [934, "calm"], [968, "smug"]]);
  s.face = { e: X.e, look: X.e === "glare" || X.e === "innocent" ? [0.9, 0] : X.e === "deadpan" ? [1, 0] : [0, 0], shake: ph };
  s.lid = Math.max(s.lid, X.lid);
  return s;
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), place = SHOTS[id - 1].place;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  // ---------------- BEAN (shots 1, 4, 5, 6) ----------------
  if (place === "hall" || place === "corr") {
    const Bf = beanFrame(id, t, lt), O0 = beanAt(id, t), O: V3 = [O0[0], O0[1] + Bf.bob, O0[2]];
    const bk = fkey({ ...qp(Bf.body.pose), w: Bf.body.walk, st: Bf.body.step, fr: Bf.front, lt });
    push(`beanB|${bk}`, (p) => redBody(p, Bf.body), O, BEAN_SC, { yaw: 0 });
    const HW: V3 = [O[0] + (RED_HEAD[0] - 300) * BU, O[1] + (975 - RED_HEAD[1]) * BU, O[2]];
    const HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
    const hk = fkey({ ...Bf.head, flush: q(Bf.head.flush, 40), ears: q(Bf.head.ears, 20), meme: q(Bf.head.meme, 16), ph: Bf.head.ph });
    push(`beanH|${hk}`, view(BU, O, HEAD_S, HO, (p) => redHead(p, Bf.head)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 2.16 * HEAD_S) });
    if (Bf.front) {
      const FO: V3 = [HW[0], HW[1] - (975 - FRONT_CY) * SU * FRONT_S, O[2] + 0.06];
      push(`beanF|${bk}`, view(BU, O, FRONT_S, FO, (p) => redFront(p, Bf.body)), FO, FRONT_S, { yaw: 0, size: tierOf(id, t, cam, HW, 2.16 * FRONT_S) });
    }
  }
  if (place === "hall") {
    // ---------------- the ACTS on the bench: the dog + the chimp ----------------
    const A = actsAt(id, t), ph2 = Math.floor(f / 2) % 2;
    const ds: SitDogS = { awake: A.doze > 0.5 ? 0 : 1, look: 0, yawn: q(A.dogYawn, 12), stare: 0.8, wag: 0, ph: ph2, lid: blinkAt(t, 21), light: lt, happy: 0, scratch: q(A.dogScratch, 20) };
    push(`dog|${fkey(ds)}`, (p) => drawSitDog(p, ds), DOG_AT, DOG_SC, { size: tierOf(id, t, cam, headAt(id, t, "dog"), 2.16 * DOG_SC) });
    const cs: ChimpS = { peel: q(A.chimpPeel, 20), shrug: q(A.chimpShrug, 20), munch: A.doze, eat: q(clamp01((f - 628) / 90), 10), ph: Math.floor(f / 4) % 2, lid: blinkAt(t, 23), light: lt };
    push(`chimp|${fkey(cs)}`, (p) => drawChimp(p, cs), CHIMP_AT, CHIMP_SC, { size: tierOf(id, t, cam, headAt(id, t, "chimp"), 2.16 * CHIMP_SC) });
    // ---------------- the TEASER (shot 4: front row, seen from behind) ----------------
    if (id === 4) {
      const ts = teaserFrame(id, t, lt), P = at(TEASER_AT, 0, teaserLift(id, t), 0);
      push(`kidT|${fkey(ts)}`, (p) => drawKid(p, ts), P, TEASER_SC, { size: tierOf(id, t, cam, headAt(id, t, "teaser"), 2.16 * TEASER_SC) });
    }
  } else if (place === "study") {
    // ---------------- the NATURALIST + his NOTEBOOK ----------------
    const { s, note, nc, O } = natFrame(id, t, lt, cam);
    push(`nat|${fkey(s)}`, (p) => drawNat(p, s), O, NAT_SC, { yaw: 0 });
    const k = 1 / (SU * NOTE_SC * 1000), NO: V3 = [nc[0], nc[1] - (975 - 500) * SU * NOTE_SC, nc[2]];
    push(`beanNote|${fkey(note)}`, (p) => { const g = p.g; g.save(); g.translate(300, 500); g.scale(k, k); drawNote(p, note); g.restore(); }, NO, NOTE_SC, { yaw: 0, size: tierOf(id, t, cam, nc, 2.16 * NOTE_SC) });
  } else if (place === "head") {
    // ---------------- BRAIN HQ: the operator; the cheek room: the worker; JOLT ----------------
    const Q = hqAt(id, t), ph = Math.floor(f / 2) % 2;
    // (qa) the fist lands ON the button: the wrist aims just above the dome top (the fist covers the dome from the lens), wound up
    // above it first; every pose change MORPHS the arms over 4-6 frames (armA -> armB), the face switches at the half-way point
    const fireOnPlane = toUnits(onPlane(cam, at(HEAD, FIRE_L[0] + 0.02, FIRE_L[1] + 0.12, FIRE_L[2]), OP_AT[2]), OP_AT, OP_SC);
    const raised = toUnits(onPlane(cam, at(HEAD, FIRE_L[0] + 0.06, FIRE_L[1] + 0.62, FIRE_L[2]), OP_AT[2]), OP_AT, OP_SC);
    const hand: P2 = mix2(raised, fireOnPlane, Q.press);
    const SEG: [number, number, OpS["pose"], OpS["pose"]][] = [[336, 340, "wait", "gasp"], [341, 346, "gasp", "flail"], [358, 363, "flail", "slam"], [378, 384, "slam", "phew"]];
    let armA: OpS["pose"] = "wait", armB: OpS["pose"] = "wait", armU = 1;
    for (const [a0, a1, pa, pb] of SEG) { if (f >= a0) { armA = pa; armB = pb; armU = smooth((f - a0) / (a1 - a0)); } }
    const pose: OpS["pose"] = armU < 0.5 ? armA : armB;
    const os: OpS = { pose, ph, hand, light: lt, lid: blinkAt(t, 11), look: pose === "wait" ? [0.3, 0.4] : [0.4, -0.5], k: 0, sweat: Math.max(Q.panic, pose === "slam" ? 1 : 0), armA, armB, armU: q(armU, 12) };
    push(`op|${fkey(os)}`, (p) => drawOp(p, os), OP_AT, OP_SC, { yaw: 0, cap: 2048 });
    const W = workerAt(id, t), ws: WorkerS = { ...W.s, light: lt, lid: blinkAt(t, 13) };
    push(`wk|${fkey(ws)}`, (p) => drawWorker(p, ws), W.p, WORKER_SC, { yaw: 0, cap: 2048 });
    // JOLT: buzzing beside the tube's intake, hops into the capsule (load), rides it down, pops out, zips, ZAPS, cheers
    const J = joltAt(id, t);
    if (J.k > 0.02) {
      const ld = Q.load;
      let c: V3 = J.p;
      if (f < 412) { const off: V3 = [-0.42, 0.12, 0.34]; c = [J.p[0] + off[0] * (1 - ld), J.p[1] + off[1] * (1 - ld) + 0.28 * Math.sin(Math.PI * ld), J.p[2] + off[2] * (1 - ld)]; }
      const jp: JoltPose = f < 345 ? "hover" : f < 412 ? (ld < 0.75 ? "pop" : "ride") : f < 418 ? "pop" : f < 446 ? "zip" : J.zap > 0.15 ? "zap" : J.cheer > 0.5 ? "cheer" : "hover";
      const js: JoltS = { pose: jp, ph, lid: blinkAt(t, 31) };
      // (cam) capsule-sized (0.5 x 0.36 m window) while inside; out of it he stretches to 1.6x over 10 frames so he READS on the manifold
      const sc = JOLT_SC * 1.25 * (0.25 + 0.75 * J.k) * (1 + 1.2 * smooth((f - 412) / 8))   /* (qa) 1.25x in the capsule, 2.75x out (was 1x / 1.6x): he reads at phone size */, O: V3 = [c[0], c[1] - (975 - JOLT_C[1]) * SU * sc, c[2] + 0.01];
      push(`jolt|${fkey(js)}`, (p) => drawJolt(p, js), O, sc, { cap: 1280 });
    }
  } else {
    // ---------------- the corridor: PIP + her VOLCANO + the TEASER (the faker) ----------------
    const ps = pipFrame(id, t, lt, cam), PP = pipAt(id, t);
    push(`pip|${fkey(ps)}`, (p) => drawKid(p, ps), PP, PIP_SC, { size: tierOf(id, t, cam, headAt(id, t, "pip"), 2.16 * PIP_SC) });
    const V = volcAt(id, t), vs: VolcS = { squash: q(V.squash, 20), foam: turnAt(id, t).foam > 0.02 ? 1 : 0, hands: V.held, skin: "#c48a5c", ph: 0 };
    push(`volc|${fkey(vs)}`, (p) => drawVolcano(p, vs), V.p, VOLC_SC, { roll: V.roll, size: tierOf(id, t, cam, V.p, 2.16 * VOLC_SC, 1280) });
    const U = turnAt(id, t);
    if (U.fakeIn > 0.002) { const ts = teaserFrame(id, t, lt); push(`kidT6|${fkey(ts)}`, (p) => drawKid(p, ts), teaserAt(id, t), TEASER_SC, { size: tierOf(id, t, cam, headAt(id, t, "teaser"), 2.16 * TEASER_SC) }); }
  }
  return out;
};

// contract self-checks (the drawn cheek == the portal face; the sketch cheek == SKETCH_L)
const near = (a: number, b: number, e: number) => Math.abs(a - b) <= e;
if (!near(CHEEK_OFF[0] * BU, CHEEKP_L[0] - HEAD_L[0], 0.002) || !near(CHEEK_OFF[1] * BU, HEAD_L[1] - CHEEKP_L[1], 0.002) || !near(2 * CHEEK_R * BU, CHEEKP_D, 0.003)) console.warn("cast: BEAN's cheek disc is off the CHEEKP_L contract");
if (!near(NOTE_L[0] + (SKETCH_FACE[0] + 0.427 * SKETCH_A) / 1000, SKETCH_L[0], 0.002) || !near(NOTE_L[1] - (SKETCH_FACE[1] + 0.342 * SKETCH_A) / 1000, SKETCH_L[1], 0.002)) console.warn("cast: the sketch cheek is off SKETCH_L");
