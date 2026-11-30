// OWNER: agent c (cast + fx). Every CHARACTER card for "Blood Falls Down" (Canvas2D cards, ink outlines; drawings in
// cast_kit.ts, cast_bean.ts (asleep's BEAN, reused + extended) and new cast_*.ts files). All pure functions of (id, t)
// keyed off story.ts state functions (hookAt, bodyAt, peakAt, neckAt, turnAt, endAt) and interior's paths (body.ts
// slideAt / veinAt / tubeAt, crankHand). Expressions land 0-3 frames before their word. One feeling per line; BEAN's
// MEME face ONLY in shot 3 (peakAt.meme; fully on by 488).
// BUILT: BEAN (cast_bean.ts: couch / spring / up / meme / steady / strain / rise / thumbs), the red-cell guys (cast_cells.ts),
// the heart worker + the bouncers + the operator (cast_body.ts), the pilot (cast_pilot.ts). Effect cards live in fx.ts.
// CARDS: BEAN = body card + a sharper head card 1 cm in front (as asleep). Keys start "bean" (world.ts never near-culls
// them): the PILOT's keys must start "bean" too (portal 3 pushes into his face). Yaw FIXED 0 for BEAN (rooms) and the
// body-city cast (cameras look -z); the pilot faces -z toward the front cameras (default camera-facing yaw is fine).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, hh, lidAt, q, prepStage, blob } from "../bridge/cast";
import { ROOM, BODY, SKY, V3, FPS, SHOTS, BEAT, camAt, clamp01, smooth, BEAN_SOFA_L, BEAN_UP_L, WORKER_L, OPERATOR_L, BOUNCER_L, PILOT_L, POOL, W, hookAt, bodyAt, peakAt, neckAt, turnAt, endAt } from "./story";
import { BeanS, drawBeanBody, drawBeanHead, headOf, seated, DANGLE } from "./cast_bean";
import { drawCell, CellPose } from "./cast_cells";
import { drawWorker, WorkerS, WorkerPose, drawBouncer, BouncerS, BouncerPose, drawOp, OpS, OpPose, OPK } from "./cast_body";
import { drawPilot, drawPilotHead, PilotS, PilotMood, PILOT_HEAD_Y } from "./cast_pilot";
import { slideAt, tubeAt, crankHand } from "./body";
import { INLET_AT } from "./body";
import { PLUG_AT } from "./sets";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number) => q(lidAt(t, i), 2);
const LEADF = 2 / FPS;
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (kid). Shots 1 + 6: SITTING on the sofa (seat BEAN_SOFA: head centre 0.83 above it, == story FACE6_L in shot 6; the
 *  shins dangle in front of the seat), shot 1 he springs up to STANDING on the rug (BEAN_UP soles; head centre ~1.30; his
 *  belly + thighs behind story XRAY_L, his neck behind XRAY2_L), shot 3 standing + wobbling, shot 6 rises from the sofa to
 *  BEAN_UP. beanAt = his seat while seated, his soles once standing (the jump arcs the soles up to 0.5 m). */
export const BEAN_SC = 0.95;
export const BEAN_SOFA: V3 = at(ROOM, ...BEAN_SOFA_L);
export const BEAN_UP: V3 = at(ROOM, ...BEAN_UP_L);
export const BEAN_YAW = (_id: number) => 0;
const RISE0 = 0.12; // shot 6: the seated drawing hands over to the standing one
const lerp3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
export const beanAt = (id: number, t: number): V3 => {
  const f = F(t);
  if (id === 1) {
    if (f < BEAT.jump) return BEAN_SOFA;
    const p = lerp3(BEAN_SOFA, BEAN_UP, hookAt(id, t).jump), arc = clamp01((t * FPS - BEAT.jump) / (BEAT.land - BEAT.jump));
    return [p[0], BEAN_UP[1] + 0.5 * Math.sin(Math.PI * arc), p[2]];
  }
  if (id === 6) {
    const r = endAt(id, t).rise;
    if (r < RISE0) return BEAN_SOFA;
    const u = smooth((r - RISE0) / (1 - RISE0));
    return [lerp(BEAN_SOFA[0], BEAN_UP[0], u), BEAN_UP[1], lerp(BEAN_SOFA[2], BEAN_UP[2], u)];
  }
  return BEAN_UP;
};
/** is BEAN sitting (the seated drawings) at (id, t)? */
export const beanSits = (id: number, t: number) => (id === 1 ? F(t) < BEAT.jump : id === 6 ? endAt(id, t).rise < RISE0 : false);
/** the body city's cast (soles == BODY + story ...): the HEART WORKER (overalls, a sweatband, cranking: hands on body.ts
 *  crankHand), the BRAIN HQ OPERATOR (headset, cardigan: at the jack panel), the two BOUNCERS (shot 4: black tees
 *  "SECURITY", earpieces, sunglasses, arms folded; one gets a megaphone) */
