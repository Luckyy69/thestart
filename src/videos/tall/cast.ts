// OWNER: agent c (cast + fx). Every CHARACTER card for "Morning Giant" (Canvas2D cards, ink outlines). Drawings:
//   cast_tbean.ts  BEAN (standing: body card + a sharper head card 2 cm in front; his HEAD TOP sits EXACTLY at beanTopY at
//                  the chart (lift stretches the legs, never the head); the PEAK accordion MEME card; BEAN IN BED + the
//                  linen (one rolled card: canvas up = world -x, the pillow + duvet IN it))
//   cast_grav.ts   GRAVITY (the grumpy cast-iron kettlebell guy)          cast_cush.ts  the 23 CUSHION FACES
//   cast_astro.ts  the generic ASTRONAUT bean
// Everything is a pure function of (id, t) keyed off story.ts state. Expressions land 0-3 frames before their word; one
// feeling per line; BEAN's MEME face ONLY in shot 3 (peakAt.meme: fully on at 445, never faded: the LIGHTS-OUT covers it).
// Every pose change blends (arm poses are numeric and mixed; leg modes blend; the bed hand-offs share one drawing at the
// switch frame). Keys: BEAN = "bean*" (world.ts never near-culls them), the linen = "linen*", the cushion faces = "cush*"
// (no shadows). NO character card receives sun shadows (world.ts).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  ROOM, V3, FPS, SHOTS, camAt, BEAN_CHART_L, BEAN_BED_HEAD_L, FEET_L, FEET_POP_L, XRAY_L, CUSH_N, CUSH_HERO, VERT_R, BED_SIT_L, MATTRESS_Y,
  tallAt, beanTopY, wakeAt, beanAt, cushAt, gravAt, peakAt, nightAt, astroAt, endAt, spineStack, smooth, clamp01,
} from "./story";
import { cushFace } from "./body";
import { Expr, FaceS, P2 } from "./cast_kit";
import { TBean, ArmP, ARMS, mixArm, drawTBody, drawTHead, drawMeme, MEME_TOP, drawBedT, BedT, BED_SC, T_HEAD, TOP_DY, PropK } from "./cast_tbean";
import { drawGrav, GravS, GRAV_SEAT } from "./cast_grav";
import { drawCushFace, CushMood, CUSH_FACE_SC, CUSH_FACE_U } from "./cast_cush";
import { drawAstro, AstroS, ASTRO_TOP, ASTRO_GROW, ASTRO_A, ASTRO_PAD } from "./cast_astro";
import { ASTRO_SQ } from "./story";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const sm = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
const pair = (f: number) => Math.floor(f / 2) % 2;

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (standing, facing +z): soles == beanAt(id, t) (story; shot 1 he steps aside 0.36 m to -x on look 52-71); at the chart
 *  his HEAD TOP sits EXACTLY at ROOM + beanTopY(id, t) (+ up to 4 cm on tiptoe 994-1017). In bed: his head centre == ROOM +
 *  BEAN_BED_HEAD_L, feet == FEET_L -> FEET_POP_L on the boing. The X-RAY disc on his torso == XRAYPORT_AT (story XRAY_L): his
 *  torso is still + uncovered there 138-182 (arms limp at his sides). */
