// OWNER: cast. THE SMALL ACTORS of "Crunch", drawn in their own box (height 0..100, y DOWN, the foot at 0, 0): the CHIP (whole / a corner bitten off; dull .. shining gold), the paper BAG, the SOFT CHIP (a sad flat square that
// lies over the edge of the balustrade), the HEDGEHOG, the two singers; and the painted ATLASES of the audience (guests, wigs), the crumbs and the flowers.
import { Pen, INK, mul } from "../bridge/toon";
import { P2, rgba, glow, local, thru, rrect, WHITE, cl01, lerp, alpha, sm } from "./cp_kit";
import { eye, mouth } from "./cp_head";
import { CP_PAL as K, Chip, Flop, Mood, cycSin } from "./story";
import type { Act } from "./cp_act";
const mix = (a: string, b: string, t: number) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16), c = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, "0"); return `#${c(16)}${c(8)}${c(0)}`; };
const lin = (p: Pen, x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const q = p.g.createLinearGradient(x0, y0, x1, y1); s.forEach(([u, c]) => q.addColorStop(u, c)); return q; };
const fill = (p: Pen, q: P2[], c: string | CanvasGradient) => { p.path(q, true); p.g.fillStyle = c; p.g.fill(); };

// ---------------- THE CHIP ----------------
/** its outline: an irregular rounded square with softly waved edges; bite = three clean scallops off its top corner on side sd */
const chipShape = (bite: number, sd: number): P2[] => {
  const q: P2[] = [], N = 96; for (let i = 0; i < N; i++) { const t = (i / N) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 0.42, x = Math.sign(c) * Math.abs(c) ** e, y = Math.sign(s) * Math.abs(s) ** e, w = 1 + 0.028 * Math.sin(5 * t + 0.8) + 0.022 * Math.sin(3 * t + 2) ; q.push([x * 51 * w + 2 * y, -49 + y * 48 * w]); }
  if (!bite) return q; const A: P2 = [sd * 4, -99], B: P2 = [sd * 55, -50], out: P2[] = [], cut: P2[] = []; const side = (p: P2) => (p[0] - A[0]) * (B[1] - A[1]) - (p[1] - A[1]) * (B[0] - A[0]);
  for (let k = 0; k < 3; k++) { const a: P2 = [lerp(A[0], B[0], k / 3), lerp(A[1], B[1], k / 3)], b: P2 = [lerp(A[0], B[0], (k + 1) / 3), lerp(A[1], B[1], (k + 1) / 3)], m: P2 = [(a[0] + b[0]) / 2 - sd * 9.5, (a[1] + b[1]) / 2 + 9.5]; cut.push(...thru(a, m, b, 9)); }
  // walk the outline; replace the part beyond the cut line by the scallops
  const cs = Math.sign(side([sd * 60, -110])), beyond = q.map((p) => side(p) * cs > 0), i0 = q.findIndex((_, i) => !beyond[(i + N - 1) % N] && beyond[i]); let i = i0, done = false; for (let n = 0; n < N; n++, i++) { const j = i % N; if (beyond[j]) { if (!done) { const f = q[(j + N - 1) % N], d0 = Math.hypot(f[0] - A[0], f[1] - A[1]), d1 = Math.hypot(f[0] - B[0], f[1] - B[1]); out.push(...(d0 < d1 ? cut : [...cut].reverse())); done = true; } } else out.push(q[j]); } return out;
};
const face = (p: Pen, x: number, y: number, k: number, o: { lidL: number; lidR: number; look: [number, number]; happy?: number; sqz?: number; m: Parameters<typeof mouth>[1]; mk: number; brow?: number; lidC: string; pupil?: number }) => local(p, x, y, 0, () => {
  for (const sd of [-1, 1]) { p.ell(sd * 62, 34, 17, 10, "rgba(255,90,90,0.5)", 0); local(p, sd * 34, 0, 0, () => eye(p, { wide: 1, happy: o.happy ?? 0, look: o.look, sqz: o.sqz ?? 0, side: -sd }, sd < 0 ? o.lidL : o.lidR, 1, o.lidC, o.pupil ?? 1.12)); if (o.brow !== undefined) { const b = o.brow; p.stroke(thru([sd * 18, -42 - (b < 0 ? b * 0.9 : 0) - Math.max(0, b)], [sd * 34, -47 - Math.max(0, b)], [sd * 52, -40 + (b < 0 ? b * 0.5 : 0) - Math.max(0, b)], 8), 8); } }
  local(p, 0, 42, 0, () => mouth(p, o.m, o.mk));
}, k);
export const drawChip = (p: Pen, c: Chip) => {
  const S = chipShape(c.bite, c.side), g = cl01(c.gold), A = mix("#ecd6a4", "#ffe04a", sm(g / 0.75)), B = mix("#c89a5c", "#ff9a1e", sm(g / 0.75)), D = mix("#9a6c40", "#d8601a", sm(g / 0.75)); p.g.lineJoin = "round";
  if (g > 0.6) glow(p, 0, -48, 92, "#ffe880", 0.6 * (g - 0.6) / 0.4);
  // its thickness: the same shape, a little lower, darker
  fill(p, S.map(([x, y]): P2 => [x + 2.4, y + 3.4]), D); p.path(S.map(([x, y]): P2 => [x + 2.4, y + 3.4]), true); p.g.lineWidth = 5; p.g.strokeStyle = INK; p.g.stroke();
  fill(p, S, lin(p, -40, -98, 34, 0, [[0, mix(A, "#fff2b0", 0.35)], [0.45, A], [1, B]]));
  p.clip(S, () => {
    // soft diagonal waves: light crest, warm valley (a wavy crisp slice)
    for (let k = -2; k <= 3; k++) { const y = -84 + k * 27 + 12, W1 = (o: number) => thru([-62, y + 14 + o], [0, y - 7 + o], [62, y + 2 + o], 16); p.g.lineCap = "round"; p.stroke(W1(0), 9, rgba(mix(A, "#fffbe0", 0.7), 0.6)); p.stroke(W1(11), 8, rgba(D, 0.28)); }
    for (const [x, y, r] of [[-38, -82, 4.5], [-30, -14, 5], [36, -20, 6], [40, -52, 3.5], [-42, -40, 3.4], [8, -10, 3.6], [22, -86, 3.4]]) { p.ell(x, y, r, r * 0.8, rgba(D, 0.55), 0); p.ell(x - 1, y - 1.4, r * 0.55, r * 0.35, rgba("#fff6c0", 0.7), 0); }
    glow(p, 36, -8, 48, D, 0.35); if (g > 0.5) p.ell(-26, -89, 15, 4, rgba(WHITE, 0.9 * (g - 0.5) * 2), 0, 0, 360, -10);
    p.path(S, true); p.g.lineWidth = 7; p.g.strokeStyle = rgba("#fff3b8", 0.35 + 0.4 * g); p.g.stroke();
  });
  p.path(S, true); p.g.lineWidth = 4.6; p.g.strokeStyle = INK; p.g.stroke();
  if (c.bite) p.clip(S, () => { const s = c.side; p.g.lineCap = "round"; p.stroke([[s * 0, -92], [s * 48, -46]], 4, rgba("#fff6cc", 0.9)); });
  const F = c.face, L: [number, number] = [c.look[0], c.look[1]], lid = mix("#d8b070", "#f0a030", g), X = c.bite ? -c.side * 9 : 0, Y = c.bite ? -40 : -52; if (F === "none") return;
  const o = { lidL: 0, lidR: 0, look: L, lidC: lid, m: "smile" as Parameters<typeof mouth>[1], mk: 0.8 };
  face(p, X, Y, 0.47, F === "brave" ? { ...o, m: "grin", mk: 0.6, brow: 5 } : F === "dizzy" ? { ...o, sqz: 1, m: "wobble" } : F === "smug" ? { ...o, lidL: 0.32, lidR: 0.32, m: "half", mk: 1, brow: 3 } : F === "sleepy" ? { ...o, lidL: 0.52, lidR: 0.52, m: "flat", mk: 0.4 } : F === "wow" ? { ...o, m: "o", mk: 0.7, brow: 11, pupil: 1.3 } : { ...o, lidL: 0.15, lidR: 0.15 });
};

