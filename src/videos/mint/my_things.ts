// OWNER: cast. The small actors of "Mint" as 2D drawings: THE GLASS (a wide low square tumbler, opaque pale aqua), THE MINT (a flat square sweet with a leaf emblem and tiny sunglasses), THE PENGUIN (a wide egg on its own block),
// THE COLD SENSORS (square alarm boxes), THE BEETLES (round, six short legs, square helmets), the toothpaste box. Every drawing: the foot centre = the origin, y up is negative, size 100 = the thing's height s (penguin: metres x UM).
import { Pen, blobPts } from "../bridge/toon";
import { MY_PAL as P, Glass, MintS, BoxS, Beetle, MouthK, cycSin } from "./story";
import { P2, UM, HEAD_K, local, thru, rgba, glow, cl01, rrect, WHITE, lerp } from "./my_kit";
import { eye, mouth } from "./my_head";
import { Act } from "./my_act";
const mixc = (a: string, b: string, u: number) => { const h = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16)), A = h(a), B = h(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * cl01(u)).toString(16).padStart(2, "0")).join(""); };
type E3 = { wide: number; happy: number; look: [number, number] };
const eyeAt = (p: Pen, x: number, y: number, k: number, e: E3, lid = 0, lidCol = "#cfeef2", pupil = 1, kx = 1) => local(p, x, y, 0, () => eye(p, e, lid, 1, lidCol, pupil), k * kx, k);
const mth = (p: Pen, x: number, y: number, k: number, m: MouthK, a = 0.7) => local(p, x, y, 0, () => mouth(p, m, a), k);

