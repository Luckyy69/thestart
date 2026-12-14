// OWNER: agent c (cast). The supporting characters of "Body Alarm" (window cards) with the ONE sleeved arm (cast_al_arm: cloth to the
// cuff, the ONE finger-level hand) + BEAN's head kit (the worker IS a tiny BEAN). Every hand is OPEN, a GRIP or a REST, ON its contact point
// (projected along the camera ray onto the character's card: exact on screen); arms short + bent, never across a face; nothing at the
// crotch / lap / hip-front (rest hands hang OUT at the sides); faces never cropped.
//   THE WORKER (BRAIN; shots 2 + 4; workerSoles, WORKER_SC; story workerAt; body dialBodyAt.knob / valveAt.grips / chairAt.seat): a tiny BEAN
//     (his face, hair, red nose) on the NIGHT SHIFT: a navy boiler suit (sleeves rolled to the forearm), a long RED-AND-WHITE STRIPED NIGHTCAP
//     with a white pompom drooping to one side (it bobs; flips back on the dazzle; pulled down over his eyes asleep), fluffy grey slippers.
//     doze on the crank -> snort awake -> proud pat -> yawn -> CRANK (his near hand ON the knob) -> trot -> WHEEL (his near hand ON a grip)
//     -> proud -> dazzled (open palms out at his sides, never over his face) -> THE SCHEDULE CLIPBOARD (LEFT hand, chest height; RIGHT palm
//     slaps it ON "know" 445; the green check ON "time" 454) -> nod. SHOT 4: asleep in the armchair, hands on the armrests OUT at his sides.
//     (Contract note for the lead: WK_DIAL_L / WK_VALVE_L stand ~0.5 m IN FRONT of the crank knob / valve grips: out of a 0.36 m arm's 3D
//     reach, so the hands land on the knob / grip's ON-SCREEN point; the far hand would cross his face to reach them, so it stays free.)
//   THE ROOMMATE (ROOM; shot 3; roommateSoles at ROOMMATE_L): a generic cheerful-mischievous bean: green hoodie (sleeves to the wrist, hood,
//     kangaroo pocket), grey joggers, slippers, a dark messy TOP-KNOT; in the doorway; the STEEL POT by its handle in his LEFT hand + its
//     ROUND LID by its knob in his RIGHT, at CHEST / FACE height OUT at his sides; CLASHED like cymbals ON BANG_F (497, 503) in front of his
//     chest (anticipation out wide -> smack -> recoil); a cheeky toothy grin (no tongue), eyes squeezed on each clash.
import { Pen, INK, mul, blobPts, headBlob } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { V3, FPS, AL_PAL, WORKER_SC, ROOMMATE_SC, BANG_F, workerSoles, roommateSoles, workerAt, roommateAt, cycSin, wob, pair } from "./story";
import { CamB, cardOf, unitW, worldU, Card } from "./fx_cam";
import { P2, rgba, local, thru, rrect, WHITE, face, mixP, lerp } from "./cast_kit";
import { UM, LegS, handP, solveLeg, rlLeg, BEAN_SC, PALM_C, ArmS, palmOf } from "./cast_rl_limb";
import { bodyPts, PELVIS0, TORSO_RX, TORSO_RY, rlHead, HEAD_K } from "./cast_rl_bean";
import { headDefaultsNB, NbHeadS, IRIS_N } from "./cast_nb";
import { B_A } from "./cast_bean";
import { fkey, sm, armOnto, mixArmS, ArmX, armKey, windowed, projector, Proj, bbOf } from "./cast_tn_kit";
import { tnHandP, mixTn } from "./cast_tn_hand";
import { alArm, Dress, safeTurn } from "./cast_al_arm";
import { dialBodyAt, valveAt, chairAt } from "./body";
import { drawCheck } from "./glyph";

const ramp = (f: number, f0: number, d: number) => sm((f - f0) / d);
const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const MOUTH_C = "#5a1424";