// ---------------- THE BAG (a low, wide, flat square paper bag; its open top shows chips) ----------------
export const drawBag = (p: Pen) => {
  const back: P2[] = [[-58, -100], ...[-44, -30, -16, -2, 12, 26, 40].flatMap((x, i): P2[] => [[x - 7, i % 2 ? -106 : -112], [x + 7, i % 2 ? -106 : -112]]), [58, -100], [58, -86], [-58, -86]];
  p.poly(back, K.bagDk, 4.4);
  for (const [x, y, r, s] of [[-34, -78, -0.25, 0.42], [2, -84, 0.12, 0.46], [36, -78, 0.3, 0.4]]) local(p, x, y, r, () => drawChip(p, { key: "", p: [0, 0, 0], s: 1, rot: 0, sq: 0, bite: 0, side: 1, gold: 0.7, face: "none", look: [0, 0] }), s);
  const F: P2[] = [[-62, -88], ...[-46, -30, -14, 2, 18, 34, 48].flatMap((x): P2[] => [[x - 8, -84], [x, -90]]), [62, -86], [64, 0], [-64, 0]];
  fill(p, F, lin(p, -60, -80, 60, 0, [[0, "#fff6dc"], [0.6, K.bagA], [1, "#eab878"]])); p.clip(F, () => { for (let i = 0; i < 5; i++) if (i !== 2) p.poly([[-62 + i * 26, -95], [-49 + i * 26, -95], [-49 + i * 26, 2], [-62 + i * 26, 2]], rgba(K.bagB, 0.95), 0); p.poly([[44, -95], [70, -95], [70, 4], [54, 4]], rgba("#a04a2a", 0.22), 0); p.poly([[-70, -20], [70, -8], [70, 4], [-70, 4]], rgba("#a04a2a", 0.16), 0); });
  p.poly(rrect(-34, -70, 34, -16, 7), "#ffd23a", 4.4); local(p, 0, -23, 0.1, () => drawChip(p, { key: "", p: [0, 0, 0], s: 1, rot: 0, sq: 0, bite: 0, side: 1, gold: 1, face: "none", look: [0, 0] }), 0.4); p.poly(F, null, 4.8);
};

