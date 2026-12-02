// OWNER: agent c (cast + fx). Every CHARACTER card for "Invisible Nose" (Canvas2D cards, ink outlines). All pure functions of
// (id, t) keyed off story.ts state (hookAt, filterAt, memeAt, sorryAt, mirrorAt, spliceAt, endAt). Expressions land 0-3 frames
// before their word; mouths CROSS-FADE (4 frames), lids / brows / pupils / arms are continuous numbers (no snaps) EXCEPT the
// designed steps: the SACCADE pupils (shot 6: instant, the gag) and the hard cuts.
//   BEAN (cast_nose.ts): a BODY card + a sharper HEAD card 3.5 cm in front + a FRONT card 6 cm in front (the arms that cross
//     his face: the YOU point, the toothbrush, the cheek slap, the meme's bomb-hands). Keys start "bean" (world.ts never
//     near-culls them: the portals push into his eye). His SCREEN-RIGHT EYE is the portal face: the iris centre == EYEPORT_AT
//     (story EYEP_L / EYEPM_L) and its radius == EYEP_D / 2 whenever a portal is near (eyeState: the EYEPORT card draws the
//     very same eye); no blink, tilt, turn or hand over it there. Shot 4 = THE MEME head (nMeme: cross-eyed at his GIANT nose).
//   THE EDITOR (cast_editor.ts): a BODY card (yaw 0) + a FRONT card for the arms that touch props: the same drawing projected
//     from the lens onto a plane in front of the plunger / the INBOX cards / the splicer (ghost: a central projection between
//     parallel planes is exact), so his palm lands ON the DELETE cap, the stamp ON each card, the scissors ON the strip.
// NO character card receives sun shadows (world.ts).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, lidAt, q, prepStage } from "../bridge/cast";
import {
  PARK, HQ, BATH, V3, FPS, SHOTS, camAt, BEAN_L, HEADP_L, EYEP_L, EYEP_D, EDITOR_L, EDITOR7_L, BEANM_L, DELETE_L, DELETE_Y, SPLICER_L, SPLICER_Y,
  PORTAL_SPANS, STAMPS, SNIPS, cardPoint, smooth, clamp01, keys, BEAT,
  hookAt, filterAt, memeAt, sorryAt, mirrorAt, spliceAt, endAt,
} from "./story";
import { TAPE_L } from "./story";
import { POSES, Pose, mixPose, jitter, nBody, nFront, nHead, nMeme, NBodyS, NHeadS, MemeS, Mouth, N_HEAD, EYE_X, EYE_Y, SCLERA, IRIS_N } from "./cast_nose";
import { EdS, EdArm, drawEditor, ED_HEAD, ED_SR, ED_SL, ED_PALM, wristFor, edIK, barberArcs, SORRY_W, SORRY_H } from "./cast_editor";
import { Expr, P2, FaceS } from "./cast_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const F = (t: number) => Math.round(t * FPS);
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const mix2 = (a: P2, b: P2, u: number): P2 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
const mix3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** eased piecewise path through [frame, point] keys */
const path2 = (f: number, K: [number, P2][]): P2 => {
  if (f <= K[0][0]) return K[0][1];
  for (let i = 0; i < K.length - 1; i++) if (f < K[i + 1][0]) return mix2(K[i][1], K[i + 1][1], smooth((f - K[i][0]) / (K[i + 1][0] - K[i][0])));
  return K[K.length - 1][1];
};
/** an expression timeline (kit faces): the expression at f + a blink lid across every swap (the shut frames hide the swap) */
const exprTL = (f: number, K: [number, Expr][]): { e: Expr; lid: number } => {
  let e = K[0][1], lid = 0;
  for (let i = 0; i < K.length; i++) {
    if (f >= K[i][0]) e = K[i][1];
    if (i > 0) { const d = f - K[i][0]; if (d >= -2 && d <= 1) lid = Math.max(lid, [0.5, 1, 1, 0.5][d + 2]); }
  }
  return { e, lid };
};
/** a mouth timeline: [frame, mouth] keys, each change cross-fades over d frames starting at its key */
const mouthTL = (f: number, K: [number, Mouth][], d = 4): { mouth: Mouth; mouthB?: Mouth; mouthK?: number } => {
  let i = 0;
  while (i < K.length - 1 && f >= K[i + 1][0]) i++;
  if (i > 0 && f < K[i][0] + d) return { mouth: K[i - 1][1], mouthB: K[i][1], mouthK: q(smooth((f - K[i][0] + 1) / (d + 1)), 8) };
  return { mouth: K[i][1] };
};