/** a wide serrated mint leaf lying sideways / flat: L long, centre at the origin, tip to +x */
export const leaf = (p: Pen, L: number, c0: string, c1: string, ol = 4.5, vein = "#d8ffe4") => {
  const q: P2[] = [], n = 13, W = L * 0.36; for (const sd of [-1, 1]) for (let i = 0; i <= n; i++) { const k = sd < 0 ? i : n - i, u = k / n, w = W * Math.pow(Math.sin(Math.PI * Math.pow(u, 0.82)), 0.75); q.push([(u - 0.5) * L, sd * w]); if (k < n && k > 0) { const u2 = (k + (sd < 0 ? 0.72 : 0.72)) / n; q.push([(u2 - 0.5) * L, sd * W * 1.13 * Math.pow(Math.sin(Math.PI * Math.pow(Math.min(0.98, u2), 0.82)), 0.75)]); } }
  const pts = q.filter((_, i) => i % 1 === 0).sort(() => 0), up: P2[] = pts.filter(([, y]) => y < 0).sort((a, b) => a[0] - b[0]), lo: P2[] = pts.filter(([, y]) => y >= 0).sort((a, b) => b[0] - a[0]), O = [...up, ...lo];
  p.shadedFill(O, c0, c1, -2.3, L * 0.5, 0.3); p.clip(O, () => { p.stroke(thru([-L * 0.5, 0], [0, -L * 0.02], [L * 0.46, 0], 8), L * 0.035, vein); for (let i = 1; i < 6; i++) for (const sd of [-1, 1]) { const x = (-0.42 + i * 0.145) * L; p.stroke(thru([x, 0], [x + L * 0.07, sd * W * 0.5], [x + L * 0.17, sd * W * 0.95], 6), L * 0.02, rgba(vein, 0.8)); } }); if (ol) p.poly(O, null, ol);
};
/** a round little sun with short wedge rays */
export const sunny = (p: Pen, r: number, face = 0, spin = 0) => { for (let i = 0; i < 10; i++) local(p, 0, 0, spin + (i / 10) * Math.PI * 2, () => p.poly([[-r * 0.3, -r * 1.08], [0, -r * 1.55], [r * 0.3, -r * 1.08]], "#ffb52e", r * 0.09)); p.shadedFill(blobPts(0, 0, { a: r, b: r, nTop: 2, nBot: 2, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 44), "#ffe14a", "#ffae2a", -2.3, r, 0.35); p.ell(0, 0, r, r, null, r * 0.1); if (face > 0.02) { const k = r / 70; eyeAt(p, -r * 0.34, -r * 0.1, k * 1.1, { wide: 0.7, happy: face > 0.7 ? 1 : 0, look: [0, 0.2] }); eyeAt(p, r * 0.34, -r * 0.1, k * 1.1, { wide: 0.7, happy: face > 0.7 ? 1 : 0, look: [0, 0.2] }); mth(p, 0, r * 0.32, k * 1.25, "grin", 0.8); for (const sd of [-1, 1]) p.ell(sd * r * 0.62, r * 0.2, r * 0.16, r * 0.1, rgba("#ff7a4a", 0.6), 0); } };
/** a six-armed snowflake, radius r */
export const flake = (p: Pen, r: number, col: string, w: number, back?: string) => { for (const [c, ww] of [[back, w * 1.9], [col, w]] as [string | undefined, number][]) if (c) for (let i = 0; i < 6; i++) local(p, 0, 0, (i * Math.PI) / 3, () => { p.stroke([[0, 0], [0, -r]], ww, c); for (const sd of [-1, 1]) p.stroke([[0, -r * 0.55], [sd * r * 0.3, -r * 0.84]], ww * 0.85, c); }); };
/** two small SQUARE sunglasses panes with one bridge, centre at the origin; w = the full width */
export const shades = (p: Pen, w: number, frame = "#1c1433", hi = "#8fe0ff", ol = 4) => { const a = w * 0.225, h = w * 0.17, dx = w * 0.265; p.poly(rrect(-w * 0.14, -h * 0.72, w * 0.14, -h * 0.1, 3), frame, ol * 0.6); for (const sd of [-1, 1]) { const q = rrect(sd * dx - a, -h, sd * dx + a, h, w * 0.055); p.poly(q, "#241a48", ol); p.clip(q, () => { p.poly([[sd * dx - a, -h], [sd * dx + a * 0.2, -h], [sd * dx - a * 0.55, h], [sd * dx - a, h]], rgba(hi, 0.75), 0); p.poly([[sd * dx + a * 0.36, -h], [sd * dx + a * 0.62, -h], [sd * dx - a * 0.12, h], [sd * dx - a * 0.38, h]], rgba(hi, 0.5), 0); }); p.poly(q, null, ol); p.stroke([[sd * dx - a, -h], [sd * dx + a, -h]], ol * 1.6, frame === "#1c1433" ? "#1c1433" : frame); } };

// ---------------- THE GLASS ----------------
export const drawGlass = (p: Pen, s: Glass) => {
  const g = p.g, w = 64, o = rrect(-w, -100, w, 0, 17); g.lineJoin = "round"; p.shadedFill(o, "#e6fbff", "#9fdcec", -2.3, 110, 0.35);
  p.clip(o, () => {
    // the water stays level while the glass tips
    const yL = -8 - 84 * s.lev, c = Math.cos(-s.rot), n = Math.sin(-s.rot), L = (x: number, y: number): P2 => [x * c - y * n, yL * 0.86 - 8 + x * n + y * c], q: P2[] = [L(-200, 0), L(200, 0), L(200, 300), L(-200, 300)], gr = g.createLinearGradient(0, yL, 0, 0); gr.addColorStop(0, "#5fd6f2"); gr.addColorStop(1, "#1f9fdc"); p.path(q, true); g.fillStyle = gr; g.fill(); p.stroke([q[0], q[1]], 7, "#c4f6ff"); for (const [x, y, r] of [[-36, -22, 5], [40, -38, 4], [28, -16, 5.5]]) p.ell(x, y, r, r, rgba("#d6faff", 0.85), 0);
    p.poly(rrect(-w + 9, -90, -w + 21, -18, 6), rgba("#ffffff", 0.75), 0); p.poly(rrect(w - 14, -80, w - 8, -30, 3), rgba("#ffffff", 0.45), 0);
  });
  p.poly(o, null, 6.5); p.poly(rrect(-w - 3, -106, w + 3, -92, 7), "#f4feff", 5);
  if (s.sweat > 0.5) local(p, 41, -80, 0.12, () => sunny(p, 11, 0, 0.2));
  const e: E3 = { wide: 0.95, happy: 0, look: s.look }, y = -45; for (const sd of [-1, 1]) eyeAt(p, sd * 21 + 3 * s.look[0], y, 0.52, e, s.lid, "#a8e6f4"); if (s.lid > 0.2 && s.mouth === "flat") for (const sd of [-1, 1]) p.stroke([[sd * 13 + 3 * s.look[0], y - 21], [sd * 31 + 3 * s.look[0], y - 21]], 4.6, "#1f6a9c");
  mth(p, 3 * s.look[0], y + 27, 0.52, s.mouth === "flat" ? "flat" : s.mouth === "o" ? "o" : "smile", s.mouth === "o" ? 0.3 : 0.8);
};

// ---------------- THE MINT ----------------
export const drawMint = (p: Pen, s: MintS) => {
  const w = 54, o = rrect(-w, -106, w, -6, 25), T = s.turn * 7; if (s.grin >= 0) for (const sd of [-1, 1]) p.ell(sd * 24, -5, 18, 8, P.green, 5);
  const back = o.map(([x, y]): P2 => [x + 9, y + 3]); p.poly(back, "#6cc9a4", 6); p.shadedFill(o, "#ffffff", "#b8ecd4", -2.3, 80, 0.3);
  p.clip(o, () => { for (const [x, y] of [[-w, -106], [w, -106], [w, -6], [-w, -6]]) p.ell(x, y, 25, 25, P.green, 0); p.ell(-w, -106, 12, 12, "#7df0b4", 0); p.poly(rrect(-w + 7, -99, w - 7, -13, 19), null, 0); }); p.poly(o, null, 6.5);
  local(p, T * 0.6, -83, 0.0, () => leaf(p, 34, P.green, P.greenDk, 3.4)); if (s.grin < 0) { local(p, 0, -48, -0.5, () => leaf(p, 62, P.green, P.greenDk, 5)); return; }
  const g = cl01(s.gl), y = -57, e: E3 = { wide: 0.75, happy: 0, look: [0.25 * s.turn, -0.1] };
  if (g > 0.3) for (const sd of [-1, 1]) { eyeAt(p, T + sd * 21, y - 3, 0.6, e, sd > 0 ? Math.max(0.34, s.wink) : 0.34, "#c8f4dc"); p.stroke([[T + sd * 10, y - 21 - (sd > 0 ? 3 : 0)], [T + sd * 32, y - 24 - (sd > 0 ? 0 : 4)]], 5, P.greenDk); }
  local(p, T, y + 1 + 15 * g, 0.03, () => shades(p, 84, "#1c1433", "#7dffc0", 4.4)); const m: P2 = [T + 2, -24 + 5 * g];
  p.stroke(thru([m[0] - 19, m[1] - 1], [m[0] + 5, m[1] + 9], [m[0] + 25, m[1] - 8], 14), 5.4); p.stroke(thru([m[0] + 21, m[1] - 11], [m[0] + 28, m[1] - 9], [m[0] + 28, m[1] - 3], 6), 4.4); for (const sd of [-1, 1]) p.ell(T + sd * 38, -31, 7, 4.4, rgba("#ff8fa0", 0.7), 0);
};

// ---------------- THE PENGUIN (metres) ----------------
export type PengS = { o: Act; lt: number; br: number; fk: number };
const M = (m: number) => m * UM; const U = (x: number, y: number): P2 => [300 + x * UM, 975 - y * UM];
export const PENG_FACE = 0.33;
export const pengState = (o: Act, f: number, lt: number): PengS => ({ o, lt, br: 0.004 * cycSin(f, 1, 0.3), fk: Math.round(f * 0.5) % 53 });
const pengT = (s: PengS, q: P2): P2 => { const o = U(0, s.o.hop), sx = 1 - 0.75 * s.o.sq, sy = 1 + s.o.sq, x = (q[0] - 300) * sx, y = (q[1] - 975) * sy, c = Math.cos(s.o.lean), n = Math.sin(s.o.lean); return [o[0] + x * c - y * n, o[1] + x * n + y * c]; };
const sag = (o: Act) => 0.055 * o.slump;
export const pengFace = (s: PengS): P2 => pengT(s, U(0.03 * s.o.turn, PENG_FACE - sag(s.o)));
export const pengPts = (s: PengS): P2[] => [U(-0.42, -0.05), U(0.42, -0.05), U(-0.42, 0.68), U(0.42, 0.68)].map((q) => pengT(s, q));
export const drawPenguin = (p: Pen, s: PengS, rim: string) => {
  const o = s.o, g = p.g, T = o.turn, fo = U(0, o.hop), olS = p.ol, sl = o.slump, dn = sag(o), fl = o.flap; p.ol = 5; g.save(); g.translate(fo[0], fo[1]); g.rotate(o.lean); g.scale(1 - 0.75 * o.sq, 1 + o.sq); const X = (x: number, y: number): P2 => [M(x), -M(y)];
  // the feet: two wide flat paddles
  for (const sd of [-1, 1]) { const c = X(sd * 0.095, 0.022), q = blobPts(c[0], c[1], { a: M(0.085), b: M(0.03), nTop: 2.4, nBot: 3, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 36); p.shadedFill(q, P.beak, "#d87420", s.lt, M(0.08), 0.3); p.poly(q, null, 5); }
  // the wide egg; in the heat it sinks and spreads
  const H = 0.5 - dn, body: P2[] = Array.from({ length: 84 }, (_, i) => { const a = (i / 84) * Math.PI * 2, c = Math.cos(a), n = Math.sin(a), v = 0.5 + 0.5 * n, w = 0.215 + 0.03 * sl * (1 - v) - 0.028 * v * v; return X(w * Math.sign(c) * Math.pow(Math.abs(c), 0.86), 0.03 + (H - 0.03) * Math.pow(v, n < 0 ? 0.72 : 1) + s.br * v); });
  const flip = (sd: number) => { const r = X(sd * 0.186, 0.27 - dn), a = sd * (0.1 + 0.2 * sl - 2.0 * fl), L = M(0.2), W = M(0.062); local(p, r[0], r[1], a * 0.98, () => { const q: P2[] = [...thru([-W * 0.8, -W * 0.5], [-W * 1.15, L * 0.5], [-W * 0.4, L * 0.93], 10), ...thru([-W * 0.4, L * 0.93], [0, L * 1.05], [W * 0.5, L * 0.9], 8), ...thru([W * 0.5, L * 0.9], [W * 1.15, L * 0.45], [W * 0.8, -W * 0.5], 10)]; p.shadedFill(q, P.peng, P.pengDk, s.lt, L * 0.8, 0.3); p.poly(q, null, 5.2); }); };
  flip(-1); flip(1);
  p.shadedFill(body, P.peng, P.pengDk, s.lt, M(0.24), 0.3); p.clip(body, () => {
    const bx = 0.026 * T, bel: P2[] = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2; return X(bx + 0.158 * Math.cos(a) * (1 + 0.12 * sl), 0.14 - 0.3 * dn + 0.165 * Math.sin(a)); }); p.shadedFill(bel, P.cream, "#e8b89a", s.lt, M(0.16), 0.35);
    // the white face: two soft round cheeks melting into one wide mask
    const f0 = X(0.035 * T, 0.33 - dn); p.ell(f0[0] - M(0.066), f0[1], M(0.088), M(0.08), P.cream, 0); p.ell(f0[0] + M(0.066), f0[1], M(0.088), M(0.08), P.cream, 0); glow(p, -M(0.09), -M(0.42 - dn), M(0.14), P.pengHi, 0.8);
    for (const [k, c, a] of [[1, rim, 0.85], [-0.8, "#cfe0ff", 0.6]] as [number, string, number][]) { const dx = Math.cos(s.lt) * 9 * k, dy = Math.sin(s.lt) * 7 * k; g.beginPath(); for (const [ox, oy] of [[0, 0], [dx, dy]]) { body.forEach(([x, y], i) => (i ? g.lineTo(x + ox, y + oy) : g.moveTo(x + ox, y + oy))); g.closePath(); } g.fillStyle = rgba(c, a); g.fill("evenodd"); }
  }); p.poly(body, null, 6);
  // ---- the face (tilts a little)
  const h = X(0.045 * T, 0.345 - dn); local(p, h[0], h[1], o.tilt, () => {
    const gl = o.gl, ek = HEAD_K * 1.02, show = gl > 0.3 || o.eyeK > 0.3; if (show) for (const sd of [-1, 1]) { const y = -M(0.012); eyeAt(p, sd * M(0.066), y, ek, o, 0, P.pengHi, 1); if (o.happy < 0.5) p.stroke([[sd * M(0.05), y - M(0.05)], [sd * M(0.085), y - M(0.05)]], 7, P.pengDk); }
    for (const sd of [-1, 1]) glow(p, sd * M(0.108), M(0.034), M(0.042), "#ff7a8a", 0.35 + 0.45 * o.blush);
    const by = M(0.036), bw = M(0.052), bh = M(0.026), q: P2[] = [...thru([-bw, by - 2], [0, by - bh * 1.15], [bw, by - 2], 12), ...thru([bw, by - 2], [0, by + bh * 0.95], [-bw, by - 2], 12)]; p.shadedFill(q, P.beak, "#df7a1e", s.lt, bw, 0.3); p.poly(q, null, 5); const gr = o.mouth === "grin" ? 1 : 0; p.stroke(thru([-bw * 0.86, by - 2 - 3 * gr], [0, by + 3 + 6 * gr], [bw * 0.86, by - 2 - 3 * gr], 10), 4.4); if (gr) for (const sd of [-1, 1]) p.stroke(thru([sd * bw * 0.86, by - 5], [sd * bw * 1.12, by - 9], [sd * bw * 1.25, by - 15], 5), 4.6);
    // the square sunglasses: on the nose, or pushed up on the forehead
    if (o.eyeK < 0.3 || gl > 0.05) local(p, 0, -M(0.012 + 0.092 * gl), -0.03 * gl, () => shades(p, M(0.27), "#ffcf3a", "#8fd8ff", 5));
  });
  // sweat, only at the brow
  if (o.sweat > 0.03 && o.gl < 0.3) for (let i = 0; i < 2; i++) { const u = (s.fk / 53 * 2 + i * 0.5) % 1, k = Math.min(1, u * 5) * Math.min(1, (1 - u) * 4) * o.sweat, c = X((i ? 1 : -1) * 0.12 + 0.03 * T, 0.445 - dn - 0.05 * u * u), r = 9.5 * k; if (k > 0.05) { p.ell(c[0], c[1], r, r * 1.12, "#aeeaff", 4); p.ell(c[0] - r * 0.3, c[1] - r * 0.3, r * 0.3, r * 0.25, "#ffffff", 0); } }
  // snow: a soft round cap, a little on each shoulder
  if (o.snow > 0.03) { const z = o.snow, y0 = 0.485 - dn, q: P2[] = [...Array.from({ length: 15 }, (_, i): P2 => { const u = (i / 14) * 2 - 1; return X(u * 0.128, y0 - 0.052 * u * u + 0.012 + 0.052 * z * Math.sqrt(Math.max(0, 1 - u * u * 0.95))); }), ...Array.from({ length: 13 }, (_, i): P2 => { const u = 1 - (i / 12) * 2; return X(u * 0.125, y0 - 0.052 * u * u - (0.008 + 0.022 * z * (0.6 + 0.4 * Math.sin(i * 1.7)))); })]; p.shadedFill(q, "#ffffff", "#a4d0fa", s.lt, M(0.1), 0.35); p.poly(q, null, 5); }
  g.restore(); p.ol = olS;
};