export const BEAN_SC = 0.95;
export const BEAN_CHART_AT: V3 = at(ROOM, ...BEAN_CHART_L);
export const XRAYPORT_AT: V3 = at(ROOM, ...XRAY_L);
/** card scales: the astronaut is drawn in bean units (ASTRO_SC = BEAN_SC); the cushion faces' card; GRAVITY's card = gravAt.sc x GRAV_K */
export const ASTRO_SC = 0.95, GRAV_K = 1.35;
export { CUSH_FACE_SC };
const BU = SU * BEAN_SC;
const HEAD_S = 0.75, HEAD_CY = 640;
/** the BED card's origin (canvas 300, 975), local to ROOM: world x = BED_O.x + X BU, y = BED_O.y - Y BU (bed space) */
const BED_O: V3 = [0.72, 0.6, BEAN_BED_HEAD_L[2]];
const toBed = (x: number, y: number): P2 => [(x - BED_O[0]) / BU, -(y - BED_O[1]) / BU];
const MATT_Y = toBed(0, MATTRESS_Y)[1];
const BED_HEAD = toBed(BEAN_BED_HEAD_L[0], BEAN_BED_HEAD_L[1]);
/** the head-top-to-lift map: lift (units) so that the hair cap top == topY (m above the soles) */
const liftFor = (topY: number) => topY / BU - (975 - (T_HEAD[1] - TOP_DY));
/** shot 4: the plank flop's landing (the soles), chosen so his head lands EXACTLY on BEAN_BED_HEAD_L */
const FLOP_SOLE: V3 = [BEAN_BED_HEAD_L[0] + (975 - T_HEAD[1] + liftFor(1.58)) * BU, BEAN_BED_HEAD_L[1], BEAN_BED_HEAD_L[2] + 0.06];
const FLOP_IN = 515; // the frame the plank lands + the bed card takes over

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
/** map a drawing made in bean units whose origin (300, 975) sits `dy` m BELOW this card's origin (card scale S) */
const viewBelow = (dy: number, S: number, fn: (p: Pen) => void) => (p: Pen) => {
  const s1 = SU * S, r = BU / s1, Y0 = 975 + dy / s1, g = p.g;
  g.save(); g.translate(300 - 300 * r, Y0 - 975 * r); g.scale(r, r); fn(p); g.restore();
};
/** a numeric timeline of arm poses: [[frame, pose], ...] eased between neighbours */
const armTL = (f: number, K: [number, string][]): [ArmP, ArmP] => {
  if (f <= K[0][0]) return ARMS[K[0][1]];
  for (let i = 0; i < K.length - 1; i++) {
    const [fa, a] = K[i], [fb, b] = K[i + 1];
    if (f < fb) { const u = smooth((f - fa) / (fb - fa)), A = ARMS[a], B = ARMS[b]; return [mixArm(A[0], B[0], u), mixArm(A[1], B[1], u)]; }
  }
  return ARMS[K[K.length - 1][1]];
};
/** a step timeline of faces: [[frame, face], ...] */
const exprTL = (f: number, K: [number, Expr][]): Expr => { let e = K[0][1]; for (const [k, x] of K) if (f >= k) e = x; return e; };

// ---------------- BEAN ----------------
type BeanPose =
  | { kind: "stand"; O: V3; roll: number; s: TBean }
  | { kind: "bed"; s: BedT }
  | { kind: "meme"; O: V3; ph: number; squeak: number };
const BASE = (lt: number, lift: number): TBean => ({
  face: { e: "happy" }, lid: 0, light: lt, ph: 0, lift, R: ARMS.side[0], L: ARMS.side[1], propR: "", propL: "", pocket: false,
  tuck: 0, tiptoe: 0, plank: 0, step: 0, squash: 0, slump: 0, chest: 0, tilt: 0, shift: 0, brow: 0, scrib: 0,
});
const BED0 = (lt: number): BedT => ({
  who: true, pillow: true, duvet: "on", rumple: 0, head: BED_HEAD, feet: toBed(FEET_L[0], FEET_L[1]), lift: 0, face: { e: "sleep" }, lid: 0, light: lt, ph: 0,
  puff: 0, flap: 0, duvEnd: toBed(FEET_L[0], 0)[0] + 60, mattY: MATT_Y, feetOut: 0, toe: 0, arm: true, dx: 0, dy: 0, rot: 0,
});
/** the shot-1 duvet THROW (from the leap frame SW): offset, crumple, flap */
const SW = 14;
const throwAt = (f: number) => {
  const u = clamp01((f - SW) / 14), e = smooth(u);
  return { dx: 90 * e, dy: -170 * Math.sin(Math.PI * Math.min(1, u * 1.1)) + 10 * e, // (qa) the heap lands ON the bed's foot half (inside its card, clear of the toy box)
    rot: -0.18 * Math.sin(Math.PI * u), rumple: smooth(u * 1.2), flap: (1 - e) * (f >= SW ? 1 : 0) };
};