// ======================================================================================================================
// THE WORKER
// ======================================================================================================================
export const W_SC = BEAN_SC * WORKER_SC;
/** card units per WORLD metre on the worker's card */
const WUM = UM / WORKER_SC;
const WK_DRESS: Dress = { skin: "#ffd8b8", cloth: AL_PAL.suit, clothDk: AL_PAL.suitDk, cuff: "#3a4c9a", sleeve: 0.62, fat: 16 };
type Cap = { down: number; flip: number; sway: number };
type Clip = { c: P2; check: number; ph: number };
type WkS = {
  id: number; pelvis: P2; lean: number; legs: [LegS, LegS] | null; seated: boolean; armR: ArmX; armL: ArmX; head: NbHeadS; tilt: number; hdy: number;
  cap: Cap; clip: Clip | null; mouth: "" | "o" | "O" | "snore"; snore: number; ph: number;
};
const legsTo = (pelvis: P2, ax: [number, number], lift: [number, number] = [0, 0]): [LegS, LegS] => {
  const mk = (sd: number, x: number, up: number): LegS => {
    const H: P2 = [pelvis[0] + sd * 0.1 * UM, pelvis[1]], A: P2 = [300 + x * UM, 975 - (0.06 + up) * UM];
    const [K, A2] = solveLeg(H, A, [sd * 0.15, 0, 1]);
    return { H, K, A: A2, foot: { kind: "none" } };
  };
  return [mk(-1, ax[0], lift[0]), mk(1, ax[1], lift[1])];
};
const wkHead = (s: { pelvis: P2; lean: number; hdy: number }): P2 => { const B = bodyPts(s.pelvis, s.lean); return [B.head[0], B.head[1] + s.hdy * UM]; };
export const wkCard = (id: number, t: number, C: V3): Card => cardOf(workerSoles(id, t), W_SC, C);
const CLIP_W = 0.345 * WUM, CLIP_H = 0.38 * WUM;
const workerState = (id: number, t: number, K: Card, C: V3, J: Proj): WkS => {
  const f = t * FPS, Wk = workerAt(id, t), ph = Math.floor(f / 2) % 2;
  const on = (X: V3): P2 => worldU(K, X, C);
  const h = headDefaultsNB(-2.3, ph);
  h.mouth = "smile"; h.look = [0, 0];
  let mouth: WkS["mouth"] = "", hdy = 0, tilt = 0;
  const cap: Cap = { down: 0, flip: 0, sway: 0.12 * cycSin(f, 2) };
  let clip: Clip | null = null;
  if (id === 4) {
    // ASLEEP IN THE ARMCHAIR: seated on chairAt.seat (his feet dangle), slumped back, the nightcap down over his eyes, a small round snore
    const seat = on(chairAt(id, t).seat), sn = Wk.snore;
    const pelvis: P2 = [seat[0], seat[1] - 0.06 * UM];
    const B = bodyPts(pelvis, 0.06);
    h.shut = 1; h.brow = [6, 4]; mouth = "snore"; cap.down = 1; cap.sway = 0.05 * sn;
    const rest = (sd: -1 | 1): ArmX => {
      const S = sd < 0 ? B.shR : B.shL, P: P2 = [pelvis[0] + sd * 0.34 * UM, pelvis[1] - (0.16 + 0.004 * sn) * UM];
      return safeTurn(armOnto(J, S, P, 0.05 * UM, [0, -PALM_C], sd * 1.75, handP("rest", sd, false), [sd, 0.5, -0.3]), 1);
    };
    return { id, pelvis, lean: 0.06, legs: null, seated: true, armR: rest(-1), armL: rest(1), head: h, tilt: 0.22, hdy: 0.012 * sn, cap, clip, mouth, snore: sn, ph };
  }
  // ---- shot 2 ----
  const trot = Wk.trot > 0 && Wk.trot < 1, tph = Math.floor(f / 3) % 2;
  const hop = 0.03 * wob(f, 120, 1, 4) + 0.05 * wob(f, 227, 1, 5) + (trot ? 0.025 * (tph ? 1 : 0.2) : 0) + 0.02 * Wk.proud * Math.abs(Math.sin(f * 0.2)) + 0.015 * wob(f, 445, 1, 4);
  const lean = 0.07 * Wk.doze + (trot ? -0.1 : 0) - 0.03 * Wk.proud + 0.03 * Math.sin(dialBodyAt(id, t).crank) * Wk.crank;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - hop * UM], B = bodyPts(pelvis, lean);
  const legs = trot ? legsTo(pelvis, tph ? [-0.17, 0.06] : [-0.08, 0.16], tph ? [0.08, 0] : [0, 0.08]) : legsTo(pelvis, [-0.11, 0.1]);
  // the face
  if (Wk.doze > 0.5) { h.shut = 1; mouth = "snore"; h.brow = [6, 4]; }
  else {
    h.look = [-0.5, -0.15]; h.brow = [-8, -10];
    if (f < 126) { h.bulge = 0.5 * wob(f, 120, 1, 4); h.R = IRIS_N * (1 - 0.3 * wob(f, 120, 1, 4)); }
  }
  if (Wk.yawn > 0.05) { h.shut = Math.min(1, Wk.yawn * 1.4); mouth = Wk.yawn > 0.4 ? "O" : "o"; h.brow = [-10 * Wk.yawn, -14 * Wk.yawn]; }
  if (Wk.crank > 0.5) { h.look = [-0.7, -0.4]; h.brow = [4, -10]; h.mouth = "tight"; }
  if (f >= 227 && f < 236) { h.mouth = "content"; h.top = 0.3; }
  if (trot) { h.look = [-0.8, 0]; h.mouth = "smile"; }
  if (Wk.wheel > 0.5) { h.look = [-0.7, -0.1]; h.brow = [2, -8]; h.mouth = "tight"; }
  if (Wk.proud > 0.3) { h.look = [0.1, -0.1]; h.top = 0.25; h.mouth = "content"; h.brow = [-10, -12]; tilt = -0.06; }
  if (f >= 336 && f < 373) { h.look = [-0.1, -0.85]; h.mouth = "flat"; h.brow = [-12, -6]; }
  if (Wk.dazzle > 0.05) { h.shut = Math.min(1, Wk.dazzle * 1.5); h.mouth = "content"; h.brow = [-16, -18]; cap.flip = Wk.dazzle; h.blush = 0.5 * Wk.dazzle; }
  if (Wk.clip > 0.05) { h.look = [0, 0]; h.mouth = "smile"; h.brow = [-8, -10]; h.browAsym = 6 * Wk.clip; }
  if (Wk.slap > 0.3) { h.top = 0.2; h.mouth = "content"; }
  if (Wk.nod > 0.01) { hdy = 0.03 * Math.sin(((f - 458) / 8) * Math.PI) * Wk.nod; h.top = 0.35 * Wk.nod; h.mouth = "content"; }
  // the arms
  const sh = (sd: -1 | 1) => (sd < 0 ? B.shR : B.shL);
  const restA = (sd: -1 | 1): ArmX => { const S = sh(sd); return armOnto(J, S, [S[0] + sd * 0.17 * UM, S[1] + 0.28 * UM], 0.1 * UM, [0, -PALM_C], sd * 0.35, handP("rest", sd, false), [sd, 0.4, -0.5]); };
  const chestFist = (sd: -1 | 1, up = 0): ArmX => { const S = sh(sd); return armOnto(J, S, [S[0] + sd * 0.06 * UM, S[1] + (0.12 - up) * UM], 0.16 * UM, [0, -PALM_C], -sd * 0.4, handP("grip", sd, false), [sd, 0.6, -0.2]); };
  const onPt = (sd: -1 | 1, X: V3, ha: number, H = handP("grip", sd, false), q: P2 = [0, -PALM_C]): ArmX => armOnto(J, sh(sd), on(X), 0.06 * UM, q, ha, H, [sd, 0.6, -0.4]);
  let armR = restA(-1), armL = restA(1);
  // doze + crank: his RIGHT (near) hand ON the crank knob
  const D = dialBodyAt(id, t);
  const knobA = onPt(-1, D.knob, -0.5);
  if (f < 124) armR = knobA;
  else if (f < 140) armR = mixArmS(knobA, restA(-1), ramp(f, 124, 8));
  // the proud PAT: an open palm on the dial's rim (lower-right of the face)
  if (f >= 152 && f < 176) {
    const rim: V3 = at(D.C, 0.3, -0.4 - 0.02 * Wk.pat, 0.03), pat = onPt(-1, rim, -0.6, mixTn(tnHandP("flat", -1, false), tnHandP("rest", -1, false), 0.3));
    const u = f < 160 ? ramp(f, 152, 6) : 1 - ramp(f, 164, 8);
    armR = mixArmS(armR, pat, u);
  }
  if (Wk.crank > 0.001) armR = mixArmS(armR, knobA, Wk.crank);
  // the trot: fists pumping at chest height
  if (f >= 230 && f < 256) {
    const pr = chestFist(-1, tph ? 0.05 : 0), pl = chestFist(1, tph ? 0 : 0.05);
    const u = Math.min(ramp(f, 231, 4), 1 - ramp(f, 250, 4));
    armR = mixArmS(armR, pr, u); armL = mixArmS(armL, pl, u);
  }
  // the WHEEL: his RIGHT hand ON the near grip (re-grabbing each quarter turn: the hand rides the rim, slides back, rides again)
  if (Wk.wheel > 0.001) {
    const V = valveAt(id, t), seg = Math.PI / 2, ride = ((V.spin % seg) + seg) % seg;
    const g: V3 = at(V.C, 0.22 * Math.cos(0.35 - ride), 0.22 * Math.sin(0.35 - ride), 0.04);
    armR = mixArmS(armR, onPt(-1, g, -0.9), Wk.wheel);
  }
  // proud: both fists up at the chest
  if (Wk.proud > 0.001) { armR = mixArmS(armR, chestFist(-1, 0.06), Wk.proud); armL = mixArmS(armL, chestFist(1, 0.06), Wk.proud); }
  // dazzled: OPEN palms out at his sides at shoulder height (basking: never near his face)
  if (Wk.dazzle > 0.001) {
    const bask = (sd: -1 | 1): ArmX => { const S = sh(sd); return armOnto(J, S, [S[0] + sd * 0.3 * UM, S[1] - 0.02 * UM], 0.12 * UM, [0, -PALM_C], sd * 0.75, { ...tnHandP("open", sd, true), pt: 0.2 }, [sd, 0.6, -0.4]); };
    armR = mixArmS(armR, bask(-1), Wk.dazzle); armL = mixArmS(armL, bask(1), Wk.dazzle);
  }
  // THE CLIPBOARD (410-490): held up in his LEFT hand at CHEST height facing the lens; the RIGHT open palm slaps it ON "know"
  if (Wk.clip > 0.001) {
    const k = Wk.clip, cc: P2 = [B.torso[0] + 0.11 * UM, B.torso[1] - (0.01 + 0.03 * k) * UM + 0.15 * (1 - k) * UM];
    clip = { c: cc, check: Wk.check, ph };
    const holdL = armOnto(J, sh(1), [cc[0] + CLIP_W / 2 + 0.015 * UM, cc[1] + 0.02 * UM], 0.12 * UM, [0, -PALM_C], -0.15, handP("grip", 1, false), [1, 0.6, -0.4]);
    armL = mixArmS(armL, holdL, ramp(f, 426, 8));
    // the slap: from his chest onto the sheet's lower LEFT corner (beside "6:00", never over it), then back
    const slapP: P2 = [cc[0] - CLIP_W * 0.42, cc[1] - CLIP_H * 0.2]; // (QA B10) the upper-left, beside SCHEDULE: chest height
    const slapA = armOnto(J, sh(-1), slapP, 0.14 * UM, [0, -PALM_C], 0.25, mixTn(tnHandP("flat", -1, false), tnHandP("rest", -1, false), 0.2), [-1, 0.6, -0.4]);
    const su = f < 445 ? ramp(f, 439, 6) : 1 - ramp(f, 447, 6);
    armR = mixArmS(armR, mixArmS(chestFist(-1, -0.04), slapA, su), ramp(f, 428, 8));
  }
  return { id, pelvis, lean, legs, seated: false, armR: safeTurn(armR, 1), armL: safeTurn(armL, 1), head: h, tilt, hdy, cap, clip, mouth, snore: 0, ph };
};
/** THE NIGHTCAP (head-local, B_A units): a long red/white striped cone off the crown, drooping to screen-right, the white pompom; down = pulled
 *  over his eyes; flip = the pompom flipped back over the top */