// ---------------- A COLD SENSOR ----------------
export const drawBox = (p: Pen, i: number, s: BoxS, winter: number) => {
  const on = s.on, w = 50, o = rrect(-w, -90, w, -5, 14), c0 = mixc(["#4a72c8", "#416abf", "#5480cf"][i % 3], ["#38b8ff", "#2ea8fb", "#4cc4ff"][i % 3], on), c1 = mixc("#27407e", "#1668d0", on);
  // the flat square lamp on its lid
  p.poly(rrect(-34, -96, 34, -84, 3), mixc("#22356e", "#1450a8", on), 5); const lamp = rrect(-28, -110, 28, -92, 4); p.poly(lamp, mixc("#8a98c4", "#e4ffff", on), 5); p.poly(rrect(-23, -106, on > 0.3 ? 23 : -4, -101, 2), on > 0.3 ? "#ffffff" : "#c4d0f0", 0);
  for (const sd of [-1, 1]) p.ell(sd * 28, -4, 15, 6.5, mixc("#2c3f78", "#1450a8", on), 4.6);
  p.poly(o.map(([x, y]): P2 => [x + 7, y + 2.5]), c1, 5.5); p.shadedFill(o, c0, c1, -2.3, 82, 0.35); p.clip(o, () => { p.poly(rrect(-w + 6, -85, w - 22, -79, 3), rgba("#ffffff", 0.32), 0); if (winter > 0.02) p.poly([...Array.from({ length: 15 }, (_, k): P2 => [-w + (k / 14) * 2 * w, -90 + (8 + 7 * Math.abs(Math.sin(k * 1.3 + i))) * winter]), [w, -100], [-w, -100]], "#ffffff", 4); }); p.poly(o, null, 6);
  // the snowflake badge
  local(p, 0, -21, 0, () => { const q = rrect(-15, -13.5, 15, 13.5, 6); p.poly(q, mixc("#31508f", "#1f7be8", on), 3.6); flake(p, 10.5, mixc("#a9bfe6", "#ffffff", on), 3.6); });
  const e: E3 = { wide: 0.95, happy: 0, look: s.look }; for (const sd of [-1, 1]) { eyeAt(p, sd * 21, -65, 0.5, e, s.lid, mixc("#5f86d6", "#9fdcff", on)); p.ell(sd * 37, -51, 6.5, 4.2, rgba("#ff9fb8", 0.6), 0); }
  mth(p, 0, -50, 0.42, s.mouth === "sleep" ? "o" : s.mouth === "o" ? "o" : "grin", s.mouth === "sleep" ? 0.05 + 0.12 * (0.5 + 0.5 * s.br) : s.mouth === "o" ? 0.8 : 0.75);
};