// ---------------- THE SOFT CHIP (box width 100; 0, 0 = the middle of its fold on the edge) ----------------
/** a flat wide square cloth: a strip of it lies on top (above y = 0), its broad square front hangs over the one clean edge. drape 0 = in the air: a floppy square whose corners trail */
export const drawFlop = (p: Pen, c: Flop) => {
  const d = c.drape, H = 46 + 7 * c.sag, up = -24, sw = c.sway * 16, tr = (1 - d) * 8, wv = (u: number, a: number) => a * Math.sin(u * 7 + 1.2);
  const bot = (x: number) => H + wv(x / 50, 2.6) - tr * Math.abs(x / 50) ** 2 * 1.6, L0: P2[] = [], R0: P2[] = []; for (let i = 0; i <= 8; i++) { const v = i / 8, y = lerp(up - tr * 0.5, bot(50), v), inn = Math.sin(v * Math.PI) * 2.4; R0.push([lerp(46, 51, v) - inn + sw * v * v, y]); L0.push([-lerp(46, 51, v) + inn + sw * v * v, lerp(up - tr * 0.5, bot(-50), v)]); }
  const S: P2[] = [...Array.from({ length: 15 }, (_, i): P2 => { const x = -46 + (92 * i) / 14; return [x, up - tr * (Math.abs(x / 50) ** 2 - 0.5) + wv(x / 40, 1.2)]; }), ...R0.slice(1), ...Array.from({ length: 19 }, (_, i): P2 => { const x = 50 - (100 * i) / 18; return [x + sw, bot(x)]; }).slice(1, -1), ...L0.slice(1).reverse()];
  p.g.lineJoin = "round"; if (d > 0.5) { p.g.save(); p.g.filter = "blur(3px)"; fill(p, S.map(([x, y]): P2 => [x + 3, y > 0 ? y + 5 : y + 2]), rgba("#30102a", 0.5)); p.g.restore(); }
  fill(p, S.map(([x, y]): P2 => [x + 1.4, y + 2.6]), K.softDk); p.path(S.map(([x, y]): P2 => [x + 1.4, y + 2.6]), true); p.g.lineWidth = 4.4; p.g.strokeStyle = INK; p.g.stroke();
  fill(p, S, lin(p, -20, up, 20, H, [[0, "#f2ecc0"], [0.3, K.soft], [1, "#bfb578"]]));
  p.clip(S, () => {
    if (d > 0.3) { p.poly([[-60, up - 9], [60, up - 9], [60, -1], [-60, -1]], rgba("#fff8dc", 0.42 * d), 0); p.g.lineCap = "round"; p.stroke([[-60, 1.5], [60, 1.5]], 4, rgba("#8a7c44", 0.4 * d)); }
    for (const [x, y, r] of [[-36, 10, 3.6], [34, 34, 4.4], [-24, 43, 3], [40, 8, 2.6], [-40, 32, 2.4], [10, -14, 3], [-20, -16, 2.4]]) p.ell(x, y, r, r * 0.8, rgba("#8f8248", 0.5), 0);
    // the soggy sheen: tired folds
    p.g.lineCap = "round"; for (const [x, k] of [[-45, 1], [45, -1]]) p.stroke(thru([x, 4], [x + k * 2.5, 22], [x + k * 1 + sw * 0.6, H - 6], 10), 4.6, rgba("#9a8e54", 0.45)); p.ell(-27, 8, 9, 2.4, rgba(WHITE, 0.75), 0);
  });
  p.path(S, true); p.g.lineWidth = 4.2; p.g.strokeStyle = INK; p.g.stroke();
  local(p, sw * 0.4, 18 + 1.5 * c.sag, 0, () => face(p, 0, 0, 0.36, { lidL: c.lid, lidR: c.lid, look: c.look, m: "frown", mk: 1, brow: 6, lidC: "#cfc58a" }));
};