// ---------------- CONTRACTS (world metres) ----------------
/** BEAN (standing, facing +z): soles == beanAt(id, t): PARK + BEAN_L (shots 2, 4; shot 8 + endAt.x - the BONK recoil),
 *  BATH + BEANM_L (shot 6; leaning in: 8 cm further back before mirrorAt.lean). His SCREEN-RIGHT EYE is the portal face:
 *  the iris centre == EYEPORT_AT(id) (story EYEP_L / EYEPM_L), EYEP_D = the iris diameter (eyeState), whenever a portal is
 *  near (story PORTAL_SPANS, -12 frames). */
export const BEAN_SC = 0.95;
export const BEAN_AT: V3 = at(PARK, ...BEAN_L);
// (QA2 A#5) the recoil: knocked back-left off the pole (936-944), a little settle forward (944-952)
const bonkBack = (id: number, f: number) => (id === 8 ? 0.2 * rmp(f, BEAT.bonk + 1, 8) - 0.05 * rmp(f, BEAT.bonk + 9, 8) : 0);
export const beanAt = (id: number, t: number): V3 => {
  const f = F(t);
  if (id === 6) return at(BATH, BEANM_L[0], BEANM_L[1], BEANM_L[2] - 0.08 * (1 - mirrorAt(id, t).lean));
  return at(PARK, BEAN_L[0] + endAt(id, t).x - bonkBack(id, f), BEAN_L[1], BEAN_L[2]);
};
/** BEAN's screen-right eye (world, the contract point) in shot id (park: shots 2, 8; bath: shot 6) */
export const EYEPORT_AT = (id: number): V3 => (id === 6 ? at(BATH, BEANM_L[0] + EYEP_L[0], BEANM_L[1] + EYEP_L[1], BEANM_L[2] + EYEP_L[2]) : at(PARK, ...EYEP_L));
/** the same eye following BEAN at time t (== EYEPORT_AT inside the portal spans; shot 8 strolls off after the pull-back) */
export const eyeAt = (id: number, t: number): V3 => { const b = beanAt(id, t); return [b[0] + EYEP_L[0] - BEAN_L[0], b[1] + EYEP_L[1] - BEAN_L[1], b[2] + EYEP_L[2] - BEAN_L[2]]; };
/** the EDITOR (a generic bean film editor; his card is wide so the reaching arms fit: drawn ~1.7 m tall): soles per shot (3:
 *  in front of the screens facing +z, stepping LEFT to the INBOX easel 194-208 (x 0.25 -> 0.05); 5: EDITOR_L; 7: behind the
 *  splicer bench) */
export const EDITOR_SC = 1.35;
export const editorAt = (id: number, t = 0): V3 => {
  if (id === 7) return at(HQ, ...EDITOR7_L);
  if (id === 3) return at(HQ, EDITOR_L[0] - 0.2 * rmp(F(t), 194, 14), EDITOR_L[1], EDITOR_L[2]);
  return at(HQ, ...EDITOR_L);
};

// ---- drawing units ----
const BU = SU * BEAN_SC, EU = SU * EDITOR_SC;
const HEAD_S = 0.5, HEAD_CY = 640, FRONT_S = 0.75, FRONT_CY = 490;   // (QA A#3) the front card reaches down to body y ~725: the fist at his side is no longer cut off
/** the portal iris radius in bean units (EYEP_D / 2) */
export const IRIS_P = EYEP_D / 2 / BU;
/** the head centre of a character at (id, t) (for fx / lightfx placement): "bean" | "editor" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "editor") return at(editorAt(id, t), 0, (975 - ED_HEAD[1]) * EU, 0.02);
  const b = beanAt(id, t);
  return [b[0] + (HEADP_L[0] - BEAN_L[0]), b[1] + (HEADP_L[1] - BEAN_L[1]), b[2] + (HEADP_L[2] - BEAN_L[2])];
};
/** a hand point for fx / props: "bean" (his pointing / toothbrush hand), "editor" (the stamp / scissors hand) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "editor") return at(editorAt(id, t), -0.2, 1.0, 0.1);
  return at(beanAt(id, t), -0.18, 0.95, 0.1);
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

// ---------------- BEAN's eye (shared with the EYEPORT card) ----------------
/** inside a portal span of shot id (the EYEPORT card may be on): spans are [f0 - 12, f1 + 6] for the out face, [fm - 12,
 *  f1 + 6] for the inn face */
const portalNear = (id: number, f: number) => PORTAL_SPANS.some((P) => (P.out === id && f >= P.f0 - 12) || (P.inn === id && f <= P.f1 + 6));
export type EyeState = { R: number; look: P2; top: number; bot: number; cross: number };
/** BEAN's eyes at (id, f): the iris radius (bean units; IRIS_P near the portals), the look (both eyes), lids, cross-eyes.
 *  fx's EYEPORT card draws its eye from this too (the same picture: no ghost when it fades in). */
