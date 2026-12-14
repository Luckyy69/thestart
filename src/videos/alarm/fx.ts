// OWNER: agent c (cast + fx). Every EFFECT card of "Body Alarm" (flat Canvas2D cards in the world), pure functions of (id, t). LEAD
// PLACEHOLDER (rough glyph placements; the builder tunes sizes / timing against the merged cast + cameras). The spec:
//   THE RING (shot 1 45-54; clockBodyAt.ring + bells): glyph drawRingLines: 3 short curved "ring" ticks either side of the bells, shaking with
//     the clock, gone the INSTANT the tap lands (54). Never over BEAN's face, never under the hook band.
//   THE PIPE BUBBLES (shot 2 from 266; story pipeBubblesAt: world centres + r + k): SEPARATE ROUND glowing orange bubbles flowing through the
//     glass pipe (a soft highlight dot each). NEVER a tube / worm / continuous stream: gaps between them always visible.
//   THE Zzz: shot 2 114-124 (workerAt.doze, above the worker's nightcap), shot 3 490-503 (surpriseAt.asleep, from BEAN's mouthAt, rising toward
//     screen-right, away from the roommate), shot 4 (workerAt.asleep). glyph drawZzz, loop-safe cycSin phases.
//   THE SHOCKWAVE RINGS (shot 3 ON BANG_F 497 + 503; cast_al_chars potAt): glyph drawShock: 2 expanding round ink rings + 6 short ticks, centred
//     on the clash point in front of the roommate's chest; never over a face.
//   "WHERE AM I?" (shot 3 510-534; memeAt.bubble): glyph drawThought, >= 6 % of the frame height, beside BEAN's head (screen-right of it, LOW
//     enough to clear the watermark corner; first pass: head + (0.5, 0.34)), its trail dots toward his head, never over a face, never in the watermark corner.
//   THE DRY COUGH (shot 4 538; hormoneAt.cough; body valveAt.spout): 2-3 small round grey dust puffs out of the spout (sad), NO liquid.
//   THE POOF (shot 5 606-614; endAt.poof; cast signAt): round white puffs centred on the shrinking sign.
//   ON-SCREEN TEXT (exhaustive list for the whole short): the hook "YOU WOKE UP / BEFORE YOUR / ALARM" (HookText), the clock digits "5:59",
//     "6:00", "5:58" (body: the bedside clock), the wall clock "4:59" "5:00" + the race digits + "6:00" (body), "SECRET ALARM" (body: the dial
//     plaque), "WAKE" + 12 / 3 / 6 / 9 (body: the dial face), "WAKE-UP HORMONE" (body: the tank label), "1 HOUR BEFORE" + "NO HORMONE" (body:
//     the status sign), "SCHEDULE" + "6:00" + "✓" (cast: the clipboard), "WHERE AM I?" (fx), "Zzz" (fx), "FOLLOW" (cast: the sign), the captions.
//     Nothing else. Correct spelling, no brands.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { PIPE_R, V3, FPS, AL_PAL, BANG_F, endAt, surpriseAt, memeAt, workerAt, hormoneAt, pipeBubblesAt, cycSin, loopF, hash2, keys, inRoom } from "./story";
import { mouthAt, headAt, beanPose, signHomeAt } from "./cast";
import { potAt, clipAt } from "./cast_al_chars";
import { clockBodyAt, valveAt } from "./body";
import { glow, rgba, P2 } from "./cast_kit";
import { camB, ndc } from "./fx_cam";
import { drawRingLines, drawZzz, drawShock, drawThought } from "./glyph";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const q20 = (v: number) => Math.round(v * 20);
const cl = (x: number) => Math.max(0, Math.min(1, x));
const sm = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };

