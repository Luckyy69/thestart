// OWNER: cast + fx. Every EFFECT card, pure functions of (id, t) off THE TABLE (story HOPS, BEAT, freezeAt): BEAN's clear ICE CUBE and its falling chunks, the ring of round snow clouds that rolls out with the freeze, soft round puffs under every landing, the green puff of the leaf, the penguin's own little snow cloud.
// GUARDS: nothing NEARER than a head ever crosses its FACE; nothing enters THE WATERMARK box; a puff SHRINKS away (never a blink). Round only.
import { CamInfo, FxPlace } from "../bridge/cast";
import { V3, FPS, BEAT, inShot, clockOf, hookSide, hash2, smooth, SHOTS, WALL, freezeAt, cubeAt, poseAt, PENG_A, PENG_B, PENG_C, MINT0, GLASS0, GLASS1, HOPS, ON_F, BOXES, ROOM, BRAIN, ICE_Y, ICE_Z, HLEAF, beetlesAt, stormAt, SLIDE_X, WALK, cycSin } from "./story";
import { F, rgba, rrect, thru, P2 } from "./my_kit";
import { Pen } from "../bridge/toon";
import { camB, ndc, visH } from "./my_cam";
import { castOn, headAt, headScr } from "./my_cast";
type G = CanvasRenderingContext2D;
/** the clouds' lobes in a 256 x 256 card (x, y, r): long flat banks (0, 1), a round one (2), a small one (3) */
const LOBES: [number, number, number][][] = [
  [[34, 160, 24], [62, 140, 34], [98, 116, 40], [142, 96, 42], [182, 118, 38], [212, 144, 30], [236, 164, 17], [136, 150, 46], [94, 154, 36], [184, 156, 32]],
  [[26, 164, 18], [54, 144, 32], [90, 126, 36], [128, 138, 34], [164, 112, 40], [200, 132, 34], [228, 158, 24], [100, 158, 32], [156, 152, 42]],
  [[52, 148, 32], [84, 114, 38], [128, 88, 40], [170, 112, 38], [202, 146, 32], [128, 136, 52]],
  [[78, 146, 32], [112, 116, 38], [156, 110, 36], [184, 144, 32], [130, 146, 36]],
];
/** the tint per place: [light, body, shade] */
type Tint = "storm" | "hot" | "ice" | "green" | "brain" | "dust" | "room";
const TINT: Record<Tint, [string, string, string]> = { storm: ["#f4faff", "#bcd4f8", "#5f86dc"], hot: ["#ffffff", "#fff0d8", "#e8a890"], ice: ["#ffffff", "#e4f6ff", "#7fc0f8"], green: ["#e8ffd8", "#8ff08a", "#2fae6a"], brain: ["#f4ffff", "#c0e0f8", "#5a7ac8"], dust: ["#fff6d8", "#ffd8a0", "#c8845a"], room: ["#ffffff", "#d0ecff", "#6aa0f0"] };
/** one cloud: a clean flat silhouette painted with soft light only: a lit top melting into a warm body + a tinted foot, no line, no rim */
const cloud = (g: G, v: number, c: Tint) => {
  const L = LOBES[v], [hi, md, dk] = TINT[c], shape = () => { g.beginPath(); for (const [x, y, r] of L) { g.moveTo(x + r, y); g.arc(x, y, r, 0, 7); } };
  const lob = (x: number, y: number, r: number, col: string, a0: number, core: number) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, rgba(col, a0)); q.addColorStop(core, rgba(col, a0)); q.addColorStop(1, rgba(col, 0)); g.fillStyle = q; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); };
  g.save(); g.beginPath(); g.rect(0, 0, 256, 178); g.clip(); shape(); g.fillStyle = md; g.fill(); shape(); g.clip();
  const q = g.createLinearGradient(0, 118, 0, 180); q.addColorStop(0, rgba(dk, 0)); q.addColorStop(1, rgba(dk, 0.75)); g.fillStyle = q; g.fillRect(0, 0, 256, 256);
  for (const [x, y, r] of [...L].sort((a, b) => a[1] - b[1])) lob(x - r * 0.12, y - r * 0.3, r * 1.1, hi, 0.62, 0.2);
  g.restore();
};
export const fxAt = (id: number, t: number, _cam: CamInfo): FxPlace[] => {
  const out: FxPlace[] = [], f = t * FPS, B = camB(id, Math.max(0, F(t))), pl = SHOTS[id - 1].place, tint: Tint = pl === "room" ? "room" : pl === "brain" ? "brain" : pl === "field" ? "dust" : freezeAt(id, f).k > 0.5 && freezeAt(id, f).r > 1 ? "ice" : "hot";
  const men = inShot(id).filter((w) => castOn(id, t, w)).map((w) => { const [x, y, r] = headScr(id, t, w); return { x, y, r, d: ndc(B, headAt(id, t, w))[2] }; }).filter((h) => isFinite(h.x));
  /** one cloud (w0 = its width, m; al 1 .. 0 = it shrinks away); NEARER than a head it shrinks smoothly to the room beside that face; the watermark corner stays free */
  const pf = (Pt: V3, w0: number, v = 0, al = 1, flat = 0.8, tn: Tint = tint) => {
    if (w0 < 0.01 || al < 0.04 || out.length >= 140) return; const [nx, ny, d] = ndc(B, Pt); if (d < 0.35) return; const x = (nx + 1) * 720, y = (1 - ny) * 1280, px = 2560 / visH(B, d); let r = (w0 / 2) * px;
    if (x + r < -20 || x - r > 1460 || y - r > 2580 || y + r < -20) return; r = Math.min(r, Math.hypot(Math.max(0, x - 0.46 * 1440), Math.max(0, y - 0.135 * 2560))); for (const h of men) if (d < h.d + 0.12) r = Math.min(r, Math.max(0, Math.hypot(x - h.x, y - h.y) - h.r * 1.2));
    if (r < 6) return; const w = ((2 * r) / px) * Math.pow(Math.min(1, al), 0.6), vv = v % 4; out.push({ key: `kecl|${vv}|${tn}`, cw: 256, ch: 256, draw: (p) => cloud(p.g, vv, tn), x: Pt[0], y: Pt[1], z: Pt[2], w, h: w * flat });
  };
  /** the puffs of a landing: a low bank rolling outward from both sides. c = the foot centre, w = its width, u = the size (m), g = frames since, n = clouds per side */
  const roll = (c: V3, w: number, u: number, g: number, seed: number, n: number, dz = 0.03, up0 = 1, tn: Tint = tint) => {
    if (g < 0 || g > 22) return;
    for (const sd of [-1, 1]) for (let j = 0; j < n; j++) {
      const h = (q: number) => hash2(seed * 7 + j * 3 + sd, q), big = j % 3 === 0, life = (big ? 15 : 11) + 5 * h(3), k = g / life; if (k >= 1) continue;
      const e = 1 - Math.pow(1 - k, 3), r = u * (big ? 0.36 : j % 3 === 1 ? 0.26 : 0.19) * (0.9 + 0.3 * h(4)) * (0.5 + 0.5 * smooth((g + 1) / 3) + 0.35 * e), run = u * (big ? 0.35 + 0.4 * h(5) : 0.6 + 0.9 * h(5)), up = u * up0 * (big ? 0.06 : 0.05 + 0.1 * h(6));
      pf([c[0] + sd * (w * (0.5 - 0.1 * h(7)) + run * e), c[1] + r * 0.62 + up * e, c[2] + dz * (0.4 + 0.9 * h(8))], r * 2.3, seed + j + (sd > 0 ? 2 : 0) + (big ? 0 : 1), Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.35) / 0.65)), big ? 0.74 : 0.86, tn);
    }
  };
  const Y = WALL.top, hk = hookSide(f), c = hk ? clockOf(f) : f;
  /** a round burst of n puffs from p: sideways reach rx, height ry, life L */
  const burst = (p: V3, g: number, n: number, rx: number, ry: number, u: number, L: number, seed: number, tn: Tint = tint, dirx = 0) => { if (g < 0 || g >= L) return; for (let j = 0; j < n; j++) { const h = (q: number) => hash2(seed * 11 + j, q), k = Math.min(1, g / (L * (0.7 + 0.3 * h(1)))), e = 1 - Math.pow(1 - k, 2.4), a = (j / n) * 6.283 + h(2); pf([p[0] + (Math.cos(a) * rx + dirx) * e, p[1] + (Math.sin(a) * 0.5 + 0.4) * ry * e - 0.1 * k * k, p[2] + 0.1 * Math.sin(a)], u * (0.7 + 0.6 * h(3)) * (0.6 + 0.5 * e), j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.3) / 0.7)), 0.8, tn); } };
  // ---- landings of the people and the penguin (a low bank behind the wall / on the block)
  for (const h of HOPS) { const L = (hk ? c : f) - h.f - h.n; if (L < 0 || L > 20 || (h.f < 110) !== hk) continue; if (h.w === "penguin") { const q = hk ? PENG_A : h.f > 786 ? PENG_C : PENG_B; roll([q[0], q[1], q[2] + 0.1], 0.3, 0.11, L, h.f, 3); } }
  // THE CUBE: a big clear square block of ice round him (its foot behind the wall)
  const cu = cubeAt(f); if (cu.s > 0.02 && men.length) {
    const g = cu.fall, W = 0.9, H = 1.5, y0 = 0.4; if (g < 0) { const s = cu.s; out.push({ key: `myCube|${cu.cr}`, cw: 720, ch: 1000, draw: (p) => iceBlock(p, cu.cr), x: 0.03, y: y0 + (H / 2) * s, z: 0.24, w: W * (0.7 + 0.3 * s), h: H * s, soft: true }); }
    else for (let i = 0; i < 14; i++) { const h = (q: number) => hash2(i + 7, q), t2 = g / 30, sx = (i % 4) / 3 - 0.5, sy = Math.floor(i / 4) / 3, x = sx * W * 0.86 + (Math.sign(sx || 0.2) * (0.45 + 0.8 * h(1)) + sx) * t2, y = y0 + 0.16 + sy * H * 0.8 + (0.55 + 0.9 * h(2)) * t2 - 4.6 * t2 * t2, s = 0.2 + 0.12 * h(3); if (y < 0.4) continue; const sm2 = 1 - 0.3 * smooth(g / 14); out.push({ key: `myChunk|${i % 3}`, cw: 200, ch: 200, draw: (p) => chunk(p, i % 3), x, y, z: 0.1 - 0.3 * h(5) + (Math.abs(sx) > 0.3 ? 0.12 : -0.3), w: s * sm2, h: s * sm2, rot: (h(4) - 0.5) * 7 * t2, soft: true }); }
    if (g >= 0) for (const sd of [-1, 1]) for (let j = 0; j < 3; j++) burst([sd * (0.42 + 0.1 * j), 0.72 + 0.16 * j, -0.1], g - 1 - j, 4, 0.3, 0.2, 0.26, 15, 300 + j + sd, "ice", sd * 0.25);
    for (const [q, x, y] of [[BEAT.crack1, -0.46, 1.3], [BEAT.crack2, 0.48, 1.05], [BEAT.crack3, -0.44, 0.95]] as [number, number, number][]) if (!hk) burst([x, y, 0.1], f - q, 4, 0.14, 0.12, 0.12, 9, q, "ice", x > 0 ? 0.1 : -0.1);
  }
  if (hk) {
    // the mint is gone: one soft green puff beside his shut mouth; the glass takes off and lands
    burst([-0.36, 1.05, 0.12], c - BEAT.mintIn, 9, 0.2, 0.17, 0.2, 17, 21, "green", -0.08); burst([0.34, 1.05, 0.05], c - BEAT.mintIn - 1, 5, 0.12, 0.12, 0.15, 14, 27, "green", 0.08); roll([MINT0[0], Y + 0.01, MINT0[2] + 0.06], 0.14, 0.08, c - BEAT.mintHop - 1, 22, 2); roll([GLASS0[0], Y + 0.01, GLASS0[2] + 0.05], 0.2, 0.08, c - BEAT.glassHop - 1, 23, 2); roll([GLASS1[0], Y + 0.01, GLASS1[2] + 0.06], 0.22, 0.11, c - BEAT.glassLand, 24, 3);
    // THE BLAST: a ring of round snow clouds rolls out over the island with the wave
    const g = c - BEAT.freeze; if (g >= 0 && g < 26) { for (let j = 0; j < 40; j++) { const h = (q: number) => hash2(j + 400, q), a = Math.PI * (1.03 + 0.94 * ((j + h(1)) / 40)), r = 0.55 * Math.exp(0.3 * g) * (0.85 + 0.3 * h(2)), k = g / (15 + 8 * h(3)); if (k >= 1 || r > 60) continue; const y = 0.75 + 0.1 * r * h(4) - 0.05 * r; pf([Math.cos(a) * r, y, Math.sin(a) * r - 0.25], (0.3 + 0.17 * r) * (0.7 + 0.5 * h(5)), j, Math.min(1, (g + 1) / 2) * (1 - smooth((k - 0.4) / 0.6)), 0.78, "ice"); } for (const sd of [-1, 1]) for (let j = 0; j < 4; j++) burst([sd * (0.5 + 0.08 * j), 0.78 + 0.1 * j, -0.12], g - j * 0.6, 4, 0.5, 0.3, 0.3, 17, 440 + j + sd, "ice", sd * 0.5); }
  }
  if (id === 2 && !hk) { roll([-0.62, Y + 0.01, 0.8], 0.26, 0.12, f - 173, 31, 2); roll([-0.2, Y + 0.01, 0.84], 0.36, 0.17, f - BEAT.trick, 32, 4); if (f < 144) for (let j = 0; j < 9; j++) burst([-0.9 + 0.23 * j, 1.05 + 0.3 * hash2(j, 1), -1.4 - hash2(j, 2)], f - BEAT.thaw - hash2(j, 3) * 8, 4, 0.35, 0.3, 0.4, 16, 340 + j, "ice"); if (f >= 144) burst([PENG_B[0], PENG_B[1] + 0.5, PENG_B[2] + 0.1], f - BEAT.noSnow, 6, 0.28, 0.16, 0.17, 13, 360, "ice"); }
  if (id === 4) {
    for (const q of [326, 332, 338]) roll([ROOM[0] + SLIDE_X(q) - 0.05, WALK.y + 0.01, WALK.z + 0.08], 0.16, 0.07, f - q, q, 1); roll([ROOM[0] + SLIDE_X(BEAT.slide), WALK.y + 0.01, WALK.z + 0.1], 0.24, 0.13, f - BEAT.slide, 41, 3); BOXES.forEach((b, i) => { burst([ROOM[0] + b.x + 0.12, b.y + 0.42, 0.08], f - ON_F[i], 4, 0.16, 0.13, 0.15, 11, 420 + i, "ice"); }); for (let j = 0; j < 8; j++) burst([ROOM[0] - 1 + 0.29 * j, 2.3 + 0.2 * hash2(j, 1), 0.1], f - BEAT.winter - 0.5 * j, 3, 0.2, 0.15, 0.24, 14, 460 + j, "ice");
    if (f >= 299 && f < 322) for (let j = 0; j < 2; j++) { const u = ((f - 299 + j * 13) % 26) / 26; pf([ROOM[0] - 0.08 + 0.1 * u, 1.0 + 0.14 * u, 0.12], 0.03 + 0.07 * u, 3, Math.min(1, u * 6) * (1 - smooth((u - 0.6) / 0.4)), 0.86, "room"); }
  }
  if (id === 5) { roll([BRAIN[0], ICE_Y - 0.23, ICE_Z + 0.2], 1.0, 0.36, f - BEAT.ice, 51, 6); for (let j = 0; j < 6; j++) burst([BRAIN[0] - 0.75 + 0.3 * j, ICE_Y - 0.15, ICE_Z + 0.24], f - BEAT.ice, 4, 0.3, 0.32, 0.24, 17, 520 + j, "ice", (j - 2.5) * 0.1); }
  if (id === 6) roll([BRAIN[0] + 0.5, ICE_Y - 0.22, ICE_Z + 0.24], 0.3, 0.13, f - BEAT.tipped + 1, 61, 3);
  if (id === 7) {
    const g = f - BEAT.puff; if (g >= 0) for (let j = 0; j < 22; j++) { const h = (q: number) => hash2(j + 600, q), b = Math.floor(j / 8) * 2.4, k = (g - b) / (18 + 8 * h(1)); if (k <= 0 || k >= 1) continue; const e = 1 - Math.pow(1 - k, 2.2); pf([HLEAF[0] + 0.3 + 0.35 * (h(2) - 0.5) + (0.35 + 0.6 * h(3)) * e, HLEAF[1] + 0.05 + (h(4) - 0.35) * 0.55 * e, HLEAF[2] + 0.12 + 0.3 * h(5) * e], (0.3 + 0.3 * h(6)) * (0.45 + 0.75 * e), j, Math.min(1, k * 7) * (1 - smooth((k - 0.45) / 0.55)), 0.82, "green"); }
    for (const b of beetlesAt(f)) { if (b.p[2] < -4) continue; if (f >= BEAT.turn + 1) { const q = f - 3; for (const d of [0, 4]) { const w = beetlesAt(q - ((q - BEAT.turn) % 4) - d + 0.0)[b.i]; if (w && q - d > BEAT.turn && b.i !== 0) roll([w.p[0], 0.02, w.p[2] + 0.05], 0.24, 0.24, ((q - BEAT.turn) % 4) + d, b.i * 9 + Math.floor((q - BEAT.turn) / 4) - d / 4, 1); } } } roll([599.42, 0.03, 0.56], 0.3, 0.17, f - BEAT.faint - 6, 71, 4);
  }
  if (id === 9 && !hk) {
    for (const q of [776, 781, 786]) if (f >= q) { const w = poseAt("penguin", q / FPS).p; roll([w[0] - 0.12, w[1] + 0.01, w[2] + 0.16], 0.12, 0.07, f - q, q, 1); } roll([PENG_C[0], PENG_C[1] + 0.01, PENG_C[2] + 0.18], 0.3, 0.08, f - BEAT.atBowl, 91, 2);
    burst([PENG_C[0] + 0.17, PENG_C[1] + 0.32, PENG_C[2] + 0.2], f - BEAT.eat, 5, 0.1, 0.1, 0.1, 11, 92, "green", 0.05);
    // ITS OWN LITTLE WINTER: a snow cloud right over its head, a small bank round its feet
    const k = stormAt(f); if (k > 0.01) { const ka = Math.round(k * 20) / 20; out.push({ key: `myCold|${ka}`, cw: 256, ch: 320, draw: (p) => { const g2 = p.g; for (let i = 0; i < 14; i++) { const u = i / 13; g2.fillStyle = `rgba(${Math.round(110 - 50 * u)},${Math.round(185 - 60 * u)},${Math.round(250 - 15 * u)},${0.1 * ka})`; p.path(rrect(6 + 7 * i, 4 + 6 * i, 250 - 7 * i, 316 - 3 * i, 90 - 4 * i, 10), true); g2.fill(); } }, x: PENG_C[0], y: PENG_C[1] + 0.52, z: PENG_C[2] - 0.32, w: 1.12 * k, h: 1.36 * k, soft: true }); for (let j = 0; j < 9; j++) { const h = (q: number) => hash2(j + 900, q), u = j / 8 - 0.5; pf([PENG_C[0] + u * 0.62 + 0.012 * Math.sin(f * 0.3 + j), PENG_C[1] + 1.02 + 0.07 * h(1) - 0.16 * u * u, PENG_C[2] + 0.04 + 0.02 * j], (0.36 + 0.13 * h(2)) * smooth(k * 1.5 - 0.5 * h(3)), j, k, 0.86, "storm"); } for (let j = 0; j < 6; j++) { const u = j / 5 - 0.5; pf([PENG_C[0] + u * 0.6, PENG_C[1] + 0.035, PENG_C[2] + (Math.abs(u) > 0.25 ? 0.12 : 0.17)], 0.19 * smooth((f - BEAT.storm - 5) / 9), j + 1, 1, 0.6, "ice"); } roll([PENG_C[0], PENG_C[1] + 0.01, PENG_C[2] + 0.15], 0.34, 0.16, f - BEAT.storm, 95, 4); }
  }
  void GAL; void cycSin; return out;
};
const GAL = 0;
/** THE ICE BLOCK (720 x 1000): a clear square block seen a little from above and from its left: front, top and right face, white square edges, wide soft reflections, cracks 0..3 */
const iceBlock = (p: Pen, cr: number) => {
  const g = p.g, D = 74, F0: P2[] = rrect(14, D + 10, 706 - D, 990, 26), T: P2[] = [[28, D + 14], [D + 20, 12], [700, 12], [706 - D - 14, D + 14]], S: P2[] = [[706 - D - 4, D + 22], [706, 18], [706, 936], [706 - D - 4, 984]];
  const lg = (x0: number, y0: number, x1: number, y1: number, s: [number, string][]) => { const q = g.createLinearGradient(x0, y0, x1, y1); s.forEach(([u, c]) => q.addColorStop(u, c)); return q; }; const fill = (q: P2[], c: CanvasGradient | string) => { p.path(q, true); g.fillStyle = c; g.fill(); };
  fill(F0, lg(0, 80, 640, 990, [[0, "rgba(190,238,255,0.34)"], [0.3, "rgba(100,195,255,0.1)"], [0.62, "rgba(70,170,250,0.18)"], [1, "rgba(40,130,230,0.6)"]])); fill(T, "rgba(238,251,255,0.8)"); fill(S, lg(0, 20, 0, 980, [[0, "rgba(120,205,250,0.66)"], [1, "rgba(30,110,215,0.82)"]]));
  p.clip(F0, () => { for (const [x, w, a] of [[40, 74, 0.5], [138, 26, 0.4], [520, 40, 0.24]]) fill([[x, 1000], [x + 190, 80], [x + 190 + w, 80], [x + w, 1000]], `rgba(255,255,255,${a * 0.42})`); const e = g.createLinearGradient(14, 0, 74, 0); e.addColorStop(0, "rgba(255,255,255,0.75)"); e.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = e; g.fillRect(14, 80, 60, 920); const e2 = g.createLinearGradient(632, 0, 560, 0); e2.addColorStop(0, "rgba(30,110,220,0.5)"); e2.addColorStop(1, "rgba(30,110,220,0)"); g.fillStyle = e2; g.fillRect(560, 80, 80, 920); for (const [x, y, r] of [[80, 830, 11], [120, 740, 7], [560, 780, 10], [520, 880, 7], [90, 420, 6], [575, 300, 8]]) p.ell(x, y, r, r, "rgba(255,255,255,0.75)", 0); });
  for (const [k, q] of [[1, [[20, 300], [96, 344], [78, 408], [168, 470], [140, 548]]], [1, [[96, 344], [150, 318]]], [2, [[630, 520], [548, 560], [574, 640], [470, 700], [500, 800]]], [2, [[548, 560], [512, 520]]], [3, [[60, 990], [120, 880], [80, 800], [190, 720]]], [3, [[420, 90], [470, 170], [440, 230], [540, 300], [620, 280]]], [3, [[470, 700], [330, 760], [300, 860], [190, 720]]]] as [number, P2[]][]) if (cr >= k) { p.stroke(q, 13, "rgba(255,255,255,0.95)"); p.stroke(q, 5, "#2a6ac8"); }
  const IL = (q: P2[], w: number) => { p.path(q, true); g.lineWidth = w; g.lineJoin = "round"; g.strokeStyle = "#1c3f9c"; g.stroke(); }; IL(S, 7); IL(T, 7); IL(F0, 8); p.stroke([[34, D + 24], [620, D + 24]], 9, "rgba(255,255,255,0.95)"); p.stroke([[618, D + 30], [618, 960]], 7, "rgba(255,255,255,0.8)"); void thru;
};
/** a square chunk of it (200 x 200) */
const chunk = (p: Pen, v: number) => { const q: P2[] = [[[30, 56], [138, 44], [150, 164], [36, 172]], [[40, 60], [150, 58], [138, 170], [28, 150]], [[34, 50], [140, 62], [146, 160], [48, 174]]][v] as P2[], a: P2 = [q[0][0] + 26, q[0][1] - 26], b: P2 = [q[1][0] + 28, q[1][1] - 26], c: P2 = [q[2][0] + 26, q[2][1] - 30]; p.poly([q[0], a, b, q[1]], "#f6feff", 6); p.poly([q[1], b, c, q[2]], "#5fb4f0", 6); p.poly(q, "#b4e8ff", 7); p.poly([[q[0][0] + 14, q[0][1] + 14], [q[0][0] + 44, q[0][1] + 11], [q[0][0] + 26, q[3][1] - 24], [q[0][0] + 12, q[3][1] - 26]], "rgba(255,255,255,0.8)", 0); };