const beanPose = (id: number, f: number, lt: number): BeanPose | null => {
  const t = f / FPS, ph = pair(f), lid = q(lidAt(t, 3), 2);
  if (id === 1) {
    const W = wakeAt(id, t), Tl = tallAt(id, t);
    if (f < SW) { // asleep in the sunrise -> the eyes POP -> the head jolts up (the leap starts)
      const s = BED0(lt), up = sm(f, 9, 13.5);
      s.face = { e: f < 5 ? "sleep" : f < 10 ? "pop" : "wheee" }; s.lid = 0;
      s.lift = 90 * up; s.flap = up; s.puff = 0.3 * up; s.ph = ph;
      return { kind: "bed", s };
    }
    const lift = liftFor(beanTopY(id, t)), s = BASE(lt, lift);
    const O = beanAt(id, t), u = W.spring;
    s.lid = lid;
    if (f < 34) {
      // the LEAP: out of the bed (a cannonball tuck, arms flung up), landing flat against the chart (30)
      const e0 = 1 - smooth(u / 0.35);
      O[0] += (BEAN_BED_HEAD_L[0] - BED_SIT_L[0]) * e0; O[1] -= 1.0 * e0;
      s.tuck = clamp01(Math.sin(Math.PI * Math.min(1, u * 1.15)) * 1.2);
      [s.R, s.L] = armTL(f, [[SW, "up"], [26, "up"], [31, "flat"]]);
      s.face = { e: f < 28 ? "wheee" : "grin" };
      s.squash = 0.5 * (sm(f, 29, 31) - sm(f, 32, 37));
      return { kind: "stand", O, roll: -0.32 * Math.sin(Math.PI * u), s };
    }
    // at the chart: the pencil from his pocket (34-58), the double-take aside (52-71), smug (88-130), the deflate (138-152)
    O[0] -= 0.36 * W.look;
    if ((f >= 74 && f < 84) || (f >= 88 && f < 98)) s.lid = 0; // (qa) no blink on "centimetre" / "taller"
    const mv = Math.abs(W.look - wakeAt(id, (f - 1) / FPS).look);
    s.step = mv > 0.02 ? (ph ? 0.7 : -0.5) * clamp01(mv * 8) : 0;
    [s.R, s.L] = armTL(f, [[31, "flat"], [34, "pocketL"], [37, "pencilUp"], [40, "pencilL"], [50, "pencilL"], [53, "pencilUp"], [56, "pocketL"], [60, "side"], [80, "side"], [88, "hips"], [134, "hips"], [146, "limp"]]);
    const pen = f >= 34.5 && f < 56;
    s.propL = pen ? "pencil" : ""; s.pocket = !pen;
    s.scrib = f >= 40 && f < 48 ? (ph ? 7 : -7) : 0;
    s.chest = Tl.smug; s.brow = Tl.smug > 0.5 && f < 122 ? (ph ? 1 : -1) : 0; s.tilt = -0.07 * Tl.smug;
    s.slump = W.deflate;
    const e = exprTL(f, [[0, "grin"], [34, "intent"], [49, "grin"], [52, "curious"], [58, "pop"], [64, "grin"], [87, "smug"], [128, "happy"], [135, "sulk"]]);
    s.face = { e, look: e === "intent" ? [0, -1] : e === "curious" ? [0.8, -0.6] : undefined };
    s.shift = e === "pop" ? 0 : 0.3 * W.look;
    s.squash = 0.5 * (1 - sm(f, 32, 37));
    return { kind: "stand", O, roll: 0, s };
  }
  if (id === 3) return { kind: "meme", O: beanAt(id, t), ph: peakAt(id, t).buzz, squeak: q(peakAt(id, t).squeak, 6) };
  if (id === 4) {
    const N = nightAt(id, t);
    if (f >= FLOP_IN) { // in bed: the duvet puffs + settles, asleep with a smile, the BOING stretch: his feet pop out
      const s = BED0(lt), d = f - FLOP_IN;
      s.puff = q(Math.max(0, Math.exp(-d / 5) * Math.cos(d * 0.55)), 20); s.flap = 0;
      s.face = { e: f >= 615 ? "bliss" : "sleep" };
      const fk = N.feet;
      s.feet = toBed(FEET_L[0] + (FEET_POP_L[0] - FEET_L[0]) * fk, FEET_L[1] + 0.02 * Math.sin(Math.PI * fk));
      s.duvEnd = toBed(FEET_L[0], 0)[0] + 60 - 60 * fk; s.feetOut = fk; s.toe = f >= 621 ? ph : 0;
      return { kind: "bed", s };
    }
    const lift = liftFor(1.58), s = BASE(lt, lift), O = beanAt(id, t);
    s.lid = f < 488 ? 0.6 : lid;
    [s.R, s.L] = armTL(f, [[486, "side"], [492, "yawn"], [501, "yawn"], [506, "plank"]]);
    s.face = { e: exprTL(f, [[0, "fine"], [487, "yawn"], [503, "relieved"], [506, "bliss"]]) };
    if (f < 506) return { kind: "stand", O, roll: 0, s };
    // the FLOP: stiff as a plank, he topples back flat onto the bed ("timber"), head to -x
    const u = clamp01((f - 506) / (FLOP_IN - 1 - 506)), uu   /* (cam) fully landed on 514: the bed card takes over on the same pose */ = u * u * (1.6 - 0.6 * u);
    s.plank = clamp01(u * 3); s.lid = 0;
    const Os: V3 = [O[0] + (FLOP_SOLE[0] - O[0]) * u, O[1] + (FLOP_SOLE[1] - O[1]) * u + 0.28 * Math.sin(Math.PI * u), O[2] + (FLOP_SOLE[2] - O[2]) * u];
    return { kind: "stand", O: Os, roll: (Math.PI / 2) * uu, s };
  }
  if (id === 6) {
    const E = endAt(id, t), lift = liftFor(beanTopY(id, t) + 0.04 * E.tiptoe), s = BASE(lt, lift), O = beanAt(id, t);
    s.lid = lid;
    // (qa) after the mark he steps aside (screen-left) so the new HIGH mark shows beside his head
    O[0] -= 0.26 * E.aside;
    const mv = Math.abs(E.aside - endAt(id, (f - 1) / FPS).aside);
    s.step = mv > 0.02 ? (ph ? 0.7 : -0.5) * clamp01(mv * 8) : 0;
    [s.R, s.L] = armTL(f, [[1028, "toastSide"], [1033, "toastPocket"], [1036, "toastPencilUp"], [1039, "toastPencil"], [1050, "toastPencil"], [1053, "toastPencilUp"], [1056, "toastPocket"], [1058, "toastSide"], [1061, "toastMouth"], [1067, "toastMouth"], [1073, "toastSide"], [1080, "toastSide"], [1086, "toastThumb"]]);
    const pen = f >= 1033.5 && f < 1056;
    s.propL = pen ? "pencil" : ""; s.pocket = !pen;
    s.propR = (f >= 1065 ? "toastBit" : "toast") as PropK;
    s.scrib = f >= 1040 && f < 1050 ? (ph ? 7 : -7) : 0;
    s.tiptoe = E.tiptoe; s.tilt = -0.08 * E.tiptoe; s.chest = E.proud * 0.8;
    // (qa) eyes OPEN (grin) under the wink so one eye shuts and one stays open
    const e = exprTL(f, [[0, "happy"], [992, "hi"], [1016, "grin"], [1032, "intent"], [1051, "beam"], [1062, "puff"], [1069, "bliss"], [1080, "grin"]]);
    const fc: FaceS = { e, look: e === "intent" ? [0, -1] : e === "hi" ? [0, -0.5] : undefined };
    if (E.wink > 0.35) fc.wink = 1;
    s.face = fc;
    return { kind: "stand", O, roll: 0, s };
  }
  return null;
};
/** the world point of a bean-units point (x, y) on a standing card (origin O, rolled) */
const standW = (O: V3, roll: number, x: number, y: number, dz = 0): V3 => {
  const lx = (x - 300) * BU, ly = (975 - y) * BU, c = Math.cos(roll), s = Math.sin(roll);
  return [O[0] + lx * c - ly * s, O[1] + lx * s + ly * c, O[2] + dz];
};

