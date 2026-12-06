// OWNER: agent c (cast + fx). Every EFFECT card for "Puppet Fingers" (unlit Canvas2D cards: camera-facing, or flat). Placed in SCREEN
// terms: each effect has a world anchor (a fingertip, a head, the knot ...), an offset + a size in FRACTIONS OF THE FRAME HEIGHT, and is
// then clamped INSIDE the frame (never clipped by an edge), out of the watermark corner (top-left) + the caption band, >= 0.65 m off the
// lens, a little in front of its anchor, pushed off faces. Text >= 6 % of the frame height. Every show condition is a closed frame range
// or a pulse that ENDS; two-drawing alternations on frame PAIRS; scale / fade in + out (no pops); all gone before their hard cut / iris.
//   1 THE "MUSCLES: 0" X-ray TAG (17-68) above the raised fingers, clear of his face; the "zero" ding (24-34).
//   2 WIGGLE ticks at the index + little tips (74-106, pairs); the RIPPLE "!" marks beside the forearm (120-200); the sweat drop on the
//     stare (158-200), the GULP (180-190).
//   3 the "ta-da" ray burst + sparkles BEHIND the bowing puppets (236-254); tug ticks at the palm helper's string (330-346).
//   4 boing curls under the hopping puppets + musical notes (371-448, pairs).
//   5 "CLUNK!" (469-481, >= 6 %) beside the lever; the spotlight lens ping (469-477); the puppets' "!" (476-491).
//   6 THE GUIDE ARROWS: the curved FOLD arrow drawing on at the middle fingertip (548-585), the UP arrow + "?" at the ring finger (603-641),
//     strain ticks either side of the ring finger (606-641, pairs); the TABLE SHADOW of the hand (a soft flat decal from the desk lamp).
//   7 THE PEAK: strain lines round his head (pairs), flying sweat, the "nnngh" squiggle, ring tremble ticks; the table shadow.
//   8 the "!" over the knot on each heave, heave sweat, the sleeper's Zzz (686-800).
//   9 THE RED X STAMP on "LAZY?" (824-852), the dust puff (846-862), the "?" over the shrug (862-893).
//  10 THE FOLLOW BADGE (902-990: scale-in + a slow pulse + a glint), the wink sparkle (926-939), wiggle ticks at the fingertip (944-957).
import { Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, MIDDLE, RING, SHOTS, THEATRE, SPOT_L, stageAt, deskAt, tiedAt, endAt, memeAt, inHook, inKnot, pupAt, pupSoles, stringBot, palmString,
  knotAt, leverGrip, clamp01, smooth, PUP_H,
} from "./story";
import { LEVER_AT, spotLens } from "./body";
import { headAt, fingerTipAt, forearmAt, handShadow, handTopAt } from "./cast";
import { lazySign } from "./props";
import { camB, CamB, ndc, fromNdc, visH, ASPECT } from "./fx_cam";
import { drawShadow } from "./cast_p3";
import {
  dMuscleTag, dTicks, dBangMark, dDrop, dGulp, dSparkles, dRayBurst, dCurl, dNote, dPing, dArrowFold, dArrowUp, dStrainLines, dSquiggle, dZ,
  dStampX, dQMark, dFollow, dDustPuff,
} from "./fx_fg";
import { dBurst } from "./fx_pop";
import { alpha } from "./fx_draw";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const sm = (x: number) => smooth(clamp01(x));
/** a closed window [a, b) with an ease-in of `up` frames and an ease-out of `dn` frames */
const win = (f: number, a: number, up: number, b: number, dn: number) => (f < a || f >= b ? 0 : Math.min(1, sm((f - a + 1) / up), sm((b - f) / dn)));
const qk = (v: number, n = 20) => Math.round(v * n) / n;
/** BEAN's head radius (world m, his seated card at 0.95) */
const HEAD_R = 0.235;
type Box = { x: number; y: number; hx: number; hy: number };
type PutO = { dx?: number; dy?: number; h: number; ar?: number; k?: number; cw: number; ch: number; dz?: number; soft?: boolean; rot?: number; avoid?: Box[]; clampY?: [number, number]; mx?: number; dmin?: number };

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  void cam;
  const out: FxPlace[] = [], f = Math.round(t * FPS), ph = Math.floor(f / 2) % 2;
  const s = SHOTS[id - 1], B: CamB = camB(id, Math.max(s.a, Math.min(s.b - 1, f)));
  /** a screen-placed card: anchor P (world), offset (dx, dy) in NDC, height h (fraction of the frame height), ar = w / h, k = its scale;
   *  avoid = NDC boxes (faces) to keep off; returns the final NDC box */
  const put = (key: string, draw: (p: Pen) => void, P: V3, o: PutO): Box | null => {
    const k = o.k ?? 1, ar = o.ar ?? o.cw / o.ch;
    if (k < 0.02) return null;
    const [x0, y0, d0] = ndc(B, P);
    let x = x0 + (o.dx ?? 0), y = y0 + (o.dy ?? 0);
    const d = Math.max(o.dmin ?? 0.65, d0 - (o.dz ?? 0.3));
    const hy = o.h * k, hx = (o.h * k * ar) / ASPECT;
    const lo = o.clampY?.[0] ?? -0.6, hi = o.clampY?.[1] ?? 0.9;
    const clampAll = () => {
      const m = o.mx ?? 0.96;
      x = Math.max(-m + hx, Math.min(m - hx, x));
      y = Math.max(lo + hy, Math.min(hi - hy, y));
      if (x - hx < -0.22 && y + hy > 0.74) y = 0.74 - hy; // the watermark corner (x < 420 px of 1080)
    };
    clampAll();
    for (const A of o.avoid ?? []) {
      if (Math.abs(x - A.x) < hx + A.hx && Math.abs(y - A.y) < hy + A.hy) {
        const up = A.y + A.hy + hy + 0.01, dn = A.y - A.hy - hy - 0.01;
        y = up + hy <= hi ? up : dn - hy >= lo ? dn : y;
        if (Math.abs(y - A.y) < hy + A.hy) x = x > A.x ? A.x + A.hx + hx + 0.01 : A.x - A.hx - hx - 0.01;
        clampAll();
      }
    }
    const W = fromNdc(B, x, y, d), hm = o.h * k * visH(B, d);
    out.push({ key, cw: o.cw, ch: o.ch, draw, x: W[0], y: W[1], z: W[2], w: hm * ar, h: hm, rot: o.rot, soft: o.soft });
    return { x, y, hx, hy };
  };
  /** BEAN's head: its NDC centre + radius (y) */
  const beanHead = () => { const H = headAt(id, t), [x, y, d] = ndc(B, H); return { H, x, y, r: HEAD_R / (d * B.th) }; };
  const beanFace = (): Box => { const b = beanHead(); return b.y - b.r * 1.1 > 0.92 ? { x: 9, y: 9, hx: 0, hy: 0 } : { x: b.x, y: b.y, hx: (b.r / ASPECT) * 1.05, hy: b.r * 1.1 }; };

  // ---------------- 1-2 THE HOOK + THE WIGGLE ----------------
  if (inHook(id)) {
    const D = deskAt(id, t), face = beanFace(), bh = beanHead();
    // (QA fix B21) the tag scales IN (17-23) but only FADES out (60-68): it never shrinks under 6 % of the frame height, and it stays
    // >= 6 % inside the right edge (mx)
    if (D.tag > 0.01 && f < 68) {
      const k = f < 40 ? 0.6 + 0.4 * sm(D.tag) : 1, a = f < 40 ? 1 : sm(D.tag), ding = win(f, 24, 2, 34, 4);
      put(`tag|${qk(k)}|${qk(a, 10)}|${qk(ding, 6)}`, (p) => alpha(p, a, () => dMuscleTag(p, 0.7, ding)), fingerTipAt(id, t, MIDDLE), { dy: 0.2, h: 0.1, k, cw: 1024, ch: 300, avoid: [face], clampY: [-0.5, 0.9], mx: 0.88 });
    }
    if (D.wiggle > 0.05 && f >= 74 && f < 106) {
      const a = D.wiggle;
      // (QA fix B19) the ticks hug the wiggling TIPS (above the middle finger + right of the little finger): no face-avoid push down onto
      // his sleeve (the hand is screen-right of his face in every wiggle frame), clear of the watermark row
      for (const [i, sd, dx, dy] of [[2, -1, -0.02, 0.09], [4, 1, 0.08, 0.04]] as [number, number, number, number][]) put(`wtick${i}|${ph}|${qk(a, 6)}`, (p) => alpha(p, a, () => dTicks(p, ph, sd)), fingerTipAt(id, t, i), { dx, dy, h: 0.08, cw: 256, ch: 256, clampY: [-0.6, 0.72] });
    }
    // (QA fix B12) ONE "!" on the forearm's OUTER (screen-right) side, riding up + down with the crawl (no position switches; never
    // over his shirt), a two-drawing wobble on frame pairs
    if (D.ripple > 0.05 && f >= 120 && f < 200) {
      const a = win(f, 120, 6, 200, 6), fa = forearmAt(id, t), bob = 0.05 * Math.sin(((f - 120) / 25) * Math.PI * 2);
      const wNdc = (0.075 / (ndc(B, fa)[2] * B.th)) / ASPECT;
      put(`ripB|${ph}|${qk(a, 6)}`, (p) => alpha(p, a, () => dBangMark(p, ["#ffffff", "#ffd27a"], 0.22 + (ph ? 0.06 : -0.06))), fa, { dx: wNdc + 0.14, dy: 0.1 + bob, h: 0.09, cw: 256, ch: 384, avoid: [face], mx: 0.94 });
    }
    if (D.stare > 0.05 && f >= 158 && f < 200 && bh.y < 0.85) {
      const a = win(f, 158, 5, 200, 5), drip = ((f - 158) % 24) / 24;
      const sd = bh.x < 0 ? 1 : -1;
      put(`sweat|${qk(drip, 12)}|${qk(a, 6)}|${sd}`, (p) => alpha(p, a, () => dDrop(p, -0.3 * sd)), bh.H, { dx: sd * (bh.r / ASPECT) * 0.98, dy: 0.06 - 0.06 * drip, h: 0.05, cw: 256, ch: 256, clampY: [-0.6, 0.95] });
    }
    if (D.gulp > 0.05 && f >= 180 && f < 190 && bh.y < 0.85) put(`gulp|${ph}|${qk(D.gulp, 6)}`, (p) => alpha(p, D.gulp, () => dGulp(p, ph)), bh.H, { dx: (bh.r / ASPECT) * 0.75, dy: -bh.r * 1.15, h: 0.055, cw: 256, ch: 256, clampY: [-0.6, 0.95] });
  }
  // ---------------- 3-4 THE SHOW ----------------
  if (id === 3 || id === 4) {
    const bow = win(f, 236, 4, 254, 6);
    if (bow > 0.01) {
      const P = pupSoles(2, id, t);
      // (QA fix B19) the burst centred BEHIND the row; the sparkles ABOVE the heads (never on a face)
      put(`tada|${ph}|${qk(bow, 10)}`, (p) => alpha(p, bow, () => dRayBurst(p, ph)), at(P, 0, PUP_H[2] * 0.6, -0.25), { h: 0.34, k: 0.7 + 0.3 * bow, cw: 512, ch: 512, dz: -0.3, soft: true });
      put(`tadaS|${ph}|${qk(bow, 10)}`, (p) => alpha(p, bow, () => dSparkles(p, ph, 3)), at(P, 0, PUP_H[2] + 0.3, 0), { h: 0.16, k: 0.8 + 0.2 * bow, cw: 512, ch: 512, dz: -0.05 });
    }
    const tug = win(f, 330, 3, 346, 4);
    if (tug > 0.01) put(`tug|${ph}|${qk(tug, 6)}`, (p) => alpha(p, tug, () => dTicks(p, ph, 1)), palmString(id, t)[0], { dx: 0.05, dy: 0.04, h: 0.06, cw: 256, ch: 256 });
    const dance = win(f, 371, 6, 448, 8);
    if (dance > 0.01) {
      for (let i = 0; i < 5; i++) if (pupAt(i, id, t).lift > 0.025) put(`curl${i}|${ph}|${qk(dance, 6)}`, (p) => alpha(p, dance, () => dCurl(p, ph)), pupSoles(i, id, t), { dy: -0.03, h: 0.045, cw: 256, ch: 256, dz: 0.05 });
      for (let j = 0; j < 3; j++) {
        const life = (((f - 371) / 30 + j / 3) % 1 + 1) % 1, a = dance * Math.sin(Math.PI * life);
        if (a < 0.05) continue;
        put(`note${j}|${ph}|${qk(life, 15)}|${qk(a, 6)}`, (p) => alpha(p, a, () => dNote(p, ["#fff6a0", "#bff0ff", "#ffd0e0"][j], ph, j === 1)), stringBot([0, 2, 4][j], id, t), { dx: 0.1, dy: 0.04 + 0.12 * life, h: 0.05, cw: 256, ch: 256, dz: 0.05 });
      }
    }
  }
  // ---------------- 5 THE TURN ----------------
  if (id === 5) {
    // (QA-B fix A6) THE BEAM, readable at phone size: a soft haze cone card from the spot's lens to the RING puppet (it flickers on with
    // stageAt.spot 469-473 + swings onto the ring puppet with the aim 471-479), a hot core + a bright pool round the puppet; the card sits
    // just BEHIND the ring puppet (the puppet stands IN the light, its face never washed)
    const sp = stageAt(id, t).spot;
    if (sp > 0.01) {
      const L = ndc(B, spotLens(id, t)), A = ndc(B, at(pupSoles(RING, id, t), 0, PUP_H[RING] * 0.55, 0)), r1 = 0.2, r0 = 0.03;
      const x0 = Math.min(L[0], A[0] - r1 * 1.2), x1 = Math.max(L[0], A[0] + r1 * 1.2), y0 = Math.min(L[1], A[1] - r1 * 1.1), y1 = Math.max(L[1], A[1] + r1);
      const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, bx = (x1 - x0) / 2, by = (y1 - y0) / 2, cw = 512, ch = Math.max(64, Math.round((512 * by) / (bx * ASPECT)));
      const U = (P: [number, number]): [number, number] => [((P[0] - x0) / (2 * bx)) * cw, ((y1 - P[1]) / (2 * by)) * ch];
      const l = U([L[0], L[1]]), a = U([A[0], A[1]]), sx = cw / (2 * bx), syy = ch / (2 * by);
      const k = sp;
      // two cards: the HAZE CONE in front of the proscenium (at the lens' depth; it fades out before the puppet: its face stays clean)
      // + the POOL glow just behind the ring puppet
      const draw = (part: "cone" | "pool") => (p: Pen) => {
        const g = p.g, dx = a[0] - l[0], dy = a[1] - l[1], d = Math.hypot(dx, dy), nx = -dy / d, ny = dx / d;
        const w0 = r0 * sx, w1x = r1 * sx, w1y = r1 * syy * ASPECT, w1 = Math.hypot(nx * w1x, ny * w1y);
        g.save(); g.filter = `blur(${Math.round(cw * 0.012)}px)`;
        if (part === "cone") {
          const cone = (wa: number, wb: number, col: string, a0: number, a1: number) => {
            const gr = g.createLinearGradient(l[0], l[1], a[0], a[1]);
            gr.addColorStop(0, col.replace("A", (a0 * k).toFixed(3))); gr.addColorStop(0.7, col.replace("A", (a1 * k).toFixed(3))); gr.addColorStop(0.97, col.replace("A", "0"));
            g.beginPath(); g.moveTo(l[0] + nx * wa, l[1] + ny * wa); g.lineTo(a[0] + nx * wb, a[1] + ny * wb); g.lineTo(a[0] - nx * wb, a[1] - ny * wb); g.lineTo(l[0] - nx * wa, l[1] - ny * wa); g.closePath(); g.fillStyle = gr; g.fill();
          };
          cone(w0, w1, "rgba(255,238,190,A)", 0.42, 0.2);
          cone(w0 * 0.5, w1 * 0.45, "rgba(255,250,230,A)", 0.5, 0.16);
        } else {
          const pg = g.createRadialGradient(a[0], a[1], 0, a[0], a[1], w1 * 1.1);
          pg.addColorStop(0, `rgba(255,244,210,${(0.4 * k).toFixed(3)})`); pg.addColorStop(1, "rgba(255,244,210,0)");
          g.fillStyle = pg; g.beginPath(); g.arc(a[0], a[1], w1 * 1.1, 0, Math.PI * 2); g.fill();
        }
        g.restore();
      };
      const kk = `${qk(l[0], 2)},${qk(l[1], 2)}|${qk(a[0], 2)},${qk(a[1], 2)}|${qk(k, 10)}|${ch}`, lw = spotLens(id, t), ln = ndc(B, lw);
      put(`beamC|${kk}`, draw("cone"), lw, { dx: cx - ln[0], dy: cy - ln[1], h: by, ar: (bx * ASPECT) / by, cw, ch, dz: 0.05, soft: true, mx: 2, clampY: [-3, 3] });
      const so = pupSoles(RING, id, t), sn = ndc(B, so);
      put(`beamP|${kk}`, draw("pool"), so, { dx: cx - sn[0], dy: cy - sn[1], h: by, ar: (bx * ASPECT) / by, cw, ch, dz: -0.12, soft: true, mx: 2, clampY: [-3, 3] });
    }
    const cl = win(f, 469, 2, 481, 5);
    // (QA fix B18) CLUNK! pops beside the thrown knob, well in front of the floor + the box (dz): never cut by a plane or the frame
    if (cl > 0.01) put(`clunk|${ph}|${qk(cl, 10)}`, (p) => dBurst(p, "CLUNK!", "#ffe14a", "#fff6c0", ["#ffffff", "#ff4a3a"], { ph, seed: 5 }), at(LEVER_AT, 0, 0.35, 0), { dx: 0.3, dy: 0.02, h: 0.2, k: 0.75 + 0.25 * cl, cw: 512, ch: 512, dz: 0.8, clampY: [-0.78, 0.7] });
    if (f >= 469 && f < 477) { const v = clamp01((f - 469) / 8); put(`ping|${qk(v, 16)}`, (p) => dPing(p, v), at(THEATRE, ...SPOT_L), { h: 0.12, cw: 512, ch: 512, soft: true }); }
    const ex = win(f, 476, 3, 491, 4);
    // (QA fix B19) the puppets' "!" sit BESIDE their heads (below the TENDONS board, never on its letters)
    if (ex > 0.01) for (const i of [1, 3, 4]) put(`pupBang${i}|${ph}|${qk(ex, 8)}`, (p) => alpha(p, ex, () => dBangMark(p, ["#ffffff", "#ffe08a"], (i - 2) * 0.12 + (ph ? 0.05 : -0.05))), headAt(id, t, "puppet", i), { dx: 0.055, dy: 0.0, h: 0.045, cw: 256, ch: 384, dz: 0.1 });
  }
  // ---------------- 6 THE TRICK ----------------
  // (QA-B fix A4) the low front camera is ~0.6 m from the hand: the guides may sit nearer than 0.65 m (dmin), in front of the hand card.
  // The FOLD arrow curls beside the middle knuckle; the UP arrow + "?" stand ABOVE the back of the hand over the ring knuckle (their box
  // bottom clears the hand: never over the ring finger), sweat drops fly off beside it.
  if (id === 6) {
    const fa = win(f, 548, 3, 585, 5);
    if (fa > 0.01) {
      const k = clamp01((f - 548) / 16);
      put(`afold|${qk(k, 20)}|${qk(fa, 8)}`, (p) => alpha(p, fa, () => dArrowFold(p, k)), handTopAt(id, t, MIDDLE), { dx: -0.02, dy: 0.13, h: 0.13, cw: 512, ch: 512, dz: 0.12, dmin: 0.3, clampY: [-0.45, 0.85] });
    }
    const ua = win(f, 603, 4, 641, 3);
    if (ua > 0.01) {
      const wob = Math.sin((f - 603) * 0.9), top = handTopAt(id, t, RING);
      put(`aup|${qk(wob, 4)}|${qk(ua, 8)}`, (p) => alpha(p, ua, () => dArrowUp(p, wob)), top, { dy: 0.1, h: 0.16, cw: 256, ch: 512, dz: 0.12, dmin: 0.3, clampY: [-0.45, 0.85] });
      put(`aupQ|${ph}|${qk(ua, 8)}`, (p) => alpha(p, ua, () => dQMark(p, ph)), top, { dx: 0.13, dy: 0.13, h: 0.08, cw: 256, ch: 400, dz: 0.12, dmin: 0.3, clampY: [-0.45, 0.85] });
    }
    const st = win(f, 608, 4, 641, 3);
    if (st > 0.01) for (const sd of [-1, 1]) {
      const life = (((f - 608) / 10 + (sd > 0 ? 0.5 : 0)) % 1 + 1) % 1, a = st * Math.sin(Math.PI * life);
      if (a > 0.1) put(`rsw${sd}|${qk(life, 10)}`, (p) => alpha(p, a, () => dDrop(p, sd * (0.4 + life))), handTopAt(id, t, RING), { dx: sd * (0.07 + 0.05 * life), dy: 0.03 - 0.05 * life * life, h: 0.035, cw: 256, ch: 256, dz: 0.12, dmin: 0.3 });
    }
  }
  // ---------------- 7 THE PEAK ----------------
  if (id === 7 && f < 681) {
    const M = memeAt(id, t), bh = beanHead();
    put(`strain|${ph}`, (p) => dStrainLines(p, ph), bh.H, { h: bh.r * 1.15, cw: 1024, ch: 1024, dz: 0.02, clampY: [-3, 3] });
    for (const sd of [-1, 1]) for (let j = 0; j < 2; j++) {
      const life = ((f - 644) / 10 + j * 0.5 + (sd > 0 ? 0.25 : 0)) % 1, a = Math.sin(Math.PI * life);
      if (a < 0.1) continue;
      put(`msw${sd}${j}|${qk(life, 10)}`, (p) => alpha(p, a, () => dDrop(p, sd * (0.5 + life))), bh.H, { dx: sd * (bh.r / ASPECT) * (0.95 + 0.45 * life), dy: bh.r * (0.5 - 0.6 * life * life), h: 0.04, cw: 256, ch: 256, dz: 0.02, clampY: [-0.6, 0.95] });
    }
    put(`nngh|${M.vein}`, (p) => dSquiggle(p, M.vein), bh.H, { dx: -(bh.r / ASPECT) * 1.0, dy: -bh.r * 0.95, h: 0.045, cw: 512, ch: 256, clampY: [-0.6, 0.95], mx: 0.92 });
    for (const sd of [-1, 1]) put(`mtick${sd}|${ph}`, (p) => dTicks(p, ph, sd), fingerTipAt(id, t, RING), { dx: sd * 0.055, dy: 0.03, h: 0.045, cw: 256, ch: 256, dz: 0.1, dmin: 0.3, clampY: [-0.95, 0.9] });
  }
  // ---------------- the hand's TABLE SHADOW (6-7: a soft flat decal from the desk lamp) ----------------
  if (id === 6 || id === 7) {
    const S = handShadow(id, t);
    const k = id === 6 ? sm((f - 506) / 10) : 1;
    if (S && k > 0.01) {
      let hsh = 0;
      for (const c of S.caps) hsh = (hsh * 31 + Math.round(c.a[0] * 500) * 7 + Math.round(c.a[1] * 500) * 13 + Math.round(c.b[0] * 500) + Math.round(c.b[1] * 500) * 3 + Math.round(c.h * 1000)) | 0;
      out.push({ key: `hshadow|${hsh}|${qk(k, 10)}`, cw: 512, ch: 512, draw: (p) => drawShadow(p, S.caps, S.c[0], S.c[2], S.w, S.h, 512, 512, k), x: S.c[0], y: S.c[1], z: S.c[2], w: S.w, h: S.h, flat: true, soft: true });
    }
  }
  // ---------------- 8-9 THE KNOT + THE BUTTON ----------------
  if (inKnot(id)) {
    const K = tiedAt(id, t);
    if (f >= 686 && f < 752 && K.tug > 0.45) put(`kbang|${ph}|${qk(K.tug, 6)}`, (p) => dBangMark(p, ["#ffffff", "#ff8a7a"], ph ? 0.1 : -0.1), knotAt(id, t), { dx: 0.1, dy: 0.08, h: 0.08 * (0.7 + 0.3 * K.tug), cw: 256, ch: 384 });
    if (K.strain > 0.05 && f < 752) {
      const H = headAt(id, t, "puppeteer", RING);
      for (let j = 0; j < 2; j++) { const life = ((f - 684) / 12 + j * 0.5) % 1, a = K.strain * Math.sin(Math.PI * life); if (a > 0.1) put(`psw${j}|${qk(life, 10)}`, (p) => alpha(p, a, () => dDrop(p, (j ? 1 : -1) * (0.4 + life))), H, { dx: (j ? 1 : -1) * (0.12 + 0.08 * life), dy: 0.07 - 0.08 * life * life, h: 0.035, cw: 256, ch: 256 }); }
    }
    const zz = id === 8 ? win(f, 686, 6, 800, 8) : 0; // (cam pass) shot 9 opens on a camera CUT at 762 away from the sleeper: no orphan Zzz
    if (zz > 0.01) {
      const H = headAt(id, t, "puppeteer", MIDDLE);
      for (let j = 0; j < 3; j++) {
        const life = ((f - 686) / 45 + j / 3) % 1, a = zz * Math.sin(Math.PI * life);
        if (a < 0.08) continue;
        put(`zz${j}|${qk(life, 15)}|${qk(a, 6)}`, (p) => alpha(p, a, () => dZ(p, Math.sin(life * 6))), H, { dx: -0.06 - 0.03 * life, dy: 0.05 + 0.07 * life, h: 0.05 + 0.02 * life, cw: 256, ch: 256, clampY: [-0.6, 0.74] }); // (QA-B fix B18) over HIS cap, below the watermark row
      }
    }
    const L = lazySign(id, t);
    if (K.stamp > 0.01 && L.k > 0.02 && f < 852) {
      const sl = f < 828 ? 1.5 - 0.5 * sm((f - 824) / 4) : 1, ring = clamp01((f - 826) / 8);
      put(`stamp|${qk(sl, 20)}|${qk(ring, 8)}|${qk(K.stamp, 8)}`, (p) => alpha(p, K.stamp, () => dStampX(p, ring)), L.c, { h: 0.2, k: sl, cw: 512, ch: 512, dz: 0.03, clampY: [-3, 3], mx: 3 }); // (QA-B) it leaves WITH the placard (never clamped into the frame alone)
    }
    const dp = win(f, 846, 2, 862, 4);
    if (dp > 0.01) { const v = clamp01((f - 846) / 16); put(`dust|${qk(v, 16)}`, (p) => dDustPuff(p, v), pupSoles(RING, id, t), { dy: 0.02, h: 0.12, cw: 512, ch: 512 }); }
    const qm = win(f, 862, 5, 893, 6);
    if (qm > 0.01) put(`shrugQ|${ph}|${qk(qm, 8)}`, (p) => alpha(p, qm, () => dQMark(p, ph)), stringBot(RING, id, t), { dx: 0.14, dy: 0.06, h: 0.09, k: 0.8 + 0.2 * qm, cw: 256, ch: 400 });
  }
  // ---------------- 10 FOLLOW ----------------
  if (id === 10) {
    const E = endAt(id, t), face = beanFace(), bh = beanHead();
    if (E.badge > 0.01) {
      const k = 0.55 + 0.45 * sm(E.badge) + 0.025 * Math.sin(Math.max(0, f - 912) * 0.18), shine = f >= 940 && f < 964 ? (f - 940) / 24 : 0;
      // (QA-B fix B16) a FIXED spot above-right of his head (scales in place, never rides his fingertip or sits on his hair)
      const hb = beanHead(), fx0 = Math.min(0.5, hb.x + 0.35), fy0 = Math.min(0.66, hb.y + hb.r * 1.35 + 0.12);
      put(`follow|${qk(k, 60)}|${qk(shine, 24)}`, (p) => dFollow(p, shine), hb.H, { dx: fx0 - hb.x, dy: fy0 - hb.y, h: 0.1, k, cw: 1024, ch: 320, clampY: [-0.4, 0.86] });
    }
    const wk = win(f, 926, 3, 939, 4);
    if (wk > 0.01) put(`wink|${ph}|${qk(wk, 8)}`, (p) => alpha(p, wk, () => dSparkles(p, ph, 9)), bh.H, { dx: -(bh.r / ASPECT) * 1.1, dy: bh.r * 0.45, h: 0.08, cw: 512, ch: 512 });
    const wg = win(f, 944, 2, 957, 3);
    if (wg > 0.01) for (const sd of [-1, 1]) put(`ftick${sd}|${ph}|${qk(wg, 6)}`, (p) => alpha(p, wg, () => dTicks(p, ph, sd)), fingerTipAt(id, t, 1), { dx: sd * 0.05, dy: 0.04, h: 0.05, cw: 256, ch: 256, avoid: [face] });
  }
  return out;
};
