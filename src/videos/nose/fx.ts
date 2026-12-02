// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards: camera-facing, or flat). Drawings in fx_nose.ts.
// (shot 2) THE EYEPORT CARD: BEAN's screen-right eye, crisp (fx_port drawEyeFace at 2048: fibres, flecks, the catch-light),
//   the SAME picture cast draws there (cast eyeState: iris radius, look, lids), centred EXACTLY on the portal face (cast
//   EYEPORT_AT, story EYEP_D = the iris): portal 1 (out: on from f0 - 8 to the end of the dissolve), portal 2 (out, the mirror
//   shot) and portal 3 (inn: from the dissolve to f1 + 6, following BEAN as he strolls off).
// (shot 3) the DELETE slam: "DELETE!" (held 18 frames, beside the plunger toward screen-centre, off the editor's face) + an
//   impact ring at the cap; eraser CRUMBS + a puff where each eye screen's nose is wiped (170-186); red ink SPLATS round each
//   IGNORED stamp (211 / 226 / 241); the peeled IGNORED sticker FLUTTERS away (294-322); a "!" pop beside the editor's head on
//   "said" (308-331, clear of the OUTPUT screen's giant nose).
// (shot 4) THE MEME: a pop-art burst ring BEHIND BEAN's head (two drawings, frame pairs) + horror SHIVER lines + flying sweat
//   drops beside his head (never over his face, inside the frame, off the watermark).
// (shot 6) the saccade gag's "?" marks beside his head (523: screen-right, 533: screen-left; scale in, gone by 560).
// (shot 7) "SNIP!" + a white SNIP flash at body SNIP_AT on 662 (held 16 frames), small "snip!" pops + flashes on the rapid
//   snips (763 / 771 / 779), each held >= 10 frames.
// (shot 8) the whistle's MUSIC NOTES drifting up beside his head (818-852), the BONK: "BONK!" (above-left of his head toward
//   screen-centre, held 22 frames) + an impact star at the pole + wobble lines on the pole + STARS (+ two birdies) circling his
//   crown to the end.
// The full-frame overlays are fx_vision.tsx (Nose.tsx draws them): BlinkWipe, NoseView, MirrorFrame (+ an optional Blackout).
// RULES: no pops (every card scales or fades in/out), pure functions of (id, t) (seeded; two-drawing alternations on frame
// PAIRS, never a strobe), every effect is GONE before its shot's portal push / hard cut (except the portal faces), cards stay
// clear of faces and >= 0.6 m off the lens (except the portal faces), fully INSIDE the frame, OUT of the watermark corner
// (top-left) + the caption band. Words >= 5 % of the frame height.
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace, SU } from "../bridge/cast";
import { V3, FPS, SHOTS, HQ, PARK, PORTAL_SPANS, DELETE_L, DELETE_Y, LEYE_L, REYE_L, LAMP_L, BEAT, STAMPS, SNIPS, X_HIT, cardPoint, filterAt, spliceAt, endAt, memeAt, smooth, camAt } from "./story";
import { eyeAt, headAt, eyeState, BEAN_SC } from "./cast";
import { SNIP_AT } from "./body";
import { drawEyeFace } from "./fx_port";
import { SCLERA } from "./cast_nose";
import { dSound, dImpact, dSplat, dCrumbs, dSticker, dBang, dQ, dPeakRing, dShiver, dDrop, dSnipFlash, dNote, dOrbit, dWobble } from "./fx_nose";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const rmp = (f: number, f0: number, d: number) => smooth((f - f0) / d);
/** an on-envelope: scale/fade in over `up` frames from f0, hold, fade out over `dn` frames ending at f1 */
const env = (f: number, f0: number, f1: number, up = 3, dn = 5) => (f < f0 || f >= f1 ? 0 : Math.min(smooth((f - f0 + 1) / up), smooth((f1 - f) / dn)));
/** an ease-out-back scale-in (a little overshoot) */
const popIn = (f: number, f0: number, d = 4) => { const u = Math.max(0, Math.min(1, (f - f0 + 1) / d)); const c = 1.7; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); };

/** the EYEPORT card's world centre at (id, t): == cast EYEPORT_AT in the portal spans (it follows BEAN after the pull-back) */
export const EYEPORT_C = (id: number, t = 0): V3 => eyeAt(id, t);
/** is the EYEPORT card on at frame f of shot id (and its alpha): portals 1 + 2 out (shots 2, 6), portal 3 inn (shot 8) */
export const portK = (id: number, f: number) => {
  let k = 0;
  if (SHOTS[id - 1].place === "hq") return 0;
  for (const P of PORTAL_SPANS) {
    if (P.out === id) k = Math.max(k, Math.min(1, Math.max(0, (f - (P.f0 - 8)) / 6)));
    if (P.inn === id) k = Math.max(k, f <= P.f1 ? 1 : Math.max(0, 1 - (f - P.f1) / 6));
  }
  return k;
};
const BU = SU * BEAN_SC;
/** (QA2 B#7) a SCREEN-SPACE anchor: the world point at screen (sx, sy) (0..1, top-left origin), d metres in front of the lens of
 *  shot id's camera at frame f, + the metres per frame-height there (so a card can be sized as a fraction of the frame) */