// ---------------- THE HEDGEHOG (box height 100) ----------------
export type HogS = { o: Act; f: number };
/** its spines: flat pointed triangles (broad at the root, a clear tip), rows round the back dome */
const spines = (p: Pen, cx: number, cy: number, rx: number, ry: number, fl: number, hl: number, a0: number, a1: number, rows: number) => {
  const g = p.g; g.lineCap = "round"; for (let r = 0; r < rows; r++) { const n = Math.round(lerp(23, 13, r / Math.max(1, rows - 1))), k0 = lerp(0.92, 0.46, r / Math.max(1, rows - 1)), L = 0.13 + 0.2 * fl; const it: [P2, P2, number][] = [];
    for (let i = 0; i < n; i++) { const u = (i + (r % 2 ? 0.5 : 0.1)) / n, a = lerp(a0, a1, u), j = 0.06 * Math.sin(i * 7.3 + r * 3), c = Math.cos(a), s = Math.sin(a), k1 = k0 + L + j * 0.7; it.push([[cx + c * rx * (k0 - 0.1), cy + s * ry * (k0 - 0.1)], [cx + c * rx * k1 + hl * 14 * (k1 - 0.3), cy + s * ry * k1 + (fl < 0.4 ? 1.5 : 0)], i]); }
    const tri = (A: P2, B: P2, w: number, u: number): P2[] => { const dx = B[0] - A[0], dy = B[1] - A[1], l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * w, ny = (dx / l) * w; return [[lerp(A[0], B[0], u) + nx * (1 - u), lerp(A[1], B[1], u) + ny * (1 - u)], B, [lerp(A[0], B[0], u) - nx * (1 - u), lerp(A[1], B[1], u) - ny * (1 - u)]]; };
    const w = lerp(8.4, 8, r / Math.max(1, rows - 1)); for (const [A, B, i] of it) { const T0 = tri(A, B, w, 0); p.poly(T0, i % 2 ? "#8a4c3a" : "#a35f42", 4); p.poly(tri(A, B, w * 0.8, 0.62), "#efb676", 0); } }
};
export const drawHog = (p: Pen, s: HogS, rim: string) => {
  const o = s.o, g = p.g, fl = cl01(o.fluff / 1.3) * 1.25, br = 0.8 * cycSin(s.f, 1, 0.3), bw = o.bow, T = o.turn; g.lineJoin = "round"; g.lineCap = "round"; p.ol = 4.4;
  if (o.curl > 0.55) {              // A BALL: only two eyes look out of the brush
    const k = o.curl, R = 45 * (0.9 + 0.1 * k); for (const sd of [-1, 1]) p.ell(sd * 19, -3, 13, 5, "#2a2440", 4); const cy = -R * 0.86; p.ell(0, cy, R * 0.98, R * 0.84, K.hogDk, 5); spines(p, 0, cy, R * 1.02, R * 0.9, 0.55, o.hl, -Math.PI, Math.PI, 3);
    const E = rrect(-29, cy - 7, 29, cy + 17, 12); p.poly(E, "#2a1626", 4.4); p.clip(E, () => { p.ell(0, cy + 16, 34, 12, rgba(K.hogFace, 0.35), 0); }); for (const sd of [-1, 1]) local(p, sd * 13, cy + 5, 0, () => eye(p, { wide: 1, happy: 0, look: [o.look[0], o.look[1]], side: -sd }, Math.max(o.lidL, 0.25), 1, "#c99a70", 1.1), 0.36); return;
  }
  const curl = o.curl, hy = -57 + br + 17 * bw - 4 * o.shrug * 20, hx = 2.2 * T + 40 * o.lean, lift = -o.neck;  void lift;
  // the broad brush of its back (behind everything)
  const by = -47 + br * 0.6 + 7 * bw; p.ell(0, by, 45, 42, K.hogDk, 5); spines(p, 0, by, 47, 45, fl, o.hl, -Math.PI * 1.12, Math.PI * 0.12, 3);
  // the body: a wide tailcoat in midnight blue, a plain cream front, raspberry lapels
  const BD: P2[] = [...thru([-31, -31], [-40, -18], [-34, -5], 10), ...thru([-34, -5], [0, -2], [34, -5], 10).slice(1), ...thru([34, -5], [40, -18], [31, -31], 10).slice(1), ...thru([31, -31], [0, -46], [-31, -31], 14).slice(1)]; p.shadedFill(BD, K.tail, K.tailDk, -2.3, 34, 0.35);
  p.clip(BD, () => { const V: P2[] = [[-13 + T * 3, -50], [13 + T * 3, -50], [17 + T * 3, 0], [-17 + T * 3, 0]]; p.poly(V, "#fff0d4", 4); glow(p, T * 3 - 4, -20, 16, WHITE, 0.6); for (const sd of [-1, 1]) p.poly([[T * 3 + sd * 12, -50], [T * 3 + sd * 27, -44], [T * 3 + sd * 25, -25], [T * 3 + sd * 14.5, -14]], "#d02a58", 4); g.lineWidth = 3; }); p.poly(BD, null, 4.6);
  // flat shoes
  for (const sd of [-1, 1]) { p.ell(sd * 15, -3, 15, 5, "#2a2440", 4.2); p.ell(sd * 15 - 4, -6, 5, 1.6, rgba("#a8b4ff", 0.7), 0); }
  // two very short sleeves at its sides
  for (const sd of [-1, 1]) { const u = 3 * Math.max(0, fl - 0.4) + 6 * o.shrug * 10, x = sd * (35 + 0.6 * u), q: P2[] = [[sd * 30, -31], [x, -20 - u], [x - sd * 1, -15 - u]]; p.stroke(q, 17); p.stroke(q, 11.6, "#33377a"); p.stroke([[x - sd * 1, -16 - u], [x - sd * 0.5, -13.4 - u]], 13.6); p.stroke([[x - sd * 1, -16 - u], [x - sd * 0.5, -13.4 - u]], 9, "#fff0d4"); p.ell(x - sd * 0.8, -9.4 - u, 7, 6.2, K.hogFace, 4.2); }
  // the bow tie: one flat square
  local(p, hx * 0.6 + T * 3, -34 + 4 * bw, 0.5 * o.tilt, () => { p.poly(rrect(-15, -6.4, 15, 6.4, 3), "#ffc23a", 4.2); p.poly(rrect(-4.4, -5.6, 4.4, 5.6, 2), "#e8862a", 3.6); });
  // THE HEAD: a wide soft face, a brush of a fringe
  local(p, hx, hy, o.tilt + 0.35 * o.lean, () => {
    const hd = Array.from({ length: 60 }, (_, i): P2 => { const t = (i / 60) * Math.PI * 2, c = Math.cos(t), s2 = Math.sin(t), ch = 1 + 0.12 * o.cheek * Math.exp(-(((s2 - 0.35) / 0.35) ** 2)); return [c * 39 * ch, s2 * (s2 > 0 ? 25 : 27)]; });
    for (const sd of [-1, 1]) { p.ell(sd * 33 + T * 5, -19, 9, 8, "#c98a66", 4.4); p.ell(sd * 33 + T * 5, -18, 4.6, 4, "#ffb0a0", 0); }
    p.shadedFill(hd, mix(K.hogFace, "#d8e49a", 0.6 * o.sick), mix("#e8b48c", "#a8b860", 0.6 * o.sick), -2.3, 38, 0.3); p.clip(hd, () => { for (const sd of [-1, 1]) glow(p, sd * 27 + T * 9, 8, 13 + 5 * o.cheek, "#ff5a70", (0.45 + 0.35 * o.blush) * (1 - 0.7 * o.sick)); g.lineWidth = 6; p.path(hd, true); g.strokeStyle = rgba(rim, 0.5); g.stroke(); }); p.poly(hd, null, 4.8);
    // the fringe: one cap with a zigzag edge over the brow
    { const n = 7, Z: P2[] = []; for (let i = 0; i <= 2 * n; i++) { const u = i / n - 1, tip = i % 2 === 1; Z.push([u * 38 + T * 2 * (1 - u * u) + (tip ? o.hl * 5 : 0), (tip ? -13.5 : -21.5) - 2.5 * fl + 11 * u * u]); } for (let i = 0; i <= 14; i++) { const a = -0.34 - (i / 14) * (Math.PI - 0.68); Z.push([Math.cos(a) * 41, Math.sin(a) * 30]); } p.poly(Z, "#8a4c3a", 4.4);
      p.clip(Z, () => { for (let i = 0; i < n; i++) { const u = (2 * i + 1) / n - 1, x = u * 38, y = -16 - 2.5 * fl + 11 * u * u; p.poly([[x * 0.9 - 2.6, y - 13], [x * 0.9 + 2.6, y - 13], [x + T * 2 + o.hl * 5, y]], "#c07a50", 0); } }); }
    const ex = T * 11, ek = 0.44 * (1 + 0.2 * Math.min(1, o.eyeK)); for (const sd of [-1, 1]) { const x = ex + sd * 15.5; local(p, x, -4 + 3 * bw, 0, () => eye(p, { wide: 1, happy: o.happy, look: [o.look[0], Math.max(-1, Math.min(1, o.look[1]))], sqz: o.sqz, side: -sd }, Math.max(sd < 0 ? o.lidL : o.lidR, 0), 1, "#e0a878", o.pupil * 1.05), ek * (1 - 0.1 * T * sd), ek); }
    // the brows (its whole opinion)
    for (const sd of [-1, 1]) { const b = o.brow * 0.42, cr = o.brow < 0 ? -o.brow * 0.5 : 0, w = o.worry * 0.4, x = ex + sd * 15.5, y = -19 - Math.max(0, b) - 3 * o.eyeK; p.stroke(thru([x - sd * 8, y + cr - w], [x, y - 2], [x + sd * 9.5, y + 1.5 + w * 0.5 - cr * 0.3], 8), 6.6, INK); }
    // THE MONOCLE: a gold ring on its right eye (screen-right); it jumps off in a shock
    { const m = o.mono, x = ex + 15.5 + 9 * m, y = -4 - 34 * Math.sin(Math.min(1, m) * 1.57); local(p, x, y, 0.7 * m, () => { const R = 13.6 * (1 + 0.1 * o.eyeK); g.fillStyle = "rgba(200,240,255,0.22)"; g.beginPath(); g.arc(0, 0, R, 0, 7); g.fill(); g.lineWidth = 6.4; g.strokeStyle = INK; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); g.lineWidth = 3.2; g.strokeStyle = "#ffcf3a"; g.beginPath(); g.arc(0, 0, R, 0, 7); g.stroke(); p.stroke(thru([-R * 0.5, -R * 0.1], [-R * 0.42, -R * 0.45], [-R * 0.05, -R * 0.55], 5), 2.4, rgba(WHITE, 0.9)); }); }
    p.ell(T * 14, 6.5 + 2 * bw, 5.4, 4.4, "#2a1626", 3.6); p.ell(T * 14 - 1.6, 5 + 2 * bw, 1.7, 1.2, rgba(WHITE, 0.9), 0);
    local(p, T * 12, 14.5 + 2 * bw, 0, () => mouth(p, o.mouth, o.mk), 0.4);
  }, 1, 1 - 0.12 * bw); void curl; void alpha;
};

