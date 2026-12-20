// OWNER: agent c (cast). THE PUPPY for "Happytears": a CREAM round puppy with ONE BROWN EAR PATCH (its screen-right ear + a round patch round
// that eye), a ROUND body, a round head, four STUBBY round legs, a ROUND TAIL PUFF, a little round dark nose, dot eyes, a tiny CLOSED "w"
// smile. NO tongue, NO open mouth, NO teeth, never a bark pose. One card at its live anchor (story puppyAt(t).p, the round BODY centre), yaw 0,
// same card units as BEAN (U(wx, wy) about YARD on the puppy's own plane). While HELD / on the SHOULDER the card is pulled nearer the lens
// (PUP_DZ: in front of BEAN's hands: his wrapped mitten hides under its body).
//   run (puppyAt.run: legs a blur on the stride phase, ears flapping, bouncing), leap (stretched out, front paws forward), face (-1 screen-left
//   .. 1 screen-right: the head turns), lookUp (up at the bulbs), earPop (the brown ear flop: THE EAR POP across the loop seam), wag (the tail
//   puff), squash (the catch / hop landing), blink (pupBlinkAt), nuzzle (the head pressed toward BEAN's cheek).
// LEAD PLACEHOLDER (a blockout drawn in place). agent c BUILDS + tunes: the run cycle, THE LEAP + catch, the cuddle idles, the hop to the
// shoulder, the nuzzle, the ear pop at frame 0.
import { Pen } from "../bridge/toon";
import { P2, rgba, local, thru, WHITE, cl01, lerp } from "./cast_kit";
import { V3, HY_PAL, YARD, FPS, PUP_R, PUP_HEAD_R, PUP_HEAD_D, PUP_LEG, PUP_LEAP0, PUP_HELD_D, PUP_SHOULDER_D, PUP_NUZZLE_D, puppyAt, pupBlinkAt, seatAt, shotAt, k1, smooth, wob, flailAt, beanHopAt } from "./story";
import { Card } from "./fx_cam";
import { UM } from "./cast_rl_limb";
import { U, SEAT_SC } from "./cast_hy_bean";

const P = HY_PAL;
const M = (m: number) => m * UM;
/** how far the puppy card is pulled toward the lens while held / on the shoulder (m) */
export const PUP_DZ = 0.5;
/** (cast-side pose remap; story.ts PUP_HELD_D / PUP_SHOULDER_D / PUP_NUZZLE_D put the puppy in FRONT of BEAN's chest / over his cheek: the
 *  brief wants it AT HIS SHOULDER, BESIDE his face, never covering it). Offsets from BEAN's base (m): HOLD = snuggled at his screen-right
 *  shoulder in his wrapped arm (body centre at shoulder height, its head beside his cheek with a clear gap), SHOULDER = perched a touch higher
 *  on the shoulder (the flail), NUZZLE = its head tipped in to touch his cheek's OUTLINE (never over the face). The lead may copy these into
 *  story.ts (PUP_HELD_D / PUP_SHOULDER_D / PUP_NUZZLE_D). */