/** the head centre of a character at (id, t) (for fx / lightfx placement): "bean" | "grav" | "astro" | "cush<i>" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "grav") { const G = gravPlace(id, t); return at(G.p, 0, (GRAV_SEAT - 640) * SU * G.S, 0.06); }
  if (who === "astro") { const A = astroAt(id, t); return [A.p[0], A.top - ASTRO_A * 1.04 * BU, A.p[2] + 0.02]; }
  if (who.startsWith("cush")) return at(cushFace(id, t, Number(who.slice(4)) || CUSH_HERO), 0, 0, 0.03);
  const P = beanPose(id, F(t), 0);
  if (!P) return at(beanAt(id, t), 0, 1.3, 0.02);
  if (P.kind === "bed") { const s = P.s; return at(ROOM, BED_O[0] + s.head[0] * BU, BED_O[1] - (s.head[1] - s.lift) * BU, BED_O[2] + 0.02); }
  if (P.kind === "meme") return at(P.O, 0, (975 - (MEME_TOP + 92)) * BU, 0.02);
  return standW(P.O, P.roll, T_HEAD[0], T_HEAD[1] - P.s.lift, 0.02);
};
/** a hand point for fx / props: "bean" = the pencil hand while the pencil is out, else (shot 6) the toast hand */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  void who;
  const P = beanPose(id, F(t), 0);
  if (!P || P.kind !== "stand") return at(beanAt(id, t), 0.22, 1.05, 0.1);
  const s = P.s, A = s.propL === "pencil" || id !== 6 ? s.L : s.R;
  return standW(P.O, P.roll, A.wr[0], A.wr[1] - s.lift, 0.04);
};