const screenPt = (id: number, f: number, sx: number, sy: number, d: number): { P: V3; mH: number } => {
  const c = camAt(id, f), fw = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]], l = Math.hypot(fw[0], fw[1], fw[2]) || 1;
  const F = fw.map((v) => v / l), Rr = [-F[2], 0, F[0]], rl = Math.hypot(Rr[0], Rr[2]) || 1, R = [Rr[0] / rl, 0, Rr[2] / rl];
  const U = [R[1] * F[2] - R[2] * F[1], R[2] * F[0] - R[0] * F[2], R[0] * F[1] - R[1] * F[0]];
  const th = Math.tan((c.fov * Math.PI) / 360), mH = 2 * d * th, x = (sx - 0.5) * mH * (1080 / 1920), y = (0.5 - sy) * mH;
  return { P: [c.pos[0] + F[0] * d + R[0] * x + U[0] * y, c.pos[1] + F[1] * d + R[1] * x + U[1] * y, c.pos[2] + F[2] * d + R[2] * x + U[2] * y], mH };
};
/** the EYEPORT card's side (bean units): the sclera + its ink, square */
const PORT_U = 64;

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), pair = Math.floor(f / 2) % 2;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- the portal face: BEAN's eye (exactly the eye cast draws: the same eyeState) ----
  // (the card IS the head's eye, re-drawn crisp: it switches on / off at half-way with no fade (a faded unlit card read as a
  // milky ghost; the two pictures are identical, so the switch does not show))
  const ek = portK(id, f);
  if (ek >= 0.5) {
    const E = eyeState(id, t), u = 2048 / PORT_U;
    const look: [number, number] = [E.look[0], E.look[1]];
    card(`eyeport|${E.R.toFixed(2)}|${look.join(",")}|${E.top.toFixed(2)}|${E.bot.toFixed(2)}`, (p) => {
      drawEyeFace(p.g, 1024, 1024, E.R * u, { look, sclera: [SCLERA[0] * u, SCLERA[1] * u], top: E.top, bot: E.bot, skin: "#ffdcc0", ink: 4.2 * u });
    }, EYEPORT_C(id, t), PORT_U * BU, PORT_U * BU, { cw: 2048, ch: 2048 });
  }
  if (id === 3) {
    const Fi = filterAt(id, t);
    // DELETE!: beside the plunger, toward screen-centre, off the editor's face; an impact ring at the cap
    const dk = env(f, 167, 187, 3, 6);
    if (dk > 0.01) card(`del|${pair}`, (p) => dSound(p, "DELETE!", pair, ["#ff3a4a", "#ffe23a"], ["#ffffff", "#fff2a0", "#ffb020"], -0.1), at(HQ, DELETE_L[0] - 0.08, 1.74, DELETE_L[2] + 0.12), 0.7 * dk * popIn(f, 167), 0.35 * dk * popIn(f, 167), { cw: 1024, ch: 512 });
    if (f >= 167 && f < 177) { const v = (f - 167) / 10; card(`imp|${Math.round(v * 10)}`, (p) => dImpact(p, v, 5), at(HQ, DELETE_L[0], DELETE_Y + 0.08, DELETE_L[2] + 0.2), 0.45, 0.45); }
    // eraser crumbs where each eye screen's nose is wiped
    if (f >= 172 && f < 196) {
      const v = (f - 172) / 24;
      card(`crL|${Math.round(v * 24)}`, (p) => dCrumbs(p, v, 3), at(HQ, LEYE_L[0] + 0.22, LEYE_L[1] - 0.3 - 0.1 * v, LEYE_L[2] + 0.1), 0.34, 0.51, { cw: 256, ch: 384 });
      card(`crR|${Math.round(v * 24)}`, (p) => dCrumbs(p, v, 7), at(HQ, REYE_L[0] - 0.22, REYE_L[1] - 0.3 - 0.1 * v, REYE_L[2] + 0.1), 0.34, 0.51, { cw: 256, ch: 384 });
    }
    // ink splats round each IGNORED stamp
    STAMPS.forEach((s, i) => {
      const k = env(f, s, s + 12, 1, 6);
      if (k > 0.01) { const v = Math.min(1, (f - s) / 12); card(`spl${i}|${Math.round(v * 12)}`, (p) => dSplat(p, v, 11 + i), at(cardPoint(i), 0, 0, 0.09), 0.3 * (0.8 + 0.2 * k), 0.3 * (0.8 + 0.2 * k)); }
    });
    // the peeled IGNORED sticker flutters away (up + right), spinning, gone by 322
    if (f >= 296 && f < 322) {
      const u = (f - 296) / 26, c = cardPoint(0), k = env(f, 296, 322, 2, 6);
      const P: V3 = [c[0] + 0.55 * u + 0.06 * Math.sin(u * 9), c[1] + 0.12 + 0.55 * u - 0.12 * u * u, c[2] + 0.12];
      const flip = Math.cos(u * 7.5), rot = 0.6 * Math.sin(u * 5) - 0.3 * u;
      card(`stk|${Math.round(u * 26)}`, (p) => dSticker(p, flip), P, 0.46 * k, 0.23 * k, { rot });   // (QA B#11) bigger
    }
    // "!" beside the editor's head on "said" (clear of the OUTPUT screen's nose, bottom-centre of its glass)
    const bk = env(f, 308, 331, 3, 6);
    if (bk > 0.01) { const h = headAt(id, t, "editor"); card(`bang|${pair}`, (p) => dBang(p, pair), at(h, 0.47, 0.33, 0.12), 0.2 * bk * popIn(f, 308), 0.3 * bk * popIn(f, 308), { cw: 256, ch: 384 }); }
  }
  if (id === 4) {
    const M = memeAt(id, t), h = headAt(id, t), ph = M.buzz;
    // the pop-art burst ring BEHIND his head (centred a touch low: its top stays clear of the watermark corner)
    const sw = 1 + 0.06 * M.unsee;
    card(`ring|${ph}`, (p) => dPeakRing(p, ph), at(h, 0, -0.04, -0.3), 0.98 * sw, 0.98 * sw, { cw: 1024, ch: 1024 });   // (QA B#15) bigger: it rings the whole head
    // horror shiver lines beside the crown + flying sweat drops (from 340)
    const sk = M.sweat;
    if (sk > 0.01) {
      card(`shL|${ph}`, (p) => dShiver(p, ph, -1), at(h, -0.235, 0.21, 0.06), 0.09 * sk, 0.09 * sk, { cw: 256, ch: 256 });
      card(`shR|${ph}`, (p) => dShiver(p, ph, 1), at(h, 0.235, 0.21, 0.06), 0.09 * sk, 0.09 * sk, { cw: 256, ch: 256 });
      for (let i = 0; i < 2; i++) {
        const u = ((f - 340 + i * 9) % 18) / 18, sd = i ? 1 : -1;
        card(`drop${i}|${Math.round(u * 18)}`, (p) => dDrop(p), at(h, sd * (0.215 + 0.03 * u), 0.1 - 0.1 * u * u, 0.07), 0.03 * sk * (1 - u * 0.5), 0.045 * sk * (1 - u * 0.5), { cw: 128, ch: 192, rot: sd * 0.5 });
      }
    }
  }
  if (id === 6) {
    // the saccade gag: a "?" pops beside his head after each of the first two jumps (QA2 B#7: placed in SCREEN space inside the
    // mirror inset, 1.5x, fully in frame, clear of the watermark corner)
    [[523, 0.85], [533, 0.15]].forEach(([s, sx], i) => {
      const k = env(f, s, s + 24, 4, 6);
      if (k > 0.01) { const A = screenPt(id, f, sx, 0.3 - 0.01 * k, 0.6), hq = 0.105 * A.mH * k * popIn(f, s, 5); card(`q${i}|${pair}`, (p) => dQ(p, pair), A.P, hq * 0.8, hq, { cw: 256, ch: 320, rot: i ? 0.15 : -0.12 }); }
    });
  }
  if (id === 7) {
    const S = spliceAt(id, t), SN = SNIP_AT;
    // the first big SNIP: a white flash at the cut + "SNIP!" up-left (toward screen-centre, off his face)
    if (f >= 661 && f < 669) { const v = (f - 661) / 8; card(`sf|${Math.round(v * 8)}`, (p) => dSnipFlash(p, v), at(SN, 0, 0.02, 0.14), 0.36, 0.36); }
    const wk = env(f, 662, 680, 3, 6);
    if (wk > 0.01) card(`snip|${pair}`, (p) => dSound(p, "SNIP!", pair, ["#3ac8ff", "#ffffff"], ["#ffffff", "#fff6c0", "#ffd23a"], -0.12), at(SN, -0.46, 0.86, 0.2), 0.5 * wk * popIn(f, 662), 0.25 * wk * popIn(f, 662), { cw: 1024, ch: 512 });
    // the mad barber's rapid snips: a flash each + a small "snip!" pop (alternating sides), each held 10+ frames
    SNIPS.slice(1).forEach((s, i) => {
      if (f >= s - 1 && f < s + 5) { const v = (f - s + 1) / 6; card(`rf${i}|${Math.round(v * 6)}`, (p) => dSnipFlash(p, v), at(SN, 0, 0.02, 0.14), 0.26, 0.26); }
      const k = env(f, s, Math.min(s + 12, 786), 2, 4);
      if (k > 0.01) card(`rs${i}|${pair}`, (p) => dSound(p, "snip!", pair, ["#3ac8ff", "#ffffff"], ["#ffffff", "#fff6c0", "#ffd23a"], i % 2 ? 0.1 : -0.12), at(SN, i % 2 ? 0.44 : -0.46, i % 2 ? 0.56 : 0.82, 0.2), 0.36 * k, 0.18 * k, { cw: 1024, ch: 512 });
    });
    void S;
  }
  if (id === 8) {
    const E = endAt(id, t), h = headAt(id, t);
    // the whistle: notes drifting up beside his head (behind him: screen-left of the crown), staggered
    // (QA2 B#12) 2x, cream-gold with an ink outline + a pale halo, puffed out of his pursed mouth (screen-right) and rising beside
    // his head, staggered
    if (E.whistle > 0.01) for (let i = 0; i < 3; i++) {
      const per = 21, u = (((f - 818 + i * 7) % per) + per) % per / per, k = E.whistle * Math.min(1, u * 5) * (1 - u) * 1.25, v = (Math.floor((f - 818 + i * 7) / per) + i) % 2;
      if (k > 0.01 && f - 818 + i * 7 >= 0) card(`note${i}|${v}`, (p) => { const g = p.g; g.save(); g.shadowColor = "rgba(255,248,214,0.95)"; g.shadowBlur = 18; dNote(p, v, "#ffe9a0"); g.restore(); }, at(h, 0.3 + 0.08 * (i - 1) + 0.12 * u + 0.03 * Math.sin(u * 7 + i), -0.06 + 0.5 * u, 0.08), 0.24 * Math.min(1, k), 0.24 * Math.min(1, k), { cw: 256, ch: 256, rot: 0.25 * Math.sin(u * 6 + i) });
    }
    // THE BONK: the word (above-left of his head, toward screen-centre) + an impact star at the pole + the pole's wobble lines
    // (QA2 A#5 / B#14) the word up-left of the CONTACT point (his face on the pole), toward screen-centre, inside the frame; the
    // impact star ON the contact point
    const CONTACT: V3 = at(PARK, X_HIT + 0.24, 1.36, 0.1);
    const bw = env(f, BEAT.bonk, BEAT.bonk + 22, 2, 6);
    if (bw > 0.01) card(`bonk|${pair}`, (p) => dSound(p, "BONK!", pair, ["#ffe23a", "#ff8a2a"], ["#ffffff", "#ffe0f0", "#ff5a8a"], -0.14), at(CONTACT, -0.42, 0.6, 0.05), 0.6 * bw * popIn(f, BEAT.bonk), 0.3 * bw * popIn(f, BEAT.bonk), { cw: 1024, ch: 512 });
    if (f >= BEAT.bonk && f < BEAT.bonk + 9) { const v = (f - BEAT.bonk) / 9; card(`bimp|${Math.round(v * 9)}`, (p) => dImpact(p, v, 9), CONTACT, 0.36, 0.36); }
    const wb = env(f, BEAT.bonk + 1, BEAT.bonk + 18, 2, 6);
    if (wb > 0.01) card(`wob|${pair}`, (p) => dWobble(p, pair), at(PARK, LAMP_L[0], 2.35, LAMP_L[2] + 0.1), 0.24 * wb, 0.48 * wb, { cw: 256, ch: 512 });
    // the stars + birdies orbiting his crown (the near half in front of his head, the far half behind)
    const sk = rmp(f, BEAT.bonk + 3, 6);
    if (sk > 0.01) {
      // (QA2 B#13) bigger stars, a tighter orbit hugging his crown
      const ang = (f - BEAT.bonk) * 0.24, v = pair, P = at(h, 0, 0.27, 0);
      card(`orbF|${Math.round(ang * 20)}|${v}`, (p) => dOrbit(p, ang, v, true), at(P, 0, 0, 0.14), 0.6 * sk, 0.3 * sk, { cw: 512, ch: 256 });
      card(`orbB|${Math.round(ang * 20)}|${v}`, (p) => dOrbit(p, ang, v, false), at(P, 0, 0, -0.16), 0.6 * sk, 0.3 * sk, { cw: 512, ch: 256 });
    }
  }
  void cam;
  return out;
};