// (QA fix: BEAN stands; the hold against his UPPER CHEST, a touch to the side) = story's offsets
export const PUP_HOLD_C: V3 = PUP_HELD_D, PUP_SHOULDER_C: V3 = PUP_SHOULDER_D, PUP_NUZZLE_C: V3 = PUP_NUZZLE_D;
/** THE LEAP lands ON "you." 124 (story's leap runs 118-126: the cast lands it 2 frames early so THE CATCH reads on the key word) */
const LEAP_A = 118, LEAP_B = 124;
export type PupPose = ReturnType<typeof puppyAt> & { tuck: number };
const pmemo = new Map<number, PupPose>();
/** THE PUPPY's live pose for the cast (story puppyAt + the shoulder remap + the leap landing ON 124) */
export const pupPose = (t: number): PupPose => {
  const key = Math.round(t * 30000), hit = pmemo.get(key);
  if (hit) return hit;
  const s = puppyAt(t), f = t * FPS, id = shotAt(f).id, b = seatAt("bean", id);
  const off = (d: V3): V3 => [b[0] + d[0], b[1] + d[1], b[2] + d[2]];
  const H = off(PUP_HOLD_C), S = off(PUP_SHOULDER_C), N = off(PUP_NUZZLE_C);
  const mixV = (a: V3, c: V3, u: number, hop = 0): V3 => { const k = smooth(u); return [a[0] + (c[0] - a[0]) * k, a[1] + (c[1] - a[1]) * k + hop * Math.sin(Math.PI * Math.min(1, Math.max(0, u))), a[2] + (c[2] - a[2]) * k]; };
  let p: V3 = s.p, held = s.held, shoulder = s.shoulder, nuzzle = s.nuzzle, leap = s.leap, face = s.face, squash = s.squash, run = s.run;
  if (id === 2 && f >= LEAP_A) {
    if (f < LEAP_B) { leap = (f - LEAP_A) / (LEAP_B - LEAP_A); p = mixV([YARD[0] + PUP_LEAP0[0], YARD[1] + PUP_LEAP0[1], YARD[2] + PUP_LEAP0[2]], H, leap, 0.2); held = 0; face = -1; }
    else { leap = 0; p = H; held = 1; face = -0.25 * (1 - k1(f, [[124, 0], [134, 1]])); squash = wob(f, LEAP_B, 0.3, 4); }
    run = 0;
  } else if (id === 4) {
    if (f >= 378 && f < 386) { const u = (f - 378) / 8; p = mixV(H, S, u, 0.12); }
    else if (f >= 518 && f < 568) { const u = f < 526 ? (f - 518) / 8 : f >= 560 ? 1 - (f - 560) / 8 : 1; p = mixV(S, N, u); face = -0.8 * smooth(u); }
    else p = held > 0.5 ? H : S;
    // THE HAPPY HOP: the hugged puppy bounces with BEAN
    p = [p[0], p[1] + beanHopAt(t).dy, p[2]];
  } else if (id !== 2) p = held > 0.5 ? H : S;
  // tuck: the puppy settled in an arm (the legs tucked under its round body, not dangling)
  const tuck = id === 2 && f < LEAP_B ? 0 : Math.max(held, shoulder * (1 - 0.3 * flailAt(t).k), nuzzle);
  const out: PupPose = { ...s, p, held, shoulder, nuzzle, leap, face, squash, run, tuck };
  pmemo.set(key, out); if (pmemo.size > 64) pmemo.delete(pmemo.keys().next().value as number);
  return out;
};
/** the puppy's card (its own plane through its live body centre z) */
export const pupK = (t: number): Card => ({ O: [YARD[0], YARD[1], pupPose(t).p[2]], S: SEAT_SC, yaw: 0, roll: 0 });
/** the nearer-pull for the current pose (0 while running / leaping; eased in over the end of THE LEAP so the size never pops) */
export const pupDz = (t: number) => { const s = pupPose(t); return PUP_DZ * Math.max(s.held, s.shoulder, s.nuzzle, smooth(s.leap)); };

export type Pup = { f: number; c: P2; hc: P2; face: number; run: number; ph: number; leap: number; lookUp: number; ear: number; wag: number; sq: number; blink: number; lt: number; tuck: number };
export const pupState = (t: number, lt = -2.3): Pup => {
  const s = pupPose(t), px = s.p[0] - YARD[0], py = s.p[1] - YARD[1], fd = s.face;
  const c = U(px, py), hc = U(px + fd * PUP_HEAD_D[0], py + PUP_HEAD_D[1] + 0.02 * s.lookUp);
  return { f: Math.round(t * 30), c, hc, face: fd, run: s.run, ph: s.ph, leap: s.leap, lookUp: s.lookUp, ear: s.earPop, wag: s.wag, sq: s.squash, blink: pupBlinkAt(t), lt, tuck: s.tuck };
};
export const pupPts = (s: Pup): P2[] => { const r = M(PUP_R + PUP_HEAD_R) * 1.6; return [[s.c[0] - r, s.c[1] - r * 1.2], [s.c[0] + r, s.c[1] + r * 0.9], [s.hc[0] - r * 0.8, s.hc[1] - r * 0.9], [s.hc[0] + r * 0.8, s.hc[1] + r * 0.6]]; };