// ---------------- GRAVITY ----------------
const gravPlace = (id: number, t: number) => {
  const G = gravAt(id, t), f = F(t), p: V3 = [...G.p];
  let k = G.k;
  if (id === 6) { // (cast) he drops in from ABOVE the frame (story's fall starts inside it): the same landing (938)
    const A = astroAt(id, t), u = smooth((f - 924) / 14);
    p[1] = A.top + 4.5 * (1 - u) * (1 - u); k = f >= 924 ? 1 : 0;
  }
  return { ...G, p, k, S: G.sc * (id === 3 ? 1.8 : id === 6 ? 2.2 : GRAV_K) };
};
const gravState = (id: number, f: number, lt: number): GravS => {
  const t = f / FPS, G = gravAt(id, t);
  if (id === 2) return { pose: f < 317 ? "fall" : G.plop > 0.35 ? "plop" : "sit", smug: q(G.smug, 4), squash: q(G.plop, 6), ph: pair(f), light: lt, hat: false, case: false, arm: f < 317 ? 0 : q(Math.min(1, G.plop * 1.3), 8) };
  if (id === 3) return { pose: "sit", smug: 1, squash: 0, ph: 0, light: lt, hat: false, case: false, look: 0.6, perch: true };
  return { pose: f < 938 ? "fall" : G.plop > 0.35 ? "plop" : "sit", smug: q(G.smug, 4), squash: q(G.plop, 6), ph: pair(f), light: lt, hat: true, case: true };
};

