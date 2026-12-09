// OWNER: agent c (cast + fx). Every EFFECT card for "Two Noses": camera-facing cards anchored on cast / body contract points, pure functions
// of story state. Rules: every show condition is a closed frame range; nothing strobes (alternations on frame PAIRS); nothing in the
// watermark corner (all anchors sit on the characters, far from the top-left); nothing over a face except the small accents hugging the
// noses; NO LETTERS (the brief's text list is exhaustive: "BOING" / "HONK" / "SQUEAK" are DRAWN lines + rings, "?" squiggles are drawn).
//   1 HOOK: the double-BOING spring squiggles beside the two noses (13-32), the honk rings + elastic snap ticks as the clown nose comes off
//     (45-53, beside his head, screen-right), (no speed lines on the point: it reads cleaner bare). Nothing from 0-12 (frame 0 = the loop).
//   2 THE TRY: the middle finger's soft highlight ring (96-112), the twist SQUEAK ticks at the crossing (126-133), a smug sparkle beside his
//     head (162-172), the rub arcs beside the nose (213-275: two small arcs on frame pairs; one faint pair in THE PAUSE), THE GAP RING
//     (249-262), THE GHOST SECOND NOSE (358-423: a translucent glowing pink nose with a dotted "feel" outline + x-ray scan lines, at
//     noseAt(2, t, 1)), the jolt lines over his head (361-369).
//   3 BRAIN HQ: tap ripples at the stick tip (461, 470), pin pop sparks (529-543), the simultaneous bloom rings on BOTH pins (596-606), a
//     drawn "?" over the reader (604-626), stamp dust puffs BESIDE the sheet (655-664).
//   4 THE STOA: the torch's sparks rising (from 728, slow), a drawn "?" beside the philosopher's head (760-792).
//   5 KNOW IT: a smug sparkle on the nod (854-864).   6 THE MEME: none (cast draws the siren on the noses; the flashes are TwoNose.tsx's).
//   7 TRUST: the tube puff (928-936), stamp puffs beside the note (975-984).
//   8 FOLLOW: sign pop sparkles (1001-1013), the thumbs-up glint (1010-1018), the elastic SNAP + honk rings (1072-1076); nothing from 1077.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, TN_PAL, HQ, STOA, TORCH_L, TUBE_L, hookAt, crossAt, stoaAt, knowAt, mapPt, loopF } from "./story";
import { headAt, noseAt, handAt, gapAt, fingerAt, signAt, NOSE_R_M } from "./cast";
import { TAP_I_UV, TAP_M_UV } from "./cast_tn_chars";
import { mapBoardAt, reportAt, noteAt, stamp2At } from "./body";
import { glow, rgba, thru, local, alpha, starPts, puffPts, P2 } from "./cast_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8) / 8;
const WHITE = "#ffffff";