export const eyeState = (id: number, t: number): EyeState => {
  const f = F(t);
  const nat = (lid: number) => (portalNear(id, f) ? 0 : lid);
  if (id === 2) {
    const H = hookAt(id, t), R = lerp(IRIS_N, IRIS_P, rmp(f, 62, 10));
    // a knowing half-lid on the smirk that opens fully for the push (still from 82)
    const top = 0.2 * H.smirk * (1 - rmp(f, 74, 7)) + nat(q(lidAt(t, 3), 2)) * (f < 70 ? 1 : 0);
    return { R, look: [0, 0], top, bot: 0.08 * H.smirk * (1 - rmp(f, 74, 7)), cross: 0 };
  }
  if (id === 6) {
    const M = mirrorAt(id, t), R = lerp(IRIS_N, IRIS_P, rmp(f, 574, 8));
    const sleepy = 0.5 * (1 - rmp(f, 466, 10)), squint = 0.42 * M.squint * (1 - rmp(f, 584, 5)), botSq = 0.26 * M.squint * (1 - rmp(f, 584, 5));
    // natural blinks until the squint (none near the saccades: the jumps must be SEEN), + a blink hiding the 562 mouth swap
    let blink = f < 515 || (f > 545 && f < 570) ? q(lidAt(t, 3), 2) : 0;
    const d = f - 562; if (d >= -1 && d <= 2) blink = Math.max(blink, [0.5, 1, 1, 0.5][d + 1]);
    const look: P2 = [f >= 592 ? 0 : M.look, 0];
    return { R, look, top: Math.max(sleepy, squint, nat(blink)), bot: Math.max(0.1 * (1 - rmp(f, 466, 10)), botSq), cross: 0 };
  }
  if (id === 8) {
    const E = endAt(id, t), R = lerp(IRIS_P, IRIS_N, rmp(f, 824, 8));
    const content = 0.42 * rmp(f, 824, 6) * (1 - rmp(f, 850, 5)), daze = 0.32 * E.daze;
    const slapWide = E.slap;
    const blink = f > 830 && f < 852 ? 0 : q(lidAt(t, 5), 2);
    return { R, look: [0, 0], top: Math.max(content, daze, nat(blink) * (1 - slapWide)), bot: 0.18 * content, cross: E.cross * (1 + 0.15 * E.daze) };
  }
  return { R: IRIS_N, look: [0, 0], top: q(lidAt(t, 3), 2), bot: 0, cross: 0 };
};

