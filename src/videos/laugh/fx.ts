// OWNER: agent c (cast + fx). Every EFFECT card for "Laugh" (camera-facing canvas cards, ink outlines), pure functions of (id, t) keyed off
// story state + cast contracts (headAt, signHomeAt, signPoofAt):
//   THE HA LETTERS (haAt): round chunky "HA" letter cards (cream haFill / warm yellow haFill2, a thick ink outline haInk) popping up above
//     the laughing friends, wobbling + shrinking away at the top (group = their rate); "thirty times": they STACK into a big wobbly PILE above
//     PAL + PIP 62-102 (~30 at 1), held, tumbling away 132-146 (pile); BEAN's ONE tiny lone "ha" beside his head 112-136 (solo: small,
//     droopy); the joke-counter bursts + THE MEME burst ON 566 (burst) + BEAN's late ones 580-604 (lateBean).
//   THE STAMP DUST (the x30 slam 69): a soft round dust puff over the blanket + a few HA letters jumping.
//   THE HEARTS (heartsAt; shot 3): little round pink hearts (heartFx, an ink outline, a shine) floating up between the friends 640-708, an arc
//     of tiny hearts linking BEAN -> PAL -> PIP head to head (link), a little ring + sparkles ON "I" 672 (burst).
//   THE FOLLOW SPARKLE (714) + THE POOF: ONE round LIGHT cloud over the whole sign 770-784 (opaque at 773-775 while board + pole vanish
//     together ON 774 under it), then bursting into FILLED puffs.
// Every fx card sits a little IN FRONT of what it decorates (moved along the camera ray, its on-screen size kept). Rules: nothing pops on one
// frame; no words except the HA letters; nothing in the watermark corner; nothing over a face; no tube / worm / bolt shapes.
// LEAD PLACEHOLDER: agent c BUILDS + tunes every effect.
import { INK, Pen } from "../bridge/toon";
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, LG_PAL, FOLLOW_W, haAt, heartsAt, followAt, blanketPt, k1, cyc } from "./story";
import { signHomeAt, signPoofAt, headAt, headScr, clipAt, Who } from "./cast";
import { camB, ndc, visH } from "./fx_cam";
import { drawSparkle } from "./glyph";
import { camOf, F } from "./cast_tn_kit";