// ---------------- drawings (512 x 512 canvases, centre 256, 256) ----------------
/** a spring squiggle (the BOING): a coiled zigzag, wobbling with ph */
const dSpring = (p: Pen, ph: number, a: number) => alpha(p, a, () => {
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) { const u = i / 40, x = 256 + 150 * Math.sin(u * Math.PI * 7 + ph) * (1 - 0.5 * u), y = 470 - u * 420; pts.push([x, y]); }
  p.g.lineCap = "round"; p.g.lineJoin = "round"; p.stroke(pts, 42, INK); p.stroke(pts, 24, WHITE);
});
/** concentric honk rings */
const dRings = (p: Pen, v: number, col: string, n = 2) => alpha(p, 1 - v, () => {
  for (let i = 0; i < n; i++) { const r = 60 + (150 + 40 * i) * v - 40 * i; if (r > 10) { p.arc(256, 256, r, r, 0, 360, 26 - 6 * i, INK); p.arc(256, 256, r, r, 0, 360, 14 - 4 * i, col); } }
});
/** radial speed lines / ticks */
const dTicks = (p: Pen, v: number, n: number, col: string, seed: number, r0 = 120, len = 110, span = Math.PI * 2) => alpha(p, 1 - Math.max(0, (v - 0.4) / 0.6), () => {
  for (let i = 0; i < n; i++) {
    const an = seed + (span >= Math.PI * 2 ? (i / n) * span : (i / Math.max(1, n - 1) - 0.5) * span), r = r0 + 70 * v, L = len * (1 - 0.4 * v);
    const a: P2 = [256 + Math.cos(an) * r, 256 + Math.sin(an) * r], b: P2 = [256 + Math.cos(an) * (r + L), 256 + Math.sin(an) * (r + L)];
    p.g.lineCap = "round"; p.stroke([a, b], 34, INK); p.stroke([a, b], 18, col);
  }
});
/** the twist SQUEAK: three short straight emanation ticks fanning out to one side + a tiny star (never letter-like) */
const dSqueak = (p: Pen, v: number) => alpha(p, 1 - v, () => {
  p.g.lineCap = "round";
  for (let i = -1; i <= 1; i++) { const an = i * 0.6, r0 = 70 + 60 * v, r1 = r0 + 110 - 30 * Math.abs(i); const a: P2 = [256 + Math.cos(an) * r0, 256 + Math.sin(an) * r0], b: P2 = [256 + Math.cos(an) * r1, 256 + Math.sin(an) * r1]; p.stroke([a, b], 34, INK); p.stroke([a, b], 16, "#fff4c0"); }
  p.poly(starPts(150 + 40 * v, 256, 40, 4, 0.3), "#fff4c0", 6);
});
/** a 4-point twinkle */
const dTwinkle = (p: Pen, k: number, col = "#fff27a") => {
  if (k <= 0.01) return;
  local(p, 256, 256, 0.3 * k, () => { glow(p, 0, 0, 200 * k, col, 0.5 * k); p.poly(starPts(0, 0, 210 * k, 4, 0.2), col, 12 * k); p.dot(0, 0, 26 * k, WHITE); });
};
/** a ring of dots (the gap ring) */
const dDotRing = (p: Pen, k: number, col: string) => alpha(p, k, () => {
  for (let i = 0; i < 14; i++) { const an = (i / 14) * Math.PI * 2, r = 180; p.dot(256 + Math.cos(an) * r, 256 + Math.sin(an) * r, 22, INK); p.dot(256 + Math.cos(an) * r, 256 + Math.sin(an) * r, 14, col); }
});
/** a soft highlight ring */
const dGlowRing = (p: Pen, k: number, col: string) => alpha(p, k, () => { glow(p, 256, 256, 250, col, 0.3); p.arc(256, 256, 200, 200, 0, 360, 30, rgba(col, 0.9)); p.arc(256, 256, 200, 200, 0, 360, 10, rgba(WHITE, 0.9)); });
/** rub arcs: two small curved motion strokes */
const dRubArc = (p: Pen, sd: number, a: number) => alpha(p, a, () => {
  for (const [dx, k] of [[0, 1], [80, 0.7]] as [number, number][]) { const c = thru([256 + sd * dx, 140], [256 + sd * (dx + 60 * k), 256], [256 + sd * dx, 372], 10); p.g.lineCap = "round"; p.stroke(c, 34, INK); p.stroke(c, 18, WHITE); }
});
/** THE GHOST NOSE: a translucent glowing pink nose ball, a dotted "feel" outline, x-ray scan lines */
/** (QA fix B6) the SAME round silhouette as his nose ball (translucent pink, a soft highlight, no scan lines, no snout nostrils) inside a
 *  tight dotted "feel" outline */
