// OWNER: cast agent. Every CHARACTER card for "Secret Tunnel" (Canvas2D cards, ink outlines; drawings in cast_kit.ts,
// cast_bean.ts, cast_folk.ts, cast_mol.ts, cast_doc.ts). All pure functions of (id, t) keyed off story.ts state
// functions (hookAt, earAt, airAt, peakAt, balAt, bolAt, endAt). Expressions land 0-3 frames before their word (the
// story ramps already lead). One feeling per line; BEAN's MEME face ONLY in shot 3 (the peak).
// CONTRACTS (world metres):
//   BEAN: BEAN_SC 0.62 = his body scale (1 bean unit = SU * 0.62 m). His card is a WIDER canvas (card scale BEAN_CARD 0.8,
//         body inside at BEAN_SC) so the meme's up-blown hair, the launched neck pillow and the flung arms fit. Soles at
//         BEAN_PLANE, card plane 4 cm in front (z 0.04 = EAR_L's z), yaw FIXED 0. The head is SOLVED from EAR_L: his
//         LEFT ear (screen right) is drawn exactly on EAR_AT in shots 1 + 3, and the head never leans after "secret".
//   PASSENGERS: seated cards in the rows behind (PAX_SC 0.7): baby (aisle seat behind BEAN), headphones, reader, snoozer..
//   ATTENDANT: steps in from ATT_FROM (the aisle, just off screen right) to ATT_AT over 1010-1032 (while the camera is
//         still on the pudding close-up) and leans toward BEAN; ATT_CARD 1.0 with her body at ATT_SC inside.
//   MOLECULES: molsAt(id,t).p = the drawing's CENTRE (card soles MOL_H*a below it); a = scale (cards are alpha-tested:
//         leavers SHRINK away, never fade or pop). Riders in the tube always stay ahead of the RUSH camera.
//   GUARD: card origin at GUARD_AT, shifted up to 0.2 m toward the tunnel mouth while he bear-hugs it (228 -> 520).
//   DOCTOR / PATIENT: yaw FIXED 0 (facing the cameras, +z). The patient's card sits 2 cm in front of PATIENT_AT so his
//         sore ear lands on PATIENT_EAR. The doctor's hand pinching the PATIENT's nose is drawn on the patient's card
//         (in front of his face); the doctor's arm reaches to it (projected through the live camera).
import { Pen } from "../bridge/toon";
import { Stage, CamInfo, SU, hh, lidAt, q, prepStage, blob } from "../bridge/cast";
import { PLANE, BOLOGNA, V3, EAR_L, FPS, BEAT, W, AIR_N, AIR_LOW, SHOTS, smooth, clamp01, camAt, hookAt, earAt, peakAt, bolAt, endAt } from "./story";
import { GUARD_AT, IN_BOX, OUT_BOX, DOOR_AT, DRUM_AT, DRUM_R, OPENING_AT, TUBE_PATH, tubeAt, drumBulge } from "./ear";
import { STOOL_AT } from "./sets";
import { puddingAt, PUDDING_R } from "./props";
import { P2, FaceS, spring } from "./cast_kit";
import { BeanS, BeanPose, drawBean, B_A, EAR_DX } from "./cast_bean";
import { drawPax, PaxS, drawAtt, AttS, ATT_HEAD, drawGuard, GuardS, GuardMode, GUARD_HEAD, drawPatient, PatS, PAT_HEAD, PAT_A } from "./cast_folk";
import { drawMol, MolS, MolMood, MOL_CY } from "./cast_mol";
import { drawDoc, DocS, DocMode, DOC_HEAD } from "./cast_doc";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
// ---------------- CONTRACTS (world metres) ----------------
/** BEAN's body scale (kid; SEATED in the window seat: head centre ~0.97 m); his card itself is BEAN_CARD (wider) */
export const BEAN_SC = 0.62;
/** BEAN in the cabin: soles (seated in the left window seat of row 1), card yaw FIXED 0 (facing +z) in shots 1, 3, 6 */
export const BEAN_PLANE: V3 = at(PLANE, -1.05, 0, 0);
/** BEAN's LEFT ear (screen right): EXACTLY story EAR_L (the x-ray cutaway + dive target; his ear is drawn there) */
export const EAR_AT: V3 = at(PLANE, ...EAR_L);
/** background passengers (soles, seated) in the rows behind BEAN: heads peek over the seat backs.
 *  0 the baby (cries in shot 1, grins in 3 + 6), 1 headphones, 2 reader, 3 snoozer, 4 reader (b), 5 snoozer (b) */