export const WORKER_SC = 0.75, OP_SC = 0.8, BOUNCER_SC = 0.95;
/** the worker's card is drawn ZW x bigger and his figure ZW x smaller inside it, so his reach to the crank fits the card */
const ZW = 1.5;
export const WORKER_AT: V3 = at(BODY, ...WORKER_L);
export const OP_AT: V3 = at(BODY, ...OPERATOR_L);
export const BOUNCER_AT: V3[] = BOUNCER_L.map((p) => at(BODY, ...p));
/** the RED-CELL GUYS (shots 1 x-ray (fx draws them inside the circle), 2 + 4): little round red blood-cell characters
 *  (a dimpled red disc body, stubby limbs, ~0.3 m). cellsAt(id,t) = every visible cell's soles + its state: they slide
 *  down body.ts slideAt into the pool (shot 2, 121-175: "wheee"), bob in the pool (pool level from body.ts poolLevel),
 *  two lonely ones wait on the RETURNS belt ("belt", shot 2, 236-300), rocket up body.ts tubeAt (shot 4, neckAt.shoot), tumble
 *  out into BRAIN HQ (~830). Deterministic. */
export const CELL_SC = 0.3;
export type CellS = { p: V3; mode: "slide" | "swim" | "queue" | "ride" | "cheer" | "belt"; ph: number; i: number; sc?: number };
export const cellsAt = (id: number, t: number): CellS[] => {
  const f = F(t), out: CellS[] = [];
  if (id === 2) {
    for (let i = 0; i < 14; i++) {
      const s = clamp01((f - (120 + i * 3.2)) / 18);
      if (s <= 0) continue;
      if (s < 1) out.push({ p: slideAt(s), mode: "slide", ph: Math.floor(f / 3 + i) % 2, i });
      else out.push({ p: at(BODY, POOL.x0 + 0.3 + ((i * 0.53) % 2.8), POOL.water - 0.25 + 0.03 * Math.sin(t * 3 + i), POOL.z0 + 0.4 + ((i * 0.37) % 1.1)), mode: "swim", ph: Math.floor(f / 6 + i) % 2, i });
    }
    // the two lonely cells on the empty RETURNS belt ("but less comes back", 240-275): they scale in / out, never pop
    const bs = smooth((f - 238) / 8) * (1 - smooth((f - 292) / 8));
    if (bs > 0.01) for (let i = 0; i < 2; i++) out.push({ p: at(INLET_AT, -0.28 + i * 0.5, -0.62, 0.3), mode: "belt", ph: Math.floor((f + i * 4) / 7) % 2, i: 20 + i, sc: bs });
  } else if (id === 4) {
    const S = neckAt(id, t).shoot;
    // QA: the head of the stack keeps up with the riding camera (the glide outruns the linear ride: the cells fell out of frame ~806-818)
    const head = (ff: number) => Math.max(neckAt(id, ff / FPS).shoot * 1.25, ((camAt(id, ff).look[1] - 0.2) / 13) * clamp01((ff - 790) / 6));
    const sh = head(f);
    const reach = (i: number) => { let ff = 800; while (ff < f && head(ff) - i * 0.025 < 1) ff++; return ff; };
    for (let i = 0; i < 10; i++) {
      const s = clamp01(sh - i * 0.025);
      if (S <= 0) out.push({ p: at(BODY, POOL.x0 + 0.3 + ((i * 0.53) % 2.8), POOL.water - 0.25, POOL.z0 + 0.4 + ((i * 0.37) % 1.1)), mode: "swim", ph: 0, i });
      else if (s < 1) out.push({ p: tubeAt(s), mode: "ride", ph: Math.floor(f / 3 + i) % 2, i });
      else {
        // QA: tumble out of the tube top onto the HQ floor over ~9 frames (was a one-frame teleport, mostly off frame)
        const q = smooth((f - reach(i)) / 9), top = tubeAt(1), to = at(BODY, -1.2 + i * 0.22, 13.0, -0.6 - (i % 3) * 0.2);
        out.push({ p: [top[0] + (to[0] - top[0]) * q, top[1] + (to[1] - top[1]) * q + 0.35 * Math.sin(Math.PI * q), top[2] + (to[2] - top[2]) * q], mode: q > 0.2 ? "cheer" : "ride", ph: Math.floor(f / 4 + i) % 2, i });
      }
    }
  }
  return out;
};
/** the PILOT (shot 5; seat == SKY + story PILOT_L, facing -z): a GENERIC BEAN-style cartoon pilot (a plain olive flight
 *  suit, a white helmet with a tinted visor pushed up + an oxygen mask hanging loose, NO insignia/patches/flags/real
 *  squadron marks). His face centre == SKY + story PILOT_FACE_L (portal 3 out face). */