// ---------------- BEAN ----------------
type BeanFrame = { body: NBodyS; head: NHeadS; front: boolean; bob: number };
const P0 = POSES;
const baseHead = (lt: number, ph: number, E: EyeState): NHeadS => ({ light: lt, ph, R: E.R, look: E.look, cross: E.cross, top: E.top, bot: E.bot, brow: [0, 0], mouth: "meh", tilt: 0, shift: 0, hair: "cap", squash: 0, bump: 0, foam: 0, slap: 0, marks: 0, sweat: 0, blush: 0 });
const beanFrame = (id: number, t: number, lt: number): BeanFrame => {
  const f = F(t), ph = Math.floor(f / 2) % 2, E = eyeState(id, t);
  const head = baseHead(lt, ph, E);
  const body: NBodyS = { pose: P0.stand, light: lt, ph, pj: false, frontR: false, frontL: false, walk: 0, step: 0, lean: 0, pointArm: false, point: 0, brush: 0, brushAng: 0, brushFoam: false };
  let bob = 0;
  if (id === 2) {
    const H = hookAt(id, t);
    // the R (screen-left) arm is the POINT arm all shot: a fist at his side (under the blink) that comes at the lens 60-65
    body.pose = mixPose(P0.stand, P0.point, H.point);
    body.pointArm = true; body.point = H.point; body.frontR = true;
    Object.assign(head, mouthTL(f, [[56, "meh"], [63, "smirk"]]));
    head.brow = [-2 * H.smirk, 2 * H.smirk];
    head.browAsym = 9 * H.smirk;
  } else if (id === 6) {
    const M = mirrorAt(id, t), br = M.brush, out = 1 - br;
    head.hair = "bed";
    body.pj = true;
    // brushing (two drawings on frame pairs), then the brush comes out (462-468) and rests low in his hand
    const jig = br > 0.5 ? (ph ? 7 : -7) : 0, Pb: Pose = { ...P0.brush, R: { ...P0.brush.R, gp: [P0.brush.R.gp[0] + jig, P0.brush.R.gp[1] + (ph ? -2 : 2) * (br > 0.5 ? 1 : 0)] } };
    body.pose = mixPose(Pb, P0.brushDown, smooth(out));
    // (QA2 B#6) he lowers the brush, bristles down, behind the sink (put away): it is not drawn once out of sight (476)
    body.brush = f < 476 ? 1 : 0; body.brushAng = lerp(-0.1, 1.2, smooth(out)); body.brushFoam = br > 0.5;
    body.frontR = out < 0.7;
    head.foam = lerp(1, 0.55, smooth(out)) * (1 - 0.3 * rmp(f, 520, 40));
    Object.assign(head, mouthTL(f, [[416, "brush"], [464, "meh"], [562, "tight"], [584, "ooh"]], 2));   // (QA2 C#21) 2-frame swaps: no double mouth
    // brows: sleepy flat -> raised (curious, "look in a mirror") -> suspicious (inner down) -> up ("!?") -> still
    const [bi, bo] = keys(f, [[416, 3, 3], [468, -6, -4], [480, -8, -6], [562, -8, -6], [566, 16, -3], [584, 16, -3], [589, -10, -8]]   /* (QA2 B#10) brows down harder on the squint */);
    head.brow = [bi, bo];
    head.tilt = 0.03 * (1 - M.lean) * (f < 470 ? 1 : 0);
  } else if (id === 8) {
    const En = endAt(id, t), go = En.go, wk = En.stroll, step = Math.floor(f / 2) % 4;
    let P: Pose = P0.stand;
    P = mixPose(P, mixPose(P0.walkA, P0.walkB, [0, 0.5, 1, 0.5][step]), wk);
    P = mixPose(P, P0.okay, rmp(f, 850, 6) * (1 - go));
    P = mixPose(P, P0.slap, En.slap);
    P = mixPose(P, P0.limp, rmp(f, 940, 8));
    // (QA2 B#16) relaxed hands (fingers curled, not palms-forward "zombie" hands) whenever they just hang
    const relax = (A0: Pose["R"]) => (A0.hand === "rest" ? { ...A0, hand: "fist" as const } : A0);
    P = { ...P, R: relax(P.R), L: relax(P.L) };
    body.pose = P; body.walk = wk * rmp(f, 822, 6); body.step = step;
    body.frontR = body.frontL = En.slap > 0.02;
    bob = body.walk * (step % 2 ? 0.016 : 0);
    // (QA2 A#5) he TURNS to 3/4 screen-right as he sets off (920-926: face + body), walks INTO the pole face-first, squashes
    // flat against it (935-938), recoils back-left and turns back to us dazed (938-948)
    const turn = go * (1 - rmp(f, BEAT.bonk + 4, 9));
    head.shift = 0.9 * turn; body.turn = turn;
    head.squash = En.bonk;
    head.bump = rmp(f, BEAT.bonk + 1, 8);
    head.tilt = -0.16 * rmp(f, BEAT.bonk + 1, 4) * (1 - rmp(f, BEAT.bonk + 8, 8)) + 0.07 * Math.sin((f - 940) * 0.22) * En.daze;
    body.lean = -0.1 * rmp(f, BEAT.bonk + 1, 4) * (1 - rmp(f, BEAT.bonk + 8, 8)) + 0.03 * Math.sin((f - 940) * 0.22) * En.daze;
    head.slap = En.slap;
    head.marks = rmp(f, 889, 3) * (1 - rmp(f, 902, 16));
    head.blush = 0.6 * En.whistle;
    Object.assign(head, mouthTL(f, [[802, "meh"], [818, "pucker"], [851, "meh"], [857, "ooh"], [886, "squish"], [897, "wobble"], [905, "ooh"], [BEAT.bonk, "squish"], [BEAT.bonk + 6, "goofy"]], 2));   // (QA2 C#21)
    // brows: happy-up whistling, puzzled as the eyes drift, shocked on the slap, worried, dazed
    const [bi, bo] = keys(f, [[802, 0, 0], [818, -6, -8], [852, -4, -4], [858, -9, 3], [886, -14, -12], [897, -8, 2], [914, -10, 4], [BEAT.bonk, -16, -14], [BEAT.bonk + 8, 2, -6]]);
    head.brow = [bi, bo];
  }
  return { body, head, front: body.frontR || body.frontL, bob };
};