// ---------------- the ASTRONAUT ----------------
const astroState = (id: number, f: number, lt: number): AstroS => {
  const t = f / FPS, A = astroAt(id, t), ph = pair(f), lid = q(lidAt(t, 7), 2);
  if (id === 5) {
    const armK = q(sm(f, 796, 806) * (1 - sm(f, 826, 838)), 20);
    // (qa) every pose change blends: tuck (the roll in) <-> float arms + legs, float -> smug (arms + legs) 824-836
    const tk = q(sm(f, 664, 672) * (1 - sm(f, 724, 734)), 10), fl = q(1 - sm(f, 824, 836), 10);
    const pose: AstroS["pose"] = f < 824 ? "float" : "smug", prev: AstroS["pose"] = f < 824 ? "tuck" : "float";
    const prevK = f < 824 ? tk : fl;
    const e = exprTL(f, [[0, "wheee"], [731, "hi"], [762, "happy"], [798, "yawn"], [826, "beam"], [845, "smug"]]);
    return { pose, prev, prevK, tk, fl, grow: q(A.stretch, 40), face: { e }, lid: e === "yawn" ? 0 : lid, light: lt, ph: f >= 732 && f < 760 ? ph : 0, armK, wave: f >= 732 && f < 760 ? 1 : 0, wet: 0, squash: 0 };
  }
  // (qa) a clear proud chest-out grin until the boop; the booped arms blend in 937-943 (no 1-frame snap)
  const e = exprTL(f, [[0, "beam"], [918, "smug"], [938, "squash"], [950, "sulk"]]);
  return { pose: "booped", prev: "smug", prevK: q(1 - sm(f, 937, 943), 10), grow: q(A.stretch, 40), face: { e }, lid: f < 938 ? 0 : lid, light: lt, ph: 0, armK: 0, wave: 0, wet: q(1 - sm(f, 930, 1000), 10), squash: q(A.squash, 20) };
};