const at = (o: V3, x: number, y: number, z: number): V3 => [o[0] + x, o[1] + y, o[2] + z];
const q8 = (v: number) => Math.round(v * 8);
const cl = (v: number) => Math.max(0, Math.min(1, v));
const sm2 = (x: number) => { const u = cl(x); return u * u * (3 - 2 * u); };
const TAU = Math.PI * 2;
type G = CanvasRenderingContext2D;
const P = LG_PAL;
const hs = (i: number, k: number) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
/** one chunky round "HA" (canvas 512 x 512 about its centre; k = its scale, rot radians) */
const ha = (g: G, k: number, rot: number, fill: string) => {
  if (k < 0.02) return;
  g.save(); g.translate(256, 256); g.rotate(rot); g.scale(k, k);
  g.font = "900 250px 'Inter Display', 'Inter', 'Arial Black', sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.lineWidth = 46; g.strokeStyle = P.haInk; g.strokeText("HA", 0, 10);
  g.fillStyle = fill; g.fillText("HA", 0, 10);
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.ellipse(-90, -50, 40, 14, -0.3, 0, TAU); g.fill();
  g.restore();
};
const heart = (g: G, x: number, y: number, r: number, a: number) => {
  if (a < 0.02) return;
  g.save(); g.globalAlpha *= cl(a); g.translate(x, y); g.scale(r / 30, r / 30);
  const path = () => { g.beginPath(); g.moveTo(0, 22); g.bezierCurveTo(-40, -4, -18, -34, 0, -12); g.bezierCurveTo(18, -34, 40, -4, 0, 22); };
  g.lineWidth = 10; g.strokeStyle = INK; path(); g.stroke(); g.fillStyle = P.heartFx; path(); g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(-12, -10, 6, 4, -0.5, 0, TAU); g.fill();
  g.restore();
};
let OFF: HTMLCanvasElement | null = null;
/** draw fn at full opacity on an offscreen copy, then composite it with alpha a (a fading cloud never shows its inner ink rims) */
const withAlpha = (g: G, a: number, fn: (h: G) => void) => {
  if (a >= 0.99) { fn(g); return; }
  const W = g.canvas.width, H = g.canvas.height;
  if (!OFF) OFF = document.createElement("canvas");
  if (OFF.width !== W || OFF.height !== H) { OFF.width = W; OFF.height = H; }
  const h = OFF.getContext("2d") as G;
  h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, W, H); h.setTransform(g.getTransform());
  fn(h);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = cl(a); g.drawImage(OFF, 0, 0); g.restore();
};
const cloud = (g0: G, puffs: [number, number, number][], fill: string, hi: string, lw: number, a = 1, shade = "#e2d8ef") => {
  if (a < 0.02 || !puffs.length) return;
  if (a < 0.99) { withAlpha(g0, a, (h) => cloud(h, puffs, fill, hi, lw, 1, shade)); return; }
  const g = g0;
  g.save();
  g.fillStyle = INK; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r + lw, 0, TAU); g.fill(); }
  g.fillStyle = shade; for (const [x, y, r] of puffs) { g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); }
  g.fillStyle = fill; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.06, y - r * 0.12, r * 0.92, r * 0.84, 0, 0, TAU); g.fill(); }
  g.fillStyle = hi; for (const [x, y, r] of puffs) { g.beginPath(); g.ellipse(x - r * 0.3, y - r * 0.42, r * 0.34, r * 0.2, -0.4, 0, TAU); g.fill(); }
  g.restore();
};
const puffRing = (cx: number, cy: number, R: number, k: number, n = 8): [number, number, number][] => {
  const out: [number, number, number][] = [[cx, cy, R * 0.45 * k]];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU + 0.3; out.push([cx + Math.cos(a) * R * 0.55 * k, cy + Math.sin(a) * R * 0.4 * k, R * (0.26 + 0.05 * (i % 3)) * k]); }
  return out;
};
/** FILLED round puffs flying out (the poof) */
const burst = (g0: G, cx: number, cy: number, r: number, k: number, n = 7) => {
  if (k <= 0.001 || k >= 0.999) return;
  withAlpha(g0, Math.min(1, 2.5 * (1 - k)), (g) => {
    const P2s: [number, number, number][] = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * TAU + 0.35, d = r * (0.25 + 0.6 * Math.sqrt(k)), q = r * 0.3 * (1 - k) ** 0.8;
      if (q >= 1) P2s.push([cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9, q]);
    }
    g.save();
    g.fillStyle = INK; for (const [x, y, q] of P2s) { g.beginPath(); g.arc(x, y, q + Math.max(2, r * 0.03), 0, TAU); g.fill(); }
    g.fillStyle = "#ece6f4"; for (const [x, y, q] of P2s) { g.beginPath(); g.arc(x, y, q, 0, TAU); g.fill(); }
    g.fillStyle = "#ffffff"; for (const [x, y, q] of P2s) { g.beginPath(); g.arc(x - q * 0.08, y - q * 0.12, q * 0.88, 0, TAU); g.fill(); }
    g.restore();
  });
};

