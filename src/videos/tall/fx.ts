// OWNER: agent c (cast + fx). Every EFFECT card (unlit Canvas2D cards, camera-facing; drawings in fx_tall.ts + fx_port.ts):
// (shot 1) the wake "!" pop, the leap puff + speed lines, the landing dust, the pencil scribble ticks, THE ZOOM BUBBLE (the two
// marks HUGE, a ruler, a red arrow, "1 cm"; its tail to the marks), the "1 cm" TAG that POOFS as he deflates, the deflate
// "pfff" puff, THE XRAYPORT card (portal 1 out); (shot 2) the "23" COUNTER, the jiggle wobble lines, GRAVITY's fall speed
// lines + the THUD dust + "THUD!", "SQUISH!", the WATER DROPLETS squirting out of the cushions + splats, the RULER with the
// red ARROW sinking; (shot 3) the POP-ART burst behind the meme; (shot 4) the "FLUMP" puff, Zz, THE X-RAY INSET (straws,
// droplets, "SLURP!"), "BOING!" + the toe wiggle lines, THE MOONPORT card (portal 2 out); (shot 5) the "OUT OF OFFICE" sign,
// the stretch lines, THE MEASURING TAPE "+5 cm"; (shot 6) the SPLASH, the "BOOP!" star, the pencil ticks, "CRUNCH!" + crumbs,
// the wink sparkle. fx_vision.tsx: LightsOut + CloudWipe (Tall.tsx).
// PLACEMENT: bubbles / words / signs are SCREEN-SAFE: anchored to a world point, projected through story camAt, clamped
// inside the frame (4 % margins), above the caption band (bottom 20 %) and out of the watermark box (top-left), then put
// back into the world at the anchor's depth with a size given as a fraction of the frame. So they stay in frame and
// readable whatever the final cameras are. Every card scales or fades in/out (no pops); two-drawing alternations on frame
// PAIRS; each shot's effects are gone before its portal push / wipe (the portal faces excepted).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, ROOM, SPINE, SPACE, SIGN_L, XRAY_D, MOON_L, MOON_D, CHART_L, MARK_HI_Y, MARK_LO_Y, INSET_L, POOL_L, PORTAL_SPANS, BEAN_CHART_L, BEAN_BED_HEAD_L, FEET_POP_L, CUSH_N, CUSH_R,
  wakeAt, markAt, nightAt, signAt, tapeAt, astroAt, spineStack, cushAt, gravAt, capsuleAt, endAt, beanAt, tallAt, camAt, smooth, clamp01,
} from "./story";
import { XRAYPORT_AT, headAt, handAt } from "./cast";
import { cushFace } from "./body";
import { markEnd } from "./props_room";
import { drawXrayFace, drawMoonFace } from "./fx_port";
import { rnd } from "./fx_draw";
import {
  dWordT, dBurstT, dBang, dPuffT, dSpeedT, dDust, dZoom, dTag, dCount, dDrop, dRuler, dArrow, dDash, dPopArt, dZ, dWiggle, dSparkle,
  dInset, InsetS, dSign, dTape, dTapeFlag, dSplash, dBoop, dCrumbs,
} from "./fx_tall";
import { CushMood } from "./cast_cush";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (f: number, a: number, b: number) => smooth((f - a) / (b - a));
/** in -> hold -> out envelope (frames) */
const env = (f: number, a: number, up: number, b: number, dn: number) => sm(f, a, a + up) * (1 - sm(f, b, b + dn));
const pop = (k: number) => (k <= 0 ? 0 : k >= 1 ? 1 : 1 + 0.18 * Math.sin(Math.PI * k) * (1 - k) * 2 + (k - 1) * 0); // a little overshoot on the way in
const easeBack = (k: number) => { const c = 1.9; return k <= 0 ? 0 : k >= 1 ? 1 : 1 + (c + 1) * (k - 1) ** 3 + c * (k - 1) ** 2; };

/** the XRAYPORT card's world centre (== ROOM + story XRAY_L, 1 cm toward the lens so it sits over the body card) */
export const XRAYPORT_C: V3 = at(XRAYPORT_AT, 0, 0, 0.01);
/** the MOONPORT card's world centre (== ROOM + story MOON_L, 1 cm toward the lens: over sets' moon disc) */
export const MOONPORT_C: V3 = at(ROOM, MOON_L[0], MOON_L[1], MOON_L[2] + 0.01);
/** is a portal card on at frame f of shot id (its alpha): "xray" (portal 1 out, shot 1), "moon" (portal 2 out, shot 4) */
export const portK = (id: number, f: number, face: "xray" | "moon") => {
  if ((face === "xray" && id !== 1) || (face === "moon" && id !== 4)) return 0;
  let k = 0;
  for (const P of PORTAL_SPANS) if (P.out === id) k = Math.max(k, Math.min(1, Math.max(0, (f - (P.f0 - 8)) / 6)));
  return face === "xray" ? Math.max(k, wakeAt(id, f / FPS).xray) : k;
};

