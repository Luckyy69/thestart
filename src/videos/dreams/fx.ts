// OWNER: agent c (cast + fx). Every EFFECT card for "Dreams" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state (bubbleAt, sleepAt, alarmAt, savedBoxAt, wakeAt, endAt, saveSwitchAt, projectorAt) + cast contracts (headAt, wideEyeAt,
// signAt / signHomeAt) + body contracts (boxLidAt.inside, alarmBodyAt). Also YOURS: fx_dm_dream.ts drawDream (THE SIX DREAM PICTURES).
// BUILT (agent c):
//   THE HERO BUBBLE (shots 1 + 3; bubbleAt.hero + story bubblePt / BUBBLE_R): a big CLOUD-EDGED cream-white DREAM BUBBLE (bubble fill, a lilac
//     ink rim bubbleRim, a soft shine arc) above BEAN, its round window showing THE PANCAKE DREAM (drawDream "pancake", ph = hero.ph in 48
//     steps: the flight bob + the speed puffs + the drifting clouds animate from frame 1), bobbing (bob); 3 little round TRAIL PUFFS from his
//     head (bubbleTrailPt(k, sit), growing toward the bubble). POPS (52-58 shot 1; 540-546 shot 3 ON "wake"): on the pop's first frames the
//     bubble swells + fades (a burst) while round FILLED lilac-cream puffs fly out (never an empty frame); returns 662-667 (pin) = frame 0.
//   THE COUNT BUBBLES (shot 1; bubbleAt.count[i] at bubble6Pt(i), BUBBLE6_R): six smaller cloud-edged bubbles pin in (BUBBLE_IN), each its own
//     dream (COUNT_DREAMS), bobbing out of phase, held to the cut; a little yellow arrival PING (ticks) on each.
//   THE "Zzz" (shots 1 + 3 while sleepAt.asleep): three soft round cream "Z" letters with lilac ink drifting up + fading from above his head
//     (screen-right of it, left of the trail puffs: never over the bubble's picture), loop-safe (cyc).
//   THE ALARM RING (shot 3, 530-552; alarmAt.ring): yellow ink-rimmed ring ticks fanning UP + AWAY from his face on both bells' sides + two
//     wobbly "brrring" arcs, two drawings (frame pairs). THE JOLT (540-548): yellow pop ticks round BEAN's head + 2 little surprise stars.
//   THE SAVE CLACK (shot 2, 377-383): ticks round the rocker; THE PROJECTOR CLICK (252-257): ticks round its ON dome.
//   THE DUST PUFF (shot 2, 476-486; savedBoxAt.dust): soft grey round FILLED puffs rising out of the EMPTY box (boxLidAt.inside).
//   THE REALISE SPARKLE (shot 3, 566-604; wakeAt.realise): ONE 4-point sparkle twinkling at the OUTER corner of his wide eye (never on it).
//   THE POOF (shot 3, 640-648; endAt.poof: FILLED puffs at the FOLLOW board's home centre).
// Rules: nothing pops on one frame (scale / ease); no words except "Zzz"; nothing in the watermark corner (top-left); nothing over a face; no
// tube / worm / ribbon shapes; no monsters, nothing scary, no falling.
import { Pen, INK } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import {
  V3, FPS, BUBBLE_R, BUBBLE6_R, DM_PAL, BUBBLE_IN, bubbleAt, bubblePt, bubbleTrailPt, bubble6Pt, alarmPt, endAt, savedBoxAt, wakeAt, hookAt,
  saveSwitchAt, savePt, sleepAt, projectorAt, projBtnPt, cyc, wob, pair, Dream,
} from "./story";
import { headAt, wideEyeAt, signHomeAt } from "./cast";
import { cloudPts, drawStars } from "./glyph";
import { drawDream } from "./fx_dm_dream";
import { boxLidAt } from "./body";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
/** the bubble card's canvas: the round window (radius RW) inside a cloud edge (the card is 2 x CE x the window radius) */
const CV = 768, RW = 270, CE = 1.32;
/** THE DREAM BUBBLE: a cloud-edged cream bubble, lilac ink rim, the dream in its round window, a shine arc */
const bubble = (g: G, dream: Dream | null, ph: number, cx = CV / 2, cy = CV / 2, R = RW) => {
  const lw = R * 0.05;
  const lobes = cloudPts(cx, cy, R * 1.28, 11).map((l) => ({ ...l, y: cy + ((l.y - cy) / 0.62) * 0.78 }));
  g.save(); g.lineJoin = "round";
  g.beginPath(); for (const l of lobes) { g.moveTo(l.x + l.q * 0.75, l.y); g.arc(l.x, l.y, l.q * 0.75, 0, TAU); } g.moveTo(cx + R * 1.06, cy); g.arc(cx, cy, R * 1.06, 0, TAU);
  g.lineWidth = lw * 2.2; g.strokeStyle = DM_PAL.bubbleRim; g.stroke();
  g.fillStyle = DM_PAL.bubble; g.fill();
  // a soft lilac inner shade on the cloud rim (bottom-right)
  const sh = g.createRadialGradient(cx - R * 0.3, cy - R * 0.35, R * 0.6, cx, cy, R * 1.35); sh.addColorStop(0, "rgba(184,160,232,0)"); sh.addColorStop(1, "rgba(184,160,232,0.45)");
  g.fillStyle = sh; g.fill();
  // the round window with the dream
  if (dream) {
    g.save(); g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.clip();
    drawDream(g, dream, cx, cy, R, ph, {});
    // the glassy shine across the top-left of the window
    g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = R * 0.07; g.lineCap = "round";
    g.beginPath(); g.arc(cx, cy, R * 0.84, Math.PI * 1.08, Math.PI * 1.42); g.stroke();
    g.restore();
    g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.lineWidth = lw; g.strokeStyle = DM_PAL.bubbleRim; g.stroke();
  }
  // a shine dot on the cloud rim
  g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(cx - R * 0.78, cy - R * 0.82, R * 0.09, R * 0.06, -0.6, 0, TAU); g.fill();
  g.restore();
};
/** a little round trail puff (cream, lilac rim, a shine) */
const puff = (g: G, k: number) => {
  const c = 64, r = 52 * k;
  g.save(); g.beginPath(); g.arc(c, c, r, 0, TAU); g.fillStyle = DM_PAL.bubble; g.fill(); g.lineWidth = 7; g.strokeStyle = DM_PAL.bubbleRim; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.9)"; g.beginPath(); g.ellipse(c - r * 0.35, c - r * 0.38, r * 0.22, r * 0.14, -0.6, 0, TAU); g.fill(); g.restore();
};
/** round FILLED burst puffs (lilac-cream or dust grey), k 0..1 out + fade */
const burst = (g: G, cx: number, cy: number, r: number, k: number, fill: string, rim: string, n = 7) => {
  if (k <= 0.001 || k >= 0.999) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.045); g.strokeStyle = rim; g.fillStyle = fill;
  for (let i = 0; i < n; i++) {
    // the puffs fly out + SHRINK away (always filled: never a hollow ring), only the last frames fade
    const a = (i / n) * TAU + 0.35, d = r * (0.2 + 0.6 * Math.sqrt(k)), q = r * 0.26 * (1 - k) * (0.85 + 0.3 * ((i * 37) % 10) / 10);
    g.globalAlpha = Math.min(1, 3 * (1 - k));
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, q, 0, TAU); g.fill(); g.stroke();
  }
  g.restore();
};
/** yellow ink-rimmed TICKS fanning from (cx, cy) between angles a0..a1 (canvas radians), k 0..1, d = the two-drawing jitter */
const ticks = (g: G, cx: number, cy: number, r0: number, len: number, k: number, a0: number, a1: number, n: number, d = 0, col = "#ffd23a") => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 1.5); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0) + d * 0.05, q0 = r0 * (1 + 0.2 * (1 - k)), q1 = q0 + len * (0.75 + 0.25 * ((i * 7) % 3) / 2);
    for (const [w, c] of [[len * 0.3 + 8, INK], [len * 0.3, col]] as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke(); }
  }
  g.restore();
};
/** a round soft "Z" (cream with a lilac ink rim) */
const zee = (g: G, s: number, a: number) => {
  g.save(); g.globalAlpha *= cl(a); g.translate(64, 64); g.lineJoin = "round"; g.lineCap = "round";
  const P: [number, number][] = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([x, y]) => [x * s, y * s] as [number, number]);
  for (const [w, c] of [[s * 0.42, DM_PAL.bubbleRim], [s * 0.26, DM_PAL.bubble]] as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...P[0]); g.lineTo(...P[1]); g.lineTo(...P[2]); g.lineTo(...P[3]); g.stroke(); }
  g.restore();
};
/** a 4-point twinkle sparkle (white-yellow, ink rim) */
const twinkle = (g: G, c: number, r: number, k: number) => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 1.4); g.translate(c, c); g.beginPath();
  for (let j = 0; j < 8; j++) { const a = (j / 8) * TAU - Math.PI / 2, q = j % 2 ? r * 0.22 : r; if (j) g.lineTo(Math.cos(a) * q, Math.sin(a) * q); else g.moveTo(Math.cos(a) * q, Math.sin(a) * q); }
  g.closePath(); g.fillStyle = "#fffbe0"; g.fill(); g.strokeStyle = INK; g.lineWidth = Math.max(3, r * 0.1); g.stroke();
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, P: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: P[0], y: P[1], z: P[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  // ---- shots 1 + 3: THE HERO BUBBLE + its trail + the pops, the Zzz ----
  if (id === 1 || id === 3) {
    const Bb = bubbleAt(id, t), H = Bb.hero, sit = id === 1 ? hookAt(id, t).sit : wakeAt(t).sit, W = 2 * BUBBLE_R * CE * (CV / (2 * RW)) / CE;
    const ph = Math.round(H.ph * 48) / 48;
    if (H.on > 0.01) {
      card(`dmHero|${q8(H.on * 4)}|${ph}`, (p) => bubble(p.g, "pancake", ph), at(bubblePt(), 0, 0.015 * H.bob, 0), W * H.on, W * H.on, { cw: CV, ch: CV });
      for (let k = 0; k < 3; k++) {
        const kk = cl(H.trail * 1.4 - k * 0.15);
        card(`dmTrail|${q8(kk)}`, (p) => puff(p.g, 1), at(bubbleTrailPt(k, sit), 0, 0.006 * Math.sin(TAU * (cyc(f, 2) + k * 0.25)), 0), (0.045 + 0.025 * k) * kk, (0.045 + 0.025 * k) * kk, { cw: 128, ch: 128 });
      }
    }
    // THE POP: the bubble swells + fades on the first frames while the filled puffs fly out (never an empty frame)
    const p0 = id === 1 ? 52 : 540;
    if (f >= p0 && f < p0 + 7) {
      const k = cl((f - p0 + 1) / 7), sw = cl(1 - (f - p0) / 3);
      if (sw > 0.01) card(`dmHeroBurst|${q8(sw)}`, (p) => { p.g.globalAlpha = sw; bubble(p.g, "pancake", ph); }, bubblePt(), W * (1 + 0.15 * (1 - sw)), W * (1 + 0.15 * (1 - sw)), { cw: CV, ch: CV });
      card(`dmHeroPop|${q8(k)}`, (p) => burst(p.g, 256, 256, 210, k, DM_PAL.bubble, DM_PAL.bubbleRim, 8), at(bubblePt(), id === 3 ? 0.06 : 0, id === 3 ? 0.05 : 0, 0.02), BUBBLE_R * 3.2);
      for (let j = 0; j < 3; j++) { const kk = cl(1 - (f - p0) / 4 - j * 0.1); if (kk > 0.01) card(`dmTrailOut|${q8(kk)}`, (p) => puff(p.g, kk), bubbleTrailPt(j, sit), 0.045 + 0.025 * j, 0.045 + 0.025 * j, { cw: 128, ch: 128 }); }
    }
    // ---- shot 1: THE COUNT BUBBLES (+ the arrival ping) ----
    Bb.count.forEach((c, i) => {
      if (c.on <= 0.01) return;
      const cph = Math.round((((cyc(f, 1) + i * 0.17) % 1) * 48)) / 48;
      card(`dmCount|${i}|${q8(c.on * 4)}|${cph}`, (p) => bubble(p.g, c.dream, cph), at(bubble6Pt(i), 0, 0.012 * c.bob, 0.01 * i), 2 * BUBBLE6_R * (CV / (2 * RW)) * c.on, 2 * BUBBLE6_R * (CV / (2 * RW)) * c.on, { cw: CV, ch: CV });
      const pg = f - BUBBLE_IN[i];
      if (pg >= 1 && pg < 9) { const k = cl(1 - (pg - 1) / 8); card(`dmPing|${q8(k)}|${pg % 2}`, (p) => ticks(p.g, 256, 256, 150, 70, k, 0, TAU, 8, pg % 2 ? 1 : -1), at(bubble6Pt(i), 0, 0, -0.01), BUBBLE6_R * 3.2); }
    });
    // ---- the Zzz (asleep): three soft Z's drifting up from above his head, loop-safe ----
    const S = sleepAt(id, t);
    if (S.asleep > 0.02 && !(f >= 132 && f < 245 && id === 1 && false)) {
      const hd = headAt(id, t);
      for (let k = 0; k < 3; k++) {
        const u = (cyc(f, 2) + k / 3) % 1, a = S.asleep * Math.sin(Math.PI * u) * 1.2;
        if (a < 0.02) continue;
        const P = at(hd, 0.12 + 0.05 * u + 0.025 * Math.sin(TAU * u), 0.24 + 0.3 * u, 0.06), s = 0.05 + 0.035 * u;
        card(`dmZ|${q8(a)}`, (p) => zee(p.g, 60, a), P, s, s, { cw: 128, ch: 128 });
      }
    }
  }
  // ---- shot 2: THE PROJECTOR CLICK, THE SAVE CLACK, THE DUST PUFF ----
  if (id === 2) {
    const Pj = projectorAt(t);
    if (f >= 252 && f < 258) { const k = cl(1 - (f - 252) / 6) * (Pj.on > 0 ? 1 : 0); card(`dmClick|${q8(k)}|${Math.floor(f / 2) % 2}`, (p) => ticks(p.g, 256, 256, 110, 80, k, -Math.PI * 0.95, -Math.PI * 0.05, 5, pair(f)), at(projBtnPt(), 0.02, 0.06, 0.08), 0.4); }
    const Sv = saveSwitchAt(t);
    if (f >= 377 && f < 384) { const k = cl(1 - (f - 377) / 7) + 0 * Sv.clack; card(`dmClack|${q8(k)}|${Math.floor(f / 2) % 2}`, (p) => { ticks(p.g, 256, 256, 100, 70, k, -Math.PI * 0.9, -Math.PI * 0.68, 2, pair(f)); ticks(p.g, 256, 256, 100, 70, k, -Math.PI * 0.32, -Math.PI * 0.1, 2, pair(f)); }, at(savePt(), 0.09, 0.1, -0.04), 0.42); } // (QA fix B3) the clack ticks fan UP above the rocker, off the ON / OFF lettering
    const Bx = savedBoxAt(t);
    if (Bx.dust > 0 && Bx.dust < 1) card(`dmDust|${q8(Bx.dust)}`, (p) => burst(p.g, 256, 300, 200, Bx.dust, DM_PAL.dust, DM_PAL.dustDk, 6), at(boxLidAt(t).inside, 0, 0.18 + 0.15 * Bx.dust, 0.05), 0.55);
  }
  // ---- shot 3: THE ALARM RING, THE JOLT, THE REALISE SPARKLE, THE POOF ----
  if (id === 3) {
    if (f >= 530 && f < 552) {
      const d = pair(f), k = cl(Math.min((f - 529) / 3, (552 - f) / 3));
      card(`dmRing|${d}|${q8(k)}`, (p) => {
        const g = p.g;
        // ticks fanning UP + to the screen-left (away from his face, which is screen-right of the clock)
        ticks(g, 256, 230, 120, 85, k, -Math.PI * 0.98, -Math.PI * 0.45, 4, d);
        ticks(g, 256, 230, 120, 70, k, -Math.PI * 0.4, -Math.PI * 0.25, 1, d);
        // two wobbly "brrring" arcs over the bells
        g.save(); g.globalAlpha *= k; g.lineCap = "round";
        for (const [r, a0] of [[150, -2.6], [190, -2.75]] as [number, number][]) for (const [w, c] of [[16, INK], [8, "#ffd23a"]] as [number, string][]) {
          g.strokeStyle = c; g.lineWidth = w; g.beginPath();
          for (let i = 0; i <= 16; i++) { const a = a0 + (i / 16) * 1.0, q = r + (i % 2 ? 6 : -6) * d; const x = 256 + Math.cos(a) * q, y = 230 + Math.sin(a) * q; if (i) g.lineTo(x, y); else g.moveTo(x, y); }
          g.stroke();
        }
        g.restore();
      }, at(alarmPt(), 0, 0.08, 0.14), 0.62);
    }
    if (f >= 540 && f < 549) {
      const k = cl(1 - (f - 540) / 9), hd = headAt(id, t);
      card(`dmJolt|${q8(k)}|${pair(f)}`, (p) => { ticks(p.g, 256, 256, 150, 70, k, -Math.PI * 0.92, -Math.PI * 0.08, 6, pair(f)); drawStars(p.g, 256, 120, 120, (f - 540) * 0.25, k, 2); }, at(hd, 0, 0.05, 0.12), 0.75);
    }
    const W = wakeAt(t);
    if (W.realise > 0.02) {
      const tw = 0.75 + 0.25 * Math.sin((f - 566) * 0.5);
      card(`dmReal|${q8(W.realise * tw)}`, (p) => twinkle(p.g, 64, 56, W.realise * tw), at(wideEyeAt(id, t), 0.075, 0.07, 0.1), 0.065, 0.065, { cw: 128, ch: 128 });
    }
    const E = endAt(id, t);
    if (E.poof > 0.01 && E.poof < 0.999) card(`dmPoofSign|${q8(E.poof)}`, (p) => {
      // a FILLED white cloud swallows the shrinking board (640-644), then breaks into round puffs flying out + shrinking away
      const g = p.g, k = E.poof, ck = cl(1 - (k - 0.3) / 0.25);
      burst(g, 256, 256, 230, k, "#ffffff", INK, 8);
      if (ck > 0.01) {
        const R = 150 * (0.55 + 0.6 * Math.min(1, k / 0.3)) * (0.6 + 0.4 * ck);
        g.save(); g.globalAlpha = ck; g.beginPath();
        for (const l of cloudPts(256, 256, R, 9)) { g.moveTo(l.x + l.q, l.y); g.arc(l.x, l.y, l.q, 0, TAU); }
        g.moveTo(256 + R * 0.9, 256); g.ellipse(256, 256, R * 0.9, R * 0.62, 0, 0, TAU);
        g.lineWidth = 10; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#ffffff"; g.fill(); g.restore();
      }
    }, at(signHomeAt(id, t), 0, 0, 0.06), 1.05); // (QA fix B1) sized to the bigger FOLLOW board
  }
  void cam; void wob;
  return out;
};
