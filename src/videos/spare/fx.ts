// OWNER: agent c (cast + fx). Every EFFECT card for "Spare Part" (camera-facing cards, story state only; nothing over a face except where
// named, nothing in the watermark corner (top-left: x < 560, y 170-320 px of 1440 x 2560: every card is GUARDED by its screen box);
// every show condition is a closed frame range; colours hold >= 4 frames (two-drawing pairs at most), never a strobe; NOTHING gory).
//   THE HOOK (1): flex "pump" ticks round both fists (0-40 and 966-984, cyc-phased: 983 -> 0 matches), the TOOTH GLEAM on "muscle" (19-27);
//     THE TEST: the thumb-pinky TAP ring (128, tiny, at the contact), the BOING squiggles either side of the wrist (222-238: coils, a gold
//     twinkle offset from the line, a smaller second bounce 231-240; NEVER over the gold line), the label stand's spring dust (306-316).
//   THE LINEUP (2): a gold twinkle on each pop (ROW_POPS[i] .. +8), the friend's DUD puff (390-402: a sad grey puff + a limp squiggle), THE
//     "?" (DRAWN: an ink-outlined cream hook + dot, bobbing; the only "?" in the film), shrug ticks, the lid POP star (449) + the flip
//     motion arcs, cookie crumbs (munch).
//   THE JUNGLE (3): speed lines trailing the ape (strongest through the bottom of the swing), the wrist glow twinkle (496+), ORANGE mango
//     juice droplets on the bite (528-540).
//   THE GARAGE (4): the SLAP star at the button (585-589), sun motes in the flood, the cord's yawn loops (NO letters), the nurse's zip speed
//     lines (688-698), the grab sweat drop on the cord (708-716), the ankle wobble ticks (740-766), the bow sparkle (770-778), jig notes.
//   THE MEME (5): the horror shock ticks round BEAN's head (828-842), the WHISTLE notes floating from his lips (858-889), the side-eye ticks.
//   FOLLOW (6): the sign's pop twinkles (889-899), THE POOF (946-962: soft white puffs where the sign + the tag shrink away), then nothing.
// THE ON-SCREEN TEXT LIST: no fx card draws a letter (the "?" is a drawn shape).
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, SP_PAL, rowAt, turnAt, memeAt, endAt, rowSoles, FRIEND_I, ROW_POPS, ROW_N, apeAt, swingAt, cordStateAt, fixAt, ANKLE_L, GARAGE, LABEL_L, PARK, cyc, testAt } from "./story";
import { wristAt, tagAt, signAt, headAt, mouthAt, handAt, tapAt, BEAN_ROW } from "./cast";
import { spCharHead, lidAt, mangoAt } from "./cast_sp_chars";
import { buttonAt, cordAt } from "./body";
import { camB, ndc } from "./fx_cam";
import { P2, rgba, local, alpha, glow, starPts, puffPts, rnd, cl01, WHITE } from "./fx_draw";
import { twinkle, dRlTicks, dRlPing, dRlSpeed, dRlDust } from "./fx_rl_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const TAU = Math.PI * 2;
const sm = (x: number) => { const u = cl01(x); return u * u * (3 - 2 * u); };