const nightcap = (p: Pen, c: Cap) => {
  const a = B_A, dn = c.down, fl = sm(c.flip);
  const by = lerp(-0.5, 0.1, dn) * a;
  const tip: P2 = [lerp(1.32, -0.7, fl) * a + c.sway * a, lerp(-0.15, -1.55, fl) * a + (1 - fl) * dn * 0.2 * a];
  const ctl: P2 = [lerp(0.55, 0.1, fl) * a, lerp(-1.75, -1.9, fl) * a + dn * 0.3 * a];
  const L = thru([-0.96 * a, by + 0.05 * a], ctl, tip, 16), R = thru(tip, [ctl[0] + 0.35 * a, ctl[1] + 0.42 * a], [0.96 * a, by + 0.05 * a], 16);
  const cone: P2[] = [...L, ...R.slice(1)];
  p.poly(cone, AL_PAL.cap, 0);
  p.clip(cone, () => { for (let i = -6; i <= 10; i++) p.stroke([[i * 0.3 * a - a, -2.4 * a], [i * 0.3 * a + 0.6 * a, 0.6 * a]], 0.12 * a, AL_PAL.capB); });
  p.poly(cone, null, 5);
  // the fluffy white brim band
  const band: P2[] = [...thru([-1.0 * a, by + 0.1 * a], [0, by - 0.12 * a], [1.0 * a, by + 0.1 * a], 14), ...thru([1.0 * a, by + 0.32 * a], [0, by + 0.12 * a], [-1.0 * a, by + 0.32 * a], 14)];
  p.poly(band, "#fff6ee", 5);
  for (let i = 0; i < 6; i++) p.arc(-0.75 * a + i * 0.3 * a, by + 0.12 * a - 0.08 * a * Math.sin((i / 5) * Math.PI), 0.06 * a, 0.04 * a, 200, 340, 2.4, rgba("#c8c0d0", 0.8));
  // the pompom
  p.ell(tip[0], tip[1], 0.24 * a, 0.23 * a, AL_PAL.pompom, 5);
  p.ell(tip[0] - 0.06 * a, tip[1] - 0.07 * a, 0.09 * a, 0.07 * a, rgba("#e8e0f0", 0.9), 0);
};
/** the SCHEDULE clipboard: a tan board, a steel clip, a cream sheet: "SCHEDULE" + a big "6:00" (+ the green check ON "time") */
const clipboard = (p: Pen, c: Clip) => local(p, c.c[0], c.c[1], -0.04, () => {
  const w = CLIP_W, hh = CLIP_H, g = p.g;
  p.poly(rrect(-w / 2 + 6, -hh / 2 + 8, w / 2 + 6, hh / 2 + 8, 12), rgba(INK, 0.22), 0);
  p.poly(rrect(-w / 2, -hh / 2, w / 2, hh / 2, 12), AL_PAL.clipBoard, 5);
  p.poly(rrect(-w / 2 + 12, -hh / 2 + 22, w / 2 - 12, hh / 2 - 12, 4), AL_PAL.clipSheet, 3.5);
  p.poly(rrect(-w * 0.22, -hh / 2 - 10, w * 0.22, -hh / 2 + 30, 8), "#c8ccd4", 4.5);
  p.ell(0, -hh / 2 + 4, 10, 6, "#8a90a0", 3);
  g.save(); g.textAlign = "center"; g.textBaseline = "middle"; g.fillStyle = AL_PAL.clipInk;
  const fit = (txt: string, px: number, y: number, maxW: number, x = 0) => { g.font = `900 ${px}px 'Inter Display', 'Inter', Arial, sans-serif`; const tw = g.measureText(txt).width, sc = Math.min(1, maxW / tw); g.save(); g.translate(x, y); g.scale(sc, 1); g.fillText(txt, 0, 0); g.restore(); };
  fit("SCHEDULE", hh * 0.12, -hh * 0.22, w * 0.78);
  p.stroke([[-w * 0.36, -hh * 0.12], [w * 0.36, -hh * 0.12]], 3, rgba(INK, 0.35));
  g.fillStyle = "#e0303a"; fit("6:00", hh * 0.3, hh * 0.1, w * 0.54, -w * 0.14);
  g.restore();
  for (let i = 0; i < 2; i++) p.stroke([[-w * 0.34, hh * (0.3 + i * 0.07)], [w * (0.1 - i * 0.1), hh * (0.3 + i * 0.07)]], 3, rgba(INK, 0.22));
  if (c.check > 0.01) drawCheck(g, w * 0.32, hh * 0.1, hh * 0.26, c.check); // (QA B9) in its own space right of "6:00"
});
const slipper = (p: Pen, A: P2, sd: number) => local(p, A[0], A[1] + 0.035 * UM, 0, () => {
  const fz = blobPts(sd * 0.03 * UM, 0, { a: 0.1 * UM, b: 0.045 * UM, nTop: 2.2, nBot: 2.6, egg: 0, asym: 0, rot: 0, noise: 0.06, seed: sd > 0 ? 5 : 9 }, 36);
  p.poly(fz, AL_PAL.slipper, 4.5);
  p.ell(sd * 0.06 * UM, -0.015 * UM, 0.035 * UM, 0.02 * UM, rgba(WHITE, 0.55), 0);
});
const drawWorker = (p: Pen, s: WkS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const g = p.g; g.lineCap = "round";
  const B = bodyPts(s.pelvis, s.lean);
  if (s.legs) for (const [Lg, sd] of [[s.legs[1], 1], [s.legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, AL_PAL.suit, AL_PAL.suitDk); slipper(p, Lg.A, sd); }
  else {
    // seated (shot 4): short foreshortened thighs + round knees, the shins dangling, the slippers hanging
    for (const sd of [-1, 1]) {
      const K: P2 = [s.pelvis[0] + sd * 0.12 * UM, s.pelvis[1] + 0.06 * UM], A: P2 = [K[0] + sd * 0.02 * UM, K[1] + 0.24 * UM];
      p.stroke([K, A], 0.118 * UM + 10, INK); p.stroke([K, A], 0.118 * UM, AL_PAL.suit);
      p.ell(K[0], K[1], 0.085 * UM, 0.075 * UM, AL_PAL.suit, 5); p.ell(K[0] - 0.02 * UM, K[1] - 0.025 * UM, 0.03 * UM, 0.018 * UM, rgba(WHITE, 0.2), 0);
      slipper(p, [A[0], A[1] + 0.01 * UM], sd);
    }
  }
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul("#ffd8b8", [0.92, 0.82, 0.84]), 4.5);
  local(p, B.torso[0], B.torso[1], s.lean, () => {
    const tp = blobPts(0, 0, { a: TORSO_RX * 1.05, b: TORSO_RY * (1 + 0.02 * s.snore), nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 41 }, 60);
    p.shadedFill(tp, AL_PAL.suit, AL_PAL.suitDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => {
      p.stroke([[0, -TORSO_RY], [0, TORSO_RY]], 3.4, rgba("#8a9ad8", 0.9));
      p.ell(0, -TORSO_RY + 0.09 * UM, 0.012 * UM, 0.018 * UM, "#d8d8e0", 2.5);
      p.poly(rrect(0.05 * UM, -0.08 * UM, 0.15 * UM, 0.02 * UM, 4), mul(AL_PAL.suit, [1.15, 1.15, 1.15]), 3.5);
      p.poly(rrect(-TORSO_RX * 1.1, 0.19 * UM, TORSO_RX * 1.1, 0.24 * UM, 0), AL_PAL.suitDk, 3);
      p.poly(rrect(-0.03 * UM, 0.19 * UM, 0.03 * UM, 0.24 * UM, 3), "#e8b84a", 3);
    });
    p.poly(tp, null, 5);
    for (const sd of [-1, 1]) p.poly([[sd * 0.004 * UM, -TORSO_RY + 0.07 * UM], [sd * 0.08 * UM, -TORSO_RY], [sd * 0.095 * UM, -TORSO_RY + 0.04 * UM], [sd * 0.035 * UM, -TORSO_RY + 0.1 * UM]], mul(AL_PAL.suit, [1.2, 1.2, 1.2]), 4);
  });
  const hc = wkHead(s);
  const h: NbHeadS = s.mouth ? { ...s.head, mouthS: 0.0001 } : s.head;
  rlHead(p, h, hc, 0, s.tilt, 0, 0, HEAD_K, 1);
  local(p, hc[0], hc[1], s.tilt, () => {
    const my = 0.45 * B_A;
    if (s.mouth === "o") p.ell(0, my + 5, 10, 12, MOUTH_C, 5);
    if (s.mouth === "O") p.ell(0, my + 10, 17, 23, MOUTH_C, 5);
    if (s.mouth === "snore") { const k = 0.85 + 0.2 * s.snore; p.ell(0, my + 5, 8 * k, 10 * k, MOUTH_C, 4.5); }
    nightcap(p, s.cap);
  }, HEAD_K);
  // the arms over the body; the clipboard between the arms and the hands (the fingers wrap its edge)
  alArm(p, s.armR, WK_DRESS, "arm"); alArm(p, s.armL, WK_DRESS, "arm");
  if (s.clip) clipboard(p, s.clip);
  alArm(p, s.armR, WK_DRESS, "hand"); alArm(p, s.armL, WK_DRESS, "hand");
  p.ol = olS;
};
const armPts = (L: ArmS[]): P2[] => { const pts: P2[] = []; for (const A of L) pts.push([A.S[0], A.S[1]], [A.E[0], A.E[1]], [A.W[0] - 0.19 * UM, A.W[1] - 0.22 * UM], [A.W[0] + 0.19 * UM, A.W[1] + 0.19 * UM]); return pts; };
const wkBB = (s: WkS): [number, number, number, number] => {
  const hc = wkHead(s), a = 1.6 * HEAD_K * B_A;
  const pts: P2[] = [[hc[0], hc[1] - 1.5 * a], [hc[0] - 1.25 * a, hc[1]], [hc[0] + 1.6 * a, hc[1] + 0.4 * a], [hc[0] - 1.2 * a, hc[1] - 1.4 * a], [300 - 0.42 * UM, 1000], [300 + 0.42 * UM, 1000], ...armPts([s.armR, s.armL])];
  if (s.clip) pts.push([s.clip.c[0] - CLIP_W, s.clip.c[1] - CLIP_H], [s.clip.c[0] + CLIP_W, s.clip.c[1] + CLIP_H]);
  return bbOf(pts, 0.06 * UM);
};
const wkKey = (s: WkS) => fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL) });
const wkFor = (id: number, t: number, C: V3) => { const K = wkCard(id, t, C), J = projector(K, C); return { K, s: workerState(id, t, K, C, J) }; };