const dGhost = (p: Pen, k: number, ph: number) => local(p, 256, 256, 0, () => {
  glow(p, 0, 0, 200, TN_PAL.ghost, 0.4);
  const ball = [...Array(40)].map((_, i) => [Math.cos((i / 40) * Math.PI * 2) * 150, Math.sin((i / 40) * Math.PI * 2) * 124] as P2);
  p.g.save(); p.g.globalAlpha = 0.62; p.poly(ball, TN_PAL.ghost, 0); p.g.restore(); p.g.save(); p.g.globalAlpha = 0.55; p.poly(ball, null, 8); p.g.restore();
  p.clip(ball, () => { glow(p, -45, -40, 90, WHITE, 0.7); p.ell(30, 70, 130, 50, rgba("#c8508a", 0.25), 0); });
  p.ell(-55, -50, 40, 24, rgba(WHITE, 0.85), 0, 0, 360, -0.5);
  // the dotted "feel" outline (slowly turning)
  for (let i = 0; i < 20; i++) { const an = (i / 20) * Math.PI * 2 + ph * 0.035; p.dot(Math.cos(an) * 182, Math.sin(an) * 156, 14, rgba(TN_PAL.feel, 0.95)); p.dot(Math.cos(an) * 182, Math.sin(an) * 156, 6.5, WHITE); }
}, k);
/** a drawn question mark (no font) */
const dQuest = (p: Pen, k: number, wob: number) => local(p, 256, 256, 0.15 * wob, () => {
  const c = [...thru([-90, -110], [0, -200], [90, -110], 10), ...thru([90, -110], [80, -30], [0, 10], 8).slice(1), [0, 60] as P2];
  p.g.lineCap = "round"; p.g.lineJoin = "round"; p.stroke(c, 70, INK); p.stroke(c, 44, "#fff4dc");
  p.dot(0, 160, 40, INK); p.dot(0, 160, 26, "#fff4dc");
}, k);
const dPuff = (p: Pen, v: number, seed: number) => alpha(p, 1 - v, () => {
  for (let i = 0; i < 3; i++) { const r = 70 + 70 * v - 12 * i, x = 256 + (i - 1) * 110 * (0.6 + v), y = 300 - 60 * v - (i === 1 ? 40 : 0); p.poly(puffPts(x, y, r, r * 0.8, 7, seed + i, 1.12), "#fff4e4", 10); }
});
const dSpark = (p: Pen, k: number) => { if (k > 0.01) local(p, 256, 256, 0, () => { glow(p, 0, 0, 160, TN_PAL.flame, 0.7); p.poly(starPts(0, 0, 120, 4, 0.3), TN_PAL.flame, 0); p.dot(0, 0, 40, WHITE); }, k); };
/** (QA-B fix 9) THE TORCH FLAME: a big inked cartoon flame (outer orange, a yellow middle, a pale hot core), 4 drawings held >= 4 frames */
const flameEdge = (k: number, sw: number, sd: number, seed: number): P2[] => {
  const R = 118 * k, H = 330 * k, cy = 150, out: P2[] = [];
  for (let i = 0; i <= 14; i++) { const u = i / 14; out.push([sd * R * Math.pow(1 - u, 0.8) + sw * 70 * u * u + sd * 26 * k * Math.sin(u * 8 + seed * 1.9) * u * (1 - u) * 2, cy - H * u]); }
  return out;
};
const flamePts = (k: number, sw: number, seed: number, dy = 0): P2[] => {
  const R = 118 * k, cy = 150, r = flameEdge(k, sw, 1, seed), l = flameEdge(k, sw, -1, seed + 3).reverse(), b: P2[] = [];
  for (let i = 1; i < 12; i++) { const a = Math.PI * (i / 12); b.push([-Math.cos(a) * R, cy + Math.sin(a) * R * 0.8]); }
  return [...r, ...l, ...b].map(([x, y]) => [x, y + dy] as P2);
};
const dFlame = (p: Pen, ph: number) => local(p, 256, 236, 0, () => {
  const sw = [0.2, -0.5, 0.6, -0.15][ph];
  glow(p, 0, 70, 240, "#ffb040", 0.45);
  p.g.lineJoin = "round";
  p.poly(flamePts(1, sw, ph), "#ff7420", 11);
  p.poly(flamePts(0.68, -sw * 0.6, ph + 2, 40), "#ffc030", 0);
  p.poly(flamePts(0.38, sw * 0.4, ph + 5, 92), "#fff4c4", 0);
});
const dSnap = (p: Pen, v: number) => alpha(p, 1 - v, () => {
  for (const sd of [-1, 1]) { const c: P2[] = [[256, 256], [256 + sd * 80, 200], [256 + sd * 120, 300], [256 + sd * 200, 230]]; p.g.lineCap = "round"; p.stroke(c, 30, INK); p.stroke(c, 14, "#fff4c0"); }
});

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = Math.round(t * FPS), C: V3 = [cam.pos.x, cam.pos.y, cam.pos.z];
  /** a world point moved d metres toward the lens (fx sit in front of what they decorate) */
  const tw = (P: V3, d = 0.06): V3 => { const v = [C[0] - P[0], C[1] - P[1], C[2] - P[2]], l = Math.hypot(v[0], v[1], v[2]) || 1; return [P[0] + (v[0] / l) * d, P[1] + (v[1] / l) * d, P[2] + (v[2] / l) * d]; };
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: 512, ch: 512, draw, x: P[0], y: P[1], z: P[2], w, h, rot: o.rot, soft: o.soft });
  };
  // "beside" offsets follow the camera's right (screen-right) + world up
  const R: V3 = [cam.right.x, cam.right.y, cam.right.z];
  const side = (P: V3, dx: number, dy: number): V3 => [P[0] + R[0] * dx, P[1] + dy, P[2] + R[2] * dx];

  if (id === 1) {
    const Hk = hookAt(id, t);
    if (f >= 13 && f <= 32) {
      const a = Math.min(1, Math.abs(Hk.boing) * 2.2), ph = (Math.floor(f / 2) % 2) * 1.2;
      if (a > 0.05) {
        const nO = noseAt(id, t, 0), nC = noseAt(id, t, 1), r = NOSE_R_M;
        card(`boingL|${q8(a)}|${ph}`, (p) => dSpring(p, ph, a), tw(side(nO, -2.4 * r, 0.3 * r)), 2.2 * r, 2.2 * r, { rot: 0.5 });
        card(`boingR|${q8(a)}|${ph}`, (p) => dSpring(p, -ph, a), tw(side(nC, 2.5 * r, 0.3 * r)), 2.2 * r, 2.2 * r, { rot: -0.5 });
      }
    }
    if (f >= 45 && f <= 53) {
      // (QA fix C16) anchored ON the action: the honk rings round the snatched ball (his left fist), the elastic snap at the nose spot
      const v = (f - 45) / 8;
      card(`honk|${q8(v)}`, (p) => dRings(p, v, "#ffd0d0"), tw(handAt(id, t, "L"), 0.1), 0.15);
      card(`snap1|${q8(v)}`, (p) => dSnap(p, v), tw(side(noseAt(id, t, 1), 0.07, 0.02), 0.08), 0.09);
    }

  }
  if (id === 2) {
    const X = crossAt(id, t);
    if (f >= 96 && f <= 112 && X.midGlow > 0.02) card(`midring|${q8(X.midGlow)}`, (p) => dGlowRing(p, X.midGlow, "#fff27a"), tw(fingerAt(id, t, 2), 0.03), 0.06);
    if (f >= 126 && f <= 133) {
      const v = (f - 126) / 7, a = fingerAt(id, t, 1), b = fingerAt(id, t, 2), m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 0.03, (a[2] + b[2]) / 2];
      card(`squeak|${q8(v)}`, (p) => dSqueak(p, v), tw(side(m, 0.06, 0), 0.03), 0.08);
    }
    if (f >= 162 && f <= 172) { const k = Math.sin(((f - 162) / 10) * Math.PI); card(`smug2|${q8(k)}`, (p) => dTwinkle(p, k), tw(side(headAt(id, t), 0.22, 0.27)), 0.1); }
    if (f >= 213 && f < 361) {
      const pause = f >= 276, on = !pause || (f >= 300 && f < 340), a = pause ? 0.35 : 0.9, alt = Math.floor(f / 2) % 2;
      if (on) {
        const N = noseAt(id, t, 0), r = NOSE_R_M;
        card(`rubL|${alt}|${a}`, (p) => dRubArc(p, -1, alt ? a : a * 0.55), tw(side(N, -2.1 * r, -0.2 * r), 0.03), 1.4 * r);
        card(`rubR|${alt}|${a}`, (p) => dRubArc(p, 1, alt ? a * 0.55 : a), tw(side(N, 2.1 * r, -0.2 * r), 0.03), 1.4 * r);
      }
    }
    if (f >= 249 && f <= 262 && X.gapRing > 0.02) card(`gapring|${q8(X.gapRing)}`, (p) => dDotRing(p, X.gapRing, "#fff27a"), tw(gapAt(id, t), 0.02), 0.05);
    if (f >= 358 && f < 423 && X.ghost > 0.01) {
      const ph = loopF(f) % 56, k = Math.min(1.12, X.ghost);
      card(`ghost|${q8(k)}|${ph}`, (p) => dGhost(p, k, ph), tw(noseAt(id, t, 1), 0.04), NOSE_R_M * 3.5, NOSE_R_M * 3.5, { soft: true });
    }
    if (f >= 361 && f <= 369) { const v = (f - 361) / 8; card(`jolt|${q8(v)}`, (p) => dTicks(p, v, 5, WHITE, -Math.PI / 2, 150, 100, 1.6), tw(side(headAt(id, t), 0, 0.22)), 0.5); }
  }
  if (id === 3) {
    const Mb = mapBoardAt(id, t), Rp = reportAt(id, t);
    for (const [f0, uv] of [[461, TAP_I_UV], [470, TAP_M_UV]] as [number, [number, number]][]) if (f >= f0 && f <= f0 + 8) { const v = (f - f0) / 8; card(`tap${f0}|${q8(v)}`, (p) => dRings(p, v, TN_PAL.mapLine, 2), at(HQ, ...mapPt(uv, 0.06)), 0.3); }
    for (const [f0, P] of [[529, Mb.pinA.P], [536, Mb.pinB.P]] as [number, V3][]) if (f >= f0 && f <= f0 + 7) { const v = (f - f0) / 7; card(`pin${f0}|${q8(v)}`, (p) => dTicks(p, v, 8, TN_PAL.mapHot, 0.3, 110, 90), tw(P, 0.04), 0.32); }
    if (f >= 596 && f <= 606) { const v = (f - 596) / 10; for (const [k, P] of [["A", Mb.pinA.P], ["B", Mb.pinB.P]] as [string, V3][]) card(`sig${k}|${q8(v)}`, (p) => { glow(p, 256, 256, 230, TN_PAL.mapHot, 0.7 * (1 - v)); dRings(p, v, TN_PAL.mapHot, 2); }, tw(P, 0.05), 0.42); }
    if (f >= 604 && f <= 626) { const k = Math.min(1, (f - 604) / 4) * Math.min(1, (626 - f) / 4), w = Math.floor(f / 4) % 2; card(`q3|${q8(k)}|${w}`, (p) => dQuest(p, k, w ? 1 : -1), tw(side(headAt(id, t, "reader"), 0.14, 0.36)), 0.22); }
    if (f >= 655 && f <= 664) { const v = (f - 655) / 9; for (const sd of [-1, 1]) card(`puff3${sd}|${q8(v)}`, (p) => dPuff(p, v, 3 + sd), tw(side(stamp2At(), sd * 0.36, -0.1), 0.1), 0.2); } // (QA-B fix 15) outside the imprint's box
  }
  if (id === 4) {
    const S = stoaAt(id, t);
    if (f >= 728) {
      const T = at(STOA, ...TORCH_L);
      for (let i = 0; i < 3; i++) {
        const ph = ((f - 728 + i * 23) % 68) / 68, k = Math.sin(ph * Math.PI) * 0.9, ph2 = Math.round(ph * 68);
        card(`spark${i}|${ph2}`, (p) => dSpark(p, k), tw([T[0] + 0.06 * Math.sin(ph * 6 + i * 2), T[1] + 0.12 + ph * 0.7, T[2]], 0.05), 0.05);
      }
    }
    // (QA-B fix 9) the cartoon flame IN the torch cup: pops 722-728 (overshoot), then flickers on 4-frame holds
    if (S.torch > 0.01) {
      const T = at(STOA, ...TORCH_L), k = Math.min(1.25, S.torch) * (1 + 0.05 * S.flick), ph = Math.floor(f / 4) % 4, h = 0.5 * k;
      card(`flame|${q8(k)}|${ph}`, (p) => dFlame(p, ph), tw([T[0], T[1] - 0.07 + h * 0.4, T[2]], 0.09), h * 0.92, h);
    }
    if (f >= 760 && f <= 792 && S.puzzle > 0.01) { const k = Math.min(1, (f - 760) / 4) * Math.min(1, (792 - f) / 4), w = Math.floor(f / 4) % 2; card(`q4|${q8(k)}|${w}`, (p) => dQuest(p, k, w ? 1 : -1), tw(side(headAt(id, t, "phil"), 0.36, 0.24)), 0.22); }
  }
  if (id === 5 && f >= 854 && f <= 864) { const k = Math.sin(((f - 854) / 10) * Math.PI) * (knowAt(id, t).nod > 0 ? 1 : 0.6); card(`smug5|${q8(k)}`, (p) => dTwinkle(p, k), tw(side(headAt(id, t), -0.32, 0.18)), 0.14); }
  if (id === 7) {
    if (f >= 928 && f <= 936) { const v = (f - 928) / 8; card(`tube|${q8(v)}`, (p) => dPuff(p, v, 11), tw(at(HQ, TUBE_L[0], TUBE_L[1] - 0.12, TUBE_L[2]), 0.1), 0.3); }
    if (f >= 975 && f <= 984) { const v = (f - 975) / 9, N = noteAt(id, t); for (const sd of [-1, 1]) card(`puff7${sd}|${q8(v)}`, (p) => dPuff(p, v, 13 + sd), tw(side(N.P, sd * 0.4, -0.13), 0.1), 0.2); } // (QA-B fix 15) below + outside the MAP block
  }
  if (id === 8) {
    if (f >= 1001 && f <= 1013) { const S = signAt(id, t); if (S) for (let i = 0; i < 3; i++) { const k = Math.max(0, Math.sin(((f - 1001 - i * 2) / 10) * Math.PI)); if (k > 0.02) card(`spk8${i}|${q8(k)}`, (p) => dTwinkle(p, k), tw(side(S, [-0.42, 0.44, 0.3][i], [0.2, 0.12, -0.22][i]), 0.08), 0.12); } }
    if (f >= 1010 && f <= 1018) { const k = Math.sin(((f - 1010) / 8) * Math.PI); card(`ting|${q8(k)}`, (p) => dTwinkle(p, k, WHITE), tw(side(handAt(id, t, "R"), -0.02, 0.12), 0.08), 0.12); }
    if (f >= 1072 && f <= 1076) { const v = (f - 1072) / 4, H = headAt(id, t); card(`honk8|${q8(v)}`, (p) => dRings(p, v, "#ffd0d0"), tw(side(H, 0.36, -0.04)), 0.24); card(`snap8|${q8(v)}`, (p) => dSnap(p, v), tw(side(H, 0.31, 0.12)), 0.16); }
  }
  return out;
};