// ---------------- the drawings (canvas px; pure functions of quantised params) ----------------
/** a springy COIL (256 x 512): a zig-zag spring, stretched by s (0..1) */
const dCoil = (p: Pen, s: number) => {
  const pts: P2[] = [], n = 7, y0 = 470, y1 = 470 - 300 - 120 * s;
  for (let i = 0; i <= n * 8; i++) { const u = i / (n * 8); pts.push([128 + 62 * Math.sin(u * n * TAU), y0 + (y1 - y0) * u]); }
  p.stroke(pts, 22, INK); p.stroke(pts, 10, WHITE);
};
/** THE "?" (256 x 384): a DRAWN question mark (a thick hook + a dot), cream with an ink outline + a white halo */
const dQuestion = (p: Pen) => {
  const hook: P2[] = [];
  for (let i = 0; i <= 24; i++) { const a = Math.PI * 1.05 - (i / 24) * Math.PI * 1.45; hook.push([128 + Math.cos(a) * 70, 120 - Math.sin(a) * 70]); }
  hook.push([140, 196], [128, 218], [128, 248]);
  const g = p.g; g.save(); g.lineCap = "round"; g.lineJoin = "round";
  p.stroke(hook, 76, "rgba(255,255,255,0.8)"); p.ell(128, 318, 38, 38, "rgba(255,255,255,0.8)", 0);
  p.stroke(hook, 58, INK); p.stroke(hook, 34, "#fff1c8");
  p.stroke(hook.slice(2, 12).map(([x, y]) => [x - 4, y - 6] as P2), 8, WHITE);
  p.ell(128, 318, 27, 27, "#fff1c8", 12);
  g.restore();
};
/** a MUSIC NOTE (256 x 256): a filled head + stem + flag (v: single / beamed pair) */
const dNote = (p: Pen, col: string, v: number) => {
  if (v) {
    p.poly([[96, 60], [206, 34], [206, 66], [96, 92]], col, 9);
    p.stroke([[100, 74], [100, 186]], 16); p.stroke([[202, 50], [202, 160]], 16);
    p.ell(78, 190, 34, 26, col, 9, 0, 360, -20); p.ell(180, 164, 34, 26, col, 9, 0, 360, -20);
  } else {
    p.stroke([[160, 40], [160, 180]], 16);
    p.line([[160, 44], [210, 90], [198, 140]], col, 14);
    p.ell(130, 186, 42, 32, col, 10, 0, 360, -20);
  }
};
/** a POP STAR (256): a jagged yellow star + white core, popping (v 0..1) */
const dStar = (p: Pen, v: number, col = "#fff27a", seed = 2) => {
  const k = v < 0.3 ? (v / 0.3) * 1.15 : 1.15 - 0.15 * cl01((v - 0.3) / 0.2) - 0.7 * cl01((v - 0.55) / 0.45);
  if (k <= 0.02) return;
  alpha(p, 1 - cl01((v - 0.7) / 0.3), () => {
    p.poly(starPts(128, 128, 112 * k, 8, 0.5, -Math.PI / 2 + seed * 0.2, seed, 0.15), col, 9);
    p.poly(starPts(128, 128, 56 * k, 8, 0.5, -Math.PI / 2 + seed * 0.2), WHITE, 0);
  });
};
/** a grey DUD PUFF (256): a sad deflating puff + a limp squiggle (v 0..1) */
const dDud = (p: Pen, v: number) => alpha(p, 1 - cl01((v - 0.5) / 0.5), () => {
  const k = 0.6 + 0.4 * sm(v * 2);
  p.poly(puffPts(128, 150, 70 * k, 52 * k, 7, 5, 1.16), "#c8c4cc", 7);
  p.poly(puffPts(122, 156, 40 * k, 28 * k, 6, 9, 1.18), "#e4e0e8", 0);
  const sq: P2[] = []; for (let i = 0; i <= 16; i++) sq.push([150 + i * 5, 80 - i * 2 + 9 * Math.sin(i * 1.3) + 30 * v]);
  p.stroke(sq, 10, INK); p.stroke(sq, 4, "#e4e0e8");
});
/** CRUMBS (256): a few cookie bits falling (v 0..1) */
const dCrumbs = (p: Pen, v: number, seed: number) => {
  for (let i = 0; i < 6; i++) {
    const x = 128 + 90 * (rnd(seed, i) - 0.5) + 20 * v * (rnd(seed + 1, i) - 0.5), y = 40 + 190 * cl01(v * (0.7 + 0.5 * rnd(seed + 2, i))), r = 7 + 6 * rnd(seed + 3, i);
    alpha(p, 1 - cl01((v - 0.75) / 0.25), () => p.poly(starPts(x, y, r, 5, 0.65, rnd(seed, i + 9) * 3), SP_PAL.cookie, 3));
  }
};
/** JUICE (256): round ORANGE droplets bursting out (v 0..1) */
const dJuice = (p: Pen, v: number) => {
  for (let i = 0; i < 7; i++) {
    const an = -Math.PI * (0.15 + 0.7 * (i / 6)), d = 40 + 110 * sm(v) * (0.7 + 0.4 * rnd(4, i)), x = 128 + Math.cos(an) * d, y = 140 + Math.sin(an) * d + 120 * v * v, r = 9 + 6 * rnd(5, i);
    alpha(p, 1 - cl01((v - 0.7) / 0.3), () => { p.ell(x, y, r, r * 1.15, "#ffa21e", 4); p.dot(x - r * 0.3, y - r * 0.35, r * 0.3, WHITE); });
  }
};
/** a SWEAT DROP (256) with a shine */
const dDrop = (p: Pen) => { p.poly([[128, 30], [178, 150], [128, 210], [78, 150]].map(([x, y], i) => [x, y + (i === 0 ? 0 : 0)] as P2), "#bfe8ff", 8); p.ell(112, 140, 12, 22, rgba(WHITE, 0.9), 0); };
/** YAWN LOOPS (256): little rising spiral loops, no letters (v phase) */
const dLoops = (p: Pen, v: number) => {
  for (let k = 0; k < 3; k++) {
    const pts: P2[] = [], cx = 90 + k * 50, cy = 200 - k * 60 - 20 * v, r = 18 + k * 6;
    for (let i = 0; i <= 30; i++) { const a = (i / 30) * TAU * 1.3; pts.push([cx + Math.cos(a) * r * (0.5 + i / 60), cy + Math.sin(a) * r * 0.7 - i * 0.6]); }
    p.stroke(pts, 11, INK); p.stroke(pts, 5, "#e8e0ff");
  }
};
/** WOBBLE TICKS (256): "((  ))" arcs either side (s -1 / +1 swap) */
const dWobble = (p: Pen, s: number) => {
  for (const sd of [-1, 1]) for (let i = 0; i < 2; i++) {
    const r = 46 + 22 * i, cx = 128 + sd * (40 + 26 * i) + s * 6 - sd * r;
    p.arc(cx, 128, r, r, sd < 0 ? 150 : -30, sd < 0 ? 210 : 30, 14, INK); p.arc(cx, 128, r, r, sd < 0 ? 150 : -30, sd < 0 ? 210 : 30, 6, WHITE);
  }
};
/** SUN MOTES (512): soft warm dots drifting (ph) */
const dMotes = (p: Pen, ph: number, a: number) => alpha(p, a, () => { for (let i = 0; i < 14; i++) { const x = 40 + 430 * rnd(31, i), y = 470 - ((440 * rnd(32, i) + ph * 30) % 440), r = 4 + 6 * rnd(33, i); glow(p, x, y, r * 3, "#fff2c0", 0.5); p.dot(x, y, r * 0.6, "#fffaf0"); } });
/** MOTION ARCS (512 x 256): two curved trails behind a flying lid */
const dArcs = (p: Pen, v: number) => alpha(p, 1 - v, () => { for (let i = 0; i < 2; i++) { const pts: P2[] = []; for (let j = 0; j <= 14; j++) { const u = j / 14; pts.push([60 + 380 * u, 190 - 120 * Math.sin(u * Math.PI * 0.9) + i * 26]); } p.stroke(pts, 12, rgba(INK, 0.6)); p.stroke(pts, 5, WHITE); } });