// ---------------- the stage ----------------
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), place = SHOTS[id - 1].place;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  /** a rolled bed-space card (BEAN in bed / the linen) */
  const bedCard = (key: string, s: BedT) => {
    const O = at(ROOM, ...BED_O), hd = at(ROOM, BED_O[0] + s.head[0] * BU, BED_O[1], BED_O[2]);
    push(`${key}|${fkey(s)}`, (p) => drawBedT(p, s), O, BED_SC, { yaw: 0, roll: Math.PI / 2, size: tierOf(id, t, cam, hd, 1.6) });
  };
  const gravCard = () => {
    const G = gravPlace(id, t);
    if (G.k < 0.5) return;
    // (shot 2) his card sits at the tower top's FRONT edge so the vertebra never hides his dangling legs
    const s = gravState(id, f, lt), O: V3 = [G.p[0], G.p[1] - (975 - GRAV_SEAT) * SU * G.S, G.p[2] + (id === 2 ? VERT_R + 0.06 : 0.04)];
    push(`gravity|${fkey(s)}`, (p) => drawGrav(p, s), O, G.S, { yaw: 0 });
  };
  const astroCard = () => {
    const A = astroAt(id, t);
    if (A.k < 0.5) return;
    const s = astroState(id, f, lt), topD = ASTRO_TOP - s.grow * ASTRO_GROW;
    let O: V3 = [A.p[0], A.top - (975 - topD) * BU * (1 - ASTRO_SQ * s.squash), A.p[2]], roll = 0;
    if (id === 5 && A.roll !== 0) { // the somersault turns about his middle
      roll = A.roll; const d = (975 - 560) * BU, piv: V3 = [O[0], O[1] + d, O[2]];
      O = [piv[0] + Math.sin(roll) * d, piv[1] - Math.cos(roll) * d, piv[2]];
    }
    if (id === 6) O[1] -= 1.0 * (1 - smooth((f - 912) / 10)); // he rises up out of the capsule's hatch
    // (qa) a PADDED card (the drawing shrunk inside a bigger card): the raised gloves + the growth never touch its edge
    push(`astro|${fkey(s)}`, viewBelow(0, ASTRO_SC * ASTRO_PAD, (p) => drawAstro(p, s)), O, ASTRO_SC * ASTRO_PAD, { yaw: 0, roll });
  };
  if (place === "room") {
    // ---------------- BEAN ----------------
    const P = beanPose(id, f, lt);
    if (P?.kind === "bed") bedCard("beanBed", P.s);
    else if (P?.kind === "meme") push(`beanMeme|${P.ph}|${P.squeak}`, (p) => drawMeme(p, P.ph, P.squeak, lt), P.O, BEAN_SC, { yaw: 0 });
    else if (P?.kind === "stand") {
      const s = P.s, bk = fkey(s);
      push(`beanB|${bk}`, (p) => drawTBody(p, s), P.O, BEAN_SC, { yaw: 0, roll: P.roll });
      // the head card: 2 cm in front, its centre row on the head (rolled with the body on the flop)
      const hy = (975 - (T_HEAD[1] - s.lift)) * BU, off = (975 - HEAD_CY) * SU * HEAD_S, HO = standW(P.O, P.roll, 300, 975 - (hy - off) / BU, 0.02);
      push(`beanH|${bk}`, viewBelow(hy - off, HEAD_S, (p) => drawTHead(p, s)), HO, HEAD_S, { yaw: 0, roll: P.roll, size: tierOf(id, t, cam, standW(P.O, P.roll, 300, T_HEAD[1] - s.lift), 2.16 * HEAD_S) });
    }
    // ---------------- the linen (out of bed: the thrown / rumpled duvet + pillow; shot 4: the made bed) ----------------
    const linen = (key: string, o: Partial<BedT>) => bedCard(key, { ...BED0(lt), who: false, arm: false, ...o });
    if (id === 1 && f >= SW) { const T = throwAt(f); linen("linen1", { dx: T.dx, dy: T.dy, rot: T.rot, rumple: T.rumple, flap: T.flap, ph: pair(f) }); }
    if (id === 3 || id === 6) { const T = throwAt(9999); linen("linen1", { dx: T.dx, dy: T.dy, rot: T.rot, rumple: T.rumple }); }
    if (id === 4 && f < FLOP_IN) linen("linen4", { duvet: "made" });
    // ---------------- GRAVITY (shot 3 on BEAN's head, shot 6 on the astronaut's) + the ASTRONAUT (shot 6) ----------------
    if (id === 3 || id === 6) gravCard();
    if (id === 6) astroCard();
  } else if (place === "spine") {
    // ---------------- the CUSHION FACES + GRAVITY on the tower ----------------
    const C = cushAt(id, t), ph = pair(f), ST = spineStack(id, t), sc = CUSH_FACE_SC, u0 = CUSH_FACE_U;
    for (let i = 0; i < CUSH_N; i++) {
      const P = cushFace(id, t, i), w = C.wave(i);
      let mood: CushMood = "rest", k = 0;
      if (C.strain > 0.5) mood = C.fill < 0.55 ? "drain" : "strain";
      else if (Math.abs(C.jiggle) > 0.05) mood = "jiggle";
      else if (w > 0.05) { mood = "wave"; k = q(w, 4); }
      const sh = mood === "jiggle" ? q(C.jiggle * 18, 1) : 0, uu = q(u0 * Math.max(0.82, Math.min(1, (ST.ch / 0.18) * 1.4)), 10), wide = q(2.0 * ST.bulge, 10), pp = mood === "wave" || mood === "strain" || mood === "drain" ? ph : 0;
      push(`cush|${mood}|${k}|${pp}|${i % 5}|${uu}|${wide}|${sh}`, (p) => drawCushFace(p, 300 + sh, 880, uu, mood, i % 5, pp, k, true, wide), [P[0], P[1] - (975 - 880) * SU * sc, P[2] + 0.03], sc, { yaw: 0, cap: 1280 });
    }
    gravCard();
  } else astroCard(); // ---------------- the ASTRONAUT floating (shot 5) ----------------
  return out;
};