/** a round puff (soft-edged cloud ball with an ink rim) */
const puff = (p: Pen, cx: number, cy: number, r: number, col: string, a: number) => {
  const g = p.g; g.save(); g.globalAlpha *= cl(a);
  for (const [dx, dy, k] of [[0, 0, 1], [-0.55, 0.2, 0.7], [0.55, 0.22, 0.72], [0.1, -0.45, 0.66]] as [number, number, number][]) {
    g.beginPath(); g.arc(cx + dx * r, cy + dy * r, r * k, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  }
  for (const [dx, dy, k] of [[0, 0, 1], [-0.55, 0.2, 0.7], [0.55, 0.22, 0.72], [0.1, -0.45, 0.66]] as [number, number, number][]) {
    g.beginPath(); g.arc(cx + dx * r, cy + dy * r, r * k - r * 0.1, 0, Math.PI * 2); g.fillStyle = col; g.fill();
  }
  g.beginPath(); g.arc(cx - r * 0.3, cy - r * 0.3, r * 0.22, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.7)"; g.fill();
  g.restore();
};
/** a 4-point sparkle glint */
const sparkle = (p: Pen, cx: number, cy: number, r: number, a: number, col = "#fffbe8") => {
  const g = p.g; g.save(); g.globalAlpha *= cl(a); g.beginPath();
  for (let i = 0; i < 8; i++) { const an = (i / 8) * Math.PI * 2, rr = i % 2 ? r * 0.24 : r; g.lineTo(cx + Math.sin(an) * rr, cy - Math.cos(an) * rr); }
  g.closePath(); g.fillStyle = col; g.fill(); g.lineWidth = r * 0.12; g.strokeStyle = rgba(INK, 0.6); g.stroke(); g.restore();
};
/** a jagged comic BANG burst (no text) */
const burst = (p: Pen, cx: number, cy: number, r: number, k: number, seed: number) => {
  const g = p.g, pts: P2[] = [];
  for (let i = 0; i < 20; i++) { const an = (i / 20) * Math.PI * 2 + seed, rr = r * k * (i % 2 ? 0.55 + 0.08 * hash2(i, seed) : 0.95 + 0.12 * hash2(seed, i)); pts.push([cx + Math.cos(an) * rr, cy + Math.sin(an) * rr]); }
  g.save(); g.lineJoin = "round";
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
  g.lineWidth = r * 0.09; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#ffd84a"; g.fill();
  g.beginPath(); pts.forEach(([x, y], i) => { const X = cx + (x - cx) * 0.55, Y = cy + (y - cy) * 0.55; if (i) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.closePath(); g.fillStyle = "#fff6c8"; g.fill();
  g.restore();
};
/** a DIZZY spiral swirl (a clean 1.6-turn curl ending in a round dot: never a worm), turning in place */
const swirl = (p: Pen, cx: number, cy: number, r: number, rot: number, col: string) => {
  const g = p.g, pts: P2[] = [];
  for (let i = 0; i <= 48; i++) { const u = i / 48, th = rot + u * Math.PI * 2 * 1.6, rr = r * (0.12 + 0.88 * u); pts.push([cx + Math.cos(th) * rr, cy + Math.sin(th) * rr]); }
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  const path = () => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); };
  path(); g.lineWidth = r * 0.34; g.strokeStyle = INK; g.stroke();
  path(); g.lineWidth = r * 0.18; g.strokeStyle = col; g.stroke();
  const [ex, ey] = pts[pts.length - 1];
  g.beginPath(); g.arc(ex, ey, r * 0.17, 0, Math.PI * 2); g.fillStyle = INK; g.fill();
  g.beginPath(); g.arc(ex, ey, r * 0.1, 0, Math.PI * 2); g.fillStyle = col; g.fill();
  g.restore();
};
/** the eye-snap DING: short bold ticks fanning out on one side of the head */
const ding = (p: Pen, cx: number, cy: number, r: number, k: number, ang: number[]) => {
  const g = p.g; g.save(); g.lineCap = "round";
  for (const an of ang) {
    const r0 = r * (1.32 + 0.12 * (1 - k)), r1 = r0 + r * 0.36 * (0.5 + 0.5 * k);
    for (const [w, c] of [[r * 0.13, INK], [r * 0.065, "#fff2a8"]] as [number, string][]) {
      g.beginPath(); g.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0); g.lineTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1); g.lineWidth = w; g.strokeStyle = c; g.globalAlpha = cl(k * 1.6); g.stroke();
    }
  }
  g.restore();
};