export const PASSENGERS: V3[] = [at(PLANE, -0.55, 0, -0.85), at(PLANE, 0.55, 0, -0.85), at(PLANE, 1.05, 0, -1.7), at(PLANE, -1.05, 0, -2.55), at(PLANE, 0.55, 0, -3.4), at(PLANE, -0.55, 0, -4.25)];
/** the FLIGHT ATTENDANT (shot 6): steps in from ATT_FROM (the aisle, just off screen right) to ATT_AT (soles) and leans
 *  toward BEAN */
export const ATT_FROM: V3 = at(PLANE, 0.22, 0, 0.95), ATT_AT: V3 = at(PLANE, -0.42, 0, 0.32);
export const ATT_SC = 0.78;
const attU = (id: number, t: number) => (id === 6 ? smooth((t * FPS - (BEAT.attendant - 17)) / 22) : 0);
export const attAt = (id: number, t: number): V3 => {
  const u = attU(id, t);
  return [ATT_FROM[0] + (ATT_AT[0] - ATT_FROM[0]) * u, 0, ATT_FROM[2] + (ATT_AT[2] - ATT_FROM[2]) * u];
};
/** the ear folk: the GUARD (a beefy muscle bouncer by the tunnel mouth, soles) + the AIR MOLECULES (small cards) */
export { GUARD_AT };
export const FOLK_SC = 0.5, MOL_SC = 0.16;
/** one air molecule at (id,t): world centre, which side, its index (stable: drawings vary by i), a mood key */
export type Mol = { p: V3; side: "out" | "in"; i: number; mood: string; a: number };
/** Bologna: the DOCTOR (powdered wig, stands; steps in to the patient on bolAt.nose2), the PATIENT (seated on the
 *  stool, bandaged sore ear), the patient's sore EAR (the pus blob's origin: fx) */
export const DOC_AT: V3 = at(BOLOGNA, -0.5, 0, -1.3), DOC_NEAR: V3 = at(BOLOGNA, -0.15, 0, -1.25);
export const DOC_SC = 0.72;
export const docAt = (id: number, t: number): V3 => { const u = bolAt(id, t).nose2; return [DOC_AT[0] + (DOC_NEAR[0] - DOC_AT[0]) * u, 0, DOC_AT[2] + (DOC_NEAR[2] - DOC_AT[2]) * u]; };
export const PATIENT_AT: V3 = [STOOL_AT[0], 0, STOOL_AT[2]];
export const PATIENT_EAR: V3 = at(BOLOGNA, 0.22, 1.15, -1.08);

// ---------------- helpers ----------------
const F = (t: number) => Math.round(t * FPS);
const T = (f: number) => f / FPS;
const fkey = (o: object) => JSON.stringify(o, (_k, v) => (typeof v === "number" ? Math.round(v * 100) / 100 : v));
const blinkAt = (t: number, i: number, swaps: number[] = []) => q(lidAt(t, i, swaps), 2);
const lerp3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/** draw at an inner scale k (and a squash sq) about the soles (300, 975) */
const inner = (k: number, sq: number, fn: (p: Pen) => void) => (p: Pen) => {
  const g = p.g; g.save(); g.translate(300, 975); g.scale(k * (1 + 0.5 * sq), k * (1 - sq)); g.translate(-300, -975); fn(p); g.restore();
};
/** a design-unit point on a yaw-0 card (soles A, unit u m) -> world */
const toW = (A: V3, P: P2, u: number): V3 => [A[0] + (P[0] - 300) * u, A[1] + (975 - P[1]) * u, A[2]];
/** a world point seen through the camera, projected onto a yaw-0 card plane (soles A, unit u) -> design units */
const onCard = (cam: CamInfo, A: V3, P: V3, u: number): P2 => {
  const c = cam.pos, dz = P[2] - c.z, k = Math.abs(dz) > 1e-4 ? (A[2] - c.z) / dz : 1;
  return [300 + (c.x + (P[0] - c.x) * k - A[0]) / u, 975 - (c.y + (P[1] - c.y) * k - A[1]) / u];
};
const lightOf = (cam: CamInfo) => {
  const sun = cam.sun;
  if (!sun) return -2.3;
  const sx = sun.x * cam.right.x + sun.z * cam.right.z, sy = -sun.y;
  return Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
};
/** canvas tier from the card's projected height on the 2560-px final (textures <= 2048) */
const tierOf = (id: number, t: number, cam: CamInfo, P: V3, cardH: number, cap = 2048): [number, number, number] => {
  const s = SHOTS[id - 1], c = camAt(id, Math.max(s.a, Math.min(s.b, F(t)))), th = Math.tan((c.fov * Math.PI) / 360);
  const d = Math.max(0.3, Math.hypot(P[0] - cam.pos.x, P[1] - cam.pos.y, P[2] - cam.pos.z)), px = (cardH / (2 * d * th)) * 2560;
  const h = Math.min(cap, px < 330 ? 400 : px < 700 ? 800 : px < 1150 ? 1280 : 2048);
  return [Math.round(h * 0.6), h, h / 1000];
};