export const PILOT_SC = 0.95;
export const PILOT_AT: V3 = at(SKY, ...PILOT_L);
// ---- BEAN's drawing state ----
const BU = SU * BEAN_SC;
const HEAD_S = 0.5, HEAD_CY = 640;
/** BEAN's squash / crouch (landing kick on 14, the cautious rise) */
const beanK = (id: number, t: number) => {
  const f = F(t);
  if (id === 1) return f >= BEAT.land && f < BEAT.land + 6 ? 0.5 * (1 - (f - BEAT.land) / 6) : 0;
  if (id === 6) { const r = endAt(id, t).rise; return r >= RISE0 ? 0.2 * (1 - smooth((r - RISE0) / 0.5)) : 0; }
  return 0;
};
/** the head centre of a character at (id, t) (for fx placement): "bean" | "worker" | "op" | "b0" | "b1" | "pilot" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "worker") return at(WORKER_AT, 0, (975 - 358) * SU * WORKER_SC, 0);
  if (who === "op") return at(OP_AT, 0, 405 * OPK * SU * OP_SC, 0);
  if (who === "b0") return at(BOUNCER_AT[0], 0, (975 - 205) * SU * BOUNCER_SC, 0);
  if (who === "b1") return at(BOUNCER_AT[1], 0, (975 - 345) * SU * BOUNCER_SC, 0);
  if (who === "pilot") return at(PILOT_AT, 0, (975 - PILOT_HEAD_Y) * SU * PILOT_SC, 0.01);
  const b = beanAt(id, t);
  return beanSits(id, t) ? at(b, 0, 0.83, 0.02) : at(b, 0, (975 - 342 - 120 * beanK(id, t)) * BU, 0.02);
};
/** a hand point for fx / props (BEAN's controller, the worker's crank hand, the operator's plug hand, the bouncer's
 *  megaphone, the pilot's stick) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "worker") return crankHand(id, t);
  if (who === "op") return at(PLUG_AT, 0.05, -0.05, 0.4);
  if (who === "b0" || who === "b1") return who === "b1" ? at(BOUNCER_AT[1], -0.3, 1.18, 0.15) : at(BOUNCER_AT[0], 0.25, 1.35, 0.15);
  if (who === "pilot") return at(PILOT_AT, 0.18, 0.45, -0.3);
  const b = beanAt(id, t);
  return beanSits(id, t) ? at(b, 0.05, 0.5, 0.08) : at(b, 0.2, 0.75, 0.05);
};

// ---------------- helpers ----------------
const beanW = (O: V3, P: [number, number]): V3 => [O[0] + (P[0] - 300) * BU, O[1] + (975 - P[1]) * BU, O[2]];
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
/** draw a figure Z x smaller about its soles (the card is Z x bigger: same world size, a wider reach) */
const zoomOut = (Z: number, fn: (p: Pen) => void) => (p: Pen) => { const g = p.g; g.save(); g.translate(300, 975); g.scale(1 / Z, 1 / Z); g.translate(-300, -975); fn(p); g.restore(); };
/** a world point -> a card's design units (soles O, card scale sc) */
const toD = (w: V3, O: V3, sc: number): [number, number] => [300 + (w[0] - O[0]) / (SU * sc), 975 - (w[1] - O[1]) / (SU * sc)];
const qq = (v: number, n = 10) => Math.round(v * n) / n;