// ---------------- A BEETLE (seen from the front, or its broad back) ----------------
export const drawBeetle = (p: Pen, b: Beetle) => {
  const lady = b.kind === 1, c0 = lady ? "#ff4b3e" : "#7a5cf0", c1 = lady ? "#b81f3c" : "#3f2aa8", st = b.step, run = b.back ? 1 : 0;
  // six short round-toed legs, spread wide and low
  for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) { const a = Math.sin(st + k * 2.1 + (sd > 0 ? Math.PI : 0)), y = -19 + 8 * k, x = sd * (45 - 9 * k), l = 18 - 2 * k, q: P2[] = [[x, y], [x + sd * l * 0.7, y - 3 + 3 * a], [x + sd * l, y + 9 - 3.5 * k + 4 * a]]; p.stroke(q, 13, "#1c1433"); p.stroke(q, 6, "#5a4a9a"); }
  const sh = blobPts(0, -45, { a: 58, b: 44, nTop: 2.1, nBot: 2.9, egg: 0.04, asym: 0, rot: 0, noise: 0, seed: 1 }, 64); p.shadedFill(sh, c0, c1, -2.3, 70, 0.35);
  p.clip(sh, () => { for (const [x, y, r] of (b.back ? [[-32, -62, 10], [32, -62, 10], [0, -44, 12], [-36, -30, 9], [36, -30, 9], [0, -76, 8]] : [[-41, -62, 9], [41, -62, 9], [-15, -78, 8], [18, -79, 7]]) as number[][]) { if (lady) p.ell(x, y, r, r * 0.86, "#2a1840", 0); else p.ell(x, y, r * 0.8, r * 0.62, "#b8a4ff", 0); } p.ell(-22, -76, 14, 6, rgba("#ffffff", 0.65), 0, 0, 360, -18); }); p.poly(sh, null, 5.5);
  if (!run) {
    const f = blobPts(0, -34, { a: 42, b: 29, nTop: 2.3, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0, seed: 1 }, 48); p.shadedFill(f, "#ffe9c8", "#f0b48a", -2.3, 40, 0.35); p.poly(f, null, 4.8);
    const e: E3 = { wide: 1, happy: 0, look: b.look }, k = 0.56 * (1 + 0.3 * b.eye); for (const sd of [-1, 1]) { if (b.dizzy > 0.5) { local(p, sd * 17, -39, 0, () => { p.stroke([[-8, -7], [8, 7]], 5); p.stroke([[8, -7], [-8, 7]], 5); }); } else eyeAt(p, sd * 17, -39, k, e, 0, "#f0b48a", 1 - 0.35 * b.eye); p.ell(sd * 32, -24, 5.5, 3.6, rgba("#ff7d90", 0.7), 0); }
    mth(p, 0, -18, 0.4, b.mouth === "grin" ? "grin" : b.mouth, 0.8);
  }
  // the tiny square helmet
  local(p, 0, -84 - 22 * b.helmet, 0.12 * Math.sin(st) * (0.4 + b.helmet), () => { p.poly(rrect(-28, -3, 28, 6, 4), "#5f74a8", 4.6); const q = rrect(-20, -22, 20, 2, 7); p.shadedFill(q, "#b8c8ec", "#6f84b8", -2.3, 24, 0.35); p.poly(q, null, 4.8); p.poly(rrect(-13, -17, 1, -13, 2), "#eef4ff", 0); });
};