export const drawPup = (p: Pen, s: Pup) => {
  const olS = p.ol; p.ol = 5;
  const R = M(PUP_R), HR = M(PUP_HEAD_R), sx = 1 + 0.15 * s.sq + 0.18 * s.leap * (1 - s.leap) * 4, sy = 1 - 0.15 * s.sq;
  const back = -Math.sign(s.face || 1);
  // THE TAIL PUFF (behind the body, on the side away from the face), wagging
  local(p, s.c[0] + back * R * 0.95, s.c[1] - R * 0.35, 0.35 * s.wag, () => p.ell(0, -R * 0.15, R * 0.32, R * 0.3, P.pup, 4.5));
  // four STUBBY round legs (a blur on the stride when running; tucked forward in THE LEAP)
  for (let i = 0; i < 4; i++) {
    const lx = (-0.55 + i * 0.37) * R, sw = s.run * 0.35 * R * Math.sin(2 * Math.PI * (s.ph + (i % 2) * 0.5)) + s.leap * (1 - s.leap) * 4 * -back * 0.3 * R;
    p.ell(s.c[0] + lx + sw, s.c[1] + R * 0.72, M(PUP_LEG) * 0.75, M(PUP_LEG), i % 2 ? P.pupDk : P.pup, 4.5);
  }
  // THE ROUND BODY
  local(p, s.c[0], s.c[1], 0, () => { p.ell(0, 0, R * 1.15 * sx, R * sy, P.pup, 5); p.ell(-R * 0.35, -R * 0.4, R * 0.4, R * 0.2, rgba(WHITE, 0.4), 0); });
  // THE HEAD: round, the BROWN EAR PATCH on its screen-right side, a cream flop ear on the other, dot eyes, a round nose, a closed "w" smile
  local(p, s.hc[0], s.hc[1], 0.06 * s.face, () => {
    const ear = cl01(s.ear), flap = s.run * 0.25 * Math.sin(2 * Math.PI * s.ph * 2);
    local(p, -HR * 0.8, -HR * 0.55, -0.5 - 0.6 * (1 - ear) + flap, () => p.ell(0, HR * 0.35, HR * 0.34, HR * 0.55, P.pupDk, 4.5));
    local(p, HR * 0.8, -HR * 0.55, 0.5 + 0.6 * (1 - ear) - flap, () => p.ell(0, HR * 0.35, HR * 0.34, HR * 0.55, P.pupEar, 4.5));
    p.ell(0, 0, HR, HR * 0.92, P.pup, 5);
    p.ell(HR * 0.38, -HR * 0.12, HR * 0.36, HR * 0.32, P.pupEar, 0);
    const lx = s.face * HR * 0.18, ly = -s.lookUp * HR * 0.12;
    for (const sd of [-1, 1]) {
      const ex = sd * HR * 0.36 + lx, ey = -HR * 0.08 + ly;
      if (s.blink > 0.6) { p.g.lineCap = "round"; p.stroke(thru([ex - 7, ey], [ex, ey + 5], [ex + 7, ey], 8), 5); }
      else { p.dot(ex, ey, lerp(8, 3, s.blink), P.pupil); p.dot(ex - 2.5, ey - 3, 2.6, WHITE); }
    }
    for (const sd of [-1, 1]) p.ell(sd * HR * 0.62 + lx, HR * 0.25, HR * 0.17, HR * 0.09, rgba(P.pupBlush, 0.6), 0);
    p.ell(lx, HR * 0.22 + ly, HR * 0.14, HR * 0.1, P.pupNose, 3);
    p.g.lineCap = "round";
    p.stroke(thru([lx - HR * 0.2, HR * 0.4 + ly], [lx - HR * 0.1, HR * 0.48 + ly], [lx, HR * 0.4 + ly], 6), 4.5);
    p.stroke(thru([lx, HR * 0.4 + ly], [lx + HR * 0.1, HR * 0.48 + ly], [lx + HR * 0.2, HR * 0.4 + ly], 6), 4.5);
  });
  p.ol = olS;
};
/** (contracts) the puppy's head centre (world) on its drawn card */
export const pupHeadW = (t: number): V3 => { const s = pupPose(t); return [s.p[0] + s.face * PUP_HEAD_D[0], s.p[1] + PUP_HEAD_D[1], s.p[2]]; };
