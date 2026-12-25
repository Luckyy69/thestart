// OWNER: cast. THE PIGEONS: low, broad, square, a short neck, a small flat beak, square little feet. Window cards like the people (pi_kit windowed), posed by story pigsAt / songsAt.
//   GROWN-UPS (crowd, mother): shimmering collar = flat bands of green and purple; a WHITE patch over the beak.
//   THE PARTNER + THE BABIES: a plain grey neck, a PINKISH-GREY patch, a flat yellow tuft. These three clues are drawn from the same lines in every shot: they cannot differ.
//   THE SONGBIRDS: tiny squares with square suitcases that hop along by themselves. Nobody holds anything.
import { Pen, INK, mul, mix } from "../bridge/toon";
import { Place } from "../bridge/cast";
import { P2, rgba, glow, local, thru, rrect, WHITE, UM, windowed, fkey, bbOf, cl01, lerp } from "./pi_kit";
import { CamB, Card } from "./pi_cam";
import { V3, PI_PAL, PigS, SongS, pigsAt, songsAt } from "./story";
import { detHat } from "./pi_head";
const M = (m: number) => m * UM, U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
/** a soft square: half sizes a, b, exponent n */
const sq = (cx: number, cy: number, a: number, b: number, n = 4, k = 72): P2[] => Array.from({ length: k }, (_, i) => { const t = (i / k) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t); return [cx + a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), cy + b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)]; });
/** the same edge with short flat tufts of fluff */
const fluffy = (q: P2[], cx: number, cy: number, h: number, n = 26): P2[] => { if (h < 0.5) return q; const L = q.length, out: P2[] = []; for (let i = 0; i < n; i++) for (const [u, k] of [[0.08, 0], [0.34, 1], [0.72, 1]] as [number, number][]) { const t = ((i + u) / n) * L, a = Math.floor(t) % L, b = (a + 1) % L, w = t - Math.floor(t), x = q[a][0] + (q[b][0] - q[a][0]) * w, y = q[a][1] + (q[b][1] - q[a][1]) * w, l = Math.hypot(x - cx, y - cy) || 1; out.push([x + ((x - cx) / l) * h * k, y + ((y - cy) / l) * h * k]); } return out; };
/** the crowd: six quiet variations of slate */
const TINT: [string, string][] = [["#7d93b8", "#46567f"], ["#8f9fbe", "#515f86"], ["#6f87b4", "#3d4d7c"], ["#8a96b4", "#4d577c"], ["#7f9cba", "#466382"], ["#7788ac", "#434f76"]];
/** three short flat tabs of yellow fluff; (0, 0) = their root, up = -y */
const tuft = (p: Pen, k: number, w = 1) => { for (const [a, h, x] of [[-0.62, 0.062, -0.022], [0.62, 0.062, 0.022], [0, 0.082, 0]] as [number, number, number][]) local(p, M(x * w), M(0.012), a * (0.55 + 0.45 * k), () => { const l = M(h) * (0.3 + 0.7 * k), b = M(0.026) * w; p.poly([[-b * 0.75, 0], [-b, -l * 0.55], [-b * 0.8, -l], [b * 0.8, -l], [b, -l * 0.55], [b * 0.75, 0]], PI_PAL.fluff, 4.6); }); };
const eye = (p: Pen, x: number, y: number, r: number, s: PigS, lidC: string, lash: boolean, sd: number, sx: number) => {
  const lid = cl01(s.lid); if (lid > 0.9) { p.stroke(thru([x - r * 1.0 * sx, y + r * 0.2], [x, y + r * 0.62], [x + r * 1.0 * sx, y + r * 0.2], 12), 8.5); if (lash) for (const q of [0.55, 1]) p.stroke([[x + sd * r * q * 0.95 * sx, y + r * 0.36], [x + sd * r * (q + 0.32) * sx, y + r * 0.56]], 5); return; }
  const E = sq(x, y, r * sx, r * 1.04, 2.7, 48); p.poly(E, WHITE, 0);
  p.clip(E, () => { const q = r * (0.56 - 0.12 * s.eyeK), ex = x + s.look[0] * (r - q) * 0.95 * sx, ey = y + s.look[1] * (r - q) * 0.95; p.dot(ex, ey, q, "#d9742a"); p.dot(ex, ey, q * 0.72, "#1c1433"); p.dot(ex - q * 0.3, ey - q * 0.36, q * 0.32, WHITE); if (lid > 0.03) { const yl = y - r * 1.04 + 2.08 * r * lid; p.poly([[x - r * 1.5, y - r * 1.5], [x + r * 1.5, y - r * 1.5], [x + r * 1.5, yl], [x - r * 1.5, yl]], lidC, 0); p.stroke([[x - r * 1.5, yl], [x + r * 1.5, yl]], 7); } }); p.poly(E, null, 5);
  if (lash) for (const q of [0, 1]) { const an = -0.7 + q * 0.45; p.stroke([[x + sd * Math.cos(an) * r * 1.02 * sx, y + Math.sin(an) * r * 1.04], [x + sd * Math.cos(an) * r * 1.42 * sx, y + Math.sin(an) * r * 1.42 - 2]], 5.5); }
  if (Math.abs(s.brow) > 1) { const b = s.brow, yb = y - r * 1.42 - Math.max(0, b) * 0.8, d = b < 0 ? -b * 0.9 : -b * 0.35; p.stroke([[x - sd * r * 0.7, yb + d], [x + sd * r * 0.75, yb - d * 0.3]], 9.5, rgba(INK, 0.9)); }
};
/** THE PIGEON (feet at 0, 0; units) */
export const drawPigeon = (p: Pen, s: PigS, lt: number) => {
  const g = p.g, o = U(0, 0), child = s.k === "partner" || s.k === "baby", mom = s.k === "mom", F = s.fluff, [b0, b1] = mom ? ["#9a90cc", "#5a4c92"] : child ? ["#8296b6", "#4a5a80"] : TINT[s.v % 6], c0 = F > 0.5 ? mix("#e3d3a4", PI_PAL.fluff, F * 2 - 1) : mix(b0, "#e3d3a4", F * 2), c1 = F > 0.5 ? mix("#a58a78", PI_PAL.fluffDk, F * 2 - 1) : mix(b1, "#a58a78", F * 2), bar = mix(mom ? "#4a3a7a" : PI_PAL.bar, "#c87a22", F), T = M(0.017) * F;
  p.ol = 5; g.save(); g.translate(o[0], o[1]); g.lineJoin = "round"; g.lineCap = "round"; g.rotate(s.lean); g.scale(1 - 0.7 * s.sq, 1 + s.sq); g.translate(0, -M(s.hop) / (1 + s.sq) / s.S);
  // the feet: two flat squares, wide apart
  for (const sd of [-1, 1]) { const x = sd * M(0.125), y = -M(sd < 0 ? s.step[0] : s.step[1]), Q = rrect(x - M(0.068), y - M(0.05), x + M(0.068), y, M(0.016)); p.poly(Q, PI_PAL.foot, 5); }
  const A = 0.29, CY = -M(0.245), body = fluffy(sq(0, CY, M(A), M(0.212), 4.8), 0, CY, T);
  const wing = (sd: number, up: number, reach = 0) => local(p, sd * M(0.262), -M(0.395), sd * (0.07 + 1.25 * up) * (reach ? 0 : 1), () => { const W0 = M(0.075), L = M(0.31), Q0 = rrect(-W0, -M(0.02), W0, L, M(0.035)), Q = fluffy(Q0, 0, L / 2, T * 0.7, 18); p.shadedFill(Q, mix(c0, c1, 0.14), c1, lt, L * 0.8, 0.35); p.clip(Q, () => { if (F < 0.75) for (const y of [0.5, 0.74]) p.poly([[-W0 * 1.3, L * y], [W0 * 1.3, L * y], [W0 * 1.3, L * y + M(0.036)], [-W0 * 1.3, L * y + M(0.036)]], rgba(bar, 1 - F), 0); }); p.poly(Q, null, 5); });
  if (s.wR > 0.3 || s.wL > 0.3) { if (s.reach < 0.02) wing(-1, s.wR); wing(1, s.wL); }
  p.shadedFill(body, c0, c1, lt, M(A), 0.34); p.clip(body, () => {
    glow(p, Math.cos(lt) * M(0.14), CY - M(0.08), M(0.26), mix(c0, WHITE, 0.4), 0.45); p.poly(sq(0, -M(0.09), M(0.2), M(0.1), 4), rgba(mix(c0, WHITE, 0.35), 0.6), 0);
    if (!child) { // THE COLLAR: flat bands of green and purple, a slow shine
      const px = s.yaw * M(0.02), band = (y0: number, y1: number, c: string) => { const q: P2[] = []; for (let i = 0; i <= 14; i++) { const u = (i / 14) * 2 - 1; q.push([u * M(0.33) + px, -M(y0) + M(0.022) * (1 - u * u)]); } for (let i = 14; i >= 0; i--) { const u = (i / 14) * 2 - 1; q.push([u * M(0.33) + px, -M(y1) + M(0.022) * (1 - u * u)]); } p.poly(q, c, 4); };
      band(0.5, 0.405, PI_PAL.purple); band(0.405, 0.352, PI_PAL.green); band(0.352, 0.3, PI_PAL.purple); band(0.3, 0.262, PI_PAL.green); glow(p, Math.cos(lt) * M(0.12) + px * 3, -M(0.34), M(0.1), "#eafff0", 0.5); }
    else if (s.clue[0] > 0.02) glow(p, 0, -M(0.33), M(0.24), "#fff3c0", 0.75 * s.clue[0]);
  }); p.inkRing(body, 6, 6, 0.3);
  if (!(s.wR > 0.3 || s.wL > 0.3)) { if (s.reach < 0.02) wing(-1, s.wR); wing(1, s.wL); }
  if (mom && s.reach > 0.02) { // her wing, broad and flat, over her child's head
    const r = s.reach, an = lerp(0.07, 1.86, r) - 0.2 * s.pat; local(p, -M(0.16), -M(0.385), an, () => { const W0 = M(lerp(0.085, 0.118, r)), Wr = M(0.07), L = M(lerp(0.31, 0.45, r)), k = W0 * 0.6667, st = M(0.045) * r, Q: P2[] = [[-Wr, -M(0.03)], [Wr, -M(0.03)], [W0, L * 0.45], ...thru([W0, L - st - M(0.02)], [W0 - M(0.006), L - st - M(0.004)], [W0 - M(0.02), L - st], 4), [W0 - k, L - st], [W0 - k, L - M(0.012)], [W0 - k - M(0.014), L], [-W0 + k + M(0.014), L], [-W0 + k, L - M(0.012)], [-W0 + k, L - st * 0.7], ...thru([-W0 + M(0.02), L - st * 0.7], [-W0 + M(0.006), L - st * 0.7 - M(0.004)], [-W0, L - st * 0.7 - M(0.02)], 4), [-W0, L * 0.45]]; p.shadedFill(Q, mix(c0, c1, 0.1), c1, lt, L * 0.8, 0.35); p.clip(Q, () => { for (const y of [0.5, 0.68]) p.poly([[-W0 * 1.3, L * y], [W0 * 1.3, L * y], [W0 * 1.3, L * y + M(0.034)], [-W0 * 1.3, L * y + M(0.034)]], bar, 0); }); p.poly(Q, null, 5); }); }
  // THE HEAD: a broad soft block, no neck
  local(p, 0, -M(0.505), s.tilt, () => {
    const a = M(0.218), b = M(0.146), px = s.yaw * M(0.075), H = fluffy(sq(0, 0, a, b, 4.4), 0, 0, T); p.shadedFill(H, c0, c1, lt, a, 0.36); p.clip(H, () => { glow(p, Math.cos(lt) * a * 0.45, -b * 0.6, a * 0.8, mix(c0, WHITE, 0.45), 0.5); }); p.inkRing(H, 6, 6, 0.3);
    if (F > 0.2) for (const sd of [-1, 1]) p.ell(sd * M(0.15) + px * 0.8, M(0.062), M(0.028), M(0.016), rgba("#ff7a5a", 0.6 * F), 0);
    for (const sd of [-1, 1]) { const near = 1 - 0.22 * Math.max(0, -sd * s.yaw * -1) * 0 - 0.2 * Math.max(0, sd * s.yaw); eye(p, sd * M(0.108) + px, -M(0.022), M(0.054 + 0.008 * F) * (1 + 0.2 * s.eyeK), s, mix(mom ? "#c89ae0" : c0, c1, mom ? 0.1 : 0.42), mom, sd, near); }
    // the beak: small, flat, wider than high; over it THE PATCH (white: grown up. Pinkish grey: a young one)
    const bx = px * 1.42, by = M(0.052), wh = s.wh, bw = M(0.05) * (1 - 0.36 * wh), bh = M(0.062) * (1 - 0.1 * wh), dk = child ? "#5b5570" : "#4a4268";
    { const K: P2[] = [[bx - bw, by - bh * 0.2], [bx + bw, by - bh * 0.2], ...thru([bx + bw, by + bh * 0.16], [bx + bw * 0.66, by + bh * 0.66], [bx + bw * 0.3, by + bh], 6), ...thru([bx - bw * 0.3, by + bh], [bx - bw * 0.66, by + bh * 0.66], [bx - bw, by + bh * 0.16], 6)]; p.poly(K, dk, 0); p.clip(K, () => p.poly([[bx - bw * 0.5, by], [bx - bw * 0.1, by], [bx - bw * 0.1, by + bh * 0.5], [bx - bw * 0.34, by + bh * 0.5]], rgba("#b8b0dc", 0.6), 0)); p.poly(K, null, 5); }
    if (wh > 0.4) p.ell(bx, by + bh * 0.62, bw * 0.3, bh * 0.2, "#1c1433", 0); else for (const sd of [-1, 1]) p.stroke(thru([bx + sd * bw * 0.62, by + bh * 0.66], [bx + sd * bw * 0.95, by + bh * 0.6], [bx + sd * bw * 1.2, by + bh * 0.44], 6), 4.6, rgba(INK, 0.85));
    const pw = M(0.05), ph = M(0.042), Q: P2[] = [[bx - pw * 0.62, by - ph], [bx + pw * 0.62, by - ph], ...thru([bx + pw * 0.8, by - ph * 0.9], [bx + pw * 1.12, by - ph * 0.4], [bx + pw * 1.16, by + ph * 0.02], 5), ...thru([bx - pw * 1.16, by + ph * 0.02], [bx - pw * 1.12, by - ph * 0.4], [bx - pw * 0.8, by - ph * 0.9], 5)]; if (s.clue[1] > 0.02) glow(p, bx, by, M(0.15), "#fff3c0", 0.85 * s.clue[1]); p.poly(Q, child ? PI_PAL.pinky : WHITE, 5); for (const sd of [-1, 1]) p.stroke([[bx + sd * pw * 0.36, by - ph * 0.26], [bx + sd * pw * 0.62, by - ph * 0.2]], 4.6, rgba(INK, 0.8));
    // THE TUFT + the hat
    if (child) { const hx = M(0.045) + px * 0.4; if (s.clue[2] > 0.02) glow(p, 0, -b, M(0.2), "#fff3c0", 0.8 * s.clue[2]);
      if (s.hat && s.hat[1] < 0.12) { for (const [q, h, r] of [[-0.029, 0.066, 0.12], [0.029, 0.07, -0.14], [0, 0.086, 0]] as [number, number, number][]) local(p, M(q) + px * 0.9, -b * 0.95, r, () => { const l = M(h), w = M(0.0185); p.poly([[-w * 0.85, 0], [-w, l * 0.6], [-w * 0.7, l], [w * 0.7, l], [w, l * 0.6], [w * 0.85, 0]], PI_PAL.fluff, 4.6); }); }
      else if (s.tuft < 0.3) local(p, 0, -b * 0.98, 1.35, () => tuft(p, 0.5 + s.tuft, 1.1)); else local(p, hx * 0.2, -b * 0.99, 0.05, () => tuft(p, s.tuft * 1.25, 1.5)); }
    if (s.hat) local(p, M(s.hat[0]) + px * 0.35, -b * 0.8 - M(s.hat[1]), s.hat[2] - 0.03, () => detHat(p, M(0.215), lt, s.yaw));
  });
  g.restore();
};
/** her satchel: a square bag that stands beside her on its own */
const satchel = (p: Pen, sq0: number, lt: number) => { const g = p.g, o = U(0, 0); p.ol = 5; g.save(); g.translate(o[0], o[1]); g.lineJoin = "round"; g.scale(1 - 0.6 * sq0, 1 + sq0); p.stroke([[-M(0.055), -M(0.2)], [-M(0.055), -M(0.245)], [M(0.055), -M(0.245)], [M(0.055), -M(0.2)]], 21); p.stroke([[-M(0.055), -M(0.2)], [-M(0.055), -M(0.245)], [M(0.055), -M(0.245)], [M(0.055), -M(0.2)]], 11, "#ff9ac0"); const B = rrect(-M(0.15), -M(0.215), M(0.15), 0, M(0.022)); p.shadedFill(B, "#e03a78", "#8a1a52", lt, M(0.16), 0.35); p.poly(B, null, 5.4); p.poly([[-M(0.15), -M(0.2)], [M(0.15), -M(0.2)], [M(0.15), -M(0.115)], [-M(0.15), -M(0.115)]], "#ff6aa0", 5); p.poly(rrect(-M(0.03), -M(0.14), M(0.03), -M(0.09), M(0.006)), "#ffd23a", 4.6); g.restore(); };
const SC: [string, string, string][] = [["#ffd23a", "#d98a1a", "#fff0a8"], ["#ff7a4a", "#c03a3a", "#ffd0a0"], ["#3fc0e8", "#1f6ac0", "#c8f4ff"], ["#5ad08a", "#1f8a6a", "#d8ffd8"], ["#8a4a2a", "#5a2a20", "#ffd27a"], ["#7a3fc8", "#46207e", "#ffb0d8"], ["#c8324e", "#7a1a3a", "#ffe0a0"]];
const drawSong = (p: Pen, s: SongS, lt: number) => {
  const g = p.g, o = U(0, 0), [c0, c1, c2] = SC[s.c]; p.ol = 5; g.save(); g.translate(o[0], o[1]); g.lineJoin = "round"; g.lineCap = "round"; g.scale(1 - 0.7 * s.sq, 1 + s.sq); g.translate(0, -M(s.hop) / s.S);
  if (s.c >= 4) { const w = [0.085, 0.07, 0.078][s.c - 4], h = [0.12, 0.105, 0.115][s.c - 4], B = rrect(-M(w), -M(h), M(w), 0, M(0.014)); p.stroke([[-M(0.03), -M(h)], [-M(0.03), -M(h + 0.022)], [M(0.03), -M(h + 0.022)], [M(0.03), -M(h)]], 13); p.shadedFill(B, c0, c1, lt, M(w), 0.3); p.clip(B, () => { for (const x of [-0.55, 0.55]) p.poly([[M(w * x - 0.012), -M(h) - 9], [M(w * x + 0.012), -M(h) - 9], [M(w * x + 0.012), 9], [M(w * x - 0.012), 9]], c2, 3.4); }); p.poly(B, null, 5); g.restore(); return; }
  for (const sd of [-1, 1]) p.poly(rrect(sd * M(0.045) - M(0.026), -M(0.026), sd * M(0.045) + M(0.026), 0, M(0.006)), "#ff9a3a", 4.4);
  const B = sq(0, -M(0.125), M(0.118), M(0.106), 4.2); p.shadedFill(B, c0, c1, lt, M(0.12), 0.34); p.clip(B, () => p.poly(sq(0, -M(0.045), M(0.075), M(0.05), 4), rgba(c2, 0.9), 0)); p.inkRing(B, 5.4, 6, 0.3);
  for (const sd of [-1, 1]) { const W = rrect(sd * M(0.112) - M(0.024), -M(0.135), sd * M(0.112) + M(0.024), -M(0.045), M(0.01)); p.poly(W, c1, 4.6); }
  const px = s.yaw * M(0.036); for (const sd of [-1, 1]) { const x = sd * M(0.045) + px, y = -M(0.152), r = M(0.028); if (s.lid > 0.8) { p.stroke(thru([x - r, y], [x, y + r * 0.6], [x + r, y], 8), 6); continue; } p.ell(x, y, r, r * 1.06, WHITE, 4.4); p.dot(x + s.look[0] * r * 0.4, y + s.look[1] * r * 0.4, r * 0.58, "#1c1433"); p.dot(x + s.look[0] * r * 0.4 - r * 0.2, y - r * 0.24, r * 0.2, WHITE); }
  p.poly([[px * 1.5 - M(0.024), -M(0.122)], [px * 1.5 + M(0.024), -M(0.122)], [px * 1.5 + M(0.014), -M(0.1)], [px * 1.5 - M(0.014), -M(0.1)]], "#ff9a3a", 4.4); g.restore();
};
export const birdCards = (out: Place[], B: CamB, C: V3, id: number, f: number, lt: number) => {
  const K0 = (O: V3, S: number): Card => ({ O, S, yaw: Math.atan2(C[0] - O[0], C[2] - O[2]), roll: 0 });
  for (const s of pigsAt(f)) { const hy = s.hat ? s.hat[1] : 0, hx = s.hat ? s.hat[0] : 0, top = Math.max(0.86, 0.86 + hy) + s.hop / s.S, x1 = 0.4 + Math.max(0, hx) + (s.wL > 0.02 ? 0.3 : 0), x0 = -0.4 + Math.min(0, hx) - (s.wR > 0.02 || s.reach > 0.02 ? 0.36 : 0); if (hx > 1.7 || hy > 2.2) s.hat = null;
    windowed(out, B, `pig|${s.key}|${id}|${lt}|${fkey({ ...s, p: 0, key: 0 })}`, K0(s.p, s.S), bbOf([U(x0, -0.05), U(x1, top)], 6), (p) => drawPigeon(p, s, lt), { cap: 2048 });
    if (s.k === "mom" && id !== 11 && id !== 12) { const w = id >= 16 ? 0.19 : 0.44, O: V3 = [s.p[0] + (id >= 16 ? w : -w) * s.S, s.p[1] + s.hop, s.p[2] + 0.14]; windowed(out, B, `pigbag|${id}|${lt}|${fkey({ q: s.sq })}`, K0(O, s.S), bbOf([U(-0.24, -0.03), U(0.24, 0.32)], 6), (p) => satchel(p, s.sq * 0.7, lt), { cap: 1280 }); }
  }
  for (const s of songsAt(f)) windowed(out, B, `pigsong|${id}|${lt}|${fkey({ ...s, p: 0 })}`, K0(s.p, s.S), bbOf([U(-0.2, -0.03), U(0.2, 0.3 + s.hop / s.S)], 5), (p) => drawSong(p, s, lt), { cap: 1280 });
};