// ---------------- BEAN ----------------
const BEAN_CARD = 0.8, BK = BEAN_SC / BEAN_CARD, U = SU * BEAN_SC;
const BEAN_A: V3 = [BEAN_PLANE[0], BEAN_PLANE[1], EAR_AT[2]];
/** the head centre solved from EAR_L (the ear ellipse sits at (+0.98 a, +0.08 a) from the head centre) */
const B_HEAD: P2 = [300 + (EAR_AT[0] - BEAN_A[0]) / U - EAR_DX, 975 - (EAR_AT[1] - BEAN_A[1]) / U - 0.08 * B_A];
type BeanRig = { s: BeanS; sq: number; tipW?: V3 };
const beanShot1 = (t: number, light: number): BeanRig => {
  const H = hookAt(1, t), f = F(t);
  let fe: FaceS = { e: "worry" }, pose: BeanPose = "rest", tilt = 0, lean: P2 = [0, 0], lid = 0;
  if (H.curious > 0.5) { fe = { e: "peek", look: [1, -0.7] }; pose = "chin"; lid = blinkAt(t, 3); }
  else if (H.secret > 0.5) { fe = { e: "sly", look: [-1, 0] }; pose = "whisper"; }
  else if (H.wince > 0.5) { const b = Math.floor(f / 4) % 2; fe = { e: "ouch", shake: b }; pose = "wince"; tilt = -0.07 - 0.015 * b; lean = [-5, 4 + 2 * b]; }
  else lid = blinkAt(t, 3);
  // from "secret" on (the x-ray cutaway covers x > -1.03 round his ear) his face turns 3/4 toward the window: both eyes stay left of x -1.03
  const shift = H.secret > 0.5 || H.curious > 0.5 || H.xray > 0.01 ? -0.6 : 0;
  return { s: { face: fe, lid, tilt, light, pose, head: B_HEAD, lean, shift }, sq: 0 };
};
const beanShot3 = (t: number, light: number): BeanRig => {
  const f = F(t), P = peakAt(3, t), b = f % 2, amp = 1 - 0.6 * P.settle;
  const k = Math.min(1.25, Math.max(0.85, spring(t - T(BEAT.peak) + 0.06, 20, 7)));
  const s: BeanS = { face: { e: "pop", k: q(k * (1 - 0.15 * P.settle), 20), shake: b }, lid: 0, tilt: (b ? 0.02 : -0.02) * amp, light, pose: "fling", head: B_HEAD, lean: [(b ? 2 : -2) * amp, 0], meme: true, buzz: b };
  const d = f - BEAT.peak, sq = d >= 0 && d < 8 ? -0.06 * Math.exp(-d / 2.5) * Math.cos(d * 1.1) : 0; // the jolt (stretch up)
  return { s, sq };
};
const beanShot6 = (t: number, light: number, cam: CamInfo | null): BeanRig => {
  const E = endAt(6, t), f = F(t);
  const down = E.lookDown > 0.5;
  const fe: FaceS = down ? { e: "downDead", look: [0.3, 1] } : { e: "deadpan", look: attU(6, t) > 0.5 ? [1, -0.1] : [0, 0] };
  const s: BeanS = { face: fe, lid: down ? 0 : blinkAt(t, 5, [T(BEAT.lookDown) + 0.07]), tilt: down ? 0.07 : 0, light, pose: "spoon", head: B_HEAD, lean: down ? [6, 14] : [0, 0] };
  let tipW: V3 | undefined;
  if (f >= BEAT.slide - 6) { // the finger: reaches for the cup's far rim, then pushes it away (follows the cup)
    const cup = puddingAt(6, t), Pw: V3 = [cup[0] - PUDDING_R * 0.75, cup[1] + 0.008, cup[2]]; // the far-left rim, from above (the tray hides anything lower)
    const c = cam ? onCard(cam, BEAN_A, Pw, U) : ([370, 590] as P2), u = smooth((f - (BEAT.slide - 6)) / 6);
    const rest: P2 = [392, 520], tip: P2 = [rest[0] + (c[0] - rest[0]) * u, rest[1] + (c[1] - rest[1]) * u];
    s.pose = "slide"; s.tip = [q(tip[0], 0.5), q(tip[1], 0.5)];
    tipW = toW(BEAN_A, s.tip, U);
  }
  return { s, sq: 0, tipW };
};
const beanRig = (id: number, t: number, light = -2.3, cam: CamInfo | null = null): BeanRig | null =>
  id === 1 ? beanShot1(t, light) : id === 3 ? beanShot3(t, light) : id === 6 ? beanShot6(t, light, cam) : null;