// ---------------- THE EDITOR ----------------
const ED_REST_R: P2 = [212, 744], ED_REST_L: P2 = [388, 744];
type EdFrame = { s: EdS; zF: number | null };
/** a palm target (world) -> his card's design units, as seen from the lens on his card plane */
const edUnits = (cam: CamInfo, P: V3, O: V3): P2 => toUnits(onPlane(cam, P, O[2]), O, EDITOR_SC);
const armTo = (palm: P2, out: number, hand: EdArm["hand"], ex = 0, front = false, prop?: EdArm["prop"]): EdArm => {
  const S0 = out < 0 ? ED_SR : ED_SL, w = wristFor(S0, palm, out);
  return { wr: w.wr, el: w.el, hand, ex, front, prop };
};
const edFrame = (id: number, t: number, lt: number, cam: CamInfo): EdFrame => {
  const f = F(t), ph = Math.floor(f / 2) % 2, O = editorAt(id, t), U = (P: V3) => edUnits(cam, P, O);
  const s: EdS = {
    R: armTo(ED_REST_R, -1, "rest", 0.2), L: armTo(ED_REST_L, 1, "rest", -0.2), face: { e: "deadpan" }, lid: q(lidAt(t, 11), 2), light: lt, ph,
    visor: 0, askew: 0, sh: 0, tilt: 0, walk: 0, step: Math.floor(f / 2) % 4, card: 0, cardC: [300, 640], sweat: 0, yawnK: 0,
  };
  let zF: number | null = null;
  const stampProp = { kind: "stamp" as const, inked: 1 };
  if (id === 3) {
    const Fi = filterAt(id, t);
    // ---- the screen-left arm holds the rubber STAMP all shot; it stamps the three cards 204-256 ----
    const grip = 0.14; // the stamp's rubber face -> its knob (where the palm grips), metres
    const hover = (i: number): V3 => { const c = cardPoint(i); return [c[0] + 0.03, c[1] + grip + 0.2, c[2] + 0.04]; };
    const touch = (i: number): V3 => { const c = cardPoint(i); return [c[0], c[1] + grip, c[2] + 0.04]; };
    if (f >= 200 && f < 258) {
      // (QA C#19) continuous hand-offs (each move starts from where the bounce off the last card is NOW: no snap on 215 / 230 /
      // 245), and the lift after the last stamp arcs OUT to screen-left, away from his face
      const on = (i: number) => mix3(hover(i), touch(i), Fi.stamp(i)), c2 = cardPoint(2), away: V3 = [c2[0] - 0.22, c2[1] + grip - 0.04, c2[2] + 0.04];
      let i = 0; while (i < 3 && f >= STAMPS[i] + 4) i++;
      let P: V3;
      if (i === 3) P = mix3(on(2), away, rmp(f, STAMPS[2] + 4, 4));
      else if (i > 0 && f < STAMPS[i] - 3) P = mix3(on(i - 1), hover(i), rmp(f, STAMPS[i - 1] + 4, STAMPS[i] - 3 - STAMPS[i - 1] - 4));
      else P = on(i);
      const palm = U(P), rest: P2 = [ED_REST_R[0] + 4, ED_REST_R[1] - 18];
      const into = rmp(f, 200, 8), outk = rmp(f, 248, 9), pm = mix2(mix2(rest, palm, into), rest, outk);
      // the stamping arm: elbow OUT + level with the fist (the forearm comes in from the side, the fist on the stamp's knob)
      const want: P2 = [pm[0] + 62, pm[1] + 52], dS: P2 = [want[0] - ED_SR[0], want[1] - ED_SR[1]], lS = Math.hypot(dS[0], dS[1]) || 1;
      const elS: P2 = [ED_SR[0] + (dS[0] / lS) * Math.min(lS, 104), ED_SR[1] + (dS[1] / lS) * Math.min(lS, 104)], wS: P2 = [pm[0] + 30, pm[1] + 4];
      const k2 = into * (1 - outk), arm0 = armTo(pm, -1, "fist", 0, true, stampProp);
      s.R = { ...arm0, el: mix2(arm0.el ?? elS, elS, k2), wr: mix2(arm0.wr, wS, k2) };
      zF = -1.2;
    } else s.R = armTo([ED_REST_R[0] + 4, ED_REST_R[1] - 18], -1, "fist", 0, false, stampProp);
    // ---- the screen-right arm: the DELETE slam (palm ON the cap), dusting off, the yawn, the gasp ----
    const raised: V3 = [HQ[0] + DELETE_L[0] - 0.03, DELETE_Y + 0.42, HQ[2] + DELETE_L[2] + 0.05];
    const cap: V3 = [HQ[0] + DELETE_L[0] - 0.01, DELETE_Y + 0.03 - 0.04 * Fi.press, HQ[2] + DELETE_L[2] + 0.05];
    if (f >= 150 && f < 186) {
      const palm = path2(f, [[150, ED_REST_L], [161, U(raised)], [166, U(cap)], [178, U(cap)], [186, [352, 660]]]);
      s.L = armTo(f >= 166 && f < 178 ? U(cap) : palm, 1, f < 161 ? "rest" : "open", f < 161 ? -0.2 : 0.25, true);
      zF = -1.2;
    } else if (f >= 186 && f < 198) {
      s.L = armTo(mix2([352 + (ph ? -6 : 6), 650 + (ph ? 8 : -8)], ED_REST_L, rmp(f, 193, 5)), 1, "open", -0.6);   // dusting his palm off on the vest
    } else if (f >= 250 && f < 284) {
      const k = rmp(f, 251, 6) * (1 - rmp(f, 276, 7));
      s.L = armTo(mix2(ED_REST_L, [ED_HEAD[0] + 10, ED_HEAD[1] + 40], k), 1, k > 0.5 ? "pat" : "rest", k > 0.5 ? -2.6 : -0.2);
    }
    if (f >= 306) {
      // THE GASP: both hands fly up beside his cheeks (the stamp still in his fist), the visor shoots up, sweat
      const k = rmp(f, 306, 5);
      s.L = armTo(mix2(ED_REST_L, [ED_HEAD[0] + 92, ED_HEAD[1] + 30], k), 1, k > 0.5 ? "splay" : "rest", k > 0.5 ? 0.3 : -0.2);
      s.R = armTo(mix2([ED_REST_R[0] + 4, ED_REST_R[1] - 18], [ED_HEAD[0] - 96, ED_HEAD[1] + 36], k), -1, "fist", 0, false, stampProp);
      s.visor = rmp(f, 308, 4); s.sweat = rmp(f, 312, 6); s.sh = 10 * k;
    }
    s.walk = rmp(f, 194, 3) * (1 - rmp(f, 205, 3));
    const X = exprTL(f, [[100, "deadpan"], [155, "determined"], [177, "smug"], [200, "stern"], [251, "yawn"], [279, "deadpan"], [307, "pop"]]);
    s.face = { e: X.e, look: X.e === "deadpan" && f < 150 ? [0, -0.9] : X.e === "stern" ? [-0.9, 0.3] : X.e === "deadpan" && f > 280 ? [0, -0.7] : [0, 0], shake: ph, k: 1 };
    s.lid = Math.max(s.lid, X.lid);
    s.yawnK = X.e === "yawn" ? 1 : 0;
  } else if (id === 5) {
    const So = sorryAt(id, t), y = lerp(690, 640, So.card) - 10 * So.shrug;
    s.card = 1; s.cardC = [300, y];
    s.sh = 26 * So.shrug; s.tilt = 0.06 * So.shrug;
    // (QA C#21) elbows DOWN at his sides, the forearms coming forward (foreshortened) to the card's edges: no scarecrow
    // arms; the shrug lifts the shoulders + elbows together (the head sinks between them)
    const elbowDown = (S0: P2, palm: P2, out: number, ex: number): EdArm => {
      const el: P2 = [S0[0] + out * 22, S0[1] + 96 - 0.7 * s.sh], d: P2 = [palm[0] - el[0], palm[1] - el[1]], l = Math.hypot(d[0], d[1]) || 1;
      return { wr: [palm[0] - (d[0] / l) * ED_PALM, palm[1] - (d[1] / l) * ED_PALM], el, hand: "grip", ex, front: false };
    };
    s.R = elbowDown(ED_SR, [300 - SORRY_W / 2 + 2, y + 18], -1, 0.5);
    s.L = elbowDown(ED_SL, [300 + SORRY_W / 2 - 2, y + 18], 1, -0.5);
    const X = exprTL(f, [[385, "deadpan"], [395, "shrug"], [410, "deadpan"]]);
    s.face = { e: X.e, look: [0, 0] }; s.lid = Math.max(q(lidAt(t, 11), 2) * (f < 400 ? 0 : 1), X.lid);
  } else if (id === 7) {
    const Sp = spliceAt(id, t), SN: V3 = [HQ[0] + SPLICER_L[0], SPLICER_Y + 0.06, HQ[2] + SPLICER_L[2]];
    zF = HQ[2] - 0.95;
    const restR: V3 = [SN[0] - 0.36, SPLICER_Y + 0.03, SN[2] + 0.12], restL: V3 = [SN[0] + 0.3, SPLICER_Y + 0.03, SN[2] + 0.12];
    const ready: V3 = [SN[0] - 0.2, SN[1] + 0.07, SN[2] + 0.05], lift: V3 = [SN[0] - 0.24, SN[1] + 0.12, SN[2] + 0.05];
    const snipAng = (palm: P2) => { const tg = U(SN); return Math.atan2(tg[1] - palm[1], tg[0] - palm[0]); };
    // the screen-left arm: the giant SCISSORS (blades close ON SNIP_AT on each SNIPS frame)
    let pR: P2, open = 0, rot = 0;
    const aim = snipAng(U(ready));
    if (f < 648) { pR = U(restR); rot = 0.1; }
    // (QA2 B#9) after the snip the scissors lift a little off the strip (elbow out, the hand at bench height: one connected arm)
    else if (f < 672) { pR = path2(f, [[648, U(restR)], [656, U(ready)], [664, U(ready)], [672, U(lift)]]); rot = lerp(0.1, aim, rmp(f, 648, 7)); open = rmp(f, 650, 5) * (1 - Sp.snip) * (f < 663 ? 1 : 0); }
    else if (f < 752) { pR = path2(f, [[672, U(lift)], [690, U(lift)], [700, U(restR)], [752, U(restR)]]); rot = lerp(aim, 0.1, rmp(f, 690, 10)); }
    else if (f < 790) {
      // THE MAD BARBER: two drawings on frame pairs, closing exactly on the rapid snips
      const fr = Sp.frantic, jx = ph ? -0.06 : 0.05, jy = ph ? 0.05 : -0.02;
      const a: V3 = [ready[0] + jx * fr, ready[1] + jy * fr, ready[2]];
      pR = path2(f, [[752, U(restR)], [758, U(a)], [786, U(a)], [790, U(restR)]]);
      if (f >= 758 && f < 786) pR = U(a);
      rot = lerp(0.1, aim, rmp(f, 752, 6) * (1 - rmp(f, 786, 4))) + (ph ? 0.2 : -0.15) * fr; open = fr * (ph ? 0.95 : 0.35) * (1 - Sp.snip);
    } else { pR = U(restR); rot = 0.1; }
    s.R = { ...armTo(pR, -1, "fist", 0, true, { kind: "scissors", open, rot }) };
    // the screen-right arm: hand on the bench; the TAPE (700-712), the tidy pat (712-722)
    let pL: P2 = U(restL), hL: EdArm["hand"] = "rest", tape = false;
    if (f >= 692 && f < 732) {
      const join: V3 = [SN[0] + 0.03, SN[1] + 0.02, SN[2] + 0.06];
      const pat = f >= 712 && f < 724 ? (Math.floor((f - 712) / 3) % 2 ? 0.035 : 0) : 0;
      // (QA2 A#3) he tears a strip off the TAPE DISPENSER (698: the tape comes out of it), then presses it ON the film join
      const disp: V3 = [HQ[0] + TAPE_L[0], SPLICER_Y + 0.1, HQ[2] + TAPE_L[2]];
      pL = path2(f, [[692, U(restL)], [698, U(disp)], [700, U(disp)], [705, U([join[0], join[1] + 0.05, join[2]])], [710, U(join)], [724, U(join)], [732, U(restL)]]);
      if (pat) pL = U([join[0], join[1] + pat, join[2]]);
      hL = f < 712 ? "grip" : "open"; tape = f >= 698 && f < 712;
    }
    s.L = { ...armTo(pL, 1, hL, -0.2, true, tape ? { kind: "tape", rot: Math.PI } : undefined) };
    s.askew = 0.22 * Sp.frantic; s.sweat = Sp.frantic;
    // (QA2 B#8) every expression change CROSS-FADES over 5 frames (no 1-frame face pops at 664 / 697)
    const EK: [number, Expr][] = [[612, "intent"], [648, "determined"], [664, "smug"], [695, "intent"], [713, "proud"], [732, "itMeh"], [755, "gamer"], [787, "relieved"]];
    const fc = (e: Expr): FaceS => ({ e, look: f < 645 ? [0, -0.8] : e === "gamer" ? [0.3, 0.6] : [0, 0.5], shake: ph });
    let i7 = 0; while (i7 < EK.length - 1 && f >= EK[i7 + 1][0] - 2) i7++;
    const fk7 = i7 > 0 ? smooth((f - (EK[i7][0] - 2) + 1) / 6) : 1;
    if (fk7 < 1) { s.face = fc(EK[i7 - 1][1]); s.face2 = fc(EK[i7][1]); s.fk = q(fk7, 8); } else s.face = fc(EK[i7][1]);
    s.lid = q(lidAt(t, 11), 2) * (fk7 < 1 ? 0 : 1);
  }
  return { s, zF };
};