/** (fx guard) screen position (1080 x 1920 space) is clear of the watermark corner, the hook band (0-75, shot 1) and the caption band */
const fxSafe = (id: number, f: number, P: V3, rad = 0) => {
  const B = camB(id, Math.max(0, f)), [x, y, d] = ndc(B, P);
  if (d <= 0) return false;
  const X = (x + 1) * 540, Y = (1 - y) * 960, r = rad * 1920 / (2 * d * B.th);
  if (X - r < 420 && Y + r > 120 && Y - r < 245) return false;           // the watermark corner (x < 560, y 170-320 @1440)
  if (id === 1 && f < 75 && Y - r < 0.37 * 1920) return false;           // the hook band
  if (Y + r > 0.86 * 1920) return false;                                 // the caption band
  return X - r > 8 && X + r < 1072 && Y - r > 8;
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- THE EYE-SNAP DING (frame 0 / 640: the loop-time since the snap) ----
  if (id === 1 || id === 5) {
    const Bp = beanPose(id, t), k = Bp.ding;
    if (k > 0.02) {
      const H = at(Bp.hc, 0, 0, 0.06), R = Bp.r;
      // the ticks fan on his screen-RIGHT (toward the clock, below the hook band), off the face
      if (fxSafe(id, f, at(H, R * 1.3, -R * 0.1, 0), R * 0.5)) card(`ding|${q20(k)}`, (p) => ding(p, 256, 256, 120, k, [-0.75, -0.3, 0.15]), H, R * 512 / 120);
    }
  }
  // ---- THE RING (shot 1, 45-54: gone the instant the tap lands) ----
  if (id === 1) {
    const K = clockBodyAt(id, t);
    if (K.ring > 0.01) {
      const d = Math.floor(f) % 2;
      card(`ring|${d}|${q8(K.ring)}`, (p) => drawRingLines(p.g, 256, 256, 300, d, K.ring), at(K.C, 0.03, 0.2, 0.12), 0.5);
    }
  }
  // ---- THE PIPE BUBBLES (shot 2 from 266): SEPARATE ROUND glowing bubbles, a highlight + a sparkle glint now and then ----
  if (id === 2) {
    pipeBubblesAt(id, t).forEach((Bb, i) => {
      if (Bb.k < 0.02) return;
      const sp = Math.max(0, Math.sin((f * 0.21 + i * 1.7) % (Math.PI * 2))) ** 6;
      card(`bub|${q8(Bb.k)}|${q8(sp)}`, (p) => { glow(p, 256, 256, 240, AL_PAL.hormoneHi, 0.55 * Bb.k); p.ell(256, 256, 165, 165, AL_PAL.hormone, 13); p.dot(205, 200, 46, "rgba(255,255,255,0.9)"); if (sp > 0.05) sparkle(p, 300, 200, 110, sp); }, at(Bb.P, 0, 0, PIPE_R + 0.01), 2.6 * Bb.r);
    });
    // the round sparkles round the green check ON "time" 454
    const Wk = workerAt(id, t);
    if (Wk.check > 0.01 && f < 476) {
      const C = clipAt(id, t), u = cl((f - 452) / 22);
      for (let j = 0; j < 4; j++) { const an = -0.6 + j * 0.55, P = at(C, 0.09 + Math.cos(an) * (0.14 + 0.06 * u), 0.02 + Math.sin(an) * (0.14 + 0.06 * u), 0.05); card(`chk|${j}|${q8(u)}`, (p) => sparkle(p, 256, 256, 200, Math.sin(Math.PI * u)), P, 0.06); }
    }
    // the trot dust: round puffs at his slippers (234-250)
    if (f >= 236 && f < 256) {
      const H = headAt(id, t, "worker");
      for (let j = 0; j < 3; j++) { const fj = 236 + j * 5, u = (f - fj) / 10; if (u > 0 && u < 1) card(`dust|${j}|${q8(u)}`, (p) => puff(p, 256, 256, 150, "#e8e0d8", 1 - u), [H[0] + 0.18 + 0.05 * u, 0.06 + 0.06 * u, H[2] + 0.05], 0.1 + 0.06 * u); }
    }
  }
  // ---- THE Zzz ----
  const zzz = (key: string, P: V3, h: number) => {
    const ph = (cycSin(f, 4) + 1) / 2;
    if (!fxSafe(id, f, at(P, 0.12, 0.2, 0.03), h * 0.5)) return;
    card(`zzz|${key}|${q8(ph)}`, (p) => drawZzz(p.g, 200, 330, 400, (f / 40) % 1), at(P, 0.14, 0.16, 0.05), h);
  };
  if (id === 2 && workerAt(id, t).doze > 0.05) zzz("wk", headAt(id, t, "worker"), 0.34);
  if (id === 4) zzz("wk4", headAt(id, t, "worker"), 0.4);
  if (id === 3 && surpriseAt(id, t).asleep > 0.5) zzz("bean", at(mouthAt(id, t), 0.1, 0.12, 0), 0.42);
  // ---- THE CLASHES (shot 3 ON BANG_F 497 + 503): the BANG burst + two round shockwave rings + round puffs, at the clash point ----
  if (id === 3) {
    const P0 = potAt(id, t), Hr = headAt(id, t, "roommate"), Pt: V3 = [P0[0], Math.min(P0[1], Hr[1] - 0.42), P0[2]]; // (QA A2) below his chin, off his face
    for (const b of BANG_F) {
      const u = (f - b) / 9;
      if (u >= 0 && u < 1) {
        const k = keys(f - b, [[0, 0.6], [1.5, 1.15], [3, 1], [8, 0]])[0];
        card(`bang|${b}|${q8(u)}`, (p) => { burst(p, 256, 256, 210, k, b); drawShock(p.g, 256, 256, 250, u); drawShock(p.g, 256, 256, 250, Math.max(0, u - 0.25)); }, at(Pt, 0, 0, 0.12), b === 503 ? 0.43 : 0.34);
        for (let j = 0; j < 3; j++) { const an = -0.4 + j * 1.1, rr = 0.12 + 0.18 * u; card(`cpuff|${b}|${j}|${q8(u)}`, (p) => puff(p, 256, 256, 160, "#f4f0f8", 1 - u), at(Pt, Math.cos(an) * rr, 0.06 + Math.sin(an) * rr * 0.6 + 0.05 * u, 0.1), 0.07 + 0.05 * u); }
      }
    }
    // THE MEME: the dizzy SPIRALS turning in place beside his blasted crest (never orbiting, never over the face)
    const M = memeAt(id, t), Bp = beanPose(id, t);
    if (M.meme > 0.01) {
      const H = Bp.hc, R = Bp.r, k = M.meme;
      ([] as [number, number, number][]).forEach(([dx, dy, ph], j) => {
        const P = at(H, dx * R, dy * R + 0.015 * Math.sin(f * 0.25 + ph), 0.08);
        if (fxSafe(id, f, P, R * 0.4)) card(`swirl|${j}|${q20(M.spiral + ph) % 126}|${q8(k)}`, (p) => swirl(p, 256, 256, 170 * k, M.spiral * 1.3 + ph, j === 1 ? "#ff9ac0" : "#fff2a8"), P, R * 0.75);
      });
      if (M.bubble > 0.01) {
        const P = at(H, 0.42, 0.36, 0.1);
        card(`where|${q20(M.bubble)}`, (p) => drawThought(p.g, "WHERE / AM I?", 256, 210, 470, -1), P, 1.0 * M.bubble);
      }
    }
  }
  // ---- THE DRY COUGH (shot 4 538): 2-3 small round grey dust puffs out of the spout, NO liquid ----
  if (id === 4) {
    const H = hormoneAt(id, t), V = valveAt(id, t), u = (f - 538) / 14;
    if (u >= 0 && u < 1) for (let j = 0; j < 3; j++) { const uj = cl(u * 1.3 - j * 0.15); if (uj > 0 && uj < 1) card(`cough|${j}|${q8(uj)}`, (p) => puff(p, 256, 256, 150, "#e4e0dc", 1 - uj), at(V.spout, 0.05 + 0.1 * j * uj, -0.04 - 0.14 * uj + 0.05 * j, 0.06), 0.13 + 0.11 * uj); }
    void H;
  }
  // ---- THE POOF (shot 5 606-614): round white puffs centred on the shrinking sign ----
  if (id === 5) {
    const E = endAt(id, t);
    if (E.poof > 0.01 && f < 615) {
      const u = cl((f - 606) / 11), base = signHomeAt(id, t);
      for (let j = 0; j < 5; j++) { const an = (j / 5) * Math.PI * 2 + 0.4, rr = 0.06 + 0.16 * u; card(`poof|${j}|${q8(u)}`, (p) => puff(p, 256, 256, 170, "#ffffff", Math.pow(1 - u, 3)), at(base, Math.cos(an) * rr * 1.4, Math.sin(an) * rr * 0.7, 0.08), 0.12 + 0.08 * u); }
    }
  }
  void cam; void loopF; void inRoom; void sm;
  return out;
};