// ---------------- the AIR MOLECULES ----------------
const EX = DRUM_AT[0];
const MOL_H = (975 - MOL_CY) * SU * MOL_SC; // centre above the soles at a = 1
/** where the RUSH camera is along the tube (u; negative = still in the room) */
const tubeLen = (() => { let L = 0; for (let i = 1; i < TUBE_PATH.length; i++) L += Math.hypot(TUBE_PATH[i][0] - TUBE_PATH[i - 1][0], TUBE_PATH[i][1] - TUBE_PATH[i - 1][1], TUBE_PATH[i][2] - TUBE_PATH[i - 1][2]); return L; })();
const camTubeU = (f: number) => {
  const c = camAt(2, f).pos;
  if (c[2] > DOOR_AT[2]) return -(c[2] - DOOR_AT[2]) / tubeLen;
  let best = 0, bd = Infinity;
  for (let k = 0; k <= 60; k++) { const u = k / 60, p = tubeAt(u), d = Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2]); if (d < bd) { bd = d; best = u; } }
  return best;
};
/** an inside molecule's home (centre): a crowd on the rug (3 loose rows) + a few floating, clear of the guard + mouth */
const homeIn = (i: number, t = 0): V3 => {
  const col = i % 5, row = Math.floor(i / 5), fl = i % 4 === 3;
  const x = -1.45 + col * 0.5 + 0.16 * (hh(i, 4) - 0.5), z = -1.15 + row * 0.48 + 0.14 * (hh(i, 6) - 0.5);
  // (qa1) the few floaters DROP to the floor as the crowd plants itself ("stays" 406: thump), so nobody hangs in mid-air
  // under the wide "put" / "bulges" shots (they read as floating feet)
  const land = smooth((t - (W.stays - 0.45)) / 0.3), drop = land * land;
  const y = fl ? (0.55 + 0.5 * hh(i, 5)) * (1 - drop) : 0;
  return [EX + Math.max(IN_BOX.x0 - EX, Math.min(IN_BOX.x1 - EX - 0.6, x)), y + MOL_H, Math.min(0.0, z)];
};
const homeOut = (i: number, t: number): V3 => [
  OUT_BOX.x0 + 0.15 + (OUT_BOX.x1 - OUT_BOX.x0 - 0.3) * hh(i, 1) + 0.03 * Math.sin(t * 1.1 + i * 2),
  OUT_BOX.y0 + 0.12 + (OUT_BOX.y1 - OUT_BOX.y0 - 0.45) * hh(i, 2) + 0.04 * Math.sin(t * 1.7 + i), OUT_BOX.z0 + 0.1 + (OUT_BOX.z1 - OUT_BOX.z0 - 0.2) * hh(i, 3)];
/** the membrane's underside / top height at radius r from the drum centre */
const drumY = (id: number, t: number, r: number) => DRUM_AT[1] + drumBulge(id, t) * Math.max(0, 1 - (r / DRUM_R) ** 2);
/** every visible air molecule at (id,t): OUTSIDE ones float in the canal (they drift away toward the opening on thin,
 *  waving bye; the leaving ones SHRINK away, never pop), INSIDE ones crowd the room (chill -> plant themselves -> press
 *  up under the dome on bulge -> stream into the mouth + down the tube on rush: tubeAt). a = 0..1 scale. fx reads this
 *  for speech bubbles (mood "float" | "bye" | "brr" | "boing" | "tea" | "cards" | "lounge" | "cross" | "sit" | "sign" |
 *  "squash" | "push" | "wheee" | "wave"). */