export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t), place = SHOTS[id - 1].place;
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, o: { yaw?: number; roll?: number; size?: [number, number, number]; cap?: number } = {}) =>
    out.places.push({ key, draw, x: P[0], y: P[1], z: P[2], scale, yaw: o.yaw, roll: o.roll, size: o.size ?? tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, o.cap ?? 2048) });
  // ---------------- BEAN (shots 2, 4, 6, 8; shot 1 is his POV: no BEAN) ----------------
  if (id !== 1 && place !== "hq") {
    const O0 = beanAt(id, t), HW: V3 = [O0[0] + (N_HEAD[0] - 300) * BU, O0[1] + (975 - N_HEAD[1]) * BU, O0[2]];
    if (id === 4) {
      const M = memeAt(id, t), ph = M.buzz;
      const body: NBodyS = { pose: jitter(P0.meme, ph, 4 + 4 * M.unsee), light: lt, ph, pj: false, frontR: true, frontL: true, walk: 0, step: 0, lean: 0, pointArm: false, point: 0, brush: 0, brushAng: 0, brushFoam: false, hk: 0.34 };
      const ms: MemeS = { light: lt, buzz: ph, unsee: q(M.unsee, 12), sweat: q(M.sweat, 8) };
      const bk = fkey({ ...body, m: 1 });
      push(`beanB|${bk}`, (p) => nBody(p, body), O0, BEAN_SC, { yaw: 0 });
      const HO: V3 = [HW[0], HW[1] - (975 - HEAD_CY) * SU * HEAD_S, O0[2] + 0.035];
      push(`beanM|${fkey(ms)}`, view(BU, O0, HEAD_S, HO, (p) => nMeme(p, ms)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HW, 2.16 * HEAD_S) });
      const FO: V3 = [HW[0], HW[1] - (975 - FRONT_CY) * SU * FRONT_S, O0[2] + 0.06];
      push(`beanF|${bk}`, view(BU, O0, FRONT_S, FO, (p) => nFront(p, body)), FO, FRONT_S, { yaw: 0, size: tierOf(id, t, cam, HW, 2.16 * FRONT_S) });
    } else {
      const Bf = beanFrame(id, t, lt), O: V3 = [O0[0], O0[1] + Bf.bob, O0[2]];
      const bk = fkey({ ...Bf.body, pose: { R: [Bf.body.pose.R.el, Bf.body.pose.R.gp, Bf.body.pose.R.hand], L: [Bf.body.pose.L.el, Bf.body.pose.L.gp, Bf.body.pose.L.hand], sh: Bf.body.pose.sh } });
      push(`beanB|${bk}`, (p) => nBody(p, Bf.body), O, BEAN_SC, { yaw: 0 });
      const HWb: V3 = [HW[0], HW[1] + Bf.bob, HW[2]], HO: V3 = [HWb[0], HWb[1] - (975 - HEAD_CY) * SU * HEAD_S, O[2] + 0.035];
      push(`beanH|${fkey(Bf.head)}`, view(BU, O, HEAD_S, HO, (p) => nHead(p, Bf.head)), HO, HEAD_S, { yaw: 0, size: tierOf(id, t, cam, HWb, 2.16 * HEAD_S) });
      if (Bf.front) {
        const FO: V3 = [HWb[0], HWb[1] - (975 - FRONT_CY) * SU * FRONT_S, O[2] + 0.06];
        push(`beanF|${bk}`, view(BU, O, FRONT_S, FO, (p) => nFront(p, Bf.body)), FO, FRONT_S, { yaw: 0, size: tierOf(id, t, cam, HWb, 2.16 * FRONT_S) });
      }
    }
  }
  if (place === "hq") {
    // ---------------- the EDITOR (shots 3, 5, 7) ----------------
    const { s, zF } = edFrame(id, t, lt, cam), O = editorAt(id, t), ek = fkey(s);
    const size = tierOf(id, t, cam, at(O, 0, 1.4, 0), 1.5);
    push(`editor|${ek}`, (p) => drawEditor(p, s, "body"), O, EDITOR_SC, { yaw: 0, size });
    const C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
    if (zF !== null && (s.R.front || s.L.front) && C[2] - O[2] > 0.5 && C[2] - zF > 0.3) {
      // the FRONT layer: the same drawing projected from the lens onto the plane z = zF (exact for parallel planes)
      const k = (zF - C[2]) / (O[2] - C[2]), FO: V3 = [C[0] + (O[0] - C[0]) * k, C[1] + (O[1] - C[1]) * k, zF];
      const frantic = id === 7 ? spliceAt(id, t).frantic : 0, ph = Math.floor(f / 2) % 2;
      push(`edFront|${ek}`, (p) => { drawEditor(p, s, "front"); if (frantic > 0.3) { const w = s.R.wr; barberArcs(p, [w[0] + 30, w[1] - 30], ph); } }, FO, EDITOR_SC * k, { yaw: 0, size });
    }
  }
  return out;
};

// contract self-checks: BEAN's drawn screen-right eye == the portal face (centre + iris radius)
const near = (a: number, b: number, e: number) => Math.abs(a - b) <= e;
if (!near(EYE_X * BU, EYEP_L[0] - BEAN_L[0], 0.0015) || !near((975 - (N_HEAD[1] + EYE_Y)) * BU, EYEP_L[1] - BEAN_L[1], 0.0015) || !near(2 * IRIS_P * BU, EYEP_D, 1e-6) || IRIS_P * 1.42 > SCLERA[0] + 0.5)
  console.warn("cast: BEAN's screen-right eye is off the EYEP_L / EYEP_D contract");
void edIK; void ED_SR; void ED_SL; void SNIPS; void clamp01; void SORRY_H;