// ---------------- screen-safe placement ----------------
type Basis = { pos: V3; fwd: V3; right: V3; up: V3; th: number; ar: number };
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const basis = (id: number, f: number): Basis => {
  const c = camAt(id, f), fwd = nrm(sub(c.look, c.pos)), r0 = nrm(cross(fwd, [0, 1, 0])), u0 = cross(r0, fwd), cr = Math.cos(c.roll), sr = Math.sin(c.roll);
  const right: V3 = [r0[0] * cr + u0[0] * sr, r0[1] * cr + u0[1] * sr, r0[2] * cr + u0[2] * sr], up: V3 = [-r0[0] * sr + u0[0] * cr, -r0[1] * sr + u0[1] * cr, -r0[2] * sr + u0[2] * cr];
  return { pos: c.pos, fwd, right, up, th: Math.tan((c.fov * Math.PI) / 360), ar: 1080 / 1920 };
};
const proj = (B: Basis, P: V3) => { const d = sub(P, B.pos), z = Math.max(0.05, dot(d, B.fwd)); return { u: 0.5 + dot(d, B.right) / (z * B.th * B.ar) / 2, v: 0.5 - dot(d, B.up) / (z * B.th) / 2, z }; };
const unproj = (B: Basis, u: number, v: number, z: number): V3 => {
  const x = (u - 0.5) * 2 * z * B.th * B.ar, y = (0.5 - v) * 2 * z * B.th;
  return [B.pos[0] + B.fwd[0] * z + B.right[0] * x + B.up[0] * y, B.pos[1] + B.fwd[1] * z + B.right[1] * x + B.up[1] * y, B.pos[2] + B.fwd[2] * z + B.right[2] * x + B.up[2] * y];
};
/** a card of frame-height fraction hF (and aspect asp = w / h) anchored at world P (+ a screen offset), clamped screen-safe.
 *  Returns the world centre + world size + the clamped screen spot. */
const safe = (B: Basis, P: V3, hF: number, asp = 1, du = 0, dv = 0, o: { vMax?: number; zPull?: number } = {}) => {
  const pr = proj(B, P), z = Math.max(0.3, pr.z - (o.zPull ?? 0)), wF = (hF * asp) / (B.ar * 1);
  const m = 0.035, vMax = o.vMax ?? 0.8;
  let u = Math.max(m + wF / 2, Math.min(1 - m - wF / 2, pr.u + du)), v = Math.max(m + hF / 2, Math.min(vMax - hF / 2, pr.v + dv));
  if (u - wF / 2 < 0.41 && v - hF / 2 < 0.125) v = 0.125 + hF / 2; // the watermark box stays clear
  const h = hF * 2 * z * B.th;
  return { P: unproj(B, u, v, z), w: h * asp, h, u, v, z };
};

/** a square screen-safe card (frame-height fraction hF, its round content ~hF / 1.32) placed at the first candidate screen
 *  offset (from the anchor P) whose disc clears a FACE (world centre Fc, radius fr m) */
const avoid = (B: Basis, P: V3, hF: number, Fc: V3, fr: number, cands: [number, number][], zPull = 0) => {
  const pf = proj(B, Fc), rf = fr / (2 * pf.z * B.th), rb = hF / 2 / 1.25;
  let best = safe(B, P, hF, 1, cands[0][0], cands[0][1], { zPull }), bestD = -1e9;
  for (const [du, dv] of cands) {
    const S = safe(B, P, hF, 1, du, dv, { zPull }), d = Math.hypot((S.u - pf.u) * B.ar, S.v - pf.v) - (rb + rf);
    if (d > 0.01) return S;
    if (d > bestD) { bestD = d; best = S; }
  }
  return best;
};
/** the card-pixel point of a screen spot pm on a square screen-safe card S (canvas cw px), snapped to 8 px */
const tailPx = (B: Basis, S: { u: number; v: number; h: number; z: number }, pm: { u: number; v: number }, cw: number): [number, number] => {
  const ppm = cw / S.h, x = (pm.u - S.u) * 2 * S.z * B.th * B.ar * ppm, y = (pm.v - S.v) * 2 * S.z * B.th * ppm;
  return [Math.round((cw / 2 + x) / 8) * 8, Math.round((cw / 2 + y) / 8) * 8];
};