export const fxAt = (id: number, t: number, cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, Cm = camOf(id, F(t), cam).C;
  /** a card at world point Pt moved d metres toward the lens (its on-screen size kept) */
  const card = (key: string, draw: (p: Pen) => void, Pt: V3, w: number, h = w, d = 0, o: { cw?: number; ch?: number; soft?: boolean } = {}) => {
    if (w < 0.004 || h < 0.004) return;
    const v: V3 = [Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2]], L = Math.hypot(v[0], v[1], v[2]) || 1, u = Math.min(d, L * 0.8) / L, s = 1 - u;
    out.push({ key, cw: o.cw ?? 512, ch: o.ch ?? 512, draw, x: Pt[0] + v[0] * u, y: Pt[1] + v[1] * u, z: Pt[2] + v[2] * u, w: w * s, h: h * s, soft: o.soft });
  };
  // ---- THE SCREEN GUARD: an fx item fades (never pops) as it nears a FACE, the hook band (0-78) or the watermark corner ----
  const B = camB(id, Math.max(0, f));
  const faces: Who[] = id === 2 || id === 3 ? ["bean", "pal", "pip", "sciA", "sciB"] : ["bean", "pal", "pip"];
  const heads = faces.map((w) => headScr(id, t, w));
  // (shot 3) SCI B's big "NOT FUNNY" board is guarded like a face: no HA letter ever lands on its words
  const cb = id === 3 ? clipAt(id, t) : null;
  if (cb) { const [nx, ny, d] = ndc(B, cb); heads.push([(nx + 1) * 720, (1 - ny) * 1280, (0.5 / visH(B, d)) * 2560]); }
  const guard = (Pt: V3, size: number, faceK = 1.05) => {
    const [nx, ny, d] = ndc(B, Pt), x = (nx + 1) * 720, y = (1 - ny) * 1280, h = (size / 2 / visH(B, d)) * 2560;
    let k = 1;
    for (const [hx, hy, hr] of heads) { const gap = Math.hypot(x - hx, y - hy) - (hr * faceK + h * 0.8); k *= cl(gap / 40); }
    if (f < 78 && id === 1) k *= cl((y - h - 0.37 * 2560) / 40);
    k *= cl(Math.max(x - h - 600, 140 - (y + h), y - h - 350) / 40);
    return k;
  };
  /** the HA letter world size for a camera distance (readable in the wide shots, never huge in the close ones) */
  const haSize = (Pt: V3) => Math.max(0.13, Math.min(0.3, 0.034 * Math.hypot(Cm[0] - Pt[0], Cm[1] - Pt[1], Cm[2] - Pt[2])));
  const H = haAt(t);
  // ---- THE HA LETTERS over the laughing friends: each rises from just above a head, grows in, wobbles, shrinks away at the top ----
  const haRise = (key: string, head: V3, rate: number, n: number, seed: number, size = 0.16) => {
    if (rate < 0.05) return;
    for (let k = 0; k < n; k++) {
      const ph = ((cyc(f, 1) + k / n + hs(seed, k) * 0.3) % 1 + 1) % 1; // loop-safe (23 rises per loop)
      const s = rate * Math.sin(Math.PI * Math.min(1, ph * 1.1)) ** 0.6;
      if (s < 0.05) continue;
      const sz = haSize(head) * (size / 0.16);
      // under the hook text (shot 1, 0-78) they rise BESIDE the heads (outward), never up into the hook band; otherwise above the heads
      const side = (id === 1 && f < 84 ? 1 - sm2((f - 70) / 14) : id === 4 ? sm2((f - 778) / 20) : 0) * (seed === 1 ? -1 : 1); // THE LOOP: beside the heads again by 798 = frame 0
      const sb = Math.abs(side), sdir = seed === 1 ? -1 : 1;
      const Pb = at(head, sdir * (0.42 + 0.12 * ph + 0.12 * hs(seed, k + 9)), -0.05 + 0.4 * ph, 0.05);
      // (QA fix B9) in shot 1 after the pile they rise only a little (they fade well below THE CLOUD, never land on it)
      const rise = id === 1 && f >= 132 ? 0.22 : 0.5;
      const Pa = at(head, (hs(seed, k + 9) - 0.5) * 0.5 + 0.08 * Math.sin(ph * 5 + k), 0.3 + sz * 0.5 + rise * ph, 0.05);
      const Pt: V3 = [Pa[0] + (Pb[0] - Pa[0]) * sb, Pa[1] + (Pb[1] - Pa[1]) * sb, Pa[2] + (Pb[2] - Pa[2]) * sb];
      const fill = k % 2 ? P.haFill2 : P.haFill, rot = 0.25 * Math.sin(2 * Math.PI * cyc(f, 2) + k * 1.7), sg = s * guard(Pt, sz);
      if (sg < 0.05) continue;
      card(`lgHa|${key}|${k % 2}|${q8(sg)}|${Math.round(rot * 10)}`, (p) => ha(p.g, sg, rot, fill), Pt, sz, sz, 0.05);
    }
  };
  if (H.group > 0.05) for (const who of ["pal", "pip"] as const) haRise(who, headAt(id, t, who), H.group * (1 - H.pile), 3, who === "pal" ? 1 : 2);
  if (H.lateBean > 0.05) haRise("bean", headAt(id, t, "bean"), H.lateBean, 3, 3);
  // ---- THE x30 PILE: ~30 letters stacked into a wobbly mound above PAL + PIP ----
  if (H.pile > 0.02) {
    // a wobbly MOUND built from the BOTTOM up (rows of 8, 7, 6 ... letters) above PAL + PIP, each letter popping in with a little spring
    const hp = headAt(id, t, "pal"), hq = headAt(id, t, "pip"), mid: V3 = [(hp[0] + hq[0]) / 2, Math.max(hp[1], hq[1]), (hp[2] + hq[2]) / 2];
    // (QA fix B3: the x30 stamp sits on the lawn below now, so the whole mound shows; bigger letters)
    const sz = haSize(mid) * 1.35, base = at(mid, 0, 0.3 + sz * 0.5, 0), N = 30, shown = 30 * Math.min(1, H.pile);
    const tumble = f > 132 ? sm2((f - 132) / 14) : 0;
    let i = 0;
    for (let row = 0, cnt = 8; i < N && cnt > 0; row++, cnt--) {
      for (let j = 0; j < cnt && i < N; j++, i++) {
        const born = cl(shown - i), s0 = born <= 0 ? 0 : Math.min(1.12, 1.25 * born) - 0.12 * cl(shown - i - 1);
        if (s0 < 0.04) continue;
        const x = (j - (cnt - 1) / 2) * sz * 0.86 * (1 + 0.04 * Math.sin(f * 0.3 + i)), y = row * sz * 0.66;
        // the tumble: the letters slide DOWN + out off the mound (never up into the sky / onto the cloud) while they shrink away
        const Pt = at(base, x + tumble * (hs(i, 4) - 0.5) * 1.2, y - tumble * (0.3 + 0.5 * hs(i, 5)) * (0.4 + y), 0.06);
        const rot = 0.3 * (hs(i, 6) - 0.5) + 0.06 * Math.sin(f * 0.5 + i), s = s0 * (1 - tumble) * guard(Pt, sz, 1.0);
        if (s < 0.04) continue;
        card(`lgPile|${i % 2}|${q8(s)}|${Math.round(rot * 10)}`, (p) => ha(p.g, s, rot, i % 2 ? P.haFill2 : P.haFill), Pt, sz, sz, 0.06);
      }
    }
  }
  // ---- BEAN's ONE tiny lone "ha" beside his head (droops as it fades) ----
  if (H.solo > 0.02) {
    const droop = f > 124 ? sm2((f - 124) / 12) : 0;
    const hb = headAt(id, t, "bean"), sz = haSize(hb) * 0.6, Pt = at(hb, 0.4, 0.2 - 0.12 * droop, 0.05), s = H.solo * guard(Pt, sz, 0.95);
    if (s > 0.04) card(`lgSolo|${q8(s)}|${q8(droop)}`, (p) => ha(p.g, s, 0.15 + 0.6 * droop, P.haFill), Pt, sz, sz, 0.04);
  }
  // ---- THE BURSTS (the counter pops + THE MEME): a ring of letters jumping out round the friends ----
  if (H.burst > 0.05) {
    const c = at(headAt(id, t, "pal"), 0, 0.42, 0), sz = haSize(c);
    for (let i = 0; i < 7; i++) {
      const a = Math.PI * (0.18 + 0.64 * (i / 6)), d = 0.3 + 0.35 * (1 - H.burst);
      const Pt = at(c, Math.cos(a) * d * 1.5, Math.sin(a) * d * 0.7, 0.05), s = Math.min(1, H.burst * 1.3) * guard(Pt, sz);
      if (s < 0.04) continue;
      card(`lgBurst|${i % 2}|${q8(s)}`, (p) => ha(p.g, s, (i - 3) * 0.15, i % 2 ? P.haFill2 : P.haFill), Pt, sz, sz, 0.05);
    }
  }
  // ---- THE STAMP DUST on the x30 slam (69) ----
  if (id === 1 && f >= 66 && f < 84) { const u = (f - 66) / 18; card(`lgDust|${Math.round(u * 36)}`, (p) => cloud(p.g, puffRing(256, 300, 230, 0.6 + 0.4 * u, 7), "#fff6ea", "#ffffff", 6, 1 - sm2(u)), at(blanketPt(), 0.3, 0.15, 0.6), 1.0, 1.0, 0.1); }
  // ---- THE HEARTS (shot 3) ----
  const Hh = heartsAt(t);
  if (id === 3 && Hh.on > 0.02) {
    const hb = headAt(id, t, "bean"), hp = headAt(id, t, "pal"), hq = headAt(id, t, "pip");
    for (let k = 0; k < 6; k++) {
      const ph = (((f - 640) / 30 + k / 6) % 1 + 1) % 1, src = k % 3 === 0 ? hb : k % 3 === 1 ? hp : hq;
      const Pt = at(src, (hs(k, 2) - 0.5) * 0.3, 0.36 + 0.5 * ph, 0.05), a = Hh.on * Math.sin(Math.PI * ph) * guard(Pt, 0.12, 1.0);
      if (a < 0.03) continue;
      card(`lgHeart|${q8(a)}|${Math.round(ph * 10)}`, (p) => heart(p.g, 256, 256, 160, a), Pt, 0.12, 0.12, 0.04);
    }
    if (Hh.link > 0.02) {
      const arc = (A: V3, B2: V3, n: number, seed: number) => {
        for (let i = 1; i < n; i++) {
          const u = i / n; if (u > Hh.link) continue;
          const Pt: V3 = [A[0] + (B2[0] - A[0]) * u, A[1] + (B2[1] - A[1]) * u + 0.4 + 0.12 * Math.sin(Math.PI * u), A[2] + (B2[2] - A[2]) * u];
          card(`lgLink|${seed}|${i}|${q8(Hh.link)}`, (p) => heart(p.g, 256, 256, 150, 1), Pt, 0.07, 0.07, 0.04);
        }
      };
      arc(hb, hp, 5, 0); arc(hp, hq, 5, 1);
    }
    if (Hh.burst > 0.03) card(`lgHeartBurst|${q8(Hh.burst)}`, (p) => { for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU, r = 150 + 60 * (1 - Hh.burst); heart(p.g, 256 + Math.cos(a) * r, 256 + Math.sin(a) * r * 0.8, 40, Hh.burst); drawSparkle(p.g, 256 + Math.cos(a + 0.4) * r * 1.2, 256 + Math.sin(a + 0.4) * r, 22, Hh.burst, P.sparkGold); } }, at(hp, 0, 0.72, 0), 0.8, 0.8, 0.06);
  }
  // ---- THE FOLLOW SPARKLE + THE SIGN POOF (shot 4): ONE round LIGHT cloud swallowing the whole sign from BEHIND BEAN's body plane ----
  const Fo = followAt(t);
  if (id === 4 && Fo.sparkle > 0.03) { const sh = signHomeAt(id, t); card(`lgSpark|${q8(Fo.sparkle)}`, (p) => { for (let i = 0; i < 6; i++) drawSparkle(p.g, 80 + i * 70, 60 + 30 * (i % 2), 26, Fo.sparkle, "#fff4c8"); }, sh, FOLLOW_W * 1.6, FOLLOW_W * 0.8, 0.05, { cw: 1024, ch: 512 }); }
  // THE POOF: ONE SOLID round CREAM cloud (a big filled core + overlapping filled bumps: never a ring, never a hole, never dark) that is
  // there AT FULL SIZE on 774, the SAME frame board + pole vanish under it; it swells a touch, then shrinks + fades as ONE filled cloud
  if (id === 4 && f >= 774 && f < 786) {
    const C0 = signPoofAt(id, 772 / FPS), D = 2.1; // covers the whole 1.0 m board + the pole (QA fix A6: the bigger board)
    const sw = 1 + 0.06 * sm2((f - 774) / 3), out2 = sm2((f - 777) / 9), k = sw * (1 - 0.55 * out2), a = 1 - out2;
    const puffs: [number, number, number][] = [[256, 262, 128 * k]];
    for (let i = 0; i < 8; i++) { const an = (i / 8) * TAU + 0.2; puffs.push([256 + Math.cos(an) * 104 * k, 262 + Math.sin(an) * 88 * k, (88 + 10 * (i % 2)) * k]); }
    card(`lgPoof|${f}`, (p) => cloud(p.g, puffs, "#fff6e6", "#fffbf2", 9, a, "#f2e4cc"), C0, D, D, 0.07);
  }
  void k1;
  return out;
};