// ======================================================================================================================
// THE ROOMMATE
// ======================================================================================================================
const RM_SC = BEAN_SC * ROOMMATE_SC;
const RM_DRESS: Dress = { skin: "#e8b48a", cloth: AL_PAL.roomHoodie, clothDk: AL_PAL.roomHoodieDk, cuff: AL_PAL.roomHoodieDk, sleeve: 0.97, fat: 20 };
type RmS = { pelvis: P2; armR: ArmX; armL: ArmX; lid: P2; pot: P2; potRot: number; lidRot: number; squeeze: number; grin: number; tilt: number; ph: number; clash: number };
/** the clash curve: 0 out wide .. 1 the lid ON the pot (anticipation 6 frames, contact ON the bang frame, recoil) */
const clashK = (f: number) => {
  let c = 0;
  for (const b of BANG_F) {
    if (f >= b - 6 && f < b) c = Math.max(c, Math.pow(sm((f - (b - 6)) / 6), 2));
    else if (f >= b && f < b + 7) c = Math.max(c, 1 - sm((f - b) / 7));
  }
  return c;
};
const roomCard = (id: number, t: number, C: V3): Card => cardOf(roommateSoles(id, t), RM_SC, C);
const roommateState = (id: number, t: number, J: Proj): RmS => {
  const f = t * FPS, R = roommateAt(id, t), ph = Math.floor(f / 2) % 2, c = clashK(f), rs = R.raise;
  const pelvis: P2 = [PELVIS0[0], PELVIS0[1] - 0.01 * UM * Math.abs(Math.sin(f * 0.3))], B = bodyPts(pelvis, 0);
  // the pot (his LEFT, screen-right) + the lid (his RIGHT, screen-left): at chest height at his sides -> raised OUT at chest / face height -> CLASH
  const potOut: P2 = [B.shL[0] + 0.24 * UM, B.shL[1] + 0.02 * UM], lidOut: P2 = [B.shR[0] - 0.28 * UM, B.shR[1] - 0.06 * UM];
  const potLow: P2 = [B.shL[0] + 0.2 * UM, B.shL[1] + 0.18 * UM], lidLow: P2 = [B.shR[0] - 0.2 * UM, B.shR[1] + 0.18 * UM];
  const meet: P2 = [B.torso[0] + 0.04 * UM, B.shL[1] + 0.06 * UM];
  const pot = mixP(mixP(potLow, potOut, rs), [meet[0] + 0.1 * UM, meet[1] + 0.02 * UM], 0.55 * c), lid = mixP(mixP(lidLow, lidOut, rs), [meet[0] - 0.04 * UM, meet[1]], c);
  const potA = armOnto(J, B.shL, pot, 0.14 * UM, [0, -PALM_C], -1.2, handP("grip", 1, false), [1, 0.7, -0.3]);
  const lidA = armOnto(J, B.shR, lid, 0.18 * UM, [0, -PALM_C], 0.9 - 0.5 * c, handP("grip", -1, false), [-1, 0.7, -0.3]);
  const bang = R.bang;
  return { pelvis, armR: safeTurn(lidA, 1), armL: safeTurn(potA, 1), lid: palmOf(lidA), pot: palmOf(potA), potRot: -0.15 * c + 0.1 * bang * pair(f), lidRot: 0.2 - 0.6 * c, squeeze: Math.max(bang, c > 0.85 ? 1 : 0), grin: R.grin, tilt: -0.05 + 0.06 * bang * pair(f), ph, clash: c };
};
const potDraw = (p: Pen, P: P2, rot: number) => local(p, P[0], P[1], rot, () => {
  // held by its side handle (the grip at the origin); the pot body toward his chest (screen-left of the hand)
  const w = 0.25 * UM, h = 0.18 * UM, cx = -0.19 * UM;
  p.stroke([[0, 0], [cx + w / 2 - 6, 0]], 16, INK); p.stroke([[0, 0], [cx + w / 2 - 6, 0]], 9, AL_PAL.potDk);
  const body = rrect(cx - w / 2, -h / 2, cx + w / 2, h / 2, 16);
  p.shadedFill(body, AL_PAL.pot, AL_PAL.potDk, -2.3, w / 2, 0.4);
  p.poly(body, null, 5);
  p.ell(cx, -h / 2, w / 2 + 6, 0.035 * UM, "#e8ecf2", 5);
  p.stroke([[cx - w * 0.35, -h * 0.15], [cx - w * 0.35, h * 0.3]], 7, rgba(WHITE, 0.6));
  p.stroke([[cx - w / 2 - 4, -h * 0.25], [cx - w / 2 - 22, -h * 0.25]], 14, INK); p.stroke([[cx - w / 2 - 4, -h * 0.25], [cx - w / 2 - 22, -h * 0.25]], 7, AL_PAL.potDk);
});
const lidDraw = (p: Pen, P: P2, rot: number) => local(p, P[0], P[1], rot, () => {
  // held by its knob: the round disc faces the lens like a cymbal
  const r = 0.13 * UM;
  p.ell(0, 0.03 * UM, r, r * 0.92, AL_PAL.pot, 5.5);
  p.ell(0, 0.03 * UM, r * 0.78, r * 0.72, null, 3);
  p.arc(-r * 0.3, -r * 0.2, r * 0.45, r * 0.4, 200, 290, 7, rgba(WHITE, 0.7));
  p.ell(0, 0.03 * UM, 0.03 * UM, 0.03 * UM, AL_PAL.potDk, 4);
});
const drawRoommate = (p: Pen, s: RmS, lt: number) => {
  const olS = p.ol; p.ol = 5;
  const B = bodyPts(s.pelvis, 0);
  const legs = legsTo(s.pelvis, [-0.11, 0.1]);
  for (const [Lg, sd] of [[legs[1], 1], [legs[0], -1]] as [LegS, number][]) { rlLeg(p, Lg, AL_PAL.roomJogger, "#5a5a68"); slipper(p, Lg.A, sd); }
  p.poly(rrect(B.neck[0] - 0.05 * UM, B.neck[1] - 0.08 * UM, B.neck[0] + 0.05 * UM, B.neck[1] + 0.05 * UM, 10), mul(RM_DRESS.skin, [0.92, 0.82, 0.84]), 4.5);
  local(p, B.torso[0], B.torso[1], 0, () => {
    p.ell(0, -TORSO_RY * 0.95, 0.14 * UM, 0.06 * UM, AL_PAL.roomHoodieDk, 5);
    const tp = blobPts(0, 0, { a: TORSO_RX * 1.08, b: TORSO_RY * 1.04, nTop: 2.1, nBot: 2.8, egg: 0.08, asym: 0, rot: 0, noise: 0.01, seed: 52 }, 60);
    p.shadedFill(tp, AL_PAL.roomHoodie, AL_PAL.roomHoodieDk, lt, TORSO_RX, 0.4);
    p.clip(tp, () => {
      p.poly(rrect(-0.12 * UM, 0.04 * UM, 0.12 * UM, 0.17 * UM, 14), mul(AL_PAL.roomHoodie, [0.9, 0.92, 0.9]), 3.5);
      p.poly(rrect(-TORSO_RX * 1.2, 0.2 * UM, TORSO_RX * 1.2, 0.3 * UM, 0), AL_PAL.roomHoodieDk, 3);
      for (const sd of [-1, 1]) p.stroke(thru([sd * 0.03 * UM, -TORSO_RY * 0.85], [sd * 0.045 * UM, -TORSO_RY * 0.6], [sd * 0.035 * UM, -TORSO_RY * 0.4], 6), 3, WHITE);
    });
    p.poly(tp, null, 5);
  });
  // the head: a generic bean (his own face, a dark messy TOP-KNOT), a cheeky toothy grin (no tongue), eyes squeezed on each clash
  const hc: P2 = [B.head[0], B.head[1] + 0.02 * UM];
  local(p, hc[0], hc[1], s.tilt, () => {
    const a = 0.235 * UM;
    p.ell(0, -1.12 * a, 0.3 * a, 0.27 * a, AL_PAL.roomHair, 4.5);
    p.ell(-0.08 * a, -1.2 * a, 0.1 * a, 0.06 * a, rgba(WHITE, 0.25), 0);
    for (const sd of [-1, 1]) p.ell(sd * 0.97 * a, 0.08 * a, 0.16 * a, 0.22 * a, RM_DRESS.skin, 4.5);
    const hp = blobPts(0, 0, headBlob(17, a, 0));
    p.shadedFill(hp, RM_DRESS.skin, mul(RM_DRESS.skin, [0.92, 0.8, 0.82]), lt, a, 0.4);
    p.inkRing(hp, 5.4, 7, 0.4);
    face(p, { e: s.squeeze > 0.5 ? "laugh" : "jolly", look: [-0.6, 0.05], k: 1 }, a, RM_DRESS.skin, 0, { nose: mul(RM_DRESS.skin, [1.0, 0.8, 0.76]), skipMouth: true });
    const u = a / 50, my = 0.45 * a, w = 14 + 4 * s.grin, d = 10 + 4 * s.squeeze;
    const m = thru([-w * u, my - 1 * u], [0, my + d * u], [w * u, my - 1 * u], 14);
    p.poly(m, MOUTH_C, 0); p.clip(m, () => p.poly(rrect(-w * u, my - 3 * u, w * u, my + 2.5 * u, 1.5 * u), WHITE, 0)); p.poly(m, null, 2.8 * u);
    p.poly([...thru([-0.95 * a, -0.25 * a], [0, -1.18 * a], [0.95 * a, -0.25 * a], 14), [0.7 * a, -0.55 * a], [0.45 * a, -0.42 * a], [0.2 * a, -0.62 * a], [-0.1 * a, -0.5 * a], [-0.4 * a, -0.66 * a], [-0.7 * a, -0.45 * a]], AL_PAL.roomHair, 4.5);
  });
  alArm(p, s.armR, RM_DRESS, "arm"); alArm(p, s.armL, RM_DRESS, "arm");
  potDraw(p, s.pot, s.potRot); lidDraw(p, s.lid, s.lidRot);
  alArm(p, s.armR, RM_DRESS, "hand"); alArm(p, s.armL, RM_DRESS, "hand");
  p.ol = olS;
};