// ---------------- THE SINGERS (box height 100, very wide) ----------------
export type SingS = { eye: number; o: number; hat: number; look: number; rot: number };
export const drawSinger = (p: Pen, i: number, s: SingS) => {
  const g = p.g; g.lineJoin = "round"; p.ol = 4; const C = i ? ["#e85a2a", "#9c2a2a", "#ffd23a"] : ["#f04a9a", "#8c2080", "#ffe08a"];
  // one wide square-shouldered gown / cloak that reaches the floor
  const B: P2[] = [[-24, -58], ...thru([-24, -58], [-50, -44], [-56, -2], 10), [56, -2], ...thru([56, -2], [50, -44], [24, -58], 10)]; p.shadedFill(B, C[0], C[1], -2.3, 50, 0.3); p.clip(B, () => { for (let k = 0; k < 4; k++) p.poly([[-62, -11 - k * 13], [62, -11 - k * 13], [62, -6 - k * 13], [-62, -6 - k * 13]], rgba(C[2], k ? 0.55 : 1), 0); }); p.poly(B, null, 4.4); p.poly(rrect(-26, -62, 26, -51, 4), C[2], 4);
  local(p, 0, -70, s.rot, () => {
    if (!i) p.poly([...thru([-24, -14], [-38, 4], [-31, 17], 8), [31, 17], ...thru([31, 17], [38, 4], [24, -14], 8)], "#ffcf3a", 4); p.poly(rrect(-24, -20, 24, 16, 15), i ? "#f0b48a" : "#ffd6b4", 4.2); for (const sd of [-1, 1]) p.ell(sd * 15, 5, 6, 3.6, "rgba(255,80,110,0.6)", 0);
    if (!i) p.poly([[-25, -8], ...thru([-24, -20], [0, -31], [24, -20], 8), [25, -8], ...thru([20, -12], [0, -19], [-20, -12], 8)], "#ffcf3a", 4); else p.poly([[-24, -12], ...thru([-23, -21], [0, -28], [23, -21], 8), [24, -12], [0, -16]], "#5a2f22", 4);
    for (const sd of [-1, 1]) if (s.eye < 0.5) p.stroke(thru([sd * 10 - 6, -3], [sd * 10, 2], [sd * 10 + 6, -3], 6), 3.6); else { p.ell(sd * 10, -3, 7, 7.6, WHITE, 3.4); p.dot(sd * 10 + 3 * s.look, -2, 3, INK); }
    if (i) p.poly([...thru([0, 3], [-10, 1], [-19, 8], 6), ...thru([-19, 8], [-8, 10], [0, 7.5], 6), ...thru([0, 7.5], [8, 10], [19, 8], 6), ...thru([19, 8], [10, 1], [0, 3], 6)], "#5a2f22", 3); p.ell(0, i ? 12 : 9, 2.6 + 2.4 * s.o, 2 + 2.6 * s.o, "#6a1a30", 3);
    local(p, 0, -24 - 70 * s.hat, 1.1 * s.hat, () => { if (!i) p.poly([[-19, 2], [-21, -13], [-12, -7], [-7, -15], [7, -15], [12, -7], [21, -13], [19, 2]], "#ffd23a", 4); else { p.poly(rrect(-27, -3, 27, 4, 3), "#2f58d8", 4); p.poly(rrect(-19, -15, 19, -1, 4), "#2f58d8", 4); p.poly(rrect(-19, -6, 19, -1, 1), "#ffd23a", 0); } });
  });
};