// ---------------- fxAt ----------------
export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), B = camB(id, f), C = B.C;
  /** the WATERMARK guard: a card whose screen box touches x < 560, y 170-320 (1440 x 2560 px) is dropped */
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const [x, y, d] = ndc(B, P);
    if (d < 0.05) return;
    const sx = (x + 1) * 720, sy = (1 - y) * 1280, pxm = 2560 / (2 * d * B.th), hw = (w * pxm) / 2, hh = (h * pxm) / 2;
    if (sx - hw < 560 && sy + hh > 170 && sy - hh < 320) return;
    out.push({ key, cw: o.cw ?? 256, ch: o.ch ?? 256, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft });
  };
  const q8 = (v: number) => Math.round(v * 8);
  // ================= 1 + 6: THE FLEX PUMP TICKS (loop-safe: cyc phase; the same at 983 -> 0) =================
  const pumpK = id === 1 ? 1 - sm((f - 34) / 6) : id === 6 ? sm((f - 966) / 12) : 0;
  if (pumpK > 0.01 && (id === 1 ? f < 40 : f >= 966)) {
    const ph = cyc(f), v = Math.floor(ph * 8) / 8;
    for (const sd of ["R", "L"] as const) {
      const H = handAt(id, t, sd), dx = sd === "R" ? -0.1 : 0.1;
      card(`pump${sd}|${q8(v)}|${q8(pumpK)}`, (p) => alpha(p, pumpK, () => dRlTicks(p, v, 5, WHITE, 120, sd === "R" ? 3 : 4, false, (an) => (sd === "R" ? Math.cos(an) > 0.3 : Math.cos(an) < -0.3))), at(H, dx, 0.03, 0.05), 0.26, 0.26, { cw: 512, ch: 512 });
    }
  }
  if (id === 1) {
    // the TOOTH GLEAM on "muscle"
    if (f >= 19 && f < 28) { const v = (f - 19) / 9, M = mouthAt(id, t); card(`gleam|${q8(v)}`, (p) => { const k = Math.sin(v * Math.PI); glow(p, 128, 128, 100 * k, "#ffffff", 0.7); twinkle(p, 128, 128, 90 * k, WHITE); }, at(M, 0.05, 0.02, 0.08), 0.16); }
    // THE TAP (thumb meets pinky)
    if (f >= 128 && f < 138) { const T = tapAt(id, t); if (T) card(`tap|${f - 128}`, (p) => dRlPing(p, (f - 128) / 10, "#fff6c0"), at(T, 0, 0, 0.03), 0.09, 0.09, { cw: 512, ch: 512 }); }
    // THE BOING: coils either side of the wrist + a gold twinkle off to the side (never over the line)
    if (f >= 222 && f < 241) {
      const W = wristAt(id, t);
      if (W) {
        const big = f < 231 ? (f - 222) / 9 : 0, second = f >= 231 ? (f - 231) / 10 : 0, v = f < 231 ? big : second, amp = f < 231 ? 1 : 0.65;
        const s = Math.abs(Math.sin(v * Math.PI * 2.2)) * (1 - v * 0.6), a = 1 - cl01((v - 0.75) / 0.25);
        // (QA-A 11) the coils are retired: the vibration lines hug the cord itself (cast_sp_hand tendonOver, testAt.buzz)
        void s; void a; void amp; void dCoil;
        const tw = Math.sin(cl01((f - 222) / 14) * Math.PI);
        card(`goldtw|${q8(tw)}`, (p) => { glow(p, 128, 128, 110, SP_PAL.cordGlow, 0.5 * tw); twinkle(p, 128, 128, 80 * tw, "#fff2a0"); }, at(W, 0.06, 0.05, 0.04), 0.06);
      }
    }
    // the "middle" glow pulse twinkle
    if (f >= 249 && f < 258) { const W = wristAt(id, t), v = Math.sin(((f - 249) / 9) * Math.PI); if (W) card(`mid|${q8(v)}`, (p) => twinkle(p, 128, 128, 70 * v, "#fff2a0"), at(W, 0, 0, 0.04), 0.05); }
    // the label stand's spring dust
    if (f >= 306 && f < 318) { const v = (f - 306) / 12; card(`ldust|${q8(v)}`, (p) => dRlDust(p, v, 7), at(PARK, LABEL_L[0], 0.12, LABEL_L[2] + 0.1), 0.6, 0.6, { cw: 512, ch: 512 }); }
    void testAt;
  }
  // ================= 2: THE LINEUP =================
  if (id === 2) {
    const R = rowAt(id, t);
    for (let i = 0; i < ROW_N; i++) {
      if (i === FRIEND_I) continue;
      const p0 = ROW_POPS[i];
      if (f >= p0 && f < p0 + 9) {
        const v = (f - p0) / 9, W = i === BEAN_ROW ? wristAt(id, t) : at(rowSoles(i), -0.5, 1.26, 0.24);
        if (W) card(`rowpop${i}|${q8(v)}`, (p) => { glow(p, 128, 128, 100 * (1 - v), SP_PAL.cordGlow, 0.6 * (1 - v)); twinkle(p, 128, 128, 90 * Math.sin(v * Math.PI), "#fff2a0"); }, at(W, 0.06, 0.06, 0.04), 0.1);
      }
    }
    const fh = spCharHead(2, t, "friend");
    // the DUD
    if (f >= 390 && f < 403) { const v = (f - 390) / 13; card(`dud|${q8(v)}`, (p) => dDud(p, v), at(rowSoles(FRIEND_I), -0.42, 1.34, 0.3), 0.16); }
    // THE "?" (drawn), bobbing
    if (R.question > 0.02) { const k = Math.min(1, R.question * 1.3), bob = 0.015 * Math.sin(((f - 427) / 12) * TAU); card(`q|${q8(k)}|${Math.round(bob * 400)}`, (p) => dQuestion(p), at(fh, 0.2, 0.42 + bob, 0.05), 0.2 * k, 0.3 * k, { cw: 256, ch: 384, rot: -0.12 }); }
    // the shrug ticks
    if (R.shrug > 0.3 && f < 446) { const v = Math.floor((f - 430) / 2) % 2; for (const sd of [-1, 1]) card(`shrug${sd}|${v}`, (p) => dWobble(p, v ? 1 : -1), at(fh, sd * 0.34, -0.3, 0.06), 0.12); }
    // the lid POP + the flip arcs
    if (f >= 449 && f < 457) { const L = lidAt(id, t, C), v = (f - 449) / 8; if (L) card(`lidpop|${q8(v)}`, (p) => dStar(p, v, "#fff27a", 3), at(L, 0, 0, 0.04), 0.2); }
    if (f >= 451 && f < 462) { const L = lidAt(id, t, C), v = (f - 451) / 11; if (L) card(`lidarc|${q8(v)}`, (p) => dArcs(p, v), at(L, -0.12, -0.04, 0.02), 0.26, 0.13, { cw: 512, ch: 256 }); }
    // crumbs while munching
    if (f >= 458 && f < 471) { const v = ((f - 458) % 7) / 7, s = Math.floor((f - 458) / 7); card(`crumb${s}|${q8(v)}`, (p) => dCrumbs(p, v, 11 + s), at(fh, -0.05, -0.2, 0.12), 0.12); }
  }
  // ================= 3: THE JUNGLE =================
  if (id === 3) {
    const S = swingAt(id, t), A = apeAt(id, t), sp = Math.abs(S.vel) / 0.02, head = spCharHead(3, t, "ape");
    // (QA2-B11) only while he really swings fast (off by "more" 530: the pause is calm chewing)
    if (sp > 0.45 && f < 532) {
      const v = Math.floor(f / 2) % 2, dir = S.vel > 0 ? 1 : -1, a = cl01((sp - 0.45) / 0.5) * (1 - sm((f - 522) / 10));
      card(`swing|${v}|${dir}|${q8(a)}`, (p) => alpha(p, a, () => dRlSpeed(p, 0.2, 3 + v)), at(head, -dir * 0.55, -0.35, -0.05), 0.7, 0.35, { cw: 512, ch: 256, rot: dir > 0 ? 0 : Math.PI });
    }
    if (f >= 496 && f < 508) { const v = Math.sin(((f - 496) / 12) * Math.PI), G = S.grip; card(`apeglow|${q8(v)}`, (p) => { glow(p, 128, 128, 110, SP_PAL.cordGlow, 0.5 * v); twinkle(p, 128, 128, 80 * v, "#fff2a0"); }, at(G, 0.07, 0.02, 0.2), 0.08); }
    if (f >= 528 && f < 541) { const M = mangoAt(id, t, C), v = (f - 528) / 13; if (M) card(`juice|${q8(v)}`, (p) => dJuice(p, v), at(M, 0.02, 0.03, 0.06), 0.18); }
    void A;
  }
  // ================= 4: THE GARAGE =================
  if (id === 4) {
    const T = turnAt(id, t), Cs = cordStateAt(id, t), Fx = fixAt(id, t);
    if (f >= 585 && f < 590) { const v = (f - 585) / 5, Bt = buttonAt(id, t); card(`slap|${f - 585}`, (p) => { dStar(p, v, "#fff27a", 5); }, at(Bt.C, -0.12, 0.08, 0.1), 0.34); card(`slapt|${f - 585}`, (p) => dRlTicks(p, v, 9, WHITE, 120), at(Bt.C, -0.05, 0.04, 0.08), 0.5, 0.5, { cw: 512, ch: 512 }); }
    if (T.flood > 0.2 && f < 640) { const v = Math.floor((f - 586) / 4); card(`motes|${v % 64}`, (p) => dMotes(p, f / 20, 0.8 * T.flood * (1 - sm((f - 630) / 10))), at(GARAGE, -0.4, 1.2, -1.6), 1.2, 1.2, { cw: 512, ch: 512, soft: true }); }
    const Co = cordAt(id, t);
    if (Cs.yawn > 0.05 && f < 680) { const v = Math.floor((f - 660) / 3); card(`yawn|${v}`, (p) => alpha(p, Cs.yawn, () => dLoops(p, (f - 660) / 14)), at(Co.face, 0.06, 0.1, 0.04), 0.12); }
    if (Cs.doze > 0.3 && f >= 680 && f < 706) { const v = Math.floor((f - 680) / 4); card(`doze|${v}`, (p) => alpha(p, 0.8, () => dLoops(p, ((f - 680) % 16) / 16)), at(Co.face, 0.05, 0.08, 0.04), 0.1); }
    if (f >= 688 && f < 699) { const v = (f - 688) / 11, N = spCharHead(4, t, "nurse"); card(`zip|${q8(v)}`, (p) => dRlSpeed(p, v, 9), at(N, 0.45, -0.5, -0.05), 0.7, 0.35, { cw: 512, ch: 256 }); }
    if (f >= 708 && f < 717) card(`eep|${Math.floor((f - 708) / 3)}`, (p) => dDrop(p), at(Co.face, -0.05, 0.08 + 0.01 * (f - 708) / 3, 0.04), 0.045);
    if (Fx.wobble > 0.1 && f >= 740 && f < 748) { const s = Math.floor(f / 2) % 2 ? 1 : -1; card(`wob|${s}|${q8(Fx.wobble)}`, (p) => alpha(p, Fx.wobble, () => dWobble(p, s)), at(GARAGE, ANKLE_L[0], ANKLE_L[1] + 0.05, ANKLE_L[2] + 0.12), 0.24); }
    if (f >= 770 && f < 780) { const v = (f - 770) / 10; card(`bow|${q8(v)}`, (p) => dStar(p, v, "#fff27a", 7), at(GARAGE, ANKLE_L[0] + 0.05, ANKLE_L[1] + 0.12, ANKLE_L[2] + 0.14), 0.14); }
    if (f >= 778 && f < 797) for (let k = 0; k < 3; k++) {
      const f0 = 778 + k * 6; if (f < f0) continue;
      const v = (f - f0) / 14; if (v >= 1) continue;
      const H = spCharHead(4, t, "friend");
      card(`jig${k}|${q8(v)}`, (p) => alpha(p, 1 - cl01((v - 0.7) / 0.3), () => dNote(p, k % 2 ? "#ffd23a" : "#7ad0ff", k % 2)), at(H, (k % 2 ? 0.3 : -0.32) + 0.05 * v, 0.1 + 0.3 * v, 0.06), 0.11);
    }
  }
  // ================= 5: THE MEME =================
  if (id === 5) {
    const M = memeAt(id, t), H = headAt(id, t);
    if (f >= 828 && f < 843) { const v = (f - 828) / 15; card(`shock|${q8(v)}`, (p) => dRlTicks(p, v, 12, WHITE, 196, 13, false, (an) => Math.cos(an) < -0.25 || Math.sin(an) > -0.3), at(H, 0, 0.02, 0.02), 0.95, 0.95, { cw: 512, ch: 512 }); }
    if (M.meme > 0.05) for (let k = 0; k < 3; k++) {
      const f0 = 859 + k * 5; if (f < f0) continue;
      const v = (f - f0) / 13; if (v >= 1) continue;
      const Mo = mouthAt(id, t), sway = 0.025 * Math.sin(v * TAU);
      card(`whistle${k}|${q8(v)}`, (p) => alpha(p, 1 - cl01((v - 0.65) / 0.35), () => dNote(p, k % 2 ? "#ffd23a" : WHITE, k % 2)), at(Mo, -0.3 - 0.06 * v + sway, 0.02 + 0.22 * v, 0.1), 0.11 * (0.7 + 0.3 * sm(v * 3)));   // (QA2-B18) out to screen-LEFT, clear of his face and the peeking crew
    }
    if (M.sideEye > 0.5 && f < 889) { const v = Math.floor(f / 3) % 2; card(`side|${v}`, (p) => dWobble(p, v ? 1 : -1), at(H, 0.33, 0.05, 0.04), 0.1); }
  }
  // ================= 6: FOLLOW + THE POOF =================
  if (id === 6) {
    const E = endAt(id, t);
    if (f >= 889 && f < 900) { const S = signAt(id, t), v = (f - 889) / 11; if (S) for (const [dx, dy, k] of [[-0.17, 0.09, 0], [0.18, -0.08, 1]] as [number, number, number][]) card(`signtw${k}|${q8(v)}`, (p) => twinkle(p, 128, 128, 90 * Math.sin(v * Math.PI), WHITE), at(S, dx, dy, 0.05), 0.08); }
    if (f >= 946 && f < 962) {
      const v = (f - 946) / 16;
      const Sg = signAt(id, Math.min(t, 951 / FPS)), Tg = tagAt(id, Math.min(t, 945 / FPS));
      for (const [k, P, w] of [["sign", Sg, 0.42], ["tag", Tg, 0.2]] as [string, V3 | null, number][])
        if (P) card(`poof${k}|${q8(v)}`, (p) => { const g = 0.7 + 0.45 * sm(v * 1.6); local(p, 256, 256, 0, () => p.poly(puffPts(0, 0, 170 * g, 130 * g, 8, 3, 1.18), rgba(WHITE, 0.95 * (1 - cl01((v - 0.45) / 0.55))), 0)); for (let i = 0; i < 6; i++) { const an = (i / 6) * TAU + 0.4, d = 150 + 80 * v; p.poly(puffPts(256 + Math.cos(an) * d, 256 + Math.sin(an) * d, 40 * (1 - v), 34 * (1 - v), 6, i, 1.15), rgba(WHITE, 0.9 * (1 - v)), 0); } }, at(P, 0, 0, 0.06), w, w, { cw: 512, ch: 512, soft: true });
    }
    void E;
  }
  void cam;
  return out;
};