// ======================================================================================================================
// exports
// ======================================================================================================================
const wkCam = (id: number, t: number): V3 => { const O = workerSoles(id, t); return [O[0], O[1] + 1.0, O[2] + 3]; };
/** the head centre (world) of a supporting character */
export const alCharHead = (id: number, t: number, who: string): V3 => {
  if (who === "worker") { const { K, s } = wkFor(id, t, wkCam(id, t)); return unitW(K, wkHead(s)); }
  const O = roommateSoles(id, t), C: V3 = [O[0], O[1] + 1.2, O[2] + 3], K = roomCard(id, t, C), B = bodyPts(PELVIS0, 0);
  return unitW(K, [B.head[0], B.head[1] + 0.02 * UM]);
};
/** (fx) the worker's CLIPBOARD centre (world; shot 2 while workerAt.clip > 0) */
export const clipAt = (id: number, t: number): V3 => {
  const { K, s } = wkFor(id, t, wkCam(id, t));
  return s.clip ? unitW(K, s.clip.c) : at(workerSoles(id, t), 0.05, 0.6 * WORKER_SC, 0.12);
};
/** (fx) the roommate's CLASH point (world; shot 3): where the lid meets the pot in front of his chest */
export const potAt = (id: number, t: number): V3 => {
  const O = roommateSoles(id, t), C: V3 = [O[0], O[1] + 1.2, O[2] + 3], K = roomCard(id, t, C), J = projector(K, C), s = roommateState(id, t, J);
  return unitW(K, mixP(s.lid, s.pot, 0.35));
};
export const alChars = (P: Place[], B: CamB, id: number, t: number, C: V3) => {
  if (id === 2 || id === 4) {
    const { K, s } = wkFor(id, t, C);
    windowed(P, B, `alWorker|${id}|${wkKey(s)}`, K, wkBB(s), (p) => drawWorker(p, s, -2.3), { shadow: true, cap: 2048 });
    return;
  }
  if (id === 3) {
    const K = roomCard(id, t, C), J = projector(K, C), s = roommateState(id, t, J);
    const pts: P2[] = [[300, 140], [300 - 0.5 * UM, 1000], [300 + 0.5 * UM, 1000], s.pot, s.lid, [s.pot[0] - 0.36 * UM, s.pot[1] - 0.15 * UM], [s.lid[0] - 0.16 * UM, s.lid[1] - 0.16 * UM], [s.lid[0] + 0.16 * UM, s.lid[1] + 0.2 * UM], ...armPts([s.armR, s.armL])];
    windowed(P, B, `alRoomie|${fkey({ ...s, armR: armKey(s.armR), armL: armKey(s.armL) })}`, K, bbOf(pts, 0.06 * UM), (p) => drawRoommate(p, s, -2.3), { shadow: true, cap: 2048 });
  }
};