export const molsAt = (id: number, t: number): Mol[] => {
  const out: Mol[] = [];
  if (id !== 2 && id !== 4) return out;
  const f = F(t);
  if (id === 4) { // BALANCED: five above the drum + five below, waving at each other through it
    for (let i = 0; i < AIR_LOW; i++) {
      const an = -2.4 + i * 1.2 + 0.3 * hh(i, 11), r = 0.45 + 0.35 * hh(i, 12);
      out.push({ side: "out", i, mood: "wave", a: 1, p: [DRUM_AT[0] + r * Math.cos(an), drumY(id, t, r) + MOL_H, DRUM_AT[2] + 0.55 * r * Math.sin(an)] });
      // (qa1) the inside five STAND on the floor round the rug, waving up at the drum (they used to hang in mid-air)
      out.push({ side: "in", i, mood: "wave", a: 1, p: [EX - 0.95 + i * 0.36 + 0.08 * (hh(i, 13) - 0.5), MOL_H, -0.75 + 0.3 * hh(i, 14)] });
    }
    return out;
  }
  const e = earAt(id, t);
  // ---- OUTSIDE (the canal) ----
  const thinL = clamp01((t - (W.outside - 0.25)) / (W.thinner + 0.55 - W.outside + 0.25));
  const bulgeM = drumBulge(id, t);
  for (let i = 0; i < AIR_N; i++) {
    let p = homeOut(i, t), mood = "float", a = 1;
    if (i >= AIR_LOW) {
      const k = AIR_N - 1 - i, lv = smooth((thinL - (k / 9) * 0.62) / 0.38);
      if (lv > 0.995) continue;
      if (lv > 0.001) {
        const tgt: V3 = [OPENING_AT[0] + 0.2 * (hh(i, 7) - 0.5), OPENING_AT[1] + 0.15 * (hh(i, 8) - 0.5), OPENING_AT[2] + 0.3];
        p = lerp3(p, tgt, lv); p[1] += 0.25 * Math.sin(Math.PI * lv);
        a = 1 - smooth(lv); mood = "bye";
      }
    } else if (thinL > 0.5) {
      mood = "brr";
      p = [p[0] + (f % 2 ? 0.008 : -0.008), p[1], p[2]];
      if (i === 1 && bulgeM > 0.12) { // one of the shivering few bounces on the dome like a trampoline
        const r = 0.28, hop = 0.32 * Math.abs(Math.sin(t * 6.5));
        p = [DRUM_AT[0] + r, drumY(id, t, r) + hop + MOL_H, DRUM_AT[2] + 0.15];
        mood = "boing";
      }
    }
    if (a > 0.03) out.push({ side: "out", i, mood, a, p });
  }
  // ---- INSIDE (the room) ----
  const press = smooth(e.bulge / 0.35), gulpY = -0.07 * e.gulp;
  const rr = clamp01((t - (W.air3 - 0.25)) / (T(BEAT.peak) - W.air3 + 0.25)), camU = f >= 600 ? camTubeU(f) : -1;
  const signUp = smooth((t - (W.put - 0.12)) / 0.15);
  for (let i = 0; i < AIR_N; i++) {
    const home = homeIn(i, t);
    // pressed up under the dome: a top layer squashed flat against the membrane (just under the hoop, so the wide
    // cameras see them), a second layer below pushing them up (arms up)
    const layer = i % 3 === 2 ? 1 : 0, r = 0.12 + 0.8 * ((i * 0.618) % 1), an = Math.PI * (0.15 + 0.7 * hh(i, 9)) + (i % 2 ? Math.PI : 0);
    const under: V3 = [DRUM_AT[0] + r * Math.cos(an), Math.min(drumY(id, t, r), DRUM_AT[1] + 0.04) - 0.075 - 0.24 * layer, DRUM_AT[2] + 0.5 * r * Math.sin(an) + 0.25];
    let p = lerp3(home, under, press), mood: string = i % 3 === 0 ? "tea" : i % 3 === 1 ? "cards" : "lounge", a = 1;
    p[1] += gulpY + (press < 0.01 && home[1] > MOL_H + 0.05 ? 0.03 * Math.sin(t * 2 + i) * clamp01((home[1] - MOL_H - 0.05) / 0.2) : 0);
    if (home[1] > MOL_H + 0.1) mood = "float"; // (qa1) an airborne one floats on purpose (arms out, legs dangling), not standing on thin air
    if (e.stay > 0.5) mood = i === 8 ? "sit" : i === 12 && signUp > 0.01 ? "sign" : "cross";
    if (press > 0.5) mood = layer ? "push" : "squash";
    if (i >= AIR_LOW && rr > 0) { // the RUSH: into the mouth, then down the slide (always ahead of the riding camera)
      const k = AIR_N - 1 - i, lv = clamp01((rr - k * 0.045) / 0.5);
      if (lv > 0) {
        const mouth: V3 = [DOOR_AT[0] + 0.12 * (hh(i, 15) - 0.5), DOOR_AT[1] - 0.12 + MOL_H * 0.4, DOOR_AT[2] + 0.28];
        if (lv < 0.3) { // (qa1) slide ACROSS under the hoop first, then drop to the mouth (no detour through the top-left watermark)
          const ax = smooth(Math.min(1, lv / 0.18)), ay = smooth(lv / 0.3);
          p = [p[0] + (mouth[0] - p[0]) * ax, p[1] + (mouth[1] - p[1]) * ay * ay, p[2] + (mouth[2] - p[2]) * ax];
        }
        else {
          let u = ((lv - 0.3) / 0.7) * 0.95;
          if (camU > -0.5) u = Math.max(Math.min(u, camU + 0.2 + 0.03 * k), Math.min(0.97, camU + 0.07 + 0.022 * k)); // (cam) a little way ahead of the riding lens (not far down the slide): the WHEEE crowd stays in frame
          const c = tubeAt(u);
          p = [c[0] + 0.24 * (hh(i, 16) - 0.5), c[1] - 0.2 + MOL_H, c[2]]; // (qa1) spread across the slide (not one stacked totem)
          a = 1 - 0.4 * u;
        }
        mood = "wheee";
      }
    } else if (i < AIR_LOW && rr > 0.15) mood = "wave";
    out.push({ side: "in", i, mood, a, p });
  }
  return out;
};