// ---------------- THE TOOTHPASTE BOX (flat, wide, square corners): the leaf turns to him ----------------
export const drawPaste = (p: Pen, turn: number, gl: number, joy: number) => {
  const w = 66, q = rrect(-w, -100, w, 0, 8), T = cl01(turn), flip = Math.cos(Math.PI * Math.min(1.08, Math.max(0, turn))); p.poly(q.map(([x, y]): P2 => [x + 11, y - 4]), "#0f8f64", 5.5); p.shadedFill(q, "#ffffff", "#c4ecdf", -2.3, 90, 0.3);
  p.clip(q, () => { p.poly([[-w, -22], [w, -32], [w, 0], [-w, 0]], P.green, 0); p.poly([[-w, -28], [w, -38], [w, -33], [-w, -23]], "#8ff5c4", 0); p.poly([[-w, -100], [w, -100], [w, -90], [-w, -90]], P.green, 0); }); p.poly(q, null, 6);
  // the leaf emblem: first a plain picture, then it swings round and has a face
  local(p, 0, -54, -0.12 * T, () => { const k = Math.max(0.12, Math.abs(flip)) * (flip > 0 ? 1 : 1.2), kk = flip > 0 ? 1 : 1.2; local(p, 0, 0, 0, () => { leaf(p, 92, "#2fdc86", "#0f9a62", 5); if (flip < -0.1) { local(p, -2, -4 - 13 * (1 - gl), 0.04, () => shades(p, 52, "#1c1433", "#7dffc0", 3.6)); if (gl < 0.4) for (const sd of [-1, 1]) eyeAt(p, -2 + sd * 13, -2, 0.36, { wide: 0.9, happy: 0, look: [0.7, -0.3] }); p.stroke(thru([-14, 12], [2, 19 + joy], [18, 8], 10), 4.4); } }, k, kk); });
};
export { lerp, WHITE };