// ================================================================ THE AUDIENCE (atlases) ================================================================
export const MOODS: Mood[] = ["dream", "back", "shock", "angry", "yuck", "happy", "awe"];
/** [skin, coat, coat dark, collar, wig, wig light] */
const GS: [string, string, string, string, string, string][] = [
  ["#ffd6b4", "#7a3fd0", "#48209a", "#ffe9c8", "#fff4e0", "#ffffff"], ["#c4825a", "#17a8a0", "#0a5a60", "#ffd23c", "#ff86b8", "#ffc0dc"], ["#f0c0a0", "#2f58d8", "#1a2f88", "#ffffff", "#e8a83a", "#ffd878"], ["#96603e", "#f0a02a", "#b0601a", "#fff0d4", "#e8e4ff", "#ffffff"],
  ["#ffe0c4", "#2f9a5a", "#145a3a", "#ffe08a", "#d8482a", "#ff8a5a"], ["#dba07a", "#e8508a", "#94205a", "#ffffff", "#8a8ad8", "#c0c4ff"], ["#ffcfa8", "#1f86c8", "#124a80", "#ffe9c8", "#3a2a50", "#7a62a0"], ["#b8764e", "#e86a2a", "#9c3420", "#fff0d4", "#ffe9b0", "#fffbe0"],
];
export const drawGuest = (g: CanvasRenderingContext2D, v: number, m: Mood) => {
  const p = new Pen(g), [sk, c, cd, col] = GS[v], x = 128, y = 124; g.lineJoin = "round"; g.lineCap = "round"; p.ol = 7;
  const B: P2[] = [[14, 262], ...thru([20, 236], [36, 196], [82, 186], 10), ...thru([174, 186], [220, 196], [236, 236], 10), [242, 262]]; p.poly(B, c, 7); p.clip(B, () => { p.poly([[150, 170], [260, 170], [260, 270], [196, 270]], rgba(cd, 0.75), 0); glow(p, 60, 200, 46, "#fff2d0", 0.4); if (m !== "back") p.poly(rrect(x - 26, 180, x + 26, 220, 7), v % 2 ? "#ffd23a" : "#e8344a", 6); }); p.poly(B, null, 7);
  p.ell(x, 186, 30, 13, col, 6); for (const sd of [-1, 1]) p.ell(x + sd * 57, y + 6, 11, 14, sk, 6); const H = rrect(x - 57, y - 54, x + 57, y + 54, 47, 10); p.shadedFill(H, m === "yuck" ? mix(sk, "#a8c86a", 0.45) : sk, mul(sk, [0.86, 0.7, 0.74]), -2.3, 56, 0.3); p.poly(H, null, 7); if (m === "back") return;
  for (const sd of [-1, 1]) { p.ell(x + sd * 37, y + 20, 13, 8, "rgba(255,70,100,0.55)", 0); const X = x + sd * 23, Y = y - 4;
    if (m === "dream") p.stroke(thru([X - 13, Y], [X, Y + 10], [X + 13, Y], 8), 7); else if (m === "happy") p.stroke(thru([X - 13, Y + 6], [X, Y - 8], [X + 13, Y + 6], 8), 7.5); else if (m === "yuck") p.stroke([[X + sd * 12, Y - 11], [X - sd * 11, Y], [X + sd * 12, Y + 11]], 7.5);
    else { const r = m === "shock" ? 19 : m === "awe" ? 17 : 15.5; p.ell(X, Y, r, r * 1.1, "#ffffff", 6); p.dot(X + (m === "angry" ? 2 : 0), Y + (m === "awe" ? -3 : 1), m === "shock" ? 5.5 : m === "awe" ? 9 : 7.5, INK); if (m === "awe") p.dot(X - 3, Y - 7, 3.4, WHITE); }
    if (m === "angry") p.stroke([[X - sd * 13, Y - 15], [X + sd * 15, Y - 29]], 9); else if (m === "shock" || m === "awe") p.stroke(thru([X - 11, Y - 31], [X, Y - 36], [X + 11, Y - 31], 6), 7); }
  p.ell(x, y + 14, 8, 6.4, mul(sk, [1, 0.68, 0.62]), 5); const mt = (q: P2[]) => p.stroke(q, 7);
  if (m === "shock") p.ell(x, y + 36, 8, 9.5, "#5a1a30", 5.5); else if (m === "awe") p.ell(x, y + 35, 5.5, 6, "#5a1a30", 5); else if (m === "angry") mt(thru([x - 16, y + 41], [x, y + 31], [x + 16, y + 41], 8)); else if (m === "yuck") mt([[-22, 38], [-11, 31], [0, 39], [11, 31], [22, 38]].map(([a, b]): P2 => [x + a, y + b])); else if (m === "happy") mt(thru([x - 24, y + 28], [x, y + 46], [x + 24, y + 28], 10)); else mt(thru([x - 10, y + 34], [x, y + 38], [x + 10, y + 34], 6));
  if (v === 2 || v === 6) p.poly([...thru([x, y + 22], [x - 16, y + 17], [x - 34, y + 28], 6), ...thru([x - 34, y + 28], [x - 14, y + 33], [x, y + 28], 6), ...thru([x, y + 28], [x + 14, y + 33], [x + 34, y + 28], 6), ...thru([x + 34, y + 28], [x + 16, y + 17], [x, y + 22], 6)], GS[v][4], 5);
};
/** the wig / hat of variant v (its own 256 x 256 card, registered on the head: centre 128, 124 + 66 so there is room above); back = seen from behind */
export const drawWig = (g: CanvasRenderingContext2D, v: number, back: boolean) => {
  const p = new Pen(g), [, , , , w, hi] = GS[v], x = 128, y = 190; g.lineJoin = "round"; p.ol = 7; const wd = mul(w, [0.72, 0.62, 0.78]);
  const puff = (list: [number, number, number][]) => { for (const [a, b, r] of list) p.ell(x + a, y + b, r + 3.5, r + 3.5, INK, 0); for (const [a, b, r] of list) { p.ell(x + a, y + b, r, r, w, 0); glow(p, x + a + r * 0.3, y + b + r * 0.5, r, wd, 0.6); p.ell(x + a - r * 0.25, y + b - r * 0.35, r * 0.5, r * 0.32, hi, 0); } };
  if (back) { const q = rrect(x - 62, y - 62, x + 62, y + 46, 48, 10); p.shadedFill(q, w, wd, -2.3, 60, 0.3); p.poly(q, null, 7); }
  const cap = () => { const q: P2[] = [...thru([x - 63, y + 8], [x - 66, y - 62], [x, y - 68], 12), ...thru([x, y - 68], [x + 66, y - 62], [x + 63, y + 8], 12), ...(back ? [] : thru([x + 48, y - 20], [x, y - 44], [x - 48, y - 20], 10))]; p.shadedFill(q, w, wd, -2.3, 60, 0.3); p.poly(q, null, 7); };
  if (v === 0 || v === 3) { puff([[-66, 6, 21], [66, 6, 21], [-70, -26, 23], [70, -26, 23], [-50, -58, 27], [50, -58, 27], [-20, -78, 30], [22, -78, 30]]); cap(); puff([[-40, -34, 15], [-14, -46, 17], [15, -46, 17], [41, -34, 15]]); }
  else if (v === 1) { puff([[-64, -10, 22], [64, -10, 22], [-58, -46, 28], [58, -46, 28], [-28, -78, 32], [28, -78, 32], [0, -88, 32]]); cap(); p.poly(rrect(x - 34, y - 74, x + 34, y - 50, 7), "#ffd23a", 6); }
  else if (v === 4) { puff([[-62, 2, 20], [62, 2, 20]]); cap(); const c = "#3a48c8"; p.ell(x, y - 48, 104, 24, "#22308c", 7); p.ell(x, y - 54, 104, 22, c, 7); p.poly([...thru([x - 52, y - 58], [x - 48, y - 98], [x, y - 100], 8), ...thru([x, y - 100], [x + 48, y - 98], [x + 52, y - 58], 8)], c, 7); p.poly([[x - 53, y - 72], [x + 53, y - 72], [x + 54, y - 56], [x - 54, y - 56]], "#ffd23a", 6); for (const [a, b, r] of [[40, -84, 20], [66, -92, 18], [88, -82, 15]]) p.ell(x + a, y + b, r, r * 0.86, "#ff86b8", 6); }
  else if (v === 5) { puff([[-62, 0, 18], [62, 0, 18]]); cap(); const c = "#e8a02a"; p.poly([...thru([x - 74, y - 34], [x - 92, y - 92], [x - 10, y - 98], 10), ...thru([x - 10, y - 98], [x + 92, y - 96], [x + 74, y - 34], 10), ...thru([x + 74, y - 34], [x, y - 54], [x - 74, y - 34], 10)], c, 7); p.poly(rrect(x - 20, y - 78, x + 20, y - 46, 6), "#e8344a", 6); for (const [a, b, r] of [[-60, -98, 17], [-36, -110, 19]]) p.ell(x + a, y + b, r, r * 0.86, "#7ff0d0", 6); }
  else if (v === 2) { cap(); p.poly(rrect(x - 92, y - 60, x + 92, y - 44, 8), "#3a2a50", 7); p.poly(rrect(x - 60, y - 104, x + 60, y - 52, 8), "#3a2a50", 7); p.poly(rrect(x - 60, y - 72, x + 60, y - 56, 2), "#e8344a", 5); }
  else if (v === 6) { cap(); puff([[-46, -52, 20], [46, -52, 20], [0, -64, 22]]); p.poly(rrect(x - 50, y - 84, x + 50, y - 62, 8), "#ffd23a", 6); for (const a of [-30, 0, 30]) p.poly(rrect(x + a - 9, y - 80, x + a + 9, y - 66, 3), a ? "#e8344a" : "#17c4c0", 4); }
  else { puff([[-72, 20, 19], [72, 20, 19], [-76, -10, 21], [76, -10, 21], [-64, -42, 23], [64, -42, 23], [-36, -66, 25], [36, -66, 25], [0, -76, 26]]); cap(); puff([[-30, -40, 14], [0, -48, 15], [30, -40, 14]]); }
};
/** a square golden crumb (128 x 128 cell) */
export const drawCrumb = (g: CanvasRenderingContext2D, v: number) => { const p = new Pen(g), Q: P2[] = [[[26, 30], [98, 22], [104, 96], [32, 104]], [[22, 38], [92, 26], [106, 88], [38, 102]], [[30, 24], [102, 36], [94, 104], [24, 94]], [[36, 34], [92, 32], [94, 94], [34, 96]]][v] as P2[]; g.lineJoin = "round"; p.poly(Q.map(([x, y]): P2 => [x + 5, y + 7]), "#c8601a", 9); fill(p, Q, lin(p, 20, 20, 104, 104, [[0, "#fff0a0"], [0.4, "#ffc93a"], [1, "#f0902a"]])); p.poly(Q, null, 8); };
/** a round flower (no stalk): six soft petals (128 x 128 cell) */
export const drawFlower = (g: CanvasRenderingContext2D, v: number) => { const p = new Pen(g), c = [["#ff4a7a", "#b01a5a"], ["#ffffff", "#ffb0c8"], ["#ffd23a", "#e88a1a"], ["#c86aff", "#7a2ac8"]][v]; for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283; p.ell(64 + Math.cos(a) * 28, 64 + Math.sin(a) * 28, 22, 22, INK, 0); } for (let i = 0; i < 6; i++) { const a = (i / 6) * 6.283, x = 64 + Math.cos(a) * 28, y = 64 + Math.sin(a) * 28; p.ell(x, y, 17.5, 17.5, c[0], 0); glow(p, 64, 64, 34, c[1], 0.12); } p.ell(64, 64, 15, 15, v === 2 ? "#e8542a" : "#ffd23a", 6); };