// ---------------- the GUARD ----------------
const GUARD_CARD = 0.8, GK = FOLK_SC / GUARD_CARD, GU = SU * FOLK_SC;
const guardRig = (id: number, t: number): { mode: GuardMode; A: V3 } => {
  const f = F(t);
  if (id === 4) return { mode: "thumbs", A: GUARD_AT };
  const e = earAt(id, t);
  const hugK = e.squeeze * (1 - smooth((t - (W.yawn - 0.3)) / 0.25));
  let mode: GuardMode = "cross";
  if (e.yawn > 0.5) mode = "yawn";
  else if (f >= BEAT.gulp - 1 && f < BEAT.gulp + 10) mode = "jolt";
  else if (e.open > 0.5) mode = e.rush > 0.12 ? "shrug" : "startle";
  else if (hugK > 0.2) mode = "hug";
  return { mode, A: [GUARD_AT[0] - 0.2 * hugK, GUARD_AT[1], GUARD_AT[2] - 0.06 * hugK] };
};

// ---------------- the DOCTOR + the PATIENT ----------------
const DOC_CARD = 0.95, DK = DOC_SC / DOC_CARD, DU = SU * DOC_SC;
const PAT_A3: V3 = [PATIENT_AT[0], 0, PATIENT_AT[2] + 0.02];
const PAT_NOSE: V3 = toW(PAT_A3, [PAT_HEAD[0], PAT_HEAD[1] + 0.2 * PAT_A], DU);
const docMode = (id: number, t: number): DocMode => {
  const b = bolAt(id, t), f = F(t);
  if (id !== 5) return "idle";
  if (b.duck > 0.5 && f < BEAT.splat + 5) return "duck";
  if (f >= BEAT.splat + 5) return f < BEAT.splat + 11 ? "look" : "deadpan";
  if (b.nose2 > 0.5) return "reach";
  if (b.invent > 0.5) return "eureka";
  if (b.bow > 0.5) return "bow";
  if (b.date > 0.5) return "point";
  if (b.blow > 0.5) return "blow";
  if (b.pinch > 0.5) return "pinch";
  if (b.doc > 0.5) return "ahem";
  return "idle";
};
const docDrop = (m: DocMode) => (m === "duck" ? 230 : m === "bow" ? 160 : 0);