/** (qa) GRAVITY's "OUT OF OFFICE" sign (shot 5, 722-804): it hangs by its rope from GRAVITY's EMPTY office chair (props_space
 *  places the chair from `tie`): the pair drifts across the UPPER frame (v ~0.21: over the astronaut's head, under the
 *  watermark band), from off-screen left to off-screen right, tumbling slowly. Returns the sign's world centre P, world
 *  size w x h, its screen roll, the rope's end (world) + the card's in-plane axes, or null when off. */
export const SIGN_F0 = 714, SIGN_F1 = 800;
export const signPose = (f: number) => {
  if (f < SIGN_F0 || f >= SIGN_F1) return null;
  const B = basis(5, f), z = proj(B, at(SPACE, ...SIGN_L)).z, ul = (f - SIGN_F0) / (SIGN_F1 - SIGN_F0);
  const u = -0.42 + 1.9 * ul, v = 0.21 + 0.012 * Math.sin(ul * 7), hF = 0.15, h = hF * 2 * z * B.th, w = h * 1.333;
  const P = unproj(B, u, v, z), rot = 0.3 - 0.75 * ul + 0.07 * Math.sin(ul * 11), c = Math.cos(rot), s = Math.sin(rot);
  const ex: V3 = [B.right[0] * c + B.up[0] * s, B.right[1] * c + B.up[1] * s, B.right[2] * c + B.up[2] * s];
  const ey: V3 = [-B.right[0] * s + B.up[0] * c, -B.right[1] * s + B.up[1] * c, -B.right[2] * s + B.up[2] * c];
  // the rope's end: the card's right edge, upper (dSign: 1014, 130 of 1024 x 768)
  const ax = 0.49 * w, ay = 0.33 * h, tie: V3 = [P[0] + ex[0] * ax + ey[0] * ay, P[1] + ex[1] * ax + ey[1] * ay, P[2] + ex[2] * ax + ey[2] * ay];
  return { P, w, h, rot, tie, ex, ey, fwd: B.fwd };
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), ph = Math.floor(f / 2) % 2, B = basis(id, f);
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft });
  };
  /** a screen-safe card: anchored at P, frame-height fraction hF, scaled by k */
  const sCard = (key: string, draw: (p: Pen) => void, P: V3, hF: number, k: number, o: { asp?: number; du?: number; dv?: number; cw?: number; ch?: number; rot?: number; soft?: boolean; zPull?: number; vMax?: number } = {}) => {
    if (k < 0.01) return null;
    const S = safe(B, P, hF, o.asp ?? 1, o.du ?? 0, o.dv ?? 0, { zPull: o.zPull ?? 0.05, vMax: o.vMax });
    card(key, draw, S.P, S.w * k, S.h * k, o);
    return S;
  };
  /** a word burst ("SQUISH!", "THUD!") */
  const word = (key: string, text: string, P: V3, hF: number, k: number, cols: string[], burst: [string, string] | null, o: { du?: number; dv?: number; tilt?: number; pull?: number } = {}) => {
    if (k < 0.01) return;
    const kk = easeBack(k);
    key = `top:${key}`; // (qa) screen words draw over the set (world.ts: depthTest off)
    if (burst) sCard(`${key}B|${ph}`, (p) => dBurstT(p, burst[0], burst[1], ph, 5), P, hF * 1.15, kk, { asp: 1.3, du: o.du, dv: o.dv, cw: 512, ch: 512, zPull: o.pull ?? 0.3 });
    sCard(`${key}W|${text}|${ph}`, (p) => dWordT(p, text, 1024, 384, 200, cols, ph * 1.3, o.tilt ?? -0.08), P, hF * 0.7, kk, { asp: 2.67, du: o.du, dv: o.dv, cw: 1024, ch: 384, zPull: (o.pull ?? 0.3) + 0.03 });
  };
  // ---- the portal faces ----
  const xk = portK(id, f, "xray");
  if (xk > 0.01) card(`xrayport|${Math.round(xk * 20)}`, (p) => drawXrayFace(p.g, 1024, 1024, 1000, { k: xk }), XRAYPORT_C, XRAY_D * 1.02 * (0.85 + 0.15 * xk), XRAY_D * 1.02 * (0.85 + 0.15 * xk), { cw: 2048, ch: 2048, soft: xk < 0.99 });
  const mk = portK(id, f, "moon");
  if (mk > 0.01) card(`moonport|${Math.round(mk * 20)}`, (p) => { p.g.globalAlpha = mk; drawMoonFace(p.g, 1024, 1024, 780); p.g.globalAlpha = 1; }, MOONPORT_C, MOON_D * 1.31, MOON_D * 1.31, { cw: 2048, ch: 2048, soft: true });

  if (id === 1) {
    const M = markAt(id, t), W = wakeAt(id, t), Hd = at(ROOM, ...BEAN_BED_HEAD_L);
    // the wake "!" (eyes POP 5-9), above-right of his head on the pillow
    const bk = env(f, 5, 3, 9, 4);
    if (bk > 0.01) card(`bang`, dBang, at(Hd, 0.42, 0.36, 0.12), 0.26 * easeBack(bk), 0.39 * easeBack(bk), { cw: 256, ch: 384, rot: -0.1 });
    // the leap: a puff where he bursts out of the bed (covers the bed -> leap hand-off at 14) + speed lines behind him
    const pv = clamp01((f - 11) / 12);
    if (f >= 11 && f < 23) card(`leapPuff|${Math.round(pv * 12)}`, (p) => dPuffT(p, pv, 7), at(Hd, 0.35, -0.12, 0.5), 0.8, 0.62, { soft: true });
    if (f >= 15 && f < 29) {
      const P0 = beanAt(1, (f - 3) / FPS), P1 = beanAt(1, f / FPS), sp = env(f, 15, 3, 25, 4);
      const pa = proj(B, P0), pb = proj(B, P1), rot = Math.atan2(-(pb.v - pa.v), (pb.u - pa.u) * B.ar);
      const Pc = headAt(1, t), back: V3 = [Pc[0] - (P1[0] - P0[0]) * 2.2, Pc[1] - 0.45 - (P1[1] - P0[1]) * 2.2, Pc[2] - 0.05];
      card(`speed|${ph}`, (p) => dSpeedT(p, 3 + ph), back, 0.55 * sp, 0.4 * sp, { rot, soft: true });
    }
    // the landing dust at his feet against the chart (30)
    const dv = clamp01((f - 30) / 10);
    if (f >= 30 && f < 40) card(`land|${Math.round(dv * 10)}`, (p) => dDust(p, dv, 5), at(ROOM, BEAN_CHART_L[0], 0.12, BEAN_CHART_L[2] + 0.18), 0.9, 0.45, { cw: 512, ch: 256, soft: true });
    // the pencil scribble ticks (40-48) at the pencil tip, beside his head on the casing
    const sk = env(f, 39, 2, 47, 3);
    if (sk > 0.01) { const Hh = headAt(1, t); card(`scrib|${ph}`, (p) => dWiggle(p, ph), [Hh[0] - 0.3, Hh[1] + 0.22, Hh[2] + 0.05], 0.22 * sk, 0.22 * sk, { cw: 256, ch: 256 }); }
    // THE ZOOM BUBBLE: the marks HUGE + "1 cm" (72-124), screen-safe beside him, the tail to the marks
    if (M.zoom > 0.01) {
      // (qa) the tail aims at the marks' visible END on the door (right of his head); the bubble sits below-right of it,
      // over the door: off his face + his hip hand
      const marks = at(ROOM, ...markEnd((MARK_LO_Y + MARK_HI_Y) / 2)), pm = proj(B, marks);
      const S = avoid(B, marks, 0.3, headAt(1, t), 0.3, [[0.17, 0.2], [0.17, 0.25], [0.2, 0.3], [0.3, 0.2]], 0.3), CW = 1280, Cc = CW / 2, R = CW / 2 / 1.32;
      const tail = tailPx(B, S, pm, CW), k = easeBack(M.zoom);
      card(`zoom|${tail[0]}|${tail[1]}`, (p) => dZoom(p, Cc, R, tail), S.P, S.h * k, S.h * k, { cw: CW, ch: CW });
    }
    // the "1 cm" TAG beside the marks (from the bubble's exit) that POOFS as he deflates (138-148)
    const tk = env(f, 116, 6, 137, 4);
    // (qa) the tag flags the gap right beside the marks' visible end on the door
    const marks = at(ROOM, ...markEnd((MARK_LO_Y + MARK_HI_Y) / 2));
    if (tk > 0.01) sCard(`tag`, dTag, marks, 0.07, easeBack(tk), { asp: 2, du: 0.16, dv: 0.05, cw: 512, ch: 256 });
    const pf = clamp01((f - 137) / 12);
    if (f >= 137 && f < 149) sCard(`tagPoof|${Math.round(pf * 12)}`, (p) => dPuffT(p, pf, 11), marks, 0.12, 1, { du: 0.16, dv: 0.05, soft: true });
    // the deflate "pfff": a sad puff of air out of his mouth side (140-154)
    const dfv = clamp01((f - 140) / 14);
    if (f >= 140 && f < 154) { const Hh = headAt(1, t); card(`pfff|${Math.round(dfv * 14)}`, (p) => dPuffT(p, dfv, 13, "#f4f4ff", "#dcdcf0"), [Hh[0] - 0.3 - 0.15 * dfv, Hh[1] - 0.2 + 0.04 * dfv, Hh[2] + 0.06], 0.28, 0.28, { soft: true }); }
    void W; void tallAt;
  }

  if (id === 2) {
    const ST = spineStack(id, t), C = cushAt(id, t), top = ST.top;
    // the "23" counter (222-266): counts up with the waves, lands on "23!"
    const ck = env(f, 220, 6, 262, 6);
    if (ck > 0.01) {
      const n = Math.max(1, Math.min(CUSH_N, Math.floor((f - 222) / 1.1) + 1)), done = n >= CUSH_N && f >= 248;
      sCard(`count|${n}|${done ? 1 : 0}|${done ? ph : 0}`, (p) => dCount(p, n, done, done ? ph : 0), at(SPINE, 0, top * 0.55, 0.6), 0.17, easeBack(ck) * (done ? 1.08 : 1), { du: 0.3, cw: 512, ch: 512 });
    }
    // the "squishy" wobble lines either side of the tower (238-258)
    const jk = env(f, 237, 3, 254, 4);
    // (qa) at the heights the close tower framing shows (206-240: cushions ~5-17)
    if (jk > 0.01) for (const sd of [-1, 1]) for (const yy of [4.6, 6.4, 8.2]) card(`wob|${ph}|${sd}`, (p) => dWiggle(p, ph), at(SPINE, sd * 0.95, yy, 0.3), 0.6 * jk, 0.6 * jk, { cw: 256, ch: 256, rot: sd > 0 ? 0 : Math.PI });
    // GRAVITY: speed lines above him as he drops (306-317), the THUD dust + "THUD!" (317-334)
    const G = gravAt(id, t);
    if (f >= 305 && f < 318) card(`gfall|${ph}`, (p) => dSpeedT(p, 9 + ph), at(G.p, 0, 1.9, 0.1), 1.3, 1.5, { rot: Math.PI / 2, soft: true });
    const tv = clamp01((f - 317) / 14);
    if (f >= 317 && f < 331) card(`thudDust|${Math.round(tv * 14)}`, (p) => dDust(p, tv, 21), at(SPINE, 0, top + 0.05, 0.55), 2.6, 1.3, { cw: 512, ch: 256, soft: true });
    // (qa) THUD + SQUISH sit LEFT of the tower (over the rib wall + the wing tips), clear of every cushion face + GRAVITY
    word("thud", "THUD!", at(SPINE, 0, top, 0.6), 0.12, env(f, 316, 3, 329, 5), ["#ffffff", "#c8c8d8"], ["#ff8a3a", "#ffd23a"], { du: -0.34, dv: 0.06, tilt: 0.12, pull: 0.2 });
    // "SQUISH!" on the squeeze (329-352)
    word("squish", "SQUISH!", at(SPINE, 0, top - 0.6, 0.6), 0.12, env(f, 328, 4, 348, 6), ["#bff6ff", "#2fa8c0"], ["#ff8ac0", "#ffd0ea"], { du: -0.34, dv: 0.06, tilt: -0.1 });
    // THE DROPLETS: fat blue drops squirting out of the cushions' sides like sweat (378-424), splats where they land
    if (f >= 376 && f < 428) {
      for (let i = 8; i < CUSH_N; i++) for (let j = 0; j < 4; j++) {
        const sd = j % 2 ? 1 : -1, t0 = 378 + 34 * rnd(i, j + 1) + (j > 1 ? 6 : 0), age = (f - t0) / FPS;
        if (age < 0 || age >= 0.75) continue;
        const P0 = cushFace(id, t0 / FPS, i), vx = sd * (1.1 + 0.6 * rnd(i, j + 7)), vy = 1.2 + 0.8 * rnd(i, j + 11), vz = 0.25 + 0.4 * rnd(i, j + 13), gA = -5.5;
        const P: V3 = [P0[0] + sd * CUSH_R * 0.85 + vx * age, P0[1] + vy * age + 0.5 * gA * age * age, P0[2] - 0.2 + vz * age];
        const vel: V3 = [vx, vy + gA * age, vz], a = proj(B, P), b = proj(B, [P[0] + vel[0] * 0.05, P[1] + vel[1] * 0.05, P[2] + vel[2] * 0.05]);
        const rot = Math.atan2(-(b.v - a.v), (b.u - a.u) * B.ar) - Math.PI / 2, gk = Math.min(1, age * 14);
        const sk = gk * (1 - sm(age * FPS, 16, 22.5));
        card(`drop`, dDrop, P, 0.24 * sk, 0.36 * sk, { cw: 128, ch: 192, rot });
      }
    }
    // the RULER beside the tower top + the red ARROW sinking with it (400-444) + a dashed "this morning" line
    // (qa) ONE ruler + ONE arrow: props_gags' 3D staff + red arrow carry the sink; this fx twin stays off
    const rk = 0 * sm(f, 398, 406);
    if (rk > 0.01) {
      const top0 = spineStack(id, 300 / FPS).top, Z = 0.25, P0: V3 = at(SPINE, 0.95, top0 - 1.05, Z), pr = proj(B, P0);
      const wF = 0.36 / (2 * pr.z * B.th * B.ar), du = Math.min(0, 0.955 - wF / 2 - pr.u), shift = du * 2 * pr.z * B.th * B.ar;
      const R0: V3 = [P0[0] + B.right[0] * shift, P0[1] + B.right[1] * shift, P0[2] + B.right[2] * shift];
      card(`ruler`, dRuler, R0, 0.36 * rk, 2.6 * rk, { cw: 256, ch: 1024 });
      card(`dash`, dDash, [R0[0] - 0.18, top0, R0[2] + 0.02], 0.6 * rk, 0.15 * rk, { cw: 256, ch: 64, soft: true });
      card(`arrow`, dArrow, [R0[0] - 0.42, top, R0[2] + 0.04], 0.5 * rk, 0.25 * rk, { cw: 256, ch: 128 });
    }
    void C;
  }

  if (id === 3) {
    // THE PEAK: the pop-art burst BEHIND him (two drawings on frame pairs), below the marks
    const O = beanAt(id, t);
    card(`popart|${ph}`, (p) => dPopArt(p, ph), [O[0], 0.62, O[2] - 0.12], 1.75, 1.75, { cw: 1024, ch: 1024 });
  }

  if (id === 4) {
    const N = nightAt(id, t), Hd = at(ROOM, ...BEAN_BED_HEAD_L);
    // the FLUMP puff as he lands (514-526)
    // (qa) from 511: the puff already covers his torso when the plank hands over to the bed card (515)
    const fv = clamp01((f - 511) / 15);
    if (f >= 511 && f < 526) card(`flump|${Math.round(fv * 15)}`, (p) => dPuffT(p, fv, 17), at(ROOM, -0.55, 0.72, -0.95), 1.3, 1.0, { soft: true });
    word("flump", "FLUMP!", at(ROOM, -0.6, 1.2, -1.0), 0.09, env(f, 513, 3, 528, 5), ["#fff4dc", "#ffbe3d"], null, { dv: -0.02, tilt: -0.1 });
    // Zz rising off his head while he settles (520-536) + (qa) a slow snore Zz cycle while the cushions slurp (548-612)
    for (let i = 0; i < 3; i++) {
      const a = (f - 518 - i * 5) / 16;
      const b = ((f - 548 - i * 7) % 21) / 21;
      if (f >= 548 + i * 7 && f < 612 && b > 0 && b < 1) card(`zs|${i}`, (p) => dZ(p, 1 - 0.15 * i), at(Hd, 0.2 + 0.2 * b + 0.08 * i, 0.3 + 0.38 * b, 0.2), 0.2 * Math.sin(Math.PI * b), 0.2 * Math.sin(Math.PI * b), { cw: 256, ch: 256, soft: true });
      if (a > 0 && a < 1) card(`z|${i}`, (p) => dZ(p, 1 - 0.2 * i), at(Hd, 0.18 + 0.25 * a + 0.1 * i, 0.32 + 0.45 * a, 0.2), 0.22 * Math.sin(Math.PI * a), 0.22 * Math.sin(Math.PI * a), { cw: 256, ch: 256, soft: true });
    }
    // THE X-RAY INSET (534-626): screen-safe over the bed, >= 46 % of the frame width, its tail to his back
    // (qa) in: the pop (easeBack); out: ONE plain ease-out 614-624 (no overshoot), the card dropped below 12 %
    const ik = (f < 600 ? easeBack(N.inset) : 1) * (1 - sm(f, 614, 624));
    if (ik > 0.12) {
      const IP = at(ROOM, ...INSET_L), pI = proj(B, IP), moon = proj(B, at(ROOM, ...MOON_L));
      const S = avoid(B, IP, 0.31, at(ROOM, ...MOON_L), 0.42, [[0.68, 0.19], [0.62, 0.37], [0.64, 0.33], [0.62, 0.44], [0.4, 0.4]].map(([u, v]) => [u - pI.u, v - pI.v] as [number, number]), 0.2);
      void moon;
      const back = at(ROOM, -0.75, 0.78, -1.3), pb = proj(B, back), R = 1024 / 2 / 1.3, Cc = 512, tq = tailPx(B, S, pb, 1024);
      const C4 = cushAt(id, t), drop = 1 - sm(f, 560, 580), slurp = N.slurp;
      const mood: CushMood = f >= 615 ? "boing" : f >= 582 ? "plump" : slurp > 0.3 ? "sip" : "drain";
      const s: InsetS = { fill: Math.round(Math.min(1.25, C4.fill) * 20) / 20, drop: Math.round(drop * 12) / 12, mood, jig: Math.round(C4.jiggle * 8) / 8, ph: mood === "sip" || mood === "boing" ? ph : 0, straw: Math.round(sm(f, 546, 554) * (1 - sm(f, 584, 592)) * 8) / 8 };
      card(`top:inset|${JSON.stringify(s)}|${tq}`, (p) => dInset(p, Cc, R, tq, s), S.P, S.h * ik, S.h * ik, { cw: 1024, ch: 1024 });
      // "SLURP!" across the top of the inset (558-582)
      word("slurp", "SLURP!", S.P, 0.11, env(f, 557, 4, 578, 5), ["#bff6ff", "#4ab0ff"], null, { dv: -0.14, du: -0.04, tilt: -0.08, pull: 0.05 });
    }
    // "BOING!" by his feet + toe wiggle lines (615-630: gone before the moon push gets going)
    const Fp = at(ROOM, FEET_POP_L[0] + 0.1, FEET_POP_L[1], FEET_POP_L[2]);
    word("boing", "BOING!", Fp, 0.12, env(f, 615, 3, 624, 5), ["#fff6a0", "#ff8a2a"], ["#ff5a8a", "#ffd0ea"], { dv: -0.12, du: 0.04, tilt: -0.12 });
    const tw = env(f, 619, 3, 624, 4);
    if (tw > 0.01) card(`toes|${ph}`, (p) => dWiggle(p, ph), at(Fp, 0.16, 0.08, 0.3), 0.34 * tw, 0.34 * tw, { cw: 256, ch: 256 });
  }

  if (id === 5) {
    // GRAVITY's "OUT OF OFFICE" sign: drifts through the upper frame (screen-safe), tumbling slowly (728-790)
    // (qa) hung on GRAVITY's empty chair (props_space), drifting over the upper frame: never on the astronaut
    const SG = signPose(f);
    if (SG) card(`top:sign`, dSign, SG.P, SG.w, SG.h, { cw: 1024, ch: 768, rot: SG.rot });
    void signAt;
    // the stretch: little "ahh" lines round his raised arms (800-824)
    const A = astroAt(id, t), sk = env(f, 801, 4, 820, 5);
    // (qa) the stretch lines: big, curved, white-and-yellow (black dashes read as debris), beside his raised gloves
    if (sk > 0.01) for (const sd of [-1, 1]) card(`ahh|${ph}|${sd}`, (p) => dWiggle(p, ph, "#fff27a"), [A.p[0] + sd * 0.5, A.top + 0.12, A.p[2] + 0.1], 0.46 * sk, 0.46 * sk, { cw: 256, ch: 256, rot: sd > 0 ? -0.6 : Math.PI + 0.6 });
    // THE MEASURING TAPE beside him (816-864): from his feet up to his head top, the flag "+N cm" climbing to "+5 cm"
    const Tp = tapeAt(id, t);
    if (Tp.k > 0.01) {
      // (qa) in: the pop; out: a plain ease (no overshoot)
      const foot = A.p[1] - 0.82, h = A.top - foot, mid: V3 = [A.p[0] + 0.62, foot + h / 2, A.p[2] + 0.15], k = f < 840 ? easeBack(Tp.k) : Tp.k;
      // (qa) the hook sits EXACTLY at his head top (the blade grows with him); the case stays above the captions (v <= 0.84)
      const pm = proj(B, mid), z2 = Math.max(0.3, pm.z - 0.05), vt = proj(B, [mid[0], A.top, mid[2]]).v, vb = Math.min(0.84, proj(B, [mid[0], foot, mid[2]]).v);
      const hF2 = Math.max(0.2, vb - vt), wF2 = (0.25 * Math.min(0.74, h / (2 * pm.z * B.th))) / B.ar, u2 = Math.min(0.955 - wF2 / 2, pm.u);
      const S2 = { u: u2, v: (vt + vb) / 2, z: z2, h: hF2 * 2 * z2 * B.th, w: wF2 * B.ar * 2 * z2 * B.th };
      card(`tape`, dTape, unproj(B, S2.u, S2.v, S2.z), S2.w * k, S2.h * (0.3 + 0.7 * k), { cw: 256, ch: 1024 });
      const cm = Tp.cm < 0.5 ? "+0 cm" : `+${Math.min(5, Math.round(Tp.cm))} cm`;
      const flagAt = unproj(B, S2.u, S2.v - (hF2 * (0.3 + 0.7 * k)) / 2, S2.z);   // (qa) rides the (scaled) hook
      // (qa) the flag rides ON the hook (his head top) and is BIG: >= 6 % of the frame; it swells on "taller" (847)
      const big = 1 + 0.25 * sm(f, 844, 850), boing = f >= 848 ? 0.1 * Math.sin((f - 848) * 0.9) * Math.exp(-(f - 848) / 6) : 0;
      sCard(`tflag|${cm}`, (p) => dTapeFlag(p, cm), flagAt, 0.075, k * (big + boing), { asp: 2, du: -0.06, dv: -0.03, cw: 512, ch: 256, zPull: 0.1 });
    }
  }

  if (id === 6) {
    // the SPLASH (906-922): a big water crown in the pool
    const Cp = capsuleAt(id, t), sv = clamp01((f - 905) / 18);
    // (qa) a blue-white crown with an ink rim + flying drops, IN FRONT of the capsule (behind the pool's front ring), its base
    // on the water (canvas y 600 = y 0.3)
    if (f >= 905 && f < 925) card(`splash|${Math.round(sv * 20)}`, (p) => dSplash(p, sv), at(ROOM, POOL_L[0], 0.3 + (216 / 768) * 2.1, POOL_L[2] + 0.78), 2.8, 2.1, { cw: 1024, ch: 768 });
    // (qa) SPLOOSH! big + dark-rimmed on a burst, over the sky right of the chute, gone (914) before he climbs out
    word("splash", "SPLOOSH!", at(ROOM, POOL_L[0], 2.2, POOL_L[2]), 0.13, env(f, 906, 3, 910, 4), ["#e8f8ff", "#2f86e8"], ["#2f86e8", "#bff0ff"], { du: 0.22, dv: -0.06, tilt: -0.1, pull: 1.6 });   // (qa) pulled in front of the chute lines (no line ink across it)
    // the BOOP (938-952) on the astronaut's head
    const A = astroAt(id, t), bk = env(f, 937, 3, 948, 5);
    if (bk > 0.01) sCard(`boop|${ph}`, (p) => dBoop(p, ph), [A.p[0] + 0.35, A.top + 0.25, A.p[2] + 0.2], 0.12, easeBack(bk), { du: 0.2, dv: -0.06, cw: 512, ch: 512 });
    // (qa) the deflate "pfff": a puff of air out of his suit side as he shrinks (941-957)
    const dv6 = clamp01((f - 941) / 16);
    if (f >= 941 && f < 957) card(`pfff6|${Math.round(dv6 * 16)}`, (p) => dPuffT(p, dv6, 13, "#f4f4ff", "#dcdcf0"), [A.p[0] - 0.45 - 0.2 * dv6, A.top - 0.75 + 0.05 * dv6, A.p[2] + 0.15], 0.5, 0.5, { soft: true });
    // (qa) the new HIGH mark: a sparkle on its end as he steps aside (1050-1064)
    const mk6 = env(f, 1050, 3, 1060, 5);
    if (mk6 > 0.01) card(`mark6|${ph}`, (p) => dSparkle(p), at(ROOM, ...markEnd(MARK_HI_Y)), 0.16 * easeBack(mk6), 0.16 * easeBack(mk6), { cw: 256, ch: 256, rot: ph * 0.3 });
    // the pencil ticks (1040-1050)
    const sk = env(f, 1039, 2, 1049, 3);
    if (sk > 0.01) { const Hh = headAt(6, t); card(`scrib6|${ph}`, (p) => dWiggle(p, ph), [Hh[0] - 0.3, Hh[1] + 0.22, Hh[2] + 0.05], 0.22 * sk, 0.22 * sk, { cw: 256, ch: 256 }); }
    // the toast CRUNCH (1064-1080): crumbs from his mouth + "CRUNCH!"
    const E = endAt(id, t), cv = clamp01((f - 1064) / 16);
    if (f >= 1064 && f < 1080) { const Hh = headAt(6, t); card(`crumbs|${Math.round(cv * 16)}`, (p) => dCrumbs(p, cv), [Hh[0] - 0.05, Hh[1] - 0.2, Hh[2] + 0.12], 0.7, 0.7); }
    word("crunch", "CRUNCH!", headAt(6, t), 0.1, env(f, 1063, 3, 1078, 5), ["#fff4c0", "#d8803a"], ["#ffd84a", "#fff6c0"], { du: -0.27, dv: -0.13, tilt: -0.12 });
    // the wink sparkle (1088-1098) just outside his head on the winking side
    const wk = env(f, 1087, 3, 1095, 4);
    if (wk > 0.01) { const Hh = headAt(6, t); card(`wink|${ph}`, (p) => dSparkle(p), [Hh[0] + 0.3, Hh[1] + 0.12, Hh[2] + 0.06], 0.2 * easeBack(wk), 0.2 * easeBack(wk), { cw: 256, ch: 256, rot: ph * 0.3 }); }
    void Cp; void E; void handAt;
  }
  void cam; void pop; void MARK_LO_Y; void SPINE;
  return out;
};