/** BEAN's drawing state per shot */
const beanState = (id: number, t: number, lt: number): BeanS => {
  const f = F(t), base = { light: lt, ph: 0, k: 0 };
  if (id === 1) {
    if (f < BEAT.jump) return { ...base, mode: "couch", face: { e: "gamer", look: [1, 0.1] }, lid: blinkAt(t, 3), ph: Math.floor(f / 3) % 2, k: Math.floor(f / 9) % 2 };
    if (f < BEAT.land) return { ...base, mode: "spring", face: { e: "beam" }, lid: 0, ph: Math.floor(f / 2) % 2 };
    const sw = BEAT.seriously - 8, late = f >= sw + 1;
    return { ...base, mode: "up", face: late ? { e: "grin", look: [0, 0.2] } : { e: "snack" }, lid: lidAt(t, 3, [sw / FPS + LEADF]), ph: Math.floor(f / 5) % 2, k: qq(beanK(id, t), 20) };
  }
  if (id === 3) {
    const K = peakAt(id, t), ph = Math.floor(f / 2) % 2;
    if (K.meme > 0.5) return { ...base, mode: "meme", face: { e: "headrush", shake: ph, k: ph ? 1.2 : 0.95 }, lid: 0, ph };
    if (f < BEAT.peakFace) return { ...base, mode: "rise", face: { e: "dazed", look: [Math.sin(f * 0.5), 0.2] }, lid: 0, ph: Math.floor(f / 3) % 2, k: 0 };
    return { ...base, mode: "steady", face: { e: "sheepish", look: [0.7, 0.2] }, lid: blinkAt(t, 3), ph: Math.floor(f / 6) % 2 };
  }
  const E = endAt(id, t);
  if (E.rise < RISE0) return { ...base, mode: "strain", face: { e: "strain2", shake: Math.floor(f / 2) % 2 }, lid: 0, ph: Math.floor(f / 2) % 2 };
  if (E.ok > 0.02) return { ...base, mode: "thumbs", face: { e: "proudPt" }, lid: blinkAt(t, 3), ph: 0 };
  return { ...base, mode: "rise", face: { e: "cautious", look: [0, -0.5] }, lid: 0, ph: Math.floor(f / 4) % 2, k: qq(beanK(id, t), 20) };
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  // ---------------- BEAN (shots 1, 3, 6) ----------------
  if (id === 1 || id === 3 || id === 6) {
    const s = beanState(id, t, lt), O = beanAt(id, t), bk = fkey(s), H = headOf(s), sits = seated(s);
    const sway = id === 3 ? peakAt(id, t).sway * 0.14 : 0, C: V3 = [O[0], O[1] + 0.65, O[2]];
    const rot = (P: V3): V3 => (sway ? [C[0] + (P[0] - C[0]) * Math.cos(sway) - (P[1] - C[1]) * Math.sin(sway), C[1] + (P[0] - C[0]) * Math.sin(sway) + (P[1] - C[1]) * Math.cos(sway), P[2]] : P);
    const OB: V3 = sits ? [O[0], O[1] - DANGLE * BU, O[2]] : O;
    push(`beanB|${bk}`, (p) => drawBeanBody(p, s), rot(OB), BEAN_SC, { yaw: 0, roll: sway });
    const HW = beanW(O, H), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.02];
    push(`beanH|${bk}`, view(BU, O, HEAD_S, HO, (p) => drawBeanHead(p, s)), rot(HO), HEAD_S, { yaw: 0, roll: sway, size: tierOf(id, t, cam, HW, 1.0) });
    if (sits) blob(out, O[0] + 0.05, ROOM[1], O[2] + 0.18, 0.7, 1);
    else blob(out, O[0], ROOM[1], O[2], 0.8 * (1 - 0.8 * clamp01(O[1] / 0.6)), 1);
  } else if (id === 2 || id === 4) {
    // ---------------- the body city's crew ----------------
    const N = neckAt(id, t), B = bodyAt(id, t);
    // the heart worker
    {
      const O = WORKER_AT, hd = crankHand(id, t);
      const turbo = id === 4 && N.turbo > 0.2, pose: WorkerPose = turbo ? "turbo" : id === 4 && N.relit > 0.5 ? "thumbs" : id === 2 && B.ret > 0.35 ? "huh" : "crank";
      const ghosts = turbo ? [crankHand(id, t - 1 / 90), crankHand(id, t - 2 / 90)].map((h) => toD(h, O, WORKER_SC)) : [];
      const hand = toD(hd, O, WORKER_SC).map((v) => Math.round(v)) as [number, number];
      const ws: WorkerS = { pose, ph: turbo ? Math.floor(f / 2) % 2 : Math.floor(f / 5) % 2, hand: turbo ? hand : [Math.round(hand[0]), Math.round(hand[1])], ghosts: ghosts.map((g) => [Math.round(g[0]), Math.round(g[1])] as [number, number]), light: lt, lid: pose === "crank" ? blinkAt(t, 60) : 0, look: [0.7, hand[1] < 480 ? -0.2 : 0.2] };
      push(`worker|${fkey(ws)}`, zoomOut(ZW, (p) => drawWorker(p, ws)), O, WORKER_SC * ZW);
      blob(out, O[0], O[1], O[2], 0.8, 1);
    }
    // the BRAIN HQ operator
    {
      const O = OP_AT;
      let pose: OpPose = "bored", hand: [number, number] = [0, 0], look: [number, number] = [-0.4, -0.2], k = 0;
      const plugW = at(PLUG_AT, 0, 0, 0.08);
      if (id === 2) {
        if (f >= BEAT.brain + 6 && f < BEAT.first - 4) pose = "sleepy";
        else if (f >= BEAT.first - 4 && f < BEAT.vision - 6) {
          pose = "eeny";
          const c = Math.floor((f - (BEAT.first - 4)) / 6) % 4, off: [number, number][] = [[-0.16, 0.1], [0.2, 0.12], [-0.12, -0.14], [0.18, -0.12]], rr = f >= BEAT.vision - 14 ? [0, 0] : off[c];
          hand = toD(at(plugW, rr[0], rr[1], 0), O, OP_SC).map(Math.round) as [number, number]; look = [-0.7, -0.5];
        } else if (f >= BEAT.vision - 6 && f < BEAT.vision + 12) {
          pose = "yank"; const y = B.plug;
          hand = toD(at(plugW, 0.32 * y, -0.34 * y, 0.05 * y), O, OP_SC).map(Math.round) as [number, number];
        } else if (f >= BEAT.vision + 12) pose = "gasp";
      } else {
        if (N.watch > 0.2) pose = "watch";
        else if (N.relit > 0.04) { pose = "plug"; hand = toD(plugW, O, OP_SC).map(Math.round) as [number, number]; }
        else if (f >= BEAT.shoot + 36) pose = "gasp";
      }
      const os: OpS = { pose, ph: pose === "gasp" || pose === "yank" ? Math.floor(f / 2) % 2 : pose === "sleepy" || pose === "bored" ? Math.floor(f / 8) % 2 : 0, hand: [hand[0], hand[1]], light: lt, lid: pose === "bored" || pose === "watch" ? blinkAt(t, 61) : 0, look: look as [number, number], k };
      if (id === 4 || f >= BEAT.brain - 30) { push(`op|${fkey(os)}`, (p) => drawOp(p, os), O, OP_SC, { cap: 1280 }); blob(out, O[0], O[1], O[2], 0.8, 1); }
    }
    // the two bouncers (shot 4; glimpsed reading the paper in shot 2, 276-289)
    if (id === 4 || (f >= BEAT.less + 8 && f < BEAT.brain + 6)) BOUNCER_AT.forEach((P, i) => {
      let pose: BouncerPose = id === 2 ? "read" : "idle", k = 0;
      const look: [number, number] = [i ? -0.9 : 0.9, -0.8];
      if (id === 4) {
        if (N.yell > 0.05 || (f >= BEAT.squeeze - 3 && f < BEAT.squeeze + 22)) pose = "yell";
        else if (f >= BEAT.squeeze + 22 && f < BEAT.turbo) pose = "point";
        else if (N.alarm > 0.05 && f < BEAT.squeeze - 3) { pose = "alarm"; k = qq(N.alarm, 4); }
        else if (N.badge > 0.05) { pose = "badge"; k = qq(clamp01((t - (W.pressure - 0.1)) / 0.13), 4); }
        else if (f >= BEAT.turbo) pose = "point";
      }
      const bs: BouncerS = { who: i as 0 | 1, pose, ph: pose === "read" ? Math.floor(f / 10) % 2 : Math.floor(f / 3) % 2, k, light: lt, lid: 0, look };
      push(`bouncer${i}|${fkey(bs)}`, (p) => drawBouncer(p, bs), P, BOUNCER_SC);
      blob(out, P[0], P[1], P[2], 1.0, 1);
    });
    // the red-cell guys
    for (const c of cellsAt(id, t)) {
      const pose: CellPose = c.mode === "slide" ? "slide" : c.mode === "ride" ? "ride" : c.mode === "cheer" ? "cheer" : c.mode === "belt" ? "belt" : c.mode === "queue" ? "queue" : "swim";
      const cs = { pose, i: c.i, ph: c.ph, light: lt, lid: pose === "swim" || pose === "cheer" || pose === "queue" ? blinkAt(t, 70 + c.i) : 0 };
      const sc = CELL_SC * (c.i === 3 ? 0.72 : 1) * (c.sc ?? 1), tilt = pose === "slide" ? -0.25 : 0;
      push(`cell|${fkey(cs)}`, (p) => drawCell(p, cs), c.p, sc, { roll: tilt, cap: 800 });
    }
  } else if (id === 5) {
    // ---------------- the pilot ----------------
    const T5 = turnAt(id, t), ph = Math.floor(f / 2) % 2;
    let mood: PilotMood = "cool", k = 0;
    if (f >= BEAT.toilet - 3) { mood = "toilet"; k = 1; }
    else if (f >= BEAT.train - 3) { mood = "strain"; k = qq(clamp01(T5.squeeze * 1.6), 5); if (k < 0.4) k = 0.4; }
    else if (f >= BEAT.black + 4 && f < 1000) { mood = "out"; k = 1; }
    else if (f >= 1000) { mood = "g"; k = 0.3; }
    else if (f >= BEAT.pull) { mood = "g"; k = qq(clamp01(((T5.g - 1) / 8) * 0.6 + T5.sag * 0.5), 10); }
    const ps: PilotS = { mood, k, ph: mood === "cool" ? 0 : ph, light: lt, lid: mood === "cool" ? blinkAt(t, 80) : 0 };
    const O = PILOT_AT, pk = fkey(ps), H: [number, number] = [300, PILOT_HEAD_Y];
    push(`beanpilotB|${pk}`, (p) => drawPilot(p, ps), O, PILOT_SC, { cap: 1280 });
    const HW = beanW(O, H), HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.01];
    push(`beanpilotH|${pk}`, view(BU, O, HEAD_S, HO, (p) => drawPilotHead(p, ps)), HO, HEAD_S, { size: tierOf(id, t, cam, HW, 1.0) });
  }
  void hh; void BODY;
  return out;
};