/** a design point P drawn inside local(pivot + (0, lift), rot) -> its design position */
const rotAbout = (P: P2, pv: P2, rot: number, lift = 0): P2 => { const x = P[0] - pv[0], y = P[1] - pv[1], c = Math.cos(rot), sn = Math.sin(rot); return [pv[0] + x * c - y * sn, pv[1] + lift + x * sn + y * c]; };
const GUARD_LEAN: Record<GuardMode, number> = { hug: -0.16, yawn: 0.05, thumbs: -0.06, cross: 0, jolt: 0, startle: 0, shrug: 0 };
const attLean = (id: number, t: number) => q(smooth((attU(id, t) - 0.4) / 0.6), 8);
// ---------------- exported contracts ----------------
const NOWHERE: V3 = [0, -999, 0];
const PAX_SC = 0.7, ATT_CARD = 1.0, AK = ATT_SC / ATT_CARD;
/** the head centre of a character at (id, t) (for fx placement): "bean" | "guard" | "attendant" | "doctor" | "patient"
 *  | "pax0".."pax5" */
export const headAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "guard") { // matches drawGuard: the upper body leans about (300, 640), lifts on the jolt, the head shifts in the hug
    const R = guardRig(id, t), m = R.mode;
    return toW(R.A, rotAbout([GUARD_HEAD[0] + (m === "hug" ? -10 : 0), GUARD_HEAD[1]], [300, 640], GUARD_LEAN[m], m === "jolt" ? -40 : 0), GU);
  }
  if (who === "attendant") return toW(attAt(id, t), rotAbout(ATT_HEAD, [300, 560], -0.3 * attLean(id, t)), SU * ATT_SC); // matches drawAtt's lean
  if (who === "doctor") { const m = docMode(id, t); return toW(docAt(id, t), [DOC_HEAD[0], DOC_HEAD[1] + docDrop(m)], DU); }
  if (who === "patient") return toW(PAT_A3, PAT_HEAD, DU);
  if (who.startsWith("pax")) { const P = PASSENGERS[+who.slice(3)] ?? PASSENGERS[0]; return toW(P, [300, who === "pax0" ? 170 : 128], SU * PAX_SC); }
  const R = beanRig(id, t);
  if (!R) return NOWHERE;
  const ln = R.s.lean ?? [0, 0];
  return toW(BEAN_A, [B_HEAD[0] + ln[0], B_HEAD[1] + ln[1]], U);
};
/** a hand point for fx / props: "bean" (shot 6: his forefinger tip on the pudding cup from 1072; else his resting hand),
 *  "doctor" (the pinching hand: his own nose on pinch / blow, the PATIENT's nose on nose2, else at his chest) */
export const handAt = (id: number, t: number, who = "bean"): V3 => {
  if (who === "doctor") {
    const m = docMode(id, t), D = docAt(id, t);
    if (m === "reach") return PAT_NOSE;
    if (m === "pinch" || m === "blow") return toW(D, [DOC_HEAD[0], DOC_HEAD[1] + 0.22 * 92], DU);
    return toW(D, [300, 420], DU);
  }
  if (id === 6) { const R = beanShot6(t, -2.3, null); return R.tipW ?? toW(BEAN_A, [400, 560], U); }
  return toW(BEAN_A, [300, 600], U);
};

