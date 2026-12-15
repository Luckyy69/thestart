// OWNER: agent c (cast + fx). Every EFFECT card for "Hotel" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, openEyeAt, signHomeAt) + body contracts (wakeTopAt, lampBtnAt, meterTipAt). The spec (lead):
//   THE "Zzz" (shot 2: above RIGHTY's head on the snore, snoreAt.ph / zzz; shot 3 472-474 + after the flop 654-676 above BEAN, loop-safe:
//     never on frame 0-75 over the hook text): soft round cream "Z" letters with a night-blue ink rim drifting up + fading.
//   THE EYE DART GLINTS (shot 1, 26-50): two tiny curved "look" ticks beside the open eye on each dart (never over the eye).
//   THE LAMP CLICK (shot 2, 252-257): yellow ink-rimmed ticks round the desk lamp's button (lampBtnAt) + a tiny "click" star.
//   THE WEIRD SOUND (shot 2, soundAt.icons 440-468): a cute round water-DROPLET icon with a "plink" ripple (ON 447) + a wobbly "creak"
//     squiggle (ON 452) drifting IN through the round window (soundWinPt) toward Lefty. Spooky-but-cute only: no monsters, no shadows.
//   THE METER BOING (shot 2, 447-455): little jump ticks round the needle tip (meterTipAt).
//   THE SLAM (shot 2, 463-472; buttonAt.ring): red + yellow ALARM RING lines fanning UP from the dome (wakeTopAt), two drawings (pair).
//   THE JOLT (shot 3, 474-486): yellow pop ticks round BEAN's head + 2 surprise stars (the speed lines + FASTER are ov_faster's, b).
//   THE SALUTE DING (shot 3, 551-557; saluteAt.ding): ONE 4-point sparkle at the insert's cap brim is b's (ov_insert); NOTHING here.
//   THE POOF (shot 3, 638-646; endAt.poof): FILLED white puffs at the FOLLOW board's home centre (signHomeAt).
// Rules: nothing pops on one frame; no words except "Zzz"; nothing in the watermark corner; nothing over a face; no tube / worm / ribbon
// shapes; no smoke.
// LEAD PLACEHOLDER below (Zzz, sound icons, ticks, poof); polish freely.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, HT_PAL, endAt, snoreAt, soundAt, buttonAt, jumpAt, soundWinPt, rightyAt, cyc, pair, k1 } from "./story";
import { headAt, signHomeAt, openEyeAt } from "./cast";
import { cloudPts, drawStars } from "./glyph";
import { lampBtnAt, wakeTopAt, meterTipAt } from "./body";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = HT_PAL;
const ticks = (g: G, cx: number, cy: number, r0: number, len: number, k: number, a0: number, a1: number, n: number, d = 0, col = "#ffd23a") => {
  if (k < 0.02) return;
  g.save(); g.globalAlpha *= cl(k * 1.5); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = a0 + ((i + 0.5) / n) * (a1 - a0) + d * 0.05, q0 = r0 * (1 + 0.2 * (1 - k)), q1 = q0 + len * (0.75 + 0.25 * ((i * 7) % 3) / 2);
    for (const [w, c] of [[len * 0.3 + 8, INK], [len * 0.3, col]] as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx + Math.cos(a) * q0, cy + Math.sin(a) * q0); g.lineTo(cx + Math.cos(a) * q1, cy + Math.sin(a) * q1); g.stroke(); }
  }
  g.restore();
};
const zee = (g: G, s: number, a: number) => {
  g.save(); g.globalAlpha *= cl(a); g.translate(64, 64); g.lineJoin = "round"; g.lineCap = "round";
  const Q: [number, number][] = [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]].map(([x, y]) => [x * s, y * s] as [number, number]);
  for (const [w, c] of [[s * 0.42, P.wipeA], [s * 0.26, "#fff8ec"]] as [number, string][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(...Q[0]); g.lineTo(...Q[1]); g.lineTo(...Q[2]); g.lineTo(...Q[3]); g.stroke(); }
  g.restore();
};
const burst = (g: G, cx: number, cy: number, r: number, k: number, fill: string, rim: string, n = 7) => {
  if (k <= 0.001 || k >= 0.999) return;
  g.save(); g.lineWidth = Math.max(2, r * 0.045); g.strokeStyle = rim; g.fillStyle = fill;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + 0.35, d = r * (0.2 + 0.6 * Math.sqrt(k)), q = r * 0.26 * (1 - k) * (0.85 + 0.3 * ((i * 37) % 10) / 10);
    g.globalAlpha = Math.min(1, 3 * (1 - k));
    g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, q, 0, TAU); g.fill(); g.stroke();
  }
  g.restore();
};
/** a cute water droplet (blue, ink rim, a shine) + a ripple ring under it */
const droplet = (g: G, k: number, rip: number) => {
  g.save(); g.globalAlpha *= cl(k); g.lineJoin = "round";
  g.beginPath(); g.moveTo(128, 40); g.bezierCurveTo(170, 110, 190, 140, 190, 165); g.arc(128, 165, 62, 0, Math.PI); g.bezierCurveTo(66, 140, 86, 110, 128, 40); g.closePath();
  g.fillStyle = "#8ad0ff"; g.fill(); g.lineWidth = 10; g.strokeStyle = INK; g.stroke();
  g.fillStyle = "rgba(255,255,255,0.85)"; g.beginPath(); g.ellipse(105, 150, 12, 22, -0.4, 0, TAU); g.fill();
  if (rip > 0.02) { g.globalAlpha *= cl(1 - rip); g.lineWidth = 8; g.strokeStyle = "#8ad0ff"; g.beginPath(); g.ellipse(128, 240, 40 + 70 * rip, 8 + 10 * rip, 0, 0, TAU); g.stroke(); }
  g.restore();
};
/** a wobbly "creak" squiggle (a cream zig-zag with ink) */
const creak = (g: G, k: number, d: number) => {
  g.save(); g.globalAlpha *= cl(k); g.lineCap = "round"; g.lineJoin = "round";
  for (const [w, c] of [[24, INK], [12, "#ffe8a8"]] as [number, string][]) {
    g.strokeStyle = c; g.lineWidth = w; g.beginPath();
    for (let i = 0; i <= 8; i++) { const x = 30 + i * 25, y = 128 + (i % 2 ? -30 : 30) * (1 + 0.15 * d); if (i) g.lineTo(x, y); else g.moveTo(x, y); }
    g.stroke();
  }
  g.restore();
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS;
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, o: { cw?: number; ch?: number; flat?: boolean; rot?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0], y: Pt[1], z: Pt[2], w, h, flat: o.flat, rot: o.rot, soft: o.soft });
  };
  const zzz = (base: V3, amp: number, tag: string) => {
    for (let k = 0; k < 3; k++) {
      const u = (cyc(f, 2) + k / 3) % 1, a = amp * Math.sin(Math.PI * u) * 1.2;
      if (a < 0.02) continue;
      const Pt = at(base, 0.05 * u + 0.025 * Math.sin(TAU * u), 0.3 * u, 0.06), s = 0.05 + 0.035 * u;
      card(`ht${tag}Z|${q8(a)}`, (p) => zee(p.g, 60, a), Pt, s, s, { cw: 128, ch: 128 });
    }
  };
  if (id === 1) {
    // THE EYE DART GLINTS (26-50): two tiny curved "look" ticks beside the open eye on each dart (above it, on the side it looks to)
    for (const [f0, d] of [[30, -1], [42, 1]] as [number, number][]) {
      const k = k1(f, [[f0 - 1, 0], [f0 + 1, 1], [f0 + 5, 1], [f0 + 8, 0]]);
      if (k > 0.01) card(`htDart|${d}|${q8(k)}`, (p) => ticks(p.g, 256, 256, 150, 70, k, d < 0 ? -Math.PI * 0.9 : -Math.PI * 0.42, d < 0 ? -Math.PI * 0.58 : -Math.PI * 0.1, 3, 0, "#fff4c8"), at(openEyeAt(id, t), 0.012 * d, 0.035, 0.08), 0.24);
    }
  }
  if (id === 2) {
    // RIGHTY's Zzz
    const Sn = snoreAt(t);
    if (Sn.zzz) zzz(at(headAt(id, t, "righty"), 0.12, 0.22, 0.05), 1, "R");
    // THE LAMP CLICK
    if (f >= 252 && f < 258) { const k = cl(1 - (f - 252) / 6); card(`htClick|${q8(k)}|${pair(f)}`, (p) => ticks(p.g, 256, 256, 90, 70, k, -Math.PI * 0.95, -Math.PI * 0.05, 5, pair(f)), at(lampBtnAt(t), 0, 0.05, 0.08), 0.35); }
    // THE WEIRD SOUND: a droplet + a creak squiggle drifting in through the round window
    const S = soundAt(t);
    if (S.icons > 0.01) {
      const W = soundWinPt(), u = cl((f - 440) / 26);
      card(`htDrop|${q8(S.icons)}|${q8(cl((f - 447) / 8))}`, (p) => droplet(p.g, S.icons, f >= 447 ? cl((f - 447) / 8) : 0), at(W, 0.25 * u, -0.05 - 0.15 * u, 0.25), 0.22, 0.22, { cw: 256, ch: 256 });
      card(`htCreak|${q8(S.icons)}|${pair(f)}`, (p) => creak(p.g, S.icons * cl((f - 450) / 3), pair(f)), at(W, 0.45 * u + 0.05, 0.15, 0.3), 0.26, 0.26, { cw: 256, ch: 256 });
    }
    // THE METER BOING
    if (f >= 447 && f < 456) { const k = cl(1 - (f - 447) / 9); card(`htBoing|${q8(k)}|${pair(f)}`, (p) => ticks(p.g, 256, 256, 60, 50, k, -Math.PI, 0, 4, pair(f)), at(meterTipAt(t), 0, 0, 0.05), 0.22); }
    // THE SLAM: alarm ring lines fanning up from the dome
    const Bt = buttonAt(t);
    if (Bt.ring && f < 472) { const k = cl(Math.min((f - 462) / 2, (472 - f) / 3)); card(`htRing|${q8(k)}|${pair(f)}`, (p) => { ticks(p.g, 256, 256, 110, 90, k, -Math.PI * 0.45, -Math.PI * 0.05, 4, pair(f), P.wakeLit); /* (fix B5) the screen-right half only: clear of his face */ }, at(wakeTopAt(t), 0, 0.06, 0.08), 0.6); }
  }
  if (id === 3) {
    // BEAN's Zzz: asleep before the jolt + after the flop (loop tail; matches nothing at frame 0 over the hook)
    // (THE LOOP: the after-flop Zzz is gone again by 670, so 675 -> 0 matches: frame 0 has none)
    const asleep = f < 474 ? 1 : k1(f, [[654, 0], [658, 1], [664, 1], [670, 0]]);
    if (asleep > 0.02) zzz(at(headAt(id, t), 0.14, 0.22, 0), asleep, "B");
    // THE JOLT ticks + stars
    if (f >= 474 && f < 486) {
      const k = cl(1 - (f - 474) / 12), hd = headAt(id, t);
      card(`htJolt|${q8(k)}|${pair(f)}`, (p) => { ticks(p.g, 256, 256, 150, 70, k, -Math.PI * 0.92, -Math.PI * 0.08, 6, pair(f)); drawStars(p.g, 256, 120, 120, (f - 474) * 0.25, k, 2); }, at(hd, 0, 0.05, 0.12), 0.75);
    }
    void jumpAt;
    // THE POOF
    const E = endAt(id, t);
    if (E.poof > 0.01 && E.poof < 0.999) card(`htPoof|${q8(E.poof)}`, (p) => {
      // (fix B1) the cloud is FILLED + OPAQUE (it covers the board while the sign vanishes at poof 0.3), then it shrinks away as the
      // filled puffs burst out (never a see-through cloud)
      const g = p.g, k = E.poof, ck = cl(1 - (k - 0.3) / 0.3);
      if (k > 0.3) burst(g, 512, 256, 360, (k - 0.3) / 0.7, "#ffffff", INK, 9);
      if (ck > 0.01) {
        const R = 205 * (0.88 + 0.12 * Math.min(1, k / 0.25)) * (0.15 + 0.85 * ck);
        g.save(); g.translate(512, 256); g.scale(1.65, 1); g.beginPath();
        for (const l of cloudPts(0, 0, R, 9)) { g.moveTo(l.x + l.q, l.y); g.arc(l.x, l.y, l.q, 0, TAU); }
        g.moveTo(R * 0.9, 0); g.ellipse(0, 0, R * 0.9, R * 0.62, 0, 0, TAU);
        g.lineWidth = 8; g.strokeStyle = INK; g.stroke(); g.fillStyle = "#ffffff"; g.fill(); g.restore();
      }
    }, at(signHomeAt(id, t), 0, 0, 0.06), 1.74, 1.74 * 512 / 1024, { cw: 1024, ch: 512 });
  }
  void cam;
  return out;
};