// ---------------- drawing ----------------
export const castAt = (id: number, t: number, cam: CamInfo, light: "day" | "golden"): Stage => {
  prepStage(light, cam);
  const out: Stage = { places: [], fx: [] }, lt = lightOf(cam), f = F(t);
  const push = (key: string, draw: (p: Pen) => void, P: V3, scale: number, yaw?: number, cap = 2048) => {
    const size = tierOf(id, t, cam, [P[0], P[1] + 1.0 * scale, P[2]], 2.16 * scale, cap);
    out.places.push({ key: `ear|${key}`, draw, x: P[0], y: P[1], z: P[2], scale, yaw, size });
  };
  if (id === 1 || id === 3 || id === 6) {
    // ---- BEAN ----
    const R = beanRig(id, t, lt, cam)!;
    push(`bean|${fkey(R.s)}|${q(R.sq, 100)}`, inner(BK, R.sq, (p) => drawBean(p, R.s)), BEAN_A, BEAN_CARD, 0);
    // ---- the passengers (heads over the seat backs) ----
    PASSENGERS.forEach((P, i) => {
      const kind = i as PaxS["kind"];
      const mood: PaxS["mood"] = kind === 0 ? (id === 1 ? "a" : "b") : (kind === 2 || kind === 4) && id === 3 ? "b" : "a";
      const ph = kind === 0 ? (id === 1 ? Math.floor(f / 5) % 2 : Math.floor(f / 7) % 2) : kind === 1 ? Math.floor(f / 8) % 2 : Math.floor(f / 18) % 2;
      const ps: PaxS = { kind, mood, lid: blinkAt(t, 60 + i), light: lt, ph };
      push(`pax|${fkey(ps)}`, (p) => drawPax(p, ps), [P[0], P[1] + (id === 3 && kind === 0 ? 0.03 : 0), P[2]], PAX_SC, undefined, 1280);
    });
    // ---- the attendant (shot 6) ----
    if (id === 6) {
      const u = attU(id, t), E = endAt(id, t);
      if (u > 0.001) {
        const as: AttS = { lean: attLean(id, t), talk: E.talk > 0.5 ? 1 : 0, flap: E.talk > 0.5 ? Math.floor(f / 3) % 2 : 0, lid: E.talk > 0.5 ? 0 : blinkAt(t, 70), light: lt };
        const A = attAt(id, t);
        push(`att|${fkey(as)}`, inner(AK, 0, (p) => drawAtt(p, as)), A, ATT_CARD);
        blob(out, A[0], A[1], A[2], 0.8, 1);
      }
    }
  } else if (id === 2 || id === 4) {
    // ---- the GUARD ----
    const G = guardRig(id, t);
    const gs: GuardS = { mode: G.mode, lid: blinkAt(t, 30), light: lt, ph: f % 2 };
    push(`guard|${fkey(gs)}`, inner(GK, 0, (p) => drawGuard(p, gs)), G.A, GUARD_CARD);
    blob(out, G.A[0], G.A[1], G.A[2], 0.9, 1);
    // ---- the molecules (one canvas per variant x mood x phase: the crowd shares them) ----
    for (const m of molsAt(id, t)) {
      const ph = m.mood === "brr" || m.mood === "wheee" || m.mood === "boing" ? f % 2 : m.mood === "wave" || m.mood === "bye" || m.mood === "float" ? Math.floor(f / 5 + m.i) % 2 : 0;
      const ms: MolS = { v: m.i % 4, mood: m.mood as MolMood, ph, scarf: m.mood === "brr" && m.i === 2, ring: m.mood === "wheee" && m.i === 9, sign: m.mood === "sign" ? q(smooth((t - (W.put - 0.12)) / 0.15), 4) : undefined };
      const sc = MOL_SC * m.a * (m.mood === "sign" ? 1.3 : 1), A: V3 = [m.p[0], m.p[1] - MOL_H * m.a, m.p[2]];
      push(`mol|${fkey(ms)}`, (p) => drawMol(p, ms), A, sc, undefined, 800);
    }
  } else if (id === 5) {
    const b = bolAt(id, t), m = docMode(id, t);
    // ---- the PATIENT (in front of the doctor) ----
    const pmode: PatS["mode"] = b.relief > 0.5 ? "bliss" : f >= BEAT.pus ? "shock" : b.blow2 > 0.5 ? "puff" : "sad";
    const ps: PatS = { mode: pmode, lid: blinkAt(t, 80), light: lt, pinch: b.nose2 > 0.5 && f < BEAT.pus - 1 ? 1 : 0, throb: pmode === "sad" || pmode === "puff" ? Math.floor(f / 5) % 2 : 0, swell: f >= BEAT.pus ? 0 : pmode === "puff" ? 1.35 : 1 };
    push(`pat|${fkey(ps)}`, (p) => drawPatient(p, ps), PAT_A3, DOC_SC, 0);
    // ---- the DOCTOR ----
    const D = docAt(id, t);
    let reach: P2 | undefined;
    if (m === "reach") { const r = onCard(cam, D, PAT_NOSE, DU); reach = [q(r[0], 0.25), q(r[1], 0.25)]; }
    const crook = smooth((f - (BEAT.wigDown - 3)) / 6);
    const ds: DocS = { mode: m, lid: m === "ahem" || m === "deadpan" || m === "reach" ? blinkAt(t, 81) : 0, light: lt, wig: q(b.wig, 12), crook: q(crook, 6), blow: q(b.blow, 6), reach };
    push(`doc|${fkey(ds)}`, inner(DK, 0, (p) => drawDoc(p, ds)), D, DOC_CARD, 0);
    blob(out, D[0], D[1], D[2], 0.9, 1);
  }
  return out;
};
